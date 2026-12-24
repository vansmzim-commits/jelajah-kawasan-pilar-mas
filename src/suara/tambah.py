#!/usr/bin/env python3
"""Menambah musik dan efek baru ke game/audio/ tanpa rekaman lama (efek.json dan musik.json ditambah, bukan dibuat ulang).
Pakai: python3 src/suara/tambah.py FOLDER_MENTAH   (butuh ffmpeg, numpy, pyloudnorm)
FOLDER_MENTAH: <nama>.npy 44,1 kHz stereo + tambah.json {musik:{nama:{a,b,v}}, efek:{nama:{d:[berkas],db}}, putar:{nama:{f:berkas,padat}}}
v2.31 Pangkalan Antariksa: rekaman dan tambah.json ada di suara-mentah/antariksa (folder proyek)."""
import sys,json,base64,subprocess,pathlib
import numpy as np,pyloudnorm as pl
IN=pathlib.Path(sys.argv[1]);R=pathlib.Path(__file__).resolve().parents[2];OUT=R/'game/audio';SR=44100;db=lambda v:10**(v/20)
def batas(x,plafon=-1.2):
    c=db(plafon);k=.7*c;a=np.abs(x);return np.where(a<=k,x,np.sign(x)*(k+(c-k)*np.tanh((a-k)/(c-k)))).astype(np.float32)
def mp3(x,kb):
    return subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac',str(1 if x.ndim==1 else x.shape[1]),'-i','-','-map_metadata','-1','-id3v2_version','0','-c:a','libmp3lame','-b:a',f'{kb}k','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
def lufs(x):return pl.Meter(SR).integrated_loudness(x)
def padatkan(x,sisa):
    """bagian yang lebih keras dari biasanya diturunkan sampai paling banyak `sisa` dB di atas median"""
    k=2205;n=len(x)//k;e=20*np.log10(np.sqrt((x[:n*k].mean(1).reshape(n,k)**2).mean(1))+1e-6);e=np.convolve(np.pad(e,4,'wrap'),np.ones(9)/9,'valid');g=np.minimum(0,np.median(e)+sisa-e)
    return x*db(np.interp(np.arange(len(x)),(np.arange(n)+.5)*k,g))[:,None].astype(np.float32)
J=json.loads((IN/'tambah.json').read_text());M=json.loads((R/'src/suara/musik.json').read_text());P=json.loads((OUT/'efek.json').read_text())
for n,q in J['musik'].items():# sambungan disilang 0,35 dtk, ekor 0,4 dtk melewati titik ulang
    x=np.load(IN/f'{n}.npy');a,b,f=round(q['a']*SR),round(q['b']*SR),int(.35*SR);t=np.linspace(0,np.pi/2,f)[:,None]
    y=x[:b].copy();y[b-f:b]=x[b-f:b]*np.cos(t)+x[a-f:a]*np.sin(t);y=np.vstack([y,x[a:a+int(.4*SR)]]);y=batas(y*db(-16-lufs(y)))
    (OUT/f'musik-{n}.mp3').write_bytes(mp3(y,128));M[n]=dict(a=round(a/SR,4),b=round(b/SR,4),v=q['v']);print('musik',n,round(len(y)/SR,1),'dtk',round(lufs(y),1),'LUFS')
for n,q in J['efek'].items():# mono, hening dibuang, kenyaringan disamakan
    P[n]=dict(d=[])
    for f in q['d']:
        x=np.load(IN/f'{f}.npy').mean(1);h=220;r=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1));k=np.where(r>r.max()*.07)[0];e=np.where(r>r.max()*.02)[0];x=x[max(k[0]*h-130,0):min((e[-1]+3)*h,len(x))].copy()
        i,o=88,min(int(.08*SR),len(x)//4);x[:i]*=np.linspace(0,1,i);x[-o:]*=(np.cos(np.linspace(0,np.pi,o))+1)/2
        w=2646;c=np.concatenate([[0],np.cumsum(x.astype(float)**2)]);x=batas(x*min(db(q['db'])/np.sqrt((c[w:]-c[:-w]).max()/w),db(4)/np.abs(x).max()))
        P[n]['d'].append(base64.b64encode(mp3(x,80)).decode());print('efek',n,f,round(len(x)/SR,2),'dtk')
for n,q in J['putar'].items():# rekaman sudah mulus berputar; 1 dtk pertama diulang supaya titik loop jauh dari ujung mp3
    x=np.load(IN/f"{q['f']}.npy");x=x[:round(q['s']*SR)]
    if 'padat' in q:x=padatkan(x,q['padat'])
    N=len(x);y=np.vstack([x,x[:SR]]);y=y.mean(1);y=batas(y*db(-20-lufs(y)));P[n]=dict(d=[base64.b64encode(mp3(y,64)).decode()],a=.5,b=round(.5+N/SR,5));print('putar',n,round(N/SR,2),'dtk, beda ujung',round(float(np.abs(x[0]-x[-1]).max()),3))
(R/'src/suara/musik.json').write_text(json.dumps(M,indent=1)+'\n');(OUT/'efek.json').write_text(json.dumps(P,separators=(',',':')))
