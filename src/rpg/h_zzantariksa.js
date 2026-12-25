/* =====================================================================
   PROGRAM ASTRONOT v2.16 — warga, misi latihan, dan zona Pangkalan Antariksa.
   Bentuk bangunan: src/antariksa.js. Peluncuran: hz_zzzroket.js.
   RS.ax = {i: langkah, p: hitungan, s: daftar yang sudah diambil, f: jumlah penerbangan}
   Langkah hanya boleh ditambah di AKHIR. Misi ini terbuka untuk semua level;
   perjalanan ke Bulan (tahap berikutnya) disiapkan untuk Level 100 lewat Bab 15.
   ===================================================================== */
if(!RS.ax||typeof RS.ax.i!=='number')RS.ax={i:0,p:0,s:[],f:0};if(!Array.isArray(RS.ax.s))RS.ax.s=[];
const diAx=p=>!(window.__diKapal&&p===pl.position)&&p.x<AXB.x1+2&&p.x>AXB.x0-2&&p.z>AXB.z0-2&&p.z<AXB.z1+2;
const axW=(k,a=0,b=0)=>[AXB[k][0]+a,AXB[k][1]+b];
AXB.kamera.forEach(m=>ASLI.push(m));// dinding pangkalan ikut menahan kamera

/* ---------- langkah latihan ---------- */
const AXT=[['hanggar',...axW('hanggar',0,30),14,'Hanggar Perakitan','Di sini badan roket ditumpuk memakai derek raksasa. Tingginya 78 meter!'],['pabrik',...axW('pabrik',0,25),14,'Pabrik Roket','Cincin baja tahan karat dilas satu per satu, lalu disambung jadi badan roket.'],['tangki',...axW('tangki',12,24),12,'Stasiun Bahan Bakar','Oksigen cair suhunya −183 °C. Jauh lebih dingin dari kulkas!'],['kubah',...axW('kubah',-14,0),12,'Kubah Bulan','Gravitasi Bulan hanya seperenam gravitasi Bumi, jadi lompatanmu jauh lebih tinggi.'],['galeri',...axW('galeri',0,-8),11,'Galeri Bulan','Jarak Bumi ke Bulan sekitar 384.400 kilometer.']];
const AXS=[
 {n:'Daftar Program Astronot',d:'Temui Komandan Bayu di Pusat Kendali, sebelah selatan bundaran.',to:()=>KN.bayu,k:20},
 {n:'Kenali 5 tempat di pangkalan',d:'Datangi Hanggar, Pabrik Roket, Stasiun Bahan Bakar, Kubah Bulan, dan Galeri Bulan.',g:5,to:()=>{const t=AXT.filter(q=>!RS.ax.s.includes(q[0])).sort((a,b)=>jarakP(a[1],a[2])-jarakP(b[1],b[2]))[0];return t&&{x:t[1],z:t[2]}},k:30},
 {n:'Kumpulkan 8 suku cadang roket',d:'Suku cadang bercahaya jatuh dari truk. Sentuh untuk mengambilnya.',g:8,to:()=>axDekat(SCD),k:40},
 {n:'Ambil 6 batu di Kubah Bulan',d:'Batunya melayang tinggi. Di dalam kubah kamu bisa melompat setinggi di Bulan!',g:6,to:()=>axDekat(BTB)||{x:AXB.kubah[0],z:AXB.kubah[1]},k:40},
 {n:'Lulus latihan sentrifugal',d:'Temui Dokter Tirta di meja kendali sentrifugal.',to:()=>KN.tirta,k:40},
 {n:'Isi bahan bakar roket',d:'Temui Mang Deni di Stasiun Bahan Bakar.',to:()=>KN.deni,k:40},
 {n:'Jawab kuis antariksa',d:'Temui Astronot Nala di Galeri Bulan.',to:()=>KN.nala,k:40},
 {n:'Terbang dengan roket PILAR MAS 1',d:'Naik lift di kaki menara, lalu masuk ke roket lewat jembatan awak.',to:()=>pl.position.y>90?{x:AXB.pad[0],z:AXB.menara[1]+13}:{x:AXLIFT[0],z:AXLIFT[1]},k:150}];
const AXLIFT=[AXB.menara[0]-2.6,AXB.menara[1]-7.6];
const axKini=()=>AXS[RS.ax.i],axLulus=()=>RS.ax.i>=AXS.length;
const axXp=s=>Math.round(xpNeed(Math.min(RS.lv,99))*(s===AXS[7]?.25:.08)/5)*5;
function axMaju(n=1){const s=axKini();if(!s)return;RS.ax.p+=n;if(RS.ax.p<(s.g||1)){rsave();hudR();return}
 RS.ax.i++;RS.ax.p=0;RS.ax.s=[];addKoin(s.k,true);const xp=axXp(s);gainXP(xp,true);SFX.win();rtoast('✅ Latihan selesai!',`${s.n} · +${s.k} koin${RS.lv<MAXLV?` · +${xp} XP`:''}`);const q=axKini();if(q)rtoast('👨‍🚀 Latihan berikutnya',q.n);else{rtoast('🎖️ Kamu resmi jadi Astronot Pilar Mas!','Roket siap dipakai kapan saja');achCheck()}rsave(true);hudR();storyCheck()}
const axDekat=L=>{let b=null,bd=1e9;L.forEach(q=>{if(!q.m.visible)return;const d=jarakP(q.x,q.z);if(d<bd){bd=d;b=q}});return b&&{x:b.x,z:b.z}};

/* ---------- barang yang dikumpulkan ---------- */
const SCD=[],BTB=[];
{const g=new THREE.TorusGeometry(.55,.2,8,8),mt=new THREE.MeshPhongMaterial({color:0xfbbf24,emissive:0x7a4a00,specular:0xffffff});
 [[-300,-20],[-272,8],[-330,30],[-240,96],[-196,136],[-246,144],[-262,-14],[-200,-30]].forEach(([a,b],i)=>{const[x,z]=openAt(a,b,1),m=new THREE.Mesh(g,mt),s=glowS(0xffd23f,3.4,.7);m.position.set(x,1.4,z);m.visible=false;m.userData.nc=true;m.add(s);scene.add(m);SCD.push({m,x,z,i,y:1.4})});
 const h=new THREE.IcosahedronGeometry(.6,1),mb=new THREE.MeshPhongMaterial({color:0xcbd5e1,emissive:0x1e4a7a,specular:0xffffff,flatShading:true});for(let i=0;i<6;i++){const a=i/6*6.283+.4,r=i%2?12:7.5,x=AXB.kubah[0]+Math.cos(a)*r,z=AXB.kubah[1]+Math.sin(a)*r,m=new THREE.Mesh(h,mb),y=4.6+(i%3)*.9,s=glowS(0x7dd3fc,3.6,.75);m.position.set(x,y,z);m.visible=false;m.userData.nc=true;m.add(s);scene.add(m);BTB.push({m,x,z,i,y})}}

/* ---------- warga pangkalan ---------- */
Object.assign(NPCAT,{jajang:[-170,99.5],bayu:axW('kendali',0,-8.4),citra:axW('hanggar',0,27),deni:axW('tangki',15,22.4),tirta:axW('sentri',18.6,1.4),nala:axW('galeri',4.6,-7.6),wulan:axW('asrama',0,10),suri:axW('kubah',-22.4,4.6)});
const axLg=()=>{const s=axKini();return s?`<br><br>👨‍🚀 Latihanmu sekarang: <b>${s.n}</b><br><small>${s.d}</small>`:'<br><br>🎖️ Kamu sudah lulus Program Astronot.'};
kNpc('jajang','Pak Jajang','Penjaga gerbang',{shirt:0x10335f,pants:0x1f2937,hat:0x10335f,sleeve:0x10335f},{},()=>say('Pak Jajang · Penjaga gerbang',`Selamat datang di <b>Pangkalan Antariksa Pilar Mas</b>! 🚀<br>Roket di ujung jalan itu <b>PILAR MAS 1</b>. Tingginya <b>124 meter</b>, mesinnya <b>33</b>, dan menaranya bisa <b>menangkap roket yang pulang</b>.${axLg()}`,[{t:'Ayo jelajahi!',p:1}]));
kNpc('bayu','Komandan Bayu','Kepala misi',{shirt:0x1e3a8a,pants:0x111827,hair:0x1c1410,sleeve:0x1e3a8a},{},()=>{const s=axKini(),L=kisahKini();const jumpa=L&&L.t==='antar';if(jumpa)kisahEv('antar');storyCheck();
 if(jumpa&&RS.ax.i>0)return say('Komandan Bayu · Kepala misi',`Kaisar Naga Nebula sudah kalah, tetapi ada kabar dari Bulan. <b>Cahaya ungu Nox</b> terlihat lagi di sisi gelapnya.<br>${izPunya(3)?'<b>Izin Bulanmu</b> sudah lengkap, jadi kamu bisa segera berangkat.':'Untuk ke sana kamu perlu <b>Izin Bulan</b>. Tamatkan dulu <b>Ekspedisi Bintang Bab 3</b>.'}`,[{t:'🗺️ Lihat izinku',f:()=>openPanel('izin')},{t:'Siap, Komandan! 🫡',p:1}]);
 if(RS.ax.i===0)return say('Komandan Bayu · Kepala misi','Aku mencari astronot untuk kapal induk <b>Nusantara</b>. Armada <b>Kaum Nox</b> datang dari antariksa dan mengincar Bumi. 🌍<br>Sebelum berangkat, setiap astronot harus lulus <b>8 latihan</b>. Semua level boleh ikut. Mau mendaftar?',[{t:'Siap, Komandan! 🫡',p:1,f:()=>axMaju()},{t:'Nanti saja'}]);
 const o=[];if(axRoketSiap())o.push({t:'🚀 Mulai hitung mundur',p:!s,f:()=>axMulai()});if(axLulus())o.push({t:'🌙 Kapan ke Bulan?',f:axBulan});o.push({t:s?'Siap!':'Terima kasih',p:!!s});say('Komandan Bayu · Kepala misi',(axRoketSiap()?'Roket siap di landasan. Kamu boleh memulai hitung mundur, semua orang di pangkalan akan ikut menonton. Roket juga berangkat sendiri tiap 10 menit.':'Peluncuran sedang berjalan. Lihat layarnya!')+axLg(),o)});
function axBulan(){say('Komandan Bayu · Misi Bulan',`Kapal pendarat sedang disiapkan di hanggar. Misi ke permukaan Bulan nanti untuk kesatria <b>Level ${MAXLV}</b>, karena musuh di sana jauh lebih kuat.${RS.lv<MAXLV?`<br>Levelmu sekarang <b>${RS.lv}</b>. Terus berlatih, ya!`:'<br>Kamu sudah cukup kuat. Bersiaplah, giliranmu segera tiba!'}`,[{t:'Aku akan siap! 🌙',p:1}])}
kNpc('citra','Bu Citra','Kepala hanggar',{shirt:0xf59e0b,pants:0x1f2937,hat:0xffffff,sleeve:0xf59e0b},{},()=>say('Bu Citra · Kepala hanggar','Hanggar ini lebih tinggi dari gedung 20 lantai. Sebelah kiri <b>kapal</b> untuk awak, sebelah kanan <b>pendorong</b> yang masih dirakit.<br>Sisi hitam kapal itu <b>ubin pelindung panas</b>, supaya kapal aman saat pulang menembus udara.'+axLg(),[{t:'Keren sekali!',p:1}]));
kNpc('deni','Mang Deni','Petugas bahan bakar',{shirt:0xea580c,pants:0x1f2937,hat:0xfacc15,sleeve:0xea580c},{},()=>say('Mang Deni · Bahan bakar',(RS.ax.i===5?'Roketnya haus! <b>Tahan</b> tombol sampai jarum masuk daerah hijau, lalu <b>lepas</b>. Isi oksigen dulu, lalu metana.':'Roket ini minum <b>oksigen cair</b> dan <b>metana cair</b>. Keduanya sangat dingin, makanya tangkinya berembun.')+(RS.ax.i===5?'':axLg()),RS.ax.i>=5?[{t:'⛽ Isi bahan bakar',p:1,f:()=>axMini('isi')},{t:'Nanti saja'}]:[{t:'Siap!',p:1}]));
kNpc('tirta','Dokter Tirta','Pelatih astronot',{shirt:0xf1f5f9,pants:0x334155,hair:0x1c1410,sleeve:0xf1f5f9},{},()=>say('Dokter Tirta · Pelatih astronot',(RS.ax.i===4?'Saat roket naik, badan terasa <b>tiga kali lebih berat</b>. Kita latih dulu. Tekan tombol tepat saat jarum ada di daerah <b>hijau</b>, 5 kali.':'Sentrifugal berputar cepat supaya astronot terbiasa dengan dorongan roket.')+(RS.ax.i===4?'':axLg()),RS.ax.i>=4?[{t:'🌀 Mulai latihan',p:1,f:()=>axMini('putar')},{t:'Nanti saja'}]:[{t:'Siap!',p:1}]));
kNpc('nala','Astronot Nala','Pemandu galeri',{shirt:0xf8fafc,pants:0xf8fafc,hair:0x2b1d14,sleeve:0xf8fafc},{},()=>say('Astronot Nala · Pemandu galeri',RS.ax.i===6?'Astronot harus kuat <b>dan</b> pintar. Jawab <b>5 pertanyaan</b> dariku, ya. Salah boleh dicoba lagi.':'Halo! Di pangkalan ini ada <b>50 kartu pengetahuan</b> tentang antariksa, dan isinya sungguhan. Dekati papan atau pajangan, lalu baca. Setelah itu, coba kuisnya!'+axLg(),RS.ax.i===6?[{t:'💡 Mulai kuis',p:1,f:()=>axKuis(0)},{t:'📖 Buku Antariksa',f:()=>openPanel('ilmubuku')},{t:'Nanti saja'}]:[{t:'📖 Buku Antariksa',p:1,f:()=>openPanel('ilmubuku')},{t:'🧠 Kuis Ilmuwan Cilik',f:()=>openPanel('ilmukuis')},{t:'Oke!'}]));
const AXMK=[{n:'Bubur Astronot',h:12,k:'bowl',c:0xf8f4ea,top:0xd08a3a},{n:'Nasi Liwet Orbit',h:18,k:'bowl',c:0xf8f4ea,top:0x9a3412},{n:'Es Bulan Purnama',h:10,k:'cup',c:0xe0f2fe},{n:'Jus Mars',h:12,k:'cup',c:0xf87171}];
const axKantin=()=>say('Teh Wulan · Kantin Astronot',`Mau makan apa? Koinmu <b>🪙${KOIN.ada()}</b>.`,AXMK.map(it=>({t:`${it.n} · ${hargaJ(it)}`,f:()=>jajan(it,'Teh Wulan · Kantin Astronot',', selamat makan! 🚀',axKantin)})).concat([{t:'Lihat dulu',p:1}]));
kNpc('wulan','Teh Wulan','Kantin & Asrama Astronot',{shirt:0x0ea5e9,pants:0x1f2937,hair:0x2b1d14},{},()=>say('Teh Wulan · Kantin & Asrama','Astronot juga harus makan dan tidur cukup. Istirahat di sini <b>gratis</b>!',[{t:'😴 Istirahat',p:1,f:restInn},{t:'🍜 Jajan',f:axKantin},{t:'Nanti saja'}]));
kNpc('suri','Kang Suri','Penjaga Kubah Bulan',{shirt:0x64748b,pants:0x1e293b,hair:0x1c1410,sleeve:0x64748b},{},()=>say('Kang Suri · Kubah Bulan','Di dalam kubah, gravitasinya dibuat sama seperti di <b>Bulan</b>. Coba lompat, kamu akan melayang! Hati-hati, turunnya pelan.'+axLg(),[{t:'Mau coba! 🌙',p:1}]));

/* ---------- benda yang bisa dipakai ---------- */
const axB=(name,verb,btn,x,z,r,talk,ada)=>BNO.push({name,verb,btn,x,z,r,talk,ada});
// pajangan dan papan pengetahuan: hz_zzzilmu.js
axB('Lift Menara','Naik ','NAIK',AXLIFT[0],AXLIFT[1],3.4,()=>axLift(1),()=>pl.position.y<4);
axB('Lift Menara','Turun dengan ','TURUN',AXB.menara[0]-.2,AXB.menara[1]-2.6,2.5,()=>axLift(0),()=>pl.position.y>90);
axB('Roket PILAR MAS 1','Masuk ke ','MASUK',AXB.pad[0],AXB.menara[1]+13.6,3.2,()=>axNaik(),()=>pl.position.y>90);
axB('Mesin roket','Nyalakan ','UJI',AXB.uji[0]+13,AXB.uji[1]+7.6,2.8,()=>axUji());

/* ---------- kuis ---------- */
const AXK=[['Apa yang membuat Bulan terlihat terang di malam hari?',['Cahaya Matahari yang dipantulkan','Lampu di permukaannya','Api di dalam Bulan'],'Bulan tidak punya cahaya sendiri. Ia memantulkan cahaya Matahari.'],['Kenapa lompatan di Bulan lebih tinggi?',['Karena sepatunya ringan','Karena gravitasinya lebih kecil','Karena anginnya kencang'],'Gravitasi Bulan sekitar seperenam gravitasi Bumi.'],['Berapa jarak Bumi ke Bulan?',['Sekitar 384 kilometer','Sekitar 3.840 kilometer','Sekitar 384.000 kilometer'],'Sekitar 384.400 kilometer. Roket butuh kira-kira 3 hari.'],['Kenapa astronot memakai baju khusus?',['Supaya terlihat keren','Karena di sana tidak ada udara untuk bernapas','Karena banyak nyamuk'],'Di luar angkasa tidak ada udara, dan suhunya bisa sangat panas atau sangat dingin.'],['Kenapa roket yang dipakai ulang lebih baik?',['Lebih sedikit sampah dan lebih hemat','Warnanya lebih bagus','Terbangnya tidak bersuara'],'Roket yang ditangkap menara bisa dipakai lagi. Hemat dan tidak jadi sampah!']],AXKJ=[0,1,2,1,0];
function axKuis(i){const[q,o,f]=AXK[i];say(`💡 Kuis antariksa ${i+1}/5`,q,o.map((t,j)=>({t,f:()=>{const ya=j===AXKJ[i];ya?SFX.benar():SFX.fail();say(ya?'✅ Benar!':'❌ Belum tepat',(ya?'':'Coba ingat ini: ')+f,[{t:ya?i<4?'Pertanyaan berikutnya':'Selesai! 🎉':'Coba lagi',p:1,f:()=>ya?i<4?axKuis(i+1):RS.ax.i===6&&axMaju():axKuis(i)}])}})))}

/* ---------- zona, batu teleport, prestasi ---------- */
{const L=[['Pangkalan Antariksa','Gerbang menuju luar angkasa',-215,40,230],['Pangkalan Antariksa','Gerbang menuju luar angkasa',-360,40,180]],z=(n,s,k,r,a=0,b=0)=>L.push([n,s,...axW(k,a,b),r]);z('Bundaran Bumi','Pusat Pangkalan Antariksa','plaza',21);z('Landasan Luncur','Roket PILAR MAS 1 · 124 meter','pad',49);z('Hanggar Perakitan','Tinggi 78 meter','hanggar',34);z('Pabrik Roket','Badan roket & mesin','pabrik',34);z('Kubah Bulan','Lompat setinggi di Bulan','kubah',21);z('Sentrifugal','Latihan gaya dorong','sentri',19);z('Stasiun Bahan Bakar','Oksigen & metana cair','tangki',34);z('Pusat Kendali','Markas Misi Bulan · Komandan Bayu','kendali',22);z('Galeri Bulan','Museum antariksa','galeri',20);z('Tribun Penonton','Tempat aman melihat peluncuran','tribun',15);z('Uji Mesin','Mesin roket dinyalakan di sini','uji',18);z('Stasiun Radar','Mendengarkan sinyal dari angkasa','radar',34);z('Asrama & Kantin','Istirahat gratis · Teh Wulan','asrama',20);
 L.forEach(([n,s,x,y,r])=>ZONES.unshift([n,s,...P2(x,y),r/S]))}
{const T={id:'antariksa',n:'Pangkalan Antariksa',ic:'🚀',at:openAt(-199,121,2)};TP.push(T);buatTP([T])}
ACH.push(['axlulus','Astronot Pilar Mas','👨‍🚀','Lulus Program Astronot',()=>axLulus()],['axterbang','Penjelajah Angkasa','🚀','Terbang dengan roket 3 kali',()=>RS.ax.f>=3]);

/* ---------- Bab 15 untuk Level 100 ---------- */
BAB.push({n:'Panggilan dari Bulan',ic:'🌙',a:100,z:100,c:'Kaisar Naga Nebula sudah kalah, tetapi cahaya aneh muncul di Bulan. <b>Komandan Bayu</b> menunggumu di <b>Pangkalan Antariksa</b>, di ujung barat jalan depan Pilar Mas.'});
KISAH.push({bab:14,lv:100,t:'antar',g:1,k:800,n:'Temui Komandan Bayu di Pangkalan Antariksa',d:'Keluar lewat gerbang wisata, lalu ikuti jalan depan ke arah barat sampai gerbang roket.',to:()=>KN.bayu},Object.assign(ebLangkah(14,100,0,3,'Syarat Izin Bulan. Naik ke Nusantara, buka Meja Rute, lalu pilih Ekspedisi Bintang. Yang sudah menamatkan Bab 3 langsung lolos.'),{k:3000,sup:3}));

/* ---------- di dalam pangkalan, panah dan tulisan misi mengikuti Program Astronot ---------- */
{const f=tujuan;tujuan=function(){const s=axKini();if(!s||RS.arahOff||!diAx(pl.position))return f();const o=s.to();if(!o)return null;const q=o.g&&o.g.position?o.g.position:o;return{x:q.x,z:q.z,hx:q.x,hz:q.z,m:null}}}
const axHit=s=>s.g?` <u>${RS.ax.p}/${s.g}</u>`:'';
{const f=kisahHud;kisahHud=function(){f();const s=axKini();if(!s||!diAx(pl.position))return;const e=$('rq'),b=e.querySelector('b');if(b)b.textContent='👨‍🚀 '+s.n+(s.g?` ${RS.ax.p}/${s.g}`:'');const u=e.querySelectorAll('u');if(u.length&&/\//.test(u[u.length-1].textContent))u[u.length-1].remove()}}
{const f=kisahPanel;kisahPanel=function(){const i=RS.ax.i,h=`<h3>👨‍🚀 Program Astronot · ${Math.min(i,AXS.length)}/${AXS.length}</h3>`+(axLulus()?'<div class="it on"><span class="ic">🎖️</span><span class="tx"><b>Astronot Pilar Mas</b><small>Roket siap dipakai kapan saja di Pangkalan Antariksa</small></span></div>':AXS.map((s,k)=>`<div class="it ${k===i?'on':k<i?'':'lock'}"><span class="ic">${k<i?'✅':k===i?'🚀':'🔒'}</span><span class="tx"><b>${s.n}</b>${k===i?`<small>${s.d}${i?'':' Pangkalannya ada di ujung barat jalan depan.'}</small>${s.g?`<small>${RS.ax.p}/${s.g}</small>`:''}`:''}</span></div>`).join(''));return diAx(pl.position)?h+f():f()+h}}
