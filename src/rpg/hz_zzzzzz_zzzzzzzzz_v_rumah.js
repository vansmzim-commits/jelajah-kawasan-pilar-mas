/* =====================================================================
   RUMAH PLANET v2.71 — kerangka bersama untuk rumah tiap bangsa (Mars dan seterusnya).
   Satu rumah didaftarkan dengan rmDaftar({...}):
     id, nm, ket, ic      nama, keterangan, ikon          planet : id planet di Jelajah Galaksi (tombol mendarat)
     c:[x,z], x0,x1,z0,z1 pusat dan batas wilayah          darat(u,w): boleh diinjak? (koordinat setempat)
     tiba:[u,w,yaw]       tempat mendarat                  tp:[u,w]   : Batu Teleport
     bangun(H)            membuat bentuknya, sekali saja    langit(H,dt,t,p): cahaya, kabut, langit
     orang:[{k,id,v,n,r,at,ry,s,jalan,talk}]               warga; id = bangsa di e_model_ras.js
     langkah:[{n,di|at}]  langkah cerita                    main:{id:{mulai,tick,kamera,tutup,ketuk,...}} kegiatan
     lagu:{nada,skala,dasar,L,bisu(H)}, tamat, zona, peta(H,X,Y,S), pergi:[...]
   Simpanan: RS.rs.p[id] = {v: pernah tiba, a: langkah cerita}; RS.rs.n daftar nada; RS.rs.sk skor.
   Tambahkan rumah baru di berkas ..._w_<planet>.js.
   ===================================================================== */
const RMK={L:[],kini:null},rmDi=p=>{if(!(p.z<-1000&&p.x>3000&&p.x<4000)||window.__diKapal&&p===pl.position)return null;return RMK.L.find(H=>p.x>H.x0&&p.x<H.x1&&p.z>H.z0&&p.z<H.z1)||null};
if(!RS.rs.p||typeof RS.rs.p!=='object')RS.rs.p={};
const rmS=H=>RS.rs.p[H.id]||(RS.rs.p[H.id]={v:0,a:0}),rmB=(H,u,w)=>[H.c[0]+u,H.c[1]+w],rmKini=H=>H.langkah[rmS(H).a]||null;
function rmMaju(H,k){const s=rmS(H);if(s.a!==k)return false;s.a=k+1;rsave(true);hudR();const q=rmKini(H);if(q)rtoast(H.ic+' '+q.n,'Ikuti panah emas');ARAH.T=0;achCheck();return true}
{const f=langitDarat;langitDarat=(x,z)=>{const H=x>3000&&x<4000&&rmDi({x,z});return H?H.darat(x-H.c[0],z-H.c[1]):f(x,z)}}
function rmDaftar(H){RMK.L.push(H);H.G=new THREE.Group();H.G.visible=false;H.G.userData.nc=true;scene.add(H.G);H.siap=false;H.area=[];H.gerak=[];H.glow=[];H.org=[];H.awal&&H.awal(H);TP.push({id:H.id,n:H.nm+', '+H.ket,ic:H.ic,at:rmB(H,...H.tp)});buatTP(TP.slice(-1));H.zona.forEach(([n,s,u,w,r])=>ZONES.push([n,s,...P2(...rmB(H,u,w)),r/S]));
 H.orang.forEach(o=>{const[x,z]=rmB(H,...o.at),q=Object.assign({x,z,r_:o.ry||0,ry:o.ry||0,ph:Math.random()*9e3,g:null,jl:0,i:0},o);if(!o.jalan)circ.push([x,z,.5]);q.b={name:o.n,verb:'Bicara dengan ',btn:'BICARA',x,z,r:3.2+(o.s>1.1?.8:0),ada:()=>RMK.kini===H&&!AGM.on,talk:()=>{q.bc=5;o.talk(H,o)}};BNO.push(q.b);H.org.push(q);H.org[o.k]=q});return H}
function rmBangun(H){if(H.siap)return;H.siap=true;H.bangun(H);if(H.glow.length)rmCahaya(H)}
// semua cahaya kecil dalam satu gambar: [x,y,z,warna,ukuran]
function rmCahaya(H){const P=[],C=[],Z=[],cc=new THREE.Color();H.glow.forEach(([x,y,z,c,s])=>{P.push(x,y,z);cc.setHex(c);C.push(cc.r,cc.g,cc.b);Z.push(s)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('s',new THREE.Float32BufferAttribute(Z,1));const U=H.Ug={h:{value:600},w:{value:1},t:{value:0},g:{value:1e4}/* x dunia: cahaya di timur garis ini padam */};
 const m=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:U,vertexShader:'attribute vec3 color;attribute float s;uniform float h,t,g;varying vec3 k;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(200.,s*h/max(1.,-p.z));k=color*(.84+.16*sin(t*2.+position.x*3.1+position.z*1.7))*(smoothstep(300.,60.,-p.z)*.85+.15)*step(position.x,g);}',fragmentShader:'varying vec3 k;uniform float w;void main(){float r=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-r),2.2)+.6*smoothstep(.2,.08,r);gl_FragColor=vec4(k*a*w,a);}'}));m.frustumCulled=false;m.userData.nc=true;m.renderOrder=3;H.G.add(m);H.gerak.push((dt,t)=>{U.h.value=innerHeight*R.getPixelRatio()*.9;U.t.value=t/1000%1000})}
const rmPasang=(H,K,u,w,d,by=true)=>{const g=K.jadi(by);H.G.add(g);g.traverse(o=>{o.userData.nc=true});H.area.push({g,x:H.c[0]+u,z:H.c[1]+w,d});return g};

/* ---------- warga ---------- */
function rmOrang(H,dt,t,p){const jh=GFX.r||HEMAT?42:GFX.g?90:66;let bg=null,db=1e9,rc=null,dr=1e9;for(const q of H.org){if(q.bc>0)q.bc-=dt;const d=Math.hypot(q.x-p.x,q.z-p.z),v=d<jh&&!q.sembunyi;if(!q.g){if(v&&d<db){db=d;bg=q}continue}q.g.visible=v;if(!v)continue;const u=q.g.userData;if(u.isi){if(d<db){db=d;bg=q}continue}
  if(u.body&&!GFX.r){const mau=d<(u.dekat?15:10);if(u.dekat!==mau&&d<dr){dr=d;rc=[q.g,mau,true]}}
  let ar=q.ry,j=0;if(q.jalan&&!AGM.on){const[a,b]=rmB(H,...q.jalan[q.i]),X=a-q.x,Z=b-q.z,l=Math.hypot(X,Z);if(l<.5)q.i=(q.i+1)%q.jalan.length;q.jl+=((d<3||q.bc>0?0:1)-q.jl)*Math.min(1,dt*6);if(l>.1){const s=Math.min(l,dt*1.5*q.jl);q.x+=X/l*s;q.z+=Z/l*s;ar=Math.atan2(X,Z)}j=q.jl;q.b.x=q.x;q.b.z=q.z}
  if(d<6||q.bc>0)ar=Math.atan2(p.x-q.x,p.z-q.z);if(q.hadap!==undefined)ar=q.hadap;const da=Math.atan2(Math.sin(ar-q.r_),Math.cos(ar-q.r_));q.r_+=da*Math.min(1,dt*5);q.g.position.set(q.x,q.tari?Math.abs(Math.sin(t/190+q.ph))*.25:0,q.z);q.g.rotation.y=q.r_+(q.tari?Math.sin(t/240+q.ph)*.4:0);u.gerak&&u.gerak(t+q.ph,j,q.bc>0||q.tari?1:0);if(q.lb)q.lb.visible=d<26&&!AGM.on}
 if(bg){const q=bg;if(!q.g){q.g=rasBuat(q.id,{v:q.v||0,tunda:true});const s=q.s||1;q.g.scale.setScalar(s);q.g.position.set(q.x,0,q.z);H.G.add(q.g);q.lb=label(q.n,q.r,2.6);q.lb.position.y=(q.g.userData.h||2.4)+.55/s;q.lb.scale.multiplyScalar(1/s);q.lb.userData.nc=true;q.g.add(q.lb)}if(q.g.userData.isi){monIsi(q.g,false,true);q.g.traverse(o=>o.userData.nc=true)}}else if(rc)monIsi(...rc)}

/* ---------- musik: tiap rumah punya lagu dan tangga nadanya sendiri ---------- */
const RMM={w:0,i:0};
function rmMusik(H){const G=H.lagu;if(!AC||AC.state!=='running'||!G)return;const n=AC.currentTime,N=G.nada.length;if(RMM.w<n-.5)RMM.w=n+.2;while(RMM.w<n+.35){const i=RMM.i++%N,q=G.nada[i],J=G_.duck;if(i%16===0)arNada('gong',G.dasar+200,.32,RMM.w,J);if(q>=0&&!(G.bisu&&G.bisu(H,q))){const c=G.dasar+G.skala[q%G.skala.length]+1200*Math.floor(q/G.skala.length);arNada('bilah',c,.24,RMM.w,J);if(i%2===0)arNada('bilah',c-1200,.16,RMM.w,J);if(i%4===3)arNada('bilah',c+1200,.05,RMM.w+G.L*.5,J)}RMM.w+=G.L}}

/* ---------- kegiatan (memakai layar yang sama dengan Arunala: AGM, #arg) ---------- */
function rmMain(H,id){const M=H.main[id];if(!M||AGM.on||B||DRIVE||FLY||ACT)return;if(RIDE.on)rideOff();if(typeof lepasTombol==='function')lepasTombol();
 gelapkan(()=>{if(AGM.on||RMK.kini!==H)return;const p=pl.position;Object.assign(AGM,{on:id,t:0,s:0,f:0,P:[p.x,p.y,p.z,yaw],d:null,rm:{H,M,usai:()=>rmUsai()}});window.__terbang=()=>true;document.body.classList.add('agm');document.body.classList.toggle('kemudi',!!M.kemudi);if(PET_ON){const o=petObj();if(o){o.g.visible=false;if(o.lb)o.lb.visible=false}}vy=0;M.mulai(H,M)},380)}
function rmTutup(){const{H,M}=AGM.rm,P=AGM.P;M.tutup&&M.tutup(H);AGM.on='';AGM.rm=null;window.__terbang=null;document.body.classList.remove('agm','kemudi');vy=0;pl.visible=true;pl.position.set(P[0],0,P[2]);yaw=P[3];if(PET_ON){const q=petObj();if(q){q.g.visible=true;if(q.lb)q.lb.visible=true;q.g.position.set(P[0]+1.5,0,P[2]+1)}}if(cam.fov!==60){cam.fov=60;cam.updateProjectionMatrix()}cam.position.set(P[0]+Math.sin(yaw)*9,5,P[2]+Math.cos(yaw)*9)}
function rmUsai(){if(!AGM.rm||AGM.f==='usai')return;AGM.f='usai';const{H,M}=AGM.rm,id=AGM.on,sk=AGM.s;gelapkan(()=>{rmTutup();if(M.selesai)return M.selesai(H);const lama=RS.rs.sk[id]||0;if(sk>lama)RS.rs.sk[id]=sk;const lulus=sk>=M.b,a=rmS(H).a;
  if(a===M.a&&lulus){rmMaju(H,M.a);SFX.magic();return say(M.n,`Kamu mendapat <b>${sk} ${M.sat}</b>.<br>${M.ok}<br><b>${arHadiah(M.k,M.x)}</b>`,[{t:'Terima kasih! 🌟',p:1}])}
  if(a===M.a)return say(M.n,`Kamu mendapat <b>${sk} ${M.sat}</b>. Butuh ${M.b} ${M.sat}. Sedikit lagi, coba sekali lagi, ya!`,[{t:'🔁 Coba lagi',p:1,f:()=>rmMain(H,id)},{t:'Istirahat dulu'}]);
  say(M.n,`Kamu mendapat <b>${sk} ${M.sat}</b>${sk>lama?'. <b>Rekor baru!</b> 🎉':`. Rekormu: ${RS.rs.sk[id]}.`}<br><b>${lulus?arHadiah(15):''}</b>`,[{t:'🔁 Main lagi',f:()=>rmMain(H,id)},{t:'Sip!',p:1}]);rsave(true)},380)}
const rmAjak=(H,id,n,x,t)=>say(n,x+(RS.rs.sk[id]?`<br><small>Skor terbaikmu: <b>${RS.rs.sk[id]}</b></small>`:''),[{t,p:1,f:()=>rmMain(H,id)},{t:'Nanti saja'}]);
$('arg').addEventListener('pointerdown',v=>{if(AGM.rm&&AGM.rm.M.ketuk&&v.target.id!=='arX'&&!dlgOpen&&AGM.f!=='usai')AGM.rm.M.ketuk(v.clientX,v.clientY)});
// benda terdekat dari titik yang diketuk, L berisi {p: Vector3}
const _rmv=new THREE.Vector3(),rmTerdekat=(L,X,Y,r=.14)=>{let b=null,bd=innerHeight*r;L.forEach(o=>{_rmv.copy(o.p).project(cam);if(_rmv.z>1)return;const d=Math.hypot((_rmv.x+1)/2*innerWidth-X,(1-_rmv.y)/2*innerHeight-Y);if(d<bd){bd=d;b=o}});return b};
const rmKemudi=()=>{const K=(...c)=>c.some(q=>keys[q]),j=v=>Math.max(-1,Math.min(1,v));return[j((K('KeyD','ArrowRight')?1:0)-(K('KeyA','ArrowLeft')?1:0)+jx),j((K('KeyW','ArrowUp')?1:0)-(K('KeyS','ArrowDown')?1:0)-jy)]};

/* ---------- detak, langit, penunjuk jalan ---------- */
let rmT=0,rmOn=null;const _rmh=hemi.color.clone(),_rmg=hemi.groundColor.clone();
{const f=konserTick;konserTick=function(dt,t){f(dt,t);const p=pl.position,H=started?rmDi(p):null;if(RMK.kini!==H){if(AGM.rm&&!H)rmTutup();if(RMK.kini)RMK.kini.G.visible=false;RMK.kini=H;ARAH.T=0;ARAH.ganti=true}if(!H)return;rmBangun(H);H.G.visible=true;const s=rmS(H);if(!s.v){s.v=1;if(!RS.tp.includes(H.id))RS.tp.push(H.id);rsave(true)}
  const h=Math.min(dt,.05);rmOrang(H,h,t,p);H.gerak.forEach(g=>g(h,t,p));if(!B&&!(AGM.rm&&AGM.rm.M.sunyi))rmMusik(H);if((rmT-=dt)<=0){rmT=.3;const j=GFX.r?.75:1;H.area.forEach(a=>a.g.visible=Math.hypot(a.x-p.x,a.z-p.z)<a.d*j)}
  if(AGM.rm&&AGM.f!=='usai'&&!dlgOpen&&!PANEL){AGM.t+=h;vy=0;AGM.rm.M.tick(H,h,t)}}}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);const H=started&&rmDi(p)||null;if(!H){if(rmOn){rmOn=null;hemi.color.copy(_rmh);hemi.groundColor.copy(_rmg);scene.fog.near=140;scene.fog.far=720;cam.far=CF0;cam.updateProjectionMatrix();KUBAH.visible=true}return}if(!H.siap)return;rmOn=H;LGROUP.visible=false;KUBAH.visible=false;PRT.visible=false;if(cam.far!==1000){cam.far=1000;cam.updateProjectionMatrix()}H.langit(H,dt,t,p);if(AGM.rm)AGM.rm.M.kamera(H,dt,t);if(H.kubah)H.kubah.position.copy(cam.position)}}
{const f=tujuan;tujuan=function(){const H=rmDi(pl.position);if(!H)return f();const q=rmKini(H);if(!q||RS.arahOff||AGM.on)return null;let x,z;if(q.di){const o=H.org[q.di];x=o.x;z=o.z}else{const a=q.at(H);if(!a)return null;[x,z]=rmB(H,...a)}return{x,z,hx:x,hz:z,m:null}}}
{const f=rute;rute=function(p,t){const H=rmDi(p);if(!H)return f(p,t);ARAH.P=[];ARAH.L=H.rute?H.rute(H,p,t):[[p.x,p.z],[t.x,t.z]]}}
{const f=arahTick;arahTick=function(dt,t,p){const H=started&&rmDi(p);if(H){ARAH.siap=true;ARAH.ganti=false}f(dt,t,p);if(H&&ARAH.t&&ARAH.L.length<2)rute(p,ARAH.t)}}
{const f=kisahHud;kisahHud=function(){const H=rmDi(pl.position);if(!H)return f();const s=rmKini(H),e=$('rq'),q=ARAH.t;if(!s){e.innerHTML=`${H.ic} <b>${H.tamat}</b>`;return}let a='';if(q&&!B){const p=pl.position,w=ARAH.L.length>1?ARAH.L[1]:[q.x,q.z],dx=w[0]-p.x,dz=w[1]-p.z;cam.getWorldDirection(_cd);const r=Math.atan2(-dx*_cd.z+dz*_cd.x,dx*_cd.x+dz*_cd.z),m=jarakP(q.x,q.z);a=`<i class="ar" style="transform:rotate(${Math.round(r*57.3)}deg)">⬆</i><u>${m<4?'di sini':Math.round(m)+' m'}</u> `}e.innerHTML=a+`<b>${s.hud?s.hud(H):s.n}</b>`}}
{const f=benuaMM;benuaMM=function(){const p=pl.position,H=rmDi(p);if(!H)return f();const[a,b]=P2(p.x,p.z);MMO[0]=a-QX-180-158/k;MMO[1]=b-QY-100-123/k;const X=u=>mx(P2(H.c[0]+u,0)[0]),Y=w=>my(P2(0,H.c[1]+w)[1]);H.peta(H,X,Y,X(1)-X(0));TP.forEach(T=>{if(T.id===H.id)dot(T.x,T.z,'#38bdf8',5,'#fff')});return true}}

/* ---------- datang dan pergi ---------- */
function rmTaruh(H,u,w,yw){const p=pl.position,[x,z]=rmB(H,u,w);p.set(x,0,z);vy=0;yaw=yw;pitch=.2;pl.rotation.y=yw+Math.PI;pl.visible=true;cam.position.set(x+Math.sin(yw)*9,5,z+Math.cos(yw)*9);if(PET_ON){const o=petObj();if(o)o.g.position.set(x+1.5,0,z+1)}window.__mpSend&&window.__mpSend(true)}
function rmTiba(id){const H=RMK.L.find(h=>h.id===id);if(!H)return;/* satu pintu untuk syarat masuk luar angkasa: fungsi ini memberi pesannya sendiri lalu mengembalikan false */if(window.bolehAngkasa&&!window.bolehAngkasa(id))return;if(B||DRIVE||FLY||ACT||AGM.on)return toast('Belum bisa berangkat','Selesaikan dulu yang sedang berjalan');if(RIDE.on)rideOff();if(typeof lepasTombol==='function')lepasTombol();SFX.magic();
 gelapkan(()=>{if(EB.on){if(EB.gx)gxLepas();ebBersih();EB.on=false;document.body.classList.remove('ebm','gxm')}KI.on=window.__diKapal=false;rmBangun(H);rmTaruh(H,...H.tiba);toast(H.ic+' '+H.nm,H.sambut)},500)}
function rmPergi(H,n,x){const L=[{t:'🏠 Pulang ke Pilar Mas',f:()=>tpPergi(TP[0])}];if(KI.siap&&KI.G)L.push({t:'🛳️ Ke geladak Nusantara',f:()=>gelapkan(()=>{kiMuat(...KIB.muncul,Math.PI/2)},420)});if(RS.rs.v)L.push({t:'🪐 Ke Arunala, Saturnus',f:()=>arnTiba()});RMK.L.forEach(h=>{if(h!==H&&rmS(h).v)L.push({t:`${h.ic} Ke ${h.nm}`,f:()=>rmTiba(h.id)})});say(n,x+'<br><small>Kamu bisa kembali kapan saja lewat 🔷 Batu Teleport.</small>',[...L,{t:'Masih betah di sini',p:1}])}
{const f=gxUI;gxUI=function(){f();if(GLX.aksi||gxSibuk()||GLX.sandar||EB.diam||EB.kalah||GLX.sis!=='surya')return;for(const H of RMK.L){const s=GLX.pl.find(q=>q.userData.o&&q.userData.o.id===H.planet);if(!s||s.position.distanceTo(EB.p)>s.userData.o.r*2.6+2500)continue;GLX.aksi=()=>rmTiba(H.id);const a=$('gxAk');a.textContent=`${H.ic} MENDARAT DI ${H.nm.toUpperCase()}`;a.classList.remove('biru');return}}}
// halaman dimuat ulang di dalam rumah: posisi.js berjalan sebelum rumah-rumah dikenal
function rmPulih(H){try{const s=JSON.parse(localStorage.getItem(PSK));if(!s||s.a!==psNama()||![s.x,s.z,s.w].every(Number.isFinite)||rmDi(s)!==H||!rmS(H).v)return;rmBangun(H);if(hit(s.x,s.z,0))rmTaruh(H,...H.tiba);else rmTaruh(H,s.x-H.c[0],s.z-H.c[1],s.w)}catch(e){console.warn('posisi rumah planet tidak bisa dipasang',e)}}
window.__rm={RMK,rmDi,rmTiba,rmMain,rmMaju,rmS,rmTutup,rmUsai,AGM,cam,pl,hit};
