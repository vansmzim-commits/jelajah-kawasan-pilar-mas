/* =====================================================================
   WARGA v2.2 — badan halus dan rinci untuk semua NPC & karakter lama.
   Poros kaki dan tangan tetap yang lama (userData.limbs), jadi animasi
   jalan, senjata, dan zirah yang menempel tidak perlu diubah.
   Bentuk rinci baru dihitung saat pemain dekat, satu bagian per bingkai;
   dari jauh yang tampil tetap badan kotak lama yang ringan.
   f perempuan · rb gaya rambut · tp topi · bj model baju · x pelengkap
   ===================================================================== */
const WRG={
 'Kak Nara':{f:1,rb:'kuncir',tp:'topi',bj:'polo',x:['celemek'],cl:0xffffff,h2:0x3b2314},'Teh Rani':{f:1,rb:'sanggul',tp:'topi',bj:'polo',x:['celemek'],cl:0x92400e,h2:0x2b1d14},
 'Bu Ratna':{f:1,rb:'sanggul',bj:'kebaya',x:['celemek','anting'],cl:0xfef3c7,h2:0x1c1410},'Kak Sinta':{f:1,rb:'panjang',bj:'blazer',x:['tag','syal'],cs:0xd9a521,h2:0x1c1410},
 'Sakil':{rb:'pendek',tp:'topi',bj:'polo',x:['tag','jam','saku'],ls:0xffffff},'Adel':{f:1,rb:'panjang',bj:'blazer',x:['tag','syal'],cs:0xf5d06b},'Nabil':{rb:'pendek',tp:'topi',bj:'polo',x:['tas','jam','kacamata'],ls:0x0f5132},
 'Bang Asep':{rb:'pendek',tp:'topi',bj:'kaos',x:['peluit','jam'],gr:0xffffff},'Dimas':{rb:'jabrik',bj:'jaket',x:['jam']},'Pak Hendra':{rb:'pendek',tp:'topi',bj:'kemeja',x:['kumis','jam','saku']},'Teh Nisa':{f:1,rb:'panjang',bj:'kaos',x:['anting','tas'],gr:0xffffff},
 'Bu Ani':{f:1,rb:'sanggul',bj:'kebaya',x:['anting','tas']},'Pak Dodi':{rb:'pendek',tp:'topi',bj:'polo',x:['kumis','jam']},'Teh Lina':{f:1,rb:'kuncir',bj:'kaos',x:['anting'],gr:0xfde68a},'A Rizki':{rb:'jabrik',bj:'kemeja',x:['kacamata','tas']},
 'Komandan Bayu':{rb:'pendek',bj:'jaket',x:['alis','jam','tag'],gr:0xd9a521},'Bu Citra':{f:1,rb:'sanggul',tp:'topi',bj:'jaket',x:['tag','kacamata'],gr:0xffffff},'Mang Deni':{rb:'pendek',tp:'topi',bj:'jaket',x:['kumis','jam'],gr:0x18181b},
 'Dokter Tirta':{rb:'pendek',bj:'jaket',x:['kacamata','tag'],gr:0x38bdf8},'Astronot Nala':{f:1,rb:'kuncir',bj:'jaket',x:['tag','jam'],gr:0xdc2626,sp:0xf1f5f9},'Teh Wulan':{f:1,rb:'kuncir',bj:'polo',x:['celemek','anting'],cl:0xfef3c7},'Pak Jajang':{rb:'pendek',tp:'topi',bj:'kemeja',x:['kumis','peluit','jam']},'Kang Suri':{rb:'jabrik',bj:'jaket',x:['tag'],gr:0x10335f},
 'Mang Udin':{rb:'pendek',tp:'topi',bj:'kemeja',x:['kumis','handuk']},'Pak Haji Oman':{rb:'pendek',tp:'peci',bj:'koko',x:['janggut','kacamata'],h2:0x9ca3af},'Dede Raka':{rb:'jabrik',bj:'kaos',gr:0xffffff,anak:1},
 'Kapten Raka':{rb:'helm',bj:'kemeja',x:['alis']},'Pelatih Bima':{rb:'helm',bj:'kemeja',x:['kumis','alis']},'Pak Gatot':{rb:'cepak',bj:'kaos',x:['kumis','janggut','alis','kekar','sarung']},'Bu Sekar':{f:1,rb:'sanggul',bj:'kebaya',x:['anting','rok'],rk:0x7c2d12},
 'Kak Laras':{f:1,rb:'panjang',bj:'jubah',x:['anting','rok'],rk:0x4c1d95},'Mbok Inah':{f:1,rb:'sanggul',bj:'kebaya',x:['anting','rok','kacamata'],rk:0x5b3a1e},'Ki Jagat':{rb:'panjangL',bj:'jubah',x:['janggutP','kumis','alis','ikat','rok'],rk:0x3f2412,ik:0x7c2d12},
 'Teh Mira':{f:1,rb:'kuncir',bj:'kebaya',x:['anting','tas']},'Kang Ujang':{rb:'pendek',tp:'caping',bj:'kemeja',x:['sarungS']},
 // perwira kapal induk Nusantara (seragam: dinas = upacara putih, tempur = lapangan; mg warna manset)
 'Laksamana Bahari':{rb:'pendek',tp:'pet',bj:'dinas',x:['kumis','alis'],h2:0x4b5058,mg:0xd9a521,sp:0xf1f1ec,tc:0xf7f8f9},'Letnan Arunika':{f:1,rb:'sanggul',tp:'baret',bj:'tempur',x:['headset','jam'],rp:0x2c3a4c,tc:0x7a2230,sp:0x17191d,h2:0x1c1410},'Sersan Damar':{rb:'pendek',tp:'baret',bj:'tempur',x:['alis','radio','jam'],rp:0x25303c,tc:0x10335f,sp:0x17191d},
 // bangsa Laras di Arunala (ras: he_ras.js; hs warna perhiasan, kr kristal)
 'Empu Wilaras':{ras:'laras',rb:'panjangL',bj:'polos',x:['mahkota','rok','alis'],rk:0x4b3f9e,h2:0xf1f4ff,kr:0xffd76a},'Sira':{ras:'laras',f:1,rb:'kuncir',bj:'polos',x:[],h2:0xbfe0ff,hs:0xd9e3f5,sp:0x4a3f86,gr:0xe6c77e},
 'Nyai Senar':{ras:'laras',f:1,rb:'panjang',bj:'polos',x:['rok'],rk:0x2f8f86,h2:0xe9e6ff,kr:0x8ff5cf},'Juru Mudi Pangkur':{ras:'laras',rb:'panjangL',bj:'polos',x:['alis'],h2:0x8fa6e0,hs:0xd9e3f5,sp:0x2f3a6e},
 'Kinanti':{ras:'laras',f:1,rb:'sanggul',bj:'polos',x:['rok'],rk:0xb24f8d,h2:0xd9d2ff,kr:0xff9ad5},'Gambuh':{ras:'laras',rb:'panjangL',bj:'polos',x:['rok'],rk:0x2f5fa8,h2:0xcfe6ff},'Asmara':{ras:'laras',f:1,rb:'panjang',bj:'polos',x:['rok'],rk:0x8a5cc8,h2:0xfff0d8,kr:0xffc0ea},
 'Mijil':{ras:'laras',anak:1,rb:'jabrik',bj:'polos',x:[],h2:0xaee6ff,sp:0x4a3f86},'Eyang Pocung':{ras:'laras',rb:'panjangL',bj:'polos',x:['rok','janggutP','kumis','alis'],rk:0x6b5a9e,h2:0xffffff,kr:0xb58cff},'Sinom':{ras:'laras',f:1,anak:1,rb:'kuncir',bj:'polos',x:[],h2:0xf6cfe8,sp:0x86508f},
 'Durma':{ras:'laras',rb:'panjangL',bj:'polos',x:[],h2:0x7f93d8,hs:0xd9e3f5,sp:0x2a3364},'Kapten Jingga':{ras:'laras',f:1,rb:'kuncir',bj:'polos',x:[],h2:0x3a1f1a,kr:0xffb04a,sp:0x5a2a14},
 'Laras Penenun':{ras:'laras',f:1,rb:'panjang',bj:'polos',x:['rok'],rk:0x6e8fe0,h2:0xdfe6ff},'Penjaga Menara':{ras:'laras',rb:'panjangL',bj:'polos',x:[],h2:0xb9cdf5,sp:0x3a3f7a},'Pemetik Buah Bening':{ras:'laras',f:1,rb:'sanggul',bj:'polos',x:['rok'],rk:0x9a7be0,h2:0xf3dcf0,kr:0xffc0ea},'Pembuat Gong':{ras:'laras',rb:'panjangL',bj:'polos',x:[],h2:0xcdd2ea,sp:0x5a4320},
 'Bulan':{f:1,anak:1,rb:'panjang',bj:'kaos',look:{shirt:0xe8efe9,pants:0xec8fb0,hair:0x33201a,skin:0xf2c9a8},gr:0xdb7199,sp:0xdcc6ee,x:['bintang']},'Adam':{anak:1,rb:'helm',bj:'kaos',egg:1,x:[]},'Alya':{f:1,anak:1,rb:'panjang',bj:'kaos',egg:1,gr:0x1f2b6b,x:[]}};
const PSN={'Adela dewasa':{f:1,rb:'panjang',bj:'kaos',x:[]},'Penjelajah':{rb:'pendek',tp:'topi',bj:'kemeja',x:['jam','tas']}};
const kainM=kulit({sh:16,sp:0x1c1c1c,rim:.22}),kerasN=keras({sh:34,sp:0x303030,rim:.2});
const gelap=(c,k)=>{const a=hexC(c);return(Math.round(a[0]*255*k)<<16)|(Math.round(a[1]*255*k)<<8)|Math.round(a[2]*255*k)},terang=(c,k)=>{const a=campur(hexC(c),[1,1,1],k);return(Math.round(a[0]*255)<<16)|(Math.round(a[1]*255)<<8)|Math.round(a[2]*255)};
const dekatW=(C,w,t=.09)=>Math.abs(C[0]-w[0])+Math.abs(C[1]-w[1])+Math.abs(C[2]-w[2])<t;

/* ---------- badan (koordinat badan, kaki di y=0) ---------- */
function wBadan(S,o){const w=o.sh,k=o.x.includes('kekar')?1.1:1,f=o.f;S.el(0,1.5,.0,.3*k,.27,.185,w,{k:.12,so:.012}).el(0,1.22,.005,(f?.245:.285)*k,.3,.18,w,{k:.12,so:.012}).ka([.1,1.69,-.01],[.33,1.65,-.01],.11,.105*k,w,{m:1,k:.1,so:.012}).el(0,.98,0,f?.295:.28,.15,.185,o.pa,{k:.05,so:.012});
 if(f&&!o.anak)S.el(.115,1.49,.1,.105,.105,.1,w,{m:1,k:.09,so:.012});else if(!f)S.el(.13,1.56,.075,.15,.11,.12,w,{m:1,k:.1,so:.012});
 S.ka([0,1.7,-.01],[0,1.92,.0],.105,.095,o.sk,{k:.03,so:.01});
 // ujung baju jatuh di atas celana
 S.el(0,1.07,0,f?.3:.292,.1,.2,w,{k:.03,so:.012});
 const W=hexC(w),G=o.gr?hexC(o.gr):null,B2=hexC(gelap(w,.72)),L=hexC(terang(w,.75)),P=hexC(o.rk||0),bj=o.bj,Pp=hexC(o.pa),sk=hexC(o.sk);
 S.cat=(x,y,z,C)=>{let c=C;if(dekatW(C,W,.12)){// lipatan kain & corak
   const q=.95+.07*riak(x*7,y*5,z*7);c=[C[0]*q,C[1]*q,C[2]*q,0];
   if(G)c=[...campur(c,G,halus(1.335,1.365,y)*(1-halus(1.435,1.465,y))),0];if(bj==='tempur'){const k=riak(x*13+3,y*11,z*13),j=riak(x*9,y*15+5,z*9);c=k>.22?[W[0]*.62,W[1]*.66,W[2]*.74,0]:j>.26?[Math.min(1,W[0]*1.5),Math.min(1,W[1]*1.5),Math.min(1,W[2]*1.45),0]:c}if((bj==='kemeja'||bj==='koko')&&z>.08&&Math.abs(x)<.022)c=[...B2,0];
   if(bj==='kebaya'){c=[...campur(c,L,halus(.45,.75,Math.sin(x*21+y*4)*Math.sin(y*21))*.8),0];const v=.028+Math.max(0,y-1.55)*.5;if(z>.05)c=[...campur(c,y>1.56?sk:L,1-halus(v,v+.03,Math.abs(x))),0]}
   if(bj==='blazer'&&z>.04){const v=(y-1.35)*.36;c=[...campur(c,[.96,.96,.97],y>1.35?1-halus(v,v+.025,Math.abs(x)):0),0]};if(bj==='jaket'&&z>.05&&Math.abs(x)<.055)c=[.95,.95,.96,0];if(bj==='jubah'&&z>.05)c=[...campur(c,[.93,.72,.2],1-halus(.016,.036,Math.abs(Math.abs(x)-.075))),0];
   if(y<1.035)c=[c[0]*.82,c[1]*.82,c[2]*.82,0]}return c}}
function wRok(S,o){if(RASW[o.ras])return RASW[o.ras].rok(S,o);S.ka([0,1.0,0],[0,.25,0],.285,.35,o.rk,{k:.02}).ko(0,-.25,0,.7,.32,.7,.01,gelap(o.rk,.5),{neg:1,k:.02});const A=hexC(o.rk),B_=campur(A,[1,.85,.5],.55),D=campur(A,[0,0,0],.45);S.rip=(x,y,z)=>.012*Math.sin(Math.atan2(x,z)*14)*halus(1,.3,y);S.cat=(x,y,z,C)=>{const a=Math.atan2(x,z)*7,b=y*17,m=Math.sin(a+b)*Math.sin(a-b);return y<.0?[...B_,0]:y<.06?[...D,0]:m>.6?[...B_,0]:m<-.72?[...D,0]:C}}
function wHias(R,o){const w=o.sh,bj=o.bj,T=(a,b)=>gget(`tr${a},${b}`,()=>new THREE.TorusGeometry(a,b,8,32)),kn=(x,y,z,r=.014,c=0xf5f5f5)=>R.ta(sphG(1,10,6),c,[x,y,z],[0,0,0],[r,r,r*.55]);
 if(RASW[o.ras])return RASW[o.ras].hias(R,o);
 if(!o.x.includes('rok')){R.ta(T(1,.13),0x2a1a10,[0,1.0,0],[Math.PI/2,0,0],[f0(o),.19,.25]);R.ta(kotakB(.09,.07,.02,.01),0xd9b04a,[0,1.0,.205]);R.ta(kotakB(.05,.035,.022,.008),0x2a1a10,[0,1.0,.208])}
 const kr=(c,b=.2)=>[1,-1].forEach(s=>R.ta(kotakB(.13,.075,.022,.01),c,[s*.066,1.765,.118],[-.5,s*.45,s*-.5]));
 if(bj==='polo'||bj==='kemeja'){R.ta(T(.115,.028),terang(w,.18),[0,1.8,-.005],[Math.PI/2-.12,0,0],[1,1,1.5]);kr(terang(w,.18));(bj==='polo'?[1.67,1.6]:[1.67,1.55,1.43,1.31,1.19]).forEach(y=>kn(0,y,o.f&&y<1.6?.2:.196))}
 else if(bj==='koko'){R.ta(T(.115,.026),terang(w,.1),[0,1.8,0],[Math.PI/2,0,0],[1,1,2]);[1.67,1.58,1.49].forEach(y=>kn(0,y,.196,.014,0xd9a521))}
 else if(bj==='blazer'){[1,-1].forEach(s=>R.ta(kotakB(.07,.33,.018,.008),terang(w,.14),[s*.095,1.6,.18],[-.13,s*.3,s*-.36]));[1.33,1.22].forEach(y=>kn(0,y,.196,.016,0xd9b04a))}
 else if(bj==='jaket'){R.ta(T(.13,.045),gelap(w,.75),[0,1.79,-.01],[Math.PI/2-.15,0,0]);for(let i=0;i<9;i++)kn(.055,1.68-i*.075,.19,.008,0xd4d4d8)}
 else if(bj==='dinas'){// seragam upacara: kerah tegak, dua baris kancing, tanda pangkat, pita jasa, tali komando
  R.ta(T(.112,.035),terang(w,.1),[0,1.795,-.005],[Math.PI/2-.12,0,0],[1,1,1.7]);R.ta(T(.118,.007),0xe0b13a,[0,1.832,-.012],[Math.PI/2-.12,0,0]);[1.68,1.57,1.46,1.35,1.24,1.13].forEach(y=>[1,-1].forEach(s=>kn(s*.058,y,y>1.5?.193:.2,.015,0xe8bb45)));
  [1,-1].forEach(s=>{R.ta(kotakB(.17,.028,.12,.012),0x14233f,[s*.285,1.748,-.01],[0,0,s*-.24]);R.ta(kotakB(.172,.03,.018,.006),0xe8bb45,[s*.285,1.75,.05],[0,0,s*-.24]);R.ta(kotakB(.172,.03,.018,.006),0xe8bb45,[s*.285,1.75,-.07],[0,0,s*-.24]);[-.04,0,.04].forEach(q=>R.ta(STARG,0xf5cf5a,[s*(.285+q),1.767-q*.24,-.01],[-Math.PI/2,0,0],[.045,.045,.03]));for(let i=0;i<7;i++)R.ta(cylG(.008,.006,.055,5),0xe8bb45,[s*.372,1.695,-.062+i*.0175],[0,0,s*.12])});
  [[0xd7262e,0xffffff],[0x2563c9,0xf5cf5a],[0x2f9e4f,0xffffff],[0xf59e0b,0x7b2d8e],[0x0ea5e9,0xd7262e],[0xffffff,0x1d3a63]].forEach(([a,b],i)=>{const X=.115+(i%3)*.047,Y=1.575-(i/3|0)*.03;R.ta(kotakB(.045,.026,.012,.003),a,[X,Y,.216-(i%3)*.017],[-.08,.36,0]);R.ta(kotakB(.012,.027,.013,.003),b,[X,Y,.217-(i%3)*.017],[-.08,.36,0])});R.ta(STARG,0xf5cf5a,[.16,1.475,.196],[-.05,.32,0],[.085,.085,.05]);
  R.ta(tb([[-.27,1.7,.09,.011],[-.2,1.5,.185,.011],[-.08,1.46,.205,.011],[-.03,1.63,.2,.011]]),0xe8bb45);R.ta(tb([[-.27,1.71,.08,.011],[-.23,1.43,.17,.011],[-.1,1.4,.21,.011],[-.03,1.62,.2,.011]]),0xd9a83a)}
 else if(bj==='tempur'){// rompi lapangan: pelat dada, tali bahu, kantong, label nama
  const V=o.rp,V2=gelap(V,.7);R.ta(T(.12,.03),gelap(w,.8),[0,1.785,-.005],[Math.PI/2-.12,0,0],[1,1,1.3]);R.ta(kotakB(.4,.36,.06,.05),V,[0,1.45,.185],[-.03,0,0]);R.ta(kotakB(.42,.4,.06,.05),V,[0,1.45,-.175],[.03,0,0]);[1,-1].forEach(s=>{R.ta(tb([[s*.15,1.6,.21,.028],[s*.17,1.74,.1,.028],[s*.17,1.76,-.04,.028],[s*.15,1.62,-.19,.028]]),V2);R.ta(kotakB(.05,.2,.3,.02),V2,[s*.262,1.36,0]);R.ta(kotakB(.05,.035,.02,.006),0x9aa3ad,[s*.155,1.6,.236])});
  [-.13,0,.13].forEach(x=>{R.ta(kotakB(.105,.13,.05,.014),V2,[x,1.33,.225]);R.ta(kotakB(.11,.045,.056,.012),gelap(V,.85),[x,1.385,.227])});[1.47,1.52].forEach(y=>R.ta(kotakB(.36,.012,.012,.003),V2,[0,y,.219]));R.ta(kotakB(.12,.035,.012,.004),0xe9eef2,[.1,1.575,.216]);R.ta(kotakB(.09,.009,.014,.002),0x1b2430,[.1,1.575,.218]);R.ta(kotakB(.05,.035,.012,.004),0xd7262e,[-.12,1.584,.216]);R.ta(kotakB(.05,.018,.014,.003),0xffffff,[-.12,1.575,.217])}
 else if(bj==='jubah')R.ta(T(.13,.035),0xe0b13a,[0,1.79,0],[Math.PI/2-.1,0,0]);
 else R.ta(T(.112,.022),o.gr||gelap(w,.78),[0,1.785,0],[Math.PI/2-.12,0,0],[1,1,1]);
 o.x.forEach(h=>{if(h==='tag'){[1,-1].forEach(s=>R.ta(tb([[s*.1,1.79,.06,.007],[s*.08,1.6,.2,.007],[.0,1.4,.215,.007]]),0x1d4ed8));R.ta(kotakB(.1,.14,.014,.006),0xffffff,[0,1.33,.215]);R.ta(kotakB(.05,.055,.016,.006),0x93c5fd,[0,1.35,.217]);R.ta(kotakB(.07,.012,.016,.004),0x334155,[0,1.295,.217])}
  if(h==='saku'){R.ta(kotakB(.1,.1,.014,.006),gelap(w,.85),[.13,1.5,.185],[-.1,.25,0]);R.ta(kotakB(.012,.07,.012,.004),0x1e40af,[.15,1.55,.19])}
  if(h==='celemek'){R.ta(kotakB(.34,.3,.02,.01),o.cl,[0,1.42,.212]);R.ta(kotakB(.46,.5,.022,.01),o.cl,[0,1.02,.222]);R.ta(kotakB(.24,.13,.02,.01),gelap(o.cl,.86),[0,1.03,.238]);[1,-1].forEach(s=>R.ta(tb([[s*.15,1.55,.21,.012],[s*.13,1.74,.12,.012],[s*.08,1.8,-.06,.012]]),gelap(o.cl,.86)));R.ta(STARG,0xd9a521,[0,1.47,.228],[0,0,0],[.09,.09,.06])}
  if(h==='syal'){R.ta(T(.115,.034),o.cs,[0,1.8,0],[Math.PI/2-.15,0,0]);R.ta(sphG(.04,10,8),o.cs,[.03,1.755,.13]);R.ta(bulu(.17,.04),o.cs,[.03,1.75,.14],[Math.PI-.1,0,.25])}
  if(h==='tas'){R.ta(tb([[-.24,1.76,.03,.018],[-.05,1.5,.215,.018],[.2,1.2,.2,.018],[.3,1.02,.06,.018]]),0x5b3a1e);R.ta(tb([[-.24,1.76,.0,.018],[-.05,1.5,-.2,.018],[.2,1.2,-.2,.018],[.3,1.02,-.02,.018]]),0x5b3a1e);R.ta(kotakB(.1,.22,.26,.03),0x7c4a24,[.36,.94,.02]);R.ta(kotakB(.11,.1,.27,.02),0x5b3a1e,[.365,1.0,.02]);kn(.42,.96,.02,.016,0xd9b04a)}
  if(h==='peluit'){R.ta(T(.13,.008),0xffffff,[0,1.72,.05],[.5,0,0],[1,1.4,1]);R.ta(kotakB(.05,.035,.04,.012),0xfacc15,[0,1.53,.21])}
  if(h==='radio'){R.ta(kotakB(.07,.15,.05,.012),0x14181d,[.2,1.6,.2],[-.1,.25,.05]);R.ta(cylG(.007,.007,.2,6),0x14181d,[.225,1.74,.18]);R.ta(kotakB(.045,.03,.052,.004),0x6fe0a0,[.2,1.63,.203],[-.1,.25,.05]);R.ta(tb([[.2,1.53,.2,.007],[.1,1.48,.235,.007],[.05,1.62,.225,.007]]),0x14181d)}
  if(h==='handuk')R.ta(tb([[-.13,1.45,.2,.045],[-.13,1.74,.12,.045],[0,1.83,-.09,.045],[.13,1.74,.12,.045],[.13,1.5,.2,.045]]),0xf8fafc);
  if(h==='sarungS')R.ta(tb([[-.28,1.72,.02,.05],[-.06,1.48,.2,.055],[.2,1.2,.18,.055],[.27,1.1,-.04,.05],[.0,1.44,-.19,.05],[-.26,1.72,-.04,.05]]),(x,y,z,i)=>i%5<2?[.55,.1,.14]:[.93,.86,.7]);
  if(h==='bintang')R.ta(STARG,0xf5bd2e,[0,1.5,.2],[0,0,0],[.2,.2,.08]);})}
const f0=o=>o.f?.268:.262,tb=(T,n=14)=>tabung(T,n,7);

/* ---------- kepala (poros di leher, y=1.8) ---------- */
function wKulitKepala(S,o){const a=o.anak;S.el(0,.255,0,.232,.262,.24,o.sk,{k:.08,so:.008}).el(0,.135,.045,a?.165:.158,.135,.16,o.sk,{k:.1,so:.008}).el(.095,.165,.13,a?.08:.07,.065,.07,campurH(o.sk,0xf08a7a,o.f||a?.3:.12),{m:1,k:.07,so:.03}).ka([0,.235,.225],[0,.185,a?.246:.262],.013,a?.019:.025,o.sk,{k:.045,so:.01}).el(.017,.177,.248,.014,.012,.017,o.sk,{m:1,k:.02,so:.01})
  .el(.232,.225,-.015,.03,.065,.045,o.sk,{m:1,k:.03,so:.008}).el(.244,.225,.0,.014,.038,.024,gelap(o.sk,.72),{m:1,neg:1,k:.015}).ka([0,.02,-.02],[0,.12,-.02],.09,.1,o.sk,{k:.05});
 if(RASW[o.ras])RASW[o.ras].kepala(S,o);const st=o.x;if(st.includes('janggut')||st.includes('janggutP'))S.cat=(x,y,z,C)=>{const u=halus(.16,.09,y)*halus(-.02,.06,z);return[...campur(C,hexC(o.hr),u*.35),0]}}
const campurH=(a,b,u)=>{const c=campur(hexC(a),hexC(b),u);return(Math.round(c[0]*255)<<16)|(Math.round(c[1]*255)<<8)|Math.round(c[2]*255)};
function wRambut(S,o){const h=o.hr,rb=o.rb,H={k:.05,so:.01},nx=[-.73,.68],tutup=(r,y0,z0,ty)=>{const a=r[0],b=r[1],c=r[2];S._((x,y,z)=>{const i=x/a,j=(y-.29)/b,l=(z+.018)/c,k0=Math.sqrt(i*i+j*j+l*l),p=i/a,q=j/b,s=l/c,k1=Math.sqrt(p*p+q*q+s*s),e=k1<1e-5?-a:k0*(k0-1)/k1,d=(y-y0)*nx[0]+(z-z0)*nx[1]-Math.abs(x)*(ty||0);return Math.max(e,d)},[0,.29,-.02],Math.max(a,b,c),h,H)};
 const tip=!!o.tp;tutup(tip?[.247,.24,.257]:rb==='cepak'?[.243,.262,.255]:[.262,.29,.275],.4,.195,-.12);
 if(rb==='pendek'&&!tip)S.ka([-.13,.47,.13],[.12,.455,.2],.06,.04,h,H).ka([.12,.47,.12],[.2,.4,.13],.05,.03,h,H);
 if(rb==='jabrik')[[0,.56,.05,.3],[.1,.55,.03,.5],[-.1,.55,.03,-.5],[.05,.52,.15,.25],[-.06,.52,.16,-.2],[.17,.48,-.02,.9],[-.17,.48,-.02,-.9],[0,.53,-.12,0],[.12,.47,.13,.55],[-.13,.47,.13,-.5]].forEach(([x,y,z,r])=>S.ka([x,y-.05,z],[x+r*.12,y+.07,z+.05],.06,.008,h,{k:.04,so:.01}));
 if(rb==='panjang'||rb==='panjangL'){const d=rb==='panjangL'?-.22:o.anak?-.3:-.24;S.ra([[0,.38,-.12,.2],[0,.12,-.165,.17],[0,-.08,-.19,.15],[0,d,-.18,.1]],h,{k:.1,so:.01}).ra([[.2,.36,.02,.07],[.238,.16,-.0,.062],[.225,-.04,.0,.055],[.19,d+.06,.05,.02]],h,{m:1,k:.05,so:.01})}
 if(rb==='kuncir')S.ka([0,.4,-.25],[0,.4,-.31],.05,.075,h,H).ra([[0,.4,-.33,.085],[0,.2,-.4,.075],[0,0,-.36,.05],[.02,-.14,-.31,.012]],h,H);
 if(rb==='sanggul')S.el(0,.4,-.3,.115,.115,.09,h,{k:.03,so:.01});
 if(o.f&&!tip)S.ra([[.03,.545,.1,.035],[.13,.46,.205,.04],[.215,.33,.17,.03]],h,{m:1,k:.05,so:.01});
 const C0=hexC(h);S.cat=(x,y,z,C,gx,gy,gz)=>{const q=.86+.2*Math.sin(Math.atan2(x,z+.05)*30+y*9+Math.sin(y*17)*.8),k=1+.5*Math.pow(Math.max(0,Math.sin((y+.02)*8.5)),6);return[Math.min(1,C0[0]*q*k+.02*k),Math.min(1,C0[1]*q*k+.015*k),Math.min(1,C0[2]*q*k+.012*k),0]}}
const MTX=.088,MTY=.248,MTZ=.203;
function wWajah(R,o){const r=o.anak?.06:.052,ir=RASW[o.ras]?RASW[o.ras].mata:o.x.includes('janggutP')?0x64748b:0x4a2a14;mata(R,MTX,MTY,MTZ,r,ir,{lid:gelap(o.sk,.93),buka:1.05,ry:.3,rx:-.04,ty:o.f||o.anak?1.12:.95,marah:0});
 const al=o.x.includes('alis')?.0155:o.f?.0075:.011;[1,-1].forEach(s=>{R.ta(tb([[s*.036,.333,.236,al*.8],[s*.09,.343,.222,al*1.05],[s*.146,.318,.185,al*.4]],10),gelap(o.hr,.8));if(o.f)R.ta(tb([[s*.043,.272,.247,.004],[s*.088,.299,.246,.0075],[s*.137,.272,.215,.005],[s*.152,.284,.2,.002]],10),0x120c0a)});
 R.ta(tb([[-.058,.106,.196,.005],[-.03,.09,.213,.0085],[0,.0855,.217,.0095],[.03,.09,.213,.0085],[.058,.106,.196,.005]],12),o.f?0xc2425a:0x9a4a42);R.ta(tb([[-.032,.08,.208,.004],[0,.072,.212,.009],[.032,.08,.208,.004]],8),o.f?0xe0647a:campurH(o.sk,0xb0584e,.4));
 o.x.forEach(h=>{if(h==='kumis')R.ta(tb([[-.09,.118,.185,.004],[-.045,.137,.224,.015],[0,.142,.236,.013],[.045,.137,.224,.015],[.09,.118,.185,.004]],14),o.hr);
  if(h==='janggut')R.ta(sphG(1,16,10),(x,y,z,i)=>{const c=hexC(o.hr),k=.85+.2*Math.sin(x*22);return[c[0]*k,c[1]*k,c[2]*k]},[0,.03,.135],[.25,0,0],[.105,.055,.07]);
  if(h==='janggutP'){const W=(x,y,z)=>{const k=.82+.18*Math.sin(x*60+y*8);return[.93*k,.94*k,.96*k]};R.ta(tb([[0,.06,.14,.1],[0,-.06,.2,.095],[0,-.2,.22,.06],[0,-.34,.21,.008]],16),W);[1,-1].forEach(s=>R.ta(tb([[s*.2,.2,.05,.03],[s*.16,.08,.13,.045],[s*.06,.02,.17,.06]],8),W))}
  if(h==='kacamata'){[1,-1].forEach(s=>{R.ta(gget('kcm',()=>new THREE.TorusGeometry(1,.1,6,26)),0x18181b,[s*.092,.246,.262],[0,s*.18,0],[.066,.056,.066]);R.ta(tb([[s*.157,.255,.245,.006],[s*.225,.26,.1,.006],[s*.245,.25,-.02,.006]],8),0x18181b)});R.ta(tb([[-.028,.255,.27,.006],[0,.262,.276,.006],[.028,.255,.27,.006]],6),0x18181b)}
  if(h==='anting')[1,-1].forEach(s=>R.ta(sphG(.018,10,8),0xf5c542,[s*.252,.15,-.005]));
  if(h==='ikat'){R.ta(gget('ikt',()=>new THREE.TorusGeometry(1,.13,8,36)),(x,y,z)=>Math.sin(Math.atan2(y,x)*16)>.4?[.95,.75,.3]:hexC(o.ik),[0,.4,-.02],[Math.PI/2+.12,0,0],[.262,.268,.3]);R.ta(coneG(.08,.18,8),o.ik,[.0,.5,.24],[-.25,0,0],[1,1,.35]);R.ta(bulu(.24,.05),o.ik,[.05,.38,-.29],[Math.PI-.3,0,.3])}});
 if(RASW[o.ras])RASW[o.ras].wajah(R,o);
 if(o.rb==='kuncir')R.ta(gget('krt',()=>new THREE.TorusGeometry(.055,.02,8,18)),0xf43f5e,[0,.4,-.285]);if(o.rb==='sanggul'){R.ta(tb([[-.17,.45,-.3,.007],[.17,.36,-.32,.007]],4),0xf5c542);R.ta(sphG(.024,10,8),0xef4444,[-.18,.453,-.3])}
 const c=o.tc;if(o.tp==='topi'){R.ta(gget('tpk',()=>new THREE.SphereGeometry(1,28,12,0,Math.PI*2,0,Math.PI*.53)),(x,y,z)=>{const k=Math.abs(Math.sin(Math.atan2(x,z)*3))<.07&&y<.97?.72:1,a=hexC(c);return[a[0]*k,a[1]*k,a[2]*k]},[0,.352,-.012],[-.05,0,0],[.272,.235,.285]);R.ta(gget('tpl',()=>{const q=new THREE.CylinderGeometry(1,1,.09,28,1,false,-1.25,2.5);const p=q.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)-p.getX(i)**2*.28);q.computeVertexNormals();return q}),gelap(c,.8),[0,.385,.1],[.12,0,0],[.25,.2,.33]);R.ta(sphG(.022,10,6),gelap(c,.8),[0,.585,-.02],[0,0,0],[1,.6,1]);R.ta(gget('tpb',()=>new THREE.TorusGeometry(1,.05,6,36)),gelap(c,.7),[0,.35,-.012],[Math.PI/2-.05,0,0],[.272,.285,.3]);R.ta(STARG,0xf5bd2e,[0,.46,.247],[-.45,0,0],[.13,.13,.08])}
 if(o.tp==='pet'){const n=36;R.ta(gget('petb',()=>bubut(tajam([[1,0],[1.01,.3],[1.0,.34]]),n)),(x,y)=>y>.26?[.88,.68,.22]:[.05,.09,.18],[0,.36,-.012],[-.07,0,0],[.262,.25,.28]);// topi pet: mahkota lebar, pita emas, lidah hitam, lambang
  R.ta(gget('petm',()=>bubut([[1,.0],[1.16,.1],[1.24,.2],[1.2,.29],[.9,.35],[.0,.38]],n)),c,[0,.435,-.014],[-.1,0,0],[.262,.27,.285]);R.ta(gget('petp',()=>new THREE.TorusGeometry(1.235,.018,6,n)),0xd9b04a,[0,.488,-.018],[Math.PI/2-.1,0,0],[.262,.285,.27]);
  R.ta(gget('petl',()=>{const q=new THREE.CylinderGeometry(1,1.0,.07,28,1,false,-1.15,2.3),p=q.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)-p.getX(i)**2*.3);q.computeVertexNormals();return q}),0x0c0e12,[0,.437,.095],[.27,0,0],[.25,.2,.31]);R.ta(tb([[-.235,.395,.13,.009],[-.13,.385,.25,.011],[0,.383,.284,.011],[.13,.385,.25,.011],[.235,.395,.13,.009]],14),0xe8bb45);
  R.ta(sphG(1,18,12),0xe8bb45,[0,.463,.284],[-.12,0,0],[.045,.05,.014]);R.ta(STARG,0xfff1b8,[0,.467,.295],[-.1,0,0],[.075,.075,.05]);[1,-1].forEach(s=>[0,1,2].forEach(i=>R.ta(sphG(1,8,6),0xe8bb45,[s*(.05+i*.02),.445+i*.013,.283-i*.007],[0,0,s*-.7],[.02,.009,.008])))}
 if(o.tp==='baret'){R.ta(gget('brt',()=>new THREE.TorusGeometry(1,.09,8,36)),0x15181d,[0,.375,-.012],[Math.PI/2-.12,0,0],[.262,.272,.27]);R.ta(gget('brm',()=>{const g=new THREE.SphereGeometry(1,30,18,0,Math.PI*2,0,Math.PI*.6),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=Math.max(0,-x);p.setXYZ(i,x*(1+.12*k),y*(1-.42*k)-.18*k*k,z*(1+.05*k))}g.computeVertexNormals();return g}),(x,y,z)=>{const a=hexC(c),k=.9+.14*riak(x*5,y*7,z*5);return[a[0]*k,a[1]*k,a[2]*k]},[-.012,.405,-.015],[-.12,0,.1],[.3,.175,.3]);R.ta(sphG(1,16,10),0xe8bb45,[.1,.475,.235],[-.3,.38,0],[.04,.045,.012]);R.ta(STARG,0xfff1b8,[.103,.478,.246],[-.3,.38,0],[.06,.06,.04])}
 if(o.x.includes('headset')){R.ta(gget('hds',()=>new THREE.TorusGeometry(1,.04,6,28,Math.PI)),0x15191e,[0,.24,-.05],[0,0,0],[.29,.335,.4]);R.ta(cylG(.07,.075,.055,18),0x20262d,[.268,.22,-.005],[0,0,Math.PI/2]);R.ta(cylG(.045,.045,.02,14),0x3fc7ff,[.3,.22,-.005],[0,0,Math.PI/2]);R.ta(tb([[.27,.19,.05,.007],[.2,.09,.19,.007],[.08,.08,.245,.008]],8),0x15191e);R.ta(sphG(.02,8,6),0x15191e,[.07,.08,.25])}
 if(o.tp==='peci')R.ta(gget('pci',()=>bubut(tajam([[1,0],[.99,.75],[.94,.82],[.0,.9]]),32)),(x,y)=>y>.08&&y<.16?[.85,.7,.35]:hexC(c),[0,.36,-.015],[-.06,0,0],[.266,.25,.285]);
 if(o.tp==='caping'){R.ta(gget('cpg',()=>bubut(rapat([[1.02,-.02],[1,.02],[.45,.42],[.03,.72],[0,.73]],.08),40)),(x,y,z)=>{const r=Math.hypot(x,z),k=.8+.2*Math.abs(Math.sin(Math.atan2(x,z)*20))-.14*(Math.sin(r*44)>.6);return[.86*k,.68*k,.38*k]},[0,.37,0],[-.04,0,0],[.5,.42,.5]);R.ta(tb([[-.235,.36,.02,.008],[-.19,.08,.08,.008],[0,-.005,.1,.008],[.19,.08,.08,.008],[.235,.36,.02,.008]],16),0x7c2d12)}}

/* ---------- lengan & kaki (poros di bahu/pinggul lama) ---------- */
function wLengan(S,o,s){const d=-s*.1,pj=!!o.sl,w=pj?o.sl:o.sh,kk=o.x.includes('kekar')?1.2:1,e=pj?-.56:-.25,X=y=>d*(1+y/.62),K={k:.04,so:.008};S.ka([X(-.2),-.2,-.012],[X(-.3),-.3,-.015],.088*kk,.068*kk,pj?w:o.sk,K).ka([X(-.3),-.3,-.015],[0,-.6,.01],.066*kk,.047,pj?w:o.sk,K);
 S.ka([X(-.05)-s*.035,-.115,-.01],[X(e),e,-.012],.092*kk,pj?.062:.09*kk,w,{k:.02,so:.008});
 S.el(0,-.665,.012,.04,.062,.05,o.sk,{k:.03,so:.008}).ka([-s*-.0,-.64,.045],[0,-.7,.078],.02,.016,o.sk,{k:.02,so:.008});[-.036,-.012,.013,.036].forEach((z,i)=>S.ra([[0,-.7,.012+z,.0165],[-s*.006,-.755,.014+z,.0155],[-s*.022,-.79+Math.abs(i-1.5)*.008,.016+z,.0125]],o.sk,{k:.009,so:.008}));
 const W=hexC(w),L=hexC(o.mg||o.gr||gelap(w,.72)),sk=hexC(o.sk),J=o.x.includes('jam')&&s>0;S.cat=(x,y,z,C)=>y<e+.05&&dekatW(C,W,.12)?[...campur(C,L,1-halus(e+.0,e+.04,y)),0]:J&&y<-.565&&y>-.605?[.1,.1,.12,0]:dekatW(C,W,.12)?(q=>[C[0]*q,C[1]*q,C[2]*q,0])(.95+.08*riak(x*8,y*9,z*8)):C}
function wKaki(S,o){const p=o.pa,sp=o.sp||(o.f?0x7f1d1d:0x2b2b30),K={k:.04,so:.008};S.ka([0,-.02,0],[0,-.4,.01],.128,.1,p,K).ka([0,-.4,.01],[0,-.71,-.005],.1,.082,p,K).ka([0,-.66,-.005],[0,-.73,-.005],.09,.094,gelap(p,.85),{k:.015,so:.008});
 S.ko(0,-.785,.055,.088,.05,.165,.045,sp,{k:.02,so:.006}).el(0,-.765,.135,.08,.052,.085,sp,{k:.04,so:.006}).ka([0,-.72,-.02],[0,-.78,-.01],.074,.08,sp,{k:.03,so:.006}).ko(0,-.832,.058,.095,.02,.178,.016,0xf1f1ee,{k:.004,so:.004});
 const P=hexC(p),A=hexC(sp);S.cat=(x,y,z,C)=>dekatW(C,P,.12)?(q=>[C[0]*q,C[1]*q,C[2]*q,0])((Math.abs(z-.005)<.013&&Math.abs(x)>.06?.75:1)*(.95+.09*riak(x*8,y*7,z*8))):dekatW(C,A,.1)&&z>.04&&z<.15&&Math.abs(x)<.045&&Math.sin(z*190)>.2&&y>-.765?[.95,.95,.95,0]:C}

/* ---------- pasang pada grup lama ---------- */
const WG=[];
// wajah & hiasan selalu versi rinci: kalau diringkas, mata dan alisnya rusak
const kerN=(...a)=>{const r=RINCI;RINCI=true;const m=ker(...a);RINCI=r;return m};
const tebakF=/^(bu|teh|kak|mbok|nyi) /i;
function rinciWarga(g,nama,look,n){const L=g.userData.limbs;if(!L||g.userData.pingo||g.userData.wg||L.length<4)return null;const q=WRG[nama]||PSN[nama]||{rb:'pendek',bj:'kaos',x:[],f:tebakF.test(nama||'')?1:0,anak:(look&&look.s||1)<.7?1:0},l=q.look||look||{};
 const warna=(m,d)=>m&&m.material&&m.material.color?m.material.color.getHex():d,dasar=g.children.filter(c=>c.isMesh),t=dasar.find(c=>c.geometry===torsoG),kp=dasar.find(c=>c.geometry===headG),tp=dasar.find(c=>c.geometry===hatG),rm=dasar.find(c=>c.geometry===hairG);
 const o=Object.assign({x:[]},q,{sh:l.shirt??warna(t,0x3b82f6),pa:l.pants??warna(L[0],0x1f2937),sk:l.skin??warna(kp,0xe0b28a),hr:q.h2??l.hair??warna(rm,0x2b1d14)});o.tc=q.tc??l.hat??warna(tp,0x1d4ed8);if(!q.look&&!l.shirt&&!t)return null;const sl=l.sleeve??(q.bj==='blazer'||q.bj==='jaket'||q.bj==='jubah'||q.bj==='koko'||q.bj==='kebaya'||q.bj==='dinas'||q.bj==='tempur'?o.sh:null);o.sl=sl&&sl!==o.sk?sl:null;if(q.ras&&!o.sl)o.sl=o.sh;if(q.ls)o.gr=o.gr||q.ls;if(!q.tp&&tp&&q.rb!=='helm')o.tp='topi';
 const lama=q.look?dasar:dasar.filter(c=>[torsoG,headG,hatG,hairG,faceG].includes(c.geometry)||q.egg&&c.geometry===box);
 const W={g,n,o,lama,L,key:JSON.stringify([o.sh,o.pa,o.sk,o.hr,o.tc,o.sl,o.gr||0,q.rb,q.tp||0,q.bj,o.x,q.f||0,q.anak||0,q.sp||0,q.rk||0,q.cl||0,q.cs||0,q.mg||0,q.rp||0,q.ras||0,q.hs||0,q.kr||0]),i:0,on:false,kedip:Math.random()*4,bag:[]};g.userData.wg=W;return W}
const TAHAP=[W=>{const b=W.b=grup(W.g,0,0,0);b.visible=false;b.add(new THREE.Object3D());return kul(b,'wb'+W.key,.034,kainM,S=>wBadan(S,W.o))},W=>{const m=kerN(W.b,'wh'+W.key,kerasN,R=>wHias(R,W.o));if(W.o.x.includes('rok'))kul(W.b,'wr'+W.key,.036,kainM,S=>wRok(S,W.o)).position.y=0;return m},
 W=>{W.h=grup(W.b,0,1.8,0);return kul(W.h,'wk'+W.key,.021,kainM,S=>wKulitKepala(S,W.o))},W=>W.o.rb==='helm'?null:kul(W.h,'wm'+W.key,.024,kainM,S=>wRambut(S,W.o)),
 W=>{const m=kerN(W.h,'ww'+W.key,kerasN,R=>wWajah(R,W.o)),o=W.o,r=(o.anak?.06:.052)*1.17;W.kl=kerN(W.h,'wl'+W.key,kainM,R=>[1,-1].forEach(s=>R.ta(sphG(1,16,10),gelap(o.sk,.95),[s*MTX,MTY,MTZ-.002],[0,s*.3,0],[r,r*(o.f||o.anak?1.12:.95),r*.68])));W.kl.visible=false;return m},
 ...[2,3].map(i=>W=>anggota(W,i,'wa'+(i===2?'R':'L'),.0205,S=>wLengan(S,W.o,i===2?-1:1))),...[0,1].map(i=>W=>anggota(W,i,'wf',.028,S=>wKaki(S,W.o)))];
function anggota(W,i,k,sel,f){const L=W.L[i],m=kul(L,k+W.key,sel,kainM,f);m.visible=false;W.bag.push({L,m,geo:L.geometry,mat:L.material,anak:L.children.filter(c=>c!==m&&c.isMesh&&(W.o.look||W.o.egg))});return m}
const KOSONG=new THREE.BufferGeometry();KOSONG.setAttribute('position',new THREE.Float32BufferAttribute([],3));KOSONG.setAttribute('normal',new THREE.Float32BufferAttribute([],3));KOSONG.setIndex([]);KOSONG.boundingSphere=new THREE.Sphere();
function tampilW(W,on){if(W.on===on)return;W.on=on;W.b.visible=on;W.lama.forEach(c=>c.visible=!on);W.bag.forEach(b=>{b.m.visible=on;if(b.L.isMesh)b.L.geometry=on?KOSONG:b.geo;b.anak.forEach(c=>c.visible=!on)})}
function bangunW(W,semua){const r=RINCI;RINCI=!!GFX.g||semua;try{do{TAHAP[W.i++](W)}while(semua&&W.i<TAHAP.length)}catch(e){console.warn('warga',e);W.gagal=true}RINCI=r}
npcs.forEach(n=>{const W=rinciWarga(n.g,n.name,n.look,n);if(W)WG.push(W)});
{const f=buildChar;buildChar=function(c){const g=f(c);if(!c.pingo&&c.id!=='bintang-bola'){const W=rinciWarga(g,c.n,c.look,null);if(W){bangunW(W,true);if(!W.gagal)tampilW(W,true)}}return g}}
if(!CHBY[CHAR].rig)applyChar();
function npcTick(dt,t,p){let kerja=false;const D=GFX.r?14:GFX.g?42:24;WG.forEach(W=>{if(W.gagal)return;const g=W.p||W.g,d=Math.hypot(g.position.x-p.x,g.position.z-p.z);if(d>D+4){W.on&&tampilW(W,false);return}if(d>D)return;
  if(W.i<TAHAP.length){if(!kerja){kerja=true;bangunW(W)}return}tampilW(W,true);
  // hidup: bernapas, berkedip, dan menoleh ke pemain
  W.b.scale.y=1+Math.sin(t/900+W.kedip)*.004;W.kedip+=dt;W.kl.visible=W.kedip%3.7<.13;if(W.o.rb!=='helm'&&!W.o.egg&&W.o.tp!=='x'){let a=0;if(d<9){a=Math.atan2(p.x-g.position.x,p.z-g.position.z)-g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));a=Math.max(-.6,Math.min(.6,a))}else a=Math.sin(t/2600+W.kedip*.05)*.35;if(W.n&&W.n.name==='Kak Laras')a=0;W.h.rotation.y+=(a-W.h.rotation.y)*Math.min(1,dt*4);W.h.rotation.x=Math.sin(t/1700)*.03}})}
