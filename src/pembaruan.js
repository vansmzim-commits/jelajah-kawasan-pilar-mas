/* v2.4.2: halaman yang tersimpan di browser memeriksa versi terbaru (versi.json) lalu memuatnya.
   Di menu awal langsung dimuat ulang; saat bermain hanya muncul tombol supaya permainan tidak terputus. */
(()=>{const V='@VERSI@',K='pilarmas-versi-dicoba';let sibuk=0,akhir=0,main=0;
if(!/\.github\.io$|^localhost$/.test(location.hostname))return;
const coba=()=>{try{return sessionStorage.getItem(K)}catch(e){return null}};
const aman=()=>!main&&!document.querySelector('#akd.on')&&!/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName||'');
// isi cache halaman diganti dulu, baru dimuat ulang; kalau isinya belum versi baru, tunggu pemeriksaan berikutnya
const muat=async v=>{const r=await fetch(location.pathname,{cache:'reload'}),t=await r.text();if(!r.ok||!t.includes("const V='"+v+"'"))return false;
 try{sessionStorage.setItem(K,v)}catch(e){return false}location.reload();return true};
const tombol=v=>{if(document.getElementById('vbaru'))return;const b=document.createElement('button');b.id='vbaru';b.textContent='✨ Versi baru siap · Muat ulang';
 b.style.cssText='position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:150;min-height:44px;padding:0 18px;border:2px solid #fff;border-radius:22px;background:#d9a521;color:#10335f;font:900 14px Nunito,sans-serif;cursor:pointer;pointer-events:auto;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.35)';
 b.onclick=async()=>{b.disabled=true;b.textContent='Memuat versi baru…';let ok=false;try{ok=await muat(v)}catch(e){}if(!ok)b.remove()};document.body.appendChild(b)};
const cek=async()=>{if(sibuk||Date.now()-akhir<30000)return;sibuk=1;akhir=Date.now();
 try{const r=await fetch('versi.json?t='+Date.now(),{cache:'no-store'});if(r.ok){const v=(await r.json()).v;
  if(/^\d+\.\d+\.\d+$/.test(v)&&v!==V){if(aman()&&coba()!==v)await muat(v);else if(document.body)tombol(v)}}}catch(e){}
 sibuk=0};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#go'))main=1},true);
cek();setInterval(cek,300000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)cek()})})();
