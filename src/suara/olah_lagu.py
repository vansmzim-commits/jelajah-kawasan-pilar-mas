#!/usr/bin/env python3
"""Menambah lagu konser (Panggung Hiburan) ke game.
Pakai: python3 src/suara/olah_lagu.py                      olah ulang semua lagu di lagu.json yang memakai berkas musik game
       python3 src/suara/olah_lagu.py ID BERKAS "JUDUL" "PENYANYI" [IKON]
Hasil: game/audio/lagu-ID.mp3 (112 kbps, kenyaringan disamakan), game/audio/lagu-ID.json (ketukan dan kekuatan lagu
untuk gerak band, lampu, dan layar), serta satu baris di src/suara/lagu.json.
Lirik (boleh tidak ada): src/suara/lirik/ID.lrc, tiap baris [menit:detik]teks; baris tanpa teks mengosongkan layar. Sesudahnya jalankan python3 src/build.py.
Lagu dihapus dengan membuang barisnya dari lagu.json dan kedua berkasnya. Balada yang ketukannya terbaca
dua kali terlalu cepat diberi "lambat":1 di lagu.json, lalu diolah ulang. Butuh ffmpeg dan numpy."""
import sys,json,re,base64,subprocess,pathlib
import numpy as np
R=pathlib.Path(__file__).resolve().parents[2];AUD=R/'game/audio';DAF=R/'src/suara/lagu.json'
SR=22050;HOP=512;LAJU=12  # LAJU = jumlah catatan pita suara per detik

def baca(f,sampai=None):
    b=subprocess.run(['ffmpeg','-v','error','-i',str(f),*(['-t',str(sampai)] if sampai else []),'-map','0:a:0','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32)

def kenyaringan(f):
    """nilai loudnorm (EBU R128) berkas asli"""
    e=subprocess.run(['ffmpeg','-hide_banner','-i',str(f),'-map','0:a:0','-af','loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True,check=True).stderr
    return json.loads(e[e.rindex('{'):e.rindex('}')+1])

def sandi(f,ke):
    n=kenyaringan(f)
    af=f"loudnorm=I=-15:TP=-1.5:LRA=11:measured_I={n['input_i']}:measured_TP={n['input_tp']}:measured_LRA={n['input_lra']}:measured_thresh={n['input_thresh']}:offset={n['target_offset']}:linear=true"
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(f),'-map','0:a:0','-af',af,'-ar','44100','-ac','2','-map_metadata','-1','-c:a','libmp3lame','-b:a','112k',str(ke)],check=True)

def halus(x,n):
    n=max(1,int(n));p=np.pad(x,(n//2,n-1-n//2),mode='edge');return np.convolve(p,np.ones(n)/n,'valid')

def periksa(x,lambat=False):
    """ketukan, kekuatan, dan 8 pita suara dari gelombang mono"""
    N=2048;w=np.hanning(N).astype(np.float32);x=np.pad(x,(N//2,N));n=(len(x)-N)//HOP
    S=np.empty((n,N//2+1),np.float32)
    for i in range(0,n,2048):
        j=np.arange(i,min(n,i+2048))[:,None]*HOP+np.arange(N)[None];S[i:i+len(j)]=np.abs(np.fft.rfft(x[j]*w,axis=1))
    fr=SR/HOP;hz=np.fft.rfftfreq(N,1/SR)
    # serangan nada: kenaikan spektrum log di 40 pita
    tepi=np.geomspace(40,9000,41);P=np.stack([S[:,(hz>=a)&(hz<max(b,a+SR/N*1.01))].mean(1) for a,b in zip(tepi,tepi[1:])],1)
    L=np.log1p(P*20);on=np.maximum(0,np.diff(L,axis=0,prepend=L[:1])).mean(1);on=np.maximum(0,on-halus(on,fr));on/=on.std()+1e-9
    # tempo: autokorelasi dengan kecenderungan ke sekitar 115 ketuk per menit
    F=np.fft.rfft(on,2*len(on));ac=np.fft.irfft(np.abs(F)**2)[:int(fr*2.2)];lag=np.arange(1,len(ac));bpm=60*fr/lag
    sk=(ac[1:]+.5*np.interp(lag*2,np.arange(len(ac)),ac))*np.exp(-.5*(np.log2(bpm/115)/.75)**2);sk[(bpm<60)|(bpm>190)]=-1;k=int(sk.argmax())
    a,b,c=ac[k],ac[k+1],ac[k+2] if k+2<len(ac) else 0;d=a-2*b+c;T=k+1+(.5*(a-c)/d if d else 0)
    # pelacak ketukan (pemrograman dinamis, Ellis 2007)
    o=halus(on,3);sc=o.copy();dr=np.full(len(o),-1);g=np.arange(-int(round(2*T)),-int(round(T/2))+1);pen=-90*np.log(-g/T)**2
    for i in range(len(o)):
        j=i+g;ok=j>=0
        if ok.any():
            v=sc[j[ok]]+pen[ok];m=v.argmax()
            if v[m]>0:sc[i]=o[i]+v[m];dr[i]=j[ok][m]
    i=len(o)-int(T)+int(sc[-int(T):].argmax());B=[]
    while i>=0:B.append(i);i=dr[i]
    B=np.array(B[::-1])/fr
    if lambat:# lagu pelan yang terbaca dua kali lebih cepat: pakai ketukan selang-seling yang lebih kuat
        q=np.interp(B,np.arange(n)/fr,o);B=B[int(q[1::2].mean()>q[::2].mean())::2];T*=2
    # hitungan pertama tiap birama: ketukan dengan nada bawah paling kuat
    bas=S[:,(hz>35)&(hz<130)].sum(1);q=np.interp(B,np.arange(n)/fr,halus(bas,4));m=int(np.argmax([q[k::4].mean() for k in range(4)])) if len(B)>8 else 0
    # kekuatan 0..1 dan 8 pita, LAJU kali per detik
    dur=n/fr;t=np.arange(int(dur*LAJU))/LAJU;ti=np.arange(n)/fr
    r=np.sqrt((S**2).sum(1));r=20*np.log10(halus(r,fr*2.4)+1e-6);lo,hi=np.percentile(r,8),np.percentile(r,97);E=np.clip((r-lo)/max(hi-lo,4),0,1)
    tp=[30,90,180,350,700,1400,2800,5600,10500];Q=[]
    for a,b in zip(tp,tp[1:]):
        v=20*np.log10(S[:,(hz>=a)&(hz<b)].mean(1)+1e-5);h=np.percentile(v,98);Q.append(np.interp(t,ti,np.clip((v-h+30)/30,0,1)**1.4))
    # puncak: kekuatan naik tajam dan bertahan
    J=np.interp(t,ti,E);z=int(LAJU*4);nk=np.array([J[i:i+z].mean()-J[max(0,i-z):i].mean() if i>LAJU*6 and i<len(J)-z else 0 for i in range(len(J))]);PK=[]
    for i in np.argsort(-nk):
        if nk[i]<.16 or len(PK)>=6:break
        if all(abs(t[i]-p)>14 for p in PK):PK.append(float(t[i]))
    PK=[float(B[m::4][np.abs(B[m::4]-p).argmin()]) for p in PK] if len(B)>8 else PK
    b64=lambda v:base64.b64encode(np.clip(np.round(v*255),0,255).astype(np.uint8).tobytes()).decode()
    return dict(d=round(dur,2),bpm=round(60*fr/T,1),b=[round(float(v),3) for v in B],m=m,r=LAJU,e=b64(J),q=b64(np.stack(Q,1).ravel()),p=sorted(round(p,2) for p in PK))

def lirik(i):
    f=R/f'src/suara/lirik/{i}.lrc'
    return [[round(int(a)*60+float(b),2),t.strip()] for a,b,t in re.findall(r'^\[(\d+):([\d.]+)\](.*)$',f.read_text(),re.M)] if f.exists() else None

def olah(l,asal=None):
    if asal:sandi(asal,AUD/l['f'])
    # musik game berulang; untuk konser cukup sampai titik ulangnya
    s=json.loads((R/'src/suara/musik.json').read_text()).get(l['f'][6:-4],{}).get('b') if l['f'].startswith('musik-') else None
    h=periksa(baca(AUD/l['f'],s),l.get('lambat'));l['d']=h['d'];l['bpm']=round(h['bpm']);k=lirik(l['id']);h.update({'l':k} if k else {});(AUD/f"lagu-{l['id']}.json").write_text(json.dumps(h,separators=(',',':')))
    print(f"{l['id']}: {h['d']:.0f} dtk, {h['bpm']} ketuk/menit, {len(h['b'])} ketukan, puncak {h['p']}")

if __name__=='__main__':
    D=json.loads(DAF.read_text()) if DAF.exists() else [];A=sys.argv[1:]
    if A:
        i,f,j,p=A[:4]
        assert re.fullmatch(r'[a-z0-9-]{1,24}',i),'ID hanya huruf kecil, angka, dan tanda hubung'
        k=next((q for q in D if q['id']==i),{});l=dict(({'lambat':1} if k.get('lambat') else {}),id=i,n=j,p=p,ic=A[4] if len(A)>4 else '🎵',f=f'lagu-{i}.mp3');olah(l,f)
        k=next((k for k,q in enumerate(D) if q['id']==i),None)
        if k is None:D.append(l)
        else:D[k]=l
    else:
        for l in D:
            if l['f'].startswith('musik-'):olah(l)
    DAF.write_text(json.dumps(D,ensure_ascii=False,indent=1)+'\n')
