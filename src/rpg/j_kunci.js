/* v2.20: kunci kamera. Terkunci = kamera menunduk tetap, pelan-pelan berputar sendiri ke belakang pemain, dan geseran
   layar diabaikan. Bebas = v2.18 (geser ke segala arah). Pilihan disimpan per perangkat, bukan per akun.
   kameraKunci(true/false) mengubahnya dari mana saja; tombol dan baris menu ikut berubah. */
var KUNCI=false;try{KUNCI=localStorage.getItem('pilarmas-kamera')==='kunci'}catch(e){}
{const st=document.createElement('style');st.textContent=`
#kamBtn{position:fixed;color:#fff;cursor:pointer;right:112px;top:156px}#kamBtn.on{background:#fff!important;color:#10335f!important;border-color:#d9a521!important}
@media (orientation:landscape){body.touch #kamBtn{top:180px;right:12px}}
@media (orientation:portrait){body.touch #kamBtn{top:236px;right:68px}}
@media (max-height:500px){body.touch #kamBtn{top:172px}}
@media (max-height:430px){body.touch #kamBtn{top:92px!important;right:12px!important}}
@media (max-height:520px){body:not(.touch) #kamBtn{top:244px;right:112px}}
body.tl #kamBtn{display:none!important}
#kamrow{display:flex;gap:6px;align-items:center;flex-wrap:wrap;color:#5b6f8c;font-weight:900;font-size:13px}#kamrow button{font:800 13px Nunito,sans-serif;padding:6px 12px;border-radius:20px;border:2px solid #d5deea;background:transparent;color:#10335f;cursor:pointer;min-height:36px}#kamrow button.on{background:#10335f;color:#fff;border-color:#10335f}`;document.head.appendChild(st);
const b=document.createElement('button');b.id='kamBtn';b.type='button';b.className='card ibtn';b.innerHTML='<i></i><span></span>';document.body.appendChild(b);
const segar=()=>{b.classList.toggle('on',KUNCI);b.setAttribute('aria-pressed',KUNCI);b.setAttribute('aria-label',KUNCI?'Kamera terkunci, tekan untuk membebaskan':'Kamera bebas, tekan untuk mengunci');b.firstChild.textContent=KUNCI?'🔒':'🔓';b.lastChild.textContent='Kamera';
 document.querySelectorAll('#kamrow button').forEach(q=>{const on=(q.dataset.k==='1')===KUNCI;q.classList.toggle('on',on);q.setAttribute('aria-pressed',on)})};
window.kameraKunci=(v,diam)=>{KUNCI=!!v;try{localStorage.setItem('pilarmas-kamera',KUNCI?'kunci':'bebas')}catch(e){}segar();
 if(!diam)KUNCI?toast('🔒 Kamera terkunci','Kamera mengikuti dari belakang, tidak perlu digeser'):toast('🔓 Kamera bebas','Geser layar untuk melihat ke segala arah')};
b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();kameraKunci(!KUNCI);b.blur()});
document.querySelectorAll('#kamrow button').forEach(q=>q.addEventListener('click',()=>kameraKunci(q.dataset.k==='1',true)));
addEventListener('keydown',e=>{if(e.code!=='KeyK'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!playing||dlgOpen||/^(INPUT|TEXTAREA)$/.test((e.target&&e.target.tagName)||''))return;kameraKunci(!KUNCI)});
// geser layar saat terkunci: diingatkan sekali saja
let geser=0,ingat=false;window.__kunciGeser=(dx,dy)=>{if(!playing||ingat)return;geser+=Math.hypot(dx,dy);if(geser>120){ingat=true;toast('🔒 Kamera sedang terkunci','Tekan tombol Kamera untuk melihat bebas')}};
// dipanggil tiap gambar sebelum kamera ditempatkan. Lari ke arah kamera (mundur) tidak memutar kamera.
window.__kunciTick=(dt,jalan)=>{pitch+=(.38-pitch)*Math.min(1,dt*5);if(!jalan||DRIVE||FLY)return;const d=pl.rotation.y+Math.PI-yaw,c=Math.cos(d);yaw+=Math.sin(d)*Math.max(0,Math.min(1,(c+.5)*2))*.8*dt};
segar()}
