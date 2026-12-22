/* =====================================================================
   BOSS SARANG v1.3 — tingkatan boss di lokasi berbeda + mode PARTY
   - 3 boss baru (Lv 15 / 22 / 28), masing-masing di sarang sendiri
   - makin tinggi levelnya, makin banyak anak buah yang ikut bertarung
   - PARTY: semua pemain yang melawan boss yang sama saling membantu.
     Kerusakan tiap pemain dikirim lewat presence multiplayer, jadi darah
     boss dibagi bersama; serangan boss juga terbagi ke anggota party.
   ===================================================================== */
Object.assign(MT,{
 ratu:{n:'Ratu Plastik',lv:15,hp:360,atk:26,xp:900,koin:260,boss:true,tier:2,req:12,party:2,min:'plastik',minN:2,minHp:38,minAtk:15,
  say:['menyemburkan badai kantong plastik','memutar mahkota tutup botol','memanggil angin sedotan','menjerat dengan tali rafia'],
  intro:'👑 <b>Ratu Plastik</b> melayang turun bersama pengawalnya!',
  tip:'Ratu Plastik kalah! Plastik sekali pakai butuh <b>ratusan tahun</b> untuk terurai. Bawa botol minum & tas belanja sendiri ya!'},
 naga:{n:'Naga Limbah',lv:22,hp:720,atk:36,xp:1800,koin:480,boss:true,tier:3,req:18,party:3,min:'lumpur',minN:3,minHp:60,minAtk:20,summon:3,
  say:['menyemburkan napas limbah','mengibas ekor berlumpur','menginjak tanah sampai bergetar','menyemprotkan air selokan'],
  intro:'🐉 <b>Naga Limbah</b> bangkit dari kolam kotor, anak buahnya mengepung!',
  tip:'Naga Limbah tumbang! Limbah rumah tangga yang dibuang ke sungai mencemari air. Jangan buang minyak goreng & sampah ke saluran air!'},
 kaisar:{n:'Kaisar Asap',lv:28,hp:1250,atk:46,xp:3200,koin:800,boss:true,tier:4,req:24,party:3,min:'kaleng',minN:4,minHp:80,minAtk:25,summon:3,
  say:['menghembuskan asap hitam pekat','memukul dengan tangan cerobong','menghujani percikan bara','menggetarkan benteng asap'],
  intro:'🏭 <b>Kaisar Asap</b> bangkit dari bentengnya! Pasukan Kaleng siap tempur!',
  tip:'Kaisar Asap kalah! <b>Jangan membakar sampah</b>: asapnya bikin sesak napas. Pilah sampah dan bawa ke bank sampah.'}});
const TIERB=[// lokasi sarang (dicari titik lapang terdekat saat game dimuat)
 {t:'ratu',x:-25,z:-25,nm:'Rawa Plastik',c:0x22d3ee,c2:0xf472b6,where:'di lapangan parkir utara'},
 {t:'naga',x:182,z:-76,nm:'Lembah Limbah',c:0x84cc16,c2:0x7c3aed,where:'Kota Petualang, selatan Arena'},
 {t:'kaisar',x:20,z:140,nm:'Benteng Asap',c:0xf97316,c2:0x9ca3af,where:'alun-alun selatan, dekat Kantor Pilar Mas'}];
ACH.push(['ratu','Penakluk Ratu Plastik','🎐','Kalahkan Ratu Plastik',()=>(RS.st.b_ratu||0)>=1],
 ['naga','Pemburu Naga Limbah','🐉','Kalahkan Naga Limbah',()=>(RS.st.b_naga||0)>=1],
 ['kaisar','Pahlawan Udara Bersih','🏭','Kalahkan Kaisar Asap',()=>(RS.st.b_kaisar||0)>=1],
 ['party','Kompak Selalu','🤝','Menang melawan boss bersama party',()=>(RS.st.party||0)>=1]);

/* ---------- model boss baru (lebih besar & detail) ---------- */
const monMesh0=monMesh;
const GLOWM=c=>new THREE.MeshBasicMaterial({color:c});
const eyes2=(b,y,z,s=1,sp=0.22,iris=null)=>{[-1,1].forEach(e=>{P_(b,sphG(0.14*s,10,8),iris?GLOWM(iris):eyeW,e*sp*s,y,z,1,1.15,0.6,true);P_(b,sphG(0.075*s,8,6),eyeK,e*sp*s,y+0.01,z+0.07*s)})};
function crownOn(b,y,r=0.42,n=6){P_(b,cylG(r,r,0.3,12,true),GOLD,0,y,0);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;P_(b,coneG(0.1,0.34,4),GOLD,Math.cos(a)*r,y+0.28,Math.sin(a)*r);P_(b,sphG(0.065,6,4),i%2?GEMR:GEMB,Math.cos(a)*(r+0.02),y,Math.sin(a)*(r+0.02))}}
monMesh=function(t){
 if(t==='ratu'){const g=monMesh0('plastik'),b=g.userData.body;
  b.traverse(o=>{if(o.isMesh&&o.material&&o.material.opacity<1&&o.material.transparent){o.material=o.material.clone();o.material.color.setHex(0xe0f2fe);o.material.emissive=new THREE.Color(0x0e3a52)}});
  crownOn(b,1.62,0.36,5);
  const cape=new THREE.MeshPhongMaterial({color:0xf472b6,transparent:true,opacity:.75,side:THREE.DoubleSide,shininess:90});P_(b,new THREE.PlaneGeometry(1.2,1.3,1,1),cape,0,0.85,-0.45).rotation.x=0.18;
  // tongkat kerajaan: sedotan + bintang tutup botol
  P_(b,cylG(0.04,0.04,1.4,6),GOLD,0.72,0.85,0.15).rotation.z=-0.15;P_(b,sphG(0.14,10,8),GEMB,0.82,1.58,0.15);
  // tutup botol mengorbit
  const orb=new THREE.Group();orb.position.y=0.9;b.add(orb);[0x22d3ee,0xf472b6,0xfacc15,0x4ade80,0xa78bfa,0xfb7185].forEach((c,i)=>{const a=i/6*Math.PI*2;P_(orb,cylG(0.13,0.13,0.06,12),new THREE.MeshPhongMaterial({color:c,shininess:80}),Math.cos(a)*1.05,Math.sin(i*1.7)*0.2,Math.sin(a)*1.05).rotation.x=Math.PI/2});
  g.userData.orb=orb;g.scale.setScalar(2.3);g.userData.h=1.8*2.3;return g}
 if(t==='naga'){const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.body=b;
  const sk=new THREE.MeshPhongMaterial({color:0x4d5d1f,shininess:50,specular:0x667733}),bl=new THREE.MeshPhongMaterial({color:0x9aa84a,shininess:30}),wg=new THREE.MeshPhongMaterial({color:0x7c3aed,transparent:true,opacity:.8,side:THREE.DoubleSide});
  P_(b,sphG(0.8,18,14),sk,0,0.78,0,1.15,0.85,1.35,true);P_(b,sphG(0.6,14,10),bl,0,0.62,0.32,1,0.7,1);
  P_(b,sphG(0.34,12,10),sk,0,1.25,0.72,1,1.1,1);// leher
  const hd=new THREE.Group();hd.position.set(0,1.6,0.95);b.add(hd);P_(hd,sphG(0.42,14,12),sk,0,0,0,1,0.9,1.05,true);P_(hd,BOXG,sk,0,-0.1,0.42,0.5,0.3,0.5);
  P_(hd,BOXG,eyeK,0,-0.08,0.68,0.12,0.05,0.04);[-1,1].forEach(s=>{P_(hd,coneG(0.08,0.5,6),SILVER,s*0.22,0.38,-0.08).rotation.x=-0.5;P_(hd,sphG(0.05,6,4),eyeK,s*0.1,-0.02,0.68)});eyes2(hd,0.12,0.3,1.05,0.2,0xfacc15);
  for(let i=0;i<5;i++)P_(b,coneG(0.12,0.4,5),wg,0,1.45-i*0.06,0.3-i*0.32).rotation.x=-0.35;// duri punggung
  for(let i=0;i<4;i++){const s=0.42-i*0.08;P_(b,sphG(s,10,8),sk,0,0.55-i*0.08,-1.05-i*0.42)}P_(b,coneG(0.12,0.4,5),wg,0,0.35,-2.75).rotation.x=-Math.PI/2;
  [-1,1].forEach(s=>{const w=new THREE.Shape();w.moveTo(0,0);w.lineTo(1.3,0.5);w.lineTo(1.0,-0.1);w.lineTo(1.4,-0.5);w.lineTo(0.2,-0.35);const m=P_(b,new THREE.ShapeGeometry(w),wg,s*0.6,1.2,-0.1);m.scale.x=s;m.rotation.y=s*0.35;
   [0.45,-0.45].forEach(z=>P_(b,cylG(0.14,0.16,0.45,8),sk,s*0.5,0.18,z))});
  const drip=new THREE.MeshPhongMaterial({color:0x65a30d,transparent:true,opacity:.85,shininess:100});[[0.5,0.4,0.6],[-0.6,0.5,0.3],[0.2,0.3,-0.7]].forEach(([x,y,z])=>P_(b,sphG(0.1,8,6),drip,x,y,z,1,1.6,1));
  g.userData.hd=hd;g.scale.setScalar(2.2);g.userData.h=2.1*2.2;return g}
 if(t==='kaisar'){const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.body=b;
  const ir=new THREE.MeshPhongMaterial({color:0x374151,shininess:50,specular:0x9ca3af}),dk=new THREE.MeshPhongMaterial({color:0x1f2937,shininess:30}),rd=LM2(0xb91c1c),em=GLOWM(0xff7a1a);
  P_(b,cylG(0.62,0.72,1.45,18),ir,0,0.85,0,1,1,1,true);P_(b,cylG(0.64,0.64,0.38,18),rd,0,0.95,0);P_(b,cylG(0.5,0.62,0.18,18),dk,0,1.66,0);
  [0.45,1.3].forEach(y=>P_(b,new THREE.TorusGeometry(0.66,0.04,6,24),SILVER,0,y,0).rotation.x=Math.PI/2);
  eyes2(b,1.18,0.56,1.15,0.24,0xff3b30);P_(b,BOXG,eyeK,0,0.78,0.66,0.5,0.06,0.06);
  const smk=[];[-0.28,0.28].forEach((x,i)=>{const c=P_(b,cylG(0.13,0.15,0.75-i*0.15,10),dk,x,2.05-i*0.07,-0.1);P_(b,new THREE.TorusGeometry(0.14,0.035,6,12),em,x,2.42-i*0.15,-0.1).rotation.x=Math.PI/2;const o=new THREE.Object3D();o.position.set(x,2.5-i*0.15,-0.1);b.add(o);smk.push(o)});
  [-1,1].forEach(s=>{const a=P_(b,cylG(0.13,0.13,0.9,8),ir,s*0.82,1.0,0.12);a.rotation.z=s*0.6;P_(b,sphG(0.22,10,8),dk,s*1.1,0.62,0.2)});
  crownOn(b,1.78,0.46,7);[-0.3,0.3].forEach(x=>P_(b,cylG(0.12,0.12,0.4,8),dk,x,0.08,0.1));
  g.userData.smk=smk;g.scale.setScalar(2.4);g.userData.h=2.2*2.4;return g}
 return monMesh0(t)};

/* ---------- sarang boss ---------- */
function lairSign(nm,lv,party){const c=document.createElement('canvas');c.width=512;c.height=200;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,0,200);gr.addColorStop(0,'#1e1b4b');gr.addColorStop(1,'#0f172a');x.fillStyle=gr;x.fillRect(0,0,512,200);
 x.strokeStyle='#e0a92a';x.lineWidth=10;x.strokeRect(5,5,502,190);x.textAlign='center';x.fillStyle='#ffe066';x.font='900 54px Nunito,sans-serif';x.fillText(nm,256,70);
 x.fillStyle='#f0abfc';x.font='900 34px Nunito,sans-serif';x.fillText('BOSS · Level '+lv,256,122);x.fillStyle='#bae6fd';x.font='800 28px Nunito,sans-serif';x.fillText('👥 Disarankan party '+party+'+ pemain',256,170);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return new THREE.MeshBasicMaterial({map:t})}
function openAt(x,z,R){for(let r=0;r<40;r+=2)for(let a=0;a<6.28;a+=0.4){const cx=x+Math.cos(a)*r,cz=z+Math.sin(a)*r;let ok=true;for(let rr=2;rr<=R&&ok;rr+=2)for(let b=0;b<6.28&&ok;b+=0.35){const px=cx+Math.cos(b)*rr,pz=cz+Math.sin(b)*rr;if(hit(px,pz)||inPool(px,pz))ok=false}if(ok&&!hit(cx,cz))return[cx,cz]}return[x,z]}
const LAIRS=[];
TIERB.forEach(buatSarang);
function buatSarang(L){const[x,z]=openAt(L.x,L.z,12),d=MT[L.t],g=new THREE.Group();g.position.set(x,0,z);scene.add(g);L.x=x;L.z=z;
 const face=L.face0===undefined?Math.atan2(-x,-z):L.face0;// gerbang menghadap pusat kawasan
 const stone=new THREE.MeshLambertMaterial({color:0x3f4350}),stone2=new THREE.MeshLambertMaterial({color:0x6b7280}),glow=new THREE.MeshBasicMaterial({color:L.c,transparent:true,opacity:.85}),glow2=new THREE.MeshBasicMaterial({color:L.c2,transparent:true,opacity:.35});
 P_(g,cylG(10,10.4,0.3,48),stone,0,0.15,0).receiveShadow=true;
 const r1=new THREE.Mesh(new THREE.RingGeometry(7.4,8,64),glow);r1.rotation.x=-Math.PI/2;r1.position.y=0.32;g.add(r1);
 const r2=new THREE.Mesh(new THREE.RingGeometry(8.9,9.1,64),glow2);r2.rotation.x=-Math.PI/2;r2.position.y=0.32;g.add(r2);
 const sg=new THREE.Mesh(new THREE.CircleGeometry(2.6,6),glow2);sg.rotation.x=-Math.PI/2;sg.position.y=0.33;g.add(sg);
 const cry=[];
 for(let i=0;i<10;i++){const a=face+i/10*Math.PI*2;if(i===0)continue;// celah gerbang
  const px=Math.sin(a)*10.2,pz=Math.cos(a)*10.2;P_(g,cylG(0.45,0.58,4.2,10),stone2,px,2.1,pz,1,1,1,true);P_(g,BOXG,stone,px,4.3,pz,1.2,0.3,1.2);
  const c=P_(g,new THREE.OctahedronGeometry(0.45),new THREE.MeshBasicMaterial({color:i%2?L.c:L.c2}),px,5.1,pz);cry.push(c);const s=glowS(i%2?L.c:L.c2,2.2,0.55);s.position.set(px,5.1,pz);g.add(s);circ.push([x+px,z+pz,0.6])}
 // gerbang
 const gx=Math.sin(face)*10.6,gz=Math.cos(face)*10.6,sx=Math.cos(face),sz=-Math.sin(face);
 [-1,1].forEach(s=>{const px=gx+sx*s*2.6,pz=gz+sz*s*2.6;P_(g,BOXG,stone2,px,3.2,pz,1.1,6.4,1.1,true);P_(g,BOXG,GOLD,px,6.5,pz,1.3,0.3,1.3);circ.push([x+px,z+pz,0.75])});
 const lin=P_(g,BOXG,stone,gx,6.9,gz,6.6,0.7,1.1);lin.rotation.y=face;
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.8),lairSign(L.nm,d.lv,d.party));sign.position.set(gx+Math.sin(face)*0.58,5.35,gz+Math.cos(face)*0.58);sign.rotation.y=face;g.add(sign);
 const sign2=sign.clone();sign2.position.set(gx-Math.sin(face)*0.58,5.35,gz-Math.cos(face)*0.58);sign2.rotation.y=face+Math.PI;g.add(sign2);
 const fl=[];// hiasan sesuai tema
 if(L.t==='ratu'){for(let i=0;i<7;i++){const a=face+0.6+i*0.73,r=8.6,pile=new THREE.Group();pile.position.set(Math.sin(a)*r,0.3,Math.cos(a)*r);g.add(pile);
   for(let k=0;k<6;k++){const m=new THREE.MeshPhongMaterial({color:[0x7dd3fc,0xa7f3d0,0xf9a8d4,0xfde68a][k%4],transparent:true,opacity:.75,shininess:100});const o=P_(pile,cylG(0.12,0.14,0.55,8),m,(Math.random()-.5)*0.9,0.28+(k>3?0.35:0),(Math.random()-.5)*0.9);o.rotation.set(Math.random(),Math.random(),Math.PI/2*Math.random())}}}
 if(L.t==='naga'){for(let i=0;i<4;i++){const a=face+0.9+i*1.3,r=6.2;const p=new THREE.Mesh(new THREE.CircleGeometry(1.4,20),new THREE.MeshBasicMaterial({color:0x65a30d,transparent:true,opacity:.75}));p.rotation.x=-Math.PI/2;p.position.set(Math.sin(a)*r,0.34,Math.cos(a)*r);g.add(p);fl.push(p)}
  for(let i=0;i<6;i++){const a=face+0.4+i*1.0;P_(g,new THREE.DodecahedronGeometry(0.7),stone2,Math.sin(a)*11.6,0.4,Math.cos(a)*11.6,1,0.7,1)}}
 if(L.t==='kaisar'){const smk=[];for(let i=0;i<3;i++){const a=face+Math.PI+(i-1)*0.9,px=Math.sin(a)*12.4,pz=Math.cos(a)*12.4;P_(g,cylG(0.7,0.95,8,12),new THREE.MeshLambertMaterial({color:0x4b5563}),px,4,pz,1,1,1,true);P_(g,new THREE.TorusGeometry(0.72,0.1,6,16),LM2(0xb91c1c),px,7.4,pz).rotation.x=Math.PI/2;circ.push([x+px,z+pz,1]);const o=new THREE.Object3D();o.position.set(px,8.2,pz);g.add(o);smk.push(o)}
  g.userData.smk=smk;for(let i=0;i<16;i++){const a=face+0.35+i*0.37;if(a-face>5.95)break;P_(g,BOXG,IRON,Math.sin(a)*11.2,0.9,Math.cos(a)*11.2,0.12,1.5,0.12)}}
 const lb=label(L.nm,'Sarang Boss · Lv '+d.lv,3.4);lb.position.set(gx,8.6,gz);g.add(lb);
 const m=mkMon(L.t,x-Math.sin(face)*2,z-Math.cos(face)*2,2);m.g.rotation.y=face;m.lair=L;m.verb0=m.verb;
 L.g=g;L.cry=cry;L.fl=fl;L.m=m;L.face=face;LAIRS.push(L)}

/* ---------- animasi sarang (tiap frame) ---------- */
let lairSm=0;
function lairTick(dt,t){lairSm-=dt;const puff=lairSm<=0;if(puff)lairSm=0.28;const p=pl.position;
 LAIRS.forEach(L=>{const near=Math.hypot(L.x-p.x,L.z-p.z)<90;if(!near)return;L.cry.forEach((c,i)=>{c.rotation.y+=dt*1.5;c.position.y=5.1+Math.sin(t/500+i)*0.18});
  L.fl.forEach((f,i)=>{f.material.opacity=0.6+Math.sin(t/300+i)*0.15});
  if(puff&&L.g.userData.smk)L.g.userData.smk.forEach(o=>smokePuff(o,1.6));
  const m=L.m,g=m.g;if(!m.dead){if(g.userData.orb)g.userData.orb.rotation.y+=dt*1.8;if(g.userData.hd&&!(B&&B.m===m))g.userData.hd.rotation.y=Math.sin(t/900)*0.35;if(puff&&g.userData.smk&&g.visible)g.userData.smk.forEach(o=>smokePuff(o,0.9))}
  // ajak membantu party yang sedang bertarung
  const n=partyPeers(m).length;m.verb=n?`Bantu party (${n}) melawan `:m.verb0;m.btn=n?'BANTU':'LAWAN'})}
const _sv=new THREE.Vector3();
function smokePuff(o,s){o.getWorldPosition(_sv);const sp=glowS(0x6b7280,s,0.55);sp.material.blending=THREE.NormalBlending;sp.position.copy(_sv);const v=new THREE.Vector3((Math.random()-.5)*0.6,1.4+Math.random()*0.6,(Math.random()-.5)*0.6);
 fx(sp,2.2,(q,k,dt)=>{q.position.addScaledVector(v,dt);q.scale.setScalar(s*(1+k*2.2));q.material.opacity=0.55*(1-k)})}

/* ---------- PARTY lewat presence ---------- */
window.__fp=()=>B&&B.m.d.tier?{b:B.m.t,s:B.sid,d:Math.round(B.myD),h:Math.round(RS.en/enMax()*100),o:B.over?1:0,j:jobNo(),hl:B.hl}:0;
function partyPeers(m){const out=[];if(window.__ptest)window.__ptest.forEach(q=>{if(q.b===m.t)out.push(q)});if(typeof MP==='undefined'||!MP.av)return out;
 for(const[k,a]of MP.av){const f=a.tgt&&a.tgt.f;if(!f||typeof f!=='object'||f.b!==m.t||f.o)continue;out.push({k:k+':'+String(f.s).slice(0,12),n:a.nick,d:Math.max(0,Math.min(99999,+f.d||0)),h:Math.max(0,Math.min(100,+f.h||0)),j:JOBS[(+f.j|0)-1]||null,hl:Math.max(0,Math.min(99,+f.hl|0))})}return out}
function partyTick(){if(!B||!B.m.d.tier||B.over)return;const m=B.m,seen=new Set();
 for(const q of partyPeers(m)){seen.add(q.k);const o=B.pt.get(q.k);
  if(!o){B.pt.set(q.k,{n:(q.j?q.j.ic+' ':'')+q.n,d:q.d,h:q.h,hl:q.hl||0,live:true});blog(`🤝 <b>${esc(q.n)}</b> bergabung dalam party!`);SFX.magic&&SFX.magic();bUI();continue}
  o.live=true;o.h=q.h;if((q.hl||0)>o.hl){o.hl=q.hl;const e=Math.round(enMax()*0.15);addEn(e);healFX(pl.position);SFX.magic();floatTxt('+'+e+' ⚡','#4ade80');blog(`💚 <b>${esc(q.n)}</b> memulihkan energimu: +${e}`)}if(q.d>o.d){const dl=q.d-o.d;o.d=q.d;const pos=monPos();floatTxt(`${q.n} -${dl}`,'#f9a8d4',new THREE.Vector3(pos.x+(Math.random()-.5)*1.5,pos.y-1.2,pos.z),1);impactFX(pos,0xf9a8d4,0.8);if(MA&&MA.k!=='atk'&&MA.k!=='die')MA={k:'hit',t:0,kb:0.4};SFX.hit()}}
 for(const[k,o]of B.pt)if(!seen.has(k)&&o.live){o.live=false}
 syncHP();bUI()}
function syncHP(){if(!B)return;let s=B.myD;for(const o of B.pt.values())s+=o.d;B.hp=Math.max(0,Math.round(B.mx-s))}
function partyN(){if(!B)return 1;let n=1;for(const o of B.pt.values())if(o.live)n++;return n}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);

/* ---------- anak buah boss ---------- */
function mkMins(m){const d=m.d,list=[];if(!d.min)return list;for(let i=0;i<d.minN;i++)list.push(mkMin(m,i,false));return list}
function minSpot(m,i){const g=m.g.position,dx=B.px-g.x,dz=B.pz-g.z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l,sx=uz,sz=-ux;
 const lane=[[-1,1.4],[1,1.4],[-1.9,-0.4],[1.9,-0.4]][i%4];return[g.x+ux*(2.2+lane[1])+sx*lane[0]*3.2,g.z+uz*(2.2+lane[1])+sz*lane[0]*3.2]}
function mkMin(m,i,summon){const d=m.d,g=monMesh(d.min);g.scale.multiplyScalar(0.72);const[x,z]=minSpot(m,i);g.position.set(x,0,z);scene.add(g);
 const o={i,t:d.min,n:MT[d.min].n,g,hp:d.minHp,mx:d.minHp,atk:d.minAtk,x,z,dead:false,fl:0,a:{k:'spawn',t:0}};
 burst(x,1,z,14,0xa855f7,3);shockFX(x,z,0xa855f7,0.6);if(summon)floatTxt('+ '+o.n,'#d8b4fe',new THREE.Vector3(x,2.4,z),1);return o}
function minPos(o){return new THREE.Vector3(o.g.position.x,(o.g.userData.h||1.5)*0.72*0.5,o.g.position.z)}
function minsAlive(){return B&&B.mins?B.mins.filter(o=>!o.dead):[]}
function pickTgt(){const al=minsAlive();if(B.tgt===-2||!al.length)return null;const sel=B.mins[B.tgt];if(sel&&!sel.dead)return sel;return al[0]}
function aimPos(){return B&&B.aim?minPos(B.aim):monPos()}
function dmgMin(o,d,crit,col=0xffffff){if(!o||o.dead)return;o.hp-=d;const q=minPos(o);floatTxt((crit?'KRITIS -':'-')+d,crit?'#ffd23f':'#ffffff',new THREE.Vector3(q.x,q.y+1.2,q.z),crit?1.3:1);impactFX(q,col,crit?1.2:0.8);
 o.a={k:'hit',t:0};flashMon(o,0.12);HS=Math.max(HS,0.05);SHK=Math.max(SHK,0.2);
 if(o.hp<=0){o.dead=true;o.a={k:'die',t:0};setTimeout0(0.5,()=>{burst(q.x,q.y,q.z,18,0x86efac,4);shockFX(q.x,q.z,0x86efac,0.7);coinsFX(q,2)});addKoin(3,true);if(B.tgt===o.i)B.tgt=-1;blog(`💥 <b>${o.n}</b> (anak buah) tumbang!${minsAlive().length?'':' Perisai boss <b>hancur</b>!'}`);if(!minsAlive().length)banner('🛡️ PERISAI HANCUR!','b')}
 bUI()}
function minTick(dt){if(!B||!B.mins)return;const p=pl.position;B.mins.forEach(o=>{const g=o.g,b=g.userData.body;if(!g.parent)return;o.a.t+=HS>0?dt*0.05:dt;const k=o.a.t;
 if(o.fl>0){o.fl-=dt;if(o.fl<=0)flashMon(o,0)}
 const dx=p.x-o.x,dz=p.z-o.z,dl=Math.hypot(dx,dz)||1,ux=dx/dl,uz=dz/dl;let off=0,y=0,s=1;
 if(o.a.k==='spawn'){s=Math.min(1,k/0.4);y=(1-s)*1.2;if(k>0.4)o.a.k='idle'}
 else if(o.a.k==='hit'){off=-Math.sin(Math.min(1,k/0.3)*Math.PI)*0.6;if(k>0.3)o.a.k='idle'}
 else if(o.a.k==='atk'){if(k<0.25)off=-k/0.25*0.3;else if(k<0.45){const u=(k-0.25)/0.2;off=-0.3+u*(dl-1.0+0.3);y=Math.sin(u*Math.PI)*0.4}else if(k<0.8){off=(dl-1.0)*(1-(k-0.45)/0.35)}else o.a.k='idle'}
 else if(o.a.k==='die'){const u=Math.min(1,k/0.5);s=Math.max(0.01,1-u);g.rotation.y+=dt*18;y=u*1.2;if(u>=1){scene.remove(g)}}
 else{y=g.userData.float?0.2+Math.sin(FT_*3+o.i)*0.12:0;const sq=Math.sin(FT_*6+o.i);if(b&&!g.userData.float)b.scale.set(1+sq*0.05,1-sq*0.07,1+sq*0.05)}
 g.position.set(o.x+ux*off,y,o.z+uz*off);if(o.a.k!=='die')g.rotation.y=Math.atan2(dx,dz);if(b&&(o.a.k==='spawn'||o.a.k==='die'))b.scale.setScalar(s);else if(b&&o.a.k!=='idle')b.scale.set(1,1,1)})}
function minsClear(){if(!B||!B.mins)return;B.mins.forEach(o=>{scene.remove(o.g)});B.mins=[]}
