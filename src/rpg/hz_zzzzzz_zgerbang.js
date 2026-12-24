/* =====================================================================
   GERBANG TITAN v2.32 — portal raksasa khusus RAKSA.
   Satu di samping Hanggar RAKSA (menuju Medan Titan), kembarannya di
   Perkemahan Titan (pulang ke Bulan tanpa turun dari robot).
   Robot cukup berjalan menembusnya. Manusia ditahan pelindungnya dan
   ditawari naik robot. Bentuk pilarnya meniru candi bentar.
     GBR[0] Bulan, GBR[1] Medan; sumbu +z gerbang = arah datangnya robot
   ===================================================================== */
const GBR=[{id:'bulan',x:BLC[0]+95,z:BLC[1]-138,ry:-.69,c:0xb388ff,c2:0xffc23d,n:'GERBANG TITAN',s:'Khusus RAKSA · menuju Medan Titan'},{id:'medan',x:MDC[0]+MDGB[0],z:MDC[1]+MDGB[1],ry:Math.PI,c:0x5bdcff,c2:0xffc23d,n:'GERBANG PULANG',s:'Khusus RAKSA · kembali ke Bulan'}];
const GBT=14.4,GBJ=13.2;// tinggi pusat dan jari-jari lubang
const gbDunia=(G,a,b)=>{const c=Math.cos(G.ry),s=Math.sin(G.ry);return[G.x+a*c+b*s,G.z-a*s+b*c]},gbLokal=(G,x,z)=>{const c=Math.cos(G.ry),s=Math.sin(G.ry),dx=x-G.x,dz=z-G.z;return[dx*c-dz*s,dx*s+dz*c]};
const GBS={jalan:false,tahan:0,pesan:0,kenal:false};

/* ---------- tempatnya dibersihkan dari batu; pilar menghalangi orang dan robot ---------- */
{const G=GBR[0],bersih=(x,z,r)=>{const[a,b]=gbLokal(G,x,z);return Math.abs(a)<28+r&&b>-8-r&&b<34+r};
 for(let i=BTB_.length-1;i>=0;i--){const[x,z,s]=BTB_[i],X=BLC[0]+x,Z=BLC[1]+z;if(!bersih(X,Z,s))continue;BTB_.splice(i,1);const k=circ.findIndex(q=>q[0]===X&&q[1]===Z);if(k>=0)circ.splice(k,1)}
 STARS.forEach(q=>{const[a,b]=gbLokal(G,q.x,q.z);if(Math.abs(a)<27&&Math.abs(b)<9){[q.x,q.z]=gbDunia(G,Math.max(-9,Math.min(9,a)),13);q.m.position.x=q.x;q.m.position.z=q.z}});// bintang jangan terjebak di pilar
 [-1,1].forEach(s=>[-2.2,2.2].forEach(b=>{const[x,z]=gbDunia(G,s*20.4,b);circ.push([x,z,4.2])}));[-1,1].forEach(s=>{const[x,z]=gbDunia(G,s*20.6,0);mkPadat.push([x-BLC[0],z-BLC[1],3.6])})}

/* ---------- bentuk: dua candi bentar baja yang menjepit cincin portal ---------- */
function gbPilar(K,s,G){const W=[8,7,6,4.8,3.6,2.4],H=[7,6.4,5.8,5.2,4.6,4],D=[9.4,8.2,7,5.8,4.6,3.4],x0=s*16.6;let y=.4;
 boxB(K,x0+s*4.2,.5,0,10.4,1,12,0x3a4352,0,.3);
 W.forEach((w,i)=>{const h=H[i],d=D[i],x=x0+s*w/2;boxB(K,x,y+h/2,0,w,h,d,i%2?0x566274:0x46515f,0,.35);
  // pelipit emas bertingkat, ciri candi
  boxB(K,x+s*.35,y+h-.3,0,w+1,.75,d+1.1,0xc99a2e,0,.2);boxB(K,x+s*.2,y+h-.95,0,w+.5,.45,d+.6,0x2b3340,0,.12);
  [-1,1].forEach(b=>{K.geo('sinar',_kbs,G.c,x-s*w*.18,y+h/2-.4,b*(d/2+.03),.34,h-2.2,.1);boxB(K,x+s*w*.16,y+h/2-.4,b*(d/2+.08),w*.4,h-2.6,.35,0x7d8a9c,0,.12);K.geo('sinar',_kbs,G.c2,x+s*w*.16,y+h/2+h*.2,b*(d/2+.28),w*.22,.16,.06)});
  if(i<4)K.geo('polos',pelat(1,3.2,1.6,.25),0xc99a2e,x+s*(w/2+.5),y+h+.6,0,1,1,1,0,0,s*-.42);y+=h});
 K.geo('sinar',_ts,G.c2,x0+s*1.2,y+1.6,0,.95,1.7,.95);tor(K,'polos',0xc99a2e,x0+s*1.2,y+.4,0,1.15,.24);
 // cakar penjepit cincin
 [[6.2,.5],[14.4,0],[22.6,-.5]].forEach(([q,m])=>{const L=5;K.geo('polos',pelat(L,2.3,4.6,.4),0x6d7a8c,s*(15.9-Math.abs(m)*3),q,0,1,1,1,0,0,s*-m);K.geo('sinar',_kbs,G.c,s*(15.6-Math.abs(m)*3),q,2.34,2.6,.24,.08,0,0,s*-m)})}
function gbBangun(G,K){gbPilar(K,-1,G);gbPilar(K,1,G);
 for(let i=0;i<24;i++){const a=(i+.5)/24*6.2832,R=15.2;K.geo('polos',pelat(3.95,2.5,i%2?3.6:3,.3),i%2?0x3c4655:0x55616f,Math.cos(a)*R,GBT+Math.sin(a)*R,0,1,1,1,0,0,a+Math.PI/2);if(i%2)[-1,1].forEach(b=>K.geo('polos',pelat(2.2,1.1,.3,.1),0xc99a2e,Math.cos(a)*(R+.3),GBT+Math.sin(a)*(R+.3),b*1.84,1,1,1,0,0,a+Math.PI/2))}
 [-1,1].forEach(b=>tor(K,'sinar',G.c,0,GBT,b*1.2,13.75,.17,0,0,0,72));
 // ambang, landasan, dan papan nama dua sisi
 boxB(K,0,.3,0,33,.6,7.4,0x3a4352,0,.2);[-1,1].forEach(b=>{K.geo('sinar',_kbs,G.c2,0,.62,b*3.2,24,.06,.22);[-1,1].forEach(s=>{for(let k=0;k<5;k++){K.C(s*8.6,.5,b*(8+k*6),.5,.7,1,0x3a4352,10);K.geo('sinar',_ts,k%2?G.c2:G.c,s*8.6,1.15,b*(8+k*6),.42,.42,.42)}});
  papanB(K,G.n,G.s,25,4.6,0,GBT+20.6,b*1.05,b>0?0:Math.PI,'#1d0b3f','#ffffff',G.id==='bulan'?'#d8b4fe':'#9be8ff')});
 boxB(K,0,GBT+20.6,0,26.6,5.6,1.8,0x2b3340,0,.4);[-1,1].forEach(b=>K.geo('polos',pelat(26.9,.5,2.2,.15),0xc99a2e,0,GBT+20.6+b*2.9,0));[-9.4,9.4].forEach(x=>boxB(K,x,GBT+16.4,0,1.4,4.4,1.4,0x46515f,0,.2))}

/* ---------- permukaan portal: jendela tiga dimensi ke tempat tujuan ---------- */
const gbBahan=G=>new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{t:EFT,u:{value:0},g:{value:0},b:{value:G.id==='bulan'?0:1},k:{value:new THREE.Vector3(0,0,60)},c:{value:new THREE.Color(G.c)},r:{value:new THREE.Vector3(0,0,-9)}},
 vertexShader:'varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 q;uniform float t,u,g,b;uniform vec3 k,c,r;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float el(vec2 p,vec2 s){return length(p/s)-1.;}
void main(){vec2 p=q.xy/${GBJ.toFixed(1)};float R=length(p),A=atan(p.y,p.x);
 float w=pow(R,5.)*.55*sin(t*.9+R*7.);vec2 m=mat2(cos(w),-sin(w),sin(w),cos(w))*q.xy;m+=(vec2(n(p*4.+t*.5),n(p*4.-t*.4+9.))-.5)*(.5+R*1.6);
 vec3 d=q-k;vec2 e=d.xy/max(abs(d.z),length(d)*.12);if(k.z<0.){e.x=-e.x;m.x=-m.x;}
 vec2 s=m+e*300.;float y=s.y/190.;
 vec3 lo=mix(vec3(1.25,.55,.17),vec3(.13,.17,.3),b),hi=mix(vec3(.3,.07,.36),vec3(.01,.012,.035),b);vec3 o=mix(lo,hi,smoothstep(-.12,.75,y+.18*(n(s/60.+t*.05)-.5)));
 vec2 z=floor(s/5.);o+=step(.985,h(z))*smoothstep(.5,.1,length(fract(s/5.)-.5))*(.3+.7*b)*smoothstep(.0,.4,y);
 if(b>.5){vec2 E=(s-vec2(70.,95.))/36.;float l=length(E);vec3 B=mix(vec3(.08,.3,.75),vec3(.9,.96,1.),smoothstep(.5,.75,n(E*3.+vec2(t*.03,0))));B=mix(B,vec3(.15,.5,.25),smoothstep(.62,.7,n(E*2.3+7.))*.8);o=mix(o,B*(.35+.75*smoothstep(-.9,.7,-E.x+E.y*.3)),smoothstep(1.,.97,l));o+=vec3(.25,.55,1.)*exp(-max(0.,l-1.)*7.)*step(1.,l)*.6;}
 for(int i=0;i<4;i++){float f=float(i),D=150.-f*40.;vec2 v=m+e*D;float H=-12.+(3.-f)*7.+(n(vec2(v.x*.035+f*9.,1.))-.5)*(34.-f*5.)+(n(vec2(v.x*.16,f))-.5)*6.;
  if(b<.5&&i==1){vec2 T=(v-vec2(5.+4.*sin(t*.22),6.+.6*sin(t*1.1)))/17.;float a=min(el(T-vec2(0.,-.4),vec2(.95,1.25)),el(vec2(abs(T.x),T.y)-vec2(1.02,.32),vec2(.55,.48)));a=min(a,el(vec2(abs(T.x),T.y)-vec2(1.3,-.75),vec2(.34,1.)));a=min(a,el(T-vec2(0.,1.02),vec2(.42,.42)));vec2 J=vec2(abs(T.x)-.36,T.y-1.42);a=min(a,max(abs(J.x-J.y*.45)-(.16-J.y*.22),abs(J.y)-.42));
   float Q=smoothstep(.06,-.02,a);o=mix(o,mix(vec3(.1,.03,.09),vec3(.42,.13,.09),smoothstep(-.35,.05,a)*.8),Q);o+=vec3(1.,.75,.2)*exp(-length(vec2(abs(T.x)-.15,T.y-1.06))*26.)*2.;o+=vec3(1.,.5,.12)*exp(-length(T-vec2(0.,.0))*6.)*(.8+.4*sin(t*2.2));}
  if(b>.5&&i==2){vec2 T=v-vec2(-9.,-8.);float a=length(T)-20.;float Q=smoothstep(.5,-.5,a)*step(0.,T.y+8.);vec2 L=abs(fract(vec2(atan(T.x,T.y+3.)*3.2,length(T)*.17))-.5);o=mix(o,vec3(.2,.55,.75)+vec3(.5,.7,.8)*step(.42,max(L.x,L.y))+vec3(1.,.8,.45)*step(.72,h(floor(T*.8)))*step(T.y,9.)*.8,Q*.85);}
  vec3 M=mix(mix(vec3(.62,.2,.16),vec3(.1,.03,.09),f/3.),mix(vec3(.3,.33,.42),vec3(.62,.64,.7),f/3.),b);M*=.75+.5*n(v*.3+f*5.);M+=mix(vec3(1.,.45,.1),vec3(.3,.4,.6),b)*exp(-max(0.,H-v.y)*.3)*.35;o=mix(o,M,smoothstep(-.4,.4,H-v.y));}
 if(b<.5){vec2 v=m+e*18.;float l=smoothstep(.52,.6,n(v*.22+vec2(t*.12,0.)))*smoothstep(-9.,-12.,v.y);o=mix(o,vec3(1.,.5,.1)*(1.+.5*n(v+t)),l);}
 // tertutup: tirai energi segi enam
 vec2 x=q.xy*.62;x.x*=1.1547;x.y+=mod(floor(x.x),2.)*.5;vec2 X=abs(fract(x)-.5);float K=smoothstep(.09,.0,abs(max(X.x*1.5+X.y,X.y*2.)-1.));
 vec2 W=mat2(cos(R*3.-t*.4),-sin(R*3.-t*.4),sin(R*3.-t*.4),cos(R*3.-t*.4))*p;float S=n(W*3.4+t*.25)*.62+n(W*9.-t*.5)*.38;vec3 V=mix(c*.1,c*.85,S*S*1.25)*(.55+R*.6)+c*K*.35;
 float O=smoothstep(0.,1.,clamp(u*1.5-R*.5+(S-.5)*.5*(1.-u),0.,1.));o=mix(V,o,O);
 // riak saat disentuh dan bibir menyala
 float P=length(q.xy-r.xy),Y=1.-r.z;o+=c*exp(-pow((P-Y*15.)*.55,2.))*r.z*1.4+c*exp(-P*.4)*r.z*r.z*.8;
 float F=smoothstep(.86,1.02,R+.08*S);o=mix(o,mix(c,vec3(1.),F*F*.55)*1.15,F*(.8+.2*sin(t*3.+A*3.)));o+=c*g*.1*S*R;gl_FragColor=vec4(o,1.);}`});

/* ---------- bagian yang bergerak ---------- */
function gbHidup(G,ind,y){const g=new THREE.Group();g.position.set(G.x,y,G.z);g.rotation.y=G.ry;ind.add(g);G.g=g;G.y=y;G.U=gbBahan(G);
 const m=new THREE.Mesh(gget('gbdc',()=>new THREE.CircleGeometry(GBJ+.4,72)),G.U);m.position.y=GBT;g.add(m);G.m=m;m.onBeforeRender=(R_,S_,c)=>{const k=G.U.uniforms.k.value;k.setFromMatrixPosition(c.matrixWorld);m.worldToLocal(k)};// pandangan ke dalam portal mengikuti kamera
 // dua cincin bersegmen yang berputar berlawanan
 const M=keras({sh:120});G.cc=[0,1].map(i=>{const q=new THREE.Mesh(gget('gbcc'+i+G.id,()=>rakitT(R=>{const n=i?9:12,r=i?12.7:13.5;for(let k=0;k<n;k++){const a=k/n*6.2832,p=[Math.cos(a)*r,Math.sin(a)*r,0];R.ta(kotakB(6.2832*r/n*.62,i?.55:.8,i?.5:.8,.12),i?0xd9a93a:0x8b98aa,p,[0,0,a+Math.PI/2]);R.ta(kotakB(6.2832*r/n*.3,.16,i?.62:.92,.04),i?G.c2:G.c,p,[0,0,a+Math.PI/2],1,{g:1})}})),M);q.position.set(0,GBT,i?0:0);g.add(q);return q});
 // sembilan kunci yang menyala satu per satu saat robot mendekat
 const N=9,I=new THREE.InstancedMesh(gget('gbkc',()=>new THREE.OctahedronGeometry(1,0)),new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),N),o=new THREE.Object3D();for(let i=0;i<N;i++){const a=Math.PI/2-(i-4)*.36;o.position.set(Math.cos(a)*16.9,GBT+Math.sin(a)*16.9,0);o.rotation.z=a;o.scale.set(1.15,.75,2.5);o.updateMatrix();I.setMatrixAt(i,o.matrix);I.setColorAt(i,_efc.setHex(0x303848))}I.frustumCulled=false;g.add(I);G.kc=I;G.nk=-1;
 // panah cahaya di tanah
 const L=new THREE.Mesh(gget('gbpn',()=>new THREE.PlaneGeometry(13,30,1,1).rotateX(-Math.PI/2)),new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{t:EFT,u:{value:.4},c:{value:new THREE.Color(G.c2)}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float t,u;uniform vec3 c;void main(){float x=abs(v.x-.5)*2.,y=v.y*30.,f=fract((y+x*4.2)/6.),s=floor((y+x*4.2)/6.);float a=smoothstep(.0,.05,f)*smoothstep(.34,.29,f)*smoothstep(.8,.74,x);a*=(.25+.75*pow(.5+.5*sin(t*4.-s*1.1),3.))*smoothstep(0.,.12,v.y)*smoothstep(1.,.9,v.y)*u;gl_FragColor=vec4(c*a,a*.55);}'})));L.position.set(0,.16,19);g.add(L);G.pn=L;
 const T=tiangC(G.c,3.4,190,.34);T.position.set(0,GBT+23.8,0);g.add(T);G.tg=T;const w=glowS(G.c,58,.3);w.position.set(0,GBT,-1);g.add(w);G.gl=w;
 g.traverse(q=>{q.userData.nc=true;q.castShadow=false})}
{const f=bulanBangun;bulanBangun=function(){const baru=!BLN.siap;f();if(!baru)return;const G=GBR[0],K=susunA(G.x,G.z,G.ry);gbBangun(G,K);const g=K.jadi(true);BLN.G.add(g);g.traverse(o=>{o.userData.nc=true});BLN.area.push({g,x:G.x,z:G.z,d:430});gbHidup(G,BLN.G,0)}}
{const f=medanBangun;medanBangun=function(){const baru=!MDN.siap;f();if(!baru)return;const G=GBR[1],K=susunA(G.x,G.z,G.ry);gbBangun(G,K);mdPasang(K,...MDGB,430);[-1,1].forEach(s=>{const[x,z]=gbDunia(G,s*20.6,0);mdPadat(x,z,4.6,34)});gbHidup(G,MDN.G,tgM(G.x,G.z))}}

/* ---------- masuk dan pulang ---------- */
const gbBuka=()=>RKA.on&&!RKA.M&&mdBuka()||MDN.on;
function gbLewat(G){if(GBS.jalan)return;GBS.jalan=true;const p=pl.position,h=RKA.hp/RKA.mhp,id=RKA.id;KDL.lepas();SFX2.charge();SFX.magic();if(!GFX.r)kejutFX(G.x,G.y+GBT,G.z,24,G.c,.7,1);
 gelapkan(()=>{GBS.jalan=false;GBS.tahan=2;if(!RKA.on)return;if(G.id==='bulan')mdMasuk(id,undefined,undefined,0,h);else gbPulang(h)},380)}
function gbPulang(h){if(!RKA.on)return;const id=RKA.id,G=GBR[0];if(h===undefined)h=RKA.hp/RKA.mhp;mdTutup();mkBersih();RKA.M=null;kdBersih();raksaNaik(id,...gbDunia(G,0,44),G.ry+Math.PI);RKA.hp=Math.max(.3,Math.min(1,h))*RKA.mhp;GBS.tahan=2;mkHud(true);rtoast('🌙 Kembali ke Bulan','Masuk lagi lewat Gerbang Titan kapan saja');rsave(true)}
function gbTolak(G,a,b,teks){const p=pl.position,s=b<0?-1:1,[x,z]=gbDunia(G,a,s*(RKA.on?5.5:1.9));p.x=x;p.z=z;G.U.uniforms.r.value.set(a,Math.min(8,p.y+(RKA.on?9:1.4)-G.y)-GBT,1);if(performance.now()-GBS.pesan>5000){GBS.pesan=performance.now();SFX.fail();rtoast(...teks)}}
function gbDialog(){const P=RKID.filter(rkPunya),n='🌀 Gerbang Titan';if(!mdBuka()||!P.length)return say(n,'Gerbang ini menuju <b>Medan Titan</b>, wilayah petualangan RAKSA. Tekanannya terlalu kuat untuk manusia, jadi hanya robot yang bisa lewat.<br>🔒 Selesaikan dulu misi <b>Simulasi Pilot</b> dari Kapten Sagara di hanggar.',[{t:'Siap!',p:1}]);
 const w=P.includes(RKID[RS.bl.w])?RKID[RS.bl.w]:P[0],G=GBR[0];say(n,'Gerbang ini menuju <b>Medan Titan</b>, wilayah luas tempat alien raksasa berkeliaran. Manusia tidak bisa lewat, <b>harus naik RAKSA</b>.<br>Mau naik robot yang mana? Setelah naik, berjalanlah menembus portalnya.',P.sort((a,b)=>(b===w)-(a===w)).map(r=>({t:`${RKS[r].ic} Naik ${RKS[r].n}`,p:r===w,f:()=>{const f=()=>raksaNaik(r,...gbDunia(G,0,44),G.ry);KKP.lewat?gelapkan(f):kokpitNaik(r,f)}})).concat([{t:'Nanti saja'}]))}
{const[x,z]=gbDunia(GBR[0],0,6);BNO.push({name:'Gerbang Titan',verb:'Periksa ',btn:'PERIKSA',x,z,r:9,ada:()=>!RKA.on&&!KKP.on,talk:gbDialog})}

/* ---------- detak ---------- */
function gbTick(dt){const p=pl.position;EFT.value=performance.now()/1000%3600;GBS.tahan=Math.max(0,GBS.tahan-dt);
 GBR.forEach(G=>{if(!G.g||!(G.id==='bulan'?diBln(p)&&!diMdn(p)&&BLN.siap:MDN.on))return;const d=Math.hypot(p.x-G.x,p.z-G.z),U=G.U.uniforms,buka=gbBuka(),dekat=d<560;
  G.m.visible=d<430;G.pn.visible=d<160;G.kc.visible=G.gl.visible=d<430;G.cc.forEach(m=>m.visible=d<300);G.tg.visible=d>46;if(!dekat)return;
  const u=buka?Math.max(0,Math.min(1,(130-d)/70)):0;U.u.value+=((buka?.25+.75*u:0)-U.u.value)*Math.min(1,dt*2.2);U.g.value+=((buka?u:.0)-U.g.value)*Math.min(1,dt*2);U.r.value.z=Math.max(0,U.r.value.z-dt*1.3);
  G.pn.material.uniforms.u.value=buka?1:.35;
  const v=.12+U.u.value*.5;G.cc[0].rotation.z+=dt*v;G.cc[1].rotation.z-=dt*v*1.4;G.gl.material.opacity=.12+.2*U.u.value;
  const nk=buka?Math.round(u*9):0;if(nk!==G.nk){if(nk>G.nk&&G.nk>=0&&RKA.on&&d<130)bunyi('koin',{v:.18,r:.55+nk*.06});G.nk=nk;for(let i=0;i<9;i++){const L=Math.abs(i-4)*2-(i>4?1:0);G.kc.setColorAt(i,_efc.setHex(L<nk?G.c2:0x303848))}G.kc.instanceColor.needsUpdate=true}
  if(buka&&!GFX.r&&d<140&&Math.random()<dt*26*efSatu()){const a=Math.random()*6.283,r=GBJ*(1.05+Math.random()*.5),[x,z]=gbDunia(G,Math.cos(a)*r,2+Math.random()*9),[X,Z]=gbDunia(G,0,0);ptk(x,G.y+GBT+Math.sin(a)*r,z,{c:Math.random()<.5?G.c:G.c2,v:[(X-x)*.9,-Math.sin(a)*r*.9,(Z-z)*.9],t:.95,s:.9,s1:.1})}
  // menembus bidang portal
  const[a,b]=gbLokal(G,p.x,p.z),dulu=G.b;G.b=b;if(GBS.jalan||GBS.tahan>0||dlgOpen||!playing||KKP.on)return;const kena=Math.abs(a)<14&&p.y-G.y<24&&(Math.abs(b)<(RKA.on?3:1.4)||dulu!==undefined&&dulu*b<0&&Math.abs(b-dulu)<12);if(!kena)return;
  const sisi=dulu===undefined||Math.abs(b)>3?b:dulu;
  if(!RKA.on)return gbTolak(G,a,sisi,['🤖 Khusus RAKSA','Naik robot dulu untuk melewati Gerbang Titan']);
  if(G.id==='bulan'&&RKA.M)return gbTolak(G,a,sisi,['🎯 Selesaikan misimu dulu','Gerbang Titan terbuka setelah misi ini']);
  if(!buka)return gbTolak(G,a,sisi,['🔒 Gerbang masih terkunci','Selesaikan misi Simulasi Pilot dari Kapten Sagara']);gbLewat(G)});
 // penunjuk arah selama berjalan-jalan dengan robot di Bulan
 const G=GBR[0],A=$('gbA'),cari=RKA.on&&!RKA.M&&!MDN.on&&mdBuka()&&!KDL.set_buka&&!GBS.jalan&&!KKP.on;if(A){const d=cari?Math.round(Math.hypot(p.x-G.x,p.z-G.z)):0;if(!cari||d<55)A.style.display='none';else mdTunjuk(A,G.x,GBT+27,G.z,'Gerbang Titan · '+d+' m','🌀')}
 if(cari&&!GBS.kenal){GBS.kenal=true;setTimeout(()=>{if(RKA.on&&!RKA.M&&!MDN.on)rtoast('🌀 Gerbang Titan menyala!','Ikuti tanda ungu, lalu berjalan menembus portalnya')},2200)}}
{const f=raksaTick;raksaTick=function(dt,t){f(dt,t);gbTick(dt)}}
{const A=document.createElement('div');A.id='gbA';A.innerHTML='<i></i><b></b>';document.body.appendChild(A);const s=document.createElement('style');s.textContent='#gbA{position:fixed;z-index:2;left:0;top:0;display:none;flex-direction:column;align-items:center;color:#e3ccff;text-shadow:0 1px 3px #000,0 0 6px #4c1d95;pointer-events:none}#gbA i{font-style:normal;font-size:17px;line-height:1}#gbA b{font-size:12px;font-weight:900;white-space:nowrap}body.dlg #gbA{display:none!important}';document.head.appendChild(s)}

/* ---------- peta kecil, nama tempat, dan petunjuk Kapten Sagara ---------- */
{const f=benuaMM;benuaMM=function(){const r=f(),p=pl.position;if(diBln(p)&&(!diMdn(p)||MDN.on)){const G=GBR[MDN.on?1:0],q=(P2(G.x,G.z));mg.save();mg.lineWidth=3.5;mg.strokeStyle='#fff';mg.fillStyle=MDN.on?'#0e7490':'#7c3aed';mg.beginPath();mg.arc(mx(q[0]),my(q[1]),9,0,7);mg.fill();mg.stroke();mg.lineWidth=2.4;mg.beginPath();for(let i=0;i<=22;i++){const a=i*.42,s=i*.29;mg.lineTo(mx(q[0])+Math.cos(a)*s,my(q[1])+Math.sin(a)*s)}mg.stroke();mg.restore()}return r}}
GBR.forEach((G,i)=>ZONES.unshift([i?'Gerbang Pulang':'Gerbang Titan',i?'Kembali ke Bulan, khusus RAKSA':'Portal RAKSA ke Medan Titan',...P2(G.x,G.z),24/S]));
