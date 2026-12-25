/* =====================================================================
   SUARA v1.6 — musik latar, efek, dan suasana (dibuat di ElevenLabs)
   - audio/efek.json : semua efek pendek & suasana (base64 mp3), dimuat sekali
   - audio/musik-*.mp3 : dimuat saat dibutuhkan; a/b = titik loop (detik)
   Volume musik (RS.vm) dan efek (RS.ve) 0–100 ikut tersimpan bersama progres.
   ===================================================================== */
if(typeof RS.vm!=='number')RS.vm=RS.snd===false?0:60;
if(typeof RS.ve!=='number')RS.ve=RS.snd===false?0:80;
const MUSIK=/*MUSIK*/{};
let AC=null,G_=null;
const EF={},EFB={},efLast={};// potongan mp3, hasil decode, varian terakhir
const ambil=f=>fetch('audio/'+f).then(r=>{if(!r.ok)throw new Error(f+' HTTP '+r.status);return r});
const decode=ab=>new Promise((ok,no)=>{const p=AC.decodeAudioData(ab,ok,no);if(p&&p.catch)p.catch(no)});// bentuk callback untuk Safari lama
const kurva=v=>Math.pow(v/100,1.6);// slider terasa rata di telinga
let efMuat=null;
function muatEfek(){return efMuat||(efMuat=ambil('efek.json').then(r=>r.json()).then(j=>{Object.assign(EF,j)}).catch(e=>{efMuat=null;console.warn('efek suara',e)}))}
const bita=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
function efBuf(n){if(!EFB[n]&&EF[n]&&AC){const l=EFB[n]=[];EF[n].d.forEach(s=>decode(bita(s)).then(b=>l.push(b)).catch(()=>{}))}return EFB[n]}
function siapkanSuara(){if(!AC){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;try{AC=HEMAT?new K({sampleRate:22050}):new K()}catch(e){try{AC=new K()}catch(e){return}}
  const g=v=>{const q=AC.createGain();q.gain.value=v;return q},lim=AC.createDynamicsCompressor();lim.threshold.value=-8;lim.ratio.value=8;lim.attack.value=0.004;lim.release.value=0.2;lim.connect(AC.destination);
  G_={mus:g(0),duck:g(1),ef:g(0),sua:g(0)};G_.duck.connect(G_.mus);G_.mus.connect(lim);G_.ef.connect(lim);G_.sua.connect(lim);volume(0);
  muatEfek().then(()=>{if(!HEMAT)Object.keys(EF).forEach(efBuf)})}
 if(AC.state!=='running'&&!document.hidden)AC.resume().catch(()=>{})}
['pointerdown','pointerup','touchend','keydown'].forEach(ev=>addEventListener(ev,siapkanSuara,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend().catch(()=>{}):AC.resume().catch(()=>{})});
const ke=(par,v,s)=>{const t=AC.currentTime;par.cancelScheduledValues(t);par.setTargetAtTime(v,t,Math.max(0.01,s/3))};
function volume(s=0.15){RS.snd=RS.ve>0;if(!AC)return;ke(G_.mus.gain,kurva(RS.vm)*0.9,s);ke(G_.ef.gain,kurva(RS.ve),s);ke(G_.sua.gain,kurva(RS.ve)*0.55,s)}

/* ---------- efek pendek ---------- */
function bunyi(n,{v=1,r=1,acak=0.04,t=0}={}){if(!AC||AC.state!=='running'||!RS.ve)return null;const l=efBuf(n);if(!l)return null;if(!l.length){if(HEMAT&&!l.tunggu){l.tunggu=1;setTimeout(()=>bunyi(n,{v,r,acak,t}),90)}return null}
 const L=efLast[n]||(efLast[n]={i:-1,t:-1}),now=AC.currentTime;if(now+t-L.t<0.045)return null;L.t=now+t;
 let i=(Math.random()*l.length)|0;if(l.length>1&&i===L.i)i=(i+1)%l.length;L.i=i;
 const s=AC.createBufferSource(),g=AC.createGain();s.buffer=l[i];s.playbackRate.value=r*(1+(Math.random()*2-1)*acak);g.gain.value=v;s.connect(g);g.connect(G_.ef);s.start(now+t);return{s,g}}
// lagu pendek (menang, naik level): musik mengecil dulu, dua lagu tidak saling tindih
let jgl=null,jglT=-9,redamS=0;
function jingle(n,dur){if(!AC)return;const dt=AC.currentTime-jglT,tunda=dt<1.2?2.2-dt:0;if(jgl&&!tunda){ke(jgl.g.gain,0,0.3)}else if(jgl&&tunda)jgl.g.gain.setTargetAtTime(0,AC.currentTime+tunda,0.1);
 const q=bunyi(n,{acak:0,t:tunda});if(!q)return;jgl=q;jglT=AC.currentTime+tunda;redamS=Math.max(redamS,tunda+dur)}
const SFX={coin:()=>bunyi('koin',{v:0.55}),hit:()=>bunyi('pukul',{acak:0.08}),crit:()=>bunyi('kritis'),hurt:()=>bunyi('sakit',{v:0.9,acak:0.08}),block:()=>bunyi('tangkis',{v:0.8}),
 magic:()=>bunyi('sihir',{v:0.7}),win:()=>jingle('misi',2.6),lvl:()=>jingle('level',3),menang:()=>jingle('menang',4.5),kalah:()=>jingle('kalah',4),
 buy:()=>bunyi('beli',{v:0.8}),chest:()=>bunyi('peti',{v:0.9}),click:()=>bunyi('klik',{v:0.5}),fail:()=>bunyi('gagal',{v:0.7}),benar:()=>bunyi('benar',{v:0.8}),
 petir:()=>bunyi('petir'),lenyap:()=>bunyi('lenyap'),tempa:()=>bunyi('tempa',{v:0.8}),pakai:()=>bunyi('pakai',{v:0.7}),makan:()=>bunyi('makan',{v:0.8}),
 pet:id=>id==='naga'?bunyi('raung',{v:0.7,acak:0.05}):bunyi({mochi:'meong',bobo:'guk',poni:'ringkik',dino:'dino'}[id]||'meong',{v:0.8,acak:0.06})};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#dlg button,#start button,#start summary');if(b)SFX.click()},true);

/* ---------- musik ---------- */
const MB=new Map();// hasil decode, dibatasi supaya hemat memori HP
const posisi={};let mus=null,mauM='',tahanM=0,siangM=true;
function musBuf(n){if(MB.has(n)){const b=MB.get(n);MB.delete(n);MB.set(n,b);return b}
 const p=ambil('musik-'+n+'.mp3').then(r=>r.arrayBuffer()).then(decode);MB.set(n,p);p.catch(()=>MB.delete(n));
 for(const k of MB.keys()){if(MB.size<=(HEMAT?1:2))break;if(k!==n)MB.delete(k)}return p}
function musStop(s){if(!mus)return;const m=mus;mus=null;posisi[m.n]={p:AC.currentTime-m.t0+m.off,w:AC.currentTime};ke(m.g.gain,0,s);m.s.stop(AC.currentTime+s*2+0.1)}
function putar(n,s=1.6){if(n===mauM)return;mauM=n;musStop(s);if(!n)return;
 musBuf(n).then(b=>{if(mauM!==n||mus)return;const M=MUSIK[n],q=AC.createBufferSource(),g=AC.createGain();q.buffer=b;q.loop=true;q.loopStart=M.a;q.loopEnd=M.b;
  // musik dunia lanjut dari posisi terakhir; musik tempur dan peluncuran selalu dari awal
  const L=posisi[n];let off=0;if(L&&n!=='tempur'&&n!=='boss'&&n!=='luncur'&&AC.currentTime-L.w<180){off=L.p;if(off>=M.b)off=M.a+(off-M.a)%(M.b-M.a)}
  g.gain.value=0;q.connect(g);g.connect(G_.duck);q.start(0,off);ke(g.gain,M.v||1,off?s:Math.min(s,0.5));mus={n,s:q,g,off,t0:AC.currentTime}})
 .catch(e=>{console.warn('musik',n,e);if(mauM===n)setTimeout(()=>{if(mauM===n)mauM=''},15000)})}
const diKota=p=>p.x>KX0-2&&p.x<KX1+2&&p.z>KZ0-2&&p.z<KZ1;
const diKolam=()=>!!zone&&/^(Kolam (8|Dewasa|Tengah|Bayi)|Saung (Kolam|Bayi))/.test(zone[0]);
function pilihMusik(p){if(!started)return'menu';if(B&&!B.m.d.train)return B.over?'':B.m.d.boss?'boss':'tempur';if(ksDengar()>.2)return'';
 siangM=siangM?dayF>0.38:dayF>0.55;
 if(LAIRS.some(l=>Math.hypot(l.x-p.x,l.z-p.z)<17)||HUNT.some(h=>Math.hypot(h.x-p.x,h.z-p.z)<13))return'berburu';
 if(diArn(p)||rmDi(p))return'';// Arunala memainkan gamelannya sendiri (arnMusik)
 if(diBln(p))return diKubah(p)?'kota':'malam';if(p.z<-1000){const P=pulauDekat(p.x,p.z).i;return P===4?'kota':P===3||P===5||!siangM?'malam':'siang'}if(diKota(p)||diDesa(p))return'kota';if(!siangM)return'malam';return diKolam()?'kolam':'siang'}

/* ---------- suasana (loop pelan mengikuti tempat) ---------- */
const SUA={};
function suasana(n,v,r=1){let o=SUA[n];if(!o){if(v<0.01)return;const l=efBuf(n);if(!l||!l.length)return;const s=AC.createBufferSource(),g=AC.createGain(),q=EF[n];s.buffer=l[0];s.loop=true;s.loopStart=q.a;s.loopEnd=q.b;g.gain.value=0;s.connect(g);g.connect(G_.sua);s.start(0,q.a);o=SUA[n]={s,g,v:0,z:0}}
 if(Math.abs(o.v-v)>0.01||(v===0&&o.v)){o.v=v;ke(o.g.gain,v,0.8)}if(r!==o.r){o.r=r;ke(o.s.playbackRate,r,0.3)}
 if(v)o.z=0;else if(++o.z>40){o.s.stop();delete SUA[n]}}

/* ---------- detak: dipanggil tiap bingkai dari rpgTickF ---------- */
const lsS=new THREE.Vector3();let jrkS=0,wasS=false,wasG=true,renT=0,sT=0;
function suaraTick(dt,p,moving,fast){if(!AC||AC.state!=='running')return;
 // langkah, lompat, renang
 const jalan=playing&&!DRIVE&&!FLY&&!ACT&&!B,d=Math.hypot(p.x-lsS.x,p.z-lsS.z);lsS.copy(p);
 if(jalan&&swim&&!wasS)bunyi('cebur',{v:0.8});wasS=swim;
 if(jalan&&!swim&&wasG&&!onG&&vy>3)bunyi('lompat',{v:0.5});wasG=onG;
 if(jalan&&moving&&d<3){if(swim){if((renT-=dt)<=0){renT=fast?0.6:0.95;bunyi('renang',{v:0.55,acak:0.08})}}
  else if(onG){jrkS+=d;if(jrkS>(RIDE.on?2.3:fast?3.9:2.5)){jrkS=0;const[a,b]=P2(p.x,p.z);if(RIDE.on)bunyi('tapak',{v:0.5,r:petP().id==='naga'?0.5:petP().id==='dino'?0.62:1,acak:0.1});else bunyi(p.y>0.05||diBln(p)||diAx(p)&&AXB.keras(p.x,p.z)||diKota(p)&&p.z>-92||inStreet(a,b)&&p.z>-150?'langkah-batu':'langkah-rumput',{v:fast?0.42:0.3,acak:0.1})}}}
 else jrkS=1.6;
 if((sT+=dt)<0.2)return;const e=sT;sT=0;
 // musik: tempur langsung, pindah tempat menunggu 1,5 detik supaya tidak bolak-balik
 const w=RS.vm?pilihMusik(p):'';if(w===mauM)tahanM=0;else{tahanM+=e;if(!RS.vm||B||!mus||tahanM>1.5){tahanM=0;putar(w,B?0.5:1.8)}}
 redamS=Math.max(0,redamS-e);const mic=MP.mic&&MP.mic.getAudioTracks().some(t=>t.enabled),v=(redamS>0?0.25:1)*(mic||MP.aud.size?0.45:1)*(started&&(!playing||dlgOpen)?0.7:1);
 if(v!==G_.v){G_.v=v;ke(G_.duck.gain,v,v<1?0.3:1.2)}
 // suasana
 const luar=started&&!B?1:0,k=diKolam()?1:0,dh=Math.hypot(HELI.g.position.x-pl.position.x,HELI.g.position.z-pl.position.z),h=HELI.rot*(FLY?1:Math.max(0,1-dh/45));
 suasana('s-siang',luar*(siangM?(k?0.25:0.6):0)*(FLY||DRIVE?0.3:1));suasana('s-malam',luar*(siangM?0:0.6)*(FLY||DRIVE?0.3:1));suasana('s-kolam',luar*k*(siangM?0.7:0.25));
 suasana('s-heli',h>0.03?h*0.8:0,0.55+HELI.rot*0.4+Math.abs(HELI.v)/26*0.1);suasana('s-mesin',DRIVE?0.55:0,(DRIVE&&MBL.nada||0.85)+(DRIVE?Math.min(1,Math.abs(MBL.v)/MBL.vb)*0.9:0));
 suasana('s-mandi',ACT&&ACT.s.kind!=='tidur'?0.8:0)}

/* ---------- pengaturan ---------- */
// SATU PENGATURAN: true = suara naga dan alam Arga memakai rekaman ElevenLabs (game/audio/arga.json, wajib menyebut ElevenLabs di Pengaturan);
//   false = semua bunyi Arga dibuat kode di HP, rekaman tidak dimuat dan sebutan ElevenLabs hilang. Berkas rekaman boleh tetap ada atau dihapus.
const SUARA_REKAM=true;
const barisSuara=()=>[['vm','🎵','Musik latar','Berganti mengikuti tempat, waktu, dan pertarungan'],['ve','🔊','Efek & suasana','Serangan, koin, langkah, air, kendaraan, roket'+(SUARA_REKAM?'. Suara dibuat dengan ElevenLabs (elevenlabs.io)':'')]].map(([k,ic,n,d])=>`<div class="it"><span class="ic">${RS[k]?ic:'🔇'}</span><span class="tx"><b>${n}: <span data-vt="${k}">${RS[k]?RS[k]+'%':'mati'}</span></b><small>${d}</small><input class="vol" type="range" min="0" max="100" step="5" value="${RS[k]}" data-vol="${k}" aria-label="Volume ${n}"></span></div>`).join('');
{const st=document.createElement('style');st.textContent='.vol{display:block;width:100%;height:36px;margin:2px 0 0;accent-color:#d9a521;touch-action:pan-y;cursor:pointer}#sndrow{display:flex;gap:6px;align-items:center;flex-wrap:wrap;color:#5b6f8c;font-weight:900;font-size:13px}#sndrow button{font:800 13px Nunito,sans-serif;padding:6px 12px;border-radius:20px;border:2px solid #d5deea;background:transparent;color:#10335f;cursor:pointer;min-height:36px}#sndrow button.on{background:#10335f;color:#fff;border-color:#10335f}';document.head.appendChild(st)}
function tombolSuara(){$('sndrow').querySelectorAll('button').forEach(b=>{const on=RS[b.dataset.s]>0;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=(b.dataset.s==='vm'?'🎵 Musik ':'🔊 Suara efek ')+(on?'nyala':'mati')})}
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.vol;if(!k)return;RS[k]=+e.target.value;volume();rsave();tombolSuara();const t=document.querySelector(`[data-vt="${k}"]`);if(t)t.textContent=RS[k]?RS[k]+'%':'mati'});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.vol==='ve')SFX.coin()});
$('sndrow').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.s;RS[k]=RS[k]?0:k==='vm'?60:80;volume();rsave(true);tombolSuara()});
tombolSuara();setTimeout(muatEfek,1500);
