/* =====================================================================
   PERANG GERHANA, bagian A — dua belas ras melawan Kala Rahu: medan, cahaya gerhana, armada, dan Pasukan Gerhana.
     Memakai mesin Pertempuran Galaksi (PG, langkah, film, portal, perisai planet). Rancangan: docs/perang-kala-rahu.md
     GRS   medan perang (planet yang dikepung). GRR dua belas ras: urutan nada, kapal, rombongan, dan jurusnya di perang ini
     GR    keadaan: K model Kala Rahu, kp letaknya, gelap 0..1, S kapal ras yang sudah tiba, U Ular Gerhana, jet = sedang di dalam mulutnya
     Kapal ras di sini digambar sebagai satu benda beku tiga tingkat rincian (grBentuk), supaya dua belas kapal tetap ringan.
   Bagian B: babak 1 sampai 3 dan jurus tiap ras. Bagian C: di dalam mulut, Serangan 12 Nada, fajar, dan pintu masuk.
   ===================================================================== */
const grLangit=(a,j,o={})=>pgLangit(a,Object.assign({L:[.10,.17,1],ms:15000,planet:[Object.assign({r:1700,p:[-2500,-1250,3300]},j)]},o));
const GRS=[
 {id:'g-bumi',n:'Planet Bumi',ik:'🌏',t:'Orbit Bumi',des:'Rumah kita. Siang di Bumi tiba-tiba menjadi malam.',W:()=>grLangit(EBSK.bumi,{j:'bumi',atm:0x5aa8ff,ak:1.3,aw:1,tebal:1.05,putarT:.002})},
 {id:'g-lumora',n:'Planet Lumora',ik:'🪼',t:'Bintang Lazuardi',des:'Lautan bercahaya bangsa Lumora mulai padam.',W:()=>grLangit(GXS.lumora.W,pgPl(GXS.lumora.W,'lumora',{r:1700,p:[-2500,-1250,3300]}))},
 {id:'g-mars',n:'Planet Mars',ik:'🔴',t:'Orbit Mars',des:'Gua-gua bangsa Abrit kehilangan cahaya paginya.',W:()=>grLangit(EBSK.mars,{j:'mars',atm:0xe0905a,ak:.75,aw:1,tebal:1.04})},
 {id:'g-europa',n:'Bulan Europa',ik:'🧊',t:'Orbit Jupiter',des:'Tanpa matahari, es Europa makin tebal dan bangsa Pendar terkurung.',W:()=>grLangit(EBSK.jupiter,{j:'europa',atm:0xcfe4ff,ak:.35})},
 {id:'g-proxima',n:'Planet Proxima b',ik:'✨',t:'Bintang Proxima',des:'Dunia berpenghuni terdekat, rumah bangsa Nox Fajar.',W:()=>grLangit(EBSK.proxima,{j:'proxima',atm:0x6fe0d0,ak:1.1,aw:1,tebal:1.05,putarT:.002},{L:[.10,.17,1]})}];
GRS.forEach(A=>{A.gr=1;A.planet=1});
const grData=()=>{const D=pgData();return D.gr||(D.gr={n:0,s:{}})},grKini=(k=0)=>GRS[(grData().n+k)%GRS.length];

/* ---------- dua belas ras: urutan = urutan gong dan nadanya ---------- */
const GRR=[
 {id:'tambra',n:'Tambra',a:'Merkurius',ik:'⚙️',r:2,j:'Palu Matahari'},
 {id:'alayang',n:'Alayang',a:'Venus',ik:'🎈',r:1,j:'Napas Seribu Lampion'},
 {id:'abrit',n:'Abrit',a:'Mars',ik:'🏮',r:2,j:'Pelita Gua Purba'},
 {id:'krikil',n:'Krikil',a:'Ceres',ik:'⚖️',r:1,j:'Timbangan Keadilan'},
 {id:'gemuruh',n:'Gemuruh',a:'Jupiter',ik:'🥁',r:3,j:'Dentum Badai Merah'},
 {id:'laras',n:'Laras',a:'Saturnus',ik:'🪐',r:3,j:'Gong Cincin Saturnus'},
 {id:'pendar',n:'Pendar',a:'Europa',ik:'💡',r:1,j:'Lentera Palung Europa'},
 {id:'laras',jg:1,n:'Laras Jingga',a:'Titan',ik:'🏮',r:3,j:'Lampion Kraken'},
 {id:'intara',n:'Intara',a:'Uranus',ik:'🦌',r:2,j:'Pertemuan Dua Musim'},
 {id:'tirta',n:'Tirta',a:'Triton',ik:'🐚',r:2,j:'Sangkakala Arus Balik'},
 {id:'halimun',n:'Halimun',a:'Pluto',ik:'🤍',r:1,j:'Pelukan Hati Pluto'},
 {id:'fajar',n:'Nox Fajar',a:'Proxima b',ik:'🌅',r:3,j:'Sinar Fajar Pertama'}];
const GRB=[null,
 {n:'Rombongan Penjaga',d:'Menahan perisai planet',id:['halimun','krikil','pendar','alayang'],di:[[-1050,620,1750],[-150,-560,2350],[-2250,1180,2350],[-3050,820,1380]],p:[[49,88,1150],[508,-82,1500],[-459,182,1500],[49,297,1900]],q:['halimun','Pluto memang jauh, tapi pelukan kami sampai ke sini. Perisai planet ini tidak akan padam!']},
 {n:'Rombongan Pembuka Jalan',d:'Memecah kepungan bayangan',id:['tambra','abrit','tirta','intara'],di:[[1350,210,2750],[2150,-420,3150],[250,980,3150],[1150,-820,2650]],p:[[738,33,1250],[1230,182,1600],[213,-143,1600],[738,330,2000]],q:['tambra','Mesin panas, palu siap! Bukakan jalan untuk teman-teman di belakang!']},
 {n:'Rombongan Penembus',d:'Membuka perisai Kala Rahu',id:['gemuruh','laras','fajar','luna'],di:[[2650,620,3900],[560,1260,4150],[1750,-900,4250],[-350,260,3900]],p:[[246,66,1500],[861,-110,1850],[-344,-88,1850],[295,308,2300]],q:['fajar','Bangsa kami pernah hidup dalam gelap seperti ini. Kami tahu di mana titik lemahnya.']}];
const GRKP=new THREE.Vector3(1000,380,7600);// letak Kala Rahu saat mengepung
const GR={on:false,K:null,kp:new THREE.Vector3(),kq:new THREE.Quaternion(),lihat:new THREE.Vector3(),gelap:0,gt:0,gv:1.2,S:[],U:null,J:[],jet:null,mata:[],mt:0,terang:0,nada:null,sb:0,topeng:0,b:{},surya:null,siap:0,rd:0,cah:null};
const _gr=[...Array(12)].map(()=>new THREE.Vector3()),_grq=new THREE.Quaternion(),_grq2=new THREE.Quaternion(),_grm=new THREE.Matrix4(),_grc=new THREE.Color(),_gro=new THREE.Object3D();
const grAda=id=>GR.S.find(S=>S.D.id===id&&S.tiba);

/* ---------- kapal ras sebagai satu benda ----------
   Kapal lengkap (ksBuat) dirakit sekali, semua bagiannya dilebur, lalu dibuat tiga tingkat rincian. */
const GRG={};
function grLebur(g){const R_=new Rakit(),v=new THREE.Vector3(),M=new THREE.Matrix4(),N=new THREE.Matrix3(),m2=new THREE.Matrix4();g.updateMatrixWorld(true);const P=R_.p,Q=R_.n,C=R_.c,G=R_.g,I=R_.i;
 g.traverse(m=>{if(!m.isMesh||!m.visible)return;const a=m.geometry.attributes;if(!a.aG||!a.color)return;const k=skalaW(a.color),n=m.isInstancedMesh?m.count:1,x=m.geometry.index;for(let q=0;q<n;q++){M.copy(m.matrixWorld);if(m.isInstancedMesh){m.getMatrixAt(q,m2);M.multiply(m2)}N.getNormalMatrix(M);const o=P.length/3;
  for(let i=0;i<a.position.count;i++){v.fromBufferAttribute(a.position,i).applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(a.normal,i).applyMatrix3(N).normalize();Q.push(v.x,v.y,v.z);C.push(a.color.getX(i)*k,a.color.getY(i)*k,a.color.getZ(i)*k);G.push(a.aG.getX(i))}for(let i=0,c=x?x.count:a.position.count;i<c;i++)I.push(o+(x?x.getX(i):i))}});return R_}
function grBentuk(id){if(GRG[id])return GRG[id];const S=KSR[id],ada=new Set(Object.keys(GC)),dk='ksdekM'+id,pd=S.padat,palsu=!GC[dk];if(palsu)GC[dk]=new THREE.MeshBasicMaterial();S.padat=S.padat||(()=>false);let K;try{K=ksBuat(id)}finally{S.padat=pd}
 const R_=grLebur(K.g);if(id!=='luna')R_.ta(ksDekG(S),S.dek||0x30343c);if(palsu){GC[dk].dispose();delete GC[dk]}const P=R_.jadi(),s=GFX.r?(HEMAT?[3.4,5.5,9]:[2.7,4.5,8]):GFX.g?[1,2.3,5]:[1.8,3,6];const G=s.map(q=>{const g=ringkas(P,q);g.computeBoundingSphere();return g});P.dispose();
 // HP: bentuk lengkap tidak disimpan
 if(GFX.r||HEMAT)Object.keys(GC).forEach(k=>{if(!ada.has(k)&&k.startsWith('ks')){const g=GC[k];if(g&&g.isBufferGeometry){g.dispose();delete GC[k]}}});
 return GRG[id]={G,mesin:(S.mesin||[[-9,8,-150,5],[9,8,-150,5]]).map(q=>q.slice())}}
const GRU=1.45,GRUL=[62,46,228];// pembesaran kapal ras dan setengah ukurannya
function grKapal(id){let S=GR['k_'+id];if(!S){const D0=PGK.find(d=>d.id===id),B_=grBentuk(id),g=new THREE.Group(),m=new THREE.Mesh(B_.G[1],ksM());m.scale.setScalar(GRU);m.castShadow=false;m.receiveShadow=false;g.add(m);
  const api=[];B_.mesin.slice(0,GFX.r?2:5).forEach(([x,y,z,q])=>{const s=ebPijar(KSR[id].p.e);s.position.set(x*GRU,y*GRU,(z-6)*GRU);s.material.opacity=.7;s.userData.q=q*GRU*3.3;g.add(s);api.push(s)});const mu=ebPijar(D0.c1);mu.position.set(D0.moncong[0]*GRU,D0.moncong[1]*GRU,D0.moncong[2]*GRU+8);mu.visible=false;g.add(mu);
  S=GR['k_'+id]={D:Object.assign({},D0,{sk:[GRU,GRU,GRU],ukuran:GRUL}),B:B_,g,m,api,mu,p:new THREE.Vector3(),q:new THREE.Quaternion(),jaga:new THREE.Vector3(),r:200,v:0,hp:1,hm:1}}
 Object.assign(S,{tiba:0,isi:0,kena_:0,acd:8,t0:Math.random()*9,mati:0,melaju:0,mesin:1,tc:0,e:null,cd:Math.random()*2,urus:0,di:null});S.luka=(n,v)=>{S.kena_=.4;if(v)ebFx(v.x,v.y,v.z,{t:.35,s:18,s1:44,c:0xe8f6ff,c1:S.D.c2,a:1})};
 S.kena=(q,v)=>{const l=_gr[11].copy(v).sub(S.p);if(!S.g.visible||l.lengthSq()>9e4)return false;l.applyQuaternion(_grq.copy(S.q).invert());const[a,b,c]=GRUL;if((l.x/(a+22))**2+(l.y/(b+22))**2+(l.z/(c+26))**2>1)return false;S.luka(q.rusak,v);return true};EBS.add(S.g);S.g.visible=true;return S}
function grGambar(S){S.g.position.copy(S.p);S.g.quaternion.copy(S.q);const d=S.p.distanceTo(EBK.position),n=GFX.g?760:GFX.r?420:560;S.m.geometry=S.B.G[d<n?0:d<n*(GFX.g?3.4:2.3)?1:2];const k=(.75+.25*S.mesin+S.melaju*1.5)*(1+.08*Math.sin(EB.t*31+S.t0));S.api.forEach(s=>s.scale.setScalar(s.userData.q*k));S.mu.visible=S.isi>.01;if(S.mu.visible)S.mu.scale.setScalar((26+S.isi*120)*(1+.08*Math.sin(EB.t*40)))}
// kapal yang bertugas di tempatnya: mengayun pelan, menghadap musuh, dan menembak
function grKapalTick(S,dt){S.kena_=Math.max(0,S.kena_-dt);if(!S.tiba||S.urus||!S.g.visible){grGambar(S);return}const w=EB.t*.09+S.t0,ke=_gr[0].copy(S.jaga).add(_gr[1].set(Math.sin(w)*70,Math.sin(w*1.7)*42,Math.cos(w*.8)*60));const d=ke.distanceTo(S.p);S.v+=(Math.min(260,d*.45)-S.v)*Math.min(1,dt*.8);if(d>1)S.p.addScaledVector(_gr[1].copy(ke).sub(S.p).normalize(),Math.min(d,S.v*dt));
 const e=S.e&&!S.e.mati?S.e:null;_gro.position.copy(S.p);_gro.up.set(0,1,0);_gr[2].copy(e?e.p:GR.kp);_gr[2].y=S.p.y+(_gr[2].y-S.p.y)*.7;_gro.lookAt(_gr[2]);S.q.rotateTowards(_gro.quaternion,dt*(S.isi>0?.5:.16));S.mesin=.6+S.v/90;S.melaju=S.v/260;
 if((S.tc-=dt)<=0){S.tc=.9+Math.random()*.5;S.e=pgDekat(S.p,2600)}if(!PG.film&&S.e&&!S.e.mati&&(S.cd-=dt)<=0){S.cd=(GFX.r?1.5:.75)+Math.random()*.5;const o=pgTitik(S,[(Math.random()<.5?-1:1)*(14+Math.random()*14),22,-60+Math.random()*150],_gr[3]),r=ebBidik(o,S.e,1250).clone().sub(o).normalize();[-1,1].forEach(s=>ebPel(_gr[4].copy(o).add(_gr[5].set(r.z,0,-r.x).multiplyScalar(s*1.6)),{d:r,v:1250,c:S.D.peluru,w:2,l:42,T:2,kawan:1,rusak:6}));ebFx(o.x,o.y,o.z,{t:.12,s:18,s1:6,c:0xffffff,c1:S.D.peluru,a:1.1})}
 if(S.isi>0&&ebHalus&&Math.random()<dt*40)pgIsiFx(S);grGambar(S)}

/* ---------- cahaya gerhana ----------
   gelap 0 = siang biasa, 1 = matahari sudah ditelan: tinggal cahaya bintang yang kebiruan dan bara di wajah Kala Rahu. */
const GRC={siang:new THREE.Vector3(),malam:new THREE.Vector3(-.52,.60,-.61).normalize(),w:new THREE.Color(0xa9bcff)};
{const f=ebPanggungTick;ebPanggungTick=function(dt){f(dt);if(!GR.on||!EB.pg||!EB.sek)return;GR.gelap+=Math.max(-dt/GR.gv,Math.min(dt/GR.gv,GR.gt-GR.gelap));const g=GR.jet?1:GR.gelap,W=EB.sek.W,u=EBMT.userData.a.material.uniforms;u.o.value*=Math.max(0,1-g*1.15);EBMT.visible=g<.86;
  EBD.intensity=(W.si??1.65)*(1-g)+(GR.jet?.5:.92)*g;EBD.color.setHex(W.sc).lerp(_grc.setHex(0xffffff),.45).lerp(GRC.w,g);EBH.intensity=(W.hi??.6)*(1.3-.62*g)*(PG.film?1.25:1);const p=PG.fokus||EB.p,L=_gr[6].copy(EB.sek.L).lerp(GRC.malam,Math.min(1,g*1.4)).normalize();if(GR.jet)L.set(.1,.75,.65).normalize();else if(GR.cah)L.copy(GR.cah);if(GR.cah){EBD.intensity*=1.5;EBH.intensity*=1.3}EBD.position.copy(p).addScaledVector(L,700);EBD.target.position.copy(p);
  // planet: sisi yang tadinya siang tinggal diterangi cahaya bintang dari arah kita
 EB.sek.P.forEach(P=>{const o=P.userData.o,U=P.userData.b.material.uniforms,A=P.userData.a&&P.userData.a.material.uniforms;_gr[6].copy(EB.sek.L).multiplyScalar(1-g).addScaledVector(GRC.malam,1.05*g);U.L.value.copy(_gr[6]);U.sc.value.setRGB(1-.45*g,1-.30*g,1+.25*g);U.ak.value=(o.ak??1)*(1-.8*g);if(A){A.L.value.copy(_gr[6]);A.k.value=(o.ak??1)*(1-.8*g)}});if(GR.rd>0){const q=1-.9*GR.rd;EBD.intensity*=q;EBH.intensity*=q}}}

/* ---------- Kala Rahu di medan ---------- */
function grKalaPasang(){let K=GR.K;if(!K)K=GR.K=krhBuat();EBS.add(K.g);K.g.visible=true;K.g.scale.setScalar(1);K.nada.fill(0);K.nyala.fill(0);Object.assign(K.sikap,{mulut:.22,mata:1,marah:.75,luka:0,telan:0});K.inti.visible=K.intiH.visible=true;K.tangan.forEach(T=>{T.diatur=0;T.g.visible=true;T.kepal=.25;T.g.scale.setScalar(1.35)});GR.kp.copy(GRKP);GR.gy=0;GR.lihat.set(0,0,0);GR.kala=1;grKalaGambar(0,1);return K}
function grKalaGambar(dt,langsung){const K=GR.K;if(!K||!K.g.visible)return;const t=EB.t;K.g.position.copy(GR.kp);if(!GR.kunciGerak){K.g.position.x+=Math.sin(t*.21)*46;K.g.position.y+=Math.sin(t*.33)*58}
 // menghadap pemain dengan berat, tidak pernah menoleh penuh
 const ke=_gr[7].copy(GR.lihat.lengthSq()?GR.lihat:EB.p);_gro.position.copy(K.g.position);_gro.up.set(0,1,0);_gr[8].copy(ke);_gr[8].y=K.g.position.y+(ke.y-K.g.position.y)*.55;_gro.lookAt(_gr[8]);langsung?K.g.quaternion.copy(_gro.quaternion):K.g.quaternion.rotateTowards(_gro.quaternion,dt*(GR.belok||.09));
 K.sikap.lihat.copy(ke).sub(K.g.position).applyQuaternion(_grq.copy(K.g.quaternion).invert()).normalize();if(K.sikap.lihat.z<.45){K.sikap.lihat.z=.45;K.sikap.lihat.normalize()}
 K.sikap.luka=Math.max(0,K.sikap.luka-dt*1.6);K.tick(dt||.016,t);K.jarak(EBK.position);K.g.updateMatrixWorld()}
// titik model Kala Rahu (satuan model) ke dunia
const grKt=(x,y,z,o)=>GR.K.g.localToWorld(o.set(x,y,z).multiplyScalar(GR.K.u));
const grRaung=(v=1)=>{bunyi('raung',{v:.9*v,r:.42,acak:.05});bunyi('induk',{v:.7*v,r:.5});GR.sb=Math.max(GR.sb,.9*v)};
// getaran kamera (setelah kamera selesai dihitung)
// portal diredupkan supaya tidak menyilaukan dalam gelap
{const f=pgPortalTick;pgPortalTick=function(dt){f(dt);if(GR.on)PG.P.forEach(P=>{if(P.on){P.m.material.uniforms.o.value*=.8;P.h.material.uniforms.o.value*=.5}})}}
{const f=ebKameraTick;ebKameraTick=function(dt){f(dt);if(!GR.on||GR.sb<=0)return;GR.sb=Math.max(0,GR.sb-dt*.9);const a=GR.sb*GR.sb*(EB.sinema?5:9),t=EB.t;EBK.position.x+=Math.sin(t*61)*a;EBK.position.y+=Math.sin(t*73+1)*a;EBK.rotation.z+=Math.sin(t*47)*.004*a}}

/* ---------- Pasukan Gerhana ---------- */
Object.assign(EBJ,{
 serpih:{n:'Serpih Malam',geo:()=>pgsSerpihG(),s:5,hp:40,r:26,v:215,belok:1.7,skor:10,mesin:[[0,0,-9,64]],tembak:{cd:2.4,n:2,v:620,dmg:8,c:0xff8a3a},gr:1,w:0xff7a2a},
 taring:{n:'Taring Terbang',geo:()=>GFX.r?pgsJauhG('taring',pgsTaringG,.2):pgsJauhG('taringd',pgsTaringG,.12),s:7.5,hp:420,r:52,v:95,belok:.6,skor:35,mesin:[[0,2,-12,120]],torpedo:{cd:6},gr:1,w:0xb050ff},
 topeng:{n:'Topeng Kala',geo:()=>GFX.r?pgsJauhG('topeng',pgsTopengG,.3):pgsTopengG(),s:17,hp:3600,bantu:.55,r:118,v:40,belok:.3,skor:220,besar:1,mesin:[[0,0,-60,330]],tembak:{cd:1.1,n:4,v:520,dmg:10,c:0xff5ad0},sinar:{cd:9,dps:95},gr:1,w:0x8a3ad0},
 ular:{n:'Ular Gerhana',geo:()=>GFX.r?pgsJauhG('ular',pgsUlarG,.3):pgsUlarG(),s:9,hp:1500,bantu:.5,r:62,v:0,belok:0,skor:260,besar:1,diam:1,mesin:[],gr:1,w:0xb060ff},
 permata:{n:'Permata tangan Kala Rahu',geo:()=>gget('grPermata',()=>{const R_=new Rakit();R_.ta(new THREE.OctahedronGeometry(1,1),0xffb04a,[0,0,0],[0,0,0],[1,1.15,.7],{g:1});R_.ta(TRS(1.12,.12,7,30),KRH.emas);return R_.jadi()}),s:88,hp:11000,bantu:.22,r:112,v:0,belok:0,skor:300,besar:1,diam:1,mesin:[[0,0,60,520]],gr:1,w:0xff9a3a},
 simpul:{n:'Simpul rantai',geo:()=>gget('grSimpul',()=>{const R_=new Rakit();R_.ta(new THREE.IcosahedronGeometry(1,1),0xd070ff,[0,0,0],[0,0,0],.72,{g:1});[[0,0,0],[1.57,0,0],[0,1.57,0]].forEach(r=>R_.ta(TRS(1.05,.17,7,26),KRH.emas,[0,0,0],r));for(let i=0;i<6;i++){const a=i*1.047;R_.ta(new THREE.ConeGeometry(.2,.9,6),KRH.emas2,[Math.cos(a)*1.35,Math.sin(a)*1.35,0],[0,0,a-Math.PI/2])}return R_.jadi()}),s:46,hp:1500,bantu:.3,r:58,v:0,belok:0,skor:200,besar:1,diam:1,mesin:[[0,0,0,190]],tembak:{cd:1.7,n:2,v:380,dmg:9,c:0xc060ff},gr:1,w:0xc060ff}});
{const f=ebMusuh;ebMusuh=function(j,p,o={}){const e=f(j,p,o),J=e.J;if(!J.gr){if(GR.on&&j==='torpedo')e.g.children.forEach(c=>c.isSprite&&c.material.color.setHex(0xa040ff));return e}e.g.material=pgsM();e.g.children.forEach(c=>{if(c.isSprite){c.material.color.setHex(J.w);c.material.opacity=j==='permata'?.4:.7}});
 if(j==='topeng'){const m=new THREE.Mesh(pgsMataTopengG(),new THREE.MeshBasicMaterial({color:0xff9af0}));m.material.toneMapped=false;e.g.add(m);e.mt=m;e.bk=0;e.bt=5+Math.random()*3;e.kebal=1}return e}}
// yang kalah berubah menjadi cahaya bintang dan naik pelan
{const f=ebMati;ebMati=function(e,diam){const x=e.J.gr&&!e.mati&&!diam;f(e,diam);if(!x)return;const r=e.r,n=(e.J.besar?26:7)*(ebHalus?1:.5)|0;for(let i=0;i<n;i++)ebFx(e.p.x+serak(r),e.p.y+serak(r),e.p.z+serak(r),{v:[serak(r*.5),r*(.3+Math.random()*.8),serak(r*.5)],t:1.6+Math.random()*1.8,s:e.J.besar?r*.16:r*.3,s1:2,c:0xffffff,c1:0xffe0a0,a:1.2,d:.2});if(GR.U&&GR.U.e===e)grUlarMati()}}
// saat titik lemahnya diterangi Pendar atau Nox Fajar, semua bayangan lebih mudah pecah
// J.bantu: seberapa mempan tembakan teman pada musuh ini, supaya musuh besar tetap dikalahkan pemain sendiri
{const f=ebLuka;ebLuka=function(e,n,v,q){if(GR.on&&e.J&&e.J.gr){if(GR.terang>0)n*=1.55;if(e.J.bantu&&(q?!q.aku:!GR.aku))n*=e.J.bantu}return f(e,n,v,q)}}
{const f=ebPel;ebPel=function(a,o){const q=f(a,o);if(q&&GR.aku)q.aku=1;return q}}
{const f=ebSenjataTick;ebSenjataTick=function(dt){GR.aku=1;try{f(dt)}finally{GR.aku=0}}}
{const f=ebSinarTick;ebSinarTick=function(dt){GR.aku=1;try{f(dt)}finally{GR.aku=0}}}
// topeng: matanya terbuka hanya saat menembak, dan hanya saat itu ia bisa dilukai
function grTopengTick(dt){for(const e of EB.M){if(e.j!=='topeng'||e.mati)continue;e.bt-=dt;if(e.pecah>0){e.pecah-=dt;e.kebal=0;e.mt.visible=true}else{if(e.bt<=0){e.bk=!e.bk;e.bt=e.bk?6.5:4.2;if(e.bk)bunyi('perisai',{v:.2,r:.6})}e.kebal=e.bk?0:1;e.mt.visible=!!e.bk}if(!e.bk&&!(e.pecah>0)){e.cd=Math.max(e.cd,.5);e.scd=Math.max(e.scd,1)}
  if(e.beku>0){e.beku-=dt;e.v=0;e.cd=Math.max(e.cd,.4);if(ebHalus&&Math.random()<dt*14)ebFx(e.p.x+serak(e.r),e.p.y+serak(e.r),e.p.z+serak(e.r),{t:1,s:14,s1:3,c:0xffffff,c1:0x8fd8ff,a:1})}else e.v=e.J.v;e.mt.material.color.setHex(0xff9af0).multiplyScalar(.75+.25*Math.sin(EB.t*9))}}

/* ---------- Ular Gerhana: melilit kapal induk dan meredupkan lampunya ---------- */
const GRUN=()=>GFX.r?20:34;
function grUlar(p,sasar){if(GR.U)return;const e=ebMusuh('ular',p,{grup:EB.li}),n=GRUN(),m=GR.um||(GR.um=(()=>{const q=new THREE.InstancedMesh(pgsRuasG(),pgsM(),GRUN());q.frustumCulled=false;q.castShadow=false;return q})());m.count=n;EBS.add(m);const s=(sasar||{}).r?sasar:null;GR.U={e,m,n,T:[],s,t:0,a:Math.random()*6,z:0,v:new THREE.Vector3(),beku:0};for(let i=0;i<n*5+8;i++)GR.U.T.push(new THREE.Vector3(...p).add(_gr[0].set(0,0,i*4)));bunyi('raung',{v:.5,r:.7});return e}
function grUlarMati(){const U=GR.U;if(!U)return;GR.U=null;EBS.remove(U.m);for(let i=0;i<U.n;i+=2){const p=U.T[Math.min(U.T.length-1,i*5)].clone();setTimeout(()=>{if(!EB.on||!EB.pg)return;ebFx(p.x,p.y,p.z,{t:.9,s:30,s1:150,c:0xffffff,c1:0xd0a0ff,a:1,k:1,d:0});for(let k=0;k<3;k++)ebFx(p.x,p.y,p.z,{v:[serak(60),30+Math.random()*60,serak(60)],t:1.8,s:26,s1:3,c:0xffffff,c1:0xffe0a0,a:1.1})},i*42)}}
function grUlarTick(dt){const U=GR.U;if(!U)return;const e=U.e;if(e.mati){grUlarMati();return}U.t+=dt;if(U.beku>0)U.beku-=dt;const lj=U.beku>0?.08:1;U.a+=dt*.95*lj;
 // sasaran: Nusantara, satu kapal ras, atau matahari di dalam rongga (s.kunci)
 const s=U.s,c=s?s.p:EB.p,q=s?s.q||_grq2.set(0,0,0,1):EB.qv,r=s&&s.lilit||150,pj=s&&s.panjang||170,w=pgLembut((U.t-1.5)/5);const o=_gr[0].set(Math.cos(U.a)*r,Math.sin(U.a)*r*.8+14,Math.sin(U.a*.21)*pj).applyQuaternion(q).add(c);
 const v=_gr[1].copy(o).sub(e.p),d=v.length()||1,L=Math.min(d,(w<1?360+U.t*60:Math.max(260,EB.v*1.35+d*1.4))*dt*lj);const lama=_gr[2].copy(e.p);e.p.addScaledVector(v,L/d);const g=_gr[3].copy(e.p).sub(lama);if(g.lengthSq()>.01){_gro.position.copy(e.p);_gro.up.set(0,1,0);_gro.lookAt(_gr[4].copy(e.p).add(g));e.q.rotateTowards(_gro.quaternion,dt*4)}e.g.position.copy(e.p);e.g.quaternion.copy(e.q);
 // ekor mengikuti jejak kepala; saat melilit, jejak ikut bergerak bersama kapal
 if(w>=1&&d<r*2.5){const k=_gr[5].copy(c).sub(U.c||(U.c=c.clone()));if(k.lengthSq()<1e6)U.T.forEach(t=>t.add(k))}(U.c||(U.c=new THREE.Vector3())).copy(c);
 const jr=e.J.s*2.9/5;while(U.T[0].distanceTo(e.p)>jr){const a=U.T.pop();a.copy(U.T[0]).addScaledVector(_gr[4].copy(e.p).sub(U.T[0]).normalize(),jr);U.T.unshift(a)}
 for(let i=0;i<U.n;i++){const a=U.T[i*5+3],b=U.T[i*5+1],k=i/U.n;_gro.position.copy(a);_gro.up.set(0,1,0);_gro.lookAt(b);_gro.scale.setScalar(e.J.s*(1.02-.0*k)*(1-Math.pow(k,2.2)*.88)*(1+.05*Math.sin(EB.t*5-i*.7)));_gro.updateMatrix();U.m.setMatrixAt(i,_gro.matrix)}_gro.scale.setScalar(1);U.m.instanceMatrix.needsUpdate=true;
 if(w>=1&&U.beku<=0&&!PG.film){if(!s){if(!U.kt){U.kt=1;ebPesan('ai','🐍 <b>Ular Gerhana</b> melilit kapal kita dan meredupkan lampu! Tembak kepalanya!',3.4,1)}if(EB.perisai<=0){EB.lambung=Math.max(EB.lmax*.12,EB.lambung-dt*13);EB.energi=Math.max(0,EB.energi-dt*.16)}}else if(s.luka&&Math.random()<dt*3)s.luka(1,null)}}
// lampu Nusantara meredup selama dililit
{const f=ebKemudiTick;ebKemudiTick=function(dt){f(dt);if(GR.on&&GR.U&&!GR.U.s&&GR.U.t>6.5)EB.mesin*=.45+.2*Math.sin(EB.t*13)}}

/* ---------- memunculkan pasukan: keluar dari sobekan gelap di sekitar Kala Rahu atau planet ---------- */
function grMuncul(j,n,ke,dari){const J=PG.jaga,B_=EBJ[j].besar;for(let i=0;i<n;i++){const p=_gr[0];if(dari==='mulut')grKt(serak(3),-4+serak(1.5),12,p);else{const a=-Math.PI/2+serak(1.25),R_=J.r+(B_?1900:1500)+Math.random()*500;p.set(J.p.x-Math.sin(a)*R_,J.p.y+(.2+Math.random()*.45)*R_,J.p.z+Math.cos(a)*R_*.7-300)}
  const P=p.toArray(),e=ebMusuh(j,P,{grup:EB.li,ke:ke==='kita'?null:ke==='planet'?J:Math.random()<.55?J:null,hp:(B_?.9:1)*(1+Math.min(8,grData().n)*.05)}),r=EBJ[j].r;ebFx(...P,{t:.8,s:r*2,s1:r*9,c:0xffffff,c1:EBJ[j].w,a:1});ebFx(...P,{t:1.1,s:r,s1:r*13,c:EBJ[j].w,c1:0x301060,a:.9,k:1,d:0});ebFx(...P,{t:1.6,s:r*3,s1:r*8,c:0x0c0814,c1:0x05030a,a:.8},true);if(dari==='mulut')e.st='lewat'}}
Object.assign(window,{__gr:{GR,GRS,GRR,GRB,grBentuk,grKapal,grUlar,grMuncul,GRG}});
