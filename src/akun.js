/* =====================================================================
   v1.5.0 — AKUN LINTAS PERANGKAT
   Progres tetap disimpan di perangkat, lalu disalin ke server akun
   (src/akun-server). Harus dipasang sebelum kode lain membaca localStorage.
   Kata sandi diubah jadi kunci PBKDF2 di sini; aslinya tidak pernah dikirim.
   ===================================================================== */
const AKUN=(()=>{
const API='https://n8n.pilarmas.online/webhook/game/akun',WEB='https://vansmzim-commits.github.io/jelajah-kawasan-pilar-mas/';
const KS=['pilarmas-rpg-v1','pilarmas-jelajah-v03','pilarmas-karakter','pilarmas-nama','pilarmas-peliharaan'],AK='pilarmas-akun',TAMU='pilarmas-tamu',CAD='pilarmas-cadangan';
const JEDA=90000; // jarak simpan otomatis
const AKTIF=!/claude\.ai|claudeusercontent|anthropic/.test(location.hostname)&&!!(window.crypto&&crypto.subtle);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const potret=()=>{const d={};for(const k of KS){const v=get(k);if(v!==null)d[k]=v}return d};
const sidik=d=>{const s=JSON.stringify(KS.map(k=>d[k]===undefined?null:d[k]));let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33^c)|0;b=(b*31+c)|0}return(a>>>0).toString(36)+(b>>>0).toString(36)+s.length.toString(36)};
const rpg=d=>{try{const r=JSON.parse(d['pilarmas-rpg-v1']);return{lv:r.lv||1,xp:r.xp||0,koin:r.koin||0,hari:(r.streak||{}).last||'',alat:window.__isiAlat?window.__isiAlat(r):{v:0,t:''}}}catch(e){return{lv:1,xp:0,koin:0,hari:'',alat:{v:0,t:''}}}};
// Di level maksimal XP selalu 0, jadi perlengkapan ikut dibandingkan. Hasil > 0: a lebih maju daripada b.
const banding=(a,b)=>a.lv-b.lv||a.xp-b.xp||a.alat.v-b.alat.v||a.koin-b.koin;
const berisi=x=>x.lv>1||x.xp>0;
let A=null;try{A=JSON.parse(get(AK))}catch(e){}if(!A||!A.nama||!A.token)A=null;
const tulisA=()=>set(AK,A?JSON.stringify(A):null);
// Dinilai sebelum game mengubah apa pun, supaya pembaruan harian saat game dibuka tidak dianggap progres baru.
const awal=potret(),belumTerkirim=!!A&&sidik(awal)!==A.sidik;
let gmYa=false;
/* ---------- cadangan di perangkat ----------
   Setiap progres yang akan diganti (masuk, keluar, pilih progres) disalin dulu ke sini.
   t waktu, a pemilik ('' = tamu), b 1 = ditinggalkan saat keluar sebelum tersimpan online (ditawarkan saat masuk lagi), d isi progres */
const cadBaca=()=>{try{const c=JSON.parse(get(CAD));return Array.isArray(c)?c.filter(x=>x&&x.d):[]}catch(e){return[]}};
const cadTulis=c=>set(CAD,c.length?JSON.stringify(c):null);
function cadangkan(d,a,b){if(!d||!berisi(rpg(d)))return;const s=sidik(d);
 const c=cadBaca().filter(x=>x.a!==a||sidik(x.d)!==s);c.unshift({t:Date.now(),a,b:b?1:0,d});
 const n={};cadTulis(c.filter(x=>(n[x.a]=(n[x.a]||0)+1)<=4).slice(0,12))} // 4 salinan per akun, supaya akun lain di perangkat yang sama tidak menggesernya
const cadMilik=()=>{const n=A?A.nama:'';return cadBaca().filter(x=>x.a===n||x.a==='')};
// v2.31 ke bawah menyimpan progres perangkat sebelum masuk akun di TAMU; ikut ditawarkan sebagai cadangan
if(A)try{const t=JSON.parse(get(TAMU));if(t&&!cadBaca().some(x=>sidik(x.d)===sidik(t)))cadangkan(t,'',0)}catch(e){}
let sebab='',gagalSejak=0,kabarGagal=0,ulangT=0;
let status='',sibuk=false,henti=false,muatUlang=false,cekSelesai=!A,sepakat=false; // sepakat: server sudah menerima sesi dan progres di sini sama dengan yang di akun

/* ---------- kunci & server ---------- */
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const acak=n=>crypto.getRandomValues(new Uint8Array(n));
async function turunan(jenis,nama,teks){const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(teks),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('pilarmas-'+jenis+':'+nama),iterations:150000},k,256))}
// Keyboard HP sering membesarkan huruf pertama atau menambah spasi, jadi kata sandi diseragamkan dulu.
const rapi=s=>s.normalize('NFKC').trim().toLowerCase();
const ejaan=s=>{const r=rapi(s),k=r.charAt(0).toUpperCase()+r.slice(1);return[...new Set([s,s.trim(),k,r+' ',k+' '])].filter(x=>x!==r)}; // akun lama menyimpan kata sandi apa adanya
const HURUF='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const kodeBaru=()=>{let s='';while(s.length<10){const x=acak(1)[0];if(x<HURUF.length*8)s+=HURUF[x%HURUF.length]}return s.slice(0,5)+'-'+s.slice(5)};
const bersihKode=s=>String(s).toUpperCase().replace(/[^A-Z0-9]/g,'');
async function kirim(b,akhir){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
 try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),keepalive:!!akhir,signal:c.signal,credentials:'omit'});
  const j=await r.json();if(!j||typeof j!=='object'||(!j.ok&&!j.galat))throw 0;sebab='';return j}
 catch(e){sebab=!navigator.onLine?'internet mati':c.signal.aborted?'server tidak menjawab':'sambungan ditolak';return{ok:false,galat:'JARINGAN'}}finally{clearTimeout(t)}}
const PESAN={JARINGAN:'Server akun tidak terjangkau. Cek internetmu lalu coba lagi.',SIBUK:'Server sedang sibuk. Coba lagi sebentar.',SUDAH_ADA:'Nama akun ini sudah dipakai. Coba nama lain, atau pilih Masuk kalau ini akunmu.',TIDAK_ADA:'Nama akun ini belum terdaftar. Cek tulisannya, atau pilih Daftar.',PENUH:'Pendaftaran akun sedang penuh. Hubungi pengelola game.',NAMA:'Nama akun 3–16 karakter: huruf, angka, atau garis bawah.',BESAR:'Data progres terlalu besar untuk disimpan. Hubungi pengelola game.',SESI:'Sesi berakhir. Masuk lagi untuk menyimpan online.'};
const pesan=r=>r.galat==='TERKUNCI'?`Terlalu banyak percobaan. Coba lagi ${r.menit||10} menit lagi.`:PESAN[r.galat]||'Terjadi gangguan. Coba lagi.';

/* ---------- pasang progres dari akun ---------- */
function pasang(d,pemilik){const lm=potret();if(sidik(lm)!==sidik(d)){const p=pemilik===undefined?(A?A.nama:''):pemilik;if(!cadBaca().some(x=>x.a===p&&sidik(x.d)===sidik(lm)))cadangkan(lm,p,0)}
 muatUlang=true;for(const k of KS)set(k,typeof d[k]==='string'?d[k]:null);tulisA();
 // game yang masih berjalan tidak boleh menimpa progres yang baru dipasang
 const lama=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(!KS.includes(k))lama.call(this,k,v)};
 location.reload()}
function catat(rev,s){sepakat=true;A.rev=rev;A.sidik=s;A.t=Date.now();gagalSejak=0;if(kabarGagal){kabarGagal=0;mulai()&&window.__kabar&&window.__kabar('Tersimpan online lagi','Progresmu sudah aman di akun '+A.nama)}delete A.kirim;tulisA()}

// Gagal terhubung: coba lagi lebih cepat, dan beri tahu pemain yang sedang bermain setelah 3 menit (lalu tiap 15 menit)
const kapan=t=>new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
function gagal(teks){const k=Date.now();gagalSejak=gagalSejak||k;tampil(teks+(sebab?' ('+sebab+')':'')+', dicoba lagi otomatis.'+(A&&A.t?' Terakhir tersimpan online '+kapan(A.t)+'.':''),true);
 if(mulai()&&window.__kabar&&k-gagalSejak>=180000&&k-kabarGagal>=900000){kabarGagal=k;window.__kabar('⚠️ Belum tersimpan online','Progres baru ada di perangkat ini saja. Jangan pindah perangkat atau keluar akun dulu')}}

/* ---------- simpan ---------- */
async function simpan(akhir){if(!A||!cekSelesai||henti||muatUlang)return false;if(sibuk&&!akhir)return false;
 window.__rflush&&window.__rflush();const d=potret(),s=sidik(d);if(s===A.sidik){return true}
 if(akhir&&sibuk&&A.kirim===s)return false; // kiriman yang sama sedang jalan
 const siapa=A.token;sibuk=true;A.kirim=s;tulisA();if(!akhir)tampil('Menyimpan…');
 const r=await kirim({aksi:'simpan',nama:A.nama,token:A.token,dasar:A.rev,data:d},akhir);sibuk=false;
 if(!A||A.token!==siapa||muatUlang)return false;
 if(r.ok){catat(r.rev,s);tampil('Tersimpan '+jam());gmCek();return true}
 if(r.galat==='BENTROK'){beda(r);return false}
 if(r.galat==='SESI'||r.galat==='TIDAK_ADA'){putus();return false}
 if(r.galat==='BESAR')tampil(PESAN.BESAR,true);else{gagal('Belum tersimpan online');clearTimeout(ulangT);ulangT=setTimeout(simpan,20000)}return false}
// Akun GM (pengelola game). Yang disimpan hanya sidik nama akunnya; cara mengganti ada di src/README.md.
// Pertama kali dicek setelah server menerima sesi akun. Setelah itu izinnya diingat di perangkat (A.gm), supaya naga tidak hilang
// saat server tidak terjangkau. Progres yang sudah punya pets.gm (v2.8-v2.11) juga pernah disetujui server.
const GM_SIDIK=['6d4bf52a63eb865880d1fd31248cd5951c563c6cf4092f77606558b48e380307'];
async function gmCek(){if(gmYa||!A)return;const n=A.nama,s=await turunan('gm',n,n);if(A&&A.nama===n&&GM_SIDIK.includes(s)){gmYa=true;if(!A.gm){A.gm=1;tulisA()}window.__gmSiap&&window.__gmSiap()}}
const gmPernah=()=>{if(!A)return false;if(A.gm)return true;try{return JSON.parse(awal['pilarmas-rpg-v1']).pets.gm!==undefined}catch(e){return false}};
const jam=()=>new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
function putus(){const n=A&&A.nama;A=null;sepakat=false;tulisA();status=PESAN.SESI;gambar();if(n&&mulai()&&window.__kabar)window.__kabar('Akun '+n+' terputus','Progres sekarang hanya tersimpan di perangkat ini. Masuk lagi lewat menu awal')}
// Progres di server lebih baru daripada yang dikenal perangkat ini.
function beda(r){const s=sidik(r.data||{});
 if(s===A.sidik||s===A.kirim){catat(r.rev,s);tampil('');setTimeout(simpan,50);return}  // kiriman kita sendiri yang jawabannya hilang
 if(!mulai()&&!belumTerkirim){A.rev=r.rev;A.sidik=s;delete A.kirim;pasang(r.data||{});return}
 pilih(r,s)}
const mulai=()=>!!(window.__mulai&&window.__mulai());
async function cek(){if(!A)return;tampil('Mengecek progres…');const siapa=A.token,r=await kirim({aksi:'muat',nama:A.nama,token:A.token,dasar:A.rev});
 if(!A||A.token!==siapa||muatUlang)return;
 if(r.galat==='SESI'||r.galat==='TIDAK_ADA'){cekSelesai=true;return putus()}
 if(!r.ok){gagal('Belum tersambung ke akun');setTimeout(cek,20000);return}
 cekSelesai=true;if(!belumTerkirim&&!r.data){sepakat=true;A.t=Date.now();gagalSejak=0;tulisA()}gmCek();if(r.data){beda(r);return}tampil('Tersimpan online');if(belumTerkirim)simpan()}

/* ---------- tampilan ---------- */
const el=id=>document.getElementById(id);
function tampil(t,buruk){status=t;const s=el('akst');if(s){s.textContent=t;s.classList.toggle('bad',!!buruk)}}
function gambar(){const k=el('akun');if(!k)return;k.textContent='';
 const teks=document.createElement('div'),cd=AKTIF?cadMilik().length:0,b=document.createElement('b'),s=document.createElement('small');s.id='akst';teks.append(b,s);k.append(teks);
 const tombol=(t,f,utama)=>{const x=document.createElement('button');x.type='button';x.textContent=t;if(utama)x.className='on';x.addEventListener('click',f);k.append(x);return x};
 if(cd){const x=document.createElement('button');x.type='button';x.className='akcad';x.textContent='Pulihkan progres lama ('+cd+')';x.addEventListener('click',pulihkan);teks.append(x)}
 if(!AKTIF){b.textContent='Akun ada di versi web';s.textContent='Masuk akun dan pindah perangkat bisa dilakukan dari link web game.';const l=document.createElement('a');l.href=WEB;l.target='_blank';l.rel='noopener';l.textContent='Buka';k.append(l);return}
 if(A){b.textContent='Akun: '+A.nama;s.textContent=status;tombol('Keluar',keluar);return}
 b.textContent='Main sebagai tamu';s.textContent=status||'Progres hanya ada di perangkat ini. Buat akun supaya bisa dibawa ke perangkat lain.';
 tombol('Masuk',()=>buka('masuk'),true);tombol('Daftar',()=>buka('daftar'))}

let mode='masuk';
const D=()=>el('akd');
const JUDUL={masuk:['Masuk ke akunmu','Masuk'],daftar:['Buat akun baru','Buat akun'],pulih:['Ganti kata sandi','Ganti kata sandi']};
function buka(m){mode=m;const d=D();if(!d.classList.contains('on')){d.classList.add('on')}el('akform').hidden=false;el('akinfo').hidden=true;
 el('akj').textContent=JUDUL[m][0];el('akgo').textContent=JUDUL[m][1];el('akgo').disabled=false;galat('');
 el('akkw').hidden=m!=='pulih';el('akkode').required=m==='pulih';el('akpl').textContent=m==='pulih'?'Kata sandi baru':'Kata sandi';
 el('aksandi').autocomplete=m==='masuk'?'current-password':'new-password';el('aksandi').value='';lihat(m!=='masuk');el('akkode').value='';
 el('akhint').textContent=m==='daftar'?'Minimal 6 karakter, huruf besar dan kecil dianggap sama. Untuk nama akun, pakai nama samaran, jangan nama lengkap atau nomor HP.':m==='pulih'?'Pakai kode pemulihan yang muncul saat akunmu dibuat.':'';
 el('akt1').classList.toggle('on',m==='masuk');el('akt2').classList.toggle('on',m==='daftar');el('aklupa').hidden=m!=='masuk';
 setTimeout(()=>el('aknama').focus(),30)}
const lihat=ya=>{el('aksandi').type=ya?'text':'password';el('aklihat').textContent=ya?'Tutup':'Lihat'}; // saat daftar, kata sandi langsung terlihat supaya tidak salah ketik
const tutup=()=>D().classList.remove('on');
const galat=t=>{el('akerr').textContent=t};
// Kartu informasi/pilihan: isi = [judul, paragraf, tombol[]]
function info(judul,isi,tombol,kode){const d=D();d.classList.add('on');el('akform').hidden=true;const n=el('akinfo');n.hidden=false;n.textContent='';
 const h=document.createElement('h3');h.textContent=judul;n.append(h);
 if(kode){const c=document.createElement('output');c.className='akcode';c.textContent=kode;n.append(c)}
 for(const t of isi){const p=document.createElement('p');p.textContent=t;n.append(p)}
 for(const[t,f,utama]of tombol){const b=document.createElement('button');b.type='button';b.textContent=t;b.className=utama?'akbtn':'akbtn alt';b.addEventListener('click',()=>f(b));n.append(b)}}
const ribuan=n=>Math.round(n).toLocaleString('id-ID');
const ringkas=x=>`Level ${x.lv} · ${ribuan(x.koin)} koin`;
const tgl=h=>{const m=/^(\d+)-(\d+)-(\d+)$/.exec(h);return m?new Date(+m[1],m[2]-1,+m[3]).toLocaleDateString('id-ID',{day:'numeric',month:'long'}):''};
const rinci=(nama,x)=>`${nama}: ${ringkas(x)}. ${x.alat.t?'Perlengkapan: '+x.alat.t+'. ':'Belum memakai perlengkapan. '}${tgl(x.hari)?'Terakhir dimainkan '+tgl(x.hari)+'.':''}`;
const AMAN='Yang tidak dipilih tetap disimpan sebagai cadangan di perangkat ini.';
function pilih(r,s){henti=true;const a=rpg(r.data||{}),l=rpg(potret()),lokal=banding(l,a)>0;
 const pakaiAkun=()=>{A.rev=r.rev;A.sidik=s;delete A.kirim;pasang(r.data||{})};
 const pakaiSini=async b=>{b.disabled=true;cadangkan(r.data,A.nama,0);henti=false;A.rev=r.rev;A.sidik=s;delete A.kirim;tulisA();tutup();gambar();if(await simpan()&&window.__kabar)window.__kabar('Progres tersimpan','Progres perangkat ini sekarang dipakai di akunmu')};
 info('Pilih progres yang dipakai',['Akunmu juga dimainkan di perangkat lain, jadi ada dua progres.',rinci('Di akun',a),rinci('Di perangkat ini',l),AMAN],
  [['Pakai yang di akun ('+ringkas(a)+')',pakaiAkun,!lokal],['Pakai yang di perangkat ini ('+ringkas(l)+')',pakaiSini,lokal]])}
function masukkan(nama,token,r){window.__rflush&&window.__rflush();const kini=potret(),s=sidik(r.data||{}),a=rpg(r.data||{});
 // progres akun ini yang dulu ditinggalkan di perangkat (keluar saat server tidak terjangkau) ikut dibandingkan
 const c=berisi(rpg(kini))?null:cadBaca().find(x=>x.a===nama&&x.b),lama=c?c.d:kini,l=rpg(lama);
 const selesai=()=>{if(c)cadTulis(cadBaca().map(x=>x.a===nama?Object.assign(x,{b:0}):x))};
 const pakaiAkun=()=>{selesai();if(berisi(rpg(kini))){set(TAMU,JSON.stringify(kini));cadangkan(kini,nama,0)}A={nama,token,rev:r.rev,sidik:s,t:Date.now()};pasang(r.data||{},nama)};
 const beda=banding(l,a),sama=l.lv===a.lv&&l.xp===a.xp&&l.lv>1; // di level maksimal XP selalu 0, jadi seri belum tentu progresnya sama
 if(sidik(lama)===s||!berisi(l)||beda<=0&&!sama)return pakaiAkun();
 // progres di perangkat ini lebih tinggi atau berbeda: jangan ditimpa diam-diam
 const sini=beda>=0,pakaiSini=async b=>{b.disabled=true;selesai();cadangkan(r.data,nama,0);A={nama,token,rev:r.rev,sidik:s};
  if(c)return pasang(c.d);
  tulisA();cekSelesai=true;henti=false;gambar();tutup();if(await simpan()&&window.__kabar)window.__kabar('Progres tersimpan','Progres perangkat ini sekarang ada di akun '+nama)};
 info('Pilih progres yang dipakai',[sama?'Progres di perangkat ini berbeda dengan yang tersimpan di akun '+nama+'.':'Progres di perangkat ini lebih tinggi daripada yang tersimpan di akun '+nama+'.',rinci('Di perangkat ini',l),rinci('Di akun',a),AMAN],[
  ['Pakai yang di perangkat ini ('+ringkas(l)+')',pakaiSini,sini],
  ['Pakai yang di akun ('+ringkas(a)+')',pakaiAkun,!sini]])}
// Progres yang sekarang dicadangkan lebih dulu oleh pasang(), jadi pilihan ini selalu bisa dibalik.
function pulihkan(){window.__rflush&&window.__rflush();const c=cadMilik();
 info('Pulihkan progres lama',['Salinan ini ada di perangkat ini. Progres yang sekarang ikut disimpan, jadi kamu bisa kembali lagi.',rinci('Sekarang',rpg(potret())),...c.map((x,i)=>rinci('Cadangan '+(i+1)+(x.a?'':' (sebelum masuk akun)')+', '+kapan(x.t),rpg(x.d)))],
  [...c.map((x,i)=>['Pakai cadangan '+(i+1)+' ('+ringkas(rpg(x.d))+')',b=>{b.disabled=true;pasang(x.d)}]),['Batal',tutup,true]])}
const kodeInfo=(kode,lanjut,judul,nama,sandi)=>info(judul,['Nama akun: '+nama,'Kata sandi: '+sandi,'Ini kode pemulihanmu. Foto layar ini sekarang, karena kode hanya muncul sekali.','Kalau lupa kata sandi, kode ini satu-satunya cara membuka akunmu lagi.'],
 [['Salin kode',b=>{(navigator.clipboard?navigator.clipboard.writeText(kode):Promise.reject()).then(()=>{b.textContent='Tersalin ✓'},()=>{b.textContent='Tidak bisa menyalin, catat saja'})}],['Sudah saya simpan',lanjut,true]],kode);
async function proses(e){e.preventDefault();const nama=el('aknama').value.trim().toLowerCase(),asli=el('aksandi').value,sandi=rapi(asli),m=mode;galat('');
 if(!/^[a-z0-9_]{3,16}$/.test(nama))return galat(PESAN.NAMA);
 if(m!=='masuk'&&(sandi.length<6||sandi===nama||/^(.)\1+$/.test(sandi)||'01234567890'.includes(sandi)||'abcdefghijkl'.includes(sandi)))return galat('Kata sandi terlalu mudah ditebak. Pakai minimal 6 karakter yang berbeda dari nama akun.');
 if(!sandi)return galat('Tulis kata sandimu.');
 const go=el('akgo'),t=go.textContent;go.disabled=true;go.textContent='Sebentar…';
 try{const kunci=await turunan('akun',nama,sandi),token=hex(acak(32));let r;
  if(m==='masuk'){r=await kirim({aksi:'masuk',nama,kunci,token,lain:await Promise.all(ejaan(asli).map(x=>turunan('akun',nama,x)))});if(r.ok)return masukkan(nama,token,r);
   if(r.galat==='SALAH')return galat('Kata sandi tidak cocok. Tekan Lihat untuk memeriksa ketikanmu.'+(r.sisa<=3?` Sisa ${r.sisa} percobaan.`:''))}
  else if(m==='daftar'){window.__rflush&&window.__rflush();const kode=kodeBaru(),data=potret();
   r=await kirim({aksi:'daftar',nama,kunci,token,pulih:await turunan('pulih',nama,bersihKode(kode)),data});
   if(r.ok){A={nama,token,rev:r.rev,sidik:sidik(data)};cekSelesai=true;henti=false;set(TAMU,null);tulisA();status='Tersimpan '+jam();gambar();return kodeInfo(kode,tutup,'Akun '+nama+' jadi!',nama,sandi)}}
  else{const kode=kodeBaru();r=await kirim({aksi:'pulih',nama,kunci,token,pulih:await turunan('pulih',nama,bersihKode(el('akkode').value)),pulihBaru:await turunan('pulih',nama,bersihKode(kode))});
   if(r.ok)return kodeInfo(kode,()=>masukkan(nama,token,r),'Kata sandi sudah diganti',nama,sandi);
   if(r.galat==='SALAH')return galat('Kode pemulihan tidak cocok.')}
  galat(pesan(r))}
 catch(x){galat('Browser ini tidak mendukung akun. Coba buka lewat Chrome.')}
 finally{go.disabled=false;go.textContent=t}}
async function keluar(){tampil('Menyimpan dulu…');const ok=await simpan();if(!A||muatUlang)return;
 if(D().classList.contains('on'))return; // sedang memilih progres
 const lanjut=()=>{const a=A;A=null;tulisA();kirim({aksi:'keluar',nama:a.nama,token:a.token},true);let t={};try{t=JSON.parse(get(TAMU))||{}}catch(e){}set(TAMU,null);if(!ok)cadangkan(potret(),a.nama,1);pasang(t,a.nama)};
 info('Keluar dari akun '+A.nama+'?',[ok?'Progresmu sudah tersimpan online. Masuk lagi kapan saja untuk melanjutkan.':'Progres terakhir BELUM tersimpan online, jadi perangkat lain belum bisa memakainya. Salinannya tetap ada di perangkat ini dan ditawarkan saat kamu masuk lagi di sini.'],[['Batal',tutup,!ok],['Keluar',lanjut,ok]])}

function pasangUI(){gambar();if(!AKTIF)return;
 el('akform').addEventListener('submit',proses);el('akt1').addEventListener('click',()=>buka('masuk'));el('akt2').addEventListener('click',()=>buka('daftar'));el('aklupa').addEventListener('click',()=>buka('pulih'));
 el('akx').addEventListener('click',tutup);el('aklihat').addEventListener('click',()=>lihat(el('aksandi').type==='password'));
 // tombol game (WASD, B, R, Esc) tidak boleh ikut jalan saat mengisi akun
 for(const n of['keydown','keyup'])D().addEventListener(n,e=>{e.stopPropagation();if(e.key==='Escape'&&!el('akform').hidden)tutup()});
 setInterval(simpan,JEDA);
 addEventListener('visibilitychange',()=>{if(document.hidden)simpan(true)});addEventListener('pagehide',()=>simpan(true));addEventListener('online',()=>simpan());
 if(gmPernah())gmCek().catch(()=>{});
 cek()}
/* ---------- dipakai rpg/hz_zzzzzz_zzzzzzzzzz_y_hadiah.js ---------- */
const siap=()=>!!A&&sepakat&&cekSelesai&&!henti&&!muatUlang&&!sibuk;
const sidikNama=j=>turunan(j,A.nama,A.nama);
// Menyalin progres sekarang ke cadangan. false = salinannya tidak tersimpan (misalnya penyimpanan perangkat penuh).
function cadang(){window.__rflush&&window.__rflush();const d=potret(),s=sidik(d);cadangkan(d,A.nama,0);return!berisi(rpg(d))||cadBaca().some(x=>x.a===A.nama&&sidik(x.d)===s)}
const ukuran=()=>JSON.stringify(potret()).length; // batas server 12000 (akun-server/periksa.js)
return{siap,sidikNama,cadang,ukuran,pasangUI,simpan,buka,muat:()=>muatUlang,gm:()=>gmYa,info:()=>A&&{nama:A.nama,rev:A.rev}}})();
AKUN.pasangUI();
