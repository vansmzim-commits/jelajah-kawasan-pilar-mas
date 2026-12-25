/* =====================================================================
   BERUBAH WUJUD v2 — robot pesawat berubah lewat engsel dan penggabungan, tanpa ada bagian yang membesar atau mengecil.
     engsel  ORION, VANGUARD, RAJAWALI: rangka robot terlipat tengkurap di dalam badan pesawat. Kaki turun lewat sendi pinggul,
             badan tegak, hidung pesawat terlipat ke punggung, sayap dan rumah mesin menempel pada tulang robot yang sesuai.
             Kulitnya terdiri dari panel yang bergeser membuka dan menutup berurutan (wuMat).
     rapat   SATRIA: pesawat inti (10 m) melipat jadi balok inti; badan bawah dan badan atas robot terbang mendekat lalu mengunci.
             Badan itu menunggu di penyangga geladak (WUD), jadi robotnya selalu punya asal yang terlihat.
     modul   SATRIA jadi Benteng Samudra: robotnya tetap sebesar semula, modul raksasa datang satu per satu dan menempel.
   o.tf = {t, T lama, u0 arah, G benda sementara, I daftar benda, K tulang berkunci waktu, ke wujud tujuan, lalu wujud berikutnya}
   Semua dihitung sebagai fungsi u 0..1, jadi arah balik cukup diputar mundur.
   ===================================================================== */
const WUT={engsel:3.4,kaki:2,rapat:4.8,modul:4.8},_u1=new THREE.Matrix4(),_u2=new THREE.Matrix4(),_uv=new THREE.Vector3(),_uq=new THREE.Quaternion(),_us=new THREE.Vector3(),_ue=new THREE.Euler();
const wuE=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z)),wuH=(a,b,u)=>{const v=jepit((u-a)/(b-a||1e-6),0,1);return v*v*v*(v*(6*v-15)+10)};
const wuUrai=m=>{const p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();m.decompose(p,q,s);return{p,q,s}};
/* ---------- potongan bentuk dan kulit berpanel ---------- */
const WUG=new Map();
// memotong bentuk pada bidang z = zs (hidung dan badan belakang), lalu menutup bekas potongannya dengan sekat logam gelap
function wuPotong(g,zs,sisi){const A=['position','normal','color','aG'].map(k=>g.attributes[k]),n=[3,3,3,1],I=g.index,out=[[],[],[],[]],id=[],M=new Map(),E=[],amb=i=>{let v=M.get(i);if(v===undefined){M.set(i,v=out[3].length);A.forEach((a,k)=>{for(let j=0;j<n[k];j++)out[k].push(a.array[i*n[k]+j])})}return v},Z=i=>(A[0].getZ(i)-zs)*sisi,baru=(i,j)=>{const t=Z(i)/(Z(i)-Z(j)),v=out[3].length;A.forEach((a,k)=>{for(let q=0;q<n[k];q++){const x=a.array[i*n[k]+q];out[k].push(x+(a.array[j*n[k]+q]-x)*t)}});return v};
 for(let f=0;f<I.count;f+=3){const T=[I.getX(f),I.getX(f+1),I.getX(f+2)],d=T.map(Z);if(d.every(v=>v>=0)){id.push(...T.map(amb));continue}if(d.every(v=>v<0))continue;const P=[],c=[];for(let k=0;k<3;k++){const i=T[k],j=T[(k+1)%3];if(d[k]>=0)P.push(amb(i));if(d[k]>=0!==d[(k+1)%3]>=0){const v=baru(i,j);P.push(v);c.push(v)}}for(let k=1;k<P.length-1;k++)id.push(P[0],P[k],P[k+1]);if(c.length===2)E.push(c)}
 if(E.length){const p=v=>out[0].slice(v*3,v*3+3),m=[0,0];E.forEach(([a])=>{const q=p(a);m[0]+=q[0]/E.length;m[1]+=q[1]/E.length});const t=q=>{out[0].push(...q);out[1].push(0,0,-sisi);out[2].push(.12,.14,.17);out[3].push(-.6);return out[3].length-1},o=t([...m,zs]);E.forEach(([a,b])=>{let x=p(a),y=p(b);const k=(x[0]-m[0])*(y[1]-m[1])-(x[1]-m[1])*(y[0]-m[0]);if(k*sisi>0)[x,y]=[y,x];id.push(o,t(x),t(y))})}
 return jadiG(...out,id)}
function wuPanel(g,bagi,nm=''){if(!bagi){g.boundingBox||g.computeBoundingBox();return g}const k=g.uuid+nm;if(WUG.has(k))return WUG.get(k);const G=wuPotong(g,...bagi);G.computeBoundingBox();WUG.set(k,G);return G}
const wuBuang=()=>{WUG.forEach(g=>g.dispose());WUG.clear()};
const WUMK=[];
// panel sebesar uL bergeser membuka dan menutup berurutan sepanjang sumbu terpanjang bagian itu, seperti penutup palka
function wuMat(){const M=WRM(),m=M.clone(),U={uB:{value:0},uL:{value:1},uS:{value:new THREE.Vector3(0,0,1)},uR:{value:new THREE.Vector2(0,1)}};m.side=THREE.DoubleSide;m.onBeforeCompile=(q,R_)=>{M.onBeforeCompile.call(m,q,R_);Object.assign(q.uniforms,U);
  q.vertexShader='varying vec3 wuV;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwuV=position;');
  q.fragmentShader='varying vec3 wuV;uniform float uB,uL;uniform vec3 uS;uniform vec2 uR;\n'+q.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
float wuK=9.;if(uB<.999){vec3 wc=floor(wuV/uL+.001);float wh=fract(sin(dot(wc,vec3(12.99,78.23,37.72)))*43758.5),wt=clamp((dot((wc+.5)*uL,uS)-uR.x)/uR.y,0.,1.)*.84+wh*.16;wuK=(uB*1.2-wt)/.2;if(wuK<=0.||dot(fract(wuV/uL+.001),uS)>wuK)discard;}`).replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);if(!gl_FrontFacing){normal=-normal;diffuseColor.rgb=vec3(.07,.08,.1);}')};
 m.customProgramCacheKey=()=>M.customProgramCacheKey()+'-ubah2';m.userData.U=U;return m}
/* ---------- membuat benda sementara ---------- */
const wuGeo=m=>{const q=m.userData;return q.rinci&&!GFX.r?q.rinci():q.ringan?q.ringan():m.geometry};
function wuBenda(T,m,o={}){const g=wuPanel(wuGeo(m),o.bagi,o.nm),t=WUMK.pop()||wuMat(),b=g.boundingBox,z=b.getSize(new THREE.Vector3()),X=z.x>z.y&&z.x>z.z?'x':z.y>z.z?'y':'z',V=t.userData.U;V.uL.value=(o.sel||.8)*.8;V.uS.value.set(0,0,0)[X]=1;o.balik?V.uR.value.set(b.max[X],-z[X]||-1):V.uR.value.set(b.min[X],z[X]||1);const c=new THREE.Mesh(g,t);c.matrixAutoUpdate=false;c.frustumCulled=false;c.userData.nc=true;c.castShadow=false;T.G.add(c);const i=Object.assign({c,U:t.userData.U.uB,M:new THREE.Matrix4(),B:b},o);T.I.push(i);return i}
const wuKeAkar=(o,n,m=new THREE.Matrix4())=>m.copy(o.g.matrixWorld).invert().multiply(n.matrixWorld);
// tulang berkunci waktu: K = [[u,[x,y,z] putaran,[dx,dy,dz] geser]...]; kunci terakhir selalu sikap akhirnya
function wuTulang(T,n,K,u1){if(!n)return;const p=n.position.clone(),q=n.quaternion.clone();T.K.push({n,p1:p,q1:q,L:[...K.map(([u,r,d,ab])=>({u,q:r&&r.isQuaternion?r:r?wuE(...r):q.clone(),p:ab?new THREE.Vector3(...d):d?p.clone().add(_uv.set(...d)):p.clone()})),{u:u1,q,p}]})}
const wuBukaR={pg:[.3,.5],td:[.42,.62],kp:[.7,.86],bh:[.48,.68],lb:[.28,.42],sk:[.4,.56],sy:[.56,.82],sb:[.52,.78],ph:[.05,.28],lt:[.08,.32],tp:[.2,.42],sn:[.72,.9]};
const wuDaftar=r=>{const L=new Map();['pg','td','kp','sn','bl'].forEach(k=>r[k]&&L.set(r[k],[k,0]));['bh','lb','sk','sy','sb','ph','lt','tp','nc','sr'].forEach(k=>(r[k]||[]).forEach((n,i)=>L.set(n,[k,i])));return L};
// semua kulit robot yang terlihat, dengan nama tulangnya
function wuRobot(akar,r){const D=wuDaftar(r),L=[],f=(n,b)=>{if(!n.visible||n===r.sj)return;const q=D.get(n)||b;if(n.isMesh)L.push([n,...(q||['pg',0])]);n.children.forEach(c=>f(c,q))};akar.children.forEach(c=>f(c,null));return L}
const wuTengah=n=>{const m=n.children.find(q=>q.isMesh);if(!m)return new THREE.Vector3();const g=wuGeo(m);g.boundingBox||g.computeBoundingBox();return g.boundingBox.getCenter(new THREE.Vector3())};
/* ---------- susunan tiap unit: cangkang pesawat -> tulang robot, putaran akhirnya, waktu geser, waktu menutup ---------- */
const _wuX=wuE(-Math.PI/2,0,0),wuBasis=(x,y,z)=>new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(...x),new THREE.Vector3(...y),new THREE.Vector3(...z)));
const wuSayap=(a,b,c,t)=>s=>wuE(a,0,s*c).multiply(wuE(0,-s*b,0)).multiply(wuE(0,0,-s*t)).multiply(_wuX),wuSirip=s=>wuE(.3,0,s*.25).multiply(wuE(0,-s*1.25,0)).multiply(_wuX),wuLurus=()=>_wuX.clone();
const WUS={
 orion:{hz:2.4,hy:1.3,hip:.7,nc:['bh',s=>wuBasis([0,s,0],[0,0,-1],[-s,0,0]),[.34,.64],[.46,.7]],kb:['lt',wuLurus,[.05,.3],[.16,.42]],sb:['lt',s=>wuE(0,-s*.5,0).multiply(_wuX),[.08,.34],[.2,.46]],sy:['sy',wuSayap(.36,.95,.36,.55),[.4,.74],[.62,.86]],sr:['sb',wuSirip,[.38,.7],[.58,.82]]},
 vanguard:{hz:1.6,hy:1.2,hip:1.1,nc:['lt',wuLurus,[.04,.32],[.2,.48]],kb:['ph',wuLurus,[.04,.28],[.14,.38]],sb:['sk',s=>wuE(0,-s*1.2,0).multiply(_wuX),[.24,.5],[.08,.26]],sy:['sy',wuSayap(.3,.95,.62,.7),[.4,.74],[.62,.86]],sr:['sb',wuSirip,[.38,.7],[.58,.82]]},
 rajawali:{hz:2.0,hy:1.1,hip:.4,nc:['lt',wuLurus,[.04,.3],[.18,.46]],sb:['bh',s=>wuE(0,-s*.4,0).multiply(_wuX),[.36,.6],[.42,.66]],sy:['sy',wuSayap(.2,.5,.2,1.0),[.4,.74],[.62,.86]],sr:['sb',wuSirip,[.38,.7],[.58,.82]]}};
const wuMesh=n=>n.children.filter(q=>q.isMesh);
// cangkang pesawat menempel pada tulang robot: letak relatifnya bergeser dari letak semula ke letak akhir
function wuCangkang(o,T,n,b,q1,geser,tutup,x={}){wuMesh(n).forEach(m=>{const W=wuKeAkar(o,m),i=wuBenda(T,m,Object.assign({sel:1.6,b,geser,tutup},x)),c=(x.pusat||wuTengah(n)).clone(),s=wuUrai(W).s.x/x.sb,e=(x.ke||wuTengah(b)).clone().sub(c.multiplyScalar(s).applyQuaternion(q1));i.W=W;i.R1={p:e,q:q1,s:new THREE.Vector3(s,s,s)}})}
function wuEngsel(o,T,A,B){const S=WUS[o.K.id],r=B.r,a=A.r,sB=B.m.scale.x,yA=A.g.position.y,kaki=A.j==='gerwalk',sb={sb:sB},P=Math.PI/2;
 if(kaki){T.kA=[0,1].map(i=>['ph','lb'].map(k=>wuKeAkar(o,a[k][i])).map(m=>wuUrai(m).q))}
 // rangka: tengkurap di dalam pesawat (kepala ke hidung), lalu kaki turun, badan tegak, lengan membuka
 const y0=yA/sB-.15;wuTulang(T,r.pg,[[.0,[P,0,0],[0,y0,S.hip],1],[.32,[P,0,0],[0,y0+.3,S.hip],1]],.7);wuTulang(T,r.td,[[0,[0,0,0]],[.4,[0,0,0]]],.7);wuTulang(T,r.kp,[[.0,[.5,0,0],[0,-1.25,-.1]],[.68,[.5,0,0],[0,-1.25,-.1]]],.9);
 [0,1].forEach(i=>{const s=i?1:-1,dr=wuE(-P,0,0);const qA=k=>kaki?dr.clone().multiply(T.kA[i][k]):null;
  wuTulang(T,r.ph[i],[[kaki?0:.06,qA(0)||[0,0,0],[s*-.05,0,0]],[.34,[-P+.06,0,s*.06]]],.7);wuTulang(T,r.lt[i],[[.06,kaki?a.lt[i].quaternion.clone():[.0,0,0]],[.34,[.34,0,0]]],.68);wuTulang(T,r.tp[i],[[.1,kaki?a.tp[i].quaternion.clone():[1.25,0,0]]],.5);
  wuTulang(T,r.lb[i],[[.28,qA(1)||[.12,0,-s*.05],[-s*.45,-.3,.55]],[.46,[-.7,0,s*.25],[-s*.1,0,.2]]],.78);wuTulang(T,r.sk[i],[[.3,kaki?a.sk[i].quaternion.clone():[-.1,0,0]],[.5,[-1.5,0,0]]],.84);
  wuTulang(T,r.bh[i],[[.34,[0,0,-s*P],[0,0,-.25]],[.4,[0,0,-s*P],[0,.1,-.4]]],.72);wuTulang(T,r.sy[i],[[.36,[-.15,s*.5,s*.75]]],.82);wuTulang(T,r.sb[i],[[.4,[-.1,0,s*.35]]],.86)});
 if(kaki)wuTulang(T,r.sn,[[.3,a.sn.quaternion.clone()]],.8);
 wuRobot(B.m,r).forEach(([m,k])=>{const w=wuBukaR[k]||[.4,.7],lama=kaki&&['ph','lt','tp','lb','sk','sn'].includes(k);wuBenda(T,m,{sel:1.15,n:m,buka:lama?[-1,-.5]:w})});
 // badan pesawat: bagian belakang naik ke punggung, hidung melipat di belakang kokpit
 const td=a.td,zs=S.hz,ke=new THREE.Vector3(0,.35,-1.35),pusat=new THREE.Vector3(0,.3,-1.6);wuCangkang(o,T,td,r.td,_wuX.clone(),[.3,.68],[.74,.93],{...sb,bagi:[zs,-1],nm:'b',ke,pusat});wuCangkang(o,T,td,r.td,_wuX.clone(),[.3,.68],[.68,.88],{...sb,bagi:[zs,1],nm:'h',ke,pusat,lipat:{h:[0,S.hy,zs],r:[-3.0,0,0],w:[.4,.7]}});
 (a.rd||[]).forEach(n=>wuCangkang(o,T,n,r.td,_wuX.clone(),[.3,.68],[0,.13],{...sb}));
 ['nc','kb','sb','sy','sr'].forEach(k=>S[k]&&(a[k]||[]).forEach((n,i)=>{const s=i?1:-1,[b,q,g,t]=S[k];wuCangkang(o,T,n,r[b][i],q(s),g,t,k==='nc'?{...sb,balik:1}:sb)}));T.dasar=[r.tp,B.m,.56]}
/* ---------- pesawat <-> wujud berkaki: badannya diam, rumah mesin turun jadi kaki, lengan keluar dari perut ---------- */
function wuKaki(o,T,A,B){const r=B.r,a=A.r,sB=B.m.scale.x*r.ph[0].scale.x;wuTulang(T,B.g,[[.0,[0,0,0],[0,A.g.position.y,0],1]],.8);
 [0,1].forEach(i=>{const s=i?1:-1;wuTulang(T,r.ph[i],[[.05,[1.52,0,0],[0,.45,.6]]],.72);wuTulang(T,r.lt[i],[[.12,[.02,0,0]]],.8);wuTulang(T,r.tp[i],[[.3,[1.2,0,0]]],.9);wuTulang(T,r.lb[i],[[.2,[1.5,0,0],[-s*.5,.35,-.4]]],.8);wuTulang(T,r.sk[i],[[.4,[0,0,0]]],.92)});
 const W={nc:[.3,.55],ph:[.06,.36],lt:[.1,.42],tp:[.34,.6],lb:[.2,.5],sk:[.3,.6],sn:[.6,.85]};wuRobot(B.m,r).forEach(([m,k])=>wuBenda(T,m,{sel:1.15,n:m,buka:W[k]||[-1,-.5]}));
 a.nc.forEach((n,i)=>wuCangkang(o,T,n,r.lt[i],_wuX.clone(),[.05,.5],[.22,.56],{sb:sB}));(a.rd||[]).forEach(n=>wuCangkang(o,T,n,r.td,new THREE.Quaternion(),[2,3],[0,.18],{sb:B.m.scale.x}))}
/* ---------- SATRIA ---------- */
// arah datang: dari penyangganya di geladak kalau dekat, kalau jauh dari arah kapal
const _wd1=new THREE.Vector3();
function wuAsal(o,jauh,v=new THREE.Vector3()){const ada=typeof KI==='object'&&KI.a>=0&&!o.asing;if(ada){const[x,z]=kiDunia(...WUD.dek);v.set(x-o.g.position.x,kiDek()-o.g.position.y,z-o.g.position.z)}else v.set(-Math.sin(o.g.rotation.y),.2,-Math.cos(o.g.rotation.y)).multiplyScalar(jauh);const d=v.length();o.dekatDok=ada&&d<jauh;if(d>jauh)v.multiplyScalar(jauh/d);return v.applyAxisAngle(_wd1.set(0,1,0),-o.g.rotation.y)}
// titik setempat kapal dilihat dari unit (untuk bagian yang keluar dari gudang)
function wuTitik(o,x,z){const[a,b]=kiDunia(x,z);return new THREE.Vector3(a-o.g.position.x,kiDek()-o.g.position.y,b-o.g.position.z).applyAxisAngle(_wd1.set(0,1,0),-o.g.rotation.y)}
function wuRapat(o,T,A,B){const r=B.r,a=A.r,sB=B.m.scale.x,v=wuAsal(o,240),dok=o.dekatDok,h=dok?beda(KI.h,o.g.rotation.y):0;
 [0,1].forEach(i=>{const s=i?1:-1;wuTulang(T,r.lb[i],[[.55,[.03,0,s*.08]]],.95);wuTulang(T,r.sk[i],[[.55,[-.08,0,0]]],.97);wuTulang(T,r.ph[i],[[.3,[0,0,s*.05]]],.9);wuTulang(T,r.lt[i],[[.3,[0,0,0]]],.9);wuTulang(T,r.tp[i],[[.3,[0,0,-s*.05]]],.9)});wuTulang(T,r.pg,[[.4,[0,0,0],[0,6.12,0],1]],.9);wuTulang(T,r.td,[[.5,[0,0,0]]],.95);
 const at=(u,w0,w1,naik)=>{const k=wuH(w0,w1,u),l=1-k;return _uv.set(v.x*l,v.y*l+Math.sin(k*Math.PI)*naik*.4,v.z*l)};
 if(dok){// keluar satu per satu lewat palka: badan atas dulu, lalu badan bawah
  T.T=6.4;const V=wuTitik(o,...WUD.dek),K=[wuTitik(o,-WUD.x,WUD.z),wuTitik(o,WUD.x,WUD.z)],jl=(u,k,g0,g1,n0,n1,m0,m1,dl,hump)=>{const g=wuH(g0,g1,u),n=1-wuH(n0,n1,u),e=wuH(m0,m1,u),l=1-e;return _uv.set((k.x+(V.x-k.x)*g)*l,V.y*l-dl*n+Math.sin(e*Math.PI)*hump,(k.z+(V.z-k.z)*g)*l)};
  T.offs={atas:u=>{const p=jl(u,K[1],0,.08,.06,.22,.2,.66,GDT-WUD.dasar+WUD.turun,15);p.y+=11*wuH(.12,.3,u)*(1-wuH(.64,.83,u));return p},bawah:u=>jl(u,K[0],.1,.19,.17,.34,.32,.6,GDT-WUD.dasar,8)}}
 else T.offs={bawah:u=>at(u,.03,.52,9),atas:u=>{const p=at(u,.08,.6,17);p.y+=11*(1-wuH(.62,.83,u));return p}};T.putar=u=>h*(1-wuH(.05,.45,u));
 const bawah=['pg','ph','lt','tp'];wuRobot(B.m,r).forEach(([m,k])=>wuBenda(T,m,{sel:1.2,n:m,buka:k==='sn'&&!dok?[.84,.98]:[-1,-.5],of:bawah.includes(k)?'bawah':'atas'}));
 // pesawat inti: hidung melipat ke bawah perut, sayap menyapu ke belakang, sirip rebah, lalu berdiri di atas pinggul
 B.m.updateMatrixWorld(true);const D=wuKeAkar(o,r.td),q=_wuX.clone(),tj=(n,x)=>wuMesh(n).forEach(m=>{const W=wuKeAkar(o,m),i=wuBenda(T,m,Object.assign({sel:1.2,tutup:[.8,.86]},x));i.W=W;const R=wuUrai(wuKeAkar(o,a.td));i.akhir=[D.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(0,.75,-.35),q,new THREE.Vector3(1,1,1).multiplyScalar(R.s.x/sB))),wuKeAkar(o,a.td).invert().multiply(W)];i.T0=R});
 tj(a.td,{bagi:[1.4,-1],nm:'b'});tj(a.td,{bagi:[1.4,1],nm:'h',lipat:{h:[0,-.7,1.4],r:[2.95,0,0],w:[.14,.4]}});a.rd.forEach(n=>tj(n,{tutup:[0,.08]}));a.nc.forEach(n=>tj(n,{}));
 a.sy.forEach((n,i)=>tj(n,{lipat:{h:[0,0,.6],r:[0,(i?1:-1)*1.32,0],w:[.1,.36]}}));a.sr.forEach((n,i)=>tj(n,{lipat:{h:[0,0,0],r:[0,0,(i?1:-1)*1.15],w:[.08,.32]}}));T.inti=[.12,.56]}
function wuModul(o,T,A,B){const r=A.r,b=B.r.rb,v=wuAsal(o,GFX.r?230:330),n=B.r.pr.length;v.y-=o.dekatDok?GDT+6:0;// robot: dari sikapnya sekarang ke sikap duduk di dalam benteng
 const pas=(x,y,u0,u1)=>{if(!x||!y)return;const p=x.position.clone(),q=x.quaternion.clone();T.K.push({n:x,p1:p,q1:q,L:[{u:u0,p,q},{u:u1,p:y.position.clone(),q:y.quaternion.clone()}]})};
 const Q=wuUrai(_u1.copy(wuKeAkar(o,A.m)).invert().multiply(wuKeAkar(o,b.pg)));T.K.push({n:r.pg,p1:r.pg.position.clone(),q1:r.pg.quaternion.clone(),L:[{u:0,p:r.pg.position.clone(),q:r.pg.quaternion.clone()},{u:.5,p:Q.p,q:Q.q}]});['td','kp'].forEach(k=>pas(r[k],b[k],.05,.5));['ph','lt','tp','lb','sk','bh'].forEach(k=>r[k].forEach((x,i)=>pas(x,b[k][i],.05,.5)));
 wuRobot(A.m,r).forEach(([m,k])=>{const t=k==='sn'||k==='bl'?[.02,.16]:k==='lt'||k==='tp'?[.8,.92]:null;wuBenda(T,m,{sel:1.2,n:m,buka:[-1,-.5],tutup:t})});
 B.r.pr.forEach((w,i)=>{const M0=wuUrai(wuKeAkar(o,w)),a=.04+i*.5/n,z=a+.42,sb=M0.p.clone().normalize().multiplyScalar(16);wuMesh(w).forEach(m=>wuBenda(T,m,{sel:1.6,buka:[-1,-.5],W:wuKeAkar(o,m),terbang:{v:v.clone().add(_uv.set(o.dekatDok?0:(i%3-1)*26,o.dekatDok?0:(i%2)*14,0)),a,z,sb,dok:o.dekatDok}}))});T.modul=1}
/* ---------- jalan ---------- */
function wuMulai(o,md){const A=wiWujud(o,o.md),B=wiWujud(o,md);[A,B].forEach(f=>{if(f.jo.jet_)f.jo.jet_.k=0});const ja=A.j,jb=B.j,pasang=ja+'-'+jb,ur={pesawat:0,gerwalk:1,robot:2,benteng:3},maju=ur[jb]>ur[ja],X=maju?A:B,Y=maju?B:A,st=o.K.id==='satria',jn=st?(Y.j==='benteng'?'modul':'rapat'):Y.j==='gerwalk'?'kaki':'engsel';
 const T={t:0,T:WUT[jn],jn,maju,G:new THREE.Group(),I:[],K:[],ke:md,e:0,miring:[A.g.rotation.x,A.g.rotation.z],yp:A.g.position.y};T.G.userData.nc=true;o.ps.ag=o.ps.mr=0;
 [A,B].forEach(f=>{f.g.visible=true;f.g.rotation.set(0,0,0);if(f.r.pg)f.r.pg.matrixAutoUpdate=true;f.r.tf=1});const ud=o.tanah||o.dek?0:1,F=maju?B:null;if(F){if(F.j==='robot'){F.g.position.y=F.y;wrPose(o,F,{ud},0,1)}else if(F.j==='gerwalk')wrPoseG(o,F,{ud},0,1)}else if(B.j==='robot'){wrPose(o,B,{ud},0,1);B.g.position.y=B.y}else if(B.j==='gerwalk')wrPoseG(o,B,{ud},0,1);else B.g.position.y=B.y;
 o.g.updateMatrixWorld(true);({engsel:wuEngsel,kaki:wuKaki,rapat:wuRapat,modul:wuModul})[jn](o,T,X,Y);T.X=X;T.Y=Y;A.g.visible=B.g.visible=false;o.g.add(T.G);o.tf=T;wiUbahPose(o)}
function wiUbahPose(o){const T=o.tf,w=Math.min(1,T.t/T.T),u=T.maju?w:1-w,{X,Y}=T;
 // tulang
 for(const k of T.K){const L=k.L;let i=0;while(i<L.length-1&&u>=L[i+1].u)i++;const a=L[i],b=L[Math.min(L.length-1,i+1)],e=b===a?0:wuH(a.u,b.u,u);k.n.position.lerpVectors(a.p,b.p,e);k.n.quaternion.copy(a.q).slerp(b.q,e)}
 const R=T.jn==='modul'?X:Y;o.g.updateMatrixWorld(true);if(T.dasar){// kaki tidak boleh menembus lantai: badan terangkat saat kaki turun
  const[tp,m,h]=T.dasar;let d=0;tp.forEach(n=>{_uv.setFromMatrixPosition(n.matrixWorld);m.worldToLocal(_uv);d=Math.max(d,h-_uv.y)});if(d>0){Y.r.pg.position.y+=d;Y.r.pg.updateMatrixWorld(true)}}
 _u2.copy(o.g.matrixWorld).invert();const pt=T.putar?T.putar(u):0;
 for(const i of T.I){const M=i.c.matrix;let b=1;if(i.buka)b*=jepit((u-i.buka[0])/(i.buka[1]-i.buka[0]),0,1);if(i.tutup)b*=1-jepit((u-i.tutup[0])/(i.tutup[1]-i.tutup[0]),0,1);i.c.visible=b>.002;if(!i.c.visible)continue;i.U.value=b;i.c.castShadow=!GFX.r&&b>.6;
  if(i.n){M.multiplyMatrices(_u2,i.n.matrixWorld);if(i.of){const p=T.offs[i.of](u),x=p.x,y=p.y,z=p.z;if(pt){_u1.makeRotationY(pt);M.premultiply(_u1)}_u1.makeTranslation(x,y,z);M.premultiply(_u1)}}
  else if(i.b){// cangkang pada tulang
   if(!i.R0){const s=T.K.map(k=>[k.n,k.n.position.clone(),k.n.quaternion.clone()]);T.K.forEach(k=>{k.n.position.copy(k.L[0].p);k.n.quaternion.copy(k.L[0].q)});o.g.updateMatrixWorld(true);for(const j of T.I)if(j.b)j.R0=wuUrai(new THREE.Matrix4().copy(j.b.matrixWorld).invert().multiply(o.g.matrixWorld).multiply(j.W));s.forEach(([n,p,q])=>{n.position.copy(p);n.quaternion.copy(q)});o.g.updateMatrixWorld(true)}
   const e=wuH(i.geser[0],i.geser[1],u);_u1.compose(_uv.lerpVectors(i.R0.p,i.R1.p,e),_uq.copy(i.R0.q).slerp(i.R1.q,e),_us.lerpVectors(i.R0.s,i.R1.s,e));M.multiplyMatrices(_u2,i.b.matrixWorld).multiply(_u1)}
  else if(i.akhir){const[E,L]=i.akhir,q=i.E||(i.E=wuUrai(E)),e=wuH(T.inti[0],T.inti[1],u),n=wuH(T.inti[0]-.1,T.inti[1]-.08,u);_uv.lerpVectors(i.T0.p,q.p,e);_uv.y=i.T0.p.y+(q.p.y+7*(1-wuH(.44,.58,u))-i.T0.p.y)*n;M.compose(_uv,_uq.copy(i.T0.q).slerp(q.q,e),i.T0.s).multiply(L)}
  else if(i.terbang){const f=i.terbang,k=jepit((u-f.a)/(f.z-f.a),0,1),l=1-wuH(f.dok?.34:0,.86,k),ly=f.dok?1-wuH(0,.5,k):l,d=1-wuH(.8,1,k);/* dari palka: tegak dulu baru menyamping */i.c.visible=k>0;_u1.makeTranslation(f.v.x*l+f.sb.x*d,f.v.y*ly+f.sb.y*d+Math.sin((1-l)*Math.PI)*14,f.v.z*l+f.sb.z*d);M.copy(_u1).multiply(i.W);i.laju=k>0&&k<.86}
  if(i.lipat){const l=i.lipat,e=wuH(l.w[0],l.w[1],u);if(e>0){_u1.makeRotationFromEuler(_ue.set(l.r[0]*e,l.r[1]*e,l.r[2]*e));const h=l.h;M.multiply(new THREE.Matrix4().makeTranslation(...h)).multiply(_u1).multiply(new THREE.Matrix4().makeTranslation(-h[0],-h[1],-h[2]))}}}
 // kemiringan terbang diluruskan perlahan
 const k=1-wuH(0,.2,w),G=T.G;G.position.set(0,T.yp,0);G.rotation.set(T.miring[0]*k,0,T.miring[1]*k,'YXZ');G.updateMatrix();G.matrix.multiply(_u1.makeTranslation(0,-T.yp,0));G.matrixAutoUpdate=false;G.matrixWorldNeedsUpdate=true}
function wuLepas(o){const T=o.tf;if(!T)return;T.K.forEach(k=>{k.n.position.copy(k.p1);k.n.quaternion.copy(k.q1)});T.I.forEach(i=>WUMK.push(i.c.material));o.g.remove(T.G);[T.X,T.Y].forEach(f=>f.r.tf=0);o.tf=null;if(HEMAT)wuBuang()}
function wiUbahUsai(o){const T=o.tf;if(!T)return;wuLepas(o);wiPasang(o,T.lalu??T.ke)}
function wiUbah(o,md,cepat){if(o.tf)wiUbahUsai(o);if(o.md===md)return;if(cepat){wiPasang(o,md);return}
 // pesawat inti dan benteng tidak pernah bertukar langsung: selalu lewat robotnya
 const J=i=>o.K.F[i].j,rb=o.K.F.findIndex(f=>f.j==='robot'),lewat=[J(o.md),J(md)].includes('benteng')&&rb!==md&&rb!==o.md;wuMulai(o,lewat?rb:md);if(lewat)o.tf.lalu=md}
// titik kunci: bunyi dan percikan saat sendi mengunci, asap kecil saat pelat membuka, semburan modul yang datang
const WUK={engsel:[[.06,.35,1.5],[.34,.5,1.1],[.7,.6,.8],[.92,.75,.6]],kaki:[[.06,.35,1.5],[.55,.5,1],[.85,.65,.7]],rapat:[[.1,.35,1.5],[.52,.6,.8],[.83,.85,.55]],modul:[[.12,.3,1.4],[.5,.6,.7],[.72,.6,.6],[.95,.9,.45]]};
function wiUbahTick(o,dt){const T=o.tf;if(!T)return;T.t+=dt;const p=o.g.position,w=T.t/T.T,ub=wiU_(o),u=T.maju?w:1-w,r=GFX.r;if(o.dekat!==false)WUK[T.jn].forEach(([m,v,n],i)=>{if((T.maju?u>m:u<m)&&!(T.e&1<<i)){T.e|=1<<i;bunyi('pukul',{v,r:n});if(i)bunyi('semprot',{v:v*.35,r:1.5});for(let k=0;k<(r?5:16);k++){const a=Math.random()*6.283;ptk(p.x+Math.cos(a)*3*ub,p.y+(6+Math.random()*14)*ub,p.z+Math.sin(a)*3*ub,{c:0xffffff,c1:0xffb45a,v:[Math.cos(a)*(8+Math.random()*10),Math.random()*8,Math.sin(a)*(8+Math.random()*10)],g:-14,t:.45,s:.7,s1:.1})}}});
 if(T.jn==='rapat'||T.jn==='modul')for(const i of T.I){const j=i.laju||i.of&&(i.of==='bawah'?u<.5:u<.6)&&i.B.max.y-i.B.min.y>1.6;if(!j||!i.c.visible||Math.random()>dt*(r?7:22))continue;_uv.setFromMatrixPosition(i.c.matrix).applyMatrix4(o.g.matrixWorld);ptk(_uv.x+serak(2),_uv.y-1+serak(2),_uv.z+serak(2),{c:0xffffff,c1:o.K.ph,v:[serak(4),-10,serak(4)],t:.5,s:3.4,s1:.4,a:.85})}
 if(w>=1){const l=T.lalu,k=T.ke;wuLepas(o);wiPasang(o,k);if(l!==undefined)wiUbah(o,l)}else wiUbahPose(o)}
// potongan hidung dan badan belakang disiapkan lebih dulu supaya tidak tersendat saat tombol UBAH ditekan
function wuHangat(o){if(o.tf||HEMAT)return;const z=o.K.id==='satria'?1.4:(WUS[o.K.id]||{}).hz;for(const f of o.F){if(!f||f.j!=='pesawat'&&f.j!=='gerwalk'||!f.r.td)continue;for(const m of f.r.td.children){if(!m.isMesh)continue;const g=wuGeo(m);if(!WUG.has(g.uuid+'b')){wuPanel(g,[z,-1],'b');return}if(!WUG.has(g.uuid+'h')){wuPanel(g,[z,1],'h');return}}}}
/* ---------- badan SATRIA di gudang: badan bawah dan badan atas di dua penyangga, keluar lewat palka GDB ---------- */
// dek = tengah palka di geladak; x, z = letak penyangga; dasar = tinggi alas; turun = badan atas diturunkan supaya muat di gudang
const WUD={dek:[0,-89],x:7,z:-91.5,dasar:.9,turun:10.4,g:null,b:null};
function wuDok(){const o=WI.U.find(q=>q.K.id==='satria'),D=WUD;if(!o||!o.F[0]||!o.F[1]||!GDG.tampak){if(D.g)D.g.visible=false;return}
 if(!D.g){const g=D.g=new THREE.Group();g.userData.nc=true;scene.add(g);kerWr(g,'wr-dok2',WRM(),R=>{const F=0x59626f,G=0x3a424d,K=0xf0b429;[[-D.x,8.6,9],[D.x,11.6,12.2]].forEach(([x,w,t],n)=>{R.ta(pelat(w,.5,7,.15),G,[x,.25,0]);R.ta(pelat(w-1.4,.12,5.6,.03),0x6d7784,[x,.53,0]);for(let i=0;i<7;i++)[-1,1].forEach(s=>R.ta(pelat(.62,.06,.5,.01),i%2?K:0x15181d,[x-3.7+i*1.24,.53,s*3.2]));
   [-1,1].forEach(s=>{const X=x+s*(w/2-.6);R.ta(pelat(.8,t,1.2,.12),F,[X,t/2,-3]);R.ta(pelat(.3,t-1,.2,.04),K,[X,t/2,-2.36]);for(let i=0;i<4;i++)R.ta(pelat(.96,.3,1.36,.05),G,[X,1.8+i*(t-2)/4,-3],[0,0,0],1,LGM);R.ta(sphG(.22,10,8),0xffb040,[X,t+.3,-3],[0,0,0],1,{g:1})});R.ta(pelat(w-.8,.7,1,.12),F,[x,t-.6,-3.2]);
   // penahan: pinggang untuk badan bawah, kaki penopang dan ketiak untuk badan atas
   if(n){R.ta(pelat(3.2,1.1,2.6,.2),K,[x,1.0,0]);[-1,1].forEach(s=>R.ta(pelat(1.4,.45,3,.1),K,[x+s*3.9,8.4,-1.7]))}else R.ta(pelat(5.4,.5,.7,.1),K,[x,8.2,-2.4])})});
  const m=wrSatriaR(WRP.satria,1);D.b=m;m.g.scale.setScalar(2);m.g.position.set(-D.x,D.dasar,0);m.r.sj.visible=false;m.r.td.position.x+=D.x;m.r.td.position.y-=D.turun/2;[0,1].forEach(i=>{const s=i?1:-1;m.r.ph[i].rotation.set(0,0,s*.05);m.r.tp[i].rotation.set(0,0,-s*.05);m.r.lb[i].rotation.set(.03,0,s*.08);m.r.sk[i].rotation.set(-.08,0,0)});g.add(m.g);g.traverse(q=>{q.userData.nc=true;if(q.isMesh)q.castShadow=false})}
 const p=pl.position,[x,z]=kiDunia(0,D.z),d=Math.hypot(p.x-x,p.z-z);D.g.visible=true;D.g.position.set(x,gdLantai(),z);D.g.rotation.y=KI.h;D.b.g.visible=o.md===0&&!o.tf;if((D.t=(D.t||0)+1)%6===0){const dk=!GFX.r&&d<60&&!!GDG.di;let n=0;D.g.traverse(q=>{const w=q.userData;if(n||!w.rinci||!!w.dk===dk)return;q.geometry=dk?w.rinci():w.ringan();w.dk=dk;n++})}}
