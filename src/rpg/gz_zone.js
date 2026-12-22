/* =====================================================================
   TEMPAT BERBURU v1.4 — monster bertingkat di lokasi berbeda
   Padang Latihan (Lv 1–7, sudah ada di dekat Kota) + 4 tempat baru
   dengan monster baru Lv 9–24. Tiap tempat ditandai papan level.
   ===================================================================== */
Object.assign(MT,{
 botol:{n:'Botol Kaca Retak',lv:9,hp:48,atk:13,xp:105,koin:22,say:['melempar pecahan kaca','berputar menabrakmu','menyemprot air soda'],tip:'Botol kaca bisa <b>didaur ulang</b> berkali-kali tanpa berkurang kualitasnya. Hati-hati pecahannya, bungkus dulu sebelum dibuang!'},
 kardus:{n:'Kardus Basah',lv:11,hp:60,atk:15,xp:130,koin:26,say:['menimpa dengan tutup kardus','menyiprat air hujan','menggulung lakban lengket'],tip:'Kardus yang kering bisa didaur ulang jadi kertas baru. Simpan di tempat kering supaya tidak lembek!'},
 ban:{n:'Ban Bekas',lv:14,hp:80,atk:18,xp:175,koin:32,say:['menggelinding kencang','memantul tinggi','menyemburkan genangan nyamuk'],tip:'Ban bekas yang tergenang air jadi sarang <b>nyamuk demam berdarah</b>. Tutup, buang, atau ubah jadi pot tanaman!'},
 oli:{n:'Siluman Oli',lv:17,hp:105,atk:22,xp:230,koin:40,say:['menumpahkan oli licin','menyemprot cairan hitam','membuatmu terpeleset'],tip:'Oli bekas <b>jangan dibuang ke tanah atau selokan</b>. Kumpulkan di jeriken dan serahkan ke bengkel atau pengepul.'},
 baterai:{n:'Baterai Bocor',lv:20,hp:135,atk:26,xp:300,koin:50,say:['menyetrum dengan percikan listrik','meneteskan cairan asam','berdengung keras'],tip:'Baterai bekas termasuk <b>sampah B3</b> (berbahaya). Jangan dibakar atau dibuang sembarangan, kumpulkan di dropbox khusus baterai.'},
 asap:{n:'Gumpalan Asap',lv:24,hp:175,atk:31,xp:400,koin:62,say:['menyembur asap pedih','berputar jadi puting beliung','menutupi pandanganmu'],tip:'Membakar sampah menghasilkan asap beracun. Lebih baik <b>pilah, olah jadi kompos, dan daur ulang</b>.'}});
const HUNT=[
 {nm:'Padang Latihan',x:128,z:-118,a:1,b:7,c:0x86efac,where:'dekat gerbang Kota Petualang',old:true},
 {nm:'Taman Botol',x:-76,z:0,a:8,b:12,c:0x7dd3fc,t:['botol','botol','kardus','botol','kardus','botol'],where:'sisi barat kawasan'},
 {nm:'Lorong Kardus',x:110,z:60,a:12,b:16,c:0xfbbf24,t:['kardus','ban','kardus','ban','ban','kardus','ban'],where:'timur, dekat kolam'},
 {nm:'Rawa Oli',x:-88,z:-84,a:16,b:20,c:0x94a3b8,t:['ban','oli','oli','baterai','oli','ban','oli'],where:'barat laut kawasan'},
 {nm:'Bukit Asap',x:47,z:115,a:20,b:26,c:0xf87171,t:['baterai','asap','baterai','asap','asap','baterai','asap'],where:'tenggara, dekat Benteng Asap'}];

/* ---------- model monster baru ---------- */
const monMesh1=monMesh;
monMesh=function(t){const eyesB=(b,y,z,s=1,sp=0.2)=>{[-1,1].forEach(e=>{P_(b,sphG(0.13*s,10,8),eyeW,e*sp*s,y,z,1,1.15,0.6,true);P_(b,sphG(0.07*s,8,6),eyeK,e*sp*s,y+0.01,z+0.06*s)})};
 const mk=()=>{const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.body=b;return[g,b]};
 if(t==='botol'){const[g,b]=mk();const gl=new THREE.MeshPhongMaterial({color:0x22c55e,transparent:true,opacity:.7,shininess:120,specular:0xffffff});
  P_(b,cylG(0.36,0.4,0.95,16),gl,0,0.55,0,1,1,1,true);P_(b,cylG(0.14,0.34,0.3,16),gl,0,1.17,0);P_(b,cylG(0.13,0.13,0.26,12),gl,0,1.44,0);P_(b,cylG(0.16,0.16,0.1,12),LM2(0xdc2626),0,1.6,0);
  P_(b,cylG(0.37,0.37,0.32,16,true),LM2(0xfef3c7),0,0.6,0);eyesB(b,0.78,0.36,1);P_(b,new THREE.TorusGeometry(0.09,0.025,6,10,Math.PI),eyeK,0,0.5,0.38).rotation.z=Math.PI;
  for(let i=0;i<3;i++)P_(b,new THREE.TetrahedronGeometry(0.08),gl,Math.cos(i*2)*0.5,0.15,Math.sin(i*2)*0.5);g.userData.h=1.7;return g}
 if(t==='kardus'){const[g,b]=mk();const cb=LM2(0xb9894f),dk=LM2(0x8b6534);P_(b,BOXG,cb,0,0.5,0,0.95,0.85,0.8,true);P_(b,BOXG,LM2(0xd4b483),0,0.5,0,0.97,0.12,0.82);
  [[-1,0],[1,0]].forEach(([s])=>{const f=P_(b,BOXG,dk,s*0.3,1.0,0,0.42,0.04,0.78);f.rotation.z=s*0.6});eyesB(b,0.62,0.41,1.05,0.22);P_(b,BOXG,eyeK,0,0.34,0.41,0.3,0.05,0.02);
  P_(b,BOXG,LM2(0x1e3a8a),-0.2,0.25,0.41,0.2,0.2,0.01);[[0.3,0.2],[-0.35,0.15]].forEach(([x,y])=>P_(b,sphG(0.06,8,6),new THREE.MeshPhongMaterial({color:0x60a5fa,transparent:true,opacity:.8}),x,y,0.42,1,1.5,1));g.userData.h=1.3;return g}
 if(t==='ban'){const[g,b]=mk();const rb=new THREE.MeshPhongMaterial({color:0x1f2937,shininess:20});const w=new THREE.Group();w.position.y=0.62;b.add(w);
  P_(w,new THREE.TorusGeometry(0.42,0.2,12,24),rb,0,0,0,1,1,1.3,true);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;P_(w,BOXG,LM2(0x111827),Math.cos(a)*0.6,Math.sin(a)*0.6,0,0.1,0.1,0.42).rotation.z=a}
  P_(w,cylG(0.25,0.25,0.16,16),SILVER,0,0,0).rotation.x=Math.PI/2;eyesB(w,0.06,0.1,0.9,0.2);P_(w,new THREE.TorusGeometry(0.07,0.02,6,10,Math.PI),eyeK,0,-0.1,0.1).rotation.z=Math.PI;
  P_(b,new THREE.CircleGeometry(0.5,16),new THREE.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:.5}),0.5,0.03,0.4).rotation.x=-Math.PI/2;g.userData.wheel=w;g.userData.h=1.3;return g}
 if(t==='oli'){const g=monMesh1('lumpur'),b=g.userData.body;b.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material!==eyeW&&o.material!==eyeK){const c=o.material.color.getHex();if(c===0x6b4f2a){o.material=new THREE.MeshPhongMaterial({color:0x111827,shininess:140,specular:0x8b5cf6})}}});
  P_(b,sphG(0.2,10,8),new THREE.MeshPhongMaterial({color:0x7c3aed,transparent:true,opacity:.5,shininess:150}),0.3,0.95,0.2,1,0.3,1);g.userData.h=(g.userData.h||2.2);return g}
 if(t==='baterai'){const[g,b]=mk();P_(b,cylG(0.36,0.36,1.15,18),LM2(0x166534),0,0.65,0,1,1,1,true);P_(b,cylG(0.37,0.37,0.4,18),LM2(0x111827),0,0.35,0);P_(b,cylG(0.16,0.16,0.14,12),SILVER,0,1.29,0);P_(b,cylG(0.36,0.36,0.04,18),SILVER,0,1.23,0);
  const bolt=new THREE.Shape();bolt.moveTo(0,0.25);bolt.lineTo(-0.12,0);bolt.lineTo(0,0);bolt.lineTo(-0.06,-0.25);bolt.lineTo(0.12,0.04);bolt.lineTo(0,0.04);bolt.closePath();P_(b,new THREE.ShapeGeometry(bolt),new THREE.MeshBasicMaterial({color:0xfacc15}),0,0.75,0.37);
  eyesB(b,1.02,0.33,0.95,0.18);P_(b,sphG(0.07,8,6),new THREE.MeshBasicMaterial({color:0xa3e635}),0.25,0.12,0.3,1,1.6,1);g.userData.h=1.6;return g}
 if(t==='asap'){const[g,b]=mk();const sm=new THREE.MeshLambertMaterial({color:0x6b7280,transparent:true,opacity:.88}),sm2=new THREE.MeshLambertMaterial({color:0x9ca3af,transparent:true,opacity:.8});
  [[0,0.9,0,0.55],[0.42,0.75,-0.1,0.38],[-0.42,0.8,-0.05,0.4],[0.1,1.35,-0.1,0.36],[-0.2,0.45,0.1,0.32],[0.25,0.4,0.15,0.28]].forEach(([x,y,z,r],i)=>P_(b,sphG(r,12,10),i%2?sm2:sm,x,y,z,1,1,1,i===0));
  eyesB(b,0.98,0.48,1.05,0.2);[-1,1].forEach(s=>P_(b,BOXG,eyeK,s*0.2,1.15,0.5,0.18,0.04,0.02).rotation.z=s*0.4);g.userData.h=1.9;g.userData.float=1;return g}
 return monMesh1(t)};

/* ---------- papan & monster tiap tempat ---------- */
function huntBoard(H){const c=document.createElement('canvas');c.width=384;c.height=176;const x=c.getContext('2d');x.fillStyle='#7c4a1e';x.fillRect(0,0,384,176);x.fillStyle='#a16207';for(let i=0;i<4;i++)x.fillRect(0,i*44+40,384,4);
 x.strokeStyle='#3f2410';x.lineWidth=8;x.strokeRect(4,4,376,168);x.textAlign='center';x.fillStyle='#fff7ed';x.font='900 40px Nunito,sans-serif';x.fillText(H.nm,192,62);
 x.fillStyle='#fde68a';x.font='900 46px Nunito,sans-serif';x.fillText('⚔ Lv '+H.a+'–'+H.b,192,122);x.fillStyle='#fed7aa';x.font='800 22px Nunito,sans-serif';x.fillText('Tempat Berburu Monster',192,158);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return new THREE.MeshBasicMaterial({map:t})}
HUNT.forEach(buatTempat);
function buatTempat(H){let x=H.x,z=H.z;if(!H.old){[x,z]=openAt(H.x,H.z,7);H.x=x;H.z=z}
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const wd=LM2(0x6b4423);
 // tiang papan menghadap pusat kawasan
 const face=H.face0===undefined?Math.atan2(-x,-z):H.face0,px=Math.sin(face)*7.5,pz=Math.cos(face)*7.5;[-1,1].forEach(s=>P_(g,cylG(0.09,0.1,2.6,8),wd,px+Math.cos(face)*s*1.05,1.3,pz-Math.sin(face)*s*1.05,1,1,1,true));
 const bd2=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.1),huntBoard(H));bd2.position.set(px+Math.sin(face)*0.06,2.15,pz+Math.cos(face)*0.06);bd2.rotation.y=face;g.add(bd2);
 const bk=bd2.clone();bk.position.set(px-Math.sin(face)*0.06,2.15,pz-Math.cos(face)*0.06);bk.rotation.y=face+Math.PI;g.add(bk);circ.push([x+px,z+pz,0.4]);
 // lingkar batas berburu
 const r=new THREE.Mesh(new THREE.RingGeometry(9.6,9.9,64),new THREE.MeshBasicMaterial({color:H.c,transparent:true,opacity:.45}));r.rotation.x=-Math.PI/2;r.position.y=0.06;g.add(r);
 for(let i=0;i<8;i++){const a=face+0.4+i*0.72;const fl=P_(g,cylG(0.05,0.05,1.2,6),wd,Math.sin(a)*9.75,0.6,Math.cos(a)*9.75);P_(g,BOXG,new THREE.MeshLambertMaterial({color:H.c}),Math.sin(a)*9.75+0.18,1.05,Math.cos(a)*9.75,0.35,0.22,0.02).rotation.y=a}
 const lb=label(H.nm,'Tempat Berburu · Lv '+H.a+'–'+H.b,3);lb.position.set(px,3.6,pz);g.add(lb);H.lb=lb;
 if(H.t)H.t.forEach((t,i)=>{const a=i/H.t.length*Math.PI*2+0.3,rr=3+(i%3)*1.8;let mx=x+Math.cos(a)*rr,mz=z+Math.sin(a)*rr;if(hit(mx,mz)||inPool(mx,mz)){mx=x;mz=z}const m=mkMon(t,mx,mz,7);m.zone=H})}
function huntTick(){const p=pl.position;HUNT.forEach(H=>{if(H.lb)H.lb.visible=Math.hypot(H.x-p.x,H.z-p.z)<70})}
