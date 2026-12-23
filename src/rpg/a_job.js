/* =====================================================================
   JOB KESATRIA v1.9 — 6 job dengan jurus, senjata, dan bakat sendiri
   - RS.job : id job aktif; RS.jb[id] = {m: tingkat mahir 1–10, x: poin mahir}
   - jurus ke-1/2/3 terbuka di tingkat mahir 1/3/6
   - JOBS dan EQ hanya boleh ditambah di AKHIR (nomornya dipakai di jaringan)
   ===================================================================== */
// p: bakat (atk/def/en/crit/blk/hindar/lari/jurus = tambahan, hemat = potongan biaya, pulih = energi balik tiap giliran)
// sk: jurus {c: biaya (bagian dari energi maks), cd: jeda giliran}
const JOBS=[
 {id:'pendekar',n:'Pendekar',ic:'🗡️',c:0xf59e0b,d:'Ahli pedang yang seimbang. Serangannya kuat dan sering kritis.',b:'Serangan +12%, kritis +10%',p:{atk:0.12,crit:0.1},
  sk:[{n:'Tebasan Beruntun',ic:'⚔️',c:0.05,cd:2,d:'3 tebasan cepat ke satu musuh.'},{n:'Angin Puyuh',ic:'🌪️',c:0.07,cd:3,d:'Berputar menebas semua musuh.'},{n:'Pedang Langit',ic:'🌟',c:0.1,cd:5,d:'Pedang raksasa jatuh dari langit, menembus perisai boss.'}]},
 {id:'penjaga',n:'Penjaga',ic:'🛡️',c:0x3b82f6,d:'Pelindung tangguh bersenjata palu. Paling tahan lama saat bertarung.',b:'Pertahanan +25%, energi +20%, tangkis +8%',p:{def:0.25,en:0.2,blk:0.08},
  sk:[{n:'Hantaman Perisai',ic:'🔰',c:0.04,cd:3,d:'Memukul dan membuat musuh pusing.'},{n:'Benteng Baja',ic:'🏰',c:0,cd:5,d:'Kerusakan yang diterima berkurang 60% selama 3 giliran, energi +12%.'},{n:'Gempa Bumi',ic:'🌋',c:0.09,cd:5,d:'Mengguncang semua musuh, 40% membuat pusing.'}]},
 {id:'pemanah',n:'Pemanah',ic:'🏹',c:0x22c55e,d:'Penembak jitu dari jauh. Panahnya paling sering kritis.',b:'Kritis +20%, menghindar +5%',p:{crit:0.2,hindar:0.05},
  sk:[{n:'Panah Kembar',ic:'🎯',c:0.05,cd:2,d:'2 panah kuat ke satu musuh.'},{n:'Hujan Panah',ic:'🌧️',c:0.07,cd:3,d:'Panah berjatuhan mengenai semua musuh.'},{n:'Panah Garuda',ic:'🦅',c:0.1,cd:5,d:'Panah cahaya berbentuk garuda, menembus perisai boss.'}]},
 {id:'penyihir',n:'Penyihir',ic:'🔮',c:0xa855f7,d:'Menguasai api, es, dan bintang. Jurusnya paling dahsyat.',b:'Kerusakan jurus +25%, biaya jurus −20%',p:{jurus:0.25,hemat:0.2},
  sk:[{n:'Bola Api',ic:'🔥',c:0.05,cd:2,d:'Meledak lalu membakar musuh 3 giliran.'},{n:'Badai Es',ic:'❄️',c:0.07,cd:4,d:'Mengenai semua musuh, 35% membekukan.'},{n:'Meteor Bintang',ic:'☄️',c:0.12,cd:5,d:'Meteor menghantam semua musuh.'}]},
 {id:'tabib',n:'Tabib',ic:'🌿',c:0x10b981,d:'Penyembuh yang disayang party. Bisa memulihkan diri dan teman.',b:'Energi +12%, pulih 4% tiap giliran',p:{en:0.12,pulih:0.04},
  sk:[{n:'Cahaya Pemulih',ic:'💚',c:0,cd:3,d:'Energi +35%. Teman satu party ikut pulih 15%.'},{n:'Sulur Alam',ic:'🌱',c:0.05,cd:2,d:'Sulur berduri menyerang dan meracuni 3 giliran.'},{n:'Berkah Rembulan',ic:'🌙',c:0.06,cd:5,d:'Menyerang, energi +20%, kekuatan +25% selama 3 giliran. Party ikut pulih.'}]},
 {id:'ninja',n:'Ninja',ic:'🥷',c:0x64748b,d:'Pejuang bayangan dengan kujang kembar. Cepat dan sulit dikenai.',b:'Menghindar +15%, lari +10%, 20% serangan ganda',p:{hindar:0.15,lari:0.1},
  sk:[{n:'Kujang Bayangan',ic:'🌀',c:0.05,cd:2,d:'4 sabetan kilat ke satu musuh.'},{n:'Kabut Racun',ic:'☠️',c:0.06,cd:4,d:'Meracuni musuh dan membuatmu lebih sulit dikenai 2 giliran.'},{n:'Seribu Bayangan',ic:'👥',c:0.1,cd:5,d:'7 serangan bayangan yang menembus perisai boss.'}]}];
const JOBBY=Object.fromEntries(JOBS.map(j=>[j.id,j])),BUKA=[1,3,6],MAXM=10,mNeed=m=>40+m*45;
if(!JOBBY[RS.job])RS.job=null;if(!RS.jb||typeof RS.jb!=='object')RS.jb={};if(typeof RS.batu!=='number')RS.batu=0;if(typeof RS.pot.super!=='number')RS.pot.super=0;
function jobM(id=RS.job){return RS.jb[id]||(RS.jb[id]={m:1,x:0})}
function jobP(k){const J=RS.job&&JOBBY[RS.job];return J&&J.p[k]||0}
const jobNo=()=>JOBS.findIndex(j=>j.id===RS.job)+1;

/* ---------- senjata job: 4 tingkat (tk 0–3) ---------- */
const JW={pendekar:['🗡️',1,0.1,[['Golok Perwira','Golok pusaka untuk pendekar muda.'],['Pedang Cakra Baja','Bilah lebar dengan ukiran cakra.'],['Pedang Halilintar','Berderak seperti petir saat diayun.'],['Pedang Naga Surya','Ditempa dari sisik naga dan cahaya matahari.']]],
 penjaga:['🔨',0.95,0.05,[['Gada Kayu Ulin','Gada kayu terkeras di Nusantara.'],['Palu Benteng','Sekuat gerbang kota.'],['Palu Gunung Es','Dingin dan sangat berat.'],['Palu Titan','Sekali pukul, tanah ikut bergetar.']]],
 pemanah:['🏹',0.95,0.1,[['Busur Bambu','Ringan dan lentur.'],['Busur Elang','Panahnya melesat setajam mata elang.'],['Busur Angin Kristal','Panahnya didorong angin.'],['Busur Garuda Emas','Busur para pelindung langit.']]],
 penyihir:['🪄',0.85,0,[['Tongkat Rubi','Permata merahnya hangat.'],['Tongkat Badai','Menyimpan angin dan kilat.'],['Tongkat Rembulan','Bersinar mengikuti bulan.'],['Tongkat Galaksi','Bintang berputar di ujungnya.']]],
 tabib:['🌿',0.85,0,[['Tongkat Daun','Tunasnya selalu segar.'],['Tongkat Teratai','Bunganya mekar saat menyembuhkan.'],['Tongkat Peri Hutan','Hadiah peri penjaga hutan.'],['Tongkat Kehidupan','Dari ranting pohon tertua.']]],
 ninja:['🔪',0.9,0.15,[['Kujang Latihan','Sepasang kujang untuk berlatih.'],['Kujang Bayangan','Nyaris tak terlihat saat malam.'],['Kujang Zamrud','Bilahnya hijau berkilau.'],['Kujang Pajajaran','Pusaka kerajaan tanah Sunda.']]]};
const TKW=[[5,9,0],[18,20,1200],[34,31,3600],[50,45,8500]];
JOBS.forEach(J=>{const[ic,f,cr,l]=JW[J.id];l.forEach(([n,d],tk)=>{const[lv,atk,h]=TKW[tk],e={id:J.id+'-'+tk,t:'w',n,ic,atk:Math.round(atk*f),h,lv,d,job:J.id,jw:J.id,tk};if(cr)e.crit=cr;if(J.id==='penyihir'||J.id==='tabib')e.magic=true;if(J.id==='penjaga')e.stun=0.2;EQ.push(e)})});

/* ---------- 3 set armor baru; memakai 4 bagian dari set yang sama memberi bonus energi ---------- */
const SETS=[{id:'samudra',n:'Samudra',lv:18,b:0.08,c:0x2563eb,c2:0xbae6fd,s:[[8,700],[11,900],[9,800],[5,600]]},{id:'rimba',n:'Zamrud Rimba',lv:34,b:0.12,c:0x059669,c2:0xfde047,s:[[12,2200],[17,2800],[14,2500],[8,1900]]},{id:'bara',n:'Naga Bara',lv:50,b:0.16,c:0xb91c1c,c2:0xfb923c,s:[[17,5200],[24,6800],[19,6000],[11,4800]]},
 {id:'awan',n:'Awan Suci',lv:65,b:0.2,c:0xf1f5f9,c2:0x38bdf8,s:[[24,8800],[33,11500],[27,10000],[15,8000]]},{id:'nebula',n:'Nebula',lv:85,b:0.24,c:0x312e81,c2:0xe879f9,s:[[31,15000],[43,20000],[35,17500],[20,14000]]}];
const SETBY={};
SETS.forEach((S_,i)=>[['helm','Helm','🪖'],['zirah','Zirah','🥋'],['perisai','Perisai','🛡️'],['sepatu','Sepatu','🥾']].forEach(([t,n,ic],k)=>{const[def,h]=S_.s[k],e={id:t+'-'+S_.id,t,n:n+' '+S_.n,ic,def,h,lv:S_.lv,set:S_.id,d:`Bagian Set ${S_.n}. Pakai 4 bagian: energi +${Math.round(S_.b*100)}%.`};
 if(t==='perisai')e.blk=[0.3,0.33,0.36,0.38,0.4][i];if(t==='sepatu')e.spd=[0.14,0.16,0.18,0.2,0.22][i];SETBY[e.id]=S_;EQ.push(e)}));
// v2.6: senjata tingkat langit (tk 4 & 5). Ditambahkan setelah set armor supaya nomor barang lama tidak bergeser
const JWL={pendekar:[['Pedang Mega Putih','Ditempa dari petir pertama di musim hujan.'],['Pedang Nebula','Bilahnya menyimpan sejuta bintang.']],penjaga:[['Palu Guntur Langit','Setiap pukulan disusul guruh.'],['Palu Bintang Jatuh','Kepalanya terbuat dari meteor.']],
 pemanah:[['Busur Sayap Mega','Panahnya terbang bersama angin tinggi.'],['Busur Orion','Membidik seperti rasi bintang pemburu.']],penyihir:[['Tongkat Mata Badai','Pusaran badai terkurung di ujungnya.'],['Tongkat Lubang Bintang','Cahaya pun berputar di sekelilingnya.']],
 tabib:[['Tongkat Embun Langit','Setetes embunnya menyegarkan satu desa.'],['Tongkat Fajar Abadi','Bersinar seperti matahari terbit.']],ninja:[['Kujang Kilat','Lebih cepat dari suaranya sendiri.'],['Kujang Gerhana','Tajam dan sunyi seperti gerhana.']]};
const TKL=[[65,62,14000],[85,82,24000]];
JOBS.forEach(J=>{const[ic,f,cr]=JW[J.id];JWL[J.id].forEach(([n,d],q)=>{const[lv,atk,h]=TKL[q],e={id:J.id+'-'+(q+4),t:'w',n,ic,atk:Math.round(atk*f),h,lv,d,job:J.id,jw:J.id,tk:q+4};if(cr)e.crit=cr;if(J.id==='penyihir'||J.id==='tabib')e.magic=true;if(J.id==='penjaga')e.stun=0.2;EQ.push(e)})});
// v2.19: perlengkapan Bulan (Lv 105 dan 118), ditambahkan di akhir supaya nomor barang lama tetap
const SETSB=[{id:'orbit',n:'Orbit',lv:105,b:0.28,c:0xeef6fb,c2:0x2de2c5,s:[[39,20000],[54,27000],[44,23500],[25,19000]]},{id:'kuasar',n:'Kuasar',lv:118,b:0.32,c:0x2a1216,c2:0xffb02e,s:[[48,29000],[66,38000],[54,33500],[31,27000]]}];
SETSB.forEach((S_,i)=>{SETS.push(S_);[['helm','Helm','🪖'],['zirah','Zirah','🥋'],['perisai','Perisai','🛡️'],['sepatu','Sepatu','🥾']].forEach(([t,n,ic],k)=>{const[def,h]=S_.s[k],e={id:t+'-'+S_.id,t,n:n+' '+S_.n,ic,def,h,lv:S_.lv,set:S_.id,d:`Buatan Bengkel Orbit, Bulan. Pakai 4 bagian Set ${S_.n}: energi +${Math.round(S_.b*100)}%.`};if(t==='perisai')e.blk=[0.42,0.44][i];if(t==='sepatu')e.spd=[0.24,0.26][i];SETBY[e.id]=S_;EQ.push(e)})});
const JWB={pendekar:[['Pedang Saber Orbit','Bilah plasma toska yang menyala dari gagangnya.'],['Pedang Saber Kuasar','Bilah cahaya bintang purba dengan tulang baja hitam.']],penjaga:[['Palu Gravitasi','Menarik musuh sebelum menghantamnya.'],['Palu Supernova','Pukulannya seterang ledakan bintang.']],
 pemanah:[['Busur Rel Magnet','Panahnya melesat dengan rel magnet.'],['Busur Kuasar','Lengannya melayang, disatukan oleh cahaya.']],penyihir:[['Tongkat Reaktor','Reaktor plasma mini berputar di ujungnya.'],['Tongkat Inti Kuasar','Energinya cukup untuk menerangi satu kota.']],
 tabib:[['Tongkat Nano Medis','Robot kecilnya menyembuhkan dalam sekejap.'],['Tongkat Bumi Baru','Menyimpan benih pertama yang tumbuh di Bulan.']],ninja:[['Kujang Laser','Tipis, sunyi, dan sangat panas.'],['Kujang Bayang Bulan','Tiga pecahan bilah malam yang disatukan cahaya.']]};
const TKB=[[105,104,32000],[118,128,46000]];
JOBS.forEach(J=>{const[ic,f,cr]=JW[J.id];JWB[J.id].forEach(([n,d],q)=>{const[lv,atk,h]=TKB[q],e={id:J.id+'-'+(q+6),t:'w',n,ic,atk:Math.round(atk*f),h,lv,d,job:J.id,jw:J.id,tk:q+6};if(cr)e.crit=cr;if(J.id==='penyihir'||J.id==='tabib')e.magic=true;if(J.id==='penjaga')e.stun=0.2;EQ.push(e)})});
EQ.forEach(e=>{EQBY[e.id]=e});
function setBonus(){const a=['helm','zirah','perisai','sepatu'].map(k=>SETBY[RS.eq[k]]);return a[0]&&a.every(s=>s===a[0])?a[0].b:0}
for(const k in RS.eq)if(RS.eq[k]&&!EQBY[RS.eq[k]])RS.eq[k]=null;
RS.en=Math.min(RS.en,enMax());

/* ---------- memilih job ---------- */
const HGANTI=150;// biaya ganti job setelah pilihan pertama
function pilihJob(id){const J=JOBBY[id];if(!J||id===RS.job)return;if(RS.lv<5){SFX.fail();return toast('Belum bisa memilih job','Capai Level 5 dulu ya!')}
 const bayar=RS.job?HGANTI:0;if(RS.koin<bayar){SFX.fail();return toast('Koin belum cukup','Ganti job butuh '+HGANTI+' koin')}
 RS.koin-=bayar;RS.job=id;jobM(id);const w0=id+'-0';if(!RS.own.includes(w0))RS.own.push(w0);
 // pakai senjata terbaik yang boleh dipakai job ini
 const e=eqOf('w'),ok=RS.own.map(x=>EQBY[x]).filter(x=>x&&x.t==='w'&&(!x.job||x.job===id)),nl=x=>x.atk+(RS.up[x.id]||0)+(x.job?4:0);
 if(!e||!e.job||e.job!==id)RS.eq.w=ok.sort((a,b)=>nl(b)-nl(a))[0].id;
 RS.en=Math.min(RS.en,enMax());eqRefresh();SFX.lvl();FXL&&FXL.play();rsave(true);storyCheck();achCheck();hudR();toast(J.ic+' Kamu sekarang '+J.n+'!','Jurus pertama: '+J.sk[0].n+' · Senjata: '+EQBY[w0].n);if(PANEL)renderPanel();window.__mpSend&&window.__mpSend(true)}
function mahir(n){if(!RS.job)return;const o=jobM();if(o.m>=MAXM)return;o.x+=n;while(o.m<MAXM&&o.x>=mNeed(o.m)){o.x-=mNeed(o.m);o.m++;const J=JOBBY[RS.job],i=BUKA.indexOf(o.m);
 rtoast(J.ic+' '+J.n+' tingkat mahir '+o.m+'!',i>0?'Jurus baru terbuka: '+J.sk[i].ic+' '+J.sk[i].n:'Serangan +2%');achCheck()}if(o.m>=MAXM)o.x=0}
function pJob(){let h=`<p class="s">Setiap job punya bakat, 3 jurus, dan senjata sendiri. Pilihan pertama <b>gratis</b>, ganti job ${HGANTI} koin. Tingkat mahir tiap job tersimpan.${RS.lv<5?' <b>Terbuka di Level 5.</b>':''}</p>`;
 return h+JOBS.slice().sort((a,b)=>(b.id===RS.job)-(a.id===RS.job)).map(J=>{const on=J.id===RS.job,o=RS.jb[J.id]||{m:1,x:0};
  return `<div class="it ${on?'on':''}" style="align-items:flex-start"><span class="ic">${J.ic}</span><span class="tx"><b>${J.n} · Mahir ${o.m}/${MAXM}</b><small>${J.d}</small><em>${J.b}</em>${on?`<div class="rb"><i style="width:${o.m>=MAXM?100:o.x/mNeed(o.m)*100}%"></i></div><small>${o.m>=MAXM?'Mahir sempurna!':'Poin mahir '+o.x+'/'+mNeed(o.m)+' · didapat dari mengalahkan monster'}</small>`:''}
  ${J.sk.map((s,i)=>`<small style="margin-top:3px;${o.m<BUKA[i]?'opacity:.6':''}">${o.m<BUKA[i]?'🔒 Mahir '+BUKA[i]:s.ic} <b style="display:inline;font-size:12px">${s.n}</b>: ${s.d}</small>`).join('')}</span>
  ${on?'<button class="rbtn g" disabled>Dipakai</button>':`<button class="rbtn" data-a="job" data-v="${J.id}" ${RS.lv<5||RS.job&&RS.koin<HGANTI?'disabled':''}>${RS.job?'Ganti 🪙'+HGANTI:'Pilih'}</button>`}</div>`}).join('')}
/* ---------- presence "x": job (1 huruf), level (2), 5 perlengkapan (masing-masing 2); basis 36 ---------- */
window.__job=()=>{const q=eqTampil();return jobNo().toString(36)+RS.lv.toString(36).padStart(2,'0')+SLOTQ.map(s=>(EQ.findIndex(e=>e.id===q[s])+1).toString(36).padStart(2,'0')).join('')};
function jobBaca(a,x,n){if(typeof x!=='string'||!/^[0-9a-z]{13}$/.test(x))return;SLOTQ.forEach((s,i)=>{const e=EQ[parseInt(x.substr(3+i*2,2),36)-1];n.eq[s]=e&&e.t===s?e.id:null});
 const J=JOBS[parseInt(x[0],36)-1],lv=Math.min(MAXLV,parseInt(x.slice(1,3),36)),kt=(J?J.id:'')+lv;if(a.jk===kt)return;a.jk=kt;a.job=J||null;const l=a.lb,y=l.position.y,o=l.material.opacity;
 a.lb=label(a.nick,(J?J.ic+' '+J.n+' · ':'')+'Lv '+lv,2.4);a.lb.position.y=y;a.lb.material.opacity=o;a.g.add(a.lb);a.g.remove(l);l.material.map.dispose();l.material.dispose()}
ACH.push(['job1','Kesatria Sejati','🥷','Pilih job pertamamu',()=>!!RS.job],['mahir5','Jurus Makin Hebat','🌀','Capai tingkat mahir 5 di satu job',()=>Object.values(RS.jb).some(o=>o.m>=5)],
 ['mahir10','Guru Besar','🎓','Capai tingkat mahir 10 di satu job',()=>Object.values(RS.jb).some(o=>o.m>=10)],['serba','Serba Bisa','🎭','Capai tingkat mahir 3 di 3 job',()=>Object.values(RS.jb).filter(o=>o.m>=3).length>=3],
 ['setlengkap','Satu Set Lengkap','🥋','Pakai 4 bagian armor dari set yang sama',()=>setBonus()>0],['tempa10','Empu Agung','⚒️','Tempa perlengkapan sampai +10',()=>Object.values(RS.up).some(v=>v>=10)],
 ['lv40','Naik Level 40','🎖️','Capai level 40',()=>RS.lv>=40],['lv60','Naik Level 60','👑','Capai level 60',()=>RS.lv>=60],['lv80','Naik Level 80','🌩️','Capai level 80',()=>RS.lv>=80],['lv100','Level 100!','🌌','Capai level 100',()=>RS.lv>=100],['lv130','Level 130!','🌙','Capai level 130 di Bulan',()=>RS.lv>=130]);
