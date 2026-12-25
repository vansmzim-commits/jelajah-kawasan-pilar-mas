/* =====================================================================
   MENJELAJAH DATARAN CANDRA v2.95 — LXR-01, kepingan peta bintang, kristal, Balap Kawah, dan rasi di langit.
   Tanah dan bangunannya: gz_zzm_bulan_luas.js. Cerita: h_zzzz_bulan_luas.js. Model LXR-01: e_model_lxr.js.
   LXR-01 = anggota MOBIL bertanda lxr:true. Berkas ini dimuat paling akhir karena urutan MOBIL dikirim ke pemain lain (hanya tambah di AKHIR).
   ===================================================================== */
const LUZ=Math.PI/2,lxLantai=(x,z,y)=>groundAt(x,z,y);
function lxrBuat(u,w,h,o={}){const[x,z]=blB(u,w),C=mobil(Object.assign({id:'lxr',lxr:true,n:'LXR-01 Moon Explorer X',w:1.68,l:3.95,t:3.6,vm:17,vb:28,ac:9,bl:1.35},o),x,z,h);C.nada=.7;C.g.rotation.order='YXZ';lxrBangun(C,o.kargo);
 C.taruh=(x,z,h)=>{const y=luDi(x,z)?luY(x-BLC[0],z-BLC[1],20):0;C.g.position.set(x,y,z);C.h=h;C.g.rotation.set(0,h,0);C.v=C.vy=0;C.ud=false;C.sync()};C.taruh(x,z,h);C.gerak=lxrGerak;C.cd=0;C.ar=0;return C}
const LXR=[lxrBuat(LUS.pos[0]+4,LUS.pos[1]-1,LUZ),lxrBuat(LUS.fajar[0]-26,LUS.fajar[1]+14,-LUZ,{kargo:true,n:'LXR-01 Dukungan Koloni'})];
const lxPakai=()=>DRIVE&&MBL&&MBL.lxr?MBL:null;
{const f=enterCar;enterCar=function(C=CAR){f(C);if(DRIVE&&MBL===C&&C.lxr){C.vy=0;C.ud=false;$('jump').textContent='RAIL';$('run').textContent='TURBO';toast('🚙 '+C.n,sentuh()?'Joystick untuk jalan dan belok · TURBO ngebut · RAIL menembak kristal':'W/S jalan · A/D belok · Shift turbo · Spasi railgun · E turun')}}}
// gravitasi seperenam: lewat bibir kawah dengan kencang, mobil melayang lalu mendarat pelan
{const f=driveUpdate;driveUpdate=function(dt,t){const C=MBL;if(!C.lxr)return f(dt,t);const g=C.g.position,y0=g.y;C.anchor=LUBL.on&&LUBL.s<0;/* ditahan selama hitung mundur */f(dt,t);const G=lxLantai(g.x,g.z,y0+.8),d=Math.max(dt,.001);
  if(C.ud){C.vy-=4.6*dt;g.y=y0+C.vy*dt;C.lm+=dt;if(g.y<=G){g.y=G;C.ud=false;if(C.lm>.7){SFX2.thud();for(let i=0;i<14;i++){const a=i/14*6.283;ptk(g.x+Math.sin(a)*1.6,g.y+.3,g.z+Math.cos(a)*1.6,{sel:'asap',c:0xb9bac0,c1:0xd8d9de,v:[Math.sin(a)*4,1.2,Math.cos(a)*4],t:1.1,s:.5,s1:1.8,a:.4})}if(C.lm>1.3)floatTxt('Melayang '+C.lm.toFixed(1)+' dtk! 🌕','#ffd23f',new THREE.Vector3(g.x,g.y+4.4,g.z))}C.vy=0}}
  else{if(C.vy>2.4&&Math.abs(C.v)>13&&G<y0+C.vy*dt-.04){C.ud=true;C.lm=0;C.vy=Math.min(7,C.vy);g.y=y0+C.vy*dt}else{g.y=G;C.vy+=(Math.max(-9,Math.min(9,(G-y0)/d))-C.vy)*Math.min(1,dt*9)}}
  pl.position.y=g.y;$('alt').textContent=`🚙 ${Math.round(Math.abs(C.v)*3.6)} km/jam`+(C.ud?' · melayang':C.v<-.3?' · mundur':'')}}
function lxrGerak(C,dt,t,pakai){gerakMobil(C,dt,t,pakai);const g=C.g,p=g.position,k=Math.min(1,dt*6);if(!g.visible&&!pakai)return;
 if(pakai&&!C.ud||!C.rapi){const s=Math.sin(C.h),c=Math.cos(C.h),L=2.7,W_=1.4,y=p.y+.9,f=lxLantai(p.x+s*L,p.z+c*L,y),b=lxLantai(p.x-s*L,p.z-c*L,y),r=lxLantai(p.x+c*W_,p.z-s*W_,y),l=lxLantai(p.x-c*W_,p.z+s*W_,y);C.tx=-Math.atan2(f-b,2*L);C.tz=Math.atan2(r-l,2*W_);C.rapi=!pakai&&BLN.siap}else if(C.ud)C.tx=(C.tx||0)*(1-dt*.8);
 g.rotation.x+=((C.tx||0)-g.rotation.x)*k;g.rotation.z+=((C.tz||0)-g.rotation.z)*k;
 let a=pakai?yaw+Math.PI-C.h:0;a=Math.atan2(Math.sin(a),Math.cos(a));C.tb.rotation.y+=Math.atan2(Math.sin(a-C.tb.rotation.y),Math.cos(a-C.tb.rotation.y))*Math.min(1,dt*4);C.sen.rotation.y=Math.sin(t/1300)*.7;if(C.rk)C.rk.rotation.y=C.tb.rotation.y*.5;C.cd=Math.max(0,C.cd-dt);C.cy.scale.setScalar(1.1+(C.cd>.8?1.6:0)+Math.sin(t/160)*.12);
 // lengan robot: terlipat di sisi, terulur saat mengambil sampel
 C.ar=Math.max(0,C.ar-dt);const u=C.ar>0?Math.sin(Math.min(1,(1.8-C.ar)/1.8)*Math.PI):0,[A,B1]=C.lg;A.rotation.y=u*1.5;A.rotation.x=-u*.55;B1.rotation.x=.0-u*(Math.PI-1.15)}
{const f=camHit;camHit=function(p){const C=lxPakai();if(C)camD=15;f(p);if(!C)return;let d=15;if(luDi(p.x,p.z)){const c=Math.cos(pitch),x=Math.sin(yaw)*c,y=Math.sin(pitch),z=Math.cos(yaw)*c;for(let e=3;e<15;e+=.8)if(p.y+1.6+y*e<luY(p.x+x*e-BLC[0],p.z+z*e-BLC[1],p.y>11?20:0)+.5){d=Math.max(4,e-.8);break}}camD=d}}
{const f=klakson;klakson=function(C){C.lxr?lxrTembak(C):f(C)}}

/* ---------- kristal Bulan: 24 bongkah tersebar ---------- */
const LUQ=(()=>{const r=ACAK(2424),L=[];for(let k=0;k<9000&&L.length<24;k++){const u=390+r()*1500,w=-620+r()*840;if(luTepi(u,w)>-20||luBatu(u,w)||luBatu(u+2,w)||luBatu(u-2,w)||Object.values(LUS).some(([a,b,q])=>Math.hypot(u-a,w-b)<Math.max(q,20)+8)||luJalan(u,w)<14||Math.abs(u-luPalung(w))<44||Math.abs(luGua(u,w)[1])<26||L.some(q=>Math.hypot(q.u-u,q.w-w)<120))continue;const[x,z]=blB(u,w);L.push({u,w,x,z})}return L})();
const luQada=i=>!!(RS.bl.q>>i&1);
function luKristal(i,cara){const q=LUQ[i];if(luQada(i))return;RS.bl.q|=1<<i;const y=q.y||0;q.g&&(q.g.visible=false);SFX.magic();SFX.coin();burst(q.x,y+1.4,q.z,26,0x6fd0ff,6);const n=luBit(RS.bl.q);gainXP(blXp(.012));addKoin(150);rtoast('💎 Kristal Bulan '+n+'/24',cara);achCheck();rsave(true);if(n===24)POPS.push(()=>say('💎 Semua kristal terkumpul!','Ke-24 kristal Bulan sudah lengkap. Laboratorium Luna Raya bisa meneliti umur Bulan dari batu-batu ini.<br>🪙 Hadiah 3.000 koin',[{t:'Hebat!',p:1,f:()=>addKoin(3000)}]))}
LUQ.forEach((q,i)=>BNO.push({name:'Kristal Bulan',verb:'Ambil ',btn:'AMBIL',x:q.x,z:q.z,r:3.4,ada:()=>BLN.siap&&!luQada(i),talk:()=>luKristal(i,'Diambil dengan tangan')}));
const _lm=new THREE.Vector3(),_lh=new THREE.Vector3();
function lxrTembak(C){if(C.cd>0||!C.mc)return;C.cd=1.1;C.g.updateMatrixWorld(true);C.mc.getWorldPosition(_lm);const ar=C.h+C.tb.rotation.y,s=Math.sin(ar),c=Math.cos(ar);let k=-1,kd=1e9;LUQ.forEach((q,i)=>{if(luQada(i)||!q.g)return;const dx=q.x-_lm.x,dz=q.z-_lm.z,d=Math.hypot(dx,dz);if(d>130)return;const a=Math.abs(Math.atan2(dx*c-dz*s,dx*s+dz*c));if(a<Math.max(.13,2.6/d)&&d<kd){kd=d;k=i}});
 if(k>=0)_lh.set(LUQ[k].x,LUQ[k].y+1.2,LUQ[k].z);else{let d=6;for(;d<110;d+=3)if(luDi(_lm.x+s*d,_lm.z+c*d)&&luY(_lm.x+s*d-BLC[0],_lm.z+c*d-BLC[1],20)>_lm.y-d*.02||luBatu(_lm.x+s*d-BLC[0],_lm.z+c*d-BLC[1]))break;_lh.set(_lm.x+s*d,_lm.y-d*.02,_lm.z+c*d)}
 laserFX(_lm,_lh,0x4aa8ff,.8,.26);bunyi('semprot',{v:.5,r:1.7});bunyi('kritis',{v:.45,r:.6});C.v-=.8;burst(_lh.x,_lh.y,_lh.z,12,0x9fdcff,5);if(k>=0)setTimeout(()=>luKristal(k,'Dipecah railgun, diambil lengan robot'),160)}

/* ---------- kepingan peta bintang ---------- */
const LUKP={seimbang:[6,9,0],purnama:[5,4.4,5],tenang:[0,2.2,-13],palung:[0,2,0],bangkai:[-21,2.4,-7],gua:[0,2,0],teleskop:[0,2.4,0],puncak:[5,2.2,-4],es:[0,2.2,0],fajar:[-27,2.4,-20]};// geser u, tinggi di atas tanah, geser w
const LUI=LUK.map(k=>{const[a,h,b]=LUKP[k];let u=LUS[k][0]+a,w=LUS[k][1]+b;if(k==='gua'){u=LUGA[0]+LUGN[0]*LUGL*.5;w=LUGA[1]+LUGN[1]*LUGL*.5}const[x,z]=blB(u,w);return{k,u,w,x,z,h}});
function luAmbil(i){const q=LUI[i];RS.bl.j|=1<<i;const n=luJml();SFX.win();burst(q.x,q.y,q.z,34,0xffd23f,7);gainXP(blXp(.05));addKoin(400);rtoast(LUN[q.k][2]+' '+LUN[q.k][0],'Kepingan peta bintang '+n+'/10');achCheck();rsave(true);q.g.visible=false;q.t.visible=false;
 if(n===10)POPS.push(()=>say('🗺️ Sepuluh kepingan lengkap!','Bawa semuanya ke <b>Nenek Sasi</b> di <b>Kubah Fajar</b>, ujung timur Dataran Candra.',[{t:'Ke Kubah Fajar! 🌅',p:1}]))
 else POPS.push(()=>say(LUN[q.k][2]+' '+LUN[q.k][0],`Kepingan peta bintang <b>${n}/10</b>!<br><br><b>${LUF[q.k][0]}</b><br>${LUF[q.k][1]}`,[{t:'Lanjut menjelajah!',p:1}]))}
luHidup=function(G){const km=new THREE.MeshPhongMaterial({color:0xffd766,emissive:0xb07a10,specular:0xffffff,shininess:140,flatShading:true}),kg=new THREE.OctahedronGeometry(.8,0),tg=new THREE.CylinderGeometry(1.1,1.8,170,14,1,true);
 LUI.forEach((q,i)=>{q.y=luH(q.u,q.w)+q.h;q.g=new THREE.Group();const m=new THREE.Mesh(kg,km);m.scale.set(.75,1.25,.4);q.g.add(m,glowS(0xffd766,5,.6));q.g.position.set(q.x,q.y,q.z);q.t=new THREE.Mesh(tg,new THREE.MeshBasicMaterial({color:0xffc94a,transparent:true,opacity:.2,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false}));q.t.position.set(q.x,q.y+84,q.z);[q.g,q.t].forEach(o=>{o.traverse(e=>e.userData.nc=true);o.visible=!(RS.bl.j>>i&1);G.add(o)})});
 // kristal
 const K=new THREE.OctahedronGeometry(1,0),km2=new THREE.MeshPhongMaterial({color:0x6fc8ff,emissive:0x1f6fd0,specular:0xffffff,shininess:150,flatShading:true}),bm=BATU({sk:.55,ku:.5,tb:.03});LUQ.forEach((q,i)=>{q.y=luH(q.u,q.w);const g=new THREE.Group(),b=new THREE.Mesh(batuG(i%3),bm);b.scale.set(1.5,.8,1.4);b.position.y=.2;g.add(b);for(let j=0;j<5;j++){const a=j*1.257+i,m=new THREE.Mesh(K,km2),h=j?.8+.35*Math.sin(j*3+i):1.7;m.scale.set(.27,h,.27);m.position.set(j?Math.sin(a)*.65:0,.6+h*.5,j?Math.cos(a)*.65:0);m.rotation.set(j?Math.cos(a)*.45:0,0,j?-Math.sin(a)*.45:0);g.add(m)}const s=glowS(0x5ab8ff,6,.35);s.position.y=1.5;g.add(s);g.position.set(q.x,q.y,q.z);g.rotation.y=i;g.traverse(e=>e.userData.nc=true);g.visible=false;G.add(g);q.g=g});
 // papan pengetahuan
 for(const k in LUPN){const u=LUS[k][0]+LUPN[k][0],w=LUS[k][1]+LUPN[k][1],Q=susunA(...blB(u,w),Math.atan2(LUPN[k][0],LUPN[k][1]));[-1,1].forEach(s=>Q.C(s*.85,.8,0,.05,.06,1.6,0xc7cfd8,7));boxB(Q,0,1.55,-.03,2.1,1,.1,0x24303f,0,.05);Q.papan(papanNama(LUN[k][0],'Tekan BACA','#0b1c3f','#ffffff','#7ff5e2'),2,.86,0,1.55,.04,0);const g=Q.jadi(false);g.position.y=luY(u,w,20);g.traverse(e=>e.userData.nc=true);G.add(g);BLN.area.push({g,x:g.position.x,z:g.position.z,d:220})}
 // gerbang balap
 const gg=new THREE.TorusGeometry(7.4,.32,8,44);LUBL.G=LUR.map(([u,w],i)=>{const n=LUR[i+1]||[u+(u-LUR[i-1][0]),w+(w-LUR[i-1][1])],p=i?LUR[i-1]:[352,-22],m=new THREE.Mesh(gg,new THREE.MeshBasicMaterial({color:0x7ff5e2,transparent:true,opacity:.9,fog:false})),[x,z]=blB(u,w);m.position.set(x,luY(u,w,20)+3.4,z);m.rotation.y=Math.atan2(n[0]-p[0],n[1]-p[1]);m.userData.nc=true;m.visible=false;G.add(m);return m});
 LUBL.t=new THREE.Mesh(tg,new THREE.MeshBasicMaterial({color:0x7ff5e2,transparent:true,opacity:.26,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false}));LUBL.t.visible=false;LUBL.t.userData.nc=true;G.add(LUBL.t);
 if(RS.bl.pb)luRasi();LXR.forEach(C=>{if(lxPakai()!==C&&!C.ud){const p=C.g.position;C.taruh(p.x,p.z,C.h)}C.rapi=false})};

/* ---------- rasi Perahu Nusantara: menyala selamanya setelah peta dirakit ---------- */
luRasi=function(){if(LUO.rasi||!BLN.siap)return;const B_=[[-9,0],[-6,-2.6],[5,-2.6],[9,.6],[0,-2.4],[0,8.4],[6.4,1.2],[-5.6,1.6],[-7.4,-4.6],[6,-4.6]],H=[[0,1],[1,4],[4,2],[2,3],[4,5],[5,6],[6,4],[5,7],[7,4],[8,9],[1,8],[2,9]],g=new THREE.Group(),P=B_.map(([x,y])=>new THREE.Vector3(x*14,y*14,0)),L=[];H.forEach(([a,b])=>L.push(P[a],P[b]));
 g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(L),new THREE.LineBasicMaterial({color:0xffd766,transparent:true,opacity:.75,fog:false,depthWrite:false})));P.forEach((p,i)=>{const s=glowS(i===5?0xffffff:0xffe9a8,i===5?34:22,.95);s.material.fog=false;s.position.copy(p);g.add(s)});g.traverse(o=>{o.userData.nc=true;o.renderOrder=-9;o.frustumCulled=false});BLN.G.add(g);LUO.rasi=g};

/* ---------- Balap Kawah ---------- */
const LUBL={on:false,i:0,s:0,G:[],t:null};
luBalapTawar=function(){say('🏁 Balap Kawah',`Dari Pos Jelajah sampai <b>Kubah Fajar</b>: ${LUR.length} gerbang, lewat jembatan batu di atas palung. Pakai <b>LXR-01</b> dan turbo. Tidak ada batas waktu, jadi santai pun boleh.${RS.bl.rb?`<br>🏅 Waktu terbaikmu <b>${RS.bl.rb.toFixed(1)} detik</b>.`:''}`,[{t:'Mulai! 🏁',p:1,f:()=>gelapkan(()=>{if(DRIVE||FLY||B||!BLN.siap)return;if(RIDE.on)rideOff();const C=LXR[0],[x,z]=blB(352,-22);C.taruh(x,z,Math.atan2(LUR[0][0]-352,LUR[0][1]+22));pl.position.copy(C.g.position);enterCar(C);yaw=C.h+Math.PI;LUBL.on=true;LUBL.i=0;LUBL.s=-3;toast('Bersiap...','Lewati gerbang yang menyala')})},{t:'Nanti saja'}])};
function luBalapUsai(ok){LUBL.on=false;LUBL.G.forEach(m=>m.visible=false);if(LUBL.t)LUBL.t.visible=false;if(!ok)return rtoast('🏁 Balap dihentikan','Bicara dengan Kak Candra untuk mencoba lagi');const s=LUBL.s,baru=!RS.bl.rb||s<RS.bl.rb;if(baru)RS.bl.rb=Math.round(s*10)/10;SFX.win();const k=s<75?900:s<110?600:350;gainXP(blXp(.02));addKoin(k);rsave(true);const p=pl.position;for(let i=0;i<5;i++)setTimeout(()=>burst(p.x+(Math.random()-.5)*12,p.y+5+Math.random()*5,p.z+(Math.random()-.5)*12,22,[0xffd23f,0x7ff5e2,0xff8be0][i%3],7),i*220);POPS.push(()=>say('🏁 Sampai di Kubah Fajar!',`Waktumu <b>${s.toFixed(1)} detik</b>. ${s<75?'🥇 Luar biasa cepat!':s<110?'🥈 Hebat!':'🥉 Selesai dengan selamat!'}${baru?'<br>🏅 Rekor baru!':''}<br>🪙 ${k} koin`,[{t:'Mantap!',p:1}]))}

/* ---------- tombol panggil LXR-01 ---------- */
const LXB=document.createElement('button');LXB.id='lxrBtn';LXB.type='button';LXB.className='ibtn';LXB.title='Panggil LXR-01';LXB.setAttribute('aria-label','Panggil LXR-01');LXB.innerHTML='<b style="font-size:24px;line-height:1">🚙</b><span>LXR</span>';$('aksi').appendChild(LXB);
{const s=document.createElement('style');s.textContent='#lxrBtn{display:none!important;background:#1d4ed8}#lxrBtn.show{display:flex!important}';document.head.appendChild(s)}
function lxrPanggil(){const p=pl.position;if(DRIVE||FLY||B||ACT||!luDi(p.x,p.z))return;const C=LXR.slice().sort((a,b)=>a.g.position.distanceTo(p)-b.g.position.distanceTo(p))[0];
 for(const d of[6,8,11])for(let k=0;k<12;k++){const a=yaw+Math.PI+(k%2?1:-1)*Math.ceil(k/2)*.52,x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;if(!luDi(x,z)||Math.abs(luY(x-BLC[0],z-BLC[1],20)-p.y)>3.5)continue;const y=C.g.position.y;C.g.position.y=p.y;C.ob[2]=-99;const n=carTabrak(C,x,z,yaw+Math.PI);C.ob[2]=C.w;C.g.position.y=y;if(n)continue;C.taruh(x,z,yaw+Math.PI);C.rapi=false;C.lama=0;SFX.magic();burst(x,C.g.position.y+1.6,z,24,0x5ab8ff,5);return toast('🚙 LXR-01 datang!','Dekati lalu tekan Naik')}
 SFX.fail();toast('Tempatnya sempit','Pindah ke tanah yang lebih lapang, lalu panggil lagi')}
LXB.addEventListener('click',lxrPanggil);

/* ---------- detak ---------- */
let luCek=0;
{const f=konserTick;konserTick=function(dt,t){f(dt,t);const p=pl.position,di=BLN.siap&&diBln(p)&&!BLJ.on;if(!di){LXB.classList.remove('show');if(LUBL.on)luBalapUsai(false);return}
 const tm=luDi(p.x,p.z)&&p.x>BLC[0]+262,C=lxPakai(),jarak=GFX.r?200:380;
 if(LUO.rasi){LUO.rasi.position.set(cam.position.x+250,cam.position.y+330,cam.position.z-620);LUO.rasi.lookAt(cam.position)}
 LUI.forEach((q,i)=>{if(!q.g||RS.bl.j>>i&1)return;const d=Math.hypot(q.x-p.x,q.z-p.z);q.t.visible=p.x>BLC[0]+120;q.t.material.opacity=.05+.2*Math.min(1,d/90)+Math.sin(t/500+i)*.02;q.g.visible=d<jarak;if(!q.g.visible)return;q.g.rotation.y=t/700;q.g.position.y=q.y+Math.sin(t/500+i)*.25;if(d<(C?6.5:q.k==='seimbang'?6:4.4)&&Math.abs(p.y+1-q.y)<(C?7:4.6)&&!dlgOpen&&playing&&!B)luAmbil(i)});
 if(LUO.suar)LUO.suar.material.opacity=.55+.3*Math.sin(t/600);
 if((luCek-=dt)<=0){luCek=.25;LUQ.forEach((q,i)=>{if(q.g)q.g.visible=!luQada(i)&&Math.hypot(q.x-p.x,q.z-p.z)<jarak});
  LXB.classList.toggle('show',tm&&!DRIVE&&!FLY&&!B&&!ACT&&!(window.__mek&&window.__mek())&&LXR.every(c=>c.g.position.distanceTo(p)>14));
  if(C&&Math.abs(C.v)<3&&C.ar<=0){const i=LUQ.findIndex((q,i)=>!luQada(i)&&Math.hypot(q.x-p.x,q.z-p.z)<8.5);if(i>=0){C.ar=1.8;setTimeout(()=>luKristal(i,'Diambil lengan robot LXR-01'),900)}}}
 // balapan
 if(LUBL.on){if(!C)return luBalapUsai(false);const s0=LUBL.s;LUBL.s+=dt;if(s0<0){const a=Math.ceil(-s0),b=Math.ceil(-LUBL.s);if(a!==b)floatTxt(b>0?String(b):'JALAN! 🏁','#ffd23f',new THREE.Vector3(p.x,p.y+5,p.z))}const m=LUBL.G[LUBL.i];LUBL.G.forEach((g,i)=>{g.visible=i>=LUBL.i&&i<LUBL.i+3;g.material.color.setHex(i===LUBL.i?0xffd23f:0x3fa89c);g.scale.setScalar(i===LUBL.i?1+Math.sin(t/160)*.04:.92)});LUBL.t.visible=true;LUBL.t.position.set(m.position.x,m.position.y+80,m.position.z);
  $('alt').textContent=`🏁 ${LUBL.i}/${LUR.length} · ${Math.max(0,LUBL.s).toFixed(1)} dtk · ${Math.round(Math.abs(C.v)*3.6)} km/jam`;if(LUBL.s>0&&Math.hypot(m.position.x-p.x,m.position.z-p.z)<10){LUBL.i++;SFX.coin();burst(m.position.x,m.position.y,m.position.z,16,0xffd23f,6);if(LUBL.i>=LUR.length)luBalapUsai(true)}}}}
// tempat baru terlihat di peta kecil: kepingan yang belum ditemukan dan LXR-01
{const f=benuaMM;benuaMM=function(){const r=f();const p=pl.position;if(diBln(p)&&p.z>-2200){LUI.forEach((q,i)=>{if(!(RS.bl.j>>i&1))dot(q.x,q.z,'#ffd23f',5,'#7a4b00')});LXR.forEach(C=>dot(C.g.position.x,C.g.position.z,'#3b82f6',5,'#fff'))}return r}}
if(BLN.siap)luHidup(BLN.G);// halaman dimuat ulang saat pemain berada di Bulan: tanahnya sudah dibangun lebih dulu
window.__lu={LUS,LUK,LUI,LUQ,LUR,LUJ,LXR,LUBL,LUO,luH,luY,luTepi,luAmbil,luKristal,luRakit,luBalapUsai,lxrPanggil,lxrTembak,enterCar:(...a)=>enterCar(...a),exitCar:()=>exitCar(),groundAt:(...a)=>groundAt(...a),setYaw:(a,b)=>{yaw=a;if(b!==undefined)pitch=b},pl,BLC,RS,say};
