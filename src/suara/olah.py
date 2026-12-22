#!/usr/bin/env python3
"""Mengolah rekaman mentah ElevenLabs menjadi game/audio/ (musik-*.mp3 + efek.json) dan src/suara/musik.json.
Pakai: python3 src/suara/olah.py FOLDER_MENTAH   (butuh ffmpeg, numpy, pyloudnorm)
FOLDER_MENTAH: m_<nama>.npy (48 kHz stereo), j_/l_<nama>.npy dan efek.npy (44,1 kHz stereo), nama.txt, loop.json (titik loop musik)."""
import sys,json,base64,subprocess,pathlib
import numpy as np,pyloudnorm as pl
IN=pathlib.Path(sys.argv[1]);R=pathlib.Path(__file__).resolve().parents[2];OUT=R/'game/audio';OUT.mkdir(exist_ok=True)
db=lambda v:10**(v/20)
def batas(x,plafon=-1.2):
    """peredam puncak halus: di bawah 70% plafon tidak berubah, sisanya dilengkungkan"""
    c=db(plafon);k=.7*c;a=np.abs(x);return np.where(a<=k,x,np.sign(x)*(k+(c-k)*np.tanh((a-k)/(c-k)))).astype(np.float32)
def mp3(x,sr,kb,f=None):
    ch=1 if x.ndim==1 else x.shape[1]
    b=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac',str(ch),'-i','-','-map_metadata','-1','-id3v2_version','0','-c:a','libmp3lame','-b:a',f'{kb}k','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
    if f:f.write_bytes(b)
    return b
def fade(x,sr,masuk,keluar):
    x=x.copy();i,o=int(masuk*sr),int(keluar*sr);s=(slice(None),)+(None,)*(x.ndim-1)
    if i:x[:i]*=np.linspace(0,1,i)[s]
    if o:x[-o:]*=(np.cos(np.linspace(0,np.pi,o))[s]+1)/2
    return x

# ---- musik: potong di titik loop, sambungan disilang 0,35 dtk, ekor 0,4 dtk melewati titik ulang
LOOP=json.loads((IN/'loop.json').read_text());V=dict(menu=.95,siang=.85,malam=.75,kolam=.85,kota=.9,berburu=.95,tempur=1,boss=1);M={}
for n,(a,b) in LOOP.items():
    x=np.load(IN/f'm_{n}.npy');sr=48000;f=int(.35*sr);t=np.linspace(0,1,f)[:,None]
    y=x[:b].copy();y[b-f:b]=x[b-f:b]*np.cos(t*np.pi/2)+x[a-f:a]*np.sin(t*np.pi/2)
    y=np.vstack([y,x[a:a+int(.4*sr)]]);y=batas(y*db(-16-pl.Meter(sr).integrated_loudness(y)))
    mp3(y,sr,128,OUT/f'musik-{n}.mp3');M[n]=dict(a=round(a/sr,4),b=round(b/sr,4),v=V[n])
(R/'src/suara/musik.json').write_text(json.dumps(M,indent=1)+'\n')

# ---- efek pendek: mono, buang hening di depan, ratakan kenyaringan
PILIH=dict(koin=(2,3),pukul=(1,2,3,4),kritis=(1,3),sakit=(2,3),tangkis=(1,2,3),sihir=(2,3),beli=(1,2),peti=(1,2),klik=(4,2),gagal=(2,),benar=(1,),petir=(1,2),lenyap=(1,2),tempa=(1,2),
 pakai=(1,3),makan=(2,3),meong=(1,2,3),guk=(1,),ringkik=(1,),dino=(1,3),ayun=(1,2,3,4),semprot=(3,2),isi=(2,3),raung=(2,3),geram=(2,3,4),minum=(2,3),ledak=(1,2),cebur=(1,),renang=(1,2,3),lompat=(2,3),
 tapak=(1,2))
PILIH['langkah-batu']=(1,2,4);PILIH['langkah-rumput']=(1,2,3,4)
KERAS=dict(raung=-11,ledak=-11,kritis=-11,klik=-17,koin=-15,tapak=-16)# dB RMS 60 ms ternyaring; bawaan -13
sr=44100;E=np.load(IN/'efek.npy');idx={t.split(':')[0]:(i,int(t.split(':')[1])) for i,t in enumerate((IN/'nama.txt').read_text().split())};P={}
def potong(x):
    h=220;r=np.sqrt(np.add.reduceat(x[:len(x)//h*h]**2,np.arange(0,len(x)//h*h,h))/h);k=np.where(r>r.max()*.07)[0];e=np.where(r>r.max()*.02)[0]
    return x[max(k[0]*h-130,0):min((e[-1]+3)*h,len(x))]
for n,l in PILIH.items():
    P[n]=dict(d=[])
    for v in l:
        i,s=idx[f'{n}_{v}'];x=potong(E[i*132300:i*132300+s].mean(1));x=fade(x,sr,.002,min(.06,len(x)/sr/4))
        w=2646;c=np.concatenate([[0],np.cumsum(x.astype(float)**2)]);k=np.sqrt((c[w:]-c[:-w]).max()/w) if len(x)>w else np.sqrt((x**2).mean())
        g=min(db(KERAS.get(n,-13))/k,db(4)/np.abs(x).max());P[n]['d'].append(base64.b64encode(mp3(batas(x*g),sr,80)).decode())
        print(f'{n}_{v}: {len(x)/sr:.2f} dtk, {20*np.log10(g):+.0f} dB')
# ---- lagu pendek
for n in ('misi','level','menang','kalah'):
    x=np.load(IN/f'j_{n}.npy');k=np.where(np.abs(x).max(1)>.01)[0];x=fade(x[max(k[0]-200,0):k[-1]],sr,.002,.25)
    P[n]=dict(d=[base64.b64encode(mp3(batas(x*db(-15-pl.Meter(sr).integrated_loudness(x))),sr,128)).decode()]);print(n,round(len(x)/sr,2),'dtk')
# ---- suasana: putaran penuh ditambah 1 dtk pertama; titik loop jauh dari ujung mp3
for n in ('siang','malam','kolam','heli','mesin','mandi'):
    x=np.load(IN/f'l_{n}.npy')
    if n in('siang','malam','kolam','mandi'):# desau acak: silang 1 dtk
        f=sr;t=np.linspace(0,np.pi/2,f)[:,None];y=x[f:].copy();y[-f:]=y[-f:]*np.cos(t)+x[:f]*np.sin(t)
    else:y=x
    N=len(y);y=np.vstack([y,y[:sr]]);y=batas(y*db(-20-pl.Meter(sr).integrated_loudness(y)))
    P['s-'+n]=dict(d=[base64.b64encode(mp3(y,sr,96)).decode()],a=.5,b=round(.5+N/sr,5));print('s-'+n,round(N/sr,2),'dtk')
(OUT/'efek.json').write_text(json.dumps(P,separators=(',',':')))
