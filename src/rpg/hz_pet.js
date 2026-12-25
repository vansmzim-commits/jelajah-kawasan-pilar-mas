/* =====================================================================
   PELIHARAAN v1.3 — pet diberi makan, ikut berpetualang, membantu
   menyerang monster. Pet kecil mengikuti; pet besar bisa ditunggangi.
   ===================================================================== */
// Si Rukun: poin tumbuh [remaja, dewasa] dan tinggi duduk penunggang
const RKTU=[5,12],RKRY=1.05,rukunPoin=()=>RS.arg&&Array.isArray(RS.arg.r)&&RS.arg.r[0]||0;
const PETS=[
 {id:'mochi',n:'Mochi',sp:'Kucing',ic:'🐱',big:false,h:0,lv:1,atk:3,d:'Kucing oranye kesayangan Adela. Lincah mencakar monster.'},
 {id:'bobo',n:'Bobo',sp:'Anjing',ic:'🐶',big:false,h:180,lv:3,atk:4,stun:0.12,d:'Anjing setia. Gonggongannya bisa bikin monster pusing (12%).'},
 {id:'poni',n:'Pelangi',sp:'Kuda Poni',ic:'🐴',big:true,h:650,lv:8,atk:6,spd:1.55,ry:0.95,d:'Kuda poni berponi pelangi. Bisa ditunggangi: lari 55% lebih cepat tanpa menguras energi.'},
 {id:'dino',n:'Dodo',sp:'Dino Hijau',ic:'🦖',big:true,h:1500,lv:15,atk:10,spd:1.75,ry:1.36,d:'Dinosaurus jinak yang kuat. Bisa ditunggangi dan menyeruduk monster dengan keras.'},
 // khusus akun GM: tidak dijual dan tidak pernah masuk RS.pets.own (lihat hz_zterbang.js)
 {id:'naga',n:'Naga Limbah',sp:'Naga GM',ic:'🐉',big:true,gm:true,h:0,lv:1,atk:60,get spd(){return NG.air?2.6:1.9},ry:1.72,jr:4.6,d:'Tunggangan khusus GM. Bisa terbang dan menyemburkan api hijau.'},
 // hadiah cerita Teluk Seribu Menara, tidak dijual. Tumbuh dari kecil sampai bisa ditunggangi (lihat ..._xd_arga_rukun.js)
 {id:'rukun',n:'Si Rukun',sp:'Naga Arga',ic:'🐲',hadiah:true,h:0,lv:1,atk:7,get big(){return rukunPoin()>=RKTU[1]},get spd(){return NG.air?2:1.7},ry:RKRY,get d(){return !RS.pets.own.includes('rukun')?'Hadiah cerita: tamatkan Senandung Pasang Angin di planet Arga.':this.big?'Naga bersayap dan bersirip yang memilihmu. Bisa ditunggangi, dan di planet Arga ia bisa terbang dan berenang.':'Anak naga bersayap dan bersirip yang memilihmu. Rawat di Panggung Tiba, planet Arga, sampai cukup besar untuk ditunggangi.'}}];
const PETBY=Object.fromEntries(PETS.map(p=>[p.id,p]));
const FOODH=12;// harga 1 makanan pet
if(!RS.pets||typeof RS.pets!=='object')RS.pets={own:['mochi'],act:'mochi',food:3,st:{}};
PETS.forEach(p=>{if(!RS.pets.st[p.id])RS.pets.st[p.id]={kn:80,ak:0}});
// izin GM baru ada setelah server akun mengenali sesinya; sebelum itu pakai pet biasa
const GM={ya:false},NG={air:false,turun:false,vs:0,tekan:false,api:0},punyaPet=id=>PETBY[id].gm?GM.ya:RS.pets.own.includes(id);
if(!PETBY[RS.pets.act]||PETBY[RS.pets.act].gm)RS.pets.act=RS.pets.own.includes(RS.pets.lalu)?RS.pets.lalu:'mochi';
const petP=()=>PETBY[RS.pets.act]||PETS[0],petS=()=>RS.pets.st[RS.pets.act],akLv=id=>Math.min(10,1+Math.floor((RS.pets.st[id]||{ak:0}).ak/60));
const petAtk=()=>{const p=petP();return p.atk+akLv(p.id)*1.5+Math.floor(RS.lv/4)};
// Mochi memakai rangka kucing dari kode dasar; bentuk lamanya diganti dengan model baru
{const ruas=CAT.tail;[CAT.body,CAT.head,...CAT.legs,...ruas].forEach(p=>p.children.slice().forEach(c=>{if(c.isMesh)p.remove(c)}));MODELPET.mochi({g:CAT.g,body:CAT.body,legs:CAT.legs,head:CAT.head,ruas})}
var CATON=true;// kucing Mochi bawaan dipakai bila pet aktif = mochi

/* ---------- rangka pet (bentuknya di e_model_pet.js) ---------- */
// [tinggi badan, kepala, ekor, putaran ekor, pangkal kaki, tinggi label]
const RANGKA={bobo:[0.4,[0,0.22,0.38],[0,0.1,-0.38],-0.6,[[0.12,0.36,0.22],[-0.12,0.36,0.22],[0.12,0.36,-0.24],[-0.12,0.36,-0.24]],0.9],
 poni:[1.05,[0,0.9,1.0],[0,0.2,-0.8],0,[[0.19,0.82,0.46],[-0.19,0.82,0.46],[0.2,0.82,-0.5],[-0.2,0.82,-0.5]],2.3],
 dino:[1.25,[0,0.78,0.92],[0,-0.03,-0.9],0.1,[[0.33,0.95,-0.12],[-0.33,0.95,-0.12]],2.5]};
function petMesh(id){if(id==='naga')return nagaMesh();const[by,hp,tp,tr,kk,h]=RANGKA[id],g=new THREE.Group();g.userData.nc=true;g.userData.h=h;const body=grup(g,0,by,0),head=grup(body,...hp),tail=grup(body,...tp),legs=kk.map(p=>grup(g,...p));tail.rotation.x=tr;MODELPET[id]({g,body,legs,head,tail});
 const P=PETBY[id];const lb=label(P.n,P.sp+(P.big?' · bisa ditunggangi':' · peliharaanmu'),2.2);lb.position.y=(g.userData.h||1)+0.45;g.add(lb);
 return {g,body,legs,head,tail,lb,ph:0,stuck:0}}
const PETO={};// mesh pet yang sudah dibuat
function petObj(){const id=RS.pets.act;if(id==='mochi')return{g:CAT.g,body:CAT.body,legs:CAT.legs,head:CAT.head,tail:Array.isArray(CAT.tail)?CAT.tail[0]:CAT.tail,cat:true};if(!PETO[id]){PETO[id]=petMesh(id);scene.add(PETO[id].g);const p=pl.position;PETO[id].g.position.set(p.x+1.5,0,p.z+1.5)}return PETO[id]}
function petShowOnly(){const id=RS.pets.act;CATON=PET_ON&&id==='mochi';CAT.g.visible=CATON;for(const k in PETO)PETO[k].g.visible=PET_ON&&k===id&&!RIDE.on?true:(k===id&&RIDE.on);if(!PET_ON&&RIDE.on)rideOff()}

/* ---------- ikut berjalan (pet selain Mochi) ---------- */
// pl = badan pemilik pet, big = ukuran pet; dipakai juga untuk pet pemain lain
function petFollow(o,dt,t,pl=DIRI.root,big=petP().big){const g=o.g,p=pl.position,side=Math.sin(pl.rotation.y+1.9),back=Math.cos(pl.rotation.y+1.9);
 const jr=o.jr||(big?2.4:1.5),tx=p.x+side*jr,tz=p.z+back*jr,dx=tx-g.position.x,dz=tz-g.position.z,d=Math.hypot(dx,dz),dp=Math.hypot(p.x-g.position.x,p.z-g.position.z);
 if(dp>28){const a=pl.rotation.y+Math.PI;for(const r of[2.5,3.5,4.5]){const nx=p.x+Math.sin(a)*r,nz=p.z+Math.cos(a)*r;if(!hit(nx,nz)&&!inPool(nx,nz)){g.position.set(nx,0,nz);break}}}
 let mv=0;if(d>0.6&&dp>jr+0.2){const sp=Math.min(16,Math.max(2.2,d*2.6))*dt,m=Math.min(sp,d),vx=dx/d*m,vz=dz/d*m,ok=(x,z)=>!hit(x,z)&&!inPool(x,z);let nx=g.position.x,nz=g.position.z;
  if(ok(nx+vx,nz+vz)){nx+=vx;nz+=vz}else if(ok(nx+vx,nz))nx+=vx;else if(ok(nx,nz+vz))nz+=vz;
  if(nx!==g.position.x||nz!==g.position.z){mv=m/dt;g.position.x=nx;g.position.z=nz;let r=Math.atan2(vx,vz)-g.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r));g.rotation.y+=r*Math.min(1,dt*10)}
  else if(dp>9&&o.stuck>1.5){g.position.set(p.x-Math.sin(pl.rotation.y)*2,0,p.z-Math.cos(pl.rotation.y)*2);o.stuck=0}o.stuck=mv?0:o.stuck+dt}
 else{let r=Math.atan2(p.x-g.position.x,p.z-g.position.z)-g.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r));g.rotation.y+=r*Math.min(1,dt*3)}
 g.position.y=groundAt(g.position.x,g.position.z,p.y+0.5);petAnim(o,dt,t,mv,big)}
function petAnim(o,dt,t,mv,big=petP().big){if(o.naga){nagaAnim(o,dt,t,mv);return}
 o.ph+=dt*(big?Math.min(mv*2.6,14):Math.min(mv*5.5,22));// dibatasi supaya langkah tetap terbaca di HP
 o.ay=(o.ay||0)+((mv>0.3?Math.min(1,mv/4):0)-(o.ay||0))*Math.min(1,dt*9);const a=o.ay<0.01?0:o.ay;
 o.legs.forEach((l,i)=>{l.rotation.x=Math.sin(o.ph+(i%2?Math.PI:0)+(i>1?Math.PI/2:0))*(big?0.55:0.7)*a});
 if(o.body&&!o.cat)o.body.position.y=(o.body.userData.y0??(o.body.userData.y0=o.body.position.y))+Math.abs(Math.sin(o.ph))*0.06*a;
 if(o.tail)o.tail.rotation.y=Math.sin(t/(a?120:400))*0.35;if(o.head&&!o.cat)o.head.rotation.x=Math.sin(t/700)*0.08}

/* ---------- menunggang ---------- */
const RIDE={on:false};window.__ride=false;
function rideOn(){const P=petP(),s=petS();if(!P.big||!PET_ON)return;if(s.kn<20){toast(P.ic+' '+P.n+' lapar','Beri makan dulu sebelum ditunggangi di menu Pet');SFX.fail();return}
 if(B||DRIVE||FLY||ACT)return;RIDE.on=true;window.__ride=true;{const o=petObj();o.g.visible=true;if(o.lb)o.lb.visible=false}SFX.pet(P.id);const p=pl.position;burst(p.x,1,p.z,14,0xffd23f,3);toast(P.ic+' Naik '+P.n+'!','Lari lebih cepat tanpa menguras energi. Tekan Turun untuk berhenti.');rideBtnR()}
function rideOff(){if(!RIDE.on)return;if(NG.air)nagaPaksa();RIDE.on=false;window.__ride=false;{const o=PETO[RS.pets.act];if(o&&o.lb)o.lb.visible=true}if(AD)AD.m.position.y=0;bd.position.y=0;const L=bd.userData.limbs||[];if(L[0])L[0].rotation.x=0;if(L[1])L[1].rotation.x=0;
 const o=PETO[RS.pets.act];if(o){const p=pl.position,a=pl.rotation.y+Math.PI/2;const j=o.jr?3:1.8;o.g.position.set(p.x+Math.sin(a)*j,p.y,p.z+Math.cos(a)*j);if(hit(o.g.position.x,o.g.position.z))o.g.position.set(p.x,0,p.z)}rideBtnR()}
// pose duduk di punggung pet setinggi h
function poseNaik({root,AD,bd},h){if(AD&&AD.m.visible){AD.m.position.y=h;root.updateMatrixWorld(true);const right=new THREE.Vector3(Math.cos(root.rotation.y),0,-Math.sin(root.rotation.y));
  const maju=new THREE.Vector3(-right.z,0,right.x);// paha dibuka ke samping supaya kaki menjuntai di luar pelana
  for(const[k,s]of[['l',1],['r',-1]]){const p=tulang(AD,'thigh_'+k),b=tulang(AD,'calf_'+k);boneRot(p,right,-0.75);boneRot(p,maju,s*1.05);boneRot(b,maju,-s*0.8);boneRot(b,right,0.55)}}
 else{bd.position.y=h;const L=bd.userData.limbs||[];if(L[0])L[0].rotation.x=-1.3;if(L[1])L[1].rotation.x=-1.3}}
function rideTick(dt,t,moving){const o=petObj(),P=petP();if(!RIDE.on||!o||o.cat)return;
 if(P.gm)nagaTick(dt);else if(inPool(pl.position.x,pl.position.z)){rideOff();return}
 if(!RIDE.on)return;if(DRIVE||FLY||ACT){rideOff();return}
 const g=o.g,p=pl.position;g.position.set(p.x,p.y,p.z);g.rotation.y=pl.rotation.y;petAnim(o,dt,t,moving?9:0);
 const h=P.ry+(o.body.position.y-o.body.userData.y0||0);poseNaik(DIRI,h)}

/* ---------- ikut bertarung ---------- */
function petCanHelp(){if(!PET_ON||!B||B.m.d.train)return false;return petS().kn>=20}
function petBattleStart(){if(RIDE.on)rideOff();if(!PET_ON){CAT.g.visible=false;return}const o=petObj();CATON=false;o.g.visible=true;
 const sx=-Math.cos(B.face)*B.side,sz=Math.sin(B.face)*B.side,jr=petP().jr||(petP().big?2.4:1.5);let x=B.px+sx*jr-Math.sin(B.face)*0.3,z=B.pz+sz*jr-Math.cos(B.face)*0.3;
 if(hit(x,z)){x=B.px-sx*jr;z=B.pz-sz*jr}o.g.position.set(x,0,z);o.g.rotation.y=B.face;B.pet={x,z,o,k:null,t:0};if(o.lb)o.lb.visible=false;if(o.cat&&CAT.lb)CAT.lb.visible=false}
function petBattleEnd(){const o=PET_ON?petObj():null;if(o&&o.lb)o.lb.visible=true;if(CAT.lb)CAT.lb.visible=true;petShowOnly()}
function petStrike(done){const P=petP(),s=petS(),bp=B.pet;if(!bp){done();return}const tg=pickTgt(),to=tg?minPos(tg):monPos();bp.k=P.gm?'api':'atk';bp.t=0;bp.to=to;bp.tg=tg;
 SFX.pet(P.id);if(!P.gm)setTimeout0(0.2,()=>{if(B&&B.pet){const q=bp.o.g.position;serangFX(new THREE.Vector3(q.x,0.7,q.z),to,0.22,0xfbbf24,0.8)}});
 setTimeout0(0.42,()=>{if(!B)return;SFX.hit();const d=roll(petAtk()*pBoost());if(tg&&!tg.dead){dmgMin(tg,d,false,0xfbbf24)}else{const got=dmgMon(d,false,0xfbbf24,0.9);if(P.stun&&Math.random()<P.stun&&B.hp>0){B.stun=true;floatTxt('💫 PUSING','#fde68a')}}
  floatTxt(P.ic+' '+P.n,'#fde68a',to.clone().add(new THREE.Vector3(0,0.9,0)),0.9);s.ak+=3;s.kn=Math.max(0,s.kn-1);blog(`${P.ic} <b>${P.n}</b> ${P.gm?'menyemburkan api hijau ke':P.big?'menyeruduk':'mencakar'}${tg?' '+tg.n:''}: <b>-${d}</b>`)});
 setTimeout0(0.95,done)}
function petBattleTick(dt){const bp=B&&B.pet;if(!bp)return;const g=bp.o.g;g.visible=true;
 if(bp.k==='atk'){bp.t+=dt;const k=bp.t;let u=0;if(k<0.18)u=-0.15*(k/0.18);else if(k<0.42)u=(k-0.18)/0.24;else if(k<0.85)u=1-(k-0.42)/0.43;else{bp.k=null;u=0}
  const jx_=bp.to.x-bp.x,jz_=bp.to.z-bp.z,mj=Math.min(1,LANGKAH*1.3/(Math.hypot(jx_,jz_)||1))*ease(u);g.position.set(bp.x+jx_*mj,0.12*Math.sin(ease(u)*Math.PI),bp.z+jz_*mj);g.rotation.y=Math.atan2(bp.to.x-bp.x,bp.to.z-bp.z);
  petAnim(bp.o.cat?{legs:bp.o.legs,tail:bp.o.tail,ph:FT_*12,ay:u>0&&u<1?1:0}:bp.o,dt,FT_*1000,u>0&&u<1?8:0)}
 else if(bp.k==='api'){bp.t+=dt;nagaTempur(bp,dt);if(bp.t>1)bp.k=null}
 else{g.position.set(bp.x,0,bp.z);const m=B.m;if(bp.o.naga)petAnim(bp.o,dt,FT_*1000,0);g.rotation.y=Math.atan2(m.bx-bp.x,m.bz-bp.z);if(bp.o.tail)bp.o.tail.rotation.y=Math.sin(FT_*6)*0.4}}

/* ---------- lapar & HUD ---------- */
let petT=0,hungryTold=false;
function petTick(dt,t,moving){if(!started)return;const s=petS();if(petP().gm)s.kn=100;
 if(PET_ON&&playing){petT+=dt;if(petT>=20){petT=0;s.kn=Math.max(0,s.kn-1);if(s.kn<20&&!hungryTold){hungryTold=true;const P=petP();toast(P.ic+' '+P.n+' lapar!','Buka menu Pet dan beri makan supaya mau ikut bertarung')}if(s.kn>=20)hungryTold=false;petHud()}}
 if(B){petBattleTick(dt);return}
 if(!PET_ON)return;const id=RS.pets.act;
 if(id!=='mochi'){const o=petObj();if(RIDE.on)rideTick(dt,t,moving);else petFollow(o,dt,t)}}
// batang kecil di tombol Pet = kenyang
function petHud(){const s=petS(),b=$('petBtn'),i=b.querySelector('u i');b.querySelector('u').hidden=!PET_ON;i.style.width=s.kn+'%';i.style.background=s.kn<20?'#ef4444':'';b.classList.toggle('tanda',PET_ON&&s.kn<20);rideBtnR()}
const RB=document.createElement('button');RB.id='rideBtn';RB.type='button';RB.className='ibtn';RB.title='Naik atau turun (R)';RB.innerHTML=ik('naik')+'<span>Naik</span>';$('aksi').appendChild(RB);
RB.addEventListener('pointerdown',e=>e.stopPropagation());RB.addEventListener('click',e=>{e.stopPropagation();rideGanti()});
addEventListener('keydown',e=>{const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA')return;if(e.code==='KeyR'&&started&&!B&&!PANEL&&!dlgOpen)rideGanti()});
function rideBtnR(){const P=petP();RB.classList.toggle('show',!!(PET_ON&&P.big&&started));RB.querySelector('span').textContent=RIDE.on?'Turun':'Naik';RB.setAttribute('aria-label',RIDE.on?'Turun dari '+P.n:'Naik '+P.n)}

/* ---------- panel 🐾 Peliharaan ---------- */
function pPet(){const P=petP(),s=petS(),f=RS.pets.food,a=akLv(P.id);
 return `<div class="ptk"><span class="ptg">${ikon('pet:'+P.id,P.ic)}</span><div><h2>${P.n}</h2><p class="s">${P.sp}. ${P.d}${PET_ON?'':'<br><b>Sedang disembunyikan.</b>'}</p>
 <div class="bar"><span>Kenyang</span><span>${Math.round(s.kn)}%</span><div class="rb en ${s.kn<20?'low':''}"><i style="width:${s.kn}%"></i></div></div>
 <dl class="ang"><div><dt>Keakraban</dt><dd>Lv ${a}</dd></div><div><dt>Bantuan serangan</dt><dd>${Math.round(petAtk())}</dd></div></dl>
 <div class="rkb"><button class="rbtn" data-a="petfeed" data-v="${P.id}" ${f<1||s.kn>=100?'disabled':''}>${s.kn>=100?'Sudah kenyang':'Beri makan'}</button>${P.big&&PET_ON?`<button class="rbtn g" data-a="petride">${ik('naik')}${RIDE.on?'Turun':'Naik'}</button>`:''}<button class="rbtn g" data-a="petshow">${PET_ON?'Sembunyikan':'Tampilkan'}</button></div></div></div>
 <h3>Makanan</h3><div class="it"><span class="ic">🍖</span><span class="tx"><b>Makanan Pet × ${f}</b><small>Kenyang +35% dan keakraban naik. Pet yang kenyang minimal 20% ikut menyerang setiap giliranmu.</small></span><span class="tmb"><button class="rbtn g" data-a="petfood" data-v="1" ${RS.koin<FOODH?'disabled':''}>Beli 1 ${hargaK(FOODH)}</button><button class="rbtn g" data-a="petfood" data-v="5" ${RS.koin<FOODH*5?'disabled':''}>Beli 5 ${hargaK(FOODH*5)}</button></span></div>`}
function pPetSemua(){return '<h3>Koleksi pet</h3><p class="s">Satu pet bisa ikut bersamamu. Pet besar bisa ditunggangi.</p>'+PETS.filter(p=>!p.gm||GM.ya).map(p=>{const own=punyaPet(p.id),on=RS.pets.act===p.id,lk=RS.lv<p.lv,st=RS.pets.st[p.id];
  const btn=own?(on?'<button class="rbtn g" disabled>Sedang ikut</button>':`<button class="rbtn" data-a="petuse" data-v="${p.id}">Ajak</button>`):p.hadiah?'<button class="rbtn g" disabled>🔒 Hadiah cerita</button>':`<button class="rbtn" data-a="petadopt" data-v="${p.id}" ${lk||RS.koin<p.h?'disabled':''}>${lk?'Level '+p.lv:'Adopsi '+hargaK(p.h)}</button>`;
  return `<div class="it ${on?'on':''} ${lk&&!own?'lock':''}"><span class="ic">${ikon('pet:'+p.id,p.ic)}</span><span class="tx"><b>${p.n} <em>${p.gm?'Khusus GM':p.big?'Bisa ditunggangi':'Mengikuti'}</em></b><small>${p.sp}. ${p.d}${own?` Kenyang ${Math.round(st.kn)}%, akrab Lv ${akLv(p.id)}.`:''}</small></span>${btn}</div>`}).join('')}
{const st=document.createElement('style');st.textContent=`.ptk{display:grid;grid-template-columns:auto minmax(0,1fr);gap:18px;align-items:center}.ptg .ik{width:94%;height:94%}.ptg{width:170px;height:170px;border-radius:14px;display:grid;place-items:center;font-size:92px;background:radial-gradient(circle at 50% 40%,#5d8fd0,#1b3f74 62%,#0d2750)}
@media(max-height:500px),(max-width:700px){.ptk{gap:12px}.ptg{width:112px;height:112px;font-size:60px}}`;document.head.appendChild(st)}
function petAct(a,v){const s=petS();if(NG.air&&/^pet(use|adopt|show)$/.test(a)){SFX.fail();toast('Mendarat dulu','Turunkan naga sampai menyentuh tanah');return}

 if(a==='petfood'){const n=+v||1;if(RS.koin<FOODH*n)return SFX.fail();RS.koin-=FOODH*n;RS.pets.food+=n;RS.st.buy++;SFX.buy()}
 else if(a==='petfeed'){const st=RS.pets.st[v];if(RS.pets.food<1||!st)return SFX.fail();RS.pets.food--;st.kn=Math.min(100,st.kn+35);st.ak+=10;hungryTold=false;SFX.makan();setTimeout(()=>SFX.pet(v),700);const o=PET_ON?petObj():null;
  if(o){const q=o.g.position;burst(q.x,(o.g.userData.h||0.8)*0.7,q.z,12,0xfb7185,2.5);floatTxt('❤️ Nyam!','#fb7185',new THREE.Vector3(q.x,(o.g.userData.h||0.8)+0.4,q.z))}toast(petP().ic+' '+petP().n+' kenyang!','Kenyang '+Math.round(st.kn)+'% · Akrab Lv '+akLv(v));daily('pet');achCheck()}
 else if(a==='petadopt'){const p=PETBY[v];if(!p||p.gm||p.hadiah||RS.koin<p.h||RS.lv<p.lv)return SFX.fail();RS.koin-=p.h;RS.pets.own.push(v);if(RIDE.on)rideOff();RS.pets.act=v;RS.st.buy++;SFX.chest();PET_ON||setPet(true);petShowOnly();const p0=pl.position;burst(p0.x,1.2,p0.z,18,0xffd23f,3);toast(p.ic+' '+p.n+' jadi peliharaanmu!',p.big?'Tekan tombol '+p.ic+' Naik untuk menungganginya':'Dia akan mengikutimu dan membantu bertarung');achCheck()}
 else if(a==='petuse'){if(!PETBY[v]||!punyaPet(v))return;if(RIDE.on)rideOff();if(PETBY[v].gm){if(!petP().gm)RS.pets.lalu=RS.pets.act;RS.pets.gm=1}else RS.pets.gm=0;RS.pets.act=v;SFX.pet(v);if(!PET_ON)setPet(true);const o=petObj(),p=pl.position,j=petP().jr?3:1.6;o.g.position.set(p.x+j,p.y,p.z+j);petShowOnly()}
 else if(a==='petride'){closePanel();rideGanti()}
 else if(a==='petshow'){setPet(!PET_ON)}
 petHud()}
{const a0=act;act=function(a,v){if(a.startsWith('pet')){petAct(a,v);rsave(true);renderPanel();return}a0(a,v)}}
{const s0=setPet;setPet=function(on){s0(on);petShowOnly();petHud()}}
ACH.push(['pet2','Sahabat Hewan','🐾','Punya 2 peliharaan',()=>RS.pets.own.length>=2],['ride','Penunggang Hebat','🏇','Adopsi pet besar yang bisa ditunggangi',()=>RS.pets.own.some(id=>PETBY[id].big)]);
petShowOnly();petHud();
