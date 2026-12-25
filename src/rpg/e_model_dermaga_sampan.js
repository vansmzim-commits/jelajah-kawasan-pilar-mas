/* =====================================================================
   DERMAGA SAMPAN PERAK — tempat naik kapal jemputan di Luna Raya, dan tanda-tandanya di geladak Sabit Perak.
   Satuan meter, pusat dermaga di (0,0): jalan datang dari -x, hidung sampan menghadap +x.
     DSU          ukuran: R jari-jari landasan, h tingginya, pelat[] jalan setapak
     dsG()        landasan, gapura, halte kaca, tiang lampu, alas hologram, jalan setapak
     dsTandaG(k)  tanda bergambar: 'bawah' di dermaga, 'atas' di geladak (letaknya dalam meter kapal)
     dsHoloG(), dsHoloM()  hologram Sabit Perak yang berputar di samping gapura
   ===================================================================== */
const DSU={R:12.5,h:.35,jalan:[-53,-14.6],gapura:-14.8,halte:[-19.6,-8.6],holo:[-19.4,6.6],tiang:[[-9.6,-10.2],[-9.6,10.2],[9.8,-10],[9.8,10]]};
const dsG=()=>gget('nsbd'+(GFX.r?'r':''),()=>{const R=new Rakit(),c=KLNC,hm=!!GFX.r,k=krKotak,n=hm?32:64,D=0x434d58,L=0x8f9ba7,W=0xd5dbe1,E=0xe0a020,F=[.55,.88,1],{R:q,h}=DSU,b=(w,x,y,z,a,t,d,g=0,ro=[0,0,0])=>R.ta(k(a,t,d),w,[x,y,z],ro,1,{g});
 /* landasan bertingkat dengan parit lampu */
 R.ta(gget('nsbl'+n,()=>bubut(tajam([[q+1.5,-.3],[q+1.35,.02],[q+.2,h-.04],[q,h],[q-.5,h],[q-.55,h-.06],[q-.85,h-.06],[q-.9,h],[0,h]]),n)),(X,Y,Z)=>{const r=Math.hypot(X,Z);return r>q+.1?c_(L):r>q-.52?c_(W):r>q-.88?c_(F):c_(D)},[0,0,0]);
 for(let i=0;i<8;i++){const a=i*.7854;R.ta(k(q*.86,.012,.07),0x2a323b,[Math.cos(a)*q*.5,h+.004,-Math.sin(a)*q*.5],[0,a,0])}
 for(let i=0;i<24;i++){const a=i*.2618;R.ta(k(.34,.09,.34),W,[Math.cos(a)*(q-.25),h+.02,Math.sin(a)*(q-.25)],[0,-a,0]);R.ta(k(.18,.07,.18),i%2?F:[1,.72,.3],[Math.cos(a)*(q-.25),h+.08,Math.sin(a)*(q-.25)],[0,-a,0],1,{g:1})}
 for(let i=0;i<20;i++){const a=i*.314+.157;if(Math.abs(Math.PI-a)<.3)continue;R.ta(k(.5,.03,1.7),i%2?E:0x1c2229,[Math.cos(a)*(q-1.7),h+.012,Math.sin(a)*(q-1.7)],[0,-a,0])}
 /* landai masuk dan jalan setapak berlampu */
 b(L,-q-1.1,.16,0,2.9,.08,4.4,0,[0,0,.115]);[-1,1].forEach(s=>b(E,-q-1.1,.22,s*2.15,2.9,.08,.14,0,[0,0,.115]));
 {const[x0,x1]=DSU.jalan,m=Math.round((x1-x0)/2.4);for(let i=0;i<m;i++){const x=x0+(i+.5)*2.4;b(i%4===3?L:0xaab4be,x,.05,0,2.26,.12,3.4);if(!hm)[-1,1].forEach(s=>b(D,x,.115,s*1.5,2.1,.02,.18));if(i%2===0)[-1,1].forEach(s=>{b(W,x,.2,s*1.95,.22,.4,.22);b(F,x,.44,s*1.95,.24,.1,.24,1)})}}
 /* gapura: dua menara bersayap, palang papan nama, sabit menyala di puncak */
 {const x=DSU.gapura;[-1,1].forEach(s=>{const z=s*4.1;krTumpuk(R,krKotakP(x-.8,x+.8,z-.75,z+.75,.3),[[-.16,0],[-.16,.5,c.d],[0,.6,W],[0,2.2,W],[.1,2.3,L],[.1,5.6,W],[-.1,5.8,L],[-.1,6.9,W],[.2,7.3,L]],{atap:c.d});b(0xc4202b,x-.76,3.9,z,.08,2.8,.5);b(F,x-.82,3.9,z,.04,2.4,.16,1);b(F,x+.82,3.9,z,.04,2.4,.16,1);b(D,x,1.4,z-s*.8,1,.9,.16);b([.4,1,.6],x-.2,1.55,z-s*.9,.3,.2,.04,1);
   // sayap miring ke luar
   for(let i=0;i<3;i++)R.di([x,4.4+i*1.1,z+s*.7],[s*(-.5+i*.12),0,0],1,p=>p.ta(pelat(.34,.42,2.9-i*.6,.06),i===1?0xc4202b:W,[0,0,s*1.3]))});
  b(W,x,6.9,0,1.1,1.7,7.4);b(D,x,5.94,0,1,.24,7.4);b(D,x,7.86,0,.9,.24,6.6);b(F,x-.1,5.78,0,.3,.08,7,1);
  R.ta(gget('nsbsb',()=>{const s=new THREE.Shape(),r=1.35,m=hm?14:30;for(let i=0;i<=m;i++){const a=.87+4.54*i/m+.5;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}for(let i=0;i<=m;i++){const a=-1.386-3.511*i/m,x=.5+Math.cos(a)*.779,y=Math.sin(a)*.779;s.lineTo((x*Math.cos(.5)-y*Math.sin(.5))*r,(x*Math.sin(.5)+y*Math.cos(.5))*r)}const g=new THREE.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:hm?12:28});g.translate(0,0,-.15);g.rotateY(Math.PI/2);return g}),[.8,.93,1],[x,9.6,0],[0,0,0],1,{g:.85});b(W,x,8.12,0,.4,.5,.6)}
 /* halte kaca dengan bangku */
 R.di([DSU.halte[0],0,DSU.halte[1]],[0,0,0],1,p=>{const q_=(w,x,y,z,a,t,d,g=0,ro=[0,0,0])=>p.ta(k(a,t,d),w,[x,y,z],ro,1,{g});q_(L,0,.08,0,6,.16,3.2);[-2.7,0,2.7].forEach(x=>{q_(W,x,1.6,-1.3,.18,3,.18);q_(W,x,2.98,-.1,.16,.18,2.9,0,[.08,0,0])});p.ta(pelat(6.4,.2,3.4,.08),W,[0,3.14,0],[.08,0,0]);q_(0xc4202b,0,3.2,1.7,6.4,.16,.08);q_(F,0,2.94,1.3,5.6,.06,.12,1);[-1.35,1.35].forEach(x=>q_([.36,.62,.76],x,1.7,-1.32,2.5,2.2,.05,.35));q_(D,0,.62,-.8,4.6,.12,.62);q_(D,0,1.1,-1.12,4.6,.5,.08,0,[-.12,0,0]);[-1.9,1.9].forEach(x=>q_(D,x,.36,-.8,.14,.5,.5))});
 /* alas hologram */
 R.di([DSU.holo[0],0,DSU.holo[1]],[0,0,0],1,p=>{p.ta(gget('nsbho'+n,()=>bubut(tajam([[2.5,0],[2.4,.25],[1.9,.35],[1.8,.9],[2.15,1.1],[2.1,1.24],[1.9,1.2],[0,1.2]]),hm?20:40)),(X,Y)=>Y>1.15?c_(D):Y>.95?c_(W):c_(L));p.ta(TRS(1.95,.05,6,hm?20:40),F,[0,1.25,0],[Math.PI/2,0,0],1,{g:1});for(let i=0;i<4;i++){const a=i*1.571+.785;p.ta(k(.5,.24,.06),0xc4202b,[Math.sin(a)*1.86,.64,Math.cos(a)*1.86],[0,a,0])}});
 /* tiang lampu melengkung */
 DSU.tiang.forEach(([x,z])=>{const s=Math.sign(z),a=Math.atan2(-x,-z);R.di([x,0,z],[0,a,0],1,p=>{p.ta(cylG(.3,.42,.7,10),L,[0,.4,0]);p.ta(tabung([[0,.6,0,.14],[0,4.6,0,.12],[0,6.1,.5,.1],[0,6.7,1.7,.09]],hm?8:16,8),W);p.ta(pelat(1.1,.2,1.5,.07),D,[0,6.72,2.2]);p.ta(k(.86,.06,1.2),[1,.96,.86],[0,6.6,2.2],[0,0,0],1,{g:1});p.ta(k(.32,.5,.2),0xc4202b,[0,2.2,.02])})});
 /* barang bawaan di tepi timur */
 {const r=ACAK(77);[[14.8,-6.2,1.1],[16.1,-6,.9],[15,-4.9,.8],[14.9,5.4,1.2]].forEach(([x,z,s])=>klPeti(R,x,0,z,s,r));if(!hm)R.di([15.6,0,8.2],[0,-2.4,0],1,q=>kpTraktor(q,1))}
 return R.jadi()});
/* ---------- tanda bergambar ---------- */
const dsTandaT=kiSekali(()=>{const f=HEMAT?.5:1,t=cv(1024*f,1024*f,g=>{g.scale(f,f);const T=(t,x,y,s,c='#f4f7fa',a='center',w='900')=>{g.font=`${w} ${s}px "Arial Black",Nunito,sans-serif`;g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';g.fillText(t,x,y)};
 // landasan bundar
 g.save();g.translate(320,320);g.lineWidth=16;g.strokeStyle='#f0f4f7';g.beginPath();g.arc(0,0,300,0,7);g.stroke();g.lineWidth=8;g.strokeStyle='#e2a21d';g.beginPath();g.arc(0,0,276,0,7);g.stroke();for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);g.fillStyle='#e2a21d';g.beginPath();g.moveTo(0,-262);g.lineTo(26,-226);g.lineTo(-26,-226);g.fill();g.restore()}
 g.fillStyle='#e9eef2';g.beginPath();g.arc(0,-14,138,.35,Math.PI-.35);g.arc(0,-74,132,Math.PI-.2,.2,true);g.fill();g.restore();T('SP-07',320,470,58);T('LUNA RAYA',320,518,28,'#cfd8df');
 // petak lift
 g.lineWidth=20;g.strokeStyle='#e2a21d';g.strokeRect(654,14,356,356);g.lineWidth=5;g.strokeStyle='#f0f4f7';g.strokeRect(678,38,308,308);T('LIFT',832,300,62,'#e2a21d');[90,150].forEach(y=>{g.fillStyle='#f0f4f7';g.beginPath();g.moveTo(832,y+70);g.lineTo(832-74,y);g.lineTo(832-34,y);g.lineTo(832,y+32);g.lineTo(832+34,y);g.lineTo(832+74,y);g.fill()});
 // papan
 const P=(y,a,b,w=1024,x=0)=>{const q=g.createLinearGradient(0,y,0,y+120);q.addColorStop(0,'#1a232d');q.addColorStop(1,'#0e141b');g.fillStyle=q;g.fillRect(x,y,w,124);g.fillStyle='#c4202b';g.fillRect(x,y+116,w,8);T(a,x+w/2,y+44,56);T(b,x+w/2,y+92,30,'#8fd8ff','center','800')};
 P(644,'SAMPAN PERAK','Kapal jemputan ke Sabit Perak');P(772,'LIFT HANGGAR','Turun ke rumah robot',500);P(772,'SAMPAN PERAK','Pulang ke Luna Raya',500,524);
 g.fillStyle='#e2a21d';g.fillRect(654,400,356,110);T('NAIK DI SINI',832,456,48,'#15181c')});t.anisotropy=8;return t});
const dsTandaM=kiSekali(()=>new THREE.MeshPhongMaterial({fog:false,map:dsTandaT(),emissive:0x8a939c,emissiveMap:dsTandaT(),transparent:true,alphaTest:.04,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,shininess:20,specular:0x222222}));
const dsTandaG=k=>gget('nsbt'+k,()=>{const P=[],N=[],U=[],I=[],q=(O,X,Y,[a,b,c,d])=>{const o=P.length/3,n=new THREE.Vector3(...X).cross(_dsv.set(...Y)).normalize();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([u,v])=>{P.push(O[0]+X[0]*u+Y[0]*v,O[1]+X[1]*u+Y[1]*v,O[2]+X[2]*u+Y[2]*v);N.push(n.x,n.y,n.z);U.push((u<0?a:c)/1024,1-(v<0?d:b)/1024)});I.push(o,o+1,o+2,o,o+2,o+3)};
 if(k==='bawah'){const h=DSU.h+.02,g=DSU.gapura;q([0,h,0],[0,0,8.4],[8.4,0,0],[0,0,640,640]);q([-10.4,h+.004,0],[0,0,1.7],[.52,0,0],[654,400,1010,510]);q([g-.57,6.9,0],[0,0,3.55],[0,.82,0],[0,644,1024,768]);q([g+.57,6.9,0],[0,0,-3.55],[0,.82,0],[0,644,1024,768])}
 else{const[x,z,w,l]=HSU.lift,[a,b]=NSD;q([a,.02,b],[-6.6,0,0],[0,0,6.6],[0,0,640,640]);q([x,.02,z],[-w,0,0],[0,0,l],[654,14,1010,370]);
  // papan tiang di sisi lift dan di belakang sampan
  [[x-w-1.5,z,[500*0,772,500,896]],[a-6.4,b-11.6,[524,772,1024,896]]].forEach(([X,Z,u])=>{q([X+.09,3.1,Z],[0,0,-2.1],[0,.52,0],u);q([X-.09,3.1,Z],[0,0,2.1],[0,.52,0],u)})}
 const g=krGeo(P,N,I);g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return g});
const _dsv=new THREE.Vector3();
// tiang papan dan panel tombol di geladak
const dsGeladakG=()=>gget('nsbg',()=>{const R=new Rakit(),k=krKotak,[x,z,w,l]=HSU.lift,[a,b]=NSD,F=[.55,.88,1];[[x-w-1.5,z],[a-6.4,b-11.6]].forEach(([X,Z])=>{R.ta(pelat(.16,1.24,4.4,.04),0x2a323b,[X,3.1,Z]);[-1.7,1.7].forEach(s=>{R.ta(k(.14,2.6,.14),0xd5dbe1,[X,1.3,Z+s]);R.ta(k(.5,.1,.5),0x434e5a,[X,.05,Z+s])});R.ta(k(.12,.06,4.2),F,[X,3.76,Z],[0,0,0],1,{g:1})});
 [-1,1].forEach(s=>[-1,1].forEach(e=>{R.ta(cylG(.13,.18,.9,8),0xe0a020,[x+s*(w+.4),.45,z+e*(l+.4)]);R.ta(sphG(.17,8,6),[1,.6,.2],[x+s*(w+.4),.98,z+e*(l+.4)],[0,0,0],1,{g:1})}));
 for(let i=0;i<12;i++){const q=i*.5236;R.ta(k(.3,.1,.3),F,[a+Math.cos(q)*6.9,.05,b+Math.sin(q)*6.9],[0,-q,0],1,{g:1})}return R.jadi()});
/* ---------- hologram ---------- */
const dsHoloM=kiSekali(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:KIU.t},vertexShader:'varying vec3 n,v;varying float y;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);y=(modelMatrix*vec4(position,1.)).y;gl_Position=projectionMatrix*m;}',fragmentShader:'uniform float t;varying vec3 n,v;varying float y;void main(){float f=pow(1.-abs(dot(n,v)),1.6),g=.65+.35*sin(y*46.-t*5.);gl_FragColor=vec4(vec3(.3,.78,1.)*(.10+f*.8)*g,1.);}'});m.toneMapped=false;return m});
