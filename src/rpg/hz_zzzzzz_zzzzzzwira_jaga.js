/* =====================================================================
   SKUADRON JAGA — saat Nox menyerang kapal, robot pesawat yang tidak dikemudikan terbang dan bertempur sendiri.
     o.jg   null = terparkir / dikemudikan; {f:'naik'|'tempur'|'pulang'|'turun'} = sedang bertugas
     naik   tegak dari geladak (letak setempat kapal, jadi ikut kapal yang bergerak) lalu maju ke haluan
     tempur pesawat menyerang sambil lewat; robot mengitari musuh, menembak, dan menebas; SATRIA jadi Benteng melawan induk Nox
     pulang kembali ke atas tempat parkirnya, jadi pesawat, lalu turun
   Tiap HP menghitung sendiri, seperti musuhnya. Tembakan jaga tidak menambah skor dan lebih lemah dari tembakan pemain.
   ===================================================================== */
const WJA={k:.07,rudal:.3,sinar:1,tebas:1.1};// kerusakan: musuh kecil punya nyawa 1
const _wja=new THREE.Vector3(),_wjb=new THREE.Vector3(),_wjc=new THREE.Vector3();
const wjPerang=()=>KI.raid&&!KI.selesai&&KI.T>-21&&KI.T<KIDUR-6;
const wjLain=o=>WI.U.filter(q=>q!==o&&(q.jg||q===WI.on));
function wjSasar(o){let b=null,s=1e9;for(const e of wiMusuh()){if(e.lari)continue;const n=Math.hypot(e.x-o.x,e.y-o.y,e.z-o.z)+wjLain(o).filter(q=>q.jg&&q.jg.e===e).length*130+(e===WI.sasar?90:0)+(e.besar?wiF(o).j==='benteng'?-300:wiF(o).j==='pesawat'?170:60:0)+(e===o.jg.e?-40:0);if(n<s){s=n;b=e}}return b}
function wjMulai(o){const J=o.jg={f:'naik',t:0,e:null,cp:0,ub:5+Math.random()*5,ct:1,cr:4+o.i*2,cs:7+o.i*2.5,cb:3,n:0,pu:Math.random()*6.28,ar:o.i%2?1:-1};
 if(o.dek){J.a=o.dek[0];J.b=o.dek[1];J.dh=o.dek[2]}else{[J.a,J.b]=kiLok(o.x,o.z);J.dh=beda(o.h,KI.h)}J.y=0;J.v=0;o.dek=null;o.vx=o.vy=o.vz=0;o.tb=0;wiHalangDek(o);kiBunyi('semprot',.9,o.x,o.y,o.z,{r:.6});
 if(!WI.kabar&&KI.on){WI.kabar=1;kiPesan('🤖 Skuadron robot lepas landas!',6)}}
function wjParkir(o){const g=o.jg;o.jg=null;if(g)g.e=null;o.bn.verb='Naik ';o.bn.btn='NAIK';o.tunggu=o.tunggu||0;wiPulangkan(o)}
/* ---------- senjata ---------- */
function wjTembak(o,dt){const J=o.jg,e=J.e&&!J.e.mati?J.e:null,rob=wiF(o).j!=='pesawat',bt=wiF(o).j==='benteng',dekat=o.dekat;o.tb=Math.max(0,o.tb-dt);J.ct-=dt;J.cr-=dt;J.cs-=dt;J.cb-=dt;
 if(J.isi>0){J.isi-=dt;o.tb=.6;const a=wiUlu(o,0,_wja);if(!GFX.r&&Math.random()<dt*60)ptk(a.x+serak(5),a.y+serak(5),a.z+serak(5),{c:0xffffff,c1:o.K.w,t:.22,s:2.4,s1:.3,a:.9});
  if(J.isi<=0&&e){const u=wiUlu(o,0,new THREE.Vector3()),d=_wjb.set(e.x,e.y,e.z).sub(u),L=d.length();d.divideScalar(L);const m=WIM[1];m.position.copy(u);m.lookAt(_wjc.copy(u).add(d));m.L=L;m.w=bt?4.6:2.2;m.t=.5;m.visible=true;m.material.uniforms.c.value.setHex(o.K.w);if(bt)o.sent=1;kiBunyi('meriam',.8,u.x,u.y,u.z,{r:.75});const v=_wjc.set(e.x,e.y,e.z);ledakFX(v,e.besar?16:9,o.K.w);kiLuka(e,e.besar?WJA.sinar*(bt?7:3):WJA.sinar,v.clone())}}
 if(!e||o.tf||J.sl)return;const X=e.x-o.x,Y=e.y-o.y-wiTg(o),Z=e.z-o.z,D=Math.hypot(X,Y,Z),c=(X*Math.sin(o.h)+Z*Math.cos(o.h))/(Math.hypot(X,Z)||1);if(D>290||c<(rob?.8:.9))return;
 // rentetan tembakan lalu jeda
 if(J.ct<=0&&WI.B.length<64&&!(J.isi>0)){J.n++;J.ct=J.n%7?.13:1+Math.random()*1.3;o.tb=.6;o.rfl=1;const a=wiUlu(o,J.n,new THREE.Vector3()),d=new THREE.Vector3(e.x+(e.vx||0)*D/340,e.y+(e.vy||0)*D/340,e.z+(e.vz||0)*D/340).sub(a).normalize();wiPeluru(a,{d,e,v:340,c:o.K.w,w:.75,l:11,k:WJA.k,jg:1});if(dekat||!GFX.r)ptk(a.x+d.x,a.y+d.y,a.z+d.z,{sel:'bintang',c:0xffffff,c1:o.K.w,t:.09,s:4,s1:1.5,a:.85});if(J.n%3===0)kiBunyi('meriam',.16,a.x,a.y,a.z,{r:1.75})}
 if(J.cr<=0&&WI.B.length<54){J.cr=12+Math.random()*5;const n=bt?8:GFX.r?2:4,h=o.h,L=wiMusuh().filter(q=>!q.lari);for(let i=0;i<n;i++){const s=i%2?1:-1,a=_wja.set(o.x+Math.cos(h)*s*(4+i*.5),o.y+wiTg(o)+(bt?10:4),o.z-Math.sin(h)*s*(4+i*.5));wiPeluru(a,{d:new THREE.Vector3(Math.sin(h)*.8+Math.cos(h)*s*.5,.5+Math.random()*.3,Math.cos(h)*.8-Math.sin(h)*s*.5).normalize(),e:i<2?e:L[i%L.length],v:46+i*3,c:0xffb050,w:.9,l:5,k:WJA.rudal,rudal:1,u:4.2,jg:1})}kiBunyi('semprot',.7,o.x,o.y,o.z,{r:.9})}
 if(rob&&J.cs<=0&&!WIM[1].visible&&D<260){J.cs=(bt?7:11)+Math.random()*4;J.isi=.45;o.rfl=0;kiBunyi('isi',.6,o.x,o.y,o.z,{r:1.5})}
 if(wiF(o).j==='robot'&&!e.besar&&J.cb<=0&&D<110&&D>16&&!(J.isi>0)){J.cb=9+Math.random()*5;J.sl={t:0}}}
/* ---------- terbang ---------- */
// tinggi terendah di suatu titik: di atas geladak dan menara kapal, di atas daratan, di atas laut
const wjDasar=(x,z)=>{const[a,b]=kiLok(x,z);if(KI.a>=0&&Math.abs(a)<98&&Math.abs(b)<178)return kiDek()+(a>18&&a<64&&Math.abs(b+3)<42?52:16);return Math.max(PNTI.SL+12,wiLaut(x,z)?0:groundAt(x,z,400)+14)};
function wjGerak(o,dt,vx,vy,vz,k){const q=Math.min(1,dt*k);// menjauh dari kawan dan dari induk Nox
 for(const w of wjLain(o)){const X=o.x-w.x,Y=o.y-w.y,Z=o.z-w.z,D=Math.hypot(X,Y,Z)||1,R=wiF(o).j==='benteng'||wiF(w).j==='benteng'?62:36;if(D<R){const f=(1-D/R)*60;vx+=X/D*f;vy+=Y/D*f*.6+(o.i>w.i?6:-3);vz+=Z/D*f}}
 const I=KI.induk;if(I){const X=o.x-I.x,Z=o.z-I.z,D=Math.hypot(X,Z)||1;if(D<104&&Math.abs(o.y+10-I.y)<50){const f=(1-D/104)*170;vx+=X/D*f;vz+=Z/D*f;vy-=8}}
 o.vx+=(vx-o.vx)*q;o.vy+=(vy-o.vy)*q;o.vz+=(vz-o.vz)*q;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;const d=wjDasar(o.x,o.z)+(wiF(o).j==='benteng'?6:0);if(o.y<d){o.y+=Math.min(d-o.y,dt*42);if(o.vy<0)o.vy=0}const atap=KI.y+190;if(o.y>atap)o.y-=Math.min(o.y-atap,dt*30)}
function wjTempur(o,dt){const J=o.jg,S=wiS(o),j=wiF(o).j,p=j==='pesawat';if((J.cp-=dt)<=0||J.e&&(J.e.mati||J.e.lari)){J.cp=2.4+Math.random();J.e=wjSasar(o)}const e=J.e;
 // tebasan: meluncur ke musuh kecil lalu menyabet
 if(J.sl){const q=J.sl;q.t+=dt/.8;if(e&&!e.mati&&q.t<.42){_wja.set(e.x-o.x,e.y-o.y-wiTg(o),e.z-o.z);const D=_wja.length()||1,v=D>12?Math.min(150,D*5):0;o.vx=_wja.x/D*v;o.vy=_wja.y/D*v;o.vz=_wja.z/D*v;o.h+=beda(Math.atan2(_wja.x,_wja.z),o.h)*Math.min(1,dt*12)}
  if(q.t>.4&&!q.k){q.k=1;const v=_wjb.set(o.x+Math.sin(o.h)*11,o.y+wiTg(o)+1,o.z+Math.cos(o.h)*11);wiSabet(o,v.clone());kiBunyi('petir',.5,v.x,v.y,v.z,{r:1.5});if(e&&!e.mati&&Math.hypot(e.x-v.x,e.y-v.y,e.z-v.z)<30)kiLuka(e,WJA.tebas,_wjc.set(e.x,e.y,e.z).clone())}
  if(q.t>=1)J.sl=null;wjGerak(o,dt,o.vx*.9,o.vy*.9,o.vz*.9,1);return}
 // berganti wujud supaya pertempuran beragam
 if((J.ub-=dt)<=0&&!o.tf&&!(J.isi>0)){const F=o.K.F,I=KI.induk&&KI.induk.masuk&&!KI.induk.mati,ada=F.map((f,i)=>i).filter(i=>i!==o.md&&o.F[i]&&(F[i].j!=='benteng'||I)),bt=ada.find(i=>F[i].j==='benteng');if(ada.length){const m=bt!==undefined&&!J.bt?bt:ada[Math.random()*ada.length|0];J.ub=F[m].j==='benteng'?32:p||F[m].j!=='pesawat'?13+Math.random()*7:8+Math.random()*4;if(F[m].j==='benteng')J.bt=1;wiUbah(o,m)}else J.ub=4}
 let gx,gy,gz,v=S.v;
 if(!e){J.pu+=dt*.3*J.ar;const R=150+o.i*16;gx=KI.x+Math.sin(J.pu)*R;gz=KI.z+Math.cos(J.pu)*R*1.25;gy=KI.y+62+o.i*11;v=Math.min(v,56)}
 else if(p){if(J.lw>0)J.lw-=dt;const D=Math.hypot(e.x-o.x,e.y-o.y,e.z-o.z);if(!(J.lw>0)&&D<(e.besar?125:48)){J.lw=1.7+Math.random()*1.1;const s=(Math.random()<.5?-1:1)*(e.besar?1.25:.7);J.q=[o.x+Math.sin(o.h+s)*230,Math.min(KI.y+150,o.y+20+Math.random()*30),o.z+Math.cos(o.h+s)*230]}
  if(J.lw>0)[gx,gy,gz]=J.q;else{gx=e.x+(e.vx||0)*.4;gy=e.y-5;gz=e.z+(e.vz||0)*.4}v=S.v*1.15}
 else{J.pu+=dt*.42*J.ar;const R=e.besar?j==='benteng'?205:150:72,a=J.pu;gx=e.x+Math.sin(a)*R;gz=e.z+Math.cos(a)*R;gy=e.y-wiTg(o)+(e.besar?6:10)+Math.sin(J.pu*1.7)*14}
 const X=gx-o.x,Y=gy-o.y,Z=gz-o.z,D=Math.hypot(X,Z)||1;
 if(p){const b=beda(Math.atan2(X,Z),o.h);o.h+=jepit(b,-S.b*1.15*dt,S.b*1.15*dt);const q=v*(.62+.38*Math.max(0,Math.cos(b)));wjGerak(o,dt,Math.sin(o.h)*q,jepit(Y*.8,-32,32),Math.cos(o.h)*q,2.2)}
 else{const q=Math.min(v*1.35,D*1.1);wjGerak(o,dt,X/D*q+(e&&e.vx||0)*.5,jepit(Y*.9,-26,26),Z/D*q+(e&&e.vz||0)*.5,1.7);const h=e?Math.atan2(e.x-o.x,e.z-o.z):Math.atan2(o.vx,o.vz);o.h+=jepit(beda(h,o.h),-S.b*.7*dt,S.b*.7*dt)}}
function wiJaga(o,dt){const J=o.jg,p=pl.position;J.t+=dt;o.dekat=Math.hypot(p.x-o.x,p.z-o.z)<170;const hl=o.h;let ud=true;
 if(J.f==='naik'){// tegak dulu, lalu meluncur ke haluan
  J.y+=dt*(J.t<.5?2:Math.min(24,4+J.t*9));if(J.t>1.5){J.v=Math.min(62,J.v+dt*34);J.b+=J.v*dt}J.dh*=Math.exp(-dt*2);const x0=o.x,y0=o.y,z0=o.z;[o.x,o.z]=kiDunia(J.a,J.b);o.y=kiDek()+J.y;o.h=KI.h+J.dh;if(dt>0&&J.t>dt*1.5){o.vx=jepit((o.x-x0)/dt,-120,120);o.vy=jepit((o.y-y0)/dt,-40,40);o.vz=jepit((o.z-z0)/dt,-120,120)}ud=J.y>4;if(J.t<.9&&Math.random()<dt*14)dustFX(o.x,o.z,3);if(J.t>3.4&&J.y>32)J.f='tempur'}
 else if(J.f==='tempur'){if(!wjPerang()||o.tunggu>0){J.f='pulang';J.e=null;J.sl=null;J.isi=0}else{wjTempur(o,dt);wjTembak(o,dt)}}
 if(J.f==='pulang'){o.tb=0;const[a,b]=kiDunia(...o.K.dek),X=a-o.x,Z=b-o.z,D=Math.hypot(X,Z)||1,Y=kiDek()+34-o.y,S=wiS(o),pes=wiF(o).j==='pesawat';if(!o.tf&&!pes&&D<130&&o.F[0])wiUbah(o,0);
  const v=Math.min(82,D*1.1),A=D>18?Math.atan2(X,Z):KI.h;o.h+=jepit(beda(A,o.h),-2.4*dt,2.4*dt);const l=J.la||[KI.x,KI.z],kx=jepit((KI.x-l[0])/Math.max(dt,.001),-45,45),kz=jepit((KI.z-l[1])/Math.max(dt,.001),-45,45);J.la=[KI.x,KI.z];wjGerak(o,dt,X/D*v+kx,jepit(Y,-24,26),Z/D*v+kz,2.6);
  if(D<7&&Math.abs(Y)<9&&!o.tf&&pes){J.f='turun';J.t=0;[J.a,J.b]=kiLok(o.x,o.z);J.y=o.y-kiDek();J.dh=beda(o.h,KI.h)}else if(J.t>9999||wjPerang()&&!(o.tunggu>0)&&D>60)J.f='tempur'}
 else if(J.f==='turun'){const k=1-Math.exp(-dt*1.8);J.a+=(o.K.dek[0]-J.a)*k;J.b+=(o.K.dek[1]-J.b)*k;J.dh*=Math.exp(-dt*2.2);const[u,w]=kiLok(p.x,p.z),orang=Math.hypot(u-o.K.dek[0],w-o.K.dek[1])<8.2&&Math.abs(p.y-kiDek())<5&&!WI.on;// ada orang di bawah: menunggu dulu
  if(orang&&J.y<13){J.y+=(13-J.y)*Math.min(1,dt*2);if(!J.min){J.min=1;toast(o.K.n+' mau mendarat','Mundur sedikit dari kotak parkirnya')}}else J.y-=dt*Math.max(1.6,Math.min(11,J.y*.8));[o.x,o.z]=kiDunia(J.a,J.b);o.y=kiDek()+Math.max(0,J.y);o.h=KI.h+J.dh;o.vx=o.vz=0;o.vy=-4;ud=J.y>4;
  if(J.y<=0){const t=o.tunggu;dustFX(o.x,o.z,14);kiBunyi('pukul',.7,o.x,o.y,o.z,{r:.5});wjParkir(o);o.tunggu=t>0?25:0;return}}
 const sp=Math.hypot(o.vx,o.vz),rob=wiF(o).j!=='pesawat',s=Math.sin(o.h),c=Math.cos(o.h),mj=o.vx*s+o.vz*c,bh=beda(o.h,hl)/Math.max(dt,.001),e=J.e;o.sp=sp;const tu=e&&o.tb>0?jepit(Math.atan2(e.y-o.y-wiTg(o),Math.hypot(e.x-o.x,e.z-o.z)),-.8,.9):0;
 o.g.position.set(o.x,o.y,o.z);o.g.rotation.y=o.h;
 wiPose(o,rob?{ud:1,lari:jepit(mj/45,0,1),angguk:jepit(mj*.011,-.25,.75),miring:jepit(-(o.vx*c-o.vz*s)*.012,-.4,.4),tb:o.tb>0,tu,tebas:J.sl?J.sl.t:-1}:{ud:ud?1:0,angguk:jepit(-o.vy*.017,-.5,.42),miring:jepit(-bh*.52,-.95,.95)*Math.min(1,sp/30)},dt);
 wiUbahTick(o,dt);if(o.g.visible&&(!GFX.r||o.dekat))wiJet(o,J.f==='turun'?.5:.45+Math.min(1,sp/90)+(J.f==='naik'?.5:0),o.vx,o.vy,o.vz,o.y-40)}
/* ---------- berangkat dan pulang ---------- */
function wjTick(dt,dk){const jauh=dk>(GFX.r?420:900);if(!KI.raid)WI.kabar=0;for(const o of WI.U){if(o===WI.on||!o.F[0]){if(o.jg)o.jg=null;continue}
  if(o.jg){if(jauh)wjParkir(o);continue}if(!(o.tunggu>0&&(o.tunggu-=dt)>0)&&wjPerang()&&!jauh&&playing&&o.dek&&!o.tf&&(!KI.selesai)){const d=Math.hypot(pl.position.x-o.x,pl.position.z-o.z);// menunggu sebentar kalau pemain berdiri di dekatnya, siapa tahu mau naik
   if((WI.jl=WI.jl||0)<=0&&(d>13||KI.T>14||Math.abs(pl.position.y-o.y)>4)){WI.jl=1.3;wjMulai(o)}}}WI.jl=(WI.jl||0)-dt}
// memanggil robot yang sedang bertempur supaya bisa dinaiki
function wjPanggil(o){if(!o.jg)return;o.tunggu=60;toast('📡 '+o.K.n+' kembali','Tunggu di tepi kotak parkirnya, lalu tekan NAIK')}
// tempat parkir yang kosong: tombol PANGGIL
function wjTanda(o){const b=o.bn,p=pl.position,[x,z]=kiDunia(...o.K.dek),d=Math.hypot(p.x-x,p.z-z),e=Math.min(1,8/Math.max(8,d));b.verb='Panggil ';b.btn='PANGGIL';b.x=x+(p.x-x)*(d>8?e:1);b.z=z+(p.z-z)*(d>8?e:1)}
