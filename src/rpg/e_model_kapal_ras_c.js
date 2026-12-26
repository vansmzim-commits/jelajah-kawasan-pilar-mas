/* =====================================================================
   KAPAL INDUK SEMUA RAS v2.103, bagian C: geladak dari dekat.
     ksDekM(S)   bahan lantai. Coraknya (S.motif) dihitung di bahan, jadi tetap tajam sedekat apa pun; catnya dari ksCatT yang ditajamkan, cahayanya dari ksTerangT
     ksCatT      letak cat: merah = warna d, hijau = warna a, biru = warna e (menyala)
     ksTerangT   cahaya lampu yang jatuh ke lantai, digambar kecil lalu dihaluskan
     ksHias(S)   letak lampu tiang dan muatan, sudah menghindari meriam, rudal, pesawat, dan jalur tengah; dipakai gambar dan peta halangan
     ksHiasG     bentuknya menurut gaya bangsa (S.g). Tiang selalu lebih rendah dari laras meriam
   ===================================================================== */
const KSPD=[50,8,-34,-76];// landasan robot
const ksHias=S=>S.H||(S.H=(()=>{const T=ksTata(S),L=z=>ksLb(S,z),H={lampu:[],muat:[]},ada=[...T.meriam.map(q=>[q[0],q[1],7.6]),...T.kecil.map(q=>[q[0],q[1],3.6]),...T.rudal.map(q=>[q[0],q[1],5]),...T.jet.map(q=>[q[0],q[1],6.4]),...S.awak.map(q=>[q[q.length-3],q[q.length-2],2])],lega=(x,z,r)=>ada.every(([a,b,d])=>Math.hypot(a-x,b-z)>d+r);
 [-1,1].forEach(s=>{for(let z=-88,i=0;z<=94;z+=2){const x=s*16.2;if(L(z)<21.5||!lega(x,z,.6))continue;H.lampu.push([x,z,s]);ada.push([x,z,1]);z+=14}});
 const r=ACAK(S.id.charCodeAt(1)*13+5);[-1,1].forEach(s=>{for(let z=-94;z<=98;z+=2){const x=s*(L(z)-3.4);if(!lega(x,z,2.1))continue;H.muat.push([x,z,r()*6.3,H.muat.length%4]);ada.push([x,z,2.2]);z+=9}});return H})());

/* ---------- cat dan cahaya ---------- */
const ksKanvas=(S,H,f)=>cv(H/3,H,(g,w,h)=>{const K=h/300;f(g,w,h,K,x=>(x+50)*K,z=>h-(z+150)*K)});
const ksCatT=S=>gget('kscatT'+S.id,()=>{const t=ksKanvas(S,HEMAT?1024:GFX.r?1536:3072,(g,w,h,K,X,Y)=>{const D='#f00',A='#0f0',E='#00f',q=(x,z,a,b,f)=>{g.fillStyle=f;g.fillRect(X(x),Y(z+b),a*K,b*K)},cincin=(x,z,r,l,c)=>{g.strokeStyle=c;g.lineWidth=l*K;g.beginPath();g.arc(X(x),Y(z),r*K,0,7);g.stroke()},tulis=(s,x,z,b,f,sk=1)=>{g.save();g.translate(X(x),Y(z));g.scale(-sk,1);/* dilihat dari buritan ke haluan, +x di kiri */g.fillStyle=f;g.font=`900 ${b*K}px "Arial Black",Nunito,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,0);g.restore()};
  g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';
  const tepi=(d,l,c)=>[-1,1].forEach(s=>{g.strokeStyle=c;g.lineWidth=l*K;g.beginPath();for(let z=-144;z<=147;z+=2)g.lineTo(X(s*(ksLb(S,z)-d)),Y(z));g.stroke()});tepi(1.2,1.4,D);tepi(2.45,.36,E);tepi(3.1,.34,A);
  // ukiran tepi menurut gaya bangsa
  for(let z=-140,i=0;z<142;z+=4.2,i++)[-1,1].forEach(s=>{const x=s*(ksLb(S,z)-4.6),c=i%2?D:A;g.fillStyle=g.strokeStyle=c;g.lineWidth=.3*K;g.beginPath();if(S.g==='organik'){g.arc(X(x),Y(z),1.25*K,0,3.15,false);g.stroke();g.beginPath();g.arc(X(x),Y(z-.55),.42*K,0,7);g.fill()}else if(S.g==='kristal'){g.moveTo(X(x-1.2),Y(z));g.lineTo(X(x),Y(z+1.7));g.lineTo(X(x+1.2),Y(z));g.lineTo(X(x),Y(z-1.7));g.closePath();i%2?g.fill():g.stroke()}else if(S.g==='kayu'){for(const[a,b]of[[.62,.62],[-.62,.62],[.62,-.62],[-.62,-.62]]){g.beginPath();g.ellipse(X(x+a),Y(z+b),.78*K,.4*K,a*b>0?-.785:.785,0,7);i%2?g.fill():g.stroke()}}else if(S.g==='batu'){g.moveTo(X(x-1.3),Y(z-1.3));g.lineTo(X(x+1.3),Y(z-1.3));g.lineTo(X(x),Y(z+1.4));g.closePath();i%2?g.fill():g.stroke()}else{g.moveTo(X(x-1.2),Y(z-1.4));g.lineTo(X(x),Y(z));g.lineTo(X(x+1.2),Y(z-1.4));g.moveTo(X(x-1.2),Y(z));g.lineTo(X(x),Y(z+1.4));g.lineTo(X(x+1.2),Y(z));g.stroke()}});
  // jalur pacu
  [-1,1].forEach(s=>{q(s*13-.3,-94,.6,192,D);q(s*14.2-.14,-94,.28,192,A)});for(let z=-94;z<98;z+=10)if(KSPD.every(p=>Math.abs(z+3-p)>12))q(-.35,z,.7,6,A);
  // landasan robot: cincin, bunga khas bangsa, nomor
  const n={organik:8,kristal:6,kayu:8,batu:5,baja:4}[S.g]||8;KSPD.forEach((z,i)=>{cincin(0,z,11.4,.8,D);cincin(0,z,10.2,.3,E);cincin(0,z,4,.34,A);cincin(0,z,3.2,.18,E);
   for(let k=0;k<n;k++){g.save();g.translate(X(0),Y(z));g.rotate(k/n*Math.PI*2);g.scale(K,K);g.strokeStyle=k%2&&n>5?A:D;g.fillStyle=g.strokeStyle;g.lineWidth=.34;g.beginPath();if(S.g==='kristal'){g.moveTo(0,-4.5);g.lineTo(1.7,-6.6);g.lineTo(0,-9.5);g.lineTo(-1.7,-6.6);g.closePath();g.moveTo(0,-4.5);g.lineTo(0,-9.5)}else if(S.g==='baja'){for(let j=0;j<3;j++){g.moveTo(-1.8,-5.2-j*1.4);g.lineTo(0,-6.4-j*1.4);g.lineTo(1.8,-5.2-j*1.4)}}else if(S.g==='batu'){g.moveTo(-2,-5);g.lineTo(2,-5);g.lineTo(0,-9.2);g.closePath()}else{g.moveTo(0,-4.5);g.bezierCurveTo(2.7,-6,2,-8.4,0,-9.6);g.bezierCurveTo(-2,-8.4,-2.7,-6,0,-4.5);g.moveTo(0,-5.4);g.lineTo(0,-8.4)}g.stroke();g.beginPath();g.arc(0,-7,.3,0,7);g.fill();g.restore()}
   for(let k=0;k<48;k++){const a=k*Math.PI/24;g.strokeStyle=k%4?E:A;g.lineWidth=.2*K;g.beginPath();g.moveTo(X(Math.sin(a)*10.45),Y(z+Math.cos(a)*10.45));g.lineTo(X(Math.sin(a)*10.95),Y(z+Math.cos(a)*10.95));g.stroke()}tulis('R'+(i+1),9.7,z-12.6,3.4,A)});
  tulis(S.kode,0,79,6.6,A);
  // alas meriam: garis bahaya putus-putus
  ksTata(S).meriam.forEach(([x,z])=>{g.setLineDash([1.6*K,1.2*K]);cincin(x,z,6.9,.55,D);g.setLineDash([]);cincin(x,z,7.5,.16,A)});ksTata(S).kecil.forEach(([x,z])=>cincin(x,z,2.9,.24,A));ksTata(S).jet.forEach(([x,z,a])=>{g.save();g.translate(X(x),Y(z));g.rotate(a);g.scale(K,K);g.strokeStyle=A;g.lineWidth=.3;[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([u,v])=>{g.beginPath();g.moveTo(u*5.6,v*4.6);g.lineTo(u*5.6,v*7);g.lineTo(u*3.4,v*7);g.stroke()});g.restore()});
  // jalan ke anjungan kemudi
  for(let i=0;i<4;i++){g.fillStyle=E;g.beginPath();const z=90+i*3.6;g.moveTo(X(-2),Y(z));g.lineTo(X(0),Y(z+2));g.lineTo(X(2),Y(z));g.lineTo(X(0),Y(z+.9));g.fill()}});t.anisotropy=GFX.r?4:16;return t});
const ksTerangT=S=>gget('ksterT'+S.id,()=>{const p=S.p,t=ksKanvas(S,768,(g,w,h,K,X,Y)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';const s=(x,z,r,c,k)=>{const q=ksC(c),G=g.createRadialGradient(X(x),Y(z),0,X(x),Y(z),r*K);[[0,1],[.18,.72],[.45,.27],[.75,.07],[1,0]].forEach(([u,a])=>G.addColorStop(u,`rgb(${q.map(v=>Math.min(255,(v*.72+.28)*a*k*255)|0).join()})`));g.fillStyle=G;g.fillRect(X(x-r),Y(z+r),r*2*K,r*2*K)};
  ksHias(S).lampu.forEach(([x,z],i)=>s(x,z,13,i%2?p.f:p.e,.8));S.T.meriam.forEach(([x,z])=>s(x,z,9.5,p.e,.42));KSPD.forEach(z=>s(0,z,14,p.e,.3));s(0,KSK.z+1,11,p.f,.75);s(0,-94,17,p.f,.6);for(let z=-140;z<146;z+=7)[-1,1].forEach(a=>s(a*(ksLb(S,z)-1),z,5,p.e,.25))});t.anisotropy=2;return t});

/* ---------- lantai ---------- */
const KSLT={// m = (nada petak 0..1, tinggi, celah gelap, urat menyala); q dalam meter; f = lebar satu titik layar
 pelat:`vec2 u=q/vec2(6.,4.);u.x+=.5*mod(floor(u.y),2.);vec2 i=floor(u),a=(.5-abs(fract(u)-.5))*vec2(6.,4.);m.x=ksH(i);m.z=max(ksG(a.x,.025,f.x),ksG(a.y,.025,f.y));m.y=smoothstep(0.,.06,min(a.x,a.y));
vec2 b=abs(a-.32);float bl=length(b),pk=ksG(bl,.07,px);m.y+=pk*.7*dk;m.z=max(m.z,(ksG(abs(bl-.09),.012,px))*dk*.8);vec2 d=(fract(q/.42+vec2(0.,.5*mod(floor(q.x/.42),2.)))-.5)*.42;float s=mod(floor(q.x/.42)+floor(q.y/.42),2.)*2.-1.;d=vec2(d.x+d.y*s,d.x-d.y*s)*.7071;m.y+=ksG(length(d*vec2(.36,1.)),.022,px)*.42*dk*step(.6,min(a.x,a.y));`,
 papan:`float w=.62,k=floor(q.x/w),o=ksH(vec2(k,3.))*9.,l=5.4+2.*ksH(vec2(k,7.)),z=(q.y+o)/l;vec2 i=vec2(k,floor(z)),a=vec2(.5-abs(fract(q.x/w)-.5),.5-abs(fract(z)-.5))*vec2(w,l);m.x=ksH(i);m.z=max(ksG(a.x,.012,f.x),ksG(a.y,.014,f.y));m.y=smoothstep(0.,.035,min(a.x,a.y));
float se=texture2D(uD,vec2(q.x*1.7+m.x*7.,q.y*.045+m.x)).g,sr=texture2D(uD,vec2(q.x*5.,q.y*.11+m.x*3.)).r;m.y-=(se*.5+sr*.22)*.5*dj;m.x=clamp(m.x+(se-.5)*.75*dj,0.,1.);vec2 b=vec2(abs(a.x-.12),a.y-.14);float pk=ksG(length(b),.024,px)*dk;m.z=max(m.z,pk*.75);`,
 batu:`vec2 u=q/vec2(2.9,1.9);u.x+=.5*mod(floor(u.y),2.)+.22*ksH(vec2(floor(u.y),1.));vec2 i=floor(u),a=(.5-abs(fract(u)-.5))*vec2(2.9,1.9);float ge=(texture2D(uD,q*.31).g-.5)*.12*dj,e=min(a.x,a.y)+ge;m.x=ksH(i);m.z=ksG(e,.045,min(max(f.x,f.y),.5));m.y=smoothstep(.02,.2,e)*(.8+.5*texture2D(uD,q*.47+m.x).g)-.18*texture2D(uD,q*2.1).r*dk;`,
 sisik:`vec2 c=vec2(1.7,1.15);float n=floor(q.y/c.y),bd=9.;vec2 id=vec2(0.);float ti=0.;for(int j=0;j<4;j++){float r=n+float(j)-1.;vec2 g=vec2((floor(q.x/c.x-.5*mod(r,2.)+.5)+.5*mod(r,2.))*c.x,r*c.y);float d=length((q-g)*vec2(1.,.82));if(d<1.12){bd=1.12-d;id=vec2(floor(g.x*3.),r);ti=(q.y-g.y);break;}}m.x=ksH(id);m.z=ksG(bd,.03,px);m.y=smoothstep(0.,.12,bd)*(.7-ti*.22)+.25*ksG(abs(q.x-floor(id.x)/3.),.05,px)*dk;`,
 gelombang:`float y=q.y+.75*sin(q.x*.42)+.22*sin(q.x*1.13+1.),k=floor(y/1.15),a=(.5-abs(fract(y/1.15)-.5))*1.15,x=q.x+ksH(vec2(k,2.))*8.,l=3.6,b=(.5-abs(fract(x/l)-.5))*l;m.x=ksH(vec2(k,floor(x/l)));m.z=max(ksG(a,.022,max(f.x*.4,f.y)),ksG(b,.02,f.x));m.y=smoothstep(0.,.16,a)*smoothstep(0.,.1,b);float ur=sin((y+texture2D(uD,q*.09).g*1.6)*21.);m.y+=ur*.07*dk;m.w=ksG(abs(fract(k/5.)-.1)*5.+max(0.,abs(a-.3)-.02)*30.,.45,.3)*.55*dj;`,
 kristal:`vec2 u=q/3.4,i=floor(u),l=fract(u)-.5,g=vec2(ksH(i),ksH(i+9.))*.5-.25,v=l-g;vec2 al=abs(l);float e=(.5-max(al.x,al.y))*3.4,s=al.x>al.y?(l.x>0.?0.:1.):(l.y>0.?2.:3.);
vec2 ds=normalize(vec2(.5,.5)*sign(l)-g);float rz=abs(v.x*ds.y-v.y*ds.x)*3.4;s=dot(v,vec2(-ds.y,ds.x))>0.?s:s+4.;m.x=ksH(i*3.+s);m.z=max(ksG(e,.025,px),ksG(rz,.012,px)*.7);m.y=smoothstep(0.,.1,min(e,rz));m.w=ksG(e,.05,px+.03)*step(.55,ksH(i+4.))*dj;`,
 es:`vec2 u=q/3.1+(texture2D(uD,q*.023).gb-.5)*.7,i=floor(u),l=fract(u);float d1=9.,d2=9.;vec2 id=i;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),o=vec2(ksH(i+g),ksH(i+g+17.));float d=length(g+o*.86+.07-l);if(d<d1){d2=d1;d1=d;id=i+g;}else if(d<d2)d2=d;}
float e=(d2-d1)*1.5;m.x=ksH(id);m.z=ksG(e,.03,px)*.7;m.y=smoothstep(0.,.22,e)*.9+.2*texture2D(uD,q*.6).g;m.w=ksG(e,.05,.12+px)*.55*dj;m.x=clamp(m.x+.5*(texture2D(uD,q*.13).g-.5),0.,1.);`};
const ksDekM=S=>gget('ksdekM'+S.id,()=>{const mt=KSLT[S.motif]?S.motif:'pelat',p=S.p,r=!!GFX.r,v=c=>new THREE.Color(c).convertSRGBToLinear?new THREE.Color(...ksC(c)):0,H=HEMAT?1024:r?1536:3072,m=new THREE.MeshPhongMaterial({fog:false,map:ksCatT(S),specular:0x262c33,shininess:34}),kl={gelombang:.42,kristal:.55,es:.6,pelat:.4,papan:.22,sisik:.36,batu:.12}[mt];
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:{value:ksTerangT(S)},wB:{value:v(S.dek||0x3a424c)},wD:{value:v(p.d)},wA:{value:v(p.a)},wE:{value:v(p.e)}});
  s.fragmentShader=`uniform sampler2D uT;uniform vec3 wB,wD,wA,wE;
float ksH(vec2 i){return fract(sin(dot(i,vec2(12.98,78.23)))*4375.5);}
float ksG(float d,float w,float f){return (1.-smoothstep(w,w+f+.004,d))*min(1.,(w*2.+.03)/(f+.0001)+.12);}
`+s.fragmentShader.replace('#include <map_fragment>','').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
vec2 q=kS.xz,f=fwidth(q);float px=max(f.x,f.y),pn=min(f.x,f.y)*.5+px*.5,dj=1.-smoothstep(.25,1.6,pn),dk=1.-smoothstep(.015,.1,pn);px=pn;vec4 m=vec4(.5,0.,0.,0.);
{${KSLT[mt]}}
float bs=texture2D(uD,q*.017).b,bg=texture2D(uD,q*.21).g,bh=texture2D(uD,q*1.9).r;
vec3 dr=wB*1.18*(.80+.42*mix(.5,m.x,.35+.65*dj))*(.86+.28*bs);dr*=1.-.62*m.z;dr*=1.+(bh-.5)*.16*dk;
// aus dan jejak kaki di jalur tengah, noda di sana-sini
float jl=1.-smoothstep(7.,14.,abs(q.x));dr*=1.-.16*jl*smoothstep(.35,.7,texture2D(uD,vec2(q.x*.12,q.y*.018)).g);dr*=1.-.34*smoothstep(.66,.88,bg*.6+bs*.4);
{float pd=min(min(abs(q.y-50.),abs(q.y-8.)),min(abs(q.y+34.),abs(q.y+76.)));dr*=1.-.3*(1.-smoothstep(11.,11.5,length(vec2(q.x,pd))));}
vec3 ct=texture2D(map,vUv).rgb;float tj=clamp(px*${(H/300*.42).toFixed(2)},.04,.5);vec3 cm=smoothstep(.5-tj,.5+tj,ct);cm*=1.-.55*smoothstep(.6,.85,bg*.55+bh*.3+bs*.2)*mix(.4,1.,dk);cm*=1.-.5*m.z;
vec3 wa=wA*.62+.05,wd=wD*.8;dr=mix(dr,wd,cm.r);dr=mix(dr,wa,cm.g*.9);dr=mix(dr,wE*.25,cm.b);diffuseColor.rgb=dr;
${r?'':`{float tg=(m.y*.03+bh*.0025*dk)*dj;vec3 P=-vViewPosition,sx=dFdx(P),sy=dFdy(P),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(clamp(dFdx(tg),-pn*.8,pn*.8)*r1+clamp(dFdy(tg),-pn*.8,pn*.8)*r2);vec3 n2=normalize(abs(dt)*normal-gr);normal=normalize(mix(normal,n2,.85*dk+.15*dj));}`}
vec3 th=texture2D(uT,vUv).rgb;totalEmissiveRadiance+=(dr*2.1+.018)*th+wE*(cm.b*.62+m.w*.34*(.35+th.g+th.b))+dr*.13;
kF=.03+.05*${kl.toFixed(2)}+.03*cm.g;kG=clamp(${kl.toFixed(2)}+.25*(m.x-.5)-.3*m.z+.15*bs,.04,.9);`)};
 m.customProgramCacheKey=()=>'ksdek-'+mt+(r?'r':'');return kiPantul(m)});

/* ---------- lampu tiang: tinggi 3,4 m ---------- */
function ksLampuG(R,S,hm){const p=S.p,g=S.g;ksHias(S).lampu.forEach(([x,z,s],i)=>R.di([x,20,z],[0,s>0?Math.PI/2:-Math.PI/2,0],1,q=>{const e=i%2?p.f:p.e,n=hm?8:14;// +z setempat menghadap keluar, lampu condong ke jalur (−z)
 if(g==='organik'){q.ta(gget('kslpo'+n,()=>bubut(rapat([[.62,0],[.5,.16],[.24,.42],[.13,.8]],.12),n)),p.d);q.ta(tabung([[0,.2,0,.17],[0,1.6,.14,.12],[0,2.7,0,.1],[0,3.2,-.5,.08],[0,3,-.95,.05]],hm?10:18,hm?6:9),p.b);if(!hm)for(let k=0;k<4;k++)q.ta(tabung([[0,.35+k*.5,.05,.05],[.24*(k%2?1:-1),.62+k*.5,.12,.035],[.36*(k%2?1:-1),.98+k*.5,.02,.008]],7,5),p.d);q.ta(gget('kslpk'+n,()=>bubut(rapat([[.06,.36],[.3,.26],[.46,-.02],[.42,-.16]],.1),n)),p.a,[0,2.72,-.96]);q.ta(sphG(.27,12,9),e,[0,2.6,-.96],[0,0,0],1,{g:1})}
 else if(g==='kristal'){q.ta(cylG(.6,.78,.26,6),p.d,[0,.13,0]);q.ta(kristal,warnaKristal(p.b,e,.5,1),[0,.1,0],[0,0,0],[.34,2.05,.34]);for(let k=0;k<(hm?3:5);k++){const a=k*1.257+.4;q.ta(kristal,warnaKristal(p.a,e,.15,.9),[Math.sin(a)*.34,.12,Math.cos(a)*.34],[Math.cos(a)*.42,a,-Math.sin(a)*.42],[.17,.62+k%3*.24,.17])}if(!hm)ksCincin(q,[0,2.1,0],.46,.035,p.d)}
 else if(g==='kayu'){q.ta(pelat(1,.3,1,.08),p.d,[0,.15,0]);q.ta(tabung([[0,.2,.1,.14],[0,2.2,.12,.11],[0,3.2,-.12,.09],[0,3.36,-.7,.07],[0,3.2,-1.05,.05]],hm?10:16,hm?6:8),p.b);if(!hm){[.7,1.3,1.9].forEach(y=>ksCincin(q,[0,y,.1],.15,.035,p.d));q.ta(tabung([[0,2.4,.1,.045],[0,2.75,-.3,.045],[0,3.24,-.6,.03]],8,5),p.d)}q.ta(cylG(.02,.02,.26,5),p.c,[0,3.06,-1.02]);q.ta(cylG(.1,.36,.2,hm?6:8),p.d,[0,2.88,-1.02]);q.ta(cylG(.27,.24,.52,hm?6:8),e,[0,2.52,-1.02],[0,0,0],1,{g:1});q.ta(cylG(.3,.2,.12,hm?6:8),p.d,[0,2.2,-1.02]);if(!hm)for(let k=0;k<8;k++){const a=k*.785;q.ta(krKotak(.035,.54,.035),p.c,[Math.sin(a)*.275,2.52,-1.02+Math.cos(a)*.275],[0,a,0])}}
 else if(g==='batu'){const b=gget('ksico',()=>new THREE.IcosahedronGeometry(1,1));[[.72,.3,.95],[.54,.86,.7],[.42,1.36,.6],[.34,1.8,.55]].forEach(([s_,y,k],j)=>q.ta(b,j%2?p.b:p.a,[j%2*.06,y,0],[j,j*2,0],[s_,s_*k*.72,s_]));q.ta(gget('kslpm'+n,()=>bubut(rapat([[.12,0],[.36,.08],[.52,.3],[.5,.42],[.4,.34]],.1),n)),p.d,[0,2,0]);q.ta(sphG(.32,10,8),e,[0,2.42,0],[0,0,0],[1,.85,1],{g:1});if(!hm)for(let k=0;k<4;k++)q.ta(gget('kslap',()=>new THREE.ConeGeometry(.12,.5,6)),e,[Math.sin(k*1.57)*.16,2.7+k%2*.12,Math.cos(k*1.57)*.16],[0,k,0],1,{g:1})}
 else{q.ta(pelat(.95,.24,.95,.06),p.d,[0,.12,0]);if(!hm)[-1,1].forEach(a=>[-1,1].forEach(b=>q.ta(cylG(.055,.055,.07,6),p.b,[a*.34,.27,b*.34])));q.ta(cylG(.09,.15,2.9,n),p.a,[0,1.6,0]);if(!hm)[.55,.75,2.7].forEach(y=>q.ta(cylG(.17,.17,.09,n),p.d,[0,y,0]));q.ta(krKotak(.12,.12,1.2),p.b,[0,3.1,-.35],[-.12,0,0]);q.ta(pelat(.62,.18,.9,.05),p.b,[0,3.12,-.85]);q.ta(krKotak(.48,.05,.74),e,[0,3.01,-.85],[0,0,0],1,{g:1});if(!hm){q.ta(krKotak(.3,.46,.2),p.d,[0,1.25,-.17]);q.ta(krKotak(.12,.08,.02),e,[0,1.34,-.28],[0,0,0],1,{g:1})}}}))}

/* ---------- muatan khas di tepi geladak; dikerjakan sedikit-sedikit dan hanya digambar dari dekat ---------- */
const ksTong=(h=1)=>gget('kstong'+h,()=>bubut(rapat([[0,0],[.42,0],[.5,.2],[.56,.5],[.5,.8],[.42,1],[.36,1],[.36,.94],[0,.94]].map(([a,b])=>[a,b*h]),.12),16));
function ksPeti(q,x,y,z,a,b,c,w,d,e,ry=0){q.di([x,y,z],[0,ry,0],1,k=>{k.ta(pelat(a,b,c,.05),w,[0,b/2,0]);[-1,1].forEach(s=>{k.ta(krKotak(.09,b+.03,c+.04),d,[s*a*.32,b/2,0]);k.ta(krKotak(a+.04,.09,.09),d,[0,b*.5+s*(b*.5-.05),c/2]);k.ta(krKotak(a+.04,.09,.09),d,[0,b*.5+s*(b*.5-.05),-c/2])});k.ta(krKotak(.2,.14,.05),e,[0,b*.62,c/2+.03],[0,0,0],1,{g:.9})})}
function ksMuatG(R,S){const p=S.p,g=S.g;ksHias(S).muat.forEach(([x,z,a,j],i)=>krNanti(R,D=>{const r=krAcak(911+i*37+S.id.length);D.di([x,20,z],[0,a,0],1,q=>{
 if(j===0){// peti bertumpuk
  ksPeti(q,-.62,0,0,1.5,1.1,1.2,p.a,p.d,p.e,.06);ksPeti(q,.86,0,-.1,1.1,.86,1.1,p.b,p.d,p.f,-.12);ksPeti(q,-.4,1.1,.05,1,.76,.9,p.b,p.d,p.e,.3)}
 else if(j===1){// tong, guci, atau tabung
  for(let k=0;k<5;k++){const X=(k%3-1)*1.05,Z=(k>2?1:0)*.96-.4,h=g==='baja'?1.5:1.15;if(g==='organik'){q.ta(gget('ksguci',()=>bubut(rapat([[0,0],[.3,.02],[.52,.4],[.5,.8],[.28,1.1],[.22,1.24],[.32,1.36],[.24,1.34],[0,1.2]],.1),18)),(X_,Y)=>Math.abs(Y-.62)<.09?ksC(p.d):Y>1.1?ksC(p.d):ksC(k%2?p.a:p.b),[X,0,Z],[0,k,0]);if(k%2)q.ta(sphG(.17,10,8),p.e,[X,1.34,Z],[0,0,0],1,{g:.9})}
   else if(g==='kristal'){q.ta(cylG(.5,.42,.5,6),p.d,[X,.25,Z]);for(let u=0;u<4;u++)q.ta(kristal,warnaKristal(u%2?p.a:p.b,u%2?p.e:p.f,.1,.8),[X+Math.sin(u*1.6)*.2,.4,Z+Math.cos(u*1.6)*.2],[Math.cos(u*1.6)*.3,u,-Math.sin(u*1.6)*.3],[.14,.4+r()*.35,.14])}
   else{q.ta(ksTong(h),(X_,Y)=>{const u=Y/h;return Math.abs(u-.22)<.05||Math.abs(u-.78)<.05?ksC(p.d):u>.93?ksC(p.c):ksC(k%2?p.a:p.b)},[X,0,Z],[0,k,0]);if(g==='baja'){q.ta(cylG(.1,.1,.2,8),p.d,[X,h+.05,Z]);q.ta(krKotak(.3,.06,.06),p.f,[X,h+.15,Z],[0,k,0],1,{g:.6})}}}
  }
 else if(j===2){// gulungan tali atau selang, ember, dan peti kecil
  for(let k=0;k<4;k++)q.ta(TRS(.62-k%2*.05,.085,7,26),p.d,[-.6,.09+k*.15,0],[Math.PI/2,0,k]);q.ta(tabung([[-.02,.08,.1,.075],[.5,.075,.9,.075],[1.2,.075,.7,.075],[1.5,.075,1.25,.075]],14,6),p.d);ksPeti(q,.95,0,-.5,1,.7,.8,p.b,p.d,p.e,.2);q.ta(gget('ksember',()=>bubut([[0,.03],[.26,0],[.36,.5],[.4,.52],[.4,.58],[.33,.56],[.24,.08],[0,.1]],16)),p.a,[.8,.7,-.5]);q.ta(TRS(.33,.02,5,16),p.d,[.8,1.24,-.5],[.5,0,0])}
 else{// bangku awak, meja kecil berlampu, dan barang khas
  q.ta(pelat(2.3,.12,.6,.04),p.b,[-.2,.55,.55]);[-1,1].forEach(s=>q.ta(pelat(.14,.55,.5,.03),p.d,[-.2+s*.9,.27,.55]));q.ta(cylG(.5,.5,.08,18),p.a,[-.3,.8,-.6]);q.ta(cylG(.09,.22,.78,10),p.d,[-.3,.39,-.6]);q.ta(cylG(.08,.1,.1,10),p.d,[-.3,.88,-.6]);q.ta(sphG(.13,10,8),p.f,[-.3,1.03,-.6],[0,0,0],1,{g:1});[-.25,.25].forEach((u,k)=>q.ta(gget('kscangkir',()=>bubut([[0,.01],[.06,0],[.08,.12],[.07,.12],[.05,.02]],12)),k?p.d:p.b,[-.3+u,.84,-.42-k*.3]));
  if(g==='organik'||g==='batu'){q.ta(gget('kspot',()=>bubut(rapat([[0,0],[.3,0],[.44,.4],[.4,.5],[.34,.42],[0,.4]],.08),16)),p.d,[1.25,0,-.2]);for(let k=0;k<9;k++){const u=k*.698,h=.7+r()*.7;q.ta(tabung([[1.25,.4,-.2,.045],[1.25+Math.sin(u)*.22,.4+h*.6,-.2+Math.cos(u)*.22,.05],[1.25+Math.sin(u)*.55,.4+h,-.2+Math.cos(u)*.55,.008]],7,5),k%2?p.b:p.a);if(k%3===0)q.ta(sphG(.07,8,6),p.e,[1.25+Math.sin(u)*.55,.42+h,-.2+Math.cos(u)*.55],[0,0,0],1,{g:1})}}
  else if(g==='kristal')for(let k=0;k<6;k++)q.ta(kristal,warnaKristal(p.b,k%2?p.e:p.f,.1,.8),[1.25+Math.sin(k)*.28,0,-.2+Math.cos(k)*.28],[Math.cos(k)*.3,k,-Math.sin(k)*.3],[.16,.5+r()*.6,.16]);
  else{q.di([1.3,0,-.2],[0,.4,0],1,k=>{k.ta(pelat(.9,.95,.6,.05),p.a,[0,.62,0]);for(let u=0;u<3;u++){k.ta(krKotak(.8,.22,.03),p.b,[0,.36+u*.27,.31]);k.ta(krKotak(.26,.04,.05),p.d,[0,.4+u*.27,.34])}[-1,1].forEach(u=>[-1,1].forEach(v=>k.ta(cylG(.09,.09,.08,10),p.c,[u*.35,.09,v*.22],[0,0,Math.PI/2])));k.ta(krKotak(.94,.05,.64),p.d,[0,1.12,0])})}}})},z));
 // lampu tanam di sepanjang jalur
 for(let z=-92;z<100;z+=6)krNanti(R,D=>[-1,1].forEach(s=>{D.ta(cylG(.17,.26,.07,12),p.d,[s*13.6,20.035,z]);D.ta(cylG(.1,.12,.05,10),(z/6|0)%4?p.e:p.f,[s*13.6,20.09,z],[0,0,0],1,{g:1})}),z)}

/* ---------- rincian meriam: baut, tangga, kotak peluru, teropong, dan hiasan bangsa ---------- */
// meriam besar: ditambahkan di ksRumahG (alas jari-jari 5,4; kubah setinggi ±5)
function ksRinciBesar(R,S){const p=S.p,g=S.g;for(let i=0;i<18;i++){const a=i*Math.PI/9;R.ta(cylG(.17,.2,.2,6),i%3?p.b:p.d,[Math.sin(a)*5.45,.18,Math.cos(a)*5.45])}
 // tangga belakang dan palka
 R.di([1.7,0,-5],[.12,0,0],1,q=>{[-.36,.36].forEach(x=>q.ta(krKotak(.09,3.6,.09),p.d,[x,1.9,0]));for(let k=0;k<8;k++)q.ta(krKotak(.72,.07,.07),p.b,[0,.4+k*.42,0])});
 // rumah laras: kisi pendingin, pipa, lampu bidik
 [-1,1].forEach(s=>{for(let k=0;k<4;k++)R.ta(krKotak(.08,1.5,.22),p.c,[s*2.55,3.4,2.6+k*.42]);R.ta(tabung([[s*2.2,4.5,4,.13],[s*2.9,4.9,2.4,.13],[s*3.3,4.2,.4,.13],[s*3.6,2.4,-.8,.13]],14,7),p.d);R.ta(cylG(.24,.3,.7,12),p.b,[s*2.1,4.72,4.3],[Math.PI/2,0,0]);R.ta(cylG(.19,.19,.06,12),p.e,[s*2.1,4.72,4.68],[Math.PI/2,0,0],1,{g:1})});
 R.ta(pelat(1.5,.6,1.2,.12),p.b,[0,4.9,3.2]);R.ta(krKotak(1.2,.2,.05),p.f,[0,4.95,3.83],[0,0,0],1,{g:1});
 if(g==='organik')for(let k=0;k<5;k++){const a=2.2+k*.47;R.ta(tabung([[Math.sin(a)*4.4,1.8,Math.cos(a)*4.4,.34],[Math.sin(a)*5.4,2.5,Math.cos(a)*5.4,.22],[Math.sin(a)*5.9,3.6,Math.cos(a)*5.9,.03]],8,7),k%2?p.d:p.b)}
 else if(g==='batu')for(let k=0;k<7;k++){const a=1.3+k*.6;R.ta(gget('ksico',()=>new THREE.IcosahedronGeometry(1,1)),k%2?p.b:p.a,[Math.sin(a)*4.7,.5,Math.cos(a)*4.7],[k,k*2,0],[.7,.6,.7])}
 else if(g==='kayu')for(let k=0;k<8;k++){const a=k*.785+.39;R.ta(krKotak(.34,1.9,.34),p.d,[Math.sin(a)*4.55,2.5,Math.cos(a)*4.55-.3],[0,a,0])}
 else if(g==='baja')[-1,1].forEach(s=>{for(let k=0;k<3;k++)R.ta(krKotak(.12,.8,.5),p.c,[s*4.28,3.1,-3.9+k*.95],[0,0,s*.14]);R.ta(cylG(.05,.07,2.2,6),p.b,[s*2.2,6.2,-3.4]);R.ta(sphG(.12,8,6),p.f,[s*2.2,7.3,-3.4],[0,0,0],1,{g:1})})}
// meriam cepat: badan utuh, menggantikan bola polos
const ksCepatG=S=>gget('kscepat'+S.id+(GFX.r?'r':''),()=>{const R=new Rakit(),p=S.p,g=S.g,hm=GFX.r,n=hm?14:24;R.ta(gget('kscpa'+n,()=>bubut(rapat([[2.15,-1.7],[2.1,-1.35],[1.75,-1.15],[1.6,-.7],[1.3,-.5],[1.2,-.1]],.1),n)),(x,y)=>y>-1.2&&y<-1?ksC(p.d):y<-1.2?ksC(p.c):ksC(p.b));ksCincin(R,[0,-1.22,0],1.92,.06,p.e,undefined,{g:1,n:n*2});if(!hm)for(let i=0;i<12;i++){const a=i*.5236;R.ta(cylG(.1,.12,.14,6),p.d,[Math.sin(a)*1.98,-1.3,Math.cos(a)*1.98])}
 // garpu penahan
 [-1,1].forEach(s=>{R.ta(pelat(.3,2,1.3,.1),p.b,[s*1.16,.45,.1]);R.ta(cylG(.42,.42,.24,hm?10:18),p.d,[s*1.36,.8,.2],[0,0,Math.PI/2]);if(!hm)R.ta(cylG(.16,.16,.3,10),p.e,[s*1.4,.8,.2],[0,0,Math.PI/2],1,{g:.9})});
 if(g==='organik'){R.ta(gget('kscpo'+n,()=>bubut(rapat([[0,-.9],[.6,-.8],[1,-.1],[.92,.6],[.5,1.15],[0,1.3]],.12),n)),(x,y,z)=>Math.abs(Math.sin(Math.atan2(z,x)*4))<.16?ksC(p.d):[...campur(ksC(p.b),ksC(p.a),halus(-.8,.9,y)),0],[0,.8,-.1]);for(let i=0;i<3;i++)R.ta(tabung([[(i-1)*.5,1.7,-.5,.14],[(i-1)*.66,2.3,-1,.1],[(i-1)*.7,2.6,-1.7,.015]],8,6),p.d)}
 else if(g==='kristal'){for(let i=0;i<(hm?4:7);i++){const a=2+i*.42;R.ta(kristal,warnaKristal(i%2?p.a:p.b,i%2?p.e:p.f,.1,.6),[Math.sin(a)*.5,.2,Math.cos(a)*.5],[Math.cos(a)*.4,a,-Math.sin(a)*.4],[.36,1+i%3*.3,.36])}R.ta(pelat(1.7,1.3,1.5,.35),p.a,[0,.75,.1])}
 else if(g==='batu'){R.ta(gget('ksico',()=>new THREE.IcosahedronGeometry(1,1)),p.a,[0,.85,-.2],[.4,.2,0],[1.05,.95,1.2]);R.ta(TRS(1,.12,6,n),p.d,[0,.85,-.2],[0,0,.1])}
 else if(g==='kayu'){R.ta(ksTong(1),(x,y)=>Math.abs(y-.2)<.06||Math.abs(y-.8)<.06?ksC(p.d):ksC(p.a),[0,.8,-1.2],[Math.PI/2,0,0],[1.8,2.3,1.8]);R.ta(pelat(.5,.4,1.2,.1),p.d,[0,1.8,-.1])}
 else{R.ta(pelat(1.8,1.5,2.2,.28),p.a,[0,.85,-.2]);R.ta(pelat(1.3,.4,1.4,.1),p.b,[0,1.72,-.4]);if(!hm)for(let k=0;k<4;k++)R.ta(krKotak(1.4,.08,.12),p.c,[0,1.95,-.85+k*.3])}
 // tong peluru, teropong, dan lampu tanda
 if(!hm){R.ta(cylG(.48,.48,.7,16),p.b,[-1.85,.55,-.1],[0,0,Math.PI/2]);[-.2,.2].forEach(x=>R.ta(TRS(.48,.05,6,18),p.d,[-1.85+x,.55,-.1],[0,Math.PI/2,0]));R.ta(tabung([[-1.5,.8,.1,.14],[-1.1,1.1,.5,.13],[-.6,.95,.8,.12]],8,6),p.c)}
 R.ta(cylG(.16,.2,.7,10),p.c,[.62,1.75,.5],[Math.PI/2,0,0]);R.ta(cylG(.13,.13,.05,10),p.f,[.62,1.75,.87],[Math.PI/2,0,0],1,{g:1});R.ta(cylG(.03,.04,.9,5),p.b,[-.6,2,-.7]);R.ta(sphG(.1,8,6),p.e,[-.6,2.5,-.7],[0,0,0],1,{g:1});return R.jadi()});
const ksCepatLG=S=>gget('kscepatl'+S.id,()=>{const R=new Rakit(),p=S.p,hm=GFX.r;R.ta(pelat(1.5,.6,.8,.12),p.b,[0,0,.5]);[-1,1].forEach(s=>{const x=s*.5,z=(w,a,b,l,m,o)=>R.ta(cylG(a,b,l,hm?7:12),w,[x,0,m],[Math.PI/2,0,0],1,o);z(p.b,.15,.19,3.6,2.4);z(p.c,.24,.24,1.3,1.5);if(!hm)for(let k=0;k<4;k++)z(p.d,.27,.27,.07,1+k*.32);z(p.d,.22,.18,.5,4.1);z(p.e,.12,.12,.05,4.37,{g:1})});return R.jadi()});

/* ---------- kulit lambung bangsa organik: sisik, bulu, cangkang, atau kulit licin; hanya di bawah geladak ---------- */
const KSKU={lumora:'licin',sayap:'bulu',pendar:'licin',tirta:'cangkang',halimun:'cangkang',segara:'sisik',arga:'sisik'};
const KSKG={sisik:`vec2 c=vec2(2.6,1.5);float n=floor(k.y/c.y),bd=0.;vec2 id=vec2(n);for(int j=0;j<4;j++){float r=n+float(j)-1.;vec2 g=vec2((floor(k.x/c.x-.5*mod(r,2.)+.5)+.5*mod(r,2.))*c.x,r*c.y+1.1);float d=length((k-g)*vec2(1.,.8));if(d<1.72){bd=1.72-d;id=vec2(floor(g.x*3.),r);tg=(.5-(k.y-g.y)*.12)*smoothstep(0.,.3,bd);break;}}cl=1.-smoothstep(.03,.1+px,bd);nd2=ksH(id);`,
 bulu:`float w=1.5,b=2.7,n=floor(k.x/b),o=.5*mod(n,2.),y=k.y/w+o,i=floor(y),a=(fract(y)-.5)*2.,u=fract(k.x/b),e=u-(1.-.75*a*a);vec2 id=vec2(n+(e>0.?1.:0.),i);if(e>0.){float y2=k.y/w+.5-o;id=vec2(n+1.,floor(y2)+40.);a=(fract(y2)-.5)*2.;}cl=(1.-smoothstep(.02,.05+px*.4,abs(e)))*.7+(1.-smoothstep(.03,.05+px,abs(a)))*.22;nd2=ksH(id);tg=(1.-abs(a))*.6+.03*sin((k.x*2.+abs(a)*2.6)*5.)*(1.-smoothstep(.01,.05,px));`,
 cangkang:`float y=k.y+.9*sin(k.x*.11),i=floor(y/1.7),a=abs(fract(y/1.7)-.5)*2.;cl=smoothstep(.86-px*.3,1.,a);nd2=ksH(vec2(i,floor(k.x/11.+i*.37)));tg=(1.-a*a)*.9+.1*sin(k.x*2.4+i)*dk;`,
 polos:`nd2=.35+.3*texture2D(uD,vec2(k.x*.05,k.y*.4)).g;tg=.5;`,
 licin:`vec2 q=k*.055+(texture2D(uD,k*.011).gb-.5)*.25;float v=texture2D(uD,q).g,v2=texture2D(uD,q*2.7).g;cl=(1.-smoothstep(.0,.035+px*.02,abs(v-.5)))*.55;nd2=v2;tg=v*.8+v2*.3;ur=(1.-smoothstep(.0,.02+px*.02,abs(v2-.52)))*.5;`};
const ksKulitM=j=>gget('kskulM'+j,()=>{const m=kiBahan(2,.002),f=m.onBeforeCompile,k=m.customProgramCacheKey,r=!!GFX.r;m.fog=false;m.side=THREE.DoubleSide;m.specular.setHex(0x3a444c);m.shininess=60;m.onBeforeCompile=function(s,q){f.call(this,s,q);
 s.fragmentShader='float ksH(vec2 i){return fract(sin(dot(i,vec2(12.98,78.23)))*4375.5);}\n'+s.fragmentShader.replace('float kaca=step(cat.r*2.4,cat.b)','float kaca=step(cat.r*2.4,cat.b)*step(cat.b,.19)').replace('totalEmissiveRadiance+=vColor*nyala',`
if(${j==='polos'?'':'vPa.y<19.2&&'}nyala<.5){vec3 nn=normalize(vNa);float hz=length(vPa.xy-vec2(0.,20.));vec2 k=vec2(vPa.z,mix(vPa.y,abs(vPa.x),step(.72,abs(nn.y))));vec2 fk=fwidth(vec2(vPa.z,vPa.y+abs(vPa.x)));float px=max(fk.x,fk.y),dj=1.-smoothstep(.5,2.2,px),cl=0.,nd2=.5,tg=0.,ur=0.;
{${KSKG[j]}}
float ad=(1.-kaca)*(1.-nyala);diffuseColor.rgb*=1.+(nd2-.5)*.42*mix(.5,1.,dj)*ad;diffuseColor.rgb*=1.-.6*cl*dj*ad;diffuseColor.rgb*=.84+.32*mix(.5,tg,dj);
${r?'':`{float h=tg*.22*dj*ad;vec3 P=-vViewPosition,sx=dFdx(P),sy=dFdy(P),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(clamp(dFdx(h),-px*.7,px*.7)*r1+clamp(dFdy(h),-px*.7,px*.7)*r2);normal=normalize(mix(normal,normalize(abs(dt)*normal-gr),.7*dj));}`}
kG=clamp(.5+.3*nd2-.4*cl,.05,.9);kF=.06+.05*nd2;totalEmissiveRadiance+=diffuseColor.rgb*ur*1.1*dj;}else if(nyala<.5)diffuseColor.rgb*=.84+.3*texture2D(uD,vec2(vPa.z*.06+vPa.y*.03,vPa.x*.012+vPa.y*.05)).g;
totalEmissiveRadiance+=diffuseColor.rgb*.17;totalEmissiveRadiance+=vColor*nyala`)};m.customProgramCacheKey=function(){return k.call(this)+'kskul'+j};return m});
const ksBadanM=S=>KSKU[S.id]?ksKulitM(KSKU[S.id]):ksM();

/* ---------- buritan: rangka, kisi, lampu, dan papan nama ---------- */
function ksBuritanG(R,S,hm){const p=S.p,z=-146,w=ksLb(S,z),d=ksDl(S,z),bebas=(x,y,m)=>S.mesin.every(([a,b,,q])=>[1,-1].every(s=>Math.hypot(s*a-x,b-y)>q*1.25+m)),B=ksBadanB(S).C(0),lebar=y=>{let k=0;for(let i=0;i<B.length-1;i++){const[a,b]=[B[i],B[i+1]];if((a[1]-y)*(b[1]-y)<=0&&a[1]!==b[1])k=Math.max(k,a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))}return k};
 [17.6,13.4].forEach((y,i)=>{const l=lebar(y)-.6;if(l>3)R.ta(krKotak(l*2,.5,.6),i?p.b:p.d,[0,y,z-.3])});
 for(let x=-w+3;x<w-2;x+=3.1)for(let y=16.2,k=0;y>20-d+2;y-=2.7,k++){if(lebar(y-1.3)<Math.abs(x)+1.6||!bebas(x,y,1.9)||y<14.6&&y>12.2)continue;const v=(k*7+(x*3|0)+90)%5;R.ta(pelat(2.7,2.3,.4,.08),v===1?p.b:v===3?p.c:p.a,[x,y,z-.15]);if(!hm){if(v===2)for(let j=-1;j<2;j++)R.ta(krKotak(2,.16,.1),p.c,[x,y+j*.5,z-.4]);else if(v===4)R.ta(krKotak(1.5,.5,.1),(x*10|0)%2?p.e:p.f,[x,y,z-.4],[0,0,0],1,{g:1});else[-1,1].forEach(a=>[-1,1].forEach(b=>R.ta(cylG(.09,.09,.1,6),p.d,[x+a*1.05,y+b*.85,z-.4],[Math.PI/2,0,0])))}}
 S.mesin.forEach(([x,y,,q])=>[x].concat(x?[-x]:[]).slice(0,1).forEach(X=>ksCincin(R,[X,y,z-.4],q*1.42,q*.09,p.d,[0,0,0])))}
const ksNamaM=S=>gget('ksnama'+S.id,()=>{const t=cv(1024,128,(g,w,h)=>{const p=S.p,c='#'+new THREE.Color(p.c).getHexString(),d='#'+new THREE.Color(p.d).getHexString();g.fillStyle=c;g.fillRect(0,0,w,h);g.strokeStyle=d;g.lineWidth=8;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#fff6dc';g.font='900 74px "Arial Black",Nunito,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(S.kapal.toUpperCase(),w/2,h/2+4,w-150);g.fillStyle=d;[42,w-42].forEach(x=>{g.beginPath();g.arc(x,h/2,14,0,7);g.fill()})});t.anisotropy=8;return new THREE.MeshBasicMaterial({map:t,fog:false})});
function ksNamaBuat(S){const l=Math.min(27,ksLb(S,-146)*1.15),m=new THREE.Mesh(gget('ksnamaG'+S.id,()=>new THREE.PlaneGeometry(l,l/8)),ksNamaM(S));m.position.set(0,17.8,-146.85);m.rotation.y=Math.PI;return m}
