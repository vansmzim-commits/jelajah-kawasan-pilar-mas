/* =====================================================================
   TATA LETAK HUD v2.19 — tiap kelompok tombol punya satu wadah yang mengatur letaknya sendiri, jadi tidak bisa bertumpuk
   #hud  kiri atas : kartu pemain (ketuk = Karakter) dan pelacak misi
   #mm   kanan atas: peta kecil, tempat, jumlah pemain
   #nav  di kiri peta kecil : Tas, Pet, Misi, Teman, Menu
   #sos  di bawah peta kecil: Chat, Sapa, Mic, Kamera
   #aksi kanan bawah        : tombol yang muncul sesuai keadaan (Naik, Api). Tombol situasi baru cukup dimasukkan ke sini
   HP tegak: #nav dan #sos menurun di tepi kanan. Layar pendek (HP mendatar): semuanya mengecil lewat --t dan --pw/--ph.
   ===================================================================== */
{const st=document.createElement('style');st.textContent=`
:root{--t:56px;--pw:176px;--ph:132px;--tp:12px;--kn:max(12px,env(safe-area-inset-right));--kr:max(12px,env(safe-area-inset-left))}
#hud{left:var(--kr);top:var(--tp);width:264px;max-width:none;padding:0;display:flex;flex-direction:column;gap:6px;pointer-events:none}
#rpgh,#lacak{pointer-events:auto;color:#fff;background:rgba(10,29,59,.86);border:0;border-radius:12px;text-align:left;cursor:pointer;font:800 13px/1.25 Nunito,sans-serif}
#rpgh{display:flex;align-items:center;gap:10px;padding:7px 12px 7px 7px;width:100%}
.fto{position:relative;flex:none;width:52px;height:52px;border-radius:11px;box-shadow:inset 0 0 0 2px #d9a521;background:#5d8fd0}.fto{background-position:center!important}.fto.tanda:after{right:-4px;top:-4px}
.fto .lv{position:absolute;left:50%;bottom:-5px;transform:translateX(-50%);min-width:28px;padding:0 5px;border-radius:6px;background:#d9a521;color:#0c2347;font:900 12.5px/17px Nunito,sans-serif;text-align:center}
#rpgh .isi{flex:1;min-width:0;display:block}#rpgh .r1{display:flex;align-items:center;gap:8px;justify-content:space-between}#rnm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:900;font-size:14px}
#rkn{display:flex;align-items:center;gap:4px;color:#ffd76a;font-weight:900;font-variant-numeric:tabular-nums}
#rpgh .rb{display:block;height:5px;margin-top:4px;background:rgba(255,255,255,.16)}#rpgh .rb.en{height:14px}#rent{position:absolute;inset:0;font:900 10.5px/14px Nunito,sans-serif;text-align:center;text-shadow:0 1px 2px #04122a}
#lacak{padding:7px 11px}#rq{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#hud #rq b{color:#ffd76a;font-size:13px;font-weight:800;display:inline}
#mis{margin:5px 0 0;padding:5px 0 0;border-top:1px solid rgba(255,255,255,.16);font-size:12.5px;color:#dbe8fa}#mis[hidden],#badge[hidden]{display:none}
#mm{right:var(--kn);top:var(--tp);width:var(--pw);height:var(--ph);border:2px solid rgba(10,29,59,.86);border-radius:12px}#mm canvas{border-radius:10px}
#mmk{position:absolute;left:0;right:0;bottom:0;display:flex;gap:6px;justify-content:space-between;padding:3px 7px;background:rgba(10,29,59,.86);font:800 11px/1.3 Nunito,sans-serif;color:#fff}
#hud #zone,#mmk #zone{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#mmk #online{margin:0;font-size:11px;white-space:nowrap;flex:none}#online.on:before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:#4ade80;margin-right:4px}
#nav,#sos,#aksi{position:fixed;display:flex;gap:6px;z-index:3}
#nav{top:var(--tp);right:calc(var(--kn) + var(--pw) + 8px)}
#sos{top:calc(var(--tp) + var(--ph) + 8px);right:var(--kn);min-width:var(--pw)}#sos .ibtn{flex:1;width:auto;min-width:44px;font-size:11.5px}#sos{justify-content:flex-end}#kamBtn{letter-spacing:-.02em}
#aksi{right:var(--kn);bottom:16px;flex-direction:row-reverse}#aksi .ibtn{width:64px;height:64px}
.ibtn{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:var(--t);height:var(--t);padding:0;border:0;border-radius:12px;background:rgba(10,29,59,.86);color:#fff;font:800 11.5px/1 Nunito,sans-serif;cursor:pointer;touch-action:manipulation}
.ibtn .ikg{width:22px;height:22px}.ibtn:active{transform:scale(.95)}#nav .ibtn .ikg{color:#ffd76a}
@media(hover:hover){.ibtn:hover,#rpgh:hover{background:#1d4478}}
#nav #menuBtn{background:#d9a521;color:#0c2347}#nav #menuBtn .ikg{color:#0c2347}
#nav .tanda:after{right:4px;top:4px}#petBtn u{position:absolute;left:10px;right:10px;bottom:3px;height:3px;border-radius:2px;background:rgba(255,255,255,.2);overflow:hidden}#petBtn u[hidden]{display:none}#petBtn u i{display:block;height:100%;background:#4ade80}
#temanBtn .dot{display:none;position:absolute;right:3px;top:3px;min-width:17px;padding:0 4px;border-radius:6px;background:#16a34a;color:#fff;font:900 11px/17px Nunito,sans-serif}#temanBtn .dot.on{display:block}#temanBtn .dot.baru{background:#ef4444}
#micBtn{display:none}#micBtn.show{display:flex}#micBtn.on{background:#d9a521;color:#0c2347}
#rideBtn{display:none!important;background:#1f5290}#rideBtn.show,#apiBtn.show{display:flex!important}
#help{transition:opacity .6s,visibility .6s;background:rgba(10,29,59,.86);border:0}#help.padam{opacity:0;visibility:hidden}
#toast{padding:8px 16px;top:14%}#toast b{font-size:17px}#toast span{font-size:12.5px}
#dlg{width:min(540px,calc(100vw - 24px));max-height:min(62vh,460px);overflow:auto;padding:12px 14px}
#dtxt{font-size:15px;margin:5px 0 10px}#dopts button{font-size:14px;padding:8px 14px;min-height:42px}
/* sentuh: tombol situasi di sebelah kiri tombol lari, lompat, dan bicara */
body.touch{--t:50px;--pw:158px;--ph:112px}body.touch #aksi{right:180px;bottom:30px;flex-direction:column-reverse}body.touch #aksi .ibtn{width:58px;height:58px}
/* HP tegak */
@media (orientation:portrait) and (max-width:700px){body.touch #hud{width:calc(100vw - var(--pw) - 32px)}body.touch #nav{flex-direction:column;right:var(--kn);top:calc(var(--tp) + var(--ph) + 8px)}
 body.touch #sos{flex-direction:column;min-width:0;right:calc(var(--kn) + var(--t) + 6px)}body.touch #sos .ibtn{flex:none;width:var(--t)}body.touch #aksi{right:104px;bottom:112px}body.touch #ksBar,body.touch #axHud{bottom:242px!important}body.touch.ks #chat,body.touch.axh #chat{bottom:306px!important}body.touch{--pw:132px;--ph:100px}#toast{top:190px;left:calc(50% - 56px);max-width:calc(100vw - 150px)}#rpgh{padding-right:8px;gap:8px}#rkn{font-size:12px}#rpgh .r1{flex-wrap:wrap;gap:0 6px}#rnm{flex-basis:100%}}
@media (orientation:portrait) and (max-width:700px) and (max-height:700px){body.touch{--t:44px;--ph:80px}}
/* layar pendek: HP mendatar dan jendela komputer kecil */
@media (max-height:500px){:root,body.touch{--t:46px;--pw:138px;--ph:98px;--tp:8px}#hud{width:226px;gap:5px}.fto{width:44px;height:44px}#lacak{padding:5px 10px;font-size:12px}#rq{-webkit-line-clamp:1}#hud #rq b{font-size:12px}#mis{font-size:11.5px}
 #joy{width:112px;height:112px;bottom:16px;left:18px}#knob{width:48px!important;height:48px!important;margin:-24px 0 0 -24px!important;left:50%!important;top:50%!important}
 #run{bottom:16px}#talk{bottom:16px;width:62px;height:62px}#jump{bottom:88px}body.touch #aksi{right:168px;bottom:18px}body.touch #aksi .ibtn{width:52px;height:52px}
 #dlg{bottom:8px;max-height:72vh}body.touch #chat{bottom:12px;left:150px;width:min(300px,calc(100vw - 420px))}}
@media (max-height:430px){:root,body.touch{--t:46px;--pw:124px;--ph:80px}.ibtn{font-size:11.5px;gap:2px;border-radius:10px}.ibtn .ikg{width:18px;height:18px}#nav,#sos{gap:4px}#sos .ibtn{height:44px;min-width:46px;font-size:11.5px}#sos{top:calc(var(--tp) + var(--ph) + 5px)}
 #hud{width:200px}#rpgh{padding:5px 9px 6px 5px;gap:8px}.fto{width:38px;height:38px}.fto .lv{font-size:11px;line-height:14px}#rnm{font-size:12.5px}#rkn{font-size:11.5px}#rpgh .rb.en{height:12px;margin-top:3px}#rent{line-height:12px;font-size:11px}#rpgh .rb{height:4px;margin-top:3px}#mis{display:none}#mmk{font-size:11px;padding:2px 6px}#mmk #online{font-size:11px}
 #joy{width:92px;height:92px;bottom:10px;left:14px}#knob{width:40px!important;height:40px!important;margin:-20px 0 0 -20px!important}
 #run{bottom:10px;right:12px;width:58px;height:58px;font-size:12px}#talk{bottom:10px;right:78px;width:60px;height:60px;font-size:12px}#jump{bottom:76px;right:17px;width:48px;height:48px}body.touch #aksi{right:146px;bottom:11px}
 #dlg{bottom:6px;max-height:80vh;padding:8px 12px}#dtxt{font-size:14.5px;margin:3px 0 6px}#dopts button{min-height:44px;padding:6px 14px;font-size:14px}body.touch #chat{bottom:8px;left:118px}#toast{top:58px}}
@media (max-height:430px) and (max-width:620px){#hud{width:158px}.fto{width:32px;height:32px}#rkn .ikg{display:none}#nav{gap:3px}:root,body.touch{--t:44px;--pw:112px}#sos .ibtn{min-width:44px}#toast,body.aksl #toast{top:98px!important;left:calc(50% - 40px);max-width:236px}}
@media (max-height:430px) and (max-width:700px){body.touch #aksi{right:74px;bottom:70px}}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
body.tl #nav,body.tl #sos,body.tl #aksi,body.inbattle #nav,body.inbattle #sos,body.inbattle #aksi,body.axc #nav,body.axc #sos,body.axc #aksi{display:none}

body.inbattle #hud,body.inbattle #mm,body.inbattle .ibtn,body.inbattle #joy,body.inbattle #run,body.inbattle #jump,body.inbattle #talk,body.inbattle #prompt,body.inbattle #help,body.inbattle #chat,body.inbattle #toast{display:none!important}
#rot{position:fixed;inset:0;z-index:30;display:none;place-items:center;background:rgba(6,18,40,.92);color:#fff;text-align:center;padding:24px}
#rot.on{display:grid}#rot .ph{font-size:64px;display:inline-block;animation:rotp 1.8s ease-in-out infinite}
@keyframes rotp{0%,25%{transform:rotate(0)}55%,100%{transform:rotate(-90deg)}}
#rot b{display:block;font-size:20px;margin:14px 0 6px}#rot p{margin:0 0 18px;color:#b9d3f3;font-size:14px}
#rot button{font:900 14px Nunito,sans-serif;padding:10px 18px;border-radius:22px;border:2px solid rgba(255,255,255,.4);background:transparent;color:#fff;min-height:44px}
@media (prefers-reduced-motion:reduce){#rot .ph{animation:none}}
`;document.body.appendChild(st)}// di body: gaya game dasar juga di body dan harus kalah
// ajakan memutar HP + layar penuh landscape saat mulai
{const r=document.createElement('div');r.id='rot';r.innerHTML='<div><span class="ph">📱</span><b>Putar HP-mu ke posisi mendatar</b><p>Game ini paling nyaman dimainkan dengan layar landscape.</p><button type="button" id="rotNo">Main tegak saja</button></div>';document.body.appendChild(r);
 let skip=false;try{skip=sessionStorage.getItem('pilarmas-tegak')==='1'}catch(e){}
 const chk=()=>{const t=document.body.classList.contains('touch'),pt=innerHeight>innerWidth;r.classList.toggle('on',t&&pt&&started&&!skip&&$('start').classList.contains('hide'))};
 $('rotNo').addEventListener('click',()=>{skip=true;try{sessionStorage.setItem('pilarmas-tegak','1')}catch(e){}chk()});
 addEventListener('resize',chk);addEventListener('orientationchange',()=>setTimeout(chk,250));setInterval(chk,1500);
 $('go').addEventListener('click',()=>{if(!document.body.classList.contains('touch'))return;
  window.goFull&&goFull(false);
  setTimeout(chk,400)})}

// layar penuh: diminta saat Mulai dan dari jendela Menu
{const inFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);let tipped=false;
 window.goFull=function(fromBtn){const el=document.documentElement;let p=null;
  try{if(inFS()&&fromBtn){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
   p=el.requestFullscreen?el.requestFullscreen({navigationUI:'hide'}):(el.webkitRequestFullscreen?el.webkitRequestFullscreen():null)}catch(e){p=Promise.reject(e)}
  const fail=()=>{if(inFS()||(window.__app&&__app.app))return;if(fromBtn||!tipped){tipped=true;toast('Layar penuh diblokir aplikasi','Buka link game di Chrome, lalu pilih Menu dan Layar penuh')}};
  if(p&&p.then)p.then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(fail);
  setTimeout(fail,700)}}
