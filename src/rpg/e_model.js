/* =====================================================================
   PEMAHAT MODEL v2.0 — alat pembuat bentuk halus untuk pet & monster.
   Pahat : tubuh organik. Bagian-bagian (bola lonjong, kapsul, kotak)
           dilebur jadi satu kulit mulus, warnanya ikut berbaur, dan
           lekukannya diberi bayangan. Hasilnya satu mesh saja.
   Rakit : bagian keras (mata, cakar, tanduk, logam) digabung satu mesh.
   Bentuk hanya dihitung sekali per jenis, lalu dipakai bersama (gget).
   ===================================================================== */
const hexC=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];
const campur=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];
const halus=(a,b,x)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
const riak=(x,y,z)=>Math.sin(x*1.7+Math.sin(y*2.3+z)*1.3)*Math.sin(y*1.9+Math.sin(z*2.1+x)*1.2)*Math.sin(z*1.8+Math.sin(x*2.2+y)*1.1);// kira-kira -1..1
// urat/retakan: 0 tepat di garis retak, makin besar makin jauh
const retak=(x,y,z)=>Math.abs(Math.sin(x*2.1+Math.sin(y*1.7)*1.4)+Math.sin(y*2.3+Math.sin(z*1.9)*1.3)+Math.sin(z*2.0+Math.sin(x*1.8)*1.5));

class Pahat{
 constructor(sel){this.s=sel;this.P=[];this.rip=null;this.cat=null}
 _(f,c,r,w,o={}){this.P.push({f,c,r,w:w===null?null:hexC(w),k:o.k??0.08,m:o.m?1:0,neg:o.neg?1:0,ak:o.akhir?1:0,g:o.g||0,so:o.so||0.03});return this}
 // bola lonjong; o.rot=[x,y,z] memutar, o.m mencerminkan kiri-kanan, o.neg memotong, o.akhir ditambahkan setelah pemotongan
 el(x,y,z,a,b,c,w,o={}){const R=o.rot?new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...o.rot)).invert().elements:null,mn=Math.min(a,b,c);
  return this._((px,py,pz)=>{let X=px-x,Y=py-y,Z=pz-z;if(R){const u=R[0]*X+R[4]*Y+R[8]*Z,v=R[1]*X+R[5]*Y+R[9]*Z;Z=R[2]*X+R[6]*Y+R[10]*Z;X=u;Y=v}
   const i=X/a,j=Y/b,l=Z/c,k0=Math.sqrt(i*i+j*j+l*l),p=i/a,q=j/b,r=l/c,k1=Math.sqrt(p*p+q*q+r*r);return k1<1e-5?-mn:k0*(k0-1)/k1},[x,y,z],Math.max(a,b,c),w,o)}
 // kapsul meruncing dari A (jari-jari r1) ke B (r2)
 ka(A,B,r1,r2,w,o={}){const[ax,ay,az]=A,bx=B[0]-ax,by=B[1]-ay,bz=B[2]-az,L=bx*bx+by*by+bz*bz||1e-9;
  return this._((x,y,z)=>{const X=x-ax,Y=y-ay,Z=z-az;let t=(X*bx+Y*by+Z*bz)/L;t=t<0?0:t>1?1:t;const i=X-bx*t,j=Y-by*t,k=Z-bz*t;return Math.sqrt(i*i+j*j+k*k)-(r1+(r2-r1)*t)},[ax+bx/2,ay+by/2,az+bz/2],Math.sqrt(L)/2+Math.max(r1,r2),w,o)}
 // rantai kapsul: titik [x,y,z,r]
 ra(T,w,o){for(let i=1;i<T.length;i++)this.ka(T[i-1],T[i],T[i-1][3],T[i][3],w,o);return this}
 // kotak bersudut bulat
 ko(x,y,z,a,b,c,r,w,o={}){return this._((px,py,pz)=>{const i=Math.abs(px-x)-a+r,j=Math.abs(py-y)-b+r,k=Math.abs(pz-z)-c+r,p=Math.max(i,0),q=Math.max(j,0),s=Math.max(k,0);return Math.sqrt(p*p+q*q+s*s)+Math.min(Math.max(i,j,k),0)-r},[x,y,z],Math.hypot(a,b,c),w,o)}
 nilai(A,x,y,z){let d=1e3;for(let i=0;i<A.length;i++){const p=A[i],e=p.f(p.m&&x<0?-x:x,y,z),k=p.k;if(p.neg){const h=Math.max(k-Math.abs(d+e),0)/k;d=Math.max(d,-e)+h*h*k*0.25}else{const h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k*0.25}}
  return this.rip?d+this.rip(x,y,z):d}
 jadi(){const s=this.s,P=[...this.P.filter(p=>!p.neg&&!p.ak),...this.P.filter(p=>p.neg),...this.P.filter(p=>p.ak)],lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
  P.forEach(p=>{if(p.neg)return;for(let a=0;a<3;a++){const c=p.c[a],r=p.r+p.k*0.3;lo[a]=Math.min(lo[a],c-r);hi[a]=Math.max(hi[a],c+r);if(p.m&&!a){lo[0]=Math.min(lo[0],-c-r);hi[0]=Math.max(hi[0],-c+r)}}});
  const N=[0,1,2].map(a=>{lo[a]-=s*2;return Math.ceil((hi[a]+s*2-lo[a])/s)+1}),[nx,ny,nz]=N,xy=nx*ny,F=new Float32Array(xy*nz),Q=4,bx=Math.ceil(nx/Q),by=Math.ceil(ny/Q),akt=new Array(bx*by*Math.ceil(nz/Q)),hd=s*Q*0.87;
  // medan jarak dihitung per balok; balok yang jauh dari kulit dilewati
  for(let k=0,q=0;k<nz;k+=Q)for(let j=0;j<ny;j+=Q)for(let i=0;i<nx;i+=Q,q++){const cx=lo[0]+(i+1.5)*s,cy=lo[1]+(j+1.5)*s,cz=lo[2]+(k+1.5)*s,d=this.nilai(P,cx,cy,cz),jauh=Math.abs(d)>hd*1.5+0.04;let A=null;
   if(!jauh){let mn=1e9;const e=P.map(p=>{const v=p.f(p.m&&cx<0?-cx:cx,cy,cz);if(!p.neg&&v<mn)mn=v;return v});A=akt[q]=P.filter((p,n)=>p.neg?e[n]<hd*3+p.k:e[n]<Math.max(mn,0)+hd*3+p.k*1.5)}
   for(let c=k;c<Math.min(k+Q,nz);c++)for(let b=j;b<Math.min(j+Q,ny);b++)for(let a=i;a<Math.min(i+Q,nx);a++)F[a+b*nx+c*xy]=jauh?d:this.nilai(A,lo[0]+a*s,lo[1]+b*s,lo[2]+c*s)}
  const V=[],ix=new Int32Array(xy*nz).fill(-1),pos=[],nor=[],col=[],gl=[],id=[],e=s*0.35;
  const sudut=[0,1,nx,nx+1,xy,xy+1,xy+nx,xy+nx+1],rusuk=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const o=i+j*nx+k*xy;let mk=0;for(let c=0;c<8;c++)if(F[o+sudut[c]]<0)mk|=1<<c;if(!mk||mk===255)continue;
   let x=0,y=0,z=0,n=0;for(const[a,b]of rusuk){if((mk>>a&1)===(mk>>b&1))continue;const u=F[o+sudut[a]],t=u/(u-F[o+sudut[b]]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;n++}
   x=lo[0]+(i+x/n)*s;y=lo[1]+(j+y/n)*s;z=lo[2]+(k+z/n)*s;const A=akt[(i/Q|0)+(j/Q|0)*bx+(k/Q|0)*bx*by]||P;
   // arah kulit dari empat contoh (limas), lalu titik digeser tepat ke permukaan
   const v1=this.nilai(A,x+e,y-e,z-e),v2=this.nilai(A,x-e,y-e,z+e),v3=this.nilai(A,x-e,y+e,z-e),v4=this.nilai(A,x+e,y+e,z+e);let gx=v1-v2-v3+v4,gy=v3-v1-v2+v4,gz=v2-v1-v3+v4;const gl_=Math.hypot(gx,gy,gz)||1;gx/=gl_;gy/=gl_;gz/=gl_;
   {const d=Math.max(-s*0.5,Math.min(s*0.5,(v1+v2+v3+v4)/4));x-=gx*d;y-=gy*d;z-=gz*d}
   // warna: berbaur menurut kedekatan tiap bagian
   let mn=1e9,r=0,g=0,b=0,w=0,G=0;const D=A.map(p=>{const v=p.f(p.m&&x<0?-x:x,y,z);if(!p.neg&&p.w&&v<mn)mn=v;return v});
   A.forEach((p,n)=>{if(!p.w||p.neg)return;const u=Math.exp(-(D[n]-mn)/p.so);r+=p.w[0]*u;g+=p.w[1]*u;b+=p.w[2]*u;G+=p.g*u;w+=u});let C=[r/w,g/w,b/w,G/w];
   A.forEach((p,n)=>{if(!p.neg||!p.w)return;const u=1-halus(s*0.1,s*0.9,D[n]);if(u>0)C=[...campur(C,p.w,u),C[3]+(p.g-C[3])*u]});
   if(this.cat)C=this.cat(x,y,z,C,gx,gy,gz)||C;
   const h=s*3.2,ao=0.6+0.4*Math.min(1,Math.max(0,this.nilai(A,x+gx*h,y+gy*h,z+gz*h)/h)),q=ao+(1-ao)*(C[3]||0);
   ix[o]=pos.length/3;pos.push(x,y,z);nor.push(gx,gy,gz);col.push(C[0]*q,C[1]*q,C[2]*q);gl.push(C[3]||0)}
  const sisi=(a,b,c,d,balik)=>{if(a<0||b<0||c<0||d<0)return;balik?id.push(a,c,b,a,d,c):id.push(a,b,c,a,c,d)};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=i+j*nx+k*xy,v=F[o]<0;
   if(v!==F[o+1]<0)sisi(ix[o-nx-xy],ix[o-xy],ix[o],ix[o-nx],!v);if(v!==F[o+nx]<0)sisi(ix[o-1-xy],ix[o-1],ix[o],ix[o-xy],!v);if(v!==F[o+xy]<0)sisi(ix[o-1-nx],ix[o-nx],ix[o],ix[o-1],!v)}
  return jadiG(pos,nor,col,gl,id)}
}
function jadiG(pos,nor,col,gl,id){const g=new THREE.BufferGeometry(),f=(a,n)=>new THREE.BufferAttribute(new Float32Array(a),n);g.setAttribute('position',f(pos,3));g.setAttribute('normal',f(nor,3));g.setAttribute('color',f(col,3));g.setAttribute('aG',f(gl,1));g.setIndex(pos.length/3>65535?new THREE.BufferAttribute(new Uint32Array(id),1):new THREE.BufferAttribute(new Uint16Array(id),1));return g}

/* ---------- rakitan bagian keras ---------- */
class Rakit{
 constructor(){this.p=[];this.n=[];this.c=[];this.g=[];this.i=[];this.akar=new THREE.Matrix4()}
 // w: warna hex, [r,g,b], atau fungsi (x,y,z,i)=>[r,g,b] menurut posisi asli; o.g = pendar 0..1; o.m = kembarkan cermin
 ta(geo,w,p=[0,0,0],r=[0,0,0],s=[1,1,1],o={}){if(typeof s==='number')s=[s,s,s];const M=new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),new THREE.Vector3(...s)).premultiply(this.akar);
  this._(geo,w,M,o.g||0);if(o.m)this._(geo,w,new THREE.Matrix4().makeScale(-1,1,1).multiply(M),o.g||0);return this}
 _(geo,w,M,G){const a=geo.attributes.position,b=geo.attributes.normal,N=new THREE.Matrix3().getNormalMatrix(M),v=new THREE.Vector3(),o=this.p.length/3,balik=M.determinant()<0,cc=typeof w==='function'?null:Array.isArray(w)?w:hexC(w),gc=geo.attributes.color,ga=geo.attributes.aG,wk=skalaW(gc);
  for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);const c=w===null&&gc?[gc.getX(i)*wk,gc.getY(i)*wk,gc.getZ(i)*wk]:cc||w(v.x,v.y,v.z,i);v.applyMatrix4(M);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(b,i).applyMatrix3(N).normalize();this.n.push(v.x,v.y,v.z);this.c.push(c[0],c[1],c[2]);this.g.push(ga&&w===null?ga.getX(i):c[3]??G)}
  const I=geo.index,n=I?I.count:a.count;for(let i=0;i<n;i+=3){const q=[0,1,2].map(k=>o+(I?I.getX(i+k):i+k));balik?this.i.push(q[0],q[2],q[1]):this.i.push(...q)}}
 // sub-rakitan yang seluruhnya digeser/diputar
 di(p,r,s,f){const a=this.akar;this.akar=a.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...(r||[0,0,0]))),new THREE.Vector3(...(typeof s==='number'?[s,s,s]:s||[1,1,1]))));f(this);this.akar=a;return this}
 jadi(){return jadiG(this.p,this.n,this.c,this.g,this.i)}
}

/* ---------- bentuk dasar ---------- */
// tabung lentur: titik [x,y,z,r], ujung tertutup
function tabung(T,ruas=14,sisi=9){const c=new THREE.CatmullRomCurve3(T.map(t=>new THREE.Vector3(t[0],t[1],t[2]))),fr=c.computeFrenetFrames(ruas,false),pos=[],id=[],n=T.length-1,v=new THREE.Vector3();
 for(let i=0;i<=ruas;i++){const u=i/ruas,q=u*n,a=Math.min(n-1,q|0),r=T[a][3]+(T[a+1][3]-T[a][3])*(q-a);c.getPoint(u,v);for(let j=0;j<sisi;j++){const w=j/sisi*Math.PI*2,A=Math.cos(w)*r,B=Math.sin(w)*r,N=fr.normals[i],K=fr.binormals[i];pos.push(v.x+N.x*A+K.x*B,v.y+N.y*A+K.y*B,v.z+N.z*A+K.z*B)}}
 for(let i=0;i<ruas;i++)for(let j=0;j<sisi;j++){const a=i*sisi+j,b=i*sisi+(j+1)%sisi;id.push(a,b,a+sisi,b,b+sisi,a+sisi)}
 [0,ruas].forEach((i,e)=>{c.getPoint(i/ruas,v);const o=pos.length/3;pos.push(v.x,v.y,v.z);for(let j=0;j<sisi;j++){const a=i*sisi+j,b=i*sisi+(j+1)%sisi;e?id.push(a,b,o):id.push(b,a,o)}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(id);g.computeVertexNormals();return g}
// badan putar dari profil [r,y]
const bubut=(T,n=28)=>{const g=new THREE.LatheGeometry(T.map(t=>new THREE.Vector2(Math.max(t[0],0.0001),t[1])),n);g.computeVertexNormals();
 const N=g.attributes.normal,m=T.length;for(let j=0;j<m;j++){const a=j,b=n*m+j,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}return g};
// profil dengan rusuk tajam: tiap titik digandakan supaya pantulan tidak meleleh
const tajam=T=>{const o=[];T.forEach((t,i)=>{o.push(t);if(i&&i<T.length-1)o.push([t[0],t[1]+(T[i+1][1]>=t[1]?1e-4:-1e-4)])});return o};
// profil dirapatkan supaya gambar label (warna per titik) tetap tajam
const rapat=(T,d)=>{const o=[T[0]];for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/d));for(let k=1;k<=n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}return o};
// kotak bersudut bulat
const kotakB=(w,h,d,r=0.05)=>gget(`kb${w},${h},${d},${r}`,()=>{const n=Math.max(w,h,d)<0.45?4:6,g=new THREE.BoxGeometry(w,h,d,n,n,n),a=g.attributes.position,b=g.attributes.normal,H=[w/2-r,h/2-r,d/2-r],W=[w/2,h/2,d/2],v=[0,0,0],c=[0,0,0];
 for(let i=0;i<a.count;i++){const q=[a.getX(i),a.getY(i),a.getZ(i)];for(let k=0;k<3;k++){const u=Math.abs(q[k])/W[k],s=Math.sign(q[k]),z=u>0.99?W[k]:u>0.6?W[k]-r*0.3:u>0.3?H[k]:0;q[k]=s*z;c[k]=Math.max(-H[k],Math.min(H[k],q[k]));v[k]=q[k]-c[k]}const l=Math.hypot(...v)||1;a.setXYZ(i,c[0]+v[0]/l*r,c[1]+v[1]/l*r,c[2]+v[2]/l*r);b.setXYZ(i,v[0]/l,v[1]/l,v[2]/l)}return g});
// kristal segi enam berujung runcing, bersisi datar
const kristal=gget('kristal',()=>{const g=new THREE.CylinderGeometry(0.62,1,1,6,1).toNonIndexed(),t=new THREE.ConeGeometry(0.62,0.55,6,1).toNonIndexed(),p=[...g.attributes.position.array].map((v,i)=>i%3===1?v+0.5:v),q=[...t.attributes.position.array].map((v,i)=>i%3===1?v+1.275:v);const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(p.concat(q),3));o.computeVertexNormals();return o});
const warnaKristal=(a,b,g0=0.1,g1=0.5)=>{const A=hexC(a),B=hexC(b);return(x,y,z)=>{const u=halus(0,1.5,y);return[...campur(A,B,u),g0+(g1-g0)*u]}};
// tanduk / cakar / gigi melengkung: tumbuh ke atas (+y) lalu melengkung ke belakang (-z)
const tanduk=(L,r,b=0.5,n=10)=>gget(`td${L},${r},${b},${n}`,()=>tabung([[0,0,0,r],[0,L*0.38,-b*L*0.1,r*0.8],[0,L*0.72,-b*L*0.42,r*0.45],[0,L*0.95,-b*L*0.95,r*0.06]],n,8));
const warnaTanduk=(a,b,L)=>{const A=hexC(a),B=hexC(b);return(x,y)=>{const u=halus(0,L,y),c=campur(A,B,u),k=0.88+0.12*Math.sin(y/L*46);return[c[0]*k,c[1]*k,c[2]*k]}};
// daun/bulu pipih dengan tulang tengah: panjang L ke arah +y
const bulu=(L,w,b=0.12)=>gget(`bl${L},${w},${b}`,()=>{const p=[],id=[],n=9;for(let i=0;i<=n;i++){const u=i/n,q=Math.sin(Math.pow(u,0.7)*Math.PI*0.94+0.1)*w*(1-u*0.25);[-1,-0.5,0,0.5,1].forEach(s=>p.push(s*q,u*L-Math.abs(s)*q*0.35,-b*L*u*u-Math.abs(s)*q*0.35))}
 for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*5+j;id.push(a,a+1,a+5,a+1,a+6,a+5)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();return g});
const warnaBulu=(a,b,L,g=0,g1=0)=>{const A=hexC(a),B=hexC(b);return(x,y)=>{const u=halus(0.2*L,L,y+Math.abs(x)*0.8),c=campur(A,B,u),k=Math.abs(x)<1e-4?0.72:1;return[c[0]*k,c[1]*k,c[2]*k,g+(g1-g)*u]}};

/* ---------- mata, gigi, mahkota ---------- */
const CINCIN=[0,0.27,0.4,0.41,0.6,0.8,0.81,0.92,0.93,1.1,1.35,1.65,2.1,2.6,Math.PI];
const bolaMata=gget('bolamata',()=>{const n=18,m=CINCIN.length-1,g=new THREE.SphereGeometry(1,n,m),a=g.attributes.position,b=g.attributes.normal;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const t=CINCIN[j],f=i/n*Math.PI*2,x=Math.sin(t)*Math.cos(f),y=Math.sin(t)*Math.sin(f),z=Math.cos(t),k=j*(n+1)+i;a.setXYZ(k,x,y,z);b.setXYZ(k,x,y,z)}
 const I=g.index.array;for(let i=0;i<I.length;i+=3){const v=[0,1,2].map(k=>new THREE.Vector3().fromBufferAttribute(a,I[i+k])),c=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0]));if(c.dot(v[0].clone().add(v[1]).add(v[2]))<0){const q=I[i+1];I[i+1]=I[i+2];I[i+2]=q}}return g});
const tutupMata=gget('tutupmata',()=>new THREE.SphereGeometry(1.1,16,8,0,Math.PI*2,0,Math.PI/2));
// sepasang mata: o.lid warna kelopak, o.buka 0..1, o.marah miring alis, o.ry menghadap samping, o.sl pupil celah, o.g iris berpendar, o.satu hanya satu mata
function mata(R,x,y,z,r,iris,o={}){const I=hexC(iris),D=campur(I,[0,0,0],0.55),T=campur(I,[1,1,1],0.35),W=hexC(o.putih??0xeef1f6),pp=o.pp||1,w=(X,Y,Z,i)=>{const j=i/19|0,t=CINCIN[j];if(t<=0.4*pp||o.titik&&t<=0.8)return[0.03,0.03,0.05];if(o.sl&&t<0.8&&Math.abs(X)<0.09)return[0.03,0.03,0.05];if(t<=0.8)return[...campur(T,I,halus(-0.5,0.35,Y)),o.g||0];if(t<=0.92)return[...D,(o.g||0)*0.5];const k=1-halus(0.95,1.65,t)*0.25;return[W[0]*k,W[1]*k,W[2]*k,(o.gp||0)]};
 (o.satu?[1]:[1,-1]).forEach(s=>R.di([x*s,y,z],[o.rx||0,(o.ry||0)*s,0],r,q=>{q.ta(bolaMata,w,[0,0,0],[0,0,0],[1,o.ty||1.1,o.tz||0.6]);
  q.ta(sphG(0.16,8,6),0xffffff,[0.32,0.42,(o.tz||0.6)*0.86],[0,0,0],1,{g:0.9});q.ta(sphG(0.08,6,5),0xffffff,[-0.28,-0.34,(o.tz||0.6)*0.92],[0,0,0],1,{g:0.6});
  if(o.lid!==undefined){q.ta(tutupMata,o.lid,[0,0.02,-0.02],[-(o.buka??0.6)*0.62,0,s*(o.marah||0)],[1.02,(o.ty||1.1)*1.02,(o.tz||0.6)*1.06]);if(o.lid2)q.ta(tutupMata,o.lid,[0,-0.02,-0.02],[Math.PI+0.75,0,0],[1.02,(o.ty||1.1)*1.0,(o.tz||0.6)*1.04])}}))}
// deretan gigi melengkung: lebar w, dari kiri ke kanan mengikuti busur
function gigi(R,n,w,y,z,len,o={}){for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,l=len*(o.taring&&(i===0||i===n-1)?1.7:0.8+0.2*Math.cos(u*2)),x=u*w,Z=z-u*u*(o.busur??0.08);R.ta(coneG(len*(o.tebal||0.34),1,7),o.c||0xfffbea,[x,y+(o.atas?-l/2:l/2)+(o.sen||0)*u*u,Z],[o.atas?Math.PI:0,0,0],[1,l,0.8])}}
// mulut menempel di kulit: rongga gelap, lidah, dan bibir sewarna badan
function bibir(R,x,y,z,w,h,c,o={}){R.di([x,y,z],[o.rx||0,0,0],1,q=>{q.ta(sphG(1,22,12),o.dalam||0x2f0a12,[0,0,-0.01],[0,0,0],[w,h,o.tz||0.05],{g:o.g||0});if(o.lidah!==0)q.ta(sphG(1,14,8),0xd94a60,[0,-h*0.45,0.018],[0,0,0],[w*0.55,h*0.42,0.04]);
 q.ta(gget('bbr',()=>new THREE.TorusGeometry(1,0.13,8,30)),c,[0,0,0],[0,0,0],[w*1.02,h*1.04,0.2])})}
function mahkota(R,y,r,n=6,z=0){R.di([0,y,z],null,r,q=>{q.ta(gget('mhk',()=>bubut(tajam([[0.96,-0.02],[1.04,-0.05],[1.12,0.02],[1.1,0.1],[1.02,0.14],[1.05,0.46],[1.13,0.5],[1.13,0.58],[1.04,0.62],[0.96,0.6],[0.93,0.1]]),36)),(X,Y)=>Y>0.13&&Y<0.47?[0.83,0.6,0.12]:[1,0.8,0.25]);
 q.ta(sphG(0.95,18,8),0x9f1239,[0,0.42,0],[0,0,0],[1,0.5,1]);
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2+Math.PI/2,c=Math.cos(a),s=Math.sin(a),b=a+Math.PI/n,W=[0xef4444,0x22d3ee,0xa855f7,0x4ade80][i%4];q.ta(gget('mhkd',()=>tabung([[0,0,0,0.24],[0,0.3,0,0.2],[0,0.62,0,0.1],[0,0.86,0,0.03]],8,8)),0xf5bd2e,[c*1.03,0.55,s*1.03],[0,-a,-0.16],[0.42,1,1.25]);q.ta(sphG(0.1,10,8),0xffe48a,[c*1.17,1.44,s*1.17]);
  q.ta(gget('oct',()=>new THREE.OctahedronGeometry(1,0)),W,[c*1.09,0.31,s*1.09],[0,-a,0],[0.07,0.15,0.13],{g:0.35});q.ta(sphG(0.06,8,6),0xfff4c4,[Math.cos(b)*1.09,0.31,Math.sin(b)*1.09])}})}

/* ---------- bahan ---------- */
const POLA={
 sisik:()=>ptex('p-sisik',128,128,(g,w,h)=>{g.fillStyle='#555';g.fillRect(0,0,w,h);for(let r=8;r>=-1;r--)for(let c=-1;c<5;c++){const x=c*32+(r%2?16:0),y=r*16,q=g.createRadialGradient(x+16,y+6,2,x+16,y+4,21);q.addColorStop(0,'#fff');q.addColorStop(.6,'#c8c8c8');q.addColorStop(.9,'#777');q.addColorStop(1,'#444');g.fillStyle=q;g.beginPath();g.ellipse(x+16,y+4,16,20,0,0,7);g.fill()}}),
 bulu:()=>ptex('p-bulu',128,128,(g,w,h)=>{g.fillStyle='#999';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const x=Math.random()*w,y=Math.random()*h,v=70+Math.random()*185|0,l=10+Math.random()*16,d=(Math.random()-.5)*7;g.strokeStyle=`rgba(${v},${v},${v},.55)`;g.lineWidth=.8+Math.random()*1.4;[-1,0].forEach(a=>{g.beginPath();g.moveTo(x,y+a*h);g.quadraticCurveTo(x+d,y+l*.5+a*h,x+d*1.6,y+l+a*h);g.stroke()})}}),
 batu:()=>ptex('p-batu',128,128,(g,w,h)=>{g.fillStyle='#aaa';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){const v=90+Math.random()*165|0,r=2+Math.random()*9,x=Math.random()*w,y=Math.random()*h;g.fillStyle=`rgba(${v},${v},${v},.35)`;for(const a of[-w,0,w])for(const b of[-h,0,h]){g.beginPath();g.ellipse(x+a,y+b,r,r*.7,i,0,7);g.fill()}}noise(g,w,h,.25,700)}),
 busa:()=>ptex('p-busa',128,128,(g,w,h)=>{g.fillStyle='#666';g.fillRect(0,0,w,h);for(let r=0;r<9;r++)for(let c=0;c<8;c++){const x=c*16+(r%2)*8,y=r*14.2;for(const a of[-w,0,w]){const q=g.createRadialGradient(x+a,y,0,x+a,y,9);q.addColorStop(0,'#fff');q.addColorStop(.75,'#ccc');q.addColorStop(1,'rgba(90,90,90,0)');g.fillStyle=q;g.beginPath();g.arc(x+a,y,9,0,7);g.fill()}}})};
// o: pola, sk (skala pola), tb (timbul), ku (kuat warna pola), rim, sh, sp, op, dua (dua sisi)
function kulit(o={}){const m=new THREE.MeshPhongMaterial({vertexColors:true,specular:o.sp??0x2a2a2a,shininess:o.sh??28,transparent:!!o.op,opacity:o.op||1,side:o.dua?THREE.DoubleSide:THREE.FrontSide}),pola=o.pola||'',rim=o.rim??0.35;m.extensions={derivatives:true};
 m.onBeforeCompile=s=>{if(pola)s.uniforms.uPola={value:POLA[pola]()};s.uniforms.uK={value:new THREE.Vector4(o.sk||2.2,o.tb??0.012,o.ku??0.35,rim)};
  s.vertexShader='attribute float aG;varying float vGl;varying vec3 vPa,vNa;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=aG;vPa=position;vNa=normal;');
  s.fragmentShader='varying float vGl;varying vec3 vPa,vNa;uniform vec4 uK;\n'+(pola?'uniform sampler2D uPola;\n':'')+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+(pola?`vec3 wP=pow(abs(normalize(vNa)),vec3(4.));wP/=wP.x+wP.y+wP.z;
float hP=texture2D(uPola,vPa.zy*uK.x).r*wP.x+texture2D(uPola,vPa.xz*uK.x).r*wP.y+texture2D(uPola,vPa.xy*uK.x).r*wP.z;
vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),r1=cross(sY,normal),r2=cross(normal,sX);float dP=dot(sX,r1);
normal=normalize(abs(dP)*normal-sign(dP)*uK.y*(dFdx(hP)*r1+dFdy(hP)*r2));diffuseColor.rgb*=1.+uK.z*(hP-.62);`:'')+`diffuseColor.rgb*=1.-.85*vGl;
float rP=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*uK.w;totalEmissiveRadiance+=vColor*(vGl+rP);`)};
 m.customProgramCacheKey=()=>'kulit-'+pola;return m}
const keras=(o={})=>kulit(Object.assign({sp:0x8a8a8a,sh:70,rim:0.25},o));
// pasang: bentuk disimpan per kunci supaya semua monster sejenis memakai data yang sama
// Tiap bentuk punya versi rinci (dekat) dan versi ringan (jauh). Yang rinci baru dihitung saat dibutuhkan.
function duaRinci(par,mat,ringan,rinci){const o=new THREE.Mesh(RINCI?rinci():ringan(),mat);o.castShadow=true;o.userData.dk=RINCI;o.userData.rinci=rinci;o.userData.ringan=ringan;par.add(o);return o}
let RINCI=true;
function kul(par,kunci,sel,mat,f){const b=k=>()=>gget('K'+k+':'+kunci,()=>{const S=new Pahat(sel*k);f(S);return S.jadi()});return duaRinci(par,mat,b(2),b(1))}
const NSL={};// kunci bagian -> daftar mulut pendorong {m: matriks setempat, c: warna semburan}
function ker(par,kunci,mat,f){const b=()=>gget('R:'+kunci,()=>{const R=new Rakit();f(R);NSL[kunci]=R.ns||[];return R.jadi()});par.userData.nsk=kunci;/* mulut pendorong di bagian ini, lihat nosel() */return duaRinci(par,mat,()=>gget('r:'+kunci,()=>ringkas(b(),0.07)),b)}
// sederhanakan bentuk: titik yang berdekatan (dan searah) disatukan
// warna yang sudah dipadatkan mode hemat (padatkan) berisi 0-255: kalikan dengan ini saat dibaca lewat getX
const skalaW=C=>C&&C.normalized?1/(C.array instanceof Uint16Array?65535:255):1;
function ringkas(g,s){const P=g.attributes.position,N=g.attributes.normal,C=g.attributes.color,G=g.attributes.aG,I=g.index,M=new Map(),to=[],a=[];
 const wk=skalaW(C);
 for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/s)+','+Math.round(P.getY(i)/s)+','+Math.round(P.getZ(i)/s)+','+(C.getX(i)*wk*3|0)+(C.getY(i)*wk*3|0)+(C.getZ(i)*wk*3|0);let j=M.get(k);if(j===undefined){j=a.length;M.set(k,j);a.push([0,0,0,0,0,0,0,0,0,0,0])}to.push(j);const q=a[j];q[0]+=P.getX(i);q[1]+=P.getY(i);q[2]+=P.getZ(i);q[3]+=N.getX(i);q[4]+=N.getY(i);q[5]+=N.getZ(i);q[6]+=C.getX(i)*wk;q[7]+=C.getY(i)*wk;q[8]+=C.getZ(i)*wk;q[9]+=G.getX(i);q[10]++}
 const id=[];for(let i=0;i<I.count;i+=3){const x=to[I.getX(i)],y=to[I.getX(i+1)],z=to[I.getX(i+2)];if(x!==y&&y!==z&&x!==z)id.push(x,y,z)}
 const f=(o,n,d)=>a.flatMap(q=>q.slice(o,o+n).map(v=>v/(d?q[10]:Math.hypot(q[3],q[4],q[5])||1)));return jadiG(f(0,3,1),f(3,3),f(6,3,1),f(9,1,1),id)}
const grup=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);par.add(g);return g};
