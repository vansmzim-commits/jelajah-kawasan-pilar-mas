/* =====================================================================
   AWAK NUSANTARA v2.82 — awak geladak, ruang kendali, dan pelabuhan yang bisa bergerak.
   Badan dibagi enam bagian (dada, kepala, lengan atas, lengan bawah, paha, betis), masing-masing satu InstancedMesh,
   jadi serombongan awak hanya memakai sekitar sepuluh gambar. Sendi dihitung tiap bingkai dari pose.
     aRegu(par,jenis,L)  serombongan awak; jenis 'dek' (helm, rompi) atau 'ruang' (seragam, headset)
       L: {x,z,y,ry,p:pose,w:warna,k:kulit,s:skala,j:[[x,z],...] jalur untuk pose jalan}
     APOS                pose: istirahat, hormat, marsal, periksa, jongkok, tunjuk, bicara, jalan, duduk
   aG dipakai sebagai topeng warna: di badan 1 = warna regu; di kepala .5 = kulit, 1 = warna regu.
   ===================================================================== */
const AWS=[0xf1c9a0,0xdca77c,0xc08a5e,0x9a6a45];
// bahan kain: serat dan lipatan halus, warna pantulan tanah dinetralkan supaya baju putih tidak kehijauan
// AML: lampu sorot geladak pada malam hari, supaya wajah dan seragam awak tetap terbaca
const AML={value:0};
const aNetral=s=>{s.uniforms.uMl=AML;s.fragmentShader='uniform float uMl;\n'+s.fragmentShader.replace('#include <fog_fragment>',`
gl_FragColor.rgb+=diffuseColor.rgb*uMl;
#if NUM_HEMI_LIGHTS>0
{vec3 aN=inverseTransformDirection(normal,viewMatrix),kb=hemisphereLights[0].groundColor;gl_FragColor.rgb+=diffuseColor.rgb*(.5-.5*aN.y)*(dot(kb,vec3(.3333))*vec3(1.12,1.2,1.34)-kb);}
#endif
#include <fog_fragment>`)};
const aBahan=(kepala,r=!!GFX.r)=>{const m=kulit({sh:18,sp:0x1a1a1a,rim:.16}),f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);if(!r)s.uniforms.uN={value:kiTDerauN()};
 s.vertexShader='attribute vec3 iT,iK;varying vec3 vT;varying float vM;varying vec3 vK;varying mat3 vTO;\n'+s.vertexShader.replace('vGl=aG;','vGl=0.;vM=aG;vT=iT;vK=iK;\n#ifdef USE_INSTANCING\nvTO=normalMatrix*mat3(instanceMatrix);\n#else\nvTO=normalMatrix;\n#endif\n');
 s.fragmentShader='varying vec3 vT,vK;varying float vM;varying mat3 vTO;'+(r?'':'uniform sampler2D uN;')+'\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',(kepala?'float kl=smoothstep(.2,.45,vM)*(1.-smoothstep(.6,.9,vM)),wr=smoothstep(.75,.95,vM);diffuseColor.rgb*=mix(vec3(1.),vK,kl)*mix(vec3(1.),vT,wr);':'float kl=0.;diffuseColor.rgb*=mix(vec3(1.),vT,smoothstep(.3,.7,vM));')+
  (r?'':'\n{vec3 w=abs(normalize(vNa));vec2 u=w.x>max(w.y,w.z)?vPa.zy:w.y>w.z?vPa.xz:vPa.xy;vec2 a=(texture2D(uN,u*vec2(.13,.06)).rg-.502)*3.2+(texture2D(uN,u*2.4).rg-.502)*.16;vec3 g=vTO*(w.x>max(w.y,w.z)?vec3(0.,a.y,a.x):w.y>w.z?vec3(a.x,0.,a.y):vec3(a.x,a.y,0.))*(1.-kl)*'+(kepala?'(1.-wr)*':'')+'(1.-smoothstep(9.,34.,length(vViewPosition)));normal=normalize(normal-g+normal*dot(normal,g));}')+'\n#include <emissivemap_fragment>');aNetral(s)};
 m.customProgramCacheKey=()=>'awak'+kepala+(r?'r':'');return m};
const aWargaM=kiSekali(()=>[[kainM,{sh:16,sp:0x1c1c1c,rim:.16}],[kerasN,{sp:0x303030,sh:34,rim:.16}]].map(([a,o])=>{const m=kulit(o),f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);aNetral(s)};m.customProgramCacheKey=()=>'wargaK';return[a,m]}));

/* ---------- bentuk; h 1 rinci, 0 ringan ---------- */
const AWG={},aG_=(k,f)=>AWG[k]||(AWG[k]=f()),aLbr=(S,s,f)=>{const R=new Rakit();R.ta(S.jadi(),null);f&&f(R);return R.jadi()};
const ACL=0x232c37,ACB=0x3a4553,AHT=0x15191e;// celana, kain gelap, hitam
// kotak kecil perlengkapan: tepi miring bila rinci, kotak biasa bila ringan
const aKb=(h,w,H,d,r=.02)=>h?pelat(w,H,d,r*1.3):gget(`akb${w},${H},${d}`,()=>new THREE.BoxGeometry(w,H,d));
function aDada(jn,h){return aG_('dada'+jn+h,()=>{const S=new Pahat(h?.029:.05),W=0xffffff,T={g:1},u=jn==='dek';
  // pinggul di y 0 (1 m dari lantai)
  S.el(0,.5,0,.295,.27,.185,W,{k:.1,so:.01,...T}).el(0,.2,.005,.265,.29,.175,W,{k:.1,so:.01,...T}).ka([.1,.685,-.01],[.31,.64,-.01],.115,.11,W,{m:1,k:.09,so:.01,...T}).el(0,-.02,0,.275,.155,.182,ACL,{k:.04,so:.01}).ka([0,.7,-.01],[0,.86,0],.1,.085,u?W:0xffffff,{k:.03,so:.01,...T});
  const K=(x,y,z)=>riak(x*8,y*6,z*8);
  S.cat=(x,y,z,C)=>{const q=.93+.09*K(x,y,z);let c=[C[0]*q,C[1]*q,C[2]*q,C[3]];if(!u&&C[3]>.5){if(z>.05&&Math.abs(x)<.012)c=[.5,.5,.5,1];if(y>.05&&y<.075)c=[.6,.6,.6,1]}return c};
  return aLbr(S,h,R=>{const n=h?28:12,T_=(a,b)=>gget(`awt${a},${b},${n}`,()=>new THREE.TorusGeometry(a,b,h?8:5,n)),K_=(w,H,d,c,p,r=[0,0,0],g=0)=>R.ta(aKb(h,w,H,d,Math.min(w,H,d)*.3),c,p,r,1,{g});
   R.ta(T_(1,.12),0x14181d,[0,.045,0],[Math.PI/2,0,0],[.272,.188,.2]);K_(.085,.07,.025,0x9aa3ad,[0,.045,.2]);
   if(u){// rompi pelampung: dua panel depan, punggung, kerah, pita pemantul, saku, senter, radio
    [1,-1].forEach(s=>{R.ta(aKb(h,.235,.5,.12,.055),0xc4c4c4,[s*.143,.42,.168],[-.03,s*.34,0],1,{g:1});R.ta(tb([[s*.15,.62,.18,.05],[s*.165,.735,.08,.05],[s*.165,.745,-.06,.05],[s*.15,.62,-.17,.05]],h?12:6),0xc4c4c4,[0,0,0],[0,0,0],1,{g:1});K_(.014,.48,.016,0x14181d,[s*.018,.42,.24],[0,0,0]);
     R.ta(aKb(h,.2,.042,.016,.005),0xe9eef2,[s*.148,.53,.226],[-.03,s*.34,0]);R.ta(aKb(h,.2,.042,.016,.005),0xe9eef2,[s*.148,.36,.231],[-.03,s*.34,0]);K_(.12,.12,.05,ACB,[s*.155,.245,.228],[0,s*.35,0]);K_(.125,.035,.056,0x2b343f,[s*.155,.295,.23],[0,s*.35,0]);K_(.09,.13,.08,ACB,[s*.27,.0,.06],[0,s*1.1,0])});
    R.ta(aKb(h,.46,.5,.13,.06),0xc4c4c4,[0,.42,-.155],[.03,0,0],1,{g:1});[.53,.36].forEach(y=>R.ta(aKb(h,.44,.042,.016,.005),0xe9eef2,[0,y,-.224+(y-.42)*.03]));R.ta(T_(.115,.04),0xdddddd,[0,.775,-.01],[Math.PI/2-.18,0,0],[1,1,1.2],{g:1});
    K_(.055,.13,.045,AHT,[.2,.6,.215],[-.05,.4,.05]);R.ta(cylG(.007,.007,.14,5),AHT,[.215,.73,.2]);[.5,.32].forEach(y=>K_(.07,.03,.03,0x14181d,[0,y,.236]));R.ta(sphG(.018,8,6),0xffd23f,[-.2,.62,.215]);
   }else{// seragam perwira: kerah, saku, pangkat, tali pengenal
    R.ta(T_(.105,.03),0xc8c8c8,[0,.785,-.005],[Math.PI/2-.12,0,0],[1,1,1.5],{g:1});[1,-1].forEach(s=>{K_(.12,.07,.02,0xd8d8d8,[s*.062,.755,.112],[-.5,s*.45,s*-.5],1);K_(.11,.11,.016,0xe2e2e2,[s*.135,.47,.186],[-.08,s*.3,0],1);K_(.115,.03,.02,0xbcbcbc,[s*.135,.515,.186],[-.08,s*.3,0],1);K_(.12,.022,.09,0xe0b13a,[s*.27,.752,-.01],[0,0,s*-.22])});
    K_(.09,.02,.014,0xe0b13a,[.135,.57,.187],[-.1,.3,0]);for(let i=0;i<5;i++)R.ta(sphG(.011,8,6),0xe0b13a,[0,.62-i*.11,i<2?.187:.184])}
  })})}
function aKepala(jn,v,h){return aG_('kep'+jn+v+h,()=>{const o={sk:0xffffff,hr:v?0x2a1a12:0x17120f,x:['alis'],f:v,rb:v?'sanggul':'pendek',ras:0};if(v)o.x=[];const S=new Pahat(h?.019:.042);wKulitKepala(S,o);S.P.forEach(p=>p.g=.5);// kulit putih, diwarnai per orang
  const R=new Rakit();R.ta(S.jadi(),null);const W=new Rakit();wWajah(W,Object.assign({},o,{sk:0xc79166}));{const g=W.jadi(),a=g.attributes.aG;for(let i=0;i<a.count;i++)a.setX(i,0);R.ta(g,null)}
  if(jn==='dek'){// helm geladak: tempurung, bantalan telinga, kacamata pelindung, tali dagu, mikrofon
   const M=new Pahat(h?.022:.045);wRambut(M,Object.assign({},o,{tp:'helm'}));{const g=M.jadi(),a=g.attributes.aG;for(let i=0;i<a.count;i++)a.setX(i,0);R.ta(g,null)}const n=h?30:14;R.ta(gget('awhelm'+n,()=>new THREE.SphereGeometry(1,n,n>>1,0,6.2832,0,Math.PI*.56)),(x,y,z)=>{const k=Math.abs(x)<.1?.82:1;return[k,k,k,1]},[0,.33,-.018],[-.1,0,0],[.29,.262,.302]);R.ta(gget('awbibir'+n,()=>new THREE.TorusGeometry(1,.05,6,n)),AHT,[0,.292,-.02],[Math.PI/2-.1,0,0],[.292,.304,.3]);
   [1,-1].forEach(s=>{R.ta(cylG(.095,.105,.07,h?20:10),0x20262d,[s*.275,.2,-.01],[0,0,Math.PI/2]);R.ta(cylG(.075,.075,.02,h?20:10),0xffffff,[s*.314,.2,-.01],[0,0,Math.PI/2],1,{g:1});R.ta(tb([[s*.24,.12,.03,.01],[s*.17,.03,.1,.01],[0,-.015,.15,.011]],8),AHT)});
   R.ta(tb([[-.29,.4,.06,.02],[-.18,.42,.24,.024],[0,.43,.292,.024],[.18,.42,.24,.024],[.29,.4,.06,.02]],14),AHT);R.ta(sphG(1,h?24:12,h?12:6),0x1c2b3a,[0,.445,.225],[-.45,0,0],[.2,.075,.085]);R.ta(sphG(1,h?20:10,8),0x6fb7dd,[0,.452,.243],[-.45,0,0],[.17,.052,.078]);R.ta(tb([[.28,.17,.05,.007],[.2,.08,.19,.007],[.07,.075,.245,.009]],8),AHT);R.ta(sphG(.022,8,6),AHT,[.06,.076,.25])}
  else{const M=new Pahat(h?.022:.045);wRambut(M,o);R.ta(M.jadi(),null);if(v)R.ta(sphG(.02,8,6),0xe0b13a,[-.17,.46,-.3]);// headset
   R.ta(gget('awbando',()=>new THREE.TorusGeometry(1,.045,6,h?26:12,Math.PI)),AHT,[0,.24,-.01],[0,0,0],[.275,.345,.4]);[1,-1].forEach(s=>{R.ta(cylG(.07,.075,.06,h?18:9),0x20262d,[s*.268,.22,-.005],[0,0,Math.PI/2]);R.ta(cylG(.045,.045,.02,12),0x3fc7ff,[s*.302,.22,-.005],[0,0,Math.PI/2])});R.ta(tb([[.27,.19,.05,.007],[.2,.09,.19,.007],[.08,.08,.245,.008]],8),AHT);R.ta(sphG(.02,8,6),AHT,[.07,.08,.25])}
  return R.jadi()})}
const aLenganA=(jn,h)=>aG_('la'+jn+h,()=>{const S=new Pahat(h?.024:.042),T={k:.03,so:.008,g:1};S.ka([0,.0,0],[0,-.14,0],.105,.092,0xffffff,T).ka([0,-.14,0],[0,-.32,0],.09,.073,0xffffff,T);S.rip=(x,y,z)=>.004*Math.sin(y*70+x*20);return aLbr(S,h,R=>{if(jn==='dek')R.ta(cylG(.1,.099,.04,h?18:9),0xe9eef2,[0,-.17,0]);else R.ta(aKb(h,.02,.08,.07,.006),0xd7262e,[.098,-.1,0])})});
const aLenganB=(jn,h)=>aG_('lb'+jn+h,()=>{const S=new Pahat(h?.0155:.036),T={k:.03,so:.006,g:1},sr=jn==='dek'?0x2b333c:0xd9a57c,G={k:.018,so:.006};S.ka([0,0,0],[0,-.27,.005],.074,.056,0xffffff,T).ka([0,-.25,.005],[0,-.30,.008],.06,.056,jn==='dek'?0x171c22:0xffffff,jn==='dek'?G:T).el(0,-.365,.012,.034,.062,.05,sr,G);
  [-.034,-.011,.012,.034].forEach((z,i)=>S.ra([[0,-.405,.012+z,.0165],[0,-.455,.016+z,.0155],[-.012,-.49+Math.abs(i-1.5)*.008,.022+z,.013]],sr,{k:.008,so:.006}));S.ka([0,-.345,.045],[-.01,-.415,.085],.018,.015,sr,G);
  return aLbr(S,h,R=>{if(jn==='dek')R.ta(cylG(.064,.066,.03,h?16:8),0xe9eef2,[0,-.2,.004]);else{R.ta(cylG(.059,.059,.012,16),0xe0b13a,[0,-.27,.006]);R.ta(cylG(.059,.059,.012,16),0xe0b13a,[0,-.245,.006])}})});
const aPaha=h=>aG_('ph'+h,()=>{const S=new Pahat(h?.029:.05);S.ka([0,.02,0],[0,-.42,.005],.125,.092,ACL,{k:.03,so:.01});S.rip=(x,y,z)=>.004*Math.sin(y*46+z*18);S.cat=(x,y,z,C)=>{const q=.92+.12*riak(x*8,y*7,z*8);return[C[0]*q,C[1]*q,C[2]*q,0]};return aLbr(S,h,R=>{[1,-1].forEach(s=>{R.ta(aKb(h,.03,.17,.13,.01),0x2a3440,[s*.108,-.26,0],[0,0,s*-.07]);R.ta(aKb(h,.034,.045,.136,.01),0x313c49,[s*.113,-.19,0],[0,0,s*-.07])})})});
const aBetis=h=>aG_('bt'+h,()=>{const S=new Pahat(h?.024:.042),B=0x111214,K={k:.025,so:.007};S.ka([0,0,0],[0,-.32,-.01],.095,.078,ACL,{k:.03,so:.008}).ka([0,-.3,-.01],[0,-.48,-.005],.086,.082,B,K).ko(0,-.505,.06,.085,.045,.165,.04,B,K).el(0,-.48,.14,.078,.05,.085,B,K);S.cat=(x,y,z,C)=>{const q=.92+.12*riak(x*8,y*7,z*8),t=y<-.33&&z>.04&&Math.abs(x)<.04&&Math.sin(y*150)>.35?.32:0;return[C[0]*q+t,C[1]*q+t,C[2]*q+t,0]};return aLbr(S,h,R=>{R.ta(aKb(h,.18,.035,.35,.015),0x0c0d0f,[0,-.548,.06]);R.ta(sphG(1,h?14:8,8),0x2b333c,[0,-.02,.07],[0,0,0],[.075,.09,.05])})});
// siluet: bentuk sangat hemat untuk awak yang jauh (sekitar 1.000 segitiga per orang), susunan dan warnanya sama
const aSil=(b,jn,v)=>aG_('sil'+b+(b==='kep'||b==='dada'||b==='lb'?jn+v:''),()=>{const R=new Rakit(),u=jn==='dek',bx=(w,h,d,c,p,g=0,r)=>R.ta(aKb(0,w,h,d),c,p,r,1,{g}),kp=(r1,r2,l,c,y,g=0)=>R.ta(cylG(r1,r2,l,8),c,[0,y,0],[0,0,0],1,{g}),el=(c,p,s,g=0,a=10,b_=8)=>R.ta(sphG(1,a,b_),c,p,[0,0,0],s,{g});
 if(b==='dada'){el(0xffffff,[0,.5,0],[.3,.3,.19],1);el(0xffffff,[0,.2,0],[.27,.3,.175],1);el(ACL,[0,-.02,0],[.275,.155,.182]);kp(.1,.11,.14,0xffffff,.78,1);R.ta(cylG(.28,.28,.07,10),0x14181d,[0,.045,0],[0,0,0],[1,1,.7]);if(u){bx(.46,.5,.12,0xc4c4c4,[0,.42,.17],1);bx(.46,.5,.13,0xc4c4c4,[0,.42,-.155],1);[.53,.36].forEach(y=>{bx(.44,.042,.02,0xe9eef2,[0,y,.236]);bx(.44,.042,.02,0xe9eef2,[0,y,-.225])});bx(.02,.48,.02,0x14181d,[0,.42,.24]);[1,-1].forEach(s=>bx(.12,.12,.06,ACB,[s*.155,.245,.24]))}else[1,-1].forEach(s=>bx(.12,.022,.09,0xe0b13a,[s*.27,.752,-.01],0,[0,0,s*-.22]))}
 if(b==='kep'){el(0xffffff,[0,.2,0],[.24,.27,.245],.5,14,10);[1,-1].forEach(s=>{el(0x17120f,[s*.09,.215,.225],[.028,.038,.02],0,6,5);R.ta(cylG(.095,.105,.07,8),0x20262d,[s*.275,.2,-.01],[0,0,Math.PI/2])});bx(.09,.014,.02,0x9a4a42,[0,.07,.232]);
  if(u){el(0xd8d8d8,[0,.33,-.018],[.29,.262,.302],1,14,8);el(0xffffff,[0,.19,.035],[.225,.24,.235],.5,12,8);bx(.36,.1,.05,0x1c2b3a,[0,.44,.25],0,[-.4,0,0]);bx(.3,.06,.03,0x6fb7dd,[0,.445,.275],0,[-.4,0,0])}else{el(v?0x2a1a12:0x17120f,[0,.3,-.05],[.265,.24,.26],0,12,8);if(v)el(0x2a1a12,[0,.36,-.27],[.11,.11,.1],0,8,6)}}
 if(b==='la')R.ta(cylG(.108,.075,.36,8),0xffffff,[0,-.15,0],[0,0,0],1,{g:1}),el(0xffffff,[0,-.01,0],[.108,.1,.105],1,8,6);
 if(b==='lb'){const c=u?0x2b333c:0xd9a57c;kp(.074,.058,.3,0xffffff,-.14,1);if(u)kp(.066,.066,.03,0xe9eef2,-.2);el(c,[0,-.39,.015],[.036,.1,.055],0,8,6)}
 if(b==='ph')kp(.125,.095,.44,ACL,-.2),el(ACL,[0,0,0],[.125,.1,.125],0,8,5);
 if(b==='bt'){kp(.095,.08,.34,ACL,-.16);kp(.085,.09,.2,0x111214,-.42);bx(.17,.1,.35,0x111214,[0,-.51,.06])}
 return R.jadi()});
// barang di tangan: tongkat cahaya dan papan data
const aTongkat=()=>aG_('tkt',()=>{const R=new Rakit();R.ta(cylG(.022,.022,.16,10),0x14181d,[0,0,0]);R.ta(cylG(.03,.024,.34,12),0xff7a1f,[0,.25,0],[0,0,0],1,{g:1});R.ta(sphG(.03,10,8),0xffb35a,[0,.42,0],[0,0,0],1,{g:1});return R.jadi()});
const aPapan=()=>aG_('ppn',()=>{const R=new Rakit();R.ta(kotakB(.34,.025,.25,.01),0x1b222a,[0,0,0]);R.ta(kotakB(.3,.006,.21,.002),0x4fc3f0,[0,.014,0],[0,0,0],1,{g:.75});[-.06,0,.06].forEach((z,i)=>R.ta(kotakB(.2-i*.04,.004,.018,.001),0xeafaff,[-.03+i*-.02,.019,z],[0,0,0],1,{g:1}));return R.jadi()});

/* ---------- pose: sudut dalam radian. a/b lengan kanan/kiri [bahu x, bahu z, siku], kaki [pinggul, lutut] ---------- */
const APOS={
 istirahat:(q,t,o)=>{const n=Math.sin(t*1.5+q.f)*.012;o.a=[.42,.22,-.75+n];o.b=[.42,.22,-.75+n];o.az=o.bz=.62;o.ky=Math.sin(t*.37+q.f)*.5},
 hormat:(q,t,o)=>{o.a=[-1.32,1.05,-2.12];o.az=.55;o.b=[.02,.1,-.08];o.ky=0},
 marsal:(q,t,o)=>{const s=Math.sin(t*3.1+q.f),k=.5+.5*s;o.a=[-1.15,.72,-1.0-k*.95];o.b=[-1.15,.72,-1.0-k*.95];o.ky=.08*s;o.tw=.05*s},
 periksa:(q,t,o)=>{const s=Math.max(0,Math.sin(t*.9+q.f));o.b=[-.62,.12,-1.05];o.bz=.35;o.a=[-.72-.05*Math.sin(t*7)*s,.1,-1.12];o.az=.5;o.kx=.42-.3*(Math.sin(t*.31+q.f)>.6?1:0);o.ky=.25*Math.sin(t*.31+q.f)},
 jongkok:(q,t,o)=>{const s=Math.sin(t*4.2+q.f)*(Math.sin(t*.5+q.f)>-.3?1:.1);o.y=-.46;o.c=[-1.52,1.62];o.d=[-.02,1.58];o.ln=.32;o.a=[-1.05+.12*s,.16,-.62-.2*s];o.b=[-.85,.2,-.95];o.kx=.12},
 tunjuk:(q,t,o)=>{const s=Math.sin(t*.8+q.f);o.a=[-1.45+.06*Math.sin(t*2.4),.18+.1*s,-.08];o.b=[-.15,.55,-1.35];o.bz=.7;o.ky=.12*s},
 bicara:(q,t,o)=>{const s=Math.sin(t*2.3+q.f),b=Math.sin(t*.45+q.f*2)>0?1:.15;o.a=[-.5-.22*s*b,.16,-1.15-.25*s*b];o.b=[.05,.14,-.25];o.kx=.05*Math.sin(t*3.1+q.f)*b;o.ky=.12*Math.sin(t*.7+q.f)},
 jalan:(q,t,o)=>{const s=Math.sin(q.lk||0)*(q.v||0),c=Math.cos(q.lk||0)*(q.v||0);o.c=[-.62*s,.12+.62*Math.max(0,c)];o.d=[.62*s,.12+.62*Math.max(0,-c)];o.a=[.5*s,.1,-.35];o.b=[-.5*s,.1,-.35];o.y=-.03*Math.abs(s);o.tw=.09*s;o.ky=-.06*s},
 duduk:(q,t,o)=>{const s=Math.sin(t*6.3+q.f)*(Math.sin(t*.6+q.f)>-.2?1:0);o.y=-.29;o.c=[-1.5,1.42];o.d=[-1.46,1.36];o.a=[-.78+.05*s,.1,-.72];o.b=[-.78-.05*s,.1,-.72];o.ln=.05;o.kx=.1;o.ky=.22*Math.sin(t*.33+q.f)}};
const _aM=[0,1,2,3,4].map(()=>new THREE.Matrix4()),_aE=new THREE.Euler(),_aQ=new THREE.Quaternion(),_aV=new THREE.Vector3(),_aS=new THREE.Vector3(1,1,1),_aT=new THREE.Matrix4();
// H = P * geser * putar; lengan memutar z dulu, lalu x
const aSendi=(H,P,x,y,z,rx,ry=0,rz=0,s=1)=>{_aE.set(rx,ry,rz,'XYZ');_aQ.setFromEuler(_aE);_aV.set(x,y,z);_aS.setScalar(s);_aT.compose(_aV,_aQ,_aS);return H.multiplyMatrices(P,_aT)};
function aRegu(par,jn,L,o={}){const G=new THREE.Group();G.userData.nc=true;par.add(G);const n=L.length,hm=!!GFX.r,rg={G,L,on:false},c=new THREE.Color(),B=[aBahan(0),aBahan(1)],BR=keras({sh:60}),RD=o.rd||(hm?11:GFX.g?24:15);// RD: jarak bentuk rinci
 L.forEach((q,i)=>{q.f=i*1.7;q.v=0;q.lk=0;q.kp=0;q.ry0=q.ry;q.vr=jn==='ruang'?i%2:0;q.i=0;q.tu=1+i});
 const pr=f=>{// salinan bentuk dengan warna per orang
   const g=new THREE.BufferGeometry();Object.assign(g.attributes,f.attributes);g.setIndex(f.index);const T=new THREE.InstancedBufferAttribute(new Float32Array(n*6),3),K=new THREE.InstancedBufferAttribute(new Float32Array(n*6),3);g.setAttribute('iT',T);g.setAttribute('iK',K);return g};
 const set=h=>{const S={h,m:[]},ms=(f,k,j)=>{const m=new THREE.InstancedMesh(pr(f),B[k],n*2);m.count=0;m.frustumCulled=false;m.castShadow=h>0&&!hm;m.receiveShadow=!hm;m.userData.nc=true;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);G.add(m);S.m.push(m);return m};
  const J=h<0,B_=k=>aSil(k,jn,0);S.dada=ms(J?B_('dada'):aDada(jn,h),0);S.kep=(jn==='ruang'?[0,1]:[0]).map(v=>ms(J?aSil('kep',jn,v):aKepala(jn,v,h),1));S.la=ms(J?B_('la'):aLenganA(jn,h),0);S.lb=ms(J?B_('lb'):aLenganB(jn,h),0);S.ph=ms(J?B_('ph'):aPaha(h),0);S.bt=ms(J?B_('bt'):aBetis(h),0);return S};
 let dekat=null,jauh=null;const br=(g,N)=>{const m=new THREE.InstancedMesh(g,BR,N);m.count=0;m.frustumCulled=false;m.userData.nc=true;G.add(m);return m};const tk=L.some(q=>q.p==='marsal')?br(aTongkat(),n*2):null,pp=L.some(q=>q.p==='periksa')?br(aPapan(),n):null;
 const pasang=(m,M,q)=>{const i=m.count++;m.setMatrixAt(i,M);const T=m.geometry.attributes.iT,K=m.geometry.attributes.iK;c.setHex(q.w);T.setXYZ(i,c.r,c.g,c.b);c.setHex(AWS[(q.k??0)%4]);K.setXYZ(i,c.r,c.g,c.b)};
 /* cx, cz: letak pemain dalam koordinat regu; hidup: jarak tampil */
 rg.tick=(dt,t,cx,cz,maks=150)=>{if(!jauh){jauh=set(-1);return}if(!dekat&&L.some(q=>Math.hypot(q.x-cx,q.z-cz)<RD+4)){dekat=set(hm?0:1);return}
  const T=t/1000;[dekat,jauh].forEach(S=>S&&S.m.forEach(m=>m.count=0));if(tk)tk.count=0;if(pp)pp.count=0;
  L.forEach(q=>{const dx=cx-q.x,dz=cz-q.z,d=Math.hypot(dx,dz);if(d>maks)return;let p=q.p;
   if(q.j){// berjalan menyusuri jalur, berhenti di ujung atau bila pemain dekat
    const[a,b]=q.j[q.i],ex=a-q.x,ez=b-q.z,e=Math.hypot(ex,ez),henti=d<2.4||q.tu>0;if(q.tu>0)q.tu-=dt;q.v+=((henti?0:1)-q.v)*Math.min(1,dt*5);if(e<.3){q.i=(q.i+1)%q.j.length;q.tu=3+q.f%4}else if(q.v>.02){const l=Math.min(e,q.v*1.5*dt);q.x+=ex/e*l;q.z+=ez/e*l;q.lk+=l*3.9;q.ry0=Math.atan2(ex,ez)}p=q.v>.05?'jalan':'istirahat'}
   const sapa=o.sapa!==0&&d<4.2&&(p==='istirahat'||p==='tunjuk');q.sp=Math.max(0,Math.min(1,(q.sp||0)+(sapa&&(q.st=(q.st||0)+dt)<2.6?dt*4:-dt*3)));if(!sapa&&d>9)q.st=0;
   let th=q.ry0;if(sapa||q.j&&d<2.4)th=Math.atan2(dx,dz);q.ry+=Math.atan2(Math.sin(th-q.ry),Math.cos(th-q.ry))*Math.min(1,dt*5);
   const A={a:[0,.1,-.15],b:[0,.1,-.15],az:0,bz:0,c:[0,0],d:[0,0],y:0,ln:0,tw:0,kx:0,ky:0};APOS[p](q,T,A);if(q.sp>0){const H={a:[0,0,0],b:[0,0,0],az:0,bz:0};APOS.hormat(q,T,H);const u=q.sp*q.sp*(3-2*q.sp);for(let i=0;i<3;i++){A.a[i]+=(H.a[i]-A.a[i])*u;A.b[i]+=(H.b[i]-A.b[i])*u}A.az+=(H.az-A.az)*u;A.bz*=1-u;A.ky*=1-u}
   // kepala menoleh ke pemain yang dekat
   let ky=A.ky;if(d<7&&p!=='jongkok'&&p!=='jalan'&&p!=='duduk'&&p!=='marsal'){let r=Math.atan2(dx,dz)-q.ry;r=Math.atan2(Math.sin(r),Math.cos(r));if(Math.abs(r)<1.5)ky=Math.max(-.95,Math.min(.95,r))}q.kp+=(ky-q.kp)*Math.min(1,dt*5);
   const S=dekat&&d<RD?dekat:jauh,s=q.s||1,[M0,Mt,M1,M2]=_aM;_aE.set(0,q.ry,0);_aQ.setFromEuler(_aE);M0.compose(_aV.set(q.x,(q.y||0),q.z),_aQ,_aS.setScalar(s));
   aSendi(Mt,M0,0,1+A.y,0,A.ln,A.tw);Mt.elements[13]+=Math.sin(T*1.6+q.f)*.003;pasang(S.dada,Mt,q);aSendi(M1,Mt,0,.8,0,A.kx-A.ln*.6,q.kp-A.tw);pasang(S.kep[q.vr]||S.kep[0],M1,q);
   [[1,A.a,A.az],[-1,A.b,A.bz]].forEach(([k,a,z])=>{/* sisi kanan badan ada di -x */const X=-k;aSendi(M1,Mt,X*.345,.65,-.01,a[0],0,X*a[1]);pasang(S.la,M1,q);aSendi(M2,M1,0,-.32,0,a[2],X*z*-1.5,0);pasang(S.lb,M2,q);
    if(p==='marsal'&&tk){aSendi(_aM[4],M2,0,-.42,.045,Math.PI/2+.5);tk.setMatrixAt(tk.count++,_aM[4])}if(p==='periksa'&&pp&&k<0){aSendi(_aM[4],M2,.1,-.44,.13,1.35,0,0);pp.setMatrixAt(pp.count++,_aM[4])}});
   [[-1,A.c],[1,A.d]].forEach(([X,a])=>{aSendi(M1,M0,X*.135,.985+A.y,0,a[0]);pasang(S.ph,M1,q);aSendi(M2,M1,0,-.42,.005,a[1]);pasang(S.bt,M2,q)})});
  [dekat,jauh].forEach(S=>S&&S.m.forEach(m=>{m.visible=m.count>0;if(m.visible){m.instanceMatrix.needsUpdate=true;m.geometry.attributes.iT.needsUpdate=m.geometry.attributes.iK.needsUpdate=true}}));[tk,pp].forEach(m=>{if(m){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true}})};
 return rg}

/* ---------- daftar awak ---------- */
const AWW={kuning:0xf2b90f,hijau:0x2f9e4f,merah:0xc92a2a,biru:0x2563c9,putih:0xe8ecef,ungu:0x7b4fc0,navy:0x1d3a63};
const AWDEK=()=>{const D=(x,z,ry,p,w,k,j)=>({x,z,ry,p,w:AWW[w],k,j,y:KIB.dk+.02});return[D(17.6,60,-2.2,'marsal','kuning',1),D(20.2,75.4,2.3,'periksa','hijau',2),D(21.2,66.6,1.2,'jongkok','merah',0),D(-17.8,54,1.9,'tunjuk','kuning',2),D(-20.6,65.6,-1.3,'periksa','biru',1),
 D(17,16.4,2.75,'bicara','putih',0),D(17.7,14.3,-.35,'bicara','biru',2),D(28.6,17,2.2,'jongkok','ungu',1),D(32.3,-5.9,-Math.PI/2,'istirahat','navy',1),D(32.3,-.1,-Math.PI/2,'istirahat','navy',3),
 D(-17.4,9,0,'istirahat','kuning',3),D(-20.4,-52,-1.1,'jongkok','merah',1),D(20.2,-49,2.2,'periksa','merah',3),D(17,-60,-1.6,'marsal','kuning',2),
 D(17.2,26,0,'jalan','hijau',0,[[17.2,38],[17.2,22]]),D(-17.3,-34,0,'jalan','biru',1,[[-17.3,-14],[-17.3,-44]]),D(17,-98,0,'jalan','putih',2,[[17,-66],[17,-100]])]};
const AWDUDUK=()=>[[-1,-5.6],[1,-5.6],[-1,-1.6],[1,2.4],[-1,2.4]].map(([s,z],i)=>({x:s*5,z,y:.06,ry:s*Math.PI/2,p:'duduk',w:[0x24466f,0x24466f,0x7a2430][i%3],k:i+1,s:1}));
// tokoh bernama: seragam lengkap memakai badan warga yang rinci
const aTokoh=n=>{const W=rinciWarga(n.g,n.name,n.look,n);if(W){W.seragam=1;WG.push(W)}return W};
function aSeragamTick(){for(const W of WG)if(W.seragam===1&&W.i>=TAHAP.length&&!W.gagal){W.seragam=2;const G=aWargaM(),ganti=m=>{const q=G.find(a=>a[0]===m.material);if(q)m.material=q[1]};W.b.traverse(m=>m.isMesh&&ganti(m));W.bag.forEach(b=>ganti(b.m))}}
