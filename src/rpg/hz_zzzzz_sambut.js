/* =====================================================================
   PEMAIN BARU & KEGIATAN CERITA v2.82
   1. Pemain yang belum pernah bermain mulai di dekat Kapten Raka, jadi tujuan pertamanya langsung kelihatan.
   2. Langkah kisah jenis 'aksi' (dibuat dengan aksLangkah di h_zkisah.js). s.ak = {j jenis, di tempat, u ucapan penutup}
        pilah   ambil sampah lalu pilih tong yang benar      balap   lari melewati gerbang sebelum waktu habis
        tanam   gali dan siram sampai pohon tumbuh            tolong  buka jaring, lalu antar hewan ke tempat aman
        ingat   ulangi urutan kristal yang menyala            antar   bawa paket ke beberapa warga
      Kemajuan ada di RS.al.p dan RS.al.m (bit = benda yang sudah selesai), jadi tetap ada setelah dimuat ulang.
      Benda dibuat saat pemain mendekat (120 m) dan dibuang saat menjauh. Letaknya dihitung dari nomor langkah, jadi selalu sama.
   ===================================================================== */
const AKS={s:null,i:-1,c:null,L:[],G:null,T:0,f:'',H:[],B:null};
const aksTempat=di=>{const H=di==='kota'?null:HUNT.find(h=>h.t&&h.t.includes(di))||HUNT[0];return H?[H.x,H.z]:W(902,568)};
const aksJauh=(x,z)=>Math.hypot(x-pl.position.x,z-pl.position.z);
const aksKini=()=>{const s=kisahKini();return s&&s.t==='aksi'?s:null};
const aksSudah=i=>!!((RS.al.m||0)>>i&1);
const aksLapang=(x,z,r=1.2)=>[[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(([a,b])=>!buntu(x+a,z+b));
// titik kegiatan: selalu bisa didatangi lurus dari pusatnya
function aksTitik(c,n,r0,r1,b){const L=[];for(let i=0;i<n;i++){let q=null;for(let k=0;k<72&&!q;k++){const a=b+i*6.283/n+(k%2?1:-1)*(k>>1)*.13,r=r1-(r1-r0)*((i*3+k)%5)/4,x=c[0]+Math.sin(a)*r,z=c[1]+Math.cos(a)*r;if(aksLapang(x,z)&&lurus(c[0],c[1],x,z)&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>3.4))q=[x,z]}
  for(let k=0;k<200&&!q;k++){const a=k*2.4,r=3+k*.09,x=c[0]+Math.sin(a)*r,z=c[1]+Math.cos(a)*r;if(!buntu(x,z)&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>1.8))q=[x,z]}L.push(q||[c[0],c[1]])}return L}
// rute lomba: tiap gerbang terlihat dari gerbang sebelumnya, tidak lebih dari 55 m dari garis mulai
function aksRute(c,n,b){const L=[c];let a=b;for(let i=0;i<n;i++){const p=L[L.length-1];let q=null;for(let k=0;k<90&&!q;k++){const A=a+(k%2?1:-1)*(k>>1)*.14,r=17-(k/90)*9,x=p[0]+Math.sin(A)*r,z=p[1]+Math.cos(A)*r;if(Math.hypot(x-c[0],z-c[1])<55&&aksLapang(x,z,1.6)&&lurus(p[0],p[1],x,z)&&L.slice(-3).every(e=>Math.hypot(e[0]-x,e[1]-z)>7)){q=[x,z];a=A+.5}}if(!q)break;L.push(q)}return L}

/* ---------- bentuk benda ---------- */
const aksM=(c,o)=>new THREE.MeshPhongMaterial(Object.assign({color:c,shininess:50,specular:0x555555},o));
const AKSM={kaca:aksM(0x9fe3ff,{transparent:true,opacity:.62,shininess:110}),logam:aksM(0xd5dbe3,{shininess:120,specular:0xffffff}),hitam:aksM(0x23262d)};
// tong: 0 organik (hijau), 1 anorganik (kuning), 2 berbahaya/B3 (merah)
const AKTONG=['🟢 Organik','🟡 Anorganik','🔴 Berbahaya (B3)'];
const AKSAMPAH=[
 ['Botol plastik',1,'Botol plastik bisa <b>didaur ulang</b>. Kosongkan dan remas dulu supaya hemat tempat.',g=>{MK(g,cylG(.2,.22,.62,14),AKSM.kaca,0,.36,0);MK(g,coneG(.2,.22,14),AKSM.kaca,0,.78,0);MK(g,cylG(.08,.08,.1,10),aksM(0x2563eb),0,.92,0);MK(g,cylG(.225,.225,.2,14),aksM(0xef4444),0,.4,0)}],
 ['Kulit pisang',0,'Sisa buah membusuk dan bisa jadi <b>pupuk kompos</b> untuk tanaman.',g=>{const m=aksM(0xfacc15);for(let i=0;i<4;i++){const a=i*1.57,q=MK(g,sphG(.2,10,8),m,Math.sin(a)*.24,.2,Math.cos(a)*.24,.55,.32,1.5,a);q.rotation.x=.55;q.rotation.order='YXZ'}MK(g,cylG(.05,.09,.26,8),aksM(0x8a5a1c),0,.42,0)}],
 ['Baterai bekas',2,'Baterai mengandung zat <b>berbahaya</b>. Kumpulkan terpisah, jangan dibuang ke tanah.',g=>{const b=new THREE.Group();b.rotation.z=1.2;b.position.y=.3;g.add(b);MK(b,cylG(.2,.2,.52,16),AKSM.hitam,0,-.1,0);MK(b,cylG(.202,.202,.24,16),aksM(0xf59e0b,{shininess:90}),0,.28,0);MK(b,cylG(.08,.08,.09,10),AKSM.logam,0,.44,0)}],
 ['Kaleng minuman',1,'Kaleng bisa dilebur jadi <b>kaleng baru</b> berkali-kali.',g=>{const b=new THREE.Group();b.rotation.z=1.35;b.position.y=.26;g.add(b);MK(b,cylG(.21,.21,.56,16),aksM(0x16a34a,{shininess:120}),0,0,0);MK(b,cylG(.17,.21,.06,16),AKSM.logam,0,.31,0);MK(b,cylG(.21,.17,.06,16),AKSM.logam,0,-.31,0)}],
 ['Daun kering',0,'Daun kering termasuk sampah <b>organik</b>. Dicampur sisa sayur, jadilah kompos.',g=>{[[0,.1,0,0xb45309],[.24,.08,.12,0xd97706],[-.2,.09,.16,0x92400e],[.05,.16,-.2,0xea8a1a],[-.1,.2,.02,0xc2620e]].forEach(([x,y,z,c],i)=>{const q=MK(g,sphG(.22,10,6),aksM(c,{shininess:8}),x,y,z,1.2,.16,.72,i*1.3);q.rotation.z=(i-2)*.16})}],
 ['Lampu bekas',2,'Lampu bekas mudah pecah dan bisa berisi <b>zat berbahaya</b>. Bungkus dulu, lalu taruh terpisah.',g=>{MK(g,sphG(.26,16,12),aksM(0xfff7d6,{transparent:true,opacity:.75,shininess:120,emissive:0x3a2f00}),0,.6,0);MK(g,cylG(.15,.12,.2,12),AKSM.logam,0,.28,0);MK(g,cylG(.13,.05,.1,12),AKSM.hitam,0,.13,0)}],
 ['Kantong plastik',1,'Kantong plastik sangat lama terurai. Pakai ulang, atau bawa <b>tas belanja</b> sendiri.',g=>{const m=aksM(0xf3f4f6,{transparent:true,opacity:.86});MK(g,sphG(.32,12,10),m,0,.3,0,1,.92,.8);[-.13,.13].forEach(x=>MK(g,new THREE.TorusGeometry(.12,.03,6,14),m,x,.62,0))}],
 ['Sisa sayur',0,'Sisa sayur dan nasi termasuk <b>organik</b>. Cacing tanah suka sekali!',g=>{MK(g,coneG(.13,.62,12),aksM(0xf97316),-.12,.18,.05).rotation.z=1.75;[[.2,.2],[.32,.1],[.22,-.06]].forEach(([x,z],i)=>MK(g,sphG(.16,10,8),aksM(0x4ade80,{shininess:15}),x,.18,z,1,.5+i*.15,.9))}]];
function aksPohon(g,i){const s=1+(i%3)*.12,c=[0x3f8f3a,0x2f7d32,0x65a30d][i%3],t=new THREE.Group();MK(t,cylG(.13,.24,1.9,8),LM2(0x6b4423),0,.95,0);[[0,2.5,0,1.05],[.62,2.1,.2,.75],[-.55,2.2,-.3,.8],[.1,3.15,-.1,.7]].forEach(([x,y,z,r],k)=>MK(t,sphG(r,10,8),LM2(k%2?c:c+0x0a1206),x,y,z,1,.86,1));t.scale.setScalar(s);g.add(t);return t}
// tiga hewan kecil: 0 penyu, 1 kelinci, 2 burung
function aksHewan(j){const g=new THREE.Group(),mata=(x,y,z,r=.05)=>{[-x,x].forEach(a=>MK(g,sphG(r,8,8),AKSM.hitam,a,y,z,1,1,1,0,false))};
 if(j===0){const k=aksM(0x7fb069,{shininess:20});MK(g,sphG(.5,16,12),aksM(0x5b7f3a),0,.3,0,1,.62,1.15);MK(g,sphG(.5,16,8),aksM(0xe8d9a0),0,.22,0,1.05,.28,1.2);for(let i=0;i<5;i++)MK(g,sphG(.15,8,6),aksM(0x3f5f28),Math.sin(i*1.26)*.24,.52,Math.cos(i*1.26)*.28,1,.4,1);MK(g,sphG(.2,12,10),k,0,.38,.72,.9,.9,1.05);[[-.5,.4],[.5,.4],[-.45,-.42],[.45,-.42]].forEach(([x,z],i)=>MK(g,sphG(.22,10,8),k,x,.13,z,1.25,.35,.7,i%2?-.6:.6));mata(.1,.44,.88)}
 else if(j===1){const k=aksM(0xf1e4d3,{shininess:12}),p=aksM(0xf7a8b8,{shininess:10});MK(g,sphG(.36,14,12),k,0,.38,-.05,.9,.95,1.15);MK(g,sphG(.27,14,12),k,0,.78,.3);[-.11,.11].forEach(x=>{const e=MK(g,sphG(.1,10,8),k,x,1.2,.22,.8,3,.55);e.rotation.z=-x*1.2;MK(g,sphG(.06,8,8),p,x,1.2,.27,.7,3.2,.4)});MK(g,sphG(.13,10,8),aksM(0xffffff),0,.4,-.48);[[-.18,.25],[.18,.25],[-.24,-.2],[.24,-.2]].forEach(([x,z])=>MK(g,sphG(.12,8,6),k,x,.1,z,.9,.7,1.5));MK(g,sphG(.04,8,6),p,0,.77,.57);mata(.13,.86,.5)}
 else{const k=aksM(0x38a3e8,{shininess:25});MK(g,sphG(.32,14,12),k,0,.5,0,.9,.92,1.2);MK(g,sphG(.26,12,10),aksM(0xfff1c9),0,.44,.12,.85,.85,1);MK(g,sphG(.22,14,12),k,0,.92,.24);MK(g,coneG(.08,.22,8),aksM(0xf59e0b),0,.9,.5).rotation.x=1.57;[-1,1].forEach(s=>MK(g,sphG(.26,10,8),aksM(0x1d6fb8),s*.29,.55,-.06,.28,.62,1.15).rotation.z=s*.2);MK(g,BOXG,aksM(0x1d6fb8),0,.5,-.5,.22,.05,.4);[-.1,.1].forEach(x=>MK(g,cylG(.025,.025,.24,6),aksM(0xf59e0b),x,.12,.02));mata(.13,.99,.4)}
 return g}
const AKHEWAN=['Penyu','Kelinci','Burung'],AKKR=[[0xef4444,'●'],[0x3b82f6,'▲'],[0xfacc15,'★'],[0x22c55e,'■']];
const aksTanda=(t,c)=>{const m=cv(96,96,x=>{x.clearRect(0,0,96,96);x.fillStyle='rgba(10,29,59,.9)';x.beginPath();x.arc(48,48,44,0,7);x.fill();x.strokeStyle=c;x.lineWidth=6;x.stroke();x.fillStyle=c;x.font='900 54px Nunito,sans-serif';x.textAlign='center';x.fillText(t,48,67)}),s=new THREE.Sprite(new THREE.SpriteMaterial({map:m,depthWrite:false}));s.scale.set(1,1,1);return s};
const aksCincin=(g,c,r=1)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.07,6,28),new THREE.MeshBasicMaterial({color:c}));m.rotation.x=Math.PI/2;m.position.y=.08;g.add(m);return m};

// pusat kegiatan sedikit di luar tempat berburu, supaya tidak berdesakan dengan monster (pohon tetap ditanam di tempatnya)
function aksPusat(di,x,z){if(di!=='kota'){const a0=RS.al.i*2.3,w=dunia({x,z});for(const[d,r]of[[25,6],[21,5],[17,4]])for(let k=0;k<40;k++){const a=a0+k*.157*(k%2?1:-1),X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(dunia({x:X,z:Z})===w&&aksLapang(X,Z,r)&&aksLapang(X,Z,r*.5)&&lurus(x,z,X,Z)&&!HUNT.some(h=>Math.hypot(h.x-X,h.z-Z)<16)&&!LAIRS.some(l=>Math.hypot(l.x-X,l.z-Z)<18))return[X,Z]}}return openAt(x,z,2.4)}

/* ---------- membuat dan membuang ---------- */
function aksBuang(){if(AKS.G){scene.remove(AKS.G);AKS.G.traverse(o=>{if(o.material&&o.material.map&&o.isSprite&&o.material.map!==glowTex)o.material.map.dispose();if(o.geometry&&/Torus|Icosa|Edges|BufferG/.test(o.geometry.type))o.geometry.dispose()})}AKS.G=null;AKS.L=[];AKS.H=[];AKS.f='';AKS.T=0;aksChip('')}
function aksBangun(s){const j=s.ak.j,i0=RS.al.i,[ax,az]=aksTempat(s.ak.di),c=j==='tanam'?openAt(ax,az,2.4):aksPusat(s.ak.di,ax,az),G=AKS.G=new THREE.Group(),b=i0*1.7;AKS.c=c;AKS.s=s;AKS.i=i0;AKS.sapa=false;scene.add(G);
 const di=(x,z,f)=>{const g=new THREE.Group();g.position.set(x,0,z);f&&f(g);G.add(g);return g};
 if(j==='pilah')AKS.L=aksTitik(c,s.g,6,17,b).map(([x,z],i)=>{const k=AKSAMPAH[(i*3+i0)%AKSAMPAH.length],o={x,z,k,ok:aksSudah(i)};o.g=di(x,z,g=>{o.b=new THREE.Group();o.b.scale.setScalar(1.5);k[3](o.b);g.add(o.b);aksCincin(g,0xffd23f,.95)});return o});
 else if(j==='tanam')AKS.L=aksTitik(c,s.g,...(s.ak.di==='asap'?[5,11]:[6,16]),b).map(([x,z],i)=>{const o={x,z,t:0,ok:aksSudah(i),k:0};o.g=di(x,z,g=>{MK(g,sphG(.9,14,8),LM2(0x6b4a2b),0,0,0,1,.24,1);o.r=aksCincin(g,0x7ddc6a,1.15);o.b=new THREE.Group();g.add(o.b);aksPohon(o.b,i)});o.k=o.ok?1:0;return o});
 else if(j==='tolong'){di(c[0],c[1],g=>{aksCincin(g,0x4ade80,2.6);g.add(Object.assign(aksTanda('♥','#4ade80'),{}));g.children[1].position.y=2.6});AKS.L=aksTitik(c,s.g,12,22,b).map(([x,z],i)=>{const o={x,z,n:3,j:(i+i0)%3,ok:aksSudah(i),ikut:false};o.g=di(x,z,g=>{o.b=aksHewan(o.j);o.b.scale.setScalar(1.15);g.add(o.b)});o.jr=di(x,z,g=>{const q=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.15,1)),new THREE.LineBasicMaterial({color:0x2dd4bf}));q.position.y=.6;q.scale.y=.85;g.add(q);o.r=aksCincin(g,0xffd23f,1.3)});if(o.ok){o.jr.visible=false;const a=i*2.1;o.g.position.set(c[0]+Math.sin(a)*1.5,0,c[1]+Math.cos(a)*1.5)}return o})}
 else if(j==='ingat'){AKS.B=di(c[0],c[1],g=>{MK(g,cylG(.8,1,.5,8),LM2(0x64748b),0,.25,0);MK(g,sphG(.42,16,12),aksM(0xffffff,{emissive:0x8899bb}),0,.92,0)});AKS.L=aksTitik(c,4,4.6,5.6,b).map(([x,z],i)=>{const[k,t]=AKKR[i],o={x,z,n:0};o.g=di(x,z,g=>{MK(g,cylG(.7,.85,.35,6),LM2(0x475569),0,.17,0);o.m=aksM(k,{emissive:k,emissiveIntensity:.15,flatShading:true});MK(g,cylG(.34,.52,1.7,6),o.m,0,1.15,0);MK(g,coneG(.34,.55,6),o.m,0,2.27,0);o.gl=glowSprite(g,0,1.4,0,4.2,k,0);const s=aksTanda(t,'#'+k.toString(16).padStart(6,'0'));s.position.y=3.2;g.add(s)});return o})}
 else if(j==='balap'){const P=aksRute(c,8,b);AKS.L=P.slice(1).map(([x,z],i)=>({x,z,a:Math.atan2(x-P[i][0],z-P[i][1])}));AKS.J=P.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0);
  AKS.B=di(c[0],c[1],g=>{g.rotation.y=AKS.L[0]?AKS.L[0].a:0;[-1.9,1.9].forEach(x=>MK(g,cylG(.1,.12,3.4,10),LM2(0xf8fafc),x,1.7,0));const t=cv(256,64,x=>{for(let i=0;i<16;i++)for(let k=0;k<4;k++){x.fillStyle=(i+k)%2?'#111827':'#ffffff';x.fillRect(i*16,k*16,16,16)}x.fillStyle='#d9a521';x.fillRect(64,10,128,44);x.fillStyle='#0c2347';x.font='900 34px Nunito,sans-serif';x.textAlign='center';x.fillText('MULAI',128,44)});AKS.tx=t;MK(g,BOXG,new THREE.MeshBasicMaterial({map:t}),0,3.1,0,3.9,.75,.12)});
  AKS.L.forEach(o=>{o.g=di(o.x,o.z,g=>{g.rotation.y=o.a;o.m=new THREE.MeshBasicMaterial({color:0xffc21a,transparent:true});const r=new THREE.Mesh(new THREE.TorusGeometry(2,.17,8,36),o.m);r.position.y=1.9;g.add(r)});o.g.visible=false})}
 G.traverse(o=>{o.userData.nc=true})}

/* ---------- kemajuan ---------- */
function aksMaju(i){const s=aksKini();if(!s)return;if(i>=0){if(aksSudah(i))return;RS.al.m=(RS.al.m||0)|1<<i}const u=s.ak.u;kisahEv('aksi');SFX.benar();const jadi=kemajuan(s)>=s.g;ARAH.T=0;storyCheck();rsave(true);hudR();
 if(jadi&&u)POPS.push(()=>say(u[0],u[1],[{t:u[2]||'Senang bisa membantu! 😊',p:1}]))}
const aksTetes=(x,z,c)=>burst(x,1.1,z,18,c,4);
function aksPilih(i){const o=AKS.L[i],[n,t,f]=o.k;say('Pilah sampah',`Kamu mengambil <b>${n}</b>. Masuk ke tong yang mana?`,AKTONG.map((q,k)=>({t:q,f:()=>{if(o!==AKS.L[i]||o.ok)return;if(k===t){o.ok=true;aksTetes(o.x,o.z,[0x4ade80,0xfacc15,0xef4444][t]);toastL('Benar! ✓',f.replace(/<[^>]+>/g,''));aksMaju(i)}else{SFX.fail();say('Hampir!',f,[{t:'Coba lagi',p:1,f:()=>aksPilih(i)}])}}})))}
function aksPakai(i){const s=AKS.s,j=s.ak.j,o=AKS.L[i];
 if(j==='pilah')return aksPilih(i);
 if(j==='tanam'){if(!o.t){o.t=1;SFX.pakai();floatTxt('🌱 Benih ditanam','#bbf7d0');aksTetes(o.x,o.z,0x8a5a2b);return}o.ok=true;SFX.magic();aksTetes(o.x,o.z,0x7dd3fc);return aksMaju(i)}
 if(j==='tolong'){o.n--;SFX.hit();aksTetes(o.x,o.z,0x2dd4bf);if(o.n>0)return floatTxt(`Jaring ${3-o.n}/3`,'#99f6e4');o.jr.visible=false;o.ikut=true;SFX.magic();ARAH.T=0;return toastL(`${AKHEWAN[o.j]} bebas!`,'Antar ke lingkaran hijau ♥')}
 if(j==='ingat')return aksSentuh(i)}
// ingat: urutan makin panjang di tiap babak
function aksPutar(){const n=3+RS.al.p;if(!AKS.H.length||AKS.H.length!==n)AKS.H=[...Array(n)].map(()=>Math.random()*4|0);AKS.f='lihat';AKS.k=0;AKS.T=.7;toastL('Perhatikan!','Ingat urutan kristal yang menyala')}
const aksNyala=i=>{AKS.L[i].n=1;SFX.coin();if(typeof arNada==='function')arNada('bilah',[0,400,700,1200][i],.5)};
function aksSentuh(i){aksNyala(i);if(AKS.H[AKS.k]!==i){AKS.f='';SFX.fail();return toastL('Belum tepat','Tekan bola di tengah untuk melihat urutannya lagi')}if(++AKS.k<AKS.H.length)return floatTxt(`${AKS.k}/${AKS.H.length}`,'#fff0b8');AKS.f='';AKS.H=[];aksTetes(AKS.c[0],AKS.c[1],0xffe08a);aksMaju(-1)}
function aksMulaiBalap(){AKS.f='lari';AKS.k=0;AKS.T=AKS.J/4.6+10;RS.en=enMax();hudR();SFX.click();ARAH.T=0;toastL('Lari! 🏁','Lewati semua gerbang emas')}
// antar: warga yang menunggu paket menjawab lebih dulu sebelum obrolan biasanya
const AKANTAR={gatot:'"Wah, tepat waktu! Arangku hampir habis." 🔨',sekar:'"Terima kasih! Kain ini untuk seragam ksatria kecil." ✨',laras:'"Asyik, bahan ramuanku datang!" 🪄',inah:'"Nah, ini dia. Nanti Mbok buatkan teh hangat, ya." 🍵',bima:'"Kiriman sambil lari? Itu latihan yang bagus!" 💪',jagat:'"Hatur nuhun, Nak. Desa ini berutang budi padamu." 🙏',mira:'"Pas sekali! Rak tokoku sudah kosong." 🏪',mega:'"Kamu datang bersama angin baik." ☁️',angin:'"Hebat, tidak ada yang tumpah di atas awan!" 🌬️',embun:'"Terima kasih. Tamu-tamuku sudah menunggu." 🌸'};
const aksWarga=s=>s.ak.di.map(k=>KN[k]);
Object.keys(AKANTAR).forEach(k=>{const n=KN[k];if(!n)return;const f=n.talk;n.talk=function(){const s=aksKini(),i=s&&s.ak.j==='antar'?s.ak.di.indexOf(k):-1;if(i<0||aksSudah(i))return f.apply(this,arguments);say(n.name,AKANTAR[k],[{t:'Sama-sama! 📦',p:1,f:()=>{aksTetes(n.g.position.x,n.g.position.z,0xffd23f);aksMaju(i)}}])}});
const AKPAKET=(()=>{const g=new THREE.Group();MK(g,BOXG,LM2(0xb98247),0,0,0,.55,.45,.36);MK(g,BOXG,LM2(0xd9a521),0,0,0,.1,.47,.38);MK(g,BOXG,LM2(0xd9a521),0,0,0,.57,.1,.38);g.position.set(0,1.28,-.44);g.visible=false;g.traverse(o=>o.userData.nc=true);pl.add(g);return g})();

/* ---------- tujuan panah ---------- */
function aksTuju(){const s=aksKini();if(!s)return null;const dekat=L=>L.sort((a,b)=>aksJauh(a.x,a.z)-aksJauh(b.x,b.z))[0]||null;
 if(s.ak.j==='antar')return dekat(aksWarga(s).filter((n,i)=>!aksSudah(i)).map(n=>({x:n.g.position.x,z:n.g.position.z})));
 const[x,z]=aksTempat(s.ak.di);if(!AKS.G||AKS.i!==RS.al.i)return{x,z};const c={x:AKS.c[0],z:AKS.c[1]};
 if(s.ak.j==='balap')return AKS.f==='lari'?AKS.L[AKS.k]||c:c;if(s.ak.j==='ingat')return c;
 if(s.ak.j==='tolong'&&AKS.L.some(o=>o.ikut))return c;return dekat(AKS.L.filter(o=>!o.ok).slice())||c}

/* ---------- tombol dan tulisan ---------- */
const aksAda=()=>!!AKS.G&&AKS.i===RS.al.i&&!!aksKini()&&!RKA.on;
const AKKATA={pilah:o=>[o.k[0],'Ambil ','AMBIL'],tanam:o=>o.t?['Benih','Siram ','SIRAM']:['Lahan kosong','Tanam di ','TANAM'],tolong:o=>[AKHEWAN[o.j]+' terjerat','Tolong ','BUKA'],ingat:(o,i)=>['Kristal '+AKKR[i][1],'Sentuh ','SENTUH']};
const AKB=[];
for(let i=0;i<10;i++){const q={name:'',verb:'',btn:'',x:0,z:0,r:2.3,ada(){const o=AKS.L[i];if(!o||!aksAda())return false;const j=AKS.s.ak.j;if(!AKKATA[j]||o.ok||j==='tolong'&&o.ikut||j==='ingat'&&AKS.f!=='main')return false;[q.name,q.verb,q.btn]=AKKATA[j](o,i);q.x=o.x;q.z=o.z;return true},talk(){aksPakai(i)}};BNO.push(q);AKB.push(q)}
{const q={name:'',verb:'',btn:'',x:0,z:0,r:2.8,ada(){if(!aksAda()||AKS.f==='lihat'||AKS.f==='lari')return false;const j=AKS.s.ak.j;if(j!=='ingat'&&j!=='balap')return false;q.x=AKS.c[0];q.z=AKS.c[1];[q.name,q.verb,q.btn]=j==='balap'?['lomba lari','Mulai ','MULAI']:['urutan kristal','Lihat ','LIHAT'];return true},talk(){AKS.s.ak.j==='balap'?aksMulaiBalap():aksPutar()}};BNO.push(q);AKB.push(q)}
{const st=document.createElement('style');st.textContent=`#aksc{position:fixed;left:50%;top:14%;transform:translateX(-50%);z-index:4;padding:6px 16px;border-radius:12px;background:rgba(10,29,59,.9);color:#fff;font:900 18px/1.2 Nunito,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}#aksc:empty,body.inbattle #aksc{display:none}#aksc.dkt{background:#b91c1c}body.aksl #toast{top:26%!important}@media (max-height:430px){#aksc{top:60px;font-size:16px}body.aksl #toast{top:98px!important}}`;document.head.appendChild(st);const e=document.createElement('div');e.id='aksc';document.body.appendChild(e)}
function aksChip(t,d){const e=$('aksc');if(!e)return;if(e.textContent!==t)e.textContent=t;e.classList.toggle('dkt',!!d);document.body.classList.toggle('aksl',!!t)}

/* ---------- tiap bingkai ---------- */
const AKCARA={pilah:'Ambil sampahnya, lalu pilih tong yang benar',tanam:'Tanam benih, lalu siram',balap:'Tekan MULAI, lalu lewati semua gerbang',tolong:'Buka jaringnya, lalu antar ke lingkaran hijau',ingat:'Lihat urutannya, lalu sentuh kristal yang sama'};
function aksTick(dt,t,p){const s=aksKini();AKPAKET.visible=!!(s&&s.ak.j==='antar'&&!DRIVE&&!FLY);
 if(AKS.G&&(!s||AKS.i!==RS.al.i||aksJauh(...AKS.c)>150))aksBuang();if(!s||s.ak.j==='antar')return;
 if(!AKS.G){if(!playing||B||KI.on)return;const[x,z]=aksTempat(s.ak.di);if(aksJauh(x,z)<120&&(dunia({x,z})<2||BLN.siap))aksBangun(s);return}
 const j=s.ak.j,c=AKS.c;if(!AKS.sapa&&playing&&!dlgOpen&&aksJauh(...c)<24){AKS.sapa=true;toastL(s.n,AKCARA[j])}
 if(j==='pilah')AKS.L.forEach((o,i)=>{o.g.visible=!o.ok;o.b.rotation.y=t/1400+i;o.b.position.y=.12+Math.sin(t/420+i)*.08});
 else if(j==='tanam')AKS.L.forEach(o=>{const k=o.ok?1:o.t?.16:0;o.k+=(k-o.k)*Math.min(1,dt*2.2);o.b.visible=o.k>.01;o.b.scale.setScalar(Math.max(.01,o.k));o.r.visible=!o.ok});
 else if(j==='tolong'){let n=0;AKS.L.forEach((o,i)=>{const g=o.g;o.b.position.y=Math.abs(Math.sin(t/(o.ikut?130:420)+i))*(o.ikut?.16:.05);if(o.jr.visible)o.b.rotation.z=Math.sin(t/190+i)*.08;else o.b.rotation.z=0;if(!o.ikut)return;n++;const e=2+n*1.1,dx=p.x-g.position.x,dz=p.z-g.position.z,d=Math.hypot(dx,dz);if(d>30)g.position.set(p.x,0,p.z);else if(d>e){const v=Math.min(d-e,(4+d)*dt);g.position.x+=dx/d*v;g.position.z+=dz/d*v;g.rotation.y=Math.atan2(dx,dz)}
   if(Math.hypot(p.x-c[0],p.z-c[1])<3.4&&!dlgOpen){o.ikut=false;o.ok=true;const a=i*2.1;g.position.set(c[0]+Math.sin(a)*1.5,0,c[1]+Math.cos(a)*1.5);aksTetes(c[0],c[1],0x4ade80);aksMaju(i)}})}
 else if(j==='ingat'){AKS.L.forEach(o=>{o.n=Math.max(0,o.n-dt*1.9);o.m.emissiveIntensity=.15+o.n*.95;o.gl.material.opacity=o.n*.9});if(AKS.f==='lihat'&&(AKS.T-=dt)<=0){if(AKS.k<AKS.H.length){aksNyala(AKS.H[AKS.k++]);AKS.T=.8}else{AKS.f='main';AKS.k=0;toastL('Giliranmu!','Sentuh kristal dengan urutan yang sama')}}}
 else if(j==='balap'){const l=AKS.f==='lari';AKS.L.forEach((o,i)=>{const d=l?i-AKS.k:i;o.g.visible=l?d>=0&&d<2:d<1;o.m.opacity=l&&!d?1:.4;o.m.color.setHex(l&&!d?0xffc21a:0xffffff);o.g.children[0].scale.setScalar(l&&!d?1+Math.sin(t/160)*.05:1)});
  if(l&&!dlgOpen&&playing&&!B){AKS.T-=dt;const o=AKS.L[AKS.k];aksChip(`🏁 ${AKS.k}/${AKS.L.length} · ⏱ ${Math.max(0,Math.ceil(AKS.T))}`,AKS.T<6);if(o&&!DRIVE&&!FLY&&aksJauh(o.x,o.z)<2.6){AKS.k++;SFX.coin();aksTetes(o.x,o.z,0xffc21a);RS.en=Math.min(enMax(),RS.en+15);ARAH.T=0;if(AKS.k>=AKS.L.length){AKS.f='';aksChip('');aksMaju(-1)}}else if(AKS.T<=0){AKS.f='';aksChip('');SFX.fail();ARAH.T=0;toastL('Waktu habis','Tidak apa-apa. Kembali ke MULAI dan coba lagi!')}}}}
{const f=rpgTickF;rpgTickF=function(dt,t,p,...a){f(dt,t,p,...a);aksTick(dt,t,p)}}
// benda kegiatan didahulukan dari monster yang kebetulan berdiri di dekatnya
{const f=rpgNearF;rpgNearF=function(p){f(p);if(!aksAda()||ACT||DRIVE||FLY||B||KI.on)return;let b=null,d=9;for(const o of AKB){if(!o.ada())continue;const e=Math.hypot(o.x-p.x,o.z-p.z);if(e<o.r&&e<d){d=e;b=o}}if(b)near=b}}

/* ---------- pemain baru mulai di depan Kapten Raka ---------- */
{let ada=true;try{ada=!!localStorage.getItem(PSK)}catch(e){}
 if(!RS.met&&!RS.intro&&!ada){const r=KN.raka.g.position,[ax,az]=W(902,568),a0=Math.atan2(ax-r.x,az-r.z);let q=null;
  for(const d of[13,11,9,7]){for(let k=0;k<41&&!q;k++){const a=a0+(k%2?1:-1)*(k>>1)*.08,x=r.x+Math.sin(a)*d,z=r.z+Math.cos(a)*d;if(aksLapang(x,z,1)&&[4,9].every(e=>aksLapang(x+Math.sin(a)*e,z+Math.cos(a)*e,2.4))&&lurus(x,z,r.x-(r.x-x)/d*1.2,r.z-(r.z-z)/d*1.2))q=[x,z,a]}if(q)break}
  if(q){pl.position.set(q[0],0,q[1]);yaw=q[2];pl.rotation.y=yaw+Math.PI;vy=0;cam.position.set(q[0]+Math.sin(yaw)*9,5,q[1]+Math.cos(yaw)*9);if(PET_ON){const o=petObj();o.g.position.set(q[0]+1.5,0,q[1]+1)}}}}
window.__aks={AKS,aksKini,aksTuju,aksPakai,aksBangun,aksBuang,aksMaju,aksTempat,mulaiLangkah,kisahKini,hadiahK,KISAH,MT,tujuan,kisahHud,get POPS(){return POPS},buntu,KN,talk:()=>near&&near.btn,tekan:()=>interact()};
