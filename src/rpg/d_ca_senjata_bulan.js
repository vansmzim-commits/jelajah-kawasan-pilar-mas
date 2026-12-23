/* =====================================================================
   SENJATA BULAN v2.25 — 12 senjata teknologi (Lv 105 Orbit, Lv 118 Kuasar).
   Tiap senjata = mesin padat (isi) + energi tembus pandang (energi) +
   bagian yang berputar (putar). Sumbu +y, genggaman di sekitar y 0,
   panjangnya mengikuti ujungS di gz_kilau.js.
   ===================================================================== */
(()=>{const{V,PI,hx,mix,sm,spl,bh,B,lain}=TEMPA,O=ZIRAH.GY.orbit,K=ZIRAH.GY.kuasar,S_=SENJATA.BULAN;
const en=(c,g=1,r=.12,m=0)=>bh(c,m,r,g),karet=bh(0x12161c,0,.7),putih=(c,g=1.2)=>bh(c,0,.4,g);
// genggaman karet beruas dengan ujung logam
function genggam(T,S,y0=-.09,y1=.12,r=.021){T.tabungL(karet,[0,(y0+y1)/2,0],null,r,r,y1-y0,12);const n=Math.round((y1-y0)/.022);for(let i=0;i<n;i++)T.cincin(S.p2,[0,y0+.011+i*.022,0],[PI/2,0,0],r*1.02,.0042,14,5);T.tabungL(S.p2,[0,y0-.012,0],null,r*1.3,r*1.2,.026,8);T.tabungL(S.t,[0,y0-.03,0],null,r*1.02,r*1.25,.012,8);T.tabungL(S.ny,[0,y0-.038,0],null,r*.6,r*.6,.006,8)}
// batang tongkat/palu: pipa gelap berselubung dengan garis lampu
function batang(T,S,y0,y1,r=.02){T.tabungL(S.p2,[0,(y0+y1)/2,0],null,r,r,y1-y0,10);[1,-1].forEach(z=>T.kotak(S.ny,[0,(.2+y1)/2,z*r*.98],[.0065,(y1-.2)*.82,.004],null,.2));[[.17,.05],[y1-.05,.07]].forEach(([y,h])=>{T.tabungL(S.p,[0,y,0],null,r*1.55,r*1.45,h,8);T.tabungL(S.t,[0,y+h*.5+.004,0],null,r*1.45,r*1.45,.008,8)});T.kerucut(S.l,[0,y0+.005,0],[PI,0,0],r*.95,.05,8)}
// tabung energi berujung bulat (E): pangkal y0, panjang L
const bilahE=(T,b,y0,L,r,s)=>T.bubut(b,[[r*.55,0],[r,.03],[r,L*.5],[r*.96,L-.09],[r*.72,L-.035],[r*.3,L-.006],[0,L]],[0,y0,0],null,s,16);
const semburE=(T,b,p,r,R_,L)=>T.di(p,r,null,q=>q.bubut(b,[[R_,0],[R_*.9,L*.25],[R_*.55,L*.6],[0,L]],null,null,null,12,(u,v)=>[b.c,b.g*(1-v*.85)]));

/* ---------- pendekar: pedang saber ---------- */
S_['pendekar-6']={isi:T=>{const S=O;genggam(T,S,-.085,.055);T.tabungL(S.p,[0,.09,0],null,.0265,.0265,.07,14);T.kotak(S.p2,[0,.09,.024],[.022,.056,.012],null,.25);T.kotak(S.t,[0,.103,.031],[.012,.014,.006],null,.25);T.tabungL(S.ny,[0,.079,.031],[PI/2,0,0],.005,.005,.005,8);
  T.tabungL(S.ny,[0,.1285,0],null,.0245,.0245,.008,14);T.bubut(S.l,[[.027,.132],[.034,.142],[.034,.156],[.026,.168],[.026,.19],[.019,.19],[.017,.15]],null,null,null,16);for(let i=0;i<3;i++){const a=i*2.094;T.di(null,[0,a,0],null,q=>q.cetak([[0,.135],[.018,.14],[.012,.2],[.002,.218],[0,.19]],.012,S.p,[.024,0,0]))}
  T.tabungL(putih(0xeafffb),[0,.69,0],null,.0165,.0165,1.04,10);T.bola(putih(0xeafffb),[0,1.21,0],null,[.0165,.034,.0165],10)},
 energi:T=>{bilahE(T,en(0x10e0c0,.66,.06),.165,1.09,.04);T.cincin(en(0x9ffff0,.9,.5),[0,.2,0],[PI/2,0,0],.036,.006,20)}};
S_['pendekar-7']={isi:T=>{const S=K;genggam(T,S,-.1,.07,.022);inti(T,S,[0,.115,.026],.017);inti(T,S,[0,.115,-.026],.017,PI);T.kotak(S.p,[0,.115,0],[.07,.06,.044],null,.25);
  T.dua(q=>{q.cetak([[.03,.085],[.085,.1],[.128,.165],[.11,.33],[.082,.2],[.03,.15]],.024,S.p);q.cetak([[.05,.11],[.082,.12],[.108,.17],[.103,.25],[.082,.175]],.028,S.t);q.kotak(S.ny,[.094,.185,0],[.007,.08,.034],[0,0,-.12],.2)});
  // tulang bilah hitam yang membelah cahaya sampai setengah jalan
  T.cetak([[-.02,.14],[.02,.14],[.026,.3],[.016,.66],[0,.78],[-.016,.66],[-.026,.3]],.022,S.p);[[.2,.27],[.31,.4],[.44,.52],[.56,.63]].forEach(([a,b])=>T.kotak(S.ny,[0,(a+b)/2,0],[.0095,b-a,.029],null,.15));
  [1,-1].forEach(z=>T.bilah(.17,1.07,{b:putih(0xfff2c8),tajam:putih(0xffd070),al:0,d:.007,l:t=>spl([[0,.03],[.1,.044],[.6,.036],[.85,.026],[1,0]],t),n:18}))},
 energi:T=>T.bubut(en(0xff7a14,.8,.1),[[.05,0],[.082,.1],[.078,.5],[.066,.85],[.04,1.04],[0,1.14]],[0,.15,0],null,[1,1,.42],18,(u,v)=>[mix(hx(0xffb030),hx(0xff5210),v),1])};
function inti(T,S,p,s,ry=0){T.di(p,[0,ry,0],s,q=>{q.cetak([[0,1.5],[.9,0],[0,-1.5],[-.9,0]],.4,S.t);q.cetak([[0,1.1],[.6,0],[0,-1.1],[-.6,0]],.5,S.ny,[0,0,.06]);q.bola(S.gm,[0,0,.26],null,[.24,.4,.14],8)})}

/* ---------- penjaga: palu bermesin ---------- */
S_['penjaga-6']={isi:T=>{const S=O;batang(T,S,-.12,.62,.022);genggam(T,S,-.09,.13,.025);T.kotak(S.p2,[0,.62,0],[.12,.06,.12],null,.25);
  // dua rahang putih mengapit inti gravitasi yang melayang
  T.dua(q=>{q.cetak([[.11,-.11],[.2,-.14],[.275,-.1],[.275,.1],[.2,.14],[.11,.11],[.14,0]],.2,S.p,[0,.78,0]);q.kotak(S.p2,[.285,.78,0],[.03,.19,.19],null,.25);q.tabungL(S.ny,[.302,.78,0],[0,0,-PI/2],.055,.055,.008,6);q.kotak(S.t,[.2,.78,0],[.03,.292,.12],null,.2);[1,-1].forEach(z=>{q.cetak([[.155,-.07],[.2,-.095],[.255,-.07],[.255,.07],[.2,.095],[.155,.07],[.165,0]],.014,S.p2,[0,.78,z*.106]);q.cetak([[.178,-.045],[.235,-.045],[.235,.045],[.178,.045]],.014,S.p,[0,.78,z*.113]);q.kotak(S.ny,[.206,.78,z*.121],[.036,.01,.005],null,.2);[1,-1].forEach(k=>q.kotak(S.d,[.2,.78+k*.118,z*.06],[.09,.05,.05],null,.2))})});
  [1,-1].forEach(z=>{T.kotak(S.p2,[0,.78+z*.135,0],[.27,.03,.09],null,.25);T.kotak(S.ny,[0,.78+z*.118,0],[.14,.007,.05],null,.2)});T.bola(bh(0x08262a,0,.2,.2),[0,.78,0],null,.062,14);T.bola(S.gm,[0,.78,0],null,.036,10)},
 energi:T=>{T.bola(en(0x2dffe0,1,.12,1),[0,.78,0],null,.1,18);T.lembar((u,v)=>{const a=u*2*PI,r=.066+.05*v;return[Math.sin(a)*r,.78,Math.cos(a)*r]},28,2,en(0x8ffff0,.9,.6),{C:[0,-9,0],w:(u,v)=>[hx(0x5ffff0),.95-.8*v]});T.dua(q=>semburE(q,en(0x2dffe0,.75,.2),[.3,.78,0],[0,0,-PI/2],.05,.09))},
 putar:[.78,0,T=>{T.cincin(O.t,null,[1.2,0,0],.094,.006,28);T.cincin(O.l,null,[1.9,.6,0],.106,.005,28)}]};
S_['penjaga-7']={isi:T=>{const S=K;batang(T,S,-.12,.62,.023);genggam(T,S,-.09,.13,.026);
  // kepala bersudut: muka pukul di kanan, tiga pendorong di kiri
  T.cetak([[-.16,-.1],[.1,-.13],[.2,-.13],[.2,.13],[.1,.13],[-.16,.1]],.22,S.p,[0,.78,0]);T.cetak([[.215,-.15],[.27,-.12],[.27,.12],[.215,.15]],.25,S.p2,[0,.78,0]);T.kotak(S.ny,[.206,.78,0],[.014,.25,.21],null,.1);T.kotak(S.t,[.283,.78,0],[.02,.2,.18],null,.3);
  [1,-1].forEach(z=>{inti(T,S,[.02,.78,z*.112],.062,z<0?PI:0);[[-.1,.03],[.12,.09]].forEach(([x,h])=>[1,-1].forEach(k=>T.kotak(S.ny,[x,.78+k*.06,z*.113],[.05,.008,.006],[0,0,k*.35],.2)))});
  for(const y of[.065,0,-.065])T.di([-.165,.78+y,0],[0,0,-PI/2],null,q=>{q.bubut(S.p2,[[.028,.02],[.03,0],[.024,-.02],[.036,-.065],[.028,-.065],[.018,-.02]],null,null,null,12);q.tabungL(S.ny,[0,-.035,0],null,.02,.02,.008,10)});
  [1,-1].forEach(k=>T.di([-.02,.78,0],null,[1,k,1],q=>{q.cetak([[-.08,.1],[.09,.12],[.03,.17],[-.13,.24]],.05,S.t);q.cetak([[-.06,.122],[.03,.132],[-.09,.198]],.056,S.ny)}))},
 energi:T=>{for(const y of[.065,0,-.065])semburE(T,en(0xff7a18,.95,.25),[-.225,.78+y,0],[0,0,PI/2],.026,y?.13:.19);T.lembar((u,v)=>{const a=u*2*PI,r=.1+.09*v;return[.3+.03*v,.78+Math.cos(a)*r,Math.sin(a)*r]},24,2,en(0xffb040,.8,.5),{C:[-9,.78,0],w:(u,v)=>[mix(hx(0xffd890),hx(0xff5a10),v),.75*(1-v)]})}};

/* ---------- pemanah: busur (tali di x kiri, lengkung ke kanan, arah tembak +x) ---------- */
const TB=[-.40,.56];// tali: x dan setengah panjang
const tali=(T,c)=>[1,-1].forEach(s=>T.di([0,.05,0],null,[1,s,1],q=>{q.kawat([[TB[0],0,0,.0032],[TB[0]+.03,TB[1],0,.0032]],putih(c,1.1),4,{sisi:4})}));
const kembar=(T,f)=>[1,-1].forEach(s=>T.di([0,.05,0],null,[1,s,1],q=>f(q,s)));
S_['pemanah-6']={isi:T=>{const S=O;T.tabungL(karet,[.16,.05,0],null,.027,.027,.15,12);for(let i=0;i<5;i++)T.cincin(S.p2,[.16,-.002+i*.026,0],[PI/2,0,0],.0275,.0045,14,5);tali(T,0xbffff2);
  // rel magnet: dua batang sejajar dengan kumparan
  [.022,-.022].forEach(z=>T.kotak(S.l,[.14,.155,z],[.42,.014,.011],null,.2));for(let i=0;i<5;i++)T.di([-.01+i*.075,.155,0],[0,PI/2,0],null,q=>{q.cincin(i%2?S.t:S.p2,null,null,.034,.009,16,6)});T.kotak(S.ny,[.14,.155,0],[.38,.006,.012],null,.2);
  kembar(T,q=>{q.cetak([[.125,.06],[.205,.06],[.225,.2],[.175,.24],[.13,.19]],.05,S.p);q.kotak(S.p2,[.17,.225,0],[.05,.05,.058],[0,0,.35],.25);q.cetak([[.14,.235],[.205,.205],[.13,.4],[.06,.43]],.036,S.p);q.cetak([[.135,.27],[.155,.262],[.1,.385],[.078,.393]],.041,S.ny);q.tabungL(S.t,[.092,.42,0],[PI/2,0,0],.03,.03,.05,6);q.cetak([[.045,.425],[.115,.415],[-.02,.53],[-.36,.585],[-.375,.56],[-.06,.49]],.026,S.p);q.cetak([[.02,.455],[.05,.45],[-.03,.512],[-.2,.543],[-.09,.505]],.031,S.p2);q.tabungL(S.ny,[TB[0]+.03,.565,0],[PI/2,0,0],.015,.015,.03,8)})},
 energi:T=>{kembar(T,q=>q.kawat([[TB[0],0,0,.012],[TB[0]+.03,TB[1],0,.007]],en(0x18e8c4,.8,.25),4,{sisi:6}));T.tabungL(en(0x18e8c4,.7,.2),[.14,.155,0],[0,0,PI/2],.026,.026,.42,12)}};
S_['pemanah-7']={isi:T=>{const S=K;T.tabungL(karet,[.16,.05,0],null,.028,.028,.14,12);for(let i=0;i<5;i++)T.cincin(S.t,[.16,-.002+i*.026,0],[PI/2,0,0],.0285,.004,14,5);tali(T,0xffe6a8);T.cetak([[.19,-.09],[.24,-.05],[.27,0],[.24,.05],[.19,.09],[.2,0]],.05,S.p,[0,.05,0]);T.di([.262,.05,0],[0,PI/2,0],null,q=>inti(q,S,[0,0,0],.032));
  // lengan busur dari bilah hitam yang terpisah, disambung cahaya
  kembar(T,q=>{[[[.12,.075],[.215,.08],[.235,.2],[.19,.25],[.135,.17]],[[.145,.225],[.2,.29],[.175,.4],[.08,.46],[.12,.34]],[[.06,.4],[.075,.485],[-.02,.56],[-.17,.6],[-.03,.49]],[[-.12,.545],[-.1,.605],[-.3,.645],[-.46,.61],[-.3,.585]]].forEach((L,i)=>q.cetak(L,.04-i*.006,i%2?S.p2:S.p));
   [[[.15,.1],[.17,.1],[.185,.18],[.165,.19]],[[.15,.3],[.165,.31],[.145,.38],[.115,.41]],[[.03,.475],[.045,.49],[-.02,.535],[-.06,.55]]].forEach(L=>q.cetak(L,.046,S.ny));q.cetak([[.23,.13],[.33,.2],[.27,.33],[.225,.25]],.016,S.t);q.cetak([[.12,.46],[.2,.42],[.12,.56],[.03,.6]],.014,S.t)})},
 energi:T=>{kembar(T,q=>{q.kawat([[TB[0],0,0,.013],[TB[0]+.03,TB[1],0,.008]],en(0xff8a1a,.85,.25),4,{sisi:6});q.kawat([[.17,.06,0,.045],[.2,.22,0,.05],[.12,.4,0,.045],[-.08,.54,0,.035],[-.4,.61,0,.012]],en(0xff8a1a,.6,.05),16,{sisi:8})})}};

/* ---------- penyihir: tongkat reaktor ---------- */
S_['penyihir-6']={isi:T=>{const S=O;batang(T,S,-.18,.82,.0195);genggam(T,S,-.07,.14,.023);T.bubut(S.p,[[.03,.8],[.075,.84],[.08,.87],[.05,.885],[0,.885]],null,null,null,16);
  // sangkar reaktor: empat lengan memegang plasma
  for(let i=0;i<4;i++)T.di(null,[0,i*PI/2+PI/4,0],null,q=>{q.cetak([[.05,.85],[.085,.85],[.15,.94],[.15,1.1],[.1,1.18],[.075,1.17],[.122,1.085],[.122,.955]],.03,S.p);q.kotak(S.ny,[.1525,1.02,0],[.006,.1,.014],null,.2);q.kotak(S.t,[.137,1.1,0],[.03,.02,.036],[0,0,.5],.2)});
  T.tabungL(S.p2,[0,1.185,0],null,.085,.06,.022,8);T.tabungL(S.ny,[0,1.2,0],null,.03,.03,.012,8);T.bola(S.gm,[0,1.02,0],null,.045,12)},
 energi:T=>{T.bola(en(0x22f0d0,1,.16,1),[0,1.02,0],null,.088,18);T.tabungL(en(0x5ffff0,.85,.3),[0,1.02,0],null,.016,.016,.27,10)},
 putar:[1.02,0,T=>{[[1.57,0],[.6,.5],[2.5,-.5]].forEach(([a,b],i)=>T.cincin(i?O.l:O.t,null,[a,b,0],.074+i*.008,.0055,30));for(let i=0;i<6;i++){const a=i*PI/3;T.bola(O.ny,[Math.cos(a)*.074,0,Math.sin(a)*.074],null,.011,6)}}]};
// kuasar sungguhan: lubang hitam, piringan gas panas, dan dua pancaran jet
S_['penyihir-7']={isi:T=>{const S=K;batang(T,S,-.18,.76,.0205);genggam(T,S,-.07,.14,.024);T.dua(q=>{q.cetak([[.0,.72],[.06,.74],[.17,.86],[.24,1.02],[.2,1.2],[.185,1.03],[.12,.89],[.0,.81]],.034,S.p);q.cetak([[.06,.775],[.15,.87],[.212,1.0],[.2,1.09],[.17,.94]],.04,S.ny);q.cetak([[.2,.92],[.3,1.0],[.25,1.1]],.016,S.t);q.cetak([[.13,.83],[.23,.86],[.19,.92]],.016,S.t)});T.bola(bh(0x020103,.1,.12),[0,1.02,0],null,.07,18);T.cincin(S.gm,[0,1.02,0],null,.0725,.005,32)},
 energi:T=>{[1,-1].forEach(k=>semburE(T,en(0xffc860,.95,.35),[0,1.02+k*.055,0],[k>0?0:PI,0,0],.03,k>0?.34:.17));T.bola(en(0xff8a20,.7,.02,1),[0,1.02,0],null,.105,18)},
 putar:[1.02,0,T=>T.di(null,[.22,0,.12],null,q=>{q.lembar((u,v)=>{const a=u*2*PI,r=.088+v*.095;return[Math.cos(a)*r,.006*Math.sin(a*3),Math.sin(a)*r]},40,3,K.ny,{C:[0,-9,0],w:(u,v)=>[mix(hx(0xfff4d0),hx(0xff4a0a),sm(0,1,v+.12*Math.sin(u*PI*6))),1.3-v*.65]});for(let i=0;i<5;i++){const a=i*1.257;q.bola(K.gm,[Math.cos(a)*.2,0,Math.sin(a)*.2],null,.009,6)}})]};

/* ---------- tabib: alat medis dan benih ---------- */
S_['tabib-6']={isi:T=>{const S=O;batang(T,S,-.18,.8,.0195);genggam(T,S,-.07,.14,.023);
  // tabung cairan nano dengan palang medis di dalamnya
  T.tabungL(S.p,[0,.85,0],null,.05,.082,.07,14);T.tabungL(S.t,[0,.89,0],null,.084,.084,.012,14);T.tabungL(S.p,[0,1.165,0],null,.084,.05,.05,14);T.tabungL(S.ny,[0,1.194,0],null,.03,.03,.01,10);for(let i=0;i<3;i++)T.di(null,[0,i*2.094+PI/2,0],null,q=>q.kotak(S.p2,[.082,1.02,0],[.012,.27,.018],null,.25));
  T.kotak(S.gm,[0,1.02,0],[.034,.12,.034],null,.2);T.kotak(S.gm,[0,1.02,0],[.12,.034,.034],null,.2)},
 energi:T=>{T.tabungL(en(0x22f0d0,.9,.26,1),[0,1.02,0],null,.078,.078,.25,20)},
 putar:[1.02,0,T=>{for(let i=0;i<3;i++){const a=i*2.094;T.di([Math.cos(a)*.155,(i-1)*.055,Math.sin(a)*.155],[0,-a,0],null,q=>{q.bola(O.p,null,null,[.021,.016,.021],10);q.bola(O.ny,[.014,.002,0],null,[.01,.008,.012],8);[1,-1].forEach(z=>q.kotak(O.t,[0,.012,z*.024],[.026,.004,.016],null,.2))})}}]};
S_['tabib-7']={isi:T=>{const S=K,h=bh(0x4fd45a,.05,.4,.12),h2=bh(0xc8ff7a,.05,.4,.25);batang(T,S,-.18,.8,.0205);genggam(T,S,-.07,.14,.024);T.bubut(S.p,[[.03,.78],[.1,.86],[.12,.9],[.112,.915],[0,.915]],null,null,null,18);T.cincin(S.t,[0,.905,0],[PI/2,0,0],.12,.009,30);T.cincin(S.ny,[0,.885,0],[PI/2,0,0],.112,.006,30);T.bola(bh(0x3a2414,0,.9),[0,.91,0],null,[.1,.022,.1],14);
  T.kawat([[0,.91,0,.009],[.008,.98,.004,.008],[-.004,1.05,0,.005]],bh(0x6bbf4a,0,.5),8);[[.96,.4,.1],[.985,2.6,.095],[1.02,4.4,.085],[1.04,1.3,.07]].forEach(([y,a,L],i)=>T.daun(i%2?h2:h,[0,y,0],[Math.sin(a)*1.05,0,-Math.cos(a)*1.05],L,.03,h2));T.daun(h2,[-.004,1.045,0],[.2,.4,.1],.06,.02,h2);
  T.dua(q=>{q.cetak([[.09,.85],[.14,.88],[.19,1.0],[.16,1.17],[.155,1.0],[.115,.91]],.024,S.p);q.cetak([[.15,.93],[.172,1.0],[.164,1.08],[.16,1.0]],.03,S.ny)})},
 energi:T=>{T.bubut(en(0x9fe8ff,.85,.1,1),[[.108,0],[.122,.05],[.118,.11],[.092,.175],[.05,.215],[0,.23]],[0,.915,0],null,null,22);T.bola(en(0xffe08a,.55,0),[0,1.02,0],null,.07,12)},
 putar:[1.03,0,T=>{T.cincin(K.t,null,[PI/2+.25,0,0],.205,.005,40);T.bola(bh(0x2f7fe0,0,.4,.6),[.2,-.03,.04],null,.024,12);T.bola(bh(0xd8dde6,.1,.6,.2),[-.2,.04,-.03],null,.013,8)}]};

/* ---------- ninja: kujang (lengkung khas Sunda dipertahankan) ---------- */
const KJ={x:t=>.03*sm(0,.45,t)-.075*Math.pow(sm(.4,1,t),1.3),l:t=>spl([[0,.022],[.18,.03],[.3,.052],[.36,.03],[.5,.036],[.75,.03],[1,.001]],t),r:t=>spl([[0,.024],[.14,.034],[.24,.062],[.3,.046],[.5,.066],[.72,.05],[1,.001]],t)},KS=1.45;
const lubang=(q,S)=>[.3,.36,.42,.48].forEach(y=>{const x=.026*sm(0,.45,(y-.085)/.6)+.004;[1,-1].forEach(z=>{q.cincin(S.p2,[x,y,z*.0115],null,.011,.0034,12,5);q.bola(S.ny,[x,y,z*.0105],null,[.0085,.0085,.004],8)})});
S_['ninja-6']={isi:T=>{const S=O;genggam(T,S,-.075,.085,.0215);T.kotak(S.p,[.004,.105,0],[.075,.035,.046],null,.25);T.kotak(S.t,[.004,.105,.022],[.03,.01,.006],null,.2);
  T.di(null,null,KS,q=>{q.bilah(.085,.6,{b:S.p,tajam:S.p2,al:0,n:40,d:.0105,x:KJ.x,l:KJ.l,r:t=>KJ.r(t)*.55});lubang(q,S);const L=[];for(let i=0;i<=16;i++){const t=i/16;L.push([KJ.x(t)+KJ.r(t)*.82,.085+t*.6,0,.0085*(1-.7*t*t)])}q.kawat(L,putih(0xeafffb),30,{sisi:6})})},
 energi:T=>T.di(null,null,KS,q=>{const L=[];for(let i=0;i<=16;i++){const t=i/16;L.push([KJ.x(t)+KJ.r(t)*.82,.085+t*.6,0,.021*(1-.6*t*t)])}q.kawat(L,en(0x10e0c0,.68,.05),30,{sisi:8})})};
S_['ninja-7']={isi:T=>{const S=K;genggam(T,S,-.075,.085,.0215);T.cetak([[-.05,.09],[.055,.085],[.04,.125],[-.03,.13]],.04,S.t);
  // bilah malam: tiga pecahan hitam yang melayang, disatukan cahaya
  T.di(null,null,KS,q=>{[[.09,.29],[.31,.47],[.49,.685]].forEach(([a,b],i)=>{const k=t=>(a-.085+t*(b-a))/.6;q.bilah(a,b-a,{b:i===1?S.p2:S.p,tajam:S.t,al:0,n:20,d:.0115,x:t=>KJ.x(k(t)),l:t=>KJ.l(k(t)),r:t=>KJ.r(k(t))});if(i)q.kotak(S.ny,[KJ.x(k(0)),a-.01,0],[.07,.0055,.007],[0,0,.12],.1)});lubang(q,S);q.kawat([[-.0,.12,.012,.003],[.02,.2,.013,.004],[.006,.27,.012,.002]],S.ny,10,{sisi:4});q.kawat([[-.0,.12,-.012,.003],[.02,.2,-.013,.004],[.006,.27,-.012,.002]],S.ny,10,{sisi:4})})},
 energi:T=>T.di(null,null,KS,q=>q.lembar((u,v)=>{const t=v,s=u*2-1;return[KJ.x(t)+(s<0?s*(KJ.l(t)+.014*(1-t)):s*(KJ.r(t)+.018*(1-t*.7))),.085+t*.615,0]},10,26,en(0xff8a1a,1,.8),{C:[0,.3,-9],w:(u,v)=>[mix(hx(0xffd070),hx(0xff6a10),v),.15+.75*Math.pow(Math.abs(u*2-1),3)]}))};
})();
