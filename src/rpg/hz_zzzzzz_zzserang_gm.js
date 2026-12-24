/* =====================================================================
   SERANGAN PANGGILAN GM v2.51 — mengatur kapan dan bagaimana armada Nox datang.
     SGG.c perintah terakhir yang berlaku: {w kapan dibuat, t detik nol, g gelombang (-1 semua), k kekuatan 0..2, s kapan dihentikan}
     srWaktu()  satu-satunya tempat yang menentukan serangan mana yang berjalan dan sudah detik ke berapa:
                panggilan GM, lalu latihan, lalu jadwal tiap jam
   Jaringan: presence "y" = [w,t,g,k,s]. Perintah terbaru menang, dan setiap pemain meneruskannya,
   jadi serangan tetap sama walau GM keluar. Tombolnya hanya untuk akun GM (AKUN.gm()).
   ===================================================================== */
const SGK=[{n:'Ringan',kl:.6,mk:.75,hp:.7},{n:'Normal',kl:1,mk:1,hp:1},{n:'Dahsyat',kl:1.7,mk:1.35,hp:1.6}],SGJ=[['Lengkap',-1],['Darat',0],['Udara',1],['Kapsul',2],['Raksasa',3]],SGD=[['Sekarang',12],['1 menit',60],['5 menit',300]],SGG={c:null,p:{d:12,g:-1,k:1},cek:0};
const sgLama=g=>g<0?SRD:g===3?120:80+SRD-SRX+24;
// satu gelombang saja: pembukaan 20 detik, gelombangnya 60 detik, lalu langsung ke tembakan Meriam Surya Agung
const sgT=(g,e)=>g<0||e<20?e:g===3||e<80?SRW[g]+e-20:SRX-24+e-80;
const sgHidup=(c,k)=>c.s?k<c.s+SRD+60:k<c.t+sgLama(c.g)+60;
function srWaktu(){const k=srKini(),c=SGG.c,h=(k+SRA)%SRJ-SRA,m=k-h;
 if(c){const e=(c.s||k)-c.t,L=sgLama(c.g);if(c.s){const u=k-c.s;if(u<46&&e>-SRA&&e<L)return{id:'g'+c.t,T:SRD+u,sisa:0,g:c.g,k:c.k,gm:1,henti:1};if(c.s>=m-SRA&&c.s<m+SRD&&k<m+SRD+46)return{id:'j'+m.toFixed(0),T:SRD+u,sisa:0,g:-1,k:1,henti:1}}
  else if(e>=-SRA&&e<L+46)return{id:'g'+c.t,T:sgT(c.g,e),sisa:e<0?-e:L-e,g:c.g,k:c.k,gm:1}}
 if(SRG.lat){const T=k-SRG.lat;if(T<SRD+46)return{id:'l'+SRG.lat,T,sisa:T<0?-T:SRD-T,g:-1,k:1,lat:1};SRG.lat=0}
 return{id:'j'+m.toFixed(0),T:h,sisa:h<0?-h:SRD-h,g:-1,k:1}}
// berapa detik lagi serangan berikutnya datang
function srNanti(){const k=srKini(),c=SGG.c,a=SRJ-k%SRJ;return c&&!c.s&&c.t>k?Math.min(a,c.t-k):a}
const sgJam=d=>{d=Math.max(0,Math.ceil(d));return(d/60|0)+':'+String(d%60).padStart(2,'0')};

/* ---------- jaringan ---------- */
function sgTerima(v,sendiri){if(!Array.isArray(v)||v.length!==5||!v.every(n=>typeof n==='number'&&isFinite(n)))return;const[w,t,g,k,s]=v,kini=srKini(),L=SGG.c;if(L&&w<=L.w||w>kini+90||t>kini+900||t<w-5&&!s||![-1,0,1,2,3].includes(g)||!SGK[k])return;const c={w,t,g,k,s};if(!sgHidup(c,kini))return;SGG.c=c;try{localStorage.setItem('pilarmas-serangan',JSON.stringify(v))}catch(e){}
 if(sendiri||!started||!playing)return;if(!s&&RS.tp&&RS.tp.includes('luna')&&!B)rtoast('👑 GM memanggil armada Nox!',diBln(pl.position)?`Serangan tiba ${sgJam(t-kini)} lagi`:'Kota Luna Raya di Bulan akan diserang')}
function sgTick(){const k=srKini();if(SGG.c&&!sgHidup(SGG.c,k))SGG.c=null;if(MP.av)for(const a of MP.av.values())if(a.tgt&&a.tgt.y)sgTerima(a.tgt.y)}
window.__srg=()=>{const c=SGG.c;return c&&sgHidup(c,srKini())?[c.w,c.t,c.g,c.k,c.s]:0};
try{const v=JSON.parse(localStorage.getItem('pilarmas-serangan'));if(v)sgTerima(v,1)}catch(e){}
const sgKirim=v=>{sgTerima(v,1);window.__mpSend&&window.__mpSend(true)},sgB=n=>Math.round(n*10)/10;
function sgMulai(){if(!AKUN.gm())return;const p=SGG.p,k=sgB(srKini()),di=BLN.siap&&diBln(pl.position);SRG.lat=0;sgKirim([Math.max(k,SGG.c?SGG.c.w+.1:0),sgB(k+p.d),p.g,p.k,0]);sgPanel(false);rtoast('👑 Armada Nox dipanggil!',di?`Tiba ${sgJam(p.d)} lagi`:'Pergi ke Bulan untuk melihat serangannya')}
// bisa dihentikan: panggilan yang belum datang, atau serangan yang sedang berjalan
const sgAda=()=>{const W=srWaktu();return !W.henti&&(!!W.lat||W.T>=-SRA&&W.T<SRD-1||!!(SGG.c&&!SGG.c.s&&SGG.c.t>srKini()))};
function sgHenti(){if(!AKUN.gm()||!sgAda())return;const k=sgB(srKini()),W=srWaktu(),c=SGG.c;if(W.lat){SRG.lat=0;if(SRG.on)srTutup()}else sgKirim([Math.max(k,c?c.w+.1:0),W.gm||c&&!c.s&&c.t>k&&!(W.T>=-SRA&&W.T<SRD-1)?c.t:sgB(k-W.T),W.gm?W.g:-1,W.gm?W.k:1,k]);sgPanel(false);rtoast('👑 Serangan dihentikan','Robot penjaga kembali ke hanggar')}

/* ---------- panel GM ---------- */
{const e=document.createElement('div');e.id='sgP';e.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="sgH"></div>';document.body.appendChild(e);const s=document.createElement('style');s.textContent=`#sgP{position:fixed;inset:0;z-index:30;display:none;place-items:center;background:rgba(2,8,22,.55);color:#fff;font-family:Nunito,sans-serif}#sgP.on{display:grid}#sgP>div{width:min(520px,calc(100vw - 24px));max-height:calc(100dvh - 20px);overflow:auto;box-sizing:border-box;padding:12px 16px 14px;border-radius:16px;background:#0b1c3c;border:1px solid rgba(255,210,63,.5)}#sgP header{display:flex;align-items:center;justify-content:space-between;gap:10px}#sgP h3{margin:0;font-size:18px}#sgP p{margin:2px 0 8px;font-size:13px;font-weight:700;color:#c9d8f2}#sgP .b{display:grid;grid-template-columns:82px 1fr;align-items:center;gap:8px;margin-top:7px;font-size:13.5px;font-weight:800}#sgP .c{display:flex;gap:6px}#sgP button{min-height:42px;padding:0 8px;border-radius:11px;border:1px solid rgba(147,197,253,.35);background:#14305f;color:#fff;font:800 13px Nunito,sans-serif;cursor:pointer}#sgP .c button{flex:1;min-width:0}#sgP button[aria-pressed=true]{background:#ffd23f;border-color:#ffd23f;color:#2b1600}#sgP button:focus-visible{outline:3px solid #7be9ff;outline-offset:2px}#sgP header button{width:42px;flex:none}#sgP .a{display:flex;gap:8px;margin-top:12px}#sgP .a button{flex:1;min-height:46px;font-size:15px}#sgP .a .m{flex:2;background:#dc2626;border-color:#ff8a8a}#sgP .a button:disabled{opacity:.45;cursor:default}
#srA{display:none;pointer-events:auto;margin:5px 0 0 6px;min-height:34px;padding:0 12px;border-radius:17px;border:1.5px solid #ffd23f;background:#2a1740;color:#ffd23f;font:900 12.5px Nunito,sans-serif;cursor:pointer}#srU.gm #srA{display:inline-block}#srU.tunggu{background:rgba(12,28,60,.82);border-color:rgba(147,197,253,.4)}#srU.tunggu #srB,#srU.tunggu p,#srU.tunggu #srG{display:none!important}body.mek #srA{margin-left:0}@media (max-height:430px){#sgP>div{padding:8px 14px 10px}#sgP .b{margin-top:5px}#sgP button{min-height:38px}#sgP .a{margin-top:8px}#srA{min-height:32px;font-size:11px;padding:0 7px;margin:4px 0 0 4px}#srU.gm #srG{padding:0 7px;font-size:11px}body:not(.mek) #srU.gm{padding-left:5px;padding-right:5px}}`;document.head.appendChild(s);
 const b=document.createElement('button');b.type='button';b.id='srA';b.textContent='👑 Atur';b.setAttribute('aria-label','Atur serangan alien');$('srU').appendChild(b);b.addEventListener('click',()=>{SFX.click();sgPanel(true)});$('srU').addEventListener('pointerdown',v=>{if(v.target.closest('button'))v.stopPropagation()});
 ['pointerdown','pointermove','wheel','touchstart'].forEach(n=>e.addEventListener(n,v=>v.stopPropagation(),{passive:true}));
 e.addEventListener('click',v=>{v.stopPropagation();if(v.target===e)return sgPanel(false);const q=v.target.closest('button');if(!q)return;SFX.click();const a=q.dataset.k;if(a==='x')sgPanel(false);else if(a==='mulai')sgMulai();else if(a==='henti')sgHenti();else{SGG.p[a]=+q.dataset.v;sgIsi();const f=e.querySelector(`[data-k="${a}"][data-v="${q.dataset.v}"]`);f&&f.focus()}});
 addEventListener('keydown',v=>{if(e.classList.contains('on')&&v.code==='Escape'){v.stopImmediatePropagation();sgPanel(false)}},true)}
function sgIsi(){const p=SGG.p,n=MP.av?MP.av.size:0,br=(l,k,L)=>`<div class="b"><span>${l}</span><div class="c">${L.map(([t,v])=>`<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${p[k]===v}">${t}</button>`).join('')}</div></div>`,W=srWaktu(),jl=W.T>=0&&W.T<SRD-1&&!W.henti;
 $('sgP').firstChild.innerHTML=`<header><h3 id="sgH">👑 Atur serangan alien</h3><button type="button" data-k="x" aria-label="Tutup">✕</button></header><p>${jl?'Serangan sedang berlangsung. Memulai yang baru akan menggantinya.':`Serangan berikutnya ${sgJam(srNanti())} lagi.`} ${n?`Ikut datang untuk ${n} pemain online.`:'Belum ada pemain lain yang online.'}</p>${br('Datang','d',SGD)}${br('Jenis','g',SGJ)}${br('Kekuatan','k',SGK.map((q,i)=>[q.n,i]))}<div class="a"><button type="button" class="m" data-k="mulai">🛸 Datangkan!</button><button type="button" data-k="henti" ${sgAda()?'':'disabled'}>Hentikan</button></div>`}
function sgPanel(on){if(on&&!AKUN.gm())return;$('sgP').classList.toggle('on',on);if(on){if(PANEL)closePanel();KDL.lepas();sgIsi();$('sgP').querySelector('.m').focus()}}
{const f=pMenu;pMenu=function(){const h=f();return AKUN.gm()?h.replace(/<\/div>$/,`<button type="button" data-a="ke" data-v="!serang">${ik('api')}<span>Atur serangan</span></button></div>`):h}}
{const f=keHalaman;keHalaman=function(v){if(v==='!serang'){SFX.click();return sgPanel(true)}return f(v)}}
