/* =====================================================================
   MODEL ANJUNGAN (PUSAT KENDALI) v2.61: ruang kendali kapal Nusantara.
   Sumbu setempat: lantai y 0, kaca depan z 11.9, dinding x ±7.9, langit-langit y 5.5. Haluan = +z.
     kaBahan     cahaya ruangan dihitung sendiri: jendela, dua jalur lampu, hologram, pantulan ruangan di benda mengilap
     kpRuang     lantai, langit-langit, meja lengkung, stasiun awak, kursi kapten (satu mesh)
     kaGaris     jalur lampu yang warnanya mengikuti keadaan (biru biasa, kuning otomatis, merah siaga)
     kaMeja/kaHoloKapal  peta laut bercahaya di meja dan kapal hologram di atasnya
     kaLayar     layar kaca lengkung; kaPita: pita arah, laju, dan tinggi di kaca depan
     kaBidik     kurung sasaran di sekeliling musuh
   Kode pendar (aG) di kpRuang: 1 lampu, sekitar .5 layar kecil bergerak, 0 benda biasa.
   ===================================================================== */
const KAU={cL:{value:new THREE.Vector3()},t:KIU.t,si:KIU.si,sH:KIU.sH,sZ:KIU.sZ,sL:KIU.sL,g:{value:new THREE.Color(0x3fc7ff)},gk:{value:1},/* warna dan terang jalur lampu */sg:{value:0}/* siaga 0..1 */};
const kaBahan=()=>new THREE.ShaderMaterial({side:THREE.DoubleSide,extensions:{derivatives:true},uniforms:{uD:{value:kiTDerau()},cL:KAU.cL,t:KAU.t,si:KAU.si,sH:KAU.sH,sZ:KAU.sZ,sL:KAU.sL,gA:KAU.g,gk:KAU.gk,sg:KAU.sg},
 vertexShader:'attribute float aG;attribute vec3 color;varying vec3 p,n,c;varying float g;void main(){p=position;n=normal;c=color;g=aG;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
#define GAR (gA*gk)
uniform vec3 cL,sH,sZ,sL,gA;uniform float t,si,sg,gk;uniform sampler2D uD;varying vec3 p,n,c;varying float g;
float h1(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*4375.5);}
vec3 langit(vec3 d){vec3 k=mix(sH,sZ,pow(clamp(d.y,0.,1.),.6));return mix(k,sL,smoothstep(.0,-.10,d.y));}
/* warna yang terlihat di ujung sinar pantul di dalam ruangan */
vec3 ruang(vec3 o,vec3 d,float b){vec3 q=vec3(d.x>0.?7.9:-7.9,d.y>0.?5.45:.0,d.z>0.?11.8:-9.4),T=(q-o)/(d+vec3(1e-5));float m=min(T.x,min(T.y,T.z));vec3 h=o+d*m;vec3 w=vec3(.035,.045,.06);
 if(m==T.y&&d.y>0.){float s=1.-smoothstep(.10,.24+b,abs(abs(h.x)-4.4));s*=.35+.65*smoothstep(.0,.12+b,.5-abs(fract(h.z/4.)-.5)-.06);w+=vec3(.92,.97,1.)*s*(1.1-b)*(1.-.55*sg);w+=GAR*(1.-smoothstep(.03,.1+b,abs(abs(h.x)-7.3)))*.8;}
 else if(m!=T.y){float jd=smoothstep(.7,.9+b,h.y)*smoothstep(5.4,5.1-b,h.y);if(m==T.z&&d.z<0.)jd=0.;w=mix(w,langit(d),jd*.92);}
 return w;}
void main(){vec3 N=normalize(n),V=normalize(cL-p);if(dot(N,V)<0.)N=-N;vec3 a=c;float lt=step(.9,N.y)*step(p.y,.36),nb=texture2D(uD,p.xz*.21+p.y*.13).g,nh=texture2D(uD,(abs(N.y)>.6?p.xz:abs(N.x)>.6?p.zy:p.xy)*vec2(.9,.12)).r;
 float hal=.35;vec2 fw=fwidth(p.xz)+.001;
 if(lt>.5){vec2 q=abs(fract(p.xz/1.3+.5)-.5)*1.3;float s=max(1.-smoothstep(.008,.012+fw.x,q.x),1.-smoothstep(.008,.012+fw.y,q.y))*(1.-smoothstep(.1,.5,fw.x));vec2 id=floor(p.xz/1.3+.5);a*=.86+.26*h1(id);a=mix(a,vec3(.008),s*.8);hal=.8-.25*nb;}
 else a*=.93+.12*nh;
 /* cahaya: jendela depan dan samping, dua jalur lampu, meja hologram, lampu lantai */
 vec3 L=vec3(.42,.47,.55)*(.72+.28*N.y)*(1.-.35*sg);vec3 lg=mix(sH,vec3(1.),.15)*(.12+.88*si);
 L+=lg*(max(0.,N.z*.85+N.y*.35)*.75*exp(-(11.8-p.z)*.10)+max(0.,abs(N.x)*.5+N.y*.3)*.34*exp(-(7.9-abs(p.x))*.22));
 for(int i=0;i<2;i++){vec3 l=vec3(i==0?4.4:-4.4,5.4,p.z)-p;float r=length(l);L+=vec3(.95,.98,1.)*max(0.,dot(N,l/r)*.8+.2)*1.5/(1.+r*r*.16)*(1.-.5*sg);}
 {vec3 l=vec3(0.,1.9,8.1)-p;float r=length(l);L+=GAR*max(0.,dot(N,l/r)*.7+.3)*1.25/(1.+r*r*.7);}
 {float r=abs(7.55-abs(p.x))+p.y*.8;L+=GAR*.55/(1.+r*r*2.2);}
 L+=vec3(.8,.04,.03)*sg*(.35+.25*sin(t*5.));
 float ao=mix(.55,1.,smoothstep(.0,.55,p.y))*(lt>.5?1.8:1.);ao*=mix(.6,1.,smoothstep(0.,1.1,7.9-abs(p.x)))*mix(.62,1.,smoothstep(0.,1.,p.z+9.4));if(lt>.5)ao=mix(.62,1.,smoothstep(0.,1.1,7.9-abs(p.x)))*mix(.45,1.,smoothstep(.62,1.35,length(p.xz-vec2(0.,8.1))));
 vec3 o=a*L*min(ao,1.);float fr=.05+.95*pow(1.-clamp(dot(N,V),0.,1.),5.);float em=smoothstep(.12,.3,a.r-a.b);fr=mix(fr,.45,em*(1.-step(.05,g)));
 o+=ruang(p,reflect(-V,N),lt>.5?.06+nb*.12:.45)*fr*hal*mix(vec3(1.),a*1.6,em)*min(ao,1.);
 if(g>.4&&g<.7){/* layar kecil bergerak: grafik batang, garis denyut, dan daftar */
  vec2 q=abs(N.x)>.6?p.zy:p.xy;float j=h1(floor(q*vec2(.9,1.4))+3.);vec2 k=q*vec2(16.,22.);vec3 w=c;float b=0.;
  if(j<.36){float f=h1(vec2(floor(k.x),floor(t*2.+floor(k.x)*.37)));b=step(fract(q.y*1.6),f*.85)*step(.25,fract(k.x));}
  else if(j<.68){float y=fract(q.y*1.7)-.5,s=.22*sin(q.x*17.+t*4.)*sin(q.x*5.-t*1.7);b=1.-smoothstep(.02,.07,abs(y-s));b+=.18*step(.93,fract(k.x*.5))+.18*step(.93,fract(k.y*.5));}
  else{float f=h1(vec2(floor(k.y),floor(t*.7+floor(k.y)*.21)));b=step(.4,fract(k.y))*step(fract(q.x*1.3),.15+f*.7);}
  o=vec3(.006,.02,.035)+w*(.10+b*.95)+fr*.25*ruang(p,reflect(-V,N),.12);}
 else if(g>.7)o=c*(1.05+.1*sin(t*2.+p.x*4.+p.z*3.));
 gl_FragColor=vec4(o,1.);}`});
const _kaKot=()=>gget('kaKot',()=>new THREE.BoxGeometry(1,1,1));
// bagian lengkung mengelilingi titik (0, 0, 2): profil [jari-jari, tinggi], sudut ±u
const kaLengkung=(k,P,u,n)=>gget('kaL'+k+(GFX.r?'r':''),()=>{const g=new THREE.LatheGeometry(tajam(P).map(q=>new THREE.Vector2(q[0],q[1])),GFX.r?Math.ceil(n/2):n,-u,u*2);g.translate(0,0,2);return g});
const kpRuang=()=>gget('kpRuang'+(GFX.r?'r':''),()=>{const R=new Rakit(),hm=GFX.r,[A,B_,C,D,E]=[0x3a4754,0x55636f,0x1c242c,0x8593a0,0xf0bb42],K=_kaKot(),kt=(w,x,y,z,a,b,c,r=[0,0,0],g=0)=>R.ta(K,w,[x,y,z],r,[a,b,c],{g});
 // lantai, tangga ke tempat kemudi, karpet lampu
 kt(0x2a343e,0,.02,1.2,15.8,.08,21.6);R.ta(cylG(2.5,2.62,.14,hm?24:48),0x43505c,[0,.1,6.6]);R.ta(cylG(2.2,2.3,.12,hm?24:48),0x2f3a45,[0,.2,6.6]);
 // langit-langit: panel berundak, rusuk, saluran kabel
 kt(0x4a5865,0,5.58,1.1,15.8,.1,21.6);for(let i=0;i<6;i++){const z=-8.2+i*3.8;kt(D,0,5.36,z,15.8,.34,.26);kt(C,0,5.17,z,15.8,.05,.12)}
 [-1,1].forEach(s=>{kt(A,s*4.4,5.46,1.1,1.5,.18,21);for(let i=0;i<5;i++)kt(0xf2faff,s*4.4,5.35,-6.3+i*3.8,.42,.05,2.7,[0,0,0],1);kt(B_,s*7.35,5.2,1.1,.95,.6,21.4,[0,0,s*.5]);R.ta(cylG(.09,.09,21,8),E,[s*6.4,5.3,1.1],[Math.PI/2,0,0]);R.ta(cylG(.13,.13,21,8),D,[s*6.1,5.34,1.1],[Math.PI/2,0,0])});
 R.ta(cylG(1.5,1.75,.3,hm?20:40),B_,[0,5.36,8.1]);R.ta(cylG(1.1,.8,.24,hm?20:40),C,[0,5.14,8.1]);R.ta(cylG(.5,.5,.05,24),0x9fe8ff,[0,5,8.1],[0,0,0],1,{g:1});for(let i=0;i<3;i++)R.ta(cylG(.07,.07,.5,8),D,[Math.sin(i*2.09)*1.25,5.1,8.1+Math.cos(i*2.09)*1.25]);
 // ambang jendela dan dinding bawah
 [-1,1].forEach(s=>{kt(B_,s*7.75,.45,1.1,.35,.9,21.4);kt(D,s*7.62,.92,1.1,.6,.07,21.4)});kt(B_,0,.45,11.65,15.6,.9,.35);kt(D,0,.92,11.5,15.6,.07,.6);
 // dinding belakang: pintu geser, lemari server, pipa
 kt(0x4a5865,0,2.7,-9.45,15.8,5.5,.2);kt(D,0,1.6,-9.2,2.7,3.2,.25);[-1,1].forEach(s=>{kt(A,s*.58,1.5,-9.05,1.1,2.9,.12);kt(E,s*.1,1.5,-8.98,.06,2.6,.03);[2.75,4.45,6.15].forEach((x,i)=>{R.ta(pelat(1.5,3.3,.8,.07),C,[s*x,1.7,-9]);kt(D,s*x,3.4,-9,1.56,.08,.86);for(let j=0;j<(hm?4:9);j++){kt(A,s*x,.45+j*(hm?.72:.32),-8.58,1.3,hm?.5:.24,.04);[-.5,-.36,.44].forEach((q,m)=>kt([0x4fe3a0,0x3fc7ff,0xffb53f][(i+j*2+m)%3],s*x+q,.45+j*(hm?.72:.32),-8.55,.07,.05,.03,[0,0,0],1))}});R.ta(cylG(.1,.1,5.4,8),D,[s*7.3,2.7,-9.2]);R.ta(cylG(.07,.07,5.4,8),E,[s*7.1,2.7,-9.2])});
 // meja kendali utama melengkung: badan, permukaan miring, bibir lembut
 R.ta(kaLengkung('badan',[[7.62,.0],[7.5,.1],[7.62,.16],[7.58,.86],[7.2,.98],[7.18,1.06],[7.26,1.09],[8.45,1.36],[8.62,1.52],[8.74,1.52],[8.8,1.4],[8.8,0]],.86,40),A);R.ta(kaLengkung('bibir',[[7.17,1],[7.12,1.04],[7.17,1.09],[7.24,1.1]],.86,40),D);R.ta(kaLengkung('muka',[[7.32,1.115],[8.4,1.365]],.85,40),0x0f151b);
 const di=(u,r,y,f)=>R.di([Math.sin(u)*r,y,2+Math.cos(u)*r],[0,u,0],1,k=>k.di([0,0,0],[-.23,0,0],1,f)),W=[0x3fc7ff,0x4fe3a0,0xffb53f,0xff5a4a,0xe8f2f8];
 for(let i=-4;i<=4;i++){const u=i*.19;di(u,8.05,1.29,k=>{k.ta(K,C,[0,.0,0],[0,0,0],[1.3,.03,.62]);k.ta(K,i%2?0x2fb0e6:0x35c794,[0,.02,0],[0,0,0],[1.2,.015,.52],{g:.5})});
  di(u,7.52,1.17,k=>{const n=hm?5:10;for(let j=0;j<n;j++)for(let m=0;m<(hm?1:2);m++)k.ta(K,(j*3+m*5+i+8)%4?0x3c4a57:W[(j+i+m+9)%5],[-.58+j*1.16/(n-1),.02,-.07+m*.13],[0,0,0],[.085,.035,.075],{g:(j*3+m*5+i+8)%4?0:1})});
  if(!hm&&i%2)di(u+.095,7.72,1.215,k=>{[-.09,.09].forEach((x,m)=>{k.ta(K,C,[x,.01,0],[0,0,0],[.04,.02,.3]);k.ta(pelat(.11,.07,.08,.02),m?E:0xd8e0e6,[x,.045,-.06+m*.1])})});if(!hm&&!(i%2))di(u+.095,7.72,1.215,k=>[-.08,.08].forEach(z=>{k.ta(cylG(.055,.06,.07,14),D,[0,.04,z]);k.ta(K,0xffffff,[0,.078,z+.03],[0,0,0],[.012,.01,.045])}))}
 // meja hologram
 R.ta(bubut(tajam([[1.22,.24],[1.16,.3],[.78,.42],[.7,.9],[1.02,1.06],[1.2,1.1],[1.24,1.2],[1.14,1.26],[1.08,1.22]]),hm?24:48),B_,[0,0,8.1]);R.ta(TRS(1.18,.03,6,hm?24:48),E,[0,1.24,8.1],[Math.PI/2,0,0]);for(let i=0;i<8;i++){const q=i*.785+.39;R.ta(K,0x9fe8ff,[Math.sin(q)*1.23,1.15,8.1+Math.cos(q)*1.23],[0,q,0],[.18,.035,.02],{g:1})}
 // panggung kemudi: dudukan tuas kiri dan kanan
 [-1,1].forEach(s=>{R.di([s*.86,.26,6.1],[0,s*-.18,0],1,k=>{k.ta(pelat(.42,.95,.8,.09,.8,.9),B_,[0,.47,0]);k.ta(pelat(.5,.12,.95,.05),A,[0,1,.0]);k.ta(K,0x9fe8ff,[0,.93,-.44],[0,0,0],[.36,.02,.02],{g:1});k.ta(cylG(.13,.16,.08,18),D,[0,1.09,.12]);for(let i=0;i<3;i++)k.ta(K,W[(i+(s>0?0:2))%5],[-.12+i*.12,1.07,-.26],[0,0,0],[.07,.03,.07],{g:1})})});
 // kursi kapten di belakang
 R.di([0,.1,-1.9],null,1,k=>{k.ta(cylG(1.5,1.6,.16,hm?20:40),B_,[0,0,0]);k.ta(cylG(.42,.55,.2,20),D,[0,.16,0]);k.ta(cylG(.17,.17,.6,14),D,[0,.5,0]);k.ta(pelat(1.15,.28,1.15,.12),0x24364a,[0,.95,0]);k.ta(pelat(1.05,1.75,.3,.13,.84,.9),0x24364a,[0,1.9,-.62],[-.14,0,0]);k.ta(pelat(.7,.42,.24,.1),0x35506c,[0,2.95,-.78],[-.14,0,0]);k.ta(pelat(.16,1.5,.05,.02),E,[0,1.95,-.44],[-.14,0,0]);[-1,1].forEach(s=>{k.ta(pelat(.24,.14,1.05,.06),B_,[s*.74,1.4,0]);k.ta(K,0x2fb0e6,[s*.74,1.48,.26],[0,0,0],[.2,.012,.34],{g:.5});k.ta(pelat(.12,.5,.3,.05),D,[s*.74,1.12,-.1])})});
 // stasiun awak: tiga di tiap sisi, dua layar miring, papan tombol, kursi
 [-1,1].forEach(s=>[-5.6,-1.6,2.4].forEach((z,i)=>R.di([s*6.75,0,z],[0,s*Math.PI/2,0],1,k=>{k.ta(pelat(3.2,.9,.85,.08),A,[0,.5,.25]);k.ta(pelat(3.3,.09,1.05,.04),B_,[0,1,.1]);k.ta(K,0x9fe8ff,[0,.2,-.19],[0,0,0],[3,.03,.02],{g:1});
   [-1,1].forEach(x=>k.di([x*.82,1.62,.38],[0,x*.22,0],1,q=>{q.ta(pelat(1.52,.95,.08,.04),C,[0,0,0],[.12,0,0]);q.ta(K,[0x2fb0e6,0x35c794,0x5aa9ff][(i+(x>0?1:0))%3],[0,0,-.055],[.12,0,0],[1.4,.83,.01],{g:.5});q.ta(cylG(.05,.07,.35,8),D,[0,-.52,.06])}));
   k.ta(K,C,[0,1.06,-.2],[-.12,0,0],[1.7,.04,.34]);if(!hm)for(let a=0;a<12;a++)for(let b=0;b<3;b++)k.ta(K,(a*5+b*7+i)%9?0x46535f:W[(a+b)%5],[-.72+a*.13,1.095,-.3+b*.1],[-.12,0,0],[.1,.02,.075],{g:(a*5+b*7+i)%9?0:1});
   k.di([0,0,-1.75],null,1,q=>{q.ta(cylG(.07,.07,.5,10),D,[0,.42,0]);q.ta(cylG(.38,.42,.07,18),C,[0,.12,0]);q.ta(pelat(.72,.14,.7,.06),0x2c4259,[0,.72,0]);q.ta(pelat(.66,.85,.13,.06),0x2c4259,[0,1.28,-.36],[-.1,0,0])})})));
 // pegangan tangan dan lampu tiang
 [-1,1].forEach(s=>{for(let i=0;i<3;i++)R.ta(cylG(.03,.035,.95,8),D,[s*2.9,.55,4.6+i*1.5]);R.ta(cylG(.04,.04,3.2,10),E,[s*2.9,1.03,6.1],[Math.PI/2,0,0])});return R.jadi()});
/* jalur lampu berwarna keadaan */
const kaGaris=()=>{const R=new Rakit(),K=_kaKot(),k=(x,y,z,a,b,c)=>R.ta(K,0xffffff,[x,y,z],[0,0,0],[a,b,c]);[-1,1].forEach(s=>{k(s*7.56,.1,1.1,.05,.07,21);k(s*7.28,4.92,1.1,.06,.05,21);k(s*7.33,.97,1.1,.03,.03,21)});k(0,.1,11.44,15,.07,.05);k(0,.97,11.22,15,.03,.03);k(0,5.05,11.5,15,.05,.05);
 R.ta(TRS(2.42,.025,6,GFX.r?24:64),0xffffff,[0,.18,6.6],[Math.PI/2,0,0]);R.ta(TRS(2.12,.018,6,GFX.r?24:64),0xffffff,[0,.265,6.6],[Math.PI/2,0,0]);R.ta(kaLengkung('sinar',[[7.555,.8],[7.545,.835]],.86,40),0xffffff);R.ta(kaLengkung('sinar2',[[7.49,.06],[7.485,.1]],.86,40),0xffffff);
 const g=R.jadi();return new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{gA:KAU.g,gk:KAU.gk},vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 gA;uniform float gk;void main(){gl_FragColor=vec4(gA*(.55+.75*gk)+.12*gk,1.);}'}))};

/* ---------- hologram ---------- */
const KAHB=(o={})=>Object.assign({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor},o);
// peta laut di meja: lingkaran 1,08 m = 430 m di dunia, selalu searah kapal
const KAMR=430,kaMeja=()=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1.08,GFX.r?28:56).rotateX(-Math.PI/2),new THREE.ShaderMaterial(KAHB({extensions:{derivatives:true},uniforms:{k:{value:new THREE.Vector4(0,0,0,0)},t:KIU.t,b:{value:new THREE.Vector4(KNB.x0,KNB.x1,KNB.z0,KNB.z1)},a:{value:new THREE.Vector4(KNB.a0,KNB.a1,KNB.b0,KNB.b1)},gA:KAU.g,w:{value:new THREE.Vector3()}},
 vertexShader:'varying vec2 q;void main(){q=position.xz/1.08;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform vec4 k,b,a;uniform vec3 gA,w;uniform float t;varying vec2 q;
float kotak(vec2 p,vec4 r){vec2 c=vec2(r.x+r.y,r.z+r.w)*.5,h=vec2(r.y-r.x,r.w-r.z)*.5,d=abs(p-c)-h;return max(d.x,d.y);}
void main(){float r=length(q);if(r>1.)discard;vec2 l=q*${KAMR}.;float c=cos(k.z),s=sin(k.z);vec2 p=vec2(k.x+l.x*c+l.y*s,k.y-l.x*s+l.y*c);float f=length(fwidth(p))*.9+.4;
 float gr=max(1.-smoothstep(0.,f,abs(fract(p.x/60.+.5)-.5)*60.),1.-smoothstep(0.,f,abs(fract(p.y/60.+.5)-.5)*60.));float pt=-548.+14.*sin(p.y*.021)+7.*sin(p.y*.05),da=smoothstep(-f,f,p.x-pt);
 vec3 o=mix(vec3(.01,.10,.17),vec3(.20,.17,.08),da)+gA*gr*.16;o+=vec3(1.,.85,.5)*(1.-smoothstep(1.,1.+f*1.6,abs(p.x-pt)));
 float g1=kotak(p,b),g2=kotak(p,a);o+=vec3(1.,.72,.2)*(1.-smoothstep(1.2,1.2+f,abs(g1)))*step(.4,fract((p.x+p.y)/22.));o+=vec3(.15,.9,.5)*((1.-smoothstep(1.2,1.2+f,abs(g2)))*.9+step(g2,0.)*.10);
 float u=atan(q.x,q.y),sw=fract((u-t*1.1)/6.28318);o+=gA*pow(sw,7.)*.35;o+=gA*(1.-smoothstep(.004,.02,abs(fract(r*4.)-.5)*.25))*.14;
 if(w.z>.5){float d=length(p-w.xy);o+=vec3(1.,.8,.25)*(1.-smoothstep(2.,2.+f,abs(d-14.-5.*sin(t*5.))))+vec3(1.,.8,.25)*(1.-smoothstep(4.,4.+f,d));vec2 e=w.xy-k.xy,v=p-k.xy;float h=clamp(dot(v,e)/max(dot(e,e),1.),0.,1.);o+=vec3(1.,.8,.25)*(1.-smoothstep(1.5,1.5+f,length(v-e*h)))*step(.5,fract(h*length(e)/18.-t*2.));}
 o+=gA*smoothstep(.95,.99,r)*.9;gl_FragColor=vec4(o,.86);}`})));m.position.set(0,1.27,8.1);m.renderOrder=3;return m};
// kapal hologram: geladak, lambung, empat cincin, menara, meriam
const kaHoloKapal=()=>{const g=gget('kaHolo',()=>{const R=new Rakit(),s=new THREE.Shape();KIB.tepi.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));const d=new THREE.ExtrudeGeometry(s,{depth:3,bevelEnabled:false});d.rotateX(-Math.PI/2);R.ta(d,0xffffff,[0,17,0]);const h=new THREE.CylinderGeometry(22,9,17,GFX.r?12:20,1,true);h.scale(1,1,6);R.ta(h,0xffffff,[0,9,-8]);KIB.bilah.forEach(([x,z])=>{R.ta(new THREE.CylinderGeometry(26,24,9,GFX.r?18:32,1,true),0xffffff,[x,13,z]);R.ta(new THREE.BoxGeometry(40,3,9),0xffffff,[Math.sign(x)*30,12,z]);for(let i=0;i<4;i++)R.ta(new THREE.BoxGeometry(48,.8,5),0xffffff,[x,13,z],[0,i*.785,0])});
  R.ta(new THREE.BoxGeometry(15,18,38),0xffffff,[41,29,-3]);R.ta(new THREE.BoxGeometry(17,8,22),0xffffff,[41,41,-2]);R.ta(new THREE.CylinderGeometry(.8,2,24,8),0xffffff,[41,57,-5]);KIB.meriam.forEach(([x,z,a])=>R.di([x,20,z],[0,a,0],1,k=>{k.ta(new THREE.BoxGeometry(12,6,13),0xffffff,[0,4,0]);k.ta(new THREE.BoxGeometry(8,1.6,17),0xffffff,[0,5,13])}));return R.jadi()});
 const m=new THREE.Mesh(g,new THREE.ShaderMaterial(KAHB({side:THREE.DoubleSide,uniforms:{gA:KAU.g,t:KIU.t,hp:{value:1}},vertexShader:'varying vec3 p,n,v;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}',
  fragmentShader:'uniform vec3 gA;uniform float t,hp;varying vec3 p,n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),1.6);float s=.72+.28*step(.35,fract(p.y*.32-t*.9)),w=exp(-pow(fract(p.z/300.+.5-t*.22)-.5,2.)*900.);vec3 c=mix(vec3(1.,.25,.15),gA,smoothstep(.2,.7,hp))+.15;gl_FragColor=vec4(c*(.10+.72*f+.5*w)*s,.42+.35*f);}'})));m.scale.setScalar(.0078);m.renderOrder=5;return m};
// kerucut cahaya dari meja ke proyektor
const kaKerucut=()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.35,1.02,3.7,GFX.r?20:40,1,true).translate(0,3.12,0),new THREE.ShaderMaterial(KAHB({side:THREE.DoubleSide,uniforms:{gA:KAU.g,t:KIU.t},vertexShader:'varying vec3 p,n,v;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}',fragmentShader:'uniform vec3 gA;uniform float t;varying vec3 p,n,v;void main(){float f=abs(dot(normalize(n),normalize(v)));float y=(p.y-1.27)/3.7;float a=atan(p.x,p.z);gl_FragColor=vec4(gA*f*f*(.10*pow(1.-y,2.)+.02)*(.7+.3*sin(a*18.+t*2.)),0.);}'})));m.position.set(0,0,8.1);m.renderOrder=6;return m};

/* ---------- layar kaca lengkung ---------- */
const kaLayar=(tx,u0,v0,u1,v1,w,h,lk=.1)=>{const g=new THREE.PlaneGeometry(w,h,GFX.r?8:16,1),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,x*x*lk);u.setXY(i,u0+(u1-u0)*u.getX(i),v0+(v1-v0)*u.getY(i))}
 const m=new THREE.Mesh(g,new THREE.ShaderMaterial(KAHB({side:THREE.DoubleSide,uniforms:{x:{value:tx},gA:KAU.g,t:KIU.t,r:{value:new THREE.Vector4(u0,v0,u1,v1)}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D x;uniform vec3 gA;uniform vec4 r;uniform float t;varying vec2 q;void main(){vec2 k=(q-r.xy)/(r.zw-r.xy),e=min(k,1.-k);vec3 c=texture2D(x,q).rgb;float tp=1.-smoothstep(.0,.012,min(e.x,e.y*.75));float g=smoothstep(.02,.35,max(c.r,max(c.g,c.b)));c=c*1.12+gA*tp*.9+gA*.05*(1.-smoothstep(0.,.02,abs(fract(t*.12)-k.y)));gl_FragColor=vec4(c,mix(.76,.96,max(g,tp)));}'})));m.renderOrder=4;return m};

/* ---------- pita penunjuk di kaca depan ---------- */
function kaPita(){const G=new THREE.Group(),T=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t},F=(c,s)=>{c.font=`900 ${s}px Nunito,Arial,sans-serif`;c.textAlign='center';c.textBaseline='middle'};
 // pita arah: satu putaran penuh = lebar tekstur
 const ta=T(2048,64,(c,w,h)=>{c.fillStyle='#fff';F(c,30);for(let d=0;d<360;d+=5){const x=d/360*w;c.fillRect(x-1.5,d%15?46:36,3,d%15?18:28)}for(let d=0;d<360;d+=15){const n={0:'U',45:'TL',90:'T',135:'TG',180:'S',225:'BD',270:'B',315:'BL'}[d],x=d/360*w;if(n){F(c,34);c.fillText(n,x,18);if(!d)c.fillText(n,w,18)}else{F(c,22);c.fillText(d,x,20)}}});
 const tl=(maks,lk,bs)=>T(128,1024,(c,w,h)=>{c.fillStyle='#fff';F(c,38);for(let v=0;v<=maks;v+=lk){const y=h-24-v/maks*(h-48);c.fillRect(bs?0:w-30,y-2,v%(lk*2)?18:30,4);if(!(v%(lk*2)))c.fillText(v,bs?76:50,y)}});
 const M=(tx,w,h,ky)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.ShaderMaterial(KAHB({uniforms:{x:{value:tx},o:{value:0},gA:KAU.g},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform sampler2D x;uniform vec3 gA;uniform float o;varying vec2 q;void main(){vec2 u=${ky};float a=0.;if(u.y>0.&&u.y<1.)a=texture2D(x,u).a;vec2 e=abs(q-.5)*2.;float f=${w>h?'1.-smoothstep(.72,1.,e.x)':'1.-smoothstep(.76,1.,e.y)'};float j=${w>h?'(1.-smoothstep(.0,.006,abs(q.x-.5)))':'(1.-smoothstep(.0,.008,abs(q.y-.5)))'};vec3 c=mix(vec3(.72,.95,1.),gA,.25)*a+vec3(1.,.78,.25)*j;float k=max(a,j);gl_FragColor=vec4(mix(vec3(.01,.05,.09),c,k),max(.66,k))*f;}`})));m.renderOrder=3;m.userData.nc=true;m.rotation.y=Math.PI;G.add(m);return m};
 const a=M(ta,4.3,.34,'vec2(o+(q.x-.5)*.30,q.y)'),l=M(tl(160,10,0),.5,2.3,'vec2(q.x,o+(q.y-.5)*.42)'),g=M(tl(130,10,1),.5,2.3,'vec2(q.x,o+(q.y-.5)*.42)');a.position.set(0,4.72,11.3);l.position.set(1.8,3.2,11.3);g.position.set(-1.8,3.2,11.3);
 return Object.assign(G,{atur:(d,v,t)=>{a.material.uniforms.o.value=d/360;l.material.uniforms.o.value=(24+Math.min(160,v)/160*976)/1024;g.material.uniforms.o.value=(24+t/130*976)/1024}})}

/* ---------- kurung sasaran di sekeliling musuh ---------- */
const kaBidik=()=>{const m=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial(KAHB({depthTest:false,uniforms:{t:KIU.t,as:{value:1}},vertexShader:'uniform float as;varying vec2 q;varying float b;void main(){q=position.xy;vec4 c=projectionMatrix*viewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);b=length(instanceMatrix[0].xyz);float s=max(.034,b*1.25/max(c.w,1.)*1.7);c.xy+=position.xy*s*c.w*vec2(1./as,1.);gl_Position=c;}',
 fragmentShader:'uniform float t;varying vec2 q;varying float b;void main(){vec2 a=abs(q);float e=max(a.x,a.y),w=b>20.?.03:.10;float k=step(1.-w,e)*step(b>20.?.72:.5,min(a.x,a.y));if(k<.5)discard;vec3 c=b>20.?vec3(1.,.45,.95):vec3(1.,.30,.22);gl_FragColor=vec4(c*(.85+.25*sin(t*9.)),.95);}'})),15);m.count=0;m.frustumCulled=false;m.renderOrder=8;m.userData.nc=true;return m};
