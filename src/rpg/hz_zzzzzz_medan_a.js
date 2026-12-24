/* =====================================================================
   MEDAN TITAN v2.27 (a) — wilayah: tanah, enam daerah, pos, dan hiasan.
   Dunia terbuka khusus robot RAKSA, bergaris tengah sekitar 1,1 km, di z sekitar -3000 (masih
   dianggap "Bulan" oleh diBln, jadi langit dan Bumi ikut dipakai). Hanya dimasuki
   dengan robot (mdMasuk di bagian c). Dibangun saat pertama kali dimasuki.
     a : tanah, daerah, bangunan, langit      b : titan, Kolosus, dan pertarungan
     c : misi, papan, peta, masuk dan pulang
   Koordinat di sini memakai u,w = jarak dari pusat wilayah MDC.
   Tinggi tanah dibaca dari kisi yang sama dengan jaringnya: tgM(x, z) dunia.
   ===================================================================== */
const MDC=[1200,-3000],MDR=560,MDN={on:false,siap:false,G:new THREE.Group(),area:[],gerak:[],E:[],P:[],TG:[],DR:[],GL:[],sas:[],bid:null,kunci:null,cz:1,t:0};
MDN.G.userData.nc=true;MDN.G.visible=false;scene.add(MDN.G);
const mdB=(u,w)=>[MDC[0]+u,MDC[1]+w],diMdn=p=>p.z<-2200&&p.x>400&&p.x<3000&&!(window.__diKapal&&p===pl.position);

/* ---------- daerah, pos, sarang, kapsul ---------- */
// at pusat, lv, c warna tanah, f kabut, l warna cahaya
const MDZ=[
 {n:'Padang Kawah',ic:'🌑',at:[0,300],lv:104,c:0x7d849c,f:0x141a30,l:0x67e8f9},
 {n:'Hutan Kristal',ic:'💎',at:[-360,110],lv:110,c:0x7d74b0,f:0x1f1646,l:0xc084fc},
 {n:'Ngarai Lava',ic:'🌋',at:[370,110],lv:116,c:0x6d4b45,f:0x32130c,l:0xff8a3c},
 {n:'Reruntuhan Purba',ic:'🏛️',at:[-280,-290],lv:121,c:0xb39a72,f:0x2a2214,l:0x5bffd0},
 {n:'Sarang Titan',ic:'🕸️',at:[290,-300],lv:126,c:0x4f7260,f:0x0c2a22,l:0x86efac},
 {n:'Kawah Raja',ic:'👑',at:[0,-60],lv:130,c:0x77435a,f:0x2c0c1c,l:0xff5a7a}];
const MDPOS=[['Pos Fajar',120,335],['Pos Kristal',-235,185],['Pos Bara',235,110],['Pos Prasasti',-185,-195],['Pos Duri',175,-240]].map(([n,u,w],i)=>({n,i,u,w,x:MDC[0]+u,z:MDC[1]+w}));
const MDMP=[0,455],MDGB=[0,503];// perkemahan tempat robot datang, dan gerbang pulang di belakangnya
const MDSR=[[215,420],[-50,185],[-450,215],[-330,-60],[515,60],[-440,-190],[-90,-420],[185,-440],[450,-190]].map(([u,w],i)=>({i,u,w,x:MDC[0]+u,z:MDC[1]+w,mati:-1e9}));
const MDKP=[[45,190],[-500,30],[340,300],[-60,-290],[490,-70]].map(([u,w],i)=>({i,u,w,x:MDC[0]+u,z:MDC[1]+w}));
const MDKL=[['kura',-140,340],['ular',-400,95],['kala',395,115],['arca',-320,-310],['gurita',320,-325],['raja6',0,-60]].map(([t,u,w],i)=>({t,i,u,w,x:MDC[0]+u,z:MDC[1]+w,R:i===5?125:i===2?95:105,mati:-1e9}));
const mdZona=(x,z)=>{const u=x-MDC[0],w=z-MDC[1];if(Math.hypot(u,w+60)<172)return 5;let b=0,d=1e9;for(let i=0;i<5;i++){const q=Math.hypot(u-MDZ[i].at[0],w-MDZ[i].at[1]);if(q<d){d=q;b=i}}return b};

/* ---------- tanah ---------- */
const _h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},der2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const a=_h2(i,j),b=_h2(i+1,j),c=_h2(i,j+1),d=_h2(i+1,j+1);return a+(b-a)*f+(c-a)*g+(a-b-c+d)*f*g};
const MDLV=[u=>205+30*Math.sin(u*.017)+9*Math.sin(u*.051),u=>15+34*Math.sin(u*.015+2)+9*Math.sin(u*.047+1)];// dua sungai lava
const MDKW=[[-20,250,30],[60,265,22],[-215,400,34],[170,240,26],[-60,395,20],[270,375,30],[-270,300,24],[-10,120,28],[-140,-440,30],[60,-350,26],[-480,120,24]];
const MDF=[[...MDMP,46],...MDPOS.map(q=>[q.u,q.w,30]),...MDKL.slice(0,5).map(q=>[q.u,q.w,62,.75]),...MDSR.map(q=>[q.u,q.w,18]),...MDKP.map(q=>[q.u,q.w,15]),[...MDGB,32]];
function tgMentah(u,w){const r=Math.hypot(u,w),z5=Math.hypot(u,w+60);let h=(der2(u/150+9,w/150+4)-.5)*30+(der2(u/52,w/52+7)-.5)*9+(der2(u/18+3,w/18)-.5)*1.8;
 const m=der2(u/88+31,w/88+17)*.72+der2(u/34+5,w/34+61)*.28,dk=halus(190,260,z5);h+=(halus(.6,.655,m)*17+halus(.735,.775,m)*15)*dk;
 for(const[a,b,s]of MDKW){const d=Math.hypot(u-a,w-b)/s;if(d<1.7)h+=d<1?-s*.2*(1-d*d)*1.15+s*.16*halus(.7,1,d):s*.16*(1-halus(1,1.7,d))}
 // ngarai lava
 if(u>150){const k=halus(160,215,u)*(1-halus(505,560,u));for(const f of MDLV){const d=Math.abs(w-f(u));if(d<44)h+=(-13-h)*k*(1-halus(13,33,d))}}
 // kawah raksasa di tengah dengan empat celah masuk
 if(z5<262){const a=Math.atan2(u,w+60),c=halus(.72,.93,Math.abs(Math.cos(a*2+.35))),bb=halus(128,165,z5)*(1-halus(176,238,z5));h=h*halus(150,235,z5)+bb*34*(1-c*.97)+(z5<140?(der2(u/20,w/20)-.5)*1.6:0)}
 return h}
const _mf=MDF.map(([a,b])=>tgMentah(a,b));
function tgHit(u,w){let h=tgMentah(u,w);MDF.forEach(([a,b,s,k=1],i)=>{const d=Math.hypot(u-a,w-b);if(d<s*1.75){const q=(1-halus(s,s*1.75,d))*k;h+=(Math.max(-4,Math.min(12,_mf[i]))-h)*q}});const r=Math.hypot(u,w);if(r>545){const t=halus(545,650,r);h+=t*(70+44*der2(u/40+2,w/40+8)+26*der2(u/16,w/16))}return h}
const KSI=GFX.r?8:5,KSNM=Math.ceil(1360/KSI),KS0=-KSNM*KSI/2;let KSHM=null;
function tgM(x,z){if(!KSHM)return 0;const a=(x-MDC[0]-KS0)/KSI,b=(z-MDC[1]-KS0)/KSI,i=Math.max(0,Math.min(KSNM-1,Math.floor(a))),j=Math.max(0,Math.min(KSNM-1,Math.floor(b))),f=Math.max(0,Math.min(1,a-i)),g=Math.max(0,Math.min(1,b-j)),k=j*(KSNM+1)+i,A=KSHM[k],B_=KSHM[k+1],C=KSHM[k+KSNM+1],D=KSHM[k+KSNM+2];return f+g<1?A+(B_-A)*f+(C-A)*g:D+(C-D)*(1-f)+(B_-D)*(1-g)}
{const f=groundAt;groundAt=function(x,z,y){return z<-2200&&x>400&&KSHM?tgM(x,z):f(x,z,y)}}
{const f=langitDarat;langitDarat=(x,z)=>z<-2200&&x>400?Math.hypot(x-MDC[0],z-MDC[1])<MDR:f(x,z)}

/* penghalang sendiri: [x, z, r, tinggi puncak], dicari lewat petak 40 m */
const MDK=new Map(),mdKk=(x,z)=>Math.floor(x/40)*4096+Math.floor(z/40);
const mdPadat=(x,z,r,h)=>{const y=tgM(x,z)+h;for(let a=Math.floor((x-r-4)/40);a<=Math.floor((x+r+4)/40);a++)for(let b=Math.floor((z-r-4)/40);b<=Math.floor((z+r+4)/40);b++){const k=a*4096+b;MDK.has(k)?MDK.get(k).push([x,z,r,y]):MDK.set(k,[[x,z,r,y]])}};
function mdHalang(x,z,y){const p=pl.position;if(Math.hypot(x-MDC[0],z-MDC[1])>MDR&&Math.hypot(x-MDC[0],z-MDC[1])>Math.hypot(p.x-MDC[0],p.z-MDC[1]))return true;
 const L=MDK.get(mdKk(x,z));if(L)for(const[a,b,r,t]of L){if(p.y>t-1)continue;const d=Math.hypot(x-a,z-b);if(d<r+2.6&&d<Math.hypot(p.x-a,p.z-b))return true}
 // tebing curam tidak bisa didaki berjalan; pakai jet
 const dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz)||1,a=tgM(p.x+dx/l*4,p.z+dz/l*4);return a>p.y+5.2&&a-tgM(p.x,p.z)>5.2}
const mdJalan=(x,z)=>mdHalang(x,z);

/* ---------- alat bangun ---------- */
const LAVAMM=new THREE.ShaderMaterial({uniforms:{t:{value:0},kf:{value:new THREE.Color()},kd:{value:new THREE.Vector2(200,700)}},vertexShader:'varying vec2 q;varying float d;void main(){q=position.xz;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}',
 fragmentShader:'varying vec2 q;varying float d;uniform float t;uniform vec3 kf;uniform vec2 kd;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=mod(q,1024.)*.11;float a=n(p+vec2(t*.1,0.)+n(p*1.7-t*.06)*1.4),b=n(p*2.6-vec2(t*.16,0.));float k=smoothstep(.34,.72,a*.7+b*.3);vec3 c=mix(vec3(1.,.72,.2),vec3(.9,.22,.03),smoothstep(0.,.5,k));c=mix(c,vec3(.2,.05,.03),smoothstep(.55,1.,k));gl_FragColor=vec4(mix(c,kf,smoothstep(kd.x,kd.y,d)*.85),1.);}'});
/* bahan batu dan tanah: tiga arah proyeksi supaya tebing tidak melar, retakan, lapisan batu, dan kerikil timbul.
   Hanya untuk mode Normal dan Tinggi; mode Ringan memakai bahan polos yang lama. */
const teksBatu=()=>gget('mdtx',()=>{const n=256,r=ACAK(911),K={},ks=f=>K[f]||(K[f]=Float32Array.from({length:f*f},()=>r())),nz=(x,y,f)=>{const T=ks(f),a=x*f/n,b=y*f/n,i=Math.floor(a),j=Math.floor(b);let u=a-i,v=b-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const g=(p,q)=>T[(q%f)*f+p%f];return(g(i,j)*(1-u)+g(i+1,j)*u)*(1-v)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*v},D=new Uint8Array(n*n*4),kw=[],PS={},sel=(x,y,g)=>{const T=PS[g]||(PS[g]=Array.from({length:g*g},()=>[r(),r()])),a=x*g/n,b=y*g/n,i=Math.floor(a),j=Math.floor(b);let d1=9,d2=9;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const t=T[((j+q)%g+g)%g*g+((i+p)%g+g)%g],d=Math.hypot(i+p+t[0]-a,j+q+t[1]-b);if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}return d2-d1};
 for(let i=0;i<150;i++)kw.push([r()*n,r()*n,1.5+Math.pow(r(),4)*13]);const kr=new Float32Array(n*n);kw.forEach(([a,b,c])=>{const m=Math.ceil(c*1.5);for(let y=-m;y<=m;y++)for(let x=-m;x<=m;x++){const d=Math.hypot(x,y)/c;if(d>1.5)continue;const k=(((Math.floor(b)+y)%n+n)%n)*n+((Math.floor(a)+x)%n+n)%n;kr[k]+=d<1?-(1-d*d)*.5+d*d*d*.22:.22*(1-(d-1)*2)}});
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=y*n+x,w=nz(x,y,8)*9,f=nz(x,y,6)*.4+nz(x,y,14)*.27+nz(x,y,34)*.18+nz(x,y,80)*.15,rt=Math.min(1,.12+Math.min(sel(x+w,y+f*22,7)*3.4,.35+sel(x+f*14,y+w,17)*3.2));D[k*4]=f*255;D[k*4+1]=rt*255;D[k*4+2]=Math.max(0,Math.min(1,.5+kr[k]))*255;D[k*4+3]=255}
 const t=new THREE.DataTexture(D,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t});
/* empat lampu sesaat dari ledakan dan laser, dihitung di bahan tanah dan batu */
const LMV={value:[0,1,2,3].map(()=>new THREE.Vector4(0,-9999,0,1))},LMC={value:[0,1,2,3].map(()=>new THREE.Vector3())};
function bahanBatu(tanah){const m=new THREE.MeshPhongMaterial({vertexColors:true,specular:tanah?0x0c0c10:0x1c1c22,shininess:tanah?8:20});m.extensions={derivatives:true};m.onBeforeCompile=q=>{q.uniforms.tB={value:teksBatu()};q.uniforms.uLv=LMV;q.uniforms.uLc=LMC;
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;varying vec3 wN;').replace('#include <project_vertex>',`#include <project_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  wP=(modelMatrix*wq).xyz-vec3(${MDC[0]}.,0.,${MDC[1]}.);wN=normalize(mat3(modelMatrix)*wn);`);
 q.fragmentShader=q.fragmentShader.replace('#include <lights_phong_pars_fragment>',`#include <lights_phong_pars_fragment>
  varying vec3 wP;varying vec3 wN;uniform sampler2D tB;uniform vec4 uLv[4];uniform vec3 uLc[4];
  vec3 tigaA(vec3 p,vec3 b,float s){return texture2D(tB,p.zy*s).xyz*b.x+texture2D(tB,p.xz*s).xyz*b.y+texture2D(tB,p.xy*s).xyz*b.z;}
  vec3 timbul(vec3 n,float h){vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),a=cross(dy,n),b=cross(n,dx);float d=dot(dx,a);vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b);return normalize(abs(d)*n-g);}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
  vec3 bb=pow(abs(normalize(wN)),vec3(4.));bb/=bb.x+bb.y+bb.z;float jr=length(vViewPosition),dk=1.-smoothstep(70.,210.,jr);
  vec3 t1=tigaA(wP,bb,${tanah?'.0135':'.05'}),t2=tigaA(wP+7.3,bb,${tanah?'.071':'.19'});float cr=${tanah?'1.-smoothstep(.72,.93,normalize(wN).y)':'.8'};
  float lp=texture2D(tB,vec2(.31,wP.y*.021+t1.x*.05)).x;float tr=mix(.8+t1.x*.42,(.52+lp*.62)*(.74+.26*t1.y)*(.8+t1.x*.4),cr);
  tr*=mix(1.,mix(.84+t2.z*.32,(.8+.2*t2.y)*(.8+t2.x*.42),cr),dk);diffuseColor.rgb*=tr*${tanah?'.86':'1.1'};
  float hg=mix(t1.z*1.7+t1.x*1.2,t1.x*3.4+t1.y*.75+lp*1.8,cr)*${tanah?'1.':'.42'}+mix(t2.z*.42+t2.x*.16,t2.y*.2+t2.x*.8,cr)*dk*${tanah?'1.':'.45'};`)
  .replace('#include <envmap_fragment>',`#include <envmap_fragment>
  for(int i=0;i<4;i++){vec3 lv=uLv[i].xyz-wP;float ld=length(lv),la=max(0.,1.-ld/uLv[i].w);outgoingLight+=uLc[i]*(diffuseColor.rgb*1.5+.05)*la*la*(.3+.9*max(0.,dot(normalize(wN),lv/max(ld,.01))));}`)
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=timbul(normal,hg*(1.-smoothstep(260.,520.,jr)));')};m.customProgramCacheKey=()=>'mdBatu'+(tanah?1:0);return m}
/* bongkah batu: bola yang dipahat bidang-bidang datar, sudutnya aus */
const bongkah=(k,d)=>gget('mdbk'+k+d,()=>{const g=new THREE.IcosahedronGeometry(1,d),p=g.attributes.position,r=ACAK(50+k*17),B=[];for(let i=0;i<15;i++){const z=r()*2-1,a=r()*6.283,q=Math.sqrt(1-z*z);B.push([Math.cos(a)*q,z,Math.sin(a)*q,.62+r()*.3])}const N={},C=[];for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),s=1.12;for(const[a,b,c,h]of B){const t=x*a+y*b+z*c;if(t>.05)s=Math.min(s,h/t)}s*=1+.05*Math.sin(x*9+k)*Math.sin(y*8+z*7);p.setXYZ(i,x*s,y*s,z*s)}g.computeVertexNormals();const n=g.attributes.normal,ky=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*400)).join();for(let i=0;i<p.count;i++){const q=N[ky(i)]=N[ky(i)]||[0,0,0];q[0]+=n.getX(i);q[1]+=n.getY(i);q[2]+=n.getZ(i)}for(let i=0;i<p.count;i++){const q=N[ky(i)],l=Math.hypot(...q)||1;n.setXYZ(i,q[0]/l,q[1]/l,q[2]/l);const v=.7+.3*halus(-.6,.7,p.getY(i));C.push(v,v,v)}g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g});
/* tiang basal segi enam dengan sambungan dan bibir aus */
const basal=()=>gget('mdbs2',()=>{const g=new THREE.CylinderGeometry(1,1,1,6,14).toNonIndexed().translate(0,.5,0),p=g.attributes.position,C=[];for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.abs(y*7%1-.5)<.02?.93:1,b=y>.995?.9:1,s=a*b*(1+.03*Math.sin(Math.round(y*14)*2.3));p.setX(i,p.getX(i)*s);p.setZ(i,p.getZ(i)*s);const v=(.5+.5*y)*(a<1?.55:1);C.push(v*1.05,v*.94,v*.92)}g.computeVertexNormals();g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g});
const rakitT=f=>{const R=new Rakit();f(R);return R.jadi()};
function mdBanyak(geo,mat,L,bayang,jrk){if(!L.length)return;const d=new THREE.Object3D(),c=new THREE.Color();
 // dibagi per petak supaya yang di belakang kamera tidak ikut digambar
 const Q={};L.forEach(q=>{const k=Math.floor((q.x-MDC[0]+700)/350)+'_'+Math.floor((q.z-MDC[1]+700)/350);(Q[k]=Q[k]||[]).push(q)});for(const k in Q){const l=Q[k],m=new THREE.InstancedMesh(geo,mat,l.length);let x0=0,z0=0;l.forEach(q=>{x0+=q.x/l.length;z0+=q.z/l.length});let R_=0;l.forEach((q,i)=>{d.position.set(q.x-x0,q.y,q.z-z0);d.rotation.set(q.rx||0,q.ry||0,q.rz||0);d.scale.set(q.sx||q.s,q.sy||q.s,q.sz||q.sx||q.s);d.updateMatrix();m.setMatrixAt(i,d.matrix);if(q.c)m.setColorAt(i,c.setRGB(...q.c));R_=Math.max(R_,Math.hypot(q.x-x0,q.z-z0)+(q.sy||q.s)*2)});
  m.position.set(x0,0,z0);m.castShadow=!!bayang;m.receiveShadow=false;m.frustumCulled=false;m.userData.nc=true;MDN.G.add(m);MDN.area.push({m,x:x0,z:z0,r:R_,d:jrk})}}
const mdPasang=(K,u,w,d,by=true)=>{const g=K.jadi(by);g.position.y+=tgM(...mdB(u,w));MDN.G.add(g);g.traverse(o=>{o.userData.nc=true});MDN.area.push({m:g,x:MDC[0]+u,z:MDC[1]+w,r:20,d});return g};
const tiangC=(c,r=2.4,h=150,o=.3)=>{const m=new THREE.Mesh(gget('mdtg',()=>{const g=new THREE.CylinderGeometry(1,1,1,20,6,true).translate(0,.5,0),p=g.attributes.position,C=[];for(let i=0;i<p.count;i++){const v=Math.pow(1-p.getY(i),1.6);C.push(v,v,v)}g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g}),new THREE.MeshBasicMaterial({color:c,vertexColors:true,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));m.scale.set(r,h,r);m.userData.nc=true;return m};

/* ---------- membangun wilayah (sekali) ---------- */
function medanBangun(){if(MDN.siap)return;MDN.siap=true;const G=MDN.G,N=KSNM+1,r=ACAK(2707);if(!GFX.r){MDN.mt=bahanBatu(1);MDN.mb=bahanBatu(0)}
 KSHM=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)KSHM[j*N+i]=tgHit(KS0+i*KSI,KS0+j*KSI);
 /* tanah per petak, warna menurut daerah, tebing lebih gelap */
 {const W_=MDZ.map(z=>new THREE.Color(z.c)),c=new THREE.Color(),PT_=8,L=Math.ceil(KSNM/PT_),nx=new Float32Array(N*N),nz=new Float32Array(N*N),ny=new Float32Array(N*N),cr=new Float32Array(N*N*3);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,a=(KSHM[j*N+Math.min(N-1,i+1)]-KSHM[j*N+Math.max(0,i-1)])/(2*KSI),b=(KSHM[Math.min(N-1,j+1)*N+i]-KSHM[Math.max(0,j-1)*N+i])/(2*KSI),l=Math.hypot(a,1,b);nx[k]=-a/l;ny[k]=1/l;nz[k]=-b/l;
   const u=KS0+i*KSI,w=KS0+j*KSI,g=(der2(u/46+80,w/46)-.5)*70;let s=0;c.setRGB(0,0,0);MDZ.forEach((Z,q)=>{const d=Math.hypot(u-Z.at[0],w-Z.at[1])+g,b_=q===5?Math.pow(Math.max(0,1-d/215),1.2)*6:1/Math.pow(1+Math.max(0,d)/70,5);s+=b_;c.r+=W_[q].r*b_;c.g+=W_[q].g*b_;c.b+=W_[q].b*b_});c.multiplyScalar(1/s);
   const t=halus(.9,.62,ny[k]),bn=.5+.5*Math.sin(KSHM[k]*1.15+der2(u/20,w/20)*3),e=(.82+.34*der2(u/24+4,w/24+9))*(1-t*(.34+.2*bn))*(1+Math.max(-.22,Math.min(.2,KSHM[k]*.007)));cr[k*3]=c.r*e*1.22;cr[k*3+1]=c.g*e*1.22;cr[k*3+2]=c.b*e*1.26;
   if(u>150)for(const f of MDLV){const d=Math.abs(w-f(u));if(d<34&&KSHM[k]<1){const q=(1-halus(10,34,d))*.55;cr[k*3]+=q*.9;cr[k*3+1]+=q*.24;cr[k*3+2]+=q*.03}}}
  for(let b=0;b<PT_;b++)for(let a=0;a<PT_;a++){const i0=a*L,j0=b*L,i1=Math.min(KSNM,i0+L),j1=Math.min(KSNM,j0+L);if(i0>=i1||j0>=j1)continue;const P=[],Q=[],C=[],U=[],I=[],n=i1-i0+1,x0=MDC[0]+KS0+(i0+i1)/2*KSI,z0=MDC[1]+KS0+(j0+j1)/2*KSI;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*N+i,x=KS0+i*KSI,z=KS0+j*KSI;P.push(MDC[0]+x-x0,KSHM[k],MDC[1]+z-z0);Q.push(nx[k],ny[k],nz[k]);C.push(cr[k*3],cr[k*3+1],cr[k*3+2]);U.push(x/26,z/26+KSHM[k]/40)}
   for(let j=0;j<j1-j0;j++)for(let i=0;i<i1-i0;i++){const k=j*n+i;I.push(k,k+n,k+1,k+1,k+n,k+n+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Q,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const m=new THREE.Mesh(g,GFX.r?tataM.debu:MDN.mt);m.position.set(x0,0,z0);m.receiveShadow=true;m.userData.nc=true;G.add(m)}}
 /* sungai lava */
 MDLV.forEach(f=>{const P=[],I=[];for(let i=0;i<=80;i++){const u=165+i*4.9,w=f(u);P.push(u-370,-7.5,w-34,u-370,-7.5,w+34);if(i){const k=i*2;I.push(k-2,k-1,k,k,k-1,k+1)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);const m=new THREE.Mesh(g,LAVAMM);m.position.set(MDC[0]+370,0,MDC[1]);m.userData.nc=true;G.add(m)});
 /* hiasan yang disebar */
 const bebas=(u,w,q)=>Math.hypot(u,w)<548&&!MDF.some(([a,b,s])=>Math.hypot(u-a,w-b)<s*.98+q)&&!(Math.hypot(u,w+60)<150),sebar=(n,Z,rj,f)=>{const z=Z>=0?MDZ[Z].at:[0,0];for(let k=0,c=0;k<n*6&&c<n;k++){const a=r()*6.283,d=Math.sqrt(r())*rj,u=z[0]+Math.cos(a)*d,w=z[1]+Math.sin(a)*d;if(Z>=0&&mdZona(...mdB(u,w))!==Z||!bebas(u,w,4))continue;const[x,y]=mdB(u,w);f(x,y,tgM(x,y),u,w);c++}},hm=GFX.r?.6:1;
 const _wb=MDZ.map(z=>new THREE.Color(z.c)),warnaBt=(x,z)=>{const c=_wb[mdZona(x,z)],a=.5+r()*.22,g=(c.r+c.g+c.b)/3;return[(c.r*.55+g*.45)*a*1.5,(c.g*.55+g*.45)*a*1.5,(c.b*.55+g*.45)*a*1.5]};
 const bt=[[],[]],kc=[],kr=[[],[]],ks=[],bs=[],dr=[],tl=[],mo=[];
 sebar(420*hm,-1,548,(x,z,y,u,w)=>{const s=1.2+Math.pow(r(),3)*8;if(y<-6)return;bt[Math.floor(r()*3)%2].push({c:warnaBt(x,z),rx:r()*.7,rz:r()*.7,x,y:y+s*.18,z,s,sy:s*(.6+r()*.6),ry:r()*6});if(s>2.6)mdPadat(x,z,s*.85,s*.8)});
 sebar(170*hm,1,230,(x,z,y)=>{const s=1.5+Math.pow(r(),2.2)*7,k=r()<.6?0:1,h=s*(1.6+r()*1.5);for(let i=0;i<3;i++){const a=r()*6.3,q=i?s*.9:0,f=i?.5:1;kr[k].push({x:x+Math.cos(a)*q,z:z+Math.sin(a)*q,y:y-1,sx:s*.42*f,sy:h*f,ry:r()*6,rx:(r()-.5)*(i?.9:.25),rz:(r()-.5)*(i?.9:.25)})}mdPadat(x,z,s*.55,h*1.3)});
 sebar(150*hm,2,215,(x,z,y)=>{if(y<-5)return;const s=2+r()*4.6,h=4+Math.pow(r(),2)*22;for(let i=0;i<4;i++){const a=i*1.7+r(),q=i?s*.95:0;bs.push({x:x+Math.cos(a)*q,z:z+Math.sin(a)*q,y:y-2,sx:s*.56,sy:h*(i?.35+r()*.5:1)+2,ry:r()*.4})}mdPadat(x,z,s*1.05,h)});
 sebar(120*hm,4,230,(x,z,y)=>{const s=5+Math.pow(r(),1.6)*20;dr.push({x,z,y:y-1,s,sx:s*.8,sy:s,ry:r()*6.3,rx:r()*.4});mdPadat(x,z,s*.13,s*.7)});
 sebar(80*hm,4,220,(x,z,y)=>{const s=1.2+r()*2.4;for(let i=0;i<3;i++)tl.push({x:x+(r()-.5)*s*3,z:z+(r()-.5)*s*3,y:y+s*.3,s:s*(.6+r()*.5),sy:s*1.15,ry:r()*6})});
 if(!GFX.r)sebar(950,-1,540,(x,z,y)=>{if(y<-6)return;const s=.35+r()*1;kc.push({x,z,y:y+s*.2,s,sy:s*.8,ry:r()*6,rx:r(),c:warnaBt(x,z)})});MDN.mb=MDN.mb||new THREE.MeshLambertMaterial({vertexColors:true});
 [0,1].forEach(k=>mdBanyak(bongkah(k,GFX.r?1:3),MDN.mb,bt[k],!GFX.r));mdBanyak(bongkah(2,1),MDN.mb,kc,false,170);
 const krg=(k,a,b)=>gget('mdkr'+k,()=>rakitT(R=>R.ta(kristal,warnaKristal(a,b,.12,.75))));mdBanyak(krg(0,0x4c2a9a,0xe3b8ff),keras({sh:130}),kr[0],!GFX.r);mdBanyak(krg(1,0x0f6f86,0xb8fff2),keras({sh:130}),kr[1],!GFX.r);
 bs.forEach(q=>{const v=.36+r()*.12;q.c=[v*1.08,v*.94,v*.92]});mdBanyak(GFX.r?gget('mdbs',()=>{const g=new THREE.CylinderGeometry(.94,1,1,6,1).toNonIndexed().translate(0,.5,0);g.setAttribute('color',new THREE.Float32BufferAttribute(new Array(g.attributes.position.count*3).fill(.9),3));return g}):basal(),MDN.mb,bs,!GFX.r);
 mdBanyak(gget('mddr',()=>rakitT(R=>R.ta(tanduk(1,.12,1.1),(x,y)=>{const u=halus(.1,.95,y),c=campur(hexC(0x22362f),hexC(0xb8d8b0),u);return[...c,0]}))),keras({sh:60}),dr,!GFX.r);
 mdBanyak(gget('mdtl',()=>rakitT(R=>R.ta(sphG(1,12,9),(x,y)=>{const u=halus(-.6,.9,y);return[...campur(hexC(0x1c4a3a),hexC(0xa7ffb0),u),.15+.55*u]}))),keras({sh:120}),tl,false);
 /* perkemahan */
 {const[x,z]=mdB(...MDMP),K=susunA(x,z);K.C(0,.3,0,17,18.5,1,0x5a6472,48);K.C(0,.82,0,15,15,.1,0x3c4654,48);tor(K,'sinar',0x5bffd0,0,.92,0,15.4,.16);tor(K,'sinar',0x5bffd0,0,.92,0,8,.12);for(let i=0;i<8;i++){const a=i*.785;K.geo('sinar',_kbs,0xffd23f,Math.sin(a)*11.6,.9,Math.cos(a)*11.6,.5,.05,4,0,a)}
  [[-30,-6],[30,-6]].forEach(([a,b],i)=>{boxB(K,a,3.4,b,13,6.8,17,0xdfe5ec,0,1);boxB(K,a,7.2,b,10,1.6,13,0xb4bfcb,0,.5);K.geo('sinar',_kbs,0x67e8f9,a-Math.sign(a)*6.56,3.4,b,.1,.5,13);[-5,0,5].forEach(q=>K.C(a+3*(i?1:-1),9,b+q,.7,.8,2.4,0x8792a0,14));mdPadat(x+a,z+b,9,8)});
  [[-18,-24],[18,-24],[-24,16],[24,16]].forEach(([a,b])=>{K.C(a,8,b,.4,.9,16,0x9aa6b4,10);K.geo('sinar',_ts,0xfff0c0,a,16.4,b,.9,.9,.9);boxB(K,a,1,b,2.6,2,2.6,0x55616e,0,.3);mdPadat(x+a,z+b,1.4,16)});
  [-30,30].forEach(a=>papanB(K,'PERKEMAHAN TITAN','Bengkel dan tempat berkumpul RAKSA',15,2.4,a-Math.sign(a)*6.7,9.6,-6,-Math.sign(a)*Math.PI/2));for(let i=0;i<7;i++)PROP.peti(K,(i%2?1:-1)*(27+(i%3)*2.4),9+i*1.3,2,[0x3f6fae,0xb0814e,0x4b8a5a][i%3],0,i);mdPasang(K,...MDMP,420)}
 /* lima pos: menara, landasan, dan suar yang berganti warna saat direbut */
 MDPOS.forEach(q=>{const K=susunA(q.x,q.z);K.C(0,.3,0,13,14.5,1.2,0x56606e,40);K.C(0,.92,0,11.4,11.4,.1,0x39424f,40);for(let i=0;i<6;i++){const a=i*1.047+.3,X=Math.sin(a)*17,Z=Math.cos(a)*17;boxB(K,X,1.6,Z,8,3.6,1.6,0x7b8796,a,.4);K.geo('sinar',_kbs,0xffd23f,X+Math.sin(a)*.86,2.6,Z+Math.cos(a)*.86,6.6,.22,.06,0,a);mdPadat(q.x+X,q.z+Z,2.6,3)}
  const t=[-21,-11];K.C(t[0],1,t[1],3.6,4.6,2.6,0x6a7585,8);K.C(t[0],12,t[1],1.3,2.6,20,0xc9d2dc,12);[7,13,19].forEach(y=>tor(K,'polos',0x7a8696,t[0],y,t[1],2.7-y*.05,.3));K.C(t[0],23,t[1],3.6,1.6,2.6,0xe5ebf1,16);boxB(K,t[0],25.4,t[1],5.6,2.2,5.6,0x5b6675,.4,.5);K.C(t[0],30,t[1],.1,.3,8,0xdfe5ec,8);mdPadat(q.x+t[0],q.z+t[1],4,26);
  papanB(K,q.n.toUpperCase(),'Pos penjagaan RAKSA',12,2,16,8.4,-14,-.7);[-5,5].forEach(a=>K.C(16+a*Math.cos(.7),4,-14+a*Math.sin(.7),.24,.3,8,0x9aa6b4,8));PROP.peti(K,17,8,2.4,0x3f6fae);PROP.peti(K,19.4,10,2,0xb0814e);
  mdPasang(K,q.u,q.w,380);q.y=tgM(q.x,q.z);const g=new THREE.Group();q.mt=new THREE.MeshBasicMaterial({color:0xff4d5e,fog:false});const a=new THREE.Mesh(new THREE.TorusGeometry(12,.28,8,56).rotateX(Math.PI/2),q.mt),b=new THREE.Mesh(new THREE.OctahedronGeometry(2),q.mt);a.position.y=1.1;b.position.set(t[0],36,t[1]);q.sr=tiangC(0xff4d5e,1.5,130,.22);q.sr.position.set(t[0],30,t[1]);g.add(a,b,q.sr);g.traverse(o=>o.userData.nc=true);g.position.set(q.x,q.y,q.z);G.add(g);q.g=g;q.b=b});
 /* reruntuhan: tiang, gerbang, prasasti */
 {let n=0;sebar(26,3,215,(x,z,y,u,w)=>{const K=susunA(x,z,r()*6.28),j=n++%4,P=0xb7a37c,Q=0x8d7a58,L=0x5bffd0;
   if(j===0){for(let i=0;i<3;i++){const h=[22,14,8][i];K.C(-9+i*9,1,0,3,3.4,2,Q,10);K.C(-9+i*9,h/2+2,0,2,2.4,h,P,10);if(i<2)K.C(-9+i*9,h+2.6,0,3.2,2.2,1.6,Q,10);K.geo('sinar',_kbs,L,-9+i*9,h*.55,2.3,.4,h*.5,.2);const c=Math.cos(K.ry),s=Math.sin(K.ry);mdPadat(x+(-9+i*9)*c,z-(-9+i*9)*s,2.6,h)}}
   else if(j===1){[-9,9].forEach(a=>{boxB(K,a,11,0,5,24,6,P,0,.6);K.geo('sinar',_kbs,L,a,12,3.05,.5,15,.12);const c=Math.cos(K.ry),s=Math.sin(K.ry);mdPadat(x+a*c,z-a*s,3.4,24)});boxB(K,0,25,0,27,5,7,Q,0,.8);K.geo('sinar',_ts,L,0,25,3.6,1.3,1.3,.5)}
   else if(j===2){boxB(K,0,9,0,9,20,3.6,P,0,.7);for(let i=0;i<5;i++)K.geo('sinar',_kbs,L,(i%2?1.2:-1),4+i*3,1.86,4.4-i*.4,.44,.1);boxB(K,0,1,0,14,3,9,Q,0,.6);mdPadat(x,z,5.4,18)}
   else{for(let i=0;i<4;i++)boxB(K,0,1.5+i*3,0,24-i*5.6,3,24-i*5.6,i%2?P:Q,0,.4);K.geo('sinar',_ts,L,0,14.6,0,1.6,1.6,1.6);mdPadat(x,z,11,9)}
   mdPasang(K,u,w,330,!GFX.r)})}
 /* singgasana kristal di Kawah Raja */
 {const L=[];for(let i=0;i<22;i++){const a=i/22*6.283;if(Math.abs(Math.cos(a*2+.35))>.8)continue;const[x,z]=mdB(Math.sin(a)*122,-60+Math.cos(a)*122),s=2.4+r()*2;L.push({x,z,y:tgM(x,z)-2,sx:s,sy:15+r()*14,rx:-Math.cos(a)*.35,rz:Math.sin(a)*.35,ry:a});mdPadat(x,z,s*1.2,14)}mdBanyak(gget('mdkr2',()=>rakitT(R=>R.ta(kristal,warnaKristal(0x5c1030,0xff9ab0,.15,.8)))),keras({sh:130}),L,!GFX.r)}
 MDN.debu=0}

/* ---------- langit, kabut, dan kamera ---------- */
const _mk=new THREE.Color(0x141a30),_ml=new THREE.Color();
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);const di=MDN.on&&diMdn(p);if(di!==!!MDN.lt){MDN.lt=di;BLN.G.children.forEach(o=>{if(o!==BLS&&o!==BLE){if(di){o.userData.mv=o.visible;o.visible=false}else if(o.userData.mv!==undefined)o.visible=o.userData.mv}});MDN.G.visible=di}
 if(!di)return;const Z=MDZ[mdZona(p.x,p.z)];_mk.lerp(_ml.setHex(Z.f),Math.min(1,dt*1.2));scene.fog.color.copy(_mk);scene.background.copy(_mk);scene.fog.near=GFX.r?130:190;scene.fog.far=GFX.r?430:830;hemi.intensity=.66;hemi.groundColor.setHex(0x8c8fa8);
 if(playing)sun.position.y+=p.y;sun.target.position.y=p.y;LAVAMM.uniforms.t.value=t/1000;LAVAMM.uniforms.kf.value.copy(_mk);LAVAMM.uniforms.kd.value.set(scene.fog.near,scene.fog.far);
 // kamera selalu di atas tanah
 if(!KKP.dalam){const c=cam.position,m=tgM(c.x,c.z)+2.6-c.y;MDN.ang=Math.max(m,(MDN.ang||0)+(Math.max(0,m)-(MDN.ang||0))*Math.min(1,dt*6));if(MDN.ang>.01)c.y+=MDN.ang}}}
{const f=benuaTick;let w=0;benuaTick=function(dt,t,p){f(dt,t,p);if(!MDN.on)return;if((w-=dt)<=0){w=.35;const j=GFX.r?400:760;MDN.area.forEach(a=>{const d=Math.hypot(a.x-p.x,a.z-p.z)-a.r;
   // yang jauh atau di belakang kamera tidak digambar
   const b=(a.x-p.x)*Math.sin(yaw)+(a.z-p.z)*Math.cos(yaw);a.m.visible=d<Math.min(a.d?a.d*1.4:9e9,j)&&b<a.r+70})}}}
{const z=(n,s,u,w,q)=>ZONES.unshift([n,s,...P2(...mdB(u,w)),q/S]);z('Cekungan Titan','Medan perang robot RAKSA',0,0,640);[0,1,2,3,4].forEach(i=>z(MDZ[i].n,'Medan Titan · Titan Lv '+MDZ[i].lv,...MDZ[i].at,185));z('Kawah Raja','Singgasana Raja Titan',0,-60,165);MDPOS.forEach(q=>z(q.n,'Pos penjagaan RAKSA',q.u,q.w,24));z('Perkemahan Titan','Tempat kapal pengangkut robot',...MDMP,42)}
