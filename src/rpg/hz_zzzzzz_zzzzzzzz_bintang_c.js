/* =====================================================================
   EKSPEDISI BINTANG v2.62. Bagian C: delapan bab perjalanan Nusantara dari Bumi ke sarang Nox.
     EBSK      sektor (langit, matahari, planet, asteroid). EBBAB daftar bab, tiap bab = daftar langkah.
     langkah   radio, tunggu, terbang (boleh dengan badai matahari), musuh, hancur, kumpul, gerbang, jaga, bos, lompat, tiba
     simpanan  RS.eb = {b: jumlah bab selesai, s: bintang tiap bab}. Bab yang selesai menambah lambung dan kekuatan meriam.
   Fakta yang diucapkan Dr. Lintang bersumber dari NASA dan ESA; nama Nox, Noxara, dan benteng induknya hanya cerita.
   ===================================================================== */
const EBSK={
 bumi:{L:[.38,.62,-.68],sc:0xfff1d6,n:[0x23407a,0x4a2a6a,0x8ab0ff],sd:1.3,planet:[{j:'bumi',r:6000,p:[0,-6900,4200],atm:0x5aa8ff,ak:1.3,aw:1,putarT:.003,tebal:1.05},{j:'bulan',r:900,p:[9000,2600,26000],ak:0}]},
 bulan:{L:[-.6,.38,-.7],sc:0xfff1d6,n:[0x1c2a5a,0x3a2a5a,0x9ab0e0],sd:2.1,planet:[{j:'bulan',r:3600,p:[-1500,-3800,9000],ak:0,putarT:.001},{j:'bumi',r:2600,p:[-26000,9000,-42000],atm:0x5aa8ff,ak:1.3,aw:1,tebal:1.05}]},
 mars:{L:[-.65,.35,-.62],sc:0xffe8cc,n:[0x4a2418,0x2a2050,0xd8a080],sd:3.7,debu:0xe0b090,planet:[{j:'mars',r:3400,p:[2500,-2600,15000],atm:0xe0905a,ak:.75,aw:1,tebal:1.04},{j:'bulan',r:260,p:[-900,700,8000],ak:0}]},
 sabuk:{L:[.8,.35,-.45],sc:0xfff1d6,n:[0x2a2a3a,0x3a2a1a,0xb0a890],sd:5.2,debu:0xc8b8a0,planet:[{j:'bulan',r:900,p:[5200,-900,15500],ak:0}],batu:{bentuk:'awan',a:[0,0,1200],b:[0,300,16000],w:3600,h:1800,n:420,r0:8,r1:95,s:21}},
 jupiter:{L:[.85,.25,-.45],sc:0xfff1d6,n:[0x3a2a1a,0x1a2a4a,0xd0c0a0],sd:6.4,planet:[{j:'jupiter',r:16000,p:[-12000,-3000,36000],atm:0xd8c090,ak:.6,tebal:1.03,putarT:.002},{j:'europa',r:800,p:[2200,400,9200],atm:0xcfe4ff,ak:.25},{j:'titan',r:700,p:[-6000,1500,14000],ak:0}]},
 saturnus:{L:[-.55,.45,-.7],sc:0xfff1d6,n:[0x2a3040,0x3a2a2a,0xe0d0b0],sd:7.9,debu:0xd8e8ff,planet:[{j:'saturnus',r:9500,p:[7000,-3800,30000],atm:0xe8d8a8,ak:.5,tebal:1.03,cincin:[1.25,2.3]},{j:'titan',r:700,p:[-3800,900,13000],atm:0xe0a050,ak:1.2,aw:.9,tebal:1.12}],batu:{bentuk:'awan',a:[0,0,2500],b:[1500,-300,17000],w:2600,h:900,n:260,r0:6,r1:55,s:5,es:1}},
 tepi:{L:[.2,.1,-1],sc:0xfff4e0,ms:2600,si:1.1,n:[0x141a3a,0x2a1a3a,0x7a8ab0],sd:9.1,planet:[]},
 lorong:{L:[.4,.6,.5],sc:0xb8c8ff,ms:1,si:.7,lh:0x6a5ab8,n:[0x5a1a7a,0x1a4a8a,0xc080ff],sd:11.3,debu:0xd0b8ff,planet:[]},
 proxima:{L:[.6,.35,-.7],sc:0xff8a5a,ms:20000,si:1.5,lh:0x8a5a6a,n:[0x4a1a2a,0x1a2a5a,0xff9a7a],sd:12.7,planet:[{j:'proxima',r:5200,p:[-1500,-3200,15500],atm:0x6fe0d0,ak:1.1,aw:1,tebal:1.05,putarT:.002}]},
 noxara:{L:[.6,.35,-.7],sc:0xff8a5a,ms:20000,si:1.4,lh:0x7a4a8a,lb:0x2a0a2a,n:[0x3a1a5a,0x6a1a4a,0xd08aff],sd:14.2,debu:0xd0a0ff,planet:[{j:'noxara',r:3800,p:[-5200,-2600,16000],atm:0xb040ff,ak:.45,em:1.1,tebal:1.04},{j:'proxima',r:5000,p:[16000,2500,52000],atm:0x6fe0d0,ak:1.1,aw:1,tebal:1.05}]}};
const EBBAB=[
 {n:'Menembus Langit',ik:'🌍',sek:'bumi',P:-.22,L:[
  {t:'radio',s:'bahari',x:'Semua awak, <b>Mesin Bintang</b> menyala! Untuk pertama kalinya Nusantara meninggalkan Bumi. Ayo naik ke orbit!'},
  {t:'terbang',ke:[0,2600,6500],r:450,nama:'Orbit',tugas:'Naik ke orbit Bumi'},
  {t:'radio',s:'lintang',x:'Lihat ke bawah! Sekitar <b>71%</b> permukaan Bumi tertutup lautan, karena itu Bumi tampak biru dari antariksa. Batas antariksa yang sering dipakai ada di ketinggian <b>100 km</b>.'},
  {t:'radio',s:'arunika',x:'Ada satelit rusak yang mengambang di jalur kita. Tahan <b>TEMBAK</b>: meriam plasma mengejar sasaran yang paling dekat dengan tengah layar.'},
  {t:'musuh',g:[['puing',6,{dari:'titik',p:[0,2900,9800],sebar:800}]],tugas:'Bersihkan satelit rusak',musik:'antariksa'},
  {t:'radio',s:'lintang',x:'Hebat! Di dunia nyata, para ilmuwan mengawasi <b>puluhan ribu</b> keping sampah antariksa supaya tidak menabrak satelit.'},
  {t:'tunggu',T:2.5},{t:'radio',s:'nox',x:'<i>…zzrk… BUMI… akan menjadi milik… NOX…</i>',w:3.5},
  {t:'radio',s:'bahari',x:'Pesawat pengintai Nox! Lindungi Nusantara!'},
  {t:'musuh',g:[['pemburu',5,{dari:'depan'}]],tugas:'Usir pengintai Nox',hp:.25},
  {t:'radio',s:'arunika',x:'Ingat, <b>RUDAL</b> meluncurkan delapan rudal pemburu sekaligus. Rudal mencari sasarannya sendiri.'},
  {t:'radio',s:'lintang',x:'Pengintai yang tersisa kabur ke arah <b>Bulan</b>. Kita kejar!'},
  {t:'terbang',ke:[7400,2700,20500],r:700,nama:'Arah Bulan',tugas:'Kejar Nox ke arah Bulan'}]},
 {n:'Bayangan di Bulan',ik:'🌙',sek:'bulan',L:[
  {t:'radio',s:'bahari',x:'Kita di orbit Bulan. Pangkalan Bulan melaporkan Nox memasang sesuatu di sini.'},
  {t:'radio',s:'lintang',x:'Bulan rata-rata berjarak <b>384.400 km</b> dari Bumi. Cahaya menempuh jarak itu hanya sekitar <b>1,3 detik</b>. Coba lihat ke belakang, Bumi kelihatan kecil!'},
  {t:'terbang',ke:[0,500,4600],r:500,nama:'Permukaan Bulan',tugas:'Dekati permukaan Bulan'},
  {t:'radio',s:'ai',x:'Terdeteksi menara Nox yang memancarkan sinyal ke luar tata surya.'},
  {t:'hancur',j:'relai',p:'bulan',kawal:[['pemburu',6],['pembom',1]],tugas:'Hancurkan Menara Relai Nox'},
  {t:'radio',s:'arunika',x:'Pembom Nox menembakkan <b>torpedo ungu</b>. Meriam cepat kita menembaknya sendiri, tapi tetap waspada!',sela:1},
  {t:'radio',s:'lintang',x:'Menara hancur! Sinyal terakhirnya mengarah ke <b>Mars</b>.'},{t:'tunggu',T:2}]},
 {n:'Badai Merah',ik:'🔴',sek:'mars',L:[
  {t:'radio',s:'bahari',x:'Mars, planet merah. Di sini jejak Nox makin kuat.'},
  {t:'radio',s:'lintang',x:'Mars merah karena debunya mengandung <b>besi berkarat</b>. Di sana ada Olympus Mons, gunung berapi terbesar di tata surya, sekitar dua setengah kali tinggi Gunung Everest.'},
  {t:'radio',s:'ai',x:'⚠️ Matahari melontarkan <b>badai partikel</b>! Nyalakan <b>PERISAI</b> sebelum hitungan habis.'},
  {t:'terbang',ke:[-700,650,7300],r:500,nama:'Phobos',tugas:'Terbang ke Phobos, bulan Mars',badai:[8,20]},
  {t:'radio',s:'bahari',x:'Nox membangun tambang di Phobos! Hancurkan armadanya!'},
  {t:'musuh',g:[['pembom',2,{dari:'depan'}],['pemburu',6,{dari:'depan'}]],tugas:'Kalahkan armada tambang Nox',musik:'serangan'},
  {t:'radio',s:'lintang',x:'Komputer tambang Nox menunjuk ke <b>sabuk asteroid</b>. Mereka mengumpulkan kristal energi di sana.'},{t:'tunggu',T:2}]},
 {n:'Hujan Batu',ik:'🪨',sek:'sabuk',L:[
  {t:'radio',s:'bahari',x:'Sabuk asteroid! Batu sebesar gedung melayang di mana-mana. Kemudikan pelan-pelan.'},
  {t:'radio',s:'lintang',x:'Sabuk asteroid ada di antara Mars dan Jupiter. Aslinya, jarak antarasteroid sekitar <b>sejuta kilometer</b>. Di petualangan ini batunya dibuat rapat supaya seru! Yang terbesar, <b>Ceres</b>, adalah planet katai.'},
  {t:'kumpul',L:[[-400,200,3500],[500,-300,6200],[-700,400,9000],[300,100,11800],[0,350,14500]],tugas:'Kumpulkan kristal energi',serbu:{2:[['pemburu',6,{dari:'depan'}]],4:[['pemburu',4,{dari:'depan'}],['pembom',1,{dari:'depan'}]]}},
  {t:'radio',s:'damar',x:'Lima kristal terpasang. <b>Mesin Lompat Bintang</b> siap diuji!'},{t:'tunggu',T:2}]},
 {n:'Raksasa Jupiter',ik:'🪐',sek:'jupiter',L:[
  {t:'radio',s:'bahari',x:'Jupiter, raksasa tata surya. Wahana riset kita sedang bekerja di Europa.'},
  {t:'radio',s:'lintang',x:'Jupiter sangat besar: lebih dari <b>1.300 Bumi</b> bisa masuk ke dalamnya. Bintik Merah Raksasa itu adalah badai yang lebih besar dari Bumi!'},
  {t:'terbang',ke:[1500,300,7000],r:600,nama:'Wahana Lintang-1',tugas:'Temui Wahana Lintang-1 dekat Europa'},
  {t:'radio',s:'lintang',x:'Wahana kami mengambil contoh es Europa. Para ilmuwan menduga di bawah kerak esnya ada <b>lautan air asin</b>. Tolong jaga wahananya!'},
  {t:'jaga',ke:[1700,350,8200],hp:900,nama:'Wahana Lintang-1',T:60,g:[[0,'pemburu',4],[14,'pembom',1],[27,'pemburu',5],[41,'pembom',2]],tugas:'Lindungi Wahana Lintang-1'},
  {t:'radio',s:'bahari',x:'Kapal besar Nox datang! Sebuah <b>penjelajah</b>!'},
  {t:'radio',s:'arunika',x:'Kalau Meriam Inti Bumi sudah penuh, tekan <b>INTI</b> dan arahkan haluan ke musuh!'},
  {t:'musuh',g:[['penjelajah',1,{dari:'depan',jauh:1}],['pemburu',3,{dari:'depan'}]],tugas:'Kalahkan Penjelajah Nox',musik:'boss'},
  {t:'radio',s:'lintang',x:'Contoh es aman! Penjelajah tadi datang dari arah <b>Saturnus</b>.'},{t:'tunggu',T:2}]},
 {n:'Cincin Saturnus',ik:'💫',sek:'saturnus',L:[
  {t:'radio',s:'bahari',x:'Saturnus dan cincinnya. Indah, tapi pangkalan Nox bersembunyi di sini.'},
  {t:'radio',s:'lintang',x:'Cincin Saturnus terbuat dari bongkahan <b>es dan batu</b>, dari sebesar butir debu sampai sebesar rumah. Saturnus juga ringan untuk ukurannya: rata-rata ia kurang padat dibanding air.'},
  {t:'radio',s:'ai',x:'Ikuti jalur <b>gerbang cahaya</b> di antara bongkahan es supaya Nox tidak melihat kita.'},
  {t:'gerbang',L:[[0,0,2400],[600,-150,4800],[1100,100,7200],[700,-200,9600],[1300,-100,12000],[1600,-250,14400]],tugas:'Lewati gerbang cahaya'},
  {t:'radio',s:'bahari',x:'Ketemu! <b>Pangkalan Cincin Nox</b>!'},
  {t:'hancur',j:'relai',p:[2100,-260,17800],nama:'Pangkalan Cincin Nox',hp:1.4,kawal:[['pemburu',6],['pembom',2]],tugas:'Hancurkan Pangkalan Cincin Nox'},
  {t:'radio',s:'lintang',x:'Di dalam pangkalan ada <b>Peta Bintang Nox</b>. Sarang mereka di dekat bintang <b>Proxima Centauri</b>!'},{t:'tunggu',T:2}]},
 {n:'Lompat Bintang',ik:'✨',sek:'tepi',L:[
  {t:'radio',s:'bahari',x:'Semua awak, kencangkan sabuk! Kita akan melakukan <b>lompatan antarbintang</b> pertama.'},
  {t:'radio',s:'lintang',x:'Proxima Centauri adalah bintang terdekat dari Matahari, sekitar <b>4,2 tahun cahaya</b>. Wahana Voyager butuh puluhan ribu tahun untuk sampai ke sana. Untung kita punya Mesin Lompat Bintang!'},
  {t:'tunggu',T:3},{t:'lompat',T:6,sek:'lorong'},
  {t:'radio',s:'ai',x:'⚠️ Ada yang menarik kita keluar dari lorong lompatan!',sela:1},
  {t:'radio',s:'bahari',x:'Penghadang Nox! Bertahan!'},
  {t:'musuh',g:[['pemburu',8,{dari:'sekitar'}],['pembom',2,{dari:'depan'}],['penjelajah',1,{dari:'depan',jauh:1,t:12}]],tugas:'Kalahkan penghadang Nox',musik:'serangan'},
  {t:'radio',s:'bahari',x:'Jalan sudah bersih. Lompat lagi!'},{t:'tunggu',T:2},{t:'lompat',T:5,sek:'proxima'},
  {t:'tiba',T:7,teks:'Proxima Centauri'},
  {t:'radio',s:'lintang',x:'Itu <b>Proxima b</b>, planet yang ditemukan para ilmuwan pada tahun 2016. Ia mengitari bintang katai merah, jadi cahayanya kemerahan.'},
  {t:'radio',s:'nox',x:'<i>…NUSANTARA… kalian… sudah terlambat…</i>',w:3.5},{t:'tunggu',T:3}]},
 {n:'Benteng Induk Nox',ik:'👾',sek:'noxara',L:[
  {t:'radio',s:'bahari',x:'Inilah sarang Nox, bulan gelap <b>Noxara</b>. Benteng induk mereka ada di depan. Ini pertempuran terakhir!'},
  {t:'musuh',g:[['pemburu',8,{dari:'depan'}],['pembom',2,{dari:'depan',t:8}]],tugas:'Tembus pertahanan luar',musik:'serangan'},
  {t:'radio',s:'arunika',x:'Benteng itu dilindungi perisai ungu dari <b>4 generator</b>. Hancurkan generatornya dulu!'},
  {t:'bos',p:[600,500,9000],tugas:'Kalahkan Benteng Induk Nox'},
  {t:'radio',s:'bahari',x:'Benteng Induk Nox runtuh! Armada Nox kehilangan pemimpinnya.'},
  {t:'tiba',T:7,teks:'Bumi selamat'},
  {t:'radio',s:'lintang',x:'Sisa pesawat Nox mungkin masih datang ke Bulan dan Laut Pilar Mas. Tetap jaga Bumi, ya!'},{t:'tunggu',T:3}]}];

/* ---------- penempatan musuh ---------- */
function ebSebar(o,i,n){const f=ebMaju(new THREE.Vector3()),D=o.jauh?3200:2300;if(o.dari==='titik'){const a=i/n*6.283;return[o.p[0]+Math.cos(a)*o.sebar*(.4+Math.random()*.6),o.p[1]+serak(o.sebar*.3),o.p[2]+Math.sin(a)*o.sebar*(.4+Math.random()*.6)]}
 let v;if(o.dari==='sekitar')v=new THREE.Vector3(serak(1),serak(.5),serak(1)).normalize().multiplyScalar(1700+Math.random()*700).add(EB.p);else if(o.dari==='belakang')v=EB.p.clone().addScaledVector(f,-D);else v=EB.p.clone().addScaledVector(f,D+Math.random()*500).add(new THREE.Vector3(serak(900),serak(400),serak(900)));return v.toArray()}
function ebMunculkan(g){for(const[j,n,o_={}]of g){const o=Object.assign({},o_,{grup:EB.li});const k=()=>{for(let i=0;i<n;i++)ebMusuh(j,ebSebar(o,i,n),o)};if(o.t)EB.antre.push([EB.stT+o.t,k]);else k()}}
const ebSisa=()=>EB.M.filter(e=>!e.mati&&e.j!=='torpedo'&&e.o.grup===EB.li).length;

/* ---------- langkah ---------- */
const EBL={
 radio:{mulai(s){ebPesan(s.s,s.x,s.w,s.sela);return true}},
 tunggu:{mulai(s){},tick(s){return EB.stT>=s.T}},
 terbang:{mulai(s){EB.titik=new THREE.Vector3(...s.ke);EB.titikN=s.nama;EB.tugas=s.tugas;EB.tugasN=null;EB.musik='antariksa';EB.bd=(s.badai||[]).map(t=>({t,w:0}))},
  tick(s,dt){for(const b of EB.bd){if(!b.w&&EB.stT>b.t-5){b.w=1;ebPesan('ai','☀️ Badai matahari dalam 5 detik! Siapkan <b>PERISAI</b>!',3,1);bunyi('alarm',{v:.5})}if(b.w===1&&EB.stT>b.t){b.w=2;ebBadai()}}
   const bd=EB.bd.find(b=>b.w===1);EB.tugasN=bd?()=>'☀️ '+Math.max(0,Math.ceil(bd.t-EB.stT)):null;return EB.p.distanceTo(EB.titik)<s.r&&EB.bd.every(b=>b.w===2)},
  akhir(){EB.titik=null;EB.tugasN=null}},
 musuh:{mulai(s){EB.tugas=s.tugas;EB.musik=s.musik||'tempur';EB.antre=[];EB.lambung=Math.min(EB.lmax,EB.lambung+EB.lmax*(s.hp??.15));ebMunculkan(s.g);const n0=ebSisa()+EB.antre.length;EB.tugasN=()=>{const n=ebSisa();return n?n+' tersisa':''}},
  tick(s){EB.antre=EB.antre.filter(([t,f])=>{if(EB.stT>=t){f();return false}return true});return !EB.antre.length&&!ebSisa()&&EB.stT>1.5}},
 hancur:{mulai(s){EB.tugas=s.tugas;EB.musik='tempur';EB.antre=[];let p=s.p,atas=null;if(p==='bulan'){const P=EB.sek.P[0],c=P.position,d=new THREE.Vector3(0,500,4600).sub(c).normalize();atas=d;p=c.clone().addScaledVector(d,P.userData.o.r-30).toArray()}
   const e=ebMusuh(s.j,p,{grup:EB.li,hp:s.hp||1,bosBar:1});if(s.nama)e.J=Object.assign({},e.J,{n:s.nama});if(atas)e.q.setFromUnitVectors(new THREE.Vector3(0,1,0),atas);EB.sasar=e;ebMunculkan((s.kawal||[]).map(([j,n])=>[j,n,{dari:'titik',p,sebar:900}]));EB.titik=null;EB.tugasN=()=>Math.round(Math.max(0,e.hp/e.hm*100))+'%'},
  tick(s){return EB.sasar.mati&&EB.stT>1},akhir(){EB.sasar=null;EB.tugasN=null}},
 kumpul:{mulai(s){EB.tugas=s.tugas;EB.musik='antariksa';EB.antre=[];EB.kn=0;ebKristal(s.L,true);EB.tugasN=()=>EB.kn+'/'+s.L.length},
  tick(s){for(const k of EB.K){if(k.ambil===false)continue;const l=ebLokal(k.p,_eb3);if(ebDalam(l,70)){k.ambil=false;EBS.remove(k.g);EB.kn++;ebFx(k.p.x,k.p.y,k.p.z,{t:.6,s:60,s1:260,c:0xffffff,c1:0x5fe0ff,a:1.2,k:1});for(let i=0;i<14;i++)ebFx(k.p.x,k.p.y,k.p.z,{v:[serak(160),serak(160),serak(160)],t:.8,s:16,s1:4,c:0xbffcff,c1:0x3fb0ff,a:1,k:2});bunyi('isi',{v:.7});bunyi('koin',{v:.5});ebPesan('ai',`💎 Kristal energi ${EB.kn} dari ${s.L.length} terkumpul.`,2);
     const w=s.serbu&&s.serbu[EB.kn];if(w){ebMunculkan(w);ebPesan('bahari','Nox mengejar kita! Lawan sambil terus mengumpulkan kristal!',3,1);EB.musik='tempur'}}}
   EB.K.forEach(k=>{if(k.ambil!==false){k.g.rotation.y+=.02;k.g.children[1].material.rotation+=.01}});if(!ebSisa()&&EB.musik==='tempur')EB.musik='antariksa';return EB.kn>=s.L.length},akhir(){ebKristal([])}},
 gerbang:{mulai(s){EB.tugas=s.tugas;EB.musik='antariksa';EB.gi=0;ebGerbang(s.L);EB.tugasN=()=>EB.gi+'/'+s.L.length;ebGerbangM().uniforms.t.value=0},
  tick(s,dt){ebGerbangM().uniforms.t.value+=dt;const k=EB.K[EB.gi];if(!k)return true;EB.K.forEach((q,i)=>q.g.visible=i>=EB.gi&&i<EB.gi+3);if(EB.p.distanceTo(k.p)<240){EB.gi++;bunyi('benar',{v:.6});ebFx(k.p.x,k.p.y,k.p.z,{t:.7,s:200,s1:520,c:0xffffff,c1:0x5fe0ff,a:.9,k:1});if(EB.gi>=s.L.length)return true}return false},akhir(){EB.K.forEach(k=>EBS.remove(k.g));EB.K=[]}},
 jaga:{mulai(s){EB.tugas=s.tugas;EB.musik='serangan';EB.antre=s.g.map(([t,j,n])=>[t,()=>ebMunculkan([[j,n,{dari:'titik',p:[s.ke[0]+serak(400),s.ke[1]+600,s.ke[2]+2200],sebar:600,sasar:1}]])]);ebJagaBuat(s.ke,s.hp,s.nama);EB.tugasN=()=>'⏱️ '+Math.max(0,Math.ceil(s.T-EB.stT))+' dtk'},
  tick(s){EB.antre=EB.antre.filter(([t,f])=>{if(EB.stT>=t){f();return false}return true});if(EB.jaga&&!EB.jaga.mati)EB.jaga.g.rotation.y+=.003;if(EB.stT>=s.T){EB.M.filter(e=>e.o.grup===EB.li).forEach(e=>{e.o.sasar=0;e.o.grup=-1;ebMati(e)});return true}return false},
  akhir(){if(EB.jaga){EBS.remove(EB.jaga.g);EB.jaga=null}ebPesan('lintang','Wahana selesai bekerja dan pulang dengan aman. Terima kasih, Nusantara!',3)}},
 bos:{mulai(s){EB.tugas=s.tugas;EB.musik='boss';EB.antre=[];EB.lambung=Math.min(EB.lmax,EB.lambung+EB.lmax*.4);const B=ebMusuh('benteng',s.p,{grup:EB.li,arah:Math.PI,jauh:1});const G=B.o.gen=[[300,40,0],[-300,40,0],[0,40,300],[0,40,-300]].map(l=>ebMusuh('generator',[0,0,0],{grup:EB.li,ikut:1,induk:B,lok:new THREE.Vector3(...l)}));EB.sasar=B;EB.bosF=0;EB.tugasN=()=>G.some(g=>!g.mati)?G.filter(g=>!g.mati).length+' generator':Math.round(B.hp/B.hm*100)+'%'},
  tick(s){const B=EB.sasar;if(!B)return true;if(!EB.bosF&&B.o.gen.every(g=>g.mati)){EB.bosF=1;ebPesan('arunika','Perisai benteng runtuh! Tembak intinya!',3,1);bunyi('perisai',{v:.8})}if(EB.bosF===1&&B.hp<B.hm*.35){EB.bosF=2;EB.inti=1;ebPesan('bahari','Sekarang! Arahkan haluan ke benteng dan tembakkan <b>MERIAM INTI BUMI</b>!',4,1)}return B.mati&&EB.stT>1},akhir(){EB.sasar=null;EB.tugasN=null;EB.M.slice().forEach(e=>ebMati(e))}},
 lompat:{mulai(s){EB.diam=true;EB.musik='luncur';EB.tugas='Lompat bintang…';EB.tugasN=null;EB.lw=0;bunyi('nyala',{v:.8});const T=s.T;
   EB.sinema=dt=>{const k=Math.min(1,EB.stT/1.4),u=EB.stT/T;EB.v=85+k*(EB.lw?260:700);EBWR.visible=true;EBWR.position.copy(EB.p).addScaledVector(ebMaju(_eb1),1500);EBWR.quaternion.copy(EB.q);EBWR.material.uniforms.t.value=EB.t;EBWR.material.uniforms.o.value=Math.min(1,EB.stT*.8)*Math.min(1,(T-EB.stT)*1.5);EBST.visible=EB.stT<.8;
    const o=_eb2.set(Math.sin(EB.t*.6)*60,110+Math.sin(EB.t*.9)*15,-460+k*90).applyQuaternion(EB.q).add(EB.p);EBK.position.lerp(o,1-Math.exp(-dt*5));EBK.up.set(0,1,0).applyQuaternion(EB.q);EBK.lookAt(_eb3.set(0,20,300).applyQuaternion(EB.q).add(EB.p));const f=62+k*30*Math.min(1,(T-EB.stT));if(Math.abs(EBK.fov-f)>.05){EBK.fov=f;EBK.updateProjectionMatrix()}EB.mesin=2;EB.laju=1;
    if(!EB.lw&&u>.55){EB.lw=1;gelapkan(()=>{ebSektor(EBSK[s.sek]);EB.p.set(0,0,0);EB.Y=EB.P=0;EB.q.identity();EB.kmS=0;EBA.L.length=0},300)}}},
  tick(s){return EB.stT>=s.T},akhir(){EB.diam=false;EB.sinema=null;EBWR.visible=false;EBST.visible=true;EB.v=85;EB.laju=0;EB.kmS=0;bunyi('lenyap',{v:.6})}},
 tiba:{mulai(s){EB.diam=true;EB.lambat=.3;EB.tugas=s.teks;EB.tugasN=null;EB.musik='antariksa';const a0=EB.Y+2.4;
   EB.sinema=dt=>{const u=EB.stT/s.T,a=a0+u*1.6,o=_eb2.set(Math.sin(a)*700,180+u*140,Math.cos(a)*700).add(EB.p);if(EB.stT<.05)EBK.position.copy(o);else EBK.position.lerp(o,1-Math.exp(-dt*3));EBK.up.set(0,1,0);EBK.lookAt(_eb3.copy(EB.p).add(_eb4.set(0,30,0)));if(EBK.fov!==55){EBK.fov=55;EBK.updateProjectionMatrix()}}},
  tick(s){return EB.stT>=s.T},akhir(){EB.diam=false;EB.sinema=null;EB.lambat=1;EB.kmS=0}}};

function ebLanjut(){for(;;){EB.li++;const s=EB.L[EB.li];if(!s){ebBabSelesai();return}EB.st=s;EB.stT=0;if(s.t!=='radio'&&s.t!=='tunggu'){EB.cpi=EB.li;EB.cpP=EB.p.clone();EB.cpY=EB.Y;EB.cpPi=EB.P}if(EBL[s.t].mulai(s)===true)continue;return}}
function ebLangkahTick(dt){const s=EB.st;if(!s||EB.kalah||EB.selesai)return;EB.stT+=dt;const H=EBL[s.t];if(H.tick&&H.tick(s,dt)){H.akhir&&H.akhir(s);ebLanjut()}}
function ebBadai(){if(EB.perisai>0){ebPesan('ai','🛡️ Perisai menahan badai matahari!',2.5,1);bunyi('perisai',{v:.8});for(let i=0;i<6;i++)ebPerisaiKena(_eb1.set(serak(90),40,serak(160)))}else{ebPesan('ai','☀️ Badai matahari mengenai lambung! Lain kali nyalakan PERISAI.',3,1);ebKena(170,EB.p.clone().add(_eb1.set(0,30,0)));bunyi('petir',{v:.6})}
 const S=EB.sek;if(S)for(let i=0;i<(ebHalus?80:30);i++){const v=EB.p.clone().addScaledVector(S.L,900+Math.random()*400).add(_eb1.set(serak(700),serak(500),serak(700)));const d=S.L.clone().multiplyScalar(-1800);ebFx(v.x,v.y,v.z,{v:[d.x,d.y,d.z],t:1.2,s:30,s1:10,c:0xffd27a,c1:0xff6a20,a:.9,k:2,d:0})}}

/* ---------- mulai, menang, kalah, keluar ---------- */
const ebSimpanan=()=>RS.eb||(RS.eb={b:0,s:[]});
function ebBersih(){EB.M.slice().forEach(e=>ebMusuhBuang(e));EB.M=[];EB.R=[];EBPL.L.length=0;EB.beam.forEach(B=>EBS.remove(B.g));EB.beam=[];EB.K.forEach(k=>EBS.remove(k.g));EB.K=[];if(EB.jaga){EBS.remove(EB.jaga.g);EB.jaga=null}EBFX.g.L.length=0;EBFX.s.L.length=0;EBPC.L.length=0;ebIntiGambar(null);EBWR.visible=false;EBST.visible=true;
 ebWiraParkir();EBPT.on=0;EBPT.g.visible=false;EBWR.material.uniforms.c.value.setHex(0x7fc8ff);Object.assign(EB,{pulangP:0,titikPortal:0,sinema:null,diam:false,kalah:false,selesai:false,titik:null,antre:[],intiT:0,perisai:0,lambat:1,kunci:null,sasar:null,lampu:[],tugasN:null});EBRQ.length=0;$('ebRd').classList.remove('on')}
function ebSiapkan(i,l){const B=EBBAB[i],R_=ebSimpanan(),n=Math.min(R_.b,8);let sk=B.sek;if(l&&l.i===i){if(B.L[l.li]&&B.L[l.li].t==='lompat'){l=Object.assign({},l,{li:l.li+1,p:[0,0,0],Y:0,P:0})}B.L.slice(0,l.li).forEach(s=>{if(s.t==='lompat')sk=s.sek})}else l=null;ebBersih();EB.bab=i;EB.L=B.L;EB.li=-1;EB.lmax=Math.round(1000*(1+.08*n));EB.lambung=EB.lmax;EB.kuat=1+.05*n;EB.inti=.3;EB.energi=1;EB.skor=0;EB.jatuh=0;EB.p.set(0,0,0);EB.Y=0;EB.P=B.P||0;EB.v=85;EB.laju=0;EB.yr=EB.pr=EB.roll=0;EB.q.setFromEuler(_ebE.set(EB.P,0,0,'YXZ'));EB.qv.copy(EB.q);EB.kmS=0;EB.ky=EB.kp=0;EB.aman=3;EB.hint=14;EB.rcd=EB.pcd=0;
 ebSektor(EBSK[sk]);if(l){EB.p.fromArray(l.p);EB.Y=l.Y;EB.P=l.P;EB.q.setFromEuler(_ebE.set(EB.P,EB.Y,0,'YXZ'));EB.qv.copy(EB.q);EB.li=l.li-1}$('ebBab').textContent=B.ik+' Bab '+(i+1)+' · '+B.n;EB.on=true;document.body.classList.add('ebm');ebNol();ebLanjut();if(l)ebPesan('ai','⏩ Melanjutkan dari titik aman terakhir.',2.5);else if(!EB.diam)ebPesan('ai',`Sistem siap: <b>8 meriam plasma</b>, <b>10 meriam cepat</b>, <b>8 rudal</b>, <b>perisai ion</b>, dan <b>Meriam Inti Bumi</b>.`,4)}
function ebMulai(i,lanjut){if(!KI.siap||!KI.G){toast('Kapal Nusantara belum siap','Dekati kapalnya dulu');return}if(B||DRIVE||FLY){toast('Selesaikan dulu yang sedang berjalan','');return}if(KI.km)kiLepasKemudi();if(KI.gun>=0)kiTurun();if(typeof lepasTombol==='function')lepasTombol();SFX.magic();
 gelapkan(()=>{try{ebSiapkan(i,lanjut?ebSimpanan().l:null)}catch(e){console.error(e);EB.on=false;document.body.classList.remove('ebm');toast('Ekspedisi gagal dimuat','Coba lagi sebentar lagi')}},500)}
function ebKeluar(x){ebSimpanLanjut();gelapkan(()=>{ebBersih();EB.on=false;document.body.classList.remove('ebm');pl.visible=true;if(KI.siap&&KI.G)kiMuat(...KIB.muncul,Math.PI/2);toast(x||'Kembali ke geladak Nusantara 🛳️','Ekspedisi bisa dilanjutkan lewat Laksamana Bahari')},500)}
function ebUlang(){ebBersih();EB.lambung=EB.lmax;EB.p.copy(EB.cpP||EB.p);EB.Y=EB.cpY||0;EB.P=EB.cpPi||0;EB.q.setFromEuler(_ebE.set(EB.P,EB.Y,0,'YXZ'));EB.v=85;EB.kmS=0;EB.aman=3;EB.inti=Math.max(EB.inti,.3);const s=EB.L[EB.cpi];if(s&&s.t==='lompat')EB.cpi++;EB.li=(EB.cpi??0)-1;ebLanjut()}
function ebKalah(){EB.kalah=true;EB.diam=true;let n=0;const t=setInterval(()=>{if(!EB.on||++n>9){clearInterval(t);return}const v=ebDunia(serak(60),10+Math.random()*30,serak(140),new THREE.Vector3());ebLedak(v.x,v.y,v.z,18+Math.random()*14)},200);bunyi('kalah',{v:.6});
 setTimeout(()=>{if(!EB.on)return;say('💥 Nusantara rusak berat','Lambung kapal terlalu banyak terkena tembakan. Tim teknik Sersan Damar memperbaiki kapal, dan kita bisa mencoba lagi dari titik aman terakhir.<br><small>Tip: nyalakan PERISAI saat musuh menembak dengan sinar berat, dan pakai RUDAL untuk pesawat yang cepat.</small>',[{t:'🔁 Coba lagi',f:ebUlang,p:1},{t:'🏠 Pulang ke geladak',f:()=>ebKeluar()}])},2200)}
function ebGagal(x){EB.kalah=true;EB.diam=true;setTimeout(()=>{if(!EB.on)return;say('⚠️ Misi gagal',x+'<br>Kita bisa mencoba lagi dari titik aman terakhir.',[{t:'🔁 Coba lagi',f:ebUlang,p:1},{t:'🏠 Pulang ke geladak',f:()=>ebKeluar()}])},1500)}
function ebBabSelesai(){EB.selesai=true;EB.diam=true;const i=EB.bab,R_=ebSimpanan(),h=EB.lambung/EB.lmax,b=h>=.7?3:h>=.4?2:1,baru=R_.b<=i,k=baru?120+60*i:25,x=baru?200+100*i:50;R_.s[i]=Math.max(R_.s[i]||0,b);if(R_.l&&R_.l.i===i)delete R_.l;if(baru)R_.b=i+1;
 addKoin(k,true);gainXP(x,true);rsave(true);hudR();SFX.win();const akhir=i===EBBAB.length-1,lanjut=EBBAB[i+1];if(akhir&&baru)R_.gelar=1;
 const isi=`${'⭐'.repeat(b)}${'☆'.repeat(3-b)}<br>Lambung tersisa <b>${Math.round(h*100)}%</b>. Pesawat Nox yang jatuh: <b>${EB.jatuh}</b>. Skor: <b>${EB.skor}</b>.<br>Hadiah: <b>🪙 ${k}</b> dan <b>${x} XP</b>.${baru&&!akhir?'<br><small>🛠️ Tim teknik memasang pelat baru: lambung +8% dan meriam +5%.</small>':''}${akhir&&baru?'<br><br>🎖️ Gelar baru: <b>Laksamana Bintang</b>! Kamu sudah membawa Nusantara ke bintang lain dan mengalahkan Benteng Induk Nox.':''}`;
 say(`🏁 Bab ${i+1} selesai: ${EBBAB[i].n}`,isi,lanjut?[{t:`▶️ Lanjut: ${lanjut.ik} ${lanjut.n}`,f:()=>gelapkan(()=>ebSiapkan(i+1),500),p:1},{t:'🏠 Pulang ke geladak',f:()=>ebKeluar()}]:[{t:'🏠 Pulang ke Nusantara',f:()=>ebKeluar(),p:1}])}
function ebMenu(){if(!EB.on)return;say('🚀 Ekspedisi Bintang',`${$('ebBab').textContent}<br>Tugas: <b>${EB.tugas||'-'}</b>`,[{t:'▶️ Lanjutkan',p:1},{t:'🌀 Buka portal pulang',f:ebPortal},{t:'🔁 Ulangi dari titik aman',f:ebUlang},{t:'🗺️ Pilih bab',f:()=>ebPilihBab(1)},{t:'🏠 Pulang ke geladak',f:()=>ebKeluar()}])}
function ebPilihBab(lain){const R_=ebSimpanan(),n=Math.min(R_.b,EBBAB.length-1),daftar=EBBAB.map((b,i)=>`${i<R_.b?'✅':i===R_.b?'▶️':'🔒'} Bab ${i+1}: ${b.ik} ${b.n}${R_.s[i]?' '+'⭐'.repeat(R_.s[i]):''}`).join('<br>');
 if(lain){say('🗺️ Pilih bab',daftar,[...EBBAB.slice(0,n+1).map((b,i)=>({t:`${b.ik} Bab ${i+1}: ${b.n}`,f:()=>EB.on?gelapkan(()=>ebSiapkan(i),500):ebMulai(i)})),{t:'Kembali',f:EB.on?null:()=>ebPilihBab()}]);return}
 const semua=R_.b>=EBBAB.length,j=semua?0:R_.b,L_=R_.l&&EBBAB[R_.l.i]?R_.l:null;
 say('🚀 Ekspedisi Bintang · Laksamana Bahari',`${R_.b?'Nusantara siap melanjutkan perjalanan.':'Mesin Bintang sudah terpasang! Nusantara bisa terbang ke antariksa, menjelajahi planet-planet, lalu melompat ke bintang lain untuk mencari asal armada Nox.'}<br><small>Persenjataan: 8 meriam plasma, 10 meriam cepat, 8 rudal pemburu, perisai ion, dan Meriam Inti Bumi.</small><br><br>${daftar}`,
  [...(L_?[{t:`⏩ Lanjutkan Bab ${L_.i+1}: ${EBBAB[L_.i].n}`,f:()=>ebMulai(L_.i,1),p:1}]:[]),{t:semua?'🔁 Main lagi dari Bab 1':`▶️ Mulai Bab ${j+1}: ${EBBAB[j].n}`,f:()=>ebMulai(j),p:!L_},...(R_.b?[{t:'🗺️ Pilih bab lain',f:()=>ebPilihBab(1)}]:[]),{t:'Nanti dulu'}])}

/* ---------- detak, musik, dan pintu masuk ---------- */
function ebTick(dt){if(!EB.on){if(started&&playing&&RS.v262!==1&&KI.siap){RS.v262=1;rsave();if(RS.intro&&RS.lv>1)POPS.push(()=>say('🚀 BARU! Ekspedisi Bintang','Kapal induk <b>Nusantara</b> sekarang bisa terbang ke <b>antariksa</b>! Jelajahi Bulan, Mars, sabuk asteroid, Jupiter, dan Saturnus, lalu lompat ke bintang <b>Proxima Centauri</b> untuk melawan armada Nox.<br>Naik ke Nusantara, lalu temui <b>Laksamana Bahari</b> atau masuk ke <b>Pusat Kendali</b>.',[{t:'Siap berangkat! 🚀',p:1}]))}return}
 const jalan=playing&&!dlgOpen&&!PANEL,d=jalan?dt:0;
 if(jalan){ebKemudiTick(d);ebSenjataTick(d);ebMusuhTick(d);ebWiraTick(d);ebSinarTick(d);ebPelTick(d);ebLangkahTick(d);ebPortalTick(d);ebRadioTick(d);if(EB.hint>0)EB.hint-=d;
  if(!EB.M.length&&EB.lambung<EB.lmax&&!EB.kalah)EB.lambung=Math.min(EB.lmax,EB.lambung+EB.lmax*.012*d);
  // kapal rusak: asap dan api dari geladak
  const h=EB.lambung/EB.lmax;if(h<.5&&Math.random()<d*(1-h)*14){const v=ebDunia(serak(40),KIB.dk+2,serak(130),new THREE.Vector3());ebFx(v.x,v.y,v.z,{v:[serak(4),8,serak(4)],t:2.2,s:8,s1:24,c:0x2e2a30,c1:0x121114,a:.55,vr:.4},true);if(h<.3)ebFx(v.x,v.y,v.z,{t:.5,s:10,s1:4,c:0xffc060,c1:0xff4010,a:1})}}
 ebKameraTick(d);ebKunciTick(d);ebPanggungTick(d);ebLayarTick(dt);pl.visible=false;vy=0}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);ebTick(dt)}}
{const f=rpgBusyF;rpgBusyF=function(){return f()||EB.on}}
{const f=pilihMusik;pilihMusik=p=>EB.on?(EB.musik||'antariksa'):f(p)}
{const f=psCatat;psCatat=function(){if(EB.on)return;f()}}
// pintu masuk: Laksamana Bahari dan Pusat Kendali
{const f=say;say=function(w,x,o){if(w==='Laksamana Bahari · Nusantara'&&Array.isArray(o)&&o.some(q=>q.t==='🧭 Ambil kemudi'))o=[o[0],{t:'🚀 Ekspedisi Bintang',f:()=>ebPilihBab()},...o.slice(1)];return f(w,x,o)}}
{const b=document.createElement('button');b.type='button';b.id='kiNe';b.innerHTML='<b>🚀</b><span>ANTARIKSA</span>';const a=$('kiN');if(a){a.appendChild(b);b.addEventListener('click',v=>{v.stopPropagation();b.blur();ebPilihBab()})}
 const s=document.createElement('style');s.textContent='#kiNe{position:fixed;right:max(22px,env(safe-area-inset-right));bottom:168px;width:76px;height:58px;border:0;border-radius:14px;background:linear-gradient(160deg,#3a1d7a,#12306a);box-shadow:inset 0 0 0 1.5px rgba(180,150,255,.6),0 0 12px rgba(140,110,255,.35);color:#fff;cursor:pointer;font:900 10px Nunito,sans-serif}#kiNe b{display:block;font-size:20px;line-height:1.1}#kiNe:active{background:#5a2db0}';document.head.appendChild(s)}
Object.assign(window,{__eb:{simpanan:ebSimpanan,ebTick,ebLanjut,EBL,EBA,EBPL,EBFX,EB,EBS,EBK,EBBAB,EBSK,ebMulai,ebSiapkan,ebKeluar,ebPilihBab,ebMusuh,ebSektor,ebLedak,ebUlang}});
