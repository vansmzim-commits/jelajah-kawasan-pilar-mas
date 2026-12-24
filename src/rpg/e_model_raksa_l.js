/* =====================================================================
   ELANG v2.44 — burung perang mekanis dari lembar desain bos:
   zirah putih dan kelabu muda, rangka kelabu gelap dan hitam, hiasan emas,
   mata dan lampu sensor merah, pendorong biru, polong rudal oranye di atas sayap,
   meriam rel ganda di bawah sayap, cakar tempur emas.
   Nama sendi sama dengan rkElang lama: td/pg, lh, kp, rh, kk, sy[i].u, ph, lt.
   ===================================================================== */
const ELW={w:0xf2f4f6,lg:0xbcc3cc,dg:0x3b414a,hk:0x17191d,au:0xd9a22c,au2:0xa87a1a,m:0xff2a2a,bl:0x3d9bff,or:0xff7a1a},EMA={g:-.72};
// badan dari irisan yang berjajar ke depan: [z, setengah lebar, y atas, y bawah, siku]
const bdL=(R,k,rows,w,p=[0,0,0],o={})=>R.di(p,o.r,1,q=>badanZ(q,k,rows.map(([z,h,t,b,c=.5])=>[z,h,-b,-t,c]),w,[0,0,0],{...o,r:[Math.PI/2,0,0]}));
// pelat datar dilihat dari atas: titik [x, z]
const atasL=(R,k,T,d,w,p=[0,0,0],o={})=>R.di(p,o.r,1,q=>kepZ(q,k,T,d,w,[0,0,0],{...o,r:[Math.PI/2,0,0],f:o.f}));
// satu bulu pisau: menunjuk ke belakang (-z), ujung emas, tulang gelap di bawahnya
const buluL=(R,L,w,p,ry,col,o={})=>R.di(p,[o.rx||0,ry,o.rz||0],1,q=>{const K=L.toFixed(2)+'_'+w.toFixed(2),t=o.t||.07;
 const T=[[-w,0],[w,0],[w*.96,-L*.6],[w*.6,-L*.9],[w*.08,-L],[-w*.55,-L*.88],[-w,-L*.45]],U=[[w*.97,-L*.7],[w*.6,-L*.9],[w*.08,-L],[-w*.55,-L*.88],[-w*.86,-L*.7]];
 kepZ(q,'lb'+K,T,t,col,[0,0,0],{r:[Math.PI/2,0,0],b:.025});if(o.tip!==0)kepZ(q,'lt'+K,U.map(([x,y])=>[x*1.04,y-.012]),t+.03,ELW.au,[0,0,0],{r:[Math.PI/2,0,0],b:.02,...EMA});
 if(o.m)q.ta(pelat(.05,.03,L*.35,.01),ELW.m,[w*.35,t/2+.01,-L*.42],[0,0,0],1,{g:1});if(!o.np)q.ta(pelat(.06,.06,L*.62,.015),ELW.dg,[0,-t/2-.03,-L*.31],[0,0,0],1,LGM)});
function rkElangL(id,P){const g=new THREE.Group(),r={jenis:'elang',ph:[],lt:[]},M=RKM(),E=ELW,{w,lg,dg,hk,au,m,bl}=E,A=k=>'rk-'+id+'L-'+k;GL_=m;RF=[dg,0x8d96a1,hk];const L=LGM,SM=[0,0,Math.PI/2],HP=[Math.PI/2,0,0];
 const td=r.td=r.pg=grup(g,0,4.6,0);
 kerG(td,A('td'),M,R=>{
  /* rangka hitam di dalam */bdL(R,'ltk',[[-2.05,.26,.2,-.14],[-1.3,.5,.44,-.4],[-.4,.66,.58,-.6],[.5,.68,.6,-.68],[1.2,.56,.56,-.62],[1.62,.4,.5,-.42]],hk,[0,0,0],{b:.05});
  /* cangkang punggung putih berlapis */bdL(R,'ltp',[[-1.85,.3,.36,0,.65],[-1.0,.56,.62,-.06,.62],[-.1,.71,.76,-.08,.6],[.8,.71,.74,-.06,.6],[1.42,.51,.64,0,.62]],w,[0,0,0],{b:.06,ln:[-1.05,-.2,.65]});
  /* dada dan lunas putih */bdL(R,'ltd',[[-.7,.5,.04,-.6,.5],[.2,.64,.1,-.86,.5],[.95,.6,.2,-.95,.55],[1.48,.44,.4,-.78,.6],[1.78,.24,.48,-.46,.6]],w,[0,0,0],{b:.06,ln:[.55,1.2]});
  bdL(R,'ltl',[[-.4,.14,-.7,-.78,.5],[.6,.2,-.86,-.98,.5],[1.4,.14,-.7,-.84,.5]],dg,[0,0,0],{b:.03});
  /* pelat samping kelabu muda dan lampu merah */[-1,1].forEach(s=>{kepZ(R,'lts'+s,[[-1.3,.2],[.3,.36],[1.0,.18],[.9,-.36],[-.2,-.5],[-1.2,-.22]],.14,lg,[s*.66,.02,0],{sisi:1,b:.05,al:1,f:(x,y,z)=>[x,y,z+s*.1*(1-y*y*2)]});
   R.ta(pelat(.05,.06,.9,.015),m,[s*.74,.12,.1],[.06,0,0],1,{g:1});R.ta(pelat(.05,.05,.5,.015),m,[s*.4,.76,.3],[0,s*.18,0],1,{g:1});
   /* sendi pinggul berlensa biru */tutupR(R,s*.68,-.45,-.35,.4,dg,s);R.ta(cylG(.16,.16,.5,18),bl,[s*.72,-.45,-.35],SM,1,{g:1});R.ta(new THREE.TorusGeometry(.24,.04,8,22),au,[s*.9,-.45,-.35],[0,Math.PI/2,0],1,EMA);
   /* pendorong biru di ekor */GL_=bl;nosel(R,s*.3,-.12,-2.12,.3,1.57);GL_=m;R.ta(pelat(.12,.08,.9,.03),au,[s*.62,.5,.95],[0,s*.2,0],1,EMA)});
  /* kerah emas di pangkal leher */R.ta(new THREE.TorusGeometry(.42,.07,8,24),au,[0,.62,1.42],[1.2,0,0],1,EMA);
  /* ekor kipas putih berujung emas */bdL(R,'lte',[[-2.3,.26,.16,-.06],[-1.8,.34,.3,-.12]],dg,[0,0,0],{b:.04,hl:0});
  for(let i=0;i<7;i++){const u=i-3;buluL(R,2.15-Math.abs(u)*.12,.2,[u*.14,.12-Math.abs(u)*.02,-2.15],-u*.17,i%2?lg:w,{rx:.08})}
  for(let i=0;i<4;i++){const u=i-1.5;buluL(R,.95,.2,[u*.2,.22,-1.85],-u*.12,w,{rx:.1,tip:0,np:1,m:i===1||i===2})}});
 /* leher berbulu sisik */const lh=r.lh=grup(td,0,.58,1.42),kp=r.kp=grup(lh,0,.52,.48);
 kerG(lh,A('lh'),M,R=>{R.ta(cylG(.3,.4,1.05,14),hk,[0,.12,.12],[.7,0,0]);for(let i=0;i<4;i++){const y=.5-i*.2,z=.36-i*.1;mukR(R,'lhs'+i,[[-.5+i*.02,.28],[.5-i*.02,.28],[.56,-.05],[.28,-.3],[0,-.42],[-.28,-.3],[-.56,-.05]],.14,i%2?lg:w,[0,y,z],{r:[.45,0,0],b:.04})}
  [-1,1].forEach(s=>{for(let i=0;i<3;i++)buluL(R,.75,.18,[s*(.32+i*.03),.42-i*.18,.0],s*(-.12-i*.06),i%2?lg:w,{rx:-.1,rz:-s*.5,tip:0,np:1,t:.06})})});
 /* kepala elang putih, paruh emas berkait, mata merah */
 kerG(kp,A('kp'),M,R0=>{const R=skalaR(R0,1.2);bdL(R,'lkk',[[-.6,.28,.5,-.02,.7],[-.25,.42,.66,-.22,.6],[.15,.45,.7,-.3,.55],[.5,.37,.6,-.3,.5],[.75,.25,.44,-.24,.5]],w,[0,0,0],{b:.06,ln:[-.25]});
  /* paruh atas emas */bdL(R,'lkp',[[.5,.25,.5,-.14,.6],[.82,.21,.45,-.1,.6],[1.1,.15,.33,-.12,.6],[1.32,.09,.16,-.24,.6],[1.42,.05,-.04,-.42,.6],[1.36,.02,-.22,-.5,.6]],au,[0,0,0],{b:.04,...EMA});
  bdL(R,'lkq',[[.48,.27,.12,-.08,.5],[.72,.25,.1,-.08,.5]],ELW.au2,[0,0,0],{b:.03,...EMA});
  [-1,1].forEach(s=>{/* rongga mata gelap di bawah alis */kepZ(R,'lkg',[[.05,.12],[.62,.2],[.78,.38],[.3,.46],[-.05,.38]],.16,hk,[s*.36,0,0],{sisi:1,b:.04,r:[0,-s*.12,0]});
   /* mata merah menyala dan garis sensor */kepZ(R,'lkm',[[.26,.24],[.7,.29],[.62,.4],[.3,.38]],.12,m,[s*.48,0,0],{sisi:1,b:.02,g:1,r:[0,-s*.2,0]});R.ta(pelat(.04,.04,.6,.01),m,[s*.44,.3,.0],[0,s*.06,0],1,{g:1});
   /* alis tebal menaungi mata */kepZ(R,'lka',[[-.25,.6],[.45,.62],[.92,.46],[.86,.36],[.4,.46],[-.2,.44]],.26,w,[s*.28,0,0],{sisi:1,b:.06,r:[0,-s*.14,s*.12]});
   /* pipi dan bulu rahang */kepZ(R,'lkp'+s,[[.5,.12],[.15,.2],[-.55,.12],[-.8,-.14],[-.25,-.24],[.42,-.12]],.12,w,[s*.4,0,0],{sisi:1,b:.04,r:[0,-s*.1,0]});kepZ(R,'lkr',[[.2,-.02],[-.3,.02],[-.7,-.12],[-.3,-.16]],.08,lg,[s*.44,0,0],{sisi:1,b:.02,r:[0,-s*.12,0]});
   /* bulu runcing di belakang kepala */for(let i=0;i<5;i++){const L2=1.05+i*.14,p=[s*(.08+i*.085),.56-i*.1,-.32-i*.04],ry=s*(-.04-i*.09);buluL(R,L2*.94,.15,[p[0],p[1]-.05,p[2]],ry,dg,{rx:.1-i*.03,rz:-s*.3,tip:0,np:1,t:.05});buluL(R,L2,.15,p,ry,i%2?lg:w,{rx:.13-i*.03,rz:-s*.3,tip:0,np:1,t:.06})}});
  buluL(R,1.1,.17,[0,.62,-.34],0,w,{rx:.14,tip:0,np:1,t:.06})});
 r.rh=grup(kp,0,0,0);kerG(r.rh,A('rh'),M,R0=>bdL(skalaR(R0,1.2),'lkb',[[.45,.2,-.12,-.3,.6],[.9,.14,-.14,-.27,.6],[1.18,.05,-.18,-.24,.6]],ELW.au2,[0,0,0],{b:.03,...EMA}));
 /* tutup kokpit di ubun-ubun */r.kk=grup(kp,0,.79,-.24);r.kkBuka=-1.05;kerG(r.kk,A('kk'),M,R0=>{const R=skalaR(R0,1.2);bdL(R,'lku',[[-.34,.24,.1,-.02,.7],[.1,.3,.12,-.03,.7],[.45,.22,.06,-.04,.7]],w,[0,0,0],{b:.03});R.ta(pelat(.04,.03,.6,.01),m,[0,.12,.05],[0,0,0],1,{g:1})});
 /* sayap: bahu berzirah, polong rudal, meriam rel, bulu pisau */
 r.sy=[-1,1].map(s=>{const sw=grup(td,s*.82,.45,.35),T=(p)=>cerR(p,s);kerG(sw,A('sy'+s),M,R=>{tutupR(R,s*.05,0,0,.44,au,s);R.ta(pelat(2.1,.2,.26,.06),dg,[s*1.08,.02,.22],[0,0,0],1,L);
   atasL(R,'lsb'+s,T([[0,.72],[.9,.78],[1.45,.52],[1.55,.05],[1.12,-.36],[.1,-.42]]),.42,w,[0,.2,0],{b:.1,al:1});atasL(R,'lsc'+s,T([[.2,.8],[1.0,.84],[1.5,.6],[1.44,.54],[1.0,.76],[.2,.72]]),.1,au,[0,.38,0],{b:.03,...EMA});
   R.ta(pelat(.9,.05,.07,.015),m,[s*.78,.43,.12],[0,-s*.2,0],1,{g:1});R.ta(pelat(.6,.05,.07,.015),m,[s*.7,.43,-.12],[0,-s*.2,0],1,{g:1});
   for(let i=0;i<4;i++)atasL(R,'lsk'+s,T([[0,.3],[.42,.26],[.48,-.2],[.2,-.36],[0,-.25]]),.18,i%2?lg:w,[s*(1.3+i*.24),.2-i*.02,.3-i*.03],{b:.05});
   /* polong rudal: dua baris tiga tabung oranye */R.di([s*1.0,.66,.4],[0,0,0],1,q=>{q.ta(pelat(.3,.24,.5,.05),dg,[0,-.18,0]);q.ta(pelat(.64,.42,1.0,.08),lg,[0,0,0]);q.ta(pelat(.68,.1,.92,.03),w,[0,.24,-.02]);q.ta(pelat(.58,.36,.06,.02),hk,[0,0,.51]);
    [-.19,0,.19].forEach(x=>[-.08,.1].forEach(y=>{q.ta(cylG(.075,.075,.06,14),hk,[x,y,.54],HP);q.ta(cylG(.055,.055,.04,12),ELW.or,[x,y,.57],HP,1,{g:1})}));q.ta(pelat(.03,.06,.7,.01),m,[s*.34,.06,0],[0,0,0],1,{g:1})});
   /* meriam rel ganda di bawah sayap */R.di([s*.95,-.26,.5],[0,0,0],1,q=>{q.ta(pelat(.38,.28,1.1,.06),dg,[0,0,0]);q.ta(pelat(.4,.08,.9,.02),w,[0,.16,-.05]);[-.09,.09].forEach(x=>{q.ta(cylG(.06,.06,1.3,12),hk,[x,-.02,1.1],HP);q.ta(cylG(.08,.08,.16,12),dg,[x,-.02,1.7],HP)});q.ta(pelat(.05,.03,.8,.01),m,[0,.21,0],[0,0,0],1,{g:1})});
   /* bulu sekunder dan penutupnya */for(let i=0;i<7;i++)buluL(R,2.4+i*.1,.24,[s*(.3+i*.3),-.02-i*.01,.02],-s*(.03+i*.045),i%2?lg:w);
   for(let i=0;i<7;i++)buluL(R,1.05,.22,[s*(.3+i*.3),.1-i*.008,.12],-s*(.04+i*.05),i%2?w:lg,{tip:0,np:1,m:i===2})});
  const u=grup(sw,s*2.15,.04,.2);u.userData.s=s;kerG(u,A('su'+s),M,R=>{tutupR(R,0,0,0,.28,au,s);R.ta(pelat(3.0,.16,.2,.05),dg,[s*1.5,0,.05],[0,s*.18,0],1,L);
   atasL(R,'lse'+s,T([[0,.42],[1.6,.3],[3.3,-.3],[3.1,-.44],[1.5,.02],[0,.04]]),.22,w,[0,.02,0],{b:.06});atasL(R,'lsf'+s,T([[0,.48],[1.6,.36],[3.36,-.28],[1.6,.28],[0,.4]]),.26,au,[0,.02,0],{b:.03,...EMA});
   for(let i=0;i<9;i++)buluL(R,2.7+i*.13,.24,[s*(.18+i*.34),-.02-i*.01,.06-i*.08],-s*(.2+i*.155),i%2?lg:w);
   for(let i=0;i<6;i++)buluL(R,1.1,.22,[s*(.2+i*.48),.09,.1-i*.09],-s*(.22+i*.2),i%2?lg:w,{tip:0,np:1,m:i===1||i===3})});sw.u=u;return sw});
 /* kaki: paha putih berbulu, betis gelap bercincin emas, cakar tempur emas */
 [-1,1].forEach(s=>{const ph=grup(td,s*.62,-.45,-.35);r.ph.push(ph);kerG(ph,A('ph'+s),M,R=>{badanZ(R,'lph',[[.3,.32,.36,-.4,.6],[-.2,.4,.5,-.48,.6],[-.8,.34,.42,-.38,.6],[-1.32,.22,.28,-.26,.6]],w,[0,0,0],{b:.06,ln:[-.55]});
   for(let i=0;i<3;i++)buluL(R,.9,.17,[s*.22,-.55,.25-i*.3],0,i%2?lg:w,{rx:-1.3,rz:s*.25,tip:0,np:1});sendiR(R,0,-1.5,.1,.25,.5)});
  const lt=grup(ph,0,-1.5,.1);r.lt.push(lt);kerG(lt,A('lt'+s),M,R=>{badanZ(R,'lpb',[[0,.2,.22,-.2],[-.9,.18,.22,-.18],[-1.62,.15,.18,-.16]],dg,[0,0,0],{b:.04});kepZ(R,'lpd',[[-.13,-.15],[.13,-.15],[.16,-.9],[0,-1.05],[-.16,-.9]],.08,lg,[0,0,.2],{b:.03});
   [-.55,-1.35].forEach(y=>R.ta(cylG(.21,.21,.1,16),au,[0,y,0],[0,0,0],1,EMA));R.ta(pelat(.42,.26,.5,.08),hk,[0,-1.72,.04]);R.ta(sphG(.17,14,10),au,[0,-1.66,.04],[0,0,0],1,EMA);
   const jari=(q,sk)=>{q.ta(pelat(.13,.13,.42,.04),dg,[0,0,.18]);q.ta(sphG(.08,12,8),au,[0,0,.4],[0,0,0],1,EMA);q.ta(pelat(.11,.11,.3,.03),hk,[0,-.02,.55]);q.di([0,0,.62],[0,0,0],sk,z=>cakarR(z,0,0,0,1,au,-.72))};
   [-.36,0,.36].forEach(x=>R.di([x*.5,-1.8,.18],[.15,x*1.0,0],1,q=>jari(q,1.2)));R.di([0,-1.8,-.12],[.15,Math.PI,0],1,q=>jari(q,1.0))})});
 RF=[GEL,PRK,GEL2];return{g,r}}
