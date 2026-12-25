#!/usr/bin/env python3
"""Memasang rekaman suara Arga (ElevenLabs, dipilih Irpan) ke game/audio/arga.json. Kelompok yang belum ada tetap memakai bunyi buatan kode.
Pakai: python3 src/suara/arga.py FOLDER   (butuh ffmpeg, numpy, pyloudnorm)
FOLDER: rekaman asli sembrani, satu, bahari, rukun, sayap, angin, ombak, terjun, bawah (.ogg, .mp3, atau .wav).
arga-potong.json: tiap bunyi pendek -> d:[[rekaman, mulai, selesai]] detik; putar -> detik awal yang dibuang dari suara alam.
Hasil: {"p":{nama:base64 mp3}, "l":{nama:{d:base64 mp3, a, b}}}"""
import sys,json,base64,subprocess,pathlib
import numpy as np,pyloudnorm as pl
IN=pathlib.Path(sys.argv[1]);OUT=pathlib.Path(__file__).resolve().parents[2]/'game/audio/arga.json';SR=44100;db=lambda v:10**(v/20)
P=json.loads(OUT.read_text()) if OUT.exists() else dict(p={},l={})
PT=json.loads((pathlib.Path(__file__).parent/'arga-potong.json').read_text())
def baca(n):
    f=next((IN/(n+e) for e in('.ogg','.wav','.mp3') if (IN/(n+e)).exists()),None)
    return f and np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def batas(x,c=db(-1)):
    k=.7*c;a=np.abs(x);return np.where(a<=k,x,np.sign(x)*(k+(c-k)*np.tanh((a-k)/(c-k)))).astype(np.float32)
def mp3(x,kb):return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-map_metadata','-1','-id3v2_version','0','-c:a','libmp3lame','-ar','32000','-b:a',f'{kb}k','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout).decode()
def tapis(x,lo,hangat):
    """buang dengung di bawah `lo` Hz (tidak terdengar di pengeras HP), lalu hangatkan: nada dasar yang rendah mendapat nada atas supaya tetap terdengar di HP"""
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);x=np.fft.irfft(F/np.sqrt(1+(lo/np.maximum(f,1))**8),len(x))
    if hangat:
        m=np.abs(x).max();y=np.tanh(x/m*hangat+.25)-np.tanh(.25);x=y/np.abs(y).max()*m
    return x
def rapi(x,keras):
    x=x.copy();i,o=220,min(int(.12*SR),len(x)//4);x[:i]*=np.linspace(0,1,i);x[-o:]*=(np.cos(np.linspace(0,np.pi,o))+1)/2
    w=int(.25*SR);c=np.concatenate([[0],np.cumsum(x.astype(float)**2)]);r=np.sqrt((c[w:]-c[:-w]).max()/w) if len(x)>w else np.sqrt((x**2).mean())
    return batas(x*min(db(keras)/r,db(8)/np.abs(x).max()))
for nm,q in PT['pendek'].items():
    L=[(baca(f),a,b) for f,a,b in q['d']]
    if any(x is None for x,_,_ in L):continue
    for k in[k for k in P['p'] if k.rstrip('0123456789')==nm]:del P['p'][k]
    for j,(x,a,b) in enumerate(L):
        y=x[int(a*SR):int(b*SR)]
        if q.get('puncak'):h=441;e=np.convolve([(y[i:i+h]**2).mean() for i in range(0,len(y)-h,h)],np.ones(3)/3,'same');y=y[max(0,int(e.argmax())*h-int(q['puncak']*SR)):]
        y=rapi(tapis(y,q['lo'],q.get('hangat',0)),q['keras']);P['p'][nm+str(j)]=mp3(y,64);print(nm+str(j),round(len(y)/SR,2),'dtk')
for n in('angin','ombak','terjun','bawah'):
    x=baca(n)
    if x is None:continue
    x=x[int(PT['putar'].get(n,0)*SR):]
    # sambungan: 0,6 dtk ujung disilang ke awal, lalu 0,5 dtk diulang supaya titik putar jauh dari ujung mp3
    f=int(.6*SR);t=np.linspace(0,np.pi/2,f);y=x[:-f].copy();y[:f]=x[:f]*np.sin(t)+x[-f:]*np.cos(t);N=len(y);y=np.concatenate([y,y[:SR]]);y=batas(y*db(-23-pl.Meter(SR).integrated_loudness(y)))
    P['l'][n]=dict(d=mp3(y,56),a=.5,b=round(.5+N/SR,5));print(n,'putaran',round(N/SR,2),'dtk')
OUT.write_text(json.dumps(P,separators=(',',':')));print('arga.json',OUT.stat().st_size//1024,'KB',sorted(P['p']),sorted(P['l']))
