/* ---------- bangunan Kota Petualang ---------- */
// atap pelana: dua bidang miring + segitiga ujung
function gable(g,w,d,h,y,mRoof,mWall,x=0,z=0,over=0.6){const half=w/2+over,sl=Math.hypot(half,h),ang=Math.atan2(h,half);
 [-1,1].forEach(s=>{const r=BX(g,sl,0.22,d+over*2,mRoof,x+s*half/2,y+h/2,z);r.rotation.z=-s*ang});
 const sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(0,h);sh.closePath();const tg=new THREE.ShapeGeometry(sh);
 [-1,1].forEach(s=>{const m=new THREE.Mesh(tg,mWall);m.position.set(x,y,z+s*d/2);if(s<0)m.rotation.y=Math.PI;m.castShadow=true;g.add(m)});
 BX(g,0.3,0.3,d+over*2+0.1,GOLD,x,y+h+0.05,z,0,false)}
function archWin(g,x,y,z,w,h,ry=0){const m=BX(g,w,h,0.12,WIN,x,y,z,ry,false);const t=MK(g,new THREE.CircleGeometry(w/2,16,0,Math.PI),WIN,x,y+h/2,z,1,1,1,ry,false);t.position.x+=Math.sin(ry)*0.061;t.position.z+=Math.cos(ry)*0.061;
 BX(g,w+0.18,0.12,0.18,GOLD,x,y-h/2,z,ry,false)}
const NPCAT={};// posisi berdiri NPC kota (dunia)

// ===== BALAI KSATRIA (markas guild) =====
let BOARD=null;
{const g=GRP(GX,-80,0,KOTA);
 BX(g,32,1.3,21,M_STONE(8,5),0,0.65,0);BX(g,32.6,0.25,21.6,M_DSTONE(8,5),0,1.38,0);
 for(let i=0;i<4;i++)BX(g,14-i*0.0,0.32,1.0,M_DSTONE(4,1),0,0.16+i*0.32,13.2-i*0.9);
 BX(g,15,1.3,3.6,M_DSTONE(4,1),0,0.65,11.7);
 // aula utama
 BX(g,26,8.2,15,M_MARBLE(6,2),0,5.4,-1.5);BX(g,26.6,0.5,15.6,GOLD,0,9.6,-1.5);
 for(let i=-2;i<=2;i++){if(i===0)continue;archWin(g,i*5,5.2,6.06,1.8,3.2)}
 [-1,1].forEach(s=>{for(let k=-1;k<=1;k++)archWin(g,s*13.06,5.2,-1.5+k*4.5,1.8,3.2,s*Math.PI/2)});
 // pintu besar
 BX(g,4.2,5.6,0.3,M_WOOD(2,2),0,4.1,6.1);MK(g,new THREE.CircleGeometry(2.1,20,0,Math.PI),M_WOOD(),0,6.9,6.26,1,1,1,0,false);BX(g,0.12,5.4,0.4,GOLD,0,4.1,6.18,0,false);
 for(let r=0;r<4;r++)for(let c=-1;c<=1;c+=2)MK(g,sphG(0.09,6,4),GOLD,c*1.0,2.4+r*1.2,6.3,1,1,1,0,false);
 [-0.6,0.6].forEach(x=>MK(g,new THREE.TorusGeometry(0.22,0.04,6,14),GOLD,x,4.0,6.35,1,1,1,0,false));
 // serambi tiang marmer
 for(let i=0;i<6;i++){const x=-11+i*4.4;MK(g,cylG(0.55,0.6,6.8,16),M_MARBLE(1,3),x,4.8,8.6);MK(g,cylG(0.85,0.85,0.4,16),GOLD,x,1.6,8.6);MK(g,BOXG,GOLD,x,8.35,8.6,1.5,0.45,1.5)}
 BX(g,26,1.2,3.2,M_MARBLE(6,1),0,9.15,8.3);BX(g,26.6,0.25,3.6,GOLD,0,9.85,8.3,0,false);
 {const sh=new THREE.Shape();sh.moveTo(-13.3,0);sh.lineTo(13.3,0);sh.lineTo(0,4.2);sh.closePath();const pg=new THREE.ExtrudeGeometry(sh,{depth:3.2,bevelEnabled:false});const p=new THREE.Mesh(pg,M_MARBLE(0.08,0.2));p.position.set(0,9.95,6.7);p.castShadow=true;g.add(p);
  const em=new THREE.Mesh(new THREE.CircleGeometry(1.5,24),new THREE.MeshLambertMaterial({map:crestTex('#10335f','#e0a92a',256,256,'')}));em.position.set(0,11.4,9.92);g.add(em);MK(g,new THREE.TorusGeometry(1.5,0.12,6,24),GOLD,0,11.4,9.93,1,1,1,0,false);
  [-1,1].forEach(s=>{const e=BX(g,13.6,0.3,0.3,GOLD,s*6.6,11.95,9.95,0,false);e.rotation.z=-s*0.305})}
 signBoard(g,'BALAI KSATRIA','Markas Ksatria Kebersihan Pilar Mas',9,1.5,0,9.15,9.95,0,'#10335f','#ffd23f');
 // atap & kubah
 BX(g,25,1.0,14,M_ROOF('#1e40af','#172554',6,4),0,10.3,-1.5);MK(g,cylG(5.2,5.4,2.4,28),M_MARBLE(6,1),0,12,-2);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;archWin(g,Math.sin(a)*5.43,12,-2+Math.cos(a)*5.43,0.8,1.3,a)}
 MK(g,new THREE.SphereGeometry(5.3,28,14,0,Math.PI*2,0,Math.PI/2),M_ROOF('#2563eb','#1e3a8a',6,3),0,13.2,-2);
 for(let i=0;i<8;i++){const rib=MK(g,new THREE.TorusGeometry(5.32,0.09,6,20,Math.PI/2),GOLD,0,13.2,-2,1,1,1,i/8*Math.PI*2,false);rib.rotation.order='YXZ';rib.rotation.x=0;rib.rotation.z=0}
 MK(g,cylG(0.7,0.9,1.4,12),GOLD,0,19,-2);MK(g,coneG(0.8,1.6,12),GOLD,0,20.5,-2);const st=dyn(MK(g,STARG,GOLD,0,22.2,-2,1.6,1.6,1.6));st.userData.spin=1;glowSprite(g,0,22.2,-2,6,0xffe08a,0.25);
 // bendera di empat sudut atap
 [[-12.4,5.6],[12.4,5.6],[-12.4,-8.6],[12.4,-8.6]].forEach(([x,z],i)=>{MK(g,cylG(0.07,0.07,4,6),IRON,x,12.6,z,1,1,1,0,false);MK(g,sphG(0.15,8,6),GOLD,x,14.65,z,1,1,1,0,false);dyn(flag(g,x+0.05,13.6,z,i%2?FLAGRED:FLAGTX,1.5,2.2))});
 // spanduk panjang di dinding depan
 [-8,8].forEach(x=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(2,5.4),new THREE.MeshLambertMaterial({map:FLAGTX,side:THREE.DoubleSide}));b.position.set(x,5.6,6.12);g.add(b);BX(g,2.4,0.14,0.14,GOLD,x,8.35,6.2,0,false)});
 // patung panda penjaga
 [-6.3,6.3].forEach(x=>{BX(g,2.0,1.4,2.0,M_MARBLE(1,1),x,2.0,13.2);BX(g,2.2,0.2,2.2,GOLD,x,2.75,13.2,0,false);const W_=LM2(0xf8fafc),K_=LM2(0x1f2937);
  MK(g,sphG(0.75,16,12),W_,x,3.5,13.2,1,0.9,0.85);MK(g,sphG(0.55,16,12),W_,x,4.55,13.3);[-0.38,0.38].forEach(e=>{MK(g,sphG(0.18,8,6),K_,x+e,5.0,13.25);MK(g,sphG(0.14,8,6),K_,x+e*0.55,4.62,13.75,1,1.2,0.5)});MK(g,sphG(0.08,8,6),K_,x,4.42,13.85);
  [-0.6,0.6].forEach(e=>{MK(g,sphG(0.26,8,6),K_,x+e,3.6,13.75,1,1.3,1);MK(g,sphG(0.28,8,6),K_,x+e*0.7,2.95,13.8,1,0.8,1.2)});MK(g,STARG,GOLD,x,3.6,13.95,0.35,0.35,0.35)});
 torch(g,-3.6,3.6,11.2,0.6);torch(g,3.6,3.6,11.2,0.6);
 colB(g,0,0.8,16,12.6);
 // papan misi harian
 {const b=GRP(-12,15.5,0.25,g);BX(b,0.22,3.4,0.22,M_WOOD(),-1.8,1.7,0);BX(b,0.22,3.4,0.22,M_WOOD(),1.8,1.7,0);BX(b,3.9,2.1,0.16,M_WOOD(2,1),0,2.1,0);
  const nt=cv(512,288,(q)=>{q.fillStyle='#7c4a24';q.fillRect(0,0,512,288);q.fillStyle='#ffd23f';q.font='900 40px Nunito,sans-serif';q.textAlign='center';q.fillText('PAPAN MISI HARIAN',256,48);
   [[30,70,-0.05],[190,80,0.04],[350,66,-0.02],[70,170,0.05],[250,176,-0.04],[390,168,0.03]].forEach(([x,y,r],i)=>{q.save();q.translate(x+50,y+45);q.rotate(r);q.fillStyle=['#fef9c3','#e0f2fe','#fce7f3'][i%3];q.fillRect(-50,-45,100,90);q.fillStyle='#ef4444';q.beginPath();q.arc(0,-38,6,0,7);q.fill();
    q.fillStyle='#475569';for(let k=0;k<4;k++)q.fillRect(-36,-18+k*16,72-(k%2)*20,5);q.restore()})});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(3.7,2.0),new THREE.MeshLambertMaterial({map:nt}));m.position.set(0,2.1,0.09);b.add(m);const rf=BX(b,4.5,0.15,1.0,M_ROOF('#b91c1c','#7f1d1d',2,1),0,3.5,0.1);rf.rotation.x=0.25;
  colB(b,0,0,2.0,0.3);const[wx,wz]=toW(b,0,1.3);BOARD={x:wx,z:wz}}
 NPCAT.raka=toW(g,3.2,15.2)}

// ===== PANDAI BESI PAK GATOT =====
let GRIND=null,FURN=null;const SMOKE=[];
{const g=GRP(110,-50,Math.PI/2,KOTA);// depan menghadap timur (+x dunia)
 BX(g,15,4.2,10,M_STONE(4,1.5),0,2.1,-1);BX(g,16,3.6,11,new THREE.MeshLambertMaterial({color:0xf5ecd8}),0,6.0,-1);
 for(let i=-4;i<=4;i++)BX(g,0.22,3.6,0.22,LM2(0x5b3a1e),i*1.95,6.0,4.6,0,false);BX(g,16.1,0.25,0.25,LM2(0x5b3a1e),0,4.3,4.62,0,false);BX(g,16.1,0.25,0.25,LM2(0x5b3a1e),0,7.7,4.62,0,false);
 for(let i=-3;i<=3;i++){const d=BX(g,0.18,3.0,0.2,LM2(0x5b3a1e),i*2.1+1,6.0,4.63,0,false);d.rotation.z=i%2?0.6:-0.6}
 [-5,0,5].forEach(x=>archWin(g,x,6.1,4.62,1.3,1.6));
 gable(g,16,11,4.2,7.8,M_ROOF('#9a3412','#7c2d12',4,3),new THREE.MeshLambertMaterial({color:0xf5ecd8,side:THREE.DoubleSide}),0,-1);
 // cerobong + asap
 BX(g,2.0,13,2.0,M_DSTONE(1,4),5.5,6.5,-3.5);BX(g,2.5,0.5,2.5,M_DSTONE(),5.5,13.2,-3.5);
 for(let i=0;i<10;i++){const s=dyn(new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x9ca3af,transparent:true,depthWrite:false,opacity:0.5})));s.userData.t=i/10;s.userData.base=(([a,b])=>new THREE.Vector3(a,13.6,b))(toW(g,5.5,-3.5));scene.add(s);SMOKE.push(s)}
 // bengkel terbuka di depan
 BX(g,15,0.25,5,M_DSTONE(4,2),0,0.13,6.6,0,false);[-7,-2.3,2.3,7].forEach(x=>BX(g,0.35,3.6,0.35,M_WOOD(),x,1.8,8.9));
 {const a=BX(g,15.6,0.2,5.6,M_ROOF('#9a3412','#7c2d12',4,2),0,3.9,6.6);a.rotation.x=0.18}
 // tungku
 MK(g,new THREE.SphereGeometry(1.6,16,10,0,Math.PI*2,0,Math.PI/2),M_DSTONE(2,1),-4.6,0.2,5.6);BX(g,3.4,0.4,3.4,M_DSTONE(),-4.6,0.2,5.6);
 FURN=MK(g,new THREE.CircleGeometry(0.62,16,0,Math.PI),new THREE.MeshBasicMaterial({color:0xff7a1a}),-4.6,0.42,7.08,1,1,1,0,false);glowSprite(g,-4.6,1.0,7.4,4.5,0xff8a3a,0.55);
 colC(g,-4.6,5.6,1.7);
 // landasan tempa
 {MK(g,cylG(0.5,0.6,0.8,12),M_WOOD(),0.2,0.4,6.4);const an=new THREE.Group();an.position.set(0.2,0.8,6.4);g.add(an);P_(an,BOXG,IRON,0,0.14,0,0.9,0.22,0.4,true);P_(an,BOXG,IRON,0,0.32,0,1.2,0.18,0.42,true);
  const h=P_(an,coneG(0.2,0.55,8),IRON,-0.82,0.32,0,1,1,1,true);h.rotation.z=Math.PI/2;P_(an,BOXG,IRON,0,-0.05,0,0.5,0.25,0.32,true);
  const ham=P_(an,cylG(0.025,0.025,0.5,6),MWOODL,0.3,0.48,0.1);ham.rotation.z=1.3;P_(an,BOXG,IRON,0.08,0.52,0.1,0.12,0.14,0.14);colC(g,0.2,6.4,0.8)}
 // batu asah berputar
 {const gg=new THREE.Group();gg.position.set(3.0,0,6.6);g.add(gg);BX(gg,0.15,1.0,0.15,M_WOOD(),-0.35,0.5,0);BX(gg,0.15,1.0,0.15,M_WOOD(),0.35,0.5,0);
  GRIND=dyn(P_(gg,cylG(0.45,0.45,0.16,18),LM2(0x9ca3af),0,1.0,0,1,1,1,true));GRIND.rotation.z=Math.PI/2;colC(g,3.0,6.6,0.7)}
 // rak senjata
 {const r=GRP(6.2,6.4,-Math.PI/2,g);BX(r,2.6,0.12,0.5,M_WOOD(),0,0.35,0);BX(r,2.6,0.12,0.2,M_WOOD(),0,1.6,-0.15);BX(r,0.12,1.8,0.12,M_WOOD(),-1.25,0.9,-0.15);BX(r,0.12,1.8,0.12,M_WOOD(),1.25,0.9,-0.15);
  ['pedang-kayu','pedang-besi','pedang-kristal','palu-pelangi','pedang-cahaya'].forEach((id,i)=>{const w=weaponMesh(id);w.scale.setScalar(1.6);w.position.set(-1+i*0.5,0.5,0.0);w.rotation.x=-0.12;r.add(w)});colB(g,6.2,6.4,0.4,1.4)}
 // perisai di dinding depan
 ['perisai-kayu','perisai-besi','perisai-naga'].forEach((id,i)=>{const s=shieldMesh(id);s.scale.setScalar(2.3);s.position.set(-1.5+i*1.6,2.6,4.12);g.add(s)});
 BX(g,0.9,0.9,0.9,M_WOOD(),6.6,0.45,8.4);MK(g,cylG(0.45,0.45,0.9,12),M_WOOD(1,1),-7.2,0.45,8.4);MK(g,cylG(0.42,0.42,0.05,12),WATERM,-7.2,0.88,8.4,1,1,1,0,false);
 signBoard(g,'PANDAI BESI','Pak Gatot · Senjata & Tempa',6,1.4,0,4.6,9.15,0,'#3f1d0b','#fcd34d');
 colB(g,0,-1,8,5.6);NPCAT.gatot=toW(g,-1.8,9.6)}

// ===== ZIRAH KENCANA (toko armor) =====
{const g=GRP(109.5,-29.5,Math.PI/2,KOTA);
 BX(g,13,1.2,9,M_STONE(3,1),0,0.6,-0.5);BX(g,12.4,6.4,8.4,new THREE.MeshLambertMaterial({color:0xfdf6e3}),0,4.4,-0.5);
 for(let i=-1;i<=1;i++)BX(g,0.4,6.4,0.4,GOLD,i*6.1,4.4,3.72,0,false);BX(g,12.8,0.35,0.5,GOLD,0,7.6,3.7,0,false);
 [-3.4,3.4].forEach(x=>{BX(g,3.4,3.2,0.12,WIN,x,3.6,3.72,0,false);BX(g,3.6,0.15,0.3,GOLD,x,2.0,3.8,0,false);BX(g,3.6,0.15,0.3,GOLD,x,5.25,3.8,0,false)});
 BX(g,2.4,3.8,0.18,MBLUE,0,3.1,3.74,0,false);MK(g,new THREE.CircleGeometry(1.2,16,0,Math.PI),MBLUE,0,5.0,3.84,1,1,1,0,false);MK(g,STARG,GOLD,0,5.4,3.9,0.7,0.7,0.5);
 {const r=MK(g,roofG,M_ROOF('#1d4ed8','#1e3a8a',4,3),0,9.4,-0.5,15,3.6,11.4,0);MK(g,sphG(0.3,10,8),GOLD,0,11.3,-0.5)}
 // tenda bergaris & manekin di beranda
 const stripe=cv(256,64,(q)=>{for(let i=0;i<8;i++){q.fillStyle=i%2?'#ffffff':'#1d4ed8';q.fillRect(i*32,0,32,64)}q.fillStyle='#e0a92a';for(let i=0;i<8;i++){q.beginPath();q.moveTo(i*32,48);q.lineTo(i*32+16,64);q.lineTo(i*32+32,48);q.fill()}});
 {const aw=new THREE.Mesh(new THREE.PlaneGeometry(12.4,3.2),new THREE.MeshLambertMaterial({map:stripe,side:THREE.DoubleSide}));aw.position.set(0,6.4,5.2);aw.rotation.x=-1.15;g.add(aw)}
 BX(g,13,0.3,4.4,M_WOOD(4,1),0,0.15,6.1,0,false);
 const sets=[['helm-kulit','rompi-kulit','perisai-kayu',-4.4],['helm-besi','zirah-besi','perisai-besi',4.4],['helm-emas','zirah-emas','perisai-naga',-2.0]];
 sets.forEach(([h,a,s,x],i)=>{const m=new THREE.Group();m.position.set([-4.6,4.6,-2.5][i],0.3,6.3);g.add(m);
  P_(m,cylG(0.5,0.6,0.15,16),M_WOOD(),0,0.08,0,1,1,1,true);P_(m,cylG(0.05,0.05,1.2,8),IRON,0,0.7,0);P_(m,BOXG,LM2(0xe5d3b3),0,1.75,0,0.72,0.8,0.42,true);P_(m,sphG(0.27,12,8),LM2(0xe5d3b3),0,2.45,0,1,1,1,true);
  const ar=armorMesh(a);ar.position.set(0,1.75,0);ar.scale.set(0.76,0.82,0.48);m.add(ar);const hm=helmMesh(h);hm.position.set(0,2.45,0);hm.scale.setScalar(0.27);m.add(hm);
  const sh=shieldMesh(s);sh.position.set(0.5,1.55,0.15);sh.rotation.y=0.9;sh.scale.setScalar(1.6);m.add(sh);colC(g,m.position.x,m.position.z,0.55)});
 signBoard(g,'ZIRAH KENCANA','Bu Sekar · Helm · Zirah · Perisai',5.6,1.3,0,8.25,3.95,0,'#10335f','#ffd23f');
 colB(g,0,-0.5,6.6,4.8);NPCAT.sekar=toW(g,1.4,8.6)}

// ===== MENARA AJAIB KAK LARAS =====
const CRYS=[];
{const g=GRP(172.5,-52,-Math.PI/2,KOTA);// depan menghadap barat
 const PUR=M_ROOF('#7c3aed','#4c1d95',5,4);
 MK(g,cylG(5.6,6.0,2.4,28),M_DSTONE(6,1),0,1.2,0);MK(g,cylG(4.4,4.8,13,28),M_STONE(6,5),0,8.6,0);
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2;archWin(g,Math.sin(a)*4.62,6+((i*3)%4),Math.cos(a)*4.62,0.9,1.6,a)}
 MK(g,cylG(5.6,5.6,0.4,28),M_DSTONE(6,1),0,15.2,0);MK(g,new THREE.TorusGeometry(5.5,0.08,6,40),GOLD,0,16.2,0,1,1,1,0,false).rotation.x=Math.PI/2;
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;MK(g,cylG(0.06,0.06,1,6),GOLD,Math.cos(a)*5.5,15.7,Math.sin(a)*5.5,1,1,1,0,false)}
 MK(g,cylG(4.0,4.0,3.4,24),new THREE.MeshLambertMaterial({color:0xede9fe}),0,17.1,0);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;archWin(g,Math.sin(a)*4.03,17.1,Math.cos(a)*4.03,1,1.8,a)}
 MK(g,coneG(5.0,9,24),PUR,0,23.3,0);MK(g,new THREE.TorusGeometry(4.9,0.15,6,36),GOLD,0,18.9,0,1,1,1,0,false).rotation.x=Math.PI/2;
 const st=dyn(MK(g,STARG,GOLD,0,29,0,1.4,1.4,1.4));st.userData.spin=1;glowSprite(g,0,29,0,7,0xc4b5fd,0.3);
 [0x22d3ee,0xf472b6,0xa3e635,0xfacc15].forEach((c,i)=>{const m=dyn(MK(g,new THREE.OctahedronGeometry(0.55),new THREE.MeshPhongMaterial({color:c,emissive:c,emissiveIntensity:0.45,shininess:100,transparent:true,opacity:.9}),0,10,0,1,1.6,1,0,false));m.userData.orb=i;CRYS.push(m)});
 // pintu & kios ramuan
 BX(g,2.2,3.4,0.3,M_WOOD(1,2),0,2.9,4.55);MK(g,new THREE.CircleGeometry(1.1,16,0,Math.PI),M_WOOD(),0,4.6,4.72,1,1,1,0,false);
 {const k=GRP(0,7.2,0,g);BX(k,5.4,1.0,1.2,M_WOOD(3,1),0,0.5,0);BX(k,5.6,0.12,1.4,GOLD,0,1.05,0,0,false);[-2.6,2.6].forEach(x=>BX(k,0.18,3.2,0.18,M_WOOD(),x,1.6,-0.5));
  const aw=new THREE.Mesh(new THREE.PlaneGeometry(6,2.2),new THREE.MeshLambertMaterial({color:0x7c3aed,side:THREE.DoubleSide}));aw.position.set(0,3.1,0.1);aw.rotation.x=-1.1;k.add(aw);
  BX(k,5.2,0.1,0.5,M_WOOD(),0,2.0,-0.5);const cols=[0xef4444,0x3b82f6,0x22c55e,0xa855f7,0xf59e0b,0xec4899,0x14b8a6];
  for(let i=0;i<12;i++){const c=cols[i%7],x=-2.2+i*0.4,y=i<6?1.27:2.27,z=i<6?0.15:-0.5;const pm=new THREE.MeshPhongMaterial({color:c,emissive:c,emissiveIntensity:0.35,transparent:true,opacity:.88,shininess:90});
   P_(k,sphG(0.15,10,8),pm,x,y,z,1,1,1,true);P_(k,cylG(0.05,0.06,0.14,8),pm,x,y+0.17,z);P_(k,cylG(0.055,0.055,0.06,8),MWOODL,x,y+0.27,z)}
  colB(g,0,7.2,2.8,0.7)}
 signBoard(g,'MENARA AJAIB','Kak Laras · Ramuan & Kostum',5.4,1.3,0,6.3,4.66,0,'#4c1d95','#f5d0fe');
 colC(g,0,0,6.1);NPCAT.laras=toW(g,2.9,8.9)}

// ===== WISMA BINTANG (penginapan) =====
{const g=GRP(172,-29.5,-Math.PI/2,KOTA);
 BX(g,14,4.2,9,M_STONE(4,1.5),0,2.1,-0.5);BX(g,14.6,3.8,9.6,new THREE.MeshLambertMaterial({color:0xfde68a}),0,6.1,-0.5);
 for(let i=-3;i<=3;i++)BX(g,0.25,3.8,0.25,LM2(0x6b3f1f),i*2.4,6.1,4.32,0,false);BX(g,14.7,0.3,0.3,LM2(0x6b3f1f),0,4.35,4.35,0,false);
 [-4.8,-1.6,1.6,4.8].forEach(x=>{archWin(g,x,6.2,4.36,1.2,1.5);BX(g,1.5,0.3,0.4,LM2(0x7c4a24),x,5.25,4.55,0,false);for(let k=0;k<4;k++)FLW.push(...[[g,x-0.5+k*0.33,5.5,4.55]].map(([gg,a,b,c])=>{const[wx,wz]=toW(gg,a,c);return[wx,b,wz,k]}))});
 [-4.2,4.2].forEach(x=>archWin(g,x,2.4,4.06,1.6,1.8));BX(g,2.2,3.2,0.25,M_WOOD(1,2),0,1.7,4.05);MK(g,new THREE.CircleGeometry(1.1,16,0,Math.PI),M_WOOD(),0,3.3,4.2,1,1,1,0,false);
 // balkon
 BX(g,8,0.25,1.6,M_WOOD(3,1),0,4.3,5.0,0,false);BX(g,8,0.12,0.12,M_WOOD(),0,5.2,5.75,0,false);for(let i=0;i<=16;i++)BX(g,0.08,0.9,0.08,M_WOOD(),-4+i*0.5,4.75,5.75,0,false);
 [-3.8,3.8].forEach(x=>BX(g,0.25,4.3,0.25,M_WOOD(),x,2.15,5.7));
 {const r=MK(g,roofG,M_ROOF('#15803d','#14532d',4,3),0,9.7,-0.5,17,3.8,12,0);MK(g,sphG(0.3,10,8),GOLD,0,11.65,-0.5)}
 BX(g,1.6,2.4,1.6,new THREE.MeshLambertMaterial({color:0xfde68a}),3.5,10,-1.5);MK(g,roofG,M_ROOF('#15803d','#14532d',1,1),3.5,12,-1.5,2.4,1.6,2.4,0);
 // papan gantung
 {BX(g,0.12,0.12,1.8,IRON,6.4,3.9,5.0,0,false);const st=cv(256,256,(q)=>{q.fillStyle='#10335f';rrect(q,8,8,240,240,30);q.fill();q.strokeStyle='#e0a92a';q.lineWidth=10;q.stroke();q.fillStyle='#ffd23f';starPath(q,128,92,58,24);q.fill();
  q.fillStyle='#fff';q.font='900 34px Nunito,sans-serif';q.textAlign='center';q.fillText('WISMA',128,186);q.fillText('BINTANG',128,222)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.4),new THREE.MeshLambertMaterial({map:st,side:THREE.DoubleSide}));m.position.set(6.4,3.05,5.6);m.rotation.y=Math.PI/2;g.add(m)}
 signBoard(g,'WISMA BINTANG','Mbok Inah · Istirahat isi energi',5.4,1.2,0,8.4,4.33,0,'#14532d','#fef08a');
 torch(g,-1.6,3.1,4.3);torch(g,1.6,3.1,4.3);bench(g,-5.2,6.6,0);
 colB(g,0,-0.5,7.4,5.2);colC(g,-3.8,5.7,0.3);colC(g,3.8,5.7,0.3);NPCAT.inah=toW(g,2.3,7.0)}

// ===== ARENA KSATRIA =====
const AX=181,AZ=-114,AR=15.5,AGAP=0.3;// pintu menghadap selatan (+z)
{const g=GRP(AX,AZ,0,KOTA);const ts=AGAP,tl=Math.PI*2-AGAP*2;// thetaStart dalam ruang silinder three (x=sin, z=cos)
 const ring=(r0,r1,y,h,m)=>{MK(g,new THREE.CylinderGeometry(r1,r1,h,48,1,true,ts,tl),m,0,y,0);MK(g,new THREE.CylinderGeometry(r0,r0,h,48,1,true,ts,tl),m,0,y,0);
  const top=new THREE.Mesh(new THREE.RingGeometry(r0,r1,48,1,ts-Math.PI/2,tl),m);top.rotation.x=-Math.PI/2;top.position.y=y+h/2;g.add(top)};
 const SM=M_STONE(12,1);SM.side=THREE.DoubleSide;const DM=M_DSTONE(12,1);DM.side=THREE.DoubleSide;
 ring(AR,AR+1.2,3,6,SM);ring(12,13.2,0.6,1.2,DM);ring(13.2,14.4,1.2,2.4,SM);ring(14.4,AR,1.8,3.6,DM);
 {const fl=new THREE.Mesh(new THREE.CircleGeometry(12,40),gmat(T_SAND,6,6,-4));fl.rotation.x=-Math.PI/2;fl.position.y=0.06;g.add(fl);
  const ln=new THREE.Mesh(new THREE.RingGeometry(5.6,6,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));ln.rotation.x=-Math.PI/2;ln.position.y=0.07;g.add(ln)}
 for(let i=0;i<16;i++){const a=ts+(i+0.5)/16*tl;const x=Math.sin(a)*(AR+0.6),z=Math.cos(a)*(AR+0.6);MK(g,BOXG,M_DSTONE(),x,3.4,z,1.6,6.8,1.6,a);
  if(i%2===0){MK(g,cylG(0.06,0.06,3,6),IRON,x,8.3,z,1,1,1,0,false);dyn(flag(g,x+0.05,9.1,z,i%4?FLAGRED:FLAGTX,1.1,1.6))}else torch(g,Math.sin(a)*(AR-0.2),4.6,Math.cos(a)*(AR-0.2))}
 // gerbang lengkung arena
 [-1,1].forEach(s=>{const a=s*AGAP*0.92;MK(g,cylG(1.3,1.5,8,12),M_STONE(2,2),Math.sin(a)*(AR+0.6),4,Math.cos(a)*(AR+0.6))});
 BX(g,9.8,1.4,2.2,M_DSTONE(3,1),0,7.8,AR+0.6);signBoard(g,'ARENA KSATRIA','Latihan & tantangan boss',7.4,1.4,0,7.8,AR+1.75,0,'#7f1d1d','#fde68a');
 // boneka latihan
 const dummy=(x,z)=>{const d=new THREE.Group();d.position.set(x,0,z);g.add(d);P_(d,cylG(0.07,0.07,2.2,6),M_WOOD(),0,1.1,0,1,1,1,true);P_(d,cylG(0.38,0.32,1.0,10),LM2(0xd6b56d),0,1.55,0,1,1,1,true);P_(d,sphG(0.3,10,8),LM2(0xd6b56d),0,2.35,0,1,1,1,true);
  const ar=P_(d,cylG(0.07,0.07,1.4,6),M_WOOD(),0,1.75,0,1,1,1,true);ar.rotation.z=Math.PI/2;P_(d,new THREE.TorusGeometry(0.39,0.04,6,16),MRED,0,1.55,0).rotation.x=Math.PI/2;const[wx,wz]=toW(g,x,z);circ.push([wx,wz,0.5]);return d};
 dummy(-7,-4);dummy(7,-4);dummy(0,-8.5);
 // tembok tabrakan: cincin luar & cincin tribun (dengan celah pintu)
 for(let i=0;i<110;i++){const a=i/110*Math.PI*2;let d=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(d)<AGAP*0.95)continue;
  circ.push([AX+Math.sin(a)*12.4,AZ+Math.cos(a)*12.4,0.6]);circ.push([AX+Math.sin(a)*(AR+0.6),AZ+Math.cos(a)*(AR+0.6),0.9])}
 // dinding lorong pintu
 [-1,1].forEach(s=>{for(let r=12.4;r<=AR+1;r+=0.8){const a=s*AGAP*0.95;circ.push([AX+Math.sin(a)*r,AZ+Math.cos(a)*r,0.5])}});
 NPCAT.bima=[AX+4.2,AZ+AR+3.2]}
