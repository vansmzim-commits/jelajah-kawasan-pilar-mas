/* =====================================================================
   NAGA TERBANG GM v2.8
   Izin   : AKUN.gm() di akun.js, hanya setelah server menerima sesi akun GM.
   Terbang: naga memindahkan pl.position langsung tiap bingkai (tidak punya
            salinan posisi), jadi teleport dan pintu wilayah tetap berlaku.
   Lantai dari groundAt(x,z,y), halangan dari hit(x,z,y).
   Jaringan: presence "g" = 1 terbang + 2 menyembur; petnya sendiri ada di "q".
   ===================================================================== */
const NAGA_TINGGI=130;
const LANGIT_=[-160,290,-1540,-1080];// wilayah pulau terbang: di luar daratannya langit terbuka
const diLangit=(x,z)=>x>LANGIT_[0]&&x<LANGIT_[1]&&z>LANGIT_[2]&&z<LANGIT_[3];
// helikopter dan naga memakai wilayah terbang yang sama: kawasan lama, Dunia Seberang, dan Pulau Langit
{const f=heliIn;heliIn=(x,z)=>f(x,z)||x>BX0-6&&x<BX1+6&&z>BZ0-6&&z<KZ0+40||diLangit(x,z)}
const nagaIn=(x,z)=>heliIn(x,z);
const nagaAtap=(x,z)=>diLangit(x,z)?60:NAGA_TINGGI;
// ketinggian aman: di bawahnya bangunan dan batas wilayah menghalangi
const nagaAman=(x,z)=>diLangit(x,z)?3:8;
function nagaHalang(x,z,y){const f=groundAt(x,z,y);return(f>20?y-f:y)<nagaAman(x,z)&&hit(x,z,y)}
const nagaTapak=(x,z,y)=>[[0,0],[1.3,0],[-1.3,0],[0,1.6],[0,-1.6]].some(([a,b])=>nagaHalang(x+a,z+b,y));
// dipakai langkah pemain di kode dasar selama terbang; kalau sudah terlanjur di dalam halangan, boleh keluar
const nagaJalan=(x,z,y)=>{const p=pl.position;return nagaIn(p.x,p.z)&&!nagaIn(x,z)||nagaHalang(x,z,y)&&!nagaHalang(p.x,p.z,y)};
const nagaDarat=new THREE.Vector3();// titik terakhir yang aman untuk berdiri
const nagaNaik=()=>RIDE.on&&!!petP().gm;
function nagaUdara(on){NG.air=on;window.__terbang=on?nagaJalan:null;document.body.classList.toggle('naga-udara',on);$('alt').classList.toggle('on',on);if(!on){NG.vs=0;NG.turun=false;HKEY.up=HKEY.dn=false;NGB.visible=false}}
// turun mendadak (dipanggil rideOff): kembali ke tempat aman kalau di bawahnya bukan tempat berpijak
function nagaPaksa(){const p=pl.position,f=groundAt(p.x,p.z,p.y);if(hit(p.x,p.z,f)||inPool(p.x,p.z)){if(Math.hypot(nagaDarat.x-p.x,nagaDarat.z-p.z)<900)p.copy(nagaDarat)}else p.y=f;vy=0;nagaUdara(false)}
function rideGanti(){if(!RIDE.on)return rideOn();if(!NG.air)return rideOff();NG.turun=!NG.turun;toast('🐉 '+(NG.turun?'Naga mendarat':'Tetap terbang'),NG.turun?'Kamu turun begitu naga menyentuh tanah.':'Tekan Turun lagi untuk mendarat.')}
let nagaTahu=false;
function nagaTick(dt){const p=pl.position,o=petObj(),bisa=playing&&!dlgOpen&&!PANEL&&!B,naik=bisa&&(keys.Space||HKEY.up),turun=bisa&&(keys.KeyC||HKEY.dn);
 window.__camJ=NG.air?19:15;window.__camY=1.3;
 if(!NG.air){if(naik||vy>0||inPool(p.x,p.z)){nagaUdara(true);NG.vs=naik||vy>0?5:3;vy=0;SFX.pet('naga');SFX2.swish();dustFX(p.x,p.z,10);
   if(!nagaTahu){nagaTahu=true;toast('🐉 Naga terbang!',sentuh()?'Tahan ▲ naik dan ▼ turun · tombol Api untuk menyembur':'Spasi naik · C turun · Shift lebih cepat · F semburan api')}}
  else if(onG&&!hit(p.x,p.z,p.y))nagaDarat.copy(p)}
 if(NG.air){onG=false;vy=0;if(naik)NG.turun=false;const mau=naik?9:turun||NG.turun?-8:0;NG.vs+=(mau-NG.vs)*Math.min(1,dt*3.5);
  const kolam=inPool(p.x,p.z),lantai_=groundAt(p.x,p.z,p.y)+(kolam?2.2:0),aman=nagaAman(p.x,p.z);let y=Math.min(Math.max(p.y,nagaAtap(p.x,p.z)),p.y+NG.vs*dt);if(p.y>nagaAtap(p.x,p.z))y=p.y-Math.min(20*dt,p.y-nagaAtap(p.x,p.z));
  if(y<p.y&&nagaTapak(p.x,p.z,y)&&!nagaTapak(p.x,p.z,p.y)){y=Math.max(y,Math.min(p.y,groundAt(p.x,p.z,p.y)>20?p.y:aman));NG.vs=0;if(NG.turun){NG.turun=false;toast('Belum bisa mendarat','Cari tempat yang lapang, lalu tekan Turun lagi')}}
  if(y<=lantai_+0.02){y=lantai_;if(kolam){NG.vs=Math.max(0,NG.vs);if(NG.turun){NG.turun=false;toast('Belum bisa mendarat','Di bawahmu air. Cari daratan dulu')}}
   else if(NG.vs<=0){const sekalian=NG.turun;p.y=y;nagaUdara(false);onG=true;dustFX(p.x,p.z,14);SFX2.thud();if(sekalian){rideOff();return}}}
  p.y=y;
  if(NG.air){$('alt').textContent='🐉 Ketinggian '+Math.round(y)+' m';const f=groundAt(p.x,p.z,y),k=y-f;NGB.visible=k>0.5&&!(diLangit(p.x,p.z)&&hit(p.x,p.z));NGB.position.set(p.x,f+0.08,p.z);NGB.rotation.y=pl.rotation.y;NGB.scale.setScalar(Math.max(0.5,1-k/160));NGB.material.opacity=Math.max(0.08,0.3-k/300);terbangPulang(dt,turun||NG.turun);
   if((NG.kp=(NG.kp||0)+dt)>(NG.vs>1?0.75:1.15)){NG.kp=0;SFX2.swish()}}}
 o.air=NG.air;
 // sekali ketuk = satu semburan utuh; ditahan = terus menyembur
 if(bisa&&(NG.tekan||keys.KeyF)&&!NG.api)NG.api=0.9;else if(NG.api){NG.api=Math.max(0,NG.api-dt);if(!NG.api&&bisa&&(NG.tekan||keys.KeyF))NG.api=0.4}
 o.api=NG.api>0;AB.classList.toggle('on',o.api);if(o.api)nagaBakar(o,dt)}
// bayangan di tanah selama terbang
const NGB=new THREE.Mesh(new THREE.CircleGeometry(1,28),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.3,depthWrite:false}));NGB.geometry.rotateX(-Math.PI/2);NGB.geometry.scale(3.6,1,2.6);NGB.visible=false;NGB.userData.nc=true;scene.add(NGB);

/* ---------- api hijau ---------- */
const _nm=new THREE.Vector3(),_na=new THREE.Vector3(),NAGA_JANGKAU=24;
// inti semburan: kerucut api dengan derau bergerak, supaya apinya tetap tebal di mode grafik ringan dan di atas rumput terang
const KOBAR_G=(()=>{const g=new THREE.CylinderGeometry(1,0.09,1,22,14,true);g.translate(0,0.5,0);g.rotateX(Math.PI/2);return g})(),KOBAR_T={value:0};
const kobarMat=(dalam)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uT:KOBAR_T,uK:{value:0},uD:{value:dalam}},
 vertexShader:'uniform float uT,uD;varying vec2 vU;varying float vF;void main(){vU=uv;vec3 p=position;float z=p.z;float g=sin(uv.x*18.85+z*9.-uT*15.)*.13+sin(uv.x*31.4-z*14.-uT*21.)*.08;p.xy*=1.+g*z*1.3;p.y+=sin(z*7.-uT*11.)*.12*z;vec4 m=modelViewMatrix*vec4(p,1.);vec3 n=normalize(normalMatrix*vec3(position.xy,0.));vF=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}',
 fragmentShader:`uniform float uT,uK,uD;varying vec2 vU;varying float vF;
float h(vec2 p){return fract(sin(dot(p,vec2(27.17,91.7)))*4375.5);}
float n(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,w),b=mod(i.x+1.,w);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}
void main(){float z=vU.y;float q=n(vec2(vU.x*7.,z*5.-uT*7.),7.)*.6+n(vec2(vU.x*15.,z*11.-uT*12.),15.)*.4;
float p=smoothstep(0.,.35,q+.74-z*.9-(1.-uK)*.9);float a=p*mix(.88,1.,smoothstep(0.,.4,vF))*(1.-smoothstep(.84,1.,z))*mix(.88,.97,uD);
float k=clamp(q*1.25+(1.-z)*.45-.35+uD*.22,0.,1.);
vec3 c=mix(vec3(.01,.3,.07),vec3(.1,.85,.12),smoothstep(.05,.45,k));c=mix(c,vec3(.72,1.,.2),smoothstep(.42,.75,k));c=mix(c,vec3(1.,1.,.82),smoothstep(.75,1.,k));
if(a<.01)discard;gl_FragColor=vec4(c,a);}`});
const _kq=new THREE.Quaternion(),_kz=new THREE.Vector3(0,0,1),_kd=new THREE.Vector3();
function nagaKobar(o,dt,L){if(!o.kobar){const g=new THREE.Group();g.userData.nc=true;[0,1].forEach(i=>{const m=new THREE.Mesh(KOBAR_G,kobarMat(i));m.userData.nc=true;m.frustumCulled=false;m.renderOrder=3+i;g.add(m)});o.kobar=g;o.g.add(g);o.ku=0}
 KOBAR_T.value=(KOBAR_T.value+dt)%60;o.ku=Math.min(1,o.ku+dt*13);const g=o.kobar;g.visible=true;g.position.copy(_nm);o.g.worldToLocal(g.position);o.g.getWorldQuaternion(_kq).invert();g.quaternion.setFromUnitVectors(_kz,_kd.copy(_na).applyQuaternion(_kq));
 const s=1/o.g.getWorldScale(_kd).x,l=L*(0.35+0.65*o.ku);g.scale.setScalar(s);g.children.forEach((m,i)=>{const w=L*(i?0.095:0.17);m.scale.set(w,w,l*(i?0.8:1));m.material.uniforms.uK.value=o.ku})}
const nagaPadam=(o,dt)=>{if(!o.kobar||!o.kobar.visible)return;o.ku-=dt*5;if(o.ku<=0){o.ku=0;o.kobar.visible=false}else o.kobar.children.forEach(m=>{m.material.uniforms.uK.value=o.ku})};
// menyemburkan partikel dari mulut; mengembalikan titik jatuh api di tanah (atau null)
function nagaApi(o,dt,arah,kuat=1){o.mulut.getWorldPosition(_nm);if(arah)_na.copy(arah);else{o.sp=(o.sp||0)+dt*2.7;o.sapu=Math.sin(o.sp)*0.62;_na.set(Math.sin(o.sapu),0,Math.cos(o.sapu)).transformDirection(o.g.matrixWorld);_na.y=o.air?-0.2:-0.1;_na.normalize()}
 const jauh=_nm.distanceToSquared(cam.position)>8100;if(jauh)return null;
 const f=groundAt(_nm.x+_na.x*8,_nm.z+_na.z*8,_nm.y),L=_na.y<-0.02?(_nm.y-f)/-_na.y:99;nagaKobar(o,dt,arah?Math.max(4,arah.L||9):Math.min(NAGA_JANGKAU,Math.max(5,L+1.5)));
 o.sa+=dt*150*Math.max(0.6,FXQ())*kuat;for(;o.sa>1;o.sa--){const v=acak(34,24),r=2.2,u=Math.random(),k=u<0.62?{sel:'api',c:0xb8ff4a,c1:0x067a26,s:0.6,s1:3.2,t:0.62,a:0.95,n:0.8,vr:1.5}:u<0.8?{sel:'lembut',c:0xffffff,c1:0x7dff4a,s:0.5,s1:1.1,t:0.42,a:0.9}:u<0.93?{sel:'garis',c:0xf4ffd0,c1:0x58f04a,s:0.34,s1:0.1,t:0.6,g:5}:{sel:'asap',n:1,c:0x17421f,s:0.8,s1:3.4,t:1.1,a:0.34};
  ptk(_nm.x+_na.x*0.3,_nm.y+_na.y*0.3,_nm.z+_na.z*0.3,Object.assign(k,{v:[_na.x*v+serak(r),_na.y*v+serak(r)+0.6,_na.z*v+serak(r)],d:0.7}))}
 if((o.ts=(o.ts||0)-dt)<=0){o.ts=0.75;bunyi('semprot',{v:0.75,r:0.5});bunyi('petir',{v:0.25,r:0.55})}
 sinar(_nm,0x6dff5a,3,0.25);
 if(L>NAGA_JANGKAU)return null;const q=_nm.clone().addScaledVector(_na,L);q.y=f+0.05;
 if((o.tt-=dt)<=0){o.tt=0.13;const x=q.x+serak(1.3),z=q.z+serak(1.3);if(f<0.4&&!inPool(x,z))hangus(x,z,1.5,2.6,0x0d2410);for(let i=banyak(3);i--;)ptk(x+serak(0.8),f+0.35,z+serak(0.8),{sel:'api',c:0xc4ff5a,c1:0x067a26,v:[serak(0.5),acak(2.4,1.2),serak(0.5)],t:acak(1.2,0.7),s:1.5,s1:0.4,a:0.95,n:0.75})}
 return q}
// api di dunia terbuka membakar monster biasa di depan naga. Tanpa XP dan koin, dan boss tidak terpengaruh, supaya permainan tetap adil.
function nagaBakar(o,dt){nagaApi(o,dt);if(B)return;const hx=_na.x,hz=_na.z,hl=Math.hypot(hx,hz)||1;
 MONS.forEach(m=>{if(m.dead||m.static||m.d.boss||m.d.ket||m.d.train||!m.g.visible)return;const q=m.g.position,dx=q.x-_nm.x,dz=q.z-_nm.z,d=Math.hypot(dx,dz);if(d>20||_nm.y-q.y>14||(dx*hx+dz*hz)/hl<d*0.86){m.bakar=0;return}
  m.bakar=(m.bakar||0)+dt;m.flash=0.12;if(m.bakar<0.3)return;m.bakar=0;m.flash=0;m.dead=true;m.rs=45;m.g.visible=false;SFX.lenyap();const c=q.clone();c.y+=0.9;apiHijau(c,16);asapP(c,5,1,0x1f3d22);floatTxt('🔥 Hangus!','#a3e635',c.clone().add(V3(0,1.2,0)))})}
const apiHijau=(p,n,s=1)=>apiP(p,n,s,{c:0xc4ff5a,c1:0x067a26,n:0.75});
// semburan saat membantu bertarung
function nagaTempur(bp,dt){const o=bp.o,k=bp.t,g=o.g;g.position.set(bp.x,0,bp.z);g.rotation.y=Math.atan2(bp.to.x-bp.x,bp.to.z-bp.z);o.api=k>0.15&&k<0.85;petAnim(o,dt,FT_*1000,0);if(!o.api)return;
 g.updateMatrixWorld(true);o.mulut.getWorldPosition(_nm);{const d=bp.to.clone().sub(_nm),L=d.length()+1;d.normalize().L=L;nagaApi(o,dt,d,1.3)};if((bp.ta=(bp.ta||0)-dt)<=0&&k>0.35){bp.ta=0.12;apiHijau(bp.to,5,1.1)}}
/* ---------- pulang dari Pulau Langit ---------- */
// di atas awan (bukan di dekat tepi pulau atau jembatan): tahan Turun untuk menembus awan. Terbang melewati batas wilayah juga berarti pulang.
const atasAwan=p=>diLangit(p.x,p.z)&&![[0,0],[4,0],[-4,0],[0,4],[0,-4]].some(([a,b])=>langitDarat(p.x+a,p.z+b));
let plgT=0,plgTahu=false;
function terbangPulang(dt,turun){const p=pl.position;if(!diLangit(p.x,p.z)||B||!playing||dlgOpen){plgT=0;return}
 if(!plgTahu){plgTahu=true;setTimeout(()=>toast('Mau terbang pulang?','Terbang ke atas awan di luar pulau, lalu tahan '+(sentuh()?'▼ Turun':'C')),3200)}
 const awan=atasAwan(p),tepi=p.x<LANGIT_[0]+3||p.x>LANGIT_[1]-3||p.z<LANGIT_[2]+3||p.z>LANGIT_[3]-3;if(awan)$('alt').textContent+=' · tahan '+(sentuh()?'▼':'C')+' untuk pulang';
 plgT=awan&&turun&&p.y<10?plgT+dt:0;if(tepi||plgT>.25){plgT=0;NG.turun=false;turunTerbang()}}
{const f=heliUpdate;heliUpdate=function(dt,t){f(dt,t);const H=HELI,p=pl.position;if(diLangit(p.x,p.z)&&p.y>60){p.y=H.g.position.y=Math.max(60,p.y-20*dt);H.vs=Math.min(0,H.vs)}terbangPulang(dt,keys.KeyC||keys.ShiftLeft||keys.ShiftRight||HKEY.dn)}}
// helikopter yang diparkir di pulau menunggu selama pemain masih di pulau
{const f=heliVisual;heliVisual=function(dt,t){if(!FLY&&diLangit(HELI.g.position.x,HELI.g.position.z)&&diLangit(pl.position.x,pl.position.z))HELI.lama=0;f(dt,t)}}
window.__ngk=()=>nagaNaik()?(NG.air?1:0)+(NG.api>0?2:0):0;
{const f=rpgNearF;rpgNearF=function(p){if(NG.air){near=null;return}f(p)}}
{const f=petAnim;petAnim=function(o,dt,t,mv,big){if(o.naga)nagaPadam(o,dt);f(o,dt,t,mv,big);if(o.naga&&o.api&&!B&&o!==PETO.naga)nagaApi(o,dt)}}// api milik GM terlihat juga oleh pemain lain
{const f=petTick;petTick=function(dt,t,moving){f(dt,t,moving);if(!nagaNaik()&&window.__camJ){window.__camJ=0;window.__camY=0;NG.api=0;NG.tekan=false;if(PETO.naga)PETO.naga.air=PETO.naga.api=false}}}

/* ---------- tombol ---------- */
const AB=document.createElement('button');AB.id='apiBtn';AB.type='button';AB.className='ibtn';AB.title='Semburan api (F)';AB.innerHTML=ik('api')+'<span>Api</span>';AB.setAttribute('aria-label','Semburan api hijau');$('aksi').appendChild(AB);
AB.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();NG.tekan=true;try{AB.setPointerCapture(e.pointerId)}catch(x){}});['pointerup','pointercancel','lostpointercapture'].forEach(v=>AB.addEventListener(v,()=>{NG.tekan=false}));addEventListener('lepas-tombol',()=>{NG.tekan=false});AB.addEventListener('contextmenu',e=>e.preventDefault());
{const f=rideBtnR;rideBtnR=function(){f();AB.classList.toggle('show',nagaNaik()&&!!started)}}
{const st=document.createElement('style');st.textContent=`#apiBtn{touch-action:none;display:none!important;background:#15803d}#apiBtn.show{display:flex!important}#apiBtn.on{filter:brightness(1.35)}
body.touch.naga-udara #hup,body.touch.naga-udara #hdn{display:block}body.touch.naga-udara #jump,body.touch.naga-udara #run{display:none!important}
body.inbattle #apiBtn,body.inbattle #hup,body.inbattle #hdn{display:none!important}
@media (max-height:500px){body.touch.naga-udara #hup{bottom:88px}body.touch.naga-udara #hdn{bottom:16px}}
@media (max-height:430px){body.touch.naga-udara #hup,body.touch.naga-udara #hdn{width:56px;height:56px;right:12px}body.touch.naga-udara #hup{bottom:76px}body.touch.naga-udara #hdn{bottom:10px}}`;document.head.appendChild(st)}

/* ---------- izin GM ---------- */
// permintaan pemilik game, sekali saja per progres. RS.gmb: 1 = 10 juta koin, 2 = Level tertinggi dan semua robot RAKSA (rkPunya), 3 = set armor dan senjata job tertinggi dengan tempa penuh (pengganti yang hilang di v2.31). 4 = Inti Nox untuk semua upgrade robot (gmNox). Koin dan Inti Nox yang dibelanjakan tidak diisi lagi
const GM_KOIN=1e7,GM_NOX=3000;/* semua tingkat dan upgrade kelima robot memakai 975 Inti Nox */
// hanya menambah: barang lain di tas dan tingkat tempa yang sudah ada tidak berkurang
function gmAlat(){const L=[];for(const t of SLOTQ){const e=EQ.filter(x=>x.t===t&&x.lv<=RS.lv&&(!x.job||x.job===RS.job)).sort((a,b)=>b.lv-a.lv||(b.job?1:0)-(a.job?1:0)||(b.atk||b.def||0)-(a.atk||a.def||0))[0];if(!e)continue;
  if(!RS.own.includes(e.id))RS.own.push(e.id);RS.up[e.id]=Math.max(RS.up[e.id]||0,maxUp(e));RS.eq[t]=e.id;L.push(e.n+' +'+RS.up[e.id])}return L.join(', ')}
function gmBekal(){const g=RS.gmb||0;if(g>2)return;if(g<1)RS.koin=Math.max(RS.koin,GM_KOIN);RS.gmb=3;const n=Math.max(0,MAXLV-RS.lv);if(n){RS.lv+=n;RS.sp+=n;RS.xp=0}const al=gmAlat();RS.en=enMax();rsave(true);eqRefresh();hudR();window.__mpSend&&window.__mpSend(true);
 POPS.push(()=>say('👑 Bekal GM',`Levelmu sekarang <b>${RS.lv}</b> dan koinmu <b>${ribu(RS.koin)}</b>.${n?`<br>Kamu juga mendapat <b>${n} poin kemampuan</b>. Bagikan di menu Karakter.`:''}${al?`<br>Perlengkapan yang dipakai: <b>${al}</b>.`:''}<br>Kelima robot RAKSA sudah terbuka di <b>Hanggar RAKSA</b>, Kota Luna Raya di Bulan.`))}
// terpisah dari gmBekal supaya perlengkapan yang sedang dipakai tidak diganti
function gmNox(){if((RS.gmb||0)>3)return;RS.gmb=4;RS.bl.n=Math.max(RS.bl.n||0,GM_NOX);rsave(true);hudR();POPS.push(()=>say('👑 Hadiah GM: Inti Nox',`Kamu mendapat batu upgrade robot. Sekarang kamu punya <b>🔮 ${ribu(RS.bl.n)} Inti Nox</b> dan <b>🪙 ${ribu(RS.koin)}</b> koin, cukup batu untuk semua upgrade kelima robot.<br>Pakai di <b>Bengkel RAKSA</b>: temui OBENG-9 di Hanggar RAKSA, Kota Luna Raya di Bulan.`))}
function gmSiap(){if(GM.ya)return;GM.ya=true;const baru=RS.pets.gm===undefined;
 if(RS.pets.gm&&!RIDE.on&&!B){RS.pets.lalu=RS.pets.act;RS.pets.act='naga';if(PET_ON)petObj();petShowOnly();petHud()}
 if(baru){RS.pets.gm=0;rsave();POPS.push(()=>toast('🐉 Naga Limbah siap ditunggangi','Buka menu Pet, lalu Koleksi, dan pilih Ajak'))}
 gmBekal();gmNox();if(PANEL)renderPanel()}
window.__gmSiap=gmSiap;if(AKUN.gm())gmSiap();
