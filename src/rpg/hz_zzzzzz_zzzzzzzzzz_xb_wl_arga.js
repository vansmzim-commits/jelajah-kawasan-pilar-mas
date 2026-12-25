/* =====================================================================
   TELUK SERIBU MENARA v2.93 — laguna menara batu di planet Arga, rumah bangsa Arga penunggang naga. Panduan: docs/ras/arga.md.
   Kerangka: ..._x_wilayah.js, slot 12, pusat [3500,-24900]. Wilayah tanpa kota asal: H.bumi=false, jadi muncul di Meja Rute
   (butuh Izin Jelajah). Planet Arga ada di tata bintang sendiri, GXS.naga "Bintang Sembrani" (Peta Galaksi), dengan pulau
   batu melayang (Pulau Awang) di langitnya. Pulang lewat Si Mega di Panggung Tiba (kapal) ke Nusantara.
   Bentuk 'pulau': sepuluh pulau karang dihubungkan jembatan papan dan tali; di sela pulau ada laguna toska dan
   menara batu kapur yang menjulang dari air. Suku Pawana (naga langit Sembrani) tinggal di Sarang Pawana dan Tebing Sarang,
   Suku Ranu (naga laut Bahari) di Kampung Ranu dan Taman Lamun. Model bangsa dan naga: rpg/e_model_ras_arga.js.
   Cerita "Senandung Pasang Angin" (9 langkah): Kilap, Ratu Kemuning, Balap Gerbang Angin, Kampung Ranu, Selancar Bahari,
   Lembah Jelaga, rahasia Mbah Gending, lalu Kabut Jelaga, Lagu Penetas, dan Telur Senandung menetas menjadi Si Rukun.
   ===================================================================== */
const AGX={t:0,rukun:null};
// pulau [u,w,r]: 0 tiba, 1 sumpah, 2 kampung, 3 lamun, 4 gua, 5 air, 6 sarang, 7 tebing, 8 gerbang, 9 jelaga
const AGI=[[0,178,26],[0,78,22],[-104,104,40],[-168,22,30],[-126,-96,30],[0,-28,34],[104,66,40],[172,-26,28],[100,-118,30],[-6,-182,40]];
const AGJ=[[0,1],[1,2],[1,6],[1,5],[2,3],[3,4],[4,5],[4,9],[5,8],[6,7],[7,8],[8,9]];
const AGF='<br><br>🔭 <b>Fakta:</b> ';
const agRuas=(u,w)=>{let d=1e9;AGJ.forEach(([a,b])=>{const A=AGI[a],B=AGI[b];d=Math.min(d,wlRuas(u,w,A[0],A[1],B[0],B[1]))});return d};
const agTepi=(u,w)=>{let d=1e9;AGI.forEach(([a,b,r])=>d=Math.min(d,Math.hypot(u-a,w-b)-r));return d};

/* ---------- bentuk ---------- */
// bahan atap ijuk dan rumbia: helai serat tegak bertumpuk, dengan bayangan tiap lapis
tataM.agijuk=_rkm(rkUl(256,256,(g,w,h)=>{const r=ACAK(93);g.fillStyle='#b09a6a';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const x=r()*w,y=r()*h,l=12+r()*34,v=r(),c=v<.4?'#7a6440':v<.75?'#c8b07a':'#e0caa0';g.strokeStyle=c;g.globalAlpha=.55+r()*.4;g.lineWidth=.8+r()*1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*4,y+l);g.stroke()}
 g.globalAlpha=1;for(let k=0;k<4;k++){const y=k*64,q=g.createLinearGradient(0,y,0,y+64);q.addColorStop(0,'rgba(40,28,12,.55)');q.addColorStop(.25,'rgba(40,28,12,0)');q.addColorStop(1,'rgba(40,28,12,0)');g.fillStyle=q;g.fillRect(0,y,w,64)}}),{specular:0x0a0806,shininess:3});
// isi desa: jemuran kain, tungku batu dengan api, keranjang anyaman, tumpukan kayu bakar
function agIsiDesa(K,x,z,a,j){const S=Math.sin(a),C_=Math.cos(a),D=(u,h,w)=>[x+u*C_+w*S,h,z-u*S+w*C_];
 [-1,1].forEach(e=>{const p=D(e*1.6,0,0);arnTab(K,'rklogam',0x6a4a2a,[[p[0],0,p[2],.06],[p[0],1.9,p[2],.05]],3,5)});{const A=D(-1.6,1.85,0),B=D(1.6,1.85,0);arnTab(K,'rklogam',0x8a7a5a,[[A[0],1.85,A[2],.012],[(A[0]+B[0])/2,1.75,(A[2]+B[2])/2,.012],[B[0],1.85,B[2],.012]],8,4)}
 for(let i=0;i<3;i++){const p=D(-1+i,1.35,0);K.geo('rkkain',_kbs,[0x7a2e2a,0x2f5a5e,0xe0a526,0x5a3a6a][(i+j)%4],p[0],p[1],p[2],.75,.85,.03,0,a,0)}
 const t=D(0,0,2.6);for(let i=0;i<8;i++){const b=i/8*Math.PI*2;K.geo('rkbatu',batuG(i%5).toNonIndexed(),0x6a625a,t[0]+Math.sin(b)*.55,.18,t[2]+Math.cos(b)*.55,.26,.2,.24,0,b,0)}
 arnPutar(K,'rklogam',t[0],.25,t[2],[[.0,0],[.3,.05],[.36,.3],[.3,.42],[.26,.45]],{c:0x2a2420,c1:0x4a3a30,n:14,m:4,rata:1});K.geo('sinar',vnTs,0xff7a2a,t[0],.2,t[2],.32,.14,.32);K.geo('sinar',vnTs,0xffc060,t[0],.12,t[2],.2,.08,.2);
 for(let i=0;i<3;i++){const p=D(2+i*.55,0,1.8+(i%2)*.5);arnPutar(K,'agijuk',p[0],0,p[2],[[.18,0],[.24,.1],[.27,.32],[.29,.38],[.0,.38]],{c:0xb08a50,c1:0xd0aa70,n:14,m:4,ur:2,vs:1,rata:1});if(i===1)for(let k=0;k<4;k++)K.geo('sinar',vnTs,[0xc8302a,0xf0c040][k%2],p[0]+(k-1.5)*.08,.4,p[2],.07,.07,.07)}
 for(let i=0;i<6;i++){const p=D(-2.6,.12+Math.floor(i/3)*.18,1.6+(i%3)*.2+(i>2?.1:0));K.geo('rklogam',_kbs,0x6a4a2a,p[0],p[1],p[2],1.1,.16,.16,0,a+Math.PI/2,0)}}
// menara batu kapur dari air: kaki terkikis ombak, badan menggelembung, puncak berhutan
function agMenara(K,x,z,s,j,X,lite){const h=(26+18*Math.sin(j*2.7+1))*s,r=(5+2*Math.sin(j*1.3))*s,c=[0xd8ccb4,0xc8bca4,0xe0d4bc][j%3];
 arnPutar(K,'rkbatu',x,-3,z,[[r*.72,0],[r*.66,2*s],[r*.86,4*s],[r,h*.3],[r*1.04,h*.55],[r*.94,h*.78],[r*1.06,h*.9],[r*.9,h*.97],[r*.4,h],[0,h+.3]],{c:gelap(c,.62),c1:c,fl:.07,nf:5,n:lite?10:16,m:lite?12:22,ur:3,vs:8,rata:1});
 for(let i=0;i<(lite?3:7);i++){const a=i*2.4+j,d=r*(.3+.45*(i%3)/2);daunA(K,x+Math.sin(a)*d,h-2.6+.6*Math.sin(i+j),z+Math.cos(a)*d,(2.4+1.1*Math.sin(i*1.7))*s,[0x3f8a3a,0x5aa044,0x2f7a4a][i%3])}
 for(let i=0;i<(lite?2:4);i++){const a=i*1.6+j*.7;K.geo('daun',DAUNK,0x4a9a44,x+Math.sin(a)*r*.98,h*(.4+.12*i),z+Math.cos(a)*r*.98,1.2*s,2.6*s,1.2*s)}}
// rumah rotan Pawana: bundar, atap kerucut ijuk, panggung kayu berkaki tinggi dan tangga
function agRotan(K,X,o,x,z,s,j,ar,ting=3.2){const r=2.6*s,y=ting*s,cc=[0xc8a060,0xb89050,0xd0a868][j%3],S=Math.sin(ar),C_=Math.cos(ar);
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;arnTab(K,'rklogam',0x6a4a2a,[[x+Math.sin(a)*r*.8,0,z+Math.cos(a)*r*.8,.16*s],[x+Math.sin(a)*r*.8,y,z+Math.cos(a)*r*.8,.14*s]],4,6)}
 arnPutar(K,'rkhalus',x,y,z,[[r*1.15,0],[r*1.15,.25*s],[0,.3*s]],{c:0x8a6a3a,c1:0x9a7a4a,n:20,m:3,rata:1});
 arnPutar(K,'rkkain',x,y+.3*s,z,[[r,0],[r*1.02,1.4*s],[r*.98,2.4*s]],{c:cc,c1:terang(cc,.2),n:22,m:6,ur:4,vs:2,rata:1});
 [[1.5,0,1.15,1.1],[1.18,.85,.82,1.0],[.86,1.75,.42,.9]].forEach(([a,h,b,k],i)=>arnPutar(K,'agijuk',x,y+(2.55+h)*s,z,[[r*a,-.18*s],[r*a*.98,.05*s],[r*(a*.6+b*.4),.5*s],[r*b,(1.2-i*.1)*s]],{c:gelap(0x8a7044,.7+.1*i),c1:0xc8a870,fl:.05,nf:23+i*4,pl:2,n:26,m:4,ur:6,vs:2.2,rata:1}));arnPutar(K,'agijuk',x,y+4.2*s,z,[[r*.45,0],[r*.3,.6*s],[.08,1.25*s],[0,1.35*s]],{c:0x8a7044,c1:0xb89a60,fl:.04,nf:30,n:30,m:5,ur:3,vs:1.5,rata:1});tor(K,'rklogam',0x5a3a20,x,y+4.25*s,z,r*.44,.06*s);
 tor(K,'rklogam',0xe0a526,x,y+2.62*s,z,r*1.42,.07*s);
 const p=[x+S*r*1.05,y+1.1*s,z+C_*r*1.05];K.geo('sinar',_kbs,0x2a1a10,p[0],p[1],p[2],1*s,1.7*s,.08,0,ar,0);X.lampu(K,o,x+S*(r+.9),y+2*s,z+C_*(r+.9),0xffb050,.18,4.5);
 for(let i=0;i<7;i++){const f=i/6;K.geo('rklogam',_kbs,0x7a5a34,x+S*(r+1+f*2.6*s),y*(1-f),z+C_*(r+1+f*2.6*s),1.1*s,.08,.3,0,ar,0)}
 [-1,1].forEach(e=>arnTab(K,'rklogam',0x5a3a20,[[x+S*(r+1)+C_*e*.6*s,y,z+C_*(r+1)-S*e*.6*s,.05],[x+S*(r+1+2.6*s)+C_*e*.6*s,0,z+C_*(r+1+2.6*s)-S*e*.6*s,.05]],3,4));K.bulat(x,z,r*1.2)}
// rumah panggung Ranu di tepi pulau: tiang kayu, dinding papan, atap pelana daun nipah
function agPanggung(K,X,o,x,z,s,j,ar){const L=5.2*s,W=3.8*s,y=1.6*s,S=Math.sin(ar),C_=Math.cos(ar),D=(a,h,d)=>[x+a*C_+d*S,h,z-a*S+d*C_],dc=[0x9a6a40,0x8a5a38,0xa87a4a][j%3];
 [[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1]].forEach(([a,b])=>{const p=D(a*L*.45,0,b*W*.45);arnTab(K,'rklogam',0x5a3a22,[[p[0],-2,p[2],.13*s],[p[0],y,p[2],.12*s]],3,6)});
 K.geo('rklogam',_kbs,0x8a6a44,x,y,z,L*1.12,.2*s,W*1.25,0,ar,0);
 [[0,W/2,L,0],[0,-W/2,L,0]].forEach(([a,b,l])=>{const p=D(a,y+1.2*s,b);K.geo('rkkain',_kbs,dc,p[0],p[1],p[2],l,2.2*s,.12,0,ar,0)});[-1,1].forEach(e=>{const p=D(e*L/2,y+1.2*s,0);K.geo('rkkain',_kbs,dc,p[0],p[1],p[2],.12,2.2*s,W,0,ar,0)});
 const t=y+2.3*s,R1=D(-L*.62,t,-W*.72),R2=D(L*.62,t,-W*.72),R3=D(L*.62,t+2*s,0),R4=D(-L*.62,t+2*s,0),R5=D(L*.62,t,W*.72),R6=D(-L*.62,t,W*.72);
 [[R1,R2,R3,R4],[R6,R4,R3,R5]].forEach((q,i)=>{K.muka('rkhalus',q,0x5a4428);K.muka('rkhalus',[...q].reverse(),0x4a3420)});
 // lima lapis rumbia di tiap sisi, tiap lapis menutupi lapis di bawahnya, lalu rumbai serat di tepi atap
 const sd=Math.atan2(2*s,W*.72),Ls=Math.hypot(2*s,W*.72);[-1,1].forEach(e=>{for(let k=0;k<5;k++){const f=(k+.5)/5,h=t+2*s*f+.08,d=-e*W*.72*(1-f),p=D(0,h,d);K.geo('agijuk',_kbs,[0xa08a58,0x907a4c,0xb09a68][(k+j)%3],p[0],p[1],p[2],L*1.26,.12,Ls/5*1.3,-e*sd,ar,0)}
  for(let k=0;k<Math.round(L*1.2/.35);k++){const u=-L*.62+k*.35+.17,p=D(u,t-.16-(k%3)*.05,-e*W*.74);K.geo('agijuk',_kbs,0x8a7448,p[0],p[1],p[2],.16,.34+(k%3)*.08,.05,-e*sd*.4,ar,0)}});
 {const p=D(0,t+2*s+.12,0);K.geo('agijuk',_kbs,0x6a5434,p[0],p[1],p[2],L*1.3,.22,.5,0,ar,0)}
 [-1,1].forEach(e=>{const a=D(e*L/2,y+2.3*s,-W/2),b=D(e*L/2,y+2.3*s,W/2),c=D(e*L/2,t+2*s-.1,0);K.muka('rkkain',[a,b,c],terang(dc,.1));K.muka('rkkain',[b,a,c],terang(dc,.1))});
 const p=D(0,y+1,W/2+.07);K.geo('sinar',_kbs,0x2a1a10,p[0],p[1],p[2],1.1*s,1.8*s,.06,0,ar,0);X.lampu(K,o,...D(L*.4,y+2,W/2+.4),0xffc070,.16,4);
 // kain tenun dijemur dan jala
 const q=D(-L*.75,y+1.4,W*.2);K.geo('rkkain',_kbs,[0x2f5a5e,0x7a2e2a,0xe0a526][j%3],q[0],q[1],q[2],.05,1.8,1.4,0,ar,0);K.bulat(x,z,Math.max(L,W)*.62)}
// perahu bercadik
function agPerahu(K,x,z,ar,j){const S=Math.sin(ar),C_=Math.cos(ar),D=(a,h,d)=>[x+a*C_+d*S,h,z-a*S+d*C_];K.geo('rklogam',vnTs,[0x7a4a2a,0x2f5a5e,0x8a2e24][j%3],x,-.25,z,.6,.45,3.2,0,ar,0);K.geo('rklogam',_kbs,0xc8a070,x,.08,z,.9,.06,4.6,0,ar,0);
 [-1,1].forEach(e=>{const p=D(e*2.2,-.35,0);K.geo('rklogam',vnTs,0xd8c8a0,p[0],p[1],p[2],.16,.16,2.4,0,ar,0);[-1,1].forEach(f=>{const a=D(0,.1,f*1.1),b=D(e*2.2,-.1,f*1.1);arnTab(K,'rklogam',0x6a4a2a,[[a[0],a[1],a[2],.04],[b[0],b[1],b[2],.04]],3,4)})})}
// pohon kelapa
function agKelapa(K,x,z,s,j){const a=j*1.9,h=7*s,P=[[x,0,z,.22*s],[x+Math.sin(a)*1.1*s,h*.5,z+Math.cos(a)*1.1*s,.18*s],[x+Math.sin(a)*2.4*s,h,z+Math.cos(a)*2.4*s,.14*s]];arnTab(K,'rklogam',0x7a6040,P,8,6);const t=P[2];
 for(let i=0;i<9;i++){const b=i/9*Math.PI*2+j,c=[0x4a9a3a,0x5aaa44,0x3f8a34][i%3];K.geo('daun',DAUNK,c,t[0]+Math.sin(b)*1.3*s,t[1]+.15*s,t[2]+Math.cos(b)*1.3*s,.42*s,.07*s,1.5*s,-.12,b,0);K.geo('daun',DAUNK,c,t[0]+Math.sin(b)*3.1*s,t[1]-.55*s,t[2]+Math.cos(b)*3.1*s,.36*s,.06*s,1.3*s,.42,b,0)}
 [0,1,2].forEach(i=>K.geo('rklogam',vnTs,0x6a4a24,t[0]+Math.sin(i*2.1)*.3,t[1]-.3,t[2]+Math.cos(i*2.1)*.3,.22*s,.24*s,.22*s));K.bulat(x,z,.4)}
// sarang Sembrani di lubang tebing, pintu ditutup tanah liat dengan celah
function agSarang(K,x,y,z,ar,j,X,o){const S=Math.sin(ar),C_=Math.cos(ar);K.geo('rkbatu',vnTs,0x2a2420,x+S*.2,y,z+C_*.2,2,2.4,.6,0,ar,0);K.geo('rkbatu',vnTs,0x9a7a5a,x+S*.5,y,z+C_*.5,1.6,2,.3,0,ar,0);K.geo('sinar',_kbs,0x1a1008,x+S*.66,y+.2,z+C_*.66,.2,1.2,.05,0,ar,0);if(j%2===0)X.lampu(K,o,x+S*.7,y-1.5,z+C_*.7,0xffb050,.1,2.2)}

/* ---------- warga: percakapan ---------- */
const AGO=[
 {k:'layang',id:'arga_layang',v:0,n:'Layang',r:'Anak Pawana, penunggang Kilap',s:.66,di_:'tiba',at:[-6,-2],ry:Math.PI/2,talk:rkT('Layang · Anak Pawana',{
  0:{x:[['"Kamu sampai juga! Selamat datang di planet <b>Arga</b>, di <b>Teluk Seribu Menara</b>! Kapalmu tadi dikawal Si Mega, ya? Ibuku bilang naga tua itu pamer kalau ada tamu."<br><em>(Di sampingnya, Sembrani muda bernama <b>Kilap</b> terbatuk dan mengeluarkan abu.)</em>','Kilap kenapa? 😟'],['"Kami tersesat di <b>Kabut Jelaga</b>, asap hitam dari utara. Di dalamnya Kilap tidak bisa mendengar siulanku. Sekarang dia batuk terus."<br>"Kata Bu Ijuk, Sembrani sembuh kalau makan <b>buah ara</b> yang matang. Ada <b>enam</b> pohon yang berbuah di pulau-pulau sekitar. Tolong aku, ya?"'+AGF+'burung <b>rangkong</b> makan banyak buah ara. Biji yang mereka sebarkan tumbuh menjadi pohon baru, jadi mereka dijuluki <b>petani hutan</b>.','🍇 Aku carikan buah ara']],act:0},
  2:{x:[['"Kilap sudah kenyang dan bersin-bersin bahagia! Terima kasih!"<br>"Sekarang temui <b>Ibu</b>, Ratu Kemuning, di <b>Sarang Pawana</b>, pulau menara di timur. Jangan takut, beliau galak hanya di menit pertama."','Siap! 🪶']],act:H=>{}}},
  (H,a)=>({x:a>8?['"Si Rukun bisa terbang DAN menyelam! Selam cemburu, aku juga sedikit."','"Angin baik! ... Kamu harus jawab <b>Ombak tenang</b>. Sekarang kami mengucapkannya berdua lagi."']:a>3?['"Kilap sudah terbang lagi. Dia ingin balapan dengan Paman Garang, tapi Paman tidak punya naga..."','"Orang Ranu itu lambat. ... Tapi Selam pandai menyelam. Sedikit."']:['"Kilap, jangan makan kerikil!"','"Lihat menara-menara itu! Dari atas punggung naga, laguna ini seperti ribuan cermin hijau."','"Pulau yang melayang di langit itu namanya <b>Pulau Awang</b>. Kata Mbah Gending, batunya penuh rongga berisi gas yang sangat ringan, jadi ia mengapung di udara. Itu cuma dongeng planet kami, ya!"'+AGF+'di Bumi ada batu yang bisa <b>mengapung di air</b>: <b>batu apung</b>. Batu dari gunung api ini penuh gelembung gas. Setelah letusan, batu apung kadang membentuk rakit raksasa yang hanyut di laut.'],t:'Angin baik! 🪶'}))},
 {k:'kemuning',id:'arga_kemuning',v:0,n:'Ratu Kemuning',r:'Pemimpin Suku Pawana',s:1.04,di_:'sarang',at:[-2,-8],talk:rkT('Ratu Kemuning · Pemimpin Pawana',{
  2:{awal:'"Jadi kamu yang menolong putriku. Orang dari tanah datar."<br>"Kami bangsa <b>Arga</b>. Telur naga kami hanya menetas kalau mendengar <b>Lagu Penetas</b> utuh. Tapi Suku Pawana hanya menyimpan separuhnya. Kamu tahu kenapa?"',pilih:[['Karena ada separuh yang hilang? 🤔','"Bukan hilang. <b>Dibawa pergi</b>. Separuh rendahnya milik <b>Suku Ranu</b> di laguna bawah."'],['Ceritakan, Ratu 🙏','"Empat puluh tahun lalu bangsa kami <b>terbelah dua</b> di Batu Sumpah. Pawana di atas, Ranu di bawah."']],
   x:[['"Sejak itu hampir tidak ada telur yang menetas. Naga-naga kami menua. Dan sekarang <b>Kabut Jelaga</b> datang dari utara."<br>"Kalau kamu ingin membantu, buktikan dulu kamu bisa terbang. Temui adikku, <b>Paman Garang</b>, di <b>Gerbang Angin</b>."','Aku ke Gerbang Angin! 🌬️']],act:2},
  8:{x:[['"Mbah Gending sudah memberitahumu? Telur itu ... <b>masih ada</b>?"<br><em>(Ratu Kemuning terdiam lama. Tongkatnya bergetar.)</em>','Ratu baik-baik saja? 💛'],['"Aku menyalahkan adikku empat puluh tahun. Ya, <b>Ki Sangga Riak</b> adalah adikku. Aku kira dia membiarkan telur itu tenggelam."<br>"Kalau ia mau datang ke Batu Sumpah, aku juga akan datang. Tapi bicaralah dulu dengannya. Dia lebih keras kepala daripada batu."','Aku bujuk Ki Sangga! 🌊']],act:H=>{}}},
  (H,a)=>({x:a>8?['"Angin baik, sahabat Teluk. Lagu Penetas kini dinyanyikan setiap purnama, oleh dua suku."','"Si Mega memaafkan semua orang. Naga memang lebih bijak daripada ratunya."']:['"Pelana Sembrani dianyam tanpa logam. Naga tidak boleh terluka karena kita."','"Bulu yang kau lihat di jubahku hanya dari bulu yang rontok sendiri. Tidak pernah dicabut."'+AGF+'rangkong dilindungi di Indonesia. Banyak rangkong terancam karena hutannya hilang dan diburu.'],t:'Angin baik, Ratu 🪶'}))},
 {k:'garang',id:'arga_garang',v:0,n:'Paman Garang',r:'Kepala penjaga langit',s:1.02,di_:'gerbang',at:[0,6],ry:Math.PI,talk:rkT('Paman Garang · Penjaga langit',{
  3:{x:[['"Orang tanah datar mau terbang? Ha. Naga memilih penunggangnya. Aku tahu. Aku juga tahu rasanya <b>tidak dipilih</b>."<br><em>(Tanduknya retak. Ia tidak punya naga.)</em>','Paman tidak punya naga? 😢'],['"Dulu punya. Dia pergi karena aku terlalu kasar. Sudahlah."<br>"Ratu meminjamkan <b>Si Mega</b> padamu. Kejar <b>Kilap</b> dan Layang melewati celah Gerbang Angin, dan tangkap cincin angin. Kalau dapat <b>enam belas</b>, kamu boleh turun ke laguna."','🐉 Naik Si Mega!']],act:'balap'}},
  (H,a)=>({x:a>8?['"Naga lamaku pulang tadi malam. Hinggap di sampingku, seperti tidak pernah pergi. Aku menangis. Jangan bilang siapa-siapa."']:a>6?['"Kamu menolongku keluar dari asap. ... Terima kasih. Aku akan minta maaf pada naga-naga."']:['"Penjaga langit tidak boleh tersenyum. Itu aturan yang aku buat sendiri."','"Celah ini namanya Gerbang Angin. Angin dari laut terjepit di sini, jadi kencang sekali."'],b:[['🐉 Balap lagi','balap',4]],t:'Siap, Paman 🫡'}))},
 {k:'selam',id:'arga_selam',v:1,n:'Selam',r:'Anak Ranu, penunggang Gelembung',s:.66,di_:'kampung',at:[8,-10],talk:rkT('Selam · Anak Ranu',{
  4:{x:[['"Kamu dari atas? Kamu menyelam dengan mata terbuka? Bagus. Orang langit biasanya menutup mata, lalu menabrak karang."<br><em>(Seekor anak Bahari gemuk bernama <b>Gelembung</b> meniup gelembung di kakinya.)</em>','Gelembung lucu sekali 😄'],['"Layang tidak mau turun ke sini? Biasa. Orang Pawana mengira kami malas."<br>"Kalau mau menolong, temui <b>Ayah</b>, Ki Sangga Riak, di dermaga. Beliau sedang gelisah karena Bahari tua tersesat di air yang menggelap."'+AGF+'pari manta bisa selebar <b>7 meter</b> dan punya otak terbesar di antara semua ikan.','🌊 Temui Ki Sangga']],act:4}},
  (H,a)=>({x:a>8?['"Ternyata Layang itu sepupuku. SEPUPU! Pantas dia menyebalkan seperti keluargaku."','"Ombak tenang! Eh, maksudku: Angin baik, Ombak tenang!"']:['"Aku memungut sampah dengan jaring kecil. Ombak membawanya dari jauh."','"Bahari tidak terbang, tapi bisa melompat. Itu hampir terbang, kan?"'+AGF+'pari manta kadang <b>melompat keluar dari air</b>. Belum ada yang tahu pasti alasannya.'],t:'Ombak tenang! 🌊'}))},
 {k:'sangga',id:'arga_sangga',v:1,n:'Ki Sangga Riak',r:'Pemimpin Suku Ranu',s:1.04,di_:'kampung',at:[-8,-16],talk:rkT('Ki Sangga Riak · Pemimpin Ranu',{
  5:{x:[['"Ombak tidak pernah terburu-buru, tetapi ia selalu sampai ke pantai. Kakakku tidak pernah mengerti itu."<br>"Air laguna menggelap karena abu dari utara. Bahari muda bingung arah. Kalau kau mau menolong, ambil <b>Insang Daun</b> ini dan tunggangi <b>Nini Mutiara</b>, Bahari tertua."','Insang Daun? 🍃'],['"Tempelkan di leher, kau bisa bernapas di air. Tangkap <b>mutiara cahaya</b> di sepanjang ombak, jauhi kayu hanyut. Bahari muda akan mengikuti cahayanya pulang."'+AGF+'pari manta mendatangi <b>stasiun pembersih</b> di terumbu, tempat ikan kecil memakan kotoran di kulitnya.','🌊 Selancar dengan Nini Mutiara']],act:'selancar'},
  8:{awal:'"Kakakku mau datang ke Batu Sumpah? Setelah empat puluh tahun?"<br>"... Mbah Gending sudah cerita soal telur itu. Tapi bagaimana aku bisa menghadap kakakku?"',pilih:[['"Kalian menjaga telur yang sama. Kalian di pihak yang sama sejak awal." 🥚','"... Pihak yang sama. Kalimatmu seperti ombak kecil yang menggerus batu besar."'],['"Layang dan Selam sudah bisa bekerja sama. Masa kalah sama anak-anak?" 😄','"Hah! Anak-anak memang selalu lebih dulu pintar."'],['"Lagu itu tidak bisa dinyanyikan setengah. Tolong, sekali ini saja." 🎶','"Separuh lagu adalah separuh rumah. Ya. Aku lelah tinggal di separuh rumah."']],
   x:[['"Baiklah. Tapi <b>Kabut Jelaga</b> sudah turun ke Batu Sumpah, mengincar suara kami. Telur tidak akan menetas di dalam asap."<br>"Padamkan bara di dalam kabut itu. Dua suku akan menjagamu dari langit dan dari air."','🔥 Padamkan Kabut Jelaga']],act:'jelaga'}},
  (H,a)=>({x:a>8?['"Angin baik, Kakak. Ombak tenang, Adik. Kami mengucapkannya bersama sekarang. Rasanya aneh, tapi enak."','"Nini Mutiara tersenyum terus sejak purnama. Bahari tua memang lambat tersenyum, tapi lama."']:['"Rumah panggung ini dibangun tanpa paku. Tiangnya kayu ulin, tahan air puluhan tahun."','"Kami tidak pernah menangkap ikan dengan bom. Bom memecah karang menjadi puing."'+AGF+'di Kepulauan Spermonde, Sulawesi, peneliti merekam lebih dari <b>8.000 ledakan bom ikan</b> setahun. Karang bisa pulih kalau pengeboman berhenti dan karang ditanam ulang.'],b:[['🌊 Selancar lagi','selancar',6]],t:'Ombak tenang, Ki 🌊'}))},
 {k:'gending',id:'arga_gending',v:2,n:'Mbah Gending',r:'Penjaga telur di air terjun',s:1,di_:'air',at:[0,20],talk:rkT('Mbah Gending · Penjaga telur',{
  7:{awal:'<em>(Di balik air terjun, seorang nenek bertanduk patah memukul gong kecil. Di belakangnya, sebutir telur besar berkilau samar.)</em><br>"Hihi. Akhirnya ada yang datang dari dua arah sekaligus. Kau sudah bertemu Pawana DAN Ranu."',pilih:[['Telur apa itu, Mbah? 🥚','"Itu <b>Telur Senandung</b>. Telur yang empat puluh tahun lalu dikira hilang di malam badai."'],['Mbah tinggal sendiri di sini? 🏞️','"Sendiri, ditemani telur ini. Aku menyanyikan Lagu Penetas utuh setiap malam. Sendirian."']],
   x:[['"Malam itu dua suku bertengkar memperebutkannya. Pawana bilang Ranu membiarkannya tenggelam. Ranu bilang Pawana menjatuhkannya. Padahal aku yang <b>menangkapnya</b> di air terjun ini."','Kenapa disembunyikan? 🤫'],['"Telur itu seperti anak kecil. Ia pura-pura tidur kalau orang dewasa bertengkar."<br>"Dan satu lagi: <b>Ratu Kemuning dan Ki Sangga Riak itu kakak-adik</b>. Layang dan Selam itu sepupu. Hihi, wajah mereka nanti pasti lucu."<br>"Pergilah ke Ratu dulu. Lalu ke Ki Sangga."','Ke Sarang Pawana! 🪶']],act:7}},
  (H,a)=>({x:a>8?['"Empat puluh tahun aku bernyanyi sendirian. Ternyata lagunya cuma butuh satu malam, asal dinyanyikan bersama."']:['"Air terjun ini satu-satunya tempat yang dipakai dua suku. Pawana minum di atas, Ranu mandi di bawah."','"Gong kecil ini nadanya rendah. Suling Pawana nadanya tinggi. Dua-duanya perlu."'],t:'Terima kasih, Mbah 🙏'}))},
 {k:'ijuk',id:'arga',v:0,n:'Bu Ijuk',r:'Penganyam pelana',s:.98,di_:'sarang',at:[14,8],talk:rkT('Bu Ijuk · Penganyam pelana',{},{x:['"Pelana yang baik itu seperti pelukan. Kencang, tapi tidak sakit."','"Buah ara? Sembrani suka yang merah tua. Yang hijau membuat mereka cegukan."','"Rotan untuk pelana diambil secukupnya. Hutan di puncak menara harus tetap lebat."'],t:'Anyamanmu bagus 🧺'})},
 {k:'cadik',id:'arga_pria',v:1,n:'Pak Cadik',r:'Tukang perahu',s:1,di_:'kampung',at:[16,10],ry:-Math.PI/2,talk:rkT('Pak Cadik · Tukang perahu',{},{x:['"Ikan asap ini tidak sombong. Ia rela diasap supaya kamu kenyang."','"Perahu bercadik tidak gampang terbalik. Cadiknya seperti tangan yang berpegangan pada laut."','"Kalau Kabut Jelaga lewat, semua perahu pulang. Bahari juga."'],t:'Hehe, sip! 🛶'})},
 {k:'siput',id:'arga',v:1,n:'Si Siput',r:'Anak Ranu yang takut tinggi',s:.56,di_:'lamun',at:[4,4],jalan:[[4,4],[-6,2],[-4,-8],[6,-6]],talk:rkT('Si Siput',{},(H,a)=>({x:a>8?['"Aku naik Si Rukun! Setinggi pohon kelapa! Aku TIDAK menangis. Sedikit saja."']:['"Aku ingin naik Sembrani sekali saja. Tapi tinggi itu menakutkan."','"Di Taman Lamun airnya dangkal. Anak Bahari belajar berenang di sini."'],t:'Kamu pasti bisa 💪'}))},
 {k:'penjaga',id:'arga_pria',v:0,n:'Penjaga Langit',r:'Prajurit Pawana',s:1,di_:'gerbang',at:[10,-4],talk:rkT('Penjaga Langit',{},{x:['"Paman Garang galak, tapi dia yang paling dulu menolong kalau ada naga jatuh."','"Angin di celah ini bisa melempar naga muda. Pegangan yang kuat!"'],t:'Angin baik! 🪶'})},
 {k:'nelayan',id:'arga_pria',v:1,n:'Nelayan Ranu',r:'Penjaga kolam naga',s:1,di_:'lamun',at:[-8,8],ry:Math.PI/2,talk:rkT('Nelayan Ranu',{},{x:['"Anak Bahari tidak boleh diberi makan sembarangan. Udang renik saja, jangan roti."','"Pola bintik di perut tiap Bahari berbeda, seperti sidik jari. Itu cara kami mengenali mereka."'],t:'Ombak tenang! 🌊'})},
 {k:'tebing',id:'arga',v:0,n:'Pemanjat Tebing',r:'Penjaga sarang',s:1,di_:'tebing',at:[0,8],talk:rkT('Pemanjat Tebing',{},{x:['"Saat mengeram, induk Sembrani menutup pintu sarang dengan tanah liat. Pasangannya menyuapinya lewat celah."'+AGF+'rangkong betina mengurung diri di lubang pohon saat bertelur, lalu rangkong jantan menyuapinya lewat celah sempit.','"Jangan berisik di dekat sarang. Induknya galak, lebih galak dari Paman Garang."'],t:'Aku pelan-pelan 🤫'})},
 {k:'gua',id:'arga',v:1,n:'Penjaga Gua',r:'Perawat Bahari tua',s:1,di_:'gua',at:[6,6],talk:rkT('Penjaga Gua',{},{x:['"Di Batu Bersih ini, ikan-ikan kecil membersihkan sisik Bahari tua. Bahari diam saja, seperti di salon."','"Cahaya biru di gua ini datang dari laut di bawah. Cantik, kan?"'],t:'Cantik sekali 💙'})},
 {k:'warga1',id:'arga',v:0,n:'Warga Pawana',r:'Pembawa buah ara',di_:'sarang',at:[8,-14],jalan:[[8,-14],[16,-2],[4,12],[-10,6],[-6,-12]],talk:rkT('Warga Pawana',{},{x:['"Angin baik! Mau buah ara? Eh, ini untuk naga. Kamu boleh satu."'],t:'Angin baik! 🪶'})},
 {k:'warga2',id:'arga_pria',v:1,n:'Warga Ranu',r:'Penjemur kain',di_:'kampung',at:[-14,6],jalan:[[-14,6],[0,14],[12,0],[0,-6]],talk:rkT('Warga Ranu',{},{x:['"Ombak tenang! Kain tenun ini kujemur dari pagi. Motifnya riak air, seperti corak di kulitku."'],t:'Ombak tenang! 🌊'})}];

/* ---------- kegiatan ---------- */
const agJalur=s=>{const a=s/60,R_=120+22*Math.sin(a*2.1);return[Math.sin(a)*R_,22+8*Math.sin(a*1.6+1),Math.cos(a)*R_-20]};
const agCincin=c=>{const g=new THREE.Group(),m=new THREE.Mesh(gget('agcin',()=>new THREE.TorusGeometry(1.2,.12,8,28)),new THREE.MeshBasicMaterial({color:c,fog:false}));g.add(m,glowS(c,4,.55));return g};
const agMutiara=()=>{const g=new THREE.Group(),m=new THREE.Mesh(vnTs,new THREE.MeshPhongMaterial({color:0xf8f4ff,emissive:0x5a7a8a,shininess:140,specular:0xffffff}));m.scale.setScalar(.55);g.add(m,glowS(0xbff4ff,3.6,.7));return g};
const agKayu=i=>{const g=new THREE.Group(),m=new THREE.Mesh(gget('agky',()=>new THREE.CylinderGeometry(.35,.4,3.4,8)),new THREE.MeshPhongMaterial({color:0x6a4a2a,shininess:4}));m.rotation.z=Math.PI/2;m.rotation.y=i;m.position.y=.2;g.add(m);return g};
const agBara=()=>{const g=new THREE.Group(),m=new THREE.Mesh(batuG(2),new THREE.MeshBasicMaterial({color:0xff5a1a}));m.scale.set(.6,.45,.6);m.position.y=.8;g.add(m,(s=>(s.position.y=1,s))(glowS(0xff7a2a,4,.9)));return g};
const agPuntung=()=>{const g=new THREE.Group(),m=new THREE.Mesh(gget('agpt',()=>new THREE.CylinderGeometry(.16,.16,1.2,10)),new THREE.MeshPhongMaterial({color:0xf4efe6}));m.rotation.z=Math.PI/2;m.position.y=.9;const u=new THREE.Mesh(gget('agpt2',()=>new THREE.CylinderGeometry(.17,.17,.4,10)),new THREE.MeshPhongMaterial({color:0xd98a3a}));u.rotation.z=Math.PI/2;u.position.set(-.7,.9,0);g.add(m,u,(s=>(s.position.set(.65,.9,0),s))(glowS(0xff5a1a,1.6,.9)));return g};
const agAsapG=()=>{const g=new THREE.Group();for(let i=0;i<4;i++){const m=new THREE.Mesh(vnTs,new THREE.MeshPhongMaterial({color:0x2a2a30,transparent:true,opacity:.85}));m.position.set(Math.sin(i*1.7)*.5,.9+i*.25,Math.cos(i*1.7)*.4);m.scale.setScalar(.6-.08*i);g.add(m)}g.add((s=>(s.position.y=1,s))(glowS(0xff4010,2.4,.6)));return g};
const agAnakBurung=()=>{const g=argRukun();g.scale.setScalar(.8);return g};
const AGM_={
 balap:rkTerbang({judul:'Balap Gerbang Angin!',ic:'🌬️',sat:'cincin angin',info:'kejar Layang dan Kilap',T:48,laju:24,x:13,yy:8,licin:3.8,ca:0xfff0b0,jalur:agJalur,
  kejar:()=>{const g=new THREE.Group(),n=argSembrani(2),l=rasBuat('arga_layang',{v:0});n.scale.setScalar(.5);l.scale.setScalar(.42);l.position.set(0,1.25,.75);n.add(l);g.add(n);g.userData.gerak=(t)=>{n.userData.gerak(t,1)};return g},
  tunggang:()=>{const k=argSembrani(1);k.scale.setScalar(.5);return k},duduk:[0,1.22,.75],nada:(H,i)=>agCincin([0xfff0b0,0xffd070,0xffffff][i%3]),kam:[11,3.6],
  tick(H,S){S.q&&S.q.userData.gerak&&S.q.userData.gerak(performance.now(),1)},
  cahaya(H){rkCahaya(0xbfe6f2,0xffffff,0x6a8a7a,.9,0xfff0d8,.95,140,600);sun.position.set(cam.position.x+40,cam.position.y+80,cam.position.z+30)},
  m:{a:3,b:16,k:170,x:.15,n:'Paman Garang · Penjaga langit',ok:'"... Kamu tidak jatuh. Si Mega juga tidak marah. Itu artinya naga suka padamu."<br>"Turunlah ke laguna. Cari <b>Selam</b> di <b>Kampung Ranu</b>, pulau rumah panggung di barat. Jangan bilang aku yang menyuruh."'}}),
 selancar:rkLari({judul:'Selancar Bahari!',ic:'🫧',sat:'mutiara cahaya',T:45,laju:30,lebar:15,ca:0xbff4ff,info:()=>' · jauhi kayu hanyut',y:(x,z)=>.9*Math.sin(z*.06+x*.04)+.6*Math.sin(z*.13-x*.07),miring:.03,
  bahan:()=>new THREE.MeshPhongMaterial({map:RKT.salju,color:0x127070,emissive:0x021c1e,shininess:70,specular:0x9adada,transparent:true,opacity:.95}),
  kendara(H){const g=argBahari(2);g.scale.setScalar(.46);g.rotation.y=Math.PI;const G=new THREE.Group();G.add(g);G.userData.gerak=t=>g.userData.gerak(t,1);H.bhr=g;return G},duduk:[0,.66,-.74],
  ambil:()=>agMutiara(),rintang:(H,i)=>agKayu(i),
  tick(H,S,d,dt,t){H.bhr&&H.bhr.userData.gerak(t,1)},
  cahaya(H){rkCahaya(0xbfe6f2,0xffffff,0x4a7a7a,.9,0xfff0d8,.9,80,300);sun.position.set(cam.position.x+20,cam.position.y+40,cam.position.z+50)},
  m:{a:5,b:16,k:170,x:.15,n:'Ki Sangga Riak · Pemimpin Ranu',ok:'"Bahari muda mengikuti cahaya mutiaramu pulang! Nini Mutiara bahkan tersenyum. Itu jarang."<br>"Tapi abu terus turun dari <b>Lembah Jelaga</b> di utara. Layang dan Selam sudah berangkat ke sana, dan kudengar Paman Garang juga. Susul mereka!"'}}),
 jelaga:rkMuncul({judul:'Padamkan Kabut Jelaga',cara:'Ketuk bara, puntung, dan gumpalan asap. Jangan ketuk anak naga!',ic:'🔥',sat:'bara',info:'jangan ketuk anak naga',T:45,maks:6,lama:2.2,naik:1.5,pusat:.9,nilai:[1,1,1,-1],peluang:[.32,.24,.24,.2],cb:[0xff7a2a,0xffffff,0x8a8a90,0x2fb6c0],
  titik:[[-7,0,-6],[-3.5,0,-7.4],[0,0,-8],[3.5,0,-7.4],[7,0,-6],[-5.4,0,-2.6],[-1.8,0,-3.8],[1.8,0,-3.8],[5.4,0,-2.6],[-3.4,0,.4],[0,0,-.4],[3.4,0,.4]],pemain:[1,0,4.6],kamera_:[[0,7.4,10.6],[0,1.2,-4]],
  arena:H=>{const g=new THREE.Group();g.add(rkAlas(tataM.rkbatu,40,(d,a)=>d<13?0:Math.pow((d-13)/27,1.4)*12+.5*Math.sin(a*7),(d,a)=>{const q=.5+.1*Math.sin(d*1.3+a*5);return[q*.7,q*.62,q*.6]},7,-3));
   const K=susunA(0,0);for(let i=0;i<14;i++){const a=i*.45+1.8,r=15+3*(i%3);arnTab(K,'rklogam',0x2a2420,[[Math.sin(a)*r,0,-3+Math.cos(a)*r,.35],[Math.sin(a)*r+.3,4+i%3,-3+Math.cos(a)*r,.2],[Math.sin(a)*r+.6,7+i%4,-3+Math.cos(a)*r,.06]],8,5)}const k=K.jadi(false);scene.remove(k);g.add(k);
   const tl=new THREE.Mesh(gget('agtl',()=>new THREE.SphereGeometry(1,20,14)),new THREE.MeshPhongMaterial({color:0xf4efe6,emissive:0x3a3a2a,shininess:90}));tl.scale.set(1.3,1.7,1.3);tl.position.set(0,1.7,-12);g.add(tl);H.agTl=tl;
   const ks=new THREE.Group();for(let i=0;i<16;i++){const m=new THREE.Mesh(vnTs,new THREE.MeshPhongMaterial({color:0x1e1e24,transparent:true,opacity:.6,depthWrite:false}));m.position.set(Math.sin(i*1.7)*7,7+Math.cos(i*2.3)*2,-12+Math.cos(i*1.1)*5);m.scale.setScalar(3+2*Math.sin(i));ks.add(m)}g.add(ks);H.agKs=ks;
   const ng=[argSembrani(0),argBahari(0)];ng[0].scale.setScalar(.45);ng[0].position.set(-9,6,-8);ng[1].scale.setScalar(.35);ng[1].position.set(10,0,-6);ng[1].rotation.y=-1;ng.forEach(n=>g.add(n));H.agNg=ng;return g},
  bentuk:[()=>agBara(),()=>agPuntung(),()=>agAsapG(),()=>agAnakBurung()],gaya:(g,q,t)=>{g.rotation.y=t/700+q.b[0];g.position.y+=.15*Math.sin(t/260+q.b[2])},saat:(H,q)=>{if(q.j===3)floatTxt('Itu anak naga! Jangan!','#ffc8c8')},
  detak(H,S,d,dt,t){const k=Math.min(1,AGM.s/18);H.agKs.children.forEach((m,i)=>{m.material.opacity=.6*(1-k);m.position.y=7+Math.sin(t/900+i)});H.agTl.material.emissive.setHex(k>.9?0x6a6a40:0x3a3a2a);H.agNg[0].userData.gerak(t,1);H.agNg[0].position.x=-9+3*Math.sin(t/1400);H.agNg[1].userData.gerak(t,1)},
  cahaya(){rkCahaya(0x3a3438,0xb8a8a0,0x3a2a28,.72,0xffc8a0,.6,30,150);sun.position.set(cam.position.x-16,cam.position.y+40,cam.position.z+16)},
  m:{selesai(H){const sk=AGM.s,lama=RS.rs.sk.jelaga||0;if(sk>lama)RS.rs.sk.jelaga=sk;rsave(true);const a=rmS(H).a,n='🔥 Kabut Jelaga';
   if(a===8&&sk>=16){SFX.magic();return say(n,`Kamu memadamkan <b>${sk} bara dan gumpalan asap</b>. Kabut Jelaga terurai menjadi abu biasa, lalu angin laut membawanya pergi.<br>Di Batu Sumpah, Ratu Kemuning turun dari punggung Si Mega. Ki Sangga Riak naik dari laguna. Mereka saling menatap lama.<br>"Angin baik," kata Ratu. "Ombak tenang," jawab Ki Sangga.`,[{t:'🎶 Nyanyikan Lagu Penetas!',p:1,f:()=>rmMain(H,'penetas')}])}
   if(a===8)return say(n,`Kamu memadamkan <b>${sk}</b>. Butuh 16. Kabutnya masih tebal, coba sekali lagi!`,[{t:'🔁 Coba lagi',p:1,f:()=>rmMain(H,'jelaga')},{t:'Istirahat dulu'}]);
   say(n,`Kamu memadamkan <b>${sk}</b>${sk>lama?'. <b>Rekor baru!</b> 🎉':`. Rekormu: ${RS.rs.sk.jelaga}.`}<br><b>${arHadiah(15)}</b>`,[{t:'🔁 Main lagi',f:()=>rmMain(H,'jelaga')},{t:'Sip!',p:1}])}}}),
 penetas:rkIrama({judul:'Lagu Penetas',ic:'🎶',sat:'nada',info:'suling Pawana dan gong Ranu',w:[0xffd070,0xffffff,0x2ec4b6],L:.5,dari:[0,7,-11],
  nada:[0,-1,2,-1,1,-1,0,-1,2,1,0,-1,2,-1,1,2,0,-1,1,-1,2,-1,1,0,-1,0,1,2,-1,2,1,0,-1,1,-1,0,-1,2,-1,1,2,1,0,-1,2,-1,0,-1],
  pad:H=>[[-3,2.2,AGI[1][1]+4],[0,2.6,AGI[1][1]+3.5],[3,2.2,AGI[1][1]+4]].map(([u,y,w])=>[H.c[0]+u,y,H.c[1]+w]),
  tick(H){const[x,z]=rmB(H,0,AGI[1][1]+11);pl.position.set(x,0,z);pl.rotation.y=Math.PI},kam(H,t){const[x,z]=rmB(H,0,AGI[1][1]+15.5);cam.position.set(x,4.2,z);cam.lookAt(x,2.4,z-14)},
  m:{selesai(H){const sk=AGM.s;if(rmS(H).a===8&&sk>=24){SFX.magic();return say('🥚 Telur Senandung','Retakan kecil muncul di kulit telur. Lalu satu lagi. Lalu ... <b>KRAK!</b>',[{t:'🐣 Lihat!',p:1,f:()=>rmMain(H,'pesta')}])}
   if(rmS(H).a===8)return say('🎶 Lagu Penetas',`Kamu memainkan <b>${sk} nada</b>. Butuh 24 supaya lagunya utuh. Ayo, sekali lagi bersama dua suku!`,[{t:'🔁 Coba lagi',p:1,f:()=>rmMain(H,'penetas')},{t:'Istirahat dulu'}]);
   say('🎶 Lagu Penetas',`Kamu memainkan <b>${sk} nada</b>. Dua suku bertepuk tangan.`,[{t:'Sip!',p:1}])}}}),
 pesta:rkAkhir({judul:'🐣 Telur Senandung menetas!',sub:'Dua suku bernyanyi bersama',L:.5,T:25,jeda:2,nada:[0,-1,2,-1,4,-1,2,-1,3,4,5,-1,4,2,0,-1,5,-1,7,-1,6,5,4,-1,2,3,4,-1,2,1,0,-1,5,6,7,-1,9,-1,7,5,4,2,0],
  tokoh:[['kemuning',-3,AGI[1][1]+3,0],['sangga',3,AGI[1][1]+3,0],['gending',0,AGI[1][1]+1.5,0],['layang',-6,AGI[1][1]+5,0],['selam',6,AGI[1][1]+5,0],['garang',-9,AGI[1][1]+6.5,0],['ijuk',9,AGI[1][1]+6.5,0]],pemain:[0,AGI[1][1]+11],arah:Math.PI,
  mulai(H){const g=AGX.rukun;if(g){g.visible=true;const[x,z]=rmB(H,0,AGI[1][1]+6.5);g.position.set(x,0,z);g.scale.setScalar(.01)}},
  tiap(H,q,i){const c=[0xffd070,0x2ec4b6,0xffffff,0xc8452b,0xf4efe6][q%5],a=i*2.4,[x,z]=rmB(H,AGI[1][0]+Math.sin(a)*18,AGI[1][1]+Math.cos(a)*18);burst(x,3+2*Math.sin(i),z,14,c,7)},
  tick(H,T){const g=AGX.rukun;if(g){const k=Math.min(1,Math.max(0,(T-6)/4));g.scale.setScalar(.01+k*1.2);g.userData.gerak(performance.now(),T>12?1:0)}const j=T<6?0:T<14?1:2;if(AGM.d.j!==j){AGM.d.j=j;if(j===1){arTeks('🐣 Si Rukun menetas!','Sayap berbulu dan sirip lebar');SFX.magic()}if(j===2){arTeks('🐉 Naga-naga pulang!','Telur di Tebing Sarang dan kolam naga ikut menetas');H.org.forEach(q=>q.tari=true)}}},
  kam(H,T){const[x,z]=rmB(H,0,AGI[1][1]+5),k=Math.min(1,T/25),e=k*k*(3-2*k),a=-.5+e*1.0;cam.position.set(x+Math.sin(a)*(11+8*e),3+6*e,z+Math.cos(a)*(11+8*e));cam.lookAt(x,1.8+2*e,z-2)},tutup(H){H.org.forEach(q=>q.tari=false)},
  selesai:rkTamat('arga',8,'🐣 Si Rukun lahir!','Telur Senandung menetas menjadi anak naga bersayap berbulu dan bersirip lebar. Namanya <b>Si Rukun</b>, dan ia menjawab siulanmu.<br>Malam itu telur-telur lain di Tebing Sarang dan kolam naga Kampung Ranu ikut menetas. Naga Paman Garang yang dulu pergi pulang dan hinggap di sampingnya.<br>Mbah Gending: "Empat puluh tahun aku bernyanyi sendirian. Ternyata lagunya cuma butuh satu malam, asal dinyanyikan bersama."','Sahabat Teluk Seribu Menara','Angin baik, ombak tenang! 🐉',false)})};

/* ---------- daftar wilayah ---------- */
const AGD=[['tiba','Panggung Tiba','Tempat kapal tamu mendarat dan Si Mega menunggu',0,178,17],['sumpah','Batu Sumpah','Batu terbelah tempat dua suku berpisah',0,78,15],['kampung','Kampung Ranu','Rumah panggung Suku Ranu di tepi laguna',-104,104,28],['lamun','Taman Lamun','Air dangkal tempat anak Bahari belajar berenang',-168,22,20],['gua','Gua Biru','Batu Bersih, tempat Bahari tua dibersihkan ikan',-126,-96,20],['air','Air Terjun Senandung','Air terjun dari puncak menara, rumah Mbah Gending',0,-28,24],['sarang','Sarang Pawana','Rumah rotan Suku Pawana di kaki menara',104,66,28],['tebing','Tebing Sarang','Lubang sarang Sembrani di dinding tebing',172,-26,19],['gerbang','Gerbang Angin','Celah sempit di antara dua menara',100,-118,20],['jelaga','Lembah Jelaga','Hutan yang terbakar, sarang Kabut Jelaga',-6,-182,28]];
const ARGA=wlDaftar({slot:12,id:'arga',nm:'Teluk Seribu Menara',ket:'laguna penunggang naga bangsa Arga (planet Arga)',ic:'🐉',planet:'arga',warna:0xffd070,
 sambut:'Laguna menara batu tempat bangsa Arga terbang dan menyelam bersama naganya',
 tamat:'Telur Senandung menetas, dua suku bernyanyi lagi',sahabat:'Sahabat Teluk Seribu Menara',
 tiba:[0,188,0],tp:[-9,184],kapal:[15,177],kapalN:'🐉 Si Mega',kapalX:'Si Mega menunduk dan mengajakmu naik. Ia terbang menembus awan, melewati Pulau Awang, sampai ke kapal <b>Nusantara</b>.',bentuk:'pulau',pulau:AGI,jembatan:AGJ,lb:2.2,
 distrik:AGD.map(([k,nm,ket,u,w,r])=>({k,nm,ket,u,w,r,bangun:(K,H,o,X)=>AGB[k]&&AGB[k](K,H,o,X)})),
 kubah:{a:[.30,.56,.88],b:[.55,.78,.94],c:[.86,.93,.96],L:[.35,.45,-.8],s:[1,.96,.86],r:.9992},
 cahaya:[0xbfe6f2,0xffffff,0x6a8a7a,.9,0xfff0d8,.95,140,620],matahari:[60,110,-40],
 lagu:{nada:[0,-1,2,-1,4,-1,-1,3,2,-1,0,-1,-1,-1,1,-1,2,-1,4,-1,5,-1,4,2,3,-1,2,-1,0,-1,-1,-1],skala:[0,200,500,700,1000],dasar:-100,L:.48},
 orang:AGO,
 cari:{1:{n:'Buah Ara Matang',verb:'Petik',btn:'PETIK',ic:'🍇',c:0xc8302a,jml:6,koin:240,pos:[[118,92],[184,-12],[-180,34],[14,88],[-122,126],[84,40]],jd:'🍇 Enam buah ara!',jx:'Kilap melahap buah ara satu per satu, lalu bersin keras sekali. Abu terakhir keluar dari hidungnya. Ia mengepakkan sayap dan berputar riang di atas Panggung Tiba.<br>Layang tertawa. "Kamu harus bertemu Ibu! Kembali ke sini dulu, ya."',jt:'Kembali ke Layang 🪶',
   buat(H,i){const G=new THREE.Group(),K=susunA(0,0);arnTab(K,'rklogam',0x6a4a2a,[[0,0,0,.18],[.3,1.4,0,.12],[.1,2.4,.2,.08]],6,6);daunA(K,0,2.6,0,1.3,0x3f8a3a);for(let k=0;k<5;k++)K.geo('sinar',vnTs,0x9a1a3a,Math.sin(k*1.3)*.7,2.2+Math.cos(k*2)*.3,Math.cos(k*1.3)*.7,.16,.18,.16);const g=K.jadi(false);scene.remove(g);G.add(g,(s=>(s.position.y=2.4,s))(glowS(0xff6080,3,.5)));return G}},
  6:{n:'Bara Jelaga',verb:'Padamkan',btn:'PADAMKAN',ic:'🔥',c:0xff7a2a,jml:5,koin:260,pos:[[-30,-176],[14,-208],[22,-160],[-24,-152],[-4,-214]],jd:'🔥 Lima bara padam!',jx:'Layang menebar biji dari punggung Kilap, Selam menyemburkan air dari Gelembung. Untuk pertama kalinya mereka bekerja sama, dan Lembah Jelaga berhenti berasap.<br>Di bara terakhir, kamu menarik <b>Paman Garang</b> keluar dari asap. Ia terbatuk dan menatapmu lama. "... Terima kasih."<br>Layang dan Selam berkata bersamaan: "Mbah Gending pasti tahu harus apa!"',jt:'Ke Air Terjun Senandung 🏞️',
   buat(H,i){const G=new THREE.Group();G.add(agBara());return G}}},
 langkah:[{n:'Sapa Layang di Panggung Tiba',di:'layang'},{n:'Petik enam buah ara untuk Kilap',hud:H=>`Buah ara ${wlSudah(H,1)}/6`,at:H=>wlDekat(H,1)},{n:'Temui Ratu Kemuning di Sarang Pawana',di:'kemuning'},{n:'Balap di Gerbang Angin bersama Paman Garang',di:'garang'},{n:'Temui Selam di Kampung Ranu',di:'selam'},{n:'Selancar Bahari bersama Ki Sangga Riak',di:'sangga'},{n:'Padamkan lima bara di Lembah Jelaga',hud:H=>`Bara padam ${wlSudah(H,6)}/5`,at:H=>wlDekat(H,6)},{n:'Dengar rahasia Mbah Gending di air terjun',di:'gending'},{n:'Satukan dua suku: bujuk Ratu, lalu Ki Sangga',di:'sangga'}],
 main:AGM_,
 hias:[
  {n:32,r:.6,s:[.8,1.25],buat:(K,x,z,s,j)=>agKelapa(K,x,z,s,j),di:(u,w)=>w>-140},
  {n:50,r:.8,s:[.6,1.3],buat:(K,x,z,s,j)=>{daunA(K,x,.6*s,z,1*s,[0x3f8a3a,0x5aa044,0x6aa848][j%3]);if(j%3===0)K.geo('sinar',vnTs,[0xff7a9a,0xffd070,0xffffff][j%3],x+.4,1.2*s,z,.14,.14,.14)},di:(u,w)=>w>-140},
  {n:30,r:1.4,s:[.6,1.4],buat:(K,x,z,s,j)=>K.geo('rkbatu',batuG(j%5).toNonIndexed(),[0xd8ccb4,0xb8ac94][j%2],x,.3*s,z,1.3*s,.8*s,1.1*s,0,j,0)},
  {n:28,r:.6,s:[.8,1.3],buat:(K,x,z,s,j)=>{arnTab(K,'rklogam',0x1e1a18,[[x,0,z,.25*s],[x+.2,3*s,z,.16*s],[x+.4,5*s,z+.2,.05*s]],6,5);if(j%2)arnTab(K,'rklogam',0x1e1a18,[[x+.2,2.6*s,z,.08*s],[x+1.2*s,3.4*s,z+.3,.03*s]],4,4)},di:(u,w)=>w<-150},
  {n:36,r:0,s:[.7,1.5],luar:90,buat:(K,x,z,s,j)=>agMenara(K,x,z,s,j),di:(u,w)=>agRuas(u,w)>16&&agTepi(u,w)>10}],
 peta:{bg:'#1a6a78',tanah:'#e0d4b0',tepi:'#ffffff',jembatan:'#c8a070',distrik:['#ffd070','#ffffff','#2ec4b6','#7ad8d0','#5ab8e0','#bfefff','#e0a526','#c8452b','#f0e0a0','#3a3438'],cari:'#ff6080'},
 pulauRupa(K,H,o,r,i){const pasir=i===9?0x5a5048:0xe8dcb8,rumput=i===9?0x3a3430:[0x6aa848,0x7ab050,0x5a9a44][i%3];
  arnPutar(K,'rkbatu',0,-3.4,0,[[r+5,0],[r+3.2,1.6],[r+1.2,2.9],[r+.2,3.38],[r,3.4]],{c:i===9?0x3a3430:0xc8b890,c1:pasir,n:56,m:10,rata:1});
  K.geo('rkbatu',new THREE.CircleGeometry(r+.2,56).rotateX(-Math.PI/2).toNonIndexed(),pasir,0,.01,0,1,1,1);K.geo('rkbatu',new THREE.CircleGeometry(r-4.5,48).rotateX(-Math.PI/2).toNonIndexed(),rumput,0,.03,0,1,1,1);
  for(let k=0;k<Math.round(r*.6);k++){const a=k*2.4+i,d=r+.8+Math.sin(k*1.7)*.8;K.geo('rkbatu',batuG(k%5).toNonIndexed(),i===9?0x2a2420:0xb8ac94,Math.sin(a)*d,-.4,Math.cos(a)*d,.8+.4*Math.sin(k),.5,.7,0,k,0)}},
 jembatanRupa(K,H,m,A,B_,ar,l){const n=Math.max(2,Math.round(l/1.1));for(let k=0;k<=n;k++){const f=k/n,s=Math.sin(f*Math.PI)*-.35;K.geo('rklogam',_kbs,[0xa8784a,0x986840][k%2],A[0]+(B_[0]-A[0])*f,.06+s,A[1]+(B_[1]-A[1])*f,4.2,.16,.9,0,ar,0)}
  [-1,1].forEach(e=>{const c=Math.cos(ar),S=Math.sin(ar),o=[c*e*2.1,-S*e*2.1],P=[];for(let k=0;k<=12;k++){const f=k/12;P.push([A[0]+(B_[0]-A[0])*f+o[0],1.1+Math.sin(f*Math.PI)*-.3,A[1]+(B_[1]-A[1])*f+o[1],.035])}arnTab(K,'rklogam',0x8a6a3a,P,24,4);for(let k=0;k<=n;k+=3){const f=k/n;arnTab(K,'rklogam',0x6a4a2a,[[A[0]+(B_[0]-A[0])*f+o[0],-.6,A[1]+(B_[1]-A[1])*f+o[1],.07],[A[0]+(B_[0]-A[0])*f+o[0],1.2+Math.sin(f*Math.PI)*-.3,A[1]+(B_[1]-A[1])*f+o[1],.06]],3,5)}})},
 lautan(H){agLaut(H)},
 bangun2(H,X){agBangun2(H,X)}});

/* ---------- isi tiap distrik ---------- */
const AGB={
 tiba(K,H,o,X){// panggung kayu tempat naga mendarat, papan nama, tiang bendera bulu
  arnPutar(K,'rklogam',0,0,-6,[[9,0],[9,.4],[8.6,.5],[0,.5]],{c:0x8a6a44,c1:0xa8845a,n:32,m:3,rata:1});K.bulat(0,-6,1);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;arnTab(K,'rklogam',0x6a4a2a,[[Math.sin(a)*9,0,-6+Math.cos(a)*9,.16],[Math.sin(a)*9,2.2,-6+Math.cos(a)*9,.12]],3,5);X.lampu(K,o,Math.sin(a)*9,2.4,-6+Math.cos(a)*9,0xffc070,.14,3)}
  papanB(K,'TELUK SERIBU MENARA','Rumah bangsa Arga',6,1.5,9,2.2,4,-.6,'#1a4a50','#fff8e0','#ffd070');[7.2,10.8].forEach(x=>{arnTab(K,'rklogam',0x6a4a2a,[[x,0,4+(x-9)*.55,.12],[x,2.9,4+(x-9)*.55,.1]],4,5);K.bulat(x,4+(x-9)*.55,.3)});
  agPerahu(K,-14,10,.5,0)},
 sumpah(K,H,o,X){// batu besar terbelah dua, lingkaran batu duduk
  [-1,1].forEach(s=>{K.geo('rkbatu',batuG(s>0?1:3).toNonIndexed(),0xc8bca4,s*3,2.6,-5,2.4,3.4,2.6,0,s*.3,s*.14);X.halang(o[0]+s*3,o[1]-5,2.4)});K.geo('sinar',_kbs,0xffe8a0,0,2.6,-5,.15,5,1.8);X.lampu(K,o,0,1,-5,0xfff0b0,0,6);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;K.geo('rkbatu',batuG(i%5).toNonIndexed(),0xc8bca4,Math.sin(a)*12,.3,Math.cos(a)*12,.8,.5,.8,0,i,0)}},
 kampung(K,H,o,X){// rumah panggung di tepi pulau menghadap laguna, dermaga, kolam naga
  [[22,24,-2.3],[-28,12,1.2],[-20,-22,2.4],[28,-14,-1.6],[4,32,-3.1],[-34,-8,1.6],[32,8,-1.9]].forEach(([x,z,ar],j)=>agPanggung(K,X,o,x,z,1.05,j,ar));
  for(let i=0;i<10;i++)K.geo('rklogam',_kbs,[0xa8784a,0x986840][i%2],2+i*1.1,.15,-38,1,.15,4.2,0,0,0);arnTab(K,'rklogam',0x5a3a22,[[2,-2,-40,.12],[2,.4,-40,.1]],3,5);agPerahu(K,14,-41,1.57,1);agPerahu(K,-8,-42,1.4,2);[[10,18,-.6],[-14,-2,1.1],[14,-6,2.2]].forEach(([x,z,a],j)=>agIsiDesa(K,x,z,a,j));
  rkPagar(K,H,o,6,16,a=>true,0x8a6a3a,0x6a4a2a,null,.9)},
 lamun(K,H,o,X){// kolam dangkal berpagar bambu, lamun, papan
  K.geo('rkkristal',new THREE.CircleGeometry(8,36).rotateX(-Math.PI/2).toNonIndexed(),0x6ad8d0,0,.06,0,1,1,1);for(let i=0;i<40;i++){const a=i*2.4,d=1+i*.17;K.geo('daun',DAUNK,0x3a8a5a,Math.sin(a)*d,.15,Math.cos(a)*d,.25,.6,.25)}rkPagar(K,H,o,8.5,24,a=>Math.abs(a-Math.PI)>.4,0x9a8a5a,0x7a6a4a,null,1);
  papanB(K,'TAMAN LAMUN','Kolam anak Bahari',4.6,1.2,0,1.8,11,0,'#1a4a50','#fff8e0','#7ad8d0')},
 gua(K,H,o,X){// mulut gua batu dengan cahaya biru, Batu Bersih
  arnPutar(K,'rkbatu',0,0,-8,[[12,0],[11,4],[9,8],[5,11],[0,12]],{c:0x8a8270,c1:0xc8bca4,fl:.12,nf:5,n:24,m:10,rata:1});X.halang(o[0],o[1]-8,11);K.geo('sinar',new THREE.CircleGeometry(4,24).toNonIndexed(),0x2a8ac8,0,3,3.4,1,1.2,1);X.lampu(K,o,0,2.6,4.6,0x5ad0ff,0,8);
  K.geo('rkbatu',batuG(2).toNonIndexed(),0xd8ccb4,8,.6,6,2,1,2);for(let i=0;i<8;i++)K.geo('sinar',vnTs,[0xffd070,0x7ad8d0][i%2],8+Math.sin(i)*1.6,1.6+i%2*.4,6+Math.cos(i)*1.6,.12,.1,.24)},
 air(K,H,o,X){// menara tertinggi dengan air terjun, kolam, gua Mbah Gending
  agMenara(K,0,-10,1.8,7,X);X.halang(o[0],o[1]-10,14);K.geo('rkkristal',new THREE.CircleGeometry(9,36).rotateX(-Math.PI/2).toNonIndexed(),0x7ae0e8,0,.05,4,1,1,1);
  K.geo('rkkristal',_kbs,0xd8f8ff,0,24,-1,4,48,.6);X.lampu(K,o,0,1,0,0xbff4ff,0,7);for(let i=0;i<6;i++)K.geo('sinar',vnTs,0xffffff,Math.sin(i*1.9)*3,.5,1+Math.cos(i*1.9)*2,1.2,.4,1);
  K.geo('rkbatu',batuG(4).toNonIndexed(),0xb8ac94,-6,.8,10,1.6,1,1.4)},
 sarang(K,H,o,X){// rumah rotan di kaki menara, panggung lepas landas
  agMenara(K,-14,-16,1.1,3,X);X.halang(o[0]-14,o[1]-16,7.5);[[-8,8,.4],[10,-4,-1]].forEach(([x,z,a],j)=>agIsiDesa(K,x,z,a,j+1));agMenara(K,18,-12,.9,5,X);X.halang(o[0]+18,o[1]-12,6);
  [[-22,6,.9,1.2],[20,10,1,-1.4],[0,18,1.05,3.1],[-6,-24,.85,0],[24,-28,.8,-.6]].forEach(([x,z,s,ar],j)=>agRotan(K,X,o,x,z,s,j,ar,3+j*.4));
  arnPutar(K,'rklogam',6,0,-2,[[5,0],[5,2.6],[4.6,2.8],[0,2.8]],{c:0x8a6a44,c1:0xa8845a,n:28,m:3,rata:1});K.bulat(6,-2,5);for(let i=0;i<6;i++){const f=i/5;K.geo('rklogam',_kbs,0x7a5a34,6,2.8*(1-f),3+f*4,1.6,.1,.6)}
  papanB(K,'SARANG PAWANA','Rumah Suku Pawana',4.8,1.2,-4,2,24,0,'#5a1e2a','#fff8e0','#ffd070')},
 tebing(K,H,o,X){// tebing tinggi berlubang sarang
  agMenara(K,6,-6,1.3,9,X);X.halang(o[0]+6,o[1]-6,9);for(let i=0;i<9;i++){const a=-1.2+i*.32,r=8.8,y=5+(i%3)*4.5;agSarang(K,6+Math.sin(a+Math.PI)*r,y,-6+Math.cos(a+Math.PI)*r,a+Math.PI,i,X,o)}},
 gerbang(K,H,o,X){// dua menara rapat membentuk celah
  agMenara(K,-12,-4,1.25,11,X);X.halang(o[0]-12,o[1]-4,8.5);agMenara(K,12,-6,1.2,12,X);X.halang(o[0]+12,o[1]-6,8);for(let i=0;i<5;i++){const y=6+i*5;tor(K,'sinar',0xfff0b0,0,y,-5,1.6,.06)}
  papanB(K,'GERBANG ANGIN','Celah tempat angin terjepit',4.6,1.2,6,2,12,-.4,'#3a3028','#fff8e0','#ffd070')},
 jelaga(K,H,o,X){// hutan terbakar, tanah abu, batu hitam
  K.geo('rkbatu',new THREE.CircleGeometry(30,40).rotateX(-Math.PI/2).toNonIndexed(),0x2a2624,0,.05,0,1,1,1);for(let i=0;i<14;i++){const a=i*2.3,d=8+i*1.4;arnTab(K,'rklogam',0x1a1614,[[Math.sin(a)*d,0,Math.cos(a)*d,.3],[Math.sin(a)*d+.3,4+i%3,Math.cos(a)*d,.18],[Math.sin(a)*d+.6,7+i%4,Math.cos(a)*d+.2,.05]],8,5);K.bulat(Math.sin(a)*d,Math.cos(a)*d,.4)}
  papanB(K,'LEMBAH JELAGA','Jangan bakar hutan',4.6,1.2,0,2,24,Math.PI,'#2a2420','#fff8e0','#ff7a2a')}};

/* ---------- laut, menara, naga, kabut ---------- */
function agLaut(H){const n=GFX.r||HEMAT?80:100,L=900,P=[],C=[],I=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=(i/n-.5)*L,w=(j/n-.5)*L,d=agTepi(u,w),k=halus(0,26,d),k2=halus(26,140,d);P.push(u,-.55,w);C.push(...campur(campur([.42,.82,.8],[.14,.6,.66],k),[.06,.34,.46],k2))}
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;I.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
 const m=new THREE.MeshPhongMaterial({vertexColors:true,shininess:140,specular:0xffffff,emissive:0x062a30});m.onBeforeCompile=s=>{s.uniforms.uT=H.agT={value:0};s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 wpA=modelMatrix*vec4(position,1.);transformed.y+=.12*sin(wpA.x*.18+uT*1.3)+.1*sin(wpA.z*.23-uT*1.1);');
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(normal+vec3(.08*sin(vViewPosition.x*1.7),0.,.08*cos(vViewPosition.z*1.9)));')};
 const q=new THREE.Mesh(g,m);q.receiveShadow=true;rkG(H,q);
 // buih putih di tepi tiap pulau
 AGI.forEach(([u,w,r],i)=>{const f=new THREE.Mesh(new THREE.RingGeometry(r+4.6,r+5.8,56).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.22,depthWrite:false}));f.position.y=-.45;rkG(H,f,u,w)});
 H.gerak.push((dt,t)=>{if(H.agT)H.agT.value=t/1000%1000})}
// Pulau Awang: pulau batu melayang dengan akar gantung, pohon, dan air terjun yang berubah menjadi kabut
const agTerjunM=()=>{const m=new THREE.ShaderMaterial({uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{uT:{value:0}}]),fog:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,
 vertexShader:'#include <fog_pars_vertex>\nvarying vec2 vU;void main(){vU=uv;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
 fragmentShader:'#include <fog_pars_fragment>\nuniform float uT;varying vec2 vU;float h(float x){return fract(sin(x*91.7)*4375.5);}\nvoid main(){float c=floor(vU.x*12.),s=.5+.5*sin(vU.y*34.+uT*(5.+3.*h(c))+h(c)*30.),tp=1.-abs(vU.x-.5)*2.;\nfloat a=(.3+.55*s*(.5+.5*h(c+3.)))*smoothstep(0.,.45,vU.y)*smoothstep(0.,.35,tp);gl_FragColor=vec4(mix(vec3(.80,.92,.96),vec3(1.),s),a);\n#include <fog_fragment>\n}'});return m};
const agKabutT=()=>AGX.kt||(AGX.kt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(240,250,255,.55)');g.addColorStop(1,'rgba(240,250,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})());
function agAwang(r,j,terjun,desa){const G=new THREE.Group(),K=susunA(0,0),h=r*(desa?.95:1.5+.4*Math.sin(j*1.7)),c=[0xd8ccb4,0xc8bca4,0xe0d4bc][j%3],nb=desa?1.5:1,hm=GFX.r||HEMAT;K.bulat=()=>{};
 // badan batu: lancip ke bawah, bergerigi seperti batu kapur
 arnPutar(K,'rkbatu',0,-h,0,[[0,0],[r*.18,h*.12],[r*.3,h*.3],[r*.52,h*.5],[r*.66,h*.62],[r*.84,h*.8],[r*.97,h*.93],[r*1.02,h],[r*.98,h+.4]],{c:gelap(c,.45),c1:c,fl:desa?.055:.14,nf:desa?13:7,pl:desa?1.5:3,n:desa?40:22,m:desa?34:26,ur:desa?6:3,vs:9,rata:1});
 arnPutar(K,'rkbatu',0,.35,0,desa?[[r*.93,-.3],[r*.92,.42],[r*.86,.5],[r*.4,.52],[0,.52]]:[[r*.93,-.3],[r*.9,.4],[r*.66,.9],[r*.3,1.15],[0,1.2]],{c:0x4a8a3a,c1:0x6aa848,fl:.03,nf:9,n:desa?40:22,m:6,rata:1});
 // akar dan sulur gantung
 for(let i=0;i<(desa?18:12);i++){const a=i*2.39+j,d=r*(.55+.4*((i*7)%5)/4),x=Math.sin(a)*d,z=Math.cos(a)*d,y0=-h*(1-d/r)*.9,L=4+((i*5+j)%7)*2.2;
  arnTab(K,'rklogam',[0x2f5a2a,0x4a6a30,0x3a3020][i%3],[[x,y0+.4,z,.2],[x*1.02,y0-L*.5,z*1.02,.12],[x*1.03+.3,y0-L,z*1.03,.04]],8,5)}
 // pohon, semak, dan kadang menara kecil di atasnya
 for(let i=0;i<(desa?7:7);i++){const a=i*2.1+j,d=r*(desa?.82+.1*(i%2):.15+.6*(i%4)/3);daunA(K,Math.sin(a)*d,1.1+1.4*(i%3),Math.cos(a)*d,(1.8+.9*(i%3))*(desa?1.5:r/18+.4),[0x3f8a3a,0x5aa044,0x2f7a4a][i%3])}
 for(let i=0;i<3;i++){const a=i*2.6+j*.9,d=r*(desa?.7:.55);agKelapa(K,Math.sin(a)*d,Math.cos(a)*d,.8+.2*(i%3),j+i)}
 if(desa){// Desa Awang Suku Pawana: rumah rotan berkaki di atas pulau, jalan papan, api unggun, bendera layang
  const X2={halang:()=>{},acak:Math.random,lampu:(K,o,x,y,z,c,s_=.2)=>K.geo('sinar',vnTs,c,x,y,z,s_,s_,s_)},n=desa;
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2+j,d=r*(.32+.18*(i%2));agRotan(K,X2,[0,0],Math.sin(a)*d,Math.cos(a)*d,1.6,i+j,a+Math.PI,1.4)}
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2+j,d=r*(.32+.18*(i%2));for(let k=0;k<8;k++){const f=k/8;K.geo('rklogam',_kbs,[0x9a7048,0x8a6040][k%2],Math.sin(a)*d*f,1.25,Math.cos(a)*d*f,1.6,.1,.5,0,a,0)}}
  K.geo('rkbatu',batuG(2).toNonIndexed(),0x5a5048,0,1.0,0,1.6,.4,1.6,0,0,0);K.geo('sinar',vnTs,0xff8a2a,0,1.5,0,.7,.9,.7);{const K2=susunA(0,0);K2.bulat=()=>{};[[r*.15,r*.12,.3],[-r*.2,r*.05,2],[r*.05,-r*.2,4]].slice(0,j<2&&!hm?3:1).forEach(([x,z,a],k)=>{agIsiDesa(K2,x,z,a,k+j);K2.geo('rklogam',_kbs,0x8a6a44,x,.01,z,6,.02,6,0,a,0)});AGX.isi=K2}
  for(let i=0;i<5;i++){const a=i*1.3+j,d=r*.9;arnTab(K,'rklogam',0x5a3a20,[[Math.sin(a)*d,1,Math.cos(a)*d,.12],[Math.sin(a)*d,9,Math.cos(a)*d,.08]],3,5);K.geo('rkkain',_kbs,[0xc8302a,0xe0a526,0x2f5a5e][i%3],Math.sin(a)*d+.9,8,Math.cos(a)*d,1.8,1.1,.05,0,a,0)}}
 else if(j%2===0)agMenara(K,r*.2,-r*.25,.32+.05*(j%3),j+5);
 const g=K.jadi(false);if(g.parent)g.parent.remove(g);G.add(g);
 if(AGX.isi){const g2=AGX.isi.jadi(false);if(g2.parent)g2.parent.remove(g2);g2.position.y=.86;G.add(g2);AGX.isi=null}
 if(desa&&j<2){
  for(let i=0;i<(hm?1:2);i++){const w=rasBuat(i%2?'arga_pria':'arga',{v:0});const a=i*1.6+j+.4,d=r*(.2+.08*i);w.position.set(Math.sin(a)*d,.87,Math.cos(a)*d);w.rotation.y=a+Math.PI;G.add(w);(G.userData.warga=G.userData.warga||[]).push(w)}}
 // air terjun dari tepi, jatuh lalu memudar menjadi kabut
 if(terjun){const a=j*1.3+.4,L=terjun,m=agTerjunM(),q=new THREE.Mesh(new THREE.PlaneGeometry(desa?6+r*.12:3+r*.2,L,1,1),m);q.position.set(Math.sin(a)*r*.99,.6-L/2,Math.cos(a)*r*.99);q.rotation.y=a;G.add(q);G.userData.terjun=m;
  const kb=new THREE.SpriteMaterial({map:agKabutT(),color:0xffffff,transparent:true,opacity:.6,depthWrite:false});for(let i=0;i<4;i++){const sp=new THREE.Sprite(kb);sp.scale.setScalar(7+i*3);sp.position.set(Math.sin(a)*(r+1+i),.6-L*(.82+i*.06),Math.cos(a)*(r+1+i));G.add(sp)}
  const kol=new THREE.Mesh(new THREE.CircleGeometry(r*.22,20).rotateX(-Math.PI/2),new THREE.MeshPhongMaterial({color:0x3aa8b0,shininess:120,specular:0xffffff}));kol.position.set(Math.sin(a)*r*.62,desa?.9:1.3,Math.cos(a)*r*.62);G.add(kol)}
 return G}
// u, w, tinggi, jari-jari, panjang air terjun
// tangga tali: [pulau, arah, jarak dari pusat]; ujung bawahnya di pulau Kampung Ranu dan Sarang Pawana
const AGTG=[[0,2.4,20],[1,-.55,26]];
// u, w, tinggi, jari-jari, panjang air terjun, jumlah rumah (pulau raksasa berdesa)
const AGW=[[-104,104,108,46,70,7],[120,40,98,50,64,8],[10,-150,126,58,84,6],[-162,-124,104,15,0],[18,-262,122,26,66],[224,58,92,19,50],[-232,64,78,23,0],[-124,236,112,15,58],[156,214,98,17,0],[-30,190,150,12,0]];
// pindah antara pantai dan Desa Awang lewat tangga tali (layar digelapkan sebentar)
function agNaik(x,z,y,yw){SFX.click();gelapkan(()=>{const p=pl.position;p.set(x,y+.05,z);vy=0;yaw=yw;pl.rotation.y=yw+Math.PI;cam.position.set(x+Math.sin(yw)*9,y+5,z+Math.cos(yw)*9);if(PET_ON){const o=petObj();if(o)o.g.position.set(x+1.2,y,z+1)}toast(y>1?'🪶 Desa Awang':'🏝️ Pantai Kampung Ranu',y>1?'Desa Suku Pawana di atas pulau melayang':'Kampung Suku Ranu di bawah Pulau Awang')},420)}
const AGWT=[['Bu Rinai','"Selamat datang di Desa Awang! Dari sini kami melihat seluruh teluk. Kalau angin kencang, rumah rotan kami berderit seperti bernyanyi."','Indah sekali 🪶'],
 ['Pak Ulur','"Tangga tali itu aku yang menganyam. Tiap pagi kami menurunkan keranjang berisi buah ara, dan Suku Ranu mengirim ikan ke atas."','Tukar-menukar 🧺'],
 ['Kak Jentik','"Jangan terlalu dekat ke tepi pulau, ya! Kalau jatuh, kamu akan mendarat di laguna. Basah, tapi tidak apa-apa."','Hati-hati 😄'],
 ['Mbok Lirih','"Dulu sebelum dua suku berselisih, ada jembatan angin dari desa ini ke Batu Sumpah. Semoga kita bisa membangunnya lagi."','Semoga 🙏']];
function agBangun2(H,X){const r=wlAcak(1212);
 // menara besar di kejauhan, di luar batas jalan
 {const K=susunA(...rmB(H,0,0));for(let i=0;i<26;i++){const a=i/26*Math.PI*2+.1,d=250+40*Math.sin(i*1.9);agMenara(K,Math.sin(a)*d,Math.cos(a)*d,1.6+.6*Math.sin(i*2.3),i,X,1)}rmPasang(H,K,0,0,900).traverse(o=>{if(o.isMesh)o.castShadow=false})}
 // naga: Si Mega dan Kilap di Panggung Tiba, Sembrani hinggap di menara Sarang, Bahari berenang di laguna, dua Sembrani terbang berputar
 const ng=[];const taruh=(g,u,w,y,ry)=>{rkG(H,g,u,w,y);g.rotation.y=ry;return g};
 const mega=taruh(argSembrani(1),12,170,.5,-.9);ng.push([mega,0]);H.agMega=mega;const kilap=taruh(argSembrani(2),-12,176,0,1.2);ng.push([kilap,0]);
 const rk=argRukun();rk.visible=false;taruh(rk,-4,182,0,0);AGX.rukun=rk;ng.push([rk,0]);
 [[118,52,0,2.2]].forEach(([u,w,y,ry])=>ng.push([taruh(argSembrani(0),u,w,y,ry),0]));
 const nini=taruh(argBahari(1),-104,58,-.3,.3);ng.push([nini,0]);
 const sw=[argBahari(0)],fl=[argSembrani(0,{lite:1})];sw.forEach(g=>rkG(H,g));fl.forEach(g=>rkG(H,g));
 // Pulau Awang melayang di langit
 const aw=AGW.map(([u,w,y,r_,L,ds],j)=>{const g=agAwang(r_,j,L,ds);rkG(H,g,u,w,y);g.traverse(o=>{if(o.isMesh)o.castShadow=false});g.rotation.y=j*.7;return[g,y,j]});
 // Desa Awang bisa diinjak: lantai khusus di atas pulau raksasa (groundAt), naik dan turun lewat tangga tali di pantai
 AGX.desa=AGW.filter(q=>q[5]).map(([u,w,y,r_])=>{const[x,z]=rmB(H,u,w);return{u,w,x,z,y:y+.86,r:r_}});
 AGTG.forEach(([k,a,d])=>{const D=AGX.desa[k],[X,Z]=rmB(H,D.u+Math.sin(a)*(d+1.6),D.w+Math.cos(a)*(d+1.6)),[X2,Z2]=rmB(H,D.u+Math.sin(a)*(D.r*.72),D.w+Math.cos(a)*(D.r*.72));
  BNO.push({name:'Tangga Desa Awang',verb:'Naik ',btn:'NAIK',x:X,z:Z,r:3.6,ada:()=>RMK.kini===H&&!AGM.on&&pl.position.y<6,talk:()=>agNaik(X2,Z2,D.y,a+Math.PI)});
  BNO.push({name:'Tangga ke Pantai',verb:'Turun ',btn:'TURUN',x:X2,z:Z2,r:3.2,ada:()=>RMK.kini===H&&!AGM.on&&pl.position.y>D.y-3,talk:()=>agNaik(X,Z,0,a)})});
 // warga Desa Awang: bicara hanya kalau pemain ada di atas pulau
 aw.forEach(([g,y,j])=>{const L=g.userData.warga;if(!L)return;const D=AGX.desa.find(q=>q.u===AGW[j][0]);L.forEach((w,i)=>{const T=AGWT[(j+i)%AGWT.length];
  BNO.push({name:T[0],verb:'Sapa ',btn:'SAPA',get x(){return g.position.x+w.position.x},get z(){return g.position.z+w.position.z},r:3.4,ada:()=>RMK.kini===H&&!AGM.on&&pl.position.y>D.y-3,talk:()=>say(T[0]+' · Desa Awang',T[1],[{t:T[2],p:1}])})})});
 // tali panjat dan keranjang angkut dari Desa Awang turun ke pantai Kampung Ranu: Suku Pawana tinggal di atas, Suku Ranu di bawah
 {const K=susunA(...rmB(H,0,0));AGTG.forEach(([k,a,d])=>{const[u,w,y]=AGW[k],x=u+Math.sin(a)*d,z=w+Math.cos(a)*d;[-1,1].forEach(e=>arnTab(K,'rklogam',0x6a4a2a,[[x+e*.6,y-14,z,.07],[x+e*.6,y*.5,z,.06],[x+e*.6,0,z,.06]],6,5));
  for(let k=0;k<Math.floor((y-14)/2.5);k++)K.geo('rklogam',_kbs,0x8a6a3a,x,1+k*2.5,z,1.5,.09,.12,0,a,0);arnPutar(K,'rkkain',x+2.2,y*.35,z,[[1.1,0],[1.3,1.2],[1.25,1.4]],{c:0xb89050,c1:0xd0a868,n:14,m:4,rata:1});arnTab(K,'rklogam',0x5a3a20,[[x+2.2,y*.35+1.4,z,.04],[x+2.2,y-14,z,.04]],3,4)});rmPasang(H,K,0,0,900)}
 // telur di gua air terjun
 {const t=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshPhongMaterial({color:0xf4efe6,emissive:0x4a4a30,shininess:100}));t.scale.set(1,1.35,1);t.position.y=1.35;const g=new THREE.Group();g.add(t,(s=>(s.position.y=1.4,s))(glowS(0xfff0b0,5,.5)));rkG(H,g,6,-14);H.agTelur=g}
 // Kabut Jelaga di atas Lembah Jelaga sampai cerita tamat
 {const L=[];for(let i=0;i<22;i++){const a=i*2.4,d=4+i*1.3;L.push([-6+Math.sin(a)*d,1+i%4,-182+Math.cos(a)*d,2.4])}H.agAsap=L;rkAsap(H,L,0x24242a,()=>[rmS(H).a<9?1.2:.02,.2]);const k=new THREE.Group();for(let i=0;i<10;i++){const s=glowS(0xff5a1a,3,.8);s.position.set(-6+Math.sin(i*2.1)*14,.6,-182+Math.cos(i*2.1)*14);k.add(s)}rkG(H,k);H.agBaraG=k}
 H.gerak.push((dt,t)=>{const a=rmS(H).a,u=t/1000;aw.forEach(([g,y,j])=>{if(!AGW[j][5])g.position.y=y+1.2*Math.sin(u*.25+j*1.9);g.rotation.y=j*.7+.03*Math.sin(u*.1+j);if(g.userData.terjun)g.userData.terjun.uniforms.uT.value=u%1000;if(g.userData.naga)g.userData.naga.userData.gerak(t,0);if(g.userData.warga)g.userData.warga.forEach(w=>w.userData.gerak&&w.userData.gerak(t,0,0))});
ng.forEach(([g])=>g.visible!==false&&g.userData.gerak&&g.userData.gerak(t,0));if(AGX.rukun)AGX.rukun.visible=a>8;H.agTelur.visible=a<=8;H.agBaraG.visible=a<9;
  sw.forEach((g,i)=>{const b=u*.05*(i?-1:1)+i*3,R_=60+20*i,x=Math.sin(b)*R_-40,z=Math.cos(b)*R_+40;const[X_,Z_]=rmB(H,x,z);g.position.set(X_,-.35+.25*Math.sin(u*.7+i),Z_);g.rotation.y=b+(i?-Math.PI/2:Math.PI/2);g.userData.gerak(t,0)});
  fl.forEach((g,i)=>{const b=u*.09*(i?1:-1)+i*2,R_=150+40*i,x=Math.sin(b)*R_,z=Math.cos(b)*R_;const[X_,Z_]=rmB(H,x,z);g.position.set(X_,40+12*Math.sin(u*.3+i),Z_);g.rotation.y=b+(i?Math.PI/2:-Math.PI/2);g.rotation.z=(i?-.25:.25);g.userData.gerak(t,1)})})}

/* ---------- planet Arga di Peta Galaksi: tata bintang sendiri, Bintang Sembrani ---------- */
ARGA.bumi=false;
EB_RUPA.arga=`vec3 d=arah();float n=fb(d*2.4+17.),n2=fb(d*16.+3.),n3=fb(d*55.+9.),e=n2*.7+n3*.45;
 vec3 laut=mix(vec3(.02,.14,.30),vec3(.08,.50,.58),smoothstep(.36,.56,n));laut=mix(laut,vec3(.42,.92,.82),smoothstep(.52,.66,n)*.9);
 float pl=smoothstep(.70,.72,e)*smoothstep(.47,.55,n);vec3 dr=mix(vec3(.90,.86,.70),vec3(.24,.58,.30),smoothstep(.72,.78,e));vec3 k=mix(laut,dr,pl);
 float aw=smoothstep(.58,.86,fb(d*3.4+vec3(5.,1.,8.))*.8+fb(d*11.)*.3)*.55;gl_FragColor=vec4(k,aw);`;
GXS.naga={n:'Bintang Sembrani',ik:'🐉',m:[150,24],des:'Rumah bangsa Arga. Planetnya laut toska dengan seribu menara batu dan pulau yang melayang.',
 W:{L:[.45,.5,-.74],sc:0xfff0d0,ms:19000,si:1.3,n:[0x0a4a5a,0x3a2a5a,0x9af0e0],sd:9.3,debu:0xbff4e8,lh:0x6ab0b8,lb:0x10302e,gx:'naga',
  planet:[{j:'arga',id:'arga',nm:'Arga',r:5000,p:[3800,-3400,18500],atm:0x7ae8f0,ak:1.15,aw:1,tebal:1.05,putarT:.002,fk:'Arga adalah planet cerita kita. Hampir seluruhnya laut dangkal, ditaburi ribuan pulau kecil dan menara batu. Bangsa Arga terbang dan menyelam bersama naga.'},
   {j:'bulan',id:'arga_bulan',nm:'Bulan Sarang',r:700,p:[-6200,1800,13000],ak:0,fk:'Bulan Sarang adalah bulan berbatu Arga. Dalam dongeng bangsa Arga, naga pertama menetas di sini.'}]}};
EBSK.gx_naga=GXS.naga.W;
GXDATANG.naga=[{t:'radio',s:'lintang',x:'Kita tiba di <b>Bintang Sembrani</b>. Planet biru kehijauan itu <b>Arga</b>, rumah bangsa penunggang naga. Dekati planetnya, lalu tekan tombol mendarat.'}];
{const f=konserTick;konserTick=function(dt,t){f(dt,t);if(!started)return;
 if(playing&&!RS.v293&&RS.intro&&RS.lv>1&&!dlgOpen&&!RMK.kini&&!EB.on){RS.v293=1;rsave();POPS.push(()=>say('🐉 BARU! Planet Arga','Ada tujuan baru di <b>🌌 Meja Rute</b> kapal Nusantara: planet <b>Arga</b> di tata bintang <b>Bintang Sembrani</b>.<br>Di sana bangsa Arga terbang dengan naga langit dan menyelam dengan naga laut, di bawah pulau-pulau batu yang melayang.<br><small>Butuh 🧭 Izin Jelajah.</small>',[{t:'Seru! 🐉',p:1}]))}}}
// lantai Desa Awang: dipakai hanya bila pemain sudah di atas pulau (y dekat lantainya), jadi pantai di bawahnya tetap biasa
{const f=groundAt;groundAt=function(x,z,y){const L=AGX.desa;if(L&&y!==undefined&&y>20&&RMK.kini===ARGA)for(const D of L){if(y>D.y-2.6&&(x-D.x)**2+(z-D.z)**2<(D.r*.88)**2)return D.y}return f(x,z,y)}}
Object.assign(window.__wl,{ARGA,AGX});
