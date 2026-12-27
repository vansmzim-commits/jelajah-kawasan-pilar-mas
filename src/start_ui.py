import os
CSS = r"""
/* ===== Layar awal v1.1 ===== */
#start{background:radial-gradient(120% 80% at 50% 0%,rgba(37,84,150,.92),rgba(9,25,52,.97) 70%);padding:max(14px,env(safe-area-inset-top)) 14px 14px}
#start .box{width:min(940px,100%);max-width:none;text-align:left;display:grid;gap:14px;max-height:100%;overflow:auto;padding:2px;scrollbar-width:thin}
.sx{display:grid;gap:14px;align-content:start}
.sh{text-align:center}
.logo{display:block;width:min(400px,100%);height:auto;margin:0 auto 6px;filter:drop-shadow(0 8px 16px rgba(0,0,0,.35))}
#start .sh h1{font-size:clamp(22px,5vw,30px);margin:0;text-align:center;text-wrap:balance}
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
#chars{grid-template-columns:repeat(auto-fill,minmax(96px,1fr))!important;gap:8px!important;max-height:none!important;overflow:visible!important}
#chars button{background:#f2f6fb!important;border:2px solid #dfe6f0!important;color:#10335f!important;min-height:78px}
#chars button.on{border-color:#d9a521!important;background:#fff6dc!important;box-shadow:0 0 0 2px #d9a521 inset}
#chars small{color:#6b7f9c!important}#chars .av{width:30px!important;height:30px!important}
.mrow{display:flex;align-items:center;gap:10px}
.mbar{flex:1;height:8px;border-radius:8px;background:#e5ecf5;overflow:hidden}.mbar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#d9a521);border-radius:8px}
#mdet summary,#setdet summary{cursor:pointer;font:900 14px Nunito,sans-serif;list-style:none;display:flex;align-items:center;gap:10px;min-height:32px}
#setdet summary span{flex:1}#setdet>div{margin-top:10px!important}#mdet summary::-webkit-details-marker,#setdet summary::-webkit-details-marker{display:none}#setdet[open] summary:after{content:'▴'!important}#mdet summary:after,#setdet summary:after{content:'▾';margin-left:4px;color:#8aa0bd}#mdet[open] summary:after{content:'▴'}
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
#go{position:sticky;bottom:2px;z-index:2}
#akun{display:flex;align-items:center;gap:8px;background:#eef3fa;border-radius:14px;padding:10px 12px}
#akun button.akcad{border:0;padding:0;min-height:40px;text-decoration:underline;text-align:left}#akinfo p{overflow-wrap:anywhere}#akun div{flex:1;min-width:0}#akun b{display:block;font:900 14px Nunito,sans-serif;overflow-wrap:anywhere}#akun small{display:block;font:700 12px/1.35 Nunito,sans-serif;color:#51647f}#akun small.bad{color:#b45309}
#akun button,#akun a{flex:none;font:900 13px Nunito,sans-serif;padding:0 14px;min-height:44px;display:inline-flex;align-items:center;border-radius:12px;border:2px solid #10335f;background:transparent;color:#10335f;cursor:pointer;text-decoration:none}#akun button.on{background:#10335f;color:#fff}
#akd{position:fixed;inset:0;z-index:200;display:none;background:rgba(6,18,38,.72);padding:12px;overflow:auto;pointer-events:auto;touch-action:auto}#akd.on{display:grid;place-items:center}
#akd .akc{width:min(420px,100%);background:#fff;color:#10335f;border-radius:20px;padding:16px;box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:Nunito,sans-serif}
#akd form:not([hidden]),#akinfo:not([hidden]){display:grid;gap:10px}#akd [hidden]{display:none!important}
#akd h3{margin:0;font:900 20px Nunito,sans-serif}.akh{display:flex;align-items:center;justify-content:space-between}#akx{width:44px;height:44px;border:0;background:#eef3fa;border-radius:12px;color:#10335f;font-size:16px;cursor:pointer}
.aktab{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#eef3fa;border-radius:12px;padding:4px}.aktab button{min-height:40px;border:0;border-radius:9px;background:transparent;color:#51647f;font:900 14px Nunito,sans-serif;cursor:pointer}.aktab button.on{background:#10335f;color:#fff}
#akd label{display:grid;gap:4px;font:800 13px Nunito,sans-serif}#akd input{width:100%;box-sizing:border-box;min-height:46px;font:800 16px Nunito,sans-serif;padding:8px 12px;border:2px solid #c3cfdf;border-radius:12px;background:#f5f8fc;color:#10335f;user-select:text;-webkit-user-select:text}#akd input:focus{outline:none;border-color:#d9a521;background:#fff}
.akpw{display:flex;gap:6px}#aklihat{flex:none;width:72px;border:2px solid #c3cfdf;background:#fff;border-radius:12px;color:#10335f;font:800 13px Nunito,sans-serif;cursor:pointer}
#akd p{margin:0;font:700 14px/1.45 Nunito,sans-serif;color:#51647f;text-align:left}#akd p:empty{display:none}#akd #akerr{color:#b42318;font-weight:800}
.akbtn{min-height:50px;border:0;border-radius:14px;background:#d9a521;color:#10335f;font:900 16px Nunito,sans-serif;cursor:pointer;padding:6px 12px}.akbtn.alt{background:#eef3fa}.akbtn:disabled{opacity:.6}#aklupa{border:0;background:none;color:#10335f;font:800 13px Nunito,sans-serif;text-decoration:underline;min-height:40px;cursor:pointer}
.akcode{display:block;text-align:center;font:900 28px/1.2 ui-monospace,monospace;letter-spacing:.06em;background:#fff6dc;border:2px dashed #d9a521;border-radius:14px;padding:14px 6px;user-select:all;-webkit-user-select:all}
@media(max-height:430px){#akd{padding:6px}#akd .akc{width:min(620px,100%);padding:10px 14px}#akd form:not([hidden]){gap:6px}#akd input,.akbtn{min-height:42px}}
#start .box,.sx,.card2{grid-template-columns:minmax(0,1fr)}#start .box{overflow-x:hidden}#sprof{min-width:0}#sprof span{overflow-wrap:anywhere}
@media(min-width:820px){#start .box{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)}}
#umum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:6px 0 10px}#umum button{background:#eef3fa;border:3px solid transparent;border-radius:14px;padding:4px 2px 6px;cursor:pointer;color:#10335f;font:900 13px/1.2 Nunito,sans-serif}#umum img{display:block;width:100%;height:auto;max-width:96px;margin:0 auto 2px}#umum button.on{border-color:#d9a521;background:#fff4d6}
#klgb{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#eef3fa;border:0;border-radius:16px;padding:10px 12px;color:#10335f;cursor:pointer;font-family:Nunito,sans-serif}#klgb.on{background:#fff6dc}
#klgb>i{flex:none;font-style:normal;font-size:26px;width:44px;text-align:center}#klgb span{flex:1;min-width:0}#klgb b{display:block;font:900 15px/1.25 Nunito,sans-serif}#klgb small{display:block;font:700 12.5px/1.35 Nunito,sans-serif;color:#3f5878}
#klgb em{flex:none;font:900 14px Nunito,sans-serif;border:2px solid #10335f;border-radius:12px;min-height:44px;display:inline-flex;align-items:center;padding:0 12px}
#klg{position:fixed;inset:0;z-index:200;display:none;background:rgba(6,18,38,.72);padding:12px;overflow:auto;pointer-events:auto;touch-action:auto}#klg.on{display:grid;place-items:center}
.klc{width:min(620px,100%);box-sizing:border-box;background:#fff;color:#10335f;border-radius:20px;padding:16px;display:grid;gap:10px;grid-template-columns:minmax(0,1fr);box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:Nunito,sans-serif}
.klc [hidden]{display:none!important}.klc h3{margin:0;font:900 20px Nunito,sans-serif}.klc p{margin:0;font:700 14px/1.45 Nunito,sans-serif;color:#51647f}.klc p:empty{display:none}.klc #klge{color:#b42318;font-weight:800}
#klgx{width:44px;height:44px;border:0;background:#eef3fa;border-radius:12px;color:#10335f;font-size:16px;cursor:pointer}
#klgf,#klgd{display:grid;gap:10px}#klgf label{display:grid;gap:4px;font:800 13px Nunito,sans-serif}#klgk{width:100%;box-sizing:border-box;min-height:46px;font:800 16px Nunito,sans-serif;padding:8px 12px;border:2px solid #c3cfdf;border-radius:12px;background:#f5f8fc;color:#10335f;user-select:text;-webkit-user-select:text}#klgk:focus{outline:none;border-color:#d9a521;background:#fff}
#klgq{justify-self:start;border:0;background:none;color:#10335f;font:800 13px Nunito,sans-serif;text-decoration:underline;min-height:44px;cursor:pointer}
#pasang{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:linear-gradient(100deg,rgba(217,165,33,.3),rgba(217,165,33,.12));border:2px solid #d9a521;border-radius:16px;padding:8px 12px;color:#fff;cursor:pointer;font-family:Nunito,sans-serif}#pasang[hidden],#appinfo[hidden]{display:none}
#pasang img{flex:none;border-radius:11px}#pasang span{flex:1;min-width:0}#pasang b{display:block;font:900 16px/1.25 Nunito,sans-serif}#pasang small{display:block;font:700 12.5px/1.35 Nunito,sans-serif;color:#e8f1ff}
#pasang em{flex:none;font:900 14px Nunito,sans-serif;background:#d9a521;color:#10335f;border-radius:12px;min-height:44px;display:inline-flex;align-items:center;padding:0 14px}
#appinfo{margin:0!important;padding:10px 12px;border-radius:14px;background:#fff6dc;color:#10335f!important;font:700 13.5px/1.4 Nunito,sans-serif!important}
#appd{position:fixed;inset:0;z-index:210;display:none;background:rgba(6,18,38,.72);padding:12px;overflow:auto;pointer-events:auto;touch-action:auto}#appd.on{display:grid;place-items:center}
.appc{width:min(520px,100%);box-sizing:border-box;background:#fff;color:#10335f;border-radius:20px;padding:16px;display:grid;gap:10px;box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:Nunito,sans-serif;text-align:left}
.appc h3{margin:0;font:900 20px Nunito,sans-serif}.appc p{margin:0;font:700 14px/1.45 Nunito,sans-serif;color:#51647f;overflow-wrap:anywhere}
.appc ol{list-style:none;counter-reset:l;margin:0;padding:0;display:grid;gap:8px}.appc li{counter-increment:l;display:flex;gap:10px;font:700 15px/1.4 Nunito,sans-serif}.appc li:before{content:counter(l);flex:none;width:26px;height:26px;border-radius:50%;background:#10335f;color:#ffd76a;font:900 14px/26px Nunito,sans-serif;text-align:center}.appc li span{min-width:0}
.appb{display:flex;gap:8px;flex-wrap:wrap}.appb .akbtn{flex:1;min-width:130px}
@media(max-height:430px){.appc{padding:12px 14px;gap:8px;width:min(640px,100%)}.appc li{font-size:14px}.appb .akbtn{min-height:44px}#pasang{padding:5px 10px}}
@media(max-width:420px){.feat{grid-template-columns:1fr}}
@media(min-width:640px) and (max-height:430px){#start .box{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)}}
@media(max-height:430px){.logo{width:min(290px,100%);margin-bottom:2px}#start .sh h1{font-size:21px}.tag{margin-top:0!important}}
"""
HTML = r"""<div id="start"><div class="box">
<div class="sx l">
<header class="sh"><img class="logo" src="logo-pilarmas.webp" width="900" height="336" alt="Pilar Mas, Kolam Renang Keluarga" onerror="this.remove()">
<h1>Jelajah Kawasan <em>Pilar Mas</em></h1><p class="tag">Game petualangan 3D · Sukabumi</p></header>
<button type="button" id="pasang" data-pasang hidden><img src="ikon-192.png?v=1" width="44" height="44" alt=""><span><b>Pasang aplikasi</b><small>Main tinggal klik ikonnya, tanpa buka browser.</small></span><em>Pasang</em></button>
<p id="appinfo" hidden>Pernah bermain di browser? Tekan <b>Masuk</b> dan pakai akunmu supaya level dan perlengkapanmu muncul di sini.</p>
<div class="hero"><p>Keliling kawasan, temui warga tiap divisi, dan jadi <b>Ksatria Kebersihan</b> di Kota Petualang.</p>
<ul class="feat"><li>⚔️<span><b>6 job</b>, level sampai 100</span></li><li>🛡️<span><b>Senjata &amp; zirah</b> keren</span></li><li>👾<span>Lawan <b>monster sampah</b></span></li><li>🎁<span>Cari <b>peti harta</b></span></li><li>🏅<span><b>5 misi divisi</b></span></li><li>👥<span>Main <b>bareng teman</b></span></li></ul></div>
<div id="srv"><span class="dot"></span><div><b>Server Pilar Mas</b><p id="mpst">Menyambungkan…</p></div><span id="scount">–</span></div>
</div>
<div class="sx">
<div class="card2">
<div id="akun"></div>
<h2>PROFIL PEMAIN</h2>
<div class="who"><i id="sav"></i><label><input id="nick" maxlength="16" placeholder="Tulis namamu" aria-label="Nama pemain" autocomplete="off"><span id="sprof"></span></label></div>
<input id="rcode" type="hidden" value="">
<button type="button" id="avk"><canvas id="avp" width="2" height="2"></canvas><span><b id="avt">Buat avatar sendiri</b><small id="avs">Atur wajah, mata, alis, rambut, warna, sampai bajunya.</small></span><i id="avo">Buat avatar</i></button>
<h2>KARAKTER JAGOAN</h2>
<div id="umum"></div>
<button type="button" id="klgb"><i aria-hidden="true">👨‍👩‍👧</i><span><b>Karakter keluarga</b><small id="klgt">Khusus keluarga, perlu kode.</small></span><em id="klgi">🔒 Buka</em></button>
<details id="mdet"><summary><span>Misi divisi</span><span class="mbar"><i id="mbar" style="width:0"></i></span><span id="mcount">0/5</span></summary><ul id="mlist"></ul></details>
<details id="setdet"><summary><span>Pengaturan</span></summary><div id="trow">Waktu <button data-t="auto">Otomatis</button><button data-t="siang">Siang</button><button data-t="malam">Malam</button></div>
<div id="petrow">Peliharaan 🐱 <button data-p="1">Tampil</button><button data-p="0">Sembunyi</button></div>
<div id="sndrow"><button type="button" data-s="vm">🎵 Musik</button><button type="button" data-s="ve">🔊 Suara efek</button></div>
<div id="kamrow">Kamera 🎥 <button type="button" data-k="0">Bebas</button><button type="button" data-k="1">Terkunci</button></div>
<div id="kwnrow">Teman komputer 🤝 <button type="button" data-w="1">Ada</button><button type="button" data-w="0">Tidak</button></div>
<div id="grrow"></div></details>
<button id="go" disabled>Memuat…</button>
</div>
<div class="sfoot"><div class="links"><button class="sbtn" id="edopen">🏗️ Mode tata letak</button><button id="reset" class="sbtn">Ulang progres misi</button></div><div id="load">v2.106.0 · Karakter jagoan dan hewan baru</div></div>
</div>
</div></div>
<div id="klg" role="dialog" aria-modal="true" aria-labelledby="klgj"><div class="klc">
<div class="akh"><h3 id="klgj">Karakter keluarga</h3><button type="button" id="klgx" aria-label="Tutup">✕</button></div><p id="klgp"></p>
<form id="klgf"><label>Kode keluarga<input id="klgk" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40" required></label><p id="klge" role="alert"></p><button id="klgo" class="akbtn" type="submit">Buka karakter</button></form>
<div id="klgd" hidden><div id="chars"></div><button type="button" id="klgq">Kunci lagi di sini</button></div></div></div>
<div id="akd" role="dialog" aria-modal="true" aria-labelledby="akj"><div class="akc">
<form id="akform" autocomplete="on"><div class="akh"><h3 id="akj"></h3><button type="button" id="akx" aria-label="Tutup">✕</button></div>
<div class="aktab"><button type="button" id="akt1">Masuk</button><button type="button" id="akt2">Daftar</button></div>
<label>Nama akun<input id="aknama" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="16" required></label>
<label id="akkw">Kode pemulihan<input id="akkode" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="14" placeholder="XXXXX-XXXXX"></label>
<label><span id="akpl">Kata sandi</span><span class="akpw"><input id="aksandi" name="password" type="password" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="64" required><button type="button" id="aklihat">Lihat</button></span></label>
<p id="akhint"></p><p id="akerr" role="alert"></p>
<button id="akgo" class="akbtn" type="submit"></button><button type="button" id="aklupa">Lupa kata sandi?</button></form>
<div id="akinfo" hidden></div></div></div>
"""
def apply(src):
    i=src.index('<div id="start"><div class="box">');j=src.index('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>')
    src=src[:i]+HTML+'\n'+src[j:]
    k=src.index('</style>',src.index('</style>')+1);src=src[:k]+CSS+open(os.path.dirname(os.path.abspath(__file__))+'/studio.css').read()+src[k:]
    return src
