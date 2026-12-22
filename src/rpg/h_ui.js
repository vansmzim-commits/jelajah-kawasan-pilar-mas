/* ---------- kisah ksatria (rangkaian misi utama) ---------- */
const STORY=[
 {n:'Temui Kapten Raka di Balai Ksatria',d:'Kota Petualang ada di utara Kolam Dewasa. Masuk lewat gerbang batu besar, lalu ikuti cahaya emas.',done:()=>RS.met,rw:'Pedang Kayu + Rompi Kulit',give(){}},
 {n:'Bersihkan 3 monster sampah',d:'Monster sampah berkeliaran di Ladang Liar (utara kota). Dekati lalu tekan LAWAN.',done:()=>RS.st.mon>=3,rw:'40 koin',give(){addKoin(40,true)}},
 {n:'Beli perlengkapan pertamamu',d:'Kunjungi Pandai Besi Pak Gatot atau Zirah Kencana Bu Sekar di sisi barat alun-alun.',done:()=>RS.st.buy>=1,rw:'2 Ramuan Kecil',give(){RS.pot.kecil+=2}},
 {n:'Kumpulkan 20 bintang emas',d:'Bintang emas melayang di kawasan & Kota Petualang. Bintang muncul lagi setelah 1 menit.',done:()=>RS.st.star>=20,rw:'60 XP + Balon Bintang',give(){gainXP(60,true);if(!RS.cos.includes('balon'))RS.cos.push('balon')}},
 {n:'Selesaikan 2 misi divisi Pilar Mas',d:'Temui warga bertanda ! di kawasan (Sakil, Bulan, Adel, Nabil, Bang Asep).',done:()=>MIS.filter(m=>ST[m.id].s===2).length>=2,rw:'80 koin',give(){addKoin(80,true)}},
 {n:'Capai Level 6',d:'Kalahkan monster, kumpulkan bintang, dan selesaikan misi harian.',done:()=>RS.lv>=6,rw:'Ramuan Besar',give(){RS.pot.besar++}},
 {n:'Kalahkan Raja Gumpal di Arena',d:'Bos sampah menunggu di tengah Arena Ksatria (timur laut kota). Siapkan ramuan!',done:()=>RS.st.boss>=1,rw:'Jubah Pahlawan + 150 koin',give(){addKoin(150,true)}},
 {n:'Temukan semua 8 peti harta',d:'Baca petunjuknya di tab Peta Harta.',done:()=>RS.chests.length>=CHESTS.length,rw:'Mahkota Bintang',give(){}},
 {n:'Jadilah legenda: capai Level 15',d:'Terus berlatih dan tempa senjatamu, ksatria!',done:()=>RS.lv>=15,rw:'500 koin',give(){addKoin(500,true)}}];
let stBusy=false;
function storyCheck(){if(stBusy)return;stBusy=true;try{while(RS.story<STORY.length&&STORY[RS.story].done()){const s=STORY[RS.story];RS.story++;s.give();if(RS.story>1)rtoast('📜 Kisah selesai!',s.n+' · Hadiah: '+s.rw);SFX.win()}}finally{stBusy=false}rsave();hudR()}

/* ---------- misi harian ---------- */
const DQ={star:['⭐','Kumpulkan 15 bintang',15],mon:['👾','Bersihkan 3 monster sampah',3],jajan:['🍦','Jajan 2 kali',2],zone:['🧭','Kunjungi 6 tempat berbeda',6],swim:['🏊','Berenang 40 detik',40],run:['👟','Lari 300 meter',300],
 talk:['💬','Ngobrol dengan 4 warga',4],pet:['🐱','Elus Mochi 2 kali',2],quiz:['💡','Jawab benar 2 Jurus Pintar',2],ride:['🚙','Naik mobil TIV atau helikopter',1],jurus:['🌀','Pakai jurus job 5 kali',5]};
let giftPending=false;
function dailyInit(){const d=today();if(RS.daily.d===d)return;const ids=Object.keys(DQ).filter(k=>(k!=='pet'||PET_ON)&&(k!=='jurus'||RS.job));let h=0;for(const c of d)h=(h*31+c.charCodeAt(0))%9973;const pick=[];while(pick.length<3){h=(h*7+13)%9973;const id=ids[h%ids.length];if(!pick.includes(id))pick.push(id)}
 RS.daily={d,q:pick.map(id=>({id,p:0,ok:false})),bonus:false,zs:[]};
 const y=new Date();y.setDate(y.getDate()-1);const yd=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();RS.streak.n=RS.streak.last===yd?RS.streak.n+1:1;RS.streak.last=d;giftPending=true;rsave(true)}
function daily(id,n=1){const q=RS.daily.q.find(x=>x.id===id&&!x.ok);if(!q)return;q.p=Math.min(DQ[id][2],q.p+n);if(q.p>=DQ[id][2]){q.ok=true;SFX.win();rtoast('📅 Misi harian selesai! '+DQ[id][0],DQ[id][1]+' · +40 XP, +15 koin');gainXP(40,true);addKoin(15,true);
  if(RS.daily.q.every(x=>x.ok)&&!RS.daily.bonus){RS.daily.bonus=true;RS.pot.besar++;addKoin(40,true);rtoast('🌟 Semua misi harian selesai!','Bonus 40 koin + ⚗️ Ramuan Besar. Sampai besok!');achCheck()}}rsave()}

/* ---------- warga Kota Petualang ---------- */
function dress(n,o){const g=n.g,L=g.userData.limbs;if(o.helm){const h=helmMesh(o.helm);h.position.set(0,2.03,0);h.scale.setScalar(0.31);g.add(h)}
 if(o.zirah){const a=armorMesh(o.zirah);a.position.set(0,1.37,0);a.scale.set(0.78,0.88,0.46);g.add(a)}
 if(o.w&&L){const w=weaponMesh(o.w);w.position.set(0,-0.66,0.05);w.rotation.x=1.25;w.scale.setScalar(1.35);L[2].add(w)}
 if(o.perisai&&L){const s=shieldMesh(o.perisai);s.position.set(0.14,-0.5,0.1);s.rotation.y=Math.PI/2.2;s.scale.setScalar(1.35);L[3].add(s)}
 if(o.wiz){const h=new THREE.Group();h.position.set(0,2.25,0);g.add(h);P_(h,cylG(0.55,0.55,0.05,20),LM2(0x6d28d9),0,0,0,1,1,1,true);P_(h,coneG(0.32,1.0,16),LM2(0x7c3aed),0,0.5,0,1,1,1,true);P_(h,STARG,GOLD,0.12,0.45,0.27,0.22,0.22,0.22);
  const st=weaponMesh('tongkat-bintang');st.position.set(0,-0.66,0.05);st.rotation.x=0.2;st.scale.setScalar(1.4);L&&L[2].add(st)}
 if(o.apron){P_(g,BOXG,LM2(0x5b3a1e),0,1.15,0.23,0.62,1.0,0.04,true);if(L){const hm=new THREE.Group();hm.position.set(0,-0.68,0.05);hm.rotation.x=1.2;L[2].add(hm);P_(hm,cylG(0.03,0.03,0.6,6),MWOODL,0,0.2,0);P_(hm,BOXG,IRON,0,0.5,0,0.3,0.16,0.16,true)}}
 if(o.scarf)P_(g,new THREE.TorusGeometry(0.135,0.045,8,22),LM2(o.scarf),0,1.795,0,1,1,1).rotation.x=Math.PI/2;
 g.traverse(q=>{if(q.isMesh)q.castShadow=true})}
const KN={};
function kNpc(key,name,role,look,dr,talk){const[x,z]=NPCAT[key];const n=npc({name,role,at:P2(x,z),look,talk});dress(n,dr);KN[key]=n;return n}
kNpc('raka','Kapten Raka','Ketua Balai Ksatria',{shirt:0x1e3a8a,pants:0x1f2937,hair:0x1c1410,sleeve:0x1e3a8a},{helm:'helm-besi',zirah:'zirah-besi',w:'pedang-besi',perisai:'perisai-besi'},()=>talkRaka());
kNpc('gatot','Pak Gatot','Pandai Besi · Senjata & Tempa',{shirt:0x9a3412,pants:0x3f3f46,hair:0x111111},{apron:true},()=>say('Pak Gatot · Pandai Besi','Tang-ting-tang! 🔨 Selamat datang, ksatria! Senjata yang bagus bikin monster sampah cepat bersih. Senjata yang sudah kamu punya juga bisa <b>ditempa</b> sampai +5 supaya makin kuat.',[{t:'⚔️ Lihat senjata',p:1,f:()=>openPanel('shop','gatot')},{t:'Tips bertarung',f:()=>say('Pak Gatot','Lihat <b>Lv</b> di atas kepala monster. Kalau levelnya jauh di atasmu, tempa senjata atau naik level dulu. <b>💡 Jurus Pintar</b> serangannya 2× lipat kalau jawabanmu benar!')},{t:'Dadah'}]));
kNpc('sekar','Bu Sekar','Zirah Kencana · Armor',{shirt:0xbe185d,pants:0x1f2937,hair:0x2b1d14,sleeve:0xbe185d},{scarf:0xe0a92a},()=>say('Bu Sekar · Zirah Kencana','Halo, ksatria cilik! ✨ Helm, zirah, perisai, dan sepatu bikin kamu lebih tahan. <b>Pertahanan</b> mengurangi energi yang hilang saat diserang, dan <b>perisai</b> bisa menangkis serangan!',[{t:'🛡️ Lihat armor',p:1,f:()=>openPanel('shop','sekar')},{t:'Dadah'}]));
kNpc('laras','Kak Laras','Penyihir Baik · Ramuan & Kostum',{shirt:0x6d28d9,pants:0x312e81,hair:0x1c1410,sleeve:0x7c3aed},{wiz:true},()=>say('Kak Laras · Menara Ajaib','Simsalabim! 🪄 Ramuanku mengisi energi saat bertarung, dan kostum ajaibku bikin penampilanmu makin keren.',[{t:'🧪 Lihat barang',p:1,f:()=>openPanel('shop','laras')},{t:'Dadah'}]));
kNpc('inah','Mbok Inah','Pemilik Wisma Bintang',{shirt:0x15803d,pants:0x78350f,hair:0x6b7280},{},()=>say('Mbok Inah · Wisma Bintang','Capek ya, Nak? Istirahat di sini <b>gratis</b>. Energimu akan penuh lagi. 🛏️✨',[{t:'😴 Istirahat',p:1,f:restInn},{t:'Nanti saja'}]));
kNpc('bima','Pelatih Bima','Pelatih Arena Ksatria',{shirt:0xb91c1c,pants:0x1f2937,hat:0x7f1d1d},{helm:'helm-emas',zirah:'zirah-emas',w:'pedang-kristal',perisai:'perisai-naga'},()=>talkBima());
function restInn(){RS.en=enMax();RS.st.rest++;SFX.magic();const p=pl.position;burst(p.x,p.y+1.2,p.z,20,0x86efac,3);floatTxt('Energi penuh!','#86efac');rsave(true);hudR();toast('Segar kembali! ⚡','Energi penuh '+enMax()+'/'+enMax())}
function talkBima(){const lk=RS.lv<6;say('Pelatih Bima · Arena Ksatria',`Di arena ini kamu bisa berlatih dengan <b>boneka latihan</b> tanpa takut kehabisan energi.${lk?'<br>👑 <b>Raja Gumpal</b> sedang tidur di tengah arena. Dia baru mau bertarung kalau kamu sudah <b>Level 6</b>. Levelmu sekarang '+RS.lv+'.':'<br>👑 <b>Raja Gumpal</b> sudah bangun! Bawa ramuan, pakai perisai, dan gunakan Jurus Pintar!'}`,
 [{t:'Cara bertarung',p:1,f:()=>say('Pelatih Bima','⚔️ <b>Serang</b>: pakai senjatamu.<br>💦 <b>Semprot Air</b>: lebih kuat, pakai 12 energi.<br>💡 <b>Jurus Pintar</b>: jawab soal, serangan 2×!<br>🧪 <b>Ramuan</b>: isi energi.<br>Kalau energimu habis kamu tidak kalah selamanya, cukup istirahat lalu coba lagi. 💪')},{t:'Siap!'}])}
function talkRaka(){if(!RS.met){say('Kapten Raka · Balai Ksatria','Selamat datang di <b>Kota Petualang</b>, calon ksatria! 🏰<br>Aku Kapten Raka, ketua Balai Ksatria Kebersihan Pilar Mas.',[{t:'Lanjut ➜',p:1,f:()=>say('Kapten Raka','Gawat! Tumpukan sampah di <b>Ladang Liar</b> berubah jadi <b>monster sampah</b>: Gumpal Sampah, Hantu Plastik, Kaleng Nakal… bahkan <b>Raja Gumpal</b> di Arena! 😱',[{t:'Lanjut ➜',p:1,f:()=>say('Kapten Raka','Kamu terpilih jadi <b>Ksatria Kebersihan</b>! Terimalah <b>🪵 Pedang Kayu</b> dan <b>🦺 Rompi Kulit</b> ini. Kalahkan monster, kumpulkan bintang, dan naikkan levelmu!',[{t:'Terima kasih, Kapten! ⚔️',p:1,f:()=>{
   ['pedang-kayu','rompi-kulit'].forEach(id=>{if(!RS.own.includes(id))RS.own.push(id)});RS.eq.w=RS.eq.w||'pedang-kayu';RS.eq.zirah=RS.eq.zirah||'rompi-kulit';RS.met=true;eqRefresh();SFX.lvl();const p=pl.position;burst(p.x,p.y+1.5,p.z,24,0xffd23f,4);
   gainXP(30);storyCheck();achCheck();rsave(true);toast('Perlengkapan dipakai! ⚔️','Buka 🎒 Tas (tombol B) untuk melihat perlengkapanmu')}}])}])}]);return}
 const s=STORY[RS.story];say('Kapten Raka · Balai Ksatria',`Halo, <b>${title()}</b>! Level ${RS.lv}. ⚔️<br>${s?`Tugas kisahmu sekarang: <b>${s.n}</b><br><small>${s.d}</small>`:'Kamu sudah menamatkan semua kisah. Kamu benar-benar Legenda Pilar Mas! 🏆'}`,
  [{t:'📜 Kisah & misi harian',p:1,f:()=>openPanel('misi')},{t:'🎒 Buka tas',f:()=>openPanel('profil')},{t:'Sampai jumpa'}])}
const RAKAB=beacon(KN.raka.g.position.x,KN.raka.g.position.z);

/* ---------- tampilan: HUD, tombol tas, panel ---------- */
{const st=document.createElement('style');st.textContent=`
#rpgh{margin-top:7px;padding-top:7px;border-top:1px solid rgba(255,255,255,.2);cursor:pointer}
#rpgh .r1{display:flex;align-items:center;gap:6px;font-size:13px;flex-wrap:wrap}#rpgh .lv{background:var(--gold);color:var(--navy);border-radius:10px;padding:0 7px;font-weight:900;font-size:13px}
#rpgh .tt{color:#ffe9a8;font-weight:800}#rpgh .kn{margin-left:auto;font-weight:900;color:#ffd23f}
.rb{position:relative;height:9px;border-radius:6px;background:rgba(255,255,255,.18);margin-top:5px;overflow:hidden}.rb i{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:linear-gradient(90deg,#22b8e6,#9fe3ff);transition:width .3s}
.rb.en{height:12px}.rb.en i{background:linear-gradient(90deg,#16a34a,#4ade80)}.rb.en.low i{background:linear-gradient(90deg,#dc2626,#f87171)}.rb span{position:absolute;inset:0;font-size:9.5px;line-height:12px;font-weight:900;text-align:center;color:#fff;text-shadow:0 1px 2px #000}
#rq{font-size:12px;color:#cfe3ff;margin-top:4px;line-height:1.25}#rq b{color:#ffd23f;display:inline;font-size:12px;font-weight:800}#rpgh b{display:inline}
#bagBtn{position:fixed;right:12px;top:390px;padding:7px 12px;font:900 14px Nunito,sans-serif;color:#fff;cursor:pointer;min-height:40px;background:linear-gradient(135deg,#b45309,#d9a521);border-color:#ffe9a8}
#bagBtn .dot{display:none;position:absolute;top:-4px;right:-4px;width:12px;height:12px;border-radius:50%;background:#ef4444;border:2px solid #fff}#bagBtn.new .dot{display:block}
body.touch #bagBtn{top:auto;bottom:182px;right:18px}
@media(max-width:600px){#bagBtn{top:336px}}
body.tl #bagBtn,body.dlg #bagBtn{display:none}
#rpg{position:fixed;inset:0;z-index:9;display:none;place-items:center;background:rgba(5,15,35,.6);padding:10px}#rpg.on{display:grid}
#rpg .box{width:min(640px,100%);max-height:min(92vh,100%);display:flex;flex-direction:column;overflow:hidden}
#rpg header{display:flex;align-items:center;gap:10px;padding:12px 14px 8px}#rpg header .av{width:50px;height:50px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#ffe9a8,#d9a521);color:#10335f;display:grid;place-items:center;font:900 13px/1 Nunito,sans-serif;flex:none;border:3px solid #fff;text-align:center}
#rpg header .av b{display:block;font-size:20px}#rpg header .who{flex:1;min-width:0}@media (orientation:portrait){#rpg header .who{display:block}#rpg header .who b,#rpg header .who small{display:block;white-space:normal}}#rpg header .who b{font-size:17px;font-weight:900}#rpg header .who small{display:block;color:#ffe9a8;font-weight:800}
#rpgX{font:900 18px Nunito,sans-serif;width:44px;height:44px;border-radius:50%;border:2px solid rgba(255,255,255,.4);background:#1d4f8a;color:#fff;cursor:pointer;flex:none}
#rtabs{display:flex;gap:6px;padding:0 12px 8px;overflow-x:auto;flex:none}#rtabs button{flex:none;font:800 13.5px Nunito,sans-serif;padding:8px 12px;border-radius:20px;border:2px solid rgba(255,255,255,.3);background:transparent;color:#fff;cursor:pointer;white-space:nowrap;min-height:40px}
#rpg .bt{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;flex:none;max-width:52%}#rpg .rbtn.yk{background:#dc2626;color:#fff;border-color:#fecaca}
#rtabs button.on{background:#fff;color:#10335f}#rbody{overflow:auto;padding:4px 14px 16px;flex:1}
#rbody h3{margin:12px 0 6px;font-size:15px;color:var(--gold);font-weight:900}#rbody p.s{margin:4px 0 8px;color:#cfe3ff;font-size:13px}
.it{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.07);border-radius:12px;padding:8px 10px;margin-bottom:6px}.it.on{background:rgba(217,165,33,.22);outline:2px solid var(--gold)}.it.lock{opacity:.55}
.it .ic{font-size:26px;width:36px;text-align:center;flex:none}.it .tx{flex:1}.it b{display:block;font-size:14.5px;line-height:1.2}.it small{display:block;color:#cfe3ff;font-size:12px;line-height:1.3}.it em{font-style:normal;color:#9fe3ff;font-weight:800;font-size:12px}
.rbtn{font:900 13px Nunito,sans-serif;padding:8px 12px;border-radius:18px;border:0;background:var(--gold);color:var(--navy);cursor:pointer;min-height:38px;white-space:nowrap;flex:none}.rbtn.g{background:#1d4f8a;color:#fff;border:2px solid rgba(255,255,255,.35)}.rbtn:disabled{opacity:.45;cursor:default}
.stg{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}.stg div{background:rgba(255,255,255,.07);border-radius:10px;padding:7px 10px;font-size:13px}.stg b{display:block;font-size:18px;color:#ffe08a}
.achg{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}.achg div{background:rgba(255,255,255,.06);border-radius:12px;padding:8px;text-align:center;font-size:12px;color:#cfe3ff}.achg div.on{background:rgba(34,197,94,.22);color:#fff}
.achg i{display:block;font-style:normal;font-size:26px;filter:grayscale(1);opacity:.5}.achg .on i{filter:none;opacity:1}.achg b{display:block;font-size:12.5px;color:#fff}
.rbar{display:inline-block;width:110px;height:10px;border-radius:6px;background:rgba(255,255,255,.2);overflow:hidden;vertical-align:middle;margin:0 6px}.rbar i{display:block;height:100%;border-radius:6px}
.bt{display:grid;gap:4px;margin-bottom:8px;font-size:14px}.bt div{display:flex;align-items:center;flex-wrap:wrap}.bt span{min-width:128px;font-weight:800}.bt small{color:#cfe3ff}
.tip{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(34,197,94,.18);font-size:14px}
#hurt{position:fixed;inset:0;pointer-events:none;z-index:4;box-shadow:inset 0 0 90px rgba(239,68,68,.75);opacity:0;transition:opacity .25s}
@media(max-width:600px){#rpgh .r1{font-size:12px}.bt span{min-width:100px}.rbar{width:84px}}`;document.head.appendChild(st)}
{const h=document.createElement('div');h.id='rpgh';h.innerHTML='<div class="r1"><span class="lv" id="rlv">Lv 1</span><span class="tt" id="rtt"></span><span class="kn" id="rkn">🪙 0</span></div><div class="rb" title="XP"><i id="rxp"></i></div><div class="rb en" id="renb"><i id="ren"></i><span id="rent"></span></div><div id="rq"></div>';
 const u=$('uang');u.parentNode.insertBefore(h,u.nextSibling);h.addEventListener('click',()=>openPanel('profil'));
 const b=document.createElement('button');b.id='bagBtn';b.className='card';b.innerHTML='🎒 Tas<span class="dot"></span>';document.body.appendChild(b);b.addEventListener('click',e=>{e.stopPropagation();openPanel('profil')});b.addEventListener('pointerdown',e=>e.stopPropagation());
 const p=document.createElement('div');p.id='rpg';p.innerHTML='<div class="box card" role="dialog" aria-modal="true" aria-label="Tas petualang"><header><div class="av" id="rav"></div><div class="who" id="rwho"></div><button id="rpgX" aria-label="Tutup">✕</button></header><nav id="rtabs"></nav><div id="rbody"></div></div>';document.body.appendChild(p);
 p.addEventListener('click',e=>{if(e.target===p)closePanel()});$('rpgX').addEventListener('click',closePanel);
 const hu=document.createElement('div');hu.id='hurt';document.body.appendChild(hu);
 const hp=$('help');if(hp)hp.textContent=hp.textContent.replace('Esc menu','B tas · Esc menu')}
let hudT=0;
function hudR(){const x=RS.lv>=MAXLV?1:RS.xp/xpNeed(RS.lv),e=RS.en/enMax();$('rlv').textContent='Lv '+RS.lv;$('rtt').textContent=title();$('rkn').textContent='🪙 '+RS.koin;$('rxp').style.width=(x*100)+'%';
 $('ren').style.width=(e*100)+'%';$('rent').textContent='⚡ '+Math.round(RS.en)+'/'+enMax();$('renb').classList.toggle('low',e<0.25);
 const s=STORY[RS.story];$('rq').innerHTML=s?'📜 <b>'+s.n+'</b>':'';$('bagBtn').classList.toggle('new',RS.sp>0);if(typeof startCard==='function')startCard()}
let PANEL=null,wasPlaying=false;
function openPanel(tab,shop){if(!started)return;if(!PANEL){wasPlaying=playing;playing=false}PANEL={tab,shop};closeDlg();$('rpg').classList.add('on');renderPanel();SFX.click()}
function closePanel(){if(!PANEL)return;PANEL=null;$('rpg').classList.remove('on');if($('start').classList.contains('hide'))playing=true}
const statTxt=e=>[e.job?JOBBY[e.job].ic+' '+JOBBY[e.job].n:'',e.crit?'Kritis +'+Math.round(e.crit*100)+'%':'',e.atk?'⚔️ Serangan +'+e.atk:'',e.def?'🛡️ Pertahanan +'+e.def:'',e.blk?'Tangkis '+Math.round(e.blk*100)+'%':'',e.spd?'👟 Cepat +'+Math.round(e.spd*100)+'%':''].filter(Boolean).join(' · ');
function renderPanel(){if(!PANEL)return;const P_=PANEL;
 $('rav').innerHTML='Lv<b>'+RS.lv+'</b>';$('rwho').innerHTML=`<b>${(MP&&MP.nick)||'Ksatria'}</b><small>${title()} · 🪙 ${RS.koin} koin</small><div class="rb"><i style="width:${RS.lv>=MAXLV?100:RS.xp/xpNeed(RS.lv)*100}%"></i></div><small style="color:#cfe3ff;font-weight:700">XP ${RS.xp}/${xpNeed(RS.lv)} · ⚡ ${Math.round(RS.en)}/${enMax()}</small>`;
 const tabs=P_.tab==='shop'?[['shop',{gatot:'⚔️ Pandai Besi',sekar:'🛡️ Zirah Kencana',laras:'🧪 Menara Ajaib',mira:'🏪 Toko Petualang'}[P_.shop]],['tas','🎒 Tas']]:[['profil','🧒 Profil'],['job','🥷 Job'],['tas','🎒 Tas'],['misi','📜 Misi'],['duel','⚔️ Duel'],['pet','🐾 Pet'],['prestasi','🏆 Prestasi'],['harta','🗺️ Peta Harta']];
 const cur=P_.view||P_.tab;$('rtabs').innerHTML=tabs.map(([k,n])=>`<button data-k="${k}" class="${k===cur?'on':''}">${n}</button>`).join('');
 $('rtabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{P_.view=b.dataset.k;SFX.click();renderPanel()});{const o=$('rtabs').querySelector('.on');if(o)$('rtabs').scrollLeft=Math.max(0,o.offsetLeft-$('rtabs').offsetLeft-60)}
 const body=$('rbody');body.innerHTML=({job:pJob,profil:pProfil,tas:pTas,misi:pMisi,duel:pDuel,pet:pPet,prestasi:pPrestasi,harta:pHarta,shop:pShop})[cur]();
 body.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{act(b.dataset.a,b.dataset.v);});hudR()}
// barang yang sedang dipakai dan kostum hadiah tidak bisa dijual; ketukan pertama meminta kepastian, ketukan kedua menjual
function jual(v){const e=EQBY[v],c=COSBY[v];if(e?!RS.own.includes(v)||RS.eq[e.t]===v:!c||!c.h||!RS.cos.includes(v)||RS.cosOn.includes(v))return SFX.fail();
 if(PANEL.jual!==v){PANEL.jual=v;PANEL.jualT=performance.now();SFX.click();return renderPanel()}
 if(performance.now()-PANEL.jualT<450)return;// ketukan ganda tidak sengaja
 PANEL.jual=null;const n=e?jualNilai(e):{k:Math.floor(c.h/2),b:0};if(e){RS.own=RS.own.filter(x=>x!==v);delete RS.up[v]}else RS.cos=RS.cos.filter(x=>x!==v);
 RS.koin+=n.k;RS.batu+=n.b;SFX.buy();toast('Terjual! 🪙 +'+n.k+(n.b?' · 🪨 +'+n.b:''),(e||c).n);rsave(true);renderPanel()}
const jualBtn=(id,n)=>`<button class="rbtn ${PANEL.jual===id?'yk':'g'}" data-a="jual" data-v="${id}">${PANEL.jual===id?'Yakin jual?':'Jual'} 🪙${n.k}${n.b?' 🪨'+n.b:''}</button>`;
function act(a,v){const e=EQBY[v];if(a==='jual')return jual(v);if(PANEL)PANEL.jual=null;
 if(a==='duel')return duelAjak(v);if(a==='job')return pilihJob(v);if(a==='bur')return burAmbil(+v);if(a==='duelset'){RS.duelOff=!RS.duelOff;SFX.click();duKirim()}
 if(a==='buy'){if(RS.koin<e.h||RS.lv<e.lv||e.job&&e.job!==RS.job||RS.own.includes(v))return SFX.fail();RS.koin-=e.h;RS.own.push(v);RS.eq[e.t]=v;RS.st.buy++;SFX.buy();eqRefresh();const p=pl.position;burst(p.x,p.y+1.4,p.z,14,0xffd23f,3);toast('Dibeli & dipakai! '+e.ic,e.n);storyCheck();achCheck()}
 else if(a==='eq'){if(e.job&&e.job!==RS.job)return SFX.fail();RS.eq[e.t]=v;SFX.pakai();eqRefresh();achCheck()}else if(a==='uneq'){RS.eq[v]=null;SFX.click();eqRefresh()}
 else if(a==='forge'){const n=RS.up[v]||0,c=upCost(e,n);const bt=batuUp(e,n);if(n>=maxUp(e)||RS.koin<c||RS.batu<bt)return SFX.fail();RS.koin-=c;RS.batu-=bt;RS.up[v]=n+1;RS.st.forge++;SFX.tempa();toast('Tempa berhasil! ⚒️',e.n+' +'+(n+1)+(e.atk?' (Serangan +'+(e.atk+n+1)+')':' (Pertahanan +'+(e.def+n+1)+')'));achCheck()}
 else if(a==='pot'){const P=POT[v];if(RS.koin<P.h||RS.lv<(P.lv||1))return SFX.fail();RS.koin-=P.h;RS.pot[v]++;RS.st.buy++;SFX.buy();storyCheck()}
 else if(a==='drink'){if(!RS.pot[v])return;RS.pot[v]--;addEn(POT[v].en);SFX.magic();floatTxt('+'+POT[v].en+' ⚡','#4ade80')}
 else if(a==='cbuy'){const c=COSBY[v];if(RS.koin<c.h||RS.lv<c.lv)return SFX.fail();RS.koin-=c.h;RS.cos.push(v);RS.cosOn.push(v);RS.st.buy++;SFX.buy();cosRefresh();storyCheck()}
 else if(a==='con'){if(RS.cosOn.includes(v))RS.cosOn=RS.cosOn.filter(x=>x!==v);else RS.cosOn.push(v);SFX.click();cosRefresh()}
 else if(a==='att'){if(RS.sp<1||RS.at[v]>=20)return;RS.sp--;RS.at[v]++;SFX.buy();if(v==='tahan')addEn(12)}
 rsave(true);renderPanel()}
function pProfil(){const at=[['kuat','💪 Kekuatan','Serangan +2 per poin'],['tahan','❤️ Stamina','Energi maks +12, pertahanan +½'],['lincah','👟 Kelincahan','Lari +3%, jangkauan ambil bintang']];
 return `<div class="stg"><div>⚔️ Serangan<b>${atkV()}</b></div><div>🛡️ Pertahanan<b>${defV()}</b></div><div>⚡ Energi maks<b>${enMax()}</b></div><div>👟 Kecepatan<b>${Math.round(spdV()*100)}%</b></div></div>
 <h3>Poin keahlian: ${RS.sp}</h3><p class="s">Dapat 1 poin setiap naik level. Maksimal 20 per keahlian.</p>${at.map(([k,n,d])=>`<div class="it"><span class="ic">${n.split(' ')[0]}</span><span class="tx"><b>${n.split(' ').slice(1).join(' ')} · ${RS.at[k]}/20</b><small>${d}</small></span><button class="rbtn" data-a="att" data-v="${k}" ${RS.sp<1||RS.at[k]>=20?'disabled':''}>+1</button></div>`).join('')}
 <h3>Perlengkapan dipakai</h3>${Object.keys(SLOT).map(s=>{const e=eqOf(s);return `<div class="it ${e?'on':''}"><span class="ic">${e?e.ic:'▫️'}</span><span class="tx"><b>${SLOT[s]}: ${e?e.n+(RS.up[e.id]?' +'+RS.up[e.id]:''):'kosong'}</b><small>${e?statTxt(e):s==='w'?'Beli di Pandai Besi':'Beli di Zirah Kencana'}</small></span>${e?`<button class="rbtn g" data-a="uneq" data-v="${s}">Lepas</button>`:''}</div>`}).join('')}
 <h3>Catatan petualangan</h3><div class="stg"><div>👾 Monster dibersihkan<b>${RS.st.mon}</b></div><div>⭐ Bintang dikumpulkan<b>${RS.st.star}</b></div><div>🎁 Peti dibuka<b>${RS.chests.length}/${CHESTS.length}</b></div><div>🏆 Prestasi<b>${RS.ach.length}/${ACH.length}</b></div><div>🔥 Main beruntun<b>${RS.streak.n} hari</b></div><div>🧭 Tempat dikunjungi<b>${RS.zones.length}</b></div></div>
 <h3>Pengaturan</h3>${barisSuara()}${barisGrafik()}
 <p class="s">Kontrol: B buka tas · E bicara/lawan · Shift lari (pakai energi). Progres RPG tersimpan di perangkat ini.</p>`}
function pTas(){const own=RS.own.map(id=>EQBY[id]).filter(Boolean);
 let h=`<p class="s">🪨 Batu Tempa: <b>${RS.batu}</b> (untuk tempa +6 ke atas, didapat di Dunia Seberang)</p><h3>Ramuan</h3>${Object.entries(POT).map(([k,P])=>`<div class="it"><span class="ic">${P.ic}</span><span class="tx"><b>${P.n} × ${RS.pot[k]}</b><small>Isi energi +${P.en}. Bisa juga diminum saat bertarung.</small></span><button class="rbtn" data-a="drink" data-v="${k}" ${RS.pot[k]&&RS.en<enMax()?'':'disabled'}>Minum</button></div>`).join('')}`;
 h+='<h3>Senjata & armor</h3><p class="s">🪙 Koinmu: <b>'+RS.koin+'</b>. Barang yang tidak dipakai bisa dijual setengah harga, termasuk biaya tempanya.</p>'+(own.length?Object.keys(SLOT).map(s=>own.filter(e=>e.t===s).map(e=>{const on=RS.eq[s]===e.id;return `<div class="it ${on?'on':''}"><span class="ic">${e.ic}</span><span class="tx"><b>${e.n}${RS.up[e.id]?' +'+RS.up[e.id]:''}</b><small>${SLOT[s]} · ${statTxt(e)}</small></span>${on?`<button class="rbtn g" data-a="uneq" data-v="${s}">Lepas</button>`:`<span class="bt"><button class="rbtn" data-a="eq" data-v="${e.id}" ${e.job&&e.job!==RS.job?'disabled':''}>Pakai</button>${jualBtn(e.id,jualNilai(e))}</span>`}</div>`}).join('')).join(''):'<p class="s">Belum punya perlengkapan. Temui Kapten Raka di Balai Ksatria untuk perlengkapan pertama!</p>');
 const cs=COS.filter(c=>RS.cos.includes(c.id));h+='<h3>Kostum</h3>'+(cs.length?cs.map(c=>{const on=RS.cosOn.includes(c.id);return `<div class="it ${on?'on':''}"><span class="ic">${c.ic}</span><span class="tx"><b>${c.n}</b><small>${c.d}</small></span><span class="bt"><button class="rbtn ${on?'g':''}" data-a="con" data-v="${c.id}">${on?'Lepas':'Pakai'}</button>${on||!c.h?'':jualBtn(c.id,{k:Math.floor(c.h/2),b:0})}</span></div>`}).join(''):'<p class="s">Belum punya kostum. Beli di Menara Ajaib Kak Laras.</p>');return h}
function pShop(){const k=PANEL.shop;let h='';
 if(k==='laras'){h+=`<p class="s">🪙 Koinmu: <b>${RS.koin}</b></p><h3>Ramuan</h3>`+Object.entries(POT).map(([id,P])=>`<div class="it"><span class="ic">${P.ic}</span><span class="tx"><b>${P.n}</b><small>Isi energi +${P.en} · punya ${RS.pot[id]}</small></span><button class="rbtn" data-a="pot" data-v="${id}" ${RS.koin<P.h||RS.lv<(P.lv||1)?'disabled':''}>${RS.lv<(P.lv||1)?'🔒 Lv '+P.lv:'Beli 🪙'+P.h}</button></div>`).join('');
  h+='<h3>Kostum ajaib</h3>'+COS.map(c=>{const own=RS.cos.includes(c.id),lk=RS.lv<c.lv;return `<div class="it ${lk?'lock':''}"><span class="ic">${c.ic}</span><span class="tx"><b>${c.n}</b><small>${c.d}${c.only?' · '+c.only:lk?' · butuh Level '+c.lv:''}</small></span>${own?`<button class="rbtn g" data-a="con" data-v="${c.id}">${RS.cosOn.includes(c.id)?'Lepas':'Pakai'}</button>`:c.only?'<button class="rbtn" disabled>Hadiah</button>':`<button class="rbtn" data-a="cbuy" data-v="${c.id}" ${lk||RS.koin<c.h?'disabled':''}>${lk?'Lv '+c.lv:'Beli 🪙'+c.h}</button>`}</div>`}).join('');return h}
 if(k==='mira')h+='<h3>Ramuan</h3>'+Object.entries(POT).map(([id,P])=>`<div class="it"><span class="ic">${P.ic}</span><span class="tx"><b>${P.n}</b><small>Isi energi +${P.en} · punya ${RS.pot[id]}</small></span><button class="rbtn" data-a="pot" data-v="${id}" ${RS.koin<P.h||RS.lv<(P.lv||1)?'disabled':''}>${RS.lv<(P.lv||1)?'🔒 Lv '+P.lv:'Beli 🪙'+P.h}</button></div>`).join('');
 const types=k==='mira'?['w','helm','zirah','perisai','sepatu']:k==='gatot'?['w']:['helm','zirah','perisai','sepatu'];h+=`<p class="s">🪙 Koinmu: <b>${RS.koin}</b>. 🪨 Batu Tempa: <b>${RS.batu}</b>. Barang baru terbuka saat levelmu naik.${k!=='sekar'&&!RS.job?' <b>Pilih job di tab 🥷 Job untuk membuka senjata khusus.</b>':''}</p>`;
 types.forEach(t=>{if(types.length>1)h+=`<h3>${SLOT[t]}</h3>`;EQ.filter(e=>e.t===t&&(!e.job||e.job===RS.job)&&(k!=='mira'||e.lv>=18)).forEach(e=>{const own=RS.own.includes(e.id),on=RS.eq[t]===e.id,lk=RS.lv<e.lv,n=RS.up[e.id]||0;
  let btn=own?(on?'<button class="rbtn g" disabled>Dipakai ✓</button>':`<button class="rbtn" data-a="eq" data-v="${e.id}">Pakai</button>`):`<button class="rbtn" data-a="buy" data-v="${e.id}" ${lk||RS.koin<e.h?'disabled':''}>${lk?'🔒 Lv '+e.lv:'Beli 🪙'+e.h}</button>`;
  if(own){const bt=batuUp(e,n);btn+=n<maxUp(e)?` <button class="rbtn g" data-a="forge" data-v="${e.id}" ${RS.koin<upCost(e,n)||RS.batu<bt?'disabled':''}>⚒️ +${n+1} · 🪙${upCost(e,n)}${bt?' 🪨'+bt:''}</button>`:` <button class="rbtn g" disabled>+${maxUp(e)} MAX</button>`}
  h+=`<div class="it ${on?'on':''} ${lk?'lock':''}"><span class="ic">${e.ic}</span><span class="tx"><b>${e.n}${n?' +'+n:''}</b><em>${statTxt(e)}${n?' (+'+n+' tempa)':''}</em><small>${e.d}</small></span><span style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end">${btn}</span></div>`})});return h}
function pMisi(){const s=STORY[RS.story];let h=`<h3>📜 Kisah Ksatria Kebersihan (${Math.min(RS.story,STORY.length)}/${STORY.length})</h3>`;
 h+=STORY.map((c,i)=>i<RS.story?`<div class="it"><span class="ic">✅</span><span class="tx"><b>${c.n}</b><small>Hadiah diterima: ${c.rw}</small></span></div>`:i===RS.story?`<div class="it on"><span class="ic">⭐</span><span class="tx"><b>${c.n}</b><small>${c.d}</small><em>Hadiah: ${c.rw}</em></span></div>`:'').join('');
 if(RS.story<STORY.length-1)h+=`<p class="s">…dan ${STORY.length-RS.story-1} bab lagi menunggu!</p>`;
 h+=`<h3>📅 Misi harian · hari ke-${RS.streak.n} berturut-turut 🔥</h3><p class="s">Ganti setiap hari. Tiap misi: +40 XP & +15 koin. Selesaikan semua untuk bonus Ramuan Besar!</p>`;
 h+=RS.daily.q.map(q=>{const[ic,n,g]=DQ[q.id];return `<div class="it ${q.ok?'on':''}"><span class="ic">${q.ok?'✅':ic}</span><span class="tx"><b>${n}</b><div class="rb"><i style="width:${q.p/g*100}%"></i></div><small>${Math.floor(q.p)}/${g}</small></span></div>`}).join('');
 h+=burPanel();h+='<h3>👑 Sarang Boss</h3><p class="s">Boss sarang dijaga anak buah. Ajak teman: semua yang melawan boss yang sama otomatis jadi <b>party</b>, darah boss dibagi dan hadiah untuk semua.</p>'+[{t:'raja',where:'Arena Ksatria, Kota Petualang',nm:'Arena'}].concat(TIERB).map(L=>{const d=MT[L.t],n=L.t==='raja'?RS.st.boss:(RS.st['b_'+L.t]||0),req=d.req||6;return `<div class="it ${n?'on':''} ${RS.lv<req?'lock':''}"><span class="ic">${n?'🏆':'👑'}</span><span class="tx"><b>${d.n} · Lv ${d.lv}</b><small>📍 ${L.nm}: ${L.where} · mulai Level ${req}${d.minN?' · '+d.minN+' anak buah':''}${d.party?' · party '+d.party+'+':''}</small></span><em>${n?'Menang '+n+'×':RS.lv<req?'🔒 Lv '+req:'Siap!'}</em></div>`}).join('');
 h+='<h3>🗺️ Tempat Berburu</h3><p class="s">Pilih tempat yang levelnya sesuai denganmu. Monster muncul lagi sekitar 45 detik setelah dikalahkan.</p>'+HUNT.map(H=>{const ok=RS.lv>=H.a&&RS.lv<=H.b+2,lk=RS.lv<H.a-2;return `<div class="it ${ok?'on':''} ${lk?'lock':''}"><span class="ic">${ok?'🎯':lk?'⚠️':'✅'}</span><span class="tx"><b>${H.nm} · Lv ${H.a}–${H.b}</b><small>📍 ${H.where}${H.t?' · '+[...new Set(H.t)].map(t=>MT[t].n).join(', '):' · Gumpal, Hantu Plastik, Kaleng, Lumpur'}</small></span><em>${ok?'Cocok untukmu':lk?'Terlalu kuat':'Mudah'}</em></div>`}).join('');
 h+='<h3>🏢 Misi divisi Pilar Mas</h3>'+MIS.map(m=>`<div class="it ${ST[m.id].s===2?'on':''}"><span class="ic">${m.icon}</span><span class="tx"><b>${m.div}</b><small>${m.title} · temui ${NAME[m.id]}</small></span><em>${ST[m.id].s===2?'Selesai ✓':ST.active===m.id?'Aktif':'+120 XP'}</em></div>`).join('');return h}
function pPrestasi(){return `<p class="s">Setiap prestasi memberi +30 XP dan +20 koin. Terbuka ${RS.ach.length}/${ACH.length}.</p><div class="achg">${ACH.map(([id,n,ic,d])=>`<div class="${RS.ach.includes(id)?'on':''}"><i>${ic}</i><b>${n}</b>${d}</div>`).join('')}</div>`}
function pHarta(){return `<p class="s">Ada ${CHESTS.length} peti harta tersembunyi. Ditemukan: <b>${RS.chests.length}/${CHESTS.length}</b>. Temukan semua untuk mendapat 👑 Mahkota Bintang!</p>`+CHESTS.map((c,i)=>{const f=RS.chests.includes(i);return `<div class="it ${f?'on':''}"><span class="ic">${f?'💰':'🎁'}</span><span class="tx"><b>Peti #${i+1} · ${c.where}</b><small>${f?'Sudah dibuka ✓':'Petunjuk: '+c.clue}</small></span></div>`}).join('')}
addEventListener('keydown',e=>{const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
 if(PANEL&&(e.code==='Escape'||e.code==='KeyB')){e.preventDefault();e.stopImmediatePropagation();closePanel();return}
 if(PANEL){e.stopImmediatePropagation();return}
 if(e.code==='KeyB'&&started&&playing&&!dlgOpen&&$('start').classList.contains('hide')){e.preventDefault();openPanel('profil')}},true);

/* ---------- layar awal v1.1: kartu profil, avatar, progres misi ---------- */
function startCard(){const hx=n=>'#'+(n||0).toString(16).padStart(6,'0');const c=CHBY[CHAR]||CHARS[0],l=c.look||{},a=c.c||[l.shirt,l.hat||l.hair||l.pants];
 const av=$('sav');if(av){av.style.background=hx(a[0]);av.style.borderColor=hx(a[1]);window.__muka&&window.__muka(av)}
 const sp=$('sprof');if(sp)sp.innerHTML=`<span class="lv">Lv ${RS.lv}</span><span>${title()}</span><span>🪙 ${RS.koin}</span><span>🏅 ${RS.ach.length} prestasi</span>`;
 const d=MIS.filter(m=>ST[m.id].s===2).length,mc=$('mcount'),mb=$('mbar');if(mc)mc.textContent=d+'/'+MIS.length;if(mb)mb.style.width=(d/MIS.length*100)+'%'}
{const f=menuList;menuList=function(){f();startCard()};const g=charList;charList=function(){g();startCard()}}
startCard();

/* ---------- peliharaan bisa disembunyikan (v1.1.1) ---------- */
function setPet(on){PET_ON=!!on;CAT.g.visible=PET_ON;try{localStorage.setItem('pilarmas-peliharaan',PET_ON?'1':'0')}catch(e){}
 if(PET_ON){const p=pl.position;CAT.g.position.set(p.x+1.2,0,p.z+1.2)}else if(near===CAT)near=null;
 document.querySelectorAll('#petrow button').forEach(b=>b.classList.toggle('on',(b.dataset.p==='1')===PET_ON))}
document.querySelectorAll('#petrow button').forEach(b=>b.addEventListener('click',()=>setPet(b.dataset.p==='1')));
setPet(PET_ON);
