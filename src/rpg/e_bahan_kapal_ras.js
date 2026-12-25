/* =====================================================================
   ALAT GALANGAN KAPAL RAS — dipakai bersama untuk membuat kapal induk bangsa mana pun (yang pertama: Sabit Perak, Luna Raya).
     krBadan    badan kapal dari irisan: cincin(u) = titik-titik [x,y,z] sekeliling badan pada bagian ke-u (0 buritan .. 1 haluan).
                Bidang ke-j terletak di antara titik j dan j+1, dan ditunjuk dengan (u, v) 0..1.
     krDasar    kulit dalam yang gelap. krPanel = pelat baja tebal bertepi miring di atasnya, panjangnya acak tetapi tetap (benih sama).
     krJendela  deretan jendela, krTempel = menaruh perkakas tegak lurus kulit, krStiker = tulisan dan lambang yang mengikuti kulit.
     krCermin   mengerjakan sisi kanan lalu kirinya sekaligus.
     krAO       bayangan sudut: celah dan kaki bangunan digelapkan sekali saat bentuk dibuat (peta kotak, bukan lampu).
   Satuan meter, +z haluan, +y atas. Hasilnya Rakit biasa dengan bahan kiBahan.
   ===================================================================== */
const _kr=[...Array(8)].map(()=>new THREE.Vector3());
function krGeo(P,N,I){const J=[];for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,X=P[b]-P[a],Y=P[b+1]-P[a+1],Z=P[b+2]-P[a+2],x=P[c]-P[a],y=P[c+1]-P[a+1],z=P[c+2]-P[a+2],d=(Y*z-Z*y)*(N[a]+N[b]+N[c])+(Z*x-X*z)*(N[a+1]+N[b+1]+N[c+1])+(X*y-Y*x)*(N[a+2]+N[b+2]+N[c+2]);d<0?J.push(I[i],I[i+2],I[i+1]):J.push(I[i],I[i+1],I[i+2])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(J);return g}
// lengkung halus lewat angka-angka: T = [[u, nilai...], ...]
const krLengkung=T=>u=>{let i=0;while(i<T.length-2&&u>T[i+1][0])i++;const A=T[i],B=T[i+1],h=B[0]-A[0],t=Math.max(0,Math.min(1,(u-A[0])/h)),P=T[i-1]||A,Q=T[i+2]||B,o=[];for(let k=1;k<A.length;k++){const m0=(B[k]-P[k])/((B[0]-P[0])||1)*h,m1=(Q[k]-A[k])/((Q[0]-A[0])||1)*h,t2=t*t,t3=t2*t;o.push((2*t3-3*t2+1)*A[k]+(t3-2*t2+t)*m0+(3*t2-2*t3)*B[k]+(t3-t2)*m1)}return o};
function krBadan(cincin){const M=new Map(),C=u=>{const k=Math.round(u*1e5);let r=M.get(k);if(!r)M.set(k,r=cincin(u));return r},n=C(0).length-1,B={n,C};
 B.S=(j,u,v,o)=>{const r=C(u),a=r[j],b=r[j+1];return(o||new THREE.Vector3()).set(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v,a[2]+(b[2]-a[2])*v)};
 B.pusat=(u,o)=>{const r=C(u);o.set(0,0,0);r.forEach(p=>{o.x+=p[0];o.y+=p[1];o.z+=p[2]});return o.multiplyScalar(1/r.length)};
 // arah luar kulit
 B.N=(j,u,v,o)=>{const e=2e-3,a=B.S(j,Math.min(1,u+e),v,_kr[0]).sub(B.S(j,Math.max(0,u-e),v,_kr[1])),b=B.S(j,u,1,_kr[2]).sub(B.S(j,u,0,_kr[1]));o.crossVectors(a,b).normalize();if(B.luar)B.luar(j,u,v,_kr[3]);else _kr[3].copy(B.S(j,u,.5,_kr[1])).sub(B.pusat(u,_kr[4]));if(o.dot(_kr[3])<0)o.negate();return o};
 B.L=(j,u0,u1,v=.5)=>{let l=0;const m=8;for(let i=0;i<m;i++)l+=B.S(j,u0+(u1-u0)*i/m,v,_kr[5]).distanceTo(B.S(j,u0+(u1-u0)*(i+1)/m,v,_kr[6]));return l};
 return B}
const krWarna=w=>typeof w==='number'?hexC(w):w;
function krDasar(R,B,nu,w,L){(L||[...Array(B.n).keys()]).forEach(j=>{const P=[],N=[],I=[],p=new THREE.Vector3(),n=new THREE.Vector3();for(let i=0;i<=nu;i++)for(let k=0;k<2;k++){B.S(j,i/nu,k,p);B.N(j,i/nu,k,n);P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z)}for(let i=0;i<nu;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}R.ta(krGeo(P,N,I),w)})}
// satu pelat tebal t dengan tepi miring b, mengikuti kulit
function krPelat(R,B,j,u0,u1,v0,v1,o={}){const t=o.t??.8,b=Math.min(o.b??t*.8,t),nu=o.nu||1,nv=1,g=(o.g??.22),L=B.L(j,u0,u1,(v0+v1)/2)||1,W=B.S(j,(u0+u1)/2,v0,_kr[5]).distanceTo(B.S(j,(u0+u1)/2,v1,_kr[6]))||1;if(L<g*3||W<g*3)return;
 const gu=g/L*(u1-u0),gv=g/W*(v1-v0),bu=b/L*(u1-u0),bv=b/W*(v1-v0),A=[u0+gu,u1-gu,v0+gv,v1-gv],D=[A[0]+bu,A[1]-bu,A[2]+bv,A[3]-bv];if(D[1]<=D[0]||D[3]<=D[2])return;
 const P=[],N=[],I=[],p=new THREE.Vector3(),n=new THREE.Vector3(),q=(u,v,h,a)=>{B.S(j,u,v,p);B.N(j,u,v,n);P.push(p.x+n.x*h,p.y+n.y*h,p.z+n.z*h);if(a)n.multiplyScalar(.7).addScaledVector(a,.72).normalize();N.push(n.x,n.y,n.z);return P.length/3-1};
 const m0=[];for(let i=0;i<=nu;i++)for(let k=0;k<=nv;k++)m0.push(q(D[0]+(D[1]-D[0])*i/nu,D[2]+(D[3]-D[2])*k/nv,t));for(let i=0;i<nu;i++)for(let k=0;k<nv;k++){const a=i*(nv+1)+k;I.push(m0[a],m0[a+1],m0[a+nv+1],m0[a+1],m0[a+nv+2],m0[a+nv+1])}
 // empat sisi miring
 const um=(u0+u1)/2,vm=(v0+v1)/2,du=B.S(j,u1,vm).sub(B.S(j,u0,vm)).normalize(),dv=B.S(j,um,v1).sub(B.S(j,um,v0)).normalize(),sisi=(f,a,k)=>{const o0=[];for(let i=0;i<=k;i++){const[x,y,X,Y]=f(i/k);o0.push([q(x,y,-.15,a),q(X,Y,t,a)])}for(let i=0;i<k;i++)I.push(o0[i][0],o0[i+1][0],o0[i][1],o0[i+1][0],o0[i+1][1],o0[i][1])};
 const mm=(a,b,x)=>a+(b-a)*x;sisi(x=>[mm(A[0],A[1],x),A[2],mm(D[0],D[1],x),D[2]],dv.clone().negate(),nu);sisi(x=>[mm(A[0],A[1],x),A[3],mm(D[0],D[1],x),D[3]],dv,nu);sisi(x=>[A[0],mm(A[2],A[3],x),D[0],mm(D[2],D[3],x)],du.clone().negate(),1);sisi(x=>[A[1],mm(A[2],A[3],x),D[1],mm(D[2],D[3],x)],du,1);
 R.ta(krGeo(P,N,I),o.w)}
// deretan pelat acak di bidang j. o: u:[a,b], v:[a,b], len:[pendek,panjang], t:[tipis,tebal], w:(r,u,p)=>warna atau null (dilewati), r acak
function krPanel(R,B,j,o){const r=o.r,[ua,ub]=o.u||[0,1],[va,vb]=o.v||[0,1],L=B.L(j,ua,ub),p=new THREE.Vector3();let u=ua;while(u<ub-1e-4){let l=(o.len[0]+(o.len[1]-o.len[0])*r())/L*(ub-ua);if(u+l*1.55>ub)l=ub-u;const u1=Math.min(ub,u+l),W=o.w(r,(u+u1)/2,B.S(j,(u+u1)/2,(va+vb)/2,p));if(W!==null){const nu=Math.max(1,Math.min(6,Math.round(B.L(j,u,u1)*(o.halus||.05)))),t=o.t[0]+(o.t[1]-o.t[0])*r();
   if(o.belah&&r()<o.belah&&W.length!==1){const s=.35+.3*r(),vm=va+(vb-va)*s,um=u+(u1-u)*(.4+.25*r());krPelat(R,B,j,u,um,va,vb,{t,w:W,nu,g:o.g});krPelat(R,B,j,um,u1,va,vm,{t:t*.7,w:o.w(r,um,p)||W,nu,g:o.g});krPelat(R,B,j,um,u1,vm,vb,{t:t*1.15,w:o.w(r,um,p)||W,nu,g:o.g})}
   else krPelat(R,B,j,u,u1,va,vb,{t,w:W,nu,g:o.g})}else o.isi&&o.isi(u,u1);u=u1}}
// menaruh perkakas: y = keluar dari kulit, z = arah haluan
function krTempel(R,B,j,u,v,f,h=0){const y=B.N(j,u,v,new THREE.Vector3()),p=B.S(j,u,v,new THREE.Vector3()).addScaledVector(y,h),z=B.S(j,Math.min(1,u+4e-3),v,new THREE.Vector3()).sub(B.S(j,Math.max(0,u-4e-3),v,_kr[1])).normalize(),x=new THREE.Vector3().crossVectors(y,z).normalize();z.crossVectors(x,y);const a=R.akar;R.akar=a.clone().multiply(new THREE.Matrix4().makeBasis(x,y,z).setPosition(p));f(R);R.akar=a}
const krKotak=(w,h,d)=>gget(`kk${w},${h},${d}`,()=>new THREE.BoxGeometry(w,h,d)),krMuka=gget('krmuka',()=>new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2));
// jendela menyala: sebagian padam, warnanya hangat atau sejuk
function krJendela(R,B,j,u0,u1,v,o){const L=B.L(j,u0,u1,v),n=Math.floor(L/o.jarak),r=o.r;for(let i=0;i<n;i++){const k=r();if(k<.16)continue;const u=u0+(u1-u0)*(i+.5)/n,w=k<.34?[.05,.09,.13]:k<.8?[1,.84,.56]:[.68,.95,1];krTempel(R,B,j,u,v,q=>q.ta(krMuka,w,[0,0,0],[0,0,0],[o.t||.9,1,o.p||1.5],{g:k<.34?0:.75+.25*r()}),o.h??.12)}}
// rincian kecil di atas kulit: tutup palka, kisi, kotak, alur; n buah tersebar acak
function krRinci(R,B,j,o){const r=o.r,[a,b]=o.u||[0,1],[c,d]=o.v||[.1,.9];for(let i=0;i<o.n;i++){const u=a+(b-a)*r(),v=c+(d-c)*r(),k=r(),s=(o.s||1)*(.7+r()*.8),w=o.w[r()*o.w.length|0],g=o.gelap||0x1a1f26;krTempel(R,B,j,u,v,q=>{
  if(k<.3){q.ta(krKotak(1.5,.24,2.2),w,[0,.1,0],[0,0,0],s);q.ta(krKotak(1.1,.1,.18),g,[0,.24,.5],[0,0,0],s);q.ta(krKotak(1.1,.1,.18),g,[0,.24,-.5],[0,0,0],s)}
  else if(k<.52){q.ta(krKotak(1.7,.16,3),g,[0,.06,0],[0,0,0],s);for(let n=0;n<4;n++)q.ta(krKotak(1.6,.2,.34),w,[0,.14*s,(-1.05+n*.7)*s],[0,0,0],s)}
  else if(k<.7)q.ta(krKotak(.24,.14,5+r()*7),g,[0,.05,0]);
  else if(k<.84){q.ta(krKotak(1.1,.7,1.6),w,[0,.3,0],[0,0,0],s);q.ta(krKotak(.5,.3,.5),g,[0,.8*s,.2],[0,0,0],s)}
  else if(k<.93)q.ta(cylG(.62,.72,.34,10),w,[0,.15,0],[0,0,0],s);
  else q.ta(krKotak(.3,.2,1.1),k<.965?[1,.62,.2]:[.6,.9,1],[0,.1,0],[0,0,0],s,{g:1})},o.h||0)}}
function krCermin(R,f){f(R,1);const a=R.akar;R.akar=new THREE.Matrix4().makeScale(-1,1,1).multiply(a);f(R,-1);R.akar=a}
// tulisan mengikuti kulit: potongan gambar uv [x0,y0,x1,y1] (0..1, y dari atas). T = penampung bentuk
function krStiker(T,B,j,u0,u1,v0,v1,uv,s=1,h=1.4){const n=8,p=new THREE.Vector3(),q=new THREE.Vector3(),o=T.p.length/3;for(let i=0;i<=n;i++)for(let k=0;k<2;k++){const u=u0+(u1-u0)*i/n,v=k?v1:v0;B.S(j,u,v,p);B.N(j,u,v,q);p.addScaledVector(q,h);T.p.push(p.x*s,p.y,p.z);T.n.push(q.x*s,q.y,q.z);const x=s>0?1-i/n:i/n;T.u.push(uv[0]+(uv[2]-uv[0])*x,1-(k?uv[3]:uv[1]))}for(let i=0;i<n;i++){const a=o+i*2;T.i.push(a,a+1,a+2,a+1,a+3,a+2)}}
function krStikerG(T){const g=krGeo(T.p,T.n,T.i);g.setAttribute('uv',new THREE.Float32BufferAttribute(T.u,2));return g}
function krAO(g,s=4,k=1){const P=g.attributes.position.array,N=g.attributes.normal.array,C=g.attributes.color.array,G=g.attributes.aG.array,I=g.index.array,S=new Set(),q=(x,y,z)=>(Math.floor(x/s)+512)*1048576+(Math.floor(y/s)+512)*1024+Math.floor(z/s)+512;
 for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,L=Math.max(Math.abs(P[a]-P[b]),Math.abs(P[a+1]-P[b+1]),Math.abs(P[a+2]-P[b+2]),Math.abs(P[a]-P[c]),Math.abs(P[a+1]-P[c+1]),Math.abs(P[a+2]-P[c+2])),n=Math.min(12,Math.ceil(L/s));for(let x=0;x<=n;x++)for(let y=0;y<=n-x;y++){const u=n?x/n:.33,v=n?y/n:.33,w=1-u-v;S.add(q(P[a]*u+P[b]*v+P[c]*w,P[a+1]*u+P[b+1]*v+P[c+1]*w,P[a+2]*u+P[b+2]*v+P[c+2]*w))}}
 const A=[[1,0,0],[0,1,0],[0,0,1],[.58,.58,.58],[-.58,.58,.58],[.58,-.58,.58],[.58,.58,-.58]],D=[1.6,2.8,4.4,6.6],W=[.36,.27,.21,.16];
 for(let i=0;i<P.length;i+=3){if(G[i/3]>.3)continue;const x=P[i]+N[i]*s*1.25,y=P[i+1]+N[i+1]*s*1.25,z=P[i+2]+N[i+2]*s*1.25;let o=0,m=0;for(const d of A)for(const e of[1,-1]){const c=(d[0]*N[i]+d[1]*N[i+1]+d[2]*N[i+2])*e;if(c<.12)continue;m+=c;for(let k=0;k<4;k++){const l=D[k]*s;if(S.has(q(x+d[0]*e*l,y+d[1]*e*l,z+d[2]*e*l))){o+=c*(1.25-k*.28);break}}}
  const a=1-Math.min(.72,o/(m||1)*.8)*k;C[i]*=a;C[i+1]*=a;C[i+2]*=a}
 return g}
// bangunan bersudut: garis dasar P = [[x,z],...] cembung; L = lapisan [masuk, y, warna, pendar] dari bawah ke atas (masuk = jarak ke dalam dari garis dasar)
const krKotakP=(x0,x1,z0,z1,c=[0,0,0,0])=>{const[a,b,d,e]=typeof c==='number'?[c,c,c,c]:c,o=[];a?o.push([x0,z0+a],[x0+a,z0]):o.push([x0,z0]);b?o.push([x1-b,z0],[x1,z0+b]):o.push([x1,z0]);d?o.push([x1,z1-d],[x1-d,z1]):o.push([x1,z1]);e?o.push([x0+e,z1],[x0,z1-e]):o.push([x0,z1]);return o};
const krMasuk=(P,d)=>{if(!d)return P;const n=P.length,cx=P.reduce((s,p)=>s+p[0],0)/n,cz=P.reduce((s,p)=>s+p[1],0)/n,G=P.map((p,i)=>{const q=P[(i+1)%n];let a=q[1]-p[1],b=p[0]-q[0];const l=Math.hypot(a,b)||1;a/=l;b/=l;if(a*(p[0]-cx)+b*(p[1]-cz)<0){a=-a;b=-b}return[a,b,a*p[0]+b*p[1]-d]});return P.map((p,i)=>{const A=G[(i+n-1)%n],B=G[i],D=A[0]*B[1]-A[1]*B[0];return Math.abs(D)<1e-4?[p[0]-B[0]*d,p[1]-B[1]*d]:[(A[2]*B[1]-A[1]*B[2])/D,(A[0]*B[2]-A[2]*B[0])/D]})};
function krTumpuk(R,P,L,o={}){const n=P.length,V=L.map(l=>krMasuk(P,l[0])),cx=P.reduce((s,p)=>s+p[0],0)/n,cz=P.reduce((s,p)=>s+p[1],0)/n;
 for(let k=1;k<L.length;k++){const A=V[k-1],B=V[k],y0=L[k-1][1],y1=L[k][1],w=L[k][2];if(w===undefined)continue;const Q=[],N=[],I=[];for(let i=0;i<n;i++){const a=A[i],b=A[(i+1)%n],c=B[(i+1)%n],d=B[i];_kr[0].set(b[0]-a[0]||1e-6,0,b[1]-a[1]);_kr[1].set((d[0]+c[0]-a[0]-b[0])/2,y1-y0,(d[1]+c[1]-a[1]-b[1])/2);const e=_kr[2].crossVectors(_kr[0],_kr[1]).normalize(),dl=L[k][0]-L[k-1][0],X=(a[0]+b[0])/2-cx,Z=(a[1]+b[1])/2-cz;/* lapisan yang masuk ke dalam menghadap atas atau bawah, sisanya keluar */
   const s=Math.abs(y1-y0)<1e-3?(dl>0?e.y>0?1:-1:e.y>0?-1:1)*(o.lantai||1):e.x*X+e.z*Z>0?1:-1;e.multiplyScalar(s);const q=Q.length/3;Q.push(a[0],y0,a[1],b[0],y0,b[1],c[0],y1,c[1],d[0],y1,d[1]);for(let j=0;j<4;j++)N.push(e.x,e.y,e.z);I.push(q,q+1,q+2,q,q+2,q+3)}
  R.ta(krGeo(Q,N,I),w,[0,0,0],[0,0,0],1,{g:L[k][3]||0})}
 const tt=(P_,y,s,w)=>{const Q=[],N=[],I=[];P_.forEach(p=>{Q.push(p[0],y,p[1]);N.push(0,s,0)});for(let i=1;i<n-1;i++)I.push(0,i,i+1);R.ta(krGeo(Q,N,I),w)};if(o.atap!==null)tt(V[L.length-1],L[L.length-1][1],1,o.atap??L[L.length-1][2]);if(o.alas)tt(V[0],L[0][1],-1,o.alas)}
// lampu jendela di sepanjang dinding bangunan bersudut
function krLampu(R,P,d,y,h,o){const V=krMasuk(P,d),n=V.length,r=o.r;V.forEach((a,i)=>{const b=V[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(o.sisi&&!o.sisi.includes(i)||l<o.jarak*1.2)return;const m=Math.floor((l-.6)/o.jarak),cx=P.reduce((s,p)=>s+p[0],0)/n,cz=P.reduce((s,p)=>s+p[1],0)/n;let nx=(b[1]-a[1])/l,nz=(a[0]-b[0])/l;if(nx*(a[0]-cx)+nz*(a[1]-cz)<0){nx=-nx;nz=-nz}for(let k=0;k<m;k++){const e=r();if(e<(o.padam??.25))continue;const u=(k+.5)/m,w=o.w||(e<.82?[1,.74,.34]:[.62,.9,1]);R.ta(krMuka,w,[a[0]+(b[0]-a[0])*u+nx*.09,y,a[1]+(b[1]-a[1])*u+nz*.09],[Math.PI/2,0,-Math.atan2(nx,nz)],[o.jarak*(o.isi||.62),1,h],{g:.8+.2*r()})}})}
function krTutup(R,B,u,s,w){const r=B.C(u),Q=[],N=[],I=[];let y=0;r.forEach(p=>{y+=p[1]});Q.push(0,y/r.length,r[0][2]);N.push(0,0,s);r.forEach(p=>{Q.push(...p);N.push(0,0,s)});for(let i=1;i<r.length;i++)I.push(0,i,i+1);R.ta(krGeo(Q,N,I),w)}
// api mesin: satu bahan untuk semua kapal ras; o terang, b tarikan (0 biasa, 1 melaju)
const krApiM=(a,b)=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},o:{value:1},a:{value:new THREE.Color(a)},b:{value:new THREE.Color(b)}},vertexShader:'varying vec3 q;varying float f;void main(){q=position;vec3 n=normalize(normalMatrix*normal),e=normalize((modelViewMatrix*vec4(position,1.)).xyz);f=abs(dot(n,e));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t,o;uniform vec3 a,b;varying vec3 q;varying float f;void main(){float z=clamp(-q.z,0.,1.);float k=pow(1.-z,1.7)*(.85+.15*sin(z*26.-t*46.))*pow(f,1.3);vec3 c=mix(a,b,smoothstep(0.,.5,z));c=mix(c,vec3(1.),pow(1.-z,7.)*.8);gl_FragColor=vec4(c*k*o,1.);}'});m.toneMapped=false;return m};
const krApiG=()=>gget('krapi',()=>new THREE.CylinderGeometry(1,.08,1,20,8,true).rotateX(Math.PI/2).translate(0,0,-.5));
