/* =====================================================================
   TATA LETAK v1.2 — HUD ringkas ala game mobile, nyaman untuk landscape
   - kartu pemain kecil di kiri atas, peta kecil di kanan atas
   - tombol jadi ikon bulat (sentuh) / pil kecil (desktop)
   - layar penuh + kunci landscape saat Mulai (kalau perangkat mengizinkan)
   - ajakan memutar HP bila main tegak
   ===================================================================== */
{const st=document.createElement('style');st.textContent=`
#hud{display:flex;flex-direction:column;width:236px;max-width:none!important;padding:8px 10px!important;background:linear-gradient(180deg,rgba(9,26,56,.88),rgba(9,26,56,.74));border:1px solid rgba(255,255,255,.16);border-radius:14px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
#hud>b{display:none!important}#uang{display:none!important}
#rpgh{order:1;margin:0!important;padding:0!important;border:0!important}
#rpgh .r1{font-size:12.5px!important;gap:6px}#rpgh .lv{font-size:12px!important;padding:1px 7px!important}
#rpgh .rb{margin-top:4px;height:5px}#rpgh .rb.en{height:11px}#rpgh .rb span{font-size:9px;line-height:11px}
#hud #rq{margin-top:5px;font-size:11.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#hud #rq b{font-size:11.5px!important}
#hud .z{order:2;display:block;margin-top:5px;font-size:11px!important;color:#9fc4ee!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#hud .z:before{content:'📍 '}
#online{order:3;font-size:11px!important;margin-top:2px!important}
#mis{order:4;margin-top:5px!important;padding-top:5px!important;font-size:11.5px!important;line-height:1.3}
#mis .bd{font-size:10.5px!important;margin-top:3px!important}
#toast{padding:8px 16px!important;top:14%!important}#toast b{font-size:17px!important}#toast span{font-size:12.5px!important}
#dlg{width:min(540px,calc(100vw - 24px))!important;max-height:min(62vh,460px);overflow:auto;padding:12px 14px!important}
#dtxt{font-size:15px!important;margin:5px 0 10px!important}#dopts button{font-size:14px!important;padding:8px 14px!important;min-height:42px}
.ibtn{display:flex!important;align-items:center;gap:6px;padding:0 12px!important;min-height:38px!important;font:900 13px Nunito,sans-serif!important;border-radius:20px!important}
.ibtn i{font-style:normal;font-size:15px}
#menuBtn,#waveBtn,#chatBtn,#micBtn,#bagBtn,#temanBtn{right:12px!important;left:auto!important;bottom:auto!important}
#bagBtn{top:156px!important}#menuBtn{top:200px!important}#waveBtn{top:244px!important}#chatBtn{top:288px!important}#micBtn{top:332px!important}#temanBtn{top:376px!important}
#mm{width:150px!important;height:118px!important}
/* --- sentuh: ikon bulat dengan label kecil --- */
body.touch .ibtn{flex-direction:column;justify-content:center;gap:0;width:50px;height:50px;padding:0!important;border-radius:50%!important;min-height:0!important;font-size:9px!important;line-height:1}
body.touch .ibtn i{font-size:18px;line-height:1.05}body.touch .ibtn span{font-size:8.5px;opacity:.9;margin-top:1px}
body.touch #mm{width:132px!important;height:104px!important}
/* landscape (layar pendek): ikon berjajar di bawah peta kecil */
@media (orientation:landscape){body.touch #bagBtn,body.touch #menuBtn,body.touch #waveBtn,body.touch #chatBtn,body.touch #micBtn{top:124px!important}
 body.touch #bagBtn{right:12px!important}body.touch #menuBtn{right:68px!important}body.touch #waveBtn{right:124px!important}body.touch #chatBtn{right:180px!important}body.touch #micBtn{right:236px!important}}
/* portrait: ikon menurun di tepi kanan */
@media (orientation:portrait){body.touch #bagBtn{top:124px!important}body.touch #menuBtn{top:180px!important}body.touch #waveBtn{top:236px!important}body.touch #chatBtn{top:292px!important}body.touch #micBtn{top:348px!important}
 body.touch #hud{width:min(212px,calc(100vw - 168px))}}
@media (max-height:500px){#hud{width:214px;padding:6px 9px!important}#mis .bd{display:none!important}#hud #rq{-webkit-line-clamp:1}
 #mm,body.touch #mm{width:124px!important;height:98px!important}body.touch #bagBtn,body.touch #menuBtn,body.touch #waveBtn,body.touch #chatBtn,body.touch #micBtn{top:116px!important}
 #joy{width:112px!important;height:112px!important;bottom:16px!important;left:18px!important}#knob{width:48px!important;height:48px!important;margin:-24px 0 0 -24px!important}
 #run{bottom:16px!important}#talk{bottom:16px!important;width:62px!important;height:62px!important}#jump{bottom:88px!important}
 #dlg{bottom:8px!important;max-height:72vh}#chat{bottom:12px!important;left:150px!important;width:min(300px,calc(100vw - 420px))!important}}
/* jendela komputer pendek: Naik dan Api pindah ke kolom kedua */
@media (max-height:520px){body:not(.touch) #rideBtn{top:156px!important;right:112px!important}body:not(.touch) #apiBtn{top:200px!important;right:112px!important}}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
#fsBtn{position:fixed;color:#fff;cursor:pointer}
body:not(.touch) #fsBtn{display:none!important}
body.touch #fsBtn{top:124px;right:292px}
@media (orientation:landscape){body.touch #temanBtn{top:124px!important;right:348px!important}}
@media (orientation:landscape) and (max-height:500px){body.touch #temanBtn{top:116px!important}}
@media (orientation:portrait){body.touch #fsBtn{top:404px!important;right:12px!important}body.touch #temanBtn{top:124px!important;right:68px!important}}
/* layar landscape sangat pendek (HP di dalam aplikasi, tinggi < 430px) */
@media (max-height:430px){
 #hud{width:188px!important;padding:5px 8px!important;border-radius:11px}
 #hud .z,#online,#mis{display:none!important}
 #rpgh .r1{font-size:11.5px!important}#rpgh .lv{font-size:11px!important}#rpgh .rb{margin-top:3px;height:4px}#rpgh .rb.en{height:10px}#rpgh .rb span{font-size:8px;line-height:10px}
 #hud #rq,#hud #rq b{font-size:10.5px!important}#hud #rq{margin-top:3px;-webkit-line-clamp:1}
 #mm,body.touch #mm{width:108px!important;height:76px!important;top:8px!important;right:8px!important}
 body.touch .ibtn{width:40px!important;height:40px!important}body.touch .ibtn i{font-size:15px}body.touch .ibtn span{font-size:7.5px}
 body.touch #bagBtn,body.touch #menuBtn,body.touch #waveBtn,body.touch #chatBtn,body.touch #micBtn,body.touch #temanBtn,body.touch #fsBtn{top:8px!important}
 body.touch #bagBtn{right:124px!important}body.touch #menuBtn{right:168px!important}body.touch #waveBtn{right:212px!important}body.touch #chatBtn{right:256px!important}body.touch #micBtn{right:300px!important}body.touch #fsBtn{right:344px!important}body.touch #temanBtn{right:388px!important}
 #joy{width:92px!important;height:92px!important;bottom:10px!important;left:14px!important}#knob{width:40px!important;height:40px!important;margin:-20px 0 0 -20px!important}
 #run{bottom:10px!important;right:12px!important;width:58px!important;height:58px!important;font-size:12px!important}
 #talk{bottom:10px!important;right:78px!important;width:54px!important;height:54px!important;font-size:11px!important}
 #jump{bottom:76px!important;right:18px!important;width:44px!important;height:44px!important}
 #dlg{bottom:6px!important;max-height:80vh;padding:8px 12px!important}#dtxt{font-size:13.5px!important;margin:3px 0 6px!important}#dopts button{min-height:36px;padding:6px 12px!important;font-size:13px!important}
 #chat{bottom:8px!important;left:118px!important}
 #toast{top:8%!important}
}
@media (max-height:430px) and (max-width:620px){#hud{width:160px!important}body.touch #fsBtn,body.touch #micBtn{display:none!important}body.touch #temanBtn{right:300px!important}}

body.inbattle #fsBtn,body.inbattle #hud,body.inbattle #mm,body.inbattle .ibtn,body.inbattle #joy,body.inbattle #run,body.inbattle #jump,body.inbattle #talk,body.inbattle #prompt,body.inbattle #help,body.inbattle #chat,body.inbattle #toast{display:none!important}
#rot{position:fixed;inset:0;z-index:30;display:none;place-items:center;background:rgba(6,18,40,.92);color:#fff;text-align:center;padding:24px}
#rot.on{display:grid}#rot .ph{font-size:64px;display:inline-block;animation:rotp 1.8s ease-in-out infinite}
@keyframes rotp{0%,25%{transform:rotate(0)}55%,100%{transform:rotate(-90deg)}}
#rot b{display:block;font-size:20px;margin:14px 0 6px}#rot p{margin:0 0 18px;color:#b9d3f3;font-size:14px}
#rot button{font:900 14px Nunito,sans-serif;padding:10px 18px;border-radius:22px;border:2px solid rgba(255,255,255,.4);background:transparent;color:#fff;min-height:44px}
@media (prefers-reduced-motion:reduce){#rot .ph{animation:none}}
`;document.head.appendChild(st)}
// tombol: ikon + label
[['bagBtn','🎒','Tas'],['menuBtn','☰','Menu'],['waveBtn','👋','Sapa'],['chatBtn','💬','Chat'],['micBtn','🎤','Mic'],['temanBtn','👫','Teman']].forEach(([id,ic,tx])=>{const b=$(id);if(!b)return;const dot=b.querySelector('.dot');b.innerHTML=`<i>${ic}</i><span>${tx}</span>`;if(dot)b.appendChild(dot);b.classList.add('ibtn');b.setAttribute('aria-label',tx)});
// ajakan memutar HP + layar penuh landscape saat mulai
{const r=document.createElement('div');r.id='rot';r.innerHTML='<div><span class="ph">📱</span><b>Putar HP-mu ke posisi mendatar</b><p>Game ini paling nyaman dimainkan dengan layar landscape.</p><button type="button" id="rotNo">Main tegak saja</button></div>';document.body.appendChild(r);
 let skip=false;try{skip=sessionStorage.getItem('pilarmas-tegak')==='1'}catch(e){}
 const chk=()=>{const t=document.body.classList.contains('touch'),pt=innerHeight>innerWidth;r.classList.toggle('on',t&&pt&&started&&!skip&&$('start').classList.contains('hide'))};
 $('rotNo').addEventListener('click',()=>{skip=true;try{sessionStorage.setItem('pilarmas-tegak','1')}catch(e){}chk()});
 addEventListener('resize',chk);addEventListener('orientationchange',()=>setTimeout(chk,250));setInterval(chk,1500);
 $('go').addEventListener('click',()=>{if(!document.body.classList.contains('touch'))return;
  window.goFull&&goFull(false);
  setTimeout(chk,400)})}

{const b=document.createElement('button');b.id='fsBtn';b.className='card ibtn';b.type='button';b.setAttribute('aria-label','Layar penuh');b.innerHTML='<i>⛶</i><span>Penuh</span>';document.body.appendChild(b);
 const inFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
 const upd=()=>{b.querySelector('span').textContent=inFS()?'Keluar':'Penuh'};
 let tipped=false;
 window.goFull=function(fromBtn){const el=document.documentElement;let p=null;
  try{if(inFS()&&fromBtn){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
   p=el.requestFullscreen?el.requestFullscreen({navigationUI:'hide'}):(el.webkitRequestFullscreen?el.webkitRequestFullscreen():null)}catch(e){p=Promise.reject(e)}
  const fail=()=>{if(inFS())return;if(fromBtn||!tipped){tipped=true;toast('Layar penuh diblokir aplikasi','Buka link game di Chrome, lalu tekan ⛶ Penuh')}};
  if(p&&p.then)p.then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(fail);
  setTimeout(()=>{upd();fail()},700)};
 b.addEventListener('click',()=>goFull(true));
 document.addEventListener('fullscreenchange',upd);document.addEventListener('webkitfullscreenchange',upd)}
