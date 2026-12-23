/* =====================================================================
   v1.5.0 — AKUN LINTAS PERANGKAT
   Progres tetap disimpan di perangkat, lalu disalin ke server akun
   (src/akun-server). Harus dipasang sebelum kode lain membaca localStorage.
   Kata sandi diubah jadi kunci PBKDF2 di sini; aslinya tidak pernah dikirim.
   ===================================================================== */
const AKUN=(()=>{
const API='https://n8n.pilarmas.online/webhook/game/akun',WEB='https://vansmzim-commits.github.io/jelajah-kawasan-pilar-mas/';
const KS=['pilarmas-rpg-v1','pilarmas-jelajah-v03','pilarmas-karakter','pilarmas-nama','pilarmas-peliharaan'],AK='pilarmas-akun',TAMU='pilarmas-tamu';
const JEDA=90000; // jarak simpan otomatis
const AKTIF=!/claude\.ai|claudeusercontent|anthropic/.test(location.hostname)&&!!(window.crypto&&crypto.subtle);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const potret=()=>{const d={};for(const k of KS){const v=get(k);if(v!==null)d[k]=v}return d};
const sidik=d=>{const s=JSON.stringify(KS.map(k=>d[k]===undefined?null:d[k]));let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33^c)|0;b=(b*31+c)|0}return(a>>>0).toString(36)+(b>>>0).toString(36)+s.length.toString(36)};
const rpg=d=>{try{const r=JSON.parse(d['pilarmas-rpg-v1']);return{lv:r.lv||1,xp:r.xp||0,koin:r.koin||0}}catch(e){return{lv:1,xp:0,koin:0}}};
let A=null;try{A=JSON.parse(get(AK))}catch(e){}if(!A||!A.nama||!A.token)A=null;
const tulisA=()=>set(AK,A?JSON.stringify(A):null);
// Dinilai sebelum game mengubah apa pun, supaya pembaruan harian saat game dibuka tidak dianggap progres baru.
const awal=potret(),belumTerkirim=!!A&&sidik(awal)!==A.sidik;
let gmYa=false;
let status='',sibuk=false,henti=false,muatUlang=false,cekSelesai=!A;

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
  const j=await r.json();if(!j||typeof j!=='object'||(!j.ok&&!j.galat))throw 0;return j}
 catch(e){return{ok:false,galat:'JARINGAN'}}finally{clearTimeout(t)}}
const PESAN={JARINGAN:'Server akun tidak terjangkau. Cek internetmu lalu coba lagi.',SIBUK:'Server sedang sibuk. Coba lagi sebentar.',SUDAH_ADA:'Nama akun ini sudah dipakai. Coba nama lain, atau pilih Masuk kalau ini akunmu.',TIDAK_ADA:'Nama akun ini belum terdaftar. Cek tulisannya, atau pilih Daftar.',PENUH:'Pendaftaran akun sedang penuh. Hubungi pengelola game.',NAMA:'Nama akun 3–16 karakter: huruf, angka, atau garis bawah.',BESAR:'Data progres terlalu besar untuk disimpan. Hubungi pengelola game.',SESI:'Sesi berakhir. Masuk lagi untuk menyimpan online.'};
const pesan=r=>r.galat==='TERKUNCI'?`Terlalu banyak percobaan. Coba lagi ${r.menit||10} menit lagi.`:PESAN[r.galat]||'Terjadi gangguan. Coba lagi.';

/* ---------- pasang progres dari akun ---------- */
function pasang(d){muatUlang=true;for(const k of KS)set(k,typeof d[k]==='string'?d[k]:null);tulisA();
 // game yang masih berjalan tidak boleh menimpa progres yang baru dipasang
 const lama=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(!KS.includes(k))lama.call(this,k,v)};
 location.reload()}
function catat(rev,s){A.rev=rev;A.sidik=s;delete A.kirim;tulisA()}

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
 tampil(r.galat==='BESAR'?PESAN.BESAR:'Belum tersimpan online, dicoba lagi otomatis',true);return false}
// Akun GM (pengelola game). Yang disimpan hanya sidik nama akunnya; cara mengganti ada di src/README.md.
// Pertama kali dicek setelah server menerima sesi akun. Setelah itu izinnya diingat di perangkat (A.gm), supaya naga tidak hilang
// saat server tidak terjangkau. Progres yang sudah punya pets.gm (v2.8-v2.11) juga pernah disetujui server.
const GM_SIDIK=['6d4bf52a63eb865880d1fd31248cd5951c563c6cf4092f77606558b48e380307'];
async function gmCek(){if(gmYa||!A)return;const n=A.nama,s=await turunan('gm',n,n);if(A&&A.nama===n&&GM_SIDIK.includes(s)){gmYa=true;if(!A.gm){A.gm=1;tulisA()}window.__gmSiap&&window.__gmSiap()}}
const gmPernah=()=>{if(!A)return false;if(A.gm)return true;try{return JSON.parse(awal['pilarmas-rpg-v1']).pets.gm!==undefined}catch(e){return false}};
const jam=()=>new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
function putus(){const n=A&&A.nama;A=null;tulisA();status=PESAN.SESI;gambar();if(n&&mulai()&&window.__kabar)window.__kabar('Akun '+n+' terputus','Progres sekarang hanya tersimpan di perangkat ini. Masuk lagi lewat menu awal')}
// Progres di server lebih baru daripada yang dikenal perangkat ini.
function beda(r){const s=sidik(r.data||{});
 if(s===A.sidik||s===A.kirim){catat(r.rev,s);tampil('');setTimeout(simpan,50);return}  // kiriman kita sendiri yang jawabannya hilang
 if(!mulai()&&!belumTerkirim){A.rev=r.rev;A.sidik=s;delete A.kirim;pasang(r.data||{});return}
 pilih(r,s)}
const mulai=()=>!!(window.__mulai&&window.__mulai());
async function cek(){if(!A)return;tampil('Mengecek progres…');const siapa=A.token,r=await kirim({aksi:'muat',nama:A.nama,token:A.token,dasar:A.rev});
 if(!A||A.token!==siapa||muatUlang)return;
 if(r.galat==='SESI'||r.galat==='TIDAK_ADA'){cekSelesai=true;return putus()}
 if(!r.ok){tampil('Belum tersambung ke akun, dicoba lagi otomatis',true);setTimeout(cek,20000);return}
 cekSelesai=true;gmCek();if(r.data){beda(r);return}tampil('Tersimpan online');if(belumTerkirim)simpan()}

/* ---------- tampilan ---------- */
const el=id=>document.getElementById(id);
function tampil(t,buruk){status=t;const s=el('akst');if(s){s.textContent=t;s.classList.toggle('bad',!!buruk)}}
function gambar(){const k=el('akun');if(!k)return;k.textContent='';
 const teks=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small');s.id='akst';teks.append(b,s);k.append(teks);
 const tombol=(t,f,utama)=>{const x=document.createElement('button');x.type='button';x.textContent=t;if(utama)x.className='on';x.addEventListener('click',f);k.append(x);return x};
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
const ringkas=x=>`Level ${x.lv} · ${x.koin} koin`;
function pilih(r,s){henti=true;const a=rpg(r.data||{}),l=rpg(potret()),lokal=l.lv>a.lv||(l.lv===a.lv&&l.xp>a.xp);
 const pakaiAkun=()=>{A.rev=r.rev;A.sidik=s;delete A.kirim;pasang(r.data||{})};
 const pakaiSini=async b=>{b.disabled=true;henti=false;A.rev=r.rev;A.sidik=s;delete A.kirim;tulisA();tutup();if(await simpan()&&window.__kabar)window.__kabar('Progres tersimpan','Progres perangkat ini sekarang dipakai di akunmu')};
 info('Pilih progres yang dipakai',['Akunmu juga dimainkan di perangkat lain, jadi ada dua progres. Yang tidak dipilih akan hilang.'],
  [['Pakai yang di akun ('+ringkas(a)+')',pakaiAkun,!lokal],['Pakai yang di perangkat ini ('+ringkas(l)+')',pakaiSini,lokal]])}
function masukkan(nama,token,r){window.__rflush&&window.__rflush();const lama=potret(),s=sidik(r.data||{});
 const l=rpg(lama),a=rpg(r.data||{}),pakaiAkun=()=>{if(l.lv>1||l.xp>0)set(TAMU,JSON.stringify(lama));A={nama,token,rev:r.rev,sidik:s};pasang(r.data||{})};
 const sama=l.lv===a.lv&&l.xp===a.xp&&l.lv>1; // di level maksimal XP selalu 0, jadi seri belum tentu progresnya sama
 if(sidik(lama)===s||l.lv<a.lv||(l.lv===a.lv&&l.xp<=a.xp&&!sama))return pakaiAkun();
 // progres di perangkat ini lebih tinggi atau berbeda: jangan ditimpa diam-diam
 info('Pilih progres yang dipakai',[sama?'Progres di perangkat ini berbeda dengan yang tersimpan di akun '+nama+'. Yang tidak dipilih tidak dipakai lagi di akun ini.':'Progres di perangkat ini lebih tinggi daripada yang tersimpan di akun '+nama+'.'],[
  ['Pakai yang di perangkat ini ('+ringkas(l)+')',async b=>{b.disabled=true;A={nama,token,rev:r.rev,sidik:s};tulisA();cekSelesai=true;henti=false;gambar();tutup();if(await simpan()&&window.__kabar)window.__kabar('Progres tersimpan','Progres perangkat ini sekarang ada di akun '+nama)},true],
  ['Pakai yang di akun ('+ringkas(a)+')',pakaiAkun]])}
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
 const lanjut=()=>{const a=A;A=null;tulisA();kirim({aksi:'keluar',nama:a.nama,token:a.token},true);let t={};try{t=JSON.parse(get(TAMU))||{}}catch(e){}set(TAMU,null);pasang(t)};
 info('Keluar dari akun '+A.nama+'?',[ok?'Progresmu sudah tersimpan online. Masuk lagi kapan saja untuk melanjutkan.':'Progres terakhir BELUM tersimpan online dan akan hilang kalau kamu keluar sekarang.'],[['Batal',tutup,!ok],['Keluar',lanjut,ok]])}

function pasangUI(){gambar();if(!AKTIF)return;
 el('akform').addEventListener('submit',proses);el('akt1').addEventListener('click',()=>buka('masuk'));el('akt2').addEventListener('click',()=>buka('daftar'));el('aklupa').addEventListener('click',()=>buka('pulih'));
 el('akx').addEventListener('click',tutup);el('aklihat').addEventListener('click',()=>lihat(el('aksandi').type==='password'));
 // tombol game (WASD, B, R, Esc) tidak boleh ikut jalan saat mengisi akun
 for(const n of['keydown','keyup'])D().addEventListener(n,e=>{e.stopPropagation();if(e.key==='Escape'&&!el('akform').hidden)tutup()});
 setInterval(simpan,JEDA);
 addEventListener('visibilitychange',()=>{if(document.hidden)simpan(true)});addEventListener('pagehide',()=>simpan(true));addEventListener('online',()=>simpan());
 if(gmPernah())gmCek().catch(()=>{});
 cek()}
return{pasangUI,simpan,buka,muat:()=>muatUlang,gm:()=>gmYa,info:()=>A&&{nama:A.nama,rev:A.rev}}})();
AKUN.pasangUI();
