"""Ikon web (tab browser dan layar utama HP) dari logo 3D Pilar Mas.
Pakai: python3 src/ikon/buat_ikon.py /mnt/project-files/logo/logo-pilarmas-3d.png
Ukuran besar: PILAR di atas MAS beserta matahari dan kelapa. Ukuran tab: huruf P saja supaya tetap jelas."""
import os,sys
from PIL import Image,ImageDraw,ImageFilter
L=Image.open(sys.argv[1]).convert('RGBA')
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','game')
N=1024

def potong(titik):
    """Potong bagian logo menurut garis tepi (koordinat logo asli 2168x809)."""
    m=Image.new('L',L.size,0);ImageDraw.Draw(m).polygon(titik,fill=255)
    m=m.filter(ImageFilter.GaussianBlur(0.8))
    o=L.copy();o.putalpha(Image.composite(L.getchannel('A'),Image.new('L',L.size,0),m))
    return o.crop(o.getbbox())
A=lambda t:[(170+x/2,280+y/2) for x,y in t]
B=lambda t:[(1230+x/2,280+y/2) for x,y in t]
C=lambda t:[(480+x/1.5,y/1.5) for x,y in t]

P_KIRI=[(480,625),(497,770),(490,800),(400,848),(290,888),(262,885),(232,850),(205,740),(185,600),(165,500),(145,400),(130,310),(160,262),(200,235),(300,185),(400,162),(480,165),(540,190),(585,225)]
P=potong(A(P_KIRI+[(597,262),(596,330),(590,430),(583,565),(560,585)]))
HIAS=C([(130,560),(20,560),(20,380),(160,290),(285,190),(430,140),(605,190),(600,325),(655,322),(668,341),(712,322),(745,470),(640,490)])  # kelapa kecil dan matahari, tanpa ujung daun kelapa besar
PILAR=potong(A(P_KIRI+[(605,215),(640,190)])+HIAS+A([(1480,80),(1660,72),(1760,87),(1830,150),(1845,220),(1830,330),(1798,400),(1868,550),(1840,620),(1720,653),(1660,620),(1645,610),(1640,650),(1480,650),(1465,635),(1450,655),(1320,655),(1290,570),(1255,575),(1240,660),(1110,668),(1095,672),(1000,690),(850,712),(815,700),(810,735),(650,768),(590,700),(582,590)]))
MAS=potong(B([(150,300),(160,180),(240,85),(395,88),(435,180),(505,98),(640,115),(670,180),(690,290),(715,235),(800,160),(970,180),(1000,250),(1017,310),(1060,255),(1130,205),(1230,200),(1350,240),(1425,300),(1430,350),(1400,440),(1365,480),(1420,550),(1445,650),(1420,750),(1350,840),(1230,858),(1090,808),(1040,765),(1025,745),(950,755),(895,733),(860,690),(800,723),(700,710),(680,690),(640,710),(560,702),(545,680),(480,670),(465,605),(400,637),(365,625),(355,660),(270,688),(180,682),(150,640)]))

def latar():
    """Langit biru dengan kilau di tengah, warna langit poster."""
    g=Image.new('RGB',(1,N))
    for y in range(N):
        k=y/(N-1);g.putpixel((0,y),tuple(round(a+(b-a)*k) for a,b in zip((18,92,196),(120,214,250))))
    return g.resize((N,N)).convert('RGBA')
def tempel(k,im,lebar,cx,cy,putar=0,bayang=14):
    im=im.resize((round(lebar),round(im.height*lebar/im.width)),Image.LANCZOS).rotate(putar,Image.BICUBIC,expand=True)
    x,y=round(cx-im.width/2),round(cy-im.height/2)
    if bayang:
        s=Image.new('RGBA',k.size);s.paste((6,30,80,150),(x,y+bayang),im.getchannel('A'))
        k.alpha_composite(s.filter(ImageFilter.GaussianBlur(bayang)))
    s=Image.new('RGBA',k.size);s.paste(im,(x,y));k.alpha_composite(s)
def bulat(im,r=0.2):
    m=Image.new('L',(N*2,N*2),0);ImageDraw.Draw(m).rounded_rectangle((0,0,N*2-1,N*2-1),N*2*r,fill=255)
    o=im.copy();o.putalpha(m.resize((N,N),Image.LANCZOS));return o

def besar(s=1):
    k=latar();t=lambda v:512+(v-512)*s
    tempel(k,MAS,800*s,t(530),t(735),5)
    tempel(k,PILAR,930*s,t(508),t(345),-3)
    return k
def kecil():
    k=latar()
    tempel(k,P,650,512,505,-4,18)
    return k
if __name__=='__main__':
    b,m,k=besar(),besar(0.78),bulat(kecil())
    simpan=lambda im,n,nama:im.resize((n,n),Image.LANCZOS).save(os.path.join(G,nama),optimize=True)
    simpan(b.convert('RGB'),180,'ikon-180.png')      # iPhone membulatkan sudutnya sendiri
    simpan(bulat(b),192,'ikon-192.png');simpan(bulat(b),512,'ikon-512.png')
    simpan(m.convert('RGB'),512,'ikon-maskable-512.png')  # Android memotong tepinya
    simpan(k,96,'ikon-tab.png')
    k.save(os.path.join(G,'favicon.ico'),sizes=[(16,16),(32,32),(48,48)])
