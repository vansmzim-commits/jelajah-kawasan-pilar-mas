/* =====================================================================
   ARMADA NOX v2.83 — musuh beragam untuk serangan koloni Bulan dan kapal induk Nusantara.
   Satu otak dan satu penggambar dipakai di dua medan. Bedanya hanya "medan" W:
     NMBL  Bulan (perisai kubah, tanah kawah)        dipakai hz_zzzzzz_zzserang.js
     NMKI  kapal induk (perisai lonjong yang ikut kapal)  dipakai hz_zzzzzz_zzzzzkapal.js
   Jenis dan cara menyerangnya:
     pemburu    menyerbu zig-zag, menembak beruntun, berguling pergi
     pembom     melintas lurus di atas perisai sambil menjatuhkan bom plasma
     duri       kawanan yang berputar bersama lalu menukik dan meledakkan diri
     pelindung  memberi gelembung pelindung ke kawan di dekatnya: harus dihancurkan lebih dulu
     tombak     diam di kejauhan, mengisi tenaga, lalu menembakkan sinar panjang
     naga       naga kabut raksasa: badannya beruas dan meliuk mengelilingi medan, menyembur bola api
     mortir     (Bulan) merayap, berhenti, lalu menembak melengkung melewati perisai
     cacing     (Bulan) menggali di bawah tanah, tidak bisa ditembak, lalu melompat keluar
   Musuh memakai bentuk data yang sama dengan pesawat lama (x,y,z,r,hp,mati,lari), jadi semua
   pertahanan, robot AI, dan senjata pemain langsung mempan. Susunannya berganti tiap jam (nmRagam).
   Semua digambar dengan InstancedMesh: satu gambar per jenis.
   ===================================================================== */
const NMN={pesawat:14,pemburu:10,pembom:5,duri:16,pelindung:3,tombak:4,nagaK:4,nagaR:44,nagaE:4,mortir:4,kakiM:24,bom:30};
const NMGE={pesawat:()=>ptPesawat(),pemburu:nmPemburu,pembom:nmPembom,duri:nmDuri,pelindung:nmPelindung,tombak:nmTombak,nagaK:nmNagaK,nagaR:nmNagaR,nagaE:nmNagaE,mortir:nmMortir,kakiM:nmKakiM,bom:nmBom};
const NMV={m:{},n:{},b:[],w:[],g:[],api:null,bola:null,pita:null,tanda:null};
const NMAPI={pesawat:[[0,0,-2.6,.42,3.4]],pemburu:[[.62,-.05,-2.7,.3,3.6],[-.62,-.05,-2.7,.3,3.6]],pembom:[[1.2,.1,-3.7,.46,3.6],[-1.2,.1,-3.7,.46,3.6],[3,.1,-3.6,.36,2.8],[-3,.1,-3.6,.36,2.8]],tombak:[[.8,.05,-3.8,.48,3],[-.8,.05,-3.8,.48,3]]};// lidah api mesin: x,y,z,lebar,panjang
const NMR_={pemburu:3.4,pembom:6,duri:2.2,pelindung:3.6,tombak:5,naga:4.4,mortir:4.2,cacing:4};
const _nmv1=new THREE.Vector3(),_nmv2=new THREE.Vector3(),_nmv3=new THREE.Vector3(),_nmo=new THREE.Object3D(),_nmp=new THREE.Object3D(),_nmM=new THREE.Matrix4(),_nmc=new THREE.Color();

/* ---------- bahan cahaya ---------- */
const nmBahan=(vs,fs,o={})=>new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,uniforms:{t:EFT},vertexShader:'uniform float t;varying vec3 c,q,n,v;varying float k;\nvoid main(){\n#ifdef USE_INSTANCING_COLOR\nc=instanceColor;\n#else\nc=vec3(1.);\n#endif\nq=position;k=fract(instanceMatrix[3].x*.13+instanceMatrix[3].z*.07);vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize((modelViewMatrix*instanceMatrix*vec4(normal,0.)).xyz);v=-m.xyz;gl_Position=projectionMatrix*m;'+vs+'}',fragmentShader:'uniform float t;varying vec3 c,q,n,v;varying float k;void main(){'+fs+'}'},o));
const nmIns=(g,m,n,ur)=>{const q=new THREE.InstancedMesh(g,m,n);q.setColorAt(0,_nmc.set(0xffffff));q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);q.count=0;q.visible=false;q.frustumCulled=false;q.userData.nc=true;q.renderOrder=ur||0;scene.add(q);return q};
// bahan sendiri, tidak dipakai bersama mesh tanpa warna per benda: three r128 tidak menyusun ulang shader saat itu berubah
const nmBhB=()=>{if(NMV.bb)return NMV.bb;const a=PTBH.n,m=NMV.bb=a.clone();m.onBeforeCompile=a.onBeforeCompile;m.customProgramCacheKey=a.customProgramCacheKey;m.extensions=a.extensions;return m},nmBhK=()=>NMV.bk||(NMV.bk=kiNox());
// satu jenis dibangun per giliran supaya tidak tersendat
function nmBuat(j){if(NMV.m[j])return;NMV.m[j]=nmIns(NMGE[j](),nmBhB(),NMN[j]);NMV.n[j]=0}
function nmBuatFx(){if(NMV.api)return;
 NMV.api=nmIns(gget('nmapi',()=>new THREE.CylinderGeometry(1,.06,1,10,5,true).translate(0,-.5,0).rotateX(Math.PI/2)),nmBahan('','float u=clamp(-q.z,0.,1.),f=abs(dot(normalize(n),normalize(v)));float d=.72+.28*sin(u*24.-t*52.+k*40.);float a=pow(1.-u,1.5)*pow(f,1.4)*d;gl_FragColor=vec4(mix(c,vec3(1.),pow(1.-u,3.)*f*.85)*a,a*.55);'),64,5);
 NMV.bola=nmIns(gget('nmbola',()=>new THREE.IcosahedronGeometry(1,GFX.r?2:4)),nmBahan('','vec3 d=normalize(q);float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);vec2 p=vec2(atan(d.x,d.z)*5.,d.y*6.),s=vec2(1.,1.732),a=mod(p,s)-s*.5,b=mod(p-s*.5,s)-s*.5,g=dot(a,a)<dot(b,b)?a:b;g=abs(g);float h=smoothstep(.4,.49,max(dot(g,vec2(.5,.866)),g.x));float w=pow(.5+.5*sin(d.y*5.-t*4.+k*20.),6.);float l=f*.85+h*(.1+w*.45)*(gl_FrontFacing?1.:.35);gl_FragColor=vec4(c*l,min(.5,l*.3));'),24,6);
 NMV.pita=nmIns(SRI.geometry,SRI.material,48,7);
 NMV.tanda=nmIns(gget('nmtanda',()=>new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2)),nmBahan('','float r=length(q.xz);if(r>1.)discard;float a=atan(q.x,q.z);float e=smoothstep(.86,.93,r)*(1.-smoothstep(.96,1.,r)),i=smoothstep(.55,.58,r)*(1.-smoothstep(.6,.63,r))*step(.35,fract(a*1.9099+t*.6)),x=step(min(abs(q.x),abs(q.z)),.025)*step(r,.4);float l=e+i*.8+x*.9+.13*(1.-r)+.1*sin(t*14.);gl_FragColor=vec4(c*l,l*.4);'),14,3);
 for(let i=0;i<4;i++){const m=new THREE.Mesh(gget('nmgerbang',()=>new THREE.PlaneGeometry(2,2)),new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,uniforms:{t:EFT,k:{value:0},c:{value:new THREE.Color()}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t,k;uniform vec3 c;varying vec2 q;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float z(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}void main(){float r=length(q)/max(.02,k);if(r>1.)discard;float a=atan(q.y,q.x),s=a+r*5.-t*3.4;float w=z(vec2(cos(s)*3.+7.,sin(s)*3.+r*4.-t*1.7)),e=smoothstep(.56,.8,r)*(1.-smoothstep(.84,1.,r));float l=e*(.7+w*.9)+(1.-smoothstep(.0,.75,r))*w*.5;float g=smoothstep(.76,.82,r)*(1.-smoothstep(.82,.88,r));vec3 o=mix(c,vec3(1.),g*.75)*l;gl_FragColor=vec4(o,clamp(l*.6+(1.-smoothstep(.6,.8,r))*.72,0.,1.));}'})));m.visible=false;m.userData.nc=true;m.frustumCulled=false;m.renderOrder=4;m.t=9;scene.add(m);NMV.g.push(m)}}
// pusaran tempat musuh besar muncul atau menghilang
function nmGerbang(x,y,z,R,c,T=2.2){const m=NMV.g.reduce((a,b)=>b.t/b.T>a.t/a.T||!b.visible&&a.visible?b:a,NMV.g[0]);if(!m)return;m.position.set(x,y,z);m.R=R;m.t=0;m.T=T;m.scale.setScalar(R);m.material.uniforms.c.value.setHex(c);m.visible=true}

// dibangun begitu serangan mendekat, bukan saat dunia dimuat: hemat memori di HP 2 GB
let nmBt=0;function nmSiapkan(tanpa){if((nmBt=(nmBt+1)%5))return;if(!NMV.api)return nmBuatFx();for(const j in NMGE)if(!NMV.m[j]&&!(tanpa&&tanpa.includes(j)))return nmBuat(j)}

/* ---------- penggambar ---------- */
const nmHabis=j=>!NMV.m[j]||NMV.n[j]>=NMN[j];
function nmTaruh(j,s,c=0xffffff,kl=0){if(nmHabis(j))return;_nmo.scale.setScalar(s);_nmo.updateMatrix();const m=NMV.m[j],i=NMV.n[j]++;m.setMatrixAt(i,_nmo.matrix);if(c.length)_nmc.setRGB(c[0],c[1],c[2]);else _nmc.setHex(c);if(kl>0)_nmc.multiplyScalar(1+kl*9);m.setColorAt(i,_nmc)}
const nmFx=(k,c,g=1)=>{const m=NMV[k],i=NMV.n[k]=NMV.n[k]||0;if(!m||i>=m.instanceMatrix.count)return;m.setMatrixAt(i,_nmp.matrix);m.setColorAt(i,_nmc.setHex(c).multiplyScalar(g));NMV.n[k]++};
function nmApi(j,k,c){const L=NMAPI[j];if(!L)return;for(const[x,y,z,w,l]of L){_nmp.position.set(x,y,z);_nmp.rotation.set(0,0,0);_nmp.scale.set(w,w,l*k);_nmp.updateMatrix();_nmp.matrix.premultiply(_nmo.matrix);nmFx('api',c)}}
function nmBola(x,y,z,r,c,g=1){_nmp.position.set(x,y,z);_nmp.rotation.set(0,0,0);_nmp.scale.setScalar(r);_nmp.updateMatrix();nmFx('bola',c,g)}
function nmPita(a,b,w,c,g=1){_nmp.position.copy(a).lerp(b,.5);_nmp.lookAt(b);_nmp.scale.set(w,w,a.distanceTo(b));_nmp.updateMatrix();nmFx('pita',c,g)}
function nmTanda(x,y,z,r,c,g=1){_nmp.position.set(x,y,z);_nmp.rotation.set(0,0,0);_nmp.scale.set(r,1,r);_nmp.updateMatrix();nmFx('tanda',c,g)}
function nmMulai(W){for(const k in NMV.n)NMV.n[k]=0;const b=W.bahan();for(const j in NMV.m)if(NMV.m[j].material!==b)NMV.m[j].material=b}
function nmSelesai(){const u=(m,n)=>{m.count=n;m.visible=n>0;if(n){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}};for(const j in NMV.m)u(NMV.m[j],NMV.n[j]);['api','bola','pita','tanda'].forEach(k=>NMV[k]&&u(NMV[k],NMV.n[k]||0))}
function nmBersih(){NMV.b.length=NMV.w.length=0;for(const k in NMV.n)NMV.n[k]=0;nmSelesai();NMV.g.forEach(m=>{m.visible=false;m.t=9;m.T=1})}

/* ---------- medan ---------- */
const nmMedan=o=>Object.assign(o,{
 // titik di perisai pada arah a dan ketinggian el (0 datar, 1 puncak)
 titik(a,el,v=new THREE.Vector3()){const e=el*1.35,[x,y,z]=o.pst(),[p,q,r]=o.rad,[X,Z]=o.dun(Math.sin(a)*Math.cos(e)*p,Math.cos(a)*Math.cos(e)*r);return v.set(X,y+Math.sin(e)*q,Z)},
 dalam(x,y,z,m=0){const[lx,lz]=o.lok(x,z),[p,q,r]=o.rad;return(lx/(p+m))**2+((y-o.pst()[1])/(q+m))**2+(lz/(r+m))**2},
 orbit(a,d,y){const[p,,r]=o.rad,[X,Z]=o.dun(Math.sin(a)*(p+d),Math.cos(a)*(r+d));return[X,o.pst()[1]+y,Z]},
 arah(x,z){const[a,b]=o.lok(x,z);return Math.atan2(a/o.rad[0],b/o.rad[2])},
 // dorong keluar dari perisai
 luar(e,m,dt){const U=Math.sqrt(o.dalam(e.x,e.y,e.z,m));if(U<1&&U>.01){const y=o.pst()[1],[lx,lz]=o.lok(e.x,e.z),s=1+(1/U-1)*Math.min(1,dt*6),[X,Z]=o.dun(lx*s,lz*s);e.x=X;e.z=Z;e.y=y+(e.y-y)*s;e.vy+=26*dt}}});

/* ---------- gerak dasar ---------- */
function nmKejar(e,x,y,z,v,k,dt){const dx=x-e.x,dy=y-e.y,dz=z-e.z,D=Math.hypot(dx,dy,dz)||1,q=Math.min(1,dt*k);e.vx+=(dx/D*v-e.vx)*q;e.vy+=(dy/D*v-e.vy)*q;e.vz+=(dz/D*v-e.vz)*q;return D}
function nmMaju(e,dt,W,lt=9){e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt;const l=W.lantai(e.x,e.z)+lt;if(e.y<l){e.y=l;e.vy=Math.max(0,e.vy)}}
function nmHadap(e,dt,k=5){const b=beda(Math.atan2(e.vx,e.vz),e.ry);e.ry+=b*Math.min(1,dt*k);e.rx=-Math.atan2(e.vy,Math.hypot(e.vx,e.vz));e.bk+=(Math.max(-1.1,Math.min(1.1,-b*2.2))-e.bk)*Math.min(1,dt*4)}
const nmDepan=(e,d,v=new THREE.Vector3())=>{const c=Math.cos(e.rx);return v.set(e.x+Math.sin(e.ry)*c*d,e.y-Math.sin(e.rx)*d,e.z+Math.cos(e.ry)*c*d)};
function nmTembak(e,W,a,b,o){W.peluru(a,b,Object.assign({v:130,c:e.c,w:.5,l:7},o))}
function nmLempar(x,y,z,vx,vy,vz,o){if(NMV.b.length<NMN.bom)NMV.b.push(Object.assign({x,y,z,vx,vy,vz,t:0,s:1,d:.8,R:6,c:0xff8a2a,g:9},o))}
function nmBomTick(dt,W){const L=NMV.b;for(let i=L.length;i--;){const q=L[i];q.t+=dt;q.vy-=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const l=W.lantai(q.x,q.z),kena=!q.tembus&&W.dalam(q.x,q.y,q.z)<1;
  if(kena||q.y<=l+.4||q.t>9){L.splice(i,1);const v=new THREE.Vector3(q.x,Math.max(l+.5,q.y),q.z);if(q.t<=9){W.ledak(v,q.R,q.c);if(kena)W.kena(v,q.d);else q.pas&&q.pas(v)}continue}
  if(q.tn)nmTanda(q.tn[0],q.tn[1],q.tn[2],q.tn[3]*(1.35-.35*Math.min(1,q.t/1.2)),0xff4a3a,.5+.5*Math.min(1,q.t));
  _nmo.position.set(q.x,q.y,q.z);_nmo.rotation.set(-Math.atan2(q.vy,Math.hypot(q.vx,q.vz)),Math.atan2(q.vx,q.vz),q.t*5,'YXZ');nmTaruh('bom',q.s*W.sk);
  if(Math.random()<dt*(GFX.r?10:34)*q.s)ptk(q.x,q.y,q.z,{c:0xfff0c0,c1:q.c,t:.42,s:1.5*W.sk*q.s,s1:.3,a:.8});if(!GFX.r&&q.asap&&Math.random()<dt*22)ptk(q.x,q.y,q.z,{sel:'asap',n:1,c:0x6a5a62,c1:0x2a2430,t:1.3,s:.9*W.sk,s1:3*W.sk,a:.4,vr:.4})}}

/* ---------- musuh baru: e.nx jenisnya ---------- */
function nmIsi(j,W,x,y,z,o={}){return Object.assign({nx:j,x,y,z,vx:0,vy:0,vz:0,ry:Math.random()*6.283,rx:0,bk:0,r:NMR_[j]*W.sk*.8,c:NMW[j],T:0,f:0,a:W.arah(x,z),cd:1+Math.random()*1.5,ph:Math.random()*6.283,wt:j==='pemburu'?1.5:j==='naga'||j==='tombak'?2.5:1e9,mati:false,kl:0,lap:0},o)}
const NMGERAK={
 pemburu(e,dt,W){const T=e.tuju;if(!T){const a=e.a+=1.5+Math.random()*1.6;e.ser=!e.ser;if(e.ser){const k=W.titik(a,.25+Math.random()*.45);e.tuju=[k.x,k.y+4,k.z,1]}else e.tuju=[...W.orbit(a,70+Math.random()*50,40+Math.random()*60),0];return}
  const v=(T[3]?66:58)*W.lj,D=nmKejar(e,T[0],T[1],T[2],v,2.3,dt),s=Math.sin(e.T*5.4+e.ph)*17*W.lj;e.x+=Math.cos(e.ry)*s*dt;e.z-=Math.sin(e.ry)*s*dt;nmMaju(e,dt,W);W.luar(e,7*W.sk,dt);nmHadap(e,dt,6);
  if(e.guling>0){e.guling-=dt;e.bk+=dt*11}e.cd-=dt;if(T[3]&&D<120*W.lj&&e.cd<=0){e.n=(e.n||0)+1;e.cd=e.n%4?.13:1.1;const b=_nmv2.set(T[0]+serak(5),T[1]-4+serak(4),T[2]+serak(5)).clone();for(const m of[-1,1]){const a=nmDepan(e,3*W.sk);a.x+=Math.cos(e.ry)*m*2.4*W.sk;a.z-=Math.sin(e.ry)*m*2.4*W.sk;nmTembak(e,W,a,b,{v:170,w:.4,l:8,kena:q=>{impactFX(q,e.c,1.5);W.kena(q,.13)}})}W.bunyi('sinar',e.x,e.y,e.z,.16,{r:1.5})}
  if(D<(T[3]?30:20)*W.lj){if(T[3])e.guling=.8;e.tuju=null}},
 pembom(e,dt,W){if(!e.tuju){const a=e.a+=Math.PI+serak(.5);e.tuju=W.orbit(a,85,W.rad[1]+10);e.cd=.4}const T=e.tuju,D=nmKejar(e,T[0],T[1]+Math.sin(e.T)*3,T[2],27*W.lj,.9,dt);nmMaju(e,dt,W);W.luar(e,9*W.sk,dt);nmHadap(e,dt,1.6);e.bk*=.8;
  const[lx,lz]=W.lok(e.x,e.z);e.cd-=dt;if((lx/W.rad[0])**2+(lz/W.rad[2])**2<.8&&e.cd<=0){e.cd=GFX.r?.95:.62;e.sisi=-(e.sisi||1);nmLempar(e.x+Math.cos(e.ry)*e.sisi*1.1*W.sk,e.y-2*W.sk,e.z-Math.sin(e.ry)*e.sisi*1.1*W.sk,e.vx*.7,-3,e.vz*.7,{s:1.15,d:.6,R:7*W.sk,g:W.g});W.bunyi('ayun',e.x,e.y,e.z,.3,{r:.5})}if(D<34*W.lj)e.tuju=null},
 // kawanan: berputar mengikuti satu titik bersama, lalu menukik satu per satu
 duri(e,dt,W,t){if(e.f===0){const a=e.a0+e.T*.34*W.lj,[X,Y,Z]=W.orbit(a,46,52),q=e.T*2.6+e.i*1.7,R=(9+e.i%3*4)*W.sk;nmKejar(e,X+Math.cos(q)*R*Math.cos(a),Y+Math.sin(q)*R,Z-Math.cos(q)*R*Math.sin(a),62*W.lj,3,dt);if(e.T>e.tk){e.f=1;const k=W.titik(W.arah(e.x,e.z)+serak(.5),.15+Math.random()*.6);e.tuju=[k.x,k.y,k.z];e.lj=30;W.bunyi('geram',e.x,e.y,e.z,.25,{r:1.8})}}
  else{e.lj=Math.min(92,e.lj+dt*55);const T=e.tuju;nmKejar(e,T[0],T[1],T[2],e.lj*W.lj,3.4,dt);if(Math.random()<dt*(GFX.r?16:50))ptk(e.x,e.y,e.z,{sel:'api',c:0xffd0a0,c1:0xff2040,t:.45,s:1.7*W.sk,s1:.5,a:.85});if(W.dalam(e.x,e.y,e.z)<1.03){const v=new THREE.Vector3(e.x,e.y,e.z);W.ledak(v,7*W.sk,e.c);W.kena(v,1.15);W.hapus(e);return}}
  e.x+=e.vx*dt;e.y=Math.max(W.lantai(e.x,e.z)+3,e.y+e.vy*dt);e.z+=e.vz*dt;if(e.f===0)W.luar(e,6,dt);const s=e.f?13:4;e.rx+=dt*s;e.ry+=dt*s*.6},
 pelindung(e,dt,W,t,L){if((e.cr=(e.cr||0)-dt)<=0||e.ik&&e.ik.mati){e.cr=1.4;let b=null,bs=1e9;for(const q of L){if(q===e||q.mati||q.nx==='pelindung'||q.nx==='duri'||q.nx==='cacing')continue;const s=Math.hypot(q.x-e.x,q.y-e.y,q.z-e.z)-({pembom:90,tombak:120,naga:60,mortir:60}[q.nx]||0);if(s<bs){bs=s;b=q}}e.ik=b}
  const q=e.ik;let x,y,z;if(q){x=q.x+Math.sin(e.T*.9+e.ph)*9*W.sk;y=q.y+(q.H||0)*.5+10*W.sk;z=q.z+Math.cos(e.T*.9+e.ph)*9*W.sk}else[x,y,z]=W.orbit(e.a+=dt*.2,60,56);nmKejar(e,x,y,z,Math.min(50,8+Math.hypot(x-e.x,y-e.y,z-e.z)*1.4)*W.lj,2.4,dt);nmMaju(e,dt,W,6);W.luar(e,5*W.sk,dt);e.ry+=dt*1.7;e.rx=Math.sin(e.T*1.3)*.12;e.bk=Math.cos(e.T*1.1)*.12;
  let n=0;const a=_nmv1.set(e.x,e.y,e.z);for(const k of L){if(k===e||k.mati||k.nx==='pelindung'||k.nx==='duri'||k.lari||k.bawah||n>4)continue;if(Math.hypot(k.x-e.x,k.y-e.y,k.z-e.z)<34*W.sk){n++;k.lap=.3;nmPita(a,_nmv2.set(k.x,k.y+(k.H||0)*.45,k.z),.22*W.sk*(1+.4*Math.sin(t/60)),e.c,.8)}}nmBola(e.x,e.y,e.z,(4+Math.sin(t/200)*.25)*W.sk,e.c,.4)},
 // mengisi tenaga dengan jelas (partikel terhisap, cincin menyala) supaya bisa digagalkan
 tombak(e,dt,W,t){if(e.f===0){const[x,y,z]=W.orbit(e.a,62,46+Math.sin(e.ph)*14),D=nmKejar(e,x,y,z,Math.min(34,6+Math.hypot(x-e.x,y-e.y,z-e.z))*W.lj,1.6,dt);nmMaju(e,dt,W);W.luar(e,12,dt);if(D<16*W.lj){e.f=1;e.u=0;e.el=.12+Math.random()*.4;W.bunyi('isi',e.x,e.y,e.z,.6,{r:.7})}}
  else{e.vx*=1-dt*2;e.vy*=1-dt*2;e.vz*=1-dt*2;nmMaju(e,dt,W);e.u+=dt;const m=nmDepan(e,5.4*W.sk,_nmv3).clone(),b=W.titik(W.arah(e.x,e.z)+Math.sin(e.ph+e.u)*.16,e.el+Math.max(0,e.u-2.4)*.2);
   if(e.u<2.4){const k=e.u/2.4;if(Math.random()<dt*(GFX.r?20:64)){const p=_nmv1.set(serak(1),serak(1),serak(1)).normalize().multiplyScalar((9+Math.random()*7)*W.sk);ptk(m.x+p.x,m.y+p.y,m.z+p.z,{sel:'garis',c:0xffffff,c1:e.c,v:[-p.x*2,-p.y*2,-p.z*2],t:.46,s:1.6*W.sk,s1:.3,a:.9})}ptk(m.x,m.y,m.z,{sel:'bintang',c:0xffffff,c1:e.c,t:.1,s:(1.5+k*6)*W.sk,s1:1+k*3,a:.75,vr:2});if(k>.5)nmPita(m,b,.1*W.sk,0xff5a7a,.7)}
   else if(e.u<4.1){if(!e.dor){e.dor=1;W.bunyi('surya',e.x,e.y,e.z,.5,{r:1.5});kejutFX(m.x,m.y,m.z,9*W.sk,e.c,.4,1)}const k=Math.min(1,(e.u-2.4)*8)*Math.min(1,(4.1-e.u)*4);nmPita(m,b,1.5*W.sk*k*(1+.14*Math.sin(t/21)),e.c);nmPita(m,b,.5*W.sk*k,0xffffff);if((e.kn=(e.kn||0)-dt)<=0){e.kn=.17;W.kena(b,.27);impactFX(b,e.c,3*W.sk);percik(b,GFX.r?2:7,e.c,18,{s:1.1,s1:.2,t:.5})}}
   else{e.f=0;e.dor=0;e.a+=.7+Math.random()*.8}}
  const[cx,cy,cz]=W.pst(),b=beda(Math.atan2(cx-e.x,cz-e.z),e.ry);e.ry+=b*Math.min(1,dt*2);e.rx+=(Math.atan2(e.y-cy-22,Math.hypot(cx-e.x,cz-e.z))-e.rx)*Math.min(1,dt*2);e.bk=Math.sin(e.T*.8+e.ph)*.1},
 naga(e,dt,W){if(!e.tuju){e.a+=.62;e.sel=!e.sel;e.tuju=W.orbit(e.a,e.sel?26+Math.random()*14:66,e.sel?26+Math.random()*22:70+Math.random()*26)}
  const T=e.tuju,D=nmKejar(e,T[0],T[1]+Math.sin(e.T*1.7)*13,T[2],38*W.lj,1.15,dt),s=Math.sin(e.T*1.9)*9*W.lj;e.x+=Math.cos(e.ry)*s*dt;e.z-=Math.sin(e.ry)*s*dt;nmMaju(e,dt,W,7);W.luar(e,13*W.sk,dt);nmHadap(e,dt,2.6);e.bk*=.9;if(D<30*W.lj)e.tuju=null;nmJejak(e,W);
  e.cd-=dt;if(e.cd<=0){e.sb=(e.sb||0)+1;e.cd=e.sb%5?.24:4.6;if(e.sb%5===1)W.bunyi('raung',e.x,e.y,e.z,.9,{r:.6});const a=nmDepan(e,3.4*e.s),k=W.titik(W.arah(e.x,e.z)+serak(.35),.12+Math.random()*.5);nmTembak(e,W,a,k,{v:74*W.lj,c:0x2fe0b8,w:.85*W.sk,l:3*W.sk,kena:q=>{W.ledak(q,6.5*W.sk,0x3affd8);W.kena(q,.4)}});for(let i=banyak(5);i--;)ptk(a.x,a.y,a.z,{sel:'api',c:0xe0fff6,c1:0x20d0b0,v:[serak(8),serak(8),serak(8)],t:.4,s:2.4*W.sk,s1:4,a:.8,vr:2})}
  if(!GFX.r&&Math.random()<dt*14&&e.J.length>20){const p=e.J[Math.random()*e.J.length|0];ptk(p[0]+serak(3),p[1]+serak(3),p[2]+serak(3),{sel:'asap',n:1,c:0x8fe8dc,c1:0x2a5a66,t:2,s:2.4*W.sk,s1:7*W.sk,a:.2,vr:.3})}}};
// jejak kepala: ruas badan mengikuti lintasan yang sama
function nmJejak(e){const J=e.J=e.J||[],p=J[0];if(!p||Math.hypot(e.x-p[0],e.y-p[1],e.z-p[2])>e.s*.55)J.unshift([e.x,e.y,e.z]);if(J.length>e.nr*6+14)J.length=e.nr*6+14}
const nmDiJejak=(e,d,v)=>{let L=0,p=[e.x,e.y,e.z];for(const q of e.J){const l=Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]);if(L+l>=d){const u=l?(d-L)/l:0;return v.set(p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,p[2]+(q[2]-p[2])*u)}L+=l;p=q}return null};
// ruas ke-i: jarak di belakang kepala dan besarnya
const nmRuas=(e,i)=>[e.s*(2.3+i*2.15),e.s*(1-.55*Math.pow((i+1)/(e.nr+1),1.4))];
function nmBadan(e,x,y,z,m=0){if(!e.J)return false;for(let i=0;i<e.nr;i++){const[d,s]=nmRuas(e,i),p=nmDiJejak(e,d,_nmv3);if(!p)return false;if((p.x-x)**2+(p.y-y)**2+(p.z-z)**2<(1.7*s+m)**2)return true}return false}
function nmGambarNaga(e,c){const kl=Math.max(0,e.kl);_nmo.position.set(e.x,e.y,e.z);_nmo.rotation.set(e.rx,e.ry,e.bk,'YXZ');nmTaruh('nagaK',e.s*(e.lahir??1),c,kl);let a=_nmv1.set(e.x,e.y,e.z);for(let i=0;i<=e.nr;i++){const[d,s]=nmRuas(e,i),p=nmDiJejak(e,d,_nmv2);if(!p)break;_nmo.position.copy(p);_nmo.up.set(0,1,0);_nmo.lookAt(a);_nmo.rotateZ(Math.sin(e.T*2.4-i*.5)*.16);if(e.lantai===undefined||p.y>e.lantai-3*s)nmTaruh(i===e.nr?'nagaE':'nagaR',s,c,kl);a.copy(p)}}
// satu langkah satu musuh; L daftar semua musuh di medan
function nmLangkah(e,dt,t,W,L){e.T+=dt;e.kl-=dt;e.lap-=dt;if(e.lahir!==undefined&&e.lahir<1)e.lahir=Math.min(1,e.lahir+dt*1.5);
 if(e.lari&&e.bawah)return W.hapus(e);if(e.lari){e.lt=(e.lt??.4+Math.random()*2.6)-dt;if(e.lt<=0){if(!e.pg){e.pg=1;nmGerbang(e.x,e.y+(e.H||0)*.4,e.z,(e.nx==='naga'?20:9)*W.sk,e.c,1.5)}e.lahir=(e.lahir??1)-dt*3;if(e.lahir<=.05){W.hapus(e);return}}}
 if(!e.lari||e.lt>0)(W.gerak&&W.gerak[e.nx]||NMGERAK[e.nx])(e,dt,W,t,L);if(e.mati)return;
 if(e.lap>0&&!e.bawah)nmBola(e.x,e.y+(e.nx==='mortir'?3:0),e.z,e.r*(e.nx==='naga'?1.5:1.7)/.8,NMW.pelindung,.34+Math.max(0,e.kl)*5);nmGambar(e,W,t)}
function nmGambar(e,W,t){const s=W.sk*(e.b||1)*(e.lahir??1);if(e.nx==='naga')return nmGambarNaga(e,0xffffff);if(e.nx==='cacing'||e.nx==='mortir')return W.gambar(e,s,t);
 _nmo.position.set(e.x,e.y,e.z);_nmo.rotation.set(e.rx,e.ry,e.bk,'YXZ');nmTaruh(e.nx,e.nx==='duri'?s*(1+(e.f?.16:.05)*Math.sin(e.T*(e.f?34:7))):s,0xffffff,Math.max(0,e.kl));if(NMAPI[e.nx])nmApi(e.nx,.8+.2*Math.sin(t/45+e.ph)+Math.min(.7,Math.hypot(e.vx,e.vy,e.vz)/110),e.c)}

/* ---------- tumbang: bangkai berputar jatuh, naga runtuh ruas demi ruas ---------- */
function nmTumbang(e,W){const v=new THREE.Vector3(e.x,e.y+(e.H||0)*.3,e.z),k=W.sk,R={pemburu:7,pembom:13,duri:6,pelindung:9,tombak:11,naga:15,mortir:11,cacing:11}[e.nx]||8;W.ledak(v,R*k,e.nx==='duri'?e.c:0xff8a2a);percik(v,GFX.r?6:18,e.c,24,{s:1.2,s1:.2,t:.9});
 if(e.nx==='pelindung'){kejutFX(v.x,v.y,v.z,30*k,e.c,.7,1);for(let i=banyak(26);i--;){const a=Math.random()*6.283,u=Math.random()*2-1,q=Math.sqrt(1-u*u)*30;ptk(v.x,v.y,v.z,{sel:'bintang',c:0xffffff,c1:e.c,v:[Math.cos(a)*q,u*30,Math.sin(a)*q],d:1.6,t:.9,s:1.7*k,s1:.3,a:.9})}W.bunyi('perisai',v.x,v.y,v.z,.9,{r:.7})}
 if(e.nx==='duri'||e.nx==='mortir')return;const w=(j,x,y,z,s,tn=0,c=0xffffff)=>{if(NMV.w.length<34)NMV.w.push({j,x,y,z,s,vx:e.vx*.5+serak(4),vy:e.vy*.3+3+Math.random()*4,vz:e.vz*.5+serak(4),r:[Math.random()*6,Math.random()*6,Math.random()*6],p:[serak(3),serak(3),serak(3)],tn,c})};
 if(e.J){w('nagaK',e.x,e.y,e.z,e.s,0,e.wr);for(let i=0;i<e.nr;i++){const[d,s]=nmRuas(e,i),p=nmDiJejak(e,d,_nmv3);if(!p)break;if(e.lantai===undefined||p.y>e.lantai)w('nagaR',p.x,p.y,p.z,s,.12+i*.13,e.wr)}}else w(e.nx||'pesawat',e.x,e.y,e.z,k*(e.b||1))}
function nmBangkaiTick(dt,W){const L=NMV.w;for(let i=L.length;i--;){const q=L[i];if(q.tn>0){if((q.tn-=dt)<=0)W.ledak(new THREE.Vector3(q.x,q.y,q.z),4.4*q.s,0x3affd8)}else{q.vy-=W.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;for(let j=0;j<3;j++)q.r[j]+=q.p[j]*dt;if(Math.random()<dt*(GFX.r?9:26)){ptk(q.x,q.y,q.z,{sel:'api',c:0xffd070,c1:0xff3a10,t:.5,s:1.6*W.sk,s1:.5,a:.9});ptk(q.x,q.y,q.z,{sel:'asap',n:1,c:0x3a3640,c1:0x1c1a20,t:1.7,s:W.sk,s1:3.4*W.sk,a:.5,vr:.4})}
   if(q.y<W.lantai(q.x,q.z)+.5||W.dalam(q.x,q.y,q.z)<.98){L.splice(i,1);W.jatuh(q.x,q.y,q.z,q.s);continue}}_nmo.position.set(q.x,q.y,q.z);_nmo.rotation.set(...q.r,'YXZ');nmTaruh(q.j,q.s,q.c)}}
function nmGerbangTick(dt){for(const m of NMV.g){if(!m.visible)continue;m.t+=dt;const k=m.t/m.T;if(k>=1){m.visible=false;continue}m.material.uniforms.k.value=Math.min(1,k*4)*Math.min(1,(1-k)*4);m.quaternion.copy(cam.quaternion)}}

/* ---------- susunan: berganti tiap jam, sama untuk semua pemain ---------- */
const nmRagam=(jam,g)=>(jam*(1+(g&1))+g+(g===2?Math.floor(jam/3):0))%3;

/* =====================================================================
   MEDAN BULAN
   ===================================================================== */
const NMBL=nmMedan({sk:1.3,lj:1,g:9,rad:[101,80,101],pst:()=>[BLC[0],0,BLC[1]],lok:(x,z)=>[x-BLC[0],z-BLC[1]],dun:(x,z)=>[BLC[0]+x,BLC[1]+z],lantai:(x,z)=>kawahH(x-BLC[0],z-BLC[1]),bahan:nmBhB,
 kena:(v,d)=>srKenaKubah(v,d*.75),peluru:(a,b,o)=>srPeluru(a,()=>b,o),ledak(v,R,c){ledakFX(v,R,c);srBunyi('ledak',v.x,v.z,R>9?.7:.35,{r:R>12?.7:1.15,acak:.14})},bunyi:(n,x,y,z,v,o)=>srBunyi(n,x,z,v,Object.assign({acak:.1},o)),hapus(e){e.mati=true;scene.remove(e.g)},
 jatuh(x,y,z,s){const v=_nmv3.set(x,Math.max(y,1),z);ledakFX(v,3.4*s);srBunyi('ledak',x,z,.25,{r:1.2,acak:.15})},
 gerak:{
  mortir(e,dt,W,t){const p=pl.position,dx=BLC[0]-e.x,dz=BLC[1]-e.z,d=Math.hypot(dx,dz);let v=0;if(e.f===0){const a=e.a,X=BLC[0]+Math.sin(a)*e.jrk,Z=BLC[1]+Math.cos(a)*e.jrk,D=Math.hypot(X-e.x,Z-e.z);if(D<4)e.f=1;else{const[ax,az]=srArah(e.x,e.z,X,Z,e.r);v=8.5;e.x+=ax*v*dt;e.z+=az*v*dt;e.ry+=beda(Math.atan2(ax,az),e.ry)*Math.min(1,dt*2.4);if(Math.random()<dt*2)debuKeliling(e.x,e.z,2.4,e.c)}}
   else{e.ry+=beda(Math.atan2(dx,dz),e.ry)*Math.min(1,dt*2);e.cd-=dt;if(e.cd<=0){e.n=(e.n||0)+1;e.cd=e.n%3?.55:5;e.tolak=1;nmMortirTembak(e,W);if(e.n%9===0){e.f=0;e.a+=serak(.7)}}}
   e.tolak=(e.tolak||0)*Math.pow(.03,dt);e.jl=(e.jl||0)+v*dt;for(const q of SRG.E)if(q!==e&&!q.jet&&!q.bawah&&!q.mati){const X=e.x-q.x,Z=e.z-q.z,D=Math.hypot(X,Z)||1,m=e.r+q.r+1;if(D<m){e.x+=X/D*(m-D)*.2;e.z+=Z/D*(m-D)*.2}}[e.x,e.z]=srDorong(e,e.x,e.z,e.r);e.y=W.lantai(e.x,e.z)},
  cacing(e,dt,W){const L=W.lantai(e.x,e.z);e.lantai=L;
   if(e.f===0){/* di bawah tanah: hanya gundukan debu yang terlihat */e.bawah=e.kebal=true;e.y=L-9;const T=e.tuju||(e.tuju=nmLubang(e)),D=Math.hypot(T[0]-e.x,T[1]-e.z),[ax,az]=srArah(e.x,e.z,T[0],T[1],3);e.x+=ax*21*dt;e.z+=az*21*dt;[e.x,e.z]=srDorong(e,e.x,e.z,3);if(Math.random()<dt*(GFX.r?10:30))ptk(e.x+serak(2),L+.6,e.z+serak(2),{sel:'asap',n:1,c:0x8c8894,c1:0x55525e,v:[serak(2),3+Math.random()*3,serak(2)],g:4,t:1.3,s:1.6,s1:4.4,a:.55,vr:.4});if(D<5||e.T>16){e.f=1;e.u=0;e.T=0;W.bunyi('geram',e.x,0,e.z,.7,{r:.5})}}
   else if(e.f===1){e.u+=dt;nmTanda(e.x,L+.35,e.z,8,e.c,.4+e.u*.5);if(Math.random()<dt*(GFX.r?14:44)){const a=Math.random()*6.283,r=3+Math.random()*4;ptk(e.x+Math.cos(a)*r,L+.4,e.z+Math.sin(a)*r,{sel:'asap',n:1,c:0x9a95a0,c1:0x5a5662,v:[Math.cos(a)*2,4+Math.random()*5,Math.sin(a)*2],g:5,t:1.2,s:1.4,s1:4,a:.6,vr:.5})}if(e.u>1.2){e.f=2;e.u=0;e.bawah=e.kebal=false;e.k0=[e.x,e.z];const a=Math.atan2(BLC[0]-e.x,BLC[1]-e.z)+(Math.random()<.5?1:-1)*1.75;e.k1=srDorong(e,e.x+Math.sin(a)*34,e.z+Math.cos(a)*34,4);ledakFX(_nmv1.set(e.x,L+1,e.z),9,e.c);debuKeliling(e.x,e.z,8,e.c);W.bunyi('raung',e.x,0,e.z,.9,{r:.8})}}
   else{/* melompat melengkung, badannya menyusul dari lubang yang sama */e.u+=dt/4.6;const P=u=>{const h=Math.max(-14,18*(1-((u-.42)/.42)**2));return[e.k0[0]+(e.k1[0]-e.k0[0])*Math.min(1,u*1.19),L+h,e.k0[1]+(e.k1[1]-e.k0[1])*Math.min(1,u*1.19)]},p=P(e.u),q=P(e.u+.012);e.vx=(q[0]-p[0])*18;e.vy=(q[1]-p[1])*18;e.vz=(q[2]-p[2])*18;[e.x,e.y,e.z]=p;e.J=[];for(let i=1;i<44;i++)e.J.push(P(e.u-i*.022));e.ry=Math.atan2(e.vx,e.vz);e.rx=-Math.atan2(e.vy,Math.hypot(e.vx,e.vz));
    if(e.u>.2&&(e.ld||0)<3&&e.u>.2+(e.ld||0)*.11){e.ld=(e.ld||0)+1;const T=srCari(e),a=nmDepan(e,3*e.s),b=new THREE.Vector3(T.x,T.y,T.z);nmTembak(e,W,a,b,{v:62,c:0x9dff5a,w:1.1,l:4,kena:v=>{ledakFX(v,4.5,0x9dff5a);srPukul(e,T,v)}});W.bunyi('semprot',e.x,0,e.z,.5,{r:.6})}
    if(e.u>.84&&!e.msk){e.msk=1;ledakFX(_nmv1.set(e.k1[0],W.lantai(...e.k1)+1,e.k1[1]),8,e.c);debuKeliling(e.k1[0],e.k1[1],7,e.c)}if(e.u>1.6){e.f=0;e.T=0;e.ld=e.msk=0;e.J=null;e.tuju=null;[e.x,e.z]=e.k1;e.y=L-9}}}},
 gambar(e,s,t){if(e.nx==='cacing'){if(e.f===2&&e.J)nmGambarNaga(e,e.wr);return}
  const y=e.y+(3.3+Math.sin(t/420+e.ph)*.12-(e.tolak||0)*.5)*s;_nmo.position.set(e.x,y,e.z);_nmo.rotation.set((e.tolak||0)*.1,e.ry,Math.sin(e.jl*.55)*.04,'YXZ');nmTaruh('mortir',s,0xffffff,Math.max(0,e.kl));for(let i=0;i<6;i++){const d=i<3?1:-1,k=i%3,a=e.ry+d*(.62+k*.95),u=e.jl*.62+(k%2?Math.PI:0)+(d>0?0:Math.PI),g=e.f===0?1:0;_nmo.position.set(e.x+Math.sin(a)*2*s,y,e.z+Math.cos(a)*2*s);_nmo.rotation.set(-Math.max(0,Math.sin(u))*.3*g,a+Math.cos(u)*.26*g,0,'YXZ');nmTaruh('kakiM',s*.95)}}});
// tempat cacing keluar: di dekat meriam yang masih utuh
function nmLubang(e){const m=SRM[Math.random()*SRM.length|0],r=113+Math.random()*8,a=m.a+serak(.12);return srDorong(e,BLC[0]+Math.sin(a)*r,BLC[1]+Math.cos(a)*r,4)}
// peluru mortir melengkung melewati perisai ke meriam, robot, atau pemain; lingkaran merah menandai tempat jatuhnya
function nmMortirTembak(e,W){const c=[];if(srIkut()&&playing&&!dlgOpen&&!PANEL&&RKA.hp>0&&Math.hypot(pl.position.x-e.x,pl.position.z-e.z)<150)c.push({j:'pemain',x:pl.position.x,z:pl.position.z,y:pl.position.y+8});for(const id in SRG.R){const q=SRG.R[id];if(q.f==='tempur'&&q.y<8&&Math.hypot(q.x-e.x,q.z-e.z)<140)c.push({j:'robot',q,x:q.x,z:q.z,y:8})}for(const m of SRM)if(!m.rusak&&Math.hypot(m.x-e.x,m.z-e.z)<95)c.push({j:'meriam',q:m,x:m.x,z:m.z,y:5});
 const T=c.length?c[Math.random()*c.length|0]:null,k=T||W.titik(W.arah(e.x,e.z)+serak(.4),.3),x=k.x+serak(T?3:0),z=k.z+serak(T?3:0),y0=e.y+7.5*W.sk,y1=T?W.lantai(x,z):k.y,D=2.7,g=11;
 nmLempar(e.x+Math.sin(e.ry)*2.6,y0,e.z+Math.cos(e.ry)*2.6,(x-e.x)/D,(y1-y0+.5*g*D*D)/D,(z-e.z)/D,{g,s:1.1,d:1.1,R:7.5,c:0xffb02a,asap:1,tembus:!!T,tn:T?[x,y1+.4,z,7]:null,pas(v){if(!T)return;if(T.j==='pemain'){if(srIkut()&&Math.hypot(pl.position.x-v.x,pl.position.z-v.z)<8)mkKena(e.dmg*.8,{dari:e})}else if(T.j==='meriam'||Math.hypot(T.q.x-v.x,T.q.z-v.z)<9)srPukul(e,T,v)}});
 const a=_nmv1.set(e.x+Math.sin(e.ry)*2,y0+1,e.z+Math.cos(e.ry)*2);ptk(a.x,a.y,a.z,{sel:'bintang',c:0xffffff,c1:e.c,t:.16,s:9,s1:3,a:.95});asapP(a,GFX.r?2:7,1.6,0xb8a890,{up:7});W.bunyi('meriam',e.x,0,e.z,.7,{r:.5})}
const NMHP={pemburu:760,pembom:2500,duri:300,pelindung:1700,tombak:2600,naga:32000,mortir:2700,cacing:2400};
// musuh baru di Bulan. Dari kapal induk (pemburu, pembom, duri), dari pusaran (pelindung, tombak, naga), atau dari sarang (mortir, cacing)
function nmBulan(j,i,n){const W=NMBL,a=Math.random()*6.283;let x=SRG.ix+srUnit()*50,y=94+srUnit()*20,z=SRG.iz+srUnit()*50;const drt=j==='mortir'||j==='cacing',pus=j==='tombak'||j==='pelindung'||j==='naga';if(pus){[x,y,z]=W.orbit(a,j==='naga'?70:75,j==='naga'?46:58);nmGerbang(x,y,z,j==='naga'?24:11,NMW[j],j==='naga'?3.4:2.2);srBunyi('sihir',x,z,.7,{r:.6})}if(drt){const s=SRS[(SRG.urut=(SRG.urut||0)+1)%3];x=s[0]+Math.sin(a)*13;z=s[1]+Math.cos(a)*13;y=0}
 const hp=NMHP[j]*SRG.f*(j==='naga'&&GFX.r?.55:1),H=j==='mortir'?8:j==='cacing'?.1:.1,g=new THREE.Group();g.userData.nc=true;const e=Object.assign(nmIsi(j,W,x,y,z),{t:j==='naga'||j==='cacing'?'naganox':'pesawat',g,s:1,H,hp,mhp:hp,dmg:j==='naga'?140:j==='mortir'?125:j==='cacing'?120:70,spd:20,jr:90,mst:0,pus:0,st:0,jet:drt?0:1,besar:j==='naga'});if(pus)e.lahir=.05;if(j==='duri')Object.assign(e,{i,a0:SRG.durA||0,tk:4+i*.55+Math.random()*.5});if(j==='mortir'){e.jrk=150+Math.random()*12;e.a+=serak(.5)}
 if(j==='naga')Object.assign(e,{s:3.2,nr:GFX.r?9:14,r:9,tuju:null,ry:0});if(j==='cacing')Object.assign(e,{s:1.75,nr:GFX.r?6:8,wr:[3.4,.62,.62],r:5,bawah:true,kebal:true});srMasuk(e);e.ry=e.ry||0;return e}
// nama, kabar radio, dan susunan tiap gelombang
const NMRAG=[
 [{n:'Serbuan Darat',d:[[0,'noxi',3],[2,'kutudebu',3],[7,'pemburu',2],[14,'mortir',1],[18,'noxi',2],[26,'pengintai',2],[34,'cacing',1],[40,'borbajak',2]]},
  {n:'Cacing Penggali',d:[[0,'cacing',2],[3,'noxi',3],[10,'jet',2],[18,'kutudebu',3],[26,'cacing',2],[36,'borbajak',2]]},
  {n:'Barisan Mortir',d:[[0,'mortir',2],[2,'borbajak',2],[8,'pelindung',1],[14,'noxi',3],[24,'pemburu',2],[34,'mortir',1],[40,'pengintai',2]]}],
 [{n:'Kawanan Duri',d:[[0,'pemburu',3],[4,'duri',6],[12,'prajurit',2],[20,'duri',6],[28,'pembom',1],[36,'duri',6]]},
  {n:'Armada Pembom',d:[[0,'pembom',2],[4,'jet',2],[10,'pelindung',1],[16,'golemnox',2],[24,'pemburu',3],[34,'pembom',2]]},
  {n:'Tombak Cahaya',d:[[0,'tombak',1],[3,'pemburu',3],[10,'pelindung',1],[16,'prajurit',2],[22,'tombak',1],[32,'duri',5]]}],
 [{n:'Hujan Kapsul',d:[[0,'kapsul',3],[7,'pemburu',2],[14,'kapsul',2],[20,'golem+',1],[28,'pembom',1],[36,'kapsul',2]]},
  {n:'Kapsul dan Duri',d:[[0,'kapsul',2],[4,'duri',6],[12,'mortir',1],[20,'golem+',1],[28,'duri',6],[36,'cacing',2]]},
  {n:'Pasukan Bayangan',d:[[0,'bayangnox',2],[4,'tombak',1],[10,'kapsul',2],[18,'pelindung',1],[24,'golem+',1],[32,'pemburu',3],[40,'kapsul',2]]}],
 [{n:'Raksasa Nox',d:[[0,'raksasa',1],[5,'pemburu',2],[14,'prajurit',2],[22,'pembom',1],[30,'duri',5],[40,'kapsul',2]]},
  {n:'Raksasa Nox',d:[[0,'raksasa',1],[6,'mortir',1],[14,'jet',2],[22,'cacing',2],[32,'pelindung',1],[42,'pemburu',2]]},
  {n:'Naga Kabut',d:[[0,'raksasa',1],[6,'pemburu',2],[16,'golemnox',2],[26,'duri',6],[38,'tombak',1]]}]];
// penjaga tekanan: kalau musuh hampir habis, yang datang jenis ringan dari susunan gelombang itu
const NMRGN=['noxi','kutudebu','borbajak','jet','pemburu','duri','kapsul','prajurit','pengintai','bayangnox','cacing'];
const nmGel=g=>NMRAG[g][nmRagam(SRG.rg||0,g)],NMBTS={pemburu:5,pembom:GFX.r?1:3,duri:GFX.r?6:12,pelindung:1,tombak:GFX.r?1:2,mortir:GFX.r?1:3,cacing:GFX.r?1:3,naga:1};
const NMKBR={duri:'🔴 Kawanan duri! Tembak dulu',pemburu:'🟢 Pemburu zig-zag datang',pembom:'🟠 Pembom di atas kubah!',pelindung:'🔵 Hancurkan pelindung biru dulu',tombak:'🟣 Tombak cahaya mengisi tenaga',mortir:'🟡 Mortir! Awas lingkaran merah',cacing:'⚠️ Cacing dari bawah tanah!'};
function nmBulanMuncul(j,n){if(!SRG.kbr)SRG.kbr={};const ada=SRG.E.filter(e=>e.nx===j).length;if(j==='duri')SRG.durA=Math.random()*6.283;let k=0;for(let i=0;i<n&&ada+k<NMBTS[j]&&SRG.E.length<SRG.maks*SRG.ku.mk+(j==='duri'?5:0);i++,k++)nmBulan(j,i,n);if(k&&!SRG.kbr[j]){SRG.kbr[j]=1;srRadio(NMKBR[j],5)}return k}
function nmBulanTick(dt,t){for(const e of SRG.E)if(e.nx&&!e.mati)nmLangkah(e,dt,t,NMBL,SRG.E);nmBomTick(dt,NMBL);nmBangkaiTick(dt,NMBL);nmGerbangTick(dt);nmSelesai()}

/* =====================================================================
   MEDAN KAPAL INDUK
   ===================================================================== */
const NMKI=nmMedan({sk:1.9,lj:1.25,g:16,rad:[112,82,186],pst:()=>[KI.x,KI.y-4,KI.z],lok:(x,z)=>kiLok(x,z),dun:(x,z)=>kiDunia(x,z),lantai:()=>0,bahan:nmBhK,
 kena:(v,d)=>kiKena(v,d*.48),peluru:(a,b,o)=>kiPeluru(a,Object.assign({},o,{b,v:o.v*1.25,w:o.w*1.4,l:o.l*1.5})),ledak:(v,R,c)=>kiLedak(v,R*.8,c),bunyi:(n,x,y,z,v,o)=>kiBunyi(n,v,x,y,z,o),hapus(e){e.mati=true},
 jatuh(x,y,z,s){if(y>12)kiLedak(_nmv3.set(x,y,z),4*s);else kiCebur(x,z,Math.min(3,s*.9))}});
const NMHK={pemburu:.8,pembom:2.4,duri:.3,pelindung:1.8,tombak:2.6,naga:24};
const NMKAR=[{n:'Kawanan Duri',d:[[['pesawat',3],['duri',6]],[['pemburu',3],['duri',7]],[['pembom',1],['duri',8],['pemburu',2]]],i:['duri','pemburu']},
 {n:'Armada Pembom',d:[[['pesawat',3],['pembom',1]],[['pembom',2],['pelindung',1],['pemburu',2]],[['tombak',1],['pembom',2],['pemburu',2]]],i:['pemburu','pesawat']},
 {n:'Naga Kabut',d:[[['pemburu',3],['pesawat',2]],[['naga',1],['pemburu',2]],[['pelindung',1],['pesawat',3],['duri',5]]],i:['pemburu','pesawat']},
 {n:'Tombak Cahaya',d:[[['pesawat',2],['tombak',1]],[['pemburu',3],['tombak',1],['pelindung',1]],[['pembom',2],['tombak',1],['duri',5]]],i:['pesawat','duri']}];
const NMKKB={pesawat:'Pesawat Nox datang',pemburu:'Pemburu Nox menyerbu zig-zag',duri:'Kawanan duri menukik, tembak sebelum menabrak',pembom:'Pembom Nox menuju atas kapal',pelindung:'Hancurkan kapal pelindung yang biru dulu',tombak:'Tombak cahaya mengisi tenaga di kejauhan',naga:'Naga Kabut keluar dari pusaran!'};
const nmKapalRagam=()=>NMKAR[KI.rg||0],NMKB={pemburu:5,pembom:GFX.r?1:3,duri:GFX.r?6:10,pelindung:1,tombak:GFX.r?1:2,naga:1};
function nmKapal(j,n){if(j==='pesawat')return kiMuncul(n);const W=NMKI,ada=KI.E.filter(e=>e.nx===j&&!e.mati).length,a0=Math.random()*6.283;for(let i=0;i<n&&ada+i<NMKB[j]&&KI.E.length<(GFX.r?12:20);i++){const I=KI.induk,a=Math.random()*6.283,pus=j==='tombak'||j==='pelindung'||j==='naga';let x,y,z;if(pus){[x,y,z]=W.orbit(a,j==='naga'?80:85,j==='naga'?40:50);nmGerbang(x,y,z,j==='naga'?40:19,NMW[j],j==='naga'?3.6:2.4);kiBunyi('sihir',.9,x,y,z,{r:.6})}else if(I&&I.masuk&&!I.mati){x=I.x+serak(40);y=I.y-10;z=I.z+serak(40)}else{x=KI.x-380+serak(60);y=KI.y+90+serak(50);z=KI.z+150+serak(200)}
  const e=Object.assign(nmIsi(j,W,x,y,z),{hp:NMHK[j],n:i,s:1});if(pus)e.lahir=.05;if(j==='duri')Object.assign(e,{i,a0,tk:4.5+i*.6+Math.random()*.5});if(j==='naga')Object.assign(e,{s:4.8,nr:GFX.r?9:14,r:13,ry:0});KI.E.push(e)}}
function nmKapalTick(dt,t){for(const e of KI.E)if(e.nx&&!e.mati)nmLangkah(e,dt,t,NMKI,KI.E);nmBomTick(dt,NMKI);nmBangkaiTick(dt,NMKI);nmGerbangTick(dt);nmSelesai()}
// pegangan untuk uji
window.__nm={NMGE,NMV,NMBL,NMKI,NMRAG,NMKAR,PTBH,nmBuatFx,nmBuat,nmBulan,nmKapal,nmRagam};
