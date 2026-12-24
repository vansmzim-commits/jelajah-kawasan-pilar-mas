/* =====================================================================
   v1.0.0 — DUNIA RPG "KSATRIA KEBERSIHAN PILAR MAS"
   Level & XP, energi, koin bintang, senjata & armor, monster sampah,
   Kota Petualang (Balai Ksatria, Pandai Besi, Zirah Kencana, Menara Ajaib,
   Wisma Bintang, Arena), misi harian, kisah ksatria, prestasi, peti harta.
   ===================================================================== */
{
const RKEY='pilarmas-rpg-v1';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const rfresh=()=>({lv:1,xp:0,koin:0,en:100,sp:0,at:{kuat:0,tahan:0,lincah:0},own:[],up:{},eq:{w:null,helm:null,zirah:null,perisai:null,sepatu:null},
 pot:{kecil:1,besar:0},cos:[],cosOn:[],zones:[],talked:[],st:{star:0,mon:0,boss:0,swim:0,run:0,drive:0,fly:0,pet:0,jajan:0,chest:0,quiz:0,buy:0,forge:0,rest:0},
 ach:[],chests:[],story:0,daily:{d:'',q:[],bonus:false},streak:{last:'',n:0},snd:true,met:false,quizOk:0});
// v2.4: b bab-misi yang sedang dikerjakan (nomor langkah), p hitungan langkah, d catatan awal statistik
let RS;try{RS=JSON.parse(localStorage.getItem(RKEY))}catch(e){}
if(!RS||typeof RS.lv!=='number'){RS=rfresh();RS.v24=1}else{const f=rfresh();for(const k in f)if(RS[k]===undefined)RS[k]=f[k];for(const k in f.st)if(RS.st[k]===undefined)RS.st[k]=0;for(const k in f.eq)if(RS.eq[k]===undefined)RS.eq[k]=null}
let rsT=0;const rsave=(now)=>{if(now){try{localStorage.setItem(RKEY,JSON.stringify(RS))}catch(e){}rsT=0}else rsT=rsT||0.6};
window.__rflush=()=>{if(rsT)rsave(true)};window.__mulai=()=>started;window.__kabar=(a,b)=>toast(a,b); // dipakai AKUN (akun.js ada di luar blok game)

/* ---------- antrean pesan (toast tidak saling tindih) ---------- */
const TQ=[];let tqT=0;const rtoast=(t,s)=>{TQ.push([t,s])};
function tqUpdate(dt){tqT-=dt;if(tqT<=0&&TQ.length){const[t,s]=TQ.shift();toast(t,s);tqT=2.1}}

/* ---------- level ---------- */
const MAXLV=130,LVBULAN=100,ribu=n=>Math.round(n).toLocaleString('id-ID');
// v2.4: kebutuhan XP = jumlah monster selevel yang harus dikalahkan × XP monster selevel (Lv 1: 6 monster, Lv 20: 28, Lv 50: 75)
const xpMon=lv=>20+5.2*lv+0.46*lv*lv,xpNeed=lv=>Math.round((lv<100?5+lv+0.008*Math.min(60,lv)**2:62+(lv-100)*.6)*xpMon(lv)/10)*10;// v2.19: di Bulan (Lv 100+) sekitar 62-80 monster per level, karena sebagian besar XP datang dari misi dan robot RAKSA
// // di atas Lv 60 jumlah monster per level naik lebih landai (Lv 60: 94, Lv 99: 133)
// akun lama: level, koin, dan barang tidak diubah; isi batang XP disesuaikan supaya persentasenya tetap sama
if(!RS.v24){const lama=60+RS.lv*40+Math.max(0,RS.lv-29)*140;RS.xp=Math.floor(Math.min(0.99,Math.max(0,(RS.xp||0)/lama))*xpNeed(RS.lv));RS.v24=2;try{localStorage.setItem(RKEY,JSON.stringify(RS))}catch(e){}}
const TITLES=[[1,'Ksatria Pemula'],[3,'Penjelajah Cilik'],[5,'Penjaga Kebersihan'],[7,'Petualang Pemberani'],[9,'Ksatria Bintang'],[12,'Pahlawan Kawasan'],[15,'Ksatria Emas'],[20,'Legenda Pilar Mas'],[25,'Pelindung Agung'],[30,'Raja Ksatria Pilar Mas'],[35,'Penjelajah Seberang'],[40,'Penakluk Gurun'],[45,'Penjaga Puncak Salju'],[50,'Panglima Cahaya'],[55,'Penjinak Naga'],[60,'Kesatria Agung Dua Dunia'],[65,'Penapak Langit'],[70,'Sahabat Paus Awan'],[75,'Penunggang Badai'],[80,'Penakluk Petir'],[85,'Penjaga Reruntuhan'],[90,'Pewaris Emas Langit'],[95,'Pejalan Bintang'],[100,'Kaisar Kesatria Langit'],[105,'Penapak Bulan'],[110,'Pilot RAKSA'],[115,'Perisai Luna Raya'],[120,'Penakluk Kristal'],[125,'Cahaya Sisi Gelap'],[130,'Pelindung Dua Dunia dan Bulan']];
const title=(lv=RS.lv)=>{let t=TITLES[0][1];for(const[l,n]of TITLES)if(lv>=l)t=n;return t};

/* ---------- senjata & armor ---------- */
// t: jenis (w senjata, helm, zirah, perisai, sepatu); atk/def/spd; h: harga koin; lv: level minimal; tier: bahan
const EQ=[
 {id:'pedang-kayu',t:'w',n:'Pedang Kayu',ic:'🪵',atk:2,h:30,lv:1,d:'Pedang latihan dari kayu jati. Ringan dan aman.'},
 {id:'pedang-besi',t:'w',n:'Pedang Besi',ic:'🗡️',atk:5,h:120,lv:3,d:'Ditempa Pak Gatot. Tajam & mengilap.'},
 {id:'palu-pelangi',t:'w',n:'Palu Pelangi',ic:'🔨',atk:7,h:220,lv:5,stun:0.3,d:'30% membuat monster pusing (lewat 1 giliran).'},
 {id:'tongkat-bintang',t:'w',n:'Tongkat Sihir Bintang',ic:'🪄',atk:6,h:260,lv:6,magic:true,d:'Jurus Pintar & Sihir jadi 2× lebih kuat.'},
 {id:'pedang-kristal',t:'w',n:'Pedang Kristal Biru',ic:'💎',atk:10,h:420,lv:8,crit:0.25,d:'25% serangan kritis (2× lipat).'},
 {id:'pedang-cahaya',t:'w',n:'Pedang Cahaya Pilar Mas',ic:'🌟',atk:15,h:850,lv:12,crit:0.3,d:'Senjata legenda. Bersinar di malam hari.'},
 {id:'helm-kulit',t:'helm',n:'Helm Kulit',ic:'🪖',def:1,h:40,lv:1,d:'Topi kulit empuk untuk ksatria cilik.'},
 {id:'helm-besi',t:'helm',n:'Helm Besi',ic:'⛑️',def:3,h:150,lv:4,d:'Helm baja dengan pelindung hidung.'},
 {id:'helm-emas',t:'helm',n:'Helm Emas Ksatria',ic:'👑',def:5,h:380,lv:9,d:'Helm emas berjambul merah.'},
 {id:'rompi-kulit',t:'zirah',n:'Rompi Kulit',ic:'🦺',def:2,h:60,lv:1,d:'Rompi kulit cokelat bersabuk.'},
 {id:'zirah-besi',t:'zirah',n:'Zirah Besi',ic:'🛡',def:4,h:210,lv:4,d:'Baju zirah perak dengan bantalan bahu.'},
 {id:'zirah-emas',t:'zirah',n:'Zirah Emas Kencana',ic:'✨',def:7,h:480,lv:9,d:'Zirah emas berlambang bintang Pilar Mas.'},
 {id:'perisai-kayu',t:'perisai',n:'Perisai Kayu',ic:'🪵',def:2,blk:0.1,h:50,lv:2,d:'10% menangkis serangan.'},
 {id:'perisai-besi',t:'perisai',n:'Perisai Besi',ic:'🛡️',def:4,blk:0.18,h:190,lv:5,d:'18% menangkis serangan.'},
 {id:'perisai-naga',t:'perisai',n:'Perisai Naga Biru',ic:'🐉',def:6,blk:0.28,h:440,lv:9,d:'28% menangkis serangan.'},
 {id:'sepatu-bot',t:'sepatu',n:'Sepatu Bot Kulit',ic:'👢',def:1,spd:0.05,h:60,lv:2,d:'Lari 5% lebih cepat.'},
 {id:'sepatu-angin',t:'sepatu',n:'Sepatu Angin',ic:'🪽',def:2,spd:0.12,h:280,lv:6,d:'Lari 12% lebih cepat, hemat energi.'}];
const EQBY=Object.fromEntries(EQ.map(e=>[e.id,e]));
const SLOT={w:'Senjata',helm:'Helm',zirah:'Zirah',perisai:'Perisai',sepatu:'Sepatu'};
const upCost=(e,n)=>Math.round((25+e.h*(e.lv>=18?0.06:0.25))*(n+1)/5)*5; // biaya tempa +1
const MAXUP=5,maxUp=e=>e.lv>=18?10:MAXUP,batuUp=(e,n)=>n>=MAXUP?n-MAXUP+1:0; // perlengkapan Lv 18+ bisa sampai +10, tahap +6 ke atas butuh Batu Tempa
// harga jual: setengah dari harga beli ditambah koin tempa; setengah Batu Tempa juga kembali. Hadiah gratis tetap laku 10 koin
// nilai dan ringkasan perlengkapan dari sebuah simpanan, dipakai AKUN untuk membandingkan dua progres
window.__isiAlat=r=>{let v=0;const up=r.up||{},eq=r.eq||{};for(const id of r.own||[]){const e=EQBY[id];if(!e)continue;v+=e.h;for(let i=0;i<(up[id]||0);i++)v+=upCost(e,i)}
 return{v,t:['w','zirah','helm','perisai','sepatu'].map(k=>EQBY[eq[k]]).filter(Boolean).map(e=>e.n+(up[e.id]?' +'+up[e.id]:'')).join(', ')}};
const jualNilai=e=>{let k=e.h,b=0;for(let i=0;i<(RS.up[e.id]||0);i++){k+=upCost(e,i);b+=batuUp(e,i)}return{k:Math.max(10,Math.floor(k/2)),b:Math.floor(b/2)}};
// kostum (hanya hiasan)
const COS=[
 {id:'balon',n:'Balon Bintang',ic:'🎈',h:60,lv:1,d:'Balon emas yang ikut melayang.'},
 {id:'aura',n:'Aura Emas',ic:'💫',h:90,lv:3,d:'Cincin cahaya berputar di kaki.'},
 {id:'jejak',n:'Jejak Pelangi',ic:'🌈',h:160,lv:5,d:'Meninggalkan bintang warna-warni saat lari.'},
 {id:'sayap',n:'Sayap Peri',ic:'🧚',h:220,lv:7,d:'Sayap berkilau yang mengepak.'},
 {id:'jubah',n:'Jubah Pahlawan',ic:'🦸',h:0,lv:1,only:'Hadiah kisah: kalahkan Raja Gumpal',d:'Jubah merah berlambang bintang.'},
 {id:'mahkota',n:'Mahkota Bintang',ic:'👑',h:0,lv:1,only:'Hadiah: temukan semua peti harta',d:'Mahkota emas para penemu harta.'},
 {id:'aurasalju',n:'Aura Kristal Salju',ic:'❄️',h:0,lv:1,only:'Hadiah: kalahkan Yeti Styrofoam',d:'Cincin es berputar di kaki.'},
 {id:'sayapnaga',n:'Sayap Naga Api',ic:'🐲',h:0,lv:1,only:'Hadiah: kalahkan Raja Naga Bara',d:'Sayap naga merah menyala.'},
 {id:'auraemas',n:'Halo Matahari',ic:'🌞',h:0,lv:1,only:'Hadiah: kalahkan Kolosus Emas',d:'Cincin matahari berputar di kaki.'},
 {id:'sayapnebula',n:'Sayap Nebula',ic:'🌌',h:0,lv:1,only:'Hadiah: kalahkan Kaisar Naga Nebula',d:'Sayap naga bertabur cahaya bintang.'}]; // hanya boleh ditambah di akhir, paling banyak 10
const COSBY=Object.fromEntries(COS.map(c=>[c.id,c]));
const POT={kecil:{n:'Ramuan Kecil',ic:'🧪',en:40,h:15},besar:{n:'Ramuan Besar',ic:'⚗️',en:100,h:40},super:{n:'Ramuan Super',ic:'🏺',en:250,h:110,lv:20}};

/* ---------- statistik pemain ---------- */
// batas poin per keahlian mengikuti level: 20 sampai Lv 61, lalu +1 tiap 3 level (Lv 100: 33, Lv 130: 43), jadi semua poin selalu bisa dipakai
const atMax=(lv=RS.lv)=>Math.max(20,Math.ceil((lv-1)/3));
const eqOf=s=>RS.eq[s]?EQBY[RS.eq[s]]:null;
const enMax=()=>Math.round((100+RS.at.tahan*12+(RS.lv-1)*3)*(1+jobP('en')+setBonus()));
const atkV=()=>{const w=eqOf('w');return Math.round((2+Math.floor(RS.lv/2)+RS.at.kuat*2+(w?w.atk+(RS.up[w.id]||0):0))*(1+jobP('atk')+(RS.job?(jobM().m-1)*0.02:0)))};
const defV=()=>Math.round((['helm','zirah','perisai','sepatu'].reduce((s,k)=>{const e=eqOf(k);return s+(e?(e.def||0)+(RS.up[e.id]||0):0)},0)+Math.floor(RS.at.tahan/2))*(1+jobP('def')));
const critV=()=>((eqOf('w')||{}).crit||0)+jobP('crit'),blokV=()=>{const e=eqOf('perisai');return e?e.blk+jobP('blk'):0},hindarV=()=>0.1+RS.at.lincah*0.004+jobP('hindar');
const spdV=()=>1+Math.min(10,RS.at.lincah)*0.03+Math.max(0,Math.min(20,RS.at.lincah)-10)*0.01+Math.max(0,RS.at.lincah-20)*0.005+jobP('lari')+((eqOf('sepatu')||{}).spd||0);
const magV=()=>1.7+Math.min(20,RS.at.lincah)*0.18; // lari dan jangkauan ditahan setelah 20 poin supaya karakter tetap mudah dikendalikan

/* ---------- prestasi ---------- */
const ACH=[
 ['mulai','Petualangan Dimulai','🚩','Temui Kapten Raka',()=>RS.met],
 ['jelajah10','Penjelajah','🧭','Kunjungi 10 tempat',()=>RS.zones.length>=10],
 ['jelajah25','Kenal Semua Sudut','🗺️','Kunjungi 25 tempat',()=>RS.zones.length>=25],
 ['bintang50','Kolektor Bintang','⭐','Kumpulkan 50 bintang',()=>RS.st.star>=50],
 ['bintang250','Pemburu Bintang','🌠','Kumpulkan 250 bintang',()=>RS.st.star>=250],
 ['mon1','Pembersih Pemula','🧹','Kalahkan 1 monster sampah',()=>RS.st.mon>=1],
 ['mon25','Pahlawan Kebersihan','♻️','Kalahkan 25 monster sampah',()=>RS.st.mon>=25],
 ['mon100','Pasukan Bumi Bersih','🌍','Kalahkan 100 monster sampah',()=>RS.st.mon>=100],
 ['boss','Penakluk Raja Gumpal','🏆','Kalahkan Raja Gumpal',()=>RS.st.boss>=1],
 ['duta','Duta Kawasan','🎖️','Selesaikan 5 misi divisi',()=>MIS.every(m=>ST[m.id].s===2)],
 ['renang','Ikan Kecil','🐟','Berenang total 60 detik',()=>RS.st.swim>=60],
 ['sopir','Sopir Cilik','🚙','Kendarai mobil apa saja',()=>RS.st.drive>=1],
 ['pilot','Pilot Muda','🚁','Terbangkan helikopter',()=>RS.st.fly>=1],
 ['mochi','Sahabat Mochi','🐱','Elus Mochi 5 kali',()=>RS.st.pet>=5],
 ['peti3','Pemburu Harta','🗝️','Buka 3 peti harta',()=>RS.chests.length>=3],
 ['petiAll','Raja Harta Karun','💰','Buka semua peti harta',()=>RS.chests.length>=CHESTS.length],
 ['pintar','Si Pintar','💡','Jawab benar 10 Jurus Pintar',()=>RS.quizOk>=10],
 ['tempa','Ahli Tempa','⚒️','Tempa senjata sampai +3',()=>Object.values(RS.up).some(v=>v>=3)],
 ['lengkap','Ksatria Lengkap','🛡️','Pakai senjata, helm, zirah, perisai & sepatu',()=>Object.values(RS.eq).every(v=>v)],
 ['lv5','Naik Level 5','5️⃣','Capai level 5',()=>RS.lv>=5],
 ['lv10','Naik Level 10','🔟','Capai level 10',()=>RS.lv>=10],
 ['lv20','Naik Level 20','💯','Capai level 20',()=>RS.lv>=20],
 ['harian','Rajin Setiap Hari','📅','Selesaikan semua misi harian',()=>RS.daily.bonus],
 ['streak7','Seminggu Penuh','🔥','Main 7 hari berturut-turut',()=>RS.streak.n>=7]];
let achReady=false;
function achCheck(){if(!achReady)return;for(const[id,n,ic,d,f]of ACH){if(RS.ach.includes(id))continue;let ok=false;try{ok=f()}catch(e){}
 if(ok){RS.ach.push(id);RS.koin+=20;rtoast('Prestasi baru! '+ic,n+' · +20 koin, +30 XP');gainXP(30,true);rsave()}}}

/* ---------- XP & level ---------- */
let FXL=null;// efek naik level (dibuat di bagian efek)
function gainXP(n,quiet){if(RS.lv>=MAXLV){RS.xp=0;return}RS.xp+=Math.round(n);if(!quiet)floatTxt('+'+Math.round(n)+' XP','#9fe3ff');
 let up=false;while(RS.lv<MAXLV&&RS.xp>=xpNeed(RS.lv)){RS.xp-=xpNeed(RS.lv);RS.lv++;RS.sp++;up=true;RS.koin+=RS.lv*5}
 if(up){RS.en=enMax();SFX.lvl();FXL&&FXL.play();
  const un=[...EQ,...COS].filter(e=>e.lv===RS.lv&&!e.only&&!(e.job&&(e.job!==RS.job||!e.h))).map(e=>e.n);
  rtoast('⭐ NAIK LEVEL '+RS.lv+'!',title()+' · +1 poin keahlian · +'+RS.lv*5+' koin');
  if(un.length)rtoast('Barang baru di toko!',un.join(', '));
  if(RS.lv===6)rtoast('⚠️ Raja Gumpal muncul!','Tantang dia di Arena Kota Petualang');
  storyCheck()}
 rsave();achCheck();hudR()}
function addKoin(n,quiet){RS.koin+=n;if(!quiet)floatTxt('+'+n+' 🪙','#ffd23f');rsave();hudR()}
function addEn(n){RS.en=Math.max(0,Math.min(enMax(),RS.en+n));hudR()}
