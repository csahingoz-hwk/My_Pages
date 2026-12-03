#!/usr/bin/env bash
# Uploads files to Google Drive with the Drive API (resumable, in chunks), for files too big for the Drive connector
# (its limit is about 7.5 MB per call).
#
# usage: kod00-youtube/drive-upload.sh <folderId|root> <file> [file ...]   upload; a file already in the folder is skipped
#        kod00-youtube/drive-upload.sh --mkdir <name> [parentId]           create a folder, print its id
#        kod00-youtube/drive-upload.sh --check [folderId]                  show which account the token is for and whether it sees the folder
#
# Auth: none in this script. The cloud session's network proxy adds the saved Google OAuth token to every request to
# www.googleapis.com. The token needs the scope https://www.googleapis.com/auth/drive.file. With that scope the app
# only sees files and folders it created itself: a folder made in the Drive website or by another app answers 404.
set -euo pipefail
API=https://www.googleapis.com
CHUNK=$((16 * 1024 * 1024)) # a multiple of 256 KiB, as the API requires
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

field() { python3 -c 'import json,sys
d=json.load(open(sys.argv[1]))
for k in sys.argv[2].split("."):
    d=d.get(k,"") if isinstance(d,dict) else ""
print(d)' "$1" "$2" 2>/dev/null || true; }
problem() { # <what> <http code> <body file>
  echo "FAILED: $1 (HTTP $2) $(field "$3" error.message | head -c 300)" >&2
  if [ "$2" = 401 ]; then echo "  The saved Google token has expired: make a new one and save it again (see YOUTUBE-SETUP.md, Google token)." >&2; fi
  if [ "$2" = 403 ]; then echo "  If this says insufficient scopes, the token was made without the drive.file scope." >&2; fi
  if [ "$2" = 404 ]; then echo "  With the drive.file scope a folder this app did not create is invisible: create one with --mkdir." >&2; fi
}

if [ "${1:-}" = --check ]; then
  code=$(curl -s -o "$tmp/b" -w '%{http_code}' "$API/drive/v3/about?fields=user(displayName,emailAddress),storageQuota(limit,usage)")
  [ "$code" = 200 ] || { problem "reading the Drive account" "$code" "$tmp/b"; exit 1; }
  echo "account: $(field "$tmp/b" user.displayName) <$(field "$tmp/b" user.emailAddress)>, used $(( $(field "$tmp/b" storageQuota.usage) / 1000000 )) MB"
  if [ -n "${2:-}" ]; then
    code=$(curl -s -o "$tmp/b" -w '%{http_code}' "$API/drive/v3/files/$2?fields=id,name,mimeType")
    [ "$code" = 200 ] || { problem "reading folder $2" "$code" "$tmp/b"; exit 1; }
    echo "folder: $(field "$tmp/b" name) ($(field "$tmp/b" id))"
  fi
  exit 0
fi

if [ "${1:-}" = --mkdir ]; then
  meta=$(python3 -c 'import json,sys; print(json.dumps({"name":sys.argv[1],"mimeType":"application/vnd.google-apps.folder","parents":[sys.argv[2]]}))' "$2" "${3:-root}")
  code=$(curl -s -o "$tmp/b" -w '%{http_code}' -X POST "$API/drive/v3/files?fields=id,name,webViewLink" -H 'Content-Type: application/json; charset=UTF-8' -d "$meta")
  [ "$code" = 200 ] || { problem "creating folder $2" "$code" "$tmp/b"; exit 1; }
  echo "$(field "$tmp/b" id) $(field "$tmp/b" webViewLink)"
  exit 0
fi

[ $# -ge 2 ] || { sed -n 2,8p "$0"; exit 2; }
folder=$1; shift
bad=0
for f in "$@"; do
  name=$(basename "$f"); size=$(stat -c %s "$f")
  case "$name" in *.mp4) mime=video/mp4 ;; *.png) mime=image/png ;; *.jpg) mime=image/jpeg ;; *.mp3) mime=audio/mpeg ;; *) mime=application/octet-stream ;; esac

  # already there with the same size? then skip, so a re-run only sends what is missing
  code=$(curl -s -o "$tmp/b" -w '%{http_code}' -G "$API/drive/v3/files" --data-urlencode "q='$folder' in parents and name = '${name//\'/\\\'}' and trashed = false" --data-urlencode 'fields=files(id,size)')
  [ "$code" = 200 ] || { problem "listing the folder" "$code" "$tmp/b"; exit 1; }
  if [ "$(python3 -c 'import json,sys; print(any(str(x.get("size"))==sys.argv[2] for x in json.load(open(sys.argv[1])).get("files",[])))' "$tmp/b" "$size")" = True ]; then
    echo "skip  $name (already in the folder)"; continue
  fi

  meta=$(python3 -c 'import json,sys; print(json.dumps({"name":sys.argv[1],"parents":[sys.argv[2]]}))' "$name" "$folder")
  code=$(curl -s -D "$tmp/h" -o "$tmp/b" -w '%{http_code}' -X POST "$API/upload/drive/v3/files?uploadType=resumable&fields=id,name,size,webViewLink" \
    -H 'Content-Type: application/json; charset=UTF-8' -H "X-Upload-Content-Type: $mime" -H "X-Upload-Content-Length: $size" -d "$meta")
  loc=$(grep -i '^location:' "$tmp/h" | tail -1 | tr -d '\r' | sed 's/^[^:]*: *//')
  if [ "$code" != 200 ] || [ -z "$loc" ]; then problem "starting the upload of $name" "$code" "$tmp/b"; bad=1; [ "$code" = 401 ] && exit 1; continue; fi

  off=0; tries=0
  while :; do
    end=$((off + CHUNK - 1)); [ "$end" -ge "$size" ] && end=$((size - 1))
    code=$(dd if="$f" iflag=skip_bytes,count_bytes skip="$off" count=$((end - off + 1)) bs=1M status=none |
      curl -s -D "$tmp/h" -o "$tmp/b" -w '%{http_code}' -X PUT "$loc" -H 'Content-Type: application/octet-stream' -H 'Expect:' \
        -H "Content-Range: bytes $off-$end/$size" --data-binary @-) || code=000
    if [ "$code" = 200 ] || [ "$code" = 201 ]; then echo "sent  $name ($((size / 1000000)) MB)  $(field "$tmp/b" webViewLink)"; break; fi
    if [ "$code" != 308 ]; then
      tries=$((tries + 1))
      if [ "$tries" -gt 5 ] || [ "$code" = 401 ] || [ "$code" = 403 ] || [ "$code" = 404 ]; then problem "uploading $name" "$code" "$tmp/b"; bad=1; break; fi
      sleep $((tries * 3))
      # ask the server how much it has, then carry on from there
      code=$(curl -s -D "$tmp/h" -o "$tmp/b" -w '%{http_code}' -X PUT "$loc" -H 'Content-Length: 0' -H "Content-Range: bytes */$size") || code=000
      if [ "$code" = 200 ] || [ "$code" = 201 ]; then echo "sent  $name ($((size / 1000000)) MB)  $(field "$tmp/b" webViewLink)"; break; fi
      [ "$code" = 308 ] || continue
    fi
    got=$(grep -i '^range:' "$tmp/h" | tail -1 | tr -d '\r' | sed 's/.*-//')
    off=$(( ${got:--1} + 1 ))
  done
done
exit $bad
