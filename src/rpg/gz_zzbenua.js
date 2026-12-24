/* =====================================================================
   DUNIA SEBERANG v1.9 — benua baru di utara Kota Petualang
   Meter dunia: x 10..290, z -432..-152. Desa Cahaya di tengah, empat wilayah:
     Hutan Kristal (barat daya)  Lv 24–32    Gurun Rongsok (tenggara)  Lv 32–40
     Puncak Salju  (timur laut)  Lv 40–50    Kawah Bara    (barat laut) Lv 50–60
   Bangunan & hiasan statis masuk grup KOTA supaya ikut digabung mergeKota().
   ===================================================================== */
const V0=[150,-292],BX0=10,BX1=290,BZ0=-432,BZ1=-152,GNX=(KX0+KX1)/2;
const BNM=[];// mesh gabungan & instanced yang disembunyikan bila pemain jauh
const BNO=[];// benda yang bisa dipakai: {name,verb,btn,x,z,r,talk,ada?}
const diBenua=p=>p.z<BZ1,diDesa=p=>Math.hypot(p.x-V0[0],p.z-V0[1])<27;
const WIL=[{id:'hutan',n:'Hutan Kristal',a:24,b:32,cx:80,cz:-222,c:0x5eead4,sky:0x4fb3a5,mm:'#1f7a68'},{id:'gurun',n:'Gurun Rongsok',a:32,b:40,cx:220,cz:-222,c:0xfbbf24,sky:0xf0c78a,mm:'#d6a75a'},
 {id:'salju',n:'Puncak Salju',a:40,b:50,cx:220,cz:-362,c:0x93c5fd,sky:0xe3f1ff,mm:'#e8f2fb'},{id:'bara',n:'Kawah Bara',a:50,b:60,cx:80,cz:-362,c:0xf87171,sky:0x7a2f22,mm:'#4a2a26'}];
const wilAt=(x,z)=>z>BZ1||z<BZ0||x<BX0||x>BX1?null:WIL[z>V0[1]?(x<V0[0]?0:1):(x<V0[0]?3:2)];
let bsd=7331;const br=(a=1,b=0)=>{bsd=(bsd*16807)%2147483647;return b+(a-b)*(bsd/2147483647)};

/* ---------- tanah ---------- */
const bintik=(dasar,w)=>()=>ptex('bn'+dasar,256,256,(g,W_,H_)=>{g.fillStyle=dasar;g.fillRect(0,0,W_,H_);for(let i=0;i<2200;i++){g.fillStyle=w[(Math.random()*w.length)|0];g.globalAlpha=0.5;g.fillRect(Math.random()*W_,Math.random()*H_,2+Math.random()*3,2+Math.random()*3)}g.globalAlpha=1});
const T_BARA=()=>ptex('bnbara',256,256,(g,w,h)=>{g.fillStyle='#3a2622';g.fillRect(0,0,w,h);noise(g,w,h,.14,2200);for(let i=0;i<9;i++){let x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<6;k++){x+=(Math.random()-.5)*60;y+=(Math.random()-.5)*60;g.lineTo(x,y)}g.strokeStyle='#7c2d12';g.lineWidth=6;g.stroke();g.strokeStyle='#fb923c';g.lineWidth=1.8;g.stroke()}});
[[bintik('#2f7d5b',['#3c9a6e','#25694b','#57b98a','#7dd3c0']),BX0,V0[1],V0[0],BZ1],[bintik('#a88a5e',['#977a4e','#b5986c','#8a6d42','#bda278']),V0[0],V0[1],BX1,BZ1],
 [bintik('#95a5b8',['#a2b1c2','#8799ae','#7d91a9','#aab9c9']),V0[0],BZ0,BX1,V0[1]],[T_BARA,BX0,BZ0,V0[0],V0[1]]].forEach(([T,x0,z0,x1,z1])=>groundPlane(x0,z0,x1,z1,gmat(T,16,16,-1),0.02));
// jalan: gerbang → desa, lalu desa → tiap wilayah
const JLN=[[GNX,-143,GNX,-166,7],[GNX,-164,V0[0],-272,6]];
WIL.forEach(w=>{const a=Math.atan2(w.cx-V0[0],w.cz-V0[1]);JLN.push([V0[0]+Math.sin(a)*14,V0[1]+Math.cos(a)*14,w.cx+(V0[0]-w.cx)*0.12,w.cz+(V0[1]-w.cz)*0.12,4.5])});
JLN.forEach(([x0,z0,x1,z1,w],i)=>{const L=Math.hypot(x1-x0,z1-z0),o=new THREE.Mesh(new THREE.PlaneGeometry(w,L),gmat(T_COBBLE,w/3.2,L/3.2,-2-i%2)),g=new THREE.Group();o.rotation.x=-Math.PI/2;g.add(o);g.position.set((x0+x1)/2,0.035+i*0.003,(z0+z1)/2);g.rotation.y=Math.atan2(x1-x0,z1-z0);o.receiveShadow=true;KOTA.add(g)});
// bundaran kecil menutup sambungan dua ruas jalan di depan gerbang
{const o=new THREE.Mesh(new THREE.CircleGeometry(6,36),gmat(T_COBBLE,3.6,3.6,-4));o.rotation.x=-Math.PI/2;o.position.set(GNX,0.05,-165);o.receiveShadow=true;KOTA.add(o)}
{const pz=new THREE.Mesh(new THREE.CircleGeometry(22,48),gmat(T_COBBLE,13,13,-4));pz.rotation.x=-Math.PI/2;pz.position.set(V0[0],0.06,V0[1]);pz.receiveShadow=true;KOTA.add(pz);
 const rg=new THREE.Mesh(new THREE.RingGeometry(21.6,22.4,48),new THREE.MeshLambertMaterial({color:0xe0c27a,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));rg.rotation.x=-Math.PI/2;rg.position.set(V0[0],0.07,V0[1]);KOTA.add(rg)}

// bukit latar lama yang menembus benua baru dipindahkan
scene.children.filter(o=>o.isMesh&&o.geometry.type==='ConeGeometry').forEach(o=>{const r=(o.geometry.parameters.radius||0)*o.scale.x,p=o.position;if(r>60&&p.x+r>BX0-10&&p.x-r<BX1+10&&p.z-r<BZ1&&p.z+r>BZ0-10)o.visible=false});

/* ---------- gerbang utara kota ---------- */
{const g=GRP(GNX,KZ0-0.8,0,KOTA);BX(g,8.6,2.6,1.7,M_STONE(3,1),0,7.2,0);BX(g,9.2,0.4,2.1,M_DSTONE(3,1),0,8.6,0);for(let i=-3;i<=3;i++)BX(g,0.7,0.7,1.7,M_DSTONE(),i*1.25,9.1,0);
 signBoard(g,'GERBANG SEBERANG','Dunia baru untuk ksatria Lv 24+',6.6,1.6,0,7.2,0.92,0,'#134e4a','#99f6e4');signBoard(g,'KOTA PETUALANG','Selamat datang kembali',6.6,1.6,0,7.2,-0.92,Math.PI,'#10335f','#ffd23f');
 [-3.6,3.6].forEach(x=>{torch(g,x,3.4,1.3);torch(g,x,3.4,-1.3)})}

/* ---------- boss & monster baru (Lv 26–60) ---------- */
[['gumpal','🟢'],['plastik','👻'],['kaleng','🥫'],['lumpur','🟤'],['botol','🍾'],['kardus','📦'],['ban','🛞'],['oli','🛢️'],['baterai','🔋'],['asap','💨']].forEach(([t,i])=>{MT[t].ic=i});
const mt=(t,ic,n,lv,hp,atk,xp,koin,say,tip)=>{MT[t]={ic,n,lv,hp,atk,xp,koin,say,tip}};
mt('jamur','🍄','Jamur Spora',26,225,43,460,70,['menebar spora gatal','menanduk dengan topi jamur','memantul-mantul ke arahmu'],'Jamur membantu <b>mengurai sampah organik</b>. Di alam, sisa daun dan makanan berubah jadi tanah subur.');
mt('laba','🕷️','Laba-laba Jaring',29,260,46,540,80,['menembakkan jaring nilon','melompat dari atas','menjerat kakimu'],'Jaring dan benang pancing yang dibuang bisa <b>menjerat hewan</b>. Bawa pulang dan buang di tempat sampah.');
mt('golem','💎','Golem Kaca',31,300,49,600,90,['menghantam dengan tinju kaca','melempar pecahan berkilau','menghentak tanah'],'Kaca bisa didaur ulang <b>tanpa batas</b>. Pisahkan kaca pecah dan bungkus dengan koran supaya petugas aman.');
mt('kala','🦂','Kalajengking Kabel',34,330,54,700,102,['menyengat dengan colokan','melilitkan kabel','menyetrum lantai'],'Kabel berisi tembaga yang berharga. Kumpulkan sebagai <b>sampah elektronik</b> (e-waste), jangan dibakar!');
mt('kaktus','🌵','Kaktus Paku',36,365,58,790,112,['menembakkan paku karat','memeluk dengan duri','berputar penuh paku'],'Paku dan logam berkarat bisa melukai. Simpan di wadah tertutup, lalu setor ke <b>bank sampah</b>.');
mt('robot','🤖','Robot Rongsok',39,400,63,910,125,['menembakkan baut','memukul dengan lengan besi','menyemburkan asap mesin'],'HP dan komputer rusak jangan dibuang ke tong biasa. Bawa ke tempat pengumpulan <b>e-waste</b>.');
mt('bola','⛄','Bola Styrofoam',42,440,68,1030,138,['menggelinding seperti longsor','melempar butiran styrofoam','membekukan lantai'],'Styrofoam <b>sangat sulit terurai</b>. Pakai kotak makan sendiri saat membeli jajanan.');
mt('serigala','🐺','Serigala Es',45,485,73,1160,150,['menerkam secepat kilat','melolong dingin','menyemburkan napas beku'],'Es di kutub mencair karena bumi makin panas. <b>Matikan lampu dan AC</b> bila tidak dipakai ya!');
mt('freon','🧊','Hantu Freon',48,530,78,1310,164,['meniup gas dingin','menembus dan membuat menggigil','menjatuhkan es batu'],'Gas dari kulkas dan AC bekas bisa <b>merusak lapisan ozon</b>. Serahkan ke tukang servis resmi.');
mt('arang','🪲','Kumbang Arang',51,575,83,1460,178,['menyeruduk membara','menyebar debu arang','mengepakkan sayap panas'],'Menanam pohon membantu menyerap asap. Satu pohon besar memberi <b>oksigen untuk beberapa orang</b>.');
mt('magma','🌋','Golem Magma',54,630,88,1640,192,['meninju dengan tangan lava','menyemburkan batu panas','menghentak hingga retak'],'Panas bumi bisa jadi <b>energi bersih</b>. Jawa Barat punya banyak pembangkit panas bumi!');
mt('phoenix','🔥','Burung Bara',57,690,93,1830,208,['menukik dengan sayap api','menghujani bulu membara','memekik panas'],'Api kecil bisa jadi kebakaran besar. <b>Jangan bermain api</b> dan jangan membakar sampah.');
const mb=(t,ic,n,lv,hp,atk,xp,koin,req,party,min,minN,minHp,minAtk,summon,say,intro,tip)=>{MT[t]={ic,n,lv,hp,atk,xp,koin,boss:true,tier:lv<35?4:5,req,party,min,minN,minHp,minAtk,summon,say,intro,tip}};
mb('ratulaba','🕸️','Ratu Jaring Nilon',32,1500,56,4600,1100,28,2,'laba',3,110,36,4,['menembakkan badai jaring','menusuk dengan delapan kaki','memanggil benang nilon','berayun dari pohon kristal'],'🕸️ <b>Ratu Jaring Nilon</b> turun dari sarangnya!','Ratu Jaring kalah! Jaring ikan yang hanyut disebut <b>jaring hantu</b> karena terus menjerat ikan, penyu, dan burung.');
mb('raksasa','⚙️','Raksasa Rongsok',40,2200,71,6800,1600,36,3,'robot',3,150,46,4,['menjatuhkan bongkahan besi','menembakkan ribuan baut','menghentak gurun','memutar gergaji raksasa'],'⚙️ <b>Raksasa Rongsok</b> bangun dari timbunan besi tua!','Raksasa Rongsok ambruk! Satu ton besi bekas yang didaur ulang <b>menghemat banyak energi</b> dan bijih besi.');
mb('yeti','❄️','Yeti Styrofoam',50,3000,88,10000,2400,45,3,'bola',4,190,56,4,['melempar bongkahan salju','meraung hingga longsor','menghantam dengan dua tangan','meniup badai putih'],'❄️ <b>Yeti Styrofoam</b> mengguncang puncak gunung!','Yeti Styrofoam meleleh! Pilih bungkus <b>daun pisang atau kertas</b> daripada styrofoam.');
mb('ragabara','🐲','Raja Naga Bara',60,4200,106,15000,4000,54,3,'arang',4,240,66,3,['menyemburkan api raksasa','menghujani meteor','mengibaskan sayap membara','melelehkan tanah'],'🐲 <b>Raja Naga Bara</b> bangkit dari kawah! Bertarunglah bersama!','Raja Naga Bara takluk! Kamu membuktikan bumi bisa <b>dijaga bersama-sama</b>. Terus pilah sampah dan tanam pohon!');

/* ---------- tempat berburu & sarang boss ---------- */
const hadap=(x,z)=>Math.atan2(V0[0]-x,V0[1]-z);
[{nm:'Rimba Spora',x:94,z:-236,a:24,b:32,c:0x5eead4,t:['jamur','laba','golem','jamur','laba','golem']},{nm:'Ladang Besi Tua',x:206,z:-236,a:32,b:40,c:0xfbbf24,t:['kala','kaktus','robot','kala','kaktus','robot']},
 {nm:'Danau Beku',x:206,z:-348,a:40,b:50,c:0x93c5fd,t:['bola','serigala','freon','bola','serigala','freon']},{nm:'Padang Abu',x:94,z:-348,a:50,b:60,c:0xf87171,t:['arang','magma','phoenix','arang','magma','phoenix']}]
 .forEach((H,i)=>{H.face0=hadap(H.x,H.z);H.where=WIL[i].n+', Dunia Seberang';H.w=i;HUNT.push(H);buatTempat(H)});
[{t:'ratulaba',x:44,z:-186,nm:'Sarang Jaring',c:0xe879f9,c2:0x5eead4},{t:'raksasa',x:256,z:-186,nm:'Benteng Rongsok',c:0xfbbf24,c2:0xef4444},{t:'yeti',x:256,z:-398,nm:'Gua Yeti',c:0x7dd3fc,c2:0xffffff},{t:'ragabara',x:46,z:-396,nm:'Takhta Naga',c:0xff6a1a,c2:0xfde047}]
 .forEach((L,i)=>{L.face0=hadap(L.x,L.z);L.where=WIL[i].n+', Dunia Seberang';L.jauh=1;TIERB.push(L);buatSarang(L)});
ACH.push(['ratulaba','Pemutus Jaring','🕸️','Kalahkan Ratu Jaring Nilon',()=>(RS.st.b_ratulaba||0)>=1],['raksasa','Pembongkar Raksasa','⚙️','Kalahkan Raksasa Rongsok',()=>(RS.st.b_raksasa||0)>=1],
 ['yeti','Penakluk Yeti','❄️','Kalahkan Yeti Styrofoam',()=>(RS.st.b_yeti||0)>=1],['ragabara','Penjinak Raja Naga','🐲','Kalahkan Raja Naga Bara',()=>(RS.st.b_ragabara||0)>=1]);

/* ---------- desa & hiasan ---------- */
const RMH=[[-15.5,-9,0x2563eb],[15.5,-9,0xb91c1c],[-15.5,10,0xb91c1c],[15.5,10,0x2563eb]];
function rumahDesa(x,z,ry,roof,nama,sub){const g=GRP(x,z,ry,KOTA);BX(g,7,3.4,5.4,new THREE.MeshLambertMaterial({color:0xf7ecd6}),0,1.95,0);BX(g,7.5,0.5,5.9,M_DSTONE(3,1),0,0.25,0);
 [-3.4,-1.15,1.15,3.4].forEach(a=>{BX(g,0.22,3.4,0.12,M_WOOD(),a,1.95,2.74);BX(g,0.22,3.4,0.12,M_WOOD(),a,1.95,-2.74)});BX(g,7.1,0.2,0.14,M_WOOD(),0,3.55,2.74);
 const R1=roof===0xb91c1c?M_ROOF('#dc2626','#7f1d1d',3,2):M_ROOF('#2563eb','#1e3a8a',3,2);[-1,1].forEach(s=>{const r=BX(g,8.2,0.22,4.3,R1,0,4.75,s*1.62);r.rotation.x=s*0.72});const sh=new THREE.Shape();sh.moveTo(-2.7,0);sh.lineTo(2.7,0);sh.lineTo(0,2.35);[-3.45,3.45].forEach(a=>{const t=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshLambertMaterial({color:0xf7ecd6,side:THREE.DoubleSide}));t.position.set(a,3.6,0);t.rotation.y=Math.PI/2;g.add(t)});
 BX(g,1.3,2.3,0.12,M_WOOD(),0,1.6,2.76);MK(g,sphG(0.07,8,6),GOLD,0.45,1.6,2.86);[-2.3,2.3].forEach(a=>{BX(g,1.2,1.1,0.08,WIN,a,2.2,2.74,0,false);BX(g,1.4,0.12,0.2,M_WOOD(),a,1.6,2.8);for(let k=0;k<4;k++)FLW.push([...(([u,v])=>[u,1.8,v])(toW(g,a-0.45+k*0.3,2.95)),k])});
 // sisi belakang dan samping: jendela, rangka kayu, dan kotak bunga supaya tidak polos dari arah mana pun
 [-2.3,0,2.3].forEach(a=>{BX(g,1.2,1.1,0.08,WIN,a,2.2,-2.74,0,false);BX(g,1.4,0.12,0.2,M_WOOD(),a,1.6,-2.8)});BX(g,7.1,0.2,0.14,M_WOOD(),0,3.55,-2.74);
 [-1,1].forEach(s=>{BX(g,0.14,0.2,5.5,M_WOOD(),s*3.53,3.6,0);BX(g,0.12,0.2,5.5,M_WOOD(),s*3.53,0.62,0);BX(g,0.12,2.2,0.2,M_WOOD(),s*3.53,4.7,0);[-2.6,0,2.6].forEach(z=>BX(g,0.12,3.1,0.2,M_WOOD(),s*3.53,2.1,z));[-1.3,1.3].forEach(z=>{BX(g,0.08,1.1,1.1,WIN,s*3.53,2.2,z,0,false);BX(g,0.2,0.12,1.3,M_WOOD(),s*3.6,1.6,z)})});
 BX(g,0.8,2,0.8,M_STONE(),2.3,5.8,-1);BX(g,1.02,0.18,1.02,M_DSTONE(),2.3,6.86,-1);if(nama)signBoard(g,nama,sub,4.2,1.05,0,4.15,3.3,0,'#134e4a','#fde68a');colB(g,0,0,3.7,2.95);return g}
{const nm=[['PONDOK KI JAGAT','Guru Job & Tetua Desa'],['TOKO PETUALANG','Teh Mira'],['PENGINAPAN BULAN','Istirahat gratis · Kang Ujang'],['BALAI WARGA','Desa Cahaya']];
 RMH.forEach(([dx,dz,r],i)=>{const x=V0[0]+dx,z=V0[1]+dz,ry=hadap(x,z),g=rumahDesa(x,z,ry,r,nm[i][0],nm[i][1]);if(i<3)NPCAT[['jagat','mira','ujang'][i]]=toW(g,1.4,4.9)});
 for(let i=0;i<4;i++){const a=i*1.5708+0.785;lamp(KOTA,V0[0]+Math.sin(a)*9.5,V0[1]+Math.cos(a)*9.5)}[[21,0],[-21,0],[3.9,20.6],[-3.9,20.6],[3.9,-20.6],[-3.9,-20.6]].forEach(([a,b])=>lamp(KOTA,V0[0]+a,V0[1]+b));
 // pohon dalam bak batu di luar alun-alun, di sela jalan; batu tepi di kedua sisi setiap jalan
 taruhKota(pohonBak([[.32,1],[-.32,1],[1.35,0],[1.79,0],[-1.35,0],[-1.79,0],[2.8,0],[-2.8,0]].map(([a])=>[V0[0]+Math.sin(a)*26,V0[1]+Math.cos(a)*26])));
 {const K=susunT(V0[0],V0[1]);JLN.forEach(([x0,z0,x1,z1,w],i)=>{const L=Math.hypot(x1-x0,z1-z0),r=Math.atan2(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L,p=i>1?9.4:0,q=i===1?3.4:0;[-1,1].forEach(s=>K.B((x0+x1)/2+ux*(p-q)/2-V0[0]+uz*s*w/2,.08,(z0+z1)/2+uz*(p-q)/2-V0[1]-ux*s*w/2,.24,.16,L-p-q,0xb7ab95,r))});taruhKota(K.jadi(false))}
 [[0,-19.5],[0.01,19.5]].forEach(([dx,dz],i)=>{const g=GRP(V0[0]+7,V0[1]+dz,i?Math.PI:0,KOTA);bed(V0[0]+7,V0[1]+dz,1.3);bed(V0[0]-7,V0[1]+dz,1.3)});
 [[-9,0,1.57],[9,0,-1.57]].forEach(([dx,dz,r])=>bench(KOTA,V0[0]+dx,V0[1]+dz,r))}
// papan penunjuk wilayah di jalan
WIL.forEach((w,i)=>{const a=Math.atan2(w.cx-V0[0],w.cz-V0[1]),x=V0[0]+Math.sin(a)*27+Math.cos(a)*3.6,z=V0[1]+Math.cos(a)*27-Math.sin(a)*3.6,g=GRP(x,z,a+Math.PI,KOTA);BX(g,0.18,2.6,0.18,M_WOOD(),-1.5,1.3,0);BX(g,0.18,2.6,0.18,M_WOOD(),1.5,1.3,0);
 signBoard(g,w.n.toUpperCase(),'Monster Level '+w.a+'–'+w.b,3.6,1.15,0,2.1,0.1,0,['#134e4a','#7c4a03','#1e3a8a','#7f1d1d'][i],'#fef3c7');circ.push([x,z,0.5])});
const bebas=(x,z,r=1.5)=>{if(x<BX0+4||x>BX1-4||z<BZ0+4||z>BZ1-3||Math.hypot(x-V0[0],z-V0[1])<29+r)return false;for(const[a,b,c,d,w]of JLN){const L=(c-a)**2+(d-b)**2,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/L));if(Math.hypot(x-a-t*(c-a),z-b-t*(d-b))<w/2+1.6+r)return false}
 for(const H of HUNT)if(Math.hypot(x-H.x,z-H.z)<11.5+r)return false;for(const L of LAIRS)if(Math.hypot(x-L.x,z-L.z)<15+r)return false;return true};
// sebar: titik acak yang bebas dan berjarak di satu wilayah
const TTK=[];function sebar(w,n,jr,r,f){const o=WIL[w];for(let i=0,c=0;i<n&&c<n*30;c++){const x=o.cx+br(66,-66),z=o.cz+br(66,-66);if(wilAt(x,z)!==o||!bebas(x,z,r)||TTK.some(p=>Math.hypot(p[0]-x,p[1]-z)<jr+p[2]))continue;TTK.push([x,z,r]);f(x,z,i);i++}}
const INS={};// kumpulan instanced per wilayah: kunci → {geo,mat,l}
function ins(w,k,geo,mat,x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0,sh=true){const q=INS[w+k]||(INS[w+k]={w,geo,mat,sh,l:[]});q.l.push([x,y,z,sx,sy,sz,rx,ry,rz])}
const BT0=gget('dodeka',()=>new THREE.DodecahedronGeometry(1,0)),KR0=gget('kristal',()=>{const g=new THREE.OctahedronGeometry(1);g.scale(0.38,1,0.38);return g});
const MH={btg:LM2(0x4c3a6e),d1:PH2(0x2dd4bf,0x0b4d46,40),d2:PH2(0xa78bfa,0x35207a,40),k1:PH2(0x67e8f9,0x0e7490,130),k2:PH2(0xf0abfc,0x86198f,130),jb:LM2(0xfef3c7),jt:PH2(0xf472b6,0x5a0f3a,40)};
// Hutan Kristal
sebar(0,44,4.6,0.8,(x,z,i)=>{const s=br(1.35,0.8),c=i%3?'d1':'d2';ins(0,'btg',cylG(0.22,0.42,4,7),MH.btg,x,2*s,z,s);[[0,4.6,0,1.9],[1.1,3.9,0.5,1.3],[-1,4,-0.6,1.4],[0.2,5.8,0,1.2]].forEach(([a,b,d,r])=>ins(0,c,gget('ikoB',()=>new THREE.IcosahedronGeometry(1,1)),MH[c],x+a*s,b*s,z+d*s,r*s,r*s*0.85,r*s));circ.push([x,z,0.5*s])});
sebar(0,24,3.5,0.8,(x,z,i)=>{const c=i%2?'k1':'k2',s=br(1.5,0.8);[[0,0,1.5],[0.55,0.25,0.95],[-0.45,0.35,0.8],[0.1,-0.5,1.05]].forEach(([a,b,h],k)=>ins(0,c,KR0,MH[c],x+a*s,h*s*0.75,z+b*s,s*0.9,h*s,s*0.9,k?b*0.6:0,k,k?-a*0.6:0));circ.push([x,z,0.75*s])});
sebar(0,14,3,1,(x,z)=>{const s=br(1.6,0.7);ins(0,'jb',cylG(0.18,0.28,1.4,8),MH.jb,x,0.7*s,z,s);ins(0,'jt',gget('topi',()=>new THREE.SphereGeometry(1,14,8,0,Math.PI*2,0,Math.PI/2)),MH.jt,x,1.3*s,z,s*0.95,s*0.65,s*0.95);circ.push([x,z,0.35*s])});
// Gurun Rongsok
const MG={kk:LM2(0x4d8a3f),bt:LM2(0xc08a52),bt2:LM2(0xa86f3e),be:PH2(0x8b5a3c,0,30),bn:LM2(0x1f2937)};
sebar(1,26,5,0.8,(x,z)=>{const s=br(1.5,0.8);ins(1,'kk',cylG(0.34,0.38,3.2,9),MG.kk,x,1.6*s,z,s);ins(1,'kb',sphG(0.34,9,6),MG.kk,x,3.2*s,z,s);[-1,1].forEach(k=>{ins(1,'kk',cylG(0.34,0.38,3.2,9),MG.kk,x+k*0.6*s,1.7*s,z,s*0.55,s*0.24,s*0.55,0,0,Math.PI/2);ins(1,'kk',cylG(0.34,0.38,3.2,9),MG.kk,x+k*0.95*s,2.2*s,z,s*0.55,s*0.36,s*0.55);ins(1,'kb',sphG(0.34,9,6),MG.kk,x+k*0.95*s,2.78*s,z,s*0.55)});circ.push([x,z,0.5*s])});
sebar(1,16,7,2,(x,z,i)=>{const s=br(2.4,1.1);[[1.6,0.8],[1.3,2.0],[0.95,3.1]].forEach(([r,y],k)=>ins(1,k%2?'b2':'b1',cylG(1,1.12,1.25,8),k%2?MG.bt2:MG.bt,x,y*s*0.62,z,r*s*0.8,s*0.62,r*s*0.7,0,i+k*0.4));circ.push([x,z,1.4*s])});
sebar(1,18,5,1.3,(x,z,i)=>{const r=br(6.28);if(i%3===0){ins(1,'bn',gget('banB',()=>new THREE.TorusGeometry(1.3,0.5,8,20)),MG.bn,x,0.9,z,1,1,1,0,r,0.15)}else for(let k=0;k<5;k++){const a=r+k*1.25;ins(1,k%2?'bx':'by',BOXG,k%2?MG.be:IRON,x+Math.cos(a)*0.8,0.35+(k===4?0.6:0),z+Math.sin(a)*0.8,br(1.5,0.5),br(1,0.3),br(1.1,0.4),br(0.6),a,br(0.5))}circ.push([x,z,1.5])});
// Puncak Salju
const MSJ={bt:LM2(0x5b4030),d:LM2(0x2f6b57),s:PH2(0xffffff,0x1c2a3a,20),es:PH2(0xa5e3ff,0x0c4a6e,130,{transparent:true,opacity:.88})};
sebar(2,46,4.2,0.8,(x,z)=>{const s=br(1.5,0.8);ins(2,'bt',cylG(0.2,0.3,1.4,6),MSJ.bt,x,0.7*s,z,s);[[1.7,2.0,2],[1.35,3.2,1.8],[0.95,4.3,1.6]].forEach(([r,y,h])=>{ins(2,'d',coneG(1,1,8),MSJ.d,x,y*s,z,r*s,h*s,r*s);ins(2,'s',coneG(1,1,8),MSJ.s,x,(y+h*0.22)*s,z,r*s*0.66,h*s*0.62,r*s*0.66)});circ.push([x,z,0.5*s])});
sebar(2,22,4,0.9,(x,z)=>{const s=br(1.7,0.8);[[0,0,1.7],[0.6,0.2,1],[-0.5,0.3,1.2]].forEach(([a,b,h],k)=>ins(2,'es',KR0,MSJ.es,x+a*s,h*s*0.6,z+b*s,s,h*s,s,b*0.4,k,-a*0.4));circ.push([x,z,0.7*s])});
sebar(2,14,4,1.4,(x,z)=>{const s=br(1.8,0.9);ins(2,'sb',BT0,MSJ.s,x,s*0.35,z,s*1.3,s*0.8,s,0.3,s*3);circ.push([x,z,1.1*s])});
{const c=new THREE.Mesh(new THREE.CircleGeometry(9.4,40),new THREE.MeshPhongMaterial({color:0xa9dcf5,specular:0xffffff,shininess:140,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));c.rotation.x=-Math.PI/2;const H=HUNT[HUNT.length-2];c.position.set(H.x,0.04,H.z);KOTA.add(c)}
// Kawah Bara
const LAVAM=new THREE.MeshBasicMaterial({map:ptex('lava',256,256,(g,w,h)=>{g.fillStyle='#ff6a13';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){const x=Math.random()*w,y=Math.random()*h,r=10+Math.random()*30,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,Math.random()<.6?'rgba(255,214,80,.85)':'rgba(150,30,5,.85)');q.addColorStop(1,'rgba(255,100,20,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}})});
const MBR={b:PH2(0x292524,0,20),b2:LM2(0x44302a),kr:LM2(0x1c1412)};
sebar(3,9,12,4.4,(x,z,i)=>{const a=br(4.6,2.6),b=br(3.8,2.2);const m=new THREE.Mesh(new THREE.CircleGeometry(1,28),LAVAM),t=new THREE.Mesh(new THREE.RingGeometry(0.98,1.22,28),MBR.b2);[m,t].forEach((o,k)=>{o.rotation.x=-Math.PI/2;o.scale.set(a,b,1);o.position.set(x,0.07+k*0.01,z);KOTA.add(o)});ell.push([x,z,a*0.95,b*0.95]);glowSprite(KOTA,x,0.8,z,a*2.6,0xff6a1a,0.35)});
sebar(3,30,4,1,(x,z)=>{const s=br(1.5,0.8);for(let k=0;k<5;k++){const a=k*1.257,h=br(4,1.4)*s;ins(3,'bk',cylG(0.5,0.52,1,6),MBR.b,x+Math.cos(a)*0.72*s,h/2,z+Math.sin(a)*0.72*s,s,h,s)}circ.push([x,z,1.2*s])});
sebar(3,22,4,0.6,(x,z)=>{const s=br(1.4,0.8);ins(3,'kr',cylG(0.1,0.32,3.6,6),MBR.kr,x,1.8*s,z,s);[[0.5,2.6,-0.9],[-0.5,3.0,0.8],[0.25,3.4,-0.5]].forEach(([a,y,r],k)=>ins(3,'kc',cylG(0.03,0.1,1.5,5),MBR.kr,x+a*s,y*s,z,s,s,s,0,k*1.7,r));circ.push([x,z,0.4*s])});
// gunung berapi di sudut barat laut & pegunungan pembatas di sekeliling
{const g=GRP(8,-462,0,scene);g.userData.nc=true;MK(g,cylG(9,46,48,18,true),MBR.b2,0,24,0,1,1,1,0,false).material.side=THREE.DoubleSide;const l=MK(g,cylG(8.6,8.6,0.5,18),LAVAM,0,45.5,0,1,1,1,0,false);for(let i=0;i<5;i++){const a=0.2+i*0.32;const s=BX(g,1.6,40,0.8,LAVAM,Math.sin(a)*28,24,Math.cos(a)*28,a,false);s.rotation.order='YXZ';s.rotation.x=-0.65}const s=glowS(0xff7a1a,46,0.5);s.position.y=50;g.add(s)}
{const col=[LM2(0x3b6e5f),LM2(0xb88a55),LM2(0x8fa6bd),LM2(0x40302b)],pk=(x,z,h,r,w)=>{ins(4,'g'+w,coneG(1,1,7),col[w],x,h/2-1,z,r,h,r,0,x,0,false);if(w===2)ins(4,'gs',coneG(1,1,7),MSJ.s,x,h*0.82-1,z,r*0.37,h*0.38,r*0.37,0,x,0,false)};
 for(let i=0;i<30;i++){const t=i/29,z=BZ1-4+(BZ0-BZ1)*t,x=BX0+(BX1-BX0)*t;[[BX0-13,z],[BX1+13,z]].forEach(([a,b],k)=>{const q=WIL.indexOf(wilAt(k?BX1-1:BX0+1,Math.min(BZ1-1,Math.max(BZ0+1,b))));pk(a+br(5,-5),b,br(q===1?15:34,q===1?8:16),br(15,9),q)});if(x>55){const q=x<V0[0]?3:2;pk(x,BZ0-13+br(5,-5),br(38,18),br(16,10),q)}}
 for(let x=BX0+2;x<BX1;x+=5.2){if(x>KX0-6&&x<KX1+6)continue;ins(x<V0[0]?0:1,'tp'+(x<V0[0]?0:1),BT0,x<V0[0]?col[0]:col[1],x,1,BZ1+1.5,br(4,2.6),br(3.6,1.8),2.6,br(1),x,0)}}
{const o=new THREE.Object3D();for(const k in INS){const q=INS[k],m=new THREE.InstancedMesh(q.geo,q.mat,q.l.length);q.l.forEach(([x,y,z,a,b,c,rx,ry,rz],i)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(a,b,c);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=q.sh;m.receiveShadow=q.sh;m.frustumCulled=false;m.userData.nc=true;m.userData.w=q.w;scene.add(m);q.m=m}}

/* ---------- monster berkeliaran di luar tempat berburu ---------- */
const jauhL=[];
WIL.forEach((w,i)=>{const T=[...new Set(HUNT[HUNT.length-4+i].t)];sebar(i,6,16,2,(x,z,k)=>{const m=mkMon(T[k%3],x,z,6);jauhL.push(m)})});
MONS.forEach(m=>{if(m.hz<BZ1)m.bn=1});

/* ---------- bintang & peti kuno ---------- */
WIL.forEach((w,i)=>sebar(i,7,14,0.6,(x,z)=>{const m=new THREE.Mesh(STARG,STARM);m.position.set(x,1.25,z);m.scale.setScalar(1.1);scene.add(m);STARS.push({m,x,z,t:0,ph:STARS.length})}));
if(!Array.isArray(RS.peti2))RS.peti2=[];
const PETI2=[[22,-262,'Di tepi barat Hutan Kristal, di balik pepohonan.'],[118,-168,'Hutan Kristal, tidak jauh dari Gerbang Seberang.'],[276,-248,'Di ujung timur Gurun Rongsok.'],[182,-172,'Gurun Rongsok, dekat tembok kota.'],[278,-330,'Di kaki gunung timur Puncak Salju.'],[172,-418,'Di ujung utara Puncak Salju.'],[118,-416,'Di utara Kawah Bara.'],[22,-322,'Di tepi barat Kawah Bara, dekat lava.']].map(([x0,z0,clue],i)=>{const[x,z]=openAt(x0,z0,2),g=GRP(x,z,br(6.28),scene);
 BX(g,1.3,0.7,0.85,PH2(0x334155),0,0.35,0);[-0.5,0,0.5].forEach(a=>BX(g,0.1,0.74,0.9,GOLD,a,0.36,0,0,false));const lid=new THREE.Group();lid.position.set(0,0.7,-0.42);g.add(lid);BX(lid,1.34,0.28,0.88,PH2(0x475569),0,0.14,0.42);BX(lid,1.38,0.08,0.92,GOLD,0,0.28,0.42,0,false);MK(g,new THREE.OctahedronGeometry(0.13),GEMB,0,0.6,0.46);const gl=glowS(0x7dd3fc,3,0.6);gl.position.y=1;g.add(gl);circ.push([x,z,0.75]);
 const P={i,x,z,clue,g,lid,gl};if(RS.peti2.includes(i)){lid.rotation.x=-1.7;gl.visible=false}BNO.push({name:'Peti Kuno',verb:'Buka ',btn:'BUKA',x,z,r:2.6,ada:()=>!RS.peti2.includes(i),talk:()=>bukaPeti2(P)});return P});
function bukaPeti2(P){if(RS.peti2.includes(P.i))return;RS.peti2.push(P.i);const k=250+P.i*80,xp=400+P.i*150;P.gl.visible=false;P.bk=0;SFX.chest();burst(P.x,1.2,P.z,24,0x7dd3fc,4);RS.batu+=3;RS.pot.super++;addKoin(k);gainXP(xp);rsave(true);achCheck();say('🗝️ Peti Kuno ('+RS.peti2.length+'/'+PETI2.length+')',`Kamu menemukan <b>${k} koin</b>, <b>${xp} XP</b>, <b>🪨 3 Batu Tempa</b>, dan <b>🏺 Ramuan Super</b>!`,[{t:'Hore!',p:1}])}
ACH.push(['petikuno','Arkeolog Muda','🗝️','Buka semua Peti Kuno di Dunia Seberang',()=>RS.peti2.length>=PETI2.length]);

/* ---------- batu teleport ---------- */
if(!Array.isArray(RS.tp))RS.tp=[];
const TP=[{id:'awal',n:'Titik Awal Kawasan',ic:'🏡',at:openAt(pl.position.x+5,pl.position.z+8,2)},{id:'kota',n:'Alun-alun Kota Petualang',ic:'🏰',at:openAt(GX+7,-34.5,2)},{id:'desa',n:'Desa Cahaya',ic:'🏘️',at:V0}]
 .concat(WIL.map((w,i)=>{const a=Math.atan2(w.cx-V0[0],w.cz-V0[1]);return{id:w.id,n:w.n+' (Lv '+w.a+'–'+w.b+')',ic:['🌳','🏜️','🏔️','🌋'][i],at:openAt(w.cx-Math.sin(a)*2,w.cz-Math.cos(a)*2,2)}}));
buatTP(TP);
function buatTP(D){D.forEach(T=>{const[x,z]=T.at,g=GRP(x,z,0,scene),big=T.id==='desa'?1.5:1;T.x=x;T.z=z;g.scale.setScalar(big);MK(g,cylG(1.3,1.5,0.35,8),M_DSTONE(2,1),0,0.17,0);MK(g,cylG(1.05,1.05,0.06,8),GOLD,0,0.37,0,1,1,1,0,false);T.c=MK(g,KR0,PH2(0x7dd3fc,0x0369a1,130),0,1.75,0,1.3,1.1,1.3);T.c.userData.nc=true;T.r=MK(g,new THREE.TorusGeometry(0.85,0.05,6,28),GOLD,0,1.7,0,1,1,1,0,false);T.gl=glowS(0x7dd3fc,3.4,0.5);T.gl.position.y=1.7;g.add(T.gl);
 const l=label('Batu Teleport',T.n,2.8);l.position.y=3.6;g.add(l);T.lb=l;circ.push([x,z,1.35*big]);BNO.push({name:'Batu Teleport',verb:'Sentuh ',btn:'SENTUH',x,z,r:3.6*big,talk:()=>tpBuka(T)})})}
function tpTemu(T){if(RS.tp.includes(T.id))return;RS.tp.push(T.id);SFX.magic();burst(T.x,1.8,T.z,22,0x7dd3fc,4);rtoast('🔷 Batu Teleport aktif!',T.n);gainXP(20,true);rsave()}
function tpBuka(T){tpTemu(T);if(alamTp(T)!=='bumi')return say('🔷 Batu Teleport · '+T.n,'Batu Teleport hanya menghubungkan tempat di dunia yang sama. Untuk pindah dunia, pakai <b>Nusantara</b>.<br><small>Dunia ini sudah tercatat. Lain kali kamu bisa langsung ke sini dari 🌌 Meja Rute di kapal.</small>',[{t:'🛳️ Kembali ke Nusantara',f:izPulang},{t:'Tetap di sini',p:1}]);const l=TP.filter(q=>q!==T&&RS.tp.includes(q.id)&&alamTp(q)==='bumi');say('🔷 Batu Teleport · '+T.n,l.length?'Mau pindah ke mana?':'Batu ini sudah aktif. Sentuh batu lain di Kota Petualang dan Dunia Seberang supaya bisa berpindah di antaranya!',l.map((q,i)=>({t:q.ic+' '+q.n,p:!i,f:()=>tpPergi(q)})).concat([{t:l.length?'Tetap di sini':'Oke',p:!l.length}]))}
function tpPergi(T){if(B||DRIVE||FLY||ACT)return;KI.on=window.__diKapal=false;const p=pl.position;SFX.magic();burst(p.x,p.y+1.2,p.z,26,0x7dd3fc,5);const a=hadap(T.x,T.z),bl=T.id==='desa'?[0,3.4]:[Math.sin(a)*2.6,Math.cos(a)*2.6];let x=T.x+bl[0],z=T.z+bl[1];if(hit(x,z))[x,z]=openAt(T.x,T.z,0);if(hit(x,z))for(let k=0;k<16;k++){const u=T.x+Math.sin(k*0.4)*3.2,v=T.z+Math.cos(k*0.4)*3.2;if(!hit(u,v)){x=u;z=v;break}}
 p.set(x,0,z);vy=0;yaw=Math.atan2(x-T.x,z-T.z);pl.rotation.y=yaw+Math.PI;if(PET_ON&&!RIDE.on){const o=petObj();o.g.position.set(x+1.5,0,z+1)}burst(x,1.2,z,26,0x7dd3fc,5);SFX2.boom();toast(T.ic+' '+T.n,'Berpindah dalam sekejap!');window.__mpSend&&window.__mpSend(true)}

/* ---------- zona ---------- */
{const z=(n,s,x,y,r)=>ZONES.push([n,s,...P2(x,y),r/S]);z('Desa Cahaya','Desa di jantung Dunia Seberang',V0[0],V0[1],28);
 HUNT.slice(-4).forEach((H,i)=>z(H.nm,'Tempat berburu Lv '+H.a+'–'+H.b,H.x,H.z,12));LAIRS.slice(-4).forEach(L=>z(L.nm,'Sarang '+MT[L.t].n+' · Lv '+MT[L.t].lv,L.x,L.z,16));z('Gerbang Seberang','Jalan ke Dunia Seberang',GNX,-150,14);
 const s0=['Pohon berkilau & jamur raksasa','Lautan pasir dan besi tua','Pohon pinus bersalju abadi','Lava membara, tetap di jalan!'];WIL.forEach((w,i)=>z(w.n,s0[i],w.cx,w.cz,72));WIL.forEach((w,i)=>[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>z(w.n,s0[i],w.cx+a*42,w.cz+b*42,40)))}

/* ---------- langit, kabut, cuaca ---------- */
const CF0=cam.far;let bnF=0;const bnC=new THREE.Color(0x4fb3a5),_bc=new THREE.Color(),PRT=(()=>{const n=170,p=new Float32Array(n*3),g=new THREE.BufferGeometry();for(let i=0;i<n;i++){p[i*3]=br(36,-36);p[i*3+1]=br(16);p[i*3+2]=br(36,-36)}g.setAttribute('position',new THREE.BufferAttribute(p,3));
 const m=new THREE.Points(g,new THREE.PointsMaterial({map:glowTex,color:0xffffff,size:0.35,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.frustumCulled=false;m.userData.nc=true;scene.add(m);return m})();
const CUA=[[0x5eead4,0.3,0.3,0.25],[0xf5d49a,-0.1,2.6,0.3],[0xffffff,-2.6,0.9,0.42],[0xff7a1a,1.6,0.5,0.32]];// warna, naik/turun, angin, ukuran
function benuaSky(dt,t,p){const w=window.__diKapal?null:wilAt(p.x,p.z),tj=w?(diDesa(p)?0.45:0.8):0;bnF+=(tj-bnF)*Math.min(1,dt*1.6);if(bnF<0.004){if(bnF||PRT.visible){bnF=0;scene.fog.near=140;scene.fog.far=720;PRT.visible=false;if(CF0){cam.far=CF0;cam.updateProjectionMatrix()}}return}
 if(w)bnC.lerp(_bc.setHex(w.sky),Math.min(1,dt*1.8));_bc.copy(bnC).multiplyScalar(0.16+0.84*dayF);scene.background.lerp(_bc,bnF);scene.fog.color.copy(scene.background);const e=bnF/0.8;scene.fog.near=140-85*e;scene.fog.far=720-450*e;// yang sudah tertutup kabut tidak perlu digambar
 const cf=e>0.5?Math.round(scene.fog.far)+25:CF0;if(Math.abs(cam.far-cf)>4){cam.far=cf;cam.updateProjectionMatrix()}
 const i=w?WIL.indexOf(w):(PRT.userData.i||0),[c,vy_,an,sz]=CUA[i];PRT.userData.i=i;PRT.visible=true;PRT.material.color.setHex(c);PRT.material.size=sz;PRT.material.opacity=bnF;PRT.position.set(p.x,p.y,p.z);const a=PRT.geometry.attributes.position,A=a.array,dx=p.x-(PRT.userData.x??p.x),dz=p.z-(PRT.userData.z??p.z);PRT.userData.x=p.x;PRT.userData.z=p.z;
 const bk=(v,m)=>v>m?v-2*m:v<-m?v+2*m:v;for(let k=0;k<A.length;k+=3){A[k]=bk(A[k]-dx+(an+Math.sin(t/900+k)*0.6)*dt,36);A[k+1]+=vy_*dt*(0.6+(k%7)/8);if(A[k+1]<0)A[k+1]+=16;else if(A[k+1]>16)A[k+1]-=16;A[k+2]=bk(A[k+2]-dz+Math.cos(t/1100+k)*0.5*dt,36)}a.needsUpdate=true}

/* ---------- peta kecil Dunia Seberang ---------- */
const BNC=document.createElement('canvas');BNC.width=328;BNC.height=258;
function benuaMM(){const p=pl.position,on=p.z<BZ1+2;MMO[0]=on?278:0;MMO[1]=on?-744:0;if(!on)return false;
 if(!BNC.ok){BNC.ok=1;const g=BNC.getContext('2d'),X=x=>mx(P2(x,0)[0]),Y=z=>my(P2(0,z)[1]);g.fillStyle='#16406f';g.fillRect(0,0,328,258);[[0,BX0,V0[1],V0[0],BZ1],[1,V0[0],V0[1],BX1,BZ1],[2,V0[0],BZ0,BX1,V0[1]],[3,BX0,BZ0,V0[0],V0[1]]].forEach(([i,a,b,c,d])=>{g.fillStyle=WIL[i].mm;g.fillRect(X(a),Y(b),X(c)-X(a),Y(d)-Y(b))});
  g.strokeStyle='#e8dcc8';g.lineWidth=4;JLN.forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(X(a),Y(b));g.lineTo(X(c),Y(d));g.stroke()});g.fillStyle='#e8dcc8';g.beginPath();g.arc(X(V0[0]),Y(V0[1]),18,0,7);g.fill();g.strokeStyle='#d9a521';g.lineWidth=3;g.strokeRect(X(BX0),Y(BZ0),X(BX1)-X(BX0),Y(BZ1)-Y(BZ0));
  HUNT.forEach(H=>{if(H.w===undefined||H.w>3)return;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(X(H.x),Y(H.z),8,0,7);g.stroke()})}
 mg.drawImage(BNC,0,0);TP.forEach(T=>{if(T.z<BZ1)dot(T.x,T.z,RS.tp.includes(T.id)?'#38bdf8':'#94a3b8',5,'#fff')});return true}

/* ---------- dunia lama disembunyikan saat pemain sudah jauh di benua (hemat baterai) ---------- */
const LAMA=new THREE.Group(),_rm=scene.remove.bind(scene);
// hanya benda diam yang sudah ada saat dunia dibuat. Yang ikut pemain (perlengkapan, pet, kendaraan, pemain lain)
// tidak boleh masuk LAMA, karena akan ikut hilang di Dunia Seberang: semuanya bertanda userData.nc atau dibuat belakangan.
const CALON=scene.children.filter(o=>(o.isMesh||o.isGroup)&&!o.isInstancedMesh&&!o.userData.nc&&o!==pl&&o!==KOTA&&o!==FX&&o!==rip&&o!==moon&&!MONS.some(m=>m.g===o));
function kumpulLama(){const b=new THREE.Box3();CALON.forEach(o=>{if(o.parent!==scene||!o.visible)return;b.setFromObject(o);if(!b.isEmpty()&&b.min.z>-12)LAMA.add(o)});scene.add(LAMA);
 scene.remove=function(...a){a.forEach(o=>{o&&o.parent===LAMA?LAMA.remove(o):_rm(o)});return scene}}

/* ---------- detak ---------- */
let bnT=0,lamaT=3;// jarak pandang mode Ringan: kabut lebih dekat, yang di baliknya tidak digambar
let rgF=0;function ringanKabut(){if(GFX.r){const a=scene.fog;const J=HEMAT?150:190;if(a.far>J){a.near=J*.37;a.far=J}if(cam.far!==J+25){cam.far=J+25;cam.updateProjectionMatrix()}rgF=1}else if(rgF){rgF=0;scene.fog.near=140;scene.fog.far=720;cam.far=CF0;cam.updateProjectionMatrix()}}
function benuaTick(dt,t,p){const dk=p.z<-70;if(lamaT>0&&started&&(lamaT-=dt)<=0)kumpulLama();LAMA.visible=window.__diKapal?Math.hypot(p.x,p.z)<(GFX.r?430:950):!(p.z<BZ1-14)||!!DRIVE||!!FLY||!!(B&&B.D);if((bnT-=dt)<=0){bnT=0.4;const wi=wilAt(p.x,p.z);
  BNM.forEach(m=>{m.visible=p.z<-60&&!(window.__diKapal&&m.position.z<-1000)&&Math.hypot(m.position.x-p.x,m.position.z-p.z)<(!GFX.r&&(p.z<-1000||window.__diKapal)?330:230)});
  for(const k in INS){const q=INS[k];if(q.w===4){q.m.visible=p.z<20&&p.z>-1000;continue}const w=WIL[q.w];q.m.visible=dk&&!(window.__diKapal&&w.cz<-1000)&&Math.max(0,Math.abs(w.cx-p.x)-70)+Math.max(0,Math.abs(w.cz-p.z)-70)<120}
  TP.forEach(T=>{const d=Math.hypot(T.x-p.x,T.z-p.z);T.lb.visible=d<26;if(started&&playing&&d<4.5&&!window.__diKapal)tpTemu(T)});
  LAIRS.forEach(L=>{if(L.jauh)L.g.visible=Math.hypot(L.x-p.x,L.z-p.z)<170});
  if(B)B.m.g.visible=true;else MONS.forEach(m=>{if(m.bn&&!m.dead)m.g.visible=!(window.__diKapal&&m.g.position.z<-1000)&&Math.hypot(m.g.position.x-p.x,m.g.position.z-p.z)<(m.d.boss?160:95)})}
 TP.forEach((T,i)=>{const on=RS.tp.includes(T.id);T.c.rotation.y=t/900+i;T.c.position.y=1.75+Math.sin(t/600+i)*0.12;T.r.rotation.set(Math.PI/2+Math.sin(t/800+i)*0.35,t/700,0);T.gl.material.opacity=on?0.55:0.12});
 PETI2.forEach(P=>{if(P.bk!==undefined&&P.bk<1){P.bk=Math.min(1,P.bk+dt*1.6);P.lid.rotation.x=-1.7*P.bk}});
 if(dk){LAVAM.map.offset.x=Math.sin(t/9000)*0.3;LAVAM.map.offset.y=t/26000%1}
 desaTick(dt)}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);ringanKabut()}}
