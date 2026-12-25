/* =====================================================================
   PESAWAT TEMPUR "CAPUNG PERAK" — pesawat dek Sabit Perak (Luna Raya), dilihat dari dekat.
   Satuan meter sebelum skala: +z hidung, y 0 lantai, panjang 13,6. Dipakai di geladak dan hanggar; mode Ringan tetap memakai klJetG.
     jtG(lipat)  bentuk; lipat 1 = ujung sayap terlipat ke atas (parkir), 0 = siap terbang
     jtM()       bahan: garis panel, tulisan, dan jelaga dari dua gambar (atas jtTA, samping jtTB) yang diproyeksikan ke badan
     saluran aG  0 badan bergambar, .3 polos (roda, kaki), .7 kaca, 1 menyala
   ===================================================================== */
// urutan titik dibetulkan supaya semua bidang menghadap ke luar (isi bertanda harus positif)
const jtLuar=(P,I)=>{let v=0;for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;v+=P[a]*(P[b+1]*P[c+2]-P[b+2]*P[c+1])+P[a+1]*(P[b+2]*P[c]-P[b]*P[c+2])+P[a+2]*(P[b]*P[c+1]-P[b+1]*P[c])}if(v<0)for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}return I};
const JTW={w:[.50,.53,.57],a:[.36,.39,.43],d:[.13,.15,.18],k:[.035,.04,.05],r:[.55,.05,.07],m:[.40,.42,.45],e:[.72,.46,.05]};
// badan licin dari irisan: [z, setengah lebar, tinggi atas, tinggi bawah, y tengah, kotak 2 (bulat) .. 5]
function jtLoft(S,n=20){const P=[],I=[];S.forEach(([z,w,a,b,y,k=2.4])=>{for(let i=0;i<n;i++){const t=i/n*Math.PI*2,c=Math.cos(t),s=Math.sin(t),q=2/k;P.push(Math.sign(c)*Math.abs(c)**q*w,y+Math.sign(s)*Math.abs(s)**q*(s>0?a:b),z)}});const m=S.length;
 for(let j=0;j<m-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;I.push(a,b,a+n,b,b+n,a+n)}[0,m-1].forEach((j,e)=>{const o=P.length/3,[z,,,,y]=S[j];P.push(0,y,z);for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;e?I.push(a,b,o):I.push(b,a,o)}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(jtLuar(P,I));g.computeVertexNormals();return g}
// sayap dan sirip: irisan [x, y, depan, belakang, tebal, nx, ny]; n arah tebal
function jtSirip(S){const K=[[0,0],[.22,.5],[.62,.42],[1,.05],[1,-.05],[.62,-.42],[.22,-.5]],n=K.length,P=[],I=[];S.forEach(([x,y,a,b,t,nx=0,ny=1])=>K.forEach(([u,v])=>P.push(x+nx*v*t,y+ny*v*t,a+(b-a)*u)));
 for(let j=0;j<S.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;I.push(a,a+n,b,b,a+n,b+n)}const u=(S.length-1)*n;for(let i=1;i<n-1;i++){I.push(0,i,i+1);I.push(u,u+i+1,u+i)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(jtLuar(P,I));const o=g.toNonIndexed(); o.computeVertexNormals();return o}
function jtRoda(R,x,y,z,r,l,w=JTW){const K={g:.3};R.ta(gget('jtban'+r+','+l,()=>bubut(tajam([[r*.62,-l/2],[r*.93,-l/2],[r,-l*.34],[r,l*.34],[r*.93,l/2],[r*.62,l/2]]),22)),w.k,[x,y,z],[0,0,Math.PI/2],1,K);R.ta(cylG(r*.64,r*.64,l*.8,18),w.m,[x,y,z],[0,0,Math.PI/2],1,K);[-1,1].forEach(s=>{R.ta(cylG(r*.2,r*.26,.05,10),w.a,[x+s*l*.42,y,z],[0,0,-s*Math.PI/2],1,K);for(let i=0;i<6;i++){const a=i*1.047;R.ta(cylG(r*.07,r*.07,.03,6),w.k,[x+s*l*.405,y+Math.cos(a)*r*.42,z+Math.sin(a)*r*.42],[0,0,Math.PI/2],1,K)}})}
const jtG=lipat=>gget('jtG'+lipat,()=>{const R=new Rakit(),c=JTW,k=krKotak,K={g:.3},T=(g,w,p,r,s,o)=>R.ta(g,w,p,r,s,o),dua=f=>[-1,1].forEach(f),pi=Math.PI/2;
 const Y=1.72;
 // badan: hidung runcing, punggung, ekor
 T(jtLoft([[6.95,.03,.03,.03,Y-.16,2],[6.5,.13,.12,.11,Y-.15,2.1],[5.8,.29,.25,.22,Y-.12,2.2],[5,.44,.36,.31,Y-.09,2.4],[4,.6,.47,.41,Y-.05,2.7],[2.8,.72,.56,.5,Y,3],[1.4,.8,.66,.55,Y+.03,3.2],[0,.84,.7,.57,Y+.05,3.2],[-1.6,.82,.66,.55,Y+.05,3.2],[-3.2,.7,.52,.48,Y+.04,3],[-4.6,.5,.34,.36,Y+.02,2.8],[-5.5,.2,.16,.18,Y,2.4]],22),(x,y,z)=>z>5.7?c.d:y>Y+.44&&z<3.6&&z>-4?c.a:c.w);
 T(cylG(.018,.03,.9,6),c.m,[0,Y-.16,7.3],[pi,0,0],1,K);
 // saluran udara di kiri dan kanan, mulut miring berbibir
 dua(s=>{T(jtLoft([[2.05,.4,.42,.42,Y-.04,4.6],[1.9,.46,.48,.48,Y-.04,4.6],[.4,.52,.52,.52,Y-.02,4],[-2,.56,.54,.55,Y,3.2],[-4,.55,.55,.55,Y,2.6],[-5,.52,.52,.52,Y,2.2]],18),(x,y)=>y>Y+.46?c.a:c.w,[s*1.12,0,0]);
  T(jtLoft([[2.02,.33,.35,.35,Y-.04,4.6],[1.7,.31,.33,.33,Y-.04,4.6]].map((q,i)=>i?[1.3,.05,.05,.05,Y-.04,2]:[2.07,.35,.37,.37,Y-.04,4.6]),18),c.k,[s*1.12,0,0],undefined,1,K);
  T(k(.05,.86,1.5),c.a,[s*.66,Y-.03,1.95],undefined,1,K);
  // pipa buang berkelopak
  T(gget('jtnoz',()=>bubut(tajam([[.5,0],[.56,.12],[.57,.5],[.5,.95],[.42,1.3],[.38,1.3],[.44,.95],[.42,.3],[.3,.18],[.01,.14]]),24)),(x,y,z)=>y>1.28?c.k:Math.hypot(x,z)<.43&&y<.96?c.k:y<.14?c.r:c.d,[s*1.12,Y,-4.85],[-pi,0,0],1,K);for(let i=0;i<14;i++){const a=i*.4488;T(k(.035,.03,.8),c.m,[s*1.12+Math.cos(a)*.53,Y+Math.sin(a)*.53,-5.62],[Math.sin(a)*-.12,Math.cos(a)*.12,a],1,K)}
  T(cylG(.3,.3,.02,18),lipat?[.05,.12,.2]:[.35,.72,1],[s*1.12,Y,-5.12],[pi,0,0],1,{g:lipat?.3:1});if(!lipat)T(TRS(.34,.03,6,22),[.7,.92,1],[s*1.12,Y,-5.3],undefined,1,{g:1})});
 // kaca depan, bingkai, kursi terlihat sebagai bayangan di dalam kaca
 T(jtLoft([[4.35,.1,.05,.05,Y+.38,2.2],[3.95,.3,.24,.1,Y+.42,2.3],[3.4,.4,.42,.1,Y+.47,2.4],[2.8,.42,.5,.1,Y+.5,2.4],[2.1,.4,.44,.1,Y+.52,2.4],[1.4,.3,.24,.1,Y+.56,2.4],[1,.12,.08,.08,Y+.6,2.2]],20),[.02,.05,.075],undefined,undefined,1,{g:.7});
 [[3.42,.41,.435],[2.12,.41,.455]].forEach(([z,w,h])=>T(gget('jtbk'+z,()=>new THREE.TorusGeometry(1,.075,5,18,Math.PI)),c.a,[0,Y+.5,z],undefined,[w,h,.6],K));dua(s=>T(tabung([[s*.09,Y+.42,4.3,.028],[s*.33,Y+.47,3.7,.03],[s*.425,Y+.5,2.8,.032],[s*.35,Y+.56,1.6,.03],[s*.1,Y+.63,1.02,.028]],14,5),c.a,undefined,undefined,1,K));
 // punggung: sungkup, antena, lampu
 T(jtLoft([[1.3,.16,.12,.1,Y+.62,3],[0,.26,.2,.1,Y+.66,3],[-2.2,.22,.17,.1,Y+.62,3],[-3.8,.08,.06,.05,Y+.5,3]],12),c.a);T(k(.03,.26,.34),c.d,[0,Y+.93,-.7],[-.35,0,0],1,K);T(sphG(.05,8,6),[1,.25,.2],[0,Y+.86,.3],undefined,1,{g:1});
 // sayap: dalam dan luar; luar terlipat saat parkir
 dua(s=>{const X=(q,a)=>q.map(([x,y,...r])=>[s*x,y,...r]),W=(q,w)=>T(jtSirip(X(q)),w,undefined,undefined,1);
  W([[1.3,Y+.02,2.6,-3.4,.3],[2,Y+.01,1.35,-3.55,.24],[3.5,Y-.02,-.2,-3.85,.18]],(x,y,z)=>z<-3.2?c.a:c.w);
  if(lipat){const y=Y+.02,n=1.95,sn=Math.sin(n),cs=Math.cos(n),P=(d,a,b,t)=>[s*(3.52+cs*d),y+sn*d,a,b,t,-s*sn,cs];T(jtSirip([P(.06,-.25,-3.85,.17),P(1.25,-1.4,-4.05,.12),P(2.2,-2.4,-4.2,.07)]),(x,Y_,z)=>Y_>y+1.72?c.r:z<-3.6?c.a:c.w);T(cylG(.09,.09,3.3,8),c.d,[s*3.52,Y+.02,-2.05],[pi,0,0],1,K);[-.6,-3.4].forEach(z=>T(k(.24,.2,.3),c.m,[s*3.5,Y,z],undefined,1,K))}
  else{W([[3.54,Y-.02,-.25,-3.85,.18],[4.7,Y-.05,-1.4,-4.05,.12],[5.65,Y-.07,-2.4,-4.2,.07]],(x,y,z)=>Math.abs(x)>5.2?c.r:z<-3.6?c.a:c.w);T(cylG(.06,.06,2.3,8),c.d,[s*5.7,Y-.07,-3.1],[pi,0,0],1,K);T(sphG(.06,8,6),s>0?[.3,1,.45]:[1,.25,.2],[s*5.72,Y-.07,-1.95],undefined,1,{g:1})}
  // ekor tegak miring dan ekor datar
  const t=.42,e=(d,a,b,q)=>[s*(1.2+Math.sin(t)*d),Y+.42+Math.cos(t)*d,a,b,q,s*Math.cos(t),-Math.sin(t)];T(jtSirip([e(-.1,-2.2,-5.1,.2),e(1.2,-3.5,-5.45,.13),e(2.05,-4.3,-5.7,.08)]),(x,y,z)=>y>Y+1.95?c.r:z<-5?c.a:c.w);T(k(.05,.05,.9),c.d,[s*(1.2+Math.sin(t)*2.08),Y+.42+Math.cos(t)*2.08,-5.05],undefined,1,K);
  T(jtSirip(X([[1.6,Y-.12,-4,-5.6,.12],[3.1,Y-.18,-5,-6.05,.06]])),c.w);
  // lampu barisan dan pendorong kecil di hidung
  T(k(.02,.07,.7),[.55,1,.7],[s*.735,Y-.04,2.75],[0,s*.09,0],1,{g:1});T(cylG(.06,.06,.04,8),c.k,[s*.36,Y+.05,5.4],[0,0,pi],1,K);T(cylG(.06,.06,.04,8),c.k,[s*.37,Y-.12,5.4],[0,0,pi],1,K);
  // penopang, roket latihan bercincin biru
  T(k(.1,.3,1.3),c.a,[s*2.5,Y-.27,-1.5],undefined,1,K);T(gget('jtrk',()=>bubut(tajam([[.005,0],[.07,.16],[.115,.5],[.12,.8],[.12,2.75],[.09,2.86],[.005,2.86]]),14)),(x,y)=>y<.5?c.d:y>1&&y<1.1||y>2.2&&y<2.3?[.08,.25,.6]:c.w,[s*2.5,Y-.52,.15],[-pi,0,0],1,K);[0,1,2,3].forEach(i=>T(k(.02,.42,.34),c.a,[s*2.5,Y-.52,-2.5],[0,0,i*pi/2+.785],1,K));
  // roda utama: kaki, torak, lengan, pintu
  const x=s*1.32,z=-1.5;T(cylG(.085,.1,.8,10),c.m,[x,1.02,z],undefined,1,K);T(cylG(.055,.055,.6,10),[.62,.64,.67],[x,.55,z],undefined,1,K);T(tabung([[x,1,z+.05,.045],[x-s*.05,.95,z+.55,.045],[x-s*.1,1.28,z+.95,.045]],6,6),c.m,undefined,undefined,1,K);T(k(.06,.3,.1),c.d,[x+s*.06,.62,z+.11],undefined,1,K);T(cylG(.05,.05,.3,8),c.m,[x+s*.14,.34,z],[0,0,pi],1,K);jtRoda(R,x+s*.26,.34,z,.34,.25);T(k(.035,.62,1.05),c.w,[x+s*.42,.98,z],[0,0,s*.16],1,K);T(k(.036,.05,.9),c.r,[x+s*.475,.71,z],[0,0,s*.16],1,K);T(k(.4,.03,1.3),c.k,[x,1.19,z],undefined,1,K);
  // roda depan ganda
  jtRoda(R,s*.17,.26,3.6,.26,.15);T(k(.03,.5,.9),c.w,[s*.33,1.02,3.7],[0,0,s*.2],1,K)});
 T(cylG(.075,.085,.75,10),c.m,[0,.98,3.55],[.06,0,0],1,K);T(cylG(.05,.05,.6,10),[.62,.64,.67],[0,.48,3.59],[.06,0,0],1,K);T(cylG(.04,.04,.42,8),c.m,[0,.26,3.6],[0,0,pi],1,K);T(tabung([[0,.95,3.5,.04],[0,1.05,3,.04],[0,1.3,2.55,.04]],5,6),c.m,undefined,undefined,1,K);T(k(.08,.07,.72),c.d,[0,.34,4.05],[.3,0,0],1,K);T(cylG(.09,.09,.08,12),c.d,[0,.86,3.7],[pi,0,0],1,K);T(cylG(.07,.07,.02,12),[1,.95,.8],[0,.86,3.75],[pi,0,0],1,{g:1});T(k(.36,.03,1.2),c.k,[0,1.24,3.5],undefined,1,K);
 // perut: tangki, kait pendaratan
 T(jtLoft([[1.4,.03,.03,.03,1.02,2],[.9,.2,.2,.2,1.02,2],[-.4,.27,.27,.27,1.02,2],[-1.9,.22,.22,.22,1.02,2],[-2.8,.03,.03,.03,1.02,2]],14),c.a);T(k(.08,.2,1),c.d,[0,1.25,-.5],undefined,1,K);T(k(.06,.07,1.7),c.k,[0,1.12,-4.35],[.07,0,0],1,K);for(let i=0;i<4;i++)T(k(.061,.075,.2),c.e,[0,1.12-.0+(i-1.5)*.028,-4.35-(i-1.5)*.4],[.07,0,0],1,K);
 // arah bidang dibetulkan (sirip kiri dan kanan memakai urutan titik yang sama)
 return R.jadi()});

/* ---------- gambar badan: garis panel, baut, tulisan, jelaga. Kelabu 200 = warna asli ---------- */
const _jtPola=(c,k,f)=>{c.lineWidth=Math.max(1,.016*k);c.strokeStyle='rgba(40,46,54,.8)';f();c.stroke()};
const jtTA=kiSekali(()=>kiTex(()=>cv(GFX.g?2048:1024,GFX.g?2048:1024,(c,w,h)=>{const K=w/14,X=x=>(x+7)*K,Y=z=>h-(z+7)*K,r=ACAK(17),G=(L,t,f)=>{c.lineWidth=t*K;c.strokeStyle=f;c.beginPath();L.forEach(([x,z],i)=>i?c.lineTo(X(x),Y(z)):c.moveTo(X(x),Y(z)));c.stroke()},gl='rgba(46,52,60,.85)';c.fillStyle='rgb(200,200,200)';c.fillRect(0,0,w,h);
 // beda warna pelat
 for(let i=0;i<90;i++){const v=186+r()*28|0;c.fillStyle=`rgba(${v},${v},${v+3},.7)`;c.fillRect(X(-6+r()*12),Y(-5+r()*10),(.5+r()*1.3)*K,(.4+r()*1.2)*K)}
 const pn=[[[0,6.6],[0,4.4]],[[-.5,4.6],[.5,4.6]],[[-.8,1.2],[.8,1.2]],[[-.84,-.4],[.84,-.4]],[[-.84,-2],[.84,-2]],[[-.7,-3.4],[.7,-3.4]],[[-.55,1.2],[-.55,-3.4]],[[.55,1.2],[.55,-3.4]]];pn.forEach(L=>G(L,.022,gl));
 [-1,1].forEach(s=>{const q=L=>L.map(([x,z])=>[s*x,z]);[[[.62,1.7],[1.66,1.7]],[[.6,.2],[1.7,.2]],[[.6,-1.8],[1.7,-1.8]],[[.6,-3.6],[1.7,-3.6]],[[1.12,1.7],[1.12,-3.6]],[[2,1.2],[2,-3.6]],[[2.75,.55],[2.75,-3.7]],[[3.5,-.2],[3.5,-3.9]],[[4.3,-1],[4.3,-4]],[[5,-1.75],[5,-4.1]],[[1.7,-.6],[5.4,-2.4]],[[1.7,-2],[5.5,-3.1]]].forEach(L=>G(q(L),.02,gl));
  G(q([[1.75,-2.95],[3.45,-3.2]]),.05,'rgba(20,23,28,.95)');G(q([[3.6,-3.22],[5.5,-3.7]]),.05,'rgba(20,23,28,.95)');G(q([[1.75,-2.95],[1.75,-3.6]]),.04,gl);G(q([[1.6,-4.6],[3,-5.35]]),.02,gl);
  G(q([[1.9,1.1],[1.9,-2.8],[3.3,-3.05]]),.035,'rgba(150,30,34,.9)');
  // baut
  c.fillStyle='rgba(70,76,84,.75)';for(let z=1;z>-3.4;z-=.16)[2.06,2.69,3.44].forEach(x=>c.fillRect(X(s*x)-.6*K/50,Y(z),Math.max(1,.02*K),Math.max(1,.02*K)));
  // lambang sabit di sayap
  c.save();c.translate(X(s*3.1),Y(-1.75));c.fillStyle='rgba(28,34,42,.92)';c.beginPath();c.arc(0,0,.4*K,.62,5.66);c.arc(.15*K,0,.3*K,5.45,.83,true);c.fill();c.beginPath();c.arc(.2*K,0,.11*K,0,7);c.fill();c.restore();
  // tulisan kecil
  c.fillStyle='rgba(30,36,44,.85)';c.font=`800 ${.2*K}px Nunito,sans-serif`;c.textAlign='center';c.save();c.translate(X(s*2.55),Y(-3.42));c.scale(-1,1);c.fillText('JANGAN INJAK',0,0);c.restore();for(let i=0;i<6;i++)c.fillRect(X(s*(1.3+r()*.5)),Y(1.4-i*.7),.16*K,.04*K);
  // jelaga di belakang
  const g=c.createLinearGradient(0,Y(-3.2),0,Y(-5.4));g.addColorStop(0,'rgba(30,32,36,0)');g.addColorStop(1,'rgba(30,32,36,.6)');c.fillStyle=g;c.fillRect(X(s*1.12-.56),Y(-3.2),1.12*K,2.2*K)});
 // garis merah di hidung dan punggung
 G([[0,4.55],[0,5.6]],.16,'rgba(190,30,38,.95)');for(let i=0;i<700;i++){const x=-6+r()*12,z=-5.5+r()*11;c.fillStyle=`rgba(60,64,70,${.05+r()*.12})`;c.fillRect(X(x),Y(z),(.02+r()*.05)*K,(.1+r()*.5)*K)}})));
const jtTB=kiSekali(()=>kiTex(()=>{const t=cv(GFX.g?2048:1024,GFX.g?1536:768,(c,w,h)=>{const K=w/14,H=h/2;c.fillStyle='rgb(200,200,200)';c.fillRect(0,0,w,h);[0,1].forEach(b=>{const r=ACAK(29),X=z=>(b?7-z:z+7)*K,Y=y=>(b?0:H)+H-y/5.25*H,V=H/5.25,gl='rgba(46,52,60,.85)',G=(L,t,f=gl)=>{c.lineWidth=Math.max(1,t*K);c.strokeStyle=f;c.beginPath();L.forEach(([z,y],i)=>i?c.lineTo(X(z),Y(y)):c.moveTo(X(z),Y(y)));c.stroke()};c.save();c.beginPath();c.rect(0,b?0:H,w,H);c.clip();
  for(let i=0;i<60;i++){const v=186+r()*28|0;c.fillStyle=`rgba(${v},${v},${v+3},.7)`;c.fillRect(X(-5+r()*10),Y(1+r()*3),(.5+r()*1.3)*K,(.2+r()*.5)*V)}
  [5.7,4.6,3,1.1,-.4,-1.9,-3.3,-4.4].forEach(z=>G([[z,1],[z,2.28]],.02));G([[5.7,1.62],[2.2,1.62]],.018);G([[1.9,1.95],[-4.8,1.95]],.018);G([[1.9,1.45],[-4.8,1.45]],.018);G([[-4.62,2.32],[-5.3,3.75]],.035,'rgba(20,23,28,.9)');G([[-3.35,2.95],[-4.92,2.95]],.018);
  // garis merah miring di sisi
  c.fillStyle='rgba(190,30,38,.95)';[0,1].forEach(i=>{c.beginPath();const z=.7-i*.42;c.moveTo(X(z),Y(2.3));c.lineTo(X(z-.26),Y(2.3));c.lineTo(X(z-.76),Y(1.1));c.lineTo(X(z-.5),Y(1.1));c.fill()});
  c.fillStyle='rgba(26,32,40,.92)';c.textAlign='center';c.textBaseline='middle';c.font=`900 ${.46*K}px "Arial Black",Nunito,sans-serif`;c.fillText('LR 07',X(-2.3),Y(1.72));c.font=`800 ${.2*K}px Nunito,sans-serif`;c.fillText('LUNA RAYA',X(4.15),Y(1.56));c.font=`800 ${.13*K}px Nunito,sans-serif`;c.fillText('BUKA DARURAT',X(2.6),Y(2.02),.96*K);c.fillText('AWAS SEMBURAN',X(-4.1),Y(1.36));
  c.strokeStyle='rgba(170,120,20,.95)';c.lineWidth=.03*K;c.strokeRect(X(2.6)-.56*K,Y(2.02)-.12*K,1.12*K,.22*K);
  for(let i=0;i<260;i++){const z=-5.5+r()*11;c.fillStyle=`rgba(50,52,58,${.05+r()*.12})`;c.fillRect(X(z),Y(1.1+r()*1.6),(.02+r()*.03)*K,(.08+r()*.3)*V)}const g=c.createLinearGradient(X(-3.4),0,X(-5.4),0);g.addColorStop(0,'rgba(30,32,36,0)');g.addColorStop(1,'rgba(30,32,36,.65)');c.fillStyle=g;c.fillRect(Math.min(X(-3.4),X(-5.6)),Y(2.4),2.2*K,1.4*V);c.restore()})});return t}));
const jtM=kiSekali(()=>{const m=new THREE.MeshPhongMaterial({vertexColors:true,specular:0x30353c,shininess:60,side:THREE.DoubleSide,fog:false});
 m.onBeforeCompile=s=>{s.uniforms.uA={value:jtTA()};s.uniforms.uB={value:jtTB()};s.vertexShader='attribute float aG;varying float vGl;varying vec3 vPa,vNa;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=aG;vPa=position;vNa=normal;');
  s.fragmentShader='varying float vGl;varying vec3 vPa,vNa;uniform sampler2D uA,uB;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
float ps=smoothstep(.1,.2,vGl)*(1.-step(.5,vGl)),kc=step(.5,vGl)*(1.-step(.9,vGl)),ny=step(.9,vGl);vec3 nA=normalize(vNa);
vec3 tA=texture2D(uA,(vPa.xz+7.)/14.).rgb,tB=texture2D(uB,vec2((nA.x>0.?7.-vPa.z:vPa.z+7.)/14.,(nA.x>0.?.5:0.)+clamp(vPa.y/5.25,0.,.995)*.5)).rgb;
if(nA.y<0.)tA=vec3(.70,.71,.73);vec3 tg=mix(tB,tA,smoothstep(.4,.62,abs(nA.y)))*1.275;float nh=texture2D(uD,vPa.xz*.19+vPa.y*.23).g,nb=texture2D(uD,vPa.zx*.05+vPa.y*.03).b;
diffuseColor.rgb*=mix(tg,vec3(1.),max(ps,max(kc,ny)))*(.82+.2*nh+.18*nb);diffuseColor.rgb*=mix(1.,.62+.38*smoothstep(.9,1.9,vPa.y),1.-kc);
diffuseColor.rgb*=1.-ny;kF=mix(.055,.34,kc)*mix(smoothstep(.015,.08,dot(vColor,vec3(.4))),1.,kc);kG=mix(.42+.25*nb-.2*ps,.97,kc);totalEmissiveRadiance+=vColor*ny;`)};
 m.extensions={derivatives:true};m.customProgramCacheKey=()=>'jetsabit1';return kiPantul(m)});
