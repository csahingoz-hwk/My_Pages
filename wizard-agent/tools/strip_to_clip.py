"""Keep only the animation of a rigged GLB (nodes + animation data, no mesh/texture).
Three.js binds clips by node name, so a stripped clip plays on the base model.
Usage: python3 strip_to_clip.py in.glb out.glb"""
import json, struct, sys
def load(p):
    d = open(p, 'rb').read(); l = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20+l])
    bl = struct.unpack('<I', d[20+l:24+l])[0]; return j, d[28+l:28+l+bl]
j, b = load(sys.argv[1])
keep_acc = sorted({s[k] for a in j['animations'] for s in a['samplers'] for k in ('input', 'output')})
newb = bytearray(); views = []; accs = []; remap = {}
for new_i, ai in enumerate(keep_acc):
    a = dict(j['accessors'][ai]); bv = j['bufferViews'][a['bufferView']]
    o = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    n = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]; size = {5126: 4, 5125: 4, 5123: 2, 5121: 1}[a['componentType']]
    data = b[o:o + a['count'] * n * size]
    while len(newb) % 4: newb.append(0)
    views.append({'buffer': 0, 'byteOffset': len(newb), 'byteLength': len(data)}); newb += data
    a['bufferView'] = new_i; a.pop('byteOffset', None); accs.append(a); remap[ai] = new_i
for an in j['animations']:
    for s in an['samplers']: s['input'] = remap[s['input']]; s['output'] = remap[s['output']]
nodes = [{k: v for k, v in n.items() if k not in ('mesh', 'skin')} for n in j['nodes']]
out = {'asset': j['asset'], 'scene': j.get('scene', 0), 'scenes': j['scenes'], 'nodes': nodes,
       'animations': j['animations'], 'accessors': accs, 'bufferViews': views, 'buffers': [{'byteLength': len(newb)}]}
while len(newb) % 4: newb.append(0)
out['buffers'][0]['byteLength'] = len(newb)
js = json.dumps(out, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
open(sys.argv[2], 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(js) + len(newb)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(newb), 0x004E4942) + bytes(newb))
