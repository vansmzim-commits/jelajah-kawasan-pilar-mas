/* =====================================================================
   ALAM ARGA v2.93 — air laguna, langit, cahaya, batu, tanaman, pasir, rumput, dan air terjun Teluk Seribu Menara.
   Dimuat sesudah ..._xb_wl_arga.js. Berkas itu tetap memegang letak, warga, cerita, dan rumah; di sini hanya rupa alamnya:
   agLaut, agMenara, agKelapa, dan ARGA.o.pulauRupa/hias/kubah diganti, algAwang dan algJatuh dipanggil dari agAwang.
     ALG.u        uniform bersama: t jam, uB tekstur teluk, uL arah matahari, uH rincian 2 = Tinggi, 1 = Normal, 0 = Ringan
     tekstur teluk (ALG.u.uB, 640 x 640 m, dihitung sekali sesudah wilayah dibangun):
                  r jarak ke garis air pulau, g jarak ke menara, b bayangan menara di air, a bayangan Pulau Awang
     tataM.agbatu batu kapur (retak, noda air, lumut di sisi atas)   tataM.agdaun  semua daun, satu gambar 1024 (ALGD)
     tataM.agtanah rumput, jalan setapak, pasir, dan pasir basah      algAirM       air; KOLAM = kolam kecil
   Semua daun adalah lembaran bergambar, bukan bola, jadi segitiganya jauh lebih sedikit daripada sebelumnya.
   ===================================================================== */
const ALG={L:640,hl:[],menara:[],T:new THREE.Vector3(.50,.62,-.60).normalize(),siap:false,
 u:{t:{value:0},uB:{value:null},uL:{value:null},uH:{value:1},uC:{value:new THREE.Vector2()},n:PNTI.u.n,uD:{value:null},uK:{value:new THREE.Color(0xc6dfe8)},uF:{value:new THREE.Vector2(140,620)}}};
ALG.u.uI={value:AGI.map(q=>new THREE.Vector3(...q))};ALG.u.uL.value=ALG.T;ALG.u.uC.value.set(ARGA.c[0],ARGA.c[1]);
// HP (layar sentuh) memakai rupa alam ringan secara otomatis, kecuali pemain sendiri sudah memilih mutu grafik di Pengaturan
const algHP=(()=>{const hp=typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches;let w=0,v=false;return()=>{if(!hp)return false;const n=performance.now();if(n-w>2000){w=n;try{const s=JSON.parse(localStorage.getItem('pilarmas-grafik'))||{};v=s.g===undefined&&s.r===undefined}catch(e){v=true}}return v}})();
const algRingan=()=>!!(GFX.r||HEMAT||algHP());
// garis pantai berlekuk: tambahan di luar jari-jari pulau. Bagian yang bisa diinjak (d < r) tidak berubah
const algLekuk=(i,a)=>1.9+1.1*Math.sin(2*a+i*1.7)+.8*Math.sin(5*a+i*2.9);

/* ---------- derau batu dan tanah: r terang batu, g tinggi (retak dan lubang), b gurat, a derau halus ---------- */
function algDerau(N){const r=ACAK(97),D=new Uint8Array(N*N*4),akt=(n,am,H)=>{const V=Array.from({length:n*n},r),s=q=>q*q*(3-2*q);for(let y=0;y<N;y++){const w=y/N*n,j=w|0,q=s(w-j),a=j*n,b=(j+1)%n*n;for(let x=0;x<N;x++){const u=x/N*n,i=u|0,p=s(u-i),k=(i+1)%n;H[y*N+x]+=am*((V[a+i]*(1-p)+V[a+k]*p)*(1-q)+(V[b+i]*(1-p)+V[b+k]*p)*q)}}};
 const A=new Float32Array(N*N),B=new Float32Array(N*N),C=new Float32Array(N*N);[[4,1],[8,.6],[16,.36],[32,.22],[64,.14],[128,.09]].forEach(([n,a])=>akt(n,a,A));[[6,1],[12,.6],[24,.4],[48,.28]].forEach(([n,a])=>akt(n,a,B));[[32,1],[64,.8],[128,.7]].forEach(([n,a])=>akt(n,a,C));
 // retak: punggung derau (dekat nilai tengah = celah)
 for(let i=0;i<N*N;i++){const a=A[i]/2.41,b=B[i]/2.28,c=C[i]/2.5,rt=Math.min(1,Math.abs(b-.5)*13),r2=Math.min(1,Math.abs(a-.47)*16),lb=c<.36?(.36-c)*3.2:0,h=.25+.45*a+.18*c+.22*rt*(.5+.5*r2)-lb*.7;
  D[i*4]=255*Math.max(0,Math.min(1,.34+.52*a+.22*(c-.5)-.30*(1-rt)*(.35+.65*(1-r2))-lb*.5+.12*b));D[i*4+1]=255*Math.max(0,Math.min(1,h));D[i*4+2]=255*Math.max(0,Math.min(1,(b-.5)*1.7+.5));D[i*4+3]=255*Math.max(0,Math.min(1,(a-.5)*1.9+.5))}
 const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}

/* ---------- gambar daun: satu lembar 1024 x 1024 ----------
   kiri atas rimbun, kanan atas pelepah kelapa (atas) dan daun lebar (bawah), kiri bawah sulur dan paku, kanan bawah semak berbunga
   ALGD.x = [u0,v0,u1,v1]; v dihitung dari bawah. Warnanya abu kehijauan, ronanya dari warna titik */
const ALGD={rimbun:[0,.5,.5,1],pelepah:[.5,.75,1,1],lebar:[.5,.5,1,.75],sulur:[0,0,.25,.5],sulur2:[.25,0,.5,.5],semak:[.5,0,1,.5],isi:[.235,.735,.265,.765]};
const algDaunT=()=>cv(1024,1024,(g,w,h)=>{const r=ACAK(211),q=w/2;g.clearRect(0,0,w,h);g.fillStyle='rgba(96,120,72,.035)';g.fillRect(0,0,w,h);
 const nada=(a,b)=>{const v=a+r()*(b-a);return`rgb(${v*.93|0},${v|0},${v*.72|0})`};
 // selembar daun: pangkal di (x,y), arah a, panjang l, lebar b
 const daun=(x,y,a,l,b,c,urat=1)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.35,-b,l,0);g.quadraticCurveTo(l*.35,b,0,0);g.fill();if(urat){g.fillStyle='rgba(20,34,12,.22)';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.35,b,l,0);g.lineTo(0,0);g.fill();g.strokeStyle='rgba(255,255,220,.35)';g.lineWidth=1.1;g.beginPath();g.moveTo(0,0);g.lineTo(l*.94,0);g.stroke()}g.restore()};
 const potong=(x,y,a,b,f)=>{g.save();g.beginPath();g.rect(x+3,y+3,a-6,b-6);g.clip();g.translate(x,y);f();g.restore()};
 // rimbun: daun dari dalam (gelap) ke luar (terang), tepinya tidak rata
 potong(0,0,q,q,()=>{for(let k=0;k<4;k++)for(let i=0;i<190;i++){const a=r()*6.283,m=q*(.40+.07*Math.sin(a*5+1)+.05*Math.sin(a*9)),d=Math.sqrt(r())*m,x=q/2+Math.cos(a)*d,y=q/2+Math.sin(a)*d;daun(x,y,a+(r()-.5)*2.2,q*(.055+.035*r()),q*(.017+.010*r()),nada(66+k*34,112+k*38))}});
 // pelepah: tulang di tengah sepanjang u, anak daun menyirip menipis ke ujung
 potong(q,0,q,q/2,()=>{const m=q/4;for(let k=0;k<2;k++)for(let i=0;i<74;i++){const u=i/74,x=6+u*(q-26),l=m*.93*Math.pow(Math.sin(Math.PI*(.13+.80*u)),.75)*(k?.94:1);[-1,1].forEach(s=>daun(x,m,s*(1.22-.62*u+(r()-.5)*.16),l*1.08,5.4-1.6*u,nada(k?132:84,k?214:142),k))}g.strokeStyle='#c9c386';g.lineWidth=7;g.beginPath();g.moveTo(0,m);g.lineTo(q-30,m);g.stroke();g.strokeStyle='rgba(80,84,40,.6)';g.lineWidth=2;g.beginPath();g.moveTo(0,m+3);g.lineTo(q-30,m+3);g.stroke()});
 // daun lebar (talas, pisang) dengan urat dan sobekan
 potong(q,q/2,q,q/2,()=>{const m=q/4;const G=g.createLinearGradient(0,0,0,q/2);G.addColorStop(0,'#a8b886');G.addColorStop(.49,'#cfdca4');G.addColorStop(.51,'#8ea26c');G.addColorStop(1,'#b2c290');g.fillStyle=G;g.beginPath();g.moveTo(4,m);g.bezierCurveTo(q*.12,-m*.25,q*.72,m*.02,q-8,m);g.bezierCurveTo(q*.72,m*1.98,q*.12,m*2.25,4,m);g.fill();for(let i=0;i<26;i++){const x=16+i*(q-60)/26;[-1,1].forEach(s=>{g.strokeStyle=i%2?'rgba(50,70,30,.35)':'rgba(255,255,225,.4)';g.lineWidth=2;g.beginPath();g.moveTo(x,m);g.quadraticCurveTo(x+22,m+s*m*.5,x+50,m+s*m*.95);g.stroke()})}g.strokeStyle='#e4e8bc';g.lineWidth=6;g.beginPath();g.moveTo(0,m);g.lineTo(q-20,m);g.stroke();
  g.globalCompositeOperation='destination-out';for(let i=0;i<9;i++){const x=70+r()*(q-150),s=r()<.5?-1:1;g.beginPath();g.moveTo(x+18,m+s*m*.4);g.lineTo(x+44,m+s*m*1.1);g.lineTo(x+58+r()*14,m+s*m*1.1);g.fill()}g.globalCompositeOperation='source-over'});
 // sulur: tali gantung berdaun, makin jarang ke bawah
 [0,1].forEach(j=>potong(j*q/2,q,q/2,q,()=>{const S_=j?[.30,.96,.55]:[.42,.78,.97,.60,.34],n=S_.length;for(let k=0;k<n;k++){let x=q*(.06+.38*(k+.5)/n),a=q*S_[k];g.strokeStyle=nada(70,110);g.lineWidth=3;g.beginPath();g.moveTo(x,0);for(let y=0;y<a;y+=14)g.lineTo(x+7*Math.sin(y*.025+k*2),y);g.stroke();for(let y=4;y<a;y+=j?11:8){const f=1-y/a*.55,X=x+7*Math.sin(y*.025+k*2);[-1,1].forEach(s=>r()<.86&&daun(X,y,Math.PI/2-s*(.75+r()*.5),(j?30:19)*f*(.6+r()*.6),(j?8:6)*f,nada(88+60*r(),190)))}}}));
 // semak: rumpun daun dari tanah, beberapa kuntum bunga
 potong(q,q,q,q,()=>{for(let k=0;k<3;k++)for(let i=0;i<46;i++){const a=-Math.PI/2+(r()-.5)*2.5,l=q*(.50+.38*r())*(1-.42*Math.abs(a+Math.PI/2)/1.25);daun(q/2+(r()-.5)*q*.26,q-4,a,l,q*(.020+.018*r()),nada(70+k*32,120+k*42))}});});

/* ---------- bahan ---------- */
const algBahan=()=>{if(tataM.agbatu)return;ALG.u.uD.value=algDerau(HEMAT?256:512);
 const kait=(nm,m,V,F,A)=>{m.customProgramCacheKey=()=>'alam-'+nm;/* tanpa ini bahan yang susunannya sama saling memakai program */m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:ALG.u.t,uB:ALG.u.uB,uL:ALG.u.uL,uH:ALG.u.uH,uC:ALG.u.uC,uN:ALG.u.n,uD:ALG.u.uD},A||{});s.vertexShader='uniform float uT;uniform vec2 uC;varying vec3 vO,vP,vNo;\n'+V(s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vNo=normal;vP=(modelMatrix*vec4(position,1.)).xyz;'));s.fragmentShader='uniform float uT,uH;uniform vec2 uC;uniform vec3 uL;uniform sampler2D uB,uN,uD;varying vec3 vO,vP,vNo;float algS=1.;\n'+F(s.fragmentShader.replace('getShadowMask()','getShadowMask()*algS'))};return m};
 // batu kapur: tekstur dari tiga arah, gurat noda air ke bawah, lumut di sisi yang menghadap langit, pita gelap di garis air
 tataM.agbatu=kait('batu',new THREE.MeshLambertMaterial({vertexColors:true}),v=>v,f=>f.replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 a=abs(vNo);a=a*a*a*a;a/=a.x+a.y+a.z;vec2 u=a.x>a.z?vO.zy:vO.xy;vec4 k,q;
  if(uH>1.5){k=texture2D(uD,vO.zy*.085)*a.x+texture2D(uD,vO.xy*.085)*a.z+texture2D(uD,vO.xz*.085)*a.y;q=texture2D(uD,vO.zy*.021+.3)*a.x+texture2D(uD,vO.xy*.021+.3)*a.z+texture2D(uD,vO.xz*.021)*a.y;
   vec2 e=vec2(.010,-.014);float d=(texture2D(uD,vO.zy*.085+e).g-texture2D(uD,vO.zy*.085-e).g)*a.x+(texture2D(uD,vO.xy*.085+e).g-texture2D(uD,vO.xy*.085-e).g)*a.z;diffuseColor.rgb*=clamp(1.-d*1.5,.45,1.6);}
  else{k=texture2D(uD,a.y>.6?vO.xz*.085:u*.085);q=texture2D(uD,u*.021+.3);if(uH>.5)diffuseColor.rgb*=clamp(1.-(texture2D(uD,u*.085+vec2(.014,-.020)).g-k.g)*2.*(1.-a.y),.45,1.6);}
  float gr=texture2D(uD,vec2((vO.x+vO.z)*.055,vO.y*.0065)).a,lp=.5+.5*sin(vO.y*.85+q.a*7.+k.b*1.5);
  diffuseColor.rgb*=(.50+.78*k.r)*(.72+.52*q.r);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.50,.50,.47),smoothstep(.50,.78,gr)*(1.-a.y)*.75);          // noda air
  diffuseColor.rgb*=mix(vec3(1.),vec3(1.10,.99,.84),smoothstep(.55,.25,gr)*.8);                     // kapur baru, kekuningan
  diffuseColor.rgb*=.90+.13*lp;
  float lm=smoothstep(.18,.72,vNo.y+(q.b-.5)*.9+(k.a-.5)*.7)*step(-.2,vNo.y);lm=max(lm,smoothstep(.62,.80,q.a+gr*.18)*.55*step(-.35,vNo.y));
  vec3 hj=mix(vec3(.13,.21,.07),vec3(.30,.40,.13),k.r)*(.75+.5*q.b);diffuseColor.rgb=mix(diffuseColor.rgb,hj,lm*.88);
  float ay=vP.y+.55+(k.a-.5)*.5;diffuseColor.rgb*=mix(vec3(.33,.36,.30),vec3(1.),smoothstep(.1,1.5,ay));                                // batas pasang
  // pantulan air: cahaya beriak di bawah tonjolan batu
  float bw=max(0.,-vNo.y+.25)*(1.-smoothstep(3.,16.,vP.y))*step(-.6,vP.y);if(uH>1.5&&bw>.01){vec2 p=vP.xz-uC;float c1=1.-smoothstep(.02,.42,texture2D(uN,p*.10+vP.y*.05+uT*.012).b),c2=1.-smoothstep(.02,.46,texture2D(uN,p.yx*.12-uT*.014).b);totalEmissiveRadiance+=bw*(c1*c2*.5+(c1+c2)*.06)*vec3(.55,.80,.70)*diffuseColor.rgb*2.;}
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(.06,.12,.13)*max(0.,-vNo.y)*(.4+1.1*q.r);}`));
 // daun: lembaran bergambar yang bergoyang; cahaya dihitung dari arah gumpalannya, bukan arah lembarnya
 const dt=algDaunT();tataM.agdaun=kait('daun',new THREE.MeshLambertMaterial({vertexColors:true,map:dt,alphaTest:.42,side:THREE.DoubleSide}),v=>v.replace('vP=(modelMatrix*vec4(position,1.)).xyz;','vP=(modelMatrix*vec4(position,1.)).xyz;{float a=uT*1.1+vP.x*.21+vP.z*.17,b=.5+.5*sin(uT*.31+vP.x*.02);transformed.x+=(.05+.05*b)*sin(a)+.018*sin(uT*3.7+vP.x*2.3+vP.y*1.7);transformed.z+=(.04+.04*b)*cos(a*.83+1.);transformed.y+=.02*sin(a*1.7+vP.z);}'),
  f=>f.replace('#include <map_fragment>','#include <map_fragment>\nfloat jd=distance(cameraPosition,vP);diffuseColor.a*=1.+min(1.1,jd*.009);diffuseColor.rgb*=vec3(1.62,1.60,1.45);').replace('( gl_FrontFacing ) ? vIndirectFront : vIndirectBack','vIndirectFront').replace('( gl_FrontFacing ) ? vLightFront : vLightBack','vLightFront+vLightBack*vec3(.30,.36,.10)'));
 tataM.agdaun.map=dt;ALG.dalam=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:dt,alphaTest:.42,side:THREE.DoubleSide});
 // jembatan akar: anyaman lantai, jaring pagar, dan akar rambut dalam satu gambar (ALGA)
 const at=algAkarT();at.wrapS=THREE.RepeatWrapping;tataM.agakar=kait('akar',new THREE.MeshLambertMaterial({vertexColors:true,map:at,alphaTest:.45,side:THREE.DoubleSide}),v=>v,f=>f.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.a*=1.+min(1.2,distance(cameraPosition,vP)*.012);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.86,.36),smoothstep(.52,.74,texture2D(uD,vO.xz*.06).a)*.7);').replace('( gl_FrontFacing ) ? vIndirectFront : vIndirectBack','vIndirectFront').replace('( gl_FrontFacing ) ? vLightFront : vLightBack','vLightFront+vLightBack*.25'));
 ALG.dalamA=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:at,alphaTest:.45,side:THREE.DoubleSide});
 // tanah pulau: uv.x jarak ke dalam dari tepi, uv.y jalan setapak 0..1 (ditambah 2 = tanah abu)
 tataM.agtanah=kait('tanah',new THREE.MeshLambertMaterial({vertexColors:true}),v=>'varying vec2 vE;\n'+v.replace('vO=position;','vO=position;vE=uv;'),f=>'varying vec2 vE;uniform sampler2D uR;\n'+f.replace('#include <color_fragment>',`
 {vec2 p=vO.xz,w=vP.xz-uC;float ab=step(1.5,vE.y),js=vE.y-2.*ab;vec4 a=texture2D(uD,p*.013),b=texture2D(uD,p*.11);
  vec3 pr=vec3(.80,.715,.545)*(.80+.30*b.r)*(.86+.22*a.a);
  if(uH>.5&&vE.x<8.5){vec4 c=texture2D(uD,p*.47+.2);pr*=.86+.28*c.r;vec2 e=vec2(.012,-.018);pr*=clamp(1.+(texture2D(uD,p*vec2(.16,.055)+e).a-texture2D(uD,p*vec2(.16,.055)-e).a)*.9,.7,1.3);}
  vec3 rm=vec3(.5);if(vE.x>.4)rm=texture2D(uR,p*.23).rgb;if(uH>.5&&vE.x>.4){rm=rm*.62+texture2D(uR,p.yx*.071+.4).rgb*.48;float jr=distance(cameraPosition,vP);if(jr<42.)rm=mix(rm,rm*(.35+1.25*texture2D(uR,p*.61+.17).g),1.-smoothstep(8.,42.,jr));}rm=max(vec3(.12),(rm-.5)*1.45+.5);
  rm*=mix(vec3(.40,.52,.25),vec3(.66,.68,.36),smoothstep(.28,.74,a.a))*(.72+.42*a.r);rm=mix(rm,rm*vec3(1.22,1.02,.70),smoothstep(.56,.80,a.b)*.7);
  vec3 tn=vec3(.52,.40,.26)*(.66+.56*b.r)*(.84+.3*a.a);
  float g=smoothstep(3.4,5.2,vE.x+(a.a-.5)*4.6+(b.a-.5)*2.4),jl=smoothstep(.34,.72,js+(b.a-.5)*.55+(a.b-.5)*.25);
  vec3 k=mix(pr,rm,g);k=mix(k,mix(tn,pr*.92,1.-g),jl*.86);k=mix(k,tn,smoothstep(.74,.92,b.b*.55+a.b*.5)*g*.40);
  k=mix(k,vec3(.105,.095,.09)*(.6+.9*b.r)+vec3(.05)*smoothstep(.6,.8,a.a),ab);
  // garis pasang: pasir basah, air tipis yang naik turun, dan sisa buih
  float h=vP.y+.55,s=.10*sin(uT*.8+a.a*9.),bs=1.-smoothstep(.10,.42,h+(b.a-.5)*.12);bs*=step(-3.8,vP.y)*(1.-step(8.,vP.y));k*=mix(vec3(1.),vec3(.66,.62,.56),bs);
  float bu=(1.-smoothstep(.0,.05,abs(h-.17-s-(b.a-.5)*.10)))*(1.-smoothstep(.15,.45,texture2D(uN,p*.19).b));k=mix(k,vec3(.95),bu*.7*(1.-step(8.,vP.y)));
  diffuseColor.rgb*=k;
  vec4 by=texture2D(uB,w/640.+.5);algS=1.-.62*by.a*(1.-step(8.,vP.y));algS*=1.-.30*min(uH,1.)*smoothstep(.50,.66,texture2D(uN,w*.0021+uT*.0009).a);}`),{uR:{value:tataM.rumputA.map}});
 algAirBahan()};

/* ---------- air ----------
   Dasar laguna (pasir dan karang) dihitung di dalam shader menurut dalamnya, lalu diserap air: dangkal bening, dalam biru tua */
const algAirM=kolam=>new THREE.ShaderMaterial({uniforms:ALG.u,defines:kolam?{KOLAM:1}:{},transparent:true,depthWrite:false,
 vertexShader:'uniform vec2 uC;varying vec3 vW;varying vec2 vL,vQ;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vL=w.xz-uC;vQ=uv;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`uniform sampler2D n,uB;uniform float t,uH;uniform vec3 uK,uL;uniform vec2 uF;uniform vec3 uI[${AGI.length}];varying vec3 vW;varying vec2 vL,vQ;
 void main(){vec3 E=cameraPosition-vW;float jr=length(E);vec3 V=E/jr;vec2 p=vL;
  vec4 a=texture2D(n,p*.048+vec2(t*.016,t*.011)),b=texture2D(n,p*.017-vec2(t*.007,-t*.006)),m=texture2D(n,p*.0037+t*.0004);
  float rg=.55+.75*smoothstep(.35,.7,m.a);vec2 g=((a.rg+b.rg)-1.004)*(.52/(1.+jr*.012)+.05)*rg;
  if(uH>.5&&jr<120.){vec2 k=texture2D(n,p*.19+vec2(-t*.045,t*.03)).rg-.502;g+=k*.36*(1.-smoothstep(20.,120.,jr));}
 #ifdef KOLAM
  g*=.45;float D=max(0.,1.-length(vQ-.5)*2.)*5.,mn=9.,sh=1.;float dl=min(D*.55,1.7);
 #else
  vec4 by=texture2D(uB,clamp(p/640.+.5,.002,.998));float lr=max(abs(p.x),abs(p.y)),D=mix(by.r*34.-2.,32.,smoothstep(290.,318.,lr)),mn=by.g*9.;
  // dekat pantai jarak dihitung tepat (rumus algLekuk), tekstur 8 bit terlalu kasar untuk garis buih
  if(D<6.){float q=1e3,bi=0.;vec3 B=vec3(0.);for(int i=0;i<${AGI.length};i++){float l=length(p-uI[i].xy)-uI[i].z;if(l<q){q=l;B=uI[i];bi=float(i);}}vec2 e=p-B.xy;float an=atan(e.x,e.y);D=mix(q-2.9-1.1*sin(2.*an+bi*1.7)-.8*sin(5.*an+bi*2.9),D,smoothstep(3.,6.,D));}
  float aw=uH>1.5?texture2D(n,p*.0021+t*.0009).a:m.a,sh=(1.-.42*by.b)*(1.-.50*by.a)*(1.-.26*smoothstep(.50,.66,aw));
  float dl=max(0.,D)*.40;dl=6.4*(1.-exp(-dl*.21))*(.72+.56*m.a);dl=min(dl,max(0.,D)*.55+.0);
 #endif
  vec3 N=normalize(vec3(-g.x,1.,-g.y));
  // dasar: digeser menurut arah pandang supaya terasa dalam
  vec2 q=p-V.xz/max(V.y,.32)*dl*.62-g*dl*1.6;float d1=texture2D(n,q*.021).a,d2=uH>1.5?texture2D(n,q*.083).a:d1;
  vec3 ds=vec3(.86,.78,.60)*(.80+.34*d2);float kr=smoothstep(.55,.70,d1+(d2-.5)*.42)*smoothstep(1.2,2.8,dl);ds=mix(ds,mix(vec3(.17,.20,.13),vec3(.34,.27,.20),d2),kr*.85);
  float kst=1.;
 #ifdef KOLAM
  kst=.35;
 #endif
  if(uH>.5){float js=smoothstep(.05,.5,dl)*(1.-smoothstep(2.4,5.,dl))*(1.-smoothstep(40.,130.,jr));if(js>.01){float c1=1.-smoothstep(.02,.40,texture2D(n,q*.085+a.rg*.07+t*.010).b),c2=uH>1.5?1.-smoothstep(.02,.44,texture2D(n,q.yx*.102-a.rg*.06-t*.012).b):c1*.7;ds*=1.+js*sh*(c1*c2*.85+(c1+c2)*.10)*kst;}}
  float jl=dl*(1.+.55/max(V.y,.42));vec3 tr=exp(-jl*vec3(.46,.105,.092));
  vec3 air=ds*tr*(.30+.70*sh)+vec3(.012,.150,.185)*(1.-exp(-jl*.24))*(.45+.55*sh);
  // pantulan langit, awan, dan batu menara
  float F=.02+.72*pow(1.-max(dot(V,N),0.),5.);vec3 R=reflect(-V,N);R.y=abs(R.y);
  vec3 lg=mix(uK*1.02,vec3(.52,.73,.90),smoothstep(.0,.26,R.y));lg=mix(lg,vec3(.20,.43,.76),smoothstep(.2,.9,R.y));
  if(uH>.5){vec2 u=R.xz/(R.y+.16);float aw2=texture2D(n,u*.043+t*.0005).a;if(uH>1.5)aw2=aw2*.65+texture2D(n,u*.15).a*.35;lg=mix(lg,vec3(.98,.97,.95),smoothstep(.52,.68,aw2)*smoothstep(.03,.22,R.y)*.75);
 #ifndef KOLAM
   vec2 ar=normalize(R.xz+1e-4);float mt=1.-smoothstep(.05,.55,texture2D(uB,(p+ar*8.+g*9.)/640.+.5).g);if(uH>1.5)mt=max(mt,(1.-smoothstep(.05,.6,texture2D(uB,(p+ar*16.+g*16.)/640.+.5).g))*.8);mt*=step(lr,300.);lg=mix(lg,vec3(.30,.31,.26),mt*.72*(1.-smoothstep(.35,.8,R.y)));
 #endif
  }
  vec3 c=mix(air,lg,F);
  // kilau matahari: jalur lebar yang pecah menjadi titik kecil
  vec3 H=normalize(V+uL);float sp=.55*pow(max(dot(N,H),0.),240.);if(uH>.5&&jr<460.){vec4 k=texture2D(n,p*.31+vec2(t*.06,-t*.045));vec3 N2=normalize(vec3(-g.x-(k.r-.5)*.8,1.,-g.y-(k.g-.5)*.8));sp+=1.1*pow(max(dot(N2,H),0.),700.)*(1.-smoothstep(220.,460.,jr));}
  c+=sp*vec3(1.,.95,.84)*sh;
  // buih: lidah ombak kecil di pantai, renda di kaki menara
  float bu=0.;
 #ifdef KOLAM
  if(D<.4){
 #else
  if((D<8.||mn<2.)&&jr<420.){
 #endif
  float l1=texture2D(n,p*.13+a.rg*.05+vec2(t*.012,0.)).b,l2=texture2D(n,p*.34-a.rg*.06).b,rd=mix(l1,l2,.4);
 #ifdef KOLAM
  bu=(1.-smoothstep(.0,.35,D))*.35*(1.-smoothstep(.15,.6,rd));
 #else
  float om=.5+.5*sin(t*.8+m.a*14.+b.a*3.),tp=.5+1.5*om;bu=(1.-smoothstep(.0,.5,abs(D-tp*.55-.12)))*(1.-smoothstep(.10,.55,rd))*.75;
  float o2=fract(t*.055+m.a*2.),jo=5.5*(1.-o2);bu=max(bu,(1.-smoothstep(.0,.45,abs(D-jo)))*sin(o2*3.14)*.42*(1.-smoothstep(.08,.45,rd)));
  bu=max(bu,(1.-smoothstep(.1,1.1+.5*om,mn))*(1.-smoothstep(.12,.62,rd))*.72);bu*=1.-smoothstep(160.,420.,jr);
 #endif
  }
  c=mix(c,vec3(.93,.96,.96)*(.55+.45*sh),clamp(bu,0.,.92));
  float al=1.-exp(-dl*2.6);al=clamp(max(al,F),0.,.93);
 #ifdef KOLAM
  al=max(al,.35)*smoothstep(0.,.25,D);
 #endif
  al=max(al,bu);c=mix(c,uK,smoothstep(uF.x,uF.y,jr));gl_FragColor=vec4(c,max(al,smoothstep(uF.x,uF.y,jr)*.98));}`});
function algAirBahan(){ALG.air=algAirM(0);ALG.kolam=algAirM(1)}

// tekstur teluk: dihitung setelah semua menara dan pulau tahu tempatnya
function algTeluk(){const N=algRingan()?256:512,L=ALG.L,D=new Uint8Array(N*N*4),m=L/N;for(let q=0;q<D.length;q+=4)D[q]=D[q+1]=255;
 const cap=(u0,w0,R_,f)=>{const a=Math.max(0,Math.floor((u0-R_+L/2)/m)),b=Math.min(N-1,Math.ceil((u0+R_+L/2)/m)),c=Math.max(0,Math.floor((w0-R_+L/2)/m)),e=Math.min(N-1,Math.ceil((w0+R_+L/2)/m));for(let j=c;j<=e;j++)for(let i=a;i<=b;i++)f((j*N+i)*4,(i+.5)*m-L/2,(j+.5)*m-L/2)};
 AGI.forEach(([u,w,r],k)=>cap(u,w,r+40,(o,x,z)=>{const l=Math.sqrt((x-u)*(x-u)+(z-w)*(z-w))-r;if(l<-4){D[o]=0;return}if(l>40)return;const d=l-1-algLekuk(k,Math.atan2(x-u,z-w));D[o]=Math.min(D[o],255*Math.max(0,Math.min(1,(d+2)/34)))}));
 const T=ALG.T,sx=-T.x/T.y,sz=-T.z/T.y;
 ALG.menara.forEach(({u,w,r,h})=>{cap(u,w,r+10,(o,x,z)=>{const d=Math.max(0,Math.hypot(x-u,z-w)-r)/9;D[o+1]=Math.min(D[o+1],255*Math.min(1,d))});
  const l=Math.hypot(sx,sz)*h;cap(u+sx*h/2,w+sz*h/2,l/2+r+4,(o,x,z)=>{const d=wlRuas(x,z,u,w,u+sx*h,w+sz*h)-r*.92;if(d<4)D[o+2]=Math.max(D[o+2],255*Math.min(1,(4-d)/5))})});
 AGW.forEach(([u,w,y,r])=>{const U=u+sx*y,Z=w+sz*y,p=r*.16+3;cap(U,Z,r+p,(o,x,z)=>{const a=Math.atan2(x-U,z-Z),d=Math.hypot(x-U,z-Z)-r*(.94+.07*Math.sin(a*3+u)+.04*Math.sin(a*7));if(d<p)D[o+3]=Math.max(D[o+3],255*Math.min(1,(p-d)/(2*p)))})});
 const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t}
agLaut=function(H){algBahan();const n=24,g=new THREE.PlaneGeometry(1900,1900,n,n).rotateX(-Math.PI/2),q=new THREE.Mesh(g,ALG.air);q.renderOrder=-1;q.position.y=0;rkG(H,q,0,0,-.55);ALG.laut=q;
 {// sebelum tekstur teluk jadi: air dalam di mana-mana
  const d=new Uint8Array([255,255,0,0]),t=new THREE.DataTexture(d,1,1,THREE.RGBAFormat);t.needsUpdate=true;ALG.u.uB.value=t}
 H.gerak.push((dt,t)=>{ALG.u.t.value=t/1000%4000;ALG.u.uH.value=GFX.r||algHP()?0:GFX.g?2:1;ALG.u.uF.value.set(scene.fog.near,scene.fog.far);ALG.u.uK.value.copy(scene.fog.color);if(!ALG.siap){ALG.siap=true;algAkhir(H)}algRumputTick(H)})};

/* ---------- batu ---------- */
// permukaan putar yang bentuknya bebas: f(a,v) -> [x,y,z]; v 0..1 dari bawah ke atas. warna w(a,v,y,ny) -> [r,g,b]
function algKulit(K,k,n,m,f,w,uv){const P=[],N=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)P.push(i===n?P[j*(n+1)]:f(i/n*Math.PI*2,j/m));
 const W=n+1,A=(j,i)=>P[j*W+(i%n+n)%n];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const a=A(j,i+1),b=A(j,i-1),c=P[Math.min(m,j+1)*W+i%n],d=P[Math.max(0,j-1)*W+i%n],e=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],g=[c[0]-d[0],c[1]-d[1],c[2]-d[2]];let x=e[1]*g[2]-e[2]*g[1],y=e[2]*g[0]-e[0]*g[2],z=e[0]*g[1]-e[1]*g[0],l=Math.hypot(x,y,z);if(l<1e-6){x=0;z=0;y=j?1:-1;l=1}N.push([x/l,y/l,z/l])}
 const t=K.L[k]||(K.L[k]={p:[],n:[],c:[],t:[]}),pu=(j,i)=>{const o=j*W+i,a=i/n*Math.PI*2;t.p.push(...P[o]);t.n.push(...N[o]);t.c.push(...w(a,j/m,P[o][1],N[o][1]));t.t.push(...(uv?uv(a,j/m,P[o]):[0,0]))};
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){pu(j,i);pu(j,i+1);pu(j+1,i+1);pu(j,i);pu(j+1,i+1);pu(j+1,i)}}
const ALGB=[[.86,.80,.70],[.78,.74,.66],[.90,.85,.74]];
// menara batu kapur: penampang berlekuk, kaki terkikis ombak, badan berceruk, puncak miring dan bergerigi
agMenara=function(K,x,z,s,j,X){algBahan();const jauh=K.x===ARGA.c[0]&&K.z===ARGA.c[1]/* deretan di luar batas jalan */,hm=algRingan()||jauh,tb=j===9&&s===1.3,h=(26+18*Math.sin(j*2.7+1))*s,r=tb?8.6:(5+2*Math.sin(j*1.3))*s,B_=ALGB[j%3],jn=j%4,mr=.10*r*Math.sin(j*1.9),mz=.10*r*Math.cos(j*2.3),lk=tb?.35:j===7&&s===1.8?.45:1;/* tebing bersarang dan menara air terjun: dindingnya lebih rata */
 // penampang menurut tinggi: ramping di bawah, berpinggang, menggelembung, lalu menyempit ke puncak
 const pr=v=>{const kaki=1-.24*Math.exp(-Math.pow((v*h-3.2)/1.5,2)),b=jn===0?1.02-.16*v:jn===1?.90+.20*Math.sin(v*3.4):jn===2?1.10-.34*v*v:.94+.10*Math.sin(v*6.+j);return kaki*b*(1-.62*Math.pow(Math.max(0,(v-.80)/.20),2.2))};
 const f=(a,v)=>{if(v>=.999)v=.999;const y=v*h,g=1+lk*(.15*Math.sin(2*a+j+v*1.3)+.10*Math.sin(3*a-v*2.4+j*2)+.055*Math.sin(7*a+j*3+v*3)+.035*Math.sin(11*a-v*6)),t=1+lk*(.055*Math.sin(v*h*.55+a*2+j)+.035*Math.sin(v*h*1.15-a*3)),R_=v>.99?0:r*pr(v)*g*t,pc=Math.pow(Math.max(0,(v-.72)/.28),2)*r*.55*(Math.sin(a+j)+.4*Math.sin(3*a+j*2));return[x+Math.sin(a)*R_+mr*Math.sin(v*4),-3+y+(v>.99?0:pc),z+Math.cos(a)*R_+mz*Math.sin(v*3.3)]};
 algKulit(K,'agbatu',hm?11:16,hm?9:15,f,(a,v,y,ny)=>{const c=(.62+.38*Math.min(1,v*2.2))*(.86+.14*Math.sin(3*a-v*2.4+j*2))*(ny<-.2?.72:1);return[Math.min(1,B_[0]*c),Math.min(1,B_[1]*c),Math.min(1,B_[2]*c)]});
 // hutan di puncak: gumpal rimbun, beberapa pohon menjulang, sulur jatuh dari tepi
 const yp=h-3,rt=r*.80,n=hm?4:7,HJ=[0x5f8a3a,0x78a045,0x4a7a38,0x8aa850];for(let i=0;i<n;i++){const a=i*2.4+j,d0=rt*(i?.42+.42*((i*5)%3)/2:0),gy=yp+(i?-.35*r*.3:.9*s)+.5*Math.sin(i*2+j)-d0*.12,
  /* jangan lebih lebar dari batu di ketinggian itu, supaya gumpal tidak menggantung di udara pada menara pendek */gr=Math.min((2.0+.9*Math.sin(i*1.7+j))*Math.max(.8,Math.min(1.7,s))*(r>8?1.25:1),.45*r+.5),d=Math.min(d0,Math.max(0,r*pr(Math.min(.98,Math.max(0,(gy+3)/h)))*.85-gr*.55));algGumpal(K,x+Math.sin(a)*d,gy,z+Math.cos(a)*d,gr,HJ[(i+j)%4],hm?7:11)}
 if(!hm||j%2)for(let i=0;i<(hm?1:2);i++){const a=i*2.9+j*1.3,d=rt*.4;algPohon(K,x+Math.sin(a)*d,yp-.4,z+Math.cos(a)*d,(.8+.3*Math.sin(i+j))*Math.min(1.5,s),i+j)}
 for(let i=0;i<(hm?3:6);i++){const a=i*1.05+j*.7,v=.80-.07*(i%3),p=f(a,v);algSulur(K,p[0]+Math.sin(a)*.12,p[1]+.4,p[2]+Math.cos(a)*.12,(2.4+1.6*((i*3+j)%3))*Math.max(.7,s),(1.3+.5*(i%2))*s,a,HJ[(i+j+1)%4],i%2)}
 for(let i=0;i<(hm?1:3);i++){const a=i*2.1+j*.9,v=.34+.15*i,p=f(a,v),k=Math.min(1.15*s,.26*r);/* menempel di dinding: sedikit masuk ke batu */algGumpal(K,p[0]-Math.sin(a)*k*.25,p[1],p[2]-Math.cos(a)*k*.25,k,HJ[(i+j)%4],hm?4:6,1)}
 if(K.x||K.z){const[X_,Z_]=K.dunia(x,z);ALG.menara.push({u:X_-ARGA.c[0],w:Z_-ARGA.c[1],r:r*.86,h:h-3})}};
// bongkah batu: bola yang dipenyok, bawahnya terpendam
function algBongkah(K,x,y,z,a,b,c,j,gl=1,rinci=0){algBahan();const B_=ALGB[j%3];algKulit(K,'agbatu',rinci?18:9,rinci?12:6,(t,v)=>{const e=(v-.5)*Math.PI,g=1+.16*Math.sin(2*t+j)+.10*Math.sin(3*t+e*3+j*2)+.07*Math.sin(5*t-e*4),r=Math.cos(e)*g;return[x+Math.sin(t)*r*a,y+Math.sin(e)*b*(1+.12*Math.sin(t*2+j*3)),z+Math.cos(t)*r*c]},(t,v)=>{const k=(.55+.45*v)*gl;return B_.map(q=>q*k)})}

// bukit batu berongga di Gua Biru: mulut gua di sisi +z, jalur sulur di bibirnya
function algGua(K){algBahan();const B_=ALGB[1],n=algRingan()?16:26,m=algRingan()?9:14;algKulit(K,'agbatu',n,m,(a,v)=>{const e=v*Math.PI/2,g=1+.10*Math.sin(3*a+1)+.07*Math.sin(5*a+v*5)+.04*Math.sin(9*a-v*7),R_=v>.99?0:11.6*Math.pow(Math.cos(e),.62)*g,ml=Math.max(0,1-Math.pow(Math.atan2(Math.sin(a),Math.cos(a))/.42,2))*Math.max(0,1-Math.pow(v/.62,3));return[Math.sin(a)*R_,-.3+12.4*Math.sin(e)*(1+.07*Math.sin(4*a+v*3)),-8+Math.cos(a)*R_-ml*3.2]},(a,v)=>{const c=.62+.38*v;return B_.map(q=>q*c)});
 for(let i=0;i<9;i++){const a=-.62+i*.155;algSulur(K,Math.sin(a)*8.6,7.6+.7*Math.cos(i*2),1.3+Math.cos(a)*1.0,2.2+1.4*(i%3),1.5,a,0x6a9440,i%2)}for(let i=0;i<7;i++){const a=i*2.4;algGumpal(K,Math.sin(a)*5.4,10.2-.5*(i%3),-8+Math.cos(a)*5.0,1.5+.5*(i%2),[0x5f8a3a,0x78a045][i%2],algRingan()?6:10)}
 [-1,1].forEach(s=>{algBongkah(K,s*6.4,.5,3.2,1.7,1.3,1.5,s+4);algSemak(K,s*8,4.6,1.1,s+3)})}
// kolam Taman Lamun: air bening dan lembaran lamun yang bergoyang
function algLamun(K,H,o){algBahan();const k=new THREE.Mesh(new THREE.CircleGeometry(8.3,40).rotateX(-Math.PI/2),ALG.kolam);k.position.y=.07;const G=new THREE.Group();G.add(k);rkG(H,G,o[0],o[1]);for(let i=0;i<(algRingan()?26:60);i++){const a=i*2.4,d=1+6.4*Math.sqrt(i/60);algPita(K,[Math.sin(a)*d,-.02,Math.cos(a)*d],a*1.7,.55+.25*Math.sin(i*3),.05,1.5,.9,ALGD.isi,[0x5aa860,0x4a9a58,0x86b84a][i%3],2,.1);algPita(K,[Math.sin(a)*d+.08,-.02,Math.cos(a)*d],a*1.7+2.2,.45+.2*Math.sin(i*5),.05,1.6,.9,ALGD.isi,0x6ab060,2,.1)}}
// ombak Selancar Bahari: punggung ombak ditembus cahaya, buih mengikuti air
const algOmbakM=()=>{algBahan();return new THREE.ShaderMaterial({uniforms:ALG.u,vertexShader:'varying vec3 vW,vN;varying vec2 vQ;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normal;vQ=uv*11.;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`uniform sampler2D n;uniform float t,uH;uniform vec3 uK,uL;uniform vec2 uF;varying vec3 vW,vN;varying vec2 vQ;
 void main(){vec3 E=cameraPosition-vW;float jr=length(E);vec3 V=E/jr;vec2 p=vQ;vec4 a=texture2D(n,p*.055+vec2(t*.02,t*.012)),b=texture2D(n,p*.02-t*.006);vec2 g=((a.rg+b.rg)-1.004)*.55;if(uH>.5)g+=(texture2D(n,p*.21-t*.05).rg-.502)*.40*(1.-smoothstep(20.,90.,jr));
  vec3 M=normalize(vN);M*=sign(M.y+1e-4);vec3 N=normalize(M+vec3(-g.x,0.,-g.y));float h=vW.y-500.;
  vec3 air=mix(vec3(.012,.200,.260),vec3(.030,.400,.410),smoothstep(-1.4,1.6,h+b.a-.5));air+=vec3(.05,.30,.24)*pow(1.-abs(M.y),1.)*2.2*max(0.,dot(normalize(V.xz+1e-4),-normalize(M.xz+1e-4))*.5+.5);
  float F=.02+.70*pow(1.-max(dot(V,N),0.),5.);vec3 R=reflect(-V,N);vec3 lg=mix(uK,vec3(.30,.55,.84),smoothstep(.0,.7,abs(R.y)));vec3 c=mix(air,lg,F);
  vec3 H=normalize(V+uL);c+=(.5*pow(max(dot(N,H),0.),160.)+.35*pow(max(dot(N,H),0.),900.))*vec3(1.,.95,.84);
  float l1=texture2D(n,p*.13+a.rg*.05).b,l2=texture2D(n,p*.33).b,pd=smoothstep(.6,1.6,h+(b.a-.5)*1.4)*.42+smoothstep(.66,.84,a.a)*.16;c=mix(c,vec3(.93,.97,.97),(1.-smoothstep(.04,.45,mix(l1,l2,.4)))*pd*(1.-smoothstep(60.,200.,jr)));
  c=mix(c,uK,smoothstep(uF.x,uF.y,jr));gl_FragColor=vec4(c,1.);}`})};

/* ---------- tanaman ---------- */
const _alV=new THREE.Vector3(),_alA=new THREE.Vector3(),_alB=new THREE.Vector3(),_alC=new THREE.Color();
// satu lembar segi empat: pusat p, sumbu a dan b (setengah ukuran), arah cahaya n, potongan gambar q, warna bawah c0 dan atas c1
function algLembar(K,p,a,b,n,q,c0,c1){const t=K.L.agdaun||(K.L.agdaun={p:[],n:[],c:[],t:[]});[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(([e,f])=>{t.p.push(p[0]+a[0]*e+b[0]*f,p[1]+a[1]*e+b[1]*f,p[2]+a[2]*e+b[2]*f);t.n.push(...n);t.c.push(...(f<0?c0:c1));t.t.push(e<0?q[0]:q[2],f<0?q[1]:q[3])})}
const algRona=(c,k)=>{_alC.set(c);return[Math.min(1,_alC.r*k),Math.min(1,_alC.g*k),Math.min(1,_alC.b*k)]};
// gumpal daun: inti gelap (menutup tembus pandang) dan n lembar rimbun yang menghadap ke luar. tp=1: menempel di dinding
function algGumpal(K,x,y,z,r,c,n=11,tp=0){algBahan();const Q=ALGD.rimbun,I=ALGD.isi;
 {const t=K.L.agdaun||(K.L.agdaun={p:[],n:[],c:[],t:[]}),g=gget('algi',()=>new THREE.IcosahedronGeometry(1,0)),P=g.attributes.position;for(let i=0;i<P.count;i++){const a=P.getX(i),b=P.getY(i),d=P.getZ(i);t.p.push(x+a*r*.66,y+b*r*.50,z+d*r*.66);t.n.push(a,b,d);t.c.push(...algRona(c,.30+.20*(b+1)/2));t.t.push(i%3?I[0]:I[2],i%2?I[1]:I[3])}}
 for(let i=0;i<n;i++){const v=1-(i+.5)/n*(tp?1.7:1.45),a=i*2.39996+x*3.1+z,s=Math.sqrt(Math.max(0,1-v*v)),dx=Math.sin(a)*s,dz=Math.cos(a)*s,rn=.82+.36*Math.abs(Math.sin(i*12.9+x*7.7+z*3.3));
  // sumbu lembar: menghadap ke luar tetapi sedikit rebah acak
  _alV.set(dx+.35*Math.sin(i*4.1),v*.8+.25*Math.cos(i*3.3),dz+.35*Math.cos(i*5.7)).normalize();_alA.set(Math.sin(i*7.3),Math.cos(i*7.3),Math.sin(i*2.9)).cross(_alV).normalize();_alB.crossVectors(_alV,_alA);
  const S=r*.78*rn,p=[x+dx*r*.62,y+v*r*.52,z+dz*r*.62],ln=Math.hypot(dx,v*.75+.45,dz),T_=.50+.44*Math.max(0,(v+.5)/1.5);
  algLembar(K,p,[_alA.x*S,_alA.y*S,_alA.z*S],[_alB.x*S,_alB.y*S,_alB.z*S],[dx/ln,(v*.75+.45)/ln,dz/ln],i%2?Q:[Q[2],Q[1],Q[0],Q[3]],algRona(c,T_*rn*(_alB.y>0?.80:1.05)),algRona(c,T_*rn*(_alB.y>0?1.05:.80)))}}
// pita daun melengkung (pelepah kelapa, talas, paku): pangkal p, arah a, panjang l, lebar b, naik u lalu turun d
function algPita(K,p,a,l,b,u,d,q,c,ns=5,lipat=.3,puntir=0){const t=K.L.agdaun||(K.L.agdaun={p:[],n:[],c:[],t:[]}),S=Math.sin(a),C=Math.cos(a),P=[];for(let i=0;i<=ns;i++){const v=i/ns,R_=l*(v-.10*v*v),y=l*(u*v-d*v*v),w=b*(.55+.45*Math.min(1,v*4)),k=puntir*v;P.push([[p[0]+S*R_-C*w*Math.cos(k),p[1]+y-lipat*w-w*Math.sin(k),p[2]+C*R_+S*w*Math.cos(k)],[p[0]+S*R_,p[1]+y,p[2]+C*R_],[p[0]+S*R_+C*w*Math.cos(k),p[1]+y-lipat*w+w*Math.sin(k),p[2]+C*R_-S*w*Math.cos(k)]])}
 const vm=(q[1]+q[3])/2,pu=(i,k)=>{const v=i/ns,e=(k-1)*.45,ny=.80-.25*v;t.p.push(...P[i][k]);const nx=S*(.25+.5*v)+C*e,nz=C*(.25+.5*v)-S*e,ln=Math.hypot(nx,ny,nz);t.n.push(nx/ln,ny/ln,nz/ln);t.c.push(...algRona(c,.62+.42*v));t.t.push(q[0]+(q[2]-q[0])*v,k===1?vm:k?q[3]:q[1])};
 for(let i=0;i<ns;i++)for(let k=0;k<2;k++){pu(i,k);pu(i+1,k);pu(i+1,k+1);pu(i,k);pu(i+1,k+1);pu(i,k+1)}}
// sulur menggantung: dua lembar bersilang
function algSulur(K,x,y,z,l,b,a,c,j=0){const Q0=j?ALGD.sulur2:ALGD.sulur,Q=(x*7+z*3)%2>0?Q0:[Q0[2],Q0[1],Q0[0],Q0[3]];b*=.8;for(let i=0;i<1;i++){const e=a+Math.PI/2+.35*Math.sin(x*3+z),S=Math.sin(e)*b*.5,C=Math.cos(e)*b*.5;algLembar(K,[x,y-l/2,z],[S,0,C],[0,l/2,0],[Math.sin(a)*.8,.6,Math.cos(a)*.8],Q,algRona(c,.62),algRona(c,.95))}}
const algBatang=(K,P,c,n=6,s=6)=>arnTab(K,'agbatu',c,P,n,s);
// pohon hutan: batang bercabang, tajuk dari tiga gumpal
function algPohon(K,x,y,z,s,j){const h=4.6*s,a=j*1.7,tx=x+Math.sin(a)*.7*s,tz=z+Math.cos(a)*.7*s;algBatang(K,[[x,y-.4,z,.20*s],[x+(tx-x)*.3,y+h*.5,z+(tz-z)*.3,.13*s],[tx,y+h,tz,.07*s]],0x7a6a52,4,5);[[0,h,0,1.7],[1.2,h-.8,.5,1.15],[-1.0,h-.6,-.7,1.2]].forEach(([b,e,d,r],i)=>algGumpal(K,tx+b*s,y+e,tz+d*s,r*s,[0x6a9440,0x567f38,0x86a84a][(i+j)%3],algRingan()?5:9))}
// kelapa: batang condong beruas, sebelas pelepah menyirip
agKelapa=function(K,x,z,s,j,y0=0){algBahan();const hm=algRingan(),a=j*1.9,h=(6.4+1.2*Math.sin(j*2.3))*s,t=[x+Math.sin(a)*2.3*s,y0+h,z+Math.cos(a)*2.3*s];algBatang(K,[[x,y0-.3,z,.30*s],[x+Math.sin(a)*.18*s,y0+.7*s,z+Math.cos(a)*.18*s,.19*s],[x+Math.sin(a)*1.0*s,y0+h*.5,z+Math.cos(a)*1.0*s,.15*s],[t[0],t[1],t[2],.12*s]],0x9a8a70,hm?5:8,hm?5:6);
 const n=hm?8:12;for(let i=0;i<n;i++){const b=i/n*Math.PI*2*(n>9?2:1)+j+(i>n/2?.26:0),at=i%3;algPita(K,[t[0]+Math.sin(b)*.1*s,t[1]+.05*s,t[2]+Math.cos(b)*.1*s],b,(3.5+.35*Math.sin(i*3+j))*s,.62*s,[.62,.30,.95][at],[1.02,1.12,.92][at],ALGD.pelepah,[0x86a83e,0x74983a,0x9ab84a][at],hm?4:5,.34,.25*Math.sin(i*2.1))}
 [0,1,2].forEach(i=>K.geo('rkhalus',ALGK(),[0x6f8a34,0x8a6a34,0x7a8a3a][i],t[0]+Math.sin(i*2.1+j)*.26*s,t[1]-.24*s,t[2]+Math.cos(i*2.1+j)*.26*s,.17*s,.20*s,.17*s));K.bulat(x,z,.4)};
const ALGK=()=>gget('algk',()=>{const g=new THREE.IcosahedronGeometry(1,0),p=g.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i++)q.setXYZ(i,p.getX(i),p.getY(i),p.getZ(i));return g});
// semak pantai: rumpun daun panjang, talas, paku, atau perdu berbunga
function algSemak(K,x,z,s,j,y=0){algBahan();const hm=algRingan(),k=j%5;
 if(k===0||k===3){const n=hm?4:7;for(let i=0;i<n;i++){const a=i*2.4+j;algPita(K,[x,y+.05,z],a,(1.0+.35*Math.sin(i*2+j))*s*1.25,.34*s,1.25-.12*(i%3),1.15,ALGD.lebar,[0x5f9a48,0x78ac4e,0x4c8a44][i%3],hm?3:4,.18)}}
 else if(k===1){const n=hm?5:9;for(let i=0;i<n;i++)algPita(K,[x,y+.05,z],i*2.4+j,(1.25+.3*Math.sin(i+j))*s,.30*s,.85,.95,ALGD.pelepah,[0x5a9040,0x6fa046,0x4c8040][i%3],3,.2)}
 else{algGumpal(K,x,y+.42*s,z,1.0*s,[0x6a9a44,0x5a8a40,0x84a64c][j%3],hm?6:10);for(let i=0;i<(k===4&&!hm?2:1);i++)algGumpal(K,x+.75*s*Math.sin(j+i*3),y+.28*s,z+.75*s*Math.cos(j+i*3),.62*s,0x7aa648,hm?4:6);
  if(k===2)for(let i=0;i<(hm?5:9);i++){const a=i*2.4+j,d=.62*s;K.geo('rkhalus',ALGBG(),[0xf26a86,0xf6c84a,0xf4f0ea,0xe0559a][j%4],x+Math.sin(a)*d,y+(.72+.22*Math.sin(i*3))*s,z+Math.cos(a)*d,.10*s,.07*s,.10*s,.5*Math.sin(i),a,0)}}}
const ALGBG=()=>gget('algb',()=>new THREE.ConeGeometry(1,1,5,1).rotateX(Math.PI).toNonIndexed());

/* ---------- pulau karang: rumput, jalan setapak, pasir landai, batu tepi ---------- */
const algJalan=(i,u,w)=>{let d=1e9;AGJ.forEach(([a,b])=>{if(a!==i&&b!==i)return;const o=AGI[a===i?b:a],c=AGI[i],l=Math.hypot(o[0]-c[0],o[1]-c[1]),k=c[2]/l;d=Math.min(d,wlRuas(u,w,0,0,(o[0]-c[0])*k,(o[1]-c[1])*k)+.5*Math.sin(u*.35+w*.2))});return d};
ARGA.o.pulauRupa=function(K,H,o,r,i){algBahan();const hm=algRingan(),abu=i===9?2:0,cin=[0,.12,.25,.38,.5,.62,.74,.84,.92,1],n=hm?40:64,lr=[.12,.4,.8,1.15,1.6,2.3],m=cin.length-1+lr.length;
 // cincin di dalam r datar (diinjak); di luarnya pasir turun landai ke bawah air
 algKulit(K,'agtanah',n,m,(a,v)=>{const q=m-Math.round(v*m),S=Math.sin(a),C=Math.cos(a);if(q<cin.length){const d=r*cin[q];return[S*d,q===0?.012:.01,C*d]}const e=lr[q-cin.length],p=1+algLekuk(i,a),d=r+(e<=1.15?p*e:p*1.15+(e-1.15)*5.2);return[S*d,e<=.12?.0:e<=1.15?-.55*Math.pow(e,1.25):-.66-(e-1.15)*2.6,C*d]},
  ()=>[1,1,1],(a,v,p)=>{const d=Math.hypot(p[0],p[2]);return[r-d,abu+Math.max(0,Math.min(1,1-(algJalan(i,p[0],p[2])-.9)/2.2))]});
 // batu di garis air, berkelompok, bukan berjajar rapi
 for(let k=0;k<Math.round(r*(hm?.22:.42));k++){const a=k*2.4+i+.5*Math.sin(k*3),g=.35+.9*Math.abs(Math.sin(k*4.7+i)),d=r+1+algLekuk(i,a)*(.75+.5*Math.sin(k*2.3));if(AGJ.some(([p,q])=>{if(p!==i&&q!==i)return false;const o2=AGI[p===i?q:p],c=AGI[i];return Math.abs(Math.atan2(Math.sin(a-Math.atan2(o2[0]-c[0],o2[1]-c[1])),Math.cos(a-Math.atan2(o2[0]-c[0],o2[1]-c[1]))))<4.5/r}))continue;algBongkah(K,Math.sin(a)*d,-.42,Math.cos(a)*d,g*1.2,g*.75,g*.95,k+i,abu?.3:1)}};
ARGA.o.hias.forEach((h,k)=>{if(k===1)h.buat=(K,x,z,s,j)=>algSemak(K,x,z,s,j);if(k===2)h.buat=(K,x,z,s,j)=>{algBongkah(K,x,.18*s,z,1.25*s,.8*s,1.0*s,j);if(j%2&&!algRingan())algSemak(K,x+1.1*s,z+.5*s,.55*s,j*2+1)}});

/* ---------- Pulau Awang ---------- */
const algTepi=(r,j,a)=>r*(.985+.045*Math.sin(3*a+j)+.030*Math.sin(5*a+j*2.1)+.018*Math.sin(11*a+j*3));
// titik setempat (x,z) di pulau j tidak menghalangi jalan ke jembatan akar? ALG.arah[j] = arah jembatan (sudut setempat)
const algLapang=(j,x,z,s)=>!(ALG.arah&&ALG.arah[j]||[]).some(b=>{const r=AGW[j][3],d=AGW[j][5]?.55*r:0;return wlRuas(x,z,Math.sin(b)*d,Math.cos(b)*d,Math.sin(b)*r*1.1,Math.cos(b)*r*1.1)<2.2+s});
// dipanggil dari agAwang: badan batu, permukaan rumput, akar, sulur, dan pohon. Lantai desa tetap rata setinggi .87 sampai .88 r
function algAwang(K,r,h,j,desa,terjun){algBahan();const hm=algRingan(),B_=ALGB[j%3],n=hm?22:desa?44:28,tp=a=>algTepi(r,j,a),yt=.87,ar=ALG.arah&&ALG.arah[j]||[],hl=ALG.hl[j]=[],kl=terjun?[Math.sin(j*1.3+.4)*r*.62,Math.cos(j*1.3+.4)*r*.62]:null;
 K.bulat=(x,z,q)=>hl.push([x,z,q]);// rumah dan pohon di atas pulau menghalangi jalan (dibaca algAtas)
 // taji batu di sisi bawah: satu besar di tengah, beberapa kecil di sekelilingnya
 const TJ=[[0,0,1,.42]];for(let i=0;i<(desa?6:4);i++){const a=i*(desa?1.05:1.6)+j*1.3,d=.42+.16*Math.sin(i*2.7+j);TJ.push([Math.sin(a)*d,Math.cos(a)*d,.34+.26*Math.abs(Math.sin(i*1.9+j)),.17+.05*Math.sin(i+j)])}
 const bw=(u,w)=>{const d=Math.hypot(u,w);let y=.20*Math.pow(Math.max(0,1-d*d),.55);TJ.forEach(([a,b,t,l])=>{const e=Math.hypot(u-a,w-b)/l;y=Math.max(y,y*.35+t*Math.pow(Math.max(0,1-e*.62),1.55)*(1+.10*Math.sin(Math.atan2(u-a,w-b)*5+j)))});const e=Math.atan2(u,w);return y*(1+.12*Math.sin(u*17+w*9+j)*Math.sin(w*15-u*6)+.30*d*Math.pow(Math.abs(Math.sin(e*(desa?6:4)+j+d*2.2)),3))+.05*d*Math.abs(Math.sin(d*13+e*2))};
 const m=hm?10:desa?17:13,cb=m-3;algKulit(K,'agbatu',n,m,(a,v)=>{const q=Math.round(v*m),S=Math.sin(a),C=Math.cos(a),R_=tp(a);if(q<=cb){const d=Math.pow(q/cb,.85),y=-h*bw(S*d*.95,C*d*.95)-.04*r;return[S*R_*d*.95,q===0?-h*bw(0,0)-.04*r:y,C*R_*d*.95]}const e=q-cb;return[S*R_*[0,1.0,.99,.95][e],[0,-.028*r,yt*.4,yt-.05][e]+.10*Math.sin(a*9+j),C*R_*[0,1.0,.99,.95][e]]},
  (a,v,y,ny)=>{const c=(.52+.48*Math.min(1,Math.max(0,1+y/(h*.9))))*(.85+.15*Math.sin(5*a+j+v*4));return B_.map(q=>Math.min(1,q*c))});
 algKulit(K,'agtanah',n,6,(a,v)=>{const q=6-Math.round(v*6),d=[0,.2,.4,.62,.80,.90,.965][q],R_=q<4?r:r+(tp(a)-r)*[0,0,0,0,.5,.9,1][q];return[Math.sin(a)*R_*d,d>.94?yt-.10:yt,Math.cos(a)*R_*d]},()=>[1,1,1],
  (a,v,p)=>{const d=Math.hypot(p[0],p[2]);let js=0;ar.forEach(b=>{js=Math.max(js,1-(wlRuas(p[0],p[2],desa?Math.sin(b)*r*.17:0,desa?Math.cos(b)*r*.17:0,Math.sin(b)*r,Math.cos(b)*r)-.7)/2.4)});js=Math.max(0,js);if(desa){let e=Math.abs(d-r*.17)-.4;for(let i=0;i<desa;i++){const b=i/desa*Math.PI*2+j,l=r*(.30+.18*(i%2));e=Math.min(e,wlRuas(p[0],p[2],0,0,Math.sin(b)*l,Math.cos(b)*l))}js=Math.max(js,1-(e-.6)/3.4)}js=Math.max(0,Math.min(1,js));let tp_=6+(r-d)*.35;if(kl){tp_=Math.min(tp_,(Math.hypot(p[0]-kl[0],p[2]-kl[1])-r*.2)*.8+2.2)}return[tp_,js]});
 const HJ=[0x5f8a3a,0x78a045,0x4a7a38,0x8aa850],tepi=(a,d)=>[Math.sin(a)*tp(a)*d,Math.cos(a)*tp(a)*d];
 // sulur panjang di sekeliling tepi dan akar di sisi bawah
 for(let i=0;i<(hm?12:desa?46:22);i++){const a=i*2.39996+j,[x,z]=tepi(a,1.004);if(!algLapang(j,x,z,.2))continue;algSulur(K,x,.6-.028*r,z,(2.2+2.4*((i*5+j)%5)*((i%3)/2+.3))*(desa?1.45:.8),(1.7+.8*(i%3))*(desa?1.2:.75),a,HJ[(i+j)%4],i%2)}
 for(let i=0;i<(hm?4:desa?12:7);i++){const a=i*2.39996+j*1.7,d=.30+.5*((i*7)%5)/4,x=Math.sin(a)*r*d,z=Math.cos(a)*r*d,y=-h*bw(Math.sin(a)*d,Math.cos(a)*d)-.03*r,L=5+((i*5+j)%4)*2.6;algBatang(K,[[x,y+1.2,z,.26],[x+.3*Math.sin(i*3),y-L*.45,z+.3*Math.cos(i),.13],[x+.7*Math.sin(i),y-L,z+.6*Math.cos(i*2),.03]],0x6a5840,4,4);if(i%2)algSulur(K,x,y+.6,z,L*.8,1.5,a,HJ[i%4],1)}
 // semak dan pohon: di pulau desa hanya di pinggir, supaya halaman desa lega
 for(let i=0;i<(hm?6:desa?16:8);i++){const a=i*(desa?2.39996:2.1)+j,d=desa?.86+.07*(i%3)/2:.62+.28*((i*3)%5)/4,[x,z]=tepi(a,d),s=(desa?1.9:r/16+.5)*(.8+.35*Math.sin(i*2.3+j));if(!algLapang(j,x,z,s))continue;hl.push([x,z,s*.8]);algGumpal(K,x,yt+s*.35,z,s*1.25,HJ[(i+j)%4],hm?6:11)}
 for(let i=0;i<(hm?2:desa?7:3);i++){const a=i*2.6+j*.9+.5,[x,z]=tepi(a,desa?.80:.62);if(!algLapang(j,x,z,.8))continue;hl.push([x,z,.7]);algPohon(K,x,yt,z,desa?1.7:Math.min(1.5,r/15),i+j)}
 for(let i=0;i<(hm?3:desa?9:3);i++){const a=i*2.6+j*.9,[x,z]=tepi(a,desa?.70:.66);if(!algLapang(j,x,z,.6))continue;agKelapa(K,x,z,.9+.2*(i%3),j+i,yt-.05)}
 if(!hm)for(let i=0;i<(desa?22:8);i++){const a=i*2.39996+1,[x,z]=tepi(a,desa?.62+.24*((i*7)%5)/4:.3+.5*((i*7)%5)/4);if(!algLapang(j,x,z,.2))continue;algSemak(K,x,z,.8+.5*Math.abs(Math.sin(i*3)),i+j,yt)}
 for(let i=0;i<(hm?3:desa?9:5);i++){const a=i*2.1+j*2,[x,z]=tepi(a,.90);if(!algLapang(j,x,z,1))continue;hl.push([x,z,1.2]);algBongkah(K,x,yt+.1,z,1.2+.6*(i%2),.8,1.1,i+j)}}

/* ---------- air terjun: tirai air berlapis, benang jatuh, dan kabut di ujungnya ---------- */
const algJatuhM=()=>ALG.jm||(ALG.jm=new THREE.ShaderMaterial({uniforms:Object.assign({uT:{value:0}},ALG.u),transparent:true,depthWrite:false,side:THREE.DoubleSide,
 vertexShader:'varying vec2 vU,vS;varying float jr;attribute vec2 aS;void main(){vU=uv;vS=aS;vec4 p=modelViewMatrix*vec4(position,1.);jr=-p.z;gl_Position=projectionMatrix*p;}',
 fragmentShader:`uniform sampler2D n;uniform float t,uH;uniform vec3 uK;uniform vec2 uF;varying vec2 vU,vS;varying float jr;
 void main(){float y=1.-vU.y,x=vU.x*vS.x,q=sqrt(y+.02)*vS.y;// makin ke bawah makin cepat, coraknya makin panjang
  float a=texture2D(n,vec2(x*.115,q*.060-t*.42)).a,b=texture2D(n,vec2(x*.31+.4,q*.085-t*.66)).a,c=uH>.5?texture2D(n,vec2(x*.83,q*.11-t*.95)).a:b,s=a*.45+b*.33+c*.32;
  float tp=min(vU.x,1.-vU.x)*2.,sb=smoothstep(0.,.22+.35*y,tp+(b-.5)*.5),pc=mix(.24,.50,smoothstep(.05,1.,y));
  float al=smoothstep(pc,pc+.26,s)*sb;al=mix(max(al,.72*sb),al,smoothstep(.0,.35,y));al*=1.-smoothstep(.55,1.,y)*.92;
  vec3 k=mix(vec3(.60,.76,.82),vec3(.98,.99,1.),smoothstep(.42,.72,s));k=mix(k,uK,smoothstep(uF.x,uF.y,jr));gl_FragColor=vec4(k,al*.92*(1.-.8*smoothstep(uF.x,uF.y,jr)));}`}));
// kabut: lembar yang selalu menghadap kamera, melayang naik dan memudar; satu gambar untuk satu air terjun
const algKabutM=()=>ALG.km||(ALG.km=new THREE.ShaderMaterial({uniforms:Object.assign({k:{value:rkAsapT}},ALG.u),transparent:true,depthWrite:false,
 vertexShader:'attribute vec2 aK;attribute vec3 aP;uniform float t;varying vec2 vU;varying float vA,jr;void main(){float f=fract(t*aP.z+aP.y);vec3 c=position+vec3(sin(aP.y*40.+t*.2)*aP.x*.35*f,aP.x*(f-.35)*.7,cos(aP.y*31.+t*.17)*aP.x*.35*f);vec4 p=modelViewMatrix*vec4(c,1.);p.xy+=aK*aP.x*(.55+f*.8);vU=aK+.5;vA=sin(f*3.1416);jr=-p.z;gl_Position=projectionMatrix*p;}',
 fragmentShader:'uniform sampler2D k;uniform vec3 uK;uniform vec2 uF;varying vec2 vU;varying float vA,jr;void main(){float a=texture2D(k,vU).a*vA*.46*smoothstep(1.,9.,jr);gl_FragColor=vec4(mix(vec3(.94,.97,.98),uK,smoothstep(uF.x,uF.y,jr)),a*(1.-.8*smoothstep(uF.x,uF.y,jr)));}'}));
function algKabut(G,L){const P=[],K_=[],Q=[],I=[];L.forEach(([x,y,z,s],i)=>{[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].forEach(e=>{P.push(x,y,z);K_.push(...e);Q.push(s,(i*.618)%1,.05+.03*((i*7)%3))});const o=i*4;I.push(o,o+1,o+2,o,o+2,o+3)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(K_,2));g.setAttribute('aP',new THREE.Float32BufferAttribute(Q,3));g.setIndex(I);g.computeBoundingSphere();g.boundingSphere.radius+=20;const m=new THREE.Mesh(g,algKabutM());m.renderOrder=2;m.userData.tanpaBayang=true;G.add(m);return m}
// tirai: lebar l, tinggi t, lengkung keluar k; lapis kedua sedikit di depan dengan corak lain
function algTirai(l,t,k,lp=2){const P=[],U=[],S=[],I=[],n=4,m=8;for(let q=0;q<lp;q++)for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,e=(u-.5)*2,w=l*(.80+.35*v)*(q?.62:1);P.push((u-.5)*w,-t*v*v*.55-t*v*.45,k*(1-Math.pow(1-v,2))+q*.5+(1-e*e)*l*.10);U.push(u,1-v);S.push(l*(q?.8:1)+q*3.7,Math.sqrt(t)*3.2+q*2.)}
 for(let q=0;q<lp;q++)for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=q*(m+1)*(n+1)+j*(n+1)+i;I.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('aS',new THREE.Float32BufferAttribute(S,2));g.setIndex(I);return new THREE.Mesh(g,algJatuhM())}
function algJatuh(G,r,j,L,desa){const hm=algRingan(),a=j*1.3+.4,S=Math.sin(a),C=Math.cos(a),l=desa?6+r*.12:3+r*.2,R_=algTepi(r,j,a),y=.80,q=algTirai(l,L,l*.55,hm?1:2);q.position.set(S*(R_-.6),y,C*(R_-.6));q.rotation.y=a;q.renderOrder=1;G.add(q);G.userData.terjun=algJatuhM();
 const M=[],n=hm?4:9;for(let i=0;i<n;i++)M.push([S*(R_+l*.5)+Math.sin(i*2.4)*l*.4,y-L*(.60+.40*i/n),C*(R_+l*.5)+Math.cos(i*2.4)*l*.4,l*(1.1+.9*i/n)]);algKabut(G,M);
 // kolam di atas pulau dan alirannya ke tepi
 const k=new THREE.Mesh(new THREE.CircleGeometry(r*.22,28).rotateX(-Math.PI/2),ALG.kolam);k.position.set(S*r*.62,y+.12,C*r*.62);const al=new THREE.Mesh(new THREE.PlaneGeometry(l*.8,R_-r*.78,1,1).rotateX(-Math.PI/2),algArusM());al.position.set(S*(R_+r*.78)/2,y+.13,C*(R_+r*.78)/2);al.rotation.y=a;G.add(k,al)}
const algArusM=()=>ALG.ar||(ALG.ar=new THREE.ShaderMaterial({uniforms:ALG.u,transparent:true,depthWrite:false,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D n;uniform float t;varying vec2 vU;void main(){float a=texture2D(n,vec2(vU.x*.35,vU.y*.5+t*.16)).a,b=texture2D(n,vec2(vU.x*.8,vU.y*.9+t*.25)).b;float e=smoothstep(0.,.3,min(vU.x,1.-vU.x)*2.+(a-.5)*.5);gl_FragColor=vec4(mix(vec3(.16,.40,.42),vec3(.92,.97,.97),smoothstep(.55,.8,a)*.6+(1.-smoothstep(.05,.3,b))*.4),.82*e);}'}));
// Air Terjun Senandung: menara tertinggi, tirai air dari ceruk di badannya, kolam, dan batu di sekelilingnya
AGB.air=function(K,H,o,X){agMenara(K,0,-10,1.8,7,X);X.halang(o[0],o[1]-10,14);const hm=algRingan(),G=new THREE.Group(),t=46,q=algTirai(5.4,t,1.5,hm?1:2);q.position.set(0,t,1.2);q.renderOrder=1;const k=new THREE.Mesh(new THREE.CircleGeometry(9.2,40).rotateX(-Math.PI/2),ALG.kolam);k.position.set(0,.09,4.6);G.add(q,k);
 const M=[];for(let i=0;i<(hm?5:12);i++)M.push([Math.sin(i*2.4)*2.6,.8+.9*(i%4),3.6+Math.cos(i*2.4)*2.2,3+1.6*(i%3)]);algKabut(G,M);rkG(H,G,o[0],o[1]);X.lampu(K,o,0,1,0,0xbff4ff,0,7);
 for(let i=0;i<(hm?9:18);i++){const a=i*.352+.15*Math.sin(i*5),d=9.1+.5*Math.sin(i*2.7);if(Math.abs(a-Math.PI)<.55)continue;const g=.45+.45*Math.abs(Math.sin(i*3.1));algBongkah(K,Math.sin(a)*d,.05,4+Math.cos(a)*d,g*1.2,g*.7,g,i);if(!hm&&i%3===0)algSemak(K,Math.sin(a)*(d+1.1),4+Math.cos(a)*(d+1.1),.7,i)}algBongkah(K,-6,.5,10,1.8,1.2,1.5,4)};

/* ---------- rumput tegak di sekitar pemain: satu gambar, letaknya mengulang mengikuti kamera ---------- */
function algRumput(H){const T=38,n=algRingan()?0:5200;if(!n)return;const P=[],W=[],g=new THREE.InstancedBufferGeometry(),r=ACAK(401);
 for(let i=0;i<6;i++){const a=i*2.4,d=.05+.10*(i%3)/2,l=.55+.45*r(),x=Math.sin(a)*d,z=Math.cos(a)*d,S=Math.sin(a),C=Math.cos(a),b=.030;P.push(x-C*b,0,z+S*b, x+C*b,0,z-S*b, x+S*.13*l*1.6,l,z+C*.13*l*1.6);W.push(0,0,1)}
 g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));g.setAttribute('aY',new THREE.Float32BufferAttribute(W,1));const A=new Float32Array(n*4);for(let i=0;i<n;i++){A[i*4]=r()*T;A[i*4+1]=r()*T;A[i*4+2]=r();A[i*4+3]=r()}g.setAttribute('aO',new THREE.InstancedBufferAttribute(A,4));g.instanceCount=n;
 const U={uPus:{value:new THREE.Vector3()},uPl:{value:AGI.filter((_,i)=>i!==9).map(([u,w,r])=>new THREE.Vector3(u,w,r))},uJl:{value:AGJ.filter(([a,b])=>a!==9&&b!==9).map(([a,b])=>new THREE.Vector4(AGI[a][0],AGI[a][1],AGI[b][0],AGI[b][1]))},uKs:{value:[[-168,22,9],[0,-24,10],[0,172,9.4],[-104,104,0]].map(q=>new THREE.Vector3(...q))},uDs:{value:new THREE.Vector4(0,0,0,0)}};ALG.ru=U;
 const m=new THREE.MeshLambertMaterial({color:0xffffff,side:THREE.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uT:ALG.u.t,uB:ALG.u.uB});const NP=U.uPl.value.length,NJ=U.uJl.value.length;
  s.vertexShader=`attribute float aY;attribute vec4 aO;uniform float uT;uniform vec3 uPus,uPl[${NP}],uKs[4];uniform vec4 uJl[${NJ}],uDs;varying vec3 vG;varying vec2 vL2;\n`+s.vertexShader.replace('#include <begin_vertex>',`vec2 q=uPus.xz+mod(aO.xy-uPus.xz,${T.toFixed(1)})-${(T/2).toFixed(1)};float e=-9.,jl=99.,dp=length(q-uPus.xz),y0=0.;
   if(uDs.z>0.){e=uDs.z*.86-length(q-uDs.xy);y0=uDs.w;jl=abs(length(q-uDs.xy)-uDs.z*.17)<2.?0.:9.;jl=min(jl,max(0.,length(q-uKs[3].xy)-uKs[3].z)*4.);}
   else{for(int i=0;i<${NP};i++)e=max(e,uPl[i].z-length(q-uPl[i].xy)-6.);for(int i=0;i<${NJ};i++){vec2 a=uJl[i].xy,b=uJl[i].zw-a;float k=clamp(dot(q-a,b)/dot(b,b),0.,1.);jl=min(jl,length(q-a-b*k));}for(int i=0;i<4;i++)jl=min(jl,max(0.,length(q-uKs[i].xy)-uKs[i].z)*4.+step(uKs[i].z,.1)*99.);}
   float bj=.5+.5*sin(q.x*.31+sin(q.y*.23)*2.)*sin(q.y*.27+1.),s=smoothstep(0.,1.5,e+aO.z*2.-1.)*smoothstep(1.5,3.4,jl+aO.z*1.2)*(1.-smoothstep(${(T*.34).toFixed(1)},${(T*.49).toFixed(1)},dp))*step(aO.w,.45+.75*bj);
   float ca=cos(aO.z*6.283),sa=sin(aO.z*6.283),tg=(.20+.26*aO.w)*(.7+.6*bj)*s;vec3 transformed=vec3(position.x*ca+position.z*sa,position.y,position.z*ca-position.x*sa)*vec3(s*1.15,tg,s*1.15);
   float an=sin(uT*1.6+q.x*.35+q.y*.22)+.5*sin(uT*3.1+aO.z*20.);transformed.x+=aY*aY*.055*an*s;transformed.z+=aY*aY*.03*an*s;transformed+=vec3(q.x,y0,q.y);vL2=q;
   vG=mix(vec3(.17,.24,.08),mix(vec3(.34,.47,.15),vec3(.56,.57,.25),aO.z*aO.z),aY)*(.80+.35*bj);`);
  s.fragmentShader='varying vec3 vG;varying vec2 vL2;uniform sampler2D uB;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=vG;float algS=1.-.62*texture2D(uB,vL2/640.+.5).a;').replace('getShadowMask()','getShadowMask()*algS').replace('( gl_FrontFacing ) ? vIndirectFront : vIndirectBack','vIndirectFront').replace('( gl_FrontFacing ) ? vLightFront : vLightBack','vLightFront')};
 const q=new THREE.Mesh(g,m);q.frustumCulled=false;q.castShadow=false;q.receiveShadow=true;rkG(H,q);ALG.rm=q}
function algRumputTick(H){const q=ALG.rm;if(!q)return;q.visible=!GFX.r&&!AGM.on;if(!q.visible)return;q.geometry.instanceCount=GFX.g?5200:2600;const U=ALG.ru,p=pl.position,f=cam.getWorldDirection(_alV);// pusat petak sedikit di depan pemain
 U.uPus.value.set(p.x-H.c[0]+f.x*9,0,p.z-H.c[1]+f.z*9);const D=p.y>20&&ALG.pl.find(d=>Math.abs(p.y-d.y)<8&&Math.hypot(p.x-H.c[0]-d.u,p.z-H.c[1]-d.w)<d.r+8);if(D){U.uDs.value.set(D.u,D.w,D.r,D.y);const j=AGW.findIndex(q=>q[0]===D.u&&q[1]===D.w),b=j*1.3+.4+j*.7;U.uKs.value[3].set(D.u+Math.sin(b)*D.r*.62,D.w+Math.cos(b)*D.r*.62,AGW[j][4]?D.r*.23:0)}else U.uDs.value.set(0,0,0,0)}

/* ---------- langit dan cahaya ---------- */
ARGA.o.kubah={a:[.17,.40,.74],b:[.50,.72,.90],c:[.80,.89,.92],L:ALG.T.toArray(),s:[.55,.50,.42],r:.99935,
 glsl:`k=mix(k,vec3(1.,.965,.89),pow(S,220.)*.75+pow(S,26.)*.22);k=mix(k,vec3(1.,.995,.97),smoothstep(.99930,.99955,S));if(y>.004){float w=y+.11;vec2 u=d.xz/w;float a=texture2D(N,u*.045+t*.00035).a,b=texture2D(N,u*.13+t*.0006).a,c=hl>1.5?texture2D(N,u*.42).a:.5,q=a*.58+b*.29+c*.13;vec2 e=L.xz/(L.y+.11)-u;e*=.16/max(length(e),.4);float q2=texture2D(N,(u+e)*.045+t*.00035).a*.58+(hl>1.5?texture2D(N,(u+e)*.13+t*.0006).a:b)*.29+.065;
  float tb=smoothstep(.465,.60,q)*smoothstep(.012,.13,y),sn=clamp(.62+(q-q2)*3.4,.25,1.);vec3 aw=mix(vec3(.60,.68,.78),vec3(1.02,1.,.96),sn);aw+=vec3(.30,.25,.16)*pow(S,14.)*(1.-tb*.6);k=mix(k,mix(aw,k,.12+.55*(1.-smoothstep(.02,.22,y))),tb*.90);
  float az=atan(d.x,-d.z)*1.27324,g1=.006+.30*max(0.,texture2D(N,vec2(az*1.,.13)).a-.56)*(.35+.9*texture2D(N,vec2(az*5.,.4)).a);k=mix(k,vec3(.63,.76,.83),smoothstep(g1+.0035,g1-.001,y)*.62*smoothstep(-.004,.014,y));}
 k=mix(k,vec3(.80,.89,.92),(1.-smoothstep(.0,.06,abs(y)))*.6);
 k=mix(k,mix(vec3(.80,.89,.92),vec3(.05,.24,.30),smoothstep(.24,.62,-y)),step(y,0.));`};
ARGA.o.cahaya=[0xc6dfe8,0xc4dcf2,0x6f8f7c,.66,0xffeccb,1.10,150,640];
ARGA.o.matahari=ALG.T.clone().multiplyScalar(130).toArray();
{const f=ARGA.o.bangun2;ARGA.o.bangun2=function(H,X){const m=H.kubah&&H.kubah.material;if(m){m.uniforms.N=PNTI.u.n;m.uniforms.hl=ALG.u.uH;m.fragmentShader='uniform sampler2D N;uniform float hl;'+m.fragmentShader;m.needsUpdate=true}f(H,X);algRumput(H)}}
// sesudah semuanya terpasang: tekstur teluk, bayangan daun mengikuti gambarnya
function algAkhir(H){const l=ALG.u.uB.value;ALG.u.uB.value=algTeluk();l&&l.dispose();H.G.traverse(o=>{if(o.isMesh&&o.material===tataM.agdaun)o.customDepthMaterial=ALG.dalam;else if(o.isMesh&&o.material===tataM.agakar)o.customDepthMaterial=ALG.dalamA})}
Object.assign(window.__wl,{ALG});
