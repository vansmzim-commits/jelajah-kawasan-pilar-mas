/* =====================================================================
   NAGA v2.47 — dua wujud, perubahan bentuk, dan terbang dengan sayap.
     nagaMode(o, md, cepat)  0 robot, 1 naga; tanpa 'cepat' memakai adegan berubah
     poseNaga(o, s, t)       gerak wujud naga: berjalan empat kaki, mengepak, menyerang
     NGA                     keadaan robot yang sedang dinaiki {fl terbang, vs laju naik}
   Terbang: window.__terbang berisi penghalang yang sama dengan robot, jadi gravitasi dasar berhenti
   dan ketinggian diatur di nagaTerbang(). Jet (Spasi) naik, Turun (Z) turun, dilepas = melayang.
   Naik, turun, parkir, dan hanggar selalu dalam wujud robot.
   Pemain lain melihat wujudnya lewat bit 14 pada "rl".
   ===================================================================== */
const NGA={fl:false,vs:0,tn:0,kp:0,info:0},NGT=1.9,NGBIT=0x4000;
const NGW=[WPN0.badak,Object.assign(JSON.parse(JSON.stringify(WPN0.badak)),{utama:{n:'Nafas Energi',jn:'gatling',jd:.085,k:.105,jr:135,w:.42,ps:2.1},dekat:'Cakar Laser',berat:Object.assign({},WPN0.badak.berat,{n:'Roket Sayap'})})];
const NGK=[{h:20,kd:undefined,spd:17,jrk:10,sp:'Tebasan Naga'},{h:15,kd:[0,-.2,1.8],spd:21,jrk:10.4,sp:'Nafas Naga'}];
const nagaAku=()=>RKA.on&&RKA.id==='badak'&&RKA.o,nagaTerbangKah=()=>NGA.fl&&!!nagaAku()&&RKA.o.md===1;

/* ---------- angka tiap wujud ---------- */
function nagaAngka(md){const K=RKS.badak,q=NGK[md],s=[KDL.amu,KDL.ulT,KDL.rdl,KDL.pns,KDL.jdB,KDL.lsC,KDL.id];K.h=q.h;q.kd?K.kd=q.kd:delete K.kd;K.jrk=q.jrk;K.sp=q.sp;RKS0.badak.spd=q.spd;WPN0.badak=NGW[md];const W=JSON.parse(JSON.stringify(NGW[md]));WPN.badak=W;upTerap();[KDL.amu,KDL.ulT,KDL.rdl,KDL.pns,KDL.jdB,KDL.lsC,KDL.id]=s;kdHud.id=null;
 $('kd-ubah').querySelector('span').textContent=md?'Robot':'Naga';$('kd-tembak').querySelector('span').textContent=md?'Nafas':'Laser';$('kd-tebas').querySelector('span').textContent=md?'Cakar':'Pedang';$('kd-jet').querySelector('span').textContent=md?'Naik':'Jet';document.body.classList.toggle('mkng2',!!md)}

/* ---------- pasang wujud dan rupa ---------- */
{const f=raksaRupa;raksaRupa=function(o,n){if(o.id!=='badak'||!o.rR)return f(o,n);const r=o.r,lama=o.rupa;o.r=o.rR;f(o,n);o.r=r;
 if(o.rN&&(o.rupa!==lama||o.rupaN!==o.rupa)){o.rupaN=o.rupa;if(o.mdlN){o.mdlN.parent.remove(o.mdlN);o.mdlN=null}const w=o.rupa>>8&3,k=o.rupa>>10&3,e=o.rupa>>12&3;if(w||k||e){const M=MDL.badak,h=RKS.badak.h;MDL.badak=MDLN;RKS.badak.h=11;const b=modulR('badak',w,k,e);MDL.badak=M;RKS.badak.h=h;const m=o.mdlN=ker(o.rN.td,'md-naga'+w+k+e,RKM(),b);m.userData.nc=true;const q=m.userData,n2=o.rupa,a=q.rinci,c=q.ringan;q.rinci=()=>catG(a(),'badak',n2);q.ringan=()=>catG(c(),'badak',n2);m.geometry=q.dk?q.rinci():q.ringan()}}return o}}
const MDLN={w:[.62,1.12,-1.0,.72],k:[1.0,-.12,-.5,.9],e:[0,1.02,-1.35,.62]};
function nagaPasang(o,md){if(md)nagaRakit(o);o.md=md;o.gk=null;o.r=md?o.rN:o.rR;o.gR.visible=!md;if(o.gN)o.gN.visible=!!md;}
/* ---------- adegan berubah: tiap bagian robot meluncur ke bagian naga pasangannya ---------- */
// dua daftar: tiap bagian robot melipat ke satu bagian naga, dan tiap bagian naga keluar dari satu bagian robot; angka = tunda
function nagaPasangan(o){const R=o.rR,N=o.rN,K=N.L,A=[[R.td,N.td,.16],[R.kk,N.td,.16],[R.pg,N.ek[0],.1],[R.kp,N.kp,.2],[R.sj,K[1].c,0],[R.sn,K[0].c,0]],B=[[N.td,R.td,.16],[N.kp,R.kp,.2],[N.rh,R.kp,.24],[N.eu,R.pg,.3]];
 N.lh.forEach((n,i)=>B.push([n,R.td,.18+i*.02]));N.ek.forEach((n,i)=>B.push([n,R.pg,.04+i*.028]));
 [0,1].forEach(i=>{const a=K[i],b=K[i+2];A.push([R.bh[i],N.bh[i],.3],[R.lb[i],a.a,.32],[R.sk[i],a.b,.36],[R.ph[i],b.a,.26],[R.lt[i],b.b,.3],[R.tp[i],b.c,.34],[R.sy[i],N.sy[i],.1],[R.sb[i],N.sh[i],.12]);
  B.push([N.bh[i],R.bh[i],.3],[a.a,R.lb[i],.32],[a.b,R.sk[i],.36],[a.c,R.sk[i],.4],[N.bh[i+2],R.ph[i],.24],[b.a,R.ph[i],.26],[b.b,R.lt[i],.3],[b.c,R.tp[i],.34],[N.sy[i],R.sy[i],.1],[N.sh[i],R.sb[i],.12]);N.bl[i].forEach((q,n)=>B.push([q,R.sb[i],.14+n*.03]))});return[A,B]}
const _nm1=new THREE.Matrix4(),_nm2=new THREE.Matrix4(),_nk=new THREE.Vector3(),_ns=new THREE.Vector3(),_nq=new THREE.Quaternion(),_nx=new THREE.Vector3(),_nz=new THREE.Vector3(),NGQT={s:0};
const nagaUrai=m=>{const p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();m.decompose(p,q,s);return{p,q,s}};
function nagaMode(o,md,cepat){md=md?1:0;if(o.md===md&&!o.tf)return;if(o.tf)nagaTfUsai(o);if(o.md===md)return;nagaRakit(o);if(cepat){nagaPasang(o,md);return}
 const dari=o.md,t=performance.now()/1000;/* sikap akhir wujud tujuan dihitung lebih dulu */o.gR.visible=o.gN.visible=true;const s={jalan:0,fase:0,lipat:0,udara:NGA.fl&&o===RKA.o?1:0};o.r=md?o.rN:o.rR;o.md=md;o.gk=null;md?poseNaga(o,s,t):rgPoseLama(o,s,t);o.g.updateMatrixWorld(true);const inv=_nm1.copy(o.g.matrixWorld).invert(),rel=n=>_nm2.multiplyMatrices(inv,n.matrixWorld).clone(),G=new THREE.Group(),B=[];
 const jala=n=>n.children.filter(m=>m.isMesh&&m!==o.bl);const tb=(n,ps,arah,tunda)=>jala(n).forEach(m=>{const c=new THREE.Mesh(m.geometry,m.material);c.castShadow=m.castShadow;c.renderOrder=m.renderOrder;c.userData.nc=true;const a=nagaUrai(rel(m)),b=nagaUrai(rel(ps));b.s.copy(a.s).multiplyScalar(.5);G.add(c);B.push({c,a,b,arah,tunda})});
 nagaPasangan(o).forEach((L,arah)=>L.forEach(([a,b,d])=>tb(a,b,arah,d)));/* arah 0: milik robot, 1: milik naga */
 o.gR.visible=o.gN.visible=false;o.g.add(G);o.tf={t:0,G,B,ke:md,dari,e:0};nagaTfPose(o);
 const p=o.g.position,c=RKS.badak.w[3];if(o.g.visible){const dk=Math.hypot(p.x-pl.position.x,p.z-pl.position.z)<120;if(dk){SFX2.charge();bunyi('semprot',{v:.5,r:.6});if(!GFX.r)shockFX(p.x,p.z,c,2.4)}}}
function nagaTfPose(o){const T=o.tf,u=T.t/NGT;T.B.forEach(q=>{const d=T.ke?q.tunda:.5-q.tunda*.9,v=Math.min(1,Math.max(0,(u-d*.75)/(.62))),e=v*v*v*(v*(6*v-15)+10),k=T.ke===q.arah?1-e:e/* 0 = di tempat asalnya, 1 = di tempat pasangan */;const lihat=k<.5;q.c.visible=lihat;if(!lihat)return;q.c.position.lerpVectors(q.a.p,q.b.p,k);/* bagian menjauh sedikit dari badan sebelum mengunci */const m=Math.sin(e*Math.PI);q.c.position.x*=1+.28*m;q.c.position.y+=m*.7;q.c.quaternion.slerpQuaternions?q.c.quaternion.slerpQuaternions(q.a.q,q.b.q,k):q.c.quaternion.copy(q.a.q).slerp(q.b.q,k);q.c.scale.lerpVectors(q.a.s,q.b.s,k)})}
function nagaTfUsai(o){const T=o.tf;if(!T)return;o.g.remove(T.G);o.tf=null;nagaPasang(o,T.ke)}
function nagaTf(o,dt){const T=o.tf;if(!T)return;T.t+=dt;const p=o.g.position,u=T.t/NGT,c=o.K.w[3],s=o.g.scale.x;if(o.g.visible){/* percikan sambungan dan cincin yang menyapu badan */if(Math.random()<dt*(GFX.r?14:46)){const a=Math.random()*6.283,y=p.y+(1+u*8)*s,r=(1.4+Math.random())*s;ptk(p.x+Math.cos(a)*r,y,p.z+Math.sin(a)*r,{c:0xffffff,c1:c,v:[Math.cos(a)*5,2+Math.random()*4,Math.sin(a)*5],t:.5,s:1.1,s1:.1})}
  if(u>.34&&!(T.e&1)){T.e|=1;bunyi('pukul',{v:.45,r:1.5})}if(u>.55&&!(T.e&2)){T.e|=2;bunyi('pukul',{v:.5,r:1.2})}if(u>.8&&!(T.e&4)){T.e|=4;bunyi('pukul',{v:.7,r:.7});if(o===RKA.o&&T.ke)SFX.pet('naga')}}
 if(T.t>=NGT){nagaTfUsai(o);if(o.g.visible&&!NGA.fl&&o===RKA.o&&!GFX.r)debuR(o,14)}else nagaTfPose(o)}

/* ---------- gerak wujud naga ---------- */
const NGL={d:[-.95,-.34,-.1,.2,.42,.46,.36],/* leher berdiri */t:[-.42,-.12,.02,.12,.16,.18,.12]/* terbang */,s:[-1.25,-.5,-.3,.1,.5,.7,.62]/* menarik nafas */,j:[-.62,-.2,.0,.12,.2,.24,.24]/* berlari */};
function poseNaga(o,s,t){const r=o.rN,S=Math.sin,C=Math.cos,g=o.ng||(o.ng={f:0,vx:0,vz:0,fk:0,ud:0,mlt:.1,bk:.8});let dt=jepit(t-(g.t??t),0,.06);g.t=t;const G=o.g.position,own=o===RKA.o&&RKA.on,cy=C(o.g.rotation.y),sy=S(o.g.rotation.y),sk=SKRK;
 const A=s.serang,mel=A&&(A.j==='tebas'||A.j==='khusus'),u=A?A.u:0,tarik=mel?KV(u,[[0,0],[.3,1,'o'],[.4,1],[.52,0,'i'],[1,0]]):0,hantam=mel?KV(u,[[0,0],[.34,0],[.5,1,'i'],[.68,1],[1,0]]):0,temb=A&&!mel?1:0,khu=A&&A.j==='khusus',sd=A&&A.sisi||1,jaga=s.jaga||0,kena=s.kena||0;
 // laju sungguhan dalam ruang badan, supaya telapak menapak tanpa meluncur
 let x=G.x-(g.x??G.x),z=G.z-(g.z??G.z),y=G.y-(g.y??G.y);g.x=G.x;g.z=G.z;g.y=G.y;if(dt>0&&Math.hypot(x,z)<9){const k=Math.min(1,dt*8);g.vx+=((x*cy-z*sy)/dt-g.vx)*k;g.vz+=((x*sy+z*cy)/dt-g.vz)*k;g.vy=(g.vy||0)+(jepit(y/dt,-20,20)-(g.vy||0))*k}
 const v=Math.hypot(g.vx,g.vz),udT=s.udara!==undefined?s.udara:own?+NGA.fl:o.ud||0;g.ud+=(udT-g.ud)*(dt?Math.min(1,dt*3.6):1);const ud=halus(0,1,g.ud),dr=1-ud,jl=Math.min(1,v/7)*dr,lari=halus(12,24,v)*dr;
 /* sayap: di darat setengah terlipat saat melangkah; di udara rebah dan mengepak */
 const naik=own?jepit(NGA.vs/9,-1,1):jepit((g.vy||0)/9,-1,1),lunc=halus(9,24,v);g.kf=(g.kf||0)+((3.1+Math.max(0,naik)*2.6-lunc*1.0+Math.min(0,naik)*1.3)-(g.kf||0))*Math.min(1,dt*3);g.fk+=dt*g.kf;const kp=S(g.fk),kp2=S(g.fk-1.05),am=(.52-.3*lunc+.16*Math.max(0,naik))*ud;
 const bk0=s.lipat?.1:jl>.05?.62-.35*lari:.92;g.bk+=(bk0-g.bk)*(dt?Math.min(1,dt*3):1);const bk=g.bk*dr+ud*(1-.16*Math.max(0,-kp2)),bs=jaga>.05?jaga:0;
 r.sy.forEach((w,i)=>{const e=i?1:-1,sp=(.42+.4*jl+.15*lari+S(t*.9)*.03-tarik*.35+hantam*.3)*dr+.12*ud;/* sapuan darat, direbahkan, disapu ke belakang, lalu dikepakkan */w.quaternion.setFromAxisAngle(_nz.set(0,0,1),e*((.1+kp*am)*ud+(S(t*1.1)*.025+tarik*.22)*dr*(1-bs))).multiply(_nq.setFromAxisAngle(_nz.set(0,1,0),e*(.34+.34*lunc-.1*Math.max(0,naik))*ud)).multiply(_nq.setFromAxisAngle(_nz.set(1,0,0),(1.42+.1*kp)*ud)).multiply(_nq.setFromAxisAngle(_nz.set(0,1,0),e*(sp*(1-bs)-1.35*bs)));r.sh[i].rotation.set(0,e*(0-.1*ud*kp2),e*(kp2*am*.62)*ud);sayapN(r,i,Math.max(bk,bs));/* bilah ikut melentur */r.bl[i].forEach((q,n)=>{q.rotation.y=e*(kp2*-.12*ud*(1+n*.25));q.rotation.x=0})});
 /* langkah: merayap empat ketukan, menjadi derap menyilang saat berlari */
 const Ak=1.15+.85*lari,dut=.64-.14*lari,per=2*Ak*sk/dut;if(dr>.3)g.f=(g.f+v*dt/per)%1;const nx=v>.3?g.vx/v:0,nz=v>.3?g.vz/v:1,OF=[.25+.25*lari,.75+.25*lari,0,.5];
 let nafas=S(t*1.5);const tinggi=3.3+nafas*.035*dr-lari*.12+jl*Math.abs(S(g.f*12.566))*.07-tarik*.32*(khu?0:1)-hantam*.15*dr+ud*(.5-.22*kp*(1-lunc*.6))+(khu?tarik*.25:0);
 r.td.position.set(0,tinggi,(khu?-tarik*.5+hantam*.3:-tarik*.35+hantam*.75)*(A&&A.n===2?.3:1));
 const pitch=(khu?-.2*tarik+.08*hantam:.06*tarik-.05*hantam)*1+S(g.f*6.283+1)*.025*jl+ud*(.02+lunc*.1-naik*.24)-kena*.12;let yw=S(g.f*6.283)*.05*jl;const ekr=A&&A.j==='tebas'&&A.n===2?1:0;if(ekr)yw+=KV(u,[[0,0],[.3,-.55,'o'],[.36,-.55],[.72,6.283+.12,'i'],[.86,6.283],[1,6.283]])*1;else if(mel&&!khu)yw+=sd*(.2*tarik-.28*hantam);
 r.td.rotation.set(pitch,yw,(s.miring||0)*-.42*ud+S(g.f*6.283)*.03*jl);
 /* kepala tetap menatap ke depan walau badan bergoyang */
 const kj=jl*lari;g.lh=g.lh||r.lh.map(()=>0);const tuju=own&&temb?jepit(Math.atan2(KDL.titik.y-(G.y+tinggi*sk+6),Math.max(6,Math.hypot(KDL.titik.x-G.x,KDL.titik.z-G.z))),-.8,.7):0;g.td=(g.td||0)+((temb||khu?tuju:0)-(g.td||0))*(dt?Math.min(1,dt*10):1);
 r.lh.forEach((n,i)=>{let a=NGL.d[i]*(1-kj)+NGL.j[i]*kj;a=a*dr+NGL.t[i]*ud;const tk=khu?tarik:tarik*.35;a+=(NGL.s[i]-a)*tk*.8;if(hantam)a+=((khu?NGL.j[i]:NGL.j[i])-a)*hantam*.75;a-=g.td/r.lh.length;const q=g.lh[i]+=(a-g.lh[i])*(dt?Math.min(1,dt*(mel?16:7)):1);n.rotation.set(q+S(t*1.3-i*.5)*.018,S(t*.7-i*.45)*.035*(1-kj)*(temb?.3:1)-yw*(ekr?0:.6)/r.lh.length,0)});
 r.kp.rotation.set(-pitch*.7+(khu?tarik*.2:0),S(t*.55)*.12*(1-jl)*(A?0:1),0);
 const mg=temb||khu&&u>.42&&u<.95?.78:.2+Math.max(tarik,hantam)*.5+Math.max(0,S(t*.6)-.9)*2.4;g.mg=(g.mg??.3)+(mg-(g.mg??.3))*(dt?Math.min(1,dt*12):1);r.rh.rotation.x=g.mg;
 /* ekor menyusul: lurus saat terbang, menyabet pada tebasan ketiga */
 r.ek.forEach((n,i)=>{const b=[-.12,-.12,-.1,-.06,0,.06,.12,.14,.14][i],l=S(t*1.25-i*.42);n.rotation.set(b*dr*(1-.4*lari)+(.03*S(g.fk-1.4-i*.42)*(1-lunc*.5)+.012)*ud-(khu?tarik*.05:0),l*(.055+.03*jl)+S(g.f*6.283-i*.4)*.05*jl+(ekr?KV(u,[[0,0],[.3,.14,'o'],[.5,-.13,'i'],[.75,-.05],[1,0]]):0)-(s.miring||0)*.05*ud,0)});
 r.eu.rotation.set(0,S(t*1.25-4)*.08,0);
 /* kaki */
 const akar=o.gN;r.L.forEach((L,i)=>{const sx=L.s*(L.dp?2.0:1.8),sz=L.dp?2.15:-2.4,h0=L.dp?.63:.56;let X=sx,Y=h0,Z=sz,pt=0;if(jl>.02){const k=((g.f+OF[i])%1+1)%1;let a,ang=0;if(k<dut)a=1-2*k/dut;else{const q=(k-dut)/(1-dut),e=q*q*(3-2*q);a=-1+2*e;ang=S(q*Math.PI);pt=.5*S(q*6.283)*jl+.35*ang}const J=jl;X+=nx*a*Ak*J;Z+=nz*a*Ak*J;Y+=ang*(.62+.35*lari)*J}
  if(!ekr&&mel&&!khu&&L.dp&&(L.s>0)===(sd>0)){/* cakar: ditarik ke atas belakang lalu menyambar menyilang */const a=tarik,b=hantam;X+=(sx+L.s*.75-X)*a+(-L.s*.35-X)*b;Y+=(3.5-Y)*a+(2.1-Y)*b;Z+=(2.5-Z)*a+(4.6-Z)*b;pt=pt*(1-a-b)-.9*a+.25*b}
  if(khu&&L.dp){Z+=.4*hantam}
  if(ud>.001){const tx=L.s*(L.dp?1.55:1.25),ty=tinggi-(L.dp?1.55:.95)+S(g.fk-1.2)*.07,tz=L.dp?1.5+.35*(1-lunc)-.9*lunc:-3.7-.7*lunc;const q=mel&&!khu&&!ekr&&L.dp&&(L.s>0)===(sd>0)?1-Math.max(tarik,hantam):1,w=ud*q;X+=(tx-X)*w;Y+=(ty-Y)*w;Z+=(tz-Z)*w;pt+=((L.dp?.95:1.25)-pt)*w}
  ikT(L,X,Math.max(Y,h0),Z,akar,pt,L.s*.2*dr)});
 r.L.forEach((L,i)=>{r.bh[i].rotation.set(L.dp?L.a.rotation.x*.12:0,0,0)});
 /* jejak: cakar, bilah ekor, dan ujung sayap */
 if(own&&!KKP.dalam&&dt>0){const c=o.K.w[3];if(mel&&!khu&&u>.36&&u<.74){if(ekr){r.eu.updateWorldMatrix(true,false);jejakCatat(r.eu.localToWorld(_rv.set(0,0,-.2)),r.eu.localToWorld(_rw.set(0,0,-2.4)),0,c,1,1.1)}else{const q=r.ck[sd>0?1:0];q.updateWorldMatrix(true,false);[-.55,-.18,.18,.55].forEach((x,n)=>jejakCatat(q.localToWorld(_rv.set(x*.8,-.2,.6)),q.localToWorld(_rw.set(x*1.5,-.75,1.75)),0,c,1+n,.7))}}
  else if(ud>.7&&(lunc>.25||naik>.5)&&!GFX.r)r.bl.forEach((L,i)=>{const q=L[0],e=i?1:-1;q.updateWorldMatrix(true,false);jejakCatat(q.localToWorld(_rv.set(e*6.2,.1,0)),q.localToWorld(_rw.set(e*7.2,.06,0)),0,0x9fd8ff,5+i,.32*Math.max(lunc,naik))})}}
{const f=raksaPose;raksaPose=function(o,s,t){if(o.tf)return;if(o.md)return poseNaga(o,s,t);f(o,s,t)}}

/* ---------- terbang ---------- */
const nagaHalangT=(x,z)=>window.__mekJalan?window.__mekJalan(x,z):false;
function nagaMendarat(){if(!NGA.fl)return;NGA.fl=false;NGA.vs=0;if(window.__terbang===nagaHalangT)window.__terbang=null;vy=0}
function nagaTerbang(dt){const p=pl.position,T=RKA.tb,o=RKA.o,g=MDN.on?tgM(p.x,p.z):groundAt(p.x,p.z,p.y),tg=p.y-g,tempur=MDN.on||RKA.M,lelah=NGA.lelah=RKA.en<=.6||NGA.lelah&&RKA.en<22/* habis tenaga: mendarat dulu sampai cukup */,naik=(T.jet||T.jet_||keys.Space)&&!lelah,turun=T.turun||lelah;
 if(!NGA.fl){if(naik||!onG&&tg>3.2){NGA.fl=true;NGA.vs=naik?6:Math.max(-6,vy);window.__terbang=nagaHalangT;SFX2.swish();if(tg<2){dustFX(p.x,p.z,14);if(!GFX.r)debuR(o,16)}}else return}
 onG=false;vy=0;MDN.tapak=false;const atap=MDN.on?72:RKA.M?28:62,mau=naik&&tg<atap?13:turun?-13:tg>atap+1?-6:0;NGA.vs+=(mau-NGA.vs)*Math.min(1,dt*(mau?3.2:4.2));p.y+=NGA.vs*dt;
 // melayang di atas tanah yang menanjak
 if(p.y<g+.02||p.y<g+1.2&&NGA.vs<0&&mau<=0&&turun){p.y=g;const v=NGA.vs;nagaMendarat();onG=true;dustFX(p.x,p.z,12);if(v<-3){SFX2.thud();if(!GFX.r)debuR(o,14)}return}
 if(!turun&&p.y<g+2.4)p.y+=(g+2.4-p.y)*Math.min(1,dt*5);
 if(tempur)RKA.en=Math.max(0,RKA.en-dt*(naik?15:11.5)*(1+.09*upL(RKID.indexOf('badak'),8)));
 // kepakan: bunyi angin dan debu saat rendah
 const f=o.ng?Math.sin(o.ng.fk):0;if(f>.9&&!NGA.kp){NGA.kp=1;if(!KKP.dalam)bunyi('ayun',{v:.3,r:.55,acak:.08});if(tg<14&&!GFX.r)for(let i=0;i<7;i++){const a=Math.random()*6.283;ptk(p.x+Math.cos(a)*6,g+.6,p.z+Math.sin(a)*6,{sel:'asap',n:1,c:efWarna(p.x,p.z),v:[Math.cos(a)*15,1.6,Math.sin(a)*15],d:1.5,t:1.1,s:1.8,s1:5,a:.34*(1-tg/16),vr:.6})}}else if(f<0)NGA.kp=0}
function nagaLepas(){nagaMendarat();document.body.classList.remove('mkng','mkng2');if(RKS.badak.h!==NGK[0].h||WPN0.badak!==NGW[0])nagaAngka(0)}
function nagaUbah(){const o=RKA.o;if(o.tf||RKA.A&&RKA.A.j!=='tembak')return;RKA.A=null;KDL.sinar=0;const md=o.md?0:1;if(!md&&NGA.fl){nagaMendarat();vy=-1}nagaMode(o,md);nagaAngka(md);RKA.kebal=Math.max(RKA.kebal,NGT*.8);RKA.jet=0;window.__mpSend&&window.__mpSend(true);
 if(md&&NGA.info<2){NGA.info++;toast('🐉 Mode naga!',sentuhL()?'Tahan Naik untuk terbang, Turun untuk mendarat':'Tahan Spasi untuk terbang, Z untuk turun, X kembali jadi robot')}else rtoast(md?'🐉 Mode naga':'🤖 Mode robot',md?'Nafas energi dan cakar laser siap':'Meriam dan pedang cahaya siap')}
{const f=raksaTick;raksaTick=function(dt,t){const o=nagaAku();if(!o){if(NGA.fl||document.body.classList.contains('mkng'))nagaLepas();return f(dt,t)}
 const T=RKA.tb,diam=dlgOpen||PANEL||!playing||MDN.peta||KDL.set_buka,j=T.jet,sp=keys.Space;document.body.classList.toggle('mkng',true);if(!diam&&T.ubah_)nagaUbah();T.ubah_=false;
 if(o.tf){T.tembak=T.tebas=T.khusus=T.berat=T.rudal=T.tembak_=T.tebas_=T.khusus_=T.berat_=T.rudal_=false}
 if(o.md){if(!diam&&!o.tf)nagaTerbang(dt);else if(NGA.fl){onG=false;vy=0}T.jet=T.jet_=false;keys.Space=false;/* jurus naga menyembur dari jauh, tidak menerjang */const A=RKA.A;if(A&&A.j==='khusus'&&A.q){A.qn=A.q;A.q=null}}
 if(o.tf)nagaTf(o,Math.min(dt,.05));f(dt,t);if(!RKA.on||RKA.o!==o){return}T.jet=j;keys.Space=sp;if(o.md){RKA.jet=0;if(NGA.fl)onG=false;const A=RKA.A;if(A&&A.j==='khusus'&&A.q){A.qn=A.q;A.q=null}nagaSembur(dt)}}}
{const f=raksaNaik;raksaNaik=function(...a){nagaLepas();f(...a);if(a[0]==='badak'&&RKA.o)nagaRakit(RKA.o)/* dirakit saat layar masih gelap, jadi perubahan pertama tidak tersendat */}}
{const f=raksaTurun;raksaTurun=function(...a){if(RKA.on&&RKA.id==='badak'){if(RKA.o.tf)nagaTfUsai(RKA.o);nagaLepas()}return f(...a)}}
{const f=jetTick;jetTick=function(dt){if(RKA.on&&RKA.o&&RKA.o.md){JTS.forEach(m=>m.visible=false);return}f(dt)}}

/* ---------- nafas energi ---------- */
// semburan: butir api biru dari mulut, tebal di pangkal dan melebar ke sasaran
function nagaSembur(dt){const o=RKA.o,A=RKA.A,r=o.rN;if(!A||KKP.dalam)return;const b=A.j==='tembak'&&A.t<.3,k=A.j==='khusus'&&A.u>.46&&A.u<.92;if(!b&&!k)return;r.sn.updateWorldMatrix(true,false);r.sn.getWorldPosition(_nk);_ns.copy(k&&A.vt?A.vt:KDL.titik).sub(_nk);const L=_ns.length();_ns.normalize();const c=o.K.w[3],n=(GFX.r?20:k?120:62)*dt;for(let i=0;i<n||Math.random()<n-i;i++){const w=k?7:3.4,v=k?110:74;ptk(_nk.x,_nk.y,_nk.z,{sel:'api',c:0xeafcff,c1:c,v:[_ns.x*v+(Math.random()-.5)*w*2,_ns.y*v+(Math.random()-.5)*w*2,_ns.z*v+(Math.random()-.5)*w*2],t:Math.min(k?.6:.42,L/v),s:k?2.4:1.3,s1:k?8:4.2,a:.75});if(i>14)break}
 if(k&&(A.ls=(A.ls||0)-dt)<=0){A.ls=.07;const e=_nx.copy(A.vt||KDL.titik);laserFX(_nk,e,c,1.5+Math.random()*.4,.16);if(!GFX.r)impactFX(e.clone(),c,3)}}
{const f=kdPamungkas;kdPamungkas=function(){const A=RKA.A;if(!(RKA.on&&RKA.o.md))return f();const p=pl.position,y=pl.rotation.y,q=A&&A.qn&&(KDL.S.find(s=>s.e===A.qn.e&&s.i===A.qn.i)||A.qn),v=q?q.v.clone():KDL.titik.clone();if(!q&&v.distanceTo(p)>95)v.sub(p).setLength(95).add(p);if(q)pl.rotation.y+=beda(sudutKe(v.x,v.z),y);A.vt=v;A.T=1.5;A.t=.5*A.T;SFX.pet('naga');SFX2.boom();const d=mkAtk()*5.4;kdLedak(v,16,d*.55,RKS.badak.w[3],1.9);[260,520].forEach((ms,i)=>setTimeout(()=>{if(RKA.on)kdLedak(v,16,d*.225,RKS.badak.w[3],1.4)},ms));RKA.kebal=Math.max(RKA.kebal,.9)}}

/* ---------- pemain lain ---------- */
{const f=window.__mekL;window.__mekL=()=>f()|(RKA.on&&RKA.o&&RKA.o.md?NGBIT:0)}
{const f=rpgAv;rpgAv=(a,dt,t,sp)=>{f(a,dt,t,sp);const o=a.rk;if(!o||o.id!=='badak')return;const q=a.g.position;o.ud=q.y-(MDN.on?tgM(q.x,q.z):0)>2.2?1:0;const md=(a.tgt&&a.tgt.rl|0)&NGBIT?1:0;if(!o.g.visible){if(o.tf)nagaTfUsai(o);if(md!==o.md)nagaMode(o,md,1);return}if(!o.tf&&md!==o.md)nagaMode(o,md);if(o.tf)nagaTf(o,Math.min(dt,.05))}}

/* ---------- bengkel: lihat kedua wujud ---------- */
{const f=bkGambar;bkGambar=function(){f();const e=$('bkl'),b=e.querySelector('.ngb');if(b)b.remove();if(RKID[BKL.i]!=='badak'||BKL.tab!=='tampilan'||!rkPunya('badak'))return;const o=RKA.pj.badak,d=document.createElement('div');d.className='ngb';d.innerHTML=`<h4>Lihat wujud</h4><div class="md" style="grid-template-columns:1fr 1fr">${['🤖 Robot','🐉 Naga'].map((n,i)=>`<button type="button" data-ng="${i}" class="${o&&o.md===i?'on':''}" aria-pressed="${!!o&&o.md===i}">${n}</button>`).join('')}</div>`;e.querySelector('.is').prepend(d);
 d.addEventListener('click',v=>{const q=v.target.closest('button');if(!q||!o)return;v.stopPropagation();if(o.tf||o.md===+q.dataset.ng)return;nagaMode(o,+q.dataset.ng);bkGambar()})}}
const nagaPajang=()=>{const o=RKA.pj.badak;if(o&&(o.md||o.tf)){if(o.tf)nagaTfUsai(o);nagaPasang(o,0)}};
{const f=bkRobot;bkRobot=function(i){nagaPajang();f(i)}}
{const f=bengkelTick;bengkelTick=function(dt,t){f(dt,t);const o=RKA.pj.badak;if(!o)return;if(o.tf)nagaTf(o,dt);if(!BKL.on&&(o.md||o.tf))nagaPajang()}}
