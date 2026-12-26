/* =====================================================================
   PERTEMPURAN GALAKSI — benteng atau planet diserang Nox, dan kapal induk semua ras datang membantu lewat portal.
     PGA   lokasi. Berpindah sendiri: tiap 20 menit dan setiap kali menang (pgKini).
     PGK   daftar ras yang bisa datang; yang datang tiap pertempuran dipilih pgPilihan (hz_zzzzzzz_g_kapal_ras.js). MENAMBAH RAS BARU = menambah satu isian di sini: model kapal, warna portal, senjata andalan, dan ucapannya.
           Semua ras datang dengan cara yang sama: portal yang sama (pgPortal), film yang sama (pgFilmDatang).
     PG    keadaan pertempuran: sasaran yang dijaga (PG.jaga), kapal ras yang sudah tiba (PG.S), langkah (PG.L)
     alur  Nusantara keluar dari portal > gelombang 1 > kapal ras tiba > senjata andalan >
           gelombang 2 > Benteng Induk Nox > menang > lokasi berikutnya
   Memakai mesin Ekspedisi Bintang (EB, EBS, EBK, ebMusuh, ebPel). Selama perang EB.pg = true dan langkahnya dijalankan pgLangkah.
   Musuh menyasar benteng atau kapal ras lewat e.o.ke (lihat bintang_b). Benteng dan kapal ras tidak dikirim ke pemain lain.
   Simpanan: RS.pg = {n: jumlah menang, s: {lokasi: bintang}}.
   ===================================================================== */
Object.assign(EBSI,{luna:['🌙','Laksamana Candra · Sabit Perak'],pijar:['🤖','PIJAR · robot navigator Bulan'],bentengp:['🏰','Komandan Benteng']});
const PG_C=new THREE.Vector3(0,-40,2500);// letak benteng; Nusantara tiba di (0,0,0) menghadap +z
const pgLangit=(a,o)=>Object.assign({lh:0x8aa2d0,lb:0x3a4a78,hi:.62,si:1.65},a,o);
const pgPl=(W,j,o)=>Object.assign({},W.planet.find(q=>q.j===j),o);
const PGA=[
 {id:'purnama',n:'Benteng Purnama',ik:'🌙',t:'Orbit Bulan',des:'Benteng penjaga jalur antara Bumi dan Bulan.',W:()=>pgLangit(EBSK.bulan,{L:[-.6,.5,-.62],planet:[{j:'bulan',r:3600,p:[-2600,-4300,9800],ak:0,putarT:.001},{j:'bumi',r:2600,p:[17000,6500,38000],atm:0x5aa8ff,ak:1.3,aw:1,tebal:1.05}]})},
 {id:'mars',n:'Planet Mars',ik:'🔴',t:'Orbit Mars',planet:1,des:'Kota-kota di Mars berlindung di bawah perisai planet.',W:()=>pgLangit(EBSK.mars,{L:[-.55,.45,-.7],planet:[{j:'mars',r:1900,p:[500,-520,5600],atm:0xe0905a,ak:.75,aw:1,tebal:1.04},{j:'bulan',r:240,p:[-3600,1300,7600],ak:0}]})},
 {id:'cincin',n:'Benteng Cincin',ik:'💫',t:'Cincin Saturnus',des:'Benteng es di tepi cincin Saturnus.',W:()=>pgLangit(EBSK.saturnus,{L:[-.6,.5,-.62],planet:[{j:'saturnus',r:9500,p:[9000,-4200,31000],atm:0xe8d8a8,ak:.5,tebal:1.03,cincin:[1.25,2.3]},{j:'titan',r:700,p:[-6800,1500,15000],atm:0xe0a050,ak:1.2,aw:.9,tebal:1.12}],batu:{bentuk:'sabuk',c:[0,-420,2500],R:2700,w:1300,h:420,n:230,r0:7,r1:58,s:5,es:1}})},
 {id:'lumora',n:'Planet Lumora',ik:'🪼',t:'Bintang Lazuardi',planet:1,des:'Planet lautan bercahaya, rumah bangsa Lumora.',W:()=>pgLangit(GXS.lumora.W,{L:[-.5,.5,-.7],planet:[pgPl(GXS.lumora.W,'lumora',{r:2000,p:[300,-620,5800]}),pgPl(GXS.lumora.W,'kirana',{r:520,p:[-4600,1600,9800]})]})},
 {id:'kencana',n:'Benteng Kencana',ik:'💎',t:'Sabuk Kromaris',des:'Benteng tambang permata di tengah sabuk asteroid.',W:()=>pgLangit(GXS.kromaris.W,{L:[.6,.5,-.62],planet:[pgPl(GXS.kromaris.W,'kromaris',{r:4400,p:[-7200,-2600,20500]})],batu:{bentuk:'sabuk',c:[0,-160,2500],R:2650,w:1500,h:760,n:260,r0:8,r1:82,s:33}})},
 {id:'europa',n:'Bulan Europa',ik:'🧊',t:'Orbit Jupiter',planet:1,des:'Di bawah es Europa ada lautan yang sedang diteliti.',W:()=>pgLangit(EBSK.jupiter,{L:[.6,.45,-.66],planet:[{j:'europa',r:1700,p:[-300,-560,5400],atm:0xcfe4ff,ak:.35},{j:'jupiter',r:16000,p:[-24000,2500,52000],atm:0xd8c090,ak:.6,tebal:1.03,putarT:.002}]})},
 {id:'nirwana',n:'Benteng Nirwana',ik:'🏛️',t:'Nebula Nirwana',des:'Gerbang depan menuju Kota Utopia.',W:()=>pgLangit(GXS.utopia.W,{L:[.5,.5,-.7],planet:[pgPl(GXS.utopia.W,'swarga',{r:6400,p:[-14000,-3800,29000]}),pgPl(GXS.utopia.W,'kirana',{r:650,p:[7800,2600,15500]})]})},
 {id:'proxima',n:'Planet Proxima b',ik:'✨',t:'Bintang Proxima',planet:1,des:'Dunia berpenghuni terdekat dari Matahari di cerita kita.',W:()=>pgLangit(EBSK.proxima,{L:[.5,.5,-.7],planet:[{j:'proxima',r:2000,p:[-200,-640,5800],atm:0x6fe0d0,ak:1.1,aw:1,tebal:1.05,putarT:.002}]})}];
const pgData=()=>RS.pg||(RS.pg={n:0,s:{}}),pgKini=(k=0)=>PGA[(Math.floor(Date.now()/12e5)+pgData().n+k)%PGA.length];

/* ---------- ras yang datang membantu ----------
   buat() -> K: {g, tick(dt,t), meriam[{x,y,z,a0,ry,rx,m}], isi 0..1, mesin, melaju} seperti klnBuat. Haluan = +z.
   ukuran setengah lebar, tinggi, panjang lambung; moncong titik keluar senjata andalan; sk = pembesaran model.
   andalan: {n nama, isi lama mengisi (dtk), jeda (dtk), rusak, r jari-jari ledakan, tembak(S, e)} */
const PGK=[
 {id:'luna',n:'Luna Raya',ras:'manusia dan robot Bulan',kapal:'Sabit Perak',ik:'🌙',si:'luna',c1:0xbfe4ff,c2:0x3f6bff,ukuran:[74,46,262],pos:[1150,150,700],buat:()=>klnBuat(),sk:KLN.sk,moncong:KLN.moncong,jauh:()=>klnJauhG(),regu:()=>pgFilmRegu,peluru:0xaee4ff,
  andalan:{n:'Tombak Purnama',ik:'🌕',isi:2.7,jeda:24,rusak:3400,r:420,tembak:(S,e)=>pgTombak(S,e)},
  ucap:{datang:'Sabit Perak tiba! Manusia dan robot dari Bulan siap bertempur bersama Nusantara!',andalan:'Isi peluncur bulan! <b>TOMBAK PURNAMA</b>, siap… tembak!',lagi:'<b>Tombak Purnama</b> terisi lagi. Lepaskan!',menang:'Bulan dan Bumi memang satu keluarga. Sampai jumpa di medan berikutnya!'}}];
const PG={on:false,A:null,F:null,jaga:null,S:[],L:[],i:-1,s:null,t:0,film:null,T:[],P:[],R:[],gr:1000,mulaiL:0};
const _pg=[...Array(10)].map(()=>new THREE.Vector3()),_pgq=new THREE.Quaternion(),_pgo=new THREE.Object3D(),pgLembut=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};

/* ---------- portal bersama: semua kapal induk datang lewat sini ----------
   Cakramnya buram dan menulis kedalaman, jadi bagian kapal yang belum keluar tersembunyi selama kamera berada di depan portal. */
const pgPortalM=()=>{const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{t:{value:0},o:{value:0},a:{value:new THREE.Color()},b:{value:new THREE.Color()}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:EB_DERAU+`uniform float t,o;uniform vec3 a,b;varying vec2 q;void main(){float r=length(q),w=atan(q.y,q.x);float e=.93+.035*(n3(vec3(cos(w)*3.,sin(w)*3.,t*1.6))-.5)*2.;if(r>e)discard;
 float s=w+3.2/(r+.18)*.35-t*.9;vec3 p=vec3(cos(s)*r*3.,sin(s)*r*3.,t*.35-r*2.);float n=fb3(p*1.3),m=fb3(p*3.1+4.);float al=pow(smoothstep(.35,.8,n*.7+m*.4),2.);
 vec3 k=mix(b*.10,b*.75,al);k=mix(k,a,pow(smoothstep(.55,.95,n*.55+m*.6),2.)*.9);k+=a*exp(-r*r*7.)*(.55+.25*sin(t*3.));float br=pow(h3(floor(p*22.)),60.);k+=vec3(1.)*br*.8*(1.-r);
 float tp=smoothstep(e-.13,e,r);k=mix(k,mix(a,vec3(1.),.35)*1.05,pow(tp,2.2));gl_FragColor=vec4(k*o,1.);}`});m.toneMapped=false;return m};
const pgHaloM=()=>{const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},o:{value:0},a:{value:new THREE.Color()},b:{value:new THREE.Color()}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:EB_DERAU+`uniform float t,o;uniform vec3 a,b;varying vec2 q;void main(){float r=length(q),w=atan(q.y,q.x);if(r>2.||r<.86)discard;float n=fb3(vec3(cos(w)*2.6,sin(w)*2.6,r*2.4-t*1.1));float g=exp(-(r-.93)*5.2)*(.55+.9*n)+exp(-abs(r-.95)*40.)*.7;float li=pow(n3(vec3(cos(w)*9.,sin(w)*9.,t*2.2)),5.)*exp(-(r-.93)*3.)*3.;g*=smoothstep(2.,1.3,r);gl_FragColor=vec4((mix(b,a,g*.7)*g+a*li)*o,1.);}`});m.toneMapped=false;return m};
const pgCincinG=()=>gget('pgCincin',()=>{const R=new Rakit(),c=BGC;for(let i=0;i<24;i++){const a=i*Math.PI/12,u=i%2===0;R.di([Math.cos(a)*1.045,Math.sin(a)*1.045,0],[0,0,a],1,q=>{q.ta(krKotak(u?.075:.045,.2,u?.12:.08),u?c.l:c.d);if(u){q.ta(krKotak(.03,.12,.14),c.f,[-.03,0,0],[0,0,0],1,{g:1});q.ta(krKotak(.05,.07,.16),c.w,[.045,0,0])}})}return R.jadi()});
function pgPortal(p,q,R,c1,c2){let P=PG.P.find(o=>!o.on);if(!P){const g=new THREE.Group(),m=new THREE.Mesh(gget('pgCakram',()=>new THREE.CircleGeometry(1,GFX.r?48:96)),pgPortalM()),h=new THREE.Mesh(gget('pgHalo',()=>new THREE.PlaneGeometry(4,4)),pgHaloM()),r=new THREE.Mesh(pgCincinG(),ebKapalM());h.renderOrder=8;h.position.z=.012;[m,h,r].forEach(o=>o.frustumCulled=false);g.add(m,h,r);EBS.add(g);P={g,m,h,r};PG.P.push(P)}
 Object.assign(P,{on:1,t:0,tutup:0,R,p:P.g.position.copy(p),c:c1});P.g.quaternion.copy(q);P.g.visible=true;[P.m,P.h].forEach(o=>{o.material.uniforms.a.value.setHex(c1);o.material.uniforms.b.value.setHex(c2)});bunyi('sihir',{v:.9,r:.55});bunyi('nyala',{v:.7,r:.7});return P}
const pgPortalTutup=P=>{if(P&&P.on&&!P.tutup){P.tutup=.001;bunyi('lenyap',{v:.7,r:.8})}};
function pgPortalTick(dt){for(const P of PG.P){if(!P.on)continue;P.t+=dt;if(P.tutup)P.tutup+=dt;const b=pgLembut(P.t/1.1),e=P.tutup?1-pgLembut(P.tutup/.9):1,s=P.R*Math.max(.001,b*e)*(1+.06*Math.sin(Math.min(1,P.t/1.4)*Math.PI));P.g.scale.set(s,s,P.R*Math.max(.02,b*e));P.r.rotation.z=P.t*.16;const u=P.t>1.2?1:.6+P.t*.6+Math.max(0,1-P.t*2)*2;[P.m,P.h].forEach(o=>{o.material.uniforms.t.value=EB.t;o.material.uniforms.o.value=u*e});
  if(ebHalus&&Math.random()<dt*46){const a=Math.random()*6.283,v=_pg[0].set(Math.cos(a)*s,Math.sin(a)*s,0).applyQuaternion(P.g.quaternion),w=_pg[1].set(-Math.sin(a)*P.R*.5,Math.cos(a)*P.R*.5,P.R*(.1+Math.random()*.5)).applyQuaternion(P.g.quaternion);ebFx(P.p.x+v.x,P.p.y+v.y,P.p.z+v.z,{v:[w.x,w.y,w.z],t:.9+Math.random()*.6,s:P.R*.05,s1:P.R*.012,c:0xffffff,c1:P.c,a:1.1,k:2,d:.5})}
  if(P.tutup>.95){P.on=0;P.g.visible=false}}}

/* ---------- yang dijaga: benteng atau planet berperisai ---------- */
const pgKubahM=()=>{const m=EBMS.userData.s.material.clone();m.uniforms.h={value:Array.from({length:6},()=>new THREE.Vector4(0,0,0,-9))};m.fragmentShader=m.fragmentShader.replace('q*vec3(8.,8.,14.)','q*vec3(15.,15.,15.)').replace('+.06)*o','+.012)*o').replace('d*d*60.','d*d*160.').replace('smoothstep(.12,0.','smoothstep(.05,0.');m.toneMapped=false;return m};
function pgJagaBuat(A){const planet=A.planet?EB.sek.P[0]:null,C=planet?planet.position:PG_C,r=planet?planet.userData.o.r*1.05:345,g=new THREE.Group();g.position.copy(C);const k=new THREE.Mesh(gget('pgKubah',()=>new THREE.SphereGeometry(1,GFX.r?40:72,GFX.r?20:36)),PG.km||(PG.km=pgKubahM()));k.scale.setScalar(r);k.renderOrder=8;g.add(k);PG.km.uniforms.h.value.forEach(h=>h.w=-9);
 if(!planet){if(!PG.F)PG.F=bgtBuat();PG.F.g.position.set(0,0,0);g.add(PG.F.g)}EBS.add(g);
 const J={p:g.position,g,r,hp:planet?1400:1000,hm:planet?1400:1000,nama:A.n,kubah:k,kena_:0,i:0,mati:0};
 J.luka=(n,v)=>{if(J.mati||PG.film||PG.usai)return;J.hp-=n*(EB.mudah?.7:1)*PG_KB;J.kena_=.5;if(v){const h=PG.km.uniforms.h.value[J.i++%6];_pg[2].copy(v).sub(J.p).normalize();h.set(_pg[2].x,_pg[2].y,_pg[2].z,EB.t);if(ebHalus)ebFx(v.x,v.y,v.z,{t:.4,s:20,s1:60,c:0xd8f4ff,c1:0x3f9dff,a:1})}
  const u=J.hp/J.hm;if(u<.5&&!J.w1){J.w1=1;ebPesan('bentengp',`Perisai <b>${J.nama}</b> tinggal separuh! Usir musuh yang menyerang kami!`,3.5,1)}if(u<.22&&!J.w2){J.w2=1;ebPesan('bentengp','Perisai hampir habis! Tolong kami!',3,1);bunyi('alarm',{v:.6})}
  if(J.hp<=0){J.hp=0;J.mati=1;for(let i=0;i<7;i++)setTimeout(()=>EB.on&&ebLedak(J.p.x+serak(r*.7),J.p.y+serak(r*.4),J.p.z-r*.7+serak(60),60),i*160);ebGagal(`Perisai <b>${J.nama}</b> runtuh. Semua orang sempat berlindung di kapsul penyelamat, dan mereka menunggu kita mencoba lagi.`)}};
 J.pulih=n=>{J.hp=Math.min(J.hm,J.hp+J.hm*n);if(J.hp>J.hm*.55)J.w1=J.w2=0};EB.jaga=PG.jaga=J}
const PG_KB=.42;// berapa bagian tembakan musuh yang melukai benteng
function pgJagaTick(dt){const J=PG.jaga;if(!J)return;J.kena_=Math.max(0,J.kena_-dt);const u=PG.km.uniforms;u.t.value=EB.t;u.o.value+=((J.mati?0:PG.A.planet?.2+J.kena_*.2:.35+J.kena_*1.1)-u.o.value)*Math.min(1,dt*5);J.kubah.visible=!J.mati;const F=PG.F;if(PG.A.planet||!F)return;F.garap(3);F.jarak(EBK.position);{const b=F.g.children[0],G=F.G_||(F.G_=[b.geometry,ringkas(b.geometry,GFX.r?4.5:2.6)]);b.geometry=G[J.p.distanceTo(EBK.position)<(GFX.g?1500:1000)?0:1]}
 F.meriam.forEach((q,i)=>{const o=_pg[0].set(q.x,q.y+6,q.z).add(J.p);if((q.cr=(q.cr||0)-dt)<=0||q.e&&q.e.mati){q.cr=.7;q.e=pgDekat(o,1500)}let ry=q.a0,rx=-.12;if(q.e){_pg[1].copy(q.e.p).sub(o);ry=Math.atan2(_pg[1].x,_pg[1].z);rx=-Math.atan2(_pg[1].y,Math.hypot(_pg[1].x,_pg[1].z))}q.ry+=beda(ry,q.ry)*Math.min(1,dt*3);q.rx+=(Math.max(-1.2,Math.min(.25,rx))-q.rx)*Math.min(1,dt*4);q.cd-=dt;
  if(q.e&&q.cd<=0&&!PG.film&&Math.abs(beda(ry,q.ry))<.2){q.cd=1.5+Math.random()*.8;q.m=1.5;const d=ebBidik(o,q.e,1100).clone().sub(o).normalize();ebPel(o.addScaledVector(d,34),{d,v:1100,c:0xffe08a,w:2.6,l:46,T:1.7,kawan:1,rusak:12})}});F.tick(dt,EB.t)}
// musuh terdekat dari titik o; besar=1 hanya yang besar. Yang berperisai tidak dihitung
function pgDekat(o,maks,besar){let b=null,bs=maks*maks;for(const e of EB.M){if(e.mati||e.kubah&&e.kubah.visible||e.kebal>0||besar&&!e.J.besar&&!e.J.ikut||e.j==='torpedo'&&besar)continue;const d=e.p.distanceToSquared(o);if(d<bs){bs=d;b=e}}return b}

/* ---------- kapal ras: siap siaga di dekat benteng, turet menembak sendiri, senjata andalan berkala ---------- */
function pgSekutuBuat(D){let S=PG['k_'+D.id];if(!S){const K=D.buat();S=PG['k_'+D.id]={D,K,p:new THREE.Vector3(),q:new THREE.Quaternion(),q0:new THREE.Quaternion(),G:[K.badan&&K.badan.geometry,K.badan&&D.jauh?D.jauh():null],r:200}}
 Object.assign(S,{hp:1000,hm:1000,mati:0,v:0,acd:6,isi:0,ae:null,tiba:0,kena_:0,melaju:0,mesin:1});
 S.luka=(n,v)=>{if(PG.film||PG.usai)return;S.hp=Math.max(150,S.hp-n*.5);S.kena_=.4;if(v)ebFx(v.x,v.y,v.z,{t:.35,s:18,s1:44,c:0xe8f6ff,c1:S.D.c2,a:1})};
 S.kena=(q,v)=>{const l=_pg[8].copy(v).sub(S.p);if(l.lengthSq()>9e4)return false;l.applyQuaternion(_pgq.copy(S.q).invert());const[a,b,c]=D.ukuran;if((l.x/(a+22))**2+(l.y/(b+22))**2+(l.z/(c+26))**2>1)return false;S.luka(q.rusak,v);return true};
 EBS.add(S.K.g);S.K.g.visible=true;return S}
// titik lokal model ke dunia
const pgTitik=(S,a,o)=>{const k=S.D.sk||[1,1,1];return o.set(a[0]*k[0],a[1]*k[1],a[2]*k[2]).applyQuaternion(S.q).add(S.p)};
function pgSekutuGambar(S,dt){const K=S.K;K.g.position.copy(S.p);K.g.quaternion.copy(S.q);K.isi=S.isi;K.mesin=S.mesin;K.melaju=S.melaju;const d=S.p.distanceTo(EBK.position);if(S.G[1])K.badan.geometry=S.G[d<(GFX.g?900:520)?0:1];if(K.garap&&d<1400)K.garap(PG.film?7:3);if(K.jarak)K.jarak(EBK.position);K.tick(dt,EB.t)}
function pgSekutuTick(S,dt){S.kena_=Math.max(0,S.kena_-dt);if(!S.tiba){pgSekutuGambar(S,dt);return}
 // mengawal di sisi Nusantara (kapal ras bergantian kanan dan kiri), haluan ke arah musuh besar; kalau Nusantara terlalu jauh, kembali ke tempat jaganya
 if(!PG.film){S.hp=Math.min(S.hm,S.hp+dt*6);const J=PG.jaga,w=EB.t*.05+S.fase,k=PG.S.indexOf(S),ke=_pg[0];if(EB.p.distanceTo(J.p)<J.r+4200)ke.set((k%2?-1:1)*(410+(k>>1)*330),40,600-(k>>1)*160).applyQuaternion(EB.q).add(EB.p);else ke.copy(S.jaga);ke.add(_pg[1].set(Math.sin(w)*60,Math.sin(w*1.7)*30,Math.cos(w)*60));
  const jauh=(c,r)=>{const v=_pg[1].copy(ke).sub(c),l=v.length()||1;if(l<r)ke.copy(c).addScaledVector(v,r/l)};jauh(J.p,J.r+230);
  const d=ke.distanceTo(S.p);S.v+=(Math.min(210,d*.3)-S.v)*Math.min(1,dt*.6);S.p.addScaledVector(_pg[2].copy(ke).sub(S.p).normalize(),S.v*dt);
  for(const[c,r]of[[EB.p,330],[J.p,J.r+190]]){const v=_pg[2].copy(S.p).sub(c),l=v.length()||1;if(l<r)S.p.addScaledVector(v,(r-l)/l*Math.min(1,dt*2))}
  const e=S.ae||pgDekat(S.p,5200,1)||pgDekat(S.p,2600);_pgo.position.copy(S.p);_pgo.up.set(0,1,0);if(e){_pg[3].copy(e.p);_pg[3].y=S.p.y+(e.p.y-S.p.y)*.8}else _pg[3].copy(S.p).add(_pg[4].set(0,0,1000));_pgo.lookAt(_pg[3]);S.q.rotateTowards(_pgo.quaternion,dt*(S.ae?.34:.12));S.mesin=.6+S.v/60;S.melaju=S.v/140}
 // turet
 const maju=_pgq.copy(S.q).invert();S.K.meriam.forEach((q,i)=>{const o=pgTitik(S,[q.x,q.y+3,q.z],_pg[5]);if((q.cr=(q.cr??i*.1)-dt)<=0||q.e&&q.e.mati){q.cr=.6+Math.random()*.3;q.e=pgDekat(o,1900)}let ry=q.a0,rx=-.1;if(q.e){_pg[6].copy(q.e.p).sub(o).applyQuaternion(maju);ry=Math.atan2(_pg[6].x,_pg[6].z);rx=-Math.atan2(_pg[6].y,Math.hypot(_pg[6].x,_pg[6].z))}q.ry+=beda(ry,q.ry)*Math.min(1,dt*2.6);q.rx+=(Math.max(-1.2,Math.min(.22,rx))-q.rx)*Math.min(1,dt*4);q.cd-=dt;
  if(q.e&&q.cd<=0&&!PG.film&&Math.abs(beda(ry,q.ry))<.16){q.cd=1.2+Math.random()*.7;q.m=1.6;const d=ebBidik(o,q.e,1250).clone().sub(o).normalize();o.addScaledVector(d,15);[-1,1].forEach(s=>ebPel(_pg[7].copy(o).add(_pg[6].set(d.z,0,-d.x).multiplyScalar(s*1.4)),{d,v:1250,c:S.D.peluru,w:2,l:40,T:1.7,kawan:1,rusak:7}));ebFx(o.x,o.y,o.z,{t:.12,s:16,s1:6,c:0xffffff,c1:S.D.peluru,a:1.1});if(i%4===0&&S.p.distanceTo(EBK.position)<1800)bunyi('meriam',{v:.12,r:1.1,acak:.12})}});
 // senjata andalan
 const A=S.D.andalan;if(!PG.film){if(S.ae){if(S.ae.mati){S.ae=pgDekat(S.p,5200,1);if(!S.ae){S.isi=Math.max(0,S.isi-dt);if(S.isi<=0)S.ae=null}}else{const k=_pg[0].copy(S.ae.p).sub(S.p).normalize().dot(_pg[1].set(0,0,1).applyQuaternion(S.q));if(k>.9||S.isi>0)S.isi=Math.min(1,S.isi+dt/A.isi);if(S.isi>=1&&k>.96){A.tembak(S,S.ae);S.isi=0;S.ae=null;S.acd=A.jeda*(.85+Math.random()*.3)}}}
  else if((S.acd-=dt)<=0){const e=pgDekat(S.p,5200,1);if(e){S.ae=e;S.isi=.001;ebPesan(S.D.si,S.D.ucap.lagi,2.6);bunyi('isi',{v:.5,r:.6})}else S.acd=3}}
 if(S.isi>0&&ebHalus&&Math.random()<dt*(20+S.isi*50))pgIsiFx(S);pgSekutuGambar(S,dt)}
// cahaya yang tersedot ke moncong selama mengisi
function pgIsiFx(S){const m=pgTitik(S,S.D.moncong,_pg[7]),a=_pg[6].set(serak(1),serak(1),serak(1)).normalize(),R=60+Math.random()*50;ebFx(m.x+a.x*R,m.y+a.y*R,m.z+a.z*R,{v:[-a.x*R*1.9,-a.y*R*1.9,-a.z*R*1.9],t:.5,s:7,s1:2,c:0xffffff,c1:S.D.c1,a:1,k:2,d:0})}

/* ---------- TOMBAK PURNAMA: bulan perak kecil yang diluncurkan hampir secepat kilat ---------- */
const pgBolaM=kiSekali(()=>{const m=new THREE.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:'varying vec3 q,n,w;void main(){q=position;n=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);w=-v.xyz;gl_Position=projectionMatrix*v;}',fragmentShader:EB_DERAU+'uniform float t;varying vec3 q,n,w;void main(){float f=pow(1.-max(dot(normalize(n),normalize(w)),0.),1.6);vec2 c=kawah(q*3.2);float k=.62+.3*fb3(q*4.);k*=mix(1.,.7,smoothstep(.95,.6,c.x));gl_FragColor=vec4(mix(vec3(.80,.90,1.)*k*1.35,vec3(.55,.80,1.)*1.6,f),1.);}'});m.toneMapped=false;return m});
function pgTombak(S,e){const a=pgTitik(S,S.D.moncong,new THREE.Vector3()),g=new THREE.Group(),b=new THREE.Mesh(gget('pgBola',()=>new THREE.IcosahedronGeometry(1,GFX.r?2:4)),pgBolaM()),h=ebPijar(0x9fd4ff);b.scale.setScalar(15);h.scale.setScalar(190);g.add(b,h);g.position.copy(a);EBS.add(g);const d=e.p.clone().sub(a).normalize();
 PG.T.push({p:a.clone(),a,d,e,S,g,b,h,t:0,v:2300});bunyi('surya',{v:.9,r:1.25});bunyi('induk',{v:.5,r:1.7});ebLampu(a,S.D.c1,260,.5);ebFx(a.x,a.y,a.z,{t:.32,s:70,s1:170,c:0xffffff,c1:S.D.c2,a:.8});for(let i=0;i<3;i++)ebFx(a.x+d.x*i*46,a.y+d.y*i*46,a.z+d.z*i*46,{t:.5+i*.16,s:30+i*16,s1:170-i*26,c:0xffffff,c1:S.D.c2,a:.7,k:1,d:0});S.p.addScaledVector(d,-6)}
function pgTombakTick(dt){PG.T=PG.T.filter(q=>{q.t+=dt;const e=q.e;pgBolaM().uniforms.t.value=EB.t;if(!e.mati)q.d.copy(e.p).sub(q.p).normalize();const s=q.v*dt,d=e.mati?1e9:q.p.distanceTo(e.p)-e.r*.55;q.b.rotation.x+=dt*5;q.b.rotation.y+=dt*3;
  const n=ebHalus?5:2;for(let i=0;i<n;i++){const u=i/n*s;ebFx(q.p.x+q.d.x*u,q.p.y+q.d.y*u,q.p.z+q.d.z*u,{t:.55,s:58,s1:6,c:0xe8f6ff,c1:0x3a7dff,a:.55})}if(Math.random()<.6)ebFx(q.p.x,q.p.y,q.p.z,{t:.6,s:30,s1:130,c:0xffffff,c1:0x6fb4ff,a:.6,k:1,d:0});
  if(d<=s){const v=q.p.clone().addScaledVector(q.d,Math.max(0,d));pgPurnama(v,e);const A=q.S.D.andalan;ebLuka(e,A.rusak/EB.kuat,v);for(const m of[...EB.M])if(m!==e&&!m.mati&&m.p.distanceTo(v)<A.r+m.r)ebLuka(m,A.rusak*.3/EB.kuat,m.p);EBS.remove(q.g);q.h.material.dispose();return false}
  q.p.addScaledVector(q.d,s);q.g.position.copy(q.p);if(q.t>4){EBS.remove(q.g);q.h.material.dispose();return false}return true})}
// ledakan berbentuk bulan purnama, lalu pecah menjadi sabit-sabit cahaya
function pgPurnama(v,e){const R=Math.max(130,Math.min(260,(e?e.r:90)*1.5));ebLedak(v.x,v.y,v.z,R*.55,0x7fc0ff,{asap:0x2c3a52,pecah:12});ebFx(v.x,v.y,v.z,{t:1.5,s:R*.8,s1:R*2.5,c:0xffffff,c1:0xaed8ff,a:1.5});for(let i=0;i<3;i++)ebFx(v.x,v.y,v.z,{t:1+i*.35,s:R*.4,s1:R*(3.4+i*1.7),c:0xffffff,c1:i%2?0x3a7dff:0xbfe4ff,a:1.2-i*.2,k:1,d:0});
 for(let i=0;i<(ebHalus?34:12);i++){const a=_pg[9].set(serak(1),serak(1),serak(1)).normalize().multiplyScalar(R*(2+Math.random()*3));ebFx(v.x,v.y,v.z,{v:[a.x,a.y,a.z],t:.8+Math.random()*.7,s:R*.24,s1:R*.05,c:0xffffff,c1:0x8fc4ff,a:1.2,k:2,d:.45})}ebLampu(v,0xbfe0ff,900,1.1);bunyi('ledak',{v:1,r:.55});bunyi('petir',{v:.4,r:.7})}
