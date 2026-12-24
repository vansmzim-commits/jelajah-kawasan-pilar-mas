/* =====================================================================
   GATOTKACA v2.41 — kesatria baja rancangan sendiri: ramping dan lincah, zirah putih berlapis
   dengan pinggir merah, rangka abu gelap, hiasan emas, dan mata hijau.
   Ciri wayangnya: gelung supit urang di belakang kepala, jamang dan sumping emas, kumis,
   garuda mungkur, kelat bahu, tumpal di pinggul, dan sayap praba merah hitam yang mengembang
   seperti kipas. Senjata: pedang lengkung di tangan kanan, senapan dan perisai di lengan kiri.
   Nama sendi sama dengan rkManusia (pg td kp kk lb sk ph lt sy sj sn) ditambah r.tp (telapak).
   Memakai alat pahat dari e_model_raksa_g.js: badanZ, kepZ, loftR, kerG (garis tinta).
   ===================================================================== */
const WGK={h:0x2d3037,h2:0x464b54,a2:0xb7bdc6};// abu gelap zirah, abu sedang, abu muda
// pita melengkung (dilihat dari samping atau depan): busur berpusat (u,v), jari r, sudut a0..a1, tebal t0..t1
const pitaK=(u,v,r,a0,a1,t0,t1,n=10)=>{const L=[],D=[];for(let i=0;i<=n;i++){const k=i/n,a=a0+(a1-a0)*k,t=t0+(t1-t0)*k,c=Math.cos(a),s=Math.sin(a);L.push([u+c*(r+t/2),v+s*(r+t/2)]);D.push([u+c*(r-t/2),v+s*(r-t/2)])}return L.concat(D.reverse())};
function rkGatot(P){const g=new THREE.Group(),r={jenis:'manusia',pg0:5.1,lebar:1.0,ph:[],lt:[],lb:[],sk:[],tp:[]},M=RKM(),{a,b,c,d,gl}=P,{h,h2,a2}=WGK,A=k=>'rk-gatot-'+k;GL_=gl;RF=P.rk;const[F,F1,F2]=RF,L=LGM,HP=[Math.PI/2,0,0],SM=[0,0,Math.PI/2],EM={g:-.72};
 // lubang angin: bingkai merah, isi gelap, bilah tipis
 const celah=(R,x,y,z,w,t,ro=[0,0,0],n=3)=>R.di([x,y,z],ro,1,q=>{q.ta(pelat(w+.07,t+.07,.05,.016),d,[0,0,-.014]);q.ta(pelat(w,t,.07,.02),F2,[0,0,.006]);for(let i=0;i<n;i++)q.ta(pelat(w*.86,.022,.08,.006),h2,[0,t*((i+.5)/n-.5),.01])});
 const garis=(R,x,y,z,w,t,ro=[0,0,0])=>R.ta(pelat(w,t,.04,.008),GEL2,[x,y,z],ro);
 const kancing=(R,x,y,z,ro,k=1)=>R.di([x,y,z],ro,k,q=>{q.ta(cylG(.09,.1,.06,12),c,[0,0,0],HP,1,EM);q.ta(cylG(.045,.045,.07,10),F2,[0,0,.01],HP,1,L)});
 const pg=r.pg=grup(g,0,r.pg0,0);
 kerG(pg,A('pg'),M,R=>{badanZ(R,'tkpa',[[.62,.36,.3,-.3],[.15,.48,.36,-.36],[-.36,.32,.26,-.28]],h,[0,0,0],{hl:0});R.ta(_silR(.19,1.5,18),F1,[0,-.1,0],SM,1,L);[-1,1].forEach(s=>R.ta(sphG(.28,16,12),F,[s*.6,-.1,0],[0,0,0],1,L));
  /* tumpal: pelat tengah runcing ke bawah, merah berbingkai putih, mata emas */kepZ(R,'tkpb',[[-.3,.52],[.3,.52],[.25,.02],[0,-.74],[-.25,.02]],.2,a,[0,0,.34],{b:.06});kepZ(R,'tkpc',[[-.2,.42],[.2,.42],[.16,.02],[0,-.54],[-.16,.02]],.12,b,[0,0,.42],{b:.03});kepZ(R,'tkpd',[[-.06,.14],[.06,.14],[0,-.3]],.06,c,[0,.02,.48],{b:.015,...EM});
  [-1,1].forEach(s=>{/* rok depan: pelat putih miring, pinggir merah */R.di([s*.3,.42,.34],[-.22,s*.3,0],1,q=>{kepZ(q,'tkra'+s,cerR([[.0,.06],[.42,.08],[.58,-.3],[.5,-.9],[.26,-1.06],[.04,-.6]],s),.2,a,[0,0,0],{b:.07});kepZ(q,'tkrb'+s,cerR([[.4,-.26],[.54,-.3],[.47,-.86],[.28,-1.0],[.34,-.78]],s),.08,b,[0,0,.11],{b:.02});garis(q,s*.22,-.34,.11,.28,.022,[0,0,-s*.5])});
   /* rok samping dan belakang */R.di([s*.76,.3,-.02],[0,0,s*.2],1,q=>{kepZ(q,'tkrs',[[-.42,.12],[.34,.14],[.42,-.3],[.2,-.92],[-.24,-.94],[-.46,-.3]],.18,a,[0,0,0],{sisi:1,b:.06});kepZ(q,'tkrt',[[-.24,-.3],[.18,-.28],[.12,-.8],[-.14,-.82]],.08,b,[s*.09,0,0],{sisi:1,b:.025});kancing(q,s*.1,-.04,0,[0,s*Math.PI/2,0],.8)});
   R.di([s*.28,.42,-.34],[.22,-s*.2,0],1,q=>{kepZ(q,'tkrd'+s,cerR([[.0,.0],[.44,.02],[.54,-.4],[.36,-.92],[.06,-.7]],s),.18,a,[0,0,0],{b:.06});kepZ(q,'tkre'+s,cerR([[.12,-.36],[.4,-.36],[.3,-.76],[.12,-.6]],s),.06,d,[0,0,-.1],{b:.02})})});
  /* sarung pedang di pinggul kiri */R.di([-.98,-.06,-.22],[-.55,0,.16],1,q=>{badanZ(q,'tksa',[[.36,.085,.13,-.13,.4],[-1.4,.08,.12,-.12,.4],[-2.5,.065,.1,-.08,.45]],b,[0,0,0],{b:.03});[.22,-.44,-2.36].forEach(y=>q.ta(cylG(.115,.115,.1,10),c,[0,y,0],[0,0,0],1,EM));q.ta(cylG(.12,.11,.12,10),F2,[0,.44,0],[0,0,0],1,L);garis(q,0,-1.4,.125,.04,1.6)});
  nosel(R,0,-.28,-.36,.18,.7)});
 const td=r.td=grup(pg,0,.42,0);
 kerG(td,A('td'),M,R=>{// pinggang ruas abu gelap
  R.ta(cylG(.27,.31,1.0,16),F2,[0,.5,-.02],[0,0,0],1,L);for(let i=0;i<4;i++)loftR(R,'tkwa',[[.05,.33,.29,-.29,.5],[0,.38,.34,-.34,.5],[-.05,.33,.29,-.29,.5]],i%2?F1:F,[0,.18+i*.13,0],{g:-.8,b:.01});
  /* perut putih kecil */badanZ(R,'tkwb',[[.48,.32,.33,-.3,.35],[.84,.42,.39,-.38,.3],[1.16,.56,.43,-.44,.3]],a,[0,0,0],{b:.05,ln:[.84]});
  /* dada: badan abu gelap, pelat tengah putih, bilah dada putih menyudut dengan pinggir merah */badanZ(R,'tkda',[[1.08,.5,.36,-.48,.3],[1.5,.76,.44,-.58,.28],[1.98,.84,.42,-.56,.28],[2.3,.6,.28,-.44,.35]],h,[0,0,0],{b:.05});badanZ(R,'tkdb',[[.98,.22,.56,.1,.35],[1.4,.36,.72,.1,.3],[1.9,.44,.74,.1,.28],[2.22,.4,.56,.1,.3]],a,[0,0,0],{ln:[1.2]});
  [-1,1].forEach(s=>{R.di([s*.6,1.74,.3],[-.1,s*.42,0],1,q=>{badanZ(q,'tkdc'+s,[[-.42,.3,.18,-.3,.3],[-.12,.4,.34,-.32,.25],[.36,.38,.3,-.3,.28]],a,[0,0,0],{hl:0,b:.05});kepZ(q,'tkdd'+s,cerR([[-.32,.34],[.38,.36],[.42,.12],[-.28,.07]],s),.1,b,[0,.02,.33],{b:.03});celah(q,s*.02,-.16,.33,.4,.2)});
   /* bahu dalam dan poros lengan */R.ta(cylG(.17,.17,.6,16),F,[s*1.14,2.02,0],SM,1,L);R.ta(new THREE.TorusGeometry(.22,.04,8,20),F1,[s*1.08,2.02,0],[0,Math.PI/2,0],1,L);R.ta(sphG(.26,16,12),F1,[s*1.36,2.02,0],[0,0,0],1,L);badanZ(R,'tkdk'+s,[[2.0,.3,.34,-.4,.3],[2.32,.24,.26,-.32,.35]],a2,[s*.62,0,-.04],{hl:0});
   /* sisi rusuk: lubang angin dan garis */celah(R,s*.84,1.36,-.1,.32,.16,[0,s*Math.PI/2,0],2);garis(R,s*.66,1.06,.4,.02,.3,[0,s*.5,0])});
  /* kalung emas bulan sabit di dada atas, tiga permata */kepZ(R,'tkkl',pitaK(0,.8,.8,-2.5,-.64,.13,.13,16),.1,c,[0,1.99,.74],{r:[-.55,0,0],b:.03,...EM});[-.5,0,.5].forEach(t=>{const an=-Math.PI/2+t,y=.8+Math.sin(an)*.8,x=Math.cos(an)*.8;R.ta(sphG(t?.05:.065,10,8),t?0xff3348:gl,[x,1.99+y*Math.cos(.55),.74-y*Math.sin(.55)+.07],[0,0,0],1,{g:.85})});
  /* ransel abu gelap, cakram emas tempat sayap */badanZ(R,'tkrn',[[.98,.3,.1,-.22],[1.28,.46,.1,-.44],[2.1,.48,.1,-.44],[2.4,.3,.1,-.2]],h,[0,0,-.56],{b:.06,ln:[1.7]});R.ta(cylG(.34,.34,.14,24),F,[0,1.78,-1.02],HP,1,L);R.ta(new THREE.TorusGeometry(.36,.05,8,28),c,[0,1.78,-1.08],[0,0,0],1,EM);R.ta(cylG(.17,.17,.1,16),gl,[0,1.78,-1.11],HP,1,{g:.9});[-1,1].forEach(s=>nosel(R,s*.3,.95,-.7,.18,.5));
  R.ta(cylG(.16,.22,.46,16),F,[0,2.38,.04],[0,0,0],1,L);R.ta(new THREE.TorusGeometry(.2,.035,8,20),F1,[0,2.46,.04],HP,1,L)});
 /* pintu kokpit: pelat tengah putih, belah ketupat merah berbingkai emas, permata hijau */
 r.kk=grup(td,0,1.94,.74);r.kkBuka=-1.9;kerG(r.kk,A('kk'),M,R=>{kepZ(R,'tkka',[[-.22,.02],[.22,.02],[.3,-.3],[.24,-.78],[0,-.9],[-.24,-.78],[-.3,-.3]],.14,a,[0,0,.03],{b:.05});kepZ(R,'tkkb',[[0,-.08],[.2,-.42],[0,-.78],[-.2,-.42]],.1,c,[0,0,.1],{b:.03,...EM});kepZ(R,'tkkc',[[0,-.15],[.14,-.42],[0,-.7],[-.14,-.42]],.12,b,[0,0,.12],{b:.025});R.ta(sphG(.07,12,8),gl,[0,-.42,.19],[0,0,0],[1,1,.6],{g:1})});
 r.kp=grup(td,0,2.5,.08);kerG(r.kp,A('kp'),M,R=>P.kepala(R));
 r.sy=[-1,1].map(s=>{const w=grup(td,s*.36,1.82,-1.0);kerG(w,A('sy'+s),M,R=>prabaK(R,s,P));return w});
 [-1,1].forEach((s,i)=>{const lb=grup(td,s*1.42,2.02,0);r.lb.push(lb);
  kerG(lb,A('lb'+s),M,R=>{R.ta(sphG(.26,16,12),F,[0,0,0],[0,0,0],1,L);
   /* zirah bahu bulat berlapis: tudung putih, pinggir merah, sirip luar dengan kancing emas */R.di([s*.12,.08,0],[0,0,-s*.2],1,q=>{const tz=(x,y,z)=>[x,y,z*(1-.32*halus(.25,.8,x*s))*(1-.18*halus(.1,.6,y))];badanZ(q,'tkba',[[.34,.3,.36,-.38,.45],[.0,.44,.44,-.44,.42],[-.4,.4,.42,-.42,.42]],h2,[0,0,0],{hl:0,b:.05});
     kepZ(q,'tkbc'+s,cerR([[-.34,.48],[.18,.62],[.6,.42],[.74,.06],[.56,-.04],[.14,.24],[-.34,.28]],s),1.04,a,[0,0,0],{b:.08,f:tz});kepZ(q,'tkbd'+s,cerR([[-.1,.18],[.5,.08],[.8,-.22],[.74,-.52],[.36,-.46],[-.08,-.18]],s),.94,d,[0,0,0],{b:.07,f:tz});kepZ(q,'tkbe'+s,cerR([[.04,-.12],[.48,-.2],[.68,-.46],[.6,-.7],[.3,-.66],[.02,-.4]],s),.84,a,[0,0,0],{b:.06,f:tz});
     kepZ(q,'tkbf'+s,cerR([[.2,.6],[.6,.42],[.7,.16],[.64,.18],[.55,.38],[.18,.55]],s),1.08,c,[0,0,0],{b:.02,f:tz,...EM});kancing(q,s*.42,-.18,.46,[0,0,0],.8);garis(q,s*.2,.4,.52,.5,.025,[0,0,-s*.28]);garis(q,s*.36,-.5,.42,.4,.022,[0,0,-s*.5])});
   /* lengan atas putih, kelat bahu emas dengan hiasan daun */R.ta(cylG(.16,.15,1.1,16),F,[0,-.6,0],[0,0,0],1,L);badanZ(R,'tkla',[[-.24,.24,.25,-.25,.35],[-.58,.27,.28,-.28,.3],[-.96,.24,.26,-.26,.35]],a,[0,0,0],{});R.ta(cylG(.29,.29,.12,18),c,[0,-.4,0],[0,0,0],1,EM);R.ta(cylG(.3,.3,.04,18),d,[0,-.4,0],[0,0,0],1,{});
   kepZ(R,'tklb',[[0,.26],[.1,.1],[.07,-.06],[0,-.12],[-.07,-.06],[-.1,.1]],.06,c,[s*.29,-.44,0],{sisi:1,b:.02,...EM});kepZ(R,'tklc',[[-.2,-.5],[.2,-.5],[.16,-.9],[-.16,-.9]],.06,d,[s*.27,0,0],{sisi:1,b:.02});sendiR(R,0,-1.18,0,.22,.5)});
  const sk=grup(lb,0,-1.18,0);r.sk.push(sk);
  kerG(sk,A('sk'+s),M,R=>{R.ta(cylG(.14,.16,1.2,16),F,[0,-.6,0],[0,0,0],1,L);
   /* lengan bawah putih yang melebar ke pergelangan, pelat merah di sisi luar */badanZ(R,'tklh',[[-.04,.21,.25,-.25,.35],[-.36,.3,.33,-.34,.28],[-.82,.33,.35,-.36,.28],[-1.06,.3,.32,-.33,.3]],a,[0,0,0],{ln:[-.62]});kepZ(R,'tkli',[[.3,-.22],[-.28,-.16],[-.32,-.62],[-.16,-.98],[.28,-.96],[.36,-.6]],.1,d,[s*.32,0,0],{sisi:1,b:.03});
   /* gelang emas */R.ta(cylG(.31,.33,.1,18),c,[0,-1.1,0],[0,0,0],1,EM);
   /* kepalan abu gelap berjari */badanZ(R,'tkfs',[[-1.14,.18,.19,-.19,.35],[-1.26,.25,.28,-.24,.3],[-1.56,.26,.33,-.23,.3],[-1.72,.2,.26,-.17,.35]],F,[0,0,0],{g:-.72,hl:0,b:.05});[-.2,-.067,.067,.2].forEach((x,n)=>badanZ(R,'tkfj',[[-1.34,.054,.34,.1,.3],[-1.44,.062,.4,.1,.3],[-1.58,.06,.38,.05,.3],[-1.74,.052,.26,-.08,.35]],F,[x*.94,n%3?-.02:0,0],{g:-.72,hl:0,b:.02}));R.di([-s*.28,-1.44,.26],[.2,0,s*.35],1,q=>badanZ(q,'tkft',[[.18,.075,.085,-.09,.3],[-.02,.095,.11,-.09,.3],[-.18,.065,.075,-.055,.3]],F,[0,0,0],{g:-.72,hl:0,b:.03}));
   if(s<0)R.di([s*.42,-.56,0],null,1,q=>perisaiK(P,s)(q))});
  const ph=grup(pg,s*.62,-.1,0);r.ph.push(ph);
  kerG(ph,A('ph'+s),M,R=>{R.ta(cylG(.2,.18,2.1,16),F,[0,-1.06,0],[0,0,0],1,L);
   /* paha putih ramping, garis merah di sisi luar */badanZ(R,'tkpf',[[.1,.29,.33,-.31,.35],[-.42,.4,.43,-.42,.28],[-1.06,.38,.41,-.4,.28],[-1.6,.31,.35,-.35,.3]],a,[0,0,0],{b:.06,ln:[-1.2]});kepZ(R,'tkpg'+s,[[.3,-.3],[-.26,-.26],[-.3,-1.1],[-.1,-1.4],[.24,-1.36],[.36,-.9]],.08,d,[s*.39,0,0],{sisi:1,b:.025,r:[0,0,s*.03]});
   badanZ(R,'tkph',[[-1.5,.27,.32,-.3,.35],[-2.04,.27,.3,-.3,.35]],h2,[0,0,0],{hl:0});garis(R,0,-.7,.44,.3,.022);kancing(R,0,-1.2,.4,[0,0,0],.8);sendiR(R,0,-2.16,0,.28,.76)});
  const lt=grup(ph,0,-2.16,0);r.lt.push(lt);
  kerG(lt,A('lt'+s),M,R=>{R.ta(cylG(.17,.16,2.3,16),F,[0,-1.15,0],[0,0,0],1,L);
   /* kaki bawah putih ramping: betis sedikit menggembung, mengecil ke pergelangan */badanZ(R,'tkbt',[[.12,.32,.26,-.32,.34],[-.24,.44,.32,-.54,.32],[-.7,.46,.32,-.62,.32],[-1.2,.36,.31,-.46,.3],[-1.7,.3,.31,-.36,.28],[-2.0,.36,.38,-.4,.28]],a,[0,0,0],{b:.06,hl:3,ln:[-1.0]});
   /* pelindung lutut merah runcing, ujung emas */{const fl=(x,y,z)=>[x,y,z-.6*x*x-.12*halus(-.4,-1.0,y)];kepZ(R,'tkkn',[[-.14,.5],[.14,.5],[.3,.16],[.36,-.3],[.24,-.76],[0,-1.0],[-.24,-.76],[-.36,-.3],[-.3,.16]],.3,d,[0,0,.56],{b:.08,f:fl});kepZ(R,'tkko',[[-.07,.42],[.07,.42],[.12,.2],[0,.06],[-.12,.2]],.12,c,[0,0,.7],{b:.025,...EM})}
   /* tulang kering: pelat putih memanjang dengan garis V */{const fl=(x,y,z)=>[x,y,z-.6*x*x];kepZ(R,'tktk',[[-.18,-1.02],[.18,-1.02],[.26,-1.4],[.22,-1.94],[0,-2.04],[-.22,-1.94],[-.26,-1.4]],.14,a,[0,0,.33],{b:.045,f:fl})}[-1,1].forEach(k=>R.di([k*.1,-1.48,.42],[0,0,k*.85],1,q=>q.ta(pelat(.3,.022,.04,.008),GEL2)));
   /* betis belakang merah, pelat samping putih */R.di([0,-.8,-.5],[-.1,0,0],1,q=>{kepZ(q,'tkbm',[[-.24,.4],[.24,.4],[.3,-.2],[.18,-.7],[-.18,-.7],[-.3,-.2]],.14,d,[0,0,0],{b:.04});for(let n=0;n<3;n++)q.ta(pelat(.3,.03,.18,.008),F2,[0,.16-n*.2,-.02])});
   [-1,1].forEach(k=>{const fs=(x,y,z)=>[x,y,z+k*(.3*(x+.2)*(x+.2)+.16*(y+.6)*(y+.6))];kepZ(R,'tkbz'+k,[[-.6,-.2],[-.2,.12],[.22,.08],[.34,-.3],[.24,-.86],[-.16,-1.0],[-.62,-.7]],.2,a,[k*.5,0,-.02],{sisi:1,b:.07,f:fs});kepZ(R,'tkby'+k,[[-.2,-.56],[.12,-.56],[.06,-.84],[-.2,-.84]],.06,d,[k*.6,0,-.02],{sisi:1,b:.02})});
   /* gelang kaki emas dan pergelangan */R.ta(cylG(.37,.39,.1,18),c,[0,-2.06,0],[0,0,0],1,EM);R.ta(sphG(.24,16,12),F1,[0,-2.4,0],[0,0,0],1,L);badanZ(R,'tkcd',[[.14,.4,.46,-.42,.3],[-.12,.5,.58,-.52,.27],[-.24,.48,.56,-.5,.28]],a,[0,-2.16,0],{r:[-.1,0,0],b:.05,hl:0});[-1,1].forEach(k=>kepZ(R,'tkce',[[-.26,-2.22],[.26,-2.22],[.18,-2.6],[-.14,-2.64]],.12,a2,[k*.5,0,-.04],{sisi:1,b:.03}))});
  const tp=grup(lt,0,-2.42,0);r.tp.push(tp);
  kerG(tp,A('tp'+s),M,R=>{const f=(x,y,z)=>[x,y,z*(1-.34*halus(.5,1.5,x))];R.ta(_silR(.14,.72,16),F,[0,0,0],SM,1,L);[-1,1].forEach(k=>pisR(R,[k*.15,.1,.2],[k*.15,-.2,.52],.05));
   kepZ(R,'tkcf',[[-.14,-.1],[.38,.0],[.92,-.22],[1.4,-.38],[1.48,-.52],[-.16,-.52]],.82,a,[0,0,0],{sisi:1,b:.08,f});kepZ(R,'tkcg',[[.96,-.2],[1.42,-.36],[1.5,-.52],[.96,-.52]],.86,d,[0,0,0],{sisi:1,b:.06,f});kepZ(R,'tkch',[[-.2,.02],[-.56,-.1],[-.78,-.5],[-.2,-.52]],.64,d,[0,0,0],{sisi:1,b:.07});kepZ(R,'tkci',[[.2,.1],[.5,.08],[.9,-.14],[.9,-.22],[.2,-.12]],.5,a2,[0,0,0],{sisi:1,b:.05,f});
   R.ta(pelat(.72,.06,1.3,.02),GEL2,[0,-.53,.56]);R.ta(pelat(.56,.06,.56,.02),GEL2,[0,-.53,-.46])})});
 P.lengan(r,M,A);RF=[GEL,PRK,GEL2];return{g,r}}

// kepala: helm putih membulat, muka gelap di bawah alis merah, mata hijau, kumis emas,
// jamang dan sumping emas, gelung supit urang dan garuda mungkur di belakang
const kepalaK=(R,P)=>{const{a,b,c,d,gl}=P,{h}=WGK,EM={g:-.72};R.ta(cylG(.16,.2,.34,12),GEL2,[0,.08,0]);
 badanZ(R,'tkha',[[.24,.25,.27,-.3,.45],[.5,.35,.35,-.4,.4],[.84,.36,.33,-.4,.4],[1.04,.27,.2,-.33,.45],[1.14,.13,.06,-.2,.5]],a,[0,0,0],{b:.05,hl:2});
 badanZ(R,'tkhb',[[.24,.2,.41,0,.4],[.6,.25,.42,0,.35],[.74,.23,.39,0,.35]],h,[0,0,0],{hl:0,b:.03});
 [-1,1].forEach(s=>{kepZ(R,'tkal'+s,cerR([[.02,.05],[.3,.11],[.35,.02],[.05,-.05]],s),.12,b,[0,.78,.39],{r:[-.2,0,0],b:.03});
  kepZ(R,'tkmt'+s,cerR([[.05,-.025],[.2,-.005],[.29,.06],[.18,.045],[.06,.03]],s),.04,gl,[0,.67,.44],{g:1,b:.01});
  /* pipi putih */kepZ(R,'tkpp'+s,cerR([[.2,.1],[.34,.12],[.36,-.16],[.2,-.3],[.14,-.06]],s),.2,a,[0,.5,.26],{r:[0,s*.3,0],b:.05});
  /* sumping emas: daun bertingkat di samping kepala, menyapu ke belakang atas */R.di([s*.37,.66,-.06],[0,-s*.12,s*.1],1,q=>{kepZ(q,'tksp',[[.2,.0],[.06,.18],[-.22,.3],[-.56,.56],[-.38,.24],[-.18,-.08],[.06,-.2]],.06,c,[0,0,0],{sisi:1,b:.02,...EM});kepZ(q,'tksq',[[.06,-.02],[-.14,.12],[-.34,.32],[-.22,.06]],.08,b,[s*.02,0,0],{sisi:1,b:.015})})});
 /* kumis emas melengkung di atas kisi mulut */kepZ(R,'tkks',[[0,.03],[.08,.045],[.17,.02],[.26,-.06],[.28,-.13],[.2,-.06],[.1,-.03],[0,-.02],[-.1,-.03],[-.2,-.06],[-.28,-.13],[-.26,-.06],[-.17,.02],[-.08,.045]],.05,c,[0,.53,.44],{b:.012,...EM});[0,1].forEach(n=>R.ta(pelat(.2,.02,.04,.006),GEL2,[0,.43-n*.05,.43]));
 /* dagu */kepZ(R,'tkdg',[[-.12,.06],[.12,.06],[.08,-.12],[-.08,-.12]],.16,a,[0,.34,.36],{b:.04});
 /* jamang emas: pita dahi dengan lima puncak, permata merah di tengah */kepZ(R,'tkjm',[[-.38,0],[.38,0],[.4,.12],[.28,.15],[.2,.28],[.12,.16],[0,.36],[-.12,.16],[-.2,.28],[-.28,.15],[-.4,.12]],.08,c,[0,.86,.32],{r:[-.28,0,0],b:.02,...EM});R.ta(sphG(.05,10,8),0xff3348,[0,.97,.36],[0,0,0],1,{g:.8});
 /* gelung supit urang: sanggul melengkung dari belakang kepala, ujungnya bercabang seperti capit */kepZ(R,'tkgl',pitaK(-.26,1.22,.36,-1.95,1.8,.34,.12,16),.34,h,[0,0,0],{sisi:1,b:.08,f:(x,y,z)=>[x*(.8-.35*halus(1.1,1.7,y)),y,z]});kepZ(R,'tkgm',pitaK(-.26,1.22,.36,-1.6,1.55,.14,.06,12),.36,d,[0,0,0],{sisi:1,b:.04,f:(x,y,z)=>[x*(.8-.35*halus(1.1,1.7,y)),y,z]});kepZ(R,'tkgn',[[-.32,1.6],[-.04,1.44],[.1,1.3],[-.08,1.42]],.18,h,[0,0,0],{sisi:1,b:.04});R.ta(cylG(.2,.22,.1,16),c,[0,1.02,-.46],[.9,0,0],[1,1,1],EM);
 /* garuda mungkur: hiasan emas bersayap di belakang, menghadap ke belakang */R.di([0,.92,-.38],[0,Math.PI,0],1,q=>{kepZ(q,'tkgr',[[0,.22],[.06,.08],[.22,.18],[.42,.14],[.3,.0],[.12,-.04],[.07,-.2],[0,-.12],[-.07,-.2],[-.12,-.04],[-.3,0],[-.42,.14],[-.22,.18],[-.06,.08]],.07,c,[0,0,0],{b:.02,...EM});q.ta(sphG(.035,8,6),gl,[0,.05,.04],[0,0,0],1,{g:1})})};

// sayap praba: kipas bilah merah bertulang hitam, ujung emas, pangkalnya disatukan busur emas
const prabaK=(R,s,P)=>{const F=P.rk,{b,c,d}=P,{h}=WGK,EM={g:-.72};R.ta(_silR(.22,.46,20),F[0],[s*.06,0,0],[0,0,Math.PI/2],1,LGM);R.ta(cylG(.28,.28,.12,22),c,[s*.1,0,-.06],HP_K,1,EM);R.ta(cylG(.13,.13,.14,16),P.gl,[s*.1,0,-.08],HP_K,1,{g:.9});
 R.ta(gget('tkpbs',()=>new THREE.TorusGeometry(.66,.05,8,22,1.9)),c,[s*.1,0,-.04],[0,0,s>0?-.4:Math.PI/2+1.13],1,EM);
 for(let i=0;i<5;i++){const an=.16+i*.42,Lb=3.3-i*.38;R.di([s*(.1+Math.sin(an)*.62),Math.cos(an)*.62,-.06-i*.05],[-.28+i*.04,0,-s*an],1,q=>{
  q.ta(pelat(.16,.36,.16,.04),F[0],[0,.1,0],[0,0,0],1,LGM);
  kepZ(q,'tkyt'+i,[[-.06,.2],[.06,.2],[.05,Lb*.92],[0,Lb],[-.05,Lb*.92]],.1,h,[0,0,-.02],{b:.025});
  kepZ(q,'tkym'+i+s,cerR([[-.03,.42],[.24,.66],[.2,Lb*.5],[.04,Lb*.97],[-.1,Lb*.62],[-.14,.7]],s),.07,i%2?d:b,[0,0,.05],{b:.02});
  kepZ(q,'tkyn'+i+s,cerR([[.02,.7],[.12,.86],[.1,Lb*.42],[.03,Lb*.5]],s),.08,0x7a1220,[0,0,.07],{b:.01});
  kepZ(q,'tkye'+i,[[-.05,Lb*.86],[.05,Lb*.86],[0,Lb*1.04]],.11,c,[0,0,0],{b:.015,...EM})})}};
const HP_K=[Math.PI/2,0,0];

// pedang lengkung: gagang berbalut merah, pelindung emas, bilah baja
const pedangK=P=>R=>R.di([0,0,0],[1.35,0,0],1,q=>{q.ta(cylG(.07,.075,.86,10),WGK.h,[0,-.08,0]);for(let i=0;i<6;i++)q.ta(pelat(.15,.045,.15,.02),P.b,[0,-.42+i*.13,0],[0,i%2?.78:0,0]);q.ta(cylG(.085,.085,.07,10),P.c,[0,-.53,0],[0,0,0],1,{g:-.72});
 q.ta(cylG(.25,.25,.05,18),P.c,[0,.38,0],[0,0,0],[1,1,.72],{g:-.72});q.ta(cylG(.1,.1,.06,10),WGK.h,[0,.42,0]);q.ta(pelat(.1,.12,.07,.02),P.c,[0,.48,0],[0,0,0],1,{g:-.72});
 q.ta(gget('tkbilah',()=>{const s=new THREE.Shape(),n=20,L=3.5,k=u=>-.2*u*u,w=u=>.12*(1-u*.25)*(u>.9?Math.max(0,(1-u)/.1):1);for(let i=0;i<=n;i++){const u=i/n;s[i?'lineTo':'moveTo'](k(u)+w(u)*.55,u*L)}for(let i=n;i>=0;i--){const u=i/n;s.lineTo(k(u)-w(u)*.45,u*L)}const g=new THREE.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelSize:.02,bevelThickness:.012,bevelSegments:1});g.translate(0,.52,-.01);g.rotateY(Math.PI/2);return g}),(x,y,z)=>{const u=(y-.52)/3.5;return -z>-.2*u*u+.025?[.96,.98,1,-.5]:[.72,.76,.82,-.85]})});
// senapan cahaya ringkas di tangan kiri, laras ke +z
const senapanK=P=>R=>R.di([0,-.06,.08],[0,0,0],1,q=>{const Z=[Math.PI/2,0,0];loftR(q,'tksa1',[[-.6,.11,.12,-.2,.3],[-.3,.13,.16,-.24,.3],[.1,.13,.15,-.22,.3]],WGK.h,[0,.04,0],{r:Z,b:.03});loftR(q,'tksa2',[[-.2,.12,.13,-.2,.3],[.6,.12,.14,-.18,.3],[1.3,.08,.09,-.1,.35]],P.a,[0,.06,0],{r:Z,b:.03,ln:[.25]});loftR(q,'tksa3',[[-.1,.06,.02,-.1,.4],[.6,.07,.02,-.12,.4],[1.1,.04,.02,-.04,.4]],P.b,[0,.24,0],{r:Z,b:.02});
 q.ta(pelat(.2,.24,.08,.02),P.c,[0,.04,1.25],[0,0,0],1,{g:-.72});q.ta(cylG(.06,.07,1.1,14),GEL,[0,.04,1.8],Z);[1.5,1.75].forEach(z=>q.ta(cylG(.08,.08,.05,14),P.c,[0,.04,z],Z,1,{g:-.72}));q.ta(cylG(.045,.045,.04,12),P.gl,[0,.04,2.36],Z,1,{g:1});q.ta(pelat(.11,.4,.18,.04),WGK.h,[0,-.3,.02],[.25,0,0]);q.ta(pelat(.27,.025,.36,.008),P.gl,[0,.1,.2],[0,0,0],1,{g:.7})});
// perisai lengan kiri: daun memanjang putih, inti merah, bingkai dan lambang emas
const perisaiK=(P,s)=>R=>{const k=(n,T,dd,w,x,o={})=>kepZ(R,'tkq'+n,T,dd,w,[s*x,0,0],{sisi:1,b:.05,...o}),f=(x,y,z)=>[x,y,z-s*(.25*z*z)];
 k('a',[[0,.66],[.36,.42],[.44,-.3],[.24,-.96],[0,-1.2],[-.24,-.96],[-.44,-.3],[-.36,.42]],.14,P.a,0,{f});k('b',[[0,.5],[.24,.32],[.3,-.28],[.16,-.8],[0,-.98],[-.16,-.8],[-.3,-.28],[-.24,.32]],.1,P.d,.07,{b:.03,f});k('c',[[0,.2],[.14,-.06],[0,-.34],[-.14,-.06]],.08,P.c,.12,{b:.02,g:-.72});R.ta(sphG(.05,10,8),P.gl,[s*.17,-.07,0],[0,0,0],1,{g:1});k('d',[[-.02,.62],[.02,.62],[.02,-1.1],[-.02,-1.1]],.04,GEL2,.08,{b:.008})};
