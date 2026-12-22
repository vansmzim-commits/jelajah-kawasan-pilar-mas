/* ---------- LADANG LIAR: pohon, batu, jamur, tumpukan sampah ---------- */
let sd=91;const srnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const LX0=97,LX1=162,LZ0=-143,LZ1=-97;
{const trunkM=LM2(0x6b4423),leafC=[0x2f7d32,0x3f8f3a,0xd97706,0x0f766e,0x65a30d];
 const tree=(x,z,s)=>{const g=GRP(x,z,srnd()*6,KOTA);MK(g,cylG(0.3*s,0.45*s,3*s,8),trunkM,0,1.5*s,0);const c=leafC[(srnd()*leafC.length)|0];
  [[0,3.6,0,1.9],[1.0,3.1,0.4,1.4],[-0.9,3.2,-0.5,1.5],[0.2,4.6,-0.2,1.3]].forEach(([a,b,cc,r])=>MK(g,sphG(r*s,10,8),LM2(c),a*s,b*s,cc*s));circ.push([x,z,0.55*s])};
 for(let i=0;i<14;i++){const x=LX0+srnd()*(LX1-LX0),z=LZ0+srnd()*(LZ1-LZ0);if(Math.abs(x-GX)<4&&z>-100)continue;tree(x,z,0.8+srnd()*0.5)}
 [[KX0+4,-60],[KX0+4,-75],[KX1-4,-70],[KX1-5,-85],[KX0+5,-90],[198,-140],[192,-136]].forEach(([x,z])=>tree(x,z,1.1));
 const rockM=LM2(0x8b8f97);for(let i=0;i<16;i++){const x=LX0+srnd()*(LX1-LX0+20),z=LZ0+srnd()*(LZ1-LZ0),s=0.5+srnd()*1.1;if(Math.hypot(x-AX,z-AZ)<AR+3)continue;
  const r=MK(KOTA,new THREE.DodecahedronGeometry(1,0),rockM,x,s*0.5,z,s*1.3,s*0.8,s);r.rotation.set(srnd(),srnd()*3,srnd());circ.push([x,z,s*1.1])}
 // jamur & rumput (instanced)
 const stem=new THREE.InstancedMesh(cylG(0.08,0.11,0.35,8),LM2(0xfef3c7),40),cap=new THREE.InstancedMesh(new THREE.SphereGeometry(0.26,10,6,0,Math.PI*2,0,Math.PI/2),LM2(0xdc2626),40),o=new THREE.Object3D();
 for(let i=0;i<40;i++){const x=LX0+srnd()*(LX1-LX0),z=LZ0+srnd()*(LZ1-LZ0),s=0.7+srnd()*0.9;o.position.set(x,0.17*s,z);o.scale.setScalar(s);o.rotation.set(0,0,0);o.updateMatrix();stem.setMatrixAt(i,o.matrix);o.position.y=0.33*s;o.updateMatrix();cap.setMatrixAt(i,o.matrix)}
 KOTA.add(stem,cap);
 const tuft=new THREE.InstancedMesh(coneG(0.18,0.9,5),LM2(0x4d7c2a),220);for(let i=0;i<220;i++){const x=KX0+1+srnd()*(KX1-KX0-2),z=KZ0+1+srnd()*(KZ1-KZ0-2);
  if(z>-92&&srnd()<0.85){o.position.set(0,-9,0);o.scale.setScalar(0.01)}else{o.position.set(x,0.4,z);o.scale.set(1,0.7+srnd()*0.8,1)}o.rotation.set((srnd()-.5)*0.4,0,(srnd()-.5)*0.4);o.updateMatrix();tuft.setMatrixAt(i,o.matrix)}KOTA.add(tuft);
 // papan peringatan
 {const g=GRP(122.5,-95,0,KOTA);BX(g,0.18,2.6,0.18,M_WOOD(),-1.4,1.3,0);BX(g,0.18,2.6,0.18,M_WOOD(),1.4,1.3,0);signBoard(g,'⚠ LADANG LIAR','Monster sampah berkeliaran!',3.4,1.1,0,2.1,0.1,0,'#7f1d1d','#fde68a')}
 {const g=GRP(158.5,-95,0,KOTA);BX(g,0.18,2.6,0.18,M_WOOD(),-1.4,1.3,0);BX(g,0.18,2.6,0.18,M_WOOD(),1.4,1.3,0);signBoard(g,'➜ ARENA KSATRIA','Ladang Liar di kiri',3.4,1.1,0,2.1,0.1,0,'#10335f','#ffd23f')}}
// tumpukan sampah (sarang monster) — edukasi: sampah menumpuk mengundang masalah
const NESTS=[[108,-104],[140,-110],[118,-128],[150,-136],[103,-138],[160,-121]];
NESTS.forEach(([x,z])=>{const g=GRP(x,z,srnd()*6,KOTA);MK(g,new THREE.SphereGeometry(1.6,12,8,0,Math.PI*2,0,Math.PI/2),LM2(0x6b5b3a),0,0,0,1,0.45,1);
 const cs=[0xef4444,0x3b82f6,0xfacc15,0xffffff,0x22c55e,0x9ca3af];for(let i=0;i<9;i++){const a=srnd()*6.28,r=srnd()*1.2,c=cs[i%6];
  if(i%3===0){const b=MK(g,cylG(0.09,0.1,0.42,8),new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:.8}),Math.cos(a)*r,0.55,Math.sin(a)*r);b.rotation.z=1.3}
  else if(i%3===1)MK(g,cylG(0.12,0.12,0.26,10),SILVER,Math.cos(a)*r,0.55,Math.sin(a)*r).rotation.x=1.4;else MK(g,BOXG,LM2(c),Math.cos(a)*r,0.6,Math.sin(a)*r,0.4,0.25,0.3)}
 circ.push([x,z,1.4])});

/* ---------- BINTANG (koin) ---------- */
const STARM=new THREE.MeshPhongMaterial({color:0xffd23f,emissive:0x8a5a00,specular:0xffffff,shininess:90});
const STARS=[];
{const pts=[];let tries=0;
 while(pts.length<26&&tries<900){tries++;const x=KX0+3+srnd()*(KX1-KX0-6),z=KZ0+3+srnd()*(KZ1-KZ0-6);if(hit(x,z)||hit(x+1,z)||hit(x,z+1))continue;if(pts.some(p=>Math.hypot(p[0]-x,p[1]-z)<9))continue;pts.push([x,z])}
 tries=0;let k=0;while(k<18&&tries<1500){tries++;const px=270+srnd()*780,py=420+srnd()*500;if(!inPoly(px,py))continue;const[x,z]=W(px,py);if(hit(x,z)||inPool(x,z)||hit(x+1,z)||hit(x-1,z))continue;
  if(pts.some(p=>Math.hypot(p[0]-x,p[1]-z)<14))continue;pts.push([x,z]);k++}
 pts.forEach(([x,z],i)=>{const m=new THREE.Mesh(STARG,STARM);m.position.set(x,1.25,z);m.scale.setScalar(1.1);m.castShadow=true;scene.add(m);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffe08a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.55}));s.scale.set(2.2,2.2,1);m.add(s);
  STARS.push({m,x,z,t:0,ph:i})})}

/* ---------- PETI HARTA ---------- */
const CHESTS=[
 {at:[...freeSpot(550,470)],clue:'Di dekat patung panda & beruang di Saung Mini Zoo.',where:'Kawasan'},
 {at:[...freeSpot(384,880)],clue:'Di antara tanaman Kebun Anggur, dekat gerbang selatan.',where:'Kawasan'},
 {at:[...freeSpot(318,625)],clue:'Di kaki Menara Pandang, tempat foto dari ketinggian.',where:'Kawasan'},
 {at:[...freeSpot(1030,775)],clue:'Di pojok tenang dekat Saung Kolam Dewasa.',where:'Kawasan'},
 {at:[100,-141],clue:'Di sudut paling barat laut Ladang Liar, dekat tembok.',where:'Kota Petualang'},
 {at:[AX-8.5,AZ+3],clue:'Di dalam Arena Ksatria, dekat boneka latihan.',where:'Kota Petualang'},
 {at:[197,-22.5],clue:'Di taman belakang Wisma Bintang, pojok tenggara kota.',where:'Kota Petualang'},
 {at:[GX+11,-90],clue:'Di belakang Balai Ksatria, sisi timur.',where:'Kota Petualang'}];
CHESTS.forEach((c,i)=>{const g=GRP(c.at[0],c.at[1],srnd()*6.28,scene);const wd=M_WOOD(1,1);BX(g,1.2,0.65,0.8,wd,0,0.33,0);[-0.45,0,0.45].forEach(x=>BX(g,0.1,0.68,0.84,GOLD,x,0.34,0,0,false));
 const lid=new THREE.Group();lid.position.set(0,0.66,-0.4);g.add(lid);const lm=MK(lid,new THREE.CylinderGeometry(0.4,0.4,1.2,12,1,false,0,Math.PI),wd,0,0,0.4,1,1,1,0,true);lm.rotation.z=Math.PI/2;lm.rotation.y=Math.PI/2;lm.scale.set(1,1,1);
 [-0.45,0.45].forEach(x=>{const b=MK(lid,new THREE.TorusGeometry(0.41,0.05,6,12,Math.PI),GOLD,x,0,0.4,1,1,1,Math.PI/2,false)});MK(g,BOXG,GOLD,0,0.5,0.42,0.2,0.24,0.06,0,false);
 const gl=glowSprite(g,0,1.0,0,3,0xffe08a,0.6);c.g=g;c.lid=lid;c.gl=gl;c.x=c.at[0];c.z=c.at[1];circ.push([c.x,c.z,0.7]);
 if(RS.chests.includes(i)){lid.rotation.x=-1.9;gl.visible=false}});
const CHLOOT=[[60,'balon'],[70,null],[80,'ramuan'],[90,null],[100,'ramuan'],[120,null],[110,'ramuan'],[150,null]];
function openChest(i){const c=CHESTS[i];if(!c)return;if(RS.chests.includes(i)){say('Peti Harta','Peti ini sudah kosong. Cari peti lain di Peta Harta! 🗺️');return}
 RS.chests.push(i);RS.st.chest++;const[k,extra]=CHLOOT[i];c.gl.visible=false;c.opening=0;SFX.chest();let msg=`Kamu menemukan <b>${k} koin</b> dan <b>60 XP</b>!`;
 if(extra==='ramuan'){RS.pot.besar++;msg+='<br>Bonus: <b>⚗️ Ramuan Besar</b>!'}if(extra==='balon'&&!RS.cos.includes('balon')){RS.cos.push('balon');msg+='<br>Bonus: kostum <b>🎈 Balon Bintang</b>!'}
 if(RS.chests.length===CHESTS.length&&!RS.cos.includes('mahkota')){RS.cos.push('mahkota');RS.cosOn.push('mahkota');msg+='<br>👑 Semua peti ditemukan! Kamu mendapat <b>Mahkota Bintang</b>!';cosRefresh()}
 addKoin(k);gainXP(60);rsave(true);say('🎁 Peti Harta ('+RS.chests.length+'/'+CHESTS.length+')',msg,[{t:'Hore!',p:1}]);daily('chest');storyCheck()}

/* ---------- MONSTER SAMPAH ---------- */
const MT={
 gumpal:{n:'Gumpal Sampah',lv:1,hp:12,atk:4,xp:24,koin:6,say:['melempar kulit pisang','mencipratkan air kotor','menggelinding menabrakmu'],tip:'Sampah sisa makanan termasuk sampah <b>organik</b> (tong hijau), bisa jadi pupuk kompos!'},
 plastik:{n:'Hantu Plastik',lv:3,hp:18,atk:6,xp:38,koin:9,say:['membungkusmu dengan plastik','berputar-putar membuat pusing','menyemburkan sedotan'],tip:'Plastik butuh ratusan tahun untuk terurai. Bawa tas belanja sendiri ya! Buang plastik ke tong <b>anorganik</b> (kuning).'},
 kaleng:{n:'Kaleng Nakal',lv:5,hp:26,atk:8,xp:56,koin:13,say:['melompat menghantammu','menggelindingkan tutup kaleng','berbunyi klontang keras'],tip:'Kaleng bisa <b>didaur ulang</b> jadi barang baru. Kumpulkan dan setor ke bank sampah!'},
 lumpur:{n:'Lumpur Raksasa',lv:7,hp:36,atk:11,xp:80,koin:18,say:['menyemprot lumpur bau','menenggelamkan kakimu','menjulurkan tangan lengket'],tip:'Selokan yang tersumbat sampah bikin <b>banjir</b>. Jangan buang sampah ke selokan atau sungai!'},
 raja:{n:'Raja Gumpal',lv:10,hp:95,atk:14,xp:320,koin:120,boss:true,say:['menjatuhkan gunungan sampah','mengguncang tanah','memanggil bau busuk','meniup angin kotor'],tip:'Kamu mengalahkan Raja Gumpal! Ingat <b>3R</b>: <b>Reduce</b> (kurangi), <b>Reuse</b> (pakai ulang), <b>Recycle</b> (daur ulang).'},
 boneka:{n:'Boneka Latihan',lv:1,hp:20,atk:0,xp:6,koin:0,train:true,say:['bergoyang pelan'],tip:'Latihan selesai! Coba juga 💡 Jurus Pintar, serangannya 2× lebih kuat.'}};
const MONS=[];
const eyeW=LM2(0xffffff),eyeK=LM2(0x111111);
function monMesh(t){const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.body=b;const eyes=(y,z,s=1,sp=0.22)=>{[-1,1].forEach(e=>{P_(b,sphG(0.14*s,10,8),eyeW,e*sp*s,y,z,1,1.15,0.6,true);P_(b,sphG(0.075*s,8,6),eyeK,e*sp*s,y+0.01,z+0.07*s)})};
 if(t==='gumpal'||t==='lumpur'||t==='raja'){const big=t==='raja'?2.4:t==='lumpur'?1.6:1,col=t==='lumpur'?0x6b4f2a:t==='raja'?0x4d7c0f:0x7c8f3a;
  const m=new THREE.MeshPhongMaterial({color:col,shininess:60,specular:0x445522});P_(b,sphG(0.65,16,12),m,0,0.55,0,1.1,0.85,1,true);P_(b,sphG(0.35,10,8),m,0.45,0.3,0.2,1,0.7,1);P_(b,sphG(0.3,10,8),m,-0.5,0.25,-0.1,1,0.7,1);
  eyes(0.75,0.5,1.1);const mo=P_(b,new THREE.TorusGeometry(0.16,0.04,6,12,Math.PI),eyeK,0,0.5,0.6);mo.rotation.z=Math.PI;
  P_(b,new THREE.TorusGeometry(0.16,0.05,6,10,Math.PI*0.8),LM2(0xfacc15),0.15,1.1,0.1).rotation.set(0.3,0.5,0.9);P_(b,BOXG,LM2(0xef4444),-0.3,1.0,0.25,0.22,0.08,0.18).rotation.set(0.4,0.2,0.6);
  P_(b,cylG(0.06,0.07,0.25,8),new THREE.MeshLambertMaterial({color:0x60a5fa,transparent:true,opacity:.8}),0.35,0.95,-0.2).rotation.z=0.9;
  if(t==='raja'){P_(b,cylG(0.42,0.42,0.3,10,true),GOLD,0,1.25,0);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;P_(b,coneG(0.1,0.3,4),GOLD,Math.cos(a)*0.4,1.5,Math.sin(a)*0.4);P_(b,sphG(0.06,6,4),i%2?GEMR:GEMB,Math.cos(a)*0.42,1.25,Math.sin(a)*0.42)}
   const cp=P_(b,BOXG,LM2(0x7e22ce),0,0.55,-0.6,1.2,0.9,0.06);cp.rotation.x=0.25}
  g.scale.setScalar(big);g.userData.h=1.4*big}
 else if(t==='plastik'){const m=new THREE.MeshPhongMaterial({color:0xf8fafc,transparent:true,opacity:.82,shininess:100,specular:0xffffff});P_(b,sphG(0.5,14,10),m,0,0.9,0,1,1.1,0.9,true);
  const sk=P_(b,coneG(0.55,0.8,12,true),m,0,0.35,0);sk.rotation.x=Math.PI;[-1,1].forEach(s=>P_(b,new THREE.TorusGeometry(0.16,0.035,6,12,Math.PI),m,s*0.22,1.42,0));eyes(0.95,0.42,1);
  P_(b,new THREE.TorusGeometry(0.1,0.03,6,10),eyeK,0,0.72,0.46);g.userData.h=1.7;g.userData.float=1}
 else if(t==='kaleng'){P_(b,cylG(0.42,0.42,1.0,16),SILVER,0,0.75,0,1,1,1,true);P_(b,cylG(0.43,0.43,0.45,16),LM2(0xdc2626),0,0.8,0);P_(b,cylG(0.36,0.42,0.06,16),IRON,0,1.28,0);
  P_(b,new THREE.TorusGeometry(0.08,0.025,6,10),IRON,0.15,1.32,0).rotation.x=Math.PI/2;eyes(0.95,0.42,1);[-1,1].forEach(s=>{P_(b,cylG(0.06,0.06,0.3,6),IRON,s*0.2,0.12,0);P_(b,BOXG,LM2(0x1f2937),s*0.2,0.03,0.06,0.16,0.08,0.24)});g.userData.h=1.5}
 else if(t==='boneka'){g.userData.h=2.6}
 return g}
function mkMon(t,x,z,home){const d=MT[t];const g=t==='boneka'?new THREE.Group():monMesh(t);g.position.set(x,0,z);scene.add(g);
 const lb=label(d.n,(d.boss?'BOSS · ':'')+'Lv '+d.lv,d.boss?3.6:2.6);lb.position.y=(g.userData.h||1.5)/(g.scale.x||1)+0.5;g.add(lb);
 const m={t,d,g,lb,x,z,hx:x,hz:z,home:home||5,tx:x,tz:z,wait:srnd()*3,dead:false,rs:0,hp:d.hp,name:d.n,ph:srnd()*6,verb:'Lawan ',btn:'LAWAN',flash:0,
  talk(){battle(m)}};if(t==='boneka'){m.verb='Latihan dengan ';m.btn='LATIH';lb.visible=false}MONS.push(m);return m}
[[108,-100,'gumpal'],[114,-108,'gumpal'],[134,-104,'plastik'],[146,-112,'gumpal'],[127,-116,'plastik'],[102,-121,'kaleng'],[140,-125,'kaleng'],[118,-134,'lumpur'],[155,-130,'plastik'],[150,-141,'lumpur'],[160,-104,'gumpal'],[106,-140,'kaleng']]
 .forEach(([x,z,t])=>mkMon(t,x,z,6));
[[...freeSpot(520,640)],[...freeSpot(640,720)],[...freeSpot(450,860)]].forEach(([x,z])=>mkMon('gumpal',x,z,4));
const BOSS=mkMon('raja',AX,AZ-1,3);BOSS.g.rotation.y=Math.PI;
[[-7,-4],[7,-4],[0,-8.5]].forEach(([dx,dz])=>{const m=mkMon('boneka',AX+dx,AZ+dz,0);m.static=true});
