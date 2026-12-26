/* =====================================================================
   EKSPEDISI BINTANG v2.62 — kapal induk Nusantara menjelajah antariksa. Bagian A: panggung.
     EB        keadaan misi: on, kapal (p letak, q arah, v laju), sektor yang sedang dimuat
     EBS/EBK   adegan dan kamera antariksa sendiri. Kapal Nusantara (KI.G) dipinjam ke EBS hanya selama digambar,
               lalu dikembalikan ke scene, jadi gerak kapal di dunia (dan yang dilihat pemain lain) tidak berubah.
     ebSektor  memuat langit (kubus dipanggang sekali), bintang, matahari, planet (permukaan dipanggang ke tekstur), asteroid
     ebFx      partikel cahaya dan asap sendiri, ebPel peluru cahaya, ebLedak ledakan
   Koordinat: 1 satuan = 1 m, kapal mulai di (0,0,0) menghadap +z. Bagian B: kemudi dan tempur. Bagian C: bab cerita.
   ===================================================================== */
const EB={on:false,t:0,p:new THREE.Vector3(),q:new THREE.Quaternion(),qv:new THREE.Quaternion(),v:70,mesin:1,sek:null,mat:L=>L,lampu:[],gelap:0};
// kapal yang dikemudikan pemain di antariksa: Nusantara, atau Sabit Perak bila berangkat dari anjungannya (hz_zzzzzzz_g_kemudi_sabit.js)
const KPNUS={id:'nus',nama:'Nusantara',dk:KIB.dk,el:[70,38,150,15,-4],ep:[118,74,205,14,-4],r:170,kam:1,rudal:KIB.rudal,inti:[0,4,150],turun:[12,30],G:()=>KI.G,tg:()=>KI.tg,kc:()=>KI.kc,dalam:(x,z,m)=>kpDalam(x,z,m)};let KPB=KPNUS;
const EBS=new THREE.Scene(),EBK=new THREE.PerspectiveCamera(60,1,4,120000);EBS.autoUpdate=true;
const _eb1=new THREE.Vector3(),_eb2=new THREE.Vector3(),_eb3=new THREE.Vector3(),_eb4=new THREE.Vector3(),_ebq=new THREE.Quaternion(),_ebo=new THREE.Object3D(),_ebc=new THREE.Color(),_ebm=new THREE.Matrix4();
const ebHalus=!GFX.r&&!HEMAT;
// cahaya: langit biru tua dari atas, pantulan ungu dari bawah, dan satu matahari yang memberi bayangan
const EBH=new THREE.HemisphereLight(0x6f86b8,0x1c1426,.5),EBD=new THREE.DirectionalLight(0xfff2dc,1.7);EBD.castShadow=ebHalus;
if(ebHalus){EBD.shadow.mapSize.set(GFX.g?2048:1024,GFX.g?2048:1024);Object.assign(EBD.shadow.camera,{left:-190,right:190,top:190,bottom:-190,near:20,far:1500});EBD.shadow.bias=-.0006;EBD.shadow.normalBias=.4}
EBS.add(EBH,EBD,EBD.target);

/* ---------- derau bersama untuk semua bahan antariksa ---------- */
const EB_DERAU=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1.,0.,0.)),f.x),mix(h3(i+vec3(0.,1.,0.)),h3(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h3(i+vec3(0.,0.,1.)),h3(i+vec3(1.,0.,1.)),f.x),mix(h3(i+vec3(0.,1.,1.)),h3(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
float fb3(vec3 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*n3(p);p=p*2.07+vec3(4.1,1.3,7.7);a*=.5;}return s/.875;}
vec2 kawah(vec3 p){vec3 i=floor(p),f=fract(p);float d=9.,r=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(float(x),float(y),float(z)),o=vec3(h3(i+g),h3(i+g+7.1),h3(i+g+13.3));float e=length(g+o-f);float s=.25+.25*h3(i+g+21.);if(e/s<d){d=e/s;r=h3(i+g+3.3);}}return vec2(d,r);}`;
const ebPanggang=(isi,w,h)=>{const rt=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,wrapS:THREE.RepeatWrapping,depthBuffer:false,stencilBuffer:false});
 const m=new THREE.ShaderMaterial({vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:EB_DERAU+'\nvarying vec2 q;\n'+isi,depthTest:false,depthWrite:false});m.toneMapped=false;
 const s=new THREE.Scene(),k=new THREE.OrthographicCamera(-1,1,1,-1,0,1),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);const ac=R.autoClear,lt=R.getRenderTarget();
 try{R.setRenderTarget(rt);R.autoClear=true;R.render(s,k)}finally{R.setRenderTarget(lt);R.autoClear=ac}m.dispose();q.geometry.dispose();return rt};

/* ---------- langit: nebula dan pita galaksi dipanggang ke kubus sekali per sektor ---------- */
const ebLangitM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{a:{value:new THREE.Color()},b:{value:new THREE.Color()},c:{value:new THREE.Color()},s:{value:new THREE.Vector3(0,0,1)},sc:{value:new THREE.Color()},sd:{value:1},ax:{value:new THREE.Vector3(.3,1,.2).normalize()}},
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:EB_DERAU+`uniform vec3 a,b,c,s,sc,ax;uniform float sd;varying vec3 d;
void main(){vec3 v=normalize(d);float g=dot(v,ax),pita=exp(-g*g*10.);
 float n=fb(v*1.9+sd),m=fb(v*5.1-sd*1.3),w=fb(v*1.05+vec3(sd,2.,-sd));
 vec3 k=vec3(.0035,.005,.012);
 k+=a*pow(smoothstep(.36,.84,n*.75+w*.35),2.)*.8;
 k+=b*pow(smoothstep(.48,.93,w*.55+m*.55),2.6)*.7;
 k+=c*pita*(.08+.30*smoothstep(.38,.82,m))*(.6+.4*n);
 k*=1.-.65*pita*smoothstep(.52,.74,fb(v*7.3+3.));
 float st=pow(h3(floor(v*900.)),220.)*.5;k+=vec3(st)*pita;
 float q=max(dot(v,s),0.);k+=sc*(pow(q,5.)*.05+pow(q,40.)*.08);
 gl_FragColor=vec4(k,1.);}`});ebLangitM.toneMapped=false;
const ebKubus=(()=>{let rt=null,cc=null,sc=null;return(W,L)=>{const n=HEMAT?256:GFX.r?512:1024;if(!rt){rt=new THREE.WebGLCubeRenderTarget(n,{format:THREE.RGBFormat,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter});cc=new THREE.CubeCamera(1,200,rt);sc=new THREE.Scene();const m=new THREE.Mesh(new THREE.SphereGeometry(100,48,24),ebLangitM);m.frustumCulled=false;sc.add(m)}
 const U=ebLangitM.uniforms;U.a.value.setHex(W.n[0]);U.b.value.setHex(W.n[1]);U.c.value.setHex(W.n[2]);U.s.value.copy(L);U.sc.value.setHex(W.sc);U.sd.value=W.sd||1;if(W.ax)U.ax.value.set(...W.ax).normalize();
 const ac=R.autoClear;try{R.autoClear=true;cc.update(R,sc)}finally{R.autoClear=ac}EBS.background=rt.texture}})();

/* ---------- bintang tajam (titik) dan matahari ---------- */
const EBST=(()=>{const n=HEMAT?1400:GFX.r?2400:4200,P=new Float32Array(n*3),C=new Float32Array(n*3),S=new Float32Array(n),r=ACAK(71),ax=new THREE.Vector3(.3,1,.2).normalize(),v=new THREE.Vector3();
 for(let i=0;i<n;i++){do{v.set(r()*2-1,r()*2-1,r()*2-1)}while(v.lengthSq()>1||v.lengthSq()<.01);v.normalize();if(r()<.45){v.addScaledVector(ax,-v.dot(ax)*(.75+r()*.25)).normalize()}P.set([v.x,v.y,v.z],i*3);const k=r(),c=k<.12?[1,.72,.55]:k<.3?[1,.92,.8]:k<.75?[1,1,1]:[.72,.84,1];C.set(c,i*3);S[i]=.7+Math.pow(r(),5)*3.4}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setAttribute('aS',new THREE.BufferAttribute(S,1));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},px:{value:1}},vertexShader:'attribute float aS;attribute vec3 color;uniform float t,px;varying vec3 c;varying float k;void main(){c=color;k=.75+.25*sin(t*(1.+aS)+position.x*91.);vec4 p=modelViewMatrix*vec4(position*90000.,1.);gl_Position=projectionMatrix*p;gl_PointSize=aS*px*1.6;}',
  fragmentShader:'varying vec3 c;varying float k;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float a=smoothstep(1.,0.,d);a*=a;gl_FragColor=vec4(c*a*k,1.);}'});m.toneMapped=false;
 const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=-9;EBS.add(o);return o})();
const ebSinarM=(isi)=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},c:{value:new THREE.Color()},o:{value:1}},vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t,o;uniform vec3 c;varying vec2 q;void main(){float d=length(q);'+isi+'}'});m.toneMapped=false;return m};
const EBMT=(()=>{const g=new THREE.Group(),a=new THREE.Mesh(new THREE.PlaneGeometry(1,1),ebSinarM('float an=atan(q.y,q.x);float sn=.5+.5*sin(an*14.+t*.2)*sin(an*5.-t*.13);float k=exp(-d*d*260.)*1.6+exp(-d*7.)*.55+exp(-d*2.4)*.16+sn*exp(-d*5.5)*.22*smoothstep(1.,.2,d);vec3 w=mix(c,vec3(1.),exp(-d*d*120.));gl_FragColor=vec4(w*k*o*smoothstep(1.,.85,d),1.);'));a.renderOrder=-8;a.frustumCulled=false;g.add(a);g.userData.a=a;EBS.add(g);return g})();

/* ---------- planet: permukaan dipanggang sekali, lalu diberi cahaya, awan, dan atmosfer ---------- */
const EB_RUPA={
 bumi:`vec3 d=arah();float n=fb(d*2.1+3.),n2=fb(d*6.+11.),da=smoothstep(.505,.53,n+n2*.08-.03*abs(d.y));
 vec3 laut=mix(vec3(.012,.05,.16),vec3(.03,.16,.34),smoothstep(.42,.505,n));vec3 dr=mix(vec3(.13,.29,.10),vec3(.50,.41,.24),smoothstep(.45,.7,fb(d*3.3+7.)));dr=mix(dr,vec3(.33,.27,.2),smoothstep(.6,.75,n2));
 vec3 k=mix(laut,dr,da);float es=smoothstep(.80,.86,abs(d.y)+n2*.08);k=mix(k,vec3(.92,.95,.98),es);
 float aw=smoothstep(.56,.8,fb(d*3.6+vec3(9.,1.,4.))*.8+fb(d*11.)*.3)*.82;gl_FragColor=vec4(k,aw);`,
 bulan:`vec3 d=arah();float n=fb(d*2.4+5.);vec3 k=mix(vec3(.30,.30,.31),vec3(.58,.57,.55),smoothstep(.38,.6,n));
 for(int i=0;i<2;i++){float f=i==0?6.:17.;vec2 c=kawah(d*f+float(i)*9.);float r=smoothstep(.95,.6,c.x),b=smoothstep(.62,.95,c.x)*smoothstep(1.15,.95,c.x);k*=mix(1.,.72,r*(i==0?.8:.5));k+=vec3(.10)*b*(i==0?1.:.6);}
 k*=.85+.3*n3(d*60.);gl_FragColor=vec4(k,0.);`,
 mars:`vec3 d=arah();float n=fb(d*2.3+1.),n2=fb(d*7.+4.);vec3 k=mix(vec3(.56,.24,.10),vec3(.76,.42,.20),smoothstep(.4,.7,n));k=mix(k,vec3(.30,.14,.08),smoothstep(.56,.68,fb(d*1.6+8.))*.8);
 float lb=abs(d.y+.04+.03*sin(atan(d.z,d.x)*3.));k=mix(k,vec3(.24,.11,.06),smoothstep(.022,.0,lb)*step(0.,d.x)*.85);
 vec2 c=kawah(d*9.);k*=mix(1.,.8,smoothstep(.9,.5,c.x)*.6);k=mix(k,vec3(.95,.93,.9),smoothstep(.86,.9,abs(d.y)+n2*.05));
 float aw=smoothstep(.62,.8,fb(d*3.+2.))*.35;gl_FragColor=vec4(k,aw);`,
 jupiter:`vec3 d=arah();float la=asin(d.y),lo=atan(d.z,d.x);float w=la+.07*fb(d*vec3(2.,9.,2.)+1.)+.03*fb(d*vec3(8.,30.,8.));
 float b=sin(w*16.)*.5+.5,b2=sin(w*37.+1.)*.5+.5;vec3 k=mix(vec3(.80,.70,.55),vec3(.55,.37,.24),smoothstep(.35,.75,b));k=mix(k,vec3(.95,.92,.86),smoothstep(.7,.95,b2)*.55);k=mix(k,vec3(.42,.30,.22),smoothstep(.9,1.,b)*.4);
 vec2 e=vec2(lo-.9,(la+.36)*2.3);float rd=length(e);float sp=smoothstep(.28,.16,rd);float sw=fb(vec3(e*9.,1.)+vec3(rd*6.));k=mix(k,mix(vec3(.72,.30,.17),vec3(.88,.55,.38),sw),sp);
 k*=.92+.16*n3(d*40.);gl_FragColor=vec4(k,0.);`,
 europa:`vec3 d=arah();float n=fb(d*2.+2.);vec3 k=mix(vec3(.80,.76,.69),vec3(.92,.90,.86),smoothstep(.4,.65,n));k=mix(k,vec3(.62,.48,.34),smoothstep(.6,.72,fb(d*3.+6.))*.5);
 for(int i=0;i<3;i++){float l=abs(fb3(d*(3.+float(i)*2.3)+float(i)*4.)-.5);k=mix(k,vec3(.52,.33,.20),smoothstep(.018,.0,l)*(.75-float(i)*.15));}gl_FragColor=vec4(k,0.);`,
 saturnus:`vec3 d=arah();float la=asin(d.y);float w=la+.03*fb(d*vec3(2.,10.,2.));float b=sin(w*22.)*.5+.5;vec3 k=mix(vec3(.86,.77,.56),vec3(.74,.62,.42),smoothstep(.3,.8,b));k=mix(k,vec3(.92,.86,.68),smoothstep(.8,1.,sin(w*51.)*.5+.5)*.35);
 k=mix(k,vec3(.62,.66,.60),smoothstep(.75,.9,d.y)*.5);gl_FragColor=vec4(k,0.);`,
 titan:`vec3 d=arah();float n=fb(d*2.5);vec3 k=mix(vec3(.62,.42,.16),vec3(.80,.58,.25),n);gl_FragColor=vec4(k,.55+.3*fb(d*4.));`,
 proxima:`vec3 d=arah();float n=fb(d*2.2+21.),n2=fb(d*7.+2.),da=smoothstep(.49,.52,n);vec3 laut=mix(vec3(.02,.08,.10),vec3(.05,.22,.24),smoothstep(.4,.49,n));vec3 dr=mix(vec3(.42,.20,.12),vec3(.30,.12,.22),smoothstep(.4,.7,fb(d*3.+1.)));dr=mix(dr,vec3(.16,.10,.12),smoothstep(.62,.75,n2));
 vec3 k=mix(laut,dr,da);k=mix(k,vec3(.85,.9,.95),smoothstep(.55,.72,-d.x+n2*.2)*.8);float aw=smoothstep(.5,.75,fb(d*3.+5.))*.7;gl_FragColor=vec4(k,aw);`,
 noxara:`vec3 d=arah();float n=fb(d*2.6+13.),n2=fb(d*8.+1.);vec3 k=mix(vec3(.05,.03,.08),vec3(.20,.12,.26),smoothstep(.35,.7,n));vec2 c=kawah(d*7.);k*=mix(1.,.6,smoothstep(.9,.5,c.x));
 float l=abs(fb3(d*4.+2.)-.5),l2=abs(fb3(d*9.+7.)-.5);float u=smoothstep(.03,.0,l)+smoothstep(.015,.0,l2)*.6;gl_FragColor=vec4(k,clamp(u,0.,1.));`};
const ebPlanetM=(map,o)=>{const m=new THREE.ShaderMaterial({uniforms:{m:{value:map},L:{value:new THREE.Vector3()},A:{value:new THREE.Color(o.atm||0x6fa8ff)},ak:{value:o.ak??1},em:{value:o.em||0},aw:{value:o.aw||0},t:{value:0},sc:{value:new THREE.Color(1,1,1)}},
 vertexShader:'varying vec3 vn,vw;varying vec2 vu;void main(){vu=uv;vn=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`uniform sampler2D m;uniform vec3 L,A,sc;uniform float ak,em,aw,t;varying vec3 vn,vw;varying vec2 vu;
void main(){vec3 N=normalize(vn),V=normalize(cameraPosition-vw);vec4 s=texture2D(m,vu);float l=dot(N,L),lt=smoothstep(-.18,.3,l);
 vec3 k=s.rgb*(.010+1.05*max(l,0.)*sc);
 if(aw>0.){float c=texture2D(m,vu+vec2(t*.004,0.)).a*aw;k=mix(k,vec3(.92,.95,1.)*(.012+.85*max(l+.05,0.))*sc,c);}
 if(em>0.){k+=s.a*em*vec3(1.,.22,.85)*(1.-lt*.75);}
 float f=pow(1.-max(dot(N,V),0.),4.);k+=A*f*(lt*.9+.03)*ak;
 k+=vec3(1.)*pow(max(dot(reflect(-L,N),V),0.),60.)*.12*lt*aw;
 gl_FragColor=vec4(k,1.);}`});m.toneMapped=false;return m};
const ebAtmM=(o)=>{const m=new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{L:{value:new THREE.Vector3()},A:{value:new THREE.Color(o.atm||0x6fa8ff)},k:{value:o.ak??1},km:{value:Math.sqrt(1-1/Math.pow(o.tebal||1.07,2))}},
 vertexShader:'uniform float km;varying vec3 vn,vw;varying float e;void main(){vn=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;vec3 vv=normalize((viewMatrix*vec4(vn,0.)).xyz);e=pow(clamp(-vv.z/km,0.,1.),1.7);gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'uniform vec3 L,A;uniform float k;varying vec3 vn,vw;varying float e;void main(){float l=smoothstep(-.35,.45,dot(normalize(vn),L));gl_FragColor=vec4(A*e*(l*1.1+.03)*k,1.);}'});m.toneMapped=false;return m};
const ebCincinM=(o)=>{const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,depthWrite:false,uniforms:{L:{value:new THREE.Vector3()},P:{value:new THREE.Vector3()},R:{value:o.r},a:{value:o.c0},b:{value:o.c1}},
 vertexShader:'varying vec3 vw;varying float rr;void main(){rr=length(position.xy);vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:EB_DERAU+`uniform vec3 L,P;uniform float R,a,b;varying vec3 vw;varying float rr;void main(){float u=(rr-a)/(b-a);if(u<0.||u>1.)discard;
 float g=.55+.45*sin(u*140.)*sin(u*37.+1.)+(n3(vec3(u*260.,0.,0.))-.5)*.6;g*=smoothstep(0.,.05,u)*smoothstep(1.,.92,u);g*=1.-.85*smoothstep(.02,0.,abs(u-.62));g*=1.-.5*smoothstep(.015,0.,abs(u-.3));
 vec3 c=mix(vec3(.82,.74,.58),vec3(.58,.50,.40),n3(vec3(u*40.,1.,0.)));vec3 d=vw-P;float bl=dot(d,L);float sd=length(d-L*bl);float sh=bl<0.?smoothstep(R*.96,R*1.02,sd):1.;
 gl_FragColor=vec4(c*(.08+.95*sh),clamp(g,0.,1.)*.85);}`});m.toneMapped=false;return m};
function ebPlanet(o){const n=HEMAT?512:GFX.r?1024:2048,rt=ebPanggang(`vec3 arah(){float ph=q.x*6.2831853,th=(1.-q.y)*3.14159265;return vec3(-cos(ph)*sin(th),cos(th),sin(ph)*sin(th));}\nvoid main(){${EB_RUPA[o.j]}}`,n,n/2);
 const g=new THREE.Group(),s=GFX.r?64:112,b=new THREE.Mesh(new THREE.SphereGeometry(o.r,s,s/2),ebPlanetM(rt.texture,o));g.add(b);g.position.set(...o.p);if(o.miring)b.rotation.set(...o.miring);b.rotation.y+=o.putar||0;
 let a=null;if(o.ak!==0){a=new THREE.Mesh(new THREE.SphereGeometry(o.r*(o.tebal||1.07),64,32),ebAtmM(o));g.add(a)}
 let c=null;if(o.cincin){const[a0,b0]=o.cincin,q=new THREE.Mesh(new THREE.RingGeometry(o.r*a0,o.r*b0,GFX.r?96:192,1),ebCincinM({r:o.r,c0:o.r*a0,c1:o.r*b0}));q.rotation.set(-Math.PI/2+.42,0,.18);g.add(q);c=q}
 g.userData={b,a,c,rt,o};EBS.add(g);return g}

/* ---------- asteroid ---------- */
const ebBatuG=s=>{const g=new THREE.IcosahedronGeometry(1,GFX.r?1:2),p=g.attributes.position,v=new THREE.Vector3(),r=ACAK(s),A=[...Array(6)].map(()=>[new THREE.Vector3(r()*2-1,r()*2-1,r()*2-1).normalize(),.25+r()*.5,r()*.3]);
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();let k=1;A.forEach(([d,w,h])=>{const q=v.dot(d);if(q>1-w)k-=h*Math.pow((q-(1-w))/w,2)});k+=Math.sin(v.x*5.1+s)*Math.sin(v.y*4.3)*Math.sin(v.z*6.7)*.12;v.multiplyScalar(k);v.y*=.8+r()*.1;p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
const ebBatuM=new THREE.MeshPhongMaterial({color:0xffffff,flatShading:true,shininess:4,specular:0x222222});
const EBA={L:[],M:[]};// L: {x,y,z,r,hp,ax,ay,az,s,m,i}
function ebAsteroid(o){EBA.M.forEach(m=>{EBS.remove(m);m.geometry.dispose()});EBA.M=[];EBA.L=[];if(!o)return;const N=Math.round(o.n*(HEMAT?.35:GFX.r?.55:1)),r=ACAK(o.s||9),k=3;
 for(let j=0;j<k;j++){const m=new THREE.InstancedMesh(ebBatuG(17+j*31),ebBatuM,Math.ceil(N/k)+1);/* tempat warna untuk semua batu: r128 hanya membuat sebanyak count saat warna pertama dipasang */m.setColorAt(0,_ebc.setRGB(1,1,1));m.count=0;m.castShadow=false;m.receiveShadow=false;m.frustumCulled=false;EBS.add(m);EBA.M.push(m)}
 for(let i=0;i<N;i++){let x,y,z;if(o.bentuk==='sabuk'){const a=r()*6.283,d=o.R+(r()-.5)*o.w;x=o.c[0]+Math.cos(a)*d;z=o.c[2]+Math.sin(a)*d;y=o.c[1]+(r()-.5)*o.h}else{const t=r();x=o.a[0]+(o.b[0]-o.a[0])*t+(r()-.5)*o.w;y=o.a[1]+(o.b[1]-o.a[1])*t+(r()-.5)*o.h;z=o.a[2]+(o.b[2]-o.a[2])*t+(r()-.5)*o.w}
  const R_=o.r0+Math.pow(r(),3.2)*(o.r1-o.r0),m=i%k,q={x,y,z,r:R_,hp:R_>34?R_*1.6:R_*.6,ax:r()*6.3,ay:r()*6.3,az:r()*6.3,s:(r()-.5)*.25/Math.sqrt(R_/20),m,i:EBA.M[m].count++,c:.45+r()*.35,w:r()};EBA.L.push(q);if(o.es)EBA.M[m].setColorAt(q.i,_ebc.setRGB(.75+q.c*.3,.82+q.c*.25,.9+q.c*.15));else EBA.M[m].setColorAt(q.i,_ebc.setRGB(q.c*1.06,q.c*(.92+q.w*.1),q.c*(.82+q.w*.08)))}
 EBA.M.forEach(m=>{m.instanceColor.needsUpdate=true});ebAsteroidTick(0)}
function ebAsteroidTick(dt){for(const q of EBA.L){const m=EBA.M[q.m];if(q.mati){_ebo.scale.setScalar(0)}else{q.ax+=q.s*dt;q.ay+=q.s*dt*.7;_ebo.scale.setScalar(q.r)}_ebo.position.set(q.x,q.y,q.z);_ebo.rotation.set(q.ax,q.ay,q.az);_ebo.updateMatrix();m.setMatrixAt(q.i,_ebo.matrix)}EBA.M.forEach(m=>m.instanceMatrix.needsUpdate=true)}

/* ---------- debu yang lewat (rasa laju) dan lorong lompat bintang ---------- */
const EBDB=(()=>{const n=HEMAT?250:GFX.r?400:700,P=new Float32Array(n*3),r=ACAK(3);for(let i=0;i<n*3;i++)P[i]=r()*1400;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{o:{value:new THREE.Vector3()},c:{value:new THREE.Color(0xb8c8e0)},px:{value:1}},vertexShader:'uniform vec3 o;uniform float px;varying float a;void main(){vec3 p=mod(position-o,1400.)-700.;vec4 v=modelViewMatrix*vec4(p+o,1.);float d=length(p);a=smoothstep(700.,250.,d)*smoothstep(10.,60.,d);gl_Position=projectionMatrix*v;gl_PointSize=clamp(1400./-v.z,1.,4.)*px;}',
  fragmentShader:'uniform vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*a*smoothstep(1.,0.,d)*.55,1.);}'});m.toneMapped=false;const o=new THREE.Points(g,m);o.frustumCulled=false;EBS.add(o);return o})();
const EBWR=(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.BackSide,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},o:{value:0},c:{value:new THREE.Color(0x7fc8ff)}},
 vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:EB_DERAU+'uniform float t,o;uniform vec3 c;varying vec2 q;void main(){float a=q.x*6.2831853;float s=n3(vec3(floor(q.x*90.),q.y*14.+t*9.,0.));float g=pow(s,6.)*3.;float b=n3(vec3(q.x*12.,q.y*3.-t*2.,1.));vec3 k=mix(c,vec3(.75,.55,1.),b)*(g+b*.18)*smoothstep(0.,.25,q.y)*smoothstep(1.,.7,q.y);gl_FragColor=vec4(k*o,1.);}'});m.toneMapped=false;
 const w=new THREE.Mesh(new THREE.CylinderGeometry(520,520,9000,48,1,true).rotateX(Math.PI/2),m);w.visible=false;w.frustumCulled=false;w.renderOrder=7;EBS.add(w);return w})();

/* ---------- efek: partikel cahaya (dijumlah), asap (bening), dan pecahan ---------- */
const ebFxM=(tambah)=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:tambah?THREE.AdditiveBlending:THREE.NormalBlending,
 vertexShader:'attribute vec4 aW;varying vec3 c;varying vec4 w;varying vec2 q;void main(){c=instanceColor;w=aW;q=position.xy*2.;vec4 o=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz),an=aW.z;vec2 p=mat2(cos(an),-sin(an),sin(an),cos(an))*position.xy;o.xy+=p*s;gl_Position=projectionMatrix*o;}',
 fragmentShader:tambah?'varying vec3 c;varying vec4 w;varying vec2 q;void main(){float d=length(q),k=0.;if(w.y<.5)k=exp(-d*d*4.)+exp(-d*d*28.)*.8;else if(w.y<1.5)k=smoothstep(.12,.0,abs(d-.82))*smoothstep(1.,.9,d)*1.2+exp(-d*d*6.)*.12;else{k=exp(-q.x*q.x*36.)*smoothstep(1.,.15,abs(q.y))*1.3;}k*=smoothstep(1.,.86,d);vec3 z=mix(c,vec3(1.,.97,.9),exp(-d*d*30.)*(1.-w.x));gl_FragColor=vec4(z*k*w.w,1.);}'
 :'varying vec3 c;varying vec4 w;varying vec2 q;void main(){float d=length(q);float n=.55+.45*sin(q.x*5.+w.z*7.)*sin(q.y*4.3-w.z*5.);float a=smoothstep(1.,.25,d)*(.7+.3*n)*w.w;gl_FragColor=vec4(c,a*.85);}'});m.toneMapped=false;return m};
const ebFxBuat=(n,tambah)=>{const g=new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1,1)),w=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);w.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aW',w);
 const m=new THREE.InstancedMesh(g,ebFxM(tambah),n);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.setColorAt(0,_ebc.set(0xffffff));m.count=0;m.frustumCulled=false;m.renderOrder=tambah?9:8;EBS.add(m);return{m,w,L:[],n}};
const EBFX={g:ebFxBuat(HEMAT?260:GFX.r?420:900,true),s:ebFxBuat(HEMAT?90:GFX.r?160:360,false)};
// o: v kecepatan, t umur, s ukuran awal, s1 ukuran akhir, c warna, c1 warna akhir, a terang, k jenis (0 bola, 1 cincin, 2 garis), d redam
function ebFx(x,y,z,o,asap){const S=asap?EBFX.s:EBFX.g;if(S.L.length>=S.n){if(asap)return;S.L.shift()}S.L.push({x,y,z,vx:o.v?o.v[0]:0,vy:o.v?o.v[1]:0,vz:o.v?o.v[2]:0,t:0,T:o.t||1,s:o.s||4,s1:o.s1??o.s??4,c:new THREE.Color(o.c??0xffffff),c1:new THREE.Color(o.c1??o.c??0xffffff),a:o.a??1,k:o.k||0,d:o.d??.6,r:o.r??Math.random()*6.28,vr:o.vr||0,ar:o.ar})}
function ebFxTick(dt){for(const S of[EBFX.g,EBFX.s]){let n=0;const M=S.m,W=S.w.array;S.L=S.L.filter(q=>{q.t+=dt;const u=q.t/q.T;if(u>=1)return true;const k=Math.pow(1-q.d,dt);q.vx*=k;q.vy*=k;q.vz*=k;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.r+=q.vr*dt;return true}).filter(q=>q.t<q.T);
  for(const q of S.L){const u=q.t/q.T,s=q.s+(q.s1-q.s)*Math.pow(u,.6);_ebo.position.set(q.x,q.y,q.z);_ebo.rotation.set(0,0,0);_ebo.scale.setScalar(s);_ebo.updateMatrix();M.setMatrixAt(n,_ebo.matrix);_ebc.copy(q.c).lerp(q.c1,u);M.setColorAt(n,_ebc);
   let r=q.r;if(q.k===2){_eb1.set(q.vx,q.vy,q.vz).applyMatrix4(EBK.matrixWorldInverse).sub(_eb2.set(0,0,0).applyMatrix4(EBK.matrixWorldInverse));r=Math.atan2(_eb1.y,_eb1.x)-Math.PI/2}
   const a=S===EBFX.g?q.a*(1-u)*(u<.08?u/.08:1):q.a*Math.min(1,u*6)*(1-u);W[n*4]=u;W[n*4+1]=q.k;W[n*4+2]=r;W[n*4+3]=a;n++}
  M.count=n;if(n){M.instanceMatrix.needsUpdate=true;M.instanceColor.needsUpdate=true;S.w.needsUpdate=true}}}
// pecahan logam dan batu yang berputar
const EBPC=(()=>{const n=GFX.r?60:160,g=new THREE.TetrahedronGeometry(1,0),m=new THREE.InstancedMesh(g,new THREE.MeshPhongMaterial({color:0xffffff,flatShading:true,shininess:30}),n);m.count=0;m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.setColorAt(0,_ebc.set(0xffffff));EBS.add(m);return{m,L:[],n}})();
function ebPecah(x,y,z,n,s,c,v){for(let i=0;i<n;i++){if(EBPC.L.length>=EBPC.n)EBPC.L.shift();const a=new THREE.Vector3(serak(1),serak(1),serak(1)).normalize().multiplyScalar(v*(.4+Math.random()*.8));EBPC.L.push({x,y,z,vx:a.x,vy:a.y,vz:a.z,s:s*(.4+Math.random()*.9),t:0,T:2+Math.random()*2.5,rx:Math.random()*6,ry:Math.random()*6,wx:serak(5),wy:serak(5),c:c,api:Math.random()<.45})}}
function ebPecahTick(dt){let n=0;const M=EBPC.m;EBPC.L=EBPC.L.filter(q=>(q.t+=dt)<q.T);for(const q of EBPC.L){q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.rx+=q.wx*dt;q.ry+=q.wy*dt;const u=q.t/q.T;_ebo.position.set(q.x,q.y,q.z);_ebo.rotation.set(q.rx,q.ry,0);_ebo.scale.setScalar(q.s*(u>.8?(1-u)*5:1));_ebo.updateMatrix();M.setMatrixAt(n,_ebo.matrix);M.setColorAt(n++,_ebc.setHex(q.c));
  if(q.api&&ebHalus&&Math.random()<dt*14)ebFx(q.x,q.y,q.z,{t:.5,s:q.s*1.6,s1:q.s*.4,c:0xffb04a,c1:0x802010,a:.8*(1-u)})}M.count=n;if(n){M.instanceMatrix.needsUpdate=true;M.instanceColor.needsUpdate=true}}
// lampu sesaat: kilat meriam dan ledakan menerangi lambung kapal (memakai empat lampu bahan kapal)
function ebLampu(v,c,r,T){const L=EB.lampu;if(L.length>=4)L.sort((a,b)=>a.k-b.k).shift();L.push({x:v.x,y:v.y,z:v.z,c:new THREE.Color(c),r,T,t:0,k:1})}
// ledakan berlapis: kilat, bola api, percikan, cincin, asap, dan pecahan
function ebLedak(x,y,z,s=10,c=0xff8a3a,o={}){const q=ebHalus?1:.55,n=v=>Math.max(1,Math.round(v*q));
 ebFx(x,y,z,{t:.28,s:s*2.2,s1:s*3.4,c:0xffffff,c1:c,a:1.4});ebFx(x,y,z,{t:.9,s:s*.6,s1:s*3,c:0xfff0c0,c1:c,a:.9,k:1,d:0});
 for(let i=n(8);i--;){const a=_eb1.set(serak(1),serak(1),serak(1)).normalize().multiplyScalar(s*(1+Math.random()*2.2));ebFx(x+a.x*.2,y+a.y*.2,z+a.z*.2,{v:[a.x,a.y,a.z],t:.6+Math.random()*.6,s:s*(.7+Math.random()*.7),s1:s*1.8,c:0xffd27a,c1:0xa8240a,a:.9,d:.9})}
 for(let i=n(14);i--;){const a=_eb1.set(serak(1),serak(1),serak(1)).normalize().multiplyScalar(s*(6+Math.random()*10));ebFx(x,y,z,{v:[a.x,a.y,a.z],t:.4+Math.random()*.5,s:s*.35,s1:s*.1,c:0xfff3c4,c1:0xff7a20,a:1.2,k:2,d:.4})}
 for(let i=n(6);i--;){const a=_eb1.set(serak(1),serak(1),serak(1)).normalize().multiplyScalar(s*(.6+Math.random()*1.2));ebFx(x+a.x,y+a.y,z+a.z,{v:[a.x,a.y,a.z],t:2.4+Math.random()*1.6,s:s*1.1,s1:s*3.4,c:o.asap??0x3a3640,c1:0x16151a,a:.55,d:.35,vr:serak(.6)},true)}
 if(o.pecah!==0)ebPecah(x,y,z,n(o.pecah??6),s*.18,o.pc??0x3a2a4a,s*2.2);ebLampu(_eb1.set(x,y,z),c,s*9,.5);
 const d=EBK.position.distanceTo(_eb1.set(x,y,z));if(d<2600)bunyi('ledak',{v:Math.min(1,.25+s/60)*Math.max(.12,1-d/2600),acak:.12})}

/* ---------- peluru cahaya (pita yang selalu menghadap kamera) ---------- */
const EBPL=(()=>{const n=420,m=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,1),kiPelM(),n);m.setColorAt(0,_ebc.set(0xffffff));m.count=0;m.frustumCulled=false;m.renderOrder=9;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);EBS.add(m);return{m,L:[],n}})();
// o: d arah satuan, v laju, c warna, w lebar, l panjang, T umur, kawan (1 = dari Nusantara), rusak, tj() sasaran kejar
function ebPel(a,o){if(EBPL.L.length>=EBPL.n)return null;const q=Object.assign({x:a.x,y:a.y,z:a.z,t:0,T:o.T||2.6},o);q.d=q.d.clone();EBPL.L.push(q);return q}
function ebPelGambar(){let n=0;const M=EBPL.m;for(const q of EBPL.L){_ebo.position.set(q.x,q.y,q.z);_ebo.rotation.set(0,0,0);_ebo.lookAt(q.x+q.d.x,q.y+q.d.y,q.z+q.d.z);_ebo.scale.set(q.w*1.9,q.w*1.9,q.l);_ebo.updateMatrix();M.setMatrixAt(n,_ebo.matrix);M.setColorAt(n++,_ebc.setHex(q.c))}M.count=n;if(n){M.instanceMatrix.needsUpdate=true;M.instanceColor.needsUpdate=true}}

/* ---------- api mesin dan perisai Nusantara di antariksa ---------- */
const EBMS=(()=>{const g=new THREE.Group(),m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},o:{value:1},b:{value:0}},
 vertexShader:'varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t,o,b;varying vec3 q;void main(){float z=clamp(-q.z,0.,1.),r=length(q.xy);float k=pow(1.-z,1.5)*(.8+.2*sin(z*30.-t*50.))*.55;vec3 c=mix(vec3(1.,.5,.18),vec3(.55,.85,1.),clamp(b+.25,0.,1.));c=mix(c,vec3(1.),pow(1.-z,6.));gl_FragColor=vec4(c*k*o,1.);}'});m.toneMapped=false;
 const L=[[-17,9,4.6],[0,10.5,5.4],[17,9,4.6],[-9,1.6,3.2],[9,1.6,3.2]],G=new THREE.CylinderGeometry(1,.12,1,20,6,true).rotateX(Math.PI/2).translate(0,0,-.5);
 g.userData.L=L.map(([x,y,r])=>{const q=new THREE.Mesh(G,m);q.position.set(x,y,-153);q.userData.r=r;q.frustumCulled=false;q.renderOrder=6;g.add(q);return q});
 const s=new THREE.Mesh(new THREE.SphereGeometry(1,GFX.r?32:64,GFX.r?16:32),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},o:{value:0},h:{value:Array.from({length:6},()=>new THREE.Vector4(0,0,0,-1))}},
  vertexShader:'varying vec3 q,n,w;void main(){q=position;n=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);w=-v.xyz;gl_Position=projectionMatrix*v;}',
  fragmentShader:EB_DERAU+`uniform float t,o;uniform vec4 h[6];varying vec3 q,n,w;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(w))),2.5);vec3 p=q*vec3(8.,8.,14.);float x=abs(fract(p.x+p.z*.5)-.5)+abs(fract(p.y)-.5);float hx=smoothstep(.06,.0,abs(x-.5))*.35;
  float r=0.;for(int i=0;i<6;i++){float a=t-h[i].w;if(a<0.||a>1.2)continue;float d=distance(normalize(q),h[i].xyz);r+=smoothstep(.12,0.,abs(d-a*.9))*(1.-a/1.2)*1.6+exp(-d*d*60.)*(1.-a/1.2)*.8;}
  float k=(f*.85+hx*(.25+f)+.06)*o+r*max(o,.35);vec3 c=mix(vec3(.25,.75,1.),vec3(.85,.95,1.),r);gl_FragColor=vec4(c*k,1.);}`}));s.material.toneMapped=false;s.scale.set(118,74,205);s.position.set(0,14,-4);s.renderOrder=8;s.frustumCulled=false;s.visible=false;g.add(s);g.userData.s=s;
 g.matrixAutoUpdate=false;EBS.add(g);return g})();
let ebHitI=0;function ebPerisaiKena(lokal){const h=EBMS.userData.s.material.uniforms.h.value[ebHitI++%6];_eb1.copy(lokal).sub(EBMS.userData.s.position).divide(EBMS.userData.s.scale).normalize();h.set(_eb1.x,_eb1.y,_eb1.z,EB.t)}

/* ---------- sektor: langit, matahari, planet, asteroid ---------- */
function ebSektor(W){const S=EB.sek;if(S){S.P.forEach(g=>{EBS.remove(g);g.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose()});g.userData.rt&&g.userData.rt.dispose()})}
 const L=new THREE.Vector3(...W.L).normalize();ebKubus(W,L);EB.sek={W,P:(W.planet||[]).map(ebPlanet),L};EBMT.position.copy(L).multiplyScalar(80000);EBMT.userData.a.material.uniforms.c.value.setHex(W.sc);EBMT.userData.a.scale.setScalar(W.ms||16000);
 EBD.color.setHex(W.sc).lerp(_ebc.setHex(0xffffff),.45);EBD.intensity=W.si??1.7;EBH.color.setHex(W.lh??0x6f86b8);EBH.groundColor.setHex(W.lb??0x1c1426);EBH.intensity=W.hi??.5;EBDB.material.uniforms.c.value.setHex(W.debu??0xb8c8e0);
 ebAsteroid(W.batu)}

/* ---------- menggambar: kapal dipinjam dari scene, lalu dikembalikan ---------- */
const ebSimpan={p:new THREE.Vector3(),q:new THREE.Quaternion(),L:[0,1,2,3].map(()=>new THREE.Vector4()),C:[0,1,2,3].map(()=>new THREE.Vector3()),sH:new THREE.Color(),sZ:new THREE.Color(),sL:new THREE.Color(),sun:new THREE.Vector3(),sC:new THREE.Color()};
function ebPose(){// kapal: letak, arah, dan miring saat berbelok
 _ebm.compose(EB.p,EB.qv,_eb1.set(1,1,1));return _ebm}
function ebTurretGambar(){if(KPB.gambar)return KPB.gambar();const T=EB.tg;if(!T||!KIV.rumah)return;KI.tg.forEach((q,i)=>{const e=T[i];if(!e)return;kiSet(KIV.rumah,i,q.x,KIB.dk+1.2,q.z,e.ry);const s=Math.sin(e.ry),c=Math.cos(e.ry),u=4.4-e.m*Math.cos(e.rx);kiSet(KIV.laras,i,q.x+s*u,KIB.dk+4.6+e.m*Math.sin(e.rx),q.z+c*u,e.ry,e.rx)});KIV.rumah.instanceMatrix.needsUpdate=KIV.laras.instanceMatrix.needsUpdate=true;
 if(EB.kc&&KIV.kr)KI.kc.forEach((q,i)=>{const e=EB.kc[i];if(!e)return;const s=Math.sin(e.ry),c=Math.cos(e.ry),y=KIB.dk+1.7;kiSet(KIV.kr,i,q.x,y,q.z,e.ry);kiSet(KIV.kl,i,q.x+s*(.75-e.m),y+1.1,q.z+c*(.75-e.m),e.ry,e.rx)});if(KIV.kr)KIV.kr.instanceMatrix.needsUpdate=KIV.kl.instanceMatrix.needsUpdate=true}
function ebGambar(f){const G=KPB.G();if(!G){f.call(R,EBS,EBK);return}const s=ebSimpan,par=G.parent,vis=G.visible,sem=[KIV.angin,KIV.kabur,KIV.perisai,KIV.awak].filter(Boolean).map(m=>[m,m.visible]);
 s.p.copy(G.position);s.q.copy(G.quaternion);for(let i=0;i<4;i++){s.L[i].copy(KIU.L.value[i]);s.C[i].copy(KIU.C.value[i])}s.sH.copy(KIU.sH.value);s.sZ.copy(KIU.sZ.value);s.sL.copy(KIU.sL.value);s.sun.copy(KIU.sun.value);s.sC.copy(KIU.sC.value);const si=KIU.si.value,api=KIV.api?KIV.api.material.uniforms.o.value:0,ac=R.autoClear;
 try{const S=EB.sek;G.position.copy(EB.p);G.quaternion.copy(EB.qv);G.visible=true;sem.forEach(([m])=>m.visible=false);if(KIV.api)KIV.api.material.uniforms.o.value=EB.mesin;
  KIU.sH.value.setHex(S?S.W.ph??0x1b2236:0x1b2236);KIU.sZ.value.setHex(0x050a18);KIU.sL.value.setHex(S?S.W.pl??0x0b0d18:0x0b0d18);if(S)KIU.sun.value.copy(S.L);KIU.sC.value.setHex(S?S.W.sc:0xfff1d6);KIU.si.value=.25;
  for(let i=0;i<4;i++){const l=EB.lampu[i];if(l){const k=1-l.t/l.T;KIU.L.value[i].set(l.x,l.y,l.z,l.r);KIU.C.value[i].set(l.c.r*k*2.2,l.c.g*k*2.2,l.c.b*k*2.2)}else KIU.L.value[i].set(0,-1e7,0,1)}
  ebTurretGambar();EBS.add(G);window.__awGambar&&__awGambar(G,1);R.autoClear=true;f.call(R,EBS,EBK);ebPendar(f)}
 finally{window.__awGambar&&__awGambar(G,0);par?par.add(G):scene.add(G);G.position.copy(s.p);G.quaternion.copy(s.q);G.visible=vis;sem.forEach(([m,v])=>m.visible=v);if(KIV.api)KIV.api.material.uniforms.o.value=api;
  for(let i=0;i<4;i++){KIU.L.value[i].copy(s.L[i]);KIU.C.value[i].copy(s.C[i])}KIU.sH.value.copy(s.sH);KIU.sZ.value.copy(s.sZ);KIU.sL.value.copy(s.sL);KIU.sun.value.copy(s.sun);KIU.sC.value.copy(s.sC);KIU.si.value=si;R.autoClear=ac}}
// pendar layar (hanya mode Tinggi), sama dengan pendar dunia di zefek
function ebPendar(f){if(GFX.g!==1||GFX.r||!PND.ok)return;const ac=R.autoClear;try{R.getDrawingBufferSize(_pnS);if(PND.w!==_pnS.x||PND.h!==_pnS.y)pendarSiap(_pnS.x,_pnS.y);R.copyFramebufferToTexture(_pn0.set(0,0),PND.x);const g=(m,x,px,py,t)=>{PND.q.material=m;m.uniforms.x.value=x;m.uniforms.p.value.set(px,py);R.setRenderTarget(t);f.call(R,PND.s,PND.k)},A=PND.a,B_=PND.b,C=PND.c,D=PND.d;
  g(PND.m1,PND.x,1/PND.w,1/PND.h,A);g(PND.m2,A.texture,1/A.width,0,B_);g(PND.m2,B_.texture,0,1/A.height,A);g(PND.m2,A.texture,1/C.width,0,D);g(PND.m2,D.texture,0,1/C.height,C);g(PND.m2,C.texture,1.8/C.width,0,D);g(PND.m2,D.texture,0,1.8/C.height,C);
  R.setRenderTarget(null);R.autoClear=false;PND.q.material=PND.m3;PND.m3.uniforms.x.value=A.texture;PND.m3.uniforms.y.value=C.texture;f.call(R,PND.s,PND.k)}catch(e){PND.ok=0}finally{R.setRenderTarget(null);R.autoClear=ac}}
{const f=R.render;R.render=function(s,c){if(!EB.on||s!==scene||c!==cam||R.getRenderTarget())return f.call(R,s,c);ebGambar(f)}}

/* ---------- detak panggung: dipanggil bagian B tiap bingkai ---------- */
function ebPanggungTick(dt){EB.t+=dt;const px=R.getPixelRatio();EBST.material.uniforms.t.value=EB.t;EBST.material.uniforms.px.value=px;EBST.position.copy(EBK.position);EBDB.material.uniforms.px.value=px;EBDB.material.uniforms.o.value.copy(EBK.position);
 if(EBK.aspect!==cam.aspect){EBK.aspect=cam.aspect;EBK.updateProjectionMatrix()}
 const S=EB.sek;if(S){EBMT.position.copy(S.L).multiplyScalar(80000).add(EBK.position);EBMT.userData.a.lookAt(EBK.position);EBMT.userData.a.material.uniforms.t.value=EB.t;
  // matahari meredup di balik planet
  let tutup=1;S.P.forEach(g=>{const o=g.userData.o,U=g.userData.b.material.uniforms;U.L.value.copy(S.L);U.t.value=EB.t;if(g.userData.a)g.userData.a.material.uniforms.L.value.copy(S.L);if(g.userData.c){const u=g.userData.c.material.uniforms;u.L.value.copy(S.L);u.P.value.copy(g.position)}if(o.putarT)g.userData.b.rotation.y+=dt*o.putarT;
   _eb1.copy(g.position).sub(EBK.position);const b=_eb1.dot(S.L);if(b>0){const d=_eb2.copy(_eb1).addScaledVector(S.L,-b).length();tutup=Math.min(tutup,ptS(o.r*.97,o.r*1.06,d))}});EBMT.userData.a.material.uniforms.o.value=tutup;EBD.intensity=(S.W.si??1.7)*(.08+.92*tutup);
  EBD.position.copy(EB.p).addScaledVector(S.L,700);EBD.target.position.copy(EB.p)}
 EB.lampu=EB.lampu.filter(l=>(l.t+=dt)<l.T);ebFxTick(dt);ebPecahTick(dt);ebAsteroidTick(dt);ebPelGambar();
 // api mesin dan perisai ikut kapal
 EBMS.matrix.copy(ebPose());EBMS.matrixWorldNeedsUpdate=true;const U=EBMS.userData.L[0].material.uniforms;U.t.value=EB.t;U.o.value=EB.mesin;U.b.value=EB.laju||0;EBMS.userData.L.forEach(q=>{const r=q.userData.r*(1+(EB.laju||0)*.25);q.scale.set(r*.9,r*.9,r*(4+EB.mesin*3+(EB.laju||0)*7))});
 const s=EBMS.userData.s,su=s.material.uniforms;su.t.value=EB.t;su.o.value+=((EB.perisai>0?1:0)-su.o.value)*Math.min(1,dt*6);s.visible=su.o.value>.01||su.h.value.some(h=>EB.t-h.w<1.2)}
