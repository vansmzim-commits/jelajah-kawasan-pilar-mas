/* =====================================================================
   SI RUKUN — anak naga dari Telur Senandung, peliharaan pemain setelah cerita Arga tamat (docs/ras/arga.md bagian 5 dan 8).
     Tumbuh tiga tahap dari poin RS.arg.r[0]: kecil, remaja (RKTU[0]), dewasa (RKTU[1]) yang bisa ditunggangi di mana saja.
     Di planet Arga, Si Rukun dewasa juga bisa terbang di antara menara dan berenang di laguna (rkuTerbang). Di luar Arga ia berlari melayang.
     Daftarnya di PETS (hz_pet.js). Bentuknya argRukun() di e_model_ras_arga.js, di sini hanya diatur ukurannya.
     Pemain lain: huruf terakhir presence "q" = 1 bila ditunggangi, 2 sampai 4 = tahap 1 sampai 3 (versi lama membacanya sebagai tidak ditunggangi).
   ===================================================================== */
const RKUK=[.8,1.2,2.05],RKUN=['anak naga kecil','naga remaja','naga dewasa'],rkuTahap=(n=rukunPoin())=>n>=RKTU[1]?3:n>=RKTU[0]?2:1;
const RKUP=[1,2,3].map(i=>({id:'rukun:'+i,n:'Si Rukun',sp:'Naga Arga',big:i>2,ry:RKRY,rukun:i}));
if(!RS.pets.st.rukun)RS.pets.st.rukun={kn:80,ak:0};
{const f=petMesh;petMesh=function(id){if(!/^rukun/.test(id))return f(id);const g=new THREE.Group(),isi=argRukun(),th=+id.slice(6)||0,s=RKUK[(th||rkuTahap())-1];g.userData.nc=true;isi.scale.setScalar(s);g.add(isi);g.userData.h=1.25*s;const lb=label('Si Rukun','Naga Arga · sahabatmu',2.2);lb.position.y=1.25*s+.45;g.add(lb);g.traverse(e=>{e.userData.nc=true});return{g,isi,body:new THREE.Object3D(),legs:[],head:null,tail:null,lb,ph:0,stuck:0,rukun:th||0}}}
{const f=petAnim;petAnim=function(o,dt,t,mv,big){if(o.rukun===undefined)return f(o,dt,t,mv,big);const s=RKUK[(o.rukun||rkuTahap())-1];if(!o.rukun&&o.isi.scale.x!==s){o.isi.scale.setScalar(o.isi.scale.x+(s-o.isi.scale.x)*Math.min(1,dt*2));if(Math.abs(o.isi.scale.x-s)<.005)o.isi.scale.setScalar(s);o.g.userData.h=1.25*s;if(o.lb)o.lb.position.y=1.25*s+.45}
 const air=o.rukun?o.g.position.y>2:NG.air;o.kp=(o.kp||0)+((mv>.3||air?1:0)-(o.kp||0))*Math.min(1,dt*6);o.isi.userData.gerak(t,o.kp>.5?1:0);o.isi.rotation.x=o.kp*(air?-(NG.vs||0)*.03:.06)}}
{const f=alatKode;alatKode=function(){const q=f();return PET_ON&&RS.pets.act==='rukun'&&!RIDE.on?q.slice(0,8)+(1+rkuTahap()):q};window.__alat=alatKode}
{const f=alatBaca;alatBaca=function(q){const o=f(q);if(o.pet&&o.pet.id==='rukun'){const c=+q[8];o.naik=c===1;o.pet=RKUP[c===1?2:Math.max(0,Math.min(2,(c||2)-2))]}return o}}
// suara: empat nada siulan pemain, dijawab pekik kecil
const rkuNada=i=>arNada('bilah',ARGA.lagu.dasar+ARGA.lagu.skala[i%5]+1200,.5),rkuSiul=()=>{const s=amS().s;(s.length===4?s:[0,2,4,2]).forEach((i,k)=>setTimeout(()=>rkuNada(i),k*190))};
{const f=SFX.pet;SFX.pet=id=>{if(id!=='rukun')return f(id);if(amBuka())rkuSiul();setTimeout(()=>bunyi('raung',{v:.3,r:[2.3,1.9,1.45][rkuTahap()-1],acak:.06}),820)}}

/* ---------- sarang di Panggung Tiba: makan, siulan, tumbuh ---------- */
const rkuIkut=()=>PET_ON&&RS.pets.act==='rukun'&&RS.pets.own.includes('rukun');
function rkuAjak(){if(RS.pets.act!=='rukun'||!PET_ON){petAct('petuse','rukun');rsave(true)}toast('🐲 Si Rukun ikut denganmu!',rkuTahap()>2?'Tekan tombol Naik untuk menungganginya':'Ia akan mengikutimu dan membantu bertarung')}
// rayakan pergantian tahap sekali; dipanggil setelah diberi makan dan tiap detik dari ..._xe_arga_bab.js (poin juga datang dari misi lain)
function rkuTumbuh(){const s=amS(),b=rkuTahap();if(b<=Math.max(1,s.r[4]))return false;s.r[4]=b;rsave(true);SFX.magic();const p=pl.position;burst(p.x,2,p.z,30,0x2ec4b6,6);
 if(b===2){say('🐲 Si Rukun tumbuh!','Si Rukun sekarang <b>naga remaja</b>. Bulu sayapnya mulai tebal, dan ia sudah berani terbang setinggi pohon kelapa.<br><small>Selesaikan misi lain dan beri makan setiap hari sampai ia cukup besar untuk ditunggangi.</small>',[{t:'Cepat besar, ya! 💛',p:1}]);return true}
 amTuntas('rukun','🐲 Si Rukun dewasa!','Si Rukun merentangkan sayap dan menunduk di depanmu. <b>Sekarang kamu boleh menungganginya!</b><br>Tekan tombol <b>Naik</b> di mana saja. Di planet Arga ia juga bisa <b>terbang</b> dan <b>berenang</b> di laguna.','🐉 Ayo terbang!');return true}
function rkuMakan(i){const s=amS(),ic=['🍇','🐟'][i];if(s.r[1+i]<1)return;const tb=amJatah('m')<4;s.r[1+i]--;amPakai('m');if(tb)s.r[0]++;const st=RS.pets.st.rukun;st.kn=Math.min(100,st.kn+35);st.ak+=10;rsave(true);SFX.makan();const[x,z]=amB(...AMNEST);burst(x,1.4,z,14,0xff9ab8,3);floatTxt(ic+' Nyam!','#ffc8d8');petHud();daily('pet');achCheck();if(!rkuTumbuh())setTimeout(()=>rkuSarang(tb?'':'<small>Si Rukun sudah kenyang sekali hari ini. Besok ia tumbuh lagi.</small><br>'),350)}
function rkuSarang(c=''){const s=amS(),n=s.r[0],th=rkuTahap(),m=th===1?RKTU[0]:RKTU[1],L=[];
 if(s.r[1]>0)L.push({t:`🍇 Beri buah ara (${s.r[1]})`,p:1,f:()=>rkuMakan(0)});if(s.r[2]>0)L.push({t:`🐟 Beri ikan asap (${s.r[2]})`,p:!L.length,f:()=>rkuMakan(1)});
 L.push({t:s.r[3]?'🎶 Ganti siulan':'🎵 Ajari siulan',p:!L.length,f:()=>s.r[3]?rkuPilihSiul():rmMain(ARGA,'am_siul')});if(!rkuIkut())L.push({t:'🐾 Ajak ikut',f:rkuAjak});L.push({t:'📋 Misi sampingan',f:()=>openPanel('misiarga')},{t:'Sampai nanti 👋'});
 say('🐲 Si Rukun · '+RKUN[th-1],`${c}${th>2?'Si Rukun menggosokkan kepalanya ke bahumu. Ia sudah besar dan siap terbang bersamamu.':`${'💚'.repeat(Math.min(12,n))}${'🤍'.repeat(Math.max(0,RKTU[1]-n))}<br>Tumbuh <b>${n} dari ${RKTU[1]}</b>. ${th===1?`Remaja di ${m}, dewasa di ${RKTU[1]}.`:'Sedikit lagi ia bisa ditunggangi!'}`}${s.r[1]+s.r[2]<1?'<br><small>Makanannya habis. Petik 🍇 <b>buah ara</b> di pohon sekitar teluk, atau minta 🐟 <b>ikan asap</b> dari Pak Cadik. Setiap misi sampingan yang tuntas juga membuatnya tumbuh.</small>':`<br><small>Empat suap pertama setiap hari membuatnya tumbuh.</small>`}`,L)}
// pemain memilih empat nada siulannya sendiri
function rkuPilihSiul(L=[]){const N=['Do','Re','Mi','Sol','La'];if(L.length===4){amS().s=L;rsave(true);rkuSiul();return setTimeout(()=>{bunyi('raung',{v:.3,r:2});say('🎶 Siulan pribadi',`Siulanmu: <b>${L.map(i=>N[i]).join(' · ')}</b>.<br>Si Rukun menirukan nada yang sama. Mulai sekarang ia mengenali siulanmu dari jauh, dan tidak ada siulan lain yang sama.`,[{t:'Pintar! 🐲',p:1},{t:'🔁 Dengar lagi',f:()=>{rkuSiul()}}])},900)}
 say('🎶 Siulan pribadi',`Setiap orang Arga punya siulan <b>empat nada</b>. Pilih nada ke-${L.length+1}:<br><b>${[0,1,2,3].map(i=>L[i]===undefined?'○':N[L[i]]).join(' · ')}</b>`,N.map((n,i)=>({t:'♪ '+n,f:()=>{rkuNada(i);rkuPilihSiul([...L,i])}})))}
const RKUW=[0xffd070,0x2ec4b6,0xff7a9a,0xffffff];
ARGA.main.am_siul=rkWarna({judul:'Ajari Si Rukun bersiul',ic:'🎵',sat:'siulan',w:RKUW,maks:5,
 siap(H){const G=new THREE.Group(),L=[];[[-3.6,1.5],[-1.35,2.5],[1.35,2.5],[3.6,1.5]].forEach(([x,y],i)=>{const[X,Z]=amB(AMNEST[0]+x,AMNEST[1]-1.6),c=RKUW[i],m=new THREE.Mesh(new THREE.SphereGeometry(.62,22,16),new THREE.MeshPhongMaterial({color:c,emissive:c,emissiveIntensity:.2,shininess:120})),s=glowS(c,4,.2);m.position.set(X,y+1,Z);s.position.copy(m.position);G.add(m,s);L.push({p:m.position.clone(),m,s,k:0})});const g=argRukun();g.userData.nc=true;const[x,z]=amB(...AMNEST);g.position.set(x,.35,z);G.add(g);L.R=g;G.traverse(e=>{e.userData.nc=true});H.G.add(G);L.G=G;return L},
 tick(H,S,d,dt,t){S.G.visible=true;S.R.scale.setScalar(RKUK[Math.min(1,rkuTahap()-1)]);S.R.userData.gerak(t,S.some(q=>q.k>.5)?1:0);S.forEach((q,i)=>{q.m.material.emissiveIntensity=.12+q.k;q.s.material.opacity=.15+q.k*.85;q.m.scale.setScalar(1+q.k*.3+.03*Math.sin(t/300+i))});const[x,z]=amB(AMNEST[0]+3.4,AMNEST[1]+3);pl.position.set(x,0,z);pl.rotation.y=Math.PI+.7},
 kam(H){const[x,z]=amB(...AMNEST);cam.position.set(x,2.9,z+8.6);cam.lookAt(x,2,z-3)},tutup(H,S){S.G.visible=false},
 m:{selesai(H){const s=amS(),q=AGM.s;if(q>=3&&!s.r[3]){s.r[3]=1;s.r[0]+=2;rsave(true);SFX.magic();return say('🎵 Si Rukun bisa bersiul!',`Ia menirukan <b>${q} siulan</b> tanpa salah. Sekarang pilih siulan pribadimu.<br><b>${arHadiah(80,.04)}</b>`,[{t:'🎶 Pilih siulanku',p:1,f:()=>rkuPilihSiul()}])}
  if(!s.r[3])return say('🎵 Ajari Si Rukun bersiul',`Si Rukun menirukan <b>${q} siulan</b>. Ajari sampai <b>tiga</b> supaya ia hafal.`,[{t:'🔁 Coba lagi',p:1,f:()=>rmMain(H,'am_siul')},{t:'Istirahat dulu'}]);say('🎵 Bersiul bersama',`<b>${q} siulan</b> beruntun!`,[{t:'🎶 Ganti siulanku',f:()=>rkuPilihSiul()},{t:'Sip!',p:1}])}}});
amBNO({name:'Sarang Si Rukun',verb:'Rawat di ',btn:'RAWAT',x:amB(...AMNEST)[0],z:amB(...AMNEST)[1],r:3.4,talk:()=>{if(!RS.pets.own.includes('rukun'))rkuPunya();if(amS().k!=='rukun'&&!amSudah('rukun')&&!amS().k)amPilih('rukun');rkuSarang()}});
{const f=ARGA.bangun;ARGA.bangun=function(H){f(H);const K=susunA(...rmB(H,...AMNEST));arnPutar(K,'rkkain',0,0,0,[[1.25,0],[1.6,.25],[1.65,.5],[1.4,.62],[1.2,.4],[0,.3]],{c:0x8a6a3a,c1:0xd0a868,fl:.05,nf:17,n:34,m:8,ur:6,rata:1});for(let i=0;i<14;i++){const a=i*.45;arnTab(K,'rklogam',[0x7a5a34,0xa8844a][i%2],[[Math.sin(a)*1.45,.5,Math.cos(a)*1.45,.05],[Math.sin(a+.5)*1.75,.62+.12*(i%3),Math.cos(a+.5)*1.75,.03]],4,4)}// tiga telur utuh berbentuk lonjong, rebah sedikit di dasar sarang
 [0x2ec4b6,0xffd070,0xf4efe6].forEach((c,i)=>K.geo('rkhalus',gget('agtelur',()=>new THREE.LatheGeometry([...Array(13)].map((_,k)=>{const a=k/12*Math.PI;return new THREE.Vector2(Math.max(.001,Math.sin(a)*(1-.18*Math.cos(a))),-Math.cos(a))}),18).toNonIndexed()),c,Math.sin(i*2.1)*.55,.56,Math.cos(i*2.1)*.55,.2,.27,.2,.35*Math.cos(i*2),i,.35*Math.sin(i*2)));const g=rmPasang(H,K,...AMNEST,140);
 H.gerak.push((dt,t)=>{const r=AGX.rukun,on=rmS(H).a>=9;g.visible=g.visible&&on;if(!r||AGM.on==='pesta')return;const[x,z]=rmB(H,...AMNEST);if(on){r.position.set(x,.35,z);r.scale.setScalar(RKUK[Math.min(1,rkuTahap()-1)])}r.visible=on&&!rkuIkut()&&AGM.on!=='am_siul'})}}
// milik pemain begitu cerita tamat, juga untuk yang sudah tamat sebelum pembaruan ini
function rkuPunya(){if(!RS.pets.own.includes('rukun'))RS.pets.own.push('rukun');rsave(true);achCheck()}

/* ---------- terbang dan berenang di planet Arga ---------- */
const rkuNaik=()=>RIDE.on&&petP().id==='rukun',RKUA=118;let rkuTahu=0;
// halangan di udara: tepi wilayah, badan pulau melayang, menara; dekat tanah memakai halangan biasa, dan di atas laguna bebas
function rkuHalang(x,z,y){const H=ARGA;if(x<H.x0+5||x>H.x1-5||z<H.z0+5||z>H.z1-5)return true;const u=x-H.c[0],w=z-H.c[1];
 for(let j=0;j<AGW.length;j++){const[a,b,y0,r,,ds]=AGW[j],h=r*(ds?.95:1.5+.4*Math.sin(j*1.7)),k=(y-(y0-h))/h;if(k<=0||y>y0-.6)continue;if((u-a)**2+(w-b)**2<(r*Math.min(1.02,.12+k*1.05)+2)**2)return true}
 for(const[a,b,r,h]of AM.menara)if(y<h&&(x-a)**2+(z-b)**2<(r+1.4)**2)return true;
 return y<6&&agTepi(u,w)<-.9?hit(x,z,y):false}
const rkuJalan=(x,z,y)=>{const p=pl.position;return rkuHalang(x,z,y)&&!rkuHalang(p.x,p.z,y)};
function rkuUdara(on){nagaUdara(on);if(on)window.__terbang=rkuJalan}
function rkuTerbang(dt){const p=pl.position,di=RMK.kini===ARGA&&!AGM.on;if(!di){if(NG.air){rkuUdara(false);p.y=groundAt(p.x,p.z,p.y);vy=0}return}
 const bisa=playing&&!dlgOpen&&!PANEL&&!B,naik=bisa&&(keys.Space||HKEY.up),turun=bisa&&(keys.KeyC||HKEY.dn);
 if(!NG.air){if(naik||vy>0){rkuUdara(true);NG.vs=5;vy=0;SFX2.swish();dustFX(p.x,p.z,10);if(!rkuTahu){rkuTahu=1;toast('🐉 Si Rukun terbang!',sentuh()?'Tahan ▲ naik dan ▼ turun. Turun di atas laguna untuk berenang':'Spasi naik · C turun · Shift lebih cepat. Turun di atas laguna untuk berenang')}}else if(onG&&!hit(p.x,p.z,p.y))nagaDarat.copy(p);return}
 onG=false;vy=0;if(naik)NG.turun=false;const mau=naik?9:turun||NG.turun?-9:0;NG.vs+=(mau-NG.vs)*Math.min(1,dt*3.5);
 const u=p.x-ARGA.c[0],w=p.z-ARGA.c[1],g0=groundAt(p.x,p.z,p.y),air=g0<20&&!ARGA.darat(u,w)&&!(agTepi(u,w)<-.9),lt=air?-.5:g0;let y=p.y+NG.vs*dt;const atap=RKUA+18;if(y>atap){y=atap;NG.vs=Math.min(0,NG.vs)}
 if(rkuHalang(p.x,p.z,y)&&!rkuHalang(p.x,p.z,p.y)){y=p.y;NG.vs=0;if(NG.turun){NG.turun=false;toast('Belum bisa mendarat','Cari tempat yang lapang, lalu tekan Turun lagi')}}
 NG.renang=false;if(y<=lt+.02){y=lt;if(air){NG.renang=true;NG.vs=Math.max(0,NG.vs);if(NG.turun){NG.turun=false;toast('Belum bisa turun di sini','Di bawahmu laguna. Cari pulau dulu')}}
  else if(NG.vs<=0){if(hit(p.x,p.z,y)){NG.vs=0;y=Math.max(lt+1.2,p.y);NG.turun=false}else{const s=NG.turun;p.y=y;rkuUdara(false);onG=true;dustFX(p.x,p.z,12);SFX2.thud();if(s)rideOff();return}}}
 p.y=y+(NG.renang?.06*Math.sin(performance.now()/420):0);$('alt').textContent=NG.renang?'🌊 Berenang di laguna':'🐉 Ketinggian '+Math.round(Math.max(0,y))+' m';const k=y-Math.max(-.4,g0);NGB.visible=k>.5&&!NG.renang;NGB.position.set(p.x,(air?-.35:g0)+.08,p.z);NGB.rotation.y=pl.rotation.y;NGB.scale.setScalar(Math.max(.3,.5-k/260));NGB.material.opacity=Math.max(.06,.3-k/300);
 if(NG.renang&&!GFX.r&&(NG.cp=(NG.cp||0)-dt)<=0){NG.cp=.12;burst(p.x-Math.sin(pl.rotation.y)*1.6,.1,p.z-Math.cos(pl.rotation.y)*1.6,3,0xe8ffff,2)}
 if((NG.kp=(NG.kp||0)+dt)>(NG.vs>1?.75:1.2)){NG.kp=0;if(!NG.renang)SFX2.swish()}}
{const f=rideTick;rideTick=function(dt,t,m){if(rkuNaik())rkuTerbang(dt);f(dt,t,m)}}
{const f=petTick;petTick=function(dt,t,m){f(dt,t,m);if(rkuNaik()){window.__camJ=NG.air?15:12;window.__camY=.8;RKN_=1}else if(RKN_&&!nagaNaik()){RKN_=0;window.__camJ=0;window.__camY=0}}}
let RKN_=0;
{const f=rideGanti;rideGanti=function(){if(rkuNaik()&&NG.air&&NG.renang)return toast('Belum bisa turun di sini','Di bawahmu laguna. Berenanglah ke pulau dulu');f()}}
// papan nama Batu Teleport Arga memudar saat kamera terlalu dekat, supaya tidak menutup pandangan
{const f=ARGA.bangun;ARGA.bangun=function(H){f(H);const t=TP.find(q=>q.id==='arga');if(!t||!t.lb)return;const m=t.lb.material,v=new THREE.Vector3();m.transparent=true;
 H.gerak.push(()=>{t.lb.getWorldPosition(v);const d=v.distanceTo(cam.position),o=Math.max(0,Math.min(1,(d-3.5)/3.5));if(Math.abs(m.opacity-o)>.01){m.opacity=o;t.lb.visible=o>.02}})}}
// warga di tanah tidak bisa diajak bicara dari atas Pulau Awang (tombolnya dulu ikut muncul di Desa Awang tepat di atas mereka)
{const f=ARGA.bangun;ARGA.bangun=function(H){f(H);const N=new Set(H.orang.map(q=>q.n));BNO.forEach(b=>{if(!N.has(b.name)||b._agY)return;const g=b.ada;b._agY=1;b.ada=()=>(!g||g())&&!(RMK.kini===H&&pl.position.y>20)})}}
// Panggung Tiba setinggi setengah meter: pemain berdiri di atas papannya, tidak terbenam sampai betis
{const f=groundAt;groundAt=function(x,z,y){const g=f(x,z,y);if(RMK.kini!==ARGA||y!==undefined&&y>20)return g;const u=x-ARGA.c[0],w=z-ARGA.c[1],d=Math.hypot(u,w-172);return d<8.8?Math.max(g,.5):d<10.2?Math.max(g,.5*(10.2-d)/1.4):g}}/* tepi landai supaya bisa dinaiki sambil berjalan */
