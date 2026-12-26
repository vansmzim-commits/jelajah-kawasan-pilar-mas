/* =====================================================================
   KEMUDI SABIT PERAK v2.101 — ruang anjungan yang bisa dimasuki, dan kapal induk Luna Raya yang diterbangkan pemain di antariksa.
     anjungan   NSB.di 3, lantai NSA; masuk lewat Lift Anjungan di geladak atau dari Nakhoda Ratih; bentuknya e_model_anjungan_sabit.js
     berangkat  kursi kemudi -> film 'berangkat' -> Jelajah Galaksi (bintang dan galaksi) memakai kapal ini
     KPB        kapal yang dikemudikan (bintang_a.js): KPNUS Nusantara, KPSP Sabit Perak. ajKapal(true/false) menukarnya:
                meriam, perisai, api mesin, geladak, awak, nama di layar. Nusantara tidak berubah.
     EB.km      0 dekat, 1 jauh, 2 dari kursi kemudi (hanya Sabit Perak)
   Kapal hanya pergi di layar pemain itu sendiri; di Bulan, pemain lain tetap melihat Sabit Perak di tempatnya.
   ===================================================================== */
const AJB=-84.9,ajW=(x,z)=>nsW(x,AJB+z);// titik setempat anjungan -> dunia
function ajBangun(){if(NSB.J)return;const G=NSB.J=new THREE.Group();G.userData.nc=true;G.position.set(nsW(0,AJB)[0],NSA,nsW(0,AJB)[1]);G.rotation.y=SBP.ry;G.visible=false;BLN.G.add(G);const m=(g,M)=>{const o=new THREE.Mesh(g,M);o.userData.nc=true;o.frustumCulled=false;G.add(o);return o},M=NSB.jM=kaBahan();
 m(ajsG(),M);const l=kaGaris();l.userData.nc=true;l.frustumCulled=false;G.add(l);const y=NSB.yk=m(ajsKemudiG(),M);y.position.set(0,1.16,5.86);y.rotation.x=.12;
 const h=NSB.jh=m(ringkas(SBP.G[1],GFX.r?7:4.5),dsHoloM());h.scale.setScalar(.0034);h.position.set(0,1.52,8.1);
 [1,-1].forEach((s,i)=>{const q=kaLayar(ajsLayarT(),i*.5,0,i*.5+.5,1,2.9,2.3);q.userData.nc=true;q.position.set(s*4.7,2.5,8.4);q.rotation.y=Math.PI+s*.55;G.add(q)});
 const b=m(new THREE.PlaneGeometry(5.2,1.3),new THREE.MeshBasicMaterial({map:ajsLambangT(),toneMapped:false}));b.position.set(0,4.35,-9.28);
 const D=(x,z,ry,p,w,k,s,j)=>({x,z,ry,p,w:AWW[w],k,j,y:.06,s}),H=Math.PI/2;NSB.awakJ=aRegu(G,'ruang',[D(5,-5.4,H,'duduk','merah',0,1),D(-5,-5.4,-H,'duduk','putih',1,1),D(5,-1.7,H,'duduk','putih',2,1),D(-5,2,-H,'duduk','merah',3,1),...(GFX.r?[]:[D(5,2,H,'duduk','navy',1,1),D(-5,-1.7,-H,'duduk','navy',2,1),D(3.2,-6.6,2.6,'periksa','putih',3)])],{sapa:0})}
// dari dalam anjungan, bagian menara di sekelilingnya tidak digambar supaya tidak menyembul di jendela
let ajTanpaMenaraG=()=>{if(NSB.tm)return NSB.tm;const s=SBP.G[0],p=s.attributes.position,I=s.index.array,o=[],di=i=>p.getZ(i)<-64&&p.getZ(i)>-120&&p.getY(i)>38.2;for(let i=0;i<I.length;i+=3)if(!(di(I[i])||di(I[i+1])||di(I[i+2])))o.push(I[i],I[i+1],I[i+2]);const g=new THREE.BufferGeometry();Object.assign(g.attributes,s.attributes);g.setIndex(p.count>65535?new THREE.Uint32BufferAttribute(o,1):new THREE.Uint16BufferAttribute(o,1));g.boundingSphere=s.boundingSphere;return NSB.tm=g};
const ajMenaraDekat=()=>SBP.K.dekat.children.forEach(o=>{const c=o.geometry.boundingSphere.center;if(c.z<-40&&c.z>-150)o.visible=false});
function ajPeta(){ajTanpaMenaraG();const Q=nsPetaBaru(-8,8,AJB-9.6,AJB+12,.5,3.4);nsIsi(Q,ajsG(),new THREE.Matrix4().makeTranslation(0,0,AJB));NSB.pet[3]=Q}
// pintu dan papan Lift Anjungan di kaki gapura kanan, dipasang di kelompok benda geladak (NSB.D)
const AJP=[28.8,-12.95];
function ajPintu(g){const a=new THREE.Mesh(ajsPintuG(),klnDktM()),b=new THREE.Mesh(new THREE.PlaneGeometry(5,.94),new THREE.MeshBasicMaterial({map:ajsPapanT(),toneMapped:false}));a.position.set(AJP[0],0,AJP[1]);b.position.set(AJP[0],4.12,AJP[1]+.34);[a,b].forEach(o=>{o.userData.nc=true;g.add(o)})}
function ajTempat(T){T(1,AJP[0],AJP[1]+2.6,4.6,'Lift Anjungan','Naik ','NAIK',()=>ajKe(3));T(3,...ajL(AJU.lift),3,'Lift','Pakai ','TURUN',()=>say('🛗 Lift Anjungan','Mau turun ke mana?',[{t:'🛬 Geladak',p:1,f:()=>ajKe(1)},{t:'🏗️ Hanggar',f:()=>ajKe(2)},{t:'Di sini saja'}]));T(3,...ajL([0,3.4]),3.4,'Kemudi Sabit Perak','Pegang ','KEMUDI',ajAjak)}
const ajL=([x,z])=>[x,AJB+z];
function ajKe(k){if(NSF.on||NSF.go||NSB.siap<2)return;bunyi('lift',{v:.8});gelapkan(()=>{if(k===3)nsTaruh(0,AJB-5.6,3,SBP.ry,SBP.ry+Math.PI);else if(k===1)nsTaruh(AJP[0],AJP[1]+4.4,1,SBP.ry,SBP.ry+Math.PI);else nsTaruh(HSU.lift[0]+8,HSU.lift[1],2,SBP.ry+Math.PI/2,SBP.ry-Math.PI/2);nsPeriksa(true);if(k===3){pitch=.16;if(!RS.bl.sq5){RS.bl.sq5=1;rsave();rtoast('🎮 Anjungan Sabit Perak','Kursi kemudi ada di depan jendela')}}},340)}
function ajAjak(){if(nsPerang())return say('🎮 Kemudi Sabit Perak','Kota sedang diserang <b>armada Nox</b>. Turet kapal ini membantu dari atas, jadi kapal belum boleh pergi. Terbanglah setelah kota aman.',[{t:'Siap!',p:1}]);
 say('🎮 Kemudi Sabit Perak',`Kapten, kapal ini siap kamu terbangkan ke <b>luar angkasa</b>: keliling Bulan, Bumi, dan planet lain, lalu melompat ke bintang jauh.<br><small>${sentuh()?'Tuas kiri mengemudi, tombol di kanan menembak, dan 🎥 mengganti pandangan.':'W A S D mengemudi, Shift melaju, Spasi menembak, C mengganti pandangan.'} Tekan <b>🌀 Pulang</b> kapan saja untuk kembali ke anjungan.</small>`,
 [{t:'🚀 Terbangkan kapal',p:1,f:ajBerangkat},...(NSB.naik?[]:[{t:'🤖 Panggil para RAKSA dulu',f:()=>nrNaik(ajAjak)}]),{t:'Nanti dulu'}])}
function ajBerangkat(){/* yang boleh ke Luna Raya boleh menerbangkan kapalnya */if(!izBoleh('luna')&&!bolehAngkasa('galaksi'))return;if(B||DRIVE||FLY||NSF.on)return;nsFilm('berangkat')}

/* ---------- film keberangkatan ---------- */
const ajP=(x,y,z,o)=>{const[X,Z]=ajW(x,z);return o.set(X,NSA+y,Z)};
NFL.berangkat={T:11,anj:t=>t<4.2,shot:[
 [0,(t,o,s)=>{ajP(-1.9+t*.16,2.25,1.1+t*.22,o);ajP(.5,1.7,11,s)},62,'<b>Nakhoda Ratih:</b> Kursi kemudi milikmu, Kapten. Nyalakan mesin utama!'],
 [4.2,(t,o,s)=>{const u=t-4.2;nfD(-118+u*7,16+u*2,-292+u*6,o);nfD(6,-14,-190+u*4+(SBP.ge||0)*.9,s)},58,'Tujuh mesin menyala. <b>Sabit Perak</b> meninggalkan Luna Raya.'],
 [7.6,(t,o,s)=>{const u=t-7.6;nfD(92-u*3,34,300+u*14,o);nfD(0,4,150+(SBP.ge||0),s)},56,'Sampai jumpa, <b>Luna Raya</b>. Kita menuju bintang!']],
 mulai(){SBP.K.badan.geometry=SBP.G[0]},
 gerak(t){pl.visible=false;vy=0;const u=nfA(4.4,6.4,t);SBP.K.mesin=.35+u*1.3;SBP.K.melaju=u*.7;SBP.ge=t>5?2.6*(t-5)**2.2:0;const k=t<4.2;if(NSB.J)NSB.J.visible=k;NSB.s.g.visible=NSB.D.visible=!SBP.ge;NSB.yk.rotation.z=Math.sin(t*1.3)*.12;gemuruh(u*.6,.7);if(t>4.5&&!NSF.x.b){NSF.x.b=1;bunyi('nyala',{v:.9,r:.6});bunyi('induk',{v:.4,r:.8})}},
 akhir(){SBP.ge=0;SBP.K.mesin=.35;SBP.K.melaju=0;nsTaruh(...ajL(AJU.berdiri),3,SBP.ry,SBP.ry+Math.PI);ajAntariksa()}};

/* ---------- menukar kapal yang dikemudikan ---------- */
const SPTG=KLN.meriam.map(([x,,z,a])=>({x:x*KLN.sk[0],z,a0:a})),SPKC=[[33,-34,1.3],[-41,-20,-1.5],[34,20,1.5],[-41,30,-1.5],[34,104,1],[-36,158,-.8],[27,182,.7],[-31,-143,-2],[24,-205,2.6],[-24,-205,-2.6]].map(([x,z,a])=>({x:x*1.13,z,a0:a}));
const KPSP={id:'sp',nama:'Sabit Perak',tanpaRobot:1,dk:20.02*KLN.sk[1],el:[74,42,252,8,6],ep:[112,84,292,10,2],r:270,kam:1.5,rudal:[[-40,-20],[40,-24],[-37,158],[27,182]],inti:[0,15.9,246],turun:[-3,30],G:()=>SBP.K.g,tg:()=>SPTG,kc:()=>SPKC,
 gambar(){const K=SBP.K;K.meriam.forEach((q,i)=>{const e=EB.tg[i];q.ry=e.ry;q.rx=e.rx;q.m=Math.max(q.m,e.m*.8)})},
 dalam:(x,z,r=0)=>!nsLuar(1,x-Math.sign(x)*-r,z),padat(x,z,t){if(nsLuar(1,x,z))return true;if(Math.abs(x-NSD[0])<3.6&&Math.abs(z-NSD[1])<11&&t<5)return true;const Q=NSB.pet[1],o=Q?nsSel(Q,x,z):-1;return o>=0&&Q.U[o]>.56&&(t<.3?!!Q.P[o]:Q.U[o]>t&&(Q.P[o]===1||Q.V[o]<t+.4))}};
const _ajS={},_ajv=new THREE.Vector3(),_ajd=new THREE.Vector3(),_AJN={arunika:['👩‍✈️','Nakhoda Ratih'],bahari:['👩‍✈️','Nakhoda Ratih'],damar:['🛠️','Juru mesin Sabit Perak'],ai:['🤖','PURNAMA · komputer kapal']};
function ajKapal(sp){if((KPB===KPSP)===sp)return;if(sp)krsPasang(null);/* kapal ras dilepas dulu */KPB=sp?KPSP:KPNUS;document.body.classList.toggle('kps',sp);$('ebI').firstChild.nodeValue=sp?'🌙':'🌏';const T=n=>KPB[n]().map((q,i)=>({ry:q.a0,rx:-.18,m:0,cd:.2+i*.12,s:1,e:null}));EB.tg=T('tg');EB.kc=T('kc');EBMS.userData.L.forEach(q=>q.visible=!sp);{const s=EBMS.userData.s,[a,b,c,y,z]=KPB.ep;s.scale.set(a,b,c);s.position.set(0,y,z)}
 const K=SBP.K;if(sp){for(const k in _AJN){_ajS[k]=EBSI[k];EBSI[k]=_AJN[k]}EBW.L.forEach(w=>{w.P.g.visible=false;if(w.Rb)w.Rb.g.visible=false});NSB.wl=EBW.L;EBW.L=[];
  klDekM().color.setScalar(1.5);jtM().color.setScalar(1.45);K.badan.geometry=SBP.G[0];if(!GFX.r)K.jet.visible=true;const pas=(g,x,y,z)=>{K.g.add(g);g.position.set(x,y,z);g.rotation.set(0,0,0)};pas(NSB.D,0,KPSP.dk,0);pas(NSB.J,0,KPSP.dk+NSA-NSY,AJB);pas(NSB.s.g,NSD[0],KPSP.dk,NSD[1])}
 else{for(const k in _ajS)EBSI[k]=_ajS[k];EBW.L=NSB.wl||[];K.mesin=.35;K.melaju=0;K.isi=0;K.meriam.forEach(q=>{q.ry=q.a0;q.rx=-.1});const pas=(g,a,y,b)=>{BLN.G.add(g);const[x,z]=nsW(a,b);g.position.set(x,y,z);g.rotation.set(0,SBP.ry,0)};pas(NSB.D,0,NSY,0);pas(NSB.J,0,NSA,AJB);NSB.J.visible=false;BLN.G.add(NSB.s.g);nsParkir(NSB.di?'atas':'bawah');EB.km=0;NSB.yk.rotation.set(.12,0,0)}}
{const f=ebWiraBuat;ebWiraBuat=function(){if(KPB!==KPSP)f()}}
function ajAntariksa(){// layar sedang gelap: pindah ke antariksa di dekat Bulan
 try{ajKapal(true);const D=gxData(),k=D.kenal,s0=D.sis;D.kenal=1;D.sis='surya';try{gxSiapkan()}finally{D.kenal=k;NSB.sis0=s0}
  const b=GLX.pl.find(g=>g.userData.o.id==='bulan');if(b){EB.p.copy(b.position).add(_ajv.set(900,1500,-1700));EB.Y=Math.atan2(-10600,6200)-.2;EB.P=.08;EB.q.setFromEuler(_ebE.set(EB.P,EB.Y,0,'YXZ'));EB.qv.copy(EB.q)}
  EB.km=0;EB.lambung=EB.lmax;EBRQ.length=0;ebPesan('arunika',`🎮 <b>Kemudi di tanganmu, Kapten!</b> ${sentuh()?'Gerakkan tuas untuk berbelok. Tekan 🎥 untuk melihat dari kursi kemudi.':'W A S D untuk berbelok, Shift melaju. Tekan C untuk melihat dari kursi kemudi.'}`,6);ebPesan('ai','🧭 <b>Navigasi</b> menunjukkan planet. 🤖 <b>Autopilot</b> bisa memegang kapal, dan 🚶 <b>Geladak</b> untuk berjalan di atas kapal.',6)}
 catch(e){console.error('Kemudi Sabit Perak',e);gxLepas();EB.on=false;document.body.classList.remove('ebm','gxm');ajKapal(false);toast('Belum bisa terbang','Coba lagi sebentar lagi')}}
// pulang: kembali berdiri di belakang kursi kemudi
{const f=ebKeluar;ebKeluar=function(x){if(KPB!==KPSP)return f(x);gelapkan(()=>{if(EB.gx)gxLepas();if(NSB.sis0!=null)gxData().sis=NSB.sis0;/* Nusantara tetap di tempat terakhirnya */ebBersih();EB.on=false;document.body.classList.remove('ebm','gxm');awBersih();ajKapal(false);pl.visible=true;nsTaruh(...ajL(AJU.berdiri),3,SBP.ry,SBP.ry+Math.PI);nsPeriksa(true);const p=pl.position;cam.position.set(p.x+Math.sin(yaw)*4,p.y+2.4,p.z+Math.cos(yaw)*4);toast('Kembali ke anjungan Sabit Perak 🌙','Kapal bersiaga lagi di atas Luna Raya')},500)}}

/* ---------- nama dan tombol selama Sabit Perak dikemudikan ---------- */
const ajTeks=x=>typeof x!=='string'?x:x.replace(/([Gg])eladak Nusantara di Bumi|geladak di Bumi/g,(m,g)=>g==='G'?'Anjungan Sabit Perak':'anjungan Sabit Perak').replace(/pulang ke geladak Nusantara/g,'pulang ke anjungan Sabit Perak').replace(/MERIAM INTI BUMI/g,'TOMBAK PURNAMA').replace(/🌏/g,'🌙').replace(/Meriam Inti Bumi|Meriam Inti/g,'Tombak Purnama').replace(/Nusantara/g,'Sabit Perak');
{const f=say;say=function(n,x,o){if(KPB!==KPSP||!EB.on)return f(n,x,o);return o?f(ajTeks(n),ajTeks(x),o.map(q=>Object.assign({},q,{t:ajTeks(q.t)}))):f(ajTeks(n),ajTeks(x))}}
{const f=ebPesan;ebPesan=function(s,x,T,g){f(s,KPB===KPSP?ajTeks(x):x,T,g)}}
{const f=rbPilih;AWT.robot=rbPilih=function(){if(KPB!==KPSP||EB.awak===2)return f();ebPesan('arunika','🤖 Para <b>RAKSA</b> berjaga di hanggar untuk melindungi kapal. Robot yang bisa dikemudikan di antariksa ada di kapal Nusantara.',4,1)}}
{const f=AWH[0],g=AWH[1],b=L=>KPB===KPSP?L.filter(q=>q[0]!=='robot'):L;AWH[0]=()=>b(f());AWH[1]=()=>b(g())}
{const f=ebKamGanti;ebKamGanti=()=>{if(KPB!==KPSP)return f();EB.km=((EB.km||0)+1)%3;EB.kmS=0;EB.ky=EB.kp=0}}

/* ---------- pandangan dari kursi kemudi ---------- */
{const f=ebKameraTick;ebKameraTick=function(dt){const n=KPB===KPSP&&!EB.awak?EB.km===2&&!EB.sinema?.25:4:0;if(n&&EBK.near!==n){EBK.near=n;EBK.updateProjectionMatrix()}if(n!==.25)return f(dt);
 if(EB.kseret>0)EB.kseret-=dt;else{EB.ky*=Math.pow(.25,dt);EB.kp*=Math.pow(.25,dt)}const a=EB.ky,b=Math.max(-1.1,Math.min(1.1,EB.kp)),g=Math.min(1,EB.laju)*.012;
 EBK.position.copy(ajMata(_ajv)).addScaledVector(_ajd.set(Math.sin(EB.t*61),Math.sin(EB.t*53),0),g);_ajd.set(Math.sin(a)*Math.cos(b),-.015-Math.sin(b),Math.cos(a)*Math.cos(b)).applyQuaternion(EB.qv);EBK.up.set(0,1,0).applyQuaternion(EB.qv);EBK.lookAt(_ajd.multiplyScalar(100).add(EBK.position));const v=(innerWidth<innerHeight?80:66)+EB.laju*7;if(Math.abs(EBK.fov-v)>.05){EBK.fov+=(v-EBK.fov)*Math.min(1,dt*4+.05);EBK.updateProjectionMatrix()}
 NSB.yk.rotation.z+=(EB.yr*1.5-NSB.yk.rotation.z)*Math.min(1,dt*8);NSB.yk.position.z=5.86-EB.pr*.18}}
const ajMata=o=>o.set(AJU.mata[0],KPSP.dk+NSA-NSY+AJU.mata[1],AJB+AJU.mata[2]).applyQuaternion(EB.qv).add(EB.p);

/* ---------- detak ---------- */
function ajTick(dt,t){if(KPB===KPSP){if(!EB.on){awBersih();ajKapal(false);return}{const w=EB.sek&&EB.sek.W.hi||.5;EBH.intensity=EB.awak===1?Math.max(w,1.05):w}const K=SBP.K,l=ebLokal(EBK.position,_ajv);KIU.t.value=t/1000%5000;K.mesin=EB.mesin+.1;K.melaju=EB.laju;K.isi+=((EB.intiT>0?1.4:EB.inti>=1?.28:EB.inti*.12)-K.isi)*Math.min(1,dt*3);K.tick(dt,EB.t);K.garap(3);
  const j=EB.km===2&&!EB.awak&&!EB.sinema;NSB.J.visible=j;NSB.D.visible=true;NSB.s.g.visible=true;if(j){NSB.jM.uniforms.cL.value.copy(l).sub(NSB.J.position);NSB.jh.rotation.y=EB.t*.3;NSB.awakJ.tick(dt,t,0,AJU.mata[2],40)}else if(l.length()<330&&EB.awak===1)NSB.awakD.tick(dt,t,l.x,l.z,GFX.r?46:130);
  K.badan.geometry=j?NSB.tm:SBP.G[0];K.g.localToWorld(l);K.jarak(l);if(j)ajMenaraDekat();return}
 const J=NSB.J;if(!J)return;const di=NSB.di===3&&!NSF.on||!!(NSF.on&&NSF.on.anj&&NSF.on.anj(NSF.t));J.visible=di&&!EB.on;SBP.dalam=J.visible?NSB.tm:null;if(!J.visible)return;ajMenaraDekat();KAU.g.value.setHex(nsPerang()?0xff3a2a:0x6fd8ff);KAU.sg.value=nsPerang()?1:0;KAU.gk.value=1;J.worldToLocal(NSB.jM.uniforms.cL.value.copy(cam.position));NSB.jh.rotation.y=t/3000;const c=NSB.jM.uniforms.cL.value;NSB.awakJ.tick(dt,t,c.x,c.z,40)}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);if(NSB.siap<2)return;try{ajTick(Math.min(dt,.05),t)}catch(e){if(!NSB.erJ){NSB.erJ=1;console.error('Kemudi Sabit Perak',e)}}}}
NSB.tujuan.push({n:'Pegang kemudi kapal',ic:'🎮',f:()=>ajKe(3)});
Object.assign(window.__nsb,{KPNUS,KPSP,kpb:()=>KPB,ajKe,ajKapal,ajBerangkat,ajAntariksa,ajAjak,GLX,EB,EBK});
/* halaman dimuat ulang di atas kapal (juga saat kapal sedang terbang: kembali ke anjungan) */
try{nsPulihkan()}catch(e){console.warn('Posisi di Sabit Perak',e)}
