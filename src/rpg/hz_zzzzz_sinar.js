/* =====================================================================
   SINAR PENARIK RAKSA v2.49 — robot memancarkan cahaya dari pintu kokpit, pilot terangkat di dalamnya
   Jalur sinar = kurva Bezier P.J (4 titik, koordinat robot dalam meter) dari tanah ke pintu kokpit; u 0 di tanah, 1 di pintu.
   Titik kakinya dipilih supaya jalurnya tidak menyentuh lutut, tangan, moncong, atau paruh robot yang sedang berlutut.
   sinarBaru(rinci): rinci = adegan (inti terang dan cincin naik), tanpa rinci = robot terparkir (redup, dua gambar saja).
   ===================================================================== */
const SNJ={manusia:P=>[[-1.5,0,P.kz+6.6],[-1.5,P.ky*.5,P.kz+7.2],[-1,P.ky-3,P.kz+4],[0,P.ky-.9,P.kz+.3]],
 hewan:P=>[[0,0,P.kz+6.2],[0,P.ky*.95,P.kz+7],[0,P.ky+4.6,P.kz+4.4],[0,P.ky+.2,P.kz+.5]],
 elang:P=>[[0,0,P.kz+5.8],[0,P.ky*.8,P.kz+7],[0,P.ky+5,P.kz+4.6],[0,P.ky+.2,P.kz+.5]]};
const SNW={elang:0x62c4ff},snWarna=o=>SNW[o.id]||o.K.w[3];// mata ELANG merah; sinarnya memakai biru pendorongnya
const snTitik=(J,u,v)=>{const a=1-u,k=[a*a*a,3*a*a*u,3*a*u*u,u*u*u];v.set(0,0,0);for(let i=0;i<4;i++){v.x+=J[i][0]*k[i];v.y+=J[i][1]*k[i];v.z+=J[i][2]*k[i]}return v};
const snLebar=u=>.4+.95*Math.pow(1-u,1.3);
const SNG={},_sn1=new THREE.Vector3(),_sn2=new THREE.Vector3(),_sn3=new THREE.Vector3(),_sn4=new THREE.Vector3(),_snM=new THREE.Matrix4(),_snS=new THREE.Vector3();
// bidang tegak lurus jalur di titik u: _sn2 arah jalur, _sn3 dan _sn4 dua sumbu lingkarannya
const snBidang=(J,u)=>{snTitik(J,Math.min(1,u+.01),_sn2);snTitik(J,Math.max(0,u-.01),_sn1);_sn2.sub(_sn1).normalize();_sn3.set(1,0,0).addScaledVector(_sn2,-_sn2.x).normalize();_sn4.crossVectors(_sn2,_sn3);return snTitik(J,u,_sn1)};
function snPipa(J,id){const k=id+J.map(q=>q.map(v=>v.toFixed(1)).join()).join();if(SNG[k])return SNG[k];const N=36,M=24,G=[1,.36].map(f=>{const p=[],n=[],t=[],ix=[];let L=0;const _q=new THREE.Vector3();for(let i=0;i<=N;i++){const u=i/N,c=snBidang(J,u),r=snLebar(u)*f;if(i)L+=c.distanceTo(_q);_q.copy(c);const y=c.y-.8*Math.max(0,1-u*8);/* ujung bawah masuk ke tanah */
   for(let j=0;j<=M;j++){const a=j/M*6.2832,x=Math.cos(a),z=Math.sin(a),X=_sn3.x*x+_sn4.x*z,Y=_sn3.y*x+_sn4.y*z,Z=_sn3.z*x+_sn4.z*z;p.push(c.x+X*r,y+Y*r,c.z+Z*r);n.push(X,Y,Z);t.push(u,L,j/M);if(i<N&&j<M){const o=i*(M+1)+j;ix.push(o,o+M+1,o+1,o+1,o+M+1,o+M+2)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('sn',new THREE.Float32BufferAttribute(t,3));g.setIndex(ix);return g});return SNG[k]=G}
const snBahan=(inti)=>new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color()},o:{value:0},b:{value:0},t:{value:0},i:{value:inti}},
 vertexShader:'attribute vec3 sn;varying vec3 s,n,v;void main(){s=sn;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',
 fragmentShader:`uniform vec3 c;uniform float o,b,t,i;varying vec3 s,n,v;void main(){float d=abs(dot(normalize(n),normalize(v))),e=1.-b*1.12,m=smoothstep(e,e+.05,s.x),uj=m*(1.-smoothstep(e+.05,e+.16,s.x))*step(.001,b)*(1.-step(.999,b));
float g=smoothstep(.62,1.,.5+.5*sin(s.y*2.1-t*6.)),h=fract(s.z*3.+s.y*.13-t*.45),p=smoothstep(.07,0.,abs(h-.5)),q=smoothstep(.05,0.,abs(fract(s.z*2.-s.y*.09-t*.3)-.5));
float a=mix((.13+.2*g)*pow(d,1.2)+(p*.42+q*.22)*(.35+.65*d)+pow(1.-d,5.)*.16,(.34+.3*g)*pow(d,2.),i);a=clamp((a+uj*.7)*m*o*smoothstep(0.,.05,s.x),0.,1.);
gl_FragColor=vec4(mix(c,vec3(1.),clamp(i*.65+p*.35+uj*.6,0.,1.))*a,a*.6);}`}));
const snLantai=()=>new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color()},o:{value:0},t:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform vec3 c;uniform float o,t;varying vec2 q;float g(float r,float a,float w){return smoothstep(w,0.,abs(r-a));}void main(){float r=length(q),a=atan(q.y,q.x)/6.2832,k=0.;
k+=g(r,.93,.022)*step(.28,fract(a*4.+t*.12));k+=g(r,.8,.05)*step(.55,fract(a*36.-t*.2))*.75;k+=g(r,.66,.016);k+=g(r,.6,.03)*step(.7,fract(a*3.-t*.3));float p=1.-fract(t*.55);k+=g(r,p*.9,.06)*p*.8;k+=(1.-smoothstep(0.,.72,r))*.32;
k=clamp(k*o,0.,1.)*(1.-smoothstep(.96,1.,r));gl_FragColor=vec4(mix(c,vec3(1.),k*.35)*k,k*.75);}`}));
const SNC={};// bentuk bersama: cincin dan lantai
function sinarBaru(rinci){SNC.l=SNC.l||awet(new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2));SNC.c=SNC.c||awet(new THREE.TorusGeometry(1,.022,6,40));
 const g=new THREE.Group(),p=new THREE.Mesh(SNC.l,snBahan(0)),f=new THREE.Mesh(SNC.l,snLantai()),l=glowS(0xffffff,3.4,.5),S={g,l,f,p,i:null,r:null,J:null,w:-1};f.scale.setScalar(2.1);g.add(p,f,l);
 if(rinci){S.i=new THREE.Mesh(SNC.l,snBahan(1));S.r=new THREE.InstancedMesh(SNC.c,new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,fog:false}),7);g.add(S.i,S.r)}
 g.traverse(m=>{m.userData.nc=true;m.castShadow=false;m.frustumCulled=false});p.renderOrder=6;g.visible=false;scene.add(g);
 // dipasang mengikuti robot o dengan pintu P
 S.pasang=(o,P)=>{g.position.copy(o.g.position);g.rotation.y=o.g.rotation.y;S.J=P.J;const G=snPipa(P.J,o.id);p.geometry=G[0];if(S.i)S.i.geometry=G[1];f.position.set(P.J[0][0],(P.gf||0)+.17,P.J[0][2]);l.position.set(P.J[3][0],P.J[3][1],P.J[3][2]+.25);
  const w=snWarna(o);if(S.w!==w){S.w=w;[p,f,S.i].forEach(m=>m&&m.material.uniforms.c.value.setHex(w));l.material.color.setHex(w);if(S.r)S.r.material.color.setHex(w).lerp(_efc.setHex(0xffffff),.55)}};
 // o kuat sinar, b terbuka 0..1 dari pintu ke tanah, k kuat lingkaran tanah, a kuat lampu pintu, ar 1 naik / -1 turun
 S.atur=(t,O,b=1,k=O,a=O,ar=1)=>{g.visible=true;const T=(t*ar)%600;[p,S.i].forEach(m=>{if(!m)return;m.visible=O*b>.01;const u=m.material.uniforms;u.o.value=O;u.b.value=b;u.t.value=T});f.visible=k>.01;f.material.uniforms.o.value=k;f.material.uniforms.t.value=t%600;l.visible=a>.01;l.material.opacity=Math.min(1,a*.85);l.scale.setScalar(2.6+1.6*a);
  if(S.r){S.r.visible=O*b>.05;S.r.material.opacity=Math.min(.75,O*.75);for(let i=0;i<7;i++){const u=(((t*ar*.22+i/7)%1)+1)%1,c=snBidang(S.J,u),r=u<1-b*1.1?0:snLebar(u)*1.06*Math.min(1,u*9,(1-u)*7);_snM.makeBasis(_sn3,_sn4,_sn2).scale(_snS.set(r,r,r)).setPosition(c);S.r.setMatrixAt(i,_snM)}S.r.instanceMatrix.needsUpdate=true}};
 return S}
// butir cahaya dan debu yang ikut tersedot; n banyaknya per detik
function snButir(o,J,dt,n,ar=1){let N=n*dt*(GFX.r?.35:1);const w=snWarna(o),r=o.g.rotation.y,s=Math.sin(r),c=Math.cos(r);for(;N>0;N--){if(N<1&&Math.random()>N)break;const u=Math.pow(Math.random(),1.5)*.86,a=Math.random()*6.283,q=snLebar(u)*(.3+.65*Math.random()),p=snBidang(J,u);const x=p.x+(_sn3.x*Math.cos(a)+_sn4.x*Math.sin(a))*q,y=p.y+(_sn3.y*Math.cos(a)+_sn4.y*Math.sin(a))*q,z=p.z+(_sn3.z*Math.cos(a)+_sn4.z*Math.sin(a))*q,V=(3+Math.random()*4)*ar;adW(o,x,Math.max(.1,y),z,_p1);
  ptk(_p1.x,_p1.y,_p1.z,{sel:Math.random()<.6?'garis':'lembut',c:0xffffff,c1:w,v:[(_sn2.x*c+_sn2.z*s)*V,_sn2.y*V,(-_sn2.x*s+_sn2.z*c)*V],t:.55+Math.random()*.4,s:.2+Math.random()*.16,s1:.04,a:.9})}}
function snDebu(o,J,gf,dt,n){if(GFX.r)n*=.3;if(Math.random()>n*dt)return;const a=Math.random()*6.283,R_=1.5+Math.random()*1.2;adW(o,J[0][0]+Math.cos(a)*R_,gf+.15,J[0][2]+Math.sin(a)*R_,_p1);adW(o,J[0][0],gf+1.4,J[0][2],_p2).sub(_p1);ptk(_p1.x,_p1.y,_p1.z,{sel:'asap',n:1,c:0xd6d4dc,c1:0x9a98a6,v:[_p2.x*.9+_p2.z*.7,1.1,_p2.z*.9-_p2.x*.7],t:1.2,s:.35,s1:1.1,a:.3,vr:.6})}
// pilot melayang: badan lemas, lengan terbuka, satu lutut menekuk; k 0..1
function poseMelayang(k,t){if(k<=.01)return;const p=pl.position,r=pl.rotation.y,S=pl.scale.x/(KKP.skA||1),{AD}=DIRI,c=Math.cos(r),s=Math.sin(r),q=(v,x,y,z)=>v.set(x*c+z*s,y,-x*s+z*c),g=Math.sin(t*2.2)*.06;
 if(AD&&AD.m.visible){pl.updateMatrixWorld(true);const kn=q(new THREE.Vector3(),-1,0,0);boneRot(tulang(AD,'spine_01'),kn,-.1*k);boneRot(tulang(AD,'head'),kn,-.24*k);boneRot(tulang(AD,'thigh_l'),kn,(-.62+g)*-k);boneRot(tulang(AD,'calf_l'),kn,-.95*-k);boneRot(tulang(AD,'thigh_r'),kn,(.1-g)*k);boneRot(tulang(AD,'calf_r'),kn,.3*k);pl.updateMatrixWorld(true);
  [['l',1],['r',-1]].forEach(([n,e])=>{const h=tulang(AD,'hand_'+n);if(!h)return;_k3.setFromMatrixPosition(h.matrixWorld);q(_k1,e*.62*S,(1.18+g*1.4*e+.1)*S,.16*S).add(p);_k1.lerp(_k3,1-k);jangkau(AD,n,_k1,q(_k2,e*.4,-1,-.3))})}
 else{const L=DIRI.bd.userData.limbs||[];if(L[0])L[0].rotation.x=(-.6+g)*k;if(L[1])L[1].rotation.x=(.25-g)*k;[2,3].forEach(i=>{if(L[i])L[i].rotation.x=(-1.5+g*(i-2.5)*2)*k});KKP.ps=true}}
