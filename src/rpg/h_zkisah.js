/* =====================================================================
   ALUR MISI v2.4 — 14 bab berurutan dari Level 1 sampai 100, dengan
   penunjuk jalan (jejak panah di tanah, cahaya di tujuan, titik di peta)
   dan halaman Panduan. RS.al = {i: langkah, p: hitungan, b: catatan awal}
   ===================================================================== */
const BAB=[
 {n:'Ksatria Baru',ic:'🌱',a:1,z:5,c:'Sampah di Ladang Liar berubah jadi monster! Temui <b>Kapten Raka</b> dan belajar cara bertarung.'},
 {n:'Jalan Kesatria',ic:'🗡️',a:5,z:10,c:'Kamu sudah pandai bertarung. Sekarang pilih <b>job</b>, tempa senjatamu, lalu hadapi <b>Raja Gumpal</b> di Arena.'},
 {n:'Rahasia Taman Botol',ic:'🍾',a:10,z:14,c:'Pecahan kaca berserakan di halaman Cafe & Resto. Seorang <b>Ketua</b> memimpin mereka. Jangan datang sendirian!'},
 {n:'Badai Ratu Plastik',ic:'👑',a:14,z:18,c:'Kantong plastik beterbangan dari <b>Rawa Plastik</b>. Perkuat dirimu di Lorong Kardus, lalu kalahkan Ratu Plastik.'},
 {n:'Naga dari Rawa Oli',ic:'🐉',a:18,z:22,c:'Air sungai menghitam. <b>Naga Limbah</b> bangun di Lembah Limbah. Kamu butuh perlengkapan Level 18 dan party.'},
 {n:'Benteng Asap',ic:'🏭',a:22,z:27,c:'Langit kawasan tertutup asap. Kumpulkan kekuatan di Bukit Asap untuk melawan <b>Kaisar Asap</b>.'},
 {n:'Hutan Kristal',ic:'🌳',a:27,z:33,c:'Gerbang Seberang terbuka! Temui <b>Ki Jagat</b> di Desa Cahaya, lalu bebaskan hutan dari Ratu Jaring Nilon.'},
 {n:'Gurun Rongsok',ic:'🏜️',a:33,z:41,c:'Besi tua hidup kembali di padang pasir. <b>Raksasa Rongsok</b> menunggu di bentengnya.'},
 {n:'Puncak Salju',ic:'🏔️',a:41,z:50,c:'Badai styrofoam menutupi gunung. Hanya party yang kompak bisa mengalahkan <b>Yeti Styrofoam</b>.'},
 {n:'Kawah Bara',ic:'🌋',a:50,z:60,c:'<b>Raja Naga Bara</b> adalah musuh terkuat di dua dunia. Setelah ia kalah, jalan ke langit akan terbuka.'},
 {n:'Pulau di Atas Awan',ic:'🌸',a:60,z:70,c:'Sebuah pulau melayang di atas Desa Cahaya! Masuk lewat <b>Gerbang Langit</b>, lalu tolong <b>Paus Plastik</b> yang tersesat di lautan awan.'},
 {n:'Badai Lembah Petir',ic:'🌩️',a:70,z:80,c:'Kilat tidak pernah berhenti di lembah kristal. Penyebabnya <b>Kraken Kabel</b>, yang menyedot seluruh listrik pulau.'},
 {n:'Kota Emas yang Hilang',ic:'🏛️',a:80,z:90,c:'Patung-patung kuno bergerak sendiri. Di Kuil Matahari, <b>Kolosus Emas</b> menjaga harta seribu tahun.'},
 {n:'Kaisar Naga Nebula',ic:'👑',a:90,z:100,c:'Bab terakhir. Lewati Rimba Bintang, lalu hadapi <b>Kaisar Naga Nebula</b> di istananya. Kumpulkan party terkuatmu!'}];
// B bunuh · L level · S statistik (dihitung sejak langkah dimulai) · K musuh besar (sekali menang cukup)
const KISAH=[];{let bab=0;const T=(lv,t,n,d,o)=>KISAH.push(Object.assign({bab,lv,t,n,d,g:1},o));
 const B_=(lv,m,g,d)=>T(lv,'bunuh',`Kalahkan ${g} ${MT[m].n}`,`📍 ${diMana(m)}. ${d||'Ikuti panah emas di tanah, dekati monster, lalu tekan LAWAN.'}`,{v:m,g});
 const L_=(lv,d)=>T(lv,'lv','Capai Level '+lv,d||'Lanjutkan berburu di tempat yang ditunjuk panah. Ambil juga 🎯 buruan dan misi harian supaya lebih cepat.',{v:lv,g:lv,kecil:1});
 const S_=(lv,s,g,n,d,o)=>T(lv,'stat',n,d,Object.assign({v:s,g},o));
 const K_=(lv,m)=>{const d=MT[m];T(lv,'boss','Kalahkan '+d.n,`${d.ket?'👑 Penjaga':'👑 Boss di'} ${d.ket?HUNT[+m.slice(1)].nm:m==='raja'?'Arena Ksatria':TIERB.find(x=>x.t===m).nm}. Untuk ${d.party} ksatria: panggil teman, atau ajak Ksatria Bantuan.`,{v:m,besar:d.ket?2:4})};
 T(1,'met','Temui Kapten Raka di Balai Ksatria','Ikuti panah emas ke Kota Petualang, di utara Kolam Dewasa. Dekati Kapten Raka lalu tekan Bicara.',{to:()=>KN.raka,rw:'Pedang Kayu + Rompi Kulit'});
 B_(1,'boneka',1,'Belajar bertarung tanpa takut kalah. Coba ⚔️ Serang, 💦 Semprot, dan 💡 Jurus Pintar.');B_(1,'gumpal',4);
 S_(2,'star',10,'Kumpulkan 10 bintang emas','Bintang emas melayang di jalan dan taman. Sentuh untuk mengambilnya.',{to:()=>dekatB()});
 S_(2,'buy',1,'Beli barang di toko','Pandai Besi menjual senjata, Zirah Kencana menjual armor. Barang bagus membuat pertarungan lebih mudah.',{to:()=>KN.gatot,k:60});
 T(2,'poin','Pakai 1 poin keahlian','Setiap naik level kamu dapat 1 poin. Buka menu Karakter, lalu tekan +1. Untuk pemula, Kekuatan paling terasa.',{tab:'profil'});
 B_(3,'plastik',4);S_(3,'quiz',3,'Jawab benar 3 Jurus Pintar','Saat bertarung tekan 💡 Pintar dan jawab soalnya. Serangannya 2× lebih kuat!',{to:()=>buruT()});
 T(4,'misi','Selesaikan 1 misi warga','Temui warga bertanda ❗ di kawasan Pilar Mas dan bantu pekerjaannya.',{to:()=>wargaT()});L_(5);
 bab=1;T(5,'job','Pilih job kesatriamu','Buka menu Karakter → Job. Ada 6 pilihan, yang pertama gratis dan langsung dapat senjata.',{tab:'job',k:150});B_(5,'kaleng',5);
 S_(6,'forge',1,'Tempa perlengkapan 1 kali','Di Pandai Besi, tekan ⚒️ pada senjata yang kamu punya. Tiap tempa menambah kekuatan.',{to:()=>KN.gatot,k:60});
 T(6,'buruan','Selesaikan 1 buruan','Ambil satu buruan di menu Misi → Buruan. Hadiahnya jauh lebih besar dari berburu biasa.',{tab:'buruan',to:()=>buruanT()});
 B_(7,'lumpur',5);K_(7,'k0');L_(9);K_(9,'raja');L_(10);
 bab=2;B_(10,'botol',8);T(10,'peti','Temukan 2 peti harta','Baca petunjuk di menu Misi → Peta harta, lalu cari petinya sendiri. Ini satu-satunya misi tanpa panah!',{tab:'harta',g:2});B_(11,'kardus',8);K_(12,'k1');T(13,'buruan','Selesaikan 2 buruan','Ambil buruan di menu Misi → Buruan.',{tab:'buruan',to:()=>buruanT(),g:2});L_(14);
 bab=3;B_(14,'ban',10);S_(14,'forge',3,'Tempa perlengkapan 3 kali','Tempa senjata, zirah, atau perisaimu. Semua ikut menguatkan.',{to:()=>KN.gatot});K_(15,'k2');L_(16);K_(16,'ratu');L_(18);
 bab=4;T(18,'beli','Beli perlengkapan Level 18','Pandai Besi dan Zirah Kencana sekarang menjual senjata job dan armor set yang jauh lebih kuat.',{to:()=>KN.gatot,k:300});B_(18,'oli',12);B_(20,'baterai',10);K_(20,'k3');L_(22);K_(22,'naga');
 bab=5;B_(22,'asap',12);T(23,'buruan','Selesaikan 3 buruan','Ambil buruan di menu Misi → Buruan.',{tab:'buruan',to:()=>buruanT(),g:3});L_(25);K_(25,'k4');L_(27);K_(27,'kaisar');
 bab=6;T(27,'jagat','Temui Ki Jagat di Desa Cahaya','Lewat Gerbang Seberang di tembok utara Kota Petualang, lalu ikuti jalan batu.',{to:()=>KN.jagat,sup:2});B_(27,'jamur',12);B_(29,'laba',12);B_(31,'golem',12);K_(31,'k5');L_(32);K_(32,'ratulaba');
 bab=7;B_(33,'kala',14);L_(35);B_(36,'kaktus',14);S_(37,'forge',4,'Tempa perlengkapan 4 kali','Tempa +6 ke atas butuh 🪨 Batu Tempa dari monster Dunia Seberang.',{to:()=>KN.mira});B_(38,'robot',14);K_(39,'k6');L_(40);K_(40,'raksasa');
 bab=8;B_(41,'bola',15);L_(43);B_(45,'serigala',15);T(46,'buruan','Selesaikan 4 buruan','Ambil buruan di menu Misi → Buruan.',{tab:'buruan',to:()=>buruanT(),g:4});B_(48,'freon',15);K_(48,'k7');L_(50);K_(50,'yeti');
 bab=9;B_(51,'arang',16);L_(53);B_(54,'magma',16);L_(56);B_(57,'phoenix',16);K_(57,'k8');L_(59);K_(59,'ragabara');L_(60);
 bab=10;T(60,'mega','Temui Nyi Mega di Pulau Langit','Masuk lewat Gerbang Langit di utara Desa Cahaya. Nyi Mega tinggal di Balai Penjaga Langit, di tepi alun-alun Kota Mega.',{to:()=>KN.mega,sup:3});B_(61,'layang',16);L_(63);B_(64,'balon',16);T(65,'beli','Beli perlengkapan Level 65','Mang Angin di Kota Mega menjual Set Awan dan senjata Level 65.',{to:()=>KN.angin});B_(67,'drone',16);K_(68,'k9');L_(69);K_(69,'paus');L_(70);
 bab=11;B_(71,'awanasam',18);L_(73);B_(74,'ubur',18);T(75,'buruan','Selesaikan 5 buruan','Ambil buruan di menu Misi → Buruan.',{tab:'buruan',to:()=>buruanT(),g:5});B_(77,'golempetir',18);K_(78,'k10');L_(79);K_(79,'kraken');L_(80);
 bab=12;B_(81,'gargoyle',18);L_(83);B_(84,'penjaga',18);T(85,'beli','Beli perlengkapan Level 85','Mang Angin di Kota Mega menjual Set Nebula dan senjata Level 85.',{to:()=>KN.angin});B_(87,'mimik',18);K_(88,'k11');L_(89);K_(89,'kolosus');L_(90);
 bab=13;B_(91,'satelit',20);L_(93);B_(94,'ngengat',20);T(95,'buruan','Selesaikan 6 buruan','Ambil buruan di menu Misi → Buruan.',{tab:'buruan',to:()=>buruanT(),g:6});B_(97,'komet',20);K_(98,'k12');L_(99);K_(99,'nebula');L_(100)}
const nilaiS=s=>s==='quiz'?RS.quizOk:RS.st[s]||0,menangK=t=>t==='raja'?RS.st.boss:RS.st['b_'+t]||0;
const kisahKini=()=>KISAH[RS.al.i];
const kemajuan=s=>({met:()=>RS.met?1:0,lv:()=>RS.lv,stat:()=>nilaiS(s.v)-RS.al.b,boss:()=>menangK(s.v),poin:()=>RS.at.kuat+RS.at.tahan+RS.at.lincah,misi:()=>MIS.filter(m=>ST[m.id].s===2).length,job:()=>RS.job?1:0,jagat:()=>RS.jagat?1:0,mega:()=>RS.mega?1:0,beli:()=>Math.max(RS.al.p,EQ.some(e=>e.lv>=s.lv&&RS.own.includes(e.id))?1:0),peti:()=>RS.chests.length}[s.t]||(()=>RS.al.p))();
const hadiahK=s=>({xp:Math.round(xpNeed(s.lv)*(s.kecil?0.08:s.besar?0.3:0.35)/5)*5,k:s.k||(20+s.lv*6)*(s.besar||1)});
const hadiahT=s=>{const h=hadiahK(s);return `+${h.xp} XP · 🪙 ${h.k}${s.besar===4?' · ⚗️ 2'+(s.lv>=27?' · 🪨 6':''):''}${s.sup?' · 🏺 '+s.sup:''}${s.rw?' · '+s.rw:''}`};
function mulaiLangkah(i){RS.al={i,p:0,b:KISAH[i]&&KISAH[i].t==='stat'?nilaiS(KISAH[i].v):0};ARAH.ganti=true}
// akun lama yang sudah naik level langsung ke bab yang sesuai; tidak ada yang diulang dan tidak ada yang dikurangi
{const ARAH0=!RS.al||typeof RS.al.i!=='number';if(ARAH0){let i=0;if(RS.v24===2&&RS.met){i=KISAH.findIndex(s=>s.lv>RS.lv&&s.bab<10);if(i<0)i=menangK('ragabara')?KISAH.findIndex(s=>s.bab===10):KISAH.findIndex(s=>s.v==='ragabara')}
 RS.al={i,p:0,b:KISAH[i]&&KISAH[i].t==='stat'?nilaiS(KISAH[i].v):0}}}
function kisahEv(t,v){const s=kisahKini();if(!s||s.t!==t||((t==='bunuh'||t==='bln')&&s.v!==v))return;RS.al.p++;if(RS.al.p<s.g)rtoast(`📜 ${RS.al.p}/${s.g}`,s.n)}
let stBusy=false,kisahBuka=-1;
function storyCheck(){if(stBusy)return;stBusy=true;try{let s;while((s=kisahKini())&&kemajuan(s)>=s.g){const h=hadiahK(s),i=RS.al.i;mulaiLangkah(i+1);gainXP(h.xp,true);addKoin(h.k,true);if(s.besar===4){RS.pot.besar+=2;if(s.lv>=27)RS.batu+=6}if(s.sup)RS.pot.super+=s.sup;
  SFX.win();rtoast('✅ Misi selesai!',s.n+' · '+hadiahT(s));const q=KISAH[i+1];if(!q)rtoast('🏆 Semua bab tamat!','Kamu Pelindung Dua Dunia');else if(q.bab===s.bab)rtoast('📜 Misi berikutnya',q.n)}
 }finally{stBusy=false}rsave();hudR()}
const kisahCek=storyCheck;
function babBuka(){const s=kisahKini();if(!s||RS.bab===s.bab||!RS.intro)return;const b=BAB[s.bab];RS.bab=s.bab;rsave();POPS.push(()=>say(`${b.ic} Bab ${s.bab+1}: ${b.n}`,`${b.c}<br><br>📜 Misi pertama: <b>${s.n}</b><br><small>Level ${b.a} sampai ${b.z}. Ikuti panah emas di tanah.</small>`,[{t:'Siap! ⚔️',p:1},{t:'📖 Panduan',f:()=>openPanel('panduan')}]))}

/* ---------- mencari tujuan ---------- */
const jarakP=(x,z)=>Math.hypot(x-pl.position.x,z-pl.position.z);
function monT(t){let b=null,bd=1e9;const k=ARAH.t&&ARAH.t.m;for(const m of MONS){if(m.t!==t||m.dead)continue;const d=jarakP(m.g.position.x,m.g.position.z)*(m===k?0.7:1);if(d<bd){bd=d;b=m}}if(b)return b;return HUNT.find(H=>H.t?H.t.includes(t):MT[t].lv<=7)||null}
function buruT(){const L=['gumpal','plastik','kaleng','lumpur'],H=HUNT.find(h=>RS.lv<=h.b)||HUNT[HUNT.length-1],T=[...new Set(H.t||L)].sort((a,b)=>MT[a].lv-MT[b].lv);let t=T[0];for(const q of T)if(MT[q].lv<=RS.lv+1)t=q;return monT(t)}
const buruanT=()=>RS.bur.a?monT(RS.bur.a[0]):null;
function wargaT(){const L=npcs.filter(n=>n.mission&&ST[n.mission]&&ST[n.mission].s!==2);return ST.active?null:L.sort((a,b)=>jarakP(a.g.position.x,a.g.position.z)-jarakP(b.g.position.x,b.g.position.z))[0]||null}
function dekatB(){let b=null,bd=1e9;for(const s of STARS){if(!s.m.visible)continue;const d=jarakP(s.x,s.z);if(d<bd){bd=d;b=s}}return b}
function tujuan(){const s=kisahKini();if(!s||RS.arahOff)return null;let o=s.to?s.to():s.t==='bunuh'||s.t==='boss'?monT(s.v):s.t==='lv'?buruT():null;if(!o&&s.t==='boss')o=MONS.find(m=>m.t===s.v);return tujuKe(o)}
// titik di dunia lain diganti pintu keluar dunia ini; Bulan dan antariksa hanya lewat Nusantara (izTuju, jalur.js)
function tujuKe(o){if(!o)return null;
 const m=o.d&&o.g?o:null,q=o.g&&o.g.position?o.g.position:o,di=dunia(pl.position),ke=dunia(q);if(ke!==di){if(!di&&ke===2)return izTuju(3);const[x,z]=di===1?GL1:di===2?PULB:GL0;return{x,z,hx:x,hz:z,m:null}}return{x:q.x,z:q.z,hx:m?m.hx:q.x,hz:m?m.hz:q.z,m}}

/* ---------- peta jalan: kisi 2 m yang diisi sedikit demi sedikit, lalu jarak dari tujuan ---------- */
const AR0=-580,AR1=310,AZ0=-440,AZ1=290,SLK=2,NX=(AR1-AR0)/SLK|0,NZ0=(AZ1-AZ0)/SLK|0,PZ0=-1550,NZ1=NZ0+240,NZ=NZ1+228,BZ0_=-1628,BX0_=525,KISI=new Uint8Array(NX*NZ),JRK=new Uint16Array(NX*NZ),ANT=new Int32Array(NX*NZ);// bit 1 bebas, 2 bisa ke kanan, 4 bisa ke bawah; baris NZ0 ke atas = Pulau Langit
const ARAH={t:null,L:[],P:[],i:0,il:NX*NZ0,ib:1e9,ibn:NX*NZ1,siap:false,k:-1,ganti:true,T:0,Tj:0},buntu=(x,z)=>hit(x,z)||inPool(x,z);
const kx=c=>(c<NX*NZ1?AR0:BX0_)+(c%NX+0.5)*SLK,kz=c=>{const b=c/NX|0;return b<NZ0?AZ0+(b+0.5)*SLK:b<NZ1?PZ0+(b-NZ0+0.5)*SLK:BZ0_+(b-NZ1+0.5)*SLK},sel=(x,z)=>{const bl=z<-1000&&x>400,a=(x-(bl?BX0_:AR0))/SLK|0,b=bl?(z<BZ0_?-1:NZ1+((z-BZ0_)/SLK|0)):z<-1000?(z<PZ0?-1:NZ0+((z-PZ0)/SLK|0)):(z-AZ0)/SLK|0;return a<0||b<0||a>=NX||b>=NZ||z<-1000&&!bl&&b>=NZ1?-1:b*NX+a};// baris NZ1 ke atas = Bulan (mulai x = BX0_)
// dunia tempat pemain berada diisi lebih dulu (ARAH.i untuk daratan, ARAH.il untuk Pulau Langit)
const dunia=p=>diBln(p)?2:diLgt(p)?1:0;// 0 daratan, 1 Pulau Langit, 2 Bulan
function kisiIsi(ms){const t0=performance.now(),n0=NX*NZ0,n1=NX*NZ1,n2=NX*NZ,L=dunia(pl.position),K=['i','il','ib'],N=[n0,n1,n2],bl=BLN.siap;if(bl&&ARAH.ib>n2)ARAH.ib=n1;while(ARAH.i<n0||ARAH.il<n1||ARAH.ib<n2){const j=ARAH[K[L]]<N[L]?L:ARAH.i<n0?0:ARAH.il<n1?1:2;if(!ARAH.siap&&j!==L)break;const c=ARAH[K[j]]++,x=kx(c),z=kz(c);if(!buntu(x,z))KISI[c]=1|(buntu(x+1,z)?0:2)|(buntu(x,z+1)?0:4);if((c&15)===0&&performance.now()-t0>ms)break}
 const s=ARAH[K[L]]>=N[L]&&(L<2||bl);if(s!==ARAH.siap){ARAH.siap=s;ARAH.ganti=true;if(!s){ARAH.P=[];ARAH.L=[]}}}
const bebasDekat=(x,z)=>{const c=sel(x,z);if(c<0)return -1;for(let r=0;r<5;r++){let b=-1,bd=1e9;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const q=c+j*NX+i;if(q<0||q>=KISI.length||!(KISI[q]&1))continue;const d=(kx(q)-x)**2+(kz(q)-z)**2;if(d<bd){bd=d;b=q}}if(b>=0)return b}return -1};
const tetangga=(c,f)=>{const v=KISI[c],x=c%NX;if(v&2&&x<NX-1&&KISI[c+1]&1)f(c+1);if(v&4&&c+NX<KISI.length&&KISI[c+NX]&1)f(c+NX);if(x>0&&(KISI[c-1]&3)===3)f(c-1);if(c>=NX&&(KISI[c-NX]&5)===5)f(c-NX)};
function hitungJarak(k){ARAH.k=k;JRK.fill(65535);if(k<0)return;let a=0,b=0;ANT[b++]=k;JRK[k]=0;while(a<b){const c=ANT[a++],d=JRK[c]+1;tetangga(c,q=>{if(JRK[q]===65535){JRK[q]=d;ANT[b++]=q}})}}
const lurus=(x0,z0,x1,z1)=>{const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/0.8);for(let i=1;i<n;i++)if(buntu(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n))return false;return true};
// rute penuh untuk peta kecil (P) dan jalur halus beberapa puluh meter ke depan untuk jejak panah (L)
function rute(p,t){ARAH.P=[];ARAH.L=[];let c=bebasDekat(p.x,p.z);if(c<0||JRK[c]===65535)return;const Q=[[p.x,p.z]];let g=0;while(JRK[c]>0&&g++<900){Q.push([kx(c),kz(c)]);let b=c;tetangga(c,q=>{if(JRK[q]<JRK[b])b=q});if(b===c)break;c=b}Q.push([t.x,t.z]);ARAH.P=Q;
 const L=[Q[0]];let i=0;while(i<Q.length-1&&i<24){let j=Math.min(Q.length-1,i+10);while(j>i+1&&!lurus(Q[i][0],Q[i][1],Q[j][0],Q[j][1]))j--;L.push(Q[j]);i=j}ARAH.L=L}

/* ---------- jejak panah, cahaya tujuan, penunjuk di layar ---------- */
const NP=12,JEJ=(()=>{// panah emas bertepi biru tua supaya terbaca di jalan terang maupun rumput
 const pos=[],col=[],isi=(k,y0,c)=>{const q=new THREE.Color(c),p=[[0,1],[.62,.1],[.62,-.55],[0,.32],[-.62,-.55],[-.62,.1]].map(([x,z])=>[x*k,y0,(z-.15)*k+.15]);[[0,3,1],[1,3,2],[0,5,3],[5,4,3]].forEach(t=>t.forEach(i=>{pos.push(...p[i]);col.push(q.r,q.g,q.b)}))};isi(1.32,0,0x0b2a5b);isi(1,.03,0xffc21a);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 const m=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}),NP);m.frustumCulled=false;m.visible=false;m.userData.nc=true;m.renderOrder=2;scene.add(m);return m})(),JO=new THREE.Object3D();
const CHY=beacon(0,0,0xffc21a);CHY.userData.nc=true;
function arahTick(dt,t,p){bantuTick(dt);if(!started)return;if(!ARAH.siap||ARAH.i<NX*NZ0||ARAH.il<NX*NZ1||ARAH.ib<NX*NZ||dunia(p)!==ARAH.lgt){if(dunia(p)!==ARAH.lgt)ARAH.ganti=true;ARAH.lgt=dunia(p);kisiIsi(HEMAT?1.2:2.5)}
 if(playing&&!B){babBuka();if(RS.v24===2){RS.v24=3;rsave(true);const s=kisahKini();POPS.unshift(()=>say('⚔️ BARU! Petualangan lebih menantang',`Level ${RS.lv}, koin, dan semua barangmu <b>tetap sama</b>.<br>Yang baru: monster lebih kuat, <b>👑 Ketua</b> di tiap tempat berburu, boss untuk party, dan <b>${BAB.length} bab misi</b> dengan penunjuk jalan.${s?`<br>Kamu langsung mulai di <b>Bab ${s.bab+1}: ${BAB[s.bab].n}</b>.`:''}`,[{t:'Mengerti! 💪',p:1},{t:'📖 Panduan',f:()=>openPanel('panduan')}]))}}
 if((ARAH.T-=dt)<=0){ARAH.T=0.4;const q=tujuan(),a=ARAH.t;ARAH.t=q;if(!q){ARAH.P=[];ARAH.L=[]}else if(ARAH.siap&&!B){const k=bebasDekat(q.hx,q.hz);if(ARAH.ganti||k!==ARAH.k){ARAH.ganti=false;hitungJarak(k)}rute(p,q)}}
 const q=ARAH.t,on=q&&!B&&!DRIVE&&!FLY,d=q?jarakP(q.x,q.z):0;CHY.visible=!!(on&&d>3.5&&d<150);if(CHY.visible){CHY.position.set(q.m?q.m.g.position.x:q.x,lantai(q.x,q.z),q.m?q.m.g.position.z:q.z);CHY.children[0].rotation.z+=dt}
 JEJ.visible=!!(on&&d>5&&ARAH.L.length>1);if(JEJ.visible){const L=ARAH.L;let sg=0,u=1.8+(t/800%1)*2.4,n=0;const P0=[[p.x,p.z],...L.slice(1)];
  for(let i=0;i<P0.length-1&&n<NP;i++){const[a,b]=P0[i],[c,e]=P0[i+1],l=Math.hypot(c-a,e-b);while(u<=sg+l&&n<NP){const k=(u-sg)/(l||1),x=a+(c-a)*k,z=b+(e-b)*k;JO.position.set(x,0.16+lantai(x,z),z);JO.rotation.set(0,Math.atan2(c-a,e-b),0);JO.scale.setScalar(Math.min(1,(n+1)/2,(NP-n)/4));JO.updateMatrix();JEJ.setMatrixAt(n++,JO.matrix);u+=2.4}sg+=l}
  JEJ.count=n;JEJ.instanceMatrix.needsUpdate=true}}
const _cd=new THREE.Vector3();
// panah kecil dan jarak di depan tulisan misi
function arahHtml(){const q=ARAH.t;if(!q||B)return'';const w=ARAH.L.length>1?ARAH.L[1]:[q.x,q.z],p=pl.position,dx=w[0]-p.x,dz=w[1]-p.z;cam.getWorldDirection(_cd);const r=Math.atan2(-dx*_cd.z+dz*_cd.x,dx*_cd.x+dz*_cd.z),m=ARAH.P.length>3?ARAH.P.length*SLK*0.85:jarakP(q.x,q.z);return`<i class="ar" style="transform:rotate(${Math.round(r*57.3)}deg)">⬆</i><u>${m<4?'di sini':Math.round(m)+' m'}</u> `}
function kisahHud(){const s=kisahKini(),e=$('rq');if(!s){e.innerHTML='🏆 <b>Semua bab tamat</b>';return}let a=arahHtml();
 if(!a&&s.tab&&!B)a='<i class="ar">👆</i>';
 e.innerHTML=a+`${s.g>1&&s.t!=='lv'?`<u>${Math.min(s.g,Math.max(0,kemajuan(s)))}/${s.g}</u> `:''}<b>${s.n.replace(/^Kalahkan (\d+ )?/,'⚔️ ').replace(/^Selesaikan \d+ /,'')}</b>`}
function arahMM(){const q=ARAH.t;if(!q)return;const X=x=>mx(P2(x,0)[0]),Y=z=>my(P2(0,z)[1]);if(ARAH.P.length>2){mg.strokeStyle='#ffd23f';mg.lineWidth=2.5;mg.setLineDash([5,4]);mg.beginPath();ARAH.P.forEach(([x,z],i)=>{if(i%2&&i<ARAH.P.length-1)return;i?mg.lineTo(X(x),Y(z)):mg.moveTo(X(x),Y(z))});mg.stroke();mg.setLineDash([])}
 const c=mg.canvas,r=7+Math.sin(performance.now()/200)*2,x=Math.max(9,Math.min(c.width-9,X(q.x))),y=Math.max(9,Math.min(c.height-9,Y(q.z)));mg.fillStyle='#ffd23f';mg.strokeStyle='#b91c1c';mg.lineWidth=2.5;mg.beginPath();mg.arc(x,y,r,0,7);mg.fill();mg.stroke()}
{const st=document.createElement('style');st.textContent=`#rq .ar{display:inline-block;font-style:normal;font-size:12px;line-height:1;color:#ffd23f;margin-right:3px;transition:transform .2s}#rq u{text-decoration:none;font-weight:900;color:#fff}
.pd{background:rgba(255,255,255,.07);border-radius:12px;padding:9px 12px;margin-bottom:7px;font-size:13.5px;line-height:1.4}.pd b.j{display:block;color:#ffe08a;font-size:15px;margin-bottom:2px}
.bb{display:flex;gap:5px;flex-wrap:wrap;margin:4px 0 8px}.bb span{font-size:12px;font-weight:800;padding:4px 8px;border-radius:12px;background:rgba(255,255,255,.08);color:#9fb6d6}.bb .ok{background:rgba(34,197,94,.25);color:#dcfce7}.bb .on{background:var(--gold);color:var(--navy)}`;document.head.appendChild(st);
 $('rq').addEventListener('click',e=>{e.stopPropagation();const s=kisahKini();openPanel(s&&s.tab||'misi')})}

/* ---------- halaman misi & panduan ---------- */
function kisahPanel(){const s=kisahKini(),i=RS.al.i,bn=s?s.bab:BAB.length;let h='<div class="bb">'+BAB.map((b,k)=>`<span class="${k<bn?'ok':k===bn?'on':''}">${k<bn?'✓':b.ic} ${k===bn?`Bab ${k+1}: ${b.n}`:k+1}</span>`).join('')+'</div>';if(!s)return h+'<p class="s">🏆 Semua bab tamat. Kamu Pelindung Dua Dunia dan Bulan!</p>';const b=BAB[s.bab],p=Math.min(s.g,Math.max(0,kemajuan(s)));
 h+=`<h3>${b.ic} Bab ${s.bab+1}: ${b.n} · Level ${b.a}–${b.z}</h3><div class="it on"><span class="ic">⭐</span><span class="tx"><b>${s.n}</b><small>${s.d}</small>${s.g>1?`<div class="rb"><i style="width:${p/s.g*100}%"></i></div><small>${p}/${s.g}</small>`:''}<em>Hadiah: ${hadiahT(s)}</em></span></div>`;
 return h+KISAH.map((q,k)=>q.bab!==s.bab||k===i?'':`<div class="it ${k<i?'':'lock'}"><span class="ic">${k<i?'✅':'🔒'}</span><span class="tx"><b>${q.n}</b></span></div>`).join('')}
function pPanduan(){const H=HUNT.find(h=>RS.lv<=h.b)||HUNT[HUNT.length-1],d=(j,t)=>`<div class="pd"><b class="j">${j}</b>${t}</div>`;return d('👫 Main bareng teman','Buka <b>Teman</b> untuk mengajak pemain online berteman. Teman bisa langsung datang ke tempatmu, di mana pun kamu berada. Saat bertarung, tekan <b>🆘 Panggil teman</b>.')
 +d('🧭 Bingung mau ke mana?','Ikuti <b>panah emas</b> di tanah. Tulisan emas di pojok kiri atas adalah misimu sekarang. Ketuk tulisan itu untuk penjelasan.')
 +d('⭐ Cara naik level',`1. Kerjakan misi bab, XP-nya paling besar.<br>2. Ambil 🎯 buruan dan 📅 misi harian.<br>3. Berburu di tempat yang cocok. Untuk Level ${RS.lv}: <b>${H.nm}</b> (${H.where}).<br>Monster yang jauh lebih lemah hanya memberi sedikit XP.`)
 +d('🌌 Pulau Langit',`Untuk Level 60 sampai 100. Masuk lewat <b>Gerbang Langit</b> di utara Desa Cahaya. Setelah pernah ke sana, kamu bisa pulang pergi dengan 🔷 Batu Teleport. Bisa juga terbang: naik helikopter setinggi 80 m lebih ke pulau yang terlihat di atas Desa Cahaya. Untuk pulang, terbang ke atas awan di luar pulau, lalu tahan tombol turun.`)
 +d('🌠 Dunia atas','Bulan, Mars, Saturnus, dan Utopia adalah <b>dunia lain</b>. Satu-satunya jalan ke sana adalah kapal induk <b>Nusantara</b>: naik lewat jembatan di <b>Pelabuhan Nusantara</b> (pantai utara), pilih rute di <b>Meja Rute</b>, lalu kapal terbang masuk ke <b>Gerbang Bintang</b>. Izinnya bertahap. Lihat syaratmu di Menu, <b>Izin Angkasa</b>.')
 +d('👥 Melawan boss','Boss 👑 dan Ketua terlalu kuat untuk satu orang. Berdiri dekat boss, tekan LAWAN, lalu pilih <b>📣 Panggil teman</b>. Siapa pun yang melawan musuh yang sama jadi party: XP bonus sampai +50%.<br>Tidak ada teman? Pilih <b>🛡️ Ksatria Bantuan</b>.')
 +d('⚔️ Menang bertarung','Isi energi dulu sebelum mulai. Kalahkan anak buah lebih dulu, baru boss. <b>💡 Pintar</b> menembus perisai boss. Ramuan dibatasi 3 kali, atau 5 kali saat melawan boss. Setelah 24 giliran musuh mengamuk.')
 +d('🪙 Mencari koin','Koin terbanyak dari misi bab, buruan, dan Ketua. Simpan koin untuk senjata dulu, baru armor. Barang lama bisa dijual di Tas.')
 +d('⚡ Energi habis?','Berdiri diam sebentar, jajan di kedai, atau istirahat gratis di Wisma Bintang dan Penginapan Bulan. Kalah tidak mengurangi level atau koin.')}
