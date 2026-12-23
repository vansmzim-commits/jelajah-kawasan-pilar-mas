/* =====================================================================
   ZIRAH BULAN v2.24 — dua set armor teknologi buatan Bengkel Orbit.
   ORBIT  (Lv 105): eksosuit astronot, pelat keramik putih di atas baju
                    tekan gelap, lampu toska, aksen oranye.
   KUASAR (Lv 118): baju tempur hitam bersudut, tenaga bintang emas
                    mengalir di celah pelatnya.
   Ukuran dan titik asal tiap bagian sama dengan d_b_zirah.js.
   ===================================================================== */
(()=>{const{V,PI,mix,sm,spl,bh,B,lain}=TEMPA,{pw,badan,depan,belakang,kerahB,kubah,kulitH,tepiH,ZB,ZF}=ZIRAH.alat;
// p pelat, p2 pelat kedua, t aksen, k baju tekan, d celah gelap, ny lampu, gm inti, e warna energi, kc kaca
const GO={p:bh(0xd3dbe4,.16,.3),p2:bh(0x3a4b5e,.8,.32),t:bh(0xff7a2a,.35,.34),k:bh(0x18222d,.1,.62),d:bh(0x0a1016,.3,.6),l:bh(0xb9c6d2,.95,.24),ny:bh(0x35ffd8,0,.4,1.15),gm:bh(0xc8fff4,0,.3,1.2),e:0x2de2c5},
 GK={p:bh(0x2f2a3a,.8,.27),p2:bh(0x6b5a5c,.85,.33),t:bh(0xffbe42,.7,.32),k:bh(0x0e0b11,.2,.6),d:bh(0x050406,.3,.6),l:bh(0x8a5a2a,1,.28),ny:bh(0xff8f1f,0,.4,1.12),gm:bh(0xffe6a8,0,.3,1.1),e:0xff9420};
ZIRAH.GY.orbit=GO;ZIRAH.GY.kuasar=GK;
const en=(c,m,r,g)=>bh(c,m,r,g);// bahan PENDAR: m 0 padat di tengah, 1 terang di tepi; r kepekatan dasar; g kuat

/* ---------- alat permukaan keras ---------- */
const titik=(f,u,v,C)=>{const e=1e-3,U=Math.min(1-e,Math.max(e,u)),Q=Math.min(1-e,Math.max(e,v)),p=V(...f(u,v)),n=V(...f(U+e,Q)).sub(V(...f(U-e,Q))).cross(V(...f(U,Q+e)).sub(V(...f(U,Q-e)))).normalize(),d=C?p.clone().sub(V(...C)):V(p.x,0,p.z);if(d.dot(n)<0)n.negate();return[p,n]};
// pelat timbul bertepi miring di atas permukaan f; Q = 4 sudut [u,v] (kiri bawah, kanan bawah, kanan atas, kiri atas)
function pelat(T,f,Q,h,b,o={}){const rc=TEMPA.TINGKAT.rinci,S=rc?[0,.05,.28,.5,.72,.95,1]:[0,.07,.93,1],n=S.length-1,at=x=>{const i=Math.min(n-1,x*n|0);return S[i]+(S[i+1]-S[i])*(x*n-i)},hh=x=>Math.min(1,x*n,(1-x)*n);
 T.lembar((a,c)=>{const s=at(a),t=at(c),u=(1-t)*((1-s)*Q[0][0]+s*Q[1][0])+t*((1-s)*Q[3][0]+s*Q[2][0]),v=(1-t)*((1-s)*Q[0][1]+s*Q[1][1])+t*((1-s)*Q[3][1]+s*Q[2][1]),[p,m]=titik(f,u,v,o.C);p.addScaledVector(m,h*Math.max(0,Math.min(hh(a),hh(c)))+(o.naik||0));return[p.x,p.y,p.z]},n,n,b,{tetap:1,bv:1,C:o.C,w:o.w})}
// pelat yang sama di kiri dan kanan permukaan simetris
const pelat2=(T,f,Q,h,b,o)=>{pelat(T,f,Q,h,b,o);pelat(T,f,[1,0,3,2].map(i=>[1-Q[i][0],Q[i][1]]),h,b,o)};
// garis lurus antar titik L yang tetap menempel di permukaan lengkung
const garis=(T,f,L,w,b,o={})=>{const m=L.length-1;T.jalur(f,t=>{const i=Math.min(m-1,t*m|0),q=t*m-i;return[0,1].map(k=>L[i][k]+(L[i+1][k]-L[i][k])*q)},w,w*.6,b,Object.assign({naik:.0012,sisi:4,n:m*6},o))};
const garis2=(T,f,L,w,b,o)=>{garis(T,f,L,w,b,o);garis(T,f,L.map(([u,v])=>[1-u,v]),w,b,o)};
const baut=(T,b,p,r,s)=>T.tabungL(b,p,r,s,s*.8,s*.7,6);
// lampu batang dalam bingkai gelap
const lampu=(T,S,p,r,w,h,d=.004)=>T.di(p,r,null,q=>{q.kotak(S.d,[0,0,0],[w+.006,h+.006,d],null,.2);q.kotak(S.ny,[0,0,d*.45],[w,h,d*.6],null,.2)});
// corong pendorong menghadap -y
const corong=(T,S,p,r,s)=>T.di(p,r,s,q=>{q.bubut(S.p2,[[.7,.9],[.8,.4],[.62,.1],[1,-.8],[.86,-.8],[.5,.05]],null,null,null,14);q.tabungL(S.ny,[0,-.35,0],null,.55,.55,.1,10);q.cincin(S.t,[0,.42,0],[PI/2,0,0],.82,.09,16,5)});
// inti daya: segi enam (Orbit) atau belah ketupat berjet (Kuasar), menghadap +z, jari-jari 1
function inti(T,S,p,r,s){T.di(p,r,s,q=>{if(S===GO){q.tabungL(S.p2,[0,0,0],[PI/2,0,0],1.12,1,.4,6);q.tabungL(S.d,[0,0,.12],[PI/2,0,0],.86,.8,.3,6);q.cincin(S.ny,[0,0,.28],null,.6,.1,18,5);q.bola(S.gm,[0,0,.25],null,[.32,.32,.16],10);for(let i=0;i<3;i++){const a=i*2.094+.524;q.kotak(S.l,[Math.sin(a)*.6,Math.cos(a)*.6,.3],[.2,.34,.16],[0,0,-a],.2)}}
 else{q.cetak([[0,1.7],[.85,0],[0,-1.9],[-.85,0]],.4,S.t);q.cetak([[0,1.35],[.62,0],[0,-1.5],[-.62,0]],.42,S.d,[0,0,.08]);q.cetak([[0,1.1],[.42,0],[0,-1.2],[-.42,0]],.4,S.ny,[0,0,.16]);q.bola(S.gm,[0,0,.32],null,[.2,.42,.14],10)}})}

/* ---------- dada ---------- */
function dada(T,g){const S=ZIRAH.GY[g],o=S===GO,f=depan(0,.4),b=belakang,kr=(u,v)=>kerahB(u,v*1.22);
 const wk=(u,v)=>[S.k.c.map(x=>x*(.75+.25*Math.abs(Math.sin(v*PI*9)))),0];T.lembar(f,30,18,S.k,{w:wk});T.lembar(b,26,14,S.k,{w:wk});
 T.lembar(kr,28,6,S.p2);T.tepi(kr,'b',.0052,o?S.p:S.p2,{n:32,tutup:1,h:1});T.tepi(kr,'a',.0036,S.ny,{n:28,tutup:1});
 if(o){// pelat dada bulat besar, perut beruas, garis lampu di celahnya
  pelat2(T,f,[[.10,.50],[.455,.40],[.43,.95],[.13,.93]],.0125,S.p);pelat2(T,f,[[.015,.42],[.085,.49],[.115,.93],[.02,.90]],.008,S.p2);
  garis2(T,f,[[.095,.47],[.28,.40],[.455,.355]],.0024,S.ny);
  [[.03,.13],[.155,.245],[.27,.345]].forEach(([a,c],i)=>{pelat(T,f,[[.40-i*.012,a],[.60+i*.012,a],[.61+i*.012,c],[.39-i*.012,c]],.007,i===1?S.p2:S.p);pelat2(T,f,[[.13,a+.05],[.36-i*.012,a+.01],[.355-i*.012,c+.01],[.12,c+.05]],.0075,i===1?S.p:S.p2)});
  T.dua(q=>{q.di([.071,.034,.103],[-.2,.5,.06],null,z=>{lampu(z,S,[0,0,0],null,.026,.0055);z.kotak(S.t,[0,-.0125,0],[.026,.005,.004],null,.2)});baut(q,S.l,[.102,.0,.079],[PI/2,0,-.9],.0055)});
  T.kotak(S.t,[-.052,-.012,.1165],[.022,.004,.005],[-.1,-.42,0])}
 else{// sirip bersudut yang mengarah ke inti; tenaga emas di celahnya
  pelat2(T,f,[[.05,.60],[.40,.62],[.455,.96],[.10,.97]],.0145,S.p);pelat2(T,f,[[.03,.40],[.375,.36],[.405,.555],[.045,.545]],.0095,S.p2);pelat2(T,f,[[.08,.17],[.36,.10],[.385,.30],[.035,.345]],.0125,S.p);pelat(T,f,[[.45,.02],[.55,.02],[.60,.30],[.40,.30]],.009,S.p2);
  garis2(T,f,[[.03,.572],[.22,.585],[.42,.59],[.468,.66],[.485,.8]],.0027,S.ny);garis2(T,f,[[.03,.37],[.2,.345],[.39,.325],[.46,.4]],.0024,S.ny);garis2(T,f,[[.07,.12],[.24,.075],[.41,.05]],.002,S.ny);
  T.dua(q=>{q.cetak([[0,0],[.052,.012],[.068,.036],[.006,.014]],.007,S.t,[.018,.028,.112],[-.12,.42,0]);q.cetak([[0,0],[.045,.02],[.05,.036],[.004,.012]],.006,S.p2,[.02,.014,.117],[-.12,.42,0])})}
 inti(T,S,[0,o?.004:.0,spl(ZF,.005)+.012],[-.05,0,0],o?.0225:.0215);
 // punggung: ransel daya tipis dengan dua sel energi
 pelat2(T,b,[[.06,.35],[.36,.35],[.36,.93],[.12,.88]],.008,S.p);pelat2(T,b,[[.06,.05],[.36,.05],[.36,.28],[.06,.28]],.007,S.p2);
 T.di([0,.0,-.102],null,null,q=>{q.kotak(S.p2,[0,0,0],[.072,.13,.026],null,.25);q.kotak(o?S.p:S.p,[0,.012,-.012],[.05,.082,.016],null,.25);for(let i=0;i<3;i++)q.kotak(S.ny,[0,.036-i*.02,-.0215],[.028-i*.006,.0055,.004],null,.2);q.dua(z=>{z.tabungL(S.l,[.05,-.005,-.002],null,.0155,.0155,.1,12);z.tabungL(S.ny,[.05,.0,-.002],null,.0166,.0166,.02,12);z.tabungL(S.t,[.05,.047,-.002],null,.0172,.013,.012,12);corong(z,S,[.05,-.064,-.002],null,.0135)})})}

/* ---------- pinggang ---------- */
function pinggang(T,g){const S=ZIRAH.GY[g],o=S===GO,sab=(e,y0,h)=>(u,v)=>{const a=u*2*PI;return[(.121+e)*pw(Math.sin(a),.9),y0+h*v,(.097+e)*pw(Math.cos(a),.9)]};
 T.lembar(sab(.003,-.07,.132),30,10,S.k,{w:(u,v)=>[S.k.c.map(x=>x*(.7+.3*Math.abs(Math.sin(v*PI*4)))),0]});const s=sab(.002,.027,.034);T.lembar(s,32,2,S.p2);T.tepi(s,'ab',.0032,o?S.l:S.t,{n:36,tutup:1});T.jalur(s,t=>[t,.5],.0024,.002,S.ny,{n:36,tutup:1,naik:.0008,sisi:4});
 // kotak alat dan baterai mengelilingi sabuk
 [.55,.95,2.15,2.7].forEach((a,i)=>T.dua(q=>q.di([.127*pw(Math.sin(a),.9),.042,.103*pw(Math.cos(a),.9)*(1)],[0,a,0],null,z=>{z.kotak(i%2?S.p2:S.p,[0,0,.004],[.03,.038,.018],null,.22);z.kotak(i%2?S.ny:S.t,[0,.007,.0135],[.017,.0045,.003],null,.2)})));
 T.di([0,.044,.103],null,null,q=>{o?q.tabungL(S.p,[0,0,0],[PI/2,0,0],.027,.024,.014,6):q.cetak([[-.034,.016],[.034,.016],[.02,-.012],[0,-.026],[-.02,-.012]],.013,S.t);inti(q,S,[0,0,.007],null,.0125)});
 // pelat pinggul: tiap pelat terangkat dari badan makin ke bawah
 const plat=(a0,l,h,k)=>(u,v)=>{const a=a0+(u*2-1)*l,y=.024-(1-v)*h,e=.006+.3*(.024-y);return[(.121+e)*pw(Math.sin(a),.9),y,(.097+e)*pw(Math.cos(a),.9)]};
 const satu=(a0,l,h,b,b2)=>{const f=plat(a0,l,h);T.lembar(f,8,4,S.d);pelat(T,f,o?[[.08,.03],[.92,.03],[1,.98],[0,.98]]:[[.28,.0],[.72,-.0],[1,.98],[0,.98]],.0085,b);pelat(T,f,o?[[.24,.2],[.76,.2],[.76,.5],[.24,.5]]:[[.4,.12],[.6,.12],[.74,.5],[.26,.5]],.013,b2);garis(T,f,[[.2,.7],[.5,.7],[.8,.7]],.0024,S.ny,{naik:.0095})};
 [.8,-.8].forEach(a=>satu(a,.4,.108,S.p,S.p2));[1.68,-1.68].forEach(a=>satu(a,.38,.092,S.p2,S.p));[2.55,-2.55].forEach(a=>satu(a,.36,.09,S.p,S.p2));
 // pelindung tengah
 T.di([0,-.022,.113],[-.22,0,0],null,q=>{q.cetak([[-.03,.045],[.03,.045],[.025,-.02],[0,-.045],[-.025,-.02]],.011,S.p2);q.cetak([[-.018,.036],[.018,.036],[.014,-.012],[0,-.028],[-.014,-.012]],.013,S.p,[0,0,.004]);q.kotak(S.ny,[0,.006,.0125],[.005,.03,.003],null,.2)});
 T.di([0,-.018,-.112],[.22,0,0],null,q=>q.cetak([[-.035,.042],[.035,.042],[.025,-.02],[0,-.04],[-.025,-.02]],.012,S.p2))}

/* ---------- bahu kiri ---------- */
function bahu(T,g){const S=ZIRAH.GY[g],o=S===GO,c2=[.024,-.028,0],f2=kubah(.86,.066,.055,.07,1.45,c2,.5);
 T.lembar(f2,24,4,S.k,{C:c2});T.tepi(f2,'b',.005,S.p2,{n:26,tutup:1,C:c2,h:1});
 if(o){// kubah keramik dengan rel lampu dan pendorong kecil di belakang
  const c=[.004,-.004,0],f=kubah(.52,.074,.068,.082,1.4,c);T.lembar(f,28,9,S.p,{C:c});T.tepi(f,'b',.0055,S.p2,{n:32,tutup:1,C:c,h:1});const f3=kubah(.52,.0725,.0665,.0805,1.5,[.0065,-.0085,0],1.3);T.lembar(f3,28,2,S.ny,{C:c});
  pelat(T,f,[[.10,.34],[.40,.34],[.40,.84],[.10,.84]],.0065,S.p2,{C:c});pelat(T,f,[[.15,.46],[.35,.46],[.35,.72],[.15,.72]],.0095,S.p,{C:c});[.11,.39].forEach(u=>garis(T,f,[[u,.5],[u,.62],[u,.74]],.003,S.ny,{C:c,naik:.0075}));
  [.0,.5].forEach(u=>garis(T,f,[[u,.25],[u,.55],[u,.86]],.002,S.d,{C:c,naik:.0004}));garis(T,f,[[.56,.6],[.75,.6],[.94,.6]],.0035,S.t,{C:c,naik:.0006});
  T.di([.022,.022,-.076],[.55,0,-.35],null,q=>{q.tabungL(S.p2,[0,.0,0],null,.017,.017,.045,12);q.tabungL(S.t,[0,.024,0],null,.018,.012,.01,12);corong(q,S,[0,-.03,0],null,.0145)});
  T.di([.058,.06,0],[0,0,-.55],null,q=>{q.tabungL(S.l,[0,.012,0],null,.0035,.0025,.05,6);q.bola(S.t,[0,.04,0],null,.006,8)})}
 else{// tiga sirip pelat bersudut yang melayang, tenaga emas di antaranya
  const c=[.004,-.004,0],f=kubah(.52,.07,.064,.078,1.38,c);T.lembar(f,24,8,S.p,{C:c});T.tepi(f,'b',.0048,S.t,{n:30,tutup:1,C:c});const f3=kubah(.52,.0685,.0625,.0765,1.48,[.0065,-.0085,0],1.28);T.lembar(f3,24,2,S.ny,{C:c});
  pelat(T,f,[[.06,.3],[.44,.3],[.40,.86],[.10,.86]],.007,S.p2,{C:c});inti(T,S,[.066,.026,0],[0,PI/2,0],[.017,.0125,.017]);
  [[.0,.118,.0,.105],[.022,.092,-.38,.085],[.04,.066,-.8,.066]].forEach(([x,y,r,L],i)=>T.di([x+.018,.048-i*.022,0],[0,0,-.52+r],null,q=>{q.cetak([[-.042,0],[.05,0],[.022,L*.55],[-.03,L],[-.026,L*.4]],.0085,i===1?S.p2:S.p,null,[0,.55,0]);q.cetak([[-.036,.012],[-.029,.014],[-.021,L*.42],[-.0285,L*.88]],.0105,S.ny,null,[0,.55,0])}))}}

/* ---------- lengan ---------- */
function lengan(T,g){const S=ZIRAH.GY[g],o=S===GO,f=(u,v)=>{const a=u*2*PI,y=-.128+v*.106,r=spl([[-.128,.0475],[-.11,.041],[-.08,.0435],[-.045,.049],[-.022,.052]],y);return[Math.sin(a)*r+.002,y,Math.cos(a)*r]};
 T.lembar((u,v)=>{const p=f(u,Math.min(1,v*1.3));return[p[0],-.128+v*.138,p[2]]},20,10,S.k);[[0,.13],[.88,1]].forEach(([a,b])=>T.lembar((u,v)=>{const p=f(u,a+v*(b-a));return[p[0]*1.09,p[1],p[2]*1.09]},20,2,S.p2));[.155,.855].forEach(v=>T.jalur(f,t=>[t,v],.0032,.0022,S.ny,{n:22,tutup:1,naik:.002,sisi:4}));
 pelat(T,f,[[.05,.2],[.45,.2],[.47,.82],[.03,.82]],.0105,S.p);pelat(T,f,[[.55,.24],[.95,.24],[.95,.8],[.55,.8]],.007,S.p2);
 if(o)T.di([.0635,-.074,0],[0,PI/2,.06],null,q=>{q.kotak(S.p2,[0,0,0],[.036,.046,.009],null,.25);q.kotak(S.d,[0,0,.004],[.029,.038,.004],null,.2);[.01,.003,-.004].forEach((y,i)=>q.kotak(S.ny,[-.004+i*.002,y,.0062],[.016-i*.004,.0032,.002],null,.2));q.kotak(S.t,[0,-.0125,.0062],[.02,.004,.002],null,.2)});
 else T.di([.058,-.052,-.006],[0,0,-.06],null,q=>{q.cetak([[-.052,.0],[.022,.03],[.016,.042],[-.075,.034]],.007,S.p,[.008,0,0],[0,PI/2,PI/2]);q.cetak([[-.05,.026],[.016,.034],[.012,.0405],[-.07,.0325]],.0088,S.ny,[.0085,0,0],[0,PI/2,PI/2])});
 const C=[.012,0,-.012],k=kubah(1.2,.046,.05,.048,1.2,[0,0,0]);T.di(C,[0,.5,0],null,q=>{q.lembar(k,18,5,S.p,{C:[0,0,0]});q.tepi(k,'b',.004,S.p2,{n:22,tutup:1,C:[0,0,0],h:1});q.di([.047,.018,0],[0,0,-1.2],null,z=>{z.tabungL(S.p2,[0,0,0],null,.016,.013,.012,o?6:4);z.tabungL(S.ny,[0,.0065,0],null,.008,.008,.004,o?6:4)})})}
function lenganAtas(T,g){const S=ZIRAH.GY[g],f=(u,v)=>{const a=u*2*PI,y=-.158+v*.135,r=spl([[-.158,.05],[-.08,.0525],[-.02,.053]],y)*(1+.045*Math.abs(Math.sin(v*PI*7)));return[Math.sin(a)*r,y,Math.cos(a)*r]};
 T.lembar(f,20,28,S.k,{w:(u,v)=>[S.k.c.map(x=>x*(.55+.6*Math.abs(Math.sin(v*PI*7)))),0]});pelat(T,f,[[.13,.12],[.37,.12],[.37,.5],[.13,.5]],.007,S.p);garis(T,f,[[.25,.16],[.25,.3],[.25,.46]],.0024,S.ny,{naik:.0082})}

/* ---------- kaki ---------- */
function paha(T,g){const S=ZIRAH.GY[g],o=S===GO,f=(u,v)=>{const a=(u*2-1)*(1.9-.25*v),y=-.205+v*.13,r=spl([[-.205,.0605],[-.14,.0625],[-.07,.066]],y);return[Math.sin(a)*r,y,Math.cos(a)*r]};
 T.lembar((u,v)=>{const a=u*2*PI,y=-.222+v*.165,r=spl([[-.222,.06],[-.14,.0625],[-.057,.0665]],y);return[Math.sin(a)*r,y,Math.cos(a)*r]},24,13,S.k,{w:(u,v)=>[S.k.c.map(x=>x*(.7+.3*Math.abs(Math.sin(v*PI*8)))),0]});T.di(null,[0,PI,0],null,q=>pelat(q,f,[[.33,.12],[.67,.12],[.69,.85],[.31,.85]],.008,S.p2));
 if(o){pelat(T,f,[[.33,.1],[.67,.1],[.70,.95],[.30,.95]],.011,S.p);pelat2(T,f,[[.06,.2],[.28,.12],[.25,.9],[.06,.9]],.0085,S.p2)}else{pelat(T,f,[[.40,.02],[.60,.02],[.72,.95],[.28,.95]],.0125,S.p);pelat2(T,f,[[.05,.35],[.35,.04],[.235,.93],[.05,.93]],.0085,S.p2)}
 garis2(T,f,o?[[.305,.12],[.29,.5],[.275,.92]]:[[.37,.03],[.315,.5],[.257,.93]],.0025,S.ny);
 T.di([.071,-.128,.004],[0,PI/2,0],null,q=>{q.kotak(S.p,[0,0,0],[.036,.05,.014],null,.25);lampu(q,S,[0,.006,.0085],null,.02,.0055);q.kotak(S.t,[0,-.01,.0075],[.02,.005,.003],null,.2)})}
function betis(T,g){const S=ZIRAH.GY[g],o=S===GO,R_=[[-.2,.053],[-.17,.0515],[-.13,.0565],[-.07,.063],[-.02,.062],[.01,.0585]],f=(u,v)=>{const a=u*2*PI,y=-.198+v*.2,r=spl(R_,y);return[Math.sin(a)*r,y,Math.cos(a)*r*1.02]};
 T.lembar(f,22,12,S.k,{w:(u,v)=>[S.k.c.map(x=>x*(.7+.3*Math.abs(Math.sin(v*PI*9)))),0]});T.tepi(f,'ab',.0048,S.p2,{n:26,tutup:1,h:1});
 // tulang kering: u 0 = depan, jadi pelatnya melintasi sambungan
 const m=(u,v)=>{const x=u-.5;return f(x<0?x+1:x,v)};pelat(T,m,o?[[.36,.05],[.64,.05],[.67,.8],[.33,.8]]:[[.42,.02],[.58,.02],[.68,.82],[.32,.82]],.0125,S.p);pelat2(T,m,[[.17,.1],[.335,.08],[.305,.82],[.15,.78]],.0085,S.p2);garis2(T,m,o?[[.348,.1],[.335,.45],[.32,.8]]:[[.4,.03],[.355,.45],[.31,.82]],.0025,S.ny);pelat2(T,f,[[.32,.14],[.48,.14],[.48,.86],[.32,.86]],.009,S.p);
 [.3,.42].forEach(v=>garis(T,m,[[.44,v],[.5,v],[.56,v]],.0026,v<.4?S.t:S.d,{naik:.0128}));
 // pendorong di betis belakang
 T.dua(q=>{corong(q,S,[.024,-.09,-.07],[.12,0,0],.0145);q.kotak(S.p2,[.024,-.06,-.066],[.024,.045,.018],[.1,0,0],.25)});
 T.di([0,.004,.012],[PI/2-.12,0,0],null,q=>{const k=kubah(0,.052,.058,.048,1.2,[0,0,0]);q.lembar(k,20,6,S.p,{C:[0,0,0]});q.tepi(k,'b',.0042,S.p2,{n:24,tutup:1,C:[0,0,0],h:1});q.di([0,.057,0],null,null,z=>{z.tabungL(S.p2,[0,0,0],null,.024,.019,.012,o?6:4);z.tabungL(S.ny,[0,.0065,0],null,.011,.011,.004,o?6:4)})});
 if(!o)T.di([.06,-.05,-.01],[-.15,0,-.1],null,q=>{q.cetak([[-.03,-.03],[.018,-.012],[.012,.03],[-.052,.066]],.008,S.p,null,[0,PI/2,0]);q.cetak([[-.031,-.014],[-.025,-.01],[-.03,.026],[-.046,.052]],.0098,S.ny,null,[0,PI/2,0])})}
function kaki(T,g){const S=ZIRAH.GY[g],o=S===GO,P=[[-.05,.03,.052],[-.042,.042,.087],[-.015,.046,.1],[.02,.048,.086],[.05,.051,.064],[.08,.051,.05],[.108,.045,.042],[.13,.034,.033],[.142,.018,.02]],W=P.map(p=>[p[0],p[1]]),H=P.map(p=>[p[0],p[2]]),C={C:[0,-.07,.03]};
 const f=(u,v)=>{const z=-.05+.192*v,a=(u*2-1)*PI/2;return[pw(Math.sin(a),.62)*spl(W,z),-.081+pw(Math.max(0,Math.cos(a)),.55)*spl(H,z),z]};T.lembar(f,18,16,S.p,C);T.bola(S.p,[0,-.05,-.044],null,[.044,.042,.027],14);
 // sol magnet tebal dengan garis lampu
 const s=(e,y0,y1)=>(u,v)=>{const a=u*2*PI,z=.042+Math.cos(a)*(.098+e),w=spl(W,Math.min(.142,z))+.005+e;return[Math.sign(Math.sin(a))*Math.min(Math.abs(Math.sin(a))*.1,w),y0+(y1-y0)*v,z]};T.lembar(s(.001,-.089,-.0805),28,1,S.d);T.lembar(s(.003,-.0805,-.0765),28,1,S.ny);T.lembar(s(.001,-.0765,-.066),28,1,S.p2);T.lembar((u,v)=>{const q=s(.001,-.089,-.089)(u,0);return[q[0]*v,-.089,.042+(q[2]-.042)*v]},28,1,S.d,{C:[0,9,0]});
 const cuff=(u,v)=>{const a=u*2*PI;return[Math.sin(a)*.054,-.03+v*.034,Math.cos(a)*.054-.004]};T.lembar(cuff,20,2,S.p2);T.tepi(cuff,'b',.004,o?S.t:S.t,{n:22,tutup:1});
 pelat(T,f,o?[[.28,.76],[.72,.76],[.68,.95],[.32,.95]]:[[.3,.72],[.7,.72],[.56,.97],[.44,.97]],.006,S.p2,C);pelat(T,f,[[.3,.42],[.7,.42],[.7,.7],[.3,.7]],.008,o?S.p2:S.p,C);garis(T,f,[[.36,.565],[.5,.565],[.64,.565]],.003,S.ny,Object.assign({naik:.0085},C));
 T.dua(q=>{q.di([.048,-.045,.012],[0,PI/2,.1],null,z=>{z.tabungL(S.p2,[0,0,0],[PI/2,0,0],.017,.014,.012,o?6:4);z.tabungL(S.ny,[0,0,.0065],[PI/2,0,0],.008,.008,.003,o?6:4)})});T.di([0,-.045,-.07],[.1,0,0],null,q=>{q.kotak(S.p2,[0,0,0],[.036,.03,.014],null,.25);q.kotak(S.ny,[0,-.002,-.0075],[.022,.006,.003],null,.2)})}

/* ---------- helm: muka tetap terlihat di balik kaca tipis ---------- */
const OH={orbit:{lk:0,d:.34,s:-.66,b:-.6,a0:.86,a1:1.12,mekar:.03,rx:1.17,ry:1.23,rz:1.2},kuasar:{lk:.05,d:.36,pn:-.1,s:-.74,b:-.62,a0:.84,a1:1.06,mekar:.05,rx:1.15,ry:1.21,rz:1.19}};
function helm(T,g){const S=ZIRAH.GY[g],o=S===GO,O=OH[g],f=kulitH(O),C={C:[0,-.1,0]};
 T.lembar(f,44,16,S.p,Object.assign({w:(u,v)=>[S.p.c.map(x=>x*(1-.2*sm(.8,1,v))),0]},C));T.jalur(f,t=>[t,1],.055,.05,S.p2,Object.assign({n:60,tutup:1},C));T.jalur(f,t=>[.32+t*.36,1],.026,.03,S.ny,Object.assign({n:26,naik:.045},C));
 // sekat pelat
 [[.32,.68],[.68,.32]].forEach(([u])=>garis(T,f,[[u,.12],[u,.45],[u,.86]],.02,S.d,Object.assign({naik:.004},C)));garis(T,f,[.05,.12,.2,.28].map(u=>[u,.7]),.02,S.d,Object.assign({naik:.004},C));garis(T,f,[.95,.88,.8,.72].map(u=>[u,.7]),.02,S.d,Object.assign({naik:.004},C));
 // alat dengar bundar + antena, pelindung rahang
 T.dua(q=>{q.di([1.17,-.04,-.02],[0,PI/2,0],null,z=>{z.tabungL(S.p2,[0,0,0],[PI/2,0,0],.31,.26,.17,o?18:6);z.tabungL(o?S.t:S.t,[0,0,.08],[PI/2,0,0],.21,.19,.06,o?18:6);z.tabungL(S.d,[0,0,.1],[PI/2,0,0],.16,.15,.06,o?18:6);z.cincin(S.ny,[0,0,.135],null,.1,.026,14,5)});
  q.kawat([[1.1,-.36,.2,.13],[.98,-.66,.52,.12],[.68,-.86,.84,.1],[.4,-.93,.98,.07]],S.p2,12,{sisi:5});q.kawat([[1.14,-.44,.3,.032],[1.02,-.68,.6,.032],[.74,-.84,.9,.03]],S.ny,8,{sisi:4})});
 if(o){// rel atas dengan lampu senter dan antena
  T.kawat([[0,1.2,.42,.1],[0,1.3,0,.13],[0,1.16,-.55,.12],[0,.72,-1.02,.09]],S.p2,16,{sisi:6,pipih:1.5});T.kawat([[0,1.33,.3,.035],[0,1.41,0,.04],[0,1.28,-.52,.035]],S.ny,10,{sisi:4});
  T.di([0,.86,.9],[-.72,0,0],null,q=>{q.kotak(S.p2,[0,0,.05],[.52,.2,.16],null,.25);[-.14,.14].forEach(x=>q.tabungL(S.gm,[x,0,.13],[PI/2,0,0],.07,.07,.05,10))});
  T.di([1.24,.18,-.12],[-.2,0,-.12],null,q=>{q.tabungL(S.l,[0,.36,0],null,.035,.02,.72,6);q.bola(S.t,[0,.76,0],null,.065,8)});T.kotak(S.t,[-.62,.86,.72],[.2,.07,.05],[-.6,-.6,.2],.2)}
 else{// mahkota sirip pelat menyapu ke belakang
  for(let i=0;i<3;i++)T.di([0,.98-i*.12,.36-i*.5],[-.82-i*.38,0,0],null,q=>{q.cetak([[-.05,0],[-.52,.1],[-.36+i*.02,.42],[.12,.95-i*.1],[.16,.5]],.12,i%2?S.p2:S.p,null,[0,PI/2,0]);q.cetak([[-.32,.24],[-.24,.2],[.1,.62],[.1,.8-i*.1]],.15,S.ny,null,[0,PI/2,0])});
  T.dua(q=>{q.di([1.12,.26,-.05],[-.55,.12,-.3],null,z=>{z.cetak([[-.16,-.1],[.2,0],[.12,.42],[-.2,1.12],[-.16,.4]],.09,S.p,null,[0,-PI/2,0]);z.cetak([[-.12,.06],[-.05,.08],[-.08,.46],[-.17,.92]],.115,S.ny,null,[0,-PI/2,0])});q.cetak([[0,0],[.5,.2],[.62,.42],[.04,.2]],.09,S.t,[.03,.5,1.2],[-.2,.42,0])});inti(T,S,[0,.6,1.18],[-.3,0,0],.12)}}
// kaca depan tipis dengan garis data
function helmE(T,g){const o=g==='orbit',c=o?0x5fe9ff:0xffa030,k={C:[0,0,-.2]},f=(u,v)=>{const a=(u*2-1)*1.12,yb=-.34-(o?.1:.02)*Math.cos(a*1.3),y=yb+(.4-yb)*v,s=Math.sqrt(1-(y/1.6)**2);return[Math.sin(a)*s*1.27,y,Math.cos(a)*s*1.33]};
 T.lembar(f,24,6,en(c,1,.2,.75),Object.assign({w:(u,v)=>[en(c,1,0,0).c,.55+.45*sm(.75,1,v)+.4*sm(.12,0,v)]},k));const b=en(o?0xc8fff4:0xffe2a0,0,.8,.95);T.jalur(f,t=>[t,0],.012,.01,en(c,0,.5,.6),Object.assign({n:24,sisi:4},k));
 [[.1,.7,.2],[.1,.58,.16],[.1,.46,.18]].forEach(([u,v,l])=>T.jalur(f,[[u,v],[u+l*.5,v],[u+l,v]],.012,.004,b,Object.assign({naik:.01,sisi:4},k)));T.jalur(f,t=>[.87+.035*Math.cos(t*PI*2),.58+.12*Math.sin(t*PI*2)],.01,.004,b,Object.assign({n:16,tutup:1,naik:.01,sisi:4},k))}

/* ---------- perisai: rangka mesin kecil yang memancarkan medan energi ---------- */
const segi=(n,rx,ry,a0=0)=>Array.from({length:n},(_,i)=>{const a=a0+i/n*2*PI;return[Math.sin(a)*rx,Math.cos(a)*ry]});
const rangka=(T,P,w,d,b,z=0)=>P.forEach((p,i)=>{const q=P[(i+1)%P.length],x=q[0]-p[0],y=q[1]-p[1];T.kotak(b,[(p[0]+q[0])/2,(p[1]+q[1])/2,z],[Math.hypot(x,y),w,d],[0,0,Math.atan2(y,x)],.25)});
const PO=[[0,.40],[.27,.27],[.29,-.13],[0,-.42],[-.29,-.13],[-.27,.27]];
function perisai(T,g){const S=ZIRAH.GY[g];
 if(g==='orbit'){// enam ruas rangka putih, engsel, lampu, dan pemancar di tengah
  rangka(T,PO,.034,.03,S.p2);PO.forEach((p,i)=>{const q=PO[(i+1)%6],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],x=q[0]-p[0],y=q[1]-p[1],r=Math.atan2(y,x),L=Math.hypot(x,y);T.di([m[0],m[1],.006],[0,0,r],null,z=>{z.kotak(S.p,[0,0,0],[L*.66,.046,.036],null,.25);z.kotak(S.ny,[0,-.0,.019],[L*.42,.008,.004],null,.2);z.kotak(S.t,[L*.27,0,.018],[.02,.03,.005],null,.2)});T.tabungL(S.l,[p[0],p[1],.004],[PI/2,0,0],.032,.027,.044,6);T.tabungL(S.ny,[p[0],p[1],.027],[PI/2,0,0],.012,.012,.004,6)});
  [[0,1],[1,2],[2,3]].forEach(([i])=>{const a=PO[i],b=PO[i+3];[a,b].forEach(p=>{const L=Math.hypot(...p);T.kotak(S.p2,[p[0]*.62,p[1]*.62,.004],[L*.66,.014,.014],[0,0,Math.atan2(p[1],p[0])],.25)})});
  T.tabungL(S.p,[0,0,.012],[PI/2,0,0],.105,.092,.04,6);inti(T,S,[0,0,.036],null,.066);return}
 // Kuasar: empat sayap pelat hitam mengelilingi inti
 [1,-1].forEach(k=>T.di(null,null,[k,1,1],q=>{q.di([.018,.03,.0],[0,-.16,0],null,z=>{z.cetak([[.012,.05],[.14,.02],[.30,.16],[.25,.36],[.12,.44],[.012,.33]],.03,S.p);z.cetak([[.05,.10],[.13,.075],[.235,.17],[.2,.31],[.115,.36],[.05,.29]],.034,S.p2,[0,0,.007]);z.cetak([[.012,.022],[.14,-.008],[.27,.06],[.235,-.2],[.012,-.46]],.03,S.p);z.cetak([[.05,-.03],[.14,-.045],[.21,-.01],[.185,-.17],[.05,-.34]],.034,S.p2,[0,0,.007]);
   z.kawat([[.012,.036,.012,.0085],[.14,.006,.012,.0085],[.285,.11,.012,.005]],S.ny,8,{sisi:4});z.kawat([[.09,.13,.028,.005],[.17,.19,.028,.005],[.15,.29,.028,.004]],S.ny,8,{sisi:4});z.kawat([[.09,-.07,.028,.005],[.15,-.08,.028,.005],[.135,-.17,.028,.005],[.075,-.27,.028,.003]],S.ny,8,{sisi:4});
   z.cetak([[.25,.36],[.30,.16],[.36,.30],[.30,.50]],.018,S.t);z.cetak([[.27,.06],[.235,-.2],[.32,-.12],[.35,.03]],.018,S.t)})}));
 T.kotak(S.ny,[0,-.03,.006],[.012,.74,.016],null,.2);inti(T,S,[0,.02,.034],null,.074)}
function perisaiE(T,g){const S=ZIRAH.GY[g];
 if(g==='orbit'){const s=.056,dalam=(x,y)=>{for(let i=0;i<6;i++){const a=PO[i],b=PO[(i+1)%6];if((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0])>-.012)return false}return true},zz=(x,y)=>.03*(1-(x*x+y*y)/.16);
  T.lembar((u,v)=>{const i=u*6,j=Math.min(5,i|0),t=i-j,a=PO[j],b=PO[(j+1)%6],x=(a[0]+(b[0]-a[0])*t)*v,y=(a[1]+(b[1]-a[1])*t)*v;return[x,y,zz(x,y)]},24,4,en(S.e,0,.24,.62),{C:[0,0,-9],tetap:1});
  for(let r=-6;r<=6;r++)for(let q=-5;q<=5;q++){const x=(q+(r&1)*.5)*s*1.732,y=r*s*1.5;if(!dalam(x,y)||Math.hypot(x,y)<.11)continue;const H=segi(6,s*.88,s*.88).map(([a,b])=>V(x+a,y+b,zz(x,y)+.004));H.push(H[0].clone());T.pita(H,H.map(()=>V(0,0,1)),.0032,.0012,en(0xa8fff0,0,.75,.95),{sisi:4,tutup:1})}return}
 const P=[[0,.52],[.20,.5],[.39,.36],[.41,.05],[.33,-.2],[0,-.55]];T.dua(q=>{for(let i=0;i<5;i++){const a=P[i],b=P[i+1];q.lembar((u,v)=>{const x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,k=.8+.2*v;return[x*k,y*k,-.006-.05*x]},4,3,en(S.e,0,.6,1),{C:[0,0,-9],w:(u,v)=>[mix(en(0xff5a1a,0,0,0).c,en(0xffd27a,0,0,0).c,v),.15+.8*v*v]})}})}

ZIRAH.MODERN.orbit=ZIRAH.MODERN.kuasar={dada,pinggang,bahu,lengan,lenganAtas,paha,betis,kaki,helm,helmE,perisai,perisaiE};
})();
