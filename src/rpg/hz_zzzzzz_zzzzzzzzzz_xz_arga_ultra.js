/* =====================================================================
   ULTRA v2.93 — mode grafik tertinggi, khusus planet Arga. Dipilih pemain sendiri di Pengaturan > Grafik (GFX.u), tidak pernah menyala otomatis.
   Dimuat paling akhir di antara berkas Arga. Tidak ada bentuk model yang diubah: yang diganti hanya bahannya, saat game berjalan.
     aulNyala / aulPadam   memasang dan melepas semuanya; di luar Arga dan di mode lain rupa serta bebannya persis seperti sebelumnya
     aulBungkus(m,k,f)     menambah perubahan shader di atas onBeforeCompile yang sudah ada (lekukan gerak dan pola lama tetap dipakai)
     bahan makhluk         semua bahan kulit() (e_model.js) milik warga dan naga: cahaya dihitung linear dengan pantulan GGX, tembus cahaya
                           pada kulit dan sirip, serat pada kain, serta pantulan langit. Jenis tiap bagian ada di atribut aU.x (AUJ), dihitung
                           aulPilah() dari kepingan modelnya: mata, tanduk, emas, rambut, bulu, kain, dan seterusnya
     AUD                   lampu bayangan kedua yang rapat di sekitar pemain (28 m, 1,4 cm per titik); bayangannya makin lembut makin jauh dari bendanya
     aulGambar             pemrosesan akhir: penghalus tepi 4x, bayangan sudut (AO), pendar cahaya di atas 1, lalu pewarnaan
     aulTick               memeriksa shader yang ditolak kartu grafis: kembali ke Tinggi daripada makhluknya tidak tergambar
     aulJaga               kalau tersendat: ketajaman turun dua tingkat, lalu kembali ke mode Tinggi dan memberi tahu pemain
   ===================================================================== */
const AUL={on:false,rusak:!R.capabilities.isWebGL2,q:0,B:new Map(),L:new Set(),t:0,ukT:0,ukN:0,ukL:0,
 u:{uN:PNTI.u.n,uJam:ALG.u.t,uHz:{value:new THREE.Color(0xc6dfe8)},uTk:{value:null},uTs:{value:null},uTn:{value:null},uTf:{value:null}}};
const AUJ={kulit:1,sisik:2,bulu:3,kain:4,helai:5,emas:6,tanduk:7,mata:8,rambut:9,manik:10,kayu:11,sirip:12,corak:13,bibir:14};
const aulMau=()=>!!GFX.u&&!!GFX.g&&!GFX.r&&!AUL.rusak&&started&&rmDi(pl.position)===ARGA&&ARGA.siap&&!EB.on;

/* ---------- tekstur rincian: r,g kemiringan permukaan, b tinggi, a ragam tiap sel ---------- */
function aulTeks(N,f,k){const H=new Float32Array(N*N),A=new Float32Array(N*N),D=new Uint8Array(N*N*4);for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){const q=f(x/N,y/N);H[i]=q[0];A[i]=q[1]}
 for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){const a=H[y*N+(x+1)%N]-H[y*N+(x+N-1)%N],b=H[(y+1)%N*N+x]-H[(y+N-1)%N*N+x],c=v=>Math.max(0,Math.min(255,Math.round(v*255)));D[i*4]=c(.5+a*k);D[i*4+1]=c(.5+b*k);D[i*4+2]=c(H[i]);D[i*4+3]=c(A[i])}
 const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t}
function aulSiapTeks(){if(AUL.u.uTk.value)return;const r=ACAK(317),acak=(n)=>Array.from({length:n},r),lem=(V,n,u,v)=>{const x=u*n,y=v*n,i=x|0,j=y|0,p=x-i,q=y-j,s=a=>a*a*(3-2*a),P=s(p),Q=s(q),a=(j%n)*n,b=((j+1)%n)*n,c=i%n,d=(i+1)%n;return(V[a+c]*(1-P)+V[a+d]*P)*(1-Q)+(V[b+c]*(1-P)+V[b+d]*P)*Q};
 const n8=acak(64),n24=acak(576),n64=acak(4096);
 // kulit: petak kecil tidak beraturan yang dibatasi alur halus, seperti kulit sungguhan dari dekat
 {const n=34,X=acak(n*n),Y=acak(n*n),Z=acak(n*n);AUL.u.uTk.value=aulTeks(256,(u,v)=>{const x=u*n,y=v*n,i=x|0,j=y|0;let a=9,b=9,z=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const k=((j+q+n)%n)*n+(i+p+n)%n,d=Math.hypot(i+p+.15+.7*X[k]-x,(j+q+.15+.7*Y[k]-y)*1.25);if(d<a){b=a;a=d;z=Z[k]}else if(d<b)b=d}const e=Math.min(1,(b-a)*3.2);return[.35+.32*e*(2-e)+.12*z+.12*lem(n64,64,u,v),.55*lem(n8,8,u,v)+.45*lem(n24,24,u,v)]},1.1)}
 // sisik: bertumpuk seperti genting, ujungnya ke arah -v, ada rusuk tipis di tengah
 {const c=8,w=10,Z=acak(c*w),tp=p=>-.62+2.15*p*p;AUL.u.uTs.value=aulTeks(512,(u,v)=>{const y=v*w,j0=Math.floor(y);let j=j0+1,up=1;const sel=k=>{const g=((k%w)+w)%w,x=u*c+(g%2)*.5,i=Math.floor(x);return[x-i-.5,y-k,g*c+((i%c)+c)%c]};let[p,q,z]=sel(j),d=q-tp(p);if(d<0){up=Math.min(1,-d*3.4);j=j0;[p,q,z]=sel(j);d=q-tp(p)}
  const m=Math.min(1,d*4.2);return[(.10+.62*Math.sqrt(m*(2-m))*(1-.40*Math.min(1,d/1.5))+.13*Math.max(0,1-Math.abs(p)*8)*Math.min(1,d*2))*(.45+.55*up)+.03*lem(n64,64,u,v),Z[z]]},3.2)}
 // kain tenun: benang naik turun bergantian
 {const n=24,Z=acak(n),Y=acak(n);AUL.u.uTn.value=aulTeks(256,(u,v)=>{const x=u*n,y=v*n,i=x|0,j=y|0,p=x-i-.5,q=y-j-.5,a=(i+j)%2,b=Math.sqrt(Math.max(0,1-(a?p:q)*(a?p:q)*4))*(.62+.38*Math.cos((a?q:p)*3.1)),c=Math.sqrt(Math.max(0,1-(a?q:p)*(a?q:p)*4))*.35;return[Math.max(b,c)*.85,.5*(a?Z[i]:Y[j])+.5*lem(n24,24,u,v)]},.55)}
 // serat memanjang ke arah v: rambut, kayu, rotan, ijuk
 {const n=96,V=Array.from({length:4},()=>acak(n)),f=(u,k,j)=>{const x=u*n,i=x|0,p=x-i;return V[j][i%n]*(1-p)+V[j][(i+1)%n]*p};AUL.u.uTf.value=aulTeks(256,(u,v)=>{const g=v*4,j=g|0,p=g-j,s=p*p*(3-2*p),h=f(u,0,j%4)*(1-s)+f(u,0,(j+1)%4)*s;return[.15+.7*h,.6*lem(n24,24,u,v)+.4*h]},.7)}}

/* ---------- jenis tiap keping model ---------- */
const _auW=new Map();let _auWn=-1;
function aulKunci(g){let k=_auW.get(g);if(k===undefined){const n=Object.keys(GC).length;if(n!==_auWn){_auWn=n;for(const q in GC)if(GC[q]&&GC[q].isBufferGeometry)_auW.set(GC[q],q);k=_auW.get(g)}if(k===undefined)_auW.set(g,k='')}return k}
const aulMirip=(c,h,t=.07)=>Math.abs(c[0]-(h>>16&255)/255)<t&&Math.abs(c[1]-(h>>8&255)/255)<t&&Math.abs(c[2]-(h&255)/255)<t;
function aulJenis(k,n,c,rata,dasar){const J=AUJ,ng=/^(sbr|bhr|rkn)/.test(k),ek=k.replace(/^[a-z]+\d*/,''),[r,g,b]=c,mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(n===285)return J.mata;
 if(ng){if(n===50)return J.helai;if(/-(f\d|e)/.test(ek)&&!/^sbr/.test(k))return J.sirip;
  if(/-p$/.test(ek))return aulMirip(c,0xe0a526)&&rata?J.emas:!rata&&(n===25||n===49)?J.kain:J.kayu;
  if(/-s-?1/.test(ek))return J.bulu;if(aulMirip(c,0x7ad8d0,.12)||aulMirip(c,0xd8e8e0,.06))return J.sirip;
  if(mx<.09)return J.bibir;if(r>b*1.45&&r>.2)return J.tanduk;if(rata&&mn>.85)return J.tanduk;return J.sisik}
 if(/-cb$/.test(ek))return J.corak;
 if(/-sg-j|sg-j$/.test(k)&&n===50)return J.rambut;if(n===50)return J.helai;
 if(/-(kn|ly-s|gd-s|sl-j)$/.test(k)){return n===63?(aulMirip(c,0xe0a526)?J.emas:J.manik):/sl-j$/.test(k)?J.kayu:J.kain}
 if(rata&&aulMirip(c,0xf2c04a,.05))return J.corak;if(rata&&(aulMirip(c,0xe0a526)||aulMirip(c,0xd9a441)||aulMirip(c,0xc8ccd0,.04)))return J.emas;
 if(/-t$/.test(k))return mn>.6?J.tanduk:aulMirip(c,0xc8452b)?J.manik:J.kayu;if(/-(k|sg-k|km-m)$/.test(k))return aulMirip(c,0xf4ecd8,.05)?J.tanduk:J.manik;
 if(g>r*1.25&&g>b*1.1){return rata&&/-hk$/.test(k)&&n!==153&&g<.42?J.bibir:J.kulit}
 if(aulMirip(c,0x2fb6c0,.1))return J.manik;if(!rata&&r>b*1.7&&r>.4)return J.tanduk;if(/-hk$/.test(k)&&(!rata||mx<.2))return J.rambut;if(rata&&mn>.6)return J.tanduk;if(r>b*1.4)return J.kayu;return dasar}
// atribut aU: x jenis, y dan z letak di dalam keping (helai bulu: lebar -1..1 dan panjang; mata: sudut dan jarak dari pupil)
function aulPilah(g){if(g.attributes.aU)return;const n=g.attributes.position.count,A=new Float32Array(n*3),k=aulKunci(g),inti=k.replace(/^(R|r|K\d):/,'');
 if(k&&!/^K/.test(k)){const I=g.index,C=g.attributes.color,P=g.attributes.position,W=skalaW(C),u=new Int32Array(n),cari=i=>{while(u[i]!==i){u[i]=u[u[i]];i=u[i]}return i};for(let i=0;i<n;i++)u[i]=i;
  const pecah=/^R:/.test(k);if(pecah&&I)for(let i=0;i<I.count;i+=3){const a=cari(I.getX(i)),b=cari(I.getX(i+1));if(a!==b)u[Math.max(a,b)]=Math.min(a,b);const c=cari(I.getX(i+2)),d=cari(a);if(c!==d)u[Math.max(c,d)]=Math.min(c,d)}
  const Q=new Map();for(let i=0;i<n;i++){const a=cari(i);let q=Q.get(a);if(!q)Q.set(a,q=[]);q.push(i)}
  Q.forEach(q=>{let r=0,h=0,b=0,lo=9,hi=-9;q.forEach(i=>{const x=C.getX(i)*W,y=C.getY(i)*W,z=C.getZ(i)*W,s=x*1.3+y+z*.7;r+=x;h+=y;b+=z;lo=Math.min(lo,s);hi=Math.max(hi,s)});const m=q.length,j=aulJenis(inti,m,[r/m,h/m,b/m],hi-lo<.02,0);
   if(m===50){const c=i=>[P.getX(q[i]),P.getY(q[i]),P.getZ(q[i])];let L=0;for(let e=0;e<10;e++){if(e){const a=c(e*5+2),d=c(e*5-3);L+=Math.hypot(a[0]-d[0],a[1]-d[1],a[2]-d[2])}for(let s=0;s<5;s++){const i=q[e*5+s];A[i*3]=j;A[i*3+1]=(s-2)/2;A[i*3+2]=L}}}
   else if(m===285)q.forEach((i,e)=>{A[i*3]=j;A[i*3+1]=(e%19)/18;A[i*3+2]=CINCIN[e/19|0]});else q.forEach(i=>{A[i*3]=j})})}
 g.setAttribute('aU',new THREE.BufferAttribute(A,3))}

/* ---------- potongan shader ---------- */
const AUG={
 // cahaya langit (linear). h kekasaran: 0 cermin, 1 merata
 langit:`uniform vec3 uHz;uniform sampler2D uN;uniform float uJam;
 vec3 auL(vec3 c){return pow(max(c,vec3(0.)),vec3(2.2));}
 vec3 auLangit(vec3 d,float h){float y=d.y,l=.02+.30*h;vec3 hz=auL(uHz),pc=vec3(.030,.150,.480),tg=vec3(.21,.46,.78),ta=vec3(.115,.120,.060);
  vec3 k=mix(hz,tg,smoothstep(.0,.34+.3*h,y));k=mix(k,pc,smoothstep(.22,1.05,y)*(1.-.55*h));
  if(h<.42&&y>.02){float a=texture2D(uN,d.xz/(y+.11)*.045+uJam*.00035).a;k=mix(k,vec3(.95,.94,.90),smoothstep(.47,.62,a)*smoothstep(.03,.18,y)*(1.-h*2.2)*.85);}
  k=mix(k,vec3(.10,.13,.085),smoothstep(.12+l,.02,y)*smoothstep(-.12,.0,y)*(1.-h)*.65);
  return mix(ta,k,smoothstep(-l,l*.6,y));}`,
 // bayangan dekat: jarak ke penghalang menentukan lembutnya; di luar petak 28 m memakai bayangan jauh
 bayang:`#ifdef USE_SHADOWMAP
 #if NUM_DIR_LIGHT_SHADOWS > 1
 vec2 auV(float i,float n,float q){float r=sqrt((i+.5)/n),a=i*2.39996+q;return vec2(cos(a),sin(a))*r;}
 float auS(float z,vec2 u){return step(z,unpackRGBAToDepth(texture2D(directionalShadowMap[1],u)));}
 float auDekat(vec3 p){float q=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),b=0.,n=0.;p.z-=.00012;
  for(int i=0;i<6;i++){float d=unpackRGBAToDepth(texture2D(directionalShadowMap[1],p.xy+auV(float(i),6.,q)*.0045));if(d<p.z){b+=d;n+=1.;}}
  if(n<.5)return 1.;float w=clamp((p.z-b/n)*.20,.0007,.0060),s=0.,k=0.;
  for(int i=0;i<20;i++){float a=1.25-(float(i)+.5)/20.;s+=a*auS(p.z,p.xy+auV(float(i),20.,q)*w);k+=a;}
  // tepi yang rapat dihaluskan dengan membaurkan empat titik terdekat, supaya tidak berbintik
  vec2 g=p.xy*2048.-.5,f=fract(g),o=(floor(g)+.5)/2048.;float e=1./2048.,h=mix(mix(auS(p.z,o),auS(p.z,o+vec2(e,0.)),f.x),mix(auS(p.z,o+vec2(0.,e)),auS(p.z,o+vec2(e)),f.x),f.y);
  return mix(s/k,h,.55*(1.-smoothstep(.0012,.004,w))+.12);}
 #endif
 #endif
 float auBayang(){float s=1.;
 #ifdef USE_SHADOWMAP
 #if NUM_DIR_LIGHT_SHADOWS > 0
  if(receiveShadow){vec4 J=vDirectionalShadowCoord[0];
  #if NUM_DIR_LIGHT_SHADOWS > 1
   vec3 p=vDirectionalShadowCoord[1].xyz/vDirectionalShadowCoord[1].w;vec2 e=abs(p.xy-.5);float k=smoothstep(.49,.43,max(e.x,e.y))*step(p.z,1.);if(k<1.)s=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,J);if(k>0.)s=mix(s,auDekat(p),k);
  #else
   s=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,J);
  #endif
  }
 #endif
 #endif
 return s;}`,
 kilap:`float auD(float h,float a){float b=a*a,d=h*h*(b-1.)+1.;return b/(3.14159*d*d);}
 float auG(float l,float v,float a){float k=a*.5+.0001;return .25/((l*(1.-k)+k)*(v*(1.-k)+k));}
 vec3 auE(vec3 f,float r,float v){vec4 c=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(c.x*c.x,exp2(-9.28*v))*c.x+c.y;vec2 q=vec2(-1.04,1.04)*a+c.zw;return f*q.x+q.y;}
 vec3 auAkhir(vec3 c){c=mix(c,.62+.55*(1.-exp(-(c-.62)/.55)),step(vec3(.62),c));return pow(max(c,vec3(0.)),vec3(.4545));}`};

/* ---------- bungkus bahan ---------- */
function aulBungkus(m,k,f,u){if(AUL.B.has(m))return;const o=m.onBeforeCompile,c=m.customProgramCacheKey,po=Object.prototype.hasOwnProperty.call(m,'onBeforeCompile'),pc=Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey'),ko=c.call(m);
 AUL.B.set(m,()=>{if(po)m.onBeforeCompile=o;else delete m.onBeforeCompile;if(pc)m.customProgramCacheKey=c;else delete m.customProgramCacheKey;m.needsUpdate=true});
 m.onBeforeCompile=function(s,r){o.call(m,s,r);Object.assign(s.uniforms,AUL.u,u||{});f(s)};m.customProgramCacheKey=()=>ko+'|ultra-'+k;m.needsUpdate=true}
const aulGanti=(s,a,b)=>{if(!s.includes(a)){AUL.gagal=(AUL.gagal||[]).concat(a.slice(0,60));return s}return s.replace(a,()=>b)};

/* ---------- bahan warga dan naga ---------- */
const AUV_=`attribute vec3 aU;varying vec3 vU;varying vec4 vA,vB;uniform vec4 uMu;\n`;
// vA: kekasaran, logam, serat kain, tembus cahaya. vB: pola (1 kulit 2 sisik 3 tenun 4 serat 0 polos), kuat timbul, skala pola, lapisan bening
const AUV=`vU=aU;{float j=aU.x<.5?uMu.x:aU.x;vA=vec4(.47,0.,0.,.50);vB=vec4(1.,1.,uMu.y,0.);
 if(j<1.5){}else if(j<2.5){vA=vec4(uMu.z,0.,0.,.12);vB=vec4(2.,1.,uMu.y,uMu.w);}else if(j<3.5){vA=vec4(.62,0.,.35,.1);vB=vec4(2.,.8,uMu.y,0.);}
 else if(j<4.5){vA=vec4(.86,0.,.9,.15);vB=vec4(3.,1.,14.,0.);}else if(j<5.5){vA=vec4(.55,0.,.5,.3);vB=vec4(0.,1.,1.,0.);}else if(j<6.5){vA=vec4(.30,1.,0.,0.);vB=vec4(1.,.35,9.,0.);}
 else if(j<7.5){vA=vec4(.36,0.,0.,.4);vB=vec4(4.,.25,4.,0.);}else if(j<8.5){vA=vec4(.10,0.,0.,.1);vB=vec4(0.,0.,1.,1.);}else if(j<9.5){vA=vec4(.46,0.,.35,.1);vB=vec4(4.,.8,9.,0.);}
 else if(j<10.5){vA=vec4(.24,0.,0.,.15);vB=vec4(0.,0.,1.,.6);}else if(j<11.5){vA=vec4(.66,0.,0.,.05);vB=vec4(4.,1.,5.,0.);}else if(j<12.5){vA=vec4(.34,0.,0.,1.);vB=vec4(0.,1.,1.,.5);}
 else if(j<13.5){vA=vec4(.50,0.,0.,.4);vB=vec4(1.,.5,9.,0.);}else{vA=vec4(.36,0.,0.,.4);vB=vec4(1.,.6,12.,.0);}}`;
const AUF=`#ifdef DOUBLE_SIDED
 vec3 nO=normalize(vNa)*(gl_FrontFacing?1.:-1.);
#else
 vec3 nO=normalize(vNa);
#endif
 vec3 W3=pow(abs(nO),vec3(5.));W3/=W3.x+W3.y+W3.z;float jn=floor(vU.x+.5);
 vec3 al=auL(aC0),gr=vec3(0.);float tg=.5,rg=.5,kt=1.,rn=vA.x;
 // rincian permukaan dari tiga arah
 #define AU3(T,S) {vec4 a=texture2D(T,vPa.yz*S),b=texture2D(T,vPa.xz*S),c=texture2D(T,vPa.xy*S);vec2 A=a.rg-.502,B=b.rg-.502,C=c.rg-.502;gr=vec3(0.,A)*W3.x+vec3(B.x,0.,B.y)*W3.y+vec3(C,0.)*W3.z;tg=a.b*W3.x+b.b*W3.y+c.b*W3.z;rg=a.a*W3.x+b.a*W3.y+c.a*W3.z;}
 float jd=length(vViewPosition);
 if(vB.x>.5){
  if(vB.x<1.5){AU3(uTk,vB.z)kt=smoothstep(.12,.55,tg);float bs=texture2D(uTk,vPa.xy*1.7+vPa.zz*.6).a;rn*=.80+.42*rg+.18*(1.-kt);
   if(jn<1.5||jn>12.5){float b2=texture2D(uTk,vPa.zy*vec2(3.1,1.3)+vPa.xx*1.1+.37).a,ce=dot(al,vec3(.3333));al=mix(vec3(ce),al,.86)*(.74+.30*kt);al*=mix(vec3(.62,.72,.70),vec3(1.22,1.08,.90),smoothstep(.30,.68,bs));al*=1.-.34*smoothstep(.55,.70,b2)*smoothstep(-.2,.5,-nO.z+.55);al*=mix(1.,.80,smoothstep(.55,.72,rg));al=mix(al,al*vec3(1.35,1.12,.80),smoothstep(.1,.8,nO.y)*.22);if(jn>12.5&&jn<13.5)al=auL(aC0)*(.62+.4*kt)*(.8+.3*rg);}}
  else if(vB.x<2.5){float pr=smoothstep(.35,.75,-nO.y);vec3 S3=vec3(vB.z);{vec2 u1=vPa.yz*vB.z,u2=vPa.xz*vB.z*vec2(mix(1.,.22,pr),mix(1.,.8,pr)),u3=vPa.xy*vB.z;vec4 a=texture2D(uTs,u1),b=texture2D(uTs,u2),c=texture2D(uTs,u3);vec2 A=a.rg-.502,B=b.rg-.502,C=c.rg-.502;gr=vec3(0.,A)*W3.x+vec3(B.x,0.,B.y)*W3.y+vec3(C,0.)*W3.z;tg=a.b*W3.x+b.b*W3.y+c.b*W3.z;rg=a.a*W3.x+b.a*W3.y+c.a*W3.z;}
   kt=smoothstep(.12,.52,tg);al*=(.30+.80*kt)*(.72+.56*rg);al=mix(al,al*vec3(.80,.92,1.18)+vec3(.002,.004,.006),smoothstep(.6,.9,rg)*.6);rn*=.78+.5*rg;rn=mix(.8,rn,kt);}
  else if(vB.x<3.5){AU3(uTn,vB.z)kt=smoothstep(.05,.45,tg);al*=(.50+.62*kt)*(.86+.28*rg);}
  else{AU3(uTf,vB.z)kt=smoothstep(.1,.6,tg);al*=(jn>8.5&&jn<9.5)?.30+1.0*tg:.76+.40*tg;if(jn>8.5&&jn<9.5)al=min(al,vec3(.46,.44,.40));rn*=.85+.35*rg;}
  gr*=1.-smoothstep(9.,42.,jd)*.85;}
 float sr=0.;
 if(jn==5.){// helai bulu: tulang di tengah, janggut halus menyerong ke ujung
  float s=abs(vU.y),g=vU.z*46.-s*7.,f=.5+.5*sin(g*6.2832),jh=1.-smoothstep(5.,16.,jd);al*=1.-.30*f*jh*(1.-.4*s);float tl=1.-smoothstep(.02,.07,s);al=mix(al,al*.55+vec3(.10,.085,.06),tl*.7);al*=.80+.30*sin(vU.z*9.+s*4.)*.35+.18*(1.-s);rn=.50+.12*f;kt=.72+.28*(1.-s);
  float gl=smoothstep(.20,.02,dot(al,vec3(.33)));sr=gl;}
 if(jn==8.){// mata: serat iris, cincin gelap, putih mata yang tidak menyala, bayangan kelopak
  float t=vU.z,a=vU.y*6.2832;if(t>.40&&t<.81){float k=(t-.41)/.4,n=texture2D(uTf,vec2(vU.y*2.,t*.35)).b;al*=.45+1.05*n;al=mix(al,al*vec3(1.35,.95,.55),smoothstep(.45,.0,k)*.6);al*=mix(.45,1.,smoothstep(0.,.18,k))*mix(1.,.22,smoothstep(.72,1.,k));}
  else if(t>=.81){al=min(al,vec3(.62))*vec3(.66,.60,.54);al*=mix(1.,.16,smoothstep(.84,1.22,t));}else if(t<.41)al*=.4;if(t>.40&&t<.81)al*=.72;al*=1.-.55*smoothstep(-.05,.95,sin(t)*sin(a));}
 if(jn==12.){float a=atan(vPa.z,abs(vPa.x)+.9),f=abs(fract(a*7.)-.5)*2.;f=smoothstep(.72,1.,f);al*=1.-.45*f;gr+=vec3(0.,0.,f*.10);al*=.72+.4*texture2D(uTk,vPa.xz*.9).a;}
 if(jn==6.)al=pow(al,vec3(.86))*(.70+.42*rg);
 vec3 gD=gr*vB.y*(vB.x>2.5&&vB.x<3.5?1.5:vB.x>1.5&&vB.x<2.5?1.9:1.15);gD-=nO*dot(gD,nO);
 vec3 N=normalize(aN0-normalize(normalMatrix*vec3(1.,0.,0.))*gD.x-normalize(normalMatrix*vec3(0.,1.,0.))*gD.y-normalize(normalMatrix*vec3(0.,0.,1.))*gD.z);
 vec3 V=normalize(vViewPosition),L=directionalLights[0].direction,H=normalize(L+V),T=inverseTransformDirection(N,viewMatrix),TG=inverseTransformDirection(aN0,viewMatrix);
 float nl=dot(N,L),ng=dot(aN0,L),nv=clamp(abs(dot(N,V)),.02,1.),nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);
 rn=clamp(rn+.10*smoothstep(4.,30.,jd)*(1.-vA.y),.06,1.);float a2=rn*rn;
 vec3 F0=mix(vec3(.034),al,vA.y),dif=al*(1.-vA.y);float bn=auBayang();
 vec3 sc=auL(directionalLights[0].color)*2.05;
 // kulit: cahaya merembes melewati batas terang gelap, sedikit hangat
 vec3 w=vA.w*vec3(.36,.22,.12),dl=clamp((vec3(nl)+w)/(1.+w),0.,1.);dl*=mix(vec3(bn),pow(vec3(max(bn,.001)),vec3(.62,.80,1.05)),vA.w*.8);
 vec3 c=dif*dl*sc;
 if(jn==12.)c+=dif*vec3(.75,1.1,.95)*sc*.55*clamp(-ng*.7+.35,0.,1.)*(.35+.65*bn);else if(jn==5.)c+=dif*vec3(1.05,.95,.75)*sc*.25*clamp(-ng,0.,1.)*(.4+.6*bn);
 // pantulan matahari
 float ls=clamp(nl,0.,1.)*bn*smoothstep(-.05,.12,ng);vec3 Fr=F0+(1.-F0)*pow(1.-vh,5.);float sp=auD(nh,a2)*auG(clamp(nl,0.,1.),nv,a2);
 if(vB.x>.5&&vB.x<1.5&&vA.y<.5)sp=sp*.62+.38*auD(nh,a2*1.9)*auG(clamp(nl,0.,1.),nv,a2);
 float so=mix(1.,kt,.75);c+=min(sp,6.)*Fr*sc*ls*so;
 c+=vA.z*(al*.75+.03)*sc*pow(1.-nv,3.)*(.25+.75*ls)*.55;
 // cahaya langit dan pantulannya
 vec3 ir=auLangit(T,1.)*mix(.62,1.,smoothstep(-1.,.8,TG.y));float ao=mix(.62,1.,kt);ir=mix(vec3(dot(ir,vec3(.3,.5,.2))),ir,.62);c+=dif*ir*ao*.74;c+=dif*sc*vec3(.050,.055,.032)*max(0.,-T.y+.35)*ao;
 vec3 Rf=inverseTransformDirection(reflect(-V,N),viewMatrix);float hz=clamp(1.+dot(reflect(-V,N),aN0)*1.6,0.,1.);
 vec3 en=auLangit(Rf,a2>.42?1.:rn)*hz*hz;c+=en*auE(F0,rn,nv)*so*(jn==11.?.35:1.)*mix(.55,1.25,vA.y)*mix(.45,1.,bn);
 if(sr>0.){vec3 q=.5+.5*cos(6.2832*(vec3(.0,.33,.60)+nv*1.1+.25));c+=q*vec3(.008,.050,.062)*sr*(.4+ls*2.0)*(1.-nv*.6);}
 if(vB.w>.01){float f=.04+.96*pow(1.-nv,5.);vec3 E=auLangit(inverseTransformDirection(reflect(-V,aN0),viewMatrix),.05);c=c*(1.-f*vB.w*.7)+E*f*vB.w*.8*mix(.5,1.,bn);c+=vec3(1.)*min(auD(max(dot(aN0,H),0.),.012),jn==8.?26.:9.)*.045*sc*step(0.,ng)*bn*vB.w;}
 #if NUM_POINT_LIGHTS > 0
 for(int i=0;i<NUM_POINT_LIGHTS;i++){vec3 q=pointLights[i].position+vViewPosition;float d=length(q);c+=dif*auL(pointLights[i].color)*max(0.,dot(N,q/d))*pow(clamp(1.-d/max(pointLights[i].distance,.01),0.,1.),2.)*2.;}
 #endif
 c+=al*vGl*(jn==8.?.6:1.1);
 gl_FragColor=vec4(auAkhir(c),diffuseColor.a);`;
function aulMakhluk(m,mu){const dua=m.side===THREE.DoubleSide;aulBungkus(m,'makhluk'+(dua?2:1),s=>{let v=s.vertexShader,f=s.fragmentShader;
 v=AUV_+aulGanti(v,'#include <begin_vertex>','#include <begin_vertex>\n'+AUV);
 f=aulGanti(f,'#include <emissivemap_fragment>','vec3 aN0=normal,aC0=diffuseColor.rgb;\n#include <emissivemap_fragment>');
 f=aulGanti(f,'void main() {',`uniform mat3 normalMatrix;uniform sampler2D uTk,uTs,uTn,uTf;varying vec3 vU;varying vec4 vA,vB;\n${AUG.langit}\n${AUG.bayang}\n${AUG.kilap}\nvoid main() {`);
 const a=f.indexOf('#include <lights_phong_fragment>'),e='gl_FragColor = vec4( outgoingLight, diffuseColor.a );',b=f.indexOf(e);if(a<0||b<0){AUL.gagal=['phong'];return}
 f=f.slice(0,a)+AUF+f.slice(b+e.length);s.vertexShader=v;s.fragmentShader=f},{uMu:{value:new THREE.Vector4(...mu)}})}
// jenis dasar, skala pola, kekasaran sisik, dan lapisan basah menurut makhluknya
function aulMu(m,k){const p=m.customProgramCacheKey(),J=AUJ,q=k.replace(/^(R|r|K\d):/,'');if(/^sbr/.test(q))return[/bulu/.test(p)?J.sisik:/sisik/.test(p)?J.sisik:m.side===THREE.DoubleSide?J.bulu:J.sisik,/-h$/.test(q)?3.4:1.9,.50,0];
 if(/^bhr/.test(q))return[J.sisik,/-h$/.test(q)?3.2:2.1,.36,.45];if(/^rkn/.test(q))return[J.sisik,/-h$/.test(q)?8.5:7,.44,.15];
 if(/pori/.test(p))return[/-ek/.test(q)?J.sisik:J.kulit,/-ek/.test(q)?6.5:9,.50,0];return[m.side===THREE.DoubleSide?J.kain:m.shininess>28?J.manik:J.kain,8,.5,0]}
const aulKulitKah=m=>m&&m.isMeshPhongMaterial&&m.vertexColors&&Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey')&&/^kulit-/.test(m.customProgramCacheKey());
function aulPindai(){// makhluk yang sudah dilepas dari dunia (sesudah kegiatan) ikut dilepas dari daftar
 AUL.L.forEach(o=>{let q=o;while(q.parent)q=q.parent;if(q!==scene){AUL.L.delete(o);const f=AUL.B.get(o.material);if(f){f();AUL.B.delete(o.material)}}});
 const L=[ARGA.G,pl];Object.values(PETO).forEach(o=>o.g&&L.push(o.g));if(AGM.on)scene.children.forEach(o=>{if(o.isGroup&&o.visible&&!L.includes(o)&&o.children.length<60&&o!==LAMA)L.push(o)});
 L.forEach(g=>g.traverse(o=>{if(!o.isMesh||AUL.L.has(o))return;const m=o.material;if(Array.isArray(m)||!aulKulitKah(m)&&!AUL.B.has(m))return;if(!AUL.B.has(m))aulMakhluk(m,aulMu(m,aulKunci(o.geometry)));if(m.onBeforeCompile&&/^kulit-/.test(m.customProgramCacheKey()))AUL.L.add(o)}))}

/* ---------- alam dan bangunan ---------- */
// batu, tanah, daun, rumput: bayangan baru; batu dan tanah juga dihitung per titik dengan tonjolan dari tekstur alamnya
function aulAlam(m,k,tj){aulBungkus(m,'alam-'+k,s=>{let f=s.fragmentShader;f=aulGanti(f,'void main() {',(tj?'':'')+AUG.bayang+'\nvoid main() {').split('getShadowMask()').join('auBayang()');
 if(tj)f=aulGanti(f,'reflectedLight.directDiffuse = vLightFront;',`{vec3 n=normalize(vNo),a=pow(abs(n),vec3(4.));a/=a.x+a.y+a.z;float jr=distance(cameraPosition,vP),kj=1.-smoothstep(30.,130.,jr);vec3 g=vec3(0.);
  #define AUT(S,E) {vec2 e=vec2(E,0.);g+=vec3(0.,texture2D(uD,vO.yz*S+e).g-texture2D(uD,vO.yz*S-e).g,texture2D(uD,vO.yz*S+e.yx).g-texture2D(uD,vO.yz*S-e.yx).g)*a.x+vec3(texture2D(uD,vO.xz*S+e).g-texture2D(uD,vO.xz*S-e).g,0.,texture2D(uD,vO.xz*S+e.yx).g-texture2D(uD,vO.xz*S-e.yx).g)*a.y+vec3(texture2D(uD,vO.xy*S+e).g-texture2D(uD,vO.xy*S-e).g,texture2D(uD,vO.xy*S+e.yx).g-texture2D(uD,vO.xy*S-e.yx).g,0.)*a.z;}
  AUT(${tj[0].toFixed(3)},.004)if(kj>.01){vec3 q=g;g=vec3(0.);AUT(${tj[1].toFixed(3)},.006)g=q+g*kj*.7;}if(jr<16.){vec3 q=g;g=vec3(0.);AUT(${tj[3].toFixed(3)},.008)g=q+g*(1.-smoothstep(6.,16.,jr))*.8;}
  g*=${tj[2].toFixed(2)};g-=n*dot(g,n);vec3 N=normalize(n-g);float l=dot(N,uL);reflectedLight.directDiffuse=directionalLights[0].color*3.14159*max(0.,mix(max(0.,dot(n,uL)),l,.9));reflectedLight.indirectDiffuse*=clamp(1.+(N.y-n.y)*.9-length(g)*.12,.55,1.35);}`);
 s.fragmentShader=f})}
// rumah, tiang, atap, jembatan (bahan Phong bergambar): kayu dan anyaman kusam, tidak lagi mengilap
function aulBenda(m,k,o){aulBungkus(m,'benda-'+k,s=>{s.vertexShader='varying vec3 vPw,vNw;\n'+aulGanti(s.vertexShader,'#include <begin_vertex>','#include <begin_vertex>\nvPw=(modelMatrix*vec4(position,1.)).xyz;vNw=mat3(modelMatrix)*normal;');let f=s.fragmentShader;
 f=aulGanti(f,'void main() {',`uniform sampler2D ${o.t};varying vec3 vPw,vNw;\n${AUG.langit}\n${AUG.bayang}\n${AUG.kilap}\nvoid main() {`);const a=f.indexOf('#include <lights_phong_fragment>'),e='gl_FragColor = vec4( outgoingLight, diffuseColor.a );',b=f.indexOf(e);if(a<0||b<0){AUL.gagal=['benda'];return}
 f=f.slice(0,a)+`vec3 nW=normalize(vNw);
#ifdef DOUBLE_SIDED
 nW*=gl_FrontFacing?1.:-1.;
#endif
 vec3 W3=pow(abs(nW),vec3(6.));W3/=W3.x+W3.y+W3.z;vec4 a_=texture2D(${o.t},vPw.zy*${o.s}),b_=texture2D(${o.t},vPw.xz*${o.s}),c_=texture2D(${o.t},vPw.xy*${o.s});vec2 A=a_.rg-.502,B=b_.rg-.502,C=c_.rg-.502;vec3 g=vec3(0.,A.y,A.x)*W3.x+vec3(B.x,0.,B.y)*W3.y+vec3(C,0.)*W3.z;float tg=a_.b*W3.x+b_.b*W3.y+c_.b*W3.z,rg=a_.a*W3.x+b_.a*W3.y+c_.a*W3.z,jd=length(vViewPosition),kt=smoothstep(.08,.6,tg);
 g*=${o.tb}*(1.-smoothstep(12.,60.,jd)*.8);g-=nW*dot(g,nW);vec3 T=normalize(nW-g),N=normalize((viewMatrix*vec4(T,0.)).xyz),V=normalize(vViewPosition),L=directionalLights[0].direction,H=normalize(L+V);
 vec3 al=auL(diffuseColor.rgb)*(.62+.55*kt)*(.72+.56*rg);al=mix(al,vec3(dot(al,vec3(.35,.5,.15))),.18);float bs=smoothstep(.5,.85,texture2D(uN,vPw.xz*.043+vPw.y*.09).a);al*=mix(vec3(1.),vec3(.70,.72,.66),bs*.6);
 float rn=clamp(${o.r}+.2*(rg-.5),.2,1.),a2=rn*rn,nl=dot(N,L),nv=clamp(abs(dot(N,V)),.02,1.),bn=auBayang(),ng=dot(nW,(vec4(L,0.)*viewMatrix).xyz),ls=clamp(nl,0.,1.)*bn*smoothstep(-.02,.1,ng);vec3 sc=auL(directionalLights[0].color)*2.05,F0=vec3(.032);
 vec3 c=al*sc*ls+min(auD(max(dot(N,H),0.),a2)*auG(clamp(nl,0.,1.),nv,a2),3.)*F0*sc*ls*kt;float ao=mix(.6,1.,kt);vec3 ir=auLangit(T,1.);ir=mix(vec3(dot(ir,vec3(.3,.5,.2))),ir,.5);c+=al*ir*mix(.62,1.,smoothstep(-1.,.8,nW.y))*ao*.90+al*sc*vec3(.060,.056,.034)*max(0.,.35-T.y);
 c+=auLangit(inverseTransformDirection(reflect(-V,N),viewMatrix),max(rn,.45))*auE(F0,rn,nv)*kt*.7;
 gl_FragColor=vec4(auAkhir(c),diffuseColor.a);`+f.slice(b+e.length);s.fragmentShader=f})}
function aulAlamPasang(){const T=tataM;T.agbatu&&aulAlam(T.agbatu,'batu',[.085,.33,2.4,1.35]);T.agtanah&&aulAlam(T.agtanah,'tanah',[.11,.47,1.3,1.7]);T.agdaun&&aulAlam(T.agdaun,'daun');ALG.rm&&aulAlam(ALG.rm.material,'rumput');
 aulBenda(T.rklogam,'kayu',{t:'uTf',s:'.8',tb:'1.6',r:'.72'});aulBenda(T.rkhalus,'papan',{t:'uTf',s:'.55',tb:'1.5',r:'.74'});aulBenda(T.rkkain,'anyam',{t:'uTn',s:'1.1',tb:'2.2',r:'.82'});aulBenda(T.agijuk,'ijuk',{t:'uTf',s:'1.3',tb:'3.0',r:'.9'});
 // cakram matahari dan api lebih terang dari layar, supaya yang berpendar hanya keduanya
 const k=ARGA.kubah&&ARGA.kubah.material;if(k&&!AUL.B.has(k)){const f0=k.fragmentShader;AUL.B.set(k,()=>{k.fragmentShader=f0;k.needsUpdate=true});k.fragmentShader=aulGanti(f0,'gl_FragColor=vec4(k,1.);','k+=vec3(1.,.90,.72)*(smoothstep(.99915,.99965,S)*5.+pow(S,1800.)*1.1)*smoothstep(.62,.95,k.b)*step(0.,y);gl_FragColor=vec4(k,1.);');k.needsUpdate=true}
 T.sinar&&aulBungkus(T.sinar,'sinar',s=>{s.fragmentShader=aulGanti(s.fragmentShader,'#include <fog_fragment>','{float a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b)),b=min(gl_FragColor.r,min(gl_FragColor.g,gl_FragColor.b));gl_FragColor.rgb*=1.+.75*smoothstep(.72,1.,a)*smoothstep(.15,.55,a-b);}\n#include <fog_fragment>')});
 const a=ALG.air;if(a&&!AUL.B.has(a)){const f0=a.fragmentShader;AUL.B.set(a,()=>{a.fragmentShader=f0;a.needsUpdate=true});a.fragmentShader=aulGanti(f0,'c+=sp*vec3(1.,.95,.84)*sh;','c+=(sp+1.6*sp*sp)*vec3(1.,.95,.84)*sh;');a.needsUpdate=true}}

/* ---------- bayangan rapat di sekitar pemain ---------- */
const AUD=new THREE.DirectionalLight(0x000000,1);AUD.castShadow=true;AUD.shadow.mapSize.set(2048,2048);Object.assign(AUD.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:260});AUD.shadow.bias=-.0002;AUD.shadow.normalBias=.012;AUD.userData.nc=AUD.target.userData.nc=true;
const _auX=new THREE.Vector3(),_auY=new THREE.Vector3(),_auZ=new THREE.Vector3(),_auP=new THREE.Vector3();
function aulBayangan(){_auZ.copy(sun.position).sub(sun.target.position).normalize();_auX.set(0,1,0).cross(_auZ).normalize();_auY.copy(_auZ).cross(_auX);
 // pusat petak: di antara pemain dan arah pandang, digeser per titik peta supaya tepinya tidak bergetar
 cam.getWorldDirection(_auP);const j=Math.min(11,cam.position.distanceTo(pl.position)+4);_auP.multiplyScalar(j).add(cam.position);const s=28/2048,a=Math.round(_auP.dot(_auX)/s)*s,b=Math.round(_auP.dot(_auY)/s)*s,c=_auP.dot(_auZ);
 AUD.target.position.set(0,0,0).addScaledVector(_auX,a).addScaledVector(_auY,b).addScaledVector(_auZ,c);AUD.position.copy(AUD.target.position).addScaledVector(_auZ,130);AUD.target.updateMatrixWorld();AUD.updateMatrixWorld();
 AUL.sb=(AUL.sb||0)+1;sun.shadow.autoUpdate=false;if(AUL.sb%3===1)sun.shadow.needsUpdate=true}

/* ---------- pemrosesan akhir ---------- */
const AUP={w:0,h:0,s:null,k:null,q:null};
function aulPasca(){if(AUP.s)return;AUP.s=new THREE.Scene();AUP.k=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));AUP.q=new THREE.Mesh(g);AUP.q.frustumCulled=false;AUP.s.add(AUP.q);
 const M=(f,u)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 q;void main(){q=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 q;'+f,depthTest:false,depthWrite:false,blending:THREE.NoBlending}),v=x=>({value:x}),V2=()=>v(new THREE.Vector2());
 const jr='uniform float uA,uB_;float jz(float d){return uA*uB_/(uB_-d*(uB_-uA));}';
 // bayangan sudut: letak tiap titik dihitung dari kedalaman, lalu 12 contoh di sekelilingnya (jari-jari 0,9 m dan 0,25 m)
 AUP.ao=M(`uniform sampler2D d;uniform vec2 p,uT2;${jr}vec3 P(vec2 u){float z=jz(texture2D(d,u).x);return vec3((u*2.-1.)*uT2*z,-z);}
 void main(){float d0=texture2D(d,q).x;if(d0>.99999){gl_FragColor=vec4(1.);return;}vec3 c=P(q);float z=-c.z;if(z>70.){gl_FragColor=vec4(1.);return;}
  vec3 a=P(q+vec2(p.x,0.))-c,b=c-P(q-vec2(p.x,0.)),e=P(q+vec2(0.,p.y))-c,f=c-P(q-vec2(0.,p.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(e.z)<abs(f.z)?e:f));
  float r0=fract(52.9829*fract(dot(floor(mod(gl_FragCoord.xy,4.)),vec2(.06711056,.00583715))))*6.2832,o=0.,o2=0.;vec2 rs=.5/(uT2*z);float R=.9;
  for(int i=0;i<12;i++){float k=(float(i)+.6)/12.,w=float(i)*2.39996+r0;vec2 s=vec2(cos(w),sin(w))*k*k*R*rs;s=clamp(s,-.16,.16);vec3 v=P(q+s)-c;float l=dot(v,v),m=max(0.,dot(v,n)-.012-z*.0009);o+=m/(l+.02)*(1.-smoothstep(R*R*.5,R*R*1.6,l))*sqrt(l+.0001);}
  float ao=clamp(1.-o*.115,0.,1.);ao=mix(ao,1.,smoothstep(28.,70.,z));gl_FragColor=vec4(ao,0.,0.,1.);}`,{d:v(null),p:V2(),uT2:V2(),uA:v(.1),uB_:v(1000)});
 AUP.ab=M(`uniform sampler2D x,d;uniform vec2 p;${jr}void main(){float z=jz(texture2D(d,q).x),s=0.,w=0.;for(int j=-2;j<2;j++)for(int i=-2;i<2;i++){vec2 u=q+(vec2(float(i),float(j))+.5)*p;float k=1./(.02+abs(jz(texture2D(d,u).x)-z)/z*6.);s+=texture2D(x,u).r*k;w+=k;}gl_FragColor=vec4(s/w,0.,0.,1.);}`,{x:v(null),d:v(null),p:V2(),uA:v(.1),uB_:v(1000)});
 // pendar: hanya bagian yang lebih terang dari 1
 AUP.b0=M(`uniform sampler2D x;uniform vec2 p;uniform float uAm;vec3 f(vec2 u){vec3 c=min(texture2D(x,u).rgb,vec3(6.));float m=max(c.r,max(c.g,c.b)),k=max(0.,m-uAm);return c*(k/(m+.001))*(1./(1.+m*.35));}void main(){gl_FragColor=vec4((f(q+p)+f(q-p)+f(q+vec2(p.x,-p.y))+f(q+vec2(-p.x,p.y)))*.25,1.);}`,{x:v(null),p:V2(),uAm:v(1.06)});
 AUP.b1=M(`uniform sampler2D x;uniform vec2 p;void main(){vec3 c=texture2D(x,q).rgb*.25;c+=(texture2D(x,q+p*vec2(1.,0.)).rgb+texture2D(x,q-p*vec2(1.,0.)).rgb+texture2D(x,q+p*vec2(0.,1.)).rgb+texture2D(x,q-p*vec2(0.,1.)).rgb)*.125;c+=(texture2D(x,q+p).rgb+texture2D(x,q-p).rgb+texture2D(x,q+p*vec2(1.,-1.)).rgb+texture2D(x,q-p*vec2(1.,-1.)).rgb)*.0625;gl_FragColor=vec4(c,1.);}`,{x:v(null),p:V2()});
 AUP.b2=M(`uniform sampler2D x,y;uniform vec2 p;uniform float k;void main(){vec3 c=vec3(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){float w=(i==0?2.:1.)*(j==0?2.:1.)/16.;c+=texture2D(x,q+vec2(float(i),float(j))*p).rgb*w;}gl_FragColor=vec4(texture2D(y,q).rgb+c*k,1.);}`,{x:v(null),y:v(null),p:V2(),k:v(1)});
 // akhir: bayangan sudut, pendar, ketajaman ringan, lalu warna: bayangan sedikit sejuk, cahaya sedikit hangat, warna pucat dihidupkan
 AUP.f=M(`uniform sampler2D x,a,b,d;uniform vec2 p;uniform float uAo,uPe;${jr}void main(){vec3 c=texture2D(x,q).rgb;vec3 n=min(texture2D(x,q+vec2(p.x,0.)).rgb,1.2)+min(texture2D(x,q-vec2(p.x,0.)).rgb,1.2)+min(texture2D(x,q+vec2(0.,p.y)).rgb,1.2)+min(texture2D(x,q-vec2(0.,p.y)).rgb,1.2);vec3 tj=(min(c,1.2)-n*.25)*.32;c+=clamp(tj,-.045,.045);
  c=max(c,vec3(0.));float l0=dot(c,vec3(.3,.55,.15));float o=mix(1.,texture2D(a,q).r,uAo);o=mix(o,1.,smoothstep(.75,1.15,l0)*.6);c*=mix(vec3(pow(o,.62)),vec3(1.),0.)*mix(vec3(1.),vec3(1.02,1.,.97),1.-o);
  c+=texture2D(b,q).rgb*uPe;c=mix(c,.80+.22*(1.-exp(-(c-.80)/.22)),step(vec3(.80),c));
  c*=1.05;vec3 s=c*c*(3.-2.*c);c=mix(c,s,.16);float l=dot(c,vec3(.3,.59,.11)),st=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));c=mix(vec3(l),c,1.+.13*(1.-smoothstep(.15,.75,st)));
  c+=mix(vec3(-.010,-.001,.014),vec3(.012,.004,-.012),smoothstep(.15,.75,l))*(1.-abs(l-.45));vec2 e=q-.5;c*=1.-.32*dot(e,e);
  c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;gl_FragColor=vec4(clamp(c,0.,1.),1.);}`,{x:v(null),a:v(null),b:v(null),d:v(null),p:V2(),uAo:v(1),uPe:v(.85),uA:v(.1),uB_:v(1000)})}
function aulTarget(w,h){if(AUP.w===w&&AUP.h===h&&AUP.lv===AUL.q)return;aulBuang();AUP.w=w;AUP.h=h;AUP.lv=AUL.q;const hf=R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'),ty=AUL.t8||!hf?THREE.UnsignedByteType:THREE.HalfFloatType,o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,type:ty,stencilBuffer:false};AUP.b0.uniforms.uAm.value=ty===THREE.HalfFloatType?1.06:.97;
 const g=AUP.g=AUL.tanpaMS?new THREE.WebGLRenderTarget(w,h,o):new THREE.WebGLMultisampleRenderTarget(w,h,o);if(g.samples)g.samples=AUL.q>1?2:4;g.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);g.depthTexture.minFilter=g.depthTexture.magFilter=THREE.NearestFilter;
 const T=(a,b,t)=>new THREE.WebGLRenderTarget(Math.max(2,a|0),Math.max(2,b|0),{depthBuffer:false,stencilBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,type:t||ty});AUP.a1=T(w/2,h/2,THREE.UnsignedByteType);AUP.a2=T(w/2,h/2,THREE.UnsignedByteType);AUP.D=[2,4,8,16,32].map(k=>T(w/k,h/k));AUP.U=[2,4,8,16].map(k=>T(w/k,h/k));AUP.cek=false}
function aulBuang(){[AUP.g,AUP.a1,AUP.a2,...(AUP.D||[]),...(AUP.U||[])].forEach(t=>{if(t){t.depthTexture&&t.depthTexture.dispose();t.dispose()}});AUP.g=null;AUP.D=AUP.U=null;AUP.w=0}
const _auS=new THREE.Vector2();
function aulGambar(f){R.getDrawingBufferSize(_auS);aulPasca();aulTarget(_auS.x,_auS.y);const g=AUP.g,ac=R.autoClear,sa=R.shadowMap.autoUpdate,P=(m,t)=>{AUP.q.material=m;R.setRenderTarget(t);f.call(R,AUP.s,AUP.k)};
 try{R.setRenderTarget(g);
  if(!AUP.cek){const gl=R.getContext();AUP.cek=true;if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){R.setRenderTarget(null);aulBuang();if(!AUL.t8)AUL.t8=true;else if(!AUL.tanpaMS)AUL.tanpaMS=true;else AUL.rusak=true;f.call(R,scene,cam);return}}
  f.call(R,scene,cam);R.setRenderTarget(null)/* menyatukan contoh penghalus tepi */;R.autoClear=false;R.shadowMap.autoUpdate=false;const w=g.width,h=g.height,dt=g.depthTexture,ty=Math.tan(cam.fov*Math.PI/360)/cam.zoom,on=AUL.q<2;
  [AUP.ao,AUP.ab].forEach(m=>{m.uniforms.uA.value=cam.near;m.uniforms.uB_.value=cam.far;m.uniforms.d.value=dt});
  if(on){AUP.ao.uniforms.p.value.set(1/w,1/h);AUP.ao.uniforms.uT2.value.set(ty*cam.aspect,ty);P(AUP.ao,AUP.a1);AUP.ab.uniforms.x.value=AUP.a1.texture;AUP.ab.uniforms.p.value.set(2/w,2/h);P(AUP.ab,AUP.a2)}
  AUP.b0.uniforms.x.value=g.texture;AUP.b0.uniforms.p.value.set(1/w,1/h);P(AUP.b0,AUP.D[0]);for(let i=1;i<5;i++){const s=AUP.D[i-1];AUP.b1.uniforms.x.value=s.texture;AUP.b1.uniforms.p.value.set(1.5/s.width,1.5/s.height);P(AUP.b1,AUP.D[i])}
  let x=AUP.D[4];for(let i=3;i>=0;i--){const u=AUP.b2.uniforms;u.x.value=x.texture;u.y.value=AUP.D[i].texture;u.p.value.set(1/x.width,1/x.height);u.k.value=[.75,.8,.8,.75][i];P(AUP.b2,AUP.U[i]);x=AUP.U[i]}
  const u=AUP.f.uniforms;u.x.value=g.texture;u.a.value=AUP.a2.texture;u.b.value=x.texture;u.p.value.set(1/w,1/h);u.uAo.value=on?1:0;P(AUP.f,null)}
 finally{R.setRenderTarget(null);R.autoClear=ac;R.shadowMap.autoUpdate=sa}}

/* ---------- nyala, padam, dan penjaga kelancaran ---------- */
function aulNyala(){if(AUL.on)return;AUL.on=true;AUL.q=0;AUL.ukT=-4000;AUL.ukN=0;aulSiapTeks();scene.add(AUD,AUD.target);aulAlamPasang();aulPindai();aulTajam()}
function aulPadam(){if(!AUL.on)return;AUL.on=false;scene.remove(AUD,AUD.target);AUD.shadow.map&&AUD.shadow.map.dispose();AUD.shadow.map=null;AUL.B.forEach(f=>f());AUL.B.clear();AUL.L.clear();aulBuang();sun.shadow.autoUpdate=true;aulTajam()}
// ketajaman per tingkat: 0 penuh, 1 lebih kecil sedikit, 2 kecil dan tanpa bayangan sudut
const aulTajam=()=>R.setPixelRatio(Math.min(devicePixelRatio||1,2)*(AUL.on?[1,.8,.64][AUL.q]:1));
function aulJaga(){const n=performance.now(),d=n-AUL.ukL;AUL.ukL=n;if(!playing||d>600||document.hidden)return;if((AUL.ukT+=d)<0)return;AUL.ukN++;if(AUL.ukT<3500)return;const fps=AUL.ukN*1000/AUL.ukT;AUL.ukT=AUL.ukN=0;if(fps>=27)return;
 if(AUL.q<2){AUL.q++;AUL.ukT=-1500;aulTajam();if(AUL.q===1)toast('Ultra diringankan sedikit','Gambarnya tersendat, jadi ketajamannya diturunkan supaya tetap lancar.');return}
 GFX.u=0;simpanGfx();aulPadam();terapGfx();toast('Kembali ke mode Tinggi','Ultra terlalu berat untuk perangkat ini. Bisa dicoba lagi di menu Pengaturan.')}
function aulTick(dt){const m=aulMau();if(m!==AUL.on)m?aulNyala():aulPadam();if(!AUL.on)return;AUL.u.uHz.value.copy(scene.fog.color);if((AUL.t-=dt)<0){AUL.t=.6;aulPindai();
  // shader ditolak kartu grafis: kembali ke Tinggi daripada makhluknya tidak tergambar
  if(R.info.programs.some(p=>p.diagnostics&&!p.diagnostics.runnable&&/ultra-/.test(p.cacheKey||''))){AUL.rusak=true;GFX.u=0;simpanGfx();aulPadam();terapGfx();return toast('Kembali ke mode Tinggi','Perangkat ini belum bisa menampilkan Ultra.')}}
 let k=2;for(const o of AUL.L){if(!o.geometry.attributes.aU){aulPilah(o.geometry);if(!--k)break}}aulJaga()}
{const f=rpgTickF;rpgTickF=function(dt,t,p,...a){f(dt,t,p,...a);aulTick(dt)}}
{const f=R.render;R.render=function(s,c){if(!AUL.on||s!==scene||c!==cam||R.getRenderTarget())return f.call(R,s,c);if(AUL.rusak){aulPadam();return f.call(R,s,c)}try{aulBayangan();aulGambar(f)}catch(e){console.error(e);AUL.rusak=true;aulPadam();f.call(R,s,c)}}}
// kartu grafis kehabisan memori saat Ultra: pembukaan berikutnya kembali ke Tinggi
R.domElement.addEventListener('webglcontextlost',()=>{if(AUL.on){GFX.u=0;simpanGfx()}});
Object.assign(window.__wl,{AUL,AUP,AUD,aulPilah,aulPindai,aulNyala,aulPadam});
// Batu Teleport Arga: kristal biru dan pendarnya terlalu terang di Ultra (melewati batas pendar dan tampak putih polos), jadi diredupkan selama Ultra menyala
{const n=aulNyala,p=aulPadam;let s=null;const T=()=>TP.find(t=>t.id==='arga');
 aulNyala=function(){const w=AUL.on;n();const t=T();if(!w&&AUL.on&&t&&t.c&&!s){const m=t.c.material;s=[m.emissive.getHex(),m.specular.getHex(),t.gl?t.gl.material.opacity:0];m.emissive.multiplyScalar(.3);m.specular.setHex(0x3a5a70);if(t.gl)t.gl.material.opacity=s[2]*.3}};
 aulPadam=function(){const w=AUL.on;p();const t=T();if(w&&!AUL.on&&t&&t.c&&s){const m=t.c.material;m.emissive.setHex(s[0]);m.specular.setHex(s[1]);if(t.gl)t.gl.material.opacity=s[2];s=null}}}
