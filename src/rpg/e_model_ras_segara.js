/* =====================================================================
   BANGSA SEGARA v2.91 — manusia ikan di laut Pilar Mas (Bumi). Panduan rancangannya: docs/ras/segara.md.
   rasBuat('segara',{v}) dan ragamnya, sama seperti e_model_ras.js: kaki di y=0, menghadap +z.
     segara           warga biasa (v 0 teal-koral, 1 nila-kuningan, 2 pasir-lamun)
     segara_raja      Prabu Arung: mahkota karang, janggut insang, Trisula Tiga Arus
     segara_ratu      Ratu Lirih: sirip mahkota ungu, tiara mutiara
     segara_cucut     suku Cucut: sirip runcing, tombak bercabang dua
     segara_lentera   suku Lentera: kulit pucat, lampu kecil di dahi
     malih            Nini Malih, gurita tua yang suka menyamar
   Ciri yang membedakan dari Tirta (duyung) dan Pendar (ubur-ubur): berdiri di dua kaki dayung,
   sirip mahkota dari dahi ke tengkuk, insang berjumbai di pipi, sirip lengan, ekor pendek bercabang.
   sgrKuda(v) membuat Kuda Segara (tunggangan), dipakai di kota dan kegiatan Balap Arus.
   ===================================================================== */
const SGRW={kulit:[0x2f8f9a,0x3a5fae,0xb08f62],sirip:[0xff7f5c,0xd9a441,0x5fae7a],perut:[0xf4efe6,0xe6eef8,0xf2e6c8],mata:[0x2fd8e0,0xf2b632,0x9ae05a]};
Object.assign(RASH,{segara:2.2,segara_raja:2.5,segara_ratu:2.3,segara_cucut:2.25,segara_lentera:2.15,malih:1.5});
const sgrM=()=>kulit({pola:'sisik',sk:2.4,tb:.012,ku:.38,sh:90,sp:0x88ccdd,rim:.55});
// sirip bergaris jari-jari: pangkal berwarna a, ujung b
const sgrSirip=(a,b,L,g=0)=>warnaBulu(a,b,L,0,g);
function sgrBadan(b,g,v,o={}){const sk=o.sk!==undefined?o.sk:rasPil(SGRW.kulit,v),sp=o.sp!==undefined?o.sp:rasPil(SGRW.sirip,v),pr=o.pr!==undefined?o.pr:rasPil(SGRW.perut,v),K='segara'+(o.k||'')+v,F=sgrSirip(sp,terang(sp,.55),.4,.08);
 // badan: dada, pinggang, perut terang, leher, bahu
 kul(b,K,.042,sgrM(),S=>{S.el(0,1.36,0,.25,.3,.18,sk,{k:.09}).el(0,1.05,0,.2,.2,.16,sk,{k:.08}).el(0,1.3,.1,.16,.25,.09,pr,{k:.06,so:.02}).ka([0,1.6,0],[0,1.76,.02],.085,.075,sk,{k:.04}).el(.25,1.56,0,.11,.09,.11,sk,{m:1,k:.07});
  S.cat=(x,y,z,C)=>{const s=halus(.03,-.1,z);return[...campur(C,campur(hexC(sk),[.75,1,1],.3),s*.35*(.6+.4*Math.sin(y*40+Math.abs(x)*30))),0]}});
 // selendang lamun bermotif gelombang, sabuk mutiara
 ker(b,K+'-a',rasL({sh:60}),R=>{const W=(x,y,z)=>{const q=Math.sin(Math.atan2(x,z)*6+y*30);return q>.55?hexC(0xf4efe6):q>.1?hexC(o.kain||0xd9a441):hexC(gelap(o.kain||0xd9a441,.55))};R.ta(TRS(.2,.05,8,26),W,[0,1.02,0],[Math.PI/2,0,0],[1.02,.82,1]);for(let i=0;i<9;i++){const a=(i-4)*.33;R.ta(sphG(.026,8,6),0xfffaf0,[Math.sin(a)*.21,.97,Math.cos(a)*.17],[0,0,0],1,{g:.25})}R.ta(kotakB(.13,.42,.035,.015),W,[-.12,.78,.16],[.08,0,-.1])});
 // kepala
 const kp=grup(b,0,1.74,.02);kul(kp,K+'-h',.034,rasK({sh:70}),S=>S.el(0,.2,0,.17,.2,.18,sk,{k:.05}).el(0,.11,.12,.13,.09,.1,terang(sk,.12),{k:.04}).el(.14,.12,.04,.05,.07,.06,sk,{m:1,k:.03}).el(0,.06,.14,.1,.05,.07,pr,{k:.03}));
 ker(kp,K+'-hk',rasL({sh:90,dua:1}),R=>{mata(R,.085,.23,.15,.058,o.mata||rasPil(SGRW.mata,v),{ry:.32,lid:sk,buka:.86,ty:1.2,putih:0xeafcff});bibir(R,0,.075,.175,.045,.012,0x7a3a4a,{lidah:0});
  // sirip mahkota: kipas dari dahi ke tengkuk
  const n=o.runcing?5:7;for(let i=0;i<n;i++){const t=-.35+i*(1.7/(n-1)),L=(o.runcing?.4:.3)-.025*i;R.ta(bulu(L,o.runcing?.06:.085,.16),sgrSirip(o.mahkota||sp,terang(o.mahkota||sp,.6),L,.1),[0,.2+.17*Math.cos(t),.02-.17*Math.sin(t)],[-t,Math.PI/2,0])}
  // insang berjumbai di pipi
  [-1,1].forEach(s=>{for(let i=0;i<3;i++)R.ta(bulu(.15-.02*i,.06,.25),sgrSirip(terang(sk,.2),sp,.15,.05),[s*.165,.17-i*.05,-.02],[-.2-.1*i,0,-s*(1.25+.12*i)])})});
 // lengan dengan sirip siku
 const tg=rasDua(b,K+'-t',.3,1.56,0,.034,sgrM(),(S,s)=>S.ra([[0,0,0,.066],[s*.06,-.3,0,.05],[s*.04,-.56,.12,.04]],sk,{k:.03}).el(s*.04,-.62,.17,.05,.06,.065,sk,{k:.03}).el(s*.05,-.66,.22,.045,.025,.04,terang(sp,.2),{k:.02}));
 tg.forEach((q,i)=>{const s=i?1:-1;ker(q,K+'-af'+s,rasL({dua:1,sh:80}),R=>R.ta(bulu(.32,.09,.22),F,[s*.06,-.3,-.03],[2.5,0,-s*.25]))});
 // kaki berakhir telapak dayung, sirip kecil di betis
 const kk=rasDua(b,K+'-k',.13,.92,0,.04,sgrM(),(S,s)=>S.ka([0,0,0],[0,-.45,.04],.11,.08,sk,{k:.05}).ka([0,-.45,.04],[0,-.84,-.02],.075,.055,sk,{k:.04}).el(0,-.9,.13,.085,.032,.21,sp,{k:.04}));
 kk.forEach((q,i)=>{const s=i?1:-1;ker(q,K+'-kf'+s,rasL({dua:1}),R=>R.ta(bulu(.2,.06,.2),F,[s*.05,-.5,-.05],[2.7,0,-s*.2]))});
 // ekor pendek bercabang di punggung bawah
 ker(b,K+'-e',rasL({dua:1,sh:80}),R=>[-1,1].forEach(s=>R.ta(bulu(.4,.15,.15),F,[s*.05,.96,-.15],[-2.25,0,-s*.38])));
 const ay=rasAyun(kk,tg,kp);g.userData.gerak=(t,j,c)=>{ay(t,j,c);b.position.y=.025*Math.sin(t/700)};return{kp,tg,kk,sk,sp}}

RASM.segara=(b,g,v)=>{sgrBadan(b,g,v)};
RASM.segara_raja=(b,g,v)=>{const B=sgrBadan(b,g,v,{k:'raja',sk:0x2a7f8c,sp:0xff7f5c,kain:0xd9a441,mata:0xf2b632});
 ker(B.kp,'segara-raja-m'+v,rasL({sh:110}),R=>{R.ta(TRS(.175,.03,8,28),0xd9a441,[0,.33,0],[Math.PI/2-.12,0,0]);for(let i=0;i<7;i++){const a=(i-3)*.42;R.ta(coneG(.035,.2-.03*Math.abs(i-3),6),i%2?0xff7f5c:0xd9a441,[Math.sin(a)*.17,.43,Math.cos(a)*.15],[-.15*Math.cos(a),0,-.25*Math.sin(a)])}R.ta(sphG(.04,10,8),0x7af0ff,[0,.36,.18],[0,0,0],1,{g:.8});
  // janggut dari rumbai insang
  for(let i=0;i<5;i++){const a=(i-2)*.28;R.ta(bulu(.3+.04*(2-Math.abs(i-2)),.07,.2),sgrSirip(0xf4efe6,0x9ae8f0,.3,.05),[Math.sin(a)*.08,.04,.13],[Math.PI-.25,a*.5,0])}});
 // Trisula Tiga Arus di tangan kanan
 const ts=grup(B.tg[1],.05,-.6,.18);ker(ts,'segara-raja-ts',rasL({sh:120,sp:0xffe8b0}),R=>{R.ta(cylG(.028,.028,2.6,10),0xd9a441,[0,.35,0]);R.ta(sphG(.06,12,8),0xd9a441,[0,1.62,0]);[[-1,0x7ab8ff],[0,0xffffff],[1,0xffa860]].forEach(([s,c])=>{R.ta(tabung([[0,1.62,0,.026],[s*.14,1.72,0,.022],[s*.15,1.98,0,.016],[s*.15,2.12,0,.004]],10,6),0xd9a441);R.ta(sphG(.035,8,6),c,[s*.15,2.0,0],[0,0,0],1,{g:1})})});
 const f=g.userData.gerak;g.userData.gerak=(t,j,c)=>{f(t,j*.7,c);B.tg[1].rotation.x=-.35+.05*Math.sin(t/900)}};
RASM.segara_ratu=(b,g,v)=>{const B=sgrBadan(b,g,v,{k:'ratu',sk:0x3a6fae,sp:0x7a4fb0,mahkota:0x9a6fe0,kain:0xf4efe6,mata:0x9ae8ff});
 ker(B.kp,'segara-ratu-m'+v,rasL({sh:120}),R=>{for(let i=0;i<11;i++){const a=(i-5)*.26;R.ta(sphG(.028,8,6),0xfffaf0,[Math.sin(a)*.17,.36-.02*Math.abs(i-5),Math.cos(a)*.16],[0,0,0],1,{g:.4})}R.ta(sphG(.05,12,8),0xffd8f0,[0,.38,.17],[0,0,0],1,{g:.7})});
 ker(b,'segara-ratu-s'+v,rasL({dua:1}),R=>[-1,1].forEach(s=>R.ta(bulu(.9,.16,.08),sgrSirip(0x9a6fe0,0xf4efe6,.9,.15),[s*.2,1.55,-.12],[-2.9,0,-s*.12])))};
RASM.segara_cucut=(b,g,v)=>{const B=sgrBadan(b,g,v,{k:'cucut',sk:rasPil([0x5a6f86,0x4a5f78,0x6a7a8a],v),sp:0x2a3a4e,pr:0xd8dde4,runcing:1,mahkota:0x3a4a62,kain:0x2a3a4e,mata:0xffe06a});
 const tb=grup(B.tg[0],-.05,-.6,.18);ker(tb,'segara-cucut-tb',rasL({sh:90}),R=>{R.ta(cylG(.024,.024,2.3,8),0x6a4a2e,[0,.3,0]);[-1,1].forEach(s=>R.ta(tabung([[0,1.44,0,.024],[s*.09,1.55,0,.02],[s*.1,1.82,0,.004]],8,6),0xc8d0d8))});
 const f=g.userData.gerak;g.userData.gerak=(t,j,c)=>{f(t,j,c);B.tg[0].rotation.x=-.3}};
RASM.segara_lentera=(b,g,v)=>{const B=sgrBadan(b,g,v,{k:'lentera',sk:rasPil([0xb8c8d8,0xc8bcd8,0xb0d0c8],v),sp:0x5a7ab0,pr:0xf4f8ff,kain:0x3a4a7a,mata:0x8af0ff});
 ker(B.kp,'segara-lentera-l'+v,rasL({sh:90}),R=>{R.ta(tabung([[0,.34,.12,.014],[0,.5,.22,.012],[0,.52,.36,.01],[0,.44,.42,.008]],12,6),0x5a7ab0);R.ta(sphG(.06,12,8),0xfff2a0,[0,.4,.44],[0,0,0],1,{g:1})})};

/* ---------- Nini Malih: gurita tua bermata emas ---------- */
RASM.malih=(b,g,v)=>{const w=rasPil([0xc8783a,0xa86a9a,0xb89a5a],v),K='malih'+v;
 kul(b,K,.04,rasK({sh:40,rim:.4}),S=>{S.el(0,.95,-.05,.36,.42,.34,w,{k:.1}).el(0,.52,.05,.3,.18,.28,w,{k:.08});S.cat=(x,y,z,C)=>{const p=Math.sin(x*26+y*9)*Math.sin(y*24)*Math.sin(z*22+x*5);return[...campur(C,[1,.95,.8],halus(.45,.7,p)*.6),0]}});
 ker(b,K+'-k',rasL({sh:60}),R=>{mata(R,.16,.6,.25,.07,0xf2b632,{ry:.6,lid:w,buka:.7,sl:1,putih:0xfff6d8});
  // delapan lengan
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2,c=Math.cos(a),s=Math.sin(a),q=i%2?.1:-.08;R.ta(tabung([[s*.2,.45,c*.2,.09],[s*.42,.2,c*.42,.07],[s*.6,.08+q,c*.6,.05],[s*.72,.12,c*.72,.035],[s*.74,.24,c*.7,.012]],16,8),(x,y,z)=>y<.1&&Math.hypot(x,z)>.3?campur(hexC(w),[1,.9,.85],.5):hexC(w))}
  // selendang ganggang
  R.ta(TRS(.3,.035,8,26),0x3a8a5a,[0,.62,.02],[Math.PI/2+.2,0,0],[1,.95,1])});
 g.userData.gerak=(t,j,c)=>{b.position.y=.05*Math.sin(t/650);b.rotation.y=.12*Math.sin(t/1400);b.scale.set(1+.03*Math.sin(t/420),1-.03*Math.sin(t/420),1+.03*Math.sin(t/420))}};

/* ---------- Kuda Segara: kepala dan dada kuda, ekor ikan ---------- */
function sgrKuda(v=0){const w=rasPil([0xf4efe6,0x7ac0c8,0xff9a6a],v),s2=rasPil([0x7a4fb0,0x2f8f9a,0xd9a441],v),g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.nc=true;const K='sgkuda'+v,F=sgrSirip(s2,terang(s2,.6),.5,.1);
 kul(b,K,.06,sgrM(),S=>{S.el(0,1.3,.4,.36,.42,.5,w,{k:.12}).ka([0,1.55,.75],[0,2.15,1.05],.22,.16,w,{k:.1}).el(0,2.22,1.22,.16,.17,.3,w,{k:.06}).ka([0,2.18,1.42],[0,2.05,1.62],.12,.09,w,{k:.05}).ra([[0,1.2,-.05,.3],[0,1.1,-.6,.22],[0,1.25,-1.15,.15],[0,1.55,-1.55,.09],[0,1.85,-1.7,.05]],w,{k:.08});S.cat=(x,y,z,C)=>z<-.2?[...campur(C,hexC(s2),.25+.25*Math.sin(z*14)),0]:C});
 ker(b,K+'-s',rasL({dua:1,sh:80}),R=>{mata(R,.12,2.3,1.32,.05,0x2a1a3a,{ry:.9,lid:w,buka:.8});for(let i=0;i<6;i++){const u=i/5;R.ta(bulu(.32,.1,.2),F,[0,2.35-.55*u,1.08-.3*u],[-.6-.5*u,Math.PI/2,0])}[-1,1].forEach(s=>{R.ta(bulu(.55,.24,.12),F,[s*.04,1.9,-1.72],[-1.9,0,-s*.55]);/* kaki depan bersirip */R.ta(tabung([[s*.2,1.05,.7,.08],[s*.22,.65,.85,.06],[s*.2,.4,.75,.045]],10,7),w);R.ta(bulu(.3,.14,.2),F,[s*.21,.42,.74],[2.4,0,-s*.2])})});
 g.userData.gerak=(t)=>{b.position.y=.12*Math.sin(t/500);b.rotation.x=.05*Math.sin(t/500+1)};return g}
