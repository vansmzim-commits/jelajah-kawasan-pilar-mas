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
const KITRUK=[24.2,-33,.12];// mobil pemadam geladak: x, z, arah
// pelat hemat: bagian tipis atau kecil cukup kotak biasa (12 segitiga, bukan 108); tepi miringnya tidak akan terlihat
const plt_=(w,h,d,r=.08,a=1,b=1,m=0)=>Math.min(w,h,d)>(GFX.r?.7:.16)?pelat(w,h,d,r,a,b,m):gget(`plk${w},${h},${d},${a},${b},${m}`,()=>{const g=new THREE.BoxGeometry(w,h,d),p=g.attributes.position;if(a!==1||b!==1||m){for(let i=0;i<p.count;i++){const u=p.getY(i)/h+.5;p.setXYZ(i,p.getX(i)*(1+(a-1)*u),p.getY(i),p.getZ(i)*(1+(b-1)*u)+m*u)}const o=g.toNonIndexed();o.computeVertexNormals();return o}return g});
const kpRoda=(k,x,y,z,r,l,hm)=>{const s=Math.sign(x);k.ta(gget('krod'+(hm?'r':''),()=>bubut(tajam([[0,-.5],[.8,-.5],[.95,-.42],[1,-.25],[1,.25],[.95,.42],[.8,.5],[0,.5]]),hm?12:26)),0x15181c,[x,y,z],[0,0,Math.PI/2],[r,l,r]);k.ta(gget('kvel'+(hm?'r':''),()=>bubut(tajam([[0,.30],[.2,.32],[.26,.12],[.52,.10],[.6,.34],[.66,.36]]),hm?10:22)),0xc9d0d6,[x+s*l*.32,y,z],[0,0,s*-Math.PI/2],[r,l,r]);if(!hm)for(let i=0;i<6;i++){const a=i*1.0472;k.ta(cylG(.03,.03,.05,6),0x5a636c,[x+s*l*.46,y+Math.sin(a)*r*.38,z+Math.cos(a)*r*.38],[0,0,Math.PI/2])}};
// garis bahaya kuning-hitam pada pelat tipis
const kpBahaya=(k,p,w,h,d,n,r)=>{for(let i=0;i<n;i++)k.ta(plt_(w/n*.99,h,d,.01),i%2?0x14181d:0xe9b43a,[p[0]-w/2+(i+.5)*w/n,p[1],p[2]],r)};
function kpTraktor(k,hm){const e=0xe9b43a,g=0x2a323b,h=0x15181c,w=0x9aa7b5;// penarik pesawat
 k.ta(plt_(1.5,.42,3.3,.12),g,[0,.52,0]);k.ta(plt_(1.62,.52,1.35,.16,.93,.9),e,[0,.94,.92]);k.ta(plt_(1.62,.42,1.1,.12),e,[0,.86,-1.05]);k.ta(plt_(1.5,.12,1.05,.04),g,[0,.74,-.1]);
 [-1,1].forEach(s=>{k.ta(plt_(.3,.14,1.05,.06),e,[s*.86,.93,1.05]);k.ta(plt_(.3,.14,1.05,.06),e,[s*.86,.93,-1.05]);kpRoda(k,s*.86,.42,1.05,.42,.32,hm);kpRoda(k,s*.86,.42,-1.05,.42,.32,hm);
  k.ta(cylG(.13,.13,.06,16),h,[s*.55,1,1.6],[Math.PI/2,0,0]);k.ta(cylG(.1,.1,.03,16),0xfff3cf,[s*.55,1,1.635],[Math.PI/2,0,0],1,{g:.9});k.ta(plt_(.2,.1,.04,.02),0xff3b30,[s*.6,.92,-1.62],[0,0,0],1,{g:.8});
  k.ta(cylG(.035,.035,1.15,8),h,[s*.68,1.55,-.55]);k.ta(plt_(.46,.16,.5,.06),g,[s*.36,.98,-.42]);k.ta(plt_(.46,.5,.12,.05),g,[s*.36,1.28,-.68],[-.12,0,0])});
 k.ta(plt_(1.44,.05,.05,.02),h,[0,2.12,-.55]);k.ta(cylG(.09,.11,.14,14),0xffa52e,[0,2.22,-.55],[0,0,0],1,{g:1});k.ta(plt_(1.4,.3,.12,.04),g,[0,1.12,.28],[-.35,0,0]);k.ta(TRS(.17,.022,8,20),h,[-.36,1.32,.1],[-.9,0,0]);k.ta(cylG(.025,.025,.3,6),h,[-.36,1.22,.2],[.7,0,0]);
 kpBahaya(k,[0,.6,1.68],1.5,.2,.06,9);kpBahaya(k,[0,.6,-1.68],1.5,.2,.06,9);if(!hm){for(let i=0;i<5;i++)k.ta(plt_(.9,.03,.05,.01),h,[0,1.21,.62+i*.13]);[-.5,.5].forEach(x=>k.ta(plt_(.24,.03,.09,.01),w,[x,1.21,1.3]));k.ta(plt_(.5,.3,.3,.05),0xc92a2a,[0,1.2,-1.2]);k.ta(cylG(.06,.06,.2,10),w,[.12,1.4,-1.2]);[-1,1].forEach(s=>k.ta(plt_(.02,.14,.7,.01),0x14181d,[s*.815,.98,.85]))}
 k.ta(cylG(.06,.06,1,8),h,[0,.45,-2.05],[Math.PI/2,0,0])}
function kpGerobak(g,hm){const h=0x15181c,w=0x9aa7b5;// gerobak dengan tiga rudal
 g.ta(plt_(1.5,.14,2.9,.04),0x55616f,[0,.6,0]);[-1,1].forEach(s=>{g.ta(plt_(.08,.2,2.9,.02),0xe9b43a,[s*.75,.64,0]);[-.95,.95].forEach(z=>kpRoda(g,s*.72,.3,z,.3,.24,hm))});[-1,.8].forEach(z=>g.ta(plt_(1.42,.18,.16,.04),h,[0,.74,z]));
 [-.45,0,.45].forEach(X=>{g.ta(cylG(.17,.17,2.3,hm?10:18),0xeef1f4,[X,.95,-.12],[Math.PI/2,0,0]);g.ta(gget('kruj',()=>bubut([[.17,0],[.16,.18],[.11,.4],[.04,.56],[0,.6]],18)),0x39434e,[X,.95,1.03],[Math.PI/2,0,0]);[.55,-.7].forEach((z,i)=>g.ta(cylG(.174,.174,.1,hm?10:18),i?0xe9b43a:0xc92a2a,[X,.95,z],[Math.PI/2,0,0]));g.ta(cylG(.1,.13,.1,12),h,[X,.95,-1.3],[Math.PI/2,0,0]);
  if(!hm)for(let i=0;i<4;i++)for(const[z,l]of[[-1.05,.34],[.75,.24]])g.ta(plt_(.02,.2,l,.005),0xb9c2ca,[X+Math.sin(i*1.571+.785)*.23,.95+Math.cos(i*1.571+.785)*.23,z],[0,0,-(i*1.571+.785)])});[-.55,.4].forEach(z=>g.ta(plt_(1.35,.03,.09,.01),h,[0,1.125,z]))}
function kpTruk(R,hm){const m=0xc92a2a,e=0xe9b43a,h=0x15181c,w=0x9aa7b5,p=0xeef1f4;R.di([KITRUK[0],20,KITRUK[1]],[0,KITRUK[2],0],1,k=>{// pemadam geladak dengan meriam air
 k.ta(plt_(2.3,.5,6.6,.12),0x2a323b,[0,.8,0]);k.ta(plt_(2.5,1.25,1.9,.22,.94,.86),m,[0,1.65,2.15]);k.ta(plt_(2.36,.72,1.5,.1,.94,.9),0x101c28,[0,2.25,2.15]);k.ta(plt_(2.2,.12,1.4,.06),p,[0,2.66,2.1]);k.ta(plt_(2.5,1.7,3.9,.14),m,[0,1.9,-1.05]);k.ta(plt_(2.54,.2,3.92,.04),p,[0,1.65,-1.05]);k.ta(plt_(2.54,.07,3.92,.02),e,[0,1.48,-1.05]);
 [-1,1].forEach(s=>{[2.05,-.5,-2.1].forEach(z=>{kpRoda(k,s*1.08,.58,z,.58,.42,hm);k.ta(plt_(.16,.16,1.35,.05),h,[s*1.2,1.22,z])});for(let i=0;i<3;i++){k.ta(plt_(.05,.62,1.1,.03),w,[s*1.26,2.24,-2.3+i*1.22]);if(!hm)for(let j=0;j<5;j++)k.ta(plt_(.06,.03,1.02,.01),0x5d6872,[s*1.275,2+j*.12,-2.3+i*1.22])}
  k.ta(cylG(.16,.16,.06,18),0xfff3cf,[s*.85,1.4,3.2],[Math.PI/2,0,0],1,{g:.9});k.ta(plt_(.3,.12,.05,.02),0xff3b30,[s*.95,1.35,-3.02],[0,0,0],1,{g:.8});k.ta(plt_(.1,.34,.24,.04),h,[s*1.42,2.3,2.75]);k.ta(cylG(.03,.03,3.6,6),w,[s*1.05,2.95,-1.05],[Math.PI/2,0,0]);k.ta(cylG(.12,.14,.16,14),i=>[.16,.5,1],[s*.7,2.8,2.1],[0,0,0],1,{g:1})});
 k.ta(plt_(1.1,.14,.3,.05),h,[0,2.78,2.1]);k.ta(cylG(.26,.32,.4,18),h,[0,2.95,-.1]);k.ta(cylG(.13,.17,1.5,14),w,[0,3.25,.5],[Math.PI/2-.25,0,0]);k.ta(cylG(.19,.16,.25,14),m,[0,3.45,1.28],[Math.PI/2-.25,0,0]);k.ta(TRS(.42,.1,8,22),h,[0,2.95,-1.9],[Math.PI/2,0,0]);k.ta(TRS(.42,.1,8,22),0xe9b43a,[0,3.1,-1.9],[Math.PI/2,0,0]);kpBahaya(k,[0,.95,3.36],2.3,.3,.08,11);kpBahaya(k,[0,.95,-3.34],2.3,.3,.08,11);k.ta(plt_(1.5,.36,.06,.03),h,[0,1.5,3.15])})}
/* benda kecil: peti, pos pemadam, tiang selang, ganjal, tabung */
function kpAlat(R,hm){const h=0x15181c,w=0x9aa7b5,m=0xc92a2a,e=0xe9b43a;
 [[-20,40],[-22.6,41],[-20.4,42.8],[22,46],[24.4,46.4]].forEach(([x,q],i)=>R.di([x,20,q],[0,i*.4,0],1,k=>{const c=i%2?0x66734a:0x3d6684,d=i%2?0x4c5738:0x2d4c63;[-.7,.7].forEach(z=>k.ta(plt_(2,.16,.22,.04),h,[0,.1,z]));k.ta(plt_(2,1.35,2,.06),c,[0,.88,0]);[-1,1].forEach(a=>[-1,1].forEach(b=>{k.ta(plt_(.16,1.42,.16,.03),d,[a*.97,.88,b*.97]);[.24,1.52].forEach(y=>k.ta(plt_(.22,.18,.22,.04),w,[a*.97,y,b*.97]))}));k.ta(plt_(2.12,.12,2.12,.03),d,[0,1.6,0]);k.ta(plt_(2.06,.1,2.06,.02),e,[0,1.28,0]);
  if(!hm)[0,1,2,3].forEach(a=>k.di([0,0,0],[0,a*Math.PI/2,0],1,q=>{[-.45,0,.45].forEach(X=>q.ta(plt_(.09,1,.07,.02),d,[X,.8,1.01]));q.ta(plt_(.3,.12,.07,.02),w,[0,1.42,1.03]);q.ta(plt_(.42,.3,.03,.01),0xe8ecef,[.62,.62,1.02]);q.ta(plt_(.3,.03,.035,.005),h,[.62,.67,1.03]);q.ta(plt_(.2,.03,.035,.005),h,[.62,.58,1.03])}))}));
 // pos pemadam dan gulungan selang di pinggir geladak
 [[31.6,62,1],[-31.6,62,-1],[-46.3,6,-1],[-46.3,-14,-1],[32.6,-82,1],[-32.6,-82,-1],[25.6,130,1],[-25.6,130,-1]].forEach(([x,q,s])=>R.di([x,20,q],[0,s*-Math.PI/2,0],1,k=>{k.ta(plt_(1.5,1.3,.55,.07),m,[0,.8,0]);k.ta(plt_(1.6,.12,.65,.03),h,[0,.12,0]);k.ta(plt_(1.6,.1,.65,.03),h,[0,1.48,0]);k.ta(TRS(.36,.07,8,hm?14:24),0xe8dcc0,[-.28,.85,.3]);k.ta(TRS(.22,.07,8,hm?14:24),0xe8dcc0,[-.28,.85,.32]);k.ta(cylG(.09,.09,.12,12),w,[-.28,.85,.33],[Math.PI/2,0,0]);k.ta(cylG(.1,.1,.62,14),0xe03a32,[.36,.82,.36]);k.ta(cylG(.05,.07,.12,10),h,[.36,1.19,.36]);k.ta(plt_(.34,.1,.03,.01),0xffffff,[.36,.9,.46]);k.ta(cylG(.05,.05,.9,8),w,[.62,1.9,0]);k.ta(sphG(.11,12,8),0xff5a4a,[.62,2.4,0],[0,0,0],1,{g:1})}));
 // ganjal roda dan kabel daya di bawah pesawat
 KIB.jet.forEach(([x,z,r])=>R.di([x,20,z],[0,r,0],1,k=>{[-1,1].forEach(s=>[-1,1].forEach(b=>k.ta(plt_(.42,.2,.18,.03,1,.5),e,[s*1.3,.1,-1.4+b*.36])));if(!hm){k.ta(plt_(1.1,.8,1.5,.1),0x55616f,[3.6,.62,3.2]);k.ta(plt_(1.14,.1,1.54,.03),e,[3.6,.9,3.2]);[-1,1].forEach(a=>[-1,1].forEach(b=>k.ta(cylG(.18,.18,.12,12),h,[3.6+a*.5,.18,3.2+b*.5],[0,0,Math.PI/2])));k.ta(plt_(.5,.25,.04,.02),0x3fc7ff,[3.6,.7,2.43],[0,0,0],1,{g:.5});k.ta(tabung([[3.1,.5,3],[2.3,.06,2.6],[1.3,.06,2.9],[.5,.5,2.6],[.3,1.3,2.4]].map(p=>[...p,.045]),18,6),h)}}))}
// perincian menara: bingkai jendela, pintu baja, tangga luar, pelampung, kipas, lampu
function kpMenaraRinci(k,hm){const[a,b,c,e,l,w]=KIW,h=0x15181c;
 for(const[y,W]of[[3.2,14.86],[6.1,14.52]])for(let i=0;i<8;i++){const z=-15.4+i*4.4;if(Math.abs(z)<2.6&&y<4)continue;k.ta(plt_(W,1.3,2.5,.12),b,[0,y,z]);k.ta(plt_(W+.16,.92,2.1,.06),0xffdf9e,[0,y,z],[0,0,0],1,{g:.7});if(!hm){[-.35,.35].forEach(q=>k.ta(plt_(W+.24,.92,.07,.02),b,[0,y,z+q]));k.ta(plt_(W+.6,.1,2.6,.03),w,[0,y+.72,z])}}
 for(let i=0;i<6;i++){const z=-11+i*4.4;k.ta(plt_(13.24,1.4,2.7,.12),b,[0,12.8,z]);k.ta(plt_(13.4,1,2.3,.06),0xffdf9e,[0,12.8,z],[0,0,0],1,{g:.7});if(!hm){k.ta(plt_(13.48,1,.07,.02),b,[0,12.8,z]);k.ta(plt_(13.7,.1,2.8,.03),w,[0,13.56,z])}}
 k.ta(plt_(15.36,.7,40.4,.1),0x2c3540,[0,.35,0]);k.ta(plt_(15.4,.12,40.44,.03),e,[0,.78,0]);
 for(let i=0;i<9;i++){const z=-17.6+i*4.4;if(Math.abs(z)<1)continue;k.ta(plt_(14.92,7.7,.32,.08,.955),0x6b7886,[0,4.75,z])}for(let i=0;i<7;i++)k.ta(plt_(13.1,6,.3,.08,.93),0x8593a0,[0,12.2,-13.2+i*4.4]);
 [-1,1].forEach(s=>{// pipa mendatar, kotak kabel, pelampung, lampu
  k.ta(cylG(.09,.09,36,8),w,[s*7.42,7.75,0],[Math.PI/2,0,0]);k.ta(cylG(.09,.09,36,8),0xc92a2a,[s*7.46,7.5,0],[Math.PI/2,0,0]);[-17.6,-8.8,8.8].forEach(z=>{k.ta(plt_(.5,.3,.5,.06),h,[s*7.75,8.05,z]);k.ta(plt_(.4,.05,.4,.02),0xfff3cf,[s*7.75,7.88,z],[0,0,0],1,{g:.9})});
  [-13.2,-6.6].forEach(z=>{k.ta(TRS(.42,.12,10,hm?14:26),(x,y)=>Math.abs(Math.sin(Math.atan2(y,x)*2))>.86?[.95,.95,.95]:[.93,.34,.1],[s*7.62,1.75,z],[0,Math.PI/2,0]);k.ta(plt_(.12,.3,.3,.04),h,[s*7.52,1.95,z])});
  k.ta(plt_(.7,1.3,1,.08),0xc92a2a,[s*7.62,1.5,-10.2]);k.ta(plt_(.74,.5,.5,.04),0xeef1f4,[s*7.64,1.7,-10.2]);k.ta(plt_(.8,1.5,1.7,.1),w,[s*7.6,1.55,6.6]);if(!hm)for(let i=0;i<7;i++)k.ta(plt_(.84,.06,1.5,.01),0x4c5762,[s*7.62,1+i*.17,6.6]);
  // kipas hisap bundar di lantai atas
  [-12,12.6].forEach(z=>{if(z>0&&s<0)return;k.ta(cylG(.9,.95,.3,hm?14:26),b,[s*6.72,10.9,z],[0,0,Math.PI/2]);k.ta(cylG(.76,.76,.34,hm?14:26),h,[s*6.74,10.9,z],[0,0,Math.PI/2]);for(let i=0;i<(hm?3:6);i++)k.ta(plt_(.06,1.44,.06,.02),w,[s*6.93,10.9,z],[i*Math.PI/(hm?3:6),0,0])})});
 // pintu baja geser dengan bingkai, lampu, jendela, dan panel kunci
 k.ta(plt_(.9,4.1,4,.16),b,[-7.35,2.05,0]);[-1.75,1.75].forEach(z=>{k.ta(plt_(.98,3.9,.26,.05),0x39434e,[-7.4,1.95,z]);k.ta(plt_(1.02,3,.07,.02),l,[-7.42,1.9,z*.93],[0,0,0],1,{g:1})});k.ta(plt_(1,.34,3.8,.06),0x39434e,[-7.4,3.85,0]);k.ta(plt_(.8,.09,2.4,.03),0xfff3cf,[-7.5,3.66,0],[0,0,0],1,{g:1});
 [-1,1].forEach(s=>{k.ta(plt_(.86,3.3,1.42,.05),0x55616f,[-7.4,1.72,s*.73]);k.ta(plt_(.94,.9,.62,.05),h,[-7.4,2.55,s*.73]);k.ta(plt_(.98,.72,.46,.04),0xffdf9e,[-7.4,2.55,s*.73],[0,0,0],1,{g:.7});k.ta(plt_(.93,.9,1.1,.05),0x6b7886,[-7.4,1.15,s*.73]);k.ta(plt_(1,.5,.07,.02),0xe8ecef,[-7.42,1.75,s*.16]);k.di([-7.88,.32,s*.73],[0,-Math.PI/2,0],1,q=>kpBahaya(q,[0,0,0],1.36,.24,.05,hm?5:9))});
 k.ta(plt_(.2,.5,.34,.04),h,[-7.86,1.7,2.3]);k.ta(plt_(.22,.22,.24,.02),0x4fe3a0,[-7.88,1.8,2.3],[0,0,0],1,{g:.9});k.ta(plt_(1.9,.16,4.6,.04),0x2c3540,[-8.3,.1,0]);k.ta(plt_(2,.24,4.5,.07),e,[-8.35,4.25,0]);k.ta(plt_(1.8,.1,4.2,.03),h,[-8.3,4.1,0]);[-1.6,0,1.6].forEach(z=>k.ta(cylG(.16,.16,.08,14),0xfff3cf,[-8.4,4.04,z],[0,0,0],1,{g:1}));
 // tangga luar menuju balkon
 {const n=hm?9:18,z0=8.6,z1=16.6;[-7.75,-8.65].forEach(X=>{k.ta(plt_(.09,.32,Math.hypot(z1-z0,8.9)+.2,.03),b,[X,4.55,(z0+z1)/2],[-Math.atan2(8.9,z1-z0),0,0]);k.ta(cylG(.04,.04,Math.hypot(z1-z0,8.9),8),e,[X-.02,5.6,(z0+z1)/2],[Math.PI/2-Math.atan2(8.9,z1-z0),0,0]);for(let i=0;i<=5;i++)k.ta(cylG(.03,.03,1.1,6),e,[X-.02,5.05-4.45+i*1.78,z0+(z1-z0)*i/5])});for(let i=0;i<n;i++)k.ta(plt_(.86,.06,.34,.02),0x55616f,[-8.2,.35+i*(8.7/n),z0+.1+(z1-z0)*i/n])}
}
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
 KIKERETA.forEach(([x,q,h])=>R.di([x,20,q],[0,h,0],1,k=>{kpTraktor(k,hm);k.di([0,0,-3.9],null,1,g=>kpGerobak(g,hm))}));kpTruk(R,hm);kpAlat(R,hm);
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
  [-1,1].forEach(s=>[-34,-19,-4,11].forEach(q=>R.ta(pelat(2.2,16,1.6,.2,.6),b,[s*37,11,q],[0,0,s*-.9])))}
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
 [[-17,9,4.6],[0,10.5,5.4],[17,9,4.6],[-9,1.6,3.2],[9,1.6,3.2]].forEach(([x,y,r])=>{const sg=GFX.r?16:32;
  // corong berdinding tebal: sisi luar, bibir, lalu dinding dalam yang menyempit ke ruang bakar
  R.ta(bubut([[r*1.02,-4.6],[r,-3],[r*1.07,1.6],[r*1.16,4.2],[r*1.16,4.7],[r*1.07,4.75],[r*.98,1.6],[r*.84,-1.6]],sg),(X,Y,Z)=>Y>4.1?[.62,.67,.72]:Math.hypot(X,Z)<r*.99-.02&&Y>-2.5?[.13,.14,.16]:[.3,.35,.41],[x,y,-149],[-Math.PI/2,0,0]);
  [-1.4,2.4].forEach(o=>R.ta(TRS(r*(1.03+(o+1.4)*.018),.2,6,sg),c,[x,y,-149-o]));if(!GFX.r)for(let i=0;i<10;i++){const A=i*.6283;R.ta(plt_(.34,.5,5.4,.05),a,[x+Math.sin(A)*r*1.07,y+Math.cos(A)*r*1.07,-149.4],[0,0,-A])}
  R.ta(cylG(r*.9,r*.9,.4,sg),c,[x,y,-147.6],[Math.PI/2,0,0]);R.ta(TRS(r*.62,.3,6,sg),0xff9a48,[x,y,-147.9],[0,0,0],1,{g:.5});R.ta(cylG(r*.4,r*.4,.3,20),0xffc890,[x,y,-147.9],[Math.PI/2,0,0],1,{g:.5})});
 /* == geladak buritan: menutup lambung di belakang landasan, tempat tali tambat == */
 {const zb=-146,zd=-135,lb=q=>kpLebar(q,17);R.ta(kpKulit((u,v)=>{const q=zb+(zd-zb)*v;return[(u*2-1)*lb(q),17,q]},8,2,[0,5,0]),[.2,.23,.27]);
  R.ta(pelat(lb(zb)*2+.5,.8,.6,.1),e,[0,16.9,zb-.05]);
  const n=GFX.r?8:14,W=lb(zb)-.5;for(let i=0;i<=n;i++)R.ta(cylG(.06,.06,1.2,5),w,[-W+2*W*i/n,17.7,zb+.3]);[17.75,18.3].forEach(y=>R.ta(plt_(W*2,.07,.07,.01),w,[0,y,zb+.3]));
  [-20,-7,7,20].forEach(X=>{R.ta(plt_(2.6,.25,1,.05),c,[X,17.15,-142]);[-.8,.8].forEach(o=>{R.ta(cylG(.28,.32,.9,10),b,[X+o,17.6,-142]);R.ta(cylG(.4,.4,.14,10),b,[X+o,18.05,-142])})});
  [-13,13].forEach(X=>{R.ta(cylG(.75,.75,1.8,14),e,[X,18,-141.4],[0,0,Math.PI/2]);[-1,1].forEach(o=>R.ta(plt_(.25,1.9,1.6,.05),b,[X+o,17.9,-141.4]))})}
 [-1,1].forEach(s=>{R.ta(pelat(30,1.4,20,.4,1,.6),b,[s*38,9,-134],[0,s*.35,s*-.06]);R.ta(pelat(1.4,17,16,.4,1,.55),b,[s*50,13,-139],[-.28,0,s*-.22]);R.ta(pelat(1.6,2,13,.3),e,[s*51.4,21.2,-141.6],[-.28,0,s*-.22])});
 /* == menara komando bertingkat == */
 {const[x,q]=KIB.menara;R.di([x,20,q],null,1,k=>{k.ta(pelat(15,9,40,.6,.94,.94),a,[0,4.5,0]);k.ta(pelat(15.3,1,40.3,.2),e,[0,8.6,0]);k.ta(pelat(13.4,7,30,.5,.92,.92),w,[0,12.4,0]);
   kpMenaraRinci(k,!!GFX.r);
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
 kpRinci(R);return R.jadi()});

/* ---------- permukaan landasan ---------- */
// Garis cat disimpan sebagai topeng (R putih, G emas, B merah) lalu ditajamkan di shader, jadi tetap tegas dari dekat walau teksturnya kecil.
// Tekstur kedua: R bayangan di kaki benda, G jejak ban, B oli dan hangus.
function kpGeladak(){const sh=new THREE.Shape(),P=KIB.tepi;P.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));const g=new THREE.ShapeGeometry(sh);g.rotateX(-Math.PI/2);
 const H=kiDH(),W=H*104/288|0,t=cv(W,H,(c,w,h)=>{const k=h/288,X=x=>(x+52)*k,Y=z=>h-(z+144)*k,pt='#f00',kn='#0f0',mr='#00f',no='#000';c.fillStyle=no;c.fillRect(0,0,w,h);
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
   c.fillStyle=kn;KIB.meriam.forEach(([x,z],i)=>tulis('M'+(i+1),x+(Math.abs(x)>30?-Math.sign(x)*10.6:0),z+(Math.abs(x)>30?0:z>0?-11.2:11.2),2.4,z<0&&Math.abs(x)<30?Math.PI:0));
   // tepi cat dilembutkan 1,5 texel; shader menajamkannya lagi mengikuti ukuran layar
   const S=document.createElement('canvas');S.width=w;S.height=h;S.getContext('2d').drawImage(c.canvas,0,0);let n=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){c.globalAlpha=1/++n;c.drawImage(S,i*1.3,j*1.3)}c.globalAlpha=1;S.width=S.height=0});t.anisotropy=GFX.g?16:8;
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
const kpJet=()=>gget('kpJet2'+(GFX.r?'r':''),()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW,hm=!!GFX.r,n=hm?12:26,h=0x15181c,A=0x8b98a6,B=0x5f6c7a;
 // badan: moncong runcing, perut rata, punggung menyatu ke sayap
 R.ta(bubut([[0,-5.6],[.78,-5.5],[.98,-4.2],[1.08,-2],[1.12,0],[1.05,2],[.86,3.9],[.58,5.8],[.27,7.4],[.07,8.35],[0,8.4]],n),(x,y,z)=>y>6.5?[.17,.2,.24]:y>6.3?[.9,.7,.24]:z>.35?[.5,.56,.62]:[.64,.7,.76],[0,1.95,0],[Math.PI/2,0,0],[1.12,1,.8]);
 // kanopi kaca berbingkai dan kursi
 R.ta(sphG(1,hm?14:28,hm?8:16),0x0c1c2c,[0,2.62,3.35],[.05,0,0],[.6,.62,1.75]);[2.55,3.7].forEach(z=>R.ta(gget('kbkan'+n,()=>new THREE.TorusGeometry(1,.045,6,n,Math.PI)),B,[0,2.62,z],[0,0,0],[z>3?.595:.55,z>3?.625:.57,1]));R.ta(plt_(.5,.3,2.9,.12,.6,.8),A,[0,2.72,.35]);
 [-1,1].forEach(s=>{const sayap=(P,t,k,y=0)=>{const q=new THREE.Shape();P.forEach(([x,z],i)=>i?q.lineTo(x*s,-z):q.moveTo(x*s,-z));const g=new THREE.ExtrudeGeometry(q,hm?{depth:t,bevelEnabled:false}:{depth:t*.4,bevelEnabled:true,bevelThickness:t*.3,bevelSize:.07,bevelSegments:2});g.rotateX(-Math.PI/2);R.ta(g,k,[0,1.75+y,0])};
  sayap([[.7,4.6],[1.35,3],[1.9,1.6],[5.7,-2.5],[5.7,-3.7],[1.2,-3.6],[.7,-3.6]],.17,A);sayap([[4.7,-1.5],[5.72,-2.55],[5.72,-3.72],[4.7,-3.68]],.21,e,-.015);sayap([[.7,-3.9],[3.1,-5.8],[3.1,-6.7],[.7,-6.2]],.13,B);
  if(!hm){sayap([[1.4,-2.85],[4.5,-2.95],[4.5,-3.05],[1.4,-2.95]],.19,h,-.01);[2.4,3.5].forEach(x=>R.ta(plt_(.2,.16,1.1,.05),b,[s*x,1.98,-3.1]))}
  // sirip tegak miring dengan garis emas dan lampu
  R.di([s*1.12,2.1,-4.7],[0,0,s*-.36],1,k=>{k.ta(gget('kbsir',()=>{const q=new THREE.Shape();[[1.5,0],[-1.5,0],[-2.1,2.6],[-1,2.6]].forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));const g=new THREE.ExtrudeGeometry(q,{depth:.05,bevelEnabled:true,bevelThickness:.035,bevelSize:.05,bevelSegments:1});g.translate(0,0,-.025);g.rotateY(-Math.PI/2);return g}),A);k.ta(plt_(.15,.34,1.16,.03),e,[0,2.3,-1.46]);k.ta(plt_(.15,.1,1.3,.03),h,[0,2,-1.36]);k.ta(sphG(.07,8,6),s>0?0x4dff8a:0xff4a4a,[0,2.6,-1.6],[0,0,0],1,{g:1})});
  // lubang udara, mesin bersirip, cincin api
  R.ta(plt_(1,1,4.9,.16),B,[s*1.18,1.62,-.2]);R.ta(plt_(.82,.8,.1,.1),h,[s*1.18,1.62,2.28]);R.ta(plt_(1.08,1.08,.14,.12),e,[s*1.18,1.62,2.1]);R.ta(plt_(.06,.95,.9,.02),A,[s*.68,1.66,2.35]);
  R.ta(gget('kbnos'+n,()=>bubut(tajam([[.44,-.2],[.52,.1],[.6,.6],[.6,1.1],[.55,1.5]]),n)),0x2f363e,[s*.62,1.85,-5.35-.6],[Math.PI/2,0,0]);if(!hm)for(let i=0;i<14;i++){const q=i/14*6.283;R.ta(plt_(.13,.03,.8,.01),0x59636d,[s*.62+Math.sin(q)*.545,1.85+Math.cos(q)*.545,-5.75],[0,0,-q])}R.ta(cylG(.42,.42,.1,n),h,[s*.62,1.85,-6.05],[Math.PI/2,0,0]);R.ta(TRS(.3,.05,6,n),0xffa858,[s*.62,1.85,-6.12],[0,0,0],1,{g:1});
  // rudal di gantungan sayap
  [[2.7,-.9],[4,-1.9]].forEach(([x,z],i)=>{R.ta(plt_(.1,.26,.9,.03),b,[s*x,1.6,z]);R.ta(cylG(.11,.11,2.3,hm?8:14),0xeef1f4,[s*x,1.38,z],[Math.PI/2,0,0]);R.ta(coneG(.11,.36,hm?8:14),0xc92a2a,[s*x,1.38,z+1.33],[Math.PI/2,0,0]);if(!hm)[0,1,2,3].forEach(q=>R.ta(plt_(.02,.2,.3,.005),0xaab4bd,[s*x+Math.sin(q*1.571+.785)*.16,1.38+Math.cos(q*1.571+.785)*.16,z-.95],[0,0,-(q*1.571+.785)]))});R.ta(cylG(.08,.08,2.4,8),0xeef1f4,[s*5.78,1.82,-2.9],[Math.PI/2,0,0]);
  // roda pendaratan
  R.ta(cylG(.08,.08,1.15,8),0xdfe5ea,[s*1.3,.95,-1.4]);R.ta(cylG(.05,.05,.95,6),w,[s*1.3,1,-1.05],[.65,0,0]);kpRoda(R,s*1.42,.34,-1.4,.34,.24,hm);R.ta(plt_(.05,.7,.9,.02),0xeef1f4,[s*1.72,1.02,-1.4],[0,0,s*.2]);R.ta(plt_(.03,.12,.5,.01),0xd7262e,[s*1.06,2.05,-3.4])});
 R.ta(cylG(.07,.07,1.1,8),0xdfe5ea,[0,.95,4.4]);[-1,1].forEach(s=>kpRoda(R,s*.15,.28,4.4,.28,.16,hm));R.ta(cylG(.1,.1,.06,14),0xfff3cf,[0,1.05,4.52],[Math.PI/2,0,0],1,{g:.9});R.ta(cylG(.02,.03,1,6),w,[0,1.95,8.8],[Math.PI/2,0,0]);
 // tangga kokpit
 if(!hm)R.di([-1.25,0,3.6],[0,0,-.16],1,k=>{[-.22,.22].forEach(z=>k.ta(cylG(.03,.03,2.4,6),e,[0,1.2,z]));for(let i=0;i<6;i++)k.ta(cylG(.025,.025,.44,6),e,[0,.3+i*.38,0],[Math.PI/2,0,0])});return R.jadi()});

/* ---------- tulisan di lambung dan menara: satu tekstur, satu mesh ---------- */
// potongan kiri tekstur 'NUSANTARA' (u 0-.8), kanan '01' (u .8-1)
function kpTulisan(){const t=cv(GFX.r?1024:2048,GFX.r?128:256,(c,w,h)=>{const k=h/256;c.clearRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';const T=(s,x,b,W)=>{c.font=`900 ${b*k}px Nunito,Arial,sans-serif`;c.fillStyle='rgba(10,16,24,.75)';c.fillText(s,x*k+7*k,140*k,W*k);c.fillStyle='#e9eef2';c.fillText(s,x*k,133*k,W*k)};T('NUSANTARA',815,226,1580);T('01',1840,236,380);
   c.globalCompositeOperation='destination-out';const r=ACAK(9);for(let i=0;i<420;i++){c.fillStyle=`rgba(0,0,0,${.1+r()*.35})`;const x=r()*w,y=r()*h;c.fillRect(x,y,(1+r()*3)*k,(2+r()*r()*34)*k)}});t.anisotropy=8;
 const P=[],U=[],I=[],muka=(f,n,m,u0,u1)=>{const o=P.length/3;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){P.push(...f(i/n,j/m));U.push(u0+(u1-u0)*i/n,j/m)}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=o+i*(m+1)+j;I.push(a,a+m+1,a+1,a+1,a+m+1,a+m+2)}};
 // lambung kiri dan kanan, huruf 4,6 m, mengikuti lengkung badan
 [-1,1].forEach(s=>{muka((u,v)=>{const y=3.4+4.9*v,q=s>0?59-u*33:26+u*33;return[s*(kpLebar(q,y)+.16),y,q]},16,2,0,.8);muka((u,v)=>{const y=2.4+5.2*v,q=s>0?107-u*8.5:98.5+u*8.5;return[s*(kpLebar(q,y)+.18),y,q]},8,3,.8,1)});
 const[x,q]=KIB.menara;// '01' di muka depan dan belakang menara
 muka((u,v)=>{const y=2.2+5*v;return[x-4.2+u*8.4,20+y,q+20.06-1.2*y/9]},1,1,.8,1);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
 const M=new THREE.MeshPhongMaterial({map:t,emissive:0x2c3036,transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,shininess:30,specular:0x222222});M.onBeforeCompile=aNetral;const m=new THREE.Mesh(g,M);m.receiveShadow=!GFX.r;return m}
