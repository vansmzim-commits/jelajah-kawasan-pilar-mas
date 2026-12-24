/* ---------- TATA LETAK KAWASAN (v2.3): bangunan pelengkap, pagar tersambung, taman & jalur, mengikuti foto udara ----------
   Semua angka letak memakai koordinat foto udara (u,v) = piksel peta-pilarmas.jpg; TT(u,v) mengubahnya ke meter dunia.
   Bangunan ditulis menghadap +z lokal, lalu diputar lewat `hadap`: s (selatan), t (timur), u (utara), b (barat). */
const TT=(u,v)=>W(...Q(u,v)),HADAP={s:0,t:Math.PI/2,u:Math.PI,b:-Math.PI/2};
const tataM={
 polos:new THREE.MeshLambertMaterial({vertexColors:true}),
 genteng:new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,map:(()=>{const t=cv(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){const x=c*32,y=r*32,q=g.createLinearGradient(x,0,x+32,0);q.addColorStop(0,'#a8a8a8');q.addColorStop(.45,'#ffffff');q.addColorStop(1,'#b4b4b4');g.fillStyle=q;g.fillRect(x,y,32,32);g.fillStyle='rgba(0,0,0,.34)';g.fillRect(x,y+27,32,5);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,y,2,32)}});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t})()}),
 seng:new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,map:(()=>{const t=cv(64,16,(g,w,h)=>{for(let x=0;x<w;x++){const v=205+Math.round(48*Math.sin(x/w*Math.PI*8));g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,0,1,h)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})()}),
 rumput:new THREE.MeshLambertMaterial({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,map:(()=>{const t=cv(256,256,(g,w,h)=>{g.fillStyle='#79b356';g.fillRect(0,0,w,h);let q=5;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<2600;i++){g.fillStyle=['#6ba548','#86c062','#5f9a40','#93c96c'][i%4];g.fillRect(r()*w,r()*h,1.5,2+r()*5)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t})()}),
 aspal:new THREE.MeshLambertMaterial({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,map:(()=>{const t=cv(256,256,(g,w,h)=>{g.fillStyle='#6d6f73';g.fillRect(0,0,w,h);let q=9;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<5200;i++){g.fillStyle=['#5e6064','#7b7d81','#66686c','#85878b'][i%4];g.fillRect(r()*w,r()*h,1.6,1.6)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t})()}),
 paving:new THREE.MeshLambertMaterial({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,map:(()=>{const t=cv(128,128,(g,w,h)=>{g.fillStyle='#8f8a80';g.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=-1;c<4;c++){const v=214+((r*37+c*53+99)%5)*9;g.fillStyle=`rgb(${v},${v-4},${v-14})`;g.fillRect(c*32+(r%2)*16+1,r*16+1,30,14)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t})()})};
const _tb=new THREE.BoxGeometry(1,1,1).toNonIndexed(),_ts=new THREE.IcosahedronGeometry(1,1),_tc={},_tcl=new THREE.Color(),_tm=new THREE.Matrix4(),_to=new THREE.Object3D();
// penggabung bentuk: satu bangunan = satu mesh per bahan, supaya ringan di HP
function susun(x,z,ry=0){const L={},c=Math.cos(ry),s=Math.sin(ry),own=[];
 const q=k=>L[k]||(L[k]={p:[],n:[],c:[],t:[]});
 const S0={x,z,ry,own,L,dunia:(a,b)=>[x+a*c+b*s,z-a*s+b*c],
  geo(k,g,col,px,py,pz,sx,sy,sz,rx=0,r=0,rz=0){if(g.index)g=g.toNonIndexed();_to.position.set(px,py,pz);_to.scale.set(sx,sy,sz);_to.rotation.set(rx,r,rz,'YXZ');_to.updateMatrix();const o=q(k),P=g.attributes.position,N=g.attributes.normal,nm=new THREE.Matrix3().getNormalMatrix(_to.matrix),v=new THREE.Vector3();_tcl.set(col);
   for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(_to.matrix);o.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();o.n.push(v.x,v.y,v.z);o.c.push(_tcl.r,_tcl.g,_tcl.b);o.t.push(0,0)}return S0},
  B:(px,py,pz,sx,sy,sz,col,ry2=0,rx=0,rz=0)=>S0.geo('polos',_tb,col,px,py,pz,sx,sy,sz,rx,ry2,rz),
  C(px,py,pz,r0,r1,h,col,n=12){const key=n+'_'+(r0/r1).toFixed(3);const g=_tc[key]||(_tc[key]=new THREE.CylinderGeometry(r0/r1,1,1,n).toNonIndexed());return S0.geo('polos',g,col,px,py,pz,r1,h,r1)},
  bola:(px,py,pz,a,b,d,col)=>S0.geo('polos',_ts,col,px,py,pz,a,b,d,0,px*7+pz),
  // bidang bebas (atap, lantai): titik berurutan, uv dalam meter / skala
  muka(k,pts,col,sk=1.6){const o=q(k),A=new THREE.Vector3(...pts[0]),e=new THREE.Vector3(...pts[1]).sub(A).normalize(),d=new THREE.Vector3(...pts[pts.length-1]).sub(A),n=e.clone().cross(d).normalize(),f=n.clone().cross(e);_tcl.set(col);const v=new THREE.Vector3();
   for(let i=1;i<pts.length-1;i++)[0,i,i+1].forEach(j=>{o.p.push(...pts[j]);o.n.push(n.x,n.y,n.z);o.c.push(_tcl.r,_tcl.g,_tcl.b);v.set(...pts[j]).sub(A);o.t.push(v.dot(e)/sk,v.dot(f)/sk)});return S0},
  lantai:(px,pz,w,d,y,col=0xffffff,k='paving',sk=2.4)=>S0.muka(k,[[px-w/2,y,pz+d/2],[px+w/2,y,pz+d/2],[px+w/2,y,pz-d/2],[px-w/2,y,pz-d/2]],col,sk),
  papan(t,w,h,px,py,pz,r=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:t}));m.position.set(px,py,pz);m.rotation.y=r;own.push(m);return m},
  padat:(px,pz,hx,hz,r=0,y0=-1,y1=99)=>obb.push([...S0.dunia(px,pz),hx,hz,ry+r,y0,y1]),
  bulat:(px,pz,r)=>circ.push([...S0.dunia(px,pz),r]),
  jadi(bayang=true){const G=new THREE.Group();G.position.set(x,0,z);G.rotation.y=ry;Object.entries(L).forEach(([k,o])=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(o.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(o.t,2));o.p=[];o.n=[];o.c=[];o.t=[];// sudah tersalin, larik mentahnya dilepas
    const m=new THREE.Mesh(g,tataM[k]);m.castShadow=bayang&&!/paving|rumput|aspal/.test(k);m.receiveShadow=true;G.add(m)});own.forEach(m=>G.add(m));scene.add(G);return G}};
 return S0}
const papanNama=(a,b,bg='#10335f',fg='#ffffff',lis='#d9a521')=>cv(512,128,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle=lis;g.lineWidth=8;g.strokeRect(6,6,w-12,h-12);g.textAlign='center';g.fillStyle=fg;g.font='900 50px Nunito,sans-serif';g.fillText(a,w/2,b?62:82,w-40);if(b){g.font='700 28px Nunito,sans-serif';g.fillStyle=lis;g.fillText(b,w/2,102,w-40)}});
/* atap: limas (4 sisi) atau pelana (2 sisi + gevel), lengkap dengan lisplang, nok, dan plafon */
function atap(K,w,d,y,t,col,jenis='limas',k='genteng',lis=0xf4efe4){const X=w/2,Z=d/2,pj=w>=d,r=jenis==='pelana'?(pj?X:Z):Math.max(0,(pj?X-Z:Z-X)),e=y,n=y+t;
 const a=[-X,e,Z],b=[X,e,Z],c=[X,e,-Z],f=[-X,e,-Z],p=pj?[-r,n,0]:[0,n,r],q=pj?[r,n,0]:[0,n,-r];
 if(pj){K.muka(k,[a,b,q,p],col);K.muka(k,[c,f,p,q],col);if(jenis==='pelana'){K.muka('polos',[b,c,q],lis);K.muka('polos',[f,a,p],lis)}else{K.muka(k,[b,c,q],col);K.muka(k,[f,a,p],col)}}
 else{K.muka(k,[b,c,q,p],col);K.muka(k,[f,a,p,q],col);if(jenis==='pelana'){K.muka('polos',[a,b,p],lis);K.muka('polos',[c,f,q],lis)}else{K.muka(k,[a,b,p],col);K.muka(k,[c,f,q],col)}}
 const g=new THREE.Color(col).multiplyScalar(.72).getHex();if(r>.05)K.B(0,n+.04,0,pj?r*2+.2:.34,.2,pj?.34:r*2+.2,g);
 if(jenis==='limas')[[a,p],[b,pj?q:p],[c,q],[f,pj?p:q]].forEach(([s,u])=>{const dx=u[0]-s[0],dy=u[1]-s[1],dz=u[2]-s[2],L=Math.hypot(dx,dy,dz);K.B((s[0]+u[0])/2,(s[1]+u[1])/2+.05,(s[2]+u[2])/2,.24,.16,L,g,Math.atan2(dx,dz),-Math.atan2(dy,Math.hypot(dx,dz)))});
 K.muka('polos',[f,c,b,a],0xe9e3d6);[[0,Z,w,.1],[0,-Z,w,.1],[X,0,.1,d],[-X,0,.1,d]].forEach(([x,z,sx,sz])=>K.B(x,e-.05,z,sx+.1,.24,sz+.1,lis))}
/* rumah/gedung tertutup: pondasi, dinding, pilar sudut, pintu, jendela berkusen, teras, papan nama, pot */
function gedung({u,v,w,d,h=3.4,hadap='s',miring=0,dinding=0xf3ece0,lisW=0xffffff,atapW=0xa8452f,jenis='limas',tinggi=0,k='genteng',nama='',sub='',papanW,pintu=1,teras=1.8,lantai=1,kusen=0x5a3a26}){if(hadap==='t'||hadap==='b')[w,d]=[d,w];// w = barat-timur, d = utara-selatan pada peta
 const[x,z]=TT(u,v),K=susun(x,z,HADAP[hadap]+miring*Math.PI/180),X=w/2,Z=d/2;
 K.B(0,.12,0,w+.7,.24,d+.7,0x8d8a84);K.B(0,h/2,0,w,h,d,dinding);K.B(0,.5,0,w+.08,.62,d+.08,0x8a6f58);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>K.B(a*X,h/2,b*Z,.36,h,.36,lisW));if(lantai>1)K.B(0,h/lantai,0,w+.16,.22,d+.16,lisW);
 const jendela=(px,py,pz,r,lb=1.5)=>{const c=Math.cos(r),s=Math.sin(r),P=(a,y,b,sx,sy,sz,co)=>K.B(px+a*c+b*s,py+y,pz-a*s+b*c,sx,sy,sz,co,r);P(0,0,.03,lb+.2,1.5,.1,kusen);[-1,1].forEach(q=>{P(q*lb/4,0,.07,lb/2-.08,1.3,.06,0x8fc3e0);P(q*lb/4-.12,.3,.105,.1,.5,.01,0xdff1fb)});P(0,-.82,.14,lb+.4,.12,.34,lisW);P(0,.84,.1,lb+.4,.12,.22,lisW)};
 for(let l=0;l<lantai;l++){const y=l*h/lantai+1.75,sisi=(L)=>{const n=Math.max(1,Math.floor(L/3.4));return Array.from({length:n},(_,i)=>(i+.5)*L/n-L/2)};
  sisi(w).forEach(a=>{if(l||!pintu||Math.abs(a)>1.9)jendela(a,y,Z,0);jendela(a,y,-Z,Math.PI)});sisi(d).forEach(a=>{jendela(X,y,a,Math.PI/2);jendela(-X,y,a,-Math.PI/2)})}
 if(pintu){K.B(0,1.3,Z+.05,2.3,2.5,.14,kusen);[-.5,.5].forEach(a=>{K.B(a,1.24,Z+.13,.94,2.24,.07,0x8a5a33);K.B(a,1.75,Z+.175,.6,.8,.02,0x8fc3e0);K.B(a,.75,Z+.175,.6,.6,.02,0x734722);K.B(a*.24,1.2,Z+.2,.06,.26,.06,0xe0b23a)});K.B(0,.08,Z+.95,3,.16,1.1,0xa9a49a);
  [-1.65,1.65].forEach(a=>{K.C(a,.34,Z+.62,.34,.24,.56,0xb5643c);K.bola(a,.95,Z+.62,.46,.5,.46,0x3f8f3a);K.bola(a+.12,1.2,Z+.7,.16,.16,.16,0xe85d8a);K.bulat(a,Z+.62,.3);K.B(a*.86,2.25,Z+.14,.16,.3,.14,0xffe2a6)})}
 if(teras&&pintu){const tw=Math.min(w,6.4),y=2.95;K.B(0,y,Z+teras/2,tw,.12,teras+.2,atapW,0,.1);[-1,1].forEach(a=>{K.C(a*(tw/2-.2),y/2,Z+teras-.05,.1,.12,y,lisW,8);K.bulat(a*(tw/2-.2),Z+teras-.05,.16)})}
 K.B(X+.28,2.3,-Z*.45,.5,.6,.9,0xe8eaec);
 const T=tinggi||Math.min(w,d)*.3;if(jenis==='datar'){K.B(0,h+.12,0,w+.8,.24,d+.8,atapW);[[0,Z],[0,-Z]].forEach(([a,b])=>K.B(a,h+.45,b+Math.sign(b)*.3,w+.8,.5,.16,lisW));[[X],[-X]].forEach(([a])=>K.B(a+Math.sign(a)*.3,h+.45,0,.16,.5,d+.8,lisW))}else atap(K,w+1.6,d+1.6,h,T,atapW,jenis,k);
 if(nama)K.papan(papanNama(nama,sub,papanW),Math.min(w-.6,5),1.25,0,h>3.9?h-.75:3.5+(teras?.05:0),Z+(teras&&h<=3.9?teras+.06:.12));
 K.padat(0,0,X+.12,Z+.12);K.jadi();return K}
/* pendopo terbuka: lantai, tiang berumpak, pagar pendek, bangku, atap */
function pendopo({u,v,w,d,h=3.1,hadap='s',miring=0,atapW=0x6b4a3a,jenis='limas',k='genteng',tinggi=0,tiang=0xb0793f,nama='',sub='',papanW,bangku=1,pagar=1,ubin=0xd9b48a}){const[x,z]=TT(u,v),K=susun(x,z,HADAP[hadap]+miring*Math.PI/180),X=w/2-.35,Z=d/2-.35,nx=Math.max(1,Math.round(w/5)),nz=Math.max(1,Math.round(d/5));
 K.B(0,.07,0,w,.14,d,0x8d8a84);K.lantai(0,0,w-.3,d-.3,.15,ubin);
 const T=(a,b)=>{K.B(a,.34,b,.44,.4,.44,0x9a958c);K.B(a,h/2+.1,b,.2,h,.2,tiang);K.B(a,h-.35,b,.5,.1,.5,tiang);K.bulat(a,b,.22)};
 for(let i=0;i<=nx;i++)[-Z,Z].forEach(b=>T(-X+2*X*i/nx,b));for(let i=1;i<nz;i++)[-X,X].forEach(a=>T(a,-Z+2*Z*i/nz));
 [[0,-Z,2*X,.16],[0,Z,2*X,.16],[-X,0,.16,2*Z],[X,0,.16,2*Z]].forEach(([a,b,sx,sz])=>K.B(a,h,b,sx,.2,sz,tiang));
 if(pagar){const R=(a,b,L,q)=>{[.95,.45].forEach(y=>K.B(a,y,b,q?.08:L,.08,q?L:.08,tiang));const n=Math.floor(L/.45);for(let i=1;i<n;i++){const o=-L/2+i*L/n;K.B(a+(q?0:o),.55,b+(q?o:0),.05,.84,.05,tiang)}K.padat(a,b,q?.08:L/2,q?L/2:.08)};R(0,-Z,2*X,0);R(-X,0,2*Z,1);R(X,0,2*Z,1)}
 if(bangku){const n=Math.max(1,Math.floor(w/4.2));for(let i=0;i<n;i++){const a=(i+.5)*w/n-w/2;K.B(a,.78,-.2,1.7,.09,.9,0x9a6234);K.B(a,.44,-.2,.16,.66,.5,0x7a4a26);[-.85,.75].forEach(b=>K.B(a,.46,b-.15,1.7,.08,.32,0xb57a44));K.padat(a,-.2,.85,.8)}}
 atap(K,w+1.4,d+1.4,h+.1,tinggi||Math.min(w,d)*.36,atapW,jenis,k);if(nama)K.papan(papanNama(nama,sub,papanW),Math.min(w-.5,4.6),1.1,0,h-.25,d/2+.95);K.jadi();return K}
/* kanopi datar di tepi kolam */
function kanopi({u,v,w,d,h=2.9,miring=0,warna=0xf6f8fb,k='seng',rangka=0xdfe5ea,kursi=0}){const[x,z]=TT(u,v),K=susun(x,z,miring*Math.PI/180),X=w/2,Z=d/2,n=Math.max(1,Math.round(w/4.5));
 K.muka(k,[[-X,h,Z],[X,h,Z],[X,h+.45,-Z],[-X,h+.45,-Z]],warna,1.3);K.B(0,h-.04,Z,w,.14,.08,rangka);K.B(0,h+.4,-Z,w,.14,.08,rangka);
 for(let i=0;i<=n;i++){const a=-X+.2+(w-.4)*i/n;[[Z-.2,h],[-Z+.2,h+.4]].forEach(([b,t])=>{K.C(a,t/2,b,.07,.07,t,rangka,8);K.bulat(a,b,.12)})}
 if(kursi)for(let i=0;i<n;i++){const a=-X+(i+.5)*w/n;K.B(a,.42,-Z*.25,2.2,.1,.6,0x3b82f6);K.B(a,.75,-Z*.25-.3,2.2,.5,.08,0x2563eb);[-.9,.9].forEach(o=>K.B(a+o,.2,-Z*.25,.08,.4,.5,0x64748b));K.padat(a,-Z*.25,1.1,.32)}
 K.jadi();return K}
/* pagar tersambung: tembok dasar, panel, topi, dan tiang di tiap 5 m serta di setiap sudut; penghalang utuh tanpa celah */
function pagar(pts,{tutup=false,h=2.1,celah=[],gaya='tembok',tebal=.3}={}){const n=pts.length-(tutup?0:1);
 for(let i=0;i<n;i++){const A=pts[i],B=pts[(i+1)%pts.length],L=Math.hypot(B[0]-A[0],B[1]-A[1]);if(L<.05)continue;const ry=-Math.atan2(B[1]-A[1],B[0]-A[0]);let bag=[[0,L]];
  celah.filter(c=>c[0]===i).forEach(([,a,b])=>{bag=bag.flatMap(([s,e])=>b<=s||a>=e?[[s,e]]:[[s,a],[b,e]].filter(([p,q])=>q-p>.05))});
  bag.forEach(([s,e])=>{for(let c=s;c<e-.01;c+=40){const f=Math.min(e,c+40),m=(c+f)/2,l=f-c,K=susun(A[0]+(B[0]-A[0])*m/L,A[1]+(B[1]-A[1])*m/L,ry);const np=Math.max(1,Math.round(l/5));
   if(gaya==='tembok'){K.B(0,.25,0,l,.5,.34,0x6f747b);K.B(0,h/2+.15,0,l,h-.5,.2,0xe9ecef);K.B(0,h-.04,0,l,.14,.36,0x22b8e6);K.B(0,h*.62,0,l,.1,.24,0x9fdcf3);for(let j=0;j<=np;j++){const a=-l/2+l*j/np;K.B(a,h/2+.1,0,.5,h+.2,.5,0xdfe4e8);K.B(a,h+.28,0,.62,.16,.62,0x1f8fc4)}
    for(let j=0;j<np;j++){const a=-l/2+l*(j+.5)/np;K.B(a,h*.38,0,l/np-1,.5,.24,0xd3dae0)}}
   else{K.B(0,.16,0,l,.32,.3,0x9a958c);[.62,1.05].forEach(y=>K.B(0,y,0,l,.08,.07,0xf7f7f4));const b=Math.max(1,Math.round(l/.5));for(let j=0;j<=b;j++)K.B(-l/2+l*j/b,.76,0,.12,.92,.05,0xffffff);for(let j=0;j<=np;j++){const a=-l/2+l*j/np;K.B(a,.75,0,.3,1.5,.3,0xf1efe9);K.B(a,1.55,0,.42,.12,.42,0x2f8f6f)}}
   K.jadi(gaya==='tembok')}
   const m=(s+e)/2;obb.push([A[0]+(B[0]-A[0])*m/L,A[1]+(B[1]-A[1])*m/L,(e-s)/2+tebal*.5,tebal,ry])})}}
const lampu=(K,a,b,h=3.6)=>{K.C(a,.15,b,.2,.26,.3,0x30363d,10);K.C(a,h/2,b,.06,.08,h,0x30363d,8);K.B(a,h+.05,b,.5,.08,.5,0x30363d);K.C(a,h+.28,b,.2,.14,.4,0xfff0bd,8);K.C(a,h+.55,b,.04,.28,.16,0x30363d,8);K.bulat(a,b,.2)};
const bangkuT=(K,a,b,r=0)=>{const c=Math.cos(r),s=Math.sin(r),P=(x,y,z,sx,sy,sz,co)=>K.B(a+x*c+z*s,y,b-x*s+z*c,sx,sy,sz,co,r);[-.18,0,.18].forEach(z=>P(0,.46,z,1.8,.06,.14,0xa8693a));[.68,.88].forEach(y=>P(0,y,-.3,1.8,.13,.05,0xa8693a));[-.75,.75].forEach(x=>{P(x,.24,0,.08,.48,.5,0x30363d);P(x,.7,-.3,.08,.6,.06,0x30363d)});K.padat(a,b,.9,.32,r)};
const _tsm=new THREE.SphereGeometry(1,8,5,0,Math.PI*2,0,Math.PI*.68),_tbg=new THREE.OctahedronGeometry(1,0);// semak & bunga: hemat segitiga karena jumlahnya ribuan
const semak=(K,a,b,s,i)=>{K.geo('polos',_tsm,[0x3f8f3a,0x4fa045,0x357a33,0x5cae4d][i%4],a,s*.7,b,s,s*.85,s,0,i);if(i%3===0)for(let j=0;j<3;j++)K.geo('polos',_tbg,[0xf472b6,0xfacc15,0xf87171,0xffffff][(i+j)%4],a+Math.sin(i+j*2.1)*s*.7,s*1.25,b+Math.cos(i+j*2.1)*s*.7,.17,.17,.17,0,i+j)};
/* petak taman: batu tepi, tanah, semak & bunga; padat supaya tidak terinjak */
function petak(u0,v0,u1,v1,o){petakM(...TT(u0,v0),...TT(u1,v1),o)}
// sama, tetapi sudutnya langsung dalam meter dunia; mengembalikan grupnya
function petakM(a,b,c,d,{pohon=0}={}){const w=c-a,l=d-b,K=susun((a+c)/2,(b+d)/2),u0=a/S+545,v0=b/S+375;K.B(0,.13,0,w,.26,l,0xb9b2a4);K.B(0,.2,0,w-.5,.26,l-.5,0x4f8a3d);
 let i=Math.round(u0+v0);const n=Math.max(2,Math.round(w/1.5)),m=Math.max(2,Math.round(l/1.5));for(let p=0;p<=n;p++)[-1,1].forEach(q=>semak(K,-w/2+.75+(w-1.5)*p/n,q*(l/2-.75),.52,i++));for(let p=1;p<m;p++)[-1,1].forEach(q=>semak(K,q*(w/2-.75),-l/2+.75+(l-1.5)*p/m,.52,i++));
 for(let p=0;p<pohon;p++){const x=(p+.5)*w/pohon-w/2,z=((p%2)*2-1)*l*.14*(l>8?1:0),s=1+((i+p*3)%4)*.14;K.C(x,1.5*s,z,.16,.26,3*s,0x7a5a3c,8);[[0,3.7,0,1.9],[.95,3.2,.5,1.2],[-.9,3.3,-.4,1.25],[.1,4.7,-.2,1.2]].forEach(([e,y,f,r],j)=>K.bola(x+e*s,y*s,z+f*s,r*s,r*.85*s,r*s,[0x3d8a36,0x4c9a3f,0x357a33,0x58a849][j]))}
 K.padat(0,0,w/2,l/2);return K.jadi()}
const susunT=susun;// nama lain: modul rpg punya susun sendiri
/* jalur paving bertepi */
function jalur(x0,z0,x1,z1,col=0xcdb894,y=.05){const w=x1-x0,d=z1-z0,K=susun((x0+x1)/2,(z0+z1)/2);K.lantai(0,0,w,d,y,col);if(w>=d)[-1,1].forEach(s=>K.B(0,.05,s*d/2,w,.1,.18,0x9a958c));else[-1,1].forEach(s=>K.B(s*w/2,.05,0,.18,.1,d,0x9a958c));K.jadi(false)}

let _tahan=[],_nk=0;const tahan=(x,z,r)=>{_tahan.push(circ.length);circ.push([x,z,r])};
function tataBangunan(){
 /* == pagar keliling kawasan: menyambung dari pilar gerbang kiri memutar sampai pilar kanan == */
 const PW=POLY.map(p=>W(...p)),gA=PW[GATE],gB=PW[GATE+1],gl=(x,z)=>GT.lw(x,z);
 const kiri=gl(.2,-10.4),kanan=gl(.2,9.0);// ujung loket & ujung tembok mural
 const kel=[kanan,...PW.slice(GATE+1),PW[0],...PW.slice(1,GATE),gA,kiri];
 const iKota=kel.findIndex(p=>p===PW[6]),LK=Math.hypot(PW[7][0]-PW[6][0],PW[7][1]-PW[6][1]);
 pagar(kel,{celah:[[iKota,LK*.5,LK*.6]]});
 /* == tembok pemisah parkiran & area kolam disambung sampai pagar utara dan selatan == */
 pagar([TT(590,293.5),TT(590,243),TT(566,243),TT(566,161)],{celah:[[2,1.5,6.5]]});
 pagar([TT(590,553),TT(590,612)]);
 pagar([TT(356,241),TT(444,241)]);pagar([TT(462,241),TT(566,243)]);// batas parkiran & taman utara (ada celah jalan)
 /* == jalan depan & halaman selatan == */
 const J=(a,b)=>W(a,b);
 /* ujung barat jalan depan terbuka: gerbang Pangkalan Antariksa (src/antariksa.js) */
 pagar([J(265,537),J(235,537),J(235,923),J(211,923)],{gaya:'kayu'});pagar([J(211,946),J(441,946),J(441,1072),J(749,1072),J(749,946),J(918,946)],{gaya:'kayu'});
 pagar([J(441,948.5),J(749,948.5)],{gaya:'kayu',celah:[[0,64,77]]});

 /* == sisi barat == */
 gedung({u:296,v:137,w:46,d:16,h:4.6,hadap:'s',atapW:0x9c4433,jenis:'pelana',tinggi:3.4,nama:'GUDANG & BENGKEL HYDRO',sub:'Pilar Mas'});
 gedung({u:258,v:190.5,w:15,d:22,h:4,hadap:'t',atapW:0x9c4433,jenis:'pelana',tinggi:3,nama:'GUDANG GALON',sub:'Isi ulang & antar'});
 gedung({u:334,v:190.5,w:15,d:22,h:4,hadap:'b',atapW:0x9c4433,jenis:'pelana',tinggi:3,nama:'BENGKEL ARMADA',sub:'Hydro Pilar Mas'});
 kolamKubah();
 gedung({u:402,v:128,w:17,d:9,h:3.2,hadap:'s',atapW:0x9c4433,nama:'RUMAH PAKAN IKAN',teras:0});
 pendopo({u:501,v:146,w:22,d:10,atapW:0xb5642f,nama:'SAUNG MINI ZOO',sub:'Taman burung & satwa'});
 gedung({u:385,v:304,w:27,d:27,h:6.6,lantai:2,hadap:'t',dinding:0xf5f2ea,atapW:0x565b68,tinggi:3.6,nama:'KANTOR PILAR MAS GROUP',sub:'Hydro · Globe.Net · Edu Wisata',teras:2.6});
 gedung({u:373,v:254,w:12,d:6,h:3.2,hadap:'s',atapW:0x565b68,nama:'POS KEAMANAN',teras:0,pintu:0});
 garasi();
 gedung({u:257,v:305,w:11,d:11,h:3.3,hadap:'t',atapW:0x6b6f78,nama:'GUDANG ALAT',papanW:'#475569'});
 gedung({u:258,v:437,w:15,d:23,h:3.4,hadap:'t',atapW:0xc4793a,tinggi:4.4,nama:'JOGLO PILAR MAS',sub:'Ruang tamu & musyawarah',papanW:'#5a2e14'});
 gedung({u:258,v:496.5,w:16,d:17,h:3.3,hadap:'t',atapW:0x9c4433,nama:'KELAS HD STAR 1',sub:'Belajar Bahasa Inggris di Alam',papanW:'#1d4ed8'});
 gedung({u:258,v:583,w:17,d:17,h:3.3,hadap:'t',atapW:0x9c4433,nama:'KELAS HD STAR 2',sub:'Belajar Bahasa Inggris di Alam',papanW:'#1d4ed8'});
 payungBesar();
 gedung({u:314.7,v:503,w:16,d:25,h:3.4,hadap:'t',atapW:0xa84b38,jenis:'pelana',nama:'CAFE PILARMAS',sub:'Kopi · Makanan · Camilan',papanW:'#7c2d12'});
 gedung({u:314.7,v:577,w:16,d:20,h:3.6,hadap:'t',atapW:0x7b8494,k:'seng',jenis:'pelana',nama:'CAFE & RESTO',sub:'Masakan Sunda',papanW:'#7c2d12'});
 menaraAir();gedung({u:480,v:586,w:13,d:13,h:3.3,hadap:'u',dinding:0xeef2f0,atapW:0x4f7f86,nama:'TOILET UMUM',sub:'Pria · Wanita',papanW:'#1d4ed8'});
 gedung({u:520,v:586,w:11,d:13,h:3.3,hadap:'u',atapW:0x8b7f77,nama:'PUSAT INFORMASI',sub:'Peta & tiket',papanW:'#0f766e'});
 gazeboKecil(489.2,468,0xc9764a);

 /* == sisi kolam == */
 gedung({u:611,v:200,w:29,d:20,h:4.4,hadap:'s',dinding:0xefe3cf,atapW:0x4a4d57,tinggi:4.4,nama:'SAUNG LAGUNA',sub:'Kelas Global Hospitality',papanW:'#7a1d2b'});
 [-1,1].forEach(s=>lengkung(670,290,41,53,s>0?0:Math.PI));
 gedung({u:733,v:345,w:7,d:12,h:3,hadap:'b',atapW:0x9aa0a6,k:'seng',nama:'RUANG BILAS',papanW:'#0369a1',teras:0});
 gedung({u:797,v:354,w:15,d:6.5,h:3,hadap:'s',atapW:0x7b8494,k:'seng',jenis:'pelana',nama:'KAMAR GANTI',papanW:'#0369a1',teras:0});
 [-1,1].forEach(s=>kanopi({u:674+s*27,v:415.6,w:13,d:4.6}));kanopi({u:674,v:498,w:31,d:10,h:3,warna:0x4f7fd0,rangka:0xe5e7eb,kursi:1});
 kanopi({u:896,v:456,w:20,d:5,warna:0x4f7fd0,rangka:0xe5e7eb,kursi:1});kanopi({u:880,v:505,w:16,d:5.5,warna:0x4f7fd0,rangka:0xe5e7eb,kursi:1});
 pendopo({u:611,v:545,w:24,d:8,hadap:'t',atapW:0x43464f,nama:'SAUNG KOLAM BAYI',sub:'Tempat menunggu anak'});
 gedung({u:644,v:601,w:14,d:9,h:3.2,hadap:'u',atapW:0x43464f,nama:'TOKO RENANG',sub:'Ban · Kacamata · Baju renang',papanW:'#0369a1'});
 gedung({u:704,v:601,w:14,d:9,h:3.2,hadap:'u',dinding:0xf2c230,atapW:0x43464f,nama:'PILARMAS CAFETARIA',papanW:'#7c2d12'});
 pendopo({u:1003,v:428,w:32,d:11,hadap:'b',atapW:0x8d9499,k:'seng',nama:'AREA SAUNG',sub:'Tempat istirahat perenang'});
 gedung({u:880,v:558,w:20,d:8,h:3.3,hadap:'u',atapW:0xf1f3f4,k:'seng',jenis:'pelana',nama:'CAFE & RESTO KOLAM',papanW:'#7c2d12'});
 pasarSeni();

 /* == halaman selatan: dari Rumah Adela menuju gerbang == */
 jalur(-34,134,46,142);jalur(9,115,19,134);jalur(-17,142,-7,147);jalur(33,142,43,146);
 bundaran(14,138);
 const K=susun(5,133);const ge=f=>(a,b,...r)=>f(a-5,b-133,...r);[-28,-4,30,42].forEach(x=>[133.2,142.8].forEach(z=>ge((a,b)=>lampu(K,a,b))(x,z)));[118,128].forEach(z=>[8.2,19.8].forEach(x=>ge((a,b)=>lampu(K,a,b))(x,z)));
 [[-24,143.4,Math.PI],[0,143.4,Math.PI],[-32,132.6,0],[26,132.6,0]].forEach(([a,b,r])=>bangkuT(K,a-5,b-133,r));
 [[3.2,-10,'Gerbang Pilar Mas','↑ Kolam · Kantor · Cafe']].forEach(([x,z,a,b])=>{K.C(x,1.4,z,.08,.08,2.8,0x5b4636,8);K.bulat(x,z,.2);K.B(x,2.5,z+.05,3.1,.85,.06,0x23705a);K.papan(papanNama(a,b,'#2f8f6f','#fff','#ffe08a'),3,.75,x,2.5,z+.1)});
 K.jadi();
 // lampu, bangku, dan papan arah di simpang jalan setapak
 {const L=susun(-60,20),p=(u,v,f)=>{const[a,b]=TT(u,v);f(a+60,b-20)};[[361,396],[361,445.5],[361,490.5],[361,536],[416.5,535],[465,535],[513.5,535],[416.5,445.5],[465,445.5],[513.5,445.5],[416.5,490.5],[465,490.5],[513.5,490.5],[295.5,398],[295.5,345],[295.5,300],[295.5,235],[295.5,473],[295.5,540],[280,560],[425,405],[372,340],[300,205],[345,205]].forEach(([u,v])=>p(u,v,(a,b)=>lampu(L,a,b)));
  [[392,533.4,0],[441,533.4,0],[489,533.4,0],[537,533.4,0],[400,384,0],[380,384,0],[405,352,Math.PI/2*3],[405,372,Math.PI/2*3]].forEach(([u,v,r])=>p(u,v,(a,b)=>bangkuT(L,a,b,r)));
  [[559,490,'← Taman · Cafe','↑ Parkir · Kantor · Gerbang Tengah'],[423,398,'← Aula · Panggung','↑ Kantor Pilar Mas'],[355,536,'← Kelas HD Star','→ Taman · Gerbang']].forEach(([u,v,t1,t2])=>p(u,v,(a,b)=>{L.C(a,1.4,b,.08,.08,2.8,0x5b4636,8);L.bulat(a,b,.2);L.B(a,2.5,b+.05,3.1,.85,.06,0x23705a);L.papan(papanNama(t1,t2,'#2f8f6f','#fff','#ffe08a'),3,.75,a,2.5,b+.1)}));L.jadi()}
 // lapangan GOR badminton
 {const G=susun(-14,163);G.lantai(0,0,16,8,.045,0x2f8f5b,'polos');[[0,3.05,13.4,.06],[0,-3.05,13.4,.06],[0,2.6,13.4,.05],[0,-2.6,13.4,.05],[-6.7,0,.06,6.1],[6.7,0,.06,6.1],[-1.98,0,.05,6.1],[1.98,0,.05,6.1]].forEach(([a,b,w,d])=>G.B(a,.055,b,w,.02,d,0xffffff));G.B(-4.3,.055,0,4.7,.02,.05,0xffffff);G.B(4.3,.055,0,4.7,.02,.05,0xffffff);
  [-3.2,3.2].forEach(b=>{G.C(0,.8,b,.05,.05,1.6,0x334155,8);G.bulat(0,b,.12)});G.B(0,1.52,0,.05,.08,6.4,0xffffff);for(let i=0;i<13;i++)G.B(0,1.18,-3+i*.5,.02,.68,.03,0xd6dbe0);[.9,1.1,1.3].forEach(y=>G.B(0,y,0,.02,.02,6.4,0xd6dbe0));G.padat(0,0,.08,3.2);G.jadi(false)}
 // titik yang harus tetap lapang (sarang boss, tempat berburu, papan): pohon tidak tumbuh di sini
 alas();
 _nk=boxes.length;PETAK.forEach(([a,b,c,d])=>{const[x0,z0]=TT(a,b),[x1,z1]=TT(c,d);boxes.push([x0-2,x1+2,z0-2,z1+2])});// pohon lama tidak tumbuh di petak taman
 tahan(...TT(500,205),9);tahan(...TT(398,575),9);tahan(...TT(800,512),9)}

/* alas tanah: paving, rumput, aspal, dan dek kolam yang tajam dari dekat, menutup gambar atap datar di foto udara */
function alas(){const J0=p=>p-QX,A=(k,col,sk,y,...R)=>{const K=susun(0,0);R.forEach(([a,b,c,d])=>{const[x0,z0]=TT(a,b),[x1,z1]=TT(c,d);K.muka(k,[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],col,sk)});K.jadi(false)};
 A('aspal',0xe2e2e2,9,.014,[556,404,592,615],[J0(211),617.5,J0(919),641],[204,232,233,618],[425,243,589,404],[560,400,589,480]);
 A('paving',0xa89c88,4,.018,[232.5,110,356,617.5],[356,240,425,404],[356,404,560,617.5],[566,160,749,254],[590,250,749,618]);
 A('paving',0xa9adb0,3,.018,[748,346,1021,620]);A('paving',0xa9adb0,3,.018,[890,620,1023,645]);
 A('paving',0x7f8892,3,.024,[779,370,962,440]);
 A('rumput',0xb4bfae,7,.018,[356,110,566,241]);A('rumput',0xb4bfae,7,.024,[366,558,432,606],[830,486,925,541],[984,482,1020,518],[748,346,1021,352],[593,606,640,617]);
 A('paving',0xa89c88,4,.012,[411,641,719,767]);A('rumput',0xb4bfae,7,.02,[652,643,719,767]);
 {const K=susun(0,109);for(let x=-150;x<140;x+=7)if(Math.abs(x-13)>9)K.B(x,.03,0,3,.02,.16,0xf1f5f9);for(let i=0;i<8;i++)K.B(9.8+i*1.2,.03,0,.6,.02,8,0xf8fafc);K.jadi(false)}// garis jalan & zebra cross
 // bibir & dasar kolam
 const K=susun(0,0),elips=(u,v,a,b,y,col)=>{const[x,z]=TT(u,v),P=[];for(let i=0;i<40;i++){const t=-i/40*Math.PI*2;P.push([x+Math.cos(t)*a*S,y,z+Math.sin(t)*b*S])}K.muka('polos',P,col)};
 [[670,294,32,32],[671,365,41,41],[674,551,36,23]].forEach(([u,v,a,b])=>elips(u,v,a+4,b+4,.03,0xf4f1e8));[[670,294,32,32],[671,365,41,41],[674,551,36,23]].forEach(([u,v,a,b])=>elips(u,v,a,b,.045,0x2fa9dc));
 [[674,452,86,52],[887,409,114,56]].forEach(([u,v,w,d])=>{const[x,z]=TT(u,v);K.lantai(x,z,w*S+3,d*S+3,.03,0xf4f1e8,'polos');K.lantai(x,z,w*S,d*S,.045,0x2fa9dc,'polos')});K.jadi(false)}
function kolamKubah(){const[x,z]=TT(402,190),K=susun(x,z);const w=25,d=31;K.B(0,.05,0,w,.1,d,0x4d6b52);[[0,d/2,w,.5],[0,-d/2,w,.5],[w/2,0,.5,d],[-w/2,0,.5,d]].forEach(([a,b,sx,sz])=>K.B(a,.3,b,sx+.5,.6,sz,0xc2b28a));
 K.padat(0,0,w/2+.2,d/2+.2);K.C(1,.4,-8,7.2,7.4,.8,0xe5e7eb,24);const ds=new THREE.IcosahedronGeometry(6.6,1);for(let i=0;i<ds.attributes.position.count/3;i++){const P=[0,1,2].map(j=>new THREE.Vector3().fromBufferAttribute(ds.attributes.position,i*3+j));if(P.every(p=>p.y<.4))continue;K.muka('polos',P.map(p=>[p.x+1,Math.max(.7,p.y+.8),p.z-8]),[0xe8f2fb,0x9cc4e8,0x5f95cf,0xcfe3f5][i%4])}
 [[-8,4],[6,9],[-3,12],[8,2],[-7,-3]].forEach(([a,b],i)=>{K.C(a,.13,b,.9,.9,.06,0x4fa045,12);if(i%2)K.bola(a,.3,b,.28,.25,.28,0xf9a8d4)});for(let i=0;i<9;i++)K.bola(-6+i*1.6,.12,5+Math.sin(i*2)*4,.18,.07,.5,[0xf97316,0xffffff,0xef4444][i%3]);
 K.C(5,.6,11,.5,.8,1.2,0x9a958c,10);K.papan(papanNama('KUBAH KOLAM IKAN','Jangan memberi roti ya!','#0f766e'),4.4,1.1,0,1.5,d/2+.32);K.B(-2,.9,d/2+.2,.1,1.5,.1,0x334155);K.B(2,.9,d/2+.2,.1,1.5,.1,0x334155);K.jadi()}
function garasi(){const[x,z]=TT(508,267),K=susun(x,z),w=20,d=19,h=3.9;K.lantai(0,0,w,d,.04,0xb9bcc0);[-1,0,1].forEach(a=>[-1,0,1].forEach(b=>{if(!a&&!b)return;K.B(a*(w/2-.4),h/2,b*(d/2-.4),.34,h,.34,0x3b4350);K.B(a*(w/2-.4),.4,b*(d/2-.4),.44,.8,.44,0xfacc15);K.bulat(a*(w/2-.4),b*(d/2-.4),.3)}));
 K.muka('seng',[[-w/2-.8,h+.2,d/2+.8],[w/2+.8,h+.2,d/2+.8],[w/2+.8,h+1.5,-d/2-.8],[-w/2-.8,h+1.5,-d/2-.8]],0x565b68,1.3);[[0,d/2+.8,w+1.6,.12,h+.15],[0,-d/2-.8,w+1.6,.12,h+1.45]].forEach(([a,b,sx,sz,y])=>K.B(a,y,b,sx,.26,sz,0xdfe5ea));
 [-6.6,-2.2,2.2,6.6].forEach(a=>K.B(a,.06,0,.12,.02,d-3,0xffffff));K.papan(papanNama('PARKIR ARMADA','Pilar Mas Group','#1e293b'),6,1.4,0,h-.35,d/2+.9);K.jadi()}
function payungBesar(){const[x,z]=TT(314.7,445),K=susun(x,z),n=16,r=7.4,cl=[0x3b82f6,0xf8fafc,0xf97316,0x1e3a8a];K.C(0,.06,0,7.6,7.7,.12,0xcfc8ba,32);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;K.muka('seng',[[Math.cos(b)*r,3.5,Math.sin(b)*r],[Math.cos(a)*r,3.5,Math.sin(a)*r],[0,5.9,0]],cl[i%4],1.5);if(i%2===0){K.C(Math.cos(a)*(r-.4),1.75,Math.sin(a)*(r-.4),.1,.12,3.5,0xf1f5f9,8);K.bulat(Math.cos(a)*(r-.4),Math.sin(a)*(r-.4),.18)}}
 K.C(0,6.1,0,.05,.3,.6,0xd9a521,8);K.jadi()}
function menaraAir(){const[x,z]=TT(447,586),K=susun(x,z);K.C(0,2,0,3.9,4.2,4,0x9a5a3f,20);for(let i=1;i<8;i++)K.C(0,i*.5,0,4.12-i*.035,4.14-i*.035,.05,0x7c4630,20);K.C(0,4.1,0,4.1,4.1,.3,0xd8d2c4,20);K.C(0,5.2,0,.5,.5,2,0x6b7280,8);[[-1.6,-1.2],[1.6,-1.2],[0,1.7]].forEach(([a,b],i)=>{K.C(a,5.4,b,1.15,1.2,2.4,[0x2563eb,0x2563eb,0xf97316][i],14);K.C(a,6.7,b,.4,1.1,.4,[0x1d4ed8,0x1d4ed8,0xea580c][i],14)});for(let i=0;i<10;i++)K.B(0,.4+i*.4,-4.2,.7,.06,.08,0x374151);[-.36,.36].forEach(a=>K.B(a,2.3,-4.2,.06,4.6,.08,0x374151));
 K.papan(papanNama('MENARA AIR','','#7c4630'),3.4,.9,0,2.6,-4.35,Math.PI);K.bulat(0,0,4.3);K.jadi()}
function gazeboKecil(u,v,c){const[x,z]=TT(u,v),K=susun(x,z);K.B(0,.25,0,8,.5,8,0xc7b299);K.B(0,.52,0,7.6,.06,7.6,0xe3d2b4);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{K.B(a*3.4,2.1,b*3.4,.28,3.2,.28,0x7a4a26)});atap(K,9.4,9.4,3.7,2.3,c);atap(K,3.4,3.4,5.6,1.5,c);K.B(0,1,0,1.8,.1,1.8,0x9a6234);K.C(0,.75,0,.14,.2,.5,0x7a4a26,8);[[0,1.6],[0,-1.6],[1.6,0],[-1.6,0]].forEach(([a,b])=>K.C(a,.78,b,.32,.3,.5,0xb57a44,10));K.padat(0,0,4,4);K.jadi()}
// kanopi putih melengkung di kiri & kanan Kolam 8
function lengkung(u,v,r0,r1,th){const[x,z]=TT(u,v),K=susun(x,z),a0=r0*S,a1=r1*S,n=9,sp=.62;for(let i=0;i<n;i++){const a=th-sp+2*sp*i/n,b=th-sp+2*sp*(i+1)/n,P=(r,t,y)=>[Math.cos(t)*r,y,Math.sin(t)*r];K.muka('polos',[P(a0,b,2.9),P(a1,b,3.3),P(a1,a,3.3),P(a0,a,2.9)],0xf8fafc);K.muka('polos',[P(a0,a,2.88),P(a1,a,3.28),P(a1,b,3.28),P(a0,b,2.88)],0xdbe7f0)}
 for(let i=0;i<=3;i++){const a=th-sp+.05+(2*sp-.1)*i/3;[[a0+.3,2.9],[a1-.3,3.25]].forEach(([r,h])=>{const p=Math.cos(a)*r,q=Math.sin(a)*r;K.C(p,h/2,q,.07,.07,h,0xdfe5ea,8);K.bulat(p,q,.12)});if(i<3){const m=a+(2*sp-.1)/6,r=(a0+a1)/2+.8;const p=Math.cos(m)*r,q=Math.sin(m)*r;K.B(p,.42,q,.6,.1,2,0x3b82f6,-m);K.B(p,.2,q,.4,.4,1.6,0x64748b,-m);K.padat(p,q,.3,1,-m)}}K.jadi()}
function pasarSeni(){const[x,z]=TT(1005,558),K=susun(x,z,-Math.PI/2),w=26,d=12,h=4.2;K.lantai(0,0,w,d,.05,0xe8c9b8);for(let i=0;i<=4;i++)[-1,1].forEach(b=>{const a=-w/2+.4+(w-.8)*i/4;K.B(a,h/2,b*(d/2-.4),.3,h,.3,0xf5f5f4);K.B(a,.45,b*(d/2-.4),.42,.9,.42,0xb91c1c);K.bulat(a,b*(d/2-.4),.28)});
 const n=13;for(let i=0;i<n;i++){const a=-w/2-.6+(w+1.2)*i/n,b=a+(w+1.2)/n,c=i%2?0xf3f1ee:0xcf5a5a;K.muka('seng',[[a,h,d/2+.7],[b,h,d/2+.7],[b,h+2.4,0],[a,h+2.4,0]],c,1.2);K.muka('seng',[[b,h,-d/2-.7],[a,h,-d/2-.7],[a,h+2.4,0],[b,h+2.4,0]],c,1.2)}
 [-9.4,-3.2,3.2,9.4].forEach((a,i)=>{const c=[0xef4444,0x2563eb,0x16a34a,0xf59e0b][i];K.B(a,.55,-2.6,4.4,1.1,1.1,0x9a6234);K.B(a,1.14,-2.6,4.6,.08,1.3,0xf1e4cc);K.B(a,1.5,-4.6,4.4,3,.2,0xf6efe2);for(let j=0;j<5;j++)K.B(a-1.8+j*.9,2.9,-2.2,.9,.1,1.7,j%2?0xffffff:c,0,.2);for(let j=0;j<6;j++)K.bola(a-1.7+j*.68,1.32,-2.6,.2,.18,.2,[0xf97316,0xfacc15,0x22c55e,0xef4444][(i+j)%4]);for(let j=0;j<4;j++)K.B(a-1.5+j,1.9,-4.45,.7,.6,.1,[0x60a5fa,0xfbbf24,0xf472b6,0x34d399][(i+j)%4]);K.padat(a,-2.6,2.3,.65)});K.padat(0,-4.6,w/2-.6,.15);
 [-6.4,0,6.4].forEach(a=>{K.C(a,.4,2.2,.1,.35,.8,0x57534e,8);K.C(a,.82,2.2,.85,.85,.08,0xf5f5f4,14);[[-1.2,0],[1.2,0]].forEach(([e,f])=>K.C(a+e,.25,2.2+f,.28,.24,.5,0xb91c1c,10));K.bulat(a,2.2,.85)});K.papan(papanNama('PASAR SENI PILAR MAS','Oleh-oleh & jajanan','#991b1b'),7,1.5,0,h-.3,d/2+.74);K.jadi()}
function bundaran(x,z){const K=susun(x,z);K.C(0,.06,0,7.6,7.6,.12,0xb9a98c,40);K.C(0,.35,0,3.6,3.8,.7,0xcbd5e1,28);K.C(0,.72,0,3.2,3.2,.08,0x37c3ee,28);K.C(0,1,0,.7,1,1.3,0xe2e8f0,14);K.C(0,1.75,0,1.7,.7,.35,0xe2e8f0,18);K.C(0,1.95,0,1.5,1.5,.06,0x7fdcf5,18);K.C(0,2.5,0,.2,.35,1.2,0xe2e8f0,10);K.bola(0,3.4,0,.55,.55,.55,0xfacc15);for(let i=0;i<8;i++){const a=i*Math.PI/4;K.B(Math.cos(a)*1.9,1.35,Math.sin(a)*1.9,.07,1.2,.07,0xbfefff,-a,0,.5);semak(K,Math.cos(a+.39)*4.4,Math.sin(a+.39)*4.4,.42,i)}K.bulat(0,0,4.6);K.jadi()}

/* taman tengah: petak hijau rapi dengan jalan setapak di antaranya */
const PETAK=[...[0,1,2,3].flatMap(i=>[0,1,2].filter(j=>j!==1||i===0||i===3).map(j=>[374+i*48.5,406+j*45,410.5+i*48.5,440+j*45,3])),[296,606,316,611,0],[366,606,436,611,0],[742,494,770,540,3],[925,498,948,536,2]];
/* jalan setapak berpotongan: tepinya terputus di persimpangan. R = [x0,z0,x1,z1] dalam meter */
function jalanan(R,col=0xcdb894,y=.05){const K=susun(0,0);R.forEach(([a,b,c,d],i)=>{K.lantai((a+c)/2,(b+d)/2,c-a,d-b,y+i*.0006,col);const tepi=(teg,p,s,e)=>{let L=[[s,e]];R.forEach(([p0,q0,p1,q1],j)=>{if(j===i)return;const[k0,k1,m0,m1]=teg?[p0,p1,q0,q1]:[q0,q1,p0,p1];if(p>k0-.3&&p<k1+.3)L=L.flatMap(([u,v])=>m1<=u||m0>=v?[[u,v]]:[[u,m0],[m1,v]].filter(([g,h])=>h-g>.1))});
  L.forEach(([u,v])=>teg?K.B(p,.06,(u+v)/2,.2,.12,v-u,0x9a958c):K.B((u+v)/2,.06,p,v-u,.12,.2,0x9a958c))};tepi(1,a,b,d);tepi(1,c,b,d);tepi(0,b,a,c);tepi(0,d,a,c)});return K.jadi(false)}
/* pohon peneduh dalam bak batu, ditanam berbaris; palem: di sisi kolam */
function pohonBak(L,palem=0){const x0=L[0][0],z0=L[0][1],K=susun(x0,z0);L.forEach(([X,Z],i)=>{const x=X-x0,z=Z-z0,s=.95+((i*7)%4)*.06;[[0,.95,2.1,.22],[0,-.95,2.1,.22],[.95,0,.22,2.1],[-.95,0,.22,2.1]].forEach(([a,b,w,d])=>K.B(x+a,.24,z+b,w,.48,d,0xcfc8ba));K.B(x,.2,z,1.8,.34,1.8,0x5a4632);for(let j=0;j<4;j++)semak(K,x+(j%2?-.55:.55),z+(j<2?-.55:.55),.34,i+j);
  if(palem){K.C(x,2.6*s,z,.15,.26,5.2*s,0x8a6a48,8);K.geo('polos',daunP,0x5aa845,x,5.2*s,z,s,s,s,0,i)}else{K.C(x,1.5*s,z,.16,.26,3*s,0x7a5a3c,8);[[0,3.7,0,1.7],[.85,3.2,.45,1.1],[-.8,3.3,-.35,1.15],[.1,4.6,-.2,1.1]].forEach(([e,y,f,r],j)=>K.bola(x+e*s,y*s,z+f*s,r*s,r*.85*s,r*s,[0x3d8a36,0x4c9a3f,0x357a33,0x58a849][j]))}
  K.padat(x,z,1.05,1.05)});return K.jadi()}
const daunP=daunKelapa();
function jalanKawasan(){
 // barat: jalan utama utara-selatan di depan deretan gudang, joglo, dan kelas; cabang ke aula, panggung, taman, dan gerbang
 jalanan([[-114,-66,-108,100],[-108,5.5,-51.8,11],[-79.5,11,-74.3,78],[-108,71.4,6,78],[-57.8,13.4,-52.7,71.4],[-37,13.4,-31.8,71.4],[-16.1,13.4,-11,71.4],[-74.3,28,4.6,32.7],[-74.3,47.4,4.6,52],
  [-88.6,53.4,-79.5,56.6],[-88.6,85.4,-79.5,88.6],[-29.6,78,-26.4,82.4],[-12.3,78,-9.1,82.4],[-79.5,78,-77.4,96]]);
 // taman utara: dari celah pagar parkiran ke kubah ikan, rumah pakan, dan saung mini zoo
 jalanan([[-41.5,-57,-36,-97],[-63.5,-101,-36,-97],[-36,-90.5,-8,-86.5],[-48.5,-81.5,-41.5,-77.5],[-36,-62.5,9,-59.5]].map(([a,b,c,d])=>[a,Math.min(b,d),c,Math.max(b,d)]));
 // kolam: jalan keliling yang menyambungkan gerbang tengah, kolam, Kota Petualang, dan saung
 jalanan([[19.8,-62.5,83,-58.2],[78.5,-58.2,83,-22.5],[78.5,3,83,91.6],[22,88.2,78.5,91.6],[20.4,-26.5,30,-22.5],[83,-4.6,188,-.6],[137.5,-9.5,144.5,-4.6],[183.5,-.6,188,76],[83,39.6,183.5,44.2],[104,84,158,87.2],[183.5,76,188,78.6]]);
 // petak hijau di sela bangunan sebelah barat supaya deretannya rapat dan rapi
 [[-130.5,39.5,-116.5,41.9],[-130.5,62.2,-116.5,64.3],[-130.5,77.3,-116.5,79.3],[-130.5,-17,-116.5,11.5],[-130.5,-44.5,-116.5,-38.5],[23.2,-52.8,29.6,-28.4],[23.2,-20.4,29.6,14]].forEach(([a,b,c,d],i)=>{const p=P2(a,b),q=P2(c,d);petak(p[0]-QX,p[1]-QY,q[0]-QX,q[1]-QY,{pohon:i===3?4:i>4?1:0})});
 pohonBak([-108,-97,-86,-75,-64].map(z=>[-78.5,z]));pohonBak([[-46,-109],[-36,-109],[-1,-109],[5,-98],[5,-86],[5,-74]]);
 pohonBak([[49,-86],[49,-76],[49,-66],[85.6,-86],[85.6,-76],[85.6,-66]],1);pohonBak([[34.5,97.5],[56,97.5],[82,97.5]],1);
 pohonBak([[121,-9.6],[128.5,-9.6],[154,-10],[162,-10],[170,-10],[178,-10]]);pohonBak([[127,47],[137,47],[155,47],[165,47],[175,47]]);pohonBak([[176.5,53],[176.5,62],[176.5,71]],1);pohonBak([[106.5,91],[106.5,98],[112.5,98]]);pohonBak([[153,92],[153,99]]);pohonBak([[158,109.5],[168,109.5],[178,109.5],[188,109.5],[198,109.5]]);
 [[166.8,47.5,173.2,49.6]].forEach(q=>petakM(...q));
 {const K=susun(80,0),l=(x,z)=>lampu(K,x-80,z);[-50,-35,8,24,40,56,72,86].forEach(z=>l(84,z));[-4.6,14,30,50,66].forEach(z=>l(189,z));[96,120,150,170].forEach(x=>l(x,.2));[104,146,168].forEach(x=>l(x,45));[26,60].forEach(x=>l(x,92.4));[44,64].forEach(x=>l(x,-57.4));K.jadi()}
 {const K=susun(-60,-80),l=(x,z)=>lampu(K,x+60,z+80);[-66,-82,-95].forEach(z=>l(-35,z));l(-10,-85.6);l(-22,-85.6);l(-52,-96.2);[-32.6,-22.6,-5.4].forEach(x=>bangkuT(K,x+60,-4.6,0));K.jadi()}
}
function tataTaman(){jalanKawasan();_tahan.forEach(i=>{circ[i][2]=-9});boxes.splice(_nk);
 PETAK.forEach(([a,b,c,d,n])=>petak(a,b,c,d,{pohon:n}));
 // halaman selatan
 [[-55,117,-47,123],[-55,161,-28,167],[-4,148,8,152],[20,161,28,167]].forEach(([a,b,c,d],i)=>{const p=P2(a,b),q=P2(c,d);petak(p[0]-QX,p[1]-QY,q[0]-QX,q[1]-QY,{pohon:i===1?5:i===0?2:3})})}
