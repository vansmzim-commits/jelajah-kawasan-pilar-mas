/* =====================================================================
   PELIHARAAN v1.3 — pet diberi makan, ikut berpetualang, membantu
   menyerang monster. Pet kecil mengikuti; pet besar bisa ditunggangi.
   ===================================================================== */
const PETS=[
 {id:'mochi',n:'Mochi',sp:'Kucing',ic:'🐱',big:false,h:0,lv:1,atk:3,d:'Kucing oranye kesayangan Adela. Lincah mencakar monster.'},
 {id:'bobo',n:'Bobo',sp:'Anjing',ic:'🐶',big:false,h:180,lv:3,atk:4,stun:0.12,d:'Anjing setia. Gonggongannya bisa bikin monster pusing (12%).'},
 {id:'poni',n:'Pelangi',sp:'Kuda Poni',ic:'🐴',big:true,h:650,lv:8,atk:6,spd:1.55,ry:0.95,d:'Kuda poni berponi pelangi. Bisa ditunggangi: lari 55% lebih cepat tanpa menguras energi.'},
 {id:'dino',n:'Dodo',sp:'Dino Hijau',ic:'🦖',big:true,h:1500,lv:15,atk:10,spd:1.75,ry:1.25,d:'Dinosaurus jinak yang kuat. Bisa ditunggangi dan menyeruduk monster dengan keras.'}];
const PETBY=Object.fromEntries(PETS.map(p=>[p.id,p]));
const FOODH=12;// harga 1 makanan pet
if(!RS.pets||typeof RS.pets!=='object')RS.pets={own:['mochi'],act:'mochi',food:3,st:{}};
PETS.forEach(p=>{if(!RS.pets.st[p.id])RS.pets.st[p.id]={kn:80,ak:0}});
const petP=()=>PETBY[RS.pets.act]||PETS[0],petS=()=>RS.pets.st[RS.pets.act],akLv=id=>Math.min(10,1+Math.floor((RS.pets.st[id]||{ak:0}).ak/60));
const petAtk=()=>{const p=petP();return p.atk+akLv(p.id)*1.5+Math.floor(RS.lv/4)};
var CATON=true;// kucing Mochi bawaan dipakai bila pet aktif = mochi

/* ---------- model pet baru ---------- */
function petMesh(id){const g=new THREE.Group();g.userData.nc=true;const body=new THREE.Group();g.add(body);const legs=[];let head,tail;
 const M=c=>new THREE.MeshLambertMaterial({color:c}),leg=(par,x,y,z,len,r,c,foot)=>{const pv=new THREE.Group();pv.position.set(x,y,z);par.add(pv);P_(pv,cylG(r,r*0.9,len,8),M(c),0,-len/2,0,1,1,1,true);if(foot)P_(pv,sphG(r*1.25,8,6),M(foot),0,-len,0.02,1,0.7,1.3);legs.push(pv);return pv};
 if(id==='bobo'){const br=0x9a6233,wt=0xf5efe4,dk=0x5b3a1e;body.position.y=0.4;P_(body,sphG(1,14,10),M(br),0,0,0,0.24,0.22,0.4,true);P_(body,sphG(1,12,8),M(wt),0,-0.06,0.08,0.17,0.15,0.3);
  head=new THREE.Group();head.position.set(0,0.22,0.38);body.add(head);P_(head,sphG(1,14,10),M(br),0,0,0,0.2,0.19,0.19,true);P_(head,sphG(1,10,8),M(wt),0,-0.06,0.14,0.11,0.09,0.12);P_(head,sphG(0.05,8,6),M(0x111111),0,-0.02,0.26);
  [-1,1].forEach(s=>{const e=P_(head,BOXG,M(dk),s*0.17,-0.02,-0.02,0.07,0.22,0.12);e.rotation.z=s*0.35;P_(head,sphG(0.035,8,6),eyeK,s*0.08,0.05,0.16);P_(head,sphG(0.012,6,4),eyeW,s*0.072,0.065,0.19)});
  P_(head,BOXG,M(0xdc2626),0,-0.16,0.02,0.3,0.05,0.26);P_(head,sphG(0.04,8,6),GOLD,0,-0.2,0.15);
  tail=new THREE.Group();tail.position.set(0,0.1,-0.38);body.add(tail);P_(tail,cylG(0.04,0.03,0.3,6),M(br),0,0.15,0).rotation.x=0;tail.rotation.x=-0.6;
  [[0.12,0.24],[-0.12,0.24],[0.12,-0.24],[-0.12,-0.24]].forEach(([x,z])=>leg(g,x,0.36,z,0.34,0.05,br,wt));g.userData.h=0.9}
 else if(id==='poni'){const wt=0xfafafa,ho=0x6b4f3a;body.position.y=1.05;P_(body,sphG(1,16,12),M(wt),0,0,0,0.42,0.4,0.8,true);
  const nk=new THREE.Group();nk.position.set(0,0.25,0.62);body.add(nk);P_(nk,cylG(0.18,0.24,0.75,10),M(wt),0,0.3,0.1).rotation.x=0.55;
  head=new THREE.Group();head.position.set(0,0.65,0.45);nk.add(head);P_(head,BOXG,M(wt),0,0,0.12,0.3,0.3,0.55,true);P_(head,BOXG,M(0xf9c5d1),0,-0.06,0.4,0.26,0.2,0.08);
  [-1,1].forEach(s=>{P_(head,coneG(0.06,0.18,6),M(wt),s*0.1,0.22,-0.05);P_(head,sphG(0.05,8,6),eyeK,s*0.16,0.06,0.18);P_(head,sphG(0.018,6,4),eyeW,s*0.17,0.08,0.21)});
  const RB=[0xef4444,0xf97316,0xfacc15,0x22c55e,0x3b82f6,0xa855f7];RB.forEach((c,i)=>{P_(nk,BOXG,M(c),0,0.72-i*0.1,-0.05-i*0.08,0.06,0.12,0.16).rotation.x=0.5;P_(head,BOXG,M(c),(i-2.5)*0.03,0.2,0.18+((i%2)*0.02),0.04,0.05,0.12)});
  tail=new THREE.Group();tail.position.set(0,0.15,-0.78);body.add(tail);RB.forEach((c,i)=>{const t=P_(tail,BOXG,M(c),(i-2.5)*0.035,-0.3,-0.05,0.05,0.6,0.05);t.rotation.x=0.25});tail.rotation.x=0.4;
  // pelana
  P_(body,cylG(0.44,0.44,0.5,14,true),M(0xb91c1c),0,0.2,-0.02,1,0.5,1).rotation.z=Math.PI/2;P_(body,BOXG,GOLD,0,0.38,-0.02,0.5,0.06,0.46);
  [[0.22,0.5],[-0.22,0.5],[0.22,-0.5],[-0.22,-0.5]].forEach(([x,z])=>leg(g,x,0.82,z,0.82,0.08,wt,ho));g.userData.h=1.9}
 else if(id==='dino'){const gr=0x4ade80,yl=0xfde68a,or=0xf97316;body.position.y=1.25;P_(body,sphG(1,16,12),M(gr),0,0,0,0.6,0.55,0.9,true);P_(body,sphG(1,12,10),M(yl),0,-0.12,0.25,0.45,0.42,0.6);
  head=new THREE.Group();head.position.set(0,0.55,0.95);body.add(head);P_(head,sphG(1,14,12),M(gr),0,0,0,0.42,0.36,0.5,true);P_(head,BOXG,M(gr),0,-0.12,0.35,0.5,0.22,0.4);P_(head,BOXG,M(0xffffff),0,-0.22,0.52,0.38,0.05,0.06);
  [-1,1].forEach(s=>{P_(head,sphG(0.1,10,8),eyeW,s*0.2,0.12,0.3);P_(head,sphG(0.055,8,6),eyeK,s*0.21,0.13,0.38)});
  for(let i=0;i<6;i++)P_(body,coneG(0.12,0.3,4),M(or),0,0.5-Math.abs(i-1.5)*0.05,0.55-i*0.28).rotation.x=-0.2;
  tail=new THREE.Group();tail.position.set(0,-0.05,-0.82);body.add(tail);let par=tail;for(let i=0;i<4;i++){const t=new THREE.Group();t.position.set(0,0,i?-0.32:0);par.add(t);P_(t,sphG(0.28-i*0.055,10,8),M(gr),0,0,-0.15,1,0.9,1.3);if(i<3)P_(t,coneG(0.08,0.2,4),M(or),0,0.22-i*0.05,-0.15);par=t}tail.rotation.x=0.15;
  [-1,1].forEach(s=>{const a=P_(body,cylG(0.07,0.06,0.35,6),M(gr),s*0.4,-0.05,0.7);a.rotation.x=0.9});
  P_(body,cylG(0.62,0.62,0.55,14,true),M(0x2563eb),0,0.35,-0.05,1,0.5,1).rotation.z=Math.PI/2;P_(body,BOXG,GOLD,0,0.55,-0.05,0.6,0.06,0.5);
  [[0.34,0.25],[-0.34,0.25],[0.34,-0.35],[-0.34,-0.35]].forEach(([x,z],i)=>leg(g,x,0.95,z,0.95,i<2?0.12:0.16,gr,yl));g.userData.h=2.4}
 const P=PETBY[id];const lb=label(P.n,P.sp+(P.big?' · bisa ditunggangi':' · peliharaanmu'),2.2);lb.position.y=(g.userData.h||1)+0.45;g.add(lb);
 return {g,body,legs,head,tail,lb,ph:0,stuck:0}}
const PETO={};// mesh pet yang sudah dibuat
function petObj(){const id=RS.pets.act;if(id==='mochi')return{g:CAT.g,body:CAT.body,legs:CAT.legs,head:CAT.head,tail:Array.isArray(CAT.tail)?CAT.tail[0]:CAT.tail,cat:true};if(!PETO[id]){PETO[id]=petMesh(id);scene.add(PETO[id].g);const p=pl.position;PETO[id].g.position.set(p.x+1.5,0,p.z+1.5)}return PETO[id]}
function petShowOnly(){const id=RS.pets.act;CATON=PET_ON&&id==='mochi';CAT.g.visible=CATON;for(const k in PETO)PETO[k].g.visible=PET_ON&&k===id&&!RIDE.on?true:(k===id&&RIDE.on);if(!PET_ON&&RIDE.on)rideOff()}

/* ---------- ikut berjalan (pet selain Mochi) ---------- */
// pl = badan pemilik pet, big = ukuran pet; dipakai juga untuk pet pemain lain
function petFollow(o,dt,t,pl=DIRI.root,big=petP().big){const g=o.g,p=pl.position,side=Math.sin(pl.rotation.y+1.9),back=Math.cos(pl.rotation.y+1.9);
 const tx=p.x+side*(big?2.4:1.5),tz=p.z+back*(big?2.4:1.5),dx=tx-g.position.x,dz=tz-g.position.z,d=Math.hypot(dx,dz),dp=Math.hypot(p.x-g.position.x,p.z-g.position.z);
 if(dp>28){const a=pl.rotation.y+Math.PI;for(const r of[2.5,3.5,4.5]){const nx=p.x+Math.sin(a)*r,nz=p.z+Math.cos(a)*r;if(!hit(nx,nz)&&!inPool(nx,nz)){g.position.set(nx,0,nz);break}}}
 let mv=0;if(d>0.6&&dp>(big?2.6:1.7)){const sp=Math.min(16,Math.max(2.2,d*2.6))*dt,m=Math.min(sp,d),vx=dx/d*m,vz=dz/d*m,ok=(x,z)=>!hit(x,z)&&!inPool(x,z);let nx=g.position.x,nz=g.position.z;
  if(ok(nx+vx,nz+vz)){nx+=vx;nz+=vz}else if(ok(nx+vx,nz))nx+=vx;else if(ok(nx,nz+vz))nz+=vz;
  if(nx!==g.position.x||nz!==g.position.z){mv=m/dt;g.position.x=nx;g.position.z=nz;let r=Math.atan2(vx,vz)-g.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r));g.rotation.y+=r*Math.min(1,dt*10)}
  else if(dp>9&&o.stuck>1.5){g.position.set(p.x-Math.sin(pl.rotation.y)*2,0,p.z-Math.cos(pl.rotation.y)*2);o.stuck=0}o.stuck=mv?0:o.stuck+dt}
 else{let r=Math.atan2(p.x-g.position.x,p.z-g.position.z)-g.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r));g.rotation.y+=r*Math.min(1,dt*3)}
 g.position.y=groundAt(g.position.x,g.position.z,p.y+0.5);petAnim(o,dt,t,mv,big)}
function petAnim(o,dt,t,mv,big=petP().big){o.ph+=mv*dt*(big?2.6:5.5);const a=mv>0.3?Math.min(1,mv/4):0;
 o.legs.forEach((l,i)=>{l.rotation.x=Math.sin(o.ph+(i%2?Math.PI:0)+(i>1?Math.PI/2:0))*0.7*a});
 if(o.body&&!o.cat)o.body.position.y=(o.body.userData.y0??(o.body.userData.y0=o.body.position.y))+Math.abs(Math.sin(o.ph))*0.06*a;
 if(o.tail)o.tail.rotation.y=Math.sin(t/(a?120:400))*0.35;if(o.head&&!o.cat)o.head.rotation.x=Math.sin(t/700)*0.08}

/* ---------- menunggang ---------- */
const RIDE={on:false};window.__ride=false;
function rideOn(){const P=petP(),s=petS();if(!P.big||!PET_ON)return;if(s.kn<20){toast(P.ic+' '+P.n+' lapar','Beri makan dulu sebelum ditunggangi (🎒 Tas → 🐾 Peliharaan)');SFX.fail();return}
 if(B||DRIVE||FLY||ACT)return;RIDE.on=true;window.__ride=true;{const o=petObj();o.g.visible=true;if(o.lb)o.lb.visible=false}SFX.pet(P.id);const p=pl.position;burst(p.x,1,p.z,14,0xffd23f,3);toast(P.ic+' Naik '+P.n+'!','Lari lebih cepat tanpa menguras energi. Tekan Turun untuk berhenti.');rideBtnR()}
function rideOff(){if(!RIDE.on)return;RIDE.on=false;window.__ride=false;{const o=PETO[RS.pets.act];if(o&&o.lb)o.lb.visible=true}if(AD)AD.m.position.y=0;bd.position.y=0;const L=bd.userData.limbs||[];if(L[0])L[0].rotation.x=0;if(L[1])L[1].rotation.x=0;
 const o=PETO[RS.pets.act];if(o){const p=pl.position,a=pl.rotation.y+Math.PI/2;o.g.position.set(p.x+Math.sin(a)*1.8,0,p.z+Math.cos(a)*1.8);if(hit(o.g.position.x,o.g.position.z))o.g.position.set(p.x,0,p.z)}rideBtnR()}
// pose duduk di punggung pet setinggi h
function poseNaik({root,AD,bd},h){if(AD&&AD.m.visible){AD.m.position.y=h;root.updateMatrixWorld(true);const right=new THREE.Vector3(Math.cos(root.rotation.y),0,-Math.sin(root.rotation.y));
  for(const[n,a]of[['thigh_l',-1.25],['thigh_r',-1.25],['calf_l',1.35],['calf_r',1.35]])boneRot(tulang(AD,n),right,a)}
 else{bd.position.y=h;const L=bd.userData.limbs||[];if(L[0])L[0].rotation.x=-1.3;if(L[1])L[1].rotation.x=-1.3}}
function rideTick(dt,t,moving){const o=petObj(),P=petP();if(!RIDE.on||!o||o.cat)return;
 if(inPool(pl.position.x,pl.position.z)||DRIVE||FLY||ACT){rideOff();return}
 const g=o.g,p=pl.position;g.position.set(p.x,p.y,p.z);g.rotation.y=pl.rotation.y;petAnim(o,dt,t,moving?9:0);
 const h=P.ry+(o.body.position.y-o.body.userData.y0||0);poseNaik(DIRI,h)}

/* ---------- ikut bertarung ---------- */
function petCanHelp(){if(!PET_ON||!B||B.m.d.train)return false;return petS().kn>=20}
function petBattleStart(){if(RIDE.on)rideOff();if(!PET_ON){CAT.g.visible=false;return}const o=petObj();CATON=false;o.g.visible=true;
 const sx=-Math.cos(B.face)*B.side,sz=Math.sin(B.face)*B.side,big=petP().big;let x=B.px+sx*(big?2.4:1.5)-Math.sin(B.face)*0.3,z=B.pz+sz*(big?2.4:1.5)-Math.cos(B.face)*0.3;
 if(hit(x,z)){x=B.px-sx*(big?2.4:1.5);z=B.pz-sz*(big?2.4:1.5)}o.g.position.set(x,0,z);o.g.rotation.y=B.face;B.pet={x,z,o,k:null,t:0};if(o.lb)o.lb.visible=false;if(o.cat&&CAT.lb)CAT.lb.visible=false}
function petBattleEnd(){const o=PET_ON?petObj():null;if(o&&o.lb)o.lb.visible=true;if(CAT.lb)CAT.lb.visible=true;petShowOnly()}
function petStrike(done){const P=petP(),s=petS(),bp=B.pet;if(!bp){done();return}const tg=pickTgt(),to=tg?minPos(tg):monPos();bp.k='atk';bp.t=0;bp.to=to;bp.tg=tg;
 SFX.pet(P.id);
 setTimeout0(0.42,()=>{if(!B)return;SFX.hit();const d=roll(petAtk()*pBoost());if(tg&&!tg.dead){dmgMin(tg,d,false,0xfbbf24)}else{const got=dmgMon(d,false,0xfbbf24,0.9);if(P.stun&&Math.random()<P.stun&&B.hp>0){B.stun=true;floatTxt('💫 PUSING','#fde68a')}}
  floatTxt(P.ic+' '+P.n,'#fde68a',to.clone().add(new THREE.Vector3(0,0.9,0)),0.9);s.ak+=3;s.kn=Math.max(0,s.kn-1);blog(`${P.ic} <b>${P.n}</b> ${P.big?'menyeruduk':'mencakar'}${tg?' '+tg.n:''}: <b>-${d}</b>`)});
 setTimeout0(0.95,done)}
function petBattleTick(dt){const bp=B&&B.pet;if(!bp)return;const g=bp.o.g;g.visible=true;
 if(bp.k==='atk'){bp.t+=dt;const k=bp.t;let u=0;if(k<0.18)u=-0.15*(k/0.18);else if(k<0.42)u=(k-0.18)/0.24;else if(k<0.85)u=1-(k-0.42)/0.43;else{bp.k=null;u=0}
  const tx=bp.to.x-(bp.to.x-bp.x)*0.25,tz=bp.to.z-(bp.to.z-bp.z)*0.25;g.position.set(bp.x+(tx-bp.x)*Math.max(0,u),Math.max(0,Math.sin(Math.max(0,u)*Math.PI))*0.5,bp.z+(tz-bp.z)*Math.max(0,u));g.rotation.y=Math.atan2(bp.to.x-bp.x,bp.to.z-bp.z);
  petAnim(bp.o.cat?{legs:bp.o.legs,tail:bp.o.tail,ph:FT_*12}:bp.o,dt,FT_*1000,u>0&&u<1?8:0)}
 else{g.position.set(bp.x,0,bp.z);const m=B.m;g.rotation.y=Math.atan2(m.bx-bp.x,m.bz-bp.z);if(bp.o.tail)bp.o.tail.rotation.y=Math.sin(FT_*6)*0.4}}

/* ---------- lapar & HUD ---------- */
let petT=0,hungryTold=false;
function petTick(dt,t,moving){if(!started)return;const s=petS();
 if(PET_ON&&playing){petT+=dt;if(petT>=20){petT=0;s.kn=Math.max(0,s.kn-1);if(s.kn<20&&!hungryTold){hungryTold=true;const P=petP();toast(P.ic+' '+P.n+' lapar!','Beri makan di 🎒 Tas → 🐾 Peliharaan supaya mau ikut bertarung')}if(s.kn>=20)hungryTold=false;petHud()}}
 if(B){petBattleTick(dt);return}
 if(!PET_ON)return;const id=RS.pets.act;
 if(id!=='mochi'){const o=petObj();if(RIDE.on)rideTick(dt,t,moving);else petFollow(o,dt,t)}}
const PH=document.createElement('div');PH.id='petHud';$('hud').appendChild(PH);
function petHud(){const P=petP(),s=petS();PH.style.display=PET_ON?'':'none';PH.innerHTML=`${P.ic} <span class="nm">${P.n}</span> · 🍖 <span class="${s.kn<20?'lo':''}">${Math.round(s.kn)}%</span> · ❤️ Akrab ${akLv(P.id)}`;rideBtnR()}
{const st=document.createElement('style');st.textContent=`#petHud{order:5;font-size:11px;margin-top:4px;color:#fde68a;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#petHud .lo{color:#fca5a5}#petHud .nm{color:#fff}
#rideBtn{position:fixed;color:#fff;cursor:pointer;display:none!important;background:linear-gradient(135deg,#7c3aed,#db2777)!important;border-color:#fbcfe8!important}#rideBtn.show{display:flex!important}
body:not(.touch) #rideBtn{right:12px!important;top:376px!important}body.touch #rideBtn{top:124px;right:348px}
@media (orientation:portrait){body.touch #rideBtn{top:460px!important;right:12px!important}}
@media (max-height:430px){#petHud{font-size:10px;margin-top:2px}body.touch #rideBtn{top:8px!important;right:388px!important;width:40px!important;height:40px!important}}
@media (max-height:430px) and (max-width:620px){body.touch #rideBtn{right:300px!important}}
body.inbattle #rideBtn{display:none!important}`;document.head.appendChild(st)}
const RB=document.createElement('button');RB.id='rideBtn';RB.type='button';RB.className='card ibtn';RB.innerHTML='<i>🐴</i><span>Naik</span>';document.body.appendChild(RB);
RB.addEventListener('pointerdown',e=>e.stopPropagation());RB.addEventListener('click',e=>{e.stopPropagation();RIDE.on?rideOff():rideOn()});
addEventListener('keydown',e=>{const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA')return;if(e.code==='KeyR'&&started&&!B&&!PANEL&&!dlgOpen){RIDE.on?rideOff():rideOn()}});
function rideBtnR(){const P=petP();RB.classList.toggle('show',!!(PET_ON&&P.big&&started));RB.querySelector('i').textContent=P.ic;RB.querySelector('span').textContent=RIDE.on?'Turun':'Naik';RB.setAttribute('aria-label',RIDE.on?'Turun dari '+P.n:'Naik '+P.n)}

/* ---------- panel 🐾 Peliharaan ---------- */
function pPet(){const P=petP(),s=petS(),f=RS.pets.food;
 let h=`<p class="s">🍖 Makanan pet: <b>${f}</b> · 🪙 Koinmu: <b>${RS.koin}</b>. Pet yang kenyang (≥20%) ikut membantu menyerang setiap giliranmu. Makin akrab, makin kuat!</p>
 <div class="it"><span class="ic">🍖</span><span class="tx"><b>Makanan Pet</b><small>Kenyang +35%, akrab naik. 🪙${FOODH} per bungkus.</small></span><span style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end"><button class="rbtn" data-a="petfood" data-v="1" ${RS.koin<FOODH?'disabled':''}>Beli 1</button><button class="rbtn" data-a="petfood" data-v="5" ${RS.koin<FOODH*5?'disabled':''}>Beli 5 · 🪙${FOODH*5}</button></span></div>
 <h3>Pet yang sedang ikut</h3><div class="it on"><span class="ic">${P.ic}</span><span class="tx"><b>${P.n} · ${P.sp}${PET_ON?'':' (disembunyikan)'}</b>
 <small>🍖 Kenyang ${Math.round(s.kn)}%</small><div class="rb"><i style="width:${s.kn}%;${s.kn<20?'background:#ef4444':''}"></i></div>
 <small>❤️ Akrab Lv ${akLv(P.id)} · ⚔️ Bantuan serangan ${Math.round(petAtk())}${P.big?' · 🐎 bisa ditunggangi (tombol '+P.ic+' Naik / tombol R)':''}</small></span>
 <span style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end"><button class="rbtn" data-a="petfeed" data-v="${P.id}" ${f<1||s.kn>=100?'disabled':''}>Beri makan</button>${P.big&&PET_ON?`<button class="rbtn g" data-a="petride">${RIDE.on?'Turun':'Naik'}</button>`:''}<button class="rbtn g" data-a="petshow">${PET_ON?'Sembunyikan':'Tampilkan'}</button></span></div>
 <h3>Semua peliharaan</h3>`;
 h+=PETS.map(p=>{const own=RS.pets.own.includes(p.id),on=RS.pets.act===p.id,lk=RS.lv<p.lv,st=RS.pets.st[p.id];
  const btn=own?(on?'<button class="rbtn g" disabled>Ikut ✓</button>':`<button class="rbtn" data-a="petuse" data-v="${p.id}">Ajak</button>`):`<button class="rbtn" data-a="petadopt" data-v="${p.id}" ${lk||RS.koin<p.h?'disabled':''}>${lk?'🔒 Lv '+p.lv:'Adopsi 🪙'+p.h}</button>`;
  return `<div class="it ${on?'on':''} ${lk&&!own?'lock':''}"><span class="ic">${p.ic}</span><span class="tx"><b>${p.n} · ${p.sp} ${p.big?'<em>BESAR · bisa ditunggangi</em>':'<em>KECIL · mengikuti</em>'}</b><small>${p.d}${own?` · 🍖 ${Math.round(st.kn)}% · ❤️ Akrab ${akLv(p.id)}`:''}</small></span>${btn}</div>`}).join('');
 return h}
function petAct(a,v){const s=petS();
 if(a==='petfood'){const n=+v||1;if(RS.koin<FOODH*n)return SFX.fail();RS.koin-=FOODH*n;RS.pets.food+=n;RS.st.buy++;SFX.buy()}
 else if(a==='petfeed'){const st=RS.pets.st[v];if(RS.pets.food<1||!st)return SFX.fail();RS.pets.food--;st.kn=Math.min(100,st.kn+35);st.ak+=10;hungryTold=false;SFX.makan();setTimeout(()=>SFX.pet(v),700);const o=PET_ON?petObj():null;
  if(o){const q=o.g.position;burst(q.x,(o.g.userData.h||0.8)*0.7,q.z,12,0xfb7185,2.5);floatTxt('❤️ Nyam!','#fb7185',new THREE.Vector3(q.x,(o.g.userData.h||0.8)+0.4,q.z))}toast(petP().ic+' '+petP().n+' kenyang!','Kenyang '+Math.round(st.kn)+'% · Akrab Lv '+akLv(v));daily('pet');achCheck()}
 else if(a==='petadopt'){const p=PETBY[v];if(!p||RS.koin<p.h||RS.lv<p.lv)return SFX.fail();RS.koin-=p.h;RS.pets.own.push(v);if(RIDE.on)rideOff();RS.pets.act=v;RS.st.buy++;SFX.chest();PET_ON||setPet(true);petShowOnly();const p0=pl.position;burst(p0.x,1.2,p0.z,18,0xffd23f,3);toast(p.ic+' '+p.n+' jadi peliharaanmu!',p.big?'Tekan tombol '+p.ic+' Naik untuk menungganginya':'Dia akan mengikutimu dan membantu bertarung');achCheck()}
 else if(a==='petuse'){if(!RS.pets.own.includes(v))return;if(RIDE.on)rideOff();RS.pets.act=v;SFX.pet(v);if(!PET_ON)setPet(true);const o=petObj(),p=pl.position;o.g.position.set(p.x+1.6,0,p.z+1.6);petShowOnly()}
 else if(a==='petride'){closePanel();RIDE.on?rideOff():rideOn()}
 else if(a==='petshow'){setPet(!PET_ON)}
 petHud()}
{const a0=act;act=function(a,v){if(a.startsWith('pet')){petAct(a,v);rsave(true);renderPanel();return}a0(a,v)}}
{const s0=setPet;setPet=function(on){s0(on);petShowOnly();petHud()}}
ACH.push(['pet2','Sahabat Hewan','🐾','Punya 2 peliharaan',()=>RS.pets.own.length>=2],['ride','Penunggang Hebat','🏇','Adopsi pet besar yang bisa ditunggangi',()=>RS.pets.own.some(id=>PETBY[id].big)]);
petShowOnly();petHud();
