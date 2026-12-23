/* =====================================================================
   EFEK RAKSA v2.28 — ledakan berlapis, laser, pedang, rudal, jet, perisai,
   cahaya yang benar-benar menerangi tanah, titan tumbang, dan suasana daerah.
   Aturan nyaman tetap berlaku: tidak ada guncangan layar dan tidak ada kilat putih penuh.
   Tinggi: semuanya + pendar layar. Normal: tanpa pendar, partikel lebih sedikit.
   Ringan: hanya partikel kecil.
   ===================================================================== */
const EFT={value:0};// waktu bersama untuk semua bahan efek
const EFBMk={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor};
const EFN='float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}';
const efSatu=()=>GFX.r?0:GFX.e?1:.55;

/* ---------- lampu sesaat: menerangi tanah dan batu di Medan Titan ---------- */
function lampuFX(v,c,r=30,I=1,T=.35){if(GFX.r||!MDN.on)return;let i=0;for(let k=0;k<4;k++)if(LMP[k].s<LMP[i].s)i=k;const q=LMP[i];q.T=q.t=T;q.I=I;q.s=I;LMV.value[i].set(v.x-MDC[0],v.y,v.z-MDC[1],r);_efc.setHex(c);q.c=[_efc.r,_efc.g,_efc.b]}
const _efc=new THREE.Color(),LMP=[0,1,2,3].map(()=>({t:0,T:1,I:0,s:0,c:[0,0,0]}));
function lampuTick(dt){LMP.forEach((q,i)=>{if(q.s<=0)return;q.t-=dt;const u=Math.max(0,q.t/q.T);q.s=q.I*u*u;LMC.value[i].set(q.c[0]*q.s,q.c[1]*q.s,q.c[2]*q.s)})}

/* ---------- bola api: permukaan bergolak yang mendingin menjadi asap ---------- */
const APB=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(gget('efapi',()=>new THREE.IcosahedronGeometry(1,9)),new THREE.ShaderMaterial(Object.assign({},EFBMk,{uniforms:{k:{value:0},s:{value:i*7.3},c:{value:new THREE.Color(0xff7a1a)}},
 vertexShader:EFN+'uniform float k,s;varying vec3 q,n,v;void main(){q=position;float a=n3(position*2.1+s+k*1.4),b=n3(position*5.2+s-k*2.);vec3 p=position*(.72+a*.55+b*.2);vec4 m=modelViewMatrix*vec4(p,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',
 fragmentShader:EFN+'uniform float k,s;uniform vec3 c;varying vec3 q,n,v;void main(){float a=n3(q*3.2+s+vec3(0.,-k*2.4,0.)),b=n3(q*7.5+s*1.7-k*2.),d=n3(q*15.+s);float f=a*.55+b*.3+d*.15,e=abs(dot(normalize(n),normalize(v)));float h=clamp(f*1.7+.12-k*1.35+(e-.6)*.34,0.,1.);vec3 as=mix(vec3(.05,.045,.05),vec3(.27,.25,.26),f);vec3 r=mix(as,c*.75,smoothstep(.06,.3,h));r=mix(r,mix(c,vec3(1.,.72,.25),.55)*1.12,smoothstep(.28,.6,h));r=mix(r,vec3(1.,.93,.7),smoothstep(.66,.98,h));float o=smoothstep(k*1.18-.24,k*1.18+.02,f)*smoothstep(0.,.42,e)*(1.-smoothstep(.72,1.,k));gl_FragColor=vec4(r*o,o*mix(.94,.6,smoothstep(.3,.8,h)));}'})));m.visible=false;m.frustumCulled=false;m.userData.nc=true;m.renderOrder=7;m.t=9;scene.add(m);APB.push(m)}let apI=0;
function apiFX(v,R,c=0xff7a1a,T=.95){const m=APB[apI++%APB.length];m.t=0;m.T=T;m.R=R;m.position.copy(v);m.rotation.set(Math.random()*6,Math.random()*6,0);m.material.uniforms.c.value.setHex(c);m.visible=true}

/* ---------- cincin kejut di udara dan di tanah ---------- */
const CKJ=[];for(let i=0;i<8;i++){const m=new THREE.Mesh(DATAR,energi(3,0xffc070));m.visible=false;m.userData.nc=true;m.renderOrder=5;m.t=9;scene.add(m);CKJ.push(m)}let ckI=0;const _efn=new THREE.Vector3(),_efy=new THREE.Vector3(0,1,0),_efv=new THREE.Vector3();
const efTanah=(x,z)=>MDN.on?tgM(x,z):kdTanah(x,z),efNormal=(x,z,d=4)=>MDN.on?_efn.set(tgM(x-d,z)-tgM(x+d,z),2*d,tgM(x,z-d)-tgM(x,z+d)).normalize():_efn.set(0,1,0);
function kejutFX(x,y,z,R,c,T=.55,miring){const m=CKJ[ckI++%CKJ.length],g=efTanah(x,z);if(y===null)y=g+.7;m.position.set(x,y,z);if(miring){m.lookAt(cam.position);m.rotateX(Math.PI/2)}else m.quaternion.setFromUnitVectors(_efy,efNormal(x,z,R*.4));m.scale.setScalar(R);m.t=0;m.T=T;m.material.uniforms.uC.value.setHex(c);m.visible=true}

/* ---------- bekas hangus yang mengikuti lekuk tanah, retakannya membara lalu padam ---------- */
const HGS=[],HGN=8;if(!GFX.r)for(let i=0;i<14;i++){const P=new Float32Array((HGN+1)**2*3),U=[],I=[];for(let b=0;b<=HGN;b++)for(let a=0;a<=HGN;a++){U.push(a/HGN,b/HGN);if(a<HGN&&b<HGN){const k=b*(HGN+1)+a;I.push(k,k+HGN+1,k+1,k+1,k+HGN+1,k+HGN+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
 const m=new THREE.Mesh(g,new THREE.ShaderMaterial(Object.assign({},EFBMk,{polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{k:{value:0},s:{value:i*3.7},b:{value:1},c:{value:new THREE.Color(0xff6a1a)}},vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:EFN+'uniform float k,s,b;uniform vec3 c;varying vec2 q;void main(){float r=length(q),n=n3(vec3(q*4.,s)),m=n3(vec3(q*11.,s+4.));float a=1.-smoothstep(.35,.95,r+(n-.5)*.6);float l=1.-smoothstep(0.,.085,abs(n3(vec3(q*5.5,s+9.))-.5));float g=l*b*(1.-smoothstep(.1,.75,r))+b*b*(1.-smoothstep(0.,.35,r))*.5;float o=a*(.55+.3*m)*k;gl_FragColor=vec4(vec3(.035,.03,.035)*o+c*g*k*1.2,min(1.,o+g*.4*k));}'})));m.visible=false;m.frustumCulled=false;m.userData.nc=true;m.renderOrder=1;m.t=99;scene.add(m);HGS.push(m)}let hgI=0;
function hangusFX(x,z,R,c=0xff6a1a){if(GFX.r||!MDN.on||!HGS.length)return;const m=HGS[hgI++%HGS.length],A=m.geometry.attributes.position,s=Math.random()*6.283,C=Math.cos(s),S_=Math.sin(s);let k=0;for(let b=0;b<=HGN;b++)for(let a=0;a<=HGN;a++){const u=(a/HGN*2-1)*R,w=(b/HGN*2-1)*R,X=u*C-w*S_,Z=u*S_+w*C;A.setXYZ(k++,X,tgM(x+X,z+Z)+.28,Z)}A.needsUpdate=true;m.position.set(x,0,z);m.t=0;m.material.uniforms.c.value.setHex(c);m.visible=true}

/* ---------- pecahan batu: satu panggilan gambar, memantul di tanah ---------- */
const PCH=[],PCN=90,PCM=new THREE.InstancedMesh(gget('efpch',()=>{const g=new THREE.IcosahedronGeometry(1,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const s=.75+.4*Math.abs(Math.sin(p.getX(i)*7.1+p.getY(i)*3.7+p.getZ(i)*5.3));p.setXYZ(i,p.getX(i)*s,p.getY(i)*s*.8,p.getZ(i)*s)}g.computeVertexNormals();return g}),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x35323c}),PCN);PCM.count=0;PCM.frustumCulled=false;PCM.userData.nc=true;PCM.instanceMatrix.setUsage(THREE.DynamicDrawUsage);PCM.setColorAt(0,_efc);scene.add(PCM);
const _efo=new THREE.Object3D();
function pecahFX(v,n,V,s,c=0x8b8794){n=Math.round(n*efSatu());for(let i=0;i<n;i++){if(PCH.length>=PCN)PCH.shift();const a=Math.random()*6.283,b=Math.random(),w=.65+Math.random()*.5;_efc.setHex(c).multiplyScalar(w);PCH.push({x:v.x,y:v.y,z:v.z,vx:Math.cos(a)*V*(.3+b),vy:V*(.5+Math.random()*.9),vz:Math.sin(a)*V*(.3+b),s:s*(.35+Math.random()*.9),r:Math.random()*6,q:(Math.random()-.5)*14,t:0,T:1.6+Math.random()*1.4,c:[_efc.r,_efc.g,_efc.b],ap:i%3===0})}}
function pecahTick(dt){for(let i=PCH.length-1;i>=0;i--){const q=PCH[i];q.t+=dt;if(q.t>q.T){PCH.splice(i,1);continue}q.vy-=24*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.r+=q.q*dt;const g=efTanah(q.x,q.z)+q.s*.3;if(q.y<g){q.y=g;if(q.vy<-5&&q.s>.5)ptk(q.x,g,q.z,{sel:'asap',n:1,c:0x8d8a96,t:.6,s:1,s1:2.6,a:.35,v:[0,1.6,0]});q.vy*=-.38;q.vx*=.55;q.vz*=.55;q.q*=.5}if(q.ap&&q.t<.8&&Math.random()<dt*22)ptk(q.x,q.y,q.z,{sel:'asap',n:1,c:0x6b5a50,c1:0x2b2a30,t:.7,s:q.s*1.1,s1:q.s*2.6,a:.4,vr:1})}
 PCM.count=PCH.length;if(!PCH.length)return;PCH.forEach((q,i)=>{_efo.position.set(q.x,q.y,q.z);_efo.rotation.set(q.r,q.r*.7,q.r*.3);_efo.scale.setScalar(q.s*Math.min(1,(q.T-q.t)*2.5));_efo.updateMatrix();PCM.setMatrixAt(i,_efo.matrix);PCM.setColorAt(i,_efc.setRGB(...q.c))});PCM.instanceMatrix.needsUpdate=true;PCM.instanceColor.needsUpdate=true}

/* ---------- ledakan utuh ---------- */
function ledakFX(v,R,c=0xff7a1a,o={}){const g=efTanah(v.x,v.z),rendah=v.y-g<R*.8,s=efSatu();lampuFX(_efv.copy(v).setY(v.y+R*.3),c,R*4.2,1.5,.6);
 percik(v,GFX.r?6:20+R,c,R*7,{s:R*.2,s1:R*.05,t:.7,g:16,d:2.4,rad:R*.4});
 if(!s){asapP(v,4,R*.2,0x55525c,{t:.8});return}
 apiFX(v,R*.8,c,.75+R*.022);if(R>9)apiFX(_efv.set(v.x+(Math.random()-.5)*R*.7,v.y+R*.35,v.z+(Math.random()-.5)*R*.7),R*.5,c,.8+R*.02);
 sembur(v,8+R*.5,{sel:'asap',n:1,c:0x5d5660,c1:0x25232b,v:R*1.3,up:R*.9,rad:R*.45,t:2.2,s:R*.4,s1:R*1.15,a:.5,d:1.7,vr:.7});
 sembur(v,7+R*.4,{sel:'lembut',c:0xffd890,c1:c,v:R*3.2,up:R*1.6,rad:R*.4,t:1.6,s:R*.06,s1:R*.01,g:7,d:1.6,a:.95});
 if(rendah){kejutFX(v.x,null,v.z,R*1.9,c,.5);hangusFX(v.x,v.z,R*.72,c);pecahFX(_efv.set(v.x,g+1,v.z),5+R*.55,R*1.05,R*.075,o.batu||efWarna(v.x,v.z));debuKeliling(v.x,v.z,R*.7,c)}else kejutFX(v.x,v.y,v.z,R*1.25,c,.4,1)}
const _efz=MDZ.map(z=>new THREE.Color(z.c).multiplyScalar(.8).getHex()),efWarna=(x,z)=>MDN.on?_efz[mdZona(x,z)]:0x8b8794;
function debuKeliling(x,z,R,c){const n=Math.round(14*efSatu()),w=efWarna(x,z);for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.3,X=x+Math.cos(a)*R,Z=z+Math.sin(a)*R;ptk(X,efTanah(X,Z)+R*.12,Z,{sel:'asap',n:1,c:w,v:[Math.cos(a)*R*1.6,R*.16,Math.sin(a)*R*1.6],d:2.2,t:1.35,s:R*.35,s1:R*.85,a:.38,vr:.5})}}

/* ---------- benturan dan percikan lama diganti versi partikel saat memakai robot ---------- */
{const f=impactFX;impactFX=function(v,c=0xffffff,s=1){if(!RKA.on)return f(v,c,s);const k=Math.min(s,6);ptk(v.x,v.y,v.z,{sel:'bintang',c:0xffffff,c1:c,t:.17,s:k*2.5,s1:k*.7,a:.9,vr:2});ptk(v.x,v.y,v.z,{c:c,t:.26,s:k*1.5,s1:k*2.7,a:.6});percik(v,4+k*3,c,7+k*4.5,{s:.7+k*.24,s1:.16,t:.42});if(s>=2.5)lampuFX(v,c,10+k*6,.85,.3)}}
{const f=burst;burst=function(x,y,z,n=14,c=0xffe08a,sp=4){if(!RKA.on)return f(x,y,z,n,c,sp);sembur({x,y,z},n*.8,{sel:'lembut',c:0xffffff,c1:c,v:sp*1.7,up:sp*.9,t:1,s:.95,s1:.12,g:11,rad:.6})}}
{const f=kdLedak;kdLedak=function(v,R,d,c,st){ledakFX(v,Math.min(R,17)*(R<6?1.05:.9),R<6?0xff8a2a:c);f(v,R,d,c,st)}}

/* ---------- laser: kilat laras, titik bakar, dan cahaya di tanah ---------- */
{const f=laserFX;let n=0;laserFX=function(a,b,c,w,T){f(a,b,c,w,T);const k=w>1?1.35:.85;ptk(a.x,a.y,a.z,{sel:'bintang',c:0xffffff,c1:c,t:.1,s:4.6*k,s1:1.4,a:.95});ptk(a.x,a.y,a.z,{c,t:.13,s:3.4*k,s1:4.4*k,a:.55});percik(b,3*k,c,15*k,{s:1.25,s1:.2,t:.34});ptk(b.x,b.y,b.z,{c:0xffffff,c1:c,t:.2,s:2.4*k,s1:3.8*k,a:.8});
  if(++n%2===0||w>.8){lampuFX(b,c,16*k,.8,.2);if(!GFX.r)ptk(b.x,b.y,b.z,{sel:'asap',n:1,c:0x6d6a75,v:[0,3,0],t:.8,s:.9,s1:2.6,a:.3})}if(MDN.on&&b.y-tgM(b.x,b.z)<1.6&&Math.random()<.4)hangusFX(b.x,b.z,2.6*k,c)}}

/* ---------- jejak tebasan: sabit energi dengan tepi panas ---------- */
const efSifat=(m,f)=>{Object.defineProperty(m,'opacity',{get:()=>m._o||0,set:v=>{m._o=v;f&&f(v)}});return m};
{const n=44,p=[],u=[],id=[];for(let i=0;i<=n;i++){const k=i/n,a=-1.75+k*3.3,w=.06+.62*Math.pow(Math.sin(Math.PI*Math.min(1,k*.86+.1)),.8);[0,1].forEach(j=>{const r=1.02-(1-j)*w;p.push(Math.sin(a)*r,(1-j)*-.05,Math.cos(a)*r);u.push(1-k,j)});if(i<n){const o=i*2;id.push(o,o+1,o+2,o+1,o+3,o+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(id);g.computeVertexNormals();
 const m=energi(0,0xffffff,1.25);m.color=m.uniforms.uC.value;efSifat(m,v=>{const k=1-Math.min(1,v/.85);m.uniforms.uK.value=.34+k*.66;m.uniforms.uA.value=1.25*Math.min(1,(1-k)*2.6)});TBS.geometry=g;TBS.material=m;TBS.renderOrder=7}

/* ---------- perisai: kisi segi enam yang menyala saat terkena ---------- */
{const m=new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,uniforms:{t:EFT,o:{value:.3},h:{value:0},c:{value:new THREE.Color(0x4fd8ff)}},vertexShader:'varying vec2 q;varying vec3 n,v;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',
 fragmentShader:'uniform float t,o,h;uniform vec3 c;varying vec2 q;varying vec3 n,v;float hx(vec2 p){p=abs(p);return max(dot(p,vec2(.5,.866)),p.x);}void main(){vec2 p=q*vec2(15.,12.),s=vec2(1.,1.732),a=mod(p,s)-s*.5,b=mod(p-s*.5,s)-s*.5,g=dot(a,a)<dot(b,b)?a:b;vec2 id=p-g;float e=smoothstep(.4,.49,hx(g)),k=fract(sin(dot(id,vec2(12.9,78.2)))*437.5);float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.);float w=pow(.5+.5*sin(q.y*9.-t*4.),8.);float r=smoothstep(.36,.5,max(abs(q.x-.5),abs(q.y-.5)));float l=e*(.5+w*.5)+.07+step(.86,k)*(.5+.5*sin(t*5.+k*40.))*.24+f*.45+r*.75+h*(.35+e*.5);l*=o*2.7;gl_FragColor=vec4(mix(c,vec3(1.),clamp(l*.35*e,0.,.5))*l,min(.7,l*.5));}'}));m.color=m.uniforms.c.value;efSifat(m,v=>{m.uniforms.o.value=v});PRS.material=m;PRS.renderOrder=7}
{const f=mdKena;mdKena=function(d,q){const j=RKA.jaga>.5;f(d,q);if(j&&PRS.material.uniforms)PRS.material.uniforms.h.value=1}}

/* ---------- semburan jet di punggung dan kaki ---------- */
const JTM=new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,uniforms:{t:EFT,k:{value:0},c:{value:new THREE.Color(0x67e8f9)}},vertexShader:'varying vec2 q;varying vec3 n,v;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',
 fragmentShader:EFN+'uniform float t,k;uniform vec3 c;varying vec2 q;varying vec3 n,v;void main(){float y=1.-q.y,f=abs(dot(normalize(n),normalize(v)));float w=n3(vec3(q.x*9.,y*5.-t*16.,1.));float d=pow(.5+.5*cos(y*30.-t*3.),3.)*(1.-y);float a=min(1.,smoothstep(0.,.5,f)*pow(1.-y,.9)*(.8+.7*w)*k);vec3 r=mix(c,vec3(1.),clamp((1.-y*2.1)*f+d*.55,0.,1.));gl_FragColor=vec4(r*a,a*.5);}'}));
const JTS=[0,1].map(()=>{const m=new THREE.Mesh(gget('efjet',()=>new THREE.CylinderGeometry(1,.16,1,20,10,true).translate(0,-.5,0)),JTM);m.visible=false;m.userData.nc=true;m.renderOrder=6;m.frustumCulled=false;scene.add(m);return m});
function jetTick(dt){const on=RKA.on&&!KKP.dalam&&RKA.jet>.55;JTS.forEach(m=>m.visible=on&&!GFX.r);JTM.uniforms.k.value+=((on?RKA.tb.jet?1:.5:0)-JTM.uniforms.k.value)*Math.min(1,dt*9);if(!on)return;const K=RKS[RKA.id],p=pl.position,y=RKA.o.g.rotation.y,h=K.h,L=h*(RKA.tb.jet?.85:.45)*(.92+Math.random()*.16);JTM.uniforms.c.value.setHex(K.w[3]);JTS.forEach((m,i)=>{const s=(i?1:-1)*h*.13,b=-h*.15;m.position.set(p.x+Math.cos(y)*s+Math.sin(y)*b,p.y+h*.5,p.z-Math.sin(y)*s+Math.cos(y)*b);m.rotation.set(.32,y,0,'YXZ');m.scale.set(h*.075,L,h*.075)});
 // embusan mengangkat debu saat rendah
 const g=efTanah(p.x,p.z),t=p.y-g;if(t<22&&RKA.tb.jet&&Math.random()<dt*26*efSatu()){const a=Math.random()*6.283,w=efWarna(p.x,p.z);ptk(p.x+Math.cos(a)*4,g+1,p.z+Math.sin(a)*4,{sel:'asap',n:1,c:w,v:[Math.cos(a)*22,2.5,Math.sin(a)*22],d:1.5,t:1.2,s:2.4,s1:6.5,a:.4*(1-t/24),vr:.7})}
 if(t<16&&RKA.tb.jet&&Math.random()<dt*8)lampuFX(_efv.set(p.x,g+3,p.z),K.w[3],24,.5,.25)}
/* melesat: garis angin dan cincin */
{const f=kdLesat;kdLesat=function(){const a=KDL.lesat;f();if(KDL.lesat>a&&RKA.on){const p=pl.position,h=RKS[RKA.id].h,c=RKS[RKA.id].w[3],vx=KDL.lsV[0],vz=KDL.lsV[1];const m=CKJ[ckI%CKJ.length];kejutFX(p.x,p.y+h*.45,p.z,h*.62,c,.35,1);m.lookAt(m.position.x+vx,m.position.y,m.position.z+vz);m.rotateX(Math.PI/2);for(let i=banyak(18);i--;)ptk(p.x+(Math.random()-.5)*h*.6,p.y+Math.random()*h*.9,p.z+(Math.random()-.5)*h*.6,{sel:'garis',c:0xffffff,c1:c,v:[-vx*46,0,-vz*46],t:.34,s:3.6,s1:.6,a:.8});if(p.y-efTanah(p.x,p.z)<3)debuKeliling(p.x,p.z,h*.28,c)}}}

/* ---------- titan tumbang: badan rebah, hancur menjadi abu ---------- */
const BKI=[];{const f=mdMati;mdMati=function(e){const g=e.g,k=e.kol,H=e.H,v=new THREE.Vector3(e.x,e.y+H*.45,e.z);f(e);if(e.t==='sarang'){ledakFX(v,14,0x86efac);return}
  scene.add(g);BKI.push({g,t:0,T:k?3.6:1.25,H,r:e.r,c:e.c,k,y:g.position.y,ry:g.rotation.y,s:g.scale.x,U:g.userData});ledakFX(v,k?17:Math.min(12,H*.62),k?e.c:0xff8a2a);
  if(k)for(let i=1;i<8;i++)setTimeout(()=>{if(!MDN.on)return;const a=v.clone().add(_efv.set((Math.random()-.5)*e.r*1.7,(Math.random()-.4)*H*.6,(Math.random()-.5)*e.r*1.7));ledakFX(a,9+Math.random()*7,i%2?0xff8a2a:e.c);if(i===7){kejutFX(e.x,null,e.z,H*2.1,e.c,1.3);debuKeliling(e.x,e.z,H*.6,e.c);tiangFX(e.x,e.z,H,e.c)}},i*330)}}
function bangkaiTick(dt,t){for(let i=BKI.length-1;i>=0;i--){const q=BKI[i];q.t+=dt;const u=q.t/q.T;if(u>=1||!MDN.on){scene.remove(q.g);BKI.splice(i,1);continue}const j=halus(0,.55,u);q.g.rotation.set(j*(q.k?.5:1.15),q.ry,j*.25,'YXZ');q.g.position.y=q.y-halus(.35,1,u)*q.H*(q.k?.95:.7);q.g.scale.setScalar(q.s*(1-halus(.7,1,u)*.35));const n=dt*(q.k?90:46)*efSatu();for(let k=Math.floor(n)+(Math.random()<n%1);k--;){const a=Math.random()*6.283,r=q.r*(.3+Math.random()*.8),x=q.g.position.x+Math.cos(a)*r,z=q.g.position.z+Math.sin(a)*r;ptk(x,q.y+Math.random()*q.H*.7*(1-u*.6),z,Math.random()<.5?{sel:'lembut',c:0xffe9b0,c1:q.c,v:[(Math.random()-.5)*4,6+Math.random()*9,(Math.random()-.5)*4],t:1.3,s:q.k?1.5:.8,s1:.1}:{sel:'asap',n:1,c:0x4a4650,c1:0x1d1b22,v:[0,4,0],t:1.4,s:q.H*.09,s1:q.H*.2,a:.4,vr:.6})}}}
const TGC=new THREE.Mesh(TIANG,energi(2,0xffffff));TGC.visible=false;TGC.userData.nc=true;TGC.t=9;TGC.frustumCulled=false;scene.add(TGC);
function tiangFX(x,z,H,c){if(GFX.r)return;TGC.t=0;TGC.H=H;TGC.material.uniforms.uC.value.setHex(c);TGC.position.set(x,efTanah(x,z)+H*1.1,z);TGC.visible=true;lampuFX(new THREE.Vector3(x,TGC.position.y-H*.8,z),c,H*4,1.6,1.4)}

/* ---------- peluru titan: bola plasma berputar ---------- */
const PLE={};{const f=mdPeluru;mdPeluru=function(o){f(o);const q=MDN.P[MDN.P.length-1];if(!q||o.batu||GFX.r)return;const m=q.m;m.geometry=BOLA;m.material=PLE[o.c]=PLE[o.c]||energi(1,o.c,1.35);m.material.uniforms.uT=EFT;m.scale.setScalar((o.s||1.4)*1.35);const i=new THREE.Mesh(PLG,GRM[0xfff4e0]=GRM[0xfff4e0]||new THREE.MeshBasicMaterial({color:0xfff4e0,fog:false}));i.scale.setScalar(.42);i.userData.nc=true;m.add(i);if(m.children[0])m.children[0].scale.setScalar(3.4)}}

/* ---------- suasana tiap daerah: satu Points yang mengikuti kamera ---------- */
const SSN=[// warna, naik, ayun, ukuran, kedip, pekat
 [0xc9d4f2,.35,.5,.30,.15,.5],[0xd9a8ff,.6,1.1,.46,1,.95],[0xff8a3c,5.2,1.6,.42,.7,1],[0x8ff5dc,.5,.8,.36,.8,.7],[0xa6ff9a,1,1.9,.52,.55,.85],[0xff7a9c,2.6,1.3,.44,.8,.95]];
const SSP=(()=>{const n=GFX.e?620:300,p=new Float32Array(n*3),r=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=Math.random();p[i*3+1]=Math.random();p[i*3+2]=Math.random();r[i]=Math.random()}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('r',new THREE.BufferAttribute(r,1));
 const m=new THREE.Points(g,new THREE.ShaderMaterial(Object.assign({},EFBMk,{uniforms:{t:EFT,q:{value:new THREE.Vector3()},c:{value:new THREE.Color()},a:{value:new THREE.Vector4()},o:{value:0},H:{value:600},g:{value:0}},
 vertexShader:'attribute float r;uniform float t,H,g;uniform vec3 q;uniform vec4 a;varying float w;void main(){vec3 B=vec3(170.,70.,170.);vec3 p=position*B;p.y+=g*(.5+r);p.x+=sin(t*.5+r*40.)*a.x*3.;p.z+=cos(t*.43+r*70.)*a.x*3.;p=mod(p-q,B)-B*.5+q;vec4 m=viewMatrix*vec4(p,1.);float z=-m.z;w=(1.-smoothstep(45.,84.,z))*smoothstep(3.,9.,z)*mix(1.,pow(.5+.5*sin(t*(1.5+r*3.)+r*90.),2.),a.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp(a.y*1.9*(.4+r)*H/max(z,1.),1.5,30.);}',
 fragmentShader:'uniform vec3 c;uniform float o;varying float w;void main(){float d=length(gl_PointCoord-.5)*2.,f=pow(max(0.,1.-d),1.7);float a=f*w*o;gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.55,1.,f)*.7)*a,a*.35);}'})));m.frustumCulled=false;m.userData.nc=true;m.renderOrder=8;m.visible=false;scene.add(m);return m})();
function suasanaTick(dt){const on=MDN.on&&diMdn(pl.position)&&!GFX.r;SSP.visible=on;if(!on)return;const p=pl.position,S=SSN[mdZona(p.x,p.z)],U=SSP.material.uniforms,k=Math.min(1,dt*1.4);U.c.value.lerp(_efc.setHex(S[0]),k);const a=U.a.value;a.x+=(S[2]-a.x)*k;a.y+=(S[3]-a.y)*k;a.z+=(S[4]-a.z)*k;U.g.value+=S[1]*dt;U.o.value+=(S[5]-U.o.value)*k;U.q.value.copy(cam.position);U.H.value=R.domElement.height/(2*Math.tan(cam.fov*Math.PI/360))}

/* ---------- detak semua efek ---------- */
function efekTick(dt,t){EFT.value=t/1000%3600;lampuTick(dt);pecahTick(dt);jetTick(dt);bangkaiTick(dt,t);suasanaTick(dt);
 APB.forEach(m=>{if(!m.visible)return;m.t+=dt;const k=m.t/m.T;if(k>=1){m.visible=false;return}m.material.uniforms.k.value=k;m.scale.setScalar(m.R*(.35+.75*(1-Math.pow(1-Math.min(1,k*1.5),3))));m.position.y+=dt*m.R*.32});
 CKJ.forEach(m=>{if(!m.visible)return;m.t+=dt;const k=m.t/m.T;if(k>=1){m.visible=false;return}const U=m.material.uniforms;U.uK.value=1-Math.pow(1-k,2.2);U.uA.value=.9*(1-k*k);U.uT.value=EFT.value});
 HGS.forEach(m=>{if(!m.visible)return;m.t+=dt;if(m.t>13){m.visible=false;return}const U=m.material.uniforms;U.k.value=Math.min(1,m.t*8)*(1-halus(9,13,m.t));U.b.value=Math.pow(Math.max(0,1-m.t/3.2),1.4)});
 if(TGC.visible){TGC.t+=dt;const k=TGC.t/1.7;if(k>=1)TGC.visible=false;else{const H=TGC.H;TGC.scale.set(H*.34*(1-k*.6),H*2.2,H*.34*(1-k*.6));TGC.material.uniforms.uA.value=.9*Math.sin(Math.PI*Math.pow(k,.5));TGC.material.uniforms.uT.value=EFT.value}}
 const h=PRS.material.uniforms.h;h.value=Math.max(0,h.value-dt*3.2);
 // pijakan Kolosus
 if(MDN.on)MDN.E.forEach(e=>{if(!e.kol||e.t==='ular'||e.t==='gurita'||e.jl<.3)return;const n=Math.floor(e.f/Math.PI);if(n===e.pj)return;e.pj=n;const a=e.yw+(n%2?1:-1)*1.2,x=e.x+Math.sin(a)*e.r*.7,z=e.z+Math.cos(a)*e.r*.7;debuKeliling(x,z,e.H*.13);if(Math.hypot(x-pl.position.x,z-pl.position.z)<150){pecahFX(_efv.set(x,tgM(x,z)+1,z),4,9,.55,efWarna(x,z));bunyi('pukul',{v:.22,r:.4,acak:.06})}})}
{const f=raksaTick;raksaTick=function(dt,t){f(dt,t);if(RKA.on||efekTick.on){efekTick.on=RKA.on;if(!RKA.on){[...APB,...CKJ,...HGS,...JTS,TGC,SSP].forEach(m=>m.visible=false);PCH.length=0;PCM.count=0;BKI.forEach(q=>scene.remove(q.g));BKI.length=0;return}efekTick(dt,t)}}}

/* ---------- pendar layar (mode Tinggi): hanya cahaya berwarna yang melebar, tanah terang tidak ikut ---------- */
const PND={ok:1};function pendarSiap(w,h){PND.w=w;PND.h=h;const T=(a,b)=>new THREE.WebGLRenderTarget(Math.max(2,a|0),Math.max(2,b|0),{depthBuffer:false,stencilBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});[PND.a,PND.b,PND.c,PND.d].forEach(q=>q&&q.dispose());PND.x&&PND.x.dispose();PND.a=T(w/4,h/4);PND.b=T(w/4,h/4);PND.c=T(w/10,h/10);PND.d=T(w/10,h/10);const x=PND.x=new THREE.DataTexture(new Uint8Array(w*h*3),w,h,THREE.RGBFormat);x.unpackAlignment=1;x.minFilter=x.magFilter=THREE.LinearFilter;x.generateMipmaps=false;x.needsUpdate=true;
 if(PND.s)return;PND.s=new THREE.Scene();PND.k=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const V='varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',M=(f,u,o)=>new THREE.ShaderMaterial(Object.assign({uniforms:u,vertexShader:V,fragmentShader:'varying vec2 q;uniform sampler2D x;'+f,depthTest:false,depthWrite:false},o));
 PND.m1=M('uniform vec2 p;vec3 f(vec2 u){vec3 c=texture2D(x,u).rgb;float m=max(c.r,max(c.g,c.b)),n=min(c.r,min(c.g,c.b));return c*smoothstep(.72,1.,m)*(.06+1.1*smoothstep(.16,.6,m-n));}void main(){gl_FragColor=vec4((f(q+p)+f(q-p)+f(q+vec2(p.x,-p.y))+f(q+vec2(-p.x,p.y)))*.25,1.);}',{x:{value:null},p:{value:new THREE.Vector2()}});
 PND.m2=M('uniform vec2 p;void main(){vec3 c=texture2D(x,q).rgb*.227;c+=(texture2D(x,q+p*1.385).rgb+texture2D(x,q-p*1.385).rgb)*.316;c+=(texture2D(x,q+p*3.231).rgb+texture2D(x,q-p*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}',{x:{value:null},p:{value:new THREE.Vector2()}});
 PND.m3=M('uniform sampler2D y;void main(){vec3 c=texture2D(x,q).rgb*.62+texture2D(y,q).rgb*.75;gl_FragColor=vec4(c,1.);}',{x:{value:null},y:{value:null}},{transparent:true,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcColorFactor});
 PND.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),PND.m1);PND.q.frustumCulled=false;PND.s.add(PND.q)}
const _pn0=new THREE.Vector2(),_pnS=new THREE.Vector2();
{const f=R.render;R.render=function(s,c){f.call(R,s,c);if(s!==scene||c!==cam||!RKA.on||GFX.g!==1||GFX.r||!PND.ok||R.getRenderTarget())return;
 const ac=R.autoClear;try{R.getDrawingBufferSize(_pnS);if(PND.w!==_pnS.x||PND.h!==_pnS.y)pendarSiap(_pnS.x,_pnS.y);R.copyFramebufferToTexture(_pn0.set(0,0),PND.x);const g=(m,x,px,py,t)=>{PND.q.material=m;m.uniforms.x.value=x;m.uniforms.p.value.set(px,py);R.setRenderTarget(t);f.call(R,PND.s,PND.k)},A=PND.a,B_=PND.b,C=PND.c,D=PND.d;
  g(PND.m1,PND.x,1/PND.w,1/PND.h,A);g(PND.m2,A.texture,1/A.width,0,B_);g(PND.m2,B_.texture,0,1/A.height,A);g(PND.m2,A.texture,1/C.width,0,D);g(PND.m2,D.texture,0,1/C.height,C);g(PND.m2,C.texture,1.8/C.width,0,D);g(PND.m2,D.texture,0,1.8/C.height,C);
  R.setRenderTarget(null);R.autoClear=false;PND.q.material=PND.m3;PND.m3.uniforms.x.value=A.texture;PND.m3.uniforms.y.value=C.texture;f.call(R,PND.s,PND.k)}catch(e){PND.ok=0}finally{R.setRenderTarget(null);R.autoClear=ac}}}
