/* =====================================================================
   BAHAN KAPAL INDUK v2.82 — logam bercat, geladak, langit, dan awan kapal Nusantara.
     KIU       nilai bersama: arah matahari, warna langit, dan empat lampu sesaat (kilat meriam, ledakan)
     kiArah    tekstur kemiringan dari tinggi permukaan: timbulnya halus dari jauh dan tajam dari dekat
     kiPantul  menambahkan pantulan langit dan laut, lampu sesaat, dan kabut tipis ke bahan Phong mana pun
     kiBahan   logam bercat: sambungan pelat, paku, noda aliran air, cat pudar, kaca, bayangan sudut
     kiBahanDek permukaan landasan: butiran kasar, garis cat tajam dari tekstur kecil, jejak ban, genangan
   Mode Ringan memakai versi pendek (tanpa timbul, tanpa lampu sesaat).
   ===================================================================== */
const KIU={sH:{value:new THREE.Color(0xbfe6ff)},sZ:{value:new THREE.Color(0x2f78c8)},sL:{value:new THREE.Color(0x0d3f68)},sun:{value:new THREE.Vector3(.43,.86,.27)},sC:{value:new THREE.Color(0xfff1d6)},si:{value:1},t:{value:0},L:{value:[0,1,2,3].map(()=>new THREE.Vector4(0,-1e4,0,1))},C:{value:[0,1,2,3].map(()=>new THREE.Vector3())}};
const kiTex=f=>{const t=f();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=GFX.g?8:4;return t},kiSekali=f=>{let a;return()=>a||(a=f())};
// satu tekstur pelat: R tinggi (sambungan, paku), G noda, B beda warna tiap pelat
const kiTPelat=kiSekali(()=>kiTex(()=>cv(HEMAT?256:GFX.r?512:1024,HEMAT?256:GFX.r?512:1024,(g,w)=>{const r=ACAK(37),k=w/1024;g.fillStyle='rgb(150,90,128)';g.fillRect(0,0,w,w);
 const bagi=(x,y,W,H,n)=>{if(n>0&&(W>300||H>300||r()<.62)){if(W>H*(.8+r()*.5)){const a=Math.round((.35+r()*.3)*W/16)*16;bagi(x,y,a,H,n-1);bagi(x+a,y,W-a,H,n-1)}else{const a=Math.round((.35+r()*.3)*H/16)*16;bagi(x,y,W,a,n-1);bagi(x,y+a,W,H-a,n-1)}return}
  const b=70+r()*130|0,m=140+r()*22|0;g.fillStyle=`rgb(${m},90,${b})`;g.fillRect(x*k,y*k,W*k,H*k);g.strokeStyle='rgb(38,150,60)';g.lineWidth=Math.max(1,3.2*k);g.strokeRect(x*k,y*k,W*k,H*k);g.strokeStyle='rgba(205,70,190,.8)';g.lineWidth=Math.max(1,1.4*k);g.beginPath();g.moveTo((x+4)*k,(y+H-4)*k);g.lineTo((x+4)*k,(y+4)*k);g.lineTo((x+W-4)*k,(y+4)*k);g.stroke();
  if(r()<.6)for(let i=12;i<W-8;i+=22)for(const Y of[y+10,y+H-10]){g.fillStyle=`rgb(215,110,${b})`;g.beginPath();g.arc((x+i)*k,Y*k,2.6*k,0,7);g.fill()}
  if(W>90&&H>90&&r()<.4){const a=W*(.2+r()*.2),q=H*(.2+r()*.15),X=x+W*.25+r()*W*.2,Y=y+H*.25+r()*H*.2;g.fillStyle=`rgb(178,90,${Math.min(255,b+22)})`;g.fillRect(X*k,Y*k,a*k,q*k);g.strokeStyle='rgb(50,130,60)';g.lineWidth=2.2*k;g.strokeRect(X*k,Y*k,a*k,q*k)}
  if(r()<.16)for(let i=0;i<6;i++){g.fillStyle='rgb(48,170,50)';g.fillRect((x+W*.3)*k,(y+H*.3+i*11)*k,W*.4*k,4.5*k)}};bagi(0,0,1024,1024,6)})));
// RG kemiringan (128 = datar), B tinggi. Dihitung sekali dari saluran merah gambar; baris 0 = bawah tekstur.
const kiArah=(A,w,h,kuat,balik)=>{const D=new Uint8Array(w*h*4),q=(x,y)=>{x=(x+w)%w;y=(y+h)%h;return A[((balik?h-1-y:y)*w+x)*4]};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;D[i]=Math.max(0,Math.min(255,128+(q(x+1,y)-q(x-1,y))*kuat));D[i+1]=Math.max(0,Math.min(255,128+(q(x,y+1)-q(x,y-1))*kuat));D[i+2]=q(x,y);D[i+3]=255}
 const t=new THREE.DataTexture(D,w,h,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=GFX.g?8:4;t.needsUpdate=true;return t};
const kiTPelatN=kiSekali(()=>{const c=kiTPelat().image;return kiArah(c.getContext('2d').getImageData(0,0,c.width,c.height).data,c.width,c.height,.5,true)}),kiTDerauN=kiSekali(()=>{const t=kiTDerau().image;return kiArah(t.data,t.width,t.height,.22)});
// derau: R butiran halus, G bercak sedang, B awan besar (berulang mulus)
const kiTDerau=kiSekali(()=>{const n=GFX.r?128:256,D=new Uint8Array(n*n*4),r=ACAK(5),kis=(p)=>{const G=[...Array(p*p)].map(()=>r());return(x,y)=>{x*=p;y*=p;const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b),q=(X,Y)=>G[(Y%p)*p+X%p];return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v}},A=[8,16,32,64].map(kis),B=[3,6,12,24].map(kis);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,X=x/n,Y=y/n,a=A.reduce((s,f,k)=>s+f(X,Y)/2**k,0)/1.875,b=B.reduce((s,f,k)=>s+f(X,Y)/2**k,0)/1.875;D[i]=r()*255;D[i+1]=Math.max(0,Math.min(1,(a-.5)*1.9+.5))*255;D[i+2]=Math.max(0,Math.min(1,(b-.5)*1.9+.5))*255;D[i+3]=255}
 const t=new THREE.DataTexture(D,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=GFX.g?8:2;t.needsUpdate=true;return t});
const KI_LANGIT=`uniform vec3 sH,sZ,sL,sun,sC;uniform float si,kt;uniform sampler2D uD;
vec3 kiLangit(vec3 d,float g){float h=d.y;vec3 c=mix(sH,sZ,pow(clamp(h,0.,1.),.62));vec2 q=d.xz/(abs(h)+.22)*.075+kt*.0006;float a=smoothstep(.5,.78,texture2D(uD,q,g).b*.7+texture2D(uD,q*3.1,g).g*.3);c=mix(c,mix(sH,vec3(1.),.6*si),a*.75*smoothstep(.02,.22,h));c=mix(c,sL,smoothstep(.015,-.06,h)*.92);return c;}`;
function kiPantul(m,o={}){const f=m.onBeforeCompile,c=m.customProgramCacheKey,r=GFX.r?1:0,kb=o.kabut??.5;m.extensions=Object.assign({},m.extensions,{derivatives:true});
 m.onBeforeCompile=(s,R_)=>{f&&f.call(m,s,R_);Object.assign(s.uniforms,{sH:KIU.sH,sZ:KIU.sZ,sL:KIU.sL,sun:KIU.sun,sC:KIU.sC,si:KIU.si,kt:KIU.t,kL:KIU.L,kC:KIU.C,uD:{value:kiTDerau()}});
  s.vertexShader='varying vec3 kW,kS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 q=vec4(position,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nkS=q.xyz;kW=(modelMatrix*q).xyz;}');
  s.fragmentShader='varying vec3 kW,kS;uniform vec4 kL[4];uniform vec3 kC[4];float kF=.08,kG=.75,kA=1.;vec3 kT=vec3(1.);\n'+KI_LANGIT+'\n'+s.fragmentShader.replace('#include <fog_fragment>',`{vec3 N=inverseTransformDirection(normal,viewMatrix),V=normalize(cameraPosition-kW),I=reflect(-V,N);float nv=clamp(dot(N,V),0.,1.);
#if NUM_HEMI_LIGHTS>0
vec3 kbg=hemisphereLights[0].groundColor;gl_FragColor.rgb+=diffuseColor.rgb*(.5-.5*N.y)*(dot(kbg,vec3(.3333))*vec3(1.05,1.38,1.75)-kbg);
#endif
gl_FragColor.rgb*=kA;
${r?'':`for(int i=0;i<4;i++){vec3 d=kL[i].xyz-kW;float l=length(d),q=max(0.,1.-l/kL[i].w);q*=q;gl_FragColor.rgb+=(diffuseColor.rgb+.06)*kC[i]*q*(.25+.85*max(0.,dot(N,d/max(l,.01))));}`}
float fr=kF+(1.-kF)*pow(1.-nv,5.)*kG;vec3 lg=kiLangit(I,(1.-kG)*5.);float sd=max(dot(I,sun),0.);lg+=sC*si*(pow(sd,mix(18.,420.,kG*kG))*mix(.7,5.,kG*kG)+pow(sd,10.)*.18);gl_FragColor.rgb=mix(gl_FragColor.rgb,lg*kT,clamp(fr,0.,1.)*mix(.45,1.,kA));}
#ifdef USE_FOG
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,fogDepth)*${kb.toFixed(2)});
#endif`)};
 m.customProgramCacheKey=()=>(c?c.call(m):'')+'pantul'+r+kb+(o.kunci||'');return m}
// jenis: 0 badan kapal (bayangan sudut menurut ketinggian), 1 benda di atas geladak (y 0 alasnya), 2 tanpa bayangan sudut, 3 dalam ruangan (halus)
function kiBahan(jenis=2,skala=1){const m=new THREE.MeshPhongMaterial({vertexColors:true,specular:0x2b3036,shininess:46}),r=!!GFX.r;
 m.onBeforeCompile=s=>{if(jenis===0)Object.assign(s.uniforms,{uH:KILB.uH,uHn:KILB.uHn});s.uniforms.uP={value:kiTPelat()};if(!r&&jenis!==3)s.uniforms.uN={value:kiTPelatN()};s.vertexShader='attribute float aG;varying float vGl;varying vec3 vPa,vNa;varying mat3 vTO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=aG;vPa=position;vNa=normal;\n#ifdef USE_INSTANCING\nvTO=normalMatrix*mat3(instanceMatrix);\n#else\nvTO=normalMatrix;\n#endif');
  s.fragmentShader=(jenis===0?KILB.g:'')+`varying float vGl;varying vec3 vPa,vNa;varying mat3 vTO;uniform sampler2D uP;${r||jenis===3?'':`uniform sampler2D uN;
vec3 kN(vec3 p,vec3 w){vec2 a=texture2D(uN,p.zy).rg-.502,b=texture2D(uN,p.xz).rg-.502,c=texture2D(uN,p.xy).rg-.502;return vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c.x,c.y,0.)*w.z;}`}
vec3 k3(vec3 p,vec3 w){${r?'return texture2D(uP,w.x>.5?p.zy:w.y>.5?p.xz:p.xy).rgb;':'return texture2D(uP,p.zy).rgb*w.x+texture2D(uP,p.xz).rgb*w.y+texture2D(uP,p.xy).rgb*w.z;'}}
`+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
${jenis===0?'if(kS.y>16.5&&kS.y<20.2)kiLubang(kS.xz);':''}
vec3 wP=pow(abs(normalize(vNa)),vec3(8.));wP/=wP.x+wP.y+wP.z;float jr=length(vViewPosition),dk=1.-smoothstep(${r?'20.,70.':'70.,260.'},jr);
vec3 a1=k3(vPa*${(.052*skala).toFixed(4)},wP)${r?'':`,a2=k3(vPa*${(.21*skala).toFixed(4)}+.37,wP)`};float hP=a1.r${r?'':'*.62+a2.r*.38*dk+.225*(1.-dk)'};
${r||jenis===3?'':`{vec3 g=vTO*(kN(vPa*${(.052*skala).toFixed(4)},wP)*1.5+kN(vPa*${(.21*skala).toFixed(4)}+.37,wP)*.8*dk);normal=normalize(normal-(g-normal*dot(normal,g)));}`}
vec3 cat=diffuseColor.rgb;float nyala=smoothstep(.02,.2,vGl),jd=step(.6,vGl)*step(vGl,.8);
float kaca=step(cat.r*2.4,cat.b)*(1.-nyala),emas=smoothstep(.18,.34,cat.r-cat.b)*step(cat.g,cat.r)*smoothstep(.42,.56,cat.g/max(cat.r,.01))*(1.-nyala),tegak=1.-smoothstep(.35,.8,abs(normalize(vNa).y));
float nd=texture2D(uD,vec2((vPa.x+vPa.z)*.11,vPa.y*.021)*${skala.toFixed(2)}).g,nb=texture2D(uD,vPa.xz*.013+vPa.y*.009).b,nh=texture2D(uD,(wP.x>.5?vPa.zy:wP.y>.5?vPa.xz:vPa.xy)*.33).g;
cat*=mix(1.,.87+a1.b*.25,.85)*(.86+.28*nb);cat*=mix(1.,${r?'1.':'.94+a2.b*.12'},dk);cat*=mix(1.,smoothstep(.12,.5,hP)*.38+.62,mix(.6,1.,dk));
float noda=smoothstep(.52,.86,nd)*tegak*(.35+.65*smoothstep(.4,.75,a1.g+nh*.5));cat=mix(cat,cat*vec3(.50,.43,.37),noda*.34);
float kelupas=smoothstep(.70,.80,nh+(.5-hP)*.35)*(1.-kaca);cat=mix(cat,vec3(.52,.54,.57),kelupas*.22*dk);
diffuseColor.rgb=mix(cat,vec3(.012,.022,.034),kaca);
${jenis===0?`kA=mix(1.,.5,smoothstep(9.,16.6,kS.y)*(1.-smoothstep(16.8,17.4,kS.y))*step(abs(kS.z),139.))*mix(1.,.52+.48*smoothstep(20.,22.6,kS.y),step(20.02,kS.y));cat=diffuseColor.rgb;diffuseColor.rgb=mix(cat,vec3(.30,.17,.09)*(.6+nh),smoothstep(3.5,.6,kS.y)*step(-.5,kS.y)*smoothstep(.35,.75,nd)*.6*(1.-nyala));`:jenis===1?'kA=.5+.5*smoothstep(0.,1.7,vPa.y);':jenis===3?'diffuseColor.rgb=mix(vColor,diffuseColor.rgb,.3);noda=0.;hP=.5;':''}
diffuseColor.rgb*=1.-.9*nyala*(1.-jd);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02,.035,.05),jd);
kF=mix(mix(.07,.30,emas),.24,max(kaca,jd));kT=mix(vec3(1.),vec3(1.,.8,.42),emas);kG=clamp(mix(.62-noda*.4-(1.-smoothstep(.15,.5,hP))*.35+nb*.18,.98,max(kaca,jd)),.05,1.);
${jenis===3?'kF=.03;kG=.15;':''}totalEmissiveRadiance+=vColor*nyala*mix(1.,mix(1.15,.06,si),jd);`)};
 m.customProgramCacheKey=()=>'kapal4-'+jenis+skala+(r?'r':'');return kiPantul(m)}

/* ---------- landasan ---------- */
const kiDH=()=>HEMAT?1536:GFX.r?2048:GFX.g?4096:3072;// tinggi tekstur garis cat
// lubang lift di geladak: [x, z, setengah lebar, setengah panjang] setempat kapal; diisi gudang (wira_gudang.js)
const KILB={uH:{value:Array.from({length:11},()=>new THREE.Vector4(0,0,-1,-1))},uHn:{value:0},g:'uniform vec4 uH[11];uniform float uHn;\nvoid kiLubang(vec2 q){if(uHn>0.)for(int i=0;i<11;i++){vec2 d=abs(q-uH[i].xy);if(d.x<uH[i].z&&d.y<uH[i].w)discard;}}\n'};
function kiBahanDek(tM,tB,utuh=0){const m=new THREE.MeshPhongMaterial({color:0xffffff,specular:0x23282e,shininess:22}),r=!!GFX.r;m.userData={tM,tB};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uM:{value:tM},uB:{value:tB}},utuh?{}:{uH:KILB.uH,uHn:KILB.uHn});if(!r)s.uniforms.uN={value:kiTDerauN()};s.vertexShader='varying vec2 vD;varying vec3 vDx,vDz;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvD=position.xz;vDx=normalMatrix*vec3(1.,0.,0.);vDz=normalMatrix*vec3(0.,0.,1.);');
  s.fragmentShader=(utuh?'':KILB.g)+'varying vec2 vD;varying vec3 vDx,vDz;uniform sampler2D uM,uB'+(r?'':',uN')+';\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
${utuh?'':'kiLubang(vD);'}vec2 uv0=vec2((vD.x+52.)/104.,(vD.y+144.)/288.);float jr=length(vViewPosition),dk=1.-smoothstep(${r?'14.,55.':'30.,150.'},jr);
vec3 M=texture2D(uM,uv0).rgb,B=texture2D(uB,uv0).rgb;
// tepi cat ditajamkan menurut ukuran piksel di layar; topengnya sudah dihaluskan 1,5 texel sehingga tepinya lurus
float tp=length(fwidth(uv0*vec2(${(kiDH()*104/288).toFixed(1)},${kiDH().toFixed(1)}))),lb0=clamp(tp*.16,.025,.5);M=mix(smoothstep(.42-lb0,.42+lb0,M),M,smoothstep(.9,2.4,tp));
float bt=texture2D(uD,vD*.9).r,bc=texture2D(uD,vD*.061).g,bs=texture2D(uD,vD*.0127+.3).b,bh=texture2D(uD,vD*.31).g,jl=1.-smoothstep(14.9,15.1,abs(vD.x));
vec3 cat=mix(vec3(.205,.225,.25),vec3(.105,.115,.13),jl)*(.78+.5*bs)*(.84+.32*bc);cat*=mix(1.,.80+.40*bt,dk*.8);
// sambungan pelat, lubang pengikat pesawat
vec2 gs=(fract(vD/vec2(6.,9.)+.5)-.5)*vec2(6.,9.),g=abs(gs),fg=fwidth(vD)+.001;float sj=1.-smoothstep(.2,.7,fg.x),sb=max(1.-smoothstep(.02,.035+fg.x,g.x),1.-smoothstep(.02,.035+fg.y,g.y))*sj;cat*=1.-.62*sb;cat*=1.+.35*max(1.-smoothstep(.0,.02+fg.x,abs(g.x-.075)),1.-smoothstep(.0,.02+fg.y,abs(g.y-.075)))*sj*dk;
vec2 id=floor(vD/vec2(6.,9.)+.5);float nd=fract(sin(dot(id,vec2(12.98,78.23)))*4375.5);cat*=.9+.2*nd;
${r?'':'vec2 q=(fract(vD/vec2(6.,4.5))-.5)*vec2(6.,4.5);float rr=length(q);float lb=(smoothstep(.15,.12,rr)*(1.-step(rr,.1)*step(.03,abs(q.x*q.y)*20.)))*dk;cat=mix(cat,vec3(.03),lb*.9);cat=mix(cat,vec3(.4),smoothstep(.03,.0,abs(rr-.16))*dk*.35);'}
// jejak ban, oli, bekas hangus
cat*=1.-.62*B.g*(.55+.6*bh);cat*=1.-.55*B.b*smoothstep(.25,.7,bh+.25*bc);
float aus=smoothstep(.18,.52,bh*.55+bc*.6-B.g*.25);vec3 pt=vec3(.56,.58,.59),kn=vec3(.52,.335,.04),mr=vec3(.50,.045,.05);float ad=clamp(M.r+M.g+M.b,0.,1.);vec3 wc=(pt*M.r+kn*M.g+mr*M.b)/max(.001,M.r+M.g+M.b);cat=mix(cat,wc*(.8+.25*bt*dk+.1*bs),ad*mix(.72,.98,aus));
${r?'':`{float jh=1.-smoothstep(10.,70.,jr);vec2 q0=(texture2D(uN,vD*.9).rg-.502)*.55*(1.-ad*.5)*jh+(texture2D(uN,vD*.23).rg-.502)*.22*jh;q0+=sign(gs)*(1.-smoothstep(.0,.07,g))*-.55*jh*sj;q0-=normalize(q+1e-4)*smoothstep(.10,.14,rr)*(1.-smoothstep(.14,.19,rr))*.6*dk;normal=normalize(normal-vDx*q0.x-vDz*q0.y);}`}
float air=smoothstep(.56,.72,bs*.72+bc*.34)*(1.-.5*dk*bt);cat*=1.-.42*air;diffuseColor.rgb=cat;kA=1.-.72*B.r;kF=mix(.035,.13,air);kG=mix(.30,.95,air);
totalEmissiveRadiance+=cat*(1.-si)*vec3(.62,.72,.9)*.62;`)};
 m.customProgramCacheKey=()=>'kapaldek4'+utuh+(r?'r':'')+(HEMAT?'h':'');return kiPantul(m)}

/* ---------- lampu sesaat di badan kapal ---------- */
const KILM=[0,1,2,3].map(()=>({s:0,t:0,T:1,I:0,c:new THREE.Color()}));
function kiLampu(v,c,r=40,I=1.4,T=.3){if(GFX.r)return;let i=0;for(let k=1;k<4;k++)if(KILM[k].s<KILM[i].s)i=k;const q=KILM[i];q.T=q.t=T;q.I=q.s=I;q.c.setHex(c);KIU.L.value[i].set(v.x,v.y,v.z,r)}
function kiLampuTick(dt){KILM.forEach((q,i)=>{if(q.s<=0){KIU.C.value[i].set(0,0,0);return}q.t-=dt;const u=Math.max(0,q.t/q.T);q.s=q.I*u*u;KIU.C.value[i].set(q.c.r*q.s,q.c.g*q.s,q.c.b*q.s)})}

/* ---------- kubah langit dan awan di sekitar kapal ---------- */
const kiKubah=()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,32,20,0,6.2832,0,Math.PI*.53),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthWrite:false,uniforms:{sH:KIU.sH,sZ:KIU.sZ,sun:KIU.sun,si:KIU.si,o:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 sH,sZ,sun;uniform float si,o;varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(sH,sZ,pow(smoothstep(0.,.75,h),.8));float s=max(dot(n,sun),0.);c+=vec3(1.,.93,.78)*si*(pow(s,900.)*1.4+pow(s,60.)*.28+pow(s,7.)*.16);c=mix(c,sH,smoothstep(.09,0.,h));gl_FragColor=vec4(c,o);}'}));m.frustumCulled=false;m.userData.nc=true;m.renderOrder=-20;return m};
const KIAW=()=>GFX.r?0:GFX.g?34:18;
const kiAwan=()=>{const n=KIAW();if(!n)return null;const r=ACAK(77),t=cv(512,256,(g,w,h)=>{g.clearRect(0,0,w,h);for(let v=0;v<2;v++){const X=v*256+128;for(let i=0;i<150;i++){const u=r()*2-1,y=r(),R=(14+r()*30)*(1-Math.abs(u)*.55),x=X+u*(92-R*.4),Y=178-y*92*(1-u*u*.85),q=g.createRadialGradient(x-R*.2,Y-R*.3,0,x,Y,R),k=196+Math.round(59*Math.min(1,(200-Y)/80));q.addColorStop(0,`rgba(${k},${k},${Math.min(255,k+6)},.30)`);q.addColorStop(.55,`rgba(${k-6},${k-3},${Math.min(255,k+6)},.16)`);q.addColorStop(1,`rgba(${k-12},${k-8},${k},0)`);g.fillStyle=q;g.fillRect(x-R,Y-R,R*2,R*2)}}});
 const g=new THREE.PlaneGeometry(1,1),m=new THREE.InstancedMesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{x:{value:t},sH:KIU.sH,sun:KIU.sun,si:KIU.si,t:KIU.t,o:{value:0},p:{value:new THREE.Vector3()}},
  vertexShader:'uniform float t;uniform vec3 p;varying vec2 q;varying float a,l;void main(){vec4 I=instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz);I.x=mod(I.x+t*2.2+900.,1800.)-900.;vec4 c=viewMatrix*vec4(I.xyz+p,1.);float D=length(c.xyz);a=smoothstep(70.,190.,D)*smoothstep(900.,650.,length(I.xz));l=I.y;q=vec2((uv.x+step(.5,fract(s*.137)))*.5,uv.y);c.xy+=position.xy*vec2(s,h);gl_Position=projectionMatrix*c;}',
  fragmentShader:'uniform sampler2D x;uniform vec3 sH;uniform float si,o;varying vec2 q;varying float a,l;void main(){vec4 c=texture2D(x,q);float k=c.a*a*o;if(k<.01)discard;vec3 r=mix(sH*1.05,c.rgb*vec3(1.,.99,.97),.8*si);r=mix(vec3(.075,.105,.18)*(.6+.6*c.g),min(r,vec3(1.)),smoothstep(0.,.6,si));gl_FragColor=vec4(r,k*.9);}'}),n);
 const o=new THREE.Object3D();for(let i=0;i<n;i++){const A=r()*6.283,D=240+r()*600,s=130+r()*190;o.position.set(Math.sin(A)*D,i%3?26+r()*90:150+r()*130,Math.cos(A)*D);o.scale.set(s,s*(.34+r()*.12),1);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.frustumCulled=false;m.userData.nc=true;m.renderOrder=1;return m};
