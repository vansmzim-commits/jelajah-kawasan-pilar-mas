/* =====================================================================
   MODEL KAPAL INDUK BENTENG v2.59 — "NUSANTARA", benteng penjaga bumi yang mengapung dan terbang.
   Letak setempat: +z = haluan, +x = sisi menara, y 0 = garis air. Panjang ±300 m, lebar ±180 m dengan baling-baling.
     KIB      ukuran dan letak semua benda di geladak (dipakai juga untuk tabrakan di hz_zzzzzz_zzzzzkapal.js)
     kpBadan  lambung, geladak bawah, lengan dan rumah baling-baling, menara komando, mesin buritan: satu mesh
     kpGeladak permukaan landasan bergambar
   Bahan logam, landasan, langit, dan awan ada di e_bahan_kapal.js.
   ===================================================================== */
const KIAT=1.5;// tambahan tinggi ruang anjungan
const KIB={dk:20,/* tinggi geladak */bilah:[[64,76],[-64,76],[64,-78],[-64,-78]],rb:26,
 tepi:[[20,141],[27,122],[33,96],[33,46],[50,34],[50,-40],[34,-54],[34,-112],[28,-138],[-28,-138],[-34,-112],[-34,-54],[-48,-40],[-48,34],[-33,46],[-33,96],[-27,122],[-20,141]],
 // meriam besar: x, z, arah istirahat, tinggi alas
 meriam:[[24,103,.25],[-24,103,-.25],[-39,22,-1.2],[-39,-28,-1.9],[26,-103,2.75],[-26,-103,-2.75],[40,27,.5],[40,-33,2.6]],
 kecil:[[29.5,84,1.3],[-29.5,84,-1.3],[30.5,56,1.5],[-30.5,56,-1.5],[-45,-3,-1.57],[31,-66,1.6],[-31,-66,-1.6],[31,-86,1.7],[-31,-86,-1.7],[0,-134,3.14]],
 rudal:[[21,-121,2.6],[-21,-121,-2.6],[21,122,.3],[-21,122,-.3]],
 jet:[[25,70,-2.2],[-25,70,2.2],[24,-55,-.8],[-24,-55,.8],[24,-74,-.8],[-24,-74,.8]],
 menara:[41,-3,7.5,20]/* x, z, setengah lebar, setengah panjang */,heli:[-24,-2],muncul:[24.5,-16]};
const kpDalam=(x,z,m=0)=>{const P=KIB.tepi;let c=false,d=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[e,f]=P[j];if(b>z!==f>z&&x<(e-a)*(z-b)/(f-b)+a)c=!c;const X=e-a,Z=f-b,u=Math.max(0,Math.min(1,((x-a)*X+(z-b)*Z)/(X*X+Z*Z)));d=Math.min(d,Math.hypot(a+X*u-x,b+Z*u-z))}return(c?d:-d)>=m};
const KIW=[0x7f8d9c,0x55616f,0x2c3540,0xe9b43a,0x63e6ff,0x9aa7b5,0x7c2b28];// abu lambung, abu tua, arang, emas, cahaya, abu muda, cat bawah air
const KIBH=(()=>{const a=[];return{get m(){return a[0]||(a[0]=kiBahan(0))},get r(){return a[1]||(a[1]=kiBahan(1))},get l(){return a[2]||(a[2]=kiBahan(2,1.6))}}})();// badan kapal, rumah meriam, benda kecil

// permukaan f(u,v)->[x,y,z]; muka dibalik kalau menghadap ke dalam (kearah: titik pusat)
function kpKulit(f,n,m,pusat){const P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)P.push(...f(i/n,j/m));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j;I.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 const N=g.attributes.normal;let d=0;for(let i=0;i<N.count;i++)for(let k=0;k<3;k++)d+=N.array[i*3+k]*(P[i*3+k]-pusat[k]);if(d<0){for(let i=0;i<I.length;i+=3)[I[i],I[i+1]]=[I[i+1],I[i]];g.setIndex(I);g.computeVertexNormals()}return g}
// setengah lebar lambung di ketinggian y (dipakai bentuk dan tabrakan)
const kpLebar=(z,y)=>{const u=(z+146)/276,t=Math.max(0,1-Math.pow(Math.max(0,(u-.58)/.42),2.1)),b=u<.1?.86+1.4*u:1,air=21.5*Math.pow(t,.72)*b,atas=(30*Math.pow(t,.36)+.6)*(u<.06?.93:1);
 return y<-3?air*(.52+.36*(y+7.5)/4.5):y<1?air*(.88+.12*(y+3)/4):y<7?air+(atas-air)*.18*(y-1)/6:air+(atas-air)*(.18+.82*(y-7)/10)};

/* ---------- perincian badan kapal: pipa, tangga, jaring, rakit, antena, kendaraan geladak ---------- */
const KIKERETA=[[31.4,14.5,.1],[31.6,-19.5,3.1],[-29.5,46.6,1.2]];// kendaraan penarik: x, z, arah
function kpRinci(R){const[a,b,c,e,l,w]=KIW,hm=GFX.r,P=KIB.tepi;
 // jaring keselamatan dan rakit penolong di luar tepi geladak
 P.forEach((A,i)=>{const B=P[(i+1)%P.length],L=Math.hypot(B[0]-A[0],B[1]-A[1]),r=Math.atan2(B[0]-A[0],B[1]-A[1]),X=(A[0]+B[0])/2,Z=(A[1]+B[1])/2;let nx=Math.cos(r),nz=-Math.sin(r);if(kpDalam(X+nx,Z+nz)){nx=-nx;nz=-nz}if(L<9)return;
  R.ta(pelat(1.7,.08,L-1.5,.02),0x39434e,[X+nx*1.1,18.7,Z+nz*1.1],[0,r,0]);const n=hm?Math.ceil(L/12):Math.ceil(L/3.4);for(let k=0;k<n;k++){const u=(k+.5)/n;R.ta(pelat(1.9,.16,.16,.03),w,[A[0]+(B[0]-A[0])*u+nx,18.62,A[1]+(B[1]-A[1])*u+nz],[0,r,0]);if(!hm&&k%3===1)R.ta(cylG(.48,.48,1.7,12),0xe8edf0,[A[0]+(B[0]-A[0])*u+nx*.55,17.5,A[1]+(B[1]-A[1])*u+nz*.55],[Math.PI/2,0,-r])}});
 // kabel penahan pendaratan dan pelindung semburan di ujung rel pelontar
 [-104,-94,-84,-74].forEach(q=>{R.ta(cylG(.07,.07,29,6),0x8d969f,[0,20.09,q],[0,0,Math.PI/2]);[-1,1].forEach(s=>R.ta(pelat(1,.24,.9,.06),c,[s*14.6,20.1,q]))});
 [-7.5,7.5].forEach(x=>{R.ta(pelat(8.4,.16,4.6,.04),0x4c5762,[x,20.06,43.4]);for(let i=0;i<5;i++)R.ta(pelat(1.5,.1,4.3,.03),0x2a323b,[x-3.3+i*1.65,20.14,43.4]);R.ta(pelat(1.2,.35,2.4,.08),w,[x,20.15,52]);R.ta(pelat(.4,.3,.8,.05),e,[x,20.35,52.6])});
 // garis tangga, pipa, dan kisi di dinding lambung
 [-1,1].forEach(s=>{for(let i=0;i<(hm?4:9);i++){const q=-120+i*(hm?52:25);if(Math.abs(Math.abs(q)-77)<17)continue;for(let k=0;k<(hm?0:9);k++)R.ta(pelat(.12,.1,1.1,.02),w,[s*(kpLebar(q,3+k)+.22),3+k*1.15,q]);R.ta(cylG(.18,.18,10,8),b,[s*(kpLebar(q+4,8)+.28),8.2,q+4],[0,0,s*-.12])}
  R.ta(cylG(.26,.26,88,8),b,[s*29.6,15.2,0],[Math.PI/2,0,0]);R.ta(cylG(.16,.16,88,8),e,[s*29.9,14.5,0],[Math.PI/2,0,0]);
  // jangkar dan angka lambung
  R.ta(cylG(1.1,1.1,.5,16),c,[s*(kpLebar(112,11)+.1),11,112],[0,0,Math.PI/2]);R.ta(pelat(.4,3,.7,.1),0x1b2128,[s*(kpLebar(112,9.4)+.35),9.3,112]);R.ta(pelat(.45,.7,2.6,.12),0x1b2128,[s*(kpLebar(112,8)+.35),7.9,112]);
  // antena cambuk di pinggir geladak
  if(!hm)[-122,-48,60,110].forEach((q,i)=>R.ta(cylG(.04,.1,8,5),w,[s*(i===1?47:i===2?34.6:30.5),21,q],[0,0,s*-.9]))});
 // menara: pipa, tangga, balkon, panel radar datar, piringan, lampu sorot, angka
 {const[x,q]=KIB.menara;R.di([x,20,q],null,1,k=>{[-1,1].forEach(s=>{for(let i=0;i<3;i++)k.ta(cylG(.16,.16,7.4,8),i?b:w,[s*7.45,4.2,17.2-i*.55]);k.ta(pelat(1.5,.14,30,.04),b,[s*7.3,9.2,0]);[9.8,10.3].forEach(y=>k.ta(pelat(.06,.06,30,.01),w,[s*8,y,0]));for(let i=0;i<9;i++)k.ta(cylG(.05,.05,1.1,5),w,[s*8,9.8,-15+i*3.75]);
   k.ta(pelat(.35,3.6,3.6,.3),0x39434e,[s*6.85,12.8,12.3],[0,Math.PI/4*0,0]);k.ta(pelat(.4,3,3,.25),0x1c2a38,[s*6.95,12.8,12.3]);k.ta(pelat(1.8,1.2,1.4,.1),w,[s*7.2,1,8]);k.ta(cylG(.5,.5,.4,14),c,[s*7.7,5.8,-17.6],[0,0,Math.PI/2]);
   for(let i=0;i<(hm?0:12);i++)k.ta(pelat(.1,.08,.7,.02),w,[s*7.6,.6+i*.62,-12.6]);
   k.ta(cylG(.55,.7,.7,14),b,[s*8.4,23.3+KIAT,10.5]);k.ta(cylG(.62,.5,.9,16),c,[s*8.4,24+KIAT,10.7],[1.15,0,0]);k.ta(cylG(.52,.52,.08,16),0xfff3cf,[s*8.4,24.2+KIAT,11.15],[1.15,0,0],1,{g:.9})});
  [[-5,23.6+KIAT,-8],[5,23.2+KIAT,7]].forEach(([X,Y,Z],i)=>{k.ta(cylG(.2,.3,1.4,8),b,[X,Y,Z]);k.ta(gget('kppiring',()=>bubut([[0,-.1],[.9,.05],[1.5,.4],[1.9,.95],[1.82,.98],[1.4,.5],[.8,.17],[0,.04]],20)),0xe4e9ed,[X,Y+1,Z],[.8,i*2,0])});
  for(let i=0;i<4;i++)k.ta(pelat(2,.9,1.6,.15),i%2?w:b,[-4+i*2.7,23.1+KIAT,-9.6]);k.ta(pelat(3,2.2,.5,.1),c,[0,26+KIAT,6.4]);k.ta(pelat(2.6,1.8,.2,.05),l,[0,26+KIAT,6.7],[0,0,0],1,{g:.35});})}
 // kendaraan penarik, gerobak rudal, dan tabung bahan bakar
 KIKERETA.forEach(([x,q,h],i)=>R.di([x,20,q],[0,h,0],1,k=>{k.ta(pelat(1.7,.7,3,.15),e,[0,.75,0]);k.ta(pelat(1.5,.5,1.1,.1),0x2a323b,[0,1.25,-.7]);k.ta(pelat(1.2,.7,.2,.06),0x2a323b,[0,1.6,-1.15]);k.ta(cylG(.05,.05,1.3,5),c,[.7,1.7,-1.3]);k.ta(sphG(.14,8,6),0xffa52e,[.7,2.4,-1.3],[0,0,0],1,{g:1});[-1,1].forEach(s=>[-1,1].forEach(z=>k.ta(cylG(.4,.4,.35,14),0x14181d,[s*.85,.4,z],[0,0,Math.PI/2])));
  k.di([0,0,-3.7],null,1,g=>{g.ta(pelat(1.5,.2,2.8,.05),0x55616f,[0,.6,0]);[-1,1].forEach(s=>[-.9,.9].forEach(z=>g.ta(cylG(.28,.28,.25,12),0x14181d,[s*.75,.3,z],[0,0,Math.PI/2])));[-.45,0,.45].forEach(X=>{g.ta(cylG(.18,.18,2.5,10),0xf1f4f6,[X,.92,0],[Math.PI/2,0,0]);g.ta(coneG(.18,.5,10),0xd7262e,[X,.92,1.5],[Math.PI/2,0,0])})})}));
}

const kpBadan=()=>gget('kpBadan'+(GFX.r?'r':''),()=>{const R=new Rakit(),[a,b,c,e,l,w,m]=KIW,n=GFX.r?30:64,rj=GFX.r?28:60,z=u=>-146+u*276;
 /* == lambung: lapisan demi lapisan supaya lipatannya tegas == */
 [[-7.5,-3,m],[-3,.9,m],[.9,2,0x1b2128],[2,7,a],[7,12,a],[12,17,w]].forEach(([y0,y1,k])=>[-1,1].forEach(s=>R.ta(kpKulit((u,v)=>{const y=y0+(y1-y0)*v,lz=z(u)+(u>.9?(u-.9)*10*(y+7.5)*.55:0);return[s*kpLebar(z(u),y),y,lz]},n,2,[s*2,(y0+y1)/2,-10]),k)));
 R.ta(kpKulit((u,v)=>[(v*2-1)*kpLebar(z(u),-7.5),-7.5,z(u)],n,2,[0,5,0]),(x,y,q)=>Math.abs(x)<2.5?[.16,.18,.21]:[.42,.15,.14]);
 R.ta(kpKulit((u,v)=>{const y=-7.5+24.5*u;return[(v*2-1)*kpLebar(-146,y),y,-146]},6,2,[0,5,0]),b);
 // garis emas-merah di lambung, jendela, dan galeri samping
 [-1,1].forEach(s=>{R.ta(kpKulit((u,v)=>{const y=12.2+.7*v,q=-138+u*236;return[s*(kpLebar(q,y)+.12),y,q]},n,1,[0,12,0]),e);
  for(let i=0;i<(GFX.r?16:34);i++){const q=-128+i*(GFX.r?13:6.2);if(Math.abs(q)<45&&i%2)continue;R.ta(pelat(.3,.8,2.6,.05),0xffdf9e,[s*(kpLebar(q,9.4)+.05),9.4,q],[0,0,0],1,{g:.7})}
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
   for(const y of[3.2,6])for(let i=0;i<8;i++)k.ta(pelat(14.9,.75,2,.05),0xffdf9e,[0,y,-15.4+i*4.4],[0,0,0],1,{g:.7});for(let i=0;i<6;i++)k.ta(pelat(13.3,.8,2.4,.05),0xffdf9e,[0,12.8,-11+i*4.4],[0,0,0],1,{g:.7});
   // pintu ke geladak
   k.ta(pelat(.6,3.4,2.8,.1),c,[-7.5,1.7,0]);k.ta(pelat(.7,3,2.2,.08),0xffd9a0,[-7.55,1.6,0],[0,0,0],1,{g:.55});k.ta(pelat(2.2,.3,4,.08),e,[-8.4,3.8,0]);
   // anjungan: kaca miring mengelilingi, sayap pengintai
   k.ta(pelat(17,1.2,24,.4),b,[0,16.6,1]);[-1,1].forEach(S=>{k.ta(pelat(.3,.35,21.8,.05),l,[S*8,17.25,1],[0,0,0],1,{g:.9});k.ta(pelat(16.2,.35,.3,.05),l,[0,17.25,1+S*10.8],[0,0,0],1,{g:.9});for(let i=0;i<8;i++)k.ta(pelat(.36,5.8,.3,.05),a,[S*8.2,19.95,-8.3+i*2.66],[0,0,S*-.06]);for(let i=0;i<4;i++)k.ta(pelat(.26,5.8,.36,.05),a,[-6.9+i*4.6,19.95,1+S*10.95],[S*.045,0,0])});
   k.ta(pelat(23,.7,5,.2),b,[0,16.9,6]);k.di([0,KIAT,0],null,1,k=>{k.ta(pelat(18.4,1.4,24.6,.4,.95,.95),a,[0,22,1]);
   k.ta(pelat(9,5,14,.5,.85,.8),w,[0,25,-1]);[[-3,28.6,4,1.9],[3.2,28.4,-5,1.6],[-4,24.2,9,1.4]].forEach(([X,Y,Z,r])=>k.ta(sphG(r,18,14),0xe9eef2,[X,Y,Z]));
   // tiang utama
   k.ta(cylG(.45,1.3,22,10),b,[0,37,-2]);[31,35.5,40].forEach((y,i)=>{k.ta(pelat(10-i*2.6,.45,.7,.1),b,[0,y,-2]);[-1,1].forEach(s=>k.ta(sphG(.34,8,6),i%2?0x7dff9a:0xff4a4a,[s*(4.8-i*1.3),y+.5,-2],[0,0,0],1,{g:1}))});k.ta(sphG(.55,10,8),0xff4a4a,[0,48.3,-2],[0,0,0],1,{g:1});for(let i=0;i<4;i++)k.ta(cylG(.06,.12,9,5),w,[i%2?4:-4,28,-6-i*1.6]);
   });k.ta(pelat(5,7,6,.5,.8,.7),b,[2,12,-17.4],[-.18,0,0]);[-1.2,1.2].forEach(X=>k.ta(cylG(1,1.2,5,14),c,[2+X,17,-17.8],[-.18,0,0]))})}
 /* == alas meriam, lampu landasan, dan perlengkapan == */
 KIB.meriam.forEach(([x,q])=>{R.ta(ptSegi(7.2,7.8,1.4,GFX.r?12:20),b,[x,20.6,q]);R.ta(TRS(7.1,.16,6,GFX.r?20:36),l,[x,21.25,q],[Math.PI/2,0,0],1,{g:1})});KIB.kecil.forEach(([x,q])=>R.ta(cylG(2.2,2.6,1.7,14),b,[x,20.8,q]));
 for(let i=0;i<(GFX.r?14:28);i++)[-1,1].forEach(s=>R.ta(pelat(.5,.16,.5,.05),i%2?0xffffff:l,[s*15.2,20.1,-128+i*(GFX.r?19:9.4)],[0,0,0],1,{g:1}));
 [[-20,40],[-22.6,41],[-20.4,42.8],[22,46],[24.4,46.4]].forEach(([x,q],i)=>{R.ta(pelat(2.1,1.7,2.1,.12),i%2?0x6b7a4a:0x3e6b8f,[x,20.85,q],[0,i*.4,0]);R.ta(pelat(2.2,.25,2.2,.05),e,[x,21.3,q],[0,i*.4,0])});
 kpRinci(R);return R.jadi()});

/* ---------- permukaan landasan ---------- */
// Garis cat disimpan sebagai topeng (R putih, G emas, B merah) lalu ditajamkan di shader, jadi tetap tegas dari dekat walau teksturnya kecil.
// Tekstur kedua: R bayangan di kaki benda, G jejak ban, B oli dan hangus.
function kpGeladak(){const sh=new THREE.Shape(),P=KIB.tepi;P.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const g=new THREE.ShapeGeometry(sh);g.rotateX(-Math.PI/2);
 const H=HEMAT?1024:2048,W=H*104/288|0,t=cv(W,H,(c,w,h)=>{const k=h/288,X=x=>(x+52)*k,Y=z=>h-(z+144)*k,pt='#f00',kn='#0f0',mr='#00f',no='#000';c.fillStyle=no;c.fillRect(0,0,w,h);
   c.fillStyle=pt;[-14.4,14.4].forEach(x=>c.fillRect(X(x)-.25*k,Y(136),.5*k,268*k));for(let z=-120;z<120;z+=14)c.fillRect(X(-.35),Y(z+7),.7*k,7*k);for(const z of[-131,125])for(let i=0;i<8;i++)c.fillRect(X(-12.6+i*3.3),Y(z+9),1.7*k,9*k);
   for(const x of[-7.5,7.5]){c.fillStyle=no;c.fillRect(X(x)-1.4*k,Y(134),2.8*k,86*k);c.fillStyle=kn;c.fillRect(X(x)-1.25*k,Y(134),.3*k,86*k);c.fillRect(X(x)+.95*k,Y(134),.3*k,86*k)}
   const bahaya=(x0,z0,W,H_)=>{c.save();c.beginPath();c.rect(X(x0),Y(z0+H_),W*k,H_*k);c.clip();c.fillStyle=no;c.fillRect(X(x0),Y(z0+H_),W*k,H_*k);c.fillStyle=kn;for(let q=-H_-W;q<W+H_;q+=2.4){c.beginPath();c.moveTo(X(x0+q),Y(z0));c.lineTo(X(x0+q+1.2),Y(z0));c.lineTo(X(x0+q+1.2+H_),Y(z0+H_));c.lineTo(X(x0+q+H_),Y(z0+H_));c.fill()}c.restore()};[[-16.6,46],[15.4,46],[-16.6,-112],[15.4,-112]].forEach(([x,z])=>bahaya(x,z,1.2,60));[-7.5,7.5].forEach(x=>bahaya(x-4.6,40.2,9.2,.9));
   const lift=(x,z,a,b)=>{c.strokeStyle=kn;c.lineWidth=.5*k;c.strokeRect(X(x-a),Y(z+b),a*2*k,b*2*k);c.setLineDash([1.6*k,1.2*k]);c.lineWidth=.28*k;c.strokeRect(X(x-a+1.1),Y(z+b-1.1),(a*2-2.2)*k,(b*2-2.2)*k);c.setLineDash([])};lift(24.5,-64,7.5,15);lift(-24.5,-64,7.5,15);
   // garis pandu lengkung dari tempat parkir ke landasan
   c.strokeStyle=kn;c.lineWidth=.32*k;[[1,70],[-1,70],[1,-55],[-1,-55],[1,-74],[-1,-74]].forEach(([s,z])=>{c.beginPath();c.moveTo(X(s*24),Y(z));c.quadraticCurveTo(X(s*11),Y(z),X(s*7.5),Y(z+18));c.stroke()});
   // tempat parkir pesawat dan lingkaran bahaya di sekeliling meriam
   c.lineWidth=.34*k;KIB.meriam.forEach(([x,z])=>{c.strokeStyle=mr;c.beginPath();c.arc(X(x),Y(z),9.3*k,0,7);c.stroke()});c.strokeStyle=pt;KIB.jet.forEach(([x,z,r])=>{c.save();c.translate(X(x),Y(z));c.rotate(-r);c.lineWidth=.3*k;for(const[a,b]of[[-6,-7],[6,-7],[-6,8.6],[6,8.6]]){c.beginPath();c.moveTo(a*k,(b-Math.sign(b)*2)*k*-1);c.lineTo(a*k,-b*k);c.lineTo((a-Math.sign(a)*2)*k,-b*k);c.stroke()}c.restore()});
   {const[x,z]=KIB.heli;c.strokeStyle=pt;c.lineWidth=.7*k;c.beginPath();c.arc(X(x),Y(z),7.4*k,0,7);c.stroke();c.strokeStyle=kn;c.lineWidth=.36*k;c.beginPath();c.arc(X(x),Y(z),8.3*k,0,7);c.stroke();c.fillStyle=pt;c.fillRect(X(x-2.8),Y(z+3.6),1.3*k,7.2*k);c.fillRect(X(x+1.5),Y(z+3.6),1.3*k,7.2*k);c.fillRect(X(x-2.8),Y(z+.65),5.6*k,1.3*k)}
   const tulis=(s,x,z,b,a=0)=>{c.save();c.translate(X(x),Y(z));c.scale(-1,1);c.rotate(a);c.font=`900 ${b*k}px Nunito,Arial,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,0);c.restore()};
   const kosong=(x,z,a,b)=>{c.fillStyle=no;c.fillRect(X(x-a),Y(z+b),a*2*k,b*2*k)};kosong(0,-96,1.2,9);kosong(0,99,1.2,8);kosong(0,20,1,46);c.fillStyle=pt;tulis('01',0,-96,17);tulis('01',0,99,15,Math.PI);c.fillStyle=kn;tulis('NUSANTARA',0,20,15,-Math.PI/2);
   c.fillStyle=mr;c.fillRect(X(-9),Y(-28),18*k,5*k);c.fillStyle=pt;c.fillRect(X(-9),Y(-33),18*k,5*k);
   c.fillStyle=kn;KIB.meriam.forEach(([x,z],i)=>tulis('M'+(i+1),x+(Math.abs(x)>30?-Math.sign(x)*10.6:0),z+(Math.abs(x)>30?0:z>0?-11.2:11.2),2.4,z<0&&Math.abs(x)<30?Math.PI:0))});t.anisotropy=8;
 const h2=HEMAT?512:1024,w2=h2*104/288|0,t2=cv(w2,h2,(c,w,h)=>{const k=h/288,X=x=>(x+52)*k,Y=z=>h-(z+144)*k,r=ACAK(19);c.fillStyle='#000';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';
   const bul=(x,z,a,b,q=1)=>{const g=c.createRadialGradient(X(x),Y(z),a*k,X(x),Y(z),b*k);g.addColorStop(0,`rgba(255,0,0,${q})`);g.addColorStop(.35,`rgba(255,0,0,${q*.45})`);g.addColorStop(1,'rgba(255,0,0,0)');c.fillStyle=g;c.fillRect(X(x-b),Y(z+b),b*2*k,b*2*k)},kot=(x,z,a,b,l,q)=>{for(let i=0;i<7;i++){const u=l*(1-i/7);c.fillStyle=`rgba(255,0,0,${q/7*(.5+i*.16)})`;c.fillRect(X(x-a-u),Y(z+b+u),(a+u)*2*k,(b+u)*2*k)}};
   KIB.meriam.forEach(([x,z])=>bul(x,z,7,13));KIB.kecil.forEach(([x,z])=>bul(x,z,2.1,4.6));KIB.rudal.forEach(([x,z])=>bul(x,z,1.7,4.6));kot(KIB.menara[0],KIB.menara[1],7.5,20,5.5,.95);KIKERETA.forEach(([x,z])=>bul(x,z,.6,2.6,.8));KIB.jet.forEach(([x,z,q])=>{c.save();c.translate(X(x),Y(z));c.rotate(-q);const g=c.createRadialGradient(0,0,0,0,0,7*k);g.addColorStop(0,'rgba(255,0,0,.75)');g.addColorStop(1,'rgba(255,0,0,0)');c.fillStyle=g;c.scale(.85,1.1);c.fillRect(-8*k,-8*k,16*k,16*k);c.restore()});
   c.strokeStyle='rgba(255,0,0,.10)';P.forEach((A,i)=>{const B=P[(i+1)%P.length];for(let q=1;q<6;q++){c.lineWidth=q*.6*k;c.beginPath();c.moveTo(X(A[0]),Y(A[1]));c.lineTo(X(B[0]),Y(B[1]));c.stroke()}});
   for(let i=0;i<190;i++){const x=(r()<.5?-1:1)*(r()<.7?1.8+r()*1.5:5.5+r()*4),z=-126+r()*90,L=8+r()*62;c.strokeStyle=`rgba(0,255,0,${.05+r()*.16})`;c.lineWidth=(.25+r()*.45)*k;c.beginPath();c.moveTo(X(x),Y(z));c.quadraticCurveTo(X(x+(r()-.5)*1.4),Y(z+L/2),X(x+(r()-.5)*2.4),Y(z+L));c.stroke()}
   for(let i=0;i<46;i++){const s=r()<.5?-1:1,z=[70,-55,-74][i%3]+(r()-.5)*6;c.strokeStyle=`rgba(0,255,0,${.06+r()*.12})`;c.lineWidth=.3*k;c.beginPath();c.moveTo(X(s*(24+r()*3)),Y(z));c.quadraticCurveTo(X(s*(10+r()*4)),Y(z+r()*4),X(s*(6+r()*3)),Y(z+16+r()*20));c.stroke()}
   for(let i=0;i<130;i++){const x=(r()-.5)*94,z=-134+r()*268,R=.4+r()*r()*5,g=c.createRadialGradient(X(x),Y(z),0,X(x),Y(z),R*k);g.addColorStop(0,`rgba(0,0,255,${.25+r()*.5})`);g.addColorStop(1,'rgba(0,0,255,0)');c.fillStyle=g;c.fillRect(X(x-R),Y(z+R),R*2*k,R*2*k)}
   [-7.5,7.5].forEach(x=>{const g=c.createLinearGradient(0,Y(44),0,Y(22));g.addColorStop(0,'rgba(0,0,255,.95)');g.addColorStop(1,'rgba(0,0,255,0)');c.fillStyle=g;c.fillRect(X(x-3.6),Y(44),7.2*k,22*k)})});t2.anisotropy=4;
 return new THREE.Mesh(g,kiBahanDek(t,t2))}

/* ---------- meriam besar tiga laras: rumah berputar, laras mengangguk (poros 0,0,0 di pangkal laras) ---------- */
const kpRumah=()=>gget('kpRumah2'+(GFX.r?'r':''),()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW,n=GFX.r?16:40;
 R.ta(cylG(6.5,6.9,.5,n),c,[0,.25,0]);R.ta(cylG(6.0,6.3,.9,n),b,[0,.9,0]);R.ta(TRS(6.35,.09,6,n),l,[0,.62,0],[Math.PI/2,0,0],1,{g:1});if(!GFX.r)for(let i=0;i<24;i++){const q=i/24*6.283;R.ta(cylG(.16,.16,.2,6),w,[Math.sin(q)*6.62,.55,Math.cos(q)*6.62])}
 // badan lapis baja bersegi: pelat depan miring, sisi menyempit, ekor
 {const h=new THREE.Shape();[[-5.4,-7.6],[5.4,-7.6],[6.6,-4.4],[6.6,1.8],[4.9,6.2],[-4.9,6.2],[-6.6,1.8],[-6.6,-4.4]].forEach(([x,z],i)=>i?h.lineTo(x,-z):h.moveTo(x,-z));const g=new THREE.ExtrudeGeometry(h,{depth:4.1,bevelEnabled:true,bevelThickness:.35,bevelSize:.35,bevelSegments:2});g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const u=Math.max(0,p.getY(i))/4.4,z=p.getZ(i);p.setX(i,p.getX(i)*(1-.17*u*u));p.setZ(i,z>0?z*(1-.40*u*u):z*(1-.08*u))}g.computeVertexNormals();const q=g.index?g.toNonIndexed():g;q.computeVertexNormals();R.ta(q,a,[0,1.55,0])}
 R.ta(pelat(8.6,.7,8,.22,.86,.86),b,[0,6.25,-2.6]);R.ta(pelat(1.6,.12,6.4,.04),e,[0,6.66,-2.6]);
 // pelat tambahan di sisi, garis cat emas, angka lambung
 [-1,1].forEach(s=>{R.ta(pelat(.5,2.7,6.4,.14,.9,.86),b,[s*6.35,3.5,-1.4],[0,0,s*.14]);R.ta(pelat(.16,.42,6,.04),e,[s*6.72,2.55,-1.4],[0,0,s*.14]);for(let i=0;i<3;i++)R.ta(pelat(.14,1.1,1.3,.05),0x3b4651,[s*6.62,3.8,-3.4+i*1.9],[0,0,s*.14]);
  // pengukur jarak, periskop, palka, tangga, peluncur asap
  R.ta(cylG(.62,.62,2.2,16),w,[s*6.2,5.1,1.2],[0,0,Math.PI/2]);R.ta(cylG(.5,.5,.12,16),0x0b1a28,[s*7.34,5.1,1.2],[0,0,Math.PI/2]);R.ta(TRS(.56,.09,6,18),b,[s*7.3,5.1,1.2],[0,Math.PI/2,0]);
  R.ta(cylG(.85,.95,.35,18),b,[s*2.7,6.75,-3.6]);R.ta(cylG(.7,.7,.12,18),w,[s*2.7,6.98,-3.6]);R.ta(pelat(.7,.7,.9,.1),b,[s*3,6.9,-.6]);R.ta(pelat(.5,.34,.06,.02),l,[s*3,6.98,-.13],[0,0,0],1,{g:.9});
  if(!GFX.r){for(let i=0;i<6;i++)R.ta(pelat(.9,.07,.09,.02),w,[s*4.4,1.9+i*.6,-7.95-i*-.03]);for(let i=0;i<4;i++)R.ta(cylG(.2,.2,.9,8),c,[s*(5.2+i*.02),4.4,3.9-i*.5],[.7,0,s*-.5]);R.ta(cylG(.04,.07,5,5),w,[s*3.9,8.9,-6],[-.12,0,s*-.1])}
  R.ta(pelat(1.6,1.5,3,.2),b,[s*3.2,2.6,-8.4]);for(let i=0;i<4;i++)R.ta(pelat(1.3,.12,.1,.02),0x14181d,[s*3.2,2.15+i*.3,-9.92])});
 // celah laras: pelindung gelap
 [-3,0,3].forEach(x=>{R.ta(pelat(2.5,2.9,1.6,.3),b,[x,3.3,4.7],[-.32,0,0]);R.ta(pelat(1.9,2.3,.5,.2),0x14181d,[x,3.35,5.5],[-.2,0,0])});R.ta(sphG(1,18,10),0xe4e9ed,[0,7.3,-4.6],[0,0,0],[1,.8,1]);return R.jadi()});
const kpLaras=()=>gget('kpLaras2'+(GFX.r?'r':''),()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW,n=GFX.r?10:24;[-3,0,3].forEach(x=>{
  R.ta(bubut(tajam([[0,-1],[1.25,-.9],[1.35,0],[1.3,1.2],[1.12,2.4],[1.12,4.2],[.98,4.4],[.92,7.6],[1.02,7.7],[1.02,8.3],[.88,8.4],[.74,13.6],[.70,15.6],[.98,15.8],[1.04,16.3],[1.04,17.7],[.96,18.1],[.56,18.1],[.5,17.6],[0,17.4]]),n),(X,Y)=>Y>17.95?[.10,.11,.12]:Y>15.7?[.20,.22,.25]:Y>7.65&&Y<8.35?[.90,.68,.22]:Y<4.3?[.36,.42,.48]:[.50,.55,.60],[x,0,0],[Math.PI/2,0,0]);
  // rem moncong berlubang, selubung panas, cincin energi tipis
  if(!GFX.r)for(let k=0;k<3;k++)[-1,1].forEach(s=>R.ta(pelat(.16,.8,.34,.05),0x0a0c0e,[x+s*.99,0,16.4+k*.48]));[5.2,6.1,7].forEach(z=>R.ta(TRS(.99,.07,6,n),b,[x,0,z]));[9.8,11.4,13].forEach((z,i)=>R.ta(TRS(.86-i*.045,.055,6,n),l,[x,0,z],[0,0,0],1,{g:1}));R.ta(pelat(.5,.4,5.4,.1),b,[x,1.12,4.6]);R.ta(cylG(.13,.13,5.4,8),w,[x+.7,.95,4.8],[Math.PI/2,0,0])});return R.jadi()});

/* ---------- meriam cepat berlaras enam (poros laras di 0,1.1,.75) dan peluncur rudal delapan sel ---------- */
const kpCepat=()=>gget('kpCepat',()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW,n=GFX.r?12:24;R.ta(cylG(1.5,1.65,.45,n),c,[0,.1,0]);R.ta(TRS(1.5,.05,6,n),l,[0,.36,0],[Math.PI/2,0,0],1,{g:1});R.ta(pelat(2.1,1.1,2.4,.2,.9,.9),a,[0,.85,-.5]);[-1,1].forEach(s=>{R.ta(pelat(.45,1.9,1.7,.14,.9,.7),b,[s*1.05,1.35,.2]);R.ta(cylG(.4,.4,.2,14),w,[s*1.32,1.2,.4],[0,0,Math.PI/2]);R.ta(cylG(.5,.5,1.3,14),c,[s*1.3,.75,-1],[Math.PI/2,0,0]);R.ta(pelat(.1,.3,1.5,.03),e,[s*1.32,1.95,.1])});
 R.ta(cylG(.62,.72,1.2,n),0xe9edf0,[0,2.4,-.55]);R.ta(sphG(.62,n,12),0xe9edf0,[0,3,-.55]);R.ta(TRS(.66,.04,6,n),b,[0,2.5,-.55],[Math.PI/2,0,0]);R.ta(pelat(.7,.5,.5,.1),c,[.72,2.05,.35]);R.ta(cylG(.16,.16,.08,12),0x0b1a28,[.72,2.08,.63],[Math.PI/2,0,0]);return R.jadi()});
const kpCepatL=()=>gget('kpCepatL',()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW,n=GFX.r?6:10;R.ta(cylG(.5,.5,1.5,16),b,[0,0,.2],[Math.PI/2,0,0]);R.ta(cylG(.36,.44,.8,16),c,[0,0,1.2],[Math.PI/2,0,0]);for(let i=0;i<6;i++){const q=i*1.0472;R.ta(cylG(.085,.085,3.4,n),0x5d656d,[Math.sin(q)*.24,Math.cos(q)*.24,3],[Math.PI/2,0,0]);R.ta(cylG(.05,.05,.06,n),0x08090a,[Math.sin(q)*.24,Math.cos(q)*.24,4.71],[Math.PI/2,0,0])}[2.2,3.4,4.4].forEach(z=>R.ta(cylG(.36,.36,.14,16),b,[0,0,z],[Math.PI/2,0,0]));R.ta(pelat(.5,.5,1.4,.1),a,[.6,0,.1]);return R.jadi()});
const kpRudal=()=>gget('kpRudal'+(GFX.r?'r':''),()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW,n=GFX.r?12:24;R.ta(cylG(1.55,1.75,.5,n),c,[0,.2,0]);R.ta(TRS(1.55,.05,6,n),l,[0,.5,0],[Math.PI/2,0,0],1,{g:1});R.ta(cylG(.75,.95,1.1,n),b,[0,.95,0]);[-1,1].forEach(s=>R.ta(pelat(.4,2.5,1.5,.12,.9,.6),a,[s*.82,2,-.1]));R.ta(cylG(.28,.28,2.2,12),w,[0,2.8,-.1],[0,0,Math.PI/2]);
 [-1,1].forEach(s=>R.ta(cylG(.09,.13,1.9,8),0xc9d0d6,[s*.45,2,.8],[.75,0,0]));
 R.di([0,2.95,0],[-.5,0,0],1,q=>[-1,1].forEach(s=>q.di([s*1.12,0,.1],null,1,k=>{k.ta(pelat(1.9,1.9,3.5,.12),a,[0,0,0]);[-1.35,-.2,1].forEach(z=>k.ta(pelat(2.02,2.02,.18,.05),b,[0,0,z]));k.ta(pelat(1.7,1.7,.1,.04),0x14181d,[0,0,1.76]);k.ta(pelat(1.5,.1,2.8,.03),e,[0,.98,0]);
  [-.43,.43].forEach(x=>[-.43,.43].forEach(y=>{k.ta(pelat(.76,.76,.12,.06),w,[x,y,1.8]);k.ta(cylG(.29,.29,.1,n),0x0a0c0e,[x,y,1.86],[Math.PI/2,0,0]);k.ta(gget('kpmisil',()=>bubut([[.21,-.4],[.21,0],[.16,.22],[.08,.38],[0,.44]],14)),(X,Y)=>Y>.05?[.78,.16,.14]:[.9,.92,.93],[x,y,1.72],[Math.PI/2,0,0])}));
  k.ta(pelat(1.6,1.6,.3,.08),c,[0,0,-1.85]);if(!GFX.r)for(let i=0;i<3;i++)k.ta(cylG(.05,.05,3.2,6),w,[s*.99,-.6+i*.3,0],[Math.PI/2,0,0])})));R.ta(sphG(.3,12,10),0x0b1a28,[0,3.9,1.1]);R.ta(pelat(.7,.5,.7,.1),b,[0,3.8,.7]);return R.jadi()});

/* ---------- bilah baling-baling, radar, pesawat tempur, awak ---------- */
const kpBilah=()=>gget('kpBilah',()=>{const R=new Rakit();for(let i=0;i<9;i++)R.di([0,0,0],[0,i*.6981,0],1,q=>{q.ta(kpKulit((u,v)=>{const r=3.6+u*17.2,w=(2.3+2.2*Math.sin(u*2.6))*(v*2-1),t=.75-.45*u;return[w*Math.cos(t),w*Math.sin(t)+.1*Math.cos((v-.5)*3),r]},6,2,[0,-3,10]),(x,y,z)=>z>19.4?[.92,.68,.22]:z>18.6?[.85,.87,.88]:[.24,.28,.33]);q.ta(kpKulit((u,v)=>{const r=3.6+u*17.2,w=(2.3+2.2*Math.sin(u*2.6))*(v*2-1),t=.75-.45*u;return[w*Math.cos(t),w*Math.sin(t)-.08,r]},6,2,[0,3,10]),0x3a434d)});return R.jadi()});
const kpRadar=()=>gget('kpRadar',()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW;R.ta(cylG(.5,.7,2,12),b,[0,0,0]);R.ta(pelat(11,3.4,.6,.2),w,[0,2.4,.4],[-.12,0,0]);for(let i=0;i<8;i++)R.ta(pelat(.2,3.5,.8,.04),b,[-4.9+i*1.4,2.4,.5],[-.12,0,0]);R.ta(pelat(1,.5,2.4,.1),e,[0,1.2,1.2]);return R.jadi()});
const kpJet=()=>gget('kpJet',()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW;R.ta(bubut([[0,-6],[.7,-5.9],[1.05,-3],[1.15,0],[.95,3.2],[.5,6],[0,8.2]],GFX.r?10:18),(x,y)=>y>6?[.2,.24,.29]:[.62,.68,.75],[0,1.9,0],[Math.PI/2,0,0],[1.15,1,.8]);R.ta(sphG(.72,16,10),0x15293d,[0,2.6,3],[0,0,0],[.8,.75,2.3]);
 [-1,1].forEach(s=>{const sayap=(P,t,k,y=0)=>{const h=new THREE.Shape();P.forEach(([x,z],i)=>i?h.lineTo(x*s,-z):h.moveTo(x*s,-z));const g=new THREE.ExtrudeGeometry(h,{depth:t,bevelEnabled:false});g.rotateX(-Math.PI/2);R.ta(g,k,[0,1.75+y,0])};sayap([[.8,2.4],[5.6,-2.4],[5.6,-3.6],[.8,-3.4]],.16,a);sayap([[4.6,-1.4],[5.6,-2.4],[5.6,-3.6],[4.6,-3.55]],.2,e,-.01);sayap([[.6,-3.7],[3,-5.6],[3,-6.5],[.6,-6]],.14,b);
  R.ta(pelat(.16,2.6,2.6,.05,1,.5),a,[s*1.1,3.2,-4.7],[-.3,0,s*-.3]);R.ta(pelat(.9,.9,4.6,.15),b,[s*1.05,1.6,.2]);R.ta(cylG(.5,.58,1.2,14),c,[s*.62,1.85,-6],[Math.PI/2,0,0]);R.ta(cylG(.4,.4,.1,14),0xffa858,[s*.62,1.85,-6.6],[Math.PI/2,0,0],1,{g:1});R.ta(cylG(.1,.1,3,6),0xf4f6f8,[s*3.4,1.45,-1.2],[Math.PI/2,0,0]);R.ta(cylG(.3,.3,.24,10),c,[s*1.3,.32,-1.4],[0,0,Math.PI/2]);R.ta(cylG(.07,.07,1.2,6),w,[s*1.3,.9,-1.4])});R.ta(cylG(.26,.26,.2,10),c,[0,.28,3.6],[0,0,Math.PI/2]);R.ta(cylG(.07,.07,1.3,6),w,[0,.9,3.6]);R.ta(pelat(1.0,.03,.5,.01),0xd7262e,[0,2.95,-1.6]);return R.jadi()});
const kpAwak=()=>prOrang([[7,40,.4,0xfacc15],[11,58,2.4,0x22c55e],[-10,52,-1.8,0xfacc15],[17,16,-1.2,0xf8fafc],[17.5,13.6,-1.9,0x2563eb],[-16.5,-44,1.2,0xdc2626],[17,-46,-1.4,0xdc2626],[-16,-12,-1.1,0x22c55e],[16.6,-82,-2,0xfacc15]].map(([x,z,ry,rompi],i)=>({look:{shirt:0x27323f,pants:0x1f2937,hair:0x14100d,hat:rompi},x,z,y:KIB.dk+.02,ry,s:1,tg:i%3?-.25:-1.5,kk:0,rompi,diri:1})));
