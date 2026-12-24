/* =====================================================================
   PENGGABUNG BANGUNAN v2.5.1 — supaya ringan di HP.
   Ribuan bentuk kecil penyusun bangunan digabung per bahan, jadi kartu
   grafis menerima puluhan perintah gambar saja, bukan ribuan. Warna polos
   (dari mat()) dititipkan ke titik sehingga cukup satu bahan bersama.
   Yang bergerak, transparan bergambar khusus, atau bertanda nc/dyn tidak disentuh.
   ===================================================================== */
const POLOSM=[THREE.FrontSide,THREE.BackSide,THREE.DoubleSide].map(side=>new THREE.MeshLambertMaterial({vertexColors:true,side})),PETAKG=40;
const DIAMKAN=new Set();// benda yang tampil/hilang atau bergerak sendiri
function gabungBenda(root,ke,cb){if(!root)return 0;ke=ke||root;ke.updateWorldMatrix(true,false);root.updateWorldMatrix(true,true);const inv=new THREE.Matrix4().copy(ke.matrixWorld).invert(),G=new Map(),mx=new THREE.Matrix4(),v=new THREE.Vector3(),buang=[],cad=[];
 const telusur=o=>{if(o!==root&&o.userData.cadangan){cad.push(o);return}if(o.userData.nc||o.userData.dyn||DIAMKAN.has(o)||!o.visible&&o!==root)return;if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!Array.isArray(o.material)&&!o.children.length&&o.geometry.type!=='OctahedronGeometry'&&o.geometry.attributes.position&&!o.geometry.morphAttributes.position){
   const m=o.material,polos=m.isMeshLambertMaterial&&m!==bulbMat&&!m.map&&!m.transparent&&!m.polygonOffset&&!m.emissiveMap&&m.emissive.getHex()===0;v.setFromMatrixPosition(o.matrixWorld);
   const k=(polos?'p'+m.side:m.uuid)+(o.castShadow?1:0)+(o.receiveShadow?1:0)+o.renderOrder+'|'+Math.floor(v.x/PETAKG)+','+Math.floor(v.z/PETAKG);if(!G.has(k))G.set(k,{m:polos?POLOSM[m.side]:m,polos,o,L:[]});G.get(k).L.push(o)}
  for(const c of o.children)telusur(c)};telusur(root);let n=0;
 G.forEach(({m,polos,o:o0,L})=>{if(L.length<2)return;let N=0,I=0;const uv=!polos&&L.some(o=>o.geometry.attributes.uv),cl=polos||m.vertexColors;L.forEach(o=>{const g=o.geometry;N+=g.attributes.position.count;I+=g.index?g.index.count:g.attributes.position.count});
  const P=new Float32Array(N*3),Q=new Float32Array(N*3),U=uv?new Float32Array(N*2):null,C=cl?new Float32Array(N*3):null,X=N>65535?new Uint32Array(I):new Uint16Array(I),nm=new THREE.Matrix3();let a=0,b=0;
  L.forEach(o=>{const g=o.geometry,p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv,c=g.attributes.color,vc=o.material.vertexColors&&c,w=o.material.color,K=c&&c.normalized?1/(c.array instanceof Uint8Array?255:c.array instanceof Uint16Array?65535:1):1;mx.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(mx);const balik=mx.determinant()<0;
   for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mx);P[(a+i)*3]=v.x;P[(a+i)*3+1]=v.y;P[(a+i)*3+2]=v.z;if(q){v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize();Q[(a+i)*3]=v.x;Q[(a+i)*3+1]=v.y;Q[(a+i)*3+2]=v.z}else Q[(a+i)*3+1]=1;
    if(U&&u){U[(a+i)*2]=u.getX(i);U[(a+i)*2+1]=u.getY(i)}if(C){const k=(a+i)*3;const r=polos?w.r:1,e=polos?w.g:1,f=polos?w.b:1;C[k]=r*(vc?c.getX(i)*K:1);C[k+1]=e*(vc?c.getY(i)*K:1);C[k+2]=f*(vc?c.getZ(i)*K:1)}}
   const n_=g.index?g.index.count:p.count,ix=i=>a+(g.index?g.index.getX(i):i);for(let i=0;i<n_;i+=3){X[b++]=ix(i);X[b++]=ix(balik?i+2:i+1);X[b++]=ix(balik?i+1:i+2)}a+=p.count});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));if(U)g.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setIndex(new THREE.BufferAttribute(X,1));g.computeBoundingSphere();const cc=g.boundingSphere.center.clone();g.translate(-cc.x,-cc.y,-cc.z);
  const e=new THREE.Mesh(g,m);e.position.copy(cc);e.castShadow=o0.castShadow;e.receiveShadow=o0.receiveShadow;e.renderOrder=o0.renderOrder;e.userData.nc=true;e.userData.gabungan=true;ke.add(e);cb&&cb(e);buang.push(...L);n++});
 buang.forEach(o=>{o.parent.remove(o);o.matrix.copy(o.matrixWorld);o.matrixAutoUpdate=false;/* tetap di tempatnya untuk tabrakan kamera */o.geometry.dispose();ASLI.push(o)});// bangunan cadangan disembunyikan begitu model aslinya termuat, jadi digabung di dalam kelompoknya sendiri
 let ct=0;cad.forEach(o=>{if(o.visible)ct+=gabungBenda(o)});return buang.length-n+ct}
[...FLAGS,...FLAMES,...CRYS,...SMOKE,...(JETR||[]),GRIND,FURN].forEach(o=>o&&DIAMKAN.add(o));
if(RUMAH&&RUMAH.roof)DIAMKAN.add(RUMAH.roof);if(KEDAI&&KEDAI.roof)DIAMKAN.add(KEDAI.roof);
{const t0=performance.now();let n=0;LM.forEach(m=>n+=gabungBenda(m.g));window.__gabung=[n,performance.now()-t0]}
gabungDiam=w=>{gabungBenda(w)};

/* ---------- benda kecil yang jauh tidak digambar ----------
   Memakai layer, bukan visible, supaya tidak bentrok dengan aturan tampil/hilang milik fitur lain. */
const JAUH=[],JGRP=[];let jauhI=0,jauhSiap=false;
let lapis=(o,on)=>o.traverse(m=>on?m.layers.enable(0):m.layers.disable(0));
function jauhKumpul(){const b=new THREE.Box3(),s=new THREE.Sphere();const masuk=o=>{if(o.isLight||o.isPoints||o.isInstancedMesh||o.userData.nc||o===pl||o===KOTA||o===LAMA)return;b.setFromObject(o);if(b.isEmpty())return;b.getBoundingSphere(s);if(s.radius>7||s.center.y>40){if(!o.isMesh)o.children.forEach(masuk);return}JAUH.push({o,x:s.center.x,z:s.center.z,r:s.radius,on:true})};
 const orang=new Set([...npcs.map(n=>n.g),...WG.filter(w=>!w.p).map(w=>w.g),...MONS.map(m=>m.g)]);orang.forEach(o=>o&&o!==pl&&o.position&&JGRP.push({o,on:true,r:2.2}));
 [...scene.children,...LAMA.children,...KOTA.children].forEach(o=>{if(!orang.has(o)&&!LM.some(m=>m.g===o))masuk(o)});LM.forEach(m=>m.g.children.forEach(o=>o.userData.gabungan||masuk(o)));jauhSiap=true}
function jauhTick(p){if(!jauhSiap){if(lamaT<=0)jauhKumpul();return}const k=window.__diKapal&&p.y>45?/* dari kapal terbang benda kecil tidak kelihatan */GFX.r?[3,0]:GFX.g?[26,0]:[17,0]:GFX.r?HEMAT?[12,13]:[16,16]:GFX.g?[45,45]:[28,28],cek=(e,x,z)=>{const d=Math.hypot(x-p.x,z-p.z),D=k[1]+e.r*k[0],on=d<(e.on?D+4:D);if(on!==e.on){e.on=on;lapis(e.o,on)}};
 for(let i=0;i<60&&JAUH.length;i++){const e=JAUH[jauhI++%JAUH.length];cek(e,e.x,e.z)}JGRP.forEach(e=>cek(e,e.o.position.x,e.o.position.z))}
// sarang, papan zona, dan bangunan lepas lain yang tersusun dari banyak bentuk
function gabungLepas(){const orang=new Set([pl,KOTA,FX,...npcs.map(q=>q.g),...WG.map(w=>w.g),...MONS.map(m=>m.g),...LM.map(m=>m.g)]);scene.children.slice().forEach(o=>{if(!o.isGroup||orang.has(o)||o.userData.nc||!o.visible&&!LAIRS.some(l=>l.g===o))return;let j=0;o.traverse(m=>{if(m.isMesh)j++});if(j>=20)gabungBenda(o)});}
