/* =====================================================================
   WAHANA AIR v2.57 — speedboat, perahu motor, banana boat, dan jet ski di Pantai Pilar Mas.
   Perahu = anggota MOBIL bertanda air:true (urutan MOBIL dikirim ke pemain lain: hanya tambah di AKHIR).
     bentuk   : prLambung (badan perahu dari penampang), prKulit (permukaan halus dari rumus)
     gerak    : airUpdate menggantikan driveUpdate; perahu mengikuti ptOmbak dan sedikit meluncur saat belok
     banana   : C.g = banana yang dinaiki pemain, C.tw = speedboat penarik yang dikemudikan pemain lewat tali
   Kursi pemain selalu di titik tengah C.g (0,0), tingginya C.dd.
   ===================================================================== */

/* ---------- alat bentuk ---------- */
// permukaan halus f(u,v) -> [x,y,z], u dan v 0..1; luar = arah yang harus dihadapi
function prKulit(K,k,col,f,n,m,luar){const P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)P.push(...f(i/n,j/m));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j;I.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const N=g.attributes.normal;let d=0;for(let i=0;i<N.count;i++){const p=P.slice(i*3,i*3+3),l=typeof luar==='function'?luar(...p):luar;d+=N.getX(i)*l[0]+N.getY(i)*l[1]+N.getZ(i)*l[2]}
 if(d<0){for(let i=0;i<I.length;i+=3)[I[i],I[i+1]]=[I[i+1],I[i]];g.setIndex(I);g.computeVertexNormals()}K.geo(k,g.toNonIndexed(),col,0,0,0,1,1,1)}
// o: L panjang, W setengah lebar, T tinggi bibir, naik = bibir haluan, dasar = dalam lunas, lt = tinggi lantai, h0/h1 = awal/akhir geladak depan (u)
function prLambung(K,o){const z=u=>(u-.5)*o.L,lb=u=>o.W*(u<.5?1-.06*(1-u*2):Math.pow(Math.max(0,1-Math.pow((u-.5)/.5,o.runcing||2.3)),.75)),bibir=u=>o.T+o.naik*u*u*u,lunas=u=>-o.dasar+(u>.62?(o.dasar+o.T*.55+o.naik*.6)*Math.pow((u-.62)/.38,2.2):0),
  dagu=u=>Math.min(bibir(u)-.02,lunas(u)+(.24+.1*u)),B=u=>bibir(u)-(bibir(u)-dagu(u))*.52;
 for(const s of[-1,1]){prKulit(K,'licin',o.c0,(u,v)=>[s*lb(u)*.86*v,lunas(u)+(dagu(u)-lunas(u))*v,z(u)],26,3,[s*.4,-1,0]);
  prKulit(K,'licin',o.c1,(u,v)=>[s*lb(u)*(.86+.12*v),dagu(u)+(B(u)-dagu(u))*v,z(u)],26,2,[s,0,0]);
  prKulit(K,'licin',o.c2,(u,v)=>[s*lb(u)*(.98+.02*v),B(u)+(bibir(u)-B(u))*v,z(u)],26,2,[s,0,0]);
  // bibir membulat, dinding dalam
  prKulit(K,'licin',o.c3,(u,v)=>[s*(lb(u)+.05*Math.sin(v*Math.PI)-.16*v*Math.min(1,lb(u)*2)),bibir(u)+.06*Math.sin(v*Math.PI),z(u)],26,3,[0,1,0]);
  prKulit(K,'polos',o.ci,(u,v)=>{const q=u*o.h0;return[s*Math.max(0,lb(q)-.16),bibir(q)+(o.lt-bibir(q))*v,z(q)]},18,1,[-s,0,0])}
 prKulit(K,'polos',o.cl,(u,v)=>{const q=u*o.h0;return[(lb(q)-.16)*(v*2-1),o.lt,z(q)]},14,2,[0,1,0]);
 // geladak depan melengkung dan dinding di belakangnya
 prKulit(K,'licin',o.cd,(u,v)=>{const q=o.h0+u*(1-o.h0),e=v*2-1;return[Math.max(0,lb(q)-.1)*e,bibir(q)+.05+.12*(1-e*e)*(1-u),z(q)]},12,8,[0,1,0]);
 prKulit(K,'polos',o.ci,(u,v)=>[(lb(o.h0)-.12)*(u*2-1),o.lt+(bibir(o.h0)+.05+.12*(1-Math.pow(u*2-1,2))-o.lt)*v,z(o.h0)],8,1,[0,0,-1]);
 // buritan
 prKulit(K,'licin',o.c2,(u,v)=>{const e=u*2-1,y0=lunas(0)+(dagu(0)-lunas(0))*Math.abs(e);return[lb(0)*(.86+.14*v)*e,y0+(bibir(0)-y0)*v,z(0)]},8,2,[0,0,-1]);prKulit(K,'polos',o.ci,(u,v)=>[(lb(0)-.1)*(u*2-1),o.lt+(bibir(0)-o.lt)*v,z(0)+.1],2,1,[0,0,1]);K.B(0,bibir(0)+.02,z(0)+.05,lb(0)*2,.07,.16,o.c3);
 return{z,lb,bibir,h0:o.h0}}
// tutup tak terlihat setinggi bibir perahu: air laut di belakangnya tidak digambar, jadi ombak tidak tembus ke lantai
const PRTM=new THREE.MeshBasicMaterial({colorWrite:false,side:THREE.DoubleSide});
function prKering(g,H){const P=[],I=[],n=14;for(let i=0;i<=n;i++){const q=i/n*H.h0,w=Math.max(0,H.lb(q)-.06);P.push(-w,H.bibir(q),H.z(q),w,H.bibir(q),H.z(q));if(i<n){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(P,3));b.setIndex(I);const m=new THREE.Mesh(b,PRTM);m.renderOrder=5;m.userData.nc=true;g.add(m);return g}
const _pTb=new THREE.BoxGeometry(1,1,1).toNonIndexed();
const _pT={g:()=>_pT._g||(_pT._g=new THREE.CylinderGeometry(1,1,1,10).toNonIndexed()),kap:()=>_pT._k||(_pT._k=new THREE.SphereGeometry(1,16,12).toNonIndexed()),cin:()=>_pT._c||(_pT._c=new THREE.TorusGeometry(1,.13,8,24).toNonIndexed())};
// batang bulat dari titik ke titik
function prPipa(K,L,r,c,k='krom'){const a=new THREE.Vector3(),b=new THREE.Vector3(),d=new THREE.Vector3(),q=new THREE.Quaternion(),e=new THREE.Euler();for(let i=0;i<L.length-1;i++){a.set(...L[i]);b.set(...L[i+1]);d.copy(b).sub(a);const l=d.length();q.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());e.setFromQuaternion(q,'YXZ');a.add(b).multiplyScalar(.5);K.geo(k,_pT.g(),c,a.x,a.y,a.z,r,l+r*.8,r,e.x,e.y,e.z)}}
const prBantal=(K,x,y,z,w,h,d,c,rx=0)=>{K.geo('licin',_pT.kap(),c,x,y,z,w*.56,h*.62,d*.56,rx);K.geo('polos',_pTb,c,x,y,z,w*.9,h*.8,d*.8,rx)};
// mesin tempel dengan tudung membulat dan baling-baling
function prMesin(K,x,y,z,c,c2,s=1){K.geo('licin',_pT.kap(),c,x,y+.42*s,z-.12*s,.25*s,.3*s,.4*s);K.geo('licin',_pT.kap(),c2,x,y+.36*s,z-.12*s,.262*s,.08*s,.412*s);K.B(x,y+.02*s,z-.1*s,.24*s,.5*s,.34*s,0x2b3037);K.B(x,y-.45*s,z-.1*s,.1*s,.7*s,.3*s,0x3a4049);K.geo('polos',_pT.kap(),0x3a4049,x,y-.8*s,z-.1*s,.09*s,.09*s,.34*s);K.B(x,y-.62*s,z-.18*s,.42*s,.03,.42*s,0x3a4049);for(let i=0;i<3;i++)K.B(x+Math.cos(i*2.094)*.12*s,y-.8*s+Math.sin(i*2.094)*.12*s,z-.45*s,.2*s,.09*s,.03,0xc9a24a,0,.35,i*2.094);K.B(x,y+.02*s,z+.16*s,.3*s,.26*s,.22*s,0x59616b)}
const prStir=(K,x,y,z,r=.24)=>{K.geo('polos',_pT.cin(),0x22262c,x,y,z,r,r,r,-.5);for(let i=0;i<3;i++){const a=i*2.094+.5;prPipa(K,[[x,y,z],[x+Math.cos(a)*r,y+Math.sin(a)*r*.88,z-Math.sin(a)*r*.46]],.014,0xd6dbe1)}K.geo('krom',_pT.kap(),0xd6dbe1,x,y,z,.05,.05,.05);prPipa(K,[[x,y,z],[x,y-.16,z+.26]],.03,0x3a4049,'polos')};
const prTulis=(a,bg,fg,w=512,h=96)=>cv(w,h,g=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=`italic 900 ${h*.72|0}px Nunito,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(a,w/2,h*.55,w-20)});

/* ---------- orang di atas perahu: dipanggang jadi satu mesh ---------- */
function prOrang(L){const P=[],N=[],C=[],F={p:[],n:[],u:[]},v=new THREE.Vector3(),nm=new THREE.Matrix3(),R=new THREE.Group();let fm=null;
 L.forEach(({look,x=0,y=0,z=0,ry=0,s=.8,tg=-1.2,kk=.45,rompi=0xff6a1a,diri})=>{const g=human(look),[a,b,c,d]=g.userData.limbs;if(!diri){a.rotation.set(-1.35,0,-kk*.6);b.rotation.set(-1.35,0,kk*.6);a.position.set(-.2,1.02,.24);b.position.set(.2,1.02,.24)}[c,d].forEach(m=>m.rotation.x=tg);
  if(rompi){const m=new THREE.Mesh(torsoG,mat(rompi));m.scale.set(1.12,.82,1.22);m.position.set(0,1.42,0);g.add(m);[-.13,.13].forEach(q=>{const t=new THREE.Mesh(_pTb,mat(0xf8fafc));t.scale.set(.06,.5,.03);t.position.set(q,1.42,.23);g.add(t)})}
  g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);g.updateMatrixWorld(true);
  g.traverse(m=>{if(!m.isMesh)return;const q=m.geometry.index?m.geometry.toNonIndexed():m.geometry,p=q.attributes.position,n=q.attributes.normal,t=m.material.map;nm.getNormalMatrix(m.matrixWorld);if(t)fm=m.material;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);(t?F.p:P).push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();(t?F.n:N).push(v.x,v.y,v.z);if(t)F.u.push(q.attributes.uv.getX(i),q.attributes.uv.getY(i));else C.push(m.material.color.r,m.material.color.g,m.material.color.b)}})});
 const G=(p,n,k,a,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute(k,new THREE.Float32BufferAttribute(a,k==='uv'?2:3));const o=new THREE.Mesh(g,m);R.add(o);return o};
 G(P,N,'color',C,tataM.polos).castShadow=true;if(fm)G(F.p,F.n,'uv',F.u,fm);return R}
const prJadi=K=>{const g=K.jadi();scene.remove(g);g.position.set(0,0,0);return g};

/* ---------- tiga perahu ---------- */
function prSpeed(o={}){const K=susunP(0,0,0,{bayang:false}),a=o.a??0xd81f2a,H=prLambung(K,{L:7.6,W:1.28,T:.78,naik:.36,dasar:.42,lt:.06,h0:.62,c0:0x16324f,c1:0xf6f7f9,c2:a,c3:0xf8fafc,ci:0xe9ecef,cl:0xc9a878,cd:0xf8fafc});
 // garis di geladak, kaca depan melengkung berbingkai krom
 [-.34,.34].forEach(x=>prKulit(K,'licin',a,(u,v)=>{const q=.66+u*.27,e=x*(1-u*.72)+(v-.5)*.13,l=Math.max(.05,H.lb(q)-.1);return[e,H.bibir(q)+.062+.12*(1-Math.pow(e/l,2))*(1-(q-.62)/.38),H.z(q)]},8,1,[0,1,0]));
 const kc=(u,v)=>{const t=(u-.5)*2.7,r=1.06-.1*v;return[Math.sin(t)*r,.98+v*.5,.62+Math.cos(t)*(.72-.34*v)]};prKulit(K,'kacaA',0x3b5872,kc,16,1,(x,y,z)=>[x,.3,z-.4]);prKulit(K,'kacaA',0x3b5872,kc,16,1,(x,y,z)=>[-x,-.3,.4-z]);for(const v of[0,1])prPipa(K,Array.from({length:13},(_,i)=>kc(i/12,v)),.024,0xe2e6ea);[0,.33,.67,1].forEach(u=>prPipa(K,[kc(u,0),kc(u,1)],.02,0xe2e6ea));
 // dasbor, kemudi, kursi
 K.geo('licin',_pT.kap(),0x22303f,0,.86,1.02,1.0,.26,.36);K.B(0,.5,.98,1.86,.8,.3,0xe9ecef);[-.36,0,.36].forEach((x,i)=>{K.geo('krom',_pT.g(),0xd6dbe1,x,.98,.74,.09,.05,.09,1.1);K.geo('sinar',_pT.g(),[0x7dd3fc,0x86efac,0xfde68a][i],x,.985,.72,.07,.05,.07,1.1)});prStir(K,0,.86,.56);
 for(const x of[-.72,.72])for(const z of[0]){prBantal(K,x,.42,z-.12,.52,.22,.56,0xf8fafc);prBantal(K,x,.8,z-.42,.52,.6,.18,a,-.16);K.B(x,.2,z-.12,.34,.3,.4,0x8b97a6)}prBantal(K,0,.42,-.12,.56,.22,.56,0xf8fafc);prBantal(K,0,.8,-.44,.56,.6,.18,a,-.16);K.B(0,.2,-.12,.36,.3,.4,0x8b97a6);
 prBantal(K,0,.42,-2.1,1.9,.26,.62,0xf8fafc);prBantal(K,0,.8,-2.46,1.9,.54,.2,a,-.12);K.B(0,.2,-2.1,1.8,.3,.5,0xdfe3e8);
 // tiang belakang, pagar haluan, lampu, cleat
 prPipa(K,[[-1.1,.78,-1.5],[-.98,1.9,-1.75],[-.7,2.12,-1.8],[.7,2.12,-1.8],[.98,1.9,-1.75],[1.1,.78,-1.5]],.045,0xe2e6ea);K.geo('sinar',_pT.kap(),0xffffff,0,2.2,-1.8,.07,.07,.07);K.geo('sinar',_pT.kap(),0xff3b30,-.7,2.18,-1.8,.05,.05,.05);K.geo('sinar',_pT.kap(),0x34d058,.7,2.18,-1.8,.05,.05,.05);
 [-1,1].forEach(s=>{const T=Array.from({length:7},(_,i)=>{const q=.66+i*.052;return[s*Math.max(.03,H.lb(q)-.16),H.bibir(q)+.34,H.z(q)]});prPipa(K,T,.024,0xe2e6ea);[0,2,4].forEach(i=>prPipa(K,[T[i],[T[i][0],T[i][1]-.3,T[i][2]]],.018,0xe2e6ea));K.B(s*1.12,.84,-3.2,.06,.07,.3,0xd6dbe1);prMesin(K,s*.42,.62,-3.95,0x1b1f26,a)});
 K.geo('polos',_pT.cin(),0xf59e0b,1.0,.55,-1.3,.26,.26,.26,0,Math.PI/2);
 const t=prTulis(o.n||'PILAR MAS','#d81f2a','#ffffff');if(!o.a)[-1,1].forEach(s=>K.papan(t,1.9,.3,s*1.3,.61,-1.55,s*Math.PI/2));return prKering(prJadi(K),H)}
function prMotor(){const K=susunP(0,0,0,{bayang:false}),H=prLambung(K,{L:8.4,W:1.42,T:.82,naik:.62,dasar:.4,lt:.08,h0:.8,runcing:2.8,c0:0x8c2f1d,c1:0xf5efe0,c2:0x1273b8,c3:0xb9803f,ci:0xc79a63,cl:0xa9763f,cd:0xc08a4e});
 // rusuk dan papan lantai, bangku kayu
 for(let i=0;i<9;i++){const u=.06+i*.085;[-1,1].forEach(s=>K.B(s*(H.lb(u)-.2),.42,H.z(u),.08,.72,.1,0x8a5a30))}for(let i=0;i<6;i++)K.B(-.85+i*.34,.1,-.5,.03,.03,5.4,0x7c5128);
 const bk=(z,w)=>{for(let i=0;i<3;i++)K.B(0,.55,z-.17+i*.17,w,.06,.155,[0xd2a266,0xc49357,0xd9ac72][i]);[-w*.36,w*.36].forEach(x=>K.B(x,.32,z,.1,.42,.36,0x8a5a30))};bk(-2.9,2.3);bk(-1.6,2.3);bk(1.75,2.05);K.B(0,.34,-.08,.6,.44,.46,0x8a5a30);prBantal(K,0,.58,-.08,.62,.16,.5,0x1273b8);
 // meja kemudi
 K.B(0,.55,.86,.8,.95,.3,0xb9803f);K.B(0,1.05,.84,.9,.08,.42,0x8a5a30);K.geo('krom',_pT.g(),0xe0b23a,.24,1.14,.82,.1,.1,.1);prStir(K,0,.98,.56,.26);
 // atap kain bergaris di atas empat tiang
 const y0=2.75;[-1,1].forEach(s=>[-3,-.95,1.3].forEach(z=>prPipa(K,[[s*1.2,.8,z],[s*1.16,y0,z]],.04,0xf1e6d0,'polos')));
 for(let i=0;i<10;i++){const z=k=>-3.4+k*.51,f=(u,v)=>{const e=u*2-1;return[e*1.42,y0+.36*(1-e*e),z(i+v)]},c=i%2?0xffffff:0x1f8fd6;prKulit(K,'polos',c,f,8,1,[0,1,0]);prKulit(K,'polos',c,f,8,1,[0,-1,0]);[-1,1].forEach(s=>{for(const d of[1,-1])prKulit(K,'polos',c,(u,v)=>[s*1.42,y0-.24*v*(.7+.3*Math.sin(u*Math.PI)),z(i+u)],4,1,[s*d,0,0])})}
 // ban penahan benturan, cincin pelampung, bendera, mesin tempel
 [-1,1].forEach(s=>[-2.95,.5,2.1].forEach(z=>K.geo('polos',_pT.cin(),0x23272d,s*(H.lb(z/8.4+.5)+.07),.4,z,.27,.27,.42,0,Math.PI/2)));K.geo('licin',_pT.cin(),0xff5a1a,-1.2,1.75,-2,.32,.32,.4,0,Math.PI/2);K.geo('licin',_pT.cin(),0xff5a1a,1.2,1.75,-2,.32,.32,.4,0,Math.PI/2);
 prPipa(K,[[0,1.3,3.75],[0,2.6,3.75]],.03,0xf1e6d0,'polos');K.B(.4,2.42,3.75,.76,.24,.02,0xdc2626);K.B(.4,2.18,3.75,.76,.24,.02,0xffffff);prMesin(K,0,.72,-4.35,0xf1f3f5,0x1273b8,1.1);
 const t=prTulis('SINAR PILAR MAS','#1273b8','#ffe08a');[-1,1].forEach(s=>K.papan(t,2.5,.3,s*1.435,.64,-1.2,s*Math.PI/2));return prKering(prJadi(K),H)}
function prPisang(){const K=susunP(0,0,0,{bayang:false}),tb=(x,y,r,L,c,cu,ln)=>{const f=(u,v)=>{const e=u*2-1,a=v*Math.PI*2,q=r*Math.pow(Math.max(0,1-Math.pow(Math.abs(e),5)),.5);return[x+Math.cos(a)*q,y+ln*Math.pow(Math.abs(e),2.6)+Math.sin(a)*q,e*L/2]};prKulit(K,'licin',c,f,34,16,(X,Y,Z)=>[X-x,Y-y-ln*Math.pow(Math.abs(Z*2/L),2.6),0]);
   for(const s of[-1,1])prKulit(K,'licin',cu,(u,v)=>{const p=f(s<0?u*.055:1-u*.055,v),e=Math.abs(p[2]*2/L);return[x+(p[0]-x)*1.03,p[1],p[2]+s*.012*e]},5,14,(X,Y,Z)=>[X-x,Y-y-ln,s*.4])};
 tb(0,.42,.46,7,0xffd21f,0x5b3a1c,.62);[-1,1].forEach(s=>tb(s*.68,.12,.25,5.6,0xffc400,0x2563eb,.2));
 // garis jahitan, tali pegangan, dudukan
 for(let i=0;i<5;i++){const z=-2.55+i*1.3,y=.42+.62*Math.pow(Math.abs(z/3.5),2.6);K.geo('licin',_pT.cin(),0xf59e0b,0,y,z,.47,.47,.32);[-1,1].forEach(s=>K.geo('licin',_pT.cin(),0x2563eb,s*.68,.12+.2*Math.pow(Math.abs(z/2.8),2.6),z,.255,.255,.3));if(i<4){const h=z+1.12,b=.86+.62*Math.pow(Math.abs(h/3.5),2.6);prPipa(K,[[-.24,b-.05,h],[-.2,b+.16,h],[.2,b+.16,h],[.24,b-.05,h]],.035,0x1f2937,'polos')}}
 K.geo('krom',_pT.cin(),0xd6dbe1,0,.86,3.38,.1,.1,.2);const t=prTulis('BANANA BOAT','#ffd21f','#1d4ed8');[-1,1].forEach(s=>{const m=K.papan(t,2.2,.3,s*.455,.56,1.35,s*Math.PI/2);m.rotation.order='YXZ';m.rotation.x=-.3});
 const g=prJadi(K);g.add(prOrang([{look:{shirt:0x22c55e,pants:0x1d4ed8,hair:0x1c1410},z:1.35,y:.08,s:.74},{look:{shirt:0xf472b6,pants:0x7c3aed,hair:0x3b2416},z:-1.35,y:.08,s:.74},{look:{shirt:0x38bdf8,pants:0xf97316,hair:0x14100d},z:-2.55,y:.34,s:.7}]));return g}

// jet ski: lambung tajam, bantalan karet, kap depan, jok pelana, setang, dan corong jet
function prJetski(){const K=susunP(0,0,0,{bayang:false}),L=3.3,z=u=>(u-.5)*L,lb=u=>.6*(u<.5?.9+.1*u*2:Math.pow(Math.max(0,1-Math.pow((u-.5)/.5,2.3)),.72)),gn=u=>.36+.30*Math.pow(u,2.6),ln=u=>-.24+(u>.6?.62*Math.pow((u-.6)/.4,2.1):0),dg=u=>Math.min(gn(u)-.03,ln(u)+.22+.12*u),M=0xe11d48,G_=0x15191f,W=0xf8fafc,A=0xfacc15,ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 for(const s of[-1,1]){prKulit(K,'licin',W,(u,v)=>[s*lb(u)*.82*v,ln(u)+(dg(u)-ln(u))*v,z(u)],28,4,[s*.4,-1,0]);prKulit(K,'licin',G_,(u,v)=>[s*lb(u)*(.82+.18*v),dg(u)+(gn(u)-dg(u))*v,z(u)],28,3,[s,0,0]);
  // karet penahan benturan
  prKulit(K,'polos',0x262b32,(u,v)=>{const a=v*6.283;return[s*(lb(u)+Math.cos(a)*.045),gn(u)+Math.sin(a)*.05,z(u)]},28,8,(x,y,Z)=>{const u=Z/L+.5;return[x-s*lb(u),y-gn(u),0]})}
 // badan atas: datar di pijakan kaki, naik ke tengah jadi kap di depan
 const kp=u=>.40*ss(.44,.66,u)*(1-ss(.74,1,u)*.86),at=(u,v)=>{const e=v*2-1,p=Math.abs(e),c=kp(u),b=.10*ss(.50,.62,u);return[lb(u)*e,gn(u)+.03+b*(1-p*p)+c*Math.pow(Math.max(0,1-p*p*1.25),1.35),z(u)]};prKulit(K,'licin',M,(u,v)=>at(.42+u*.58,v),24,22,[0,1,0]);prKulit(K,'polos',0x2b3037,(u,v)=>at(u*.42,v),6,6,[0,1,0]);
 for(let i=0;i<9;i++)[-1,1].forEach(s=>K.B(s*.40,.42,-1.5+i*.15,.24,.02,.045,0x4b5563));// alur anti selip
 [-1,1].forEach(s=>{prKulit(K,'licin',W,(u,v)=>{const q=at(.60+u*.34,.5+s*(.16+.07*v+u*.02));return[q[0],q[1]+.008,q[2]]},12,2,[s*.3,1,0]);prKulit(K,'licin',A,(u,v)=>{const q=at(.62+u*.30,.5+s*(.255+.022*v+u*.02));return[q[0],q[1]+.009,q[2]]},12,1,[s*.4,1,0])});
 prKulit(K,'licin',G_,(u,v)=>{const q=at(.66+u*.10,.40+v*.20);return[q[0],q[1]+.014,q[2]]},4,4,[0,1,.2]);
 // jok pelana dua tingkat di atas konsol
 const jk=(z0,z1,y0,y1,w,c,k='licin',b=0)=>prKulit(K,k,c,(u,v)=>{const Z=z0+(z1-z0)*u,e=Math.pow(Math.sin(Math.min(1,Math.max(0,u))*Math.PI),.22),a=v*Math.PI,y=y0+(y1-y0)*u;return[Math.cos(a)*w*(.86+.14*e)*(1+.16*Math.sin(a)*0),b+(y-b)*(Math.pow(Math.sin(a),.42)*(.72+.28*e)),Z]},16,18,(x,y)=>[x,y-b,0]);
 jk(-1.12,.34,.60,.60,.25,G_,'polos',.36);jk(-1.16,-.36,.80,.76,.235,0x2f3640,'licin',.5);jk(-.44,.30,.70,.80,.215,0x2f3640,'licin',.5);[-1,1].forEach(s=>prPipa(K,[[s*.236,.56,-1.05],[s*.232,.57,-.4],[s*.21,.58,.2]],.016,M,'licin'));K.geo('licin',_ptB,M,0,.70,-1.14,.40,.16,.12);
 // kolom kemudi, setang, spion, panel, kaca angin
 prPipa(K,[[0,.72,.52],[0,1.04,.30]],.075,G_,'polos');K.geo('licin',_ptB,G_,0,1.08,.31,.30,.15,.22,.5);K.geo('sinar',_pTb,0x7dd3fc,0,1.13,.225,.15,.012,.09,-.75);[-1,1].forEach(s=>{prPipa(K,[[s*.08,1.07,.29],[s*.28,1.10,.23],[s*.42,1.08,.13]],.02,0xd6dbe1);prPipa(K,[[s*.30,1.098,.22],[s*.44,1.076,.115]],.032,0x111418,'polos');prPipa(K,[[s*.30,1.10,.27],[s*.42,1.09,.20]],.010,0xd6dbe1);prPipa(K,[[s*.26,.86,.66],[s*.42,1.0,.62]],.018,G_,'polos');K.geo('licin',_ptB,M,s*.46,1.02,.62,.17,.10,.12);K.B(s*.46,1.02,.565,.12,.06,.01,0xbfe3f5)});
 prKulit(K,'kacaA',0x3b5872,(u,v)=>{const a=(u-.5)*1.7;return[Math.sin(a)*.26,.88+v*.26,.86-(1-Math.cos(a))*.3-v*.16]},10,2,[0,.3,1]);prKulit(K,'kacaA',0x3b5872,(u,v)=>{const a=(u-.5)*1.7;return[Math.sin(a)*.255,.88+v*.26,.85-(1-Math.cos(a))*.3-v*.16]},10,2,[0,-.3,-1]);
 // buritan: corong jet, pegangan, tangga, lampu
 K.B(0,.12,z(0)+.02,1.04,.5,.05,G_);K.geo('krom',_pT.cin(),0xb8c0c9,0,.0,-1.69,.13,.13,.4);K.geo('polos',_pT.g(),0x111418,0,.0,-1.68,.12,.10,.12,Math.PI/2);prPipa(K,[[-.2,.66,-1.18],[-.2,.80,-1.34],[.2,.80,-1.34],[.2,.66,-1.18]],.022,0xd6dbe1);[-1,1].forEach(s=>K.geo('sinar',_pTb,0xff3b30,s*.4,.30,-1.665,.14,.05,.02));
 const t=prTulis('PILAR MAS 07','#15191f','#facc15',512,80);[-1,1].forEach(s=>{const m=K.papan(t,1.05,.15,s*.598,.24,-.62,s*Math.PI/2);m.rotation.order='YXZ';m.rotation.x=.02});return prJadi(K)}

/* ---------- daftar perahu ---------- */
const PRH=[];
{const[,b]=PNTI.derma,q=-Math.PI/2,buat=(o,x,z)=>{const C=mobil(Object.assign({air:true,sub:'E naik · kendarai'},o),x,z,q);C.ob[2]=-99;C.taruh=(x,z,h)=>{C.g.position.set(x,PNTI.SL,z);C.h=C.g.rotation.y=h;C.v=C.vx=C.vz=0;C.ob[2]=C.w;C.sync();if(C.tw){const T=C.tw;T.h=h;T.x=x+Math.sin(h)*C.tali;T.z=z+Math.cos(h)*C.tali;T.g.position.set(T.x,PNTI.SL,T.z);T.g.rotation.y=h;T.ob[0]=T.x;T.ob[1]=T.z;T.ob[4]=h;T.ob[2]=T.w}};
  C.hp=o.hp;PRH.push(C);return C};
 buat({id:'speedboat',n:'Speedboat',ic:'🚤',w:1.3,l:3.8,t:2.3,vm:19,vb:36,ac:11,bl:1.15,licin:1.7,nada:1.05,dd:.46},b-4.4,-29).body.add(prSpeed());
 buat({id:'perahumotor',n:'Perahu Motor',ic:'🛥️',w:1.45,l:4.2,t:3.2,vm:10,vb:17,ac:6,bl:.95,licin:2.8,nada:.62,dd:.56},b-4.8,-13).body.add(prMotor());
 const C=buat({id:'banana',n:'Banana Boat',ic:'🍌',w:.95,l:3.4,t:2,vm:15,vb:26,ac:8,bl:1,licin:2.1,nada:.95,dd:.62,tali:12.5,kangkang:true},b-4,-1);C.body.add(prPisang());
 // speedboat penarik dengan pengemudinya; salinan 'peer' ikut terlihat pada banana milik pemain lain
 const m=prSpeed({a:0xf59e0b});m.add(prOrang([{look:{shirt:0x0ea5e9,pants:0x1f2937,hair:0x14100d,hat:0xf59e0b},y:-.34,s:.88}]));const g=new THREE.Group();g.userData.nc=true;g.add(m);scene.add(g);
 const T=C.tw={g,body:m,w:1.3,l:3.8,x:0,z:0,h:q,ob:[0,0,1.3,3.8,0]};obb.push(T.ob);{const s=m.clone(true);s.name='peer';s.visible=false;s.position.z=C.tali;const r=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,5.1,6).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0xf8fafc}));r.position.set(0,.86,-6.55);s.add(r);C.g.add(s)}
 const tl=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,1,6).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0xf8fafc}));tl.userData.nc=true;tl.frustumCulled=false;scene.add(tl);C.talig=tl;
 buat({id:'jetski',n:'Jet Ski',ic:'🌊',w:.62,l:1.7,t:1.9,vm:23,vb:42,ac:15,bl:1.75,licin:2.7,nada:1.3,dd:.72,kangkang:true,rebah:2.1,lompat:true},b-2.1,-21).body.add(prJetski());
 PRH.forEach(C=>C.taruh(...C.rumah))}

/* ---------- pose duduk ---------- */
function dudukPerahu({root,AD,bd},C){const h=C.dd;if(AD&&AD.m.visible){AD.m.position.y=h-.36;root.updateMatrixWorld(true);const r=new THREE.Vector3(Math.cos(root.rotation.y),0,-Math.sin(root.rotation.y)),f=new THREE.Vector3(-r.z,0,r.x);
  for(const[k,s]of[['l',1],['r',-1]]){const p=tulang(AD,'thigh_'+k),b=tulang(AD,'calf_'+k);boneRot(p,r,C.kangkang?-.9:-1.45);boneRot(p,f,s*(C.kangkang?.75:.14));boneRot(b,r,C.kangkang?1:1.35);boneRot(tulang(AD,'upperarm_'+k),r,-.85);boneRot(tulang(AD,'lowerarm_'+k),r,-.5)}}
 else{bd.position.y=h-.6;bd.rotation.x=0;const L=bd.userData.limbs||[];if(L[0])L[0].rotation.x=L[1].rotation.x=-1.35;if(L[2])L[2].rotation.x=L[3].rotation.x=-1.15}}
const prBerdiri=()=>{if(AD)AD.m.position.y=0;bd.position.y=0;(bd.userData.limbs||[]).forEach(l=>l.rotation.x=0);pl.rotation.x=pl.rotation.z=0};

/* ---------- naik dan turun ---------- */
{const f=enterCar;enterCar=function(C=CAR){if(!C.air)return f(C);if(ACT||DRIVE||FLY||B)return;if(RIDE.on)rideOff();f(C);if(!DRIVE)return;pl.visible=true;pl.rotation.order='YXZ';C.vx=C.vz=0;C.jt=0;if(C.tw)C.tw.ob[2]=-99;
  toast('Naik '+C.n+' '+C.ic,sentuh()?'Dorong joystick untuk jalan dan belok · GAS ngebut · KELUAR untuk turun':'W/S maju-mundur · A/D belok · Shift ngebut · Spasi klakson · E turun')}}
{const f=exitCar;exitCar=function(){const C=MBL;if(!C.air)return f();if(C.jt>0)return;if(Math.hypot(C.vx,C.vz)>4){toast('Pelan dulu!','Lepas gas sampai perahunya hampir berhenti');return}
  const h=C.h,c=C.g.position,a=C.w+.9,b=C.l+1;let darat=null,air=null;for(const[ox,oz]of[[0,-b],[a,0],[-a,0],[a,-b*.7],[-a,-b*.7],[0,-b-1.2],[a+1.2,0],[-a-1.2,0],[0,b],[a,b],[-a,b]]){const x=c.x+ox*Math.cos(h)+oz*Math.sin(h),z=c.z-ox*Math.sin(h)+oz*Math.cos(h);if(hit(x,z,.5))continue;if(ptDerma(x,z)!==null)darat=darat||[x,z];else air=air||[x,z]}
  const q=darat||air;if(!q){toast('Belum bisa turun','Majukan sedikit, lalu coba lagi');return}
  C.ob[2]=C.w;C.sync();if(C.tw)C.tw.ob[2]=C.tw.w;DRIVE=false;C.v=C.vx=C.vz=0;prBerdiri();pl.position.set(q[0],darat?ptDerma(...q):PNTI.SL-.5,q[1]);C.lb.visible=true;document.body.classList.remove('drive');$('alt').classList.remove('on');$('jump').textContent='⤒';$('run').textContent='LARI';
  if(!darat)prCipratan(q[0],q[1],1);toast('Turun dari '+C.n,darat?'Dekati lagi kalau mau naik':'Berenang ke perahunya untuk naik lagi')}}

/* ---------- gerak di air ---------- */
const prCipratan=(x,z,k=1)=>{const y=PNTI.SL+.1;for(let i=0;i<18*k;i++){const a=Math.random()*6.28,r=1+Math.random()*3;ptk(x+Math.cos(a)*.6,y,z+Math.sin(a)*.6,{sel:'lembut',c:0xffffff,c1:0xcdeff8,v:[Math.cos(a)*r,2.5+Math.random()*4,Math.sin(a)*r],g:9,t:.9,s:.3,s1:.6,a:.75})}SFX.splash?SFX.splash():0};
// titik badan perahu yang tertahan: rintangan, dermaga, atau air terlalu dangkal
const prTahan=(x,z)=>x>ptGaris(z)-9||z<PNTI.z0+3||z>PNTI.z1-3||ptDerma(x-.25,z-.25)!==null||ptDerma(x+.25,z+.25)!==null||hit(x,z,.5);
const prBentur=(w,l,x,z,h)=>{const c=Math.cos(h),s=Math.sin(h);let n=0;w-=.1;l-=.1;for(const[a,b]of[[0,l],[w*.6,l*.7],[-w*.6,l*.7],[w,0],[-w,0],[w,-l*.6],[-w,-l*.6],[w,-l],[-w,-l]])if(prTahan(x+a*c+b*s,z-a*s+b*c))n++;return n};
{const f=carTabrak;carTabrak=function(C,x,z,h){return C.air?prBentur(C.w,C.l,x,z,h)+(C.tw?prBentur(C.tw.w,C.tw.l,x+Math.sin(h)*C.tali,z+Math.cos(h)*C.tali,h):0):f(C,x,z,h)}}
const prSudut=a=>Math.atan2(Math.sin(a),Math.cos(a));let prBatasT=0;
function airUpdate(dt,t){const C=MBL,g=C.g,T=C.tw||C;let f=0,st=0;if(playing&&!dlgOpen&&!(C.jt>0)){if(keys.KeyW||keys.ArrowUp)f+=1;if(keys.KeyS||keys.ArrowDown)f-=1;if(keys.KeyD||keys.ArrowRight)st+=1;if(keys.KeyA||keys.ArrowLeft)st-=1;f-=jy;st+=jx}
 f=Math.max(-1,Math.min(1,f));st=Math.max(-1,Math.min(1,st));const v0=C.v,boost=keys.ShiftLeft||keys.ShiftRight||run,vmax=boost?C.vb:C.vm;
 if(f>.1)C.v+=(C.v<0?12:C.ac*Math.max(.12,1-Math.max(0,C.v)/(vmax*1.12)))*f*dt;else if(f<-.1)C.v+=(C.v>0?-13:-4)*-f*dt;else C.v*=Math.max(0,1-dt*.75);
 if(C.v>vmax)C.v=Math.max(vmax,C.v-9*dt);if(C.v<-5)C.v=-5;if(Math.abs(C.v)<.06&&Math.abs(f)<.1)C.v=0;C.st+=(st-C.st)*Math.min(1,dt*4.5);
 const x=T===C?g.position.x:T.x,z=T===C?g.position.z:T.z,h=T.h,lj=Math.abs(C.v),nh=h-C.st*C.bl*Math.min(1,lj/6+(Math.abs(f)>.1?.18:0))*(1-.3*lj/C.vb)*(C.v<-.2?-1:1)*dt;
 // arah laju menyusul arah haluan: perahu sedikit terseret ke samping saat belok
 const k=1-Math.exp(-dt*C.licin);C.vx+=(Math.sin(nh)*C.v-C.vx)*k;C.vz+=(Math.cos(nh)*C.v-C.vz)*k;
 let nx=x+C.vx*dt,nz=z+C.vz*dt;const w=T.w,l=T.l,n0=prBentur(w,l,x,z,h),bebas=(a,b,c)=>{const n=prBentur(w,l,a,b,c);return!n||n<n0};let kena=false,ph=nh;
 if(!bebas(nx,nz,nh)){ph=h;if(bebas(nx,nz,h));else{kena=true;if(bebas(nx,z,h))nz=z;else if(bebas(x,nz,h))nx=x;else{nx=x;nz=z}}}
 let bx,bz,bh;
 if(T!==C){// banana: tertinggal di ujung tali, terlempar ke luar saat perahu berbelok
  const q=g.position;C.bx=(C.bx||0)*Math.max(0,1-dt*1.1);C.bz=(C.bz||0)*Math.max(0,1-dt*1.1);bx=q.x+C.bx*dt;bz=q.z+C.bz*dt;const dx=nx-bx,dz=nz-bz,d=Math.hypot(dx,dz)||1;if(d>C.tali){const m=(d-C.tali)/d;bx+=dx*m;bz+=dz*m}else if(d<C.tali*.72){const m=(d-C.tali*.72)/d;bx+=dx*m;bz+=dz*m}
  const hr=Math.atan2(nx-bx,nz-bz);bh=C.h+prSudut(hr-C.h)*Math.min(1,dt*5);
  if(prBentur(C.w,C.l,bx,bz,bh)>prBentur(C.w,C.l,q.x,q.z,C.h)){kena=true;bx=q.x;bz=q.z;bh=C.h;if(Math.hypot(nx-bx,nz-bz)>C.tali+.6){nx=x;nz=z;ph=h}}
  if(dt>0){C.bx=(bx-q.x)/dt;C.bz=(bz-q.z)/dt}T.x=nx;T.z=nz;T.h=ph;T.ob[0]=nx;T.ob[1]=nz;T.ob[4]=ph;
  // belok tajam sambil ngebut cukup lama: banana terguling
  C.gl=Math.max(0,(C.gl||0)+(Math.abs(C.st)>.75&&lj>17?dt:-dt*1.4));if(C.gl>1.9&&!(C.jt>0)){C.gl=0;C.jt=2.6;C.ja=Math.sign(C.st);prCipratan(bx,bz,2.4);toast('Byuur! 🍌💦','Banana boat-nya terguling. Belok pelan-pelan, ya!')}}
 else{bx=nx;bz=nz;bh=ph}
 if(kena){if(lj>6){if(nx<PNTI.xb+8&&t-prBatasT>6000){prBatasT=t;toast('Batas laut','Pelampung oranye menandai ujung laut. Putar balik, ya!')}else if(nx>=PNTI.xb+8)rpgEv&&rpgEv('tabrak',C);C.v*=-.25;C.vx*=-.25;C.vz*=-.25}else{C.v*=1-Math.min(1,dt*3)}}
 if(C.jt>0){C.jt-=dt;C.v*=Math.max(0,1-dt*1.6);if(C.jt<=0){C.jt=0;prCipratan(bx,bz,1);floatTxt('Naik lagi! 😆','#ffd23f')}}
 g.position.x=bx;g.position.z=bz;C.h=bh;g.rotation.y=bh;C.sync();C.gas+=((C.v-v0)/Math.max(dt,.001)-C.gas)*Math.min(1,dt*4);
 prApung(C,dt,t,true);pl.position.copy(g.position);pl.rotation.set(C.body.rotation.x,bh,C.body.rotation.z,'YXZ');vy=0;pl.visible=!(C.jt>.5&&C.jt<2.2);
 $('alt').textContent=`${C.ic} ${Math.round(Math.hypot(C.vx,C.vz)*3.6)} km/jam`+(C.v<-.3?' · mundur':'');
 const d=prSudut(bh+Math.PI-yaw);yaw+=d*Math.min(1,dt*(lj>1?1.9:.5));prJejak(T===C?g.position:T.g.position,T.h,T.l,Math.hypot(C.vx,C.vz),dt,t)}
{const f=driveUpdate;driveUpdate=function(dt,t){MBL.air?airUpdate(dt,t):f(dt,t)}}
// naik turun mengikuti ombak; haluan terangkat saat ngebut, badan rebah saat belok
function prTenang(b,g,h,l,v,st,gas,dt,t,sd,J){const s=Math.sin(h),c=Math.cos(h),w=ptJam(),o=(a,e)=>ptOmbak(g.position.x+s*a+c*e,g.position.z+c*a-s*e,w),m=o(0,0),p=Math.min(1,Math.abs(v)/20),q=Math.min(1,dt*6),lo=p*(.07*Math.sin(t/95+sd)+.05*Math.sin(t/61+sd*2));
 g.position.y=PNTI.SL+m+p*.16+lo+.03*Math.sin(t/900+sd);b.rotation.x+=(-(o(l*.7,0)-o(-l*.7,0))/(l*1.4)-.1*p*(1-p*.45)-Math.max(-.05,Math.min(.07,gas*.007))+p*.02*Math.sin(t/88+sd)+.012*Math.sin(t/1100+sd)-b.rotation.x)*q;b.rotation.z+=((o(0,1)-o(0,-1))*.4+st*p*.26*(J&&J.rebah||1)+.022*Math.sin(t/1300+sd)-b.rotation.z)*q}
function prApung(C,dt,t,pakai){if(C.jt>0){const u=Math.min(1,(2.6-C.jt)/1.1),r=C.jt>1.5?u*Math.PI:Math.PI+Math.min(1,(1.5-C.jt)/1.2)*Math.PI;C.g.position.y=PNTI.SL+ptOmbak(C.g.position.x,C.g.position.z,ptJam());C.body.rotation.z=C.ja*r;if(C.jt-dt<=0)C.body.rotation.z=0}
 else prTenang(C.body,C.g,C.h,C.l,pakai?C.v:0,(pakai?C.st:0)*(C.tw?-.8:1),pakai?C.gas:0,dt,t,C.w*7,C);
 if(C.lompat)prLompat(C,dt,pakai);
 const T=C.tw;if(T){T.g.position.x=T.x;T.g.position.z=T.z;T.g.rotation.y=T.h;prTenang(T.body,T.g,T.h,T.l,pakai?C.v:0,pakai?C.st:0,pakai?C.gas:0,dt,t,3);const a=_prA.set(T.x-Math.sin(T.h)*4,T.g.position.y+.85,T.z-Math.cos(T.h)*4),b=_prB.set(C.g.position.x+Math.sin(C.h)*3.4,C.g.position.y+.86,C.g.position.z+Math.cos(C.h)*3.4),L=C.talig;L.position.copy(a).add(b).multiplyScalar(.5);L.scale.z=a.distanceTo(b);L.lookAt(b)}}
// jet ski yang ngebut sesekali terbang dari punggung ombak, lalu mendarat dengan cipratan besar
function prLompat(C,dt,pakai){C.hy=C.hy||0;const v=pakai?Math.hypot(C.vx,C.vz):0;if(C.hy>0||C.hv>0){C.hv-=9.5*dt;C.hy+=C.hv*dt;if(C.hy<=0){C.hy=0;C.hv=0;const p=C.g.position,s=Math.sin(C.h),c=Math.cos(C.h);[-1,1].forEach(q=>{for(let i=0;i<9;i++)ptk(p.x+c*q*.6,PNTI.SL+.2,p.z-s*q*.6,{sel:'lembut',c:0xffffff,c1:0xcdeff8,v:[c*q*(2+Math.random()*3)+s*v*.5,1.5+Math.random()*3,-s*q*(2+Math.random()*3)+c*v*.5],g:9,t:.8,s:.26,s1:.7,a:.8})})}}
 else{C.hn=(C.hn??2)-dt;if(v>25&&C.hn<0){C.hn=1.8+Math.random()*2.6;C.hv=3+Math.random()*1.3}}C.g.position.y+=C.hy;if(C.hy>0)C.body.rotation.x-=C.hv*dt*.55}
const _prA=new THREE.Vector3(),_prB=new THREE.Vector3();
PRH.forEach(C=>C.gerak=(C,dt,t,pakai)=>{const d=C.g.visible;if(C.tw)C.tw.g.visible=C.talig.visible=d;if(!pakai&&d&&ptAda)prApung(C,dt,t,false)});

/* ---------- jejak buih di belakang perahu ---------- */
const PRJN=44,PRJ=(()=>{const g=new THREE.BufferGeometry(),n=PRJN*3,I=[];g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*4),4));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(n*2),2));for(let i=0;i<PRJN-1;i++)for(const j of[0,1]){const a=i*3+j;I.push(a,a+1,a+3,a+1,a+4,a+3)}g.setIndex(I);
 const t=cv(256,256,(c,w,h)=>{c.clearRect(0,0,w,h);const r=ACAK(37);for(let i=0;i<1500;i++){const u=r(),e=Math.abs(u-.5)*2,k=e>.62?.85:e<.3?.6:.2;if(r()>k)continue;const x=u*w,y=r()*h,s=2+r()*7,a=.25+r()*.6;for(const d of[-h,0,h]){const q=c.createRadialGradient(x,y+d,0,x,y+d,s);q.addColorStop(0,`rgba(255,255,255,${a})`);q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(x-s,y+d-s,s*2,s*2)}}});t.wrapT=THREE.RepeatWrapping;
 const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide}));m.userData.nc=true;m.frustumCulled=false;m.visible=false;scene.add(m);return{m,L:[],s:0,t:0}})();
function prJejak(p,h,l,v,dt,t){const s=Math.sin(h),c=Math.cos(h),L=PRJ.L;const x=p.x-s*l*.9,z=p.z-c*l*.9,a=L[0];if(!a||Math.hypot(a.x-x,a.z-z)>1.5){if(a&&Math.hypot(a.x-x,a.z-z)>30)L.length=0;PRJ.s+=a?Math.hypot(a.x-x,a.z-z):0;L.unshift({x,z,c,s,w:MBL.lompat?.42:.9,t:0,v:Math.min(1,v/14),d:PRJ.s});if(L.length>PRJN)L.pop()}
 // jet ski: ekor air tinggi dari corong jet, dan tirai air ke luar tikungan
 if(MBL.lompat&&v>7){PRJ.e=(PRJ.e||0)+dt*(GFX.r?16:GFX.e?80:42);const k=Math.min(1,v/36),n=Math.min(8,PRJ.e|0),R=Math.random;PRJ.e-=n;const y=Math.max(PNTI.SL+.12,p.y+.55);
  for(let i=0;i<n;i++){const j=v*dt*i/n;ptk(x-s*j+c*(R()-.5)*.2,y,z-c*j-s*(R()-.5)*.2,{sel:i%3?'asap':'lembut',n:1,c:0xffffff,c1:0xe3f5fb,v:[-s*(2+R()*3)+s*v*.45+c*(R()-.5)*1.2,2.6+4.6*k+R()*1.4,-c*(2+R()*3)+c*v*.45-s*(R()-.5)*1.2],g:9.5,t:1.1,s:.3,s1:1.5,a:.62})}
  if(Math.abs(MBL.st)>.35&&!(MBL.hy>.5)){const q=Math.sign(MBL.st);for(let i=0;i<Math.max(1,n>>1);i++)ptk(p.x-s*(R()*1.4-.4)-c*q*-.6,PNTI.SL+.15,p.z-c*(R()*1.4-.4)+s*q*-.6,{sel:'asap',n:1,c:0xffffff,c1:0xdcf3f9,v:[c*q*(3+R()*5)*k+s*v*.4,1.4+3.4*k*R(),-s*q*(3+R()*5)*k+c*v*.4],g:8,t:.85,s:.28,s1:1.2,a:.6})}}
 // cipratan di kiri kanan haluan dan semburan mesin
 if(v>6&&(PRJ.t-=dt)<0){PRJ.t=GFX.e?.035:.1;const k=Math.min(1,v/28),lx=MBL.lompat?.6:1.15;[-1,1].forEach(q=>ptk(p.x+s*l*.35+c*q*lx,PNTI.SL+.25,p.z+c*l*.35-s*q*lx,{sel:'asap',n:1,c:0xffffff,c1:0xd4f1f8,v:[c*q*(1.5+3*k)+s*v*.35,1.2+2.6*k*Math.random(),-s*q*(1.5+3*k)+c*v*.35],g:7,t:.7,s:.22,s1:.55+.4*k,a:.6}));ptk(x,PNTI.SL+.2,z,{sel:'asap',n:1,c:0xffffff,c1:0xe0f6fb,v:[-s*2+(Math.random()-.5)*2,1.5+2.5*k,-c*2+(Math.random()-.5)*2],g:6,t:.8,s:.35,s1:1,a:.5})}}
function prJejakTick(dt){const{m,L}=PRJ;if(!L.length){m.visible=false;return}L.forEach(q=>q.t+=dt);while(L.length&&L[L.length-1].t>6)L.pop();m.visible=L.length>1;if(!m.visible)return;const P=m.geometry.attributes.position,C=m.geometry.attributes.color,U=m.geometry.attributes.uv,w=ptJam(),tr=.25+.75*dayF;
 L.forEach((q,i)=>{const b=(q.w||.9)+q.t*1.5*(.4+q.v),a=Math.max(0,1-q.t/6)*q.v*Math.min(1,.35+i*.4)*.85,y=PNTI.SL+ptOmbak(q.x,q.z,w)+.07;for(let j=0;j<3;j++){const k=i*3+j,e=(j-1)*b;P.setXYZ(k,q.x+q.c*e,y+(j===1?.03:0),q.z-q.s*e);C.setXYZW(k,tr,tr,tr,a);U.setXY(k,j/2,q.d/7)}});
 P.needsUpdate=C.needsUpdate=U.needsUpdate=true;m.geometry.setDrawRange(0,(L.length-1)*12)}

/* ---------- penjaga dermaga ---------- */
Object.assign(NPCAT,{dadan:[PNTI.x1-30,PNTI.jz-3]});
const prNaik=id=>{const C=PRH.find(c=>c.id===id);if(DRIVE||FLY||B||ACT)return;gelapkan(()=>{if(DRIVE||FLY||B||ACT)return;C.taruh(...C.rumah);pl.position.set(C.rumah[0],PNTI.SL,C.rumah[1]);yaw=C.rumah[2]+Math.PI;enterCar(C)})};
kNpc('dadan','Mang Dadan','Penjaga wahana air',{shirt:0x0ea5e9,pants:0xf8fafc,hair:0x1c1410,hat:0xf59e0b},{},()=>say('Mang Dadan · Wahana Air','Selamat datang di dermaga! Mau naik apa? <b>Gratis</b>, semuanya bisa kamu kendarai sendiri.<br>🚤 <b>Speedboat</b> paling kencang · 🛥️ <b>Perahu Motor</b> paling santai · 🍌 <b>Banana Boat</b> ditarik speedboat, awas terguling! · 🌊 <b>Jet Ski</b> paling lincah, bisa melompat di atas ombak!<br><small>Di laut sungguhan, selalu pakai jaket pelampung dan ditemani orang dewasa.</small>',[...PRH.map(C=>({t:C.ic+' '+C.n,f:()=>prNaik(C.id)})),{t:'Nanti dulu',p:1}]));
// kNpc menaruh warga di darat terdekat; pindahkan ke lantai dermaga
{const g=KN.dadan.g,[x0,z0]=[g.position.x,g.position.z],x=PNTI.derma[1]+5.4,z=PNTI.jz-5,c=circ.find(q=>Math.abs(q[0]-x0)<.01&&Math.abs(q[1]-z0)<.01);g.position.set(x,PNTI.derma[5],z);g.rotation.y=Math.PI/2;if(c){c[0]=x;c[1]=z}}
ZONES.unshift(['Dermaga Wahana Air','Speedboat, perahu motor, banana boat, jet ski',...P2(PNTI.derma[1]+4,PNTI.jz+3),24/S]);
for(const x of[-790,-1000,-1180])for(const z of[-215,-15,185])ZONES.push(['Laut Pilar Mas','Pelampung oranye menandai ujungnya',...P2(x,z),175/S]);

/* ---------- memuat ulang halaman di tengah laut: pemain tetap di samping perahunya ---------- */
{const f=tmTempat;tmTempat=function(x,z){if(!diLaut(x,z))return f(x,z);for(let r=2.4;r<=14;r+=1.2)for(let k=0;k<14;k++){const a=k*.449+r,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;if(!hit(u,v))return[u,v]}return null}}

/* ---------- detak ---------- */
{const f=konserTick;konserTick=function(dt,t){f(dt,t);prJejakTick(dt);if(DRIVE&&MBL.air)dudukPerahu(DIRI,MBL);
 if(started&&playing&&!RS.v257){RS.v256=RS.v257=1;rsave();if(RS.intro&&RS.lv>1)POPS.push(()=>say('🌊 BARU! Jet Ski','<b>Jet Ski</b> sudah siap di dermaga <b>Pantai Pilar Mas</b>, di samping speedboat, perahu motor, dan banana boat. Tekan GAS di laut lepas supaya bisa melompat!<br>Pantainya juga lebih indah: ombak berbuih, api unggun di malam hari, dan kalau beruntung, <b>lumba-lumba</b> 🐬 menemanimu.',[{t:'Asyik! 🌊',p:1}]))}}}
