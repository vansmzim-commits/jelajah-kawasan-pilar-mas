/* =====================================================================
   v1.7.0 — AVATAR BUATAN SENDIRI: model
   Seluruh tubuh dibentuk dari kode sesuai pilihan pemain, lalu dipasang ke
   rangka & animasi Adela (adela.json). Satuan model: tinggi badan ± 1,25.
   Layar pembuatnya ada di hc_studio.js.
   ===================================================================== */
const AVA=(()=>{
const V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI;
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const gs=(d,s)=>Math.exp(-d*d/(s*s));
// interpolasi halus dari daftar [x,nilai]
const spl=(T,x)=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const t=(x-T[i-1][0])/(T[i][0]-T[i-1][0]);return lerp(T[i-1][1],T[i][1],t*t*(3-2*t))}return T[T.length-1][1]};

/* ---------- pilihan: urutan di sini = urutan di kode simpanan, jadi HANYA boleh ditambah di akhir ---------- */
const O=n=>({n}),S=(d=10)=>({s:1,d}),C=d=>({c:1,d});
const SKEMA={
 frame:O(['Laki-laki','Perempuan']),tinggi:S(),badan:S(8),bahu:S(),kaki:S(),kepala:S(),kulit:C('e3b08a'),
 wajah:O(['Oval','Bulat','Persegi','Hati','Panjang','Lancip','Tembam','Tegas']),rahang:S(),dagu:S(),pipi:S(),telinga:O(['Biasa','Kecil','Besar','Peri']),
 mata:O(['Bulat','Almon','Berbinar','Sipit','Sayu','Kucing','Tajam','Senyum','Polos','Teduh']),mataBesar:S(),mataJarak:S(),mataTinggi:S(),mataMiring:S(),iris:C('5b3418'),pupil:O(['Biasa','Bintang','Hati','Cincin']),bulu:O(['Tanpa','Tipis','Lentik','Lebat']),
 alis:O(['Alami','Lurus','Melengkung','Tebal','Tipis','Tajam','Pendek','Tanpa']),alisTebal:S(),alisTinggi:S(),alisMiring:S(),alisWarna:C('2a1a12'),
 hidung:O(['Mungil','Lurus','Bulat','Mancung','Lebar','Pesek','Naik']),hidungBesar:S(),hidungTinggi:S(),
 mulut:O(['Senyum','Senyum lebar','Tertawa','Kecil','Miring','Datar','Manyun','Gigi kelinci']),mulutLebar:S(),mulutTinggi:S(),bibir:C('c4685c'),
 rona:O(['Tanpa','Lembut','Merona','Anime']),bintik:O(['Tanpa','Bintik','Tahi lalat pipi','Tahi lalat mata','Tahi lalat dagu','Plester']),jambang:O(['Tanpa','Kumis tipis','Kumis','Jenggot','Brewok']),
 cat:O(['Tanpa','Bintang','Hati','Garis ksatria','Merah putih','Kilau']),
 rambut:O(['Pelontos','Cepak','Belah samping','Jabrik','Jambul','Mangkuk','Ikal','Kribo','Gondrong','Mohawk','Bob','Panjang poni','Panjang ombak','Kuncir kuda','Kuncir dua','Cepol','Kepang dua','Cepol dua','Hijab segi empat','Hijab pasmina','Hijab bergo']),
 rambutWarna:C('1d1512'),rambutUjung:C('1d1512'),hijab:C('d9718f'),
 atas:O(['Kaus','Kaus panjang','Kemeja','Polo','Hoodie','Jaket varsity','Jersey bola','Tunik','Batik','Kaus kutung']),motif:O(['Polos','Garis','Salur','Kotak','Polkadot','Bintang','Bunga','Kawung','Parang','Mega mendung','Loreng','Gradasi']),gambar:O(['Tanpa','Bintang','Hati','Angka 7','Petir','Kucing','Pilar Mas','Ombak']),atas1:C('2f7fd1'),atas2:C('ffffff'),
 bawah:O(['Jeans','Celana pendek','Jogger','Kulot','Kargo','Rok lipit','Rok panjang','Sarung']),bawah1:C('2f4a78'),
 sepatu:O(['Sneakers','Sepatu tinggi','Bot','Sandal','Slip-on','Telanjang kaki']),sepatu1:C('f5f5f5'),sepatu2:C('d7263d'),
 topi:O(['Tanpa','Topi bisbol','Peci','Topi ember','Bando kucing','Bando bunga','Headphone','Baret','Kupluk']),topiWarna:C('10335f'),
 kacamata:O(['Tanpa','Bulat','Kotak','Hitam','Hati','Renang']),kacaWarna:C('1f2430'),
 leher:O(['Tanpa','Syal','Kalung','Dasi kupu','Medali']),leherWarna:C('d7263d'),punggung:O(['Tanpa','Ransel','Ransel mini','Gitar']),punggungWarna:C('e8a92c'),anting:O(['Tanpa','Bulat','Bintang'])};
const KEYS=Object.keys(SKEMA);
const nilaiAwal=k=>{const s=SKEMA[k];return s.n?0:s.d};
const bawaan=()=>Object.fromEntries(KEYS.map(k=>[k,nilaiAwal(k)]));
const bersih=c=>{const o={};for(const k of KEYS){const s=SKEMA[k],v=c?c[k]:undefined;
 o[k]=s.c?(/^[0-9a-f]{6}$/.test(v)?v:s.d):(Number.isInteger(v)&&v>=0&&v<=(s.n?s.n.length-1:20)?v:nilaiAwal(k))}return o};
// kode pendek: "1" + tiap pilihan 1 huruf (basis 36), tiap warna 6 huruf (heksa)
const kode=c=>{c=bersih(c);return'1'+KEYS.map(k=>SKEMA[k].c?c[k]:c[k].toString(36)).join('')};
const baca=t=>{if(typeof t!=='string'||t[0]!=='1'||t.length>400||/[^0-9a-z]/.test(t))return null;let i=1;const o={};
 for(const k of KEYS){if(i>=t.length)break;const n=SKEMA[k].c?6:1,p=t.substr(i,n);i+=n;o[k]=SKEMA[k].c?p:parseInt(p,36)}return bersih(o)};

/* ---------- warna ---------- */
const col=h=>new THREE.Color('#'+h);
const mix=(a,b,t)=>'#'+col(a).lerp(col(b),t).getHexString();
const gelap=(h,t)=>mix(h,'000000',t).slice(1),terang=(h,t)=>mix(h,'ffffff',t).slice(1);
const kulitTua=(h,t)=>{const c=col(h);c.r*=1-t*0.55;c.g*=1-t*0.95;c.b*=1-t;return c.getHexString()}; // bayangan kulit condong ke merah

/* ---------- rangka: tulang Adela dengan ukuran badan sendiri ---------- */
let REST=null;
function ambilRangka(rig){if(REST||!rig)return;const L=[];const jalan=(b,p)=>{const i=L.length;L.push({n:b.name,p,pos:b.position.clone(),q:b.quaternion.clone()});b.children.forEach(c=>c.isBone&&jalan(c,i))};
 let akar=null;rig.m.traverse(o=>{if(!akar&&o.isBone)akar=o});if(!akar)return;let a=akar;while(a.parent&&a.parent.isBone)a=a.parent;
 jalan(a,-1);REST={L,clips:rig.clips,q0:a.parent?a.parent.quaternion.clone():null}}
const siap=()=>!!REST;
function ukuran(c){const s=k=>(c[k]-10)/10,g=c.frame;return{g,
 kaki:1.12+s('kaki')*0.14,badan:1.03,bahu:(g?0.93:1.03)*(1+s('bahu')*0.13),tebal:(c.badan-8)/12,hk:0.93*(1+s('kepala')*0.12),skala:1.62*(1+s('tinggi')*0.16)}}
function rangka(U){const B=[],by={},akar=new THREE.Group();
 REST.L.forEach(r=>{const b=new THREE.Bone();b.name=r.n;b.position.copy(r.pos);b.quaternion.copy(r.q);const n=r.n;
  if(n==='pelvis'){b.position.y*=U.kaki}else if(/^calf|^foot/.test(n))b.position.multiplyScalar(U.kaki);
  else if(/^spine|^neck|^head/.test(n))b.position.multiplyScalar(U.badan);
  else if(/^upperarm/.test(n))b.position.multiplyScalar(U.bahu);else if(/^lowerarm|^hand/.test(n))b.position.multiplyScalar(0.97);
  if(r.p<0)akar.add(b);else B[r.p].add(b);B.push(b);by[n]=B.length-1});
 // pinggul ikut naik lewat pelvis; jarak paha tetap
 akar.updateMatrixWorld(true);const J={};B.forEach(b=>J[b.name]=V().setFromMatrixPosition(b.matrixWorld));
 return{akar,B,by,J,inv:B.map(b=>b.matrixWorld.clone().invert())}}

/* ---------- pengumpul geometri ber-tulang ---------- */
class Geo{constructor(by){this.by=by;this.p=[];this.u=[];this.c=[];this.si=[];this.sw=[];this.i=[];this.jahit=[]}
 v(x,y,z,u,v,c,w){this.p.push(x,y,z);this.u.push(u,v);this.c.push(c.r,c.g,c.b);let t=0;for(let k=0;k<4;k++)t+=w[k]?w[k][1]:0;
  for(let k=0;k<4;k++){const q=w[k];this.si.push(q?this.by[q[0]]:0);this.sw.push(q?q[1]/t:0)}return this.p.length/3-1}
 // kisi titik P(i,j) → {x,y,z,u,v,c,w}; kolom terakhir = kolom pertama bila tutup
 kisi(ni,nj,P,tutup){const b=this.p.length/3;for(let i=0;i<=ni;i++)for(let j=0;j<=nj;j++){const q=P(i/ni,j/nj,i,j);this.v(q.x,q.y,q.z,q.u||0,q.v||0,q.c,q.w)}
  const W=nj+1,A=this.p;let luar=0;const cx=[0,0,0];for(let k=b*3;k<A.length;k++)cx[k%3]+=A[k];cx.forEach((_,k)=>cx[k]/=(ni+1)*W);
  const tri=[];for(let i=0;i<ni;i++){let mx=0,my=0,mz=0;for(let j=0;j<nj;j++){const o=(b+i*W+j)*3,o2=(b+(i+1)*W+j)*3;mx+=A[o]+A[o2];my+=A[o+1]+A[o2+1];mz+=A[o+2]+A[o2+2]}mx/=2*nj;my/=2*nj;mz/=2*nj;if(!tutup){mx=cx[0];my=cx[1];mz=cx[2]}
   for(let j=0;j<nj;j++){const a=b+i*W+j,d=a+W;tri.push(a,d,a+1,a+1,d,d+1);const ax=A[a*3],ay=A[a*3+1],az=A[a*3+2],ux=A[d*3]-ax,uy=A[d*3+1]-ay,uz=A[d*3+2]-az,vx=A[a*3+3]-ax,vy=A[a*3+4]-ay,vz=A[a*3+5]-az;
    luar+=(uy*vz-uz*vy)*(ax-mx)+(uz*vx-ux*vz)*(ay-my)+(ux*vy-uy*vx)*(az-mz)}
   if(tutup)this.jahit.push([b+i*W,b+i*W+nj])}
  if(tutup)this.jahit.push([b+ni*W,b+ni*W+nj]);
  for(let k=0;k<tri.length;k+=3)luar>=0?this.i.push(tri[k],tri[k+1],tri[k+2]):this.i.push(tri[k],tri[k+2],tri[k+1]);return this}
 // tabung sepanjang lintasan. st: [{p,r:[lebar,tebal],w,c}], depan = arah acuan
 tabung(st,seg=14,o={}){const n=st.length,T=st.map((s,i)=>{const a=st[Math.max(0,i-1)].p,b=st[Math.min(n-1,i+1)].p;return V().subVectors(b,a).normalize()});
  const ref=o.ref||V(0,0,1),fr=T.map((t,i)=>{const rf=typeof ref==='function'?ref(st[i].p,i):ref,z=rf.clone().addScaledVector(t,-rf.dot(t));if(z.lengthSq()<1e-8)z.set(1,0,0);z.normalize();return{x:V().crossVectors(t,z).normalize(),z}});
  const rows=[];if(o.t0)rows.push([0,0]);for(let i=0;i<n;i++)rows.push([i,1]);if(o.t1)rows.push([n-1,0]);
  const uv=o.uv||[0,0,1,1],pk=o.pk||1;
  return this.kisi(rows.length-1,seg,(_,f,ri)=>{const[i,k]=rows[ri],s=st[i],a=(f-0.5)*2*PI,F=fr[i],sa=Math.sin(a),ca=Math.cos(a),e=x=>Math.sign(x)*Math.pow(Math.abs(x),pk),rx=s.r[0]*k,rz=(s.r[1]===undefined?s.r[0]:s.r[1])*k,X=e(sa)*rx,Z=e(ca)*rz;
   return{x:s.p.x+F.x.x*X+F.z.x*Z,y:s.p.y+F.x.y*X+F.z.y*Z,z:s.p.z+F.x.z*X+F.z.z*Z,u:lerp(uv[0],uv[2],f),v:lerp(uv[1],uv[3],s.v===undefined?i/(n-1):s.v),c:typeof s.c==='function'?s.c(a):s.c,w:s.w}},true)}
 // bola lonjong; rot = Euler
 bola(p,r,c,w,o={}){const ni=o.ni||10,nj=o.nj||14,q=o.rot?new THREE.Quaternion().setFromEuler(new THREE.Euler(...o.rot)):null,t=V(),h=o.dari||0,h2=o.sampai===undefined?1:o.sampai;
  return this.kisi(ni,nj,(f,g)=>{const th=lerp(h,h2,f)*PI,a=(g-0.5)*2*PI;t.set(Math.sin(th)*Math.sin(a)*r[0],Math.cos(th)*r[1],Math.sin(th)*Math.cos(a)*r[2]);if(o.f)o.f(t,th,a);if(q)t.applyQuaternion(q);return{x:p.x+t.x,y:p.y+t.y,z:p.z+t.z,u:g,v:1-f,c:typeof c==='function'?c(t,th,a):c,w:typeof w==='function'?w(p.y+t.y,p.x+t.x):w}},true)}
 // tempel geometri three.js biasa
 pasang(geo,m,c,w){const g=geo.index?geo:geo,P=g.attributes.position,U=g.attributes.uv,b=this.p.length/3,t=V();for(let k=0;k<P.count;k++){t.fromBufferAttribute(P,k).applyMatrix4(m);this.v(t.x,t.y,t.z,U?U.getX(k):0,U?U.getY(k):0,c,w)}
  if(g.index)for(let k=0;k<g.index.count;k++)this.i.push(b+g.index.getX(k));else for(let k=0;k<P.count;k++)this.i.push(b+k);return this}
 jadi(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(this.si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(this.sw,4));g.setIndex(this.i);g.computeVertexNormals();
  const N=g.attributes.normal;this.jahit.forEach(([a,b])=>{const x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)});return g}}
const M4=(p,r=[0,0,0],s=[1,1,1])=>new THREE.Matrix4().compose(p,new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),V(...s));

/* ---------- bentuk kepala ---------- */
const W0=0.155;
const FORM=[ // rahang J, runcing dagu P, pipi K, panjang Y, dahi D
 {J:.72,P:2.15,K:.03,Y:1.0,D:1},{J:.86,P:2.35,K:.07,Y:.95,D:1},{J:.90,P:3.0,K:.00,Y:1.0,D:.99},{J:.66,P:2.0,K:.05,Y:1.0,D:1.04},{J:.74,P:2.2,K:-.01,Y:1.10,D:.98},{J:.62,P:1.95,K:.02,Y:1.04,D:1.01},{J:.92,P:2.4,K:.13,Y:.94,D:.98},{J:.82,P:2.7,K:-.04,Y:1.05,D:1}];
const HID=[ // tinggi batang, ujung, lebar ujung, naik, cuping
 {b:.004,t:.016,w:.15,up:.02,c:.004},{b:.011,t:.021,w:.13,up:0,c:.005},{b:.005,t:.024,w:.21,up:0,c:.009},{b:.017,t:.030,w:.13,up:-.02,c:.006},{b:.005,t:.020,w:.20,up:-.02,c:.014},{b:.001,t:.013,w:.20,up:.02,c:.010},{b:.007,t:.023,w:.14,up:.06,c:.005}];
function kepala(c,U,J){const F=FORM[c.wajah],s=k=>(c[k]-10)/10,hk=U.hk,H=0.172*hk*1.0,cy=J.head.y+0.150*hk-0.002,cz=J.head.z+0.006;
 const jw=clamp(F.J*(1+s('rahang')*0.17),.56,1.02),pk=F.K+s('pipi')*0.09,dl=F.Y+s('dagu')*0.10;
 const bulat=(v,n=2.25)=>Math.pow(Math.max(0,1-Math.pow(Math.abs(v),n)),1/2.05);
 const w=v=>W0*hk*bulat(v,v<0?F.P+.15:2.3)*lerp(1,jw,sm(-.02,-1.02,v))*(1+pk*gs(v+.38,.32))*(v>0?lerp(1,F.D,sm(0,.7,v)):1);
 const zf=v=>0.150*hk*bulat(v,2.5)*lerp(1,.93,sm(0,-1,v)),zb=v=>0.166*hk*bulat(v,2.3)*lerp(1,.40,sm(.05,-.95,v));
 const Y=v=>cy+v*H*(v<0?dl:1);
 // titik polos (tanpa hidung dll.) + jarak keluar g
 const polos=(a,v,g=0,out=V())=>{const sa=Math.sin(a),ca=Math.cos(a),k=1/Math.max(.25,Math.sqrt(1-v*v*.93)),W=w(v),Z=ca>0?zf(v):zb(v);out.set(sa*W,Y(v),cz+ca*Z);
  if(g){const ny=v*.95,nh=Math.sqrt(Math.max(0,1-ny*ny));out.x+=sa*nh*g;out.y+=ny*g;out.z+=ca*nh*g}return out};
 const N=HID[c.hidung],nb=1+s('hidungBesar')*.35,ny=-.30+s('hidungTinggi')*.07,my=-.56+s('mulutTinggi')*.06,ey=-.06+s('mataTinggi')*.09,ex=.415*(1+s('mataJarak')*.17);
 const tonjol=(X,Yy)=>{let z=0; // X,Yy dalam satuan W0*hk dari pusat muka
  z+=N.b*nb*gs(X,.10)*sm(ey+.12,ny+.12,Yy)*sm(ny-.10,ny+.06,Yy);
  z+=N.t*nb*Math.exp(-(X*X)/(N.w*N.w*nb)-((Yy-ny-N.up*.5)**2)/(Yy>ny?.030:.012));
  z+=N.c*nb*(gs(X-N.w*1.02*nb,.075)+gs(X+N.w*1.02*nb,.075))*gs(Yy-ny+.05,.075);
  z-=.0065*(Math.exp(-((Math.abs(X)-ex)**2)/.05-((Yy-ey)**2)/.035));z+=.003*Math.exp(-((Math.abs(X)-ex)**2)/.09-((Yy-ey-.30)**2)/.012);
  z+=.0045*Math.exp(-(X*X)/.035-((Yy-my)**2)/.007);z-=.003*Math.exp(-(X*X)/.03-((Yy-my+.13)**2)/.004);z+=.005*Math.exp(-(X*X)/.03-((Yy+.92*dl)**2)/.03);return z*hk};
 const muka=(a,v)=>{const p=polos(a,v),ca=Math.cos(a);if(ca>0)p.z+=tonjol(p.x/(W0*hk),(p.y-cy)/(W0*hk))*sm(0,.45,ca);return p};
 return{c,U,H,cy,cz,hk,w,zf,zb,Y,polos,muka,ex,ey,ny,my,dl,N,nb,unit:W0*hk,kepC:V(0,cy,cz),y0:Y(-1),y1:Y(1)}}
// u tekstur wajah: 80% lebar tekstur untuk bagian depan
const uMuka=a=>{const b=Math.abs(a),g=b<=1.2?.8*b/1.2:.8+.2*(b-1.2)/(PI-1.2);return .5+Math.sign(a)*g/2};

/* ---------- lukisan wajah ---------- */
const MATA=[ // w lebar, u kelopak atas, l bawah, t miring, p puncak(-1 dalam..1 luar), r iris, c lipatan
 {w:.205,u:.185,l:.120,t:.00,p:0,r:.142,c:.055},{w:.230,u:.140,l:.085,t:.03,p:.1,r:.124,c:.045},{w:.225,u:.215,l:.135,t:.01,p:0,r:.168,c:.05},{w:.225,u:.080,l:.048,t:.02,p:.15,r:.108,c:0},{w:.225,u:.115,l:.100,t:-.045,p:-.1,r:.130,c:.065},
 {w:.240,u:.150,l:.070,t:.085,p:.35,r:.126,c:.05},{w:.240,u:.100,l:.060,t:.055,p:-.25,r:.112,c:.035},{w:.225,u:.150,l:-.045,t:.0,p:0,r:.130,c:.05},{w:.205,u:.200,l:.145,t:-.03,p:-.15,r:.155,c:.045},{w:.230,u:.130,l:.110,t:-.02,p:.2,r:.132,c:.085}];
const BULUM=['','','',''];
function lukisWajah(cvs,K,tutup){const c=K.c,W=cvs.width,H=cvs.height,g=cvs.getContext('2d'),s=k=>(c[k]-10)/10,kl='#'+c.kulit,tua=t=>'#'+kulitTua(c.kulit,t);
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=kl;g.fillRect(0,0,W,H);
 const px=W/3,py=H*K.unit/(K.y1-K.y0),oy=H*(K.y1-K.cy)/(K.y1-K.y0);g.setTransform(px,0,0,-py,W/2,oy);g.lineCap='round';g.lineJoin='round';
 const rad=(x,y,r,c1,al,ry=r)=>{g.save();g.translate(x,y);g.scale(r,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,c1);q.addColorStop(1,c1+'00');g.globalAlpha=al;g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()};
 const L=(pts,lw,st,al=1)=>{g.save();g.globalAlpha=al;g.strokeStyle=st;g.lineWidth=lw;g.beginPath();g.moveTo(pts[0],pts[1]);if(pts.length===6)g.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);else if(pts.length===8)g.bezierCurveTo(...pts.slice(2));else g.lineTo(pts[2],pts[3]);g.stroke();g.restore()};
 const{ex,ey,ny,my}=K;
 // bayangan lembut: garis rambut, bawah dagu, rongga mata, sisi hidung
 rad(0,1.05,1.5,tua(.35),.35,.6);rad(0,-1.25*K.dl,1.2,tua(.5),.55,.42);[-1,1].forEach(q=>{rad(q*ex,ey+.05,.34,tua(.4),.28,.26);rad(q*1.45,-.2,.7,tua(.45),.30,1.0);rad(q*.60,-.42,.36,terang2(c.kulit),.30,.22)});
 rad(0,.42,.6,terang2(c.kulit),.32,.3);rad(0,ny+.12,.09,terang2(c.kulit),.5,.24);rad(0,ny-.10,.22,tua(.6),.5,.07);
 [-1,1].forEach(q=>{rad(q*K.N.w*.62*K.nb,ny-.075,.045,tua(1),.75,.028);rad(q*.12,ny+.10,.07,tua(.4),.22,.22)});rad(0,ny+.045,.075,'#ffffff',.30,.05);
 // rona pipi
 if(c.rona)[-1,1].forEach(q=>{const x=q*(ex+.13),y=ny-.05;if(c.rona===3){rad(x,y,.20,'#ff6f7d',.5,.13);for(let k=-1;k<2;k++)L([x+k*.07-.02,y-.035,x+k*.07+.03,y+.045],.014,'#e0566a',.7)}else rad(x,y,.27,'#f0596a',c.rona===2?.5:.27,.17)});
 // bintik, tahi lalat, plester
 if(c.bintik===1){[[.28,-.24],[.40,-.29],[.52,-.23],[.34,-.36],[.47,-.37],[.60,-.31],[.12,-.21]].forEach(([x,y],i)=>[-1,1].forEach(q=>rad(q*(x+(i%2?.015:0)*q),y,.021,tua(.95),.75)))}
 const tl=[0,0,[.50,-.42],[-(ex+.10),ey-.215],[.22,-.74]][c.bintik];if(tl){rad(tl[0],tl[1],.034,'#2c1610',1);rad(tl[0],tl[1],.026,'#2c1610',1)}
 if(c.bintik===5){g.save();g.translate(.0,ny+.06);g.rotate(-.12);g.fillStyle='#e8b98c';g.strokeStyle='#b9855a';g.lineWidth=.008;rr(g,-.20,-.055,.40,.11,.05);g.fill();g.stroke();g.fillStyle='#f6dcc0';g.fillRect(-.07,-.05,.14,.10);g.restore()}
 // jambang
 if(c.jambang){const w=col(c.alisWarna).lerp(col(c.kulit),.22),h='#'+w.getHexString();
  if(c.jambang===1||c.jambang===2){const t=c.jambang===1?.028:.075;[-1,1].forEach(q=>{g.fillStyle=h;g.beginPath();g.moveTo(q*.012,my+.145);g.quadraticCurveTo(q*.12,my+.15+t,q*(.25+t),my+.045);g.quadraticCurveTo(q*.13,my+.12-t*.2,q*.012,my+.12-t*.25);g.fill()})}
  if(c.jambang>=3){g.save();g.fillStyle=h;const n=c.jambang===4?2600:900;let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;g.globalAlpha=.62;
   for(let i=0;i<n;i++){const x=(R()*2-1)*(c.jambang===4?1.45:.34),y=c.jambang===4?-1.15+R()*1.2:-1.12+R()*.42;const tepi=c.jambang===4?-.55+Math.pow(Math.abs(x)/1.35,2.2)*.75:-.74;if(y>tepi||(Math.abs(x)<.30&&y>my-.10&&y<my+.02))continue;g.fillRect(x,y,.009,.035)}
   if(c.jambang===4)for(let i=0;i<260;i++){const x=(R()*2-1)*.27,y=my+.09+R()*.08;g.fillRect(x,y,.009,.03)}
   rad(0,-1.0,c.jambang===4?1.1:.36,h,.5,c.jambang===4?.50:.26);g.restore()}}
 // cat wajah
 if(c.cat===1||c.cat===2)[1].forEach(q=>{g.save();g.translate(q*(ex+.17),-.36);g.scale(.13,.13);g.fillStyle=c.cat===1?'#ffcf33':'#ff4f7b';g.strokeStyle=c.cat===1?'#b97d00':'#a81f48';g.lineWidth=.10;c.cat===1?bintang(g,0,0,1,.45,1):hati(g);g.fill();g.stroke();g.restore()});
 if(c.cat===3)[-1,1].forEach(q=>[0,1].forEach(k=>L([q*(ex-.05),-.30-k*.10,q*(ex+.30),-.24-k*.10],.045,'#1d3f8f',.9)));
 if(c.cat===4)[-1,1].forEach(q=>{g.save();g.translate(q*(ex+.12),-.34);g.rotate(q*.1);g.fillStyle='#e11d2e';g.fillRect(-.13,0,.26,.075);g.fillStyle='#fff';g.fillRect(-.13,-.075,.26,.075);g.restore()});
 if(c.cat===5)[-1,1].forEach(q=>[[0,0,.05],[.11,.05,.03],[-.09,-.07,.03],[.05,-.11,.024]].forEach(([x,y,r])=>{g.save();g.translate(q*(ex+.15+x),-.30+y);g.fillStyle='#fff3b8';bintang(g,0,0,r*1.6,r*.35,1,4);g.fill();g.restore()}));
 // mata
 const M=MATA[c.mata],kb=1+s('mataBesar')*.24,mir=M.t+s('mataMiring')*.10,gl='#24140f';
 [-1,1].forEach(q=>{g.save();g.translate(q*ex,ey);g.scale(q*kb,kb);g.rotate(mir);const w=M.w,u=M.u,l=M.l,p=M.p*w;
  const atas=(d=0)=>{g.bezierCurveTo(-w*.72+p*.4,u*1.22+d,w*.52+p*.6,u*1.36+d,w,.012)},bawah=()=>{g.bezierCurveTo(w*.62,-l*1.30,-w*.55,-l*1.34,-w,-.02)};
  if(tutup){L([-w,-.02,-w*.5,-l*.9-.045,w*.5,-l*.9-.045,w,.01],.034,gl);if(c.bulu)for(let k=0;k<3;k++)L([w*(.45+k*.25),-l*.55+k*.02,w*(.6+k*.3),-l*.9-.03+k*.03],.016,gl);g.restore();return}
  g.beginPath();g.moveTo(-w,-.02);atas();bawah();g.closePath();g.save();g.clip();
  const gw=g.createLinearGradient(0,u,0,-l);gw.addColorStop(0,'#c9cede');gw.addColorStop(.35,'#ffffff');gw.addColorStop(1,'#f3f1f4');g.fillStyle=gw;g.fillRect(-.4,-.4,.8,.8);
  const r=M.r,iy=(u-l)*.42+(c.mata===7?.03:0),ix=-.012,ir=c.iris;
  g.fillStyle='#'+gelap(ir,.68);g.beginPath();g.arc(ix,iy,r,0,7);g.fill();
  const gi=g.createLinearGradient(0,iy+r,0,iy-r);gi.addColorStop(0,'#'+gelap(ir,.55));gi.addColorStop(.45,'#'+ir);gi.addColorStop(1,'#'+terang(ir,.30));g.fillStyle=gi;g.beginPath();g.arc(ix,iy,r*.90,0,7);g.fill();
  g.save();g.globalAlpha=.30;g.strokeStyle='#'+terang(ir,.65);g.lineWidth=.006;for(let k=0;k<22;k++){const a=k/22*2*PI;g.beginPath();g.moveTo(ix+Math.cos(a)*r*.45,iy+Math.sin(a)*r*.45);g.lineTo(ix+Math.cos(a)*r*.82,iy+Math.sin(a)*r*.82);g.stroke()}g.restore();
  g.fillStyle='#120a08';if(c.pupil===1){g.fillStyle='#ffe27a';bintang(g,ix,iy,r*.58,r*.26,1);g.fill()}else if(c.pupil===2){g.save();g.translate(ix,iy);g.scale(r*.55,r*.55);g.fillStyle='#ff5d86';hati(g);g.fill();g.restore()}
  else{g.beginPath();g.arc(ix,iy,r*.46,0,7);g.fill();if(c.pupil===3){g.strokeStyle='#'+terang(ir,.7);g.lineWidth=r*.09;g.beginPath();g.arc(ix,iy,r*.62,0,7);g.stroke()}}
  rad(ix,iy-r*.62,r*.72,'#'+terang(ir,.75),.65,r*.36);
  const bs=g.createLinearGradient(0,u*1.05,0,u*.35);bs.addColorStop(0,'rgba(30,16,24,.55)');bs.addColorStop(1,'rgba(30,16,24,0)');g.fillStyle=bs;g.fillRect(-.4,-.4,.8,.8);
  // kilau: kedua mata menghadap cahaya yang sama
  g.fillStyle='#fff';g.beginPath();g.ellipse(ix-q*r*.34,iy+r*.38,r*.27,r*.31,0,0,7);g.fill();g.globalAlpha=.85;g.beginPath();g.arc(ix+q*r*.36,iy-r*.40,r*.13,0,7);g.fill();g.restore();
  // kelopak atas menebal ke luar
  g.fillStyle=gl;g.beginPath();g.moveTo(-w-.005,-.03);atas();const tb=[.026,.032,.046,.062][c.bulu];g.lineTo(w+.030,.030);g.bezierCurveTo(w*.60+p*.6,u*1.36+tb+.022,-w*.74+p*.4,u*1.22+tb,-w-.005,-.03);g.fill();
  if(c.bulu>1){const n=c.bulu===2?3:5;for(let k=0;k<n;k++){const t=k/(n-1),x=w*lerp(.98,.30,t)+p*.2,y=lerp(.03,u*.95,Math.sqrt(t))+.015,L2=lerp(.095,.06,t)*(c.bulu===3?1.15:1);g.beginPath();g.moveTo(x-.022,y+.014);g.quadraticCurveTo(x+L2*.6,y+L2*.25,x+L2,y+L2*lerp(.55,1.25,t));g.quadraticCurveTo(x+L2*.45,y-.005,x+.016,y-.018);g.fill()}}
  L([w*.98,.0,w*.55,-l*1.02-.004,-w*.35,-l*1.04-.004,-w*.6,-l*.78],.011,'#6b3b2c',.65);
  if(M.c)L([-w*.80,u*.55+M.c*.55,-w*.2+p*.5,u*1.12+M.c*1.5,w*.6+p*.4,u*1.15+M.c*1.35,w*1.06,.06+M.c*.7],.012,tua(1),.75);
  if(c.mata===7||c.mata===4)L([-w*.6,-l-.075,0,-l-.115,w*.65,-l-.065],.012,tua(.8),.5);g.restore()});
 // alis
 if(c.alis!==7){const A=[{l:.24,h:.045,a:.045,t:.0},{l:.25,h:.045,a:.008,t:0},{l:.25,h:.036,a:.085,t:0},{l:.26,h:.070,a:.04,t:0},{l:.24,h:.022,a:.055,t:0},{l:.26,h:.050,a:.035,t:.16},{l:.14,h:.055,a:.03,t:.03},0][c.alis],h=A.h*(1+s('alisTebal')*.55),y=ey+.335+M.u*.35+s('alisTinggi')*.10;
  [-1,1].forEach(q=>{g.save();g.translate(q*(ex+.01),y);g.scale(q,1);g.rotate(A.t+s('alisMiring')*.22);const l=A.l,a=A.a;g.fillStyle='#'+c.alisWarna;g.globalAlpha=.93;g.beginPath();g.moveTo(-l,-h*.35-a*.4);g.quadraticCurveTo(-l*1.02,h*.45-a*.4,-l*.85,h*.55-a*.3);g.quadraticCurveTo(l*.25,a*1.5+h*.65,l,-a*.55);g.quadraticCurveTo(l*.2,a*1.1-h*.55,-l,-h*.35-a*.4);g.fill();
   g.globalAlpha=.35;g.strokeStyle='#'+terang(c.alisWarna,.35);g.lineWidth=.006;for(let k=0;k<9;k++){const x=lerp(-l*.85,l*.6,k/8);g.beginPath();g.moveTo(x,a*.35-h*.2);g.lineTo(x+.035,a*.55+h*.35);g.stroke()}g.restore()})}
 // mulut
 {const w=.20*(1+s('mulutLebar')*.40),b='#'+c.bibir,bt='#'+gelap(c.bibir,.45),dalam='#5d1420';g.save();g.translate(0,my);
  const bibir=(n,up,lo)=>{ // n: lengkung sudut
   g.fillStyle=b;g.beginPath();g.moveTo(-w,n);g.bezierCurveTo(-w*.5,up*.9+n*.2,-w*.22,up*1.25,0,up*.72);g.bezierCurveTo(w*.22,up*1.25,w*.5,up*.9+n*.2,w,n);g.bezierCurveTo(w*.5,-lo*1.35,-w*.5,-lo*1.35,-w,n);g.fill();rad(0,-lo*.42,w*.42,'#ffffff',.38,lo*.35);L([-w,n,-w*.45,-n*.75,w*.45,-n*.75,w,n],.014,bt)};
  const sudut=n=>[-1,1].forEach(q=>rad(q*(w+.012),n+.004,.035,tua(1),.6));
  const buka=(n,d,gigi,lidah)=>{g.beginPath();g.moveTo(-w,n);g.quadraticCurveTo(0,n-.055,w,n);g.bezierCurveTo(w*.85,-d*1.25,-w*.85,-d*1.25,-w,n);g.closePath();g.save();g.fillStyle=dalam;g.fill();g.clip();if(lidah){g.fillStyle='#e0707b';g.beginPath();g.ellipse(0,-d*1.02,w*.55,d*.42,0,0,7);g.fill()}
   g.fillStyle='#fff';if(gigi===1){g.beginPath();g.moveTo(-w,n+.02);g.lineTo(w,n+.02);g.lineTo(w*.92,n-.045);g.quadraticCurveTo(0,n-.125,-w*.92,n-.045);g.fill()}else if(gigi===2){g.fillRect(-w,-d*2,w*2,d*2+n+.1);g.strokeStyle='#d5d3da';g.lineWidth=.006;for(let k=-3;k<4;k++){g.beginPath();g.moveTo(k*w*.25,.2);g.lineTo(k*w*.24,-.3);g.stroke()}}g.restore();
   g.strokeStyle=b;g.lineWidth=.030;g.beginPath();g.moveTo(-w,n);g.quadraticCurveTo(0,n-.055,w,n);g.bezierCurveTo(w*.85,-d*1.25,-w*.85,-d*1.25,-w,n);g.stroke();L([-w*1.04,n+.006,0,n-.055,w*1.04,n+.006],.012,bt,.8)};
  switch(c.mulut){case 0:bibir(.035,.050,.062);sudut(.035);break;case 1:buka(.045,.100,2);sudut(.045);break;case 2:buka(.050,.185,1,true);sudut(.05);break;
   case 3:g.scale(.62,.95);bibir(.012,.055,.065);break;case 4:g.rotate(.13);bibir(.03,.045,.055);rad(w+.03,.035,.05,tua(1),.7);break;case 5:bibir(.0,.045,.055);break;case 6:g.scale(.66,1);bibir(-.028,.070,.085);break;
   case 7:bibir(.035,.045,.055);g.fillStyle='#fff';g.strokeStyle='#cfc9cf';g.lineWidth=.006;[-1,1].forEach(q=>{rr(g,q*.031-.029,-.090,.058,.085,.016);g.fill();g.stroke()});sudut(.035)}
  g.restore()}
}
const terang2=h=>'#'+terang(h,.45);
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const bintang=(g,x,y,R,r,up=1,n=5)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=PI/2+i*PI/n,q=i%2?r:R;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q*up)}g.closePath()};
const hati=g=>{g.beginPath();g.moveTo(0,-.95);g.bezierCurveTo(-1.5,.1,-.75,1.15,0,.42);g.bezierCurveTo(.75,1.15,1.5,.1,0,-.95);g.closePath()};

/* ---------- kain: satu kanvas untuk badan (atas), lengan (tengah), bawahan (bawah) ---------- */
function motif(g,x,y,w,h,m,a,b,k=1){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#'+a;g.fillRect(x,y,w,h);const B='#'+b,u=w/16*k;g.fillStyle=B;g.strokeStyle=B;const nx=Math.ceil(w/u)+1,nyy=Math.ceil(h/u)+1;
 const petak=f=>{for(let j=0;j<nyy;j++)for(let i=0;i<nx;i++)f(x+i*u,y+j*u,i,j)};
 if(m===1)for(let j=0;j<nyy;j+=1)g.fillRect(x,y+j*u,w,u*.42);
 else if(m===2)for(let i=0;i<nx*2;i++)g.fillRect(x+i*u*.5,y,u*.14,h);
 else if(m===3){g.globalAlpha=.42;for(let i=0;i<nx;i++)g.fillRect(x+i*u,y,u*.5,h);for(let j=0;j<nyy;j++)g.fillRect(x,y+j*u,w,u*.5);g.globalAlpha=.8;for(let i=0;i<nx;i++)g.fillRect(x+i*u+u*.72,y,u*.05,h);for(let j=0;j<nyy;j++)g.fillRect(x,y+j*u+u*.72,w,u*.05)}
 else if(m===4)petak((X,Y,i,j)=>{g.beginPath();g.arc(X+(j%2?u*.5:0),Y+u*.5,u*.19,0,7);g.fill()});
 else if(m===5)petak((X,Y,i,j)=>{if((i+j)%2)return;bintang(g,X+u*.5,Y+u*.5,u*.40,u*.17,-1);g.fill()});
 else if(m===6)petak((X,Y,i,j)=>{if((i+j)%2)return;const cx=X+u*.5,cy=Y+u*.5;g.fillStyle=B;for(let k=0;k<5;k++){const t=k/5*2*PI+i;g.beginPath();g.ellipse(cx+Math.cos(t)*u*.22,cy+Math.sin(t)*u*.22,u*.19,u*.14,t,0,7);g.fill()}g.fillStyle='#ffd257';g.beginPath();g.arc(cx,cy,u*.11,0,7);g.fill()});
 else if(m===7)petak((X,Y,i,j)=>{const cx=X+u*.5,cy=Y+u*.5;for(let k=0;k<4;k++){const t=PI/4+k*PI/2;g.fillStyle=B;g.beginPath();g.ellipse(cx+Math.cos(t)*u*.33,cy+Math.sin(t)*u*.33,u*.30,u*.16,t,0,7);g.fill();g.fillStyle='#'+a;g.beginPath();g.arc(cx+Math.cos(t)*u*.33,cy+Math.sin(t)*u*.33,u*.045,0,7);g.fill()}g.fillStyle=B;g.fillRect(cx-u*.05,cy-u*.05,u*.1,u*.1)});
 else if(m===8){g.lineWidth=u*.16;for(let i=-nyy;i<nx+nyy;i++){g.beginPath();for(let t=0;t<=h*1.05;t+=u*.25){const X=x+i*u*1.1+t*.8+Math.sin(t/u*3.1)*u*.20,Y=y+t;t?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();for(let t=0;t<h;t+=u){g.beginPath();g.arc(x+i*u*1.1+t*.8+u*.55,y+t,u*.10,0,7);g.fill()}}}
 else if(m===9)for(let j=0;j<nyy;j++)for(let i=-1;i<nx/2+1;i++){const X=x+i*u*2+(j%2?u:0),Y=y+j*u;[[.52,1],[.38,0],[.24,1]].forEach(([r,q])=>{g.fillStyle=q?B:'#'+a;[-1,0,1].forEach(d=>{g.beginPath();g.arc(X+d*u*.55,Y+u*.5-(d?0:u*.18),u*r*(d?.8:1),PI,2*PI);g.fill()})})}
 else if(m===10){let r=11;const R=()=>(r=(r*16807)%2147483647)/2147483647;[b,gelap(a,.35),gelap(b,.45)].forEach(q=>{g.fillStyle='#'+q;for(let i=0;i<26;i++){const X=x+R()*w,Y=y+R()*h;g.beginPath();for(let k=0;k<8;k++){const t=k/8*2*PI,e=u*(.35+R()*.55);g[k?'lineTo':'moveTo'](X+Math.cos(t)*e*1.4,Y+Math.sin(t)*e)}g.fill()}})}
 else if(m===11){const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(.1,'#'+a);q.addColorStop(.9,B);g.fillStyle=q;g.fillRect(x,y,w,h)}
 g.restore()}
const kontras=h=>{const q=col(h);return q.r*.3+q.g*.59+q.b*.11>.62?'10335f':'ffffff'};
function lukisKain(cvs,c){const g=cvs.getContext('2d'),W=cvs.width,z=W/1024;g.setTransform(z,0,0,z,0,0);const a1=c.atas1,a2=c.atas2,T=c.atas,b1=c.bawah1;
 const mo=T===8&&!c.motif?7:c.motif; // batik selalu bermotif
 // badan: 1024×512, tengah depan di x=512; lengan: 1024×256; bawahan: 1024×256
 const lenganBeda=T===5;motif(g,0,0,1024,512,mo,a1,a2);motif(g,0,512,1024,256,lenganBeda?0:mo,lenganBeda?a2:a1,lenganBeda?a1:a2,1);
 const teduh=(x,y,w,h,c1,al)=>{const q=g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,c1+'0)');q.addColorStop(.5,c1+al+')');q.addColorStop(1,c1+'0)');g.fillStyle=q;g.fillRect(x,y,w,h)};
 const lipatan=(x0,y0,w,h,n,al)=>{let r=5;const R=()=>(r=(r*16807)%2147483647)/2147483647;g.save();g.beginPath();g.rect(x0,y0,w,h);g.clip();for(let i=0;i<n;i++){const x=x0+R()*w,y=y0+R()*h,l=30+R()*80,k=R()<.5;g.strokeStyle=k?`rgba(0,0,0,${al})`:`rgba(255,255,255,${al*.8})`;g.lineWidth=5+R()*9;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+R()*30-15,y+l*.5,x+R()*60-30,y+l);g.stroke()}g.restore()};
 lipatan(0,250,1024,262,16,.045);lipatan(0,512,1024,256,16,.05);
 [230,794].forEach(x=>teduh(x-60,0,120,512,'rgba(0,0,0,',.16));
 const tepi=(y,h,w)=>{g.fillStyle=w;g.fillRect(0,y,1024,h);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y-3,1024,3)};
 const jahit=(y,al=.4)=>{g.strokeStyle=`rgba(255,255,255,${al})`;g.setLineDash([7,5]);g.lineWidth=2;g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke();g.setLineDash([])};
 const kancing=(x,y0,y1,n,w)=>{for(let i=0;i<n;i++){const y=lerp(y0,y1,i/(n-1));g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.arc(x+1,y+2,7.5,0,7);g.fill();g.fillStyle=w;g.beginPath();g.arc(x,y,7,0,7);g.fill();g.fillStyle='rgba(0,0,0,.35)';[-2,2].forEach(d=>g.fillRect(x+d-1,y-1,2,2))}};
 const gar=(x,y0,y1,al=.28)=>{g.fillStyle=`rgba(0,0,0,${al})`;g.fillRect(x,y0,3,y1-y0)};
 if(T===0||T===1||T===9){tepi(494,18,'rgba(0,0,0,.10)');jahit(490)}
 if(T===2||T===8){gar(487,70,512);gar(534,70,512);kancing(512,120,470,6,T===8?'#2a1d14':'#f7f7f7');g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=3;g.strokeRect(610,170,70,78);g.fillStyle='rgba(0,0,0,.14)';g.fillRect(610,170,70,14);tepi(738,30,T===8?'#'+gelap(a1,.25):'rgba(0,0,0,.10)')}
 if(T===3){gar(490,70,235);gar(531,70,235);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(490,235,44,3);kancing(512,120,215,3,'#ffffff');tepi(494,18,'#'+a2);tepi(738,30,'#'+a2)}
 if(T===4){g.strokeStyle='rgba(0,0,0,.30)';g.lineWidth=5;g.beginPath();g.moveTo(400,470);g.lineTo(438,340);g.lineTo(586,340);g.lineTo(624,470);g.stroke();g.fillStyle='rgba(0,0,0,.07)';g.fill();for(let x=0;x<1024;x+=12){g.fillStyle='rgba(0,0,0,.14)';g.fillRect(x,470,5,42);g.fillRect(x,732,5,36)}}
 if(T===5){g.fillStyle='#ffffff';g.fillRect(468,0,88,470);g.fillStyle='rgba(0,0,0,.10)';g.fillRect(468,0,10,470);g.fillRect(546,0,10,470);kancing(456,140,440,5,'#f4d27a');[a2,a1,a2].forEach((q,i)=>{g.fillStyle='#'+q;g.fillRect(0,466+i*16,1024,16);g.fillRect(0,726+i*14,1024,14)});g.font='900 92px Nunito,sans-serif';g.textAlign='center';g.fillStyle='#'+a2;g.strokeStyle='#'+gelap(a1,.5);g.lineWidth=7;g.strokeText('P',640,250);g.fillText('P',640,250);[-1,1].forEach(q=>{g.strokeStyle='#'+a2;g.lineWidth=8;g.beginPath();g.moveTo(512+q*110,400);g.lineTo(512+q*150,330);g.stroke()})}
 if(T===6){g.fillStyle='#'+a2;[215,785].forEach(x=>{g.fillRect(x,0,10,512);g.fillRect(x+18,0,4,512)});tepi(500,12,'#'+a2);tepi(744,24,'#'+a2);g.globalAlpha=.06;g.fillStyle='#000';for(let y=0;y<768;y+=8)g.fillRect(0,y,1024,3);g.globalAlpha=1;
  g.font='900 190px Nunito,sans-serif';g.textAlign='center';g.fillStyle='#'+a2;[0,1024].forEach(x=>g.fillText('7',x,330))}
 if(T===7){gar(511,40,200);kancing(512,80,190,4,'#f3e3b0');g.fillStyle='#'+a2;g.globalAlpha=.9;for(let x=0;x<1024;x+=32){g.beginPath();g.arc(x+16,498,12,0,7);g.fill();g.beginPath();g.arc(x+16,752,11,0,7);g.fill()}g.fillRect(0,478,1024,5);g.globalAlpha=1}
 // gambar dada
 if(c.gambar&&T!==5){const k='#'+(mo?kontras(a1):(a2===a1?kontras(a1):a2)),y=T===4?245:T===6?215:240;g.save();g.translate(512,y);g.fillStyle=k;g.strokeStyle='#'+gelap(a1,.45);g.lineWidth=5;g.lineJoin='round';
  if(T===2||T===3||T===7||T===8){g.translate(112,-30);g.scale(.45,.45)}
  switch(c.gambar){case 1:bintang(g,0,0,72,31,-1);g.stroke();g.fill();break;case 2:g.scale(60,-60);g.lineWidth=.08;hati(g);g.stroke();g.fill();break;case 3:g.font='900 175px Nunito,sans-serif';g.textAlign='center';g.strokeText('7',0,62);g.fillText('7',0,62);break;
   case 4:g.beginPath();[[14,-82],[-46,12],[-6,12],[-20,82],[48,-22],[8,-22],[30,-82]].forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.stroke();g.fill();break;
   case 5:g.beginPath();g.moveTo(-60,-70);g.lineTo(-24,-42);g.quadraticCurveTo(0,-50,24,-42);g.lineTo(60,-70);g.quadraticCurveTo(74,0,50,38);g.quadraticCurveTo(0,78,-50,38);g.quadraticCurveTo(-74,0,-60,-70);g.stroke();g.fill();g.fillStyle='#'+gelap(a1,.5);[-26,26].forEach(x=>{g.beginPath();g.ellipse(x,-4,8,12,0,0,7);g.fill()});g.beginPath();g.moveTo(-8,16);g.lineTo(8,16);g.lineTo(0,25);g.fill();g.lineWidth=4;[-1,1].forEach(q=>[0,1].forEach(i=>{g.beginPath();g.moveTo(q*30,18+i*10);g.lineTo(q*68,12+i*16);g.stroke()}));break;
   case 6:g.beginPath();g.moveTo(0,-88);g.lineTo(66,-62);g.lineTo(66,4);g.quadraticCurveTo(58,58,0,88);g.quadraticCurveTo(-58,58,-66,4);g.lineTo(-66,-62);g.closePath();g.fillStyle='#10335f';g.fill();g.strokeStyle='#d9a521';g.lineWidth=9;g.stroke();g.fillStyle='#ffd23f';bintang(g,0,-14,40,17,-1);g.fill();g.fillStyle='#fff';g.font='900 17px Nunito,sans-serif';g.textAlign='center';g.fillText('PILAR MAS',0,50);break;
   case 7:g.lineWidth=13;g.strokeStyle=k;[-34,0,34].forEach(y0=>{g.beginPath();for(let x=-84;x<=84;x+=6)g[x>-84?'lineTo':'moveTo'](x,y0+Math.sin(x/17)*13);g.stroke()})}
  g.restore()}
 // bawahan
 const B=c.bawah;if(B===7){motif(g,0,768,1024,256,3,b1,terang(b1,.55),2.2);g.fillStyle='#'+gelap(b1,.35);g.fillRect(400,768,224,256);for(let i=0;i<6;i++){g.fillStyle='#'+terang(b1,.5);g.fillRect(410+i*38,768,5,256)}}
 else motif(g,0,768,1024,256,0,b1,b1);
 if(B===0){let r=9;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<5200;i++){g.fillStyle=R()<.5?'rgba(255,255,255,.10)':'rgba(0,0,0,.10)';g.fillRect(R()*1024,768+R()*256,2,5)}[256,768].forEach(x=>{const q=g.createRadialGradient(x,850,5,x,850,120);q.addColorStop(0,'rgba(255,255,255,.28)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x-130,768,260,256)});g.strokeStyle='#d99a45';g.setLineDash([8,5]);g.lineWidth=2.5;[1006,40].forEach(x=>{g.beginPath();g.moveTo(x,768);g.lineTo(x,1024);g.stroke()});g.beginPath();g.moveTo(0,1008);g.lineTo(1024,1008);g.stroke();g.setLineDash([])}
 if(B===1||B===2){g.fillStyle='#ffffff';g.globalAlpha=.9;[0,1012].forEach(x=>g.fillRect(x,768,12,256));g.globalAlpha=1}
 if(B!==0&&B!==7&&B!==5)lipatan(0,768,1024,256,18,.055);
 if(B===2)for(let x=0;x<1024;x+=12){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,996,5,28)}
 if(B===5||B===6){for(let x=0;x<1024;x+=B===5?64:128){const q=g.createLinearGradient(x,0,x+(B===5?64:128),0);q.addColorStop(0,'rgba(0,0,0,.30)');q.addColorStop(.35,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(255,255,255,.12)');g.fillStyle=q;g.fillRect(x,768,B===5?64:128,256)}}
}
const SERAT=(()=>{let t=null;return()=>t||(t=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle='#d8d8d8';g.fillRect(0,0,256,128);let r=3;const R=()=>(r=(r*16807)%2147483647)/2147483647;
 for(let i=0;i<420;i++){const v=R()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${R()*.13})`;g.fillRect(R()*256,0,1+R()*3,128)}const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'rgba(0,0,0,.10)');q.addColorStop(.28,'rgba(255,255,255,.26)');q.addColorStop(.45,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(0,0,0,.10)');g.fillStyle=q;g.fillRect(0,0,256,128);
 const x=new THREE.CanvasTexture(c);x.wrapS=x.wrapT=THREE.RepeatWrapping;return x})())})();

/* ---------- rambut ---------- */
const HB=[['head',1]];
function buatRambut(G,K,U,J,pakaiTopi){const c=K.c,hk=K.hk,h1=col(c.rambutWarna),h2=col(c.rambutUjung),akar=h1.clone().multiplyScalar(.86),id=c.rambut;
 const wr=t=>{const q=akar.clone().lerp(h1,sm(0,.3,t));return q.lerp(h2,sm(.45,1,t))};
 // berat tulang untuk rambut panjang: bawah bahu ikut punggung
 const bw=y=>{const t=sm(J.neck_01.y+.05,J.spine_02.y+.02,y)*.85;return t>0.001?[['head',1-t],['spine_02',t]]:HB};
 let ac=17;const R=()=>(ac=(ac*16807)%2147483647)/2147483647;
 // tudung dasar mengikuti kepala; hl = garis rambut, vol = tebal
 const HL=[[0,.60],[.55,.52],[.95,.34],[1.22,.02],[1.40,-.22],[1.60,-.02],[1.95,-.14],[2.4,-.55],[PI,-.62]];
 const tudung=(vol,o={})=>{const hl=o.hl||HL;G.kisi(o.ni||16,o.nj||64,(f,g)=>{const a=(g-.5)*2*PI,e=spl(hl,Math.abs(a)),v=Math.cos(lerp(0,Math.acos(clamp(e,-1,1)),f)),gl=1+(o.alur===undefined?.10:o.alur)*Math.sin(a*26+Math.sin(a*7)*2)*sm(.1,.5,f);
   const vv=typeof vol==='function'?vol(a,f):vol,p=K.polos(a,v,(.005+vv*Math.pow(Math.sin(Math.min(1,(1-f)*1.6+.02)*PI/2),.7))*gl*hk);return{x:p.x,y:p.y,z:p.z,u:g*6,v:1-f*.9,c:o.c?o.c(f,a):wr(f*.45),w:HB}},true)};
 // helai: pita lengkung bertebal lensa sepanjang titik-titik P(t)
 const helai=(P,w,o={})=>{const n=o.n||8,st=[],tb=o.t||.38;for(let i=0;i<=n;i++){const t=i/n,p=P(t),pr=o.pr?o.pr(t):Math.pow(Math.sin(PI*clamp(.05+t*.95)),.62)*(t>.98?.02:1);st.push({p,r:[w*hk*pr,w*hk*pr*tb],c:wr(lerp(o.c0===undefined?.15:o.c0,o.c1===undefined?1:o.c1,t)),w:o.w||bw(p.y),v:1-t})}
  const pusat=V(0,K.cy,K.cz);G.tabung(st,o.seg||8,{ref:p=>V(p.x,Math.max(0,(p.y-K.cy)*.8),p.z-K.cz),uv:[R()*3,0,R()*3+3,1]})};
 // helai yang menempel kepala dari (a0,v0) ke (a1,v1)
 const tempel=(a0,v0,a1,v1,w,o={})=>helai(t=>K.polos(lerp(a0,a1,o.e?Math.pow(t,o.e):t),lerp(v0,v1,t),(o.g===undefined?.014:o.g)*hk*(1+Math.sin(t*PI)*(o.naik||.9))+(o.ujung||0)*t*t*hk),w,o);
 const poni=(n,a0,a1,v0,v1,w,o={})=>{for(let i=0;i<n;i++){const f=n>1?i/(n-1):.5,a=lerp(a0,a1,f);tempel(a*(o.kumpul===undefined?.55:o.kumpul)+(o.geserAkar||0),v0,a+(o.sapu||0),(typeof v1==='function'?v1(a):v1)+(R()-.5)*(o.acak===undefined?.08:o.acak),w*(.9+R()*.25),o)}};
 // tirai rambut jatuh dari kepala sampai panjang y1
 const tirai=(n,a0,a1,y1,w,o={})=>{for(let i=0;i<n;i++){const a=lerp(a0,a1,n>1?i/(n-1):.5),sa=Math.sin(a),ca=Math.cos(a),pj=y1+(R()-.5)*.025+(o.lengkung||0)*Math.abs(sa);
   const dasar=K.polos(a,-.05,.020*hk);helai(t=>{if(t<.34)return K.polos(a,lerp(.55,-.05,t/.34),(.012+.014*t)*hk);const s=(t-.34)/.66,y=lerp(dasar.y,pj,s),kr=1+(o.lebar||0)*Math.sin(s*PI*.8)-(o.masuk||0)*s*s;
    const om=(o.ombak||0)*Math.sin(s*PI*2*(o.gel||1.6)+i*.9)*sm(0,.25,s);let x=dasar.x*kr+om*ca+(o.depan&&ca>-.2?0:0),z=lerp(dasar.z,K.cz+ca*.115-(ca<0?.012:0)+(o.depan||0)*sm(.2,.7,s),sm(.1,.8,s))+om*.6;
    // jangan menembus bahu & punggung
    const bh=sm(J.neck_01.y+.03,J.neck_01.y-.05,y);if(bh>0){const minz=.082+U.tebal*.02;if(ca<.25)z=Math.min(z,lerp(z,-minz,bh*sm(.25,-.2,ca)));else z=Math.max(z,lerp(z,minz,bh))}return V(x,y,z)},w*(.9+R()*.25),Object.assign({n:12,seg:8,pr:t=>(o.rata?Math.pow(Math.sin(PI*clamp(.2+t*.72)),.4)*(t>.985?.55:1):Math.pow(Math.sin(PI*clamp(.2+t*.8)),.5)*(t>.985?.03:1))},o.h||{}))}};
 const gumpal=(p,r,o={})=>G.bola(p,Array.isArray(r)?r:[r,r,r],(t,th)=>wr(o.k===undefined?.3+th/PI*.3:o.k),o.w||bw,{ni:o.ni||10,nj:o.nj||16,rot:o.rot,f:o.f});
 const ikat=(p,r,q,rot)=>G.pasang(new THREE.TorusGeometry(r,r*.32,8,18),M4(p,rot||[PI/2,0,0]),q||col(c.atas1),HB);
 const T=(a,v,g)=>K.polos(a,v,g*hk);
 const kuncir=(p0,arah,pj,w,n,o={})=>{for(let i=0;i<n;i++){const t0=i/n*2*PI,ox=Math.cos(t0)*w*.55,oz=Math.sin(t0)*w*.55;helai(t=>{const s=t*pj,y=p0.y+arah.y*Math.sin(t*PI*.5)*.5*pj*(1-t)-s*s/pj*(o.jatuh||.95)-s*.12;return V(p0.x+arah.x*Math.sin(t*PI*.55)*pj*.42+ox*Math.sin(clamp(t*1.25)*PI)+(o.ombak||0)*Math.sin(t*9+i),y,p0.z+arah.z*Math.sin(t*PI*.55)*pj*.42+oz*Math.sin(clamp(t*1.25)*PI))},w*.75/hk,{n:10,w:o.w||HB,t:.7})}};
 switch(id){
 case 0:tudung(.0015,{alur:0,c:()=>col(c.kulit).lerp(h1,.62)});break;
 case 1:tudung(.010,{alur:.05});poni(9,-.62,.62,.80,.56,.036,{g:.008,naik:.3,kumpul:.9,acak:.03,c1:.5});break;
 case 2:tudung((a,f)=>.024+.010*Math.sin(a+.6)*sm(1,.2,f));poni(6,.10,-.98,.92,a=>.36+a*.10,.066,{geserAkar:.42,kumpul:.3,naik:1.2,c1:.7});poni(3,.55,1.0,.86,.36,.055,{kumpul:.75,c1:.7});[-1,1].forEach(q=>tempel(q*1.12,.35,q*1.30,-.22,.035,{g:.007,naik:.5,c1:.6}));break;
 case 3:tudung(.020);for(let i=0;i<34;i++){const a=(R()-.5)*2*PI,v=.25+R()*.72,b=T(a,v,.012),d=b.clone().sub(V(0,K.cy-.02,K.cz-.01)).normalize();d.y+=.45;d.z+=.18*Math.cos(a);d.normalize();const L=(.070+R()*.030)*hk;helai(t=>b.clone().addScaledVector(d,t*L).add(V(0,-t*t*.006,0)),.030,{n:5,t:.75,w:HB,pr:t=>(1-t*.96)*1.0,c0:.3})}poni(6,-.75,.75,.72,.46,.045,{ujung:.028,kumpul:.8,c1:.8});break;
 case 4:tudung((a,f)=>.012+.022*sm(.55,.05,f),{alur:.06,c:(f)=>f>.62?wr(.1).lerp(col(c.kulit),.28*sm(.62,.8,f)):wr(f*.4)});for(let i=0;i<9;i++){const f=i/8,x=lerp(-.72,.72,f);helai(t=>{const b=T(x*(1-t*.25),lerp(.58,.93,t),.010);return b.add(V(.010*Math.sin(f*7),Math.sin(t*PI*.80)*.075*hk*(1-Math.abs(f-.5)*.5),Math.sin(t*PI)*.040*hk-.02*t))},.052,{n:9,t:.55,w:HB,c0:.45,c1:.75,pr:t=>Math.pow(Math.sin(PI*clamp(.22+t*.7)),.5)})}break;
 case 5:tudung(.030,{alur:.05,hl:[[0,.62],[.9,.45],[1.35,.0],[2,-.12],[PI,-.35]]});poni(17,-1.45,1.45,.92,a=>.20-.06*Math.abs(a),.056,{naik:1.1,g:.019,acak:.02,kumpul:.62,c1:.6});for(let i=0;i<13;i++){const a=lerp(1.5,2*PI-1.5,i/12);tempel(a,.62,a,-.30,.062,{g:.018,naik:.8,c1:.6})}break;
 case 6:tudung(.022);for(let i=0;i<96;i++){const y=1-(i+.5)/96*1.36,a=i*2.39996,v=clamp(y,-.42,.97),A=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(A)<1.25&&v<spl(HL,Math.abs(A))-.06)continue;const p=T(A,v,.020),r=(.026+R()*.012)*hk;gumpal(p,r,{ni:6,nj:9,k:.2+R()*.5,w:HB,f:(t,th,b)=>{t.multiplyScalar(1+.16*Math.sin(th*6+b*2))}})}break;
 case 7:G.bola(V(0,K.cy+.045*hk,K.cz-.022*hk),[.215*hk,.205*hk,.200*hk],(t,th)=>wr(.18+.25*th/PI),HB,{ni:26,nj:44,f:(t,th,a)=>{const m=.965+.05*Math.sin(a*11+th*4)*Math.sin(th*13+a*3);t.multiplyScalar(m);const X=t.x/(.155*hk),Y=(t.y+.045*hk)/(.155*hk);const muka=t.z>0?sm(1.02,.80,Math.hypot(X*.98,(Y+.32)*.86)):0;t.z=lerp(t.z,-.02,muka);if(muka>0){t.y+=muka*.05}if(Y<-.55)t.multiplyScalar(1-.25*sm(-.55,-1,Y))}});poni(11,-.95,.95,.80,.50,.05,{g:.010,naik:.6,kumpul:.9,c1:.4});break;
 case 8:tudung(.026);tirai(13,1.25,2*PI-1.25,J.neck_01.y-.012,.066,{masuk:-.14,ombak:.007,acak:.1});poni(4,.12,1.02,.90,a=>.50-.55*Math.abs(a),.062,{kumpul:.35,naik:1.3,ujung:.012,geserAkar:.05});poni(5,-.10,-1.05,.90,a=>.46-.52*Math.abs(a),.062,{kumpul:.35,naik:1.3,ujung:.012,geserAkar:-.05});break;
 case 9:tudung(.0025,{alur:0,c:()=>col(c.kulit).lerp(h1,.38)});for(let i=0;i<15;i++){const f=i/14,a=f<.5?0:PI,v=f<.5?lerp(.52,.99,f*2):lerp(.99,-.25,(f-.5)*2),b=T(a,v,.0),d=b.clone().sub(V(0,K.cy-.03,K.cz)).normalize(),L=(.080+.045*Math.sin(f*PI))*hk;d.x=0;for(const q of[-.011,.011])helai(t=>b.clone().add(V(q*(1-t*.7),0,0)).addScaledVector(d,t*L).add(V(0,0,-t*t*.022)),.032,{n:5,t:.55,w:HB,pr:t=>1-t*.93,c0:.35})}break;
 case 10:tudung(.028);tirai(16,1.02,2*PI-1.02,K.Y(-1)+.012,.066,{lebar:.13,masuk:.10,rata:1,h:{n:10}});poni(12,-.95,.95,.90,a=>.19-.10*Math.abs(a),.056,{kumpul:.55,naik:1.1,acak:.03,c1:.55});break;
 case 11:tudung(.027);tirai(19,1.05,2*PI-1.05,J.spine_01.y+.05,.066,{lebar:.05,masuk:-.05,rata:1});[-1,1].forEach(q=>tirai(2,q*.98,q*1.16,J.spine_02.y+.0,.046,{depan:.05}));poni(12,-.90,.90,.90,a=>.17-.10*Math.abs(a),.056,{kumpul:.55,naik:1.1,acak:.03,c1:.5});break;
 case 12:tudung(.032);tirai(18,1.05,2*PI-1.05,J.spine_01.y+.045,.074,{lebar:.13,masuk:-.12,ombak:.017,gel:1.7});[-1,1].forEach(q=>tirai(3,q*.92,q*1.18,J.spine_02.y-.03,.054,{depan:.05,ombak:.014}));poni(5,.14,1.04,.92,a=>.52-.56*Math.abs(a),.062,{kumpul:.25,naik:1.5,ujung:.016,geserAkar:.10});poni(6,.0,-1.04,.92,a=>.48-.52*Math.abs(a),.062,{kumpul:.2,naik:1.5,ujung:.016,geserAkar:.10});break;
 case 13:tudung(.018);{const p=T(PI,.62,.030);ikat(p,.030*hk,null,[.9,0,0]);kuncir(p.clone().add(V(0,.005,-.012)),V(0,.9,-.55),.36,.052,9,{w:null,ombak:.004})}poni(6,-.15,-.98,.90,a=>.22+a*.16,.056,{kumpul:.3,naik:1.0});poni(4,.05,.98,.90,a=>.22-a*.16,.056,{kumpul:.3,naik:1.0});[-1,1].forEach(q=>tempel(q*1.05,.40,q*1.18,-.62,.028,{g:.012,ujung:.010}));break;
 case 14:tudung(.020);[-1,1].forEach(q=>{const p=T(q*1.95,.30,.028);ikat(p,.027*hk,null,[0,q*1.1,PI/2]);kuncir(p.clone().add(V(q*.012,0,-.004)),V(q*.95,.75,-.15),.30,.050,8,{ombak:.004})});poni(12,-.92,.92,.90,a=>.19-.09*Math.abs(a),.055,{kumpul:.55,naik:1.0,acak:.04,c1:.6});break;
 case 15:tudung(.018);{const p=T(PI,.88,.052);gumpal(p,[.066*hk,.058*hk,.064*hk],{ni:16,nj:26,w:HB,f:(t,th,a)=>t.multiplyScalar(1+.07*Math.sin(a*5+th*7))});ikat(T(PI,.86,.012),.046*hk,null,[.35,0,0])}poni(4,.10,.98,.92,.24,.056,{kumpul:.3,naik:1.0});poni(5,-.05,-.98,.92,.24,.056,{kumpul:.3,naik:1.0});[-1,1].forEach(q=>tempel(q*1.05,.36,q*1.16,-.55,.024,{g:.010,ujung:.012}));break;
 case 16:tudung(.019);[-1,1].forEach(q=>{const p0=T(q*1.72,-.12,.010),n=14;for(let i=0;i<n;i++){const t=i/(n-1),y=lerp(p0.y,J.spine_02.y-.055,t),z=lerp(p0.z,.092+U.tebal*.02,sm(.10,.6,t)),x=lerp(p0.x,q*.088,sm(.05,.75,t)),r=lerp(.030,.020,t)*hk;[-1,1].forEach(k=>gumpal(V(x+k*r*.42,y-(k>0?r*.35:0),z),[r*.86,r*.95,r*.78],{ni:7,nj:10,k:.2+t*.7,rot:[0,0,k*.65]}))}
   const e=V(q*.088,J.spine_02.y-.085,.094+U.tebal*.02);G.pasang(new THREE.TorusGeometry(.014,.006,6,12),M4(e,[PI/2,0,0]),col(c.atas1),bw(e.y));for(let k=0;k<3;k++)helai(t=>V(e.x+(k-1)*.010*t,e.y-t*.040,e.z),.016,{n:4,c0:.8})});poni(5,.04,.98,.92,.20,.056,{kumpul:.25,naik:1.0});poni(5,-.04,-.98,.92,.20,.056,{kumpul:.25,naik:1.0});break;
 case 17:tudung(.019);[-1,1].forEach(q=>{const p=T(q*1.55,.86,.040);gumpal(p,[.056*hk,.052*hk,.056*hk],{ni:14,nj:22,w:HB,f:(t,th,a)=>t.multiplyScalar(1+.08*Math.sin(a*5+th*7))});ikat(T(q*1.55,.84,.006),.036*hk,null,[PI/2,q*-.7,0])});poni(12,-.92,.92,.90,a=>.20-.10*Math.abs(a),.055,{kumpul:.55,naik:1.0,acak:.04,c1:.6});[-1,1].forEach(q=>tempel(q*1.04,.36,q*1.16,-.66,.028,{g:.011,ujung:.010}));break}
 // rambut di bawah topi dimampatkan supaya tidak menembus
 if(pakaiTopi){const P=G.p,t=pakaiTopi,C=K.kepC;for(let i=G._r0||0;i<P.length;i+=3){const y=P[i+1],f=sm(t.y-.035*hk,t.y+.015*hk,y);if(f<=0)continue;const x=P[i]-C.x,yy=y-C.y,z=P[i+2]-C.z,l=Math.hypot(x,yy,z),mx=t.r*hk;if(l>mx){const k=lerp(1,mx/l,f);P[i]=C.x+x*k;P[i+1]=C.y+yy*k;P[i+2]=C.z+z*k}}}}

/* ---------- hijab ---------- */
function buatHijab(G,K,U,J){const c=K.c,hk=K.hk,id=c.rambut-18,h=col(c.hijab),tua=h.clone().multiplyScalar(.72),t=V();
 const bw=y=>{const k=sm(J.neck_01.y+.06,J.neck_01.y-.03,y);return k>.001?[['head',1-k],['spine_02',k]]:HB};
 // lapisan dari tepi wajah ke belakang kepala
 G.kisi(18,56,(f,g)=>{const ph=(g-.5)*2*PI,sx=Math.sin(ph),cy=Math.cos(ph);const lb=.985,at=.70,bw_=.95*K.dl; // bukaan wajah
   const ox=sx*lb*W0*hk*(cy<0?lerp(1,FORM[c.wajah].J*.5+.5,-cy):1),oy=cy>0?cy*at*W0*hk:cy*bw_*W0*hk*1.05;
   const th=f*PI*.5,k=Math.cos(th),b=1-Math.pow(1-f,1.6);// b 0 tepi → 1 belakang
   const tb=(.010+.022*Math.sin(Math.min(1,f*1.5)*PI/2)),R=[(.163)*hk+tb,(.178)*hk+tb,(.172)*hk+tb];
   // titik tepi pada permukaan elipsoid lalu berputar ke belakang
   const X0=ox/R[0],Y0=oy/R[1],r0=Math.min(.985,Math.hypot(X0,Y0)),a0=Math.asin(r0),A=lerp(a0,PI,f),l=Math.hypot(X0,Y0)||1;t.set(X0/l*Math.sin(A),Y0/l*Math.sin(A),Math.cos(A));
   if(f===0)t.multiplyScalar(.975);const lp=1+.012*Math.sin(ph*9+f*5)*sm(.1,.4,f)*sm(.95,.6,f);
   let x=t.x*R[0]*lp*(1-(.10+.5*(1-Math.min(1,FORM[c.wajah].J+.1)))*sm(.0,-.95,t.y)*sm(-.7,.3,t.z)),y=K.cy+t.y*R[1]*lp+.004,z=K.cz+t.z*R[2]*lp;return{x,y,z,u:g*3,v:f,c:h.clone().lerp(tua,.35*sm(.12,0,f)),w:bw(y)}},true);
 // ciput (dalaman) tipis di dahi
 G.kisi(3,30,(f,g)=>{const a=lerp(-1.02,1.02,g),v=lerp(.62,.50,f)-.10*a*a,p=K.polos(a,v,.0045*hk);return{x:p.x,y:p.y,z:p.z,u:g,v:f,c:terangC(h,.35),w:HB}});
 // juntaian ke dada & bahu
 const pj=[J.spine_02.y-.045,J.spine_02.y+.02,J.spine_01.y+.02][id],y0=K.Y(-.86),n=12,bx=.122*U.bahu+U.tebal*.02,dz=.095+U.tebal*.03;
 G.kisi(n,64,(f,g)=>{const a=(g-.5)*2*PI,sa=Math.sin(a),ca=Math.cos(a),y1=pj+(id===0?-.055*Math.pow(Math.max(0,ca),6)+.055*sa*sa-.05*Math.pow(Math.max(0,-ca),4):.045*sa*sa),y=lerp(y0,y1,f),q=sm(0,.62,f);
   const rx=lerp(.092*hk,bx+.030+f*.022,q)-.012*Math.sin(clamp(f/.45)*PI)*(1-q),rz=lerp(ca>0?.098*hk:.120*hk,dz+.012,q)-.012*Math.sin(clamp(f/.5)*PI)*(1-q),lp=1+(.030+.035*f)*Math.sin(a*(id===2?8:13)+f*3+(id===1?a*2:0))*sm(.12,.5,f);
   return{x:sa*rx*lp,y,z:K.cz*(1-q)+ca*rz*lp,u:g*4,v:1-f,c:h.clone().lerp(tua,.45*sm(.35,.1,f)+.12*sm(.8,1,f)),w:bw(y)}},true);
 if(id===1){for(let i=0;i<3;i++){const st=[];for(let k=0;k<=12;k++){const t=k/12,a=lerp(-1.5,1.35,t);st.push({p:V(Math.sin(a)*(.128+i*.004),lerp(K.Y(-.72),J.neck_01.y-.012,t)-i*.022+.012*Math.sin(t*PI),K.cz*.3+Math.cos(a)*(.112+i*.012)),r:[.020*Math.sin(PI*clamp(.12+t*.76)),.010],c:h.clone().lerp(tua,.1*i),w:bw(J.neck_01.y-.02),v:t})}G.tabung(st,8,{ref:p=>V(p.x,0,p.z),t0:1,t1:1})}
  const st=[];for(let k=0;k<=10;k++){const t=k/10,y=lerp(J.neck_01.y,J.spine_01.y+.0,t);st.push({p:V(.066+t*.012,y,.104+U.tebal*.03+Math.sin(t*2)*.010),r:[.040+t*.012,.008],c:h.clone().lerp(tua,.2*(1-t)),w:[['spine_02',1-t*.5],['spine_01',t*.5]],v:t})}G.tabung(st,12,{t0:1,t1:1})}
 if(id===0)G.pasang(new THREE.SphereGeometry(.011,10,8),M4(V(0,K.Y(-1)-.030,.116*hk)),col('ffd76a'),bw(J.neck_01.y));
 if(id===2)G.kisi(3,34,(f,g)=>{const a=lerp(-1.25,1.25,g),p=K.polos(a,lerp(.74,.58,f)-.16*a*a*.6,(.026+.020*f*Math.cos(a))*hk);p.z+=.020*f*hk*Math.max(0,Math.cos(a));return{x:p.x,y:p.y,z:p.z,u:g,v:f,c:h.clone().lerp(tua,.25*f),w:HB}})}
const terangC=(q,t)=>q.clone().lerp(new THREE.Color(1,1,1),t);

/* ---------- topi & aksesori ---------- */
const TOPI={1:{y:.26,r:.166},2:{y:.30,r:.166},3:{y:.24,r:.166},7:{y:.30,r:.166},8:{y:.20,r:.166}}; // tinggi garis topi (satuan muka), jari-jari rambut maks
function buatAksesori(G,K,U,J,c,adaHelm){const hk=K.hk,q=col(c.topiWarna),q2=q.clone().multiplyScalar(.7),hj=c.rambut>=18,ex=hj?.012:0,P=(a,v,g)=>K.polos(a,v,(g+ex)*hk);
 const kubah=(vb,g,o={})=>G.kisi(o.ni||12,48,(f,s)=>{const a=(s-.5)*2*PI,e=typeof vb==='function'?vb(a):vb,v=Math.cos(lerp(0,Math.acos(e),f)),p=P(a,v,typeof g==='function'?g(a,f):g);if(o.f)o.f(p,f,a);return{x:p.x,y:p.y,z:p.z,u:s,v:f,c:o.c?o.c(f,a):q,w:HB}},true);
 const pita=(v0,v1,g,cc)=>G.kisi(3,48,(f,s)=>{const a=(s-.5)*2*PI,p=P(a,lerp(typeof v0==='function'?v0(a):v0,typeof v1==='function'?v1(a):v1,f),g+.003*Math.sin(f*PI));return{x:p.x,y:p.y,z:p.z,u:s,v:f,c:cc,w:HB}},true);
 if(!adaHelm)switch(c.topi){
 case 1:{const vb=a=>.30-.10*sm(.6,PI,Math.abs(a));kubah(vb,(a,f)=>.024+.012*Math.sin(f*PI),{c:(f,a)=>Math.abs(Math.sin(a*3))<.05?q2:q});G.kisi(7,26,(f,s)=>{const a=lerp(-1.02,1.02,s),b=P(a,.31,.022),e=f*.115*hk*Math.pow(Math.cos(a*.98),.55);return{x:b.x*(1+f*.06),y:b.y-.004-f*f*.022*hk-.030*f*Math.pow(Math.abs(s-.5)*2,2)*hk,z:b.z+e,u:s,v:f,c:q2,w:HB}});G.kisi(7,26,(f,s)=>{const a=lerp(-1.02,1.02,s),b=P(a,.31,.022),e=f*.115*hk*Math.pow(Math.cos(a*.98),.55);return{x:b.x*(1+f*.06),y:b.y-.010-f*f*.022*hk-.030*f*Math.pow(Math.abs(s-.5)*2,2)*hk,z:b.z+e,u:1-s,v:f,c:q2,w:HB}});
  G.bola(P(0,1,.036),[.011,.007,.011],q2,HB,{ni:5,nj:8});const s=P(0,.62,.040);G.pasang(STARG,M4(s,[-.42,0,0],[.052,.052,.052]),col('ffd23f'),HB)}break;
 case 2:{const C0=K.cy+.30*W0*hk;G.kisi(5,48,(f,s)=>{const a=(s-.5)*2*PI,k=f<.75?1:lerp(1,0,(f-.75)/.25),y=C0+Math.min(1,f/.75)*.125*hk+(f>=.75?.004:0),rx=(.168+ex)*hk*(1-.05*Math.min(1,f/.75))*(f<.75?1:k*.999),rz=(.176+ex)*hk*(1-.05*Math.min(1,f/.75))*(f<.75?1:k);return{x:Math.sin(a)*rx,y,z:K.cz-.004+Math.cos(a)*rz,u:s,v:f,c:q,w:HB}},true);
  G.kisi(2,48,(f,s)=>{const a=(s-.5)*2*PI;return{x:Math.sin(a)*(.1695+ex)*hk,y:C0+.012*hk+f*.022*hk,z:K.cz-.004+Math.cos(a)*(.1775+ex)*hk,u:s,v:f,c:Math.floor(s*48)%4<2?q.clone().lerp(col('d9a521'),.55):q,w:HB}},true)}break;
 case 3:kubah(.28,(a,f)=>.026+.010*sm(.6,.2,f));G.kisi(5,48,(f,s)=>{const a=(s-.5)*2*PI,b=P(a,.30,.024),e=f*.062*hk;return{x:b.x+Math.sin(a)*e,y:b.y-f*.046*hk,z:b.z+Math.cos(a)*e,u:s,v:f,c:f>.8?q2:q,w:HB}},true);G.kisi(5,48,(f,s)=>{const a=(s-.5)*2*PI,b=P(a,.29,.018),e=f*.062*hk;return{x:b.x+Math.sin(a)*e,y:b.y-.004-f*.046*hk,z:b.z+Math.cos(a)*e,u:1-s,v:f,c:q2,w:HB}},true);break;
 case 4:case 5:case 6:{const st=[],g=c.topi===6?.050:.034;for(let i=0;i<=20;i++){const t=i/20,a=lerp(-1.62,1.62,t)*1,y=Math.cos(a),x=Math.sin(a);st.push({p:V(x*(.160+g)*hk,K.cy+(y*(.176+g)-(c.topi===6?.0:.0))*hk,K.cz+(c.topi===6?-.004:.022)*hk),r:c.topi===6?[.014*hk,.008*hk]:[.010*hk,.006*hk],c:c.topi===5?col('5f9a4a'):q,w:HB,v:t})}G.tabung(st,8,{t0:1,t1:1});
   if(c.topi===4)[-1,1].forEach(s=>{const b=V(s*.098*hk,K.cy+(.160+g)*hk,K.cz+.022*hk);G.kisi(8,20,(f,h)=>{const a=(h-.5)*2*PI,r=(1-f)*.042*hk;return{x:b.x+Math.sin(a)*r+s*f*.018*hk,y:b.y-.012*hk+f*.085*hk,z:b.z+Math.cos(a)*r*.42,u:h,v:f,c:q,w:HB}},true);G.kisi(6,12,(f,h)=>{const a=(h-.5)*2*PI,r=(1-f)*.026*hk;return{x:b.x+Math.sin(a)*r+s*f*.012*hk,y:b.y+f*.058*hk,z:b.z+.0125*hk+Math.cos(a)*r*.25-(f*.008*hk),u:h,v:f,c:col('ff9ab5'),w:HB}},true)});
   if(c.topi===5)[-1.05,-.62,-.22,.22,.62,1.05].forEach((a,i)=>{const b=V(Math.sin(a)*(.162+g)*hk,K.cy+Math.cos(a)*(.182+g)*hk,K.cz+.030*hk),cc=i%2?terangC(q,.45):q,r=(i===2||i===3?.022:.018)*hk;for(let k=0;k<5;k++){const t=k/5*2*PI;G.bola(V(b.x+Math.cos(t)*r*.85,b.y+Math.sin(t)*r*.85,b.z),[r*.62,r*.62,r*.34],cc,HB,{ni:5,nj:8})}G.bola(V(b.x,b.y,b.z+r*.28),[r*.40,r*.40,r*.30],col('ffd23f'),HB,{ni:5,nj:8})});
   if(c.topi===6)[-1,1].forEach(s=>{G.pasang(new THREE.CylinderGeometry(.052*hk,.056*hk,.034*hk,24),M4(V(s*(.176+ex)*hk,K.cy-.035*hk,K.cz-.004),[0,0,PI/2]),q,HB);G.pasang(new THREE.TorusGeometry(.043*hk,.015*hk,8,24),M4(V(s*(.164+ex)*hk,K.cy-.035*hk,K.cz-.004),[0,PI/2,0]),col('2a2d36'),HB);G.pasang(new THREE.CylinderGeometry(.030*hk,.030*hk,.004,20),M4(V(s*(.194+ex)*hk,K.cy-.035*hk,K.cz-.004),[0,0,PI/2]),terangC(q,.5),HB)})}break;
 case 7:kubah(.36,(a,f)=>.022+.050*Math.sin(clamp(f*1.05)*PI)*(1+.35*Math.sin(a-.4)),{f:(p,f,a)=>{p.x+=.030*(1-f)*hk;p.y-=.012*(1-f)*hk}});pita(.42,.28,.022,q2);G.bola(P(PI/2,.97,.030),[.006,.014,.006],q2,HB,{ni:5,nj:6});break;
 case 8:kubah(.22,(a,f)=>(.024+.008*Math.sin(f*PI))*(1+.10*Math.abs(Math.sin(a*14))),{ni:14});pita(.34,.10,.034,q2);G.bola(P(0,1,.052).setZ(K.cz-.004),[.030*hk,.028*hk,.030*hk],terangC(q,.6),HB,{ni:9,nj:14,f:(t,th,a)=>t.multiplyScalar(1+.10*Math.sin(a*7)*Math.sin(th*8))});break}
 // kacamata
 if(c.kacamata){const w=col(c.kacaWarna),k=c.kacamata,y=K.cy+K.ey*K.unit,x=K.ex*K.unit,z=K.cz+K.zf(-.05)+.010*hk,r=(k===5?.044:.046)*hk;
  const put=Math.asin(clamp(x/(W0*hk)))*.62;[-1,1].forEach(s=>{const m=M4(V(s*x*1.02,y,z-.014*hk),[0,s*put,0]);
   if(k===2||k===3){const sh=new THREE.Shape();const a=r*1.12,b=r*(k===3?.80:.78),e=.012;sh.moveTo(-a+e,-b);sh.lineTo(a-e,-b);sh.quadraticCurveTo(a,-b,a,-b+e);sh.lineTo(a*1.04,b-e);sh.quadraticCurveTo(a*1.04,b,a-e,b);sh.lineTo(-a+e,b);sh.quadraticCurveTo(-a*1.04,b,-a*1.04,b-e);sh.lineTo(-a,-b+e);sh.quadraticCurveTo(-a,-b,-a+e,-b);
    if(k===2){const h=new THREE.Path();h.absellipse(0,0,a*.88,b*.84,0,2*PI,false);sh.holes.push(h)}G.pasang(new THREE.ExtrudeGeometry(sh,{depth:.007,bevelEnabled:false,curveSegments:10}),m,w,HB)}
   else if(k===4){const sh=new THREE.Shape();const u=r*.98;sh.moveTo(0,-u);sh.bezierCurveTo(-u*1.7,0,-u*.9,u*1.25,0,u*.48);sh.bezierCurveTo(u*.9,u*1.25,u*1.7,0,0,-u);G.pasang(new THREE.ExtrudeGeometry(sh,{depth:.007,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:2,curveSegments:10}),m,w,HB)}
   else{G.pasang(new THREE.TorusGeometry(r,(k===5?.011:.0045)*hk,8,28),m.clone().multiply(M4(V(0,0,0),[0,0,0],[k===5?1.12:1,k===5?.82:1,k===5?1.6:1])),w,HB);if(k===5)G.pasang(new THREE.SphereGeometry(r*.98,16,8,0,2*PI,0,PI/2),m.clone().multiply(M4(V(0,0,0),[PI/2,0,0],[1.1,.28,.8])),col('6fc7e8'),HB)}
   if(k!==5){const st=[0,.5,1].map(t=>({p:V(s*lerp(x+r*1.02,(W0+.008+ex)*hk,Math.sqrt(t)),y+.010*hk,lerp(z-.022*hk,K.cz-.012,t)),r:[.0045*hk,.004*hk],c:w,w:HB}));G.tabung(st,6,{t0:1,t1:1})}});
  G.tabung([-1,0,1].map(s=>({p:V(s*(x-r*.92),y+.010*hk+(s?0:.006*hk),z+(s?-.002:.010)*hk),r:[.0045*hk,.0045*hk],c:w,w:HB})),6);
  if(k===5)pita(.06,-.12,.010,w)}
 // anting
 if(c.anting&&!hj)[-1,1].forEach(s=>{const p=V(s*(K.w(-.30)+.017*hk),K.cy-.085*hk,K.cz-.004);c.anting===1?G.pasang(new THREE.TorusGeometry(.013*hk,.003*hk,6,16),M4(p.add(V(0,-.012*hk,0)),[0,PI/2,0]),col('f2c14e'),HB):G.pasang(STARG,M4(p,[0,s*.9,0],[.028*hk,.028*hk,.028*hk]),col('f2c14e'),HB)});
 // leher
 const lw=[['spine_02',.7],['neck_01',.3]],lc=col(c.leherWarna),ny=J.neck_01.y,dz=.074+U.tebal*.028;
 if(c.leher===1&&!hj){for(let i=0;i<2;i++)G.pasang(new THREE.TorusGeometry(.068+i*.007,.021,10,30),M4(V(0,ny+.030-i*.022,.004),[PI/2+.12*(i?1:-1),0,0],[1,.96,1]),i?lc.clone().multiplyScalar(.85):lc,lw);const st=[];for(let k=0;k<=6;k++){const t=k/6;st.push({p:V(.042+t*.010,ny+.008-t*.150,dz+.010+Math.sin(t*2)*.010),r:[.027,.008],c:t>.78?terangC(lc,.5):lc,w:[['spine_02',1]],v:t})}G.tabung(st,10,{t0:1,t1:1})}
 if(c.leher===2||c.leher===4){const y1=ny-(c.leher===4?.120:.062),st=[];for(let i=0;i<=24;i++){const a=i/24*2*PI,k=(1+Math.cos(a))/2;st.push({p:V(Math.sin(a)*lerp(.052,.060,k),lerp(ny+.012,y1,Math.pow(k,1.3)),lerp(-.050,dz+.010,Math.pow(k,.75))),r:c.leher===4?[.009,.0025]:[.0032,.0032],c:c.leher===4?(lc):col('f2c14e'),w:lw})}G.tabung(st,6,{ref:p=>V(p.x,.2,p.z)});
  const p=V(0,y1-(c.leher===4?.022:.010),dz+.014);if(c.leher===4){G.pasang(new THREE.CylinderGeometry(.030,.030,.008,28),M4(p,[PI/2,0,0]),col('f2c14e'),[['spine_02',1]]);G.pasang(STARG,M4(p.clone().add(V(0,0,.006)),[0,0,0],[.036,.036,.03]),col('b97d12'),[['spine_02',1]])}else G.pasang(STARG,M4(p,[0,0,0],[.030,.030,.030]),lc,[['spine_02',1]])}
 if(c.leher===3&&!hj){const p=V(0,ny-.006,.072+U.tebal*.02);[-1,1].forEach(s=>G.kisi(6,14,(f,h)=>{const a=(h-.5)*2*PI,r=lerp(.007,.022,f)*(f>.99?.0:1);return{x:p.x+s*f*.046,y:p.y+Math.cos(a)*r,z:p.z+Math.sin(a)*r*.45,u:h,v:f,c:lc,w:lw}},true));G.bola(p,[.010,.012,.010],lc.clone().multiplyScalar(.75),lw,{ni:6,nj:8})}
 // punggung
 const pc=col(c.punggungWarna),pt=pc.clone().multiplyScalar(.68),pw=[['spine_02',.75],['spine_01',.25]],by=J.spine_02.y,bz=-(.078+U.tebal*.03);
 if(c.punggung===1||c.punggung===2){const k=c.punggung===1?1:.74,sw=.088*k,sh=.108*k,sd=.046*k,p=V(0,by+(k<1?.012:-.008),bz-sd*.86);
  G.bola(p,[sw,sh,sd],pc,pw,{ni:18,nj:32,f:t=>{const e=(x,r)=>Math.sign(x)*r*Math.pow(Math.min(1,Math.abs(x)/r),.42);t.set(e(t.x,sw),e(t.y,sh),e(t.z,sd))}});
  G.bola(V(0,p.y-sh*.38,p.z-sd*.92),[sw*.74,sh*.42,sd*.42],pt,pw,{ni:12,nj:24,f:t=>{const e=(x,r)=>Math.sign(x)*r*Math.pow(Math.min(1,Math.abs(x)/r),.45);t.set(e(t.x,sw*.74),e(t.y,sh*.42),e(t.z,sd*.42))}});G.pasang(new THREE.TorusGeometry(.017*k,.0045,6,14,PI),M4(V(0,p.y+sh*.96,p.z)),pt,pw);G.bola(V(0,p.y-sh*.22,p.z-sd*1.36),[.010,.006,.004],col('f2c14e'),pw,{ni:5,nj:8});
  [-1,1].forEach(s=>{const st=[];const X=s*.066*U.bahu;[[.050,-.074],[.078,-.040],[.086,.006],[.066,.056],[.010,dz+.019],[-.050,dz+.016],[-.098,.030],[-.100,-.050]].forEach(([dy,z],i)=>st.push({p:V(X*(i>5?1.35:1),by+dy,z),r:[.012,.005],c:pt,w:pw}));G.tabung(st,8,{ref:q=>V(0,q.y-by+.05,q.z),t0:1,t1:1})})}
 if(c.punggung===3){const r=-.62,m=(x,y)=>V(x*Math.cos(r)-y*Math.sin(r),by-.02+x*Math.sin(r)+y*Math.cos(r),bz-.028);const bd=(x,y,a)=>G.pasang(new THREE.CylinderGeometry(a,a,.040,28),M4(m(x,y),[PI/2,0,0]),pc,pw);bd(0,-.085,.074);bd(0,.0,.055);G.pasang(new THREE.CylinderGeometry(.022,.022,.003,20),M4(m(0,-.015).add(V(0,0,-.021)),[PI/2,0,0]),col('2a1a10'),pw);
  G.tabung([.03,.14,.25].map(t=>({p:m(0,t).add(V(0,0,-.012)),r:[.011,.006],c:col('5b3a1e'),w:pw})),8,{t0:1,t1:1});G.bola(m(0,.275).add(V(0,0,-.012)),[.020,.028,.008],col('3a2412'),pw,{ni:6,nj:10,rot:[0,0,r]});const st=[];for(let i=0;i<=14;i++){const t=i/14,a=lerp(-2.7,.35,t);st.push({p:V(Math.sin(a)*-.085*1.05,lerp(by-.075,by+.078,(1-Math.cos((t)*PI))/2),Math.cos(a)*(dz+.024)),r:[.010,.004],c:pt,w:pw})}G.tabung(st,6,{ref:p=>V(p.x,0,p.z)})}}

/* ---------- tubuh & pakaian ---------- */
const LEN={0:.42,1:1,2:1,3:.40,4:1,5:1,6:.48,7:1,8:.52,9:0};
function bangun(c,o={}){if(!REST)return null;c=bersih(c);const U=ukuran(c),B=rangka(U),J=B.J,K=kepala(c,U,J),kul=col(c.kulit),hj=c.rambut>=18,tb=U.tebal,pr=U.g,hanyaKepala=o.kepala;
 const baru=()=>new Geo(B.by),kulit=baru(),kain=baru(),rambut=baru(),aks=baru(),muka=baru();
 const Q=o.q||1,seg=n=>Math.max(8,Math.round(n*Q));
 // kepala (tekstur wajah)
 const nv=seg(46),na=seg(64);muka.kisi(nv,na,(f,g)=>{const s=(g-.5)*2,a=PI*(Math.abs(s)<.72?s/.72*.42:Math.sign(s)*lerp(.42,1,(Math.abs(s)-.72)/.28)),v=-Math.cos(lerp(.0,1,f)*PI),p=K.muka(a,v);return{x:p.x,y:p.y,z:p.z,u:uMuka(a),v:(p.y-K.y0)/(K.y1-K.y0),c:new THREE.Color(1,1,1),w:HB}},true);
 const tk=kul.clone(),kt=col(kulitTua(c.kulit,.13));
 // telinga
 if(!hj)[-1,1].forEach(s=>{const e=[1,.80,1.25,1.1][c.telinga],x=s*(K.w(-.10)+.002),p=V(x,K.cy-.030*K.hk,K.cz-.010);kulit.bola(p,[.017*K.hk*e,.036*K.hk*e,.026*K.hk*e],(t)=>t.x*s>.006*K.hk?tk:kt,HB,{ni:12,nj:18,rot:[0,s*-.35,s*-.14],f:t=>{const u=t.x*s/(.017*K.hk*e);if(u>0)t.x-=s*.013*K.hk*e*Math.exp(-((t.y/(.020*K.hk*e))**2)-((t.z/(.014*K.hk*e))**2));if(t.y<0)t.z*=1+t.y/(.036*K.hk*e)*.35;if(c.telinga===3&&t.y>0){const k=t.y/(.036*K.hk*e);t.y+=.050*K.hk*k*k;t.x+=s*.022*K.hk*k*k;t.z-=.014*K.hk*k;t.z*=1-.55*k}}})});
 // leher
 const nk=J.neck_01.y;kulit.tabung([[nk-.045,.060],[nk-.012,.049],[nk+.030,.045],[J.head.y+.030,.047]].map(([y,r],i)=>({p:V(0,y,-.002+(i>2?.002:0)),r:[r*(1+tb*.12)*(pr?.94:1.05),r*.94*(1+tb*.12)],c:i>1?kt:tk,w:i<1?[['spine_02',1]]:i<2?[['spine_02',.5],['neck_01',.5]]:i<3?[['neck_01',.8],['head',.2]]:[['head',1]]})),seg(18));
 const adaHelm=!!o.helm,tp=TOPI[c.topi],bt=adaHelm?{y:K.cy+.20*W0*K.hk,r:.163}:tp&&!hj?{y:K.cy+tp.y*W0*K.hk,r:tp.r+(c.topi===8?.004:0)}:null;
 if(hj)buatHijab(kain._h=baru(),K,U,J);else buatRambut(rambut,K,U,J,bt);
 buatAksesori(aks,K,U,J,c,adaHelm);
 // --- batang tubuh: lebar & tebal di tiap tinggi
 const yP=J.pelvis.y,yS=J.spine_02.y,yN=J.neck_01.y,bh=U.bahu;
 const LX=[[yP-.07,(pr?.106:.100)],[yP-.02,(pr?.106:.099)],[J.spine_01.y,pr?.080:.088],[yS+.005,(pr?.092:.103)*bh],[yS+.045,(pr?.096:.106)*bh],[yN-.028,.092*bh],[yN-.010,.070*bh],[yN+.008,.051],[yN+.022,.045]].map(([y,w])=>[y,w*(1+tb*.32)]);
 const LZ=[[yP-.07,.072],[yP-.02,.076],[J.spine_01.y,.064+Math.max(0,tb)*.030],[yS+.005,.069],[yS+.045,.066],[yN-.028,.056],[yN-.010,.051],[yN+.008,.046],[yN+.022,.043]].map(([y,w])=>[y,w*(1+tb*.34)]);
 const bdn=y=>{const a=sm(yP,J.spine_01.y+.02,y),b=sm(J.spine_01.y,yS+.02,y);return[['pelvis',(1-a)],['spine_01',a*(1-b)],['spine_02',a*b]]};
 const batang=(G,y0,y1,g,n,o2={})=>{const st=[];for(let i=0;i<=n;i++){const t=i/n,y=lerp(y1,y0,t),e=typeof g==='function'?g(y,t):g;st.push({p:V(0,y,-.002),r:[spl(LX,y)+e,spl(LZ,y)+e],c:o2.c||new THREE.Color(1,1,1),w:o2.w?o2.w(y,t):bdn(y),v:t})}return G.tabung(st,seg(36),{uv:o2.uv||[0,1,1,.5],pk:o2.pk||.88,t1:o2.t1})};
 const putih=new THREE.Color(1,1,1);
 if(!hanyaKepala||1){
 const T=c.atas,long=[0,0,.012,0,.006,-.012,.010,.17,.020,0][T],lg=[.010,.010,.013,.011,.022,.022,.013,.014,.014,.008][T],y0=yP-.055-long,yA=yN+(T===9?-.006:.004);
 // kaos kutung memperlihatkan bahu
 if(T===9)batang(kulit,yP,yN+.004,.002,10,{c:tk});
 const kembang=T===7?(y,t)=>lg+.030*sm(yP+.02,yP-.20,y)+.004*sm(.9,1,t):(T===4||T===5)?(y,t)=>lg*(1-.45*sm(.90,.97,t))+.004*Math.sin(clamp((t-.5)/.4)*PI)-.010*sm(.10,0,t):(y,t)=>lg+.013*sm(.60,.92,t)-.007*sm(.12,0,t);
 const roknya=y=>{const k=sm(yP-.02,yP-.20,y);return bdn(y)};
 batang(kain,y0,yA,kembang,18,{w:roknya});
 // tepi bawah dalam supaya tidak bolong
 batang(kulit,y0+.004,y0+.03,(y)=>kembang(y,.98)-.006,1,{c:col(c.atas1).multiplyScalar(.45)});
 // lengan
 [['l',1],['r',-1]].forEach(([k,s])=>{const A=J['upperarm_'+k],E=J['lowerarm_'+k],H=J['hand_'+k],dir=V().subVectors(H,E).normalize(),Cl=V(s*.060*bh,A.y-.004,0),ua='upperarm_'+k,la='lowerarm_'+k,ha='hand_'+k;
  const L=[[Cl,.030,[['spine_02',.85],[ua,.15]]],[A.clone().lerp(Cl,.35).add(V(0,-.008,0)),.0335,[['spine_02',.45],[ua,.55]]],[A.clone().lerp(E,.16),.0345,[[ua,.9],['spine_02',.1]]],[A.clone().lerp(E,.45),.034,[[ua,1]]],[A.clone().lerp(E,.78),.030,[[ua,.85],[la,.15]]],[E.clone(),.029,[[ua,.5],[la,.5]]],[E.clone().lerp(H,.22),.029,[[ua,.12],[la,.88]]],[E.clone().lerp(H,.55),.026,[[la,1]]],[E.clone().lerp(H,.86),.021,[[la,.85],[ha,.15]]],[H.clone().addScaledVector(dir,.004),.019,[[la,.3],[ha,.7]]]];
  const gm=(1+tb*.42)*(pr?.92:1.04),ln=LEN[T];
  const pj=L.map(([p])=>p),tot=[0];for(let i=1;i<pj.length;i++)tot.push(tot[i-1]+pj[i].distanceTo(pj[i-1]));const TT=tot[tot.length-1];
  const di=t=>{const d=t*TT;let i=1;while(i<L.length-1&&tot[i]<d)i++;const f=clamp((d-tot[i-1])/(tot[i]-tot[i-1])),w={};L[i-1][2].forEach(([n,x])=>w[n]=(w[n]||0)+x*(1-f));L[i][2].forEach(([n,x])=>w[n]=(w[n]||0)+x*f);return{p:L[i-1][0].clone().lerp(L[i][0],f),r:lerp(L[i-1][1],L[i][1],f)*gm,w:Object.entries(w).sort((a,b)=>b[1]-a[1]).slice(0,4)}};
  // kulit lengan
  const t0=ln>=1?.80:Math.max(0,ln-.12);{const st=[];for(let i=0;i<=12;i++){const q=di(lerp(t0,1,i/12));st.push({p:q.p,r:[q.r,q.r*.95],c:tk,w:q.w})}kulit.tabung(st,seg(14))}
  if(ln>0){const st=[],n=ln>=1?16:9,lo=ln>=1?.965:ln,ek=[.012,.009,.014,.011,.020,.020,.013,.013,.014,0][T],bk=ln>=1?0:.008;for(let i=0;i<=n;i++){const t=i/n,q=di(t*lo);let e=ek*(.55+.45*sm(0,.25,t))+bk*sm(.3,1,t);if(T===4||T===5)e+=.007*Math.sin(clamp((t-.45)/.45)*PI)-.013*sm(.88,.94,t);if(T===7)e+=.016*sm(.6,1,t);if(ln>=1)e+=.0022*Math.sin(t*26)*sm(.35,.55,t);st.push({p:q.p,r:[q.r+e,(q.r+e)*.97],c:putih,w:q.w,v:t})}kain.tabung(st,seg(18),{uv:[0,.5,1,.25]});
   const q=di(lo*.985);kulit.tabung([0,1].map(i=>{const e=st[st.length-1].r[0];return{p:di(lo-(i?.0:.06)).p,r:[e*.90,e*.90],c:col(T===5?c.atas2:c.atas1).multiplyScalar(.45),w:q.w}}),seg(14))}
  // tangan: telapak + 4 jari + jempol, sedikit menekuk
  const z=V(0,0,1),n=V().crossVectors(dir,z).multiplyScalar(s).normalize(),hw=[[ha,1]],pt=(d,f,x)=>H.clone().addScaledVector(dir,d).addScaledVector(z,f).addScaledVector(n,x),hs=pr?.92:1.04;
  kulit.tabung([[.0,.017,.017],[.014,.025,.015],[.034,.029,.0155],[.050,.027,.014],[.058,.020,.011]].map(([d,a,b])=>({p:pt(d*hs,.0,0),r:[b*hs,a*hs],c:tk,w:hw})),seg(14),{t0:1,t1:1});
  for(let i=0;i<4;i++){const f=(.0185-i*.0125)*hs,l=[.034,.038,.035,.027][i]*hs,r=[.0078,.0080,.0076,.0068][i]*hs;kulit.tabung([0,.35,.7,.92,1].map(t=>({p:pt(.050*hs+l*t*(1-.12*t),f*(1+t*.08),-.012*t*t*hs),r:[r*(t===1?.55:1-t*.14),r*(t===1?.55:1-t*.14)],c:tk,w:hw})),8,{t1:1})}
  kulit.tabung([0,.4,.8,1].map(t=>({p:pt((.012+.030*t)*hs,(.020+.022*Math.sin(t*1.5))*hs,-.006*t*hs),r:[(.0098-(t===1?.0045:t*.0015))*hs,(.0098-(t===1?.0045:t*.0015))*hs],c:tk,w:hw})),8,{t1:1})});
 // kerah & pelengkap baju
 const a1=col(c.atas1),a2=col(c.atas2),sw2=[['spine_02',.8],['neck_01',.2]];
 const kerah=(cc,g=.0)=>[-1,1].forEach(s=>kulit.kisi(5,16,(f,h)=>{const a=lerp(.12,PI,h)*s,rx=.053+f*.022+g,rz=.047+f*.024+g,y=yN+.028-f*f*.040-(1-h)*(.020+f*.018);return{x:Math.sin(a)*rx,y,z:Math.cos(a)*rz+.002+(1-h)*.010,u:h,v:f,c:cc.clone().multiplyScalar(f<.25?.82:1),w:sw2}}));
 const ring=(y,rx,rz,t,cc,rot=0)=>kulit.pasang(new THREE.TorusGeometry(1,t,8,30),M4(V(0,y,.0),[PI/2+rot,0,0],[rx,rz,.055]),cc,sw2);
 if(T===0||T===1||T===6||T===9)ring(yN+.002,.0545,.0485,.12,T===6?a2:a1.clone().multiplyScalar(.80),.14);
 if(T===2||T===3||T===8)kerah(T===3?a2:T===8?a1.clone().multiplyScalar(.75):a1);
 if(T===7)ring(yN+.010,.0515,.0465,.20,a2,.10);
 if(T===5){ring(yN+.006,.0600,.0540,.24,a2,.16);ring(yN+.004,.049,.044,.12,putih,.14)}
 if(T===4&&!hj){kulit.kisi(12,30,(f,h)=>{const a=(h-.5)*2*PI,ca=Math.cos(a),bk=sm(.45,-.6,ca),th=f*PI*2*.60,r=.018+bk*.030;return{x:Math.sin(a)*(.060+r*Math.sin(th)*(1+bk*.5)),y:yN+.004+bk*.012-(1-bk)*.014+r*Math.cos(th)*(1-.25*bk)-.006,z:ca*(.054+r*Math.sin(th))-.004-bk*.012,u:h,v:f,c:a1.clone().multiplyScalar(f<.35?.66:1),w:sw2}},true);
  [-1,1].forEach(s=>{kulit.tabung([0,1,2,3].map(i=>({p:V(s*(.026+i*.003),yN-.022-i*.030,spl(LZ,yN-.022-i*.030)+.030+i*.001),r:[.0036,.0036],c:a2,w:[['spine_02',1]]})),6,{t1:1});kulit.bola(V(s*.036,yN-.118,spl(LZ,yN-.118)+.031),[.005,.008,.005],a2,[['spine_02',1]],{ni:5,nj:6})})}
 // --- bawahan
 const X=c.bawah,b1=col(c.bawah1),uvB=[0,.25,1,0],rok=X>=5;
 const kakiSt=(k,s,t,e,opt={})=>{const Hp=J['thigh_'+k],Kn=J['calf_'+k],An=J['foot_'+k],gm=(1+tb*.36)*(pr?1.02:1);
  // t 0 pinggul → 1 mata kaki
  const y=lerp(Hp.y+.012,An.y-.004,t),R=spl([[0,.044],[.10,.050],[.20,.052],[.36,.048],[.47,.044],[.55,.043],[.68,.043],[.85,.032],[1,.027]],t)*gm,a=sm(.36,.58,t),b=sm(.90,1.02,t),p0=sm(.16,0,t)*.55,x=Hp.x*lerp(.84,.98,sm(0,.75,t));
  return{p:V(x,y,.004*Math.sin(t*PI)-.006*sm(.5,.8,t)*(1-b)),r:[R+e,(R+e)*1.02],w:[['thigh_'+k,(1-a)*(1-p0)],['calf_'+k,a*(1-b)],['pelvis',(1-a)*p0],['foot_'+k,b]].filter(q=>q[1]>.001).sort((m,n)=>n[1]-m[1]).slice(0,4)}};
 // pinggul bawahan (menyatukan dua kaki)
 batang(kain,yP-.088,yP+.030,(y,t)=>.006-.034*sm(.40,1,t),7,{uv:[0,.25,1,.20],w:y=>[['pelvis',1]],t1:1});
 [['l',1],['r',-1]].forEach(([k,s])=>{
  const kakiKulit=(t0,t1)=>{const st=[];for(let i=0;i<=14;i++){const q=kakiSt(k,s,lerp(t0,t1,i/14),0);q.c=tk;st.push(q)}kulit.tabung(st,seg(16))};
  if(!rok){const pjg={0:.985,1:.43,2:.955,3:.86,4:.985}[X],n=18,st=[];for(let i=0;i<=n;i++){const t=i/n,e={0:(t)=>.009+.010*sm(.45,1,t),1:t=>.013+.016*t,2:t=>.017+.004*Math.sin(t*PI)-.017*sm(.90,.96,t),3:t=>.016+.044*t,4:t=>.018+.008*Math.sin(t*PI)-.004*sm(.9,1,t)}[X](t)+(X===0||X===4?.0025*Math.sin(t*34)*sm(.72,.9,t):0),q=kakiSt(k,s,t*pjg,e);q.c=putih;q.v=t;st.push(q)}kain.tabung(st,seg(20),{uv:uvB});
   {const e=st[n];kulit.tabung([0,1].map(i=>({p:kakiSt(k,s,pjg-(i?0:.05),0).p,r:[e.r[0]*.92,e.r[1]*.92],c:b1.clone().multiplyScalar(.45),w:e.w})),seg(16))}
   if(pjg<.95)kakiKulit(pjg-.10,1);else kakiKulit(.93,1);
   if(X===4)[.52].forEach(t=>{const q=kakiSt(k,s,t,.022);aks.bola(V(q.p.x+s*q.r[0]*.98,q.p.y+.030,q.p.z),[.013,.036,.030],b1.clone().multiplyScalar(.88),q.w,{ni:10,nj:16,f:t=>{const e=(x,r)=>Math.sign(x)*r*Math.pow(Math.min(1,Math.abs(x)/r),.4);t.set(e(t.x,.013),e(t.y,.036),e(t.z,.030))}});aks.bola(V(q.p.x+s*(q.r[0]+.010),q.p.y+.054,q.p.z),[.007,.010,.031],b1.clone().multiplyScalar(.7),q.w,{ni:6,nj:12})})
  }else kakiKulit(X===5?.22:.72,1)});
 if(rok){const y1=X===5?lerp(J.calf_l.y,J.thigh_l.y,.22):J.foot_l.y+(X===7?.045:.022),yy=yP+.012,n=X===5?10:18,R1=X===5?.172:X===7?.128:.158;
  kain.kisi(n,seg(72),(f,g)=>{const a=(g-.5)*2*PI,sa=Math.sin(a),ca=Math.cos(a),y=lerp(yy,y1,f),q=X===7?sm(0,.45,f):Math.pow(f,.72),rx=lerp(spl(LX,yP-.02)+.006,R1*(1+tb*.25),q),rz=lerp(spl(LZ,yP-.02)+.006,R1*(X===7?.72:.86)*(1+tb*.25),q),lp=X===5?1+.050*Math.sin(a*16)*f:X===6?1+.032*Math.sin(a*11)*sm(.1,.7,f):1+(Math.abs(a)<.55?.030:0);
   const kn=sm(-.45,.45,sa),lu=sm(.02,.45,f)*.82,lw=sm(J.calf_l.y+.05,J.calf_l.y-.09,y)*.72;return{x:sa*rx*lp,y:y+(X===5?0:.0),z:ca*rz*lp-.002,u:g,v:lerp(.25,0,f),c:putih,w:[['pelvis',1-lu],['thigh_l',lu*kn*(1-lw)+.0],['thigh_r',lu*(1-kn)*(1-lw)],[kn>.5?'calf_l':'calf_r',lu*lw]]}},true)}
 // --- sepatu
 const s1=col(c.sepatu1),s2=col(c.sepatu2),Z=c.sepatu;
 [['l',1],['r',-1]].forEach(([k,s])=>{const F=J['foot_'+k],x0=F.x,fw=['foot_'+k],w=z=>{const t=sm(.045,.075,z);return[['foot_'+k,1-t],['ball_'+k,t]]};
  // penampang kaki sepanjang z: [z, lebar, tinggi]
  const bentuk=(G,P,cc,o3={})=>{const n=P.length;G.kisi(n+1,seg(20),(f,g,i)=>{const e=i===0||i===n+1,[z,wd,hi]=P[clamp(i-1,0,n-1)],a=(g-.5)*2*PI,sa=Math.sin(a),ca=Math.cos(a),b=o3.b||0,k2=e?0:1,yy=ca>0?Math.pow(ca,o3.pk||.8)*hi:0;const sl=1-.10*Math.max(0,ca);
    return{x:x0+Math.sign(sa)*Math.pow(Math.abs(sa),.55)*wd*k2*sl+s*(.004*sm(.02,.10,z)),y:b+(ca>0?yy*k2+(e?hi*.35:0):(o3.d||0)*0),z,u:g,v:f,c:typeof cc==='function'?cc(z,ca,hi):cc,w:w(z)}},true)};
  const kk=1+(pr?-.04:.04),PK=[[-.034,.022,.040],[-.028,.030,.062],[-.010,.033,.070],[.018,.034,.062],[.045,.037,.046],[.070,.038,.036],[.092,.033,.028],[.106,.020,.018]].map(([z,a,b])=>[z*kk,a*kk,b]);
  if(Z>=3&&Z!==4){bentuk(kulit,PK.map(([z,a,b])=>[z*.94,a*.86,b*.86]),tk,{b:Z===3?.014:0});for(let i=0;i<5;i++)kulit.bola(V(x0+s*(-.024+i*.0125),(Z===3?.014:0)+.010,.098*kk-i*i*.0016-i*.002),[i?.0068:.0095,i?.008:.010,.013],tk,w(.1),{ni:6,nj:8})}
  const sol=(b,t,cc,e=.004)=>aks.kisi(3,seg(28),(f,g)=>{const a=(g-.5)*2*PI,sa=Math.sin(a),ca=Math.cos(a),z=.036*kk+ca*(.074+e)*kk,wd=(.031+.008*sm(-.03,.07,z)+e)*kk,r=f<.34?0:1;return{x:x0+sa*wd*r+s*.004*sm(.02,.1,z),y:b+(f>.9?t:0)+(f===0?0:0),z:r?z:.036*kk,u:g,v:f,c:cc,w:w(z)}},true);
  if(Z===3){aks.kisi(3,seg(28),(f,g)=>{const a=(g-.5)*2*PI,z=.036*kk+Math.cos(a)*.080*kk*(f===0||f===1?0:1),r=f===0||f===1?0:1;return{x:x0+Math.sin(a)*.040*kk*r,y:f<.5?0:.015,z,u:g,v:f,c:s1,w:w(z)}},true);[-1,1].forEach(q=>aks.tabung([0,.35,.7,1].map(t=>({p:V(x0+q*lerp(.002,.034,t),lerp(.040,.016,t*t)+.006,lerp(.078,.012,t)),r:[.0065,.004],c:s2,w:w(lerp(.078,.012,t))})),8,{ref:V(0,1,0),t0:1,t1:1}))}
  else if(Z!==5){aks.kisi(3,seg(28),(f,g,i)=>{const a=(g-.5)*2*PI,r=i===0?0:1,e=Z===2?.006:.004,z=.036*kk+Math.cos(a)*(.073+e)*kk*r;return{x:x0+Math.sin(a)*(.033+.006*sm(-.03,.07,z)+e)*kk*r+s*.004*sm(.02,.1,z),y:i<2?0:i===2?(Z===2?.022:.017):(Z===2?.024:.019),z,u:g,v:f,c:Z===2?s1.clone().multiplyScalar(.35):(c.sepatu1==='f5f5f5'?col('ffffff'):col('f7f7f7')),w:w(z)}},true);
   bentuk(aks,PK.map(([z,a,b])=>[z,a*1.03,b*(Z===4?.80:1)]),(z,ca)=>Z===0||Z===1?(z>.074*kk?s1.clone().multiplyScalar(.92):s1):s1,{b:.010});
   if(Z===1||Z===2){const h=Z===2?.115:.070;aks.tabung([0,.3,.7,.94,1].map(t=>({p:V(x0,.050+t*h,-.006),r:[(Z===2?.040:.036)*(1+t*.10+(t>.9?.05:0)),(Z===2?.043:.039)*(1+t*.08+(t>.9?.05:0))],c:t>.9?s2:s1,w:t<.4?[['foot_'+k,1]]:[['foot_'+k,1-t*.6],['calf_'+k,t*.6]]})),seg(18))}else aks.pasang(new THREE.TorusGeometry(.029*kk,.0065,8,20),M4(V(x0,.074*(Z===4?.84:1),-.010),[PI/2-.18,0,0],[1,1.05,1]),s2,[['foot_'+k,1]]);
   if(Z<2){for(let i=0;i<4;i++){const z=.022+i*.013,y=.010+spl(PK.map(p=>[p[0],p[2]]),z)+.0015;aks.tabung([-1,0,1].map(q=>({p:V(x0+q*.017,y-(q?.004:0),z+q*.003*(i%2?1:-1)),r:[.0036,.0026],c:kontras(c.sepatu1)==='ffffff'?putih:s2,w:w(z)})),6,{ref:V(0,1,0),t0:1,t1:1})}
    [-1,1].forEach(q=>aks.tabung([0,.5,1].map(t=>({p:V(x0+q*(.0345+t*.0005)*kk,lerp(.050,.022,t),lerp(-.012,.046,t)),r:[.0065,.0022],c:s2,w:w(lerp(-.012,.046,t))})),6,{ref:V(q,0,0),t0:1,t1:1}));aks.bola(V(x0,.078,.004),[.015,.018,.007],s1.clone().multiplyScalar(.9),[['foot_'+k,1]],{ni:7,nj:10,rot:[-.35,0,0]})}
   if(Z===2){aks.bola(V(x0+s*.040,.085,.0),[.004,.010,.010],col('f2c14e'),[['foot_'+k,1]],{ni:5,nj:8})}}
 })}
 // ---- rakit
 const root=new THREE.Group();root.userData.nc=true;root.add(B.akar);const sk=new THREE.Skeleton(B.B,B.inv),bahan=[],tex=[];
 const jala=(G,m)=>{if(!G.p.length){m.dispose();return null}const s=new THREE.SkinnedMesh(G.jadi(),m);s.castShadow=true;s.receiveShadow=!!o.studio;s.frustumCulled=false;s.userData.nc=true;s.bind(sk,new THREE.Matrix4());root.add(s);bahan.push(m);return s};
 const ct=(w,h,f)=>{const v=document.createElement('canvas');v.width=w;v.height=h;f(v);const t=new THREE.CanvasTexture(v);t.anisotropy=o.studio?8:2;tex.push(t);return t};
 const F=o.studio?1024:o.tex||(Q<1?256:512),tw=ct(F,F,v=>lukisWajah(v,K,false)),tt=o.thumb||Q<.8?null:ct(o.studio?1024:512,o.studio?1024:512,v=>lukisWajah(v,K,true));
 const mm=new THREE.MeshLambertMaterial({map:tw,skinning:true});jala(muka,mm);
 jala(kulit,new THREE.MeshLambertMaterial({vertexColors:true,skinning:true}));
 const ks=o.studio?1024:o.tex||(Q<1?256:512);jala(kain,new THREE.MeshLambertMaterial({map:ct(ks,ks,v=>lukisKain(v,c)),skinning:true,side:THREE.DoubleSide}));
 if(kain._h)jala(kain._h,new THREE.MeshLambertMaterial({vertexColors:true,skinning:true,side:THREE.DoubleSide}));
 jala(rambut,new THREE.MeshPhongMaterial({vertexColors:true,map:SERAT(),skinning:true,shininess:38,specular:new THREE.Color(.16,.15,.14),side:THREE.DoubleSide}));
 jala(aks,new THREE.MeshPhongMaterial({vertexColors:true,skinning:true,shininess:30,specular:new THREE.Color(.14,.14,.14),side:THREE.DoubleSide}));
 root.scale.setScalar(U.skala);
 // animasi: putaran tulang dipakai apa adanya, hanya tinggi pinggul yang disesuaikan
 const mx=new THREE.AnimationMixer(root),A={},y0=REST.L.find(r=>r.n==='pelvis').pos.y,y1=y0*U.kaki;
 if(!o.diam)REST.clips.forEach(k=>{const tr=[];k.tracks.forEach(t=>{const p=t.name.lastIndexOf('.'),n=t.name.slice(0,p),j=t.name.slice(p+1);if(j==='quaternion')tr.push(t);else if(j==='position'&&/pelvis$/.test(n)){const v=Float32Array.from(t.values);for(let i=1;i<v.length;i+=3)v[i]=y1+(v[i]-y0)*U.kaki;tr.push(new THREE.VectorKeyframeTrack(t.name,Array.from(t.times),Array.from(v)))}});A[k.name.replace('Adela_','')]=mx.clipAction(new THREE.AnimationClip(k.name,k.duration,tr))});
 if(A.Jump){A.Jump.setLoop(THREE.LoopOnce);A.Jump.clampWhenFinished=true}
 let kd=2+Math.random()*3,kt2=0;
 return{m:root,mx,A,cur:null,ava:1,c,K,U,J,
  pas:{bw:c.bawah,at:c.atas,hy:K.cy-J.head.y+.004,hr:.166*K.hk+(hj?.022:0),tw:(spl(LX,yS+.03)+.020)*2.05,th:.265,td:(spl(LZ,yS+.03)+.022)*2.05},
  kedip(dt){if(!tt)return;kd-=dt;if(kd<=0){kt2=.13;kd=2.2+Math.random()*3.5}if(kt2>0){kt2-=dt;mm.map=tt}else mm.map=tw},
  buang(){mx.stopAllAction();root.parent&&root.parent.remove(root);root.traverse(q=>{if(q.isSkinnedMesh)q.geometry.dispose()});bahan.forEach(b=>b.dispose());tex.forEach(t=>t.dispose());sk.dispose&&sk.dispose()}}}

/* ---------- avatar siap pakai ---------- */
const JADI=[
 ['Raka',{frame:0,rambut:4,rambutWarna:'1d1512',rambutUjung:'3a2a20',mata:1,alis:3,hidung:1,mulut:0,atas:5,atas1:'14305c',atas2:'f1b32b',bawah:0,bawah1:'33507f',sepatu:0,sepatu2:'f1b32b',wajah:7}],
 ['Kirana',{frame:1,rambut:12,rambutWarna:'3a2018',rambutUjung:'9a5a34',mata:2,bulu:2,alis:2,mulut:0,rona:1,atas:7,atas1:'e98aa5',atas2:'fff1e4',motif:0,bawah:0,bawah1:'5d7fb5',sepatu:4,sepatu1:'f2c5cf',sepatu2:'ffffff',iris:'6b3d1d',badan:6}],
 ['Aisyah',{frame:1,rambut:18,hijab:'3fa7a0',mata:1,bulu:2,alis:0,mulut:1,rona:1,atas:7,atas1:'f3e4cf',atas2:'3fa7a0',motif:6,bawah:6,bawah1:'2f6f73',sepatu:4,sepatu1:'f5f5f5',sepatu2:'3fa7a0',badan:7}],
 ['Bagas',{frame:0,kulit:'b97a50',rambut:6,mata:0,alis:3,hidung:2,mulut:2,atas:6,atas1:'d7263d',atas2:'ffffff',bawah:1,bawah1:'ffffff',sepatu:1,sepatu1:'20242e',sepatu2:'d7263d',wajah:1,tinggi:8}],
 ['Mei',{frame:1,kulit:'f4cfae',rambut:17,rambutWarna:'2b1b2e',rambutUjung:'c86aa8',mata:8,bulu:1,alis:1,mulut:3,rona:3,atas:4,atas1:'b79be8',atas2:'ffffff',gambar:5,bawah:5,bawah1:'4a3d73',sepatu:1,sepatu1:'ffffff',sepatu2:'b79be8',topi:0,badan:5}],
 ['Damar',{frame:0,kulit:'c98d5f',rambut:2,mata:9,alis:0,hidung:3,mulut:0,atas:8,motif:7,atas1:'5a3218',atas2:'e7b25a',bawah:0,bawah1:'23262e',sepatu:2,sepatu1:'3a2416',sepatu2:'8a5a30',topi:2,topiWarna:'15171c',wajah:0}],
 ['Nila',{frame:1,kulit:'d9a077',rambut:14,rambutWarna:'2a62c9',rambutUjung:'6fd3ee',alisWarna:'1f3f85',iris:'2f8fd0',mata:5,bulu:3,alis:5,mulut:4,atas:0,atas1:'ffd23f',atas2:'10335f',gambar:4,bawah:2,bawah1:'22304f',sepatu:0,sepatu1:'ffd23f',sepatu2:'2a62c9',topi:6,topiWarna:'2a62c9'}],
 ['Pak Jaya',{frame:0,kulit:'c08456',rambut:1,rambutWarna:'4a4642',rambutUjung:'6b6661',alisWarna:'3a3632',mata:4,alis:3,hidung:4,mulut:0,jambang:2,badan:13,atas:2,atas1:'e9eef5',atas2:'2f6fb1',motif:3,bawah:4,bawah1:'6a5b43',sepatu:2,sepatu1:'4a3222',sepatu2:'2a1c12',kacamata:2,wajah:2}]].map(([n,o])=>[n,bersih(Object.assign(bawaan(),o))]);
return{SKEMA,KEYS,bawaan,bersih,kode,baca,ambilRangka,siap,bangun,JADI,terang,gelap}})();
