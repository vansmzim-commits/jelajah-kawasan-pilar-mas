/* ---------- misi harian ---------- */
const DQ={star:['⭐','Kumpulkan 15 bintang',15],mon:['👾','Bersihkan 3 monster sampah',3],jajan:['🍦','Jajan 2 kali',2],zone:['🧭','Kunjungi 6 tempat berbeda',6],swim:['🏊','Berenang 40 detik',40],run:['👟','Lari 300 meter',300],
 talk:['💬','Ngobrol dengan 4 warga',4],pet:['🐱','Elus Mochi 2 kali',2],quiz:['💡','Jawab benar 2 Jurus Pintar',2],ride:['🚙','Naik mobil atau helikopter',1],jurus:['🌀','Pakai jurus job 5 kali',5]};
const hrXP=()=>Math.max(40,Math.round(xpNeed(RS.lv)*0.06)),hrK=()=>10+RS.lv;// hadiah misi harian mengikuti level
let giftPending=false;
function dailyInit(){const d=today();if(RS.daily.d===d)return;const ids=Object.keys(DQ).filter(k=>(k!=='pet'||PET_ON)&&(k!=='jurus'||RS.job));let h=0;for(const c of d)h=(h*31+c.charCodeAt(0))%9973;const pick=[];while(pick.length<3){h=(h*7+13)%9973;const id=ids[h%ids.length];if(!pick.includes(id))pick.push(id)}
 RS.daily={d,q:pick.map(id=>({id,p:0,ok:false})),bonus:false,zs:[]};
 const y=new Date();y.setDate(y.getDate()-1);const yd=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();RS.streak.n=RS.streak.last===yd?RS.streak.n+1:1;RS.streak.last=d;giftPending=true;rsave(true)}
function daily(id,n=1){const q=RS.daily.q.find(x=>x.id===id&&!x.ok);if(!q)return;q.p=Math.min(DQ[id][2],q.p+n);if(q.p>=DQ[id][2]){q.ok=true;SFX.win();rtoast('📅 Misi harian selesai! '+DQ[id][0],DQ[id][1]+` · +${hrXP()} XP, +${hrK()} koin`);gainXP(hrXP(),true);addKoin(hrK(),true);
  if(RS.daily.q.every(x=>x.ok)&&!RS.daily.bonus){RS.daily.bonus=true;RS.pot.besar++;addKoin(hrK()*2,true);rtoast('🌟 Semua misi harian selesai!','Bonus '+hrK()*2+' koin + ⚗️ Ramuan Besar. Sampai besok!');achCheck()}}rsave()}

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
 [{t:'Cara bertarung',p:1,f:()=>say('Pelatih Bima','⚔️ <b>Serang</b>: pakai senjatamu.<br>💦 <b>Semprot Air</b>: lebih kuat, pakai 12 energi.<br>💡 <b>Jurus Pintar</b>: jawab soal, serangan 2×!<br>🧪 <b>Ramuan</b>: isi energi.<br>👥 <b>Boss</b>: lawan bersama teman atau Ksatria Bantuan.<br>Kalau energimu habis kamu tidak kalah selamanya, cukup istirahat lalu coba lagi. 💪')},{t:'Siap!'}])}
function talkRaka(){if(!RS.met){say('Kapten Raka · Balai Ksatria','Selamat datang di <b>Kota Petualang</b>, calon ksatria! 🏰<br>Aku Kapten Raka, ketua Balai Ksatria Kebersihan Pilar Mas.',[{t:'Lanjut ➜',p:1,f:()=>say('Kapten Raka','Gawat! Tumpukan sampah di <b>Ladang Liar</b> berubah jadi <b>monster sampah</b>: Gumpal Sampah, Hantu Plastik, Kaleng Nakal… bahkan <b>Raja Gumpal</b> di Arena! 😱',[{t:'Lanjut ➜',p:1,f:()=>say('Kapten Raka','Kamu terpilih jadi <b>Ksatria Kebersihan</b>! Terimalah <b>🪵 Pedang Kayu</b> dan <b>🦺 Rompi Kulit</b> ini. Kalahkan monster, kumpulkan bintang, dan naikkan levelmu!',[{t:'Terima kasih, Kapten! ⚔️',p:1,f:()=>{
   ['pedang-kayu','rompi-kulit'].forEach(id=>{if(!RS.own.includes(id))RS.own.push(id)});RS.eq.w=RS.eq.w||'pedang-kayu';RS.eq.zirah=RS.eq.zirah||'rompi-kulit';RS.met=true;eqRefresh();SFX.lvl();const p=pl.position;burst(p.x,p.y+1.5,p.z,24,0xffd23f,4);
   gainXP(30);storyCheck();achCheck();rsave(true);toast('Perlengkapan dipakai! ⚔️','Lihat di Karakter, ketuk fotomu di kiri atas')}}])}])}]);return}
 const s=kisahKini();say('Kapten Raka · Balai Ksatria',`Halo, <b>${title()}</b>! Level ${RS.lv}. ⚔️<br>${s?`Misimu sekarang: <b>${s.n}</b><br><small>${s.d}</small>`:'Kamu sudah menamatkan semua bab. Kamu benar-benar Legenda Pilar Mas! 🏆'}`,
  [{t:'📜 Lihat misi',p:1,f:()=>openPanel('misi')},{t:'📖 Panduan',f:()=>openPanel('panduan')},{t:'Sampai jumpa'}])}

/* ---------- tampilan: HUD dan jendela (gaya jendela di h_menu.js, letak HUD di j_layout.js) ---------- */
{const st=document.createElement('style');st.textContent=`
.rbar{display:inline-block;width:110px;height:10px;border-radius:6px;background:rgba(255,255,255,.2);overflow:hidden;vertical-align:middle;margin:0 6px}.rbar i{display:block;height:100%;border-radius:6px}
.bt{display:grid;gap:4px;margin-bottom:8px;font-size:14px}.bt div{display:flex;align-items:center;flex-wrap:wrap}.bt span{min-width:128px;font-weight:800}.bt small{color:#cfe3ff}
.tip{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(34,197,94,.18);font-size:14px}
#hurt{position:fixed;inset:0;pointer-events:none;z-index:4;box-shadow:inset 0 0 70px rgba(239,68,68,.38);opacity:0;transition:opacity .3s}
@media(max-width:600px){.bt span{min-width:100px}.rbar{width:84px}}`;document.head.appendChild(st)}
// HUD: kartu pemain + pelacak misi (kiri atas), menu utama (#nav), obrolan (#sos), tombol situasi (#aksi)
{const el=(id,h)=>{const d=document.createElement('div');d.id=id;d.innerHTML=h;document.body.appendChild(d);return d},H=$('hud'),tb=(id,i,n,k,h)=>`<button type="button" id="${id}" class="ibtn" data-h="${h}" title="${n} (${k})">${ik(i)}<span>${n}</span></button>`;
 const lacak=document.createElement('div');lacak.id='lacak';lacak.innerHTML='<div id="rq" role="button" tabindex="0"></div>';$('badge').hidden=true;lacak.appendChild($('mis'));
 H.classList.remove('card');H.querySelector(':scope>b').remove();$('uang').remove();
 const pk=document.createElement('button');pk.type='button';pk.id='rpgh';pk.setAttribute('aria-label','Buka Karakter');pk.innerHTML='<span class="fto" id="hfoto"><b class="lv" id="rlv">1</b></span><span class="isi"><span class="r1"><b id="rnm"></b><span class="kn" id="rkn"></span></span><span class="rb en" id="renb"><i id="ren"></i><span id="rent"></span></span><span class="rb" title="XP"><i id="rxp"></i></span></span>';
 H.append(pk,lacak);pk.addEventListener('click',()=>openPanel('profil'));$('mis').addEventListener('click',()=>openPanel('divisi'));
 const tp=document.createElement('div');tp.id='mmk';tp.append($('zone'),$('online'));$('mm').appendChild(tp);
 const nav=el('nav',tb('bagBtn','tas','Tas','B','tas')+tb('petBtn','pet','Pet','P','pet')+tb('misiBtn','misi','Misi','M','misi')+tb('temanBtn','teman','Teman','Menu','teman'));nav.append($('menuBtn'));
 $('petBtn').insertAdjacentHTML('beforeend','<u><i></i></u>');$('temanBtn').insertAdjacentHTML('beforeend','<b class="dot"></b>');$('menuBtn').dataset.h='menu';
 nav.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b){e.stopPropagation();openPanel(b.dataset.h)}});
 el('sos','').append($('chatBtn'),$('waveBtn'),$('micBtn'));el('aksi','');
 [['menuBtn','menu','Menu','Esc'],['chatBtn','chat','Chat','T'],['waveBtn','sapa','Sapa','Q'],['micBtn','mic','Mic','']].forEach(([id,i,n,k])=>{const b=$(id);b.className='ibtn'+(b.classList.contains('show')?' show':'');b.innerHTML=ik(i)+`<span>${n}</span>`;b.title=n+(k?` (${k})`:'')});
 [H,nav,$('sos'),$('aksi')].forEach(d=>d.addEventListener('pointerdown',e=>{if(e.target.closest('button,#lacak'))e.stopPropagation()}));
 const p=document.createElement('div');p.id='rpg';p.innerHTML=`<div class="box" role="dialog" aria-modal="true" aria-labelledby="rwho"><header><button id="rpgB" type="button" aria-label="Kembali">${ik('balik')}</button><div id="rwho"></div><div id="rkoin"></div><button id="rpgX" type="button" aria-label="Tutup">${ik('tutup')}</button></header><nav id="rtabs"></nav><div id="rbody"></div></div>`;document.body.appendChild(p);
 p.addEventListener('click',e=>{if(e.target===p)closePanel()});$('rpgX').addEventListener('click',closePanel);$('rpgB').addEventListener('click',()=>openPanel(PANEL.dari));
 const hu=document.createElement('div');hu.id='hurt';document.body.appendChild(hu);
 const hp=$('help');if(hp)hp.textContent='WASD jalan, Shift lari, Spasi lompat, E bicara. Esc membuka Menu. Seret mouse untuk melihat ke segala arah.'}
KOIN.ada=()=>RS.koin;KOIN.bayar=h=>{if(RS.koin<h){SFX.fail();return false}RS.koin-=h;rsave(true);hudR();return true};// kasir jajanan memakai koin petualang
let hudT=0,bantuT=0;const teks=(id,t)=>{const e=$(id);if(e.textContent!==t)e.textContent=t};
function hudR(){const x=RS.lv>=MAXLV?1:RS.xp/xpNeed(RS.lv),e=RS.en/enMax();teks('rlv',''+RS.lv);teks('rnm',(MP&&MP.nick)||title());const kn=RS.koin<1e6?ribu(RS.koin):(Math.floor(RS.koin/1e5)/10).toLocaleString('id-ID')+' jt';if($('rkn').dataset.k!==kn){$('rkn').dataset.k=kn;$('rkn').innerHTML=ik('koin')+kn}$('rxp').style.width=(x*100)+'%';
 $('ren').style.width=(e*100)+'%';teks('rent',Math.round(RS.en)+'/'+enMax());$('renb').classList.toggle('low',e<0.25);
 kisahHud();$('mis').hidden=!ST.active;const T=tandaMenu();$('hfoto').classList.toggle('tanda',!!T.profil);$('petBtn').classList.toggle('tanda',!!T.pet);
 if(playing&&bantuT<100&&++bantuT===100)$('help').classList.add('padam');// petunjuk tombol cukup tampil di awal; lengkapnya di Panduan
 if(typeof startCard==='function'&&!$('start').classList.contains('hide'))startCard()}
let PANEL=null,wasPlaying=false;
// dari = halaman sebelumnya, untuk tombol Kembali
function openPanel(tab,shop,dari){if(!started)return;if(!PANEL){wasPlaying=playing;playing=false}PANEL={tab,shop,dari};closeDlg();$('rpg').classList.add('on');renderPanel();SFX.click()}
function closePanel(){if(!PANEL)return;PANEL=null;$('rpg').classList.remove('on');if($('start').classList.contains('hide'))playing=true}
const statTxt=e=>[e.job?JOBBY[e.job].ic+' '+JOBBY[e.job].n:'',e.crit?'Kritis +'+Math.round(e.crit*100)+'%':'',e.atk?'⚔️ Serangan +'+e.atk:'',e.def?'🛡️ Pertahanan +'+e.def:'',e.blk?'Tangkis '+Math.round(e.blk*100)+'%':'',e.spd?'👟 Cepat +'+Math.round(e.spd*100)+'%':''].filter(Boolean).join(' · ');
let halT='';
function renderPanel(){if(!PANEL)return;const P_=PANEL,j=jendelaKini(),h=halamanKini(j),body=$('rbody'),kini=j.n+h[0];if(P_.shop)P_.view=h[0];
 $('rwho').innerHTML=ik(j.ic)+`<span>${j.n}</span>`;$('rkoin').innerHTML=(j.batu?`<span class="bt_" title="Batu Tempa">${ik('batu')}${RS.batu}</span>`:'')+`<span title="Koin">${ik('koin')}${ribu(RS.koin)}</span>`;$('rpgB').hidden=!P_.dari;
 $('rpg').classList.toggle('satu',j.hal.length<2);
 $('rtabs').innerHTML=j.hal.map(([k,n,i])=>`<button type="button" data-k="${k}" class="${k===h[0]?'on':''}" ${k===h[0]?'aria-current="page"':''}>${ik(i)}<span>${n}</span></button>`).join('');
 $('rtabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{P_.view=b.dataset.k;P_.jual=null;SFX.click();renderPanel()});
 body.innerHTML=h[3]();if(halT!==kini){halT=kini;body.scrollTop=0}
 body.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{act(b.dataset.a,b.dataset.v);});if($('cermin'))cerminIsi();hudR()}
// barang yang sedang dipakai dan kostum hadiah tidak bisa dijual; ketukan pertama meminta kepastian, ketukan kedua menjual
function jual(v){const e=EQBY[v],c=COSBY[v];if(e?!RS.own.includes(v)||RS.eq[e.t]===v:!c||!c.h||!RS.cos.includes(v)||RS.cosOn.includes(v))return SFX.fail();
 if(PANEL.jual!==v){PANEL.jual=v;PANEL.jualT=performance.now();SFX.click();return renderPanel()}
 if(performance.now()-PANEL.jualT<450)return;// ketukan ganda tidak sengaja
 PANEL.jual=null;const n=e?jualNilai(e):{k:Math.floor(c.h/2),b:0};if(e){RS.own=RS.own.filter(x=>x!==v);delete RS.up[v]}else RS.cos=RS.cos.filter(x=>x!==v);
 RS.koin+=n.k;RS.batu+=n.b;SFX.buy();toast('Terjual! 🪙 +'+n.k+(n.b?' · 🪨 +'+n.b:''),(e||c).n);rsave(true);renderPanel()}
const jualBtn=(id,n)=>`<button class="rbtn ${PANEL.jual===id?'yk':'g'}" data-a="jual" data-v="${id}">${PANEL.jual===id?'Yakin jual?':'Jual'} ${hargaK(n.k)}${n.b?hargaB(n.b):''}</button>`;
function act(a,v){const e=EQBY[v];if(a==='jual')return jual(v);if(PANEL)PANEL.jual=null;if(a==='pilih'){PANEL.pil[PANEL.view||PANEL.tab]=v;SFX.click();return renderPanel()}if(a==='ke')return keHalaman(v);if(a.startsWith('tm'))return tmAct(a,v);if(a.startsWith('ks'))return ksAct(a,v);if(a.startsWith('iz'))return izAct(a,v);if(a==='hd')hdAct(v);
 if(a==='duel')return duelAjak(v);if(a==='job')return pilihJob(v);if(a==='bur')return burAmbil(+v);if(a==='kamera'){kameraKunci(!KUNCI,true);SFX.click()}if(a==='kamtbl'){kameraTombol(!KAMTBL);SFX.click()}if(a==='axinfo'){axInfo(!AXINFO);SFX.click()}if(a==='titikawal')return keTitikAwal();if(a==='duelset'){RS.duelOff=!RS.duelOff;SFX.click();duKirim()}
 if(a==='buy'){if(RS.koin<e.h||RS.lv<e.lv||e.job&&e.job!==RS.job||RS.own.includes(v))return SFX.fail();RS.koin-=e.h;RS.own.push(v);RS.eq[e.t]=v;RS.st.buy++;if(e.lv>=18)kisahEv('beli');SFX.buy();eqRefresh();const p=pl.position;burst(p.x,p.y+1.4,p.z,14,0xffd23f,3);toast('Dibeli & dipakai! '+e.ic,e.n);storyCheck();achCheck()}
 else if(a==='eq'){if(e.job&&e.job!==RS.job)return SFX.fail();RS.eq[e.t]=v;SFX.pakai();eqRefresh();achCheck()}else if(a==='uneq'){RS.eq[v]=null;SFX.click();eqRefresh()}
 else if(a==='forge'){const n=RS.up[v]||0,c=upCost(e,n);const bt=batuUp(e,n);if(n>=maxUp(e)||RS.koin<c||RS.batu<bt)return SFX.fail();RS.koin-=c;RS.batu-=bt;RS.up[v]=n+1;RS.st.forge++;SFX.tempa();toast('Tempa berhasil! ⚒️',e.n+' +'+(n+1)+(e.atk?' (Serangan +'+(e.atk+n+1)+')':' (Pertahanan +'+(e.def+n+1)+')'));achCheck();storyCheck()}
 else if(a==='pot'){const P=POT[v];if(RS.koin<P.h||RS.lv<(P.lv||1))return SFX.fail();RS.koin-=P.h;RS.pot[v]++;RS.st.buy++;SFX.buy();storyCheck()}
 else if(a==='drink'){if(!RS.pot[v])return;RS.pot[v]--;addEn(POT[v].en);SFX.magic();floatTxt('+'+POT[v].en+' ⚡','#4ade80')}
 else if(a==='cbuy'){const c=COSBY[v];if(RS.koin<c.h||RS.lv<c.lv)return SFX.fail();RS.koin-=c.h;RS.cos.push(v);RS.cosOn.push(v);RS.st.buy++;SFX.buy();cosRefresh();storyCheck()}
 else if(a==='con'){if(RS.cosOn.includes(v))RS.cosOn=RS.cosOn.filter(x=>x!==v);else RS.cosOn.push(v);SFX.click();cosRefresh()}
 else if(a==='att'){const[k,x]=v.split(':'),n=Math.min(+x||1,RS.sp,atMax()-RS.at[k]);if(!(n>0))return;RS.sp-=n;RS.at[k]+=n;SFX.buy();if(k==='tahan')addEn(12*n);storyCheck()}
 else if(a==='waktu'){ST.time=v;if(v==='auto')clock=0;save();menuList();SFX.click()}
 else if(a==='arah'){RS.arahOff=!RS.arahOff;SFX.click()}
 rsave(true);renderPanel()}
function pPrestasi(){return `<h3>Prestasi</h3><p class="s">Setiap prestasi memberi +30 XP dan +20 koin. Terbuka ${RS.ach.length}/${ACH.length}.</p><div class="achg">${ACH.map(([id,n,ic,d])=>`<div class="${RS.ach.includes(id)?'on':''}"><i>${ic}</i><b>${n}</b>${d}</div>`).join('')}</div>`}
function pHarta(){return `<h3>Peta harta</h3><p class="s">Ada ${CHESTS.length} peti harta tersembunyi. Ditemukan: <b>${RS.chests.length}/${CHESTS.length}</b>. Temukan semua untuk mendapat 👑 Mahkota Bintang!</p>`+CHESTS.map((c,i)=>{const f=RS.chests.includes(i);return `<div class="it ${f?'on':''}"><span class="ic">${f?'💰':'🎁'}</span><span class="tx"><b>Peti #${i+1} · ${c.where}</b><small>${f?'Sudah dibuka ✓':'Petunjuk: '+c.clue}</small></span></div>`}).join('')}
addEventListener('keydown',e=>{const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
 const tuju={KeyI:'profil',KeyB:'tas',KeyP:'pet',KeyM:'misi'}[e.code];
 if(PANEL){if(e.code==='Tab')return;e.stopImmediatePropagation();if(/^(Enter|Space)$/.test(e.code))return;if(e.code==='Escape'||tuju){e.preventDefault();tuju&&!PANEL.shop&&!jendelaKini().hal.some(h=>h[0]===tuju)?openPanel(tuju):closePanel()}return}
 if(e.code==='KeyB'&&document.body.classList.contains('wira'))return;/* perisai robot pesawat */
 if((tuju||e.code==='Escape')&&started&&playing&&!KKP.on&&!dlgOpen&&!B&&$('start').classList.contains('hide')){e.preventDefault();e.stopImmediatePropagation();openPanel(tuju||'menu')}},true);

/* ---------- layar awal v1.1: kartu profil, avatar, progres misi ---------- */
function startCard(){const hx=n=>'#'+(n||0).toString(16).padStart(6,'0');const c=CHBY[CHAR]||CHARS[0],l=c.look||{},a=c.c||[l.shirt,l.hat||l.hair||l.pants];
 const av=$('sav');if(av){av.style.background=hx(a[0]);av.style.borderColor=hx(a[1]);window.__muka&&window.__muka(av)}
 const hf=$('hfoto');if(hf&&av){hf.style.background=av.style.background}const sp=$('sprof');if(sp)sp.innerHTML=`<span class="lv">Lv ${RS.lv}</span><span>${title()}</span><span>🪙 ${ribu(RS.koin)}</span><span>🏅 ${RS.ach.length} prestasi</span>`;
 const d=MIS.filter(m=>ST[m.id].s===2).length,mc=$('mcount'),mb=$('mbar');if(mc)mc.textContent=d+'/'+MIS.length;if(mb)mb.style.width=(d/MIS.length*100)+'%'}
{const f=menuList;menuList=function(){f();startCard()};const g=charList;charList=function(){g();startCard()}}
startCard();

/* ---------- peliharaan bisa disembunyikan (v1.1.1) ---------- */
function setPet(on){PET_ON=!!on;CAT.g.visible=PET_ON;try{localStorage.setItem('pilarmas-peliharaan',PET_ON?'1':'0')}catch(e){}
 if(PET_ON){const p=pl.position;CAT.g.position.set(p.x+1.2,0,p.z+1.2)}else if(near===CAT)near=null;
 document.querySelectorAll('#petrow button').forEach(b=>b.classList.toggle('on',(b.dataset.p==='1')===PET_ON))}
document.querySelectorAll('#petrow button').forEach(b=>b.addEventListener('click',()=>setPet(b.dataset.p==='1')));
setPet(PET_ON);
