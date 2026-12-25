/* =====================================================================
   TANTANGAN v2.4 — angka kekuatan musuh, Ketua tempat berburu,
   Ksatria Bantuan, dan ajakan bertarung bersama.
   Angka dihitung dengan simulasi pemain selevel: monster biasa tumbang
   dalam 3-8 giliran, Ketua untuk 2 ksatria, boss sarang untuk 2-3.
   Kekuatan boss tetap, tidak pernah naik setelah dikalahkan.
   ===================================================================== */
const ANGKA={gumpal:[30,7],plastik:[54,12],kaleng:[135,15],lumpur:[165,16],botol:[200,26],kardus:[240,29],ban:[305,33],oli:[390,36],baterai:[490,40],asap:[630,46],jamur:[700,49],laba:[800,50],golem:[890,50],kala:[1030,51],kaktus:[1095,54],robot:[1180,60],bola:[1250,66],serigala:[1305,69],freon:[1385,68],arang:[1455,72],magma:[1530,76],phoenix:[1565,84],
 // boss: darah, serangan, jumlah anak buah, darah & serangan anak buah
 raja:[1140,35],ratu:[1720,46,2,105,25],naga:[3300,58,3,145,34],kaisar:[4380,73,4,185,45],ratulaba:[2900,73,3,200,46],raksasa:[6460,105,3,260,60],yeti:[7060,81,4,320,67],ragabara:[7400,114,4,320,78]};
MT.raja.party=2;MT.raja.koin=200;
for(const t in ANGKA){const d=MT[t],[h,a,n,mh,ma]=ANGKA[t];d.hp=h;d.atk=a;d.koin=Math.max(3,Math.round(d.koin*(d.boss?0.6:0.5)));if(n){d.minN=n;d.minHp=mh;d.minAtk=ma}}

/* ---------- Ketua: satu musuh kuat di tiap tempat berburu, untuk 2 ksatria ---------- */
const KETUA=[['lumpur',7,620,25,56,14],['botol',12,1000,34,75,21],['ban',16,1170,46,88,26],['baterai',20,1520,48,115,33],['asap',26,1850,66,140,44],['golem',32,2150,75,160,46],['robot',40,2750,93,205,60],['freon',50,3350,93,255,67],['phoenix',59,3600,122,275,82],['drone',69,4320,131,333,88],['golempetir',79,4710,139,363,93],['mimik',89,5600,170,431,114],['komet',99,5980,177,460,119],['kutudebu',107,6500,203,500,140],['ulatnox',115,7100,212,540,150],['golemnox',123,7900,232,600,168],['prajurit',129,8500,240,640,176]];
KETUA.forEach(([t,lv,hp,atk,mh,ma],i)=>{const k='k'+i,o=MT[t],H=HUNT[i],[uh,us,uf]=UKUR[t];
 MT[k]={ic:'👑',n:'Ketua '+o.n,lv,hp,atk,xp:Math.round(4*xpMon(lv)),koin:Math.round(o.koin*(i>8?4:5)),boss:true,ket:true,tier:1,req:Math.max(4,lv-3),party:2,min:t,minN:2,minHp:mh,minAtk:ma,say:o.say,tip:o.tip,intro:`👑 <b>Ketua ${o.n}</b> penjaga ${H.nm} maju bersama dua pengawalnya!`};
 UKUR[k]=[uh*1.75,(us||1)*1.75,uf];MODEL[k]=MODEL[t];
 const[x,z]=openAt(H.x,H.z,3),m=mkMon(k,x,z,0);m.bn=H.w!==undefined;m.zone=H;H.ket=m;m.g.rotation.y=Math.atan2(-x,-z);
 const r=new THREE.Mesh(new THREE.RingGeometry(1.5,1.72,40),new THREE.MeshBasicMaterial({color:0xffb020,transparent:true,opacity:.75,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.y=0.07;r.scale.setScalar(1/m.g.scale.x);r.position.y/=m.g.scale.x;m.g.add(r)});

/* ---------- aturan bertarung ---------- */
const MARAH=24,maxPot=m=>m.d.boss?5:3;
// musuh yang levelnya lebih tinggi lebih sulit dilukai dan lebih menyakitkan
const jarakLv=m=>m.d.train?1:Math.max(0.6,1-0.04*Math.max(0,m.d.lv-RS.lv-2));
function sakit(atk,bagi){const g=1+Math.min(0.5,0.05*Math.max(0,B.m.d.lv-RS.lv-2)),mr=B.bt>=MARAH?1+0.08*(B.bt-MARAH+1):1;return Math.max(1,Math.round(Math.max(atk*0.25,atk*(0.8+Math.random()*0.4)-defV()*0.6)/bagi*g*mr*(B.jaga>0?0.4:1)))}
// monster yang jauh di bawah level pemain memberi XP dan koin lebih sedikit
function susutLv(d){const s=RS.lv-d.lv;return d.boss?Math.max(0.3,1-0.07*Math.max(0,s-9)):Math.max(0.15,1-0.15*Math.max(0,s-5))}

/* ---------- Ksatria Bantuan: pengganti saat belum ada teman (lebih lemah dari pemain) ---------- */
const KSB=[{n:'Ksatria Bimo',look:{shirt:0x1d4ed8,pants:0x1f2937,hair:0x1c1410,sleeve:0x1d4ed8},dr:{helm:'helm-besi',zirah:'zirah-besi',w:'pedang-besi',perisai:'perisai-besi'}},{n:'Ksatria Sari',look:{shirt:0x15803d,pants:0x3f3f46,hair:0x2b1d14,sleeve:0x15803d},dr:{zirah:'rompi-kulit',w:'pedang-kristal',scarf:0xfacc15}}];
KSB.forEach(k=>{k.g=human(k.look);k.g.userData.nc=true;k.g.visible=false;k.g.position.set(0,0,-990);scene.add(k.g);dress(k,k.dr);k.t=9;k.mu=0});
const biayaB=m=>m.t==='raja'&&!RS.st.boss?0:10+4*m.d.lv;
function bantuMasuk(i){const k=KSB[i],s=B.side,sx=-Math.cos(B.face),sz=Math.sin(B.face),q=i?-s*0.6:-s*2.6,mj=i?-2.3:1.3;let x=B.px+sx*q+Math.sin(B.face)*mj,z=B.pz+sz*q+Math.cos(B.face)*mj;if(hit(x,z)){x=B.px-Math.sin(B.face)*(1.6+i);z=B.pz-Math.cos(B.face)*(1.6+i)}
 k.x=x;k.z=z;k.t=9;k.on=true;k.g.position.set(x,lantai(x,z),z);k.g.rotation.y=B.face;k.g.visible=true;B.pt.set('npc'+i,{n:k.n,d:0,h:100,hl:0,live:true,npc:i+1});burst(x,1.2,z,16,0x93c5fd,3)}
function bantuPulang(){KSB.forEach(k=>{if(!k.on)return;k.on=false;k.g.visible=false;k.g.position.set(0,0,-990)})}
function bantuPukul(next){const L=[...B.pt.values()].filter(o=>o.npc&&!o.bot);if(!L.length)return next();// bot = teman komputer, dipukulkan oleh btkPukul
 L.forEach((o,i)=>{at(i*0.45,()=>{if(!B||B.over||B.hp<=0)return;const k=KSB[o.npc-1];k.t=0;SFX2.swish();setTimeout0(0.26,()=>{if(!B||B.over||B.hp<=0)return;const d=Math.max(1,Math.round(roll(atkV()*0.85*pBoost())*jarakLv(B.m))),q=monPos();o.d+=d;syncHP();window.__mpSend&&window.__mpSend(true);SFX.hit();floatTxt('-'+d,'#93c5fd',new THREE.Vector3(q.x+(i?1:-1),q.y-1.2,q.z),1);tebas(q,0x93c5fd,1);impactFX(q,0x93c5fd,0.8);flashMon(B.m,0.18);blog(`🛡️ <b>${o.n}</b> membantu: <b>-${d}</b>`);bUI()})})});
 at(L.length*0.45+0.35,()=>{if(!B||B.over)return;if(B.hp<=0)return fWin();next()})}
function bantuTick(dt){KSB.forEach((k,i)=>{if(!k.on)return;if(!B){bantuPulang();return}k.t+=dt;k.mu+=dt;const g=k.g,l=g.userData.limbs,mg_=B.m.g.position,dx=mg_.x-k.x,dz=mg_.z-k.z,dl=Math.hypot(dx,dz)||1,u=k.t<0.26?k.t/0.26:k.t<0.75?1-(k.t-0.26)/0.49:0,m=Math.max(0,Math.min(LANGKAH,dl-2.2))*ease(u);
 g.position.set(k.x+dx/dl*m,lantai(k.x,k.z)+Math.sin(u*Math.PI)*0.06,k.z+dz/dl*m);g.rotation.y=Math.atan2(dx,dz);const id=Math.sin(k.mu*3+i)*0.05;l[2].rotation.x=k.t<0.75?-2.4+u*2.2:-0.35+id;l[3].rotation.x=-0.5-id;l[0].rotation.x=u*0.6;l[1].rotation.x=-u*0.6})}

/* ---------- ajakan sebelum melawan boss ---------- */
const tempatM=m=>m.t==='raja'?'Arena Ksatria':m.lair?m.lair.nm:m.zone?m.zone.nm:diMana(m.t);
const temanOn=()=>typeof MP!=='undefined'&&MP.av?MP.av.size:0;
let pgT=-1e9;
function panggil(m){const n=temanOn();if(!MP||!MP.ch||!n)return toast('Belum ada pemain lain','Ajak temanmu membuka game ini, atau pakai Ksatria Bantuan');if(performance.now()-pgT<20000)return toast('Panggilan sudah dikirim 📣','Tunggu temanmu datang ya');pgT=performance.now();
 const d={n:MP.nick||'Pemain',t:`📣 Ayo bantu aku lawan ${m.name} (Lv ${m.d.lv}) di ${tempatM(m)}!`.slice(0,120)};chatAdd(d.n+' (kamu)',d.t);if(MP.ch.sendChat)MP.ch.sendChat(d);else if(MP.ch.emit)MP.ch.emit('chat',d).catch(()=>{});tmPanggil(m,true);toast('Panggilan terkirim 📣','Kalau temanmu sudah datang, mulai bertarung bersama')}
function ajakan(m){const d=m.d,n=d.party-1,h=biayaB(m),on=temanOn(),mau=k=>RS.koin>=h*k,mulai=k=>{if(!mau(k)||B||m.dead)return;RS.koin-=h*k;rsave(true);hudR();battle(m,true,k)};
 const op=[];const jm=mau(n)?n:mau(1)?1:0;if(jm)op.push({t:`🛡️ Ajak ${jm} bantuan ${h?'🪙'+h*jm:'(gratis)'}`,p:1,f:()=>mulai(jm)});
 op.push({t:'📣 Panggil teman',p:!jm,f:()=>panggil(m)},{t:'⚔️ Lawan sendiri',f:()=>battle(m,true)},{t:'Nanti'});
 say(`👑 ${m.name} · Lv ${d.lv}`,`Musuh ini untuk <b>${d.party} ksatria</b>. Kalau temanmu melawan musuh yang sama, kalian otomatis jadi <b>party</b>.<br><small>👥 ${on?on+' pemain lain sedang online':'Belum ada pemain lain yang online'} · 🧪 maksimal 5 ramuan${jm?'':' · koinmu belum cukup untuk Ksatria Bantuan (🪙'+h+')'}</small>`,op)}
// tombol berubah jadi BANTU bila ada pemain lain yang sedang melawan monster itu
let btT=0;
function bantuTanda(dt){if((btT-=dt)>0)return;btT=0.3;const p=pl.position;for(const m of MONS){if(m.d.train||m.dead)continue;if(Math.abs(m.g.position.x-p.x)>14||Math.abs(m.g.position.z-p.z)>14)continue;const n=partyPeers(m).length;m.verb=n?`Bantu party (${n}) melawan `:'Lawan ';m.btn=n?'BANTU':'LAWAN'}}
