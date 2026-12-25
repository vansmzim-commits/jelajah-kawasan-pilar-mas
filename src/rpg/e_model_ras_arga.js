/* =====================================================================
   BANGSA ARGA v2.93 — penunggang naga di Teluk Seribu Menara, planet Arga. Panduan rancangannya: docs/ras/arga.md.
   rasBuat('arga',{v}) dan ragamnya, sama seperti e_model_ras.js: kaki di y=0, menghadap +z.
     arga            warga biasa: v 0 Suku Pawana (Corak Angin emas), 1 Suku Ranu (Corak Riak gading), 2 dua corak
     arga_kemuning   Ratu Kemuning (Pawana): jubah bulu, tongkat bermahkota rangkong
     arga_sangga     Ki Sangga Riak (Ranu): janggut putih, kalung mutiara besar, tongkat tulang ikan
     arga_gending    Mbah Gending: tanduk patah sebelah, dua corak, gong kecil
     arga_garang     Paman Garang: tanduk retak, jubah compang-camping, tombak bambu
     arga_pria       warga laki-laki (bahu lebih lebar, selempang bermanik tanpa ikat dada)
     arga_layang     Layang (anak Pawana, selendang layang merah)   arga_selam  Selam (anak Ranu, jaring kecil)
   Badan, kulit hijau zamrud, wajah, telinga bulat, tanduk, sanggul anyaman, ekor naga bersisik, dan kain kedua suku SAMA (permintaan Irpan).
   Yang membeda hanya corak di kulit: garis helai bulu (Angin) atau lingkaran riak dan jaring cahaya (Riak).
   Corak dibuat sebagai lapisan tipis di atas kulit supaya tajam dan sedikit berpendar.
   Naga: argSembrani(v) naga langit berbulu (ilham rangkong), argBahari(v) naga laut bersirip (ilham pari manta),
   argRukun() anak naga bersayap dan bersirip. Ketiganya punya userData.gerak(t, kepak 0..1).
   ===================================================================== */
const ARGW={kulit:[0x2a8358,0x277f56,0x2f8a5f],corak:[0xf2c04a,0xf4ecd8,0xf2c04a],kain:[0x7a2e2a,0x2f5a5e,0x5a3a6a],tepi:[0xe0a526,0xe0a526,0xe0a526]};
Object.assign(RASH,{arga:2.88,arga_pria:2.95,arga_kemuning:3.0,arga_sangga:2.88,arga_gending:2.75,arga_garang:2.95,arga_layang:1.95,arga_selam:1.95});
// pori dan kerutan halus kulit: bintik dan garis acak yang sangat kecil, ditempel lewat pola kulit
POLA.pori=()=>ptex('p-pori',256,256,(g,w,h)=>{g.fillStyle='#9a9a9a';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const x=Math.random()*w,y=Math.random()*h,v=60+Math.random()*150|0;g.fillStyle=`rgba(${v},${v},${v},.5)`;g.beginPath();g.arc(x,y,.6+Math.random()*1.4,0,7);g.fill()}
 for(let i=0;i<220;i++){const x=Math.random()*w,y=Math.random()*h,v=110+Math.random()*60|0;g.strokeStyle=`rgba(${v},${v},${v},.35)`;g.lineWidth=.7;g.beginPath();g.moveTo(x,y);g.lineTo(x+(Math.random()-.5)*14,y+(Math.random()-.5)*5);g.stroke()}});
const argM=o=>kulit(Object.assign({pola:'pori',sk:6,tb:.006,ku:.16,sh:16,sp:0x1c2a20,rim:.42},o));
// lipatan kain: bubut dibuat bergelombang di bagian bawah supaya kain tampak jatuh, bukan tabung
const argLipat=(g,a,y0,y1,n=13)=>{const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),f=halus(y1,y0,y),k=1+a*f*(Math.sin(Math.atan2(x,z)*n)*.7+Math.sin(Math.atan2(x,z)*n*2.3+1)*.3);P.setXYZ(i,x*k,y,z*k)}g.computeVertexNormals();return g};
// kain tenun ikat: belah ketupat dan garis tepi
const argKain=(c,t)=>(x,y,z)=>{const a=Math.atan2(x,z)*7,q=Math.abs(((a/Math.PI)%1+1)%1-.5)*2,r=Math.abs(((y*16)%1+1)%1-.5)*2,b=Math.abs(q-r)<.18,e=Math.abs(Math.sin(y*44))>.93;return e?hexC(t):b?hexC(terang(c,.55)):hexC(c)};
// bubut halus: profil dipecah tiap 1,5 cm supaya motif tenun terbaca
const argBubut=(T,n=96)=>{const P=[T[0]];for(let i=1;i<T.length;i++){const[a,b]=T[i-1],[c,d]=T[i],m=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/.015));for(let k=1;k<=m;k++)P.push([a+(c-a)*k/m,b+(d-b)*k/m])}return bubut(P,n)};
// satu goresan Corak Angin: helai tipis memanjang
const argGores=(R,c,p,r,L=.14,w=.016,g=.09)=>R.ta(sphG(1,8,6),c,p,r,[w,L,.004],{g});
// satu cincin Corak Riak
const argCincin=(R,c,p,r,s=.04,g=.09)=>R.ta(TRS(1,.09,5,20),c,p,r,[s,s,s*.3],{g});
// corak pada satu anggota badan (kapsul tegak di sekitar poros y), mulai y0 sampai y1, jari-jari rr(y)
function argCorakTungkai(R,v,c,y0,y1,rr,dz=0,sisi=1){const n=Math.max(3,Math.round(Math.abs(y1-y0)/.06));for(let i=0;i<n;i++){const y=y0+(y1-y0)*(i+.5)/n,r=rr(y)+.003;
  // Angin: helai pendek menyapu miring, dua jalur di sisi luar
  if(v!==1)[.9,1.5].forEach((a,j)=>{const A=(a+(i%2)*.18)*sisi;argGores(R,c,[Math.sin(A)*r,y,Math.cos(A)*r+dz],[0,A,-.42*sisi],.04-.008*j,.0085)});
  // Riak: cincin kecil dan titik cahaya di sisi depan
  if(v!==0){if(i%3===0){const A=.35*sisi;argCincin(R,c,[Math.sin(A)*r,y,Math.cos(A)*r+dz],[0,A,0],.022);argCincin(R,c,[Math.sin(A)*r,y,Math.cos(A)*r+dz],[0,A,0],.011)}else{const A=(.1+.5*((i*.37)%1))*sisi;R.ta(sphG(1,6,4),c,[Math.sin(A)*r,y,Math.cos(A)*r+dz],[0,A,0],[.006,.006,.002],{g:.16})}}}}

function argBadan(b,g,v,o={}){const sk=o.sk||rasPil(ARGW.kulit,v),C=o.corak!==undefined?o.corak:rasPil(ARGW.corak,v),kn=o.kain||rasPil(ARGW.kain,v),tp=o.tepi||0xe0a526,K='arga'+(o.k||'')+v,cv=o.cv!==undefined?o.cv:v,M=argM();
 // badan ramping dan atletis: panggul, pinggang kecil, dada, bahu, leher jenjang
 const lk=!!o.lk,bw=lk?1.13:1;
 kul(b,K,.026,M,S=>{S.el(0,1.5,0,.17,.12,.12,sk,{k:.08}).el(0,1.72,0,.125*(lk?1.06:1),.14,.095,sk,{k:.09}).el(0,1.97,lk?-.005:.01,.185*bw,lk?.2:.19,lk?.112:.125,sk,{k:.1}).el(.19*bw,2.13,-.005,.085*bw,.065,.08,sk,{m:1,k:.07}).el(.235*bw,2.105,-.005,.068*bw,.072,.074,sk,{m:1,k:.06}).el(.105*bw,2.2,-.02,.1*bw,.042,.06,sk,{m:1,k:.07,rot:[0,0,-.38]}).el(.075,lk?2.0:1.98,lk?.045:.08,lk?.085:.07,lk?.05:.06,lk?.04:.05,sk,{m:1,k:lk?.09:.05}).el(0,1.66,.07,.07,.1,.04,sk,{k:.05}).ka([0,2.12,0],[0,2.33,.025],.072*(lk?1.1:1),.06,sk,{k:.06});
  
  // tulang selangka, otot belikat, garis perut, dan lekuk pinggang supaya badan tidak polos
  S.el(.1*bw,2.125,.08,.08,.011,.014,gelap(sk,.97),{m:1,k:.035,rot:[0,0,-.12]}).el(.1*bw,2.02,-.11,.07,.08,.035,sk,{m:1,k:.04});
  S.cat=(x,y,z,c)=>{let k=campur(c,hexC(gelap(sk,.78)),halus(.02,-.06,z)*.35*halus(1.75,2.05,y));k=campur(k,hexC(gelap(sk,.7)),halus(.012,0,Math.abs(x))*halus(1.62,1.68,y)*halus(1.95,1.88,y)*halus(.04,.09,z)*.5);
   k=campur(k,hexC(terang(sk,.12)),halus(.04,.11,z)*halus(1.9,2.02,y)*.4);if(lk)k=campur(k,hexC(gelap(sk,.72)),halus(.014,0,Math.abs(y-1.925+Math.abs(x)*.12))*halus(.03,.05,Math.abs(x))*halus(.14,.11,Math.abs(x))*halus(.05,.09,z)*.6);k=campur(k,hexC(gelap(sk,.82)),halus(-.02,-.1,z)*.25);return[...k,0]}});
 // corak badan
 ker(b,K+'-cb',argM({sh:80}),R=>{if(cv!==1){[-1,1].forEach(s=>{for(let i=0;i<4;i++){argGores(R,C,[s*(.1+i*.028),2.12-i*.012,.075-i*.008],[-.5,s*(.25+i*.15),s*1.25],.035,.008);argGores(R,C,[s*(.21+i*.008),2.1-i*.04,.035],[-.2,s*.9,s*.5],.03,.007)}});for(let i=0;i<5;i++)[-1,1].forEach(s=>argGores(R,C,[s*(.05+i*.02),2.02-i*.035,-.13],[.05,Math.PI-s*.2,-s*.7],.035,.008))}
  if(cv!==0){[-1,1].forEach(s=>{argCincin(R,C,[s*.2,2.13,.06],[-.5,s*.6,0],.045);argCincin(R,C,[s*.2,2.13,.06],[-.5,s*.6,0],.026)});for(let i=0;i<9;i++){const a=i*.7,r=.06+.02*(i%3);argCincin(R,C,[Math.sin(a)*r*1.4,1.92+Math.cos(a)*r,-.124],[0,Math.PI,0],.022+.008*(i%2))}}});
 // kepala: wajah lonjong, tulang pipi, hidung, dagu
 const kp=grup(b,0,2.3,.03);kul(kp,K+'-h',.017,M,S=>{S.el(0,.16,-.01,.12,.15,.135,sk,{k:.05}).el(0,.06,.07,.088*(lk?1.08:1),.085,.075,sk,{k:.04}).el(.045,.168,.118,.035,.012,.016,sk,{m:1,k:.02,rot:[0,0,.12]}).el(.014,.098,.15,.011,.009,.01,sk,{m:1,k:.01}).el(.05,.14,.118,.022,.016,.01,gelap(sk,.86),{m:1,k:.015,neg:1}).el(.07,.1,.07,.04,.035,.035,sk,{m:1,k:.03}).el(0,.115,.135,.017,.04,.024,sk,{k:.02}).el(0,.0,.1,.038,.028,.03,sk,{k:.03}).el(.118,.13,-.02,.02,.04,.03,sk,{m:1,k:.02});
  S.cat=(x,y,z,c)=>{let k=campur(c,hexC(terang(sk,.12)),halus(.05,.13,z)*.35);k=campur(k,hexC(0x1f6a4a),halus(.06,.02,Math.abs(Math.abs(x)-.065)+Math.abs(y-.1))*halus(.08,.12,z)*.18);k=campur(k,hexC(gelap(sk,.8)),halus(.02,.005,Math.abs(y-.145))*halus(.03,.06,Math.abs(x))*halus(.07,.1,Math.abs(x))*.0);return[...k,0]}});
 ker(kp,K+'-hk',argM({sh:90}),R=>{mata(R,.048,.136,.108,.025,o.mata||0xe8a52a,{ry:.32,ty:1.0,putih:0xf2ece0});
  // kelopak atas menutup sepertiga bola mata dan kelopak bawah tipis, supaya mata tidak melotot
  [-1,1].forEach(s=>{R.ta(gget('agkl',()=>new THREE.SphereGeometry(1,22,10,0,Math.PI*2,0,1.15)),gelap(sk,.93),[s*.048,.136,.108],[.07,s*.32,0],[.0268,.0268,.0192]);R.ta(gget('agkb',()=>new THREE.SphereGeometry(1,22,6,0,Math.PI*2,Math.PI-.75,.75)),gelap(sk,.9),[s*.048,.136,.108],[-.1,s*.32,0],[.026,.026,.0166])});
  // bulu mata atas tipis di tepi kelopak
  [-1,1].forEach(s=>R.ta(tabung([[s*.029,.1405,.1155,.0018],[s*.051,.1445,.1245,.0026],[s*.07,.1408,.1135,.0016]],10,5),0x14100c));
  // bibir tertutup, sudutnya sedikit naik: raut ramah
  {const lc=gelap(sk,.7);R.ta(sphG(1,18,10),lc,[0,.047,.141],[-.25,0,0],[.026,.0068,.012]);R.ta(sphG(1,18,10),terang(lc,.1),[0,.035,.138],[.2,0,0],[.022,.0085,.012]);R.ta(tabung([[-.027,.0465,.138,.0011],[-.014,.0425,.146,.0015],[0,.0418,.149,.0016],[.014,.0425,.146,.0015],[.027,.0465,.138,.0011]],12,5),0x1a0a08);[-1,1].forEach(s_=>R.ta(sphG(.004,8,6),gelap(sk,.6),[s_*.028,.047,.137]))}
  // alis tipis
  [-1,1].forEach(s=>{R.ta(tabung([[s*.018,.171,.136,.0042],[s*.034,.176,.139,.0052],[s*.052,.178,.136,.005],[s*.068,.175,.134,.0038],[s*.08,.169,.118,.0026]],16,6),0x1a120c)});
  // telinga kecil membulat berbulu halus
  [-1,1].forEach(s=>{R.ta(sphG(1,12,8),gelap(sk,.9),[s*.128,.135,-.015],[0,s*.25,0],[.012,.04,.03]);R.ta(sphG(1,10,7),0xe8d8c0,[s*.132,.15,-.02],[0,s*.25,0],[.008,.025,.02])});
  // dua tanduk pendek melengkung ke belakang
  const tn=o.tanduk||[1,1];[-1,1].forEach((s,i)=>{const L=tn[i];if(!L)return;const P=[[s*.06,.24,.06,.024],[s*.095,.3,.02,.019],[s*.115,.325,-.05,.013],[s*.115,.3,-.12,.006]].slice(0,L<1?2:4);R.ta(tabung(P,10,8),(x,y,z)=>[...campur(hexC(0x8a5a1a),hexC(0xf0c060),halus(.24,.32,y)),0])});
  // sanggul tinggi dan tusuk konde
  const rb=o.rambut||0x1e130e,ja=(x,y,z)=>{const q=Math.sin(Math.atan2(x,z)*14+y*70);return[...hexC(q>.35?terang(rb,.35):q<-.5?gelap(rb,.6):rb),0]};R.ta(sphG(1,28,20),ja,[0,.24,-.05],[0,0,0],[.128,.1,.13]);R.ta(sphG(1,24,18),ja,[0,.33,-.11],[0,0,0],[.07,.075,.07]);
  R.ta(TRS(1,.2,10,48),(x,y,z)=>{const q=Math.sin(Math.atan2(x,z)*26+Math.atan2(y,Math.hypot(x,z)-1)*2);return[...hexC(q>0?terang(rb,.3):gelap(rb,.7)),0]},[0,.205,-.015],[Math.PI/2-.12,0,0],[.126,.126,.05]);
  for(let i=0;i<7;i++){const a=-1.1+i*.37;R.ta(sphG(.0075,8,6),[0xe0a526,0x2fb6c0,0xf4ecd8][i%3],[Math.sin(a)*.137,.23-.015*Math.cos(a*2),.11*Math.cos(a)-.02])}
  [-1,1].forEach(s=>{R.ta(tabung([[s*.112,.2,.03,.009],[s*.122,.13,.045,.008],[s*.12,.05,.05,.007]],10,6),(x,y,z)=>[...hexC(Math.sin(y*160)>0?rb:terang(rb,.3)),0]);R.ta(sphG(.012,10,8),0xe0a526,[s*.12,.035,.05]);R.ta(coneG(.008,.03,6),0xf4ecd8,[s*.12,.012,.05],[Math.PI,0,0])});R.ta(TRS(1,.12,6,22),tp,[0,.3,-.1],[Math.PI/2-.4,0,0],[.06,.06,.06]);
  [-1,1].forEach(s=>R.ta(cylG(.006,.004,.26,6),o.konde||0xf4ecd8,[s*.05,.34,-.12],[.3,0,s*1.1]));
  // corak wajah
  if(cv!==1)[-1,1].forEach(s=>{for(let i=0;i<4;i++){const a=.62+i*.06;R.ta(sphG(1,10,6),C,[s*Math.sin(a)*.128,.122-i*.014,.036+Math.cos(a)*.112],[0,s*a,s*(.5+i*.08)],[.012-.0015*i,.0035,.0018],{g:.05})}});
  if(cv!==0)[-1,1].forEach(s=>{argCincin(R,C,[s*.09,.095,.112],[0,s*.75,0],.016,.05);R.ta(sphG(.0035,8,6),C,[s*.09,.095,.116],[0,0,0],1,{g:.05})});});
 // kalung manik, bulu rontok, dan taring tulang
 ker(b,K+'-k',rasL({sh:70}),R=>{for(let i=0;i<23;i++){const a=(i-11)*.13;R.ta(sphG(.0115,10,8),[0xe0a526,0x2fb6c0,0xf4ecd8,0xc8452b][i%4],[Math.sin(a)*.105,2.2-.07*Math.cos(a*.8)-(Math.abs(i-11)<3?.02:0),.04+Math.cos(a)*.07])}
  R.ta(coneG(.012,.07,6),0xf4ecd8,[0,2.1,.115],[Math.PI,0,0]);[-1,1].forEach(s=>R.ta(bulu(.11,.025,.05),warnaBulu(0x1e1e24,0xf4efe6,.11),[s*.04,2.1,.11],[Math.PI-.1,0,s*.25]));
  // gelang lengan dan kaki
  o.tambah&&o.tambah(R)});
 ker(b,K+'-kn',rasK({sh:10,sp:0x201810,rim:.25}),R=>{
  // kain tenun ikat yang dililit di pinggang, sabuk anyaman, ikat dada
  R.ta(argLipat(argBubut([[.0,1.02],[.25,1.02],[.258,1.06],[.235,1.2],[.205,1.38],[.18,1.55],[.168,1.64]]),.07,1.02,1.4),argKain(kn,tp),[0,0,0],[0,0,0],[1,1,.8]);R.ta(TRS(1,.05,6,32),tp,[0,1.04,0],[Math.PI/2,0,0],[.238,.19,.2]);R.ta(TRS(1,.11,8,30),tp,[0,1.6,0],[Math.PI/2,0,0],[.168,.135,.15]);R.ta(TRS(1,.06,8,30),gelap(kn,.6),[0,1.57,0],[Math.PI/2,0,0],[.178,.142,.15]);
  [[.19,0],[-.165,Math.PI]].forEach(([z,ry])=>{R.ta(kotakB(.13,.46,.014,.006),(x,y)=>{const q=Math.abs(((y*14)%1+1)%1-.5)*2;return[...hexC(q<.18?tp:Math.abs(x)>.05?gelap(kn,.7):kn),0]},[0,1.3,z],[z>0?.06:-.06,ry,0]);for(let i=0;i<7;i++)R.ta(cylG(.004,.002,.08,4),tp,[-.055+i*.018,1.04,z+(z>0?.004:-.004)])});
  for(let i=0;i<40;i++){const a=i/40*Math.PI*2,x=Math.sin(a)*.232,z=Math.cos(a)*.185;R.ta(cylG(.0035,.002,.07,4),i%4?tp:gelap(kn,.6),[x,.985,z],[Math.cos(a)*.15,0,-Math.sin(a)*.15])}
  for(let i=0;i<18;i++){const a=i/18*Math.PI*2;R.ta(sphG(.011,8,6),[0xf4ecd8,0x2fb6c0,0xc8452b][i%3],[Math.sin(a)*.178,1.56,Math.cos(a)*.145])}if(!lk){R.ta(argBubut([[.0,1.86],[.17,1.86],[.198,1.9],[.2,1.98],[.185,2.05],[.12,2.09],[.0,2.09]]),argKain(kn,tp),[0,0,.012],[0,0,0],[1,1,.74]);R.ta(TRS(1,.06,6,30),tp,[0,1.87,.012],[Math.PI/2,0,0],[.172,.128,.15]);[-1,1].forEach(s=>R.ta(tabung([[s*.1,2.06,.07,.012],[s*.15,2.16,.02,.012],[s*.14,2.17,-.06,.012],[s*.1,2.06,-.09,.012]],8,5),kn))}
  else{const P=[[-.2,2.16,.02],[-.12,2.06,.125],[0,1.88,.15],[.12,1.7,.13],[.17,1.58,.06]],Q=[[.17,1.58,.06],[.16,1.62,-.1],[.02,1.86,-.15],[-.12,2.04,-.12],[-.2,2.16,.02]];[P,Q].forEach(L=>{R.ta(tabung(L.map(q=>[...q,.016]),20,6),argKain(0x5a3a20,tp));L.forEach((q,i)=>i&&R.ta(sphG(.014,8,6),[0xe0a526,0xf4ecd8][i%2],[q[0],q[1],q[2]+(q[2]>0?.012:-.012)]))})}
 });
 // lengan panjang, tangan berjari
 const tg=rasDua(b,K+'-t',.26*bw,2.12,0,.017,M,(S,s)=>S.el(s*-.006,-.075,0,.062*(lk?1.15:1),.1,.062,sk,{k:.06}).ra([[0,0,0,.054*(lk?1.12:1)],[s*.03,-.4,0,.042],[s*.025,-.76,.07,.033]],sk,{k:.03}).el(s*.025,-.83,.095,.03,.058,.045,sk,{k:.02}).el(s*.03,-.4,-.02,.036,.034,.032,sk,{k:.02}).el(s*.026,-.74,.07,.032,.028,.03,sk,{k:.02}).el(s*.012,-.17,.022,.042*(lk?1.15:1),.11,.044,sk,{k:.03}).el(s*.028,-.52,.03,.04,.1,.036,sk,{k:.03}));
 tg.forEach((q,i)=>{const s=i?1:-1;ker(q,K+'-tk'+s,argM({sh:80}),R=>{for(let f=0;f<4;f++)R.ta(tabung([[s*(.01+f*.012-.018),-.85,.1+f*.004,.0075],[s*(.008+f*.013-.02),-.91,.12,.006],[s*(.006+f*.013-.022),-.95,.115,.0045]],6,5),sk);R.ta(tabung([[s*-.015,-.82,.11,.008],[s*-.03,-.86,.13,.006],[s*-.035,-.89,.135,.004]],6,5),sk);
  R.ta(TRS(1,.12,6,18),tp,[s*.025,-.72,.07],[Math.PI/2+.2,0,0],[.04,.04,.05]);R.ta(TRS(1,.1,6,18),0x6a4a2a,[s*.03,-.2,0],[Math.PI/2,0,0],[.05,.05,.06]);argCorakTungkai(R,cv,C,-.05,-.36,y=>.052-(y+.05)*-.03,0,s);argCorakTungkai(R,cv,C,-.44,-.68,y=>.04-(y+.44)*-.02,.045,s)})});
 // kaki panjang, telapak tanpa alas
 const kk=rasDua(b,K+'-k',.1,1.45,0,.019,M,(S,s)=>S.ka([0,0,0],[0,-.68,.03],.098,.072,sk,{k:.05}).ka([0,-.68,.03],[0,-1.33,-.02],.066,.044,sk,{k:.04}).el(s*.01,-.86,-.035,.05,.15,.045,sk,{k:.04}).el(s*.03,-.3,.035,.07,.2,.05,sk,{k:.05}).el(0,-1.405,.075,.056,.038,.14,sk,{k:.04}).el(0,-1.36,.0,.04,.04,.045,sk,{k:.03}).el(0,-1.42,.19,.05,.026,.045,sk,{k:.03}).el(0,-.68,.065,.055,.06,.035,sk,{k:.03}));
 kk.forEach((q,i)=>{const s=i?1:-1;ker(q,K+'-kc'+s,argM({sh:80}),R=>{argCorakTungkai(R,cv,C,-.25,-.6,y=>.095-(y+.25)*-.05,0,s);argCorakTungkai(R,cv,C,-.78,-1.2,y=>.064-(y+.78)*-.04,0,s);R.ta(TRS(1,.12,6,18),tp,[0,-1.28,-.01],[Math.PI/2,0,0],[.05,.05,.04])})});
 // ekor naga bersisik: tebal di pangkal, melengkung ke bawah lalu naik sedikit, ujung pipih seperti sekop; sama untuk kedua suku, beda coraknya saja
 const tl=grup(b,0,1.42,-.1),TP=[[0,0,0,.1],[0,-.2,-.17,.088],[0,-.5,-.33,.07],[0,-.84,-.44,.052],[0,-1.1,-.62,.036],[0,-1.2,-.86,.022],[0,-1.19,-1.0,.012]];
 // badan ekor dipahat seperti badan supaya tetap terlihat dari jauh
 kul(tl,K+'-ekb',.02,M,S=>{argRa(S,TP,sk,{k:.03},28);S.cat=(x,y,z,c)=>{const q=Math.sin(y*90)*Math.sin(z*90);return[...hexC(q>.35?terang(sk,.1):q<-.45?gelap(sk,.78):sk),0]}});
 ker(tl,K+'-ek',argM({sh:40}),R=>{const P=[[0,0,0,.1],[0,-.2,-.17,.088],[0,-.5,-.33,.07],[0,-.84,-.44,.052],[0,-1.1,-.62,.036],[0,-1.2,-.86,.022],[0,-1.19,-1.0,.012]];

  R.ta(sphG(1,16,10),sk,[0,-1.19,-1.06],[-.15,0,0],[.06,.012,.09]);
  for(let i=0;i<9;i++){const u=(i+.5)/9,k=Math.min(P.length-2,Math.floor(u*(P.length-1))),e=u*(P.length-1)-k,A=P[k],B_=P[k+1],p_=[A[0],A[1]+(B_[1]-A[1])*e,A[2]+(B_[2]-A[2])*e],r=A[3]+(B_[3]-A[3])*e;
   // duri kecil di punggung ekor
   R.ta(coneG(r*.35,r*.9,6),gelap(sk,.7),[0,p_[1]+r*.8,p_[2]+r*.3],[-.6-u*.6,0,0]);
   if(cv!==1)[-1,1].forEach(s_=>argGores(R,C,[s_*r*.95,p_[1],p_[2]],[0,s_*1.4,-.5*s_],.03,.007));
   if(cv!==0&&i%2===0)[-1,1].forEach(s_=>argCincin(R,C,[s_*r*.98,p_[1],p_[2]],[0,s_*Math.PI/2,0],.016))}
  if(cv!==1)[-1,1].forEach(s_=>argGores(R,C,[s_*.035,-1.19,-1.07],[Math.PI/2,0,s_*.4],.05,.008));if(cv!==0)argCincin(R,C,[0,-1.18,-1.06],[Math.PI/2,0,0],.03)});
 const ay=rasAyun(kk,tg,kp);g.userData.gerak=(t,j,c)=>{ay(t,j,c);b.position.y=.012*Math.sin(t/800);tl.rotation.y=.18*Math.sin(t/900+(j||0)*.3);tl.rotation.x=.05*Math.sin(t/1300)};return{kp,tg,kk,sk,C,kn,tp,tl}}

RASM.arga=(b,g,v)=>{argBadan(b,g,v)};
RASM.arga_pria=(b,g,v)=>{argBadan(b,g,v,{k:'pr',lk:1})};
RASM.arga_layang=(b,g,v)=>{const B=argBadan(b,g,0,{k:'ly',kain:0x8a2e24});ker(b,'arga-ly-s',rasK({dua:1,sh:20}),R=>{R.ta(TRS(1,.12,8,30),0xc8302a,[0,2.0,0],[Math.PI/2-.55,0,-.55],[.2,.15,.17]);[-1,1].forEach(s=>R.ta(kotakB(.08,.9,.008,.004),0xc8302a,[s*.1,1.62,-.14],[.2,0,s*.12]))})};
RASM.arga_selam=(b,g,v)=>{const B=argBadan(b,g,1,{k:'sl',kain:0x24575a,lk:1});ker(b,'arga-sl-j',rasL({sh:30}),R=>{R.ta(cylG(.012,.012,1.1,6),0x8a6a3a,[.12,1.75,-.16],[0,0,.5]);R.ta(TRS(1,.05,6,20),0x8a6a3a,[.38,2.22,-.16],[0,0,0],[.16,.16,.16]);for(let i=0;i<6;i++)R.ta(cylG(.003,.003,.3,4),0xe8dcc0,[.38+Math.sin(i)*.08,2.1,-.16+Math.cos(i)*.08],[.1,0,.1])})};
RASM.arga_kemuning=(b,g,v)=>{const B=argBadan(b,g,0,{k:'km',kain:0x5a1e2a,mata:0xe8a020});
 // jubah bulu hitam berujung putih dari bahu
 ker(b,'arga-km-j',rasK({dua:1,sh:20}),R=>{for(let r=0;r<3;r++)for(let i=0;i<9;i++){const a=(i-4)*.22,L=.9+r*.35;R.ta(bulu(L,.12,.08),warnaBulu(0x1e1e24,0xf4efe6,L),[Math.sin(a)*.2,2.17-r*.05,-.06-Math.cos(a)*.08-r*.02],[Math.PI-.08-r*.04,a*.6,0])}});
 ker(B.kp,'arga-km-m',rasL({sh:110}),R=>{R.ta(TRS(1,.1,6,24),0xe0a526,[0,.27,-.02],[Math.PI/2-.25,0,0],[.13,.13,.13]);R.ta(sphG(.018,8,6),0xc8452b,[0,.3,.115],[0,0,0],1,{g:.4})});
 // tongkat bermahkota rangkong
 const ts=grup(B.tg[1],.03,-.8,.1);ker(ts,'arga-km-t',rasL({sh:100}),R=>{R.ta(cylG(.018,.02,2.6,8),0x5a3a20,[0,.2,0]);R.ta(sphG(1,12,8),0xe0a526,[0,1.55,.05],[0,0,0],[.06,.12,.14]);R.ta(coneG(.05,.22,10),0xf0d890,[0,1.48,.2],[Math.PI/2+.5,0,0]);R.ta(sphG(1,12,8),0xc8452b,[0,1.65,.02],[0,0,0],[.04,.07,.1])});
 const f=g.userData.gerak;g.userData.gerak=(t,j,c)=>{f(t,j*.7,c);B.tg[1].rotation.x=-.3+.04*Math.sin(t/900)}};
RASM.arga_sangga=(b,g,v)=>{const B=argBadan(b,g,1,{k:'sg',kain:0x1f4a50,rambut:0xd8d4cc,lk:1});
 ker(B.kp,'arga-sg-j',rasL({sh:30}),R=>{for(let i=0;i<5;i++){const a=(i-2)*.25;R.ta(bulu(.14+.03*(2-Math.abs(i-2)),.03,.1),warnaBulu(0xe8e4dc,0xffffff,.16),[Math.sin(a)*.05,.01,.11],[Math.PI-.3,a*.4,0])}});
 ker(b,'arga-sg-k',rasL({sh:140,sp:0xffffff}),R=>{for(let i=0;i<13;i++){const a=(i-6)*.24;R.ta(sphG(.026,10,8),0xf8f2ea,[Math.sin(a)*.13,2.16-.1*Math.cos(a*.6),.03+Math.cos(a)*.1])}});
 const ts=grup(B.tg[0],-.03,-.8,.1);ker(ts,'arga-sg-t',rasL({sh:90}),R=>{R.ta(cylG(.016,.016,2.4,8),0xe8e0cc,[0,.1,0]);for(let i=0;i<7;i++)[-1,1].forEach(s=>R.ta(cylG(.006,.002,.22-.02*i,5),0xf0ead8,[s*.08,1.1+i*.06,0],[0,0,s*(1.1)]))});
 const f=g.userData.gerak;g.userData.gerak=(t,j,c)=>{f(t,j*.6,c);B.tg[0].rotation.x=-.3;b.rotation.x=.04}};
RASM.arga_gending=(b,g,v)=>{const B=argBadan(b,g,2,{k:'gd',kain:0x4a3a5a,rambut:0xcfcac4,tanduk:[1,.5],cv:2});
 ker(b,'arga-gd-s',rasK({dua:1,sh:20}),R=>{R.ta(TRS(1,.16,8,30),argKain(0x6a4a7a,0xe0a526),[0,2.08,0],[Math.PI/2,0,0],[.22,.17,.2])});
 const gg=grup(B.tg[1],.03,-.82,.12);ker(gg,'arga-gd-g',rasL({sh:120,sp:0xffe0a0}),R=>{R.ta(cylG(.005,.005,.3,4),0x6a4a2a,[0,-.12,0]);R.ta(bubut([[.0,.02],[.12,.02],[.14,.0],[.12,-.03],[.04,-.04],[.035,-.07],[0,-.07]],24),0xd9a441,[0,-.36,0],[Math.PI/2,0,0])});
 const f=g.userData.gerak;g.userData.gerak=(t,j,c)=>{f(t,j*.5,c);b.rotation.x=.06}};
RASM.arga_garang=(b,g,v)=>{const B=argBadan(b,g,0,{k:'gr',kain:0x3a3028,tanduk:[.5,1],lk:1});
 ker(b,'arga-gr-j',rasK({dua:1,sh:20}),R=>{for(let i=0;i<7;i++){const a=(i-3)*.26,L=.7+.25*Math.sin(i*2.3);R.ta(bulu(L,.11,.06),warnaBulu(0x3a3a40,0x8a8a88,L),[Math.sin(a)*.2,2.16,-.08-Math.cos(a)*.07],[Math.PI-.1,a*.6,0])}});
 const tb=grup(B.tg[1],.03,-.8,.1);ker(tb,'arga-gr-t',rasL({sh:100}),R=>{R.ta(cylG(.02,.022,2.9,8),0xb89a5a,[0,.35,0]);for(let i=0;i<6;i++)R.ta(TRS(1,.15,5,14),0x7a5a2a,[0,-.8+i*.45,0],[Math.PI/2,0,0],[.024,.024,.024]);R.ta(coneG(.04,.28,6),0xc8ccd0,[0,1.92,0])});
 const f=g.userData.gerak;g.userData.gerak=(t,j,c)=>{f(t,j,c);B.tg[1].rotation.x=-.25}};

// rantai kapsul yang dihaluskan lewat kurva, supaya badan panjang tidak berbuku-buku
function argRa(S,T,w,o,n=24){const C_=new THREE.CatmullRomCurve3(T.map(q=>new THREE.Vector3(q[0],q[1],q[2]))),P=[];for(let i=0;i<=n;i++){const u=i/n,p_=C_.getPoint(u),f=u*(T.length-1),j=Math.min(T.length-2,Math.floor(f)),e=f-j;P.push([p_.x,p_.y,p_.z,T[j][3]*(1-e)+T[j+1][3]*e])}S.ra(P,w,o)}

/* ---------- Sembrani: naga langit berbulu (ilham rangkong) ---------- */
// v 0 hitam putih bermahkota merah emas (Si Mega lebih pucat: v 1), 2 Kilap (muda, lebih kecil)
function argSembrani(v=0,o={}){const lt=!!o.lite,G=new THREE.Group(),b=new THREE.Group(),bl=[0x1e1e24,0x3a3a42,0x24201e][v%3],pt=[0xf4efe6,0xf8f6f0,0xf0e6d0][v%3],mk=[0xc8452b,0xd85a30,0xe0702a][v%3],K='sbr'+v+(lt?'l':'');G.add(b);
 const M=kulit({pola:'bulu',sk:1.3,tb:.025,ku:.4,sh:18,rim:.45});
 // badan memanjang seperti ular: leher, dada, perut, ekor
 kul(b,K,lt?.13:.075,M,S=>{argRa(S,[[0,3.42,3.3,.2],[0,3.2,2.85,.25],[0,2.75,2.35,.32],[0,2.25,1.55,.44],[0,1.95,.6,.54],[0,1.85,-.3,.54],[0,1.78,-1.3,.44],[0,1.66,-2.4,.32],[0,1.52,-3.6,.21],[0,1.5,-4.8,.13],[0,1.66,-5.9,.07],[0,1.9,-6.7,.035]],bl,{k:.12},40);S.el(0,1.62,.2,.42,.32,.7,pt,{k:.2});
  // bahu sayap dan pangkal paha supaya badan tidak seperti ular polos
  S.el(.36,2.12,.75,.22,.2,.28,bl,{m:1,k:.12}).el(.3,1.7,-.95,.2,.26,.3,bl,{m:1,k:.12}).el(.28,1.68,1.2,.15,.2,.2,bl,{m:1,k:.1});
  S.cat=(x,y,z,c)=>{const pe=halus(1.9,1.5,y-Math.max(0,z-1)*.6)*(z>-3.5?1:0);let k=campur(c,hexC(pt),pe*.85);k=campur(k,hexC(0xf0d890),halus(2.2,3.2,z)*halus(.2,-.15,Math.abs(x)-.12)*.0);
   // sisik: pola belah ketupat halus di punggung
   const q=Math.sin(z*14+x*14)*Math.sin(z*14-x*14);k=campur(k,hexC(q>.55?terang(bl,.25):bl),halus(1.8,2.2,y-Math.max(0,z-1)*.6)*.6);return[...k,0]}});
 // duri bulu tegak di sepanjang punggung dan leher
 ker(b,K+'-d',rasK({dua:1,sh:20}),R=>{const C_=new THREE.CatmullRomCurve3([[0,3.42,3.3],[0,3.2,2.85],[0,2.75,2.35],[0,2.25,1.55],[0,1.95,.6],[0,1.85,-.3],[0,1.78,-1.3],[0,1.66,-2.4],[0,1.52,-3.6],[0,1.5,-4.8]].map(q=>new THREE.Vector3(...q))),W=[.2,.25,.32,.44,.54,.54,.44,.32,.21,.13];
  for(let i=0;i<(lt?0:34);i++){const u=i/33,p_=C_.getPoint(u),r=W[Math.min(9,Math.floor(u*9))],L=.18+.22*Math.sin(u*Math.PI);if(u>.32&&u<.46)continue;R.ta(bulu(L,.07,.04),warnaBulu(mk,0xf0c040,L),[0,p_.y+r*.92,p_.z],[-.5-u*.5,0,0])}});
 // kepala, paruh panjang, dan tanduk mahkota (balung)
 const kp=grup(b,0,3.5,3.45);kp.scale.setScalar(1.2);
  // kepala satu bentuk: tengkorak, tulang alis, pipi, moncong yang menyempit, dan rahang bawah menyatu tanpa sambungan
  kul(kp,K+'-hs',lt?.06:.026,kulit({pola:'sisik',sk:9,tb:.02,ku:.4,sh:60,sp:0x3a3a3a,rim:.35}),S=>{S.el(0,.06,-.03,.22,.21,.28,bl,{k:.1}).ka([0,.07,.12],[0,-.005,.93],.15,.07,bl,{k:.12}).el(0,.13,.42,.075,.06,.34,bl,{k:.08}).el(.13,.16,.1,.07,.045,.13,bl,{m:1,k:.06}).el(.14,-.02,.08,.1,.1,.14,bl,{m:1,k:.08}).ka([0,-.1,.02],[0,-.14,.82],.12,.045,bl,{k:.07}).el(.03,.035,.93,.016,.012,.02,bl,{m:1,k:.012,neg:1});
   S.cat=(x,y,z,c)=>{const q=Math.sin(z*34+x*34)*Math.sin(z*34-x*34);let k=hexC(q>.5?terang(bl,.28):bl);k=campur(k,hexC(pt),halus(-.1,-.16,y)*halus(.05,.15,z)*.85);k=campur(k,hexC(0x0c0c0c),halus(.022,.01,Math.hypot(Math.abs(x)-.03,y-.035,(z-.93)*.7))*.9);return[...k,0]}});
  ker(kp,K+'-h',rasL({sh:70}),R=>{
   // garis mulut di sisi moncong dan gigi kecil yang mengintip di bawahnya
   [-1,1].forEach(s=>{R.ta(tabung([[s*.105,-.045,.24,.007],[s*.094,-.062,.42,.006],[s*.074,-.066,.66,.005],[s*.058,-.05,.88,.004]],14,5),0x16100c);for(let i=0;i<5;i++)R.ta(coneG(.009,.03,5),0xf4efe6,[s*(.094-i*.009),-.072,.34+i*.11],[Math.PI,0,0]);
    R.ta(tabung([[s*.16,.18,-.05,.035],[s*.22,.28,-.25,.025],[s*.24,.32,-.45,.012]],10,6),(x,y,z)=>[...campur(hexC(0x6a4a2a),hexC(0xf0d890),halus(-.05,-.4,z)),0])});
  // mahkota tanduk (balung) di atas moncong, ciri Sembrani
  R.ta(tabung([[0,.22,.1,.1],[0,.22,.4,.08],[0,.16,.7,.04]],14,10),(x,y,z)=>[...campur(hexC(0xf0e0a8),hexC(0xe0a526),halus(.1,.6,z)),0]);
  R.ta(sphG(1,16,12),(x,y,z)=>[...campur(hexC(mk),hexC(0xf0c040),halus(-.2,.25,z)),.05],[0,.3,.2],[-.2,0,0],[.1,.12,.38]);
  mata(R,.165,.1,.13,.07,0xe8a020,{ry:.9,lid:bl,buka:.62,ty:1,putih:0x2a1a10});[-1,1].forEach(s=>{for(let i=0;i<4;i++)R.ta(cylG(.006,.002,.07,4),0x101010,[s*.2,.17,.13+i*.025],[-.6,0,s*.5])});
  // jambul bulu kecil di tengkuk
  for(let i=0;i<5;i++)R.ta(bulu(.35,.05,.2),warnaBulu(bl,pt,.35),[0,.2,-.15-i*.06],[-2.4+i*.12,0,0])});
 // sayap: tulang lengan dan bulu terbang berlapis, ujungnya putih
 const sy=[-1,1].map(s=>{const q=grup(b,s*.42,2.15,.8);q.scale.setScalar(1.25);ker(q,K+'-s'+s,rasK({dua:1,sh:20}),R=>{R.ta(tabung([[0,0,0,.14],[s*1.4,.25,-.2,.1],[s*3,.4,-.1,.07],[s*4.6,.3,-.5,.04]],14,8),bl);
    // sendi siku, pergelangan, dan ujung tulang sayap membulat, supaya tidak tampak seperti pipa terpotong saat menekuk
    [[1.4,.25,-.2,.112],[3,.4,-.1,.082],[4.6,.3,-.5,.046]].forEach(([x,y,z,r])=>R.ta(sphG(1,12,10),bl,[s*x,y,z],[0,0,0],[r,r,r]));
   for(let i=0,N=lt?12:24;i<N;i++){const u=i/(N-1),x=s*(4.6-u*4.3),z=-.5+u*.35-(1-u)*.2,L=2.1+1.4*Math.sin(u*Math.PI*.8+.4)-(u>.8?.8:0);R.ta(bulu(L,lt?.7:.5,.05),warnaBulu(bl,pt,L),[x,.28-.05*u,z],[-Math.PI/2+.05,0,-s*(.75-u*.8)],[1,1,1])}
   for(let i=0,N=lt?6:14;i<N;i++){const u=i/(N-1),x=s*(4.2-u*3.9);R.ta(bulu(1.2,.3,.03),warnaBulu(bl,0x4a4a52,1.2),[x,.36,-.08],[-Math.PI/2+.1,0,-s*(.75-(4.6-Math.abs(x))/4.3*.8)])}
   for(let i=0,N=lt?0:10;i<N;i++){const u=i/9,x=s*(3.6-u*3.3);R.ta(bulu(.6,.16,.02),warnaBulu(bl,0x2c2c34,.6),[x,.43,.08],[-Math.PI/2+.15,0,-s*(.75-(4.6-Math.abs(x))/4.3*.8)])}});return q});
 // ekor kipas bulu panjang
 ker(b,K+'-e',rasK({dua:1,sh:20}),R=>{for(let i=0;i<9;i++){const a=(i-4)*.17,L=2.2-Math.abs(i-4)*.12;R.ta(bulu(L,.22,.03),(x,y)=>{const u=y/L;return[...hexC(u>.55&&u<.72?bl:pt),0]},[Math.sin(a)*.25,1.9,-6.7],[-Math.PI/2+.25,0,a])}});
 // kaki belakang bercakar
 const SK=kulit({pola:'sisik',sk:4,tb:.03,ku:.45,sh:40,sp:0x3a3a3a,rim:.3});
 const kd=[-1,1].map(s=>{const q=grup(b,s*.3,1.6,1.25);ker(q,K+'-kd'+s,SK,R=>{R.ta(tabung([[0,.05,0,.24],[0,-.25,.12,.21],[0,-.5,.18,.15],[0,-.95,.05,.1],[0,-1.4,.15,.08]],18,12),bl);R.ta(sphG(1,12,10),bl,[0,-.52,.2],[0,0,0],[.12,.14,.13]);R.ta(sphG(1,12,10),bl,[0,-.2,.05],[.3,0,0],[.2,.26,.22]);for(let i=0;i<3;i++)R.ta(tabung([[0,-1.43,.15,.035],[(i-1)*.07,-1.5,.3,.025],[(i-1)*.09,-1.52,.38,.01]],6,5),0x3a2a1a)});return q});
 const kk=[-1,1].map(s=>{const q=grup(b,s*.36,1.55,-.95);ker(q,K+'-k'+s,SK,R=>{R.ta(tabung([[0,.05,0,.28],[0,-.3,.16,.25],[0,-.55,.2,.17],[0,-.95,-.08,.11],[0,-1.4,.12,.085]],18,12),bl);R.ta(sphG(1,12,10),bl,[0,-.25,.1],[.3,0,0],[.25,.32,.27]);R.ta(sphG(1,12,10),bl,[0,-.58,.2],[0,0,0],[.13,.15,.14]);for(let i=0;i<3;i++)R.ta(tabung([[0,-1.43,.12,.04],[(i-1)*.08,-1.5,.3,.03],[(i-1)*.1,-1.52,.4,.012]],6,5),0x3a2a1a);R.ta(tabung([[0,-1.43,.1,.035],[0,-1.5,-.08,.015]],5,4),0x3a2a1a)});return q});
 // pelana rotan, kain tenun, dan tali kendali
 ker(b,K+'-p',rasL({sh:40}),R=>{const W=(x,y,z)=>{const q=Math.sin(x*60)*Math.sin(z*60);return hexC(q>0?0xc8a060:0x9a7040)};R.ta(bubut([[.0,.0],[.38,.0],[.42,.08],[.36,.14],[.0,.12]],24),W,[0,2.44,.55],[0,0,0],[1,1,1.3]);R.ta(kotakB(.95,.03,.8,.01),argKain(0x7a2e2a,0xe0a526),[0,2.4,.5],[.02,0,0]);
  [-1,1].forEach(s=>{R.ta(tabung([[s*.3,2.58,.75,.012],[s*.3,2.9,1.6,.012],[s*.24,3.2,2.5,.01],[s*.2,3.42,3.2,.01]],16,5),0x5a3a20);R.ta(TRS(1,.15,6,16),0xe0a526,[s*.2,3.42,3.2],[0,Math.PI/2,0],[.05,.05,.05])});
  R.ta(TRS(1,.06,6,30),0x5a3a20,[0,2.0,.5],[Math.PI/2+.05,0,0],[.6,.58,.58]);R.ta(TRS(1,.08,6,30),0x5a3a20,[0,3.1,2.8],[Math.PI/2-.7,0,0],[.27,.27,.27])});
 const s0=v===2?.72:1;b.scale.setScalar(s0);G.userData.h=4.2*s0;G.userData.duduk=[0,2.56*s0,.55*s0];
 G.userData.gerak=(t,k=0)=>{const f=k>.5?t/220:t/900,a=k>.5?.55*Math.sin(f):.08*Math.sin(f)-.15;sy.forEach((q,i)=>{q.rotation.z=(i?1:-1)*a;q.rotation.y=(i?1:-1)*(k>.5?.12:1.35);q.rotation.x=k>.5?0:-.12});b.position.y=k>.5?.18*Math.sin(f-1):.03*Math.sin(t/700);kp.rotation.x=.08*Math.sin(t/1300);kp.rotation.y=k>.5?0:.25*Math.sin(t/2100);kk.forEach((q,i)=>q.rotation.x=k>.5?.9:0);kd.forEach(q=>q.rotation.x=k>.5?.7:.05*Math.sin(t/1100))};
 G.userData.gerak(0,0);return G}

/* ---------- Bahari: naga laut bersirip (ilham pari manta dan ular laut) ---------- */
function argBahari(v=0){const G=new THREE.Group(),b=new THREE.Group(),pg=[0x1d5a63,0x2a6a70,0x24606a][v%3],pr=[0xeaf2ee,0xf4efe6,0xe6efe8][v%3],K='bhr'+v;G.add(b);
 const M=kulit({pola:'sisik',sk:2.2,tb:.012,ku:.32,sh:110,sp:0xbfe8e8,rim:.6});
 // badan pipih memanjang
 kul(b,K,.07,M,S=>{argRa(S,[[0,.86,3.6,.27],[.08,.83,2.8,.44],[.12,.8,1.6,.58],[0,.75,.2,.58],[-.14,.7,-1.2,.46],[-.2,.62,-2.6,.32],[-.05,.55,-3.9,.2],[.18,.5,-5.0,.1],[.3,.48,-5.75,.04]],pg,{k:.15},32);S.el(0,.66,1.0,.78,.2,1.3,pg,{k:.3});
  S.cat=(x,y,z,c)=>{const pe=halus(.66,.5,y);let k=campur(c,hexC(pr),pe);const bt=Math.sin(x*7+v)*Math.sin(z*5.3+x*2)>.75&&pe>.5;if(bt)k=campur(k,hexC(0x1a3a40),.55);const pu=.5+.5*Math.sin(z*3.1+Math.sin(x*4));k=campur(k,[.78,.95,.95],halus(.7,1,pu)*(1-pe)*.25);return[...k,0]}});
 // kepala tumpul, sungut panjang
 const kp=grup(b,0,.9,3.72);ker(kp,K+'-h',rasL({sh:110,sp:0xbfe8e8}),R=>{const sis=(x,y,z)=>{const q=Math.sin(z*36+x*36)*Math.sin(z*36-x*36);return[...hexC(y<-.1?pr:q>.5?terang(pg,.3):pg),0]};R.ta(sphG(1,22,16),sis,[0,0,0],[0,0,0],[.32,.25,.36]);
  // moncong naga laut: panjang dan sedikit pipih, rahang bawah, lubang hidung di atas, gigi kecil
  R.ta(tabung([[0,.02,.2,.21],[0,0,.55,.15],[0,-.02,.85,.1],[0,-.04,1.02,.06]],22,14),sis,[0,0,0],[0,0,0],[1.15,.8,1]);R.ta(tabung([[0,-.13,.2,.15],[0,-.17,.6,.09],[0,-.17,.9,.05]],18,12),pr,[0,0,0],[0,0,0],[1.1,.8,1]);
  [-1,1].forEach(s=>{R.ta(sphG(1,8,6),0x0a1a1a,[s*.05,.07,.96],[0,0,0],[.02,.012,.025]);for(let i=0;i<7;i++)R.ta(coneG(.012,.04,5),0xf4efe6,[s*(.11-i*.008),-.1,.35+i*.08],[Math.PI,0,0]);
   R.ta(tabung([[s*.2,.14,.1,.03],[s*.15,.08,.5,.02],[s*.08,.06,.8,.01]],10,5),gelap(pg,.7))});
  mata(R,.24,.1,.16,.07,0x7af0e0,{ry:1.0,lid:pg,buka:.8,ty:1,putih:0x0a2a2a});
  // sirip pipi berjari seperti kipas
  [-1,1].forEach(s=>{for(let i=0;i<4;i++)R.ta(coneG(.02,.34-i*.05,6),0x7ad8d0,[s*(.28+i*.01),.02-i*.06,-.12-i*.04],[-.9-i*.15,0,s*(1.3+i*.12)],1,{g:.06})});
  [-1,1].forEach(s=>{R.ta(tabung([[s*.2,-.05,.28,.03],[s*.45,-.12,.6,.022],[s*.7,-.3,.75,.014],[s*.9,-.55,.7,.006]],14,6),0xd8e8e0);R.ta(tabung([[s*.12,.12,.15,.04],[s*.2,.3,-.15,.03],[s*.22,.35,-.45,.01]],10,6),(x,y,z)=>[...campur(hexC(0x8a5a1a),hexC(0xf0c060),halus(0,.3,y)),0])})});
 // dua pasang sirip lebar
 const sp=(L,W_)=>gget('bhsp'+L+W_,()=>{const s=new THREE.Shape();s.moveTo(0,.6*W_);s.bezierCurveTo(.4*L,.55*W_,.85*L,.2*W_,L,-.15*W_);s.bezierCurveTo(.7*L,-.2*W_,.35*L,-.55*W_,0,-.6*W_);s.lineTo(0,.6*W_);const g=new THREE.ShapeGeometry(s,16);g.rotateX(-Math.PI/2);return g});
 const fin=[[1.0,3.2,2.2],[-1.6,1.9,1.4]].flatMap(([z,L,W_],j)=>[-1,1].map(s=>{const q=grup(b,s*.45,.72,z);ker(q,K+'-f'+j+s,rasK({dua:1,sh:90,sp:0x9adada}),R=>{R.ta(sp(L,W_),(x,y,z_)=>{const u=Math.abs(x)/L;return[...campur(hexC(pg),hexC(0x7ad8d0),halus(.4,1,u)),halus(.85,1,u)*.25]},[0,0,0],[0,0,0],[s,1,1])});return q}));
 // ekor bersirip tipis dan sirip punggung yang berderet mengikuti lengkung badan
 ker(b,K+'-e',rasK({dua:1,sh:90}),R=>{R.ta(sp(1.2,.6),0x7ad8d0,[.3,.5,-5.65],[0,Math.PI/2,Math.PI/2],[1,1,1]);R.ta(sp(1.2,.6),0x7ad8d0,[.3,.5,-5.65],[0,-Math.PI/2,Math.PI/2],[1,1,1]);
  const C_=new THREE.CatmullRomCurve3([[.08,.83,2.8],[.12,.8,1.6],[0,.75,.2],[-.14,.7,-1.2],[-.2,.62,-2.6],[-.05,.55,-3.9],[.18,.5,-5.0]].map(q=>new THREE.Vector3(...q))),W=[.44,.58,.58,.46,.32,.2,.1];
  const sf=gget('bhds',()=>{const q=new THREE.Shape();q.moveTo(-.3,0);q.quadraticCurveTo(-.1,.28,.25,.42);q.quadraticCurveTo(.12,.2,.3,0);q.lineTo(-.3,0);return new THREE.ShapeGeometry(q,10)});
  for(let i=0;i<14;i++){const u=i/13,p_=C_.getPoint(u),t_=C_.getTangent(u),r=W[Math.min(6,Math.floor(u*6))],k=.6+.6*Math.sin(u*Math.PI);R.ta(sf,(x,y)=>[...campur(hexC(pg),hexC(0x7ad8d0),halus(0,.3,y)),halus(.2,.4,y)*.2],[p_.x,p_.y+r*.88,p_.z],[0,Math.atan2(t_.x,t_.z)-Math.PI/2,0],[k,k,k])}});
 // pelana anyaman di punggung
 ker(b,K+'-p',rasL({sh:40}),R=>{const W=(x,y,z)=>hexC(Math.sin(x*60)*Math.sin(z*60)>0?0xc8a060:0x9a7040);R.ta(bubut([[.0,.0],[.36,.0],[.4,.07],[.34,.12],[0,.1]],24),W,[0,1.32,1.6],[0,0,0],[1,1,1.3]);R.ta(kotakB(.9,.03,.7,.01),argKain(0x2f5a5e,0xe0a526),[0,1.28,1.55]);[-1,1].forEach(s=>R.ta(tabung([[s*.3,1.4,1.8,.012],[s*.26,1.2,2.6,.012],[s*.18,.95,3.3,.01]],10,5),0x5a3a20))});
 G.userData.h=1.6;G.userData.duduk=[0,1.42,1.6];
 G.userData.gerak=(t,k=0)=>{const f=t/(k>.5?260:700),a=(k>.5?.35:.14)*Math.sin(f);fin.forEach((q,i)=>{const s=i%2?1:-1;q.rotation.z=s*a*(i<2?1:.7);q.rotation.x=.08*Math.sin(f+i)});b.position.y=(k>.5?.12:.05)*Math.sin(f+1);kp.rotation.y=.12*Math.sin(t/1600)};
 G.userData.gerak(0,0);return G}

/* ---------- Si Rukun: anak naga bersayap berbulu dan bersirip ---------- */
function argRukun(){const G=new THREE.Group(),b=new THREE.Group(),bl=0x2f6a72,pt=0xf2ead6,em=0xf0c040,K='rkn2';G.add(b);
 // badan gemuk berleher lengkung, empat kaki pendek bercakar, ekor panjang; sisik kecil di seluruh badan
 kul(b,K,.022,kulit({pola:'sisik',sk:13,tb:.012,ku:.22,sh:50,sp:0x5a7a7a,rim:.45}),S=>{argRa(S,[[0,.98,.5,.085],[0,.86,.38,.105],[0,.72,.22,.15],[0,.6,.02,.2],[0,.56,-.22,.21],[0,.52,-.45,.16],[0,.45,-.68,.11],[0,.38,-.92,.075],[0,.35,-1.14,.05],[0,.38,-1.32,.03],[0,.45,-1.45,.016]],bl,{k:.08},32);
  S.el(0,.5,-.08,.17,.15,.24,pt,{k:.1});
  // kaki depan dan belakang dengan telapak membulat
  S.ka([.12,.55,.12],[.14,.1,.18],.08,.06,bl,{m:1,k:.05}).el(.14,.06,.21,.065,.05,.085,bl,{m:1,k:.05}).el(.15,.48,-.32,.1,.13,.12,bl,{m:1,k:.06}).ka([.16,.4,-.33],[.16,.1,-.24],.075,.058,bl,{m:1,k:.05}).el(.16,.055,-.19,.068,.05,.09,bl,{m:1,k:.05});
  S.cat=(x,y,z,c)=>{let k=campur(c,hexC(pt),halus(.5,.38,y+Math.max(0,z-.1)*-.0)*halus(.06,.13,Math.abs(x)+.0)*0);k=campur(c,hexC(gelap(bl,.7)),halus(.1,.02,Math.abs(x))*halus(.5,.7,y+(z<0?0:z*.4))*.35);return[...k,0]}});
 // kepala besar khas bayi: tengkorak bulat, moncong pendek, mahkota kecil keemasan (dari Pawana) dan sirip pipi (dari Ranu)
 const kp=grup(b,0,1.02,.55);ker(kp,K+'-h',rasL({sh:70,sp:0x6a8a8a}),R=>{const sis=(x,y,z)=>{const q=Math.sin(z*60+x*60)*Math.sin(z*60-x*60);return[...hexC(y<-.06&&z>.05?pt:q>.55?terang(bl,.25):bl),0]};
  R.ta(sphG(1,24,18),sis,[0,.02,0],[0,0,0],[.17,.15,.17]);R.ta(tabung([[0,-.01,.08,.11],[0,-.03,.2,.085],[0,-.05,.29,.055]],18,12),sis);R.ta(tabung([[0,-.08,.08,.08],[0,-.1,.2,.055],[0,-.1,.26,.03]],14,10),pt);
  R.ta(tabung([[0,.12,.02,.04],[0,.14,.12,.035],[0,.1,.22,.012]],12,8),em);[-1,1].forEach(s=>{R.ta(coneG(.022,.08,8),em,[s*.07,.15,-.07],[-.7,0,s*.35]);R.ta(sphG(1,8,6),0x0a1a1a,[s*.03,-.0,.29],[0,0,0],[.012,.008,.01]);
   for(let i=0;i<3;i++)R.ta(coneG(.012,.12-i*.025,6),0x7ad8d0,[s*.15,.0-i*.035,-.04-i*.02],[-.9,0,s*(1.25+i*.15)],1,{g:.08});R.ta(sphG(.022,8,6),0xe07060,[s*.11,-.04,.12],[0,0,0],[1,.5,.6])});
  mata(R,.085,.04,.1,.05,0xe8a020,{ry:.55,lid:bl,buka:.95,ty:1.1,putih:0x1a1008});
  // sungut pendek seperti Bahari
  [-1,1].forEach(s=>R.ta(tabung([[s*.06,-.04,.26,.01],[s*.13,-.08,.32,.007],[s*.18,-.15,.33,.003]],8,4),0xd8e8e0))});
 // sayap kecil berbulu (dari Pawana)
 const sy=[-1,1].map(s=>{const q=grup(b,s*.13,.76,.08);ker(q,K+'-s'+s,rasK({dua:1,sh:20}),R=>{R.ta(tabung([[0,0,0,.03],[s*.25,.12,-.05,.022],[s*.5,.1,-.15,.012]],8,5),bl);for(let i=0;i<8;i++){const u=i/7;R.ta(bulu(.42+.18*Math.sin(u*2.6),.13,.04),warnaBulu(bl,pt,.6),[s*(.5-u*.45),.1,-.12],[-Math.PI/2+.15,0,-s*(.6-u*.7)])}});return q});
 // duri lembut di punggung, cakar, dan sirip ekor (dari Ranu)
 ker(b,K+'-d',rasL({sh:60}),R=>{const C_=new THREE.CatmullRomCurve3([[0,.86,.38],[0,.72,.22],[0,.6,.02],[0,.56,-.22],[0,.52,-.45],[0,.45,-.68],[0,.38,-.92],[0,.35,-1.14]].map(q=>new THREE.Vector3(...q))),W=[.105,.15,.2,.21,.16,.11,.075,.05];for(let i=0;i<14;i++){const u=i/13,p_=C_.getPoint(u),r=W[Math.min(7,Math.floor(u*7))];R.ta(coneG(.02+r*.08,.05+r*.25,6),em,[0,p_.y+r*.92,p_.z],[-.4,0,0])}
  [[.14,.07,.21],[-.14,.07,.21],[.16,.06,-.19],[-.16,.06,-.19]].forEach(([x,y,z])=>{for(let i=0;i<3;i++)R.ta(coneG(.009,.035,5),0xf4efe6,[x+(i-1)*.025,y-.025,z+.07],[Math.PI/2,0,0])})});
 const ek=grup(b,0,.45,-1.45);ker(ek,K+'-e',rasK({dua:1,sh:90}),R=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(.16,-.05,.2,-.24);sh.quadraticCurveTo(.06,-.16,0,-.3);sh.quadraticCurveTo(-.06,-.16,-.2,-.24);sh.quadraticCurveTo(-.16,-.05,0,0);const g=new THREE.ShapeGeometry(sh,10);g.rotateY(Math.PI/2);g.rotateX(-Math.PI/2+.4);R.ta(g,0x7ad8d0,[0,0,0],[0,0,0],[1,1,1],{g:.08})});
 G.userData.h=1.2;G.userData.gerak=(t,k=0)=>{const f=t/(k>.5?160:600);sy.forEach((q,i)=>{q.rotation.z=(i?1:-1)*(k>.5?.6*Math.sin(f):.1*Math.sin(f)-.15);q.rotation.y=(i?1:-1)*(k>.5?.1:.9)});ek.rotation.y=.3*Math.sin(f*1.1);b.position.y=.03*Math.sin(t/500)+(k>.5?.3:0);kp.rotation.y=.3*Math.sin(t/1200);kp.rotation.x=.08*Math.sin(t/900)};G.userData.gerak(0,0);return G}
