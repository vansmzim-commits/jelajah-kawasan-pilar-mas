/* =====================================================================
   MODEL KENDARAAN v2.5 — semua mobil dan helikopter yang bisa dinaiki.
   Badan mobil dibentuk dari denah membulat (keliling s dalam meter dari
   tengah moncong) dan tinggi y, lalu kaca, lampu, garis pintu, dan stiker
   ditempel mengikuti lekuk badan lewat `tempel`. Depan = +z.
   Tiap kendaraan digabung jadi beberapa mesh saja supaya ringan di HP.
   ===================================================================== */

/* ---------- pantulan langit untuk cat, kaca, dan krom ---------- */
const LANGIT=(()=>{const sisi=k=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,64);
  if(k==='a'){g.fillStyle='#e9f5ff';g.fillRect(0,0,64,64);g.fillStyle='#fff';g.fillRect(14,8,14,48);g.fillRect(38,8,14,48)}else if(k==='b'){g.fillStyle='#4b4d50';g.fillRect(0,0,64,64)}
  else{[[0,'#8cc4f2'],[.3,'#c8e4fa'],[.47,'#ffffff'],[.5,'#8d9a8c'],[.56,'#5d625c'],[1,'#46484a']].forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,64,64)}return c};
 const t=new THREE.CubeTexture([sisi(),sisi(),sisi('a'),sisi('b'),sisi(),sisi()]);t.needsUpdate=true;return t})();
const pantul=(o,r)=>{const m=new THREE.MeshPhongMaterial(Object.assign({vertexColors:true,envMap:LANGIT,combine:THREE.MixOperation,reflectivity:r},o));m.userData.r=r;return m};

/* ---------- satu gambar untuk semua stiker & plat nomor ---------- */
const STK={},STKC=(()=>{const c=document.createElement('canvas');const k=HEMAT?.5:1;c.width=c.height=1024*k;const g=c.getContext('2d');g.scale(k,k);let y=0;
 const baris=(id,w,h,f)=>{STK[id]=[0,1-(y+h)/1024,w/1024,1-y/1024];g.save();g.translate(0,y);g.beginPath();g.rect(0,0,w,h);g.clip();f(w,h);g.restore();y+=h+6};
 const tx=(s,x,y2,f,w,al='center',mx)=>{g.font=f;g.fillStyle=w;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y2,mx)};
 const plat=(s)=>(w,h)=>{g.fillStyle='#f8fafc';rrect(g,2,2,w-4,h-4,8);g.fill();g.lineWidth=4;g.strokeStyle='#111827';rrect(g,6,6,w-12,h-12,6);g.stroke();tx(s,w/2,h*.55,'900 38px Arial,sans-serif','#111827','center',w-28)};
 // plat berjejer dua kolom
 const P=[['p-mpv','F 1234 PM'],['p-minibus','F 7007 PM'],['p-sport','F 1 PM'],['p-pickup','F 8 HYD'],['p-tiv','F 2 TIV']];P.forEach(([id,s])=>baris(id,240,60,plat(s)));
 const kanan=(id,yy,w,h,f)=>{STK[id]=[260/1024,1-(yy+h)/1024,(260+w)/1024,1-yy/1024];g.save();g.translate(260,yy);g.beginPath();g.rect(0,0,w,h);g.clip();f(w,h);g.restore()};
 kanan('pilar',0,760,150,(w,h)=>{tx('PILAR MAS',w/2,58,'900 104px Arial,sans-serif','#10335f','center',w-20);tx('GROUP · SUKABUMI',w/2,124,'800 34px Arial,sans-serif','#c8931a','center',w-20)});
 kanan('hydro',160,760,165,(w,h)=>{g.fillStyle='#38bdf8';g.beginPath();g.moveTo(80,12);g.bezierCurveTo(130,75,142,95,142,112);g.arc(80,110,46,0,Math.PI);g.bezierCurveTo(18,95,30,75,80,12);g.fill();g.fillStyle='#e0f7ff';g.beginPath();g.ellipse(64,108,10,20,.3,0,7);g.fill();tx('Hydro',165,66,'italic 900 112px Arial,sans-serif','#fff','left');tx('AIR MURNI PILAR MAS',168,138,'800 36px Arial,sans-serif','#7dd3fc','left')});
 y=335;
 baris('jemput',1000,120,(w,h)=>{tx('ANTAR JEMPUT WISATA',w/2,h/2,'900 82px Arial,sans-serif','#fff','center',w-20)});
 baris('tiv',1000,190,(w,h)=>{tx('TIV',20,84,'italic 900 150px Arial,sans-serif','#e5e7eb','left');tx('2',330,84,'italic 900 150px Arial,sans-serif','#f43f4e','left');g.strokeStyle='#e5e7eb';g.lineWidth=7;for(let i=0;i<6;i++){g.beginPath();g.ellipse(860-i*5,30+i*22,100-i*15,14-i,-.1,0,7);g.stroke()}tx('TORNADO INTERCEPT VEHICLE',20,168,'800 36px Arial,sans-serif','#cbd5e1','left')});
 baris('pm01',1000,170,(w,h)=>{tx('PILAR MAS',w/2,62,'900 116px Arial,sans-serif','#fff','center',w-20);tx('PM-01',w/2,140,'900 56px Arial,sans-serif','#ffd23f')});
 baris('grid',512,120,(w,h)=>{g.fillStyle='#0b0d11';g.fillRect(0,0,w,h);g.fillStyle='#8a94a3';for(let i=0;i<5;i++)g.fillRect(0,10+i*22,w,6)});
 return c})();
const STKT=new THREE.CanvasTexture(STKC);STKT.anisotropy=4;
const KM={cat:pantul({specular:0x999999,shininess:90},.2),kaca:pantul({specular:0xffffff,shininess:140},.42),krom:pantul({specular:0xffffff,shininess:120},.5),
 rinci:pantul({specular:0x333333,shininess:30},.04),baja:pantul({specular:0x777777,shininess:45,flatShading:true},.1),lampu:new THREE.MeshBasicMaterial({vertexColors:true}),
 stiker:new THREE.MeshLambertMaterial({map:STKT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};

/* ---------- alat bentuk ---------- */
const lunak=(T,x)=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0])return T[i-1][1]+(T[i][1]-T[i-1][1])*halus(T[i-1][0],T[i][0],x);return T[T.length-1][1]};
// kisi permukaan f(a,b) -> [x,y,z]; normal dihitung dari permukaannya sendiri dan selalu menghadap keluar (menjauhi `pusat`)
function kisi(f,A,B,pusat,{uv=null,geser=0}={}){const n=A.length,m=B.length,pos=[],nor=[],u_=[],id=[],e=.004,v=new THREE.Vector3(),w=new THREE.Vector3(),c=new THREE.Vector3(...pusat),q=new THREE.Vector3();
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const P=f(A[i],B[j]);v.set(...f(A[i]+e,B[j])).sub(q.set(...f(A[i]-e,B[j])));w.set(...f(A[i],B[j]+e)).sub(q.set(...f(A[i],B[j]-e)));v.cross(w).normalize();if(!isFinite(v.x)||v.lengthSq()<.5)v.set(...P).sub(c).normalize();
   if(v.x*(P[0]-c.x)+v.y*(P[1]-c.y)+v.z*(P[2]-c.z)<0)v.negate();pos.push(P[0]+v.x*geser,P[1]+v.y*geser,P[2]+v.z*geser);nor.push(v.x,v.y,v.z);u_.push(uv?uv[0]+(uv[2]-uv[0])*(A[i]-A[0])/(A[n-1]-A[0]):0,uv?uv[1]+(uv[3]-uv[1])*(B[j]-B[0])/(B[m-1]-B[0]):0)}
 for(let j=0;j<m-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i,b=a+1,d=a+n,g=d+1;for(const T of[[a,b,g],[a,g,d]]){const p=k=>[pos[k*3],pos[k*3+1],pos[k*3+2]],[P,Q,S_]=T.map(p),x1=Q[0]-P[0],y1=Q[1]-P[1],z1=Q[2]-P[2],x2=S_[0]-P[0],y2=S_[1]-P[1],z2=S_[2]-P[2],nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2;
   if(nx*nx+ny*ny+nz*nz<1e-14)continue;const N=T.reduce((h,k)=>[h[0]+nor[k*3],h[1]+nor[k*3+1],h[2]+nor[k*3+2]],[0,0,0]);nx*N[0]+ny*N[1]+nz*N[2]<0?id.push(T[0],T[2],T[1]):id.push(...T)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u_,2));g.setIndex(id);return g}
const deret=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
// tempelan bersudut bulat di atas permukaan f, mengisi a0..a1 x b0..b1; o.r = besar lengkung sudut (0..1), o.mr = miring
function tempel(f,a0,a1,b0,b1,pusat,o={}){const r=o.r??.25,na=o.na||8,nb=o.nb||6,ac=(a0+a1)/2,aw=(a1-a0)/2,bc=(b0+b1)/2,bw=(b1-b0)/2,rb=Math.min(.95,r*(o.rasio||1));
 const B=[-1];for(let i=1;i<4;i++)B.push(-1+rb*(1-Math.cos(i/3*Math.PI/2)));for(let i=1;i<nb;i++)B.push(-1+rb+(2-2*rb)*i/nb);for(let i=3;i>=0;i--)B.push(1-rb*(1-Math.cos(i/3*Math.PI/2)));
 const g=(x,y)=>{const k=Math.max(0,(Math.min(1,Math.abs(y))-(1-rb))/rb),l=1-r*(1-Math.sqrt(Math.max(0,1-k*k)));return f(ac+(x*l+(o.mr||0)*y)*aw,bc+y*bw)};
 return kisi(g,deret(-1,1,na),B,pusat,{geser:o.off??.012,uv:o.uv})}

/* ---------- wadah: kumpulkan bentuk per bahan ---------- */
class Bengkel{
 constructor(){this.k={};this.s=[]}
 r(b){return this.k[b]||(this.k[b]=new Rakit())}
 ta(b,...a){this.r(b).ta(...a);return this}
 stiker(id,g,m){this.s.push(g)}
 pasang(par){for(const b in this.k){const m=new THREE.Mesh(this.k[b].jadi(),KM[b]);m.castShadow=b==='cat'||b==='baja';m.receiveShadow=b==='cat'||b==='baja';par.add(m)}
  if(this.s.length){const p=[],n=[],u=[];this.s.forEach(g=>{const q=g.index?g.toNonIndexed():g;p.push(...q.attributes.position.array);n.push(...q.attributes.normal.array);u.push(...q.attributes.uv.array)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));par.add(new THREE.Mesh(g,KM.stiker))}}
}
// stiker datar (plat nomor, tulisan) menghadap arah r (putaran sumbu y)
function stikerDatar(K,id,w,h,x,y,z,r=0,rx=0){const g=new THREE.PlaneGeometry(w,h),u=STK[id],a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,u[0]+(u[2]-u[0])*a.getX(i),u[1]+(u[3]-u[1])*a.getY(i));g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,r,0,'YXZ')),new THREE.Vector3(1,1,1)));K.s.push(g)}

/* ---------- roda ---------- */
function rodaG(r,w,velg,jari,ban=0x17181b){const R=new Rakit(),h=w/2,ax=[0,0,Math.PI/2],c=r*.68;
 // ban: samping membulat + alur telapak
 R.ta(bubut([[c,-h*.8],[r*.82,-h],[r*.95,-h*.92],[r,-h*.7],[r,-h*.12],[r*.975,-h*.08],[r*.975,h*.08],[r,h*.12],[r,h*.7],[r*.95,h*.92],[r*.82,h],[c,h*.8]],26),(x,y,z)=>{const q=Math.hypot(x,z)/r;return hexC(q>.972&&Math.abs(y)<h*.1?0x08090a:q>.97?0x202226:ban)},[0,0,0],ax);
 // pelek: bibir, mangkuk gelap, jari-jari di kedua sisi
 [1,-1].forEach(s=>{R.ta(new THREE.TorusGeometry(c*.98,r*.035,6,26),velg,[s*h*.8,0,0],[0,Math.PI/2,0]);R.ta(cylG(c*.97,c*.97,.02,22),0x24272c,[s*h*.45,0,0],ax);R.ta(cylG(c*.6,c*.6,.02,18),0x8b929b,[s*h*.5,0,0],ax);
  for(let i=0;i<jari;i++){const a=i/jari*Math.PI*2;R.di([0,0,0],[a,0,0],1,q=>{q.ta(BOXG,velg,[s*h*.72,c*.53,0],[0,0,s*.1],[w*.16,c*.92,r*(jari>6?.1:.17)])})}
  R.ta(cylG(r*.15,r*.18,w*.24,12),velg,[s*h*.72,0,0],[0,0,-s*Math.PI/2]);for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3;R.ta(cylG(r*.022,r*.022,.03,6),0x30343a,[s*(h*.72+w*.09),Math.cos(a)*r*.22,Math.sin(a)*r*.22],ax)}});
 return R.jadi()}
// D = daftar [x,z,belok]; roda berputar lewat nama 'rd', yang bisa belok dibungkus grup 'rdd'
function pasangRoda(C,geo,r,D){C.rr=r;C.roda=[];C.dpn=[];D.forEach(([x,z,b])=>{const m=new THREE.Mesh(geo,KM.rinci);m.castShadow=true;if(b){const g=new THREE.Group();g.name='rdd';g.position.set(x,r,z);g.add(m);C.g.add(g);C.dpn.push(g)}else{m.name='rd';m.position.set(x,r,z);C.g.add(m)}C.roda.push(m)})}

/* ---------- badan mobil ---------- */
// p: L,W setengah panjang/lebar · y0 bawah · atas(z) tinggi bahu badan · rf,rr sudut depan/belakang · bow lengkung moncong
//    zr letak roda · R jari-jari ruang roda · rb jari-jari ban · kabin{b:[zBelakang,zDepan],a:[..],wb,wa,y0,y1} · cat(z,y) warna
function badanMobil(K,p){const{L,W,y0,rf,rr,bow=.12}=p,busurF=rf*Math.PI/2,busurR=rr*Math.PI/2,s1=W-rf,s2=s1+busurF,s3=s2+(2*L-rf-rr),s4=s3+busurR,s5=s4+(W-rr);
 // denah: titik + arah keluar di keliling s
 const denah=s=>{const a=Math.abs(s),t=s<0?-1:1;let x,z,nx,nz;if(a<=s1){x=a;z=L;nx=0;nz=1}else if(a<=s2){const q=(a-s1)/rf;x=W-rf+Math.sin(q)*rf;z=L-rf+Math.cos(q)*rf;nx=Math.sin(q);nz=Math.cos(q)}else if(a<=s3){x=W;z=L-rf-(a-s2);nx=1;nz=0}
  else if(a<=s4){const q=(a-s3)/rr;x=W-rr+Math.cos(q)*rr;z=-L+rr-Math.sin(q)*rr;nx=Math.cos(q);nz=-Math.sin(q)}else{x=W-rr-(a-s4);z=-L;nx=0;nz=-1}
  z-=Math.sign(z)*bow*(x/W)**2*halus(0,L,Math.abs(z));return[x*t,z,nx*t,nz]};
 const kelZ=z=>s2+(L-rf-z);// keliling untuk titik z di sisi samping
 const masuk=(y,yt)=>{const u=(y-y0)/(p.pinggang-y0),bw=u<1?.075*(1-u)**2:.05*((y-p.pinggang)/Math.max(.1,yt-p.pinggang))**2,d=yt-y,R_=p.rb||.1;return bw+(d<R_?R_-Math.sqrt(Math.max(0,R_*R_-(R_-d)**2)):0)};
 const F=(s,y)=>{const[x,z,nx,nz]=denah(s),yt=p.atas(z),i=masuk(Math.min(y,yt),yt);return[x-nx*i,y,z-nz*i]};
 const lengkung=z=>{let b=y0;for(const zz of p.zr){const d=Math.abs(z-zz);if(d<p.R)b=Math.max(b,p.yr+Math.sqrt(p.R*p.R-d*d))}return b};
 // contoh keliling: rapat di sudut, tepat di tepi ruang roda
 let A=[...deret(0,s1,4),...deret(s1,s2,7),...deret(s2,s3,46),...deret(s3,s4,6),...deret(s4,s5,4)];p.zr.forEach(z=>{for(let i=0;i<=16;i++)A.push(kelZ(z+Math.cos(i/16*Math.PI)*p.R*(i===0||i===16?1.001:1)))});A=A.sort((a,b)=>a-b).filter((v,i,q)=>!i||v-q[i-1]>.004);
 const T=[0,.12,.28,.46,.62,.76,.86,.92,.96,.985,1],samping=s=>s>s2&&s<s3;
 const f=(s,t)=>{const[,z]=denah(s),yb=samping(Math.abs(s))?lengkung(z):y0,yt=p.atas(z);return F(s,yb+(yt-yb)*t)},pus=[0,.8,0];
 // satu kali jalan per sisi supaya normal di tepi ruang roda ikut lekuk badan, bukan lekuk potongannya
 const n=A.length,m=T.length,pos=[],nor=[],id=[],e=.01;A.forEach(s=>T.forEach(t=>{const P=f(s,t),a=F(s+e,P[1]),b=F(s-e,P[1]),c=F(s,P[1]-e*.5),d=F(s,Math.min(P[1]+e*.5,p.atas(denah(s)[1])-1e-4));const U=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),V=new THREE.Vector3(d[0]-c[0],d[1]-c[1],d[2]-c[2]),N=V.cross(U).normalize();if(!isFinite(N.x)||N.lengthSq()<.5)N.set(denah(s)[2],1,denah(s)[3]).normalize();const[,,nx,nz]=denah(s);if(N.x*nx+N.z*nz<-1e-3)N.negate();if(t===1)N.set(nx*.5,.86,nz*.5).normalize();pos.push(...P);nor.push(N.x,N.y,N.z)}));
 for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;id.push(a,d,b,a,c,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setIndex(id);const w=(x,y,z)=>hexC(p.cat(z,y,x));
 K.ta('cat',g,w,[0,0,0],[0,0,0],1,{m:1});
 // tutup atas: kap mesin, bagasi, lantai kabin
 const tutup=(z0,z1)=>{const Z=A.map(s=>[s,denah(s)[1]]).filter(q=>q[1]<=z1+1e-6&&q[1]>=z0-1e-6);const mk=8,P=[],N=[],I=[];Z.forEach(([s,z])=>{const q=F(s,p.atas(z)),xe=q[0],dz=(p.atas(q[2]+.05)-p.atas(q[2]-.05))/.1;for(let k=0;k<=mk;k++){const u=-1+2*k/mk,cr=(p.mahkota||.05)*Math.min(1,xe/W*1.2);P.push(xe*u,q[1]+cr*(1-u*u),q[2]);const v=new THREE.Vector3(2*cr*u/Math.max(.2,xe),1,-dz).normalize();N.push(v.x,v.y,v.z)}});
  for(let i=0;i<Z.length-1;i++)for(let k=0;k<mk;k++){const a=i*(mk+1)+k,b=a+1,c=a+mk+1,d=c+1;I.push(a,b,d,a,d,c)}const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(P,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));h.setIndex(I);
  // urutan titik: z turun, x naik -> sisi atas
  const v=I.slice(0,3).map(q=>[P[q*3],P[q*3+2]]);K.ta('cat',h,w)};
 if(p.bak){tutup(p.bak[1],L+1);tutup(-L-1,p.bak[0])}else tutup(-L-1,L+1);
 // kolong & ruang roda gelap
 K.ta('rinci',BOXG,0x101114,[0,(y0+p.kolong)/2,0],[0,0,0],[2*W-.62,p.kolong-y0+.04,2*L-.5]);
 p.zr.forEach(z=>K.ta('rinci',gget('ruangroda',()=>new THREE.CylinderGeometry(1,1,1,20,1,true,0,Math.PI)),0x0c0d0f,[0,p.yr,z],[0,0,Math.PI/2],[p.R*(p.lr||1),2*W-(p.lr?.36:.1),p.R*(p.lr||1)]));
 // bibir ruang roda
 p.zr.forEach(z=>{const P=[];for(let i=0;i<=14;i++){const a=i/14*Math.PI,q=F(kelZ(z+Math.cos(a)*p.R),p.yr+Math.sin(a)*p.R);P.push([q[0]-.005,q[1],q[2],.028])}K.ta('rinci',tabung(P,18,5),p.lis??0x15171a,[0,0,0],[0,0,0],1,{m:1})});
 return{F,kelZ,s1,s2,s3,s4,s5,pus:[0,.8,0],denah,A}}

// kabin: cangkang dari cincin bawah ke cincin atap; q = 0..1 depan, 1..2 sudut, 2..3 samping, 3..4 sudut, 4..5 belakang
function kabinMobil(K,p,w){const c=p.kabin,r0=c.r0||.2,r1=c.r1||.26,cincin=(q,z0,z1,W,r)=>{const t=q<0?-1:1,a=Math.abs(q),bw=c.bow??.1;let x,z;if(a<1){x=a*(W-r);z=z1}else if(a<2){const u=(a-1)*Math.PI/2;x=W-r+Math.sin(u)*r;z=z1-r+Math.cos(u)*r}else if(a<3){x=W;z=z1-r-(a-2)*(z1-z0-2*r)}else if(a<4){const u=(a-3)*Math.PI/2;x=W-r+Math.cos(u)*r;z=z0+r-Math.sin(u)*r}else{x=(5-a)*(W-r);z=z0}
  const m=(z0+z1)/2;if(z>m)z-=bw*(x/W)**2*((z-m)/(z1-m));return[x*t,z]};
 const F=(q,v)=>{const y=c.y0+(c.y1-c.y0)*v,a=cincin(q,c.b[0],c.b[1],c.wb,r0),b=cincin(q,c.a[0],c.a[1],c.wa,r1),l=1+.035*Math.sin(Math.PI*Math.min(1,Math.max(0,v))),k=Math.max(0,v-.86)/.14,i=1-.045*k*k;return[(a[0]+(b[0]-a[0])*v)*l*i,y+(-.02*k*k),(a[1]+(b[1]-a[1])*v-(c.a[0]+c.a[1])/2)*(1-.03*k*k)+(c.a[0]+c.a[1])/2]};
 const pus=[0,c.y0-.1,(c.a[0]+c.a[1])/2],A=[...deret(0,1,4),...deret(1,2,5).slice(1),...deret(2,3,10).slice(1),...deret(3,4,5).slice(1),...deret(4,4.999,4).slice(1)],B=[0,.15,.35,.55,.72,.86,.92,.96,1];
 K.ta('cat',kisi(F,A,B,pus),w,[0,0,0],[0,0,0],1,{m:1});
 // atap melengkung
 const P=[],N=[],I=[],mk=8;A.forEach(q=>{const e=F(q,1);for(let k=0;k<=mk;k++){const u=-1+2*k/mk,zz=(e[2]-(c.a[0]+c.a[1])/2)/((c.a[1]-c.a[0])/2),h=(c.mh||.07)*(1-u*u)*Math.max(0,1-Math.abs(zz)**3*.9);P.push(e[0]*u,e[1]+h,e[2]);const v=new THREE.Vector3(u*.14*(e[0]+.2),1,Math.sign(zz)*Math.abs(zz)**2*.12*(1-u*u)).normalize();N.push(v.x,v.y,v.z)}});for(let i=0;i<A.length-1;i++)for(let k=0;k<mk;k++){const a=i*(mk+1)+k,b=a+1,d=a+mk+1,e=d+1;I.push(a,b,e,a,e,d)}
 const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(P,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));h.setIndex(I);K.ta('cat',h,w);return{F,pus}}
const KACA=0x141c26;
// kaca di kabin; lis hitam tipis di bawahnya supaya tepinya rapi
function kaca(K,Q,a0,a1,b0,b1,o={}){const m=o.satu?{}:{m:1},da=o.lisA??.03,db=.035;K.ta('rinci',tempel(Q.F,a0-da,a1+da,b0-db,b1+db,Q.pus,Object.assign({off:.006},o)),0x0c0d10,[0,0,0],[0,0,0],1,m);K.ta('kaca',tempel(Q.F,a0,a1,b0,b1,Q.pus,Object.assign({off:.014},o)),(x,y,z)=>campur(hexC(KACA),hexC(0x33485c),halus(o.y0??1,o.y1??2.2,y)),[0,0,0],[0,0,0],1,m)}

const NOL=[0,0,0];
// perlengkapan umum: garis pintu, gagang, spion, lampu, plat
function garisPintu(K,D,z,y0,y1){K.ta('rinci',tempel(D.F,D.kelZ(z)-.008,D.kelZ(z)+.008,y0,y1,D.pus,{r:.01,na:1,off:.004}),0x23262b,NOL,NOL,1,{m:1})}
function garisDatar(K,D,za,zb,y,t=.014,w=0x23262b,b='rinci'){K.ta(b,tempel(D.F,D.kelZ(za),D.kelZ(zb),y-t/2,y+t/2,D.pus,{r:.01,na:18,nb:1,off:.005}),w,NOL,NOL,1,{m:1})}
function gagang(K,D,z,y,w=0xd6dbe1){const q=D.F(D.kelZ(z),y);K.ta('krom',kotakB(.05,.045,.2,.02),w,[q[0]+.02,y,z],NOL,1,{m:1})}
function spion(K,x,y,z,w){K.ta('cat',kotakB(.24,.17,.12,.05),w,[x+.13,y+.06,z],[0,-.12,0],1,{m:1});K.ta('rinci',BOXG,0x15171a,[x+.01,y,z],[0,0,.4],[.12,.04,.05],{m:1});K.ta('krom',BOXG,0xdfe8f0,[x+.13,y+.06,z-.062],[0,-.12,0],[.19,.12,.01],{m:1})}

/* ---------- MOBIL KELUARGA ---------- */
function bMpv(K){const N=0x10335f,G=0xd9a521,P=0xf7f9fb,p={L:2.42,W:.99,y0:.3,yr:.39,R:.47,zr:[1.5,-1.45],rf:.42,rr:.3,bow:.2,pinggang:.78,rb:.1,kolong:.66,mahkota:.07,
  atas:z=>lunak([[-2.42,1.02],[-1.9,1.1],[.9,1.08],[1.35,1.05],[2.1,.93],[2.42,.8]],z),cat:(z,y)=>y<.37?0x2a2d32:P,kabin:{b:[-2.3,1.42],a:[-2.0,.32],wb:.93,wa:.77,y0:1.0,y1:1.86,mh:.07}};
 const D=badanMobil(K,p),Q=kabinMobil(K,p,P),F=D.F,o={y0:1.1,y1:1.9};
 kaca(K,Q,-1.32,1.32,.12,.88,{r:.12,na:14,satu:1,...o});kaca(K,Q,2.0,2.3,.14,.84,{r:.18,...o});kaca(K,Q,2.355,2.63,.14,.84,{r:.12,...o});kaca(K,Q,2.685,2.99,.14,.84,{r:.2,...o});
 {const R=(a,b)=>Q.F(5-Math.abs(a)>=0?(a<0?-(5+a):5-a):5,b),mk=(o_,w,b,i)=>K.ta(b,tempel((a,v)=>{const q=Q.F(5-Math.abs(a),v);return[a<0?-q[0]:q[0],q[1],q[2]]},-.9-i,.9+i,.2-i,.86+i,Q.pus,{r:.14,na:12,off:o_}),w);mk(.006,0x0c0d10,'rinci',.04);mk(.014,KACA,'kaca',0)}
 // garis khas Pilar Mas di samping
 K.ta('cat',tempel(F,D.kelZ(1.0),D.kelZ(-.94),.5,.62,D.pus,{r:.05,na:24,nb:2,off:.006,mr:0}),N,NOL,NOL,1,{m:1});K.ta('cat',tempel(F,D.kelZ(1.0),D.kelZ(-.94),.635,.66,D.pus,{r:.05,na:24,nb:1,off:.006}),G,NOL,NOL,1,{m:1});
 garisPintu(K,D,.92,.42,1.05);garisPintu(K,D,-.02,.42,1.07);garisPintu(K,D,-.95,.88,1.07);garisDatar(K,D,.92,-.95,.42);gagang(K,D,.12,.93);gagang(K,D,-.82,.93);spion(K,.9,1.12,.98,P);
 // muka
 const s=D.s1;K.ta('rinci',tempel(F,-.5,.5,.6,.76,D.pus,{r:.2,na:12}),0x0d0f12);[.63,.68,.73].forEach(y=>K.ta('krom',tempel(F,-.46,.46,y-.009,y+.009,D.pus,{r:.1,na:12,nb:1,off:.02}),0xe3e8ee));K.ta('krom',cylG(.075,.075,.03,18),G,[0,.68,2.44],[Math.PI/2,0,0]);
 K.ta('rinci',tempel(F,-.72,.72,.34,.5,D.pus,{r:.2,na:12}),0x15171b);lampuMobil(K,F,D.pus,s+.02,D.s2+.0,.62,.79,{r:.45,mr:.12});K.ta('lampu',tempel(F,s+.05,s+.2,.38,.45,D.pus,{r:.6,off:.02}),0xfff1c4,NOL,NOL,1,{m:1});
 stikerDatar(K,'p-mpv',.46,.115,0,.45,2.46);
 // belakang
 const b=D.s5;K.ta('lampu',tempel(F,D.s3-.02,D.s4+.02,.72,1.0,D.pus,{r:.35}),0xe11d2e,NOL,NOL,1,{m:1});K.ta('lampu',tempel(F,D.s3+.05,D.s4-.03,.79,.85,D.pus,{r:.5,off:.02}),0xffb347,NOL,NOL,1,{m:1});K.ta('rinci',tempel(F,D.s3-.1,D.s5,.33,.52,D.pus,{r:.12,na:12,off:.02}),0x1b1d21,NOL,NOL,1,{m:1});K.ta('krom',BOXG,0xdfe4ea,[0,.88,-2.42],NOL,[.7,.045,.03]);stikerDatar(K,'p-mpv',.46,.115,0,.72,-2.44,Math.PI);
 // rel atap & antena sirip
 K.ta('krom',tabung([[.67,1.84,.1,.02],[.67,1.93,-.08,.022],[.67,1.93,-1.55,.022],[.67,1.84,-1.75,.02]],14,6),0xcfd5dc,NOL,NOL,1,{m:1});K.ta('rinci',new THREE.ConeGeometry(.05,.13,8),0x15171a,[0,1.96,-1.7],[-.5,0,0],[.5,1,1.4]);K.ta('cat',kotakB(1.35,.05,.24,.02),P,[0,1.86,-2.06],[.12,0,0]);
 return[rodaG(.38,.25,0xc9d0d8,10),.38,[[.86,1.5,1],[-.86,1.5,1],[.86,-1.45],[-.86,-1.45]]]}
function lampuMobil(K,F,pus,a0,a1,y0,y1,o={}){K.ta('rinci',tempel(F,a0-.025,a1+.025,y0-.02,y1+.02,pus,Object.assign({off:.006},o)),0x14171b,NOL,NOL,1,{m:1});K.ta('lampu',tempel(F,a0,a1,y0,y1,pus,Object.assign({off:.016},o)),(x,y,z)=>campur([.72,.8,.88],[1,.98,.9],halus(y0,y1,y)),NOL,NOL,1,{m:1});const am=(a0+a1)/2,yc=(y0+y1)/2;[-.22,.2].forEach(k=>{const q=F(am+(a1-a0)*k,yc);K.ta('krom',sphG((y1-y0)*.3,10,8),0xffffff,q,NOL,[1,1,1],{m:1})})}

/* ---------- MINIBUS ---------- */
function bMinibus(K){const N=0x1552a8,P=0xf8fafc,G=0xf5b800,p={L:2.95,W:1.08,y0:.32,yr:.42,R:.5,zr:[1.95,-1.75],rf:.34,rr:.2,bow:.14,pinggang:.9,rb:.08,kolong:.8,mahkota:.06,
  atas:z=>lunak([[-2.95,1.28],[1.9,1.28],[2.3,1.24],[2.95,1.08]],z),cat:(z,y)=>y<.4?0x2a2d32:N,kabin:{b:[-2.93,2.72],a:[-2.8,1.86],wb:1.045,wa:.9,y0:1.2,y1:2.5,mh:.08,r0:.2,r1:.24,bow:.12}};
 const D=badanMobil(K,p),Q=kabinMobil(K,p,P),F=D.F,o={y0:1.3,y1:2.4};
 K.ta('cat',tempel(F,D.kelZ(1.42),D.kelZ(-1.22),.44,.5,D.pus,{r:.05,na:24,nb:1,off:.006}),G,NOL,NOL,1,{m:1});
 kaca(K,Q,-1.3,1.3,.08,.74,{r:.1,na:14,satu:1,...o});kaca(K,Q,2.0,2.2,.12,.72,{r:.15,...o});[[2.235,2.42],[2.455,2.64],[2.675,2.985]].forEach(([a,b])=>kaca(K,Q,a,b,.2,.72,{r:.12,lisA:.016,...o}));
 {const f=(a,v)=>{const q=Q.F(5-Math.abs(a),v);return[a<0?-q[0]:q[0],q[1],q[2]]};K.ta('rinci',tempel(f,-.88,.88,.17,.75,Q.pus,{r:.12,na:10,off:.006}),0x0c0d10);K.ta('kaca',tempel(f,-.84,.84,.2,.72,Q.pus,{r:.12,na:10,off:.014}),KACA)}
 garisPintu(K,D,1.42,.44,1.26);garisPintu(K,D,.55,.44,1.26);garisPintu(K,D,-.62,.44,1.26);garisDatar(K,D,.55,-2.5,1.14,.03,0x9aa4b0,'krom');gagang(K,D,.72,1.08);gagang(K,D,.38,1.08);spion(K,1.02,1.45,2.05,0x1a1d22);
 const s=D.s1;K.ta('rinci',tempel(F,-.6,.6,.7,.9,D.pus,{r:.2,na:12}),0x0d0f12);[.74,.8,.86].forEach(y=>K.ta('krom',tempel(F,-.56,.56,y-.01,y+.01,D.pus,{r:.1,na:12,nb:1,off:.02}),0xe3e8ee));K.ta('krom',cylG(.09,.09,.03,18),G,[0,.8,2.97],[Math.PI/2,0,0]);
 K.ta('rinci',tempel(F,-.95,.95,.36,.6,D.pus,{r:.2,na:14}),0x1b1e23);lampuMobil(K,F,D.pus,s+.0,D.s2+.12,.72,.95,{r:.4});K.ta('lampu',tempel(F,s+.02,s+.18,.44,.52,D.pus,{r:.6,off:.02}),0xfff1c4,NOL,NOL,1,{m:1});stikerDatar(K,'p-minibus',.48,.12,0,.5,2.985);
 K.ta('lampu',tempel(F,D.s3-.02,D.s4+.05,.75,1.18,D.pus,{r:.25}),0xe11d2e,NOL,NOL,1,{m:1});K.ta('lampu',tempel(F,D.s3+.05,D.s4,.92,1.0,D.pus,{r:.4,off:.02}),0xffb347,NOL,NOL,1,{m:1});K.ta('rinci',tempel(F,D.s3-.1,D.s5,.36,.58,D.pus,{r:.12,na:12,off:.02}),0x1b1d21,NOL,NOL,1,{m:1});stikerDatar(K,'p-minibus',.48,.12,0,.8,-2.97,Math.PI);garisTengah(K,-2.965,.6,1.28);
 // tulisan di atas jendela dan di badan samping, papan rute, AC atap
 [1,-1].forEach(t=>{const f=(a,v)=>{const q=Q.F(a,v);return[q[0]*t,q[1],q[2]]},a=t>0?[2.28,2.93]:[2.93,2.28],u=STK.pilar;K.s.push(tempel((x,y)=>f(a[0]+(a[1]-a[0])*x,y),0,1,.755,.93,Q.pus,{r:.01,na:12,nb:2,off:.012,uv:u}))});
 K.ta('rinci',tempel(Q.F,-.95,.95,.77,.9,Q.pus,{r:.1,na:10,off:.012}),N);K.s.push(tempel(Q.F,-.85,.85,.785,.89,Q.pus,{r:.01,na:10,nb:2,off:.022,uv:STK.jemput}));
 K.ta('cat',kotakB(1.0,.16,1.3,.06),0xe6ebf0,[0,2.6,-1.1]);[-.3,.3].forEach(z=>K.ta('rinci',cylG(.2,.2,.02,18),0x2a2e34,[0,2.69,-1.1+z]));K.ta('cat',kotakB(.8,.1,.6,.04),0xe6ebf0,[0,2.58,.5]);
 return[rodaG(.41,.27,0xc4ccd5,8),.41,[[.93,1.95,1],[-.93,1.95,1],[.93,-1.75],[-.93,-1.75]]]}
function garisTengah(K,z,y0,y1){K.ta('rinci',BOXG,0x23262b,[0,(y0+y1)/2,z],NOL,[.014,y1-y0,.012])}

/* ---------- MOBIL SPORT ---------- */
function bSport(K){const M=0xd81e2c,H=0x121317,p={L:2.38,W:1.03,y0:.22,yr:.38,R:.455,zr:[1.48,-1.42],rf:.42,rr:.36,bow:.3,pinggang:.62,rb:.12,lr:.86,kolong:.44,mahkota:.09,
  atas:z=>lunak([[-2.38,.98],[-1.9,1.02],[-1.35,1.0],[-.4,.9],[.7,.88],[1.45,.86],[2.0,.7],[2.38,.55]],z),cat:(z,y)=>y<.29?H:M,kabin:{b:[-1.95,1.15],a:[-.95,-.02],wb:.88,wa:.64,y0:.84,y1:1.36,mh:.05,r0:.24,r1:.24,bow:.16}};
 const D=badanMobil(K,p),Q=kabinMobil(K,p,(x,y,z)=>hexC(y>1.3?H:M)),F=D.F,o={y0:.9,y1:1.4};
 kaca(K,Q,-1.4,1.4,.08,.92,{r:.1,na:16,satu:1,...o});kaca(K,Q,2.02,2.6,.2,.84,{r:.25,na:12,...o});kaca(K,Q,2.66,2.98,.26,.8,{r:.4,...o});
 {const f=(a,v)=>{const q=Q.F(5-Math.abs(a),v);return[a<0?-q[0]:q[0],q[1],q[2]]};K.ta('rinci',tempel(f,-.86,.86,.12,.9,Q.pus,{r:.15,na:10,off:.006}),0x0c0d10);K.ta('kaca',tempel(f,-.82,.82,.16,.86,Q.pus,{r:.15,na:10,off:.014}),KACA)}
 // garis balap putih di kap & atap mengikuti lekuk
 const kap=(x,z)=>{const xe=.95;return[x,p.atas(z)+.09*(1-(x/xe)**2)+.004,z]};[.13,-.13].forEach(x=>{K.ta('cat',tempel(kap,x-.08,x+.08,1.1,2.02,[0,-3,1.5],{r:.02,na:2,nb:14,off:.008}),0xffffff)});
 // lubang udara kap, sisi, dan moncong
 [.42].forEach(x=>K.ta('rinci',tempel(kap,x-.1,x+.1,1.3,1.62,[0,-3,1.5],{r:.4,off:.01}),0x0d0e11,NOL,NOL,1,{m:1}));
 K.ta('rinci',tempel(F,D.kelZ(-.55),D.kelZ(-.92),.46,.76,D.pus,{r:.4,mr:.25,off:.01}),0x0b0c0f,NOL,NOL,1,{m:1});K.ta('rinci',tempel(F,-.55,.55,.25,.41,D.pus,{r:.3,na:12}),0x0b0c0f);K.ta('rinci',tempel(F,D.s1+.1,D.s2+.05,.26,.42,D.pus,{r:.35,mr:.1}),0x0b0c0f,NOL,NOL,1,{m:1});
 K.ta('krom',cylG(.06,.06,.02,18),0xf5b800,[0,.5,2.39],[Math.PI/2,0,0]);
 lampuMobil(K,F,D.pus,D.s1+.06,D.s2-.06,.48,.6,{r:.7,mr:.05});stikerDatar(K,'p-sport',.42,.105,0,.33,2.4);
 garisPintu(K,D,.78,.34,.86);garisPintu(K,D,-.5,.34,.9);garisDatar(K,D,.78,-.5,.34);gagang(K,D,-.34,.74,0x9aa1a9);spion(K,.82,.95,.62,M);
 // pembelah angin, sayap belakang, difuser, knalpot
 K.ta('rinci',kotakB(1.36,.05,.3,.02),H,[0,.2,2.2]);K.ta('rinci',BOXG,H,[1.0,.24,0],NOL,[.1,.07,1.9],{m:1});K.ta('rinci',BOXG,H,[.62,1.14,-2.08],[.2,0,0],[.05,.26,.16],{m:1});K.ta('cat',kotakB(1.86,.05,.36,.02),M,[0,1.28,-2.12],[-.08,0,0]);K.ta('rinci',BOXG,H,[.93,1.25,-2.12],NOL,[.03,.18,.38],{m:1});
 K.ta('rinci',tempel(F,-(D.s5-D.s4)-.0+D.s5,D.s5,.24,.48,D.pus,{r:.1}),H,NOL,NOL,1,{m:1});[.28,.44].forEach(x=>{K.ta('krom',cylG(.055,.055,.16,14,true),0xdfe4ea,[x,.36,-2.4],[Math.PI/2,0,0],1,{m:1});K.ta('rinci',cylG(.05,.05,.02,12),0x050506,[x,.36,-2.4],[Math.PI/2,0,0],1,{m:1})});
 K.ta('rinci',tempel(F,D.s3+.12,D.s5,.72,.86,D.pus,{r:.2,na:12}),0x101115,NOL,NOL,1,{m:1});K.ta('lampu',tempel(F,D.s3+.16,D.s4+.42,.76,.82,D.pus,{r:.5,off:.02}),0xff2338,NOL,NOL,1,{m:1});stikerDatar(K,'p-sport',.42,.105,0,.6,-2.41,Math.PI);
 return[rodaG(.375,.3,0xe7b53a,5),.375,[[.87,1.48,1],[-.87,1.48,1],[.87,-1.42],[-.87,-1.42]]]}

/* ---------- PICKUP HYDRO ---------- */
function bPickup(K){const M=0x1d4ed8,G=0x38bdf8,p={L:2.62,W:1.02,y0:.38,yr:.44,R:.52,zr:[1.68,-1.55],rf:.36,rr:.12,bow:.14,pinggang:.85,rb:.09,kolong:.78,mahkota:.07,bak:[-2.52,-.42],
  atas:z=>lunak([[-2.62,1.16],[1.0,1.14],[1.5,1.12],[2.3,1.02],[2.62,.92]],z),cat:(z,y)=>y<.47?0x23262b:M,kabin:{b:[-.36,1.52],a:[-.2,.74],wb:.96,wa:.8,y0:1.06,y1:1.9,mh:.06,r0:.16,r1:.22,bow:.12}};
 const D=badanMobil(K,p),Q=kabinMobil(K,p,M),F=D.F,o={y0:1.1,y1:1.9};
 kaca(K,Q,-1.3,1.3,.12,.88,{r:.12,na:14,satu:1,...o});kaca(K,Q,2.0,2.68,.14,.84,{r:.16,na:10,...o});
 {const f=(a,v)=>{const q=Q.F(5-Math.abs(a),v);return[a<0?-q[0]:q[0],q[1],q[2]]};K.ta('rinci',tempel(f,-.84,.84,.2,.82,Q.pus,{r:.15,na:8,off:.006}),0x0c0d10);K.ta('kaca',tempel(f,-.8,.8,.24,.78,Q.pus,{r:.15,na:8,off:.014}),KACA)}
 // bak: lantai beralur, dinding dalam, rel, dan muatan galon
 K.ta('rinci',BOXG,0x2b3038,[0,.72,-1.47],NOL,[1.86,.06,2.1]);for(let i=-4;i<=4;i++)K.ta('rinci',BOXG,0x3a404a,[i*.2,.76,-1.47],NOL,[.06,.03,2.06]);K.ta('cat',BOXG,0x1a3fae,[.9,.95,-1.47],NOL,[.05,.46,2.12],{m:1});[-.44,-2.5].forEach(z=>K.ta('cat',BOXG,0x1a3fae,[0,.95,z],NOL,[1.84,.44,.06]));
 K.ta('rinci',kotakB(.1,.05,2.18,.02),0x15171b,[.93,1.18,-1.47],NOL,1,{m:1});K.ta('rinci',kotakB(1.9,.05,.1,.02),0x15171b,[0,1.17,-2.55]);
 K.ta('krom',tabung([[.84,1.14,-.55,.035],[.84,1.7,-.5,.035],[.7,1.86,-.5,.035],[-.7,1.86,-.5,.035],[-.84,1.7,-.5,.035],[-.84,1.14,-.55,.035]],30,8),0xd4dae1);
 const gl=bubut([[0,0],[.2,0],[.215,.03],[.215,.16],[.2,.19],[.215,.22],[.215,.36],[.19,.42],[.09,.47],[.075,.55],[0,.55]],14);for(let i=0;i<3;i++)for(let j=0;j<4;j++){if(i===2&&j===3)continue;const x=-.52+i*.52,z=-2.2+j*.47;K.ta('kaca',gl,(a,b)=>hexC(b>.12&&b<.34?0xe8f4ff:0x58b4f5),[x,.78,z]);K.ta('rinci',cylG(.08,.08,.06,10),0x1d4ed8,[x,1.35,z])}
 garisPintu(K,D,1.02,.52,1.12);garisPintu(K,D,-.3,.52,1.12);garisDatar(K,D,1.02,-.3,.52);gagang(K,D,-.1,1.0);spion(K,.92,1.2,.98,0x15171b);
 K.ta('cat',tempel(F,D.kelZ(1.0),D.kelZ(-.95),.56,.62,D.pus,{r:.05,na:20,nb:1,off:.006}),G,NOL,NOL,1,{m:1});
 const dr=(t)=>{const z=t>0?[.86,-.2]:[-.2,.86];K.s.push(tempel((x,y)=>{const q=F(D.kelZ(z[0]+(z[1]-z[0])*x),y);return[q[0]*t,q[1],q[2]]},0,1,.68,.92,D.pus,{r:.01,na:8,nb:3,off:.012,uv:STK.hydro}))};dr(1);dr(-1);
 // muka gagah: gril besar, bumper krom, lampu
 K.ta('rinci',tempel(F,-.58,.58,.68,.92,D.pus,{r:.15,na:12}),0x0d0f12);[.73,.8,.87].forEach(y=>K.ta('krom',tempel(F,-.55,.55,y-.013,y+.013,D.pus,{r:.1,na:12,nb:1,off:.022}),0xe3e8ee));K.ta('krom',cylG(.085,.085,.03,18),G,[0,.8,2.65],[Math.PI/2,0,0]);
 K.ta('krom',tempel(F,-(D.s2+.05),D.s2+.05,.42,.6,D.pus,{r:.1,na:24,off:.05}),0xc9d0d7);lampuMobil(K,F,D.pus,D.s1-.02,D.s2+.04,.7,.91,{r:.3});stikerDatar(K,'p-pickup',.46,.115,0,.51,2.69);
 K.ta('lampu',BOXG,0xe11d2e,[.93,.9,-2.62],NOL,[.13,.36,.05],{m:1});K.ta('lampu',BOXG,0xffb347,[.93,.9,-2.65],NOL,[.13,.09,.01],{m:1});K.ta('krom',kotakB(1.9,.16,.16,.04),0xc9d0d7,[0,.48,-2.66]);stikerDatar(K,'p-pickup',.46,.115,0,.62,-2.64,Math.PI);stikerDatar(K,'hydro',1.25,.27,0,.92,-2.64,Math.PI);
 return[rodaG(.43,.28,0xb9c1ca,6),.43,[[.87,1.68,1],[-.87,1.68,1],[.87,-1.55],[-.87,-1.55]]]}

/* ---------- TIV: lapis baja pemburu tornado ---------- */
function bTiv(K,C){const X=0x3a4049,Y=0x4b535e,O=0xf59e0b;
 // penampang kanan dari bawah ke atas, dari depan ke belakang
 const T=[[3.28,[[.72,.42],[.92,.62],[.9,.84],[.72,.98],[0,1.02]]],[2.7,[[1.0,.4],[1.24,.72],[1.18,1.16],[.98,1.36],[0,1.42]]],[1.25,[[1.02,.4],[1.3,.76],[1.24,1.3],[1.08,1.58],[0,1.64]]],[.3,[[1.02,.4],[1.3,.76],[1.25,1.36],[.94,2.4],[0,2.46]]],[-2.55,[[1.02,.4],[1.3,.76],[1.25,1.36],[.94,2.42],[0,2.48]]],[-3.25,[[.94,.5],[1.16,.82],[1.1,1.32],[.86,1.98],[0,2.02]]]];
 const muka=(b,k,u,v,off=0)=>{const A=T[b],B=T[b+1],m=(P,Q,q)=>[P[0]+(Q[0]-P[0])*q,P[1]+(Q[1]-P[1])*q],a=m(A[1][k],A[1][k+1],v),c=m(B[1][k],B[1][k+1],v);return[a[0]+(c[0]-a[0])*u,a[1]+(c[1]-a[1])*u,A[0]+(B[0]-A[0])*u]},pus=[0,1.2,0];
 for(let b=0;b<T.length-1;b++)for(let k=0;k<4;k++)K.ta('baja',kisi((u,v)=>muka(b,k,u,v),[0,1],[0,1],pus),(b+k)%2?X:Y,NOL,NOL,1,{m:1});
 // muka depan & belakang
 [[0,1],[5,-1]].forEach(([i,s])=>{const P=T[i][1],g=new THREE.BufferGeometry(),p=[];for(let k=0;k<4;k++){const a=P[k],b=P[k+1],z=T[i][0],q=[[0,P[0][1],z],[a[0],a[1],z],[b[0],b[1],z]];(s>0?q:[q[0],q[2],q[1]]).forEach(v=>p.push(...v))}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();K.ta('baja',g,X,NOL,NOL,1,{m:1})});
 K.ta('rinci',BOXG,0x0d0e10,[0,.5,-.1],NOL,[1.9,.3,6.0]);
 // baut di sepanjang sambungan pelat
 const baut=gget('bautk',()=>new THREE.SphereGeometry(.028,5,3,0,Math.PI*2,0,Math.PI/2)),bt=(b,k,v,n)=>{for(let i=0;i<n;i++){const q=muka(b,k,(i+.5)/n,v);K.ta('krom',baut,0x9aa3ad,[q[0]+.012,q[1]+.006,q[2]],[0,0,-1.2],1,{m:1})}};bt(4,1,.9,3);bt(3,1,.9,14);bt(3,1,.08,14);bt(2,1,.9,5);bt(1,1,.9,7);bt(3,2,.93,14);bt(1,3,.12,6);
 // kaca tebal berbingkai
 const jd=(b,k,a0,a1,b0,b1,m=1)=>{const f=(u,v)=>muka(b,k,u,v);K.ta('rinci',tempel(f,a0-(a1-a0)*.07,a1+(a1-a0)*.07,b0-.06,b1+.06,pus,{r:.1,off:.02}),0x0b0c0e,NOL,NOL,1,m?{m:1}:{});K.ta('kaca',tempel(f,a0,a1,b0,b1,pus,{r:.1,off:.035}),(x,y)=>campur(hexC(0x18232f),hexC(0x47637c),halus(1.4,2.4,y)),NOL,NOL,1,m?{m:1}:{})};
 jd(2,3,.12,.88,.1,.94);[[.04,.27],[.35,.6],[.68,.93]].forEach(([a,b])=>jd(3,2,a,b,.3,.8));
 // gril, lampu, pelindung depan kuning-hitam
 for(let i=0;i<5;i++)K.ta('rinci',BOXG,0x0a0b0c,[0,.62+i*.07,3.29],NOL,[.8,.035,.03]);K.ta('rinci',kotakB(.36,.24,.12,.04),0x101113,[.62,.76,3.27],NOL,1,{m:1});K.ta('lampu',cylG(.085,.085,.03,16),0xfff6d8,[.54,.77,3.34],[Math.PI/2,0,0],1,{m:1});K.ta('lampu',cylG(.06,.06,.03,14),0xffb020,[.71,.77,3.34],[Math.PI/2,0,0],1,{m:1});
 K.ta('krom',tabung([[1.0,.5,3.2,.045],[1.0,.5,3.5,.045],[.6,.5,3.58,.045],[-.6,.5,3.58,.045],[-1.0,.5,3.5,.045],[-1.0,.5,3.2,.045]],26,8),0x5b636d);K.ta('krom',tabung([[.42,.5,3.58,.035],[.42,1.0,3.5,.035],[-.42,1.0,3.5,.035],[-.42,.5,3.58,.035]],18,7),0x5b636d);
 for(let i=-4;i<4;i++)K.ta('rinci',BOXG,i%2?O:0x111214,[(i+.5)*.24,.36,3.22],NOL,[.24,.16,.08]);
 // rok samping di antara roda + garis pemantul
 [[.55,1.9],[-1.62,.5],[-3.0,.35]].forEach(([z,l])=>{K.ta('baja',BOXG,Y,[1.27,.55,z],[0,0,.1],[.07,.42,l],{m:1});for(let i=0;i<Math.round(l/.16);i++)K.ta('rinci',BOXG,i%2?0xffffff:0xe11d2e,[1.325,.46,z-l/2+.08+i*.16],[0,0,.1],[.012,.07,.16],{m:1})});
 [2.1,-.85,-2.35].forEach(z=>{const P=[];for(let i=0;i<=8;i++){const a=.15+i/8*(Math.PI-.3);P.push([1.3,.52+Math.sin(a)*.64,z+Math.cos(a)*.66,.045])}K.ta('rinci',tabung(P,12,5),0x14161a,NOL,NOL,1,{m:1});K.ta('rinci',gget('ruangroda',()=>new THREE.CylinderGeometry(1,1,1,20,1,true,0,Math.PI)),0x0a0b0c,[0,.52,z],[0,0,Math.PI/2],[.62,2.56,.62]);K.ta('rinci',cylG(.62,.62,.02,22),0x0a0b0c,[1.25,.52,z],[0,0,Math.PI/2],1,{m:1})});
 [1,-1].forEach(t=>{const f=(x,y)=>{const q=muka(3,1,t>0?.04+.6*x:.64-.6*x,y);return[q[0]*t,q[1],q[2]]};K.s.push(tempel(f,0,1,.45,.98,pus,{r:.01,na:4,nb:3,off:.03,uv:STK.tiv}))});stikerDatar(K,'p-tiv',.46,.115,0,.68,-3.27,Math.PI);
 K.ta('lampu',BOXG,0xe11d2e,[.78,1.0,-3.27],NOL,[.2,.12,.05],{m:1});K.ta('rinci',BOXG,0x0b0c0e,[0,1.3,-3.27],NOL,[.9,1.0,.03]);K.ta('baja',BOXG,Y,[0,1.3,-3.29],NOL,[.82,.92,.03]);K.ta('krom',BOXG,0x9aa3ad,[.3,1.28,-3.32],NOL,[.05,.2,.03]);
 // rak lampu atap, knalpot tegak, peti alat, tangga
 K.ta('rinci',kotakB(1.5,.12,.18,.04),0x121316,[0,2.55,.2]);for(let i=-3;i<=3;i++)K.ta('lampu',cylG(.07,.07,.03,12),Math.abs(i)===3?0xffb020:0xffffff,[i*.2,2.56,.3],[Math.PI/2,0,0]);K.ta('krom',tabung([[1.12,1.5,-2.5,.06],[1.14,2.3,-2.5,.06],[1.14,2.75,-2.6,.06]],10,9),0x8a929c);
 K.ta('baja',BOXG,0x4a525c,[-.45,2.6,-1.95],NOL,[.7,.26,.6]);K.ta('rinci',BOXG,O,[-.45,2.74,-1.95],NOL,[.72,.03,.62]);
 K.ta('krom',cylG(.035,.035,1.3,8),0xb8bec5,[.55,3.1,-2.35]);K.ta('krom',cylG(.015,.015,.5,6),0xb8bec5,[.75,3.55,-2.35],[0,0,Math.PI/2]);for(let i=0;i<6;i++)K.ta('rinci',cylG(.12,.12,.035,12),0xf3f4f6,[-.1,2.75+i*.06,-2.35]);K.ta('rinci',cylG(.008,.012,1.3,4),0x15171a,[-.75,3.1,.0]);
 // bagian yang bergerak
 const pr=(x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);C.body.add(g);return g},jd2=(R,b,g)=>{const m=new THREE.Mesh(R.jadi(),KM[b]);m.castShadow=true;g.add(m)};
 C.tur=pr(0,2.46,-.75);{const k=new Bengkel();k.ta('baja',new THREE.CylinderGeometry(.84,.94,.12,8),Y,[0,.06,0]);k.ta('kaca',new THREE.CylinderGeometry(.64,.78,.44,8),0x263746,[0,.34,0],[0,Math.PI/8,0]);k.ta('baja',new THREE.CylinderGeometry(.42,.7,.16,8),X,[0,.62,0],[0,Math.PI/8,0]);k.ta('rinci',cylG(.26,.26,.07,12),0x111214,[0,.73,0]);for(let i=0;i<8;i++){const a=i*Math.PI/4;k.ta('rinci',BOXG,0x15171a,[Math.sin(a)*.74,.34,Math.cos(a)*.74],[-.28*Math.cos(a),0,.28*Math.sin(a)],[.06,.46,.06])}k.ta('rinci',cylG(.05,.05,.5,8),0x15171a,[.25,.8,.35],[Math.PI/2,0,0]);k.ta('lampu',cylG(.07,.07,.02,12),0x9be7ff,[.25,.8,.61],[Math.PI/2,0,0]);k.pasang(C.tur)}
 C.cups=pr(.55,3.78,-2.35);{const R=new Rakit();for(let i=0;i<3;i++){const a=i*2.094;R.ta(cylG(.01,.01,.34,4),0xb8bec5,[Math.cos(a)*.17,0,Math.sin(a)*.17],[0,-a,Math.PI/2]);R.ta(sphG(.06,8,6),0xe11d2e,[Math.cos(a)*.34,0,Math.sin(a)*.34])}jd2(R,'rinci',C.cups)}
 C.vane=pr(.95,3.55,-2.35);{const R=new Rakit();R.ta(BOXG,O,NOL,NOL,[.02,.2,.34]);jd2(R,'rinci',C.vane)}
 C.sp=.32;C.paku=pr(0,.32,0);{const R=new Rakit();[2.95,.95,.15,-1.6].forEach(z=>{R.ta(cylG(.055,.055,.34,8),0xb8bec5,[1.4,.12,z],NOL,1,{m:1});R.ta(BOXG,O,[1.4,.18,z],NOL,[.14,.1,.14],{m:1});R.ta(gget('ujungpaku',()=>new THREE.ConeGeometry(.055,.24,8)),0xd7dde3,[1.4,-.15,z],[Math.PI,0,0],1,{m:1})});jd2(R,'krom',C.paku)}
 return[rodaG(.52,.34,0x98a1ab,8),.52,[[1.2,2.1,1],[-1.2,2.1,1],[1.2,-.85],[-1.2,-.85],[1.2,-2.35],[-1.2,-2.35]]]}

/* ---------- HELIKOPTER PM-01 ---------- */
function bHeli(K,H){const M=0xd7262f,P=0xf7f8fa,G=0xf5b800,TB=[// z, tinggi tengah, setengah lebar, ke atas, ke bawah
  [2.35,1.32,.02,.02,.02],[2.25,1.33,.32,.24,.22],[1.95,1.4,.66,.56,.46],[1.4,1.54,.96,.9,.72],[.7,1.62,1.1,1.06,.84],[-.2,1.66,1.12,1.06,.88],[-1.0,1.72,1.0,1.0,.82],[-1.7,1.84,.68,.8,.58],[-2.3,1.98,.38,.48,.34],[-3.2,2.06,.25,.27,.24],[-4.6,2.16,.18,.19,.18],[-5.7,2.26,.12,.13,.12],[-5.9,2.27,.01,.01,.01]];
 const am=(z,k)=>{let i=0;while(i<TB.length-2&&z<TB[i+1][0])i++;const a=TB[Math.max(0,i-1)],b=TB[i],c=TB[i+1],d=TB[Math.min(TB.length-1,i+2)],t=Math.min(1,Math.max(0,(z-b[0])/(c[0]-b[0]))),h=c[0]-b[0],m0=i?(c[k]-a[k])/(c[0]-a[0])*h:(c[k]-b[k]),m1=(d[k]-b[k])/(d[0]-b[0])*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*c[k]+(t3-t2)*m1};
 const F=(th,z)=>{const s=Math.sin(th),c=Math.cos(th),e=2/2.4,x=Math.sign(s)*Math.abs(s)**e,y=Math.sign(c)*Math.abs(c)**e;return[Math.max(.004,am(z,2))*x,am(z,1)+(y>0?am(z,3):am(z,4))*y,z]},pus=[0,1.6,0];
 const ZZ=[2.35,2.33,2.29,2.22,2.12,...deret(2,-2.4,30),...deret(-2.6,-5.8,12),-5.86,-5.9];
 const tb=z=>1.98+(Math.PI-1.98)*halus(1.2,3.0,-z),luar=g=>{// normal ekor dihitung keluar dari sumbunya
  const a=g.attributes.position,b=g.attributes.normal,I=g.index.array;for(let i=0;i<a.count;i++){const c=am(Math.max(-5.89,a.getZ(i)),1);if((a.getX(i)*b.getX(i)+(a.getY(i)-c)*b.getY(i))<-1e-4)b.setXYZ(i,-b.getX(i),-b.getY(i),-b.getZ(i))}const v=[0,1,2].map(()=>new THREE.Vector3()),n=new THREE.Vector3(),m=new THREE.Vector3();for(let i=0;i<I.length;i+=3){v.forEach((q,k)=>q.fromBufferAttribute(a,I[i+k]));m.copy(v[1]).sub(v[0]).cross(v[2].sub(v[0]));n.fromBufferAttribute(b,I[i]);if(m.dot(n)<0){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}}return g};
 K.ta('cat',luar(kisi((k,z)=>F(k*tb(z),z),deret(-1,1,26),ZZ,pus)),M);K.ta('cat',luar(kisi((k,z)=>F(tb(z)+k*2*(Math.PI-tb(z)),z),deret(0,1,12),ZZ.filter(z=>z>-3.05),pus)),P);
 K.ta('cat',luar(kisi((k,z)=>F(tb(z)-.1+k*.1,z),[0,1],ZZ.filter(z=>z>-3.05),pus,{geser:.006})),G,NOL,NOL,1,{m:1});K.ta('cat',luar(kisi(F,deret(-Math.PI,Math.PI,18),[-4.95,-5.2],pus,{geser:.006})),P);
 // kaca depan besar, pintu, jendela belakang
 const kc=(a0,a1,z0,z1,o={})=>{const mm=o.satu?{}:{m:1};K.ta('rinci',tempel(F,a0-.035,a1+.035,z0-.045,z1+.045,pus,Object.assign({off:.006},o)),0x14161a,NOL,NOL,1,mm);K.ta('kaca',tempel(F,a0,a1,z0,z1,pus,Object.assign({off:.016},o)),(x,y)=>campur(hexC(0x15222f),hexC(0x4f7696),halus(1.3,2.6,y)),NOL,NOL,1,mm)};
 kc(.045,1.32,.98,2.08,{r:.22,na:10,nb:8});kc(.72,1.42,-.02,.86,{r:.2,nb:6});kc(.74,1.42,-.98,-.14,{r:.22,nb:6});kc(1.75,2.35,1.55,2.05,{r:.4});
 [.92,-.08,-1.05].forEach(z=>K.ta('rinci',tempel(F,.62,2.2,z-.008,z+.008,pus,{r:.01,na:14,nb:1,off:.005}),0x5a1016,NOL,NOL,1,{m:1}));[.06,-.92].forEach(z=>K.ta('krom',kotakB(.05,.05,.2,.02),0xe1e6ec,[1.13-(z<0?.09:0),1.5,z+.08],NOL,1,{m:1}));
 [1,-1].forEach(t=>K.s.push(tempel((x,y)=>{const q=F(1.18-.0*x,1);return F(t*(1.92-.34*y),t>0?.75-1.75*x:-1.0+1.75*x)},0,1,0,1,pus,{r:.01,na:12,nb:3,off:.012,uv:STK.pm01})));
 // rumah mesin, saluran udara, knalpot
 K.ta('cat',new Pahat(.08).ko(0,2.72,-.75,.44,.3,1.05,.26,M).el(0,2.72,.1,.36,.26,.5,M,{k:.2}).el(0,2.55,-1.75,.3,.24,.6,M,{k:.2}).jadi(),M);K.ta('rinci',sphG(1,14,10),0x0c0d10,[.24,2.74,.42],NOL,[.15,.13,.08],{m:1});K.ta('krom',new THREE.TorusGeometry(.14,.025,6,18),0xd5dbe2,[.24,2.74,.45],NOL,1,{m:1});for(let i=0;i<4;i++)K.ta('rinci',BOXG,0x26090c,[.45,2.7,-.45-i*.16],[0,0,.1],[.02,.2,.07],{m:1});K.ta('krom',tabung([[.26,2.68,-1.55,.1],[.32,2.74,-1.85,.1],[.42,2.82,-2.05,.1]],8,12),0x7d858f,NOL,NOL,1,{m:1});K.ta('rinci',sphG(.09,10,8),0x050506,[.42,2.82,-2.05],NOL,1,{m:1});
 // ekor: sirip tegak, sirip datar, cincin pelindung
 const sirip=(P,t)=>{const s=new THREE.Shape(P.map(q=>new THREE.Vector2(...q)));const g=new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:2});g.translate(0,0,-t/2);g.rotateY(-Math.PI/2);return g};
 K.ta('cat',sirip([[-5.0,2.25],[-5.55,3.35],[-5.95,3.4],[-5.85,2.25],[-5.95,1.6],[-5.65,1.6]],.05),(x,y)=>hexC(y>3.0?G:y>2.9?P:M));K.ta('cat',kotakB(1.9,.05,.46,.02),M,[0,2.15,-4.75]);K.ta('cat',kotakB(.05,.42,.5,.02),P,[.95,2.2,-4.78],NOL,1,{m:1});
 K.ta('rinci',cylG(.1,.13,.62,12),0x3a4048,[0,3.05,-.3]);K.ta('rinci',cylG(.05,.05,.28,8),0x3a4048,[.1,2.62,-5.68],[0,0,Math.PI/2]);
 // kaki luncur + pijakan
 K.ta('krom',tabung([[.98,.38,2.0,.055],[.98,.16,1.72,.065],[.98,.1,1.3,.065],[.98,.1,-1.35,.065],[.98,.14,-1.6,.055]],24,8),0xaab1b8,NOL,NOL,1,{m:1});[.95,-.75].forEach(z=>K.ta('krom',tabung([[.98,.1,z,.05],[.9,.5,z,.045],[.55,.86,z,.05]],10,7),0x8d959e,NOL,NOL,1,{m:1}));K.ta('rinci',BOXG,0x24272c,[1.02,.46,.3],NOL,[.22,.04,1.0],{m:1});
 K.ta('lampu',sphG(.1,12,8),0xfffbe8,[0,.86,1.5],NOL,[1.3,.7,1.3]);K.ta('lampu',sphG(.06,8,6),0x22c55e,[-.95,2.46,-4.6]);K.ta('lampu',sphG(.06,8,6),0xef4444,[.95,2.46,-4.6]);
 // baling-baling
 const pr=(n,x,y,z)=>{const g=new THREE.Group();if(n)g.name=n;g.position.set(x,y,z);H.body.add(g);return g},ms=(R,b,g)=>{const m=new THREE.Mesh(R.jadi(),KM[b]);m.castShadow=true;g.add(m);return m};
 H.mrot=pr('mrot',0,3.36,-.3);{const R=new Rakit();R.ta(cylG(.2,.26,.16,16),0x23262b);R.ta(sphG(.15,14,8),G,[0,.08,0],NOL,[1,.7,1]);for(let i=0;i<4;i++)R.di([0,0,0],[0,i*Math.PI/2,0],1,q=>{q.ta(cylG(.05,.05,.5,8),0x9aa3ad,[.4,0,0],[0,0,Math.PI/2]);q.ta(gget('bilah',()=>{const g=new THREE.BoxGeometry(4.2,.045,.3,14,1,2),a=g.attributes.position;for(let k=0;k<a.count;k++){const x=a.getX(k)+2.1,u=x/4.2;a.setXYZ(k,x+.55,a.getY(k)*(1-.4*u)*(Math.abs(a.getZ(k))>.1?.3:1)+.02-.16*(1-u)*0-.13*u*u,a.getZ(k)*(u<.06?.45:1-.12*u))}g.computeVertexNormals();return g}),(x)=>hexC(x>4.45?G:x>4.2?P:0x24272c),NOL,[.07,0,0])});ms(R,'rinci',H.mrot)}
 H.trot=pr('trot',.2,2.62,-5.68);{const R=new Rakit();R.ta(cylG(.07,.07,.12,12),0xaab1b8,NOL,[0,0,Math.PI/2]);[0,1,2].forEach(i=>R.di([0,0,0],[i*2.094,0,0],1,q=>q.ta(BOXG,(x,y)=>hexC(y>.36?G:0x24272c),[.02,.36,0],[0,.15,0],[.03,.66,.13])));ms(R,'rinci',H.trot)}
 {const R=new Rakit();R.ta(sphG(.08,10,8),0xff2020);const g=pr('',0,3.48,-5.78);H.blink=ms(R,'lampu',g)}}

/* ---------- rakit semuanya ---------- */
{const B={mpv:bMpv,minibus:bMinibus,sport:bSport,pickup:bPickup,tiv:bTiv};
 MOBIL.forEach(C=>{const K=new Bengkel(),r=B[C.id](K,C);K.pasang(C.body);pasangRoda(C,...r)});const K=new Bengkel();bHeli(K,HELI);K.pasang(HELI.body);HELI.body.position.y=.08}
MOBIL.forEach(C=>{C.nada={tiv:.72,minibus:.8,pickup:.8,mpv:.95,sport:1.15}[C.id]});

/* ---------- gerak: roda, badan miring, sorot lampu, debu, klakson ---------- */
const SOROT=(()=>{const t=cv(128,256,(g,w,h)=>{g.clearRect(0,0,w,h);[.32,.68].forEach(x=>{g.save();g.translate(w*x,h*.62);g.scale(1,2.6);const q=g.createRadialGradient(0,0,2,0,0,36);q.addColorStop(0,'rgba(255,244,205,.95)');q.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=q;g.fillRect(-40,-40,80,80);g.restore()})}),m=new THREE.Mesh(new THREE.PlaneGeometry(6,12),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-6}));m.geometry.rotateX(-Math.PI/2);m.userData.nc=true;m.visible=false;scene.add(m);return m})();
let debuT=0;
function gerakMobil(C,dt,t,pakai){const v=C.v,b=C.body;if(pakai||C.lagi){C.roda.forEach(r=>r.rotation.x=(r.rotation.x+v*dt/C.rr)%(Math.PI*2));C.dpn.forEach(g=>g.rotation.y=-C.st*.5)}C.lagi=pakai||Math.abs(C.st)>.01;
 const kj=Math.min(1,dt*7);b.rotation.x+=(Math.max(-.045,Math.min(.045,-C.gas*.0035))-b.rotation.x)*kj;b.rotation.z+=(-C.st*Math.min(1,Math.abs(v)/12)*.05-b.rotation.z)*kj;b.position.y=pakai?Math.sin(t/38)*.004+(Math.abs(v)>1?Math.sin(t/70)*.012*Math.min(1,Math.abs(v)/10):0):0;
 if(C.tur){C.cups.rotation.y+=dt*(2+Math.abs(v)*1.2);C.tur.rotation.y+=dt*.15;C.sp+=((C.anchor?-.02:.32)-C.sp)*Math.min(1,dt*4);C.paku.position.y=C.sp}
 if(!pakai)return;const g=C.g;if(Math.abs(v)>9&&(debuT-=dt)<0){debuT=GFX.e?.05:.14;const c=Math.cos(C.h),s=Math.sin(C.h);[-1,1].forEach(k=>{const a=k*C.w*.8,l=-C.l*.75;ptk(g.position.x+a*c+l*s,g.position.y+.15,g.position.z-a*s+l*c,{sel:'asap',c:0xc9c0ae,c1:0xe6dfd2,v:[(Math.random()-.5)*.8,.5+Math.random()*.6,(Math.random()-.5)*.8],t:.8,s:.35,s1:1.1,a:.32})})}
}
MOBIL.forEach(C=>C.gerak=gerakMobil);
// malam: pantulan cat meredup dan lampu sorot menyala di depan mobil yang dipakai
let diKdr=false;
function kendaraanTick(){const p=pl.position,jauh=GFX.r?110:GFX.g?230:150;[...MOBIL,HELI].forEach(C=>C.g.visible=Math.hypot(C.g.position.x-p.x,C.g.position.z-p.z)<jauh);
 // peliharaan ikut naik: tidak terlihat selama berkendara, lalu muncul lagi di samping pemain
 const naik=DRIVE||FLY;if(PET_ON){if(naik)petObj().g.visible=false;else if(diKdr){petShowOnly();petObj().g.position.set(p.x+1.2,p.y,p.z+1.2)}}diKdr=naik;
 const u=.22+.78*dayF;['cat','kaca','krom','rinci','baja'].forEach(k=>KM[k].reflectivity=KM[k].userData.r*u);const n=Math.max(0,1-dayF*1.6);SOROT.visible=DRIVE&&n>.02;if(SOROT.visible){const g=MBL.g.position,s=Math.sin(MBL.h),c=Math.cos(MBL.h),l=MBL.l+5.2;SOROT.material.opacity=.6*n;SOROT.position.set(g.x+s*l,g.y+.09,g.z+c*l);SOROT.rotation.y=MBL.h+Math.PI}}
let klkT=0;
function klakson(C){const n=performance.now();if(n-klkT<350)return;klkT=n;floatTxt(C.id==='minibus'?'TELOLET! 🎶':'TIN TIN! 📯','#ffd23f',new THREE.Vector3(C.g.position.x,C.g.position.y+C.t+.6,C.g.position.z));
 if(!AC||AC.state!=='running'||!RS.ve)return;const N=C.id==='minibus'?[[523,0,.13],[659,.14,.13],[784,.28,.13],[659,.42,.13],[1047,.56,.26]]:C.id==='sport'?[[587,0,.11],[740,0,.11],[587,.17,.26],[740,.17,.26]]:[[392,0,.12],[494,0,.12],[392,.2,.24],[494,.2,.24]];
 N.forEach(([f,a,d])=>{const o=AC.createOscillator(),q=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+a;o.type='sawtooth';o.frequency.value=f;q.type='lowpass';q.frequency.value=2100;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13,t+.015);g.gain.setValueAtTime(.13,t+d-.03);g.gain.linearRampToValueAtTime(0,t+d);o.connect(q);q.connect(g);g.connect(G_.ef);o.start(t);o.stop(t+d+.02)})}
let btrT=0;function benturan(C){const n=performance.now();if(n-btrT<500)return;btrT=n;SFX.block();const g=C.g.position,k=Math.sign(C.v)*C.l;burst(g.x+Math.sin(C.h)*k,.7,g.z+Math.cos(C.h)*k,8,0xffd9a0,3)}
