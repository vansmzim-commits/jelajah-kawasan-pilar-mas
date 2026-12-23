/* =====================================================================
   ZIRAH v2.10 — bentuk helm, zirah, perisai, dan sepatu.
   Satu zirah terdiri dari beberapa bagian yang mengikuti tulangnya:
   dada, pinggang, bahu, lengan; satu sepatu: kaki dan betis.
   Ukuran bagian badan memakai satuan rangka avatar (tinggi dada 0,265);
   titik asalnya sendi pemilik bagian itu. Bagian kiri dibuat, kanan dicermin.
   ===================================================================== */
const ZIRAH=(()=>{const{V,PI,hx,mix,sm,spl,bh,B,lain,mesh}=TEMPA;
// p pelat, p2 pelat kedua, t pelisir, k kain/kulit, gm permata, ny pendar
const GY={
 kulit:{p:B.kulit,p2:B.kulitT,t:B.kulitM,k:bh(0x4d5b38,0,.9),gm:B.perunggu,l:B.perunggu,ny:B.nyala},
 besi:{p:B.besi,p2:B.baja,t:B.emas,k:bh(0x1f3f77,0,.88),gm:bh(0x2f7fe0,0,.06,.35),l:B.emasT,ny:B.nyala},
 emas:{p:B.emas,p2:bh(0xd8921f,1,.3),t:bh(0xfff0bf,1,.16),k:bh(0xa3121e,0,.85),gm:bh(0xef1f45,0,.05,.45),l:B.perak,ny:B.nyala},
 samudra:{p:bh(0x1b55cf,.72,.2),p2:bh(0x0b2a6b,.72,.28),t:bh(0xd9eefb,1,.16),k:bh(0x0f7fa8,0,.8),gm:bh(0x4ff0ff,0,.05,.75),l:bh(0x7fd4f2,.9,.2),ny:bh(0x5af0ff,0,.4,1)},
 rimba:{p:bh(0x0f8a55,.7,.24),p2:bh(0x0a4a34,.65,.32),t:bh(0xf3c74e,1,.24),k:bh(0x5a3a1c,0,.85),gm:bh(0x8dff6a,0,.05,.7),l:bh(0x7ddc5a,.35,.34),ny:bh(0xb6ff7a,0,.4,.95)},
 bara:{p:bh(0x9c1118,.8,.26),p2:bh(0x241a20,.9,.36),t:bh(0xf59a2b,1,.26),k:bh(0x3a0a0d,0,.85),gm:bh(0xffb02e,0,.05,1),l:bh(0x3b2b30,.85,.36),ny:bh(0xff6a14,0,.5,1.15)},
 awan:{p:bh(0xf4f8ff,.35,.16),p2:bh(0x9fc4ee,.75,.22),t:bh(0xf7c95a,1,.2),k:bh(0x4aa3ea,0,.8),gm:bh(0x5fd8ff,0,.05,.8),l:bh(0xffffff,.1,.35),ny:bh(0xa8ecff,0,.4,1)},
 nebula:{p:bh(0x2b2470,.82,.2),p2:bh(0x120f33,.85,.26),t:bh(0xe79bff,1,.2),k:bh(0x5b1a86,0,.8),gm:bh(0xff7af0,0,.05,1),l:bh(0x7a5cff,.6,.16,.18),ny:bh(0xf58bff,0,.4,1.15)}};
GY.orbit={p:bh(0xf2f6fa,.45,.2),p2:bh(0x2b3a4a,.85,.3),t:bh(0xff7a2a,.8,.24),k:bh(0x16303f,0,.75),gm:bh(0x2dffd8,0,.05,1),l:bh(0xc9d6e0,.8,.22),ny:bh(0x35ffd8,0,.4,1.15)};
GY.kuasar={p:bh(0x2a1216,.85,.22),p2:bh(0x100a0e,.88,.28),t:bh(0xffc24a,1,.18),k:bh(0x5a1020,0,.8),gm:bh(0xff5a2a,0,.05,1.1),l:bh(0xff9a3a,.6,.16,.2),ny:bh(0xffb23a,0,.4,1.25)};
const SRP={orbit:'awan',kuasar:'nebula'};// bentuk dasar yang dipinjam
GY.angin={p:bh(0x2f9be8,.1,.36),p2:bh(0x1668b0,.1,.42),t:B.emas,k:bh(0x1668b0,0,.8),gm:bh(0x7fe6ff,0,.05,.8),l:bh(0xffffff,.05,.4),ny:B.nyala};
const gayaDari=id=>/angin/.test(id)?'angin':SETBY[id]?SETBY[id].id:/kulit|kayu|bot/.test(id)?'kulit':/besi/.test(id)?'besi':'emas';

/* ---------- lambang tiap set (di bidang xy, menghadap +z, jari-jari sekitar 1) ---------- */
function lambang(T,g,p,r,s){const S=GY[g];g=SRP[g]||g;T.di(p,r,s,q=>{
 if(g==='kulit'){q.tabungL(S.l,[0,0,0],[PI/2,0,0],1,.85,.3,16);q.bintang(S.t,[0,0,.14],null,[.7,.7,.5]);return}
 if(g==='besi'){q.cincin(S.t,[0,0,0],null,1,.13,28);q.bintang(S.t,[0,0,.02],null,[.92,.92,.8]);q.permata(S.gm,[0,0,.24],null,[.24,.24,.16])}
 else if(g==='emas'){for(let i=0;i<12;i++)q.kerucut(S.t,[Math.sin(i*PI/6)*.8,Math.cos(i*PI/6)*.8,0],[0,0,-i*PI/6],.16,i%2?.5:.85,4);q.cincin(S.p2,[0,0,.05],null,.86,.12,28);q.bintang(S.t,[0,0,.05],null,[.8,.8,.9]);q.permata(S.gm,[0,0,.32],null,[.28,.28,.2])}
 else if(g==='samudra'){q.permata(S.gm,[0,-.08,.12],null,[.4,.58,.3]);q.cincin(S.t,[0,-.08,.05],null,.62,.1,24);q.dua(z=>{z.kawat([[.1,-.85,0,.05],[.75,-.6,0,.13],[1.0,.05,0,.12],[.65,.5,0,.09],[.4,.25,.02,.05]],S.t,16);z.kawat([[.3,.55,0,.05],[.62,.95,0,.1],[1.05,1.15,0,.02]],S.t,10)});q.kerucut(S.t,[0,.5,0],null,.12,.85,4)}
 else if(g==='rimba'){[0,.8,-.8,1.7,-1.7].forEach((a,i)=>q.daun(i%2?S.t:S.l,[Math.sin(a)*.12,Math.cos(a)*.12-.1,.02],[0,0,-a],i?1.05:1.3,.36,S.t));q.permata(S.gm,[0,-.12,.2],null,[.34,.34,.24]);q.cincin(S.t,[0,-.12,.1],null,.38,.07,20)}
 else if(g==='bara'){q.permata(S.gm,[0,0,.12],null,[.52,.44,.26]);q.bola(B.hitam,[0,0,.31],null,[.09,.38,.1],8);q.dua(z=>{z.kawat([[.12,-.75,0,.05],[.7,-.35,.06,.15],[.72,.35,.06,.17],[.95,1.15,0,.02]],S.t,16);z.kawat([[.62,-.3,0,.12],[1.15,-.2,0,.09],[1.5,.35,0,.01]],S.l,12)});q.kerucut(S.t,[0,-.5,0],[0,0,PI],.16,.8,4)}
 else if(g==='awan'){q.dua(z=>{for(let i=0;i<4;i++)z.bulu(S.l,[.3,-.1-i*.12,-.02*i],[0,0,-(.75+i*.32)],1.5-i*.22,.2,S.p2)});q.cincin(S.t,[0,0,.05],null,.5,.1,24);q.permata(S.gm,[0,0,.12],null,[.4,.4,.26]);q.kerucut(S.t,[0,.48,0],null,.12,.6,4);q.kerucut(S.t,[0,-.48,0],[0,0,PI],.12,.8,4)}
 else{const L=[];for(let i=0;i<=16;i++){const a=-2.45+i/16*4.9;L.push([Math.sin(a+PI)*.9,Math.cos(a+PI)*.9,0,.03+.2*Math.pow(Math.cos((i/16-.5)*PI),1.2)])}q.kawat(L,S.t,30);q.bintang(S.ny,[0,.1,.05],null,[.62,.62,.6],4,.3);q.permata(S.gm,[0,.1,.18],null,[.2,.2,.18])}})}

/* ---------- dada ---------- */
const XD=[[-.22,.120],[-.16,.116],[-.11,.116],[-.05,.126],[.01,.137],[.045,.135],[.08,.106]],ZF=[[-.22,.094],[-.13,.092],[-.06,.1],[.0,.111],[.04,.105],[.08,.078]],ZB=[[-.22,.09],[-.13,.087],[0,.098],[.04,.096],[.08,.074]];
const pw=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e);
const badan=(a,y,e=0,lunas=1)=>{const s=Math.sin(a),c=Math.cos(a),x=(spl(XD,y)+e)*pw(s,.86);return c>=0?[x,y,(spl(ZF,y)+e)*pw(c,.86)+lunas*.012*Math.exp(-((a/.2)**2))*sm(-.16,-.02,y)*(1-sm(.03,.08,y))]:[x,y,(spl(ZB,y)+e)*pw(c,.86)]};
const atasD=a=>{const q=Math.abs(a);return .068-.026*Math.exp(-((q/.42)**2))-.052*sm(.85,1.4,q)},bawahD=a=>-.124-.026*Math.exp(-((a/.45)**2));
const depan=(e=0,L=1)=>(u,v)=>{const a=(u*2-1)*1.52,y=bawahD(a)+(atasD(a)-bawahD(a))*v;return badan(a,y,e,L)};
const belakang=(u,v)=>{const a=PI+(u*2-1)*1.66,q=Math.abs(u*2-1)*1.66,y=-.13+(.202-.052*sm(.95,1.5,q))*v;return badan(a,y,.001)};
// pelat perut yang menumpuk di atas pelat dada
const perut=(u,v)=>{const a=(u*2-1)*1.5,q=Math.abs(a),yb=bawahD(a)-.006,yt=-.052+.05*Math.exp(-((q/.36)**2))-.012*sm(.6,1.4,q);return badan(a,yb+(yt-yb)*v,.005+.002*v)};
const kerahB=(u,v)=>{const a=u*2*PI,s=Math.sin(a),c=Math.cos(a),r=v,x=.062+.062*Math.pow(r,1.1),z=c>0?.058+.034*r:.056+.03*r;return[s*x,.112-.05*Math.pow(r,1.25)-(c>0?.012*r*c:0),c*z]};
// ulir ukiran di atas lembaran: pusat (u0,v0), ukuran, arah
const ulir=(u0,v0,s,d,k=1.5)=>t=>{const a=t*PI*2*k,r=s*(1-t*.85);return[u0+d*(Math.cos(a)*r*.6-s*.6),v0+Math.sin(a)*r]};
function dada(T,g){const _o=g,S=GY[g],_g=(g=SRP[g]||g),kl=g==='kulit',mewah=!kl&&g!=='besi',f=depan(0,kl?.1:1),rp=.0042;
 // bayangan halus ke arah bawah supaya pelat tampak cekung
 const wp=(b,b2)=>(u,v)=>{const t=.72+.28*sm(0,.55,v),q=b2?mix(b2.c,b.c,sm(0,.7,v)):b.c;return[q.map(x=>x*t),b.g]};
 T.lembar(f,36,16,S.p,{w:wp(S.p,mewah?S.p2:0)});T.lembar(belakang,30,12,S.p,{w:wp(S.p,mewah?S.p2:0)});
 T.tepi(f,'b',rp,S.t,{n:44});T.tepi(belakang,'b',rp,S.t,{n:32});T.tepi(f,'cd',rp*.8,S.t,{n:12});
 T.lembar(kerahB,30,5,kl?S.p2:S.p,{w:(u,v)=>[(kl?S.p2:S.p).c.map(x=>x*(.7+.3*v)),0]});T.tepi(kerahB,'b',rp,S.t,{n:36,tutup:1});T.tepi(kerahB,'a',rp*1.15,S.t,{n:30,tutup:1});
 if(!kl){T.lembar(perut,32,8,mewah?S.p2:S.p,{w:wp(mewah?S.p2:S.p)});T.tepi(perut,'b',rp*.9,S.t,{n:40})}
 if(kl){// tali silang, jahitan, gesper, dan bantalan dada
  for(let i=0;i<4;i++){const y=.86-i*.17;T.jalur(f,[[.47,y],[.5,y-.045],[.53,y-.09]],.003,.002,B.kulitM,{naik:.004});T.jalur(f,[[.53,y],[.5,y-.045],[.47,y-.09]],.003,.002,B.kulitM,{naik:.006});[.462,.538].forEach(u=>T.bola(B.perunggu,f(u,y).map((x,k)=>k===2?x+.002:x),null,.0045,8))}
  [.2,.8].forEach(u0=>T.jalur(f,t=>[u0+(u0<.5?1:-1)*.03*Math.sin(t*PI),.05+t*.9],.0013,.0012,B.kulitM,{naik:.001,n:20}));
  const sb=t=>[.08+.86*t,.98-.86*t];T.jalur(f,sb,.0125,.0035,S.p2,{naik:.003,n:30});T.jalur(f,sb,.0085,.0042,B.kulit,{naik:.0035,n:30});T.kotak(B.perunggu,f(.62,.44).map((x,k)=>k===2?x+.009:x),[.034,.03,.006],[0,.35,-.75]);
  [[.3,.7],[.72,.78]].forEach(([u,v])=>{});return}
 // rusuk halus di pelat dada
 (g==='besi'?[.3,.4,.6,.7]:[.33,.67]).forEach(u=>T.jalur(f,t=>[u+(u-.5)*-.35*(1-t),.32+t*.56],.0022,.0026,S.p,{n:16}));
 [[.06,.9],[.94,.9],[.05,.45],[.95,.45],[.1,.12],[.9,.12]].forEach(([u,v])=>T.bola(S.t,f(u,v),null,.0042,8));
 if(mewah)[.3,.58].forEach(v=>T.jalur(perut,t=>[.12+t*.76,v-.06+.12*Math.cos((t-.5)*2.6)],.0022,.002,S.t,{n:26,naik:.0008}));if(mewah)[1,-1].forEach(d=>{T.jalur(f,ulir(.5+d*.2,.72,.13,d),.0024,.0022,S.t,{n:34,naik:.001});T.jalur(f,t=>[.5+d*(.1+.22*t),.60-.25*t*t],.0024,.0022,S.t,{n:14,naik:.001})});
 // punggung: tulang belakang berlapis
 for(let i=0;i<5;i++){const y=-.085+i*.032,z=spl(ZB,y);T.di([0,y,-z+.004],[.22,0,0],null,q=>q.cetak([[-.016,.012],[.016,.012],[.02,-.004],[0,-.018],[-.02,-.004]],.008,i%2?S.p2:S.t))}
 const zc=spl(ZF,.005)+.013;lambang(T,_o,[0,.008,zc],[-.05,0,0],g==='besi'?.026:.034);
 // hiasan khas
 if(g==='samudra')for(let r=0;r<3;r++)for(let i=-4;i<=4;i++){const a=(i+(r%2)*.5)*.2,q=badan(a,-.072-r*.017,.009);T.di(q,[-.12,a,0],null,z=>z.geo(gget('zt:ssk',()=>new THREE.SphereGeometry(1,8,5,0,PI*2,0,PI/2)),S.l,null,[PI/2,0,0],[.0125,.004,.0125]))}
 if(g==='rimba')T.dua(q=>{[[.045,.035,-1.1],[.07,.012,-1.6],[.075,-.02,-2.1]].forEach(([x,y,r],i)=>q.daun(i%2?S.l:S.t,[x,y,spl(ZF,y)*Math.sqrt(Math.max(.1,1-(x/.137)**2))+.006],[0,x*4,r],.055,.015,S.t))});
 if(g==='bara'){// retakan lava menyala
  [[[.36,.2],[.33,.34],[.37,.45],[.34,.58]],[[.64,.2],[.67,.36],[.62,.46],[.66,.6]],[[.24,.34],[.27,.5],[.23,.62]],[[.76,.34],[.73,.5],[.77,.64]]].forEach(L=>T.jalur(f,L,t=>.0034*(1-.6*t),.002,S.ny,{naik:.0008}));
  T.dua(q=>[[.03,.052],[.062,.062]].forEach(([x,y],i)=>q.kawat([[x,y,.095-i*.012,.009],[x*1.15,y+.012,.118-i*.01,.006],[x*1.3,y+.034,.124-i*.01,.001]],S.t,8)))}
 if(g==='awan')T.dua(q=>{for(let i=0;i<4;i++)q.bulu(S.l,[.032+i*.012,-.012-i*.012,.112-i*.006],[-.15,.45+i*.1,-1.15-i*.25],.06-i*.006,.011,S.p2)});
 if(g==='nebula'){const bt=[[.3,.55],[.36,.7],[.25,.78],[.2,.62],[.7,.55],[.64,.72],[.75,.8],[.81,.62]];[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7]].forEach(([a,b])=>T.jalur(f,[bt[a],[(bt[a][0]+bt[b][0])/2,(bt[a][1]+bt[b][1])/2],bt[b]],.0011,.0011,S.ny,{naik:.001}));bt.forEach(([u,v],i)=>{const q=f(u,v);T.bintang(S.ny,[q[0]*1.02,q[1],q[2]*1.02+.001],[0,(u-.5)*3,0],i%3?.0055:.009,4,.3)})}
}
/* ---------- pinggang: sabuk, lempeng paha, kain ---------- */
function pinggang(T,g){const _o=g,S=GY[g],_g=(g=SRP[g]||g),kl=g==='kulit',tinggi=!kl&&g!=='besi';
 const sab=(e=0)=>(u,v)=>{const a=u*2*PI,s=Math.sin(a),c=Math.cos(a);return[(.121+e)*pw(s,.9),.03+.03*v,(.097+e)*pw(c,.9)]};
 T.lembar(sab(0),32,2,kl?B.kulitT:S.p2);T.tepi(sab(0),'ab',.0036,S.t,{n:36,tutup:1});
 for(let i=0;i<12;i++){const a=i/12*2*PI+.26;T.bola(S.t,[.123*pw(Math.sin(a),.9),.045,.099*pw(Math.cos(a),.9)],null,.0042,6)}
 T.di([0,.045,.101],null,null,q=>{if(kl){q.kotak(B.perunggu,[0,0,0],[.042,.036,.008]);q.kotak(B.kulitT,[0,0,.004],[.024,.018,.006]);q.kotak(B.perunggu,[.004,0,.008],[.026,.004,.004])}else{q.tabungL(S.t,[0,0,0],[PI/2,0,0],.025,.021,.012,16);q.permata(S.gm,[0,0,.008],null,[.012,.012,.008])}});
 // lempeng: a arah hadap, l lebar sudut, h panjang
 const lemp=(a0,l,h,n,b,b2)=>{for(let k=n-1;k>=0;k--){const y0=.03-k*h/n*.86,f=(u,v)=>{const a=a0+(u*2-1)*l*(1+.05*k),y=y0-v*h/n*1.18-(k===n-1?.022*(1-(u*2-1)**2)*v:0),e=.008+.034*Math.pow((.03-y)/.1,1)*.8+.004*Math.sin(v*PI)-k*.0022;return[(.121+e)*pw(Math.sin(a),.9),y,(.097+e)*pw(Math.cos(a),.9)]};
   T.lembar(f,10,4,b,{w:(u,v)=>[mix(b.c,b2.c,k/n).map(x=>x*(.72+.28*sm(0,.5,v))),b.g]});T.tepi(f,k===n-1?'bcd':'b',.0032,S.t,{n:12});[.1,.9].forEach(u=>T.bola(S.t,f(u,.2),null,.003,6))}};
 if(kl){[-.75,.75].forEach(a=>lemp(a,.42,.07,1,B.kulit,B.kulit));lemp(2.2,.45,.07,1,B.kulit,B.kulit);lemp(-2.2,.45,.07,1,B.kulit,B.kulit);
  T.di([.128,.012,.03],[0,1.2,0],null,q=>{q.kotak(B.kulitM,[0,0,0],[.05,.045,.03],null,.2);q.kotak(B.kulitT,[0,.012,.004],[.054,.024,.034],null,.2);q.bola(B.perunggu,[0,.002,.022],null,.005,8)});return}
 // kain depan & belakang
 const kain=(z,h,w)=>{const f=(u,v)=>{const x=(u*2-1)*w*(1+.25*v),y=.032-v*h-(1-Math.abs(u*2-1))*.018*v;return[x,y,z*(.098+.034*v+.006*Math.sin(u*PI*4)*v)]};T.lembar(f,12,8,S.k,{C:[0,0,-z*9],balik:0,w:(u,v)=>[S.k.c.map(x=>x*(.62+.38*(.5+.5*Math.cos(u*PI*4))*(.6+.4*v))),0]});T.jalur(f,t=>[t,1],.0035,.0022,S.t,{n:14,C:[0,0,-z*9]});[0,1].forEach(u=>T.jalur(f,t=>[u,t],.0024,.0018,S.t,{n:8,C:[0,0,-z*9]}));return f};
 kain(1,tinggi?.15:.12,.036);kain(-1,tinggi?.19:.13,tinggi?.07:.05);
 if(tinggi)lambang(T,_o,[0,-.05,.121],[-.24,0,0],.015);
 [-.82,.82].forEach(a=>lemp(a,.4,tinggi?.098:.088,tinggi?3:2,S.p,S.p2));[-1.75,1.75].forEach(a=>lemp(a,.42,tinggi?.088:.075,2,S.p,S.p2));[-2.5,2.5].forEach(a=>lemp(a,.3,.08,2,S.p,S.p2))}

/* ---------- bahu kiri: titik asal sendi bahu, x keluar, y atas ---------- */
const kubah=(ph,rx,ry,rz,th,c=[.004,-.008,0],mulai=0)=>{const A=[Math.sin(ph),Math.cos(ph)],E=[Math.cos(ph),-Math.sin(ph)];return(u,v)=>{const p=u*2*PI,t=mulai+v*(th-mulai),s=Math.sin(t),q=Math.sin(p),w=q*s*rx*(q<0?.72:1),a=Math.cos(t)*ry;return[c[0]+A[0]*a+E[0]*w,c[1]+A[1]*a+E[1]*w,c[2]+Math.cos(p)*s*rz]}};
function bahu(T,g){const _o=g,S=GY[g],_g=(g=SRP[g]||g),n={kulit:2,besi:3,emas:3,samudra:3,rimba:3,bara:3,awan:2,nebula:2}[g],b2=g==='kulit'?B.kulitT:S.p2,bs=g==='kulit'||g==='besi'?1:1.1;
 for(let k=n;k>=0;k--){const c=[.004+k*.017,-.006-k*.017,0],f=kubah(.5+k*.24,(.062-k*.002)*bs,(.06-k*.004)*bs,(.07-k*.003)*bs,1.42,c,k?.55:0),b=k%2?b2:S.p;T.lembar(f,26,k?4:8,b,{C:c,w:(u,v)=>[b.c.map(x=>x*(.74+.26*(1-sm(.55,1,v)*.6))),b.g]});T.tepi(f,'b',.0037,S.t,{n:32,tutup:1,C:c});if(k<n)[.1,.25,.4].forEach(u=>T.bola(S.t,f(u,.86),null,.0036,6))}
 const f0=kubah(.5,.062*bs,.06*bs,.07*bs,1.42,[.004,-.006,0]);
 if(g==='kulit'){T.jalur(f0,t=>[t,.72],.0014,.0012,B.kulitM,{n:30,tutup:1,C:[0,0,0]});return}
 if(g==='besi'){T.jalur(f0,t=>[.25,t*.95],.003,.004,S.t,{n:12,C:[0,0,0]});T.di([.04,.045,.0],[0,PI/2,0],null,q=>{});return}
 [.12,.38,.62,.88].forEach(u=>T.jalur(f0,t=>[u+.05*Math.sin(t*PI*2),.25+t*.62],.0022,.0022,S.t,{n:14,C:[0,0,0],naik:.001}));
 T.di([.045,.052,0],[0,0,-.72],null,q=>{
  if(g==='emas'){// kepala singa bersayap
   q.permata(S.gm,[0,.008,0],null,[.014,.01,.014]);q.cincin(S.t,[0,.004,0],[PI/2,0,0],.017,.004,18);[-1,1].forEach(z=>{for(let i=0;i<4;i++)q.bulu(S.t,[0,0,z*(.016+i*.006)],[z*(.55+i*.3),z>0?-.4:.4,-.35],.075-i*.011,.011,S.p)})}
  if(g==='samudra')for(let i=0;i<7;i++){const a=(i-3)*.34;q.di([0,-.004,Math.sin(a)*.03],[a*1.05,0,-.25],null,z=>{z.kerucut(i%2?S.l:S.t,[0,0,0],null,.007,.085-Math.abs(i-3)*.012,5);z.lembar((u,v)=>[(u-.5)*.004,v*(.07-Math.abs(i-3)*.011),(u-.5)*.024*(1-v*.4)],3,3,lain(S.p,{g:.08}),{C:[-9,0,0]})})}
  if(g==='rimba'){[-1,0,1].forEach(i=>q.daun(i?S.l:S.t,[.0,.0,i*.018],[i*.75,PI/2,0],.09-Math.abs(i)*.02,.022,S.t));q.dua&&q.kawat([[0,0,-.01,.007],[.012,.045,-.02,.005],[-.004,.085,-.036,.002]],B.kayu,10);q.kawat([[.008,.035,-.018,.004],[.03,.06,-.012,.0015]],B.kayu,6);q.permata(S.gm,[.006,.006,.0],null,.011)}
  if(g==='bara'){[[0,.10,.0],[.0,.075,.034],[0,.075,-.034]].forEach(([x,h,z],i)=>q.kawat([[x,-.006,z,.017-(i?.004:0)],[x+.012,h*.45,z*1.25,.011],[x-.006,h,z*1.55,.001]],i?S.l:S.t,12));q.cincin(S.t,[0,.0,0],[PI/2,0,0],.02,.004,16);[-1,1].forEach(z=>q.permata(S.gm,[.034,-.018,z*.018],null,[.005,.004,.008]))}
  if(g==='awan')[-1,1].forEach(z=>{for(let i=0;i<5;i++)q.bulu(S.l,[-.002*i,0,z*(.004+i*.007)],[z*(.18+i*.27),z>0?-PI/2:PI/2,-.1],.115-i*.014,.015,S.p2)}),q.permata(S.gm,[.0,.006,0],null,.012);
  if(g==='nebula'){[[0,0,.11,0],[.004,.022,.075,.45],[.004,-.022,.075,-.45],[-.012,.036,.05,.8],[-.012,-.036,.05,-.8]].forEach(([x,z,h,r],i)=>q.kristal(i?S.l:S.ny,[x,-.006,z],[r,0,-.12],i?.011:.014,h,(X,Y)=>[mix(S.p.c,S.ny.c,sm(.1,.95,Y)),.15+.9*sm(.2,1,Y)]));q.cincin(S.t,[0,.004,0],[PI/2,0,0],.026,.0035,20)}})}

/* ---------- lengan bawah kiri: asal siku, y ke arah siku, tangan di y -0,134 ---------- */
function lengan(T,g){const _o=g,S=GY[g],_g=(g=SRP[g]||g),kl=g==='kulit';
 const f=(u,v)=>{const a=u*2*PI,y=-.128+v*.106,r=spl([[-.128,.05],[-.112,.0405],[-.08,.043],[-.045,.049],[-.022,.053]],y);return[Math.sin(a)*r+.002,y,Math.cos(a)*r]};
 T.lembar(f,20,8,S.p,{w:(u,v)=>[S.p.c.map(x=>x*(.76+.24*sm(0,.4,v))),S.p.g]});T.tepi(f,'ab',.0036,S.t,{n:26,tutup:1});
 if(kl){[.28,.68].forEach(v=>{T.jalur(f,t=>[t,v],.0055,.003,B.kulitT,{n:26,tutup:1,naik:.001});const q=f(.2,v);T.kotak(B.perunggu,[q[0]*1.06,q[1],q[2]*1.06],[.014,.016,.005],[0,1.25,0])});return}
 // pelat luar menonjol + pelindung siku
 const g2=(u,v)=>{const a=PI/2+(u*2-1)*(.85-.35*Math.abs(v-.4)),y=-.12+v*.098,r=spl([[-.12,.048],[-.09,.051],[-.022,.058]],y);return[Math.sin(a)*r+.003,y+(1-Math.abs(u*2-1))*.012*(v-.3),Math.cos(a)*r]};
 T.lembar(g2,10,8,S.p2);T.tepi(g2,'abcd',.0028,S.t,{n:12});const e=g2(.5,.45);if(g!=='besi')T.permata(S.gm,[e[0]+.002,e[1],0],null,[.006,.013,.009]);
 const C=[.012,.0,-.012],k=kubah(1.2,.045,.05,.047,1.25,[0,0,0]);T.di(C,[0,.5,0],null,q=>{q.lembar(k,20,6,S.p,{C:[0,0,0]});q.tepi(k,'b',.0034,S.t,{n:24,tutup:1,C:[0,0,0]});if(g==='bara'||g==='samudra'||g==='nebula')q.kerucut(g==='nebula'?S.ny:S.t,[.042,.016,0],[0,0,-1.2],.012,g==='bara'?.055:.04,6);else q.bola(S.t,[.046,.018,0],null,.0075,8)});
 if(g==='awan'||g==='emas')for(let i=0;i<3;i++)T.bulu(g==='awan'?S.l:S.t,[.048,-.09+i*.012,-.012],[-.5-i*.22,PI/2,0],.075-i*.012,.012,S.p2)}

/* ---------- lengan atas (zirah rantai) & paha kiri ---------- */
const rantai=(f,n,m)=>(u,v)=>{const p=f(u,v),k=1+.035*Math.abs(Math.sin(v*PI*n))+.012*Math.sin(u*PI*2*m+(Math.floor(v*n)%2)*PI);return[p[0]*k,p[1],p[2]*k]};
function lenganAtas(T,g){const _o=g,S=GY[g],_g=(g=SRP[g]||g),b=g==='besi'?bh(0x8d95a3,.9,.42):lain(S.p2,{r:.42});T.lembar(rantai((u,v)=>{const a=u*2*PI,y=-.158+v*.135,r=spl([[-.158,.051],[-.08,.0535],[-.02,.054]],y);return[Math.sin(a)*r,y,Math.cos(a)*r]},11,12),24,33,b,{w:(u,v)=>[b.c.map(x=>x*(.62+.5*Math.abs(Math.sin(v*PI*11)))),0]})}
function paha(T,g){const _o=g,S=GY[g],_g=(g=SRP[g]||g),f=(u,v)=>{const a=(u*2-1)*(1.75-.25*v),y=-.205+v*.13,r=spl([[-.205,.061],[-.14,.063],[-.07,.067]],y);return[Math.sin(a)*r,y+.012*Math.cos(a)*(v-.5),Math.cos(a)*r+.007*Math.exp(-((a/.24)**2))]};
 T.lembar(f,20,8,S.p,{w:(u,v)=>[mix(S.p2.c,S.p.c,sm(0,.6,v)).map(x=>x*(.75+.25*v)),S.p.g]});T.tepi(f,'abcd',.0034,S.t,{n:22});[.12,.88].forEach(u=>[.25,.75].forEach(v=>T.bola(S.t,f(u,v),null,.0036,6)));
 if(g!=='besi')T.jalur(f,t=>[.2+t*.6,.35+.3*Math.cos((t-.5)*2.8)],.0022,.002,S.t,{n:18,naik:.0006})}

/* ---------- betis kiri: asal lutut, mata kaki di y -0,218 ---------- */
function betis(T,g){const _o=g,S=GY[g];g=SRP[g]||g;if(g==='angin')g='awan';const kl=g==='kulit';
 const R_=[[-.2,.0535],[-.17,.0515],[-.13,.0565],[-.07,.0635],[-.02,.0625],[.01,.059]],y1=g==='kulit'?-.055:.004,f=(u,v)=>{const a=u*2*PI,y=-.198+v*(y1+.198+(kl?0:.012*Math.cos(a))),r=spl(R_,y),c=Math.cos(a);return[Math.sin(a)*r,y,c*r*1.02+(kl?0:.008*Math.exp(-((Math.min(u,1-u)*2*PI/.24)**2)))]};
 T.lembar(f,24,12,S.p,{w:(u,v)=>[(kl?S.p:mix(S.p2.c,S.p.c,sm(0,.6,v)),S.p.c).map(x=>x*(.7+.3*sm(0,.5,v))),S.p.g]});T.tepi(f,'b',.0042,S.t,{n:30,tutup:1});T.tepi(f,'a',.0034,S.t,{n:28,tutup:1});
 if(kl){const c=(u,v)=>{const a=u*2*PI,r=.066+.006*v;return[Math.sin(a)*r,-.05-v*.034,Math.cos(a)*r]};T.lembar(c,22,2,B.kulitM);T.tepi(c,'b',.0032,B.kulitT,{n:26,tutup:1});[.2,.5].forEach(v=>{T.jalur(f,t=>[t,v],.006,.0032,B.kulitT,{n:26,tutup:1,naik:.001});const q=f(.14,v);T.kotak(B.perunggu,[q[0]*1.06,q[1],q[2]*1.06],[.015,.018,.005],[0,.9,0])});return}
 [.3,.62].forEach(v=>T.jalur(f,t=>[.62+t*.76-(t>.5?0:0)>1?.62+t*.76-1:.62+t*.76,v],.0026,.0022,S.t,{n:18,naik:.0006}));
 // pelindung lutut
 T.di([0,.004,.012],[PI/2-.12,0,0],null,q=>{const k=kubah(0,.05,.056,.047,1.2,[0,0,0]),k2=(u,v)=>{const p=k(u,v);return[p[0],p[1]+.014*Math.exp(-((v/.35)**2)),p[2]]};q.lembar(k2,22,7,g==='besi'?S.p:S.p2,{C:[0,0,0]});q.tepi(k2,'b',.0038,S.t,{n:26,tutup:1,C:[0,0,0]});q.permata(g==='besi'?S.t:S.gm,[0,.068,0],null,[.011,.009,.013]);
  if(g==='bara')[-1,1].forEach(z=>q.kawat([[z*.028,.04,-.01,.009],[z*.044,.062,-.028,.006],[z*.046,.07,-.058,.001]],S.t,8));if(g==='rimba')[-1,1].forEach(z=>q.daun(S.l,[z*.02,.05,-.01],[-1.2,0,-z*.9],.05,.014,S.t))});
 if(g==='awan'||g==='emas')for(let i=0;i<4;i++)T.bulu(g==='awan'?S.l:S.t,[.056,-.15+i*.014,-.018],[-.42-i*.2,PI/2-.3,0],.1-i*.014,.014,S.p2);
 if(g==='samudra')for(let i=0;i<3;i++)T.di([.05,-.06-i*.035,-.03],[-.9,.5,-.5],null,q=>q.kerucut(S.l,[0,0,0],null,.01,.055-i*.008,4));
 if(g==='nebula')[[.055,-.05,.05],[.054,-.09,.04],[.05,-.125,.032]].forEach(([x,y,h])=>T.kristal(S.ny,[x,y,-.02],[-.5,0,-.75],.009,h,(X,Y)=>[mix(S.p.c,S.ny.c,Y),.2+.9*Y]))}

/* ---------- kaki kiri: asal mata kaki (0,089 dari tanah), ujung kaki +z ---------- */
function kaki(T,g){const _o=g,S=GY[g];g=SRP[g]||g;if(g==='angin')g='awan';const kl=g==='kulit',r=kl?0:1;
 const P=[[-.05,.026,.05],[-.042,.04,.085],[-.015,.045,.098],[.02,.047,.084],[.05,.05,.062],[.08,.049,.047],[.104,.041,.038],[.122+r*.008,.022,.026],[.13+r*.012,.004,.014]],W=P.map(p=>[p[0],p[1]]),H=P.map(p=>[p[0],p[2]]);
 const f=(z0,z1,e=0)=>(u,v)=>{const z=z0+(z1-z0)*v,a=(u*2-1)*PI/2,w=spl(W,z)+e,h=spl(H,z)+e;return[pw(Math.sin(a),.75)*w,-.083+pw(Math.max(0,Math.cos(a)),.62)*h+(r?.006*Math.exp(-((a/.25)**2)):0),z]},C={C:[0,-.07,.03]};
 const z1=P[P.length-1][0];T.lembar(f(-.05,z1),18,18,S.p,Object.assign({w:(u,v)=>[S.p.c.map(x=>x*(.6+.4*sm(0,.3,Math.min(u,1-u)))),S.p.g]},C));
 // tumit
 T.bola(S.p,[0,-.05,-.044],null,[.043,.042,.026],16);if(!kl)T.tepi((u,v)=>[(u*2-1)*.04,-.03-v*.03,-.046-.027*Math.sqrt(Math.max(0,1-(u*2-1)**2))],'d',.0027,S.t,{n:14,C:[0,-.05,0]});
 // sol
 const s=(e,y)=>(u,v)=>{const a=u*2*PI,z=.038+Math.cos(a)*(.092+e),w=spl(W,z)+.004+e;return[Math.sign(Math.sin(a))*Math.min(Math.abs(Math.sin(a))*.09,w)*v,y,.038+(z-.038)*v]},sb=kl?B.kulitT:S.p2;T.lembar((u,v)=>{const q=s(.002,0)(u,1);return[q[0],-.089+v*.014,q[2]]},28,1,sb);T.lembar(s(.002,-.089),28,1,sb,{C:[0,9,0]});
 const cuff=(u,v)=>{const a=u*2*PI,r=.049+.004*v+.004*(1-v);return[Math.sin(a)*r,-.03+v*.034,Math.cos(a)*r-.004]};T.lembar(cuff,20,2,kl?S.p:S.p2);
 if(kl){[.25,.5,.72].forEach(v=>T.jalur(f(-.05,z1,.002),t=>[.2+t*.6,v],.0035,.0022,B.kulitT,Object.assign({n:12},C)));T.jalur(f(-.05,z1),t=>[t,.8],.0014,.0013,B.kulitM,Object.assign({n:16},C));return}
 // lempeng bertumpuk di punggung kaki
 [[.076,.118],[.05,.088],[.024,.062],[-.004,.036]].forEach(([a,b],i)=>{const q=f(a,b,.0035+i*.0016);T.lembar(q,14,3,i%2?S.p2:S.p,C);T.tepi(q,'b',.0027,S.t,Object.assign({n:16},C))});
 if(g==='bara')[-1,0,1].forEach(x=>T.kawat([[x*.024,-.062,.112-Math.abs(x)*.008,.009],[x*.027,-.056,.136-Math.abs(x)*.01,.006],[x*.028,-.074,.158-Math.abs(x)*.012,.001]],S.t,8));
 else if(g!=='besi')T.permata(S.gm,[0,-.083+spl(H,.05)+.016,.052],[-.5,0,0],[.008,.007,.011]);
 if(g==='emas'||g==='awan')for(let i=0;i<4;i++)T.bulu(g==='awan'?S.l:S.t,[.045,-.035-i*.006,-.022],[-.65-i*.24,PI/2-.35,0],.085-i*.012,.013,S.p2);
 if(g==='nebula')T.kristal(S.ny,[.044,-.03,-.03],[-.7,0,-.6],.009,.05,(X,Y)=>[mix(S.p.c,S.ny.c,Y),.2+.9*Y]);if(g==='samudra')T.di([.04,-.03,-.03],[-1,.3,-.6],null,q=>[0,1,2].forEach(i=>q.kerucut(S.l,[0,0,i*.01],[i*.35,0,0],.007,.055-i*.01,4)))}

/* ---------- helm: jari-jari kepala = 1, asal pusat kepala, muka tetap terlihat ---------- */
// tepi bawah menurut sudut (0 = depan)
const tepiH=(a,o={})=>{const q=Math.abs(a);return(o.d??.24)+(o.pn||0)*Math.exp(-((q/.22)**2))+((o.s??-.62)-(o.d??.24))*sm(o.a0??.62,o.a1??.98,q)+((o.b??-.5)-(o.s??-.62))*sm(1.7,2.5,q)};
const kulitH=(o={})=>(u,v)=>{const a=(u*2-1)*PI,y0=tepiH(a,o),Rx=o.rx||1.13,Ry=o.ry||1.2,Rz=o.rz||1.16,t0=Math.acos(Math.max(-1,Math.min(1,y0/Ry))),t=v*t0,s=Math.sin(t),q=Math.abs(a),lk=o.lk===undefined?.1:o.lk,b=1+(o.mekar||.1)*sm(1.35,2.3,t)*(.35+.65*sm(1.2,2.2,q))+lk*Math.exp(-((Math.sin(a)*s/.16)**2))*(1-sm(1.35,1.7,t));return[Math.sin(a)*s*Rx*(b-lk*0),Math.cos(t)*Ry*(1+lk*.4*Math.exp(-((s*Math.sin(a)/.16)**2))),Math.cos(a)*s*Rz*b]};
function helm(T,g){const _o=g,S=GY[g],_g=(g=SRP[g]||g),kl=g==='kulit',O={kulit:{lk:0,s:-.45,b:-.35,d:.27,mekar:.05,ry:1.17},besi:{pn:-.1,s:-.68},emas:{pn:-.06,s:-.66,lk:.06},samudra:{pn:-.14,s:-.6,b:-.62},rimba:{pn:-.12,s:-.5,b:-.45,lk:.05},bara:{pn:-.18,s:-.74,b:-.66,a0:.58,a1:.9},awan:{pn:-.12,s:-.52,b:-.5,lk:.04},nebula:{pn:-.16,s:-.6,b:-.6}}[g],f=kulitH(O),C0={C:[0,-.1,0]},rt=.045;
 T.lembar(f,44,16,S.p,Object.assign({w:(u,v)=>[(kl?S.p.c:mix(S.p.c,S.p2.c,sm(.55,1,v))).map(x=>x*(1-.22*sm(.7,1,v))),S.p.g]},C0));
 T.jalur(f,t=>[t,1],rt,rt*.85,S.t,Object.assign({n:64,tutup:1},C0));
 // pita dahi
 const pita=(u,v)=>{const a=(u*2-1)*2.0,y=tepiH(a*.25,O)+.06+v*.2+.06*Math.exp(-((a/.3)**2))*v,s=Math.sqrt(Math.max(.05,1-(y/(O.ry||1.2))**2));return[Math.sin(a)*s*1.18,y,Math.cos(a)*s*1.215]};T.lembar(pita,30,2,kl?B.kulitT:S.p2);T.tepi(pita,'ab',.026,S.t,{n:32});
 // paku/engsel samping
 T.dua(q=>{q.di([1.15,-.02,.0],[0,PI/2,0],null,z=>{z.tabungL(S.t,[0,0,0],[PI/2,0,0],.17,.13,.09,14);z.bola(kl?B.perunggu:S.gm,[0,0,.05],null,[.085,.085,.05],10)})});
 if(kl){[0,.25,.5,.75].forEach(u=>T.jalur(f,t=>[u,.04+t*.8],.04,.03,B.kulitT,Object.assign({n:14},C0)));[.125,.375,.625,.875].forEach(u=>[.3,.55].forEach(v=>T.bola(B.perunggu,f(u,v),null,.045,8)));T.tabungL(B.perunggu,[0,1.17,0],null,.17,.08,.09,14);T.kerucut(B.perunggu,[0,1.2,0],null,.07,.2,8);return}
 [.2,.8].forEach(u=>[.62,.78,.92].forEach(v=>T.bola(S.t,f(u,v),null,.03,6)));
 // celah napas di pipi
 T.dua(q=>{for(let i=0;i<3;i++){const p=f(.665+i*.022,.86);q.kotak(B.hitam,[p[0]*1.01,p[1],p[2]*1.01],[.02,.2,.035],[0,(.33+i*.044)*PI,0])}});
 const zD=1.27,puncak=(t,h=0)=>[0,Math.cos(t)*(1.27+h),Math.sin(t)*(1.27+h)];// garis tengah dari dahi (t>0) ke belakang
 const jambul=(b,b2,n,h,lb)=>{for(let i=0;i<n;i++){const k=i/(n-1),t=.75-k*2.35,p=puncak(t,-.03);T.bulu(b,p,[t-.55-.35*k,0,0],h*(.62+.38*Math.sin(k*PI*.9+.2)),lb,b2,-.55)}};
 if(g==='besi'){T.kawat([.95,.6,.2,-.3,-.8,-1.3].map((t,i)=>[...puncak(t,.02),.05+.02*Math.sin(i/5*PI)]),S.t,20);jambul(bh(0x1f4fa8,0,.8),bh(0x4f8df0,0,.8),12,.62,.17);T.di([0,.42,zD-.03],[-.2,0,0],null,q=>lambang(q,_o,[0,0,0],null,.17))}
 if(g==='emas'){T.kawat([.95,.6,.2,-.3,-.8,-1.3].map((t,i)=>[...puncak(t,.03),.07+.02*Math.sin(i/5*PI)]),S.t,20);jambul(bh(0xc2142a,0,.78),bh(0xff5a4a,0,.78),16,.85,.2);T.dua(q=>{for(let i=0;i<5;i++)q.bulu(i%2?S.p:S.t,[1.14,.05+i*.05,-.05-i*.03],[-.35-i*.27,.55,-.42-i*.02],1.15-i*.14,.16,S.p2)});T.di([0,.46,zD-.02],[-.22,0,0],null,q=>lambang(q,_o,[0,0,0],null,.19))}
 if(g==='samudra'){// sirip tengah & samping berselaput
  const sirip=(q,n,p,r,s)=>q.di(p,r,s,z=>{const w=(u,v)=>{const a=-.95+u*1.9,L=(.72+.28*Math.sin(u*PI))*(1-.12*Math.abs(Math.sin(u*n*PI)));return[(.02*(1-v)),Math.cos(a)*L*v,Math.sin(a)*L*v]};z.lembar(w,n*4,4,lain(S.p,{c:0x3fb8ea,m:.3,g:.1}),{C:[-9,0,0],w:(u,v)=>[mix(S.p2.c,hx(0x7ff0ff),v),.05+.25*v]});for(let i=0;i<=n;i++){const e=w(i/n,1);z.kawat([[0,0,0,.035],[.01,e[1]*.55,e[2]*.55,.028],[0,e[1]*1.1,e[2]*1.1,.004]],S.t,6)}});
  sirip(T,6,[0,1.05,-.15],[-.25,0,0],1);T.dua(q=>sirip(q,4,[1.1,.1,-.1],[-.55,.35,-.62],.82));T.di([0,.4,zD],[-.2,0,0],null,q=>lambang(q,_o,[0,0,0],null,.17))}
 if(g==='rimba'){// tanduk rusa berlumut
  T.dua(q=>{q.kawat([[.62,.88,.1,.1],[.95,1.3,-.02,.085],[1.12,1.75,-.2,.065],[1.0,2.2,-.25,.012]],B.kayu,18);q.kawat([[.86,1.2,0,.065],[1.3,1.38,.18,.045],[1.5,1.72,.22,.01]],B.kayu,10);q.kawat([[1.08,1.62,-.14,.055],[1.42,1.86,-.18,.035],[1.5,2.14,-.16,.008]],B.kayu,10);q.kawat([[.76,1.05,.05,.055],[.72,1.38,.28,.035],[.62,1.62,.34,.008]],B.kayu,8);
   [[.75,.75,.25,-.9,0],[.95,.55,-.1,-1.3,.5],[.9,.72,-.35,-1.0,1],[1.16,.2,.1,-1.9,.3]].forEach(([x,y,z,r,yy],i)=>q.daun(i%2?S.t:S.l,[x,y,z],[0,yy,r],.62,.17,S.t));q.bola(S.gm,[1.3,1.4,.18],null,.06,8)});
  for(let i=0;i<7;i++){const a=(i-3)*.32;T.daun(i%2?S.l:S.t,[Math.sin(a)*1.13,.42,Math.cos(a)*1.17],[-.25,a,0],.46-Math.abs(i-3)*.03,.14,S.t)}T.permata(S.gm,[0,.42,zD],null,[.13,.17,.09])}
 if(g==='bara'){// kepala naga: tanduk besar, duri punggung, moncong di dahi
  T.dua(q=>{q.kawat([[.6,.72,.2,.21],[1.02,1.12,.02,.18],[1.32,1.62,-.32,.12],[1.26,2.08,-.72,.014]],S.t,22,{w:t=>mix(S.p2.c,S.t.c,sm(.15,.8,t))});for(let i=0;i<4;i++)q.cincin(S.l,[.72+i*.13,.84+i*.13,.15-i*.06],[.9,.75,0],.19-i*.01,.028,14);q.kawat([[1.05,.15,-.15,.13],[1.45,.28,-.4,.09],[1.72,.62,-.72,.01]],S.l,12);q.kawat([[1.05,-.28,-.1,.11],[1.36,-.32,-.35,.07],[1.6,-.12,-.62,.01]],S.l,10);
   q.di([.36,.5,1.13],[-.25,.35,.35],null,z=>{z.permata(S.gm,[0,0,.03],null,[.2,.075,.09]);z.kawat([[-.22,.03,.02,.03],[0,.13,.08,.06],[.26,.12,.0,.03]],S.t,8)});q.kawat([[.09,.28,1.22,.05],[.13,.2,1.36,.045],[.1,.08,1.38,.01]],S.t,8)});
  for(let i=0;i<6;i++){const t=.45-i*.36,p=puncak(t,-.06),h=.62-.06*Math.abs(i-1.5);T.kawat([[...p,.13],[0,p[1]+Math.cos(t-.5)*h*.55,p[2]+Math.sin(t-.5)*h*.55,.08],[0,p[1]+Math.cos(t-.85)*h,p[2]+Math.sin(t-.85)*h,.008]],i%2?S.l:S.t,8)}
  T.permata(S.gm,[0,.56,zD],null,[.12,.17,.09]);[[[.3,.35],[.33,.5],[.3,.62]],[[.7,.35],[.67,.5],[.7,.62]]].forEach(L=>T.jalur(f,L,.03,.02,S.ny,Object.assign({naik:.006},C0)))}
 if(g==='awan'){T.dua(q=>{for(let i=0;i<7;i++)q.bulu(S.l,[1.1,-.05+i*.08,-.02-i*.03],[-.2-i*.2,.5,-.55-i*.02],1.55-i*.17,.19,S.p2);q.cincin(S.t,[1.18,.12,.02],[0,PI/2-.2,0],.2,.045,18)});
  T.di([0,1.95,-.12],[PI/2+.18,0,0],null,q=>{q.cincin(lain(S.t,{g:.35}),[0,0,0],null,.72,.055,44,8);for(let i=0;i<12;i++)q.bola(S.ny,[Math.cos(i*PI/6)*.72,Math.sin(i*PI/6)*.72,0],null,.055,6)});T.kerucut(S.t,[0,.62,1.13],[-.25,0,0],.11,.85,4);[-1,1].forEach(d=>T.kerucut(S.t,[d*.24,.58,1.1],[-.25,0,-d*.35],.075,.5,4));T.permata(S.gm,[0,.5,zD],null,[.13,.19,.09])}
 if(g==='nebula'){// mahkota kristal & bulan sabit
  for(let i=0;i<9;i++){const a=(i-4)*.36,h=[.42,.6,.8,.98,1.25][4-Math.abs(i-4)];T.kristal(S.ny,[Math.sin(a)*.96,.5+.1*Math.cos(a),Math.cos(a)*.96],[.12*Math.cos(a)-.25,0,-Math.sin(a)*.42],.105,h,(x,y)=>[mix(S.p.c,S.ny.c,sm(.05,.9,y)),.12+.85*sm(.25,1,y)])}
  const L=[];for(let i=0;i<=18;i++){const a=-2.3+i/18*4.6;L.push([Math.sin(a)*1.25,Math.cos(a)*1.25+.95,-.95,.015+.12*Math.pow(Math.cos((i/18-.5)*PI),.9)])}T.kawat(L,S.t,34);[-2,-1,0,1,2].forEach(i=>T.bintang(S.ny,[Math.sin(i*.55)*1.25,Math.cos(i*.55)*1.25+.95,-.8],null,.16-Math.abs(i)*.02,4,.3));
  T.dua(q=>q.kawat([[.98,.35,.15,.13],[1.4,.7,-.08,.09],[1.55,1.25,-.32,.01]],S.t,14));T.permata(S.gm,[0,.42,zD+.02],null,[.14,.18,.1])}}

/* ---------- perisai: muka +z, asal genggaman ---------- */
function perisai(T,id){const g0=gayaDari(id),g=SRP[g0]||g0,S=id==='perisai-naga'?{p:bh(0x1c48b8,.75,.22),p2:bh(0x0a1f5c,.75,.28),t:B.emas,gm:bh(0x37e0ff,0,.05,.8),l:B.emasT,ny:bh(0x5fe6ff,0,.4,1)}:GY[g0],bulat=id==='perisai-kayu'||id==='perisai-besi';
 if(bulat){const r=.262,ky=id==='perisai-kayu',f=(u,v)=>{const a=u*2*PI,q=v*r;return[Math.sin(a)*q,Math.cos(a)*q,.05*(1-(v)**2)]},C={C:[0,0,-9]};
  if(ky){for(let i=0;i<7;i++){const x=(i-3)*r*2/7,l=r/7-.002;[1,-1].forEach(z=>T.lembar((u,v)=>{const X=x+(u*2-1)*l*z;return[X,(v*2-1)*Math.sqrt(Math.max(0,r*r-X*X)),z>0?.026-.006*Math.pow(Math.abs(u*2-1),6):-.004]},6,6,i%2?B.kayu:lain(B.kayu,{c:0x8d5d2c}),{C:[0,0,z>0?-9:9]}))}[-.1,.1].forEach(y=>{T.kotak(B.baja,[0,y,.028],[Math.sqrt(r*r-y*y)*1.96,.03,.008]);for(let i=-2;i<=2;i++)T.bola(B.besi,[i*.085,y,.034],null,.008,8)})}
  else{T.lembar(f,40,8,S.p,Object.assign({w:(u,v)=>[(((u*8|0)%2)?S.k.c:S.p.c).map(x=>x*(.8+.2*v)),0]},C));for(let i=0;i<8;i++)T.jalur(f,[[i/8,.36],[i/8,.6],[i/8,.95]],.005,.005,S.t,C);T.jalur(f,t=>[t,.36],.007,.007,S.t,Object.assign({n:32,tutup:1},C))}
  T.cincin(ky?B.baja:S.t,[0,0,.008],null,r,.017,44,8);for(let i=0;i<16;i++){const a=i/16*2*PI;T.bola(ky?B.besi:B.perak,[Math.sin(a)*r,Math.cos(a)*r,.024],null,.007,6)}
  T.bola(ky?B.baja:S.p,[0,0,.04],null,[.07,.07,.045],18);T.cincin(ky?B.besi:S.t,[0,0,.042],null,.07,.009,24);if(ky)T.kerucut(B.besi,[0,0,.075],[PI/2,0,0],.018,.04,8);else lambang(T,g0,[0,0,.086],null,.042);return}
 const i=Math.min(4,Math.max(0,SETS.indexOf(SETBY[id]))),k=(id==='perisai-naga'?.27:.285+i*.012),br={bara:1,nebula:1}[g];
 // garis luar: v 1 atas → 0 ujung bawah
 const lb=y=>k*spl(br?[[-1.42,.0],[-1.2,.2],[-.8,.56],[-.3,.82],[.2,.9],[.6,.86],[.86,1.02]]:[[-1.38,.0],[-1.15,.3],[-.7,.7],[-.2,.93],[.3,1],[.7,.98],[.9,.94]],y),f=(e,m=1)=>(u,v)=>{const x=u*2-1,yt=(br?.8+.3*Math.abs(x)**1.6-.1*Math.exp(-((x/.25)**2)):.86+.24*Math.exp(-((x/.42)**2))+.05*Math.abs(x)**3),yb=br?-1.42:-1.38,yy=yb+(yt-yb)*v,w=lb(Math.min(yy,.9))*m;return[x*w,(yb+(yt-yb)*(.5+(v-.5)*(m*.5+.5)))*k*1.02,e+.075*(1-(x*w/k)**2)-.03*((yy+.2)**2)+.012*Math.exp(-((x/.07)**2))]},C={C:[0,0,-9]};
 T.lembar(f(0),26,20,S.p2,C);const mk=f(.012,.84);T.lembar(mk,26,20,S.p,Object.assign({w:(u,v)=>[mix(S.p2.c,S.p.c,sm(0,.8,v)*(1-.35*Math.abs(u*2-1)**2)),S.p.g]},C));T.lembar((u,v)=>{const q=f(-.014)(u,v);return q},10,8,B.kulitT,C);
 T.tepi(f(0),'bcd',.0135,S.t,Object.assign({n:40},C));T.tepi(mk,'bcd',.006,S.t,Object.assign({n:36},C));[.1,.3,.5,.7,.9].forEach(v=>[0.02,.98].forEach(u=>v>.2&&T.bola(S.t,f(.012,.93)(u,v),null,.009,8)));
 [1,-1].forEach(d=>{T.jalur(mk,ulir(.5+d*.3,.78,.12,d),.0055,.005,S.t,Object.assign({n:32,naik:.002},C));T.jalur(mk,ulir(.5+d*.22,.32,.09,d,1.3),.0045,.004,S.t,Object.assign({n:26,naik:.002},C))});
 T.jalur(mk,t=>[.5,.05+t*.9],.006,.007,S.t,Object.assign({n:16},C));
 if(id==='perisai-naga'){// kepala naga timbul
  T.di([0,.02,.1],null,k*.5,q=>{q.bola(S.p,[0,.1,0],null,[.42,.4,.28],16);q.bola(S.p,[0,-.28,.12],null,[.26,.34,.26],14);q.dua(z=>{z.permata(S.gm,[.22,.12,.2],[0,.3,.4],[.13,.06,.08]);z.kawat([[.24,.36,0,.12],[.5,.72,0,.09],[.52,1.12,.06,.01]],S.t,14);z.kawat([[.36,.0,0,.1],[.78,.1,-.04,.06],[1.02,.42,-.04,.01]],S.t,12);z.bola(S.t,[.1,-.42,.34],null,.05,8);z.kawat([[.2,-.35,.2,.05],[.55,-.62,.1,.03],[.78,-.42,.05,.006]],S.t,12);z.kawat([[.06,.24,.24,.05],[.2,.27,.27,.06],[.38,.33,.12,.02]],S.t,8)});for(let i=0;i<4;i++)q.kerucut(S.t,[0,.42-i*.18,.2+i*.05],[.9,0,0],.07,.2,5)});return}
 lambang(T,g0,[0,.03,.1],null,k*.36);
 if(g==='samudra')for(let s=0;s<3;s++)T.jalur(mk,t=>[.08+t*.84,.2+s*.05+.02*Math.sin(t*PI*6+s)],.006,.004,s%2?S.t:S.ny,Object.assign({n:40,naik:.002},C));
 if(g==='rimba')T.dua(q=>[[.5,.75,-.5],[.8,.35,-1.0],[.8,-.05,-1.6],[.62,-.5,-2.1]].forEach(([x,y,r],i)=>q.daun(i%2?S.t:S.l,[x*k,y*k,.045],[0,.25,r],k*.62,k*.17,S.t)));
 if(g==='bara'){T.dua(q=>{q.kawat([[k*.75,k*.95,.03,.026],[k*1.12,k*1.3,.05,.018],[k*1.1,k*1.72,.08,.002]],S.t,12);q.kawat([[k*.84,k*.1,.02,.02],[k*1.2,k*.18,.04,.013],[k*1.36,k*.48,.06,.002]],S.l,10);q.kawat([[k*.72,-k*.45,.02,.017],[k*1.02,-k*.5,.04,.011],[k*1.18,-k*.28,.06,.002]],S.l,10)});[[[.3,.3],[.36,.42],[.3,.52],[.34,.62]],[[.7,.3],[.64,.42],[.7,.52],[.66,.62]]].forEach(L=>T.jalur(mk,L,t=>.007*(1-.5*t),.004,S.ny,Object.assign({naik:.002},C)))}
 if(g==='awan')T.dua(q=>{for(let i=0;i<6;i++)q.bulu(S.l,[k*.82,k*(.55-i*.2),-.0+i*.002],[0,.2,-.35-i*.27],k*(1.05-i*.1),k*.15,S.p2)});
 if(g==='nebula'){T.dua(q=>[[.72,.95,-.35,.7],[.92,.5,-.8,.55],[.86,.05,-1.15,.45]].forEach(([x,y,r,h])=>q.kristal(S.ny,[x*k,y*k,.02],[0,0,r],k*.1,k*h,(X,Y)=>[mix(S.p.c,S.ny.c,Y),.15+.9*Y])));[[.25,.55],[.32,.66],[.22,.74],[.75,.56],[.68,.68],[.79,.75],[.4,.3],[.6,.28]].forEach(([u,v],i)=>{const q=mk(u,v);T.bintang(S.ny,[q[0],q[1],q[2]+.004],null,i%2?.014:.022,4,.3)})}}

/* ---------- pemakaian ---------- */
const DADA_=[.263,.265,.182],BAG={dada,pinggang,bahu,lengan,lenganAtas,paha,betis,kaki,helm};
// bagian badan; k = 1 untuk sisi kanan (cermin)
const bagian=(n,g,k)=>mesh('z:'+n+':'+g,T=>n==='dada'?T.di(null,null,DADA_.map(x=>1/x),q=>dada(q,g)):BAG[n](T,g),k,n!=='dada');
// zirah utuh untuk patung toko dan NPC (tanpa rangka): dada, pinggang, dan bahu jadi satu
const utuh=g=>mesh('z:utuh:'+g,T=>T.di(null,null,DADA_.map(x=>1/x),q=>{dada(q,g);q.di([0,-.171,0],null,null,z=>pinggang(z,g));q.dua(z=>z.di([.113,.064,0],[0,0,-.3],null,y=>bahu(y,g)))}));
const satu=o=>{const g=new THREE.Group();g.add(o);return g};
return{GY,gaya:gayaDari,bagian,helm:id=>satu(mesh('helm:'+gayaDari(id),T=>helm(T,gayaDari(id)),false,true)),perisai:id=>satu(mesh('perisai:'+id,T=>perisai(T,id),false,true)),zirah:id=>satu(utuh(gayaDari(id))),lambang}})();
function helmMesh(id){return ZIRAH.helm(id)}
function shieldMesh(id){return ZIRAH.perisai(id)}
function armorMesh(id){return ZIRAH.zirah(id)}
