/* =====================================================================
   SENJATA ROBOT KAPAL INDUK v2.85 — tiap robot punya senjata, jurus, kelebihan, dan efek sendiri.
     WSJ[id]   data robot: p peran, l kelebihan, lj pengali laju, zr pengali kerusakan yang diterima,
               j tombol tiap wujud ('*' = semua wujud): [ikon, nama, jeda detik]; tb tebasan
     WUL[id]   letak moncong yang sebenarnya, diukur dari bentuk modelnya: [sendi, x, y, z]
     o.bd      titik yang dibidik (dunia); wsBidik memutar senapan supaya larasnya tepat ke titik itu
     o.isi     meriam sedang mengisi, o.snr sinar yang sedang menyala, o.tl tolakan senapan 0..1
     WS        Q antrean tembakan susulan, L bilah terbang, F pusaran
   Semua peluru dan sinar lahir dari wiUlu (moncong) dan berangkat searah laras (wsTuju).
   Dipakai pemain dan skuadron jaga (jg = 1: lebih lemah, tidak menambah skor).
   Tidak ada guncangan kamera atau kilat layar penuh.
   ===================================================================== */
const WSJ={
 orion:{p:'Penembak tepat',l:'Tembakan paling akurat, dan Bilah Gagak memburu musuh satu per satu.',lj:1.05,zr:1,tb:{r:24,k:3,cd:1.1,w:0xff4a6a},j:{'*':{meriam:['🔆','Sapuan',7],rudal:['🪶','Bilah',10],perisai:['🫧','Gelembung',15]}}},
 vanguard:{p:'Penghancur area',l:'Zirah paling tebal. Bola plasmanya meledak dan mengenai banyak musuh.',lj:.9,zr:.6,tb:{r:32,k:3.2,cd:1.5,w:0xffa033,dua:1},j:{'*':{meriam:['🌀','Pusaran',9],rudal:['🌠','Hujan',11],perisai:['🪞','Pantul',14]}}},
 rajawali:{p:'Pemburu tercepat',l:'Paling gesit. Senapan rentet, dan satu tembakan runduk yang menembus.',lj:1.3,zr:1.2,tb:{r:22,k:2.1,cd:.75,w:0xffc46a},j:{'*':{meriam:['🎯','Runduk',6],rudal:['🚀','Kawanan',8],perisai:['💨','Bayangan',11]}}},
 satria:{p:'Penggempur berat',l:'Bazoka berledakan besar, dan bisa bergabung dengan Benteng Samudra.',lj:1,zr:.85,tb:{r:26,k:3.6,cd:1.2,w:0xff4fc0},j:{'*':{meriam:['💥','Bazoka',5],rudal:['🧨','Roket',8],perisai:['🛡️','Perisai',14]},pesawat:{meriam:['✴️','Salvo',5]},benteng:{meriam:['☄️','Mega',9],rudal:['🎆','16 Rudal',9]}}}};
const wsJ=o=>WSJ[o.K.id],wsTb=(o,k)=>{const j=wsJ(o).j,f=j[wiF(o).j];return f&&f[k]||j['*'][k]};
const WUL={
 orion:{pesawat:[['td',.17,-.32,7.82],['td',-.17,-.32,7.82]],robot:[['sn',0,-.02,4.22]]},
 vanguard:{pesawat:[['td',.78,-.5,7.5],['td',-.78,-.5,7.5]],robot:[['sn',0,-.02,4.22]]},
 rajawali:{pesawat:[['td',0,-1.14,3.06]],gerwalk:[['sn',0,.186,4.72]],robot:[['sn',0,.186,4.72]]},
 satria:{pesawat:[['td',.62,-.95,4.98],['td',-.62,-.95,4.98]],robot:[['sn',0,.18,3.92]],bazoka:[['sn',-.28,1.05,7.55]],benteng:[['mr',0,0,16.95],['lc',0,-.05,10.32]]}};
const WS={Q:[],L:[],F:[]},_wsa=new THREE.Vector3(),_wsb=new THREE.Vector3(),_wsc=new THREE.Vector3(),_wsq=new THREE.Quaternion(),_wsq2=new THREE.Quaternion(),_wsq3=new THREE.Quaternion(),_wsO=new THREE.Object3D();
const wsUlu=(o,i)=>{const T=WUL[o.K.id],j=wiF(o).j,L=j==='robot'&&T.bazoka&&!o.rfl?T.bazoka:T[j];return L[Math.abs(i)%L.length]};
const wiUlu=(o,i,v)=>{const u=wsUlu(o,i);o.g.updateMatrixWorld(true);return o.F[o.md].r[u[0]].localToWorld(v.set(u[1],u[2],u[3]))};
const wsPoros=(o,i,v)=>v.set(0,0,1).transformDirection(o.F[o.md].r[wsUlu(o,i)[0]].matrixWorld);
// arah tembakan: ke titik bidik, tetapi tidak pernah menyimpang jauh dari arah larasnya
function wsTuju(o,i,a,v){const x=wsPoros(o,i,_wsa),lim=wiF(o).j==='pesawat'?.24:.1;if(!o.bd)return v.copy(x);v.copy(o.bd).sub(a).normalize();const s=x.angleTo(v);if(s>lim){_wsb.crossVectors(x,v);if(_wsb.lengthSq()<1e-6)_wsb.set(0,1,0);v.copy(x).applyAxisAngle(_wsb.normalize(),lim)}return v}
// titik bidik: sasaran beserta geraknya, atau lurus ke arah pandang
function wsTitik(o,e){const b=o.bd=o.bd||new THREE.Vector3(),y=o.y+wiTg(o);if(e){const w=Math.hypot(e.x-o.x,e.y-y,e.z-o.z)/360;b.set(e.x+(e.vx||0)*w,e.y+(e.vy||0)*w,e.z+(e.vz||0)*w)}else{const k=WI.angk||0;b.set(o.x+Math.sin(WI.arah)*Math.cos(k)*320,y+Math.sin(k)*320,o.z+Math.cos(WI.arah)*Math.cos(k)*320)}return b}
const wsHadap=o=>Math.atan2(o.bd.x-o.x,o.bd.z-o.z),wsNaik=o=>Math.atan2(o.bd.y-o.y-wiTg(o),Math.hypot(o.bd.x-o.x,o.bd.z-o.z));
// setelah sikap badan dihitung: laras diputar sampai menunjuk tepat ke titik bidik, lalu tersentak saat menembak
function wsBidik(o,dt){o.tl=Math.max(0,(o.tl||0)-dt*7);const F=o.F[o.md];if(!F||o.tf||F.j==='pesawat')return;const r=F.r,tb=o.ps.tb||0;if(F.j!=='benteng'){r.sn.position.z=.16-.42*o.tl;r.lb[0].rotation.x+=.1*o.tl}if(!o.bd||F.j!=='benteng'&&tb<.03)return;
 const lim=F.j==='benteng'?.42:.8,kt=o.bk=F.j==='benteng'?(o.bk||0)+((o.tb>0?1:0)-(o.bk||0))*Math.min(1,dt*6):tb;if(kt<.02)return;o.g.updateMatrixWorld(true);
 (F.j==='benteng'?[0,1]:[0]).forEach(i=>{const u=wsUlu(o,i),n=r[u[0]];if(u[0]==='lc'&&r.sj.visible)return;const m=n.localToWorld(_wsc.set(u[1],u[2],u[3])),x=wsPoros(o,i,_wsa),d=_wsb.copy(o.bd).sub(m).normalize(),s=x.angleTo(d);if(s<1e-4)return;
  _wsq.setFromUnitVectors(x,d);_wsq2.identity().slerp(_wsq,Math.min(1,lim/s)*kt);n.parent.getWorldQuaternion(_wsq3);n.quaternion.premultiply(_wsq3).premultiply(_wsq2).premultiply(_wsq3.invert());n.updateMatrixWorld(true)})}
const wsSiap=o=>wiF(o).j==='pesawat'||(wiF(o).j==='benteng'?(o.bk||0)>.75:(o.ps.tb||0)>.82);// lengan sudah terangkat
const wsBunyi=(o,jg,n,v,r)=>jg?kiBunyi(n,v*.8,o.x,o.y,o.z,{r}):bunyi(n,{v,r});

/* ---------- peluru ----------
   d arah, e sasaran, v laju, k kerusakan, w l ukuran, ar jari-jari ledakan, tj tajam belokan, bola = bola plasma, rudal, pl = berpilin, asap */
function wiPeluru(a,o){if(WI.B.length<96)WI.B.push(Object.assign({x:a.x,y:a.y,z:a.z,t:0,u:1.7},o))}
function wsLuka(e,k,v,jg){if(!e||e.mati)return;if(jg)return kiLuka(e,k*(e.besar?.6:.33),v,false);// kapal induk Nox: pukulan kecil dikumpulkan supaya skor semua robot adil
 if(e.besar){e.wsk=(e.wsk||0)+k;if(e.wsk<.24)return;k=e.wsk;e.wsk=0}kiLuka(e,k,v,true)}
function wsLedak(v,R,k,c,jg,utama){ledakFX(v,Math.min(R*.62,17),c);kiLampu(v,c,R*3,1.5,.4);jg?kiBunyi('ledak',.4,v.x,v.y,v.z,{r:R>22?.65:1}):bunyi('ledak',{v:R>22?.6:.38,r:R>22?.65:1.05});
 for(const m of wiMusuh()){const D=Math.hypot(m.x-v.x,m.y-v.y,m.z-v.z);if(m!==utama&&D>(m.besar?R+48:R+m.r))continue;wsLuka(m,k*(m===utama?1:m.besar?.6:1-.5*Math.min(1,D/R)),_wsc.set(m.x,m.y,m.z).clone(),jg)}}
function wiKena(q,v,e){if(q.lawan){const o=WI.on;if(!o)return;const id=o.K.id;if(o.ps_>0){
   if(id==='rajawali'){if(!q.lw){q.lw=1;floatTxt('Meleset!','#ffd9a0')}return'tetap'}
   if(id==='vanguard'){const L=wiMusuh();let b=null,s=1e9;for(const m of L){const D=Math.hypot(m.x-v.x,m.y-v.y,m.z-v.z);if(D<s){s=D;b=m}}impactFX(v,0xffb03c,4);bunyi('tangkis',{v:.5,r:1.3});if(WI.per)WI.per.k=.6;if(!b)return;Object.assign(q,{lawan:0,e:b,c:0xffc04a,v:230,k:.6,t:0,u:2.4,w:1.1,l:10,tj:8});q.d.set(b.x-v.x,b.y-v.y,b.z-v.z).normalize();return'tetap'}
   if(id==='satria'){impactFX(v,0xffd0e8,4.5);bunyi('tangkis',{v:.5,r:.8});o.hp-=q.k*.1;return}
   impactFX(v,0x7fe3ff,5);if(WI.per)WI.per.k=.6;return}
  o.hp-=q.k*wsJ(o).zr;o.kl=5;impactFX(v,0xff5ac0,4);bunyi('pukul',{v:.3,r:1.3});if(o.hp<=0&&WI.auto<2){o.hp=0;WI.auto=2;if(o.tf)wiUbahUsai(o);toast('⚠️ Zirah habis!','Unit pulang ke geladak untuk diperbaiki')}return}
 if(q.pusar)return wsPusaran(v,q.jg);if(q.ar)return wsLedak(v,q.ar,q.k,q.cl||q.c,q.jg,e);if(!q.kc||Math.random()<.5)impactFX(v,q.c,q.kc?1.8:2.8);if(e)wsLuka(e,q.k,v,q.jg)}
function wiPeluruTick(dt){let n=0;const L=wiMusuh();WI.B=WI.B.filter(q=>{q.t+=dt;if(q.t>q.u){if(q.pusar)wsPusaran(new THREE.Vector3(q.x,q.y,q.z),q.jg);return false}const e=q.e&&!q.e.mati?q.e:null;
  if(q.lawan&&WI.on){_ww.set(WI.on.x,WI.on.y+WI.tg,WI.on.z).sub(_wv.set(q.x,q.y,q.z));const d=_ww.length();if(!q.lw&&d<q.v*dt+7){if(wiKena(q,_wv.clone())!=='tetap')return false}else if(!q.lw)q.d.lerp(_ww.divideScalar(d),Math.min(1,dt*.9)).normalize()}
  else if(e){_ww.set(e.x,e.y,e.z).sub(_wv.set(q.x,q.y,q.z)).normalize();if(q.rudal||_ww.dot(q.d)>.35)q.d.lerp(_ww,Math.min(1,dt*(q.rudal?1.5+q.t*7:q.tj||6))).normalize()}
  if(q.rudal){q.v=Math.min(q.vm||190,q.v+dt*170);if(q.pl){const a=q.t*11+q.pl,s=dt*5*Math.max(0,1-q.t*.45);q.d.x+=Math.cos(a)*s;q.d.y+=Math.sin(a)*s;q.d.z+=Math.sin(a*.8)*s;q.d.normalize()}}
  if((q.rudal||q.asap)&&Math.random()<dt*(GFX.r?14:q.jg?28:55)){ptk(q.x-q.d.x*2,q.y-q.d.y*2,q.z-q.d.z*2,{sel:'asap',n:1,c:0xf0eef2,c1:0x8a8790,t:q.asap?1.4:.9,s:q.w,s1:q.w*3.6,a:.5,vr:.5});if(!GFX.r)ptk(q.x-q.d.x*2,q.y-q.d.y*2,q.z-q.d.z*2,{c:0xfff0c0,c1:0xff7a20,t:.09,s:q.w*3,s1:q.w,a:.8})}
  if(q.bola){const s=q.bola*(1+.12*Math.sin(q.t*40));ptk(q.x,q.y,q.z,{c:0xffffff,c1:q.c,t:.05,s:s*1.5,s1:s*1.2,a:.95});ptk(q.x,q.y,q.z,{c:q.c,c1:q.cl||q.c,t:.07,s:s*3,s1:s*2.2,a:.55});if(Math.random()<dt*(GFX.r?10:40))ptk(q.x+serak(s),q.y+serak(s),q.z+serak(s),{sel:'lembut',c:0xffffff,c1:q.cl||q.c,t:.45,s:s*.5,s1:.1,a:.8})}
  const s=q.v*dt;if(!q.lawan)for(const m of L){if(m.mati)continue;const B_=m.besar,X=m.x-q.x,Y=m.y-q.y,Z=m.z-q.z,t=jepit(X*q.d.x+Y*q.d.y+Z*q.d.z,0,s),a=X-q.d.x*t,b=Y-q.d.y*t,c=Z-q.d.z*t;if(B_?a*a/3600+b*b/420+c*c/3600<1:a*a+b*b+c*c<(m.r+2.5+(q.bola||0)*.6)**2){wiKena(q,new THREE.Vector3(q.x+q.d.x*t,q.y+q.d.y*t,q.z+q.d.z*t),m);return false}}
  q.x+=q.d.x*s;q.y+=q.d.y*s;q.z+=q.d.z*s;if(q.y<.3){if(q.ar||q.pusar)wiKena(q,new THREE.Vector3(q.x,1,q.z),null);else if(!GFX.r)for(let i=0;i<4;i++)ptk(q.x,.4,q.z,{sel:'lembut',c:0xffffff,c1:0xc8ecf6,v:[serak(4),7+Math.random()*6,serak(4)],g:14,t:.8,s:.7,s1:1.8,a:.7});return false}
  // panjang cahaya tumbuh dari moncong: ujung belakangnya tidak pernah berada di belakang laras
  if(n<96&&!q.bola){const l=Math.min(q.l,q.lawan||q.rudal?q.l:q.v*q.t+.6),h=l*.5;_wo.position.set(q.x-q.d.x*h,q.y-q.d.y*h,q.z-q.d.z*h);_wo.rotation.set(0,0,0);_wo.lookAt(q.x+q.d.x,q.y+q.d.y,q.z+q.d.z);_wo.scale.set(q.w,q.w,l);_wo.updateMatrix();WIP.setMatrixAt(n,_wo.matrix);WIP.setColorAt(n++,_wc.setHex(q.c))}return true});
 if(n||WIP.count){WIP.count=n;if(n){WIP.instanceMatrix.needsUpdate=true;WIP.instanceColor.needsUpdate=true}}
 WIM.forEach(m=>{if(!m.visible)return;m.t-=dt;if(m.t<=0){m.visible=false;m.o=null;return}if(m.o&&!m.o.tf){const a=wiUlu(m.o,m.i,m.position),d=wsTuju(m.o,m.i,a,_ww);m.lookAt(_wv.copy(a).add(d))}const w=m.w*Math.min(1,m.t*7,(m.T-m.t)*14+.15)*(1+.1*Math.sin(m.t*90));m.scale.set(w,w,m.L)})}
// sinar: ikut = menempel pada moncong selama menyala
function wsSinar(o,i,a,d,w,T,L,c,ikut){const m=WIM.find(q=>!q.visible)||WIM[0];m.position.copy(a);m.lookAt(_wv.copy(a).add(d));m.L=L;m.w=w;m.t=m.T=T;m.o=ikut?o:null;m.i=i;m.visible=true;m.material.uniforms.c.value.setHex(c);return m}
function wsGaris(a,d,L,r,k,kb,c,jg,besar){for(const e of wiMusuh()){const X=e.x-a.x,Y=e.y-a.y,Z=e.z-a.z,t=X*d.x+Y*d.y+Z*d.z;if(t<0||t>L)continue;if(Math.hypot(X-d.x*t,Y-d.y*t,Z-d.z*t)<(e.besar?45:r+e.r*.6)){const v=a.clone().addScaledVector(d,t);if(besar)ledakFX(v,e.besar?18:10,c);else impactFX(v,c,3.4);wsLuka(e,e.besar?kb:k,v,jg)}}}

/* ---------- kilat moncong ---------- */
// gelang kejut yang tegak lurus laras
const wsGelang=(v,d,R,c,T)=>{kejutFX(v.x,v.y,v.z,R,c,T,1);CKJ[(ckI+CKJ.length-1)%CKJ.length].quaternion.setFromUnitVectors(_efy,d)};
function wsKilat(o,a,d,c,s,jg){const f=GFX.r?.75:1,j=o.dekat===false;ptk(a.x+d.x*.4*s,a.y+d.y*.4*s,a.z+d.z*.4*s,{sel:'bintang',c:0xffffff,c1:c,t:.07,s:3.6*s*f,s1:1.2*s,a:.9});if(GFX.r||j)return;
 for(let i=0;i<2;i++)ptk(a.x+d.x*(.6+i)*s,a.y+d.y*(.6+i)*s,a.z+d.z*(.6+i)*s,{c:0xffffff,c1:c,v:[d.x*26*s,d.y*26*s,d.z*26*s],t:.08+i*.02,s:(1.9-i*.5)*s,s1:.4*s,a:.8});if(!jg||Math.random()<.3)kiLampu(a,c,14*s,.8,.09)}
function wsAsapUlu(a,d,n,s){for(let i=banyak(n);i--;)ptk(a.x+d.x*i*.5,a.y+d.y*i*.5,a.z+d.z*i*.5,{sel:'asap',n:1,c:0xe6e2de,c1:0x8b9097,v:[d.x*9+serak(3),d.y*9+serak(2)+1.4,d.z*9+serak(3)],d:2,t:1+Math.random()*.6,s:1.1*s,s1:4*s,a:.4,vr:.6})}
// satu peluru dari moncong ke-i
function wsPeluru(o,i,e,q,jg,ks=1){const a=wiUlu(o,i,new THREE.Vector3()),d=wsTuju(o,i,a,new THREE.Vector3());if(q.sb)d.add(_wsb.set(serak(q.sb),serak(q.sb),serak(q.sb))).normalize();wiPeluru(a,Object.assign({d,e,c:o.K.w,jg},q));wsKilat(o,a,d,q.ck||q.c||o.K.w,ks,jg);return[a,d]}
const wsNanti=(t,f)=>WS.Q.push({t,f}),wsMasih=(o,md)=>!o.tf&&o.md===md&&(o===WI.on||o.jg);

/* ---------- tembakan utama: mengembalikan jeda sampai tembakan berikutnya ---------- */
function wsTembak(o,e,jg){const id=o.K.id,j=wiF(o).j,n=o.nt=(o.nt||0)+1;o.rfl=1;
 if(id==='orion'){wsPeluru(o,n,e,{v:380,w:.62,l:13,k:.23,tj:10},jg);o.tl=.55;if(n%2)wsBunyi(o,jg,'meriam',.16,1.85);return .13}
 if(id==='vanguard'){const[a,d]=wsPeluru(o,n,e,{v:185,bola:1.5,c:0xffc46a,cl:0xff7a1a,k:.5,ar:17,tj:5,u:2.2},jg,1.5);o.tl=1;wsAsapUlu(a,d,2,.6);wsBunyi(o,jg,'meriam',.34,1.05);return .42}
 if(id==='rajawali'){const[a,d]=wsPeluru(o,n,e,{v:420,w:.34,l:9,c:0xffb347,k:.115,tj:7,sb:.012,kc:1},jg,.8);o.tl=.3;if(!GFX.r&&(!jg||o.dekat)){const h=o.h;ptk(a.x-d.x*5.5,a.y-d.y*5.5,a.z-d.z*5.5,{sel:'lembut',n:.6,c:0xffe2a0,c1:0xc08a3a,v:[-Math.cos(h)*7+serak(2)+o.vx,4+Math.random()*3,Math.sin(h)*7+serak(2)+o.vz],g:20,t:.7,s:.42,s1:.3,a:1})}if(n%2)wsBunyi(o,jg,'meriam',.13,2.5);if(n%18===0)wsAsapUlu(a,d,3,.5);return .065}
 if(j==='benteng'){const[a,d]=wsPeluru(o,n,e,{v:300,w:1.5,l:20,k:.6,ar:12,tj:5},jg,3);if(n%2===0)o.sent=.7;wsAsapUlu(a,d,3,1.4);wsBunyi(o,jg,'meriam',.42,.85);return .36}
 // SATRIA: tiga ketukan
 const md=o.md;[0,1,2].forEach(i=>{const f=()=>{if(!wsMasih(o,md)||!o.rfl)return;wsPeluru(o,n+i,e&&!e.mati?e:null,{v:360,w:.85,l:14,k:.31,tj:7},jg,1.15);o.tl=.7;wsBunyi(o,jg,'meriam',.2,1.45)};i?wsNanti(i*.095,f):f()});return .6}

/* ---------- meriam: mengisi lalu lepas ---------- */
const WSI={orion:.3,vanguard:.55,rajawali:.7,satria:.32,benteng:1};
function wsMeriam(o,jg){const T=wiF(o).j==='benteng'?WSI.benteng:WSI[o.K.id];o.isi={t:0,T,jg};o.rfl=o.K.id==='satria'&&wiF(o).j==='robot'?0:1;wsBunyi(o,jg,'isi',.7,o.K.id==='vanguard'?.8:1.5)}
function wsBatal(o){o.isi=null;o.snr=null;WIM.forEach(m=>{if(m.o===o)m.t=Math.min(m.t,.05)})}
function wsLepas(o,e,jg){const id=o.K.id,j=wiF(o).j,a=wiUlu(o,0,new THREE.Vector3()),d=wsTuju(o,0,a,new THREE.Vector3()),c=o.K.w;
 if(j==='benteng'){o.sent=1;o.snr={t:0,T:1.4,n:0,r:19,k:.55,kb:1.1,L:460,jg};wsSinar(o,0,a,d,5.2,1.4,460,c,1);wsSinar(o,0,a,d,2.2,1.4,460,0xffffff,1);wsKilat(o,a,d,c,5,jg);wsGelang(a,d,15,c,.5);wsBunyi(o,jg,'meriam',1,.5);wsBunyi(o,jg,'surya',.5,1);return}
 if(id==='orion'){o.snr={t:0,T:1.1,n:0,r:10,k:.42,kb:.7,L:420,jg};wsSinar(o,0,a,d,1.9,1.1,420,c,1);wsKilat(o,a,d,c,2.6,jg);wsBunyi(o,jg,'sinar',.8,.8);return}
 if(id==='vanguard'){wsPeluru(o,0,e,{v:125,bola:4.4,c:0xffc46a,cl:0xff6a14,pusar:1,tj:3,u:2.1},jg,3.4);o.tl=1.3;wsGelang(a,d,8,0xffa033,.4);wsAsapUlu(a,d,8,1.2);wsBunyi(o,jg,'meriam',.9,.6);return}
 if(id==='rajawali'){wsSinar(o,0,a,d,.8,.42,640,0xffd9a0,0);wsGaris(a,d,640,6,4.6,9,0xffb347,jg,1);wsKilat(o,a,d,0xffb347,2.8,jg);[14,34,60].forEach((l,i)=>wsGelang(a.clone().addScaledVector(d,l),d,4+i*1.6,0xffd9a0,.35+i*.08));wsAsapUlu(a,d,7,.8);o.tl=1.5;wsBunyi(o,jg,'meriam',1,1.15);wsBunyi(o,jg,'petir',.35,1.7);return}
 if(j==='pesawat'){const md=o.md;for(let i=0;i<10;i++)wsNanti(i*.07,()=>{if(wsMasih(o,md))wsPeluru(o,i,e&&!e.mati?e:null,{v:340,w:.8,l:12,k:.34,tj:8},jg,1.2)});wsBunyi(o,jg,'meriam',.6,1.3);return}
 // bazoka: peluru di depan, semburan balik dari pangkal di belakang bahu
 wsPeluru(o,0,e,{v:225,w:1.15,l:5,c:0xffe0b0,cl:0xff7a3a,ck:0xff9a4a,asap:1,k:2.7,ar:30,tj:4,u:2.4},jg,3.4);o.tl=1.6;const b=o.F[o.md].r.sn.localToWorld(_wsc.set(-.28,1.05,-4)).clone();wsAsapUlu(a,d,6,1.2);for(let i=banyak(9);i--;)ptk(b.x,b.y,b.z,{sel:i%3?'asap':'api',n:i%3?1:0,c:i%3?0xefeae4:0xfff0c0,c1:i%3?0x8b9097:0xff6a10,v:[-d.x*(18+i*3)+serak(5),-d.y*18+serak(4),-d.z*(18+i*3)+serak(5)],d:2.4,t:i%3?1.3:.22,s:1.6,s1:i%3?7:3,a:i%3?.45:.9,vr:.6});wsGelang(a,d,7,0xffb070,.35);wsBunyi(o,jg,'meriam',1,.75)}
function wsLangkah(o,dt,e){if(o.tf){wsBatal(o);return}const I=o.isi,S=o.snr;
 if(I){I.t+=dt;o.tb=Math.max(o.tb||0,.8);const u=Math.min(1,I.t/I.T),R=wiF(o).j==='benteng'?3:1,dkt=!I.jg||o.dekat,a=wiUlu(o,0,_wsc);if(dkt){const n=o.K.id==='vanguard'?0xff8a2a:o.K.w;ptk(a.x,a.y,a.z,{c:0xffffff,c1:n,t:.06,s:(.6+u*2.2)*R,s1:.4*R,a:.8});if(Math.random()<dt*(GFX.r?20:80)){const x=serak(5*R),y=serak(5*R),z=serak(5*R);ptk(a.x+x,a.y+y,a.z+z,{c:0xffffff,c1:n,v:[-x*4,-y*4,-z*4],t:.22,s:1.2*R,s1:.2,a:.9})}
   // RAJAWALI: garis bidik tipis yang makin terang
   if(o.K.id==='rajawali'&&!I.g){I.g=wsSinar(o,0,a.clone(),wsTuju(o,0,a,_ww).clone(),.13,I.T+.3,520,0xff7a3a,1)}}
  if(I.t>=I.T&&(wsSiap(o)||I.t>I.T+.5)){if(I.g){I.g.t=0;I.g.visible=false;I.g.o=null}o.isi=null;wsLepas(o,e,I.jg)}}
 if(S){S.t+=dt;o.tb=Math.max(o.tb||0,.5);o.tl=Math.max(o.tl||0,.35);if(wiF(o).j==='benteng')o.sent=.8;if(S.t>=(S.n+1)*.12){S.n++;const a=wiUlu(o,0,new THREE.Vector3()),d=wsTuju(o,0,a,new THREE.Vector3());wsGaris(a,d,S.L,S.r,S.k,S.kb,o.K.w,S.jg,0);wsKilat(o,a,d,o.K.w,wiF(o).j==='benteng'?3:1.5,S.jg)}if(S.t>=S.T)o.snr=null}}

/* ---------- jurus R ---------- */
// titik lahir rudal: rak di bahu, tiang di bawah sayap, atau kotak senjata benteng
function wsRak(o,i,v){const r=o.F[o.md].r,s=i%2?1:-1,j=wiF(o).j,k=i>>1;if(j==='benteng')return r.td.localToWorld(v.set(s*(5+(k%4)*.6),5.3+(k>>2)*.9,5.2));if(j==='robot')return r.td.localToWorld(v.set(s*(1.5+(k%3)*.18),1.35+(k%2)*.25,.35));if(o.K.id==='satria')return r.td.localToWorld(v.set(s*1.05,-.5,2.4));return r.sy[i%2].localToWorld(v.set((r.sy[i%2].position.x<0?-1:1)*1.15,-.55,.7))}
function wsRudal(o,e,jg){const L=wiMusuh(),id=o.K.id,h=o.h,pilih=(i,n)=>L.length?e&&i<n?e:L[i%L.length]:null;
 if(id==='orion'){const r=o.F[o.md].r,n=jg?GFX.r?3:4:6;o.g.updateMatrixWorld(true);for(let i=0;i<n;i++){const s=i%2?1:-1,a=(i%4<2?r.sy:r.sb)[i%2].getWorldPosition(new THREE.Vector3()),z=1+(i>>1)*.35;WS.L.push({o,jg,x:a.x,y:a.y,z:a.z,v:new THREE.Vector3(Math.cos(h)*s*34*z-Math.sin(h)*16+o.vx,16+(i>>1)*9,-Math.sin(h)*s*34*z-Math.cos(h)*16+o.vz),q:new THREE.Quaternion(),t:-.04*i,n:0,e:pilih(i,1),s,i})}wsBunyi(o,jg,'ayun',.8,1.3);wsBunyi(o,jg,'isi',.4,2);return}
 if(id==='vanguard'){const n=jg?GFX.r?3:6:12,a=wsRak(o,0,new THREE.Vector3()),b=wsRak(o,1,new THREE.Vector3());// isyarat cahaya naik dari kedua bahu, lalu tombak cahaya turun dari langit
  [a,b].forEach(p=>{for(let i=0;i<(GFX.r?4:10);i++)ptk(p.x,p.y+i*1.5,p.z,{c:0xffffff,c1:0xffa033,v:[0,70+i*6,0],t:.5,s:1.6,s1:.3,a:.9})});wsBunyi(o,jg,'surya',.45,1.4);
  for(let i=0;i<n;i++)wsNanti(.35+i*.085,()=>{const m=pilih(i,2),q=m&&!m.mati?m:wiMusuh()[0],x=q?q.x:o.x+Math.sin(h)*(70+i*9)+serak(40),z=q?q.z:o.z+Math.cos(h)*(70+i*9)+serak(40),y=(q?q.y:Math.max(6,o.y-10))+92,s=new THREE.Vector3(x+serak(26),y,z+serak(26)),d=new THREE.Vector3(x,y-92,z).sub(s).normalize();ptk(s.x,s.y,s.z,{sel:'bintang',c:0xffffff,c1:0xffb03c,t:.35,s:9,s1:2,a:.9});kejutFX(s.x,s.y,s.z,6,0xffb03c,.4);wiPeluru(s,{d,e:q||null,v:250,w:.85,l:34,c:0xffc04a,cl:0xffa033,k:.75,ar:10,tj:9,u:1.4,jg});if(i%3===0)wsBunyi(o,jg,'petir',.25,1.5)});return}
 const bt=wiF(o).j==='benteng',st=id==='satria',n=bt?jg?8:16:st?jg?3:6:jg?GFX.r?3:5:12;o.g.updateMatrixWorld(true);const md=o.md;
 for(let i=0;i<n;i++)wsNanti(i*(st&&!bt?.11:.045),()=>{if(!wsMasih(o,md))return;o.g.updateMatrixWorld(true);const s=i%2?1:-1,h=o.h,a=wsRak(o,i,new THREE.Vector3()),l=st&&!bt?.16:.5,d=new THREE.Vector3(Math.sin(h)+Math.cos(h)*s*l,wiF(o).j==='pesawat'?-.12:.3+Math.random()*.25,Math.cos(h)-Math.sin(h)*s*l).normalize(),m=pilih(i,3);
  wiPeluru(a,Object.assign({d,e:m&&!m.mati?m:null,rudal:1,u:4.2,c:0xffb050,jg},bt?{v:52,w:1.1,l:6,k:.75,ar:11}:st?{v:70,vm:230,w:1.25,l:7,k:1,ar:17,cl:0xff6a4a}:{v:60,vm:230,w:.62,l:4,k:.42,ar:7,pl:i*.9+1}));wsKilat(o,a,d,0xffa050,bt?2:1.2,jg);wsAsapUlu(a,_wsb.copy(d).negate(),2,.8);if(i%2===0)wsBunyi(o,jg,'semprot',.5,st?.8:1.25)})}

/* ---------- pusaran plasma VANGUARD: menarik musuh kecil ke tengah lalu meledak ---------- */
// efek dari kolam jurus RAKSA (fxPasang) hanya digerakkan saat pemain naik RAKSA, jadi di sini digerakkan dan dilepas sendiri
const WSFX=[],wsFx=(...a)=>{const m=fxPasang(...a);WSFX.push([m,a[4]]);return m};
function wsFxTick(dt){for(let i=WSFX.length;i--;){const[m,f]=WSFX[i];if(!m.pakai||m.f!==f){WSFX.splice(i,1);continue}if(RKA.on)continue;m.t+=dt;const k=m.t/m.T;if(k>=1){fxLepas(m);WSFX.splice(i,1);continue}m.material.uniforms.k.value=k;f(m,k,dt)}}
function wsPusaran(v,jg){const p=v.clone(),c=0xffa033;wsFx('kubah','kubahS',c,1.75,(m,k)=>{m.position.copy(p);m.scale.setScalar(4+12*Math.sin(Math.min(1,k*1.25)*1.57)*(1-Math.max(0,k-.85)*5));m.rotation.y=k*9;m.material.uniforms.k.value=.3});[0,1].forEach(i=>wsFx('cincin','cincin',i?0xffe0a0:c,1.75,(m,k)=>{m.position.copy(p);m.rotation.set(1.2+i*.7,k*6*(i?-1:1),i);m.scale.setScalar((26+i*8)*(1-.35*k));m.material.uniforms.k.value=k*.7}));
 WS.F.push({p,jg,t:0,n:0});kiBunyi('surya',.7,p.x,p.y,p.z,{r:.7})}
function wsPusaranTick(q,dt){q.t+=dt;const p=q.p;for(let i=banyak(dt*(GFX.r?50:110));i--;){const a=Math.random()*6.283,R=20+Math.random()*14,y=serak(16);ptk(p.x+Math.cos(a)*R,p.y+y,p.z+Math.sin(a)*R,{c:0xfff0c8,c1:0xff7a1a,v:[-Math.cos(a)*R*1.7-Math.sin(a)*30,-y*1.8,-Math.sin(a)*R*1.7+Math.cos(a)*30],t:.5,s:1.3,s1:.25,a:.9})}
 const kena=q.t>=(q.n+1)*.25;if(kena)q.n++;for(const e of wiMusuh()){const X=p.x-e.x,Y=p.y-e.y,Z=p.z-e.z,D=Math.hypot(X,Y,Z)||1;if(D>(e.besar?85:46))continue;if(!e.besar&&!e.J&&D>5){const s=dt*Math.min(20,8+(46-D)*.4)/D;e.x+=X*s;e.y+=Y*s;e.z+=Z*s}if(kena){const v=new THREE.Vector3(e.x,e.y,e.z);impactFX(v,0xffa033,2.4);wsLuka(e,e.besar?.5:.22,v,q.jg)}}
 if(q.t>1.7){wsLedak(p,30,1.3,0xff8a2a,q.jg);return false}return true}

/* ---------- Bilah Gagak ORION: bilah sayap terbang memburu musuh, lalu kembali ---------- */
const WSB=(()=>{const g=skBilah(),m=new THREE.InstancedMesh(g,new THREE.MeshPhongMaterial({vertexColors:true,specular:0x9fd8ff,shininess:80,emissive:0x0c3a66,flatShading:true}),26);m.count=0;m.frustumCulled=false;m.userData.nc=true;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);return m})();
function skBilah(){// bilah pipih runcing berpunggung, tepinya bercahaya
 const T=[[0,0,3.6],[.62,0,.2],[.3,0,-2.2],[0,0,-1.5],[-.3,0,-2.2],[-.62,0,.2]],P=[],C=[],w=[[.45,.85,1],[.14,.17,.24]];for(const s of[1,-1])for(let i=0;i<6;i++){const a=T[i],b=T[(i+1)%6],t=[[0,.2*s,.3],a,b];(s>0?t:[t[0],t[2],t[1]]).forEach(q=>{P.push(q[0],q[1],q[2]);C.push(...(q===t[0]?w[1]:w[0]))})}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return g}
function wsBilahTick(dt){let n=0;WS.L=WS.L.filter(q=>{q.t+=dt;const o=q.o,cy=o.y+wiTg(o),pulang=q.n>=3||q.t>4.6;if(q.e&&(q.e.mati||q.kn===q.e))q.e=null;if(!q.e&&!pulang&&q.t>.4){const L=wiMusuh().filter(e=>e!==q.kn||e.besar);let s=1e9;for(const e of L){const D=Math.hypot(e.x-q.x,e.y-q.y,e.z-q.z)+((e===WS.pil)?40:0);if(D<s){s=D;q.e=e}}if(q.e&&q.e.besar)q.kn=null}
  let x,y,z,V=165;if(pulang){x=o.x;y=cy+4;z=o.z;V=190}else if(q.e){x=q.e.x;y=q.e.y;z=q.e.z}else{const a=q.t*2.6+q.i*1.05;x=o.x+Math.sin(o.h)*46+Math.cos(a)*22;y=cy+Math.sin(a*1.3)*8;z=o.z+Math.cos(o.h)*46+Math.sin(a)*22;V=80}
  const d=_wsa.set(x-q.x,y-q.y,z-q.z),D=d.length()||1;d.multiplyScalar(V/D);if(q.t>.3)q.v.lerp(d,Math.min(1,dt*(pulang?6:4.5+q.t)));
  if(pulang&&(D<12||q.t>8)){if(o.dekat!==false)ptk(q.x,q.y,q.z,{sel:'bintang',c:0xffffff,c1:0x5cc8ff,t:.2,s:4,s1:1,a:.8});return false}
  if(!pulang&&q.e&&D<(q.e.besar?42:q.e.r+4)){const v=new THREE.Vector3(q.x,q.y,q.z);impactFX(v,0x5cc8ff,3.6);percik(v,GFX.r?2:7,0x9fe0ff,18,{s:.9,s1:.1,t:.35});wsLuka(q.e,q.e.besar?1.1:.7,v,q.jg);if(!q.jg)bunyi('ayun',{v:.4,r:1.7});q.n++;q.kn=q.e;q.e=null;q.v.addScaledVector(_wsb.set(serak(1),.6,serak(1)),45)}
  q.x+=q.v.x*dt;q.y+=q.v.y*dt;q.z+=q.v.z*dt;if(q.y<2)q.y=2;ptk(q.x-q.v.x*.012,q.y-q.v.y*.012,q.z-q.v.z*.012,{c:0xffffff,c1:0x38b0ff,t:.22,s:1.5,s1:.2,a:.7});
  if(n<26){_wsO.position.set(q.x,q.y,q.z);_wsO.rotation.set(0,0,0);_wsO.lookAt(q.x+q.v.x,q.y+q.v.y,q.z+q.v.z);_wsO.rotateZ(q.t*9*q.s);_wsO.scale.setScalar(1.25);_wsO.updateMatrix();WSB.setMatrixAt(n++,_wsO.matrix)}return true});WSB.count=n;if(n)WSB.instanceMatrix.needsUpdate=true}

/* ---------- pertahanan B ---------- */
const WSP={orion:6,vanguard:5,rajawali:3,satria:9};
const wsGel=o=>o.K.id==='orion'||o.K.id==='vanguard'||o.K.id==='satria'&&wiF(o).j!=='robot',wsGelC=o=>({orion:0x4fc4ff,vanguard:0xffa033,satria:0xff7ad0}[o.K.id]||0x4fc4ff);
function wsPerisai(o){const id=o.K.id;o.ps_=WSP[id];bunyi('perisai',{v:.8,r:id==='vanguard'?.8:id==='satria'?.65:1});if(id==='rajawali'){bunyi('semprot',{v:.8,r:1.3})}else if(!GFX.r)kejutFX(o.x,o.y+WI.tg,o.z,16*wiU_(o),wsGelC(o),.5,1)}
const wsLaju=o=>wsJ(o).lj*(o.K.id==='rajawali'&&o.ps_>0?1.55:1);
// RAJAWALI: bayangan cahaya tertinggal di sepanjang badan, dibaca dari letak sendi yang sebenarnya
function wsBayangan(o,dt){if((o.by=(o.by||0)-dt)>0||o.tf)return;o.by=GFX.r?.12:.05;const r=o.F[o.md].r,L=[r.td,r.kp,...(r.lb||[]),...(r.sk||[]),...(r.ph||[]),...(r.lt||[]),...(r.tp||[]),...(r.sy||[]),...(r.nc||[])];for(const n of L){if(!n)continue;_wsa.setFromMatrixPosition(n.matrixWorld);ptk(_wsa.x,_wsa.y,_wsa.z,{c:0xffe2b0,c1:0xff8a2a,t:.42,s:n===r.td?4.4:2.4,s1:1.2,a:.34})}}

/* ---------- tombol pemain ---------- */
function wiSenjata(o,dt,bisa){const T=WI.tk,C=WI.cd,J=wsJ(o),rob=wiF(o).j!=='pesawat';for(const k in C)C[k]=Math.max(0,C[k]-dt);o.ps_=Math.max(0,o.ps_-dt);
 // sasaran: musuh terdekat dengan arah pandang
 {let b=null,s=.8;for(const e of wiMusuh()){const X=e.x-o.x,Y=e.y-o.y-WI.tg,Z=e.z-o.z,D=Math.hypot(X,Y,Z)||1;if(D>460)continue;const c=(X*Math.sin(WI.arah)+Z*Math.cos(WI.arah))/Math.hypot(X,Z)*Math.min(1,.55+.45*Math.hypot(X,Z)/D)-D*.0005+(e===WI.sasar?.05:0)-(e.besar?.12:0);if(c>s){s=c;b=e}}WI.sasar=b}
 const e=WI.sasar;wsTitik(o,e);if(o.K.id==='rajawali'&&o.ps_>0)wsBayangan(o,dt);
 if(!bisa||o.tf){o.tb=0;o.antre=0;wsBatal(o);return}const tekan=k=>{const q=T[k];T[k]=0;return q},pegang=T.tembak||keys.KeyF;o.tb=Math.max(0,(o.tb||0)-dt);
 // ketukan singkat tetap menembak setelah lengan terangkat
 o.antre=pegang?.45:Math.max(0,(o.antre||0)-dt);if(o.antre>0&&!o.isi&&!o.snr){o.tb=Math.max(o.tb,.5);o.rfl=1;if(!C.tembak&&wsSiap(o)){C.tembak=wsTembak(o,e,0);if(!pegang)o.antre=0}}
 if(tekan('meriam')&&!C.meriam&&!o.isi&&!o.snr){C.meriam=wsTb(o,'meriam')[2];wsMeriam(o,0)}wsLangkah(o,dt,e);
 if(tekan('rudal')&&!C.rudal){C.rudal=wsTb(o,'rudal')[2];wsRudal(o,e,0)}
 if(tekan('perisai')&&!C.perisai){C.perisai=wsTb(o,'perisai')[2];wsPerisai(o)}
 if(tekan('tebas')){if(!rob)WI.les=WI.les>0?0:3.2;else if(!C.tebas){C.tebas=J.tb.cd;WI.sl={t:0,T:o.K.id==='rajawali'?.55:o.K.id==='vanguard'?.9:.75};bunyi('ayun',{v:.8,r:.7})}}
 if(WI.sl){const q=WI.sl;q.t+=dt/q.T;if(e&&!e.besar&&q.t<.42){_ww.set(e.x-o.x,e.y-o.y-WI.tg,e.z-o.z);const D=_ww.length();if(D>13&&D<130){_ww.divideScalar(D);const v=Math.min(150,D*5);o.vx=_ww.x*v;o.vy=_ww.y*v;o.vz=_ww.z*v;o.h+=beda(Math.atan2(_ww.x,_ww.z),o.h)*Math.min(1,dt*12)}}
  if(q.t>.4&&!q.k){q.k=1;const bt=wiF(o).j==='benteng'?26:11,v=_wv.set(o.x+Math.sin(o.h)*bt,o.y+WI.tg+(bt>11?-6:1),o.z+Math.cos(o.h)*bt).clone();wiSabet(o,v);bunyi('petir',{v:.4,r:1.5});for(const m of wiMusuh())if(Math.hypot(m.x-v.x,m.y-v.y,m.z-v.z)<(m.besar?70:J.tb.r))wsLuka(m,J.tb.k*(m.besar?1.3:1),new THREE.Vector3(m.x,m.y,m.z),0)}
  if(q.t>=1)WI.sl=null}}
const wiSabet=(o,v)=>{const J=wsJ(o).tb,bs=(wiF(o).j==='benteng'?1.8:1)*J.r/24;(J.dua?[-.5,.5]:[0]).forEach(z=>{const m=new THREE.Mesh(gget('wisbt',()=>new THREE.RingGeometry(9,15,40,1,-1.2,2.7)),addM(J.w,.95));m.position.copy(v).addScaledVector(_ww.set(Math.sin(o.h),0,Math.cos(o.h)),-6);m.rotation.set(-.95,0,0);m.rotation.order='YXZ';m.rotation.y=o.h;m.rotation.z=z;m.userData.nc=true;fx(m,.32,(q,k)=>{q.scale.setScalar((.75+k*.6)*bs);q.material.opacity=(1-k)*.95})})};
function wsTick(dt){if(WSFX.length)wsFxTick(dt);for(let i=WS.Q.length;i--;)if((WS.Q[i].t-=dt)<=0){const q=WS.Q.splice(i,1)[0];q.f()}if(WS.L.length||WSB.count)wsBilahTick(dt);if(WS.F.length)WS.F=WS.F.filter(q=>wsPusaranTick(q,dt))}
Object.assign(__wi,{WS,WSJ});
