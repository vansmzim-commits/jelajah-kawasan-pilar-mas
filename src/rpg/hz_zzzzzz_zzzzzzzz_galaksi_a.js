/* =====================================================================
   JELAJAH GALAKSI. Bagian A: data dan model. Antariksa bebas dengan tujuh sistem bintang dan Stasiun Utopia.
     GXS       sistem bintang: langit (W, dipakai ebSektor lewat EBSK['gx_'+id]), letak di peta galaksi, isi sistem
     GXR       ras yang bisa berdamai. Ras bergabung ke Utopia setelah misi utamanya selesai, lalu kapal induknya sandar di sana.
     GXT       tantangan tiap sistem: daftar langkah EBL milik Ekspedisi Bintang (radio, musuh, hancur, kumpul, gerbang, terbang)
               ditambah gxjaga. Langkah dijalankan oleh pelari sendiri di bagian B.
     model     Stasiun Utopia, kapal induk Lumora, Kroma, Sayapura, Nox Fajar, kapal bajak, suar tantangan
   Semua ras, kapal, stasiun, dan planet di luar tata surya adalah rancangan sendiri untuk cerita ini.
   File Ekspedisi Bintang (bintang_a/b/c) tidak diubah; bagian ini hanya menambah isi ke EB_RUPA, EBSK, EBSI, EBJ, dan EBL.
   ===================================================================== */

/* ---------- rupa planet baru (dipanggang sekali, sama seperti planet Ekspedisi) ---------- */
Object.assign(EB_RUPA,{
 swarga:`vec3 d=arah();float la=asin(d.y);float w=la+.05*fb(d*vec3(2.,8.,2.)+3.)+.02*fb(d*vec3(9.,30.,9.));float b=sin(w*16.)*.5+.5;
 vec3 k=mix(vec3(.96,.80,.62),vec3(.92,.62,.66),smoothstep(.25,.85,b));k=mix(k,vec3(.70,.78,.98),smoothstep(.75,1.,sin(w*37.+1.)*.5+.5)*.45);k=mix(k,vec3(1.,.95,.85),smoothstep(.62,.8,fb(d*5.+2.))*.35);gl_FragColor=vec4(k,0.);`,
 lumora:`vec3 d=arah();float n=fb(d*2.4+31.),n2=fb(d*9.+5.),da=smoothstep(.6,.63,n+n2*.06);
 vec3 laut=mix(vec3(.01,.10,.16),vec3(.05,.42,.48),smoothstep(.35,.6,n));laut=mix(laut,vec3(.25,.85,.80),smoothstep(.56,.6,n)*.7);
 vec3 dr=mix(vec3(.82,.86,.70),vec3(.30,.62,.42),smoothstep(.4,.7,n2));vec3 k=mix(laut,dr,da);float aw=smoothstep(.55,.82,fb(d*3.2+vec3(2.,7.,1.))*.8+fb(d*12.)*.3)*.7;gl_FragColor=vec4(k,aw);`,
 kromaris:`vec3 d=arah();vec2 c=kawah(d*4.),e=kawah(d*11.+4.);float n=fb(d*2.+17.),m=fb(d*6.+3.);
 vec3 a=mix(vec3(.50,.10,.20),vec3(.90,.52,.16),smoothstep(.2,.8,c.y));a=mix(a,vec3(.46,.24,.70),smoothstep(.72,.8,c.y));vec3 k=a*(.45+.75*pow(1.-c.x*.8,1.5))*(.8+.35*e.y);
 k=mix(k,vec3(.10,.06,.09),smoothstep(.52,.66,n)*.75);k+=vec3(1.,.9,.75)*pow(h3(floor(d*420.)),60.)*.9;k=mix(k,k*vec3(1.15,.95,1.2),m*.3);gl_FragColor=vec4(k,0.);`,
 sayapura:`vec3 d=arah();float la=asin(d.y),lo=atan(d.z,d.x);float w=la+.09*fb(d*vec3(2.,7.,2.)+9.)+.04*fb(d*vec3(7.,24.,7.));float b=sin(w*11.)*.5+.5;
 vec3 k=mix(vec3(.55,.78,.95),vec3(.95,.93,.86),smoothstep(.3,.8,b));k=mix(k,vec3(.36,.55,.85),smoothstep(.8,1.,sin(w*29.)*.5+.5)*.4);
 vec3 q=vec3(cos(la)*cos(lo-.8),la*2.,cos(la)*sin(lo-.8));float pu=smoothstep(.5,.1,length(vec2(lo-.8,la+.35)*vec2(1.,2.2)));k=mix(k,vec3(1.,.96,.9),pu*(.5+.5*sin(length(vec2(lo-.8,(la+.35)*2.2))*40.-fb(q*4.)*6.)));
 gl_FragColor=vec4(k,smoothstep(.62,.85,fb(d*4.+1.))*.5);`,
 kirana:`vec3 d=arah();float n=fb(d*2.6+8.);vec3 k=mix(vec3(.70,.80,.92),vec3(.94,.97,1.),smoothstep(.4,.65,n));
 float l=abs(fb3(d*3.+5.)-.5),l2=abs(fb3(d*8.+2.)-.5);k=mix(k,vec3(.35,.55,.78),smoothstep(.025,.0,l)*.8+smoothstep(.012,.0,l2)*.5);vec2 c=kawah(d*9.);k*=mix(1.,.82,smoothstep(.9,.5,c.x));gl_FragColor=vec4(k,0.);`});

/* ---------- ras yang berdamai ---------- */
const GXR={
 bumi:{n:'Manusia Bumi',ik:'🌏',kapal:'Kapal Induk Nusantara',des:'Awak Nusantara dari Bumi, tamu baru di Utopia.'},
 lumora:{n:'Lumora',ik:'🪼',kapal:'Medusa Cahaya',sis:'lumora',tt:'lumora_utama',pem:'Ratu Lumi',des:'makhluk cahaya dari lautan planet Lumora. Mereka berbicara dengan warna.'},
 kroma:{n:'Kroma',ik:'💎',kapal:'Bahtera Permata',sis:'kromaris',tt:'kroma_utama',pem:'Tetua Garnet',des:'makhluk kristal yang hidup ratusan tahun dan pandai menambang asteroid.'},
 sayap:{n:'Sayapura',ik:'🪶',kapal:'Rajawali Angin',sis:'sayapura',tt:'sayap_utama',pem:'Kapten Bayu',des:'bangsa bersayap dari kota-kota awan di atas planet gas Sayapura.'},
 fajar:{n:'Nox Fajar',ik:'🌅',kapal:'Fajar Ungu',sis:'noxara',tt:'fajar_utama',pem:'Vela',des:'Nox yang sudah bebas dari kendali Benteng Induk dan memilih hidup damai.'}};
Object.assign(EBSI,{utari:['🏛️','UTARI · pemandu Utopia'],lumora:['🪼','Ratu Lumi · Lumora'],kroma:['💎','Tetua Garnet · Kroma'],sayap:['🪶','Kapten Bayu · Sayapura'],fajar:['🌅','Vela · Nox Fajar'],bajak:['☠️','Bajak Hampa']});

/* ---------- tujuh sistem bintang ---------- */
// p: letak planet (m) dari titik tiba (0,0,0); kapal tiba menghadap +z. id dan nm dipakai navigasi dan pindai.
const GXS={
 utopia:{n:'Nebula Nirwana',ik:'🏛️',aman:1,m:[150,96],des:'Rumah Stasiun Utopia. Tidak ada pertempuran di sini.',
  W:{L:[.45,.42,-.78],sc:0xffe4b0,ms:15000,n:[0x6a4220,0x1e3a78,0xffd08a],sd:21.4,debu:0xffe6b0,lh:0x8a80c0,lb:0x2a1a20,
   planet:[{j:'swarga',id:'swarga',nm:'Swarga',r:6400,p:[-15000,-5200,27000],atm:0xffd9a0,ak:.8,tebal:1.04,putarT:.0015,cincin:[1.35,2.2],fk:'Swarga adalah planet gas cerita kita, dengan cincin keemasan. Para penghuni Utopia menamainya Swarga karena pita awannya berwarna seperti fajar.'},
    {j:'kirana',id:'kirana_u',nm:'Kirana',r:650,p:[9200,2600,15500],ak:0,fk:'Kirana adalah bulan es kecil. Esnya dipakai Utopia sebagai sumber air minum dan udara untuk taman di dalam kubah.'}]},
  stasiun:[0,-500,7600]},
 surya:{n:'Tata Surya',ik:'☀️',m:[54,150],des:'Rumah Bumi. Sisa pesawat Nox dan sampah antariksa masih berkeliaran.',
  W:{L:[.52,.38,-.76],sc:0xfff1d6,n:[0x23407a,0x4a2a6a,0x8ab0ff],sd:1.3,
   planet:[{j:'bumi',id:'bumi',nm:'Bumi',r:4200,p:[-6500,-3000,16000],atm:0x5aa8ff,ak:1.3,aw:1,putarT:.003,tebal:1.05,fk:'Bumi adalah satu-satunya planet yang diketahui memiliki kehidupan. Atmosfernya sebagian besar berisi <b>nitrogen</b> dan <b>oksigen</b>.'},
    {j:'bulan',id:'bulan',nm:'Bulan',r:1000,p:[3200,2200,11500],ak:0,fk:'Bulan selalu menghadapkan sisi yang sama ke Bumi karena waktu berputarnya sama dengan waktu mengelilingi Bumi.'},
    {j:'mars',id:'mars',nm:'Mars',r:2600,p:[16500,-1500,31000],atm:0xe0905a,ak:.75,aw:1,tebal:1.04,fk:'Mars punya dua bulan kecil, <b>Phobos</b> dan <b>Deimos</b>. Satu hari di Mars sedikit lebih panjang dari sehari di Bumi, sekitar 24 jam 37 menit.'},
    {j:'jupiter',id:'jupiter',nm:'Jupiter',r:12000,p:[-36000,-6000,54000],atm:0xd8c090,ak:.6,tebal:1.03,putarT:.002,fk:'Jupiter berputar paling cepat di antara planet: satu harinya kurang dari <b>10 jam</b>.'},
    {j:'saturnus',id:'saturnus',nm:'Saturnus',r:8500,p:[32000,-4500,64000],atm:0xe8d8a8,ak:.5,tebal:1.03,cincin:[1.25,2.3],fk:'Cincin Saturnus sangat lebar tetapi sangat tipis. Di banyak bagian tebalnya hanya sekitar <b>sepuluh meter</b>.'}]}},
 lumora:{n:'Bintang Lazuardi',ik:'🪼',m:[244,44],des:'Rumah bangsa Lumora, planet lautan yang bercahaya.',
  W:{L:[-.5,.45,-.74],sc:0xcfe6ff,ms:22000,si:1.6,n:[0x0a3a5a,0x2a1a6a,0x7af0ff],sd:4.6,debu:0xa8f0ff,lh:0x5a9ac8,lb:0x10283a,
   planet:[{j:'lumora',id:'lumora',nm:'Lumora',r:5200,p:[4200,-3600,18000],atm:0x5ff0e0,ak:1.25,aw:1,tebal:1.06,putarT:.002,fk:'Lumora hampir seluruhnya lautan. Bangsa Lumora berbicara dengan mengubah warna cahaya tubuh mereka.'},
    {j:'kirana',id:'kirana_l',nm:'Bulan Es Tirta',r:900,p:[-7600,2200,12500],ak:.3,atm:0xcfe4ff,fk:'Tirta adalah bulan es Lumora. Retakan birunya terbentuk karena es yang terus mengembang dan menyusut.'}]}},
 kromaris:{n:'Bintang Kencana',ik:'💎',m:[252,150],des:'Planet kristal bangsa Kroma dan sabuk asteroid yang kaya permata.',
  W:{L:[.7,.3,-.62],sc:0xffd6a0,ms:18000,n:[0x5a2a10,0x3a1a4a,0xffb070],sd:6.9,debu:0xffd0a0,lh:0x9a7058,lb:0x2a1408,
   planet:[{j:'kromaris',id:'kromaris',nm:'Kromaris',r:4400,p:[-3500,-2800,21000],atm:0xffb070,ak:.7,tebal:1.04,fk:'Kromaris adalah planet kristal. Bangsa Kroma tumbuh perlahan seperti kristal, jadi seorang Tetua bisa berumur ratusan tahun.'}],
   batu:{bentuk:'awan',a:[0,0,2600],b:[2600,300,15500],w:3200,h:1500,n:360,r0:8,r1:85,s:33}}},
 sayapura:{n:'Bintang Bayu',ik:'🪶',m:[48,40],des:'Planet gas raksasa dengan kota-kota awan bangsa Sayapura.',
  W:{L:[-.6,.4,-.7],sc:0xffe0c0,ms:17000,n:[0x1a3a6a,0x5a3a2a,0xa0d0ff],sd:8.2,debu:0xd8ecff,lh:0x7aa0d0,
   planet:[{j:'sayapura',id:'sayapura',nm:'Sayapura',r:10500,p:[10000,-4500,38000],atm:0x9ad0ff,ak:1,aw:1,tebal:1.04,putarT:.0018,cincin:[1.3,2.25],fk:'Sayapura adalah planet gas cerita kita. Bangsa Sayapura membangun kota di atas awan yang mengapung, karena planet gas tidak punya tanah yang padat.'},
    {j:'bulan',id:'sayap_bulan',nm:'Bulan Anila',r:750,p:[-5500,1600,14500],ak:0,fk:'Anila adalah bulan berbatu tempat bangsa Sayapura menyimpan telur-telur mereka agar aman dari badai.'}]}},
 proxima:{n:'Proxima Centauri',ik:'🔴',m:[104,178],des:'Bintang terdekat dari Matahari. Sisa armada Nox masih bersembunyi di sini.',
  W:Object.assign({},EBSK.proxima,{planet:[{j:'proxima',id:'proxima',nm:'Proxima b',r:5200,p:[-1500,-3200,15500],atm:0x6fe0d0,ak:1.1,aw:1,tebal:1.05,putarT:.002,fk:'Proxima b mengelilingi bintangnya hanya dalam sekitar <b>11 hari</b>, karena jaraknya sangat dekat dengan bintang katai merah itu.'}]})},
 noxara:{n:'Noxara',ik:'🌅',m:[196,184],syarat:'eb',des:'Bekas sarang Nox. Sekarang rumah Nox Fajar yang ingin berdamai.',
  W:Object.assign({},EBSK.noxara,{planet:[{j:'noxara',id:'noxara',nm:'Noxara',r:3800,p:[-5200,-2600,16000],atm:0xb040ff,ak:.45,em:1.1,tebal:1.04,fk:'Retakan ungu Noxara dulu dipakai Benteng Induk sebagai sumber tenaga. Sekarang Nox Fajar memakainya untuk menyalakan kota mereka.'},{j:'proxima',id:'proxima_n',nm:'Proxima b',r:5000,p:[16000,2500,52000],atm:0x6fe0d0,ak:1.1,aw:1,tebal:1.05}]})}};
for(const id in GXS){GXS[id].W=Object.assign({},GXS[id].W,{gx:id});EBSK['gx_'+id]=GXS[id].W}

/* ---------- tantangan ---------- */
// b: letak suar, ras: ras yang bergabung setelah selesai, ulang: boleh diulang (hadiah lebih kecil), k/x: koin dan XP
const GXT={
 utopia:[
  {id:'utopia_latih',n:'Latihan Penjaga Utopia',ik:'🎯',b:[2600,600,3200],ulang:1,k:60,x:80,des:'UTARI menyiapkan sasaran latihan. Cocok untuk mencoba meriam, rudal, dan perisai tanpa bahaya.',L:[
   {t:'radio',s:'utari',x:'Selamat datang di lapangan latihan. Sasaran ini <b>tidak menembak balik</b>. Tahan TEMBAK dan coba RUDAL.'},
   {t:'musuh',g:[['puing',10,{dari:'titik',p:[3200,700,5200],sebar:900}]],tugas:'Hancurkan sasaran latihan',hp:0},
   {t:'radio',s:'utari',x:'Bagus sekali! Penjaga Utopia butuh pilot sepertimu.'}]}],
 surya:[
  {id:'surya_orbit',n:'Bersihkan Orbit Bumi',ik:'🛰️',b:[-2400,600,9500],ulang:1,k:120,x:150,des:'Sampah antariksa dan satelit rusak mengganggu jalur kapal di sekitar Bumi.',L:[
   {t:'radio',s:'lintang',x:'Satelit-satelit rusak ini bisa menabrak satelit yang masih bekerja. Ayo bersihkan!'},
   {t:'musuh',g:[['puing',9,{dari:'titik',p:[-2000,900,10500],sebar:1100}]],tugas:'Bersihkan satelit rusak',hp:0},
   {t:'radio',s:'bahari',x:'Bajak Hampa melihat kita sibuk! Mereka datang!'},
   {t:'musuh',g:[['bajak',5,{dari:'depan'}]],tugas:'Usir Bajak Hampa'},
   {t:'radio',s:'lintang',x:'Orbit Bumi bersih lagi. Terima kasih!'}]},
  {id:'surya_mars',n:'Sisa Nox di Mars',ik:'🔴',b:[12500,-200,24500],k:220,x:260,des:'Pesawat Nox yang tidak mau berdamai bersembunyi di dekat Mars.',L:[
   {t:'radio',s:'arunika',x:'Pemindai menemukan sisa armada Nox di balik Mars. Mereka belum mau berdamai.'},
   {t:'musuh',g:[['pemburu',6,{dari:'depan'}],['pembom',1,{dari:'depan',t:6}]],tugas:'Kalahkan sisa armada Nox',musik:'tempur'},
   {t:'radio',s:'bahari',x:'Mars aman. Kalau mereka mau berdamai, pintu Utopia selalu terbuka.'}]},
  {id:'surya_cincin',n:'Balap Cincin Saturnus',ik:'💫',b:[21500,-1500,47000],ulang:1,k:160,x:200,des:'Ikuti gerbang cahaya di sekitar cincin Saturnus secepat mungkin.',L:[
   {t:'radio',s:'utari',x:'Lomba gerbang cahaya dimulai! Lewati semua gerbang. Pakai <b>LAJU</b> di jalan yang lurus.'},
   {t:'gerbang',L:[[22300,-1500,48800],[23400,-1300,51000],[24800,-1700,53200],[26700,-1400,55200],[28700,-1800,56700],[31000,-1500,57600],[33300,-1900,57700]],tugas:'Lewati gerbang cahaya'},
   {t:'radio',s:'lintang',x:'Lihat cincinnya dari dekat! Bongkahan es itu memantulkan cahaya Matahari.'}]}],
 lumora:[
  {id:'lumora_utama',n:'Cahaya yang Dicuri',ik:'🪼',ras:'lumora',b:[1500,300,8200],k:420,x:500,des:'Bajak Hampa menyerang Kota Mutiara, kota orbit bangsa Lumora. Bantu Ratu Lumi.',L:[
   {t:'radio',s:'lumora',x:'<em>(cahaya biru berkedip)</em> Pengelana dari Bumi! Bajak Hampa ingin mencuri <b>Mutiara Cahaya</b> yang menyalakan kota kami.'},
   {t:'terbang',ke:[1700,600,9800],r:600,nama:'Kota Mutiara',tugas:'Terbang ke Kota Mutiara'},
   {t:'radio',s:'bajak',x:'Ha! Serahkan mutiaranya, makhluk ubur-ubur!'},
   {t:'gxjaga',kota:1,ke:[1900,700,10600],hp:1000,nama:'Kota Mutiara',T:55,g:[[0,'bajak',4],[12,'bajak',3],[24,'perompak',1],[38,'bajak',5]],tugas:'Lindungi Kota Mutiara'},
   {t:'radio',s:'bahari',x:'Kapal Perompak masih bertahan! Habisi sisanya!'},
   {t:'musuh',g:[['perompak',1,{dari:'depan',jauh:1}],['bajak',3,{dari:'depan'}]],tugas:'Kalahkan Kapal Perompak',musik:'boss'},
   {t:'radio',s:'lumora',x:'<em>(cahaya emas berpendar)</em> Mutiara kami selamat. Bangsa Lumora akan bergabung dengan <b>Utopia</b>. Medusa Cahaya berangkat sekarang!'}]},
  {id:'lumora_es',n:'Kristal Es Tirta',ik:'❄️',b:[-4800,1500,9600],ulang:1,k:140,x:170,des:'Kumpulkan kristal energi di dekat Bulan Es Tirta untuk lampu-lampu Kota Mutiara.',L:[
   {t:'radio',s:'lumora',x:'Kristal es Tirta menyimpan cahaya. Kumpulkan lima ya!'},
   {t:'kumpul',L:[[-4600,1700,10300],[-5600,2400,10900],[-6300,1300,11600],[-5200,600,12200],[-4400,1900,13300]],tugas:'Kumpulkan kristal es',serbu:{3:[['bajak',4,{dari:'depan'}]]}},
   {t:'radio',s:'lumora',x:'Terima kasih! Kota Mutiara bercahaya lebih terang malam ini.'}]}],
 kromaris:[
  {id:'kroma_utama',n:'Gema Kristal',ik:'💎',ras:'kroma',b:[400,200,4000],k:450,x:520,des:'Bajak Hampa menguasai sabuk asteroid bangsa Kroma. Kumpulkan Kristal Gema dan hancurkan pangkalan bajak.',L:[
   {t:'radio',s:'kroma',x:'Hmmm… pelan-pelan, anak muda. Bajak Hampa mengambil <b>Kristal Gema</b> kami. Tanpanya kami tidak bisa saling mendengar.'},
   {t:'kumpul',L:[[700,250,5200],[1400,-200,7600],[900,350,9900],[1900,100,12100],[2300,-150,14000]],tugas:'Kumpulkan Kristal Gema',serbu:{2:[['bajak',5,{dari:'depan'}]],4:[['bajak',4,{dari:'depan'}],['perompak',1,{dari:'depan',jauh:1}]]}},
   {t:'radio',s:'arunika',x:'Sumber sinyal bajak ditemukan: sebuah asteroid berongga!'},
   {t:'hancur',j:'sarang',p:[3300,400,17400],nama:'Pangkalan Bajak Hampa',kawal:[['bajak',6]],tugas:'Hancurkan Pangkalan Bajak Hampa'},
   {t:'radio',s:'kroma',x:'Gema kami kembali… Kami, bangsa Kroma, akan bergabung dengan <b>Utopia</b>. Bahtera Permata akan berlayar ke sana.'}]},
  {id:'kroma_perompak',n:'Perompak Sabuk Kencana',ik:'☠️',b:[-1800,-300,9000],ulang:1,k:240,x:280,des:'Dua Kapal Perompak menghadang penambang Kroma.',L:[
   {t:'radio',s:'kroma',x:'Penambang kami dihadang dua Kapal Perompak. Tolong usir mereka.'},
   {t:'musuh',g:[['perompak',2,{dari:'depan',jauh:1}],['bajak',4,{dari:'depan',t:8}]],tugas:'Usir para perompak',musik:'serangan'},
   {t:'radio',s:'kroma',x:'Para penambang bisa bekerja lagi. Kamu kuat seperti kristal tertua.'}]}],
 sayapura:[
  {id:'sayap_utama',n:'Lomba Angin Bintang',ik:'🪶',ras:'sayap',b:[1200,400,7000],k:430,x:500,des:'Kapten Bayu menantangmu lomba gerbang angin. Bangsa Sayapura hanya berteman dengan pilot yang berani.',L:[
   {t:'radio',s:'sayap',x:'Kraaa! Jadi kamu pilot dari Bumi? Buktikan keberanianmu di <b>Lomba Angin Bintang</b>!'},
   {t:'gerbang',L:[[1500,400,8800],[2600,900,11000],[4200,400,13000],[5300,-300,15400],[5000,-900,18000],[6200,-600,20400],[7800,-200,22400],[9600,300,24000]],tugas:'Lewati gerbang angin'},
   {t:'radio',s:'bajak',x:'Lomba selesai? Bagus, sekarang kalian lelah!'},
   {t:'musuh',g:[['bajak',6,{dari:'sekitar'}],['perompak',1,{dari:'depan',jauh:1,t:6}]],tugas:'Kalahkan bajak pengganggu',musik:'serangan'},
   {t:'radio',s:'sayap',x:'Kamu terbang seperti rajawali dan bertarung seperti badai. Bangsa Sayapura bergabung dengan <b>Utopia</b>! Rajawali Angin, terbanglah!'}]},
  {id:'sayap_badai',n:'Menembus Badai Ion',ik:'⚡',b:[-3200,800,8200],ulang:1,k:170,x:210,des:'Antar obat ke Bulan Anila menembus badai ion. Nyalakan PERISAI tepat waktu.',L:[
   {t:'radio',s:'sayap',x:'Sarang telur di Bulan Anila butuh obat. Hati-hati, ada <b>badai ion</b>. Nyalakan PERISAI saat hitungan habis.'},
   {t:'terbang',ke:[-5000,1900,12600],r:550,nama:'Sarang Anila',tugas:'Antar obat ke Bulan Anila',badai:[7,17,27]},
   {t:'radio',s:'sayap',x:'Obatnya sampai. Telur-telur kami aman!'}]}],
 proxima:[
  {id:'prox_sisa',n:'Penjelajah Nox Terakhir',ik:'👾',b:[600,400,6500],k:320,x:380,des:'Sebuah Penjelajah Nox masih menolak berdamai dan mengganggu jalur ke Utopia.',L:[
   {t:'radio',s:'arunika',x:'Penjelajah Nox terdeteksi! Siapkan <b>Meriam Inti Bumi</b>.'},
   {t:'musuh',g:[['penjelajah',1,{dari:'depan',jauh:1}],['pemburu',5,{dari:'depan'}]],tugas:'Kalahkan Penjelajah Nox',musik:'boss'},
   {t:'radio',s:'bahari',x:'Jalur ke Utopia aman kembali.'}]},
  {id:'prox_badai',n:'Badai Katai Merah',ik:'☀️',b:[-2400,600,4200],ulang:1,k:180,x:220,des:'Bintang katai merah sering melontarkan badai. Terbang ke wahana pengamat dan tahan badainya.',L:[
   {t:'radio',s:'lintang',x:'Bintang katai merah seperti Proxima sering menyemburkan <b>ledakan cahaya</b> yang kuat. Siapkan PERISAI!'},
   {t:'terbang',ke:[-4200,1200,11800],r:550,nama:'Wahana Pengamat',tugas:'Terbang ke wahana pengamat',badai:[6,15,24]},
   {t:'radio',s:'lintang',x:'Datanya terkirim. Kita belajar banyak tentang badai bintang hari ini!'}]}],
 noxara:[
  {id:'fajar_utama',n:'Fajar Baru',ik:'🌅',ras:'fajar',b:[400,300,5200],k:500,x:600,des:'Vela, pemimpin Nox Fajar, ingin berdamai. Tapi Nox yang masih setia pada Benteng Induk menghalangi.',L:[
   {t:'radio',s:'fajar',x:'Manusia Bumi… kami bukan musuhmu lagi. Sejak Benteng Induk runtuh, kami bisa berpikir sendiri. Tolong kami.'},
   {t:'musuh',g:[['pemburu',7,{dari:'depan'}],['pembom',2,{dari:'depan',t:7}]],tugas:'Hadang Nox yang belum bebas',musik:'serangan'},
   {t:'radio',s:'fajar',x:'Mereka dikendalikan <b>Menara Bayangan</b>. Hancurkan menaranya dan mereka akan bebas seperti kami.'},
   {t:'hancur',j:'relai',p:[1800,500,11800],nama:'Menara Bayangan',hp:1.3,kawal:[['pemburu',6],['pembom',1]],tugas:'Hancurkan Menara Bayangan'},
   {t:'radio',s:'fajar',x:'Sinyalnya padam… mereka bebas! Nox Fajar akan bergabung dengan <b>Utopia</b>. Untuk pertama kalinya, kami pergi sebagai sahabat.'}]}]};
const GXTS={};for(const s in GXT)GXT[s].forEach(c=>{c.sis=s;GXTS[c.id]=c});

/* ---------- jenis musuh baru: Bajak Hampa ---------- */
const gxBajakG=()=>gget('gxBajak',()=>{const R_=new Rakit(),A=0xb4531e,B=0x2a2624,C=0xd8a24a;
 R_.ta(pelat(7,4,24,.8),A,[0,0,0]);R_.ta(pelat(5,3,9,.6),B,[0,1.6,-6]);R_.ta(sphG(2.2,16,10),0xff5a2a,[0,2.4,5],[0,0,0],[1,.7,1.6],{g:1});
 [-1,1].forEach(s=>{R_.ta(pelat(1.4,1.4,12,.3),B,[s*2.6,-.6,13]);R_.ta(pelat(14,.8,8,.3),A,[s*8,-.4,-4],[0,s*.35,s*-.12]);R_.ta(pelat(1.2,5,6,.3),C,[s*14,1,-6],[0,0,s*.2]);R_.ta(cylG(1.6,2,4,12),0xffa030,[s*3,0,-12.5],[Math.PI/2,0,0],1,{g:1})});return R_.jadi()});
const gxPerompakG=()=>gget('gxPerompak',()=>{const R_=new Rakit(),A=0x8a3a18,B=0x24201e,C=0xc89040,r=ACAK(19);
 R_.ta(pelat(46,26,170,4),B,[0,0,0]);R_.ta(pelat(36,18,120,4),A,[0,15,-10]);R_.ta(pelat(20,12,40,3),C,[0,26,-40]);R_.ta(pelat(14,8,30,2),0xff6a2a,[0,30,-40],[0,0,0],1,{g:1});
 for(let i=0;i<7;i++){const z=-60+i*22;[-1,1].forEach(s=>{R_.ta(cylG(0,4,26+r()*20,6),0x3a3330,[s*25,8,z],[0,0,s*-1.2]);R_.ta(pelat(2,3,10,.5),0xffb040,[s*23.2,-2,z],[0,0,0],1,{g:1})})}
 [-1,1].forEach(s=>{R_.ta(pelat(50,6,60,2),A,[s*44,-4,-30],[0,s*.25,s*-.08]);R_.ta(cylG(7,9,16,14),0xff8a30,[s*20,-2,-90],[Math.PI/2,0,0],1,{g:1})});R_.ta(cylG(0,10,60,8),0x3a3330,[0,0,108],[Math.PI/2,0,0]);return R_.jadi()});
const gxSarangG=()=>gget('gxSarang',()=>{const R_=new Rakit();R_.ta(ebBatuG(77),0x5a4c42,[0,0,0],[0,0,0],[110,80,110]);
 for(let i=0;i<6;i++){const a=i/6*6.283,x=Math.cos(a)*70,z=Math.sin(a)*70;R_.ta(cylG(6,9,60,10),0x2a2624,[x,70,z]);R_.ta(sphG(14,16,10),0xff7a2a,[x,102,z],[0,0,0],1,{g:1});R_.ta(pelat(30,4,4,1),0xb4531e,[x*.6,60,z*.6],[0,-a,0])}
 R_.ta(cylG(18,30,40,16),0x3a3330,[0,95,0]);R_.ta(sphG(22,20,12),0xffa040,[0,122,0],[0,0,0],1,{g:1});return R_.jadi()});
Object.assign(EBJ,{
 bajak:{n:'Pemburu Bajak Hampa',geo:gxBajakG,bahan:'kapal',s:1,hp:70,r:15,v:200,belok:1.55,skor:12,mesin:[[3,0,-13,7],[-3,0,-13,7]],tembak:{cd:2,n:3,v:640,dmg:9,c:0xffa030}},
 perompak:{n:'Kapal Perompak',geo:gxPerompakG,bahan:'kapal',s:1,hp:2600,r:95,v:48,belok:.3,skor:180,besar:1,mesin:[[20,-2,-100,40],[-20,-2,-100,40]],tembak:{cd:1.3,n:4,v:560,dmg:11,c:0xffa030},sinar:{cd:13,dps:90}},
 sarang:{n:'Pangkalan Bajak Hampa',geo:gxSarangG,bahan:'kapal',s:1,hp:2300,r:130,v:0,belok:0,skor:150,besar:1,diam:1,mesin:[[0,125,0,60]],tembak:{cd:1,n:2,v:520,dmg:11,c:0xffa030}}});
// jaga tanpa pesan wahana Ekspedisi di akhir
// Kota Mutiara: kota orbit bangsa Lumora berbentuk mutiara di tengah kelopak cahaya
const gxMutiaraG=kiSekali(()=>{const R_=new Rakit();R_.ta(sphG(1,32,20),0xf6eef4,[0,0,0],[0,0,0],62,{g:.35});R_.ta(TRS(100,7,10,64),0xd9a640,[0,0,0],[Math.PI/2,0,0]);R_.ta(TRS(130,4,8,64),0x5fe8ff,[0,-6,0],[Math.PI/2,0,0],1,{g:1});
 for(let i=0;i<10;i++){const a=i/10*6.283;R_.di([Math.cos(a)*70,-10,Math.sin(a)*70],[0,-a,0],1,q=>q.ta(bulu(120,34,.1),warnaBulu(0xe8f8fa,0x46d8e8,120,.1,.5),[0,0,0],[0,0,-Math.PI/2+.35]))}
 for(let i=0;i<6;i++){const a=i/6*6.283+.3,x=Math.cos(a)*100,z=Math.sin(a)*100;R_.ta(cylG(6,9,50,10),0xeef1f6,[x,20,z]);R_.ta(sphG(1,14,10),0x9af0ff,[x,48,z],[0,0,0],12,{g:1})}
 R_.ta(cylG(4,10,90,10),0xeef1f6,[0,-90,0]);R_.ta(sphG(1,12,8),0xa070ff,[0,-138,0],[0,0,0],14,{g:1});return R_.jadi()});
EBL.gxjaga={mulai(s){EBL.jaga.mulai(s);const J_=EB.jaga;if(J_&&s.kota){J_.g.clear();J_.g.add(new THREE.Mesh(gxMutiaraG(),gxBahan()));const p=ebPijar(0xbff4ff);p.scale.setScalar(520);p.material.opacity=.5;J_.g.add(p);J_.r=130}},tick:EBL.jaga.tick,akhir(){if(EB.jaga){EBS.remove(EB.jaga.g);EB.jaga=null}}};

/* ---------- bahan bersama ---------- */
const gxBahan=kiSekali(()=>kiBahan(2,.3));
const gxSinar=(c,o=1)=>{const m=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});m.toneMapped=false;return m};
const gxKacaM=kiSekali(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color(0x8fd8ff)},t:{value:0}},
 vertexShader:'varying vec3 vn,vw;varying vec2 vu;void main(){vu=uv;vn=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'uniform vec3 c;uniform float t;varying vec3 vn,vw;varying vec2 vu;void main(){vec3 V=normalize(cameraPosition-vw);float f=pow(1.-abs(dot(normalize(vn),V)),2.5);float g=step(.94,fract(vu.x*24.))+step(.94,fract(vu.y*10.));gl_FragColor=vec4(c*(f*.55+g*.12+.03),1.);}'});m.toneMapped=false;return m});
// tulisan bercahaya (papan nama)
const gxTulisan=(teks,c1='#fff6d8',c2='#ffb53a',w=1024,h=256)=>{const t=cv(w,h,(g,W,H)=>{g.clearRect(0,0,W,H);g.font=`900 ${H*.62}px Nunito,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.shadowColor=c2;g.shadowBlur=H*.16;const gr=g.createLinearGradient(0,H*.2,0,H*.8);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillText(teks,W/2,H*.54);g.shadowBlur=H*.05;g.fillText(teks,W/2,H*.54)});
 const m=new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});m.toneMapped=false;const s=new THREE.Sprite(m);s.scale.set(w/h,1,1);return s};

/* ---------- Stasiun Utopia ---------- */
// poros putih-emas setinggi 3 km, dua cincin hunian yang berputar, cincin dermaga dengan enam lengan, kubah Taman Surga, dan menara cahaya.
const GXU={r:2060,dok:[0,1,2,3,4,5].map(i=>i/6*Math.PI*2+Math.PI/6),cA:{y:330,R:1080,t:78},cB:{y:-430,R:800,t:56}};
const gxPorosG=kiSekali(()=>{const R_=new Rakit(),P=hexC(0xeef1f6),E=hexC(0xd9a640),r=ACAK(5);
 const prof=rapat([[0,-1320],[60,-1240],[110,-1020],[150,-760],[230,-560],[300,-330],[360,-130],[450,-70],[450,70],[360,130],[300,320],[330,520],[400,610],[400,650],[0,652]],14);
 R_.ta(bubut(prof,56),(x,y,z)=>{const rr=Math.hypot(x,z);if(Math.abs(y-70)<9||Math.abs(y+70)<9||Math.abs(y-320)<8||Math.abs(y+330)<8||Math.abs(y+760)<8)return E;
  if(rr>200&&Math.abs(y)<600&&Math.abs(y)>140&&Math.abs(((y+3000)%56)-28)<5)return[1,.84,.52,1];if(rr>300&&Math.abs(y)<60&&Math.abs(((Math.atan2(z,x)+7)*20)%1-.5)<.22)return[.6,.85,1,1];return P});
 // menara atas dan bawah
 R_.ta(cylG(14,30,950,16),0xe8ecf2,[0,1130,0]);[820,1000,1200,1420].forEach((y,i)=>R_.ta(TRS(60-i*10,6,8,32),0xd9a640,[0,y,0],[Math.PI/2,0,0]));R_.ta(sphG(34,20,12),0xffe6a0,[0,1620,0],[0,0,0],1,{g:1});
 R_.ta(cylG(40,10,420,16),0xd9dde3,[0,-1530,0]);R_.ta(sphG(26,18,10),0x7fd8ff,[0,-1750,0],[0,0,0],1,{g:1});
 // taman di atas, di bawah kubah
 R_.ta(cylG(392,392,12,56),0x3c7a3a,[0,656,0]);for(let i=0;i<140;i++){const a=r()*6.283,d=Math.sqrt(r())*340,x=Math.cos(a)*d,z=Math.sin(a)*d,h=18+r()*30;
  if(r()<.25){R_.ta(sphG(1,10,8),[0xff8ac8,0xffd23f,0x9ae8ff][i%3],[x,670+r()*6,z],[0,0,0],6+r()*5,{g:1});continue}R_.ta(cylG(1,1.5,1,6),0x6a4a30,[x,662+h/2,z],[0,0,0],[2,h,2]);R_.ta(sphG(1,10,8),r()<.5?0x4fa848:0x6cc45a,[x,662+h+8,z],[0,0,0],12+r()*10)}
 R_.ta(TRS(392,10,10,96),0xd9a640,[0,662,0],[Math.PI/2,0,0]);
 // cincin dermaga dan enam lengan
 R_.ta(TRS(GXU.r,42,14,220),(x,y,z)=>{const a=Math.atan2(y,x);return Math.abs(z)<9&&Math.hypot(x,y)>GXU.r+30?(Math.abs((a*30+40)%1-.5)<.18?[.55,.9,1,1]:P):P},[0,0,0],[Math.PI/2,0,0]);
 GXU.dok.forEach((a,i)=>{const c=Math.cos(a),s=Math.sin(a),L=GXU.r-450,m=(GXU.r+450)/2;R_.di([c*m,0,s*m],[0,-a,0],1,q=>{q.ta(pelat(L,46,70,8),0xdfe3e8);q.ta(pelat(L,8,10,2),0x7fd8ff,[0,26,0],[0,0,0],1,{g:1});
   for(let k=0;k<5;k++)q.ta(pelat(30,60,90,6),0xb8bec6,[-L/2+120+k*(L-240)/4,0,0])});
  R_.di([c*GXU.r,0,s*GXU.r],[0,-a,0],1,q=>{q.ta(pelat(70,120,180,10),0xd9a640,[60,0,0]);[-1,1].forEach(v=>q.ta(pelat(140,24,30,6),0xdfe3e8,[120,v*50,0]));q.ta(sphG(10,10,8),i%2?0xff5a5a:0x5aff8a,[200,62,0],[0,0,0],1,{g:1})})});
 return R_.jadi()});
const gxCincinG=(o,n)=>kiSekali(()=>{const R_=new Rakit(),P=hexC(0xeef1f6);
 R_.ta(new THREE.TorusGeometry(o.R,o.t,18,260),(x,y,z)=>{const rr=Math.hypot(x,y),a=Math.atan2(y,x);if(rr>o.R+o.t*.55&&Math.abs(z)<o.t*.42)return Math.abs((a*48+50)%1-.5)<.3?[1,.86,.56,1]:[.08,.09,.12];if(rr<o.R-o.t*.5&&Math.abs(z)<o.t*.55)return[.32,.72,.42,.45];if(Math.abs(z)>o.t*.86)return hexC(0xd9a640);return P},[0,0,0],[Math.PI/2,0,0]);
 for(let i=0;i<n;i++){const a=i/n*6.283,m=(o.R+o.r0)/2,L=o.R-o.r0-o.t*.6;R_.di([Math.cos(a)*m,0,Math.sin(a)*m],[0,-a,0],1,q=>{q.ta(cylG(16,16,L,10),0xdfe3e8,[0,0,0],[0,0,Math.PI/2]);q.ta(pelat(26,10,10,2),0x7fd8ff,[0,18,0],[0,0,0],[L/26,1,1],{g:1})})}
 R_.ta(TRS(o.r0+10,26,10,64),0xd9a640,[0,0,0],[Math.PI/2,0,0]);return R_.jadi()})();
function gxUtopia(){const g=new THREE.Group(),M=gxBahan();const b=new THREE.Mesh(gxPorosG(),M);g.add(b);
 const a=new THREE.Mesh(gxCincinG(Object.assign({r0:330},GXU.cA),8),M);a.position.y=GXU.cA.y;g.add(a);const c=new THREE.Mesh(gxCincinG(Object.assign({r0:250},GXU.cB),6),M);c.position.y=GXU.cB.y;g.add(c);
 const k=new THREE.Mesh(gget('gxKubah',()=>new THREE.SphereGeometry(400,56,24,0,Math.PI*2,0,Math.PI/2)),gxKacaM());k.position.y=660;g.add(k);
 const sA=ebPijar(0xffd88a);sA.scale.setScalar(900);sA.position.y=1620;g.add(sA);const sB=ebPijar(0x7fd8ff);sB.scale.setScalar(600);sB.position.y=-1750;g.add(sB);
 const h=ebPijar(0xffe8b0);h.scale.setScalar(4200);h.material.opacity=.12;g.add(h);
 const nm=gxTulisan('UTOPIA');nm.scale.multiplyScalar(560);nm.position.y=1980;g.add(nm);
 g.userData={a,c,sA,nm};return g}
const gxUtopiaO=kiSekali(gxUtopia);

/* ---------- kapal induk ras ---------- */
const GXK={
 lumora:{r:300,G:kiSekali(()=>{const R_=new Rakit(),r=ACAK(3);
  R_.ta(bubut(rapat([[0,250],[90,242],[170,208],[232,146],[262,70],[268,12],[246,-8],[200,4],[130,14],[40,18],[0,20]],10),40),(x,y,z)=>{const rr=Math.hypot(x,z),a=Math.atan2(z,x);if(y<14&&rr>190)return[.35,.95,1,1];if(y<24)return[.55,.4,.95,.5];
   const sp=Math.sin(a*9)*Math.sin(y*.05);return sp>.6?[.7,1,.95,.5]:[.30+.06*Math.sin(y*.03),.55,.62,.3]});
  R_.ta(bubut([[0,120],[60,110],[95,70],[110,20],[0,18]],28),0xa070ff,[0,0,0],[0,0,0],1,{g:.4});
  for(let i=0;i<14;i++){const a=i/14*6.283+r()*.1,d=200+r()*40,x=Math.cos(a)*d,z=Math.sin(a)*d,L=380+r()*160;R_.ta(tabung([[x,0,z,14],[x*1.08,-L*.3,z*1.08+serak(30),10],[x*.92,-L*.62,z*.92+serak(40),6],[x*1.02,-L,z*1.02,1.5]],18,6),(X,Y)=>Y>-120?[.4,.95,1,1]:[.65,.5,1,1])}
  for(let i=0;i<5;i++){const a=i/5*6.283,x=Math.cos(a)*50,z=Math.sin(a)*50;R_.ta(tabung([[x,10,z,26],[x*1.6,-120,z*1.6,22],[x*.8,-260,z*.8,14],[x*1.3,-340,z*1.3,4]],16,8),(X,Y)=>[.85,.6,1,Y>-100?.5:1])}
  return R_.jadi()})},
 kroma:{r:320,G:kiSekali(()=>{const R_=new Rakit(),r=ACAK(9);R_.ta(kristal,warnaKristal(0x6a1030,0xff7a9a,.08,.55),[0,0,-260],[Math.PI/2,0,0],[110,430,110]);R_.ta(kristal,warnaKristal(0x6a1030,0xff7a9a,.08,.55),[0,0,-240],[-Math.PI/2,0,0],[90,200,90]);
  for(let i=0;i<9;i++){const a=i/9*6.283,y=Math.sin(a)*120,x=Math.cos(a)*120,z=-80+r()*160,L=120+r()*160,w=i%3?[0x8a4a08,0xffc060]:[0x3a1a6a,0xc080ff];R_.ta(kristal,warnaKristal(w[0],w[1],.05,.55),[x,y,z],[Math.PI/2+serak(.5),0,a-Math.PI/2+serak(.3)],[32+r()*20,L,32+r()*20])}
  R_.ta(TRS(190,14,10,72),0xd9a640,[0,0,40],[0,0,0]);R_.ta(TRS(160,8,8,72),0xffd88a,[0,0,-40],[0,0,0],1,{g:1});return R_.jadi()})},
 sayap:{r:330,G:kiSekali(()=>{const R_=new Rakit(),Pt=0xf4f1ea,Tb=0xc06a3a;
  R_.ta(tabung([[0,0,-250,18],[0,8,-160,48],[0,16,-20,64],[0,22,110,54],[0,30,210,34],[0,32,270,10]],22,14),(x,y,z)=>y>30?[.55,.54,.5,.25]:[.86,.84,.8]);
  R_.ta(cylG(0,16,70,10),0xffc040,[0,30,300],[Math.PI/2,0,0]);[-1,1].forEach(s=>{R_.ta(sphG(7,10,8),0x5fe8ff,[s*22,44,232],[0,0,0],1,{g:1});R_.ta(bulu(90,16,.3),Tb,[s*8,50,200],[-.9,0,s*.3])});
  [-1,1].forEach(s=>{for(let i=0;i<10;i++){const L=440-i*24,sw=.02+i*.1;R_.di([s*46,26,60-i*8],[0,s*sw,0],1,q=>q.ta(bulu(L,34,.05),warnaBulu(i<4?Pt:0xe8e2d4,i%3?0x3ab0c8:Tb,L,.25,.55),[0,0,0],[.25,0,-s*Math.PI/2]))}});
  for(let i=0;i<6;i++)R_.di([0,10,-240],[0,(i-2.5)*.16,0],1,q=>q.ta(bulu(190,22,.05),warnaBulu(Pt,0x3ab0c8,190,0,.55),[0,0,0],[-Math.PI/2,0,0]));
  [-1,1].forEach(s=>R_.ta(cylG(10,16,40,12),0x7fe0ff,[s*30,-10,-262],[Math.PI/2,0,0],1,{g:1}));return R_.jadi()})},
 fajar:{r:340,G:kiSekali(()=>{const R_=new Rakit();
  R_.ta(bubut(rapat([[0,70],[120,64],[250,34],[335,4],[340,-4],[270,-30],[140,-52],[0,-58]],12),48),(x,y,z)=>{const rr=Math.hypot(x,z),a=Math.atan2(z,x);if(rr>318)return[1,.72,.32,1];if(y>0&&rr>140&&rr<300&&Math.abs((a*16+20)%1-.5)<.12)return[1,.62,.3,1];return y>0?[.26,.16,.38]:[.16,.1,.24]});
  R_.ta(TRS(190,12,10,80),0xffa050,[0,66,0],[Math.PI/2,0,0],1,{g:1});R_.ta(bubut([[0,260],[30,200],[60,110],[90,70],[0,68]],24),0xeef1f6);R_.ta(sphG(20,14,10),0xffd88a,[0,262,0],[0,0,0],1,{g:1});
  for(let i=0;i<6;i++){const a=i/6*6.283;R_.ta(cylG(22,30,26,12),0xc080ff,[Math.cos(a)*180,-60,Math.sin(a)*180],[0,0,0],1,{g:1})}return R_.jadi()})}};
function gxKapalRas(ras){if(KSR[ras])return krsPajang(ras);const D=GXK[ras],m=new THREE.Mesh(D.G(),gxBahan());m.scale.setScalar(1.6);const g=new THREE.Group();g.add(m);const s=ebPijar(ras==='lumora'?0x5fe8ff:ras==='kroma'?0xff8ab0:ras==='sayap'?0xa8f0ff:0xffa050);s.scale.setScalar(D.r*4.6);s.material.opacity=.35;g.add(s);g.userData={ras,r:D.r*1.6,m};return g}
const GXKO={};const gxKapalO=ras=>GXKO[ras]||(GXKO[ras]=gxKapalRas(ras));
// pesawat ulang-alik kecil yang lalu-lalang di sekitar Utopia
const gxUlangAlikG=kiSekali(()=>{const R_=new Rakit();R_.ta(pelat(10,6,26,2),0xeef1f6);R_.ta(pelat(8,3,9,1.5),0x14284a,[0,3.6,6]);[-1,1].forEach(s=>R_.ta(pelat(12,1,10,.4),0xd9a640,[s*9,0,-3],[0,s*.3,0]));R_.ta(cylG(2.4,2.8,3,10),0x7fd8ff,[0,0,-13.5],[Math.PI/2,0,0],1,{g:1});return R_.jadi()});

/* ---------- suar tantangan ---------- */
function gxSuar(c){const g=new THREE.Group(),m=gxSinar(c,.9);const a=new THREE.Mesh(gget('gxSuarA',()=>new THREE.TorusGeometry(150,6,8,80)),m);g.add(a);const b=new THREE.Mesh(gget('gxSuarA',()=>new THREE.TorusGeometry(150,6,8,80)),m);b.rotation.x=Math.PI/2;g.add(b);
 const t=new THREE.Mesh(gget('gxSuarT',()=>new THREE.CylinderGeometry(10,40,2600,12,1,true)),gxSinar(c,.16));g.add(t);const s=ebPijar(c);s.scale.setScalar(520);g.add(s);g.userData={a,b,s,m,t};return g}
