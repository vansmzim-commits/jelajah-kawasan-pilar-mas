/* =====================================================================
   BAHAN PANTAI v2.57 — tekstur dan alat bentuk untuk pantai.js dan wahana air.
     tataM.kayuP  serat kayu (searah sisi terpanjang)   tataM.kainP  kain tenun dua sisi
     tataM.ijukP  atap ijuk                              tataM.papanP papan bercat (dinding menara)
     tataM.pasirP istana pasir                           tataM.kulitP batang kelapa
   susunP() = susunA() yang otomatis memakai serat kayu untuk warna kayu.
   ===================================================================== */
Object.assign(tataM,(()=>{const ul=(w,h,f)=>{const t=cv(w,h,f);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t};
 const kayu=ul(512,256,(g,w,h)=>{const r=ACAK(137);g.fillStyle='#dedad2';g.fillRect(0,0,w,h);
  for(let i=0;i<210;i++){const y=r()*h,a=2+r()*5,f=r()*6.28,k=r(),n=1+(r()*2|0);g.strokeStyle=k<.55?`rgba(84,58,34,${.08+r()*.22})`:`rgba(255,250,238,${.1+r()*.3})`;g.lineWidth=.6+r()*2.2;for(const d of[-h,0,h]){g.beginPath();for(let x=0;x<=w;x+=16){const v=y+d+a*Math.sin(x/w*6.2832*n+f)+1.4*Math.sin(x/w*18.85+f*3);x?g.lineTo(x,v):g.moveTo(x,v)}g.stroke()}}
  for(let i=0;i<7;i++){const x=30+r()*(w-60),y=20+r()*(h-40);for(let j=6;j>0;j--){g.strokeStyle=`rgba(74,46,24,${.12+.07*(6-j)})`;g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,j*4.2,j*1.9,0,0,7);g.stroke()}g.fillStyle='rgba(58,34,18,.75)';g.beginPath();g.ellipse(x,y,4.5,2.4,0,0,7);g.fill()}
  for(let i=0;i<26;i++){g.fillStyle=`rgba(52,34,20,${.18+r()*.25})`;g.fillRect(r()*w,r()*h,20+r()*90,1)}});
 const kain=ul(128,128,(g,w,h)=>{g.fillStyle='#f4f4f2';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){const v=(x/4+y/4)%2;g.fillStyle=v?'rgba(255,255,255,.75)':'rgba(120,120,126,.20)';g.fillRect(x,y,4,4);g.fillStyle='rgba(90,90,98,.14)';v?g.fillRect(x,y+3,4,1):g.fillRect(x+3,y,1,4)}});
 const ijuk=ul(256,256,(g,w,h)=>{const r=ACAK(151);g.fillStyle='#b9ab93';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const x=r()*w,y=r()*h,l=30+r()*80,k=r();g.strokeStyle=k<.45?`rgba(62,42,24,${.2+r()*.4})`:k<.8?`rgba(240,222,180,${.25+r()*.4})`:`rgba(150,112,66,${.3+r()*.4})`;g.lineWidth=.8+r()*1.5;const d=(r()-.5)*12;for(const e of[-h,0]){g.beginPath();g.moveTo(x,y+e);g.lineTo(x+d,y+e+l);g.stroke()}}
  for(let j=0;j<4;j++){const q=g.createLinearGradient(0,j*64,0,j*64+64);q.addColorStop(0,'rgba(40,24,12,.55)');q.addColorStop(.3,'rgba(40,24,12,0)');q.addColorStop(1,'rgba(255,240,205,.16)');g.fillStyle=q;g.fillRect(0,j*64,w,64)}});
 const papan=ul(256,256,(g,w,h)=>{const r=ACAK(163);for(let j=0;j<8;j++){const v=232+r()*20|0;g.fillStyle=`rgb(${v},${v},${v-3})`;g.fillRect(0,j*32,w,32);for(let i=0;i<16;i++){g.fillStyle=`rgba(90,84,74,${.03+r()*.07})`;g.fillRect(r()*w,j*32+4+r()*26,30+r()*120,1)}g.fillStyle='rgba(40,40,44,.42)';g.fillRect(0,j*32,w,2.5);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(0,j*32+3,w,1.5);const x=r()*w;g.fillStyle='rgba(40,40,44,.35)';g.fillRect(x,j*32,1.8,32);for(const d of[-6,6]){g.beginPath();g.arc(x+d,j*32+9,1.3,0,7);g.arc(x+d,j*32+25,1.3,0,7);g.fill()}}});
 const pasir=ul(256,256,(g,w,h)=>{const r=ACAK(173);g.fillStyle='#e9e4da';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=r();g.fillStyle=v<.45?'rgba(120,92,54,.32)':v<.9?'rgba(255,255,246,.55)':'rgba(70,52,32,.4)';g.fillRect(r()*w,r()*h,1.6,1.6)}for(let j=0;j<h;j+=16){g.fillStyle='rgba(110,84,48,.13)';g.fillRect(0,j,w,2)}});
 const kulit=ul(128,256,(g,w,h)=>{const r=ACAK(181);g.fillStyle='#cfc6b8';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){g.fillStyle=r()<.5?`rgba(66,50,34,${.1+r()*.22})`:`rgba(255,250,238,${.1+r()*.25})`;g.fillRect(r()*w,r()*h,1+r()*1.6,6+r()*26)}for(let j=0;j<8;j++){const y=j*32+r()*5;g.strokeStyle='rgba(48,34,22,.62)';g.lineWidth=3;g.beginPath();for(let x=0;x<=w;x+=8){const v=y+2.6*Math.sin(x/w*6.2832+j);x?g.lineTo(x,v):g.moveTo(x,v)}g.stroke();g.strokeStyle='rgba(255,250,236,.55)';g.lineWidth=2;g.beginPath();for(let x=0;x<=w;x+=8){const v=y+3.4+2.6*Math.sin(x/w*6.2832+j);x?g.lineTo(x,v):g.moveTo(x,v)}g.stroke()}});
 const L=(map,o={})=>new THREE.MeshLambertMaterial(Object.assign({vertexColors:true,map},o)),D={side:THREE.DoubleSide};
 return{kayuP:L(kayu,{color:new THREE.Color(1.22,1.2,1.16),emissive:0x14100c}),kainP:L(kain,{...D,emissive:0x1a1a1a,emissiveMap:kain}),ijukP:L(ijuk,{...D,color:new THREE.Color(1.35,1.35,1.32)}),papanP:L(papan),pasirP:L(pasir,{color:new THREE.Color(1.3,1.3,1.3),emissive:0x1c160c}),kulitP:L(kulit)}})());
Object.assign(SKA,{papanP:1.5,pasirP:1.1});

// kotak bersudut bulat (bantal, kasur, pelampung); ukuran diatur lewat skala
const _ptB=(()=>{const g=new THREE.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,v=new THREE.Vector3(),c=new THREE.Vector3(),tp=(q,b)=>Math.abs(q)<.4?Math.sign(q)*b:q;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.set(tp(v.x,.32),tp(v.y,.12),tp(v.z,.32));c.set(Math.max(-.32,Math.min(.32,v.x)),Math.max(-.12,Math.min(.12,v.y)),Math.max(-.32,Math.min(.32,v.z)));v.sub(c);const k=[.18,.38,.18],l=Math.hypot(v.x/k[0],v.y/k[1],v.z/k[2])||1;p.setXYZ(i,c.x+v.x/l,c.y+v.y/l,c.z+v.z/l)}g.computeVertexNormals();return g.toNonIndexed()})();
const _ptK=new THREE.SphereGeometry(1,12,8).toNonIndexed(),_ptKr=new THREE.SphereGeometry(1,7,5).toNonIndexed();// _ptKr: untuk benda kecil yang jumlahnya ratusan
const kayuKah=(()=>{const c=new THREE.Color(),h={h:0,s:0,l:0},M=new Map();return w=>{if(M.has(w))return M.get(w);c.set(w).getHSL(h);const r=h.h>.04&&h.h<.125&&h.s>.28&&h.s<.63&&h.l>.17&&h.l<.665;M.set(w,r);return r}})();
/* o.pasir: warna pasir memakai butir pasir (istana pasir) */
function susunP(x,z,ry=0,o={}){const K=susunA(x,z,ry,...(o.bayang===undefined?[]:[o.bayang])),g0=K.geo,L=K.L;let n=0;
 K.geo=(k,g,col,px,py,pz,sx=1,sy=1,sz=1,...a)=>{let q=k;if(k==='polos')q=o.pasir&&/^(d9bd86|c9aa70)$/.test(col.toString(16))?'pasirP':kayuKah(col)?'kayuP':k;
  if(g.index)g=g.toNonIndexed();const i0=L[q]?L[q].p.length/3:0;g0(q,g,col,px,py,pz,sx,sy,sz,...a);
  if(q==='kayuP'){// serat mengikuti sisi terpanjang; tiap batang mengambil bagian tekstur yang berbeda
   const P=g.attributes.position,t=L[q].t,b=Math.max(sx,sy,sz),e=sy===b?1:sx===b?0:2,f=g===_tb||P.count===36,uo=(n*.377)%1,vo=(n++*.619)%1;for(let i=0;i<P.count;i++){const l=[P.getX(i)*sx,P.getY(i)*sy,P.getZ(i)*sz],u=l[e];let v=f?l[(e+1)%3]+l[(e+2)%3]:Math.atan2(l[(e+1)%3],l[(e+2)%3])*(sx+sz)*.5;t[(i0+i)*2]=u/2.4+uo;t[(i0+i)*2+1]=v/1.1+vo}}
  else if((q==='kainP'||q==='kulitP'||q==='ijukP')&&g.attributes.uv){const U=g.attributes.uv,t=L[q].t;for(let i=0;i<U.count;i++){t[(i0+i)*2]=U.getX(i)*(o.u||1);t[(i0+i)*2+1]=U.getY(i)*(o.v||1)}}
  return K};
 K.C=(px,py,pz,r0,r1,h,col,m=12,k='polos')=>{const key=m+'_'+(r0/r1).toFixed(3);return K.geo(k,_tc[key]||(_tc[key]=new THREE.CylinderGeometry(r0/r1,1,1,m).toNonIndexed()),col,px,py,pz,r1,h,r1)};
 K.B=(px,py,pz,sx,sy,sz,col,r2=0,rx=0,rz=0)=>K.geo('polos',_tb,col,px,py,pz,sx,sy,sz,rx,r2,rz);
 K.bola=(px,py,pz,a,b,d,col)=>K.geo('polos',_ts,col,px,py,pz,a,b,d,0,px*7+pz);
 const m0=K.muka;K.muka=(k,p,col,sk)=>{if((k==='polos')&&kayuKah(col))return m0('kayuP',p,col,1.3);return m0(k,p,col,sk)};
 return K}
// permukaan halus dari rumus f(u,v) -> [x,y,z]; uv = [u*U, v*V]
function ptKulit(f,n,m,U=1,V=1){const P=[],T=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){P.push(...f(i/n,j/m));T.push(i/n*U,j/m*V)}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j;I.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));g.setIndex(I);g.computeVertexNormals();return g.toNonIndexed()}

/* ---------- riak, renda buih, dan derau: satu tekstur 256 untuk laut dan pasir basah ----------
   r,g = arah riak · b = renda buih (0 di benang buih, besar di lubangnya) · a = derau halus */
const ptRiak=()=>{const N=256,r=ACAK(29),H=new Float32Array(N*N),D=new Uint8Array(N*N*4);
 for(const[n,a]of[[4,1],[8,.55],[16,.3],[32,.16],[64,.07]]){const V=Array.from({length:n*n},r),v=(i,j)=>V[(j%n)*n+i%n],s=q=>q*q*(3-2*q);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*n,w=y/N*n,i=u|0,j=w|0,p=s(u-i),q=s(w-j);H[y*N+x]+=a*((v(i,j)*(1-p)+v(i+1,j)*p)*(1-q)+(v(i,j+1)*(1-p)+v(i+1,j+1)*p)*q)}}
 let lo=1e9,hi=-1e9;for(const v of H){lo=Math.min(lo,v);hi=Math.max(hi,v)}
 // sel acak per petak: jarak ke tepi sel, menyambung di tepi tekstur
 const sel=n=>{const P=Array.from({length:n*n},()=>[r(),r()]);return(x,y)=>{const u=((x/N%1)+1)%1*n,w=((y/N%1)+1)%1*n,i=u|0,j=w|0;let a=9,c=9;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const e=P[((j+q+n)%n)*n+(i+p+n)%n],d=Math.hypot(i+p+e[0]-u,j+q+e[1]-w);if(d<a){c=a;a=d}else if(d<c)c=d}return c-a}},A=sel(6),B=sel(17),h=(x,y)=>H[(y+N)%N*N+(x+N)%N],b=v=>Math.max(0,Math.min(255,v));
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=(y*N+x)*4,q=h(x,y),gx=h(x+2,y)-h(x-2,y),gy=h(x,y+2)-h(x,y-2),wx=x+gx*110+(q-.9)*14,wy=y+gy*110+(q-.9)*14;
  D[o]=b(128+gx*760);D[o+1]=b(128+gy*760);D[o+2]=b(Math.min(A(wx,wy)*430,34+B(wx,wy)*330));D[o+3]=b((q-lo)/(hi-lo)*255)}
 const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t};

/* ---------- laut ----------
   halus = 1 di Normal dan Tinggi; Ringan melewati kilau, awan pantulan, dan buih tengah laut */
const ptAirM=()=>new THREE.ShaderMaterial({uniforms:PNTI.u,transparent:true,depthWrite:false,
 vertexShader:`attribute vec2 aD;uniform float t;varying vec3 vW;varying float vD,vC,vK,vE;varying vec2 vN;
 float om(float D,float z,out float c,out float ekor){float q=.9*sin(z*.017+1.)+.5*sin(z*.041),env=(1.-smoothstep(22.,70.,D))*smoothstep(-1.,9.,D),am=env*(.65+.35*sin(z*.06+t*.05)),f=D*.23+t*.95+q;c=pow(.5+.5*sin(f),4.);
  float h=.7*am*(c-.2)+.1*smoothstep(10.,60.,D)*sin(D*.09+t*.7+z*.02)+.15*(1.-smoothstep(0.,12.,D))*sin(t*.95+q);c*=am;ekor=am*pow(.5+.5*sin(f-1.25),1.6);return h;}
 void main(){vec4 w=modelMatrix*vec4(position,1.);float c,e,k,h=om(aD.x,w.z,c,k),s=(om(aD.x+.7,w.z,e,e)-om(aD.x-.7,w.z,e,e))/1.4;w.y+=h;vW=w.xyz;vD=aD.x;vK=aD.y+h;vC=c;vE=k;vN=vec2(-s,0.);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform sampler2D n;uniform float t,siang,senja,halus;uniform vec3 kabut;varying vec3 vW;varying float vD,vC,vK,vE;varying vec2 vN;
 void main(){if(vK<=0.)discard;vec3 E=cameraPosition-vW;float jr=length(E);vec3 V=E/jr;vec2 p=vW.xz;
  vec4 a=texture2D(n,p*.052+vec2(t*.020,t*.013)),b=texture2D(n,p*.019-vec2(t*.009,-t*.007)),m=texture2D(n,p*.0031+t*.0006);
  float hl=1./(1.+jr*.007);vec2 g=((a.rg+b.rg)-1.004)*(.62*hl+.05)+vN*.9;
  if(halus>.5&&jr<150.){vec2 k=texture2D(n,p*.21+vec2(-t*.05,t*.035)).rg-.502;g+=k*.34*(1.-smoothstep(30.,150.,jr));}
  vec3 N=normalize(vec3(-g.x,1.,-g.y));
  float tr=mix(.10,1.,siang);vec3 cy=mix(vec3(tr*.9,tr*.98,tr*1.08),vec3(1.05,.78,.62)*(tr+.12),senja);
  vec3 air=mix(vec3(.50,.90,.82),vec3(.05,.60,.66),smoothstep(0.,2.4,vK));air=mix(air,vec3(.012,.225,.40),smoothstep(1.8,8.5,vK+(m.a-.5)*3.));air*=cy;
  // cahaya menembus punggung ombak
  air+=vec3(.05,.34,.27)*(vC+.25*max(0.,dot(N.xz,-V.xz)))*cy*(1.-smoothstep(60.,240.,jr));
  // jaring cahaya di dasar yang dangkal: dua lapis berlawanan arah
  float js=(1.-smoothstep(.2,2.8,vK))*smoothstep(.02,.35,vK)*(1.-smoothstep(35.,100.,jr));
  if(js>.01){float k1=1.-smoothstep(.02,.40,texture2D(n,p*.085+a.rg*.09+t*.011).b),k2=1.-smoothstep(.02,.44,texture2D(n,p.yx*.102-a.rg*.08-t*.013).b);air+=js*(k1*k2*.55+(k1+k2)*.05)*vec3(1.,1.,.88)*cy;}
  float f=.03+.74*pow(1.-max(dot(V,N),0.),4.);vec3 R=reflect(-V,N);vec3 lg=mix(kabut*1.02,kabut*vec3(.50,.71,.92),smoothstep(.02,.6,R.y));lg=mix(lg,vec3(1.,.55,.28),senja*.55*(1.-smoothstep(0.,.5,R.y)));
  if(halus>.5){float aw=texture2D(n,R.xz/(R.y+.22)*.09+t*.0012).a;lg=mix(lg,kabut*.25+vec3(.80)*cy,smoothstep(.50,.72,aw)*.45);}
  vec3 c=mix(air,lg,f);
  vec3 L=normalize(vec3(-.86,mix(.46,.10,senja),.22)),H=normalize(V+L);float sp=pow(max(dot(N,H),0.),mix(260.,90.,senja));
  // kerlip matahari: titik-titik kecil yang berganti
  if(halus>.5&&jr<420.){vec4 k=texture2D(n,p*.33+vec2(t*.07,-t*.05));vec3 N2=normalize(vec3(-g.x-(k.r-.5)*.9,1.,-g.y-(k.g-.5)*.9));sp+=.7*pow(max(dot(N2,H),0.),520.)*(1.-smoothstep(200.,420.,jr));}
  c+=sp*mix(vec3(1.,.97,.88),vec3(1.4,.78,.36),senja)*(siang*.9+senja*.7);
  // buih: makin padat jumlahnya, makin rapat rendanya; memudar jadi benang lalu hilang
  vec2 w=a.rg*.055;float l1=texture2D(n,p*.118+w+vec2(t*.016,0.)).b,l2=texture2D(n,p*.31-w*1.4).b,ra=.10+mix(l1,l2,.38)*1.15+(b.a-.5)*.45;
  float bs=smoothstep(.38,.66,vC),pd=max(bs*(.62+.34*smoothstep(.35,.65,b.a)),vE*.50*(1.-smoothstep(30.,58.,vD)));
  pd=max(pd,(1.-smoothstep(.0,.30,vK))*.66);pd=max(pd,(1.-smoothstep(3.,20.,vD))*.20);
  if(halus>.5){float bk=smoothstep(.7,.92,texture2D(n,p*vec2(.052,.021)+vec2(t*.013,t*.004)).a)*smoothstep(.5,.72,texture2D(n,p*.0047+vec2(t*.002,0.)).a);pd=max(pd,bk*(.35+.65*texture2D(n,p*.21).b)*.42*smoothstep(60.,130.,vD));}
  float bu=smoothstep(ra-.06,ra+.20,pd)*min(1.,pd*1.8);bu=max(bu,(1.-smoothstep(0.,.035,vK))*.92);bu*=1.-smoothstep(260.,640.,jr);
  float gl=.90+.16*l2+.22*dot(N.xz,vec2(-.8,.3));vec3 cb=mix(vec3(tr),vec3(1.05,.82,.70)*(tr+.10),senja);c=mix(c,gl*cb,clamp(bu,0.,1.)*.96);
  float al=mix(.10,.985,smoothstep(0.,2.5,vK));al=max(max(al,f),bu);
  c=mix(c,kabut,.86*smoothstep(170.,1350.,jr));gl_FragColor=vec4(c,al);}`});

/* ---------- pasir: riak bertekstur, butir berkilau, dan pasir basah yang memantulkan langit ---------- */
const ptPasirT=()=>{const t=cv(1024,1024,(g,w,h)=>{const r=ACAK(43);g.fillStyle='#eedfba';g.fillRect(0,0,w,h);
  const S=(n,s0,s1,f)=>{for(let i=0;i<n;i++){const x=r()*w,y=r()*h,s=s0+r()*(s1-s0),[k,a]=f();for(const e of[-w,0,w])for(const o of[-h,0,h]){if(x+e<-s||x+e>w+s||y+o<-s||y+o>h+s)continue;const q=g.createRadialGradient(x+e,y+o,0,x+e,y+o,s);q.addColorStop(0,`rgba(${k},${a})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(x+e-s,y+o-s,s*2,s*2)}}};
  S(70,50,170,()=>[r()>.5?'255,249,224':'200,168,114',.05+r()*.11]);
  // riak angin pendek yang putus-putus dan bercabang, bukan garis penuh
  for(let i=0;i<300;i++){const x=r()*w,y=r()*h,l=110+r()*260,a=.05+r()*.10,f=r()*6.28,b=7+r()*11;for(const ex of[-w,0,w])for(const ey of[-h,0,h]){if(x+ex+l<0||x+ex>w||y+ey<-20||y+ey>h+20)continue;for(const[d,k]of[[0,`156,122,76`],[5.4,`255,251,232`]]){for(let j=0;j<8;j++){const u=j/8,v=(j+1)/8,z=q=>y+ey+d+b*Math.sin(q*5+f)+2*Math.sin(q*13+f*2);g.strokeStyle=`rgba(${k},${a*(d?1.35:1)*Math.sin((u+.06)*Math.PI)})`;g.lineWidth=5;g.beginPath();g.moveTo(x+ex+u*l,z(u));g.lineTo(x+ex+v*l,z(v));g.stroke()}}}}
  // cekungan kecil bekas pijakan lama
  S(150,7,17,()=>['124,94,54',.10+r()*.14]);
  for(let i=0;i<30000;i++){const v=r();g.fillStyle=v<.4?'rgba(146,112,66,.34)':v<.86?'rgba(255,251,234,.5)':v<.97?'rgba(88,68,46,.4)':'rgba(214,140,110,.6)';const s=.9+r()*1.1;g.fillRect(r()*w,r()*h,s,s)}
  for(let i=0;i<120;i++){const x=r()*w,y=r()*h,s=1.6+r()*2.4;g.fillStyle='rgba(90,66,40,.35)';g.beginPath();g.ellipse(x+1.2,y+1.4,s,s*.7,r()*3,0,7);g.fill();g.fillStyle=['#fff8ea','#d9c5a6','#c9a98a','#f0d3c0'][i%4];g.beginPath();g.ellipse(x,y,s,s*.7,r()*3,0,7);g.fill()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t};
const ptPasirM=()=>{const m=new THREE.MeshLambertMaterial({map:ptPasirT(),vertexColors:true});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:PNTI.u.t,uN:PNTI.u.n,uK:PNTI.u.kabut,uSe:PNTI.u.senja,uSi:PNTI.u.siang,uH:PNTI.u.halus});
  s.vertexShader='varying vec3 vPw;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPw=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader='varying vec3 vPw;uniform sampler2D uN;uniform float uT,uSe,uSi,uH;uniform vec3 uK;float ptBasah,ptKilap;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   {vec2 q=vPw.xz;float jr=distance(cameraPosition,vPw),dk=1.-smoothstep(10.,55.,jr);
   diffuseColor.rgb*=mix(vec3(1.),texture2D(map,q.yx*.047+.31).rgb/vec3(.925,.868,.72),.6);
   diffuseColor.rgb*=.93+.16*texture2D(uN,q*.0125).a;
   float h=vPw.y+.9,fs=uT*.95+.9*sin(q.y*.017+1.)+.5*sin(q.y*.041),ps=mod(fs-1.5708,6.28318),ra=(texture2D(uN,q*.045).a-.5)*.05;
   // ombak yang baru surut meninggalkan lapisan air tipis: batasnya turun perlahan sesudah puncak
   float lv=max(.15*sin(fs),.15*(1.-ps/4.2))+ra;ptBasah=1.-smoothstep(.13,.27,h+ra);ptKilap=(1.-smoothstep(lv-.05,lv+.012,h))*ptBasah;
   if(uH>.5){float e=.0032,d=texture2D(map,vUv+vec2(e,-e*.7)).g-texture2D(map,vUv-vec2(e,-e*.7)).g;diffuseColor.rgb*=1.+d*1.9*dk*(1.-ptBasah*.75);
    if(jr<16.){vec2 c=floor(q*64.);float k=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);k=step(.9955,k)*step(.55,sin(k*9e3+cameraPosition.x*2.1+cameraPosition.z*1.7+cameraPosition.y*3.));diffuseColor.rgb+=k*.55*uSi*(1.-ptBasah)*(1.-jr/16.);}}
   diffuseColor.rgb*=mix(vec3(.80,.95,.93),mix(vec3(1.),vec3(.76,.70,.65),ptBasah),smoothstep(-.42,-.04,h));ptKilap*=smoothstep(-.20,-.08,h);ptBasah*=smoothstep(-.20,-.08,h);
   // sisa buih di garis tertinggi
   float bk=1.-smoothstep(.0,.020,abs(h-.158-ra)),rn=1.-smoothstep(.12,.42,texture2D(uN,q*.16).b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),bk*rn*.5*(1.-smoothstep(40.,110.,jr)));}`)
  .replace('#include <fog_fragment>',`{vec3 V=normalize(cameraPosition-vPw);float f=.05+.80*pow(1.-max(V.y,0.),2.6);vec3 lg=mix(uK,uK*vec3(.62,.80,.97),V.y);lg=mix(lg,vec3(1.,.58,.32),uSe*.55);gl_FragColor.rgb=mix(gl_FragColor.rgb,lg,f*(ptBasah*.16+ptKilap*(.34+.30*texture2D(uN,vPw.xz*.03).a)));
   vec3 H=normalize(V+normalize(vec3(-.86,mix(.46,.10,uSe),.22)));gl_FragColor.rgb+=ptKilap*pow(max(H.y,0.),mix(140.,46.,uSe))*mix(vec3(.9,.88,.8),vec3(1.,.55,.25),uSe)*(uSi*.6+uSe*.6);}
   #include <fog_fragment>`)};return m};

/* ---------- payung kain: panel melengkung di antara rusuk, rumbai bergelombang ---------- */
const PTPY=(()=>{const N=10,R=1.95,Y=r=>2.95-.62*Math.pow(r/R,1.7),A=[[],[]];for(let j=0;j<N;j++){const a0=j/N*6.2832,da=6.2832/N,tepi=v=>1-.045*Math.sin(v*Math.PI);
  A[j%2].push(ptKulit((u,v)=>{const r=.03+u*(R-.03)*tepi(v),a=a0+v*da;return[Math.cos(a)*r,Y(r)-.09*Math.sin(v*Math.PI)*u,Math.sin(a)*r]},6,5,5,3));
  A[j%2].push(ptKulit((u,v)=>{const r=R*tepi(v)+.02*u,a=a0+v*da;return[Math.cos(a)*r,Y(R)-.09*Math.sin(v*Math.PI)-u*(.13+.07*Math.abs(Math.sin(v*Math.PI*3))),Math.sin(a)*r]},1,9,1,3))}
 const S=G=>{const P=[],M=[],U=[];G.forEach(g=>{P.push(...g.attributes.position.array);M.push(...g.attributes.normal.array.map((v,i)=>v));U.push(...g.attributes.uv.array)});for(let i=0;i<M.length;i+=3)if(M[i+1]<0&&Math.abs(M[i+1])>.3){M[i]*=-1;M[i+1]*=-1;M[i+2]*=-1}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(M,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return g};return[S(A[0]),S(A[1])]})();
