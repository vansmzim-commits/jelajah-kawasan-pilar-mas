/* =====================================================================
   TEMPA v2.10 — alat pembuat senjata & armor.
   Tiap perlengkapan dirakit jadi SATU mesh: lembaran logam melengkung,
   pelisir, paku, ukiran, dan permata digabung, dan semuanya memakai satu
   bahan bersama (BAJA). Jenis bahannya (logam/kulit/kain, kilap, pendar)
   dititipkan ke titik lewat atribut aMR dan aG.
   ===================================================================== */
const TEMPA=(()=>{
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),PI=Math.PI;
const hx=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255],mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const sm=(a,b,x)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
// kurva mulus lewat titik [x,y]; di luar batas nilainya tetap
const spl=(T,x)=>{const n=T.length;if(x<=T[0][0])return T[0][1];if(x>=T[n-1][0])return T[n-1][1];let i=1;while(T[i][0]<x)i++;const s=k=>k<=0||k>=n-1?0:(T[k+1][1]-T[k-1][1])/(T[k+1][0]-T[k-1][0]),a=T[i-1],b=T[i],h=b[0]-a[0],t=(x-a[0])/h,q=t*t,c=q*t;return(2*c-3*q+1)*a[1]+(c-2*q+t)*h*s(i-1)+(3*q-2*c)*b[1]+(c-q)*h*s(i)};
// c warna, m logam, r kasar, g pendar
const bh=(c,m,r,g=0)=>({c:hx(c),m,r,g}),B={besi:bh(0xc9d0da,1,.3),baja:bh(0x8d97a6,1,.36),hitam:bh(0x343842,.95,.38),emas:bh(0xf5b83d,1,.24),emasT:bh(0xb97a1c,1,.36),perunggu:bh(0xb8743a,1,.36),perak:bh(0xeef3fa,1,.18),kulit:bh(0x74431f,0,.62),kulitT:bh(0x3c2212,0,.7),kulitM:bh(0xa9713c,0,.6),kayu:bh(0xa8733d,0,.62),kayuT:bh(0x5e3a1c,0,.7),putih:bh(0xf6f7fb,.1,.3),kainM:bh(0xa31621,0,.85),nyala:bh(0xfff1b8,0,.5,1)};
const lain=(b,o)=>Object.assign({},b,o,o.c!==undefined?{c:hx(o.c)}:{});

/* tingkat rincian: penuh untuk karakter pemain sendiri dan cermin; separuh untuk pemain lain, patung toko, NPC, dan mode Ringan */
const TINGKAT={rinci:false},ks=(n,m)=>TINGKAT.rinci?n:Math.max(m,Math.ceil(n*.5));
class Tempa{
 constructor(){this.p=[];this.n=[];this.c=[];this.g=[];this.q=[];this.i=[];this.M=new THREE.Matrix4();this.N=new THREE.Matrix3();this.b=false}
 _t(v,n,b,c,g){v=v.clone().applyMatrix4(this.M);n=n.clone().applyMatrix3(this.N).normalize();this.p.push(v.x,v.y,v.z);this.n.push(n.x,n.y,n.z);c=c||b.c;this.c.push(c[0],c[1],c[2]);this.g.push(g===undefined?b.g:g);this.q.push(b.m,b.r)}
 _s(a,b,c){this.b?this.i.push(a,c,b):this.i.push(a,b,c)}
 get k(){return this.p.length/3}
 // kelompok yang digeser/diputar/dikecilkan
 di(p,r,s,f){const M=this.M,N=this.N,b=this.b;this.M=M.clone().multiply(new THREE.Matrix4().compose(V(...(p||[0,0,0])),new THREE.Quaternion().setFromEuler(new THREE.Euler(...(r||[0,0,0]))),V(...(typeof s==='number'?[s,s,s]:s||[1,1,1]))));this.N=new THREE.Matrix3().getNormalMatrix(this.M);this.b=this.M.determinant()<0;f(this);this.M=M;this.N=N;this.b=b;return this}
 // dikerjakan dua kali: asli dan cermin kiri-kanan
 dua(f){f(this,1);return this.di(null,null,[-1,1,1],q=>f(q,-1))}
 // bentuk bawaan THREE; w(x,y,z) boleh memberi [warna, pendar]
 geo(G,b,p,r,s,w){return this.di(p,r,s,()=>{const a=G.attributes.position,n=G.attributes.normal,o=this.k,v=V(),m=V();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);m.fromBufferAttribute(n,i);const e=w&&w(v.x,v.y,v.z);this._t(v,m,b,e&&e[0],e?e[1]:undefined)}const I=G.index,c=I?I.count:a.count;for(let i=0;i<c;i+=3)this._s(o+(I?I.getX(i):i),o+(I?I.getX(i+1):i+1),o+(I?I.getX(i+2):i+2))})}
 kotak(b,p,s,r,l=.12){const m=Math.min(...s),e=m*l;return this.geo(balok(s[0],s[1],s[2],e),b,p,r)}
 bola(b,p,r,s,n=12){n=ks(n,6);return this.geo(gget('zt:bola'+n,()=>new THREE.SphereGeometry(1,n,Math.max(6,n*.65|0))),b,p,r,s)}
 kerucut(b,p,r,rad,h,n=8){n=ks(n,4);return this.geo(gget('zt:kc'+n,()=>{const g=new THREE.ConeGeometry(1,1,n,1,false);g.translate(0,.5,0);return g}),b,p,r,[rad,h,rad])}
 tabungL(b,p,r,r0,r1,h,n=12){n=ks(n,6);return this.geo(gget(`zt:tb${(r1/r0).toFixed(3)},${n}`,()=>new THREE.CylinderGeometry(r1/r0,1,1,n)),b,p,r,[r0,h,r0])}
 cincin(b,p,r,R_,t,n=24,s=6){n=ks(n,10);s=ks(s,3);return this.geo(gget(`zt:cc${(t/R_).toFixed(3)},${n},${s}`,()=>new THREE.TorusGeometry(1,t/R_,s,n)),b,p,r,R_)}
 permata(b,p,r,s){return this.geo(gget('zt:pm',()=>{const g=new THREE.SphereGeometry(1,8,5).toNonIndexed();g.computeVertexNormals();return g}),b,p,r,s)}
 kristal(b,p,r,rad,h,w){return this.geo(gget('zt:kr',()=>{const a=new THREE.CylinderGeometry(1,.7,.7,6,1).toNonIndexed(),c=new THREE.ConeGeometry(1,.3,6,1).toNonIndexed();a.translate(0,.35,0);c.translate(0,.85,0);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...a.attributes.position.array,...c.attributes.position.array],3));g.computeVertexNormals();return g}),b,p,r,[rad,h,rad],w)}
 // badan putar dari profil [r,y]
 bubut(b,T,p,r,s,n=20,w){return this.lembar((u,v)=>{const x=v*(T.length-1),i=Math.min(T.length-2,x|0),f=x-i,R_=T[i][0]+(T[i+1][0]-T[i][0])*f,y=T[i][1]+(T[i+1][1]-T[i][1])*f,a=u*PI*2;return[Math.sin(a)*R_,y,Math.cos(a)*R_]},n,T.length-1,b,{p,r,s,w,bv:1})}
 // lembaran f(u,v) → [x,y,z]; w(u,v) → [warna, pendar]
 lembar(f,nu,nv,b,o={}){if(!o.tetap)nu=ks(nu,2);if(!o.bv)nv=ks(nv,Math.min(nv,2));const jl=()=>{const e=1e-3,P=(u,v)=>V(...f(u,v)),o0=this.k,G=[],Nn=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=P(u,v),a=P(Math.min(1,u+e),v).sub(P(Math.max(0,u-e),v)),c=P(u,Math.min(1,v+e)).sub(P(u,Math.max(0,v-e)));if(a.lengthSq()<1e-14)a.copy(P(Math.min(1,u+e),Math.abs(v-.01)).sub(P(Math.max(0,u-e),Math.abs(v-.01))));if(c.lengthSq()<1e-14)c.set(0,1,0);G.push(p);Nn.push(a.cross(c).normalize())}
   // sisi luar = menjauhi poros
   const C=o.C?V(...o.C):null;let t=0;G.forEach((p,i)=>{const d=C?p.clone().sub(C):V(p.x,0,p.z);t+=d.dot(Nn[i])});const bl=o.balik?t>0:t<0;
   G.forEach((p,i)=>{const n=bl?Nn[i].negate():Nn[i],x=o.w&&o.w((i%(nu+1))/nu,(i/(nu+1)|0)/nv);this._t(p,n,b,x&&x[0],x?x[1]:undefined)});
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o0+j*(nu+1)+i,d=a+nu+1;if(bl){this._s(a,d,a+1);this._s(a+1,d,d+1)}else{this._s(a,a+1,d);this._s(a+1,d+1,d)}}};
  return o.p||o.r||o.s?this.di(o.p,o.r,o.s,jl):(jl(),this)}
 // pita/kawat sepanjang titik P dengan arah atas N; w setengah lebar, h setengah tebal (angka atau fungsi t)
 pita(P,N,w,h,b,o={}){const n=P.length,s=TINGKAT.rinci?o.sisi||6:3,o0=this.k,W=typeof w==='function'?w:()=>w,H=typeof h==='function'?h:()=>h;for(let i=0;i<n;i++){const t=(o.tutup?P[(i+1)%(n-1)]:P[Math.min(n-1,i+1)]).clone().sub(o.tutup?P[(i+n-2)%(n-1)]:P[Math.max(0,i-1)]).normalize(),m=N[i].clone().addScaledVector(t,-N[i].dot(t)).normalize(),k=t.clone().cross(m),x=i/(n-1),wa=W(x),ha=H(x);
   for(let j=0;j<s;j++){const a=j/s*PI*2,ca=Math.cos(a),sa=Math.sin(a);this._t(P[i].clone().addScaledVector(k,ca*wa).addScaledVector(m,sa*ha),k.clone().multiplyScalar(ca/Math.max(wa,1e-5)).addScaledVector(m,sa/Math.max(ha,1e-5)),b,o.w&&o.w(x),o.g&&o.g(x))}}
  for(let i=0;i<n-1;i++)for(let j=0;j<s;j++){const a=o0+i*s+j,c=o0+i*s+(j+1)%s;this._s(a,a+s,c);this._s(c,a+s,c+s)}
  if(!o.tutup)[0,n-1].forEach((q,e)=>{for(let j=1;j<s-1;j++){const a=o0+q*s;e?this._s(a,a+j+1,a+j):this._s(a,a+j,a+j+1)}});return this}
 // jalur di atas lembaran f: L = titik [u,v] atau fungsi t → [u,v]; naik = jarak dari permukaan
 jalur(f,L,w,h,b,o={}){const n=typeof L==='function'?ks(o.n||24,4):o.n||L.length-1,e=1e-3,P=[],N=[],C=o.C?V(...o.C):null;for(let i=0;i<=n;i++){let[u,v]=typeof L==='function'?L(i/n):L[i];const p=V(...f(u,v)),U=Math.min(1-e,Math.max(e,u)),Q=Math.min(1-e,Math.max(e,v)),a=V(...f(U+e,Q)).sub(V(...f(U-e,Q))),c=V(...f(U,Q+e)).sub(V(...f(U,Q-e))),m=a.cross(c).normalize(),d=C?p.clone().sub(C):V(p.x,0,p.z);if(d.dot(m)<0)m.negate();if(o.balik)m.negate();P.push(p.addScaledVector(m,o.naik||0));N.push(m)}return this.pita(P,N,w,h,b,o)}
 // pelisir di tepi lembaran: sisi 'a' v=0, 'b' v=1, 'c' u=0, 'd' u=1
 tepi(f,sisi,r,b,o={}){for(const s of sisi)this.jalur(f,t=>s==='a'?[t,0]:s==='b'?[t,1]:s==='c'?[0,t]:[1,t],r,(o.h||.8)*r,b,Object.assign({n:o['n'+s]||o.n||24},o,{tutup:o.tutup&&'ab'.includes(s)}));return this}
 // kawat lentur lewat titik [x,y,z,r]
 kawat(T,b,n=14,o={}){n=ks(n,Math.min(n,T.length+1));const c=new THREE.CatmullRomCurve3(T.map(t=>V(t[0],t[1],t[2]))),P=[],N=[],R_=[];for(let i=0;i<=n;i++){const u=i/n,q=u*(T.length-1),a=Math.min(T.length-2,q|0);P.push(c.getPoint(u));R_.push(T[a][3]+(T[a+1][3]-T[a][3])*(q-a))}let m=V(.13,.2,1).normalize();for(let i=0;i<=n;i++){const t=P[Math.min(n,i+1)].clone().sub(P[Math.max(0,i-1)]).normalize();m=m.clone().addScaledVector(t,-m.dot(t));if(m.lengthSq()<1e-6)m=V(1,.1,0).addScaledVector(t,-t.x);m.normalize();N.push(m)}const f=x=>R_[Math.round(x*n)]*(o.pipih||1);return this.pita(P,N,f,x=>R_[Math.round(x*n)],b,Object.assign({sisi:8},o))}
 // cetakan pipih dari garis luar [x,y], bersudut miring
 cetak(T,d,b,p,r,s,bv=.25){const S=new THREE.Shape();T.forEach(([x,y],i)=>i?S.lineTo(x,y):S.moveTo(x,y));const g=new THREE.ExtrudeGeometry(S,{depth:d*.5,bevelEnabled:true,bevelThickness:d*bv,bevelSize:d*bv,bevelSegments:1,curveSegments:4});g.translate(0,0,-d*.25);this.geo(g,b,p,r,s);g.dispose();return this}
 bintang(b,p,r,s,n=5,dl=.45,d=.3){const k=`zt:bt${n},${dl},${d}`;return this.geo(gget(k,()=>{const p=[],q=[];for(let i=0;i<n*2;i++){const a=PI/2+i*PI/n,R_=i%2?dl:1;q.push([Math.cos(a)*R_,Math.sin(a)*R_,0])}for(let i=0;i<n*2;i++){const a=q[i],c=q[(i+1)%(n*2)];p.push(0,0,d,...a,...c,0,0,-d,...c,...a)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();return g}),b,p,r,s)}
 // bilah pedang: Y dari y0 sepanjang L; o.l(t) & o.r(t) setengah lebar kiri/kanan, o.x(t) geser tengah, d tebal
 bilah(y0,L,o){const n=ks(o.n||22,10),d=o.d||.012,b=o.b.m>.6?lain(o.b,{m:.62,g:Math.max(o.b.g||0,.13)}):o.b,al=o.al===undefined?.2:o.al,tajam=o.tajam||lain(b,{r:Math.max(.1,b.r-.14)}),alur=o.alur||lain(b,{c:0x5b6472}),D=t=>d*(1-.75*sm(.7,1,t)),X=t=>o.x?o.x(t):0,l=t=>o.l(t),r=t=>(o.r||o.l)(t),Y=t=>y0+t*L;
  const K=[[t=>X(t)-l(t),()=>0],[t=>X(t)-l(t)*.6,D],[t=>X(t)-l(t)*al,D],[t=>X(t),t=>D(t)*.5],[t=>X(t)+r(t)*al,D],[t=>X(t)+r(t)*.6,D],[t=>X(t)+r(t),()=>0]],bb=[tajam,b,alur,alur,b,tajam];
  [1,-1].forEach(z=>{for(let k=0;k<6;k++){if(!al&&(k===2||k===3))continue;const A=K[k],C=K[k+1],o0=this.k,q=[];for(let i=0;i<=n;i++){const t=i/n;q.push(V(A[0](t),Y(t),A[1](t)*z),V(C[0](t),Y(t),C[1](t)*z))}
   for(let i=0;i<=n;i++){const j=Math.min(i,n-1)*2,nn=q[j+1].clone().sub(q[j]).cross(q[j+2].clone().sub(q[j]));if(nn.lengthSq()<1e-16)nn.set(0,0,1);nn.normalize();if(nn.z<0)nn.negate();nn.z=Math.max(nn.z,.05);if(z<0)nn.z*=-1,nn.x*=1;const e=o.w&&o.w(i/n,k);this._t(q[i*2],nn,bb[k],e&&e[0],e?e[1]:undefined);this._t(q[i*2+1],nn,bb[k],e&&e[0],e?e[1]:undefined)}
   for(let i=0;i<n;i++){const a=o0+i*2;if(z>0){this._s(a,a+1,a+2);this._s(a+1,a+3,a+2)}else{this._s(a,a+2,a+1);this._s(a+1,a+2,a+3)}}}});return this}
 // sehelai bulu sayap ke arah +y
 bulu(b,p,r,L,w,b2,lk=.18){const c2=(b2||b).c;return this.lembar((u,v)=>{const x=u*2-1,q=w*Math.pow(Math.sin(Math.min(1,v*.93+.07)*PI),.55)*(1-.15*v);return[x*q+lk*L*v*v*.6,v*L-Math.abs(x)*q*.5,.12*w*(1-x*x)+lk*L*.5*v*v]},4,7,b,{p,r,C:[0,L/2,-9],w:(u,v)=>[mix(b.c,c2,sm(.25,1,v+Math.abs(u-.5)*.5)).map(e=>e*(Math.abs(u-.5)<.01?.82:1)),b.g+((b2||b).g-b.g)*v]})}
 // daun berurat
 daun(b,p,r,L,w,b2){const c2=(b2||b).c;return this.lembar((u,v)=>{const x=u*2-1,q=w*Math.sin(Math.pow(v,.75)*PI)*(1-.1*v)+w*.02;return[x*q,v*L,.22*w*(Math.abs(x)-1)*-1*-1+.25*L*v*v]},4,8,b,{p,r,C:[0,L/2,-9],w:(u,v)=>[mix(b.c,c2,Math.abs(u-.5)<.01?1:sm(.3,1,v)*.6),b.g]})}
 jadi(cermin){const g=new THREE.BufferGeometry(),f=(a,n)=>new THREE.BufferAttribute(new Float32Array(a),n);let p=this.p,n=this.n,i=this.i;if(cermin){p=p.map((v,k)=>k%3?v:-v);n=n.map((v,k)=>k%3?v:-v);const q=[];for(let k=0;k<i.length;k+=3)q.push(i[k],i[k+2],i[k+1]);i=q}
  g.setAttribute('position',f(p,3));g.setAttribute('normal',f(n,3));g.setAttribute('color',f(this.c,3));g.setAttribute('aG',f(this.g,1));g.setAttribute('aMR',f(this.q,2));g.setIndex(p.length/3>65535?new THREE.BufferAttribute(new Uint32Array(i),1):new THREE.BufferAttribute(new Uint16Array(i),1));g.computeBoundingSphere();g.userData.keep=1;return g}
}
// balok dengan tepi miring
function balok(w,h,d,e){return gget(`zt:bk${w.toFixed(4)},${h.toFixed(4)},${d.toFixed(4)},${e.toFixed(4)}`,()=>{const S=new THREE.Shape(),a=w/2-e,b=h/2-e;S.moveTo(-a,-b);S.lineTo(a,-b);S.lineTo(a,b);S.lineTo(-a,b);S.closePath();const g=new THREE.ExtrudeGeometry(S,{depth:d-e*2,bevelEnabled:true,bevelThickness:e,bevelSize:e,bevelSegments:1});g.translate(0,0,-(d-e*2)/2);return g})}

/* ---------- bahan bersama & pantulan sekitar ---------- */
const LINGK=(()=>{const W=512,H=256,t=cv(W,H,g=>{const q=g.createLinearGradient(0,0,0,H);[[0,'#a9c4e6'],[.25,'#d8e8f8'],[.44,'#ffffff'],[.5,'#e8e2d2'],[.54,'#8f897c'],[.75,'#6d6a62'],[1,'#57544f']].forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,W,H);
  // siluet pohon & bangunan, supaya pantulan logam punya terang-gelap
  let s=11;const rn=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const x=rn()*W,h=10+rn()*42,w=8+rn()*24;g.fillStyle=`rgba(${40+rn()*50|0},${52+rn()*50|0},${50+rn()*36|0},.8)`;g.beginPath();g.ellipse(x,H*.53,w,h,0,0,7);g.fill()}
  [[70,40,34],[230,26,50],[360,52,30],[470,30,26]].forEach(([x,y,r])=>{const c=g.createRadialGradient(x,y,2,x,y,r);c.addColorStop(0,'rgba(255,255,255,1)');c.addColorStop(.5,'rgba(255,255,255,.9)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(x-r,y-r,r*2,r*2)})});
 t.mapping=THREE.EquirectangularReflectionMapping;let e=null;try{const P=new THREE.PMREMGenerator(R);e=P.fromEquirectangular(t).texture;P.dispose()}catch(x){console.warn('pantulan',x)}t.dispose();return e})();
const GORES=()=>ptex('zt-gores',256,256,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<240;i++){const v=Math.random()<.5?60:200,x=Math.random()*w,y=Math.random()*h,r=4+Math.random()*16;for(const a of[-w,0,w])for(const b of[-h,0,h]){const q=g.createRadialGradient(x+a,y+b,0,x+a,y+b,r);q.addColorStop(0,`rgba(${v},${v},${v},.16)`);q.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=q;g.fillRect(x+a-r,y+b-r,r*2,r*2)}}
 for(let i=0;i<150;i++){const v=Math.random()<.6?235:40,x=Math.random()*w,y=Math.random()*h,a=Math.random()*6.3,l=6+Math.random()*34;g.strokeStyle=`rgba(${v},${v},${v},${.12+Math.random()*.3})`;g.lineWidth=.5+Math.random()*.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}});
const uNyala={value:1};
const BAJA=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,envMap:LINGK,envMapIntensity:1,roughness:1,metalness:1});
BAJA.onBeforeCompile=s=>{s.uniforms.uGo={value:GORES()};s.uniforms.uNy=uNyala;
 s.vertexShader='attribute float aG;attribute vec2 aMR;varying float vGl;varying vec2 vMR;varying vec3 vPa,vNa;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=aG;vMR=aMR;vPa=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vNa=abs(normal);');
 s.fragmentShader='varying float vGl;varying vec2 vMR;varying vec3 vPa,vNa;uniform sampler2D uGo;uniform float uNy;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','vec2 gU=vNa.z>max(vNa.x,vNa.y)?vPa.xy:vNa.x>vNa.y?vPa.zy:vPa.xz;float gO=texture2D(uGo,gU*2.6).r-.5;float roughnessFactor=clamp(vMR.y+gO*.5,.05,1.);diffuseColor.rgb*=1.+gO*.45;')
  .replace('#include <metalnessmap_fragment>','float metalnessFactor=vMR.x;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat gB=min(vGl,1.);diffuseColor.rgb*=1.-.85*gB;metalnessFactor*=1.-gB;roughnessFactor=mix(roughnessFactor,1.,gB*.75);totalEmissiveRadiance+=vColor*vGl*uNy;')};
BAJA.customProgramCacheKey=()=>'tempa-baja';BAJA.userData.keep=1;
// lapisan luar: kedalamannya digeser 4 cm ke arah kamera, supaya baju, celana, dan rambut tidak menembus armor
const LUAR=BAJA.clone();LUAR.envMap=LINGK;LUAR.onBeforeCompile=s=>{BAJA.onBeforeCompile(s);s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec4 lz=projectionMatrix*vec4(mvPosition.xy,mvPosition.z+.04,1.);gl_Position.z=lz.z/lz.w*gl_Position.w;}')};LUAR.customProgramCacheKey=()=>'tempa-luar';LUAR.userData.keep=1;
const pantul=v=>{BAJA.envMapIntensity=LUAR.envMapIntensity=v};
// satu mesh jadi; bentuknya dihitung sekali per kunci lalu dipakai bersama semua pemain
function mesh(kunci,f,cermin,luar){const o=new THREE.Mesh(gget('zt#'+(TINGKAT.rinci?'':'r#')+kunci+(cermin?'#c':''),()=>{const T=new Tempa();f(T);return T.jadi(cermin)}),luar?LUAR:BAJA);o.castShadow=true;o.userData.dyn=true;return o}
/* energi tembus pandang (bilah saber, medan perisai, kaca helm): satu bahan bersama, tanpa cahaya dari luar.
   Kuatnya dari aG; logam 0 = padat di tengah (bilah), 1 = terang di tepi (kaca, gelembung); kasar = kepekatan paling rendah. */
const PENDAR=new THREE.ShaderMaterial({uniforms:{uNy:uNyala},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
 vertexShader:'attribute float aG;attribute vec2 aMR;attribute vec3 color;varying vec3 vC,vN,vP;varying float vG;varying vec2 vM;void main(){vC=color;vG=aG;vM=aMR;vN=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'uniform float uNy;varying vec3 vC,vN,vP;varying float vG;varying vec2 vM;void main(){float f=abs(dot(normalize(vN),normalize(vP)));float a=max(mix(pow(f,1.7),pow(1.-f,1.8),vM.x),vM.y)*min(vG,1.)*uNy;gl_FragColor=vec4(vC*a,a*.6);}'});PENDAR.userData.keep=1;
function energi(kunci,f){const o=mesh('e:'+kunci,f);o.material=PENDAR;o.castShadow=false;o.renderOrder=4;return o}
return{V,PI,hx,mix,sm,spl,bh,B,lain,Tempa,BAJA,pantul,uNyala,TINGKAT,mesh,energi}})();
