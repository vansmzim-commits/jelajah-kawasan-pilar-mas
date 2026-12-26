/* =====================================================================
   IZIN ANGKASA v2.72 — satu jalan ke dunia atas: pelabuhan > kapal induk Nusantara > pilih rute > kapal masuk Gerbang Bintang > dunia lain.
     IZT  izin bertahap. Izin berikutnya hanya dihitung kalau izin sebelumnya sudah dimiliki.
     IZD  tujuan di Meja Rute. iz = nomor izin, pernah() = sudah pernah ke sana (tetap boleh kembali).
          Rumah planet dari rmDaftar() ikut masuk sendiri dengan Izin Jelajah.
     bolehAngkasa(id) memeriksa izin dan menjelaskan syaratnya kalau kurang; izBoleh(id) hanya memeriksa.
          id: kapal ekspedisi galaksi perang arunala utopia luna, atau id rumah planet.
     izTuju(i), izPandu(i) penunjuk jalan ke syarat yang kurang, atau ke Meja Rute kalau sudah lengkap.
   Izin dihitung dari progres, tidak disimpan. RS.iz = jumlah izin yang sudah diumumkan, RS.v272 = penjelasan sudah tampil.
   ===================================================================== */
const izGm=()=>!!(RS.gmb||AKUN.gm()),izBab=()=>(RS.eb||{}).b||0;
const izLv=v=>({n:'Level '+v,ok:()=>RS.lv>=v,p:()=>'sekarang '+RS.lv,k:'lv'});
const IZT=[
 {n:'Kartu Awak',ic:'🛳️',b:'Naik ke kapal induk Nusantara',c:'Kartu tanda awak kapal Nusantara.',s:[izLv(20)]},
 {n:'Lencana Astronot',ic:'👨‍🚀',b:'Ekspedisi Bintang, Pertempuran Galaksi, dan Perang Gerhana',c:'Tanda lulus latihan di Pangkalan Antariksa.',s:[izLv(40),{n:'Lulus Program Astronot',ok:()=>axLulus(),p:()=>`latihan ${Math.min(RS.ax.i,AXS.length)} dari ${AXS.length}`,k:'astro'}]},
 {n:'Izin Jelajah',ic:'🧭',b:'Jelajah Galaksi, Utopia, Arunala, dan kota di planet lain',c:'Tanda kamu sanggup memimpin penerbangan.',s:[izLv(60),{n:'Tamatkan Bab 3 Ekspedisi Bintang',ok:()=>izBab()>=3,p:()=>`bab ${Math.min(3,izBab())} dari 3`,k:'eb'}]},
 {n:'Izin Bulan',ic:'🌙',b:'Kota Luna Raya di Bulan',c:'Untuk kesatria terkuat, karena musuh di Bulan berat.',s:[izLv(LVBULAN)]},
 {n:'Pilot RAKSA',ic:'🤖',b:'Gerbang Titan di Bulan',c:'Hanya robot RAKSA yang bisa menembus Gerbang Titan.',s:[{n:'Misi RAKSA: Simulasi Pilot',ok:()=>misiSudah('simulasi'),p:()=>'temui Kapten Sagara di Luna Raya',k:'sim'}]}];
const izPunya=i=>izGm()||IZT.slice(0,i+1).every(T=>T.s.every(q=>q.ok())),izJumlah=()=>{let n=0;while(n<IZT.length&&izPunya(n))n++;return n};
const IZD=[
 {id:'ekspedisi',n:'Ekspedisi Bintang',ic:'🚀',d:'Cerita berbab melawan armada Nox',iz:1,pernah:()=>izBab()>0||!!(RS.eb||{}).l},
 {id:'galaksi',n:'Jelajah Galaksi',ic:'🌌',d:'Terbang bebas antar bintang',iz:2,pernah:()=>!!(RS.gx||{}).kenal},
 {id:'perang',n:'Pertempuran Galaksi',ic:'⚔️',d:'Pertahankan benteng dan planet bersama kapal induk semua ras',iz:1,pernah:()=>!!(RS.pg||{}).n},
 {id:'gerhana',n:'Perang Gerhana',ic:'🌑',d:'Dua belas ras bersatu melawan Kala Rahu, penelan matahari',iz:1,pernah:()=>!!((RS.pg||{}).gr||{}).n},
 {id:'utopia',n:'Kota Utopia',ic:'🏙️',d:'Kota semua bangsa di stasiun antariksa',iz:2,pernah:()=>!!(RS.gx||{}).kota},
 {id:'arunala',n:'Arunala',ic:'🪐',d:'Kota elf Laras di cincin Saturnus',iz:2,planet:'saturnus',pernah:()=>!!RS.rs.v},
 {id:'luna',n:'Kota Luna Raya',ic:'🌙',d:'Kota manusia dan robot di Bulan',iz:3,planet:'bulan',pernah:()=>!!RS.bl.v},
 {id:'medan',n:'Medan Titan',ic:'🌀',d:'Masuk dengan RAKSA lewat Gerbang Titan di Bulan',iz:4,pernah:()=>mdBuka()}];
// daftar lengkap; rumah planet ditaruh sebelum Bulan. Rumah bertanda bumi (Karang Gema di laut Pilar Mas) tidak lewat Meja Rute
const izTujuan=()=>[...IZD.slice(0,6),...RMK.L.filter(H=>!H.bumi).map(H=>({id:H.id,n:H.nm,ic:H.ic,d:H.ket[0].toUpperCase()+H.ket.slice(1),iz:2,planet:H.planet,pernah:()=>!!rmS(H).v})),...IZD.slice(6)];
function izBoleh(id){if(id==='bumi'||izGm())return true;const L=izTujuan();if(id==='kapal')return izPunya(0)||L.some(q=>q.pernah());const q=L.find(o=>o.id===id);return !q||izPunya(q.iz)||q.pernah()}
/* ---------- dunia tempat sebuah titik berada; batu teleport hanya bekerja di dunia yang sama ---------- */
const alamDi=p=>{if(diMdn(p))return'medan';if(diBln(p))return'luna';if(diArn(p))return'arunala';if(diUt(p))return'utopia';const H=rmDi(p);return H?H.id:'bumi'};
const alamTp=T=>alamDi({x:T.x,z:T.z});
function izPulang(){if(ACT||DRIVE||FLY||B)return;SFX.magic();gelapkan(()=>{utKapal();toast('Kembali ke geladak Nusantara 🛳️','Bumi, rumah kita')},500)}

/* ---------- penjelasan kalau izin kurang ---------- */
const izBaris=q=>`<span class="izs ${q.ok()?'ok':''}">${q.ok()?'✓':'•'} ${q.n}${q.ok()?'':` <i>${q.p()}</i>`}</span>`;
const izKurang=i=>IZT.findIndex((T,j)=>j<=i&&!T.s.every(q=>q.ok()));
function bolehAngkasa(id,teman){if(id==='medan'&&teman){SFX.fail();toast('Medan Titan khusus robot RAKSA','Masuklah lewat Gerbang Titan di Bulan');return false}if(izBoleh(id))return true;
 const q=izTujuan().find(o=>o.id===id),i=q?q.iz:0,T=IZT[i],k=izKurang(i),K=IZT[k];SFX.fail();if(PANEL)closePanel();
 say(id==='kapal'?'Sersan Damar · Penjaga jembatan':'🔒 Butuh '+T.n,(id==='kapal'?'Tunggu dulu, Kesatria. <b>Nusantara</b> hanya untuk pemegang <b>Kartu Awak</b>. Dari kapal inilah kita berangkat ke dunia atas, jadi awaknya harus siap.':`${teman?'Temanmu sedang di':'Untuk pergi ke'} <b>${q.n}</b>${teman?'. Untuk ke sana':''} kamu perlu <b>${T.ic} ${T.n}</b>.${k<i?` Dapatkan dulu <b>${K.ic} ${K.n}</b>.`:''}`)+`<div class="izb">${K.s.map(izBaris).join('')}</div>`,
  [{t:'🧭 Tunjukkan jalan',p:1,f:()=>izPandu(i,true)},{t:'🗺️ Lihat semua izin',f:()=>openPanel('izin')},{t:'Nanti dulu'}]);return false}

/* ---------- penunjuk jalan ---------- */
const IZ={t:null,cek:0,usir:0};// t = {i: nomor izin, izin: berhenti begitu izinnya didapat}
const IZG=[25.2,23];// letak Meja Rute di geladak
function izLangkah(i){const j=izGm()?-1:izKurang(i),T=IZT[j],q=T&&T.s.find(s=>!s.ok()),naik=KI.on?null:plnSandar()?'Naik ke Nusantara':'Temui Sersan Damar';/* pendek, supaya muat di pojok layar HP */
 if(!q)return{n:naik||'Buka Meja Rute',kapal:1};
 if(q.k==='lv')return{n:`${T.n}: ${q.n}`,lv:1};if(q.k==='astro')return{n:axKini().n,o:axKini().to()};
 return{n:naik||(q.k==='eb'?`Ekspedisi Bab ${izBab()+1}`:'Terbang ke Luna Raya'),kapal:1}}
function izTuju(i){const L=izLangkah(i);if(L.lv)return tujuKe(buruT());if(!L.kapal)return tujuKe(L.o);
 if(KI.on){const[x,z]=kiDunia(IZG[0],IZG[1]-4);return{x,z,hx:1e6,hz:1e6,m:null}}
 if(plnSandar())return{x:PLN.j.xd,z:PLN.j.z,hx:IZHX,hz:PLN.j.z,m:null};const g=KN.damar.g.position;return{x:g.x,z:g.z,m:null}}// jembatan di luar kisi peta jalan, jadi jalurnya dihitung sampai kaki jembatan
const IZHX=-497;
function izPandu(i,izin){IZ.t={i,izin:!!izin&&!izPunya(i)};RS.arahOff=false;rsave();ARAH.T=0;ARAH.ganti=true;if(PANEL)closePanel();closeDlg();const L=izLangkah(i);toast('🧭 '+L.n,L.lv?'Misi cerita memberi XP paling besar':L.kapal&&!KI.on?plnSandar()?'Lewat jembatan di Pelabuhan Nusantara, pantai utara':'Ia menunggu di Pelabuhan Nusantara, pantai utara':'Ikuti panah emas');hudR()}
const izDiBumi=()=>!EB.on&&alamDi(pl.position)==='bumi',izKini=()=>{if(!izDiBumi())return null;if(IZ.t)return IZ.t.i;const s=kisahKini();return!s?null:s.t==='bln'&&s.v==='tiba'?3:s.t==='astro'||s.t==='eb'?1:null};
{const f=tujuan;tujuan=function(){const i=izKini();if(i===null||RS.arahOff||RKA.on||izLangkah(i).lv)return f();return izTuju(i)}}
{const f=kisahHud;kisahHud=function(){const i=izKini();if(i===null)return f();const L=izLangkah(i),s=kisahKini();$('rq').innerHTML=arahHtml()+`<b>${!IZ.t&&s.t==='eb'&&L.kapal&&KI.on?'Meja Rute: Ekspedisi Bab '+(izBab()+1):L.n}</b>`}}
const izDermaga=(p,t)=>t.hx===IZHX&&p.x<IZHX+1&&Math.abs(p.z-PLN.j.z)<4;
{const f=rute;rute=function(p,t){if(KI.on||izDermaga(p,t)){ARAH.P=[];ARAH.L=[[p.x,p.z],[t.x,t.z]];return}f(p,t)}}
// di geladak, panah dan cahaya tujuan ikut setinggi geladak
{const f=arahTick;arahTick=function(dt,t,p){f(dt,t,p);const y=KI.on?kiDek():0;JEJ.position.y=y;if(y)CHY.position.y=y}}

/* ---------- berangkat ---------- */
function izBuka(){if(IZ.t&&!IZ.t.izin)IZ.t=null;openPanel('gerbang')}
// terbang ke kota yang belum pernah didatangi: Jelajah Galaksi dengan penanda yang sudah terpasang
function izTerbang(q){const D=gxData(),baru=!D.kenal;if(!baru)D.sis=q.id==='utopia'||q.id==='proxima'?q.id:q.id==='arga'?'naga':'surya';gxMulai();let n=0;const T=setInterval(()=>{if(++n>60)return clearInterval(T);if(!EB.on||!EB.gx||!GLX.pl.length)return;clearInterval(T);
  if(baru)return toast('Penerbangan pertama','Ikuti perkenalannya sampai Utopia, lalu pilih tujuan di Peta Galaksi');
  const g=q.planet&&GLX.pl.find(o=>o.userData.o&&o.userData.o.id===q.planet),o=g&&g.userData.o,t=g?{n:q.n,ik:q.ic,p:g.position,r:o.r*(o.cincin?2.4:1.25)+1500}:gxTujuan()[0];if(t)gxArah(t)},250)}
function izBerangkat(id,cepat){const q=izTujuan().find(o=>o.id===id);if(!q||!bolehAngkasa(id))return;closePanel();if(!KI.on&&!KI.km)return toast('Berangkat dari kapal induk','Naik dulu ke geladak Nusantara');if(B||DRIVE||FLY||ACT||KI.gun>=0||WI.on)return toast('Belum bisa berangkat','Selesaikan dulu yang sedang berjalan');
 if(id==='ekspedisi')return ebPilihBab();if(id==='perang')return pgPilih();if(id==='gerhana')return grPilih();if(KI.km)kiLepasKemudi();if(RIDE.on)rideOff();if(typeof lepasTombol==='function')lepasTombol();
 const luna=()=>{BLJ.akhir=false;window.__terbang=()=>true;blMulai();blFase('jelajah')};
 flBerangkat(q,cepat,id==='galaksi'?()=>gxMulai():id==='luna'?cepat?()=>{SFX.magic();bulanTiba(true)}:()=>gelapkan(luna,500):!cepat?()=>izTerbang(q):id==='arunala'?()=>arnTiba():id==='utopia'?()=>gelapkan(()=>tpPergi(TP.find(T=>T.id==='utopia')),500):()=>rmTiba(id))}
function izAct(a,v){SFX.click();if(a==='izkapal')return krsPilih();if(a==='izarah')return izPandu(+v,true);if(a==='izgerbang')return izPandu(+v);if(a==='izpergi')return izBerangkat(v,false);if(a==='izdarat')return izBerangkat(v,true);if(a==='izpulang'){closePanel();izPulang()}}

/* ---------- mendarat dari Jelajah Galaksi: tombol sendiri, tetap tampil walau ada tugas berjalan ---------- */
const izSis=()=>GLX.sis==='surya'||GLX.sis==='proxima'||GLX.sis==='naga',izKota=id=>izTujuan().find(q=>q.planet===id),izNama=o=>{const q=izSis()&&izKota(o.id);return q?`${o.nm}: ${q.n}`:o.nm};
const izMd=document.createElement('button');izMd.type='button';izMd.id='izMd';izMd.hidden=true;($('gxU')||document.body).appendChild(izMd);let izMdQ=null,izMdS='';
function izTurun(q){if(!q||!bolehAngkasa(q.id))return;if(gxMusuhDekat())return toast('Belum bisa mendarat','Kalahkan dulu musuh di dekat kapal');
 const go=()=>q.id==='luna'?gelapkan(()=>{gxLepas();ebBersih();EB.on=false;document.body.classList.remove('ebm','gxm');bulanTiba(true)},400):q.id==='arunala'?arnTiba():rmTiba(q.id);
 if(!GLX.run||GLX.run.acara)return go();say(`${q.ic} Mendarat di ${q.n}?`,'Tugas yang sedang berjalan akan dihentikan. Kamu bisa mengulanginya nanti.',[{t:'🛬 Mendarat',p:1,f:go},{t:'Lanjutkan tugas'}])}
izMd.addEventListener('click',v=>{v.stopPropagation();izMd.blur();izTurun(izMdQ)});
{const f=gxUI;gxUI=function(){f();let q=null;if(izSis()&&!GLX.sandar&&!EB.diam&&!EB.kalah)for(const g of GLX.pl){const o=g.userData.o,k=o&&izKota(o.id);if(k&&g.position.distanceTo(EB.p)<o.r*2.6+2500&&(!q||g.position.distanceTo(EB.p)<q.j))q={k,j:g.position.distanceTo(EB.p),nm:o.nm}}
 const s=q?`${izBoleh(q.k.id)?'🛬':'🔒'} MENDARAT DI ${q.k.n.toUpperCase()}`:'';izMdQ=q&&q.k;if(s===izMdS)return;izMdS=s;izMd.hidden=!s;izMd.textContent=s;document.body.classList.toggle('izm',!!s);if(s){bunyi('nyala',{v:.4});ebPesan('ai',`Kita sampai di <b>${q.nm}</b>. Tekan <b>MENDARAT</b> di bawah layar untuk masuk ke <b>${q.k.n}</b>.`,5,1)}}}

/* ---------- halaman Izin dan Tujuan ---------- */
const izTbl=(a,v,t,g)=>`<button type="button" class="rbtn ${g||''}" data-a="${a}" data-v="${v}">${t}</button>`;
function pIzin(){const n=izJumlah(),bumi=izDiBumi();return`<p class="s">Bulan dan planet lain adalah dunia yang berbeda. Jalannya hanya lewat kapal induk <b>Nusantara</b>. Dapatkan izinnya satu per satu.</p><ol class="izt">`+IZT.map((T,i)=>{const ok=i<n,kini=i===n;return`<li class="${ok?'ok':kini?'kini':''}"><span class="izn">${ok?'✓':T.ic}</span><div class="tx"><b>${T.n}</b><small>${ok?'Terbuka':'Membuka'}: ${T.b}</small>${ok?'':`<div class="izb">${T.s.map(izBaris).join('')}</div>`}</div>${kini&&bumi?izTbl('izarah',i,'Tunjukkan jalan'):''}</li>`}).join('')+'</ol>'}
function pGerbang(){const naik=KI.on||KI.km>0,bumi=izDiBumi();
 const atas=naik?'<p class="s">Pilih tujuanmu. <b>Nusantara</b> lepas landas lalu terbang masuk ke <b>Gerbang Bintang</b>. Dunia yang sudah pernah kamu kunjungi bisa langsung didarati.</p>':bumi?`<div class="it on"><span class="ic">🛳️</span><span class="tx"><b>Berangkat dari geladak Nusantara</b><small>Naik lewat jembatan di Pelabuhan Nusantara, lalu pilih rute di Meja Rute.</small></span>${izTbl('izgerbang',0,'Tunjukkan jalan')}</div>`:`<div class="it on"><span class="ic">🛳️</span><span class="tx"><b>Kamu sedang di dunia lain</b><small>Kembali dulu ke Nusantara untuk memilih tujuan berikutnya.</small></span></div>`;
 return atas+krsMeja()+'<div class="izd">'+izTujuan().map(q=>{const ok=izBoleh(q.id),pr=q.pernah(),T=IZT[q.iz];let k;
  if(!ok)k=`<em>🔒 Butuh ${T.n}</em>`;else if(q.id==='medan')k='<em>Terbuka di Bulan</em>';else if(!naik)k=`<em>${pr?'✓ Pernah ke sini':'Terbuka'}</em>`;else if(q.id==='ekspedisi'||q.id==='galaksi'||q.id==='perang'||q.id==='gerhana')k=izTbl('izpergi',q.id,'Berangkat');else k=pr?izTbl('izdarat',q.id,'Mendarat')+(q.id==='luna'?izTbl('izpergi',q.id,'Terbang','g'):''):izTbl('izpergi',q.id,'Terbang ke sana');
  return`<div class="${ok?'':'lock'}"><span class="ic">${q.ic}</span><b>${q.n}</b><small>${q.d}</small><div class="izk">${k}</div></div>`}).join('')+'</div>'}
{const s=document.createElement('style');s.textContent=`body #ebU #izMd,body #izMd{position:fixed;left:50%;bottom:62px;transform:translateX(-50%);min-height:54px;padding:0 24px;border:0;border-radius:27px;background:#d9a521;color:#0c2347;box-shadow:0 0 0 3px rgba(255,255,255,.85),0 0 26px rgba(255,200,90,.7);font:900 16px Nunito,sans-serif;white-space:nowrap;cursor:pointer;touch-action:manipulation;pointer-events:auto}body #ebU #izMd[hidden]{display:none}body.izm #ebU #gxAk,body.izm #ebU #gxPd{bottom:126px}body.izm #ebU #gxAk:not(:empty)+#gxPd{bottom:176px}
.izb{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:5px}.izs{font-weight:800;font-size:13px;color:#ffe08a}.izs i{font-style:normal;font-weight:700;color:#c2d6f0}.izs.ok{color:#86efac}
.izt{list-style:none;margin:0;padding:0}.izt li{position:relative;display:flex;gap:12px;align-items:center;padding:8px 12px 8px 0;min-height:58px}.izt li:not(:last-child):before{content:'';position:absolute;left:20px;top:50%;height:100%;width:4px;background:#26405f}.izt li.ok:not(:last-child):before{background:#d9a521}
.izn{position:relative;flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:21px;background:#26405f;color:#fff}.izt .ok .izn{background:#d9a521;color:#0c2347;font-weight:900}.izt .kini .izn{background:#143059;box-shadow:0 0 0 3px #d9a521}
.izt .tx{flex:1;min-width:0}.izt b{display:block;font-size:15px}.izt small{display:block;color:#c2d6f0;font-size:12.5px;line-height:1.35}.izt li:not(.ok):not(.kini) .tx{opacity:.72}
.izd{display:grid;grid-template-columns:repeat(auto-fill,minmax(172px,1fr));gap:8px}.izd>div{display:flex;flex-direction:column;background:#143059;border-radius:12px;padding:11px 12px}.izd .ic{font-size:27px;line-height:1.1}.izd b{font-size:14.5px;margin-top:4px}.izd small{color:#c2d6f0;font-size:12.5px;line-height:1.35;margin-bottom:9px}.izd .lock .ic,.izd .lock b,.izd .lock small{opacity:.6}
.izk{margin-top:auto;display:flex;gap:6px;flex-wrap:wrap}.izk .rbtn{flex:1 1 auto;padding:0 10px}.izk em{font-style:normal;font-weight:800;font-size:12.5px;color:#9fe3ff;padding:6px 0}.izd .lock em{color:#ffe08a}`;document.head.appendChild(s)}

/* ---------- Meja Rute di geladak; bentuknya dan Gerbang Bintang raksasa ada di ..._t_gerbang.js ---------- */
let izCincin=null;
{const o={name:'Meja Rute',verb:'Buka ',btn:'RUTE',x:1e6,z:0,r:5,ada:()=>KI.on&&KI.gun<0&&KI.siap,talk:izBuka};BNO.push(o);KI.bn.push([o,...IZG])}

/* ---------- pengumuman izin baru, dan penjaga geladak ---------- */
function izUmum(){const n=izJumlah();
 if(!RS.v272){RS.v272=1;RS.iz=n;rsave();if(RS.lv>=20||izBoleh('kapal')){const T=IZT[n];POPS.push(()=>say('🌌 BARU! Izin Angkasa','Sekarang jalan ke dunia atas cuma satu dan rapi: naik ke kapal induk <b>Nusantara</b> di <b>Pelabuhan Nusantara</b>, lalu pilih rute di <b>Meja Rute</b>.<br>'+(T?`Izinnya ada lima, didapat satu per satu. Izinmu berikutnya: <b>${T.ic} ${T.n}</b>.`:'Kelima izinmu sudah lengkap!')+'<br><small>Dunia yang sudah pernah kamu kunjungi tetap terbuka.</small>',[{t:'🗺️ Lihat izinku',p:1,f:()=>openPanel('izin')},{t:'Mengerti'}]))}return}
 if(!RS.v274){RS.v274=1;rsave();if(RS.lv>=20||izBoleh('kapal'))POPS.push(()=>say('⚓ BARU! Pelabuhan Nusantara','Kapal induk <b>Nusantara</b> sekarang bersandar di pelabuhan, di utara <b>Pantai Pilar Mas</b>. Kamu bisa <b>jalan kaki</b> naik lewat jembatannya.<br>Pilih planet di <b>Meja Rute</b>, lalu tonton kapal terbang masuk ke <b>Gerbang Bintang</b> raksasa di atas laut!',[{t:'🧭 Tunjukkan jalan',p:1,f:()=>izPandu(0)},{t:'Mengerti'}]));return}
 if(!RS.v289){RS.v289=1;rsave();const s=kisahKini();if(izBab()<3&&RS.al.i>KISAH.findIndex(q=>q.t==='eb'&&q.v===3)&&(!s||s.t!=='eb'))POPS.push(()=>say('📜 Cerita utama diperbarui','<b>Ekspedisi Bintang Bab 1 sampai 3</b> sekarang bagian dari cerita utama. Kamu perlu menamatkannya untuk mendapat <b>Izin Jelajah</b> dan <b>Izin Bulan</b>.<br><small>Level, barang, dan misimu tetap sama.</small>',[{t:'🧭 Tunjukkan jalan',p:1,f:()=>izPandu(2)},{t:'Nanti saja'}]));return}
 if(n<=(RS.iz||0))return;RS.iz=n;rsave(true);const T=IZT[n-1],N=IZT[n];POPS.push(()=>{SFX.win();say(`${T.ic} ${T.n} didapat!`,`${T.c}<br>Sekarang terbuka: <b>${T.b}</b>.${N?`<br><small>Izin berikutnya: ${N.ic} ${N.n}.</small>`:''}`,[{t:n<5?'🧭 Tunjukkan jalan':'Siap! 🤖',p:1,f:n<5?()=>izPandu(n-1):null},{t:'🗺️ Lihat semua izin',f:()=>openPanel('izin')},{t:'Nanti saja'}])})}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);if(izCincin&&KI.G.visible)izCincin.forEach(([g,v])=>{g.rotation.y+=v*dt});
 if(!started||!playing||AKUN.muat()||(IZ.cek-=dt)>0)return;IZ.cek=.5;if(EB.on||BLJ.on||B)return;
 if(IZ.t&&(IZ.t.izin&&izPunya(IZ.t.i)||!izDiBumi())){IZ.t=null;ARAH.T=0;hudR()}
 if(RS.intro)izUmum();
 if(KI.on&&!dlgOpen&&!izBoleh('kapal')&&performance.now()>IZ.usir){IZ.usir=performance.now()+2500;kiPulang();bolehAngkasa('kapal')}}}
Object.assign(window,{bolehAngkasa,__iz:{IZ,IZT,IZG,izBoleh,izPunya,izJumlah,izTuju,izLangkah,izPandu,izBerangkat,izBuka,izTujuan,alamDi,ARAH,KISI,bebasDekat,JRK,KI,KIB,kiMuat,kiNaik,kiDunia,kiPulang,utKapal,tpBuka,TP,TM,tmDatang,EB,GLX,BLJ,KN,pl,cam,R,scene,RKA,openPanel,closePanel,closeDlg,RS:()=>RS,dlg:()=>dlgOpen,near:()=>near,POPS:()=>POPS,bumiTiba,arPerahu,rmPergi,RMK,PNTI,tujuan:()=>tujuan(),izTurun,gxAcara,gxTantangan,GXT,langkahBulan:KISAH.findIndex(s=>s.v==='tiba'),kiKemudi,izUmum}});
