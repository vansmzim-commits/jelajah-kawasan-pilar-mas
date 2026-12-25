/* =====================================================================
   PERTEMPURAN GALAKSI, bagian C — regu robot RAKSA dari hanggar Bulan, dibawa Sabit Perak.
     Kelima RAKSA bertempur sendiri dengan senjata yang sudah dikenal pemain (WPN di kendali.js, MRM di zzzzdrone.js):
     Garuda Meriam Rel, Macan Cakar Laser, Naga Nafas Energi, Elang Laser Runduk, Gatotkaca Sinar Dada.
     Robot dari Bumi (regu WIRA) tetap milik Nusantara: ..._bintang_d.js. Robot kecil kota Luna Raya tidak ikut bertempur.
     Kapal ras lain yang punya regu cukup mengisi regu:()=>filmnya di PGK (..._perang.js).
   ===================================================================== */
const PGSK=1.7;// sedikit diperbesar supaya terlihat dari Nusantara
const PGRI=[
 {id:'gatot',c:0xffd27a,sj:'Sinar Dada',v:215,dk:300,st:[0,0,0]},
 {id:'garuda',c:0x7fe8ff,sj:'Meriam Rel',v:245,dk:60,st:[62,10,-46]},
 {id:'badak',c:0x4fd2ff,sj:'Nafas Naga',v:225,dk:90,st:[-62,6,-46]},
 {id:'macan',c:0xffb03a,sj:'Cakar Laser',v:285,dk:10,st:[118,-8,-104]},
 {id:'elang',c:0xffe08a,sj:'Laser Runduk',v:240,dk:760,st:[-122,26,-104]}];
const pgRaksaG=(id,j)=>gget('pgRk'+id+(GFX.r?'r':'')+(j?'j':''),()=>{if(j)return ringkas(pgRaksaG(id),GFX.r?1.5:1);const o=raksaBuat(id,0);try{raksaPose(o,{fase:0,jalan:0,jet:1},0)}catch(e){}return krBeku(o.g,GFX.r?.7:.34)});
function pgReguBuat(){if(PG.R.length)return;PGRI.forEach((K,i)=>{const G=pgRaksaG(K.id),J=pgRaksaG(K.id,1),m=new THREE.Mesh(G,klnM()),g=new THREE.Group();if(!G.boundingBox)G.computeBoundingBox();const b=G.boundingBox;m.position.set(0,-(b.min.y+b.max.y)/2*PGSK,0);m.scale.setScalar(PGSK);g.add(m);const s=ebPijar(K.c);s.scale.setScalar(46);s.position.set(0,-10,-20);g.add(s);g.visible=false;EBS.add(g);
  PG.R.push({K,G:[G,J],id:K.id,n:RKS[K.id].n,c:K.c,g,m,s,p:new THREE.Vector3(),q:new THREE.Quaternion(),v:0,on:0,e:null,cd:i*.2,kd:3+i,st_l:0,lt:0,nf:0,sb:0,arah:new THREE.Vector3(0,0,1),ofs:new THREE.Vector3(serak(1),serak(.5),serak(1)).normalize()})})}
function pgReguLepas(S){pgReguBuat();PG.R.forEach((w,i)=>{Object.assign(w,{on:1,S,t:-.35-i*.42,v:40,e:null,nf:0,sb:0,cd:.4+i*.2,kd:2.5+i*.7,buka:0});pgReguLubang(w,i);w.q.copy(S.q)})}
function pgReguSimpan(w){w.on=0;w.g.visible=false;w.nf=w.sb=0;if(w.B)w.B.g.visible=false}
// lubang hanggar di sisi kapal, bergantian kanan dan kiri
const pgReguLubang=(w,i)=>pgTitik(w.S,[i%2?48:-48,2,92-i*46],w.p);
// tempat masing-masing dalam barisan V
const pgReguBaris=(w,o,a,k=1)=>o.set(w.K.st[0]*k,w.K.st[1],w.K.st[2]*k).applyQuaternion(w.S.q).add(a);
function pgReguTick(dt){const film=!!PG.film;PG.R.forEach((w,i)=>{if(!w.on){w.g.visible=false;return}w.t+=dt;w.g.visible=w.t>0;if(w.t<0){pgReguLubang(w,i);return}
 if(!w.buka){w.buka=1;bunyi('nyala',{v:.45,r:.9+i*.08});ebFx(w.p.x,w.p.y,w.p.z,{t:.5,s:24,s1:110,c:0xffffff,c1:w.c,a:1.2});ebFx(w.p.x,w.p.y,w.p.z,{t:.6,s:18,s1:130,c:0xffffff,c1:w.c,a:.8,k:1,d:0})}
 if(PG.film&&PG.film.regu)PG.film.regu(w,i,dt);else{
  if(!w.e||w.e.mati||(w.tc=(w.tc||0)-dt)<=0){w.tc=1.6+i*.15;w.e=film?null:pgReguSasar(w,i)}const e=w.e;
  if(!e){w.nf=w.sb=0;const o=pgReguBaris(w,_pg[0],_pg[1].set(0,96,210).applyQuaternion(w.S.q).add(w.S.p),1.15),d=o.distanceTo(w.p);if(d<30){w.q.rotateTowards(w.S.q,dt*1.5);w.v+=(w.S.v-w.v)*Math.min(1,dt*2);w.p.lerp(o,Math.min(1,dt*1.4))}else ebWiraSetir(w,o,dt,Math.min(w.K.v,60+d*.6))}
  else pgReguTempur(w,e,dt)}
 pgReguSinar(w,dt);w.g.position.copy(w.p);w.g.quaternion.copy(w.q);const jr=w.p.distanceTo(EBK.position);w.m.geometry=w.G[jr<(GFX.g?420:260)?0:1];w.s.scale.setScalar((film?14:20)+Math.random()*4+Math.min(40,jr*.03));
 if(ebHalus&&Math.random()<dt*20){const v=_pg[0].set(serak(3),-8,-20).applyQuaternion(w.q).add(w.p);ebFx(v.x,v.y,v.z,{t:.55,s:13,s1:3,c:0xffffff,c1:w.c,a:.8})}})}
// Elang memilih yang terjauh dari kawan, Gatotkaca memilih yang besar, yang lain yang terdekat
function pgReguSasar(w,i){if(w.id==='gatot'){const b=pgDekat(w.p,4200,1);if(b)return b}if(w.id==='elang'){const L=EB.M.filter(e=>!e.mati&&!(e.kubah&&e.kubah.visible)&&!(e.kebal>0)&&e.p.distanceTo(w.p)<4200);if(L.length)return L[Math.random()*L.length|0]}
 const n=EB.M.filter(e=>!e.mati&&!(e.kubah&&e.kubah.visible)&&!(e.kebal>0)&&e.p.distanceTo(w.p)<4200).sort((a,b)=>a.p.distanceToSquared(w.p)-b.p.distanceToSquared(w.p));return n.length?n[Math.min(n.length-1,i%2)]:null}
const pgReguPel=(w,e,v,o)=>{const ar=_pg[2],a=_pg[4].copy(w.p).addScaledVector(ar,20),dr=ebBidik(a,e,v).clone().sub(a).normalize();if(o.sb){dr.x+=serak(o.sb);dr.y+=serak(o.sb);dr.z+=serak(o.sb);dr.normalize()}ebPel(a,Object.assign({d:dr,v,c:w.c,kawan:1},o));ebFx(a.x,a.y,a.z,{t:.1,s:o.w*9,s1:o.w*3,c:0xffffff,c1:w.c,a:1});return a};
function pgReguTempur(w,e,dt){const d=e.p.distanceTo(w.p),K=w.K,jrk=e.r+K.dk;
 if(K.dk>=300){// penembak jauh: menjaga jarak dan menghadap sasaran
  const o=_pg[0].copy(w.ofs).setY(Math.abs(w.ofs.y)*.5+.1).normalize().multiplyScalar(jrk).add(e.p),j=o.distanceTo(w.p);w.v+=(Math.min(K.v,j*.7)-w.v)*Math.min(1,dt*2);w.p.addScaledVector(_pg[1].copy(o).sub(w.p).normalize(),w.v*dt);_pgo.position.copy(w.p);_pgo.up.set(0,1,0);_pgo.lookAt(e.p);w.q.rotateTowards(_pgo.quaternion,dt*2)}
 else{const o=w.st_l?_pg[0].copy(w.p).addScaledVector(_pg[1].set(0,.25,1).applyQuaternion(w.q),300):_pg[0].copy(e.p).addScaledVector(w.ofs,jrk*.9);ebWiraSetir(w,o,dt,K.v);if(!w.st_l&&d<jrk+90){w.st_l=1;w.lt=1.4}if(w.st_l&&(w.lt-=dt)<=0){w.st_l=0;w.ofs.set(serak(1),serak(.5),serak(1)).normalize()}}
 const ar=_pg[2].copy(e.p).sub(w.p).normalize(),mk=_pg[3].set(0,0,1).applyQuaternion(w.q).dot(ar);w.arah.lerp(ar,Math.min(1,dt*5)).normalize();w.cd-=dt;w.kd-=dt;
 if(w.id==='garuda'){if(w.cd<=0&&d<1250&&mk>.86){w.cd=.24;pgReguPel(w,e,1300,{w:1.7,l:36,T:1.5,rusak:3})}
  if(w.kd<=0&&d<1700&&mk>.9){w.kd=5;const a=pgReguPel(w,e,3200,{w:3.4,l:230,T:.9,rusak:34});ebFx(a.x,a.y,a.z,{t:.4,s:16,s1:90,c:0xffffff,c1:w.c,a:1,k:1,d:0});bunyi('petir',{v:.22,r:1.5})}}
 else if(w.id==='macan'){if(w.cd<=0&&d<900&&mk>.84){w.cd=.12;pgReguPel(w,e,1400,{w:1.2,l:24,T:.8,rusak:1.5,sb:.02})}
  if(w.kd<=0&&d<e.r+95){w.kd=1.5;pgCakar(_pg[5].copy(e.p).addScaledVector(ar,-e.r*.75),w.q,Math.max(46,Math.min(120,e.r*.8)),w.c);ebLuka(e,46,_pg[5].clone());bunyi('tebas',{v:.4,r:.8})}}
 else if(w.id==='badak'){if(w.nf<=0&&w.cd<=0&&d<1200&&d>e.r+330&&mk>.85){w.cd=.7;const a=pgReguPel(w,e,820,{w:5,l:12,T:1.7,rusak:9});bunyi('sihir',{v:.12,r:1.4})}
  if(w.kd<=0&&d<e.r+420&&mk>.8){w.kd=5.5;w.nf=1.5;bunyi('semprot',{v:.5,r:.55})}}
 else if(w.id==='elang'){if(w.cd<=0&&d<2400&&mk>.95){w.cd=1.15;pgReguPel(w,e,2700,{w:2.4,l:190,T:1,rusak:17});bunyi('laser',{v:.16,r:1.3})}
  if(w.kd<=0&&d<1800&&mk>.9){w.kd=9;for(let k=0;k<9;k++){const a=_pg[4].set((k-4)*7,10-Math.abs(k-4)*2,-4).applyQuaternion(w.q).add(w.p),s=_pg[5].set((k-4)*.22,.5,.6).applyQuaternion(w.q).normalize();ebPel(a,{d:s.clone(),v:560,c:0xfff0b8,w:2,l:22,T:3.2,kawan:1,rusak:6,kejar:5,tj:()=>e.mati?null:e.p})}bunyi('nyala',{v:.3,r:1.6})}}
 else if(w.kd<=0&&d<jrk+500&&mk>.93){w.kd=6.5;w.sb=2.3;bunyi('isi',{v:.35,r:.9})}
 else if(w.id==='gatot'&&w.sb<=0&&w.cd<=0&&d<1500&&mk>.9){w.cd=.62;pgReguPel(w,e,1500,{w:3,l:46,T:1.4,rusak:7})}}
// semburan Naga dan sinar dada Gatotkaca
function pgReguSinar(w,dt){const e=w.e;if(w.nf>0){w.nf-=dt;const n=ebHalus?3:1;for(let i=0;i<n;i++){const a=_pg[4].copy(w.p).addScaledVector(w.arah,20+Math.random()*16),s=460+Math.random()*160;ebFx(a.x,a.y,a.z,{v:[w.arah.x*s+serak(44),w.arah.y*s+serak(44),w.arah.z*s+serak(44)],t:.75,s:12,s1:64,c:i?0x9fdcff:0xffc870,c1:i===2?0xff8a2a:0x1f6fff,a:.3,d:.35})}if(e&&!e.mati&&e.p.distanceTo(w.p)<e.r+460)ebLuka(e,36*dt,Math.random()<dt*8?e.p.clone():null)}
 if(w.sb<=0){w.sj_=0;if(w.B)w.B.g.visible=false;return}w.sb-=dt;if(!w.B){const g=new THREE.Group(),a=new THREE.Mesh(ebSinarG,ebSinarBM(0xffb53a)),b=new THREE.Mesh(ebSinarG,ebSinarBM(0xffffff));[a,b].forEach(m=>{m.frustumCulled=false;m.renderOrder=9});g.add(a,b);EBS.add(g);w.B={g,a,b}}
 const t=2.3-w.sb,api=t>.9,B=w.B,ds=_pg[4].copy(w.p).addScaledVector(w.arah,13);if(!api){B.g.visible=false;if(ebHalus&&Math.random()<dt*50){const a=_pg[5].set(serak(1),serak(1),serak(1)).normalize();ebFx(ds.x+a.x*50,ds.y+a.y*50,ds.z+a.z*50,{v:[-a.x*100,-a.y*100,-a.z*100],t:.45,s:6,s1:2,c:0xffffff,c1:w.c,a:1,k:2,d:0})}ebFx(ds.x,ds.y,ds.z,{t:.12,s:14+t*34,s1:8,c:0xffffff,c1:w.c,a:.7});return}
 if(!w.sj_){w.sj_=1;bunyi('sinar',{v:.35,r:1.2})}const L=e&&!e.mati?e.p.distanceTo(ds)-e.r*.25:900,k=Math.min(1,w.sb*5,(t-.9)*8);B.g.visible=true;B.g.position.copy(ds);B.g.lookAt(_pg[5].copy(ds).add(w.arah));const r=(8.5+1.6*Math.sin(EB.t*42))*k;B.a.scale.set(r,r,L);B.b.scale.set(r*.4,r*.4,L);[B.a,B.b].forEach(m=>{m.material.uniforms.t.value=EB.t;m.material.uniforms.o.value=1.2*k});
 ebFx(ds.x,ds.y,ds.z,{t:.1,s:46,s1:30,c:0xffffff,c1:w.c,a:.8});if(e&&!e.mati){const v=_pg[5].copy(ds).addScaledVector(w.arah,L);ebLuka(e,62*dt,Math.random()<dt*12?v.clone():null);if(Math.random()<.6)ebFx(v.x,v.y,v.z,{t:.35,s:50,s1:16,c:0xfff0c8,c1:0xff9a2a,a:1})}if(w.sb<=0){w.sj_=0;B.g.visible=false}}
// tiga goresan cakar cahaya
function pgCakar(v,q,R,c){for(let k=-1;k<2;k++)for(let i=0;i<9;i++){const a=-1.1+i*.27,p=_pg[6].set(Math.sin(a)*R+k*R*.1,Math.cos(a)*R*.7-R*.35+k*R*.3,serak(4)).applyQuaternion(q).add(v),s=_pg[7].set(Math.cos(a),-Math.sin(a)*.7,0).applyQuaternion(q);ebFx(p.x,p.y,p.z,{v:[s.x*R,s.y*R,s.z*R],t:.22+i*.022,s:R*.34,s1:R*.05,c:0xffffff,c1:c,a:1.3,k:2,d:.2})}}

/* ---------- film: kelima RAKSA meluncur dari hanggar lalu berbaris ---------- */
const pgFilmRegu=D=>pgFilm({T:6.6,awal(s){const S=s.S=PG['k_'+D.id];PG.fokus=S.p;S.isi=0;pgReguLepas(S);s.c0=_pg[8].set(0,34,760).applyQuaternion(S.q).add(S.p).clone();ebPesan('pijar','Hanggar terbuka! Kelima <b>RAKSA</b> dari Bulan, meluncur!',3.4,1);
  s.regu=(w,i,dt)=>{if(PG.t<3.1){const o=pgReguBaris(w,_pg[4],_pg[5].set(w.K.st[0]*1.4,30,900).applyQuaternion(S.q).add(S.p));ebWiraSetir(w,o,dt,300)}
   else{if(!s._f){s._f=1;PG.R.forEach((r,k)=>{r.t=Math.max(r.t,.01);r.buka=1;pgReguBaris(r,r.p,s.c0);r.q.copy(S.q)})}pgReguBaris(w,w.p,_pg[4].set(0,Math.sin(PG.t*1.7+i)*2.2,(PG.t-3.1)*46).applyQuaternion(S.q).add(s.c0));w.q.copy(S.q).multiply(_pgq.setFromAxisAngle(_pg[5].set(0,0,1),Math.sin(PG.t*1.3+i*1.7)*.07));w.v=240}}},
 adegan(t,dt,s){const S=s.S,f=_pg[0].set(0,0,1).applyQuaternion(S.q),sm=_pg[1].set(1,0,0).applyQuaternion(S.q),c=_pg[2],h=_pg[3];pgSekutuGambar(S,dt);
  pgSaat(s,'j',.4,t,()=>pgJudul('Robot tempur dari hanggar Bulan','REGU RAKSA','Gatotkaca · Garuda · Naga · Macan · Elang'));
  if(t<3.1){const e=pgLembut(t/3.1);c.copy(S.p).addScaledVector(f,330+e*70).addScaledVector(sm,150-e*70);c.y+=34+e*26;h.copy(S.p).addScaledVector(f,60+e*60);h.y+=12;pgKam(c,h,52)}
  else{const u=(t-3.1)/3.5,o=_pg[4].copy(s.c0).addScaledVector(f,(t-3.1)*46-40);c.copy(o).addScaledVector(f,176-u*34).addScaledVector(sm,-84+u*140);c.y+=22-u*22;pgKam(c,h.copy(o).add(_pg[5].set(0,-1,0)),52)}},
 beres(s){PG.R.forEach((w,i)=>{w.t=Math.max(.01,w.t);w.buka=1;w.kd=1+i*.6});PG.fokus=null;s._j=s._f=0}});

// nama robot di layar, supaya mudah dikenali
{const f=ebLayarTick;ebLayarTick=function(dt){f(dt);if(!EB.pg||EB.sinema)return;const g=EBCX;g.textAlign='center';g.font='900 10px Nunito,sans-serif';PG.R.forEach(w=>{if(!w.on||w.t<0||w.p.distanceTo(EBK.position)>1300)return;const v=_pg[0].copy(w.p).add(_pg[1].set(0,30,0)).project(EBK);if(v.z>1||Math.abs(v.x)>1||Math.abs(v.y)>1)return;const x=(v.x*.5+.5)*innerWidth,y=(-v.y*.5+.5)*innerHeight;g.fillStyle='rgba(8,20,44,.55)';g.fillText(w.n,x+1,y+1);g.fillStyle='#'+w.c.toString(16).padStart(6,'0');g.fillText(w.n,x,y)})}}
