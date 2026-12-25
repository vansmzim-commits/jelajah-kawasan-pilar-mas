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
// Urutan letak (v2.88): makin jauh dari kedua titik mulai (Titik Awal di selatan dan Kota Petualang), makin tinggi levelnya.
//   Titik Awal & Kota Lv 1–7 → Taman Botol 8–12 → Lorong Kardus 12–16 → Ratu Plastik 15 → Rawa Oli 16–20 → Naga Limbah 22 → Bukit Asap 20–26 → Kaisar Asap 28 → Dunia Seberang.
//   Jangan menyisipkan tempat baru di sini: nomor HUNT dipakai KETUA dan KISAH.
const HUNT=[
 {nm:'Padang Latihan',x:128,z:-118,a:1,b:7,c:0x86efac,where:'Ladang Liar di Kota Petualang. Ada juga Padang Pemula di dekat Titik Awal',old:true},
 {nm:'Taman Botol',x:-63,z:86,a:8,b:12,c:0x7dd3fc,t:['botol','botol','kardus','botol','kardus','botol'],where:'halaman Cafe & Resto, barat daya kawasan'},
 {nm:'Lorong Kardus',x:110,z:60,a:12,b:16,c:0xfbbf24,t:['kardus','ban','kardus','ban','ban','kardus','ban'],where:'timur, dekat kolam'},
 {nm:'Rawa Oli',x:75,z:-58,a:16,b:20,c:0x94a3b8,t:['ban','oli','oli','baterai','oli','ban','oli'],where:'utara kolam renang, dekat gazebo'},
 {nm:'Bukit Asap',x:-38,z:-29,a:20,b:26,c:0xf87171,t:['baterai','asap','baterai','asap','asap','baterai','asap'],where:'lapangan parkir, sebelum Benteng Asap'}];

/* ---------- model monster baru ---------- */
/* ---------- papan & monster tiap tempat ---------- */
function huntBoard(H){const t=cv(384,176,x=>{x.fillStyle='#7c4a1e';x.fillRect(0,0,384,176);x.fillStyle='#a16207';for(let i=0;i<4;i++)x.fillRect(0,i*44+40,384,4);
 x.strokeStyle='#3f2410';x.lineWidth=8;x.strokeRect(4,4,376,168);x.textAlign='center';x.fillStyle='#fff7ed';x.font='900 40px Nunito,sans-serif';x.fillText(H.nm,192,62);
 x.fillStyle='#fde68a';x.font='900 46px Nunito,sans-serif';x.fillText('⚔ Lv '+H.a+'–'+H.b,192,122);x.fillStyle='#fed7aa';x.font='800 22px Nunito,sans-serif';x.fillText('Tempat Berburu Monster',192,158)});
 t.anisotropy=4;return new THREE.MeshBasicMaterial({map:t})}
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
function huntTick(){const p=pl.position;[PADANG2,...HUNT].forEach(H=>{if(H.lb)H.lb.visible=Math.hypot(H.x-p.x,H.z-p.z)<70})}

/* ---------- Padang Pemula: monster Lv 1–7 di halaman selatan, dekat Titik Awal. Yang lemah di depan, yang kuat di belakang ---------- */
const PADANG2={nm:'Padang Pemula',x:58,z:138,a:1,b:7,c:0x86efac,face0:-Math.PI/2};buatTempat(PADANG2);
[['gumpal',51,126],['gumpal',60,129],['plastik',66,136],['plastik',55,143],['kaleng',66,147],['kaleng',54,154],['lumpur',63,157]].forEach(([t,x,z])=>{mkMon(t,x,z,4).zone=PADANG2});

/* ---------- tanah hangus Bukit Asap di atas aspal parkir ---------- */
{const H=HUNT[4],t=cv(256,256,x=>{const g=x.createRadialGradient(128,128,20,128,128,126);g.addColorStop(0,'#3b2f26');g.addColorStop(.55,'#54462f');g.addColorStop(.85,'#5f6b35');g.addColorStop(1,'#6f8a3c');x.fillStyle=g;x.fillRect(0,0,256,256);
  for(let i=0;i<260;i++){const a=i*2.4,r=8*Math.sqrt(i),q=i%4;x.fillStyle=['rgba(20,16,14,.35)','rgba(120,96,60,.35)','rgba(249,115,22,.28)','rgba(150,170,80,.3)'][q];x.beginPath();x.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,1.5+(i*7%5),0,7);x.fill()}}),
 m=new THREE.Mesh(new THREE.CircleGeometry(12.5,48),new THREE.MeshLambertMaterial({map:t,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.rotation.x=-Math.PI/2;m.position.set(H.x,.035,H.z);m.receiveShadow=true;scene.add(m)}

/* ---------- papan urutan tempat monster, di kedua titik mulai ---------- */
function papanUrut(x,z,ry){const L=[['Padang Pemula','1–7','#86efac'],['Taman Botol','8–12','#7dd3fc'],['Lorong Kardus','12–16','#fbbf24'],['Rawa Oli','16–20','#cbd5e1'],['Bukit Asap','20–26','#f87171'],['Dunia Seberang','24+','#c4b5fd']],
 t=cv(640,448,c=>{c.fillStyle='#10335f';c.fillRect(0,0,640,448);c.strokeStyle='#d9a521';c.lineWidth=12;c.strokeRect(6,6,628,436);c.textAlign='center';c.fillStyle='#ffd23f';c.font='900 40px Nunito,sans-serif';c.fillText('Makin ke dalam, makin kuat!',320,64);
  L.forEach(([n,l,k],i)=>{const y=122+i*56;c.fillStyle=k;c.beginPath();c.arc(52,y-10,13,0,7);c.fill();c.textAlign='left';c.fillStyle='#fff';c.font='800 32px Nunito,sans-serif';c.fillText(n,84,y);c.textAlign='right';c.fillStyle=k;c.font='900 34px Nunito,sans-serif';c.fillText('Lv '+l,604,y)})}),
 g=new THREE.Group(),wd=LM2(0x6b4423);t.anisotropy=4;g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);[-1.75,1.75].forEach(a=>P_(g,cylG(.1,.12,3.5,8),wd,a,1.75,0,1,1,1,true));P_(g,BOXG,wd,0,2.25,0,3.6,2.5,.1,true);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.38),new THREE.MeshBasicMaterial({map:t}));m.position.set(0,2.25,.07);g.add(m);[-1.75,1.75].forEach(a=>circ.push([x+Math.cos(ry)*a,z-Math.sin(ry)*a,.3]))}
[[-20,142,-29,150],[130,-27,138,-42]].forEach(([x,z,a,b])=>{[x,z]=openAt(x,z,2.4);papanUrut(x,z,Math.atan2(a-x,b-z))});
