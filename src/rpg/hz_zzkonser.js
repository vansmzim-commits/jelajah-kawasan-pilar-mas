/* =====================================================================
   KONSER PILAR MAS v2.11 — pertunjukan di Panggung Hiburan dengan lagu pilihan pemain
   Lagu     : src/suara/lagu.json, ditambah dengan src/suara/olah_lagu.py. audio/lagu-<id>.json berisi
              ketukan (b), hitungan pertama birama (m), kekuatan (e), 8 pita suara (q), puncak (p), dan lirik (l: [detik, teks]),
              jadi band dan lampu tetap selaras walau suaranya dimatikan.
   Koordinat: semua isi konser ada di SG, yang menempel di panggung: +z ke penonton, lantai panggung y = 1,02.
   Jaringan : hanya lewat presence "m", karena presence selalu berisi keadaan terakhir:
     l lagu · n 4 huruf acak pertunjukan · e detik lagu (kelipatan 2) · h 1 = yang memilih lagunya
     s 1 = dihentikan pemilihnya · j 1 = sedang joget
     a 1 = putar semua (berulang sampai dihentikan) · q lagu yang diminta tampil berikutnya
   Putar semua: tiap pemain menghitung sendiri lagu berikutnya. n = 2 huruf rangkaian + 2 angka urutan (basis 36),
   jadi semuanya sampai di lagu dan detik yang sama tanpa menunggu pemilihnya.
   Semua yang menonton ikut mengirim n dan e, jadi konser tetap jalan walau pemilihnya keluar.
   Kalau dua orang memilih bersamaan, yang mulai lebih dulu dipakai dan yang lain masuk antrean.
   ===================================================================== */
const LAGU=/*LAGU*/[],LAGUBY=Object.fromEntries(LAGU.map(l=>[l.id,l]));
const KSJ=2.4,KSMJ=3;// putar semua: jeda sesudah lagu dan hitungan mundur lagu berikutnya
const KSH=6,KSA=5;// detik hitungan mundur dan penutup
const KS={henti:new Map(),wk:0,on:null,habis:new Set(),stop:null,lanjut:null,mulaiL:0,jg:0,kam:false,k:0,t:0,d:999,sig:'',siar:null,dt_:null};
const ksT=()=>KS.on?jamD()-KS.on.t0:-99,ksDur=()=>KS.on?LAGUBY[KS.on.l].d:0;
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* ---------- tempat: menempel di panggung ---------- */
const SG=new THREE.Group();SG.userData.nc=true;scene.add(SG);
{const m=LM.find(q=>q.id==='panggung'),G=m&&m.g.children.find(c=>c.isGroup);if(G){G.updateWorldMatrix(true,false);G.matrixWorld.decompose(SG.position,SG.quaternion,SG.scale)}SG.updateMatrixWorld(true)}
const ksW=(x,y,z)=>SG.localToWorld(new THREE.Vector3(x,y,z)),KSY=Math.atan2(SG.matrixWorld.elements[8],SG.matrixWorld.elements[10]),LT=1.02;
const kc=(h,g=new THREE.Color())=>g.setHex(h);

/* ---------- penggabung bentuk: [bentuk, warna, x,y,z, rx,ry,rz, sx,sy,sz] jadi satu geometri berwarna ---------- */
function ksGab(L){const P=[],N=[],C=[],I=[],m=new THREE.Matrix4(),n=new THREE.Matrix3(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),c=new THREE.Color();
 for(const[g,w,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx]of L){m.compose(new THREE.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),new THREE.Vector3(sx,sy,sz));n.getNormalMatrix(m);c.setHex(w);const p=g.attributes.position,s=g.attributes.normal,b=P.length/3;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);P.push(v.x,v.y,v.z);v.fromBufferAttribute(s,i).applyMatrix3(n).normalize();N.push(v.x,v.y,v.z);C.push(c.r,c.g,c.b)}
  if(g.index)for(const i of g.index.array)I.push(b+i);else for(let i=0;i<p.count;i++)I.push(b+i)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);return g}
const cyl_=(a,b,h,s=16,t=false)=>new THREE.CylinderGeometry(a,b,h,s,1,t),bul_=(r,a=14,b=10)=>new THREE.SphereGeometry(r,a,b),kot_=new THREE.BoxGeometry(1,1,1);
const HITAM=0x17191f,KROM=0xc9d1dc,EMAS=0xf2b632,NAVY=0x12305e,KAYU=0x8a4b22;
const ALATM=new THREE.MeshPhongMaterial({vertexColors:true,shininess:70,specular:0x777777});

/* ---------- alat musik yang selalu ada di panggung ---------- */
const DRUM=[0,LT+.4,-.15];// titik tengah set drum di atas podium
{const L=[],[dx,dy,dz]=DRUM,drum=(x,y,z,r,h,w,rx=0)=>{L.push([cyl_(r,r,h,24),w,x,y,z,rx],[cyl_(r*.97,r*.97,.012,24),0xf6f4ee,x,y+Math.cos(rx)*(h/2+.004),z+Math.sin(rx)*(h/2+.004),rx],[new THREE.TorusGeometry(r,.014,6,24),KROM,x,y+Math.cos(rx)*h/2,z+Math.sin(rx)*h/2,Math.PI/2+rx],[new THREE.TorusGeometry(r,.014,6,24),KROM,x,y-Math.cos(rx)*h/2,z-Math.sin(rx)*h/2,Math.PI/2+rx])},
  tiang=(x,y0,z,h,r=.015)=>L.push([cyl_(r,r,h,6),KROM,x,y0+h/2,z]),simbal=(x,y,z,r,rx,rz=0)=>L.push([cyl_(.03,r,.035,24),0xe0b040,x,y,z,rx,0,rz],[bul_(.035,8,6),0xc08a20,x,y+.02,z]),
  kaki=(x,y0,z)=>[0,2.1,4.2].forEach(a=>L.push([cyl_(.012,.012,.42,5),KROM,x+Math.sin(a)*.14,y0+.13,z+Math.cos(a)*.14,Math.cos(a)*.85,0,-Math.sin(a)*.85]));
 L.push([kot_,NAVY,0,LT+.2,-.25,0,0,0,3.3,.4,2.1],[kot_,0x2a2d35,0,LT+.405,-.25,0,0,0,3.2,.02,2]);
 // bas drum, dua tom, snare, tom lantai, hi-hat, dan dua simbal
 L.push([cyl_(.4,.4,.42,28),0xb3202c,dx,dy+.41,dz+.42,Math.PI/2],[cyl_(.38,.38,.01,28),0xf8f6f0,dx,dy+.41,dz+.635,Math.PI/2],[cyl_(.24,.24,.012,28),NAVY,dx,dy+.41,dz+.64,Math.PI/2],[cyl_(.12,.12,.014,20),EMAS,dx,dy+.41,dz+.645,Math.PI/2],[new THREE.TorusGeometry(.4,.022,8,28),EMAS,dx,dy+.41,dz+.63]);
 drum(dx-.24,dy+.98,dz+.32,.17,.2,0xb3202c,-.3);drum(dx+.24,dy+.98,dz+.32,.18,.22,0xb3202c,-.3);tiang(dx,dy+.75,dz+.4,.28,.02);
 drum(dx+.5,dy+.66,dz-.1,.19,.14,0xd9dee6,-.06);tiang(dx+.5,dy,dz-.1,.6);kaki(dx+.5,dy,dz-.1);drum(dx-.58,dy+.42,dz-.08,.24,.42,0xb3202c);
 tiang(dx+.82,dy,dz+.1,.96);kaki(dx+.82,dy,dz+.1);simbal(dx+.82,dy+.93,dz+.1,.2,0);simbal(dx+.82,dy+.97,dz+.1,.2,Math.PI);
 [[-.86,.42,.3],[.9,.52,-.3]].forEach(([x,z,s])=>{tiang(dx+x,dy,dz+z,1.32);kaki(dx+x,dy,dz+z);simbal(dx+x,dy+1.33,dz+z,.27,-.28,s*.6)});
 L.push([cyl_(.2,.2,.1,18),HITAM,dx,dy+.52,dz-.62],[cyl_(.03,.03,.5,8),KROM,dx,dy+.25,dz-.62]);kaki(dx,dy,dz-.62);
 // keyboard dua tingkat
 {const x=-4.35,z=1.35,s=.32;[[.98,.9],[1.2,.78]].forEach(([y,w],k)=>{const zz=z-(k?-.12:0);L.push([kot_,k?0xb3202c:HITAM,x,LT+y,zz,0,s,0,w*1.35,.09,.34],[kot_,0xf7f7f4,x+Math.sin(s)*-.06,LT+y+.05,zz-.06*Math.cos(s),0,s,0,w*1.24,.02,.17]);for(let i=0;i<14;i++)if(i%7!==2&&i%7!==6){const a=(i-6.5)/14*w*1.22;L.push([kot_,0x101114,x+Math.cos(s)*a-Math.sin(s)*.03,LT+y+.066,zz-Math.sin(s)*a-Math.cos(s)*.03,0,s,0,.028,.018,.1])}});
  [-1,1].forEach(k=>L.push([cyl_(.02,.02,1.12,6),KROM,x+k*.3,LT+.52,z,.0,s,k*.5],[cyl_(.02,.02,.3,6),KROM,x+k*.48,LT+1.08,z+.06]))}
 // rak angklung bambu
 {const x=4.45,z=1.5,s=-.3,c=Math.cos(s),n=Math.sin(s),q=(a,b)=>[x+c*a+n*b,z-n*a+c*b];const B=(a,y,b,w,h,d,co=0xb98a45)=>{const[u,v]=q(a,b);L.push([kot_,co,u,LT+y,v,0,s,0,w,h,d])};
  B(-.72,.62,0,.05,1.24,.05,0x7a5424);B(.72,.62,0,.05,1.24,.05,0x7a5424);B(0,1.22,0,1.5,.05,.05,0x7a5424);B(0,.5,0,1.5,.05,.05,0x7a5424);[-.72,.72].forEach(a=>B(a,.03,0,.07,.06,.5,0x7a5424));
  for(let i=0;i<6;i++){const a=-.58+i*.232,h=.6-i*.05;B(a,.56,0,.2,.03,.05);[-.05,.04].forEach((d,k)=>{const[u,v]=q(a+d,0);L.push([cyl_(.03,.03,h*(k?.72:1),8),k?0xd9b468:0xc99c4e,u,LT+.6+h*(k?.36:.5),v],[cyl_(.031,.031,.02,8),0x6b4518,u,LT+.6+h*.2,v])})}}
 // tiang mik, monitor lantai, dan peti lagu tidak ikut di sini
 [[-1.75,3.35,.25],[1.75,3.35,-.25]].forEach(([x,z,s])=>L.push([kot_,HITAM,x,LT+.16,z,-.55,s,0,.72,.34,.36],[kot_,0x3a3f4a,x+Math.sin(s)*-.1,LT+.24,z-.13,-.55,s,0,.62,.25,.26]));
 [[-2.4,2.45],[2.4,2.45]].forEach(([x,z])=>L.push([cyl_(.17,.17,.03,18),HITAM,x,LT+.015,z],[cyl_(.013,.013,1.5,6),KROM,x,LT+.77,z],[cyl_(.028,.022,.13,10),HITAM,x,LT+1.55,z-.03,-1.1],[bul_(.042,10,8),0x8b929e,x,LT+1.59,z-.1]));
 const m=new THREE.Mesh(ksGab(L),ALATM);m.castShadow=m.receiveShadow=true;SG.add(m);KS.alat=m}

/* ---------- mesin lagu di kanan depan panggung ---------- */
const KSM=[8.6,6.1];
{const L=[],x=KSM[0],z=KSM[1];L.push([kot_,NAVY,x,.75,z,0,0,0,1.15,1.5,.6],[cyl_(.575,.575,.6,28),NAVY,x,1.5,z,Math.PI/2],[kot_,EMAS,x,.06,z,0,0,0,1.25,.12,.7],[kot_,0x0b1c38,x,.62,z+.3,0,0,0,.9,.62,.03]);
 for(let i=0;i<5;i++)L.push([kot_,EMAS,x-.32+i*.16,.62,z+.32,0,0,0,.05,.5,.02]);const b=new THREE.Mesh(ksGab(L),ALATM);b.castShadow=b.receiveShadow=true;SG.add(b);
 const t=cv(256,192,(g,w,h)=>{const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#db2777');q.addColorStop(.55,'#7c3aed');q.addColorStop(1,'#0ea5e9');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.font='900 44px Nunito,Arial,sans-serif';g.fillText('PILIH',w/2,118);g.fillText('LAGU',w/2,164);g.font='54px sans-serif';g.fillText('🎵',w/2,64)});
 const s=new THREE.Mesh(new THREE.PlaneGeometry(.9,.68),new THREE.MeshBasicMaterial({map:t}));s.position.set(x,1.4,z+.306);SG.add(s);
 const n=new THREE.Mesh(new THREE.TorusGeometry(.6,.035,8,28,Math.PI),new THREE.MeshBasicMaterial({color:0xffd23f}));n.position.set(x,1.5,z+.28);SG.add(n);KS.neon=n;
 const l=label('Mesin Lagu','Pilih lagu konser',2.5);l.position.set(x,2.75,z);SG.add(l);KS.lb=l;const w=ksW(x,0,z);circ.push([w.x,w.z,.75]);
 BNO.push({name:'Mesin Lagu',verb:'Buka ',btn:'PILIH LAGU',x:w.x,z:w.z,r:3.2,talk(){openPanel('konser')}})}

/* ---------- isi pertunjukan (dibuat saat konser pertama) ---------- */
const KPAL=[[0xff3d81,0x28c8ff],[0xffb020,0x7c3aed],[0x22e3a1,0x2563eb],[0xff5a36,0xffd23f],[0xd946ef,0x38bdf8],[0xffffff,0xe11d48]];
let KT=null;// tata cahaya, layar, penonton
function ksBangun(){if(KT)return;KT={};
 // layar LED: layar utama dan dua sayap dalam satu geometri, uv sayap menyambung ke luar 0..1
 {const P=[],U=[],I=[];[[0,LT+2.3,-3.68,6.8,4.3,0,1,0,1],[-5.02,LT+1.72,-3.64,2.1,3.0,-.36,-.05,.05,.75],[5.02,LT+1.72,-3.64,2.1,3.0,1.05,1.36,.05,.75]].forEach(([x,y,z,w,h,a,b,c,d])=>{const o=P.length/3;P.push(x-w/2,y-h/2,z,x+w/2,y-h/2,z,x+w/2,y+h/2,z,x-w/2,y+h/2,z);U.push(a,c,b,c,b,d,a,d);I.push(o,o+1,o+2,o,o+2,o+3)});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
  const c=document.createElement('canvas');c.width=1024;c.height=648;KT.jc=c;KT.jt=new THREE.CanvasTexture(c);KT.jt.generateMipmaps=false;KT.jt.minFilter=THREE.LinearFilter;
  KT.led=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,uniforms:{uT:{value:0},uB:{value:0},uE:{value:0},uA:{value:0},uJ:{value:0},uP:{value:0},uQ:{value:new Array(8).fill(0)},uC1:{value:new THREE.Color(0xff3d81)},uC2:{value:new THREE.Color(0x28c8ff)},tJ:{value:KT.jt}},
   vertexShader:'varying vec2 vU;varying float vD;void main(){vU=uv;vec4 m=modelViewMatrix*vec4(position,1.);vD=-m.z;gl_Position=projectionMatrix*m;}',
   fragmentShader:`uniform float uT,uB,uE,uA,uJ,uP,uQ[8];uniform vec3 uC1,uC2;uniform sampler2D tJ;varying vec2 vU;varying float vD;
float pita(float x){float i=clamp(x,0.,.999)*8.,v=0.;for(int k=0;k<8;k++)v+=uQ[k]*max(0.,1.-abs(i-.5-float(k)));return v;}
void main(){vec2 p=vec2((vU.x-.5)*1.58,vU.y-.5);float r=length(p),a=atan(p.y,p.x);vec3 c=mix(uC2*.10,uC1*.16,vU.y);
if(uP<.5){float n=24.,x=floor(vU.x*n)/n+.5/n,s=abs(x-.5)*2.,h=.06+pita(s)*.86*(.45+.55*uE)*(1.-.18*step(1.,s)),g=step(.14,fract(vU.x*n))*step(.2,fract(vU.y*26.));float on=step(floor(vU.y*26.)/26.,h);c+=on*g*mix(uC2,uC1,clamp(vU.y*1.5,0.,1.))*(.75+.5*uB);c+=(1.-on)*g*uC2*.07;}
else if(uP<1.5){float s=smoothstep(-.05,.05,sin(a*12.+uT*.7));c=mix(uC2*.35,uC1*.85,s)*(.55+.55*uB)*(1.-r*.35);float R=.17+.05*uB+.05*uE;c=mix(c,vec3(1.,.97,.86),smoothstep(R+.01,R,r));c+=uC1*smoothstep(R+.16,R,r)*.6;}
else if(uP<2.5){float z=r*7.-uT*2.2-uB*.35,b=fract(z),l=smoothstep(.0,.12,b)*smoothstep(.5,.3,b);c+=mix(uC1,uC2,.5+.5*sin(floor(z)*2.1))*l*(.45+.75*uE+.35*uB)*smoothstep(.02,.2,r);}
else{float y=vU.y;for(int k=0;k<6;k++){float f=float(k),w=.16+f*.15+sin(vU.x*(5.+f*.8)+uT*(.7+f*.13)+f*1.7)*(.035+.06*uE)+uB*.025,d=y-w;float l=smoothstep(.022,.0,abs(d));float isi=smoothstep(.01,-.13,d)*step(d,.0);vec3 q=mix(uC1,uC2,f/5.);c=mix(c,q*.7,isi*.6);c+=q*l*(.8+.5*uB);}}
if(vU.x>0.&&vU.x<1.){vec4 j=texture2D(tJ,vU);c=mix(c*(1.-.6*uJ),j.rgb,j.a*uJ);}
float dkt=smoothstep(9.,4.,vD);vec2 t=fract(vec2(vU.x*204.,vU.y*129.))-.5;c*=mix(1.,smoothstep(.62,.25,length(t))*1.25,dkt*.7);
gl_FragColor=vec4(min(c,vec3(1.)),uA);}`}));KT.led.renderOrder=1;SG.add(KT.led)}
 // garis LED di tepi panggung, podium drum, dan atap
 {const L=[[kot_,0xffffff,0,LT-.06,4.03,0,0,0,12,.07,.05],[kot_,0xffffff,-6.03,LT-.06,0,0,0,0,.05,.07,8],[kot_,0xffffff,0,LT+.36,.81,0,0,0,3.3,.05,.03],[kot_,0xffffff,0,LT+.06,.81,0,0,0,3.3,.05,.03],[kot_,0xffffff,0,6.98,5.43,0,0,0,15.2,.07,.05]];
  [-1,1].forEach(s=>L.push([kot_,0xffffff,s*3.72,LT+2.35,-3.7,0,0,0,.07,4.8,.06],[kot_,0xffffff,s*6.6,3.6,4.68,0,0,0,.07,6.6,.05]));
  KT.garis=new THREE.Mesh(ksGab(L),new THREE.MeshBasicMaterial({color:0}));SG.add(KT.garis)}
 // sorot lampu: 7 dari atap, 6 ke langit. Satu panggilan gambar.
 {const N=13,g=new THREE.InstancedBufferGeometry(),b=new THREE.CylinderGeometry(.05,1,1,20,1,true);b.translate(0,-.5,0);g.index=b.index;['position','normal','uv'].forEach(k=>g.setAttribute(k,b.attributes[k]));
  const c=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);g.setAttribute('aC',c);const m=new THREE.InstancedMesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
   vertexShader:'attribute vec4 aC;varying vec4 vC;varying float vV,vF;void main(){vC=aC;vV=uv.y;vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelViewMatrix*instanceMatrix)*vec3(normal.x,0.,normal.z));vF=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}',
   fragmentShader:'varying vec4 vC;varying float vV,vF;void main(){float a=pow(vV,1.5)*pow(vF,1.6)*vC.a+pow(vV,14.)*vC.a;gl_FragColor=vec4(vC.rgb*a,a);}'}),N);m.frustumCulled=false;m.renderOrder=7;SG.add(m);KT.sorot=m;KT.sc=c}
 // lingkaran cahaya di lantai panggung
 {const g=new THREE.InstancedBufferGeometry(),b=new THREE.PlaneGeometry(2,2);b.rotateX(-Math.PI/2);g.index=b.index;['position','normal','uv'].forEach(k=>g.setAttribute(k,b.attributes[k]));const c=new THREE.InstancedBufferAttribute(new Float32Array(28),4);g.setAttribute('aC',c);
  const m=new THREE.InstancedMesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:'attribute vec4 aC;varying vec4 vC;varying vec2 vU;void main(){vC=aC;vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec4 vC;varying vec2 vU;void main(){float r=length(vU),a=smoothstep(1.,.55,r)*vC.a;gl_FragColor=vec4(vC.rgb*a,a);}'}),7);m.frustumCulled=false;m.renderOrder=2;SG.add(m);KT.lantai=m;KT.lc=c}
 ksPenonton()}

/* ---------- penonton: 7 panggilan gambar untuk semuanya ---------- */
function ksPenonton(){const N=GFX.r?14:GFX.g?34:22,L=[];let b=11;const rn=()=>(b=(b*16807)%2147483647)/2147483647;
 for(let r=0;r<7&&L.length<N;r++)for(let i=0;i<9&&L.length<N;i++){const x=-6.1+i*1.42+(r%2)*.6+(rn()-.5)*.45,z=6.6+r*1.25+(rn()-.5)*.4;if(Math.abs(x)<1.15||rn()<.12)continue;const w=ksW(x,0,z);if(hit(w.x,w.z)||Math.hypot(x-KSM[0],z-KSM[1])<2.2)continue;L.push({x,z,s:.8+rn()*.28,f:rn(),w:rn(),k:1})}
 const n=L.length,lam=c=>new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:c}),mk=(g,m,k=n)=>{const o=new THREE.InstancedMesh(g,m,k);o.frustumCulled=false;o.castShadow=!!GFX.g;SG.add(o);return o},W=0xffffff,c=new THREE.Color();
 const badan=new THREE.LatheGeometry([[0,.78],[.2,.78],[.235,.9],[.22,1.1],[.25,1.32],[.2,1.43],[.07,1.48],[0,1.48]].map(([a,b])=>new THREE.Vector2(a,b)),14),D={badan:mk(ksGab([[badan,W],[bul_(.105,10,8),W,-.255,1.35,0],[bul_(.105,10,8),W,.255,1.35,0]]),lam(true)),
  kaki:mk(ksGab([[cyl_(.095,.08,.76,10),W,-.11,.42,0],[cyl_(.095,.08,.76,10),W,.11,.42,0],[bul_(.1,10,8),0xb8bcc4,-.11,.06,.04,0,0,0,1,.65,1.5],[bul_(.1,10,8),0xb8bcc4,.11,.06,.04,0,0,0,1,.65,1.5]]),lam(true)),
  kepala:mk(ksGab([[cyl_(.065,.075,.14,10),W,0,1.5,0],[bul_(.205,18,14),W,0,1.7,0,0,0,0,1,1.08,1],[bul_(.028,8,6),0x1a1210,-.075,1.72,.185],[bul_(.028,8,6),0x1a1210,.075,1.72,.185],[new THREE.TorusGeometry(.06,.012,5,10,Math.PI),0x8a2a2a,0,1.655,.188,0,0,Math.PI],[bul_(.045,8,6),W,-.205,1.69,0],[bul_(.045,8,6),W,.205,1.69,0]]),lam(true)),
  rambut:mk(ksGab([[new THREE.SphereGeometry(.226,18,10,0,Math.PI*2,0,1.75),W,0,1.73,-.02,-.42,0,0,1,1.06,1.02]]),lam(true)),panjang:mk(ksGab([[bul_(.2,14,10),W,0,1.56,-.1,.1,0,0,1,1.25,.62]]),lam(true)),
  lengan:mk(ksGab([[cyl_(.055,.048,.5,8),W,0,-.27,0],[bul_(.062,8,6),W,0,-.55,0]]),lam(true),n*2),tongkat:mk(cyl_(.03,.03,.46,8),new THREE.MeshBasicMaterial({color:0xffffff}),n)};
 D.pijar=mk(ksGab([[bul_(.1,10,8),W,0,0,0,0,0,0,1,3.1,1]]),new THREE.MeshBasicMaterial({transparent:true,opacity:.34,depthWrite:false,blending:THREE.AdditiveBlending}),n);D.pijar.instanceMatrix=D.tongkat.instanceMatrix;D.pijar.castShadow=D.tongkat.castShadow=false;
 const BJ=[0xe11d48,0x2563eb,0xf59e0b,0x16a34a,0x7c3aed,0xf8fafc,0x0ea5e9,0xf472b6,0x334155],KL=[0xf0c8a4,0xe0b08a,0xc98d5f,0xb97a50],RB=[0x1d1512,0x2b1b16,0x3a2018,0x14161c],HJ=[0xd9718f,0x3fa7a0,0xf3e4cf,0x7c6bc4];
 L.forEach((q,i)=>{q.hj=q.w>.62;const h=q.hj?HJ[i%4]:RB[i%4];D.badan.setColorAt(i,c.setHex(BJ[i*5%9]));D.kaki.setColorAt(i,c.setHex([0x2f4a78,0x23262e,0x5b4636][i%3]));D.kepala.setColorAt(i,c.setHex(KL[i%4]));D.rambut.setColorAt(i,c.setHex(h));D.panjang.setColorAt(i,c.setHex(h));q.pj=q.w>.38;D.lengan.setColorAt(i*2,c.setHex(KL[i%4]));D.lengan.setColorAt(i*2+1,c);D.tongkat.setColorAt(i,c.setHex(0xffffff))});
 D.pijar.instanceColor=D.tongkat.instanceColor;KT.pen={L,D}}
const _m1=new THREE.Matrix4(),_m2=new THREE.Matrix4(),_m3=new THREE.Matrix4(),_e1=new THREE.Euler(),_q1=new THREE.Quaternion(),ks__v1=new THREE.Vector3(),ks__v2=new THREE.Vector3(),ks__v3=new THREE.Vector3(),_v4=new THREE.Vector3(),_v5=new THREE.Vector3(),_c1=new THREE.Color();
const susun=(m,x,y,z,rx,ry,rz,s)=>m.compose(_v5.set(x,y,z),_q1.setFromEuler(_e1.set(rx,ry,rz)),_v4.set(s,s,s));
function penontonTick(R,T){const{L,D}=KT.pen,pp=SG.worldToLocal(ks__v1.copy(pl.position)),px=pp.x,pz=pp.z,c=SG.worldToLocal(ks__v2.copy(cam.position)),cx=c.x,cz=c.z,cy=c.y,ada=T<ksDur()+KSA-1.4;
 L.forEach((q,i)=>{const mau=(ada&&T>-KSH+.6+q.f*3.4&&Math.hypot(q.x-px,q.z-pz)>.95&&!(cy<4&&Math.hypot(q.x-cx,q.z-cz)<2.6))?1:0;q.k0=(q.k0||0)+(mau-(q.k0||0))*Math.min(1,KS.dt*7);const s=q.s*Math.max(.001,q.k0),b=R.b+(q.f>.6?.5:0),lom=(.05+.3*Math.max(0,R.K-.35))*Math.abs(Math.sin(Math.PI*b))*(q.w>.25?1:.4),ay=Math.sin(b*Math.PI*.5+q.f)*(.12+.12*R.K),y=T<0||!R.main?0:lom,yaw=Math.PI+Math.atan2(-q.x*.6,q.z+2)*-1;
  susun(_m1,q.x,y,q.z,0,yaw,ay*.35,s);D.badan.setMatrixAt(i,_m1);D.kaki.setMatrixAt(i,_m1);D.kepala.setMatrixAt(i,_m1);D.rambut.setMatrixAt(i,_m1);_m3.copy(_m1);if(!q.pj)_m3.scale(ks__v3.set(.001,.001,.001));D.panjang.setMatrixAt(i,_m3);
  const naik=R.main?2.35+.5*R.K*Math.sin(b*Math.PI):1.1,tp=q.w<.3&&R.main;// sebagian bertepuk tangan
  for(const k of[0,1]){const sx=k?1:-1;if(tp)susun(_m2,sx*.27,1.35,0,-1.75,0,sx*(-.5-.22*Math.cos(b*Math.PI*2)),1);else susun(_m2,sx*.27,1.35,0,-(k?(R.K>.55?naik:.5+.2*Math.sin(b*Math.PI)):naik),0,-ay*1.6+sx*.12,1);_m3.multiplyMatrices(_m1,_m2);D.lengan.setMatrixAt(i*2+k,_m3);
   if(!k){susun(_m2,0,-.78,.0,0,0,0,tp?.001:1);_m3.multiply(_m2);D.tongkat.setMatrixAt(i,_m3)}}
  D.tongkat.setColorAt(i,_c1.copy(i%3?R.c1:R.c2).lerp(PUTIH_,.12))});
 for(const k in D)D[k].instanceMatrix.needsUpdate=true;D.tongkat.instanceColor.needsUpdate=true}
const PUTIH_=new THREE.Color(0xffffff);

/* ---------- gerak badan ---------- */
const _qw=new THREE.Quaternion(),_qx=new THREE.Quaternion(),_qy=new THREE.Quaternion(),ATAS=new THREE.Vector3(0,1,0);
// seperti boneRot, tetapi memakai putaran dunia siap pakai
function tulangQ(bn,q){if(!TLG.has(bn))TLG.set(bn,bn.quaternion.clone());bn.parent.getWorldQuaternion(_qw);_qx.copy(_qw).invert().multiply(q).multiply(_qw);bn.quaternion.premultiply(_qx);bn.updateMatrixWorld(true)}
const _tA=new THREE.Vector3(),_tB=new THREE.Vector3(),_tC=new THREE.Vector3(),_tD=new THREE.Vector3(),_tE=new THREE.Vector3(),_tF=new THREE.Vector3();
// tangan s menjangkau titik dunia T, siku mengarah ke P
function jangkau(D,s,T,P){const u=tulang(D,'upperarm_'+s),l=tulang(D,'lowerarm_'+s),h=tulang(D,'hand_'+s);if(!u||!l||!h)return;_tA.setFromMatrixPosition(u.matrixWorld);_tB.setFromMatrixPosition(l.matrixWorld);_tC.setFromMatrixPosition(h.matrixWorld);
 const a=_tA.distanceTo(_tB),b=_tB.distanceTo(_tC);_tD.copy(T).sub(_tA);const d=Math.min(Math.max(_tD.length(),Math.abs(a-b)+.02),(a+b)*.995);_tD.normalize();const c=Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d)));
 _tE.copy(P).addScaledVector(_tD,-P.dot(_tD)).normalize().multiplyScalar(a*Math.sqrt(1-c*c)).addScaledVector(_tD,a*c);// arah siku dari bahu
 tulangQ(u,_qy.setFromUnitVectors(_tB.sub(_tA).normalize(),_tF.copy(_tE).normalize()));_tB.setFromMatrixPosition(l.matrixWorld);_tC.setFromMatrixPosition(h.matrixWorld);_tE.copy(_tA).addScaledVector(_tD,d);
 tulangQ(l,_qy.setFromUnitVectors(_tC.sub(_tB).normalize(),_tE.sub(_tB).normalize()))}
// lutut menekuk sebesar a; hasilnya turunnya badan
function tekuk(D,kanan,a){let L=0;for(const s of['l','r']){const p=tulang(D,'thigh_'+s),b=tulang(D,'calf_'+s),k=tulang(D,'foot_'+s);if(!p||!b||!k)return 0;if(s==='l'){_tA.setFromMatrixPosition(p.matrixWorld);_tB.setFromMatrixPosition(k.matrixWorld);L=_tA.distanceTo(_tB)}boneRot(p,kanan,-a);boneRot(b,kanan,a*2);boneRot(k,kanan,-a)}return L*(1-Math.cos(a))}
const arahK=(yaw,v=new THREE.Vector3())=>v.set(Math.cos(yaw),0,-Math.sin(yaw));

/* ---------- band ---------- */
const AVK=o=>AVA.bersih(Object.assign(AVA.bawaan(),o));
const BAND=[
 {k:'vokal',x:0,z:2.75,yaw:0,c:{frame:1,rambut:12,rambutWarna:'2b1710',rambutUjung:'c9743a',mata:2,bulu:2,alis:2,mulut:1,rona:1,cat:5,atas:5,atas1:'12305e',atas2:'f2b632',gambar:1,bawah:5,bawah1:'f2b632',sepatu:1,sepatu1:'ffffff',sepatu2:'f2b632',badan:6,anting:2}},
 {k:'gitar',x:-2.45,z:1.75,yaw:.18,c:{frame:0,rambut:8,rambutWarna:'1d1512',rambutUjung:'6b2d1a',mata:6,alis:3,hidung:3,mulut:4,atas:5,atas1:'20242e',atas2:'d7263d',gambar:4,bawah:0,bawah1:'23262e',sepatu:2,sepatu1:'15171c',sepatu2:'d7263d',kacamata:3,wajah:7}},
 {k:'bas',x:2.45,z:1.75,yaw:-.18,c:{frame:0,kulit:'b97a50',rambut:7,mata:0,alis:3,hidung:2,mulut:1,atas:4,atas1:'7c3aed',atas2:'ffffff',gambar:7,bawah:4,bawah1:'2b2f3a',sepatu:0,sepatu1:'ffffff',sepatu2:'7c3aed',wajah:1,tinggi:12}},
 {k:'drum',x:0,z:-.75,y:.4,yaw:0,c:{frame:0,kulit:'c98d5f',rambut:3,rambutWarna:'e8a92c',rambutUjung:'fff0b8',mata:7,alis:1,mulut:2,atas:9,atas1:'d7263d',atas2:'ffffff',gambar:3,bawah:1,bawah1:'20242e',sepatu:0,sepatu2:'d7263d',topi:0}},
 {k:'kibor',x:-4.5,z:.62,yaw:.32,c:{frame:1,kulit:'f0c8a4',rambut:19,hijab:'2aa39a',mata:1,bulu:2,mulut:1,rona:1,atas:7,atas1:'f3e4cf',atas2:'2aa39a',motif:6,bawah:6,bawah1:'1f5f63',sepatu:4,sepatu1:'ffffff',badan:7}},
 {k:'angklung',x:4.6,z:1.0,yaw:-.3,c:{frame:0,kulit:'c98d5f',rambut:2,mata:9,alis:0,hidung:3,mulut:0,atas:8,motif:9,atas1:'12305e',atas2:'f2b632',bawah:0,bawah1:'23262e',sepatu:2,sepatu1:'3a2416',topi:2,topiWarna:'15171c'}}];
const gitarG=(w,w2,bas)=>{const L=[],r=bas?.92:.84;L.push([cyl_(.2,.2,.07,26),w,0,0,0,Math.PI/2],[cyl_(.155,.155,.07,24),w,.24,.02,0,Math.PI/2],[cyl_(.06,.06,.075,12),w,.36,.13,0,Math.PI/2],[cyl_(.05,.05,.075,12),w,.35,-.1,0,Math.PI/2],[kot_,w2,.12,-.02,.038,0,0,0,.26,.18,.008],[kot_,HITAM,.05,0,.046,0,0,0,.05,.13,.016],[kot_,HITAM,.17,0,.046,0,0,0,.05,.13,.016],[kot_,KROM,-.06,0,.046,0,0,0,.04,.13,.02],
  [kot_,0x5a3216,.24+r/2,.01,.03,0,0,0,r,.05,.035],[kot_,w,.24+r+.08,.02,.025,0,0,.15,.18,.085,.03]);for(let i=0;i<9;i++)L.push([kot_,KROM,.42+i*r*.085,.01,.049,0,0,0,.006,.048,.004]);for(let i=0;i<(bas?4:6);i++)L.push([kot_,0xe8edf5,.1+r/2,-.016+i*(bas?.018:.0105),.056,0,0,0,r+.32,.0025,.0025],[cyl_(.012,.012,.03,6),KROM,.24+r+.02+i*.026,.085,.03]);return ksGab(L)};
const BD=BAND.map(b=>{const g=new THREE.Group();g.position.set(b.x,LT+(b.y||0),b.z);g.rotation.y=b.yaw;g.visible=false;SG.add(g);return{b,g,D:null,yaw:KSY+b.yaw,ph:b.x,ay:0,put:0}});
let ksBuatT=0;
function bandSiapkan(){if(!AVA.siap()||jamD()<ksBuatT)return;const q=BD.find(o=>!o.D);if(!q)return;ksBuatT=jamD()+.12;q.D=AVA.bangun(AVK(q.b.c),GFX.r?{q:.5,tex:256}:{q:GFX.g?.85:.7,tex:512});if(!q.D)return;q.g.add(q.D.m);q.D.A.Idle.play();q.D.A.Idle.time=Math.abs(q.ph);q.D.cur='Idle';if(!GFX.g)q.D.m.traverse(o=>{o.castShadow=false});
 const tambah=g=>{const m=new THREE.Mesh(g,ALATM);m.castShadow=!!GFX.g;q.g.add(m);return m};
 if(q.b.k==='gitar')q.al=tambah(gitarG(0xd7263d,0xfdf6e3));if(q.b.k==='bas')q.al=tambah(gitarG(0x2563eb,0xf2b632,1));
 if(q.b.k==='vokal')q.al=tambah(ksGab([[cyl_(.026,.018,.2,10),HITAM,0,0,0],[bul_(.046,12,9),0xaab2bf,0,.12,0],[new THREE.TorusGeometry(.04,.007,5,14),EMAS,0,.1,0,Math.PI/2]]));
 if(q.b.k==='drum')q.stik=[0,1].map(()=>tambah(ksGab([[cyl_(.013,.018,.46,7),0xf0d3a0,0,.17,0],[bul_(.022,7,6),0xfff0cc,0,.41,0]])))}
const bandBuang=()=>BD.forEach(q=>{if(!q.D)return;q.D.buang();q.D=null;for(const o of[q.al,...(q.stik||[])])if(o){q.g.remove(o);o.geometry.dispose()}q.al=q.stik=null;q.g.visible=false});
const _ta=new THREE.Vector3(),_tb=new THREE.Vector3(),_pa=new THREE.Vector3(),_pb=new THREE.Vector3(),_kn=new THREE.Vector3();
const pukul=(f)=>{f=f-Math.floor(f);return f<.72?Math.pow(Math.sin(f/.72*Math.PI),.8):0};// 0 = kena, 1 = terangkat
function bandTick(R,T,t){const dt=KS.dt,main=R.main&&T>=0,b=R.b,K=R.K,den=R.n;let siap=0;
 BD.forEach((q,i)=>{const D=q.D;if(!D)return;siap++;const mulai=-KSH+1+i*.45,ada=T>mulai&&T<ksDur()+KSA-.9;if(ada!==q.g.visible){q.g.visible=ada;const w=ksW(q.b.x,LT+(q.b.y||0)+1,q.b.z);sembur(w,16,{sel:'bintang',c:0xffffff,c1:KPAL[i%KPAL.length][0],v:3,t:.7,s:.4,s1:.05,vr:4,rad:.5});asapP(w,6,.8,0xe8e4ff,{a:.4})}
  if(!ada)return;if(!R.dekat)return;D.m.rotation.set(0,0,0);D.m.position.set(0,0,0);D.mx.update(dt);D.kedip&&D.kedip(dt);D.m.updateMatrixWorld(true);q.g.updateMatrixWorld(true);const kanan=arahK(q.yaw,_kn),k=q.b.k,G=q.g,titik=(v,x,y,z)=>G.localToWorld(v.set(x,y,z));
  const goy=main?1:.25,ayun=Math.sin(b*Math.PI)*goy;let y=0;
  if(T>=ksDur()){// membungkuk memberi hormat, lalu melambai
   const u=T-ksDur(),h=Math.sin(Math.min(1,Math.max(0,(u-.6)/1.6))*Math.PI);boneRot(tulang(D,'spine_01'),kanan,h*.55);boneRot(tulang(D,'spine_02'),kanan,h*.35);if(k!=='drum'&&u>2.3)jangkau(D,'r',titik(_ta,-.55+Math.sin(u*9)*.16,2.05,.15),titik(_pa,-1.4,1,-.2).sub(G.localToWorld(_pb.set(0,1.4,0))));if(q.stik)q.stik.forEach(o=>o.visible=false);if(k==='vokal'&&q.al)q.al.visible=false;return}
  if(q.al)q.al.visible=true;if(q.stik)q.stik.forEach(o=>o.visible=true);
  if(k==='drum'){// duduk
   for(const s of['l','r']){const p=tulang(D,'thigh_'+s),c=tulang(D,'calf_'+s);boneRot(p,kanan,-1.35);boneRot(p,ATAS,s==='l'?.32:-.32);boneRot(c,kanan,1.3+(s==='r'&&main?.12*den:0))}y=-.36+(main?.02*Math.sin(b*Math.PI*2):0)}
  else y=-tekuk(D,kanan,(.1+.16*K*goy)*(.5+.5*Math.cos(b*Math.PI*2))*(main?1:.2));
  D.m.position.y=y;boneRot(tulang(D,'spine_02'),ATAS,ayun*(k==='vokal'?.18:.1));boneRot(tulang(D,'spine_01'),kanan,.05+.04*den*goy);boneRot(tulang(D,'head'),kanan,(k==='vokal'?-.05:.12)*(1+den*goy)-(k==='gitar'?.1*K:0));D.m.updateMatrixWorld(true);
  const siku=(v,x,yy,z)=>v.set(x,yy,z).applyAxisAngle(ATAS,q.yaw);
  if(k==='vokal'){const f=Math.floor(b/8)%4,m=main;titik(_ta,-.13+ayun*.03,1.5+y,.33);jangkau(D,'r',_ta,siku(_pa,-1,-.6,.1));
   if(f===0)titik(_tb,.55+.1*ayun,1.25+.15*Math.sin(b*Math.PI*.5),.35);else if(f===1)titik(_tb,.42+.18*ayun,2.15,.2);else if(f===2)titik(_tb,.68,1.55+.1*den,.4);else titik(_tb,.35,1.95+.18*pukul(b),.3);if(!m)titik(_tb,.32,.95,.12);
   q.lt=(q.lt||_tb.clone()).lerp(_tb,Math.min(1,dt*7));jangkau(D,'l',q.lt,siku(_pb,1,-.35,-.25));const h=tulang(D,'hand_r');if(q.al&&h){ks__v1.setFromMatrixPosition(h.matrixWorld);G.worldToLocal(ks__v1);q.al.position.set(ks__v1.x+.035,ks__v1.y+.035,ks__v1.z+.035);q.al.rotation.set(-.5,0,-.42)}
   G.position.x=q.b.x+(m?Math.sin(b*Math.PI/8)*.55:0);G.position.z=q.b.z+(m?Math.cos(b*Math.PI/16)*.18:0);G.rotation.y=q.b.yaw+(m?Math.sin(b*Math.PI/16)*.22:0);q.yaw=KSY+G.rotation.y}
  else if(k==='gitar'||k==='bas'){const o=q.al,an=k==='bas'?.36:.46;o.position.set(-.13,1.02+y+.02*ayun,.27);o.rotation.set(.0,-.18,an+.05*ayun+(k==='gitar'?.16*Math.max(0,K-.6):0));o.updateMatrixWorld(true);
   const ku=Math.sin(b*Math.PI*(k==='bas'?2:4))*(main?.075:0),nk=.47+.13*Math.sin(Math.floor(b/2)*2.3);o.localToWorld(_ta.set(.02,.1+ku,.1));jangkau(D,'r',_ta,siku(_pa,-1,-.15,-.55));o.localToWorld(_tb.set(nk,-.09,.05));q.lt=(q.lt||_tb.clone()).lerp(_tb,Math.min(1,dt*12));jangkau(D,'l',q.lt,siku(_pb,1,-.9,-.1));
   q.put=main&&K>.72?Math.sin(b*Math.PI/8)*.35:q.put*.95;G.rotation.y=q.b.yaw+q.put;q.yaw=KSY+G.rotation.y}
  else if(k==='drum'){const hh=main?pukul(b*2):.5,sn=main?pukul(b/2+.5):.6,cr=main&&R.bar%4===0&&R.bb<.9;// tangan kanan simbal, kiri snare
   titik(_ta,cr?-.5:-.32,cr?1.32:1.0+.2*hh,cr?.52:.4);titik(_tb,.4,.84+.3*sn,.3);if(main&&R.bar%4===3&&R.bb>2){titik(_ta,-.2,1.05+.22*pukul(b*2),.5);titik(_tb,.22,1.05+.22*pukul(b*2+.5),.5)}
   jangkau(D,'r',_ta,siku(_pa,-1,-.5,-.5));jangkau(D,'l',_tb,siku(_pb,1,-.5,-.5));q.stik.forEach((o,j)=>{const h=tulang(D,j?'hand_l':'hand_r');ks__v1.setFromMatrixPosition(h.matrixWorld);G.worldToLocal(ks__v1);o.position.copy(ks__v1);const u=j?sn:hh;o.rotation.set(1.75-u*1.2,0,j?.25:-.25)})}
  else if(k==='kibor'){const s=Math.floor(b*2);for(const[j,sd]of[[0,'r'],[1,'l']]){const sx=j?1:-1;titik(j?_tb:_ta,sx*(.2+.09*Math.sin(s*2.1+j*2)),1.17+(main?.045*Math.abs(Math.sin((b*2+j*.5)*Math.PI)):0),.45);jangkau(D,sd,j?_tb:_ta,siku(j?_pb:_pa,sx,-.7,-.4))}}
  else{const g=main?Math.sin(t/28)*.025*(R.bb%1<.55?1:.2):0;for(const[j,sd]of[[0,'r'],[1,'l']]){const sx=j?1:-1,p=Math.sin(Math.floor(b)*1.9+j)*.16;titik(j?_tb:_ta,sx*.3+p+g,1.06,.36);jangkau(D,sd,j?_tb:_ta,siku(j?_pb:_pa,sx,-.7,-.4))}}});
 return siap}

/* ---------- joget pemain: H = {root,AD,bd} ---------- */
function jogetPose(H,seed,simpan){const R=KS.R;if(!R||!R.main)return;const b=R.b+seed*.0,gy=(Math.floor(R.b/8)+seed)%4,den=R.n;
 if(H.AD&&H.AD.m&&H.AD.m.visible){const D=H.AD,yaw=H.root.rotation.y,kn=arahK(yaw,_kn).clone();H.root.updateMatrixWorld(true);const s1=Math.sin(b*Math.PI),loncat=gy===3?.16*Math.abs(s1):0;
  const tr=tekuk(D,kn,.1+.24*(.5+.5*Math.cos(b*Math.PI*2)));D.m.position.y+=loncat-tr;boneRot(tulang(D,'spine_01'),ATAS,s1*(gy===2?.32:.16));boneRot(tulang(D,'spine_02'),ks__v1.copy(kn).applyAxisAngle(ATAS,Math.PI/2),s1*.12);boneRot(tulang(D,'head'),kn,.1*den);H.root.updateMatrixWorld(true);
  const ul=tulang(D,'upperarm_l'),ur=tulang(D,'upperarm_r'),ll=tulang(D,'lowerarm_l'),hl=tulang(D,'hand_l');if(!ul||!ur||!ll||!hl)return;ks__v1.setFromMatrixPosition(ul.matrixWorld);ks__v2.setFromMatrixPosition(ur.matrixWorld);const L=ks__v1.distanceTo(ks__v3.setFromMatrixPosition(ll.matrixWorld))+ks__v3.distanceTo(_v4.setFromMatrixPosition(hl.matrixWorld)),mid=ks__v1.add(ks__v2).multiplyScalar(.5).clone();
  const J=simpan.jt||(simpan.jt={l:new THREE.Vector3(.3,-.8,.2),r:new THREE.Vector3(-.3,-.8,.2)}),p=pukul(b),p2=pukul(b+.5),ganti=Math.floor(b/2)%2;
  if(gy===0){_ta.set(-.88,.42+.5*p,.3);_tb.set(.88,.42+.5*p2,.3)}else if(gy===1){_ta.set(-.72+.34*s1,.95,.1);_tb.set(.72+.34*s1,.95,.1)}
  else if(gy===2){_ta.set(ganti?-1.15:-.6,ganti?.35:-.4,.25);_tb.set(ganti?.6:1.15,ganti?-.4:.35,.25)}else{const c=.08+.6*p;_ta.set(-c,.02+.3*p,.72);_tb.set(c,.02+.3*p,.72)}
  const h=Math.min(1,KS.dt*13);J.r.lerp(_ta,h);J.l.lerp(_tb,h);for(const s of['r','l']){ks__v2.copy(J[s]).multiplyScalar(L).applyAxisAngle(ATAS,yaw).add(mid);jangkau(D,s,ks__v2,ks__v3.set(s==='l'?1:-1,-.5,-.35).applyAxisAngle(ATAS,yaw))}}
 else if(H.bd){const s=Math.sin(b*Math.PI);poseLengan(H.bd,{arm:-2.3+.6*s,armL:-2.3-.6*s})}}
const ksJoget=()=>KS.jg&&KS.on&&KS.d<45&&playing&&!B&&!RIDE.on&&!DRIVE&&!FLY&&!ACT&&!swim;
// dipanggil rpgAv untuk pemain lain
function konserAv(a,H,diam){if(!KS.on||!diam||KS.d>70||!ksBaca(a).j)return;jogetPose(H,1+((a.nick.length*7+a.nick.charCodeAt(0))%3),a)}

/* ---------- irama: ketukan, kekuatan, dan warna saat ini ---------- */
function bukaB64(s){return new Uint8Array(bita(s))}
const DATA={};
function ksData(l){if(DATA[l]!==undefined)return DATA[l];DATA[l]=null;ambil('lagu-'+l+'.json').then(r=>r.json()).then(j=>{j.e=bukaB64(j.e);j.q=bukaB64(j.q);DATA[l]=j}).catch(e=>{console.warn('data lagu',l,e);setTimeout(()=>{if(DATA[l]===null)delete DATA[l]},8000)});return null}
function ksIrama(T){const L=LAGUBY[KS.on.l],J=ksData(KS.on.l),d=L.d,R=KS.R||(KS.R={c1:new THREE.Color(),c2:new THREE.Color(),q:new Array(8).fill(0),K:0,n:0,b:0,i:0});let b,m=0;
 const B_=J&&J.b;if(B_&&B_.length>8){let i=R.i;if(i>=B_.length||B_[i]>T)i=0;while(i<B_.length-1&&B_[i+1]<=T)i++;R.i=i;const ujung=B_.length-1,lj=60/J.bpm;b=T<B_[0]?(T-B_[0])/lj:i<ujung?i+(T-B_[i])/(B_[i+1]-B_[i]):ujung+(T-B_[ujung])/lj;m=J.m}else b=T*(L.bpm||110)/60;
 R.main=T>=0&&T<d;R.b=b-m+64;R.f=R.b-Math.floor(R.b);R.n=R.main?Math.exp(-R.f*4.5):0;R.bar=Math.floor(R.b/4);R.bb=R.b-R.bar*4;
 let e=.5;if(J&&R.main){const x=Math.min(J.e.length-1.01,T*J.r),i=Math.floor(x),f=x-i;e=(J.e[i]*(1-f)+J.e[i+1]*f)/255;for(let k=0;k<8;k++){const v=(J.q[i*8+k]*(1-f)+(J.q[i*8+8+k]||0)*f)/255;R.q[k]+=(v-R.q[k])*(v>R.q[k]?.7:.22)}}else for(let k=0;k<8;k++)R.q[k]*=.93;
 R.K+=((R.main?e:0)-R.K)*Math.min(1,KS.dt*2.5);const w=KPAL[Math.floor(R.b/16)%KPAL.length];R.c1.lerp(kc(w[0],_c1),Math.min(1,KS.dt*4));R.c2.lerp(kc(w[1],_c1),Math.min(1,KS.dt*4));return R}

/* ---------- lampu dan layar ---------- */
const LAMP=Array.from({length:7},(_,i)=>[-4.8+i*1.6,6.42,1.25+(i%2)*1.6]),TARG=Array.from({length:7},()=>new THREE.Vector3()),TURUN=new THREE.Vector3(0,-1,0);
function cahayaTick(R,T,dt){const A=KS.terang,k=KT.sorot,c=KT.sc.array,l=KT.lc.array,pola=Math.floor(R.b/16)%4,b=R.b,akhir=T>=ksDur();
 for(let i=0;i<13;i++){const w=(i+R.bar)%2?R.c1:R.c2;let a;
  if(i<7){const[x,y,z]=LAMP[i];if(akhir||T<0)ks__v1.set(x*.7,LT,2.2);else if(pola===0)ks__v1.set(x+Math.sin(b*Math.PI/4+i*.9)*2.6,LT,2+Math.cos(b*Math.PI/4+i)*1.8);else if(pola===1)ks__v1.set(Math.sin(b*Math.PI/8)*3.4+(i-3)*.35,LT,2.4);else if(pola===2)ks__v1.set((R.bar%2?1:-1)*x*.9,LT,1.8+(i%2)*1.5);else ks__v1.set(x*1.2+Math.sin(b*Math.PI/2+i*2)*1.1,LT,3.1+Math.sin(b*Math.PI/2+i)*.8);
   if(i===3&&!akhir)ks__v1.set(BD[0].g.position.x,LT,BD[0].g.position.z);// satu lampu selalu mengikuti vokalis
   const q=TARG[i];q.lerp(ks__v1,Math.min(1,dt*(pola===2?9:4)));ks__v2.set(x,y,z);ks__v3.copy(q).sub(ks__v2);const L=ks__v3.length(),r=i===3?.75:.95;_q1.setFromUnitVectors(TURUN,ks__v3.normalize());_m1.compose(ks__v2,_q1,_v4.set(r,L,r));k.setMatrixAt(i,_m1);
   a=(i===3?.62:.38+.25*R.K+.35*R.n)*A;_m2.compose(_v5.set(q.x,LT+.03,q.z),_q1.identity(),_v4.set(r*1.15,1,r*1.15));KT.lantai.setMatrixAt(i,_m2);const p=i===3?PUTIH_:w;l[i*4]=p.r;l[i*4+1]=p.g;l[i*4+2]=p.b;l[i*4+3]=a*(i===3?.75:1);c[i*4]=p.r;c[i*4+1]=p.g;c[i*4+2]=p.b;c[i*4+3]=a}
  else{const j=i-7,x=-6+j*2.4,s=x<0?-1:1,m=Math.sin(b*Math.PI/8+j*.8),n=Math.cos(b*Math.PI/8+j*1.3);ks__v3.set(s*(.25+.35*Math.abs(m))+.2*n,1,-.12+.3*n).normalize();_q1.setFromUnitVectors(TURUN,ks__v3);_m1.compose(ks__v2.set(x,7.3,3.6),_q1,_v4.set(2.4,46,2.4));k.setMatrixAt(i,_m1);a=(.3+.35*R.K+.15*R.n)*A*(R.main?1:.4);c[i*4]=w.r;c[i*4+1]=w.g;c[i*4+2]=w.b;c[i*4+3]=a}}
 k.instanceMatrix.needsUpdate=KT.lantai.instanceMatrix.needsUpdate=KT.sc.needsUpdate=KT.lc.needsUpdate=true;
 const u=KT.led.material.uniforms;u.uT.value+=dt*(.6+R.K);u.uB.value=R.n;u.uE.value=R.K;u.uA.value=Math.min(1,KS.terang*1.4);u.uP.value=Math.floor(R.b/16+1)%4;u.uC1.value.copy(R.c1);u.uC2.value.copy(R.c2);for(let i=0;i<8;i++)u.uQ.value[i]=R.q[i];
 const li=ksLirik(T),jd=T<7||akhir||li||R.main&&R.b%64>56?1:0;u.uJ.value+=(jd-u.uJ.value)*Math.min(1,dt*4);
 const tl=li?'~'+li[2]:T<-3||T>=0&&T<ksDur()?'judul':T<0?String(Math.ceil(-T)):'akhir';if(KT.tulis!==tl+KS.on.n){KT.tulis=tl+KS.on.n;layarTulis(tl,li)}
 KT.garis.material.color.copy(R.c1).lerp(R.c2,.5+.5*Math.sin(b*Math.PI/2)).multiplyScalar(A*(.45+.55*R.n+.2*R.K))}
// baris lirik saat ini: [teks, baris berikutnya, nomor], atau null
function ksLirik(T){const J=KS.on&&DATA[KS.on.l],l=J&&J.l;if(!l||T<0||T>=ksDur())return null;let i=-1;while(i<l.length-1&&l[i+1][0]<=T)i++;return i>=0&&l[i][1]?[l[i][1],l[i+1]&&l[i+1][1]||'',i]:null}
function layarTulis(x,li){const c=KT.jc,g=c.getContext('2d'),W=c.width,H=c.height,L=LAGUBY[KS.on.l];g.clearRect(0,0,W,H);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const tl=(s,y,p,w,f='900')=>{g.font=`${f} ${p}px Nunito,Arial,sans-serif`;const m=g.measureText(s).width;if(m>W-90){p=Math.floor(p*(W-90)/m);g.font=`${f} ${p}px Nunito,Arial,sans-serif`}g.lineWidth=p*.16;g.strokeStyle='rgba(6,14,34,.85)';g.strokeText(s,W/2,y);g.fillStyle=w;g.fillText(s,W/2,y)};
 if(li){g.font='900 104px Nunito,Arial,sans-serif';const br=s=>{if(g.measureText(s).width<=W-80)return[s];const k=s.split(' ');let m=1e9,h=[s];for(let i=1;i<k.length;i++){const a=k.slice(0,i).join(' '),b=k.slice(i).join(' '),w=Math.max(g.measureText(a).width,g.measureText(b).width);if(w<m){m=w;h=[a,b]}}return h},b=br(li[0]);b.forEach((s,i)=>tl(s,H*(b.length>1?.15+i*.18:.24),104,'#fff6cf'));if(li[1])tl(li[1],H*.52,46,'#bfe6ff','800')}
 else if(/^\d$/.test(x))tl(x,H*.42,400,'#ffd23f');else if(x==='akhir'){tl('Terima kasih!',H*.27,130,'#ffd23f');tl('KONSER PILAR MAS',H*.48,58,'#ffffff')}else{tl('KONSER PILAR MAS',H*.12,46,'#ffd23f');tl(L.n,H*.33,122,'#ffffff');tl(L.p,H*.52,58,'#bfe6ff');if(KS.on.nick)tl('Pilihan '+KS.on.nick,H*.67,40,'#ffe9a8','800')}
 KT.jt.needsUpdate=true}

/* ---------- asap, confetti, kembang api ---------- */
const KON=[0xff3d81,0xffd23f,0x28c8ff,0x4ade80,0xffffff,0xa78bfa];
function kembang(x,y,z,c){const p=ksW(x,y,z);sembur(p,46,{sel:'lembut',c:0xffffff,c1:c,v:9,d:1.5,g:2.4,t:1.7,s:.75,s1:.12});sembur(p,14,{sel:'bintang',c:0xffffff,c1:c,v:6,d:1.6,g:2,t:1.5,s:1.1,s1:.1,vr:3});sinar(p,c,1.2,.4)}
function luncur(x,z,y,c){const a=ksW(x,7,z),o=new THREE.Object3D();fx(o,.75,(q,k)=>{ptk(a.x,7+(y-7)*(1-(1-k)*(1-k)),a.z,{c:0xfff2c0,c1:0xff8a3d,t:.45,s:.4,s1:.05,v:[serak(.4),-.5,serak(.4)]})});setTimeout0(.75,()=>{if(KS.on)kembang(x,y,z,c)})}
const semprotA=()=>[-5.4,-3.6,3.6,5.4].forEach(x=>{const w=ksW(x,LT+.1,3.7);for(let i=banyak(14);i--;)ptk(w.x,w.y,w.z,{sel:'asap',n:1,c:0xffffff,c1:0xcfd8ea,v:[serak(.7),acak(9,5),serak(.7)],d:2.6,t:acak(1.3,.7),s:.35,s1:1.7,a:.5})});
const hujan=n=>{for(let i=banyak(n);i--;){const w=ksW(serak(8),acak(9.5,7.6),acak(12,4.8));ptk(w.x,w.y,w.z,{sel:'daun',n:1,c:KON[Math.random()*6|0],v:[serak(.9),acak(-.4,-1.4),serak(.9)],g:.5,d:.4,t:acak(5,3.2),s:.16,s1:.14,vr:serak(7)})}};
function ledakTick(R,T,dt){const J=DATA[KS.on.l],d=ksDur(),lewat=x=>KS.tT<x&&T>=x;if((KS.as=(KS.as||0)+dt*5*FXQ()*KS.terang)>1){KS.as=0;const w=ksW(serak(5.5),LT+.15,serak(3)+.8);ptk(w.x,w.y,w.z,{sel:'asap',n:1,c:R.c1.getHex(),c1:0x8890b8,v:[serak(.5),.12,serak(.5)],t:4,s:1.2,s1:3.2,a:.13})}
 if(lewat(0)){semprotA();hujan(40);soraki(.8)}
 if(J&&J.p)for(const p of J.p)if(lewat(p)){semprotA();hujan(90);soraki(.55);[-7,-2.5,2.5,7].forEach((x,i)=>setTimeout0(i*.18,()=>KS.on&&luncur(x,-9,15+(i%2)*3,KON[i])))}
 if(R.main&&R.K>.62&&R.bar!==KS.br){KS.br=R.bar;if(R.bar%4===0)luncur(serak(8),-9-Math.random()*4,14+Math.random()*6,KON[Math.random()*6|0]);if(R.bar%8===4)semprotA();if(R.bar%2===0)hujan(16)}
 if(lewat(d)){soraki(1);hujan(150);for(let i=0;i<8;i++)setTimeout0(i*.4,()=>KS.on&&luncur(-9+i*2.6,-9,14+(i*5%7),KON[i%6]))}KS.tT=T}

/* ---------- suara lagu: dialirkan, tidak dibuka seluruhnya, supaya hemat memori HP ---------- */
const KA={el:null,g:null,f:null,l:'',koreksi:0,v:-1};
const HENING='data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA';
function ksSuaraSiap(){if(KA.el||!AC||!G_)return;const e=KA.el=new Audio();e.preload='auto';e.playsInline=true;e.src=HENING;const p=e.play();if(p)p.then(()=>{if(!KA.l)e.pause()}).catch(()=>{});
 try{const s=AC.createMediaElementSource(e);KA.f=AC.createBiquadFilter();KA.f.type='lowpass';KA.f.frequency.value=20000;KA.g=AC.createGain();KA.g.gain.value=0;s.connect(KA.f);KA.f.connect(KA.g);KA.g.connect(G_.duck)}catch(x){console.warn('suara konser',x)}
 e.addEventListener('error',()=>{const l=KA.l;if(!l||KA.coba===l)return;KA.coba=l;ambil(LAGUBY[l].f).then(r=>r.blob()).then(b=>{if(KA.l===l){KA.url=URL.createObjectURL(b);e.src=KA.url}}).catch(()=>toast('Lagunya gagal dimuat','Periksa sambungan internetmu. Pertunjukannya tetap jalan'))})}
// pemutaran pertama harus berasal dari sentuhan pemain (aturan iPhone)
['pointerup','touchend','keydown'].forEach(n=>addEventListener(n,()=>{ksSuaraSiap()},{passive:true}));
const ksKeras=d=>Math.pow(Math.max(0,Math.min(1,1-(d-16)/64)),1.4),ksDengar=()=>KS.on&&KS.on.yakin&&!B&&KA.el&&RS.vm?ksKeras(KS.d)*(ksT()>-1.5&&ksT()<ksDur()?1:0):0;
function lagu(T){const e=KA.el;if(!e||!KA.g)return;const l=started&&KS.on&&KS.on.yakin&&KS.d<95&&RS.vm&&!document.hidden?KS.on.l:'';
 if(l!==KA.l){KA.l=l;KA.coba='';if(KA.url){URL.revokeObjectURL(KA.url);KA.url=null}e.pause();if(l){e.src='audio/'+LAGUBY[l].f;e.load()}}
 if(!l)return;const d=ksDur(),main=T>=0&&T<d;if(!main){if(!e.paused)e.pause()}else if(AC.state==='running'){const beda=e.currentTime-T,w=jamD();if(e.paused){if(w>KA.koreksi){KA.koreksi=w+1.5;try{e.currentTime=T}catch(x){}const p=e.play();if(p)p.catch(()=>{})}}else if(Math.abs(beda)>.3&&!e.seeking&&e.readyState>=2&&w>KA.koreksi){KA.koreksi=w+4;e.currentTime=T+.08}}
 const v=main&&!B?ksKeras(KS.d)*Math.min(1,(d-T)/2.5,T/.05+.2):0;if(Math.abs(v-KA.v)>.01||!v!==!KA.v){KA.v=v;ke(KA.g.gain,v*1.15,.25);ke(KA.f.frequency,900+19000*Math.pow(ksKeras(KS.d),1.6),.4)}}
let SRK=null;function soraki(v){if(!AC||AC.state!=='running'||!RS.ve||B)return;const k=ksKeras(KS.d)*v;if(k<.03)return;SRK=SRK||ambil('sorak.mp3').then(r=>r.arrayBuffer()).then(decode);SRK.then(b=>{const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=k*.8;s.connect(g);g.connect(G_.ef);s.start()}).catch(()=>{SRK=null})}

/* ---------- jaringan ---------- */
const KSN={j:0};
function ksBaca(a){const r=a&&a.tgt&&a.tgt.m;if(!r||typeof r!=='object')return KSN;if(a.kr===r)return a.kv;a.kr=r;const v={j:r.j===1};
 if(typeof r.l==='string'&&LAGUBY[r.l]&&typeof r.n==='string'&&/^[a-z0-9]{4}$/.test(r.n)&&Number.isInteger(r.e)&&r.e>=-KSH&&r.e<=LAGUBY[r.l].d+KSA){v.l=r.l;v.n=r.n;v.e=r.e;v.h=r.h===1;v.s=r.s===1;v.a=r.a===1;if(v.a&&typeof r.q==='string'&&LAGUBY[r.q])v.q=r.q}
 // detik lagu baru dipercaya saat angkanya berganti; angka pertama yang terlihat bisa sudah lewat sampai 2 detik
 const w=jamD();if(v.n){if(a.kn===v.n&&a.ke!==v.e)v.t0=w-v.e;else if(v.e===-KSH)v.t0=w-v.e;v.w=w}a.kn=v.n;a.ke=v.e;return a.kv=v}
window.__konser=()=>{const r={},o=KS.on;if(ksJoget())r.j=1;if(o){r.l=o.l;r.n=o.n;r.e=Math.max(-KSH,Math.floor(ksT()/2)*2);if(o.h)r.h=1;if(o.sm){r.a=1;if(LAGUBY[KS.lanjut])r.q=KS.lanjut}}else if(KS.stop){if(KS.stop.a)r.a=1;r.l=KS.stop.l;r.n=KS.stop.n;r.e=0;r.h=1;r.s=1}else if(!r.j)return 0;return r};
const ksRk=n=>n.slice(0,2),ksDihenti=n=>(KS.henti.get(ksRk(n))||0)>jamD(),ksBolehHenti=()=>{const o=KS.on;return!!o&&(o.h||!!o.sm&&jamD()-(o.hw||0)>10)};// pemilihnya sudah pergi: siapa pun boleh menghentikan
function ksTukar(){const w=jamD();if(KS.stop&&w>KS.stop.t)KS.stop=null;if(!MP.av)return;let P=null,Pa=null;if(KS.on&&!KS.on.hw)KS.on.hw=w;
 for(const a of MP.av.values()){const v=ksBaca(a);if(!v.n)continue;
  if(v.s){if(v.h&&v.a)KS.henti.set(ksRk(v.n),w+600);if(v.h&&KS.on&&(KS.on.n===v.n||v.a&&KS.on.sm&&ksRk(KS.on.n)===ksRk(v.n))){toast('Konser dihentikan',a.nick+' menghentikan pertunjukannya');ksSelesai(true)}KS.habis.add(v.n);continue}
  if(KS.habis.has(v.n)||w-v.w>12||v.a&&ksDihenti(v.n))continue;// pengirimnya diam terlalu lama
  if(KS.on&&KS.on.n===v.n){if(v.l!==KS.on.l){if(v.a&&v.l<KS.on.l)ksMulai(Object.assign(KS.on,{l:v.l,lj:1}));continue}if(v.a&&!KS.on.sm){KS.on.sm=true;ksPanelBaru()}if(v.h){KS.on.hw=w;KS.on.nick=a.nick}if(v.t0!==undefined&&(!KS.on.yakin||v.h)&&!KS.on.h){if(!KS.on.yakin||Math.abs(v.t0-KS.on.t0)>.35)KS.on.t0=v.t0;KS.on.yakin=true;v.t0=undefined}continue}
  const m=v.t0!==undefined?v.t0:w-v.e-1;if(!P||m<P.t0-1||Math.abs(m-P.t0)<=1&&v.n<P.n){P={l:v.l,n:v.n,t0:m,yakin:v.t0!==undefined,h:false,nick:v.h?a.nick:'',e:v.e,sm:v.a}}}
 if(!P||P.e>LAGUBY[P.l].d-4)return;const o=KS.on;
 if(!o)return ksMulai(P);
 // dua pertunjukan sekaligus: yang mulai lebih dulu menang
 if(P.t0<o.t0-2||Math.abs(P.t0-o.t0)<=2&&P.n<o.n){if(o.h){KS.lanjut=!o.sm?o.l:P.sm?null:'*';toast((P.nick||'Pemain lain')+' memilih lebih dulu',KS.lanjut?'Pilihanmu tampil sesudah ini':'Semua lagu diputar bergantian')}KS.habis.add(o.n);ksMulai(P)}}

/* ---------- mulai, selesai, pilih ---------- */
function ksMulai(o){KS.on=o;KS.R=null;KS.tT=ksT();KS.br=-1;KS.t0=0;ksData(o.l);if(o.lj);else if(o.h||KS.d<60){SFX.magic()}else if(started&&o.nick)rtoast('🎤 Konser dimulai di Panggung Hiburan',`${esc(o.nick)} memutar ${o.sm?'semua lagu':LAGUBY[o.l].n}. Ayo menonton!`);duKirim();ksPanelBaru()}
function ksSelesai(putus){const o=KS.on;if(!o)return;KS.habis.add(o.n);if(KS.habis.size>60)KS.habis.delete(KS.habis.values().next().value);if(putus&&o.h){KS.stop={l:o.l,n:o.n,t:jamD()+8,a:o.sm};if(o.sm)KS.henti.set(ksRk(o.n),jamD()+600)}KS.on=null;KS.R=null;KS.jg=0;KS.kam=false;BD.forEach(q=>{q.g.visible=false;q.lt=null});KS.mulaiL=jamD()+2.5+Math.random()*1.5;duKirim();ksPanelBaru()}
// putar semua: pindah ke lagu berikutnya. Permintaan pemain didahulukan, lalu daftarnya berlanjut dari lagu itu
function ksLanjut(){const o=KS.on,w=jamD(),q=[];if(LAGUBY[KS.lanjut])q.push(KS.lanjut);for(const a of MP.av?MP.av.values():[]){const v=a.kv;if(v&&v.q&&v.n===o.n&&w-v.w<12)q.push(v.q)}q.sort();
 let l=o.l,t0=o.t0,k=parseInt(o.n.slice(2),36),p=q[0];KS.habis.add(o.n);do{t0+=LAGUBY[l].d+KSJ+KSMJ;l=p||LAGU[(LAGU.findIndex(x=>x.id===l)+1)%LAGU.length].id;p=null;k=(k+1)%1296}while(w>t0+LAGUBY[l].d+KSJ);
 if(KS.lanjut===l||KS.lanjut==='*')KS.lanjut=null;ksMulai(Object.assign({},o,{l,t0,n:ksRk(o.n)+k.toString(36).padStart(2,'0'),lj:1}))}
function ksPilih(l){const sm=l==='*';if(!sm&&!LAGUBY[l])return;
 if(sm&&KS.on&&KS.on.h){KS.on.sm=true;KS.lanjut=null;SFX.click();toast('🔁 Putar semua menyala','Lagu berganti sendiri sampai dihentikan');duKirim();return ksPanelBaru()}
 if(KS.on){if(KS.lanjut===l)KS.lanjut=null;else{KS.lanjut=l;toast('Masuk antrean 🎵',(sm?'Semua lagu':LAGUBY[l].n)+' tampil sesudah lagu ini')}SFX.click();return ksPanelBaru()}
 KS.lanjut=null;KS.stop=null;if(sm)l=LAGU[0].id;ksMulai({l,sm,n:Math.random().toString(36).slice(2,6).padEnd(4,'0'),t0:jamD()+KSH,h:true,yakin:true,nick:MP.nick||'Pemain'});if(PANEL)closePanel();toast(sm?'🔁 Putar semua lagu':'🎤 '+LAGUBY[l].n,sm?'Lagu berganti sendiri sampai dihentikan':'Konser dimulai sebentar lagi!')}

/* ---------- panel dan tombol ---------- */
const ksPanelBaru=()=>{if(PANEL&&(PANEL.view||PANEL.tab)==='konser')renderPanel()};
function pKonser(){const o=KS.on,T=ksT(),baris=(ic,n,s,btn,kl='')=>`<div class="it ${kl}"><span class="ic">${ic}</span><span class="tx"><b>${n}</b><small>${s}</small></span>${btn}</div>`,tb=(a,v,t,g='')=>`<button class="rbtn ${g}" data-a="${a}" data-v="${v}">${t}</button>`;let h='';
 if(!RS.vm)h+=baris('🔇','Musik sedang mati','Nyalakan supaya lagunya terdengar',tb('ksbunyi','','Nyalakan'));
 if(o){const L=LAGUBY[o.l];h+='<h3>🎤 Sedang tampil</h3>'+baris(L.ic,L.n,`${o.sm?'🔁 Putar semua':L.p} · ${o.nick?'pilihan '+esc(o.nick)+' · ':''}sisa ${mmss(L.d-Math.max(0,T))}`,ksBolehHenti()?tb('ksstop','','Hentikan','g'):'','on')}
 h+=`<h3>🎵 ${o?'Pilih lagu berikutnya':'Pilih lagu konser'}</h3><p class="s">${o?o.sm?'Lagu pilihanmu tampil sesudah lagu ini, lalu daftarnya berlanjut dari situ.':'Lagu pilihanmu tampil sesudah lagu ini selesai.':'Band Pilar Mas akan membawakannya. Semua pemain yang online ikut menonton.'}</p>`;
 if(LAGU.length>1&&!(o&&o.sm))h+=baris('🔁','Putar semua lagu',`${LAGU.length} lagu bergantian, berulang sampai dihentikan`,KS.lanjut==='*'?tb('kspilih','*','Batal','g'):tb('kspilih','*',!o?'Mainkan':o.h?'Nyalakan':'Berikutnya'),KS.lanjut==='*'?'on':'');
 if(LAGU.length>1&&!o)h+=baris('🎲','Kejutkan aku','Lagunya dipilih secara acak',tb('ksacak','','Mainkan'));
 return h+LAGU.map(L=>baris(L.ic||'🎵',L.n,`${L.p} · ${mmss(L.d)}`,KS.lanjut===L.id?tb('kspilih',L.id,'Batal','g'):tb('kspilih',L.id,o?'Berikutnya':'Mainkan'),KS.lanjut===L.id?'on':'')).join('')}
function ksAct(a,v){if(a==='kspilih')ksPilih(v);else if(a==='ksacak')ksPilih(LAGU[Math.random()*LAGU.length|0].id);else if(a==='ksstop'){if(ksBolehHenti()){KS.on.h=true;KS.lanjut=null;SFX.click();ksSelesai(true)}}else if(a==='ksbunyi'){RS.vm=60;volume();rsave(true);tombolSuara();SFX.click();ksPanelBaru()}}
{const e=document.createElement('div');e.id='ksBar';e.className='card';e.innerHTML='<div id="ksLrc"></div><button type="button" id="ksJdl"><b></b><i><u></u></i></button><button type="button" id="ksJg">💃<span>Joget</span></button><button type="button" id="ksKm">🎥<span>Kamera</span></button><button type="button" id="ksHt" aria-label="Hentikan konser">⏹️<span>Hentikan</span></button>';document.body.appendChild(e);
 const st=document.createElement('style');st.textContent=`#ksBar{position:fixed;left:50%;bottom:98px;transform:translateX(-50%);display:none;align-items:center;gap:6px;padding:5px 6px;border-radius:26px;z-index:4;max-width:calc(100vw - 24px);border-color:#fbcfe8}#ksBar.on{display:flex}
#ksBar button{font:900 13px Nunito,sans-serif;color:#fff;background:transparent;border:2px solid rgba(255,255,255,.35);border-radius:22px;min-height:42px;padding:0 12px;cursor:pointer;display:flex;align-items:center;gap:5px;white-space:nowrap}#ksBar button.on{background:#db2777;border-color:#fbcfe8}#ksBar #ksJdl{flex-direction:column;align-items:stretch;justify-content:center;gap:4px;border:0;background:linear-gradient(135deg,#7c3aed,#db2777);width:178px;min-width:0}
#ksJdl b{display:block;overflow:hidden;text-overflow:ellipsis;text-align:center;font-size:13px;line-height:1.15}#ksJdl i{display:block;height:4px;border-radius:3px;background:rgba(255,255,255,.3);overflow:hidden}#ksJdl u{display:block;height:100%;width:0;background:#ffd23f}#ksLrc{position:absolute;left:50%;bottom:calc(100% + 7px);transform:translateX(-50%);width:max-content;max-width:min(86vw,560px);text-align:center;font:900 17px/1.25 Nunito,sans-serif;color:#fff6cf;text-shadow:0 0 5px #06102a,0 1px 3px #06102a,0 0 12px #06102a;pointer-events:none}#ksLrc:empty{display:none}#ksBar #ksHt{min-width:42px;justify-content:center}#ksBar:not(.sm) #ksHt{display:none}#ksBar:not(.main) #ksJg,#ksBar:not(.main) #ksKm,#ksBar:not(.main) #ksJdl i{display:none}
body.touch #ksBar{bottom:max(10px,env(safe-area-inset-bottom))}body.touch.ks #chat{bottom:74px!important}body.tl #ksBar,body.dlg #ksBar,body.inbattle #ksBar{display:none!important}
@media (orientation:portrait){body.touch #ksBar{bottom:186px}body.touch.ks #chat{bottom:250px!important}}
@media (max-height:430px){#ksLrc{font-size:14px;bottom:calc(100% + 4px)}#ksBar{padding:3px 4px}#ksBar button{min-height:40px;padding:0 9px;font-size:12px}#ksBar #ksJdl{width:128px}#ksJdl b{font-size:11.5px}}
@media (max-width:760px) and (orientation:landscape),(max-width:480px){#ksBar button span{display:none}}`;document.head.appendChild(st);
 e.addEventListener('pointerdown',q=>q.stopPropagation());$('ksJdl').addEventListener('click',()=>openPanel('konser'));
 $('ksHt').addEventListener('click',()=>ksAct('ksstop'));$('ksJg').addEventListener('click',()=>{KS.jg=KS.jg?0:1;KS.jp=pl.position.clone();SFX.click();if(KS.jg&&RIDE.on)toast('Turun dulu dari tunggangan','Lalu kamu bisa ikut joget');duKirim();ksBar()});$('ksKm').addEventListener('click',()=>{KS.kam=!KS.kam;KS.kt=0;KS.jp=pl.position.clone();SFX.click();ksBar()})}
function ksBar(){const o=KS.on,dekat=started&&KS.d<(o?48:22)&&!B&&!DRIVE&&!FLY&&!ACT&&!PANEL&&$('start').classList.contains('hide')&&!dlgOpen,e=$('ksBar');e.classList.toggle('on',dekat);document.body.classList.toggle('ks',dekat);if(!dekat)return;e.classList.toggle('main',!!o&&(o.sm||ksT()<ksDur()));e.classList.toggle('sm',!!o&&!!o.sm&&ksBolehHenti());const j=o?(o.sm?'🔁':LAGUBY[o.l].ic)+' '+LAGUBY[o.l].n:'🎵 Pilih lagu konser';if(KS.jdl!==j){KS.jdl=j;$('ksJdl').querySelector('b').textContent=j}
 if(o)$('ksJdl').querySelector('u').style.width=Math.max(0,Math.min(100,ksT()/ksDur()*100))+'%';for(const[i,v]of[['ksJg',KS.jg],['ksKm',KS.kam]]){$(i).classList.toggle('on',!!v);$(i).setAttribute('aria-pressed',!!v)}}

/* ---------- detak ---------- */
const KSP=ksW(0,0,4);
function konserTick(dt,t){{const l=KS.on?ksLirik(ksT()):null,s=l?l[0]:'';if(KS.lrc!==s){KS.lrc=s;$('ksLrc').textContent=s}}const p=pl.position;KS.dt=dt;KS.d=Math.hypot(p.x-KSP.x,p.z-KSP.z);KS.t+=dt;if(KS.t>.2){KS.t=0;ksTukar();ksBar();if(!KS.on&&KS.lanjut&&jamD()>KS.mulaiL){const l=KS.lanjut;KS.lanjut=null;if(KS.d<70)ksPilih(l);else rtoast('Antrean lagu dibatalkan','Kamu sudah jauh dari panggung')}}
 const lihat=KS.d<(GFX.r?60:100);KS.alat.visible=lihat;KS.lb.visible=KS.d<40;
 {const w=jamD(),o=KS.on;if(o&&o.sm&&w-KS.wk>15&&MP.av&&MP.av.size){ksSelesai();KS.habis.delete(o.n)}KS.wk=w}// lama tidak aktif: ikuti lagi pemain lain, siapa tahu sudah dihentikan
 let T=ksT();if(KS.on&&KS.on.sm&&T>ksDur()+KSJ){ksLanjut();T=ksT()}if(KS.on&&T>ksDur()+KSA){ksSelesai();T=-99}lagu(T);const o=KS.on;
 const mau=o&&T<ksDur()+KSA-1.2?1:0;KS.terang=(KS.terang||0)+(mau-(KS.terang||0))*Math.min(1,dt*1.8);KS.k+=((mau?Math.max(0,Math.min(1,1-(KS.d-26)/26)):0)-KS.k)*Math.min(1,dt*1.6);
 if(KT){const v=(!!o||KS.terang>.02)&&KS.d<130;KT.led.visible=KT.garis.visible=KT.sorot.visible=KT.lantai.visible=v;const q=!!o&&KS.d<75;for(const k in KT.pen.D)KT.pen.D[k].visible=q}
 if(!o){if(KT&&KT.led.visible)redup();if(KS.d>160&&BD.some(q=>q.D))bandBuang();return}
 if(KS.d>130)return;if(!KT)ksBangun();bandSiapkan();const R=ksIrama(T);R.dekat=KS.d<70;bandTick(R,T,t);cahayaTick(R,T,dt);if(KS.d<75)penontonTick(R,T);ledakTick(R,T,dt);KS.neon.material.color.copy(R.c1);
 // bergerak menghentikan joget dan kamera konser
 if(KS.jp&&(KS.jg||KS.kam)&&Math.hypot(p.x-KS.jp.x,p.z-KS.jp.z)>.35){KS.jp=null;KS.jg=0;KS.kam=false;ksBar()}
 if(T>=ksDur()&&!o.sm)KS.jg=0;if(ksJoget())jogetPose(DIRI,0,KS)}
function redup(){const a=KS.terang;KT.led.material.uniforms.uA.value=a;KT.garis.material.color.multiplyScalar(.93);for(const[c,n]of[[KT.sc,13],[KT.lc,7]]){for(let i=0;i<n;i++)c.array[i*4+3]*=.92;c.needsUpdate=true}}

/* ---------- suasana meredup dan kamera konser (dipanggil sesudah kamera dan langit dihitung) ---------- */
const LMLM=new THREE.Color(0x120a2e),_cm=new THREE.Vector3(),_ct=new THREE.Vector3();
// [posisi awal, posisi akhir, titik pandang]; P = pemain
const SHOT=[[[-3,3.4,17],[3,3,14],[0,3,0]],[[2.6,2.4,7.4],[-1.6,2.3,6.4],[0,2.5,2.4]],[[-5.8,2.6,5.4],[-3.8,2.4,5.2],[-2.4,2.2,1.7]],['P'],[[10,7.5,17],[-8,8.5,18],[0,3.2,0]],[[3.2,4.3,-2.6],[2,4.1,-2.2],[-.8,.6,7.5]],[[5.6,2.5,5.2],[3.9,2.4,5],[2.5,2.2,1.7]],[[-1.9,2.8,3.6],[1.7,2.9,3.4],[0,2.2,-.6]]];
function konserLangit(dt){const k=KS.k;if(k>.004){const r=.86*k;scene.background.lerp(LMLM,r);scene.fog.color.lerp(LMLM,r);hemi.intensity+=(.4-hemi.intensity)*r;sun.intensity+=(.2-sun.intensity)*r;stars.material.opacity=Math.max(stars.material.opacity,k*.9);bulbMat.emissive.lerp(_c1.setRGB(1,.85,.5),k*.8);
}
 // band, alat musik, dan penonton tetap terang walau sekitarnya gelap: warna bahannya dinaikkan
 if(k>.004||KS.kl){KS.kl=k>.004;const n=1+1.2*k;ALATM.color.setScalar(1+.6*k);BD.forEach(q=>{if(q.D)q.D.m.children.forEach(o=>o.material&&o.material.color.setScalar(n))});if(KT)for(const i of['badan','kaki','kepala','rambut','panjang','lengan'])KT.pen.D[i].material.color.setScalar(1+.4*k)}
 if(!KS.kam||!KS.on||!KS.R||B||PANEL)return;const n=Math.floor(KS.R.b/8),S_=GFX.r?SHOT.filter((_,i)=>i!==3&&i!==5):SHOT,s=S_[n%S_.length],u=(KS.R.b/8)%1,p=pl.position;if(s[0]==='P'){const a=pl.rotation.y+.5-u;_cm.set(p.x+Math.sin(a)*3.6,p.y+1.7+u*.4,p.z+Math.cos(a)*3.6);_ct.set(p.x,p.y+1.25,p.z)}else{_cm.fromArray(s[0]).lerp(_ct.fromArray(s[1]),u);SG.localToWorld(_cm);SG.localToWorld(_ct.fromArray(s[2]))}
 cam.position.copy(_cm);cam.lookAt(_ct)}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);konserLangit(dt)}}
