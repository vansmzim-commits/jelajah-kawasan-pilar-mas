/* =====================================================================
   KAPAL INDUK BENTENG "NUSANTARA" v2.59 — mengapung dan terbang di Laut Pilar Mas.
     KI        keadaan kapal: x y z (y = garis air), h arah, a 0 mengapung .. 1 terbang penuh
     gerak     bersandar di pelabuhan, kecuali patroli (KIPT), serangan, perintah, dan kemudi; semua dihitung dari jam dinding, jadi letaknya sama di semua HP tanpa dikirim
     KI.cmd    [detik, jenis] perintah terbaru pemain (0 turun, 1 terbang, 2 latihan tempur), presence "ki"
     __kapal   tabrakan (dipanggil hit di kode dasar): letak setempat dihitung dari KI, bukan dari obb/circ
   Pemain, pet, kamera, dan helikopter yang berdiri di geladak ikut terbawa (kiBawa).
   Serangan: tiap jam menit ke-30 (KI.T = detik sejak mulai) atau latihan; dihitung di HP masing-masing.
   KI.nav    letak hasil kemudi pemain (presence "kn"); 10 menit setelah kemudi dilepas, kapal kembali ke jalur jam dinding.
   Kapal bebas ke mana saja: window.__diKapal = pemain ikut kapal, jadi letaknya tidak dibaca sebagai Pulau Langit atau Bulan.
   Bentuk kapal di e_model_kapal.js, bahan dan langit di e_bahan_kapal.js, ruang kendali di hz_zzzzzz_zzzzzkendali_kapal.js.
   ===================================================================== */
const KIBN0=BNO.length;// benda pakai sesudah nomor ini milik kapal; yang lain ada di darat jauh di bawah geladak
const KIX=-925,KIZ=-20,KITB=92,KIDUR=158,KIW0=[4,36,72],KIAKH=128,KICMD=600,KIPT=[600,840];// patroli: menit ke-10 sampai ke-14 tiap setengah jam; selebihnya bersandar di pelabuhan (PLN.dok)
const KI={o:-1,km:0,P:[],G:null,x:KIX,y:PNTI.SL,z:KIZ,h:0,a:-1,on:false,cmd:[0,0],T:-9999,raid:false,siap:false,tg:[],kc:[],rd:[],E:[],B:[],kuat:100,induk:null,gun:-1,gy:0,gp:0,skor:0,wp:0,ev:{},pt:0,sp:0,hud:0,latih:false,pesan:'',pesT:0};
const _kv1=new THREE.Vector3(),_kv2=new THREE.Vector3(),_kv3=new THREE.Vector3(),_kvo=new THREE.Object3D(),_kvc=new THREE.Color();
const kiJam=()=>Date.now()/1000,kiLok=(x,z)=>{const dx=x-KI.x,dz=z-KI.z,c=Math.cos(KI.h),s=Math.sin(KI.h);return[dx*c-dz*s,dx*s+dz*c]},kiDunia=(x,z)=>{const c=Math.cos(KI.h),s=Math.sin(KI.h);return[KI.x+x*c+z*s,KI.z-x*s+z*c]};
const kiTitik=(x,y,z,o=new THREE.Vector3())=>{const[a,b]=kiDunia(x,z);return o.set(a,KI.y+y,b)};
const kiDek=()=>KI.y+KIB.dk;

/* ---------- waktu: terbang, patroli, serangan ---------- */
function kiWaktu(){const t=kiJam(),[c,j]=KI.cmd;if(j===2&&t-c<KIDUR+12&&t>=c-5)return[t-c-12,true];let s=(t-1800)%3600;if(s>3570)s-=3600;return[s,false]}
function kiMau(){const[T]=kiWaktu();if(T>-26&&T<KIDUR+20)return 1;const t=kiJam(),[c,j]=KI.cmd;if(j<2&&c&&t-c<KICMD)return j;const s=t%1800;return s>=KIPT[0]&&s<KIPT[1]?1:0}
function kiLetak(dt){const mau=kiMau();if(KI.a<0||dt>1)KI.o=mau;else KI.o+=Math.max(-dt/40,Math.min(dt/36,mau-KI.o));KI.a=KI.o;
 const e=ptS(0,1,KI.o),k=ptS(.45,1,KI.o),w=kiJam()%300/300*6.28318;const D=PLN.dok;let y=PNTI.SL+e*(KITB+.5*Math.sin(w*9)),x=D[0]+k*(KIX+85*Math.sin(w)-D[0]),z=D[1]+k*(KIZ+62*Math.sin(w*2)-D[1]),h=D[2]+k*.26*Math.sin(w+.9);
 if(window.__kiNav){const q=__kiNav(dt,x,y,z,h);if(q){[x,y,z,h]=q;KI.a=Math.max(0,Math.min(1,(y-PNTI.SL-.3)/KITB))}}KI.y=y;KI.x=x;KI.z=z;KI.h=h}

/* ---------- tabrakan dan lantai ---------- */
const KIHL=[];// penghalang di geladak: [x, z, setengah lebar, setengah panjang, tinggi] atau [x, z, jari-jari, 0, tinggi]
{const[x,z,w,l]=KIB.menara;KIHL.push([x,z,w+.4,l+.4,27]);KIB.meriam.forEach(q=>KIHL.push([q[0],q[1],7.2,0,8.5]));KIB.kecil.forEach(q=>KIHL.push([q[0],q[1],2.7,0,4]));KIB.rudal.forEach(q=>KIHL.push([q[0],q[1],2.7,0,5]));KIB.jet.forEach(q=>KIHL.push([q[0],q[1],3.1,0,4]));KIHL.push([-21,41.4,2.6,0,2],[23,46.2,2.4,0,2])}
function kiPadat(x,z,y,tepi){if(Math.abs(x-KI.x)>200||Math.abs(z-KI.z)>200)return null;const[a,b]=kiLok(x,z);if(a>94||a<-94||b>166||b<-160)return null;const d=y-KI.y;
 if(d>KIB.dk-1.5){const t=d-KIB.dk;if(!kpDalam(a,b))return tepi&&t<1.25&&kpDalam(a,b,-1.6)?true:null;if(tepi&&t<1.25&&!kpDalam(a,b,.45))return true;
  for(const[p,q,w,l,h]of KIHL){if(t>h)continue;if(l?Math.abs(a-p)<w&&Math.abs(b-q)<l:(a-p)**2+(b-q)**2<w*w)return true}
  const H=HELI;if(!FLY&&t<3&&Math.abs(H.g.position.y-kiDek())<1&&(x-H.g.position.x)**2+(z-H.g.position.z)**2<3)return true;return false}
 if(d>-9){if(b>-155&&b<131&&Math.abs(a)<kpLebar(Math.max(-146,Math.min(129,b)),d)+.8)return true;if(d>9&&d<18&&Math.abs(a)<15&&b>=113&&b<160)return true;if(d>3.5)for(const[p,q]of KIB.bilah)if((a-p)**2+(b-q)**2<27.5**2)return true;if(d<7&&Math.abs(a)<5.4&&b>=125&&b<163)return true}
 return null}
// titik tanpa tinggi (y 0) yang ditanyakan saat pemain ada di geladak berarti "di geladak" (pet, warga)
const kiY=y=>KI.on&&!(y>1.5)?kiDek():y;
window.__kapal=(x,z,y)=>KI.a<0||!kiAda()?null:kiPadat(x,z,kiY(y),true);
{const f=groundAt;groundAt=function(x,z,y){if(KI.a>=0&&Math.abs(x-KI.x)<200&&Math.abs(z-KI.z)<200&&kiAda()){const q=kiY(y);if(q>kiDek()-1.4){const[a,b]=kiLok(x,z);if(kpDalam(a,b))return kiDek()}}return f(x,z,y)}}
// di atas geladak, atau sedang jatuh dari ketinggian, bukan berenang
{const f=inPool;inPool=(x,z)=>{if(!f(x,z))return false;const p=pl.position;return!(p.y>1.6&&!FLY&&(x-p.x)**2+(z-p.z)**2<900)&&!(FLY&&p.y>4)}}
{const f=heliBlocked,L=[[0,2.4],[1.4,0],[-1.4,0],[0,-2.4],[0,-4.4],[0,0]];heliBlocked=function(x,z,y,h){if(f(x,z,y,h))return true;if(KI.a<0||!kiAda())return false;const c=Math.cos(h),s=Math.sin(h);return L.some(([a,b])=>kiPadat(x+a*c+b*s,z-a*s+b*c,y+.4)===true)}}
const kiKanopi=(x,y,z)=>{const[a,b]=kiLok(x,z),t=y-kiDek();return a>KIB.menara[0]-11.6&&a<KIB.menara[0]&&Math.abs(b-KIB.menara[1])<5&&t>2.6&&t<7};// atap kecil di atas pintu menara
// kamera berhenti sebelum menembus menara dan meriam kapal
{const f=camHit;camHit=function(p){f(p);if(!KI.on)return;const c=Math.cos(pitch),x=Math.sin(yaw)*c,y=Math.sin(pitch),z=Math.cos(yaw)*c;for(let d=1;d<camD;d+=.7)if(p.y+1.6+y*d<kiDek()+.25||kiKanopi(p.x+x*d,p.y+1.6+y*d,p.z+z*d)||kiPadat(p.x+x*d,p.z+z*d,p.y+1.6+y*d)===true){camD=Math.max(1.4,d-.7);return}}}
{const f=nagaHalang;nagaHalang=function(x,z,y){return f(x,z,y)||KI.a>=0&&kiAda()&&kiPadat(x,z,y+.4)===true}}

/* ---------- bahan laut di bawah kapal: buih lambung dan semburan baling-baling ---------- */
const kiBuih=()=>{const g=new THREE.PlaneGeometry(330,430,1,1).rotateX(-Math.PI/2),m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{n:{value:PNTI.laut.material.uniforms.n.value},t:PNTI.u.t,siang:PNTI.u.siang,l:{value:1},s:{value:0},r:{value:0}},
 vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D n;uniform float t,siang,l,s,r;varying vec2 q;
 float lb(float z){float u=clamp((z-10.)/118.,0.,1.);return 21.*pow(max(0.,1.-pow(u,2.1)),.72);}
 void main(){float a1=texture2D(n,q*.03+vec2(t*.01,-t*.02)).b,a2=texture2D(n,q*.085-vec2(t*.02,t*.012)).b,d1=1.-smoothstep(.1,.6,a1),d2=1.-smoothstep(.08,.6,a2);
 vec2 e=vec2(max(0.,abs(q.x)-lb(q.y)),max(0.,max(q.y-126.,-146.-q.y)));float D=length(e),b=l*max(1.-smoothstep(.3,3.,D+a2*2.),(1.-smoothstep(2.,17.,D))*d1*d2*.8);
 float w=0.;for(int i=0;i<4;i++){vec2 c=vec2(i<2?64.:-64.,i==0||i==2?76.:-78.);if(i==1)c=vec2(64.,-78.);if(i==2)c=vec2(-64.,76.);if(i==3)c=vec2(-64.,-78.);vec2 v=q-c;float R=length(v),A=atan(v.x,v.y);float k=texture2D(n,vec2(A*1.27,R*.022-t*.55)).b,j=texture2D(n,vec2(A*2.55+.3,R*.05-t*.9)).b;float f=(1.-smoothstep(12.,74.,R))*(1.-smoothstep(.1,.72,k*.6+j*.5))+(.5+.5*sin(R*.42-t*9.))*.28*(1.-smoothstep(20.,70.,R));w=max(w,f*mix(.34,1.,smoothstep(5.,27.,R)));}
 float a=clamp(b+w*s,0.,.95)*smoothstep(165.,140.,abs(q.x))*smoothstep(215.,185.,abs(q.y));
 /* bayangan kapal di air */
 float y=r*(1.-smoothstep(-6.,16.,length(max(abs(q)-vec2(32.,130.),0.))));float g=max(a,y*.38);if(g<.01)discard;float tr=.14+.86*siang;gl_FragColor=vec4(mix(vec3(.01,.06,.1),vec3(tr),a/max(g,.001)),g);}`}));m.frustumCulled=false;m.userData.nc=true;m.renderOrder=0;return m};
const kiPendar=(isi,arah)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:PNTI.u.t,o:{value:0}},vertexShader:'varying vec3 q;varying vec2 w;void main(){q=position;w=uv;vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\ngl_Position=projectionMatrix*modelViewMatrix*p;}',fragmentShader:'uniform float t,o;varying vec3 q;varying vec2 w;void main(){'+isi+'}'});

// peluru: pita cahaya yang selalu menghadap kamera, kepala putih dan ekor meruncing
const kiPelM=()=>new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,vertexShader:'varying vec3 c;varying vec2 q;void main(){\n#ifdef USE_INSTANCING_COLOR\nc=instanceColor;\n#else\nc=vec3(1.);\n#endif\nq=vec2(position.x,position.y+.5);vec4 o=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);vec3 a=(modelMatrix*instanceMatrix*vec4(0.,0.,1.,0.)).xyz;float w=length(instanceMatrix[0].xyz);vec3 s=normalize(cross(a,cameraPosition-o.xyz)+vec3(1e-5));vec3 p=o.xyz+a*(q.y-.7)+s*position.x*w*1.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
 fragmentShader:'varying vec3 c;varying vec2 q;void main(){float u=q.y,w=mix(.10,1.,smoothstep(0.,.86,u))*(1.-smoothstep(.9,1.,u)*.75),x=abs(q.x)/max(w,.02);float g=exp(-x*x*3.4)*smoothstep(0.,.35,u)*smoothstep(1.,.93,u),k=exp(-x*x*70.)*smoothstep(.35,.85,u)*smoothstep(1.,.95,u);vec3 z=c*g*1.05+vec3(1.,.97,.9)*k*.9;gl_FragColor=vec4(z,min(1.,g*1.1+k));}'}));
const kiNox=(kb=.4)=>{const m=PTBH.n.clone();m.onBeforeCompile=PTBH.n.onBeforeCompile;m.customProgramCacheKey=PTBH.n.customProgramCacheKey;m.extensions=PTBH.n.extensions;return kiPantul(m,{kabut:kb,kunci:'nox'})};
// perisai: hampir bening, hanya tepi dan titik benturan yang menyala
const kiPerisaiM=()=>{const m=SRP.material.clone();m.fragmentShader=m.fragmentShader.replace('float l=(e*(.16+w*.5)+f*.24+dasar*(.5+.5*e)+step(.93,k)*(.5+.5*sin(t*3.+k*60.))*.12)*o+r*1.15;','float dl=gl_FrontFacing?1.:.22;float l=(e*(.05+w*.42)*dl+pow(1.-m,4.)*.55*dl+dasar*.35*dl+step(.965,k)*(.5+.5*sin(t*3.+k*60.))*.10)*o+r*1.5;');return m};

/* ---------- pembangunan bertahap, dimulai saat pemain cukup dekat ---------- */
const kiIns=(g,m,n,bay=true)=>{const q=new THREE.InstancedMesh(g,m,n);q.userData.nc=true;q.frustumCulled=false;q.castShadow=bay&&!GFX.r;q.receiveShadow=!GFX.r;q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);KI.G.add(q);return q},kiMesh=(g,m)=>{const q=new THREE.Mesh(g,m);q.userData.nc=true;KI.G.add(q);return q};
const kiSet=(m,i,x,y,z,ry=0,rx=0,s=1,rz=0)=>{_kvo.position.set(x,y,z);_kvo.rotation.set(rx,ry,rz,'YXZ');_kvo.scale.setScalar(s);_kvo.updateMatrix();m.setMatrixAt(i,_kvo.matrix)};
const KIV={},KIBG=[()=>{const G=KI.G=new THREE.Group();G.userData.nc=true;scene.add(G);kpBadan()},
 ()=>{const b=KIV.badan=kiMesh(kpBadan(),KIBH.m);b.castShadow=b.receiveShadow=!GFX.r;const d=KIV.dek=kpGeladak();d.position.y=KIB.dk+.01;d.receiveShadow=!GFX.r;d.userData.nc=true;KI.G.add(d)},
 ()=>{KIV.rumah=kiIns(kpRumah(),KIBH.r,8);KIV.laras=kiIns(kpLaras(),KIBH.l,8);KI.tg=KIB.meriam.map(([x,z,a],i)=>({i,x,z,a0:a,ry:a,rx:-.1,cd:1+i*.35,m:0,e:null}))},
 ()=>{KIV.kr=kiIns(kpCepat(),KIBH.r,10);KIV.kl=kiIns(kpCepatL(),KIBH.l,10);KIV.rd=kiIns(kpRudal(),KIBH.r,4);KI.kc=KIB.kecil.map(([x,z,a],i)=>({x,z,a0:a,ry:a,rx:-.2,cd:i*.1,m:0,s:1}));KI.rd=KIB.rudal.map(([x,z,a],i)=>({x,z,a0:a,ry:a,cd:2+i}))},
 ()=>{KIV.bilah=kiIns(kpBilah(),KIBH.l,4,false);KIV.kabur=kiIns(new THREE.RingGeometry(3.8,20.9,40,1).rotateX(-Math.PI/2),kiPendar('float r=length(q.xz)/20.9,a=atan(q.x,q.z);float g=.5+.5*sin(a*9.+t*31.);gl_FragColor=vec4(vec3(.42,.72,.85)*(.35+.5*g)*smoothstep(.15,.95,r)*o,1.);'),4,false);
  KIB.bilah.forEach(([x,z],i)=>kiSet(KIV.kabur,i,x,13.2,z));
  // semburan angin bercahaya di bawah baling-baling dan api mesin buritan
  KIV.angin=kiIns(new THREE.CylinderGeometry(20.6,25,46,GFX.r?20:36,1,true).translate(0,-23,0),kiPendar('float a=atan(q.x,q.z),y=-q.y/46.;float g=.5+.5*sin(a*14.+t*3.+sin(y*9.-t*7.));g*=.5+.5*sin(y*30.-t*26.+a*3.);gl_FragColor=vec4(vec3(.25,.75,1.)*pow(1.-y,2.4)*(.16+.4*g)*o,1.);'),4,false);KIB.bilah.forEach(([x,z],i)=>kiSet(KIV.angin,i,x,5,z));
  const L=[[-17,9,4.6],[0,10.5,5.4],[17,9,4.6],[-9,1.6,3.2],[9,1.6,3.2]];KIV.api=kiIns(new THREE.CylinderGeometry(.16,.86,7,18,8,true).translate(0,3.5,0).rotateX(-Math.PI/2),kiPendar('float z=clamp(-q.z/7.,0.,1.);float k=pow(1.-z,1.6)*(.75+.25*sin(z*26.-t*46.));gl_FragColor=vec4(mix(vec3(1.,.42,.12),vec3(.7,.9,1.),pow(1.-z,2.))*k*o,1.);'),5,false);L.forEach(([x,y,r],i)=>kiSet(KIV.api,i,x,y,-152.6,0,0,r));
  [KIV.kabur,KIV.angin,KIV.api].forEach((m,i)=>m.renderOrder=3+i)},
 ()=>{KIV.jet=kiIns(kpJet(),KIBH.l,KIB.jet.length+4);KIB.jet.forEach(([x,z,r],i)=>kiSet(KIV.jet,i,x,KIB.dk,z,r));KIV.jet.count=KIB.jet.length;KIV.radar=kiMesh(kpRadar(),KIBH.l);KIV.radar.position.set(KIB.menara[0],KIB.dk+30+KIAT,KIB.menara[1]+1);const w=KIV.awak=kpAwak();w.traverse(m=>m.userData.nc=true);KI.G.add(w);
  const bd=KIV.bendera=new THREE.Group();[[0xd7262e,.65],[0xffffff,-.65]].forEach(([c,y])=>{const g=new THREE.PlaneGeometry(4.2,1.3,8,1).translate(2.1,y,0),m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));m.userData.nc=true;bd.add(m)});bd.position.set(KIB.menara[0],KIB.dk+44.5+KIAT,KIB.menara[1]-2);KI.G.add(bd)},
 ()=>{const b=KIV.buih=kiBuih();scene.add(b);KIV.pel=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,1),kiPelM(),90);KIV.pel.setColorAt(0,_kvc.set(0xffffff));KIV.pel.count=0;KIV.pel.frustumCulled=false;KIV.pel.userData.nc=true;KIV.pel.renderOrder=6;scene.add(KIV.pel);
  KIV.musuh=new THREE.InstancedMesh(ptPesawat(),kiNox(),14);KIV.musuh.count=0;KIV.musuh.frustumCulled=false;KIV.musuh.userData.nc=true;scene.add(KIV.musuh)},
 ()=>{const g=KIV.induk=new THREE.Group(),m=KIV.mI=kiNox(.28);const a=new THREE.Mesh(ptInduk(),m),b=KIV.inti=new THREE.Mesh(ptIndukInti(),m);g.add(a,b);g.userData.nc=true;g.scale.setScalar(7.4);g.visible=false;scene.add(g);
  const sn=c=>{const s=new THREE.Mesh(tabungC(),cahayaM(c));s.visible=false;s.userData.nc=true;s.frustumCulled=false;s.renderOrder=6;scene.add(s);return s};KIV.sinar=sn(0xd64dff);KIV.inti_=sn(0x49d6ff);
  const p=KIV.perisai=new THREE.Mesh(SRP.geometry,kiPerisaiM());p.material.uniforms.t=EFT;p.visible=false;p.userData.nc=true;p.renderOrder=4;p.frustumCulled=false;p.scale.set(112,82,186);p.position.y=-4;KI.G.add(p)},
 ()=>{scene.add(KIV.kubah=kiKubah());KIV.awan=kiAwan();if(KIV.awan){KIV.awan.material.uniforms.p.value.set(KIX,0,KIZ);scene.add(KIV.awan)}KI.siap=true}];
let kiBi=0,kiBt=0;
// kapal digambar bila pemain di atasnya, di sekitar pantai, atau cukup dekat dengannya di mana pun di bumi
const kiAda=()=>{const p=pl.position;return!RK.or&&!MDN.on&&(!!window.__diKapal||p.z>-900&&!diBln(p)&&(ptAda||Math.hypot(p.x-KI.x,p.z-KI.z)<(GFX.r?420:900)))};
// yang terbang (robot atau helikopter) tetap dihitung ikut kapal selama di luar wilayah biasa
const kiTerbang=()=>FLY||WI.on,kiIkutTick=()=>{const p=pl.position,d=!!window.__diKapal;window.__diKapal=KI.on||KI.km>0||KI.gun>=0||!!kiTerbang()&&(p.z<-900||!kiInLama(p.x,p.z))&&(d||p.z>-900&&Math.hypot(p.x-KI.x,p.z-KI.z)<1150);window.__atapHeli=Math.max(140,kiAda()&&Math.hypot(p.x-KI.x,p.z-KI.z)<1150?KI.y+130:0)};
const kiInLama=heliIn;heliIn=(x,z)=>kiInLama(x,z)||!!window.__diKapal&&Math.hypot(x-KI.x,z-KI.z)<1150;

/* ---------- pemain dan benda di geladak ikut terbawa ---------- */
function kiBawa(f){const p=pl.position,L=[],amb=(o,put)=>L.push([o,put,...kiLok(o.x,o.z)]),x0=p.x,z0=p.z,y0=KI.y,h0=KI.h,ikut=KI.on||KI.gun>=0;
 const H=HELI,hy=Math.abs(H.g.position.y-kiDek())<.6&&kpDalam(...kiLok(H.g.position.x,H.g.position.z));
 if(ikut){amb(p,pl);amb(cam.position);if(PET_ON){const o=petObj();if(o&&o.g.position.distanceTo(p)<70)amb(o.g.position,o.g)}}for(const a of MP.av.values())if(a.tgt&&a.tgt.kd&&a.init)amb(a.g.position,a.g);if(hy)amb(H.g.position,H.g);
 f();const dy=KI.y-y0,dh=KI.h-h0;for(const[o,g,a,b]of L){const[x,z]=kiDunia(a,b);o.x=x;o.z=z;o.y+=dy;if(g)g.rotation.y+=dh}
 if(hy){H.h=H.g.rotation.y;H.sync();if(KI.on||FLY)H.lama=0}
 if(ikut){yaw+=KI.km?0:dh;const dx=p.x-x0,dz=p.z-z0;/* supaya tidak dianggap berjalan */if(LKU.x!==undefined){LKU.x+=dx;LKU.z+=dz}lsS.x+=dx;lsS.z+=dz;lsS.y+=dy;lp.x+=dx;lp.z+=dz;cp.x+=dx;cp.y+=dy;cp.z+=dz}
 return hy}
// kapal turun ke laut: perenang dan perahu di bawahnya digeser ke samping
function kiGeser(o,r,C){if(KI.y>14||o.y>6||o.x>-430)return;const[a,b]=kiLok(o.x,o.z),w=kpLebar(Math.max(-146,Math.min(129,b)),2)+r;if(b<-152-r||b>132+r||Math.abs(a)>=w)return;const[x,z]=kiDunia(a<0?-w-.3:w+.3,b);o.x=x;o.z=z;if(C)C.sync()}

/* ---------- peluru cahaya ---------- */
// tj(): titik sasaran yang dikejar, atau null kalau peluru lurus ke arah v
function kiPeluru(a,o){if(KI.B.length>=90)return;KI.B.push(Object.assign({x:a.x,y:a.y,z:a.z,t:0,L:0},o))}
function kiPeluruTick(dt){let n=0;const M=KIV.pel;KI.B=KI.B.filter(q=>{q.t+=dt;const b=q.tj&&q.tj();if(b){q.b=q.b||new THREE.Vector3();q.b.copy(b)}if(q.b){_kv1.copy(q.b).sub(_kv2.set(q.x,q.y,q.z));const d=_kv1.length(),s=q.v*dt;if(d<=s+1){q.kena&&q.kena(q.b);return false}_kv1.divideScalar(d)}else{_kv1.copy(q.d);q.L+=q.v*dt;if(q.L>640||q.y<0){if(q.y<0)kiCebur(q.x,q.z,q.w>1?2:.5);return false}
   for(const e of KI.E)if(!e.mati&&(e.x-q.x)**2+(e.y-q.y)**2+(e.z-q.z)**2<(e.r+q.w*3)**2){q.kena&&q.kena(_kv3.set(q.x,q.y,q.z),e);return false}const I=KI.induk;if(I&&!I.mati&&(I.x-q.x)**2/5400+(I.y-q.y)**2/640+(I.z-q.z)**2/5400<1){q.kena&&q.kena(_kv3.set(q.x,q.y,q.z),I);return false}}
  q.x+=_kv1.x*q.v*dt;q.y+=_kv1.y*q.v*dt;q.z+=_kv1.z*q.v*dt;_kvo.position.set(q.x,q.y,q.z);_kvo.rotation.set(0,0,0);_kvo.lookAt(q.x+_kv1.x,q.y+_kv1.y,q.z+_kv1.z);_kvo.scale.set(q.w*1.9,q.w*1.9,q.l);_kvo.updateMatrix();M.setMatrixAt(n,_kvo.matrix);M.setColorAt(n++,_kvc.setHex(q.c));return true});
 M.count=n;if(n){M.instanceMatrix.needsUpdate=true;M.instanceColor.needsUpdate=true}}
const kiDekat=(x,y,z)=>Math.max(0,1-Math.hypot(x-pl.position.x,y-pl.position.y,z-pl.position.z)/520),kiBunyi=(n,v,x,y,z,o={})=>{const k=kiDekat(x,y,z);if(k>.05)bunyi(n,Object.assign({v:v*k*k,acak:.08},o))};
function kiCebur(x,z,k=1){if(!kiDiLaut(x,z)){_kv2.set(x,2,z);kiLedak(_kv2,5*k);return}const y=PNTI.SL+.3;for(let i=banyak(22*k);i--;){const a=Math.random()*6.283,q=Math.random();ptk(x+Math.cos(a)*k*2*q,y,z+Math.sin(a)*k*2*q,{sel:'lembut',n:.6,c:0xffffff,c1:0xbfe4f2,v:[Math.cos(a)*5*k*q,(10+Math.random()*17)*Math.sqrt(k),Math.sin(a)*5*k*q],g:15,t:1.5,s:1.1*k,s1:2.6*k,a:.75})}for(let i=banyak(9*k);i--;){const a=Math.random()*6.283;ptk(x+Math.cos(a)*k*3,y+.6,z+Math.sin(a)*k*3,{sel:'asap',n:1,c:0xf6fbfe,c1:0xd2e8f2,v:[Math.cos(a)*9*k,2+k,Math.sin(a)*9*k],d:1.6,t:2,s:2.6*k,s1:8*k,a:.5,vr:.3})}if(k>1)kejutFX(x,y,z,13*k,0xe8f7ff,.9)}

/* ---------- meriam ---------- */
// kilat moncong meriam besar: lidah api, bunga api, cincin asap, dan cahaya di badan kapal
function kiKilat(a,D,penuh){const s=GFX.r?.7:1;ptk(a.x+D.x*2,a.y+D.y*2,a.z+D.z*2,{sel:'bintang',c:0xffffff,c1:0xffb04a,t:.13,s:19*s,s1:7,a:1});ptk(a.x+D.x*3,a.y+D.y*3,a.z+D.z*3,{c:0xffd68a,c1:0xff6a10,t:.2,s:12*s,s1:16,a:.8});
 for(let j=0;j<(GFX.r?2:6);j++)ptk(a.x+D.x*(1+j*2),a.y+D.y*(1+j*2),a.z+D.z*(1+j*2),{sel:'api',c:0xfff2c4,c1:0xff5a0c,v:[D.x*(50-j*5)+serak(2),D.y*(50-j*5)+serak(2),D.z*(50-j*5)+serak(2)],d:5,t:.24+j*.035,s:5.4-j*.5,s1:7.5,a:.95,vr:3});
 if(GFX.r)return;kiLampu(_kv3.copy(a).addScaledVector(D,4),0xffa040,penuh?62:46,penuh?2.6:1.7,.24);percik(a,penuh?9:4,0xffb45a,30,{s:1.1,s1:.12,t:.5,up:4});
 for(let j=0,n=banyak(penuh?10:5);j<n;j++){const u=Math.random()*6.283,X=Math.cos(u),Y=Math.sin(u),px=D.z,pz=-D.x;ptk(a.x+D.x*2,a.y+D.y*2,a.z+D.z*2,{sel:'asap',n:1,c:0xe8e2da,c1:0x8b9097,v:[px*X*13+D.x*11,Y*13+1.5,pz*X*13+D.z*11],d:2.6,t:1.5+Math.random()*.8,s:2.4,s1:8.5,a:.42,vr:.6})}
 for(let j=0;j<banyak(4);j++)ptk(a.x+D.x*j*3,a.y+D.y*j*3,a.z+D.z*j*3,{sel:'asap',n:1,c:0xd8d4cf,c1:0x7f868d,v:[D.x*(22-j*4),D.y*18+1.6,D.z*(22-j*4)],d:1.7,t:2.4,s:3.2,s1:11,a:.34,vr:.4})}
const kiPusat=e=>_kv3.set(e.x,e.y,e.z),kiSudut=(q,x,y,z,ty)=>{const[a,b]=kiLok(x,z),dx=a-q.x,dz=b-q.z;return[Math.atan2(dx,dz),-Math.atan2(y-KI.y-KIB.dk-ty,Math.hypot(dx,dz))]};
function kiCariE(q,ar,jr,ty){let b=null,bs=1e9;for(const e of KI.E){if(e.mati)continue;const d=Math.hypot(e.x-KI.x,e.y-KI.y,e.z-KI.z);if(d>jr)continue;const[a,r]=kiSudut(q,e.x,e.y,e.z,ty),s=Math.abs(beda(a,q.a0));if(s>ar||r>.12)continue;const n=d+s*60+(e.pilih===q?-80:0);if(n<bs){bs=n;b=e}}const I=KI.induk;if(!b&&I&&!I.mati&&I.masuk){const[a]=kiSudut(q,I.x,I.y,I.z,ty);if(Math.abs(beda(a,q.a0))<ar)b=I}return b}
const kiMoncong=(q,x,o)=>{const c=Math.cos(q.rx),L=22.6;const s=Math.sin(q.ry),k=Math.cos(q.ry);return kiTitik(q.x+s*(4.4+(L-4.4)*c)+k*x,KIB.dk+4.6-Math.sin(q.rx)*(L-4.4),q.z+k*(4.4+(L-4.4)*c)-s*x,o)};
function kiTembak(q,e,pemain){q.m=1.9;const D=new THREE.Vector3(Math.sin(q.ry+KI.h)*Math.cos(q.rx),-Math.sin(q.rx),Math.cos(q.ry+KI.h)*Math.cos(q.rx));
 [-3,0,3].forEach((x,i)=>{const a=kiMoncong(q,x,new THREE.Vector3());kiKilat(a,D,pemain||!i);
  kiPeluru(a,{d:D,tj:e?()=>e.mati?null:kiPusat(e):null,v:340,c:pemain?0xffa21f:0x39c8ff,w:pemain?1.5:1.25,l:36,kena:(v,k)=>kiLuka(k||e,pemain?1.15:.26,v,pemain)})});
 const p=kiTitik(q.x,KIB.dk+5,q.z,_kv1);kiBunyi('meriam',pemain?1:.6,p.x,p.y,p.z,{r:.55});if(pemain)bunyi('ledak',{v:.35,r:.6})}
function kiMeriamTick(dt,t){const per=KI.raid&&KI.T>-14;KI.tg.forEach((q,i)=>{q.cd-=dt;q.m*=Math.pow(.02,dt);let ty,tx,v=1.5;
  if(KI.gun===i){ty=KI.gy-KI.h;tx=KI.gp;v=9}
  else{if((q.cr=(q.cr||0)-dt)<=0||q.e&&q.e.mati){q.cr=.6;q.e=per?kiCariE(q,1.75,430,4.6):null}if(q.e)[ty,tx]=kiSudut(q,q.e.x,q.e.y,q.e.z,4.6);else{ty=q.a0+Math.sin(t/5200+i)*(per?.5:.22);tx=per?-.3:-.14-.05*Math.sin(t/4100+i*2)}}
  const b=beda(ty,q.ry);q.ry+=Math.max(-v*dt,Math.min(v*dt,b));q.rx+=(Math.max(-1.1,Math.min(.1,tx))-q.rx)*Math.min(1,dt*(KI.gun===i?14:3));
  kiSet(KIV.rumah,i,q.x,KIB.dk+1.2,q.z,q.ry);const s=Math.sin(q.ry),c=Math.cos(q.ry),u=4.4-q.m*Math.cos(q.rx);kiSet(KIV.laras,i,q.x+s*u,KIB.dk+4.6+q.m*Math.sin(q.rx),q.z+c*u,q.ry,q.rx);
  if(KI.gun!==i&&q.e&&q.cd<=0&&Math.abs(b)<.06){q.cd=(GFX.r?4.4:3)+Math.random();kiTembak(q,q.e)}});KIV.rumah.instanceMatrix.needsUpdate=KIV.laras.instanceMatrix.needsUpdate=true;
 KI.kc.forEach((q,i)=>{q.cd-=dt;q.m*=Math.pow(.002,dt);if((q.cr=(q.cr||0)-dt)<=0||q.e&&q.e.mati){q.cr=.5;const e=per?kiCariE(q,1.8,240,3):null;q.e=e&&e!==KI.induk?e:null}let ty=q.a0+Math.sin(t/2600+i)*.5,tx=-.25;if(q.e)[ty,tx]=kiSudut(q,q.e.x,q.e.y,q.e.z,3);const b=beda(ty,q.ry);q.ry+=b*Math.min(1,dt*5);q.rx+=(Math.max(-1.3,Math.min(.3,tx))-q.rx)*Math.min(1,dt*5);const s=Math.sin(q.ry),c=Math.cos(q.ry),y=KIB.dk+1.7;kiSet(KIV.kr,i,q.x,y,q.z,q.ry);kiSet(KIV.kl,i,q.x+s*(.75-q.m),y+1.1,q.z+c*(.75-q.m),q.ry,q.rx);
  if(q.e&&q.cd<=0&&Math.abs(b)<.15){q.cd=.26;q.m=.4;q.s*=-1;const e=q.e,a=kiTitik(q.x+s*5+c*q.s*.5,y+1.1-Math.sin(q.rx)*5,q.z+c*5-s*q.s*.5,new THREE.Vector3());kiPeluru(a,{b:kiPusat(e).clone(),tj:()=>e.mati?null:kiPusat(e),v:300,c:0xffd27a,w:.46,l:20,kena:v=>kiLuka(e,.028,v)});ptk(a.x,a.y,a.z,{sel:'bintang',c:0xffffff,c1:0xffb84a,t:.07,s:4.2,s1:1.6,a:.95});if(!GFX.r&&i%2===0)kiLampu(a,0xffb050,16,.9,.09);if(!GFX.r&&Math.random()<.16){const v=kiPusat(e),X=v.x+serak(13),Y=v.y+serak(9),Z=v.z+serak(13);ptk(X,Y,Z,{sel:'bintang',c:0xfff2cc,c1:0xff8a2a,t:.12,s:6,s1:2,a:.95});for(let k=0;k<2;k++)ptk(X+serak(1.5),Y+serak(1.5),Z+serak(1.5),{sel:'asap',n:1,c:0x4a4a50,c1:0x2b2c31,t:1.7,s:2.4,s1:6.5,a:.6,vr:.5})}if(Math.random()<.3)kiBunyi('meriam',.22,a.x,a.y,a.z,{r:1.3})}});KIV.kr.instanceMatrix.needsUpdate=KIV.kl.instanceMatrix.needsUpdate=true;
 KI.rd.forEach((q,i)=>{q.cd-=dt;const e=q.e&&!q.e.mati?q.e:null;let ty=q.a0;if(e)ty=kiSudut(q,e.x,e.y,e.z,3)[0];q.ry+=beda(ty,q.ry)*Math.min(1,dt*2.5);kiSet(KIV.rd,i,q.x,KIB.dk,q.z,q.ry,0,1.2);if(per&&q.cd<=0){q.e=kiCariE(q,2.4,420,3);q.cd=6+Math.random()*3;if(q.e&&q.e!==KI.induk){const e=q.e,a=kiTitik(q.x,KIB.dk+5,q.z,new THREE.Vector3());asapP(a,GFX.r?2:12,3.4,0xe6e2e8,{up:2,v:9,d:2.2,t:2.2,a:.55});ptk(a.x,a.y,a.z,{sel:'bintang',c:0xffffff,c1:0xff8a30,t:.25,s:12,s1:3,a:1});kiLampu(a,0xff8a30,40,2,.4);kiPeluru(a,{b:kiPusat(e).clone(),tj:()=>e.mati?null:kiPusat(e),v:120,c:0xff9430,w:1.1,l:11,asap:1,kena:v=>{kiLedak(v,8);kiLuka(e,.6,v)}});kiBunyi('semprot',.7,a.x,a.y,a.z,{r:.6})}}});KIV.rd.instanceMatrix.needsUpdate=true;
 if(!GFX.r)KI.B.forEach(q=>{if(q.asap){const n=banyak(dt*75);for(let i=0;i<n;i++){const u=Math.random();ptk(q.x+serak(.3),q.y+serak(.3)-u,q.z+serak(.3),{sel:'asap',n:1,c:0xf2eeec,c1:0x9a9aa2,t:2.1,s:1.1,s1:4.4,a:.5,vr:.5})}ptk(q.x,q.y,q.z,{c:0xfff0c0,c1:0xff7a20,t:.1,s:4.2,s1:2,a:.8})}})}
// ledakan di udara: bola api, serpihan menyala yang jatuh, dan awan asap yang bertahan
const kiLedak=(v,R,c=0xff8a2a)=>{ledakFX(v,R,c);kiLampu(v,c,R*7,2.4,.5);const x=v.x,y=v.y,z=v.z;ptk(x,y,z,{sel:'bintang',c:0xffffff,c1:c,t:.2,s:R*3.4,s1:R,a:1});if(!GFX.r){for(let i=banyak(5+R*.4);i--;){const a=Math.random()*6.283,u=Math.random()*2-.6,V=R*(1.6+Math.random()*1.8);KI.P.push({x,y,z,vx:Math.cos(a)*V,vy:u*V,vz:Math.sin(a)*V,t:0,T:1.1+Math.random()*.9,s:R*.09})}
  for(let i=banyak(7);i--;)ptk(x+serak(R*.6),y+serak(R*.45),z+serak(R*.6),{sel:'asap',n:1,c:0x57525a,c1:0x24232a,v:[serak(R*.35),R*.16+Math.random()*R*.2,serak(R*.35)],d:.8,t:3.2+Math.random()*1.4,s:R*.6,s1:R*2,a:.5,vr:.25})}kiBunyi('ledak',.8,x,y,z,{r:R>14?.6:1})};
function kiPecahTick(dt){if(KI.P.length>60)KI.P.splice(0,KI.P.length-60);for(let i=KI.P.length;i--;){const q=KI.P[i];if((q.t+=dt)>q.T||q.y<0){KI.P.splice(i,1);continue}q.vy-=17*dt;q.vx*=1-.5*dt;q.vz*=1-.5*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const k=1-q.t/q.T;ptk(q.x,q.y,q.z,{c:0xfff0b8,c1:0xff5a10,t:.16,s:1.2+q.s*k*2,s1:.4,a:.95});if(Math.random()<dt*24)ptk(q.x,q.y,q.z,{sel:'asap',n:1,c:0x5b5458,c1:0x2b2a30,t:1.3,s:.9+q.s,s1:2.6+q.s*3,a:.42,vr:.6})}}
function kiLuka(e,d,v,pemain){if(!e||e.mati)return;if(e.besar){e.hp=Math.max(KI.T<KIW0[2]+10?.06:0,e.hp-d*(pemain?.0105:.0025));impactFX(v,0xff9a4a,pemain?6:4);if(d>.2){ptk(v.x,v.y,v.z,{sel:'api',c:0xfff0c0,c1:0xff5a10,t:.4,s:7,s1:12,a:.9});if(!GFX.r)for(let i=banyak(3);i--;)ptk(v.x+serak(3),v.y+serak(2),v.z+serak(3),{sel:'asap',n:1,c:0x4d4650,c1:0x222028,v:[serak(3),4,serak(3)],t:2.2,s:3,s1:9,a:.5,vr:.4})}if(pemain){KI.skor+=2;KI.pukul=(KI.pukul||0)+1}return}
 e.hp-=d;e.kl=.15;if(d>.2){impactFX(v,0xffb45a,4.4);kiLampu(v,0xffa040,30,1,.2)}if(e.hp<=0){e.mati=true;_kv2.set(e.x,e.y,e.z);kiLedak(_kv2,9);percik(_kv2,GFX.r?6:16,0xff8ad8,24,{s:1.2,s1:.2,t:.9});kiJatuh.push({x:e.x,y:e.y,z:e.z,vx:e.vx*.5,vy:e.vy*.3-4,vz:e.vz*.5});if(pemain){KI.skor+=10;KI.jatuh=(KI.jatuh||0)+1;floatTxt('🎯 +10','#ffd23f');SFX.coin()}}}
const kiJatuh=[];// pesawat Nox yang jatuh berasap ke laut
function kiJatuhTick(dt){for(let i=kiJatuh.length;i--;){const q=kiJatuh[i];q.vy-=16*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(Math.random()<dt*(GFX.r?12:34)){ptk(q.x,q.y,q.z,{sel:'api',c:0xffd070,c1:0xff3a10,t:.5,s:2.6,s1:.8,a:.9});ptk(q.x,q.y,q.z,{sel:'asap',n:1,c:0x3a3640,c1:0x1c1a20,t:1.8,s:1.6,s1:5,a:.55,vr:.4})}if(q.y<0){kiJatuh.splice(i,1);kiCebur(q.x,q.z,2.4);kiBunyi('cebur',1,q.x,0,q.z,{r:.6})}}}

/* ---------- musuh ---------- */
const kiPesan=(t,s=5)=>{KI.pesan=t;KI.pesT=s;KI.hud=0};
function kiMuncul(n){for(let i=0;i<n&&KI.E.length<14;i++){const I=KI.induk,a=I&&I.masuk?[I.x+serak(40),I.y-8,I.z+serak(40)]:[KI.x-380+serak(60),KI.y+90+serak(60),KI.z+150+serak(260)];KI.E.push({x:a[0],y:a[1],z:a[2],vx:30,vy:0,vz:0,ry:0,rx:0,hp:1,r:5.5,kl:0,cd:2+Math.random()*2,tj:null,n:i,s:Math.random()*9})}}
function kiMusuhTick(dt,t){let n=0;KI.E=KI.E.filter(e=>!e.mati);for(const e of KI.E){e.kl-=dt;if(!e.tj){const a=Math.random()*6.283;e.ser=!e.ser;if(e.lari)e.tj=[KI.x-900,KI.y+260,KI.z+700,0];else if(e.ser)e.tj=[...((q)=>[q[0],KI.y+34+Math.random()*22,q[1]])(kiDunia(serak(70),serak(210))),1];else e.tj=[KI.x+Math.sin(a)*(170+Math.random()*90),Math.max(24,KI.y+40+serak(70)),KI.z+Math.cos(a)*(210+Math.random()*80),0]}
  const T=e.tj,dx=T[0]-e.x,dy=T[1]-e.y,dz=T[2]-e.z,D=Math.hypot(dx,dy,dz)||1,v=e.lari?90:T[3]?50:44,k=Math.min(1,dt*1.5);e.vx+=(dx/D*v-e.vx)*k;e.vy+=(dy/D*v-e.vy)*k;e.vz+=(dz/D*v-e.vz)*k;e.x+=e.vx*dt;e.y=Math.max(8,e.y+e.vy*dt);e.z+=e.vz*dt;
  // tidak menembus badan kapal
  {const[a,b]=kiLok(e.x,e.z);if(Math.abs(a)<100&&Math.abs(b)<170&&e.y>KI.y-20&&e.y<KI.y+KIB.dk+26){e.vy+=70*dt;e.y+=16*dt}}
  const ry=Math.atan2(e.vx,e.vz),b=beda(ry,e.ry);e.ry+=b*Math.min(1,dt*5);e.rx=-Math.atan2(e.vy,Math.hypot(e.vx,e.vz));e.bk=(e.bk||0)+(Math.max(-1,Math.min(1,-b*2.4))-(e.bk||0))*Math.min(1,dt*4);
  if(D<(T[3]?36:26)){if(e.lari){e.mati=true;continue}e.tj=null}e.cd-=dt;if(!e.lari&&T[3]&&e.cd<=0&&D<150){e.cd=.32;e.is=(e.is||0)+1;if(e.is%5===0)e.cd=1.7;const s=kiDunia(serak(56),serak(240)),q=new THREE.Vector3(s[0],kiDek(),s[1]);kiPeluru(_kv1.set(e.x,e.y,e.z),{b:q,v:190,c:0xff4fb8,w:.7,l:8,kena:v=>{impactFX(v,0xff4fb8,2.4);kiKena(v,.34)}})}
  if(n<14){_kvo.position.set(e.x,e.y,e.z);_kvo.rotation.set(e.rx,e.ry,e.bk,'YXZ');_kvo.scale.setScalar(1.7*(1+Math.max(0,e.kl)));_kvo.updateMatrix();KIV.musuh.setMatrixAt(n++,_kvo.matrix)}if(!GFX.r&&Math.random()<dt*20)ptk(e.x-e.vx*.08,e.y,e.z-e.vz*.08,{c:0xffffff,c1:0xff4fb8,t:.5,s:1.8,s1:.4,a:.7})}
 KIV.musuh.count=n;if(n)KIV.musuh.instanceMatrix.needsUpdate=true}
let kiHi=0;function kiKena(v,d){KI.kuat=Math.max(8,KI.kuat-d);const p=KIV.perisai,q=p.material.uniforms.h.value[kiHi++%8],[a,b]=kiLok(v.x,v.z);_kv2.set(a/112,Math.max(.12,(v.y-KI.y+30)/82),b/186).normalize();q.set(_kv2.x,_kv2.y,_kv2.z,0);if(kiHi%4===0)kiBunyi('perisai',.6,v.x,v.y,v.z)}
const KIAPI=[[29,70,75],[-44,8,52],[27,-94,34]],KINA=[[38,9,12],[-30,10,-26],[8,14,40],[-46,5,18],[22,8,-44]];
const kiNoxH=()=>KI.induk?Math.max(0,KI.induk.hp*Math.max(0,1-Math.max(0,KI.T-8)/(KIAKH-8)*.75)):0;
function kiBakar(x,y,z,k,dt){if(Math.random()<dt*(GFX.r?7:26))ptk(x+serak(k*.4),y,z+serak(k*.4),{sel:'api',c:0xffdc80,c1:0xe03a08,v:[serak(1),4+k,serak(1)],t:.6,s:k*1.3,s1:k*.5,a:.9,vr:1});if(Math.random()<dt*(GFX.r?3:13))ptk(x,y+k*.6,z,{sel:'asap',n:1,c:0x3b373d,c1:0x1d1c21,v:[serak(1.2)-3,7+k,serak(1.2)],d:.25,t:3.4,s:k*.9,s1:k*4,a:.6,vr:.35});if(!GFX.r&&Math.random()<dt*7)kiLampu(_kv3.set(x,y+2,z),0xff7a20,k*9,.75,.28)}
function kiRusakTick(dt){if(KI.selesai)return;for(const[x,z,b]of KIAPI)if(KI.kuat<b){const p=kiTitik(x,KIB.dk+.6,z,_kv1);kiBakar(p.x,p.y,p.z,2.2,dt)}const I=KI.induk;if(I&&I.masuk){const h=kiNoxH(),n=I.mati?5:h<.75?Math.ceil((.75-h)*6.5):0;for(let i=0;i<Math.min(5,n);i++){const[a,b,c]=KINA[i];kiBakar(I.x+a,I.y+b*.7,I.z+c,5,dt)}
  if(!GFX.r&&!I.mati&&Math.random()<dt*22){const a=Math.random()*6.283,r=30+Math.random()*30;ptk(I.x+Math.cos(a)*r,I.y-10,I.z+Math.sin(a)*r,{c:0xffb8f4,c1:0xb02aff,v:[0,-14,0],t:.8,s:4.6,s1:1,a:.6})}}}
function kiIndukTick(dt,t){const g=KIV.induk,I=KI.induk,s=KIV.sinar;if(!I){g.visible=s.visible=false;return}const T=KI.T;
 const u=ptS(0,1,Math.min(1,T/26)),[tx,tz]=kiDunia(-150,330);I.masuk=u>.55;
 if(I.mati){I.jt+=dt;I.y-=dt*(6+I.jt*9);g.rotation.z+=dt*.07;g.rotation.x+=dt*.05;if((I.cl=(I.cl||0)-dt)<=0&&I.jt<6){I.cl=.32;kiLedak(_kv2.set(I.x+serak(100),I.y+serak(24),I.z+serak(100)),16+Math.random()*16,Math.random()<.4?0xff5ad0:0xff8a2a)}if(I.y<-34){if(!I.cb){I.cb=1;for(let i=0;i<8;i++)kiCebur(I.x+serak(90),I.z+serak(90),4);kiBunyi('ledak',1.4,I.x,0,I.z,{r:.4})}if(I.y<-90){KI.induk=null;g.visible=false}return}}
 else{I.x=tx-(1-u)*620;I.z=tz+(1-u)*260;I.y=KI.y+74+(1-u)*150+Math.sin(t/1700)*3;g.rotation.set(Math.sin(t/2300)*.03,t/16000,Math.sin(t/1900)*.03)}
 g.position.set(I.x,I.y,I.z);g.visible=true;KIV.inti.rotation.y=t/900;
 // sinar ke perisai kapal tiap 15 detik
 if(!I.mati&&T>30&&T<KIAKH-6){const f=(T-30)%15;if(f<2.6){if(!I.sn){I.sn=1;I.ti=kiDunia(serak(40),60+serak(120));kiBunyi('induk',1,I.x,I.y,I.z)}const k=f<.9?0:Math.sin((f-.9)/1.7*Math.PI);if(f<.9&&Math.random()<dt*50)ptk(I.x+serak(20),I.y-16+serak(8),I.z+serak(20),{c:0xffffff,c1:0xff5ae0,t:.4,s:3,s1:9,a:.7});s.visible=k>.02;if(s.visible){const b=_kv2.set(I.ti[0],KI.y+66,I.ti[1]);s.position.set(I.x,I.y-14,I.z);s.lookAt(b);s.scale.set(3.4*k,3.4*k,s.position.distanceTo(b));if((I.kn=(I.kn||0)-dt)<=0){I.kn=.25;kiKena(b,.85);impactFX(b,0xff5ae0,5)}}}else{I.sn=0;s.visible=false}}else s.visible=false}
// Meriam Inti Bumi: mengisi tenaga lalu menembak kapal induk Nox
function kiIntiTick(dt,t){const s=KIV.inti_,I=KI.induk,mulai=KI.tI;if(!mulai||!I&&KI.T>mulai+8){s.visible=false;return}const f=KI.T-mulai,a=kiTitik(0,3.4,163,_kv1);
 if(f<4){if(Math.random()<dt*(GFX.r?30:90)){const r=26*(1-f/6),A=Math.random()*6.283,B=Math.random()*3-1.5;ptk(a.x+Math.sin(A)*r,a.y+B*r*.5,a.z+Math.cos(A)*r,{c:0xffffff,c1:0x49d6ff,v:[-Math.sin(A)*r*2,-B*r,-Math.cos(A)*r*2],t:.5,s:1.6,s1:.3,a:.95})}if(Math.random()<dt*24)ptk(a.x,a.y,a.z,{sel:'bintang',c:0xffffff,c1:0x49d6ff,t:.2,s:5+f*5,s1:3,a:.9});s.visible=false}
 else if(f<7&&I){if(!KI.ev.dor){KI.ev.dor=1;bunyi('surya',{v:1});kiPesan('💥 MERIAM INTI BUMI DITEMBAKKAN!',5)}const k=Math.min(1,(f-4)*6)*(f>6.4?(7-f)/.6:1);s.visible=true;s.position.copy(a);_kv2.set(I.x,I.y,I.z);s.lookAt(_kv2);const w=(6.6+Math.sin(t/28)*.7)*k;s.scale.set(w,w,a.distanceTo(_kv2));if(Math.random()<dt*30)kiLampu(a,0x49d6ff,130,2,.3);ptk(a.x,a.y,a.z,{sel:'bintang',c:0xffffff,c1:0x49d6ff,t:.1,s:34,s1:20,a:.8});if((KI.ck=(KI.ck||0)-dt)<=0){KI.ck=.14;impactFX(_kv2.clone().add(_kv3.set(serak(30),serak(10),serak(30))),0x8ae8ff,6)}if(f>5.6&&!I.mati){I.mati=true;I.jt=0;kejutFX(I.x,I.y,I.z,190,0x8ae8ff,1.6);kejutFX(I.x,I.y+4,I.z,120,0xffc070,1.1,1);kiLedak(_kv2.set(I.x,I.y,I.z),46,0xff8a2a);kiLampu(_kv2,0xffb060,420,2.4,1.4);kiMenang()}}else s.visible=false}

/* ---------- jalannya serangan ---------- */
function kiMulai(T,lat){KI.raid=true;KI.latih=lat;KI.kuat=100;KI.skor=KI.jatuh=KI.pukul=0;KI.ev={};KI.E=[];KI.B=[];KI.tI=0;KI.selesai=0;KI.induk=null;KI.bintang=0;KI.ikut=KI.on||FLY||NG.air;efekLain.on=true}
function kiHenti(){KI.raid=false;KI.E=[];KI.B=[];kiJatuh.length=0;KI.induk=null;KIV.pel.count=KIV.musuh.count=0;KIV.sinar.visible=KIV.inti_.visible=KIV.induk.visible=KIV.perisai.visible=false;efekLain.on=RKA.on;KI.hud=0}
function kiMenang(){KI.selesai=1;KI.E.forEach(e=>{e.lari=1;e.tj=null});KI.bintang=KI.kuat>=70?3:KI.kuat>=45?2:1;kiPesan('🏆 Kapal induk Nox jatuh! Bumi selamat.',12);SFX.win();setTimeout(kiHadiah,5200)}
function kiHadiah(){if(!KI.selesai||!(KI.on||KI.skor))return;const R_=RS.ki=RS.ki||{j:0,n:0,s:0};R_.n++;R_.s=Math.max(R_.s,KI.skor);const jam=Math.floor(kiJam()/3600),baru=R_.j!==jam,b=KI.bintang,k=40+20*b+Math.min(80,KI.skor),x=60+30*b+Math.min(120,KI.skor);if(baru){R_.j=jam;addKoin(k,true);gainXP(x,true)}rsave();hudR();const isi=`${'⭐'.repeat(b)}${'☆'.repeat(3-b)}<br>Perisai kapal tersisa <b>${Math.round(KI.kuat)}%</b>. Pesawat Nox yang kamu tembak jatuh: <b>${KI.jatuh||0}</b>. Skor: <b>${KI.skor}</b>.<br>${baru?`Hadiah: <b>🪙 ${k}</b> dan <b>${x} XP</b>.`:'<small>Hadiah pertempuran kapal hanya sekali tiap jam. Terima kasih sudah ikut menjaga bumi!</small>'}`;
 POPS.push(()=>say('🏆 Bumi selamat!',isi,[{t:'Siap jaga lagi! 🫡',p:1}]))}
function kiSerangTick(dt,t){const[T,lat]=kiWaktu();KI.T=T;const on=T>-26&&T<KIDUR&&!(KI.tamat&&kiJam()<KI.tamat);if(on&&!KI.raid)kiMulai(T,lat);if(!on){if(KI.raid)kiHenti();return}const E=KI.ev,sekali=(k,m,f)=>{if(T>=m&&!E[k]){E[k]=1;if(T<m+9)f()}};if(KI.on)KI.ikut=1;
 sekali('al',-24,()=>{kiPesan('🚨 Armada Nox mendekat! Kapal lepas landas.',9);if(KI.on||kiDekat(KI.x,KI.y,KI.z)>.2)bunyi('alarm',{v:.7})});sekali('al2',-12,()=>{if(KI.on)bunyi('alarm',{v:.6});if(KI.on&&KI.gun<0)kiPesan('Dekati meriam besar, lalu pakai untuk menembak!',9)});
 if(T>=0&&!KI.induk&&!KI.selesai&&T<KIAKH)KI.induk={x:0,y:0,z:0,hp:1,r:50,besar:1,vx:0,vy:0,vz:0};
 KIW0.forEach((m,i)=>sekali('g'+i,m,()=>{if(KI.selesai)return;kiMuncul(Math.round((4+i*2)*(GFX.r?.7:GFX.g?1.25:1)));kiPesan(['⚔️ Pesawat Nox datang dari barat!','⚔️ Gelombang kedua! Jaga perisai kapal.','⚔️ Gelombang terakhir, semua meriam tembak!'][i])}));
 if(T>8&&!KI.selesai&&KI.E.length<(WI.U.some(o=>o.jg)?6:3)&&(KI.cad=(KI.cad||0)-dt)<=0){KI.cad=WI.U.some(o=>o.jg)?5:7;/* skuadron robot terbang: musuhnya lebih banyak */kiMuncul(2)}
 const I=KI.induk;if(!KI.tI&&!KI.selesai&&(T>=KIAKH||I&&I.hp<=0)){KI.tI=T;kiPesan('⚡ Perisai Nox melemah! Meriam Inti Bumi mengisi tenaga…',6);bunyi('hitung',{v:.6})}
 if(T>KIDUR-4)KI.E.forEach(e=>{if(!e.lari){e.lari=1;e.tj=null}});
 kiMusuhTick(dt,t);kiIndukTick(dt,t);kiIntiTick(dt,t);kiMeriamTick(dt,t);kiPeluruTick(dt);kiJatuhTick(dt);kiRusakTick(dt);
 if(KI.selesai&&T>KI.tI+26){KI.tamat=kiJam()+KIDUR-T+1;kiHenti();return}
 const p=KIV.perisai,U=p.material.uniforms;p.visible=T>-8&&T<KIDUR-3;U.o.value+=((KI.selesai?0:.34)-U.o.value)*Math.min(1,dt*2);U.h.value.forEach(q=>q.w+=dt*1.5)}

/* ---------- menembak sendiri ---------- */
const kiGunBtn=(()=>{const e=document.createElement('div');e.id='kiG';e.innerHTML='<div id="kiX"><i></i><i></i><i></i><i></i><u></u></div><button type="button" id="kiF">🔥<span>TEMBAK</span></button><button type="button" id="kiK">Keluar</button><p id="kiS"></p>';document.body.appendChild(e);const s=document.createElement('style');s.textContent=`
#kiG{display:none}body.kig #kiG{display:block}body.kig #nav,body.kig #sos,body.kig #aksi,body.kig #joy,body.kig #run,body.kig #jump,body.kig #talk,body.kig #prompt,body.kig #help,body.kig #lacak{display:none!important}
#kiX{position:fixed;left:50%;top:50%;width:74px;height:74px;margin:-37px 0 0 -37px;border:2px solid rgba(255,255,255,.85);border-radius:50%;pointer-events:none;box-shadow:0 0 0 1px rgba(8,20,40,.5),inset 0 0 0 1px rgba(8,20,40,.5)}#kiX i{position:absolute;background:#fff;box-shadow:0 0 0 1px rgba(8,20,40,.5)}#kiX i:nth-child(1),#kiX i:nth-child(2){width:2px;height:16px;left:34px}#kiX i:nth-child(1){top:-10px}#kiX i:nth-child(2){bottom:-10px}#kiX i:nth-child(3),#kiX i:nth-child(4){height:2px;width:16px;top:34px}#kiX i:nth-child(3){left:-10px}#kiX i:nth-child(4){right:-10px}#kiX u{position:absolute;left:32px;top:32px;width:6px;height:6px;border-radius:50%;background:#ffd23f}#kiX.kn{border-color:#ff5a4a;transform:scale(.8)}#kiX.kn u{background:#ff5a4a}
#kiF,#kiK{position:fixed;border:0;color:#fff;font:900 13px Nunito,sans-serif;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none}#kiF{right:max(22px,env(safe-area-inset-right));bottom:24px;width:92px;height:92px;border-radius:50%;background:#c62828;box-shadow:inset 0 0 0 3px rgba(255,255,255,.75);font-size:26px;line-height:1.1}#kiF span{display:block;font-size:12px}#kiF:active,#kiF.on{background:#ff5a3c}
#kiK{left:max(16px,env(safe-area-inset-left));bottom:24px;min-width:92px;min-height:46px;border-radius:12px;background:rgba(10,29,59,.86)}#kiS{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);margin:0;max-width:44vw;padding:6px 14px;border-radius:10px;background:rgba(10,29,59,.8);color:#fff;font:800 13px/1.35 Nunito,sans-serif;text-align:center;pointer-events:none;transition:opacity .6s}`;document.head.appendChild(s);return e})();
let kiDor=false,kiSeret=null;const kiF=$('kiF');
kiF.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();kiDor=true;kiF.classList.add('on');try{kiF.setPointerCapture(e.pointerId)}catch(x){}});['pointerup','pointercancel','lostpointercapture'].forEach(v=>kiF.addEventListener(v,()=>{kiDor=false;kiF.classList.remove('on')}));kiF.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('lepas-tombol',()=>{kiDor=false;kiSeret=null;kiF.classList.remove('on')});$('kiK').addEventListener('click',()=>kiTurun());
$('c').addEventListener('pointerdown',e=>{if(KI.gun>=0&&!kiSeret)kiSeret={id:e.pointerId,x:e.clientX,y:e.clientY}});addEventListener('pointermove',e=>{const s=kiSeret;if(!s||s.id!==e.pointerId||KI.gun<0)return;KI.gy-=(e.clientX-s.x)*.0042;KI.gp+=(e.clientY-s.y)*.0032;s.x=e.clientX;s.y=e.clientY});['pointerup','pointercancel'].forEach(v=>addEventListener(v,e=>{if(kiSeret&&kiSeret.id===e.pointerId)kiSeret=null}));
addEventListener('keydown',e=>{if(KI.gun<0||dlgOpen||/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))return;if(e.code==='KeyE'||e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)kiTurun()}else if(e.code==='Space')e.preventDefault()},true);
function kiNaikMeriam(i){if(ACT||DRIVE||FLY||B||RKA.on||KI.gun>=0||!KI.siap)return;if(RIDE.on)rideOff();const q=KI.tg[i];KI.gun=i;KI.gy=q.ry+KI.h;KI.gp=Math.min(-.06,q.rx);pl.visible=false;document.body.classList.add('kig');$('kiS').textContent=sentuh()?'Geser layar untuk membidik · tahan TEMBAK':'Seret mouse atau A/D/W/S membidik · Spasi menembak · E keluar';KI.pt=0;SFX2.thud();$('kiS').style.opacity=1;clearTimeout(KI.ts);KI.ts=setTimeout(()=>{$('kiS').style.opacity=0},9000);
 if(!KI.raid)toast('Meriam '+(i+1),'Belum ada musuh. Coba latihan: temui Laksamana Bahari di depan menara.')}
function kiTurun(){if(KI.gun<0)return;const q=KI.tg[KI.gun];KI.gun=-1;kiDor=false;kiSeret=null;document.body.classList.remove('kig');pl.visible=true;let k=[0,0],A=0;// berdiri di belakang meriam, kamera menghadap ke meriam
 cari:for(let r=8.8;r<14;r+=1.4)for(let j=0;j<16;j++){const a=q.ry+Math.PI+(j%2?1:-1)*Math.ceil(j/2)*.393,x=q.x+Math.sin(a)*r,z=q.z+Math.cos(a)*r,[u,w]=kiDunia(x,z);if(kpDalam(x,z,1)&&kiPadat(u,w,kiDek(),true)===false){k=[x,z];A=a;break cari}}
 const[x,z]=kiDunia(...k);pl.position.set(x,kiDek(),z);vy=0;yaw=KI.h+A;pl.rotation.y=yaw+Math.PI;camD=9;cam.position.set(x+Math.sin(yaw)*9,kiDek()+5,z+Math.cos(yaw)*9)}
{const f=rpgBusyF;rpgBusyF=function(){return f()||KI.gun>=0}}
function kiGunTick(dt){const i=KI.gun;if(i<0)return;const q=KI.tg[i],bisa=playing&&!dlgOpen&&!PANEL;pl.visible=false;{const[x,z]=kiDunia(q.x,q.z);pl.position.set(x,kiDek(),z);vy=0}
 if(bisa){const kx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),ky=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);KI.gy-=kx*dt*1.15;KI.gp+=ky*dt*.7}
 // busur meriam: tidak memutar ke arah menara kapal
 {const a=q.a0+KI.h,b=beda(KI.gy,a);KI.gy=a+Math.max(-1.9,Math.min(1.9,b));KI.gp=Math.max(-1.05,Math.min(.08,KI.gp))}
 // bantuan bidik: musuh di dekat tengah lingkaran dikejar peluru
 const d=_kv1.set(Math.sin(KI.gy)*Math.cos(KI.gp),-Math.sin(KI.gp),Math.cos(KI.gy)*Math.cos(KI.gp)),o=kiTitik(q.x,KIB.dk+9,q.z,_kv2);let e=null,bs=GFX.r||sentuh()?.982:.988;for(const m of[...KI.E,KI.induk]){if(!m||m.mati)continue;const X=m.x-o.x,Y=m.y-o.y,Z=m.z-o.z,L=Math.hypot(X,Y,Z)||1,c=(X*d.x+Y*d.y+Z*d.z)/L-(m.besar?.02:0);if(L<560&&c>bs){bs=c;e=m}}KI.tj=e;$('kiX').classList.toggle('kn',!!e);
 KI.pt-=dt;if(bisa&&(kiDor||keys.Space)&&KI.pt<=0&&KI.siap){KI.pt=.95;kiTembak(q,e,true)}}
function kiKamera(){const i=KI.gun;if(i<0)return;const q=KI.tg[i],s=Math.sin(KI.gy),c=Math.cos(KI.gy),o=kiTitik(q.x,KIB.dk,q.z,_kv1);cam.position.set(o.x-s*17,o.y+13.5+Math.max(0,KI.gp)*4,o.z-c*17);const k=Math.cos(KI.gp);cam.lookAt(cam.position.x+s*k*100,cam.position.y-Math.sin(KI.gp)*100,cam.position.z+c*k*100)}

/* ---------- papan pertempuran di layar ---------- */
const kiU=document.createElement('div');kiU.id='kiU';kiU.innerHTML='<div><b></b><u></u></div><div class="kbr"><i></i><span></span></div><div class="kbr nox"><i></i><span></span></div><p></p>';
{const s=document.createElement('style');s.textContent='#kiU{display:none;pointer-events:none;padding:7px 11px;border-radius:12px;background:rgba(10,29,59,.86);color:#fff;font:800 12.5px/1.3 Nunito,sans-serif}#kiU.on{display:block}#kiU>div:first-child{display:flex;justify-content:space-between;gap:8px;font-weight:900;font-size:13px}#kiU b{color:#ffd76a}#kiU b,#kiU u{white-space:nowrap}#kiU u{text-decoration:none;font-variant-numeric:tabular-nums}#kiU .kbr{position:relative;height:14px;margin-top:4px;background:rgba(255,255,255,.16);border-radius:4px;overflow:hidden}#kiU .kbr i{display:block;height:100%;background:#2196c9}#kiU .nox i{background:#b03ad0}#kiU .kbr span{position:absolute;inset:0;text-align:center;font:900 10.5px/14px Nunito,sans-serif;text-shadow:0 1px 2px #04122a}#kiU p{margin:5px 0 0}#kiU p:empty{display:none}@media (max-height:430px){#kiU{padding:4px 9px;font-size:11px}#kiU>div:first-child{font-size:11.5px}#kiU .kbr{height:11px}#kiU .kbr span{font-size:9px;line-height:11px}}';document.head.appendChild(s);$('hud').appendChild(kiU)}
const kiMnt=s=>{s=Math.max(0,Math.ceil(s));return(s/60|0)+':'+String(s%60).padStart(2,'0')};
function kiHud(dt){if(KI.pesT>0&&(KI.pesT-=dt)<=0){KI.pesan='';KI.hud=0}if((KI.hud-=dt)>0)return;KI.hud=.25;const dk=kiAda()&&started&&!B&&(KI.on||KI.gun>=0||kiDekat(KI.x,KI.y,KI.z)>.12&&KI.raid),T=KI.T;kiU.classList.toggle('on',dk);if(!dk)return;const q=n=>kiU.querySelector(n),bar=kiU.querySelectorAll('.kbr'),I=KI.induk;bar.forEach(b=>b.style.display=KI.raid&&T>-14?'':'none');bar[1].style.display=I&&!KI.tI&&T>8?'':'none';
 q('b').textContent=KI.raid?KI.selesai?'🏆 Bumi selamat':T<0?'🚨 Nox mendekat':'⚔️ Jaga bumi':'🛳️ Nusantara';let n=3600-(kiJam()-1800)%3600;q('u').textContent=KI.raid?T<0?kiMnt(-T):KI.selesai?'':'Skor '+KI.skor:KI.a>.02?'✈️ '+Math.round(KI.y-PNTI.SL)+' m':'mengapung';
 bar[0].querySelector('i').style.width=KI.kuat+'%';bar[0].querySelector('span').textContent='Perisai kapal '+Math.round(KI.kuat)+'%';if(I){const h=kiNoxH();bar[1].querySelector('i').style.width=h*100+'%';bar[1].querySelector('span').textContent='Kapal induk Nox '+Math.round(h*100)+'%'}
 q('p').textContent=KI.pesan||(KI.raid?'':'Serangan berikutnya '+kiMnt(n))}

/* ---------- awak kapal, naik, dan turun ---------- */
const kiPerintah=j=>{KI.cmd=[Math.round(kiJam()),j];mpSend(true)};
const kiMuat=(lx,lz,arah)=>{const[x,z]=kiDunia(lx,lz);pl.position.set(x,kiDek(),z);pl.rotation.y=KI.h+arah;yaw=KI.h+arah+Math.PI;vy=0;KI.on=window.__diKapal=true;cam.position.set(x+Math.sin(yaw)*9,kiDek()+5,z+Math.cos(yaw)*9);if(PET_ON){const o=petObj();if(o)o.g.position.set(x+1.5,kiDek(),z+1)}};
function kiNaik(){if(ACT||DRIVE||FLY||B||!bolehAngkasa('kapal'))return;if(RIDE.on)rideOff();SFX.magic();gelapkan(()=>{if(DRIVE||FLY||B)return;kiMuat(...KIB.muncul,0);toast('Selamat datang di Nusantara 🛳️','Meja Rute ada di depanmu, Laksamana Bahari di sebelah kiri')})}
function kiPulang(){if(ACT||DRIVE||FLY||B)return;if(RIDE.on)rideOff();gelapkan(()=>{if(DRIVE||FLY||B)return;KI.on=window.__diKapal=false;const x=-486,z=PLN.j.z;pl.position.set(x,PLN.y,z);pl.rotation.y=Math.PI/2;yaw=-Math.PI/2;vy=0;cam.position.set(x-9,6,z)})}
const kiLihatIlmu=()=>say('Laksamana Bahari · Nusantara','Panjang kapal ini hampir <b>300 meter</b>, kira-kira sepanjang tiga lapangan bola.<br>Empat <b>baling-baling raksasa</b> mendorong udara ke bawah supaya kapal terangkat, seperti helikopter.<br>Senjatanya: <b>8 meriam besar</b> bertiga laras, <b>10 meriam cepat</b>, <b>4 peluncur rudal</b>, dan <b>Meriam Inti Bumi</b> di bawah haluan.<br><small>Di dunia nyata belum ada kapal induk yang bisa terbang. Yang mengapung ada, dan panjangnya memang sekitar 300 meter.</small>',[{t:'Keren! 🤩',p:1},{t:'Kembali',f:kiBahari}]);
function kiBahari(){const naik=!plnSandar()&&KI.y>PNTI.SL+4,t=kiWaktu()[0],sib=KI.raid;say('Laksamana Bahari · Nusantara',sib?'Kita sedang diserang! Cepat ke <b>meriam besar</b> mana saja dan bantu menembak!':`Selamat datang di <b>Nusantara</b>, benteng penjaga bumi. Armada Nox datang tiap jam di menit ke-30, <b>${kiMnt(3600-(kiJam()-1800)%3600)}</b> lagi.<br>Apa perintahmu?`,sib?[{t:'Siap! 🫡',p:1},{t:'Turun ke pelabuhan',f:kiPulang}]:[{t:'🌌 Pilih rute ke planet',f:()=>izBuka()},{t:'🧭 Ambil kemudi',f:()=>kiKemudi()},{t:naik?'⚓ Pulang ke pelabuhan':'⬆️ Terbangkan kapal',f:()=>{const dok=plnSandar();kiPerintah(naik?0:1);bunyi('sirene',{v:.5});if(!naik&&dok)return flLepas();toast(naik?'Kapal pulang ke pelabuhan ⚓':'Kapal lepas landas! 🛳️',naik?'Jembatan naik terpasang lagi setelah kapal bersandar':'Baling-baling berputar penuh. Lihat ke laut!')}},{t:'🎯 Latihan tempur',f:()=>{if(KI.raid)return;kiPerintah(2);toast('Latihan tempur dimulai!','Pergi ke salah satu meriam besar')}},{t:'Tentang kapal ini',f:kiLihatIlmu},{t:'Turun ke pelabuhan',f:kiPulang},{t:'Nanti dulu',p:1}])}
Object.assign(NPCAT,{bahari:[PNTI.x1-22,PNTI.jz-3],arunika:[PNTI.x1-24,PNTI.jz-3],damar:[PNTI.x1-26,PNTI.jz-3]});
kNpc('bahari','Laksamana Bahari','Komandan Nusantara',{shirt:0xf8fafc,pants:0xf8fafc,hair:0x14100d,hat:0x10335f},{},kiBahari);
kNpc('arunika','Letnan Arunika','Kepala meriam',{shirt:0x334155,pants:0x1f2937,hair:0x1c1410,hat:0xf59e0b},{},()=>say('Letnan Arunika · Kepala meriam','Berdiri di dekat <b>meriam besar</b>, lalu tekan <b>PAKAI</b>. '+(sentuh()?'Geser layar untuk membidik dan tahan <b>TEMBAK</b>.':'Seret mouse untuk membidik dan tekan <b>Spasi</b>.')+'<br>Kalau lingkarannya merah, sasaran sudah terkunci. Tembak juga <b>kapal induk Nox</b> supaya Meriam Inti Bumi bisa menembak lebih cepat!',[{t:'Mengerti! 🎯',p:1}]));
kNpc('damar','Sersan Damar','Penjaga jembatan Nusantara',{shirt:0x334155,pants:0x1f2937,hair:0x1c1410,hat:0x10335f},{},()=>izBoleh('kapal')?say('Sersan Damar · Penjaga jembatan',plnSandar()?'Kartu Awakmu sah, Kesatria! <b>Nusantara</b> sedang bersandar. Jalan saja lewat jembatan di sampingku sampai ke geladak.<br>Pilih tujuanmu di <b>Meja Rute</b>, lalu kapal terbang masuk ke <b>Gerbang Bintang</b>.':`Kartu Awakmu sah, Kesatria! <b>Nusantara</b> sedang ${KI.raid?'bertempur':'terbang'}, jadi jembatannya ditutup dulu.<br>Kalau tidak mau menunggu, kapal kecilku bisa mengantarmu ke geladak.`,[{t:plnSandar()?'🛗 Antar aku langsung ke geladak':'🚁 Antar aku ke geladak',f:kiNaik,p:!plnSandar()},{t:'🗺️ Lihat Izin Angkasa',f:()=>openPanel('izin')},{t:plnSandar()?'Aku jalan saja! 🚶':'Aku tunggu di sini',p:plnSandar()}]):bolehAngkasa('kapal'));
const KIN=[['bahari',29.5,-9,-Math.PI/2],['arunika',-29,-3-10,Math.PI/2]].map(([k,x,z,r])=>({n:KN[k],x,z,r,talk:KN[k].talk}));
{const buang=n=>{const g=n.g.position,c=circ.find(q=>Math.abs(q[0]-g.x)<.01&&Math.abs(q[1]-g.z)<.01);if(c){c[0]=1e6;c[1]=1e6}return c};KIN.forEach(q=>{buang(q.n);q.n.g.visible=false});
 const g=KN.damar.g,c=buang(KN.damar),x=-494,z=PLN.j.z+5.6;g.position.set(x,PLN.y,z);g.rotation.y=Math.PI/2;if(c){c[0]=x;c[1]=z}}
KIB.meriam.forEach((q,i)=>{const o={name:'Meriam '+(i+1),verb:'Pakai ',btn:'PAKAI',x:1e6,z:0,r:7.4,ada:()=>KI.on&&KI.gun<0&&KI.siap,talk:()=>kiNaikMeriam(i)};BNO.push(o);(KI.bn=KI.bn||[]).push([o,q[0],q[1]])});
const kiTangga={name:'Lift kapal Nusantara',verb:'Naik ',btn:'NAIK',x:1e6,z:0,r:9,ada:()=>!KI.on&&swim&&KI.y<3,talk:kiNaik};BNO.push(kiTangga);

/* ---------- jaringan ---------- */
window.__kid=()=>{if(!KI.on)return 0;const p=pl.position,[a,b]=kiLok(p.x,p.z),q=v=>Math.round(v*100)/100;return[q(a),q(b),q(beda(pl.rotation.y,KI.h)),q(p.y-kiDek())]};
window.__kiw=()=>KI.cmd[0]&&kiJam()-KI.cmd[0]<KICMD?KI.cmd:0;
{const f=mpPeers;mpPeers=function(L){f(L);const t=kiJam();for(const p of L){const c=p.presence&&p.presence.ki;if(!Array.isArray(c)||!Number.isFinite(c[0])||![0,1,2].includes(c[1])||c[0]>t+5||t-c[0]>KICMD||c[0]<=KI.cmd[0])continue;const[T]=kiWaktu();if(T>-26&&T<KIDUR)continue;KI.cmd=[c[0],c[1]]}}}

/* ---------- detak ---------- */
const KIP=Array.from({length:4},(_,i)=>({f:i*1.571,r:210+i*14,y:52+i*9}));
// langit, awan, arah matahari, dan bayangan mengikuti tinggi geladak
let kiBy=0;function kiLangitTick(dt,t){if(!KI.siap)return;const ada=kiAda()&&playing!==undefined;kiLampuTick(dt);KIU.t.value=t/1000%5000;KIU.si.value=dayF;if(!ada){KIV.kubah.visible=false;if(PNTI.semburat)PNTI.semburat.visible=true;if(KIV.awan)KIV.awan.visible=false;efekLain.pendar=false;if(kiBy){kiBy=0;Object.assign(sun.shadow.camera,{left:-70,right:70,top:70,bottom:-70});sun.shadow.camera.updateProjectionMatrix()}return}
 KIU.sH.value.copy(scene.fog.color);KIU.sZ.value.setHex(0x061028).lerp(_kvc.setHex(0x2668bd),dayF);KIU.sL.value.setHex(0x02070f).lerp(_kvc.setHex(0x0d3f68),dayF);
 const d=Math.hypot(cam.position.x-KI.x,cam.position.y-KI.y,cam.position.z-KI.z),o=(1-ptS(420,640,d))*(ptAda?1:0);KIV.kubah.visible=o>.01;KIV.kubah.material.uniforms.o.value=o;KIV.kubah.position.copy(cam.position);KIV.kubah.scale.setScalar(cam.far*.9);{const q=PNTI.semburat||PNTI.G.children.find(m=>m.renderOrder===-3);if(q){PNTI.semburat=q;q.visible=!(o>.5&&cam.far<1400)}}if(KIV.awan){KIV.awan.visible=o>.01&&KI.km!==4;KIV.awan.material.uniforms.o.value=o}efekLain.pendar=d<330;
 const dk=KI.on||KI.gun>=0?1:0;if(dk!==kiBy){kiBy=dk;const q=dk?GFX.g?105:85:70;Object.assign(sun.shadow.camera,{left:-q,right:q,top:q,bottom:-q});sun.shadow.camera.updateProjectionMatrix()}}
function kiTick(dt,t){for(const a of MP.av.values()){const s=a.tgt,k=s&&s.kd;if(Array.isArray(k)&&k.length===4&&k.every(Number.isFinite)&&Math.abs(k[0])<60&&Math.abs(k[1])<150){const[x,z]=kiDunia(k[0],k[1]);s.p=[x,kiDek()+Math.max(0,Math.min(40,k[3])),z];s.r=k[2]+KI.h}}
kiBawa(()=>kiLetak(dt));const p=pl.position,ada=kiAda();
 {const[a,b]=kiLok(p.x,p.z);KI.on=ada&&!FLY&&!DRIVE&&!NG.air&&(!!KI.km||!swim&&p.y>kiDek()-1.2&&p.y<kiDek()+9&&kpDalam(a,b));kiIkutTick()}
 KIN.forEach(q=>{const[x,z]=kiDunia(q.x,q.z),g=q.n.g;g.position.set(x,kiDek(),z);g.visible=ada&&KI.on;q.n.talk=KI.on&&KI.gun<0?q.talk:null;if(!KI.on)g.rotation.y=KI.h+q.r});
 if(!ada){if(KI.gun>=0)kiTurun();if(KI.raid&&KI.siap)kiHenti();if(KI.G)KI.G.visible=false;if(KIV.buih)KIV.buih.visible=false;kiHud(dt);return}
 if(kiBi<KIBG.length){if((kiBt=(kiBt+1)%4)===0)KIBG[kiBi++]();if(kiBi<KIBG.length)return}
 KI.bn.forEach(([o,x,z])=>{if(!KI.on){o.x=1e6;return}const[a,b]=kiDunia(x,z),d=Math.hypot(p.x-a,p.z-b)||1;/* titik pakai ada di sisi meriam yang terdekat dengan pemain */o.x=a+(p.x-a)/d*4;o.z=b+(p.z-b)/d*4});
 if(swim&&KI.y<3){const[a,b]=kiLok(p.x,p.z),B_=Math.max(-140,Math.min(110,b)),w=kpLebar(B_,1)+2;[kiTangga.x,kiTangga.z]=kiDunia(a<0?-w:w,B_)}
 if(!KI.on&&!FLY&&!NG.air)kiGeser(p,1.6);MOBIL.forEach(C=>{if(C.air)kiGeser(C.g.position,C.w+1.2,C)});
 const G=KI.G;G.visible=true;G.position.set(KI.x,KI.y,KI.z);G.rotation.y=KI.h;G.updateMatrixWorld(true);
 [KIBH.m,KIBH.r,KIBH.l].forEach(m=>m.emissive.setHex(0x1e2a3c).multiplyScalar(1-dayF));// lampu sorot geladak di malam hari
 // putaran baling-baling: pelan saat mengapung, penuh saat naik
 const naik=KI.a>.001,mau=naik||kiMau()===1?1:.12;KI.sp+=(mau-KI.sp)*Math.min(1,dt*.5);KI.pt_=(KI.pt_||0)+dt*(1.2+KI.sp*15);KIB.bilah.forEach(([x,z],i)=>kiSet(KIV.bilah,i,x,12.6,z,KI.pt_*(i%3?1:-1)));KIV.bilah.instanceMatrix.needsUpdate=true;
 KIV.kabur.material.uniforms.o.value=Math.max(0,KI.sp-.3)*.62;KIV.angin.material.uniforms.o.value=Math.max(0,KI.sp-.35)*(.25+.5*(1-dayF*.5));KIV.api.material.uniforms.o.value=ptS(.02,.2,KI.a)*(.9+.1*Math.sin(t/40));KIV.kabur.visible=KIV.angin.visible=KI.sp>.36;KIV.api.visible=KI.a>.02;
 KIV.radar.rotation.y=t/1500;KIV.bendera.rotation.y=2.3+Math.sin(t/800)*.2;KIV.bendera.scale.x=.94+.06*Math.sin(t/210);KIV.awak.visible=!GFX.r&&(KI.on||p.distanceTo(G.position)<230);
 // empat pesawat jaga berputar selama kapal terbang
 {const n=KI.a>.6||KI.raid?4:0,m=KIB.jet.length;KIV.jet.count=m+n;for(let i=0;i<n;i++){const q=KIP[i],w=t/1000*.21+q.f;kiSet(KIV.jet,m+i,Math.sin(w)*q.r,q.y+Math.sin(t/1700+i)*5,Math.cos(w)*q.r*1.15,w+1.571,0,1.15,-.45);if(!GFX.r&&Math.random()<dt*9){const v=kiTitik(Math.sin(w-.045)*q.r,q.y+Math.sin(t/1700+i)*5+2,Math.cos(w-.045)*q.r*1.15,_kv1);ptk(v.x,v.y,v.z,{c:0xffffff,c1:0xa8d8ff,t:1,s:.8,s1:.2,a:.6})}
   if(KI.raid&&KI.T>4&&(q.cd=(q.cd||i)-dt)<=0){q.cd=.7;const e=KI.E.find((e,j)=>!e.mati&&j%4===i)||KI.E[0];if(e&&!e.mati&&!e.lari)kiPeluru(kiTitik(Math.sin(w)*q.r,q.y,Math.cos(w)*q.r*1.15,_kv1),{b:kiPusat(e).clone(),tj:()=>e.mati?null:kiPusat(e),v:250,c:0xffe08a,w:.38,l:8,kena:v=>kiLuka(e,.05,v)})}}KIV.jet.instanceMatrix.needsUpdate=true}
 // laut di bawah kapal
 {const b=KIV.buih,U=b.material.uniforms,r=KI.y-PNTI.SL;b.visible=r<100&&kiDiLaut(KI.x,KI.z);b.position.set(KI.x,PNTI.SL+.32,KI.z);b.rotation.y=KI.h;U.l.value=1-ptS(3,9,r);U.s.value=Math.max(0,KI.sp-.35)*1.5*(1-ptS(18,80,r));U.r.value=ptS(5,20,r)*(1-ptS(60,100,r));
  if(b.visible&&naik&&r>7&&r<52&&KI.a<kiMau()){const n=GFX.r?1:banyak(3);for(let i=0;i<n;i++){const z=-140+Math.random()*250,s=Math.random()<.5?-1:1,v=kiTitik(s*kpLebar(z,0)*Math.random(),-7,z,_kv1);ptk(v.x,v.y,v.z,{sel:'lembut',c:0xffffff,c1:0xbfe6f2,v:[serak(1),-4,serak(1)],g:14,t:1.5,s:.7,s1:1.3,a:.65})}}
  if(b.visible&&KI.sp>.6&&r<46&&Math.random()<dt*(GFX.r?10:44)){const[x,z]=KIB.bilah[Math.random()*4|0],a=Math.random()*6.283,q=kiDunia(x+Math.sin(a)*24,z+Math.cos(a)*24);ptk(q[0],PNTI.SL+.6,q[1],{sel:'asap',n:1,c:0xf4fbff,c1:0xcfe8f2,v:[Math.sin(a+KI.h)*17,3.4,Math.cos(a+KI.h)*17],d:.7,t:1.9,s:3,s1:11,a:.3,vr:.3})}}
 kiSerangTick(dt,t);if(!KI.raid){if((KI.dm=(KI.dm||0)-dt)<=0){KI.dm=GFX.r?.12:.03;kiMeriamTick(GFX.r?.12:Math.max(dt,.03),t)}if(KI.B.length||KIV.pel.count)kiPeluruTick(dt)}kiPecahTick(dt);
 kiGunTick(dt);kiHud(dt);}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);kiTick(dt,t);kiLangitTick(dt,t)}}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);if(KI.gun>=0)kiKamera();if(KIV.awan&&KIV.awan.visible)PNTI.awan.visible=AWANA.visible=false;if(KI.siap&&(KI.on||KI.gun>=0)&&playing&&!RK.or){sun.position.y+=kiDek();sun.target.position.y=kiDek()}{const F=scene.fog,K=window.__diKapal&&!RK.or&&!B;/* dari ketinggian kabut dimundurkan supaya daratan di bawah tetap jelas */if(K){KI.kbt=1;if(GFX.r){F.near=190;F.far=450;const j=p.x>-760?470:900;if(cam.far!==j){cam.far=j;cam.updateProjectionMatrix()}}else{F.near=240;F.far=1300}}else if(KI.kbt){KI.kbt=0;F.near=140;F.far=720}}if(!GFX.r&&ptAda&&(KI.on||KI.gun>=0)&&!RK.or){const j=1500;if(cam.far<j){KI.far=cam.far;cam.far=j;cam.updateProjectionMatrix()}}else if(KI.far){cam.far=KI.far;KI.far=0;cam.updateProjectionMatrix()}}}
{const f=suasana;suasana=function(n,v,r){if(n==='s-mesin'&&KI.siap&&kiAda()&&!B){const k=Math.max(0,1-Math.hypot(pl.position.x-KI.x,pl.position.y-KI.y,pl.position.z-KI.z)/(KI.on?1e4:330))*(.10+.32*Math.max(0,KI.sp-.1));if(k>v)return f(n,k,.42+KI.sp*.16)}f(n,v,r)}}
{const f=pilihMusik;pilihMusik=p=>{const n=f(p);return n&&!/^(menu|tempur|boss|luncur)$/.test(n)&&KI.raid&&KI.T>-14&&!KI.selesai&&(KI.on||KI.gun>=0)?'serangan':n}}

/* ---------- letak terakhir di geladak setelah halaman dimuat ulang ---------- */
const KIS='pilarmas-kapal';{const f=psCatat;psCatat=function(){if(BLJ.on||BLJ.akhir)return;if((KI.on||KI.gun>=0)&&started&&!AKUN.muat()){const[a,b]=kiLok(pl.position.x,pl.position.z);try{localStorage.setItem(KIS,JSON.stringify({x:Math.round(a*10)/10,z:Math.round(b*10)/10,w:Math.round((yaw-KI.h)*100)/100,a:psNama()}))}catch(e){}return}if(KI.ps===undefined||KI.ps){KI.ps=0;try{localStorage.removeItem(KIS)}catch(e){}}f()}}
function kiPulih(){let s;try{s=JSON.parse(localStorage.getItem(KIS))}catch(e){}if(!s||s.a!==psNama()||![s.x,s.z,s.w].every(Number.isFinite))return;kiLetak(0);let{x,z}=s;const[a,b]=kiDunia(x,z);if(kiPadat(a,b,kiDek(),true)!==false)[x,z]=KIB.muncul;kiMuat(x,z,s.w-Math.PI);KI.ps=1}

/* ---------- nama tempat dan peta kecil ---------- */
const KIZN=['Kapal Induk Nusantara','Benteng penjaga bumi',0,0,150/S];ZONES.unshift(KIZN);
{const f=ptTick;ptTick=function(dt,t){f(dt,t);if(KI.on){const q=P2(KI.x,KI.z);KIZN[2]=q[0];KIZN[3]=q[1]}else KIZN[2]=1e7}}
{const f=benuaMM;benuaMM=function(){const r=f();if(r&&!KI.pk&&diPt(pl.position)&&KI.a>=0){const T=(x,z)=>{const[a,b]=kiDunia(x,z),[u,v]=P2(a,b);return[mx(u),my(v)]};mg.save();mg.globalAlpha=1;const isi=(L,c)=>{mg.fillStyle=c;mg.beginPath();L.forEach((q,i)=>i?mg.lineTo(...T(...q)):mg.moveTo(...T(...q)));mg.closePath();mg.fill()};KIB.bilah.forEach(([x,z])=>{const[a,b]=T(x,z);mg.fillStyle='#55616f';mg.beginPath();mg.arc(a,b,26/S*k,0,7);mg.fill()});isi(KIB.tepi,'#2c3540');isi([[-3,-120],[3,-120],[3,125],[-3,125]],'#e9b43a');mg.restore();KI.E.forEach(e=>dot(e.x,e.z,'#ff4fb8',4,'#fff'))}return r}}
kiPulih();
Object.assign(window,{__ki:{KI,KIV,KIB,kiDunia,kiLok,kiNaik,kiPulang,kiNaikMeriam,kiTurun,kiPerintah,kiWaktu,kiMau,kiMuat,kiPadat,kiDek,kiBahari,kiLedak,kiLampu,KIU,kiNoxH}});
