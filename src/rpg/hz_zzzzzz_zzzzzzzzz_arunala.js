/* =====================================================================
   PERMAINAN ARUNALA v2.69 — jalan masuk, perahu, gamelan, dan empat kegiatan:
     tala   : menirukan urutan nada lima pilar      panah : memanah balok es (ketuk layar)
     luncur : papan luncur di antara cincin         konser: Malam Orkestra (tontonan)
   Tidak ada yang bisa kalah. Selama kegiatan AGM.on, badan memakai kelas agm.
   Orang dan ceritanya: h_zzzz_arunala.js.
   ===================================================================== */
const AGM={on:'',rm:null/* kegiatan rumah planet lain, lihat ..._v_rumah.js */,t:0,s:0,f:0,P:null,d:null};

/* ---------- gamelan: bunyi dibuat sekali, lalu dipakai pada semua nada ---------- */
const PELOG=[0,120,270,540,670,785,950],SLEND=[0,240,480,720,960],ARB={};
function arBuf(k){if(ARB[k])return ARB[k];const sr=22050,D=k==='gong'?5.5:2.4,P=k==='gong'?[[1,1,1.1],[1.006,.7,1],[1.52,.35,1.8],[2.02,.3,1.7],[2.74,.14,3]]:[[1,1,2.3],[2.01,.16,3.4],[2.76,.3,5],[5.4,.13,11]],f0=k==='gong'?65.4:261.6,b=AC.createBuffer(1,sr*D|0,sr),d=b.getChannelData(0);for(let i=0;i<d.length;i++){const t=i/sr;let v=0;for(const[r,a,q]of P)v+=a*Math.sin(6.28318*f0*r*t)*Math.exp(-q*t);d[i]=v*.4*Math.min(1,t*(k==='gong'?40:400))*Math.min(1,(D-t)*6)}return ARB[k]=b}
// c: cent dari nada dasar, w: waktu AudioContext, ke_: jalur bunyi (musik atau efek)
function arNada(k,c,v=.3,w=0,ke_){if(!AC||AC.state!=='running')return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=arBuf(k);s.playbackRate.value=Math.pow(2,c/1200);g.gain.value=v;s.connect(g);g.connect(ke_||G_.ef);s.start(Math.max(AC.currentTime,w))}
// lagu kota: 32 ketuk. Nada nem (6) diam sampai cerita Arunala selesai
const ARLG=[2,3,5,3, 1,2,6,5, 3,5,6,5, 3,2,1,2, 6,5,3,5, 6,1,2,3, 5,6,5,3, 2,3,2,1];
const ARMS={w:0,i:0};
function arMusik(){if(!AC||AC.state!=='running')return;const n=AC.currentTime,L=.62;if(ARMS.w<n-.5)ARMS.w=n+.2;while(ARMS.w<n+.35){const i=ARMS.i++%32,q=ARLG[i],ada=q!==6||RS.rs.a>=7,J=G_.duck;if(i%16===0)arNada('gong',0,.5,ARMS.w,J);else if(i%8===4)arNada('gong',PELOG[4],.2,ARMS.w,J);if(ada){arNada('bilah',PELOG[q-1],.26,ARMS.w,J);[0,.5].forEach(u=>arNada('bilah',PELOG[(q-1+(u?2:0))%7]+1200,.07,ARMS.w+u*L,J))}ARMS.w+=L}}

/* ---------- layar kegiatan ---------- */
{const e=document.createElement('div');e.id='arg';e.innerHTML='<div id="arT"><b></b><span></span></div><button type="button" id="arX">Selesai ✕</button><div id="arB">'+[4,3,2,1,0].map(i=>`<button type="button" data-i="${i}" style="--c:#${ARNW5[i].toString(16).padStart(6,'0')}">${['🌕','⭐','💧','🌸','🍃'][i]}</button>`).join('')+'</div>';document.body.appendChild(e);
 const s=document.createElement('style');s.textContent=`#arg{position:fixed;inset:0;z-index:5;display:none;color:#fff;font-family:Nunito,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}body.agm #arg{display:block}body.agm.kemudi #arg{pointer-events:none}
#arT{position:absolute;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);background:rgba(20,18,60,.8);border:1px solid rgba(232,198,122,.6);border-radius:14px;padding:5px 16px;text-align:center;white-space:nowrap;pointer-events:none}#arT b{display:block;font-size:15px;color:#ffe2a0}#arT span{font-size:13px;font-weight:800;font-variant-numeric:tabular-nums}
#arX{position:absolute;right:max(12px,env(safe-area-inset-right));top:max(10px,env(safe-area-inset-top));pointer-events:auto;min-height:44px;padding:0 15px;border-radius:22px;border:2px solid rgba(255,255,255,.4);background:rgba(20,18,60,.8);color:#fff;font:900 13px Nunito,sans-serif;cursor:pointer}
#arB{position:absolute;left:0;right:0;bottom:max(14px,env(safe-area-inset-bottom));display:none;justify-content:center;gap:12px}body.agm.tala #arB{display:flex}#arB button{width:68px;height:68px;border-radius:50%;border:3px solid var(--c);background:rgba(20,18,60,.82);font-size:27px;cursor:pointer;touch-action:manipulation;transition:transform .1s}#arB button.on{background:var(--c);transform:scale(1.14)}#arB.diam button{opacity:.6}
${['#hud','#mm','#help','#prompt','.ibtn','#chat','#run','#jump','#talk','#axHud','#aksi','#ksBar'].map(q=>'body.agm '+q).join(',')}{display:none!important}body.agm:not(.kemudi) #toast{display:none}body.agm:not(.kemudi) #joy{display:none!important}
@media (max-height:430px){#arT{padding:3px 12px}#arT b{font-size:13px}#arT span{font-size:12px}#arB button{width:58px;height:58px;font-size:23px}}`;document.head.appendChild(s);
 $('arX').addEventListener('click',v=>{v.stopPropagation();AGM.rm?AGM.rm.usai():AGM.on==='konser'?arKonserUsai():arUsai()});
 e.addEventListener('pointerdown',v=>{if(AGM.on==='panah'&&v.target.id!=='arX')arBidik(v.clientX,v.clientY)});
 $('arB').addEventListener('pointerdown',v=>{const b=v.target.closest('button');if(b){v.preventDefault();arTekan(+b.dataset.i)}});
 addEventListener('keydown',v=>{if(AGM.on!=='tala'||v.repeat||dlgOpen)return;const i='12345'.indexOf(v.key);if(v.key&&i>=0)arTekan(4-i)})}
const arTeks=(a,b)=>{const q=$('arT');if(q.firstChild.textContent!==a)q.firstChild.textContent=a;if(q.lastChild.textContent!==b)q.lastChild.textContent=b};
const arSudut=k=>{const[x,z]=ARNL[k],d=Math.hypot(x,z);return{x:ARNC[0]+x,z:ARNC[1]+z,ux:-x/d,uz:-z/d}};// u: arah ke pusat kota

function arGame(id){if(AGM.on||B||DRIVE||FLY||ACT)return;if(RIDE.on)rideOff();if(typeof lepasTombol==='function')lepasTombol();
 gelapkan(()=>{if(AGM.on||!diArn(pl.position))return;const p=pl.position;Object.assign(AGM,{on:id,t:0,s:0,f:0,P:[p.x,p.y,p.z,yaw],d:null});window.__terbang=()=>true;document.body.classList.add('agm');document.body.classList.toggle('kemudi',id==='luncur');document.body.classList.toggle('tala',id==='tala');vy=0;({tala:arTalaMulai,panah:arPanahMulai,luncur:arLuncurMulai,konser:arKonserMulai})[id]()},380)}
function arTutup(){const P=AGM.P,o=AGM.on;if(PET_ON){const q=petObj();if(q){q.g.visible=true;if(q.lb)q.lb.visible=true;q.g.position.set(P[0]+1.5,0,P[2]+1)}}AGM.on='';window.__terbang=null;document.body.classList.remove('agm','kemudi','tala');vy=0;pl.visible=true;pl.position.set(P[0],0,P[2]);yaw=P[3];if(ARLU.g)ARLU.g.visible=false;ARLU.sem.forEach(c=>{c.visible=true});ARLU.sem=[];if(ARPN.g)ARPN.g.visible=false;ARN.sled&&(ARN.sled.visible=true);if(cam.fov!==60){cam.fov=60;cam.updateProjectionMatrix()}cam.position.set(P[0]+Math.sin(yaw)*9,5,P[2]+Math.cos(yaw)*9);return o}
// lulus: langkah cerita yang diselesaikan, batas: skor minimal
const ARL_={tala:{a:2,b:3,k:150,x:.12,n:'Kinanti · Taman Penala',ok:'"Telingamu bulat, tetapi pendengaranmu tajam! Sekarang temui <b>Durma</b> di Gelanggang Panah."',sat:'putaran'},panah:{a:3,b:10,k:150,x:.12,n:'Durma · Gelanggang Panah',ok:'"Bidikan bagus. Pecahan bunyinya terkumpul. <b>Nyai Senar</b> tahu dari mana HAMPA datang, tanyakan padanya."',sat:'poin'},luncur:{a:5,b:6,k:200,x:.16,n:'Gambuh · Peluncur Cincin',ok:'"Itu dia, nada <b>nem</b>! Kamu menangkapnya! Cepat bawa ke <b>Empu Wilaras</b> di Balai Gending!"',sat:'nada'}};
function arUsai(){if(!AGM.on||AGM.f==='usai')return;AGM.f='usai';const sk=AGM.s;gelapkan(()=>{const id=arTutup(),L=ARL_[id];if(!L)return;const lama=RS.rs.sk[id]||0,rekor=sk>lama;if(rekor)RS.rs.sk[id]=sk;const lulus=sk>=L.b;
  if(RS.rs.a===L.a&&lulus){arMaju(L.a);SFX.magic();return say(L.n,`Kamu mendapat <b>${sk} ${L.sat}</b>.<br>${L.ok}<br><b>${arHadiah(L.k,L.x)}</b>`,[{t:'Terima kasih! 🌟',p:1}])}
  if(RS.rs.a===L.a)return say(L.n,`Kamu mendapat <b>${sk} ${L.sat}</b>. Butuh ${L.b} ${L.sat}. Sedikit lagi, coba sekali lagi, ya!`,[{t:'🔁 Coba lagi',p:1,f:()=>arGame(id)},{t:'Istirahat dulu'}]);
  say(L.n,`Kamu mendapat <b>${sk} ${L.sat}</b>${rekor?'. <b>Rekor baru!</b> 🎉':`. Rekormu: ${RS.rs.sk[id]}.`}<br><b>${lulus?arHadiah(15):''}</b>`,[{t:'🔁 Main lagi',f:()=>arGame(id)},{t:'Sip!',p:1}]);rsave(true)},380)}

/* ---------- Taman Penala ---------- */
function arTalaMulai(){const q=arSudut('tala');pl.position.set(q.x+q.ux*1.5-q.uz*3.2,0,q.z+q.uz*1.5+q.ux*3.2);pl.rotation.y=Math.atan2(-q.ux,-q.uz);AGM.d={r:0,u:[],i:0,m:'jeda',w:1.2};SFX.click()}
function arPilar(i,v=.5){const n=ARNN[i];if(n)n.k=1;arNada('bilah',SLEND[i],v);const b=$('arB').querySelector(`[data-i="${i}"]`);b.classList.add('on');setTimeout(()=>b.classList.remove('on'),260);if(n)burst(n.x,n.h+1,n.z,8,ARNW5[i],3)}
function arTekan(i){const d=AGM.d;if(AGM.on!=='tala'||!d||d.m!=='main'||dlgOpen)return;arPilar(i);if(d.u[d.i]===i){if(++d.i===d.u.length){AGM.s=d.r;d.m='jeda';d.w=1.3;SFX.coin();if(d.r>=6)d.m='tamat'}}else{SFX.fail();d.m='ulang';d.w=1.2}}
function arTala(dt){const d=AGM.d;if((d.w-=dt)>0)return;$('arB').classList.toggle('diam',d.m!=='main');
 if(d.m==='jeda'){d.r++;const n=d.r+2;d.u=[];while(d.u.length<n){const i=Math.random()*5|0;if(d.u[d.u.length-1]!==i)d.u.push(i)}d.m='contoh';d.i=0;d.w=.4}
 else if(d.m==='ulang'){d.m='contoh';d.i=0;d.w=.5}
 else if(d.m==='contoh'){if(d.i<d.u.length){arPilar(d.u[d.i++]);d.w=Math.max(.42,.72-d.r*.05)}else{d.m='main';d.i=0;$('arB').classList.remove('diam')}}
 else if(d.m==='tamat')arUsai();
 arTeks(`Putaran ${d.r}${RS.rs.a===2?' dari 3':''}`,d.m==='main'?`Giliranmu: ${d.i}/${d.u.length}`:d.m==='ulang'?'Hampir! Dengarkan lagi':'Dengar dan lihat urutannya');
 if(RS.rs.a===2&&AGM.s>=3&&d.m==='contoh')arUsai()}

/* ---------- Gelanggang Panah ---------- */
const ARPN={g:null,L:[],A:[]},ARPW=[0xbfe8ff,0xffc94a,0xff5a5a];
function arPanahMulai(){if(!ARPN.g){const G=ARPN.g=new THREE.Group();G.userData.nc=true;scene.add(G);for(let i=0;i<8;i++){const m=new THREE.Mesh(ebArnBatu(),new THREE.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:120,emissive:0x4488cc,emissiveIntensity:.5,flatShading:true}));m.userData.nc=true;const s=glowS(0xffffff,1,.6);s.userData.nc=true;G.add(m,s);ARPN.L.push({m,s})}
  const ag=new THREE.CylinderGeometry(.035,.035,1.7,6);ag.rotateX(Math.PI/2);for(let i=0;i<5;i++){const m=new THREE.Mesh(ag,new THREE.MeshBasicMaterial({color:0xfff2c0})),s=glowS(0x9fe8ff,1.6,.9);m.add(s);m.visible=false;m.userData.nc=s.userData.nc=true;G.add(m);ARPN.A.push({m,u:1})}}
 ARPN.g.visible=true;const q=arSudut('panah');ARPN.L.forEach((o,i)=>arSasaran(o,i*.4));ARPN.A.forEach(a=>{a.u=1;a.m.visible=false});pl.position.set(q.x-1.5,0,q.z+2.4);pl.rotation.y=-Math.PI/2;AGM.d={T:40,x:q.x,z:q.z};SFX.click()}
function arSasaran(o,w){const r=Math.random();o.j=r<.68?0:r<.84?1:2;o.w=w;o.d=24+Math.random()*20;o.y=4.5+Math.random()*9;o.a=Math.random()*6.28;o.v=(.35+Math.random()*.5)*(o.j===1?1.5:1);o.r=o.j===1?1:1.5;o.kena=false;const c=ARPW[o.j];o.m.material.color.setHex(c);o.m.material.emissive.setHex(c);o.s.material.color.setHex(c)}
const _arv=new THREE.Vector3();
function arBidik(X,Y){const a=ARPN.A.find(q=>q.u>=1);if(!a||AGM.f==='usai'||dlgOpen)return;let b=null,bd=innerHeight*.13;ARPN.L.forEach(o=>{if(!o.m.visible||o.kena)return;_arv.copy(o.m.position).project(cam);const d=Math.hypot((_arv.x+1)/2*innerWidth-X,(1-_arv.y)/2*innerHeight-Y);if(d<bd){bd=d;b=o}});
 a.o=b;a.u=0;a.p0=new THREE.Vector3(pl.position.x-.6,1.6,pl.position.z);if(b){b.kena=true;a.p1=b.m.position.clone()}else{_arv.set(X/innerWidth*2-1,1-Y/innerHeight*2,.5).unproject(cam).sub(cam.position).normalize();a.p1=cam.position.clone().addScaledVector(_arv,48)}a.m.visible=true;arNada('bilah',1900,.12)}
function arPanah(dt,t){const d=AGM.d;d.T-=dt;ARPN.L.forEach(o=>{if((o.w-=dt)>0){o.m.visible=o.s.visible=false;return}o.a+=dt*o.v;if(!o.kena)o.m.position.set(d.x-o.d,o.y+Math.sin(o.a*1.7)*1.3,d.z+Math.sin(o.a)*(9+o.d*.32));o.m.visible=o.s.visible=true;o.m.scale.setScalar(o.r);o.m.rotation.set(t/900+o.a,t/1100,0);o.s.position.copy(o.m.position);o.s.scale.setScalar(o.r*4.4)});
 ARPN.A.forEach(a=>{if(a.u>=1)return;a.u=Math.min(1,a.u+dt*3.6);if(a.o)a.p1.copy(a.o.m.position);a.m.position.lerpVectors(a.p0,a.p1,a.u);a.m.position.y+=Math.sin(a.u*Math.PI)*1.4;a.m.lookAt(a.p1);if(a.u>=1){a.m.visible=false;const o=a.o;if(o){const q=o.m.position,n=[1,3,-2][o.j];AGM.s=Math.max(0,AGM.s+n);burst(q.x,q.y,q.z,16,ARPW[o.j],7);floatTxt((n>0?'+':'')+n,n>0?'#ffe2a0':'#ff8a8a');n>0?arNada('bilah',SLEND[Math.random()*5|0]+(o.j?1200:0),.5):SFX.fail();arSasaran(o,.4+Math.random()*.7)}}});
 arTeks(`🏹 ${AGM.s} poin`,`${Math.ceil(Math.max(0,d.T))} detik · es 1, emas 3, merah -2`);if(d.T<=0)arUsai()}

/* ---------- Peluncur Cincin: cincin mengalir ke arah pemain ---------- */
const ARLU={g:null,L:[],lt:[],sem:[]/* bagian kota yang disembunyikan sementara */},ARLP=260,ARLY=620;
function arLuncurBangun(){if(ARLU.g)return;const G=ARLU.g=new THREE.Group(),r=ACAK(88),geo=ebArnBatu(),es=new THREE.MeshPhongMaterial({color:0xaeb8e6,specular:0xffffff,shininess:90,emissive:0x141a44,flatShading:true});G.userData.nc=true;G.position.set(ARNC[0],ARLY,ARNC[1]);G.rotation.y=Math.atan2(-ARNK.S.x,-ARNK.S.z)-.42;scene.add(G);
 const n=HEMAT?110:GFX.r?170:340,o=new THREE.Object3D(),c=new THREE.Color();for(let k=0;k<2;k++){const im=new THREE.InstancedMesh(geo,es,n),q=ACAK(505);for(let i=0;i<n;i++){const s=.4+q()*q()*4.6,x=(q()-.5)*190;o.position.set(x,-13-q()*7-s*.6+Math.abs(x)*.03,-q()*ARLP);o.rotation.set(q()*6,q()*6,q()*6);o.scale.setScalar(s);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,c.setHSL(.09+q()*.55,.35,.72+q()*.2))}im.frustumCulled=false;im.userData.nc=true;G.add(im);ARLU.lt.push(im)}
 const pt=new THREE.OctahedronGeometry(.85,0);for(let i=0;i<30;i++){const nd=i%5<2,m=new THREE.Mesh(nd?pt:geo,nd?new THREE.MeshBasicMaterial({color:0xffe08a,fog:false}):es);m.userData.nc=true;if(nd){const s=glowS(0xffc94a,6,.7);s.userData.nc=true;m.add(s)}G.add(m);ARLU.L.push({m,nd})}
 ARLU.sl=arnSled();G.add(ARLU.sl)}
function arLuncurTaruh(o,z){const d=AGM.d;o.x=(Math.random()-.5)*22;o.y=(Math.random()-.5)*11;if(!o.nd&&Math.random()<.35){o.x=d.x+(Math.random()-.5)*4;o.y=d.y+(Math.random()-.5)*3}o.z=z;o.r=o.nd?1:1+Math.random()*1.5;o.ok=true;o.m.visible=true;o.m.scale.setScalar(o.r)}
function arLuncurMulai(){arLuncurBangun();AGM.d={T:45,x:0,y:0,vx:0,vy:0,j:0,ol:0};ARLU.g.visible=true;ARLU.L.forEach((o,i)=>arLuncurTaruh(o,-70-i*9));ARN.sled&&(ARN.sled.visible=false);SFX.magic();toastL('Kejar nadanya!',document.body.classList.contains('touch')?'Joystick untuk bergerak. Ambil cahaya emas, hindari es':'W A S D untuk bergerak. Ambil cahaya emas, hindari es')}
function arLuncur(dt,t){const d=AGM.d,K=(...c)=>c.some(q=>keys[q]),ix=(K('KeyD','ArrowRight')?1:0)-(K('KeyA','ArrowLeft')?1:0)+jx,iy=(K('KeyW','ArrowUp')?1:0)-(K('KeyS','ArrowDown')?1:0)-jy,h=1-Math.exp(-dt*5);d.T-=dt;d.ol=Math.max(0,d.ol-dt);d.vx+=(Math.max(-1,Math.min(1,ix))*13-d.vx)*h;d.vy+=(Math.max(-1,Math.min(1,iy))*9-d.vy)*h;d.x=Math.max(-11,Math.min(11,d.x+d.vx*dt));d.y=Math.max(-5.5,Math.min(5.5,d.y+d.vy*dt));const v=d.ol>0?22:42+Math.min(14,(45-d.T)*.35);d.j+=v*dt;
 ARLU.lt.forEach((m,k)=>m.position.z=(d.j%ARLP)-k*ARLP+60);
 ARLU.L.forEach(o=>{o.z+=v*dt;o.m.position.set(o.x,o.y+(o.nd?Math.sin(t/300+o.x)*.3:0),o.z);o.m.rotation.set(o.nd?0:t/1300+o.x,t/(o.nd?500:1500),0);if(o.z>4)return arLuncurTaruh(o,-250-Math.random()*20);if(o.ok&&Math.abs(o.z)<1.6&&Math.hypot(o.x-d.x,o.y-d.y)<(o.nd?2.5:o.r*.8+.6)){o.ok=false;if(o.nd){o.m.visible=false;AGM.s++;arNada('bilah',SLEND[AGM.s%5]+(AGM.s%10>4?1200:0),.5);floatTxt('🎵 +1','#ffe2a0')}else{d.ol=.9;SFX.hit?SFX.hit():SFX.fail()}}});
 const s=ARLU.sl,g=ol=>Math.sin(t/45)*ol*.35;s.position.set(d.x,d.y-1,0);s.rotation.set(d.vy*.03,Math.PI,-(-d.vx*.045+g(d.ol)));s.rotation.order='YXZ';ARLU.g.updateMatrixWorld();_arv.set(d.x,d.y-.85,0).applyMatrix4(ARLU.g.matrixWorld);pl.position.copy(_arv);pl.rotation.y=ARLU.g.rotation.y+Math.PI;
 arTeks(`🎵 ${AGM.s} nada`,`${Math.ceil(Math.max(0,d.T))} detik${d.ol>0?' · Aduh, oleng!':''}`);if(d.T<=0)arUsai()}

/* ---------- Malam Orkestra ---------- */
const ARKW=['gambuh','kinanti','pocung','wilaras','senar','durma','sira'];// pemain orkestra, urut dari kiri
const ARKL=[1,.5,2,.5,3,1, 5,.5,3,.5,2,1, 1,.5,3,.5,5,1, 6,2, 5,.5,6,.5,8,1, 6,.5,5,.5,3,1, 2,.5,3,.5,5,1, 6,1,8,1, 6,1,5,.5,3,.5, 1,3];// nada (8 = oktaf), panjang ketuk
function arKonserMulai(){const[bx,bz]=arnB(...ARNL.balai);AGM.d={i:0,w:2.4,b:bx,z:bz,P:ARKW.map((k,i)=>{const n=KN[k],g=n.g,o=[g.position.x,g.position.z,g.rotation.y],a=Math.PI+(i-(ARKW.length-1)/2)*.3;g.position.set(bx+Math.sin(a)*9.6,.18,bz-4+Math.cos(a)*9.6);g.rotation.y=(a-Math.PI)*.5;if(n.lb)n.lb.visible=false;return[g,o,n]}),akhir:0};pl.position.set(bx+3.5,.18,bz+4);pl.rotation.y=Math.PI;arTeks('🎼 Malam Orkestra','Dua belas bilah, satu lagu')}
function arKonser(dt,t){const d=AGM.d,T=AGM.t;ARN.cahaya=Math.min(1,T/9);if((d.w-=dt)<=0&&d.i<ARKL.length){const q=ARKL[d.i],l=ARKL[d.i+1],c=q===8?1200:PELOG[q-1];d.i+=2;d.w+=l*.62;arNada('bilah',c,.55);arNada('bilah',c+1200,.18);if(d.i%12===2){arNada('gong',0,.6);ARNI.forEach(m=>{if(m.n<0)m.k=1})}ARNI.forEach(m=>{if(m.n===(q-1)%12||m.n===(q+4)%12)m.k=1});if(q===6||q===8)burst(d.b,7,d.z,22,0xffd890,8);if(d.i>=ARKL.length)d.akhir=T+3.2}
 d.P.forEach(([g,o,n],i)=>{g.position.y=.18+Math.abs(Math.sin(t/310+i))*.05;const l=n.l;if(l&&l[2]){l[2].rotation.x=-.75+Math.sin(t/155+i*1.3)*.4;l[3].rotation.x=-.75-Math.sin(t/155+i*1.3)*.4}});
 if(d.akhir&&T>d.akhir)arKonserUsai()}
function arKonserUsai(){if(AGM.f==='usai')return;AGM.f='usai';const d=AGM.d;gelapkan(()=>{d.P.forEach(([g,o,n])=>{g.position.set(o[0],0,o[1]);g.rotation.y=o[2];if(n.lb)n.lb.visible=true});arTutup();if(RS.rs.a!==6)return;arMaju(6);if(!RS.rs.n.includes('nem'))RS.rs.n.push('nem');SFX.magic();achCheck();
  say('🎼 Nada nem kembali!',`Seluruh Arunala bernyanyi lagi, dan daun Pohon Nada menyala.<br>Empu Wilaras: "Satu nada pulang, sebelas masih menunggu. Kalau semua dunia bernyanyi lagi, <b>HAMPA</b> akan kalah oleh lagu."<br><b>${arHadiah(600,.4)}</b><br>Kamu sekarang <b>Sahabat Laras</b>.`,[{t:'Untuk semua dunia! 🌌',p:1}])},500)}

/* ---------- kamera dan detak ---------- */
function arKamera(dt,t){if(PET_ON){const o=petObj();if(o){o.g.visible=false;if(o.lb)o.lb.visible=false}}const d=AGM.d;let px,py,pz,lx,ly,lz;if(AGM.on==='tala'){const q=arSudut('tala');px=q.x+q.ux*13;pz=q.z+q.uz*13;py=5.2;lx=q.x-q.ux*7;lz=q.z-q.uz*7;ly=3.1}
 else if(AGM.on==='panah'){px=d.x+7;pz=d.z;py=3.6;lx=d.x-30;lz=d.z;ly=8.4}
 else if(AGM.on==='luncur'){ARN.G.children.forEach(c=>{if(c!==ARNS&&c.visible){c.visible=false;ARLU.sem.push(c)}});const M=ARLU.g.matrixWorld;_arv.set(d.x*.72,d.y*.7+1.6,10.5).applyMatrix4(M);px=_arv.x;py=_arv.y;pz=_arv.z;_arv.set(d.x*.8,d.y*.75+3.6,-20).applyMatrix4(M);lx=_arv.x;ly=_arv.y;lz=_arv.z}
 else{const u=Math.min(1,AGM.t/30),a=-.7+u*1.4,r=27-13*Math.sin(u*Math.PI);hemi.intensity=.62-.3*ARN.cahaya;sun.intensity=.92-.62*ARN.cahaya;px=d.b+Math.sin(a)*r;pz=d.z+Math.cos(a)*r;py=4.2+9*u*u;lx=d.b;lz=d.z-4;ly=5+u*7}
 cam.position.set(px,py,pz);cam.lookAt(lx,ly,lz);ARNS.position.copy(cam.position)}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);const p=pl.position,di=diArn(p);
 if(di&&!RS.rs.v&&started){RS.rs.v=1;if(!RS.tp.includes('arunala'))RS.tp.push('arunala');rsave(true)}
 if(AGM.on&&!AGM.rm&&!di&&AGM.on!=='luncur'){arTutup();return}
 if(di&&started&&!B&&AGM.on!=='tala'&&AGM.on!=='konser')arMusik();
 if(di&&AGM.on!=='konser'){const k=RS.rs.a>=7?.22:0;ARN.cahaya+=(k-ARN.cahaya)*Math.min(1,dt*.8)}
 if(AGM.on&&!AGM.rm&&AGM.f!=='usai'&&!dlgOpen&&!PANEL){const h=Math.min(dt,.05);AGM.t+=h;vy=0;({tala:arTala,panah:arPanah,luncur:arLuncur,konser:arKonser})[AGM.on](h,t)}
 if(started&&playing&&RS.rsBaru!==1&&!EB.on){RS.rsBaru=1;rsave();if(RS.intro)POPS.push(()=>say('🪐 BARU! Kota elf di Saturnus','Di celah cincin <b>Saturnus</b> ada kota kristal <b>Arunala</b>, rumah bangsa elf <b>Laras</b>. Satu nada lagunya hilang, dan mereka butuh bantuanmu!<br>Terbuka untuk <b>semua level</b>. Bisa juga didatangi dengan kapal Nusantara lewat <b>Jelajah Galaksi</b>.',[{t:'🌙 Naik Perahu Cincin sekarang',p:1,f:()=>arnTiba()},{t:'Nanti saja'}]))}}}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);if(AGM.on&&!AGM.rm)arKamera(dt,t)}}
{const f=rpgBusyF;rpgBusyF=function(){return f()||!!AGM.on}}
{const f=rpgNearF;rpgNearF=function(p){if(AGM.on){near=null;return}f(p)}}
ACH.push(['nem','Sahabat Laras','🎼','Kembalikan nada nem ke Arunala',()=>RS.rs.a>=7]);

/* ---------- datang dan pergi ---------- */
// dipakai dari Jelajah Galaksi, Stasiun Utopia, atau daratan mana pun
function arnTiba(){if(B||DRIVE||FLY||ACT||AGM.on)return toast('Belum bisa berangkat','Selesaikan dulu yang sedang berjalan');if(RIDE.on)rideOff();if(typeof lepasTombol==='function')lepasTombol();SFX.magic();
 gelapkan(()=>{if(EB.on){if(EB.gx)gxLepas();ebBersih();EB.on=false;document.body.classList.remove('ebm')}KI.on=window.__diKapal=false;pl.visible=true;arnBangun();const[x,z]=arnB(0,103),p=pl.position;p.set(x,0,z);pl.rotation.y=Math.PI;yaw=0;pitch=.2;vy=0;cam.position.set(x,5,z+9);if(PET_ON){const o=petObj();o&&o.g.position.set(x+1.6,0,z+1)}window.__mpSend&&window.__mpSend(true);toast('🪐 Arunala','Kota bangsa Laras di cincin Saturnus')},500)}
function arPerahu(){const n='Juru Mudi Pangkur · Perahu Cincin',L=[{t:'🏠 Pulang ke Pilar Mas',f:()=>arBerangkat(()=>tpPergi(TP[0]))}];if(KI.siap&&KI.G)L.push({t:'🛳️ Ke geladak Nusantara',f:()=>arBerangkat(()=>kiMuat(...KIB.muncul,Math.PI/2))});say(n,'"Perahu Cincin berlayar di atas cahaya. Duduk yang manis, sebentar saja sudah sampai. Mau ke mana, Telinga Bulat?"<br><small>Kamu bisa kembali ke sini kapan saja lewat 🔷 Batu Teleport.</small>',[...L,{t:'Masih betah di sini',p:1}])}
function arBerangkat(f){const b=ARN.perahu;if(!b)return f();b.userData.pakai=1;SFX.magic();let k=0;const T=setInterval(()=>{k+=.04;b.position.y=2.6+k*k*9;b.rotation.x=-k*.2;if(k>1.2){clearInterval(T);gelapkan(()=>{b.userData.pakai=0;b.rotation.x=0;f()},420)}},33)}
BNO.push({name:'Perahu Cincin',verb:'Naik ',btn:'BERANGKAT',x:ARNC[0]+ARNL.dermaga[0],z:ARNC[1]+ARNL.dermaga[1]-2,r:4,ada:()=>!AGM.on,talk:arPerahu});
{const f=gxUI;gxUI=function(){f();if(GLX.aksi||gxSibuk()||GLX.sandar||EB.diam||EB.kalah||GLX.sis!=='surya')return;const s=GLX.pl.find(q=>q.userData.o&&q.userData.o.id==='saturnus');if(!s||s.position.distanceTo(EB.p)>s.userData.o.r*2.6+2500)return;GLX.aksi=arnTiba;const a=$('gxAk');a.textContent='🪐 MENDARAT DI ARUNALA';a.classList.remove('biru')}}
Object.assign(window.__arn,{AGM,arGame,arnTiba,arTekan,arBidik,ARPN,ARLU,arMaju,KN,RS:()=>RS,arUsai,arPerahu});
