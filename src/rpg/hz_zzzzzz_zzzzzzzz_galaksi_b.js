/* =====================================================================
   JELAJAH GALAKSI. Bagian B: jelajah bebas, Stasiun Utopia, peta galaksi, tantangan, dan persediaan.
     GLX        keadaan: sistem yang dimuat, benda tambahan di EBS, pelari langkah (GLX.run), meluncur, sandar
     simpanan  RS.gx = {sis, ras, sel (tantangan selesai), pindai (planet), up (peningkatan), rudal, bb (Sel Bintang), lam (lambung), kunjung}
     pelari    memakai langkah EBL milik Ekspedisi Bintang. EB.st dibiarkan kosong supaya detak bab Ekspedisi diam.
     kait      ebSektor (pasang isi sistem), ebMenu, ebUlang, ebKalah, ebSiapkan, say (pintu masuk), konserTick (detak)
   ===================================================================== */
const GLX={sis:null,obj:[],suar:[],pl:[],ras:[],run:null,ch:null,lid:5000,pandu:null,sandar:0,sd:null,acara:90,pinO:null,pinT:0,rcd0:0,pcd0:0,lam0:0,U:null,ua:null,uaL:[],tamu:null,tamuT:20,pergi:[],pesta:0,uiT:0,dekat:null,aksi:null};
const gxData=()=>{const D=RS.gx||(RS.gx={});for(const[k,v]of Object.entries({sis:'utopia',ras:{bumi:1},sel:{},pindai:{},up:{l:0,m:0,s:0,r:0,b:0},rudal:32,bb:4,lam:1,kenal:0,kunjung:{}}))if(D[k]===undefined)D[k]=JSON.parse(JSON.stringify(v));return D};
const gxRmax=D=>32+16*D.up.r,gxBmax=D=>4+2*D.up.b;
const gxBuka=id=>!GXS[id].syarat||((RS.eb||{}).b||0)>=EBBAB.length;
const gxRasSemua=['lumora','kroma','sayap','fajar'];
const _gx1=new THREE.Vector3(),_gx2=new THREE.Vector3(),_gx3=new THREE.Vector3(),_gxo=new THREE.Object3D();
const gxSudut=a=>Math.atan2(Math.sin(a),Math.cos(a));
const gxKm=d=>d>1000?(d/1000).toFixed(1)+' km':Math.round(d)+' m';
const gxMusuhDekat=(r=3200)=>EB.M.some(e=>!e.mati&&!e.J.diam&&e.j!=='torpedo'&&e.p.distanceTo(EB.p)<r);
const GXUP=[{k:'l',ik:'🛡️',n:'Pelat Lambung Kencana',des:'lambung +12%'},{k:'m',ik:'🔥',n:'Lensa Meriam Kroma',des:'meriam +10%'},{k:'s',ik:'🔰',n:'Inti Perisai Lumora',des:'perisai siap 3 detik lebih cepat'},{k:'r',ik:'🚀',n:'Gudang Rudal Sayapura',des:'+16 rudal'},{k:'b',ik:'✨',n:'Tangki Sel Bintang',des:'+2 Sel Bintang'}],GXH=[300,700,1200];
const GXDATANG={
 lumora:[{t:'radio',s:'lumora',x:'<em>(cahaya biru lembut)</em> Kapal asing… kamu datang dari Utopia? Bangsa Lumora sedang dalam bahaya. Datanglah ke <b>suar emas</b> di dekat kota kami.'}],
 kromaris:[{t:'radio',s:'kroma',x:'Hmmm… tamu. Sudah lama tidak ada tamu. Kami bangsa <b>Kroma</b>. Hati-hati dengan bebatuan di Sabuk Kencana.'}],
 sayapura:[{t:'radio',s:'sayap',x:'Kraaa! Kapalmu besar sekali! Kami bangsa <b>Sayapura</b>. Kalau kamu pemberani, cari aku di <b>suar emas</b>.'}],
 proxima:[{t:'radio',s:'lintang',x:'Kita kembali ke <b>Proxima Centauri</b>. Sisa armada Nox masih bersembunyi di sini. Hati-hati.'}],
 noxara:[{t:'radio',s:'fajar',x:'Jangan tembak… kami <b>Nox Fajar</b>. Kami sudah bebas dari Benteng Induk. Temui aku, Vela, di <b>suar emas</b>.'}],
 surya:[{t:'radio',s:'lintang',x:'Tata Surya, rumah kita. Coba pindai planet-planetnya: dekati sampai pemindai bekerja sendiri.'}]};
const GX_INTRO=[
 {t:'radio',s:'bahari',x:'Awak Nusantara! Kita menerima <b>sinyal damai</b> dari luar tata surya. Asalnya dari sebuah stasiun bernama <b>Utopia</b>.'},
 {t:'radio',s:'lintang',x:'Utopia artinya tempat yang sempurna, seperti surga. Kabarnya semua bangsa antariksa yang ingin berdamai berkumpul di sana.'},
 {t:'radio',s:'damar',x:'Mesin Lompat Bintang siap. Satu lompatan memakai satu <b>Sel Bintang</b>, dan kita punya empat. Isi lagi di Utopia, ya!'},
 {t:'tunggu',T:2.5},{t:'gxlompat',ke:'utopia',bb:1},{t:'tiba',T:7,teks:'Stasiun Utopia'},
 {t:'radio',s:'utari',x:'Selamat datang di <b>Utopia</b>, pengelana dari Bumi! Aku UTARI, pemandu stasiun ini. Di sini semua persediaan tersedia untuk siapa pun yang datang dengan damai.'},
 {t:'radio',s:'utari',x:'Dekati stasiun lalu tekan <b>SANDAR</b>. Kamu bisa mengisi persediaan, membeli peningkatan, dan membuka <b>Peta Galaksi</b>.'},
 {t:'radio',s:'utari',x:'Sayangnya dermaga kapal induk masih sepi. Bangsa Lumora, Kroma, Sayapura, dan Nox Fajar sedang kesulitan. Kalau kamu menolong mereka, kapal induk mereka akan datang ke sini.'}];

/* ---------- langkah tambahan: lompat ke sistem galaksi ---------- */
EBL.gxlompat={mulai(s){const D=gxData();s.T=s.T||5;s.sek='gx_'+s.ke;if(s.bb)D.bb=Math.max(0,D.bb-s.bb);GLX.pandu=null;EB.titik=null;return EBL.lompat.mulai(s)},tick:(s,dt)=>EBL.lompat.tick(s,dt),
 akhir(s){EBL.lompat.akhir(s);if(EB.sek&&EB.sek.W.batu)ebAsteroid(EB.sek.W.batu);const D=gxData();D.sis=s.ke;rsave(true);EB.v0=150;EB.v=150;const w=!D.kunjung[s.ke]&&GXDATANG[s.ke];D.kunjung[s.ke]=1;if(w&&GLX.run)GLX.run.L.splice(GLX.run.i+2,0,...w)}};

/* ---------- pelari langkah ---------- */
function gxJalankan(L,selesai){GLX.run={L:L.slice(),i:-1,selesai};gxLangkah()}
function gxLangkah(){const r=GLX.run;if(!r)return;for(;;){r.i++;const s=r.L[r.i];if(!s){GLX.run=null;r.selesai&&r.selesai();return}EB.li=++GLX.lid;EB.stT=0;r.s=s;if(EBL[s.t].mulai(s)===true)continue;return}}
function gxRunTick(dt){const r=GLX.run;if(!r||!r.s||EB.kalah)return;EB.stT+=dt;const s=r.s,H=EBL[s.t];if(H.tick&&H.tick(s,dt)){H.akhir&&H.akhir(s);if(GLX.run===r)gxLangkah()}}

/* ---------- memasang isi sistem ---------- */
function gxLepasObj(){[...GLX.obj,...GLX.suar.map(s=>s.g),...GLX.ras.map(r=>r.g),...GLX.pergi.map(p=>p.g)].forEach(g=>EBS.remove(g));if(GLX.tamu)EBS.remove(GLX.tamu.g);GLX.obj=[];GLX.suar=[];GLX.ras=[];GLX.pergi=[];GLX.tamu=null;GLX.U=null;GLX.pl=[];GLX.pinO=null;GLX.pinT=0}
function gxPasang(W){gxLepasObj();const id=W.gx,S=GXS[id],D=gxData();GLX.sis=id;GLX.pl=EB.sek?EB.sek.P.slice():[];
 if(S.stasiun){const U=gxUtopiaO();U.position.set(...S.stasiun);EBS.add(U);GLX.obj.push(U);GLX.U=U;
  gxRasSemua.forEach((r,i)=>{if(!D.ras[r])return;const g=gxKapalO(r),a=GXU.dok[i+1],o=GXU.r+g.userData.r+120;g.position.set(Math.cos(a)*o,r==='lumora'?120:0,Math.sin(a)*o).add(U.position);g.rotation.set(0,-a,0);EBS.add(g);GLX.obj.push(g)});
  const n=14+gxRasSemua.filter(r=>D.ras[r]).length*7;if(!GLX.ua){GLX.ua=new THREE.InstancedMesh(gxUlangAlikG(),gxBahan(),44);GLX.ua.frustumCulled=false;const r=ACAK(12);GLX.uaL=[...Array(44)].map((_,i)=>({R:1300+r()*2600,y:-900+r()*1900,w:(.03+r()*.05)*(r()<.5?1:-1),ph:r()*6.3,k:.2+r()*.5}))}GLX.ua.count=n;EBS.add(GLX.ua);GLX.obj.push(GLX.ua);GLX.tamuT=12;
  if(D.damai&&!D.pesta)GLX.pesta=14}
 for(const r in GXR){const R_=GXR[r];if(R_.sis!==id||D.ras[r]||!gxBuka(id))continue;const c=GXTS[R_.tt],g=gxKapalO(r);g.position.set(c.b[0]+1200,c.b[1]+350,c.b[2]+900);g.rotation.set(0,-.6,0);EBS.add(g);GLX.ras.push({r,g,y:g.position.y})}
 if(gxBuka(id))(GXT[id]||[]).forEach(c=>{const g=gxSuar(c.ras?0xffc04a:0x5fe0ff);g.position.set(...c.b);EBS.add(g);GLX.suar.push({c,g})});gxSuarSet();
 $('ebBab').textContent=S.ik+' '+S.n;EB.titik=null;EB.tugas='';GLX.acara=70+Math.random()*50}
function gxSuarSet(){const D=gxData();GLX.suar.forEach(({c,g})=>{const sel=D.sel[c.id];g.visible=!(sel&&!c.ulang)&&!(GLX.ch===c);const u=g.userData;const w=sel?0x7dff9a:c.ras?0xffc04a:0x5fe0ff;u.m.color.setHex(w);u.s.material.color.setHex(w);u.t.material.color.setHex(w)})}
function gxLepas(){const D=gxData();if(EB.lmax)D.lam=Math.max(.25,EB.lambung/EB.lmax);if(GLX.sis)D.sis=GLX.sis;gxLepasObj();EB.gx=false;GLX.run=null;GLX.ch=null;GLX.pandu=null;GLX.sandar=0;delete EB.v0;EBWR.visible=false;document.body.classList.remove('gxm');const s=$('ebR')&&$('ebR').querySelector('span');if(s)s.textContent='RUDAL';EB.rcd=0;rsave(true)}

/* ---------- mulai dan keluar ---------- */
function gxMulai(){if(!KI.siap||!KI.G){toast('Kapal Nusantara belum siap','Dekati kapalnya dulu');return}if(B||DRIVE||FLY){toast('Selesaikan dulu yang sedang berjalan','');return}if(KI.km)kiLepasKemudi();if(KI.gun>=0)kiTurun();if(typeof lepasTombol==='function')lepasTombol();SFX.magic();
 gelapkan(()=>{try{gxSiapkan()}catch(e){console.error(e);gxLepas();EB.on=false;document.body.classList.remove('ebm');toast('Jelajah Galaksi gagal dimuat','Coba lagi sebentar lagi')}},500)}
function gxTerapkan(){const D=gxData(),n=Math.min((RS.eb||{}).b||0,8),h=EB.lmax?EB.lambung/EB.lmax:1;EB.lmax=Math.round(1000*(1+.08*n)*(1+.12*D.up.l));EB.lambung=h*EB.lmax;EB.kuat=(1+.05*n)*(1+.1*D.up.m)}
function gxSiapkan(){const D=gxData();ebBersih();EB.gx=true;Object.assign(GLX,{run:null,ch:null,pandu:null,sandar:0,pergi:[],pesta:0});EB.bab=-1;EB.L=[];EB.st=null;EB.li=++GLX.lid;
 EB.lmax=1000;EB.lambung=1000*Math.max(.25,D.lam);gxTerapkan();EB.inti=.3;EB.energi=1;EB.skor=0;EB.jatuh=0;EB.p.set(0,0,0);EB.Y=0;EB.P=0;EB.v0=150;EB.v=150;EB.laju=0;EB.yr=EB.pr=EB.roll=0;EB.q.identity();EB.qv.identity();EB.kmS=0;EB.ky=EB.kp=0;EB.aman=3;EB.hint=14;EB.rcd=EB.pcd=0;
 const awal=!D.kenal;let id=awal?'surya':D.sis;if(!GXS[id]||!gxBuka(id))id='utopia';D.kunjung[id]=1;ebSektor(EBSK['gx_'+id]);EB.on=true;document.body.classList.add('ebm','gxm');ebNol();EB.musik='antariksa';
 if(awal)gxJalankan(GX_INTRO,()=>{D.kenal=1;rsave(true)});else ebPesan('ai',`Selamat datang kembali di <b>${GXS[id].n}</b>. Tekan <b>🧭</b> untuk navigasi atau <b>☰</b> untuk menu.`,4)}

/* ---------- tantangan ---------- */
function gxTantangan(c,langsung){if(GLX.run){toast('Selesaikan dulu tugas yang sedang berjalan','');return}const D=gxData(),sel=D.sel[c.id],k=sel?Math.round(c.k*.4):c.k,x=sel?Math.round(c.x*.4):c.x;
 const go=()=>{GLX.ch=c;GLX.chP=EB.p.clone();GLX.chY=EB.Y;GLX.pandu=null;EB.titik=null;EB.musik='antariksa';gxSuarSet();gxJalankan(c.L,()=>gxSelesai(c))};if(langsung)return go();
 say(`${c.ik} ${c.n}`,`${c.des}<br><br>Hadiah: <b>🪙 ${k}</b> dan <b>${x} XP</b>${c.ras&&!D.ras[c.ras]?`<br>🕊️ Bangsa <b>${GXR[c.ras].n}</b> akan bergabung dengan Utopia.`:''}${sel?'<br><small>✅ Sudah pernah selesai. Hadiahnya lebih kecil kalau diulang.</small>':''}`,[{t:'▶️ Mulai',f:go,p:1},{t:'Nanti dulu'}])}
function gxSelesai(c){const D=gxData(),baru=!D.sel[c.id],h=EB.lambung/EB.lmax,b=h>=.7?3:h>=.4?2:1;D.sel[c.id]=Math.max(D.sel[c.id]||0,b);const k=baru?c.k:Math.round(c.k*.4),x=baru?c.x:Math.round(c.x*.4);addKoin(k,true);gainXP(x,true);
 let tb='';if(c.ras&&!D.ras[c.ras]){D.ras[c.ras]=1;const R_=GXR[c.ras];tb=`<br><br>🕊️ <b>Bangsa ${R_.n} bergabung dengan Utopia!</b> Kapal induk <b>${R_.kapal}</b> berangkat ke Stasiun Utopia. Kunjungi mereka di sana.`;
  const q=GLX.ras.find(z=>z.r===c.ras);if(q){GLX.ras=GLX.ras.filter(z=>z!==q);GLX.pergi.push({g:q.g,t:0})}
  if(gxRasSemua.every(r=>D.ras[r])&&!D.damai){D.damai=1;tb+='<br><br>🎉 <b>Semua bangsa sudah bersatu!</b> Datanglah ke Utopia untuk <b>Pesta Perdamaian</b>.'}}
 D.lam=h;rsave(true);hudR();SFX.win();GLX.ch=null;EB.musik='antariksa';gxSuarSet();
 setTimeout(()=>{if(!EB.on||!EB.gx)return;say(`🏁 ${c.ik} ${c.n} selesai`,`${'⭐'.repeat(b)}${'☆'.repeat(3-b)}<br>Lambung tersisa <b>${Math.round(h*100)}%</b>. Hadiah: <b>🪙 ${k}</b> dan <b>${x} XP</b>.${tb}`,[{t:'Lanjut menjelajah 🚀',p:1}])},1400)}
function gxAcara(){const S=GLX.sis,nox=S==='proxima'||(S==='noxara'&&!gxData().ras.fajar),f=ebMaju(_gx1),r=Math.random();let L,n;
 if(r<.62){n=3+Math.floor(Math.random()*3);const sapa=nox?'<em>…NOX… tidak akan… menyerah…</em>':['Serahkan muatanmu, kapal besar!','Ha! Kapal sebesar itu pasti penuh harta!','Jalur ini milik Bajak Hampa!'][Math.floor(Math.random()*3)];
  L=[{t:'radio',s:nox?'nox':'bajak',x:sapa},{t:'musuh',g:[[nox?'pemburu':'bajak',n,{dari:'depan'}]],tugas:nox?'Usir sisa Nox':'Usir Bajak Hampa',hp:0},{t:'radio',s:'arunika',x:'Mereka kabur! Kita dapat sedikit muatan yang mereka tinggalkan.'}]}
 else{const P=[0,1,2].map(i=>EB.p.clone().addScaledVector(f,1800+i*1300).add(_gx2.set(serak(700),serak(350),serak(700))).toArray());L=[{t:'radio',s:'ai',x:'📡 Ada <b>kristal energi</b> yang hanyut di dekat kita.'},{t:'kumpul',L:P,tugas:'Kumpulkan kristal yang hanyut'}]}
 GLX.ch=null;gxJalankan(L,()=>{addKoin(45,true);gainXP(60,true);rsave(true);hudR();ebPesan('ai','🪙 <b>+45 koin</b> dan <b>60 XP</b>.',2.5)});if(GLX.run)GLX.run.acara=1}
// tugas acak di jalan (kristal hanyut, bajak) tidak menghalangi mendarat di planet, asal tidak ada musuh di dekat kapal
const gxSibuk=()=>!!GLX.run&&!(GLX.run.acara&&!gxMusuhDekat());
function gxBatal(){ebBersih();GLX.run=null;GLX.ch=null;EB.musik='antariksa';gxSuarSet();ebPesan('ai','Tantangan dibatalkan. Kamu bisa mencobanya lagi kapan saja.',3)}

/* ---------- kalah, ulang, ditarik ---------- */
function gxKalah(){EB.kalah=true;EB.diam=true;GLX.pandu=null;let n=0;const t=setInterval(()=>{if(!EB.on||++n>9){clearInterval(t);return}const v=ebDunia(serak(60),10+Math.random()*30,serak(140),new THREE.Vector3());ebLedak(v.x,v.y,v.z,18+Math.random()*14)},200);bunyi('kalah',{v:.6});
 setTimeout(()=>{if(!EB.on)return;say('💥 Nusantara rusak berat','Lambung kapal terlalu banyak terkena tembakan.<br><small>Tip: nyalakan PERISAI saat musuh menembak sinar berat, dan isi persediaan di Utopia sebelum tantangan sulit.</small>',[{t:GLX.ch?'🔁 Coba lagi tantangan':'🔁 Perbaiki darurat dan lanjutkan',f:gxUlang,p:1},{t:'🛟 Ditarik ke Utopia',f:gxTarik},{t:'🏠 Pulang ke Bumi',f:ebKeluar}])},2200)}
function gxUlang(){const c=GLX.ch;ebBersih();GLX.run=null;GLX.ch=null;GLX.pandu=null;EB.lambung=c?EB.lmax:Math.max(EB.lambung,EB.lmax*.5);EB.aman=3;EB.v=150;EB.v0=150;EB.kmS=0;EB.inti=Math.max(EB.inti,.3);EB.musik='antariksa';if(c){if(GLX.chP){EB.p.copy(GLX.chP);EB.Y=GLX.chY||0;EB.P=0}gxTantangan(c,true)}else gxSuarSet()}
function gxTarik(){ebBersih();GLX.run=null;GLX.ch=null;GLX.pandu=null;EB.lambung=EB.lmax*.35;EB.aman=3;EB.v0=150;EB.v=150;EB.kmS=0;gxSuarSet();
 if(GLX.sis==='utopia'){EB.p.set(0,0,0);EB.Y=EB.P=0;ebPesan('utari','Kapal tarik Utopia membawa Nusantara kembali. <b>Sandar</b> untuk memperbaiki lambung, gratis.',4);return}
 gxJalankan([{t:'radio',s:'utari',x:'Panggilan darurat diterima! Kapal tarik Utopia membuka lorong lompat untukmu.'},{t:'gxlompat',ke:'utopia'},{t:'tiba',T:5,teks:'Stasiun Utopia'},{t:'radio',s:'utari',x:'Selamat datang kembali. <b>Sandar</b> di Utopia untuk memperbaiki lambung, gratis.'}])}
function gxTarikTanya(){say('🛟 Panggilan darurat','Kapal tarik Utopia akan membawa Nusantara ke Utopia tanpa memakai Sel Bintang. Tantangan yang sedang berjalan akan dibatalkan.',[{t:'🛟 Panggil kapal tarik',f:gxTarik,p:1},{t:'Batal'}])}

/* ---------- menu, navigasi, peta galaksi ---------- */
function gxStatus(){const D=gxData(),h=EB.lambung/EB.lmax,S=GXS[GLX.sis],T=(GXT[GLX.sis]||[]),sel=T.filter(c=>D.sel[c.id]).length,pl=GLX.pl.filter(g=>g.userData.o.fk),pd=pl.filter(g=>D.pindai[g.userData.o.id]).length,ras=['bumi',...gxRasSemua].filter(r=>D.ras[r]);
 return`🛡️ Lambung <b>${Math.round(h*100)}%</b> · 🚀 Rudal <b>${D.rudal}/${gxRmax(D)}</b> · ✨ Sel Bintang <b>${D.bb}/${gxBmax(D)}</b><br>🎯 Tantangan di sini: <b>${sel}/${T.length}</b> · 📡 Planet dipindai: <b>${pd}/${pl.length}</b><br>🕊️ Bangsa di Utopia: ${ras.map(r=>GXR[r].ik).join(' ')} <b>(${ras.length}/5)</b>${S.aman?'<br><small>🏛️ Nebula Nirwana aman, tidak ada pertempuran.</small>':''}`}
function gxMenu(){if(GLX.sandar===2)return gxMenuUtopia();if(GLX.sandar)return;const S=GXS[GLX.sis],o=[{t:'▶️ Lanjutkan',p:1},{t:'🧭 Navigasi',f:gxNavigasi},{t:'🌌 Peta Galaksi',f:()=>gxPeta()}];if(GLX.ch)o.push({t:'🏳️ Batalkan tantangan',f:gxBatal});else if(GLX.run&&GLX.run.acara)o.push({t:'🏳️ Lewati tugas ini',f:gxBatal});if(GLX.sis!=='utopia')o.push({t:'🛟 Panggilan darurat ke Utopia',f:gxTarikTanya});o.push({t:'🏠 Pulang ke Bumi',f:ebKeluar});
 say(`🌌 Jelajah Galaksi · ${S.ik} ${S.n}`,gxStatus()+(EB.tugas?`<br>Tugas: <b>${EB.tugas}</b>`:''),o)}
function gxTujuan(){const D=gxData(),L=[];if(GLX.U)L.push({n:'Stasiun Utopia',ik:'🏛️',p:GLX.U.position,r:3300});
 GLX.pl.forEach(g=>{const o=g.userData.o;if(!o.nm||!o.fk)return;L.push({n:o.nm,ik:D.pindai[o.id]?'✅':'📡',p:g.position,r:o.r*(o.cincin?2.4:1.25)+1500})});
 GLX.suar.forEach(({c,g})=>{if(!g.visible)return;L.push({n:c.n,ik:c.ik,p:g.position,r:0})});GLX.ras.forEach(({r,g})=>L.push({n:GXR[r].kapal,ik:GXR[r].ik,p:g.position,r:g.userData.r+900}));return L}
function gxNavigasi(){if(GLX.sandar)return;const L=gxTujuan().sort((a,b)=>a.p.distanceTo(EB.p)-b.p.distanceTo(EB.p)).slice(0,7);
 say('🧭 Navigasi',`Pilih tujuan. Penanda biru akan muncul di layar.<br><small>Tekan <b>⏩ MELUNCUR</b> untuk terbang cepat ke tujuan saat tidak ada musuh di dekat kapal.</small>`,[...L.map(t=>({t:`${t.ik} ${t.n} · ${gxKm(Math.max(0,t.p.distanceTo(EB.p)-t.r))}`,f:()=>gxArah(t)})),{t:'Batal'}])}
function gxArah(t){const d=_gx1.copy(EB.p).sub(t.p);if(d.lengthSq()<1)d.set(0,0,-1);EB.titik=t.r?t.p.clone().addScaledVector(d.normalize(),t.r):t.p.clone();EB.titikN=t.ik+' '+t.n;GLX.navN=t.n;ebPesan('ai',`🧭 Tujuan: <b>${t.n}</b>. Tekan <b>⏩ MELUNCUR</b> untuk sampai lebih cepat.`,3,1)}
function gxPeta(){if(GLX.run||gxMusuhDekat(4000)){toast('Belum bisa melompat','Selesaikan dulu tugas atau pertempuran');return}const D=gxData();
 let sv='<svg viewBox="0 0 300 220" style="width:100%;max-width:430px;display:block;margin:8px auto 4px;background:radial-gradient(circle at 50% 44%,#2a2050,#070c1e 70%);border-radius:14px">';const U=GXS.utopia.m;
 for(let i=0;i<60;i++){const x=(i*73)%300,y=(i*131)%220;sv+=`<circle cx="${x}" cy="${y}" r="${i%7?.6:1.1}" fill="#fff" opacity=".5"/>`}
 for(const id in GXS){if(id==='utopia')continue;const m=GXS[id].m;sv+=`<line x1="${U[0]}" y1="${U[1]}" x2="${m[0]}" y2="${m[1]}" stroke="${gxBuka(id)?'#5fe0ff':'#556'}" stroke-dasharray="4 4" opacity=".55"/>`}
 for(const id in GXS){const S=GXS[id],m=S.m,ini=id===GLX.sis,ras=Object.keys(GXR).find(r=>GXR[r].sis===id),ok=gxBuka(id);sv+=`${ini?`<circle cx="${m[0]}" cy="${m[1]}" r="13" fill="none" stroke="#ffd23f" stroke-width="2"/>`:''}<circle cx="${m[0]}" cy="${m[1]}" r="${id==='utopia'?9:7}" fill="${!ok?'#445':id==='utopia'?'#ffd88a':ras&&D.ras[ras]?'#7dff9a':'#8fe4ff'}"/><text x="${m[0]}" y="${m[1]+(m[1]>110?22:-14)}" fill="#fff" font-size="10" font-weight="800" text-anchor="middle" font-family="Nunito,sans-serif">${ok?S.ik+' '+S.n:'🔒 '+S.n}</text>`}
 sv+='</svg>';const o=[];for(const id in GXS){if(id===GLX.sis)continue;const S=GXS[id];o.push(gxBuka(id)?{t:`${S.ik} ${S.n} · ✨1`,f:()=>gxLompat(id)}:{t:`🔒 ${S.n} (selesaikan Ekspedisi Bintang)`,f:()=>gxPeta()})}
 if(D.bb<1&&GLX.sis!=='utopia')o.unshift({t:'🛟 Panggilan darurat ke Utopia (gratis)',f:gxTarik,p:1});o.push({t:'Kembali',f:GLX.sandar===2?gxMenuUtopia:null});
 say('🌌 Peta Galaksi',`Kamu di <b>${GXS[GLX.sis].ik} ${GXS[GLX.sis].n}</b>. Sel Bintang: <b>✨ ${D.bb}/${gxBmax(D)}</b> (satu lompatan memakai satu).${sv}<small>🟢 bangsa sudah bergabung · 🔵 belum · 🟡 Utopia</small>`,o)}
function gxLompat(id){const D=gxData(),S=GXS[id];if(D.bb<1){say('✨ Sel Bintang habis','Isi Sel Bintang di Utopia. Kalau jauh dari Utopia, pakai <b>panggilan darurat</b> dari menu.',[{t:'Oke',f:GLX.sandar===2?gxMenuUtopia:null,p:1}]);return}
 if(GLX.sandar)gxLepasSandar();GLX.ch=null;gxJalankan([{t:'radio',s:'damar',x:`Mesin Lompat Bintang menyala menuju <b>${S.n}</b>. Sel Bintang tersisa <b>${D.bb-1}</b>.`},{t:'tunggu',T:1.2},{t:'gxlompat',ke:id,bb:1},{t:'tiba',T:6,teks:S.ik+' '+S.n}])}

/* ---------- sandar di Utopia ---------- */
function gxDokPose(){const a=GXU.dok[0];return{p:new THREE.Vector3(Math.cos(a)*(GXU.r+215),-40,Math.sin(a)*(GXU.r+215)).add(GLX.U.position),Y:-a}}
function gxKameraDok(dt){const C=GLX.U.position,s=EB.p,a=GLX.sd.k=(GLX.sd.k||0)+dt*.06,dir=_gx1.copy(s).sub(C).setY(0).normalize(),tg=_gx2.set(-dir.z,0,dir.x);
 const o=_gx3.copy(s).addScaledVector(dir,1150).addScaledVector(tg,Math.sin(a)*650).add(_eb4.set(0,360+Math.sin(a*.7)*120,0));if(!GLX.sd.kam){EBK.position.copy(o);GLX.sd.kam=1}else EBK.position.lerp(o,1-Math.exp(-dt*2));EBK.up.set(0,1,0);EBK.lookAt(_eb1.copy(s).lerp(C,.3));if(EBK.fov!==58){EBK.fov=58;EBK.updateProjectionMatrix()}}
function gxSandar(){if(!GLX.U||GLX.sandar||GLX.run)return;GLX.pandu=null;EB.titik=null;EBWR.visible=false;const P=gxDokPose();GLX.sandar=1;GLX.sd={t:0,p0:EB.p.clone(),Y0:EB.Y,P0:EB.P,p1:P.p,Y1:P.Y};EB.diam=true;EB.v0=0;EB.sinema=gxKameraDok;bunyi('data',{v:.4});ebPesan('utari','Lengan dermaga siap. Nusantara dipandu masuk ke Dermaga Satu.',3,1)}
function gxBerangkat(){if(GLX.sandar!==2)return;const f=_gx1.set(Math.sin(EB.Y),0,Math.cos(EB.Y));GLX.sandar=3;GLX.sd={t:0,p0:EB.p.clone(),p1:EB.p.clone().addScaledVector(f,1900).add(_gx2.set(0,260,0)),Y0:EB.Y,k:GLX.sd&&GLX.sd.k,kam:1};bunyi('nyala',{v:.6});ebPesan('utari','Selamat jalan, Nusantara! Utopia selalu terbuka untukmu.',3,1)}
function gxLepasSandar(){GLX.sandar=0;EB.diam=false;EB.sinema=null;EB.v0=150;EB.v=110;EB.kmS=0;if(EBK.fov!==60){EBK.fov=60;EBK.updateProjectionMatrix()}}
function gxSandarTick(dt){const s=GLX.sd;s.t+=dt;const sm=u=>u*u*(3-2*u);
 if(GLX.sandar===1){const u=sm(Math.min(1,s.t/5));EB.p.lerpVectors(s.p0,s.p1,u);EB.Y=s.Y0+gxSudut(s.Y1-s.Y0)*u;EB.P=s.P0*(1-u);EB.v=0;if(s.t>=5){GLX.sandar=2;bunyi('benar',{v:.6});for(let i=0;i<8;i++){const v=ebDunia(serak(80),20,serak(150),new THREE.Vector3());ebFx(v.x,v.y,v.z,{t:.8,s:30,s1:6,c:0xffffff,c1:0x8fe4ff,a:1})}setTimeout(()=>{if(GLX.sandar===2&&EB.on)gxMenuUtopia()},400)}}
 else if(GLX.sandar===2){EB.p.copy(s.p1);EB.Y=s.Y1;EB.P=0;EB.v=0}
 else if(GLX.sandar===3){const u=sm(Math.min(1,s.t/3.5));EB.p.lerpVectors(s.p0,s.p1,u);EB.Y=s.Y0;EB.P=-.12*Math.sin(u*Math.PI);EB.v=0;if(s.t>=3.5)gxLepasSandar()}}
function gxMenuUtopia(){if(GLX.sandar!==2)return;const D=gxData(),rm=gxRmax(D),bm=gxBmax(D),h=EB.lambung/EB.lmax,perlu=h<.995||D.rudal<rm||D.bb<bm||EB.inti<1,n=['bumi',...gxRasSemua].filter(r=>D.ras[r]).length;
 const sapa=n>=5?'Utopia ramai sekali hari ini! Semua bangsa bersatu, terima kasih kepadamu.':n>1?'Kapal induk sahabat-sahabatmu sudah bersandar di sini.':'Dermaga kapal induk masih sepi. Tolong bangsa-bangsa lain supaya kapal mereka bisa datang.';
 say('🏛️ Stasiun Utopia',`<b>UTARI:</b> ${sapa}<br>${gxStatus()} · 🪙 Koin: <b>${RS.koin}</b>`,[{t:'🏙️ Masuk Kota Utopia',f:utMasuk,p:1},{t:perlu?'⛽ Isi semua persediaan':'✅ Persediaan sudah penuh',f:perlu?gxIsi:gxMenuUtopia},{t:'🛒 Pasar Utopia',f:gxPasar},{t:'🕊️ Dewan Perdamaian',f:gxDewan},{t:'🌌 Peta Galaksi',f:()=>gxPeta()},{t:'🚀 Berangkat',f:gxBerangkat},{t:'🏠 Pulang ke Bumi',f:ebKeluar}])}
function gxIsi(){const D=gxData();EB.lambung=EB.lmax;D.lam=1;D.rudal=gxRmax(D);D.bb=gxBmax(D);EB.inti=1;EB.energi=1;EB.rcd=0;rsave(true);bunyi('isi',{v:.8});bunyi('koin',{v:.4});
 for(let i=0;i<16;i++){const v=ebDunia(serak(70),20+Math.random()*30,serak(150),new THREE.Vector3());ebFx(v.x,v.y,v.z,{v:[0,30,0],t:1.2,s:18,s1:4,c:0xbffcff,c1:0x3fb0ff,a:1,k:2})}
 say('⛽ Persediaan terisi',`<b>UTARI:</b> Lambung sudah diperbaiki, gudang rudal penuh (<b>${D.rudal}</b>), Sel Bintang penuh (<b>${D.bb}</b>), dan Meriam Inti Bumi terisi. Semuanya gratis untuk sahabat perdamaian.`,[{t:'Terima kasih, UTARI 🙏',f:gxMenuUtopia,p:1}])}
function gxPasar(){const D=gxData();say('🛒 Pasar Utopia',`Pedagang dari semua bangsa menjual peningkatan untuk Nusantara.<br>🪙 Koin: <b>${RS.koin}</b>`,[...GXUP.map(u=>{const lv=D.up[u.k];return lv>=3?{t:`✅ ${u.ik} ${u.n} (tingkat penuh)`,f:gxPasar}:{t:`${u.ik} ${u.n} ${lv+1} · ${u.des} · 🪙${GXH[lv]}`,f:()=>gxBeli(u)}}),{t:'Kembali',f:gxMenuUtopia}])}
function gxBeli(u){const D=gxData(),lv=D.up[u.k],h=GXH[lv];if(lv>=3)return gxPasar();if(RS.koin<h){SFX.fail&&SFX.fail();toast('Koin belum cukup',`${u.n} butuh 🪙${h}`);return gxPasar()}RS.koin-=h;D.up[u.k]=lv+1;gxTerapkan();if(u.k==='r')D.rudal+=16;if(u.k==='b')D.bb+=2;rsave(true);hudR();bunyi('koin',{v:.6});toast(`${u.ik} ${u.n} tingkat ${lv+1} terpasang`,u.des);gxPasar()}
function gxDewan(){const D=gxData();const isi=['bumi',...gxRasSemua].map(r=>{const R_=GXR[r];if(D.ras[r])return`✅ ${R_.ik} <b>${R_.n}</b>: ${R_.des}`;if(!gxBuka(R_.sis))return`🔒 ${R_.ik} <b>${R_.n}</b>: bisa ditemui setelah Ekspedisi Bintang selesai.`;return`🔭 ${R_.ik} <b>${R_.n}</b>: belum bergabung. Tolong mereka di <b>${GXS[R_.sis].ik} ${GXS[R_.sis].n}</b> lewat tantangan <b>${GXTS[R_.tt].n}</b>.`}).join('<br>');
 say('🕊️ Dewan Perdamaian Utopia',`Di Utopia, setiap bangsa yang mau berdamai punya kursi yang sama.<br><br>${isi}${D.damai?'<br><br>🎉 <b>Semua bangsa sudah bersatu di Utopia!</b>':''}`,[{t:'Kembali',f:gxMenuUtopia,p:1}])}

/* ---------- detak ---------- */
function gxTick(dt){if(!EB.gx){if(!EB.on&&started&&playing&&RS.gxBaru!==1&&KI.siap){RS.gxBaru=1;rsave();if(RS.intro&&RS.lv>1)POPS.push(()=>say('🌌 BARU! Jelajah Galaksi','Nusantara sekarang bisa <b>menjelajah antariksa dengan bebas</b>: tujuh sistem bintang, planet untuk dipindai, banyak tantangan, dan <b>Stasiun Utopia</b>, tempat semua bangsa yang berdamai berkumpul dan semua persediaan tersedia.<br>Naik ke Nusantara, lalu temui <b>Laksamana Bahari</b> atau tekan <b>ANTARIKSA</b> di Pusat Kendali.',[{t:'Ayo jelajahi! 🌌',p:1}]))}return}
 if(!EB.on){gxLepas();return}const D=gxData(),jalan=playing&&!dlgOpen&&!PANEL,d=jalan?dt:0;GLX.t=(GLX.t||0)+d;
 gxBendaTick(d);if(jalan){gxRunTick(d);
  // persediaan: rudal terpakai, perisai lebih cepat siap, lambung pulih sendiri hanya sampai 60%
  if(EB.rcd>7&&EB.rcd<=8.01&&GLX.rcd0<7)D.rudal=Math.max(0,D.rudal-8);if(D.rudal<8&&EB.rcd<1e3)EB.rcd=1e4;else if(D.rudal>=8&&EB.rcd>1e3)EB.rcd=0;GLX.rcd0=EB.rcd;
  if(D.up.s&&EB.pcd>14.5&&GLX.pcd0<14.5)EB.pcd=15-3*D.up.s;GLX.pcd0=EB.pcd;
  {const inc=EB.lambung-GLX.lam0;if(!EB.M.length&&inc>0&&inc<=EB.lmax*.02*dt+1&&GLX.lam0>=EB.lmax*.6&&!GLX.sandar)EB.lambung=GLX.lam0}
  if(GLX.sandar)gxSandarTick(d);else{gxPanduTick(d);gxTabrakTick();gxPindaiTick(d);
   if(!GXS[GLX.sis].aman&&!GLX.run&&!GLX.pandu&&!EB.diam&&(GLX.acara-=d)<=0){GLX.acara=100+Math.random()*90;gxAcara()}
   if(EB.titik&&!GLX.run&&EB.p.distanceTo(EB.titik)<650){ebPesan('ai',`📍 Tiba di <b>${GLX.navN||'tujuan'}</b>.`,2);EB.titik=null}
   if(!GLX.run&&!EB.diam)EB.tugas=EB.titik?'Terbang ke '+(GLX.navN||'tujuan'):'Jelajahi '+GXS[GLX.sis].n;
   if(GLX.pesta>0)gxPestaTick(d)}}
 GLX.lam0=EB.lambung;gxLabelGambar();if((GLX.uiT-=dt)<=0){GLX.uiT=.15;gxUI()}}
function gxBendaTick(d){const t=GLX.t,U=GLX.U;
 if(U){U.userData.a.rotation.y+=d*.05;U.userData.c.rotation.y-=d*.07;U.userData.sA.material.opacity=.75+.25*Math.sin(t*2.2);gxKacaM().uniforms.t.value=t;
  if(GLX.ua){for(let i=0;i<GLX.ua.count;i++){const q=GLX.uaL[i],a=q.ph+t*q.w,x=Math.cos(a)*q.R,z=Math.sin(a)*q.R,y=q.y+Math.sin(a*2+q.ph)*q.k*300;_gxo.position.set(x,y,z).add(U.position);_gx1.set(-Math.sin(a)*Math.sign(q.w),0,Math.cos(a)*Math.sign(q.w)).add(_gxo.position);_gxo.lookAt(_gx1);_gxo.scale.setScalar(1.6);_gxo.updateMatrix();GLX.ua.setMatrixAt(i,_gxo.matrix)}GLX.ua.instanceMatrix.needsUpdate=true}
  // tamu: kapal induk sahabat datang dan pergi lewat lorong lompat
  const D=gxData(),ras=gxRasSemua.filter(r=>D.ras[r]);if(!GLX.tamu&&ras.length&&(GLX.tamuT-=d)<=0){GLX.tamuT=35+Math.random()*30;const r=ras[Math.floor(Math.random()*ras.length)],g=new THREE.Mesh(GXK[r].G(),gxBahan()),a=Math.random()*6.283,_s=g.scale.setScalar(1.6),A=new THREE.Vector3(Math.cos(a)*11000,serak(1500),Math.sin(a)*11000).add(U.position),Bv=new THREE.Vector3(Math.cos(a+2.4)*11000,serak(1500),Math.sin(a+2.4)*11000).add(U.position);g.position.copy(A);g.lookAt(Bv);EBS.add(g);GLX.tamu={g,A,B:Bv,t:0,T:46};gxKilat(A,r)}
  if(GLX.tamu){const m=GLX.tamu;m.t+=d;const u=m.t/m.T;m.g.position.lerpVectors(m.A,m.B,u);if(m.t>=m.T){gxKilat(m.B,'x');EBS.remove(m.g);GLX.tamu=null}}}
 GLX.suar.forEach(({g})=>{if(!g.visible)return;const u=g.userData;u.a.rotation.y+=d*.8;u.b.rotation.z+=d*.6;u.s.material.opacity=.6+.3*Math.sin(GLX.t*3)});
 GLX.ras.forEach(q=>{q.g.position.y=q.y+Math.sin(GLX.t*.4)*40;q.g.rotation.y+=d*.02});
 GLX.pergi=GLX.pergi.filter(q=>{q.t+=d;q.g.translateZ(q.t*q.t*90*d);q.g.translateY(q.t*30*d);if(q.t>4.5){gxKilat(q.g.position,'x');EBS.remove(q.g);return false}return true})}
function gxKilat(v,r){ebFx(v.x,v.y,v.z,{t:.9,s:300,s1:1400,c:0xffffff,c1:r==='lumora'?0x5fe8ff:r==='kroma'?0xff8ab0:r==='fajar'?0xffa050:0x8fd8ff,a:1.2,k:1});ebLampu(v,0xbfe8ff,2200,.8)}
function gxPanduTick(d){const P=GLX.pandu;if(!P)return;if(gxMusuhDekat(3000)){GLX.pandu=null;EB.diam=false;EB.v0=150;EBWR.visible=false;ebPesan('arunika','⚠️ Musuh di dekat kita! Meluncur dihentikan.',2.5,1);return}
 const dist=EB.p.distanceTo(P.ke),dir=_gx1.copy(P.ke).sub(EB.p).normalize(),Yt=Math.atan2(dir.x,dir.z),Pt=Math.max(-1.1,Math.min(1.1,-Math.asin(Math.max(-1,Math.min(1,dir.y)))));EB.Y+=gxSudut(Yt-EB.Y)*Math.min(1,d*2.2);EB.P+=(Pt-EB.P)*Math.min(1,d*2.2);
 EB.v0=Math.max(150,Math.min(4200,(dist-500)*.75));EBWR.visible=EB.v>600;if(EBWR.visible){EBWR.position.copy(EB.p).addScaledVector(ebMaju(_gx2),1500);EBWR.quaternion.copy(EB.q);EBWR.material.uniforms.t.value=EB.t;EBWR.material.uniforms.o.value=Math.min(.45,(EB.v-600)/5000)}EB.mesin=2;
 if(dist<700+EB.v*.5||(P.t=(P.t||0)+d)>40){GLX.pandu=null;EB.diam=false;EB.v0=150;EBWR.visible=false;bunyi('lenyap',{v:.4})}}
function gxPandu(){if(!EB.titik||GLX.pandu||EB.diam||GLX.sandar)return;if(GLX.run&&!(GLX.run.s&&GLX.run.s.t==='terbang')){toast('Belum bisa meluncur','Selesaikan dulu tugasnya');return}if(gxMusuhDekat(3000)){toast('Belum bisa meluncur','Ada musuh di dekat kapal');return}
 GLX.pandu={ke:EB.titik.clone()};EB.diam=true;ebNol();bunyi('nyala',{v:.6});ebPesan('ai','⏩ Mesin luncur menyala.',1.6,1)}
function gxTabrakTick(){const p=EB.p;for(const g of GLX.pl){const o=g.userData.o,c=g.position,R_=o.r+180,dx=p.x-c.x,dy=p.y-c.y,dz=p.z-c.z,q=dx*dx+dy*dy+dz*dz;if(q<R_*R_){const l=Math.sqrt(q)||1;p.set(c.x+dx/l*R_,c.y+dy/l*R_,c.z+dz/l*R_);EB.v*=.5;if(GLX.pandu){GLX.pandu=null;EB.diam=false;EB.v0=150;EBWR.visible=false}if(!(GLX.tbT>EB.t)){GLX.tbT=EB.t+4;ebPesan('ai','⚠️ Terlalu dekat dengan permukaan '+(o.nm||'planet')+'! Naikkan haluan.',2.2,1)}}}
 const U=GLX.U;if(!U)return;const l=_gx1.copy(p).sub(U.position),h=Math.hypot(l.x,l.z);
 if(h<560&&l.y>-1500&&l.y<720){const k=560/(h||1);p.x=U.position.x+l.x*k;p.z=U.position.z+l.z*k;EB.v*=.6}
 for(const o of[GXU.cA,GXU.cB]){const a=h-o.R,b=l.y-o.y,q=Math.hypot(a,b),m=o.t+80;if(q<m){const k=m/(q||1);const nh=o.R+a*k,ny=o.y+b*k;p.x=U.position.x+l.x/(h||1)*nh;p.z=U.position.z+l.z/(h||1)*nh;p.y=U.position.y+ny;EB.v*=.6}}}
function gxPindaiTick(d){const D=gxData();let o=null;for(const g of GLX.pl){const q=g.userData.o;if(!q.fk||D.pindai[q.id])continue;if(EB.p.distanceTo(g.position)<q.r*(q.cincin?2.5:1.35)+2300){o=q;break}}
 if(o!==GLX.pinO){GLX.pinO=o;GLX.pinT=0}if(!o)return;GLX.pinT+=d/6;if(GLX.pinT>=1){D.pindai[o.id]=1;GLX.pinO=null;GLX.pinT=0;addKoin(60,true);gainXP(80,true);rsave(true);hudR();bunyi('benar',{v:.6});ebPesan('lintang',`📡 <b>Data ${o.nm} tersimpan!</b> ${o.fk} <b>+60 koin</b>`,9)}}
function gxPestaTick(d){const D=gxData();if(!GLX.U||GLX.sandar)return;if(!GLX.pstM){GLX.pstM=1;ebPesan('utari','🎉 Semua bangsa sudah berkumpul! Hari ini Utopia merayakan <b>Pesta Perdamaian</b>!',5,1);ebPesan('lumora','<em>(cahaya pelangi)</em> Terima kasih, sahabat dari Bumi.',3);ebPesan('kroma','Hmmm… ini hari terindah dalam tiga ratus tahun hidupku.',3);ebPesan('sayap','Kraaa! Ayo terbang bersama!',3);ebPesan('fajar','Untuk pertama kalinya, Nox merayakan sesuatu bersama bangsa lain.',4)}
 GLX.pesta-=d;if(Math.random()<d*5){const v=_gx1.set(serak(3500),600+Math.random()*2200,serak(3500)).add(GLX.U.position),c=[0xff5a8a,0xffd23f,0x5fe0ff,0x7dff9a,0xc080ff][Math.floor(Math.random()*5)];ebFx(v.x,v.y,v.z,{t:1.4,s:200,s1:900,c:0xffffff,c1:c,a:1.1,k:1});for(let i=0;i<10;i++)ebFx(v.x,v.y,v.z,{v:[serak(500),serak(500),serak(500)],t:1.6,s:60,s1:10,c,c1:0xffffff,a:1,k:2});bunyi('ledak',{v:.15,acak:.3})}
 if(GLX.pesta<=0){GLX.pesta=0;GLX.pstM=0;D.pesta=1;D.gelar=1;addKoin(1000,true);gainXP(1200,true);rsave(true);hudR();SFX.win();say('🎉 Pesta Perdamaian Utopia','Semua bangsa (Manusia Bumi, Lumora, Kroma, Sayapura, dan Nox Fajar) bersatu di Utopia berkat Nusantara.<br>Hadiah: <b>🪙 1000</b> dan <b>1200 XP</b>.<br><br>🎖️ Gelar baru: <b>Duta Utopia</b>!',[{t:'Hore! 🎉',p:1}])}}

/* ---------- layar: label, tombol, persediaan ---------- */
function gxLabelGambar(){if(EB.sinema&&!EB.sinemaHud)return;const g=EBCX,W=innerWidth,H=innerHeight,D=gxData();g.save();g.font='900 11.5px Nunito,sans-serif';g.textAlign='center';
 const tulis=(v,t,c,dy=0)=>{_gx1.copy(v).applyMatrix4(EBK.matrixWorldInverse);if(_gx1.z>-1)return;_gx2.copy(v).project(EBK);const x=(_gx2.x*.5+.5)*W,y=(-_gx2.y*.5+.5)*H+dy;if(x<-40||x>W+40||y<-20||y>H+20)return;g.fillStyle='rgba(8,20,44,.6)';const w=g.measureText(t).width+12;g.fillRect(x-w/2,y-9,w,17);g.fillStyle=c;g.fillText(t,x,y+4)};
 if(GLX.U)tulis(GLX.U.position,'🏛️ UTOPIA · '+gxKm(GLX.U.position.distanceTo(EB.p)),'#ffd88a',-40);
 GLX.pl.forEach(p=>{const o=p.userData.o;if(o.nm&&o.fk)tulis(p.position,(D.pindai[o.id]?'✅ ':'📡 ')+o.nm+' · '+gxKm(Math.max(0,p.position.distanceTo(EB.p)-o.r)),D.pindai[o.id]?'#b8f0c8':'#9fdcff')});
 if(!GLX.run)GLX.suar.forEach(({c,g:s})=>{if(s.visible)tulis(s.position,c.ik+' '+c.n+' · '+gxKm(s.position.distanceTo(EB.p)),c.ras?'#ffd23f':'#8fe4ff',-24)});
 GLX.ras.forEach(({r,g:s})=>tulis(s.position,GXR[r].ik+' '+GXR[r].kapal,'#ffffff',-30));g.restore()}
const gxUIel=(()=>{const e=document.createElement('div');e.id='gxU';e.innerHTML='<div id="gxSp"></div><button type="button" id="gxAk"></button><p id="gxPd"></p>';const s=document.createElement('style');
 s.textContent=`#gxU{display:none}body.gxm.ebm #gxU{display:block}#gxSp{position:fixed;left:50%;top:50px;transform:translateX(-50%);padding:3px 10px;border-radius:9px;background:rgba(8,20,44,.72);color:#dfefff;font:800 11px/1.4 Nunito,sans-serif;white-space:nowrap;pointer-events:none}
#gxAk{position:fixed;left:50%;bottom:44px;transform:translateX(-50%);min-height:44px;padding:0 18px;border:0;border-radius:22px;background:linear-gradient(160deg,#c98a1a,#7a4a08);box-shadow:inset 0 0 0 1.5px rgba(255,230,160,.7),0 0 14px rgba(255,200,90,.45);color:#fff;font:900 13px Nunito,sans-serif;cursor:pointer;touch-action:manipulation}#gxAk:empty{display:none}#gxAk.biru{background:linear-gradient(160deg,#1f6fb0,#12306a);box-shadow:inset 0 0 0 1.5px rgba(150,220,255,.7),0 0 14px rgba(95,224,255,.4)}
#gxPd{position:fixed;left:50%;bottom:94px;transform:translateX(-50%);margin:0;padding:4px 12px;border-radius:10px;background:rgba(8,20,44,.75);color:#9fdcff;font:900 11.5px Nunito,sans-serif;pointer-events:none}#gxPd:empty{display:none}
.gxb{display:none}body.gxm .gxb{display:inline-block}body.gxm #ebX{display:inline-block}`;document.head.appendChild(s);
 const u=$('ebU');(u||document.body).appendChild(e);const na=$('ebNa');if(na){const n=document.createElement('button');n.type='button';n.id='gxNv';n.className='gxb';n.textContent='🧭';n.addEventListener('click',v=>{v.stopPropagation();n.blur();if(EB.gx)gxNavigasi()});const m=document.createElement('button');m.type='button';m.id='gxMl';m.className='gxb';m.textContent='⏩ MELUNCUR';m.addEventListener('click',v=>{v.stopPropagation();m.blur();if(EB.gx)gxPandu()});na.prepend(m);na.prepend(n)}
 $('gxAk').addEventListener('click',v=>{v.stopPropagation();v.currentTarget.blur();const a=GLX.aksi;a&&a()});
 addEventListener('keydown',v=>{if(!EB.on||!EB.gx||dlgOpen||v.repeat)return;if(v.code==='KeyG'&&GLX.aksi){GLX.aksi();v.preventDefault();v.stopImmediatePropagation()}else if(v.code==='KeyN'){gxNavigasi();v.preventDefault();v.stopImmediatePropagation()}else if(v.code==='KeyM'){gxPandu();v.preventDefault();v.stopImmediatePropagation()}},true);return e})();
function gxUI(){const D=gxData(),ak=$('gxAk'),pd=$('gxPd');let t='',f=null,biru=0;
 if(!GLX.sandar&&!EB.diam&&!EB.kalah){if(GLX.U&&!GLX.run&&GLX.U.position.distanceTo(EB.p)<5200&&!gxMusuhDekat()){t='🛬 SANDAR DI UTOPIA';f=gxSandar}
  else if(!GLX.run){let best=null,bd=1300;GLX.suar.forEach(({c,g})=>{if(!g.visible)return;const q=g.position.distanceTo(EB.p);if(q<bd){bd=q;best=c}});if(best){t=`🎯 MULAI: ${best.n}`;f=()=>gxTantangan(best);biru=!best.ras}}}
 else if(GLX.sandar===2){t='🏛️ MENU UTOPIA';f=gxMenuUtopia}
 GLX.aksi=f;if(ak.textContent!==t)ak.textContent=t;ak.classList.toggle('biru',!!biru);
 const p=GLX.pinO&&!GLX.sandar?`📡 Memindai ${GLX.pinO.nm} ${Math.round(GLX.pinT*100)}%`:GLX.pandu?`⏩ Meluncur · ${gxKm(EB.p.distanceTo(GLX.pandu.ke))}`:'';if(pd.textContent!==p)pd.textContent=p;
 const sp=`🚀 Rudal ${D.rudal}/${gxRmax(D)} · ✨ Sel Bintang ${D.bb}/${gxBmax(D)} · 🪙 ${RS.koin}`;const e=$('gxSp');if(e.textContent!==sp)e.textContent=sp;
 const ml=$('gxMl');if(ml){const ok=EB.titik&&!GLX.pandu&&!EB.diam&&!GLX.sandar&&EB.p.distanceTo(EB.titik)>2500;ml.style.opacity=ok?1:.45}
 const rs=$('ebR')&&$('ebR').querySelector('span');if(rs){const x=D.rudal>=8?'RUDAL '+D.rudal:'HABIS';if(rs.textContent!==x)rs.textContent=x}}

/* ---------- kait ke Ekspedisi Bintang ---------- */
{const f=ebSektor;ebSektor=function(W){f(W);if(EB.gx&&W&&W.gx)gxPasang(W)}}
{const f=ebMenu;ebMenu=function(){if(EB.on&&EB.gx)return gxMenu();return f()}}
{const f=ebUlang;ebUlang=function(){if(EB.gx)return gxUlang();return f()}}
{const f=ebKalah;ebKalah=function(){if(EB.gx)return gxKalah();return f()}}
{const f=ebSiapkan;ebSiapkan=function(i){if(EB.gx)gxLepas();return f(i)}}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);try{gxTick(dt)}catch(e){console.error(e)}}}
// pintu masuk: Laksamana Bahari dan menu Ekspedisi Bintang (tombol ANTARIKSA)
{const f=say;say=function(w,x,o){if(Array.isArray(o)){if(w==='Laksamana Bahari · Nusantara'&&o.some(q=>q.t==='🧭 Ambil kemudi'))o=[o[0],{t:'🌌 Jelajah Galaksi',f:()=>gxMulai()},...o.slice(1)];else if(w==='🚀 Ekspedisi Bintang · Laksamana Bahari'&&o.length)o=[...o.slice(0,-1),{t:'🌌 Jelajah Galaksi (bebas)',f:()=>gxMulai()},o[o.length-1]]}return f(w,x,o)}}
Object.assign(window,{__gx:{GLX,GXS,GXT,GXR,gxData,gxMulai,gxSiapkan,gxLompat,gxTantangan,gxSandar,gxBerangkat,gxIsi,gxPandu,gxArah,gxTujuan,gxMenuUtopia,gxPeta,gxNavigasi,gxLepas,ki:()=>KI,pl:()=>pl,EB,luka:(e,n)=>ebLuka(e,n),GXU,gxKapalO,gxUtopiaO,RS:()=>RS,sektor:id=>{ebSektor(EBSK["gx_"+id]);EB.p.set(0,0,0);EB.Y=EB.P=0;EB.kmS=0}}});
// titik lanjut Ekspedisi Bintang tidak ditimpa saat Jelajah Galaksi (portal pulang dan keluar memanggilnya)
{const f=ebSimpanLanjut;ebSimpanLanjut=function(){if(EB.gx)return;return f()}}
