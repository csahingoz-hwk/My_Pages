# Sets title, description, tags, language and category on the hook Shorts uploaded to the channel (matched by their
# file name, <song>-short-<ustat|sifir|kor>.mp4). They stay as they are (private or scheduled); nothing is published.
# usage: python3 kod00-youtube/shorts-meta.py            dry run: lists what it would set
#        python3 kod00-youtube/shorts-meta.py --apply
# Auth: none here; the session proxy adds the saved YouTube token for youtube.googleapis.com (see YOUTUBE-SETUP.md).
import json, subprocess, sys
YT = 'https://youtube.googleapis.com/youtube/v3'
CITY = {
  'yedi-tepe': dict(plate='34', city='İSTANBUL', song='Yedi Tepe', clip='mhv8ksjtQ4U', tag='istanbul', cityTag='İstanbul',
                    hook=dict(ustat='Üç gölge, yedi tepe', sifir='Gece üç Tarlabaşı', kor='Bak gözüme!')),
  'ayaz-ve-neon-ankara': dict(plate='06', city='ANKARA', song='Ayaz ve Neon', clip='A7doeaTNGAM', tag='ankara', cityTag='Ankara',
                    hook=dict(ustat='Bozkırın ayazında', sifir='Sıfırın altı ayaz', kor='Kalk ayağa!')),
  'kordonda-barut-izmir': dict(plate='35', city='İZMİR', song="Kordon'da Barut", clip='aBF8fRZEZd0', tag='izmir', cityTag='İzmir',
                    hook=dict(ustat="Kordon'un rüzgârında", sifir='İmbat bile barut kokuyor', kor='Selam durmam!')),
  'sifir-bir-atesi-adana': dict(plate='01', city='ADANA', song='Sıfır Bir Ateşi', clip='lFjDx-mgtcg', tag='adana', cityTag='Adana',
                    hook=dict(ustat='Çukurova sıcağı', sifir='Kırk beş derece, asfalt erir', kor='Vur masaya!')),
}
WHO = dict(ustat='ÜSTAT', sifir='SIFIR', kor='KOR')
def call(method, url, body=None):
    cmd = ['curl', '-s', '-X', method, url]
    if body is not None: cmd += ['-H', 'Content-Type: application/json', '-d', json.dumps(body, ensure_ascii=False)]
    return json.loads(subprocess.run(cmd, capture_output=True, text=True).stdout)
ups = call('GET', f'{YT}/playlistItems?part=contentDetails&playlistId=UU8aD02kX4ytaVGygpQ9K-0A&maxResults=50')
ids = ','.join(i['contentDetails']['videoId'] for i in ups['items'])
vids = call('GET', f'{YT}/videos?part=snippet,status,fileDetails&id={ids}&maxResults=50')['items']
dry = '--apply' not in sys.argv
for v in sorted(vids, key=lambda v: v['snippet']['publishedAt']):
    fn = v.get('fileDetails', {}).get('fileName', '')
    if '-short-' not in fn: continue
    song, who = fn.rsplit('.', 1)[0].split('-short-')
    if song not in CITY or who not in WHO: print('skip', fn); continue
    c = CITY[song]
    title = f"{c['plate']} {c['city']}: {c['hook'][who]} | KOD 00 — {c['song']}"
    # the chorus Short goes out two days before its clip, so it cannot link to a video that is still private
    line2 = '▶ Klibin tamamı 2 gün sonra kanalda' if who == 'ustat' else f"▶ Klibin tamamı: https://youtu.be/{c['clip']}"
    desc = f"TR{c['plate']} {c['city']} — '{c['song']}' • SIFIR · KOR · ÜSTAT\n{line2}\nSıradaki şehir hangisi olsun?\n\n#kod00 #türkçerap #anime #shorts #{c['tag']}"
    tags = ['KOD 00', 'kod00', 'türkçe rap', 'anime', 'shorts', 'anime rap', 'şehir şarkıları', c['cityTag'], c['song'], WHO[who]]
    print(('DRY ' if dry else 'SET ') + v['id'], '|', v['status']['privacyStatus'], '|', title)
    if dry: continue
    r = call('PUT', f'{YT}/videos?part=snippet', {'id': v['id'], 'snippet': {'title': title, 'description': desc, 'tags': tags, 'categoryId': '10', 'defaultLanguage': 'tr', 'defaultAudioLanguage': 'tr'}})
    if 'error' in r: print('   ERR snippet', r['error']['message'][:200]); continue
    st = v['status']
    r = call('PUT', f'{YT}/videos?part=status', {'id': v['id'], 'status': {'privacyStatus': st['privacyStatus'], 'license': st.get('license', 'youtube'), 'embeddable': st.get('embeddable', True), 'publicStatsViewable': st.get('publicStatsViewable', True), 'selfDeclaredMadeForKids': False, 'containsSyntheticMedia': True, **({'publishAt': st['publishAt']} if st.get('publishAt') else {})}})
    if 'error' in r: print('   ERR status', r['error']['message'][:200])
