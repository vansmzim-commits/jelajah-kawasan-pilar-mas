import sys,glob,json
import os
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/base-v0.9.4.html').read()
rpg=''.join(open(f).read()+'\n' for f in sorted(glob.glob(D+'/rpg/*.js')))
assert rpg.count('/*MUSIK*/{}')==1;rpg=rpg.replace('/*MUSIK*/{}',json.dumps(json.load(open(D+'/suara/musik.json'))))  # titik loop musik dari suara/olah.py
assert rpg.count('/*LAGU*/[]')==1;rpg=rpg.replace('/*LAGU*/[]',json.dumps(json.load(open(D+'/suara/lagu.json')),ensure_ascii=False))  # daftar lagu konser dari suara/olah_lagu.py
def R(old,new,cnt=1):
    global src
    n=src.count(old)
    assert n==cnt,(n,old[:80])
    src=src.replace(old,new)
R("s:swim?1:0,d:DRIVE?1:FLY?2:0,w:waveN};","s:swim?1:0,d:DRIVE?1:FLY?2:0,w:waveN,f:window.__fp?window.__fp():0,q:window.__alat?window.__alat():'',v:window.__ava?window.__ava():'',u:window.__duel?window.__duel():0,x:window.__job?window.__job():'',b:window.__teman?window.__teman():0,k:DRIVE?MOBIL.indexOf(MBL):0,g:window.__ngk?window.__ngk():0,m:window.__konser?window.__konser():0,l:window.__roket?window.__roket():0,h:window.__mek?window.__mek():0,rl:window.__mekL?window.__mekL():0,y:window.__srg?window.__srg():0};")
R("  a.lb.visible=Math.hypot(g.position.x-pl.position.x,g.position.z-pl.position.z)<90}}","  rpgAv&&rpgAv(a,dt,t,sp);\n  a.lb.visible=Math.hypot(g.position.x-pl.position.x,g.position.z-pl.position.z)<90}}")
R("const $=id=>document.getElementById(id);","const $=id=>document.getElementById(id);\nvar rpgEv,rpgTick,rpgAv,rpgStudio,rpgLepas,rpgNear,rpgMM,rpgCanRun,rpgSpd,rpgPanelOpen,rpgBusy,rpgSky,MMO=[0,0]; // kait sistem RPG (diisi di bawah)")
R("[440,945,750,1073]]; //","[440,945,750,1073],[790,338,1045,640],[892,628,912,656],[598,-325,1249,327],[908,320,928,345],[-420.3,405.6,212,1140.5],[-2400,-87.4,-419.4,1354.4]]; // + Pantai dan laut (x -1279..-428, z -330..290), Pangkalan Antariksa (x -428..-156, z -118..198), Kota Petualang & jembatannya, Dunia Seberang & jalan gerbang utaranya;")
# ---------- v2.3: tata letak kawasan (src/tata.js) ----------
import re
R("for(let i=0;i<POLY.length;i++){const A=POLY[i],B=POLY[(i+1)%POLY.length];if(i===GATE)continue;wallLine(A,B,2,2,false)}","// pagar keliling: pagar() di src/tata.js")
R("[780,645],[775,470],[590,465],[500,440],[470,413],[265,417]]","[780,645],[779,466],[596,466],[596,413],[263,413]]")  # v2.19: batas utara dibuat siku supaya saung dan jalan tidak menembus pagar
R("const LAYOUT_LOCK=true;","""Object.assign(DEFAULT_LAYOUT,{ // v2.3: letak & arah hadap disesuaikan dengan foto udara
 kantor:[-307,-487],"banner-parkir":[-257,253,0],"perosotan-k8":[80,26,90],tangki:[-662,170],panggung:[-198,-96,90],depot:[-457,41],"menara-pandang":[-210,-166],aula:[-205.4,-518,25],"cafe-gazebo":[-104,243],"istana-balon":[255,-5],"saung-pelangi":[-141.3,228],"saung-bambu-2":[-297,527,90],"saung-bambu-3":[430,435,-90],
 cafe:[327.5,406,180],"gedung-2lantai":[42,707,180],"kantor-ghs":[677.6,-307.4,194],"kedai-eskrim":[245,465,90],masjid:[333,684,180],buaya:[-93,-54]});
const LAYOUT_LOCK=true;""")
R("new THREE.PlaneGeometry(x1-x0,z1-z0),groundMat","new THREE.PlaneGeometry(x1-x0,z1-z0,16,12),groundMat")  # dibagi kecil: bidang raksasa kadang hilang satu frame
R("const dx=x-o[0],dz=z-o[1],c=Math.cos(o[4])","const dx=x-o[0],dz=z-o[1],jg=o[2]+o[3]+1;if(dx>jg||dx<-jg||dz>jg||dz<-jg)continue;const c=Math.cos(o[4])")  # tolak cepat: penghalang jauh
def ganti(id,isi):  # ganti isi landmark(id,...) dengan versi baru
    global src
    src,n=re.subn(r"(landmark\('"+id+r"','[^']*',\d+,\d+,\(\)=>\{\n).*?(\n\}\);)",lambda m:m[1]+isi+m[2],src,count=1,flags=re.S)
    assert n==1,id
ganti('laguna','// bangunannya di src/tata.js; titik ini tetap dipakai NPC Adel')
ganti('kantor','// bangunannya di src/tata.js')
ganti('gor','// lapangannya di src/tata.js')
ganti('tangki','tank(948,372,4.5,0xdfe3e8,3.4);tank(948,384,4.5,0xdfe3e8,3.4);tank(948,396,4.5,0xdfe3e8,3.4);')
R(";landmark('cafetaria','Pilarmas Cafetaria',575,425,()=>bld(575,425,30,14,2.8,0xf2c230,0x555555,'flat'));",";")
R(" add(box,mat(0x1f5fd1),x,3.25,z).scale.set(9.5,0.15,7);\n","")  # atap gazebo diganti payung besar
# v2.3.2: kasir & maskot kedai ikut letak dan arah kedai; tiang lampu tidak berdiri di badan jalan
R("KEDAI={G,roof,v:new THREE.Vector3(),cx,cz,L:(x,z)=>[cx+z,cz-x]};","KEDAI={G,roof,v:new THREE.Vector3(),cx,cz,L:(x,z)=>{G.updateWorldMatrix(true,false);const v=G.localToWorld(new THREE.Vector3(x,0,z));return[v.x,v.z]}};")
R("g.position.set(x,0,z);g.rotation.y=Math.PI/2;scene.add(g);\n const n={g,l:g.userData.limbs,t:3","g.position.set(x,0,z);g.rotation.y=Math.PI/2+(OFF('kedai-eskrim')[2]||0)*Math.PI/180;scene.add(g);\n const n={g,l:g.userData.limbs,t:3")
R("[[450,320],[560,330],[585,450],[585,560],[620,380]","[[-52.4,-23.6,1],[-52.4,6,1],[18.8,32.3,1],[620,380]")
R("[420,560],[700,250],[560,630]].forEach(([a,b])=>{const[x,z]=freeSpot(...Q(a,b));","[700,250]].forEach(([a,b,m])=>{const[x,z]=m?[a,b]:freeSpot(...Q(a,b));")
R("[520,480],[400,465],[330,420]","[520,480],[-57.8,38.7,1],[330,420]")
R("gp(G,cyl,0x8b8b85,-2.6,4.5,-4.4,0.16,9,0.16);gp(G,box,0x8b8b85,-2.6,8.4,-3.6,0.12,0.12,1.6);gp(G,box,0xdddddd,-2.6,8.3,-2.9,0.3,0.15,0.5);circ.push([...GT.lw(-2.6,-4.4),0.3]);","gp(G,cyl,0x8b8b85,-0.5,4.5,-11.3,0.16,9,0.16);gp(G,box,0x8b8b85,-1.3,8.4,-11.3,1.6,0.12,0.12);gp(G,box,0xdddddd,-2,8.3,-11.3,0.5,0.15,0.3);circ.push([...GT.lw(-0.5,-11.3),0.3]);")
R("const v=C.G.localToWorld(new THREE.Vector3(0.4,0,-1.35)),g=human({shirt:0x1b1c1f,pants:0x3f3f46,hat:0x1b1c1f});g.position.set(v.x,0,v.z);","const v=C.G.localToWorld(new THREE.Vector3(0.4,0,-1.35)),g=human({shirt:0x1b1c1f,pants:0x3f3f46,hat:0x1b1c1f});g.position.set(v.x,0,v.z);g.rotation.y=arahG(C.G);")
R("g.rotation.y=-14*Math.PI/180;scene.add(g);","g.rotation.y=arahG(C.G);scene.add(g);")
R("const RANI=(()=>","const arahG=G=>{const d=new THREE.Vector3(0,0,1).transformDirection(G.matrixWorld);return Math.atan2(d.x,d.z)};\nconst RANI=(()=>")
R("if(d<2.4&&d<best){best=d;near=CAT}","if(d<2.4&&!near){best=2.4;near=CAT}")  # peliharaan yang mengikuti pemain tidak merebut tombol dari pedagang atau warga
R("dot(a.g.position.x,a.g.position.z,'#f472b6',5,'#ffffff')","dot(a.g.position.x,a.g.position.z,a.tm?'#22c55e':'#f472b6',a.tm?6:5,'#ffffff')")  # teman = titik hijau
# Logo 3D Pilar Mas (v2.3.1): papan digambar kanvas dulu, lalu diganti gambar logo begitu selesai dimuat
R("const ledTex=cv(1024,96,","""const logoPM=(()=>{const W=900,H=336,siap=[];let tex=null;
 const pasang=([m,w])=>{const g=new THREE.PlaneGeometry(w,w*H/W),mt=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:0.1});m.geometry=g;m.material=mt;const b=new THREE.Mesh(g,mt);b.rotation.y=Math.PI;b.position.z=-0.04;m.add(b)};
 new THREE.TextureLoader().load('logo-pilarmas.webp',t=>{t.anisotropy=R.capabilities.getMaxAnisotropy();tex=t;siap.splice(0).forEach(pasang)},undefined,()=>{});
 return(m,w)=>{tex?pasang([m,w]):siap.push([m,w]);return m}})();
const ledTex=cv(1024,96,""")
R("fp(G,ornTex,4.4,1.8,2.2,7.3,0,1);","logoPM(fp(G,ornTex,4.4,1.8,2.2,7.55,0,1),6.6);")
R("m.position.set(x,4.0,z);scene.add(m);\n [-1.4,1.4]","m.position.set(x,4.2,z);scene.add(m);logoPM(m,5.8);\n [-1.4,1.4]")
R(" gp(G,cyl,0x6b4f35,3,2.5,10,0.4,5,0.4);const tc=gp(G,new THREE.IcosahedronGeometry(4.5,1),0x3f7d35,3,8,10);tc.scale.y=0.8;circ.push([...GT.lw(3,10),0.6]);\n","")  # pohon gerbang menembus tembok
R("palmG=new THREE.ConeGeometry(2.6,1.3,7),leafG=new THREE.IcosahedronGeometry(2.2,0)","palmG=daunKelapa(),leafG=tajuk()")
R("let seed=7;const rnd=","""// tajuk pohon: beberapa gumpal daun; kelapa: sembilan pelepah melengkung
function tajuk(){const P=[],N=[],v=new THREE.Vector3();[[0,0,0,1.7],[1.1,-.35,.6,1.15],[-1.05,-.3,-.5,1.2],[-.4,-.4,1.1,1.05],[.2,.95,-.2,1.15]].forEach(([a,b,c,r])=>{const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);N.push(v.x,v.y,v.z);P.push(a+v.x*r,b+v.y*r*.88,c+v.z*r)}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g}
function daunKelapa(){const P=[];for(let i=0;i<9;i++){const a=i/9*Math.PI*2,c=Math.cos(a),s=Math.sin(a),q=[[0,.1,.12],[1,.62,.42],[2.1,.35,.4],[3,-.75,.05]],t=([r,y,w],k)=>[c*r-s*w*k,y-Math.abs(k)*w*.45,s*r+c*w*k];for(let j=0;j<3;j++)for(const k of[-1,1]){const A=t(q[j],0),B=t(q[j+1],0),C=t(q[j+1],k),D=t(q[j],k);[[A,B,C],[A,C,D],[A,C,B],[A,D,C]].forEach(f=>f.forEach(v=>P.push(...v)))}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g}
let seed=7;const rnd=""")
R("plantTrees();\n",open(D+'/tata.js').read()+open(D+'/antariksa_bahan.js').read()+open(D+'/antariksa_ilmu.js').read()+open(D+'/antariksa.js').read()+open(D+'/pantai_bahan.js').read()+open(D+'/pantai.js').read()+open(D+'/pelabuhan.js').read()+"tataBangunan();tataTaman();bangunAntariksa();bangunPantai();bangunPelabuhan();\n")
R("at:sh('kantor',690,1012)","at:Q(428,316)")
R("W(...Q(528,372)),K=kendaraan(","W(...Q(541,382)),K=kendaraan(")
R("at:Q(568,520),path:[Q(568,520),Q(568,595)]","at:Q(573,505),path:[Q(573,505),Q(573,556)]")
R("at:Q(588,525),path:[Q(588,525),Q(588,598)]","at:Q(581,508),path:[Q(581,508),Q(581,558)]")
R("[Q(568,470),Q(590,520),","[Q(566,424),Q(566,462),")
R("[Q(400,560),Q(450,560),","[Q(430,546),Q(500,546),")
R("[Q(728,445),Q(730,540),","[Q(728,435),Q(728,480),")
R("[Q(450,605),Q(535,605),","[Q(425,557),Q(425,598),")
R("[Q(300,410),Q(420,412),","[Q(300,397),Q(362,397),")
R(" P902,651","")
R("let near=null;const interact=()=>{if(near&&!dlgOpen&&playing)near.talk()};","let near=null;const interact=()=>{if(near&&!dlgOpen&&playing){rpgEv&&rpgEv('talk',near);near.talk()}};")
R("const fast=keys.ShiftLeft||keys.ShiftRight||run;","const fast=(keys.ShiftLeft||keys.ShiftRight||run)&&(!rpgCanRun||rpgCanRun());")
R("const n=Math.min(l,1)/l,sp=(swim?(fast?5.5:3.6):(fast?13:7))*dt;","const n=Math.min(l,1)/l,sp=(swim?(fast?5.5:3.6):(fast?13:7))*dt*(rpgSpd?rpgSpd():1);")
R(" mpUpdate(dt,t);\n"," mpUpdate(dt,t);rpgTick&&rpgTick(dt,t,p,l>0.1,fast);\n")
R(" const showP=!!near&&playing&&!dlgOpen;"," rpgNear&&playing&&rpgNear(p);\n const showP=!!near&&playing&&!dlgOpen;")
R("$('pverb').textContent=(veh||spt)?'':'Bicara dengan ';$('talk').textContent=veh?(FLY||DRIVE?'KELUAR':'NAIK'):spt?'PAKAI':'BICARA'}",
  "$('pverb').textContent=near.verb!==undefined?near.verb:(veh||spt)?'':'Bicara dengan ';$('talk').textContent=near.btn||(veh?(FLY||DRIVE?'KELUAR':'NAIK'):spt?'PAKAI':'BICARA')}")
R("function drawMM(){mg.drawImage(base,0,0);","function drawMM(){mg.drawImage(base,0,0);rpgMM&&rpgMM();")
R("let z=null;for(const q of ZONES)if(Math.hypot(a-q[2],b-q[3])<q[4]){z=q;break}","let z=null;for(const q of ZONES)if(Math.hypot(a-q[2],b-q[3])<q[4]&&(!q[5]||(a>785&&a<1050&&b>330&&b<645))){z=q;break}")
R("if(z!==zone){zone=z;if(z)toast(z[0],z[1])}}","if(z!==zone){const sama=z&&zone&&z[0]===zone[0];zone=z;if(z&&!sama){toast(z[0],z[1]);rpgEv&&rpgEv('zone',z[0])}}}")
R("function complete(id){ST[id].s=2;","function complete(id){rpgEv&&rpgEv('mission',id);ST[id].s=2;")
R("ST.hydro.got.push(i);save();refresh();","ST.hydro.got.push(i);save();refresh();rpgEv&&rpgEv('item');")
R("ST.pool.got.push(i);save();refresh();","ST.pool.got.push(i);save();refresh();rpgEv&&rpgEv('item');")
R("ST.net.fixed.push(i);r.led.visible=true;save();refresh();","ST.net.fixed.push(i);r.led.visible=true;save();refresh();rpgEv&&rpgEv('item');")
R("function serve(i){ST.gh.served.push(i);save();refresh();","function serve(i){ST.gh.served.push(i);save();refresh();rpgEv&&rpgEv('item');")
R("const ok=j===ans;toast(","const ok=j===ans;if(ok&&rpgEv)rpgEv('quiz');toast(")
R("function holdItem(it){","function holdItem(it){rpgEv&&rpgEv('jajan',it);")
R("v0.9.4 · gerbang tengah, peta baru, helikopter","v1.0.0 · Kota Petualang & dunia RPG")
R("<p>Keliling kawasan, temui warga tiap divisi, dan selesaikan misinya untuk jadi Duta Pilar Mas.</p>","<p>Keliling kawasan, temui warga tiap divisi, dan selesaikan misinya untuk jadi Duta Pilar Mas.</p>\n<p style=\"color:#ffe08a;font-weight:800\">⚔️ BARU: Kota Petualang! Naik level, kumpulkan bintang, beli senjata & armor, dan bersihkan monster sampah.</p>")
R("refresh();requestAnimationFrame(loop);\n",rpg+"refresh();requestAnimationFrame(loop);\n")
assert src.count('jajan, dan naik mobil. Bisa')==1;src=src.replace('jajan, dan naik mobil. Bisa','jajan, naik mobil, lalu jadi ksatria di Kota Petualang: naik level, beli senjata dan zirah, lawan monster sampah lewat kuis, dan buka peti harta. Bisa')
# v2.8: naga terbang GM (src/rpg/hz_zterbang.js)
R("swim=!FLY&&inPool(p.x,p.z);","swim=!FLY&&!DRIVE&&!window.__terbang&&inPool(p.x,p.z);")
R("if(!hit(p.x+vx,p.z,p.y))p.x+=vx;if(!hit(p.x,p.z+vz,p.y))p.z+=vz;","const hl=window.__terbang||window.__mekJalan||hit;if(!hl(p.x+vx,p.z,p.y))p.x+=vx;if(!hl(p.x,p.z+vz,p.y))p.z+=vz;")
R("  if(!FLY){const g0=groundAt(","  if(!FLY&&!window.__terbang&&!(DRIVE&&MBL.air)){const g0=groundAt(")
R("FLY?17:10","FLY?17:window.__camJ||10",2)
R("camO.set(p.x,p.y+1.6,p.z);","camO.set(p.x,p.y+1.6+(window.__camY||0),p.z);")
R("p.y+1.6+Math.sin(pitch)*camD","p.y+1.6+(window.__camY||0)+Math.sin(pitch)*camD")
R("cam.lookAt(p.x,p.y+1.6,p.z)}","cam.lookAt(p.x+GSR.x,p.y+1.6+(window.__camY||0)+GSR.y,p.z+GSR.z)}")
# v2.14: selama bertarung hanya camTick (gz_fight.js) yang mengatur kamera. Dulu kamera jalan-jalan ikut menimpanya
# dan menoleh ke pemain yang melompat maju mundur, sehingga seluruh layar ikut terayun.
R("if(TL.on)tlCam(dt);else{camHit(p);","if(TL.on)tlCam(dt);else if(!(rpgBusy&&rpgBusy())){camHit(p);")
R("cam.position.lerp(cp,Math.min(1,dt*8))","GSR.v=Math.min(8,GSR.v+dt*4);cam.position.lerp(cp,Math.min(1,dt*GSR.v))")
R("last=t;if(playing)clock+=dt;","last=t;rpgLepas&&rpgLepas();if(rpgStudio&&rpgStudio(dt,t))return;if(playing)clock+=dt;")
R("a.lb=label(nick,c.n,2.4)","a.lb=label(nick,c.lb||c.n,2.4)")
sys.path.insert(0,D);import start_ui;src=start_ui.apply(src)
R("let f=0,r=0;if(playing&&!dlgOpen&&!ACT&&!DRIVE&&!FLY){","let f=0,r=0;if(playing&&!dlgOpen&&!ACT&&!DRIVE&&!FLY&&!(rpgBusy&&rpgBusy())){")
R("else if(dlgOpen||window.__petT>0)n='Wave';","else if(!(rpgBusy&&rpgBusy())&&(dlgOpen||window.__petT>0))n='Wave';")
R("if(near&&!dlgOpen&&playing){rpgEv","if(near&&!dlgOpen&&playing&&!(rpgBusy&&rpgBusy())){rpgEv")
R("var rpgEv,rpgTick,rpgAv,","const GSR={x:0,y:0,z:0,v:8}; // geseran titik pandang, mengecil sendiri sesudah bertarung\nvar PET_ON=true;try{PET_ON=localStorage.getItem('pilarmas-peliharaan')!=='0'}catch(e){}\nvar rpgEv,rpgTick,rpgAv,")
R("C.ph+=mv*5.5;","C.ph+=Math.min(mv*5.5,dt*22);")
R(" catUpdate(dt,t,p);pingoUpdate("," if(PET_ON&&CATON)catUpdate(dt,t,p);pingoUpdate(")
R("MYAN=n;if(AD){AD.m.position.y=","if(window.__ride&&!swim&&!ACT){n='Idle';ts=1}MYAN=n;if(AD){AD.m.position.y=")
R(" {const d=Math.hypot(p.x-CAT.g.position.x"," if(PET_ON&&CATON){const d=Math.hypot(p.x-CAT.g.position.x")
R("const mpStatus=t=>{$('mpst').textContent=t};","const mpStatus=t=>{$('mpst').textContent=t;const sv=$('srv');if(sv)sv.classList.toggle('off',/belum bisa|Gagal|terputus/.test(t))};")
R("MP.code=cleanCode(localStorage.getItem('pilarmas-room'))","MP.code='' /* v1.1: satu server untuk semua pemain */")
R("$('rcode').addEventListener('change',","if(0)$('rcode').addEventListener('change',")
R("el.textContent=MP.ch?`👥 ${MP.av.size+1} pemain online · room ${MP.code||'umum'}`:''}","el.textContent=MP.ch?`${MP.av.size+1} online`:'';const sc=$('scount'),sv=$('srv');if(sc)sc.textContent=MP.ch?`👥 ${MP.av.size+1} online`:'–';if(sv)sv.classList.toggle('on',!!MP.ch)}")
R("mpStatus('Masuk room “'+(code||'umum')+'”…')","mpStatus('Menyambungkan ke server…')")
R("mpStatus('🟢 Terhubung · room '+(MP.code||'umum')+note+'. Teman yang membuka link game ini dengan kode room yang sama akan muncul di dunia yang sama'+(MP.p2p?' (butuh beberapa detik untuk saling menemukan).':'.'))","mpStatus('Tersambung. Semua pemain otomatis masuk dunia yang sama'+(MP.p2p?' (teman muncul dalam beberapa detik).':'.'))")
# v2.55: laut di Pantai Pilar Mas (src/pantai.js, src/rpg/hz_zzzz_pantai.js): tinggi air ikut ombak, batas renang di garis pelampung
# v2.56: perahu (MOBIL dengan air:true, src/rpg/hz_zzzz_perahu.js): pemain lain di perahu tetap terlihat, duduk
R("const drive=s.d===1;g.visible=!drive;","const drive=s.d===1;g.visible=!drive||!!(MOBIL[s.k|0]||CAR).air;")
R("G.traverse(o=>{if(o.isSprite)o.visible=false;if(o.name==='rd'","G.traverse(o=>{if(o.isSprite)o.visible=false;if(o.name==='peer')o.visible=true;if(o.name==='rd'")
R("const inPool=","let inPool=")
R("p.y+=(-0.35+Math.sin(t/420)*0.05-p.y)*Math.min(1,dt*5);","const airY=window.__laut?__laut(p):0;p.y+=(airY-0.35+Math.sin(t/420)*0.05-p.y)*Math.min(1,dt*5);")
R("1.1,0.22,p.z+","1.1,0.22+airY,p.z+")
R(" for(const b of boxes)if(x>b[0]-PR"," if(x<-500&&z>-400&&x<PNTI.xb)return true;\n for(const b of boxes)if(x>b[0]-PR")
# v2.6: daratan Pulau Langit (z < -1000) ditentukan src/rpg/gz_zzlangit.js
R("const hit=(x,z,y=0)=>{const[px,py]=P2(x,z);if(!inPoly(px,py)&&!inStreet(px,py))return true;","const hit=(x,z,y=0)=>{if(z<-1000){if(!langitDarat||!langitDarat(x,z))return true}else{const[px,py]=P2(x,z);if(!inPoly(px,py)&&!inStreet(px,py))return true}")
# v2.58: kapal induk benteng (src/rpg/hz_zzzzzz_zzzzzkapal.js) bergerak, jadi tabrakannya dihitung sendiri. null = kapal tidak ada di titik itu
# v2.64: helikopter yang lepas landas dari kapal boleh lebih tinggi dari 140 m
R("na=Math.min(140,y+H.vs*dt)","na=Math.min(window.__atapHeli||140,y+H.vs*dt)")
R("const hit=(x,z,y=0)=>{if(z<-1000)","const hit=(x,z,y=0)=>{if(window.__kapal){const k=__kapal(x,z,y);if(k!==null)return k}if(z<-1000)")
R("y:window.__srg?window.__srg():0};","y:window.__srg?window.__srg():0,ki:window.__kiw?window.__kiw():0,kn:window.__kin?window.__kin():0,kd:window.__kid?window.__kid():0,wr:window.__wr?window.__wr():0,bt:window.__kawan?window.__kawan():0};")
R("var rpgEv,rpgTick,","var langitDarat,rpgEv,rpgTick,")
R("var PET_ON=true;",open(D+'/akun.js').read()+"\nvar PET_ON=true;")
R("mx=px=>6+(px-QX-180)*k,my=py=>6+(py-QY-100)*k;","mx=px=>6+(px-QX-180-MMO[0])*k,my=py=>6+(py-QY-100-MMO[1])*k;")  # MMO = geseran peta kecil di Dunia Seberang
# v2.4: tanpa font Georgia tulisannya lebih lebar dan terpotong, jadi dibatasi selebar kanvas
R("g.strokeText('RAJA COFFEE PILAR MAS',w/2,100);g.fillStyle='#e11d2e';g.fillText('RAJA COFFEE PILAR MAS',w/2,100)","g.strokeText('RAJA COFFEE PILAR MAS',w/2,100,w-24);g.fillStyle='#e11d2e';g.fillText('RAJA COFFEE PILAR MAS',w/2,100,w-24)")
R("sun.target.position.set(q.x,0,q.z)}applyDay(dt,p);","sun.target.position.set(q.x,0,q.z)}applyDay(dt,p);rpgSky&&rpgSky(dt,t,p);")
# v2.4.2: nomor versi diambil dari tulisan di menu utama; versi.json dibaca halaman lama untuk tahu ada versi baru
# v2.15: gerak kaki jalan dan lari dihitung gz_zgerak.js mengikuti kecepatan; klip Walk/Run hanya untuk yang jauh.
# Yang dikirim ke pemain lain (MYAN) tetap nama klip lama.
R("adAct(n,ts);AD.mx.update(dt)","{const q=/^(Walk|Run)$/.test(n)&&window.__lk&&window.__lk();adAct(q?'Idle':n,q?1:ts)}AD.mx.update(dt)")
R("avAct(a,n,ts);a.ad.mx.update(dt)","{const q=/^(Walk|Run)$/.test(n)&&window.__lkA&&window.__lkA(a);avAct(a,q?'Idle':n,q?1:ts)}a.ad.mx.update(dt)")
# mulai melangkah bertahap, tidak langsung kecepatan penuh
R("sp=(swim?(fast?5.5:3.6):(fast?13:7))*dt*(rpgSpd?rpgSpd():1);","sp=(swim?(fast?5.5:3.6):(fast?13:7))*dt*(rpgSpd?rpgSpd():1)*(LJ=Math.min(1,LJ+dt*4));")
R(" else walk*=0.85;"," else{walk*=0.85;LJ=0.3}")
R("var langitDarat,","let LJ=0.3;var langitDarat,")
# v2.18: kamera bebas ke segala arah. pitch > KMIN: kamera naik dan menunduk seperti biasa. pitch < KMIN: kamera tetap
# di belakang pemain dekat tanah (tidak menembus lantai) dan hanya pandangannya yang mendongak sebesar KDG.
R("let onG=true;const keys={};","const KMIN=0.06,pitchK=()=>Math.max(KMIN,pitch);let KDG=0;\nlet onG=true;const keys={};")
R("pitch=Math.max(0.12,Math.min(1.1,pitch+(e.clientY-drag.y)*0.004))","pitch=Math.max(-1.45,Math.min(1.4,pitch+(e.clientY-drag.y)*0.006))")
R("addEventListener('pointerup',e=>{if(drag&&drag.id===e.pointerId)drag=null});","['pointerup','pointercancel'].forEach(v=>addEventListener(v,e=>{if(drag&&drag.id===e.pointerId)drag=null}));")
R("camV.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));","{const k=pitchK();camV.set(Math.sin(yaw)*Math.cos(k),Math.sin(k),Math.cos(yaw)*Math.cos(k))}")
R("cp.set(p.x+Math.sin(yaw)*Math.cos(pitch)*camD,p.y+1.6+(window.__camY||0)+Math.sin(pitch)*camD,p.z+Math.cos(yaw)*Math.cos(pitch)*camD);","const k=pitchK();cp.set(p.x+Math.sin(yaw)*Math.cos(k)*camD,p.y+1.6+(window.__camY||0)+Math.sin(k)*camD,p.z+Math.cos(yaw)*Math.cos(k)*camD);")
# dari atas kepala kamera mengikuti lebih rapat, supaya tidak tertinggal lalu berbalik arah saat pemain berlari
R("cam.position.lerp(cp,Math.min(1,dt*GSR.v));","cam.position.lerp(cp,Math.min(1,dt*(GSR.v+Math.max(0,k-1.1)*60)));")
R("p.z+GSR.z)}\n","p.z+GSR.z);KDG+=(k-pitch-KDG)*Math.min(1,dt*GSR.v);if(KDG>1e-4)cam.rotateX(Math.min(KDG,Math.max(0,1.48-Math.atan2(p.y+1.6+(window.__camY||0)+GSR.y-cam.position.y,Math.hypot(p.x+GSR.x-cam.position.x,p.z+GSR.z-cam.position.z)))))}else KDG=0;\n")
R("seret mouse putar kamera","seret mouse lihat ke segala arah")
# tombol gerak dilepas setiap kali browser tidak akan mengirim tanda lepasnya (pindah jendela atau tab, screenshot, menu klik kanan,
# mengetik), supaya karakter tidak berjalan sendiri. Kalau masih ditahan, pengulangan tombol dari keyboard menyambungnya lagi.
# Tombol lain yang ditahan cukup mendengar 'lepas-tombol'. keyup ditangkap lebih dulu (capture) karena kotak isian menghentikannya.
R("addEventListener('keyup',e=>keys[e.code]=false);","""addEventListener('keyup',e=>{keys[e.code]=false;if(/^Meta/.test(e.code))lepasTombol()},true);
function lepasTombol(){for(const k in keys)keys[k]=false;HKEY.up=HKEY.dn=false;drag=null;joyLepas();dispatchEvent(new Event('lepas-tombol'))}
addEventListener('blur',lepasTombol);document.addEventListener('visibilitychange',()=>{if(document.hidden)lepasTombol()});
addEventListener('contextmenu',e=>{if(!e.defaultPrevented&&e.pointerType!=='touch'&&!document.body.classList.contains('touch'))lepasTombol()});
addEventListener('focusin',e=>{if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))lepasTombol()});""")
R("const jend=e=>{if(e.pointerId===jid){jid=null;jx=jy=0;knob.style.transform=''}};joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);","function joyLepas(){jid=null;jx=jy=0;knob.style.transform=''}\nconst jend=e=>{if(e.pointerId===jid)joyLepas()};['pointerup','pointercancel','lostpointercapture'].forEach(v=>joy.addEventListener(v,jend));")
# v2.21: tombol Menu membuka jendela menu (h_menu.js), menu awal dibuka dari sana; tulisan tombol mic tidak menimpa ikonnya
R("$('menuBtn').addEventListener('click',openMenu);","")
R("b.textContent='🎤 Mic ON';","b.lastChild.textContent='Nyala';")
R("b.textContent=on?'🎤 Mic ON':'🔇 Mic OFF'","b.lastChild.textContent=on?'Nyala':'Mati'")
# gaya tombol HUD lama; sekarang di rpg/j_layout.js
src,n=re.subn(r"^#menuBtn\{position:fixed.*\n|^#waveBtn,#chatBtn,#micBtn\{position:fixed.*\n|^#chatBtn\{top:298px\}.*\n|^@media\(max-width:600px\)\{#menuBtn.*\n","",src,flags=re.M);assert n==4,n
# v2.20: kunci kamera (src/rpg/j_kunci.js)
R("if(!drag||drag.id!==e.pointerId)return;yaw-=","if(!drag||drag.id!==e.pointerId)return;if(window.__kunciTick&&KUNCI){__kunciGeser(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY;return}yaw-=")
R("else if(!(rpgBusy&&rpgBusy())){camHit(p);","else if(!(rpgBusy&&rpgBusy())){if(KUNCI)__kunciTick(dt,l>0.1);camHit(p);")
R("seret mouse lihat ke segala arah","seret mouse lihat ke segala arah · K kunci kamera")
import re;VER=re.search(r'id="load">v(\d+\.\d+\.\d+)',src).group(1)
# v2.51.1: logo Pilar Mas di tab browser dan layar utama HP (gambarnya dari src/ikon/buat_ikon.py). ?v= dinaikkan kalau gambarnya diganti
IKON='''<link rel="icon" href="favicon.ico?v=1" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/png" href="ikon-tab.png?v=1" sizes="96x96">
<link rel="apple-touch-icon" href="ikon-180.png?v=1">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#10335f">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Pilar Mas">
'''
R("<title>Jelajah Kawasan Pilar Mas</title>\n","<title>Jelajah Kawasan Pilar Mas</title>\n"+IKON+"<script>\n"+open(D+'/pembaruan.js').read().replace('@VERSI@',VER)+open(D+'/aplikasi.js').read()+"</script>\n")
# v2.19: peta kecil = potret game dari atas (px foto u 163,5..1066,5 dan v 83,5..793,8), disimpan di dalam halaman
import base64
_pm=D+'/peta-mini.webp'
R('@@PETA_MINI@@','data:image/webp;base64,'+base64.b64encode(open(_pm,'rb').read()).decode() if os.path.exists(_pm) else '')
open(D+'/../game/sw.js','w').write(open(D+'/sw.js').read())  # v2.90: aplikasi HP dan komputer
open(D+'/../game/versi.json','w').write(json.dumps({'v':VER})+'\n')
open(D+'/../game/index.html','w').write(src)
print('ok',len(src))
