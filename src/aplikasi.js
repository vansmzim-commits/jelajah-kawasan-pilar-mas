/* v2.90.0: game dipasang sebagai aplikasi (PWA) di HP dan komputer, tanpa toko aplikasi.
   Tombol [data-pasang] ada di menu awal (start_ui.py) dan di Menu > Pengaturan (rpg/h_menu.js).
   Android dan Chrome/Edge memasang langsung; perangkat lain mendapat langkah-langkah sesuai browsernya. */
window.__app=(()=>{const UA=navigator.userAgent,WEB='https://vansmzim-commits.github.io/jelajah-kawasan-pilar-mas/',K='pilarmas-app';
const resmi=/\.github\.io$|^localhost$/.test(location.hostname);
// dinilai sekali saat dibuka: tab biasa yang sedang layar penuh juga cocok dengan display-mode fullscreen
const apk=/ PilarMasApp\//.test(UA); // aplikasi Android sendiri (src/android), layarnya selalu penuh
const app=apk||navigator.standalone===true||['standalone','fullscreen','minimal-ui','window-controls-overlay'].some(m=>matchMedia('(display-mode: '+m+')').matches);
const ios=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),android=/Android/.test(UA),hp=ios||android;
const mac=!ios&&/Macintosh/.test(UA),safari=/Safari\//.test(UA)&&!/Chrom(e|ium)|CriOS|FxiOS|EdgiOS|Edg\/|OPR\//.test(UA),firefox=/Firefox|FxiOS/.test(UA);
const dalam=/; wv\)|FBAN|FBAV|Instagram|WhatsApp|Line\/|TikTok|musical_ly|BytedanceWebview/i.test(UA)||(ios&&!/Safari\//.test(UA)); // browser di dalam aplikasi lain tidak bisa memasang
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const berprogres=()=>{try{const r=JSON.parse(get('pilarmas-rpg-v1'))||{};return(r.lv||1)>1||(r.xp||0)>0}catch(e){return false}},berakun=()=>!!get('pilarmas-akun');
// APK dan Safari punya tempat simpan sendiri, terpisah dari browsernya
const pisah=apk||ios||(mac&&safari);
let acara=null,D=null,balik=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();acara=e;set(K,null);segar()});
addEventListener('appinstalled',()=>{acara=null;set(K,'1');segar();
 tampil('Pilar Mas sudah terpasang',[],hp?'Cari ikon Pilar Mas di layar utama atau daftar aplikasi HP. Mulai sekarang tinggal tekan ikon itu untuk bermain.':'Cari ikon Pilar Mas di desktop atau di menu aplikasi komputer. Mulai sekarang tinggal klik ikon itu untuk bermain.')});
if(resmi){addEventListener('load',()=>{if(navigator.serviceWorker)setTimeout(()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{}),4000)});
 if(app&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})} // minta browser tidak membuang simpanan saat memori penuh
const perlu=()=>!app&&!get(K);
const segar=()=>{document.querySelectorAll('[data-pasang]').forEach(b=>{b.hidden=!perlu()});
 const i=document.getElementById('appinfo');if(i)i.hidden=!(app&&pisah&&!berprogres()&&!berakun())};
function langkah(){
 if(dalam&&android)return['Buka di Chrome dulu',['Tekan tombol di bawah untuk membuka game di Chrome.','Di sana tekan lagi <b>Pasang aplikasi</b>.'],'Aplikasi yang sedang dipakai ini tidak bisa memasang game.'];
 if(dalam)return['Buka di Safari dulu',['Tekan menu <b>⋯</b> atau ikon Safari, lalu pilih <b>Buka di Safari</b>.','Di sana tekan lagi <b>Pasang aplikasi</b>.'],'Aplikasi yang sedang dipakai ini tidak bisa memasang game.'];
 if(ios)return['Pasang di '+(/iPhone/.test(UA)?'iPhone':'iPad'),['Tekan tombol <b>Bagikan</b> '+BAGI+' di browser. Kalau tidak terlihat, tekan <b>⋯</b> dulu.','Geser ke bawah, pilih <b>Tambah ke Layar Utama</b> (Add to Home Screen).','Kalau ada pilihan <b>Buka sebagai App Web</b>, biarkan menyala, lalu tekan <b>Tambah</b>.'],''];
 if(android)return['Pasang di HP',['Tekan menu browser <b>⋮</b> (di Samsung Internet dan Firefox: <b>☰</b> atau <b>⋮</b>).','Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.','Tekan <b>Instal</b>. Ikon Pilar Mas muncul di layar utama.'],'Menunya tidak ada? Tekan <b>Buka di Chrome</b>. Ikonnya sudah ada tapi tidak mau terbuka? Hapus ikon itu, lalu pasang lagi lewat Chrome.'];
 if(mac&&safari)return['Pasang di Mac',['Di bilah menu atas klik <b>File</b>.','Pilih <b>Tambahkan ke Dock</b> (Add to Dock), lalu klik <b>Tambah</b>.'],''];
 if(firefox)return['Pasang di komputer',['Buka link game ini di <b>Chrome</b> atau <b>Microsoft Edge</b>.','Klik <b>Pasang di komputer</b> di menu awal, lalu <b>Instal</b>.'],'Link game: '+WEB];
 return['Pasang di komputer',['Klik ikon pasang di ujung kanan kotak alamat, atau buka menu <b>⋮</b> / <b>⋯</b>.','Chrome: <b>Transmisikan, simpan, dan bagikan</b>, lalu <b>Instal halaman sebagai aplikasi</b>. Edge: <b>Aplikasi</b>, lalu <b>Instal situs ini sebagai aplikasi</b>.','Klik <b>Instal</b>. Ikon Pilar Mas muncul di komputer.'],'Kalau sudah pernah dipasang, cari ikon Pilar Mas di desktop atau menu aplikasi.']}
const BAGI='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
function tutup(){if(D)D.classList.remove('on');if(balik&&balik.focus)balik.focus();balik=null}
function tampil(judul,isi,ket,tombol){
 if(!D){D=document.createElement('div');D.id='appd';D.setAttribute('role','dialog');D.setAttribute('aria-modal','true');D.setAttribute('aria-labelledby','appj');document.body.appendChild(D);
  D.addEventListener('click',e=>{if(e.target===D)tutup()});
  D.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')tutup()})}
 if(!D.classList.contains('on'))balik=document.activeElement;
 D.innerHTML='<div class="appc"><h3 id="appj">'+judul+'</h3>'+(isi.length?'<ol>'+isi.map(x=>'<li><span>'+x+'</span></li>').join('')+'</ol>':'')+(ket?'<p>'+ket+'</p>':'')+'<div class="appb"></div></div>';
 const w=D.querySelector('.appb'),tb=(t,f,alt)=>{const b=document.createElement('button');b.type='button';b.className='akbtn'+(alt?' alt':'');b.textContent=t;b.onclick=f;w.append(b);return b};
 (tombol||[]).forEach(([t,f])=>tb(t,f));const x=tb(tombol&&tombol.length?'Nanti saja':'Mengerti',tutup,!!(tombol&&tombol.length));D.classList.add('on');(w.firstChild||x).focus()}
function panduan(){const[j,l,k]=langkah();
 tampil(j,l,k,android?[['Buka di Chrome',()=>{location.href='intent://'+location.host+location.pathname+'#Intent;scheme=https;package=com.android.chrome;end'}]]:null)}
async function pasang(){
 if(!resmi)return tampil('Pasang dari web game',['Buka link di bawah dengan <b>'+(ios?'Safari':'Chrome')+'</b>.','Di sana tekan lagi tombol <b>Pasang</b>.'],'<b style="user-select:all;-webkit-user-select:all">'+WEB+'</b>',[['Buka web game',()=>open(WEB,'_blank','noopener')]]);
 // Satu acara hanya bisa dipakai sekali. Di sebagian HP jendela Instal tidak muncul dan browser diam saja, atau pemasangan berjalan tanpa
 // tanda apa pun, jadi setiap langkah selalu ditulis di layar.
 if(acara){const a=acara,t=Date.now(),lain=[['Pakai cara lain',panduan]];acara=null;
  try{const j=a.prompt();tampil('Tekan Instal',[],'Browser sedang membuka jendela pemasangan. Tekan <b>Instal</b> di jendela itu. Kalau jendelanya tidak muncul, pakai cara lain.',lain);await j;
   const h=await a.userChoice;if(get(K))return;
   if(h.outcome==='accepted')tampil('Sedang dipasang',[],hp?'Tunggu sampai 1 menit. Kalau sudah selesai, ikon Pilar Mas muncul di layar utama atau daftar aplikasi. Kalau tidak muncul juga, pakai cara lain.':'Tunggu sebentar. Kalau sudah selesai, ikon Pilar Mas muncul di komputer.',lain);
   else if(Date.now()-t<1500)panduan();else tutup()}catch(e){panduan()}return}
 // Di iPhone dan Safari progres tidak ikut ke aplikasi, kecuali disimpan di akun
 const kotak=document.querySelector('#start');
 if(pisah&&!dalam&&berprogres()&&!berakun())return tampil('Simpan progresmu dulu',[],'Di '+(ios?'iPhone dan iPad':'Safari')+', aplikasi punya tempat simpan sendiri. Buat akun dulu, lalu masuk dengan akun itu di aplikasi, supaya level dan perlengkapanmu ikut.',
  [...(kotak&&getComputedStyle(kotak).display!=='none'?[['Buat akun',()=>{tutup();const b=[...document.querySelectorAll('#akun button')].find(x=>x.textContent==='Daftar');if(b)b.click()}]]:[]),['Lanjut memasang',panduan]]);
 panduan()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pasang]');if(b)pasang()});
document.addEventListener('DOMContentLoaded',()=>{const t=document.querySelector('#pasang b');if(t)t.textContent=hp?'Pasang di HP':'Pasang di komputer';segar()});
return{app,apk,perlu,pasang}})();
