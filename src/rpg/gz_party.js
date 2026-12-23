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
 {t:'ratu',x:-17,z:-16,nm:'Rawa Plastik',c:0x22d3ee,c2:0xf472b6,where:'di lapangan parkir utara'},
 {t:'naga',x:182,z:-76,nm:'Lembah Limbah',c:0x84cc16,c2:0x7c3aed,where:'Kota Petualang, selatan Arena'},
 {t:'kaisar',x:61,z:155,nm:'Benteng Asap',c:0xf97316,c2:0x9ca3af,where:'ujung timur halaman selatan, setelah Masjid Jami'}];
ACH.push(['ratu','Penakluk Ratu Plastik','🎐','Kalahkan Ratu Plastik',()=>(RS.st.b_ratu||0)>=1],
 ['naga','Pemburu Naga Limbah','🐉','Kalahkan Naga Limbah',()=>(RS.st.b_naga||0)>=1],
 ['kaisar','Pahlawan Udara Bersih','🏭','Kalahkan Kaisar Asap',()=>(RS.st.b_kaisar||0)>=1],
 ['party','Kompak Selalu','🤝','Menang melawan boss bersama party',()=>(RS.st.party||0)>=1]);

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
  });bantuTanda(dt)}
const _sv=new THREE.Vector3();
function smokePuff(o,s){o.getWorldPosition(_sv);const sp=glowS(0x6b7280,s,0.55);sp.material.blending=THREE.NormalBlending;sp.position.copy(_sv);const v=new THREE.Vector3((Math.random()-.5)*0.6,1.4+Math.random()*0.6,(Math.random()-.5)*0.6);
 fx(sp,2.2,(q,k,dt)=>{q.position.addScaledVector(v,dt);q.scale.setScalar(s*(1+k*2.2));q.material.opacity=0.55*(1-k)})}

/* ---------- PARTY lewat presence ---------- */
// semua musuh bisa dilawan bersama; kunci v4 supaya tidak tercampur dengan versi lama yang darah monsternya berbeda
const kunci=m=>m.kc||(m.kc=m.d.train?'':'4'+(m.d.boss?m.t:'m'+MONS.indexOf(m)));
const ikut=()=>[...B.pt.values()].reduce((s,o)=>s+(o.npc?o.d:0),0);
window.__fp=()=>B&&!B.D&&!B.m.d.train?{b:kunci(B.m),s:B.sid,d:Math.round(B.myD+ikut()),h:Math.round(RS.en/enMax()*100),o:B.over?1:0,j:jobNo(),hl:B.hl}:0;
function partyPeers(m){const out=[];if(window.__ptest)window.__ptest.forEach(q=>{if(q.b===kunci(m))out.push(q)});if(typeof MP==='undefined'||!MP.av)return out;
 for(const[k,a]of MP.av){const f=a.tgt&&a.tgt.f;if(!f||typeof f!=='object'||f.b!==kunci(m))continue;const id=k+':'+String(f.s).slice(0,12);if(f.o&&!(B&&B.m===m&&B.pt.has(id)))continue;// teman yang sudah selesai: pukulan terakhirnya tetap dihitung
  out.push({k:id,o:!!f.o,n:a.nick,d:Math.max(0,Math.min(99999,+f.d||0)),h:Math.max(0,Math.min(100,+f.h||0)),j:JOBS[(+f.j|0)-1]||null,hl:Math.max(0,Math.min(99,+f.hl|0))})}return out}
function partyTick(){if(!B||B.D||B.m.d.train||B.over)return;const m=B.m,seen=new Set();
 for(const q of partyPeers(m)){seen.add(q.k);const o=B.pt.get(q.k);
  if(!o){B.pt.set(q.k,{n:(q.j?q.j.ic+' ':'')+q.n,d:q.d,h:q.h,hl:q.hl||0,live:true});blog(`🤝 <b>${esc(q.n)}</b> bergabung dalam party!`);SFX.magic&&SFX.magic();bUI();continue}
  o.live=!q.o;o.h=q.h;if((q.hl||0)>o.hl){o.hl=q.hl;const e=Math.round(enMax()*0.15);addEn(e);healFX(pl.position);SFX.magic();floatTxt('+'+e+' ⚡','#4ade80');blog(`💚 <b>${esc(q.n)}</b> memulihkan energimu: +${e}`)}if(q.d>o.d){const dl=q.d-o.d;o.d=q.d;const pos=monPos();floatTxt(`${q.n} -${dl}`,'#f9a8d4',new THREE.Vector3(pos.x+(Math.random()-.5)*1.5,pos.y-1.2,pos.z),1);impactFX(pos,0xf9a8d4,0.8);if(MA&&MA.k!=='atk'&&MA.k!=='die')MA={k:'hit',t:0,kb:0.4};SFX.hit()}}
 for(const[k,o]of B.pt)if(!o.npc&&!seen.has(k)&&o.live){o.live=false}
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
 o.a={k:'hit',t:0};flashMon(o,0.18);
 if(o.hp<=0){o.dead=true;o.a={k:'die',t:0};setTimeout0(0.5,()=>{burst(q.x,q.y,q.z,18,0x86efac,4);shockFX(q.x,q.z,0x86efac,0.7);coinsFX(q,2)});addKoin(1,true);if(B.tgt===o.i)B.tgt=-1;blog(`💥 <b>${o.n}</b> (anak buah) tumbang!${minsAlive().length?'':' Perisai boss <b>hancur</b>!'}`);if(!minsAlive().length)banner('🛡️ PERISAI HANCUR!','b')}
 bUI()}
function minTick(dt){if(!B||!B.mins)return;const p=pl.position;B.mins.forEach((o,i)=>{const g=o.g,b=g.userData.body;if(!g.parent)return;if(g.userData.gerak)g.userData.gerak(FT_*1000+i*700);o.a.t+=HS>0?dt*0.05:dt;const k=o.a.t;
 if(o.fl>0){o.fl-=dt;if(o.fl<=0)flashMon(o,0)}
 const dx=p.x-o.x,dz=p.z-o.z,dl=Math.hypot(dx,dz)||1,ux=dx/dl,uz=dz/dl;let off=0,y=0,s=1,r=null;
 if(o.a.k==='spawn'){s=Math.min(1,k/0.4);y=(1-s)*1.2;if(k>0.4)o.a.k='idle'}
 else if(o.a.k==='hit'||o.a.k==='atk'){if(o.a.k==='atk'&&!o.a.g)o.a.g=['terjang','hentak','putar'][o.i%3];o.g_=o.g_||{g,ph:i*1.7,d:{}};r=gerakMon(o.g_,o.a,o.a.k==='atk'?k*1.9:k,dl-1);off=r.off;y=r.yy}
 else if(o.a.k==='die'){const u=Math.min(1,k/0.5);s=Math.max(0.01,1-u);g.rotation.y+=dt*2.5;y=u*0.5;if(u>=1){scene.remove(g)}}
 else{o.g_=o.g_||{g,ph:i*1.7,d:{}};r=gerakMon(o.g_,o.a,k,1);y=g.userData.float?0.2+Math.sin(FT_*3+o.i)*0.12:0;const sq=Math.sin(FT_*6+o.i);if(b&&!g.userData.float)b.scale.set(1+sq*0.05,1-sq*0.07,1+sq*0.05)}
 off=luwes(o.hl||(o.hl={}),{off},['off'],dt,14).off;
 g.position.set(o.x+ux*off,y,o.z+uz*off);if(o.a.k!=='die')g.rotation.y=Math.atan2(dx,dz);if(b&&(o.a.k==='spawn'||o.a.k==='die'))b.scale.setScalar(s);else if(b&&r&&o.a.k!=='idle')b.scale.set(r.sxz,r.sy,r.sxz);if(r&&o.a.k!=='spawn'&&o.a.k!=='die')pasangMon(g,luwes(o.hr||(o.hr={}),r,['rx','ry','rz','ln','lb'],dt,16))})}
function minsClear(){if(!B||!B.mins)return;B.mins.forEach(o=>{scene.remove(o.g)});B.mins=[]}
