/* =====================================================================
   HANGGAR UTAMA SABIT PERAK — ruang di dalam lambung kapal induk, tepat di bawah landasan.
   Satuan meter, sumbu kapal: +z haluan, -x sisi yang menghadap Kota Luna Raya, y 0 lantai hanggar.
     HSU        ukuran ruang, bukaan bertirai energi di sisi kota, lift geladak, bilik robot, meja jelajah
     hsRuangG() bentuk ruang (satu mesh), hsBahan() cahayanya dihitung sendiri: jalur lampu langit-langit, lampu bilik, cahaya dari bukaan
     hsPapanG() papan nama dan layar (satu gambar), hsTirai() tirai energi, hsDerek() derek yang berjalan, hsLiftG() lantai lift
   Dipakai hz_zzzzzzz_e_naik_sabit.js. Robot, awak, dan sampan ditaruh di sana, jadi berkas ini hanya bentuk diam.
   ===================================================================== */
const HSU={x0:-36,x1:30,z0:-20,z1:112,h:28,buka:[[-13,11],[25,51],[91,109]],ba:16.5,lift:[-30,79,5.05,6.95],bil:[-6,18,42,66,90],rx:15.5,meja:[-5,-6],lampu:[-22,-4,14]};
const HSW={w:0xc3cbd3,l:0x8f9ba7,m:0x66727f,d:0x434e5a,g:0x2a323b,k:0x14181d,e:0xe0a020,r:0xc4202b,b:0x4fb4ff,o:[1,.58,.16],h:[1,.95,.84],f:[.55,.88,1]};
const HSV={cL:{value:new THREE.Vector3()},t:KIU.t,sg:{value:0},st:{value:[...Array(9)].map(()=>new THREE.Vector4(0,0,1,0))},na:{value:1}};
const hsBahan=kiSekali(()=>{const r=!!GFX.r,H=HSU,f=v=>v.toFixed(2),bk=H.buka.map(([a,b])=>`o+=vec3(.34,.42,.6)*smoothstep(26.,0.,p.x-(${f(H.x0)}))*smoothstep(9.,0.,max(0.,max(${f(a)}-p.z,p.z-${f(b)})))*(.35+.65*max(0.,-N.x));`).join('');
 return new THREE.ShaderMaterial({side:THREE.DoubleSide,extensions:{derivatives:true},uniforms:{uD:{value:kiTDerau()},t:HSV.t,cL:HSV.cL,st:HSV.st,sg:HSV.sg},
 vertexShader:'attribute float aG;attribute vec3 color;varying vec3 p,n,c;varying float g;void main(){p=position;n=normal;c=color;g=aG;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform vec3 cL;uniform vec4 st[9];uniform float t,sg;uniform sampler2D uD;varying vec3 p,n,c;varying float g;
float jalur(vec2 q,float b){float d=min(min(abs(q.x-(${f(H.lampu[0])})),abs(q.x-(${f(H.lampu[1])}))),abs(q.x-(${f(H.lampu[2])})));vec2 e=vec2(d,abs(fract(q.y/12.)-.5)*12.);return (1.-smoothstep(.55,.6+b,e.x))*(1.-smoothstep(4.2,4.3+b*2.,e.y));}
vec3 cahaya(vec3 N){vec3 o=vec3(.42,.46,.53)*(.74+.26*N.y);
 for(int s=0;s<3;s++)for(int k=-1;k<2;k++){vec3 l=vec3(s==0?${f(H.lampu[0])}:s==1?${f(H.lampu[1])}:${f(H.lampu[2])},${f(H.h-1.4)},(floor(p.z/12.)+.5+float(k))*12.)-p;float r2=dot(l,l);o+=vec3(1.,.96,.88)*(max(0.,dot(N,l)/sqrt(r2))*.8+.2)*150./(210.+r2)*(1.-.5*sg);}
 {float z=(floor((p.z+18.)/24.)+.5)*24.-18.;vec3 l=vec3(22.,15.,z)-p;float r2=dot(l,l);o+=vec3(1.,.66,.34)*(max(0.,dot(N,l)/sqrt(r2))*.7+.3)*34./(46.+r2)*step(-20.,z)*step(z,100.);}
 ${bk}
 return o+vec3(.8,.05,.03)*sg*(.25+.25*sin(t*5.));}
void main(){vec3 N=normalize(n),V=normalize(cL-p);if(dot(N,V)<0.)N=-N;
 if(g>.4){gl_FragColor=vec4(c*(g>.95?1.12:.85+.27*sin(t*2.4+p.z*.7)),1.);return;}
 float lt=step(.9,N.y)*step(p.y,.05),ds=length(cL-p);vec2 u=abs(N.y)>.6?p.xz:abs(N.x)>.6?p.zy:p.xy;float nb=texture2D(uD,p.xz*.034+p.y*.05).b,nh=texture2D(uD,u*.31).g;vec3 a=c*(.84+.3*nh);
 vec2 fw=fwidth(u)+.001;
 if(lt>.5){vec2 q=abs(fract(p.xz/vec2(4.,6.)+.5)-.5)*vec2(4.,6.);float s=max(1.-smoothstep(.02,.03+fw.x,q.x),1.-smoothstep(.02,.03+fw.y,q.y))*(1.-smoothstep(.3,1.2,fw.x));a*=1.-.55*s;a*=.80+.34*nb;a*=1.-.3*smoothstep(.55,.8,texture2D(uD,p.xz*.017).g);${r?'':'vec2 b=(fract(p.xz/vec2(4.,3.))-.5)*vec2(4.,3.);float l=length(b),w=max(fw.x,fw.y)*1.2+.004,k=1.-smoothstep(.02,.12,max(fw.x,fw.y)),bi=(1.-smoothstep(.13,.13+w,l))*k;a=mix(a,a*.3,bi);a=mix(a,vec3(.2,.21,.23),max(.8*(1.-smoothstep(.012,.012+w,abs(l-.145)))*k,(1.-smoothstep(.016,.016+w,min(abs(b.x+b.y),abs(b.x-b.y))*.7071))*bi));'}}
 vec3 L=cahaya(N);
 float ao=mix(.45,1.,smoothstep(0.,2.4,min(p.x-(${f(H.x0)}),${f(H.x1)}-p.x)))*mix(.55,1.,smoothstep(0.,1.4,p.y)*.75+lt*.25+.25*step(3.,p.y))*mix(.7,1.,smoothstep(0.,3.,${f(H.h)}-p.y));
 if(lt>.5)for(int i=0;i<9;i++){float d=length(p.xz-st[i].xy)/st[i].z;ao*=1.-.72*st[i].w*(1.-smoothstep(.2,1.1,d));}
 vec3 o=a*L*ao;vec3 I=reflect(-V,N);float fr=.035+.55*pow(1.-clamp(dot(N,V),0.,1.),5.);
 if(lt>.5){float m=(${f(H.h-1.4)}-p.y)/max(.05,I.y);vec2 h=p.xz+I.xz*m;o+=vec3(1.,.96,.88)*jalur(h,1.2+nh*2.6)*fr*(1.-.6*nb)*1.7*ao;float w=(${f(H.x0)}-p.x)/min(-.05,I.x),y=p.y+I.y*w,z=p.z+I.z*w;if(I.x<0.&&y<${f(H.ba)}){float e=${H.buka.map(([a,b])=>`smoothstep(${f(a)}-1.,${f(a)}+1.,z)*smoothstep(${f(b)}+1.,${f(b)}-1.,z)`).join('+')};o+=vec3(.2,.42,.75)*e*fr*1.1;}}
 else o+=vec3(.55,.62,.7)*fr*.3;
 gl_FragColor=vec4(o,1.);}`})});
// ubin dinding: bidang tegak di x (sisi) atau z (ujung)
const hsBid=(ax,v,a,b,y0,y1,s)=>{const P=(u,y)=>ax==='x'?new THREE.Vector3(v,y,u):new THREE.Vector3(u,y,v);return krBidang(P(a,y0),P(b,y0),P(b,y1),P(a,y1),ax==='x'?new THREE.Vector3(s,0,0):new THREE.Vector3(0,0,s))};
const hsRuangG=()=>gget('hsb'+(GFX.r?'r':''),()=>{const R=new Rakit(),H=HSU,c=HSW,hm=!!GFX.r,k=krKotak,r=ACAK(907),{x0,x1,z0,z1,h}=H,zt=(z0+z1)/2,P=z1-z0,W=x1-x0,xt=(x0+x1)/2,b=(w,x,y,z,a,t,d,g=0,ro=[0,0,0])=>R.ta(k(a,t,d),w,[x,y,z],ro,1,{g}),ubin=(B,w,o={})=>{if(!hm)krUbin(R,B,w,r,Object.assign({a:3.4,a2:5,b:3},o))},bahaya=(x0_,z0_,x1_,z1_,l=.5)=>{const d=Math.hypot(x1_-x0_,z1_-z0_),n=Math.round(d/1.2),sx=Math.abs(x1_-x0_)>.1;for(let i=0;i<n;i++){const u=(i+.5)/n;b(i%2?c.e:c.k,x0_+(x1_-x0_)*u,.015,z0_+(z1_-z0_)*u,sx?d/n:l,.03,sx?l:d/n)}};
 /* lantai, langit-langit, garis jalan */
 b(0x6b7682,xt,-.1,zt,W,.2,P);b(0x39434e,xt,h+.05,zt,W,.1,P);
 [[-20.5,.5,c.e],[-19.7,.16,0xe7ecf0],[2.5,.5,c.e],[1.7,.16,0xe7ecf0]].forEach(([x,w,f])=>b(f,x,.012,zt+2,w,.024,P-10));for(let z=z0+12;z<z1-6;z+=7)b(0xe7ecf0,-9,.012,z,.3,.024,3.6);
 for(let i=0;i<7;i++){const z=4+i*15;[-1,1].forEach(s=>b(0xe7ecf0,-9+s*.8,.013,z+1.2,.26,.024,2.2,0,[0,-s*.75,0]))}
 /* rusuk, balok atap, jalur lampu, saluran udara */
 for(let z=z0+4;z<z1;z+=12){b(c.d,xt,h-.9,z,W,1.7,1);b(c.g,xt,h-1.9,z,W,.3,1.5);if(!hm)for(let x=x0+4;x<x1;x+=5.2)b(c.g,x,h-.9,z+.52,.3,1.5,.1,0,[0,0,(Math.round(x)%2?.7:-.7)]);
  [[x1-.6,-1],[x0+.6,1]].forEach(([x,s])=>{if(s>0&&H.buka.some(([a,q])=>z>a-1&&z<q+1)){b(c.d,x+.2,(h+H.ba)/2+1,z,1.5,h-H.ba-2,1.2);return}b(c.d,x,h/2,z,1.3,h,1.2);b(c.l,x+s*.7,3.2,z,.16,6.4,.9);b(c.o,x+s*.8,4.4,z,.06,1.6,.2,1);b(c.g,x+s*1,h-2.6,z,2.6,.7,.9,0,[0,0,s*.65])})}
 for(let i=Math.ceil(z0/12);i<z1/12-.5;i++){const z=(i+.5)*12;if(z>z1-3)continue;H.lampu.forEach(x=>{b(c.h,x,h-1.55,z,1.1,.1,8.4,1);b(c.w,x,h-1.4,z,1.5,.24,8.8);if(!hm)[-1,1].forEach(s=>b(c.g,x+s*.5,h-.8,z,.08,1.2,.08))})}
 [[-13,1.1,c.l],[5.4,1.1,c.l],[24.5,.7,c.m]].forEach(([x,q,f])=>R.ta(cylG(q,q,P-1,hm?8:18),f,[x,h-1.9-q*.6,zt],[Math.PI/2,0,0]));if(!hm)for(let z=z0+6;z<z1;z+=9)[-13,5.4].forEach(x=>R.ta(cylG(1.2,1.2,.4,18),c.w,[x,h-2.56,z],[Math.PI/2,0,0]));
 [[-29,.16,c.e],[-28.4,.12,c.r],[-27.9,.12,c.w]].forEach(([x,q,f])=>R.ta(cylG(q,q,P-1,6),f,[x,h-2.4,zt],[Math.PI/2,0,0]));
 /* dinding sisi robot (x1): alas gelap, dua baris pelat, jembatan servis */
 b(0x4b5763,x1+.1,h/2,zt,.2,h,P);[[.2,4.4,c.m],[4.6,9.2,c.l],[11.4,17.6,c.w],[17.8,24.4,c.l]].forEach(([a,q,w])=>ubin(hsBid('x',x1,z0+.4,z1-.4,a,q,-1),w));
 b(c.d,x1-1.3,9.8,zt,2.6,.3,P-1);b(c.e,x1-2.6,9.8,zt,.08,.34,P-1);[10.5,11].forEach(y=>b(c.e,x1-2.55,y,zt,.07,.07,P-1));for(let z=z0+2;z<z1;z+=hm?6:3)b(c.e,x1-2.55,10.45,z,.07,1.1,.07);
 /* dinding sisi kota (x0): bukaan berbingkai, pelat di antaranya */
 {let a=z0;const L=[...H.buka,[z1,z1]];L.forEach(([p,q])=>{if(p-a>.5){const m=(a+p)/2;b(0x4b5763,x0-.1,h/2,m,.2,h,p-a);[[.2,4.4,c.m],[4.6,10,c.l],[10.2,17,c.w]].forEach(([y,Y,w])=>ubin(hsBid('x',x0,a+.3,p-.3,y,Y,1),w))}a=q});b(0x4b5763,x0-.1,(h+H.ba)/2,zt,.2,h-H.ba,P);ubin(hsBid('x',x0,z0+.4,z1-.4,17.4,24.4,1),c.l);
  H.buka.forEach(([p,q],i)=>{const m=(p+q)/2,l=q-p;b(c.w,x0+.2,H.ba+.5,m,2.2,1.6,l+3);b(c.w,x0+.2,.35,m,2.2,.7,l+3);[-1,1].forEach(s=>{const z=m+s*(l/2+.7);b(c.w,x0+.2,H.ba/2,z,2.2,H.ba+2,1.5);b(c.o,x0+1.35,H.ba/2+.6,z,.1,H.ba-3,.34,1);b(c.k,x0+1.32,H.ba/2+.6,z,.08,H.ba-2.4,.7);b(c.f,x0+.2,H.ba/2,m+s*(l/2-.12),1.4,H.ba-.4,.14,1)});b(c.f,x0+.2,H.ba-.36,m,1.4,.12,l,1);b(c.f,x0+.2,.76,m,1.4,.1,l,1);const n=Math.round(l/1.4);for(let j=0;j<n;j++)b(j%2?c.e:c.k,x0+1.33,.42,p+(j+.5)*l/n,.06,.46,l/n);for(let j=0;j<n;j++)b(j%2?c.e:c.k,x0+1.33,H.ba+.5,p+(j+.5)*l/n,.06,.7,l/n);
   b(c.r,x0+1.6,H.ba+1.8,p+1.2,.5,.5,.5,1);b(c.r,x0+1.6,H.ba+1.8,q-1.2,.5,.5,.5,1)})}
 /* lift geladak: empat tiang, rel, garis bahaya */
 {const[x,z,w,l]=H.lift;[-1,1].forEach(s=>[-1,1].forEach(e=>{b(c.w,x+s*(w+.5),h/2,z+e*(l+.5),.7,h,.7);b(c.f,x+s*(w+.12),h/2,z+e*(l+.5),.08,h-3,.2,1);if(!hm)for(let y=2;y<h-2;y+=2.4)b(c.d,x+s*(w+.5),y,z+e*(l+.5),.8,.24,.8)}));bahaya(x+w+.9,z-l-1,x+w+.9,z+l+1,.7);bahaya(x-w,z-l-.9,x+w,z-l-.9,.7);bahaya(x-w,z+l+.9,x+w,z+l+.9,.7);
  // bibir lubang di langit-langit
  [-1,1].forEach(s=>{b(c.e,x+s*(w+.3),h-.5,z,.5,1.2,l*2+1);b(c.e,x,h-.5,z+s*(l+.3),w*2+1,1.2,.5)});b(c.d,x+w+2.6,1.1,z-l-1.6,.9,2.2,.7);b(c.f,x+w+2.6,1.7,z-l-1.24,.6,.5,.06,1);b([.4,1,.55],x+w+2.4,1.1,z-l-1.24,.16,.16,.06,1);b([1,.35,.25],x+w+2.8,1.1,z-l-1.24,.16,.16,.06,1)}
 /* bilik robot: menara penyangga, jembatan bertingkat, lengan penahan, lantai bulat */
 H.bil.forEach((z,i)=>{const X=x1-3.2,g=[0x3ff5dd,0xffe14a,0xffb347,0x5ab4ff,0xffd86b][i];[-1,1].forEach(s=>{const Z=z+s*10.6;[[X+1.6,0],[X-1.6,0]].forEach(([x])=>[-.9,.9].forEach(e=>b(c.w,x,11.5,Z+e,.42,23,.42)));for(let y=2.5,q=0;y<22;y+=3.4,q++){b(c.d,X,y,Z,3.4,.24,2.1);if(!hm){b(c.l,X-1.62,y+1.7,Z,.16,4.6,.16,0,[(q%2?1:-1)*.5,0,0]);b(c.l,X,y+1.7,Z-s*.95,4.4,.16,.16,0,[0,0,(q%2?1:-1)*.82])}}
    [6,12.8,19.6].forEach((y,q)=>{const p=q===1?5.4:4.4;b(c.d,X-3.4,y,Z-s*(1.2),p,.26,2.6);b(c.e,X-3.4,y,Z-s*2.5,p,.3,.08);[.55,1.05].forEach(e=>b(c.e,X-3.4,y+e,Z-s*2.46,p,.06,.06));if(!hm)for(let e=0;e<5;e++)b(c.e,X-3.4-p/2+e*p/4,y+.55,Z-s*2.46,.06,1.1,.06);b(hexC(g),X-3.4,y-.17,Z-s*1.2,p-.6,.06,.16,1)});
    // lengan penahan berengsel
    const y=i===1||i===3?6.6:13.4;b(c.w,X-1.4,y,Z-s*2.6,1.3,1.1,3.2);b(c.e,X-2.6,y,Z-s*4,1,.8,.8);b(c.d,X-3.6,y,Z-s*4.6,2,.5,.5,0,[0,s*.5,0]);R.ta(cylG(.5,.5,1.4,hm?8:14),c.g,[X-2.6,y,Z-s*4]);b(hexC(g),X-1.6,2,Z-s*1,.1,2.4,.5,1)});
  b(c.w,X+.4,23.4,z,1.6,1.5,23);b(c.k,X-.45,23.4,z,.1,1.1,12.6);b(c.h,X-1.2,22.4,z,1.2,.16,16,1);
  [[8.4,.34,c.e],[7.7,.16,0xe7ecf0]].forEach(([q,t,w])=>R.ta(gget('hscc'+q+t,()=>new THREE.RingGeometry(q-t,q,hm?28:56).rotateX(-Math.PI/2)),w,[H.rx,.02,z]));R.ta(gget('hscd',()=>new THREE.CircleGeometry(7.3,40).rotateX(-Math.PI/2)),0x4a5561,[H.rx,.012,z]);for(let q=0;q<8;q++){const a=q*.7854+.39;R.ta(k(1.6,.03,.5),hexC(g),[H.rx+Math.cos(a)*8.9,.02,z+Math.sin(a)*8.9],[0,-a,0],1,{g:.9})}
  if(i<4)bahaya(4.5,z+12,x1-5,z+12,.5);
  // selang tenaga dari langit-langit dan gerobak alat
  if(!hm){[-1,1].forEach(s=>R.ta(tabung([[X+1,20,z+s*5,.16],[X-3,16,z+s*4.4,.16],[X-4.6,18.4,z+s*3.2,.16]],14,6),s>0?c.k:c.r));}
  b(c.r,X-8.6,.95,z+9.4,1.5,1.1,.9);b(c.d,X-8.6,.25,z+9.4,1.6,.24,1);[.72,1.04,1.34].forEach(y=>b(c.w,X-8.6,y,z+8.93,1.3,.06,.05));b(c.w,X-8.6,1.56,z+9.4,1.6,.08,1)});
 /* dinding buritan (z0): ruang kendali dua tingkat dan layar besar */
 b(0x4b5763,xt,h/2,z0-.1,W,h,.2);[[.2,4.6,c.m],[4.8,10,c.l],[20,24.4,c.l]].forEach(([a,q,w])=>ubin(hsBid('z',z0,x0+.4,x1-.4,a,q,1),w));
 {const y=11;krTumpuk(R,krKotakP(-22,14,z0,z0+5.4,[0,0,2.4,2.4]),[[.8,y-1.2],[0,y,c.w],[0,y+1.4,c.w],[.4,y+1.6,c.k],[.4,y+4.6,c.k],[0,y+4.9,c.k],[0,y+6.6,c.w],[1.4,y+7.6,c.l]],{atap:c.d,alas:c.g});for(let i=0;i<10;i++){const x=-19.6+i*3.45;b([.62,.86,1],x,y+3.1,z0+5.06,2.9,2.4,.06,.75);if(!hm){b(c.k,x+.4,y+2.5,z0+5.12,.9,1.3,.05);R.ta(sphG(.32,10,8),c.k,[x+.4,y+3.45,z0+5.1],[0,0,0],[1,1,.3])}}b(c.o,-4,y+.7,z0+5.46,30,.22,.08,1);b(c.r,-4,y+5.8,z0+5.46,20,.5,.08);
  [-23.4,15.4].forEach((x,i)=>{for(let q=0;q<14;q++)b(c.d,x,.4+q*.78,z0+13-q*.62,2,.12,.72);[-1,1].forEach(s=>{b(c.e,x+s*1,6.6,z0+8.6,.07,.07,13.6,0,[.9,0,0]);b(c.w,x+s*1.05,5.5,z0+8.6,.12,.4,13.4,0,[.9,0,0])});b(c.d,x,y-.1,z0+2.4,2.4,.24,4.8)})}
 /* dinding haluan (z1): pintu geser raksasa bergambar lambang */
 b(0x4b5763,xt,h/2,z1+.1,W,h,.2);{const x=-3,w=17,t=22;[-1,1].forEach(s=>{for(let j=0;j<5;j++)b(j%2?c.l:c.w,x+s*(w/2+.1),2.2+j*4.4,z1-.55,w-.1,4.2,.9);for(let j=0;j<4;j++)b(c.d,x+s*(3+j*4),t/2,z1-1.15,.7,t,.4);b(c.w,x+s*(w+1.4),t/2+.6,z1-.9,2.4,t+3,1.8);b(c.o,x+s*(w+1.4),t/2,z1-1.84,.5,t-3,.08,1);b([1,.35,.2],x+s*(w+1.4),t+2.6,z1-1.6,.8,.8,.8,1)});b(c.w,x,t+1.2,z1-.9,w*2+4,2.4,1.8);for(let j=0;j<28;j++)b(j%2?c.e:c.k,x-w+(j+.5)*w*2/28,t+.3,z1-1.84,w*2/28,.6,.06);b(c.k,x,t/2,z1-1.1,.24,t,.3);bahaya(x-w,z1-3,x+w,z1-3,.8);[[x0+1,x-w-3],[x+w+3,x1-1]].forEach(([a,q])=>[[.2,4.4,c.m],[4.6,11,c.l],[11.2,20,c.w]].forEach(([y,Y,f])=>ubin(hsBid('z',z1,a,q,y,Y,-1),f)))}
 /* meja jelajah: alas bertingkat dengan cincin cahaya; hologramnya terpisah */
 {const[x,z]=H.meja,n=hm?20:44;R.ta(cylG(4.6,5,.24,n),c.m,[x,.12,z]);R.ta(TRS(4.7,.06,6,n),c.f,[x,.25,z],[Math.PI/2,0,0],1,{g:1});R.ta(gget('hsmj'+n,()=>bubut(tajam([[1.2,0],[1.5,.1],[1.1,.5],[1.2,.75],[2.2,.98],[2.3,1.1],[2.1,1.16],[1.9,1.1],[0,1.1]]),n)),(X,Y)=>Y>1.12?c_(c.w):Y>.9?c_(c.l):c_(c.d),[x,.24,z]);R.ta(TRS(1.96,.05,6,n),c.o,[x,1.39,z],[Math.PI/2,0,0],1,{g:1});R.ta(cylG(1.86,1.86,.03,n),[.1,.32,.5],[x,1.36,z],[0,0,0],1,{g:.7});for(let i=0;i<6;i++){const a=i*1.047+.5;R.di([x,.24,z],[0,a,0],1,q=>{q.ta(pelat(.9,.1,.5,.04),c.k,[0,1.05,2.6],[.5,0,0]);q.ta(k(.74,.02,.34),i%2?c.f:[.5,1,.6],[0,1.11,2.62],[.5,0,0],1,{g:.9});q.ta(k(.12,.9,.12),c.d,[0,.55,2.55])})}}
 /* barang di sisi kota: rak suku cadang, tangki, tumpukan peti, gerobak rudal, troli */
 const rak=(x,z)=>{b(c.g,x,2.2,z,1.3,4.4,5);for(let i=0;i<5;i++)b(c.e,x+.1,.35+i*1,z,1.36,.08,4.9);for(let i=0;i<(hm?6:16);i++)b([c.r,0x3f86e8,c.e,0x4b8f5a,c.w][i%5],x+.24,.72+(i%4)*1,z-2+(i*.97)%4.1,.9,.62,.7)};rak(x0+1.3,15);rak(x0+1.3,20.6);rak(x0+1.3,56);rak(x0+1.3,61.6);
 [[-33.6,66.6],[-33.6,69],[-31.2,66.6]].forEach(([x,z])=>{R.ta(cylG(1,1,2.8,hm?10:20),0xdfe5ea,[x,1.6,z]);R.ta(sphG(1,hm?10:20,8),0xdfe5ea,[x,3,z],[0,0,0],[1,.45,1]);R.ta(cylG(1.03,1.03,.34,hm?10:20),0x3f86e8,[x,2.2,z]);R.ta(cylG(1.1,1.1,.2,hm?10:20),c.d,[x,.1,z])});
 [[-24.6,17,3],[-23,63.6,4],[-32,86.6,2],[23,-16,3],[-31,-16.6,4],[-23.4,108,3]].forEach(([x,z,n])=>{for(let i=0;i<n+2;i++)klPeti(R,x+(i%2)*2.1-(i>3?1:0),i>3?1.9:0,z+(i>>1)%2*2.1,1.85,r)});
 if(!hm){[[-25,20],[-12,58],[-26.5,-14]].forEach(([x,z],i)=>R.di([x,0,z],[0,i*1.9+.4,0],1,q=>i===1?kpGerobak(q,1):kpTraktor(q,1)));[[-33.8,17.8],[-33.8,59]].forEach(([x,z])=>klTangga(R,x+1.6,0,z,4.4,Math.PI/2));for(let i=0;i<8;i++){const z=i<4?12+i*3.4:53+(i-4)*3.4;R.ta(tabung([[x0+.5,12.2,z,.08],[x0+1.2,11.2,z+1.2,.08],[x0+.5,12.2,z+2.4,.08]],8,5),i%2?c.k:c.r)}}
 return R.jadi()});
/* ---------- papan nama dan layar ---------- */
const hsPapanT=kiSekali(()=>cv(HEMAT?1024:2048,HEMAT?512:1024,(c,W,H)=>{const k=W/2048,T=(t,x,y,s,f='#f4f7fa',a='center',w='900')=>{c.font=`${w} ${s*k}px "Arial Black",Nunito,sans-serif`;c.fillStyle=f;c.textAlign=a;c.textBaseline='middle';c.fillText(t,x*k,y*k)},K=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x*k,y*k,w*k,h*k)};K(0,0,2048,1024,'#10161d');
  // baris 1: nama bilik (5 x 400), baris 2: judul, baris 3: layar peta, lambang
  RKID.forEach((id,i)=>{const x=i*404;K(x+2,2,400,92,'#141b23');K(x+2,2,14,92,['#3ff5dd','#ffe14a','#ffb347','#5ab4ff','#ffd86b'][i]);T(String(i+1),x+52,50,64,'#e2a21d');T(RKS[id].n,x+232,50,RKS[id].n.length>7?40:52)});
  K(0,100,1200,130,'#141b23');T('HANGGAR UTAMA · SABIT PERAK',600,146,58);T('Rumah robot dan awak Luna Raya',600,202,34,'#8fd8ff','center','800');K(1210,100,410,130,'#e2a21d');T('LIFT GELADAK',1415,146,46,'#15181c');T('Naik ke landasan',1415,198,32,'#15181c','center','800');K(1630,100,410,130,'#c4202b');T('AWAS',1835,146,58);T('Robot bergerak',1835,200,34,'#fff','center','800');
  // peta jelajah
  {const x=0,y=240,w=1200,h=560;const g=c.createLinearGradient(0,y*k,0,(y+h)*k);g.addColorStop(0,'#06142a');g.addColorStop(1,'#0c2a4c');c.fillStyle=g;c.fillRect(x*k,y*k,w*k,h*k);const r=ACAK(9);for(let i=0;i<260;i++){c.fillStyle=`rgba(200,230,255,${.2+r()*.7})`;c.fillRect((x+r()*w)*k,(y+r()*h)*k,(1+r()*2)*k,(1+r()*2)*k)}const O=(a,b,s,f,n,q)=>{c.fillStyle=f;c.beginPath();c.arc(a*k,b*k,s*k,0,7);c.fill();T(n,a,b+s+22,24,'#cfeaff','center','800');if(q){c.strokeStyle='#e8c88a';c.lineWidth=6*k;c.beginPath();c.ellipse(a*k,b*k,s*1.8*k,s*.5*k,-.3,0,7);c.stroke()}};
   [180,330,480,640,820].forEach(q=>{c.strokeStyle='rgba(110,200,255,.28)';c.lineWidth=2*k;c.beginPath();c.ellipse(120*k,520*k,q*k,q*.42*k,0,-1.2,1.2);c.stroke()});O(120,520,62,'#ffc84a','Matahari');O(330,430,15,'#b9a08a','Merkurius');O(430,600,24,'#e8b06a','Venus');O(600,470,28,'#4aa3ff','Bumi');O(652,430,9,'#dfe6ee','Bulan');O(760,610,20,'#e0683c','Mars');O(900,420,52,'#d8a878','Jupiter');O(1080,580,38,'#e6cf9a','Saturnus',1);
   c.strokeStyle='#5bffd0';c.setLineDash([14*k,10*k]);c.lineWidth=4*k;c.beginPath();c.moveTo(652*k,430*k);c.quadraticCurveTo(780*k,300*k,900*k,420*k);c.quadraticCurveTo(1000*k,520*k,1080*k,580*k);c.stroke();c.setLineDash([]);T('PETA JELAJAH',30,276,38,'#5bffd0','left');T('Jalur: Bulan · Jupiter · Saturnus',30,768,28,'#9fd8ff','left','800')}
  K(1210,240,830,560,'#1a222b');klLambang(c,1625*k,480*k,230*k,'#dfe6ec');T('LR-01',1625,736,96,'#dfe6ec');
  K(0,810,1000,100,'#141b23');T('MEJA JELAJAH  ·  Nakhoda Ratih',500,860,46,'#8fd8ff');K(1010,810,1030,100,'#141b23');T('TIRAI ENERGI: udara tetap di dalam',1525,860,44,'#8fd8ff')}));
function hsPapanG(){return gget('hsbpapan',()=>{const T={p:[],n:[],u:[],i:[]},H=HSU,q=(x,y,z,w,h,ry,[a,b,c,d])=>{const o=T.p.length/3,s=Math.sin(ry),k=Math.cos(ry);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([u,v])=>{T.p.push(x+k*u*w/2,y+v*h/2,z-s*u*w/2);T.n.push(s,0,k);T.u.push((u<0?a:c)/2048,1-(v<0?d:b)/1024)});T.i.push(o,o+1,o+2,o,o+2,o+3)};
 H.bil.forEach((z,i)=>q(H.x1-3.72,23.4,z,12.2,1.06*2.6,-Math.PI/2,[i*404+2,2,i*404+402,94]));
 q(-4,24.2,H.z0+1.4,26,2.8,0,[0,100,1200,230]);q(-4,5.9,H.z0+.7,20,9.3,0,[0,240,1200,800]);const[x,z,w,l]=H.lift;q(x,8.2,z-l-1,7.6,2.4,Math.PI,[1210,100,1620,230]);q(x+w+1.1,8.2,z,7.6,2.4,Math.PI/2,[1210,100,1620,230]);q(-28,9.4,H.z1-.62,9,2.9,Math.PI,[1630,100,2040,230]);q(23,9.4,H.z1-.62,9,2.9,Math.PI,[1630,100,2040,230]);q(-3,12,H.z1-1.4,19,12.8,Math.PI,[1210,240,2040,800]);
 [31.6+0,-1,100].forEach((m,i)=>{const[a,b]=H.buka[[1,0,2][i]];q(H.x0+1.4,H.ba+2.6,(a+b)/2,14,1.4,Math.PI/2,[1010,810,2040,910])});q(H.meja[0],3.9,H.z0+7,0.001,.001,0,[0,810,1000,910]);
 const g=krGeo(T.p,T.n,T.i);g.setAttribute('uv',new THREE.Float32BufferAttribute(T.u,2));return g})}
const hsPapanM=kiSekali(()=>new THREE.MeshBasicMaterial({map:hsPapanT(),fog:false}));
/* ---------- tirai energi: kisi segi enam tipis yang berdenyut ---------- */
const hsTiraiM=kiSekali(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:KIU.t},vertexShader:'varying vec3 q;varying vec2 w;void main(){q=position;w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t;varying vec3 q;varying vec2 w;void main(){vec2 p=q.zy*.55,r=vec2(1.,1.732),h=r*.5,a=mod(p,r)-h,b=mod(p-h,r)-h,g=dot(a,a)<dot(b,b)?a:b;g=abs(g);float d=max(dot(g,normalize(vec2(1.,1.732))),g.x),e=smoothstep(.44,.5,d);vec2 s=min(w,1.-w);float tp=1.-smoothstep(0.,.09,min(s.x,s.y));float l=.5+.5*sin(q.y*1.3-t*2.2+sin(q.z*.6+t)*.8);gl_FragColor=vec4(vec3(.25,.62,1.)*(e*.10*(.35+.65*l)+tp*.34+.022+.03*l*l),1.);}'});m.toneMapped=false;return m});
const hsTiraiG=()=>gget('hsbtirai',()=>{const P=[],N=[],U=[],I=[];HSU.buka.forEach(([a,b])=>{const o=P.length/3;[[a,.7],[b,.7],[b,HSU.ba],[a,HSU.ba]].forEach(([z,y],i)=>{P.push(HSU.x0+.2,y,z);N.push(1,0,0);U.push(i===1||i===2?1:0,i>1?1:0)});I.push(o,o+1,o+2,o,o+2,o+3)});const g=krGeo(P,N,I);g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return g});
/* ---------- derek langit-langit ---------- */
const hsDerekG=()=>gget('hsbderek',()=>{const R=new Rakit(),c=HSW,H=HSU,k=krKotak,W=H.x1-H.x0-4,x=(H.x0+H.x1)/2,y=H.h-4.4;[-1,1].forEach(s=>{R.ta(k(W,1.3,.5),c.e,[x,y,s*1.4]);R.ta(k(W,.16,.8),c.d,[x,y-.7,s*1.4]);R.ta(k(1.4,1.2,5),c.d,[x+s*W/2,y+.6,0]);R.ta(k(.3,.4,.3),[1,.4,.2],[x+s*(W/2-1),y-.9,1.4],[0,0,0],1,{g:1})});if(!GFX.r)for(let i=0;i<12;i++)R.ta(k(.14,.14,3.4),c.g,[x-W/2+3+i*5,y+.3,0],[0,(i%2?1:-1)*.7,0]);return R.jadi()});
const hsKaitG=()=>gget('hsbkait',()=>{const R=new Rakit(),c=HSW,k=krKotak;R.ta(pelat(3,1.3,3.6,.2),c.w,[0,0,0]);R.ta(k(2.4,.3,2.8),c.r,[0,.7,0]);[-.5,.5].forEach(s=>R.ta(cylG(.05,.05,7,5),c.k,[s,-4,0]));R.ta(pelat(1.6,1,.9,.15),c.e,[0,-7.7,0]);R.ta(TRS(.5,.13,8,18),c.l,[0,-8.8,0]);R.ta(k(.3,.3,.06),[.4,1,.6],[0,0,1.84],[0,0,0],1,{g:1});return R.jadi()});
/* ---------- lantai lift: atasnya landasan (memakai bahan geladak), bawahnya rangka ---------- */
const hsLiftG=()=>gget('hsblift',()=>{const R=new Rakit(),c=HSW,[,,w,l]=HSU.lift,k=krKotak;R.ta(k(w*2,.5,l*2),c.d,[0,-.27,0]);for(let i=0;i<9;i++)R.ta(k(w*2-.4,.5,.3),c.l,[0,-.7,-l+.8+i*(l*2-1.6)/8]);[-1,1].forEach(s=>{R.ta(k(.4,1,l*2-.4),c.w,[s*(w-.5),-.8,0]);R.ta(k(.08,.18,l*2-.4),c.o,[s*(w+.01),-.3,0],[0,0,0],1,{g:1});R.ta(k(w*2-.4,.18,.08),c.o,[0,-.3,s*(l+.01)],[0,0,0],1,{g:1})});return R.jadi()});
