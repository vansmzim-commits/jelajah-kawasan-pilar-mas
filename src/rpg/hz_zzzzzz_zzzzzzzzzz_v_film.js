/* =====================================================================
   FILM PERJALANAN NUSANTARA v2.74 — diputar tiap kali berangkat ke dunia lain dan saat pulang; selalu bisa dilewati.
     FLM.on     film sedang diputar: 'pergi' (lepas landas, masuk Gerbang Bintang, lorong bintang, tiba),
                'pulang' (keluar dari gerbang, lalu bersandar), 'lepas' (kamera saja, kapal bergerak sungguhan)
     FLM.pose   letak kapal [x, y, z, arah] selama film; hanya di HP ini, jadi kapal di HP pemain lain tidak ikut berpindah
     flBerangkat(q, cepat, f)   putar film ke tujuan q, lalu jalankan f() di balik layar gelap
     flPulang(), flLepas()
   Fakta di layar selalu diawali "Fakta"; Gerbang Bintang sendiri hanya ada di cerita game.
   ===================================================================== */
const FLM={on:'',t:0,pose:null,go:0,f:null,q:null,sek:null,st:-1,tk:0,lok:[0,96],U:null,w:0,kam:-1,kilat:0};
const flH=u=>u*u*(3-2*u),flA=(a,b,t)=>flH(Math.max(0,Math.min(1,(t-a)/(b-a)))),FLT={simpan:6.6,masuk:24.2,lorong:4.4,tiba:6.2,pulang:10.5,lepas:10};
const FLF={mars:'Dengan roket sungguhan, perjalanan ke Mars memakan waktu sekitar <b>7 bulan</b>.',venus:'Wahana Venus Express butuh sekitar <b>5 bulan</b> untuk sampai di Venus.',saturnus:'Wahana Cassini terbang hampir <b>7 tahun</b> sebelum sampai di Saturnus.',bulan:'Astronot Apollo butuh sekitar <b>3 hari</b> untuk sampai di Bulan.',merkurius:'Wahana MESSENGER butuh lebih dari <b>6 tahun</b> sampai bisa mengorbit Merkurius.',jupiter:'Wahana Juno terbang hampir <b>5 tahun</b> untuk sampai di Jupiter.',lain:'Cahaya adalah yang tercepat di alam semesta: sekitar <b>300.000 km</b> dalam satu detik.'};

/* ---------- layar film: pita hitam, teks, dan tombol lewati ---------- */
const FLU=(()=>{const e=document.createElement('div');e.id='flU';e.innerHTML='<i></i><i></i><p></p><button type="button">Lewati ⏭</button><u></u>';document.body.appendChild(e);const s=document.createElement('style');s.textContent=`#flU{display:none}body.flm #flU{display:block;position:fixed;inset:0;z-index:60;touch-action:none}body.flm>*:not(#flU):not(#axGelap):not(canvas#c):not(script):not(style):not(#dlg){visibility:hidden!important;opacity:0!important;pointer-events:none!important}body.flm>#axGelap{z-index:59}
#flU i{position:absolute;left:0;right:0;height:9vh;background:#000}#flU i:first-child{top:0}#flU i:nth-child(2){bottom:0}#flU p{position:absolute;left:50%;bottom:calc(9vh + 12px);transform:translateX(-50%);width:max-content;max-width:min(680px,76vw);margin:0;padding:6px 16px;border-radius:12px;background:rgba(4,12,24,.62);color:#fff;font:800 17px/1.4 Nunito,sans-serif;text-align:center;text-shadow:0 1px 3px #000,0 0 12px rgba(0,0,0,.85);opacity:0;transition:opacity .35s;pointer-events:none}#flU p.on{opacity:1}#flU p b{color:#ffd76a}#flU p em{font-style:normal;color:#8fe4ff}
#flU button{position:absolute;right:max(16px,env(safe-area-inset-right));top:calc(9vh + 10px);min-height:46px;padding:0 20px;border:0;border-radius:23px;background:rgba(8,26,46,.82);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55);color:#fff;font:900 15px Nunito,sans-serif;cursor:pointer;touch-action:manipulation}#flU button:active{background:#1f6fb0}#flU u{position:absolute;inset:0;background:#eaf7ff;opacity:0;pointer-events:none}@media(max-height:420px){#flU p{font-size:15px}}`;document.head.appendChild(s);
 e.querySelector('button').addEventListener('click',v=>{v.stopPropagation();flLewati()});return e})();
const FLP=FLU.querySelector('p'),FLK=FLU.querySelector('u');
function flTeks(t){if(FLM.tx===t)return;FLM.tx=t;FLP.classList.toggle('on',!!t);if(t)FLP.innerHTML=t}
addEventListener('keydown',e=>{if(!FLM.on)return;if(e.code==='Escape'||e.code==='Enter'){if(!e.repeat)flLewati()}e.preventDefault();e.stopImmediatePropagation()},true);

/* ---------- mulai dan selesai ---------- */
function flMulai(m){Object.assign(FLM,{on:m,t:0,kam:-1,tx:'',st:-1,akhir:0,kilat:0,ledak:0,dari:0});document.body.classList.add('flm');flTeks('');if(typeof lepasTombol==='function')lepasTombol();if(PANEL)closePanel();KI.pesan='';FLM.w=performance.now()}
function flTutup(){// dipanggil saat layar gelap
 if(FLM.U){EBS.remove(FLM.U);FLM.U=null}if(FLM.on==='pergi'&&EB.on&&FLM.eb){ebBersih();EB.on=false;document.body.classList.remove('ebm','gxm')}FLM.eb=0;if(EBK.fov!==60){EBK.fov=60;EBK.updateProjectionMatrix()}
 if(FLM.on==='pergi')pl.visible=true;const dunia=FLM.on!=='';FLM.on='';FLM.pose=null;GBN.nyala=0;gemuruh(0);FLK.style.opacity=0;document.body.classList.remove('flm');if(dunia){cam.fov=60;cam.far=CF0;cam.updateProjectionMatrix();scene.fog.near=140;scene.fog.far=720}}
function flBerangkat(q,cepat,f){if(FLM.on||FLM.go)return;if(KI.raid&&!KI.selesai)return toast('Belum bisa berangkat','Kapal sedang diserang. Usir dulu armada Nox!');while(kiBi<KIBG.length)KIBG[kiBi++]();
 if(KI.gun>=0)kiTurun();if(KI.km)kiLepasKemudi();closeDlg();bunyi('sirene',{v:.5});FLM.go=1;FLM.q=q;FLM.f=f;
 gelapkan(()=>{try{const dok=plnSandar();flMulai('pergi');gbBangun();FLM.t=-FLT.simpan;FLM.udara=!dok;wiSemuaPulang();gdSimpan(1,.32);FLM.y0=dok?PNTI.SL:PNTI.SL+78;FLM.pose=[PLN.dok[0],FLM.y0,PLN.dok[1],0];kiLetak(0);const[x,z]=kiDunia(...FLM.lok);pl.position.set(x,kiDek(),z);pl.rotation.y=KI.h;vy=0;KI.on=window.__diKapal=true;KI.sp=dok?.12:1}catch(e){console.error(e);flSelesai()}},420)}
// film pergi selesai: tujuan memuat dunianya sendiri di balik layar gelap
function flSelesai(){if(FLM.akhir)return;FLM.akhir=1;const f=FLM.f,go=FLM.on==='pergi'||FLM.go;FLM.f=null;if(!go){flTutup();return}AXK_.style.opacity=1;setTimeout(()=>{flTutup();kiLetak(0);kiMuat(...KIB.muncul,0);try{f&&f()}finally{FLM.go=0}
 // tujuan yang batal dimuat tidak boleh meninggalkan layar gelap
 setTimeout(()=>{AXK_.style.opacity=0},1500)},380)}
function flLewati(){if(!FLM.on||FLM.akhir)return;SFX.click();if(FLM.on==='pergi')return flSelesai();if(FLM.on==='lepas')return flTutup();FLM.akhir=1;gelapkan(flTutup,380)}
function flPulang(){setTimeout(()=>{if(EB.on||FLM.on||FLM.go||!KI.on||KI.raid||B)return;gbBangun();flMulai('pulang');FLM.dok=kiMau()===0&&!KN_.w;FLM.pose=[-1690,PNTI.SL+160,GBN.z,Math.PI/2];KI.sp=1;GBN.u.a.value=1},0)}
function flLepas(){if(FLM.on||KI.raid)return;flMulai('lepas')}

/* ---------- letak kapal selama film ---------- */
{const f=window.__kiNav;window.__kiNav=(dt,x,y,z,h)=>{const q=f(dt,x,y,z,h);return FLM.pose&&!EB.on?FLM.pose.slice():q}}
{const f=rpgBusyF;rpgBusyF=function(){return f()||!!FLM.on||!!FLM.go}}
{const f=pilihMusik;pilihMusik=p=>FLM.on&&FLM.on!=='lepas'?'luncur':f(p)}
{const f=psCatat;psCatat=function(){if(FLM.on||FLM.go)return;f()}}
const flX=t=>PLN.dok[0]-1010*Math.pow(Math.max(0,Math.min(1,(t-10)/14)),1.8);
function flGerak(t,dt){const P=FLM.pose,SL=PNTI.SL;if(FLM.on==='pergi'){P[0]=flX(t);const n=flA(4.3,11,t);P[1]=Math.max(FLM.y0,SL+n*78)+flA(11,20,t)*82+Math.sin(t*.9)*.6*n;P[2]=PLN.dok[1];P[3]=-Math.PI/2*flA(9.4,15.6,t);KI.sp=Math.max(KI.sp,flA(0,4,t));GBN.nyala=t>14.6?1:0;
  if(t>15.2&&!FLM.ledak){FLM.ledak=1;GBN.u.k.value=1;bunyi('nyala',{v:.9});bunyi('petir',{v:.4,r:.6})}if(t>20.6&&FLM.ledak===1){FLM.ledak=2;GBN.u.k.value=1;bunyi('surya',{v:.6})}}
 else if(FLM.on==='pulang'){GBN.nyala=t<4?1:0;if(t<5.2||!FLM.dok){P[0]=-1690+640*Math.pow(Math.min(1,t/FLT.pulang*1.6),.75);P[1]=SL+160-30*flA(1,6,t);P[3]=Math.PI/2}else{const u=flA(5.2,9.9,t);P[0]=PLN.dok[0];P[1]=SL+(1-u)*52;P[2]=PLN.dok[1];P[3]=PLN.dok[2];KI.sp=Math.min(KI.sp,1-.85*flA(8,10,t));if(u>.985&&!FLM.ledak){FLM.ledak=1;bunyi('cebur',{v:.5,r:.5})}}}}

/* ---------- kamera di bumi: tiap bidikan [mulai, letak, sasaran, sudut pandang, teks] ---------- */
const _fk=new THREE.Vector3(),_fv=new THREE.Vector3(),_fs=new THREE.Vector3(),flK=(x,y,z,o)=>kiTitik(x,y,z,o);
const FLB={pergi:[
 [-9,(t,o,s)=>{const u=t+FLT.simpan;flK(15-u*.9,KIB.dk+15+u*1.1,87-u*1.5,o);flK(-1,KIB.dk-1,6,s)},58,()=>'Semua pesawat masuk ke <b>gudang</b>. Geladak ditutup rapat!'],
 [0,(t,o,s)=>{o.set(-652+t*1.6,5.2+t*.5,34-t*3);s.set(KI.x+6,KI.y+17,-70)},62,q=>`<b>Laksamana Bahari:</b> Semua awak bersiap. Tujuan kita, ${q.n}!`],
 [4.3,(t,o,s)=>{const u=t-4.3;o.set(-985+u*13,26+u*9,-20+u*9);s.set(KI.x+14,KI.y+12,-180)},52,()=>'Baling-baling penuh. Nusantara lepas landas!'],
 [9.6,(t,o,s)=>{const u=t-9.6;flK(6.5-u*.5,KIB.dk+4.4+u*.35,FLM.lok[1]-11,o);flK(-1,KIB.dk+3.4,FLM.lok[1]+60,s)},60,()=>'<b>Letnan Arunika:</b> Haluan ke barat. Gerbang Bintang terlihat di depan!'],
 [14.4,(t,o,s)=>{const u=t-14.4;o.set(-1010-u*12,96+u*9,560-u*18);s.set(-1240-u*16,PNTI.SL+150,GBN.z)},56,()=>'Gerbang Bintang menyala. Jalurnya terbuka!'],
 [19,(t,o,s)=>{const u=(t-19)/5.2;flK(46-u*40,82-u*22,-330+u*40,o);flK(0,20,260,s)},58,()=>'<b>Laksamana Bahari:</b> Pegangan yang kuat. Kita masuk!']],
 pulang:[[0,(t,o,s)=>{o.set(-1110+t*14,120+t*5,70+t*9);s.set(GBN.x+t*62,GBN.y-8,GBN.z)},58,()=>'Nusantara keluar dari Gerbang Bintang. Selamat datang di Bumi!'],
  [5.2,(t,o,s)=>{const u=t-5.2;if(!FLM.dok){flK(-150,70,250,o);flK(0,20,0,s);return}o.set(-905+u*10,38-u*2,60-u*6);s.set(KI.x+20,KI.y+14,-180)},54,()=>FLM.dok?'Kapal bersandar di <b>Pelabuhan Nusantara</b>.':'Kapal kembali ke jalur jaga.']],
 lepas:[[0,(t,o,s)=>{o.set(-652+t*1.6,6+t*.5,34-t*3);s.set(KI.x+6,KI.y+17,-70)},62,()=>'Baling-baling berputar penuh…'],
  [4.2,(t,o,s)=>{const u=t-4.2;o.set(-930+u*9,30+u*4,-10+u*6);s.set(KI.x+14,KI.y+14,-180)},54,()=>'Nusantara lepas landas dari pelabuhan!']]};
function flKamera(dt){const L=FLB[FLM.on],t=FLM.t;let i=0;while(i<L.length-1&&t>=L[i+1][0])i++;const q=L[i];q[1](t,_fk,_fs);
 // getaran halus saat mesin bekerja
 const g=FLM.on==='pergi'?(t<4.3?.05:t<9?.16:t>20?.5*flA(20,24,t):.04):.03;cam.position.set(_fk.x+Math.sin(t*31)*g,_fk.y+Math.sin(t*37+1)*g,_fk.z);cam.up.set(0,1,0);cam.lookAt(_fs);
 const lebar=innerWidth<innerHeight?1.32:1,fv=Math.min(88,q[2]*lebar),darat=cam.getWorldDirection(_fv).x>.2,far=darat&&GFX.g!==1?760:GFX.r?1900:4200;/* menghadap darat: kota jauh di balik kabut tidak digambar */if(cam.fov!==fv||cam.far!==far){cam.fov=fv;cam.far=far;cam.updateProjectionMatrix()}scene.fog.near=far<800?430:GFX.r?420:520;scene.fog.far=far<800?750:GFX.r?1800:3800;
 if(FLM.kam!==i){FLM.kam=i;flTeks(q[3](FLM.q||{n:''}))}if(t-Math.max(q[0],-FLT.simpan)>4.6)flTeks('');
 LAMA.visible=darat&&GFX.g===1&&!GFX.r;if(PNTI.semburat)PNTI.semburat.visible=!KIV.kubah.visible||KIV.kubah.material.uniforms.o.value<.5;cp.copy(cam.position)}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);if(FLM.on&&!EB.on)flKamera(dt)}}

/* ---------- antariksa: lorong bintang, lalu tiba di planet ---------- */
function flAntariksa(){const q=FLM.q,id=q.planet||(q.id==='utopia'?'utopia':'');let W=null;if(id==='utopia')W=Object.assign({},GXS.utopia.W);else if(id){const S=id==='arga'&&GXS.naga?GXS.naga.W:GXS.surya.W,o=S.planet.find(o=>o.id===id);if(o)W=Object.assign({},S,{planet:[Object.assign({},o,{putar:id==='mars'?2.6:o.putar||0,p:[-o.r*.62,-o.r*.34,o.r*(o.cincin?4.6:3)]})]})}
 ebBersih();if(EB.gx)gxLepas();EB.gx=false;EB.bab=-1;EB.L=[];EB.st=null;EB.li=0;EB.lmax=EB.lambung=1000;EB.p.set(0,0,0);EB.Y=EB.P=0;EB.yr=EB.pr=EB.roll=0;EB.q.identity();EB.qv.identity();EB.v=260;EB.laju=1;EB.mesin=2;EB.hint=0;EB.tugas='';
 ebSektor(W||GXS.surya.W);if(id==='utopia'){FLM.U=gxUtopiaO();FLM.U.position.set(-900,-560,5200);EBS.add(FLM.U)}FLM.ada=!!W;EB.on=true;FLM.eb=1;EB.diam=true;EB.musik='luncur';ebNol();EB.sinema=flSinema;FLM.t=0;FLM.on='pergi';FLM.pose=null;gemuruh(.35);bunyi('lenyap',{v:.7})}
function flSinema(dt){const t=FLM.t,L=FLT.lorong,A=t>=L&&FLM.ada;if(!A){const k=Math.min(1,t/1.2);EB.v=700;EB.mesin=2;EB.laju=1;EBWR.visible=true;EBWR.position.copy(EB.p).addScaledVector(ebMaju(_eb1),1500);EBWR.quaternion.copy(EB.q);EBWR.material.uniforms.t.value=EB.t*1.5;EBWR.material.uniforms.o.value=1.25*k;EBST.visible=false;EB.sek&&EB.sek.P.forEach(g=>g.visible=false);if(FLM.U)FLM.U.visible=false;
   EBK.position.set(Math.sin(t*.8)*70,120+Math.sin(t*1.1)*18,-470+k*70).add(EB.p);EBK.up.set(Math.sin(t*.7)*.12,1,0);EBK.lookAt(_eb3.set(0,20,320).add(EB.p));flFov(66+k*16);if(t>.5)flTeks(`<em>Fakta:</em> ${FLF[FLM.q.planet]||FLF.lain}<br><small>Gerbang Bintang hanya ada di cerita game ini.</small>`);return}
 if(!FLM.tiba){FLM.tiba=1;EBWR.visible=false;EBST.visible=true;EB.p.set(0,0,0);EB.sek.P.forEach(g=>g.visible=true);if(FLM.U)FLM.U.visible=true;FLM.kilat=1;bunyi('lenyap',{v:.6});gemuruh(.12);flTeks(`<b>${FLM.q.n}</b> sudah terlihat. Bersiap mendarat!`)}
 const u=(t-L)/FLT.tiba;EB.v=620*Math.pow(1-Math.min(1,u*1.15),2)+90;EB.laju=Math.max(0,1-u*2);EB.mesin=1;EBK.up.set(0,1,0);EBK.position.set(190-u*330,96+u*44,-430+u*70).add(EB.p);EBK.lookAt(_eb3.set(-60*u-50,-20,420).add(EB.p));flFov(58-u*6)}
const flFov=v=>{v=Math.min(95,v*(innerWidth<innerHeight?1.3:1));if(Math.abs(EBK.fov-v)>.02){EBK.fov=v;EBK.updateProjectionMatrix()}};

/* ---------- detak ---------- */
function flTick(dt){if(!FLM.on)return;dt=Math.min(dt,.1);FLM.t+=dt;if(FLM.udara&&FLM.on==='pergi'&&!EB.on&&FLM.t>=0&&FLM.t<10)FLM.t=10;/* kapal sudah terbang: tanpa adegan lepas landas */const t=FLM.t;FLM.kilat=Math.max(0,FLM.kilat-dt*1.4);let ki=FLM.kilat;
 if(EB.on){if(!FLM.akhir&&t>FLT.lorong+(FLM.ada?FLT.tiba:0))flSelesai()}
 else{if(FLM.pose){flGerak(t,dt);if(FLM.on==='pergi'){const[x,z]=kiDunia(...FLM.lok);pl.position.set(x,kiDek(),z);pl.rotation.y=KI.h;gemuruh(.12+.4*flA(1,6,t))}vy=0}
  if(FLM.on==='pergi'){ki=Math.max(ki,flA(22.7,23.9,t));if(t>=FLT.masuk&&!FLM.akhir){FLM.kilat=1;FLM.tiba=0;try{flAntariksa()}catch(e){console.error(e);flSelesai()}}}
  else if(FLM.on==='pulang'){ki=Math.max(ki,1-flA(0,.9,t));if(t>=FLT.pulang&&!FLM.akhir){if(FLM.dok&&plnMendarat())flTutup();else flLewati()}}
  else if(t>=FLT.lepas)flTutup()}
 const s=Math.round(ki*100)/100;if(s!==FLM.ks){FLM.ks=s;FLK.style.opacity=s}}
const plnMendarat=()=>kiMau()===0&&!KN_.w&&KI.o===0;
// letak kapal dihitung sebelum kiTick supaya kapal dan kamera selalu satu bingkai
{const f=konserTick;konserTick=function(dt,t){flTick(dt);f(dt,t)}}
Object.assign(window,{__flm:{lihat:(y,p)=>{yaw=y;pitch=p},gelapkan,GFX,LAMA,PNTI,FLM,FLT,FLB,flBerangkat,flPulang,flLepas,flLewati,flTutup,flSelesai}});
