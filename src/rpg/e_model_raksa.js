/* =====================================================================
   RAKSA v2.23 — robot tempur yang bisa dinaiki (rancangan sendiri)
   Dua kelas diilhami dua aliran robot terkenal dari Jepang: robot berbentuk
   manusia, dan robot berbentuk hewan yang bersahabat dengan pilotnya.
     GARUDA     manusia, serba bisa, keris energi dan senapan cahaya
     MACAN      harimau, paling lincah, cakar laser
     NAGA       naga dan kesatria dalam satu robot, kuncinya 'badak' (bentuknya di e_model_raksa_n.js)
     ELANG      burung perang mekanis putih-emas, melayang, rudal sayap (bentuknya di e_model_raksa_l.js)
     GATOTKACA  kesatria pamungkas, sayap bulu garuda dan keris cahaya (bentuknya di e_model_raksa_k.js)
   Satuan model 1 = 2 meter di game (SKRK), tinggi kesatria sekitar 18 m, telapak di y = 0, menghadap +z.
   raksaBuat(id) memberi {g, r}: r berisi sendi yang digerakkan hz_zzzz_raksa.js
   ===================================================================== */
POLA.panel=()=>ptex('p-panel',256,256,(g,w,h)=>{g.fillStyle='#a6a6a6';g.fillRect(0,0,w,h);const L=(x,y,a,b)=>{g.fillStyle='#2a2a2a';g.fillRect(x,y,a,b);g.fillStyle='#e2e2e2';a>b?g.fillRect(x,y+b,a,1.5):g.fillRect(x+a,y,1.5,b)};L(0,0,w,3);L(0,128,w,3);L(64,0,3,128);L(180,128,3,128);L(180,60,76,3);L(0,192,110,3);L(110,192,3,64);g.fillStyle='#4a4a4a';[[14,14],[50,14],[80,14],[240,14],[14,114],[240,114],[14,142],[166,142],[196,142],[240,242],[14,206],[96,206]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,3,0,7);g.fill()});for(let i=0;i<5;i++){g.fillStyle='#333';g.fillRect(126,30+i*12,34,4)}for(let i=0;i<260;i++){const v=Math.random()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},.06)`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*14,1)}});
// balok bersudut miring: hanya 108 segitiga, siku tajam seperti pelat baja. a,b = lebar dan tebal sisi atas dibanding sisi bawah; m = sisi atas maju ke depan
const pelat=(w,h,d,r=.08,a=1,b=1,m=0)=>gget(`plt${w},${h},${d},${r},${a},${b},${m}`,()=>{r=Math.min(r,w/2.1,h/2.1,d/2.1);const g=new THREE.BoxGeometry(w,h,d,3,3,3),p=g.attributes.position,H=[w/2,h/2,d/2];for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)],k=q.map((v,j)=>Math.abs(v)/H[j]>.9);const n=k.filter(Boolean).length;for(let j=0;j<3;j++){const s=Math.sign(q[j]);q[j]=k[j]?s*(n>1?H[j]-r*(n-1)*.5:H[j]):s*(H[j]-r)}const u=q[1]/h+.5;p.setXYZ(i,q[0]*(1+(a-1)*u),q[1],q[2]*(1+(b-1)*u)+m*u)}const o=g.toNonIndexed();o.computeVertexNormals();return o});
// pantulan ruang studio: lampu panjang di langit-langit, cakrawala terang, lantai gelap. aG negatif pada titik = kadar logam 0..1
const STUDIO=(()=>{const sisi=k=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,128);if(k==='a'){g.fillStyle='#8f9bab';g.fillRect(0,0,128,128);g.fillStyle='#fff';[14,54,94].forEach(x=>g.fillRect(x,8,20,112))}else if(k==='b'){g.fillStyle='#1d2026';g.fillRect(0,0,128,128)}else{[[0,'#b9c6d6'],[.22,'#7d8a9b'],[.4,'#dfe7ef'],[.49,'#ffffff'],[.52,'#3a3f47'],[.7,'#23272e'],[1,'#14161a']].forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,128,128);g.fillStyle='rgba(255,255,255,.85)';g.fillRect(k*17%70+10,10,16,46)}return c};const t=new THREE.CubeTexture([sisi(1),sisi(2),sisi('a'),sisi('b'),sisi(3),sisi(4)]);t.needsUpdate=true;return t})();
const kulitR=o=>{const m=kulit(o),f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=q=>{f(q);q.uniforms.uStd={value:STUDIO};q.vertexShader=q.vertexShader.replace('varying float vGl;','varying float vGl;varying float vMt;').replace('vGl=aG;','vGl=max(aG,0.);vMt=max(-aG,0.);');
 q.fragmentShader='varying float vMt;uniform samplerCube uStd;\n'+q.fragmentShader.replace('totalEmissiveRadiance+=vColor*(vGl+rP);',`totalEmissiveRadiance+=vColor*(vGl+rP);
vec3 vvR=normalize(vViewPosition),rrR=reflect(-vvR,normal);rrR=normalize((vec4(rrR,0.)*viewMatrix).xyz);vec3 ssR=textureCube(uStd,vec3(-rrR.x,rrR.yz)).rgb;float ffR=pow(1.-clamp(dot(normal,vvR),0.,1.),4.);
diffuseColor.rgb*=1.-.62*vMt;totalEmissiveRadiance+=ssR*mix(vec3(.035+.3*ffR),vColor*1.05+.12*ffR,vMt)*(1.-vGl);`)};m.customProgramCacheKey=()=>k()+'-studio';return m};
const RKM=gmatR(()=>kulitR({pola:'panel',sk:.42,tb:.003,ku:.12,sh:110,sp:0x8a8a8a,rim:.1})),RKG=gmatR(()=>{const m=keras({sh:110,sp:0xffffff,rim:.3});return m});
function gmatR(f){let m;return()=>m||(m=f())}
const GEL=0x2a3038,GEL2=0x151a21,PRK=0xb9c2cc;// rangka dalam dan perak
let RF=[GEL,PRK,GEL2];const LGM={g:-.8};// warna rangka robot yang sedang dirakit: utama, terang, gelap
const _silR=(r,h,n=16)=>cylG(r,r,h,n);
// sendi bulat, selang, sirip udara, dan nosel pendorong
const sendiR=(R,x,y,z,r,l)=>{const q=[0,0,Math.PI/2];R.ta(_silR(r,l,20),RF[0],[x,y,z],q,1,LGM);R.ta(_silR(r*.78,l*1.05,20),RF[2],[x,y,z],q,1,LGM);R.ta(_silR(r*.62,l*1.1,20),RF[1],[x,y,z],q,1,LGM);R.ta(_silR(r*.3,l*1.16,6),RF[2],[x,y,z],q,1,LGM)};
const sirip=(R,x,y,z,w,n,j,rx=0)=>{for(let i=0;i<n;i++)R.ta(pelat(w,.05,.12,.02),GEL2,[x,y+i*j,z],[rx-.5,0,0])};
const nosel=(R,x,y,z,r,rx=0)=>R.di([x,y,z],[rx,0,0],r,q=>{(R.ns=R.ns||[]).push({m:q.akar.clone(),c:GL_});q.ta(bubut([[.62,.5],[.72,.1],[1,-.55],[.9,-.55],[.6,0],[0,.05]],18),(a,b)=>b<-.4?[.8,.82,.86,-.8]:[.24,.26,.3,-.6]);q.ta(cylG(.58,.58,.04,16),GL_,[0,-.12,0],[0,0,0],1,{g:1})});
let GL_=0x5ff0ff;// warna pendar robot yang sedang dirakit

/* ---------- pelat bersudut dari gambar siluet: inti bentuk robot v2.23 ----------
   lemR(kunci, titik, tebal, siku, ubah): poligon diberi tebal dan tepi miring.
   sisR = siluet dari SAMPING (titik [z, y]), mukR = siluet dari DEPAN (titik [x, y]) */
const lemR=(k,T,d,b=.05,f)=>gget('lemR'+k,()=>{const s=new THREE.Shape();T.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));b=Math.min(b,d/2.2);const g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,steps:1});g.translate(0,0,b-d/2);if(f){const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,...f(p.getX(i),p.getY(i),p.getZ(i)))}g.computeVertexNormals();return g});
// siluet diciutkan sejauh e dari tiap tepi; dipakai untuk alur garis panel seperti pada model kit
const insR=(T,e)=>{const n=T.length,A=T.reduce((q,[x,y],i)=>{const[u,v]=T[(i+1)%n];return q+x*v-u*y},0)>0?1:-1;return T.map((p,i)=>{const o=T[(i+n-1)%n],q=T[(i+1)%n],a=[p[0]-o[0],p[1]-o[1]],b=[q[0]-p[0],q[1]-p[1]],la=Math.hypot(...a)||1,lb=Math.hypot(...b)||1,na=[-a[1]/la*A,a[0]/la*A],nb=[-b[1]/lb*A,b[0]/lb*A],m=[na[0]+nb[0],na[1]+nb[1]],k=Math.min(2.2,2/Math.max(.2,m[0]*m[0]+m[1]*m[1]));return[p[0]+m[0]*e*k,p[1]+m[1]*e*k]})};
const alurR=(k,T,d,b,f)=>gget('alurR'+k,()=>{const n=T.length,pos=[],X=T.map(q=>q[0]),Y=T.map(q=>q[1]),L=Math.min(Math.max(...X)-Math.min(...X),Math.max(...Y)-Math.min(...Y)),e=b+Math.min(.075,L*.1),I=insR(T,e),J=insR(T,e+.02),z=d/2+.006;const kotak=(a,b,c,d2)=>{for(const s of[1,-1]){const P=[a,b,c,a,c,d2].map(([x,y])=>[x,y,z*s]);(s>0?P:P.reverse()).forEach(q=>pos.push(...(f?f(...q):q)))}};
 const A=T.reduce((q,[x,y],i)=>{const[u,v]=T[(i+1)%n];return q+x*v-u*y},0)>0;for(let i=0;i<n;i++){const j=(i+1)%n,q=[I[i],I[j],J[j],J[i]];kotak(...(A?q:q.reverse()))}
 /* satu alur melintang dan satu pintu servis kecil */if(L>.45){let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))%997;const i=h%n,j=(i+(n>>1))%n,m=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],p=m(J[i],J[(i+1)%n],.5),q=m(J[j],J[(j+1)%n],.5),l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/l*.01,ny=(q[0]-p[0])/l*.01,c1=m(p,q,.36),c2=m(p,q,.64),S=(a,b)=>kotak([a[0]-nx,a[1]-ny],[b[0]-nx,b[1]-ny],[b[0]+nx,b[1]+ny],[a[0]+nx,a[1]+ny]);S(p,c1);S(c2,q);const w=l*.09,ux=(q[0]-p[0])/l*w,uy=(q[1]-p[1])/l*w;const K=[c1,[c1[0]-uy,c1[1]+ux],[c2[0]-uy,c2[1]+ux],c2];S(K[0],K[1]);S(K[1],K[2]);S(K[2],K[3])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g});
// warna pelat: tepi miring sedikit lebih terang supaya setiap lapisan terbaca
const tepiR=(g,w)=>{const c=hexC(w),N=g.attributes.normal,t=campur(c,[1,1,1],.3),d=c.map(v=>v*.95);return(x,y,z,i)=>{const n=Math.abs(N.getZ(i));return n>.25&&n<.96?t:d}};
let ALF=0; // 1 = lewati garis panel di bentuk yang dilengkungkan (robot hewan)
const _plR=(q,k,T,d,w,o,ry)=>{const g=lemR(k,T,d,o.b,o.f),lg=o.g||0;q.ta(g,typeof w==='number'&&!lg?tepiR(g,w):w,[0,0,0],[0,ry,0],1,{g:lg});if(typeof w==='number'&&lg<=0&&d>=.09&&!o.pl&&!(o.f&&ALF)){const c=hexC(w),t=(c[0]+c[1]+c[2])/3;q.ta(alurR(k+(o.b||.05),T,d,Math.min(o.b||.05,d/2.2),o.f),(()=>{const v=campur(c,[.03,.04,.07],t>.6?.62:.7);return()=>v})(),[0,0,0],[0,ry,0])}};
const mukR=(R,k,T,d,w,p=[0,0,0],o={})=>R.di(p,o.r,1,q=>_plR(q,k,T,d,w,o,0));
const sisR=(R,k,T,d,w,p=[0,0,0],o={})=>R.di(p,o.r,1,q=>_plR(q,k,T,d,w,o,-Math.PI/2));
const cerR=(T,s)=>T.map(([x,y])=>[x*s,y]),ciuR=(T,k,dx=0,dy=0)=>T.map(([x,y])=>[x*k+dx,y*k+dy]);
// sendi besar bertutup bulat yang terlihat dari samping (ciri robot hewan)
const tutupR=(R,x,y,z,r,c,s)=>{R.ta(_silR(r,.26,22),RF[0],[x,y,z],[0,0,Math.PI/2],1,LGM);R.ta(_silR(r*.8,.34,22),RF[1],[x+s*.02,y,z],[0,0,Math.PI/2],1,LGM);R.ta(_silR(r*.58,.4,18),c,[x+s*.04,y,z],[0,0,Math.PI/2]);R.ta(_silR(r*.2,.46,8),GEL2,[x+s*.05,y,z],[0,0,Math.PI/2])};
const pisR=(R,a,b,r)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B),m=A.clone().add(B).multiplyScalar(.5),q=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize()));R.di([m.x,m.y,m.z],[q.x,q.y,q.z],1,k=>{k.ta(cylG(1,1,1,10),0xdfe6ec,[0,0,0],[0,0,0],[r*.6,L,r*.6],LGM);k.ta(cylG(1,1,1,10),RF[0],[0,-L*.22,0],[0,0,0],[r,L*.55,r],LGM)})};

/* ---------- robot kesatria v2.26: rangka logam terlihat di setiap celah, zirah berlapis di atasnya ----------
   P: a zirah utama, b zirah kedua, e zirah gelap, c hiasan emas, d merah, gl pendar, rk [rangka utama, terang, gelap] */
const BHU=[[-.46,-.36],[-.44,.3],[-.02,.6],[.62,.5],[.98,.06],[.74,-.62],[.1,-.62]],ROK=[[.03,.16],[.56,.2],[.7,-.42],[.56,-1.12],[.2,-1.0],[.03,-.4]];
function rkManusia(id,P){const g=new THREE.Group(),r={jenis:'manusia',pg0:5.12,ph:[],lt:[],lb:[],sk:[]},M=RKM(),{a,b,c,d,gl}=P,e=P.e||0x1b2233,bs=P.besar||1,A=k=>'rk-'+id+'-'+k;GL_=gl;RF=P.rk||[GEL,PRK,GEL2];const[F,F1,F2]=RF,L=LGM,G={g:-.75};
 const teks=(R,x,y,z,ry,w=.3,k=1)=>{/* baris tulisan penanda yang sangat kecil */const n=k>0?0x3b4657:0xe9eef4;for(let i=0;i<3;i++)R.di([x,y-i*.05,z],[0,ry,0],1,q=>q.ta(BOXG,n,[-w*(.0+i*.09)/2,0,0],[0,0,0],[w*(1-i*.22),.018,.012]))},segi=(R,x,y,z,ry,c2=0xe8352e)=>R.di([x,y,z],[0,ry,0],1,q=>q.ta(cylG(.075,.075,.014,3),c2,[0,0,0],[Math.PI/2,0,0]));
 const pg=r.pg=grup(g,0,r.pg0,0);
 ker(pg,A('pg'),M,R=>{R.ta(cylG(.46,.36,.7,16),F,[0,.12,0],[0,0,0],1,L);R.ta(cylG(.22,.22,1.75,18),F1,[0,-.1,0],[0,0,Math.PI/2],1,L);[-1,1].forEach(s=>{R.ta(sphG(.34,18,12),F,[s*.64,-.1,0],[0,0,0],1,L);R.ta(new THREE.TorusGeometry(.3,.05,8,22),F2,[s*.84,-.1,0],[0,Math.PI/2,0],1,L)});
  mukR(R,'pgi',[[-.46,.34],[.46,.34],[.56,.02],[.26,-.42],[-.26,-.42],[-.56,.02]],.8,e,[0,0,0],{b:.07});
  mukR(R,'pgv',[[-.24,.34],[.24,.34],[.29,.02],[.13,-.86],[-.13,-.86],[-.29,.02]],.4,a,[0,.02,.48],{r:[-.08,0,0],b:.06});mukR(R,'pgd',[[-.15,.14],[.15,.14],[.17,-.08],[.07,-.62],[-.07,-.62],[-.17,-.08]],.12,d,[0,.02,.7],{r:[-.08,0,0],b:.03});mukR(R,'pgc',[[-.3,.2],[0,-.04],[.3,.2],[.3,.06],[0,-.2],[-.3,.06]],.1,c,[0,.12,.74],{g:-.6,b:.025});
  [-1,1].forEach(s=>{/* rok depan tiga lapis */mukR(R,'rk0'+s,cerR(ciuR(ROK,1.05),s),.1,e,[s*.27,-.02,.52],{r:[-.16,0,s*.05],b:.03});mukR(R,'rk'+s,cerR(ROK,s),.18,a,[s*.29,.02,.62],{r:[-.16,0,s*.05],b:.055});mukR(R,'rk2'+s,cerR([[.12,-.32],[.52,-.26],[.55,-.5],[.44,-.9],[.24,-.84],[.12,-.5]],s),.1,b,[s*.29,.02,.73],{r:[-.16,0,s*.05],b:.03});R.di([s*.29,.02,.73],[-.16,0,s*.05],1,q=>{q.ta(pelat(.3,.05,.06,.015),F1,[s*.33,-.08,0],[0,0,0],1,G);q.ta(pelat(.08,.16,.06,.015),gl,[s*.36,-1.0,-.02],[0,0,0],1,{g:.9});segi(q,s*.2,.03,.0,0)});
   mukR(R,'rkb'+s,cerR(ROK,s),.18,a,[s*.27,.0,-.58],{r:[.2,0,s*.05],b:.055});mukR(R,'rkc'+s,cerR(ciuR(ROK,.6,.12,-.16),s),.1,b,[s*.27,.0,-.69],{r:[.2,0,s*.05],b:.03});
   /* meriam pinggul: laras emas terlipat di antara dua pelat */R.di([s*1.13,-.08,-.12],[.16,0,s*.13],1,q=>{sisR(q,'mpa',[[-.36,.34],[.34,.4],[.5,.06],[.42,-.5],[-.3,-.62],[-.5,-.1]],.26,a,[0,0,0],{b:.07});sisR(q,'mpb',[[-.22,.18],[.22,.22],[.3,.02],[.22,-.34],[-.18,-.38],[-.3,-.06]],.1,b,[s*.13,0,0],{b:.03});q.ta(_silR(.13,.3,16),F1,[s*.05,.06,.02],[0,0,Math.PI/2],1,L);
     [-.1,.1].forEach(z=>{q.ta(pelat(.1,1.5,.13,.03),F,[0,-1.0,z],[0,0,0],1,L);q.ta(pelat(.12,.07,.15,.015),F2,[0,-1.2,z],[0,0,0],1,L)});sisR(q,'mpc',[[-.24,-.5],[.24,-.45],[.28,-1.0],[.12,-1.35],[-.2,-1.4],[-.28,-.9]],.2,a,[s*.04,0,0],{b:.05});q.ta(pelat(.05,.5,.07,.015),gl,[s*.15,-.92,0],[0,0,0],1,{g:.85})})});nosel(R,0,-.3,-.66,.2,.7)});
 const td=r.td=grup(pg,0,.42,0);
 ker(td,A('td'),M,R=>{// perut: ruas logam bersusun
  R.ta(cylG(.34,.4,1.2,16),F2,[0,.35,-.02],[0,0,0],1,L);for(let i=0;i<4;i++){const y=.02+i*.18;mukR(R,'prs',[[-.46,.0],[-.34,.085],[.34,.085],[.46,.0],[.34,-.075],[-.34,-.075]],.82,i%2?F1:F,[0,y,.0],{b:.03,g:-.8});R.ta(pelat(.2,.1,.1,.02),F2,[0,y,.42],[0,0,0],1,L)}[-1,1].forEach(s=>{pisR(R,[s*.5,-.16,.18],[s*.62,.66,.2],.07);pisR(R,[s*.46,-.16,-.26],[s*.56,.62,-.3],.07);sisR(R,'prw',[[-.34,.12],[.3,.12],[.4,.5],[.2,.74],[-.32,.74]],.16,a,[s*.6,-.08,0],{r:[0,0,-s*.16],b:.045})});
  // dada: badan gelap, pelat biru menonjol, sayap dada putih, ventilasi emas
  mukR(R,'dt0',[[-.3,1.86],[.3,1.86],[.4,1.5],[.2,1.06],[-.2,1.06],[-.4,1.5]],.2,a,[0,0,.52],{b:.05});mukR(R,'dt1',[[-.2,1.74],[.2,1.74],[.26,1.48],[.12,1.18],[-.12,1.18],[-.26,1.48]],.1,F1,[0,0,.62],{b:.03,g:-.75});R.ta(pelat(.2,.05,.06,.01),gl,[0,1.52,.68],[0,0,0],1,{g:1});mukR(R,'dd'+bs,[[-1.12*bs,1.02],[-1.1*bs,1.66],[-.5,1.98],[.5,1.98],[1.1*bs,1.66],[1.12*bs,1.02],[.62,.58],[-.62,.58]],1.16,e,[0,0,-.06],{b:.12,f:(x,y,z)=>[x,y,z*(z>0?.76+.24*halus(.5,1.2,y):1)]});
  sisR(R,'kkr',[[0,1.05],[.74,1.05],[.8,.7],[.6,.26],[0,.26]],.98,GEL2,[0,0,0],{b:.08});R.ta(pelat(.62,.5,.05,.02),0xff9a3c,[0,.68,.74],[-.2,0,0],1,{g:.55});
  [-1,1].forEach(s=>{R.di([s*.72*bs,1.28,.5],[0,s*.2,0],1,q=>{sisR(q,'pcb',[[-.2,-.5],[.18,-.42],[.5,-.06],[.5,.16],[.3,.46],[-.2,.6]],.78*bs,b,[0,0,0],{b:.09});sisR(q,'pcw',[[-.2,-.56],[.24,-.46],[.34,-.3],[-.2,-.36]],.86*bs,a,[0,0,0],{b:.04});
     mukR(q,'pcv'+s,cerR([[-.3,-.17],[.34,-.21],[.38,.14],[-.24,.2]],s),.12,c,[0,.03,.5],{b:.03,g:-.7,pl:1});for(let i=0;i<4;i++)q.ta(pelat(.5,.045,.12,.012),GEL2,[s*.03,-.11+i*.085,.55],[-.55,0,-s*.05]);mukR(q,'pcr'+s,cerR([[-.3,.0],[.3,-.04],[.24,.16],[-.24,.2]],s),.07,a,[0,.3,.39],{r:[-.72,0,0],b:.02});teks(q,s*.1,-.33,.36,0,.26);segi(q,s*.33,-.3,.36,0)});
   mukR(R,'krh'+s,cerR([[.12,-.02],[.5,.0],[.62,.2],[.34,.5],[.2,.42]],s),.78,a,[0,1.86,.0],{b:.06});mukR(R,'kri'+s,cerR([[.1,-.04],[.3,-.02],[.26,.34],[.16,.3]],s),.5,c,[0,1.84,.3],{b:.03,g:-.6});R.ta(pelat(.06,.42,.05,.015),gl,[s*.46,.84,.72],[-.2,0,-s*.25],1,{g:.95});
   sisR(R,'ktk',[[-.5,.72],[.3,.8],[.44,1.2],[.2,1.5],[-.5,1.5]],.14,a,[s*1.08*bs,0,-.05],{r:[0,0,-s*.12],b:.045});
   /* poros bahu dari logam */R.ta(cylG(.2,.2,.7,16),F,[s*1.3*bs,1.5,0],[0,0,Math.PI/2],1,L);R.ta(sphG(.34,18,12),F1,[s*1.42*bs,1.5,0],[0,0,0],1,L);
   /* ransel */sisR(R,'rns',[[-.5,.72],[-.98,.78],[-1.2,1.2],[-1.08,1.8],[-.5,1.95]],.5,e,[s*.36,0,0],{b:.08});sisR(R,'rnt',[[-.92,.96],[-1.2,1.16],[-1.1,1.6],[-.9,1.66]],.4,a,[s*.36,0,-.06],{b:.05});nosel(R,s*.4,.7,-1.0,.32,.6);nosel(R,s*.8,1.0,-.84,.18,.7)});
  R.ta(pelat(.3,1.2,.42,.06),F,[0,1.3,-.92],[0,0,0],1,L);R.ta(cylG(.2,.26,.34,16),F,[0,2.06,0],[0,0,0],1,L);R.ta(new THREE.TorusGeometry(.27,.045,8,22),F1,[0,2.0,0],[Math.PI/2,0,0],1,L);if(P.dada)P.dada(R)});
 r.kk=grup(td,0,1.06,.8);r.kkBuka=-1.9;ker(r.kk,A('kk'),M,R=>{mukR(R,'pkk',[[-.3,.06],[.3,.06],[.46,-.3],[.28,-.8],[-.28,-.8],[-.46,-.3]],.18,a,[0,0,.02],{r:[.16,0,0],b:.055});mukR(R,'pkk2',[[-.19,-.06],[.19,-.06],[.3,-.3],[.17,-.64],[-.17,-.64],[-.3,-.3]],.1,d,[0,0,.12],{r:[.16,0,0],b:.03});R.ta(cylG(.13,.15,.08,18),c,[0,-.3,.19],[Math.PI/2,0,0],1,L);R.ta(sphG(.095,16,10),gl,[0,-.3,.22],[0,0,0],[1,1,.5],{g:1});if(P.pintu)P.pintu(R)});
 const kp=r.kp=grup(td,0,2.14,.05);ker(kp,A('kp'),M,R=>P.kepala(R));
 if(P.sayap)r.sy=[-1,1].map(s=>{const w=grup(td,s*.56,1.56,-1.1);ker(w,A('sy'+s),M,R=>P.sayap(R,s));return w});
 [-1,1].forEach((s,i)=>{const lb=grup(td,s*1.6*bs,1.5,0);r.lb.push(lb);
  ker(lb,A('lb'+s),M,R=>{R.ta(sphG(.3,16,12),F,[s*.05,-.06,0],[0,0,0],1,L);
   if(P.bahu)P.bahu(R,s);else{const T=cerR(BHU,s);mukR(R,'bh0'+s,cerR(insR(BHU,.1),s),.76,e,[s*.1,.1,0],{b:.05});mukR(R,'bhu'+s,T,.86,a,[s*.1,.16,0],{b:.1});
     [-1,1].forEach(k=>{mukR(R,'bhi'+s,cerR([[-.36,-.3],[-.34,.2],[.0,.5],[.56,.4],[.42,.12],[.02,.08],[-.1,-.3]],s),.1,a,[s*.1,.16,k*.47],{b:.035});mukR(R,'bhk'+s,cerR([[.04,-.52],[.0,-.04],[.5,.0],[.82,-.04],[.64,-.5]],s),.08,b,[s*.1,.16,k*.45],{b:.03});mukR(R,'bhj'+s,cerR([[-.16,.24],[.4,.3],[.34,.2],[-.16,.15]],s),.06,c,[s*.1,.16,k*.53],{b:.015,g:-.7,pl:1})});
     /* tutup atas biru dan sirip luar */mukR(R,'bht'+s,cerR([[-.06,.56],[.6,.46],[1.02,.02],[1.12,.1],[.68,.62],[-.04,.72]],s),.7,b,[s*.1,.16,0],{b:.045});mukR(R,'bhw'+s,cerR([[.7,-.62],[.98,.0],[1.1,-.04],[.92,-.72]],s),.6,a,[s*.1,.16,0],{b:.04});for(let q=0;q<4;q++)R.di([s*1.13,.02-q*.13,0],[0,0,-s*.36],1,z=>z.ta(pelat(.05,.045,.42,.012),q%2?GEL2:F,[-s*q*.045,0,0],[0,0,0],1,q%2?{}:L));
     R.ta(pelat(.34,.08,.78,.03),F1,[s*.32,-.5,0],[0,0,0],1,L);nosel(R,s*.4,-.36,-.46,.17,.7);teks(R,s*.5,-.06,.5,0,.24,-1);segi(R,s*.2,-.2,.5,0,0xf5f7fa)}
   // lengan atas
   R.ta(cylG(.2,.18,1.2,16),F,[s*.1,-.74,0],[0,0,0],1,L);R.ta(cylG(.25,.25,.08,18),F1,[s*.1,-.46,0],[0,0,0],1,L);sisR(R,'lat',[[-.24,-.54],[.26,-.54],[.32,-.8],[.2,-1.1],[-.2,-1.1],[-.3,-.8]],.46,a,[s*.1,0,0],{b:.06});sisR(R,'lau',[[-.14,-.62],[.16,-.62],[.18,-.86],[-.14,-.9]],.08,b,[s*.36,0,0],{b:.02});sendiR(R,s*.1,-1.36,0,.24,.5)});
  const sk=grup(lb,s*.1,-1.36,0);r.sk.push(sk);
  ker(sk,A('sk'+s),M,R=>{R.ta(cylG(.15,.17,1.5,16),F,[0,-.6,0],[0,0,0],1,L);pisR(R,[-s*.1,-.02,-.2],[-s*.1,-.6,-.24],.05);
   sisR(R,'lbw',[[-.22,-.24],[.24,-.18],[.4,-.52],[.32,-1.18],[-.26,-1.18],[-.36,-.62]],.56,a,[0,0,0],{b:.08});sisR(R,'lbs',[[-.3,-.1],[.2,.0],[.34,-.36],[.28,-1.0],[.02,-1.26],[-.24,-1.0],[-.38,-.44]],.14,b,[s*.33,0,0],{b:.045});sisR(R,'lbt',[[-.1,-.3],[.14,-.26],[.14,-.86],[-.08,-.9]],.08,a,[s*.42,0,0],{b:.02});R.ta(pelat(.04,.4,.05,.012),gl,[s*.47,-.58,.02],[0,0,0],1,{g:.95});
   mukR(R,'lbd',[[-.18,-.34],[.18,-.34],[.2,-.72],[0,-.98],[-.2,-.72]],.08,b,[0,0,.38],{b:.025});R.ta(pelat(.14,.05,.05,.01),F1,[0,-.5,.43],[0,0,0],1,L);R.ta(pelat(.6,.1,.64,.03),F1,[0,-1.2,0],[0,0,0],1,L);R.ta(pelat(.52,.12,.56,.03),e,[0,-1.29,0]);teks(R,s*.44,-1.06,-.05,s*Math.PI/2,.16,-1);
   /* tangan berjari ruas */R.ta(sphG(.17,14,10),F,[0,-1.4,.02],[0,0,0],1,L);R.ta(pelat(.36,.34,.4,.07),GEL,[0,-1.56,.02]);sisR(R,'pgt',[[-.18,.1],[.2,.16],[.24,-.12],[-.16,-.14]],.4,a,[0,-1.5,.06],{b:.04});for(let k=0;k<4;k++){R.ta(pelat(.084,.2,.15,.025),0x5a6472,[-.138+k*.092,-1.7,.22],[.3,0,0]);R.ta(cylG(.05,.05,.086,10),F1,[-.138+k*.092,-1.62,.24],[0,0,Math.PI/2],1,L);R.ta(pelat(.084,.13,.22,.025),0x424b58,[-.138+k*.092,-1.82,.1])}R.ta(pelat(.11,.27,.13,.035),0x5a6472,[-s*.23,-1.58,.18],[.35,0,0])});
  const ph=grup(pg,s*.64,-.1,0);r.ph.push(ph);
  ker(ph,A('ph'+s),M,R=>{R.ta(cylG(.24,.2,2.1,16),F,[0,-1.06,0],[0,0,0],1,L);R.ta(cylG(.31,.31,.09,20),F1,[0,-.36,0],[0,0,0],1,L);
   sisR(R,'pha',[[-.3,-.3],[.36,-.2],[.5,-.62],[.42,-1.62],[-.24,-1.72],[-.44,-.86]],.68,a,[0,0,0],{b:.1,f:(x,y,z)=>[x,y,z*(1.1+.14*y)]});sisR(R,'phb',[[-.22,-.56],[.22,-.46],[.26,-.8],[.16,-1.5],[-.14,-1.5],[-.28,-.9]],.1,b,[s*.33,0,0],{r:[0,0,s*.03],b:.03});sisR(R,'phc',[[-.08,-.7],[.1,-.66],[.08,-1.3],[-.06,-1.3]],.06,a,[s*.39,0,0],{r:[0,0,s*.03],b:.015});
   mukR(R,'phd',[[-.2,-.5],[.2,-.5],[.24,-.8],[.12,-1.24],[-.12,-1.24],[-.24,-.8]],.08,a,[0,0,.48],{r:[.05,0,0],b:.025});R.ta(pelat(.24,.05,.06,.012),F1,[0,-.62,.53],[0,0,0],1,L);R.ta(pelat(.34,.035,.05,.01),GEL2,[0,-1.38,.43]);teks(R,s*.02,-1.46,.44,0,.2);segi(R,s*.2,-1.52,.42,0);pisR(R,[0,-1.2,-.36],[0,-2.0,-.3],.07);sendiR(R,0,-2.16,0,.31,.72)});
  const lt=grup(ph,0,-2.16,0);r.lt.push(lt);
  ker(lt,A('lt'+s),M,R=>{R.ta(cylG(.19,.17,2.3,16),F,[0,-1.15,0],[0,0,0],1,L);[-1,1].forEach(k=>pisR(R,[k*.22,-1.9,-.3],[k*.22,-2.4,-.42],.06));
   /* lutut dua lapis */mukR(R,'ltt',[[-.27,-.46],[.27,-.46],[.36,.02],[.2,.54],[0,.62],[-.2,.54],[-.36,.02]],.28,a,[0,0,.46],{b:.08});mukR(R,'ltu',[[-.15,-.3],[.15,-.3],[.2,.04],[.1,.36],[-.1,.36],[-.2,.04]],.1,b,[0,0,.62],{b:.03});R.ta(pelat(.2,.05,.05,.012),F1,[0,.06,.69],[0,0,0],1,L);
   sisR(R,'btg',[[.3,-.34],[.52,-.5],[.58,-1.0],[.4,-2.2],[-.2,-2.2],[-.52,-1.84],[-.78,-1.1],[-.62,-.46],[-.28,-.26]],.7,a,[0,0,0],{b:.11,f:(x,y,z)=>[x,y,z*(.88+.5*halus(-.6,-2.0,y))]});
   mukR(R,'btd',[[-.15,-.56],[.15,-.56],[.24,-1.3],[.2,-2.1],[0,-2.24],[-.2,-2.1],[-.24,-1.3]],.14,a,[0,0,.5],{r:[.085,0,0],b:.045});mukR(R,'bte',[[-.09,-.8],[.09,-.8],[.13,-1.3],[.09,-1.8],[-.09,-1.8],[-.13,-1.3]],.08,b,[0,0,.57],{r:[.085,0,0],b:.02});
   [-1,1].forEach(k=>{sisR(R,'bts',[[-.56,-.62],[.12,-.56],[.26,-1.0],[.12,-1.8],[-.2,-2.06],[-.5,-1.7],[-.72,-1.1]],.12,b,[k*.4,0,0],{r:[0,0,k*.1],b:.04});sisR(R,'btu',[[-.4,-.84],[.0,-.78],[.08,-1.1],[-.04,-1.56],[-.36,-1.5],[-.5,-1.12]],.08,a,[k*.47,0,0],{r:[0,0,k*.1],b:.025});for(let q=0;q<3;q++)R.ta(pelat(.05,.04,.26,.01),q%2?GEL2:F,[k*(.56+q*.014),-1.02-q*.14,-.2],[.25,0,k*.1],1,q%2?{}:L);R.ta(pelat(.05,.34,.05,.012),gl,[k*.545,-1.76,-.06],[0,0,k*.1],1,{g:.9})});teks(R,s*.02,-1.98,.44,0,.18);
   sisR(R,'btb',[[-.56,-.66],[-.8,-1.1],[-1.02,-1.16],[-.94,-.78],[-.7,-.52]],.5,b,[0,0,0],{b:.05});nosel(R,-.16,-1.42,-.72,.16,.5);nosel(R,.16,-1.42,-.72,.16,.5);
   /* pergelangan dari logam, pelindung, dan kaki dua bagian */R.ta(sphG(.27,18,12),F1,[0,-2.4,0],[0,0,0],1,L);R.ta(_silR(.15,.74,16),F,[0,-2.42,0],[0,0,Math.PI/2],1,L);mukR(R,'mtk',[[-.26,.3],[.26,.3],[.42,-.1],[.26,-.32],[-.26,-.32],[-.42,-.1]],.14,a,[0,-2.3,.44],{r:[-.46,0,0],b:.045});mukR(R,'mtl',[[-.13,.16],[.13,.16],[.2,-.08],[-.2,-.08]],.07,c,[0,-2.29,.53],{r:[-.46,0,0],b:.02,g:-.7,pl:1});
   });
  /* telapak terpisah supaya pergelangan bisa menekuk */const tp=grup(lt,0,-2.42,0);(r.tp=r.tp||[]).push(tp);ker(tp,A('tp'+s),M,R=>R.di([0,2.42,0],null,1,R=>{sisR(R,'kka',[[-.2,-2.5],[.5,-2.42],[1.16,-2.72],[1.22,-2.9],[-.16,-2.9]],.72,a,[0,0,0],{b:.07,f:(x,y,z)=>[x,y,z*(1.05-.34*halus(.3,1.2,x))]});sisR(R,'kkb',[[.42,-2.5],[.72,-2.56],[1.24,-2.8],[1.3,-2.92],[.5,-2.92]],.78,b,[0,0,0],{b:.05,f:(x,y,z)=>[x,y,z*(1-.36*halus(.4,1.3,x))]});sisR(R,'kkc',[[-.3,-2.46],[-.7,-2.62],[-.86,-2.9],[-.24,-2.9]],.56,b,[0,0,0],{b:.06});[-1,1].forEach(k=>{sisR(R,'kkd',[[-.24,-2.38],[.2,-2.42],[.28,-2.7],[-.24,-2.72]],.1,a,[k*.34,0,0],{r:[0,0,k*.02],b:.03});R.ta(_silR(.08,.08,14),F1,[k*.4,-2.56,0],[0,0,Math.PI/2],1,L)});R.ta(pelat(.74,.07,1.36,.03),GEL2,[0,-2.95,.48]);R.ta(pelat(.52,.07,.6,.03),GEL2,[0,-2.95,-.52])}))});
 if(P.lengan)P.lengan(r,M,A);RF=[GEL,PRK,GEL2];return{g,r}}
// kepala kesatria: helm bersudut, dua mata, topeng bercelah, dagu, dan pelindung pipi
const kepalaR=(R,P)=>{const{a,b,c,d,gl}=P;R.ta(cylG(.17,.22,.36,12),GEL2,[0,.06,0]);sisR(R,'hlm',[[.3,.44],[.44,.68],[.3,.98],[-.08,1.1],[-.44,.98],[-.6,.62],[-.46,.26],[0,.2]],.8,a,[0,0,0],{b:.13,f:(x,y,z)=>[x,y,z*(1.06-.34*halus(.6,1.1,y))]});
 sisR(R,'jmb',[[.3,.84],[.4,1.06],[.06,1.28],[-.42,1.14],[-.56,.86]],.18,b,[0,0,0],{b:.04});mukR(R,'dhi',[[-.32,-.02],[.32,-.02],[.4,.18],[0,.32],[-.4,.18]],.14,a,[0,.68,.42],{r:[.12,0,0],b:.04});
 R.ta(pelat(.66,.24,.12,.03),GEL2,[0,.57,.38]);[-1,1].forEach(s=>{mukR(R,'mta'+s,cerR([[.05,-.06],[.27,-.01],[.31,.08],[.07,.045]],s),.06,gl,[0,.57,.46],{g:1,b:.01});sisR(R,'pip',[[-.24,.24],[.32,.2],[.46,-.06],[.3,-.36],[-.06,-.22]],.13,a,[s*.33,.42,.04],{r:[0,-s*.14,0],b:.04});R.ta(cylG(.15,.15,.16,14),b,[s*.44,.62,-.08],[0,0,Math.PI/2]);R.ta(cylG(.08,.08,.22,10),c,[s*.44,.62,-.08],[0,0,Math.PI/2]);R.ta(cylG(.035,.035,.1,8),GEL2,[s*.32,.76,.4],[Math.PI/2,0,0])});
 mukR(R,'tpg',[[-.2,.16],[.2,.16],[.25,-.02],[.13,-.25],[-.13,-.25],[-.25,-.02]],.24,P.topeng||0xe4e9ee,[0,.36,.36],{b:.05,f:(x,y,z)=>[x,y,z+(z>0?.08*(1-Math.min(1,Math.abs(x)*5)):0)]});[-.0,-.075].forEach(y=>R.ta(pelat(.22,.028,.05,.01),GEL2,[0,.36+y,.52]));mukR(R,'dgu',[[-.11,.07],[.11,.07],[.08,-.11],[-.08,-.11]],.2,d,[0,.13,.42],{r:[-.1,0,0]})};

/* ---------- robot hewan berkaki empat: rangka mesin terbuka, zirah bersusun, kokpit di kepala ---------- */
function rkHewan(id,P){const g=new THREE.Group(),r={jenis:'hewan',ph:[],lt:[],rest:P.rest||[-.1,.12]},M=RKM(),{a,b,c,d,gl}=P,A=k=>'rk-'+id+'-'+k,H=P.H,W=P.W,z1=P.z1,z2=P.z2;GL_=gl;ALF=1;RF=P.rk||[0x59636f,0xc9d1d9,0x2b323b];
 const td=r.td=grup(g,0,H,0);r.pg=td;
 ker(td,A('td'),M,R=>{// rangka: tulang punggung beruas, rusuk, selang tenaga
  R.ta(pelat(W*.62,.66,z1-z2+.5,.14),GEL,[0,.1,(z1+z2)/2]);for(let i=0;i<7;i++){const z=z2+.5+i*(z1-z2-1)/6;R.ta(pelat(W*.8,.72,.17,.05),0x434c58,[0,-.02,z]);R.ta(cylG(.17,.17,.24,12),PRK,[0,.5,z],[Math.PI/2,0,0])}
  [-1,1].forEach(s=>{R.ta(tabung([[s*W*.3,-.3,z1-.4,.07],[s*W*.44,-.52,.3,.07],[s*W*.42,-.44,-.6,.07],[s*W*.3,-.1,z2+.4,.07]],12,8),d);pisR(R,[s*W*.4,.3,z1-.7],[s*W*.4,.1,z2+.7],.1);R.ta(pelat(.06,.08,(z1-z2)*.5,.02),gl,[s*W*.43,.22,(z1+z2)/2],[0,0,0],1,{g:.9})});P.badan(R)});
 const lh=r.lh=grup(td,0,P.ly,P.lz);ker(lh,A('lh'),M,R=>P.leher(R));
 const kp=r.kp=grup(lh,0,P.ky,P.kz);ker(kp,A('kp'),M,R=>P.kepala(R));const rh=r.rh=grup(kp,0,P.ry||-.16,P.rz||0);ker(rh,A('rh'),M,R=>P.rahang(R));
 // kanopi kokpit: engsel di belakang
 r.kk=grup(kp,0,P.kky,P.kkz);r.kkBuka=-1.05;ker(r.kk,A('kk'),M,R=>P.kanopi(R));
 [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([s,q])=>{const dp=q>0,ph=grup(td,s*W*(dp?.62:.56),dp?P.y1:P.y2,dp?z1:z2),k=(dp?'d':'b')+s,h1=dp?P.h1:P.h3,h2=H+(dp?P.y1:P.y2)-h1*(P.tepat?Math.cos(r.rest[dp?0:1]):1);r.ph.push(ph);ker(ph,A('ph'+k),M,R=>P.paha(R,s,dp,h1));const lt=grup(ph,0,-h1,0);r.lt.push(lt);ker(lt,A('lt'+k),M,R=>P.betis(R,s,dp,h2))});
 const ek=r.ek=grup(td,0,P.ey||.25,z2-.55);ker(ek,A('ek'),M,R=>P.ekor(R));if(P.lebih)P.lebih(r,M,A);ALF=0;RF=[GEL,PRK,GEL2];return{g,r}}
// cakar melengkung
const cakarR=(R,x,y,z,k,w,G=0)=>sisR(R,'ckr',[[0,.16],[.3,.2],[.62,-.02],[.74,-.3],[.42,-.12],[0,-.12]],.17,w,[x,y,z],{b:.05,g:G});

/* ---------- robot elang: burung perang mekanis, bentuknya di e_model_raksa_l.js (rkElangL) ---------- */

// perakit yang seluruh isinya diperbesar
const skalaR=(R,k)=>{const o=Object.create(R);['ta','di'].forEach(n=>o[n]=(...a)=>{const s=typeof k==='number'?[k,k,k]:k,A=R.akar;R.akar=A.clone().multiply(new THREE.Matrix4().makeScale(...s));R[n](...a);R.akar=A;return o});return o};
/* ---------- lima RAKSA ---------- */
const SKRK=2;// perbesaran: robot kesatria sekitar 18 meter
const RKS={
 garuda:{n:'GARUDA',ic:'🦅',kls:'Robot kesatria · 18 m',d:'Seimbang dan serba bisa. Pedang laser untuk jarak dekat, semua laras menembak bersama untuk jarak jauh.',w:[0xf4f6fa,0x1b4a9c,0xf2b632,0x3ff5dd],hp:1000,atk:62,spd:18,h:18,jrk:9,sp:'Tebasan Sayap',ic2:'🗡️',
  buat(){const P={a:0xf3f5f9,b:0x1b479a,e:0x171d2c,c:0xf2b233,d:0xd1342f,gl:0x5ff4ff,rk:[0xe0a53a,0xf6cf74,0x9a6a22],
   kepala(R){kepalaG(skalaR(R,.84),P)},
   lengan(r,M,A){r.sj=grup(r.sk[1],0,-1.46,.08);ker(r.sj,A('sj'),M,kerisG(P));r.sn=grup(r.sk[0],0,-1.44,.16);ker(r.sn,A('sn'),M,senapanG(P));r.ps=grup(r.sk[0],-.44,-.42,-.04);ker(r.ps,A('ps'),M,perisaiG(P,-1))}};return rkGaruda(P)}},
 macan:{kd:[0,-.2,1.6],n:'MACAN',ic:'🐯',kls:'Robot hewan · panjang 20 m',d:'Macan putih, paling lincah. Menerkam dari jauh dan mencakar tiga kali beruntun dengan cakar emas.',w:[0xf1f1ea,0x2a2e37,0xeaa326,0xffb03a],hp:860,atk:58,spd:24,h:10,jrk:10,sp:'Terkaman Kilat',ic2:'🐾',
  buat(){return rkHewan('macan',macanP())}},
 // v2.47: BADAK diganti NAGA. Kuncinya tetap 'badak' karena dipakai simpanan pemain; angka mode naga ada di hz_zzzzzz_zzznaga.js
 badak:{n:'NAGA',ic:'🐉',kls:'Robot naga dua wujud · 20 m',d:'Bisa berubah wujud! Mode robot memakai pedang cahaya, mode naga terbang dengan sayap dan menyemburkan nafas energi. Paling tahan pukul.',w:[0xf3f5f9,0x1f49b8,0xf5b428,0x4fd2ff],hp:1450,atk:72,spd:17,h:20,jrk:10,sp:'Tebasan Naga',ic2:'🐲',
  buat(){return rkNaga(NGP)}},
 elang:{kd:[0,-.3,1.6],n:'ELANG',ic:'🦅',kls:'Burung perang mekanis · bentang 21 m',d:'Melayang di atas tanah sehingga kebal gelombang kejut. Menembak runduk dari jauh dan menjatuhkan hujan bulu cahaya.',w:[0xf2f4f6,0x3b414a,0xd9a22c,0xff3d3d],hp:820,atk:55,spd:22,h:14,jrk:34,jauh:1,sp:'Hujan Bulu Rudal',ic2:'🚀',sk:1.8,
  buat(){return rkElangL('elang',{a:0xf2f4f6,b:0xbcc3cc,c:0xd9a22c,d:0xe5282e,gl:0xff3d3d})}},
 gatot:{n:'GATOTKACA',ic:'🌟',kls:'Robot kesatria pamungkas · 20 m',d:'Otot kawat, tulang besi. Kesatria baja bersayap bulu garuda, dengan keris cahaya dan perisai matahari.',w:[0xf4f6fa,0x1b4a9c,0xf2b632,0x3ff5dd],hp:1500,atk:88,spd:19,h:20,jrk:10.6,sp:'Hantaman Bintang',ic2:'🌠',sk:2.15,
  buat(){const G=RKGT,P={a:0xf3f5f9,b:0x1b479a,e:0x171d2c,c:0xf2b233,d:0xd1342f,gl:0x5ff4ff,rk:[0xe0a53a,0xf6cf74,0x9a6a22],
   kepala(R){G.kepalaG(skalaR(R,.84),P)},
   lengan(r,M,A){r.sj=grup(r.sk[1],0,-1.46,.08);ker(r.sj,A('sj'),M,G.kerisG(P));r.sn=grup(r.sk[0],0,-1.44,.16);ker(r.sn,A('sn'),M,G.senapanG(P));r.ps=grup(r.sk[0],-.44,-.42,-.04);ker(r.ps,A('ps'),M,G.perisaiG(P,-1))}};return G.rkGaruda(P)}}};
// keris energi berluk: gagang kayu ukir, bilah cahaya
const kerisR=(c,gl,L)=>R=>R.di([0,0,0],[1.35,0,0],1,q=>{q.ta(cylG(.085,.1,.75,12),0x5b2f16,[0,-.05,0]);for(let i=0;i<4;i++)q.ta(cylG(.115,.115,.05,12),c,[0,-.32+i*.17,0]);q.ta(pelat(.62,.14,.2,.05),c,[0,.38,0]);q.ta(pelat(.3,.22,.24,.06),GEL,[0,.5,0]);
 q.ta(gget('kerisB'+L,()=>{const s=new THREE.Shape(),n=30,k=u=>Math.sin(u*Math.PI*4.5)*.13*(1-u*.4),w=u=>.2*(1-u*u*.8)*(u>.93?(1-u)/.07:1);for(let i=0;i<=n;i++){const u=i/n;s[i?'lineTo':'moveTo'](k(u)+w(u),u*L)}for(let i=n;i>=0;i--){const u=i/n;s.lineTo(k(u)-w(u),u*L)}const g=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.05,bevelThickness:.04,bevelSegments:1});g.translate(0,.6,-.025);return g}),(x,y,z)=>{const G=hexC(gl),u=Math.abs(z)>.03?.7:0;return[...campur(G,[1,1,1],u),1]})});
const senapanR=(a,b,gl)=>R=>R.di([0,-.1,.1],[0,0,0],1,q=>{q.ta(pelat(.34,.52,1.6,.09),a,[0,-.05,.5]);q.ta(pelat(.38,.2,1.0,.05),b,[0,.24,.45]);q.ta(cylG(.12,.12,1.5,14),GEL,[0,.02,1.9],[Math.PI/2,0,0]);q.ta(cylG(.19,.19,.42,14),b,[0,.02,2.5],[Math.PI/2,0,0]);q.ta(cylG(.1,.1,.05,12),gl,[0,.02,2.73],[Math.PI/2,0,0],1,{g:1});q.ta(pelat(.22,.6,.3,.05),GEL,[0,-.45,.15],[.2,0,0]);q.ta(cylG(.13,.13,.6,12),GEL2,[0,.44,.4],[Math.PI/2,0,0]);q.ta(cylG(.1,.1,.04,12),gl,[0,.44,.72],[Math.PI/2,0,0],1,{g:.9});[.1,.4,.7].forEach(z=>q.ta(pelat(.4,.06,.1,.02),gl,[0,-.05,z],[0,0,0],1,{g:.7}))});
const RKID=['garuda','macan','badak','elang','gatot'];
function raksaBuat(id){const K=RKS[id],o=K.buat();o.id=id;o.K=K;o.g.scale.setScalar(K.sk||SKRK);o.g.userData.nc=true;o.g.traverse(m=>{m.userData.nc=true;if(m.isMesh){m.castShadow=true;m.receiveShadow=false}});return o}

/* ---------- pose: s = {jalan 0..1, fase, jet 0..1, serang {j,u}, kena, lompat} ---------- */
const _pg0={manusia:4.45,hewan:0,elang:4.6};
function raksaPose(o,s,t){const r=o.r,f=s.fase,j=s.jalan,S=Math.sin,C=Math.cos,A=s.serang,u=A?A.u:0,naik=A?halus(0,.32,u)*(1-halus(.38,.55,u)):0,tb=A?halus(.34,.52,u)*(1-halus(.7,1,u)):0,jt=s.jet||0,nf=S(t*1.6)*.03,kn=s.kena||0,tr=s.jaga||0;
 if(r.jenis==='manusia'){const lr=j*(1-jt);r.pg.position.y=r.pg0+nf*.6-Math.abs(C(f))*0-lr*.1+Math.abs(S(f))*lr*.16-tb*.35-jt*.12;r.pg.rotation.set(jt*.38+lr*.08+tb*.12,0,S(f)*lr*.03);
  [0,1].forEach(i=>{const q=f+(i?Math.PI:0),k=S(q),a=lr*.62*k;r.ph[i].rotation.set(-a-jt*(i?.1:-.35)-tb*(i?-.35:.55),0,(i?1:-1)*(.09+tr*.1));r.lt[i].rotation.x=lr*(.25+.65*Math.max(0,C(q)))+jt*(i?.7:.45)+tb*(i?.3:.45);if(r.lebar){/* GARUDA berdiri dengan kaki terbuka, telapak tetap rata */const z=(i?1:-1)*(.23-lr*.13+tr*.04);r.ph[i].rotation.z=z;r.ph[i].rotation.y=(i?1:-1)*.2*(1-lr);r.tp[i].rotation.z=-z}});if(r.lebar)r.sn.visible=r.sj.visible=!s.lipat;
  r.td.rotation.set(jt*.1+kn*-.25+tb*.18-naik*.1,-S(f)*lr*.1+(A&&A.j!=='tembak'?naik*.55*(A.sisi||1)-tb*.75*(A.sisi||1):0),0);r.td.position.y=.42+nf;r.kp.rotation.set(-jt*.4-tb*.1,A?tb*.3:S(t*.5)*.12*(1-j),0);
  const k0=S(f)*lr*.55;r.lb[0].rotation.set(k0-.05+jt*.7,0,-.2);r.sk[0].rotation.set(-.35-lr*.35,0,0);r.lb[1].rotation.set(-k0-.05+jt*.7,0,.2);r.sk[1].rotation.set(-.45-lr*.3,0,0);if(r.lebar){r.lb[0].rotation.z=-.36;r.lb[1].rotation.z=.36;r.sk[0].rotation.z=.2;r.sk[1].rotation.z=-.2}
  if(A&&A.j==='tembak'){const e=halus(0,.2,u)*(1-halus(.8,1,u));r.lb[0].rotation.x=-1.5*e+r.lb[0].rotation.x*(1-e);r.sk[0].rotation.x*=1-e;r.sn&&(r.sn.rotation.x=1.5*e);r.td.position.z=-.12*Math.max(0,1-Math.abs(u-.3)*8)}else if(r.sn)r.sn.rotation.x=0;
  if(A&&(A.j==='tebas'||A.j==='khusus')){const e=naik+tb,sd=A.sisi||1;r.lb[1].rotation.x=-2.5*naik-.9*tb-.12;r.lb[1].rotation.z=.12+naik*.5*sd-tb*.7*sd;r.sk[1].rotation.x=-.9*naik-.12*tb-.3*(1-Math.min(1,e));if(A.j==='khusus'){r.lb[0].rotation.x=-2.3*naik-.8*tb;r.lb[0].rotation.z=.3*naik}}
  if(tr){r.lb[0].rotation.x=-1.35*tr;r.lb[0].rotation.z=.45*tr;r.sk[0].rotation.x=-1.1*tr}
  if(r.sj)r.sj.rotation.set(A&&A.j!=='tembak'?-(naik*.3)+tb*.5:.62,0,A&&A.j!=='tembak'?0:.16);if(r.sb)r.sy.forEach((w,i)=>{const e=i?1:-1;/* bilah bawah merentang saat terbang dan menebas */w.rotation.set(jt*.1,e*(.06+S(t*1.1)*.02),e*(-jt*.3-tb*.12));r.sb[i].rotation.set(.05+lr*.1,0,e*(S(t*1.1)*.02+jt*.95+tb*.3+lr*.08))});else if(r.sy)r.sy.forEach((w,i)=>{const e=i?1:-1;w.rotation.set(0,e*(.15+jt*.25+S(t*1.1)*.05),e*(-.1-jt*.35-tb*.2))})}
 else if(r.jenis==='hewan'){const H=RKH[o.id]||(RKH[o.id]=r.td.position.y),q0=j*(jt?1.25:1),lari=halus(.55,1,j);r.td.position.y=H+nf*1.5+Math.abs(S(f))*q0*.16+(A&&A.j!=='tembak'?-naik*.45+tb*.5:0);r.td.rotation.set(S(f*2)*q0*.05*lari+(A&&A.j!=='tembak'?naik*.14-tb*.3:0)-kn*.12,0,S(f)*q0*.025);
  // v2.40: urutan langkah hewan sungguhan. Berjalan: belakang kiri, depan kiri, belakang kanan, depan kanan (empat ketukan).
  // Berlari: berderap, dua kaki belakang lalu dua kaki depan, tiap pasang tidak pernah menapak bersamaan. Di antaranya menjadi canter.
  [0,1,2,3].forEach(i=>{const dp=i<2,d=Math.PI*([1,0,1.5,.5][i]*(1-lari)+[.7,.5,1.5,1.3][i]*lari),k=f+d,a=q0*(.5+.25*lari)*S(k);r.ph[i].rotation.x=-a+r.rest[dp?0:1]+(A&&A.j!=='tembak'?(dp?-tb*1.15+naik*.4:tb*.6-naik*.35)*(A.j==='tebas'&&dp&&(i?1:-1)!==(A.sisi||1)?.25:1):0);r.lt[i].rotation.x=-r.rest[dp?0:1]+q0*.75*Math.max(0,C(k))*(dp?1:-1)*.9+(A&&A.j!=='tembak'&&dp?naik*.9-tb*.3:0)});
  r.lh.rotation.set(-S(f*2)*q0*.05-tb*.15+naik*.1,S(t*.45)*.1*(1-j),0);r.kp.rotation.set(A?-naik*.35+tb*.35:S(t*.8)*.04,S(t*.6)*.12*(1-j),0);r.rh.rotation.x=(A?Math.max(naik,tb)*.55:0)+Math.max(0,S(t*.7)-.93)*4;r.ek.rotation.set(S(t*1.2)*.12+q0*.15,S(t*1.5+f*.2)*.35,0);if(r.mr)r.mr.position.z=-.35-(A&&A.j==='tembak'?Math.max(0,1-Math.abs(u-.3)*6)*.45:0)}
 else{const kp=S(t*(2.6+j*3+jt*4)),an=.1+.42*(1-jt*.55);r.td.position.y=5.4+S(t*1.7)*.22-tb*.6;r.td.rotation.set(.12+j*.22+jt*.35-naik*.3+tb*.45-kn*.2,0,(s.miring||0)*.35);r.sy.forEach((w,i)=>{const e=i?1:-1;if(s.lipat){/* sayap dilipat ke belakang di sisi badan */w.rotation.set(0,e*1.2,e*.42);w.u.rotation.set(0,e*.55,-e*.12);return}w.rotation.set(0,e*(jt*.5+naik*-.3),e*(.12+kp*an+naik*.6-tb*.3));w.u.rotation.set(0,e*jt*.55,e*(kp*an*.8-.08+naik*.3))});r.ph.forEach((p,i)=>{p.rotation.x=.45+j*.4-tb*1.3+naik*.3;r.lt[i].rotation.x=.35+j*.3-tb*.2});r.lh.rotation.x=-.2-j*.2;r.kp.rotation.set(.18-jt*.25-tb*.2,S(t*.7)*.15*(1-j),0)}}
const RKH={};
