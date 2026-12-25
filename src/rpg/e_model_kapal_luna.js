/* =====================================================================
   KAPAL INDUK "SABIT PERAK" (LR-01) — milik Luna Raya, manusia yang sudah lama tinggal di Bulan bersama robot.
   Rupanya mengikuti lembar desain Irpan (25 Des 2026): lambung panjang berlapis yang meruncing ke haluan, landasan bergaris merah dan emas,
   menara komando bertingkat di buritan, sayap samping berisi blok hanggar berlampu jingga, turet, radar, dan pendorong bulat biru.
   +z haluan, y 20 landasan. Panjang ±490 m, lebar ±124 m, tinggi ±100 m.
     KLN       letak meriam, hanggar, mesin, moncong, dan pemancar perisai (dipakai pertempuran galaksi)
     klnA/B    badan atas (landasan dan pelindung tepi) dan badan bawah; dibuat dengan alat e_bahan_kapal_ras.js
     klnBuat() -> {g, tick(dt,t), meriam, isi} ; isi = tenaga Tombak Purnama 0..1
   ===================================================================== */
const KLC={w:0xabb3bc,l:0x858f9a,m:0x66707b,d:0x48515c,g:0x2a3038,k:0x12161b,r:0xb01c26,e:0xcf9620,b:0x3f9dff,o:[1,.52,.12],h:[1,.78,.42],f:[.68,.92,1]};
const KLN={
 meriam:[[46,21.5,-112,1.2],[-46,21.5,-112,-1.2],[52,21.5,-6,1.4],[-52,21.5,-6,-1.4],[47,21.5,104,.7],[-47,21.5,104,-.7],[34,21.5,-172,2.4],[-34,21.5,-172,-2.4]],
 moncong:[0,14.5,246],mesin:[[33,2,-214,9.6],[-33,2,-214,9.6],[0,-3.5,-222,11.4],[15.5,9.5,-207,3],[-15.5,9.5,-207,3],[18,-10,-207,3.6],[-18,-10,-207,3.6]],
 dek:[[-11,-10],[11,24],[-11,58],[11,92],[-11,126],[11,160]],perisai:[[56,8,24],[-56,8,24],[41,6,176],[-41,6,176]],menara:-92,r:250,sk:[1.13,1.1,1]};
const klU=z=>(z+240)/480,_klA=krLengkung([[-240,17,11,12.4],[-218,22,16,11],[-171,28,18,10.4],[-135,34,21,10],[-90,40,26,10],[-54,45,31,10],[-20,47,33,10],[60,47,33,10],[121,45.5,32,9],[146,41,29,4],[172,36.5,27,2.4],[200,30.5,24,2.8],[226,24,19,7.4],[240,20,15,11.4]]);
const klnA=kiSekali(()=>{const B=krBadan(u=>{const z=-240+480*u,[wr,wd,y4]=_klA(z);return[[0,20,z],[wd,20,z],[wr-3.4,21.4,z],[wr,18.2,z],[wr-1.2,y4,z],[wr-7,y4-1.2,z],[0,y4-1.2,z]]});B.luar=(j,u,v,o)=>o.set(...[[0,1,0],[-.3,1,0],[.7,1,0],[1,0,0],[.2,-1,0],[0,-1,0]][j]);return B});
// badan bawah: dinding dalam selasar, rak, pelindung samping dua lapis, lunas
const _klB=krLengkung([[-196,14,-5,25,-10,15,-17],[-170,17,-7,29,-13,19,-23],[-90,25,-8,38,-15,24,-28],[0,31,-8,45,-16,28,-30],[110,30,-8,43,-16,28,-30],[150,26,-5,36,-13,24,-27],[195,18,1,25,-5,14,-16],[232,9,7.5,12,6.4,4,2.4]]);
const klnB=kiSekali(()=>{const B=krBadan(u=>{const z=-196+428*u,[xw,y6,xs,y7,wk,yk]=_klB(z);return[[xw,9.6,z],[xw,y6,z],[xs,y6-.6,z],[xs-1.2,y7,z],[wk,yk,z],[0,yk-1,z]]});B.luar=(j,u,v,o)=>o.set(...[[1,0,0],[0,1,0],[1,0,0],[1,-1,0],[0,-1,0]][j]);return B});
const klV=z=>(z+196)/428;

/* ---------- landasan: garis cat, jejak roda, nomor ---------- */
const klDekT=kiSekali(()=>{const H=HEMAT?1024:GFX.r?2048:4096,W=H/4,t=cv(W,H,(c,w,h)=>{const r=ACAK(71),K=h/480,X=x=>(x+60)*K,Y=z=>h-(z+240)*K,q=(x,z,a,b,f)=>{c.fillStyle=f;c.fillRect(X(x),Y(z+b),a*K,b*K)};
  c.fillStyle='#343b45';c.fillRect(0,0,w,h);for(let z=-240;z<240;z+=8)for(let x=-60;x<60;x+=10){const v=46+r()*18|0;q(x+.08,z+.08,9.84,7.84,`rgb(${v},${v+6},${v+15})`);if(r()<.12)q(x+2+r()*4,z+1.5+r()*3,1.6+r()*2,1+r()*1.6,`rgba(20,24,30,${.4+r()*.3})`)}
  // jalur pacu lebih gelap, bekas roda
  q(-17,-60,34,282,'rgba(24,28,35,.62)');q(-15,-226,30,122,'rgba(24,28,35,.5)');c.globalAlpha=.16;for(let i=0;i<150;i++){const x=(i%2?-1:1)*(4+r()*8),z=-55+r()*250,l=8+r()*40;q(x,z,.5+r()*.7,l,'#0b0d10')}c.globalAlpha=1;for(let i=0;i<60;i++){const g=c.createRadialGradient(X(0),0,0,X(0),0,1);const x=X(-24+r()*48),y=Y(-200+r()*420),s=(2+r()*5)*K,G=c.createRadialGradient(x,y,0,x,y,s);G.addColorStop(0,'rgba(10,12,14,.45)');G.addColorStop(1,'rgba(10,12,14,0)');c.fillStyle=G;c.fillRect(x-s,y-s,s*2,s*2)}
  const P='#d9dfe5',E='#e2a21d',M='#c4212b';
  // garis tengah emas, tepi putih, garis merah miring di sisi
  for(let z=-52;z<214;z+=12)q(-.45,z,.9,8,E);for(let z=-220;z<-112;z+=10)q(-.4,z,.8,6.5,E);
  [-1,1].forEach(s=>{q(s*17-.35,-60,.7,282,P);q(s*15-.3,-226,.6,116,P);q(s*18.4-.25,-60,.5,282,M);[-7.6,-6.4].forEach(o=>q(s*7+(o+7)*.9-.2,96,.4,118,P));for(let z=100;z<210;z+=11)q(s*7-.35,z,.7,4,E)});
  const garis=(L,f,l)=>{c.strokeStyle=f;c.lineWidth=l*K;c.beginPath();L.forEach(([x,z],i)=>i?c.lineTo(X(x),Y(z)):c.moveTo(X(x),Y(z)));c.stroke()};
  garis([[19,-58],[19,40],[27,58],[27,118],[19.5,134],[19.5,210]],M,1);garis([[20.4,-58],[20.4,39.6],[28.4,57.5],[28.4,118.6],[20.8,134.6],[20.8,206]],E,.45);garis([[-31,-52],[-31,6],[-24,20],[-24,106],[-19.5,116],[-19.5,210]],M,1);garis([[-30,-10],[-24,2],[-24,60]],P,.4);
  // ambang landasan dan angka
  for(let i=0;i<8;i++){q(-14+i*3.7,-58,2,9,P);q(-14+i*3.7,205,2,8,P)}c.save();c.translate(X(0),Y(-36));c.fillStyle=P;c.font=`900 ${11*K}px Nunito,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('01',0,0);c.restore();
  // petak lift dan parkir
  const petak=(x,z,a,b)=>{c.strokeStyle=E;c.lineWidth=.5*K;c.strokeRect(X(x),Y(z+b),a*K,b*K);c.fillStyle='rgba(120,132,146,.22)';c.fillRect(X(x),Y(z+b),a*K,b*K);c.strokeStyle='rgba(12,14,17,.8)';c.lineWidth=.25*K;c.beginPath();c.moveTo(X(x+a/2),Y(z));c.lineTo(X(x+a/2),Y(z+b));c.stroke()};petak(20.5,66,10,14);petak(20.5,88,10,14);petak(-31,28,9,14);petak(-31,50,9,14);petak(-31,72,9,14);petak(20.5,-6,10,16);
  // garis bahaya di kaki gapura
  c.save();c.beginPath();c.rect(X(-33),Y(-10.4),66*K,2*K);c.clip();c.fillStyle='#15181c';c.fillRect(X(-33),Y(-10.4),66*K,2*K);c.fillStyle=E;for(let x=-36;x<36;x+=3){c.beginPath();c.moveTo(X(x),Y(-12.4));c.lineTo(X(x+1.5),Y(-12.4));c.lineTo(X(x+3.5),Y(-10.4));c.lineTo(X(x+2),Y(-10.4));c.fill()}c.restore();
  // lingkaran pendaratan robot
  [[-24,132],[24,150],[0,-150]].forEach(([x,z])=>{c.strokeStyle=P;c.lineWidth=.5*K;c.beginPath();c.arc(X(x),Y(z),5.4*K,0,7);c.stroke();c.fillStyle=E;c.font=`900 ${6*K}px Nunito,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('L',X(x),Y(z))})});
 t.anisotropy=GFX.r?4:8;return t});
const klDekM=kiSekali(()=>{const m=new THREE.MeshPhongMaterial({map:klDekT(),specular:0x1c2026,shininess:20});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat bt=texture2D(uD,kS.xz*.5).r,bs=texture2D(uD,kS.xz*.021).b;vec2 gq=vUv*vec2(120.,480.),gs=(fract(gq/vec2(5.,7.)+.5)-.5)*vec2(5.,7.),ga=abs(gs),fw=fwidth(gq)+.001;float dj=1.-smoothstep(.15,.8,fw.x),al=max(1.-smoothstep(.03,.05+fw.x,ga.x),1.-smoothstep(.03,.05+fw.y,ga.y))*dj;vec2 gi=floor(gq/vec2(5.,7.)+.5);float ac=fract(sin(dot(gi,vec2(12.98,78.23)))*4375.5);vec2 lb=(fract(gq/2.5)-.5)*2.5;float lr=length(lb);diffuseColor.rgb*=(.90+.22*ac);diffuseColor.rgb*=1.-.6*al;diffuseColor.rgb*=1.+.4*max(1.-smoothstep(0.,.03+fw.x,abs(ga.x-.1)),1.-smoothstep(0.,.03+fw.y,abs(ga.y-.1)))*dj;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03),smoothstep(.12,.09,lr)*dj*.8);diffuseColor.rgb*=(.80+.34*bt)*(.76+.46*bs);kF=.035+.07*bs;kG=.5;')};m.extensions={derivatives:true};m.customProgramCacheKey=()=>'klndek2';return kiPantul(m)});
/* ---------- tulisan lambung ---------- */
const klLambang=(c,x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=f;// sabit di antara dua sayap
 c.beginPath();c.arc(0,0,.34,.62,5.66,false);c.arc(.13,0,.25,5.45,.83,true);c.closePath();c.fill();c.beginPath();c.arc(.17,0,.1,0,7);c.fill();
 [-1,1].forEach(q=>[0,1,2].forEach(i=>{const a=.30-i*.05,b=-.42+i*.23;c.beginPath();c.moveTo(q*(.42-i*.02),b+.32);c.lineTo(q*(1.05-i*.17),b-.06);c.lineTo(q*(.92-i*.17),b+.16);c.lineTo(q*(.44-i*.02),b+.32+a*.6);c.closePath();c.fill()}));c.restore()};
const klTulisT=kiSekali(()=>{const w=HEMAT?512:1024,t=cv(w,w,(c,W,H)=>{c.clearRect(0,0,W,H);const k=W/1024;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#eef2f5';c.font=`italic 900 ${190*k}px "Arial Black",Nunito,sans-serif`;c.fillText('LR-01',512*k,130*k);c.font=`900 ${92*k}px "Arial Black",Nunito,sans-serif`;c.fillText('SABIT PERAK',512*k,318*k);
  c.fillStyle='#1b2027';c.font=`900 ${92*k}px "Arial Black",Nunito,sans-serif`;c.fillText('LUNA RAYA',512*k,446*k);klLambang(c,190*k,680*k,150*k,'#1b2027');klLambang(c,560*k,680*k,150*k,'#eef2f5');
  // tiga garis merah miring, papan peringatan
  c.fillStyle='#c8202a';for(let i=0;i<3;i++){c.beginPath();c.moveTo((800+i*62)*k,830*k);c.lineTo((838+i*62)*k,830*k);c.lineTo((928+i*30)*k,540*k);c.lineTo((900+i*30)*k,540*k);c.fill()}
  c.fillStyle='#e2a21d';c.fillRect(20*k,870*k,420*k,130*k);c.fillStyle='#15181c';for(let i=-1;i<12;i++)[[870,24],[976,24]].forEach(([y,h])=>{c.beginPath();c.moveTo((20+i*40)*k,(y+h)*k);c.lineTo((40+i*40)*k,(y+h)*k);c.lineTo((60+i*40)*k,y*k);c.lineTo((40+i*40)*k,y*k);c.fill()});c.font=`900 ${58*k}px Nunito,sans-serif`;c.fillText('AWAS',230*k,936*k);c.clearRect(0,870*k,20*k,130*k);c.clearRect(440*k,870*k,60*k,130*k)});t.anisotropy=8;return t});
const KLT={kode:[.18,.02,.82,.235],nama:[.12,.265,.88,.36],kota:[.2,.39,.8,.485],lb:[.03,.54,.345,.8],lbp:[.39,.54,.71,.8],grs:[.77,.52,.98,.82],awas:[.02,.85,.43,.98]};

/* ---------- potongan yang diulang ---------- */
// ponton samping berwajah putih dengan celah jendela: [x dalam, x luar, z0, z1, y0, y1]
function klPonton(R,x0,x1,z0,z1,y0,y1,r,o={}){const c=KLC,w=x1-x0,P=krKotakP(x0,x1,z0,z1,[0,Math.min(5,w*.5),Math.min(8,w*.7),0]),h=y1-y0;
 krTumpuk(R,P,[[2.2,y0],[.4,y0+h*.16,c.d],[0,y0+h*.3,o.w||c.w],[0,y0+h*.36,o.w||c.w],[1.5,y0+h*.4,c.k],[1.5,y0+h*.6,c.k],[0,y0+h*.63,c.k],[0,y0+h*.8,o.w||c.w],[1.5,y1,o.w||c.w]],{atap:o.a||c.l,alas:c.g});
 krLampu(R,P,1.44,y0+h*.5,h*.1,{jarak:1.15,r,padam:.42,isi:.6,sisi:[1,2,3]});const m=(z0+z1)/2,L=z1-z0;
 // sambungan pelat di wajahnya
 for(let i=1;i<4;i++)R.ta(krKotak(.24,h*.34,.22),c.d,[x1-.02,y0+h*.8,z0+L*i*.22]);R.ta(krKotak(.3,h*.2,L*.16),c.l,[x1+.04,y0+h*.76,z0+L*.36]);R.ta(krKotak(.3,h*.12,2),r()<.5?c.r:c.d,[x1+.05,y0+h*.8,z0+L*.12]);
 // pelat, palka, dan garis merah di atapnya
 R.ta(krKotak(w*.5,.5,L*.42),c.w,[x0+w*.42,y1+.2,m-L*.12]);R.ta(krKotak(w*.16,.36,L*.5),c.r,[x1-w*.3,y1+.1,m]);R.ta(krKotak(w*.24,.8,L*.12),c.d,[x0+w*.36,y1+.4,m+L*.24]);for(let i=0;i<3;i++)R.ta(krKotak(w*.36,.22,.5),c.g,[x0+w*.42,y1+.5,m-L*.28+i*1.3])}
function klTiang(R,x,y,z,h,w=KLC.l){R.ta(cylG(.1,.24,h,5),w,[x,y+h/2,z]);R.ta(sphG(.34,6,5),[1,.3,.24],[x,y+h,z],[0,0,0],1,{g:1})}
// radar datar yang bisa diputar: piringan persegi berbingkai
const klRadarG=kiSekali(()=>{const R=new Rakit(),c=KLC,hm=GFX.r;R.ta(cylG(1.6,2.1,1.6,hm?12:20),c.g,[0,.8,0]);R.ta(krKotak(3.6,1.4,2.4),c.d,[0,2,0]);if(!hm){for(let i=0;i<16;i++){const a=i*.3927;R.ta(krKotak(.3,.9,.2),i%2?c.l:c.m,[Math.sin(a)*1.95,.7,Math.cos(a)*1.95],[0,a,0])}[-1,1].forEach(s=>{R.ta(pelat(.6,3,2,.18),c.l,[s*2.1,3,-.2],[.2,0,0]);R.ta(cylG(.6,.6,.5,14),c.d,[s*2.3,3.9,0],[0,0,Math.PI/2]);R.ta(tabung([[s*1.2,1.2,-1.2,.16],[s*1.9,2.6,-1.9,.16],[s*1.3,4.4,-1.1,.16]],8,5),s>0?c.e:c.k)})}
 R.di([0,4.7,.5],[-.42,0,0],1,q=>{q.ta(pelat(9.4,6.4,1.1,.4),c.l);q.ta(pelat(8.5,5.5,.3,.1),c.w,[0,0,.55]);if(hm)[-2.1,2.1].forEach(x=>[-1.35,1.35].forEach(y=>q.ta(pelat(3.9,2.5,.2,.06),0xcfd8e0,[x,y,.75])));else{for(let i=0;i<8;i++)for(let j=0;j<5;j++)q.ta(krKotak(.9,.92,.12),(i*3+j*5)%7===0?[.42,.52,.66]:(i+j)%2?[.74,.78,.82]:[.66,.7,.75],[-3.5+i,-2.08+j*1.04,.76]);[[-4.5,3],[4.5,3],[-4.5,-3],[4.5,-3]].forEach(([x,y])=>q.ta(krKotak(.5,.5,.5),c.r,[x,y,.42]));for(let i=0;i<5;i++)q.ta(krKotak(8.4,.18,.5),c.d,[0,-2.2+i*1.1,-.7]);[-2.4,2.4].forEach(x=>q.ta(krKotak(.3,5.4,.8),c.m,[x,0,-.8]));q.ta(krKotak(.3,.3,.2),c.o,[0,3,.6],[0,0,0],1,{g:1})}q.ta(krKotak(1.6,3.4,1.2),c.d,[0,0,-.9]);[-1,1].forEach(s=>q.ta(cylG(.5,.5,2,8),c.g,[s*2.6,-1.6,-1.1],[.5,0,0]))});return R.jadi()});
const klTuretG=kiSekali(()=>{const R=new Rakit(),c=KLC,P=[[-3.4,-5],[3.4,-5],[3.9,-1.5],[3,4.4],[-3,4.4],[-3.9,-1.5]],hm=GFX.r;R.tugas=hm?null:[];krTumpuk(R,P,[[1,0],[.2,.7,c.g],[0,1.6,c.l],[.5,3.1,c.w],[1.6,4.1,c.w]],{atap:c.w});R.ta(krKotak(2,.5,3),c.l,[0,4.2,-1.4]);R.ta(krKotak(1,.3,1.6),c.r,[1.4,4.22,1.2]);[-1,1].forEach(s=>{R.ta(krKotak(.2,.7,2.4),c.o,[s*3.72,1.5,-1.6],[0,0,0],1,{g:.8});if(hm)return;R.ta(pelat(.5,1.5,3.6,.16),c.d,[s*3.75,2.2,-3.1],[0,s*.12,0]);for(let i=0;i<4;i++)R.ta(krKotak(.3,.16,.5),c.k,[s*3.98,1.7+i*.34,-3.1]);R.ta(cylG(.34,.34,1.5,10),c.l,[s*2.5,3.9,-3.2],[Math.PI/2,0,0]);R.ta(cylG(.2,.2,.1,8),c.o,[s*2.5,3.9,-2.42],[Math.PI/2,0,0],1,{g:1});R.ta(tabung([[s*2.6,2.6,3.4,.16],[s*2.9,1.7,4.3,.16],[s*2.2,1,4.5,.16]],6,5),c.k)});
 if(!hm){R.ta(cylG(1,1.1,.5,14),c.d,[-1.3,4.3,.6]);R.ta(cylG(.7,.7,.16,14),c.k,[-1.3,4.6,.6]);R.ta(pelat(1.3,1,1.6,.2),c.d,[0,4.9,-3]);R.ta(krKotak(1,.4,.1),c.b,[0,5,-2.16],[0,0,0],1,{g:1});R.ta(cylG(.05,.08,3,5),c.l,[1.8,5.6,-3.6]);for(let i=0;i<14;i++){const a=i*.4488;R.ta(cylG(.13,.13,.2,6),c.k,[Math.sin(a)*3.1,.5,Math.cos(a)*3.6])}while(R.tugas.length){const[m,f]=R.tugas.shift(),t=R.tugas;R.tugas=null;const k=R.akar;R.akar=m;f(R);R.akar=k;R.tugas=t}}return R.jadi()});
const klLarasG=kiSekali(()=>{const R=new Rakit(),c=KLC,hm=GFX.r;[-1,1].forEach(s=>{const z=(g,w,l,r=[Math.PI/2,0,0],o)=>R.ta(g,w,[s*1.35,0,l],r,1,o);z(cylG(.62,.78,5,12),c.d,2.4);z(cylG(.4,.46,7.4,12),c.l,7.6);z(cylG(.62,.62,1.5,12),c.w,11.3);z(cylG(.34,.34,.2,10),c.f,12.1,undefined,{g:1});if(!hm){[4.4,5.3,6.2,7.1,8].forEach((l,i)=>z(cylG(.58,.58,.34,12),i%2?c.g:c.m,l));z(cylG(.7,.7,.3,12),c.r,10.4);[0,1,2,3].forEach(i=>{const a=i*1.5708+.785;R.ta(krKotak(.12,.12,3.4),c.k,[s*1.35+Math.cos(a)*.52,Math.sin(a)*.52,9])});R.ta(tabung([[s*1.35,.8,.6,.12],[s*1.5,1,2.6,.12],[s*1.35,.6,4.6,.12]],6,5),c.k)}});R.ta(pelat(4.4,1.8,2,.3),c.g,[0,0,.6]);if(!hm){R.ta(pelat(1.1,.8,2.6,.18),c.l,[0,.5,2]);R.ta(cylG(.22,.26,.4,10),c.f,[0,.55,3.4],[Math.PI/2,0,0],1,{g:1})}return R.jadi()});
// pesawat kecil di geladak
const klJetG=kiSekali(()=>{const R=new Rakit(),c=KLC;R.ta(tabung([[0,1.5,-5,.7],[0,1.6,-2,1.05],[0,1.65,1.5,.95],[0,1.5,4.4,.5],[0,1.35,6.6,.08]],12,8),c.w);R.ta(sphG(1,12,8),[.04,.09,.16],[0,2.3,2],[0,0,0],[.55,.5,1.6]);
 const s=(a,h)=>{const q=new THREE.Shape();a.forEach(([x,z],i)=>i?q.lineTo(x,-z):q.moveTo(x,-z));const g=new THREE.ExtrudeGeometry(q,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);return g},sy=s([[.6,2.2],[5.4,-3],[5.4,-4.2],[.6,-3.6]],.22),ek=s([[0,0],[2.2,-1.6],[2.2,-2.3],[0,-2]],.18);R.ta(sy,c.w,[0,1.4,0],[0,0,0],1,{m:1});R.ta(krKotak(1.2,.3,2.2),0x2458b8,[4.6,1.55,-3.4],[0,0,0],1,{m:1});R.ta(ek,0x2458b8,[.7,1.9,-3.2],[0,0,1.05],1,{m:1});R.ta(krKotak(.5,.34,3),c.r,[0,2.62,-1.6]);[-1,1].forEach(q=>{R.ta(cylG(.62,.7,2.2,10),c.g,[q*.9,1.5,-5],[Math.PI/2,0,0]);R.ta(cylG(.42,.42,.1,10),c.b,[q*.9,1.5,-6.15],[Math.PI/2,0,0],1,{g:1});R.ta(cylG(.09,.09,1.3,5),c.k,[q*1.3,.7,-1.8]);R.ta(cylG(.35,.35,.25,8),c.k,[q*1.3,.35,-1.8],[0,0,Math.PI/2])});R.ta(cylG(.08,.08,1.3,5),c.k,[0,.7,3.6]);R.ta(cylG(.3,.3,.2,8),c.k,[0,.32,3.6],[0,0,Math.PI/2]);return R.jadi()});

/* ---------- badan ---------- */
// pajangan hanggar: robot RAKSA milik Luna Raya yang sudah ada di game, dibekukan
const klRaksaG=id=>gget('klrk'+id,()=>{const o=raksaBuat(id);try{raksaPose(o,{fase:0,jalan:0,serang:0},0)}catch(e){}return krBeku(o.g,.42)});
const KLR={garuda:20.6,badak:19.6,gatot:21};
const KLD={Q:null,L:[],S:null,B:[]};// daftar rincian dekat: Q antrean, L bentuk yang sudah jadi
function klBadan(hm){const R=new Rakit(),c=KLC,A=klnA(),B=klnB();R.tugas=hm?null:[];
 krCermin(R,(R,s)=>{const r=ACAK(s>0?311:419);
  krDasar(R,A,60,c.g,[1,2,3,4,5]);krDasar(R,B,54,c.g,[0,1,2,3,4]);krTutup(R,B,0,-1,c.d);krTutup(R,A,0,-1,c.w);krTutup(R,A,1,1,c.g);
  const pilih=(a,b,d)=>r=>{const k=r();return k<.7?a:k<.93?b:d};
  /* tepi atas: dua baris pelat putih dengan sela, sebagian merah */
  krPanel(R,A,1,{u:[0,1],len:[9,20],t:[.25,.6],r,w:(r,u,p)=>p.z>214||p.z<-218?c.w:r()<.12?c.r:r()<.5?c.l:c.d});
  const pw=(r,u,p)=>r()<.07&&Math.abs(p.z)<200?c.r:c.w;[[-240,-210],[-180,98],[122,240]].forEach(([a,b])=>krPanel(R,A,2,{u:[klU(a),klU(b)],len:[12,30],t:[.5,1.1],r,w:pw}));[[-210,-180],[98,122]].forEach(([a,b])=>krPelat(R,A,2,klU(a),klU(b),0,1,{t:1,w:c.w,nu:2}));
  krPanel(R,A,3,{u:[0,klU(128)],v:[0,.6],len:[11,28],t:[.7,1.7],r,belah:.25,w:pilih(c.w,c.l,c.d)});krPanel(R,A,3,{u:[0,klU(128)],v:[.62,1],len:[8,22],t:[.3,.9],r,w:pilih(c.l,c.m,c.d)});
  // haluan: pelat miring besar, tempat nama kapal
  krPelat(R,A,3,klU(128),klU(150),0,1,{t:1.6,w:c.l,nu:3});krPelat(R,A,3,klU(150),klU(203),0,.2,{t:1.7,w:c.w,nu:6});krPelat(R,A,3,klU(150),klU(203),.2,1,{t:1.5,w:c.d,nu:6});krPelat(R,A,3,klU(203),klU(222),0,.5,{t:1.7,w:c.w,nu:3});krPelat(R,A,3,klU(203),klU(222),.5,1,{t:1.3,w:c.l,nu:3});krPelat(R,A,3,klU(222),1,0,1,{t:1.4,w:c.w,nu:2});
  krJendela(R,A,3,klU(-232),klU(120),.8,{jarak:2.7,r,t:.5,p:1.5,h:1});
  if(!hm){krRinci(R,A,3,{r,n:110,u:[0,klU(150)],v:[.12,.55],w:[c.l,c.w,c.m],h:1.5});krRinci(R,A,3,{r,n:20,u:[klU(204),.99],v:[.15,.85],w:[c.l,c.m],h:1.5});krRinci(R,A,2,{r,n:90,w:[c.l,c.w,c.d],s:.8,h:.9,kosong:[[klU(-210),klU(-180)],[klU(98),klU(122)]]});krRinci(R,A,1,{r,n:90,w:[c.d,c.m,c.l],s:.9,h:.45});krRinci(R,B,3,{r,n:190,kosong:[[klV(112),klV(158)]],v:[.06,.95],w:[c.m,c.d,c.g],s:1.3,h:1.7});krRinci(R,B,2,{r,n:70,v:[.2,.8],w:[c.m,c.l,c.d],h:1.7})}
  /* dinding dalam selasar dan rak bawahnya */
  krPanel(R,B,0,{u:[0,klV(140)],len:[6,14],t:[.2,.6],r,w:r=>r()<.5?c.d:c.k});krPanel(R,B,1,{u:[0,klV(196)],len:[8,18],t:[.2,.5],r,w:r=>r()<.5?c.d:c.m});
  /* pelindung bawah: tiga baris pelat gelap berselang, dengan celah lampu */
  krPanel(R,B,2,{u:[0,.99],len:[10,24],t:[1,2.2],r,belah:.3,w:r=>{const k=r();return k<.1?null:k<.3?c.d:k<.68?c.m:c.l}});
  [[0,klV(112)],[klV(156),.99]].forEach(u=>krPanel(R,B,3,{u,v:[0,.5],len:[12,26],t:[1.2,2.6],r,belah:.3,w:r=>{const k=r();return k<.12?null:k<.75?c.d:c.m}}));krPelat(R,B,3,klV(112),klV(156),0,.5,{t:2.6,w:c.g,nu:5});krPanel(R,B,3,{u:[0,.98],v:[.52,1],len:[14,30],t:[.6,1.6],r,belah:.2,w:r=>{const k=r();return k<.1?null:k<.8?c.d:c.g}});
  krPanel(R,B,4,{u:[.02,.96],v:[0,.9],len:[16,34],t:[.6,2],r,belah:.4,w:r=>r()<.7?c.d:c.g});
  krJendela(R,B,3,.05,.9,.05,{jarak:3.4,r,t:.7,p:1.8,h:.5});krJendela(R,B,2,.05,.9,.88,{jarak:2.6,r,t:.5,p:1.3,h:.4});

  /* selasar berisi hanggar: lantai, tiang, dinding menyala */
  const isiBay=(z0,z1,j,x,y0,y1)=>{const m=(z0+z1)/2,L=z1-z0-1.2,H=y1-y0,w=j===2?c.f:c.o;// x = dinding belakang
   R.ta(krKotak(.5,H*.9,L),c.k,[x+.7,(y0+y1)/2,m]);const n=Math.max(2,Math.round(L/3));
   if(j===1){R.ta(krKotak(6,.5,L),c.m,[x+4,(y0+y1)/2-.4,m]);[y0+H*.24,y0+H*.76].forEach((y,q)=>{for(let i=0;i<n;i++){if(r()<.3)continue;const t_=.09+r()*.1;R.ta(krMuka,r()<.8?c.o:c.h,[x+1,y+H*.1,z0+.6+L*(i+.5)/n],[0,0,-Math.PI/2],[H*t_,1,L/n*(.3+r()*.4)],{g:.7+r()*.3})}for(let i=0;i<n*2;i++){const s_=1+r()*1.6;R.ta(krKotak(1.6,s_,1+r()*1.2),[c.d,c.m,c.e,c.l][r()*4|0],[x+3+r()*3,(q?(y0+y1)/2-.1:y0)+s_/2,z0+1.4+r()*(L-2)])}})}
   else{R.ta(krMuka,w.map(v=>v*.5),[x+1,(y0+y1)/2,m],[0,0,-Math.PI/2],[H*.7,1,L*.84],{g:.4});for(let i=1;i<4;i++)R.ta(krKotak(.5,H*.8,.35),c.k,[x+1.2,(y0+y1)/2,z0+.6+L*i/4]);R.ta(krMuka,w,[x+1.1,y0+H*.72,m],[0,0,-Math.PI/2],[H*.1,1,L*.6],{g:1});[-1,1].forEach(q=>R.ta(krKotak(.4,H*.86,.5),w,[x+1.4,(y0+y1)/2,m+q*L*.42],[0,0,0],1,{g:1}));[.3,.62].forEach(k=>R.ta(krKotak(5,.3,.4),c.h,[x+4,y1-.5,z0+.6+L*k],[0,0,0],1,{g:1}));R.ta(krKotak(6,.4,L),c.m,[x+4,y0+.2,m]);for(let i=0;i<4;i++)R.ta(krKotak(.5,.35,L*.7),c.g,[x+1.6,y0+H*(.2+i*.2),m])}};
  let z=-190,k=0,nb=0;while(z<130){const l=k%5===4?7:[0,5,7].includes(k%9)?16:12+r()*6,z1=Math.min(134,z+l),u=klV((z+z1)/2),q=B.C(u),x=q[0][0],xo=q[2][0],y0=q[1][1],y1=A.C(klU((z+z1)/2))[5][1];const tipe=k%5===4?3:[0,1,4,1,1,0,4,0,1][k%9];
   if(tipe<2){krHangat(R,.13,()=>isiBay(z,z1,tipe===1?1:r()<.22?2:0,x,y0,y1));const Z=z,Z1=z1,j=tipe===1?1:0,e=j?0:nb++;if(!j)KLD.B.push([s,x,xo,(z+z1)/2,y0,y1,e%4]);krNanti(R,D=>krHangat(D,.2,q=>klIsiBay(q,Z,Z1,j,x,xo,y0,y1,krAcak(Z*3+s*7),j?0:e)),Z)}
   else if(tipe===3){krTumpuk(R,krKotakP(x,xo-3,z+.5,z1-.5,[0,1.5,1.5,0]),[[0,y0],[0,y1,c.l]],{atap:null});R.ta(krKotak(.4,(y1-y0)*.6,.7),c.o,[xo-2.8,(y0+y1)/2,(z+z1)/2],[0,0,0],1,{g:1})}
   else{krTumpuk(R,krKotakP(x,xo-5,z+.4,z1-.4,[0,1,1,0]),[[0,y0],[0,y0+(y1-y0)*.42,c.d],[1.4,y0+(y1-y0)*.45,c.k],[1.4,y0+(y1-y0)*.7,c.k],[0,y0+(y1-y0)*.73,c.k],[0,y1,c.m]],{atap:null});krLampu(R,krKotakP(x,xo-5,z+.4,z1-.4,[0,1,1,0]),1.35,y0+(y1-y0)*.575,1.6,{jarak:1.7,r,sisi:[1,2]})}
   // tiang penyangga putih dan pipa
   R.ta(pelat(3,y1-y0,1.5,.3),k%2?c.l:c.w,[xo-3.2,(y0+y1)/2,z1]);R.ta(krKotak(.3,(y1-y0)*.7,.4),c.o,[xo-1.6,(y0+y1)/2,z1],[0,0,0],1,{g:.9});R.ta(krKotak(xo-x-3,1.1,1),c.d,[(x+xo)/2-1,y1-.8,z1]);z=z1;k++}
  [[8.2,.5],[6.9,.32]].forEach(([y,q],i)=>{for(let z=-184;z<120;z+=38){const x=B.C(klV(z))[0][0]+1.4,X=B.C(klV(z+38))[0][0]+1.4;R.ta(tabung([[x,y,z,q],[(x+X)/2,y,z+19,q],[X,y,z+38,q]],3,6),i?c.e:c.m)}});

  /* ponton putih bertingkat di sepanjang tepi: ciri kapal ini */
  const PT=s>0?[[30,-208,-186,6,15.6,9],[33,-184,-160,8,18.8,11],[45,-52,-34,9,17.6,10],[49,20,46,8,17,9],[49.5,48,70,9.5,18.2,8],[48.5,72,82,8,17,8]]:[[30,-208,-186,6,15.6,9],[33,-184,-160,8,18.8,11],[41,-92,-70,8,17.6,10],[45,-66,-36,9,18.4,11],[49,18,40,8,17,10],[49.5,44,62,9.5,18.2,8],[48.5,64,82,8,17,10]];
  PT.forEach(([x,a,b,y0,y1,w])=>klPonton(R,x-5,x+w,a,b,y0,y1,r));
  // lapis bawah: ponton pendek di atas pelindung lambung
  [[-176,-150,31],[-140,-112,35],[-84,-52,41],[-8,14,47],[40,66,47],[84,112,44]].forEach(([a,b,x],i)=>klPonton(R,x-8,x+4.5,a,b,-13.5,-5.6,r,{w:i%2?c.l:c.w,a:c.m}));
  // tiga pangkalan besar yang menjorok: belakang, tengah, depan
  const pang=(x0,x1,a,b,y0,y1,w)=>{const P=krKotakP(x0,x1,a,b,[0,7,7,0]),h=y1-y0;krTumpuk(R,P,[[5,y0-3],[1,y0,c.g],[0,y0+h*.2,c.d],[0,y0+h*.3,w],[1.8,y0+h*.33,c.k],[1.8,y0+h*.62,c.k],[0,y0+h*.65,c.k],[0,y0+h*.86,w],[1.8,y1,w]],{atap:c.d,alas:c.g});krLampu(R,P,1.74,y0+h*.4,.9,{jarak:1.35,r,padam:.3,isi:.55,sisi:[1,2,3]});krLampu(R,P,1.74,y0+h*.54,.7,{jarak:1.1,r,padam:.55,isi:.55,sisi:[1,2,3]});for(let i=1;i<5;i++)R.ta(krKotak(.3,h*.2,.24),c.d,[x1-.02,y0+h*.76,a+(b-a)*i*.2]);R.ta(krKotak(.3,h*.12,(b-a)*.18),c.l,[x1+.05,y0+h*.74,(a+b)/2]);
   const m=(a+b)/2,X=(x0+x1)/2;R.ta(krKotak((x1-x0)*.72,.4,(b-a)*.8),c.g,[X,y1+.1,m]);[-1,1].forEach(q=>R.ta(krKotak((x1-x0)*.7,.5,1),c.w,[X,y1+.2,m+q*(b-a)*.41]));R.ta(krKotak(1,.5,(b-a)*.6),c.r,[x1-3,y1+.2,m]);krNanti(R,D=>klAtapPangkalan(D,x0,x1,a,b,y1,krAcak(a+x1)),(a+b)/2)};
  pang(28,60,-138,-98,9,21,c.l);pang(40,62,-30,14,2,21,c.w);pang(38,57,86,122,9,21,c.l);
  // hanggar terbuka di sisi luar pangkalan tengah: bingkai putih, pintu, cahaya jingga
  R.di([62.1,9.2,-8],null,1,q=>{const D=5.4;[[0,5.6,0,D,1.2,30],[0,-5.4,0,D,1.6,30]].forEach(([x,y,z,a,b,l])=>q.ta(krKotak(a,b,l),c.w,[a/2,y,z]));[-1,1].forEach(k=>q.ta(krKotak(D,12,1.8),c.w,[D/2,0,k*14.4]));q.ta(krMuka,[.62,.3,.07],[.1,0,0],[0,0,-Math.PI/2],[9.6,1,27],{g:.5});
   for(let i=0;i<8;i++){const z=-12.2+i*3.5;q.ta(krKotak(.9,9.6,.5),c.g,[.6,0,z]);q.ta(krMuka,i%3?c.o:c.h,[.24,2.4,z+1.7],[0,0,-Math.PI/2],[1.4,1,1.9],{g:.95});if(r()<.7)q.ta(krMuka,c.o,[.24,-1.4,z+1.7],[0,0,-Math.PI/2],[.7,1,1.4],{g:.7})}q.ta(krKotak(3.4,.4,27),c.m,[1.8,.4,0]);[-1,1].forEach(k=>{q.ta(krKotak(.5,9,.5),c.o,[D-.6,0,k*13.2],[0,0,0],1,{g:1})});q.ta(krKotak(.5,.35,25),c.h,[3.6,4.8,0],[0,0,0],1,{g:1});for(let i=0;i<16;i++){const h=.8+r()*1.8;q.ta(krKotak(1.4,h,1.5),[c.m,c.e,c.d,c.l][r()*4|0],[1.4+r()*2,(i%2?.6:-4.6)+h/2,-12+r()*24])}krNanti(q,D=>krHangat(D,.22,w=>klIsiHanggar(w,krAcak(77+s))))});

  /* pemancar perisai: rumah putih dengan lensa biru */
  [[30,.62],[186,.5]].forEach(([z,v])=>krTempel(R,B,2,klV(z),v,Q=>Q.di([0,1.6,0],[0,0,Math.PI/2],1,q=>{q.ta(pelat(5,5.4,14,1.1,.86,.9),c.w);q.ta(pelat(5.6,1.6,10,.4),c.d,[0,-2.4,-1]);q.ta(cylG(2.4,2.7,2,24),c.l,[0,0,7.4],[Math.PI/2,0,0]);q.ta(cylG(1.9,1.9,.4,24),c.k,[0,0,8.4],[Math.PI/2,0,0]);q.ta(TRS(1.62,.2,6,24),c.b,[0,0,8.7],[0,0,0],1,{g:1});q.ta(sphG(1.1,16,10),c.f,[0,0,8.4],[0,0,0],[1,1,.5],{g:1});q.ta(krKotak(5.2,.5,3.6),c.o,[0,.5,-2],[0,0,0],1,{g:.8})})));
  // jendela raksasa berkisi jingga dan lampu biru di lambung depan bawah
  [[172,3,c.o,15,6],[-62,3,c.o,14,7],[-120,3,c.o,12,6],[98,3,c.b,18,3.4],[34,3,c.o,12,6.4],[-16,3,c.h,7,4],[66,3,c.o,8,3.4],[-92,3,c.h,6,3.6]].forEach(([z,j,w,a,b],i)=>krTempel(R,B,j,klV(z),.42,q=>{q.ta(pelat(b+2.2,1.6,a+2.6,.5),c.g,[0,1.2,0]);q.ta(krMuka,w,[0,2.06,0],[0,0,0],[b,1,a],{g:.95});for(let k=0;k<Math.round(a/2.2);k++)q.ta(krKotak(b,.5,.4),c.k,[0,2.1,-a/2+1.1+k*2.2]);[-1,1].forEach(s=>q.ta(krKotak(.7,1.1,a+2.8),i===3?c.m:c.l,[s*(b/2+.7),1.9,0]))},.6));
  // garis cahaya panjang
  [[120,150],[60,86],[-40,-10],[-160,-130]].forEach(([a,b],i)=>krTempel(R,B,2,klV((a+b)/2),.35,q=>q.ta(krKotak(.5,.5,b-a),i%2?c.f:c.h,[0,0,0],[0,0,0],1,{g:1}),2.3));
  // sirip dan rusuk lambung bawah
  if(!hm)for(let z=-180;z<176;z+=15.4)krTempel(R,B,3,klV(z),.55,q=>{q.ta(pelat(9,2.4,1.2,.3),c.d,[0,2,0]);if(r()<.5)q.ta(cylG(.6,.6,6,8),c.m,[0,2.4,2],[0,0,Math.PI/2])},.6);

  /* haluan: dua taji putih dengan celah gelap di tengah */
  {const T=krBadan(krLengkungTaji);T.luar=(j,u,v,o)=>{const q=T.C(u),a=q[j],b=q[j+1];let x=0,y=0;for(let i=0;i<8;i++){x+=q[i][0]/8;y+=q[i][1]/8}o.set((a[0]+b[0])/2-x,(a[1]+b[1])/2-y,0)};krDasar(R,T,10,c.g);[0,1,2,3,4,5,6,7].forEach(j=>{krPelat(R,T,j,0,.44,0,1,{t:.7,w:j<4?c.w:c.l,nu:3,g:.12});krPelat(R,T,j,.46,.985,0,1,{t:.55,w:j===2?c.l:j<4?c.w:c.m,nu:3,g:.12})});
   const e=T.C(1),P=[],N=[],I=[];P.push(15.2,15,252.6);N.push(0,0,1);e.forEach(p=>{P.push(...p);N.push(0,0,1)});for(let i=1;i<e.length;i++)I.push(0,i,i+1);R.ta(krGeo(P,N,I),c.w);R.di([17.6,14.6,234],null,1,q=>{q.ta(krKotak(6.6,1.5,20),c.k,[2.2,-.4,2],[0,-.24,0]);for(let i=0;i<6;i++)if(r()<.8)q.ta(krMuka,r()<.7?c.o:c.f,[5.7-i*.62,-.4,-5+i*2.7],[0,-.24,-Math.PI/2],[.7,1,1.5],{g:1})})}
  // rel pelontar purnama di celah haluan
  R.ta(pelat(1.6,1.6,48,.3),c.l,[5.2,17.2,222]);R.ta(pelat(1.6,1.6,48,.3),c.l,[5.2,11.6,222]);R.ta(krKotak(.4,.5,46),c.b,[4.3,17.2,222],[0,0,0],1,{g:1});R.ta(krKotak(.4,.5,46),c.b,[4.3,11.6,222],[0,0,0],1,{g:1});for(let i=0;i<6;i++)R.ta(pelat(1.3,8.6,2,.3),i%2?c.d:c.w,[7,14.4,203+i*8]);
  /* landasan: rel pelontar, lampu, barak dan kubah sensor di tepi */
  if(!hm)for(let z=-56;z<214;z+=9)R.ta(krKotak(.5,.18,.8),(z+56)%27?c.h:[1,.3,.25],[17.7,20.12,z],[0,0,0],1,{g:1});R.ta(krKotak(.8,.22,112),c.k,[7,20.05,156]);R.ta(krKotak(2.4,.7,4),c.w,[7,20.3,102]);R.ta(krKotak(6,.3,8),c.m,[7,20.1,94]);
  // tiang antena dan kubah kecil di pinggir
  [[33,-150,9],[36,-66,12],[41,18,8],[41,66,13],[38,112,10],[24,196,7]].forEach(([x,z,h],i)=>{if(s<0&&i%2)return;R.ta(pelat(3,1.8,4,.4),c.l,[x,22,z]);klTiang(R,x,22.6,z,h);klTiang(R,x+1.4,22.6,z-1.2,h*.6);if(i%3===0)R.ta(sphG(1.6,14,9),c.w,[x-.4,23.4,z+3.2])});
  R.ta(krKotak(26,3.6,.6),c.k,[0,15.4,-240.2]);for(let i=0;i<20;i++)if(r()<.6)R.ta(krKotak(.62,.42,.3),r()<.8?c.o:c.f,[.6+(i%10)*1.15,15.4+(i<10?.6:-.6),-240.6],[0,0,0],1,{g:1});R.ta(pelat(9,6.6,3,.6),c.w,[15.4,15.6,-240]);R.ta(krKotak(6,.6,.3),c.r,[15.4,17.4,-241.6]);
  // enam sirip pendingin di buritan
  for(let i=0;i<(hm?2:4);i++)R.ta(pelat(8,.6,5,.15),i%2?c.l:c.m,[14,21.2+i*.9,-226+i*1.2])});

 /* ---- benda di atas geladak (tidak simetris) ---- */
 const r=ACAK(53),blok=(x0,x1,z0,z1,h,o={})=>{const P=krKotakP(x0,x1,z0,z1,o.c??1.6);krTumpuk(R,P,[[0,20],[0,20+h*.22,c.g],[.3,20+h*.3,c.l],[0,20+h*.42,c.w],[0,20+h*.72,c.w],[o.m??1.8,20+h,c.w]],{atap:c.l});krLampu(R,P,.28,20+h*.24,h*.12,{jarak:1.4,r,padam:.4,isi:.5});const X=(x0+x1)/2,Z=(z0+z1)/2;R.ta(krKotak((x1-x0)*.36,.5,(z1-z0)*.5),c.m,[X,20.2+h,Z]);R.ta(krKotak((x1-x0)*.5,.4,.9),c.r,[X,20.15+h,z1-(o.m??1.8)-1.4])};
 blok(22,33,-52,-34,6.5);blok(23,34,8,34,5,{c:3,m:2.4});blok(24,33,40,50,4);blok(-41,-33,-26,-14,7);blok(-41,-32,22,40,4.4,{c:2.6});blok(31,38,96,112,4.4);blok(-37,-29,150,166,4);blok(-40,-33,70,88,4,{c:2.4});blok(21,27,174,190,3.2);blok(-31,-24,-150,-136,5);
 // pintu landai putih di depan barak (seperti kapal di gambar)
 [[28.5,34,5],[-36.5,40,4.4]].forEach(([x,z,h])=>{R.ta(pelat(8.4,.8,9,.2),c.w,[x,20+h*.45,z+3.4],[.42,0,0]);R.ta(krKotak(6,.3,.5),c.o,[x,20.9,z+7.2],[0,0,0],1,{g:1})});
 /* gapura lebar yang melintang di belakang landasan */
 {krTumpuk(R,krKotakP(-46,46,-31,-15,4),[[1,17],[0,19,c.g],[0,20.6,c.w],[1.4,21.9,c.w]],{atap:c.l});for(let i=0;i<9;i++)R.ta(pelat(9.4,.5,6,.15),i%3===1?c.l:c.w,[-41.2+i*10.3,22.1,-23]);[-1,1].forEach(s=>{const P=krKotakP(s>0?18:-33,s>0?33:-18,-33,-13,2.4);krTumpuk(R,P,[[0,21],[0,24.6,c.l],[.9,24.9,c.k],[.9,26.8,c.k],[0,27.1,c.k],[0,29.4,c.w],[2,31.4,c.w]],{atap:c.l});krLampu(R,P,.84,25.85,1,{jarak:1.15,r,isi:.55});R.ta(krKotak(8,.5,2),c.r,[s*25.5,31.6,-18]);R.ta(pelat(5,2.6,6,.6),c.d,[s*25.5,32.6,-25]);klTiang(R,s*22,33.6,-27,11);klTiang(R,s*29,31.4,-29,7);R.ta(sphG(2.1,16,10),c.w,[s*29,32.6,-22])})}
 // punggung yang menghubungkan menara dan gapura
 krTumpuk(R,krKotakP(-5.5,5.5,-72,-30,2),[[0,20],[0,23.4,c.d],[.8,23.8,c.k],[.8,25,c.k],[0,25.4,c.k],[1.6,28,c.w]],{atap:c.l});for(let i=0;i<4;i++)R.ta(pelat(6,1.4,5,.4),i%2?c.d:c.m,[0,28.6,-66+i*9]);R.ta(cylG(.8,.8,34,10),c.m,[6.4,21.6,-52],[Math.PI/2,0,0]);R.ta(cylG(.8,.8,34,10),c.m,[-6.4,21.6,-52],[Math.PI/2,0,0]);
 R.di([0,20,KLN.menara],null,[1.08,.82,1.08],q=>q.di([0,-20,-KLN.menara],null,1,k=>klMenara(k,r,hm)));
 /* rumah mesin di buritan */
 KLN.mesin.forEach(([x,y,z,q],i)=>{const sg=hm?18:36,besar=q>8,L=besar?34:12;if(besar){R.ta(gget('klnac'+q+sg,()=>bubut(tajam([[q*.9,0],[q*1.22,1],[q*1.34,5],[q*1.34,9],[q*1.24,10],[q*1.24,13],[q*1.36,14],[q*1.36,24],[q*1.16,29],[q*.98,34],[q*.6,37]]),sg)),(X,Y)=>Y<1?c_(c.w):Y<9.5?c_(c.l):Y<13.5?c_(c.k):Y<24.5?c_(c.d):c_(c.g),[x,y,z],[Math.PI/2,0,0]);
   for(let k=0;k<8;k++){const a=k/8*6.283+.39;R.ta(pelat(q*.52,1.5,9,.35),k%2?c.w:c.m,[x+Math.cos(a)*q*1.38,y+Math.sin(a)*q*1.38,z+6],[0,0,a+Math.PI/2]);R.ta(krKotak(.5,.5,3.4),c.o,[x+Math.cos(a+.39)*q*1.27,y+Math.sin(a+.39)*q*1.27,z+11.5],[0,0,a],1,{g:.9})}}
  R.ta(gget('klnoz'+q+sg,()=>bubut(tajam([[q*.93,-1],[q*.98,-2.6],[q*1.06,-2.8],[q*1.1,-2],[q*1.02,0],[q*1.0,L*.3]]),sg)),(X,Y,Z)=>Y<-1.9?c_(c.l):c_(c.d),[x,y,z],[Math.PI/2,0,0]);
  // corong: rusuk gelap di bibir, lalu cahaya biru yang makin putih ke tengah
  R.ta(gget('klpij'+q+sg,()=>bubut(rapat([[0,q*.62],[q*.16,q*.6],[q*.4,q*.5],[q*.62,q*.34],[q*.8,q*.16],[q*.93,-1]],q*.07),sg*2)),(X,Y,Z)=>{const k=Math.hypot(X,Z)/q,a=Math.atan2(Z,X),bl=Math.abs(((a*12/6.2832+40)%1)-.5)<.13;if(k>.8)return bl?[.07,.09,.13]:[.05,.16,.4,.5];if(k>.74)return[.45,.75,1,1];const u=halus(.72,.1,k);return bl&&k>.42?[.02,.13,.42,.8]:[.06+.8*u*u,.32+.62*u,1,1]},[x,y,z],[Math.PI/2,0,0]);R.ta(TRS(q*.4,q*.03,6,sg),[.7,.92,1],[x,y,z+q*.46],[0,0,0],1,{g:1})});
 krTumpuk(R,krKotakP(-46,46,-204,-176,[14,14,6,6]),[[6,-12],[1,-7,c.g],[0,4,c.d],[1,6,c.m],[4,10.6,c.g]],{atap:null,alas:c.g});
 // modul di bawah lunas
 [[-150,-118,9,-29],[-70,-34,12,-33],[-20,24,14,-34],[44,88,13,-34],[104,140,10,-32]].forEach(([a,b,w,y],i)=>{const P=krKotakP(-w,w,a,b,3);krTumpuk(R,P,[[2.4,y],[0,y+2.4,c.d],[0,y+6,i%2?c.m:c.g]],{atap:null,alas:c.g});krLampu(R,P,-.02,y+4,.8,{jarak:2.4,r,padam:.5});for(let k=0;k<3;k++)R.ta(krKotak(w*1.1,.4,1.4),i%2?c.b:c.d,[0,y-.1,a+(b-a)*(.25+k*.25)],[0,0,0],1,i%2?{g:1}:{})});
 klRincian(R);const G=krAO(R.jadi(),4.2,.95);KLD.Q=R.tugas;KLD.S=G.userData.ruang;return G}
/* ---------- rincian dekat (dikerjakan sedikit-sedikit, digambar hanya dari dekat) ---------- */
const klOrang=(D,x,y,z,a,w)=>D.ta(krOrangG([0xd8dde2,0xe08a24,0xc9b23a,0x3f7fc4][w%4]),null,[x,y,z],[0,a,0],w%4?1:1.04);
function klPeti(D,x,y,z,s,r){const c=KLC,w=[0x5f6f49,0x3f6a8c,0xb07a22,0x7a838d][r()*4|0];D.di([x,y+s/2,z],[0,r()*.5-.25,0],s,q=>{q.ta(krKotak(1,1,1),w);[-.5,.5].forEach(a=>[-.5,.5].forEach(b=>q.ta(krKotak(.1,1.04,.1),c.g,[a,0,b])));[-.44,.44].forEach(h=>{q.ta(krKotak(1.06,.08,1.06),c.g,[0,h,0])});q.ta(krKotak(.3,.26,1.03),0xe8ecef,[.18,.1,0])})}
function klTangga(D,x,y,z,h,a=0){D.di([x,y,z],[0,a,0],1,q=>{[-.3,.3].forEach(b=>q.ta(krKotak(.08,h,.08),KLC.e,[b,h/2,0]));for(let i=0;i<h/.5;i++)q.ta(krKotak(.6,.06,.06),KLC.e,[0,.3+i*.5,0])})}
// lengan derek langit-langit: balok lintang, katrol, kabel, kait
function klDerek(D,x,y,z,L){const c=KLC;D.ta(krKotak(1,.7,L),c.e,[x,y,z]);for(let i=0;i<L/1.6;i++)D.ta(krKotak(1.04,.3,.3),c.k,[x,y,z-L/2+.8+i*1.6]);D.ta(pelat(1.7,1,1.8,.2),c.d,[x,y-.8,z+L*.18]);D.ta(cylG(.06,.06,3,5),c.k,[x,y-2.6,z+L*.18]);D.ta(krKotak(.6,.5,.4),c.r,[x,y-4.2,z+L*.18]);D.ta(TRS(.32,.08,5,12),c.l,[x,y-4.7,z+L*.18])}
function klIsiBay(D,z0,z1,j,x,xo,y0,y1,r,e){const c=KLC,H=y1-y0,m=(z0+z1)/2,L=z1-z0,F=y0+.4;
 // pipa tegak, kabel, dan panel dinding
 for(let i=0;i<5;i++){const z=z0+1+r()*(L-2);D.ta(cylG(.16,.16,H*.96,6),[c.m,c.e,c.d,c.l][r()*4|0],[x+1.1,(y0+y1)/2,z])}for(let i=0;i<4;i++)D.ta(tabung([[x+1.6,y1-1,z0+1+r()*3,.13],[x+3+r()*2,y1-2-r(),m,.13],[x+1.6,y1-1,z1-1-r()*3,.13]],8,5),i%2?c.k:c.r);
 for(let i=0;i<3;i++){const z=z0+2+r()*(L-4);D.ta(pelat(.7,1.9,1.4,.12),c.l,[x+1.3,F+1.4,z]);D.ta(krMuka,[.5,.9,1],[x+1.68,F+1.7,z],[0,0,-Math.PI/2],[.7,1,.9],{g:1});D.ta(krKotak(.1,.12,.9),c.o,[x+1.7,F+1.1,z],[0,0,0],1,{g:1})}
 if(j){// dua lantai gudang: rak peti, pagar, tangga, awak
  const t=(y0+y1)/2-.15;for(let q=0;q<2;q++){const y=q?t:F;for(let i=0;i<7;i++)klPeti(D,x+3+r()*3.4,y,z0+1.4+r()*(L-2.8),.9+r()*.9,r);for(let i=0;i<3;i++)klOrang(D,x+4+r()*3,y,z0+1.5+r()*(L-3),r()*6.3,r()*4|0)}D.ta(krKotak(.08,.08,L-1.6),c.e,[x+6.9,t+1.05,m]);D.ta(krKotak(.08,.08,L-1.6),c.e,[x+6.9,t+.55,m]);for(let i=0;i<L/1.6;i++)D.ta(krKotak(.08,1.1,.08),c.e,[x+6.9,t+.55,z0+.9+i*1.6]);klTangga(D,x+6.4,F,z1-1.6,H*.5,Math.PI/2);return}
 // ruang tinggi: robot RAKSA, pesawat bertingkat, atau bengkel
 const k=e%4;klDerek(D,x+6,y1-1.1,m,L-1.6);
 if(k===0||k===2){const id=k?'badak':['garuda','gatot'][e>>2&1],s=(H-1.6)/KLR[id];D.ta(klRaksaG(id),null,[x+(xo-x)*.46,F,m],[0,Math.PI/2,0],s);[-1,1].forEach(q=>{D.di([x+4.4,F,m+q*L*.36],[q*-.16,0,0],1,p=>{p.ta(pelat(1,H*.7,.9,.2),c.w,[0,H*.35,0]);for(let i=0;i<6;i++)p.ta(krKotak(1.1,.2,1),i%2?c.k:c.e,[0,1+i*1.7,0]);p.ta(krKotak(.3,H*.5,.2),c.o,[.55,H*.36,0],[0,0,0],1,{g:1})});klTangga(D,x+6,F,m+q*L*.44,H*.62,Math.PI/2)});D.ta(krKotak(5,.3,3.4),c.e,[x+(xo-x)*.46,F+.1,m]);D.ta(krKotak(4.6,.34,3),c.k,[x+(xo-x)*.46,F+.12,m])}
 else if(k===1){[0,1].forEach(q=>{const y=F+q*H*.46;D.ta(krKotak(9,.4,L*.8),c.m,[x+6,y-.1,m]);D.ta(klJetG(),null,[x+7,y+.1,m],[0,Math.PI/2,0],.78)});[-1,1].forEach(q=>D.ta(pelat(.8,H*.9,.8,.15),c.l,[x+9.6,(y0+y1)/2,m+q*L*.4]))}
 else{D.ta(pelat(4,1.1,3,.2),c.d,[x+4,F+.6,m-2]);D.ta(sphG(1,12,8),c.f,[x+4,F+2.2,m-2],[0,0,0],[1.1,1.1,1.1],{g:.9});D.ta(TRS(1.5,.16,6,20),c.l,[x+4,F+2.2,m-2]);D.di([x+4,F,m+3],[0,.6,0],1,q=>{q.ta(cylG(1,1.2,.8,12),c.g,[0,.4,0]);q.ta(pelat(.8,3.4,.8,.2),c.e,[0,2.3,.3],[.25,0,0]);q.ta(pelat(.6,.6,3.2,.15),c.e,[0,4,1.9],[.3,0,0]);q.ta(krKotak(.3,.3,.9),c.k,[0,3.3,3.7])})}
 for(let i=0;i<5;i++)klOrang(D,x+3+r()*(xo-x-6),F,z0+1.5+r()*(L-3),r()*6.3,r()*4|0);for(let i=0;i<4;i++)klPeti(D,x+2.4+r()*2,F,z0+1.4+r()*(L-2.8),.9+r()*.8,r)}
function klIsiHanggar(D,r){const c=KLC;klDerek(D,2.6,4.2,-2,22);D.ta(klJetG(),null,[2.4,.6,-7],[0,Math.PI/2,0],.52);D.ta(klJetG(),null,[2.4,.6,1],[0,Math.PI/2,0],.52);for(let i=0;i<9;i++)klPeti(D,1.2+r()*2.6,-4.5,-12+r()*24,.8+r()*.9,r);for(let i=0;i<6;i++)klOrang(D,2+r()*2.4,.62,-12+r()*24,r()*6.3,r()*4|0);for(let i=0;i<8;i++)klOrang(D,1.6+r()*3,-4.6,-12+r()*24,r()*6.3,r()*4|0);
 for(let i=0;i<9;i++){D.ta(krKotak(.2,9.6,.2),i%2?c.e:c.m,[.5,0,-13+i*3.2]);if(i%3===0)klTangga(D,4.4,-4.6,-11+i*2.7,5,Math.PI/2)}[1.05,1.5].forEach(y=>D.ta(krKotak(.07,.07,26),c.e,[3.5,y,0]));for(let i=0;i<18;i++)D.ta(krKotak(.07,1,.07),c.e,[3.5,1,-12.8+i*1.5]);
 // garis bahaya di bibir bawah dan atas
 for(let i=0;i<26;i++)[5.62,-5.4].forEach(y=>D.ta(krKotak(.1,.7,1.1),i%2?c.k:c.e,[5.5,y,-14.4+i*1.152]))}
function klAtapPangkalan(D,x0,x1,a,b,y,r){const c=KLC,w=x1-x0,l=b-a;y+=.3;[[.18,.16],[.82,.2],[.2,.84],[.8,.8]].forEach(([u,v],i)=>{const X=x0+w*u*.9+1,Z=a+l*v;D.ta(pelat(3.2,1.1,2.6,.2),i%2?c.l:c.m,[X,y+.5,Z]);D.ta(cylG(.8,.8,.2,14),c.k,[X,y+1.1,Z]);for(let k=0;k<4;k++)D.ta(krKotak(1.4,.06,.14),c.l,[X,y+1.2,Z],[0,k*.785,0])});for(let i=0;i<3;i++)D.ta(tabung([[x0+2+i*.7,y+.2,a+4,.2],[x0+2+i*.7,y+.2,b-4,.2]],2,6),[c.e,c.m,c.r][i]);for(let i=0;i<5;i++)klPeti(D,x0+w*(.25+r()*.5),y,a+l*(.3+r()*.4),.9+r()*.7,r);for(let i=0;i<5;i++)klOrang(D,x0+w*(.2+r()*.5),y,a+l*(.2+r()*.6),r()*6.3,r()*4|0);
 for(let i=0;i<l/2.4;i++)D.ta(krKotak(.08,1.1,.08),c.e,[x1-1.4,y+.5,a+3+i*2.4*(l-6)/l]);[.6,1.05].forEach(h=>D.ta(krKotak(.08,.08,l-14),c.e,[x1-1.4,y+h,(a+b)/2]))}
function klRincian(R){if(!R.tugas)return;const c=KLC,A=klnA(),B=klnB();
 [1,-1].forEach(s=>{for(let k=0;k<10;k++)krNanti(R,D=>{const a=D.akar;if(s<0)D.akar=new THREE.Matrix4().makeScale(-1,1,1).multiply(a);const r=krAcak(k*41+s*13+99);
   // kulit lambung: rincian kecil rapat, pipa memanjang
   const u0=k/10,u1=(k+1)/10,ks=[[klU(-210),klU(-180)],[klU(98),klU(122)],[klU(150),klU(201)]],kb=[[klV(112),klV(158)]];const kd=GFX.g?1:.45;krRinci(D,A,3,{r,n:60*kd,u:[u0,u1],v:[.08,.95],w:[c.l,c.w,c.m],h:1.3,s:.62,kosong:[ks[2],[klU(130),klU(148)]]});krRinci(D,A,2,{r,n:36*kd,u:[u0,u1],w:[c.l,c.w,c.d],s:.5,h:.8,kosong:ks.slice(0,2)});krRinci(D,A,1,{r,n:36*kd,u:[u0,u1],w:[c.d,c.m,c.l],s:.55,h:.45});krRinci(D,B,3,{r,n:90*kd,u:[u0,u1],v:[.04,.97],w:[c.m,c.d,c.g],s:.8,h:1.7,kosong:kb});krRinci(D,B,2,{r,n:44*kd,u:[u0,u1],v:[.1,.9],w:[c.m,c.l,c.d],h:1.6,s:.7});krRinci(D,B,4,{r,n:36*kd,u:[u0*.94+.02,u1*.94+.02],v:[.1,.9],w:[c.m,c.d,c.g],h:1.3});
   [[.14,.34,c.m],[.2,.22,c.e],[.62,.4,c.d],[.67,.24,c.r]].forEach(([v,t,w],i)=>{const P=[],a=Math.max(.02,u0),b=Math.min(.95,u1);for(let q=0;q<=6;q++){const u=a+(b-a)*q/6,p=B.S(3,u,v,new THREE.Vector3()),n=B.N(3,u,v,new THREE.Vector3());p.addScaledVector(n,2.9);P.push([p.x,p.y,p.z,t])}if(!(u1>klV(108)&&u0<klV(158)&&v<.5))D.ta(tabung(P,12,6),w)});D.akar=a},(k*.1+.05-.5)*460)});
 // geladak: awak, penarik pesawat, gerobak, peti, pelindung semburan, kabel penahan, lampu sorot
 KLN.dek.forEach(([x,z],i)=>krNanti(R,D=>{const r=krAcak(501+i*17);const s=i%2?1:-1;D.di([x+s*4.4,20.05,z+7],[0,r()*1.4-.7,0],1,q=>kpTraktor(q,1));if(i%2===0)D.di([x-s*4.6,20.05,z-4],[0,.4*s,0],1,q=>kpGerobak(q,1));klTangga(D,x+1.5,20.05,z+4,2.6,.5);for(let k=0;k<4;k++)klOrang(D,x+serakR(r,5),20.05,z+serakR(r,7),r()*6.3,1+(r()*3|0))},z));for(let j=0;j<7;j++)krNanti(R,D=>{const r=krAcak(601+j*31);if(j<2)for(let i=0;i<6;i++)klOrang(D,serakR(r,12),20.05,-215+j*48+r()*48,r()*6.3,r()*4|0);else for(let i=0;i<6;i++){const s=r()<.5?-1:1;klOrang(D,s*(19+r()*9),20.05,-56+(j-2)*50+r()*50,r()*6.3,r()*4|0)}},j<2?-190+j*48:-31+(j-2)*50);
 krNanti(R,D=>{const r=krAcak(733);[-1,1].forEach(s=>{// pelindung semburan di belakang ketapel
   D.di([s*7,20.05,88],[-.72,0,0],1,q=>{q.ta(krKotak(7.4,.3,4.6),c.l,[0,.2,2.2]);for(let i=0;i<6;i++)q.ta(krKotak(1.05,.12,4.4),i%2?c.m:c.d,[-3.1+i*1.24,.42,2.2])});[-2.4,0,2.4].forEach(x=>D.ta(cylG(.18,.18,3.6,8),c.k,[s*7+x,21.2,89],[.7,0,0]));for(let i=0;i<34;i++)D.ta(krKotak(.5,.06,.12),c.l,[s*7,20.2,103+i*3.2])});
  [-44,-38,-32,-26].forEach((z,i)=>{const q=z+26+i*0;D.ta(cylG(.09,.09,36,6),c.l,[0,20.22,q-0+2],[0,0,Math.PI/2]);[-1,1].forEach(s=>D.ta(pelat(1.2,.4,1.2,.1),c.d,[s*18,20.2,q+2]))});for(let i=0;i<22;i++){const s=i%2?1:-1;klPeti(D,s*(23+r()*6),20.05,-50+r()*230,1+r()*.9,r)}
  [[-20.6,-30],[20.6,10],[-20.6,64],[20.6,112],[-20.6,168],[20.6,196],[-13,-210],[13,-160]].forEach(([x,z])=>{D.ta(cylG(.12,.18,5,6),c.l,[x,22.5,z]);D.ta(pelat(2.4,.7,.7,.12),c.d,[x,25,z]);[-.7,0,.7].forEach(q=>D.ta(krKotak(.5,.42,.1),c.h,[x+q,25,z+(x>0?-.38:.38)],[0,0,0],1,{g:1}))});
  // lampu tepi landasan kecil dan selang
  for(let z=-224;z<210;z+=6)[-1,1].forEach(s=>D.ta(cylG(.14,.2,.22,6),c.d,[s*(z<-60?15.6:18.9),20.1,z]));for(let i=0;i<6;i++){const x=(i%2?1:-1)*(21+r()*4),z=-40+i*38;D.ta(tabung([[x,20.2,z,.14],[x+2,20.2,z+3,.14],[x-1,20.2,z+6,.14],[x+1.6,20.2,z+9,.14]],12,5),c.e)}});
 // robot RAKSA berjaga di lingkaran geladak
 [['garuda',-24,132,.5],['gatot',24,150,-.5],['badak',0,-150,Math.PI]].forEach(([id,x,z,a])=>krNanti(R,D=>D.ta(klRaksaG(id),null,[x,20.05,z],[0,a,0],.86),z));
 // punggung dan atap: pipa dan kotak pendingin
 krNanti(R,D=>{const r=krAcak(911);for(let i=0;i<10;i++){const z=-68+i*3.6;D.ta(pelat(1.4,.8,1.6,.15),i%3?c.m:c.l,[(i%2?1:-1)*3.4,28.4,z]);D.ta(krKotak(1,.1,.14),c.k,[(i%2?1:-1)*3.4,28.85,z])}[-1,1].forEach(s=>{for(let i=0;i<3;i++)D.ta(tabung([[s*(7.4+i*.7),20.6+i*.1,-70,.22],[s*(7.4+i*.7),20.6,-34,.22]],2,6),[c.e,c.m,c.r][i])})},-52)}
const serakR=(r,a)=>(r()*2-1)*a;
const c_=hexC;
// irisan taji haluan (delapan sisi)
const _klT=krLengkung([[0,16,14,9.4,6.6],[.4,15.6,14.4,8,5.6],[.75,15.4,14.6,6,4],[1,15.2,15,4.6,2.5]]),krLengkungTaji=u=>{const[x,y,w,h]=_klT(u),z=206+46*u;return[[-.6,1],[.6,1],[1,.45],[1,-.45],[.6,-1],[-.6,-1],[-1,-.45],[-1,.45],[-.6,1]].map(([a,b])=>[x+a*w*.98,y+b*h,z-(a<0?-a*4*u:0)])};
/* ---------- menara komando ---------- */
function klMenara(R,r,hm){const c=KLC,Z=KLN.menara,px=(a,d,e,k)=>krKotakP(-a,a,Z-d,Z+e,k),L=(P,l,o)=>krTumpuk(R,P,l,o),lp=(P,d,y,h,o)=>krLampu(R,P,d,y,h,Object.assign({jarak:1.15,r,padam:.35,isi:.55},o));let P;
 // kaki: balok besar bermuka miring, dua bahu lapis baja di kiri dan kanan
 P=px(15,21,24,[4,4,10,10]);L(P,[[0,20],[0,23,c.g],[.3,23.4,c.l],[0,27,c.w],[2.6,32,c.w]],{atap:c.l});lp(P,-.05,21.8,.8);for(let i=0;i<5;i++)R.ta(krKotak(1.6,.5,2.4),i%2?c.d:c.k,[-6+i*3,30.6,Z+21.9],[1.0,0,0]);R.ta(krKotak(17,1.1,.6),c.k,[0,25.4,Z+24]);for(let i=0;i<10;i++)if(r()<.75)R.ta(krKotak(.9,.5,.2),c.o,[-7.2+i*1.6,25.4,Z+24.35],[0,0,0],1,{g:1});
 [-1,1].forEach(s=>{const Q=krKotakP(s>0?13:-25,s>0?25:-13,Z-15,Z+15,s>0?[0,4,8,0]:[4,0,0,8]);L(Q,[[1,20],[0,22.4,c.d],[0,27.6,c.w],[3,31,c.w]],{atap:c.l});krLampu(R,Q,-.05,25.2,.8,{jarak:1.3,r,padam:.45,isi:.5});R.ta(krKotak(6,.3,12),c.g,[s*18.4,31.1,Z-2]);R.ta(krKotak(1,.4,13),c.r,[s*21,31.1,Z-2]);R.di([s*18.4,31,Z+7.6],null,1,q=>{q.ta(cylG(2.2,2.6,1.4,14),c.d,[0,.6,0]);q.ta(sphG(1.9,16,10),c.w,[0,1.8,0])});klTiang(R,s*20.4,31,Z-9,12);klTiang(R,s*17,31,Z-11,7);
  // pelat pelindung miring dari kaki ke leher
  R.ta(pelat(1.6,16,15,.5,1,.62),c.w,[s*10.6,37.6,Z-2],[0,0,s*.3]);R.ta(pelat(1.8,9,1.6,.3),c.r,[s*11.6,37,Z+4.6],[0,0,s*.3]);R.ta(krKotak(1.9,1,9),c.o,[s*12.6,32.8,Z-2],[0,0,s*.3],1,{g:1})});
 // leher tinggi dan ramping, bagian belakangnya cerobong pendingin
 P=px(8,12,9,[2,2,4,4]);L(P,[[0,32],[.6,46.4,c.d]],{atap:null});for(let i=0;i<4;i++)R.ta(krKotak(12.6-i*.3,.7,.8),i%2?c.l:c.m,[0,35+i*2.7,Z+9.1]);lp(P,.2,38.2,.8,{padam:.5});R.ta(pelat(9,17,6,.8,.8,.7),c.m,[0,40,Z-13.4]);for(let i=0;i<5;i++)R.ta(krKotak(7,.6,.4),c.k,[0,34+i*2.6,Z-16.5+i*.12]);
 // anjungan: mahkota lebar yang menjorok ke depan dan ke samping
 P=[[-19,Z-9],[-14,Z-14],[14,Z-14],[19,Z-9],[19,Z+6],[10,Z+19],[-10,Z+19],[-19,Z+6]];L(P,[[7,45.4],[1,48,c.d],[0,49,c.w],[0,50.8,c.w],[1.5,51.1,c.k],[1.5,53,c.k],[.3,53.4,c.k],[.3,54.8,c.w],[5,57.4,c.w]],{atap:c.l,alas:c.g});krLampu(R,P,1.44,52.05,1.15,{jarak:1.1,r,padam:.08,isi:.68,w:[1,.7,.24]});
 [-1,1].forEach(s=>{R.ta(pelat(8,2.4,8,.7),c.w,[s*20,49.4,Z-3]);R.ta(krKotak(8.2,.6,5),c.o,[s*20.1,49.4,Z-2.6],[0,0,0],1,{g:.9});klTiang(R,s*22.6,50.6,Z-5,9);R.ta(krKotak(.8,.4,10),c.r,[s*11.4,57.3,Z-2]);R.ta(cylG(1,1.2,1.8,12),c.d,[s*9,58,Z+7]);R.ta(sphG(1.1,12,8),c.l,[s*9,59.2,Z+7])});
 // ruang pengintai, sayap sensor berbentuk T, dan tiang utama
 P=px(8,10,7,[2,2,4,4]);L(P,[[0,57],[0,60.4,c.l],[.8,60.7,c.k],[.8,62,c.k],[0,62.3,c.k],[2,65,c.w]],{atap:c.m});lp(P,.74,61.35,.8,{padam:.2});
 R.ta(pelat(30,2.6,5.4,.8,1,.7),c.w,[0,66.4,Z-3]);R.ta(krKotak(24,.6,5.6),c.k,[0,66.2,Z-3]);[-1,1].forEach(s=>{R.ta(pelat(4,4.6,7,.9,.9,.8),c.l,[s*14.6,66.6,Z-3]);R.ta(krKotak(4.2,.7,3),c.o,[s*14.7,66.6,Z-2.4],[0,0,0],1,{g:1});klTiang(R,s*15.6,68.6,Z-4,9);klTiang(R,s*13.4,68.6,Z-1.6,5)});
 R.ta(pelat(6,5,6,1,.7,.7),c.w,[0,70,Z-2]);R.ta(krKotak(4,.8,.2),c.f,[0,70,Z+.9],[-.2,0,0],1,{g:1});R.ta(cylG(.5,1.3,13,10),c.l,[0,78.6,Z-2.6]);[75,78.4,81.4].forEach((y,i)=>{R.ta(pelat(8-i*2.2,.5,.8,.1),c.m,[0,y,Z-2.6]);[-1,1].forEach(s=>R.ta(sphG(.36,7,5),i%2?[.4,1,.6]:[1,.3,.24],[s*(3.9-i*1.1),y+.5,Z-2.6],[0,0,0],1,{g:1}))});R.ta(sphG(.6,8,6),[1,.3,.24],[0,85.4,Z-2.6],[0,0,0],1,{g:1})}

/* ---------- merakit ---------- */
const klnBadanG=()=>gget('kln'+(GFX.r?'r':''),()=>klBadan(!!GFX.r)),klnM=kiSekali(()=>kiBahan(2,1.2));
const klnStikerG=kiSekali(()=>{const A=klnA(),B=klnB(),T={p:[],n:[],u:[],i:[]};[1,-1].forEach(s=>{krStiker(T,A,3,klU(155),klU(198),.27,.9,KLT.kode,s,1.75);krStiker(T,A,3,klU(131.5),klU(146.5),.1,.86,KLT.lb,s,1.9);krStiker(T,A,3,klU(204.6),klU(211),.1,.9,KLT.grs,s,2.1);krStiker(T,B,3,klV(115),klV(153),.07,.45,KLT.nama,s,2.85);krStiker(T,A,2,klU(-208),klU(-182),.08,.96,KLT.kota,s,1.2);krStiker(T,A,2,klU(100),klU(120),.12,.94,KLT.kota,s,1.2);krStiker(T,B,3,klV(-32),klV(-20),.12,.34,KLT.awas,s,3)});return krStikerG(T)});
const klnStikerM=kiSekali(()=>new THREE.MeshPhongMaterial({map:klTulisT(),emissive:0x7d8894,emissiveMap:klTulisT(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,shininess:20,specular:0x222222}));
function klnDekG(){const A=klnA(),P=[],N=[],U=[],I=[],n=48;for(let i=0;i<=n;i++){const u=i/n,r=A.C(u),w=r[1][0],z=r[0][2];[-w,w].forEach(x=>{P.push(x,20.02,z);N.push(0,1,0);U.push((x+60)/120,(z+240)/480)})}for(let i=0;i<n;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}const g=krGeo(P,N,I);g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return g}
const _kj=new THREE.Vector3();
function klnBuat(){const luar=new THREE.Group(),g=new THREE.Group(),M=klnM(),pas=(G,m,sh=1)=>{const o=new THREE.Mesh(G,m);o.castShadow=!!sh&&ebHalus;o.receiveShadow=ebHalus;g.add(o);return o};const bd=pas(klnBadanG(),M),dekat=new THREE.Group();g.add(dekat);pas(gget('klnDek',klnDekG),klDekM(),0);const st=pas(klnStikerG(),klnStikerM(),0);st.renderOrder=1;
 luar.add(g);g.scale.set(...KLN.sk);const K={g:luar,dalam:g,isi:0,melaju:0,mesin:1,meriam:KLN.meriam.map(([x,y,z,a])=>({x,y,z,a0:a,ry:a,rx:-.1,m:0,cd:Math.random()*2}))};
 const n=KLN.meriam.length,A=new THREE.InstancedMesh(klTuretG(),M,n),L=new THREE.InstancedMesh(klLarasG(),M,n),al=new THREE.InstancedMesh(gget('klAlas',()=>{const R=new Rakit();krTumpuk(R,krKotakP(-5.4,5.4,-6.4,6.4,2),[[0,-2],[0,-.6,KLC.d],[1,.3,KLC.l]],{atap:KLC.g});R.ta(TRS(4,.2,6,28),KLC.o,[0,.4,0],[Math.PI/2,0,0],1,{g:1});return R.jadi()}),M,n);[A,L,al].forEach(o=>{o.castShadow=ebHalus;o.receiveShadow=ebHalus;o.frustumCulled=false;g.add(o)});
 const J=new THREE.InstancedMesh(klJetG(),M,KLN.dek.length+4),_o=new THREE.Object3D();J.castShadow=ebHalus;J.frustumCulled=false;g.add(J);[...KLN.dek.map(([x,z],i)=>[x,z,i%2?-.06:.06]),[-27,35,1.9],[-27,57,1.9],[25,73,-1.9],[25,95,-1.9]].forEach(([x,z,a],i)=>{_o.position.set(x,20.05,z);_o.rotation.set(0,a,0);_o.scale.setScalar(1.35);_o.updateMatrix();J.setMatrixAt(i,_o.matrix)});K.jet=J;
 KLN.meriam.forEach(([x,y,z],i)=>{_o.position.set(x,y,z);_o.rotation.set(0,0,0);_o.scale.setScalar(1);_o.updateMatrix();al.setMatrixAt(i,_o.matrix)});
 const rd=[[-25.5,34,-25,1],[34,24.5,-44,.8],[-36.5,24.2,160,.7]].map(([x,y,z,s])=>{const m=pas(klRadarG(),M);m.position.set(x,y,z);m.scale.setScalar(s);return m});
 const api=krApiM(0x9fe0ff,0x2a78ff),P=KLN.mesin.map(([x,y,z,q])=>{const m=new THREE.Mesh(krApiG(),api);m.position.set(x,y,z+1);m.userData.q=q;m.frustumCulled=false;m.renderOrder=6;g.add(m);const s=ebPijar(0x3f9dff);s.position.set(x,y,z-2);s.scale.setScalar(q*4.4);s.material.opacity=.55;g.add(s);return m});
 const mu=ebPijar(0xbfe6ff);mu.position.set(...KLN.moncong);g.add(mu);const bw=ebPijar(0x2f7dff);bw.position.set(0,-38,60);bw.scale.set(120,46,1);bw.material.opacity=.32;g.add(bw);
 const tam=G=>{G.computeBoundingSphere();const o=new THREE.Mesh(G,M);o.receiveShadow=ebHalus;dekat.add(o)};KLD.L.forEach(tam);K.dekat=dekat;K.garap=ms=>KLD.Q&&KLD.Q.length+(KLD.Q.G?1:0)?krGarap(KLD.Q,ms,G=>{KLD.L.push(G);tam(G)},KLD.S):0;
 // rincian tampil per potong, hanya yang dekat dengan kamera; p = letak kamera di dunia
 K.jarak=p=>{const m=(GFX.g?210:120)*(K.dekatF||1);let n=0;g.updateWorldMatrix(true,false);dekat.children.forEach(o=>{const b=o.geometry.boundingSphere;_kj.copy(b.center).applyMatrix4(g.matrixWorld);o.visible=!p||_kj.distanceTo(p)-b.radius<m;if(o.visible)n++});return n};
 K.bidik=(i,ry,rx)=>{const q=K.meriam[i];q.ry=ry;q.rx=rx};
 K.tick=(dt,t)=>{K.meriam.forEach((q,i)=>{q.m*=Math.pow(.02,dt);_o.position.set(q.x,q.y+.3,q.z);_o.rotation.set(0,q.ry,0);_o.scale.setScalar(1);_o.updateMatrix();A.setMatrixAt(i,_o.matrix);const s=Math.sin(q.ry),c=Math.cos(q.ry),u=3.4-q.m;_o.position.set(q.x+s*u,q.y+2.7,q.z+c*u);_o.rotation.set(q.rx,q.ry,0,'YXZ');_o.updateMatrix();L.setMatrixAt(i,_o.matrix)});A.instanceMatrix.needsUpdate=L.instanceMatrix.needsUpdate=true;rd.forEach((m,i)=>m.rotation.y=t*(.5+i*.17));
  api.uniforms.t.value=t;api.uniforms.o.value=.75*K.mesin;P.forEach(m=>{const q=m.userData.q;m.scale.set(q*.92,q*.92,q*(3.2+K.mesin*1.8+K.melaju*9))});const e=K.isi;mu.visible=e>.01;mu.scale.setScalar(20+e*70+Math.sin(t*30)*3*e);mu.material.opacity=e};
 K.tick(0,0);return K}
