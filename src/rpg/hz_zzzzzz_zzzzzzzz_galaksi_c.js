/* =====================================================================
   AWAK BEBAS v2.97. Autopilot, jalan-jalan di geladak, dan robot yang dikemudikan sendiri di antariksa.
   Berlaku di Ekspedisi Bintang dan Jelajah Galaksi.
     EB.awak   0 memegang kemudi, 1 di geladak, 2 mengemudikan robot. Selama 1 dan 2 kapal selalu dipegang autopilot.
     AP        autopilot kapal: memilih tujuan, menghindari planet dan asteroid, menembak, rudal, perisai, dan Meriam Inti.
               Tuas yang digerakkan pemain mengambil alih sebentar (AP.manual), lalu autopilot melanjutkan.
     AW        pemain di geladak: x z letak setempat kapal, h hadap, Y P arah pandang (juga setempat kapal, jadi ikut miring)
     RBT        robot: w = unit EBW yang dipinjam (st 'pemain'), v laju terhadap kapal, Y P arah pandang (dunia)
   Tombol robot memakai tombol kapal yang sama (TEMBAK, RUDAL, PERISAI, INTI jadi JURUS, LAJU).
   Kait di berkas bintang: EB.apDor, EB.apLaju, EB.rbP (letak robot yang bisa ditembak musuh), __awGambar, __rbSasar, __rbKena, __rbDekat, ebWiraPajang.
   ===================================================================== */
EB.awak=0;EB.rbP=null;EB.polos=false;
const AP={on:false,f:0,r:0,e:null,et:0,manual:0,lurus:0,tur:true,tahan:0,sudah:[],lama:null,jd:0,ph:0,dulu:false};
const AW={x:0,z:0,h:0,v:0,Y:Math.PI,P:.12,mata:0,dekat:null,rot:0,D:7,k:new THREE.Vector3()};
const RBT={w:null,Y:0,P:0,v:new THREE.Vector3(),hp:100,en:1,kena:9,cd:{},n:0,tb:0,ps:0,tebas:-1,tl:0,jr:0,auto:false,pulang:false,t:0,o:{ps:{},rfl:1},jauh:0,kam:0,ist:0};
const _aw1=new THREE.Vector3(),_aw2=new THREE.Vector3(),_aw3=new THREE.Vector3(),_aw4=new THREE.Vector3(),_awA=new THREE.Vector3(),_awq=new THREE.Quaternion(),_awm=new THREE.Matrix4(),_AWY=new THREE.Vector3(0,1,0);
const awJepit=(v,a,b)=>Math.max(a,Math.min(b,v)),awPose=()=>_awm.compose(EB.p,EB.qv,_aw4.set(1,1,1)),awDunia=(x,y,z,o)=>o.set(x,y,z).applyQuaternion(EB.qv).add(EB.p);
const awTombol=(a,b)=>!!(EBK_[a]||EBK_[b]),awLaju=()=>!!(EB.lajuT||awTombol('ShiftLeft','ShiftRight'));

/* ---------- autopilot: arah ---------- */
const apGalaksi=()=>!!EB.gx;
// bola yang harus dihindari: planet, stasiun, dan asteroid terdekat di depan
function apHindar(p,arah,jarak,batas=160){let S=null,ts=1e9;
 const uji=(x,y,z,R_)=>{const cx=x-p.x,cy=y-p.y,cz=z-p.z,t=cx*arah.x+cy*arah.y+cz*arah.z,q=cx*cx+cy*cy+cz*cz;if(t<0&&q>R_*R_||t>jarak+R_*.3)return;const px=cx-arah.x*t,py=cy-arah.y*t,pz=cz-arah.z*t,d=Math.hypot(px,py,pz);if(d<R_&&t<ts){ts=t;S={x,y,z,R:R_,px,py,pz,d,di:q<R_*R_}}};
 if(EB.sek)for(const g of EB.sek.P)uji(g.position.x,g.position.y,g.position.z,g.userData.o.r+batas*4);
 if(EB.pg&&EB.jaga)uji(EB.jaga.p.x,EB.jaga.p.y,EB.jaga.p.z,EB.jaga.r+batas*2);
 if(EB.gx&&GLX.U)uji(GLX.U.position.x,GLX.U.position.y,GLX.U.position.z,GXU.r+batas*2);
 for(const a of EBA.L){if(a.mati)continue;const dx=a.x-p.x,dz=a.z-p.z;if(dx*dx+dz*dz>1700*1700)continue;uji(a.x,a.y,a.z,a.r+batas)}
 if(!S)return arah;let nx=-S.px,ny=-S.py,nz=-S.pz;if(S.d<S.R*.08){nx=0;ny=1;nz=0}const l=Math.hypot(nx,ny,nz)||1,k=S.R*1.12;
 if(S.di)return arah.set(p.x-S.x,p.y-S.y,p.z-S.z).normalize().multiplyScalar(.9).add(_aw4.set(nx/l,ny/l,nz/l)).normalize();
 return arah.set(S.x+nx/l*k-p.x,S.y+ny/l*k-p.y,S.z+nz/l*k-p.z).normalize()}
function apSetir(d){const Yt=Math.atan2(d.x,d.z),Pt=awJepit(-Math.asin(awJepit(d.y,-1,1)),-1.05,1.05),a=gxSudut(Yt-EB.Y);AP.r=awJepit(-a*2.4,-1,1);AP.f=awJepit(-(Pt-EB.P)*2.6,-1,1);return Math.abs(a)+Math.abs(Pt-EB.P)}
// mengitari titik c pada jarak R_
function apKitar(c,R_,o){const r=_aw3.copy(EB.p).sub(c);const d=r.length()||1;r.divideScalar(d);o.crossVectors(_AWY,r);if(o.lengthSq()<.01)o.set(1,0,0);o.normalize();if(o.dot(ebMaju(_aw4))<0)o.negate();return o.addScaledVector(r,awJepit((R_-d)/R_*1.6,-1.2,1.2)).normalize()}
const apBisaKena=e=>!e.mati&&!(e.kubah&&e.kubah.visible)&&!(e.kebal>0);
function apSasaran(){const c=EB.jaga&&!EB.jaga.mati?EB.jaga.p:EB.p;let b=null,s=1e12;for(const e of EB.M){if(!apBisaKena(e)||e.j==='torpedo')continue;const d=e.p.distanceTo(c)*(e.j==='generator'?.45:e.J.besar?1.25:1)*(e===AP.e?.8:1);if(d<s){s=d;b=e}}return b}

/* ---------- autopilot: detak ---------- */
function apTujuan(dt,o){// mengisi arah o; mengembalikan jarak tujuan (untuk laju)
 const e=AP.e,p=EB.p,ke=v=>{o.copy(v).sub(p);const d=o.length()||1;o.divideScalar(d);const m=ebMaju(_aw4).dot(o);/* titik di dalam lingkaran belok: menjauh dulu supaya tidak berputar-putar */if(d<EB.v/.42*2.6&&m<.45)AP.lurus=2.4;return d};
 if(AP.lurus>0){AP.lurus-=dt;ebMaju(o);return 0}
 const K=EB.K.filter(k=>k.ambil!==false);if(K.length)return ke(EB.K[0].gerbang?(EB.K[EB.gi]||K[0]).p:K.reduce((a,b)=>b.p.distanceToSquared(p)<a.p.distanceToSquared(p)?b:a).p);
 if(EB.jaga&&!EB.jaga.mati&&!(EB.pg&&e)){apKitar(EB.jaga.p,EB.pg?EB.jaga.r+700:620,o);return 0}
 if(e&&!(EB.titik&&!e.J.besar&&!e.J.diam&&e.p.distanceTo(p)<2600)){const d=e.p.distanceTo(p),R_=e.r+(e.J.besar?820:e.J.diam?420:700);
  if(EB.inti>=1&&(e.J.besar||e.J.bos)&&d<5600)return ke(e.p);if(d>R_*1.5)return ke(e.p);apKitar(e.p,R_,o);return 0}
 if(EB.titik)return ke(EB.titik);
 if(EB.gx&&GLX.pl.length){let g=null,s=1e12;for(const q of GLX.pl){const d=q.position.distanceTo(p)-q.userData.o.r;if(d<s){s=d;g=q}}if(g&&s<16000){const o_=g.userData.o;apKitar(g.position,o_.r*(o_.cincin?2.35:1.25)+1500,o);return 0}}
 ebMaju(o).y*=.6;o.normalize();return 0}
// perjalanan sendiri di Jelajah Galaksi: planet yang belum dipindai dulu, lalu berkeliling
function apJelajah(dt){if(!EB.gx||GLX.run||GLX.pandu||GLX.sandar||EB.diam||!AP.tur||EB.awak===2||AP.e)return;if(EB.titik){AP.tahan=12;return}if(GLX.pinO){AP.tahan=Math.max(AP.tahan,3);return}if((AP.tahan-=dt)>0)return;
 const D=gxData(),L=gxTujuan().filter(t=>t.r>0);if(!L.length)return;const jr=t=>t.p.distanceTo(EB.p)-t.r;let C=L.filter(t=>t.ik==='📡');if(!C.length){C=L.filter(t=>!AP.sudah.includes(t.n));if(!C.length){AP.sudah=[AP.lama];C=L.filter(t=>t.n!==AP.lama)}}if(!C.length)return;
 const t=C.sort((a,b)=>jr(a)-jr(b))[0],d=_aw1.copy(EB.p).sub(t.p);if(d.lengthSq()<1)d.set(0,0,-1);EB.titik=t.p.clone().addScaledVector(d.normalize(),t.r);EB.titikN=t.ik+' '+t.n;GLX.navN=t.n;AP.lama=t.n;AP.sudah.push(t.n);AP.jd=2.5;ebPesan('ai',`🤖 Autopilot menuju <b>${t.n}</b>.`,2.4)}
function apLuncur(dt){if(!EB.gx||!EB.titik||GLX.pandu||EB.diam||GLX.sandar||EB.awak===2||GLX.run&&!(GLX.run.s&&GLX.run.s.t==='terbang')||(AP.jd-=dt)>0)return;const d=EB.p.distanceTo(EB.titik);if(d<2800||gxMusuhDekat(3400))return;
 const a=_aw1.copy(EB.titik).sub(EB.p).normalize(),x=a.x,y=a.y,z=a.z;apHindar(EB.p,a,d,60);if(Math.abs(a.x-x)+Math.abs(a.y-y)+Math.abs(a.z-z)>.02)return;AP.jd=3;gxPandu()}
function apTempur(dt){const e=AP.e,p=EB.p,h=EB.lambung/EB.lmax,d=e?e.p.distanceTo(p):1e9;EB.apDor=!!e&&d<3600;
 if((AP.ph-=dt)>0)return;AP.ph=.25;
 // perisai: badai matahari, sinar berat, torpedo, dan tembakan ramai saat lambung menipis
 const bd=(EB.bd||[]).filter(b=>b.w<2&&b.t>EB.stT),siap=EB.pcd<=0&&EB.perisai<=0;if(siap){const dekat=bd.some(b=>b.w===1&&b.t-EB.stT<2.6),tahan=bd.some(b=>b.t-EB.stT<16&&b.t-EB.stT>5.5);
  if(dekat||!tahan&&(EB.beam.some(b=>b.t>1.3&&b.t<3.4)||EB.M.some(m=>m.j==='torpedo'&&!m.mati&&m.p.distanceTo(p)<420)||EB.kenaT>0&&h<.7))AP.asli.perisai()}
 if(EB.kenaT>0)EB.kenaT-=.25;
 if(!e)return;const L=EB.M.filter(m=>apBisaKena(m)&&m.p.distanceTo(p)<4000&&m.j!=='torpedo'&&m.j!=='puing');if(EB.rcd<=0&&(!EB.gx||gxData().rudal>=16||h<.45||L.some(m=>m.J.besar))/* sisakan satu salvo untuk pemain */&&(L.length>=3||L.some(m=>m.J.besar||m.j==='pembom'||m.j==='generator')||h<.5&&L.length))AP.asli.rudal();
 if(EB.inti>=1&&EB.intiT<=0&&(e.J.besar||L.length>=6)&&d<6200&&_aw1.copy(e.p).sub(p).normalize().dot(ebMaju(_aw2))>(e.r>200?.985:.993))AP.asli.inti()}
function apTick(dt){EB.apDor=false;EB.apLaju=false;AP.f=AP.r=0;if(AP.manual>0)AP.manual-=dt;if(!AP.on||EB.kalah||EB.selesai)return;if((AP.et-=dt)<=0||AP.e&&(AP.e.mati||!EB.M.includes(AP.e))){AP.et=.4;AP.e=apSasaran()}
 if(EB.diam||EB.sinema)return;apJelajah(dt);apLuncur(dt);if(EB.diam)return;const o=_awA,J=apTujuan(dt,o);const a0=o.x,b0=o.y,c0=o.z;apHindar(EB.p,o,J>0?J:2600);const belok=Math.abs(o.x-a0)+Math.abs(o.y-b0)+Math.abs(o.z-c0),s=apSetir(o);
 AP.lj=J>2600&&s<.3&&belok<.02&&EB.awak!==2&&(AP.lj?EB.energi>.06:EB.energi>.7);EB.apLaju=AP.lj;apTempur(dt)}
function apHentiLuncur(){if(EB.gx&&GLX.pandu){GLX.pandu=null;EB.diam=false;EB.v0=150;EBWR.visible=false}}
function apSet(v,diam){if(AP.on===v)return;AP.on=v;AP.e=null;AP.et=0;AP.lurus=0;AP.tahan=0;AP.jd=1.2;AP.sudah=[];AP.tur=!EB.titik;if(!v)apHentiLuncur();bunyi(v?'nyala':'klik',{v:.4});if(!diam)ebPesan('ai',v?`🤖 <b>Autopilot menyala.</b> Kapal terbang dan bertempur sendiri. ${sentuh()?'Gerakkan tuas':'Tekan W A S D'} kapan saja untuk mengambil alih sebentar.`:'🎮 Autopilot mati. Kemudi di tanganmu.',3.4,1);awUI(1)}
function apTombol(){if(!EB.on||EB.kalah)return;if(EB.awak===2){RBT.auto=!RBT.auto;bunyi('nyala',{v:.4});ebPesan('ai',RBT.auto?'🤖 Robot bertempur sendiri. Kamu tinggal menonton.':'🎮 Robot kembali kamu kendalikan.',2.4,1);return awUI(1)}if(EB.awak===1)return ebPesan('ai','🤖 Autopilot memegang kapal selama kamu di geladak.',2.4,1);apSet(!AP.on)}
// kemudi: tuas pemain didahulukan sebentar; di geladak dan di robot tuas dipakai untuk berjalan dan terbang
{const f=AP.baca=ebMasuk;ebMasuk=()=>{const m=f();if(EB.awak)return{f:AP.f,r:AP.r};if(!AP.on)return m;if(Math.abs(m.f)>.12||Math.abs(m.r)>.12)AP.manual=1.4;return AP.manual>0?m:{f:AP.f,r:AP.r}}}
AP.asli={rudal:ebRudal,perisai:ebPerisai,inti:ebInti};
{const f=ebKemudiTick;ebKemudiTick=function(dt){apTick(dt);f(dt)}}
// meriam kapal memakai sasaran autopilot, bukan sasaran di depan kamera pemain
{const f=ebSenjataTick;ebSenjataTick=function(dt){if(!AP.on)return f(dt);const k=EB.kunci;EB.kunci=AP.e;try{f(dt)}finally{EB.kunci=k&&!k.mati?k:null}}}
{const f=ebKunciTick;ebKunciTick=function(dt){if(EB.awak===2)return rbKunci(dt);if(AP.on){EB.kunci=AP.e&&!AP.e.mati&&AP.e.p.distanceTo(EB.p)<6000?AP.e:null;return}f(dt)}}
// tujuan pilihan pemain: sampai di sana kapal mengitarinya, tidak pergi ke tempat lain
{const f=gxArah;gxArah=function(t){f(t);AP.tur=false;AP.jd=1.5}}

/* ---------- pindah peran ---------- */
const awBoleh=()=>EB.on&&!EB.kalah&&!EB.selesai&&!EB.sinema&&!(EB.gx&&GLX.sandar)&&playing&&!dlgOpen;
function awKelas(){const c=document.body.classList;c.toggle('awg',EB.awak===1);c.toggle('awr',EB.awak===2);c.toggle('awp',EB.polos);const S=EBMS.userData.s.material;S.side=EB.awak===1?THREE.DoubleSide:THREE.FrontSide;const n=EB.awak===1?.4:EB.awak===2?1.2:4;if(EBK.near!==n){EBK.near=n;EBK.updateProjectionMatrix()}$('ebI').querySelector('span').textContent=EB.awak===2?'JURUS':'INTI';$('ebR').querySelector('span').textContent='RUDAL';awUI(1)}
function awKeGeladak(x,z,h){if(RIDE.on)rideOff();EB.awak=1;EB.kunci=null;AW.x=x;AW.z=z;AW.h=h;AW.Y=h+Math.PI;AW.P=.1;AW.v=0;AW.ist=1;AW.D=.1;EB.ky=EB.kp=0;ebNol();if(!AP.on){AP.dulu=false;apSet(true,1)}else if(!AP.gel)AP.dulu=true;AP.gel=1;ebWiraBuat();awKelas()}
function awTurun(){if(EB.awak||!awBoleh())return;gelapkan(()=>{if(!EB.on||EB.kalah)return;awKeGeladak(...KPB.turun,0);AW.Y=Math.PI+.5;ebPesan('ai','🚶 Kamu di geladak Nusantara. Autopilot memegang kapal. '+(sentuh()?'Geser layar untuk melihat ke segala arah.':'W A S D berjalan, Shift lari, seret mouse untuk melihat ke segala arah.'),5.5,1)},280)}
function awKemudi(){if(!EB.on||!EB.awak)return;if(EB.awak===2)return rbPulang();gelapkan(()=>{if(EB.awak===1)awLepas();ebPesan('ai',AP.on?'🎮 Kamu kembali di kursi kemudi. Autopilot masih menyala.':'🎮 Kemudi di tanganmu, Kapten.',2.6,1)},280)}
function awLepas(){// kembali ke kursi kemudi
 rbLepas();EB.awak=0;EB.polos=false;EB.kmS=0;EB.ky=EB.kp=0;AW.dekat=null;ebNol();if(!AP.dulu)apSet(false,1);AP.gel=0;awKelas()}
function awBersih(){if(!EB.awak&&!AP.on&&!EB.polos)return;rbLepas();EB.awak=0;AP.on=false;AP.gel=0;AP.dulu=false;AP.e=null;EB.apDor=EB.apLaju=false;EB.polos=false;EB.kmS=0;awKelas()}
function awLayar(){EB.polos=!EB.polos;awKelas()}

/* ---------- geladak ---------- */
function awPadat(x,z,t){if(KPB.padat)return KPB.padat(x,z,t);if(!KPB.dalam(x,z,.5))return true;for(const[p,q,w,l,h]of KIHL){if(t>h||p>1e4)continue;if(l?Math.abs(x-p)<w&&Math.abs(z-q)<l:(x-p)**2+(z-q)**2<w*w)return true}for(const w of EBW.L)if(w.st==='parkir'&&t<6&&Math.abs(x-w.dek[0])<2.7&&Math.abs(z-w.dek[1])<11)return true;return false}
function awPandang(o){const c=Math.cos(o.P);return _aw1.set(-Math.sin(o.Y)*c,-Math.sin(o.P),-Math.cos(o.Y)*c)}
function awSeret(o,a,b){o.Y+=EB.ky;o.P=awJepit(o.P+EB.kp,a,b);EB.ky=EB.kp=0}
function awGelTick(dt){const m=AP.baca(),l=Math.min(1,Math.hypot(m.f,m.r));awSeret(AW,-1.5,1.35);AW.v=0;if(l>.1&&!EB.sinema){const lari=awLaju()||sentuh()&&l>.94,s=(lari?14:6.5)*Math.min(1,l*1.2)*dt,c=Math.cos(AW.Y),n=Math.sin(AW.Y),L=Math.hypot(m.f,m.r),vx=(-n*m.f+c*m.r)/L*s,vz=(-c*m.f-n*m.r)/L*s,x0=AW.x,z0=AW.z,macet=awPadat(x0,z0,0);if(macet||!awPadat(AW.x+vx,AW.z,0))AW.x+=vx;if(macet||!awPadat(AW.x,AW.z+vz,0))AW.z+=vz;if(macet&&!KPB.dalam(AW.x,AW.z,.4)){AW.x=x0;AW.z=z0}
  AW.v=Math.hypot(AW.x-x0,AW.z-z0)/Math.max(dt,.001);AW.h+=gxSudut(Math.atan2(vx,vz)-AW.h)*Math.min(1,dt*11)}
 let b=null,s=17;for(const w of EBW.L){if(w.st!=='parkir'||w.ist>EB.t)continue;const dx=Math.max(0,Math.abs(AW.x-w.dek[0])-2.7),dz=Math.max(0,Math.abs(AW.z-w.dek[1])-11),d=Math.hypot(dx,dz);if(d<s&&d<7){s=d;b=w}}AW.dekat=b}
function awGelKamera(dt){const d=awPandang(AW),y0=KPB.dk+1.55;let D=AW.mata?0:7.5;if(D){if(d.y>0)D=Math.min(D,1.15/d.y);for(let q=.6;q<D;q+=.5)if(awPadat(AW.x-d.x*q,AW.z-d.z*q,y0-KPB.dk-d.y*q)&&KPB.dalam(AW.x-d.x*q,AW.z-d.z*q)){D=Math.max(0,q-.5);break}}
 AW.D+=(D-AW.D)*(D<AW.D?1:Math.min(1,dt*5));if(AW.D<1.1)AW.D=Math.min(AW.D,D);const q=AW.D<1?0:AW.D,k=AW.D<1?.12:0;awDunia(AW.x-d.x*q+Math.sin(AW.Y)*-k,y0-d.y*q,AW.z-d.z*q+Math.cos(AW.Y)*-k,EBK.position);EBK.up.set(0,1,0).applyQuaternion(EB.qv);EBK.lookAt(_aw2.copy(d).applyQuaternion(EB.qv).multiplyScalar(100).add(EBK.position));AW.tampil=q>0;awFov(70,dt)}
function awFov(f,dt){if(Math.abs(EBK.fov-f)>.05){EBK.fov+=(f-EBK.fov)*Math.min(1,dt*4+.02);EBK.updateProjectionMatrix()}}
// pemain digambar di geladak kapal antariksa, lalu dikembalikan ke dunia (dipanggil ebGambar)
const AWSM={p:new THREE.Vector3(),h:0,par:null,v:false,on:0};
window.__awGambar=(G,mulai)=>{if(mulai){if(EB.awak!==1||!AW.tampil||EB.sinema&&EB.gx&&GLX.sandar)return;AWSM.on=1;AWSM.par=pl.parent;AWSM.p.copy(pl.position);AWSM.h=pl.rotation.y;AWSM.v=pl.visible;G.add(pl);pl.position.set(AW.x,KPB.dk+.02,AW.z);pl.rotation.y=AW.h;pl.visible=true}
 else if(AWSM.on){AWSM.on=0;(AWSM.par||scene).add(pl);pl.position.copy(AWSM.p);pl.rotation.y=AWSM.h;pl.visible=AWSM.v}};
// kaki melangkah menurut laju di geladak
{const f=langkahku;langkahku=function(dt,p){if(EB.on&&EB.awak===1){onG=true;LKU.x=p.x-AW.v*Math.max(dt,.001);LKU.z=p.z;const h=pl.rotation.y;pl.rotation.y=AW.h;f(dt,p);pl.rotation.y=h;return}f(dt,p)}}
// robot yang terparkir terlihat di geladak selama pemain tidak duduk di kemudi
function ebWiraPajang(w){const on=EB.awak>0;w.P.g.visible=on;if(w.Rb)w.Rb.g.visible=false;if(!on)return;if(w.c)w.c.visible=false;const t=(w.P.m.r.tinggi||2.2)*w.P.m.g.scale.y;awDunia(w.dek[0],KPB.dk+t,w.dek[1],w.P.g.position);w.P.g.quaternion.copy(EB.qv);(w.P.m.r.rd||[]).forEach(n=>n.visible=true)}

/* ---------- robot: data, naik, dan pulang ---------- */
const RBK={// v laju, jd jeda tembakan, k kerusakan, sn suara; jr nama jurus
 orion:{v:300,jd:.13,k:11,w:1.7,vp:1500,sb:.002,jr:'Sinar Gagak',l:'Tembakan paling akurat'},vanguard:{v:250,jd:.4,k:38,w:3.6,vp:950,sb:.004,jr:'Sinar Plasma',l:'Zirah tebal, bola plasma berat',zr:.6},
 rajawali:{v:380,jd:.075,k:6.5,w:1.1,vp:1600,sb:.012,jr:'Tembakan Runduk',l:'Paling cepat dan gesit',zr:1.2},satria:{v:290,jd:.2,k:18,w:2.3,vp:1250,sb:.005,jr:'Bazoka Lipat',l:'Ledakan besar',zr:.85}};
const rbK=()=>RBK[RBT.w.K.id]||RBK.orion,rbU=()=>RBT.w.K.u||1;
function rbPilih(){if(!EB.on||EB.kalah)return;if(EB.awak===2)return rbPulang();if(!awBoleh())return ebPesan('ai','Robot belum bisa diluncurkan sekarang.',2,1);
 say('🦾 Hanggar robot','Pilih robot untuk kamu kemudikan sendiri di antariksa. Kapal dipegang autopilot, dan robot lain tetap ikut bertempur.',[...WIK.map((K,i)=>{const w=EBW.L.find(q=>q.i===i),n=w&&w.ist>EB.t?Math.ceil(w.ist-EB.t):0;return{t:n?`🔧 ${K.n} diperbaiki, ${n} detik lagi`:`🦾 ${K.n} · ${RBK[K.id].l}`,f:()=>n?rbPilih():rbNaik(i),p:!i&&!n}}),{t:'Batal'}])}
function rbNaik(i){if(!awBoleh())return;apHentiLuncur();if(EB.diam)return;gelapkan(()=>{if(!EB.on||EB.kalah||EB.sinema||EB.diam)return;ebWiraBuat();const w=EBW.L.find(q=>q.i===i);if(!w){ebPesan('ai','Robot itu belum siap.',2,1);return}
  RBT.dari=EB.awak;if(!AP.on){AP.dulu=false;apSet(true,1)}else if(!AP.gel)AP.dulu=true;AP.gel=1;EB.awak=2;EB.polos=false;EB.titikRb=0;const terbang=w.st!=='parkir';RBT.w=w;if(!terbang){awDunia(w.dek[0],KPB.dk+16,w.dek[1],w.p);w.q.copy(EB.q)}w.st='pemain';w.t=0;if(w.c)w.c.visible=true;
  Object.assign(RBT,{Y:EB.Y+Math.PI,P:-.12,hp:100,en:1,kena:9,cd:{},tb:0,ps:0,tebas:-1,jr:0,auto:false,pulang:false,t:0,n:0,jauh:0,ist:1});RBT.o={ps:{},rfl:1};RBT.v.set(0,1,0).applyQuaternion(EB.q).multiplyScalar(terbang?0:110);w.md=w.Rb?1:0;EB.rbP=w.p;EB.kunci=null;EB.ky=EB.kp=0;ebNol();awKelas();bunyi('nyala',{v:.7});bunyi('semprot',{v:.6,r:.6});ebFx(w.p.x,w.p.y,w.p.z,{t:.5,s:40,s1:120,c:0xffffff,c1:w.K.ph,a:1,k:1});
  ebPesan('arunika',`🦾 <b>${w.K.n}</b> lepas landas! `+(sentuh()?'Tuas terbang, geser layar membidik.':'W A S D terbang ke arah pandangan, seret mouse membidik, Spasi tembak, Q rudal, V pedang, R jurus, T ubah wujud, Shift melesat.'),6.5,1)},280)}
function rbPulang(){if(EB.awak!==2)return;RBT.pulang=!RBT.pulang;RBT.auto=false;bunyi('klik',{v:.4});ebPesan('ai',RBT.pulang?'🛬 Robot terbang pulang ke geladak. Tekan lagi untuk membatalkan.':'🎮 Robot kembali kamu kendalikan.',2.4,1);awUI(1)}
function rbLepas(rusak){const w=RBT.w;if(!w)return;RBT.w=null;EB.rbP=null;if(RBT.gel)RBT.gel.visible=false;rbSinar(null);w.st='parkir';w.t=0;w.e=null;w.md=0;w.P.g.visible=false;if(w.Rb){w.Rb.g.visible=false;if(w.Rb.m.r.sj)w.Rb.m.r.sj.visible=false}if(rusak)w.ist=EB.t+20}
function rbTurun(rusak){const w=RBT.w;if(!w)return;const[x,z]=w.dek;rbLepas(rusak);if(RBT.dari===1){let a=x+5;if(awPadat(a,z,0))a=x-5;awKeGeladak(a,z,0)}else awLepas();ebPesan('ai',rusak?`🔧 Zirah <b>${w.K.n}</b> habis dan sedang diperbaiki. Pilih robot lain kalau mau bertempur lagi.`:`🛬 <b>${w.K.n}</b> mendarat di geladak.`,3.2,1)}

/* ---------- robot: terbang ---------- */
function rbOtomatis(dt){// robot bertempur sendiri: mengejar musuh terdekat, atau terbang di sisi kapal
 const w=RBT.w;let e=null,s=1e12;for(const m of EB.M){if(!apBisaKena(m)||m.j==='puing')continue;const d=m.p.distanceTo(w.p);if(d<s&&m.p.distanceTo(EB.p)<6500){s=d;e=m}}const ke=e?_aw2.copy(e.p):_aw2.set(150,90,190).applyQuaternion(EB.q).add(EB.p),d=ke.sub(w.p),L=d.length()||1;d.divideScalar(L);
 if(e||L>60){RBT.Y+=gxSudut(Math.atan2(-d.x,-d.z)-RBT.Y)*Math.min(1,dt*2.6);RBT.P+=(awJepit(-Math.asin(awJepit(d.y,-1,1)),-1.2,1.2)-RBT.P)*Math.min(1,dt*2.6)}
 const R_=e?e.r+(e.J.besar?330:190):30;return{f:L>R_?1:L<R_*.6&&e?-.6:0,r:e&&L<R_*1.6?.75*Math.sin(RBT.t*.45)+.35:0,dor:!!e&&L<1700,les:L>1300&&RBT.en>.3,e,L}}
function rbTick(dt){const w=RBT.w;if(!w){awLepas();return}RBT.t+=dt;w.t+=dt;const K=rbK(),u=rbU(),jet=!w.md;awSeret(RBT,-1.4,1.4);let m=AP.baca(),dor=!!(EB.dorT||EBK_.Space),les=awLaju(),oto=null;
 if(RBT.auto&&(Math.abs(m.f)>.2||Math.abs(m.r)>.2)){RBT.auto=false;awUI(1)}if(RBT.auto){oto=rbOtomatis(dt);m=oto;dor=oto.dor;les=oto.les}
 const kap=ebMaju(_aw3).multiplyScalar(EB.v),arah=awPandang(RBT),F=_aw2.copy(arah);les=les&&RBT.en>.02&&Math.hypot(m.f,m.r)>.1;RBT.en=awJepit(RBT.en+(les?-.2:.13)*dt,0,1);if(les&&!RBT.les){bunyi('semprot',{v:.6,r:.55});ebFx(w.p.x,w.p.y,w.p.z,{t:.5,s:16,s1:90,c:0xffffff,c1:w.K.ph,a:.8,k:1})}RBT.les=les;
 const V=K.v*(jet?1.45:1)*(les?2.1:1);
 if(RBT.pulang){const k=awDunia(w.dek[0],KPB.dk+17*u,w.dek[1],_aw4),d=k.distanceTo(w.p);if(d<14||RBT.t0p>14){RBT.t0p=0;return rbTurun()}RBT.t0p=(RBT.t0p||0)+dt;if(d>120)k.addScaledVector(_eb1.set(0,1,0).applyQuaternion(EB.q),Math.min(170,d*.4));_eb1.copy(k).sub(w.p).normalize().multiplyScalar(Math.min(1500,d*1.8+26));RBT.v.lerp(_eb1,Math.min(1,dt*3.4));dor=false}
 else{RBT.t0p=0;if(jet){RBT.Y-=m.r*dt*1.1;_eb1.copy(F).multiplyScalar(V*(m.f>0?.35+.65*m.f:m.f<0?.35*m.f:Math.abs(m.r)>.1?.35:0))}else _eb1.copy(F).multiplyScalar(m.f*V).add(_eb2.set(Math.cos(RBT.Y),0,-Math.sin(RBT.Y)).multiplyScalar(m.r*V*.85));RBT.v.lerp(_eb1,Math.min(1,dt*(jet?1.9:3)))}
 w.p.addScaledVector(RBT.v,dt).addScaledVector(kap,dt);
 // tidak menembus kapal, planet, stasiun, dan asteroid
 if(!RBT.pulang){const l=ebLokal(w.p,_eb3);if(RBT.t>1.2&&ebDalam(l,8*u))w.p.addScaledVector(_eb4.copy(w.p).sub(EB.p).normalize(),dt*340);const dk=w.p.distanceTo(EB.p);if(dk>7000){RBT.v.addScaledVector(_eb1.copy(EB.p).sub(w.p).normalize(),dt*900);if(!(RBT.jauh>EB.t)){RBT.jauh=EB.t+6;ebPesan('ai','📡 Terlalu jauh dari Nusantara. Robot ditarik mendekat.',2.4,1)}}}
 const tolak=(c,R_)=>{const d=w.p.distanceTo(c);if(d<R_){w.p.sub(c).multiplyScalar(R_/(d||1)).add(c);RBT.v.multiplyScalar(.6)}};if(EB.sek)for(const g of EB.sek.P)tolak(g.position,g.userData.o.r+45);for(const a of EBA.L)if(!a.mati&&Math.abs(a.x-w.p.x)<a.r+30&&Math.abs(a.z-w.p.z)<a.r+30)tolak(_eb4.set(a.x,a.y,a.z),a.r+14*u);for(const e of EB.M)if(e.J.besar&&!e.mati)tolak(e.p,e.r*.72);
 if(EB.gx&&GLX.U){const c=GLX.U.position,h=Math.hypot(w.p.x-c.x,w.p.z-c.z);if(h<480&&w.p.y-c.y>-1500&&w.p.y-c.y<720){const k=480/(h||1);w.p.x=c.x+(w.p.x-c.x)*k;w.p.z=c.z+(w.p.z-c.z)*k}}
 // sikap badan
 const mj=RBT.v.dot(F)/K.v,sm=(RBT.v.x*Math.cos(RBT.Y)-RBT.v.z*Math.sin(RBT.Y))/K.v,hd=RBT.pulang&&jet&&RBT.v.lengthSq()>900?_eb1.copy(RBT.v).normalize():_eb1.copy(F);if(!jet)hd.y*=.55;_ebo.position.set(0,0,0);_ebo.up.set(0,1,0);_ebo.lookAt(hd);_awq.setFromAxisAngle(_eb2.set(0,0,1),jet?awJepit(m.r*.75,-.9,.9):awJepit(sm*.3,-.4,.4));_ebo.quaternion.multiply(_awq);if(!jet){_awq.setFromAxisAngle(_eb2.set(1,0,0),awJepit(mj*.22,-.25,.5));_ebo.quaternion.multiply(_awq)}w.q.slerp(_ebo.quaternion,1-Math.exp(-dt*(RBT.ist?99:8)));RBT.ist=0;
 rbSenjata(dt,dor,oto);
 // gambar
 const G=jet?w.P:w.Rb;w.P.g.visible=jet;if(w.Rb)w.Rb.g.visible=!jet;G.g.position.copy(w.p);G.g.quaternion.copy(w.q);if(!jet){G.g.position.addScaledVector(_eb3.set(0,1,0).applyQuaternion(w.q),G.y);wrPose(RBT.o,{r:w.Rb.m.r,m:w.Rb.m.g,g:w.Rb.g},{ud:1,jalan:0,lari:awJepit(mj,0,1),tb:RBT.tb>0||RBT.jr>0,tu:awJepit(-RBT.P*.45,-.6,.6),tebas:RBT.tebas,jaga:RBT.ps>0},dt)}else(w.P.m.r.rd||[]).forEach(n=>n.visible=false);
 if(w.c)w.c.scale.setScalar((les?48:20+14*awJepit(mj,0,1))*u);const n=les?70:34;if(Math.random()<dt*n){const v=_eb3.set((Math.random()<.5?-1:1)*(jet?2:3)*u,jet?0:4*u,(jet?-14:-6)*u).applyQuaternion(w.q).add(w.p),q=RBT.v;ebFx(v.x,v.y,v.z,{t:les?.6:.4,s:(les?9:6)*u,s1:1,c:0xe8f6ff,c1:w.K.ph,a:.8,v:[kap.x+q.x*.3,kap.y+q.y*.3,kap.z+q.z*.3]})}
 // zirah pulih setelah lima detik tidak terkena
 RBT.kena+=dt;if(RBT.kena>5)RBT.hp=Math.min(100,RBT.hp+dt*7);if(RBT.gel){const g=RBT.gel;wiGelRb(g,dt)}}
function wiGelRb(g,dt){const u=g.material.uniforms,o=u.o;o.value+=((RBT.ps>0?1.1:0)-o.value)*Math.min(1,dt*7);g.visible=o.value>.02;g.position.copy(RBT.w.p);g.scale.setScalar(20*rbU())}

/* ---------- robot: senjata ---------- */
function rbKunci(dt){if((EB.kt-=dt)>0)return;EB.kt=.1;const w=RBT.w,f=_aw1.set(0,0,-1).applyQuaternion(EBK.quaternion);let b=null,s=.955;if(w)for(const e of EB.M){if(e.mati||e.kubah&&e.kubah.visible)continue;_aw2.copy(e.p).sub(EBK.position);const d=_aw2.length();if(d>3600)continue;const c=_aw2.dot(f)/d+Math.min(.03,e.r/d*.25)+(e===EB.kunci?.012:0)-(e.j==='torpedo'?.01:0);if(c>s){s=c;b=e}}EB.kunci=b}
const rbUlu=(n,o)=>{const w=RBT.w,T=WUL[w.K.id],B=w.md?w.Rb:w.P,L=T[w.md?'robot':'pesawat'],q=L[n%L.length],j=B.m.r[q[0]];if(!j)return o.copy(w.p);B.g.updateMatrixWorld(true);return j.localToWorld(o.set(q[1],q[2],q[3]))};
const rbTitik=(a,v)=>{const e=EB.kunci&&!EB.kunci.mati?EB.kunci:null;return e?ebBidik(a,e,v).clone():EBK.position.clone().addScaledVector(_eb1.set(0,0,-1).applyQuaternion(EBK.quaternion),2600)};
function rbSenjata(dt,dor,oto){const w=RBT.w,K=rbK(),C=RBT.cd;for(const k in C)C[k]=Math.max(0,C[k]-dt);RBT.tb=Math.max(0,RBT.tb-dt);RBT.ps=Math.max(0,RBT.ps-dt);
 if(dor&&!RBT.jr){RBT.tb=.5;if(!C.tb&&(w.md===0||(RBT.o.ps.tb||0)>.7)){C.tb=K.jd;const a=rbUlu(RBT.n++,new THREE.Vector3()),t=rbTitik(a,K.vp),d=t.sub(a).normalize();d.x+=serak(K.sb);d.y+=serak(K.sb);d.z+=serak(K.sb);const e=EB.kunci;ebPel(a,{d:d.normalize(),v:K.vp,c:w.K.w,w:K.w,l:K.w*17,T:2.4,kawan:1,rusak:K.k*(w.md?1:.85),tj:e?()=>e.mati?null:e.p:null,kejar:2.2});ebFx(a.x,a.y,a.z,{t:.08,s:7+K.w*2,s1:2,c:0xffffff,c1:w.K.w,a:1.1});if(RBT.n%(K.jd<.1?3:2)===0||K.jd>.15)bunyi('meriam',{v:.16,r:K.jd>.3?1:K.jd<.1?2.3:1.6,acak:.1})}}
 // tebasan pedang: melesat ke sasaran dekat lalu menebas semua di sekitarnya
 if(RBT.tebas>=0){RBT.tebas+=dt/.62;const e=EB.kunci;if(RBT.tebas<.45&&e&&!e.mati){const d=_eb1.copy(e.p).sub(w.p),L=d.length()-e.r;if(L<620&&L>16)RBT.v.lerp(d.normalize().multiplyScalar(Math.min(1500,L*5+120)),Math.min(1,dt*12))}
  if(RBT.tebas>.42&&!RBT.kn){RBT.kn=1;const f=awPandang(RBT).clone(),v=_eb2.copy(w.p).addScaledVector(f,22);ebFx(v.x,v.y,v.z,{t:.35,s:40,s1:130,c:0xffffff,c1:w.K.w,a:1.1,k:1});for(const m of[...EB.M]){if(m.mati)continue;const d=m.p.distanceTo(w.p);if(d<m.r+62*rbU())ebLuka(m,m.J.besar?260:150,w.p.clone().addScaledVector(_eb3.copy(m.p).sub(w.p).normalize(),Math.min(d,24)))}for(const a of EBA.L)if(!a.mati&&Math.hypot(a.x-w.p.x,a.y-w.p.y,a.z-w.p.z)<a.r+50)ebBatuLuka(a,120,w.p.clone())}if(RBT.tebas>=1)RBT.tebas=-1}
 // jurus: sinar besar dari moncong
 if(RBT.jr>0){RBT.jr-=dt;const a=rbUlu(0,_aw4),e=EB.kunci&&!EB.kunci.mati?EB.kunci:null,d=e?_eb3.copy(e.p).sub(a).normalize():_eb3.set(0,0,-1).applyQuaternion(EBK.quaternion),D=_aw3.copy(d);rbSinar(a,D);for(const m of[...EB.M]){if(m.mati)continue;_eb2.copy(m.p).sub(a);const t=_eb2.dot(D);if(t<0||t>3200)continue;if(_eb2.addScaledVector(D,-t).length()<m.r+16)ebLuka(m,520*dt,_eb1.copy(a).addScaledVector(D,Math.max(0,t-m.r*.8)).clone())}for(const b of EBA.L){if(b.mati)continue;_eb2.set(b.x,b.y,b.z).sub(a);const t=_eb2.dot(D);if(t>0&&t<3200&&_eb2.addScaledVector(D,-t).length()<b.r+12)ebBatuLuka(b,260*dt,null)}if(RBT.jr<=0)rbSinar(null)}
 if(oto&&oto.e){if(!C.rudal&&oto.L<2400)rbRudal();if(!C.jurus&&oto.L<1500&&(oto.e.J.besar||oto.e.j==='pembom'||oto.e.J.diam)&&EB.kunci===oto.e)rbJurus();if(!C.pedang&&oto.L<oto.e.r+230&&w.md)rbPedang();if(!C.perisai&&RBT.hp<60&&RBT.kena<1)rbPerisai()}}
const RBS=(()=>{const g=new THREE.Group(),a=new THREE.Mesh(ebSinarG,ebSinarBM(0x5cc8ff)),b=new THREE.Mesh(ebSinarG,ebSinarBM(0xffffff));a.frustumCulled=b.frustumCulled=false;a.renderOrder=b.renderOrder=9;g.add(a,b);g.visible=false;EBS.add(g);return{g,a,b}})();
function rbSinar(a,d){if(!a){RBS.g.visible=false;return}RBS.g.visible=true;RBS.g.position.copy(a);RBS.g.lookAt(_eb1.copy(a).add(d));const k=Math.min(1,RBT.jr*4,(1.7-RBT.jr)*7),w=(7+Math.sin(EB.t*50))*k;RBS.a.scale.set(w,w,3200);RBS.b.scale.set(w*.4,w*.4,3200);[RBS.a,RBS.b].forEach(m=>{m.material.uniforms.t.value=EB.t;m.material.uniforms.o.value=1.2*k});RBS.a.material.uniforms.c.value.setHex(RBT.w.K.w);if(Math.random()<.5)ebFx(a.x,a.y,a.z,{t:.15,s:30,s1:12,c:0xffffff,c1:RBT.w.K.w,a:.9})}
const rbSiap=k=>EB.awak===2&&RBT.w&&!RBT.pulang&&!RBT.cd[k]&&!EB.kalah;
function rbRudal(){if(!rbSiap('rudal'))return;const w=RBT.w,L=EB.M.filter(e=>apBisaKena(e)&&e.p.distanceTo(w.p)<3600&&e.j!=='torpedo').sort((a,b)=>(b===EB.kunci)-(a===EB.kunci)||a.p.distanceTo(w.p)-b.p.distanceTo(w.p));if(!L.length){if(!RBT.auto)ebPesan('arunika','Belum ada sasaran untuk rudal robot.',1.8,1);return}RBT.cd.rudal=9;bunyi('semprot',{v:.6,r:.8});
 for(let i=0;i<6;i++)setTimeout(()=>{if(!EB.on||RBT.w!==w)return;const a=w.p.clone().add(_eb1.set((i%2?1:-1)*7*rbU(),6*rbU(),-3).applyQuaternion(w.q)),d=_eb2.set((i%2?.7:-.7),.5+Math.random()*.4,.5).applyQuaternion(w.q).normalize().clone();ebFx(a.x,a.y,a.z,{t:.2,s:16,s1:5,c:0xffffff,c1:0xff8a30,a:1});EB.R.push({p:a,d,v:180,e:L[i%L.length],t:0})},i*80)}
function rbPerisai(){if(!rbSiap('perisai'))return;if(!RBT.gel){const g=RBT.gel=wiGel();g.parent.remove(g);EBS.add(g);g.frustumCulled=false}RBT.ps=4.5;RBT.cd.perisai=13;bunyi('perisai',{v:.6})}
function rbJurus(){if(!rbSiap('jurus'))return;RBT.jr=1.7;RBT.tb=2;RBT.cd.jurus=16;bunyi('sinar',{v:.8});if(!RBT.auto)ebPesan('arunika',`☄️ <b>${rbK().jr}!</b>`,1.6,1)}
function rbPedang(){if(!rbSiap('pedang'))return;if(!RBT.w.md){if(!RBT.w.Rb)return;rbUbah()}RBT.tebas=0;RBT.kn=0;RBT.cd.pedang=1.1;bunyi('ayun',{v:.7,r:.7})}
function rbUbah(){const w=RBT.w;if(EB.awak!==2||!w||!w.Rb||RBT.jr>0)return;w.md=w.md?0:1;RBT.o={ps:{},rfl:1};RBT.tebas=-1;ebFx(w.p.x,w.p.y,w.p.z,{t:.5,s:24,s1:90,c:0xffffff,c1:w.K.ph,a:1.1,k:1});ebFx(w.p.x,w.p.y,w.p.z,{t:.25,s:60,s1:20,c:0xffffff,c1:w.K.ph,a:1});bunyi('nyala',{v:.5});bunyi('semprot',{v:.4,r:.7});awUI(1)}
window.__rbSasar=e=>EB.awak===2&&!!EB.rbP&&!RBT.pulang&&e.p.distanceTo(EB.rbP)<1500&&Math.random()<(e===EB.kunci?.6:.3);
window.__rbDekat=v=>!!EB.rbP&&v.distanceTo(EB.rbP)<90;
window.__rbKena=(n,v)=>{if(!RBT.w||RBT.pulang)return;if(RBT.ps>0){ebFx(v.x,v.y,v.z,{t:.3,s:14,s1:34,c:0xffffff,c1:0x5fe0ff,a:.9,k:1});return}RBT.hp-=n*.55*(rbK().zr||1);RBT.kena=0;ebFx(v.x,v.y,v.z,{t:.25,s:14,s1:5,c:0xfff0c0,c1:0xff5a20,a:1.1});bunyi('pukul',{v:.35,r:1.2,acak:.15});if(RBT.hp<=0){RBT.hp=0;const w=RBT.w;ebLedak(w.p.x,w.p.y,w.p.z,12,0xffa040,{pecah:3});rbTurun(1)}};
function rbKamera(dt){const w=RBT.w;if(!w)return;const u=rbU(),d=awPandang(RBT),D=((w.md?66:58)*(.45+.55*u)+(RBT.kam?45:0))*(1+(RBT.les?.12:0));RBT.D=RBT.kmS===w?RBT.D+(D-RBT.D)*Math.min(1,dt*4):D;RBT.kmS=w;const o=_aw3.set(0,1,0).multiplyScalar((w.md?13:10)*(.4+.6*u)).add(w.p);EBK.up.set(0,1,0);EBK.position.copy(o).addScaledVector(d,-RBT.D);const l=ebLokal(EBK.position,_eb3);if(ebDalam(l,4)&&RBT.t>1)EBK.position.copy(o).addScaledVector(d,-RBT.D*.45);EBK.lookAt(_aw2.copy(EBK.position).addScaledVector(d,1000));awFov(64+(RBT.les?12:0),dt)}

/* ---------- kait ke tombol, kamera, dan detak ---------- */
{const f=ebRudal;ebRudal=function(){return EB.awak===2?rbRudal():EB.awak===1?void 0:f()}}
{const f=ebPerisai;ebPerisai=function(){return EB.awak===2?rbPerisai():EB.awak===1?void 0:f()}}
{const f=ebInti;ebInti=function(){return EB.awak===2?rbJurus():EB.awak===1?void 0:f()}}
{const f=ebKamGanti;ebKamGanti=()=>{if(EB.awak===1)AW.mata=AW.mata?0:1;else if(EB.awak===2)RBT.kam=RBT.kam?0:1;else f()}}
{const f=ebKameraTick;ebKameraTick=function(dt){if(EB.sinema||!EB.awak)return f(dt);if(EB.awak===1)awGelKamera(dt);else rbKamera(dt)}}
{const f=ebWiraTick;ebWiraTick=function(dt){f(dt);if(EB.awak===1)awGelTick(dt);else if(EB.awak===2)rbTick(dt)}}
// adegan (lompat, tiba, sandar, kalah) dan pembersihan: robot masuk kapal dulu
{const f=ebWiraParkir;ebWiraParkir=function(){if(EB.awak===2)rbTurun();f()}}
{const f=konserTick;konserTick=function(dt,t){if(EB.awak||AP.on){if(!EB.on)awBersih();else if(EB.awak===2&&(EB.sinema||EB.diam||EB.kalah||EB.selesai))rbTurun()}f(dt,t);if(EB.on){awUI();if(EB.awak&&!EB.sinema)EBWR.material.uniforms.o.value*=.4/* lorong luncur diredupkan karena dilihat dari dekat */}}}
{const f=ebPortalMasuk;ebPortalMasuk=function(){if(EB.awak===2)rbTurun();f()}}

/* ---------- layar ---------- */
const awEl=(()=>{const e=document.createElement('div');e.id='awU';e.innerHTML='<div id="awN"></div><button type="button" id="awA"></button><div id="awZ"><b></b><div><i></i></div><div class="e"><i></i></div></div>';$('ebU').appendChild(e);
 const s=document.createElement('style');s.textContent=`#awN{position:fixed;left:max(12px,env(safe-area-inset-left));bottom:162px;display:flex;gap:6px}#awN button{min-height:40px;padding:0 11px;border-radius:12px;box-shadow:inset 0 0 0 1.5px rgba(143,228,255,.45);white-space:nowrap}#awN button.on{background:linear-gradient(160deg,#138a5a,#0b4a52)!important;box-shadow:inset 0 0 0 1.5px #7dffc0,0 0 12px rgba(90,255,180,.45)}#awN button.ut{background:linear-gradient(160deg,#1f6fb0,#12306a)!important}
#awA{position:fixed;left:50%;bottom:100px;transform:translateX(-50%);min-height:46px;padding:0 20px;border-radius:23px;background:linear-gradient(160deg,#1f6fb0,#12306a)!important;box-shadow:inset 0 0 0 1.5px rgba(150,220,255,.8),0 0 14px rgba(95,224,255,.45);font-size:13px!important}#awA:empty{display:none}
#awZ{display:none;position:fixed;left:50%;bottom:12px;transform:translateX(-50%);width:min(30vw,220px);padding:5px 9px;border-radius:10px;background:rgba(8,20,44,.75);color:#fff;font:900 11px/1.3 Nunito,sans-serif;text-align:center;pointer-events:none}body.awr #awZ{display:block}#awZ>div{height:6px;margin-top:3px;border-radius:3px;background:rgba(255,255,255,.16);overflow:hidden}#awZ i{display:block;height:100%;background:#35c27a}#awZ .e i{background:#2ba6e0}#awZ.kr i{background:#e0403a}#awZ.kr .e i{background:#2ba6e0}
body.awg #ebBt{display:none}body.awr #gxNv,body.awr #gxMl,body.awr #ebPt,body.awr #gxAk{display:none!important}
body.awp #ebTop,body.awp #ebBr,body.awp #ebRadar,body.awp #ebRd,body.awp #ebHint,body.awp #gxSp,body.awp #gxPd,body.awp #gxAk,body.awp #ebNa,body.awp #awA{display:none!important}
@media (hover:hover) and (pointer:fine){#awN{bottom:62px}#awZ{left:12px;bottom:112px;transform:none}}@media (orientation:portrait) and (max-width:700px){#awN{bottom:234px;flex-wrap:wrap;max-width:calc(100vw - 24px)}#awA{bottom:334px}#awZ{left:12px;bottom:334px;transform:none;width:190px}}#ebRd i{flex:none}@media (max-width:480px){#awN button{padding:0 9px;font-size:11px!important}}
/* HP mendatar: tengah layar dibiarkan bersih, tombol mode turun ke bawah di antara tuas dan tombol tembak */
@media (orientation:landscape) and (max-height:500px){#awN{left:50%;transform:translateX(-50%);bottom:54px;gap:5px;white-space:nowrap}#ebU #awN button{min-height:32px;padding:0 8px;border-radius:10px;font-size:10.5px}#awA{bottom:94px}#ebRadar{width:88px;height:88px}#ebNa{top:104px;gap:5px}#ebU #ebNa button{min-height:32px;padding:0 9px;font-size:11px}#pgB span{display:none}#ebJ{transform:scale(.84);transform-origin:left bottom}#ebBt{transform:scale(.84);transform-origin:right bottom}}`;document.head.appendChild(s);
 $('awN').addEventListener('click',v=>{const b=v.target.closest('button');if(!b)return;v.stopPropagation();b.blur();AWT[b.dataset.k]()});$('awA').addEventListener('click',v=>{v.stopPropagation();v.currentTarget.blur();if(AW.dekat)rbNaik(AW.dekat.i)});return e})();
const AWT={auto:apTombol,geladak:()=>EB.awak===1?awKemudi():awTurun(),robot:rbPilih,layar:awLayar,ubah:rbUbah,pedang:rbPedang};
const AWH={0:()=>[['auto','🤖 AUTOPILOT',AP.on?'on':''],['geladak','🚶 GELADAK',''],['robot','🦾 ROBOT','']],1:()=>EB.polos?[['layar','👁️ TAMPILKAN LAYAR','']]:[['geladak','🎮 KEMUDI','ut'],['robot','🦾 ROBOT',''],['layar','👁️ POLOS','']],2:()=>[['auto','🤖 AUTO',RBT.auto?'on':''],['ubah',RBT.w&&RBT.w.md?'✈️ PESAWAT':'🦾 ROBOT',''],['pedang','⚔️ PEDANG',''],['robot',RBT.pulang?'✋ BATAL':'🛬 PULANG','ut']]};
let awUt=0,awIsi='';
function awUI(segera){const t=performance.now();if(!segera&&t<awUt)return;awUt=t+140;const sb=EB.sinema||EB.kalah||EB.gx&&GLX.sandar||EB.selesai,h=sb?'':AWH[EB.awak]().map(([k,n,c])=>`<button type="button" data-k="${k}" class="${c}">${n}</button>`).join('');if(h!==awIsi){awIsi=h;$('awN').innerHTML=h}
 const a=EB.awak===1&&AW.dekat&&!sb?'🦾 NAIK '+AW.dekat.K.n:'';if($('awA').textContent!==a)$('awA').textContent=a;
 if(EB.awak===2&&RBT.w){const z=$('awZ'),q=z.querySelectorAll('i');z.querySelector('b').textContent=RBT.w.K.n+' · Zirah '+Math.round(RBT.hp)+'%';q[0].style.width=RBT.hp+'%';q[1].style.width=RBT.en*100+'%';z.classList.toggle('kr',RBT.hp<35)}}
// tombol lingkaran dan petunjuk memakai angka robot selama robot dikemudikan
{const f=ebLayarTick;ebLayarTick=function(dt){f(dt);if(EB.awak===2){const C=RBT.cd,p=(i,v)=>$(i).querySelector('u').style.setProperty('--k',v*100+'%');p('ebR',(C.rudal||0)/9);p('ebP',(C.perisai||0)/13);p('ebI',(C.jurus||0)/16);p('ebL',1-RBT.en);$('ebI').classList.toggle('siap',!C.jurus);$('ebP').classList.toggle('on',RBT.ps>0)}
 const n=$('ebHint'),x=!EB.awak?null:sentuh()?'':EB.awak===1?'WASD jalan · Shift lari · seret mouse melihat · C pandangan mata · H layar polos · B robot · J kemudi · L pangkalan':EB.awak===2?'WASD terbang · Spasi tembak · V pedang · Q rudal · F perisai · R jurus · T ubah wujud · Shift melesat · O otomatis · B mendarat · L pangkalan':null;if(x!==null&&n.textContent!==x)n.textContent=x}}
{const f=gxUI;gxUI=function(){f();if(EB.awak===2)$('ebR').querySelector('span').textContent='RUDAL';if(EB.awak&&GLX.aksi===gxSandar&&EB.awak===2)GLX.aksi=null}}
addEventListener('keydown',e=>{if(!EB.on||dlgOpen||PANEL||!playing||e.repeat||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))return;const k={KeyO:'auto',KeyJ:'geladak',KeyB:'robot',KeyT:'ubah',KeyV:'pedang',KeyH:'layar',KeyL:'pangkalan'}[e.code];if(!k)return;e.preventDefault();e.stopImmediatePropagation();if((k==='ubah'||k==='pedang')&&EB.awak!==2||k==='layar'&&EB.awak!==1||k==='geladak'&&EB.awak===2)return;if(k==='robot'&&EB.awak===1&&AW.dekat)return rbNaik(AW.dekat.i);AWT[k]()},true);
/* ---------- menu pangkalan (v2.98): pulang dari kemudi, geladak, atau robot ---------- */
const pgTugas=()=>EB.gx?!!GLX.run&&!GLX.run.acara:!!EB.st||!!EB.pg;
function pgKeluar(f,ms=500){if(EB.awak)awLepas();ebNol();gelapkan(()=>{if(!EB.on)return;ebSimpanLanjut();if(EB.gx)gxLepas();ebBersih();EB.on=false;document.body.classList.remove('ebm','gxm');awBersih();pl.visible=true;f()},ms)}
// Pangkalan Antariksa di Bumi: titik yang sama dengan Batu Teleportnya
function pgBumi(){SFX.magic();pgKeluar(()=>{const T=TP.find(q=>q.id==='antariksa'),p=pl.position;KI.on=window.__diKapal=false;p.set(T.x,0,T.z+2.4);vy=0;yaw=0;pitch=.25;pl.rotation.y=Math.PI;cam.position.set(p.x,4,p.z+9);if(PET_ON){const o=petObj();if(o)o.g.position.set(p.x+1.6,0,p.z+1)}window.__mpSend&&window.__mpSend(true);rsave(true);toast('🚀 Pangkalan Antariksa','Selamat datang kembali di Bumi')})}
function pgUtopia(){if(GLX.sis!=='utopia'){if(EB.awak)awLepas();return gxTarik()}if(GLX.run){GLX.run=null;GLX.ch=null;gxSuarSet()}SFX.magic();gelapkan(()=>{if(!EB.on||!GLX.U)return;if(EB.awak)awLepas();apSet(false,1);ebBersih();GLX.pandu=null;EB.diam=false;const P=gxDokPose(),d=P.p.clone().sub(GLX.U.position).setY(0).normalize();EB.p.copy(P.p).addScaledVector(d,1500).add(_aw1.set(0,260,0));EB.Y=P.Y;EB.P=0;EB.kmS=0;gxSandar()},400)}
function pgMenu(){if(!EB.on||EB.kalah||EB.selesai||EB.sinema||EB.gx&&GLX.sandar||dlgOpen)return;const o=[];if(EB.awak===2&&!RBT.pulang)o.push({t:'🛬 Mendarat di '+krsNama(),f:rbPulang,p:1});
 if(EB.gx)o.push({t:'🏛️ Stasiun Utopia',f:pgUtopia});o.push({t:'🚀 Pangkalan Antariksa di Bumi',f:pgBumi,p:EB.awak!==2});if(izBoleh('luna'))o.push({t:'🌙 Kota Luna Raya di Bulan',f:()=>{SFX.magic();pgKeluar(()=>bulanTiba(true),400)}});o.push({t:'🛳️ Geladak Nusantara di Bumi',f:()=>{if(EB.awak)awLepas();ebKeluar()}},{t:'Batal'});
 say('🏠 Kembali ke pangkalan','Mau pulang ke mana?'+(pgTugas()?'<br><small>Tugas yang sedang berjalan akan berhenti, kecuali kamu hanya mendarat di kapal Nusantara.</small>':''),o)}
{const b=document.createElement('button');b.type='button';b.id='pgB';b.setAttribute('aria-label','Kembali ke pangkalan');b.innerHTML='🏠<span> PANGKALAN</span>';b.addEventListener('click',v=>{v.stopPropagation();b.blur();pgMenu()});$('ebNa').insertBefore(b,$('ebKm'));
 const s=document.createElement('style');s.textContent='#pgB{background:linear-gradient(160deg,#1f6fb0,#12306a)!important;box-shadow:inset 0 0 0 1.5px rgba(150,220,255,.6)}@media (max-width:1000px){body:not(.awr) #pgB span{display:none}}';document.head.appendChild(s)}
AWT.pangkalan=pgMenu;
Object.assign(window,{__aw:{pgMenu,AP,AW,RBT,EBW,apSet,awTurun,awKemudi,rbNaik,rbPulang,rbRudal,rbJurus,rbPedang,rbUbah,rbPerisai,awKeGeladak,awLayar,rbPilih,R}});
