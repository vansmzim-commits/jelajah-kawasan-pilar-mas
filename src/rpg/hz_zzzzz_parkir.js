/* =====================================================================
   NAIK, TURUN, DAN PARKIR RAKSA v2.31
   Robot tidak hilang saat pilot turun: ia berlutut di tempatnya dengan pintu kokpit
   terbuka dan sinar redup ke tanah, dan bisa dinaiki lagi dari situ (juga setelah muat ulang).
     PKR.L[id] = {x, z, r arah, hp 0..1}   robot yang sedang terparkir, disimpan di perangkat
   Adegan naik  : dekat → sinar → masuk → nyala (di dalam kokpit) → bangkit
   Adegan turun : lutut → keluar → julur
   Semua letak adegan memakai koordinat robot (meter, robot menghadap +z) lewat adW().
   Sinar penariknya (jalur, bentuk, butir cahaya) ada di hz_zzzzz_sinar.js; pt.x dan pt.rz = kaki sinar di tanah.
   raksaJongkok(o, k, t): k = 0 berdiri, 1 berlutut / merunduk / hinggap.
   ===================================================================== */
const PKK='pilarmas-parkir',PKR={L:{},s:{},c:{},t:0,muat:false};
const _p1=new THREE.Vector3(),_p2=new THREE.Vector3(),_p3=new THREE.Vector3(),_p4=new THREE.Vector3(),_p5=new THREE.Vector3();

/* ---------- sikap berlutut ---------- */
function raksaJongkok(o,k,t){raksaPose(o,{jalan:0,fase:0,lipat:1},t);const r=o.r,m=(q,x)=>{if(q)q.rotation.x+=(x-q.rotation.x)*k};/* senjata GARUDA disimpan saat berlutut: diatur raksaPose lewat lipat */if(k<=0)return;
 if(r.jenis==='manusia'){m(r.ph[1],-1.757);m(r.lt[1],1.757);m(r.ph[0],.2);m(r.lt[0],1.72);m(r.td,.12);m(r.kp,.16);m(r.lb[0],-.42);m(r.sk[0],-.95);m(r.lb[1],.12);m(r.sk[1],-.55);if(r.sb){r.sb.forEach((q,i)=>q.rotation.z+=(i?1:-1)*.62*k);r.mp.forEach((q,i)=>q.rotation.set(.1+k*.75,0,(i?1:-1)*(.36+k*.3)))}/* bilah sayap diangkat supaya tidak menembus tanah */}
 else if(r.jenis==='hewan'){[0,1].forEach(i=>{m(r.ph[i],.42);m(r.lt[i],-.74)});[2,3].forEach(i=>{m(r.ph[i],-.4);m(r.lt[i],.72)});m(r.lh,.3);m(r.kp,-.12)}
 else{r.ph.forEach((p,i)=>{m(p,.75);m(r.lt[i],-.62)});m(r.td,.05);m(r.lh,.12)}
 // badan diturunkan sampai kaki tepat menyentuh tanah; dihitung sekali per robot dari titik model yang asli
 const B_=r.pg||r.td;let y=PKR.s[o.id];if(y===undefined&&k>=1){const g=o.g;g.updateMatrixWorld(true);let n=1e9;r.lt.forEach(l=>l.traverse(q=>{if(!q.isMesh)return;const P=q.geometry.attributes.position;for(let i=0;i<P.count;i+=2){_p1.fromBufferAttribute(P,i).applyMatrix4(q.matrixWorld);if(_p1.y<n)n=_p1.y}}));y=PKR.s[o.id]=B_.position.y-(n-g.position.y)/g.scale.y}
 if(y!==undefined)B_.position.y+=(y-B_.position.y)*k}

/* ---------- parkir ---------- */
const pkBilik=id=>{const o=RKA.pj[id];if(!o)return;const[x,z]=blB(PJX[RKID.indexOf(id)],PJZ);o.g.position.set(x,.66,z);o.g.rotation.y=0;o.r.kk.rotation.x=0;if(o.r.sj)o.r.sj.visible=true};
const pkObj=id=>{let o=RKA.pj[id];if(!o){o=RKA.pj[id]=raksaBuat(id);BLN.G.add(o.g);pkBilik(id)}return o};
const pkSimpan=()=>{try{const L={};for(const id in PKR.L){const q=PKR.L[id];L[id]=[+q.x.toFixed(1),+q.z.toFixed(1),+q.r.toFixed(2),+q.hp.toFixed(2)]}
 // sedang dinaiki tanpa misi: catat di belakang pilot, supaya robotnya masih ada kalau halaman dimuat ulang
 if(RKA.on&&!RKA.M&&diBln(pl.position)){const p=pl.position,r=RKA.o.g.rotation.y;L[RKA.id]=[+(p.x-Math.sin(r)*9).toFixed(1),+(p.z-Math.cos(r)*9).toFixed(1),+r.toFixed(2),+(RKA.hp/RKA.mhp).toFixed(2)]}
 localStorage.setItem(PKK,JSON.stringify({a:psNama(),L}))}catch(e){}};
function pkTaruh(id,x,z,r,hp){const o=pkObj(id),n=Math.hypot(x-GBR[0].x,z-GBR[0].z);if(n<38){const k=38/(n||1),X=GBR[0].x,Z=GBR[0].z;x=X+(x-X||.1)*k;z=Z+Math.abs(z-Z||1)*k}/* mulut Gerbang Titan tetap lapang */
 o.g.position.set(x,groundAt(x,z,.3),z);o.g.rotation.y=r;o.g.visible=true;raksaJongkok(o,1,0);o.g.updateMatrixWorld(true);PKR.L[id]={x,z,r,hp:Math.max(.05,Math.min(1,hp))};
 // kaki robot tidak bisa ditembus
 const C=PKR.c[id]=PKR.c[id]||o.r.lt.map(()=>{const c=[0,0,-9];circ.push(c);return c});o.r.lt.forEach((l,i)=>{l.getWorldPosition(_p1);C[i][0]=_p1.x;C[i][1]=_p1.z;C[i][2]=.5*o.g.scale.x});pkSimpan()}
function pkAmbil(id){if(!PKR.L[id])return;delete PKR.L[id];(PKR.c[id]||[]).forEach(c=>c[2]=-9);const T=PKR.T&&PKR.T[id];if(T)T.g.visible=false;pkBilik(id);pkSimpan()}
// titik pintu kokpit dan jalur sinarnya saat robot berlutut, dalam koordinat robot
function pkPintu(o){const K=RKS[o.id],D=K.kd||[0,-.6,1.2];raksaJongkok(o,1,0);o.g.updateMatrixWorld(true);o.r.kk.getWorldPosition(_p1);_p1.sub(o.g.position).applyAxisAngle(_p2.set(0,1,0),-o.g.rotation.y);const P={y:_p1.y+D[1],kx:_p1.x,ky:_p1.y,kz:_p1.z};P.J=(SNJ[o.r.jenis]||SNJ.elang)(P);P.x=P.J[0][0];P.rz=P.J[0][2];adW(o,P.x,0,P.rz,_p1);P.gf=groundAt(_p1.x,_p1.z,o.g.position.y+.5)-o.g.position.y;return P}
const adW=(o,x,y,z,v=new THREE.Vector3())=>{const r=o.g.rotation.y,s=Math.sin(r),c=Math.cos(r),p=o.g.position;return v.set(p.x+x*c+z*s,p.y+y,p.z-x*s+z*c)};
{const f=pajangTick;pajangTick=function(p,t){f(p,t);if(!BLN.siap)return;if(!PKR.muat){PKR.muat=true;try{const d=JSON.parse(localStorage.getItem(PKK));if(d&&d.a===psNama())for(const id of RKID){const q=d.L[id];if(q&&q.every(Number.isFinite)&&rkPunya(id)&&diBln({x:q[0],z:q[1]})&&q[1]>-2000)PKR.L[id]={x:q[0],z:q[1],r:q[2],hp:q[3],baru:1}}}catch(e){}}
 PKR.T=PKR.T||{};let buat=false;for(const id in PKR.L){const q=PKR.L[id],d=Math.hypot(p.x-q.x,p.z-q.z),lh=d<(GFX.r?150:320);if(q.baru){if(!lh||buat)continue;buat=true;pkTaruh(id,q.x,q.z,q.r,q.hp)}const o=RKA.pj[id],T=PKR.T[id]||(PKR.T[id]=sinarBaru()),sc=KKP.on&&KKP.o===o,ds=lh&&!(RKA.on&&RKA.id===id);o.g.visible=ds;T.g.visible=ds&&!sc&&d<90;if(!ds||sc)continue;
  if(d<110)raksaJongkok(o,1,t/1000+q.x);o.r.kk.rotation.x=o.r.kkBuka;if(T.g.visible){if(!q.pt)q.pt=pkPintu(o);T.pasang(o,q.pt);const k=.42*halus(90,60,d);T.atur(t/1000,k,1,k*1.9,.5+.1*Math.sin(t/600));if(!GFX.r&&d<50&&Math.random()<.02)uapR(o,.35)}}
 if(KKP.on&&KKP.o&&KKP.f!=='nyala')raksaJongkok(KKP.o,KKP.k,t/1000);if((PKR.t-=1)<0){PKR.t=180;if(RKA.on||Object.keys(PKR.L).length)pkSimpan()}}}
addEventListener('pagehide',()=>{if(PKR.muat)pkSimpan()});
{const f=raksaNaik;raksaNaik=function(id,x,z,yw){const r=f(id,x,z,yw);pkAmbil(id);return r}}
{const f=raksaTurun;raksaTurun=function(x,z,yw){if(!RKA.on)return f(x,z,yw);const id=RKA.id,hp=RKA.hp/RKA.mhp,P=pl.position.clone(),r=RKA.o.g.rotation.y,p=pl.position,bebas=x===undefined;f(x,z,yw);if(!BLN.siap||!diBln(p)||BLJ.on)return;
 if(bebas&&P.z>-2000){pkTaruh(id,P.x,P.z,r,hp);const o=RKA.pj[id],t=PKR.L[id].pt=pkPintu(o);adW(o,t.x,0,t.rz+2.4,_p1);if(!hit(_p1.x,_p1.z)){p.set(_p1.x,groundAt(_p1.x,_p1.z,.4),_p1.z);yaw=r;pl.rotation.y=r+Math.PI}}
 // pulang ke hanggar: robotnya menunggu di pelataran, di samping pilot
 else if(!bebas){const S=PKB.map(q=>blB(...q)).find(q=>!Object.keys(PKR.L).some(k=>Math.hypot(PKR.L[k].x-q[0],PKR.L[k].z-q[1])<12));if(S)pkTaruh(id,...S,0,Math.max(hp,.5))}}}
// tombol Naik di dekat robot yang terparkir, dan jawaban di bilik kosongnya
const pkNaik=id=>{const q=PKR.L[id];if(!q)return;const f=()=>{const{x,z,r,hp}=q;raksaNaik(id,x,z,r-Math.PI);RKA.hp=Math.max(1,Math.round(RKA.mhp*Math.max(.3,hp)))};KKP.lewat?gelapkan(f):kokpitNaik(id,f,1)};
RKID.forEach(id=>{const di=()=>PKR.L[id]&&PKR.L[id].pt;const ti=()=>{const o=RKA.pj[id],t=PKR.L[id].pt;return adW(o,t.x,0,t.rz,_p3)};
 BNO.push({name:RKS[id].n,verb:'Naiki ',btn:'NAIK',get x(){return di()?ti().x:1e6},get z(){return di()?ti().z:1e6},r:6,ada:()=>!!di()&&!RKA.on&&!KKP.on,talk:()=>pkNaik(id)});
 const b=BNO.find(q=>q.name===RKS[id].n&&q.r===5);if(b){const f=b.talk;b.talk=()=>PKR.L[id]?say(`${RKS[id].ic} ${RKS[id].n}`,`${RKS[id].n} sedang terparkir di luar, ${Math.round(Math.hypot(PKR.L[id].x-pl.position.x,PKR.L[id].z-pl.position.z))} meter dari sini.`,[{t:'📡 Panggil ke hanggar',p:1,f:()=>gelapkan(()=>{pkAmbil(id);SFX2.thud()})},{t:'Biarkan di sana'}]):f()}});

/* ---------- uap, debu, dan kilat mata ---------- */
function uapR(o,n=1){const L=[...o.r.lt,o.r.kk];for(const q of L){if(Math.random()>n)continue;q.getWorldPosition(_p1);const s=Math.random()<.5?-1:1,a=o.g.rotation.y+s*(1.2+Math.random()*.5);ptk(_p1.x+Math.sin(a)*.8,_p1.y,_p1.z+Math.cos(a)*.8,{sel:'asap',n:1,c:0xf4f8ff,c1:0xaab6c6,v:[Math.sin(a)*(3+Math.random()*2.5),.5+Math.random()*1.4,Math.cos(a)*(3+Math.random()*2.5)],t:1.1,s:.5,s1:2.6,a:.34,d:1.6,vr:.6})}}
function debuR(o,n=22){const p=o.g.position;for(let i=0;i<(GFX.r?n/3:n);i++){const a=i/n*6.283+Math.random()*.4,r=2+Math.random()*2.5;ptk(p.x+Math.cos(a)*r,p.y+.4,p.z+Math.sin(a)*r,{sel:'asap',n:1,c:0xc9c6cf,c1:0x7d7a86,v:[Math.cos(a)*(5+Math.random()*4),.8+Math.random()*1.4,Math.sin(a)*(5+Math.random()*4)],t:1.7,s:1.1,s1:4.2,a:.42,d:1.8,vr:.4})}bunyi('pukul',{v:.8,r:.42})}
// sisi kamera (1 kiri, -1 kanan robot) yang paling sedikit terhalang bangunan dan pohon
const adRay=new THREE.Raycaster(),adSisi=(o,P)=>{const H=RKS[o.id].h,G=[];scene.updateMatrixWorld();const f=q=>{if(!q.visible||q===o.g||q===pl||q===cam)return;if(q.isMesh&&!q.isSkinnedMesh&&q.geometry.attributes.position&&q.material&&!q.material.transparent&&!q.material.isShaderMaterial){const b=q.geometry.boundingSphere;if(b&&b.radius>1&&_p1.copy(b.center).applyMatrix4(q.matrixWorld).distanceTo(o.g.position)<b.radius*q.matrixWorld.getMaxScaleOnAxis()+34)G.push(q)}q.children.forEach(f)};f(scene);KKP.G=G;KKP.jr=1;KKP.jh=0;
 const n=s=>{let c=0;for(const[x,y,z]of[[H*.52,1.5,P.rz+8],[H*.42,2.1,P.rz+6],[P.x*s+6.4,P.y,P.kz+8],[P.x*s+6.4,3,P.rz+6],[H*.62,2.4,H*1.18]]){adW(o,P.x,Math.max(2,y*.8),P.rz+.4,_p1);adW(o,x*s,y,z,_p2).sub(_p1);adRay.far=_p2.length()+.6;adRay.set(_p1,_p2.normalize());if(adRay.intersectObjects(G,false).length)c++}return c};const a=n(1),b=a?n(-1):9;return b<a?-1:1};
const ADG={T:null,mata:null,pl:null};
function adAlat(){if(ADG.T)return;ADG.T=sinarBaru(1);ADG.pl=glowS(0xffffff,2,0);ADG.pl.userData.nc=true;ADG.pl.visible=false;scene.add(ADG.pl);ADG.mata=[0,1].map(()=>{const s=glowS(0x5ff4ff,1,0);s.userData.nc=true;s.visible=false;scene.add(s);return s})}
function adMata(o,k){const h=o.r.jenis==='manusia',s=o.g.scale.x;ADG.mata.forEach((m,i)=>{m.visible=k>.01;if(!m.visible)return;const e=i?1:-1,[x,y,z]=h?[.17,.52,.62]:o.r.jenis==='elang'?[.58,.4,.6]:o.id==='macan'?[.72,.22,.82]:[.6,.34,.7];o.r.kp.localToWorld(m.position.set(x*e,y,z));m.material.color.setHex(o.K.w[3]);m.material.opacity=Math.min(1,k);m.scale.set(s*(.5+k*.9),s*(.22+k*.3),1)})}

/* ---------- adegan ---------- */
// id: robot; jadi: dijalankan saat layar gelap di akhir; diam: robot dinaiki di tempatnya terparkir
kokpitNaik=function(id,jadi,diam){if(KKP.on)return;if(RIDE.on)rideOff();KOK.bangun();gelapkan(()=>{if(!diam)pkAmbil(id);adAlat();const o=pkObj(id);o.g.visible=true;const pt=pkPintu(o);Object.assign(KKP,{on:true,f:'dekat',t:0,o,id,jadi,n:KKP.n+1,usai:false,py:null,pt,sm:adSisi(o,pt),k:diam?1:0,k0:diam?1:0,ks:1,ev:0,turun:false});o.r.kk.rotation.x=diam?o.r.kkBuka:0;KKP.at.copy(o.g.position);document.body.classList.add('kkp');window.__terbang=null;KKP.skA=pl.scale.x;adW(o,pt.x+1.2,0,pt.rz+4.6,pl.position);pl.position.y=groundAt(pl.position.x,pl.position.z,1);vy=0;pl.visible=true;SFX2.charge()})};
function kokpitTurun(){if(KKP.on||!RKA.on)return;if(!BLN.siap||!diBln(pl.position)||RKA.M||MDN.on||KKP.lewat)return gelapkan(()=>raksaTurun());KDL.lepas&&KDL.lepas();gelapkan(()=>{if(!RKA.on)return;const id=RKA.id;adAlat();raksaTurun();KKP.skA=pl.scale.x;const o=RKA.pj[id],q=PKR.L[id];if(!q)return;Object.assign(KKP,{on:true,f:'lutut',t:0,o,id,jadi:null,n:KKP.n,usai:false,pt:q.pt||pkPintu(o),sm:adSisi(o,q.pt||pkPintu(o)),k:0,ks:1,ev:0,turun:true});o.r.kk.rotation.x=0;KKP.at.copy(o.g.position);document.body.classList.add('kkp');window.__terbang=()=>true;pl.visible=false;SFX2.charge()})}
const adKata=o=>({manusia:'Berlutut',hewan:'Merunduk'}[o.r.jenis]||'Hinggap')+' dan membuka pintu kokpit';
const adLepas=()=>{ADG.T.g.visible=ADG.pl.visible=false;if(ADG.sr){ke(ADG.sr.g.gain,0,.25);ADG.sr=null}if(KKP.skA)pl.scale.setScalar(KKP.skA);ADG.mata.forEach(m=>m.visible=false);KKP.on=false;KKP.f='';KKP.G=null;KOK.G.visible=false;window.__terbang=null;document.body.classList.remove('kkp','kknyala');vy=0;pl.visible=true;cam.fov=60;cam.updateProjectionMatrix()};
kokpitUsai=function(){if(!KKP.on||KKP.usai)return;KKP.usai=true;gelapkan(()=>{const o=KKP.o,t=KKP.pt,tr=KKP.turun;o.r.kk.rotation.x=0;poseLepas();adLepas();if(tr){adTurunSelesai();return}adW(o,t.x,0,t.rz+2,pl.position);pl.position.y=0;const f=KKP.jadi;KKP.jadi=null;f&&f()})};
function adTurunSelesai(){const o=KKP.o,t=KKP.pt,p=pl.position;adW(o,t.x,0,t.rz+3.2,_p1);if(hit(_p1.x,_p1.z))adW(o,t.x,0,t.rz+.9,_p1);if(hit(_p1.x,_p1.z))adW(o,t.x,0,t.rz+2,_p1);p.set(_p1.x,groundAt(_p1.x,_p1.z,.4),_p1.z);yaw=o.g.rotation.y;pitch=-.12;pl.rotation.y=yaw+Math.PI}
const adEv=(b,f)=>{if(!(KKP.ev&b)){KKP.ev|=b;f()}},adF=f=>{KKP.f=f;KKP.t=0;KKP.ev=0};
// satu langkah adegan di luar kokpit. KKP.pq = badan pilot dalam koordinat robot, dipakai kamera
function adeganTick(dt,t){const o=KKP.o,p=pl.position,K=RKS[KKP.id],T=KKP.t,P=KKP.pt,J=P.J,r=o.g.rotation.y,S=ADG.T,bk=o.r.kkBuka,gf=P.gf,ts=t/1000,A0=KKP.skA||1,uap=n=>{if(!GFX.r||Math.random()<.4)uapR(o,n)},jd=K.ic+' '+K.n;o.g.visible=true;vy=0;S.pasang(o,P);ADG.pl.visible=false;pl.scale.setScalar(A0);if(KKP.f==='masuk'||KKP.f==='bangkit'||KKP.f==='lutut')LUMI.visible=HLM.visible=false;
 // pilot di titik u pada sinar: tinggi badan mengikuti jalur, mengecil sedikit saat masuk pintu yang jauh lebih dalam
 const apung=(u,k)=>{const q=snTitik(J,u,_sn1),z=1-.5*halus(.8,1,u);pl.scale.setScalar(A0*z);const y=Math.max(gf,q.y-.95*z+Math.sin(ts*2.4)*.05*k);KKP.pq=[q.x,y+.95*z,q.z];adW(o,q.x,y,q.z,p);const m=ADG.pl;m.visible=k>.02;m.position.copy(p);m.position.y+=.95*z;m.material.color.setHex(snWarna(o));m.material.opacity=.3*k+.5*halus(.86,1,u);m.scale.setScalar(2.7+1.4*halus(.8,1,u))};
 const jalan=z=>{adW(o,P.x+1.2*z/4.6,0,P.rz+z,_p1);p.x=_p1.x;p.z=_p1.z;KKP.pq=[P.x,gf+.95,P.rz+z]};
 if(KKP.f==='dekat'){const u=Math.min(1,Math.max(0,(T-.15)/1.6)),v=u*u*(3-2*u),l=KKP.k0?1:halus(1.4,2.2,T);KKP.k=Math.max(KKP.k0,halus(.15,1.75,T));if(KKP.k0<1&&T>.2&&T<1.9&&Math.random()<dt*16)uap(.5);if(KKP.k0<1&&T>1.6)adEv(1,()=>debuR(o));if(T>1.1)adEv(2,()=>SFX2.swish());o.r.kk.rotation.x=bk*(KKP.k0?1:halus(1.3,2.1,T));if(T>1.3&&!KKP.k0)adEv(4,()=>{uapR(o,1);bunyi('semprot',{v:.4,r:.7})});
  jalan(4.6*(1-v));pl.rotation.y=r+Math.PI+(u<.95?.2*(1-u):0);pl.visible=true;S.atur(ts,.42*KKP.k0*(1-halus(1.4,2,T)),1,.8*halus(.3,1.3,T),l);teksK(jd,KKP.k0?'Robotmu sudah menunggu, Pilot':adKata(o));if(T>2.35){adF('sinar');window.__terbang=()=>true;ADG.sr=bunyi('sinar',{v:.85,acak:0})}}
 else if(KKP.f==='sinar'){// sinar turun, pilot terangkat pelan, lalu tersedot makin cepat
  const b=halus(0,.6,T),n=halus(.55,1.5,T),w=Math.min(1,Math.max(0,(T-1.25)/2.35)),u=.17*n+.83*Math.pow(w,1.75);pl.visible=u<.995;o.r.kk.rotation.x=bk;if(b>.9)adEv(1,()=>{for(let i=0;i<(GFX.r?6:18);i++){const a=i/18*6.283;adW(o,P.x,gf+.2,P.rz,_p1);ptk(_p1.x,_p1.y,_p1.z,{sel:'garis',c:0xffffff,c1:snWarna(o),v:[Math.cos(a)*6,.6,Math.sin(a)*6],t:.45,s:.36,s1:.06,d:2})}});
  apung(u,n);pl.rotation.y=r+Math.PI+6.283*halus(1.2,3.5,T);S.atur(ts,b*(1+.25*w),b,1,1+.5*w);snButir(o,J,dt,b*(34+40*w));snDebu(o,J,gf,dt,14*b);poseMelayang(n,ts);teksK(jd,T<1.2?'Sinar penarik aktif':'Santai saja, Pilot. Sinar membawamu ke kokpit');if(T>3.62){adF('masuk');SFX.magic()}}
 else if(KKP.f==='masuk'){const b=1-halus(.1,.7,T);pl.visible=false;adW(o,P.kx,P.y-1.15,P.kz,p);KKP.pq=[...J[3]];if(T<.1)adEv(4,()=>{adW(o,...J[3],_p1);for(let i=0;i<(GFX.r?8:22);i++){const a=Math.random()*6.283,q=Math.random()*2-1;ptk(_p1.x,_p1.y,_p1.z,{sel:'lembut',c:0xffffff,c1:snWarna(o),v:[Math.cos(a)*3,q*3,Math.sin(a)*3],t:.6,s:.34,s1:.05,d:2.5})}});
  S.atur(ts,b,1,b,1.6*(1-halus(.2,1.2,T)));o.r.kk.rotation.x=bk*(1-halus(.55,1.2,T));if(T>1.15)adEv(1,()=>{SFX2.thud();uapR(o,1);uapR(o,1)});adMata(o,halus(1.2,1.45,T)*(1.15-.35*halus(1.45,1.8,T)));teksK(jd,'Pintu kokpit menutup');if(T>1.3)adEv(2,()=>SFX.magic());if(T>1.95){S.g.visible=false;adMata(o,0);adF('nyala');KKP.sr=0}}
 else if(KKP.f==='bangkit'){S.g.visible=false;pl.visible=false;KOK.G.visible=false;KKP.k=1-halus(.35,2,T);o.r.kk.rotation.x=0;adMata(o,.8+.3*(1-halus(0,.5,T)));if(T>.25&&T<1.8&&Math.random()<dt*20)uap(.6);if(T>.3)adEv(1,()=>{debuR(o,16);SFX2.charge()});if(T>1.95)adEv(2,()=>debuR(o));teksK(jd,'Bangkit!');if(T>2.7)kokpitUsai()}
 else if(KKP.f==='lutut'){pl.visible=false;KKP.k=halus(.2,1.8,T);adMata(o,1-halus(1.5,2.1,T));if(T>.3&&T<1.9&&Math.random()<dt*16)uap(.5);if(T>1.65)adEv(1,()=>debuR(o));if(T>1.8)adEv(2,()=>{uapR(o,1);bunyi('semprot',{v:.4,r:.7})});o.r.kk.rotation.x=bk*halus(1.8,2.5,T);S.atur(ts,0,0,halus(1.9,2.6,T),halus(1.9,2.5,T));teksK(jd,adKata(o));adW(o,P.kx,P.y-1.15,P.kz,p);KKP.pq=[...J[3]];if(T>2.6){adF('pancar');ADG.sr=bunyi('sinar',{v:.7,r:1.08,acak:0})}}
 else if(KKP.f==='pancar'){const b=halus(0,.6,T),w=Math.min(1,Math.max(0,(T-.35)/2.6)),u=Math.pow(1-w,1.7),n=halus(0,.2,u);pl.visible=T>.35;o.r.kk.rotation.x=bk;apung(u,n);pl.rotation.y=r;S.atur(ts,b,b,1,1.3-.3*w,-1);snButir(o,J,dt,26*b,-1);snDebu(o,J,gf,dt,10*w);poseMelayang(n,ts);teksK('Turun dari kokpit','Sinar menurunkanmu pelan-pelan');if(T>3.05){adF('julur');window.__terbang=null}}
 else if(KKP.f==='julur'){const v=Math.min(1,T/1.3),e=1-halus(.2,1.2,T);pl.visible=true;o.r.kk.rotation.x=bk;S.atur(ts,.42+.58*e,1,.8+.2*e,1,-1);adW(o,P.x,0,P.rz+3.2*v,_p1);p.x=_p1.x;p.z=_p1.z;KKP.pq=[P.x,gf+.95,P.rz+3.2*v];pl.rotation.y=r+(v<.9?0:Math.PI);teksK(jd,'Robotmu menunggu di sini. Dekati lagi untuk naik');if(T>1.9){poseLepas();adLepas();adTurunSelesai();rsave()}}}
// kamera adegan: satu gerak halus dari jauh, naik bersama pilot, lalu mendekat ke pintu
function adeganKam(){const o=KKP.o,H=RKS[KKP.id].h,P=KKP.pt,T=KKP.t,f=KKP.f,L=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u),q=KKP.pq||[P.x,1,P.rz],A=[H*.52,1.5,P.rz+8.5],B_=[H*.42,2.1,P.rz+6.4],B2=[P.x*.4,P.y*.42,P.rz*.62],C=[q[0]*.5+6.6,q[1]+.7,q[2]*.55+P.rz*.45+5.2],D=[P.kx+4.2,P.J[3][1]+1.5,P.kz+6.6],E=[P.J[3][0],P.J[3][1]-.1,P.J[3][2]+.3],lq=[q[0]*.8,q[1]+.25+1.7*Math.max(0,1-q[1]/6),q[2]*.8];let c,l,fv=56;
 if(f==='dekat'){const u=halus(0,2.3,T);c=L(A,B_,u);l=L([0,H*.44,1],B2,u)}else if(f==='sinar'){const u=halus(.3,2.1,T);c=L(B_,C,u);l=L(B2,lq,u)}else if(f==='masuk'){const u=halus(0,1.2,T);c=L(C,D,u);l=L(lq,E,Math.min(1,u*1.4))}
 else if(f==='bangkit'){const u=halus(0,2.5,T);c=L([H*.5,1.2,P.rz+6],[H*.62,2.4,H*1.18],u);l=L([0,P.y*.62,1],[0,H*.52,0],u)}else if(f==='lutut'){const u=halus(0,2.4,T);c=L([H*.62,2.2,H*1.12],D,u*u);l=L([0,H*.52,0],E,u)}else if(f==='pancar'){const u=halus(0,1.4,T);c=L(D,C,u);l=L(E,lq,u)}
 else{const u=halus(0,1.8,T);c=L(C,[P.x,2.2,P.rz+10],u);l=L(lq,[P.x,P.y*.55,P.rz-3],u);fv=56+4*u}
 if(KKP.sm<0)c[0]=2*l[0]-c[0]>0?-c[0]:2*l[0]-c[0];adW(o,...c,cam.position);
 // dinding atau pohon di antara kamera dan sasaran: kamera maju ke depannya
 if(f==='julur')_p1.copy(pl.position).y+=1.4;else adW(o,...l,_p1);if(KKP.jh--<=0){KKP.jh=2;_p2.copy(cam.position).sub(_p1);const d=_p2.length();adRay.far=d+.8;adRay.set(_p1,_p2.normalize());const h=adRay.intersectObjects(KKP.G||[],false)[0];KKP.jt=h?Math.max(.3,(h.distance-.9)/d):1;if(KKP.jt<KKP.jr)KKP.jr=KKP.jt}KKP.jr+=(KKP.jt-KKP.jr)*.06;if(KKP.jr<.999)cam.position.sub(_p1).multiplyScalar(KKP.jr).add(_p1);cam.position.y=Math.max(cam.position.y,groundAt(cam.position.x,cam.position.z,1)+.7);cam.lookAt(adW(o,...l,_p2));return fv}
