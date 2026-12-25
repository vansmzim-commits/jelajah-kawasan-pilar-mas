/* =====================================================================
   GERAK DI TELUK SERIBU MENARA v2.93 — lintasan naga di wilayah Arga dan rasa menunggang naga. Dimuat sesudah berkas wilayah Arga
   (..._xb_wl_arga.js) dan hanya menimpa letak naganya; bentuk, cerita, dan warga tidak disentuh. Lekukan badan: rpg/e_model_ras_arga_gerak.js.
     agUdara    Sembrani liar: mengepak naik, meluncur, menukik menyusur laguna, lalu hinggap di Panggung Tiba dan terbang lagi
     agAir      Bahari: berenang berkeliling, menyelam, lalu melompat keluar dari air
     agTunggang Balap Gerbang Angin (Si Mega) dan Selancar Bahari (Nini Mutiara): naga miring ke arah belok, pemain duduk di pelana
                dan ikut goyangannya, kamera menyusul dengan lembut
   Menara batu diletakkan acak saat wilayah dibangun, jadi letaknya dicatat (AGN.menara) dan lintasan digeser menghindarinya.
   ===================================================================== */
const AGN={menara:[],udara:[],air:[],v:new THREE.Vector3(),w:new THREE.Vector3(),q:new THREE.Quaternion(),e:new THREE.Euler(0,0,0,'YXZ')};
{const f=agMenara;agMenara=function(K,x,z,s,j,...X){if(K.dunia&&(K.x||K.z)){const[a,b]=K.dunia(x,z);AGN.menara.push([a,b,j===9&&s===1.3?8.6:(5+2*Math.sin(j*1.3))*s,(26+18*Math.sin(j*2.7+1))*s])}return f(K,x,z,s,j,...X)}}
// pohon kelapa: menghalangi hanya di ketinggian rendah
{const f=agKelapa;agKelapa=function(K,x,z,s,j,...X){if(!X.length&&K.dunia&&(K.x||K.z)){const a=j*1.9,[X,Z]=K.dunia(x+Math.sin(a)*1.6*s,z+Math.cos(a)*1.6*s);AGN.menara.push([X,Z,-2.6,8*s-4])}return f(K,x,z,s,j,...X)}}
// lintasan halus lewat titik-titik [u,w,y,laju], dipecah tiap 1/5 detik, digeser dari menara, lalu dihaluskan lagi. tetap(i) = jangan digeser
function agLintas(H,T,{tutup=false,sela=7.5,air=false,diam=0}={}){const n=T.length,m=tutup?n:n-1,D=[],P=i=>T[tutup?(i%n+n)%n:Math.max(0,Math.min(n-1,i))],L=[];let N=0;
 for(let i=0;i<m;i++){const a=P(i),b=P(i+1),l=Math.hypot(b[0]-a[0],b[1]-a[1],(b[2]-a[2])*1.2);L.push(b[4]||2*l/((a[3]||.01)+(b[3]||.01)))}
 const V=i=>{const a=P(i-1),b=P(i),c=P(i+1);if(!b[3])return[0,0,0];const x=c[0]-a[0],z=c[1]-a[1],y=c[2]-a[2],l=Math.hypot(x,y,z)||1;return[x/l*b[3],z/l*b[3],y/l*b[3]]};
 for(let i=0;i<m;i++){const a=P(i),b=P(i+1),t=L[i],k=Math.max(1,Math.round(t*5)),va=V(i),vb=V(i+1);for(let j=0;j<k;j++){const u=j/k,u2=u*u,u3=u2*u,h=[2*u3-3*u2+1,u3-2*u2+u,-2*u3+3*u2,u3-u2];D.push([0,1,2].map(c=>h[0]*a[c]+h[1]*t*va[c]+h[2]*b[c]+h[3]*t*vb[c]))}}
 if(!tutup)D.push(P(n-1).slice(0,3));N=D.length;const G=D.map(()=>[0,0]),M=AGN.menara.map(([x,z,r,h])=>[x-H.c[0],z-H.c[1],r,h]);
 for(let s=0;s<60;s++){D.forEach((d,i)=>{for(const[x,z,r,h]of M){if(!air&&d[2]>h+5)continue;const X=d[0]+G[i][0]-x,Z=d[1]+G[i][1]-z,l=Math.hypot(X,Z)||.1,R_=r+sela;if(l<R_){G[i][0]+=X/l*(R_-l)*.6;G[i][1]+=Z/l*(R_-l)*.6}}});
  const S=G.map(g=>[...g]);for(let i=0;i<N;i++){const a=tutup?(i+N-1)%N:Math.max(0,i-1),b=tutup?(i+1)%N:Math.min(N-1,i+1),w=tutup?1:Math.min(1,i/8,(N-1-i)/(diam||8));for(let c=0;c<2;c++)G[i][c]=(S[i][c]*.4+(S[a][c]+S[b][c])*.3)*w}}
 const A=new Float32Array(N*3);D.forEach((d,i)=>{A[i*3]=H.c[0]+d[0]+G[i][0];A[i*3+1]=d[2];A[i*3+2]=H.c[1]+d[1]+G[i][1]});return{A,N,tutup,T:(tutup?N:N-1)/5}}
// letak pada detik t (Catmull-Rom di antara dua contoh)
function agTitik(L,t,o){const f=t*5,i=Math.floor(f),u=f-i,g=k=>(L.tutup?((i+k)%L.N+L.N)%L.N:Math.max(0,Math.min(L.N-1,i+k)))*3,a=g(-1),b=g(0),c=g(1),d=g(2),A=L.A,q=k=>.5*(2*A[b+k]+(A[c+k]-A[a+k])*u+(2*A[a+k]-5*A[b+k]+4*A[c+k]-A[d+k])*u*u+(3*A[b+k]-A[a+k]-3*A[c+k]+A[d+k])*u*u*u);return o.set(q(0),q(1),q(2))}
// hadap dan miring dari arah gerak
function agHadap(o,g,dt,v1,mir=.62){const X=g.position.x-o.p[0],Y=g.position.y-o.p[1],Z=g.position.z-o.p[2],l=Math.hypot(X,Z);o.p=[g.position.x,g.position.y,g.position.z];if(dt<=0)return;const v=l/dt;if(v>v1){let q=Math.atan2(X,Z)-o.h;q=Math.atan2(Math.sin(q),Math.cos(q));const s=q*(1-Math.exp(-dt*7));o.h+=s;argKe(o,'r',argJ(-s/dt*v*.1*mir,-.95,.95),2.6,dt)}else argKe(o,'r',0,4,dt);g.rotation.order='YXZ';g.rotation.y=o.h;g.rotation.z=o.r;o.v=v}

/* ---------- Sembrani liar ---------- */
// u, w, tinggi, laju m/s. Titik pertama kedua lintasan sama, jadi bisa berganti tanpa sentakan
const AGU={putar:[[60,135,30,15],[54,72,33,14],[50,2,31,15],[66,-62,34,14],[70,-122,37,13],[70,-172,42,13],[18,-212,45,14],[-58,-188,45,15],[-112,-134,43,15],[-126,-62,38,16],[-98,-6,24,20],[-68,30,4.6,22],[-46,66,5.4,20],[-38,108,20,15],[-28,156,33,12],[4,204,33,13],[46,192,31,14]],
 hinggap:[[60,135,30,15],[52,98,29,15],[24,84,25,15],[5,108,20,14],[1,134,15.5,11],[2,155,11.4,6.2],[2,165.4,5.4,4],[2,170,.5,0,2.3]],lepas:[[2,170,.5,0],[2,180,4.4,7.5,2],[4,204,13,12],[34,226,23,13],[62,196,30,14],[60,135,30,15]]};
function agUdara(H,G){const L={};for(const k in AGU)L[k]=agLintas(H,AGU[k],{tutup:k==='putar',diam:k==='hinggap'?22:0});const o={G,L,k:'hinggap',t:1.5,p:[0,0,0],h:Math.PI,r:0,n:0};agTitik(L.hinggap,o.t,G.position);o.p=G.position.toArray();const dunia=rmB(H,2,170);
 AGN.udara.push(o);H.agSembrani=o;return(dt,t)=>{const u=G.userData,L=o.L[o.k];o.t+=dt;
  if(o.k==='diam'){u.sikap='hinggap';G.position.set(dunia[0],.5,dunia[1]);argKe(o,'r',0,4,dt);G.rotation.z=o.r;if(o.t>o.lama&&!AGM.on){o.k='lepas';o.t=0;SFX.pet&&0}G.userData.gerak(t,0);return}
  if(o.t>=L.T){const s=o.t-L.T;if(o.k==='hinggap'){o.k='diam';o.t=0;o.lama=15+Math.random()*9;const e=G.position;e.set(dunia[0],.5,dunia[1]);G.rotation.set(0,o.h,o.r,'YXZ');G.userData.gerak(t,0);if(Math.hypot(pl.position.x-e.x,pl.position.z-e.z)<70)burst(e.x,.7,e.z,10,0xe8dcb8,3);return}
   // panggung sedang dipakai pemain: berputar sekali lagi, tidak mendarat
   if(o.k==='putar'||o.k==='lepas'){const kosong=Math.hypot(pl.position.x-dunia[0],pl.position.z-dunia[1])>7;o.k=o.k==='lepas'||!kosong||(o.n++%2)?'putar':'hinggap'}o.t=s}
  const M=o.L[o.k];agTitik(M,o.t,G.position);u.sikap=o.k==='hinggap'&&o.t>M.T-5||o.k==='lepas'&&o.t<.9?'mendarat':'';agHadap(o,G,dt,1.4);
  // ujung sayap menyentuh air saat menyusur laguna
  if(G.position.y<6.4&&o.k==='putar'&&(o.s=(o.s||0)-dt)<0){o.s=.16;if(G.position.distanceTo(cam.position)<150)burst(G.position.x+(Math.random()-.5)*7,-.3,G.position.z+(Math.random()-.5)*7,3,0xe8ffff,2.2)}
  u.gerak(t,1)}}

/* ---------- Bahari di laguna ---------- */
// cipratan air: cincin buih yang melebar dan butir air yang terlempar. Satu kumpulan dipakai berulang, tersembunyi saat diam
const agBuihT=()=>gget('agbuih',()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),r=wlAcak(77);for(let i=0;i<900;i++){const a=r()*6.283,k=r(),d=116-(k*k)*62*(.55+.45*Math.sin(a*5+1.3)*Math.sin(a*3)),s=1.2+r()*r()*6.5,g=(.10+.32*r())*(1-k*.55);x.fillStyle=`rgba(255,255,255,${g})`;x.beginPath();x.arc(128+Math.sin(a)*d,128+Math.cos(a)*d,s,0,7);x.fill()}return new THREE.CanvasTexture(c)});
function agByur(H){const G=new THREE.Group(),n=argHemat()?9:30,cincin=new THREE.Mesh(gget('agbyr',()=>new THREE.PlaneGeometry(2.2,2.2).rotateX(-Math.PI/2)),new THREE.MeshBasicMaterial({map:agBuihT(),color:0xffffff,transparent:true,opacity:0,depthWrite:false})),B_=[];cincin.position.y=.12;G.add(cincin);
 const m=new THREE.SpriteMaterial({map:agKabutT(),color:0xffffff,transparent:true,opacity:0,depthWrite:false});for(let i=0;i<n;i++){const s=new THREE.Sprite(m);G.add(s);B_.push({s,v:new THREE.Vector3()})}G.visible=false;rkG(H,G);let t=9,k=1;
 return{mulai(p,q){G.position.set(p.x,-.5,p.z);G.visible=true;t=0;k=q;B_.forEach((b,i)=>{const a=i/n*6.283+Math.random()*.5,v=(1.4+Math.random()*2.4)*q;b.s.position.set(Math.sin(a)*.8,.2,Math.cos(a)*.8);b.v.set(Math.sin(a)*v,(3.6+Math.random()*4)*q,Math.cos(a)*v);b.z=.22+Math.random()*.6})},
  tick(dt){if(!G.visible)return;t+=dt;if(t>1.7){G.visible=false;return}const u=t/1.7;cincin.scale.setScalar((1.4+6.5*(1-(1-u)*(1-u)))*k);cincin.material.opacity=.7*(1-u)*(1-u);m.opacity=.85*(1-argS(.35,.95,u));for(const b of B_){b.v.y-=9.5*dt;b.s.position.addScaledVector(b.v,dt);b.s.scale.setScalar(b.z*k*(.7+1.6*u));b.s.visible=b.s.position.y>-.2}}}}
function agAir(H,G,u,w,a,b,ar,s0){const T=[];for(let i=0;i<14;i++){const f=i/14*Math.PI*2*ar;T.push([u+Math.sin(f)*a*(1+.12*Math.sin(f*3)),w+Math.cos(f)*b*(1+.12*Math.cos(f*2)),0,4])}const L=agLintas(H,T,{tutup:true,sela:6,air:true}),o={G,L,t:s0,p:[0,0,0],h:0,r:0,e:5+s0%7,y:-.35,vy:0,m:'renang',l:1};
 agTitik(L,o.t,G.position);o.p=G.position.toArray();{const q=agTitik(L,o.t+.3,AGN.v);o.h=Math.atan2(q.x-G.position.x,q.z-G.position.z)}AGN.air.push(o);const C=[agByur(H),agByur(H)];let ci=0;const byur=q=>{if(G.position.distanceTo(cam.position)<170)C[ci++%2].mulai(G.position,q)};
 return(dt,t)=>{C.forEach(c=>c.tick(dt));o.e-=dt;const T_=t/1000;let lj=1,by=0;/* letak di G.position baru benar sesudah agTitik */
  if(o.m==='renang'){argKe(o,'y',-.42+.16*Math.sin(T_*.8+s0),2.5,dt);if(o.e<0&&!AGM.on){o.m='selam';o.e=2.3}}
  else if(o.m==='selam'){argKe(o,'y',-2.7,2.1,dt);lj=1.5;if(o.e<0){o.m='naik';o.vy=8.6}}
  else{lj=1.9;const y0=o.y;o.y+=o.vy*dt;if(o.y>-.6)o.vy-=8.8*dt;if(y0<-.4&&o.y>=-.4)by=.85;if(o.vy<0&&y0>-.5&&o.y<=-.5)by=1.25;if(o.vy<0&&o.y<-1.3){o.m='renang';o.e=11+Math.random()*12}}
  argKe(o,'l',lj,2.5,dt);o.t=(o.t+dt*o.l)%L.T;agTitik(L,o.t,G.position);G.position.y=o.y;if(by)byur(by);G.userData.lompat=o.y>-.1&&o.m==='naik'?1:0;agHadap(o,G,dt,.4,.5);G.userData.gerak(t,0)}}

/* ---------- pasang ke wilayah: naga dikenali dari urutan pembuatannya ---------- */
{const f=agBangun2;agBangun2=function(H,X){const S=[],B_=[],a=argSembrani,b=argBahari;let kembar=null;
 // Sembrani terbang memakai badan rinci saat dekat dan badan ringan (lite) saat jauh; di mode hemat selalu ringan
 argSembrani=function(v,o){let g=a(v,o);if(o&&o.lite&&!argHemat()){kembar=g;g=a(v)}S.push(g);return g};argBahari=function(v,...q){const g=b(v,...q);B_.push(g);return g};try{f(H,X)}finally{argSembrani=a;argBahari=b}
 const terbang=S[S.length-1],sw=B_.slice(1),kerja=[];if(S.length>3){const k=agUdara(H,terbang),W=kembar&&agKembar(terbang,kembar);kerja.push((dt,t)=>{k(dt,t);W&&W()})}if(sw[0])kerja.push(agAir(H,sw[0],55,132,27,25,1,3));if(sw[1])kerja.push(agAir(H,sw[1],-72,12,34,29,-1,19));
 // Sembrani di Sarang Pawana: geser kalau tempatnya kena menara
 {const g=S[2];if(g&&S.length>3){const m=AGN.menara.find(([x,z,r])=>r>0&&Math.hypot(x-g.position.x,z-g.position.z)<r+2.5);if(m){[g.position.x,g.position.z]=rmB(H,...AGS_);g.rotation.y=AGS_[2]}}}
 H.gerak.push((dt,t)=>{for(const k of kerja)k(dt,t)});
 // lomba di berkas misi memakai rasa menunggang yang sama
 ['am_balap','am_selam','am_siput'].forEach(k=>H.main[k]&&agTunggang(H.main[k]))}}
function agKembar(G,L){const A=[],B_=[];G.traverse(o=>o.isMesh&&o.userData.lentur&&A.push(o));L.traverse(o=>o.isMesh&&o.userData.lentur&&B_.push(o));if(A.length!==B_.length)return null;const P=A.map((m,i)=>[m,m.geometry,B_[i].geometry]),o=G.userData.otak;let j=0;return()=>{const k=o.d>(j?70:85)?1:0;if(k!==j){j=k;P.forEach(([m,a,b])=>{m.geometry=k?b:a})}}}
const AGS_=[92,92,2.6];

/* ---------- menunggang naga ---------- */
// pemain duduk mengangkang di pelana, memegang tali kendali. mb = condong badan ke depan
function agDuduk(mb,rl){const{AD,bd}=DIRI,h=-.8;if(AD&&AD.m.visible){AD.m.position.y=h;pl.updateMatrixWorld(true);const r=AGN.v.setFromMatrixColumn(pl.matrixWorld,0).normalize().clone(),f=AGN.w.setFromMatrixColumn(pl.matrixWorld,2).normalize().clone();
  for(const[k,s]of[['l',1],['r',-1]]){const p=tulang(AD,'thigh_'+k),c=tulang(AD,'calf_'+k);for(const q of[p,c,tulang(AD,'upperarm_'+k),tulang(AD,'lowerarm_'+k)])if(q&&TLG.has(q))q.quaternion.copy(TLG.get(q));if(p)p.updateMatrixWorld(true);boneRot(p,r,-1.02);boneRot(p,f,s*.68);boneRot(c,r,1.12);boneRot(c,f,-s*.34);boneRot(tulang(AD,'upperarm_'+k),r,-.62-mb*.5);boneRot(tulang(AD,'lowerarm_'+k),r,-.62)}boneRot(tulang(AD,'spine_01'),r,.1+mb);boneRot(tulang(AD,'head'),r,-mb*.7);boneRot(tulang(AD,'head'),f,-rl*.4)}
 else{bd.position.y=h+.2;const L=bd.userData.limbs||[];if(L[0]&&L[1])L[0].rotation.x=L[1].rotation.x=-1.3;if(L[2]&&L[3])L[2].rotation.x=L[3].rotation.x=-1}}
const agBerdiri=()=>{const{AD,bd}=DIRI;if(AD)AD.m.position.y=0;bd.position.y=0;(bd.userData.limbs||[]).forEach(l=>l.rotation.x=0)};
// taruh pemain di titik pelana naga G (d = titik di badan naga sebelum dikecilkan)
function agPelana(G,d,mb){G.updateWorldMatrix(true,true);const b=G.children[0];pl.position.copy(b.localToWorld(AGN.v.set(...d)));b.getWorldQuaternion(AGN.q);AGN.e.setFromQuaternion(AGN.q,'YXZ');pl.rotation.order='YXZ';pl.rotation.set(AGN.e.x*.6,AGN.e.y,AGN.e.z*.85);agDuduk(mb,pl.rotation.z)}
const agPegas=(o,k,x,w,z,dt)=>{const v=k+'v';o[v]=(o[v]||0)+((x-o[k])*w*w-(o[v]||0)*2*z*w)*dt;o[k]+=o[v]*dt};
const agSudut=q=>Math.atan2(Math.sin(q),Math.cos(q));
// pasang rasa menunggang pada kegiatan terbang (rkTerbang) atau lomba (amLomba): S.q naga pemain, S.k yang dikejar, S.L lawan
function agTunggang(M){const tk=M.tick,km=M.kamera,tp=M.tutup,ml=M.mulai,p=new THREE.Vector3(),a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();let g=null;
 const jl=o=>q=>o.jalur(q+(AGM.d.a||0)),lj=(o,d)=>d.T===undefined?d.t<0?0:(o.laju||23)+d.b:(o.laju||22)+((o.T||48)-d.T)*.12;
 // dorongan menjauh dari menara di titik lintasan itu: + ke kanan, 0 = aman
 const elak=(H,o,s,x,y,sela)=>{rkJalur(H,jl(o),s,x,y,c);let u=0;for(const[X,Z,r,h]of AGN.menara){if(r<0||c.y>h+3)continue;const A=c.x-X,B_=c.z-Z,l=Math.hypot(A,B_),R_=r+sela;if(l>=R_)continue;const e=A*_vnb.x+B_*_vnb.z;u+=(Math.abs(e)<.6?(x>0?-1:1):Math.sign(e))*(1.05-l/R_)}return u};
 // hadap dan miring yang mulus dari arah terbangnya sendiri, untuk Kilap dan lawan lomba
 const ikut=(o,G,dt,h)=>{const e=G.position;if(o.p){a.subVectors(e,o.p);const l=a.length();if(l>.001&&l<20){const q=Math.atan2(a.x,a.z);if(o.h===undefined)o.h=q;const s=agSudut(q-o.h)*(1-Math.exp(-dt*7));o.h+=s;argKe(o,'r',argJ(-s/dt*.8,-.8,.8),3,dt)}}o.p=(o.p||new THREE.Vector3()).copy(e);G.rotation.order='YXZ';G.rotation.set(0,o.h===undefined?h:o.h,o.r)};
 M.mulai=function(H,...x){ml.call(M,H,...x);g={r:0,x:0,yo:0,bl:0,cx:0,cy:0,f:60,h:null,ko:0,tk:0,K:{r:0},L:{}}};
 M.tick=function(H,dt,t){tk.call(M,H,dt,t);const{S,o}=window.__rk||{},d=AGM.d;if(!g||!S||!S.q||!d||dt<=0)return;const v=Math.max(6,lj(o,d)),J=jl(o),n=S.q.userData.otak?S.q:S.q.children.find(e=>e.userData.otak);if(!n)return;
  rkJalur(H,J,d.s,d.x,d.y,p);const h=Math.atan2(_vna.x,_vna.z),ln=Math.asin(argJ(_vna.y,-1,1)),bl=g.h===null?0:agSudut(h-g.h)/dt;g.h=h;
  // belok ke kanan: sayap kanan turun, hidung ikut menengok ke arah belok
  argKe(g,'bl',argJ(bl,-1.5,1.5),4,dt);agPegas(g,'r',argJ(d.vx*.052-g.bl*.75,-.85,.85),5.4,.72,dt);argKe(g,'x',argJ(-(ln*.8+Math.atan2(d.vy,v)*.95),-.62,.72),5,dt);argKe(g,'yo',-Math.atan2(d.vx,v)*.62,5,dt);
  S.q.rotation.order='YXZ';S.q.position.copy(p);S.q.rotation.set(g.x,h+g.yo,g.r);agPelana(n,n.userData.otak.jenis==='bahari'?[0,1.36,1.55]:[0,2.52,.5],argJ(.12+g.x*.35,0,.4));
  // menara batu: naga melihat ke depan dan mengelak halus, cincin dan yang dikejar juga digeser supaya tidak di dalam batu
  {let u=0;for(const F of[0,12,24,36])u+=elak(H,o,d.s+F,d.x,d.y,5)*(1-F/55);d.vx+=argJ(u,-1.2,1.2)*95*dt;
   for(const q of S.n||S.C||[]){if(!q.on)q.ck=0;else if(!q.ck){q.ck=1;let u=0;for(let i=0;i<14;i++){const e=elak(H,o,q.s,q.x,q.y,2.5);if(!e)break;u=1;q.x+=Math.sign(e)*1.3}if(u)rkJalur(H,J,q.s,q.x,q.y,q.g.position)}}}
  if(S.k){rkJalur(H,J,d.s+36,0,0,a);b.copy(_vnb);const kx=a.subVectors(S.k.position,a).dot(b);let e=0;for(const F of[0,12,24])e+=elak(H,o,d.s+36+F,kx+g.ko,S.k.position.y-J(d.s+36)[1],4);argKe(g,'ko',argJ(g.ko*.6+e*9,-12,12),3,dt);S.k.position.addScaledVector(b,g.ko);ikut(g.K,S.k,dt,h)}
  if(S.L)S.L.forEach((l,i)=>{if(l.g)ikut(g.L[i]||(g.L[i]={r:0}),l.g,dt,l.g.rotation.y)})};
 M.kamera=function(H,dt,t){km.call(M,H,dt,t);const{S,o}=window.__rk||{},d=AGM.d;if(!g||!d||!S||!S.q)return;const h_=Math.min(dt,.05),k=o.kam||[11,3.6],J=jl(o),maju=argS(0,o.T||20,o.T?o.T-d.T:(d.b||0)*1.6);argKe(g,'cx',d.x*.94,5.2,h_);argKe(g,'cy',d.y*.94,5.2,h_);argKe(g,'tk',argS(.05,.5,g.x),2.2,h_);
  // menukik: kamera sedikit tertinggal dan pandangan melebar; menanjak: mendekat
  rkJalur(H,J,d.s,g.cx,g.cy,p);cam.position.copy(p).addScaledVector(_vna,-(k[0]-1.2+2.6*g.tk));cam.position.y+=k[1]-.5+1.3*g.tk;for(const[x,z,r,h2]of AGN.menara){if(r<0||cam.position.y>h2+2)continue;const X=cam.position.x-x,Z=cam.position.z-z,l=Math.hypot(X,Z)||1,R_=r*1.1+2.2;if(l<R_){cam.position.x+=X/l*(R_-l);cam.position.z+=Z/l*(R_-l)}}
  rkJalur(H,J,d.s+17,g.cx*.4+d.x*.6,g.cy*.4+d.y*.6,a);cam.lookAt(a);cam.rotateZ(-g.r*.24);
  argKe(g,'f',60+9*g.tk+5*maju-3*argS(.1,.5,-g.x),2.4,h_);if(Math.abs(cam.fov-g.f)>.05){cam.fov=g.f;cam.updateProjectionMatrix()}};
 M.tutup=function(H){tp.call(M,H);agBerdiri();pl.rotation.set(0,pl.rotation.y,0);cam.fov=60;cam.updateProjectionMatrix()}}
agTunggang(AGM_.balap);
{const M=AGM_.selancar,tk=M.tick,km=M.kamera,tp=M.tutup,ml=M.mulai;let g=null;
 M.mulai=function(H,...x){ml.call(M,H,...x);g={r:0,x:0,yo:0,cx:0,cy:null,ly:null,u:0,b:0,f:60};if(H.bhr)H.bhr.rotation.y=0/* menghadap arah selancar */;pl.rotation.order='YXZ'};
 M.tick=function(H,dt,t){tk.call(M,H,dt,t);const{S,o}=window.__rk,d=AGM.d;if(!g||!d||!H.bhr||dt<=0)return;const n=H.bhr,u=n.userData,ud=d.ud>.12;u.laju=d.v*.46;u.lompat=ud?1:0;
  agPegas(g,'r',argJ(d.vx*.026+(d.ol>0?.2*Math.sin(t/60):0),-.6,.6),6.5,.6,dt);argKe(g,'x',ud?argJ(-d.vy*.055,-.6,.6):-argJ(S.k.rotation.x,-.6,.6),ud?5:9,dt);argKe(g,'yo',-d.vx*.018,5,dt);
  S.k.rotation.set(g.x,Math.PI+g.yo,g.r);if(ud)g.u=d.ud;else if(g.u){if(g.u>.3){const p=S.G.position;burst(p.x+d.x,p.y+d.y+.3,p.z-.6,18,0xe8ffff,5)}g.u=0}
  // percikan kecil di ujung sirip saat berbelok tajam
  if(!ud&&Math.abs(d.vx)>9&&(g.b-=dt)<0){g.b=.12;const p=S.G.position,s=Math.sign(d.vx);burst(p.x+d.x+s*1.3,p.y+d.y+.25,p.z+.2,3,0xe8ffff,2.4)}
  agPelana(n,[0,1.36,1.55],.16+.012*Math.abs(d.vx))};
 M.kamera=function(H,dt,t){km.call(M,H,dt,t);const{S}=window.__rk,d=AGM.d;if(!g||!d)return;const h=Math.min(dt,.05),G=S.G.position,y=cam.position.y-G.y;if(g.cy===null){g.cy=y;g.ly=d.y}argKe(g,'cx',d.x*.82,4.2,h);argKe(g,'cy',y,y>g.cy?7:3,h);argKe(g,'ly',d.y,5,h);
  cam.position.set(G.x+g.cx,G.y+Math.max(g.cy-.9,d.y*.5+2.2),G.z+8.6);cam.lookAt(G.x+g.cx*.7+d.x*.3+d.vx*.12,G.y+g.ly+1.5,G.z-13);cam.rotateZ(-g.r*.2);argKe(g,'f',58+argJ((d.v-18)*.55,0,8)+(d.ud>.2?3:0),2,h);if(Math.abs(cam.fov-g.f)>.05){cam.fov=g.f;cam.updateProjectionMatrix()}};
 M.tutup=function(H){tp.call(M,H);agBerdiri();pl.rotation.order='XYZ';pl.rotation.set(0,pl.rotation.y,0);cam.fov=60;cam.updateProjectionMatrix()}}
// Padamkan Kabut Jelaga: naga penjaga berputar di langit arena, bukan bergeser menyamping
{const M=AGM_.jelaga,tk=M.tick;let o=null;M.tick=function(H,dt,t){tk.call(M,H,dt,t);const L=H.agNg;if(!L)return;const u=t/1000;if(!o||o.g!==L[0])o={g:L[0],p:L[0].position.toArray(),h:0,r:0};L[0].position.set(-3+11*Math.sin(u*.42),9.5+1.6*Math.sin(u*.9),-15+5*Math.cos(u*.42));L[0].userData.laju=8;agHadap(o,L[0],dt,.3,1.6);L[1].userData.laju=2}}
Object.assign(window.__wl,{AGN});
