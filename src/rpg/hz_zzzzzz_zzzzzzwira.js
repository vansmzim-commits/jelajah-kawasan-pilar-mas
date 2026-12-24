/* =====================================================================
   WIRA UDARA v2.59 — robot pesawat di geladak Nusantara: dinaiki, terbang, berubah wujud, dan bertempur.
     WIK       daftar unit: nama, letak parkir di geladak (x,z setempat kapal), wujud, warna senjata
     WI        on = unit yang sedang dikemudikan, U = semua unit, B = peluru, auto = pulang sendiri
     unit U    x y z h letak dunia (y = alas), md wujud (0 pesawat), dek = [x,z,arah] bila terparkir di geladak
   Selama dikemudikan pl.position adalah letak unit, jadi kapal yang bergerak ikut membawanya (kiBawa).
   Letak kapal selalu dibaca dari KI tiap bingkai lewat kiDunia/kiLok/kiDek, tidak dihitung sendiri.
   Pemain lain melihat unit lewat presence "wr": nomor unit + 16 * wujud + 64 perisai + 128 menapak.
   Bentuknya di e_model_wira.js.
   ===================================================================== */
const WIF={// sifat tiap jenis wujud: laju, belok, naik, jarak kamera, tinggi titik pandang
 pesawat:{v:66,b:1.75,n:26,k:1.5,cj:44,cy:9},robot:{v:32,b:5,n:19,k:3.2,cj:56,cy:18},
 gerwalk:{v:46,b:3.4,n:23,k:2.3,cj:52,cy:12},// pesawat berkaki dan berlengan: di antara keduanya
 benteng:{v:60,b:1.25,n:18,k:1.1,cj:112,cy:30}};// unit pendukung raksasa: berat dan selalu melayang
const WIK=[
 {id:'orion',n:'ORION RAVEN X',kd:'ORX-01',dek:[0,50],w:0x5cc8ff,ph:0x38b0ff,mr:'Meriam Sinar',pd:'Pedang Laser',F:[{j:'pesawat',s:2,buat:()=>wrOrionP(WRP.orion)},{j:'robot',s:2.68,buat:()=>wrRobot(WRP.orion,'orion')}]},
 {id:'vanguard',n:'VANGUARD X9',kd:'VX-09',dek:[0,8],w:0x7fd4ff,ph:0xffa033,mr:'Meriam Plasma',pd:'Pedang Sinar',F:[{j:'pesawat',s:2,buat:()=>wrVanguardP(WRP.vanguard)},{j:'robot',s:2.35,buat:()=>wrRobot(WRP.vanguard,'vanguard')}]},
 // u = ukuran dibanding dua unit di atas
 {id:'rajawali',n:'RAJAWALI X3',kd:'RJX-03',dek:[0,-34],u:.74,h:21,w:0xffc46a,ph:0xff9a2e,mr:'Senapan Panjang',pd:'Pedang Sinar',F:[{j:'pesawat',s:1.6,buat:()=>wrRajaP(WRP.rajawali)},{j:'gerwalk',s:1.6,buat:()=>wrRajaG(WRP.rajawali)},{j:'robot',s:2,buat:()=>wrRajaR(WRP.rajawali)}]},
 {id:'satria',n:'SATRIA S4',kd:'STR-04',dek:[0,-76],u:.74,h:21,w:0xff7ad0,ph:0xff6a4a,mr:'Bazoka Lipat',pd:'Pedang Sinar',F:[{j:'pesawat',s:1.45,buat:()=>wrSatriaI(WRP.satria)},{j:'robot',s:2,buat:()=>wrSatriaR(WRP.satria)},{j:'benteng',s:2,buat:()=>wrSatriaB(WRP.satria)}]}];
const WI={on:null,U:[],B:[],auto:0,tk:{},cd:{},sasar:null,hud:0,n:0,lama:0},_wv=new THREE.Vector3(),_ww=new THREE.Vector3(),_wd=new THREE.Vector3(),_wo=new THREE.Object3D(),_wc=new THREE.Color();
const wiF=o=>o.K.F[o.md],wiS=o=>WIF[wiF(o).j],WITF=1.7,wiU_=o=>o.K.u||1,wiTg=o=>({pesawat:5,gerwalk:12,benteng:36}[wiF(o).j]||16)*wiU_(o);// tinggi tengah badan

/* ---------- unit: akar g (y 0 = alas), tiap wujud punya poros sendiri supaya bisa menukik dan miring ---------- */
function wiBuat(K){const g=new THREE.Group();g.userData.nc=true;return{K:Object.assign({h:29,w:[0,0,0,K.w]},K),g,F:[],md:0,ps:{},jl:0,fs:0}}
function wiWujud(o,md){if(o.F[md])return o.F[md];const f=o.K.F[md],m=f.buat(),pv=new THREE.Group(),rb=f.j==='robot',y=rb?14*(o.K.u||1):m.r.tinggi*f.s;pv.position.y=y;m.g.scale.setScalar(f.s);m.g.position.y=rb?-y:0;pv.add(m.g);pv.visible=false;o.g.add(pv);pv.traverse(q=>{q.userData.nc=true;if(q.isMesh)q.castShadow=!GFX.r});if(m.r.sj)m.r.sj.visible=false;
 return o.F[md]={g:pv,m:m.g,r:m.r,j:f.j,y,jo:{g:o.g,r:m.r,K:o.K}}}
// jetRobot melewati benda yang punya md/tf (wujud NAGA), jadi tiap wujud di sini memakai wakilnya sendiri
const wiJet=(o,d,...v)=>{if(!o.tf)jetRobot(o.F[o.md].jo,d,...v)};
function wiPasang(o,md){wiWujud(o,md);o.F.forEach((f,i)=>f&&(f.g.visible=i===md));o.md=md;o.r=o.F[md].r}
// rinci hanya untuk unit yang dekat, satu bagian tiap panggilan
function wiRinci(o,dekat){const f=o.F[o.md];if(!f||o.tf)return;let n=0;f.g.traverse(m=>{const q=m.userData;if(n||!q.rinci||!!q.dk===dekat)return;m.geometry=dekat?q.rinci():q.ringan();q.dk=dekat;n++})}

/* ---------- berubah wujud: tiap bagian meluncur ke bagian yang sesuai pada wujud tujuan ---------- */
const wiBagian=r=>{const L=[],P=(n,s)=>n&&L.push([n,s]),D=(k,s)=>(r[k]||[]).forEach((n,i)=>P(n,s+i));if(r.jenis==='benteng')return[...wiBagian(r.rb).filter(([n])=>!r.rb.lt.includes(n)&&!r.rb.tp.includes(n)&&n!==r.rb.sn&&n!==r.rb.bz&&n!==r.rb.bl),...r.pr.map(n=>[n,'badan'])];if(r.jenis==='pesawat'){P(r.td,'badan');D('nc','bahu');D('sy','sayap');D('sb','bilah');D('kb','paha');D('sr','betis');(r.rd||[]).forEach(n=>P(n,'badan'))}
 else if(r.jenis==='gerwalk'){P(r.td,'badan');D('nc','bahu');D('sy','sayap');D('sb','bilah');D('sr','betis');D('ph','paha');D('lt','betis');D('tp','betis');D('lb','lengan');D('sk','lengan');P(r.sn,'lengan0')}
 else{P(r.td,'badan');P(r.pg,'badan');P(r.kp,'badan');D('bh','bahu');D('lb','bahu');D('sk','bahu');D('sy','sayap');D('sb','bilah');D('ph','paha');D('lt','betis');D('tp','betis');P(r.sn,'bahu0');P(r.bz,'bahu0')}return L};
const wiGerak=(a,b,n)=>[a,b].some(r=>['ph','lt','tp','lb','sk','rd'].some(k=>(r[k]||[]).includes(n))||r.sn===n);
const wiUrai=m=>{const p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();m.decompose(p,q,s);return{p,q,s}};
function wiUbah(o,md,cepat){if(o.tf)wiUbahUsai(o);if(o.md===md)return;const A=wiWujud(o,o.md),B=wiWujud(o,md);if(cepat){wiPasang(o,md);return}
 [A,B].forEach(f=>{if(f.jo.jet_)f.jo.jet_.k=0;f.g.visible=true;f.g.rotation.set(0,0,0)});if(B.j==='robot')wrPose(o,B,{ud:1},0,1);else if(B.j==='gerwalk')wrPoseG(o,B,{ud:1},0,1);const mirip=[A,B].every(f=>f.j==='pesawat'||f.j==='gerwalk');// pesawat dan wujud berkaki berbagi badan: badannya diam, hanya kaki dan lengan yang bergerak
 o.g.updateMatrixWorld(true);const inv=o.g.matrixWorld.clone().invert(),rel=n=>new THREE.Matrix4().multiplyMatrices(inv,n.matrixWorld),G=new THREE.Group(),L=[];G.userData.nc=true;
 const a=wiBagian(A.r),b=wiBagian(B.r),cari=(T,s)=>(T.find(q=>q[1]===s)||T.find(q=>q[1]==='badan'))[0];
 [[a,b,0],[b,a,1]].forEach(([S,T,arah])=>S.forEach(([n,s],i)=>{const tuju=wiUrai(rel(cari(T,s))),diam=mirip&&!wiGerak(A.r,B.r,n),tunda={badan:.12,bahu:.26,sayap:.06,bilah:.1,paha:.2,betis:.3,lengan:.22}[s.replace(/\d$/,'')];n.children.forEach(m=>{if(!m.isMesh)return;const c=new THREE.Mesh(m.geometry,m.material),p=wiUrai(rel(m)),q={p:tuju.p,q:tuju.q,s:p.s.clone().multiplyScalar(diam?1:.45)};c.castShadow=m.castShadow;c.userData.nc=true;G.add(c);if(diam)q.p=p.p.clone(),q.q=p.q.clone();L.push({c,a:p,b:q,arah,tunda:diam?.1:tunda,diam})})}));
 A.g.visible=B.g.visible=false;o.g.add(G);o.tf={t:0,G,L,ke:md,e:0};wiUbahPose(o)}
function wiUbahPose(o){const u=o.tf.t/WITF;o.tf.L.forEach(q=>{const v=jepit((u-q.tunda*.75)/.62,0,1),e=v*v*v*(v*(6*v-15)+10),k=q.arah?1-e:e,l=k<.5;q.c.visible=l;if(!l)return;const m=q.diam?0:Math.sin(e*Math.PI);q.c.position.lerpVectors(q.a.p,q.b.p,k);q.c.position.x*=1+.24*m;q.c.position.y+=m*1.4;q.c.quaternion.copy(q.a.q).slerp(q.b.q,k);q.c.scale.lerpVectors(q.a.s,q.b.s,k)})}
function wiUbahUsai(o){const T=o.tf;if(!T)return;o.g.remove(T.G);o.tf=null;wiPasang(o,T.ke)}
function wiUbahTick(o,dt){const T=o.tf;if(!T)return;T.t+=dt;const p=o.g.position,u=T.t/WITF;if(Math.random()<dt*(GFX.r?14:50)){const a=Math.random()*6.283,r=5+Math.random()*5;ptk(p.x+Math.cos(a)*r,p.y+3+u*22,p.z+Math.sin(a)*r,{c:0xffffff,c1:o.K.ph,v:[Math.cos(a)*9,3+Math.random()*7,Math.sin(a)*9],t:.55,s:1.7,s1:.2})}
 [.34,.55,.82].forEach((m,i)=>{if(u>m&&!(T.e&1<<i)){T.e|=1<<i;if(o.dekat!==false)bunyi('pukul',{v:.4+i*.12,r:1.4-i*.35})}});if(T.t>=WITF)wiUbahUsai(o);else wiUbahPose(o)}

/* ---------- gerak badan robot ----------
   s: jalan 0..1, fase langkah, ud 0 menapak .. 1 terbang, lari maju, tb menembak, tu sudut bidik ke atas, tebas 0..1, jaga */
function wrPose(o,F,s,dt,paksa){const r=F.r,g=o.ps,k=(v,n,c=7)=>g[n]=paksa||g[n]===undefined?v:g[n]+(v-g[n])*Math.min(1,dt*c),S=Math.sin,C=Math.cos,ud=k(s.ud||0,'ud',5),dr=1-ud,j=k(s.jalan||0,'j',7)*dr,f=(s.fase||0)*6.283,tb=k(s.tb?1:0,'tb',11),jg=k(s.jaga?1:0,'jg',9),lj=k(s.lari||0,'lj',4)*ud,w=(o.wk=(o.wk||0)+dt),nf=S(w*1.5),te=s.tebas>=0?s.tebas:-1,tk=te>=0?1-halus(.3,.5,te):0,hb=te>=0?halus(.3,.52,te)*(1-halus(.8,1,te)):0;let kaki=0;
 [0,1].forEach(i=>{const e=i?1:-1,a=f+i*Math.PI,sb=.24-.17*j,ay=Math.max(0,C(a));let p=-.06-S(a)*.52*j,l=.12+j*(.16+ay*.95);p=p*dr+(.16+i*.14-.5*lj*0+.35*lj)*ud;l=l*dr+(.42-i*.12+.25*lj)*ud;r.ph[i].rotation.set(p,e*.2*(1-j),e*(sb*dr+.1*ud));r.lt[i].rotation.x=l;const tp=-(p+l)*dr+(.55+.3*lj)*ud;r.tp[i].rotation.set(tp-ay*.2*j,0,-e*sb*dr);kaki=Math.max(kaki,(2.6*C(p)+2.92*C(p+l))*C(sb))});
 r.pg.position.y=(kaki+.6)*dr+r.pg0*ud+nf*.03;r.pg.rotation.set(0,S(f)*.09*j,0);r.td.rotation.set((.05+.13*j)*dr+.05*nf*.3+hb*.22-tk*(te>=0?.12:0),-S(f)*.16*j+(te>=0?-.55*tk+.75*hb:0)-tb*.12,0);r.kp.rotation.set(-r.td.rotation.x-(s.tu||0)*.4*tb,-r.td.rotation.y*.7+S(w*.5)*.12*(1-j)*(1-tb),0);
 [0,1].forEach(i=>{const e=i?1:-1,a=f+(1-i)*Math.PI;let x=(.04+S(a)*-.42*j)*dr+(.2+.45*lj)*ud,z=.3-.06*j+.12*ud,y=0,q=-.3-.3*j-.15*ud;
  if(!i){x+=(-.72-(s.tu||0)-x)*tb;q+=(-.85-q)*tb;z+=(.16-z)*tb;r.sn.rotation.x=-(x+q)*tb-(s.tu||0)*tb-.12*(1-tb)}
  if(i&&jg){x+=(-1.0-x)*jg;q+=(-1.1-q)*jg;y=-.5*jg}
  if(i&&te>=0){const m=tk>0&&te<.3?halus(0,.3,te):1;x+=(-2.7*tk-.75*(1-tk)-x)*m*(te>.8?1-halus(.8,1,te):1);q+=(-.9*tk-.12-q)*m;z+=(.5*tk-.35*hb-z)*m}
  r.lb[i].rotation.set(x,y,e*z);r.sk[i].rotation.set(q,0,-e*.18*(1-tb*(1-i)));
  r.sy[i].rotation.set(.12*lj+nf*.012,e*(.1*ud),e*(.05+.34*ud+.04*nf+.1*tb+.2*hb));r.sb[i].rotation.set(-.05*ud,0,e*(.16*ud+.02*nf))});
 r.sj.visible=te>=0;if(te>=0)r.sj.scale.set(1,Math.min(1,te*7,(1-te)*6)+.02,1);if(r.bz){const b=!o.rfl;r.bz.visible=b;r.rf.visible=!b;r.bl.visible=!b}}
// unit pendukung: melayang, bilah kakinya mengembang, meriamnya tersentak saat menembak
function wrPoseB(o,F,s,dt){const r=F.r,g=o.ps,k=(v,n,c=5)=>g[n]=g[n]===undefined?v:g[n]+(v-g[n])*Math.min(1,dt*c),w=(o.wk=(o.wk||0)+dt),lj=k(s.lari||0,'lj',2.5),te=s.tebas>=0?s.tebas:-1,tk=te>=0?halus(0,.3,te)*(1-halus(.3,.5,te)):0,hb=te>=0?halus(.3,.52,te)*(1-halus(.75,1,te)):0,st=o.sent=Math.max(0,(o.sent||0)-dt*1.6);
 F.g.position.y=F.y+Math.sin(w*.9)*.5;r.kk.forEach((n,i)=>n.rotation.set(.42*lj+Math.sin(w*1.1+i)*.02,0,0));r.mr.position.z=-.6-1.6*st;r.mr.rotation.x=k(s.tb?-(s.tu||0):0,'mx',6);r.lc.rotation.set(-1.1*tk+.35*hb,-.5*tk+.7*hb,0);r.rb.kp.rotation.set(-(s.tu||0)*.5,Math.sin(w*.5)*.14,0);
 r.sj.visible=te>=0;if(te>=0)r.sj.scale.setScalar(Math.min(1,te*7,(1-te)*6)+.02)}
// wujud berkaki: lutut menekuk ke belakang, badan tetap seperti pesawat
function wrPoseG(o,F,s,dt,paksa){const r=F.r,g=o.ps,k=(v,n,c=7)=>g[n]=paksa||g[n]===undefined?v:g[n]+(v-g[n])*Math.min(1,dt*c),S=Math.sin,C=Math.cos,ud=k(s.ud||0,'ud',5),dr=1-ud,j=k(s.jalan||0,'j',7)*dr,f=(s.fase||0)*6.283,tb=k(s.tb?1:0,'tb',11),jg=k(s.jaga?1:0,'jg',9),lj=k(s.lari||0,'lj',4)*ud,w=(o.wk=(o.wk||0)+dt),nf=S(w*1.5),te=s.tebas>=0?s.tebas:-1,tk=te>=0?1-halus(.3,.5,te):0,sk=F.m.scale.y;let kaki=0;
 [0,1].forEach(i=>{const e=i?1:-1,a=f+i*Math.PI,ay=Math.max(0,C(a));let p=.5-S(a)*.5*j-ay*.12*j,l=-.95-ay*.55*j;p=p*dr+(.42+i*.1+.75*lj+nf*.03)*ud;l=l*dr+(-.7-i*.08+.45*lj)*ud;const sb=.17-.08*j;r.ph[i].rotation.set(p,0,e*(sb*dr+.13*ud));r.lt[i].rotation.x=l;r.tp[i].rotation.set(-(p+l)*dr+(.5+.35*lj)*ud,0,-e*sb*dr);kaki=Math.max(kaki,(2.6*C(p)+2.92*C(p+l))*C(sb))});
 F.g.position.y=F.y*ud+((kaki+.57)*RJK+.55)*sk*dr+(ud*nf*.2);
 [0,1].forEach(i=>{const e=i?1:-1;let x=-.2+.35*lj-S(f+(1-i)*Math.PI)*.12*j,q=-.75,z=.34;if(!i){x+=(-.45-x)*tb;q+=(-.75-q)*tb}if(i&&jg){x+=(-1-x)*jg;q+=(-.7-q)*jg}if(i&&te>=0){x=-2.2*tk-.6*(1-tk);q=-.6*tk-.1;z=.6}r.lb[i].rotation.set(x,0,e*z);r.sk[i].rotation.set(q,0,-e*.16);if(!i)r.sn.rotation.x=-(x+q)-(s.tu||0)*tb-(s.angguk||0)});
 r.sj.visible=te>=0;if(te>=0)r.sj.scale.set(1,Math.min(1,te*7,(1-te)*6)+.02,1)}
function wiPose(o,s,dt){if(o.tf)return;const F=o.F[o.md];if(!F)return;const g=o.ps,k=(v,n,c)=>g[n]=g[n]===undefined?v:g[n]+(v-g[n])*Math.min(1,dt*c);F.g.rotation.set(k(s.angguk||0,'ag',4),0,k(s.miring||0,'mr',4),'YXZ');
 if(F.j==='benteng')return wrPoseB(o,F,s,dt);if(F.j==='gerwalk')return wrPoseG(o,F,s,dt);if(F.j!=='pesawat')return wrPose(o,F,s,dt);const r=F.r,b=k(s.ud?0:1,'rd',2.4);r.rd.forEach(n=>{n.visible=b>.04;n.scale.setScalar(Math.max(.05,b))});const w=o.wk=(o.wk||0)+dt;r.sy.forEach((n,i)=>{n.rotation.z=(i?1:-1)*(S_wi(w*2.1)*.012+.03*(s.ud?1:0))});F.g.position.y=F.y+(s.ud?Math.sin(w*1.3)*.25:0)}
const S_wi=Math.sin;

/* ---------- letak: geladak atau dunia ---------- */
WIK.forEach((K,i)=>{const o=Object.assign(wiBuat(K),{i,x:0,y:0,z:0,h:0,vx:0,vy:0,vz:0,hp:100,ps_:0,dek:[...K.dek,0],lama:0,siap:0,tanah:true});o.ob=[1e6,0,0,0,-1];KIHL.push(o.ob);
 o.bn={name:K.n,verb:'Naik ',btn:'NAIK',x:1e6,z:0,r:5,ada:()=>!WI.on&&!!o.F[0]&&!(KI.gun>=0)&&(o.jg?!(o.tunggu>0)&&Math.abs(pl.position.y-kiDek())<4:!o.tf&&Math.abs(pl.position.y-o.y)<4),talk:()=>o.jg?wjPanggil(o):wiNaik(o)};BNO.push(o.bn);WI.U.push(o)});
const wiDiDek=(x,z,y)=>KI.a>=0&&Math.abs(y-kiDek())<1.6&&kpDalam(...kiLok(x,z));
function wiHalangDek(o){const q=o.ob;if(!o.dek||o===WI.on){q[4]=-1;q[0]=1e6;return}q[0]=o.dek[0];q[1]=o.dek[1];if(wiF(o).j==='pesawat'&&Math.abs(Math.sin(o.dek[2]))<.4){q[2]=2.6;q[3]=11;q[4]=6}else{q[2]=5.5;q[3]=0;q[4]=wiF(o).j==='pesawat'?6:29}}
function wiPulangkan(o){o.dek=[...o.K.dek,0];o.lama=0;o.hp=100;wiUbahUsai(o);if(o.F[0])wiPasang(o,0);wiHalangDek(o)}

/* ---------- naik dan turun ---------- */
function wiNaik(o){if(ACT||DRIVE||FLY||B||RKA.on||WI.on||KI.gun>=0||KI.km>0||NG.air)return;if(RIDE.on)rideOff();if(!o.F[0])return;const p=pl.position;WI.on=o;WI.auto=0;WI.tk={};WI.cd={};WI.sasar=null;wiHalangDek(o);o.dek=null;o.vx=o.vy=o.vz=0;o.tanah=true;o.en=100;o.ps_=0;p.set(o.x,o.y,o.z);pl.rotation.y=o.h;yaw=o.h+Math.PI;pl.visible=false;window.__terbang=WI.kunci;document.body.classList.add('wira');bunyi('isi',{v:.7});SFX2.thud();wiTombol();
 if(!WI.tahu){WI.tahu=1;toast(o.K.n+' siap!',sentuh()?'Tahan ▲ untuk lepas landas, joystick untuk terbang, UBAH untuk jadi robot':'Spasi naik · C turun · WASD terbang · T berubah · F tembak · E keluar',7000)}else toast(o.K.n,'Sistem menyala. Selamat terbang, Pilot!')}
WI.kunci=()=>true;
function wiTurun(paksa){const o=WI.on;if(!o)return;if(!o.tanah&&!paksa){if(WI.auto){if(WI.auto<2){WI.auto=0;toast('Kendali kembali padamu','Terbang bebas lagi')}return}WI.auto=1;toast('🏠 Pulang ke Nusantara',sentuh()?'Unit terbang sendiri dan mendarat. Tekan lagi untuk membatalkan':'Unit terbang sendiri dan mendarat. Tekan E lagi untuk membatalkan');return}
 if(o.tf)wiUbahUsai(o);const p=pl.position,di=wiDiDek(o.x,o.z,o.y);if(di){const[a,b]=kiLok(o.x,o.z);o.dek=[a,b,beda(o.h,KI.h)]}else o.dek=null;o.tunggu=12;WI.on=null;WI.auto=0;o.lama=0;wiHalangDek(o);window.__terbang=null;window.__camJ=0;window.__camY=0;document.body.classList.remove('wira');HKEY.up=HKEY.dn=false;let ok=false;
 cari:for(const r of[7.5,10,13,17])for(let k=0;k<12;k++){const a=o.h+Math.PI/2+(k%2?1:-1)*Math.ceil(k/2)*.524,x=o.x+Math.sin(a)*r,z=o.z+Math.cos(a)*r,y=groundAt(x,z,o.y+.4);if(Math.abs(y-o.y)<1.4&&!hit(x,z,y)&&!inPool(x,z)){p.set(x,y,z);yaw=a;ok=true;break cari}}
 if(!ok)p.set(o.x,o.y,o.z);vy=0;pl.visible=true;pl.rotation.y=yaw+Math.PI;cam.position.set(p.x+Math.sin(yaw)*9,p.y+5,p.z+Math.cos(yaw)*9);if(di)KI.on=true;if(PET_ON){const q=petObj();q.g.visible=true;q.g.position.set(p.x+1.5,p.y,p.z+1)}WI.lamp&&(WI.lamp.visible=false);$('wiX').style.display='none'}

/* ---------- peluru, rudal, dan meriam ---------- */
const WIP=new THREE.InstancedMesh(SRI.geometry,SRI.material,96);WIP.setColorAt(0,_wc.set(0xffffff));WIP.count=0;WIP.frustumCulled=false;WIP.userData.nc=true;WIP.renderOrder=6;WIP.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(WIP);
const WIM=[0,1].map(()=>{const s=new THREE.Mesh(tabungC(),cahayaM(0x63d2ff));s.visible=false;s.userData.nc=true;s.frustumCulled=false;s.renderOrder=6;scene.add(s);return s});
const wiMusuh=()=>{const L=KI.raid?KI.E.filter(e=>!e.mati):[];if(KI.raid&&KI.induk&&!KI.induk.mati&&KI.induk.masuk)L.push(KI.induk);return L};
const wiUlu=(o,i,v)=>{const F=o.F[o.md],r=F.r;o.g.updateMatrixWorld(true);if(F.j==='pesawat'){if(o.K.id==='rajawali')v.set(0,-1.14,3.2);else if(o.K.id==='satria')v.set(i%2?1.05:-1.05,-.5,2.6);else v.set((i%2?1:-1)*(o.K.id==='orion'?.17:.5),-.35,7.6);return r.td.localToWorld(v)}if(F.j==='benteng')return i%2?r.lc.localToWorld(v.set(0,-.05,10.4)):r.mr.localToWorld(v.set(0,0,17));if(r.bz&&!o.rfl)v.set(-.28,1.05,7.5);else v.set(0,.0,4.3);return r.sn.localToWorld(v)};
const wiArah=(o,dari,v)=>{const e=WI.sasar;if(e)return v.set(e.x,e.y,e.z).addScaledVector(_wd.set(e.vx||0,e.vy||0,e.vz||0),dari.distanceTo(v)/340).sub(dari).normalize();const k=WI.angk;return v.set(Math.sin(WI.arah)*Math.cos(k),Math.sin(k),Math.cos(WI.arah)*Math.cos(k))};
function wiPeluru(a,o){if(WI.B.length<96)WI.B.push(Object.assign({x:a.x,y:a.y,z:a.z,t:0,u:1.7},o))}
function wiKena(q,v,e){if(q.lawan){const o=WI.on;if(!o)return;if(o.ps_>0){impactFX(v,0x7fe3ff,5);if(WI.per){WI.per.k=.6}return}o.hp-=q.k;o.kl=5;impactFX(v,0xff5ac0,4);bunyi('pukul',{v:.3,r:1.3});if(o.hp<=0&&WI.auto<2){o.hp=0;WI.auto=2;if(o.tf)wiUbahUsai(o);toast('⚠️ Zirah habis!','Unit pulang ke geladak untuk diperbaiki')}return}
 if(q.rudal){ledakFX(v,10,0xff8a2a);q.jg?kiBunyi('ledak',.35,v.x,v.y,v.z,{r:1.1}):bunyi('ledak',{v:.35,r:1.1})}else impactFX(v,q.c,2.6);if(e)kiLuka(e,q.k,v,!q.jg)}
function wiPeluruTick(dt){let n=0;const L=wiMusuh();WI.B=WI.B.filter(q=>{q.t+=dt;if(q.t>q.u)return false;const e=q.e&&!q.e.mati?q.e:null;if(q.lawan&&WI.on){_ww.set(WI.on.x,WI.on.y+WI.tg,WI.on.z).sub(_wv.set(q.x,q.y,q.z));const d=_ww.length();if(d<q.v*dt+7){wiKena(q,_wv);return false}q.d.lerp(_ww.divideScalar(d),Math.min(1,dt*.9)).normalize()}
  else if(e){_ww.set(e.x,e.y,e.z).sub(_wv.set(q.x,q.y,q.z)).normalize();q.d.lerp(_ww,Math.min(1,dt*(q.rudal?1.5+q.t*7:9))).normalize()}
  if(q.rudal){q.v=Math.min(190,q.v+dt*170);if(Math.random()<dt*(GFX.r?16:55))ptk(q.x,q.y,q.z,{sel:'asap',n:1,c:0xf0eef2,c1:0x8a8790,t:.9,s:.9,s1:3.4,a:.5,vr:.5})}
  const s=q.v*dt;if(!q.lawan)for(const m of L){const B_=m.besar,X=m.x-q.x,Y=m.y-q.y,Z=m.z-q.z,t=jepit(X*q.d.x+Y*q.d.y+Z*q.d.z,0,s),a=X-q.d.x*t,b=Y-q.d.y*t,c=Z-q.d.z*t;if(B_?a*a/3600+b*b/420+c*c/3600<1:a*a+b*b+c*c<(m.r+2.5)**2){wiKena(q,_wv.set(q.x+q.d.x*t,q.y+q.d.y*t,q.z+q.d.z*t),m);return false}}
  q.x+=q.d.x*s;q.y+=q.d.y*s;q.z+=q.d.z*s;if(q.y<.3){if(!GFX.r)for(let i=0;i<4;i++)ptk(q.x,.4,q.z,{sel:'lembut',c:0xffffff,c1:0xc8ecf6,v:[serak(4),7+Math.random()*6,serak(4)],g:14,t:.8,s:.7,s1:1.8,a:.7});return false}
  if(n<96){_wo.position.set(q.x,q.y,q.z);_wo.rotation.set(0,0,0);_wo.lookAt(q.x+q.d.x,q.y+q.d.y,q.z+q.d.z);_wo.scale.set(q.w,q.w,q.l);_wo.updateMatrix();WIP.setMatrixAt(n,_wo.matrix);WIP.setColorAt(n++,_wc.setHex(q.c))}return true});
 if(n||WIP.count){WIP.count=n;if(n){WIP.instanceMatrix.needsUpdate=true;WIP.instanceColor.needsUpdate=true}}
 WIM.forEach(m=>{if(!m.visible)return;m.t-=dt;if(m.t<=0){m.visible=false;return}const w=m.w*Math.min(1,m.t*7)*(1+.1*Math.sin(m.t*90));m.scale.set(w,w,m.L)})}
function wiSenjata(o,dt,bisa){const T=WI.tk,C=WI.cd,rob=wiF(o).j!=='pesawat';for(const k in C)C[k]=Math.max(0,C[k]-dt);o.ps_=Math.max(0,o.ps_-dt);
 // sasaran: musuh terdekat dengan arah pandang
 {let b=null,s=.8;const k=-Math.sin(pitch)*.6;for(const e of wiMusuh()){const X=e.x-o.x,Y=e.y-o.y-WI.tg,Z=e.z-o.z,D=Math.hypot(X,Y,Z)||1;if(D>460)continue;const c=(X*Math.sin(WI.arah)+Z*Math.cos(WI.arah))/Math.hypot(X,Z)*Math.min(1,.55+.45*Math.hypot(X,Z)/D)-D*.0005+(e===WI.sasar?.05:0)-(e.besar?.12:0);if(c>s){s=c;b=e}}WI.sasar=b}
 if(!bisa||o.tf){o.tb=0;return}const tekan=k=>{const q=T[k];T[k]=0;return q};o.tb=Math.max(0,(o.tb||0)-dt);
 if((T.tembak||keys.KeyF)&&!C.tembak){C.tembak=rob?.13:.1;o.tb=.5;o.rfl=1;WI.n++;const a=wiUlu(o,WI.n,new THREE.Vector3()),d=wiArah(o,a,new THREE.Vector3());wiPeluru(a,{d,e:WI.sasar,v:340,c:o.K.w,w:.75,l:11,k:.24});ptk(a.x+d.x,a.y+d.y,a.z+d.z,{sel:'bintang',c:0xffffff,c1:o.K.w,t:.09,s:4,s1:1.5,a:.85});if(WI.n%2)bunyi('meriam',{v:.16,r:1.75})}
 if(tekan('meriam')&&!C.meriam){C.meriam=6;o.tb=.9;o.rfl=0;WI.isi=.34;bunyi('isi',{v:.7,r:1.5})}
 if(WI.isi>0){WI.isi-=dt;const a=wiUlu(o,0,_wv);if(o.K.F[o.md].j==='pesawat')a.set(a.x,a.y,a.z);if(Math.random()<dt*90)ptk(a.x+serak(5),a.y+serak(5),a.z+serak(5),{c:0xffffff,c1:o.K.w,t:.22,s:2.4,s1:.3,a:.9});if(WI.isi<=0){const u=wiUlu(o,0,new THREE.Vector3()),d=wiArah(o,u,new THREE.Vector3()),m=WIM[0];m.position.copy(u);m.lookAt(_ww.copy(u).add(d));const bt=wiF(o).j==='benteng';if(bt)o.sent=1;m.L=420;m.w=bt?5.5:2.7;m.t=.55;m.visible=true;m.material.uniforms.c.value.setHex(o.K.w);bunyi('meriam',{v:.9,r:.7});bunyi('surya',{v:.4,r:1.5});kejutFX(u.x,u.y,u.z,12,o.K.w,.4,1);
   for(const e of wiMusuh()){const X=e.x-u.x,Y=e.y-u.y,Z=e.z-u.z,t=X*d.x+Y*d.y+Z*d.z;if(t<0||t>420)continue;const D=Math.hypot(X-d.x*t,Y-d.y*t,Z-d.z*t);if(D<(e.besar?45:bt?20:13)){const v=_ww.copy(u).addScaledVector(d,t);ledakFX(v,e.besar?20:11,o.K.w);kiLuka(e,e.besar?bt?9:5:bt?4:2.2,v,true)}}}}
 if(tekan('rudal')&&!C.rudal){C.rudal=8;const L=wiMusuh(),n=wiF(o).j==='benteng'?16:8;o.tb=.4;for(let i=0;i<n;i++){const s=i%2?1:-1,h=o.h,a=_wv.set(o.x+Math.cos(h)*s*(4+i*.5),o.y+WI.tg+(n>8?10:4),o.z-Math.sin(h)*s*(4+i*.5)),d=new THREE.Vector3(Math.sin(h)*.8+Math.cos(h)*s*.5,.55+Math.random()*.3,Math.cos(h)*.8-Math.sin(h)*s*.5).normalize(),e=L.length?(WI.sasar&&i<3?WI.sasar:L[i%L.length]):null;wiPeluru(a,{d,e,v:46+i*3,c:0xffb050,w:.9,l:5,k:.75,rudal:1,u:4.2})}bunyi('semprot',{v:.8,r:.8});bunyi('semprot',{v:.6,r:1.2,t:.12})}
 if(tekan('perisai')&&!C.perisai){C.perisai=15;o.ps_=6;bunyi('perisai',{v:.8});if(!GFX.r)kejutFX(o.x,o.y+WI.tg,o.z,16,0x7fe3ff,.5,1)}
 if(tekan('tebas')){if(!rob)WI.les=WI.les>0?0:3.2;else if(!C.tebas){C.tebas=1.1;WI.sl={t:0};bunyi('ayun',{v:.8,r:.7})}}
 if(WI.sl){const q=WI.sl;q.t+=dt/.75;const e=WI.sasar;if(e&&!e.besar&&q.t<.42){_ww.set(e.x-o.x,e.y-o.y-WI.tg,e.z-o.z);const D=_ww.length();if(D>13&&D<130){_ww.divideScalar(D);const v=Math.min(150,D*5);o.vx=_ww.x*v;o.vy=_ww.y*v;o.vz=_ww.z*v;o.h+=beda(Math.atan2(_ww.x,_ww.z),o.h)*Math.min(1,dt*12)}}
  if(q.t>.4&&!q.k){q.k=1;const bt=wiF(o).j==='benteng'?26:11,v=_wv.set(o.x+Math.sin(o.h)*bt,o.y+WI.tg+(bt>11?-6:1),o.z+Math.cos(o.h)*bt);wiSabet(o,v);bunyi('petir',{v:.4,r:1.5});for(const m of wiMusuh())if(Math.hypot(m.x-v.x,m.y-v.y,m.z-v.z)<(m.besar?70:24)){kiLuka(m,m.besar?4:3,_ww.set(m.x,m.y,m.z).clone(),true)}}
  if(q.t>=1)WI.sl=null}}
const wiSabet=(o,v)=>{const bs=wiF(o).j==='benteng'?1.8:1,m=new THREE.Mesh(gget('wisbt',()=>new THREE.RingGeometry(9,15,40,1,-1.2,2.7)),addM(0xff5a7a,.95));m.position.copy(v).addScaledVector(_ww.set(Math.sin(o.h),0,Math.cos(o.h)),-6);m.rotation.set(-.95,0,0);m.rotation.order='YXZ';m.rotation.y=o.h;m.material.side=THREE.DoubleSide;m.userData.nc=true;fx(m,.32,(q,k)=>{q.scale.setScalar((.75+k*.6)*bs);q.material.opacity=(1-k)*.95})};

/* ---------- mengemudi ---------- */
const wiTitikH=[[0,0],[5,0],[-5,0],[0,6],[0,-6]],wiHalang=(o,x,z,y)=>wiTitikH.some(([a,b])=>nagaHalang(x+a,z+b,y+.5))||y<40&&x>-600&&hit(x,z,y+.5)||x<-600&&(nagaHalang(x,z,y+12)||wiF(o).j!=='pesawat'&&nagaHalang(x,z,y+24*wiU_(o)));
const wiLaut=(x,z)=>x<-440&&z>-900&&x<ptGaris(z)-1||!!window.__diKapal&&kiDiLaut(x,z),wiLantai=(o,x,z,y)=>{const f=groundAt(x,z,y+.6);if(wiF(o).j==='benteng')return[(wiLaut(x,z)?Math.max(f,PNTI.SL+2):f)+2.5,true];/* tidak pernah menapak */return wiLaut(x,z)&&f<3&&!wiDiDek(x,z,f)?[PNTI.SL+3.5,true]:[f,false]};
function wiKemudi(o,dt,bisa){const p=pl.position,S=wiS(o),rob=wiF(o).j!=='pesawat';o.x=p.x;o.y=p.y;o.z=p.z;/* kapal bisa memutar pemain di geladak */if(o.tanah&&!o.gerak)o.h=pl.rotation.y;
 let f=0,r=0,u=0;if(bisa&&!WI.auto){if(keys.KeyW||keys.ArrowUp)f++;if(keys.KeyS||keys.ArrowDown)f--;if(keys.KeyD||keys.ArrowRight)r++;if(keys.KeyA||keys.ArrowLeft)r--;f-=jy;r+=jx;if(keys.Space||WI.tk.naik)u++;if(keys.KeyC||WI.tk.turun)u--}
 let l=Math.min(1,Math.hypot(f,r));if(l<.12)l=0;const les=(keys.ShiftLeft||keys.ShiftRight||WI.les>0)&&l>0&&o.en>1;WI.les=Math.max(0,(WI.les||0)-dt);o.en=jepit(o.en+(les?-16:11)*dt,0,100);if(les&&!o.les){bunyi('semprot',{v:.8,r:.55});if(!GFX.r)kejutFX(o.x,o.y+WI.tg,o.z,11,o.K.ph,.4,1)}o.les=les;
 let vx=0,vz=0,vm=S.v*(les?1.75:1),A=o.h;
 if(WI.auto){const[a,b]=kiDunia(...o.K.dek),X=a-o.x,Z=b-o.z,D=Math.hypot(X,Z),dy=kiDek();if(o.tf);else if(o.md!==0&&D<60&&!WI.ub){WI.ub=1;wiUbah(o,0)}
  if(D>2.5){const aman=o.y>dy+22||D>150;A=D>14?Math.atan2(X,Z):KI.h;const v=aman?Math.min(80,D*1.1+2):0;vx=X/D*v;vz=Z/D*v;u=jepit((dy+30-o.y)*.08,-1,1.4)}else{A=KI.h;vx=X*2;vz=Z*2;u=o.y>dy+7?-1:-.28}
  o.h+=jepit(beda(A,o.h),-1.6*dt,1.6*dt)}
 else if(l){A=Math.atan2(-Math.sin(yaw)*f+Math.cos(yaw)*r,-Math.cos(yaw)*f-Math.sin(yaw)*r);const b=beda(A,o.h),bl=jepit(b,-S.b*dt,S.b*dt);o.h+=bl;if(rob){const v=(o.tanah?17:vm)*l;vx=Math.sin(A)*v;vz=Math.cos(A)*v}else{const v=vm*l*(.3+.7*Math.max(0,Math.cos(b)));vx=Math.sin(o.h)*v;vz=Math.cos(o.h)*v}
  yaw+=beda(o.h+Math.PI,yaw)*Math.min(1,dt*(rob?.55:1.15)*(f<-.4?.35:1))}
 else if(rob&&o.tb>0)o.h+=beda(WI.arah,o.h)*Math.min(1,dt*6);
 const[fl,laut]=wiLantai(o,o.x,o.z,o.y),tg=o.y-fl;if(!WI.sl||WI.sl.t>.42){const k=Math.min(1,dt*(o.tanah?8:S.k));o.vx+=(vx-o.vx)*k;o.vz+=(vz-o.vz)*k;
  let n=u*S.n;/* pesawat yang mulai maju terangkat sendiri supaya roda tidak menyeret */if(!rob&&l&&!WI.auto&&tg<7&&u>=0)n=Math.max(n,9);o.vy+=(n-o.vy)*Math.min(1,dt*3)}
 let nx=o.x+o.vx*dt,nz=o.z+o.vz*dt,ny=o.y+o.vy*dt;const atap=Math.max(o.x<-450?270:150,window.__diKapal?KI.y+150:0);if(ny>atap)ny=Math.max(atap,o.y-30*dt);
 if(!heliIn(nx,nz)){if(heliIn(o.x,o.z)){nx=o.x;nz=o.z;o.vx*=-.3;o.vz*=-.3;if(!(WI.bt>0)){WI.bt=4;toast('Batas wilayah terbang','Berbalik arah, Pilot')}}}WI.bt=(WI.bt||0)-dt;
 if(!WI.auto&&!wiHalang(o,o.x,o.z,o.y)){if(wiHalang(o,nx,nz,o.y)){if(!wiHalang(o,nx,o.z,o.y)){nz=o.z;o.vz=0}else if(!wiHalang(o,o.x,nz,o.y)){nx=o.x;o.vx=0}else{nx=o.x;nz=o.z;o.vx*=-.2;o.vz*=-.2}}if(wiHalang(o,nx,nz,ny)&&!(ny<o.y&&tg<1.5)){ny=o.y;o.vy=0}}
 const[f2,l2]=wiLantai(o,nx,nz,Math.max(ny,o.y)),ad=o.tanah;if(ny<=f2+.02){ny=Math.max(f2,Math.min(ny+20*dt,f2));if(WI.auto&&!wiDiDek(nx,nz,f2)){o.vy=6;o.tanah=false}else if(o.vy<=0){if(!ad&&!l2&&o.vy<-1){dustFX(nx,nz,18);SFX2.thud();if(rob)bunyi('pukul',{v:.8,r:.5})}o.vy=0;o.tanah=!l2;if(o.tanah&&WI.auto){const beres=WI.auto;WI.auto=0;WI.ub=0;if(beres>1){o.hp=70;toast('🔧 Perbaikan selesai','Zirah pulih. Siap terbang lagi!')}else toast('Mendarat di geladak',(sentuh()?'Tekan KELUAR':'Tekan E')+' untuk turun')}}}else if(o.tanah&&(ny>f2+.25||rob&&ny<f2+.25&&u>0)){o.tanah=false;if(u>0){dustFX(nx,nz,22);bunyi('semprot',{v:.9,r:.6})}}else if(o.tanah&&o.vy<=0)ny=f2;
 o.x=nx;o.y=ny;o.z=nz;p.set(nx,ny,nz);pl.rotation.y=o.h;vy=0;onG=false;o.gerak=l>0||WI.auto;
 // zirah pulih saat tidak terkena tembakan
 o.kl=Math.max(0,(o.kl||0)-dt);if(!o.kl)o.hp=Math.min(100,o.hp+dt*(o.tanah?14:4));
 const sp=Math.hypot(o.vx,o.vz),sd=Math.sin(o.h),cd=Math.cos(o.h),mj=o.vx*sd+o.vz*cd,bh=beda(o.h,o.hl??o.h)/Math.max(dt,.001);o.hl=o.h;o.sp=sp;
 const jl=o.tanah?Math.min(1,sp/14):0;o.fs+=sp*dt/27/wiU_(o);if(rob&&o.tanah&&jl>.3){const q=Math.floor(o.fs*2);if(q!==o.lk){o.lk=q;bunyi('pukul',{v:.5,r:.45});dustFX(o.x,o.z,6)}}
 const tu=o.tb>0?Math.asin(jepit(wiArah(o,_wv.set(o.x,o.y+WI.tg,o.z).clone(),_ww).y,-.8,.9)):0;
 wiPose(o,rob?{jalan:jl,fase:o.fs,ud:o.tanah?0:1,lari:jepit(mj/45,0,1),angguk:o.tanah?0:jepit(mj*.011,-.25,.75),miring:o.tanah?0:jepit(-(o.vx*cd-o.vz*sd)*.012,-.4,.4),tb:o.tb>0,tu,tebas:WI.sl?WI.sl.t:-1,jaga:o.ps_>0}:{ud:tg>9||sp>25,angguk:jepit(-o.vy*.017,-.5,.42)+(sp<8?0:.02),miring:jepit(-bh*.52,-.95,.95)*Math.min(1,sp/30)},dt);
 WI.arah=yaw+Math.PI;WI.angk=jepit(-(pitch-.28)*.8,-.6,.6);o.g.position.set(nx,ny,nz);o.g.rotation.y=o.h;
 // semburan mesin
 if(!o.tf){const d=les?1.7:rob?(o.tanah?0:.55+Math.min(.5,sp/60)+(o.vy>4?.3:0)):(o.tanah?.16:.42+sp/90+(o.vy>4?.2:0));if(d>0)wiJet(o,d,o.vx,o.vy,o.vz,fl)}
 if(les&&!GFX.r&&Math.random()<dt*30){const s=Math.random()<.5?-1:1,w=rob?11:13.6;ptk(o.x+cd*s*w-sd*4,o.y+WI.tg,o.z-sd*s*w-cd*4,{sel:'garis',c:0xffffff,c1:0xbfe8ff,v:[-o.vx*.05,0,-o.vz*.05],t:.6,s:1.3,s1:.3,a:.6})}}
// pesawat Nox di dekat unit ikut menembak ke arahnya
function wiDiserang(o,dt){if(!KI.raid||o.tanah&&WI.auto)return;for(const e of KI.E){if(e.mati||e.lari)continue;const d=Math.hypot(e.x-o.x,e.y-o.y,e.z-o.z);if(d>190)continue;e.wt=(e.wt??1+Math.random()*2)-dt;if(e.wt>0)continue;e.wt=1.5+Math.random()*1.7;const v=new THREE.Vector3(o.x-e.x+o.vx*.5+serak(8),o.y+WI.tg-e.y+serak(5),o.z-e.z+o.vz*.5+serak(8)).normalize();wiPeluru(_wv.set(e.x,e.y,e.z),{d:v,v:120,c:0xff4fb8,w:.95,l:8,k:5,lawan:1,u:2.6})}}

/* ---------- tombol dan papan ---------- */
const wiU=(()=>{const e=document.createElement('div');e.id='wiU';e.innerHTML='<div><b></b><u></u></div><div class="wb"><i></i><span></span></div><div class="wb e"><i></i><span></span></div>';$('hud').appendChild(e);
 const k=document.createElement('div');k.id='wiK';k.innerHTML=[['naik','▲','Naik','␣'],['tebas','⚔️','Pedang','V'],['ubah','🔄','Robot','T'],['turun','▼','Turun','C'],['rudal','🚀','Rudal','R'],['perisai','🛡️','Perisai','B'],['keluar','🚪','Keluar','E'],['meriam','💥','Meriam','G'],['tembak','🔥','Tembak','F']].map(([a,i,n,c])=>`<button type="button" data-k="${a}" aria-label="${n}"><em>${i}</em><span>${n}</span><s>${c}</s><i></i></button>`).join('');document.body.appendChild(k);
 const x=document.createElement('div');x.id='wiX';x.innerHTML='<i></i>';document.body.appendChild(x);
 const s=document.createElement('style');s.textContent=`#wiU{display:none;pointer-events:none;padding:7px 11px;border-radius:12px;background:rgba(10,29,59,.86);color:#fff;font:800 12.5px/1.3 Nunito,sans-serif}body.wira #wiU{display:block}#wiU>div:first-child{display:flex;justify-content:space-between;gap:8px;white-space:nowrap}#wiU b{color:#8fdcff;font-weight:900;overflow:hidden;text-overflow:ellipsis}#wiU u{text-decoration:none;font-variant-numeric:tabular-nums}
#wiU .wb{position:relative;height:13px;margin-top:4px;background:rgba(255,255,255,.16);border-radius:4px;overflow:hidden}#wiU .wb i{display:block;height:100%;background:#2fa36b}#wiU .wb.e i{background:#2196c9}#wiU .wb.kr i{background:#d7262e}#wiU .wb span{position:absolute;inset:0;text-align:center;font:900 10px/13px Nunito,sans-serif;text-shadow:0 1px 2px #04122a}
#wiK{display:none;position:fixed;right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));grid-template-columns:repeat(3,var(--wk));gap:7px;z-index:5;--wk:62px}body.wira #wiK{display:grid}body.wira.dlg #wiK{display:none}
#wiK button{position:relative;width:var(--wk);height:var(--wk);border-radius:14px;border:2px solid rgba(255,255,255,.7);background:rgba(12,38,78,.8);color:#fff;font:900 10px/1 Nunito,sans-serif;padding:0;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}#wiK em{font-style:normal;font-size:19px;line-height:1}#wiK s{position:absolute;top:3px;right:5px;text-decoration:none;font-size:9px;opacity:.75}body.touch #wiK s{display:none}
#wiK [data-k=tembak]{background:rgba(200,36,46,.9)}#wiK [data-k=ubah]{background:rgba(20,110,190,.92)}#wiK button.tkn{filter:brightness(1.5)}#wiK button i{position:absolute;left:0;right:0;bottom:0;height:0;background:rgba(0,0,0,.55);pointer-events:none}#wiK button.on{border-color:#ffd23f}
#wiX{position:fixed;left:0;top:0;width:54px;height:54px;margin:-27px 0 0 -27px;border:2px solid #ff5a6a;border-radius:10px;display:none;pointer-events:none;box-shadow:0 0 0 1px rgba(8,20,40,.55);z-index:3}#wiX i{position:absolute;left:50%;top:-16px;width:0;height:0;margin-left:-6px;border:6px solid transparent;border-top-color:#ff5a6a}
body.wira #aksi,body.wira #run,body.wira #jump,body.wira #talk,body.wira #prompt,body.wira #help,body.wira #lacak,body.wira #petHud,body.wira #sos,body.wira #alt,body.wira #ksBar{display:none!important}
@media (max-height:500px){#wiK{--wk:50px;gap:5px}#wiK em{font-size:16px}#wiK button{font-size:8.5px;gap:3px;border-radius:12px}}@media (max-height:430px){#wiU{padding:4px 9px;font-size:11px}#wiU .wb{height:11px}#wiU .wb span{font-size:9px;line-height:11px}#wiK{--wk:48px}}
@media (max-width:640px){#wiK{--wk:46px;gap:4px}}@media (orientation:portrait) and (max-width:700px){#wiK{--wk:52px}}`;document.body.appendChild(s);
 const T=WI.tk;k.querySelectorAll('button').forEach(b=>{const n=b.dataset.k;b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();b.classList.add('tkn');try{b.setPointerCapture(e.pointerId)}catch(x){}wiTekan(n,1)});['pointerup','pointercancel','lostpointercapture'].forEach(v=>b.addEventListener(v,()=>{b.classList.remove('tkn');if(n==='naik'||n==='turun'||n==='tembak')WI.tk[n]=0}));b.addEventListener('contextmenu',e=>e.preventDefault())});
 return e})();
addEventListener('lepas-tombol',()=>{WI.tk={}});
function wiTekan(n){const o=WI.on;if(!o||!playing||dlgOpen||PANEL)return;if(n==='keluar')return wiTurun();if(n==='ubah'){if(o.tf||WI.auto||WI.sl)return;const md=(o.md+1)%o.K.F.length;if(!o.F[md])return;bunyi('semprot',{v:.6,r:.6});SFX2.charge();wiUbah(o,md);setTimeout(wiTombol,30);return}if(WI.auto===1&&n!=='turun'&&n!=='naik'){}WI.tk[n]=1}
const wiKunci={KeyE:'keluar',KeyT:'ubah',KeyG:'meriam',KeyR:'rudal',KeyB:'perisai',KeyV:'tebas'};
addEventListener('keydown',e=>{if(!WI.on||!playing||dlgOpen||PANEL||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;const n=wiKunci[e.code];if(n){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)wiTekan(n)}else if(/^Key[HJQPXZ]$/.test(e.code))e.stopImmediatePropagation()},true);
function wiTombol(){const o=WI.on;if(!o)return;const md=o.tf?o.tf.ke:o.md,nx=o.K.F[(md+1)%o.K.F.length].j,q=n=>wiB[n],rob=o.K.F[md].j!=='pesawat';q('ubah').querySelector('span').textContent={pesawat:'Pesawat',robot:'Robot',gerwalk:'Berkaki',benteng:'Benteng'}[nx]||'Ubah';q('tebas').querySelector('em').textContent=rob?'⚔️':'⚡';q('tebas').querySelector('span').textContent=rob?'Pedang':'Lesat';const a=o.tanah?['🚪','Keluar']:WI.auto===1?['✋','Batal']:['🏠','Pulang'];q('keluar').querySelector('em').textContent=a[0];q('keluar').querySelector('span').textContent=a[1]}
const wiB={};document.querySelectorAll('#wiK button').forEach(b=>wiB[b.dataset.k]=b);
function wiHud(o,dt){if((WI.hud-=dt)<=0){WI.hud=.12;const Q=wiU.querySelectorAll('.wb');wiU.querySelector('b').textContent=o.K.n;wiU.querySelector('u').textContent=Math.round(o.y)+' m';Q[0].querySelector('i').style.width=o.hp+'%';Q[0].classList.toggle('kr',o.hp<35);Q[0].querySelector('span').textContent='Zirah '+Math.round(o.hp)+'%';Q[1].querySelector('i').style.width=o.en+'%';Q[1].querySelector('span').textContent='Tenaga '+Math.round(o.en)+'% · '+Math.round((o.sp||0)*3.6)+' km/jam';wiTombol();[['meriam',6],['rudal',8],['perisai',15],['tebas',1.1]].forEach(([k,m])=>wiB[k].querySelector('i').style.height=(WI.cd[k]||0)/m*100+'%');wiB.perisai.classList.toggle('on',o.ps_>0);wiB.tebas.classList.toggle('on',WI.les>0)}
 const x=$('wiX'),e=WI.sasar;if(e&&!o.tf){_wv.set(e.x,e.y,e.z).project(cam);const l=_wv.z<1&&Math.abs(_wv.x)<1&&Math.abs(_wv.y)<1;x.style.display=l?'block':'none';if(l)x.style.transform=`translate(${(_wv.x*.5+.5)*innerWidth}px,${(.5-_wv.y*.5)*innerHeight}px)`}else x.style.display='none'}
// perisai energi: gelembung segi enam di sekeliling unit, satu untuk pemain dan pemain lain bergantian
const wiGel=()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,36,24),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:EFT,o:{value:0},c:{value:new THREE.Color(0x4fc4ff)}},vertexShader:'varying vec3 q,n,v;void main(){q=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',
 fragmentShader:'uniform float t,o;uniform vec3 c;varying vec3 q,n,v;float hx(vec2 p){p=abs(p);return max(dot(p,vec2(.5,.866)),p.x);}void main(){vec2 p=vec2(atan(q.x,q.z)*4.8,q.y*6.5),s=vec2(1.,1.732),a=mod(p,s)-s*.5,b=mod(p-s*.5,s)-s*.5,g=dot(a,a)<dot(b,b)?a:b;float e=smoothstep(.42,.49,hx(g)),m=abs(dot(normalize(n),normalize(v))),f=pow(1.-m,2.4),w=pow(.5+.5*sin(q.y*7.-t*3.),8.);float l=(e*(.12+.4*w)+f*.7+.04)*o;gl_FragColor=vec4(mix(c,vec3(1.),f*.3)*l,1.);}'}));m.visible=false;m.userData.nc=true;m.renderOrder=5;m.k=0;scene.add(m);return m};
function wiGelTick(m,o,on,dt){m.k=(m.k||0)*Math.exp(-dt*4);const u=m.material.uniforms.o;u.value+=((on?1:0)-u.value)*Math.min(1,dt*7);m.visible=u.value>.02;if(!m.visible)return;const p=wiF(o).j==='pesawat',bt=wiF(o).j==='benteng',ub=wiU_(o)*(bt?2.6:1);m.position.set(o.g.position.x,o.g.position.y+(bt?27:(p?5:15)*ub),o.g.position.z);m.rotation.y=o.g.rotation.y;const s=(1+.03*m.k)*ub;m.scale.set((p?16:14)*s,(p?9:17.5)*s,(p?18:14)*s);u.value=Math.min(1.5,u.value+m.k*.2)}

/* ---------- detak ---------- */
function wiTick(dt,t){const p=pl.position,ada=kiAda()&&started,dk=ada&&Math.hypot(p.x-KI.x,p.z-KI.z);
 // bentuk dirakit satu wujud tiap beberapa bingkai begitu pemain cukup dekat
 if(ada&&dk<(GFX.r?330:620)&&KI.siap&&playing&&(WI.bg=(WI.bg||0)+1)%5===0)cari:for(const m of[0,1,2])for(const o of WI.U)if(o.K.F[m]&&!o.F[m]&&(o===WI.on||!GFX.r||o.K.F[m].j!=='benteng')){// di mode Ringan unit raksasa baru dirakit setelah dinaiki
  wiWujud(o,m);if(!m){scene.add(o.g);wiPasang(o,0)}break cari}
 wjTick(dt,ada?dk:1e9);const O=WI.on;if(O&&(!ada&&!WI.auto&&p.x<-3e3||B||RKA.on||DRIVE||FLY)){O.tanah=true;wiTurun(true)}
 for(const o of WI.U){if(!o.F[0])continue;if(o!==WI.on){if(o.jg);else if(o.dek){[o.x,o.z]=kiDunia(o.dek[0],o.dek[1]);o.y=kiDek();o.h=KI.h+o.dek[2]}else if(playing&&Math.hypot(p.x-o.x,p.z-o.z)>60){if((o.lama+=dt)>45)wiPulangkan(o)}else o.lama=0;
   const d=Math.hypot(p.x-o.x,p.z-o.z);o.g.visible=ada&&(!o.dek||KI.G&&KI.G.visible)&&d<(GFX.r?300:900);if(o.jg){wiJaga(o,dt);if(o.jg){wjTanda(o);if(o.g.visible&&(o.lt=(o.lt||0)-dt)<=0){o.lt=.05;wiRinci(o,!GFX.r&&d<70)}continue}}if(!o.g.visible){o.bn.x=1e6;continue}o.g.position.set(o.x,o.y,o.z);o.g.rotation.y=o.h;const e=Math.min(1,8/Math.max(8,d));o.bn.x=o.x+(p.x-o.x)*(d>8?e:1);o.bn.z=o.z+(p.z-o.z)*(d>8?e:1);
   if((o.lt=(o.lt||0)-dt)<=0){o.lt=.05;wiRinci(o,!GFX.r&&d<70);wiHalangDek(o)}if(d<260)wiPose(o,{ud:0},dt);wiUbahTick(o,dt)}}
 const o=WI.on;if(o){const S=wiS(o),bisa=playing&&!dlgOpen&&!PANEL;WI.tg=wiTg(o);const uk=.4+.6*wiU_(o);pl.visible=false;if(PET_ON){const q=petObj();q.g.visible=false;if(q.lb)q.lb.visible=false}near=null;window.__terbang=WI.kunci;o.g.visible=true;
  WI.cj=(WI.cj||S.cj)+(S.cj*uk-(WI.cj||S.cj))*Math.min(1,dt*2);WI.cy=(WI.cy??S.cy)+(S.cy*uk-(WI.cy??S.cy))*Math.min(1,dt*2);window.__camJ=WI.cj;window.__camY=WI.cy;
  if(!playing)WI.tk={};wiKemudi(o,dt,bisa);wiSenjata(o,dt,bisa&&!WI.auto);wiUbahTick(o,dt);wiDiserang(o,dt);wiHud(o,dt);if((o.lt=(o.lt||0)-dt)<=0){o.lt=.04;wiRinci(o,!GFX.r)}
  if(!GFX.r&&cam.far<1500){WI.far=cam.far;cam.far=1500;cam.updateProjectionMatrix()}}
 else if(WI.far){cam.far=WI.far;WI.far=0;cam.updateProjectionMatrix()}
 if(o||WI.B.length||WIP.count||WIM.some(m=>m.visible))wiPeluruTick(dt);if(o&&o.ps_>0&&!WI.per)WI.per=wiGel();if(WI.per)wiGelTick(WI.per,o||WI.U[0],o&&o.ps_>0,dt);
 if(started&&playing&&RS.v260!==3&&izBoleh('kapal')){RS.v260=3;rsave();if(RS.intro&&RS.lv>1)POPS.push(()=>say('🤖 BARU! Robot pesawat Nusantara','Di geladak kapal induk <b>Nusantara</b> sekarang terparkir <b>ORION RAVEN X</b>, <b>VANGUARD X9</b>, <b>RAJAWALI X3</b>, dan yang terbaru <b>SATRIA S4</b> dengan bazoka lipat. SATRIA berangkat sebagai pesawat inti, berubah menjadi robot, lalu masuk ke unit pendukung raksasa <b>Benteng Samudra</b>!<br>Temui <b>Sersan Damar</b> di ujung dermaga pantai untuk naik ke kapal, lalu dekati pesawatnya dan tekan <b>NAIK</b>.',[{t:'Siap terbang! 🫡',p:1}]))}}
{const f=rpgTickF;rpgTickF=function(dt,t,...a){f(dt,t,...a);wiTick(dt,t)}}
{const f=rpgNearF;rpgNearF=function(p){if(WI.on){near=null;return}f(p)}}
{const f=psCatat;psCatat=function(){if(WI.on)return;f()}}// letak terakhir tetap yang di geladak
{const f=suasana;suasana=function(n,v,r){if(n==='s-mesin'&&WI.on&&!B){const o=WI.on,k=o.tanah?.16:.3+Math.min(.35,(o.sp||0)/200);if(k>v)return f(n,k,.7+Math.min(.9,(o.sp||0)/110))}f(n,v,r)}}

/* ---------- pemain lain ---------- */
window.__wr=()=>{const o=WI.on;return o?o.i+1+(o.tf?o.tf.ke:o.md)*16+(o.ps_>0?64:0)+(o.tanah?128:0):0};
{const f=rpgAv;rpgAv=function(a,dt,t,sp){f(a,dt,t,sp);const w=a.tgt&&a.tgt.wr|0,K=WIK[(w&15)-1],sb=a.wi;if(sb&&(!K||sb.K.id!==K.id)){scene.remove(sb.g);a.wi=null;WI.lain--;[a.body,a.ad&&a.ad.m].forEach(m=>{if(m)m.visible=true})}if(!K)return;const md=Math.min(K.F.length-1,w>>4&3);
 if(!a.wi){if((WI.lain||0)>=(GFX.r?1:4))return;WI.lain=(WI.lain||0)+1;a.wi=wiBuat(K);wiWujud(a.wi,md);wiPasang(a.wi,md);scene.add(a.wi.g)}const o=a.wi,p=a.g.position,d=Math.hypot(p.x-pl.position.x,p.z-pl.position.z);o.g.visible=a.g.visible&&d<(GFX.r?300:900);[a.body,a.ad&&a.ad.m,a.alat&&a.alat.g,a.pet&&a.pet.o.g].forEach(m=>{if(m)m.visible=false});if(!o.g.visible)return;
 const q=o.lp||p.clone(),k=Math.min(1,dt*5),c=v=>jepit(v/Math.max(dt,.001),-140,140);o.v=[p.x-q.x,p.y-q.y,p.z-q.z].map((v,i)=>{const s=(o.v||[0,0,0])[i];return s+(c(v)-s)*k});o.lp=p.clone();o.g.position.copy(p);o.g.rotation.y=a.g.rotation.y;o.dekat=d<200;if(!o.tf&&o.md!==md)wiUbah(o,md);wiUbahTick(o,dt);const V=Math.hypot(o.v[0],o.v[2]),tn=!!(w&128),rob=wiF(o).j!=='pesawat';o.fs+=V*dt/27/wiU_(o);
 const bh=beda(a.g.rotation.y,o.hl??a.g.rotation.y)/Math.max(dt,.001);o.hl=a.g.rotation.y;wiPose(o,{ud:tn?0:1,jalan:tn?Math.min(1,V/14):0,fase:o.fs,lari:Math.min(1,V/45),angguk:tn?0:rob?Math.min(.7,V*.011):jepit(-o.v[1]*.017,-.4,.4),miring:rob?0:jepit(-bh*.5,-.9,.9),jaga:w&64},dt);if((o.lt=(o.lt||0)-dt)<=0){o.lt=.06;wiRinci(o,!GFX.r&&d<70)}if(!tn)wiJet(o,.45+V/90,...o.v,groundAt(p.x,p.z,p.y))}}
Object.assign(window,{__wi:{WI,wjPanggil,WIK,wiNaik,wiTurun,wiUbah,wiTekan,wiPulangkan}});
