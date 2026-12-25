/* =====================================================================
   KAPAL INDUK SEMUA RAS v2.101, bagian A: galangan bersama.
   Standar operasionalnya sama dengan Nusantara, jadi setiap kapal wajib punya (letaknya dihitung dari lebar geladak):
     8 meriam besar, 10 meriam cepat, 4 kotak rudal, 4 landasan robot di jalur tengah, Meriam Inti di haluan (0, 4, 150),
     anjungan kemudi di haluan (roda kemudi di KSK), pagar geladak, hanggar samping, lampu, mesin, dan awak bangsanya.
   Tinggi geladak selalu KIB.dk (20 m), panjang ±300 m, haluan +z, satuan meter.
     KSR[id]   rancangan satu kapal (isinya di e_model_kapal_ras_b.js):
       p       warna {a utama, b kedua, c gelap, d hiasan, e cahaya, f cahaya kedua}   g gaya: baja | organik | kristal | kayu | batu
       lebar   [[z, setengah lebar geladak], ...]   dalam [[z, dalam lambung], ...]   iris [[kali lebar, kali dalam], ...] dari tepi geladak ke lunas
       warna(x,y,z,u,v) warna kulit untuk gaya organik      motif corak geladak      mesin [[x, y, z, jari-jari], ...]
       ciri(R, r, hm)   bangunan khas bangsa itu; menara komando di sekitar z -118
     ksBuat(id) -> K seperti klnBuat: {g, dalam, badan, meriam, isi, mesin, melaju, tick, garap, jarak} ditambah {roda, kecil, padat(x,z,t), tepi}
   ===================================================================== */
const KSR={},KSK={x:0,z:112};// KSK: tempat berdiri di depan roda kemudi
const KSLB=[[-146,25],[-128,31],[-95,37],[-50,41],[10,42],[55,38],[90,32],[118,24],[138,15],[150,7]],KSDL=[[-146,17],[-110,30],[-50,38],[40,38],[95,30],[130,20],[150,11]];
const ksKurva=(S,k,T)=>S['_'+k]||(S['_'+k]=(f=>z=>f(Math.max(T[0][0],Math.min(T[T.length-1][0],z)))[0])(krLengkung(T)));
const ksLb=(S,z)=>ksKurva(S,'lb',S.lebar||KSLB)(z),ksDl=(S,z)=>ksKurva(S,'dl',S.dalam||KSDL)(z),ksU=z=>(z+146)/296;
// letak perlengkapan wajib, sama untuk semua kapal
function ksTata(S){if(S.T)return S.T;const L=z=>ksLb(S,z),dua=(z,d,a)=>[[L(z)-d,z,a],[d-L(z),z,-a]],T=S.T={};
 T.meriam=[...dua(84,9.4,.4),...dua(34,9.6,1.1),...dua(-20,9.6,1.7),...dua(-68,9.4,2.4)];
 T.kecil=[...dua(60,5,1.4),...dua(9,5,1.57),...dua(-44,5,1.65),...dua(-92,5,1.8),...dua(104,5,.8)];
 T.rudal=[[L(98)-12,97,.2],[12-L(98),97,-.2],[L(-90)-13.5,-91,2.8],[13.5-L(-90),-91,-2.8]];
 T.jet=[...dua(58,14.5,2.4),...dua(-46,14.5,.6)].filter(([x])=>Math.abs(x)>19);
 T.tepi=[];for(let z=-144;z<=148;z+=7.3)T.tepi.push([L(z)-.55,z]);T.tepi.push(...T.tepi.map(([x,z])=>[-x,z]).reverse());return T}
function ksBadanB(S){if(S.B)return S.B;let I=S.iris;if(!I){I=[];for(let k=0;k<=10;k++){const t=k/10*Math.PI/2;I.push([Math.pow(Math.cos(t),S.gembung||.7)*(1+(S.perut||.1)*Math.sin(t*2)),Math.pow(Math.sin(t),1.15)])}I[10][0]=0}
 const B=krBadan(u=>{const z=-146+296*u,w=ksLb(S,z),d=ksDl(S,z);return I.map(([a,b])=>[w*a,19.9-b*d,z+(S.miring?S.miring*b*halus(.7,1,u):0)])});return S.B=B}
// kulit licin untuk gaya organik: satu permukaan, warnanya dari S.warna
function ksMulus(R,B,nu,w,h=0){const n=B.n,P=[],I=[],W=[],p=new THREE.Vector3(),q=new THREE.Vector3();for(let i=0;i<=nu;i++)for(let j=0;j<=n;j++){const u=i/nu,k=Math.min(j,n-1),v=j===n?1:0;B.S(k,u,v,p);if(h){B.N(k,u,v,q);p.addScaledVector(q,h(p.x,p.y,p.z))}P.push(p.x,p.y,p.z);W.push([u,j/n])}
 for(let i=0;i<nu;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j;I.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 const N=g.attributes.normal;let s=0;for(let i=0;i<N.count;i++)s+=N.getX(i)*P[i*3]+N.getY(i)*(P[i*3+1]-10);if(s<0){for(let i=0;i<I.length;i+=3)[I[i],I[i+1]]=[I[i+1],I[i]];g.setIndex(I);g.computeVertexNormals()}R.ta(g,(x,y,z,i)=>w(x,y,z,...W[i]))}
const ksC=(w,k=1)=>{const c=hexC(w);return[c[0]*k,c[1]*k,c[2]*k]};
// bangunan bersudut n di (x,z): baris [masuk, y, warna, pendar]; lampu [[masuk, y, tinggi], ...]
function ksTingkat(R,x,z,n,rad,L,o={}){R.di([x,0,z],[0,o.ry||0,0],[o.sx||1,1,o.sz||1],q=>{const P=bgNg(n,rad,Math.PI/n);krTumpuk(q,P,L,Object.assign({atap:o.atap,aksen:o.aksen},o.o));(o.lampu||[]).forEach(([d,y,h])=>krLampu(q,P,d,y,h,{jarak:o.jr||1.5,r:o.r||ACAK(7),padam:.22,isi:.6,w:o.w}))})}
const ksTiang=(R,x,y,z,h,w,c)=>{R.ta(cylG(.12,.3,h,6),w,[x,y+h/2,z]);R.ta(sphG(.45,8,6),c,[x,y+h,z],[0,0,0],1,{g:1})};
const ksCincin=(R,p,r,t,w,ro=[Math.PI/2,0,0],o={})=>R.ta(TRS(r,t,o.a||8,o.n||48),w,p,ro,o.s||1,{g:o.g||0});
const ksAyun=(a,b,u)=>a+(b-a)*u;

// penutup haluan dan buritan: seluruh irisan, kiri dan kanan
function ksTutup(R,B,u,s,w){const r=B.C(u),A=[...r,...r.slice(0,-1).reverse().map(([x,y,z])=>[-x,y,z])],z=r[0][2]+s*.05,y=A.reduce((a,p)=>a+p[1],0)/A.length,Q=[0,y,z],N=[0,0,s],I=[];A.forEach(p=>{Q.push(p[0],p[1],z);N.push(0,0,s)});for(let i=1;i<=A.length;i++)I.push(0,i,i%A.length+1);R.ta(krGeo(Q,N,I),w)}
/* ---------- kulit lambung menurut gaya ---------- */
function ksKulit(R,S,s,hm){const B=ksBadanB(S),p=S.p,r=ACAK(s>0?811:977),n=B.n;
 if(S.g==='organik'){ksMulus(R,B,hm?48:110,S.warna,S.gelombang||0);
  // rusuk melengkung dan bintik cahaya
  for(let i=0;i<(hm?7:15);i++){const u=.06+i*(hm?.13:.062),T=[];for(let j=0;j<=6;j++){const v=j/6*(n-1.2),k=Math.min(n-1,v|0),a=B.S(k,u+.012*Math.sin(j),v-k,new THREE.Vector3()),q=B.N(k,u,v-k,new THREE.Vector3());a.addScaledVector(q,.25);T.push([a.x,a.y,a.z,.75-.09*j])}R.ta(tabung(T,14,7),i%3===1?p.d:p.b)}
  for(let i=0;i<(hm?30:90);i++){const j=1+(r()*(n-4)|0);krTempel(R,B,j,.04+r()*.92,r(),q=>q.ta(sphG(1,8,6),r()<.6?p.e:p.f,[0,0,0],[0,0,0],[.3+r()*.5,.22,.3+r()*.5],{g:.9}),.1)}}
 else{krDasar(R,B,46,p.c);const kr=S.g==='kristal',ky=S.g==='kayu',bt=S.g==='batu',W=S.panel||((r,u,q)=>{const k=r();return k<.6?p.a:k<.88?p.b:k<.95?p.c:p.d});
  for(let j=0;j<n;j++)if(ky)[0,.25,.5,.75].forEach(v=>krPanel(R,B,j,{u:[0,1],v:[v,v+.25],len:[16,44],t:[.25,.8],r,g:.08,w:(r,u,q)=>W(r,u,q,j)}));
   else krPanel(R,B,j,{u:[0,1],len:kr?[9,24]:bt?[7,18]:[10,26],t:kr?[.8,3.4]:bt?[.8,3]:[.6,1.9],r,belah:kr?.5:bt?.6:.3,g:bt?.3:.2,w:(r,u,q)=>W(r,u,q,j)});
  if(!hm&&!kr)for(let j=0;j<n-1;j++)krRinci(R,B,j,{r,n:46,w:[p.b,p.a,p.c],h:1.5,gelap:p.c})}
 // jendela dua baris dan garis cahaya
 krJendela(R,B,S.g==='organik'?2:0,.05,.93,S.g==='organik'?.5:.62,{jarak:hm?5:2.7,r,t:.7,p:1.5,h:S.g==='organik'?.3:1.9});krJendela(R,B,S.g==='organik'?4:1,.08,.88,.5,{jarak:hm?7:3.8,r,t:.6,p:1.7,h:S.g==='organik'?.3:1.9});
 // empat hanggar samping: bingkai, dinding bercahaya, robot kecil bersiap, derek
 const jb=S.g==='organik'?3:1;[-78,-30,22,70].forEach((z,i)=>krTempel(R,B,jb,ksU(z),.5,q=>{const L=24,H=S.bayH||9;q.ta(pelat(H+3.4,3,L+4,1),p.d,[0,.4,0]);q.ta(krKotak(H,.5,L),p.c,[0,1.8,0]);q.ta(krMuka,ksC(i%2?p.f:p.e,.62),[0,2.1,0],[0,0,0],[H*.92,1,L*.95],{g:.62});for(let k=-3;k<=3;k++)q.ta(krKotak(H,.9,.5),p.b,[0,2.4,k*L/6.4]);[-1,1].forEach(e=>q.ta(krKotak(.5,.9,L),p.e,[e*(H/2-.4),2.5,0],[0,0,0],1,{g:1}));if(!hm)for(let k=0;k<5;k++){const Z=(-2+k)*4.4;q.ta(krKotak(4,1.4,1.7),k%2?p.a:p.b,[.8,3,Z]);q.ta(krKotak(1,1.2,.9),p.d,[-1.8*(q.akar.elements[1]>0?-1:1),3,Z])}},S.bayN||0));
 // talang tepi geladak, pagar, tiang pagar, dan lampu tepi
 const tp=[];for(let z=-144;z<=148;z+=9.7)tp.push([ksLb(S,z)-.1,19.5,z,1]);R.ta(tabung(tp,hm?40:90,7),p.d);const pg=y=>tp.map(([x,,z])=>[x-.5,y,z,.075]);if(!hm)R.ta(tabung(pg(20.65),80,4),p.b);R.ta(tabung(pg(21.15),hm?40:80,4),p.d);
 for(let z=-142,i=0;z<147;z+=hm?14:4.8,i++){const x=ksLb(S,z)-.6;R.ta(krKotak(.14,1.2,.14),p.d,[x,20.6,z]);if(i%(hm?1:3)===0)R.ta(sphG(.24,7,5),i%2?p.e:p.f,[x,21.35,z],[0,0,0],1,{g:1})}}

/* ---------- mesin ---------- */
function ksMesinG(R,S,hm){const p=S.p;S.mesin.forEach(([x,y,z,q])=>{const n=hm?16:30;R.di([x,y,z],[Math.PI/2,0,0],q,k=>{k.ta(gget('ksrun'+n,()=>bubut(tajam([[.96,-.1],[1.12,-.16],[1.22,.1],[1.22,.5],[1.1,.6],[1.1,.9],[1.24,1],[1.22,1.8],[1,2.6],[.5,3]]),n)),(X,Y)=>Y<.12?ksC(p.d):Y<.55?ksC(p.a):Y<.95?ksC(p.c):Y<1.9?ksC(p.b):ksC(p.a,.8));
  k.ta(gget('ksrcor'+n,()=>bubut(rapat([[0,.6],[.3,.55],[.6,.35],[.85,.08],[.97,-.1]],.08),n)),(X,Y,Z)=>{const d=Math.hypot(X,Z),a=Math.atan2(Z,X),b=Math.abs(((a*10/6.283+20)%1)-.5)<.12,E=ksC(p.e);return d>.8||b&&d>.4?[.05,.06,.08]:[...campur(E,[1,1,1],halus(.7,.05,d)*.85),1]});if(!hm)for(let i=0;i<8;i++){const a=i*.7854;k.ta(krKotak(.16,.9,.12),p.d,[Math.sin(a)*1.24,1.35,Math.cos(a)*1.24],[0,a,0])}});R.ta(krKotak(q*.9,q*.8,q*3),p.c,[x*.86,y,z+q*2.6])})}

/* ---------- anjungan kemudi di haluan: panggung, meja kendali, kursi awak, dan atap menurut bangsanya ---------- */
function ksAnjungan(R,S,hm){const p=S.p,z0=KSK.z,Y=20;R.ta(cylG(6.4,6.8,.1,40),p.b,[0,Y+.05,z0+.6]);ksCincin(R,[0,Y+.1,z0+.6],6.2,.12,p.d);ksCincin(R,[0,Y+.12,z0+.6],5.2,.07,p.e,undefined,{g:1});
 // meja kendali melengkung dengan layar
 for(let i=-3;i<=3;i++){if(!i)continue;const a=i*.36,x=Math.sin(a)*3.9,z=z0+Math.cos(a)*3.9;R.di([x,Y,z],[0,a+Math.PI,0],1,q=>{q.ta(pelat(1.3,.95,.7,.1),p.a,[0,.5,0]);q.ta(krKotak(1.1,.08,.6),p.c,[0,1.02,.06],[.35,0,0]);q.di([0,1.075,.07],[.35,0,0],1,l=>{const w=i%2?p.e:p.f,A=ksC(w,.22),B=ksC(w);l.ta(krKotak(.96,.05,.48),A,[0,0,0],[0,0,0],1,{g:.9});if(i%2){[.19,.13,.07].forEach(d=>l.ta(TRS(d,.008,5,24),B,[-.24,.03,0],[Math.PI/2,0,0],1,{g:1}));l.ta(krKotak(.38,.012,.012),B,[-.24,.03,0],[0,.7,0],1,{g:1});for(let k=0;k<6;k++)l.ta(krKotak(.05,.014,.06+((k*7+i+9)%5)*.06),B,[.08+k*.065,.03,.14-((k*7+i+9)%5)*.03],[0,0,0],1,{g:1})}else{for(let k=0;k<5;k++)l.ta(krKotak(.24+((k*5+i+8)%4)*.12,.014,.028),k%2?B:[1,1,1],[-.42+(.24+((k*5+i+8)%4)*.12)/2,.03,-.17+k*.085],[0,0,0],1,{g:1});l.ta(cylG(.09,.09,.015,16),B,[.34,.03,.02],[0,0,0],1,{g:1})}});for(let k=0;k<4;k++)q.ta(krKotak(.1,.07,.08),[1,.6,.25],[-.36+k*.24,.93,.42],[0,0,0],1,{g:1});q.ta(krKotak(1.34,.1,.74),p.d,[0,.1,0])})}
 // tiang roda kemudi
 R.di([0,Y,z0+1.35],null,1,q=>{q.ta(gget('ksrtg',()=>bubut(tajam([[.55,0],[.55,.12],[.36,.22],[.2,.5],[.18,.95],[.3,1.1],[.3,1.3],[0,1.36]]),20)),(X,Y_)=>Y_<.2||Y_>1.05?ksC(p.d):ksC(p.a));q.ta(cylG(.14,.14,.5,12),p.d,[0,1.25,-.2],[Math.PI/2,0,0]);q.ta(sphG(.2,14,10),p.f,[0,1.52,0],[0,0,0],1,{g:.8})});
 // empat tiang dan atap: bentuknya dari S.atap, bawaannya lengkung ganda
 if(S.atap)return S.atap(R,z0-.6,hm);[-1,1].forEach(s=>{R.ta(tabung([[s*5.4,Y,z0-4.6,.34],[s*5.6,Y+4,z0-4,.28],[s*4,Y+6.4,z0-2.4,.24],[0,Y+7.2,z0-1,.2]],14,8),p.d);R.ta(tabung([[s*5.8,Y,z0+4.4,.28],[s*5.8,Y+3.6,z0+3.6,.24],[s*4,Y+6.2,z0+1.4,.2],[0,Y+7.2,z0-.6,.16]],14,8),p.a)});R.ta(gget('ksratap',()=>bubut(rapat([[5.4,0],[5,.7],[3.6,1.5],[1.6,2],[0,2.1]],.8),28)),(x,y,z)=>Math.abs(Math.sin(Math.atan2(z,x)*6))<.18?ksC(p.d):ksC(p.b),[0,Y+5.6,z0-1]);R.ta(sphG(.5,12,8),p.e,[0,Y+8,z0-1],[0,0,0],1,{g:1})}
// roda kemudi: jenisnya mengikuti bangsa (S.roda): kapal | gigi | kristal | sulur | tanduk | bulu
const ksRodaG=S=>gget('ksroda'+S.id,()=>{const R=new Rakit(),p=S.p,j=S.roda||'kapal',T=Math.PI*2;R.ta(cylG(.17,.17,.16,18),p.d,[0,0,0],[Math.PI/2,0,0]);R.ta(sphG(.11,12,9),p.e,[0,0,-.09],[0,0,0],1,{g:.9});
 const n=j==='kristal'?6:j==='gigi'?10:j==='sulur'?5:j==='tanduk'?4:8;if(j==='kristal')R.ta(gget('ksrhex',()=>new THREE.TorusGeometry(.7,.075,5,6)),p.a,[0,0,0]);else{R.ta(TRS(.7,.062,10,44),p.a);R.ta(TRS(.7,.03,6,44),p.d,[0,0,-.055]);R.ta(TRS(.36,.026,6,30),p.d)}
 for(let i=0;i<n;i++)R.di([0,0,0],[0,0,i/n*T],1,q=>{if(j==='gigi'){q.ta(krKotak(.09,.7,.07),p.b,[0,.36,0]);q.ta(krKotak(.17,.17,.13),p.d,[0,.79,0])}
  else if(j==='kristal'){q.ta(kristal,warnaKristal(p.b,p.e,.1,.7),[0,.08,0],[0,0,0],[.055,.5,.055]);q.ta(kristal,warnaKristal(p.a,p.f,.2,.9),[0,.72,0],[0,0,0],[.07,.22,.07])}
  else if(j==='sulur'){q.ta(tabung([[0,.1,0,.055],[.12,.35,0,.045],[-.02,.62,0,.05],[.1,.86,-.03,.035],[.24,.93,-.05,.012]],14,7),p.b);q.ta(sphG(.05,8,6),p.f,[.1,.84,-.05],[0,0,0],1,{g:1})}
  else if(j==='tanduk'){q.ta(tabung([[0,.1,0,.07],[0,.5,0,.06],[.06,.82,-.03,.05],[.22,1,-.06,.008]],12,7),p.d)}
  else if(j==='bulu'){q.ta(cylG(.028,.036,.6,8),p.d,[0,.38,0]);q.ta(bulu(.36,.075,.1),warnaBulu(p.a,p.b,.36),[0,.72,0])}
  else{q.ta(gget('ksrjr',()=>bubut([[.03,.12],[.045,.25],[.028,.35],[.05,.5],[.03,.66]],10)),p.b);q.ta(gget('ksrpg',()=>bubut([[.03,.74],[.05,.8],[.036,.9],[.052,1],[0,1.05]],10)),p.d)}});return R.jadi()});

/* ---------- meriam besar (tiga laras), meriam cepat, kotak rudal, pesawat kecil ---------- */
const ksRumahG=S=>gget('ksrumah'+S.id+(GFX.r?'r':''),()=>{const R=new Rakit(),p=S.p,hm=GFX.r,g=S.g,sg=hm?14:26;R.ta(cylG(5.4,5.9,1,sg),p.c,[0,-.4,0]);ksCincin(R,[0,.2,0],5.1,.16,p.e,undefined,{g:1,n:sg*2});
 if(g==='organik'){R.ta(gget('ksrkub'+sg,()=>bubut(rapat([[4.6,.2],[4.8,1.4],[4.3,3],[3,4.4],[1.4,5.2],[0,5.4]],.7),sg)),(x,y,z)=>{const a=Math.atan2(x,z);return Math.abs(Math.sin(a*5))<.14?ksC(p.d):[...campur(ksC(p.a),ksC(p.b),halus(1,5,y)),0]});for(let i=0;i<7;i++){const a=.7+i*.72;R.ta(sphG(.42,8,6),p.f,[Math.sin(a)*4.5,2.2,Math.cos(a)*4.5],[0,0,0],1,{g:.9})}R.ta(tabung([[0,5.2,-.6,.4],[0,6.4,-2,.28],[0,6.6,-3.6,.06]],10,7),p.d)}
 else if(g==='kristal'){for(let i=0;i<7;i++){const a=.9+i*.76,h=2.4+(i*37%5)*.5;R.ta(kristal,warnaKristal(i%2?p.a:p.b,i%2?p.e:p.f,.06,.5),[Math.sin(a)*3.2,.2,Math.cos(a)*3.2-.6],[-Math.cos(a)*.22,a,Math.sin(a)*-.22],[1.3,h,1.3])}ksTingkat(R,0,-.4,6,4,[[0,.3],[.2,2.4,p.b],[1.4,4.4,p.a]],{atap:p.d})}
 else if(g==='kayu'){ksTingkat(R,0,-.3,8,4.8,[[0,.2],[-.2,1.2,p.d],[.2,1.6,p.b],[.2,3.4,p.a],[-.5,3.8,p.d],[2.6,6,p.b]],{atap:p.d});R.ta(sphG(.5,10,8),p.e,[0,6.5,-.3],[0,0,0],1,{g:1});[-1,1].forEach(s=>R.ta(tabung([[s*3.6,3.8,-2.6,.3],[s*4.8,5,-3.4,.22],[s*5,6.4,-3,.05]],8,6),p.d))}
 else if(g==='batu'){R.ta(gget('ksrbt',()=>{const q=new THREE.IcosahedronGeometry(1,1),a=q.attributes.position,r=ACAK(9),M={};for(let i=0;i<a.count;i++){const k=[0,1,2].map(j=>a.array[i*3+j].toFixed(2)).join(),f=M[k]||(M[k]=.86+r()*.28);a.setXYZ(i,a.getX(i)*f,a.getY(i)*f,a.getZ(i)*f)}q.computeVertexNormals();return q}),p.a,[0,1.8,-.5],[0,.4,0],[4.9,3.4,4.9]);ksCincin(R,[0,2,-.5],4.7,.35,p.d);R.ta(pelat(3,1.4,3,.3),p.b,[0,4.7,-1.2])}
 else{const P=[[-3.6,-5],[3.6,-5],[4.3,-1.4],[3.2,4.4],[-3.2,4.4],[-4.3,-1.4]];krTumpuk(R,P,[[.8,0],[0,.8,p.c],[0,1.7,p.b],[.4,3.6,p.a],[1.6,5,p.a]],{atap:p.b});R.ta(krKotak(2,.5,3.4),p.d,[0,5.1,-1.2]);[-1,1].forEach(s=>{R.ta(krKotak(.3,.7,3),p.e,[s*4,1.7,-2],[0,0,0],1,{g:.9});R.ta(pelat(.7,1.8,3.8,.2),p.d,[s*3.9,3,-2.6],[0,0,s*.14])})}
 R.ta(pelat(5,2.4,2.2,.4),p.c,[0,3.4,3.4]);return R.jadi()});
const ksLarasG=S=>gget('kslaras'+S.id,()=>{const R=new Rakit(),p=S.p,g=S.g;[-1,0,1].forEach(s=>{const x=s*1.35,z=(w,a,b,l,m,o)=>R.ta(cylG(a,b,l,GFX.r?8:14),w,[x,0,m],[Math.PI/2,0,0],1,o);
 if(g==='kristal'){z(p.c,.55,.7,3,.6);R.ta(kristal,warnaKristal(p.a,p.e,.1,.8),[x,0,1.4],[Math.PI/2,s,0],[.52,6,.52])}
 else if(g==='organik'){R.ta(tabung([[x,0,-1,.75],[x,.1,2,.62],[x,.05,5,.44],[x,0,8.6,.5],[x,0,9.8,.72]],12,9),(X,Y,Z)=>Math.sin(Z*2.2)>.75?ksC(p.d):ksC(p.b));z(p.e,.5,.5,.12,9.85,{g:1})}
 else{z(p.c,.62,.76,4,1);z(p.a,.42,.5,6,5.6);z(p.d,.62,.62,.6,3.2);z(p.d,.6,.6,.5,6.4);z(g==='kayu'?p.d:p.b,.68,.5,1.6,9.2);z(p.e,.42,.42,.1,10.05,{g:1})}});R.ta(pelat(5,1.9,1.8,.3),p.b,[0,0,-.4]);return R.jadi()});
const ksCepatG=S=>gget('kscepat'+S.id,()=>{const R=new Rakit(),p=S.p;R.ta(cylG(1.7,2.1,.9,16),p.c,[0,-1.25,0]);R.ta(cylG(1.2,1.5,.7,16),p.d,[0,-.5,0]);if(S.g==='organik'||S.g==='batu')R.ta(sphG(1.3,14,10),p.a,[0,.8,0],[0,0,0],[1,1,1.1]);else if(S.g==='kristal')R.ta(kristal,warnaKristal(p.a,p.e,.1,.5),[0,-.1,0],[0,0,0],[1.2,1.2,1.2]);else R.ta(pelat(2.2,2,2.4,.3),p.a,[0,.8,0]);R.ta(sphG(.3,8,6),p.e,[0,2.1,-.2],[0,0,0],1,{g:1});return R.jadi()});
const ksCepatLG=S=>gget('kscepatl'+S.id,()=>{const R=new Rakit(),p=S.p;[-1,1].forEach(s=>{R.ta(cylG(.16,.2,4.4,8),p.b,[s*.5,0,2],[Math.PI/2,0,0]);R.ta(cylG(.24,.24,.5,8),p.d,[s*.5,0,4],[Math.PI/2,0,0])});return R.jadi()});
function ksRudalG(R,S){const p=S.p;S.T.rudal.forEach(([x,z,a])=>R.di([x,20,z],[0,a,0],1,q=>{const g=S.g;if(g==='organik'){q.ta(gget('ksrrd',()=>bubut(rapat([[3.1,.1],[3.5,.8],[3.4,2],[2.7,3],[2.1,3.4],[0,3.4]],.5),28)),(X,Y,Z)=>Math.abs(Math.sin(Math.atan2(Z,X)*5))<.15?ksC(p.d):[...campur(ksC(p.b),ksC(p.a),Y/3.4),0]);for(let i=0;i<8;i++)q.ta(sphG(.3,8,6),i%2?p.e:p.f,[Math.sin(i*.785)*3.5,1.2,Math.cos(i*.785)*3.5],[0,0,0],1,{g:.9})}
  else if(g==='kristal'){krTumpuk(q,bgNg(6,3.3,0),[[-.3,0],[0,1.2,p.b],[.3,3.4,p.a]],{atap:p.d,ubin:0});for(let i=0;i<6;i++)q.ta(kristal,warnaKristal(i%2?p.a:p.b,i%2?p.e:p.f,.05,.6),[Math.sin(i*1.047)*3.1,.2,Math.cos(i*1.047)*3.1],[Math.cos(i*1.047)*.2,i,-Math.sin(i*1.047)*.2],[.7,2.2+i%2*.7,.7])}
  else if(g==='kayu'){krTumpuk(q,bgNg(8,3.4,.39),[[0,0],[-.2,.6,p.d],[.1,.9,p.b],[.1,2.7,p.a],[-.2,3,p.d],[.4,3.4,p.b]],{atap:p.b,ubin:0});for(let i=0;i<8;i++)q.ta(krKotak(.3,1.7,.3),p.c,[Math.sin(i*.785)*3.1,1.8,Math.cos(i*.785)*3.1],[0,i*.785,0])}
  else if(g==='batu'){q.ta(pelat(4.8,3.4,4.8,.8),p.a,[0,1.7,0]);const b=gget('ksico',()=>new THREE.IcosahedronGeometry(1,1));for(let i=0;i<9;i++)q.ta(b,i%3?p.b:p.a,[Math.sin(i*.698)*3,.5+i%3*.7,Math.cos(i*.698)*3],[i,i*2,0],.8+i%3*.25)}
  else{q.ta(pelat(4.6,3.4,4.6,.4),p.a,[0,1.7,0]);[-1,1].forEach(s=>{q.ta(krKotak(.24,2.2,3),p.b,[s*2.36,1.8,0]);q.ta(krKotak(.3,.4,2.4),p.e,[s*2.4,1.1,0],[0,0,0],1,{g:.9});q.ta(krKotak(3,2.2,.24),p.b,[0,1.8,s*2.36])})}
  q.ta(krKotak(4.9,.4,4.9),p.d,[0,.4,0]);for(let i=0;i<4;i++){const X=(i%2?1:-1)*1.05,Z=(i>1?1:-1)*1.05;q.ta(krKotak(1.7,.24,1.7),p.c,[X,3.5,Z]);q.ta(cylG(.6,.6,.14,12),0xff5a2a,[X,3.62,Z],[0,0,0],1,{g:.7})}}))}
const ksJetG=S=>gget('ksjet'+S.id,()=>{const R=new Rakit(),p=S.p,g=S.g;R.ta(tabung([[0,1.7,-5,.7],[0,1.9,-2,1.2],[0,1.9,1.6,1.05],[0,1.7,4.6,.55],[0,1.5,6.8,.06]],16,g==='kristal'?6:12),(x,y,z)=>y>2.5?ksC(p.b):ksC(p.a));R.ta(sphG(1,12,8),[.05,.1,.17],[0,2.6,1.8],[0,0,0],[.6,.6,1.7]);
 [-1,1].forEach(s=>{if(g==='organik'||S.sayapJet==='bulu')for(let i=0;i<4;i++)R.ta(bulu(5.4-i*.8,.9,.05),warnaBulu(p.b,p.e,5.4,0,.6),[s*.7,1.9,1-i*1.1],[.1,0,-s*(1.2+i*.22)]);else if(g==='kristal')R.ta(kristal,warnaKristal(p.b,p.e,.1,.6),[s*.6,1.8,-1],[0,s*.5,-s*1.5],[.8,3.4,.3]);else{R.ta(pelat(5,.22,3,.08,1,1),p.b,[s*3,1.8,-1.6],[0,s*.5,0]);R.ta(pelat(.3,2,1.8,.08),p.d,[s*5,2.5,-3])}R.ta(cylG(.4,.5,1.8,10),p.c,[s*.9,1.7,-5],[Math.PI/2,0,0]);R.ta(cylG(.36,.36,.1,10),p.e,[s*.9,1.7,-5.95],[Math.PI/2,0,0],1,{g:1});R.ta(krKotak(.12,1.4,.12),p.c,[s*1,.8,-1.4]);R.ta(sphG(.3,8,6),p.c,[s*1,.3,-1.4])});R.ta(krKotak(.12,1.3,.12),p.c,[0,.8,3.4]);R.ta(sphG(.28,8,6),p.c,[0,.28,3.4]);return R.jadi()});

/* ---------- menara dibesarkan: rancangannya digambar di sekitar z -118, lalu semua yang di atas geladak buritan diperbesar KSMN kali ---------- */
const KSMN=1.42,ksBesar=(P,i)=>{const z=P[i+2],y=P[i+1],w=halus(-90,-99,z)*halus(19.6,21.5,y);if(!w)return;P[i]*=1+(KSMN-1)*w;P[i+1]=20+(y-20)*(1+(KSMN-1)*w);P[i+2]=z+((-119+(z+118)*KSMN)-z)*w},ksBesarkan=(R,n)=>{for(let i=n;i<R.p.length;i+=3)ksBesar(R.p,i)};
/* ---------- badan lengkap ---------- */
const KSD={};// id -> {Q antrean rincian, L bentuk jadi, S peta bayangan}
const ksBadanG=S=>gget('ksbadan'+S.id+(GFX.r?'r':''),()=>{const hm=!!GFX.r,R=new Rakit(),B=ksBadanB(S);ksTata(S);R.tugas=hm||HEMAT?null:[];
 krCermin(R,(q,s)=>ksKulit(q,S,s,hm));ksTutup(R,B,0,-1,S.p.c);ksTutup(R,B,1,1,S.p.b);
 // moncong Meriam Inti di haluan
 R.di([0,4,150],[Math.PI/2,0,0],1,q=>{q.ta(gget('ksrinti',()=>bubut(tajam([[3.4,4],[5.6,3],[6,0],[5.4,-10],[7,-16],[4,-26]]),30)),(x,y)=>y>2?ksC(S.p.d):y>-2?ksC(S.p.a):ksC(S.p.b));q.ta(cylG(3.4,3.4,.3,26),S.p.e,[0,2.6,0],[0,0,0],1,{g:1});for(let i=0;i<8;i++)q.ta(krKotak(.7,7,1.2),S.p.d,[Math.sin(i*.785)*5.9,-2,Math.cos(i*.785)*5.9],[0,i*.785,0])});
 ksMesinG(R,S,hm);ksAnjungan(R,S,hm);ksRudalG(R,S);{const n=R.p.length,t=R.tugas?R.tugas.length:0;S.ciri(R,ACAK(S.benih||4243),hm);ksBesarkan(R,n);if(R.tugas)for(let i=t;i<R.tugas.length;i++){const q=R.tugas[i],f=q[1];q[1]=D=>{const m=D.p.length;f(D);ksBesarkan(D,m)}}}
 // peti, selang, dan lampu sorot di tepi geladak
 const r=krAcak(S.id.charCodeAt(0)*7+S.id.length);if(!hm)for(let i=0;i<26;i++){const s=i%2?1:-1,z=-100+r()*195,x=ksLb(S,z)-3-r()*2;if([...S.T.meriam,...S.T.kecil,...S.T.rudal].some(q=>Math.hypot(q[0]-s*x,q[1]-z)<8))continue;const h=.8+r()*.9;R.ta(pelat(h*1.2,h,h*1.1,.08),[S.p.a,S.p.b,S.p.d][i%3],[s*x,20+h/2,z],[0,r()*2,0]);if(i%3===0)R.ta(krKotak(.3,.1,h*1.12),S.p.e,[s*x,20+h,z],[0,0,0],1,{g:.8})}
 const G=krAO(R.jadi(),4.2,.85);KSD[S.id]={Q:R.tugas||[],L:[],S:G.userData.ruang};return G});

/* ---------- geladak ---------- */
const KSMT={// corak alas menurut bangsa: f(g, X, Y, K, r, p) menggambar di petak 100 x 300 m
 pelat(q,r,c){for(let z=-150;z<152;z+=7)for(let x=-50;x<50;x+=9)q(x+.1,z+.1,8.8,6.8,c(.9+r()*.2))},
 papan(q,r,c){for(let x=-50;x<50;x+=1.5){let z=-150-r()*12;while(z<152){const l=9+r()*12;q(x+.05,z+.06,1.4,l-.12,c(.8+r()*.35));z+=l}}},
 batu(q,r,c){for(let z=-150,i=0;z<152;z+=4.4,i++)for(let x=-50-(i%2)*3;x<50;x+=6)q(x+.16,z+.16,5.7,4.1,c(.78+r()*.4))}};
const ksDekT=S=>gget('ksdekT'+S.id,()=>{const H=HEMAT?1024:GFX.r?1536:3072,W=H/3,t=cv(W,H,(g,w,h)=>{const K=h/300,p=S.p,r=ACAK(91),X=x=>(x+50)*K,Y=z=>h-(z+150)*K,rgb=(c,k=1,a=1)=>{const q=hexC(c);return`rgba(${q.map(v=>Math.min(255,v*255*k)|0).join()},${a})`},q=(x,z,a,b,f)=>{g.fillStyle=f;g.fillRect(X(x),Y(z+b),a*K,b*K)},dk=S.dek||0x3a424c;g.fillStyle=rgb(dk,.7);g.fillRect(0,0,w,h);
  const m=S.motif||'pelat',ck=k=>rgb(dk,k);
  if(KSMT[m])KSMT[m](q,r,ck);
  else if(m==='sisik'){for(let z=150,i=0;z>-154;z-=3.4,i++)for(let x=-52+(i%2)*2.6;x<52;x+=5.2){g.fillStyle=ck(.8+r()*.4);g.beginPath();g.arc(X(x),Y(z),3*K,0,7);g.fill();g.strokeStyle=rgb(dk,.5);g.lineWidth=.16*K;g.stroke()}}
  else if(m==='gelombang'){g.fillStyle=ck(1);g.fillRect(0,0,w,h);for(let z=-152,i=0;z<152;z+=2.6,i++){g.strokeStyle=ck(i%2?1.28:.74);g.lineWidth=(i%3?.5:1)*K;g.beginPath();for(let x=-50;x<=50;x+=2)g.lineTo(X(x),Y(z+1.5*Math.sin(x*.24+i*.7)));g.stroke()}}
  else if(m==='kristal'){for(let z=-150;z<152;z+=8)for(let x=-50;x<50;x+=8){const a=[[x,z],[x+8,z],[x+8,z+8],[x,z+8]],cx=x+2+r()*4,cz=z+2+r()*4;a.forEach((A,i)=>{const B=a[(i+1)%4];g.fillStyle=ck(.68+r()*.65);g.beginPath();g.moveTo(X(A[0]),Y(A[1]));g.lineTo(X(B[0]),Y(B[1]));g.lineTo(X(cx),Y(cz));g.fill()})}}
  else if(m==='es'){g.fillStyle=ck(1);g.fillRect(0,0,w,h);for(let i=0;i<150;i++){let x=-50+r()*100,z=-150+r()*300,a=r()*6.3;g.strokeStyle=ck(r()<.6?1.35:.72);g.lineWidth=(.1+r()*.35)*K;g.beginPath();g.moveTo(X(x),Y(z));for(let k=0;k<5;k++){a+=r()-.5;x+=Math.cos(a)*5;z+=Math.sin(a)*5;g.lineTo(X(x),Y(z))}g.stroke()}}
  // noda dan bekas roda di jalur tengah
  g.globalAlpha=.16;for(let i=0;i<110;i++){const x=(i%2?-1:1)*(3+r()*7);q(x,-90+r()*190,.4+r()*.6,8+r()*30,'#07090c')}g.globalAlpha=1;
  // tepi berukir mengikuti lebar geladak
  const tepi=(d,l,c,z0=-144,z1=147)=>[-1,1].forEach(s=>{g.strokeStyle=c;g.lineWidth=l*K;g.beginPath();for(let z=z0;z<=z1;z+=3)g.lineTo(X(s*(ksLb(S,z)-d)),Y(z));g.stroke()});tepi(1.2,1.5,rgb(p.d));tepi(2.3,.35,rgb(p.e));tepi(3,.3,rgb(p.a));
  for(let z=-140,i=0;z<142;z+=6,i++)[-1,1].forEach(s=>{const x=s*(ksLb(S,z)-4.4);g.fillStyle=rgb(i%2?p.d:p.a);g.beginPath();g.moveTo(X(x-s*1.1),Y(z));g.lineTo(X(x+s*.8),Y(z+1.7));g.lineTo(X(x+s*.8),Y(z-1.7));g.fill()});
  // jalur pacu: garis tepi, garis tengah, angka
  [-1,1].forEach(s=>{q(s*13-.3,-94,.6,192,rgb(p.d));q(s*14.3-.15,-94,.3,192,rgb(p.a))});for(let z=-92;z<98;z+=10)q(-.35,z,.7,6,rgb(p.a));
  // empat landasan robot
  [50,8,-34,-76].forEach((z,i)=>{g.fillStyle=rgb(p.c,.8,.6);g.beginPath();g.arc(X(0),Y(z),11.4*K,0,7);g.fill();[[11.4,.7,p.d],[9.9,.25,p.e],[4,.3,p.a]].forEach(([a,l,c])=>{g.strokeStyle=rgb(c);g.lineWidth=l*K;g.beginPath();g.arc(X(0),Y(z),a*K,0,7);g.stroke()});for(let k=0;k<12;k++){const a=k*Math.PI/6;g.strokeStyle=rgb(k%3?p.a:p.e);g.lineWidth=.35*K;g.beginPath();g.moveTo(X(Math.sin(a)*8.4),Y(z+Math.cos(a)*8.4));g.lineTo(X(Math.sin(a)*9.6),Y(z+Math.cos(a)*9.6));g.stroke()}g.save();g.translate(X(9.2),Y(z-12.4));g.fillStyle=rgb(p.a);g.font=`900 ${4.6*K}px Nunito,sans-serif`;g.textAlign='center';g.fillText('R'+(i+1),0,0);g.restore()});
  g.fillStyle=rgb(p.a);g.font=`900 ${7.4*K}px Nunito,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(S.kode,X(0),Y(80));
  // alas meriam dan garis bahaya
  ksTata(S).meriam.forEach(([x,z])=>{g.strokeStyle='#e2a21d';g.lineWidth=.5*K;g.setLineDash([1.6*K,1.2*K]);g.beginPath();g.arc(X(x),Y(z),6.9*K,0,7);g.stroke();g.setLineDash([])});
  // jalan ke anjungan kemudi
  for(let i=0;i<4;i++){g.fillStyle=rgb(p.e,1,.8);g.beginPath();const z=90+i*3.6;g.moveTo(X(-2),Y(z));g.lineTo(X(0),Y(z+2));g.lineTo(X(2),Y(z));g.lineTo(X(0),Y(z+.9));g.fill()}});t.anisotropy=GFX.r?4:8;return t});
const ksDekM=S=>gget('ksdekM'+S.id,()=>kiPantul(new THREE.MeshPhongMaterial({fog:false,map:ksDekT(S),specular:0x20262c,shininess:26})));
const ksDekG=S=>gget('ksdekG'+S.id,()=>{const P=[],N=[],U=[],I=[],n=60;for(let i=0;i<=n;i++){const z=-146+296*i/n,w=ksLb(S,z);[-w,w].forEach(x=>{P.push(x,20,z);N.push(0,1,0);U.push((x+50)/100,(z+150)/300)})}for(let i=0;i<n;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}const g=krGeo(P,N,I);g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return g});

/* ---------- peta halangan di atas geladak, dari bentuk yang benar-benar digambar ----------
   petak 1 m; tiap petak menyimpan 16 lapis setinggi 2 m (bit). T = {p, n} titik bentuk dalam satuan kapal; dek = tinggi geladak. */
function ksPeta(g,o={}){const nx=o.nx||100,nz=o.nz||300,x0=-nx/2,z0=-nz/2,M=new Uint16Array(nx*nz),P=g.attributes.position.array,I=g.index.array,s=o.s||[1,1,1],dy=o.dy||0;
 for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,A=[a,b,c].map(k=>[P[k]*s[0],P[k+1]*s[1]+dy-20,P[k+2]*s[2]]),y0=Math.min(A[0][1],A[1][1],A[2][1]),y1=Math.max(A[0][1],A[1][1],A[2][1]);if(y1<.55||y0>31)continue;
  const L=Math.max(...[[0,1],[1,2],[2,0]].map(([u,v])=>Math.hypot(A[u][0]-A[v][0],A[u][1]-A[v][1],A[u][2]-A[v][2]))),n=Math.min(40,Math.ceil(L/.8)||1);for(let u=0;u<=n;u++)for(let v=0;v<=n-u;v++){const p=u/n,q=v/n,w=1-p-q,y=A[0][1]*p+A[1][1]*q+A[2][1]*w;if(y<.55||y>31)continue;const X=Math.floor(A[0][0]*p+A[1][0]*q+A[2][0]*w-x0),Z=Math.floor(A[0][2]*p+A[1][2]*q+A[2][2]*w-z0);if(X<0||Z<0||X>=nx||Z>=nz)continue;M[Z*nx+X]|=1<<(y/2|0)}}
 const bulat=(x,z,r,h)=>{for(let Z=Math.floor(z-r);Z<=z+r;Z++)for(let X=Math.floor(x-r);X<=x+r;X++)if((X+.5-x)**2+(Z+.5-z)**2<r*r){const i=(Z-z0)*nx+X-x0;if(i>=0&&i<M.length)for(let k=0;k*2<h;k++)M[i]|=1<<k}};(o.bulat||[]).forEach(q=>bulat(...q));
 return(x,z,t)=>{const X=Math.floor(x-x0),Z=Math.floor(z-z0);if(X<0||Z<0||X>=nx||Z>=nz||t>31)return false;return!!(M[Z*nx+X]>>(Math.max(0,t)/2|0)&1)}}

/* ---------- merakit ---------- */
const ksJauhG=S=>gget('ksjauh'+S.id,()=>ringkas(ksBadanG(S),GFX.r?HEMAT?2.6:2:GFX.g?1.2:1.7));
const ksM=kiSekali(()=>{const m=kiBahan(2,1.2),f=m.onBeforeCompile,k=m.customProgramCacheKey;m.fog=false;m.side=THREE.DoubleSide;/* sisi yang membelakangi matahari tetap terbaca */m.onBeforeCompile=function(s,r){f.call(this,s,r);s.fragmentShader=s.fragmentShader.replace('float kaca=step(cat.r*2.4,cat.b)','float kaca=step(cat.r*2.4,cat.b)*step(cat.b,.19)').replace('totalEmissiveRadiance+=vColor*nyala','totalEmissiveRadiance+=diffuseColor.rgb*.17;totalEmissiveRadiance+=vColor*nyala')};m.customProgramCacheKey=function(){return k.call(this)+'ks'};return m});
function ksBuat(id){const S=KSR[id];if(S.buat)return S.buat(S);const T=ksTata(S),luar=new THREE.Group(),g=new THREE.Group(),M=ksM(),pas=(G,m,b=1)=>{const o=new THREE.Mesh(G,m);o.castShadow=!!b&&ebHalus;o.receiveShadow=ebHalus;g.add(o);return o},ins=(G,n)=>{const o=new THREE.InstancedMesh(G,M,n);o.castShadow=o.receiveShadow=ebHalus;o.frustumCulled=false;g.add(o);return o},_o=new THREE.Object3D(),set=(m,i,x,y,z,ry=0,rx=0,s=1)=>{_o.position.set(x,y,z);_o.rotation.set(rx,ry,0,'YXZ');_o.scale.setScalar(s);_o.updateMatrix();m.setMatrixAt(i,_o.matrix)};
 luar.add(g);const K={S,g:luar,dalam:g,badan:pas(ksBadanG(S),M),isi:0,melaju:0,mesin:1,tepi:T.tepi,meriam:T.meriam.map(([x,z,a])=>({x,y:20,z,a0:a,ry:a,rx:-.12,m:0,cd:Math.random()*2})),kecil:T.kecil.map(([x,z,a])=>({x,y:20,z,a0:a,ry:a,rx:-.2,m:0}))};
 pas(ksDekG(S),ksDekM(S),0);const n=T.meriam.length,A=ins(ksRumahG(S),n),L=ins(ksLarasG(S),n),c=T.kecil.length,C=ins(ksCepatG(S),c),D=ins(ksCepatLG(S),c),J=ins(ksJetG(S),T.jet.length||1);T.jet.forEach(([x,z,a],i)=>set(J,i,x,20,z,a));if(!T.jet.length)J.visible=false;
 const w=K.roda=pas(ksRodaG(S),M,0);w.position.set(KSK.x,21.25,KSK.z+.92);w.rotation.order='YXZ';w.rotation.x=.12;
 const api=krApiM(S.p.e,S.p.f),Fp=S.mesin.map(([x,y,z,q])=>{const m=new THREE.Mesh(krApiG(),api);m.position.set(x,y,z);m.userData.q=q;m.frustumCulled=false;m.renderOrder=6;g.add(m);const s=ebPijar(S.p.e);s.position.set(x,y,z-2);s.scale.setScalar(q*4.2);s.material.opacity=.5;g.add(s);return m});
 const mu=ebPijar(S.p.e);mu.position.set(0,4,153);g.add(mu);{const n=g.children.length;K.gerak=S.hidup?S.hidup(g,pas,M):null;const W=new THREE.Group();W.scale.setScalar(KSMN);W.position.set(0,20-20*KSMN,-119+118*KSMN);g.children.slice(n).forEach(o=>{if(o.position.z<-99&&!o.isInstancedMesh)W.add(o)});g.add(W)}
 const dk=krDekat(KSD[id],M);g.add(dk.g);K.dekat=dk.g;K.garap=dk.garap;K.jarak=dk.jarak;
 K.padat=S.padat||(S.padat=ksPeta(ksBadanG(S),{bulat:[...T.meriam.map(q=>[q[0],q[1],5.8,7]),...T.kecil.map(q=>[q[0],q[1],2.3,4]),...T.jet.map(q=>[q[0],q[1],3.6,4]),[0,KSK.z+1.35,.7,3]]}));
 K.tick=(dt,t)=>{K.meriam.forEach((q,i)=>{q.m*=Math.pow(.02,dt);set(A,i,q.x,20.4,q.z,q.ry);const s=Math.sin(q.ry),k=Math.cos(q.ry),u=4.4-q.m;set(L,i,q.x+s*u,24.4,q.z+k*u,q.ry,q.rx)});K.kecil.forEach((q,i)=>{q.m*=Math.pow(.01,dt);set(C,i,q.x,21.7,q.z,q.ry);const s=Math.sin(q.ry),k=Math.cos(q.ry);set(D,i,q.x+s*(.7-q.m),22.6,q.z+k*(.7-q.m),q.ry,q.rx)});[A,L,C,D].forEach(m=>m.instanceMatrix.needsUpdate=true);
  api.uniforms.t.value=t;api.uniforms.o.value=.75*K.mesin;Fp.forEach(m=>{const q=m.userData.q;m.scale.set(q*.9,q*.9,q*(3.2+K.mesin*1.8+K.melaju*8))});const e=K.isi;mu.visible=e>.01;mu.scale.setScalar(16+e*56+Math.sin(t*30)*3*e);mu.material.opacity=e;K.gerak&&K.gerak(dt,t,K)};
 K.tick(0,0);return K}
