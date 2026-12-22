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
 {nm:'Taman Botol',x:-63,z:86,a:8,b:12,c:0x7dd3fc,t:['botol','botol','kardus','botol','kardus','botol'],where:'halaman Cafe & Resto, barat daya kawasan'},
 {nm:'Lorong Kardus',x:110,z:60,a:12,b:16,c:0xfbbf24,t:['kardus','ban','kardus','ban','ban','kardus','ban'],where:'timur, dekat kolam'},
 {nm:'Rawa Oli',x:-19,z:-73,a:16,b:20,c:0x94a3b8,t:['ban','oli','oli','baterai','oli','ban','oli'],where:'taman utara, dekat Saung Mini Zoo'},
 {nm:'Bukit Asap',x:61,z:127,a:20,b:26,c:0xf87171,t:['baterai','asap','baterai','asap','asap','baterai','asap'],where:'tenggara, dekat Benteng Asap'}];

/* ---------- model monster baru ---------- */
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
