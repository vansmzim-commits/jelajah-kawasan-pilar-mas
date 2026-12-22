import re
CSS = r"""
/* ===== Layar awal v1.1 ===== */
#start{background:radial-gradient(120% 80% at 50% 0%,rgba(37,84,150,.92),rgba(9,25,52,.97) 70%);padding:max(14px,env(safe-area-inset-top)) 14px 14px}
#start .box{width:min(940px,100%);max-width:none;text-align:left;display:grid;gap:14px;max-height:100%;overflow:auto;padding:2px;scrollbar-width:thin}
.sx{display:grid;gap:14px}
.sh{display:flex;align-items:center;gap:14px}
.emb{flex:none;width:58px;height:58px}
#start .sh h1{font-size:clamp(24px,6vw,38px);margin:0;text-align:left;text-wrap:balance}
.tag{margin:4px 0 0!important;color:#b9d3f3!important;font-size:14px!important}
.hero{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:14px 16px}
.hero p{margin:0 0 8px!important;font-size:15px!important;color:#d6e8ff!important}
.feat{list-style:none;padding:0;margin:0!important;display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;font-size:13.5px!important;color:#e8f1ff!important}
.feat li{display:flex;gap:7px;align-items:flex-start;line-height:1.3}.feat b{color:var(--gold)}
#srv{display:flex;align-items:center;gap:10px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:10px 12px}
#srv .dot{flex:none;width:11px;height:11px;border-radius:50%;background:#f59e0b;box-shadow:0 0 0 4px rgba(245,158,11,.2)}
#srv.on .dot{background:#22c55e;box-shadow:0 0 0 4px rgba(34,197,94,.22)}
#srv.off .dot{background:#ef4444;box-shadow:0 0 0 4px rgba(239,68,68,.2)}
#srv b{display:block;font-size:14px}#mpst{margin:0!important;font-size:12.5px!important;color:#b9d3f3!important}
#scount{margin-left:auto;font:900 12px Nunito,sans-serif;background:rgba(255,255,255,.12);padding:4px 10px;border-radius:20px;white-space:nowrap}
.card2{background:#fff;color:#10335f;border-radius:20px;padding:16px;display:grid;gap:12px;box-shadow:0 18px 50px rgba(0,0,0,.35)}
.card2 h2{margin:0;font:900 13px Nunito,sans-serif;color:#5b6f8c;letter-spacing:.02em}
.who{display:flex;align-items:center;gap:12px}
#sav{flex:none;width:52px;height:52px;border-radius:50%;border:5px solid #1f2b6b;background:#eef0f6;box-shadow:0 0 0 3px #d9a521}
.who label{flex:1;display:grid;gap:4px}
#nick{font:800 17px Nunito,sans-serif;padding:10px 12px;border-radius:12px;border:2px solid #d5deea;background:#f5f8fc;color:#10335f;min-height:46px;width:100%;user-select:text;-webkit-user-select:text}
#nick:focus{outline:none;border-color:#d9a521;background:#fff}
#sprof{display:flex;gap:6px;flex-wrap:wrap;font:800 12.5px Nunito,sans-serif}
#sprof span{background:#eef3fa;border-radius:20px;padding:4px 10px}#sprof .lv{background:#10335f;color:#ffd76a}
#chars{display:flex!important;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;max-height:none!important;padding:2px 2px 8px!important;scrollbar-width:thin}
#chars button{flex:none;width:96px;scroll-snap-align:start;background:#f2f6fb!important;border:2px solid #dfe6f0!important;color:#10335f!important;min-height:78px}
#chars button.on{border-color:#d9a521!important;background:#fff6dc!important;box-shadow:0 0 0 2px #d9a521 inset}
#chars small{color:#6b7f9c!important}#chars .av{width:30px!important;height:30px!important}
.mrow{display:flex;align-items:center;gap:10px}
.mbar{flex:1;height:8px;border-radius:8px;background:#e5ecf5;overflow:hidden}.mbar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#d9a521);border-radius:8px}
#mdet summary{cursor:pointer;font:900 14px Nunito,sans-serif;list-style:none;display:flex;align-items:center;gap:10px;min-height:32px}
#mdet summary::-webkit-details-marker{display:none}#mdet summary:after{content:'▾';margin-left:4px;color:#8aa0bd}#mdet[open] summary:after{content:'▴'}
#mdet #mlist{margin:8px 0 0}#mdet #mlist li{background:#f2f6fb}#mdet #mlist small{color:#5b6f8c}#mdet #mlist i{background:#e2e8f0;color:#334155}
#petrow{display:flex;gap:6px;align-items:center;flex-wrap:wrap;color:#5b6f8c;font-weight:900;font-size:13px}#petrow button{font:800 13px Nunito,sans-serif;padding:6px 12px;border-radius:20px;border:2px solid #d5deea;background:transparent;color:#10335f;cursor:pointer;min-height:36px}#petrow button.on{background:#10335f;color:#fff;border-color:#10335f}
#trow{justify-content:flex-start!important;margin:0!important;color:#5b6f8c;font-weight:900;font-size:13px!important}
#trow button{border-color:#d5deea!important;color:#10335f!important}#trow button.on{background:#10335f!important;color:#fff!important;border-color:#10335f!important}
#go{width:100%;font-size:19px;min-height:56px;box-shadow:0 8px 0 #a77c12,0 14px 30px rgba(217,165,33,.35);transition:transform .1s}
#go:active{transform:translateY(4px);box-shadow:0 4px 0 #a77c12}
#go:disabled{opacity:.7;box-shadow:none}
.sfoot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.sfoot .links{margin:0!important}.sfoot .sbtn,#reset{font-size:12px!important;color:#b9d3f3!important;border-color:rgba(255,255,255,.2)!important}
#load{margin:0!important}
@media(min-width:820px){#start .box{grid-template-columns:1fr 1.05fr;align-items:start}.sx.l{position:sticky;top:0}}
#mdet #mlist b{color:#10335f}
#hud #rq b,#hud #rpgh b{display:inline;font-size:12.5px;line-height:1.25}
@media(max-width:819px){#go{position:sticky;bottom:2px;z-index:2}}
@media(max-width:600px){#hud{padding:7px 10px;max-width:calc(100vw - 150px)}#hud>b{font-size:14px}#hud .z{font-size:11.5px}#uang{display:none}#mis{font-size:12px;margin-top:6px;padding-top:6px}#mis .bd{font-size:11px}#online{font-size:11.5px}#rpgh{margin-top:5px;padding-top:5px}}
@media(max-width:420px){.feat{grid-template-columns:1fr}.emb{width:48px;height:48px}}
"""
HTML = r"""<div id="start"><div class="box">
<div class="sx l">
<header class="sh"><svg class="emb" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3 57 12v18c0 16-11 26-25 31C18 56 7 46 7 30V12Z" fill="#10335f" stroke="#d9a521" stroke-width="3.5"/><path d="M32 15l4.4 9 9.9 1.4-7.2 7 1.7 9.8L32 37.6l-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4Z" fill="#ffd23f"/><text x="32" y="56" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="9" fill="#d9a521">PILAR MAS</text></svg>
<div><h1>Jelajah Kawasan <em>Pilar Mas</em></h1><p class="tag">Game petualangan 3D · Sukabumi</p></div></header>
<div class="hero"><p>Keliling kawasan, temui warga tiap divisi, dan jadi <b>Ksatria Kebersihan</b> di Kota Petualang.</p>
<ul class="feat"><li>⚔️<span><b>Naik level</b> sampai 30</span></li><li>🛡️<span><b>Senjata &amp; zirah</b> keren</span></li><li>👾<span>Lawan <b>monster sampah</b></span></li><li>🎁<span>Cari <b>peti harta</b></span></li><li>🏅<span><b>5 misi divisi</b></span></li><li>👥<span>Main <b>bareng teman</b></span></li></ul></div>
<div id="srv"><span class="dot"></span><div><b>Server Pilar Mas</b><p id="mpst">Menyambungkan…</p></div><span id="scount">–</span></div>
</div>
<div class="sx">
<div class="card2">
<h2>PROFIL PEMAIN</h2>
<div class="who"><i id="sav"></i><label><input id="nick" maxlength="16" placeholder="Tulis namamu" aria-label="Nama pemain" autocomplete="off"><span id="sprof"></span></label></div>
<input id="rcode" type="hidden" value="">
<h2>PILIH KARAKTER</h2><div id="mp"><div id="chars"></div></div>
<details id="mdet"><summary><span>Misi divisi</span><span class="mbar"><i id="mbar" style="width:0"></i></span><span id="mcount">0/5</span></summary><ul id="mlist"></ul></details>
<div id="trow">Waktu <button data-t="auto">Otomatis</button><button data-t="siang">Siang</button><button data-t="malam">Malam</button></div>
<div id="petrow">Peliharaan 🐱 <button data-p="1">Tampil</button><button data-p="0">Sembunyi</button></div>
<button id="go" disabled>Memuat…</button>
</div>
<div class="sfoot"><div class="links"><button class="sbtn" id="edopen">🏗️ Mode tata letak</button><button id="reset" class="sbtn">Ulang progres misi</button></div><div id="load">v1.3.0 · boss sarang, party, peliharaan tunggangan</div></div>
</div>
</div></div>
"""
def apply(src):
    i=src.index('<div id="start"><div class="box">');j=src.index('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>')
    src=src[:i]+HTML+'\n'+src[j:]
    k=src.index('</style>',src.index('</style>')+1);src=src[:k]+CSS+src[k:]
    return src
