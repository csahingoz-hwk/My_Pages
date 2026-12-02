import json,struct,numpy as np,io
from PIL import Image, ImageDraw
def load(path):
    d=open(path,'rb').read()
    l=struct.unpack('<I',d[12:16])[0]; j=json.loads(d[20:20+l])
    bl=struct.unpack('<I',d[20+l:24+l])[0]; b=bytearray(d[28+l:28+l+bl])
    return j,b
def acc(j,b,i):
    a=j['accessors'][i]; bv=j['bufferViews'][a['bufferView']]
    n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
    dt={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}[a['componentType']]
    off=bv.get('byteOffset',0)+a.get('byteOffset',0); cnt=a['count']
    return np.frombuffer(bytes(b),dtype=dt,count=cnt*n,offset=off).reshape(cnt,n)
def tex(j,b,imgi=0):
    bv=j['bufferViews'][j['images'][imgi]['bufferView']]
    o=bv.get('byteOffset',0); return Image.open(io.BytesIO(bytes(b[o:o+bv['byteLength']]))).convert('RGB')
def save(path,j,b,newimg_bytes,imgi=0):
    # rebuild buffer replacing image bufferView
    bvi=j['images'][imgi]['bufferView']; views=j['bufferViews']
    chunks=[]; newb=bytearray()
    for k,v in enumerate(views):
        o=v.get('byteOffset',0); data=newimg_bytes if k==bvi else bytes(b[o:o+v['byteLength']])
        while len(newb)%4: newb.append(0)
        v['byteOffset']=len(newb); v['byteLength']=len(data); newb+=data
    while len(newb)%4: newb.append(0)
    j['buffers'][0]['byteLength']=len(newb)
    js=json.dumps(j,separators=(',',':')).encode()
    while len(js)%4: js+=b' '
    total=12+8+len(js)+8+len(newb)
    out=struct.pack('<III',0x46546C67,2,total)+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(newb),0x004E4942)+bytes(newb)
    open(path,'wb').write(out)
