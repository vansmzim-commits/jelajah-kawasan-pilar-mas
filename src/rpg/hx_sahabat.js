/* =====================================================================
   BERTEMAN v2.7 — daftar teman, minta bantuan, dan datang ke tempat teman
   Jaringan: hanya lewat presence "b", karena presence selalu berisi keadaan
   terakhir sehingga pesan yang hilang tidak merusak pertemanan:
     i kode teman (tetap, ikut akun) · l level · n 1 = tidak menerima permintaan
     t sikap terhadap pemain yang sedang online, 11 huruf per orang: kode + angka
       (1 ingin berteman, 2 sudah teman, 0 tidak / sudah dihapus)
     h panggilan minta bantuan: 4 huruf acak + kunci monster (boleh kosong)
   Dua orang berteman kalau keduanya saling mencatat. Kalau satu menghapus saat
   yang lain offline, catatan di sisi lain ikut dibersihkan begitu keduanya online.
   Disimpan di RS.tm: id kode sendiri, l teman [{i,n,l,t}], x kode yang dihapus.
   ===================================================================== */
const TMAX=30,TKARTU=20,TPANGGIL=60,TKODE=/^[a-z0-9]{10}$/;
{const o=RS.tm&&typeof RS.tm==='object'?RS.tm:{},ok=typeof o.id==='string'&&TKODE.test(o.id);
 RS.tm={id:ok?o.id:Array.from(crypto.getRandomValues(new Uint8Array(10)),b=>(b%36).toString(36)).join(''),
  l:(Array.isArray(o.l)?o.l:[]).filter(f=>f&&TKODE.test(f.i)).slice(0,TMAX),x:(Array.isArray(o.x)?o.x:[]).filter(i=>TKODE.test(i)).slice(-40)};if(!ok)rsave(true)}
const TM={on:new Map(),ingin:new Map(),minta:new Map(),tidak:new Map(),diam:new Map(),lihat:new Set(),sapa:new Set(),kartu:null,h:null,t:0,kirim:'',back:null,tolong:null,hapus:null,sig:''};
const tmTeman=i=>RS.tm.l.find(f=>f.i===i),TMN={i:'',l:0,n:0,t:new Map(),h:''};// TMN = pemain versi lama
function tmBaca(a){const r=a&&a.tgt&&a.tgt.b;if(!r||typeof r!=='object')return TMN;if(a.tr===r)return a.tv;a.tr=r;
 if(typeof r.i!=='string'||!TKODE.test(r.i))return a.tv=TMN;const t=new Map();
 if(typeof r.t==='string'&&/^([a-z0-9]{10}[012]){1,40}$/.test(r.t))for(let k=0;k<r.t.length;k+=11)t.set(r.t.substr(k,10),r.t[k+10]);
 return a.tv={i:r.i,l:Math.max(1,Math.min(MAXLV,Math.floor(+r.l)||1)),n:r.n===1?1:0,t,h:typeof r.h==='string'&&/^[a-z0-9]{4}(4[a-z0-9]{1,14})?$/.test(r.h)?r.h:''}}
window.__teman=()=>{const r={i:RS.tm.id,l:RS.lv};if(RS.tmOff)r.n=1;if(TM.kirim)r.t=TM.kirim;if(TM.h)r.h=TM.h.k;return r};
ACH.push(['teman1','Sahabat Baru','👫','Punya 1 teman di game',()=>RS.tm.l.length>=1],
 ['tolong1','Siap Menolong','💚','Datang membantu teman sampai menang',()=>(RS.st.tolong||0)>=1],
 ['tolong20','Pahlawan Sahabat','🦸','Datang membantu teman sampai menang 20 kali',()=>(RS.st.tolong||0)>=20]);

/* ---------- berteman ---------- */
function tmMinta(i){const a=TM.on.get(i);if(!a)return toast('Pemain sudah keluar','Coba lagi saat dia online');if(tmTeman(i))return;
 if(TM.minta.has(i))return tmTerima(i);
 if(tmBaca(a).n){SFX.fail();return toast(a.nick+' tidak menerima permintaan teman','Coba ajak pemain lain')}
 if(RS.tm.l.length>=TMAX){SFX.fail();return toast('Daftar temanmu penuh','Paling banyak '+TMAX+' teman')}
 if(TM.ingin.size>=5&&!TM.ingin.has(i)){SFX.fail();return toast('Tunggu jawaban dulu ya','Masih ada 5 permintaan yang belum dijawab')}
 RS.tm.x=RS.tm.x.filter(q=>q!==i);TM.tidak.delete(i);TM.ingin.set(i,{n:a.nick,w:jamD()});SFX.click();toast('Permintaan teman terkirim 👫','Menunggu jawaban '+a.nick);tmTick(true)}
function tmJadi(i){const a=TM.on.get(i);TM.ingin.delete(i);TM.minta.delete(i);TM.tidak.delete(i);if(!a||tmTeman(i))return;
 if(RS.tm.l.length>=TMAX)return toast('Daftar temanmu penuh','Paling banyak '+TMAX+' teman');
 RS.tm.x=RS.tm.x.filter(q=>q!==i);RS.tm.l.push({i,n:a.nick,l:tmBaca(a).l,t:Date.now()});TM.sapa.add(i);SFX.win();toast('Kamu dan '+a.nick+' berteman! 👫','Sekarang kalian bisa saling datang membantu');rsave(true);achCheck()}
function tmTerima(i){tmJadi(i);tmTick(true)}
function tmTolak(i){TM.minta.delete(i);TM.diam.set(i,jamD()+60);TM.tidak.set(i,jamD()+6);tmTick(true)}
function tmHapus(i){RS.tm.l=RS.tm.l.filter(f=>f.i!==i);RS.tm.x=RS.tm.x.filter(q=>q!==i).concat(i).slice(-40);TM.tidak.set(i,jamD()+6);rsave(true);tmTick(true)}

/* ---------- di mana teman berada ---------- */
const tmLawan=a=>{const f=a.tgt&&a.tgt.f;return f&&typeof f==='object'&&!f.o&&typeof f.b==='string'?MONS.find(m=>!m.d.train&&kunci(m)===f.b)||null:null};
const tmPos=a=>{const p=a.tgt&&a.tgt.p,x=p?+p[0]:NaN,z=p?+p[2]:NaN;return isFinite(x)&&isFinite(z)?[x,z]:null};
function tmDi(a){const q=tmPos(a);if(!q)return'Kawasan Pilar Mas';const[u,v]=P2(q[0],q[1]);for(const z of ZONES)if(Math.hypot(u-z[2],v-z[3])<z[4]&&(!z[5]||(u>785&&u<1050&&v>330&&v<645)))return z[0];return'Kawasan Pilar Mas'}
function tmKabar(a){const m=tmLawan(a),s=a.tgt||{};return m?`⚔️ Melawan ${m.name} (Lv ${m.d.lv})`:duBaca(a).s===2?'🤺 Sedang berduel':(s.d===1?'🚗 Berkendara di ':s.d===2?'🚁 Terbang di atas ':s.s===1?'🏊 Berenang di ':'📍 ')+tmDi(a)}
const tmLalu=t=>{const m=Math.floor((Date.now()-t)/6e4);return!(m>=2)?'baru saja':m<60?m+' menit lalu':m<1440?Math.floor(m/60)+' jam lalu':Math.floor(m/1440)+' hari lalu'};

/* ---------- minta bantuan ---------- */
const tmOnline=()=>RS.tm.l.filter(f=>TM.on.has(f.i));
function tmPanggil(m,diam){if(!tmOnline().length)return;TM.h={k:Math.random().toString(36).slice(2,6).padEnd(4,'0')+(m?kunci(m):''),till:jamD()+TPANGGIL,b:B};if(!diam){SFX.magic();if(B)blog('📣 Teman-temanmu dipanggil. Terus bertahan!');else toast('Teman dipanggil 📣','Mereka bisa langsung datang ke tempatmu')}duKirim();tmTombol()}

/* ---------- datang ke tempat teman ---------- */
function tmTempat(x,z){for(let r=2.4;r<=20;r+=1.6)for(let k=0;k<14;k++){const a=k*0.449+r,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;if(!hit(u,v)&&!inPool(u,v))return[u,v]}return null}
const tmBisa=()=>started&&!B&&!DRIVE&&!FLY&&!ACT&&!(DU.out&&DU.out.s<3);
function tmPindah(x,z,arah){const p=pl.position;SFX.magic();burst(p.x,p.y+1.2,p.z,26,0x86efac,5);p.set(x,0,z);vy=0;pl.rotation.y=arah;yaw=arah+Math.PI;
 if(PET_ON&&!RIDE.on){const o=petObj();if(o)o.g.position.set(x+1.5,0,z+1)}burst(x,1.2,z,26,0x86efac,5);SFX2.boom();duKirim()}
function tmDatang(i){const a=TM.on.get(i),f=tmTeman(i);if(!f)return;if(!a||!tmPos(a)){SFX.fail();return toast(f.n+' sedang offline','Kamu bisa datang saat dia online')}
 if(!tmBisa()){SFX.fail();return toast('Belum bisa datang','Turun dari kendaraan atau selesaikan kegiatanmu dulu')}
 const[x,z]=tmPos(a),t=tmTempat(x,z);if(!t){SFX.fail();return toast('Belum bisa datang','Tempat '+a.nick+' terlalu sempit. Coba lagi sebentar')}
 const p=pl.position;TM.back={x:p.x,z:p.z,r:pl.rotation.y,n:tmDi({tgt:{p:[p.x,0,p.z]}})};
 if(PANEL)closePanel();closeDlg();tmPindah(t[0],t[1],Math.atan2(x-t[0],z-t[1]));
 const m=tmLawan(a);if(!m)return toast('Kamu sampai di tempat '+a.nick+' 👫',tmDi(a));
 // monster itu mungkin baru dikalahkan di layar ini, atau sedang berjalan di tempat lain: samakan dengan layar teman
 if(m.dead){m.dead=false;m.g.visible=true;m.g.position.set(m.hx,0,m.hz)}
 if(!m.d.boss&&!m.static){const r=+a.tgt.r||0,u=x+Math.sin(r)*2.9,v=z+Math.cos(r)*2.9;if(!hit(u,v))m.g.position.set(u,0,v)}
 battle(m,true);if(B&&B.m===m){TM.tolong=B;blog(`💚 Kamu datang membantu <b>${esc(a.nick)}</b>!`)}}
function tmPulang(){const b=TM.back;if(!b)return;if(!tmBisa()){SFX.fail();return toast('Belum bisa kembali','Turun dari kendaraan atau selesaikan kegiatanmu dulu')}
 TM.back=null;if(PANEL)closePanel();tmPindah(b.x,b.z,b.r);toast('Kembali ke tempat semula',b.n)}
// dipanggil fWin saat pertarungan bersama dimenangkan
function tmMenang(ex){if(!TM.tolong||TM.tolong!==B)return;TM.tolong=null;RS.st.tolong=(RS.st.tolong||0)+1;ex.push('💚 Menolong teman')}

/* ---------- tombol ---------- */
{const b=document.createElement('button');b.id='temanBtn';b.className='card';b.type='button';b.innerHTML='<span class="dot"></span>';document.body.appendChild(b);b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();openPanel('teman')});
 const h=document.createElement('button');h.id='bTmn';h.type='button';h.hidden=true;BUI.appendChild(h);h.addEventListener('click',e=>{e.stopPropagation();if(B&&!B.D&&!B.over&&!TM.h)tmPanggil(B.m)});
 const st=document.createElement('style');st.textContent=`#temanBtn{position:fixed;color:#fff;cursor:pointer;background:linear-gradient(135deg,#15803d,#22a55a);border-color:#bbf7d0}
#temanBtn .dot{display:none;position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;box-sizing:border-box;padding:0 4px;border-radius:9px;background:#0f5132;border:2px solid #fff;font:900 10px/14px Nunito,sans-serif;text-align:center}#temanBtn .dot.on{display:block}#temanBtn .dot.baru{background:#ef4444}
body.tl #temanBtn{display:none!important}
#bTmn{position:absolute;left:max(12px,env(safe-area-inset-left));top:calc(max(10px,env(safe-area-inset-top)) + 48px);pointer-events:auto;font:900 12px Nunito,sans-serif;padding:8px 14px;border-radius:20px;border:2px solid #bbf7d0;background:#15803d;color:#fff;min-height:40px;cursor:pointer}#bTmn[hidden]{display:none}#bTmn:disabled{opacity:.75;cursor:default}
#rpg .tmb{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;flex:none}`;document.head.appendChild(st)}
function tmTombol(){const n=tmOnline().length,q=TM.minta.size,d=$('temanBtn').querySelector('.dot');if(d){d.textContent=q||n||'';d.classList.toggle('on',q+n>0);d.classList.toggle('baru',q>0)}
 const h=$('bTmn'),ada=!!B&&!B.D&&!B.m.d.train&&!B.over&&n>0;h.hidden=!ada;if(ada){h.disabled=!!TM.h;h.textContent=TM.h?'📣 Teman dipanggil':'🆘 Panggil teman'}}

/* ---------- kartu di atas layar (bergantian dengan ajakan duel) ---------- */
function tmKartu(){const now=jamD(),k=TM.kartu;
 if(k&&(DU.ask||(DU.out&&DU.out.s===1))){TM.kartu=null;return}// ajakan duel memakai kartu yang sama; tampil lagi sesudahnya
 if(k){const a=TM.on.get(k.i),hidup=k.h?!!a&&tmBaca(a).h===k.h:TM.minta.has(k.i);if(B||!hidup||now>k.till){TM.kartu=null;kartuTutup();if(now>k.till)TM.lihat.add(k.id)}else kartuSisa(k.till-now);return}
 if(DU.ask||(DU.out&&DU.out.s<3)||!duBebas())return;
 const buka=(i,h,judul,isi,ya,f,tidak)=>{const id=i+h;TM.kartu={i,h,id,till:now+TKARTU};const tutup=g=>()=>{TM.lihat.add(id);TM.kartu=null;kartuTutup();g&&g()};SFX.win();kartuD(judul,isi,[['Nanti',tutup(tidak)],[ya,tutup(f),1]])};
 for(const f of RS.tm.l){const a=TM.on.get(f.i),v=tmBaca(a);if(!v.h||TM.lihat.has(f.i+v.h))continue;const m=tmLawan(a)||MONS.find(q=>!q.d.train&&kunci(q)===v.h.slice(4));
  return buka(f.i,v.h,'🆘 '+esc(a.nick)+' butuh bantuan!',(m?`Melawan ${esc(m.name)} (Lv ${m.d.lv}) · `:'')+'📍 '+esc(tmDi(a)),'💚 Datang bantu',()=>tmDatang(f.i))}
 for(const[i,q]of TM.minta){if(TM.lihat.has(i))continue;return buka(i,'','👫 '+esc(q.n)+' ingin berteman',`Level ${q.l}. Teman bisa melihat tempatmu dan datang membantu.`,'Terima',()=>tmTerima(i))}}

/* ---------- detak ---------- */
function tmTick(paksa){const w=jamD();if(!paksa&&w-TM.t<0.25)return;TM.t=w;let simpan=false;
 TM.on.clear();if(MP.av)for(const a of MP.av.values()){const i=tmBaca(a).i;a.tm=false;if(i&&i!==RS.tm.id&&!TM.on.has(i)&&TM.on.size<40)TM.on.set(i,a)}
 for(const[i,a]of TM.on){const v=tmBaca(a),s=v.t.get(RS.tm.id);let f=tmTeman(i);
  if(f&&s==='0'){RS.tm.l=RS.tm.l.filter(q=>q!==f);simpan=true;continue}
  if(!f&&TM.ingin.has(i)){if(s==='1'||s==='2'){tmJadi(i);f=tmTeman(i)}else if(s==='0'&&w-TM.ingin.get(i).w>3){TM.ingin.delete(i);toast(a.nick+' belum mau berteman','Tidak apa-apa, ajak lagi lain waktu 😊')}}
  if(f){a.tm=true;if(f.n!==a.nick||f.l!==v.l||Date.now()-f.t>3e5){f.n=a.nick;f.l=v.l;f.t=Date.now();simpan=true}
   if(!TM.sapa.has(i)&&started){TM.sapa.add(i);rtoast('👫 '+a.nick+' sedang online','Buka Teman untuk datang ke tempatnya')}continue}
  // ia menganggapku teman atau ingin berteman, tetapi belum ada di daftarku
  if((s==='1'||s==='2')&&!TM.ingin.has(i)){if((s==='2'&&RS.tm.x.includes(i))||RS.tmOff||(TM.diam.get(i)||0)>w){TM.tidak.set(i,w+6);TM.minta.delete(i)}else if(!TM.minta.has(i)){TM.tidak.delete(i);TM.minta.set(i,{n:a.nick,l:v.l})}else TM.minta.get(i).n=a.nick}
  else if(TM.minta.delete(i))TM.lihat.delete(i)}
 for(const i of TM.minta.keys())if(!TM.on.has(i)){TM.minta.delete(i);TM.lihat.delete(i)}
 for(const[i,q]of TM.ingin)if(TM.on.has(i)?w-q.w>600:w-q.w>15)TM.ingin.delete(i);
 for(const[i,s]of TM.tidak)if(s<w)TM.tidak.delete(i);
 let t='';for(const i of TM.on.keys()){const c=tmTeman(i)?2:TM.ingin.has(i)?1:TM.tidak.has(i)?0:-1;if(c>=0)t+=i+c}
 if(TM.h&&(w>TM.h.till||(TM.h.b&&(TM.h.b!==B||B.over)))){TM.h=null;duKirim()}
 if(t!==TM.kirim){TM.kirim=t;duKirim()}
 if(simpan)rsave();tmTombol();tmKartu();
 if(PANEL&&(PANEL.view||PANEL.tab)==='teman'&&tmSig()!==TM.sig)renderPanel()}

/* ---------- tab Teman di Tas ---------- */
const tmSig=()=>[...TM.on].map(([i,a])=>[i,a.nick,tmBaca(a).l,tmBaca(a).n,tmTeman(i)?tmKabar(a):'',TM.minta.has(i),TM.ingin.has(i)].join()).join('|')+RS.tm.l.length+(TM.h?1:0)+(MP.ch?1:0)+(MP.av?MP.av.size:0);
function pTeman(){TM.sig=tmSig();const L=RS.tm.l.slice().sort((a,b)=>TM.on.has(b.i)-TM.on.has(a.i)||b.t-a.t),on=tmOnline().length,lain=[...TM.on].filter(([i])=>!tmTeman(i)&&!TM.minta.has(i)),lama=(MP.av?MP.av.size:0)-TM.on.size;
 const baris=(ic,n,s,btn,kl='')=>`<div class="it ${kl}"><span class="ic">${ic}</span><span class="tx"><b>${n}</b><small>${s}</small></span><span class="tmb">${btn}</span></div>`,tb=(a,v,t,g,x='')=>`<button class="rbtn ${g}" data-a="${a}" data-v="${v}" ${x}>${t}</button>`;
 let h='';if(TM.minta.size)h+='<h3>👋 Ingin berteman denganmu</h3>'+[...TM.minta].map(([i,q])=>baris('🧒',esc(q.n)+' · Lv '+q.l,'Terima kalau kamu mengenalnya',tb('tmtolak',i,'Tolak','g')+tb('tmya',i,'Terima','')) ).join('');
 h+=`<h3>👫 Temanmu (${on} online dari ${L.length})</h3>`;
 if(on)h+=baris('🆘',TM.h?'Teman-temanmu sudah dipanggil':'Butuh bantuan?',TM.h?'Tunggu sebentar, mereka bisa langsung datang':'Semua teman yang online mendapat panggilan dan bisa langsung datang',tb('tmpanggil','',TM.h?'Dipanggil ✓':'Panggil','',TM.h?'disabled':''));
 if(TM.back)h+=baris('↩️','Kembali ke tempat semula','📍 '+esc(TM.back.n),tb('tmpulang','','Kembali','g'));
 h+=L.length?L.map(f=>{const a=TM.on.get(f.i),m=a&&tmLawan(a),y=TM.hapus===f.i;return baris(a?'🟢':'⚪',esc(f.n)+' · Lv '+(+f.l||1),a?esc(tmKabar(a)):'Terakhir online '+tmLalu(f.t),tb('tmhapus',f.i,y?'Yakin hapus?':'Hapus',y?'yk':'g')+(a?tb('tmdatang',f.i,m?'💚 Bantu':'Datang',''):''),a?'on':'')}).join(''):'<p class="s">Belum punya teman. Ajak pemain yang sedang online di bawah ini, atau dekati pemain lain lalu tekan <b>AJAK</b>.</p>';
 h+='<h3>🌍 Pemain lain yang online</h3>'+(lain.length?lain.map(([i,a])=>{const v=tmBaca(a),q=TM.ingin.has(i);return baris('🧒',esc(a.nick)+' · Lv '+v.l,q?'Menunggu jawabannya':v.n?'Tidak menerima permintaan teman':'Bisa diajak berteman',tb('tmajak',i,q?'Terkirim ✓':'+ Teman','',q||v.n?'disabled':''))}).join(''):`<p class="s">${!MP.ch?'Belum tersambung ke multiplayer.':on?'Semua pemain yang online sudah jadi temanmu.':'Belum ada pemain lain yang online. Bagikan link game ke temanmu.'}</p>`);
 if(lama>0)h+=`<p class="s">${lama} pemain lain belum bisa diajak berteman karena memakai game versi lama atau akun yang sama.</p>`;
 return h+`<h3>Pengaturan</h3>`+baris(RS.tmOff?'🔕':'🔔','Terima permintaan teman: '+(RS.tmOff?'mati':'nyala'),'Kalau mati, pemain lain tidak bisa mengajakmu berteman.',tb('tmset','',RS.tmOff?'Nyalakan':'Matikan','g'))+
 `<p class="s">Hanya teman yang bisa langsung datang ke tempatmu. Daftar teman ikut tersimpan di akunmu.</p>`}
function tmAct(a,v){if(a!=='tmhapus')TM.hapus=null;
 if(a==='tmdatang')return tmDatang(v);if(a==='tmpulang')return tmPulang();
 if(a==='tmhapus'){if(TM.hapus!==v){TM.hapus=v;TM.hapusT=performance.now();SFX.click()}else{if(performance.now()-TM.hapusT<450)return;TM.hapus=null;SFX.click();tmHapus(v)}}
 else if(a==='tmajak')tmMinta(v);else if(a==='tmya')tmTerima(v);else if(a==='tmtolak')tmTolak(v);else if(a==='tmpanggil')tmPanggil(null);
 else if(a==='tmset'){RS.tmOff=!RS.tmOff;SFX.click();rsave(true);duKirim()}
 if(PANEL)renderPanel()}
