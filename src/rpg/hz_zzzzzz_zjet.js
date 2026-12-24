/* =====================================================================
   SEMBURAN JET v2.49 — api pendorong robot yang keluar dari mulut nosel aslinya.
   Tiap semburan dihitung sebagai isi (bukan kulit corong): sinar pandang berjalan
   menembus api, jadi terlihat padat dari samping, belakang, maupun bawah.
     inti putih panas + cincin kejut -> warna pendorong robot -> ujung jingga yang robek
   Semua semburan dari semua robot digambar dalam satu panggilan gambar, pendarnya satu lagi.
   jetRobot(o, daya, vx, vy, vz, tanah) dipanggil tiap frame selama robot memakai jet.
     daya: 0 mati, .5 melayang, 1 naik penuh, 1.6 melesat
   ===================================================================== */
const JTN=64,jtLangkah=()=>GFX.r?5:GFX.e?14:9,JTR={n:1,L:new Set(),t:0};
const jtAt=(g,n,z)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(JTN*z),z);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,a);return a};
const jtMesh=(g,m,u)=>{const q=new THREE.InstancedMesh(g,m,JTN);q.count=0;q.frustumCulled=false;q.userData.nc=true;q.renderOrder=u;q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(q);return q};
// selubung: tabung bersegmen, y 0 (mulut nosel) sampai -1 (ujung api), jari-jari mengikuti bentuk api
const JTG=awet((()=>{const g=new THREE.CylinderGeometry(1,1,1,14,10,false).translate(0,-.5,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=-p.getY(i),w=(.95+.75*Math.min(1,u*5))*(1-.5*u*u);p.setX(i,p.getX(i)*w);p.setZ(i,p.getZ(i)*w)}return g})());
const JTA=jtAt(JTG,'aP',4),JTC=jtAt(JTG,'aC',4),JTB=jtAt(JTG,'aB',2);// aP: daya, benih, panjang/jari-jari, belok x ; aB: belok z, tinggi tanah
const JTM=new THREE.ShaderMaterial(Object.assign({},EFBMk,{defines:{LK:jtLangkah()},uniforms:{t:{value:0}},
 vertexShader:`attribute vec4 aP,aC;attribute vec2 aB;varying vec4 P;varying vec3 C,p,o;varying vec2 b;varying vec4 Y;
void main(){P=aP;C=aC.rgb;b=vec2(aP.w,aB.x);vec3 q=position;q.xz+=b*q.y*q.y;p=q;
mat4 M=modelMatrix*instanceMatrix;vec3 d=cameraPosition-M[3].xyz;o=vec3(dot(d,M[0].xyz)/dot(M[0].xyz,M[0].xyz),dot(d,M[1].xyz)/dot(M[1].xyz,M[1].xyz),dot(d,M[2].xyz)/dot(M[2].xyz,M[2].xyz));
Y=vec4(M[0].y,M[1].y,M[2].y,M[3].y-aB.y);gl_Position=projectionMatrix*viewMatrix*M*vec4(q,1.);}`,
 fragmentShader:EFN+`uniform float t;varying vec4 P;varying vec3 C,p,o;varying vec2 b;varying vec4 Y;
void main(){vec3 d=normalize(p-o);float s=P.z,k=P.x,u0=clamp(-p.y,0.,1.);
/* rentang jalan: tali busur tabung di sekitar sumbu api, dibatasi mulut dan ujung */
vec2 a=o.xz-b*u0*u0;float A=max(dot(d.xz,d.xz),1e-5),B=dot(a,d.xz),D=B*B-A*(dot(a,a)-3.0);if(D<=0.)discard;D=sqrt(D);
float t0=(-B-D)/A,t1=(-B+D)/A,iy=1./(abs(d.y)<1e-4?1e-4:d.y),y0=-o.y*iy,y1=(-1.-o.y)*iy;t0=max(max(t0,min(y0,y1)),0.);t1=min(t1,max(y0,y1));
if(t1<=t0)discard;float dl=(t1-t0)/float(LK),w=length(vec3(d.x,d.y*s,d.z))*dl;
float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23))+t*7.)*43758.5);vec3 E=vec3(0.);float T=0.;
for(int i=0;i<LK;i++){vec3 q=o+d*(t0+dl*(float(i)+j));if(dot(q,Y.xyz)+Y.w<0.)continue;
float u=-q.y;vec2 x=q.xz-b*u*u;float r=length(x);
#if LK>6
float n=n3(vec3(x*1.5,u*s*.75-t*15.)+P.y),m=LK>10?n3(vec3(x*3.6,u*s*1.7-t*24.)+P.y*2.):n;n=n*.65+m*.35;
#else
float n=.5+.22*sin(u*s*1.6-t*34.+P.y)+.12*sin(x.x*4.+t*21.+P.y);
#endif
float R=mix(.62,1.2,smoothstep(0.,.2,u))*(1.-.62*u*u)+(n-.5)*1.5*u;
float f=smoothstep(0.,.75,1.-r/max(R,.05)+(n-.5)*(.25+1.1*u))*(1.-smoothstep(.42,1.,u+(n-.5)*.75));
/* inti menyempit dan melebar berirama: cincin kejut gas bertekanan */
float ph=u*s*1.35-.6,c=.5+.5*cos(ph*2.2),ri=(.52-.2*c)*(1.-u*1.25)+.03,z=exp(-r*r/(ri*ri))*(1.-smoothstep(.28,.72,u+(n-.5)*.2))*step(0.,ri);
float mc=pow(c,5.)*exp(-u*3.2)*exp(-r*r*9.);
vec3 e=mix(C,vec3(1.,.42,.1),smoothstep(.22,.8,u+(n-.5)*.45+r*.12)*.88);
E+=(e*f*(.5+.9*n)*(1.15-.5*u)+mix(C,vec3(1.,.96,.88),.72)*z*2.6+vec3(1.,.97,.9)*mc*3.4)*w;T+=(f*.62+z*1.5)*w;}
E*=min(1.,k*1.3);T*=min(1.,k*1.3);vec3 g=1.-exp(-E*1.05);gl_FragColor=vec4(g,(1.-exp(-T*.8))*.72);}`}));
const JTS=jtMesh(JTG,JTM,6);
// pendar bulat di mulut nosel (menghadap kamera) dan cahaya di tanah (rebah)
const JHG=awet(new THREE.PlaneGeometry(2,2)),JHC=jtAt(JHG,'aC',4);
const JHM=new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,vertexShader:`attribute vec4 aC;varying vec2 q;varying vec4 C;void main(){q=uv*2.-1.;C=aC;mat4 M=modelMatrix*instanceMatrix;float s=length(M[0].xyz);vec4 m=aC.a<0.?viewMatrix*M*vec4(position,1.):viewMatrix*vec4(M[3].xyz,1.);if(aC.a>=0.){m.xy+=position.xy*s;m.xyz*=1.-min(.05,s*.35/max(1.,-m.z));}gl_Position=projectionMatrix*m;}`,
 fragmentShader:`varying vec2 q;varying vec4 C;void main(){float r=length(q),f=max(0.,1.-r),k=abs(C.a),a=(C.a<0.?f*f*.75:pow(f,3.)*.5+pow(f,9.)*.9)*k;gl_FragColor=vec4(mix(C.rgb,vec3(1.),C.a<0.?f*f*.25:smoothstep(.55,1.,f)*.8)*a,a*.18);}`}));
const JHS=jtMesh(JHG,JHM,7);
const _jm=new THREE.Matrix4(),_jp=new THREE.Vector3(),_jy=new THREE.Vector3(),_jx=new THREE.Vector3(),_jz=new THREE.Vector3(),_jv=new THREE.Vector3(),_jk=new THREE.Vector3(),_jc=new THREE.Color(),_jw=new THREE.Color();
// kumpulkan mulut nosel robot; robot berkaki juga punya pendorong kecil di telapak
function jetNosel(o){const r=o.r;if(r.jt)return r.jt;const L=[],akar=r.pg||r.td;let siap=!!akar;akar&&akar.traverse(g=>{const k=g.userData.nsk;if(!k)return;const N=NSL[k];if(!N){siap=false;return}N.forEach(q=>L.push({g,m:q.m,c:q.c}))});
 if(r.tp&&L.length){const c=L[0].c;r.tp.forEach(g=>L.push({g,m:new THREE.Matrix4().compose(new THREE.Vector3(0,-.36,.05),new THREE.Quaternion(),new THREE.Vector3(.24,.24,.24)),c,kaki:1}))}if(siap)r.jt=L;return L}
function jetRobot(o,d,vx=0,vy=0,vz=0,tanah=-1e4){const j=o.jet_=o.jet_||{k:0,nyala:0,b:Math.random()*50,e:0};j.d=d;j.v=[vx,vy,vz];j.g=tanah;j.f=JTR.n;JTR.L.add(o)}
function jetSusun(){const w=performance.now(),dt=Math.min(.05,(w-JTR.t)/1000);JTR.t=w;const n=JTR.n++;let i=0,h=0;if(JTR.L.size){const lk=jtLangkah();if(JTM.defines.LK!==lk){JTM.defines.LK=lk;JTM.needsUpdate=true}JTM.uniforms.t.value=(JTM.uniforms.t.value+dt)%600;
 for(const o of JTR.L){const j=o.jet_,d=j.f===n&&!o.md&&!o.tf?j.d:0;if(d>j.k+.35&&j.k<.3)j.nyala=1;/* sentakan saat baru menyala */j.nyala=Math.max(0,j.nyala-dt*4.5);j.k+=(d-j.k)*Math.min(1,dt*(d>j.k?13:5.5));if(j.k<.03&&d<=0||!o.g.parent){j.k=0;JTR.L.delete(o);continue}if(!o.g.visible||o.md)continue;
  const[vx,vy,vz]=j.v,V=Math.hypot(vx,vy,vz),k=j.k,naik=Math.max(0,Math.min(1,(vy+2)/12)),les=Math.max(0,k-1),t=w/1000,N=jetNosel(o);o.g.updateWorldMatrix(true,true);let gx=0,gy=1e9,gz=0,gn=0;const sk=o.g.scale.y;
  N.forEach((q,a)=>{if(i>=JTN)return;const kk=q.kaki?k*Math.min(1,.35+naik)*(j.kt??1):k;if(kk<.05)return;_jm.multiplyMatrices(q.g.matrixWorld,q.m);_jy.setFromMatrixColumn(_jm,1);const r0=_jy.length();_jy.divideScalar(-r0);_jp.setFromMatrixPosition(_jm).addScaledVector(_jy,r0*(q.kaki?.2:.45));
   // arah gas: mulut nosel, dibelokkan ke bawah saat naik dan ke belakang saat melaju
   _jy.y-=naik*.75+.12;if(V>1){const e=Math.min(.6,V*.012)*(1+les);_jy.x-=vx/V*e;_jy.z-=vz/V*e}_jy.normalize();
   const R_=Math.max(r0*1.4,sk*.31)*(.92+.16*les)*(q.kaki?.8:o.r.jenis==='hewan'?1.3:1)*(1+j.nyala*.35),ked=.93+.05*Math.sin(t*41+a*2.3+j.b)+.04*Math.sin(t*67+a),L=R_*(3+10.5*Math.min(1,kk)+9*les+j.nyala*3)*ked;
   _jz.set(Math.abs(_jy.y)>.9?1:0,Math.abs(_jy.y)>.9?0:1,0);_jx.crossVectors(_jz,_jy).normalize();_jz.crossVectors(_jx,_jy);
   // ujung api tertinggal oleh gerak badan
   _jv.set(-vx,-vy*.4,-vz).multiplyScalar(.011*L/R_);const lm=1.6/Math.max(1.6,_jv.length()),bx=_jv.dot(_jx)*lm,bz=-_jv.dot(_jz)*lm;
   const M=_jm.elements;M[0]=_jx.x*R_;M[1]=_jx.y*R_;M[2]=_jx.z*R_;M[4]=-_jy.x*L;M[5]=-_jy.y*L;M[6]=-_jy.z*L;M[8]=-_jz.x*R_;M[9]=-_jz.y*R_;M[10]=-_jz.z*R_;M[12]=_jp.x;M[13]=_jp.y;M[14]=_jp.z;M[3]=M[7]=M[11]=0;M[15]=1;JTS.setMatrixAt(i,_jm);
   JTA.setXYZW(i,Math.min(1.2,kk),a*7.3+j.b,L/R_,bx);JTB.setXY(i,bz,j.g+.15);_jc.setHex(typeof q.c==='number'?q.c:0x5ff0ff);JTC.setXYZW(i,_jc.r,_jc.g,_jc.b,1);i++;
   if(h<JTN-1){const s=R_*(2.7+1.4*les+j.nyala*3)*ked;_jm.makeScale(s,s,s).setPosition(_jp.x+_jy.x*R_*.5,_jp.y+_jy.y*R_*.5,_jp.z+_jy.z*R_*.5);JHS.setMatrixAt(h,_jm);JHC.setXYZW(h++,_jc.r,_jc.g,_jc.b,Math.min(1,kk)*.85)}
   // titik jatuh gas di tanah
   if(_jy.y<-.25){const T=(_jp.y-j.g)/-_jy.y;if(T<L*3.2){gx+=_jp.x+_jy.x*T;gz+=_jp.z+_jy.z*T;gy=Math.min(gy,T/L);gn++;_jw.copy(_jc)}}
   // bara dan gas sisa yang tertinggal di udara
   j.e+=dt*(GFX.r?1.5:(3+9*Math.min(1,kk)+14*les)*FXQ());if(j.e>1&&!q.kaki){j.e%=1;const u=.55+Math.random()*.35,x=_jp.x+_jy.x*L*u,y=_jp.y+_jy.y*L*u,z=_jp.z+_jy.z*L*u,c=26+Math.random()*16,s=()=>(Math.random()-.5)*5;if(y>j.g+.5){if(Math.random()<.5)ptk(x,y,z,{sel:'garis',c:0xfff0c8,c1:0xff7a2a,v:[_jy.x*c+vx*.5+s(),_jy.y*c+s(),_jy.z*c+vz*.5+s()],d:2.6,t:.42,s:R_*.75,s1:R_*.15,a:.85});else if(!GFX.r)ptk(x,y,z,{sel:'asap',n:1,c:0x8f8c96,c1:0x55525c,v:[_jy.x*12+vx*.3,_jy.y*12,_jy.z*12+vz*.3],d:2,t:.95,s:R_*1.2,s1:R_*4.2,a:.15,vr:.8})}}});
  // cahaya di tanah dan debu yang tersapu keluar dari titik jatuh gas
  if(gn){gx/=gn;gz/=gn;const e=Math.max(0,1-gy/3.2)*Math.min(1,k);if(h<JTN&&e>.02){const s=o.K.h*(.3+.28*Math.min(1,gy))*(.96+.05*Math.sin(t*53)),q=efNormal(gx,gz,3);_jz.copy(q);_jx.set(1,0,0).addScaledVector(_jz,-_jz.x).normalize();_jk.crossVectors(_jz,_jx);const g=efTanah(gx,gz)+.3;_jm.makeBasis(_jx,_jk,_jz).scale(_jv.set(s,s,s)).setPosition(gx,Math.max(g,j.g+.2),gz);JHS.setMatrixAt(h,_jm);_jw.lerp(_jc.setHex(0xffa050),.35);JHC.setXYZW(h++,_jw.r,_jw.g,_jw.b,-e*.75)}
   if(!GFX.r&&Math.random()<dt*34*e*efSatu()){const a=Math.random()*6.283,c=Math.cos(a),s=Math.sin(a),v=15+Math.random()*14;ptk(gx+c*2,j.g+.7,gz+s*2,{sel:'asap',n:1,c:efWarna(gx,gz),v:[c*v,1.5+Math.random()*2.4,s*v],d:1.7,t:1.3,s:1.5,s1:6,a:.36*e,vr:.7})}
   if(e>.3&&Math.random()<dt*9)lampuFX(_jv.set(gx,j.g+3,gz),_jw.getHex(),24,.6*e,.25)}
 }}
 JTS.count=i;JHS.count=h;JTS.visible=i>0;JHS.visible=h>0;if(i)[JTS.instanceMatrix,JTA,JTC,JTB].forEach(q=>q.needsUpdate=true);if(h)[JHS.instanceMatrix,JHC].forEach(q=>q.needsUpdate=true)}
// robot yang dinaiki pemain
{const f=raksaTick;let x=0,y=0,z=0,V=[0,0,0];raksaTick=function(dt,t){f(dt,t);if(!RKA.on||!RKA.o||KKP.dalam)return;const p=pl.position,d=Math.max(dt,.001),k=Math.min(1,dt*9),v=[(p.x-x)/d,(p.y-y)/d,(p.z-z)/d],c=Math.hypot(...v)<130;V=V.map((q,i)=>q+((c?v[i]:0)-q)*k);x=p.x;y=p.y;z=p.z;
 const g=efTanah(x,z),ting=y-g,naik=RKA.tb.jet&&RKA.en>1||V[1]>4&&ting>1,burung=RKA.o.r.jenis==='elang',les=KDL.lesat>0;
 const daya=les?1.7:naik?1:ting>1.3?.5+(mkLari()&&RKA.jl>.3?.35:0):mkLari()&&RKA.jl>.3&&RKA.en>2?.8:burung?.26+RKA.jl*.22:0;RKA.o.jet_&&(RKA.o.jet_.kt=ting>1.3||naik?1:0);
 if(daya>0)jetRobot(RKA.o,daya,V[0],V[1],V[2],g)}}
// robot pemain lain
{const f=rpgAv;rpgAv=(a,dt,t,sp)=>{f(a,dt,t,sp);const o=a.rk;if(!o||!o.g.visible)return;const p=o.g.position,q=a.jp||p,d=Math.max(dt,.001),c=v=>Math.max(-45,Math.min(45,v/d)),v=[c(p.x-q.x),c(p.y-q.y),c(p.z-q.z)],k=Math.min(1,dt*6);a.jv=(a.jv||v).map((w,i)=>w+(v[i]-w)*k);a.jp=p.clone();const g=efTanah(p.x,p.z),u=p.y-g;if(u>1.3||a.jv[1]>3)jetRobot(o,a.jv[1]>3?1:.5,...a.jv,g)}}
{const f=R.render;R.render=function(s,c){if(s===scene&&c===cam&&!R.getRenderTarget())jetSusun();f.call(R,s,c)}}
