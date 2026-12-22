/* =====================================================================
   DESA CAHAYA v1.9 — warga desa, papan buronan, lanjutan kisah,
   Batu Tempa, dan hadiah tambahan setelah menang
   ===================================================================== */
kNpc('jagat','Ki Jagat','Tetua Desa · Guru Job',{shirt:0x7c2d12,pants:0x292524,hair:0xe5e7eb,sleeve:0x7c2d12},{w:'tabib-2'},()=>{RS.jagat=true;storyCheck();rsave();say('Ki Jagat · Tetua Desa Cahaya',`Sampurasun, <b>${title()}</b>! Selamat datang di <b>Dunia Seberang</b>. Empat wilayah kami dikuasai monster sampah.<br>🌳 Hutan Kristal Lv 24–32 · 🏜️ Gurun Rongsok Lv 32–40<br>🏔️ Puncak Salju Lv 40–50 · 🌋 Kawah Bara Lv 50–60`,[{t:'🥷 Job & jurus',p:1,f:()=>openPanel('job')},{t:'🎯 Papan buronan',f:()=>openPanel('misi')},{t:'Sampai jumpa, Ki'}])});
kNpc('mira','Teh Mira','Toko Petualang',{shirt:0x0f766e,pants:0x1f2937,hair:0x2b1d14,sleeve:0x0f766e},{scarf:0xfacc15},()=>say('Teh Mira · Toko Petualang','Wilujeng sumping! Di sini ada senjata job, armor set, dan ramuan untuk ksatria Level 18 ke atas. Bisa tempa sampai <b>+10</b> juga, asal bawa <b>🪨 Batu Tempa</b> dari monster di sini.',[{t:'🏪 Lihat barang',p:1,f:()=>openPanel('shop','mira')},{t:'Nanti saja'}]));
kNpc('ujang','Kang Ujang','Penginapan Bulan',{shirt:0x1d4ed8,pants:0x374151,hat:0x92400e},{},()=>say('Kang Ujang · Penginapan Bulan','Capek bertualang? Istirahat di sini <b>gratis</b>, energi langsung penuh! 🌙',[{t:'😴 Istirahat',p:1,f:restInn},{t:'Nanti saja'}]));

/* ---------- lanjutan kisah (selalu ditambah di akhir) ---------- */
STORY.push({n:'Pilih job kesatriamu',d:'Buka 🎒 Tas → 🥷 Job, lalu pilih satu dari 6 job. Pilihan pertama gratis!',done:()=>!!RS.job,rw:'200 koin',give(){addKoin(200,true)}},
 {n:'Temui Ki Jagat di Desa Cahaya',d:'Lewat Gerbang Seberang di tembok utara Kota Petualang, lalu ikuti jalan batu.',done:()=>!!RS.jagat,rw:'2 Ramuan Super',give(){RS.pot.super+=2}},
 {n:'Kalahkan Ratu Jaring Nilon',d:'Sarang Jaring, pojok barat daya Hutan Kristal. Lebih mudah bersama teman!',done:()=>(RS.st.b_ratulaba||0)>=1,rw:'600 koin + 5 Batu Tempa',give(){addKoin(600,true);RS.batu+=5}},
 {n:'Kalahkan Raksasa Rongsok',d:'Benteng Rongsok, pojok tenggara Gurun Rongsok.',done:()=>(RS.st.b_raksasa||0)>=1,rw:'1000 koin + 6 Batu Tempa',give(){addKoin(1000,true);RS.batu+=6}},
 {n:'Kalahkan Yeti Styrofoam',d:'Gua Yeti, pojok timur laut Puncak Salju.',done:()=>(RS.st.b_yeti||0)>=1,rw:'1500 koin + 8 Batu Tempa',give(){addKoin(1500,true);RS.batu+=8}},
 {n:'Kalahkan Raja Naga Bara',d:'Takhta Naga, pojok barat laut Kawah Bara. Ajak party-mu!',done:()=>(RS.st.b_ragabara||0)>=1,rw:'3000 koin + 10 Batu Tempa',give(){addKoin(3000,true);RS.batu+=10}},
 {n:'Capai Level 60',d:'Jadilah Kesatria Agung Dua Dunia!',done:()=>RS.lv>=60,rw:'5000 koin',give(){addKoin(5000,true)}});

/* ---------- papan buronan: satu buruan aktif, tiga pilihan sesuai level ---------- */
if(!RS.bur||typeof RS.bur!=='object'||!Array.isArray(RS.bur.o))RS.bur={o:[],a:null,n:0,lv:0};
const BUR={n:q=>5+(q%3)*2};
const burHadiah=([t,n])=>{const d=MT[t];return{xp:Math.round(d.xp*n*0.6),koin:Math.round(d.koin*n*0.9),batu:d.lv>=24?2:0}};
function burBaru(){const l=Object.keys(MT).filter(t=>{const d=MT[t];return!d.boss&&!d.train&&d.lv<=RS.lv+3}).sort((a,b)=>MT[b].lv-MT[a].lv).slice(0,6);for(let i=l.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[l[i],l[j]]=[l[j],l[i]]}RS.bur.o=l.slice(0,3).map((t,i)=>[t,BUR.n(i)]);RS.bur.lv=RS.lv}
RS.bur.o=RS.bur.o.filter(o=>MT[o[0]]);if(RS.bur.a&&!MT[RS.bur.a[0]])RS.bur.a=null;
function burAmbil(i){const b=RS.bur;if(i<0){b.a=null;SFX.click()}else if(!b.a&&b.o[i]){b.a=[...b.o[i],0];SFX.pakai();toast('🎯 Buruan diterima!',MT[b.a[0]].n+' × '+b.a[1])}rsave(true);renderPanel()}
const diMana=t=>{const H=HUNT.find(h=>h.t&&h.t.includes(t));return H?H.nm+(H.w!==undefined?' ('+WIL[H.w].n+')':''):'Ladang Liar'};
function burPanel(){const b=RS.bur;if(!b.a&&(!b.o.length||RS.lv-b.lv>=3))burBaru();const hd=o=>{const h=burHadiah(o);return `+${h.xp} XP, +${h.koin} koin${h.batu?', 🪨 '+h.batu:''}`};
 let h=`<h3>🎯 Papan Buronan · selesai ${b.n}</h3>`;if(b.a){const[t,n,p]=b.a;return h+`<div class="it on"><span class="ic">${MT[t].ic||'👾'}</span><span class="tx"><b>Kalahkan ${MT[t].n} (Lv ${MT[t].lv})</b><small>📍 ${diMana(t)}</small><div class="rb"><i style="width:${p/n*100}%"></i></div><small>${p}/${n} · ${hd(b.a)}</small></span><button class="rbtn g" data-a="bur" data-v="-1">Batal</button></div>`}
 return h+'<p class="s">Pilih satu buruan. Setelah selesai, buruan baru langsung muncul.</p>'+b.o.map((o,i)=>`<div class="it"><span class="ic">${MT[o[0]].ic||'👾'}</span><span class="tx"><b>${MT[o[0]].n} × ${o[1]}</b><small>Lv ${MT[o[0]].lv} · 📍 ${diMana(o[0])}</small><em>${hd(o)}</em></span><button class="rbtn" data-a="bur" data-v="${i}">Ambil</button></div>`).join('')}

/* ---------- hadiah tambahan setelah menang (dipanggil fWin) ---------- */
function menangLagi(m,ex){const d=m.d;if(RS.job){const n=Math.round(d.lv*(d.boss?4:1));mahir(n);ex.push(JOBBY[RS.job].ic+' +'+n+' mahir')}
 if(d.lv>=24){const n=d.boss?(d.lv>=30?4:1):Math.random()<0.4?1:0;if(n){RS.batu+=n;ex.push('🪨 Batu Tempa ×'+n)}if(d.boss&&d.lv>=30){RS.pot.super++;ex.push('🏺 Ramuan Super')}}
 const ks={yeti:'aurasalju',ragabara:'sayapnaga'}[m.t];if(ks&&!RS.cos.includes(ks)){RS.cos.push(ks);RS.cosOn.push(ks);cosRefresh();ex.push(COSBY[ks].ic+' '+COSBY[ks].n)}
 const b=RS.bur;if(b.a&&b.a[0]===m.t){b.a[2]++;if(b.a[2]>=b.a[1]){const h=burHadiah(b.a);b.a=null;b.n++;RS.batu+=h.batu;burBaru();rtoast('🎯 Buruan selesai!',`+${h.xp} XP, +${h.koin} koin`+(h.batu?`, 🪨 ${h.batu}`:''));setTimeout0(0.1,()=>{gainXP(h.xp,true);addKoin(h.koin,true)})}else ex.push(`🎯 ${b.a[2]}/${b.a[1]}`)}}
ACH.push(['buron5','Pemburu Handal','🎯','Selesaikan 5 buruan',()=>RS.bur.n>=5],['buron25','Pemburu Legendaris','🏹','Selesaikan 25 buruan',()=>RS.bur.n>=25],['seberang','Dua Dunia','🌏','Temui Ki Jagat di Dunia Seberang',()=>!!RS.jagat],['teleport','Penjelajah Kilat','🔷','Aktifkan semua Batu Teleport',()=>RS.tp.length>=TP.length]);

/* ---------- pemberitahuan ---------- */
let kbr=false;
function desaTick(){if(!started||!playing)return;if(!kbr){kbr=true;if(!RS.v19){RS.v19=true;rsave();if(RS.intro)POPS.push(()=>say('🌏 BARU! Dunia Seberang & Job Kesatria',`Tembok utara Kota Petualang kini punya <b>Gerbang Seberang</b> menuju benua baru: Hutan Kristal, Gurun Rongsok, Puncak Salju, dan Kawah Bara.<br>Sekarang ada <b>6 job</b> dengan jurus sendiri, level maksimal jadi <b>60</b>, dan 4 boss baru!`,[{t:RS.lv>=5?'🥷 Pilih job':'Siap!',p:1,f:()=>{if(RS.lv>=5)openPanel('job')}},{t:'Nanti'}]))}else tawarJob()}
 if(RS.lv>=5&&!RS.job&&!RS.tawar&&RS.intro)tawarJob()}
function tawarJob(){if(RS.job||RS.lv<5||RS.tawar)return;RS.tawar=true;rsave();POPS.push(()=>{if(!RS.job)say('🥷 Saatnya memilih job!','Kamu sudah cukup kuat untuk jadi kesatria sejati. Pilih satu dari 6 job: <b>Pendekar, Penjaga, Pemanah, Penyihir, Tabib, atau Ninja</b>. Gratis, dan kamu langsung dapat senjatanya!',[{t:'Pilih job',p:1,f:()=>openPanel('job')},{t:'Nanti'}])})}
{const p0=pHarta;pHarta=function(){return p0()+`<h3>🗝️ Peti Kuno di Dunia Seberang · ${RS.peti2.length}/${PETI2.length}</h3>`+PETI2.map(P=>{const f=RS.peti2.includes(P.i);return `<div class="it ${f?'on':''}"><span class="ic">${f?'💎':'🗝️'}</span><span class="tx"><b>Peti Kuno #${P.i+1}</b><small>${f?'Sudah dibuka ✓':'Petunjuk: '+P.clue}</small></span></div>`}).join('')}}
