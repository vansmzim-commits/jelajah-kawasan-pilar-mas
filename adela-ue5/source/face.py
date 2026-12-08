# Lukis tekstur wajah Adela (equirectangular, depan = tengah) untuk tiap ekspresi
from PIL import Image, ImageDraw, ImageFilter
import math, sys
W,H=2048,1024; K=W/360
SK=(247,214,196); OUT='/home/claude/adela/tex/'
def P(lon,lat): return (W/2+lon*K, (90-lat)*K)
def base():
    im=Image.new('RGBA',(W,H),SK+(255,));return im
def blush(d):
    lay=Image.new('RGBA',(W,H),(0,0,0,0));g=ImageDraw.Draw(lay)
    for s in(-1,1):
        x,y=P(s*41,-19);g.ellipse([x-62,y-34,x+62,y+34],fill=(246,140,150,120))
    return lay.filter(ImageFilter.GaussianBlur(14))
def eye_open(g,s,look=(0,0),size=1.0,lid=0):
    x,y=P(s*24,-4);w,h=64*size,80*size
    g.ellipse([x-w,y-h,x+w,y+h],fill=(255,255,255))
    ix,iy=x+look[0]*18,y+look[1]*18+6;iw,ih=54*size,68*size
    g.ellipse([ix-iw,iy-ih,ix+iw,iy+ih],fill=(92,52,28))
    g.ellipse([ix-iw*.72,iy-ih*.62,ix+iw*.72,iy+ih*.82],fill=(140,86,44))
    g.ellipse([ix-iw*.42,iy-ih*.42,ix+iw*.42,iy+ih*.42],fill=(36,20,12))
    g.ellipse([ix-iw*.62,iy-ih*.70,ix-iw*.05,iy-ih*.12],fill=(255,255,255))
    g.ellipse([ix+iw*.18,iy+ih*.22,ix+iw*.48,iy+ih*.55],fill=(255,255,255,230))
    # garis bulu mata atas tebal + kibasan
    g.arc([x-w-6,y-h-6,x+w+6,y+h+6],200,340,fill=(52,30,20),width=16)
    ox=x+s*(w+4);g.line([ox-s*14,y-h*.55,ox+s*16,y-h*.95],fill=(52,30,20),width=12)
    if lid: g.rectangle([x-w-8,y-h-8,x+w+8,y-h+lid],fill=SK)
def eye_closed(g,s,happy=True):
    x,y=P(s*24,-6)
    if happy: g.arc([x-62,y-30,x+62,y+60],195,345,fill=(52,30,20),width=16)
    else: g.arc([x-62,y-70,x+62,y+20],15,165,fill=(52,30,20),width=16)
def brow(g,s,tilt=0,lift=0):
    x,y=P(s*24,17+lift);g.line([x-s*52,y+tilt*s*0+tilt,x+s*44,y-tilt*0-tilt*0.2*1],fill=(110,66,40),width=13) if False else None
    a=(x-50,y+(tilt if s<0 else -tilt*0)), (x+50,y+(tilt if s>0 else 0))
    inner=x-s*50; outer=x+s*50
    g.line([(inner,y+tilt),(x,y-6),(outer,y+4)],fill=(110,66,40),width=12,joint='curve')
def nose(g):
    x,y=P(0,-16);g.ellipse([x-9,y-6,x+9,y+6],fill=(228,170,150))
def mouth(g,kind):
    x,y=P(0,-29)
    if kind=='smile':
        g.chord([x-66,y-44,x+66,y+52],0,180,fill=(150,40,52));g.ellipse([x-34,y+10,x+34,y+50],fill=(240,110,120))
        g.rectangle([x-50,y+2,x+50,y+12],fill=(255,255,255))
    elif kind=='laugh':
        g.chord([x-80,y-56,x+80,y+70],0,180,fill=(150,40,52));g.ellipse([x-42,y+18,x+42,y+66],fill=(240,110,120));g.rectangle([x-62,y-2,x+62,y+12],fill=(255,255,255))
    elif kind=='o': g.ellipse([x-26,y-14,x+26,y+40],fill=(140,40,50))
    elif kind=='small': g.arc([x-34,y-20,x+34,y+16],20,160,fill=(170,60,70),width=10)
    elif kind=='frown': g.arc([x-40,y+6,x+40,y+50],200,340,fill=(170,60,70),width=10)
    elif kind=='flat': g.line([x-34,y+12,x+30,y+18],fill=(170,60,70),width=10)
    elif kind=='side': g.arc([x-10,y-10,x+50,y+20],20,150,fill=(170,60,70),width=10)
def face(name,eyes,mth,brows=(0,0)):
    im=base();im.alpha_composite(blush(None));g=ImageDraw.Draw(im)
    for s in(-1,1):
        e=eyes(s)
        if e[0]=='open': eye_open(g,s,*e[1:])
        else: eye_closed(g,s,e[1])
        brow(g,s,brows[0],brows[1])
    nose(g);mouth(g,mth)
    im=im.resize((1024,512),Image.LANCZOS).convert('RGB');im.save(OUT+f'Adela_Face_{name}.png');return im
E={'Senang':(lambda s:('open',),'smile',(0,0)),
 'Tertawa':(lambda s:('closed',True),'laugh',(0,2)),
 'MataBerkedip':(lambda s:('closed',True) if s>0 else ('open',),'smile',(0,0)),
 'Terkejut':(lambda s:('open',(0,0),1.12),'o',(-8,6)),
 'Penasaran':(lambda s:('open',(0.6,-0.5)),'small',(-4,3)),
 'Berpikir':(lambda s:('open',(-0.6,-0.8)),'side',(4,0)),
 'Sedih':(lambda s:('open',(0,0.3),1,26),'frown',(-14,-2)),
 'Kesal':(lambda s:('open',(0,0),1,30),'flat',(18,-4)),
 'Semangat':(lambda s:('closed',True),'laugh',(-4,3))}
for k,(e,m,b) in E.items(): face(k,e,m,b)
# lembar ringkas untuk dicek
ims=[Image.open(OUT+f'Adela_Face_{k}.png').crop((312,96,712,416)) for k in E]
sheet=Image.new('RGB',(400*3,320*3));[sheet.paste(im,(400*(i%3),320*(i//3))) for i,im in enumerate(ims)];sheet.save('/home/claude/adela/face_sheet.png')
