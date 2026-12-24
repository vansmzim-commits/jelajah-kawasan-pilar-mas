/* =====================================================================
   GATOTKACA v2.45 — memakai rancangan kesatria garuda orisinal (pertama dibuat untuk GARUDA v2.43):
   helm berparuh emas dengan visor, mahkota tiga lidah api, sayap lima bulu putih berujung emas,
   bulu penutup biru, empat bulu ekor biru, dada putih biru bersayap emas, bahu bertumpuk seperti bulu,
   perisai matahari, keris cahaya, dan sarung keris di pinggul.
   Kodenya salinan rkGaruda v2.43 di dalam satu ruang tertutup supaya nama alatnya tidak bertabrakan
   dengan GARUDA (e_model_raksa_g.js). Semua kunci bentuk diberi awalan K2 supaya simpanan bentuk (gget)
   tidak tertukar dengan bentuk GARUDA. Nama sendi sama dengan GARUDA: bh, sb, tp, mp ikut dipakai.
   ===================================================================== */
const RKGT=(()=>{

const irisR=([y,w,f,b,c=.3,o=0])=>{const x=w*c,z=(f-b)*.5*c;return[[o+w-x,y,f],[o+w,y,f-z],[o+w,y,b+z],[o+w-x,y,b],[o-w+x,y,b],[o-w,y,b+z],[o-w,y,f-z],[o-w+x,y,f]]};
const loft=(k,S,e=.035)=>gget('K2loft'+k,()=>{const ci=(s,dy)=>{const q=Math.min(e,s[1]*.4,(s[2]-s[3])*.2);return[s[0]+dy,s[1]-q,s[2]-q,s[3]+q,s[4]??.3,s[5]||0]},n=S.length,t=Math.sign(S[n-1][0]-S[0][0]),A=[ci(S[0],0),[S[0][0]+t*e,...S[0].slice(1)],...S.slice(1,-1),[S[n-1][0]-t*e,...S[n-1].slice(1)],ci(S[n-1],0)].map(irisR),P=[],T=(a,b,c)=>t>0?P.push(...a,...c,...b):P.push(...a,...b,...c);
 for(let i=0;i<A.length-1;i++)for(let j=0;j<8;j++){const u=(j+1)%8,a=A[i][j],b=A[i][u],c=A[i+1][u],d=A[i+1][j];T(a,c,b);T(a,d,c)}
 for(let j=1;j<7;j++){T(A[0][0],A[0][j],A[0][j+1]);const Z=A[A.length-1];T(Z[0],Z[j+1],Z[j])}
 let v=0;for(let i=0;i<P.length;i+=9){const[a,b,c,d,e2,f,g,h,l]=P.slice(i,i+9);v+=a*(e2*l-f*h)-b*(d*l-f*g)+c*(d*h-e2*g)}if(v<0)for(let i=0;i<P.length;i+=9)for(let j=0;j<3;j++){const q=P[i+3+j];P[i+3+j]=P[i+6+j];P[i+6+j]=q}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g});
const loftR=(R,k,S,w,p=[0,0,0],o={})=>R.di(p,o.r,1,q=>{const g=loft(k,S,o.b),N=g.attributes.normal,c=hexC(w),t=campur(c,[1,1,1],Math.max(...c)-Math.min(...c)>.3?.16:.3),d=c.map(v=>v*.95),L=o.g||0;q.ta(g,L?w:(x,y,z,i)=>{const X=Math.abs(N.getX(i)),Y=Math.abs(N.getY(i)),Z=Math.abs(N.getZ(i));return(Math.min(X,Z)>.32||(Y>.35&&Y<.93))?t:d},[0,0,0],[0,0,0],1,{g:L});
 /* alur melintang */(o.ln||[]).forEach((y,n)=>{const i=S.findIndex((s,i)=>i<S.length-1&&(y-s[0])*(y-S[i+1][0])<=0);if(i<0)return;const a=S[i],b=S[i+1],u=(y-a[0])/(b[0]-a[0]),m=[0,1,2,3,4,5].map(j=>{const A=a[j]??(j===4?.3:0),B=b[j]??(j===4?.3:0);return A+(B-A)*u}),r=h=>[h,m[1]+.006,m[2]+.006,m[3]-.006,m[4],m[5]];q.ta(loft(k+'ln'+n,[r(y-.013),r(y+.013)],.001),0x4b5462)})});

const WGA={h:0x23272f,k:0x3d444f,p:0x7b8593};// hitam sayap, kelabu dada, kelabu muda
/* zirah halus: normal ditimbang luas bidang, jadi bidang besar tetap rata dan tepinya membulat lembut.
   Rona dipanggang ke warna: tepi terang, bidang sedikit redup, sisi bawah dan sambungan gelap. */
function normalTimbang(g,ts=.58){if(g.index)g=g.toNonIndexed();const p=g.attributes.position,n=p.count/3,F=[],L=new Map(),K=i=>Math.round(p.getX(i)*2e3)+','+Math.round(p.getY(i)*2e3)+','+Math.round(p.getZ(i)*2e3),A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),N=new Float32Array(p.count*3),N0=new Float32Array(p.count*3);
 for(let f=0;f<n;f++){A.fromBufferAttribute(p,f*3);B.fromBufferAttribute(p,f*3+1).sub(A);C.fromBufferAttribute(p,f*3+2).sub(A);B.cross(C);const l=B.length();F.push(l>1e-9?[B.x/l,B.y/l,B.z/l,l]:[0,0,0,0]);for(let j=0;j<3;j++){const k=K(f*3+j);let q=L.get(k);if(!q)L.set(k,q=[]);q.push(f)}}
 for(let f=0;f<n;f++)for(let j=0;j<3;j++){const i=f*3+j,a=F[f];let x=0,y=0,z=0;for(const h of L.get(K(i))){const b=F[h];if(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]>ts){x+=b[0]*b[3];y+=b[1]*b[3];z+=b[2]*b[3]}}const l=Math.hypot(x,y,z)||1;N.set([x/l,y/l,z/l],i*3);N0.set(a.slice(0,3),i*3)}
 g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.userData.n0=N0;return g}
// irisan diperhalus dengan lengkung Catmull-Rom
const lengkungR=(S,n=3)=>{const R=[],G=(s,j)=>s[j]??(j===4?.3:0);for(let i=0;i<S.length-1;i++){const a=S[i-1]||S[i],b=S[i],c=S[i+1],d=S[i+2]||c;for(let k=0;k<n;k++){const u=k/n;R.push([0,1,2,3,4,5].map(j=>{const[p,q,r,s]=[a,b,c,d].map(v=>G(v,j));if(!j)return q+(r-q)*u;return .5*(2*q+(r-p)*u+(2*p-5*q+4*r-s)*u*u+(3*q-p-3*r+s)*u*u*u)}))}}R.push([0,1,2,3,4,5].map(j=>G(S[S.length-1],j)));return R};
const ronaZ=(g,w,u=1)=>{const c=hexC(w).map(v=>v*u),tp=c[0]+c[1]+c[2]<.75?1.75:1.02/* tepi pelat hitam lebih terang supaya sambungannya terbaca */,N=g.userData.n0;return(x,y,z,i)=>{const X=Math.abs(N[i*3]),Y=N[i*3+1],Z=Math.abs(N[i*3+2]),m=Math.max(X,Math.abs(Y),Z);const k=m<.93?tp:Y<-.8?.72:Y>.8?.97:X>Z?.86:.92;return c.map(v=>v*k)}};
// badan zirah dari irisan; hl = jumlah pembagian lengkung, ln = alur melintang
const badanZ=(R,k,S,w,p=[0,0,0],o={})=>R.di(p,o.r,1,q=>{const T=o.hl===0?S:lengkungR(S,o.hl||2),g=gget('K2bdz'+k,()=>normalTimbang(loft(k+'_',T,o.b??.05).clone(),.78));q.ta(g,o.g?w:ronaZ(g,w,o.k),[0,0,0],[0,0,0],1,{g:o.g||0});
 (o.ln||[]).forEach((y,n)=>{const i=T.findIndex((s,i)=>i<T.length-1&&(y-s[0])*(y-T[i+1][0])<=0);if(i<0)return;const a=T[i],b=T[i+1],u=(y-a[0])/(b[0]-a[0]),m=a.map((v,j)=>v+((b[j]??v)-v)*u),e=o.tl||.014,r=h=>[h,m[1]+.007,m[2]+.007,m[3]-.007,m[4]??.3,m[5]||0];q.ta(loft(k+'ln'+n,[r(y-e),r(y+e)],.001),GEL)})});
// pelat bersiluet dengan tepi lembut; sisi=1 dilihat dari samping; al = beri alur garis tepi
const kepZ=(R,k,T,d,w,p=[0,0,0],o={})=>R.di(p,o.r,1,q=>{const b=Math.min(o.b??.05,d/2.2),ry=o.sisi?-Math.PI/2:0,g=gget('K2kpz'+k,()=>normalTimbang(lemR(k+'_',T,d,b,o.f).clone()));q.ta(g,o.g?w:ronaZ(g,w,o.k),[0,0,0],[0,ry,0],1,{g:o.g||0});if(o.al)q.ta(alurR(k+'al',insR(T,.05).concat([]),d,b,o.f),(()=>{const c=campur(hexC(w),[.03,.04,.07],.62);return()=>c})(),[0,0,0],[0,ry,0])});

/* garis tinta: tiap kepingan mendapat selubung gelap tipis yang hanya terlihat di tepi dan sela pelat,
   seperti garis pada gambar acuan. Kepingan kecil dan yang berpendar dilewati. Bagian bawah tiap keping sedikit lebih redup. */
function tintaR(R,e=.017){const n=R.p.length/3,W=new Map(),id=new Int32Array(n),P=[],N=[];for(let i=0;i<n;i++){const x=R.p[i*3],y=R.p[i*3+1],z=R.p[i*3+2],k=Math.round(x*1e3)+','+Math.round(y*1e3)+','+Math.round(z*1e3);let j=W.get(k);if(j===undefined){W.set(k,j=P.length);P.push([x,y,z]);N.push([0,0,0])}id[i]=j}
 const U=P.map((_,i)=>i),akar=i=>{while(U[i]!==i)i=U[i]=U[U[i]];return i},T=R.i,m=T.length,a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
 for(let f=0;f<m;f+=3){const q=[id[T[f]],id[T[f+1]],id[T[f+2]]];a.set(...P[q[0]]);b.set(...P[q[1]]).sub(a);c.set(...P[q[2]]).sub(a);b.cross(c);const l=b.length();if(l>1e-9){b.divideScalar(Math.sqrt(l));q.forEach(k=>{N[k][0]+=b.x;N[k][1]+=b.y;N[k][2]+=b.z})}const x=akar(q[0]);U[akar(q[1])]=x;U[akar(q[2])]=x}
 const K=new Map();P.forEach((p,i)=>{const k=akar(i);let q=K.get(k);if(!q)K.set(k,q=[1e9,1e9,1e9,-1e9,-1e9,-1e9,0]);for(let j=0;j<3;j++){q[j]=Math.min(q[j],p[j]);q[j+3]=Math.max(q[j+3],p[j])}});for(let i=0;i<n;i++)if(R.g[i]>.05)K.get(akar(id[i]))[6]=1;
 for(let i=0;i<n;i++){const q=K.get(akar(id[i])),h=q[4]-q[1];if(q[6]||h<.4)continue;const k=.8+.2*Math.min(1,(R.p[i*3+1]-q[1])/h*1.35);for(let j=0;j<3;j++)R.c[i*3+j]*=k}
 const M=new Map(),v=k=>{let j=M.get(k);if(j===undefined){const p=P[k],u=N[k],l=Math.hypot(...u)||1;M.set(k,j=R.p.length/3);for(let i=0;i<3;i++){R.p.push(p[i]+u[i]/l*e);R.n.push(-u[i]/l)}R.c.push(.012,.014,.02);R.g.push(0)}return j};
 for(let f=0;f<m;f+=3){const q=K.get(akar(id[T[f]]));if(q[6]||Math.max(q[3]-q[0],q[4]-q[1],q[5]-q[2])<.3)continue;T.push(v(id[T[f]]),v(id[T[f+2]]),v(id[T[f+1]]))}}
const kerG=(par,k,mat,f)=>ker(par,k,mat,R=>{f(R);tintaR(R)});

function rkGaruda(P){const g=new THREE.Group(),r={jenis:'manusia',pg0:5.06,lebar:1.5,ph:[],lt:[],lb:[],sk:[],bh:[],tp:[],mp:[]},M=RKM(),{a,b,c,d,gl}=P,{h,k:kl,p:pr}=WGA,A=k=>'rk-gatot-'+k,a2=0xd3d9e0;GL_=gl;RF=P.rk;const[F,F1,F2]=RF,L=LGM,HP=[Math.PI/2,0,0],SM=[0,0,Math.PI/2],E={g:-.8};
 const jendela=(R,x,y,z,w,t,ro=[0,0,0])=>R.di([x,y,z],ro,1,q=>{q.ta(pelat(w+.07,t+.07,.05,.016),GEL,[0,0,-.014]);q.ta(pelat(w,t,.07,.022),F,[0,0,.01],[0,0,0],1,L);[-.24,.24].forEach(u=>q.ta(pelat(w*.6,.022,.08,.006),F2,[0,t*u,.012],[0,0,0],1,L))});
 const tanda=(R,x,y,z,ry,w=.18)=>{for(let i=0;i<3;i++)R.di([x,y-i*.035,z],[0,ry,0],1,q=>q.ta(BOXG,0x3b4657,[-w*i*.05,0,0],[0,0,0],[w*(1-i*.22),.013,.01]))};
 const pg=r.pg=grup(g,0,r.pg0,0);
 kerG(pg,A('pg'),M,R=>{badanZ(R,'K2zpa',[[.7,.4,.32,-.32],[.2,.55,.4,-.4],[-.4,.38,.3,-.32]],F,[0,0,0],{g:-.8,hl:0});R.ta(_silR(.2,1.7,18),F1,[0,-.1,0],SM,1,L);
  /* balok tengah: tutup merah, badan putih, kisi emas */badanZ(R,'K2zpb',[[.78,.27,.74,.1,.2],[.3,.27,.84,.1,.2],[-.3,.23,.8,.1,.22],[-.62,.16,.62,.0,.3],[-.95,.09,.4,-.1,.4]],a,[0,0,0],{b:.05,hl:2});badanZ(R,'K2zpc',[[1.02,.2,.56,.2,.25],[.92,.26,.74,.2,.25],[.6,.27,.88,.2,.25]],d,[0,0,0],{hl:0});R.di([0,-.12,.835],[.06,0,0],1,q=>{q.ta(pelat(.27,.56,.07,.02),GEL);q.ta(pelat(.19,.48,.1,.02),F,[0,0,.012],[0,0,0],1,L);[-.05,.05].forEach(x=>q.ta(pelat(.02,.4,.11,.006),F2,[x,0,.014],[0,0,0],1,L))});
  [-1,1].forEach(s=>{R.ta(sphG(.32,16,12),F,[s*.68,-.1,0],[0,0,0],1,L);
   /* rok depan tebal bertingkat */R.di([s*.26,1.0,.5],[-.3,s*.36,0],1,q=>{kepZ(q,'K2zra'+s,cerR([[.02,-.02],[.46,.06],[.8,-.2],[1.04,-.86],[.86,-1.36],[.56,-1.68],[.2,-1.16],[.02,-.6]],s),.34,a,[0,0,0],{b:.12});kepZ(q,'K2zrb'+s,cerR([[.05,.08],[.44,.14],[.74,-.1],[.72,-.5],[.36,-.66],[.05,-.42]],s),.26,a2,[0,0,.12],{b:.08});kepZ(q,'K2zrc'+s,cerR([[.14,-.74],[.42,-.82],[.88,-.6],[.76,-1.28],[.54,-1.5],[.24,-1.12]],s),.12,a,[0,0,.17],{b:.045});kepZ(q,'K2zrg'+s,cerR([[.66,-.56],[.9,-.5],[.86,-.86],[.7,-1.02]],s),.08,F,[0,0,.23],{b:.025,...E});tanda(q,s*.4,-1.06,.232,0)});
   /* rok samping dan belakang */R.di([s*1.0,.78,-.08],[0,0,s*.24],1,q=>{kepZ(q,'K2zrs'+s,[[-.44,.08],[.36,.12],[.52,-.5],[.24,-1.3],[-.24,-1.36],[-.56,-.5]],.26,a,[0,0,0],{sisi:1,b:.09});kepZ(q,'K2zrt',[[-.28,-.24],[.28,-.2],[.34,-.56],[.12,-1.0],[-.14,-1.02],[-.36,-.56]],.12,a2,[s*.1,0,0],{sisi:1,b:.04})});
   R.di([s*.14,.98,-.5],[.24,-s*.24,0],1,q=>{kepZ(q,'K2zrd'+s,cerR([[.0,.0],[.5,.04],[.86,-.3],[.9,-.9],[.6,-1.6],[.4,-1.9],[.16,-1.3],[.0,-.7]],s),.3,a,[0,0,0],{b:.1});kepZ(q,'K2zre'+s,cerR([[.1,-.3],[.7,-.4],[.7,-.9],[.42,-1.5],[.2,-1.1]],s),.1,a2,[0,0,-.15],{b:.035})})});
  /* ekor tengah */badanZ(R,'K2zpe',[[.96,.2,.1,-.16],[.1,.18,.1,-.22],[-.6,.12,.1,-.16],[-1.0,.04,.06,-.02]],a,[0,.02,-.56],{r:[.1,0,0]});R.ta(pelat(.26,.3,.1,.03),d,[0,.72,-.78]);nosel(R,0,-.36,-.42,.16,.7)});
 // sarung keris di pinggul: warangka emas melengkung di atas, gandar biru bergelang emas, ujung emas
 [-1,1].forEach(s=>{const q0=grup(pg,s*1.14,.98,.46);q0.rotation.set(-.12,0,s*.34);r.mp.push(q0);kerG(q0,A('mp'+s),M,R=>{R.ta(_silR(.15,.36,16),F1,[-s*.06,-.1,0],SM,1,L);
  kepZ(R,'K2zwa'+s,cerR([[-.36,.04],[-.1,.2],[.3,.16],[.62,.32],[.7,.18],[.4,-.08],[-.3,-.16]],s),.34,c,[0,-.2,0],{b:.08,g:-.75});
  badanZ(R,'K2zwg',[[-.3,.16,.15,-.15,.4],[-1.2,.15,.14,-.14,.4],[-2.6,.12,.11,-.11,.4],[-3.1,.07,.06,-.06,.45]],b,[s*.02,0,0],{b:.03});
  [-.55,-1.4,-2.3].forEach(y=>R.ta(cylG(.19,.19,.1,16),F,[s*.02,y,0],[0,0,0],1,L));kepZ(R,'K2zwh',[[-.04,-1.6],[.04,-1.6],[.03,-2.2],[-.03,-2.2]],.36,a,[s*.02,0,0],{b:.01});
  R.ta(coneG(.08,.3,12),F,[s*.02,-3.25,0],[Math.PI,0,0],1,L)})});
 const td=r.td=grup(pg,0,.42,0);
 kerG(td,A('td'),M,R=>{// pinggang emas pendek, perut biru
  R.ta(cylG(.3,.34,1.0,16),F2,[0,.5,-.02],[0,0,0],1,L);for(let i=0;i<4;i++)loftR(R,'K2gwa',[[.05,.38,.32,-.34,.5],[0,.43,.38,-.38,.5],[-.05,.38,.32,-.34,.5]],i%2?F1:F,[0,.2+i*.13,0],{g:-.8,b:.01});
  badanZ(R,'K2zwb',[[.46,.4,.32,-.36,.35],[.78,.5,.4,-.44,.3],[1.3,.74,.46,-.52,.3]],b,[0,0,0],{b:.05});[-1,1].forEach(s=>{badanZ(R,'K2zwc'+s,[[1.36,.2,.36,-.2,.3,s*.56],[.98,.2,.38,-.2,.3,s*.42],[.6,.12,.28,-.16,.35,s*.3]],b,[0,0,.2],{b:.04,ln:[1.06]});
   R.ta(cylG(.19,.19,.7,16),F,[s*1.2,2.08,0],SM,1,L);R.ta(new THREE.TorusGeometry(.25,.04,8,20),F1,[s*1.14,2.08,0],[0,Math.PI/2,0],1,L);R.ta(sphG(.28,16,12),F1,[s*1.44,2.08,0],[0,0,0],1,L)});
  // dada putih bertingkat, pelat tengah biru, sayap kecil berlis emas di dada atas
  badanZ(R,'K2zda',[[1.14,.52,.38,-.5,.3],[1.5,.8,.46,-.62,.28],[2.02,.96,.42,-.6,.28],[2.34,.7,.26,-.46,.35]],a,[0,0,0],{b:.05,ln:[1.5]});badanZ(R,'K2zdb',[[.86,.24,.56,.1,.35],[1.3,.36,.8,.1,.32],[1.75,.42,.86,.1,.3],[2.12,.46,.78,.1,.28],[2.3,.4,.48,.1,.3]],b,[0,0,0]);
  [-1,1].forEach(s=>{R.di([s*.62,1.86,.42],[-.1,s*.3,0],1,q=>{kepZ(q,'K2zdf'+s,cerR([[-.2,-.22],[.5,-.16],[.62,.08],[.42,.3],[-.22,.22]],s),.6,a,[0,0,0],{b:.08});[0,1,2].forEach(n=>kepZ(q,'K2zdg'+n+s,cerR([[.0,.04],[.46-n*.08,.12-n*.06],[.5-n*.08,.04-n*.06],[.04,-.04]],s),.66,c,[s*.02,.1-n*.1,0],{b:.015,g:-.75}))});
   kepZ(R,'K2zdn'+s,cerR([[.4,-.26],[.98,-.2],[.94,.2],[.5,.3]],s),.14,a2,[0,2.3,.32],{r:[-1.15,0,0],b:.045});badanZ(R,'K2zdk'+s,[[2.1,.36,.4,-.46,.3],[2.36,.3,.32,-.38,.35]],a2,[s*.66,0,-.04],{hl:0});badanZ(R,'K2zdl',[[-.16,.1,.13,-.13,.4],[.12,.11,.13,-.13,.4],[.24,.06,.07,-.07,.4]],F,[s*.54,2.4,.24],{b:.03,hl:0,g:-.75});R.ta(_silR(.18,.6,16),a2,[s*.44,1.9,-.86],SM);R.ta(_silR(.2,.1,16),F,[s*.4,1.9,-.86],SM,1,L)});
  /* kerah emas bergerigi seperti bulu leher garuda */for(let i=-3;i<=3;i++)R.di([0,2.28,.1],[0,i*.3,0],1,q=>kepZ(q,'K2zkg',[[-.12,0],[.12,0],[.06,.32],[0,.4],[-.06,.32]],.08,i%2?c:a,[0,0,.48],{r:[-.6,0,0],b:.02}));R.ta(pelat(.5,.06,.5,.02),GEL,[0,1.98,.62]);
  /* ransel putih biru dengan dua inti bercahaya */badanZ(R,'K2zrn',[[.9,.28,.1,-.24],[1.2,.5,.1,-.5],[2.1,.52,.1,-.5],[2.5,.34,.1,-.22]],a,[0,0,-.6],{b:.06,ln:[2.08]});badanZ(R,'K2zro',[[1.1,.24,.1,-.08],[2.2,.27,.1,-.08]],b,[0,0,-1.08],{b:.04,hl:0});[1.86,1.48].forEach(y=>{R.ta(cylG(.18,.18,.08,8),F,[0,y,-1.16],HP,1,L);R.ta(cylG(.12,.12,.1,8),gl,[0,y,-1.17],HP,1,{g:.8})});[-1,1].forEach(s=>nosel(R,s*.34,.92,-.72,.2,.5));
  R.ta(cylG(.17,.24,.5,16),F,[0,2.38,.04],[0,0,0],1,L);R.ta(new THREE.TorusGeometry(.21,.035,8,20),F1,[0,2.46,.04],HP,1,L)});
 // pintu kokpit: perisai putih di atas tiang biru, lambang sayap emas
 r.kk=grup(td,0,1.62,.8);r.kkBuka=-1.9;kerG(r.kk,A('kk'),M,R=>{badanZ(R,'K2zka',[[.4,.26,.06,-.16,.3],[.0,.33,.14,-.16,.28],[-.45,.31,.12,-.16,.28],[-.95,.18,-.1,-.26,.35]],b,[0,0,0]);R.di([0,-.3,.12],[.1,0,0],1,q=>{kepZ(q,'K2zkb',[[-.24,.3],[.24,.3],[.26,-.1],[0,-.44],[-.26,-.1]],.16,a,[0,0,.02],{b:.05});[-1,1].forEach(s=>kepZ(q,'K2zkw'+s,cerR([[.02,.06],[.3,.2],[.4,.12],[.2,-.02],[.04,-.08]],s),.2,c,[0,.04,.06],{b:.02,g:-.75}));kepZ(q,'K2zkd',[[0,.14],[.08,0],[0,-.2],[-.08,0]],.22,c,[0,0,.07],{b:.02,g:-.75});q.ta(sphG(.045,10,8),d,[0,0,.2],[0,0,0],1,{g:.4})})});
 r.kp=grup(td,0,2.5,.1);kerG(r.kp,A('kp'),M,R=>P.kepala(R));
 r.sb=[];r.sy=[-1,1].map(s=>{const w=grup(td,s*.62,1.9,-1.0);kerG(w,A('sy'+s),M,R=>sayapAtasG(R,s,P));const u=grup(w,s*.3,-.05,-.08);r.sb.push(u);kerG(u,A('sb'+s),M,R=>sayapBawahG(R,s,P));return w});
 [-1,1].forEach((s,i)=>{const lb=grup(td,s*1.5,2.08,0);r.lb.push(lb);
  /* bahu ikut lengan hanya sebagian, supaya ujungnya tidak berputar jauh saat menebas */const bh=grup(td,s*1.5,2.08,0);r.bh.push(bh);bh.updateMatrix=function(){this.rotation.set(lb.rotation.x*.24,lb.rotation.y*.24,(lb.rotation.z-s*.36)*.4);THREE.Object3D.prototype.updateMatrix.call(this)};
  // zirah bahu bertumpuk seperti bulu: tudung putih membulat, lapis biru dan putih di bawahnya, tepi emas, roset emas di sisi luar
  kerG(bh,A('bh'+s),M,R0=>R0.di([0,.1,0],[0,0,-s*.12],[.8,.74,.8],R=>{const f=(x,y,z)=>{const q=halus(.1,1.1,x*s);return[x,y,z*(1-.5*q)-q*.08]};
   kepZ(R,'K2zba'+s,cerR([[-.6,.3],[-.52,.78],[-.1,1.12],[.5,1.16],[1.0,.9],[1.16,.5],[1.0,.16],[.4,.02],[-.2,.06]],s),1.22,a,[0,0,0],{b:.12,f});
   kepZ(R,'K2zbb'+s,cerR([[-.5,.3],[.2,.22],[.9,.24],[1.18,.0],[1.02,-.3],[.5,-.36],[-.2,-.2]],s),1.16,b,[0,0,0],{b:.1,f});
   kepZ(R,'K2zbg'+s,cerR([[-.36,-.1],[.3,-.18],[.94,-.2],[1.08,-.46],[.82,-.7],[.3,-.68],[-.2,-.4]],s),1.04,a,[0,0,0],{b:.08,f});
   kepZ(R,'K2zbc'+s,cerR([[-.48,.74],[-.08,1.08],[.5,1.12],[.98,.86],[1.1,.52],[1.16,.54],[1.04,.94],[.52,1.22],[-.12,1.18],[-.56,.82]],s),1.3,c,[0,0,0],{b:.04,f,g:-.75});
   R.ta(_silR(.3,.12,20),F,[s*1.08,.42,0],SM,1,L);R.ta(_silR(.2,.16,16),d,[s*1.1,.42,0],SM);R.ta(_silR(.09,.2,12),F,[s*1.12,.42,0],SM,1,L);for(let n=0;n<8;n++)R.di([s*1.11,.42,0],[n*Math.PI/4,0,0],1,q=>q.ta(pelat(.06,.14,.07,.02),F,[0,.36,0],[0,0,0],1,L));
   R.ta(_silR(.1,.8,14),F,[-s*.5,1.06,0],HP,1,L);[1,-1].forEach(m=>tanda(R,s*.62,1.0,m*.7,0,.2))}));
  kerG(lb,A('lb'+s),M,R=>{R.ta(sphG(.27,16,12),F,[0,0,0],[0,0,0],1,L);R.ta(cylG(.17,.16,1.1,16),F,[0,-.6,0],[0,0,0],1,L);
   badanZ(R,'K2zla',[[.02,.22,.24,-.24,.35],[-.34,.33,.34,-.34,.3],[-.72,.31,.32,-.32,.3],[-.96,.24,.25,-.25,.35]],a,[0,0,0],{});kepZ(R,'K2zlb',[[-.26,.1],[.22,.12],[.32,-.34],[.1,-.66],[-.24,-.58]],.12,a,[s*.34,0,0],{sisi:1,r:[0,0,s*.1],b:.045});jendela(R,0,-.7,.31,.22,.4,[.1,0,0]);jendela(R,0,-.72,-.31,.2,.3,[Math.PI-.1,0,0]);sendiR(R,0,-1.15,0,.23,.52)});
  const sk=grup(lb,0,-1.15,0);r.sk.push(sk);
  kerG(sk,A('sk'+s),M,R=>{R.ta(cylG(.14,.16,1.3,16),F,[0,-.6,0],[0,0,0],1,L);
   badanZ(R,'K2zlc',[[-.04,.22,.26,-.26,.35],[-.3,.35,.38,-.4,.28],[-.66,.35,.36,-.38,.28],[-.88,.29,.31,-.33,.3]],a,[0,0,0],{});kepZ(R,'K2zli',[[-.17,-.14],[.17,-.14],[.21,-.46],[.13,-.76],[-.13,-.76],[-.21,-.46]],.1,a2,[0,0,.36],{b:.03});/* manset lebar */badanZ(R,'K2zlh',[[-.78,.35,.38,-.4,.25],[-.9,.43,.46,-.46,.25],[-1.16,.41,.44,-.44,.25],[-1.24,.33,.36,-.36,.28]],a,[0,0,0],{hl:0,b:.05});tanda(R,0,-.98,.467,0,.18);
   /* kepalan emas */badanZ(R,'K2zfs',[[-1.18,.19,.2,-.2,.35],[-1.3,.27,.3,-.25,.3],[-1.62,.28,.35,-.24,.3],[-1.78,.21,.27,-.17,.35]],F,[0,0,0],{g:-.72,hl:0,b:.05});[-.21,-.07,.07,.21].forEach((x,n)=>{badanZ(R,'K2zfj',[[-1.4,.058,.36,.1,.3],[-1.5,.066,.42,.1,.3],[-1.64,.064,.4,.05,.3],[-1.8,.055,.27,-.08,.35]],F,[x*.94,n%3?-.02:0,0],{g:-.72,hl:0,b:.02})});R.di([-s*.3,-1.5,.28],[.2,0,s*.35],1,q=>badanZ(q,'K2zft',[[.2,.08,.09,-.1,.3],[-.02,.1,.12,-.1,.3],[-.2,.07,.08,-.06,.3]],F,[0,0,0],{g:-.72,hl:0,b:.03}));kepZ(R,'K2zfb',[[-.22,-1.2],[.24,-1.2],[.3,-1.46],[.14,-1.72],[-.16,-1.68],[-.26,-1.42]],.12,a,[s*.31,0,0],{sisi:1,b:.04});
   if(s>0)R.di([s*.46,-.4,-.02],null,1,q=>perisaiG(P,s)(q))});
  const ph=grup(pg,s*.7,-.1,0);r.ph.push(ph);
  kerG(ph,A('ph'+s),M,R=>{R.ta(cylG(.2,.18,2.1,16),F,[0,-1.06,0],[0,0,0],1,L);
   badanZ(R,'K2zpf',[[.12,.3,.34,-.32,.35],[-.42,.43,.46,-.45,.28],[-1.0,.4,.44,-.44,.28],[-1.5,.32,.36,-.38,.3]],a,[0,0,0],{b:.06});badanZ(R,'K2zpg',[[-1.4,.27,.32,-.32,.35],[-2.0,.27,.3,-.32,.35]],F,[0,0,0],{g:-.8,hl:0});
   /* paha bawah hitam menyudut dengan jendela emas */badanZ(R,'K2zph',[[-1.3,.26,.4,-.0,.3],[-1.7,.42,.46,-.2,.28],[-2.12,.42,.42,-.16,.3]],h,[0,0,0]);{const fl=(x,y,z)=>[x,y,z-.55*x*x-.1*halus(-1.5,-.9,y)];kepZ(R,'K2zpk'+s,cerR([[-.16,-.9],[.24,-.84],[.32,-1.3],[.5,-1.56],[.52,-2.04],[.02,-2.3],[-.5,-2.04],[-.5,-1.72],[-.26,-1.54]],s),.3,h,[0,0,.5],{b:.07,f:fl})}[-1,1].forEach(k=>kepZ(R,'K2zpj',[[-.34,-1.62],[.3,-1.3],[.46,-1.62],[.34,-2.16],[-.3,-2.08]],.14,h,[k*.42,0,0],{sisi:1,b:.05}));jendela(R,s*.04,-1.14,.58,.22,.24,[-.12,0,0]);jendela(R,s*.02,-1.6,.67,.2,.36);jendela(R,0,-1.62,-.4,.3,.6,[0,Math.PI,0]);tanda(R,s*.16,-.72,.52,0);sendiR(R,0,-2.16,0,.3,.8)});
  const lt=grup(ph,0,-2.16,0);r.lt.push(lt);
  kerG(lt,A('lt'+s),M,R=>{R.ta(cylG(.17,.16,2.3,16),F,[0,-1.15,0],[0,0,0],1,L);
   /* kaki bawah satu badan: betis menggembung, tulang kering mengecil, melebar lagi di bawah */badanZ(R,'K2zbt',[[.14,.34,.26,-.34,.34],[-.22,.52,.34,-.62,.32],[-.62,.56,.34,-.76,.32],[-1.04,.42,.33,-.56,.3],[-1.42,.35,.34,-.42,.28],[-1.96,.45,.46,-.5,.28]],a,[0,0,0],{b:.06,hl:3});
   {/* pelat lutut runcing menumpuk di atas V hitam */const fl=(x,y,z)=>[x,y,z-.7*x*x-.16*halus(-.5,-1.15,y)-.1*halus(0,.5,y)];kepZ(R,'K2zkn',[[-.13,.56],[.13,.56],[.3,.2],[.4,-.3],[.3,-.82],[.12,-1.12],[-.12,-1.12],[-.3,-.82],[-.4,-.3],[-.3,.2]],.36,a,[0,0,.6],{b:.09,f:fl})}
   jendela(R,0,-.46,.78,.24,.52,[.05,0,0]);[-1,1].forEach(k=>{/* betis membulat dari dua pelat bertumpuk */const fs=(x,y,z)=>[x,y,z+k*(.42*(x+.2)*(x+.2)+.22*(y+.45)*(y+.45))];
    kepZ(R,'K2zbz'+k,[[-.6,-.08],[-.22,.2],[.2,.16],[.36,-.2],[.3,-.52],[-.12,-.6],[-.66,-.48]],.24,a,[k*.58,0,-.02],{sisi:1,b:.08,f:fs});kepZ(R,'K2zby'+k,[[-.68,-.52],[-.1,-.64],[.3,-.56],[.24,-.86],[-.04,-1.12],[-.42,-1.1],[-.64,-.86]],.22,a,[k*.54,0,-.02],{sisi:1,b:.08,f:fs});jendela(R,k*.6,-.56,.2,.16,.14,[0,k*(Math.PI/2-.25),0]);kepZ(R,'K2zbw',[[.1,-1.04],[.28,-.84],[.3,-1.06],[.2,-1.16]],.06,F,[k*.47,0,.04],{sisi:1,b:.02,g:-.8})});
   /* tulang kering bawah melebar, kunci emas serong */{const fl=(x,y,z)=>[x,y,z-.6*x*x+.1*halus(-1.5,-2,y)];kepZ(R,'K2zbx',[[-.16,-1.3],[.16,-1.3],[.24,-1.62],[.4,-1.92],[.36,-2.08],[-.36,-2.08],[-.4,-1.92],[-.24,-1.62]],.16,a,[0,0,.38],{b:.05,f:fl})}[-1,1].forEach(k=>kepZ(R,'K2zbv'+k,cerR([[.06,.1],[.16,.0],[.02,-.14],[-.08,-.04]],k),.08,F,[k*.36,-1.66,.32],{r:[0,k*.7,0],b:.02,g:-.8}));
   R.di([0,-1.18,-.53],[-.14,0,0],1,q=>{q.ta(pelat(.34,1.4,.16,.04),GEL);q.ta(pelat(.22,1.3,.2,.04),F,[0,0,-.02],[0,0,0],1,L);for(let i=0;i<6;i++)q.ta(pelat(.25,.035,.2,.01),F2,[0,-.54+i*.21,-.03],[0,0,0],1,L)});jendela(R,0,-1.86,.46,.2,.2);[-1,1].forEach(k=>jendela(R,k*.42,-1.78,.14,.16,.24,[0,k*Math.PI/2,0]));tanda(R,s*.24,-1.3,.375,0,.14);
   /* v2.40 betis: keping emas di sisi lutut, garis V di tulang kering, keping merah kecil di betis */[-1,1].forEach(k=>{kepZ(R,'K2zbu'+k,cerR([[.0,.12],[.14,.0],[.02,-.2]],k),.07,F,[k*.34,-.3,.52],{r:[0,k*.6,0],b:.02,g:-.8});R.di([k*.12,-1.56,.475],[0,0,k*.9],1,q=>q.ta(pelat(.3,.022,.04,.008),GEL2));kepZ(R,'K2zbs'+k,cerR([[.0,.06],[.1,.04],[.08,-.1],[-.02,-.08]],k),.05,0xd1342f,[k*.5,-.95,.2],{r:[0,k*.9,0],b:.015});R.ta(pelat(.024,.36,.05,.008),GEL2,[k*.3,-.72,.5],[0,k*.5,k*.06])});
   R.ta(sphG(.25,16,12),F1,[0,-2.4,0],[0,0,0],1,L);/* manset pergelangan lebar */badanZ(R,'K2zcd',[[.24,.42,.5,-.46,.3],[.16,.5,.6,-.54,.28],[-.14,.68,.8,-.68,.26],[-.27,.66,.78,-.66,.26],[-.3,.56,.66,-.56,.28]],a,[0,-2.12,0],{r:[-.12,0,0],b:.05,hl:0});[-1,1].forEach(k=>{jendela(R,k*.715,-2.56,-.03,.2,.2,[0,k*Math.PI/2,0]);kepZ(R,'K2zce',[[-.3,-2.2],[.3,-2.2],[.2,-2.7],[-.16,-2.74]],.14,a,[k*.64,0,-.04],{sisi:1,b:.035})})});
  const tp=grup(lt,0,-2.42,0);r.tp.push(tp);
  kerG(tp,A('tp'+s),M,R=>{const f=(x,y,z)=>[x,y,z*(1-.3*halus(.5,1.5,x))];R.ta(_silR(.14,.8,16),F,[0,0,0],SM,1,L);[-1,1].forEach(k=>pisR(R,[k*.16,.1,.2],[k*.16,-.2,.56],.055));
   kepZ(R,'K2zcf',[[-.14,-.1],[.4,.02],[.98,-.24],[1.46,-.4],[1.54,-.52],[-.16,-.52]],.94,b,[0,0,0],{sisi:1,b:.08,f});kepZ(R,'K2zcg',[[.14,.12],[.46,.12],[1.14,-.2],[1.16,-.32],[.12,-.2]],.6,a,[0,0,0],{sisi:1,b:.07,f});kepZ(R,'K2zch',[[-.22,.04],[-.6,-.08],[-.84,-.5],[-.2,-.52]],.72,b,[0,0,0],{sisi:1,b:.07});R.di([0,-.035,.8],[-1.1,0,0],1,q=>jendela(q,0,0,.0,.1,.32));jendela(R,0,.11,.5,.24,.12,[-.7,0,0]);R.ta(pelat(.8,.05,1.4,.02),GEL2,[0,-.535,.56]);R.ta(pelat(.62,.05,.56,.02),GEL2,[0,-.535,-.5])})});
 P.lengan(r,M,A);RF=[GEL,PRK,GEL2];return{g,r}}

// kepala garuda: helm berparuh emas, satu visor menyala, mahkota tiga lidah api, jambul bulu ke belakang
const kepalaG=(R,P)=>{const{a,c,d}=P,F=P.rk,gl=0x7ff6ff;R.ta(cylG(.17,.22,.36,12),GEL2,[0,.06,0]);
 sisR(R,'K2ghm',[[-.5,.3],[-.6,.66],[-.42,.98],[-.02,1.12],[.32,1.02],[.52,.84],[.62,.66],[.46,.58],[.38,.3],[0,.18]],.78,a,[0,0,0],{b:.12,f:(x,y,z)=>[x,y,z*(1.04-.3*halus(.6,1.1,y))]});
 sisR(R,'K2ghp',[[.02,1.1],[.3,1.03],[.52,.86],[.78,.58],[.58,.64],[.36,.84],[.06,.98]],.18,c,[0,0,0],{b:.05,g:-.75});
 mukR(R,'K2ghv',[[-.36,-.05],[.36,-.05],[.3,.07],[0,.1],[-.3,.07]],.1,GEL2,[0,.52,.44],{b:.02});mukR(R,'K2ghw',[[-.3,-.02],[.3,-.02],[.25,.04],[0,.06],[-.25,.04]],.08,gl,[0,.52,.48],{b:.01,g:1});
 mukR(R,'K2ghr',[[-.3,.04],[.3,.04],[.24,-.16],[.1,-.3],[-.1,-.3],[-.24,-.16]],.22,a,[0,.44,.36],{b:.05});R.ta(pelat(.12,.03,.05,.01),GEL2,[0,.18,.5]);
 mukR(R,'K2ghk',[[-.38,0],[.38,0],[.42,.14],[.24,.18],[.16,.44],[0,.74],[-.16,.44],[-.24,.18],[-.42,.14]],.08,c,[0,.98,.26],{r:[-.3,0,0],b:.02,g:-.6});R.ta(sphG(.07,12,8),d,[0,1.16,.33],[0,0,0],1,{g:.5});
 [-1,1].forEach(s=>{mukR(R,'K2ghl'+s,cerR([[0,0],[.14,0],[.08,.32]],s),.07,c,[s*.28,1.0,.24],{r:[-.3,0,-s*.2],b:.015,g:-.6});
  [0,1,2].forEach(n=>kepZ(R,'K2ghj'+n,[[.1,0],[-.3,.1+n*.05],[-.86+n*.1,.36+n*.12],[-.5,.06],[.0,-.08]],.05,n%2?c:a,[s*(.4+n*.03),.72+n*.1,-.05],{sisi:1,b:.015,g:n%2?-.6:0}));
  sisR(R,'K2ghc',[[-.24,.24],[.32,.2],[.46,-.06],[.3,-.36],[-.06,-.22]],.13,a,[s*.33,.42,.04],{r:[0,-s*.14,0],b:.04});R.ta(cylG(.15,.15,.16,14),c,[s*.44,.62,-.08],[0,0,Math.PI/2],1,{g:-.6});R.ta(cylG(.07,.07,.2,10),d,[s*.44,.62,-.08],[0,0,Math.PI/2]);
  R.ta(pelat(.025,.1,.05,.008),GEL2,[s*.16,.36,.5],[0,-s*.3,0])})};

/* sayap garuda: bulu dengan tangkai emas, ujung berwarna; titik ditulis untuk sisi kanan, bulu menghadap ke atas lalu diputar keluar sebesar rz */
const buluG=(R,k,s,Ln,W,w1,w2,F0,p,rz,t=.14)=>R.di(p,[0,0,-s*rz],1,q=>{kepZ(q,'K2gbl'+k+s,cerR([[0,0],[W*.5,Ln*.12],[W*.55,Ln*.6],[W*.3,Ln*.9],[0,Ln],[-W*.35,Ln*.86],[-W*.5,Ln*.45],[-W*.35,Ln*.08]],s),t,w1,[0,0,0],{b:Math.min(.05,t/2.4),al:1});
 kepZ(q,'K2gbm'+k+s,cerR([[W*.12,Ln*.62],[W*.52,Ln*.66],[W*.28,Ln*.9],[0,Ln],[-W*.14,Ln*.82]],s),t+.04,w2,[0,0,0],{b:.02,g:w2===F0?-.75:0});q.ta(pelat(.05,Ln*.78,t+.06,.012),F0,[0,Ln*.42,0],[0,0,0],1,LGM)});
/* sayap atas: lengan sayap putih berlis emas naik ke samping, lima bulu utama putih berujung emas, bulu penutup biru di depannya */
const sayapAtasG=(R,s,P)=>{const F=P.rk,{a,b,c}=P,SM=[0,0,Math.PI/2],ka=.75,at=t=>[s*(.2+Math.sin(ka)*t),.1+Math.cos(ka)*t];R.ta(_silR(.24,.5,20),WGA.k,[s*.06,0,0],SM);R.ta(_silR(.16,.56,16),F[0],[s*.06,0,0],SM,1,LGM);
 R.di([s*.2,.1,-.1],[0,0,-s*ka],1,q=>{badanZ(q,'K2zya'+s,[[0,.22,.2,-.2,.35],[1.2,.26,.22,-.22,.3],[2.4,.16,.16,-.16,.35]],a,[0,0,0],{b:.05,ln:[1.1]});q.ta(pelat(.06,2.2,.46,.015),F[0],[s*.22,1.2,0],[0,0,0],1,LGM);q.ta(_silR(.2,.5,16),F[0],[0,2.4,0],SM,1,LGM)});
 [[.7,.12,2.3],[1.1,.34,2.9],[1.5,.58,3.2],[1.9,.84,3.0],[2.3,1.1,2.5]].forEach(([t,rz,Ln],n)=>{const[x,y]=at(t);buluG(R,'u'+n,s,Ln,.58,a,c,F[0],[x,y,-.22-n*.02],rz)});
 [[.9,.4,1.5],[1.4,.66,1.7],[1.9,.94,1.5]].forEach(([t,rz,Ln],n)=>{const[x,y]=at(t);buluG(R,'v'+n,s,Ln,.5,b,c,F[0],[x,y,.02],rz,.12)})};
/* sayap bawah: empat bulu ekor biru panjang berujung emas, menjuntai ke bawah dan sedikit keluar */
const sayapBawahG=(R0,s,P)=>R0.di([0,0,0],[0,0,s*.15],1,R=>{const F=P.rk,{a,b,c}=P;R.ta(pelat(.7,.5,.5,.1),a,[s*.25,-.05,-.18]);R.ta(_silR(.18,.6,16),F[0],[s*.25,-.05,-.18],[Math.PI/2,0,0],1,LGM);
 [[.0,.2,4.6],[.2,.46,4.4],[.38,.72,4.0],[.54,.98,3.4]].forEach(([dx,a2,Ln],n)=>buluG(R,'w'+n,s,Ln,.64,b,c,F[0],[s*(.25+dx),-.1,-.24-n*.06],Math.PI-a2,.2))});

// keris cahaya: gagang putih emas, bilah lurus panjang dengan luk halus
const kerisG=P=>R=>R.di([0,0,0],[1.35,0,0],1,q=>{q.ta(cylG(.07,.08,.8,12),P.a,[0,-.05,0]);[-.36,-.14,.08].forEach(y=>q.ta(cylG(.095,.095,.05,12),P.rk[0],[0,y,0],[0,0,0],1,LGM));mukR(q,'K2gsj',[[-.3,.5],[-.12,.34],[.12,.34],[.4,.56],[.12,.5],[0,.6],[-.12,.5]],.14,P.c,[0,.0,0],{b:.025,g:-.6,pl:1});
 q.ta(gget('K2kerisG',()=>{const S=[],n=22;for(let i=0;i<=n;i++){const u=i/n;S.push([.5+u*4.1,(.115*(1-u*.45))*(u>.9?(1.02-u)/.12:1),.05*(1-u*.4),-.05*(1-u*.4),.7,Math.sin(u*Math.PI*5)*.035*(1-u)])}return loft('K2gsk',S,.01).clone()}),(x,y,z)=>[...campur(hexC(P.gl),[1,1,1],Math.abs(z)>.022?.8:.15),1])});
// senapan cahaya: badan putih, punggung biru, laras gelap, aksen merah
const senapanG=P=>R=>R.di([0,-.08,.1],[0,0,0],1,q=>{const Z=[Math.PI/2,0,0];loftR(q,'K2gsa',[[-.75,.1,.12,-.2,.3],[-.5,.13,.16,-.26,.3],[-.1,.13,.16,-.24,.3]],GEL,[0,.04,0],{r:Z,b:.03});loftR(q,'K2gsb',[[-.2,.12,.12,-.2,.3],[.5,.12,.14,-.18,.3],[1.4,.07,.08,-.1,.35]],P.a,[0,.06,0],{r:Z,b:.03,ln:[.2]});loftR(q,'K2gsd',[[-.1,.06,.02,-.1,.4],[.5,.07,.02,-.12,.4],[1.1,.04,.02,-.04,.4]],P.b,[0,.24,0],{r:Z,b:.02});loftR(q,'K2gsc',[[.1,.09,.1,-.06,.3],[1.5,.08,.08,-.06,.3]],GEL,[0,-.14,0],{r:Z,b:.02});q.ta(pelat(.2,.24,.08,.02),P.d,[0,.04,1.3]);q.ta(cylG(.06,.07,1.3,14),GEL,[0,.04,1.95],Z);[1.6,1.85,2.1].forEach(z=>q.ta(cylG(.08,.08,.05,14),GEL2,[0,.04,z],Z));q.ta(cylG(.045,.045,.04,12),P.gl,[0,.04,2.61],Z,1,{g:1});q.ta(pelat(.11,.42,.18,.04),GEL,[0,-.32,.02],[.25,0,0]);q.ta(cylG(.075,.075,.34,12),P.d,[0,.4,.1],Z);q.ta(cylG(.055,.055,.03,12),P.gl,[0,.4,.28],Z,1,{g:.9});q.ta(pelat(.27,.025,.4,.008),P.gl,[0,.1,.2],[0,0,0],1,{g:.7})});
// perisai bundar di lengan: cakra putih berbingkai emas, cincin biru, matahari emas di tengah
const perisaiG=(P,s)=>R=>{const F=P.rk,SM=[0,0,Math.PI/2],x=s*.2;R.ta(cylG(.66,.66,.12,28),P.a,[x,-.2,0],SM);R.ta(new THREE.TorusGeometry(.66,.06,8,32),F[0],[x,-.2,0],[0,Math.PI/2,0],1,LGM);R.ta(cylG(.48,.48,.16,28),P.b,[x,-.2,0],SM);R.ta(cylG(.2,.2,.22,20),F[0],[x,-.2,0],SM,1,LGM);R.ta(sphG(.09,12,8),P.d,[x+s*.12,-.2,0],[0,0,0],1,{g:.4});
 for(let n=0;n<8;n++)R.di([x+s*.09,-.2,0],[n*Math.PI/4,0,0],1,q=>q.ta(pelat(.04,.18,.07,.015),F[0],[0,.31,0],[0,0,0],1,LGM));R.ta(pelat(.3,.5,.36,.05),F[0],[-s*.02,-.1,0],[0,0,0],1,LGM)};

return{rkGaruda,kepalaG,kerisG,senapanG,perisaiG}})();
