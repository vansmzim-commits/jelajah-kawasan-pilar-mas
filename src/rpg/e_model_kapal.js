/* =====================================================================
   MODEL KAPAL INDUK BENTENG v2.58 — "NUSANTARA", benteng penjaga bumi yang mengapung dan terbang.
   Letak setempat: +z = haluan, +x = sisi menara, y 0 = garis air. Panjang ±300 m, lebar ±180 m dengan baling-baling.
     KIB      ukuran dan letak semua benda di geladak (dipakai juga untuk tabrakan di hz_zzzzzz_zzzzzkapal.js)
     kpBadan  lambung, geladak bawah, lengan dan rumah baling-baling, menara komando, mesin buritan: satu mesh
     kpGeladak permukaan landasan bergambar
   Meriam kecil dan rudal memakai model penjaga koloni (e_model_pertahanan.js).
   ===================================================================== */
const KIB={dk:20,/* tinggi geladak */bilah:[[64,76],[-64,76],[64,-78],[-64,-78]],rb:26,
 tepi:[[20,141],[27,122],[33,96],[33,46],[50,34],[50,-40],[34,-54],[34,-112],[28,-138],[-28,-138],[-34,-112],[-34,-54],[-48,-40],[-48,34],[-33,46],[-33,96],[-27,122],[-20,141]],
 // meriam besar: x, z, arah istirahat, tinggi alas
 meriam:[[24,103,.25],[-24,103,-.25],[-39,22,-1.2],[-39,-28,-1.9],[26,-103,2.75],[-26,-103,-2.75],[40,27,.5],[40,-33,2.6]],
 kecil:[[29.5,84,1.3],[-29.5,84,-1.3],[30.5,56,1.5],[-30.5,56,-1.5],[-45,-3,-1.57],[31,-66,1.6],[-31,-66,-1.6],[31,-86,1.7],[-31,-86,-1.7],[0,-134,3.14]],
 rudal:[[21,-121,2.6],[-21,-121,-2.6],[21,122,.3],[-21,122,-.3]],
 jet:[[25,70,-2.2],[-25,70,2.2],[24,-55,-.8],[-24,-55,.8],[24,-74,-.8],[-24,-74,.8]],
 menara:[41,-3,7.5,20]/* x, z, setengah lebar, setengah panjang */,heli:[-24,-2],muncul:[26.6,-3]};
const kpDalam=(x,z,m=0)=>{const P=KIB.tepi;let c=false,d=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[e,f]=P[j];if(b>z!==f>z&&x<(e-a)*(z-b)/(f-b)+a)c=!c;const X=e-a,Z=f-b,u=Math.max(0,Math.min(1,((x-a)*X+(z-b)*Z)/(X*X+Z*Z)));d=Math.min(d,Math.hypot(a+X*u-x,b+Z*u-z))}return(c?d:-d)>=m};
// kabut hanya separuh kuat pada kapal, supaya siluetnya tetap terlihat dari pantai
// kabut lebih tipis, dan sisi bawah memantulkan biru laut (cahaya pantul dunia aslinya hijau rumput)
const kiKabut=(m,k=.5)=>{const f=m.onBeforeCompile,c=m.customProgramCacheKey;m.onBeforeCompile=(s,r)=>{f&&f.call(m,s,r);s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`#if NUM_HEMI_LIGHTS>0\nfloat kbw=.5-.5*inverseTransformDirection(normal,viewMatrix).y;vec3 kbg=hemisphereLights[0].groundColor;gl_FragColor.rgb+=diffuseColor.rgb*kbw*(dot(kbg,vec3(.3333))*vec3(1.05,1.38,1.75)-kbg);\n#endif\n#ifdef USE_FOG\ngl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,fogDepth)*${k.toFixed(2)});\n#endif`)};m.customProgramCacheKey=()=>(c?c.call(m):'')+'kapal'+k;return m};
const KIW=[0x7f8d9c,0x55616f,0x2c3540,0xe9b43a,0x63e6ff,0x9aa7b5,0x7c2b28];// abu lambung, abu tua, arang, emas, cahaya, abu muda, cat bawah air
const KIBH=(()=>{let a;return{get m(){return a||(a=kiKabut(kulit({pola:'panel',sk:.055,tb:.16,ku:.2,sh:60,sp:0x5a626b,rim:.1})))}}})();

// permukaan f(u,v)->[x,y,z]; muka dibalik kalau menghadap ke dalam (kearah: titik pusat)
function kpKulit(f,n,m,pusat){const P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)P.push(...f(i/n,j/m));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j;I.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 const N=g.attributes.normal;let d=0;for(let i=0;i<N.count;i++)for(let k=0;k<3;k++)d+=N.array[i*3+k]*(P[i*3+k]-pusat[k]);if(d<0){for(let i=0;i<I.length;i+=3)[I[i],I[i+1]]=[I[i+1],I[i]];g.setIndex(I);g.computeVertexNormals()}return g}
// setengah lebar lambung di ketinggian y (dipakai bentuk dan tabrakan)
const kpLebar=(z,y)=>{const u=(z+146)/276,t=Math.max(0,1-Math.pow(Math.max(0,(u-.58)/.42),2.1)),b=u<.1?.86+1.4*u:1,air=21.5*Math.pow(t,.72)*b,atas=(30*Math.pow(t,.36)+.6)*(u<.06?.93:1);
 return y<-3?air*(.52+.36*(y+7.5)/4.5):y<1?air*(.88+.12*(y+3)/4):y<7?air+(atas-air)*.18*(y-1)/6:air+(atas-air)*(.18+.82*(y-7)/10)};

const kpBadan=()=>gget('kpBadan'+(GFX.r?'r':''),()=>{const R=new Rakit(),[a,b,c,e,l,w,m]=KIW,n=GFX.r?30:64,rj=GFX.r?28:60,z=u=>-146+u*276;
 /* == lambung: lapisan demi lapisan supaya lipatannya tegas == */
 [[-7.5,-3,m],[-3,.9,m],[.9,2,0x1b2128],[2,7,a],[7,12,a],[12,17,w]].forEach(([y0,y1,k])=>[-1,1].forEach(s=>R.ta(kpKulit((u,v)=>{const y=y0+(y1-y0)*v,lz=z(u)+(u>.9?(u-.9)*10*(y+7.5)*.55:0);return[s*kpLebar(z(u),y),y,lz]},n,2,[s*2,(y0+y1)/2,-10]),k)));
 R.ta(kpKulit((u,v)=>[(v*2-1)*kpLebar(z(u),-7.5),-7.5,z(u)],n,2,[0,5,0]),(x,y,q)=>Math.abs(x)<2.5?[.16,.18,.21]:[.42,.15,.14]);
 R.ta(kpKulit((u,v)=>{const y=-7.5+24.5*u;return[(v*2-1)*kpLebar(-146,y),y,-146]},6,2,[0,5,0]),b);
 // garis emas-merah di lambung, jendela, dan galeri samping
 [-1,1].forEach(s=>{R.ta(kpKulit((u,v)=>{const y=12.2+.7*v,q=-138+u*236;return[s*(kpLebar(q,y)+.12),y,q]},n,1,[0,12,0]),e);
  for(let i=0;i<(GFX.r?16:34);i++){const q=-128+i*(GFX.r?13:6.2);if(Math.abs(q)<45&&i%2)continue;R.ta(pelat(.3,.8,2.6,.05),l,[s*(kpLebar(q,9.4)+.05),9.4,q],[0,0,0],1,{g:.75})}
  // pintu hanggar samping dengan garis bahaya
  [-18,14].forEach(q=>{R.ta(pelat(.9,8,22,.2),b,[s*(kpLebar(q,7)+.4),7.4,q],[0,0,s*-.1]);R.ta(pelat(1.0,6.4,19,.15),c,[s*(kpLebar(q,7)+.5),7.2,q],[0,0,s*-.1]);for(let i=0;i<5;i++)R.ta(pelat(1.1,.28,18.6,.04),w,[s*(kpLebar(q,7)+.52),4.6+i*1.3,q],[0,0,s*-.1])});
  R.ta(pelat(3.4,.5,60,.1),b,[s*32,14.4,-84]);for(let i=0;i<10;i++)R.ta(cylG(.07,.07,1.6,5),w,[s*33.5,15.4,-112+i*6]);R.ta(pelat(.12,.12,56,.02),w,[s*33.5,16.1,-85])});
 /* == badan geladak: pelat tebal mengikuti tepi KIB.tepi == */
 {const sh=new THREE.Shape();KIB.tepi.forEach(([x,q],i)=>i?sh.lineTo(x,-q):sh.moveTo(x,-q));sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth:3.1,bevelEnabled:false});g.rotateX(-Math.PI/2);R.ta(g,(x,y,q)=>y>3?[.2,.23,.27]:[.36,.41,.47],[0,16.85,0]);
  KIB.tepi.forEach((A,i)=>{const B=KIB.tepi[(i+1)%KIB.tepi.length],L=Math.hypot(B[0]-A[0],B[1]-A[1]),r=Math.atan2(B[0]-A[0],B[1]-A[1]),X=(A[0]+B[0])/2,Z=(A[1]+B[1])/2;R.ta(pelat(.5,.7,L,.1),e,[X,19.1,Z],[0,r,0]);
   const k=Math.max(2,Math.round(L/(GFX.r?9:4.5)));for(let j=0;j<k;j++){const u=j/k;R.ta(cylG(.06,.06,1.1,5),w,[A[0]+(B[0]-A[0])*u,20.5,A[1]+(B[1]-A[1])*u])}[20.6,21.05].forEach(y=>R.ta(pelat(.07,.07,L,.01),w,[X,y,Z],[0,r,0]))});
  // penyangga miring di bawah geladak yang menjorok
  [-1,1].forEach(s=>[-32,-14,4,22].forEach(q=>R.ta(pelat(2.2,16,1.6,.2,.6),b,[s*37,11,q],[0,0,s*-.9])))}
 /* == geladak peluncur bawah di haluan, terowongan bercahaya == */
 R.ta(pelat(30,1.6,46,.4),b,[0,9.6,136]);R.ta(pelat(26,.2,44,.05),c,[0,10.5,136]);[-1,1].forEach(s=>{R.ta(pelat(1.2,6.4,24,.2),a,[s*14.4,13.6,126]);for(let i=0;i<9;i++)R.ta(pelat(.35,.12,2.4,.03),i%2?0xffb02e:l,[s*11.6,10.65,117+i*4.9],[0,0,0],1,{g:1})});R.ta(pelat(27,6,.6,.1),0x10161d,[0,13.6,115.5]);for(let i=0;i<4;i++)R.ta(pelat(22,.22,.3,.04),l,[0,11.6+i*1.4,115.9],[0,0,0],1,{g:.9});R.ta(pelat(.3,.1,40,.03),0xffffff,[0,10.64,137],[0,0,0],1,{g:.5});
 /* == Meriam Inti Bumi: laras raksasa di bawah haluan == */
 R.ta(cylG(4.2,5.2,26,GFX.r?14:28),b,[0,3.4,118],[Math.PI/2,0,0]);R.ta(cylG(2.9,3.5,34,GFX.r?14:28),c,[0,3.4,142],[Math.PI/2,0,0]);for(let i=0;i<7;i++){const q=127+i*4.7,r=4.3-i*.13;R.ta(TRS(r,.62,8,GFX.r?18:36),i%2?a:e,[0,3.4,q]);R.ta(TRS(r+.1,.2,6,GFX.r?18:36),l,[0,3.4,q+1.3],[0,0,0],1,{g:1})}R.ta(cylG(4.3,3.3,3.4,GFX.r?14:28),a,[0,3.4,160],[Math.PI/2,0,0]);R.ta(cylG(2.6,2.6,.3,24),l,[0,3.4,161.7],[Math.PI/2,0,0],1,{g:1});[-1,1].forEach(s=>R.ta(pelat(1.6,3.4,34,.3),a,[s*4.8,4.4,132]));R.ta(pelat(5,5,26,.6),a,[0,7.4,128]);
 /* == empat rumah baling-baling raksasa beserta lengannya == */
 KIB.bilah.forEach(([x,q])=>{const s=Math.sign(x);R.di([x,11.5,q],null,1,k=>{
   k.ta(gget('kpduct'+rj,()=>bubut(tajam([[21.4,-6.6],[24.6,-6.8],[26.6,-4.4],[27.2,0],[26.6,4.4],[25.2,6.6],[23,7.2],[21.7,6],[21.2,0],[21.4,-6.6]]),rj)),(X,Y,Z)=>{const r=Math.hypot(X,Z);return r<22.4&&Y<6?[.13,.16,.2]:Math.abs(Y)<1?[.9,.7,.24]:Y>5?[.63,.69,.75]:[.47,.53,.6]});
   k.ta(TRS(24.2,.22,6,rj),l,[0,7.1,0],[Math.PI/2,0,0],1,{g:1});k.ta(TRS(23,.45,6,rj),l,[0,-6.8,0],[Math.PI/2,0,0],1,{g:1});
   for(let i=0;i<12;i++){const A=i/12*6.283;k.ta(pelat(3.4,5.6,1.6,.25),i%3?b:a,[Math.sin(A)*26.8,0,Math.cos(A)*26.8],[0,A,0])}
   // pusat dan jari-jari penyangga
   k.ta(bubut([[0,6.4],[1.8,5.9],[3.6,4],[4.2,1],[4.2,-4.4],[3.2,-6.4],[0,-7.6]],GFX.r?14:26),(X,Y)=>Y>3?[.92,.7,.25]:[.3,.35,.41]);k.ta(TRS(4.3,.2,6,26),l,[0,-3.4,0],[Math.PI/2,0,0],1,{g:1});for(let i=0;i<6;i++)k.ta(pelat(1.3,1.9,18.4,.3),b,[Math.sin(i*1.0472)*12.6,-4.4,Math.cos(i*1.0472)*12.6],[0,i*1.0472,0])});
  // lengan: dua balok kotak, pipa, dan pelat pelindung miring
  R.ta(pelat(16,7.5,12,.7),a,[s*35,11,q-9]);R.ta(pelat(16,7.5,12,.7),a,[s*35,11,q+9]);R.ta(pelat(13,3.4,34,.5),b,[s*34.5,13.6,q]);R.ta(pelat(10,.5,24,.1),e,[s*35,15.5,q]);[-4,0,4].forEach(o=>R.ta(cylG(.7,.7,15,10),c,[s*35.5,8.4,q+o],[0,0,Math.PI/2]))});
 /* == perut kapal: pendorong angkat biru dan rusuk == */
 for(let i=0;i<5;i++){const q=-108+i*48;R.ta(cylG(6.4,7,1.6,GFX.r?14:30),c,[0,-8.1,q]);[5.6,3.4].forEach((r,j)=>R.ta(TRS(r,.45,8,GFX.r?16:32),l,[0,-8.8,q],[Math.PI/2,0,0],1,{g:1}));R.ta(cylG(1.8,1.8,.5,18),0xd8fbff,[0,-8.9,q],[0,0,0],1,{g:1});R.ta(pelat(22,1.4,2,.3),b,[0,-7.9,q+24])}
 /* == buritan: enam mesin dorong, sayap, dan sirip == */
 [[-17,9,4.6],[0,10.5,5.4],[17,9,4.6],[-9,1.6,3.2],[9,1.6,3.2]].forEach(([x,y,r])=>{R.ta(cylG(r*1.14,r,9,GFX.r?14:28,true),b,[x,y,-149],[-Math.PI/2,0,0]);R.ta(cylG(r,r*.96,8.6,GFX.r?14:28),c,[x,y,-148.4],[-Math.PI/2,0,0]);R.ta(TRS(r*1.14,.3,8,28),w,[x,y,-153.4]);R.ta(TRS(r*.72,.36,8,28),0xffb066,[x,y,-152.9],[0,0,0],1,{g:1});R.ta(cylG(r*.5,r*.5,.3,20),0xfff0d8,[x,y,-152.9],[0,0,0].map((v,i)=>i?0:Math.PI/2),1,{g:1})});
 [-1,1].forEach(s=>{R.ta(pelat(30,1.4,20,.4,1,.6),a,[s*38,9,-134],[0,s*.35,s*-.06]);R.ta(pelat(1.4,17,16,.4,1,.55),a,[s*50,13,-139],[-.28,0,s*-.22]);R.ta(pelat(1.6,2,13,.3),e,[s*51.4,21.2,-141.6],[-.28,0,s*-.22])});
 /* == menara komando bertingkat == */
 {const[x,q]=KIB.menara;R.di([x,20,q],null,1,k=>{k.ta(pelat(15,9,40,.6,.94,.94),a,[0,4.5,0]);k.ta(pelat(15.3,1,40.3,.2),e,[0,8.6,0]);k.ta(pelat(13.4,7,30,.5,.92,.92),w,[0,12.4,0]);
   for(const y of[3.2,6])for(let i=0;i<8;i++)k.ta(pelat(14.9,.75,2,.05),l,[0,y,-15.4+i*4.4],[0,0,0],1,{g:.7});for(let i=0;i<6;i++)k.ta(pelat(13.3,.8,2.4,.05),l,[0,12.8,-11+i*4.4],[0,0,0],1,{g:.7});
   // pintu ke geladak
   k.ta(pelat(.6,3.4,2.8,.1),c,[-7.5,1.7,0]);k.ta(pelat(.7,3,2.2,.08),0xffd9a0,[-7.55,1.6,0],[0,0,0],1,{g:.55});k.ta(pelat(2.2,.3,4,.08),e,[-8.4,3.8,0]);
   // anjungan: kaca miring mengelilingi, sayap pengintai
   k.ta(pelat(17,1.2,24,.4),b,[0,16.6,1]);k.ta(pelat(15.4,4.2,21,.3,1.09,1.06),0x0f2233,[0,19.1,1]);k.ta(pelat(15.8,.5,21.6,.1,1.05,1.05),l,[0,17.4,1],[0,0,0],1,{g:.9});for(let i=0;i<9;i++)k.ta(pelat(16.9,4,.32,.05),a,[0,19.2,-8.6+i*2.4]);for(let i=0;i<5;i++)k.ta(pelat(.32,4,22.4,.05),a,[-6.4+i*3.2,19.2,1]);k.ta(pelat(18.4,1.4,24.6,.4,.95,.95),a,[0,22,1]);k.ta(pelat(23,.7,5,.2),b,[0,16.9,6]);
   k.ta(pelat(9,5,14,.5,.85,.8),w,[0,25,-1]);[[-3,28.6,4,1.9],[3.2,28.4,-5,1.6],[-4,24.2,9,1.4]].forEach(([X,Y,Z,r])=>k.ta(sphG(r,18,14),0xe9eef2,[X,Y,Z]));
   // tiang utama
   k.ta(cylG(.45,1.3,22,10),b,[0,37,-2]);[31,35.5,40].forEach((y,i)=>{k.ta(pelat(10-i*2.6,.45,.7,.1),b,[0,y,-2]);[-1,1].forEach(s=>k.ta(sphG(.34,8,6),i%2?0x7dff9a:0xff4a4a,[s*(4.8-i*1.3),y+.5,-2],[0,0,0],1,{g:1}))});k.ta(sphG(.55,10,8),0xff4a4a,[0,48.3,-2],[0,0,0],1,{g:1});for(let i=0;i<4;i++)k.ta(cylG(.06,.12,9,5),w,[i%2?4:-4,28,-6-i*1.6]);
   k.ta(pelat(5,7,6,.5,.8,.7),b,[2,12,-17.4],[-.18,0,0]);[-1.2,1.2].forEach(X=>k.ta(cylG(1,1.2,5,14),c,[2+X,17,-17.8],[-.18,0,0]))})}
 /* == alas meriam, lampu landasan, dan perlengkapan == */
 KIB.meriam.forEach(([x,q])=>{R.ta(ptSegi(7.2,7.8,1.4,GFX.r?12:20),b,[x,20.6,q]);R.ta(TRS(7.1,.16,6,GFX.r?20:36),l,[x,21.25,q],[Math.PI/2,0,0],1,{g:1})});KIB.kecil.forEach(([x,q])=>R.ta(cylG(2.2,2.6,1.7,14),b,[x,20.8,q]));
 for(let i=0;i<(GFX.r?14:28);i++)[-1,1].forEach(s=>R.ta(pelat(.5,.16,.5,.05),i%2?0xffffff:l,[s*15.2,20.1,-128+i*(GFX.r?19:9.4)],[0,0,0],1,{g:1}));
 [[-20,40],[-22.6,41],[-20.4,42.8],[22,46],[24.4,46.4]].forEach(([x,q],i)=>{R.ta(pelat(2.1,1.7,2.1,.12),i%2?0x6b7a4a:0x3e6b8f,[x,20.85,q],[0,i*.4,0]);R.ta(pelat(2.2,.25,2.2,.05),e,[x,21.3,q],[0,i*.4,0])});
 return R.jadi()});

/* ---------- permukaan landasan ---------- */
function kpGeladak(){const sh=new THREE.Shape(),P=KIB.tepi;P.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const g=new THREE.ShapeGeometry(sh);g.rotateX(-Math.PI/2);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+52)/104,(p.getZ(i)+144)/288);
 const H=HEMAT?1024:2048,W=H*104/288|0,t=cv(W,H,(c,w,h)=>{const k=h/288,X=x=>(x+52)*k,Y=z=>h-(z+144)*k,r=ACAK(91);c.fillStyle='#3b434c';c.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const v=r();c.fillStyle=v<.5?'rgba(20,24,30,.10)':'rgba(200,210,220,.05)';c.fillRect(r()*w,r()*h,2+r()*10,1+r()*3)}
   c.strokeStyle='rgba(14,18,22,.5)';c.lineWidth=k*.12;for(let z=-138;z<142;z+=12){c.beginPath();c.moveTo(0,Y(z));c.lineTo(w,Y(z));c.stroke()}for(let x=-48;x<50;x+=12){c.beginPath();c.moveTo(X(x),0);c.lineTo(X(x),h);c.stroke()}
   // landasan utama
   c.fillStyle='rgba(22,26,31,.72)';c.fillRect(X(-15),0,30*k,h);c.fillStyle='#f2f5f7';[-14.4,14.4].forEach(x=>c.fillRect(X(x)-.25*k,Y(136),.5*k,268*k));for(let z=-120;z<120;z+=14)c.fillRect(X(-.35),Y(z+7),.7*k,7*k);for(const z of[-131,125])for(let i=0;i<8;i++)if(i!==3.5)c.fillRect(X(-12.6+i*3.3),Y(z+9),1.7*k,9*k);
   // rel pelontar pesawat
   for(const x of[-7.5,7.5]){c.fillStyle='#14181d';c.fillRect(X(x)-.7*k,Y(134),1.4*k,86*k);c.fillStyle='#e9b43a';c.fillRect(X(x)-.95*k,Y(134),.18*k,86*k);c.fillRect(X(x)+.78*k,Y(134),.18*k,86*k)}
   // garis bahaya di tepi landasan dan area angkat
   const bahaya=(x0,z0,W,H_)=>{c.save();c.beginPath();c.rect(X(x0),Y(z0+H_),W*k,H_*k);c.clip();c.fillStyle='#e9b43a';c.fillRect(X(x0),Y(z0+H_),W*k,H_*k);c.fillStyle='#20262d';for(let q=-H_;q<W+H_;q+=2.4){c.beginPath();c.moveTo(X(x0+q),Y(z0));c.lineTo(X(x0+q+1.2),Y(z0));c.lineTo(X(x0+q+1.2+H_),Y(z0+H_));c.lineTo(X(x0+q+H_),Y(z0+H_));c.fill()}c.restore()};bahaya(-16.6,46,1.2,60);bahaya(15.4,46,1.2,60);bahaya(-16.6,-112,1.2,60);bahaya(15.4,-112,1.2,60);
   const lift=(x,z,a,b)=>{c.fillStyle='#4a545f';c.fillRect(X(x-a),Y(z+b),a*2*k,b*2*k);c.strokeStyle='#e9b43a';c.lineWidth=.5*k;c.strokeRect(X(x-a),Y(z+b),a*2*k,b*2*k);c.beginPath();c.moveTo(X(x-a),Y(z-b));c.lineTo(X(x+a),Y(z+b));c.moveTo(X(x+a),Y(z-b));c.lineTo(X(x-a),Y(z+b));c.lineWidth=.14*k;c.stroke()};lift(24.5,-64,7.5,15);lift(-24.5,-64,7.5,15);
   // landasan helikopter
   {const[x,z]=KIB.heli;c.strokeStyle='#ffffff';c.lineWidth=.7*k;c.beginPath();c.arc(X(x),Y(z),7.4*k,0,7);c.stroke();c.strokeStyle='#e9b43a';c.lineWidth=.3*k;c.beginPath();c.arc(X(x),Y(z),8.3*k,0,7);c.stroke();c.fillStyle='#fff';c.fillRect(X(x-2.8),Y(z+3.6),1.3*k,7.2*k);c.fillRect(X(x+1.5),Y(z+3.6),1.3*k,7.2*k);c.fillRect(X(x-2.8),Y(z+.65),5.6*k,1.3*k)}
   // nama dan nomor, terbaca dari buritan maupun haluan; lambang perisai
   const tulis=(s,x,z,b,a=0)=>{c.save();c.translate(X(x),Y(z));c.scale(-1,1);c.rotate(a);c.font=`900 ${b*k}px Nunito,Arial,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,0);c.restore()};c.fillStyle='rgba(242,245,247,.95)';tulis('01',0,-96,17);tulis('01',0,99,15,Math.PI);c.fillStyle='rgba(233,180,58,.95)';tulis('NUSANTARA',0,20,15,-Math.PI/2);
   c.fillStyle='#d7262e';c.fillRect(X(-9),Y(-28),18*k,5*k);c.fillStyle='#fff';c.fillRect(X(-9),Y(-33),18*k,5*k)});t.anisotropy=8;t.flipY=true;
 return new THREE.Mesh(g,kiKabut(new THREE.MeshPhongMaterial({map:t,shininess:14,specular:0x20262c,emissive:0xcfe2ff,emissiveMap:t,emissiveIntensity:0})))}

/* ---------- meriam besar tiga laras: rumah berputar, laras mengangguk (poros 0,0,0 di pangkal laras) ---------- */
const kpRumah=()=>gget('kpRumah'+(GFX.r?'r':''),()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW;R.ta(cylG(6.1,6.5,1.1,GFX.r?14:30),c,[0,.5,0]);R.ta(pelat(12,4.6,12.4,.7,.84,.72),a,[0,3.3,-1]);R.ta(pelat(10.4,1.1,8.2,.3,.85,.8),b,[0,6,-1.9]);R.ta(pelat(2,.35,7,.1),e,[0,6.7,-1.9]);
 [-1,1].forEach(s=>{R.ta(pelat(1.7,3.6,9.6,.4,.9,.7),b,[s*6.1,3,-.8],[0,0,s*-.1]);R.ta(pelat(.4,2,5.4,.1,.9,.7),e,[s*7,3.1,-.4]);R.ta(cylG(.9,.9,1.2,16),l,[s*6.7,3.2,3],[0,0,Math.PI/2],1,{g:.9});R.ta(pelat(1.1,1.5,2.4,.2),w,[s*4.4,6.7,1.2]);R.ta(cylG(.42,.42,.3,12),l,[s*4.4,6.8,2.45],[Math.PI/2,0,0],1,{g:1});R.ta(cylG(.5,.6,3,10),c,[s*3.4,3,-7.2],[Math.PI/2,0,0])});
 R.ta(pelat(7.4,2.6,2.6,.4),b,[0,3.1,-7.4]);[-2,0,2].forEach(x=>R.ta(pelat(1,1.4,.3,.08),l,[x,3.2,-8.75],[0,0,0],1,{g:.9}));return R.jadi()});
const kpLaras=()=>gget('kpLaras'+(GFX.r?'r':''),()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW,n=GFX.r?10:20;R.ta(cylG(1.7,1.7,9.6,n),c,[0,0,0],[0,0,Math.PI/2]);[-3,0,3].forEach(x=>{R.ta(pelat(2.3,2.3,4.6,.3,.9,.9),b,[x,0,1.6]);R.ta(cylG(.62,.95,14,n),w,[x,0,9.6],[Math.PI/2,0,0]);R.ta(cylG(.95,1.02,4.4,n),a,[x,0,5.8],[Math.PI/2,0,0]);[8.6,10.6,12.6].forEach((q,i)=>R.ta(TRS(.84-i*.06,.16,6,n),i%2?e:l,[x,0,q],[0,0,0],1,{g:i%2?0:1}));R.ta(cylG(1.02,.86,2.2,n),c,[x,0,17],[Math.PI/2,0,0]);R.ta(cylG(.5,.5,.1,n),l,[x,0,18.12],[Math.PI/2,0,0],1,{g:1})});return R.jadi()});

/* ---------- bilah baling-baling, radar, pesawat tempur, awak ---------- */
const kpBilah=()=>gget('kpBilah',()=>{const R=new Rakit();for(let i=0;i<9;i++)R.di([0,0,0],[0,i*.6981,0],1,q=>{q.ta(kpKulit((u,v)=>{const r=3.6+u*17.2,w=(2.3+2.2*Math.sin(u*2.6))*(v*2-1),t=.75-.45*u;return[w*Math.cos(t),w*Math.sin(t)+.1*Math.cos((v-.5)*3),r]},6,2,[0,-3,10]),(x,y,z)=>z>19?[.95,.72,.25]:[.3,.35,.41]);q.ta(kpKulit((u,v)=>{const r=3.6+u*17.2,w=(2.3+2.2*Math.sin(u*2.6))*(v*2-1),t=.75-.45*u;return[w*Math.cos(t),w*Math.sin(t)-.08,r]},6,2,[0,3,10]),0x3a434d)});return R.jadi()});
const kpRadar=()=>gget('kpRadar',()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW;R.ta(cylG(.5,.7,2,12),b,[0,0,0]);R.ta(pelat(11,3.4,.6,.2),w,[0,2.4,.4],[-.12,0,0]);for(let i=0;i<8;i++)R.ta(pelat(.2,3.5,.8,.04),b,[-4.9+i*1.4,2.4,.5],[-.12,0,0]);R.ta(pelat(1,.5,2.4,.1),e,[0,1.2,1.2]);return R.jadi()});
const kpJet=()=>gget('kpJet',()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW;R.ta(bubut([[0,-6],[.7,-5.9],[1.05,-3],[1.15,0],[.95,3.2],[.5,6],[0,8.2]],GFX.r?10:18),(x,y)=>y>6?[.2,.24,.29]:[.62,.68,.75],[0,1.9,0],[Math.PI/2,0,0],[1.15,1,.8]);R.ta(sphG(.72,16,10),0x15293d,[0,2.6,3],[0,0,0],[.8,.75,2.3]);
 [-1,1].forEach(s=>{const sayap=(P,t,k,y=0)=>{const h=new THREE.Shape();P.forEach(([x,z],i)=>i?h.lineTo(x*s,-z):h.moveTo(x*s,-z));const g=new THREE.ExtrudeGeometry(h,{depth:t,bevelEnabled:false});g.rotateX(-Math.PI/2);R.ta(g,k,[0,1.75+y,0])};sayap([[.8,2.4],[5.6,-2.4],[5.6,-3.6],[.8,-3.4]],.16,a);sayap([[4.6,-1.4],[5.6,-2.4],[5.6,-3.6],[4.6,-3.55]],.2,e,-.01);sayap([[.6,-3.7],[3,-5.6],[3,-6.5],[.6,-6]],.14,b);
  R.ta(pelat(.16,2.6,2.6,.05,1,.5),a,[s*1.1,3.2,-4.7],[-.3,0,s*-.3]);R.ta(pelat(.9,.9,4.6,.15),b,[s*1.05,1.6,.2]);R.ta(cylG(.5,.58,1.2,14),c,[s*.62,1.85,-6],[Math.PI/2,0,0]);R.ta(cylG(.4,.4,.1,14),0xffa858,[s*.62,1.85,-6.6],[Math.PI/2,0,0],1,{g:1});R.ta(cylG(.1,.1,3,6),0xf4f6f8,[s*3.4,1.45,-1.2],[Math.PI/2,0,0]);R.ta(cylG(.3,.3,.24,10),c,[s*1.3,.32,-1.4],[0,0,Math.PI/2]);R.ta(cylG(.07,.07,1.2,6),w,[s*1.3,.9,-1.4])});R.ta(cylG(.26,.26,.2,10),c,[0,.28,3.6],[0,0,Math.PI/2]);R.ta(cylG(.07,.07,1.3,6),w,[0,.9,3.6]);R.ta(pelat(1.0,.03,.5,.01),0xd7262e,[0,2.95,-1.6]);return R.jadi()});
const kpAwak=()=>prOrang([[7,40,.4,0xfacc15],[11,58,2.4,0x22c55e],[-10,52,-1.8,0xfacc15],[17,16,-1.2,0xf8fafc],[17.5,13.6,-1.9,0x2563eb],[-16.5,-44,1.2,0xdc2626],[17,-46,-1.4,0xdc2626],[-16,-12,-1.1,0x22c55e],[16.6,-82,-2,0xfacc15]].map(([x,z,ry,rompi],i)=>({look:{shirt:0x27323f,pants:0x1f2937,hair:0x14100d,hat:rompi},x,z,y:KIB.dk+.02,ry,s:1,tg:i%3?-.25:-1.5,kk:0,rompi,diri:1})));
