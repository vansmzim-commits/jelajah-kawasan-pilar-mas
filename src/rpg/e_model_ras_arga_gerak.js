/* =====================================================================
   GERAK BANGSA ARGA v2.93 — naga dan warga yang bergerak luwes. Dimuat tepat sesudah e_model_ras_arga.js dan TIDAK mengubah
   bentuk, warna, atau teksturnya: semua lekukan dihitung di kartu grafis (vertex shader) lewat bahan milik tiap model.
     argLentur(mesh,jenis,U)  memasang lekukan pada satu mesh (bahannya disalin, programnya dipakai bersama)
       'ular'  punggung naga: gelombang dari kepala ke ekor, lengkung saat berbelok, dada bernapas
       'sayap' sayap berbulu Sembrani: siku dan pergelangan menekuk, bulu ikut mengatup saat dilipat
       'sirip' sirip lebar Bahari dan sayap Si Rukun: gelombang dari badan ke ujung
       'badan' badan warga: napas di dada, condong, putaran bahu, kain ikut berayun
       'sendi' lutut, pergelangan kaki, dan siku      'ekor' ekor warga      'muka' mulut saat bicara
   Pemakaian dari luar tetap sama: g.userData.gerak(t, kepak 0..1) untuk naga, g.userData.gerak(t, jalan, bicara) untuk warga.
   Naga menebak sendiri geraknya dari perpindahan letaknya: naik = mengepak kuat, datar = mengepak lalu meluncur, menukik = sayap
   ditarik. Isian tambahan (boleh kosong) di G.userData:
       sikap   'hinggap' (di darat, apa pun nilai kepak) atau 'mendarat' (menegakkan badan dan mengerem dengan sayap)
       laju    kecepatan m/s kalau yang bergerak dunianya, bukan naganya (kegiatan selancar)
   Warga: g.userData.sikap='naik' = duduk menunggang naga. Warga yang menjadi anak G naga ikut goyangan punggungnya sendiri.
   Hemat: jauh dari kamera dihitung lebih jarang; kedipan, tatapan, dan riak bulu hanya untuk yang dekat.
   ===================================================================== */
const ARGL={kam:new THREE.Vector3(),v:new THREE.Vector3(),q:new THREE.Quaternion(),m:new THREE.Matrix4(),naga:[]};
const argJ=(x,a,b)=>Math.max(a,Math.min(b,x)),argS=(a,b,x)=>{const u=argJ((x-a)/(b-a),0,1);return u*u*(3-2*u)};
// menuju nilai dengan halus, tidak bergantung pada jumlah bingkai per detik
const argKe=(o,k,x,v,dt)=>o[k]+=(x-o[k])*(1-Math.exp(-v*dt));
// acak halus -1..1 terhadap waktu (detik)
const argRiak=(t,s)=>Math.sin(t*.73+s)*.5+Math.sin(t*.31+s*2.7)*.35+Math.sin(t*1.27+s*5.1)*.15;

/* ---------- lekukan di kartu grafis ---------- */
const ARGG={
 // uA gelombang [samping belakang, samping depan, tegak belakang, tegak depan], uB [fase, rapat, pusat z, napas], uC lengkung [samping blk, samping dpn, tegak blk, tegak dpn], uD [panjang depan, panjang belakang, tinggi dada, z dada]
 // uL langkah kaki yang menyatu dengan badan [ayun, fase, batas tinggi kaki, angkat]
 ular:{u:{uA:4,uB:4,uC:4,uD:4,uL:4},g:`vec2 tlG(float z){float s=z-uB.z,d=step(0.,s),e=clamp((abs(s)-.35)/mix(uD.y,uD.x,d),0.,1.15),w=e*sqrt(e),f=uB.x+uB.y*z;
return vec2(mix(uA.x,uA.y,d)*w*sin(f)+mix(uC.x,uC.y,d)*e*e,mix(uA.z,uA.w,d)*w*sin(f+1.2)+mix(uC.z,uC.w,d)*e*e);}
void lentur(inout vec3 p,inout vec3 n){float g=exp(-(p.z-uD.w)*(p.z-uD.w)/1.3)*uB.w;p.x*=1.+g;p.y+=(p.y-uD.z)*g*.8;vec2 a=tlG(p.z),b=(tlG(p.z+.08)-a)/.08;
float kl=max(0.,uL.z-p.y);if(kl>0.){float fk=uL.y+(p.z>uB.z?0.:3.1416)+(p.x>0.?3.1416:0.);p.z+=uL.x*kl*sin(fk);p.y+=uL.w*max(0.,cos(fk))*min(1.,kl*5.);}p.z-=p.x*b.x*.9;p.xy+=a;n=normalize(vec3(n.x+n.z*b.x*-1.,n.y-n.z*b.y,n.z+n.x*b.x+n.y*b.y));}`},
 // uS [sisi, siku, pergelangan, ujung], uW [lipat bahu, siku, pergelangan, arah bulu], uV [angkat siku, angkat pergelangan, tekukan belakang, riak], uR [fase, sela lapisan]
 sayap:{a:'aS',u:{uS:4,uW:4,uV:4,uR:2},g:`void lentur(inout vec3 p,inout vec3 n){float s=aS.x,lg=step(5.,aS.y),b=max(0.,-(p.z+.11+.128*s));p.x*=uS.x;n.x*=uS.x;
float e=smoothstep(uS.y-.4,uS.y+.4,s),w=smoothstep(uS.z-.4,uS.z+.4,s),a0=uW.x,a1=a0+uW.y,a2=a1+uW.z,l0=min(s,uS.y),l1=clamp(s-uS.y,0.,uS.z-uS.y),l2=max(s-uS.z,0.),b1=uV.x,b2=uV.x+uV.y;
vec3 r=vec3(cos(a0),0.,-sin(a0))*l0+vec3(cos(a1)*cos(b1),sin(b1),-sin(a1)*cos(b1))*l1+vec3(cos(a2)*cos(b2),sin(b2),-sin(a2)*cos(b2))*l2;
r=mix(r,vec3(.06+.17*s,-.13*lg,.16-.27*s),smoothstep(.72,1.,uR.y));float bk=a0+e*uW.y+w*uW.z,ar=mix(bk,mix(bk,(aS.y-10.*lg)*(1.-.4*smoothstep(.6,1.,uR.y))+.05,uW.w),smoothstep(.08,.45,b)),bt=e*uV.x+w*uV.y;
vec3 o=vec3(p.x-s,p.y,p.z);o.y+=uV.z*b*b*.1+uV.w*b*.05*sin(uR.x+s*1.7-b*1.1)+uR.y*(.18-.06*s);
float c=cos(ar),d=sin(ar);o=vec3(o.x*c+o.z*d,o.y,-o.x*d+o.z*c);n=vec3(n.x*c+n.z*d,n.y,-n.x*d+n.z*c);
c=cos(bt);d=sin(bt);o.xy=vec2(o.x*c-o.y*d,o.x*d+o.y*c);n.xy=vec2(n.x*c-n.y*d,n.x*d+n.y*c);p=r+o;p.x*=uS.x;n.x*=uS.x;}`},
 // uS [panjang, ayun, fase, lengkung], uW [rapat ke ujung, rapat ke belakang, naik di pinggir belakang, -]
 sirip:{u:{uS:4,uW:4},g:`float srG(vec3 p){float u=min(1.1,abs(p.x)/uS.x);return uS.y*pow(u,1.5)*sin(uS.z-uW.x*u+uW.y*p.z)+uS.w*u*u+uW.z*u*max(0.,-p.z)*sin(uS.z-uW.x*u-.9);}
void lentur(inout vec3 p,inout vec3 n){float a=srG(p),dx=(srG(p+vec3(.05,0.,0.))-a)/.05,dz=(srG(p+vec3(0.,0.,.05))-a)/.05;p.y+=a;n=normalize(n+vec3(-dx*n.y,0.,-dz*n.y));}`},
 // uA [condong x, condong z, putar bahu, napas], uB [kain maju mundur, kain samping, -, -]
 badan:{u:{uA:4,uB:4},g:`void lentur(inout vec3 p,inout vec3 n){float h=smoothstep(1.3,2.2,p.y),q=(p.y-1.97)/.17,g=exp(-q*q)*uA.w,a=uA.z*h,c=cos(a),d=sin(a);p.z*=1.+g*(p.z>0.?1.:.45);p.x*=1.+g*.4;p.y+=g*.03;
p.xz=vec2(p.x*c+p.z*d,-p.x*d+p.z*c);n.xz=vec2(n.x*c+n.z*d,-n.x*d+n.z*c);p.xz+=uA.xy*h;float k=clamp((1.52-p.y)/.5,0.,1.5);p.z+=uB.x*clamp(p.x*5.,-1.,1.)*k*k;p.x+=uB.y*k*k;}`},
 // uA [y sendi 1, z sendi 1, sudut 1, -], uB [y sendi 2, z sendi 2, sudut 2, -]
 sendi:{u:{uA:4,uB:4},g:`void sdG(inout vec3 p,inout vec3 n,vec4 h,float l){float a=h.z*smoothstep(h.x+l,h.x-l,p.y),c=cos(a),d=sin(a),y=p.y-h.x,z=p.z-h.y;p.yz=vec2(h.x+y*c-z*d,h.y+y*d+z*c);n.yz=vec2(n.y*c-n.z*d,n.y*d+n.z*c);}
void lentur(inout vec3 p,inout vec3 n){sdG(p,n,uB,.05);sdG(p,n,uA,.11);}`},
 // uA [ayun, fase, lengkung, angkat]
 ekor:{u:{uA:4},g:`void lentur(inout vec3 p,inout vec3 n){float q=clamp((-p.y-p.z)/2.25,0.,1.05),w=q*sqrt(q);p.x+=uA.x*w*sin(uA.y-3.2*q)+uA.z*q*q;p.y+=uA.w*q*q*(1.+.35*sin(uA.y*.5-2.*q));}`},
 // uM bukaan mulut
 muka:{u:{uM:1},g:`void lentur(inout vec3 p,inout vec3 n){p.y-=uM*.016*smoothstep(.0425,.0385,p.y)*smoothstep(-.06,.0,p.y)*smoothstep(.062,.02,abs(p.x))*smoothstep(.07,.105,p.z);}`}};
const argUni=j=>{const U={};for(const k in ARGG[j].u){const n=ARGG[j].u[k];U[k]={value:n===1?0:n===2?new THREE.Vector2():new THREE.Vector4()}}return U};
const argTambal=(m,j,U,lama)=>{const J=ARGG[j],kep=(J.a?`attribute vec2 ${J.a};\n`:'')+Object.entries(J.u).map(([k,n])=>`uniform ${n===1?'float':'vec'+n} ${k};\n`).join('')+J.g+'\n';
 m.onBeforeCompile=function(s,r){lama&&lama.call(this,s,r);Object.assign(s.uniforms,U);s.vertexShader=kep+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n{vec3 pL=position;lentur(pL,objectNormal);}').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 nL=vec3(0.,1.,0.);lentur(transformed,nL);}')};return m};
function argLentur(o,j,U){const a=o.material,m=a.clone();m.extensions=a.extensions;argTambal(m,j,U,a.onBeforeCompile);const kc=a.customProgramCacheKey();m.customProgramCacheKey=()=>kc+'|lentur-'+j;o.material=m;o.userData.lentur=[j,U];return o}
// bayangan ikut melekuk; hanya dibuat saat bayangan menyala
function argBayang(o){if(o.customDepthMaterial||!o.userData.lentur)return;const[j,U]=o.userData.lentur,m=argTambal(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,skinning:false}),j,U);m.customProgramCacheKey=()=>'bayang|lentur-'+j;o.customDepthMaterial=m}
// titik sayap tahu bulunya berpangkal di mana: aS = [jarak pangkal bulu dari bahu, arah kipas bulu itu]. Tiap bulu adalah satu
// gugus titik yang terpisah, jadi pangkal dan ujungnya bisa dibaca langsung dari bentuknya. Tulang lengan memakai jaraknya sendiri
// (ditandai arah + 10). Saat dilipat penuh, pangkal bulu berjajar miring seperti sirap supaya sayapnya rapi menempel di badan.
function argPangkal(g){if(!g.attributes.aS){const P=g.attributes.position,n=P.count,A=new Float32Array(n*2),I=g.index,C=new Int32Array(n).map((_,i)=>i),akar=i=>{while(C[i]!==i)i=C[i]=C[C[i]];return i},kipas=s=>.75-.8*(4.6-s)/4.3;
  if(I)for(let i=0;i<I.count;i+=3){const a=akar(I.getX(i));for(let k=1;k<3;k++){const c=akar(I.getX(i+k));if(c!==a)C[c]=a}}
  // titik yang sama persis letaknya disatukan juga (tiap bulu punya dua sisi)
  const Z=new Map();for(let i=0;i<n;i++){const a=akar(i),x=Math.abs(P.getX(i)),z=P.getZ(i);let q=Z.get(a);if(!q)Z.set(a,q={x0:1e9,x1:-1e9,za:-1e9,zb:1e9,xa:0,xb:0});q.x0=Math.min(q.x0,x);q.x1=Math.max(q.x1,x);if(z>q.za){q.za=z;q.xa=x}if(z<q.zb){q.zb=z;q.xb=x}}
  const terpisah=Z.size>12;for(let i=0;i<n;i++){const q=Z.get(akar(i)),x=Math.abs(P.getX(i)),lengan=q.x1-q.x0>3.4;let s=lengan||!terpisah?x:q.xa,a=lengan||!terpisah?kipas(x):Math.atan2(q.xb-q.xa,q.za-q.zb);A[i*2]=argJ(s,0,4.6);A[i*2+1]=lengan?a+10:a}
  g.setAttribute('aS',new THREE.BufferAttribute(A,2))}argLonggar(g)}
// kotak pemeriksa layar dilonggarkan karena bentuknya melekuk keluar dari kotak aslinya
function argLonggar(g){if(g.userData.lg)return;g.userData.lg=1;g.computeBoundingSphere();g.boundingSphere.radius*=1.45}
// bentuk rinci dan ringkas bergantian dipasang monIsi, jadi diperiksa tiap kali dihitung
const argCek=(L,f)=>{for(const o of L)if(o.geometry!==o.userData.gL){o.userData.gL=o.geometry;f(o.geometry)}};

/* ---------- kelopak mata: letaknya dibaca dari mata() yang dipakai model ---------- */
{const f=mata;mata=function(R,x,y,z,r,iris,o={}){(R.ns=R.ns||[]).mt=[x,y,z,r,o.ry||0,o.ty||1.1,o.tz||.6,o.lid];return f(R,x,y,z,r,iris,o)}}
const argTutupG=()=>gget('argtutup',()=>{const g=new THREE.SphereGeometry(1.13,18,10,0,Math.PI*2,0,Math.PI/2);return g});
function argKelopak(kp){const N=NSL[kp.userData.nsk],T=N&&N.mt;if(!T||T[7]===undefined)return null;const[x,y,z,r,ry,ty,tz,lid]=T,G=new THREE.Group(),m=gget('argkm'+lid,()=>new THREE.MeshPhongMaterial({color:gelap(lid,.86),shininess:30,specular:0x1c2a20,side:THREE.DoubleSide}));
 G.userData.L=[1,-1].map(s=>{const a=new THREE.Group(),q=new THREE.Mesh(argTutupG(),m);a.position.set(x*s,y,z);a.rotation.set(0,ry*s,0);a.scale.set(r*1.03,r*ty*1.03,r*tz*1.12);a.add(q);q.userData.nc=true;G.add(a);return q});G.visible=false;kp.add(G);return G}
// kedip: kadang dua kali beruntun; mengembalikan 0 terbuka .. 1 tertutup
const argKedip=(K,dt)=>{K.w-=dt;if(K.w<=0){K.f+=dt/.17;if(K.f>=1){K.f=0;K.w=Math.random()<.18?.12:1.6+Math.random()*4.2}}return K.f>0?Math.sin(K.f*Math.PI):0};
const argKelip=(o,kp,buka,dt)=>{if(o.kl===undefined){o.kl=argKelopak(kp);if(!o.kl){o.kl=undefined;return}}const k=argKedip(o.kd_,dt);o.kl.visible=k>.02;if(k>.02)o.kl.userData.L.forEach(q=>q.rotation.x=-buka*.62+k*(1.42+buka*.62))};

/* ---------- jarak ke kamera, dan seberapa sering dihitung ---------- */
const argHemat=()=>GFX.r||HEMAT;
// [jarak, dihitung sekarang?]. dt yang terlewat dikumpulkan di o.dt
function argGilir(o,G,t,dekat){let dt=o.t===undefined?0:(t-o.t)/1000;if(dt<0||dt>1.5)dt=0;o.t=t;o.dt=(o.dt||0)+dt;const e=G.matrixWorld.elements;o.sk=Math.hypot(e[0],e[1],e[2])||1;ARGL.kam.setFromMatrixPosition(cam.matrixWorld);o.d=Math.hypot(e[12]-ARGL.kam.x,e[13]-ARGL.kam.y,e[14]-ARGL.kam.z);
 const h=argHemat(),D=dekat*(h?.55:1),n=o.d<D?1:o.d<D*3?(h?3:2):h?6:4;o.n=(o.n===undefined?Math.random()*n|0:o.n+1);o.dekat=o.d<D;if(o.awal===undefined){o.awal=1;return true}if(o.n%n)return false;return true}
const argAmbil=o=>{const d=Math.min(.1,o.dt);o.dt=0;return d};
// bagian badan dikenali dari kunci bentuknya (userData.nsk), jadi urutan pemasangan di berkas model boleh berubah
const argCari=(b,f)=>b.children.filter(q=>q.isGroup&&q.userData.nsk&&f.test(q.userData.nsk));

/* ---------- otak gerak naga: arah, tanjakan, belokan ---------- */
function argOtak(G){return{G,b:G.children[0],ph:Math.random()*6.28,s:Math.random()*99,kd_:{w:1+Math.random()*3,f:0},lipat:1,kuat:0,luncur:0,tukik:0,naik:0,belok:0,laju:0,pit:0,rem:0,lx:0,ly:0,fl:0,udara:0}}
function argRasa(o,dt,k){const e=o.G.matrixWorld.elements,L=o.lp;if(!L){o.lp=[e[12],e[13],e[14],Math.atan2(e[8],e[10])];return}if(dt<=0)return;const x=e[12]-L[0],y=e[13]-L[1],z=e[14]-L[2],h=Math.atan2(e[8],e[10]);let q=h-L[3];q=Math.atan2(Math.sin(q),Math.cos(q));L[0]=e[12];L[1]=e[13];L[2]=e[14];L[3]=h;
 const l=Math.hypot(x,y,z);if(l>30||Math.abs(q)>1.2)return;const v=l/dt;argKe(o,'laju',o.G.userData.laju||v,5,dt);argKe(o,'naik',v>.6?argJ(y/dt/(v+1.5),-1,1):0,5,dt);argKe(o,'belok',argJ(q/dt,-2,2),4,dt);o.hy=e[9]/o.sk}
// tatapan naga: ke pemain bila dekat, selain itu berpindah-pindah
function argTatap(o,dt,jauh,mx,my){const e=o.G.matrixWorld.elements,p=pl.position,X=p.x-e[12],Z=p.z-e[14],d=Math.hypot(X,Z);if((o.lw=(o.lw||0)-dt)<=0){o.lw=1.6+Math.random()*3.6;o.tx=(Math.random()*2-1)*mx*.8;o.ty=(Math.random()*1.4-.7)*my;o.ke=Math.random()<.75}
 let x=o.tx,y=o.ty;if(o.ke&&d<jauh&&d>1&&pl.visible){let a=Math.atan2(X,Z)-Math.atan2(e[8],e[10]);a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)<2.1){x=argJ(a,-mx,mx);y=argJ(Math.atan2((o.hk||3)*o.sk+e[13]-p.y-1.5,d),-my,my)}}argKe(o,'lx',x,2.6,dt);argKe(o,'ly',y,2.6,dt)}
// penunggang (warga yang menjadi anak G, atau saudaranya di dalam satu kelompok kecil) ikut punggung naganya
function argPenumpang(o,t){const G=o.G,b=o.b;if((o.pc=(o.pc||0)-1)<0){o.pc=40;const P=G.parent,L=[...G.children];if(P&&P.children.length<6&&!P.userData.siap_)L.push(...P.children);o.pn=L.filter(c=>c!==b&&c!==G&&c.userData.ras)}if(!o.pn.length)return;b.updateMatrix();G.updateMatrix();
 for(const c of o.pn){const u=c.userData,luar=c.parent!==G;if(!u.p0){u.p0=c.position.clone();if(luar)u.p0.applyMatrix4(ARGL.m.copy(G.matrix).invert());u.sikap='naik'}c.position.copy(u.p0).divideScalar(o.s0).applyMatrix4(b.matrix);c.quaternion.copy(b.quaternion);if(luar){c.position.applyMatrix4(G.matrix);c.quaternion.premultiply(G.quaternion)}u.gerak(t+300,0,0)}}
const argPasang=(o,jenis,U)=>{o.b.children.forEach(m=>{if(m.isMesh&&!m.userData.lentur)argLentur(m,jenis,U)})};
// lengkung punggung yang sama dengan tlG di kartu grafis, untuk menaruh kepala, sayap, dan kaki
function argTl(U,z){const A=U.uA.value,B=U.uB.value,C=U.uC.value,D=U.uD.value,s=z-B.z,d=s>=0,e=argJ((Math.abs(s)-.35)/(d?D.x:D.y),0,1.15),w=e*Math.sqrt(e),f=B.x+B.y*z;return[(d?A.y:A.x)*w*Math.sin(f)+(d?C.y:C.x)*e*e,(d?A.w:A.z)*w*Math.sin(f+1.2)+(d?C.w:C.z)*e*e]}
function argTempel(o,g,k=1){const p=g.userData.p0||(g.userData.p0=g.position.clone()),a=argTl(o.U,p.z),c=argTl(o.U,p.z+.08);g.position.set(p.x+a[0],p.y+a[1],p.z);return[(c[0]-a[0])/.08*k,-(c[1]-a[1])/.08*k]}

/* ---------- Sembrani ---------- */
{const buat=argSembrani;argSembrani=function(v=0,...sisa){const G=buat(v,...sisa),o=argOtak(G),b=o.b;o.s0=b.scale.x;o.hk=4;const U=o.U=argUni('ular'),kp=argCari(b,/-h$/)[0],sy=argCari(b,/-s-?1$/),kd=argCari(b,/-kd-?1$/),kk=argCari(b,/-k-?1$/);if(!kp||sy.length<2)return G;
 U.uD.value.set(2.7,6.4,1.9,.4);U.uB.value.set(0,.85,.6,0);argPasang(o,'ular',U);
 const S=sy.map(q=>{const s=/-s-1$/.test(q.userData.nsk)?-1:1,u=argUni('sayap');u.uS.value.set(s,1.4,3,4.6);const L=q.children.filter(m=>m.isMesh);L.forEach(m=>argLentur(m,'sayap',u));return{q,s,u,L,p:q.position.clone()}});
 const semua=()=>[...b.children.filter(m=>m.isMesh),...S.flatMap(w=>w.L)];o.kd=kd;o.kk=kk;o.kp=kp;ARGL.naga.push(o);o.jenis='sembrani';o.regang=6+Math.random()*16;o.rg=0;
 G.userData.gerak=(t,k=0)=>{if(!argGilir(o,G,t,70*Math.max(.6,o.sk||1)))return;const dt=argAmbil(o),T=t/1000,sk=G.userData.sikap,udara=sk==='hinggap'?0:k>.5?1:0,rem=sk==='mendarat'?1:0;
  S.forEach(w=>argCek(w.L,argPangkal));argCek(b.children.filter(m=>m.isMesh),argLonggar);if(GFX.g&&!o.by){o.by=1;semua().forEach(argBayang)}
  argRasa(o,dt,k);argKe(o,'udara',udara,udara?3.2:2.4,dt);const A=o.udara,nk=o.naik,mg=1-A;
  // kapan mengepak: menanjak dan mengerem selalu, datar bergantian dengan meluncur, menukik tidak
  const giliran=argS(-.25,.35,argRiak(T*.9,o.s)+nk*2.2+.12),tuk=argS(.16,.55,-nk);argKe(o,'tukik',udara?tuk*(1-rem):0,3.5,dt);argKe(o,'rem',rem,2.6,dt);
  argKe(o,'kuat',udara?Math.max(rem*1.15,giliran*(1-tuk)*(.72+.45*argS(0,.5,nk))):0,udara?2.6:4,dt);const Q=o.kuat;
  o.ph+=dt*6.283*(.72+.3*argS(0,.5,nk)+.42*o.rem)/Math.sqrt(argJ(o.sk*o.s0,.35,1.2))*(.35+.65*Math.min(1,Q*1.6));const th=o.ph+.42*Math.sin(o.ph),c=Math.cos(th),sn=Math.sin(th),up=Math.max(0,-sn);
  // di darat: sesekali merentangkan sayap, atau sekadar membetulkan letaknya
  if(!udara&&mg>.9){o.regang-=dt;if(o.regang<0){o.rg=1e-3;o.rj=Math.random()<.45?1:0;o.regang=13+Math.random()*20}}if(o.rg>0){o.rg+=dt/(o.rj?4.6:1.3);if(o.rg>=1)o.rg=0}
  const rb=o.rg>0?Math.sin(o.rg*Math.PI):0,buka=o.rj?argS(0,.62,rb):rb*.16,getar=o.rg>0?(o.rj?.16*Math.sin(o.rg*18)*argS(.6,1,rb):.05*Math.sin(o.rg*40)*rb):0;
  const F=argJ(mg*(1-buka)+A*(.05+.42*o.tukik+.3*up*Q*(1-.5*o.rem)),0,1),dkt=o.dekat;
  S.forEach(({q,s,u,p},i)=>{const lain=i?.12:0,W=u.uW.value,V=u.uV.value,bk=argJ(o.belok,-1,1)*s;
   const bahu=A*(Q*(.16+.66*c)+(1-Q)*(.13+.035*Math.sin(T*1.1+o.s)+.05*argRiak(T*2,o.s+i*3))-.12*o.tukik+.1*bk*(1-Q)+.22*o.rem)+mg*(-.42*(1-buka)+buka*(.62+getar));/* terlipat: menempel datar di sisi punggung, tidak menjuntai ke tanah */
   q.rotation.z=s*(bahu+getar*.4*(1-buka));q.rotation.x=A*Q*(.2*sn-.05)-.34*o.rem*A+mg*(-.1*(1-buka));q.rotation.y=0;argTempel(o,q);q.position.y+=mg*(1-buka)*.02;
   W.set(1.36*F,-2.74*F,2.86*F,argS(0,.75,F));V.set(A*(Q*.3*Math.sin(th-.25)+(1-Q)*.05),A*(Q*.46*Math.sin(th-.62)+(1-Q)*(.2+.05*Math.sin(T*1.9+i)))*(1-.6*o.tukik)+mg*buka*.12,A*(Q*.42*Math.sin(th-1.1)+(1-Q)*.06)-F*mg*.12,dkt?A*(.35+.65*Q)*argJ(o.laju/14,.3,1.3):0);u.uR.value.set(T*9+i,F)});
  // badan naik saat sayap turun, dan hidung mengikuti arah terbang
  const nap=Math.sin(T*(1.5-.3*A)+o.s);b.position.y=A*(-.24*Q*Math.cos(th-.55))*o.s0+mg*(.028*nap)*o.s0;
  argKe(o,'pit',A>.05?argJ(-(Math.asin(argJ(nk,-.95,.95))*.72-Math.asin(argJ(o.hy||0,-.95,.95)))-.52*o.rem,-.95,.8)*A:0,4,dt);b.rotation.x=o.pit+A*Q*.035*sn;
  // punggung: gelombang halus dari kepala ke ekor, melengkung saat berbelok, ekor turun saat mengerem
  const B=U.uB.value,a=U.uA.value,C=U.uC.value;o.fg=(o.fg||0)+dt*(A*(2.1+1.2*Q)+mg*.75);B.x=o.fg+o.s;B.w=(mg*.045+A*.02)*nap;a.set(mg*.42+A*.3,mg*.05+A*.09,mg*.07+A*(.16+.3*Q),mg*.03+A*(.06+.06*Q));
  if(dkt||A<.5)argTatap(o,dt,16,1.25,.45);const lx=mg*o.lx,ly=mg*o.ly;C.set(-o.belok*1.5*A+mg*.7*argRiak(T*.5,o.s+4),o.belok*.75*A+lx*.95,A*(-.5*o.rem-.12+.5*o.tukik*0)+mg*(-.12+.14*argRiak(T*.35,o.s)),A*(-.25*o.tukik-.12*(1-o.rem)+.3*o.rem)-mg*(.12*Math.max(0,ly)*2.2-.1));
  const m=argTempel(o,kp,.55);kp.rotation.set(m[1]+ly*.8-A*(o.pit*.72)+.03*Math.sin(T*1.3+o.s)-A*Q*.05*sn,m[0]+lx*.55+A*o.belok*.25,A*argJ(-o.belok*.12,-.3,.3)+mg*.12*argRiak(T*.6,o.s+9));
  // kaki: terlipat ke belakang saat terbang, menjulur ke depan saat mendarat
  const li=A*(1-o.rem);kd.forEach((q,i)=>{argTempel(o,q);q.rotation.x=li*1.12-A*o.rem*.5-b.rotation.x*mg+.03*A*sn*Q;q.rotation.z=(i?1:-1)*li*.1});kk.forEach((q,i)=>{argTempel(o,q);q.rotation.x=li*1.32-A*o.rem*.62;q.rotation.z=(i?1:-1)*li*.08});
  if(dkt&&!argHemat())argKelip(o,kp,.8,dt);argPenumpang(o,t)};
 G.userData.otak=o;G.userData.gerak(0,0);return G}}

/* ---------- Bahari ---------- */
{const buat=argBahari;argBahari=function(v=0,...sisa){const G=buat(v,...sisa),o=argOtak(G),b=o.b;o.s0=1;o.hk=.8;const U=o.U=argUni('ular'),kp=argCari(b,/-h$/)[0],fin=argCari(b,/-f\d-?1$/);if(!kp||fin.length<2)return G;
 U.uD.value.set(2.6,6.2,.75,.8);U.uB.value.set(0,.95,1.6,0);argPasang(o,'ular',U);
 const S=fin.map(q=>{const n=q.userData.nsk,s=/-1$/.test(n)?-1:1,j=+n.match(/-f(\d)/)[1],u=argUni('sirip');u.uS.value.x=j?1.9:3.2;q.children.forEach(m=>m.isMesh&&argLentur(m,'sirip',u));return{q,s,j,u,L:q.children.filter(m=>m.isMesh)}});ARGL.naga.push(o);o.jenis='bahari';o.kp=kp;
 G.userData.gerak=(t,k=0)=>{if(!argGilir(o,G,t,60*Math.max(.6,o.sk||1)))return;const dt=argAmbil(o),T=t/1000;S.forEach(w=>argCek(w.L,argLonggar));argCek(b.children.filter(m=>m.isMesh),argLonggar);if(GFX.g&&!o.by){o.by=1;b.children.forEach(m=>m.isMesh&&argBayang(m));S.forEach(w=>w.L.forEach(argBayang))}
  argRasa(o,dt,k);const cepat=Math.max(k>.5?1:0,argS(.8,5,o.laju));argKe(o,'kuat',cepat,2,dt);const Q=o.kuat,lompat=G.userData.lompat||0;argKe(o,'tukik',lompat,5,dt);const L=o.tukik;
  o.ph+=dt*(1.5+2.6*Q)/Math.sqrt(argJ(o.sk,.4,1.2))*(1-.5*L);const f=o.ph;
  S.forEach(({q,s,j,u})=>{argTempel(o,q);const X=u.uS.value,g=f-j*1.15;X.y=(j?.26:.5)*(.45+.55*Q)*(1-.35*L);X.z=g;X.w=(j?.05:.1)+.42*L*(j?.6:1)-.1*Q;u.uW.value.set(j?1.3:1.7,j?.9:.75,.07+.05*Q,0);q.rotation.z=s*((.1+.16*Q)*Math.sin(g+.5)+.1*L+.05*o.belok*s);q.rotation.x=(.06+.1*Q)*Math.sin(g+1.4)-.2*L;q.rotation.y=s*(.08*Math.sin(g-.6)+.28*L)});
  const B=U.uB.value;B.x=f*.92+o.s;B.w=.028*Math.sin(T*1.2+o.s);U.uA.value.set(.34+.34*Q,.05+.05*Q,.1+.16*Q,.03+.04*Q);if(Q<.6&&o.dekat)argTatap(o,dt,14,.8,.3);const di=1-Q;U.uC.value.set(-argJ(o.belok,-.8,.8)*1.2+.5*di*argRiak(T*.4,o.s),o.belok*.6+.3*di*o.lx,-.05-.55*L*argJ(o.naik*1.4,-1,1),.06+.3*L*argJ(o.naik,-1,1));
  b.position.y=(.05+.07*Q)*Math.sin(f+.8)*(1-L);argKe(o,'pit',argJ(-(Math.asin(argJ(o.naik,-.95,.95))*.85-Math.asin(argJ(o.hy||0,-.95,.95)))*Math.max(Q,L),-1,1),5,dt);b.rotation.x=o.pit+(.02+.03*Q)*Math.sin(f+2.2);b.rotation.z=.04*Math.sin(f*.5+o.s)*(1-Q*.5);
  const m=argTempel(o,kp,.6);kp.rotation.set(m[1]+di*o.ly*.6-o.pit*.4*Q,m[0]+di*o.lx*.7+o.belok*.3,.05*Math.sin(f*.5));if(o.dekat&&!argHemat())argKelip(o,kp,.8,dt);argPenumpang(o,t)};
 G.userData.otak=o;G.userData.gerak(0,0);return G}}

/* ---------- Si Rukun ---------- */
{const buat=argRukun;argRukun=function(...sisa){const G=buat(...sisa),o=argOtak(G),b=o.b;o.s0=1;o.hk=1;const U=o.U=argUni('ular'),kp=argCari(b,/-h$/)[0],sy=argCari(b,/-s-?1$/),ek=argCari(b,/-e$/)[0];if(!kp||sy.length<2)return G;
 U.uD.value.set(.6,1.15,.58,-.05);U.uB.value.set(0,4,-.05,0);U.uL.value.set(0,0,.33,0);argPasang(o,'ular',U);const SY=sy.map(q=>{const s=/-s-1$/.test(q.userData.nsk)?-1:1,u=argUni('sirip');u.uS.value.x=.8;q.children.forEach(m=>m.isMesh&&argLentur(m,'sirip',u));return{q,s,u}});ARGL.naga.push(o);o.jenis='rukun';o.kp=kp;
 G.userData.gerak=(t,k=0)=>{if(!argGilir(o,G,t,34))return;const dt=argAmbil(o),T=t/1000,ud=k>.5&&G.userData.sikap!=='hinggap'?1:0;if(GFX.g&&!o.by){o.by=1;b.traverse(m=>m.isMesh&&argBayang(m))}argCek(b.children.filter(m=>m.isMesh),argLonggar);
  argRasa(o,dt,k);argKe(o,'udara',ud,4,dt);const A=o.udara,mg=1-A,jln=mg*argS(.4,2.5,o.laju);o.ph+=dt*(A*(13-3*argS(.9,1.8,o.sk))+mg*2.4+jln*8.5);const c=Math.cos(o.ph),sn=Math.sin(o.ph);
  // sesekali mengepak girang di tempat, seperti anak burung belajar terbang
  if((o.regang=(o.regang===undefined?5:o.regang)-dt)<0&&mg>.9){o.rg=1e-3;o.regang=7+Math.random()*9}if(o.rg>0){o.rg+=dt/1.5;if(o.rg>=1)o.rg=0}const gr=o.rg>0?Math.sin(o.rg*Math.PI):0,gf=Math.sin(T*24);
  SY.forEach(({q,s,u})=>{q.rotation.z=s*(A*(.15+.66*c)+mg*(-.3*(1-gr)+gr*(.35+.55*gf)+.03*Math.sin(T*2)));q.rotation.y=s*(A*.1+mg*1.05*(1-gr*.85));q.rotation.x=A*.25*sn;u.uS.value.set(.8,0,0,A*.28*sn+gr*.2*Math.cos(T*24)+.02)});
  const B=U.uB.value;B.x=(o.fg=(o.fg||0)+dt*(3+A*4+jln*6))+o.s;B.w=.035*Math.sin(T*2.6+o.s);U.uA.value.set(.13+.06*jln+.05*A,.008,.025+.05*A,.006);U.uL.value.set(jln*.55+A*.12,o.ph,.33,jln*.06);if(o.dekat)argTatap(o,dt,12,1.1,.5);U.uC.value.set(-o.belok*.2+.1*argRiak(T*.8,o.s),mg*o.lx*.06+o.belok*.05,.05*argRiak(T*.5,2)+.07*gr-.05*A,.02*gr);
  b.position.y=.012*Math.sin(T*2.6)*mg+A*(.3-.05*c)+gr*.05+jln*.035*Math.abs(Math.sin(o.ph*.5));argKe(o,'pit',A*argJ(-(Math.asin(argJ(o.naik,-.95,.95))*.6-Math.asin(argJ(o.hy||0,-.95,.95))),-.6,.6)-gr*.1,5,dt);b.rotation.set(o.pit,0,jln*.07*Math.sin(o.ph*.5));
  const m=argTempel(o,kp,.5);kp.rotation.set(m[1]+mg*o.ly*.7+.05*Math.sin(T*2.6)-o.pit*.6,m[0]+(mg+.4*A)*o.lx*.8,.25*argRiak(T*.9,o.s+3)*mg);if(ek){const e=argTempel(o,ek,1);ek.rotation.set(e[1],e[0]+.2*Math.sin(o.fg*1.1),0)}
  if(o.dekat&&!argHemat())argKelip(o,kp,.95,dt)};
 G.userData.otak=o;G.userData.gerak(0,0);return G}}

/* ---------- warga Arga ---------- */
{const buat=argBadan;argBadan=function(b,g,v,o_={}){const B_=buat(b,g,v,o_),{kp,tg,kk,tl}=B_;if(!kp||!tl)return B_;
 const o={G:g,b,s:Math.random()*99,ph:Math.random()*6.28,kd_:{w:1+Math.random()*4,f:0},j:0,c:0,lx:0,ly:0,hw:0,naik:0,belok:0,mul:0,isy:0,laju:0},U=argUni('badan'),E=argUni('ekor'),M=argUni('muka'),K=kk.map(q=>{const u=argUni('sendi');u.uA.value.set(-.68,-.045,0,0);u.uB.value.set(-1.34,-.02,0,0);return{q,u,p:q.position.clone()}}),H=tg.map(q=>{const u=argUni('sendi');u.uA.value.set(-.4,.03,0,0);u.uB.value.set(-.76,.07,0,0);return{q,u,p:q.position.clone()}}),kp0=kp.position.clone(),tl0=tl.position.clone();
 // tangan yang memegang tongkat, gong, atau tombak tidak ikut menekuk
 const pegang=q=>q.children.some(c=>c.isGroup);
 const siap=()=>{if(o.siap)return;o.siap=1;const p=(L,j,u)=>L.forEach(m=>m.isMesh&&!m.userData.lentur&&argLentur(m,j,u));p(b.children,'badan',U);p(kp.children.filter(m=>m.isMesh),'muka',M);p(tl.children,'ekor',E);K.forEach(k=>p(k.q.children,'sendi',k.u));H.forEach(h=>{h.peg=pegang(h.q);if(!h.peg)p(h.q.children,'sendi',h.u)});o.L=[];b.traverse(m=>{if(m.isMesh&&m.userData.lentur)o.L.push(m)})};
 g.userData.otak=o;g.userData.gerak=(t,j=0,c=0)=>{if(!argGilir(o,g,t,26))return;siap();const dt=argAmbil(o),T=t/1000+o.s,h=argHemat();if(GFX.g&&!o.by){o.by=1;o.L.forEach(argBayang)}argCek(o.L,argLonggar);
  const e=g.matrixWorld.elements,yw=Math.atan2(e[8],e[10]);if(o.yw!==undefined&&dt>0){let q=yw-o.yw;q=Math.atan2(Math.sin(q),Math.cos(q));argKe(o,'belok',Math.abs(q)>1.4?0:argJ(q/dt,-3,3),6,dt)}o.yw=yw;
  argKe(o,'naik',g.userData.sikap==='naik'?1:0,8,dt);if(g.userData.sikap==='naik'&&o.awal===1){o.naik=1;o.awal=2}const N=o.naik,ptr=argJ(Math.abs(o.belok)*.5-.12,0,.55)*(1-N);
  argKe(o,'j',Math.max(j,ptr*(1-j)),7,dt);argKe(o,'c',c?1:0,5,dt);const J=o.j*(1-N),D=o.c,sk=argJ(o.sk,.4,1.4);
  // langkah: panjangnya sepanjang kaki, jadi telapak tidak meluncur di tanah
  o.ph+=dt*6.283*(j>.05?1.5*Math.max(.35,j)/(2.02*sk):.95)*(J>.02?1:0);const f=o.ph,A=.37*J*(j>.05?1:.45),diam=1-J,W=argS(-.35,.35,argRiak(T*.32,1))*2-1;/* berat badan pindah kaki */
  const P=U.uA.value;const bx=diam*(1-N)*.03*W+J*.022*Math.sin(f+1.57);P.set(-bx*.7,J*.045+N*.05-D*.02+.012*Math.sin(T*.7)*diam,-A*.55*Math.sin(f)+diam*.05*argRiak(T*.4,3)+D*.1*Math.sin(T*2.1),.055*Math.sin(T*(1.55+J*1.6)));
  b.position.x=bx;b.position.y=J*(.024*Math.cos(2*f)-.03)-.008*diam*Math.abs(W);b.rotation.z=J*.022*Math.sin(f+1.57)-diam*(1-N)*.012*W;U.uB.value.set(A*.16*Math.sin(f),-bx*.6+J*.012*Math.sin(f*1+.6),0,0);
  K.forEach(({q,u,p},i)=>{const s=i?1:-1,a=f+(i?Math.PI:0),sw=Math.max(0,Math.cos(a));let pg=-A*Math.sin(a)-J*.06,lt=J*(.12+.95*Math.pow(sw,1.5)*(j>.05?1:.7)),tk=J*(-.16*sw);const tumpu=diam*(1-N)*argJ(s*W,-1,1);pg-=Math.max(0,-tumpu)*.13;lt+=Math.max(0,-tumpu)*.26;
   q.rotation.set(pg*(1-N)-1.02*N,0,N*s*.62-b.rotation.z+s*.015);q.position.set(p.x,p.y,p.z);u.uA.value.z=lt*(1-N)+1.18*N;u.uB.value.z=-(pg+lt+tk*-1)*(1-N)*.92+N*.25});
  // lengan berlawanan dengan kaki, siku ikut menekuk; saat bicara satu atau dua tangan ikut bercerita
  const cc=Math.cos(P.z),ss=Math.sin(P.z);if((o.isT=(o.isT||0)-dt)<=0){o.isT=1.3+Math.random()*2;o.isK=Math.random()<.5?1:Math.random()<.6?0:2}
  H.forEach(({q,u,p,peg},i)=>{const s=i?1:-1,a=f+(i?0:Math.PI),ay=-A*.85*Math.sin(a)*-1,is=D*(o.isK===2||o.isK===i?1:.18);o['h'+i]=(o['h'+i]||0)+(is-(o['h'+i]||0))*(1-Math.exp(-5*dt));const I=o['h'+i];
   q.position.set(p.x*cc+P.x*.93,p.y+P.w*.12,p.z-p.x*ss+P.y*.93);q.rotation.set(ay-.04-I*(.55+.16*Math.sin(T*3.1+i*2))-N*.62,-N*s*.22-I*s*.25,s*(.07+.012*Math.sin(T*1.55)+I*.16)-diam*(1-N)*.02*W-b.rotation.z);
   if(!peg){u.uA.value.z=-(.16+.03*Math.sin(T*.9+i)+J*(.28+.22*Math.sin(a))+I*(.95+.32*Math.sin(T*3.1+i*2+.9))+N*.7);u.uB.value.z=-I*.25*Math.sin(T*3.1+i*2+1.8)}});
  // kepala: menoleh ke pemain (menunduk karena pemain lebih pendek), selain itu melihat-lihat; mengangguk saat bicara
  if(!h||o.dekat){const p=pl.position,X=p.x-e[12],Z=p.z-e[14],d=Math.hypot(X,Z);if((o.hw-=dt)<=0){o.hw=1.8+Math.random()*3.5;o.tx=(Math.random()*2-1)*.6*(J>.3?.5:1);o.ty=(Math.random()-.4)*.16}
   let x=o.tx||0,y=o.ty||0;if(d<11&&d>.6&&N<.5&&pl.visible){let a=Math.atan2(X,Z)-yw;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)<1.75){x=argJ(a,-.95,.95);y=argJ(Math.atan2(2.45*o.sk+e[13]-p.y-1.5,d),-.35,.55)}}argKe(o,'lx',x,4.5,dt);argKe(o,'ly',y,4.5,dt)}
  kp.position.set(kp0.x+P.x*1.02,kp0.y+P.w*.06,kp0.z+P.y*1.02);kp.rotation.set(o.ly-P.y*.4+D*.055*Math.sin(T*4.3)+J*.015*Math.sin(2*f)+N*-.05,o.lx-P.z*0+.03*Math.sin(T*.8),-o.lx*.1+.03*argRiak(T*.6,7)+D*.04*Math.sin(T*2.2)-b.rotation.z);
  if(o.dekat){argKe(o,'mul',D*Math.max(0,.5+.5*Math.sin(T*13)*Math.sin(T*5.3+1)),22,dt);M.uM.value=o.mul;if(!h)argKelip(o,kp,.9,dt)}else M.uM.value=0;
  // ekor: ayunan merambat ke ujung, menyeimbangkan langkah, sesekali menjentik
  tl.position.copy(tl0);tl.rotation.set(-J*.16-N*.55+.03*Math.sin(T*.6),.1*argRiak(T*.7,5)-A*.35*Math.sin(f),0);const jt=Math.pow(Math.max(0,argRiak(T*.55,11)),4);E.uA.value.set(.15+.16*J+.35*jt,T*(1.7)+(o.eg=(o.eg||0)+dt*(J*3+jt*7)),.22*argRiak(T*.45,8)-o.belok*.16,.1+.16*J+.5*N+.06*argRiak(T*.5,2))};
 return B_}}
