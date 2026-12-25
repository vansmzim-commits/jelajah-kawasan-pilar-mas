/* =====================================================================
   CERITA DATARAN CANDRA v2.95 — Kak Candra (Pos Jelajah), Nenek Sasi (Kubah Fajar), papan pengetahuan, dan peta bintang.
   Sepuluh tempat masing-masing menyimpan satu kepingan peta bintang. Setelah lengkap, Nenek Sasi merakitnya
   dan rasi "Perahu Nusantara" menyala di langit Bulan. Tidak ada batas waktu dan tidak ada yang bisa kalah.
   Simpanan di RS.bl: j = bit kepingan (urutan LUK), q = bit kristal (LUQ), pb = 1 peta sudah dirakit, rb = waktu balap terbaik (detik).
   ===================================================================== */
for(const k of['j','q','pb','rb'])if(!Number.isFinite(RS.bl[k]))RS.bl[k]=0;
const luBit=n=>{let k=0;for(;n;n&=n-1)k++;return k},luJml=()=>luBit(RS.bl.j),luAda=k=>!!(RS.bl.j>>LUK.indexOf(k)&1);
const LUF={
 pos:['Berangkat dari sini','Bulan luasnya hampir sama dengan Benua Asia dikurangi Rusia, jadi masih banyak sekali yang belum dijelajahi. Tiang lampu hijau menunjukkan jalur dari tempat ke tempat, dan <b>tiang cahaya emas</b> menandai kepingan yang belum ditemukan.'],
 seimbang:['Mengapa batunya tidak roboh?','Di Bulan tidak ada angin dan hujan, dan gravitasinya hanya <b>seperenam</b> Bumi. Batu yang sudah diam bisa tetap di tempatnya selama jutaan tahun.'],
 purnama:['Gunung di tengah kawah','Saat batu antariksa yang sangat besar menabrak, tanah di tengahnya <b>memantul naik</b> lalu membeku menjadi gunung. Garis terang di sekeliling kawah adalah debu muda yang terlempar.'],
 tenang:['Pendaratan pertama','Manusia pertama kali mendarat di Bulan pada <b>20 Juli 1969</b> di Laut Tenang. "Laut" di Bulan bukan air, tetapi <b>dataran lava</b> yang sudah membeku. Pesawat di sini adalah tiruan untuk mengenangnya.'],
 palung:['Bekas sungai lava','Lembah berliku seperti ini dulu dialiri <b>lava</b>. Pada tahun 1971, astronot Apollo 15 mengunjungi lembah serupa bernama <b>Hadley</b>, naik mobil bulan.'],
 bangkai:['Kapal yang jatuh','Kapal induk Nox ini jatuh sebelum perdamaian. Sekarang Kaum Nox dan warga Luna Raya mengambil logamnya untuk <b>dipakai ulang</b>. Di antariksa pun, sampah harus dibereskan.'],
 gua:['Rumah di bawah tanah','Lorong ini terbentuk saat lava mengalir pergi dan atapnya membeku. Ilmuwan menemukan lubang di Bulan yang bagian teduhnya bersuhu sekitar <b>17 °C</b>, nyaman untuk manusia.'],
 teleskop:['Mendengar bintang','Teleskop radio mendengar gelombang yang tidak terlihat mata. Sisi jauh Bulan adalah tempat yang <b>paling sunyi</b>, karena badan Bulan menutupi siaran radio dari Bumi.'],
 puncak:['Hampir selalu siang','Di dekat kutub Bulan ada puncak yang kena sinar Matahari <b>hampir sepanjang tahun</b>. Tempat seperti itu cocok untuk panel surya.'],
 es:['Air di Bulan','Dasar kawah kutub tidak pernah kena sinar Matahari, jadi sangat dingin dan menyimpan <b>es air</b>. Pada tahun 2009 wahana LCROSS menabrak kawah Cabeus dan menemukan air di debunya.'],
 fajar:['Fajar sebulan sekali','Dari satu fajar ke fajar berikutnya di Bulan lamanya sekitar <b>29,5 hari Bumi</b>. Jadi matahari terbit di sini hanya sekitar sebulan sekali.']};

/* ---------- perjalanan cepat antar tempat yang sudah ditemukan ---------- */
const LUTB={pos:[0,12],seimbang:[-18,4],purnama:[9,10],tenang:[14,16],palung:[-48,0],bangkai:[-34,-10],gua:[-124,64],teleskop:[78,16],puncak:[6,6],es:[-58,-52],fajar:[0,20]};
function luKapsul(asal){const L=['pos',...LUK].filter(k=>k!==asal&&(k==='pos'||luAda(k)));say('🚀 Kapsul Lompat · '+LUN[asal][0],L.length?'Kapsul ini melompat ke tempat yang kepingannya sudah kamu temukan. Mau ke mana?':'Kapsul ini bisa melompat ke tempat yang kepingannya sudah ditemukan. Temukan dulu satu kepingan!',
 L.map((k,i)=>({t:LUN[k][2]+' '+LUN[k][0],p:!i,f:()=>{if(DRIVE||FLY||B)return;const[u,w]=[LUS[k][0]+LUTB[k][0],LUS[k][1]+LUTB[k][1]],q=blB(u,w);pindahL(q[0],q[1],Math.atan2(LUTB[k][0],LUTB[k][1]),LUN[k][2]+' '+LUN[k][0],LUN[k][1],luY(u,w,20))}})).concat([{t:'Tidak jadi',p:!L.length}]))}
const luJurnal=()=>say('📔 Jurnal Penjelajah',['Kepingan peta bintang: <b>'+luJml()+'/10</b> · Kristal: <b>'+luBit(RS.bl.q)+'/24</b>'+(RS.bl.rb?' · Balap terbaik: <b>'+RS.bl.rb.toFixed(1)+' dtk</b>':''),...LUK.map(k=>(luAda(k)?'✅ ':'⬜ ')+LUN[k][2]+' '+LUN[k][0])].join('<br>'),[{t:'Lanjut menjelajah!',p:1}]);

/* ---------- warga ---------- */
Object.assign(NPCAT,{candra:blB(LUS.pos[0]-3,LUS.pos[1]+3),sasi:blB(LUS.fajar[0]+4,LUS.fajar[1]+16)});
kNpc('candra','Kak Candra','Kepala Pos Jelajah',{shirt:0xf59e0b,pants:0x1f2937,hair:0x1c1410,sleeve:0xf59e0b},{scarf:0x22b8e6},()=>{const n='Kak Candra · Pos Jelajah',j=luJml();
 say(n,RS.bl.pb?'Peta bintangnya menyala! Dari sini pun <b>Perahu Nusantara</b> kelihatan. Dataran ini tetap terbuka untukmu kapan saja.':j?`Kamu sudah menemukan <b>${j} dari 10</b> kepingan. ${j<10?'Cari <b>tiang cahaya emas</b> berikutnya!':'Lengkap! Bawa ke <b>Nenek Sasi</b> di Kubah Fajar, ujung timur.'}`:'Selamat datang di <b>Dataran Candra</b>! Tanahnya jauh lebih luas dari kota. Dulu para perintis membuat <b>peta bintang</b>, lalu memecahnya menjadi <b>10 kepingan</b> dan menyimpannya di 10 tempat. Ikuti <b>tiang cahaya emas</b> untuk mencarinya!',
 [{t:'🚙 Cara memakai LXR-01',p:!j,f:()=>say(n,'<b>LXR-01 Moon Explorer X</b> ada di depan garasi. Dekati lalu tekan <b>Naik</b>.<br>🛞 Delapan rodanya bisa mendaki lereng. <b>GAS</b> untuk turbo, dan kalau lewat bibir kawah dengan kencang, mobilnya <b>melompat</b>!<br>🔵 Tombol <b>RAIL</b> (Spasi) menembakkan railgun untuk memecah <b>bongkah kristal</b> di depanmu.<br>🦾 Berhenti di samping kristal, dan <b>lengan robot</b> mengambilnya.<br>Kalau mobilnya tertinggal, tekan tombol <b>LXR</b> untuk memanggilnya.',[{t:'Siap! 🌕',p:1}])},
  {t:'🏁 Balap Kawah',f:()=>luBalapTawar()},{t:'📔 Jurnal',f:luJurnal},{t:'🚀 Kapsul Lompat',f:()=>luKapsul('pos')},{t:'Berangkat!',p:!!j}])});
kNpc('sasi','Nenek Sasi','Penjaga Kubah Fajar',{shirt:0x7c3aed,pants:0x312e81,hair:0xe5e7eb,sleeve:0x7c3aed},{scarf:0xffc46b},()=>luRakit());
{const n=KN.sasi,[x,z]=[n.g.position.x-BLC[0],n.g.position.z-BLC[1]];n.g.position.y=luH(x,z)+.06;KN.candra.g.position.y=.06}
function luRakit(){const n='Nenek Sasi · Kubah Fajar',j=luJml(),k=[{t:'🚀 Kapsul Lompat',f:()=>luKapsul('fajar')},{t:'📔 Jurnal',f:luJurnal}];
 if(RS.bl.pb)return say(n,'"Lihat ke langit, Nak. <b>Perahu Nusantara</b> berlayar lagi. Nenek moyang kita dulu menyeberangi lautan dengan membaca bintang. Sekarang kamu menyeberangi Bulan."',[{t:'Indah sekali, Nek 🌟',p:1},...k]);
 if(j<10)return say(n,`"Jauh sekali kamu berjalan sampai ke sini! Meja di belakang Nenek menunggu <b>10 kepingan</b> peta bintang. Kamu baru membawa <b>${j}</b>. Kalau sudah lengkap, langit akan menjawab."`,[{t:'Aku cari lagi, Nek!',p:1},...k]);
 say(n,'"Sepuluh kepingan... lengkap. Nenek sudah menunggu ini sejak kubah pertama dibangun. Letakkan di meja, lalu lihat ke atas."',[{t:'✨ Rakit peta bintang',p:1,f:()=>{if(RS.bl.pb)return;RS.bl.pb=1;rsave(true);SFX.win();SFX.magic();const q=blB(LUS.fajar[0],LUS.fajar[1]+14),y=luH(LUS.fajar[0],LUS.fajar[1]+14);for(let i=0;i<4;i++)setTimeout(()=>burst(q[0],y+2+i*2,q[1],24,[0xffd23f,0x7ff5e2,0xff8be0,0xffffff][i],6),i*260);luRasi&&luRasi();gainXP(blXp(.4));addKoin(5000);achCheck();setTimeout(()=>say('🌌 Rasi Perahu Nusantara menyala!','Garis emas menghubungkan bintang-bintang di atas kubah, membentuk <b>perahu bercadik</b> yang berlayar ke arah Bumi. Rasi ini sekarang selalu ada di langit Bulanmu.<br><br>🏅 Gelar: <b>Penjelajah Bulan</b><br>🪙 5.000 koin',[{t:'Lihat ke langit! 🌟',p:1,f:()=>{pitch=-.5}}]),1500)}},...k])}
var luRasi,luBalapTawar;// diisi hz_zzzzzzz_c_bulan_luas.js

/* ---------- papan pengetahuan dan kapsul ---------- */
const LUPN={pos:[8,6],seimbang:[-20,-4],purnama:[0,14],tenang:[8,20],palung:[-46,9],bangkai:[-38,0],gua:[-128,54],teleskop:[80,18],puncak:[-6,6],es:[-62,-46],fajar:[-9,18]};// letak papan
for(const k in LUPN){const[u,w]=[LUS[k][0]+LUPN[k][0],LUS[k][1]+LUPN[k][1]],[x,z]=blB(u,w);BNO.push({name:'Papan '+LUN[k][0],verb:'Baca ',btn:'BACA',x,z,r:3.2,ada:()=>BLN.siap,talk:()=>{SFX.click();const ada=k==='pos'||luAda(k);say(LUN[k][2]+' '+LUN[k][0],`<b>${LUF[k][0]}</b><br>${LUF[k][1]}`,[{t:'Wah! 🌙',p:1}].concat(ada?[{t:'🚀 Kapsul Lompat',f:()=>luKapsul(k)}]:[]))}})}
ACH.push(['candra5','Kaki Penjelajah','🧭','Temukan 5 kepingan peta bintang di Dataran Candra',()=>luJml()>=5],['candra','Penjelajah Bulan','🌌','Rakit peta bintang di Kubah Fajar',()=>RS.bl.pb===1],['kristal24','Ahli Batuan Bulan','💎','Kumpulkan semua 24 kristal Bulan',()=>luBit(RS.bl.q)>=24]);
MAGL.push(['Pos Jelajah','🚙',[LUS.pos[0]-2,LUS.pos[1]+12],0]);
