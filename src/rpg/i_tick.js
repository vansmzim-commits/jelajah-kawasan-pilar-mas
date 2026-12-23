/* ---------- gabungkan bangunan statis supaya ringan di HP ---------- */
function mergeKota(){KOTA.updateMatrixWorld(true);const groups=new Map(),kill=[];
 KOTA.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))return;let q=o;while(q&&q!==KOTA){if(q.userData.dyn)return;q=q.parent}if(o.matrixWorld.determinant()<0)return;
  const wp=new THREE.Vector3().setFromMatrixPosition(o.matrixWorld),k=o.material.uuid+(o.castShadow?'s':'n')+'|'+Math.floor(wp.x/28)+','+Math.floor(wp.z/28);if(!groups.has(k))groups.set(k,{m:o.material,cs:o.castShadow,list:[]});groups.get(k).list.push(o);kill.push(o)});
 let n=0;groups.forEach(({m,cs,list})=>{if(list.length<2){kill.splice(kill.indexOf(list[0]),1);return}const pos=[],nor=[],uv=[];
  list.forEach(o=>{let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);const P=g.attributes.position.array,N=g.attributes.normal?g.attributes.normal.array:null,U=g.attributes.uv?g.attributes.uv.array:null,c=P.length/3;
   for(let i=0;i<P.length;i++)pos.push(P[i]);for(let i=0;i<c*3;i++)nor.push(N?N[i]:0);for(let i=0;i<c*2;i++)uv.push(U?U[i]:0);g.dispose()});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  G.computeBoundingSphere();const cc=G.boundingSphere.center.clone();G.translate(-cc.x,-cc.y,-cc.z);const M_=new THREE.Mesh(G,m);M_.position.copy(cc);M_.castShadow=cs;M_.receiveShadow=true;scene.add(M_);if(cc.z<-158)BNM.push(M_);n++});
 kill.forEach(o=>o.parent&&o.parent.remove(o));return n}
mergeKota();
// bunga di bedeng (instanced)
{const cols=[0xef4444,0xfacc15,0xec4899,0xffffff,0xa855f7],im=new THREE.InstancedMesh(sphG(0.13,6,4),new THREE.MeshLambertMaterial({color:0xffffff}),FLW.length),o=new THREE.Object3D(),c=new THREE.Color();
 FLW.forEach(([x,y,z,k],i)=>{o.position.set(x,y,z);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,c.setHex(cols[k%5]))});scene.add(im)}

/* ---------- zona baru di peta ---------- */
[['Balai Ksatria','Markas Ksatria Kebersihan · Kapten Raka',902,494,30],['Pandai Besi Pak Gatot','Toko senjata & tempa',829,563,24],['Zirah Kencana','Toko armor · Bu Sekar',829,610,20],['Menara Ajaib','Ramuan & kostum · Kak Laras',976,559,22],
 ['Wisma Bintang','Penginapan · isi energi gratis',975,611,20],['Arena Ksatria','Latihan & tantangan Raja Gumpal',996,415,40],['Ladang Liar','⚠ Hati-hati monster sampah!',870,400,62],['Alun-alun Kota Petualang','Air mancur Ksatria Pilar Mas',902,568,32]].reverse().forEach(z=>ZONES.unshift(z));
ZONES.splice(8,0,['Kota Petualang','Kota para Ksatria Kebersihan',917,489,200,1]);

/* ---------- penanda di peta kecil ---------- */
function rpgMMf(){const bn=benuaMM();if(!bn){const[a0,b0]=[mx(790),my(338)],[a1,b1]=[mx(1045),my(640)];mg.fillStyle='rgba(91,154,60,.55)';mg.fillRect(a0,b0,a1-a0,b1-b0);mg.strokeStyle='#d9a521';mg.lineWidth=2;mg.strokeRect(a0,b0,a1-a0,b1-b0);
 mg.fillStyle='rgba(232,220,200,.8)';const[ax,ay]=P2(AX,AZ);mg.beginPath();mg.arc(mx(ax),my(ay),AR/S*k,0,7);mg.fill()}
 const p=pl.position;STARS.forEach(s=>{if(!s.m.visible)return;if(Math.hypot(s.x-p.x,s.z-p.z)>90)return;const[u,v]=P2(s.x,s.z);mg.fillStyle='#ffd23f';mg.fillRect(mx(u)-1.5,my(v)-1.5,3,3)});
 MONS.forEach(m=>{if(m.dead||m.static)return;dot(m.g.position.x,m.g.position.z,m.d.ket?'#ea580c':m.d.boss?'#7e22ce':'#a855f7',m.d.ket?5:m.d.boss?6:3.5,'#fff')});
 Object.values(KN).forEach(n=>dot(n.g.position.x,n.g.position.z,'#d9a521',4,'#10335f'));arahMM()}

/* ---------- interaksi terdekat (monster, peti, papan) ---------- */
const BOARDO={name:'Papan Misi Harian',verb:'Baca ',btn:'BACA',talk(){openPanel('misi')}};
function rpgNearF(p){if(ACT||DRIVE||FLY||B)return;let best=null,bd_=9;for(const o of BNO){if(o.ada&&!o.ada())continue;const d=Math.hypot(o.x-p.x,o.z-p.z);if(d<o.r&&d<bd_){bd_=d;best=o}}
 MONS.forEach(m=>{if(m.dead)return;const d=Math.hypot(m.g.position.x-p.x,m.g.position.z-p.z),r=m.d.boss?5.5:m.static?2.4:3.2;if(d<r&&d<bd_){bd_=d;best=m}});
 CHESTS.forEach((c,i)=>{if(RS.chests.includes(i))return;const d=Math.hypot(c.x-p.x,c.z-p.z);if(d<2.4&&d<bd_){bd_=d;best={name:'Peti Harta',verb:'Buka ',btn:'BUKA',talk:()=>openChest(i)}}});
 if(BOARD){const d=Math.hypot(BOARD.x-p.x,BOARD.z-p.z);if(d<2.6&&d<bd_){bd_=d;best=BOARDO}}
 if(!best){if(!near||near===CAT)near=duelNear(p)||near;return}let dn=99;if(near&&near.jarak)dn=near.jarak(p);else if(near&&near!==CAT){const q=near.g?near.g.position:near.at;if(q)dn=Math.hypot(q.x-p.x,q.z-p.z)}if(bd_<dn)near=best}

/* ---------- peristiwa dari game ---------- */
function rpgEvF(k,v){if(k==='mission'){gainXP(120);addKoin(25);SFX.win();setTimeout(storyCheck,50)}
 else if(k==='klakson'){klakson(v);return}else if(k==='tabrak'){benturan(v);return}
 else if(k==='item'){gainXP(8);SFX.coin()}else if(k==='quiz'){SFX.benar();gainXP(10)}
 else if(k==='jajan'){const e=enJajan(v);SFX.makan();addEn(e);gainXP(5);RS.st.jajan++;daily('jajan');floatTxt('+'+e+' ⚡','#4ade80')}
 else if(k==='zone'){if(!v)return;if(!RS.zones.includes(v)){RS.zones.push(v);gainXP(15);achCheck()}RS.daily.zs=RS.daily.zs||[];if(!RS.daily.zs.includes(v)){RS.daily.zs.push(v);daily('zone')}}
 else if(k==='talk'){if(v===CAT){SFX.pet('mochi');RS.st.pet++;daily('pet');achCheck()}else if(v&&npcs.includes(v)&&v.name){daily('talk');if(!RS.talked.includes(v.name)){RS.talked.push(v.name);gainXP(5)}}}
 rsave()}

/* ---------- pembaruan per bingkai ---------- */
const POPS=[];let popT=0;let lastP=null,wasD=false,wasF=false,achT=0,started2=false,tiredT=0;const lp=new THREE.Vector3();
function rpgTickF(dt,t,p,moving,fast){suaraTick(dt,p,moving,fast);fightTick(dt,t);benuaTick(dt,t,p);duelTick();petTick(dt,t,moving);tqUpdate(dt);ftUpdate(dt);spkUpdate(dt);FXL.update(dt);npcTick(dt,t,p);kilauTick(dt);kendaraanTick();if(trainCD>0)trainCD-=dt;
 if(playing&&!started2){started2=true;achReady=true;storyCheck();achCheck();
  popT=0.8;if(!RS.intro)POPS.push(()=>{RS.intro=true;RS.bab=0;rsave(true);say('📣 BARU! Kota Petualang','Gerbang batu raksasa sudah terbuka di <b>utara Kolam Dewasa</b>! 🏰<br>Di sana ada <b>Balai Ksatria, Pandai Besi, Toko Armor, Menara Ajaib, Penginapan, dan Arena</b>.<br>Ikuti <b>panah emas di tanah</b> untuk menemui <b>Kapten Raka</b> dan jadi <b>Ksatria Kebersihan</b>!',[{t:'Ayo berangkat! ⚔️',p:1}])});if(giftPending)POPS.push(gift)}
 if(POPS.length&&playing&&!dlgOpen&&!PANEL&&!B){popT-=dt;if(popT<=0){popT=0.6;POPS.shift()()}}
 // energi
 const sp=!swim&&fast&&moving&&!DRIVE&&!FLY&&!RIDE.on;if(ACT){addEn(dt*(ACT.clip==='Tidur'?30:10))}else if(sp){addEn(-dt*5*(RS.eq.sepatu==='sepatu-angin'?0.7:1))}else if(swim&&fast&&moving){addEn(-dt*3)}else if(!B)addEn(dt*(moving?2:3.5));
 if(RS.en<=0.5&&sp&&tiredT<=0){tiredT=8;toast('Capek! ⚡','Energi habis, tidak bisa lari. Jajan, minum ramuan, atau istirahat.')}if(tiredT>0)tiredT-=dt;
 // statistik
 if(swim&&playing){RS.st.swim+=dt;daily('swim',dt)}if(sp&&lastP){const d=Math.hypot(p.x-lp.x,p.z-lp.z);if(d<3){RS.st.run+=d;daily('run',d)}}lp.copy(p);lastP=1;
 if(DRIVE&&!wasD){RS.st.drive++;daily('ride');achCheck()}if(FLY&&!wasF){RS.st.fly++;daily('ride');achCheck()}wasD=DRIVE;wasF=FLY;
 // bintang
 const mg_=magV();STARS.forEach(s=>{if(!s.m.visible){s.t-=dt;if(s.t<=0&&Math.hypot(s.x-p.x,s.z-p.z)>12)s.m.visible=true;return}s.m.rotation.y=t/500+s.ph;s.m.position.y=1.25+Math.sin(t/400+s.ph)*0.18;
  if(!DRIVE&&!FLY&&Math.hypot(s.x-p.x,s.z-p.z)<mg_&&Math.abs(p.y+1-s.m.position.y)<2.5){s.m.visible=false;s.t=180;RS.st.star++;RS.koin+=1;SFX.coin();floatTxt('+1 🪙','#ffd23f');burst(s.x,1.3,s.z,8,0xffd23f,2.5);gainXP(3,true);daily('star');if(RS.st.star%5===0)storyCheck();hudR();rsave()}});
 // peti
 CHESTS.forEach(c=>{if(c.opening!==undefined&&c.opening<1){c.opening=Math.min(1,c.opening+dt*1.5);c.lid.rotation.x=-1.9*c.opening}});
 // monster
 if(B)monIsi(B.m.g,true);else monRinci(p);
 MONS.forEach(m=>{const g=m.g,b=g.userData.body;
  if(m.dead){m.rs-=dt;if(m.rs<=0&&(m.static||Math.hypot(m.hx-p.x,m.hz-p.z)>16)){m.dead=false;g.visible=true;g.position.set(m.hx,0,m.hz);if(!m.static)burst(m.hx,1,m.hz,10,0xa855f7,2)}return}
  const dpl=Math.hypot(g.position.x-p.x,g.position.z-p.z);m.lb.visible=!m.static&&dpl<(m.d.boss?45:22);if(dpl>110)return;if(dpl<60&&g.userData.gerak)g.userData.gerak(t+m.ph*400);
  if(m.d.boss)m.lb.material.opacity=RS.lv<(m.d.req||6)?0.6:1;
  if(b){if(m.g.userData.float){b.position.y=0.25+Math.sin(t/300+m.ph)*0.2;b.rotation.z=Math.sin(t/500+m.ph)*0.12}else{const sq=Math.sin(t/(m.d.boss?260:170)+m.ph);b.scale.set(1+sq*0.06,1-sq*0.08,1+sq*0.06)}
   if(m.flash>0){m.flash-=dt;b.visible=Math.floor(m.flash*20)%2===0}else b.visible=true}
  if(B&&B.m===m){fightMon(m,dt,t);return}
  m.bx=g.position.x;m.bz=g.position.z;if(m.static)return;
  if(dpl<7&&!m.d.boss){let dd=Math.atan2(p.x-g.position.x,p.z-g.position.z)-g.rotation.y;dd=Math.atan2(Math.sin(dd),Math.cos(dd));g.rotation.y+=dd*Math.min(1,dt*5);return}
  if(m.d.boss){g.rotation.y+=Math.sin(t/2000)*dt*0.3;return}
  if(m.wait>0){m.wait-=dt;return}const ex=m.tx-g.position.x,ez=m.tz-g.position.z,el=Math.hypot(ex,ez);
  if(el<0.3){m.wait=1+srnd()*3;for(let k=0;k<6;k++){const a=srnd()*6.28,r=srnd()*m.home,x=m.hx+Math.cos(a)*r,z=m.hz+Math.sin(a)*r;if(!hit(x,z)&&!inPool(x,z)){m.tx=x;m.tz=z;break}}return}
  const s=Math.min(el,(m.g.userData.float?1.6:1.1)*dt),nx=g.position.x+ex/el*s,nz=g.position.z+ez/el*s;if(hit(nx,nz)){m.tx=g.position.x;m.tz=g.position.z;return}g.position.x=nx;g.position.z=nz;
  let dd=Math.atan2(ex,ez)-g.rotation.y;dd=Math.atan2(Math.sin(dd),Math.cos(dd));g.rotation.y+=dd*Math.min(1,dt*6)});
 // hiasan bergerak (hanya bila dekat)
 const inK=p.x>KX0-60&&p.z<KZ1+60;
 if(inK){FLAGS.forEach(f=>{const a=f.geometry.attributes.position,bs=f.userData.base,w=a.count;for(let i=0;i<w;i++){const x=bs[i*3];a.array[i*3+2]=bs[i*3+2]+Math.sin(x*2.6-t/260)*0.16*x}a.needsUpdate=true});
  FLAMES.forEach((f,i)=>{f.scale.set(1+Math.sin(t/70+i)*0.12,1+Math.sin(t/55+i*2)*0.25,1+Math.cos(t/80+i)*0.12)});
  if(GRIND)GRIND.rotation.x+=dt*4;if(FURN)FURN.material.color.setHSL(0.07,1,0.5+Math.sin(t/150)*0.08);
  CRYS.forEach((c,i)=>{const a=t/1400+i*Math.PI/2;c.position.set(Math.cos(a)*6.6,10+Math.sin(t/600+i)*1.2+i*1.3,Math.sin(a)*6.6);c.rotation.y=t/300});
  SMOKE.forEach(s=>{s.userData.t=(s.userData.t+dt*0.18)%1;const u=s.userData.t,b=s.userData.base;s.position.set(b.x+Math.sin(u*6+t/900)*0.6*u,b.y+u*7,b.z+u*1.5);s.scale.setScalar(1+u*3.5);s.material.opacity=0.45*(1-u)});
  if(JETR)JETR.forEach(d=>{d.userData.t=(d.userData.t+dt*0.8)%1;const u=d.userData.t,a=d.userData.a;d.position.set(Math.cos(a)*(0.6+u*1.6),3.6+Math.sin(u*Math.PI)*1.5-u*0.4,Math.sin(a)*(0.6+u*1.6))});
  DYN.forEach(o=>{if(o.userData.spin)o.rotation.y=t/700})}
 // malam: jendela & cahaya menyala
 const nf=Math.max(0,1-dayF*1.4);WIN.emissiveIntensity=nf*1.15;GLOWS.forEach(s=>{s.material.opacity=Math.max(s.userData.day,nf*0.9)*(0.9+Math.sin(t/90+s.id)*0.1)});
 CHESTS.forEach(c=>{if(c.gl.visible)c.gl.material.opacity=0.55+Math.sin(t/250)*0.3});
 arahTick(dt,t,p);
 eqUpdate(dt,t,moving,fast);
 if(hurtT>0){hurtT-=dt;$('hurt').style.opacity=Math.min(1,hurtT*2.5)}else $('hurt').style.opacity=0;
 if((hudT+=dt)>0.25){hudT=0;hudR()}if((achT+=dt)>3){achT=0;achCheck()}
 if(rsT>0){rsT-=dt;if(rsT<=0)rsave(true)}}
function gift(){giftPending=false;const n=RS.streak.n,k=Math.min(40,10+3*n);addKoin(k,true);SFX.chest();rsave(true);
 say('🎁 Hadiah Harian',`Selamat datang kembali, ksatria! Hari ke-<b>${n}</b> main berturut-turut 🔥<br>Kamu mendapat <b>${k} koin</b>.<br><small>Misi harian baru sudah siap di 🎒 Tas → 📜 Misi.</small>`,[{t:'Asyik! 🪙',p:1}])}

/* ---------- sambungkan ---------- */
rpgEv=rpgEvF;rpgTick=rpgTickF;rpgNear=rpgNearF;rpgMM=rpgMMf;rpgCanRun=()=>RIDE.on||RS.en>0.5;rpgSpd=()=>RIDE.on?(petP().spd||1)*spdV():spdV();rpgPanelOpen=()=>!!PANEL;rpgBusy=rpgBusyF;rpgSky=benuaSky;
dailyInit();eqRefresh();cosRefresh();hudR();
window.__rpg={KISAH,ARAH,kisahCek,kisahKini,langkah:()=>RS.al,tuju:()=>ARAH.t,jalur:()=>ARAH.L,panggil,KSB,xpMon,WG,bangunW,tampilW,GFX,terapGfx,PT,JR,ptk,GC,monMesh,monIsi,petMesh,kulit,MT,jualNilai,LAMA,PETO,RIDE,rideOn,rideOff,CAT,CAR,HELI,MOBIL,mbl:()=>DRIVE&&MBL,carTabrak,near:()=>near,MPav:()=>MP.av,JOBS,EQ,MT,TP,BNO,BUR,pilihJob,atkV,defV,enMax,critV,xpNeed,hit,fAct,camB,V0,cam,scene,R,step:(d,t)=>rpgTickF(d,t,pl.position,false,false),AVA,STU,HUNT,setYaw:v=>{yaw=v},LAIRS,mp:()=>MP,DU,RINGS,pos:()=>pl.position,fb:()=>B,RS,gainXP,addKoin,openPanel,closePanel,battle,MONS,STARS,CHESTS,KN,openChest,bodyPts,EQG,eqRefresh,cosRefresh,rsave,NPCAT,KOTA,BOSS,storyCheck,dailyInit,restInn,talkRaka};
}
