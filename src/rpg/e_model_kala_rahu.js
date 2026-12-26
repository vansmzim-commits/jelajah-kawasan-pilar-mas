/* =====================================================================
   KALA RAHU — raksasa penelan matahari, lawan bersama dua belas ras di perang galaksi.
     Dari kisah gerhana Nusantara: tinggal kepala yang melayang, karena itu bintang yang ditelannya selalu keluar lagi dari leher.
     Rupanya dirancang sendiri dari bahasa ukiran batu kala di ambang candi: mata melotot, taring, rambut api, dan jamang emas.
   krhBuat() -> K:
     g        kelompok utama, hadap +z. 1 satuan model = KRH.u meter (kepala sekitar 2 km, praba 3,6 km)
     sikap    {mulut 0..1, mata 0..1, marah 0..1, luka 0..1, telan 0..1, lihat Vector3 arah setempat} — dihaluskan sendiri oleh tick
     nada[12] 0..1, gong di praba yang menyala saat ras itu membunyikan nadanya
     tangan   [kanan, kiri] = {g, p, r, kepal 0..1}; letak dan putaran dalam satuan model, boleh diatur dari luar (diatur = 1)
     inti     benda matahari di kerongkongan
     tick(dt,t), jarak(p) memilih bentuk rinci atau ringkas
   Nama dan warna ada di KRH, jadi mudah diganti. Semua bentuk dihitung sekali lalu disimpan (gget, awalan krh).
   ===================================================================== */
const KRH={n:'Kala Rahu',ik:'🌑',u:100,
 batu:[.12,.113,.135],batu2:[.21,.195,.225],arang:[.045,.04,.062],emas:[.60,.39,.13],emas2:[.34,.20,.065],gading:[.80,.72,.56],ujung:[.40,.27,.19],
 bara:0xff6a1c,bara2:0xffd27a,korona:0xffc983,asap:0x1b1430,rona:0x7a5cff,
 // warna nada: Merkurius, Venus, Mars, Ceres, Jupiter, Saturnus, Europa, Titan, Uranus, Triton, Pluto, Proxima
 nada:[0xffa24a,0xffd070,0xff6a48,0xe8dcc0,0xffb070,0xd9c8ff,0x5fd8ff,0xff9440,0x8ff0c0,0x6fb4ff,0xffc0dc,0xc88aff]};
/* gambar batu bersama: r = benjolan, g = jarak ke retakan, b = butir halus; bersambung di semua tepi */
const krhT=()=>ptex('krh-batu',256,256,(g,w,h)=>{const D=g.createImageData(w,h),r=ACAK(77),N=[7,15].map(n=>({n,P:[...Array(n*n)].map(()=>[r(),r()])})),G=[8,16,32,64].map(n=>({n,V:[...Array(n*n)].map(()=>r())})),nl=({n,V},x,y)=>{const X=x*n,Y=y*n,i=X|0,j=Y|0,f=X-i,k=Y-j,a=f*f*(3-2*f),b=k*k*(3-2*k),v=(p,q)=>V[(p%n)+(q%n)*n];return(v(i,j)*(1-a)+v(i+1,j)*a)*(1-b)+(v(i,j+1)*(1-a)+v(i+1,j+1)*a)*b};
 const rt=({n,P},x,y)=>{const X=x*n,Y=y*n,i=X|0,j=Y|0;let a=9,b=9;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const c=P[((i+p+n)%n)+((j+q+n)%n)*n],d=Math.hypot(i+p+c[0]-X,j+q+c[1]-Y);if(d<a){b=a;a=d}else if(d<b)b=d}return b-a};
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k+=4){const u=x/w,v=y/h,s=nl(G[0],u,v)*.5+nl(G[1],u,v)*.28+nl(G[2],u,v)*.22,gx=(u+(nl(G[1],u,v)-.5)*.05+1)%1,gy=(v+(nl(G[1],v,u)-.5)*.05+1)%1,c=Math.min(rt(N[0],gx,gy)*1.5,.35+rt(N[1],gx,gy)*1.1);D.data[k]=255*Math.min(1,s*.75+Math.min(1,c*2.2)*.25);D.data[k+1]=255*Math.min(1,c*1.6);D.data[k+2]=255*(nl(G[3],u,v)*.6+r()*.4);D.data[k+3]=255}g.putImageData(D,0,0)});
const KRHU={t:{value:0},m:{value:.35},k:{value:0},s:{value:new THREE.Vector3(0,-4,-1)},b:{value:new THREE.Color(KRH.bara)},b2:{value:new THREE.Color(KRH.bara2)},kor:{value:new THREE.Color(KRH.korona)}};
/* bahan batu, emas, dan gading: jenisnya dibaca dari warna titik (emas = kuning, gading = terang).
   aG: 0..1 pendar biasa; retakan membara mengikuti KRHU.m dan berdenyut keluar dari mulut */
const krhM=kiSekali(()=>{const r=!!GFX.r,m=new THREE.MeshPhongMaterial({vertexColors:true,specular:0x3a3440,shininess:30});m.extensions={derivatives:true};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uP:{value:krhT()},uT:KRHU.t,uM:KRHU.m,uK:KRHU.k,uS:KRHU.s,uB:KRHU.b,uB2:KRHU.b2,uKor:KRHU.kor});
  s.vertexShader='attribute float aG;varying float vGl,vTk;varying vec3 vPa,vNa,vPo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=max(aG,0.);vTk=step(-.01,aG);vPa=position;vNa=normal;vPo=position;\n#ifdef USE_INSTANCING\nvPa+=instanceMatrix[3].xyz*.37;vPo=(instanceMatrix*vec4(position,1.)).xyz;\n#endif');
  s.fragmentShader='varying float vGl,vTk;varying vec3 vPa,vNa,vPo;uniform sampler2D uP;uniform float uT,uM,uK;uniform vec3 uS,uB,uB2,uKor;\nvec3 kt(vec3 p,vec3 w){return texture2D(uP,p.zy).rgb*w.x+texture2D(uP,p.xz).rgb*w.y+texture2D(uP,p.xy).rgb*w.z;}\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
vec3 wP=pow(abs(normalize(vNa)),vec3(5.));wP/=wP.x+wP.y+wP.z;vec3 cat=diffuseColor.rgb;
float emas=smoothstep(.10,.26,cat.r-cat.b)*step(cat.b*1.9,cat.r)*smoothstep(.42,.52,cat.g/max(cat.r,.01))*(1.-smoothstep(.02,.2,vGl)),gad=smoothstep(.24,.42,cat.g)*(1.-emas),batu=(1.-emas)*(1.-gad)*(1.-smoothstep(.02,.3,vGl));
vec3 A=kt(vPa*.085,wP),B=${r?'A.brg':'kt(vPa*.27+.37,wP)'}${r?'':',C=kt(vPa*.93+.11,wP)'};float hP=${r?'A.r*.62+B.r*.38':'A.r*.30+B.r*.38+C.r*.22+C.b*.10'}+min(A.g,.4)*.55*batu;
${r?'':`vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),r1=cross(sY,normal),r2=cross(normal,sX);float dP=dot(sX,r1);
normal=normalize(abs(dP)*normal-sign(dP)*(17.*batu+1.8*gad+3.4*emas)*(dFdx(hP)*r1+dFdy(hP)*r2));`}
diffuseColor.rgb*=mix(1.,.30+1.25*hP,batu*.9+emas*.55+gad*.35);diffuseColor.rgb*=.86+.28*B.b;
diffuseColor.rgb=mix(diffuseColor.rgb,cat*vec3(.22,.26,.24),emas*smoothstep(.55,.3,hP)*.75);
float de=length(vPo-uS),ny=.55+.45*sin(de*.55-uT*2.1)+.25*sin(de*1.7-uT*3.3+A.r*6.),rk=smoothstep(.20,.0,A.g)*(.35+.65*A.r)${r?'':'+smoothstep(.10,.0,B.g)*.28*smoothstep(.4,.7,A.r)'};
float dek=smoothstep(19.,4.,de);rk*=batu*vTk*(.18+dek*1.05)*(uM*(.6+.6*ny)+uK*.8);
diffuseColor.rgb*=1.-.85*min(1.,vGl+rk);
vec3 vv=normalize(vViewPosition);float f=pow(1.-clamp(dot(normal,vv),0.,1.),3.2);
totalEmissiveRadiance+=mix(uB,uB2,min(1.,rk*.9))*rk*1.5+vColor*vGl*1.35+uKor*f*(.10+.10*emas)*(.6+uK*1.6)+vec3(1.,.82,.6)*uK*.10*batu;`)
   .replace('#include <lights_phong_fragment>','#include <lights_phong_fragment>\nmaterial.specularStrength=mix(.10+.30*hP*batu,.85,emas)+gad*.7;material.specularShininess=mix(12.,30.,max(emas,gad));material.specularColor=mix(material.specularColor,vec3(.62,.44,.20),emas);')};
 m.customProgramCacheKey=()=>'krh'+(r?'r':'');return m});
const krhSel=(a,b,c)=>GFX.r?c:GFX.g?a:b;

/* ---------- kepala ---------- */
const krhKepalaG=()=>gget('krhKepala',()=>{const c=KRH,s=new Pahat(krhSel(.17,.225,.36)),bt=0x1f1d22,b2=0x37343b,hi=0x0b0a10,o=(k=.8,x={})=>Object.assign({k,so:.25},x),m=(k,x)=>o(k,Object.assign({m:1},x));
 // tempurung, tulang pipi, rahang atas
 s.el(0,2.2,-1.4,8,8,7.4,bt,o(1)).el(0,-1.4,1.6,7,3.6,6.4,bt,o(1.6)).el(5,-1.1,4,3,2.5,2.9,b2,m(1.3)).el(7.2,.2,.2,2.1,3.4,3.4,bt,m(1.2));
 // dahi berlipat dan alis marah yang ujungnya mengeriting
 s.ra([[.5,3.1,7.6,1.15],[2.2,3.55,7.75,1.3],[4.4,4.7,6.7,1.2],[6.5,6.2,4.6,.95],[8,7.7,2.6,.6],[8.7,8.9,1.7,.42],[8.2,9.6,1.5,.34],[7.6,9.2,1.6,.26]],b2,m(.5));
 s.el(0,5.4,2.6,5.6,2.9,4,bt,o(1.1));
 s.ra([[0,5.2,6.6,.7],[2.2,5.6,6.4,.62],[4.4,6.8,5.1,.5]],bt,m(.45)).ra([[0,3.6,7.5,.75],[0,5.2,6.9,.62],[0,6.6,6,.45]],b2,o(.4));
 // rongga mata
 s.el(3.45,1.15,7.5,2.35,1.95,2.5,hi,m(.35,{neg:1}));
 s.ra([[1.15,.9,7.7,.42],[2,-.75,7.9,.5],[3.7,-1.15,7.4,.55],[5.3,-.3,6.4,.5],[6,1.2,5.7,.4]],b2,m(.35));// kantung mata
 s.ra([[1.9,-1.6,7.9,.3],[3.8,-2,7.35,.34],[5.6,-1.2,6.1,.28]],bt,m(.3));
 // hidung pesek dengan cuping mengembang
 s.el(0,.9,8,1.05,2.2,1.3,b2,o(.6)).el(0,-1.05,9.1,1.35,1.1,1.35,b2,o(.6)).ra([[.9,-.9,9.1,.85],[1.75,-1.2,8.6,.95],[2.35,-1.45,7.8,.6]],b2,m(.45)).ra([[2.2,-.5,8.3,.3],[1.6,-.1,8.9,.34],[.7,.15,9.2,.3]],bt,m(.25));
 s.el(1.15,-1.85,9.35,.6,.42,.75,hi,m(.2,{neg:1,rot:[.5,0,.25]}));
 // bibir atas bergelombang, bertumpuk dua
 const bb=(d,y,r)=>[[0,-2.75+y,8.9+d,r*.8],[1.5,-3.05+y,8.7+d,r],[3.1,-2.75+y,7.9+d,r*1.05],[4.9,-2.9+y,6.5+d,r*1.1],[6.3,-3.1+y,4.3+d,r],[7.1,-2.6+y,1.9+d,r*.8]];s.ra(bb(0,0,.62),b2,m(.35)).ra(bb(-.35,.8,.45),bt,m(.3));
 // mulut: rongga besar yang bisa dimasuki pesawat
 s.el(0,-5.2,3.4,6.1,2.7,8.4,hi,o(.4,{neg:1})).el(0,-3.9,-1,3.6,2.6,9.5,hi,o(.9,{neg:1}));
 // telinga runcing
 s.ra([[7.4,1.4,-.6,1.35],[9.4,2.6,-1.4,1.2],[11.2,4.9,-2.2,.7],[12.3,7.4,-2.8,.18]],b2,m(.5)).ra([[7.6,-.6,-.2,.9],[8.9,-1.9,-.4,.95],[9,-3.4,-.4,.7]],bt,m(.5));
 s.ra([[8.4,1.3,.55,.65],[9.8,2.9,-.3,.6],[11,4.9,-1.35,.26]],hi,m(.25,{neg:1}));
 // leher terputus: pinggiran batu patah di belakang bawah
 s.el(0,-4.2,-5.6,5,3.6,4,bt,o(1.2));
 s.rip=(x,y,z)=>{const d=.045*riak(x*.62,y*.62,z*.62)+.03*riak(x*1.7+3,y*1.7,z*1.7);/* kerut dahi dan pipi */const a=halus(6.6,8,y)*halus(1,4,z)*.0,k=y>4.6&&y<8&&z>2?.10*Math.sin(y*5.2+Math.abs(x)*.9):0,p=Math.abs(x)>3.6&&y<1&&y>-2.6&&z>2?.07*Math.sin(y*5+Math.abs(x)*2.2):0;return d+k+p+a};
 s.cat=(x,y,z,C,gx,gy,gz)=>{const dalam=halus(-2.2,-3.6,y)*halus(6.2,4.4,Math.abs(x))*halus(8.2,5.2,z)*halus(-11,-8,z);if(dalam>.02&&(gy<.3||Math.abs(x)<5)){const d=Math.hypot(x,y+4,z+1.5),h=halus(8.5,2.5,d),a=h*h*dalam*(.55+.45*Math.sin(z*2.3+Math.abs(x)*.7));return[...campur(C,[1,.30+.34*h,.06+.16*h],Math.min(1,a*1.25)),Math.min(1,a)]}
  const l=.82+.32*halus(-.4,.9,gy)+.1*riak(x,y,z),u=halus(4.5,-7,z);return[C[0]*l*(1-.3*u),C[1]*l*(1-.3*u),C[2]*l,C[3]]};
 return s.jadi()});

/* ---------- rahang bawah (berputar di engsel belakang) ---------- */
const KRHR=[0,-2.6,-.6];// engsel
const krhRahangG=()=>gget('krhRahang',()=>{const s=new Pahat(krhSel(.17,.225,.36)),bt=0x1f1d22,b2=0x37343b,hi=0x0b0a10,m=(k,x)=>Object.assign({k,so:.25,m:1},x);
 s.ra([[6.9,0,.2,1.35],[7,-2,1.8,1.5],[6,-3.6,4.6,1.55],[3.6,-4.5,7.6,1.6],[0,-4.8,8.9,1.7]],bt,m(.9)).ra([[6.6,-1.2,3,.55],[5.3,-2.3,6,.62],[3.1,-2.95,8.3,.66],[0,-3.15,9.5,.7]],b2,m(.35));
 s.el(0,-4.4,3.6,5.3,1.5,5.4,bt,{k:1,so:.25}).el(0,-5.6,8.6,1.9,1.4,1.4,b2,{k:.8,so:.25}).ra([[1.2,-6.2,8.6,.6],[1.9,-7.5,8.3,.45],[1.5,-8.6,8.1,.28],[.8,-8.7,8.2,.2]],b2,m(.4)).ra([[0,-6.4,9,.7],[0,-8.2,9.1,.5],[0,-9.8,8.4,.3],[0,-10.6,7.4,.14]],b2,{k:.4,so:.25});
 s.ra([[3.4,-5.4,7.6,.6],[4.3,-6.6,7.4,.45],[4.1,-7.7,7.2,.3],[3.3,-7.8,7.3,.2]],bt,m(.4)).ra([[5.8,-4.4,5.2,.6],[6.7,-5.5,4.9,.42],[6.6,-6.5,4.8,.28],[5.9,-6.7,5,.18]],bt,m(.4));
 // lidah bercelah
 s.ra([[0,-2.7,-1,1.6],[0,-2.75,3,1.7],[0,-2.5,6,1.35],[0,-2.2,8,.8]],0x4a1214,{k:.5,so:.3}).ka([0,-1.05,-1],[0,-1.2,7.6],.16,.12,hi,{k:.35,neg:1});
 s.rip=(x,y,z)=>.045*riak(x*.62,y*.62,z*.62)+.03*riak(x*1.7+3,y*1.7,z*1.7);
 s.cat=(x,y,z,C,gx,gy)=>{const d=Math.hypot(x,y+1.4,z+.9),dl=halus(6,4.2,Math.abs(x))*halus(8.6,5.6,z)*halus(-.2,.5,gy),h=halus(9.5,2.5,d),a=h*h*dl;if(a>.02)return[...campur(C,[1,.30+.34*h,.06+.16*h],Math.min(1,a*1.2)),a];const l=.82+.32*halus(-.4,.9,gy)+.1*riak(x,y,z);return[C[0]*l,C[1]*l,C[2]*l,C[3]]};
 return s.jadi()});

/* ---------- taring dan gigi: gading tua bergelang emas ---------- */
const krhGigiW=L=>(x,y)=>{const u=y/L,c=campur(KRH.ujung,KRH.gading,halus(1,.35,u)),k=.8+.2*halus(0,.18,u);return[c[0]*k,c[1]*k,c[2]*k]};
function krhTaring(R,p,ro,L,r,b,gel){const n=krhSel(16,12,8),g=tabung([[0,-.35*r,0,r],[0,L*.3,b*.10*L,r*.92],[0,L*.62,b*.32*L,r*.62],[0,L*.86,b*.62*L,r*.30],[0,L,b*.92*L,r*.03]],n,krhSel(14,10,7));R.di(p,ro,1,q=>{q.ta(g,krhGigiW(L));if(gel)[.16,.24].forEach((u,i)=>q.ta(TRS(r*(1.02-u*.2),r*.11,6,20),i?KRH.emas2:KRH.emas,[0,L*u,b*.05*L*(1+i)],[Math.PI/2+b*.2,0,0]))})}
const krhGigiAtasG=()=>gget('krhGigiA',()=>{const R=new Rakit();[-1,1].forEach(s=>{krhTaring(R,[s*3.5,-2.75,7.55],[Math.PI-.12,0,s*-.13],4.9,.82,.32,1);krhTaring(R,[s*5.6,-2.9,5.3],[Math.PI-.05,0,s*-.2],3,.55,.3);[[.55,8.95,1.35],[1.55,8.8,1.6],[2.45,8.35,1.35],[4.55,6.6,1.9],[6.35,3.9,1.7],[6.75,2.5,1.2]].forEach(([x,z,l])=>krhTaring(R,[s*x,-2.95,z],[Math.PI,0,s*-.06],l,.40,.12))});return R.jadi()});
const krhGigiBawahG=()=>gget('krhGigiB',()=>{const R=new Rakit();[-1,1].forEach(s=>{krhTaring(R,[s*4.7,-2.7,6.85],[-.18,0,s*-.24],5.9,.88,-.16,1);[[.6,9.5,1.1],[1.6,9.2,1.35],[2.6,8.6,1.5],[3.5,7.9,1.2],[5.75,5,1.7],[6.2,3.5,1.3]].forEach(([x,z,l])=>krhTaring(R,[s*x,-2.75,z],[-.05,0,s*-.05],l,.38,-.12))});return R.jadi()});

/* ---------- ukiran: daun simbar, ukel (sulur mengeriting), dan jamang ---------- */
const krhDaunG=(w,h,t)=>gget(`krhD${w},${h},${t}`,()=>{const s=new THREE.Shape();s.moveTo(-w*.42,0);s.bezierCurveTo(-w*.62,h*.22,-w*.5,h*.34,-w*.34,h*.42);s.bezierCurveTo(-w*.5,h*.58,-w*.2,h*.74,0,h);s.bezierCurveTo(w*.2,h*.74,w*.5,h*.58,w*.34,h*.42);s.bezierCurveTo(w*.5,h*.34,w*.62,h*.22,w*.42,0);s.closePath();const b=Math.min(w,h)*.07;return new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:true,bevelThickness:b,bevelSize:b*.8,bevelSegments:krhSel(2,2,1),curveSegments:krhSel(7,5,3)})});
// simbar bertumpuk dengan batu permata yang menyala
function krhSimbar(R,w,h,w1){const c=KRH;R.ta(krhDaunG(w,h,w*.14),c.emas);R.ta(krhDaunG(w*.68,h*.7,w*.1),c.emas2,[0,h*.08,w*.12]);R.ta(krhDaunG(w*.42,h*.44,w*.1),c.emas,[0,h*.12,w*.22]);R.ta(sphG(1,12,8),w1||c.bara,[0,h*.28,w*.36],[0,0,0],[w*.10,w*.13,w*.07],{g:.8});[-1,1].forEach(s=>R.ta(sphG(1,8,6),c.emas,[s*w*.36,h*.12,w*.2],[0,0,0],w*.07))}
// ukel: pita yang naik lalu mengeriting ke satu sisi (spiral), dipakai untuk rambut api
const krhUkelG=(L,r,p,n)=>gget(`krhU${L},${r},${p}`,()=>{const T=[];for(let i=0;i<=5;i++){const u=i/5;T.push([-.16*L*Math.sin(u*Math.PI),L*.62*u,0,r*(1-.32*u)])}const c=[L*p,L*.62],R0=L*p;for(let i=1;i<=9;i++){const a=Math.PI-i/9*Math.PI*2.35,q=R0*(1-.60*i/9);T.push([c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q*1.12,0,r*(.68-.5*i/9)])}return tabung(T,n||krhSel(34,26,16),krhSel(9,7,5))});
const krhRambutG=()=>gget('krhRambut',()=>{const R=new Rakit(),r=ACAK(19),W=(a,b,L)=>(x,y,z)=>{const u=halus(.15,1,y/L),e=halus(.72,1.02,y/L);return[...campur(a,b,u),0]},B=(L)=>(x,y)=>{const u=halus(.5,1.05,y/L);return[...campur([.09,.075,.12],[1,.40,.08],u*u*.8),u*u*.42]};
 // tiga lapis mengipas dari pelipis kiri ke pelipis kanan lewat ubun-ubun
 [[15,9.4,-3.2,5.6,.52,.17],[17,8.6,-5.2,7.4,.62,.16],[13,7.8,-7,9.4,.7,.15]].forEach(([n,R0,z,L,rr,p],k)=>{if(GFX.r&&k===1)n=11;for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,a=u*1.72,s=u<0?-1:1,l=L*(.86+.2*Math.cos(a)+(r()-.5)*.16);R.di([Math.sin(a)*R0*.93,2.4+Math.cos(a)*R0*.86,z-Math.abs(u)*.8],[-.24-.1*k,s<0?Math.PI:0,-a*(s<0?-1:1)],1,q=>{q.ta(krhUkelG(L,rr,p),k%2?B(L):W([.10,.085,.13],[.26,.22,.31],L),[0,0,0],[0,0,0],[1,l/L,1.5]);if(!GFX.r)q.ta(krhUkelG(L,rr,p),KRH.emas2,[0,-.1,rr*.98],[0,0,0],[.96,l/L*.97,.42])})}});
 // cambang api di depan telinga
 [-1,1].forEach(s=>[[8.3,-1.2,2.2,1.9,3.8],[8.2,-3.2,1.9,2.3,3.6],[7.6,-5,1.3,2.7,3.2]].forEach(([x,y,z,a,L])=>R.di([s*x,y,z],[0,s<0?Math.PI:0,-a*.8],1,q=>q.ta(krhUkelG(5.6,.52,.17),B(5.6),[0,0,0],[0,0,0],[L/5.6*1.2,L/5.6*1.3,1.1]))));
 return R.jadi()});
const krhJamangG=()=>gget('krhJamang',()=>{const R=new Rakit(),c=KRH,E=(a,y,d=0)=>{const x=Math.sin(a)*(8.0+d),z=-1.4+Math.cos(a)*(7.6+d);return[x,y,z]};
 // gelang emas berlapis mengikuti kepala, melengkung naik di tengah
 const y0=a=>7.0+1.05*Math.cos(a)**6-1.6*(1-Math.cos(a))*.42,pita=(dy,d,r,w,s=1)=>{const T=[];for(let i=0;i<=28;i++){const a=(i/28*2-1)*1.62,k=Math.cos(Math.min(1.2,Math.max(0,(y0(a)+dy-2.2)/8)));const p=E(a,y0(a)+dy,d);p[0]*=.62+.38*k+.14;p[2]=-1.4+(p[2]+1.4)*(.62+.38*k+.14);T.push([...p,r])}R.ta(tabung(T,krhSel(72,56,32),krhSel(8,6,5)),w)};
 pita(-.62,-.35,.30,c.emas);pita(-.1,-.35,.42,c.emas2);pita(.46,-.45,.30,c.emas);
 for(let i=0;i<(GFX.r?16:32);i++){const a=((i+.5)/(GFX.r?16:32)*2-1)*1.5,k=Math.cos(Math.min(1.2,Math.max(0,(y0(a)-2.3)/8))),q=.76+.38*k;R.ta(sphG(1,8,6),i%4===0?KRH.bara:c.emas,[Math.sin(a)*8.05*q,y0(a)-.1,-1.4+Math.cos(a)*7.65*q],[0,0,0],i%4===0?.26:.19,{g:i%4===0?.7:0})}
 // simbar berjajar: tengah paling tinggi; satu patah di kiri
 const n=GFX.r?7:11;for(let i=0;i<n;i++){const u=i/(n-1)*2-1,a=u*1.38,h=5.4-3.1*Math.abs(u)**.8,k=Math.cos(Math.min(1.2,Math.max(0,(y0(a)-1.7)/8))),q=.72+.38*k;R.di([Math.sin(a)*7.7*q,y0(a)+.3,-1.4+Math.cos(a)*7.3*q],[-.30*Math.cos(a),a*.92,0],1,p=>krhSimbar(p,i===(n>>1)?3.7:2.25-.3*Math.abs(u),h,i===(n>>1)?0xfff0c0:0))}
 // bulan sabit tertangkap di simbar tengah
 R.di([0,14.0,2.2],[-.25,0,0],1,q=>{const s=new THREE.Shape();s.absarc(0,0,1.75,Math.PI*.16,Math.PI*.84,true);s.absarc(0,.62,1.5,Math.PI*.90,Math.PI*.10,false);s.closePath();q.ta(new THREE.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelThickness:.12,bevelSize:.1,bevelSegments:2,curveSegments:krhSel(28,20,12)}),[.95,.92,.84],[0,0,0],[0,0,0],1,{g:.5})});
 // sumping dan anting cakram di telinga
 [-1,1].forEach(s=>{R.di([s*9.15,-3.9,.35],[0,s*.35,0],1,q=>{q.ta(bubut(tajam([[.0,.32],[.5,.34],[.62,.12],[1.15,.14],[1.3,.34],[1.55,.34],[1.7,.1],[1.72,-.2],[0,-.25]]),krhSel(36,26,16)),c.emas,[0,-1.4,0],[Math.PI/2,0,0]);q.ta(sphG(1,14,10),c.bara,[0,-1.4,.35],[0,0,0],[.42,.42,.24],{g:.85});for(let k=0;k<3;k++)q.ta(bubut([[0,.1],[.16,0],[.3,-.7],[.2,-1.5],[0,-1.9]],8),k===1?c.emas:c.emas2,[(k-1)*.75,-3.0+Math.abs(k-1)*.25,0])});
  R.di([s*8.6,5.2,1.6],[-.1,s*.75,s*-.42],1,q=>krhSimbar(q,2.3,4.6))});
 return R.jadi()});

/* ---------- praba: gelang batu retak di belakang kepala, dua belas gong bisu ---------- */
const KRHP={r:16.2,z:-7.4,y:2.2};
const krhPrabaG=()=>gget('krhPraba',()=>{const R=new Rakit(),c=KRH,r=ACAK(5),N=12,P0=KRHP.r;
 for(let i=0;i<N;i++){const a0=i/N*6.2832,L=6.2832/N;/* ruas batu dengan tepi patah */const n=krhSel(9,7,4),d=.045+r()*.05,geser=(r()-.5)*.7;
  const pel=(ra,rb,z0,z1,w,u0,u1)=>{const P=[],I=[];for(let k=0;k<=n;k++){const u=u0+(u1-u0)*k/n,a=a0+L*u,j=(k===0||k===n)?(r()-.5)*.5:0;[[ra,z0],[ra,z1],[rb,z1],[rb,z0]].forEach(([q,z])=>P.push(Math.cos(a)*(q+j+geser),Math.sin(a)*(q+j+geser),z))}for(let k=0;k<n;k++)for(let e=0;e<4;e++){const A=k*4+e,B=k*4+(e+1)%4;I.push(A,A+4,B,B,A+4,B+4)}I.push(0,1,2,0,2,3);const e=n*4;I.push(e,e+2,e+1,e,e+3,e+2);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);const h=g.toNonIndexed();h.computeVertexNormals();R.ta(h,w)};
  pel(P0-1.5,P0+1.5,-.75,.55,c.batu,d,1-d);pel(P0-1.75,P0-1.2,-.5,.85,c.batu2,d*1.2,1-d*1.2);pel(P0+1.2,P0+1.75,-.5,.85,c.batu2,d*1.2,1-d*1.2);pel(P0-1.05,P0-.85,.5,.72,c.emas,d*1.4,1-d*1.4);pel(P0+.85,P0+1.05,.5,.72,c.emas,d*1.4,1-d*1.4);
  // relief tumpal di antara dua gong
  for(let k=0;k<4;k++){const a=a0+L*(.2+k*.2);if(k===1||k===2)continue;[0,1].forEach(q=>R.ta(krhDaunG(1,1.1,.12),q?c.batu2:c.emas2,[Math.cos(a)*(P0+geser),Math.sin(a)*(P0+geser),.5],[0,0,a+(q?Math.PI/2:-Math.PI/2)],[.8,.75,1]))}
  // bingkai gong di tengah ruas
  const am=a0+L*.5,X=Math.cos(am)*(P0+geser),Y=Math.sin(am)*(P0+geser);R.ta(TRS(1.72,.2,krhSel(8,6,5),krhSel(40,28,18)),c.emas,[X,Y,.95]);R.ta(cylG(1.95,2.1,.9,krhSel(36,24,14)),c.batu2,[X,Y,.35],[Math.PI/2,0,0]);
  // lidah api batu di tepi luar
  const m=GFX.r?2:4;for(let k=0;k<m;k++){const a=a0+L*((k+.5)/m),b=k===(m>>1)||k===(m>>1)-1,h=(b?3.7:2.7)*(.85+r()*.3);R.di([Math.cos(a)*(P0+1.5+geser),Math.sin(a)*(P0+1.5+geser),-.25],[0,0,a-Math.PI/2],1,q=>{q.ta(krhUkelG(4,.42,.16,krhSel(22,16,11)),(x,y)=>{const u=halus(.3,1,y/4);return[...campur(c.batu,[1,.42,.1],u*u*.75),u*u*.35]},[0,-.3,0],[0,(k+i)%2?Math.PI:0,0],[h/4*1.1,h/4,1.5])})}}
 return R.jadi()});
const krhGongG=()=>gget('krhGong',()=>{const g=bubut(tajam([[0,.78],[.22,.74],[.36,.5],[.42,.3],[.95,.34],[1.12,.44],[1.3,.4],[1.5,.12],[1.52,-.1],[0,-.1]]),krhSel(40,28,18)).rotateX(Math.PI/2);return g});
const krhGongM=kiSekali(()=>{const m=new THREE.MeshPhongMaterial({color:0x3a2c1c,specular:0x3a2c18,shininess:34});m.onBeforeCompile=s=>{s.uniforms.uT=KRHU.t;s.vertexShader='varying vec3 vN2;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvN2=position;\n#ifdef USE_INSTANCING_COLOR\nvW=instanceColor;\n#endif').replace('#include <color_vertex>','');
  s.fragmentShader='varying vec3 vN2;varying vec3 vW;uniform float uT;\n'+s.fragmentShader.replace('#include <color_fragment>','').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
float rr=length(vN2.xy),kk=max(vW.r,max(vW.g,vW.b));diffuseColor.rgb*=mix(.45,1.6,kk)*(.75+.25*sin(rr*26.));
vec3 wj=pow(vW,vec3(1.7));totalEmissiveRadiance+=wj*(.42+.35*exp(-rr*rr*7.)+.4*smoothstep(.07,0.,abs(fract(rr*1.4-uT*.7)-.5)))*smoothstep(1.6,1.3,rr);`)};m.customProgramCacheKey=()=>'krhGong';return m});

/* ---------- mata gerhana: cakram gelap dikelilingi korona ---------- */
const krhMataM=()=>{const m=new THREE.ShaderMaterial({uniforms:{t:KRHU.t,b:{value:1},L:{value:new THREE.Vector3(0,0,1)},m:KRHU.m,k:KRHU.k},vertexShader:'varying vec3 q,n,w;void main(){q=normalize(position);n=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);w=-v.xyz;gl_Position=projectionMatrix*v;}',
 fragmentShader:EB_DERAU+`uniform float t,b,m,k;uniform vec3 L;varying vec3 q,n,w;void main(){vec3 d=normalize(q);vec3 l=normalize(L),x=normalize(cross(vec3(0.,1.,0.),l)),y=cross(l,x);float a=acos(clamp(dot(d,l),-1.,1.)),an=atan(dot(d,y),dot(d,x));
 float s=n3(vec3(cos(an)*3.2,sin(an)*3.2,a*2.-t*.55)),s2=n3(vec3(cos(an)*9.,sin(an)*9.,t*.8-a*5.));float r0=.40+.02*sin(t*1.3);float c=smoothstep(r0-.012,r0+.012,a);
 float pita=exp(-(a-r0)*26.)*2.4,kor=exp(-(a-r0)*(5.2-2.*s))*(.55+1.1*s*s2*1.6);vec3 col=vec3(1.,.93,.80)*pita+mix(vec3(1.,.34,.05),vec3(1.,.72,.28),clamp(kor,0.,1.))*kor;col*=c;
 col+=mix(vec3(.10,.018,.02),vec3(.24,.05,.02),s)*smoothstep(.5,1.1,a)*(.5+.5*m);float pm=pow(1.-max(dot(normalize(n),normalize(w)),0.),3.);col+=vec3(.55,.35,.22)*pm*.25;
 gl_FragColor=vec4(col*b*(1.+k*1.5),1.);}`});m.toneMapped=false;return m};
/* kelopak: setengah bola batu yang menutup dari atas dan dari bawah */
const krhKelopakG=()=>gget('krhKelopak',()=>{const R=new Rakit(),g=new THREE.SphereGeometry(1,krhSel(30,22,14),krhSel(14,10,7),0,6.2832,0,1.5708);R.ta(g,(x,y,z)=>{const e=halus(.16,.02,y),k=.86+.14*Math.sin(y*26);return[...campur([.17*k,.15*k,.20*k],[.33,.24,.17],e),-1]});R.ta(TRS(1,.055,6,krhSel(48,34,20)),[...KRH.batu2,-1],[0,.01,0],[Math.PI/2,0,0]);return R.jadi()});

/* ---------- asap jiwa: rambut gelap dan ekor yang mengalir ke belakang ---------- */
const krhAsapG=()=>gget('krhAsap',()=>{const n=krhSel(40,28,16),m=krhSel(10,8,6),P=[],U=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const a=j/m*6.2832;P.push(Math.cos(a),Math.sin(a),i/n);U.push(i/n,j/m)}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j;I.push(a,a+m+1,a+1,a+1,a+m+1,a+m+2)}const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
 const r=ACAK(41),A=[],B=[],k=krhSel(46,34,18);/* aA: pangkal xyz, jari-jari; aB: arah sebar xy, panjang, fase */for(let i=0;i<k;i++){const leher=i<k*.42,a=r()*6.2832;if(leher){const q=Math.sqrt(r())*4.2;A.push(Math.cos(a)*q,-4.6+Math.sin(a)*q*.7,-6.4,1.5+r()*1.7);B.push(Math.cos(a)*(.14+r()*.16),-.10+Math.sin(a)*.18,34+r()*30,r()*6.28)}else{const s=(i/k-.42)/.58*2-1,an=s*1.9;A.push(Math.sin(an)*7.6,2.4+Math.cos(an)*7,-5.6-r()*1.6,.9+r()*1.1);B.push(Math.sin(an)*(.34+r()*.22),Math.cos(an)*(.26+r()*.2),22+r()*24,r()*6.28)}}
 g.setAttribute('aA',new THREE.InstancedBufferAttribute(new Float32Array(A),4));g.setAttribute('aB',new THREE.InstancedBufferAttribute(new Float32Array(B),4));g.instanceCount=k;return g});
const krhAsapM=kiSekali(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:KRHU.t,o:{value:1},c:{value:new THREE.Color(KRH.asap)},d:{value:new THREE.Color(KRH.rona)},b:KRHU.b,m:KRHU.m},
 vertexShader:'attribute vec4 aA,aB;uniform float t;varying vec2 q;varying vec3 n,w;varying float f;vec3 jl(float u){float g=u*u,s=aB.w;vec3 p=aA.xyz;p.xy+=aB.xy*aB.z*u*(1.-.35*u);p.z-=aB.z*u;p.x+=sin(u*5.5-t*.85+s)*g*4.2+sin(u*13.-t*1.7+s*2.)*g*1.1;p.y+=cos(u*4.7-t*.7+s*1.7)*g*3.6+sin(u*11.-t*1.4+s)*g*1.;return p;}void main(){float u=position.z;q=uv;f=aB.w;vec3 p=jl(u),e=normalize(jl(u+.01)-p),x=normalize(cross(e,vec3(.13,1.,.07))),y=cross(x,e);float r=aA.w*(.55+1.5*u-1.15*u*u)*(1.-smoothstep(.72,1.,u)*.75)*(1.+.16*sin(u*22.-t*2.2+f));vec3 k=x*position.x+y*position.y;n=normalize(normalMatrix*k);vec4 v=modelViewMatrix*vec4(p+k*r,1.);w=-v.xyz;gl_Position=projectionMatrix*v;}',
 fragmentShader:EB_DERAU+`uniform float t,o,m;uniform vec3 c,d,b;varying vec2 q;varying vec3 n,w;varying float f;void main(){float r=1.-abs(dot(normalize(n),normalize(w)));float a=q.y*6.2832,z=${GFX.r?'n3(vec3(cos(a)*1.5+f,sin(a)*1.5,q.x*13.-t*.9))':'fb3(vec3(cos(a)*1.5+f,sin(a)*1.5,q.x*13.-t*.9))'};
 float al=smoothstep(.0,.05,q.x)*smoothstep(1.,.45,q.x)*(.35+.9*z)*smoothstep(1.02,.45,r);vec3 k=c*(.5+1.1*z)+d*pow(r,1.6)*.42*(.4+z)+b*pow(z,4.)*1.6*smoothstep(.42,.0,q.x)*(.4+m);
 ${GFX.r?'':'vec2 sc=vec2(q.y*22.,q.x*110.-t*1.5),sf=fract(sc)-.5;float s=smoothstep(.34,.0,length(sf*vec2(1.,.8)))*pow(h3(vec3(floor(sc),floor(f*9.))),34.);k+=vec3(1.,.93,.82)*s*2.4*smoothstep(.02,.2,q.x);al=max(al,s*smoothstep(1.,.6,q.x));'}
 gl_FragColor=vec4(k,clamp(al,0.,1.)*o);}`});m.toneMapped=false;return m});

/* ---------- matahari curian di kerongkongan, dan korona di belakang kepala ---------- */
const krhSuryaM=kiSekali(()=>{const m=new THREE.ShaderMaterial({uniforms:{t:KRHU.t,o:{value:1}},vertexShader:'varying vec3 q,n,w;void main(){q=position;n=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);w=-v.xyz;gl_Position=projectionMatrix*v;}',fragmentShader:EB_DERAU+'uniform float t,o;varying vec3 q,n,w;void main(){float f=max(dot(normalize(n),normalize(w)),0.);float a=fb3(q*3.+vec3(0.,t*.16,0.)),b=fb3(q*8.-vec3(t*.22,0.,0.));float g=smoothstep(.25,.8,a*.6+b*.5);vec3 k=mix(vec3(1.,.36,.05),vec3(1.,.88,.52),g);k*=.75+.75*f;k+=vec3(1.,.55,.2)*pow(1.-f,2.)*.9;gl_FragColor=vec4(k*1.35*o,1.);}'});m.toneMapped=false;return m});
const krhKoronaM=kiSekali(()=>{const m=ebSinarM(`float an=atan(q.y,q.x);float u=d*2.6;float a1=sin(an*3.+sin(an*2.+t*.07)*1.7+t*.03),a2=sin(an*11.+sin(an*5.-t*.09)*2.),a3=sin(an*27.+t*.11+sin(an*8.)*2.5);float pj=1.25+.42*a1+.20*a2;float k=u<.86?0.:exp(-(u-.86)*(5.2-1.5*a1-.9*a2))*(1.+.22*a3)+exp(-(u-.86)*30.)*1.1;k*=smoothstep(2.6,1.5,u);vec3 w=mix(c,vec3(1.,.96,.88),clamp(k*.7,0.,1.));gl_FragColor=vec4(w*k*o,1.);`);m.uniforms.c.value.setHex(KRH.korona);m.depthTest=true;return m});

/* ---------- bintang yang sudah ditelan: bola abu-abu mengitari leher, menyala lagi kalau kita menang ---------- */
const krhAbuM=kiSekali(()=>{const m=new THREE.MeshPhongMaterial({color:0xffffff,specular:0x222222,shininess:8});m.onBeforeCompile=s=>{s.uniforms.uP={value:krhT()};s.uniforms.uB=KRHU.b;s.vertexShader='varying vec3 vPa;varying float vH;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPa=position;vH=0.;\n#ifdef USE_INSTANCING_COLOR\nvH=instanceColor.r;\n#endif').replace('#include <color_vertex>','');s.fragmentShader='varying vec3 vPa;varying float vH;uniform sampler2D uP;uniform vec3 uB;\n'+s.fragmentShader.replace('#include <color_fragment>','').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
vec3 wP=pow(abs(normalize(vPa)),vec3(5.));wP/=wP.x+wP.y+wP.z;vec3 A=texture2D(uP,vPa.zy*.42).rgb*wP.x+texture2D(uP,vPa.xz*.42).rgb*wP.y+texture2D(uP,vPa.xy*.42).rgb*wP.z;diffuseColor.rgb=mix(vec3(.10,.095,.11),vec3(.34,.32,.33),A.r)*(.55+.45*smoothstep(0.,.25,A.g));totalEmissiveRadiance+=uB*smoothstep(.16,0.,A.g)*(.55+2.*vH)+vec3(1.,.8,.45)*vH*(.7+.6*A.r);`)};m.customProgramCacheKey=()=>'krhAbu';return m});

/* ---------- tangan melayang: telapak, jari dua ruas, cakar emas, gelang ---------- */
const krhTelapakG=()=>gget('krhTelapak',()=>{const s=new Pahat(krhSel(.17,.23,.36)),bt=0x1f1d22,b2=0x37343b,o=k=>({k,so:.25});
 // jari ke arah +y, telapak menghadap +z, ibu jari di +x
 s.ko(0,0,0,2.5,2.4,.95,.8,bt,o(.6)).el(0,-2.6,-.05,1.75,1.5,1.15,bt,o(1)).el(2.1,-1,.5,1.15,1.7,1,b2,o(.7)).el(-1.8,-.9,.45,1,1.7,.8,b2,o(.7));[-1.9,-.65,.65,1.9].forEach(x=>s.el(x,2.3,-.15,.72,.75,.8,b2,o(.4)).ka([x,1.8,-.95],[x*.55,-1.6,-1],.26,.2,b2,o(.35)));
 s.el(0,.2,1.35,1.35,1.4,.6,0x0b0a10,{k:.6,so:.25,neg:1});s.rip=(x,y,z)=>.035*riak(x*.8,y*.8,z*.8)+.025*riak(x*2.1,y*2.1,z*2.1);
 s.cat=(x,y,z,C,gx,gy,gz)=>{const h=halus(1.5,.2,Math.hypot(x,y-.2))*halus(.2,.8,gz);const l=.85+.3*halus(-.4,.9,gy);return[...campur([C[0]*l,C[1]*l,C[2]*l],[1,.45,.1],h*.85),h*.5]};
 const R=new Rakit();R.ta(s.jadi(),null);
 // gelang pergelangan bertingkat dan ukiran mata di punggung tangan
 [[-3.3,1.95,.36,KRH.emas],[-3.85,2.1,.3,KRH.emas2],[-4.35,2.2,.4,KRH.emas]].forEach(([y,r,t,w])=>R.ta(TRS(r,t,krhSel(9,7,5),krhSel(44,30,18)),w,[0,y,0],[Math.PI/2,0,0],[1,.78,1]));for(let i=0;i<8;i++){const a=i/8*6.2832;R.di([Math.cos(a)*2.15,-3.2,Math.sin(a)*1.7],[0,-a+Math.PI/2,0],1,q=>krhSimbar(q,1.15,1.9))}
 R.di([0,.1,-1.02],[0,Math.PI,0],1,q=>{q.ta(TRS(.95,.17,7,krhSel(36,26,16)),KRH.emas);q.ta(sphG(1,16,10),KRH.bara,[0,0,.02],[0,0,0],[.55,.55,.22],{g:.75})});return R.jadi()});
const krhRuasG=(j)=>gget('krhRuas'+j,()=>{const s=new Pahat(krhSel(.13,.18,.28)),bt=0x1f1d22,b2=0x37343b,L=j?1.75:2,o=k=>({k,so:.2});s.ka([0,0,0],[0,L,0],j?.6:.72,j?.46:.62,bt,o(.3)).el(0,0,-.08,j?.7:.82,.62,j?.74:.86,b2,o(.35)).el(0,L*.5,.35,.42,.6,.35,b2,o(.3));s.rip=(x,y,z)=>.04*riak(x*1.6,y*1.6,z*1.6);const R=new Rakit();R.ta(s.jadi(),null);
 if(j)krhTaring(R,[0,L-.1,-.05],[.1,0,0],2.5,.46,.34,1);else R.ta(TRS(.7,.12,6,krhSel(26,18,12)),KRH.emas,[0,L*.62,0],[Math.PI/2,0,0]);return R.jadi()});
function krhTangan(M,s){const g=new THREE.Group(),b=new THREE.Group();b.scale.x=s;g.add(b);const mm=(G)=>{const o=new THREE.Mesh(G,M);o.castShadow=o.receiveShadow=ebHalus;return o};b.add(mm(krhTelapakG()));const J=[[-1.9,2.75,0,.10,.92],[-.65,3,0,.03,1.08],[.65,3,0,-.03,1.05],[1.9,2.65,0,-.12,.9],[2.6,-.9,.45,-.95,.95]].map(([x,y,z,rz,sk],i)=>{const a=new THREE.Group(),c=new THREE.Group();a.position.set(x,y,z);a.rotation.order='ZXY';a.rotation.z=rz;a.scale.setScalar(sk);c.position.y=2;a.add(mm(krhRuasG(0)),c);c.add(mm(krhRuasG(1)));b.add(a);return{a,c,rz,i}});
 const T={g,s,p:new THREE.Vector3(),r:new THREE.Euler(),kepal:.25,k_:.25,diatur:0,J};T.tick=(dt,t)=>{T.k_+=(T.kepal-T.k_)*Math.min(1,dt*3);const k=T.k_;J.forEach(({a,c,rz,i})=>{const w=.05*Math.sin(t*.9+i*.8);if(i<4){a.rotation.x=.12+k*1.35+w;c.rotation.x=.2+k*1.5+w;a.rotation.z=rz*(1-k*.8)}else{a.rotation.x=.25+k*.75+w;c.rotation.x=.1+k*.8;a.rotation.z=rz+k*.5}});g.position.copy(T.p);g.rotation.copy(T.r)};return T}

/* ---------- merakit ---------- */
function krhBuat(){const g=new THREE.Group(),b=new THREE.Group(),M=krhM(),U=KRH.u,ring=[];g.add(b);b.scale.setScalar(U);
 // tiap bagian besar punya bentuk ringkas untuk jarak jauh
 const mm=(P,G,sel,m=M)=>{const o=new THREE.Mesh(G,m);o.castShadow=o.receiveShadow=ebHalus&&m===M;P.add(o);if(sel)ring.push([o,G,sel,null]);return o};
 const K={g,b,u:U,r:1050,sikap:{mulut:.3,mata:1,marah:.35,luka:0,telan:0,lihat:new THREE.Vector3(0,0,1)},nada:new Float32Array(12),nyala:new Float32Array(9)},S={mulut:.12,mata:1,marah:.35,luka:0,telan:0,lihat:new THREE.Vector3(0,0,1)};K.S=S;
 mm(b,krhKepalaG(),.55);mm(b,krhGigiAtasG());mm(b,krhRambutG(),.6);mm(b,krhJamangG(),.42);
 const rh=K.rahang=new THREE.Group();rh.position.set(...KRHR);b.add(rh);mm(rh,krhRahangG(),.55);mm(rh,krhGigiBawahG());
 // mata
 const mG=gget('krhBola',()=>new THREE.SphereGeometry(1,krhSel(48,32,20),krhSel(32,20,14)));K.mata=[-1,1].map(s=>{const q=new THREE.Group();q.position.set(s*3.45,1.15,6.35);b.add(q);const m=new THREE.Mesh(mG,krhMataM());m.scale.set(1.86,1.72,1.7);q.add(m);const a=mm(q,krhKelopakG()),c=mm(q,krhKelopakG());[a,c].forEach(o=>{o.scale.set(2,1.86,1.86);o.castShadow=false});const h=ebPijar(0xff9a3c);h.scale.setScalar(8.5);h.position.z=1.9;h.material.opacity=.32;q.add(h);return{q,m,a,c,h,s}});
 // praba dan gong
 const pr=K.praba=new THREE.Group();pr.position.set(0,KRHP.y,KRHP.z);b.add(pr);mm(pr,krhPrabaG(),.5);const gg=K.gong=new THREE.InstancedMesh(krhGongG(),krhGongM(),12),_o=new THREE.Object3D(),_c=new THREE.Color();gg.frustumCulled=false;for(let i=0;i<12;i++){const a=(i+.5)/12*6.2832;_o.position.set(Math.cos(a)*KRHP.r,Math.sin(a)*KRHP.r,.95);_o.updateMatrix();gg.setMatrixAt(i,_o.matrix);gg.setColorAt(i,_c.setRGB(.02,.02,.02))}pr.add(gg);
 K.kilau=KRH.nada.map((w,i)=>{const h=ebPijar(w),a=(i+.5)/12*6.2832;h.position.set(Math.cos(a)*KRHP.r,Math.sin(a)*KRHP.r,2.2);h.scale.setScalar(.01);h.visible=false;pr.add(h);return h});
 // kerongkongan dan matahari curian
 const su=K.inti=new THREE.Mesh(gget('krhSurya',()=>new THREE.IcosahedronGeometry(1,krhSel(5,4,3))),krhSuryaM());su.scale.setScalar(1.9);su.position.set(0,-4.1,-2.6);b.add(su);const sh=K.intiH=ebPijar(0xff8a34);sh.position.copy(su.position);sh.position.z+=1;b.add(sh);
 // korona menghadap kamera, jauh di belakang supaya kepala tampak seperti gerhana
 const ko=K.korona=new THREE.Mesh(gget('krhKor',()=>new THREE.PlaneGeometry(2,2)),krhKoronaM());ko.renderOrder=-5;ko.frustumCulled=false;g.add(ko);
 const as=K.asap=new THREE.Mesh(krhAsapG(),krhAsapM());as.frustumCulled=false;as.renderOrder=5;b.add(as);
 const ab=K.abu=new THREE.InstancedMesh(gget('krhAbu',()=>new THREE.SphereGeometry(1,krhSel(36,24,16),krhSel(24,16,10))),krhAbuM(),9);ab.frustumCulled=false;for(let i=0;i<9;i++)ab.setColorAt(i,_c.setRGB(0,0,0));b.add(ab);
 K.tangan=[krhTangan(M,1),krhTangan(M,-1)];K.tangan.forEach((T,i)=>{T.g.scale.setScalar(1.35);b.add(T.g)});
 K.jarak=p=>{const d=p.distanceTo(g.position)/g.scale.x,j=d>(GFX.g?9000:5200);if(K.jh!==j){K.jh=j;ring.forEach(q=>{if(j&&!q[3])q[3]=ringkas(q[1],q[2]);q[0].geometry=j?q[3]:q[1]})}
  // korona ditaruh di garis dari kamera lewat kepala
  const v=_krhV.copy(g.position).sub(p),l=v.length()||1;g.updateWorldMatrix(false,false);ko.position.copy(v.multiplyScalar((l+1900*g.scale.x)/l).add(p));g.worldToLocal(ko.position);ko.quaternion.copy(g.quaternion).invert().multiply(_krhQ.setFromRotationMatrix(_krhX.lookAt(p,g.position,_krhY)));return j};
 let kd=0;K.tick=(dt,t)=>{const Q=K.sikap,h=(k,v)=>S[k]+=(Q[k]-S[k])*Math.min(1,dt*v);h('mulut',2.2);h('mata',4);h('marah',1.6);h('luka',7);h('telan',2);S.lihat.lerp(Q.lihat,Math.min(1,dt*2.5)).normalize();
  KRHU.t.value=t;KRHU.m.value=S.marah;KRHU.k.value=S.luka;const nf=Math.sin(t*.7);rh.rotation.x=.02+S.mulut*.60+nf*.012;rh.position.y=KRHR[1]-S.mulut*.5;
  // berkedip sesekali
  if((kd-=dt)<0)kd=3.5+Math.random()*5;const ked=kd<.22?Math.abs(kd-.11)/.11:1,bk=S.mata*ked;K.mata.forEach(e=>{e.a.rotation.set(.12-(.66-.14*S.marah)*bk,0,e.s*(.34+.14*S.marah)*(.3+.7*bk));e.c.rotation.set(Math.PI-.10+.46*bk,0,e.s*.10);e.m.material.uniforms.L.value.copy(S.lihat);e.m.material.uniforms.b.value=.25+.95*S.mata;e.h.material.opacity=.34*bk*(.85+.15*Math.sin(t*2.3))*(1+S.luka)});
  pr.rotation.z=t*.018;let ubah=0;for(let i=0;i<12;i++){const n=K.nada[i];if(gg['n'+i]!==n){gg['n'+i]=n;ubah=1;gg.setColorAt(i,_c.setHex(KRH.nada[i]).multiplyScalar(Math.max(.015,n*1.25)))}const q=K.kilau[i];q.visible=n>.02;if(q.visible){q.scale.setScalar((6.5+.7*Math.sin(t*3+i))*n);q.material.opacity=.42}}if(ubah)gg.instanceColor.needsUpdate=true;
  su.rotation.y=t*.12;const sk=1.9*(1+.03*Math.sin(t*2.6));su.scale.setScalar(sk);sh.scale.setScalar((9+S.mulut*9)*(1+.05*Math.sin(t*3.1)));sh.material.opacity=.34+.35*S.mulut;krhSuryaM().uniforms.o.value=.8+.35*S.mulut+S.telan*.4;
  ko.scale.setScalar(2050*2.6*(1+.012*Math.sin(t*.8)));krhKoronaM().uniforms.t.value=t;krhKoronaM().uniforms.o.value=.62+.3*S.marah;
  for(let i=0;i<9;i++){const a=t*.05+i*.698,r=17.5+2.6*Math.sin(i*2.4),y=-12+1.9*Math.sin(i*1.9+t*.11),s=.75+.55*((i*7)%5)/4;_o.position.set(Math.cos(a)*r,y,-4+Math.sin(a)*r*.8);_o.rotation.set(t*.1+i,t*.07,0);_o.scale.setScalar(s);_o.updateMatrix();ab.setMatrixAt(i,_o.matrix);if(ab['n'+i]!==K.nyala[i]){ab['n'+i]=K.nyala[i];ab.setColorAt(i,_c.setRGB(K.nyala[i],0,0));ab.instanceColor.needsUpdate=true}}ab.instanceMatrix.needsUpdate=true;
  K.tangan.forEach((T,i)=>{if(!T.diatur){const s=i?-1:1;T.p.set(s*(17.6+.5*Math.sin(t*.5+i)),-5.6+.8*Math.sin(t*.62+i*2),7+.6*Math.sin(t*.4+i));T.r.set(-.18+.05*Math.sin(t*.55),s*-.42,s*-.30+.04*Math.sin(t*.47+i))}T.tick(dt,t)})};
 K.lepas=()=>EBS.remove(g);K.tick(0,0);return K}
const _krhV=new THREE.Vector3(),_krhQ=new THREE.Quaternion(),_krhX=new THREE.Matrix4(),_krhY=new THREE.Vector3(0,1,0);
window.__krh={KRH,KRHU,krhBuat};
