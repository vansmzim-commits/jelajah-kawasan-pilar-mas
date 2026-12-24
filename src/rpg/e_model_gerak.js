/* =====================================================================
   MESIN GERAK v2.36 — dipakai titan Medan Titan dan robot RAKSA.
   Yang membuat badan raksasa terasa berat, menurut catatan para animator
   film dan game: telapak menancap di tanah dan tidak meluncur, ancang-ancang
   panjang lalu hantaman singkat, bobot turun ke kaki saat mendarat, dan bagian
   lain (ekor, kepala, sayap, zirah) menyusul belakangan.
     KV      kurva kunci: [[u,nilai,cara],...]
     pegas   pegas teredam untuk gerak susulan
     ikT     sendi dua ruas yang mencapai satu titik
     tapakT  langkah: tiap kaki punya pijakan tetap di dunia
     KULITT  bahan kulit titan: lempeng batu, sisik, atau daging, lengkap dengan retakan membara
   ===================================================================== */
// cara: 'i' makin cepat (menghantam), 'o' makin pelan, 'e' lewat sedikit lalu kembali, kosong = halus
function KV(u,K){if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],c=b[2];let x=(u-a[0])/(b[0]-a[0]);x=c==='i'?x*x*x:c==='o'?1-(1-x)**3:c==='e'?1+2.7*(x-1)**3+1.7*(x-1)**2:x*x*(3-2*x);return a[1]+(b[1]-a[1])*x}return K[K.length-1][1]}
// o = wadah, k = nama; fr = getaran per detik, rd = redaman (1 = tidak memantul)
function pegas(o,k,t,dt,fr=2,rd=.45){const q=o[k]||(o[k]={x:t,v:0}),w=fr*6.283;for(let s=Math.min(dt,.12);s>1e-5;s-=.016){const h=Math.min(.016,s);q.v+=((t-q.x)*w*w-2*rd*w*q.v)*h;q.x+=q.v*h}return q.x}
const dorong=(o,k,v)=>{(o[k]||(o[k]={x:0,v:0})).v+=v};
const jepit=(v,a,b)=>v<a?a:v>b?b:v;

const _gt1=new THREE.Vector3(),_gt2=new THREE.Vector3(),_gt3=new THREE.Vector3(),_gt4=new THREE.Vector3(),_gt5=new THREE.Vector3(),_gt6=new THREE.Vector3(),_gtm=new THREE.Matrix4(),_gti=new THREE.Matrix4(),_gtq=new THREE.Quaternion(),_gtr=new THREE.Quaternion(),_gts=new THREE.Quaternion(),_gte=new THREE.Euler(0,0,0,'YXZ');
/* kaki L = {a,b,c?, l1,l2, pl:[arah lutut], tk?}. Tiap ruas dipahat menggantung ke -y dan menghadap +z.
   (x,y,z) = pergelangan yang dituju, dalam ruang akar; akar = simpul induk teratas */
function ikT(L,x,y,z,akar,pt=0,yw=0){const P=L.a.parent;_gtm.identity();for(let q=P;q&&q!==akar;q=q.parent){q.updateMatrix();_gtm.premultiply(q.matrix)}_gti.copy(_gtm).invert();const T=_gt1.set(x,y,z).applyMatrix4(_gti).sub(L.a.position),D0=T.length()||1e-6,D=jepit(D0,Math.abs(L.l1-L.l2)+.01,(L.l1+L.l2)*.9985),n=T.multiplyScalar(1/D0),p=_gt2.set(...L.pl).normalize();
 p.addScaledVector(n,-p.dot(n));if(p.lengthSq()<1e-6)p.set(0,0,1).addScaledVector(n,-n.z);p.normalize();const c=(L.l1*L.l1+D*D-L.l2*L.l2)/(2*L.l1*D),s=Math.sqrt(Math.max(0,1-c*c));const K=_gt3.copy(n).multiplyScalar(L.l1*c).addScaledVector(p,L.l1*s),F=_gt4.copy(n).multiplyScalar(D);
 const sg=L.bl?-1:1,X=_gt5.crossVectors(p,n).multiplyScalar(sg).normalize();/* sumbu engsel */const Y=_gt6.copy(K).multiplyScalar(-1/L.l1);_gtm.makeBasis(X,Y,_gt2.crossVectors(X,Y));_gtq.setFromRotationMatrix(_gtm);L.a.quaternion.copy(_gtq);
 Y.copy(K).sub(F).normalize();_gtm.makeBasis(X,Y,_gt2.crossVectors(X,Y));_gtr.setFromRotationMatrix(_gtm);L.b.quaternion.copy(_gtq).invert().multiply(_gtr);
 if(L.c){_gts.setFromRotationMatrix(_gti);_gte.set(pt,yw+(L.ry||0),0);_gtq.setFromEuler(_gte);L.c.quaternion.copy(_gtr).invert().multiply(_gts).multiply(_gtq)}}

/* W = {L:[kaki], r:[[x,z],...] pijakan diam, k:[kelompok langkah], A: setengah langkah, T: lama ayunan, H: tinggi angkat, h: tinggi pergelangan}
   semua ukuran dalam satuan model; q = {x,y,z,yw,s,vx,vz,dt,tn(x,z), darat(i,x,y,z,kuat), diam:[..]} */
function tapakT(W,q){const n=W.r.length,cy=Math.cos(q.yw),sy=Math.sin(q.yw),s=q.s,v=Math.hypot(q.vx,q.vz),A=W.A*s,jalan=v>A*.12;let T=jalan?jepit(A*(W.cp||1.05)/v,W.T*.34,W.T):W.T*.8;const S=W.S=W.S||W.r.map(()=>({p:null,u:-1,t:[0,0]}));W.K=W.K||W.r.map(()=>[0,0,0,0]);let lepas=-1,sisa=0;S.forEach((k,i)=>{if(k.u>=0){lepas=W.k[i];sisa=Math.max(sisa,1-k.u)}});
 for(let i=0;i<n;i++){const k=S[i],[rx,rz]=W.r[i],X=q.x+(rx*cy+rz*sy)*s,Z=q.z+(-rx*sy+rz*cy)*s;if(!k.p||Math.hypot(k.p[0]-X,k.p[2]-Z)>A*5){k.p=[X,q.tn(X,Z),Z];k.u=-1}
  const depan=T*(n>2?.62:.8)+(k.u>=0?(1-k.u)*T:T),lx=q.vx*depan,lz=q.vz*depan,l=Math.hypot(lx,lz),m=l>A*1.7?A*1.7/l:1,tx=X+lx*m,tz=Z+lz*m;
  if(k.u<0){const d=Math.hypot(k.p[0]-X,k.p[2]-Z),bh=(q.diam&&q.diam[i])?1e9:jalan?A*.55:A*.34,boleh=lepas<0||lepas===W.k[i]&&sisa>.6||sisa<.1&&jalan;if(d>bh&&boleh||d>A*2.1&&d<1e8&&!(q.diam&&q.diam[i])){k.u=0;k.a=k.p.slice();k.T=T;lepas=W.k[i];sisa=1}}
  if(k.u>=0){k.u=Math.min(1,k.u+q.dt/k.T);const e=k.u<.5?2*k.u*k.u:1-2*(1-k.u)*(1-k.u),ty=q.tn(tx,tz);k.p[0]=k.a[0]+(tx-k.a[0])*e;k.p[2]=k.a[2]+(tz-k.a[2])*e;const hh=W.H*s*(jalan?1:.6);k.p[1]=k.a[1]+(ty-k.a[1])*e+hh*Math.sin(Math.PI*Math.pow(k.u,.82));k.g=k.u<.35?.55*k.u/.35:k.u<.8?.55-(k.u-.35)*2:-.35*(1-k.u)/.2;if(k.u>=1){k.u=-1;k.g=0;k.p[1]=ty;q.darat&&q.darat(i,k.p[0],ty,k.p[2],jalan?1:.5)}}
  const dx=k.p[0]-q.x,dz=k.p[2]-q.z,O=W.K[i];O[0]=(dx*cy-dz*sy)/s;O[1]=(k.p[1]-q.y)/s+W.h;O[2]=(dx*sy+dz*cy)/s;O[3]=k.g||0}return W.K}
// paksa semua kaki berpijak ulang (setelah melompat atau dihentak)
const tapakUlang=W=>{if(W&&W.S)W.S.forEach(k=>{k.p=null;k.u=-1})};

/* ---------- bahan kulit titan ---------- */
// gambar berulang: merah-hijau = kemiringan, biru = tinggi, alfa = acak tiap keping
const POLT={};function polaT(j){return POLT[j]||(POLT[j]=(()=>{const N=GFX.r?256:512,h=new Float32Array(N*N),id=new Float32Array(N*N),R_=ACAK(j==='sisik'?71:j==='daging'?37:11),kis=G=>{const P=[];for(let i=0;i<G*G;i++)P.push([R_(),R_(),R_()]);return(x,y)=>{x*=G;y*=G;const i=Math.floor(x),k=Math.floor(y);let a=9,b=9,c=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const q=P[((i+u+G)%G)+((k+v+G)%G)*G],d=Math.hypot(i+u+.12+q[0]*.76-x,k+v+.12+q[1]*.76-y);if(d<a){b=a;a=d;c=q[2]}else if(d<b)b=d}return[a,b,c]}},
  fb=G=>{const P=Array.from({length:G*G},R_);return(x,y)=>{x*=G;y*=G;const i=Math.floor(x),k=Math.floor(y);let u=x-i,v=y-k;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(a,b)=>P[((i+a)%G)+((k+b)%G)*G];return(q(0,0)*(1-u)+q(1,0)*u)*(1-v)+(q(0,1)*(1-u)+q(1,1)*u)*v}};
 const n1=fb(8),n2=fb(21),n3=fb(64),n4=fb(5),c1=kis(j==='sisik'?15:6),c2=kis(j==='sisik'?34:17);
 for(let y=0,o=0;y<N;y++)for(let x=0;x<N;x++,o++){const X=x/N,Y=y/N,f=n1(X,Y)*.5+n2(X,Y)*.32+n3(X,Y)*.18;let v,r;if(j==='daging'){const w=Math.abs(n1(X,Y)+n2(X,Y)*.5-.75),e=Math.abs(n2(X,Y)+n1(X,Y)*.6-.8),p=c2(X,Y);v=halus(0,.2,w)*.45+halus(0,.16,e)*.25+f*.2+(1-halus(.0,.42,p[0]))*.16;r=p[2]}
   else{const wx=X+(n1(X,Y)-.5)*.045,wy=Y+(n4(X,Y)-.5)*.045,p=c1((wx+1)%1,(wy+1)%1),q=c2(X,Y),e=p[1]-p[0];r=p[2];v=j==='sisik'?halus(0,.16,e)*(.62-.34*p[0])+.2*halus(0,.2,q[1]-q[0])+f*.18:halus(.0,.13,e)*(.42+.24*p[2])+.16*halus(0,.16,q[1]-q[0])+f*.32}h[o]=v;id[o]=r}
 const D=new Uint8Array(N*N*4),K=N/(j==='lempeng'?34:30);for(let y=0,o=0;y<N;y++)for(let x=0;x<N;x++,o+=4){const g=(a,b)=>h[((a+N)%N)+((b+N)%N)*N];D[o]=jepit(127.5+(g(x+1,y)-g(x-1,y))*K*127.5*.42,0,255);D[o+1]=jepit(127.5+(g(x,y+1)-g(x,y-1))*K*127.5*.42,0,255);D[o+2]=jepit(g(x,y)*255,0,255);D[o+3]=id[x+y*N]*255}
 const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})())}
const KTW={value:0};// waktu denyut retakan
/* o: p pola, sk skala, tb timbul, ku kontras, sh kilap, sp kilau, rim, u warna retakan membara, ub banyaknya 0..1, db warna debu, dk tebal debu */
function KULITT(o={}){const m=new THREE.MeshPhongMaterial({vertexColors:true,specular:o.sp??0x3a3a3a,shininess:o.sh??22}),rg=GFX.r;m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tK:{value:polaT(o.p||'lempeng')},kA:{value:new THREE.Vector4(o.sk||.3,o.tb??1,o.ku??.6,o.rim??.35)},kU:{value:new THREE.Color(o.u||0)},kV:{value:o.u?o.ub??.5:0},kD:{value:new THREE.Color(o.db??0xa9a4b4)},kE:{value:o.dk??.35},kT:KTW});
  s.vertexShader='attribute float aG;varying float vGl;varying vec3 vPa,vNa;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=aG;vPa=position;vNa=normal;');
  s.fragmentShader=`varying float vGl;varying vec3 vPa,vNa;uniform sampler2D tK;uniform vec4 kA;uniform vec3 kU,kD;uniform float kV,kE,kT;uniform mat3 normalMatrix;
vec4 kT3(vec3 p,vec3 w,out vec3 g){vec4 a=texture2D(tK,p.zy),b=texture2D(tK,p.xz),c=texture2D(tK,p.xy);vec2 A=a.rg*2.-1.,B=b.rg*2.-1.,C=c.rg*2.-1.;g=w.x*vec3(0.,A.g,A.r)+w.y*vec3(B.r,0.,B.g)+w.z*vec3(C.r,C.g,0.);return a*w.x+b*w.y+c*w.z;}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec3 kN=normalize(vNa),kW=pow(abs(kN),vec3(5.));kW/=kW.x+kW.y+kW.z;vec3 kG,kH=vec3(0.);vec4 kP=kT3(vPa*kA.x,kW,kG);float kQ=kP.b;
`+(rg?'':`{vec4 q=kT3(vPa*kA.x*3.3+.37,kW,kH);kP.b=kP.b*.72+q.b*.34;}
`)+`float kM=texture2D(tK,vPa.xy*kA.x*.19+vPa.z*kA.x*.13).b;
diffuseColor.rgb*=mix(1.,.34+1.15*kP.b,kA.z)*(1.+(kP.a-.5)*.3*kA.z);
float kS=smoothstep(.42,.95,kN.y+(kP.b-.55)*.7+(kM-.5)*.5)*kE*(1.-vGl);diffuseColor.rgb=mix(diffuseColor.rgb,kD*(.5+.6*kP.b),kS);
diffuseColor.rgb*=1.-.85*vGl;`).replace('#include <specularmap_fragment>','#include <specularmap_fragment>\nspecularStrength*=mix(.06,.62,smoothstep(.35,.9,kP.b))*(1.-kS);')
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 g=kG+kH*.55;g-=kN*dot(g,kN);normal=normalize(normal-normalize(normalMatrix*(g+vec3(1e-5)))*length(g)*kA.y);}`)
 .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
float kR=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*kA.w,kL=.72+.28*sin(kT*1.9+vPa.y*1.7+vPa.x*.9);totalEmissiveRadiance+=vColor*(vGl*kL*1.25+kR);
{float z=smoothstep(1.-kV,1.28-kV,.5+.25*(sin(vPa.x*2.1+sin(vPa.y*2.3+1.))+sin(vPa.z*1.9+vPa.y*1.4+.6))),c=1.-smoothstep(.2,.5,kQ);totalEmissiveRadiance+=kU*(c*c*2.3+pow(c,6.)*.9+.05*(1.-c))*z*kL;}`)};
 m.customProgramCacheKey=()=>'kulitT'+(rg?'r':'');return m}
/* mata yang masuk ke rongga: menyala, berpupil celah, tidak bulat melotot */
function mataG(R,x,y,z,r,c,o={}){(o.satu?[1]:[1,-1]).forEach(s=>R.di([x*s,y,z],[o.rx||0,(o.ry||0)*s,(o.rz??-.3)*s],r,q=>{q.ta(sphG(1,18,12),0x08070a,[0,0,-.12],[0,0,0],[1.5,.92,.55]);q.ta(sphG(1,20,14),(X,Y)=>{const u=1-Math.min(1,Math.hypot(X,Y));return[...campur(hexC(c),[1,1,.92],u*u*.55),1]},[0,0,0],[0,0,0],[1.2,.56,.5]);if(!o.polos)q.ta(sphG(1,12,8),0x060407,[0,0,.12],[0,0,0],[.13,.5,.44])}))}
// taring melengkung berderet pada busur rahang: L = [[x,y,z,panjang,miring],...] sisi kanan, dicerminkan
function taringT(R,L,c=0xe9dfc6,bawah=0){L.forEach(([x,y,z,l,m=0])=>(x?[1,-1]:[1]).forEach(s=>R.ta(tanduk(1,.2,.45,7),(X,Y)=>campur([.36,.26,.17],hexC(c),halus(-.05,.45,Y)),[x*s,y,z],[bawah?.12:Math.PI-.12,0,s*m],[l,l,l])))}
