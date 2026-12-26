/* =====================================================================
   PASUKAN GERHANA — bayangan yang dipanggil Kala Rahu (bukan makhluk hidup; kalau kalah mereka menjadi cahaya bintang).
     pgsSerpihG  Serpih Malam: pecahan langit gelap bersayap sabit, terbang berkawanan
     pgsTaringG  Taring Terbang: rahang bersayap kelelawar, membawa bola gelap di antara giginya
     pgsTopengG  Topeng Kala: topeng batu raksasa bermahkota, matanya terbuka hanya saat menembak
     pgsUlarG    kepala Ular Gerhana, pgsRuasG satu ruas badannya (digambar berulang)
   Semua hadap +z. Bahannya batu yang sama dengan Kala Rahu (krhM), dengan tonjolan yang disesuaikan untuk ukuran kecil.
   Dipakai hz_zzzzzzz_h_gerhana_a.js. Warna dan ukiran dari KRH (e_model_kala_rahu.js).
   ===================================================================== */
const pgsM=kiSekali(()=>{const a=krhM(),m=new THREE.MeshPhongMaterial({vertexColors:true,specular:0x3a3440,shininess:30,side:THREE.DoubleSide});m.extensions={derivatives:true};
 m.onBeforeCompile=function(s,r){a.onBeforeCompile(s,r);s.fragmentShader=s.fragmentShader.replace('(17.*batu+1.8*gad+3.4*emas)','(1.1*batu+.12*gad+.25*emas)').replace('float dek=smoothstep(19.,4.,de);','float dek=.75;').replace('kt(vPa*.085,wP)','kt(vPa*.16,wP)')};m.customProgramCacheKey=()=>'krhp'+(GFX.r?'r':'');return m});
const _pgsS=(f,t,b=.06)=>{const s=new THREE.Shape();f(s);const g=new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:1,curveSegments:krhSel(10,8,5)});g.translate(0,0,-t/2);return g};
// tepi bayangan yang membara: makin ke ujung makin terang
const _pgsBara=(d,u)=>[...campur(d,[1,.42,.10],u*u),u*u*.75];

const pgsSerpihG=()=>gget('pgsSerpih',()=>{const R=new Rakit(),g1=[.085,.075,.12],g2=[.16,.13,.22];
 // sayap sabit bertumpuk tiga, menyapu ke belakang
 [[1,5.6,0,0],[.72,4.6,.38,.5],[.5,3.4,-.36,.9]].forEach(([k,L,y,z],i)=>{const G=_pgsS(s=>{s.moveTo(0,.9*k);s.bezierCurveTo(L*.45,1.5*k,L*.85,.4*k,L,-2.6*k);s.bezierCurveTo(L*.72,-.7*k,L*.35,-.55*k,0,-.9*k);s.closePath()},.12,.09);[-1,1].forEach(q=>R.ta(G,(x,yy)=>_pgsBara(i?g2:g1,halus(L*.55,L,x)),[q*.35,y,-z],[Math.PI/2,q*(.42-.3*i),0],[q,1,1]))});
 // inti: kristal gelap memanjang dengan satu mata
 R.ta(new THREE.OctahedronGeometry(1,GFX.r?0:1),g2,[0,0,.4],[0,0,.4],[.85,.75,2.5]);R.ta(sphG(1,12,8),KRH.bara,[0,.18,2.15],[0,0,0],[.42,.42,.5],{g:.95});R.ta(TRS(.62,.13,6,20),KRH.emas,[0,.16,1.95]);
 // duri belakang
 [[0,.4,-2.6,2.6],[.55,.1,-2.2,1.9],[-.55,.1,-2.2,1.9]].forEach(([x,y,z,l])=>R.ta(new THREE.ConeGeometry(.26,l,5),(a,b)=>_pgsBara(g1,halus(-l*.2,l*.5,b)),[x,y,z],[-Math.PI/2+.05,0,0]));return R.jadi()});

const pgsTaringG=()=>gget('pgsTaring',()=>{const R=new Rakit(),bt=[.13,.118,.15],b2=[.22,.2,.24];
 // rahang atas dan bawah berbentuk tapal kuda, menganga ke depan
 [[1,.75,-.10],[-1,-1.0,.42]].forEach(([s,y,rx])=>R.di([0,y,0],[rx,0,0],1,q=>{const T=[];for(let i=0;i<=8;i++){const a=(i/8-.5)*3.5;T.push([Math.sin(a)*2.5,s*.25*Math.cos(a),-.4+Math.cos(a)*3.3,.62+.2*Math.cos(a)])}q.ta(tabung(T,krhSel(30,22,14),krhSel(10,8,6)),bt);
   for(let i=0;i<(GFX.r?7:11);i++){const a=(i/(GFX.r?6:10)-.5)*2.7,e=Math.abs(Math.abs(a)-.62)<.2?1.75:1;krhTaring(q,[Math.sin(a)*2.45,-s*.35,-.4+Math.cos(a)*3.25],[s>0?Math.PI:0,0,0],1.15*e,.27*e,.25*s,e>1)}}));
 // tempurung, dahi berukir, dan mata kecil
 R.ta(new THREE.SphereGeometry(1,krhSel(22,16,10),krhSel(14,10,7)),bt,[0,1.0,-1.2],[0,0,0],[2.5,1.7,2.6]);R.di([0,2.35,1.0],[-.35,0,0],1,q=>krhSimbar(q,1.5,2.5));[-1,1].forEach(s=>{R.ta(sphG(1,10,8),KRH.bara2,[s*1.35,1.55,1.35],[0,0,0],[.42,.3,.3],{g:.95});R.ta(tabung([[s*.6,1.75,1.7,.2],[s*1.4,2.1,1.6,.3],[s*2.2,2.5,.9,.12]],10,6),b2);R.ta(krhUkelG(3.4,.34,.17),b2,[s*1.6,1.9,-1.4],[-.7,s>0?0:Math.PI,s*-.7])});
 // bola gelap yang digigit
 R.ta(sphG(1,18,12),(x,y,z)=>{const f=halus(.55,1,Math.abs(z)*.4+Math.abs(y)*.8);return[.30+f*.7,.06+f*.3,.42,.55+f*.3]},[0,-.2,1.6],[0,0,0],1.25);
 // sayap kelelawar bertulang
 const L=9,G=_pgsS(s=>{s.moveTo(0,.8);s.lineTo(3.2,3.3);s.lineTo(L,1.4);s.quadraticCurveTo(6.8,.2,6.9,-2.2);s.quadraticCurveTo(5,-.7,4.2,-3);s.quadraticCurveTo(2.7,-1,1.2,-2.4);s.quadraticCurveTo(.8,-1,0,-1);s.closePath()},.05,.03);
 [-1,1].forEach(s=>R.di([s*1.9,1.3,-1.4],[0,s*.35,s*.16],[s,1,1],q=>{q.ta(G,(x,y)=>_pgsBara([.10,.07,.15],halus(-1.2,-3,y)*.75));[[[0,.6],[3.2,3.3],[L,1.4]],[[3.2,3.3],[5.6,.9],[6.9,-2.2]],[[3.2,3.3],[3.9,.4],[4.2,-3]]].forEach(P=>q.ta(tabung(P.map(([x,y],i)=>[x,y,0,.26-.08*i]),krhSel(14,10,6),6),b2));krhTaring(q,[3.2,3.2,0],[0,0,-.3],1.3,.2,.2)}));
 return R.jadi()});

const pgsTopengG=()=>gget('pgsTopeng',()=>{const s=new Pahat(krhSel(.16,.22,.36)),bt=0x24222a,b2=0x3b3842,hi=0x0b0a10,o=(k=.6,x={})=>Object.assign({k,so:.22},x),m=(k,x)=>o(k,Object.assign({m:1},x));
 // wajah lonjong cekung di belakang, dagu runcing
 s.el(0,.4,0,5,6.2,2.8,bt,o(1)).el(0,-4.6,.6,2.7,2.4,1.9,bt,o(1.2)).el(0,.4,-2.2,4.3,5.5,2.4,hi,o(.4,{neg:1}));
 s.ra([[.4,2.0,3.0,.7],[2,2.5,2.9,.85],[3.7,3.5,1.9,.6],[4.8,4.8,.8,.3]],b2,m(.4)).el(2.2,.95,2.9,1.55,.72,1.1,hi,m(.25,{neg:1,rot:[0,0,.22]}));
 s.el(0,.2,3.2,.7,1.7,.9,b2,o(.4)).el(0,-.95,3.6,1.15,.7,.95,b2,o(.4)).el(3.4,-1.2,1.7,1.4,1.2,1.1,b2,m(.7));
 s.el(0,-2.7,2.7,2.5,.75,1.7,hi,o(.25,{neg:1})).ra([[0,-1.85,3.15,.32],[1.5,-1.9,2.9,.38],[2.8,-2.4,2,.34]],b2,m(.25)).ra([[0,-3.6,3.0,.36],[1.5,-3.5,2.7,.36],[2.7,-2.9,2,.3]],b2,m(.25));
 s.rip=(x,y,z)=>.05*riak(x*.9,y*.9,z*.9)+(y>3?.05*Math.sin(y*5+Math.abs(x)):0);s.cat=(x,y,z,C,gx,gy)=>{const d=halus(2.4,1.2,Math.hypot(x*.8,(y+2.7)*1.8))*halus(3.6,2.4,z)*halus(-2.4,-.4,z);if(d>.05)return[...campur(C,[.9,.25,.55],d),d*.8];const l=.85+.3*halus(-.4,.9,gy);return[C[0]*l,C[1]*l,C[2]*l,C[3]]};
 const R=new Rakit();R.ta(s.jadi(),null);
 // gigi, mahkota simbar, bingkai emas, dan kait di sisi
 [-1,1].forEach(q=>{krhTaring(R,[q*1.7,-2.0,2.9],[Math.PI-.1,0,q*-.1],2.7,.4,.3,1);krhTaring(R,[q*2.1,-3.2,2.5],[-.1,0,q*-.2],2.2,.34,-.16,1);[.45,1.05].forEach(x=>krhTaring(R,[q*x,-2.0,3.2],[Math.PI,0,0],.85,.24,.1))});
 for(let i=0;i<(GFX.r?5:9);i++){const n=GFX.r?4:8,u=i/n*2-1,a=u*1.25;R.di([Math.sin(a)*4.9,1.6+Math.cos(a)*4.6,.5-Math.abs(u)*.6],[-.15,0,-a*.85],1,q=>krhSimbar(q,2.0-.4*Math.abs(u),4.6-2.0*Math.abs(u),i===(n>>1)?0xffd8ff:0xff5ad0))}
 {const T=[];for(let i=0;i<=20;i++){const a=-1.75+i/20*3.5;T.push([Math.sin(a)*5.05,.6+Math.cos(a)*5.75,.35,.34])}R.ta(tabung(T,krhSel(56,40,24),krhSel(8,6,5)),KRH.emas)}
 [-1,1].forEach(q=>[[5.0,1.2,.7],[5.1,-1.2,1.1],[4.3,-3.2,1.6]].forEach(([x,y,a],i)=>R.di([q*x,y,-.2],[0,q<0?Math.PI:0,-a],1,k=>k.ta(krhUkelG(5.6,.52,.17),(X,Y)=>_pgsBara([.10,.085,.13],halus(3,6,Y)*.8),[0,0,0],[0,0,0],[.85,.85,1.2]))));
 // jubah asap padat di belakang topeng: helai-helai runcing
 const r=ACAK(9);for(let i=0;i<(GFX.r?8:14);i++){const a=i/(GFX.r?8:14)*6.283,k=2.6+r()*1.4,L=7+r()*6;R.ta(tabung([[Math.cos(a)*k,.4+Math.sin(a)*k*1.1,-.6,1.1],[Math.cos(a)*k*1.35,.4+Math.sin(a)*k*1.5,-L*.4,.95],[Math.cos(a+.3)*k*1.1,Math.sin(a+.3)*k*1.3,-L*.75,.5],[Math.cos(a+.6)*k*1.5,Math.sin(a+.6)*k*1.6,-L,.05]],krhSel(14,10,7),krhSel(8,7,5)),(x,y,z)=>[...campur([.07,.055,.11],[.34,.16,.55],halus(-L*.5,-L,z)),halus(-L*.6,-L,z)*.4])}
 return R.jadi()});
// kelopak mata topeng: dua cakram menyala yang disembunyikan saat perisainya menutup
const pgsMataTopengG=()=>gget('pgsMataT',()=>{const R=new Rakit();[-1,1].forEach(s=>{R.ta(sphG(1,16,10),0xff7ae0,[s*2.2,.95,2.35],[0,0,s*.22],[1.2,.46,.5],{g:1})});return R.jadi()});

const pgsUlarG=()=>gget('pgsUlar',()=>{const s=new Pahat(krhSel(.16,.22,.34)),bt=0x201c2c,b2=0x3a3350,hi=0x0b0a10,o=(k=.6,x={})=>Object.assign({k,so:.2},x),m=(k,x)=>o(k,Object.assign({m:1},x));
 s.el(0,.5,-1.5,2.7,2.3,3.2,bt,o(.9)).ra([[0,.6,1,1.9],[0,.35,3.6,1.45],[0,.2,5.6,1.05]],bt,o(.8)).ra([[0,-1.5,-1,1.2],[0,-1.75,2.4,.95],[0,-1.6,5,.6]],b2,o(.4)).el(0,-.65,3.6,1.7,.55,3.4,hi,o(.3,{neg:1}));
 s.ra([[1,1.7,2.3,.5],[1.9,2.2,.9,.62],[2.7,3.2,-1.2,.36],[2.9,4.6,-3,.1]],b2,m(.35)).el(1.6,1.25,1.9,.75,.5,.8,hi,m(.2,{neg:1})).el(.55,.95,6.1,.45,.4,.55,b2,m(.3));
 s.rip=(x,y,z)=>.05*Math.sin(z*5)*Math.sin(Math.atan2(y,x)*8);s.cat=(x,y,z,C,gx,gy)=>{const l=.85+.35*halus(-.4,.9,gy);return[C[0]*l,C[1]*l,C[2]*l,C[3]]};
 const R=new Rakit();R.ta(s.jadi(),null);[-1,1].forEach(q=>{R.ta(sphG(1,12,8),0xffb0ff,[q*1.62,1.25,1.75],[0,0,0],[.42,.42,.5],{g:1});krhTaring(R,[q*.8,-.2,5.5],[Math.PI-.15,0,q*-.08],1.7,.26,.3,1);krhTaring(R,[q*1.1,-.1,3.2],[Math.PI,0,0],1,.2,.2);krhTaring(R,[q*.8,-1.3,4.6],[-.1,0,q*-.1],1.1,.2,-.1);
  // misai dan surai ukel
  R.ta(tabung([[q*.6,.4,6.2,.16],[q*2.2,.8,7.2,.13],[q*3.6,-.2,5.6,.09],[q*4.6,.6,3.2,.03]],16,5),KRH.emas);for(let i=0;i<(GFX.r?3:5);i++)R.di([q*(1.2+i*.35),1.5-i*.8,-2.6-i*.25],[-1.25,q<0?Math.PI:0,-.5-i*.35],1,k=>k.ta(krhUkelG(4.4,.42,.17),(x,y)=>[...campur([.12,.09,.2],[.75,.35,1],halus(2,4.6,y)),halus(2.4,4.6,y)*.5]))});
 R.di([0,2.6,.2],[-.45,0,0],1,q=>krhSimbar(q,1.9,3.2,0xffb0ff));return R.jadi()});
const pgsRuasG=()=>gget('pgsRuas',()=>{const R=new Rakit(),n=krhSel(18,12,8);R.ta(bubut([[1.35,-1.5],[2.05,-1.1],[2.2,0],[1.95,1.0],[1.45,1.5]],n).rotateX(Math.PI/2),(x,y)=>{const b=halus(-.4,-1.6,y);return[.12+.22*b,.10+.16*b,.17+.24*b]});R.ta(TRS(2.05,.16,5,n),(x,y)=>[.62,.30,.95,.55],[0,0,1.05]);
 R.ta(_pgsS(s=>{s.moveTo(-1.2,0);s.quadraticCurveTo(-.9,1.6,-1.9,2.7);s.quadraticCurveTo(.3,2,1.3,0);s.closePath()},.14,.05),(x,y)=>[...campur([.13,.09,.2],[.8,.4,1],halus(.6,2.7,y)),halus(1,2.7,y)*.7],[0,1.8,0],[0,-Math.PI/2,0]);[-1,1].forEach(s=>R.ta(new THREE.ConeGeometry(.3,1.5,5),KRH.emas2,[s*2.3,-.4,-.3],[-.5,0,s*-1.9]));return R.jadi()});
// bentuk ringkas untuk jarak jauh
const pgsJauhG=(k,f,s)=>gget('pgsj'+k,()=>ringkas(f(),s*(GFX.r?1.5:1)));
window.__pgs={pgsSerpihG,pgsTaringG,pgsTopengG,pgsUlarG,pgsRuasG};
