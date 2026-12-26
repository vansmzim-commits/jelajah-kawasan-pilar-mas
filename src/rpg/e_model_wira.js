/* =====================================================================
   WIRA UDARA v2.59 — dua robot pesawat kapal induk Nusantara, mengikuti lembar rancangan dari udin:
     orion     ORION RAVEN X  putih, garis merah, kaca biru, turbin bulat, semburan biru
     vanguard  VANGUARD X9    putih kelabu, garis emas menyala, rumah mesin kotak bersudut, semburan jingga
   Tiap unit punya dua wujud: pesawat (wrOrionP, wrVanguardP) dan robot (wrRobot).
   Satuan pesawat 1 = 2 meter. Hidung +z, y 0 = sumbu badan. Robot memakai satuan RAKSA (tinggi sekitar 9,9).
   Alat bentuk: satu permukaan S(u,v) untuk badan, sayap, dan semua gambar di atasnya.
     srfT  badan dari irisan [t, setengah lebar, atas, bawah, siku, geser]; siku 2 = lonjong, 4 = kotak membulat
     srfS  sayap dari ruas {L: tepi depan, T: tepi belakang, t: tebal}
     lap   tempelan segi empat (u,v), gar garis sepanjang jalur (u,v): selalu mengikuti lengkung permukaannya
   ===================================================================== */
// bahan robot kapal induk v2: cat pesawat sungguhan. Sambungan pelat, paku, beda warna tiap pelat, noda aliran, cat terkelupas, dan pantulan langit.
// aG sekitar .012 = kaca (tanpa sambungan pelat, pantulan kuat), aG > 0 = lampu, aG < 0 = logam telanjang (rangka, mesin). Letak pola mengikuti benda (vPa), jadi ikut bergerak bersama bagiannya
const WRM=gmatR(()=>{const r=!!GFX.r,m=new THREE.MeshPhongMaterial({vertexColors:true,specular:0x3a3f46,shininess:64});
 m.onBeforeCompile=s=>{s.uniforms.uP={value:kiTPelat()};s.vertexShader='attribute float aG;varying float vGl,vMt;varying vec3 vPa,vNa;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=max(aG,0.);vMt=max(-aG,0.);vPa=position;vNa=normal;');
  s.fragmentShader=`varying float vGl,vMt;varying vec3 vPa,vNa;uniform sampler2D uP;
vec3 k3(vec3 p,vec3 w){${r?'return texture2D(uP,w.x>.5?p.zy:w.y>.5?p.xz:p.xy).rgb;':'return texture2D(uP,p.zy).rgb*w.x+texture2D(uP,p.xz).rgb*w.y+texture2D(uP,p.xy).rgb*w.z;'}}
`+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
vec3 wP=pow(abs(normalize(vNa)),vec3(7.));wP/=wP.x+wP.y+wP.z;float jr=length(vViewPosition),dk=1.-smoothstep(${r?'18.,60.':'45.,190.'},jr),ny=smoothstep(.02,.2,vGl),mt=clamp(vMt*1.25,0.,1.),kc=step(.004,vGl)*step(vGl,.019),ct=(1.-mt)*(1.-kc);
vec3 a1=k3(vPa*.155+.31,wP)${r?'':',a2=k3(vPa*.43+.07,wP)'};float hP=a1.r${r?'':'*.66+a2.r*.34'};
${r?'':`{vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),r1=cross(Y,normal),r2=cross(normal,X);float D=dot(X,r1);normal=normalize(abs(D)*normal-sign(D)*.034*dk*(1.-ny)*(1.-.6*mt)*(dFdx(hP)*r1+dFdy(hP)*r2));}`}
vec3 cat=diffuseColor.rgb;float nh=texture2D(uD,(wP.x>.5?vPa.zy:wP.y>.5?vPa.xz:vPa.xy)*.61).g,nd=texture2D(uD,vec2((vPa.x+vPa.z)*.42,vPa.y*.07+vPa.z*.03)).g;
cat*=mix(1.,.86+.24*a1.b,ct*.8);${r?'':'cat*=mix(1.,.93+.12*a2.b,ct*dk);'}
float g1=1.-smoothstep(.17,.42,a1.r)${r?'':',g2=1.-smoothstep(.17,.42,a2.r)'};cat*=1.-(.5*g1*ct+.1*g1*mt)*mix(.45,1.,dk);${r?'':'cat*=1.-.24*g2*ct*dk;'}
float noda=smoothstep(.5,.88,nd)*(.4+.6*nh);cat=mix(cat,cat*vec3(.66,.60,.54),noda*.34*(1.-ny)*(1.-kc));
float kl=smoothstep(.80,.86,nh+g1*.13${r?'':'+g2*.05'})*ct*dk*(1.-ny)*(1.-smoothstep(.2,.78,a1.r));cat=mix(cat,vec3(.40,.42,.45),kl*.55);cat*=mix(1.,.62+.3*nh,mt);
diffuseColor.rgb=cat*(1.-.85*ny);kT=mix(vec3(1.),clamp(vColor*2.2+.12,0.,1.),mt);kF=mix(.055,.42,max(max(mt*.85,kl*.5),kc*.75));kG=clamp(mix(.74-noda*.35-g1*.4+(nh-.5)*.16,.56+(nh-.5)*.3,mt),.05,1.);kG=mix(kG,.95,kc);
totalEmissiveRadiance+=vColor*vGl;`)};
 m.customProgramCacheKey=()=>'wira4'+(r?'r':'');return kiPantul(m,{kabut:.8,kunci:'w'})});
let WRD_=0;
// torak hidrolik dan selang di lutut dan siku semua robot; ukurannya mengikuti sendi, jadi bentuk pelat dari lembar desain tidak berubah
function sendiWr(R,k){if(/-lt-?1$/.test(k))[-1,1].forEach(q=>{pisR(R,[q*.27,.34,-.3],[q*.25,-.78,-.5],.075);R.ta(new THREE.TorusGeometry(.12,.035,6,14),0x8d97a5,[q*.27,.34,-.3],[0,Math.PI/2,0],1,LGM)});else if(/-sk-?1$/.test(k))[-1,1].forEach(q=>pisR(R,[q*.2,.3,-.16],[q*.2,-.42,-.3],.055))}
// rakitan tanpa garis tepi hitam: garis kartun diganti sambungan pelat pada bahannya, dan jumlah segitiganya jadi separuh
const kerWr=(par,k,mat,f)=>ker(par,k,mat,R=>{WRD_=!/-bh-?1$/.test(k);f(R);WRD_=0;sendiWr(R,k);const n=R.p.length/3,m=R.i.length;tintaR(R);R.p.length=R.n.length=R.c.length=n*3;R.g.length=n;R.i.length=m});
const _wa1=new THREE.Vector3(),_wb1=new THREE.Vector3(),_wc1=new THREE.Vector3();
const WSM={// letak tiap sumbu: t = sepanjang badan, a = lebar, b = tinggi
 z:(t,a,b)=>[a,b,t],y:(t,a,b)=>[a,t,b],x:(t,a,b)=>[t,b,a]};
function srfT(T,o={}){const n=T.length,ax=WSM[o.ax||'z'],s=o.s||1,G=(q,j)=>q[j]??(j===4?2:0);
 const iris=u=>{const f=Math.min(n-1.0001,Math.max(0,u*(n-1))),i=Math.floor(f),w=f-i,b=T[i],c=T[i+1],a=T[i-1]||b,d=T[i+2]||c;return[0,1,2,3,4,5].map(j=>{const[p,q,r,k]=[a,b,c,d].map(v=>G(v,j));if(o.lurus||!j||j===4)return q+(r-q)*w;const m=.5*(2*q+(r-p)*w+(2*p-5*q+4*r-k)*w*w+(3*q-p-3*r+k)*w*w*w);return j===1?Math.max(.004,m):m})};
 const p=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),2/e);
 return{u:n-1,C:u=>{const q=iris(u);return ax(q[0]*(o.ax==='x'?s:1),(o.ax==='x'?0:q[5]*s),(q[2]+q[3])/2)},S(u,v){const q=iris(u),A=(v+(o.pv||0))*Math.PI*2,m=(q[2]+q[3])/2,h=(q[2]-q[3])/2;/* v 0 = atas, .25 = +x, .5 = bawah */return ax(q[0]*(o.ax==='x'?s:1),(q[1]*p(Math.sin(A),q[4])+q[5])*(o.ax==='x'?1:s),m+h*p(Math.cos(A),q[4]))}}}
function srfS(L,o={}){const n=L.length,V=a=>new THREE.Vector3(...a),s=o.s||1,X=a=>[a[0]*s,a[1],a[2]],m=(a,b,w)=>a.map((q,i)=>q+(b[i]-q)*w),dp=o.dp||.2,bl=o.bl||.72;
 const di=u=>{const f=Math.min(n-1.0001,Math.max(0,u*(n-1))),i=Math.floor(f),w=f-i,a=L[i],b=L[i+1],l=m(X(a.L),X(b.L),w),t=m(X(a.T),X(b.T),w),N=V(X(b.L)).add(V(X(b.T))).sub(V(X(a.L))).sub(V(X(a.T))).cross(V(t).sub(V(l))).normalize();if(N.y<0||Math.abs(N.y)<.2&&N.x*s<0)N.negate();return[l,t,a.t+(b.t-a.t)*w,N]};
 // v 0..0.5 sisi atas (0 tepi depan, .5 tepi belakang), .5..1 sisi bawah kembali ke depan
 return{u:n-1,C:u=>{const[l,t]=di(u);return m(l,t,.45)},S(u,v){const[l,t,h,N]=di(u),c=v<=.5?v*2:2-v*2,k=Math.min(1,c/dp,(1-c)/(1-bl))*(v<=.5?1:-1)*h,q=m(l,t,c);return[q[0]+N.x*k,q[1]+N.y*k,q[2]+N.z*k]}}}
// permukaan jadi kulit. n ruas memanjang, m ruas keliling; tj = ambang siku (besar = bersegi)
function kulitW(K,k,F,n,m,o={}){return gget('wk'+k,()=>{const P=[],U=o.vs||Array.from({length:m+1},(_,j)=>j/m),N=n*F.u,A=[];m=U.length-1;for(let i=0;i<=N;i++)A.push(U.map(v=>F.S(i/N,v)));let h=0;const t=(a,b,c,C)=>{_wa1.set(...a);_wb1.set(...b).sub(_wa1);_wc1.set(...c).sub(_wa1);_wb1.cross(_wc1);h+=_wb1.x*(a[0]-C[0])+_wb1.y*(a[1]-C[1])+_wb1.z*(a[2]-C[2]);P.push(...a,...b,...c)};
 for(let i=0;i<N;i++){const C=F.C((i+.5)/N);for(let j=0;j<m;j++){const a=A[i][j],b=A[i][j+1],c=A[i+1][j+1],d=A[i+1][j];t(a,b,c,C);t(a,c,d,C)}}
 if(!o.buka)[[0,1],[N,-1]].forEach(([i,z])=>{const C=F.C(i/N),D=F.C(i?1-.5/N:.5/N);for(let j=0;j<m;j++)z>0?t(C,A[i][j+1],A[i][j],D):t(C,A[i][j],A[i][j+1],D)});
 if(h*(o.dalam?-1:1)<0)for(let i=0;i<P.length;i+=9)for(let j=0;j<3;j++){const q=P[i+3+j];P[i+3+j]=P[i+6+j];P[i+6+j]=q}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return normalTimbang(g,o.tj??.6)})}
// warna: hex, atau fungsi (nx,ny,nz,x,y,z) => hex. Tepi pelat lebih terang dan sisi bawah redup, sama dengan robot lain
const ronaW=(g,w,sy=1)=>{const N=g.userData.n0,S=g.attributes.normal;return(x,y,z,i)=>{const h=typeof w==='function'?w(N[i*3],N[i*3+1],N[i*3+2],x,y,z):w,c=hexC(h),Y=S.getY(i)*sy,k=Y>.5?1:Y<-.5?.74:.93-.07*(1-Y);return c.map(v=>v*k)}};
const kulW=(R,k,F,w,n,m,o={})=>{const g=kulitW(R,k,F,n,m,o);R.ta(g,o.g?w:ronaW(g,w),[0,0,0],[0,0,0],1,{g:o.g||(o.kc?.012:0)});if(WRD_&&!o.kc&&!o.g&&!o.dalam)rinciW(R,k,F,w);return F};
// detail kecil di kulit terang: tutup servis berbaut, kisi pembuangan panas, dan pendorong kendali. Letaknya dari nama bagian, jadi selalu sama
function rinciW(R,k,F,w){let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;const ac=()=>(h=(h*1664525+1013904223)>>>0)/4294967296,jr=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),ada=[];
 for(let i=0,n=0;i<26&&n<7;i++){const u=.1+ac()*.78,v=ac(),t=ac(),P=F.S(u,v),N=norW(F,u,v),c=typeof w==='function'?w(...N,...P):w;if(!N.every(isFinite)||((c>>16&255)+(c>>8&255)+(c&255))<540||ada.some(q=>jr(q,P)<.75))continue;
  const e=.01,Lu=jr(F.S(u+e,v),F.S(u-e,v))/(2*e),Lv=jr(F.S(u,v+e),F.S(u,v-e))/(2*e);if(!(Lu>1.1&&Lv>1.1))continue;const pj=.17+ac()*.13,lb=.09+ac()*.07,a=pj/Lu,b=lb/Lv;if(a>.09||b>.08)continue;
  // tempat yang melengkung tajam dilewati, supaya tutupnya tidak melayang
  const n1=norW(F,u+a,v),n2=norW(F,u,v+b),n3=norW(F,u-a,v),n4=norW(F,u,v-b);if([n1,n2,n3,n4].some(q=>!(q[0]*N[0]+q[1]*N[1]+q[2]*N[2]>.94)))continue;ada.push(P);n++;
  const kt=(q,W,H,o)=>lap(R,F,[[u-a*q,v-b*W],[u-a*q,v+b*W],[u+a*H,v+b*W],[u+a*H,v-b*W]],o[0],{n:2,m:2,o:o[1],g:o[2]});
  if(t<.45){kt(1.08,1.12,1.08,[0x4b535f,.007]);kt(1,1,1,[t<.2?0xc4cbd6:0xe2e6ec,.012]);[-1,1].forEach(x=>[-1,1].forEach(y=>{const[p]=titW(F,u+x*a*.8,v+y*b*.74,.014);R.ta(sphG(.016,6,4),0x6b7480,p,[0,0,0],1,LGM)}))}
  else if(t<.78){kt(1.05,1.05,1.05,[0x191d23,.008]);for(let j=0;j<5;j++){const z=u-a*.8+a*1.6*j/4;lap(R,F,[[z-a*.09,v-b*.9],[z-a*.09,v+b*.9],[z+a*.09,v+b*.9],[z+a*.09,v-b*.9]],0x7b8592,{n:1,m:2,o:.0125,g:-.7})}}
  else{kt(.62,1.2,.62,[0x2a3038,.008]);[-.55,.55].forEach(y=>{const[p,m]=titW(F,u,v+y*b,.004),q=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...m)));R.ta(cylG(.045,.03,.05,10),0x8d97a5,p,[q.x,q.y,q.z],1,LGM);R.ta(cylG(.03,.03,.056,8),0x0c0e12,p,[q.x,q.y,q.z])})}}}
const VSS=[0,.1,.24,.36,.5,.64,.76,.9,1];// titik profil sayap
const norW=(F,u,v)=>{const e=.004,a=F.S(Math.min(1,u+e),v),b=F.S(Math.max(0,u-e),v),c=F.S(u,v+e),d=F.S(u,v-e),C=F.C(u),P=F.S(u,v);_wa1.set(a[0]-b[0],a[1]-b[1],a[2]-b[2]);_wb1.set(c[0]-d[0],c[1]-d[1],c[2]-d[2]);_wa1.cross(_wb1).normalize();if(_wa1.x*(P[0]-C[0])+_wa1.y*(P[1]-C[1])+_wa1.z*(P[2]-C[2])<0)_wa1.negate();return[_wa1.x,_wa1.y,_wa1.z]};
const titW=(F,u,v,o)=>{const p=F.S(u,v),n=norW(F,u,v);return[[p[0]+n[0]*o,p[1]+n[1]*o,p[2]+n[2]*o],n]};
function pitaW(R,A,w,g){// A: baris titik [p, n]; tiap baris sama panjang
 const P=[],N=[];for(let i=0;i<A.length-1;i++)for(let j=0;j<A[i].length-1;j++){const a=A[i][j],b=A[i][j+1],c=A[i+1][j+1],d=A[i+1][j];[[a,b,c],[a,c,d]].forEach(T=>{_wa1.set(...T[0][0]);_wb1.set(...T[1][0]).sub(_wa1);_wc1.set(...T[2][0]).sub(_wa1);_wb1.cross(_wc1);const n=T[0][1];if(_wb1.x*n[0]+_wb1.y*n[1]+_wb1.z*n[2]<0)T=[T[0],T[2],T[1]];T.forEach(q=>{P.push(...q[0]);N.push(...q[1])})})}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));R.ta(G,w,[0,0,0],[0,0,0],1,{g:g||0})}
const lap=(R,F,Q,w,o={})=>{const n=o.n||4,m=o.m||4,h=o.o??.014,A=[];for(let i=0;i<=n;i++){const L=[];for(let j=0;j<=m;j++){const a=i/n,b=j/m,q=[0,1].map(k=>(Q[0][k]*(1-b)+Q[1][k]*b)*(1-a)+(Q[3][k]*(1-b)+Q[2][k]*b)*a);L.push(titW(F,q[0],q[1],h))}A.push(L)}pitaW(R,A,w,o.g)};
// garis: J = [[u,v],...], w0 lebar awal, w1 lebar akhir
const gar=(R,F,J,w0,w,o={})=>{const k=o.k||5,h=o.o??.017,w1=o.w1??w0,L=[];for(let i=0;i<J.length-1;i++)for(let j=i?1:0;j<=k;j++)L.push([0,1].map(q=>J[i][q]+(J[i+1][q]-J[i][q])*j/k));const T=L.map(q=>titW(F,...q,h));pitaW(R,T.map(([p,n],i)=>{const a=T[Math.max(0,i-1)][0],b=T[Math.min(T.length-1,i+1)][0];_wa1.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);_wb1.set(...n).cross(_wa1).normalize();const W=(w0+(w1-w0)*i/(T.length-1))/2;return[-1,1].map(s=>[[p[0]+_wb1.x*W*s,p[1]+_wb1.y*W*s,p[2]+_wb1.z*W*s],n])}),w,o.g)};
const GPN=0x59626f;// garis sambungan pelat
const sekat=(R,F,L)=>L.forEach(J=>gar(R,F,J,.022,GPN,{k:4,o:.009}));

const WRP={orion:{a:0xf4f6fa,a2:0xd9dfe8,b:0x1f5fe0,b2:0x123a9a,c:0xd7a53a,d:0xdc2430,k:0x23282f,k2:0x3b434e,gl:0x3fa4ff,gm:0x38b0ff,rk:[0x39414c,0x8f99a8,0x1b2027]},
 vanguard:{a:0xeceef3,a2:0xc3c7d1,b:0x1d6fe8,b2:0x123a9a,c:0xf0a92c,d:0xdc2430,k:0x24262c,k2:0x3e424c,gl:0x3fa4ff,gm:0xffa033,rk:[0x353841,0x8a8e9a,0x191b20]}};
const WHP=[Math.PI/2,0,0],WSX=[0,0,Math.PI/2];
// turbin bulat: mulut gelap, baling-baling, dan pusat bercahaya
const turbinW=(R,x,y,z,r,P,gl)=>R.di([x,y,z],[Math.PI/2,0,0],r,q=>{q.ta(gget('wtb',()=>bubut([[1,0],[.93,.03],[.88,-.06],[.86,-.6],[0,-.62]],30)),(X,Y)=>Y>-.05?[.1,.115,.14]:Y>-.3?[.06,.07,.085]:[.035,.04,.05]);
 for(let i=0;i<18;i++){const A=i/18*6.2832;q.ta(gget('wbl',()=>new THREE.BoxGeometry(.11,.04,.62).toNonIndexed()),0x5b636f,[Math.sin(A)*.52,-.4,Math.cos(A)*.52],[0,A,0,],1,LGM)}q.ta(bubut([[.0,.02],[.1,-.03],[.2,-.18],[.25,-.42],[.25,-.6]],18),0xaab3bf,[0,0,0],[0,0,0],1,LGM);q.ta(sphG(.12,14,10),gl,[0,-.02,0],[0,0,0],1,{g:1});q.ta(new THREE.TorusGeometry(.88,.02,6,30),0x8d97a5,[0,-.1,0],[Math.PI/2,0,0],1,LGM)});
// mesin belakang: tabung gelap bergelang dan mulut semburan
const mesinW=(R,x,y,z0,z1,r,P)=>{const n=4,L=z0-z1;for(let i=0;i<n;i++)R.ta(cylG(r*(1-.03*i),r*(1.02-.03*i),L/n*.9,20),i%2?P.rk[0]:P.rk[2],[x,y,z0-L*(i+.5)/n],WHP,1,LGM);for(let i=1;i<n;i++)R.ta(new THREE.TorusGeometry(r*.96,.03,6,22),P.gm,[x,y,z0-L*i/n],[0,0,0],1,{g:.55});
 R.ta(new THREE.TorusGeometry(r*.9,r*.13,8,26),P.rk[1],[x,y,z1],[0,0,0],1,LGM);R.ta(cylG(r*.84,r*.84,.05,24),P.gm,[x,y,z1-.0],WHP,1,{g:1});R.ta(cylG(r*.42,r*.42,.07,18),0xffffff,[x,y,z1-.02],WHP,1,{g:1});for(let i=0;i<6;i++){const A=i*1.0472;R.ta(pelat(.05,r*.8,.06,.01),P.rk[2],[x+Math.cos(A)*r*.52,y+Math.sin(A)*r*.52,z1-.03],[0,0,A-Math.PI/2])}
 (R.ns=R.ns||[]).push({m:R.akar.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x,y,z1),new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,0,0)),new THREE.Vector3(r,r,r))),c:P.gm})};
// roda pendarat; h = panjang kaki
const rodaW=(R,h,P,dua)=>{R.ta(cylG(.1,.12,h*.7,10),P.rk[1],[0,-h*.35,0],[0,0,0],1,LGM);R.ta(cylG(.07,.07,h*.8,10),0xdfe6ee,[0,-h*.55,.02],[0,0,0],1,LGM);pisR(R,[0,-.1,-.4],[0,-h*.6,0],.06);R.ta(pelat(.34,.16,.3,.04),P.rk[0],[0,-h*.55,0],[0,0,0],1,LGM);R.ta(cylG(.05,.05,.62,8),P.rk[1],[0,-h,0],WSX,1,LGM);(dua?[-.24,.24]:[-.17,.17]).forEach(x=>{R.ta(cylG(.27,.27,.17,18),0x15181d,[x,-h,0],WSX);R.ta(cylG(.14,.14,.19,14),P.rk[1],[x,-h,0],WSX,1,LGM)})};

/* ---------- ORION RAVEN X, wujud pesawat ---------- */
function wrOrionP(P){const g=new THREE.Group(),r={jenis:'pesawat',nc:[],sy:[],sb:[],sr:[],kb:[],rd:[]},M=WRM(),{a,a2,b,d,k,k2,gl}=P,A=n=>(P.kn||'wr-orion-')+n;GL_=P.gm;RF=P.rk;
 const td=r.td=grup(g,0,0,0);
 kerWr(td,A('td'),M,R=>{
  // badan: hidung lancip rendah, bahu lebar, ekor mengecil
  const F=kulW(R,'oba',srfT([[7.0,.3,-.16,-.42,3],[6.5,.4,-.02,-.52,2.8],[5.6,.62,.24,-.68,2.6],[4.6,.8,.56,-.8,2.6],[3.6,.94,.92,-.86,2.6],[2.5,1.02,1.12,-.86,2.6],[1.2,1.12,1.12,-.82,2.6],[-.4,1.2,1.0,-.78,2.6],[-2,1.08,.92,-.72,2.6],[-3.6,.86,.8,-.62,2.5],[-4.9,.62,.62,-.42,2.3]]),(nx,ny,nz,x,y)=>y<-.56&&ny<-.4?k:a,3,28,{tj:.72});
  sekat(R,F,[[[.12,.1],[.12,.4]],[[.3,.16],[.33,.42]],[[.3,.84],[.33,.58]],[[.55,.02],[.55,.3]],[[.55,.98],[.55,.7]],[[.33,.2],[.55,.22],[.8,.2]],[[.33,.8],[.55,.78],[.8,.8]],[[.72,.0],[.72,.2]],[[.72,1],[.72,.8]],[[.02,.25],[.3,.31]],[[.02,.75],[.3,.69]]]);
  // hidung bercabang dua dengan celah hitam
  [-1,1].forEach(s=>{kulW(R,'obh'+s,srfT([[7.75,.09,-.24,-.4,4,.17],[7.4,.12,-.18,-.44,4,.17],[6.7,.19,-.05,-.5,3.6,.17]],{s}),a,2,14,{tj:.7});R.ta(pelat(.12,.1,.05,.015),k,[s*.17,-.32,7.75])});R.ta(pelat(.12,.2,.9,.03),k,[0,-.26,7.2]);
  // kaca kokpit biru panjang, bingkai putih
  const C=kulW(R,'obk',srfT([[6.15,.05,.14,-.1,2],[5.6,.3,.52,-.1,2],[4.8,.45,1.0,0,2],[4.0,.52,1.36,.2,2],[3.4,.5,1.5,.4,2],[2.95,.4,1.46,.6,2]]),(nx,ny,nz,x,y,z)=>{const u=halus(3,6,z);const c=campur([.012,.035,.13],[.05,.27,.82],Math.max(0,ny)**2*.55+u*.45);return(Math.round(c[0]*255)<<16)|(Math.round(c[1]*255)<<8)|Math.round(c[2]*255)},3,22,{tj:.3,kc:1});
  gar(R,C,[[.12,.93],[.4,.93],[.75,.95]],.06,0xbfe4ff,{g:.75,w1:.03,o:.012});gar(R,C,[[.0,.2],[.3,.24],[.7,.26],[.98,.24]],.07,a);gar(R,C,[[.0,.8],[.3,.76],[.7,.74],[.98,.76]],.07,a);
  // punuk punggung putih di belakang kaca, bingkai merah berbentuk V
  const D=kulW(R,'obp',srfT([[3.35,.56,1.5,.3,2.8],[2.7,.66,1.66,.3,2.8],[1.6,.62,1.6,.3,2.8],[.2,.54,1.5,.3,2.8],[-1.6,.42,1.42,.3,2.6],[-3.2,.3,1.24,.3,2.4],[-4.6,.12,1.0,.4,2.2]]),a,3,22,{tj:.66});
  lap(R,D,[[.015,-.2],[.015,.2],[.075,.2],[.075,-.2]],d,{n:2,m:16});[-1,1].forEach(s=>{const v=q=>.5-s*(.5-q);lap(R,F,[[.40,v(.115)],[.40,v(.2)],[.5,v(.17)],[.5,v(.135)]],d,{n:5,m:4});lap(R,D,[[.1,v(.1)],[.1,v(.2)],[.26,v(.17)],[.24,v(.12)]],k,{n:3,m:3});lap(R,D,[[.12,v(.115)],[.12,v(.185)],[.235,v(.16)],[.225,v(.13)]],b2W(P),{n:3,m:3,o:.022});
   // jendela sisi segitiga dan lubang hitam
   lap(R,F,[[.235,v(.205)],[.235,v(.225)],[.375,v(.275)],[.375,v(.195)]],k,{n:4,m:3,o:.018});lap(R,F,[[.255,v(.212)],[.255,v(.222)],[.36,v(.262)],[.36,v(.205)]],0x1d3a63,{n:4,m:3,o:.026});
   lap(R,F,[[.42,v(.27)],[.42,v(.33)],[.54,v(.31)],[.54,v(.285)]],k,{n:3,m:3});R.ta(pelat(.05,.1,.26,.02),d,[s*.93,-.02,3.9],[0,0,0],1,{g:.25});
   gar(R,F,[[.1,v(.28)],[.36,v(.31)]],.035,d,{w1:.02});lap(R,D,[[.36,v(.13)],[.36,v(.19)],[.46,v(.18)],[.46,v(.14)]],k,{n:3,m:3})});
  lap(R,D,[[.42,-.045],[.42,.045],[.5,.045],[.5,-.045]],b,{n:2,m:3});R.ta(sphG(.1,12,8),b,[0,1.55,1.3],[0,0,0],1,{g:.3});
  // sirip tengah kecil
  kulW(R,'obs',srfS([{L:[0,1.1,-1.5],T:[0,.9,-3.7],t:.1},{L:[0,2.0,-2.9],T:[0,1.9,-3.8],t:.04}]),a,1,8,{vs:VSS,tj:.7});
  // akar sayap: badan pipih yang menyatu dengan rumah turbin
  const E=kulW(R,'obw',srfT([[3.3,.9,.34,-.3,2.6],[2.2,1.5,.46,-.4,3],[1.2,1.95,.52,-.44,3.2],[0,2.1,.54,-.44,3.2],[-2,1.95,.5,-.4,3.2],[-3.6,1.3,.42,-.3,3]]),(nx,ny)=>ny<-.55?k2:a,2,24,{tj:.72});[-1,1].forEach(s=>{const v=q=>.5-s*(.5-q);sekat(R,E,[[[.3,v(.05)],[.3,v(.2)]],[[.62,v(.05)],[.62,v(.2)]],[[.3,v(.14)],[.9,v(.13)]]]);gar(R,E,[[.28,v(.1)],[.5,v(.19)]],.05,d,{w1:.02})});
  // perut mesin dan pendorong tengah
  R.ta(pelat(1.3,.3,6.4,.1),P.rk[2],[0,-.78,.2]);for(let i=0;i<7;i++)R.ta(pelat(1.0,.1,.34,.03),i%3===1?P.gl:P.rk[0],[0,-.95,2.7-i*.85],[0,0,0],1,i%3===1?{g:.5}:LGM);[-1,1].forEach(s=>R.ta(cylG(.1,.1,5.6,10),P.rk[1],[s*.62,-.84,0],WHP,1,LGM));
  mesinW(R,0,.12,-4.5,-6.3,.52,P)});
 [-1,1].forEach(s=>{
  // rumah turbin besar
  const nc=grup(td,s*2.12,-.02,.2);r.nc.push(nc);kerWr(nc,A('nc'+s),M,R=>{const F=kulW(R,'onc'+s,srfT([[1.36,1.0,1.0,-1.0,2],[1.2,1.1,1.1,-1.1,2],[.6,1.16,1.18,-1.14,2],[-.6,1.12,1.16,-1.06,2],[-1.8,.98,1.02,-.9,2],[-2.8,.8,.84,-.74,2]],{s}),a,3,30,{tj:.4,buka:1});turbinW(R,0,0,1.36,1.03,P,P.gl);
   R.ta(new THREE.TorusGeometry(1.03,.07,8,34),a2,[0,0,1.34]);gar(R,F,[[.2,-.24],[.2,-.12],[.28,0],[.2,.1],[.2,.2]],.1,d,{k:6});gar(R,F,[[.28,0],[.62,.0]],.05,d,{w1:.015});sekat(R,F,[[[.36,-.4],[.36,.4]],[[.68,-.4],[.68,.4]],[[.2,.24],[.95,.24]],[[.2,-.24],[.95,-.24]]]);
   lap(R,F,[[.5,s>0?-.2:.12],[.5,s>0?-.12:.2],[.66,s>0?-.13:.19],[.66,s>0?-.19:.13]],k,{n:3,m:3});
   mesinW(R,0,.04,-2.5,-4.5,.8,P);
   // tajuk putih runcing di atas mesin
   kulW(R,'onk'+s,srfT([[-1.6,.5,1.1,.6,2.6],[-2.8,.52,1.0,.55,2.6],[-3.6,.3,.98,.6,2.4],[-4.2,.03,1.0,.9,2]],{s}),a,2,14,{tj:.66})});
  // sayap utama: dari sisi luar turbin menyapu ke belakang dan sedikit turun, permata biru di pangkal
  const sy=grup(nc,s*.75,.12,-.2);r.sy.push(sy);kerWr(sy,A('sy'+s),M,R=>{const F=kulW(R,'osy'+s,srfS([{L:[-.1,.2,1.25],T:[-.1,.18,-2.7],t:.26},{L:[1.0,.14,.95],T:[1.0,.06,-2.95],t:.26},{L:[2.3,-.34,-.95],T:[2.3,-.4,-4.2],t:.17},{L:[3.7,-1.0,-3.9],T:[3.7,-1.02,-5.5],t:.08},{L:[4.4,-1.36,-5.6],T:[4.4,-1.36,-5.9],t:.02}],{s}),(nx,ny)=>ny<-.3?k2:a,2,8,{vs:VSS,tj:.75});
   gar(R,F,[[.29,.13],[.5,.2],[.76,.24],[.96,.25]],.17,d,{w1:.04,k:6});gar(R,F,[[.22,.43],[.45,.4],[.62,.36]],.05,d,{w1:.02});gar(R,F,[[.29,.13],[.24,.3],[.2,.43]],.04,d);
   // permata: bingkai putih, kaca biru, inti terang
   [[1.22,a,0,.03],[1,P.b,.35,.045],[.8,P.gl,.85,.058],[.45,0xd8f6ff,1,.07]].forEach(([q,c,G,o])=>{const m=(u,v)=>[.23+(u-.23)*q,.115+(v-.115)*q];lap(R,F,[m(.09,.08),m(.25,.055),m(.45,.146),m(.18,.2)],c,{g:G,o,n:6,m:6})});
   sekat(R,F,[[[.25,.05],[.27,.45]],[[.52,.06],[.52,.44]],[[.76,.06],[.76,.44]],[[.52,.32],[.94,.3]]]);gar(R,F,[[.3,.8],[.6,.76],[.9,.75]],.08,d,{w1:.02});lap(R,F,[[.1,.66],[.1,.84],[.4,.82],[.4,.7]],P.b2,{o:.02})});
  // sayap bawah: bilah gelap berbingkai putih
  const sb=grup(nc,s*.25,-.6,-.7);r.sb.push(sb);kerWr(sb,A('sb'+s),M,R=>{const F=kulW(R,'osb'+s,srfS([{L:[0,0,.7],T:[0,0,-1.4],t:.13},{L:[1.3,-.5,-.7],T:[1.3,-.5,-2.6],t:.09},{L:[2.5,-.92,-3.1],T:[2.5,-.92,-3.7],t:.03}],{s}),a,2,8,{vs:VSS,tj:.75});lap(R,F,[[.08,.12],[.08,.38],[.62,.36],[.62,.14]],k,{n:5});lap(R,F,[[.12,.16],[.12,.26],[.5,.25],[.5,.17]],P.b2,{n:4,o:.022});gar(R,F,[[.1,.08],[.6,.07],[.95,.2]],.06,d,{w1:.02})});
  // sayap atas dengan lubang udara kotak di depan dan pita merah
  const sr=grup(td,s*1.3,1.12,.1);r.sr.push(sr);kerWr(sr,A('sr'+s),M,R=>R.di([0,0,0],[.12,-s*.05,-s*.64],1.36,q=>{const F=kulW(q,'osr'+s,srfT([[1.15,.46,.52,-.42,4],[.95,.54,.62,-.48,3.6],[0,.52,.68,-.44,3.4],[-1.2,.4,.62,-.34,3]],{s}),a,3,20,{tj:.7,buka:1});const I=srfT([[1.14,.42,.47,-.37,4],[.2,.3,.34,-.24,4]],{s});kulW(q,'osi'+s,I,0x101318,2,20,{dalam:1,tj:.5,g:.6});q.ta(pelat(.56,.5,.06,.02),0x1c3f86,[0,.05,.35],[0,0,0],1,{g:.35});q.ta(cylG(.12,.16,.3,12),P.rk[1],[0,.05,.5],WHP,1,LGM);
   lap(q,F,[[.44,-.24],[.44,.24],[.56,.24],[.56,-.24]],d,{m:14,n:2});sekat(q,F,[[[.3,-.3],[.3,.3]]]);
   const V=kulW(q,'osv'+s,srfS([{L:[0,.05,.5],T:[0,-.05,-2.2],t:.42},{L:[.1,1.0,-.75],T:[.1,.75,-3.1],t:.26},{L:[.22,2.2,-2.5],T:[.22,1.95,-4.0],t:.14},{L:[.34,3.2,-4.5],T:[.34,3.15,-4.85],t:.02}],{s,dp:.24}),a,3,8,{vs:VSS,tj:.72});
   [0,.5].forEach(o=>{const v=q=>o?1-q:q;gar(q,V,[[.3,v(.1)],[.66,v(.13)],[.97,v(.22)]],.13,d,{w1:.03});lap(q,V,[[.34,v(.27)],[.4,v(.42)],[.72,v(.4)],[.6,v(.27)]],P.b2,{n:4});gar(q,V,[[.36,v(.25)],[.74,v(.25)]],.05,d,{w1:.02});sekat(q,V,[[[.36,v(.04)],[.36,v(.46)]],[[.68,v(.06)],[.68,v(.44)]]])})}));
  // mesin kecil di bawah: dua mulut bulat berselubung putih
  const kb=grup(td,s*1.2,-.78,.7);r.kb.push(kb);kerWr(kb,A('kb'+s),M,R=>[[0,0,.75,.56],[s*1.05,-.42,-.45,.46]].forEach(([x,y,z,q],i)=>R.di([x,y,z],null,q,u=>{const F=kulW(u,'okb'+s,srfT([[1.2,.96,.96,-.96,2],[1.0,1.08,1.08,-1.08,2],[0,1.14,1.16,-1.1,2],[-1.6,.96,1,-.9,2],[-3.0,.6,.66,-.54,2]],{s}),a,2,22,{tj:.4,buka:1});turbinW(u,0,0,1.2,1,P,P.gl);u.ta(new THREE.TorusGeometry(1.0,.07,6,24),a2,[0,0,1.18]);gar(u,F,[[.3,-.2],[.3,.2]],.09,d,{k:8});lap(u,F,[[.42,.3],[.42,.4],[.6,.38],[.6,.32]],P.b2);u.ta(cylG(.6,.5,.5,16),P.rk[2],[0,.06,-3.1],WHP,1,LGM);u.ta(cylG(.42,.42,.52,14),P.gm,[0,.06,-3.12],WHP,1,{g:.9})})))});
 // roda: hidung dan dua di bawah mesin
 [[0,-.62,4.3,1.38,0],[-1.35,-1.1,-1.1,.9,1],[1.35,-1.1,-1.1,.9,1]].forEach(([x,y,z,h,q],i)=>{const n=grup(td,x,y,z);r.rd.push(n);ker(n,A('rd'+i),M,R=>rodaW(R,h,P,q))});r.tinggi=2.27;
 RF=[GEL,PRK,GEL2];return{g,r}}
const b2W=P=>P.b2;

/* ---------- VANGUARD X9, wujud pesawat ---------- */
function wrVanguardP(P){const g=new THREE.Group(),r={jenis:'pesawat',nc:[],sy:[],sb:[],sr:[],kb:[],rd:[]},M=WRM(),{a,a2,c,k,k2,gl}=P,A=n=>(P.kn||'wr-vang-')+n,em={g:.95},GM=0xffb43c;GL_=P.gm;RF=P.rk;
 const td=r.td=grup(g,0,0,0);
 kerWr(td,A('td'),M,R=>{
  // badan bersegi: hidung panjang meruncing, delapan sisi
  const F=kulW(R,'vba',srfT([[8.35,.05,-.3,-.42,2.6],[7.6,.3,-.08,-.58,2.6],[6.2,.62,.26,-.78,2.6],[4.6,.88,.62,-.9,2.6],[3.0,1.06,.9,-.94,2.6],[1.0,1.16,1.0,-.9,2.6],[-1.5,1.1,.98,-.8,2.6],[-4.0,.92,.86,-.66,2.6],[-6.4,.66,.66,-.46,2.6]],{lurus:1,pv:1/20}),(nx,ny,nz,x,y,z)=>ny<-.75?k:ny<-.2?a2:a,1,10,{tj:.97});
  R.di([0,-.33,8.05],null,1,q=>q.ta(coneG(.26,.95,6),k,[0,0,.1],[Math.PI/2,0,0],[1.05,1,.8]));
  const v=(s,q)=>.5-s*(.5-q);
  // kokpit gelap panjang berbingkai cahaya emas
  const K0=kulW(R,'vk0',srfT([[7.0,.08,.24,-.1,2.6],[6.3,.35,.46,0,2.8],[4.8,.5,.9,.1,2.8],[3.0,.56,1.16,.2,2.8],[1.5,.5,1.14,.3,2.8],[.7,.3,1.06,.4,2.8]],{lurus:1}),0xff9414,1,16,{g:.8,tj:.8});[.17,.83].forEach(q=>gar(R,K0,[[.02,q],[.2,q],[.5,q],[.96,q]],0.1,0xffe08a,{g:1}));lap(R,K0,[[.47,.84],[.47,1.16],[.56,1.16],[.56,.84]],a,{m:12,o:.03});
  const C=kulW(R,'vkk',srfT([[6.6,.08,.5,.2,2.4],[6.0,.27,.74,.2,2.4],[4.9,.4,1.1,.2,2.4],[3.6,.46,1.34,.3,2.4],[2.2,.44,1.38,.4,2.4],[1.1,.3,1.22,.5,2.4]],{lurus:1}),(nx,ny)=>ny>.7?0x4a5563:0x20262f,1,10,{tj:.93,kc:1});[[.2,.03],[.4,.03],[.6,.12]].forEach(([u,w])=>gar(R,C,[[u,-.28],[u,.28]],w*(u>.5?3.4:1),u>.5?a:0x12151a,{k:10,o:.022}));gar(R,C,[[.12,-.06],[.36,-.07],[.58,-.07]],.05,0x7fc4ff,{g:.6,o:.02});gar(R,C,[[.12,.07],[.58,.08]],.03,0x9fb4c8,{o:.02});
  [-1,1].forEach(s=>{// pelat putih di kedua sisi kokpit dan garis emas menyala
   // meriam plasma di pipi hidung; moncongnya di z 7.5 (WUL di wira_senjata.js)
   R.ta(pelat(.36,.34,2.3,.1),k,[s*.78,-.5,4.9]);R.ta(pelat(.4,.1,1.3,.03),a2,[s*.78,-.3,4.8]);R.ta(cylG(.1,.12,1.6,14),P.rk[1],[s*.78,-.5,6.7],WHP,1,LGM);[6.2,6.6].forEach(z=>R.ta(cylG(.15,.15,.12,14),P.rk[2],[s*.78,-.5,z],WHP,1,LGM));R.ta(cylG(.16,.14,.32,14),k,[s*.78,-.5,7.3],WHP,1,LGM);R.ta(cylG(.09,.09,.03,12),GM,[s*.78,-.5,7.47],WHP,1,{g:.9});
   const L=kulW(R,'vps'+s,srfT([[5.4,.06,.34,.0,3,.72],[3.6,.24,.84,.1,3,.86],[1.4,.4,1.1,.1,3,.86],[-1.0,.42,1.14,.1,3,.8],[-3.6,.34,1.02,.1,3,.66],[-5.6,.14,.84,.2,3,.5]],{s,lurus:1}),a,1,8,{tj:.95});sekat(R,L,[[[.45,.0],[.45,.35]],[[.66,.0],[.66,.35]]]);gar(R,L,[[.08,.9],[.3,.9],[.44,.88]],.07,GM,em);lap(R,L,[[.33,.08],[.33,.2],[.42,.17],[.42,.1]],k);
   gar(R,F,[[.12,v(s,.3)],[.4,v(s,.31)]],.05,GM,{g:.6,w1:.02});lap(R,F,[[.17,v(s,.26)],[.17,v(s,.31)],[.27,v(s,.32)],[.27,v(s,.27)]],k);sekat(R,F,[[[.25,v(s,.05)],[.25,v(s,.4)]],[[.375,v(s,.1)],[.375,v(s,.4)]],[[.625,v(s,.1)],[.625,v(s,.4)]],[[.75,v(s,.1)],[.75,v(s,.4)]]]);
   // bahu yang menyambung ke rumah mesin
   kulW(R,'vbh'+s,srfT([[2.8,.1,.3,-.1,3,1.0],[1.8,.55,.56,-.3,3,1.25],[.2,.75,.66,-.38,3,1.35],[-2.6,.75,.62,-.36,3,1.3],[-4.4,.4,.5,-.24,3,1.0]],{s,lurus:1}),(nx,ny)=>ny<-.3?k:a,1,8,{tj:.95});pisR(R,[s*1.0,-.5,1.6],[s*1.7,-.55,.8],.12);
   // tabung samping kecil di antara badan dan rumah mesin
   R.ta(cylG(.26,.3,1.8,14),P.rk[2],[s*1.24,-.62,1.6],WHP,1,LGM);R.ta(new THREE.TorusGeometry(.27,.05,6,20),0xb06a2c,[s*1.24,-.62,2.5],[0,0,0],1,LGM);R.ta(cylG(.2,.2,.04,14),0x0c0e12,[s*1.24,-.62,2.5],WHP);
   // kendali ekor: dua kotak putih di ujung belakang
   R.di([s*.72,.86,-6.3],[0,-s*.12,s*.14],1,q=>{kulW(q,'vek'+s,srfT([[.75,.3,.14,-.14,4],[.4,.62,.2,-.2,4],[-.5,.66,.18,-.18,4],[-.75,.52,.1,-.12,4]],{lurus:1}),a,1,8,{tj:.95});q.ta(pelat(.7,.09,.05,.02),GM,[0,-.02,-.76],[0,0,0],1,em)})});
  // punggung: celah gelap berisi tabung mesin
  kulW(R,'vpg',srfT([[.6,.2,1.2,.6,3.4],[.1,.4,1.3,.6,3.4],[-2.2,.4,1.24,.6,3.4],[-2.9,.24,1.1,.6,3.4]],{lurus:1}),k,1,8,{tj:.95});[-.3,-1.1,-1.9].forEach((z,i)=>{R.ta(cylG(.27,.27,.62,16),i===1?0x5d6673:P.rk[0],[0,1.16,z],WHP,1,LGM);R.ta(new THREE.TorusGeometry(.28,.03,6,18),P.rk[1],[0,1.16,z+.34],[0,0,0],1,LGM)});kulW(R,'vpk',srfT([[-2.6,.4,1.3,.5,3.4],[-4.2,.42,1.22,.5,3.4],[-6.4,.28,1.0,.4,3.4],[-7.2,.08,.86,.6,3]],{lurus:1}),a,1,8,{tj:.95});
  // perut gelap bercahaya jingga
  R.ta(pelat(1.5,.4,7.4,.12),P.rk[2],[0,-.92,-.4]);for(let i=0;i<8;i++)R.ta(pelat(i%3===1?.5:1.1,.12,.5,.03),i%3===1?GM:P.rk[0],[0,-1.12,2.6-i*.88],[0,0,0],1,i%3===1?em:LGM);kulW(R,'vpr',srfT([[4.6,.2,-.7,-.98,3],[3.6,.52,-.7,-1.3,3],[1.6,.6,-.7,-1.42,3],[.6,.4,-.7,-1.2,3]],{lurus:1}),k2,1,8,{tj:.95});R.ta(pelat(.7,.06,.06,.02),GM,[0,-1.33,3.3],[0,0,0],1,em);
  // mesin utama tengah dan ekor lancip kembar
  mesinW(R,0,-.12,-6.0,-7.0,.66,P);[-1,1].forEach(s=>kulW(R,'vel'+s,srfT([[-4.6,.2,.4,-.1,3,.7],[-6.6,.2,.36,-.04,3,.8],[-7.9,.02,.24,.16,3,.76]],{s,lurus:1}),a2,1,6,{tj:.95}))});
 [-1,1].forEach(s=>{const v=q=>.5-s*(.5-q);
  // rumah mesin kotak: kulit bersudut terbuka di depan, isinya mesin gelap dengan inti jingga menyala
  const nc=grup(td,s*2.75,-.12,-.6);r.nc.push(nc);const PT=[[-1.05,.42],[-.62,.86],[.78,.86],[1.32,.42],[1.38,-.5],[1.0,-.98],[-.7,-.98],[-1.05,-.5]];
  const bungkus=(Z,o={})=>({u:Z.length-1,C:u=>{const f=Math.min(Z.length-1.0001,u*(Z.length-1)),i=Math.floor(f);return[.13*s,0,Z[i][0]+(Z[i+1][0]-Z[i][0])*(f-i)]},S(u,w){const f=Math.min(Z.length-1.0001,Math.max(0,u*(Z.length-1))),i=Math.floor(f),t=f-i,m=j=>Z[i][j]+(Z[i+1][j]-Z[i][j])*t,q=((w%1+1)%1)*8,j=Math.floor(q),A=PT[j%8],B=PT[(j+1)%8],e=q-j,x=A[0]+(B[0]-A[0])*e,y=A[1]+(B[1]-A[1])*e;return[(.13+(x-.13)*m(1))*s,y*m(2)+m(3),m(0)-(y<-.1?m(4):0)]}});
  kerWr(nc,A('nc'+s),M,R=>{const F=kulW(R,'vnc'+s,bungkus([[2.3,1,1,0,.5],[1.9,1.04,1.05,0,.3],[-1.6,1.0,1.02,0,0],[-2.9,.78,.8,.04,0]]),(nx,ny)=>ny<-.6?a2:a,1,8,{tj:.97,buka:1});kulW(R,'vni'+s,bungkus([[2.29,.93,.92,0,.5],[-.6,.8,.8,0,0]]),0x121419,1,8,{dalam:1,tj:.97,g:.6});R.ta(pelat(1.9,1.5,.1,.1),0x0e1014,[s*.13,-.04,.55]);for(let i=0;i<5;i++){R.ta(pelat(.09,1.5,1.5,.03),0x2a2e36,[s*(-.75+i*.46),-.04,.95]);R.ta(pelat(1.9,.08,1.3,.03),0x23262d,[s*.13,-.7+i*.34,1.0])}
   // bibir emas tipis dan bingkai depan
   gar(R,F,[[.02,.0],[.02,.25],[.02,.5]],.05,c,{k:10});gar(R,F,[[.02,.5],[.02,.75],[.02,1]],.05,0xa8742a,{k:10});
   // panel gelap di atas depan, jendela di sisi luar
   lap(R,F,[[.1,.16],[.1,.35],[.27,.32],[.27,.19]],k,{o:.02});lap(R,F,[[.13,.18],[.13,.33],[.235,.305],[.235,.205]],0x39424e,{o:.03});lap(R,F,[[.36,.4],[.36,.475],[.56,.47],[.52,.4]],k,{o:.02});lap(R,F,[[.385,.41],[.385,.462],[.52,.458],[.5,.412]],0x2d3a4c,{o:.03});
   sekat(R,F,[[[.33,.0],[.33,.5]],[[.6,.0],[.6,.5]],[[.33,.2],[.95,.2]]]);gar(R,F,[[.4,.51],[.95,.51]],.04,c);
   // mesin: tabung gelap, gelang, inti jingga di mulut depan
   const x=-s*.22,y=-.22;R.ta(cylG(.62,.7,1.6,20),P.rk[2],[x,y,.9],WHP,1,LGM);R.ta(cylG(.56,.66,.7,20),P.rk[0],[x,y,2.0],WHP,1,LGM);for(let i=0;i<9;i++){const q=i/9*6.283;R.ta(pelat(.1,.1,1.5,.02),P.rk[0],[x+Math.cos(q)*.68,y+Math.sin(q)*.68,1.0],[0,0,q],1,LGM)}R.ta(new THREE.TorusGeometry(.5,.08,8,26),0xc98a4a,[x,y,2.4],[0,0,0],1,LGM);R.ta(cylG(.45,.45,.06,22),0xff8a1c,[x,y,2.34],WHP,1,{g:1});R.ta(cylG(.27,.27,.08,18),0xffe2a0,[x,y,2.35],WHP,1,{g:1});
   [[.75,.35],[.85,-.45],[.7,-.05]].forEach(([X,Y],i)=>{R.ta(cylG(.1,.1,1.9,8),i%2?P.rk[1]:P.rk[0],[s*X,Y,1.0],WHP,1,LGM);R.ta(pelat(.3,.16,.2,.04),i?P.rk[0]:0xb06a2c,[s*X,Y,1.7],[0,0,0],1,LGM)});R.ta(sphG(.07,8,6),GM,[-s*.2,.5,1.9],[0,0,0],1,{g:1});
   // semburan belakang
   mesinW(R,s*.1,-.32,-2.7,-3.9,.58,P)});
  // sayap utama: menyapu ke belakang, ujungnya menekuk
  const sy=grup(td,s*1.7,.16,-3.2);r.sy.push(sy);kerWr(sy,A('sy'+s),M,R=>{const F=kulW(R,'vsy'+s,srfS([{L:[-.2,.1,1.9],T:[-.2,.1,-2.0],t:.2},{L:[1.6,.05,.6],T:[1.6,.05,-2.3],t:.16},{L:[3.9,-.16,-1.9],T:[3.9,-.16,-3.4],t:.09},{L:[4.1,-.16,-2.3],T:[4.5,-.2,-4.0],t:.08},{L:[5.4,-.3,-4.0],T:[5.4,-.3,-4.5],t:.03}],{s}),(nx,ny)=>ny<-.3?k2:a,1,8,{vs:VSS,tj:.9});sekat(R,F,[[[.25,.05],[.25,.45]],[[.5,.05],[.5,.45]],[[.0,.33],[.5,.34]]]);gar(R,F,[[.08,.4],[.26,.37],[.48,.4]],.05,c,{w1:.03});gar(R,F,[[.02,.47],[.5,.46],[.98,.44]],.04,c);gar(R,F,[[.3,.2],[.45,.3]],.09,k,{w1:.03});gar(R,F,[[.04,.55],[.96,.56]],.05,c);
   kulW(R,'vsu'+s,srfT([[2.6,.2,.36,-.06,3],[1.4,.5,.5,-.1,3],[-.6,.48,.46,-.1,3],[-1.6,.2,.3,0,3]],{lurus:1}),a,1,8,{tj:.95})});
  // sayap kecil di belakang rumah mesin
  const sb=grup(nc,s*1.2,-.05,-.8);r.sb.push(sb);kerWr(sb,A('sb'+s),M,R=>{const F=kulW(R,'vsb'+s,srfS([{L:[-.1,0,.6],T:[-.1,0,-1.7],t:.12},{L:[.9,-.08,-.2],T:[.9,-.08,-1.9],t:.09},{L:[1.7,-.18,-1.5],T:[1.7,-.18,-2.5],t:.03}],{s}),(nx,ny)=>ny<-.3?k2:a,1,8,{vs:VSS,tj:.9});gar(R,F,[[.05,.4],[.5,.38],[.95,.36]],.05,c);lap(R,F,[[.14,.14],[.14,.28],[.55,.27],[.55,.16]],k)});
  // sirip tegak miring
  const sr=grup(td,s*1.12,.8,-3.6);r.sr.push(sr);kerWr(sr,A('sr'+s),M,R=>{const F=kulW(R,'vsr'+s,srfS([{L:[0,-.1,1.5],T:[0,-.1,-1.7],t:.15},{L:[.22,1.0,-.4],T:[.22,1.0,-2.0],t:.11},{L:[.5,2.5,-2.3],T:[.5,2.4,-3.3],t:.04}],{s}),a,2,8,{vs:VSS,tj:.9});[0,1].forEach(o=>{const w=q=>o?1-q:q;gar(R,F,[[.1,w(.42)],[.5,w(.4)],[.95,w(.4)]],.05,c);lap(R,F,[[.18,w(.14)],[.18,w(.27)],[.6,w(.26)],[.6,w(.17)]],k2);sekat(R,F,[[[.5,w(.05)],[.5,w(.45)]]])});kulW(R,'vst'+s,srfT([[2.4,.08,.2,-.1,3],[1.2,.24,.34,-.16,3],[-1.0,.24,.3,-.16,3],[-1.9,.08,.16,-.1,3]],{lurus:1}),a,1,8,{tj:.95})});
  // unit bawah: tabung gelap dan pelat putih
  const kb=grup(td,s*1.15,-.74,-2.2);r.kb.push(kb);kerWr(kb,A('kb'+s),M,R=>{kulW(R,'vkb'+s,srfT([[2.0,.2,.2,-.1,3],[1.2,.44,.3,-.42,3],[-1.4,.46,.3,-.46,3],[-2.6,.26,.24,-.24,3]],{lurus:1}),(nx,ny,nz)=>nx*s>.5?a2:k2,1,8,{tj:.95});R.ta(cylG(.24,.28,3.2,14),P.rk[0],[0,-.18,-1.6],WHP,1,LGM);R.ta(cylG(.18,.18,.05,14),GM,[0,-.18,-3.22],WHP,1,{g:1});R.ta(pelat(.06,.07,1.6,.02),GM,[s*.47,-.05,-.2],[0,0,0],1,em)})});
 [[0,-1.2,3.3,1.0,0],[-2.7,-1.0,-1.0,1.2,1],[2.7,-1.0,-1.0,1.2,1]].forEach(([x,y,z,h,q],i)=>{const n=grup(td,x,y,z);r.rd.push(n);ker(n,A('rd'+i),M,R=>rodaW(R,h,P,q))});r.tinggi=2.47;
 RF=[GEL,PRK,GEL2];return{g,r}}

/* ---------- wujud robot, dipakai kedua unit ----------
   V = 1 untuk VANGUARD: pelat bersegi (sg), tepi emas, tiga bilah sayap. ORION: pelat lengkung, garis merah, satu bilah besar. */
function wrRobot(P,id){const V=id==='vanguard'||!!P.V,g=new THREE.Group(),r={jenis:'manusia',pg0:6.12,ph:[],lt:[],tp:[],lb:[],sk:[],bh:[],sy:[],sb:[]},M=WRM(),{a,a2,b,b2,c,d,k,k2,gl}=P,A=n=>'wr-'+id+'-r-'+n,L=LGM,tr=V?c:d,E={g:-.45};GL_=P.gm;RF=P.rk;const[F,F1,F2]=RF;
 const op=V?{lurus:1,pv:1/20}:{},sg=V?10:20,tj=V?.96:.62,rs=V?1:3;
 const tb=(R,n,T,w,o={})=>kulW(R,(V?'V':'O')+n,srfT(T,{ax:'y',...op,...o}),w,rs,o.m||sg,{tj:o.tj||tj});
 const kp=(R,n,T,t,w,p,o={})=>(V?kepN:kepZ)(R,(V?'wv':'wo')+n,T,t,w,p,o),cr=(T,s)=>cerR(T,s);
 const nyala=(R,x,y,z,w,h,ro,w0=gl)=>R.di([x,y,z],ro,1,q=>{q.ta(pelat(w+.08,h+.08,.06,.02),k);q.ta(pelat(w,h,.09,.03),w0,[0,0,.01],[0,0,0],1,{g:.8})});
 const pg=r.pg=grup(g,0,r.pg0,0);
 /* == pinggul == */
 kerWr(pg,A('pg'),M,R=>{badanZ(R,'wpg',[[.62,.42,.36,-.36],[.1,.6,.44,-.42],[-.4,.34,.3,-.3]],F2,[0,0,0],{g:-.8,hl:0});R.ta(cylG(.2,.2,1.7,16),F,[0,-.1,0],WSX,1,L);
  // pelat tengah: biru di atas, putih, lidah biru
  kp(R,'pa',[[-.3,.62],[.3,.62],[.4,.2],[.22,-.62],[0,-.86],[-.22,-.62],[-.4,.2]],.34,a,[0,0,.52],{b:.1});kp(R,'pb',V?[[-.17,.5],[.17,.5],[.2,.3],[0,.14],[-.2,.3]]:[[-.2,.56],[.2,.56],[.23,.34],[0,.12],[-.23,.34]],.14,V?c:b,[0,0,.68],{b:.04,...(V?E:{})});kp(R,'pc',[[-.1,.02],[.1,.02],[.12,-.4],[0,-.64],[-.12,-.4]],.12,V?a2:b,[0,0,.7],{b:.035});
  [-1,1].forEach(s=>{// rok depan
   R.di([s*.42,.62,.46],[-.16,s*.3,0],1,q=>{kp(q,'ra'+s,cr([[-.06,.06],[.56,.1],[.66,-.3],[.52,-1.14],[.36,-1.3],[.02,-.66]],s),.2,a,[0,0,0],{b:.07});kp(q,'rb'+s,cr([[.08,-.1],[.46,-.06],[.52,-.3],[.4,-.72],[.1,-.4]],s),.08,a2,[0,0,.1],{b:.03});q.ta(pelat(.2,.05,.05,.01),tr,[s*.3,-.24,.16],[0,0,-s*.2],1,V?E:{});q.ta(pelat(.05,.5,.04,.01),tr,[s*.47,-.8,.09],[0,0,-s*.2],1,V?E:{})});
   // rok samping seperti daun panjang
   R.di([s*.98,.62,-.1],[.06,0,s*(V?.36:.3)],1,q=>{kp(q,'rs'+s,V?[[-.3,.1],[.28,.14],[.44,-.4],[.24,-1.5],[-.06,-2.3],[-.3,-1.5],[-.46,-.5]]:[[-.32,.1],[.3,.14],[.5,-.4],[.34,-1.25],[0,-1.8],[-.34,-1.2],[-.5,-.4]],.2,a,[0,0,0],{sisi:1,b:.08});kp(q,'rt',[[-.12,-.12],[.14,-.1],[.2,-.4],[.08,-1.0],[-.08,-1.0],[-.2,-.4]],.08,V?a2:b,[s*.1,0,0],{sisi:1,b:.03});q.ta(pelat(.05,.7,.05,.01),tr,[s*.12,-.95,.2],[.14,0,0],1,V?E:{})});
   R.di([s*.34,.56,-.42],[.2,-s*.2,0],1,q=>{kp(q,'rd'+s,cr([[-.02,.06],[.52,.06],[.6,-.3],[.42,-1.2],[.06,-.8]],s),.18,a,[0,0,0],{b:.06});kp(q,'re'+s,cr([[.1,-.1],[.44,-.1],[.44,-.4],[.3,-.8],[.12,-.5]],s),.08,V?a2:b2,[0,0,-.1],{b:.03})})});
  // ekor tengah: bilah tipis menggantung
  kp(R,'ek',[[-.18,.4],[.18,.4],[.2,-.4],[0,V?-2.2:-1.4],[-.2,-.4]],.12,V?k2:a2,[0,0,-.6],{b:.04,r:[.16,0,0]})});
 /* == badan == */
 const td=r.td=grup(pg,0,.42,0);
 kerWr(td,A('td'),M,R=>{R.ta(cylG(.32,.36,1.2,16),F2,[0,.5,-.04],[0,0,0],1,L);for(let i=0;i<4;i++)badanZ(R,'wru',[[.06,.36,.3,-.32,.5],[0,.44,.38,-.36,.5],[-.06,.36,.3,-.32,.5]],i%2?F1:F,[0,.2+i*.16,0],{g:-.8,b:.01,hl:0});
  // pinggang: pelat samping putih, tengah gelap (Vanguard bergaris emas menyala)
  [-1,1].forEach(s=>{kp(R,'pi'+s,cr([[.2,.02],[.6,.06],[.74,.5],[.62,.8],[.34,.66]],s),.62,V?a2:a,[0,0,.0],{b:.1});if(V){R.di([s*.36,.62,.36],[0,s*.4,s*.42],1,q=>q.ta(pelat(.09,.86,.08,.03),P.gm,[0,0,0],[0,0,0],1,{g:.85}));R.di([s*.5,.18,.35],[0,s*.4,-s*.9],1,q=>q.ta(pelat(.07,.36,.07,.02),P.gm,[0,0,0],[0,0,0],1,{g:.8}))}else kp(R,'pj'+s,cr([[.14,.3],[.4,.42],[.46,.8],[.2,.72]],s),.5,a2,[0,0,.12],{b:.06})});
  kp(R,'pr',[[-.26,1.0],[.26,1.0],[.24,.5],[0,.12],[-.24,.5]],.3,V?k:a,[0,0,.36],{b:.08});for(let i=0;i<3;i++)R.ta(pelat(.2-i*.04,.05,.06,.01),V?F1:b,[0,.86-i*.18,.53],[0,0,0],1,V?L:{});
  // dada
  tb(R,'da',[[.9,.4,.32,-.44,3],[1.3,.66,.5,-.6,3.2],[1.8,1.1,.6,-.64,3.2],[2.25,1.0,.46,-.56,3],[2.46,.6,.24,-.4,3]],k2);
  [-1,1].forEach(s=>{const f=(x,y,z)=>[x,y,z-.26*x*x*(z>0?1:.3)-.18*halus(1.9,2.4,y)];
   // pelat atas putih lebar, pelat bawah menyudut
   kp(R,'db'+s,cr([[.06,2.34],[.66,2.4],[1.16,2.22],[1.24,1.9],[.98,1.86],[.3,1.86],[.06,1.96]],s),.56,a,[0,0,.52],{b:.11,f});kp(R,'dc'+s,cr([[.1,1.5],[.86,1.6],[1.12,1.72],[.84,1.34],[.5,1.02],[.16,.84]],s),.5,V?a:a2,[0,0,.46],{b:.09,f});kp(R,'dd'+s,cr([[.98,1.9],[1.22,1.9],[1.2,1.6],[.98,1.56]],s),.54,a,[0,0,.5],{b:.08,f});
   // celah dada bercahaya biru
   kp(R,'de'+s,cr([[.24,1.9],[1.0,1.9],[.98,1.58],[.28,1.5]],s),.4,k,[0,0,.5],{b:.03,f});kp(R,'df'+s,cr([[.34,1.82],[.88,1.84],[.86,1.67],[.4,1.62]],s),.46,b,[0,0,.5],{b:.03,f,g:.5});kp(R,'dg'+s,cr([[.38,1.77],[.84,1.79],[.83,1.75],[.4,1.72]],s),.5,gl,[0,0,.49],{b:.01,f,g:.9});
   if(!V){R.di([s*.62,2.33,.5],[-1.2,0,s*.1],1,q=>q.ta(pelat(.24,.12,.06,.02),d));}else R.di([s*.98,1.98,.52],[-.1,s*.5,0],1,q=>q.ta(pelat(.05,.3,.06,.01),P.gm,[0,0,0],[0,0,0],1,{g:.6}));
   // kerah dan poros bahu
   kp(R,'dk'+s,cr([[.2,2.3],[.6,2.34],[.7,2.58],[.42,2.72],[.26,2.6]],s),.5,V?a:a2,[0,0,-.02],{b:.07});R.ta(cylG(.24,.24,.6,16),F2,[s*1.24,2.06,0],WSX,1,L);R.ta(new THREE.TorusGeometry(.26,.05,8,20),F1,[s*1.26,2.06,0],[0,Math.PI/2,0],1,L);
   // ransel kiri kanan
   tb(R,'rn',[[.9,.2,-.5,-.86,3,.62],[1.3,.34,-.5,-1.1,3,.66],[2.1,.36,-.5,-1.14,3,.68],[2.5,.2,-.5,-.84,3,.64]],k2,{s});nosel(R,s*.4,1.14,-1.0,.17,.55);R.ta(pelat(.34,.06,.05,.01),gl,[s*.68,1.7,-1.14],[0,0,0],1,{g:.8})});
  // permata pusat
  if(V){kp(R,'ga',[[-.42,1.98],[.42,1.98],[.5,1.72],[.24,1.4],[-.24,1.4],[-.5,1.72]],.24,k,[0,0,.72],{b:.05});kp(R,'gb',[[-.33,1.92],[.33,1.92],[.4,1.73],[.2,1.48],[-.2,1.48],[-.4,1.73]],.24,b,[0,0,.78],{b:.07,g:.6});kp(R,'gc',[[-.16,1.84],[.16,1.84],[.2,1.72],[.1,1.6],[-.1,1.6],[-.2,1.72]],.2,0xcff0ff,[0,0,.84],{b:.05,g:1})}
  else{kp(R,'ha',[[-.26,2.3],[.26,2.3],[.34,1.9],[.2,1.3],[0,1.02],[-.2,1.3],[-.34,1.9]],.26,a,[0,0,.74],{b:.07});kp(R,'hb',[[-.17,2.22],[.17,2.22],[.22,1.9],[.12,1.4],[0,1.2],[-.12,1.4],[-.22,1.9]],.2,b,[0,0,.82],{b:.05,g:.3});kp(R,'hc',[[-.09,1.98],[.09,1.98],[.1,1.78],[0,1.5],[-.1,1.78]],.12,gl,[0,0,.88],{b:.03,g:.95})}
  // punggung: badan pesawat putih memanjang dengan wajik biru
  const B=tb(R,'pk',V?[[2.95,.12,-1.1,-1.4,3],[2.5,.34,-.8,-1.52,3],[1.7,.46,-.8,-1.6,3],[.5,.32,-.7,-1.4,3],[-.6,.16,-.7,-1.12,3],[-1.0,.03,-.78,-.96,3]]:[[2.75,.2,-.9,-1.26,2.8],[2.3,.4,-.8,-1.5,2.8],[1.5,.48,-.8,-1.56,2.8],[.4,.36,-.7,-1.36,2.8],[-.7,.2,-.66,-1.08,2.8],[-1.2,.05,-.76,-.96,2.6]],a);
  lap(R,B,[[.36,.5],[.44,.46],[.56,.5],[.44,.54]],V?c:b,{g:V?-.4:.3,o:.03});[.43,.57].forEach(v=>gar(R,B,[[.12,v],[.5,v],[.82,v]],.04,V?k2:GPN,{o:.012}));if(V)[-1,1].forEach(s=>kp(R,'pq'+s,cr([[.1,0],[.34,.0],[.46,1.0],[.3,1.62],[.16,.9]],s),.14,a,[s*.12,2.4,-.9],{b:.05,r:[-.14,0,0]}));
  R.ta(cylG(.16,.22,.5,14),F,[0,2.5,.02],[0,0,0],1,L)});
 /* == kepala == */
 r.kp=grup(td,0,2.62,.06);kerWr(r.kp,A('kp'),M,R0=>R0.di([0,0,0],null,V?.98:1.0,R=>{R.ta(cylG(.16,.2,.3,12),F2,[0,.04,0],[0,0,0],1,L);
  tb(R,'ka',[[.2,.24,.2,-.26,2.6],[.42,.36,.36,-.42,2.6],[.68,.37,.38,-.46,2.6],[.9,.28,.24,-.38,2.6],[1.02,.1,.04,-.2,2.4]],a);
  // topeng putih, celah mata biru menyala
  kp(R,'kb',[[-.24,.42],[.24,.42],[.26,.2],[.1,-.02],[-.1,-.02],[-.26,.2]],.24,a,[0,.12,.3],{b:.06,f:(x,y,z)=>[x,y,z-.5*Math.abs(x)]});kp(R,'kc',[[-.33,.66],[.33,.66],[.35,.5],[.12,.42],[0,.36],[-.12,.42],[-.35,.5]],.2,k,[0,.03,.33],{b:.03,f:(x,y,z)=>[x,y,z-.3*Math.abs(x)]});
  [-1,1].forEach(s=>{kp(R,'kd'+s,cr([[.04,.5],[.3,.64],[.32,.55],[.08,.43]],s),.1,gl,[0,.03,.4],{g:1,b:.02,f:(x,y,z)=>[x,y,z-.3*Math.abs(x)]});kp(R,'ke'+s,[[-.24,.12],[.26,.2],[.34,.5],[.12,.74],[-.28,.7]],.1,V?a2:a,[s*.36,.02,.02],{sisi:1,b:.035,r:[0,-s*.12,0]});R.ta(cylG(.1,.1,.1,12),V?c:b,[s*.42,.52,-.08],WSX,1,V?E:{});R.ta(pelat(.03,.05,.05,.01),tr,[s*.11,.26,.41])});kp(R,'kf',[[-.09,.1],[.09,.1],[.05,-.1],[-.05,-.1]],.14,a2,[0,.1,.42],{b:.03});
  // jambul kaca biru
  tb(R,'kg',[[.78,.15,.44,-.1,2],[.94,.17,.4,-.2,2],[1.12,.12,.24,-.22,2],[1.24,.03,.04,-.1,2]],V?0x2b3a55:b,{m:14,tj:.4});
  if(V){// tanduk emas V dan telinga putih tinggi
   [-1,1].forEach(s=>{kp(R,'kh'+s,cr([[.0,-.1],[.14,-.02],[.4,.2],[.86,.78],[.48,.4],[.1,.14],[.0,.1]],s),.1,c,[0,.8,.42],{b:.03,g:-.25,r:[-.1,-s*.1,0]});kp(R,'ki'+s,[[-.3,-.2],[.12,-.1],[.1,.3],[-.16,1.1],[-.3,.4]],.12,a,[s*.4,.84,-.18],{sisi:1,b:.04,r:[0,0,-s*.16]});kp(R,'kj'+s,[[-.2,.0],[.0,.02],[-.14,.7]],.06,b,[s*.46,.9,-.18],{sisi:1,b:.015,r:[0,0,-s*.16]})});kp(R,'kk',[[-.1,.1],[.1,.1],[.06,-.14],[-.06,-.14]],.14,c,[0,.84,.46],{b:.03,g:-.3})}
  else{// dua tanduk putih besar berbentuk V
   [-1,1].forEach(s=>{kp(R,'kh'+s,cr([[-.02,-.16],[.22,-.12],[.5,.22],[1.0,1.2],[.44,.58],[.06,.12]],s),.17,a,[s*.03,.74,.34],{b:.05,r:[-.1,-s*.24,0]});kp(R,'ki'+s,cr([[.1,-.06],[.24,-.04],[.46,.24],[.8,.86],[.42,.44],[.14,.08]],s),.06,a2,[s*.03,.74,.44],{b:.015,r:[-.1,-s*.24,0]})});kp(R,'kk',[[-.1,.14],[.1,.14],[.12,.0],[0,-.18],[-.12,.0]],.14,a,[0,.78,.45],{b:.04})}}));
 /* == lengan == */
 [-1,1].forEach((s,i)=>{const lb=grup(td,s*1.56,2.08,0);r.lb.push(lb);const bh=grup(td,s*1.56,2.08,0);r.bh.push(bh);
  kerWr(bh,A('bh'+s),M,R=>R.di([0,.06,0],[0,0,s*(V?.2:.06)],V?.94:1.02,q=>{// bahu: kelopak besar yang menyapu ke luar sampai runcing, bagian bawah gelap bercahaya
   const T=V?[[-.42,.5,.62,-.5,3],[-.1,.78,.86,-.6,3],[.6,.82,.92,-.46,3],[1.3,.6,1.06,.1,3],[2.3,.05,1.3,1.14,3]]:[[-.48,.5,.5,-.42,3],[-.2,.8,.74,-.5,3],[.4,.94,.86,-.4,3],[1.1,.8,.96,-.04,3],[1.8,.46,1.04,.42,2.8],[2.55,.04,1.1,1.0,2.4]];
   const F_=kulW(q,(V?'V':'O')+'bh'+s,srfT(T,{ax:'x',s,lurus:V,pv:V?1/20:0}),(nx,ny,nz,x)=>ny<-.42&&x*s>.1?k:a,V?1:3,sg,{tj});
   [-1,1].forEach(z=>{const v=u=>z>0?u:1-u;gar(q,F_,V?[[.28,v(.27)],[.55,v(.2)],[.96,v(.2)]]:[[.44,v(.165)],[.68,v(.15)],[.95,v(.2)]],.08,tr,{w1:.03,g:V?.35:0,k:6});if(!V){// wajik merah berbingkai
     const m=(U,W)=>[.3+(U-.3)*W,0];[[1,d,.022],[.62,a,.032],[.36,d,.042]].forEach(([K,w,o])=>{const e=(u,y)=>[.33+(u-.33)*K,v(.225+(y-.225)*K)];lap(q,F_,[e(.2,.24),e(.33,.165),e(.46,.225),e(.36,.29)],w,{o})})}else{lap(q,F_,[[.3,v(.3)],[.3,v(.22)],[.45,v(.24)],[.45,v(.29)]],k,{o:.02});lap(q,F_,[[.33,v(.285)],[.33,v(.235)],[.42,v(.25)],[.42,v(.28)]],P.gm,{o:.03,g:.8});sekat(q,F_,[[[.5,v(.04)],[.5,v(.3)]]])}
    });sekat(q,F_,[[[.22,-.3],[.22,.3]],[[.64,-.24],[.64,.24]]]);nyala(q,s*.8,-.42,.3,.3,.24,[.9,0,s*.4],b);R.ta(cylG(.3,.3,.4,16),F2,[-s*.36,-.04,0],WSX,1,L)}));
  kerWr(lb,A('lb'+s),M,R=>{R.ta(sphG(.28,16,12),F,[0,0,0],[0,0,0],1,L);R.ta(cylG(.17,.17,1.2,14),F2,[0,-.6,0],[0,0,0],1,L);
   const U=tb(R,'la',[[-.28,.24,.26,-.26,3],[-.42,.34,.35,-.35,3],[-.78,.33,.34,-.34,3],[-.98,.24,.26,-.26,3]],a);R.ta(pelat(.26,.07,.05,.01),tr,[0,-.74,.35],[0,0,0],1,V?E:{});sendiR(R,0,-1.18,0,.24,.5);kp(R,'lc',[[-.12,-.94],[.12,-.94],[.15,-1.2],[-.15,-1.2]],.12,k2,[0,0,.26],{b:.03})});
  const sk=grup(lb,0,-1.18,0);r.sk.push(sk);
  kerWr(sk,A('sk'+s),M,R=>{R.ta(cylG(.15,.16,1.3,14),F2,[0,-.6,0],[0,0,0],1,L);
   tb(R,'ld',[[-.1,.22,.24,-.24,3],[-.32,.36,.38,-.38,3],[-.72,.38,.4,-.4,3],[-1.12,.3,.32,-.32,3],[-1.2,.22,.24,-.24,3]],a);
   // perisai lengan luar dengan bulatan biru dan sapuan merah
   R.di([s*.38,-.5,0],[0,0,s*.1],1,q=>{kp(q,'le',V?[[-.24,.5],[.18,.56],[.4,.1],[.3,-.62],[.0,-.86],[-.34,-.4],[-.4,.1]]:[[-.2,.52],[.2,.56],[.42,.2],[.38,-.4],[.12,-.84],[-.24,-.62],[-.4,.0]],.2,a,[0,0,0],{sisi:1,b:.08});if(V){kp(q,'lf',[[-.1,.3],[.12,.3],[.18,-.2],[.0,-.5],[-.16,-.1]],.08,k2,[s*.1,0,0],{sisi:1,b:.02});q.ta(pelat(.04,.44,.06,.01),P.gm,[s*.14,.02,.02],[0,0,0],1,{g:.75})}else{q.ta(cylG(.17,.17,.08,20),b,[s*.1,.22,.02],WSX,[1,1,1.5],{g:.25});q.ta(cylG(.1,.1,.1,16),gl,[s*.1,.22,.02],WSX,[1,1,1.5],{g:.7});kp(q,'lg',[[.14,-.04],[.26,.02],[.2,-.4],[.04,-.62],[.02,-.4]],.06,d,[s*.1,0,0],{sisi:1,b:.02})}});
   kp(R,'lh',[[-.18,-.2],[.18,-.2],[.22,-.5],[.0,-.92],[-.22,-.5]],.1,a2,[0,0,.38],{b:.035});R.ta(pelat(.62,.08,.66,.03),k,[0,-1.16,0]);
   // kepalan gelap
   badanZ(R,'wfs',[[-1.2,.19,.2,-.2,.35],[-1.32,.27,.3,-.25,.3],[-1.62,.27,.34,-.24,.3],[-1.76,.2,.26,-.17,.35]],k2,[0,0,0],{hl:0,b:.05});[-.2,-.07,.07,.2].forEach(x=>badanZ(R,'wfj',[[-1.4,.055,.36,.1,.3],[-1.52,.062,.42,.1,.3],[-1.64,.06,.4,.05,.3],[-1.78,.05,.27,-.08,.35]],F,[x*.94,0,0],{g:-.7,hl:0,b:.02}));R.di([-s*.28,-1.5,.26],[.2,0,s*.35],1,q=>badanZ(q,'wft',[[.18,.08,.09,-.1,.3],[-.02,.1,.12,-.1,.3],[-.2,.07,.08,-.06,.3]],F,[0,0,0],{g:-.7,hl:0,b:.03}));kp(R,'li',[[-.2,-1.22],[.22,-1.22],[.26,-1.44],[-.0,-1.62],[-.22,-1.42]],.1,a,[s*.3,0,0],{sisi:1,b:.035})});
  /* == kaki == */
  const ph=grup(pg,s*.66,-.1,0);r.ph.push(ph);
  kerWr(ph,A('ph'+s),M,R0=>R0.di([0,0,0],null,[1,1.2,1],R=>{R.ta(cylG(.2,.18,2.1,14),F2,[0,-1.06,0],[0,0,0],1,L);R.ta(sphG(.32,16,12),F,[0,0,0],[0,0,0],1,L);
   const U=tb(R,'pa'+s,[[.14,.3,.32,-.32,2.8,.02],[-.3,.46,.46,-.44,2.8,.06],[-.8,.5,.52,-.5,2.8,.06],[-1.35,.42,.46,-.46,2.8,.02],[-1.86,.3,.34,-.36,2.8,0]],a,{s});
   sekat(R,U,[[[.38,-.3],[.38,.3]],[[.2,.14],[.85,.12]],[[.2,-.14],[.85,-.12]],[[.7,-.4],[.7,.4]]]);gar(R,U,[[.3,.05],[.42,.03],[.42,-.05]],.045,tr,{g:V?.3:0});lap(R,U,[[.5,.2],[.5,.3],[.8,.28],[.8,.22]],V?a2:a2,{o:.02});
   // paha bawah: celah gelap di depan
   kp(R,'pd',[[-.17,-1.34],[.17,-1.34],[.2,-2.0],[-.2,-2.0]],.2,k,[0,0,.36],{b:.04});R.ta(pelat(.22,.1,.1,.02),V?c:F1,[0,-1.5,.46],[0,0,0],1,V?E:L);sendiR(R,0,-2.16,0,.3,.74);[-1,1].forEach(q=>{R.ta(cylG(.17,.17,.08,18),b2,[q*.4,-2.16,0],WSX);R.ta(cylG(.09,.09,.1,14),V?P.gm:gl,[q*.4,-2.16,0],WSX,1,{g:.9})})}));
  const lt=grup(ph,0,-2.6,0);r.lt.push(lt);
  kerWr(lt,A('lt'+s),M,R0=>R0.di([0,0,0],null,[1,1.2,1],R=>{R.ta(cylG(.18,.17,2.3,14),F2,[0,-1.15,0],[0,0,0],1,L);
   tb(R,'ba',[[.02,.24,.26,-.3,2.8],[-.3,.46,.4,-.58,2.8],[-.75,.5,.4,-.68,2.8],[-1.3,.36,.4,-.44,2.8],[-1.75,.36,.46,-.4,2.8],[-2.05,.46,.56,-.46,2.8]],a);
   // lutut runcing menjulang ke atas paha
   {const f=(x,y,z)=>[x,y,z-.7*x*x-.12*halus(.1,.8,y)-.16*halus(-.7,-1.3,y)];kp(R,'bb',V?[[-.1,.74],[.1,.74],[.34,.16],[.36,-.3],[.14,-.86],[-.14,-.86],[-.36,-.3],[-.34,.16]]:[[-.05,.84],[.05,.84],[.3,.24],[.38,-.24],[.26,-.86],[0,-1.2],[-.26,-.86],[-.38,-.24],[-.3,.24]],.36,a,[0,0,.52],{b:.1,f});
    if(V){[-1,1].forEach(q=>kp(R,'bc'+q,cr([[.2,.1],[.29,.06],[.28,-.4],[.05,-1.36],[.0,-1.2],[.18,-.4]],q),.12,P.gm,[0,0,.72],{b:.02,f,g:.75}));kp(R,'bd',[[-.11,-.42],[.11,-.42],[.13,-.7],[0,-1.34],[-.13,-.7]],.14,k,[0,0,.7],{b:.03,f});R.ta(pelat(.06,.3,.05,.01),0xffd77a,[0,-.84,.72],[.1,0,0],1,{g:1})}else{R.ta(pelat(.15,.24,.08,.02),d,[0,-.62,.71],[.14,0,0]);R.ta(pelat(.2,.3,.05,.02),k,[0,-.62,.69],[.14,0,0]);kp(R,'be',[[-.05,.4],[.05,.4],[.1,-.1],[0,-.36],[-.1,-.1]],.06,a2,[0,0,.72],{b:.015,f})}}
   // betis: dua pelat lengkung di sisi, sela biru
   [-1,1].forEach(q=>{const f=(x,y,z)=>[x,y,z-q*(.34*(x+.1)*(x+.1)+.16*(y+.7)*(y+.7))];kp(R,'bf'+q,V?[[-.62,-.3],[-.3,.08],[.14,.0],[.3,-.4],[.14,-.62],[-.2,-1.2],[-.5,-1.3],[-.74,-.8]]:[[-.6,-.3],[-.26,.02],[.16,-.02],[.34,-.4],[.26,-.9],[-.1,-1.34],[-.46,-1.3],[-.7,-.8]],.18,a,[q*.55,0,0],{sisi:1,b:.07,f:(x,y,z)=>[x,y,z-(q>0?1:-1)*(-.0)-.0]});kp(R,'bg',[[-.4,-.5],[-.1,-.36],[.08,-.62],[-.12,-1.06],[-.42,-1.0]],.08,k,[q*.64,0,0],{sisi:1,b:.02});kp(R,'bh',[[-.32,-.56],[-.12,-.48],[.0,-.64],[-.14,-.92],[-.34,-.88]],.08,V?b2:b,[q*.67,0,0],{sisi:1,b:.02,g:.35});R.di([q*.46,-1.5,.18],[0,q*.9,0],1,z=>z.ta(pelat(.05,.4,.05,.01),tr,[0,0,0],[0,0,0],1,V?{g:.5}:{}))});
   nosel(R,0,-1.26,-.62,.2,.6);
   // manset pergelangan kotak mengembang
   R.di([0,-2.04,.44],[-.42,0,0],1,q=>{kp(q,'bi',[[-.36,.34],[.36,.34],[.5,-.04],[.34,-.36],[-.34,-.36],[-.5,-.04]],.26,a,[0,0,0],{b:.09});kp(q,'bj',[[-.13,.02],[.13,.02],[.1,-.3],[-.1,-.3]],.1,k,[0,0,.12],{b:.02});q.ta(pelat(.06,.16,.04,.01),tr,[s*.3,.04,.13],[0,0,0],1,V?E:{})});[-1,1].forEach(q=>R.di([q*.54,-2.0,-.06],[0,0,q*.14],1,z=>{kp(z,'bk',V?[[-.5,.16],[-.2,.56],[.2,.4],[.4,.0],[.24,-.4],[-.3,-.5]]:[[-.44,.2],[-.1,.46],[.3,.3],[.42,-.1],[.2,-.42],[-.36,-.42]],.18,a,[0,0,0],{sisi:1,b:.07});z.ta(cylG(.13,.13,.06,18),V?k:b,[q*.1,-.02,-.02],WSX);z.ta(cylG(.07,.07,.08,14),V?P.gm:gl,[q*.1,-.02,-.02],WSX,1,{g:.8})}));R.ta(sphG(.25,14,10),F,[0,-2.4,0],[0,0,0],1,L)}));
  const tp=grup(lt,0,-2.92,0);r.tp.push(tp);
  kerWr(tp,A('tp'+s),M,R=>{const f=(x,y,z)=>[x,y,z*(1-.34*halus(.4,1.6,x))];R.ta(cylG(.14,.14,.8,14),F,[0,0,0],WSX,1,L);[-1,1].forEach(q=>pisR(R,[q*.16,.12,.18],[q*.16,-.2,.54],.055));
   // punggung kaki putih, ujung dan tumit biru (Vanguard: abu gelap)
   const u=V?k2:b;kp(R,'ta',V?[[-.14,-.06],[.22,.16],[.9,-.12],[1.1,-.42],[-.16,-.5]]:[[-.14,-.06],[.22,.16],[.8,-.06],[1.3,-.3],[1.34,-.44],[-.16,-.5]],V?.76:.9,a,[0,0,0],{sisi:1,b:.1,f});kp(R,'tb',V?[[.8,-.02],[1.0,-.08],[1.84,-.46],[1.9,-.54],[.7,-.54],[.7,-.3]]:[[1.14,-.22],[1.56,-.36],[1.72,-.54],[1.05,-.54]],.86,V?a:u,[0,0,0],{sisi:1,b:.08,f});kp(R,'tc',[[-.2,-.28],[1.0,-.34],[1.3,-.54],[-.2,-.54]],.92,u,[0,0,0],{sisi:1,b:.05,f});kp(R,'td',[[-.16,.04],[-.56,-.04],[-.8,-.5],[-.14,-.53]],.64,u,[0,0,0],{sisi:1,b:.08});kp(R,'te',[[.3,.12],[.5,.06],[.86,-.1],[.8,-.2],[.3,.0]],.3,k,[0,.03,0],{sisi:1,b:.03});if(V)R.di([0,-.0,.94],[-1.1,0,0],1,q=>q.ta(pelat(.44,.05,.05,.01),c,[0,0,.02],[0,0,0],1,E));R.ta(pelat(.78,.05,1.5,.02),GEL2,[0,-.535,.5])});
  /* == sayap == */
  const sy=grup(td,s*.74,2.0,-1.12);r.sy.push(sy);const sb=grup(sy,s*.3,-.3,-.1);r.sb.push(sb);
  const bilah=(R,n,T,p,ro,o={})=>{let F_;R.di(p,[ro[0],0,ro[2]],1,q0=>q0.di([0,0,0],[0,ro[1],0],1,q=>{F_=kulW(q,(V?'V':'O')+'sy'+n+s,srfT(T,{ax:'y',s,lurus:V,pv:V?1/16:0}),(nx,ny,nz)=>nz>.55?(o.dalam||b2):o.w||a,V?1:3,V?8:18,{tj:V?.96:.7});o.hias&&o.hias(q,F_)}));return F_},vb=u=>.5-s*(.5-u);
  const pedang=(R,x,y,z,l,ro,w=.16)=>R.di([x,y,z],ro,1,q=>{q.ta(cylG(.17,.2,.7,14),F2,[0,.2,0],[0,0,0],1,L);q.ta(cylG(.21,.21,.1,14),F1,[0,-.12,0],[0,0,0],1,L);q.ta(cylG(.15,.13,.5,14),b,[0,-.36,0],[0,0,0],1,{g:.5});q.ta(gget('wpd'+l+w,()=>lemR('wpd_'+l+w,[[-w,0],[w,0],[w*1.1,-l*.5],[0,-l],[-w*1.1,-l*.5]],.12,.05,(x,y,z)=>[x,y,z*(1-.6*halus(-l*.3,-l,y))]).clone()),(x,y,z)=>[...campur(hexC(gl),[.9,.98,1],Math.abs(x)<w*.8?.85:.25),1],[0,-.55,0])});
  if(!V){kerWr(sy,A('sy'+s),M,R=>{R.ta(cylG(.24,.24,.7,16),F2,[s*.0,0,0],WSX,1,L);pisR(R,[0,0,0],[s*.7,-.4,-.1],.13);
    // bilah besar: polong putih memanjang, lonjong biru di atas, garis merah
    bilah(R,'a',[[1.0,.1,.1,-.1,2.4,-.1],[.6,.4,.2,-.26,2.4,.0],[-.3,.66,.26,-.36,2.4,.12],[-1.6,.72,.26,-.36,2.4,.16],[-3.0,.52,.2,-.26,2.4,.18],[-4.6,.24,.1,-.14,2.2,.2],[-5.7,.02,.02,-.04,2,.2]],[s*1.55,.25,-.25],[.36,-s*.95,s*.36],{hias(q,F_){
     [[1,0xffffff,0,.02],[.86,b2,.1,.032],[.68,b,.45,.044]].forEach(([K,w,G,o])=>{const e=(u,v)=>[.3+(u-.3)*K,vb(.5+(v-.5)*K+.03)];lap(q,F_,[e(.1,.5),e(.26,.6),e(.52,.5),e(.3,.4)],w,{g:G,o,n:6,m:6})});gar(q,F_,[[.5,vb(.42)],[.66,vb(.44)],[.96,vb(.48)]],.16,d,{w1:.03});gar(q,F_,[[.4,vb(.66)],[.55,vb(.58)],[.62,vb(.5)]],.13,d,{w1:.04});gar(q,F_,[[.12,vb(.32)],[.5,vb(.3)],[.9,vb(.34)]],.045,d);sekat(q,F_,[[[.36,vb(.3)],[.36,vb(.7)]],[[.7,vb(.3)],[.7,vb(.7)]]]);
     // sisi dalam: rangka dan lampu
     [.3,.45,.58].forEach(u=>{lap(q,F_,[[u,vb(.07)],[u,vb(-.07)],[u+.1,vb(-.06)],[u+.1,vb(.06)]],k,{o:.012});lap(q,F_,[[u+.02,vb(.03)],[u+.02,vb(-.04)],[u+.08,vb(-.03)],[u+.08,vb(.02)]],gl,{g:.7,o:.02})})}})});
   kerWr(sb,A('sb'+s),M,R=>{// mesin dalam dengan dua bilah cahaya, dan bilah tipis kedua
    R.ta(cylG(.2,.24,1.4,14),F,[s*.34,-.9,-.1],[0,0,s*.34],1,L);R.ta(new THREE.TorusGeometry(.24,.05,8,18),F1,[s*.42,-1.1,-.1],[Math.PI/2,s*.3,0],1,L);
    pedang(R,s*1.0,-1.7,.1,3.6,[.14,0,s*.36],.13);pedang(R,s*.7,-1.6,-.05,3.4,[.18,0,s*.27],.11);
    bilah(R,'b',[[.2,.12,.08,-.08,2.4],[-.4,.36,.12,-.14,2.4],[-1.8,.34,.1,-.12,2.4],[-3.4,.14,.05,-.06,2.2],[-4.0,.02,.01,-.02,2]],[s*.35,-.5,-.45],[.42,-s*.7,s*.26],{w:a2,dalam:k2,hias(q,F_){gar(q,F_,[[.3,vb(.5)],[.9,vb(.5)]],.07,d,{w1:.02})}})})}
  else{// VANGUARD: tiga bilah berlapis seperti bulu, bilah cahaya di antaranya
   const hias=(q,F_)=>{lap(q,F_,[[.24,vb(.44)],[.24,vb(.58)],[.62,vb(.54)],[.62,vb(.46)]],k,{o:.02});gar(q,F_,[[.27,vb(.5)],[.56,vb(.5)]],.07,P.gm,{o:.03,g:.7});gar(q,F_,[[.12,vb(.36)],[.5,vb(.35)],[.95,vb(.44)]],.05,c,{g:.2});gar(q,F_,[[.66,vb(.52)],[.94,vb(.5)]],.06,d,{w1:.02});lap(q,F_,[[.3,vb(.04)],[.3,vb(-.06)],[.5,vb(-.05)],[.5,vb(.03)]],gl,{g:.7})};
   const T=(l,w)=>[[.5,.1,.08,-.08,3,-.1],[.1,w*.9,.16,-.2,3,0],[-l*.3,w,.18,-.24,3,.08],[-l*.62,w*.72,.13,-.17,3,.1],[-l,.03,.03,-.03,3,.02]];
   kerWr(sy,A('sy'+s),M,R=>{R.ta(cylG(.24,.24,.7,16),F2,[0,0,0],WSX,1,L);pisR(R,[0,0,0],[s*.8,-.3,-.1],.14);bilah(R,'a',T(3.9,.54),[s*1.5,.3,-.3],[.3,-s*.95,s*.62],{dalam:k2,hias});kulW(R,'Vsk'+s,srfT([[.7,.12,.1,-.2,3,.5],[.3,.34,.2,-.34,3,.62],[-.5,.3,.2,-.34,3,.8],[-.9,.1,.1,-.2,3,.9]],{ax:'y',s,lurus:1}),k2,1,8,{tj:.96})});
   kerWr(sb,A('sb'+s),M,R=>{bilah(R,'b',T(5.0,.6),[s*1.05,-.1,-.4],[.34,-s*.85,s*.42],{dalam:k2,hias});bilah(R,'c',T(4.4,.46),[s*.35,-.5,-.3],[.4,-s*.6,s*.24],{w:a2,dalam:k,hias(q,F_){gar(q,F_,[[.2,vb(.5)],[.9,vb(.5)]],.05,c)}});R.ta(cylG(.18,.2,1.2,14),F,[s*.5,-1.2,.1],[0,0,s*.3],1,L);pedang(R,s*1.0,-1.9,.2,3.6,[.12,0,s*.34],.22)})}});
 /* == senjata: senapan di tangan kanan, pedang cahaya di tangan kiri == */
 r.sj=grup(r.sk[1],0,-1.46,.08);kerWr(r.sj,A('sj'),M,R=>R.di([0,0,0],[1.35,0,0],1,q=>{const w=0xff3b62;q.ta(cylG(.09,.1,.9,12),F,[0,-.05,0],[0,0,0],1,L);[-.4,-.1,.2].forEach(y=>q.ta(cylG(.12,.12,.06,12),V?c:F1,[0,y,0],[0,0,0],1,L));kp(q,'sj',[[-.12,.34],[.12,.34],[.2,.6],[.08,.78],[-.08,.78],[-.2,.6]],.26,k2,[0,0,0],{b:.06});q.ta(gget('wrsj',()=>lemR('wrsj_',[[-.1,.7],[.1,.7],[.13,2.4],[0,5.4],[-.13,2.4]],.14,.05).clone()),(x,y,z)=>[...campur(hexC(w),[1,.95,.97],Math.abs(z)>.04?.8:.2),1])}));
 r.sn=grup(r.sk[0],0,-1.44,.16);kerWr(r.sn,A('sn'),M,R=>R.di([0,-.08,.1],null,1,q=>{q.ta(pelat(.34,.44,1.9,.08),k,[0,.02,.3]);q.ta(pelat(.38,.16,1.3,.05),k2,[0,.27,.3]);q.ta(pelat(.22,.26,1.7,.05),k2,[0,.06,2.0]);q.ta(cylG(.09,.1,1.5,14),F1,[0,.06,3.2],WHP,1,L);[1.4,2.4,3.0].forEach(z=>q.ta(pelat(.3,.32,.14,.03),V?c:F,[0,.06,z],[0,0,0],1,V?E:L));q.ta(cylG(.13,.13,.22,14),F,[0,.06,3.95],WHP,1,L);q.ta(cylG(.07,.07,.04,12),gl,[0,.06,4.07],WHP,1,{g:1});[-1,1].forEach(s=>{q.ta(pelat(.03,.07,1.4,.01),gl,[s*.18,.08,.4],[0,0,0],1,{g:.9});q.ta(pelat(.03,.05,1.1,.01),gl,[s*.12,.08,2.0],[0,0,0],1,{g:.8})});q.ta(pelat(.12,.4,.18,.04),F,[0,-.32,.02],[.25,0,0],1,L);q.ta(cylG(.09,.09,.6,12),F2,[0,.44,.1],WHP,1,L)}));
 r.bh.forEach((h,i)=>h.updateMatrix=function(){const l=r.lb[i];if(!r.tf)this.rotation.set(l.rotation.x*.2,l.rotation.y*.2,l.rotation.z*.3);THREE.Object3D.prototype.updateMatrix.call(this)});
 RF=[GEL,PRK,GEL2];return{g,r}}
// sikap berdiri seperti gambar acuan: kaki terbuka, lengan sedikit menjauh
function wrDiri(o){const r=o.r;[0,1].forEach(i=>{const e=i?1:-1;r.ph[i].rotation.set(-.06,e*.22,e*.24);r.lt[i].rotation.set(.12,0,0);r.tp[i].rotation.set(-.06,0,-e*.24);r.lb[i].rotation.set(.04,0,e*.34);r.sk[i].rotation.set(-.3,0,-e*.22)});r.pg.position.y=r.pg0-.17}
