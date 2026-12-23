/* =====================================================================
   NAGA LIMBAH TUNGGANGAN (khusus GM) — v2.6
   Versi mewah dari boss Naga Limbah: leher dan ekor beruas, rahang
   terbuka saat menyembur, sayap bersendi dua, tulang rusuk perut
   berpendar hijau, tanduk beruas, perhiasan emas, dan pelana.
   Bagian-bagiannya dihitung sekali, versi rincinya satu per bingkai
   (o.antre) supaya HP tidak tersendat saat naga pertama kali muncul.
   ===================================================================== */
const NAGA_K=1.55,NAGA_W={w:0x4d8423,d:0x122a10,t:0x9ac43a,p:0xe2d790,p2:0x9a8f45,u1:0x2a1440,u2:0xc39bff,s1:0x22093d,s2:0x8a45d8,api:0x6dff3c,emas:0xf5bd2e,cakar:0x2a2033};
// tanduk beruas: titik [x,y,z,r], ruasnya menonjol
function tandukRuas(T,n=9){const c=new THREE.CatmullRomCurve3(T.map(t=>new THREE.Vector3(t[0],t[1],t[2]))),P=[],m=n*4;for(let i=0;i<=m;i++){const u=i/m,q=u*(T.length-1),a=Math.min(T.length-2,q|0),r=T[a][3]+(T[a+1][3]-T[a][3])*(q-a),v=c.getPoint(u);P.push([v.x,v.y,v.z,r*(1+0.13*(1-u)*(i%4===0?1:i%4===2?-0.6:0))])}return tabung(P,m*2,10)}
// selaput sayap di antara dua tulang P-a dan Q-c; urat bercabang berpendar tipis
function selaput(o,P,a,Q,c,seed){const n=18,m=14,B=o.p.length/3,A1=hexC(NAGA_W.s1),A2=hexC(NAGA_W.s2),Ap=hexC(NAGA_W.api);
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const u=i/n,v=j/m,s=Math.sin(v*Math.PI),k=u*(1-0.2*s*u),e=[0,1,2].map(q=>{const x=P[q]+(a[q]-P[q])*k,y=Q[q]+(c[q]-Q[q])*k;return x+(y-x)*v-(q===1?s*0.13*u:0)});o.p.push(...e);
  const ur=retak(e[0]*2.3+seed,e[2]*2.3,seed*1.7),g=halus(0.16,0.0,ur)*halus(0.05,0.35,u)*halus(1.02,0.7,u),w=campur(campur(A1,A2,halus(0.15,1,u)*0.9),Ap,g*0.55),tp=0.72+0.28*halus(0,0.18,s);o.c.push(w[0]*tp,w[1]*tp,w[2]*tp);o.g.push(0.1*u+g*0.5)}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=B+i*(m+1)+j;o.i.push(p,p+1,p+m+1,p+1,p+m+2,p+m+1)}}
const selaputJadi=o=>{const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));G.setIndex(o.i);G.computeVertexNormals();G.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));G.setAttribute('aG',new THREE.Float32BufferAttribute(o.g,1));return G};
// sendi siku harus segaris sumbu z dengan titik jahitan F, supaya selaput tidak robek saat sayap ditekuk
const SY={E:[0.92,0.14,0.06],F:-1.15,W:[0.72,0.12,0.34],T:[[2.2,0.02,0.02],[2.12,-0.03,-0.82],[1.38,-0.04,-1.42]]};
function sayapDalam(tl){const o={p:[],c:[],g:[],i:[]};selaput(o,[0,0,0],[0.02,-0.12,-0.95],SY.E,[SY.E[0],SY.E[1],SY.E[2]+SY.F],1);const R=new Rakit();R.ta(selaputJadi(o),null);
 R.ta(tabung([[-0.08,-0.04,0,0.17],[0.32,0.13,0.03,0.135],[0.64,0.18,0.06,0.1],[...SY.E,0.1]],18,11),tl);R.ta(tabung([[...SY.E,0.06],[SY.E[0],SY.E[1]+0.03,SY.E[2]-0.6,0.035],[SY.E[0],SY.E[1],SY.E[2]+SY.F,0.008]],14,8),tl);R.ta(tanduk(0.24,0.05,0.5),warnaTanduk(NAGA_W.u1,NAGA_W.u2,0.24),[SY.E[0],SY.E[1]+0.05,SY.E[2]],[-0.7,0,0.2]);return R.jadi()}
function sayapLuar(tl){const o={p:[],c:[],g:[],i:[]},{W:w,T}=SY,F=[0,0,SY.F];selaput(o,w,T[0],w,T[1],2);selaput(o,w,T[1],w,T[2],3.3);selaput(o,w,T[2],[0,0,0],F,4.7);const R=new Rakit();R.ta(selaputJadi(o),null);
 R.ta(tabung([[0,0,0,0.105],[0.3,0.12,0.16,0.085],[...w,0.09]],14,10),tl);T.forEach((q,i)=>{R.ta(tabung([[...w,0.066],[w[0]+(q[0]-w[0])*0.4,w[1]+0.09,w[2]+(q[2]-w[2])*0.4+(i?0.02:0.12),0.05],[w[0]+(q[0]-w[0])*0.75,w[1]+0.03,w[2]+(q[2]-w[2])*0.75+(i?0.01:0.08),0.032],[...q,0.01]],20,8),tl)});
 R.ta(tanduk(0.36,0.06,0.75),0xf1e3c0,[w[0],w[1]+0.04,w[2]+0.03],[0.9,0,-0.3]);R.ta(tanduk(0.24,0.045,0.75),0xf1e3c0,[w[0]+0.1,w[1]+0.03,w[2]+0.04],[1.1,0,-0.8]);R.ta(gget('ng-cincin',()=>new THREE.TorusGeometry(0.1,0.022,8,24)),NAGA_W.emas,[0.42,0.13,0.21],[0,1.05,0],[1,1,1.8]);return R.jadi()}

function nagaMesh(){const N=NAGA_W,K=NAGA_K,m=kulit({pola:'sisik',sk:1.7,tb:0.022,ku:0.5,sh:58,sp:0x4a5238,rim:0.55}),mk=kulit({pola:'sisik',sk:2.6,tb:0.016,ku:0.45,sh:58,sp:0x4a5238,rim:0.55}),h=keras({sh:90,sp:0xaaaaaa}),G=N.w,D=hexC(N.d),T=hexC(N.t),Y=hexC(N.p),Y2=hexC(N.p2),AP=hexC(N.api),L0=RINCI;RINCI=false;
 const g=new THREE.Group();g.userData.nc=true;g.userData.h=4.6;
 // miring: poros di pelana, supaya penunggang tidak lepas saat naga menukik atau berbelok
 const miring=grup(g,0,1.45*K,0),b=grup(miring,0,-1.45*K,0);b.scale.setScalar(K);
 const kl=(x,y,z,C,ny=0)=>{const n=riak(x*4+2,y*4,z*4),c=campur(campur(C,D,halus(0.05,0.42,n)*0.75),D,halus(0.2,0.95,ny)*0.4);return campur(c,T,halus(-0.1,-0.45,n)*0.4)};
 // ruas perut: celah antar ruas berpendar hijau, s = posisi sepanjang badan, u = seberapa "perut" 0..1
 const ruas=(c,s,u)=>{if(u<0.02)return c;const q=Math.abs(Math.sin(s)),cl=halus(0.2,0.04,q),w=campur(Y2,Y,halus(0.1,0.7,q)),r=campur(c,campur(w,AP,cl),u);r[3]=cl*u*0.75;return r};
 const TD=L=>warnaTanduk(N.u1,N.u2,L),duri=(R,y,z,r,s,w=0.5)=>R.ta(tanduk(1,0.3,0.6),TD(1),[0,y,z],[r,0,0],[s*w,s,s*1.5]);
 // badan
 kul(b,'ng-b',0.052,m,S=>{S.el(0,0.9,0.14,0.5,0.55,0.66,G,{k:0.28}).el(0,0.86,-0.5,0.44,0.46,0.6,G,{k:0.28}).ka([0,1.0,0.42],[0,1.18,0.66],0.42,0.34,G,{k:0.22}).el(0.34,1.16,-0.32,0.21,0.2,0.3,G,{m:1,k:0.14}).el(0.36,0.92,0.42,0.22,0.3,0.27,G,{m:1,k:0.14}).el(0.34,0.86,-0.56,0.22,0.32,0.34,G,{m:1,k:0.14});
  S.cat=(x,y,z,C,nx,ny,nz)=>ruas(kl(x,y,z,C,ny),(y*0.9-z*0.75)*21,halus(0.33,0.25,Math.abs(x))*halus(0.05,0.4,nz*0.75-ny*0.65)*halus(1.35,1.15,y))});
 ker(b,'ng-bk',h,R=>{[[1.27,-0.52,-0.35,0.4],[1.23,-0.76,-0.45,0.38]].forEach(([y,z,r,s])=>duri(R,y-0.06,z,r,s));
  [[0.5,1.16,0.5,0.34],[0.56,1.0,0.36,0.24],[0.5,1.06,-0.66,0.26]].forEach(([x,y,z,l])=>R.ta(tanduk(l,l*0.24,0.6),TD(l),[x,y,z],[-0.5,0,-0.95],1,{m:1}));
  // lempeng punggung bertumpuk di kiri kanan duri
  for(let i=0;i<5;i++)R.ta(bulu(0.3,0.13,0.5),warnaBulu(N.d,N.t,0.3,0,0.08),[0.13+0.02*(i%2),1.3-i*0.035,-0.4-i*0.13],[-1.35,0.35,-0.35],1,{m:1});
  // pelana zamrud berlis emas, sabuk, dan lambang GM di dada
  R.di([0,0.9,-0.1],null,1,q=>q.ta(kainPelana(0.56,0.58,1.15,-0.24,0.32,1.35,0.045),warnaKain(0x0b5d3b,N.emas)));pelana(R,1.47,-0.06,0.92,0x4a2412);
  R.ta(gget('ng-tali',()=>new THREE.TorusGeometry(0.565,0.03,8,44)),0x5b2c12,[0,0.88,0.0],[0,0,0],[1,1.04,1.5]);
  R.ta(gget('ng-dada',()=>new THREE.TorusGeometry(0.43,0.034,8,44)),N.emas,[0,1.06,0.5],[0.62,0,0],[1.06,1.06,1.5]);R.ta(cylG(0.13,0.13,0.05,24),N.emas,[0,0.86,0.83],[1.25,0,0]);R.ta(gget('oct',()=>new THREE.OctahedronGeometry(1,0)),0x34f58a,[0,0.86,0.87],[-0.3,0,0],[0.085,0.1,0.05],{g:0.7})});
 // leher
 const NK=[[0,-0.04,-0.06,0.4],[0,0.28,0.24,0.3],[0,0.64,0.4,0.235],[0,1.0,0.48,0.21]],leher=grup(b,0,1.08,0.44),tz=y=>y<0.28?0.24*(y+0.04)/0.32:y<0.64?0.24+0.16*(y-0.28)/0.36:0.4+0.08*(y-0.64)/0.36;
 kul(leher,'ng-n',0.044,mk,S=>{S.ra(NK,G,{k:0.16});S.rip=(x,y,z)=>-0.016*halus(0.04,0.16,z-tz(y))*Math.pow(Math.abs(Math.sin(y*19)),0.6);S.cat=(x,y,z,C,nx,ny,nz)=>ruas(kl(x,y+1,z,C,ny),y*19,halus(0.2,0.13,Math.abs(x))*halus(0.0,0.35,nz-ny*0.3))});
 ker(leher,'ng-nk',h,R=>{[[1.12,0.3,-1.0,0.3],[0.93,0.21,-0.95,0.34],[0.72,0.12,-0.9,0.38],[0.5,-0.02,-0.85,0.42],[0.3,-0.16,-0.75,0.4]].forEach(([y,z,r,s])=>duri(R,y-0.04,z,r,s));
  for(let i=0;i<5;i++)R.ta(bulu(0.25,0.1,0.4),warnaBulu(N.d,N.t,0.25,0,0.08),[0.13+i*0.018,0.98-i*0.2,0.33-i*0.1],[-2.35,0.5,-0.3],1,{m:1});
  R.ta(gget('ng-klg',()=>new THREE.TorusGeometry(0.262,0.04,10,40)),N.emas,[0,0.62,0.39],[1.25,0,0],[1.02,1.02,1.5]);for(let i=-2;i<=2;i++)R.ta(gget('oct',()=>new THREE.OctahedronGeometry(1,0)),i?0xa855f7:0x34f58a,[Math.sin(i*0.5)*0.285,0.56,0.39+Math.cos(i*0.5)*0.285],[0,i*0.5,0],[0.04,0.06,0.03],{g:0.6})});
 // kepala & rahang
 const head=grup(leher,0,1.05,0.52),rahang=grup(head,0,-0.1,0.04);
 kul(head,'ng-h',0.034,mk,S=>{S.el(0,0.05,-0.02,0.26,0.235,0.34,G,{k:0.12}).ka([0,0.05,0.18],[0,0.01,0.7],0.19,0.115,G,{k:0.1}).el(0,0.0,0.78,0.13,0.085,0.12,G,{k:0.06}).ka([0.1,0.2,0.4],[0.225,0.27,-0.04],0.045,0.085,G,{m:1,k:0.05}).ka([0.225,0.27,-0.04],[0.25,0.24,-0.24],0.08,0.05,G,{m:1,k:0.05}).el(0.19,-0.02,0.02,0.12,0.13,0.2,G,{m:1,k:0.07}).ka([0.13,-0.045,0.2],[0.105,-0.05,0.76],0.055,0.045,G,{m:1,k:0.04}).ka([0,0.2,0.12],[0,0.105,0.7],0.05,0.032,G,{k:0.05}).el(0.068,0.075,0.8,0.045,0.04,0.06,G,{m:1,k:0.03})
   .el(0.075,0.085,0.86,0.022,0.02,0.035,N.api,{m:1,neg:1,k:0.012,g:0.9}).el(0,-0.14,0.45,0.1,0.075,0.38,0x4a1024,{neg:1,k:0.02}).el(0.225,0.115,0.21,0.085,0.075,0.09,0x0d1a0a,{m:1,neg:1,k:0.03});
  S.cat=(x,y,z,C,nx,ny)=>(C[3]||0)>0.15||C[0]>0.24&&C[1]<0.2?C:campur(kl(x+3,y,z,C,ny),Y,halus(-0.02,-0.1,y)*halus(0.1,0.4,z)*0.55)});
 kul(rahang,'ng-r',0.034,mk,S=>{S.el(0,-0.06,0.16,0.175,0.085,0.22,G,{k:0.06}).ka([0.09,-0.05,0.2],[0.05,-0.045,0.66],0.075,0.05,G,{m:1,k:0.06}).el(0,-0.05,0.68,0.085,0.055,0.09,G,{k:0.05}).el(0,-0.07,0.4,0.1,0.045,0.3,G,{k:0.05}).el(0,0.02,0.42,0.075,0.055,0.27,0x5b1230,{neg:1,k:0.02});
  S.cat=(x,y,z,C,nx,ny)=>C[0]>0.26&&C[1]<0.2?C:ruas(kl(x+3,y,z,C,ny),z*30,halus(-0.07,-0.1,y)*halus(0.1,-0.4,ny))});
 ker(rahang,'ng-rk',h,R=>{[[0.045,0.7,0.1],[0.085,0.61,0.06],[0.1,0.52,0.08],[0.112,0.43,0.055],[0.122,0.34,0.05]].forEach(([x,z,l])=>R.ta(tanduk(1,0.24,0.35),0xfffbea,[x,-0.02,z],[0,0,-0.12],[l,l,l],{m:1}));
  R.ta(tabung([[0,-0.03,0.12,0.055],[0,0.005,0.35,0.055],[0,-0.01,0.52,0.04],[0,0.02,0.66,0.008]],14,9),0xd6436a,[0,0,0],[0,0,0],[1.2,0.7,1]);
  [[0,-0.09,0.66,0.2],[0,-0.11,0.5,0.15],[0,-0.12,0.35,0.12]].forEach(([x,y,z,l])=>R.ta(tanduk(l,l*0.24,0.5),TD(l),[x,y,z],[2.6,0,0]));[[0.17,0.12,0.22],[0.16,0.24,0.16]].forEach(([x,z,l])=>R.ta(tanduk(l,l*0.24,0.6),TD(l),[x,-0.08,z],[-1.5,0,-1.3],1,{m:1}))});
 ker(head,'ng-hk',h,R=>{mata(R,0.212,0.118,0.225,0.078,0x7dff2e,{ry:0.75,sl:1,g:1,putih:0xd9ff6a,gp:0.45,lid:N.d,buka:0.72,marah:0.5,tz:0.75});
  const besar=gget('ng-td',()=>tandukRuas([[0,0,0,0.1],[0.07,0.17,-0.2,0.088],[0.17,0.27,-0.5,0.064],[0.2,0.46,-0.8,0.036],[0.12,0.7,-0.96,0.006]],10));R.ta(besar,TD(0.7),[0.14,0.2,-0.14],[0,0,-0.1],1,{m:1});R.ta(gget('ng-cincin2',()=>new THREE.TorusGeometry(0.094,0.02,8,24)),N.emas,[0.2,0.345,-0.31],[0.75,0.25,0],[1,1,1.8],{m:1});
  R.ta(gget('ng-td2',()=>tandukRuas([[0,0,0,0.055],[0.1,0.06,-0.16,0.045],[0.2,0.05,-0.36,0.026],[0.24,0.14,-0.52,0.004]],6)),TD(0.14),[0.22,0.12,-0.16],[0,0,0],1,{m:1});
  // sirip pipi
  [[0.24,0.0,-0.16,-1.25,0.46],[0.23,-0.08,-0.13,-1.6,0.4],[0.2,-0.15,-0.1,-1.95,0.32]].forEach(([x,y,z,r,l])=>{R.ta(bulu(0.4,0.12,0.15),(X,Yy)=>{const u=halus(0.02,0.4,Yy),c=campur(hexC(N.s1),hexC(N.s2),u);return Math.abs(X)<1e-4?[...hexC(N.u2),0.1]:[...c,0.12*u]},[x,y,z],[r,0,-0.75],[1,l/0.4,1],{m:1});R.ta(bulu(0.4,0.12,0.15),(X,Yy)=>campur(hexC(N.s1),hexC(N.s2),halus(0.02,0.4,Yy)*0.7),[x-0.004,y-0.004,z],[r,0,-0.75],[-1,l/0.4,1],{m:1})});
  R.ta(tanduk(0.2,0.05,0.5),TD(0.2),[0,0.1,0.66],[-0.35,0,0]);R.ta(tanduk(0.13,0.036,0.5),TD(0.13),[0,0.15,0.5],[-0.5,0,0]);[[0.17,0.27,0.24,0.13],[0.22,0.31,0.08,0.17]].forEach(([x,y,z,l])=>R.ta(tanduk(l,l*0.27,0.6),TD(l),[x,y,z],[-0.8,0,-0.35],1,{m:1}));
  [[0.055,0.84,0.09],[0.1,0.76,0.15],[0.125,0.66,0.08],[0.135,0.57,0.1],[0.145,0.48,0.07],[0.152,0.39,0.065],[0.157,0.31,0.05]].forEach(([x,z,l])=>R.ta(tanduk(1,0.22,0.35),0xfffbea,[x,-0.06,z],[Math.PI,0,0.06],[l,l,l],{m:1}));
  // mahkota dahi
  R.ta(gget('ng-dahi',()=>tabung([[-0.17,0.26,0.02,0.018],[-0.08,0.26,0.19,0.026],[0,0.235,0.27,0.032],[0.08,0.26,0.19,0.026],[0.17,0.26,0.02,0.018]],22,8)),N.emas);R.ta(gget('oct',()=>new THREE.OctahedronGeometry(1,0)),0x34f58a,[0,0.25,0.29],[-0.5,0,0],[0.045,0.075,0.03],{g:0.8})});
 const mulut=grup(head,0,-0.3,0.6),nyala=glowS(0x8dff5a,1.6,0);nyala.visible=false;mulut.add(nyala);
 // ekor empat ruas
 const TT=[[0.35,0.245,0.62],[0.25,0.165,0.62],[0.17,0.1,0.62],[0.105,0.045,0.6]],ekor=[];let par=b,pos=[0,0.86,-0.88];
 TT.forEach(([r1,r2,l],i)=>{const q=grup(par,...pos);ekor.push(q);kul(q,'ng-e'+i,i>1?0.036:0.046,i>1?mk:m,S=>{S.ka([0,0,i?0:0.12],[0,0,-l],r1,r2,G,{k:0.05});S.cat=(x,y,z,C,nx,ny)=>ruas(kl(x,y,z-i*0.6,C,ny),(z-i*0.62)*19,halus(0.35,0.7,-ny))});
  ker(q,'ng-ek'+i,h,R=>{[0.12,0.33,0.54].forEach((z,k)=>{const r=r1+(r2-r1)*z/l,s=0.36-i*0.055-k*0.015;duri(R,r-0.03,-z*l/0.6,-0.45,s);if(k===1)R.ta(tanduk(s*0.7,s*0.17,0.6),TD(s*0.7),[r*0.92,0,-z],[-0.9,0,-1.25],1,{m:1})});
   if(i===3){[[0,0.62,0.2],[0.75,0.36,0.11],[-0.75,0.36,0.11]].forEach(([a,L_,w])=>[0,Math.PI].forEach(f=>R.ta(bulu(L_,w,0.04),warnaBulu(N.u1,N.u2,L_,0,0.3),[0,0,-0.56],[-Math.PI/2,f,f?-a:a,'XZY'])))}
  });par=q;pos=[0,0,-l]});
 // kaki: 0-1 depan, 2-3 belakang
 const legs=[[1,0],[-1,0],[1,1],[-1,1]].map(([s,bl])=>{const q=grup(b,s*(bl?0.4:0.42),bl?0.74:0.8,bl?-0.55:0.44);q.scale.x=s;const y=bl?-0.66:-0.72;
  kul(q,'ng-kk'+bl,0.046,m,S=>{if(bl)S.el(0.03,-0.04,0.03,0.23,0.37,0.36,G,{k:0.12}).ka([0.08,-0.28,0.12],[0.1,-0.5,-0.12],0.16,0.095,G,{k:0.08}).ka([0.1,-0.5,-0.12],[0.1,y,0.03],0.095,0.115,G,{k:0.05});
    else S.el(0.03,0.02,0,0.2,0.27,0.22,G,{k:0.1}).ka([0.05,-0.12,0],[0.09,-0.38,-0.02],0.165,0.11,G,{k:0.08}).ka([0.09,-0.38,-0.02],[0.09,y+0.04,0.12],0.115,0.105,G,{k:0.06});
   S.el(0.1,y,0.17,0.155,0.085,0.19,G,{k:0.07});[-0.12,0,0.12].forEach(x=>S.ra([[0.1+x,y+0.01,0.26,0.065],[0.1+x*1.3,y+0.035,0.36,0.06],[0.1+x*1.45,y-0.02,0.46,0.045]],G,{k:0.03}));S.cat=(x,yy,z,C,nx,ny)=>kl(x+bl,yy+0.7,z,C,ny*0.6)});
  ker(q,'ng-kc'+bl,h,R=>{[-0.12,0,0.12].forEach(x=>R.ta(tanduk(0.2,0.046,0.55),warnaTanduk(N.cakar,0xd8c8ee,0.2),[0.1+x*1.5,y-0.0,0.47],[1.6,0,0]));R.ta(tanduk(0.2,0.05,0.6),TD(0.2),bl?[0.1,-0.48,-0.2]:[0.1,-0.36,-0.1],[-1.3,0,0]);R.ta(gget('ng-gelang',()=>new THREE.TorusGeometry(0.128,0.022,8,28)),N.emas,[0.1,y+0.15,bl?0:0.1],[1.45,0,0],[1,1,1.8])});return q});
 // sayap: pangkal lalu siku
 const tl=(x,y,z)=>{const u=0.8+0.2*Math.sin((x+z)*30);return[0.2*u,0.33*u,0.1*u]},ms=keras({dua:1,sh:40,rim:0.45}),siku=[],sayap=[-1,1].map(s=>{const w=grup(b,s*0.3,1.28,-0.24);w.scale.set(s,1,1);const pas=(par,k,f)=>{const o=new THREE.Mesh(gget('R:ng-s'+k,()=>f(tl)),ms);o.castShadow=true;par.add(o)};pas(w,1,sayapDalam);const e=grup(w,...SY.E);pas(e,2,sayapLuar);siku.push(e);return w});
 RINCI=L0;const antre=[];b.traverse(o=>{if(o.userData.rinci&&!o.userData.dk)antre.push(o)});
 const lb=label('Naga Limbah','Tunggangan GM',2.4);lb.position.y=g.userData.h+0.45;g.add(lb);
 return{g,body:b,legs,head,tail:ekor[0],lb,ph:0,stuck:0,naga:true,jr:4.6,miring,leher,rahang,ekor,sayap,siku,mulut,nyala,antre,air:false,api:false,ua:0,fp:0,rl:0,ry0:0,y0:0,naik:0,sa:0,tt:0,bk:0}}
const dekati=(a,b,k)=>a+(b-a)*Math.min(1,k);
function nagaAnim(o,dt,t,mv){const g=o.g,a=o.ua=dekati(o.ua,o.air?1:0,dt*4),jalan=mv>0.3?1:0;
 if(o.antre.length&&!GFX.r){const m=o.antre.shift();m.geometry=m.userData.rinci();m.userData.dk=true}
 // laju belok dan naik-turun dihitung dari perpindahan, jadi naga pemain lain ikut miring dengan benar
 let dr=g.rotation.y-o.ry0;dr=Math.atan2(Math.sin(dr),Math.cos(dr));o.ry0=g.rotation.y;const d=Math.max(dt,1e-3),dy=(g.position.y-o.y0)/d;o.y0=g.position.y;
 o.rl=dekati(o.rl,Math.max(-0.5,Math.min(0.5,-dr/d*0.16))*a,dt*4);o.naik=dekati(o.naik,Math.max(-1,Math.min(1,dy/8))*a,dt*4);
 o.jl=dekati(o.jl||0,jalan,dt*4);o.bk=dekati(o.bk,o.api?1:0,dt*12);const jl=o.jl,up=Math.max(0,o.naik),dn=Math.max(0,-o.naik);
 o.miring.rotation.z=o.rl;const tk=o.miring.rotation.x=a*(0.08*jl-0.2*(1-jl)-0.26*o.naik);
 // kepak: kuat saat naik atau melayang di tempat, meluncur saat turun; ujung sayap menyusul pangkalnya
 o.fp+=dt*(a>0.05?4.6+3*up+1.6*(1-jl)-2.4*dn:1.3);const s=Math.sin(o.fp),c=Math.cos(o.fp),ay=(0.55+0.15*up)*(1-0.6*dn);
 o.sayap.forEach((w,i)=>{const q=i?1:-1;w.rotation.set(a*c*0.1,q*((1-a)*0.62+a*(0.04+c*0.07)),q*((1-a)*(1.02+s*0.025)+a*(0.16+ay*s)));o.siku[i].rotation.z=(1-a)*(-1.72-s*0.03)+a*(-0.12+0.42*Math.sin(o.fp-1.05)*(1-0.5*dn))});
 o.miring.position.y=1.45*NAGA_K-a*s*0.14+Math.abs(Math.sin(o.ph))*0.06*jl*(1-a);
 o.ph+=dt*Math.min(mv*1.1,11)*(1-a);
 o.legs.forEach((l,i)=>{const bl=i>1;l.rotation.x=Math.sin(o.ph+(i===0||i===3?0:Math.PI))*0.5*jl*(1-a)+a*((bl?1.25:0.95)+Math.sin(t/420+i)*0.05)});
 o.ekor.forEach((e,i)=>{e.rotation.y=Math.sin(t/(a>0.5?420:620)-i*0.75)*(0.15-0.03*a)-o.rl*0.28;e.rotation.x=(1-a)*[-0.36,-0.06,0.16,0.3][i]+a*(0.07*Math.sin(o.fp-0.6-i*0.7)+[-0.08,0.02,0.03,0.05][i])});
 // di udara leher menjulur ke depan, kepala tetap memandang lurus
 const n=a*0.62+0.05*Math.sin(t/900)*(1-a);o.leher.rotation.x=n;o.head.rotation.x=0.08-n*0.9-tk*0.7+o.bk*0.16;const gl=o.gl=dekati(o.gl||0,o.api?(o.sapu||0)*0.95:Math.sin(t/1700)*0.16-o.rl*0.4,dt*(o.api?14:5));o.leher.rotation.y=gl*0.5;o.head.rotation.y=gl*0.5;
 o.rahang.rotation.x=0.1+0.04*Math.sin(t/700)+o.bk*0.52;o.nyala.visible=o.bk>0.05;o.nyala.material.opacity=o.bk*(0.75+0.25*Math.sin(t/35))}
