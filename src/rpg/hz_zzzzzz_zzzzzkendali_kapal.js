/* =====================================================================
   PUSAT KENDALI KAPAL NUSANTARA v2.59: pemain masuk lewat pintu menara dan mengemudikan kapal.
     KI.km     0 tidak mengemudi, 1 kamera di dalam anjungan, 2 kamera di luar kapal
     KN_       letak kapal hasil kemudi; w 0 ikut jam dinding, 1 dipegang seseorang, 2 menunggu, 3 kembali ke jalur
     presence  "kn" = [nomor, dipegang 0|1, mulai pegang, x, z, tinggi, arah, laju, putaran]
   Satu kapten saja: kalau dua orang memegang bersamaan, yang lebih dulu tetap di kemudi.
   ===================================================================== */
const KNB={x0:-1230,x1:-680,z0:-200,z1:180,/* tempat boleh turun ke air */a0:-1110,a1:-800,b0:-150,b1:130,rendah:36,tinggi:125,tahan:45};
const KN_={w:0,x:0,y:0,z:0,h:0,v:0,p:0,n:0,rt:-99,s:0,siapa:'',tg:null,no:0,kirim:0,snap:0,batas:0,camY:0,camP:0,lx:0,ly:0};
const kiPagar=(v,a,b)=>Math.max(a,Math.min(b,v)),kiArahNama=h=>{const d=((180-h*180/Math.PI)%360+360)%360;return[['Utara','Timur laut','Timur','Tenggara','Selatan','Barat daya','Barat','Barat laut'][Math.round(d/45)%8],Math.round(d)%360]};
const kiBolehTurun=()=>KN_.x>KNB.a0&&KN_.x<KNB.a1&&KN_.z>KNB.b0&&KN_.z<KNB.b1;
/* letak kapal: dipanggil kiLetak sesudah letak jam dinding (x y z h) dihitung; null = ikut jam dinding */
window.__kiNav=(dt,x,y,z,h)=>{const N=KN_,t=kiJam(),saya=KI.km>0;if(!N.w&&!saya)return null;if(dt>1&&!saya&&!(N.w===1&&N.tg)){N.w=0;return null}dt=Math.min(dt,.1);const SL=PNTI.SL;
 if(saya){const m=kiMasuk(),air=N.y-SL<6,maks=air?12:22;N.w=1;N.rt=t;
   N.v+=kiPagar(m.f*maks*(m.f<0?.6:1)-N.v,-dt*7,dt*7);N.p+=((-m.r*(air?.11:.2))-N.p)*Math.min(1,dt*1.6);N.h+=N.p*dt;
   const dx=Math.sin(N.h)*N.v*dt,dz=Math.cos(N.h)*N.v*dt,nx=kiPagar(N.x+dx,KNB.x0,KNB.x1),nz=kiPagar(N.z+dz,KNB.z0,KNB.z1),kena=nx!==N.x+dx||nz!==N.z+dz;N.x=nx;N.z=nz;if(kena){N.v*=1-Math.min(1,dt*3);N.batas=1.2}else N.batas=Math.max(0,N.batas-dt);
   const T=KI.T,serang=KI.raid&&T>-26&&!KI.selesai;let lo=serang?60:kiBolehTurun()?0:KNB.rendah;N.lo=lo;N.serang=serang;
   let u=m.u;const r=N.y-SL;if(r<lo-.05)u=Math.max(u,.8);else if(u<0)u*=Math.min(1,(r-lo)/7+.03);else if(u>0)u*=Math.min(1,(KNB.tinggi-r)/9);if(r<8&&u>0)u=Math.max(.16,u*.45);N.vy=(N.vy||0)+(u*11-(N.vy||0))*Math.min(1,dt*1.5);N.y=kiPagar(N.y+N.vy*dt,SL,SL+KNB.tinggi);if(r<lo-.05&&!m.u)N.paksa=1;else N.paksa=0;
   if((N.kirim-=dt)<=0){N.kirim=.2;kiCatat(1)}}
 else if(N.w===1){N.snap=0;const g=N.tg;if(!g||t-N.rt>7){N.w=2;N.v=N.p=0}else{g.x+=Math.sin(g.h)*g.v*dt;g.z+=Math.cos(g.h)*g.v*dt;g.h+=g.p*dt;const jauh=Math.hypot(g.x-N.x,g.z-N.z)>160,k=jauh?1:Math.min(1,dt*2.4);N.x+=(g.x-N.x)*k;N.z+=(g.z-N.z)*k;N.y+=(g.y-N.y)*k;N.h+=beda(g.h,N.h)*k}}
 else if(N.w===2){if(t-N.rt>KNB.tahan||KI.raid||KI.cmd[0]>N.rt)N.w=3}
 if(N.w===3){N.snap=0;const dx=x-N.x,dz=z-N.z,d=Math.hypot(dx,dz),q=Math.min(d,Math.min(16,3+d*.3)*dt);if(d>.001){N.x+=dx/d*q;N.z+=dz/d*q}const ty=d>45?Math.max(y,SL+KNB.rendah):y,b=beda(h,N.h);N.y+=kiPagar(ty-N.y,-dt*Math.min(7,1+Math.abs(ty-N.y)),dt*7);N.h+=kiPagar(b,-dt*.16,dt*.16);if(d<.6&&Math.abs(b)<.01&&Math.abs(ty-N.y)<.4){N.w=0;return null}}
 const r=N.y-SL;return[N.x,N.y+(r<1?.12*Math.sin(t*.5):.35*Math.sin(t*.38)*Math.min(1,r/20)),N.z,N.h]};
const kiB2=v=>Math.round(v*100)/100;
function kiCatat(a){const N=KN_;N.snap=[++N.no,a,N.s,kiB2(N.x),kiB2(N.z),kiB2(N.y),Math.round(N.h*1e4)/1e4,kiB2(N.v),Math.round(N.p*1e4)/1e4]}
window.__kin=()=>KN_.snap||0;
{const f=mpPeers,LL=new Map();mpPeers=function(L){f(L);const N=KN_,t=kiJam();for(const p of L){if(p.sameTab)continue;const s=p.presence||{},c=s.kn;if(!Array.isArray(c)||c.length!==9||!c.every(Number.isFinite))continue;if(LL.get(p.peer)===c[0])continue;const baru=!LL.has(p.peer);LL.set(p.peer,c[0]);if(baru&&!c[1])continue;
   if(c[1]){if(KI.km){if(c[2]<N.s){kiLepasKemudi();toast('Kemudi dipegang '+cleanNick(s.n||'Teman'),'Kapten itu memegang kemudi lebih dulu')}else continue}if(N.w===1&&N.siapa&&N.siapa!==p.peer&&t-N.rt<3&&c[2]>N.s)continue}else if(N.siapa!==p.peer||KI.km)continue;
   if(!N.w){N.x=KI.x;N.y=KI.y;N.z=KI.z;N.h=KI.h}N.s=c[2];N.siapa=p.peer;N.nama=cleanNick(s.n||'')||'Teman';N.rt=t;N.w=c[1]?1:2;N.tg={x:kiPagar(c[3],KNB.x0,KNB.x1),z:kiPagar(c[4],KNB.z0,KNB.z1),y:kiPagar(c[5],PNTI.SL,PNTI.SL+KNB.tinggi),h:c[6],v:c[1]?kiPagar(c[7],-22,22):0,p:c[1]?kiPagar(c[8],-.3,.3):0}}
  for(const k of LL.keys())if(!L.some(p=>p.peer===k))LL.delete(k)}}

/* ---------- ruang anjungan (letak setempat menara: lantai y 17.2, kaca depan z 11.9) ---------- */
const KIA={y:KIB.dk+17.2,z:KIB.menara[1],x:KIB.menara[0],berdiri:5.6};
const kpAnjungan=()=>gget('kpAnjungan',()=>{const R=new Rakit(),[a,b,c,e,l,w]=KIW,gl=0x1d2833;R.ta(pelat(15.6,.1,21.2,.02),0x34404c,[0,.03,1]);for(let i=0;i<7;i++)R.ta(pelat(15.2,.03,.08,.01),0x222b34,[0,.09,-7.6+i*2.9]);R.ta(pelat(2.2,.04,14,.01),0x24486e,[0,.1,.2]);[-1.16,1.16].forEach(x=>R.ta(pelat(.1,.05,14,.01),e,[x,.11,.2]));
 // langit-langit, balok, dan lampu
 R.ta(pelat(15.8,.14,21.4,.03),0x3c4854,[0,4.05,1]);for(let i=0;i<5;i++){R.ta(pelat(15.6,.2,.3,.04),b,[0,3.92,-7.4+i*4]);[-4.4,4.4].forEach(x=>R.ta(pelat(3.4,.07,.34,.03),0xeaf6ff,[x,3.93,-5.4+i*4],[0,0,0],1,{g:.95}))}
 // dinding belakang dan rak alat
 R.ta(pelat(15.6,4,.3,.05),0x3a4652,[0,2,-9.5]);[-5,-2.6,2.6,5].forEach((x,i)=>{R.ta(pelat(2.1,2.9,.7,.08),gl,[x,1.5,-9]);for(let j=0;j<5;j++)R.ta(pelat(1.7,.1,.05,.02),[0x4fd8ff,0x7dff9a,0xffc23a][(i+j)%3],[x,.6+j*.5,-8.63],[0,0,0],1,{g:.95})});R.ta(pelat(1.8,2.9,.2,.06),0x5b6875,[0,1.5,-9.25]);
 // meja kendali depan melengkung, tombol, tuas
 for(let i=-3;i<=3;i++){const q=i*.115,x=i*2.05,z=10.1-Math.abs(i)*.24;R.di([x,0,z],[0,-q,0],1,k=>{k.ta(pelat(2.05,.95,1.3,.08),gl,[0,.5,.15]);k.ta(pelat(2.05,.12,1.5,.05),0x43505d,[0,1,-.02],[-.3,0,0].map((v,j)=>j?0:v));k.ta(pelat(1.9,.05,.05,.01),l,[0,.82,-.53],[0,0,0],1,{g:.9});for(let m=0;m<5;m++)k.ta(pelat(.2,.07,.13,.03),[0xff5a4a,0xffc23a,0x7dff9a,0x4fd8ff,0xf2f5f7][(m+i+6)%5],[-.7+m*.35,1.0,-.48],[-.3,0,0],1,{g:.85})})}
 // meja samping dan layar kecilnya
 [-1,1].forEach(s=>[-4.4,-.4,3.6].forEach((z,i)=>R.di([s*6.9,0,z],[0,s*Math.PI/2,0],1,k=>{k.ta(pelat(3,.95,1,.08),gl,[0,.5,0]);k.ta(pelat(3,.12,1.2,.05),0x43505d,[0,1,-.05],[-.25,0,0]);k.ta(pelat(2.5,1.15,.1,.05),0x121a22,[0,1.62,.32],[.14,0,0]);k.ta(pelat(2.3,.96,.05,.03),i%2?0x1f7fa8:0x176f5a,[0,1.62,.26],[.14,0,0],1,{g:.75});for(let m=0;m<4;m++)k.ta(pelat(.2+((m*7+i*3)%5)*.2,.08,.04,.01),0xc8fbff,[-.7,1.3+m*.2,.215+m*.028],[.14,0,0],1,{g:1})})));
 // kursi kapten dan tiang kemudi
 R.di([0,0,-1.6],null,1,k=>{k.ta(cylG(.6,.75,.25,20),b,[0,.2,0]);k.ta(cylG(.16,.16,.7,12),w,[0,.6,0]);k.ta(pelat(1.2,.25,1.1,.12),0x7a1f26,[0,1,0]);k.ta(pelat(1.2,1.4,.25,.12),0x7a1f26,[0,1.8,-.55],[-.12,0,0]);[-1,1].forEach(s=>k.ta(pelat(.2,.14,.9,.06),c,[s*.7,1.4,0]))});
 R.ta(cylG(.5,.62,.2,20),b,[0,.2,6.7]);R.ta(pelat(.5,1.25,.5,.1),gl,[0,.8,6.75]);R.ta(cylG(.13,.13,.5,12),e,[0,1.42,6.55],[Math.PI/2,0,0]);
 R.ta(pelat(.6,1.05,.5,.08),gl,[1.7,.6,6.6]);R.ta(cylG(.34,.34,.5,20),e,[1.7,1.3,6.6],[0,0,Math.PI/2]);return R.jadi()});
const kpKemudi=()=>gget('kpKemudi',()=>{const R=new Rakit(),e=0xe9b43a,k=0x8a5228;R.ta(TRS(.62,.06,10,36),k,[0,0,0]);R.ta(TRS(.62,.022,6,36),e,[0,0,-.055]);R.ta(cylG(.15,.15,.16,18),e,[0,0,0],[Math.PI/2,0,0]);for(let i=0;i<8;i++){const q=i*Math.PI/4;R.ta(cylG(.035,.035,.98,8),k,[Math.sin(q)*.42,Math.cos(q)*.42,0],[0,0,-q]);R.ta(sphG(.055,8,6),i?k:0xd7262e,[Math.sin(q)*.92,Math.cos(q)*.92,0])}return R.jadi()});
KIBG.splice(KIBG.length-1,0,()=>{const G=KIV.anj=new THREE.Group();G.position.set(KIA.x,KIA.y,KIA.z);G.userData.nc=true;KI.G.add(G);const tb=(g,m)=>{const q=new THREE.Mesh(g,m);q.userData.nc=true;q.receiveShadow=false;G.add(q);return q},m=KIV.anjM=kiBahan(3);
  tb(kpAnjungan(),m);KIV.stir=tb(kpKemudi(),m);KIV.stir.position.set(0,1.42,6.27);KIV.stir.rotation.order='YXZ';
  const aw=prOrang([[-5.6,-4.4,-1],[5.6,-.4,1],[-5.6,3.6,-1],[5.6,3.6,1]].map(([x,z,s],i)=>({look:{shirt:0x1f3f66,pants:0x1b2430,hair:[0x14100d,0x2a1a10][i%2],hat:0x10335f},x,z,y:.09,ry:s*Math.PI/2,s:1,tg:-1.15,kk:0,rompi:0x1f3f66,diri:1})));aw.traverse(q=>q.userData.nc=true);G.add(aw);
  // tiga layar hidup di depan kapten
  const L=KIV.layar=document.createElement('canvas');L.width=HEMAT?768:1536;L.height=L.width/6;const T=KIV.layarT=new THREE.CanvasTexture(L);T.anisotropy=4;[-1,0,1].forEach(i=>{const g=new THREE.PlaneGeometry(2.8,1.4),u=g.attributes.uv;for(let j=0;j<4;j++)u.setX(j,(u.getX(j)+1-i)/3);const q=tb(g,new THREE.MeshBasicMaterial({map:T,toneMapped:false}));q.position.set(i*3.35,1.7,10.3-Math.abs(i)*.75);q.rotation.set(.2,Math.PI+i*.3,0,'YXZ');const b=tb(new THREE.BoxGeometry(2.96,1.56,.12),new THREE.MeshPhongMaterial({color:0x11181f}));b.position.copy(q.position);b.rotation.copy(q.rotation);b.translateZ(-.08)});
  const kc=KIV.kaca=tb(new THREE.BoxGeometry(16.3,4,21.7),new THREE.MeshPhongMaterial({color:0x16324a,specular:0xbfe4ff,shininess:90,transparent:true,opacity:.62,depthWrite:false}));kc.position.set(0,2,1);kc.renderOrder=2;
  // papan nama di atas pintu menara
  const s=new THREE.Mesh(new THREE.PlaneGeometry(6.4,1.2),new THREE.MeshBasicMaterial({map:cv(512,96,(c,w,h)=>{c.fillStyle='#0b2340';c.fillRect(0,0,w,h);c.strokeStyle='#ffc93c';c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#fff';c.font='900 50px Nunito,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PUSAT KENDALI',w/2,h/2+3)}),toneMapped:false}));s.userData.nc=true;s.position.set(KIA.x-8.35,KIB.dk+4.9,KIA.z);s.rotation.y=-Math.PI/2;KI.G.add(s)});

/* ---------- layar hidup ---------- */
function kiLayar(){const L=KIV.layar,c=L.getContext('2d'),W=L.width/3,H=L.height,k=H/256,N=KN_;c.setTransform(1,0,0,1,0,0);c.fillStyle='#04121f';c.fillRect(0,0,W*3,H);const f=(b,s)=>c.font=`${b} ${s}px Nunito,Arial,sans-serif`,judul=(i,t)=>{c.setTransform(k,0,0,k,W*i,0);c.strokeStyle='#1c5f86';c.lineWidth=3;c.strokeRect(5,5,502,246);c.fillStyle='#8fe4ff';f(900,24);c.textAlign='left';c.fillText(t,20,36)};
 // layar kiri pemain: peta laut, utara di atas
 judul(0,'PETA LAUT');{const X=x=>40+(x+1290)*.5,Y=z=>146+z*.44,B=KNB;c.save();c.beginPath();c.rect(14,48,484,194);c.clip();c.fillStyle='#0a3350';c.fillRect(14,48,484,194);c.fillStyle='#c9a86a';c.fillRect(X(-560),48,200,194);c.strokeStyle='#ffc93c';c.setLineDash([9,7]);c.lineWidth=3;c.strokeRect(X(B.x0),Y(B.z0),(B.x1-B.x0)*.5,(B.z1-B.z0)*.44);c.setLineDash([]);c.fillStyle='rgba(90,220,150,.28)';c.fillRect(X(B.a0),Y(B.b0),(B.a1-B.a0)*.5,(B.b1-B.b0)*.44);c.fillStyle='#9ff0c0';f(800,17);c.fillText('boleh turun',X(B.a0)+8,Y(B.b1)-8);
  KI.E.forEach(e=>{c.fillStyle='#ff5fc0';c.beginPath();c.arc(X(e.x),Y(e.z),5,0,7);c.fill()});if(KI.induk){c.fillStyle='#ff5fc0';c.beginPath();c.arc(X(KI.induk.x),Y(KI.induk.z),13,0,7);c.fill()}c.translate(X(KI.x),Y(KI.z));c.rotate(Math.PI-KI.h);c.fillStyle='#fff';c.beginPath();c.moveTo(0,-30);c.lineTo(12,14);c.lineTo(-12,14);c.fill();c.restore()}
 // tengah: arah, laju, tinggi
 judul(1,'KEMUDI');{const[n,d]=kiArahNama(N.h);c.textAlign='center';c.fillStyle='#fff';f(900,54);c.fillText(d+'°',256,92);f(800,25);c.fillStyle='#8fe4ff';c.fillText(n,256,122);c.textAlign='left';const bar=(y,t,v,s,w)=>{c.fillStyle='#8fe4ff';f(800,22);c.fillText(t,22,y+20);c.fillStyle='#123a55';c.fillRect(120,y,250,24);c.fillStyle=w;c.fillRect(120,y,250*kiPagar(v,0,1),24);c.fillStyle='#fff';f(900,23);c.fillText(s,384,y+21)};bar(150,'Laju',Math.abs(N.v)/22,Math.round(Math.abs(N.v)*3.6)+' km/j','#3fc7ff');bar(196,'Tinggi',(N.y-PNTI.SL)/KNB.tinggi,Math.round(N.y-PNTI.SL)+' m','#ffc93c')}
 // kanan: keadaan kapal
 judul(2,KI.raid?'SERANGAN NOX':'KEADAAN KAPAL');{const r=KI.kuat;c.fillStyle='#123a55';c.fillRect(22,62,466,38);c.fillStyle=r>60?'#39d98a':r>35?'#ffc93c':'#ff5a4a';c.fillRect(22,62,466*r/100,38);c.fillStyle='#fff';f(900,25);c.fillText('Perisai '+Math.round(r)+'%',34,90);f(800,25);const z=[['Meriam besar','8 siap'],['Baling-baling',Math.round(KI.sp*100)+'%'],KI.raid?['Pesawat Nox',KI.E.length+'']:['Serangan berikutnya',kiMnt(3600-(kiJam()-1800)%3600)]];z.forEach(([a,b],i)=>{const y=140+i*42;c.textAlign='left';c.fillStyle='#8fe4ff';c.fillText(a,22,y);c.textAlign='right';c.fillStyle='#fff';c.fillText(b,488,y)})}
 KIV.layarT.needsUpdate=true}

/* ---------- tombol kemudi ---------- */
const kiKU=(()=>{const e=document.createElement('div');e.id='kiN';e.innerHTML='<div id="kiJ"><i></i></div><button type="button" id="kiNu" aria-label="Naik">▲<span>NAIK</span></button><button type="button" id="kiNd" aria-label="Turun">▼<span>TURUN</span></button><div id="kiNa"><button type="button" id="kiNk">🎥 Kamera</button><button type="button" id="kiNh">📯 Klakson</button><button type="button" id="kiNx">Keluar</button></div><p id="kiNp"></p>';document.body.appendChild(e);const s=document.createElement('style');s.textContent=`
#kiN{display:none}body.kim #kiN{display:block}body.kim #nav,body.kim #sos,body.kim #aksi,body.kim #joy,body.kim #run,body.kim #jump,body.kim #talk,body.kim #prompt,body.kim #help,body.kim #lacak{display:none!important}
#kiN button{border:0;color:#fff;font:900 13px Nunito,sans-serif;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;background:rgba(10,29,59,.86)}#kiN button:active,#kiN button.on{background:#1f6fb0}
#kiJ{position:fixed;left:max(22px,env(safe-area-inset-left));bottom:22px;width:126px;height:126px;border-radius:50%;background:rgba(10,29,59,.5);box-shadow:inset 0 0 0 2px rgba(255,255,255,.55);touch-action:none}#kiJ i{position:absolute;left:37px;top:37px;width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.85)}
#kiNu,#kiNd{position:fixed;right:max(22px,env(safe-area-inset-right));width:76px;height:64px;border-radius:14px;font-size:22px!important;line-height:1.05!important}#kiNu{bottom:96px}#kiNd{bottom:24px}#kiN span{display:block;font-size:11px}
#kiNa{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:8px}#kiNa button{min-height:44px;padding:0 14px;border-radius:12px;white-space:nowrap}#kiNp{position:fixed;left:50%;bottom:66px;transform:translateX(-50%);margin:0;max-width:46vw;padding:6px 14px;border-radius:10px;background:rgba(10,29,59,.82);color:#fff;font:800 13px/1.35 Nunito,sans-serif;text-align:center;pointer-events:none}#kiNp:empty{display:none}
@media (hover:hover) and (pointer:fine){#kiJ{display:none}}`;document.head.appendChild(s);return e})();
const KNK={},KNT={f:0,r:0,u:0};
const KNP={KeyW:1,KeyS:1,KeyA:1,KeyD:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Space:1,ShiftLeft:1,ShiftRight:1};
const kiMasuk=()=>{if(!playing||dlgOpen||PANEL)return{f:0,r:0,u:0};const q=(a,b)=>KNK[a]||KNK[b]?1:0;return{f:kiPagar(q('KeyW','ArrowUp')-q('KeyS','ArrowDown')+KNT.f,-1,1),r:kiPagar(q('KeyD','ArrowRight')-q('KeyA','ArrowLeft')+KNT.r,-1,1),u:kiPagar(q('Space','Space')-q('ShiftLeft','ShiftRight')+KNT.u,-1,1)}};
const kiNol=()=>{for(const k in KNK)KNK[k]=0;KNT.f=KNT.r=KNT.u=0;kiJid=null;$('kiJ').firstChild.style.transform='';$('kiNu').classList.remove('on');$('kiNd').classList.remove('on')};let kiJid=null,kiNs=null;
addEventListener('keydown',e=>{if(!KI.km||dlgOpen||/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))return;const k=e.code;if(KNP[k])KNK[k]=1;else if(!e.repeat&&(k==='KeyE'||k==='Escape'))kiLepasKemudi();else if(!e.repeat&&k==='KeyC')kiKamG();else if(!e.repeat&&k==='KeyH')kiKlak();else return;e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('keyup',e=>{if(KNP[e.code])KNK[e.code]=0},true);addEventListener('lepas-tombol',()=>kiNol());
[['kiNu',1],['kiNd',-1]].forEach(([id,v])=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();KNT.u=v;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(x){}});['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,()=>{if(KNT.u===v)KNT.u=0;b.classList.remove('on')}));b.addEventListener('contextmenu',e=>e.preventDefault())});
{const j=$('kiJ'),g=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/44,y=(e.clientY-r.top-r.height/2)/44;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}j.firstChild.style.transform=`translate(${x*37}px,${y*37}px)`;KNT.r=Math.abs(x)<.18?0:x;KNT.f=Math.abs(y)<.18?0:-y};j.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();kiJid=e.pointerId;try{j.setPointerCapture(e.pointerId)}catch(x){}g(e)});j.addEventListener('pointermove',e=>{if(e.pointerId===kiJid)g(e)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>j.addEventListener(n,e=>{if(e.pointerId===kiJid){kiJid=null;KNT.f=KNT.r=0;j.firstChild.style.transform=''}}))}
$('c').addEventListener('pointerdown',e=>{if(KI.km&&!kiNs)kiNs={id:e.pointerId,x:e.clientX,y:e.clientY}});addEventListener('pointermove',e=>{const s=kiNs;if(!s||s.id!==e.pointerId||!KI.km)return;KN_.lx-=(e.clientX-s.x)*.0045;KN_.ly=kiPagar(KN_.ly+(e.clientY-s.y)*.0035,KI.km===1?-.5:-.32,KI.km===1?.6:1.1);if(KI.km===1)KN_.lx=kiPagar(KN_.lx,-2.6,2.6);s.x=e.clientX;s.y=e.clientY});['pointerup','pointercancel'].forEach(v=>addEventListener(v,e=>{if(kiNs&&kiNs.id===e.pointerId)kiNs=null}));
const kiKamG=()=>{if(!KI.km)return;KI.km=KI.km===1?2:1;KN_.lx=0;KN_.ly=0},kiKlak=()=>{const t=performance.now();if(t-(KN_.kl||-9e9)<2500)return;KN_.kl=t;bunyi('sirene',{v:.55})};
$('kiNk').addEventListener('click',kiKamG);$('kiNh').addEventListener('click',kiKlak);$('kiNx').addEventListener('click',()=>kiLepasKemudi());

/* ---------- masuk dan keluar ---------- */
const kiKapten=()=>!KI.km&&KN_.w===1&&kiJam()-KN_.rt<7?KN_.nama||'Teman':'';
function kiKemudi(){if(!KI.siap||!KI.on||KI.km||KI.gun>=0||ACT||DRIVE||FLY||B||RKA.on)return;const k=kiKapten();if(k){toast('Kemudi sedang dipegang '+k,'Tunggu sampai kapten itu selesai');return}if(RIDE.on)rideOff();SFX2.thud();
 gelapkan(()=>{if(!KI.on||KI.km||KI.gun>=0||DRIVE||FLY||B||kiKapten())return;const N=KN_;if(!N.w){N.x=KI.x;N.y=KI.y;N.z=KI.z;N.h=KI.h}N.v=N.p=N.vy=0;N.siapa='';N.s=Math.round(kiJam()*10)/10;N.kirim=0;N.lx=N.ly=0;N.hint=14;kiNol();KI.km=1;document.body.classList.add('kim');mpSend(true)})}
function kiLepasKemudi(){if(!KI.km)return;KI.km=0;const N=KN_;kiNol();kiNs=null;document.body.classList.remove('kim');N.v=N.p=0;N.w=2;N.rt=kiJam();kiCatat(0);kiMuat(KIB.muncul[0],KIB.muncul[1],-Math.PI/2);if(N.y-PNTI.SL<KNB.rendah&&!kiBolehTurun())N.w=3;pl.visible=true;mpSend(true)}
{const f=rpgBusyF;rpgBusyF=function(){return f()||!!KI.km}}
const KIPD={name:'Pusat Kendali',verb:'Masuk ',btn:'KEMUDI',x:1e6,z:0,r:5,ada:()=>KI.on&&!KI.km&&KI.gun<0&&KI.siap,talk:kiKemudi};BNO.push(KIPD);
{const f=kiTick;kiTick=function(dt,t){f(dt,t);const N=KN_,A=KIV.anj;if(KI.on){const[x,z]=kiDunia(KIB.menara[0]-9.6,KIB.menara[1]);KIPD.x=x;KIPD.z=z}else KIPD.x=1e6;if(!A)return;
  if(KI.km&&(!kiAda()||B||FLY||DRIVE)){kiLepasKemudi();return}
  A.visible=!!KI.G&&KI.G.visible&&(KI.km>0||cam.position.distanceTo(KI.G.position)<(GFX.r?130:260));KIV.kaca.visible=KI.km!==1;if(!A.visible)return;KIV.anjM.emissive.setRGB(.10,.12,.15);const m=KI.km?kiMasuk():null;N.st=(N.st||0)+((m?m.r*1.9:-(N.tg&&N.w===1?N.tg.p:0)*9)-(N.st||0))*Math.min(1,dt*3);KIV.stir.rotation.set(.12,0,N.st);
  if(!KI.km)return;const[x,z]=kiDunia(KIA.x,KIA.z+KIA.berdiri);pl.position.set(x,KI.y+KIA.y+.08,z);pl.rotation.y=KI.h;vy=0;pl.visible=true;const l=bd.userData.limbs;animLimbs(l,0);l[2].rotation.x=l[3].rotation.x=-1.15;if(PET_ON){const o=petObj();if(o){const[a,b]=kiDunia(KIA.x-2.6,KIA.z+2.4);o.g.position.set(a,KI.y+KIA.y+.08,b);o.g.rotation.y=KI.h}}
  if((N.lt=(N.lt||0)-dt)<=0&&KI.km===1){N.lt=HEMAT||GFX.r?.7:.25;kiLayar()}
  const r=N.y-PNTI.SL;N.hint-=dt;const s=N.serang&&r<60?'🚨 Kapal naik sendiri karena Nox menyerang':N.batas>0?'⚠️ Batas wilayah patroli, putar arah':N.paksa||m.u<0&&N.lo>0&&r<N.lo+2?'⚠️ Turun ke air hanya di kotak hijau di peta':N.hint>0?(sentuh()?'Tuas kiri: maju dan belok · ▲▼: naik dan turun':'W/S maju mundur · A/D belok · Spasi naik · Shift turun · C kamera · E keluar'):KI.km===2?`${kiArahNama(N.h)[0]} · ${Math.round(Math.abs(N.v)*3.6)} km/j · tinggi ${Math.round(r)} m`:'',o=$('kiNp');if(o.textContent!==s)o.textContent=s;
  // buih haluan dan jejak buritan saat berlayar
  if(r<1.5&&Math.abs(N.v)>2&&!GFX.r)for(let i=banyak(dt*70*Math.abs(N.v)/12);i--;){const S=Math.random()<.5?-1:1,q=98+Math.random()*26,v=kiTitik(S*(kpLebar(q,0)+.6),-.0,q,_kv1);ptk(v.x,PNTI.SL+.6,v.z,{sel:'lembut',n:.6,c:0xffffff,c1:0xcdeaf4,v:[Math.cos(N.h)*S*(4+Math.random()*4),3+Math.random()*5,-Math.sin(N.h)*S*(4+Math.random()*4)],g:11,t:1.2,s:1.5,s1:4,a:.6});const w=kiTitik(serak(16),0,-150,_kv1);ptk(w.x,PNTI.SL+.4,w.z,{sel:'asap',n:1,c:0xf4fbff,c1:0xd4ebf4,t:3.4,s:4,s1:11,a:.3,vr:.2})}
 }}
function kiKamKemudi(){const N=KN_;if(KI.km===1){const o=kiTitik(KIA.x+.0,KIA.y+3.5,KIA.z+1.6,_kv1),a=KI.h+N.lx,k=Math.cos(.15+N.ly);cam.position.copy(o);cam.lookAt(o.x+Math.sin(a)*k*50,o.y-Math.sin(.15+N.ly)*50,o.z+Math.cos(a)*k*50)}
 else{const a=KI.h+Math.PI+N.lx,e=kiPagar(.34+N.ly,.03,1.4),D=265,y=Math.max(PNTI.SL+4,KI.y+18+Math.sin(e)*D);cam.position.set(KI.x+Math.sin(a)*Math.cos(e)*D,y,KI.z+Math.cos(a)*Math.cos(e)*D);cam.lookAt(KI.x+Math.sin(KI.h)*30,KI.y+22,KI.z+Math.cos(KI.h)*30)}}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);if(KI.km)kiKamKemudi()}}
Object.assign(__ki,{KN_,KNB,KNK,KNT,kiKemudi,kiLepasKemudi,kiKamG,kiMasuk,kiLayar,mpPeers:L=>mpPeers(L),av:()=>[...MP.av.values()]});
