/* =====================================================================
   PELUNCURAN ROKET v2.16 — hitung mundur, terbang, pendorong ditangkap
   menara, kapal pulang, naik roket ke orbit, dan latihan mini.
   Semua gerak roket adalah fungsi waktu T (detik sejak lepas landas), jadi
   pemain yang datang di tengah jalan langsung melihat posisi yang benar.
   Jadwal  : tiap 10 menit menurut jam perangkat, T = -60.
   Bersama : presence "l" = {n: kode peluncuran, e: T}, dikirim oleh yang memulai.
   Kamera penonton dan penumpang dihitung di akhir (axLangit), sesudah kamera game.
   ===================================================================== */
const AXJ=600,AXA=122,axJam=()=>Date.now()/1000,RK={L:null,T:-999,naik:null,kam:false,mini:null,habis:new Set(),uji:0,puff:0,tO:0,tV:0,tP:0,evT:0,kf:60};
const axRoketSiap=()=>!RK.L&&axSisa()>75,axSisa=()=>AXJ-axJam()%AXJ;// detik sampai jadwal berikutnya
const axAda=()=>!!RK.L;
const hm=(T,a,b)=>{const[t0,p0,v0]=a,[t1,p1,v1]=b,d=t1-t0,u=Math.max(0,Math.min(1,(T-t0)/d)),q=u*u,c=q*u;return(2*c-3*q+1)*p0+(c-2*q+u)*d*v0+(-2*c+3*q)*p1+(c-q)*d*v1},naikH=T=>T<=0?0:1.2*T*T+.06*T*T*T,lk=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
const AXPIS=17,axV=2.4*AXPIS+.18*AXPIS*AXPIS,axH0=naikH(AXPIS);
// tinggi pendorong dan kapal dihitung dari meja luncur
const tPdr=T=>T<AXPIS?naikH(T):T<24?hm(T,[AXPIS,axH0,axV],[24,860,0]):T<46?hm(T,[24,860,0],[46,110,-22]):T<57?hm(T,[46,110,-22],[57,12,0]):12*(1-lk(59,64,T));
const tKpl=T=>T<70?72+(T<AXPIS?naikH(T):axH0+(T-AXPIS)*axV+(T-AXPIS)**2*3.4):T<90?hm(T,[70,1500,-62],[90,300,-46]):T<104?hm(T,[90,300,-46],[104,86,0]):72+14*(1-lk(106,111,T));
const tLgn=T=>T<64?(T<44?63:63+12*(T<59?lk(44,52,T):1-lk(59,64,T))):T<106?63+58*lk(66,82,T):T<111?121-14*lk(106,111,T):63+44*(1-lk(112,119,T));
const bukaL=T=>T<56?lk(-14,-8,T)*(1-lk(56.2,58,T)):T<66?lk(64,66,T):T<106?1-lk(104,105.5,T):lk(111,112,T)*(1-lk(119,121,T));
const apiPdr=T=>T>-2.6&&T<AXPIS?lk(-2.6,-.6,T):T>19&&T<22.5?.45:T>46&&T<57.2?.55:0,apiKpl=T=>T>AXPIS+.4&&T<40?lk(AXPIS+.4,AXPIS+1.4,T):T>90.5&&T<104.2?.7:0;

/* ---------- semburan api dan awan asap ---------- */
const APIM=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uT:{value:0},uK:{value:0}},vertexShader:'uniform float uT;varying vec2 vU;varying float vF;void main(){vU=uv;vec3 p=position;float z=-p.y;p.xz*=1.+(sin(z*26.-uT*40.)*.08+sin(uv.x*25.13+z*12.-uT*30.)*.07)*smoothstep(0.,.3,z);vec4 m=modelViewMatrix*vec4(p,1.);vF=abs(dot(normalize(normalMatrix*vec3(position.x,0.,position.z)),normalize(-m.xyz)));gl_Position=projectionMatrix*m;}',
 fragmentShader:'uniform float uT,uK;varying vec2 vU;varying float vF;void main(){float z=1.-vU.y;float n=sin(vU.x*37.7+z*22.-uT*46.)*.5+sin(vU.x*62.8-z*31.-uT*61.)*.5;float a=(1.-smoothstep(.45+n*.1,1.,z))*smoothstep(0.,.45,vF)*uK;vec3 c=mix(vec3(1.,.98,.88),vec3(1.,.72,.24),smoothstep(.05,.5,z+(1.-vF)*.45+n*.06));c=mix(c,vec3(.95,.32,.08),smoothstep(.5,1.,z+(1.-vF)*.2));float d=.5+.5*sin(z*44.);c=mix(c,vec3(.75,.88,1.),d*.35*(1.-smoothstep(.0,.5,z)));if(a<.01)discard;gl_FragColor=vec4(c,a*.96);}'});
const APIG=(()=>{const g=new THREE.CylinderGeometry(.62,1,1,28,18,true);g.translate(0,-.5,0);return g})();
const apiBuat=()=>{const m=new THREE.Mesh(APIG,APIM());m.userData.nc=true;m.frustumCulled=false;m.renderOrder=4;m.visible=false;AXB.G.add(m);return m},API1=apiBuat(),API2=apiBuat();
const APIL=[0,1].map(i=>{const s=glowS(i?0xffc070:0xffa040,i?34:60,0);s.material.fog=false;s.userData.nc=true;s.visible=false;AXB.G.add(s);return s});
const NAS=240,ASAP=(()=>{const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);const iP=new THREE.InstancedBufferAttribute(new Float32Array(NAS*4),4),iC=new THREE.InstancedBufferAttribute(new Float32Array(NAS*4),4);g.setAttribute('iP',iP);g.setAttribute('iC',iC);g.instanceCount=0;
 const tx=cv(128,128,(c,w,h)=>{let s=3;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<34;i++){const a=r()*6.28,d=Math.sqrt(r())*34,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,R_=14+r()*14,l=250-(y-30)*.75|0,q=c.createRadialGradient(x,y,0,x,y,R_);q.addColorStop(0,`rgba(${l},${l},${l},.62)`);q.addColorStop(1,`rgba(${l},${l},${l},0)`);c.fillStyle=q;c.fillRect(0,0,w,h)}});
 const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:tx},uS:{value:1}},vertexShader:'attribute vec4 iP;attribute vec4 iC;varying vec2 vU;varying vec4 vC;void main(){float a=iP.x*3.1+iP.z*1.7;vec2 q=position.xy;a=floor(mod(a,6.28)*4.)/4.*.4;q=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));vU=uv;vC=iC;vec4 m=viewMatrix*vec4(iP.xyz,1.);m.xy+=q*iP.w;gl_Position=projectionMatrix*m;}',fragmentShader:'uniform sampler2D t;uniform float uS;varying vec2 vU;varying vec4 vC;void main(){vec4 c=texture2D(t,vU);float a=c.a*vC.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb*vC.rgb*uS,a);}'}));
 m.frustumCulled=false;m.renderOrder=3;m.userData.nc=true;m.visible=false;scene.add(m);return{m,g,iP,iC,L:[]}})();
function kepul(x,y,z,o){const N=GFX.r?70:GFX.e?NAS:130;if(ASAP.L.length>=N){if(!o.p)return;ASAP.L.shift()}ASAP.L.push(Object.assign({x,y,z,vx:0,vy:0,vz:0,s:6,s1:20,t:0,T:4,a:.8,c:1,d:.6,h:0},o))}
function asapTick(dt){const A=ASAP,L=A.L;let n=0;for(let i=L.length;i--;)if((L[i].t+=dt)>=L[i].T)L.splice(i,1);L.forEach(q=>{const k=q.t/q.T,e=Math.exp(-q.d*dt);q.vx*=e;q.vy*=e;q.vz*=e;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const s=q.s+(q.s1-q.s)*(1-(1-k)*(1-k)),h=q.h*Math.max(0,1-k*4);A.iP.setXYZW(n,q.x,Math.max(q.y,s*.22),q.z,s);A.iC.setXYZW(n++,q.c,q.c*(1-h*.35),q.c*(1-h*.7),q.a*Math.min(1,k*9)*(1-k)*(1.6-k*.6))});
 A.g.instanceCount=n;A.m.visible=n>0;if(n){A.iP.needsUpdate=A.iC.needsUpdate=true}A.m.material.uniforms.uS.value=.35+.65*dayF}

/* ---------- suara: gemuruh dari derau, tanpa berkas tambahan ---------- */
let GMR=null;const axBip=(f,d=.12,v=.12)=>{if(!AC||AC.state!=='running'||!RS.ve)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.setValueAtTime(v,t+d);g.gain.linearRampToValueAtTime(0,t+d+.05);o.connect(g);g.connect(G_.ef);o.start(t);o.stop(t+d+.1)};
function gemuruh(v,r=1){if(!AC||AC.state!=='running')return;if(v<.005){if(GMR){ke(GMR.g.gain,0,.8);GMR.s.stop(AC.currentTime+1.4);GMR=null}return}
 if(!GMR){const b=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;l=(l+.03*w)/1.03;const k=Math.min(1,i/4000,(d.length-i)/4000);d[i]=(l*3.4+w*.05*(Math.sin(i/1900)>.2?1:.35))*k+0}const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=700;g.gain.value=0;s.connect(f);f.connect(g);g.connect(G_.ef);s.start();GMR={s,f,g}}
 ke(GMR.g.gain,v,.35);ke(GMR.f.frequency,300+900*r,.4)}

/* ---------- memulai dan menyelesaikan peluncuran ---------- */
function axMulai(diam){if(!axRoketSiap())return toast('Belum bisa','Roket sedang bersiap untuk jadwal berikutnya');RK.L={t0:axJam()+30,n:Math.random().toString(36).slice(2,6).padEnd(4,'0'),h:true};SFX.magic();if(!diam){RK.kam=false;toast('🚀 Hitung mundur dimulai!','Pergi ke Tribun Penonton, atau tekan 🎥 Ikuti')}window.__mpSend&&window.__mpSend(true)}
window.__roket=()=>RK.L&&RK.L.h&&RK.T<AXA?{n:RK.L.n,e:Math.floor(RK.T/2)*2}:0;
function axBaca(){if(!MP.av)return;for(const a of MP.av.values()){const r=a.tgt&&a.tgt.l;if(!r||typeof r!=='object'||typeof r.n!=='string'||!/^[0-9a-z]{4}$/.test(r.n)||typeof r.e!=='number'||!(r.e>=-32&&r.e<=AXA)||RK.habis.has(r.n))continue;if(RK.L){if(RK.L.n===r.n||RK.T>-25||RK.L.n<r.n||!RK.L.n)continue;RK.habis.add(RK.L.n)}
  RK.L={t0:axJam()-r.e,n:r.n,nick:a.nick};if(diAx(pl.position))rtoast('🚀 Hitung mundur dimulai!',esc(a.nick||'Pemain')+' meluncurkan roket');return}}
function axWaktu(){const w=axJam();if(RK.L){RK.T=w-RK.L.t0;if(RK.T>AXA){if(RK.L.n)RK.habis.add(RK.L.n);RK.L=null;RK.T=-999}}if(!RK.L){axBaca();if(!RK.L){const t0=Math.floor((w+60)/AXJ)*AXJ;if(w-t0<AXA&&RK.jd!==t0){RK.jd=t0;RK.L={t0,n:''};RK.T=w-t0;if(diAx(pl.position)&&RK.T<-5)rtoast('📢 Peluncuran 1 menit lagi!','Tonton dari tribun, atau naik ke roketnya')}}else RK.T=w-RK.L.t0}return RK.L?RK.T:-999}

/* ---------- menempatkan semua bagian sesuai T ---------- */
const PX=AXB.pad[0],PZ=AXB.pad[1],PY=AXB.dudukan;
function axPose(T){const r=AXB.roket,ada=T>-900,b=r.b,k=r.k;if(!ada)T=-900;const yb=tPdr(T),yk=T<AXPIS?72+yb:tKpl(T),tepi=T>AXPIS&&T<56?Math.sin(Math.PI*(T-AXPIS)/(56-AXPIS)):0;b.position.set(tepi*70,yb,tepi*24);b.rotation.set(tepi*.16,0,tepi*-.3*Math.cos((T-AXPIS)/7));b.visible=true;
 k.visible=!(T>38&&T<70);k.position.set(0,yk,0);const pr=T>=70?1-lk(90,95,T):0,ms=T>=70?1-lk(72,98,T):0;k.position.x=T>=70?-ms*170:0;k.position.z=T>=70?ms*60:0;k.rotation.set(0,-.3,0);if(pr){k.rotation.set(0,0,pr*1.35);}
 // titik pusat miring di tengah badan, bukan di mesin
 if(pr){k.position.x+=Math.sin(pr*1.35)*24;k.position.y+=24-Math.cos(pr*1.35)*24}
 const L=AXB.lengan;L.position.y=PY+tLgn(T);const bk=bukaL(T)*.62;L.lg[0].rotation.y=-bk;L.lg[1].rotation.y=bk;
 const jb=ada?lk(-24,-16,T)*(1-lk(113,119,T)):0;AXB.jembatan.rotation.y=jb*1.75;AXB.isi.rotation.y=ada?-lk(-12,-7,T)*1.7*(1-lk(112,118,T)):0;const buka=jb>.02;if(buka!==RK.jb){RK.jb=buka;AXB.ujung[1]=AXB.menara[1]+(buka?5.6:15.2);AXB.dekP.flats.length=1;if(!buka)AXB.dekP.flats.push([-1.7,1.7,5.4,15.4,AXB.dek])}
 // api
 const a1=ada?apiPdr(T):0,a2=ada?apiKpl(T):0,tk=performance.now()/1000%100;API1.visible=a1>0;API2.visible=a2>0&&k.visible;APIL[0].visible=a1>0;APIL[1].visible=API2.visible;
 if(a1){API1.position.copy(b.position);API1.position.x+=PX;API1.position.y+=PY;API1.position.z+=PZ;API1.rotation.copy(b.rotation);const rn=T<AXPIS?1:.5;API1.scale.set(6.4*rn,(yb<30&&T<9?Math.min(16+yb,78):78)*(T<AXPIS?1:.6),6.4*rn);API1.material.uniforms.uK.value=Math.min(1,a1*1.4);API1.material.uniforms.uT.value=tk;APIL[0].position.copy(API1.position);APIL[0].position.y-=8;APIL[0].material.opacity=.5*a1}
 if(API2.visible){k.updateWorldMatrix(true,false);API2.position.set(0,0,0);k.localToWorld(API2.position);API2.quaternion.copy(k.quaternion);API2.scale.set(3.4,T<60?44:30,3.4);API2.material.uniforms.uK.value=a2;API2.material.uniforms.uT.value=tk;APIL[1].position.copy(API2.position);APIL[1].material.opacity=.4*a2}}

/* ---------- asap di landasan, uap dingin, bunyi ---------- */
function axEfek(T,dt,d){const ac=(n)=>(Math.random()-.5)*2*n;RK.puff+=dt;if(d>520){gemuruh(0);return}
 const L=RK.L,bn=(r)=>{RK.sb=(RK.sb||0)+dt*r*(GFX.r?.4:GFX.e?1:.6);const n=Math.max(0,Math.floor(RK.sb));RK.sb-=n;return n};
 if(!L){if(RK.puff>.5&&d<260){RK.puff=0;kepul(PX+4.6,PY+66+ac(2),PZ+ac(2),{vx:2.5,vy:-1.4,s:1.5,s1:6,T:3.2,a:.4})}}
 else{if(T<-3)for(let i=bn(T>-20?9:4);i--;){const h=Math.random()<.5?68:30+Math.random()*60;kepul(PX+(Math.random()<.5?-4.8:4.8),PY+h,PZ+ac(3),{vx:ac(3),vy:-2,vz:ac(3),s:2,s1:9,T:3.4,a:.5})}
  if(T>-7&&T<9)for(let i=bn(T<-2?30:70);i--;){const a=Math.random()*6.283,v=(T<-2?12:34)*(.5+Math.random()*.7),sl=Math.random()<.45;kepul(PX+(sl?ac(4):Math.cos(a)*7),2+Math.random()*3,PZ+(sl?12:Math.sin(a)*7),{vx:sl?ac(14):Math.cos(a)*v,vy:1+Math.random()*4,vz:sl?v*1.1:Math.sin(a)*v,s:8,s1:34+Math.random()*24,T:6+Math.random()*5,a:.85,d:.5,h:T>-2?Math.random()*.6:0,p:1})}
  if(T>2&&T<AXPIS+2){const y=PY+AXB.roket.b.position.y-46;if(y>10)for(let i=bn(26);i--;)kepul(PX+ac(4),y-Math.random()*20,PZ+ac(4),{vx:ac(5),vy:-10,vz:ac(5),s:10,s1:36,T:8,a:.75,h:.5,p:1})}
  if(T>49&&T<59)for(let i=bn(34);i--;){const a=Math.random()*6.283,v=16+Math.random()*12;kepul(PX+Math.cos(a)*6,3,PZ+Math.sin(a)*6,{vx:Math.cos(a)*v,vy:2,vz:Math.sin(a)*v,s:6,s1:24,T:5,a:.7,p:1})}
  if(T>AXPIS&&T<AXPIS+.6)for(let i=bn(60);i--;)kepul(PX+ac(8),PY+AXB.roket.k.position.y-4,PZ+ac(8),{vx:ac(40),vy:40,vz:ac(40),s:8,s1:44,T:3,a:.8,p:1});
  const dt_=Math.floor(T);if(dt_!==RK.bd){RK.bd=dt_;if(d<330||RK.naik){if(T<0&&T>-11)axBip(T>-4?1046:784,.12);if(dt_===0)axBip(1568,.5,.14);if(dt_===57||dt_===104){SFX2.thud();if(!RK.naik)rtoast(dt_===57?'🥢 Pendorong tertangkap!':'🛬 Kapal pulang dengan selamat!',dt_===57?'Lengan menara menangkapnya di udara':'Roket ditumpuk lagi dan siap dipakai')}if(dt_===AXPIS&&!RK.naik)rtoast('✂️ Roket berpisah','Pendorong pulang ke menara, kapal terus ke orbit')}}}
 // keras lemahnya mengikuti jarak ke mesin yang menyala
 const ru=RK.uji>0?.35*Math.max(0,1-Math.hypot(pl.position.x-AXB.uji[0],pl.position.z-AXB.uji[1])/140):0;let v=ru,dl=0;if(L){const c=RK.naik||RK.kam?Math.min(1,380/(200+Math.abs(cam.position.y-AXB.roket.b.position.y))):1;const h1=Math.hypot(d,AXB.roket.b.position.y),h2=Math.hypot(d,AXB.roket.k.position.y);v=Math.max(v,apiPdr(T)*Math.min(1,150/(60+h1*.8)),apiKpl(T)*Math.min(RK.naik?.5:1,90/(80+h2)));dl=h1/900;if(RK.or>.5)v=0}
 gemuruh(Math.min(.95,v),Math.max(.1,1-dl))}

/* ---------- menjauhkan pemain dari api ---------- */
function axTribun(p,pesan){p.set(AXB.tribun[0]-3+Math.random()*4,0,AXB.tribun[1]-6+Math.random()*12);p.y=groundAt(p.x,p.z,9);vy=0;yaw=Math.atan2(p.x-PX,p.z-PZ);pl.rotation.y=yaw+Math.PI;if(PET_ON&&!RIDE.on){const o=petObj();o.g.position.set(p.x+1.2,p.y,p.z+1)}if(pesan)toast('🧯 Area dikosongkan','Kamu dipindahkan ke Tribun Penonton yang aman');window.__mpSend&&window.__mpSend(true)}
function axAman(T,p){if(RK.naik||DRIVE||FLY||NG.air||B||ACT)return;const dk=p.y>90&&Math.hypot(p.x-AXB.menara[0],p.z-AXB.menara[1])<20;if(dk?T>-25&&T<104:T>-9&&T<104&&Math.hypot(p.x-PX,p.z-PZ)<50)axTribun(p,true)}

/* ---------- lift, naik roket, uji mesin ---------- */
const AXK_=(()=>{const e=document.createElement('div');e.id='axGelap';document.body.appendChild(e);return e})();
const gelapkan=(f,ms=420)=>{AXK_.style.opacity=1;setTimeout(()=>{f();setTimeout(()=>{AXK_.style.opacity=0},120)},ms)};
function axLift(naik){if(naik&&RK.L&&RK.T>-26&&RK.T<112)return toast('Lift ditutup sebentar','Tunggu sampai roket kembali');if(RIDE.on)rideOff();SFX.click();gelapkan(()=>{const p=pl.position;if(naik){p.set(AXB.menara[0]+2.4,AXB.dek,AXB.menara[1]+1.5);yaw=Math.PI;toast('🗼 Dek awak, '+AXB.dek+' meter','Jembatan putih menuju pintu roket')}else{p.set(AXLIFT[0],0,AXLIFT[1]-1);yaw=Math.PI}vy=0;pl.rotation.y=yaw+Math.PI;window.__mpSend&&window.__mpSend(true)})}
function axNaik(){if(RS.ax.i<7)return say('🔒 Pintu roket',`Hanya astronot terlatih yang boleh terbang.<br>Selesaikan dulu: <b>${axKini().n}</b>.`,[{t:'Oke, aku latihan dulu',p:1}]);
 if(RK.L?RK.T>-26:axSisa()<75&&axSisa()>60)return toast('Tunggu sebentar','Roket sedang bersiap');
 say('🚀 PILAR MAS 1',RK.L?'Hitung mundur sudah berjalan. Pasang sabuk pengaman!':'Semua sistem siap, Astronot! Penerbangan ini mengitari Bumi dan melihat Bulan dari dekat, sekitar 2 menit.',[{t:'🚀 Berangkat!',p:1,f:()=>{if(RK.L?RK.T>-26:!axRoketSiap())return toast('Tunggu sebentar','Roket sedang bersiap');if(RIDE.on)rideOff();if(!RK.L)axMulai(true);gelapkan(()=>{if(!RK.L)return;RK.naik={n:RK.L.t0,or:0};RK.kam=false;window.__terbang=()=>true;document.body.classList.add('axc');yaw=0;$('axTeks').textContent=''})}},{t:'Belum'}])}
function axTurun(ok){if(!RK.naik)return;RK.naik=null;RK.or=0;window.__terbang=null;pl.visible=true;document.body.classList.remove('axc');orbit(false);const p=pl.position;p.set(AXB.menara[0]+2.4,AXB.dek,AXB.menara[1]+1.5);vy=0;yaw=Math.PI;pl.rotation.y=0;AXK_.style.opacity=0;if(!ok)return;RS.ax.f++;SFX.lvl();burst(p.x,p.y+1.4,p.z,26,0xffd23f,4);if(RS.ax.i===7)axMaju();else{addKoin(15);rsave(true)}achCheck();
 POPS.push(()=>say('🎉 Selamat datang kembali, Astronot!',`Kamu sudah mengitari Bumi dan melihat Bulan dari dekat.<br>Cahaya aneh di sisi gelapnya terlihat jelas. Tahap berikutnya: <b>mendarat di Bulan</b>. 🌙`,[{t:'Aku siap!',p:1},{t:'🌙 Tentang Misi Bulan',f:axBulan}]))}
function axUji(){if(RK.uji>0)return;RK.uji=7;SFX.click();toast('🔥 Uji mesin!','Mesin menyala 7 detik')}
const API3=apiBuat();API3.rotation.z=-Math.PI/2;API3.position.set(AXB.uji[0]+2.3,3,AXB.uji[1]);
function ujiTick(dt){if(RK.uji<=0){API3.visible=false;return}RK.uji-=dt;const k=lk(0,.8,RK.uji)*lk(7,6.2,RK.uji);API3.visible=true;API3.scale.set(1.15,13,1.15);API3.material.uniforms.uK.value=k;API3.material.uniforms.uT.value=performance.now()/1000%100;if(Math.random()<dt*16)kepul(AXB.uji[0]-9,4,AXB.uji[1]+(Math.random()-.5)*4,{vx:-4,vy:9+Math.random()*4,vz:(Math.random()-.5)*7,s:3,s1:12,T:3.4,a:.6,h:.5})}

/* ---------- luar angkasa: hanya dibuat saat pertama kali terbang ---------- */
let ORB=null;const OY=5000;
function orbit(on){if(!on){if(ORB)ORB.g.visible=false;return}if(ORB){ORB.g.visible=true;return}const g=new THREE.Group();g.userData.nc=true;g.position.set(0,OY,0);const S_=(r,m,n=64)=>new THREE.Mesh(new THREE.SphereGeometry(r,n,n*.66|0),m);
 const bm=S_(420,new THREE.MeshPhongMaterial({map:AXB.bumiT,fog:false,specular:0x224466,shininess:18})),ud=S_(432,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.BackSide,vertexShader:'varying float f;void main(){vec3 n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}',fragmentShader:'varying float f;void main(){gl_FragColor=vec4(.42,.75,1.,smoothstep(0.,.32,f)*.8);}'})),bl=S_(95,new THREE.MeshLambertMaterial({map:AXB.bulanT,fog:false,emissive:0x141418}),48);
 bm.position.set(-60,-520,-170);ud.position.copy(bm.position);const k=ROKET.kapal();k.scale.setScalar(.5);k.rotation.set(0,0,-1.25);const p=[],c=[];for(let i=0;i<1300;i++){const a=Math.random()*6.283,u=Math.random()*2-1,q=Math.sqrt(1-u*u)*1350,v=.55+Math.random()*.45;p.push(Math.cos(a)*q,u*1350,Math.sin(a)*q);c.push(v,v,Math.min(1,v+.12))}
 const s=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(p,3)).setAttribute('color',new THREE.Float32BufferAttribute(c,3)),new THREE.PointsMaterial({size:2.4,sizeAttenuation:false,vertexColors:true,fog:false}));s.frustumCulled=false;const an=glowS(0xa78bfa,46,.9);an.material.fog=false;g.add(bm,ud,bl,k,s,an);scene.add(g);ORB={g,bm,bl,k,s,an}}
const TKS=[[-29,'👨‍🚀 Sabuk pengaman terpasang. Pintu ditutup.'],[-22,'Jembatan awak ditarik menjauh.'],[-13,'Lengan menara dibuka. Pengisian bahan bakar selesai.'],[-6,'💧 Air penyiram menyala untuk meredam getaran.'],[-2.5,'🔥 33 mesin menyala!'],[0,'🚀 LEPAS LANDAS!'],[6,'Badanmu terasa tiga kali lebih berat, seperti di sentrifugal.'],[AXPIS-1.5,'✂️ Bersiap berpisah dari pendorong.'],[AXPIS+1.5,'Mesin kapal menyala. Pendorong pulang ke menara.'],[28,'🌍 Selamat datang di orbit! Di bawah itu rumah kita.'],[36,'Dari sini tidak terlihat garis batas negara. Bumi hanya satu, jaga kebersihannya.'],[45,'🌙 Itu Bulan. Gravitasinya hanya seperenam gravitasi Bumi.'],[54,'Lihat! Ada cahaya ungu di sisi gelapnya...'],[62,'Komandan Bayu: "Data tersimpan. Saatnya pulang, Astronot."'],[71,'🔥 Kapal jatuh telungkup supaya udara mengeremnya.'],[90,'Kapal berputar tegak. Mesin menyala lagi.'],[100,'🥢 Lengan menara bersiap menangkap kita!'],[104.5,'🛬 Tertangkap! Selamat, penerbanganmu sempurna.']];

/* ---------- kamera penumpang ---------- */
const _ka=new THREE.Vector3(),_kb=new THREE.Vector3(),_kc=new THREE.Color(0x03050d);let kaS=null;
function kamPenumpang(T,dt,t){const r=AXB.roket,y=PY+r.k.position.y,kx_=PX+r.k.position.x,kz_=PZ+r.k.position.z,a=t/1000;let f=60,s,g=0;
 if(T<-9){s='a';const u=a*.12+1;_ka.set(PX+Math.sin(u)*38,y+30,PZ+Math.cos(u)*38);_kb.set(PX,y+20,PZ)}else if(T<-1){s='b';_ka.set(PX+24,9,PZ+30);_kb.set(PX,PY+8+(T+9)*2,PZ);f=66}else if(T<6){s='c';_ka.set(PX+100,6,PZ+16);_kb.set(PX,y-34,PZ);f=68}
 else if(T<13){s='d';const u=.9+(T-6)*.09;_ka.set(PX+Math.sin(u)*104,y-62,PZ+Math.cos(u)*104);_kb.set(PX,y-40,PZ);f=66}else if(T<AXPIS+4){s='e';_ka.set(PX+34,y+44,PZ+44);_kb.set(PX,y-14-(T-13)*2,PZ);f=66}
 else if(T<27||T>=70&&T<98){s=T<27?'f':'g';_ka.set(kx_+(T<27?46:-52),y+(T<27?-16:26),kz_+(T<27?40:46));r.k.updateWorldMatrix(true,false);r.k.localToWorld(_kb.set(0,24,0));g=T<27?lk(25,26.6,T):1-lk(70.6,72,T)}else if(T<70){s='o';const o=ORB,u=(T-27)/43,q=OY;const w=.6+u*1.5;_ka.set(Math.sin(w)*44,q+13-u*9,Math.cos(w)*44);_kb.set(-Math.sin(w)*30*u,q+4+u*16,-Math.cos(w)*30*u);f=58;g=Math.max(1-lk(27,28.4,T),lk(68.6,69.9,T));
   if(o){o.k.rotation.set(Math.sin(a*.3)*.05,a*.06,-1.25);o.bm.rotation.set(.3,-1.75+a*.012,.1);const d=1000-u*520;o.bl.position.set(-Math.sin(2.05)*d*.93-60,70+u*70,-Math.cos(2.05)*d*.93);o.bl.scale.setScalar(.75+u*.6);o.bl.rotation.y=a*.02;_kc.setHex(0xffffff);o.an.position.copy(o.bl.position).add(_cp.copy(o.bl.position).setY(0).normalize().multiplyScalar(-80)).add(_cp.set(22,-28,0));o.an.material.opacity=lk(50,56,T)*(.6+.4*Math.sin(a*3))}}
 else{s='h';_ka.set(PX+58,PY+128,PZ+44);_kb.set(PX,y+22,PZ)}
 AXK_.style.opacity=Math.max(0,Math.min(1,g));const lompat=s!==kaS;kaS=s;if(lompat||s==='o')cam.position.copy(_ka);else cam.position.lerp(_ka,Math.min(1,dt*(s==='d'||s==='g'||s==='f'?14:4)));if(s==='f'||s==='g'||s==='d'||s==='e')cam.position.copy(_ka);cam.lookAt(_kb);if(Math.abs(cam.fov-f)>.1){cam.fov=f;cam.updateProjectionMatrix()}
 let tx='';for(const q of TKS)if(T>=q[0])tx=q[1];if(RK.tx!==tx){RK.tx=tx;$('axTeks').textContent=tx}return s==='o'}
const _cp=new THREE.Vector3();

/* ---------- latihan mini: sentrifugal dan isi bahan bakar ---------- */
{const e=document.createElement('div');e.id='axm';e.className='card';e.innerHTML='<b id="axmJ"></b><p id="axmT"></p><div id="axmB"><i></i><u></u></div><div id="axmR"><button type="button" id="axmX">Keluar</button><span id="axmN"></span><button type="button" id="axmO"></button></div>';document.body.appendChild(e);
 const h=document.createElement('div');h.id='axHud';h.className='card';h.innerHTML='<b id="axHT"></b><span id="axHS"></span><button type="button" id="axHK">🎥 Ikuti</button>';document.body.appendChild(h);const c=document.createElement('div');c.id='axTeks';document.body.appendChild(c);
 const st=document.createElement('style');st.textContent=`#axGelap{position:fixed;inset:0;background:#02040a;opacity:0;pointer-events:none;z-index:3;transition:opacity .35s}body.axc #axGelap{transition:none}
#axTeks{position:fixed;left:50%;bottom:max(26px,env(safe-area-inset-bottom));transform:translateX(-50%);width:max-content;max-width:min(88vw,640px);text-align:center;font:900 19px/1.3 Nunito,sans-serif;color:#fff;text-shadow:0 0 6px #02040a,0 1px 3px #02040a,0 0 14px #02040a;display:none;z-index:4;pointer-events:none}body.axc #axTeks{display:block}
body.axc #hud,body.axc #mm,body.axc #help,body.axc #prompt,body.axc .ibtn,body.axc #chat,body.axc #joy,body.axc #run,body.axc #jump,body.axc #talk,body.axc #ksBar{display:none!important}
#axHud{position:fixed;left:50%;bottom:98px;transform:translateX(-50%);display:none;align-items:center;gap:8px;padding:5px 6px 5px 14px;border-radius:26px;z-index:4;border-color:#7dd3fc;max-width:calc(100vw - 24px);white-space:nowrap}#axHud.on{display:flex}body.axc #axHud,body.axm #axHud,body.inbattle #axHud,body.tl #axHud,body.dlg #axHud{display:none!important}
#axHT{font:900 19px Nunito,sans-serif;color:#ffd23f;font-variant-numeric:tabular-nums}#axHS{font:800 12.5px Nunito,sans-serif;color:#dbeafe;overflow:hidden;text-overflow:ellipsis;max-width:190px}#axHK{font:900 13px Nunito,sans-serif;color:#fff;background:#0369a1;border:2px solid #7dd3fc;border-radius:22px;min-height:42px;padding:0 13px;cursor:pointer}#axHK.on{background:#ffd23f;color:#10335f}
body.touch #axHud{bottom:max(10px,env(safe-area-inset-bottom))}body.touch.axh #chat{bottom:74px!important}
#axm{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(520px,calc(100vw - 24px));padding:12px 16px;display:none;z-index:6;text-align:center;border-color:#ffd23f;touch-action:none;user-select:none;-webkit-user-select:none}body.axm #axm{display:block}#axmJ{font:900 18px Nunito,sans-serif;color:#ffd23f}#axmT{margin:3px 0 9px;font:700 14px/1.35 Nunito,sans-serif;color:#e2ecfb}
#axmB{position:relative;height:32px;border-radius:17px;background:linear-gradient(90deg,#1e3a5f,#334155);border:2px solid rgba(255,255,255,.4);overflow:hidden}#axmB i{position:absolute;top:0;bottom:0;background:#22c55e;border-radius:4px}#axmB u{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;background:#fff;border-radius:3px;box-shadow:0 0 8px #000}#axm.isi #axmB u{left:0!important;margin:0;background:linear-gradient(90deg,#38bdf8,#a5e4ff);opacity:.85}
#axmR{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px}#axmN{font:900 17px Nunito,sans-serif;color:#fff}#axmR button{font:900 15px Nunito,sans-serif;border-radius:24px;min-height:48px;padding:0 18px;cursor:pointer;touch-action:none;border:2px solid rgba(255,255,255,.45);background:transparent;color:#fff}#axmO{background:#ffd23f!important;color:#10335f!important;min-width:138px}#axmO:active{filter:brightness(1.15)}
body.axm #joy,body.axm #run,body.axm #jump,body.axm #talk,body.axm #prompt,body.axm #chat,body.axm .ibtn{display:none!important}
@media (orientation:portrait){body.touch #axHud{bottom:186px}}@media (max-height:430px){#axTeks{font-size:16px;bottom:14px}#axHud{padding:3px 4px 3px 11px}#axHT{font-size:16px}#axHS{font-size:11.5px;max-width:130px}#axHK{min-height:40px;padding:0 10px;font-size:12px}#axm{padding:8px 14px;bottom:8px}#axmT{margin:1px 0 6px;font-size:12.5px}#axmB{height:26px}#axmR{margin-top:7px}#axmR button{min-height:42px}}`;document.head.appendChild(st);
 [e,h].forEach(q=>q.addEventListener('pointerdown',v=>v.stopPropagation()));$('axHK').addEventListener('click',()=>{RK.kam=!RK.kam;RK.kp=pl.position.clone();SFX.click();axHud()});$('axmX').addEventListener('click',()=>axMiniTutup());
 const O=$('axmO'),tkn=v=>{v.preventDefault();v.stopPropagation();miniTekan()};O.addEventListener('pointerdown',v=>{try{O.setPointerCapture(v.pointerId)}catch(x){}tkn(v)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>O.addEventListener(n,()=>miniLepas()));O.addEventListener('contextmenu',v=>v.preventDefault());
 addEventListener('keydown',v=>{if(RK.mini&&v.code==='Space'){v.preventDefault();if(!v.repeat)miniTekan()}});addEventListener('keyup',v=>{if(RK.mini&&v.code==='Space')miniLepas()})}
function axMini(j){if(B||DRIVE||FLY)return;if(RIDE.on)rideOff();RK.mini={j,n:0,x:j==='isi'?0:.5,v:.62,a:.4,w:.2,tk:false,tg:0,sp:.5};document.body.classList.add('axm');$('axm').classList.toggle('isi',j==='isi');miniZona();miniGambar()}
function miniZona(){const m=RK.mini;if(m.j==='putar'){m.w=.25-m.n*.022;m.a=.06+Math.random()*(.88-m.w)}else{m.w=m.n?.12:.15;m.a=m.n?.8:.76;m.x=0}$('axmB').firstChild.style.cssText=`left:${m.a*100}%;width:${m.w*100}%`}
function miniGambar(){const m=RK.mini,p=m.j==='putar';$('axmJ').textContent=p?'🌀 Latihan Sentrifugal':'⛽ Isi '+(m.n?'Metana Cair':'Oksigen Cair');$('axmT').textContent=p?'Tekan saat jarum putih berada di daerah hijau.':'Tahan tombol, lalu lepas saat isinya sampai di daerah hijau.';$('axmO').textContent=p?'TEKAN!':'TAHAN';$('axmN').textContent=p?`${m.n}/5 · ${(1+m.n*.5).toFixed(1)} g`:`Tangki ${Math.min(2,m.n+1)}/2`}
function axMiniTutup(){RK.mini=null;document.body.classList.remove('axm')}
function miniHasil(ok){const m=RK.mini,p=m.j==='putar';if(ok){m.n++;SFX.benar();m.v+=.09;if(m.n>=(p?5:2)){const l=p?4:5;axMiniTutup();SFX.menang();if(RS.ax.i===l)axMaju();else{toast('Hebat! 🎉','Latihan ulang selesai')}return}}else{SFX.fail();if(p)m.n=Math.max(0,m.n-1);floatTxt(p?'Meleset!':m.x>m.a?'Kelebihan!':'Belum penuh!','#fca5a5')}miniZona();miniGambar()}
function miniTekan(){const m=RK.mini;if(!m||m.tg>0)return;if(m.j==='isi'){m.tk=true;return}m.tg=.35;miniHasil(m.x>=m.a&&m.x<=m.a+m.w)}
function miniLepas(){const m=RK.mini;if(!m||!m.tk)return;m.tk=false;if(m.x>.04)miniHasil(m.x>=m.a&&m.x<=m.a+m.w)}
function miniTick(dt){const m=RK.mini;if(!m)return;if(m.tg>0)m.tg-=dt;if(m.j==='putar'){m.d=m.d||1;m.x+=m.d*m.v*dt;if(m.x>1){m.x=1;m.d=-1}if(m.x<0){m.x=0;m.d=1}$('axmB').lastChild.style.cssText=`left:${m.x*100}%`}
 else{if(m.tk){m.x+=dt*(.16+m.x*.42);if((m.bu=(m.bu||0)-dt)<=0){m.bu=.22;axBip(240+m.x*420,.06,.06)}if(m.x>=1){m.x=1;miniLepas();return}}$('axmB').lastChild.style.cssText=`width:${m.x*100}%`}}

/* ---------- pil hitung mundur ---------- */
const mmssA=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0'),axTs=T=>'T'+(T<0?'−':'+')+mmssA(Math.abs(T<0?Math.ceil(-T):T)),axSt=T=>T<-24?'Awak naik ke roket':T<-7?'Lengan menara membuka':T<0?'Mesin bersiap':T<AXPIS?'Lepas landas!':T<44?'Pendorong berbalik':T<58?'Pendorong mendarat':T<70?'Kapal di orbit':T<104?'Kapal pulang':'Selesai';
function axHud(){const p=pl.position,d=Math.hypot(p.x-PX,p.z-PZ),L=RK.L&&RK.T<111,on=started&&(L?d<330&&p.z<230:diAx(p)&&d<260)&&!RK.naik&&!RK.mini&&!B&&!ACT&&!PANEL&&!dlgOpen&&!DRIVE&&!FLY&&$('start').classList.contains('hide');$('axHud').classList.toggle('on',on);document.body.classList.toggle('axh',on);if(!on){RK.kam=RK.kam&&dlgOpen;return}
 $('axHT').textContent='🚀 '+(L?axTs(RK.T):mmssA(axSisa()));$('axHS').textContent=L?axSt(RK.T):'Peluncuran berikutnya';$('axHK').classList.toggle('on',RK.kam);$('axHK').textContent=RK.kam?'🎥 Lepas':L?'🎥 Ikuti':'🎥 Lihat'}
function axPapan(){const T=RK.L?RK.T:-axSisa(),s=RK.L?axTs(T):mmssA(axSisa()),k=s+axSt(T);if(RK.pk===k)return;RK.pk=k;const g=AXB.papanC.getContext('2d'),w=512,h=256;g.fillStyle='#050d20';g.fillRect(0,0,w,h);g.strokeStyle='#d9a521';g.lineWidth=6;g.strokeRect(5,5,w-10,h-10);g.textAlign='center';g.fillStyle='#7dd3fc';g.font='900 34px Nunito,Arial,sans-serif';g.fillText(RK.L?'PILAR MAS 1':'PELUNCURAN BERIKUTNYA',w/2,54,w-40);g.fillStyle=RK.L&&T<0&&T>-11?'#ff6b5e':'#ffd23f';g.font='900 112px Nunito,Arial,sans-serif';g.fillText(s,w/2,162,w-40);g.fillStyle='#fff';g.font='800 32px Nunito,Arial,sans-serif';g.fillText(RK.L?axSt(T):'Roket siap di landasan',w/2,220,w-40);AXB.papanT.needsUpdate=true}

/* ---------- detak pangkalan ---------- */
const axJarak=p=>Math.hypot(Math.max(AXB.x0-p.x,0,p.x-AXB.x1),Math.max(AXB.z0-p.z,0,p.z-AXB.z1));
function axTick(dt,t){const p=pl.position,T=axWaktu(),jr=axJarak(p);RK.d=Math.hypot(p.x-PX,p.z-PZ);
 if(RK.naik){if(!RK.L||RK.L.t0!==RK.naik.n&&Math.abs(RK.L.t0-RK.naik.n)>3)axTurun(false);else if(T>=107)axTurun(true);else{const o=T>=27&&T<70;if(o!==RK.naik.or){RK.naik.or=o;orbit(o)}RK.or=o?1:0;pl.visible=false;p.set(PX,o?PY+900:Math.min(PY+AXB.roket.k.position.y+28,1400),PZ);vy=0}}
 if((RK.tV-=dt)<=0){RK.tV=.35;const ada=p.z>-760&&jr<(GFX.r?230:640);AXB.G.visible=ada;if(ada){const f=(GFX.r?.5:GFX.g?1.15:.85);AXB.area.forEach(a=>{a.g.visible=!RK.naik&&Math.hypot(a.x-p.x,a.z-p.z)<a.d*f||FLY&&Math.hypot(a.x-p.x,a.z-p.z)<a.d*1.3*f})}axHud();const dl=Math.min(Math.hypot(p.x+240,p.z-121),Math.hypot(p.x-AXB.kendali[0],p.z-AXB.kendali[1]));if(ada&&dl<150)axPapan();
  const s=RS.ax.i;SCD.forEach(q=>q.m.visible=s===2&&!RS.ax.s.includes(q.i)&&ada);BTB.forEach(q=>q.m.visible=s===3&&!RS.ax.s.includes(q.i)&&ada);
  if(started&&s===1&&ada)for(const q of AXT)if(!RS.ax.s.includes(q[0])&&Math.hypot(q[1]-p.x,q[2]-p.z)<q[3]&&p.y<6){RS.ax.s.push(q[0]);SFX.coin();rtoast(`✅ ${RS.ax.p+1}/5 ${q[4]}`,q[5]);axMaju();break}
  const L=kisahKini();if(L&&L.t==='astro'&&axLulus()){RS.al.p=1;storyCheck()}}
 if(!AXB.G.visible){gemuruh(0);if(ASAP.L.length)asapTick(dt);return}
 axPose(T);if(T>-900)axAman(T,p);axEfek(T,dt,RK.d);ujiTick(dt);asapTick(dt);miniTick(dt);
 // benda yang selalu bergerak
 AXB.putar.forEach(([m,s,v])=>{m.rotation[s]+=v*dt});if(jr<130){AXB.derek[0].position.z=4+Math.sin(t/9000)*9;AXB.derek[1].position.x=Math.sin(t/7000)*17;AXB.cincin.forEach((m,i)=>{m.position.x=-26+((t/1000*.7+i*13)%52);m.rotation.x=t/2600});AXB.robot.forEach((r,i)=>{const a=t/1000+i*1.9;r.rotation.y=Math.sin(a*.6)*.5;r.l.rotation.x=-.25+Math.sin(a*.9)*.22;r.l2.rotation.x=.15+Math.sin(a*1.3)*.3;if(!GFX.r&&Math.sin(a*.9)<-.4&&Math.random()<dt*14&&Math.hypot(p.x-AXB.pabrik[0],p.z-AXB.pabrik[1])<60){const q=AXB.pabrik;ptk(q[0]-17+i*14+Math.sin(r.rotation.y)*-4,4.6,q[1]+4,{sel:'garis',c:0xffffff,c1:0xffa53a,v:[(Math.random()-.5)*5,2+Math.random()*3,(Math.random()-.5)*5],g:9,t:.5,s:.2})}})}
 {const m=RK.mini&&RK.mini.j==='putar'?RK.mini:null,mau=m?1.1+m.n*.75:.28;RK.sv=(RK.sv||0)+(mau-(RK.sv||0))*Math.min(1,dt*1.2);AXB.lengS.rotation.y+=RK.sv*dt}
 [SCD,BTB].forEach(Q=>Q.forEach(q=>{if(!q.m.visible)return;q.m.rotation.y=t/700+q.i;q.m.position.y=q.y+Math.sin(t/500+q.i)*.15;if(DRIVE||FLY||B||NG.air||RIDE.on&&Q===BTB)return;const dy=Q===BTB?p.y+1.3-q.m.position.y:0;if(Math.hypot(q.x-p.x,q.z-p.z)<1.9&&Math.abs(dy)<1.7&&!RS.ax.s.includes(q.i)){q.m.visible=false;RS.ax.s.push(q.i);SFX.coin();burst(q.x,q.m.position.y,q.z,12,Q===BTB?0x7dd3fc:0xffd23f,3);floatTxt(`${RS.ax.p+1}/${AXS[RS.ax.i].g}`,'#ffe08a');axMaju()}}));
 // gravitasi ringan di dalam kubah
 if(!onG&&!FLY&&!DRIVE&&!B&&!NG.air&&!RK.naik&&Math.hypot(p.x-AXB.kubah[0],p.z-AXB.kubah[1])<AXB.kubah[2]-1)vy+=16.4*dt;
 if(RK.kam&&RK.kp&&Math.hypot(p.x-RK.kp.x,p.z-RK.kp.z)>.6){RK.kam=false;axHud()}
 if(started&&playing&&!RS.v216){RS.v216=1;rsave();if(RS.intro&&RS.lv>1)POPS.push(()=>say('🚀 BARU! Pangkalan Antariksa',`Roket <b>PILAR MAS 1</b> setinggi 124 meter berdiri di sebelah barat Pilar Mas! Ikuti jalan depan ke arah barat sampai gerbang roket.<br>Ikuti <b>Program Astronot</b>, tonton peluncuran, lalu terbang mengitari Bumi. Semua level boleh ikut.${RS.lv>=MAXLV?'<br>🌙 Untukmu yang sudah Level 100, <b>Bab 15</b> juga sudah terbuka.':''}`,[{t:'Ayo ke sana! 🚀',p:1}]))}}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);axTick(dt,t)}}
{const f=rpgBusyF;rpgBusyF=function(){return f()||!!RK.naik||!!RK.mini}}
{const f=rpgNearF;rpgNearF=function(p){if(RK.naik||RK.mini){near=null;return}f(p)}}

/* ---------- kamera & langit (dipanggil paling akhir tiap bingkai) ---------- */
const _tl=new THREE.Vector3(0,60,0);
function axLangit(dt,t,p){if(GFX.r&&AXB.G.visible&&diAx(p)){const a=scene.fog;a.near=130;a.far=320;if(cam.far!==340){cam.far=340;cam.updateProjectionMatrix()}}
 let fov=60;if(RK.naik&&RK.L){const o=kamPenumpang(RK.T,dt,t);fov=cam.fov;if(cam.far!==1600){cam.far=1600;cam.updateProjectionMatrix();RK.fj=1}if(o){scene.background.copy(_kc.setHex(0x03050d));scene.fog.color.copy(_kc);scene.fog.near=5000;scene.fog.far=9000;hemi.intensity=.22;sun.intensity=1.15;sun.color.setHex(0xffffff);RK.fk=1}else{if(RK.fk){RK.fk=0;scene.fog.near=140;scene.fog.far=720}const q=lk(500,1500,cam.position.y)*.85;if(q>0){scene.background.lerp(_kc.setHex(0x0a1a3c),q);scene.fog.color.lerp(_kc,q)}}}
 else{if(RK.fk){RK.fk=0;scene.fog.near=140;scene.fog.far=720}kaS=null;
  if(RK.mini){const k=RK.mini.j==='putar'?[AXB.sentri[0]+19,8.5,AXB.sentri[1]+17,AXB.sentri[0],2.5,AXB.sentri[1]]:[AXB.tangki[0]+34,13,AXB.tangki[1]+40,AXB.tangki[0]-4,11,AXB.tangki[1]-6];cam.position.lerp(_ka.set(k[0],k[1],k[2]),Math.min(1,dt*5));cam.lookAt(k[3],k[4],k[5])}
  else if(RK.kam&&!B&&!PANEL&&!FLY&&!DRIVE){const T=RK.T,r=AXB.roket,s=T>=70||T>AXPIS&&T<30?r.k:r.b;_ka.set(PX+s.position.x,PY+s.position.y+(s===r.b?T<AXPIS?52:34:24),PZ+s.position.z);RK.tl=RK.tl||_ka.clone();RK.tl.lerp(_ka,Math.min(1,dt*(T>0&&T<AXPIS?12:3)));const d=RK.tl.distanceTo(p),a=Math.atan2(p.x-PX,p.z-PZ);const q=AXB.tribun;if(Math.abs(p.x-q[0])<9&&Math.abs(p.z-q[1])<14)cam.position.set(q[0]-11,5,p.z);else cam.position.set(p.x-Math.sin(a)*1.6,p.y+2.4,p.z-Math.cos(a)*1.6);cam.lookAt(RK.tl);fov=Math.max(20,Math.min(66,2*Math.atan(86/d)*57.3));if(cam.far!==1600){cam.far=1600;cam.updateProjectionMatrix();RK.fj=1}}
  else{RK.tl=null;if(diAx(p)&&!B&&!PANEL&&!ACT&&!FLY&&!DRIVE&&!NG.air&&p.y<20){RK.ang=Math.min(1,(RK.ang||0)+dt*.8)}else RK.ang=Math.max(0,(RK.ang||0)-dt*2);if(RK.ang>0)cam.rotateX(.2*RK.ang*Math.max(0,1-KDG*1.6));if(RK.fj){RK.fj=0;cam.far=CF0;cam.updateProjectionMatrix()}}}
 if(!RK.naik){const f=RK.kam?cam.fov+(fov-cam.fov)*Math.min(1,dt*4):60+6*(RK.ang||0);if(Math.abs(cam.fov-f)>.02){cam.fov=f;cam.updateProjectionMatrix()}}}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);axLangit(dt,t,p)}}

/* ---------- helikopter dan naga: wilayah terbang dan benda tinggi ---------- */
{const f=heliIn;heliIn=(x,z)=>f(x,z)||x>AXB.x0-14&&x<-120&&z>AXB.z0-14&&z<AXB.z1+14}
const axTinggi=(x,z,y)=>{if(x>AXB.x1||x<AXB.x0||y<6)return false;if(y<150&&(!RK.L||RK.T<4||RK.T>50)&&Math.hypot(x-PX,z-PZ)<8)return true;for(const[a,b,r,h]of AXB.tinggi)if(y<h&&Math.hypot(x-a,z-b)<r){if(a===AXB.menara[0])return Math.abs(x-a)<8&&Math.abs(z-b)<8;return true}return false};
{const f=heliBlocked;heliBlocked=(x,z,y,h)=>f(x,z,y,h)||axTinggi(x,z,y)}
{const f=nagaHalang;nagaHalang=(x,z,y)=>f(x,z,y)||axTinggi(x,z,y)}

/* ---------- peta kecil ---------- */
const AXC=document.createElement('canvas');AXC.width=328;AXC.height=258;
{const f=benuaMM;benuaMM=function(){const p=pl.position;if(!(p.x<AXB.x1+1&&p.z>-125&&p.z<210))return f();const c=P2((AXB.x0+AXB.x1)/2,Math.max(-10,Math.min(90,p.z)));MMO[0]=c[0]-QX-180-158/k;MMO[1]=Math.round(c[1]-QY-100-123/k);
  const X=x=>mx(P2(x,0)[0]),Y=z=>my(P2(0,z)[1]),ky=MMO[1];if(AXC.k!==ky){AXC.k=ky;const g=AXC.getContext('2d'),R_=(x0,x1,z0,z1,w)=>{g.fillStyle=w;g.fillRect(X(x0),Y(z0),X(x1)-X(x0),Y(z1)-Y(z0))},B_=(k,w,d,c)=>{const q=AXB[k];R_(q[0]-w/2,q[0]+w/2,q[1]-d/2,q[1]+d/2,c)},O=(k,r,c)=>{const q=AXB[k];g.fillStyle=c;g.beginPath();g.arc(X(q[0]),Y(q[1]),(X(r)-X(0)),0,7);g.fill()};
   g.fillStyle='#4d7a46';g.fillRect(0,0,328,258);R_(AXB.x0,AXB.x1,AXB.z0,AXB.z1,'#7fb35c');R_(-318,-150,102,116,'#8b8f96');R_(-220,-210,-42,152,'#8b8f96');R_(-299,-281,-39,102,'#c9ccd0');O('pad',48,'#d5d7da');O('pad',7,'#dc2626');O('plaza',20,'#f0e0b8');O('plaza',6,'#38bdf8');B_('hanggar',60,46,'#10335f');B_('pabrik',62,42,'#3b5a86');B_('kendali',40,24,'#10335f');B_('galeri',36,24,'#6d28d9');B_('asrama',34,14,'#0ea5e9');O('kubah',19,'#94a3b8');O('sentri',13,'#cbd5e1');B_('tangki',70,42,'#e5e7eb');B_('tribun',14,24,'#facc15');O('radar',9,'#f8fafc');R_(-376,-328,-102,-18,'#1d4ed8');R_(-371,-359,83,95,'#374151');g.strokeStyle='#d9a521';g.lineWidth=3;g.strokeRect(X(AXB.x0),Y(AXB.z0),X(AXB.x1)-X(AXB.x0),Y(AXB.z1)-Y(AXB.z0))}
  mg.drawImage(AXC,0,0);TP.forEach(T=>{if(T.id==='antariksa')dot(T.x,T.z,RS.tp.includes(T.id)?'#38bdf8':'#94a3b8',5,'#fff')});return true}}
AXB.uk=RK;
