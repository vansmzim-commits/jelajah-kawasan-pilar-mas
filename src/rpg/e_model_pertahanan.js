/* =====================================================================
   MODEL PERTAHANAN KOLONI v2.48 — meriam penjaga, baterai rudal, Meriam Surya Agung,
   kapal induk Nox, pesawat tempur Nox, kapsul pendarat, dan sarang di koloni alien.
   Semua dikembalikan sebagai geometri (bukan Mesh) supaya bisa digambar bersama
   lewat InstancedMesh. Dipakai oleh hz_zzzzzz_zzserang.js.
   Warna: putih-biru tua-emas dan cahaya biru = manusia; ungu gelap dan merah muda = Nox.
   ===================================================================== */
const PTB=[0xeef3f8,0x1c3a6e,0xf2b233,0x2a3342,0x5ff4ff],PTN=[0x37245e,0x1d1436,0x7a3fd0,0xff4fb8,0x7dffb2];
// ringan: bentuk diringkas untuk mode Ringan
const ptGeo=(k,f,s=.09)=>gget('pt:'+k+(GFX.r?'r':''),()=>{const R=new Rakit();f(R);const g=R.jadi();return GFX.r?ringkas(g,s):g});
const PTBH=(()=>{let a,b;return{get m(){return a||(a=kulit({pola:'panel',sk:.5,tb:.006,ku:.16,sh:110,sp:0x9a9a9a,rim:.18}))},get n(){return b||(b=kulit({pola:'panel',sk:.32,tb:.01,ku:.42,sh:120,sp:0xb0a0d0,rim:.55}))}}})();
const ptSegi=(r1,r2,h,n=8)=>gget(`sg${r1},${r2},${h},${n}`,()=>{const g=new THREE.CylinderGeometry(r1,r2,h,n).toNonIndexed();g.computeVertexNormals();return g});

/* ---------- meriam penjaga: kaki (diam), menara (berputar), laras (mengangguk) ---------- */
const ptKaki=()=>ptGeo('kaki',R=>{const[a,b,c,d,l]=PTB;R.ta(ptSegi(2.5,2.9,.7),d,[0,.35,0]);R.ta(ptSegi(2.15,2.5,.5),a,[0,.9,0]);R.ta(TRS(2.32,.09,8,32),l,[0,.72,0],[Math.PI/2,0,0],1,{g:1});
 for(let i=0;i<4;i++)R.di([0,0,0],[0,i*Math.PI/2+.785,0],1,q=>{q.ta(pelat(.9,.6,1.7,.12,.8,.9),b,[0,.42,2.6]);q.ta(pelat(.5,.12,.9,.04),c,[0,.76,2.6]);q.ta(cylG(.2,.26,.5,10),d,[0,.2,3.2])});
 R.ta(cylG(1.0,1.35,4.4,20),d,[0,3.1,0]);[1.9,2.9,3.9].forEach(y=>R.ta(TRS(1.18-(y-1.9)*.06,.1,8,28),y===2.9?l:a,[0,y,0],[Math.PI/2,0,0],1,{g:y===2.9?1:0}));for(let i=0;i<4;i++){const q=i*1.571;R.ta(cylG(.13,.13,3.8,8),a,[Math.sin(q)*1.35,3.1,Math.cos(q)*1.35])}
 R.ta(ptSegi(1.75,1.35,.7,12),b,[0,5.5,0]);R.ta(TRS(1.62,.07,8,32),c,[0,5.86,0],[Math.PI/2,0,0])});
const ptMenara=()=>ptGeo('menara',R=>{const[a,b,c,d,l]=PTB;R.ta(cylG(1.45,1.55,.5,20),d,[0,.1,0]);R.ta(pelat(2.3,1.5,2.7,.3,.82,.8),a,[0,1.05,-.25]);R.ta(pelat(1.5,.35,1.9,.1,.8,.85),b,[0,1.95,-.3]);R.ta(pelat(.8,.12,1.2,.04),c,[0,2.18,-.3]);
 [-1,1].forEach(s=>{R.ta(pelat(.5,1.7,2.3,.14,.9,.75),b,[s*1.5,1.05,.1]);R.ta(pelat(.14,.9,1.3,.04,.9,.7),c,[s*1.8,1.1,.15]);R.ta(cylG(.42,.42,.5,16),d,[s*1.22,1.1,.55],[0,0,Math.PI/2]);R.ta(cylG(.16,.16,.72,12),l,[s*1.3,1.1,.55],[0,0,Math.PI/2],1,{g:.9});R.ta(pelat(.3,.22,.9,.05),d,[s*.7,.5,-1.75])});
 R.ta(cylG(.5,.6,1.1,14),d,[0,1.0,-1.85],[Math.PI/2,0,0]);[0,1,2].forEach(i=>R.ta(TRS(.52,.06,6,20),l,[0,1.0,-1.6-i*.26],[0,0,0],1,{g:.85}));R.ta(cylG(.05,.07,1.5,6),a,[-.65,2.8,-.9]);R.ta(sphG(.13,10,8),0xff4a5a,[-.65,3.6,-.9],[0,0,0],1,{g:1});R.ta(sphG(.34,16,10),0x101a2a,[.5,2.3,.35],[0,0,0],[1,.7,1]);R.ta(sphG(.15,12,8),l,[.5,2.34,.6],[0,0,0],1,{g:1})});
const ptLaras=()=>ptGeo('laras',R=>{const[a,b,c,d,l]=PTB;R.ta(pelat(1.7,.7,1.1,.12),d,[0,0,0]);[-1,1].forEach(s=>{R.ta(pelat(.62,.66,1.6,.1,.9),a,[s*.52,0,.7]);R.ta(cylG(.2,.26,3.4,16),d,[s*.52,0,2.7],[Math.PI/2,0,0]);R.ta(cylG(.13,.13,3.7,12),0xaab6c4,[s*.52,0,2.9],[Math.PI/2,0,0]);
  [1.8,2.35,2.9,3.45].forEach((z,i)=>R.ta(TRS(.27-i*.015,.06,6,20),i%2?c:l,[s*.52,0,z],[0,0,0],1,{g:i%2?0:1}));R.ta(cylG(.32,.26,.55,16),b,[s*.52,0,4.45],[Math.PI/2,0,0]);R.ta(cylG(.17,.17,.05,14),l,[s*.52,0,4.74],[Math.PI/2,0,0],1,{g:1})});R.ta(pelat(.3,.3,2.4,.06),b,[0,.36,1.1]);R.ta(sphG(.12,10,8),0xff4a5a,[0,.4,2.35],[0,0,0],1,{g:1})});

/* ---------- baterai rudal: badan berputar dengan delapan tabung ---------- */
const ptRudal=()=>ptGeo('rudal',R=>{const[a,b,c,d,l]=PTB;R.ta(cylG(1.2,1.4,.5,18),d,[0,.1,0]);R.ta(pelat(.9,1.8,1.1,.15),a,[0,1.1,0]);R.di([0,2.7,0],[-.62,0,0],1,q=>[-1,1].forEach(s=>{q.ta(pelat(1.7,1.7,3.1,.16),a,[s*1.25,0,.2]);q.ta(pelat(1.78,.4,1.5,.08),b,[s*1.25,.72,-.2]);q.ta(pelat(.2,1.2,1.8,.05),c,[s*2.14,0,.1]);
  [-.4,.4].forEach(x=>[-.4,.4].forEach(y=>{q.ta(cylG(.31,.31,.12,16),d,[s*1.25+x,y,1.74],[Math.PI/2,0,0]);q.ta(TRS(.31,.04,6,18),l,[s*1.25+x,y,1.8],[0,0,0],1,{g:.8});q.ta(coneG(.2,.5,12),0xe23b3b,[s*1.25+x,y,1.86],[Math.PI/2,0,0])}))}));R.ta(TRS(1.3,.06,8,28),l,[0,.36,0],[Math.PI/2,0,0],1,{g:.9})});

/* ---------- Meriam Surya Agung: satu laras raksasa yang mengarah ke langit ---------- */
const ptAgungKaki=()=>ptGeo('agkaki',R=>{const[a,b,c,d,l]=PTB;R.ta(ptSegi(9,10,1.6,12),d,[0,.8,0]);R.ta(ptSegi(7.6,8.8,1.2,12),a,[0,2.1,0]);[8.2,6.4].forEach((r,i)=>R.ta(TRS(r,.16,8,48),l,[0,1.7+i*1.1,0],[Math.PI/2,0,0],1,{g:1}));for(let i=0;i<6;i++)R.di([0,0,0],[0,i*1.0472,0],1,q=>{q.ta(pelat(2.2,2.6,3.4,.35,.7,.6),b,[0,1.6,8.4]);q.ta(pelat(1,.2,2.2,.06),c,[0,2.98,8.2]);q.ta(cylG(.6,.8,3,12),d,[0,1.5,10.4]);q.ta(cylG(.4,.4,.3,12),l,[0,3.1,10.4],[0,0,0],1,{g:1})});R.ta(ptSegi(5.2,6.2,2.2,12),b,[0,3.7,0]);R.ta(TRS(5.4,.2,8,40),c,[0,4.8,0],[Math.PI/2,0,0])});
const ptAgungBadan=()=>ptGeo('agbadan',R=>{const[a,b,c,d]=PTB;R.ta(cylG(4.6,5,1,24),d,[0,.4,0]);[-1,1].forEach(s=>{R.ta(pelat(1.8,9,6,.5,1,.55),a,[s*4,5,0]);R.ta(pelat(.7,6,3.6,.2,1,.5),b,[s*5.1,4.6,0]);R.ta(cylG(1.7,1.7,1.2,22),c,[s*4.9,7.4,0],[0,0,Math.PI/2]);R.ta(cylG(.9,.9,1.5,18),PTB[4],[s*4.95,7.4,0],[0,0,Math.PI/2],1,{g:.9});R.ta(cylG(.5,.6,5,10),d,[s*3.4,4.2,-3.6],[.35,0,0])})});
const ptAgungLaras=()=>ptGeo('aglaras',R=>{const[a,b,c,d,l]=PTB;R.ta(cylG(2.6,3,6,24),a,[0,0,-1.4],[Math.PI/2,0,0]);R.ta(sphG(2.9,24,14),b,[0,0,-4.4],[0,0,0],[1,1,.7]);R.ta(cylG(1.7,2.3,16,22),d,[0,0,8.6],[Math.PI/2,0,0]);for(let i=0;i<7;i++){const z=2.4+i*2.05,r=2.75-i*.13;R.ta(TRS(r,.34,10,34),i%2?a:b,[0,0,z]);R.ta(TRS(r+.05,.1,8,34),l,[0,0,z+.55],[0,0,0],1,{g:1})}
 for(let i=0;i<3;i++)R.di([0,0,0],[0,0,i*2.094],1,q=>{q.ta(pelat(.9,.7,15,.15,.8),a,[0,2.35,9.4]);q.ta(pelat(.3,.2,12,.05),c,[0,2.8,9]);q.ta(pelat(1.1,3.2,2.6,.2,.5,.6),b,[0,3,17.2],[-.2,0,0])});R.ta(cylG(2.5,1.9,1.6,24),b,[0,0,17.2],[Math.PI/2,0,0]);R.ta(TRS(2.3,.2,8,34),c,[0,0,18]);R.ta(cylG(1.6,1.6,.1,22),l,[0,0,17.9],[Math.PI/2,0,0],1,{g:1})});

/* ---------- kapal induk Nox (jari-jari 10, diperbesar saat dipasang) ---------- */
const ptInduk=()=>ptGeo('induk',R=>{const[a,b,c,m,h]=PTN;R.ta(bubut([[0,3.1],[1.1,3.0],[2.1,2.5],[2.7,1.9],[3.4,1.6],[4.6,1.35],[6.2,.95],[8.2,.5],[9.6,.08],[9.9,-.12],[9.4,-.34],[7.4,-.7],[5.4,-1.0],[4.2,-1.5],[3.0,-1.7],[2.2,-1.5],[0,-1.4]].reverse()/* bubut perlu profil dari bawah ke atas, kalau tidak kulitnya terbalik */,56),(x,y,z)=>{const r=Math.hypot(x,z),k=.5+.5*Math.sin(Math.atan2(x,z)*12),v=y>0?1:.62;return r>9.2?[.62*v,.3*v,.86*v]:k>.86&&r>3.6?[.12,.08,.22]:[.24*v+.05*k,.15*v,.42*v]});
 [[3.05,1.78],[5.6,1.16],[7.9,.62]].forEach(([r,y],i)=>R.ta(TRS(r,.07,8,72),i%2?h:m,[0,y,0],[Math.PI/2,0,0],1,{g:1}));for(let i=0;i<36;i++){const q=i/36*6.283;R.ta(sphG(.13,8,6),i%3?m:h,[Math.cos(q)*9.35,.22,Math.sin(q)*9.35],[0,0,0],[1,.8,1],{g:1})}
 // duri melengkung di tepi dan mahkota di puncak
 for(let i=0;i<9;i++)R.di([0,0,0],[0,i*.6981,0],1,q=>{q.ta(tabung([[0,.2,8.6,.62],[0,.1,10.6,.5],[0,-.8,12.4,.32],[0,-2.4,13.3,.05]],10,8),(x,y)=>y<-1?[.72,.36,.95]:[.2,.12,.36]);q.ta(tabung([[0,-.4,6.6,.26],[0,-1.7,7.4,.2],[0,-3.1,6.9,.03]],8,7),b);q.ta(pelat(1.1,.4,2.6,.12,.6),a,[0,.98,6.6],[.13,0,0]);q.ta(pelat(.24,.12,1.7,.03),h,[0,1.24,6.6],[.13,0,0],1,{g:.9})});
 for(let i=0;i<5;i++)R.di([0,2.5,0],[0,i*1.2566,0],1,q=>q.ta(tabung([[0,-.2,1.4,.3],[0,.9,1.8,.22],[0,2.2,1.1,.03]],8,7),c));R.ta(sphG(1.05,24,16),m,[0,3.2,0],[0,0,0],[1,.8,1],{g:.75})});
const ptIndukInti=()=>ptGeo('inti',R=>{const[a,b,c,m,h]=PTN;R.ta(sphG(1.7,30,20),m,[0,-1.9,0],[0,0,0],[1,.7,1],{g:1});R.ta(TRS(2.35,.2,10,44),c,[0,-1.75,0],[Math.PI/2,0,0]);for(let i=0;i<6;i++)R.di([0,-1.7,0],[0,i*1.0472,0],1,q=>{q.ta(tabung([[0,0,2.2,.36],[0,-1.1,2.8,.26],[0,-2.3,1.7,.04]],9,8),a);q.ta(sphG(.17,10,8),h,[0,-.55,2.95],[0,0,0],1,{g:1})})});

/* ---------- pesawat tempur Nox: badan pari dengan sayap sabit ---------- */
const ptPesawat=()=>ptGeo('jet',R=>{const[a,b,c,m,h]=PTN;R.ta(bubut([[0,-2.6],[.34,-2.3],[.82,-1.1],[.95,.2],[.7,1.5],[.26,2.7],[0,3.1]],20),(x,y)=>y>1.8?[.62,.3,.9]:[.25,.16,.42],[0,0,0],[Math.PI/2,0,0],[1,1,.62]);R.ta(sphG(.5,18,12),m,[0,.36,.7],[0,0,0],[.8,.55,1.5],{g:.85});
 [-1,1].forEach(s=>{R.ta(tabung([[s*.5,0,-.3,.5],[s*2.2,.25,-.8,.36],[s*3.7,.1,.3,.22],[s*4.3,-.2,2.4,.03]],14,8),(x,y,z)=>z>1?[.75,.4,1]:[.22,.14,.38]);R.ta(pelat(1.7,.12,1.6,.04,.7),c,[s*1.6,.12,-.7],[0,s*.35,s*.1]);R.ta(cylG(.3,.42,1.3,14),b,[s*.9,0,-1.9],[Math.PI/2,0,0]);R.ta(cylG(.27,.27,.1,14),h,[s*.9,0,-2.56],[Math.PI/2,0,0],1,{g:1});R.ta(sphG(.13,8,6),m,[s*4.1,-.1,1.7],[0,0,0],1,{g:1})});R.ta(pelat(.1,1.3,1.4,.04,.8,.4),c,[0,.9,-1.6],[-.3,0,0])},.12);

/* ---------- kapsul pendarat dan sarang koloni Nox ---------- */
const ptKapsul=()=>ptGeo('kapsul',R=>{const[a,b,c,m,h]=PTN;R.ta(bubut([[0,-1.9],[.7,-1.5],[1.25,-.4],[1.2,.7],[.7,1.8],[0,2.2]],20),(x,y)=>y<-1?[.95,.45,.3]:[.24,.15,.4]);for(let i=0;i<5;i++)R.di([0,0,0],[0,i*1.2566,0],1,q=>{q.ta(tabung([[0,1.4,.8,.2],[0,.3,1.5,.22],[0,-1.4,1.3,.05]],8,6),c);q.ta(sphG(.2,10,8),i%2?h:m,[0,.4,1.24],[0,0,0],[.7,1.5,.4],{g:1})})});
const ptSarang=()=>ptGeo('sarang',R=>{const[a,b,c,m,h]=PTN,r=ACAK(41);R.ta(bubut([[0,9.4],[1.4,9.1],[2.4,7.4],[3.1,5],[4.6,2.6],[7.4,.9],[10,.1],[10.4,-.3]].reverse(),34),(x,y,z)=>{const k=.5+.5*Math.sin(Math.atan2(x,z)*7+y*.8);return[.2+.1*k,.12+.05*k,.34+.14*k]});R.ta(TRS(1.5,.4,10,26),m,[0,9.1,0],[Math.PI/2,0,0],1,{g:.9});
 for(let i=0;i<9;i++){const q=i*.698+r()*.3,d=6.4+r()*3.6,t=2.2+r()*3.4;R.di([Math.sin(q)*d,0,Math.cos(q)*d],[0,q,0],1,w=>{w.ta(tabung([[0,-.3,0,1],[0,t*.5,.5,.7],[0,t,-.3,.07]],9,8),i%2?a:b);w.ta(sphG(.62,14,10),i%2?h:m,[.9,.55,.7],[0,0,0],[1,1.25,1],{g:.85})})}
 for(let i=0;i<6;i++){const q=i*1.047+.4;R.ta(tabung([[Math.sin(q)*2.6,6.4,Math.cos(q)*2.6,.34],[Math.sin(q)*5,4.6,Math.cos(q)*5,.4],[Math.sin(q)*8.4,.2,Math.cos(q)*8.4,.6]],12,8),c);R.ta(sphG(.55,14,10),i%2?m:h,[Math.sin(q)*3.6,4.4,Math.cos(q)*3.6],[0,0,0],1,{g:1})}});

/* ---------- drone penjaga ---------- */
const ptDrone=()=>ptGeo('drone',R=>{const[a,b,c,d,l]=PTB;R.ta(sphG(.85,22,14),a,[0,0,0],[0,0,0],[1,.72,1.25]);R.ta(sphG(.42,16,10),0x101a2a,[0,.05,.82]);R.ta(sphG(.2,12,8),l,[0,.05,1.18],[0,0,0],1,{g:1});[-1,1].forEach(s=>{R.ta(pelat(1.5,.14,.7,.05),b,[s*1.2,.12,-.1],[0,0,s*.12]);R.ta(cylG(.46,.46,.3,18),d,[s*2.1,.22,-.1]);R.ta(TRS(.46,.07,8,22),l,[s*2.1,.1,-.1],[Math.PI/2,0,0],1,{g:1});R.ta(cylG(.1,.12,1.2,10),d,[s*.62,-.42,.5],[Math.PI/2,0,0])});R.ta(pelat(.1,.6,.6,.03,1,.5),c,[0,.72,-.6])},.12);
