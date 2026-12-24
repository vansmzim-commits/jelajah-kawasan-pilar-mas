/* =====================================================================
   KOKPIT RAKSA v2.23 — pilot naik dengan tali katrol, masuk lewat pintu
   kokpit, duduk di kursi kendali, lalu robotnya menyala.
   KKP.f : dekat → katrol → masuk → nyala → bangkit → selesai (KKP.jadi dipanggil)
   Sesudah itu pemain bisa berganti pandangan: dari luar atau dari dalam
   kokpit (tombol 👁 atau V). Pilihannya disimpan di perangkat.
   Satuan ruang kokpit: 1 = 1 meter, kursi di titik asal, menghadap +z.
   ===================================================================== */
const KKP={on:false,f:'',t:0,o:null,id:null,jadi:null,dalam:false,at:new THREE.Vector3(),n:0};try{KKP.dalam=localStorage.getItem('pilarmas-kokpit')==='1'}catch(e){}
const KKY=430,_k1=new THREE.Vector3(),_k2=new THREE.Vector3(),_k3=new THREE.Vector3();

/* ---------- ruang kokpit ---------- */
const KOK=(()=>{const G=new THREE.Group(),bk=new THREE.Group(),dl=new THREE.Group(),tg=new THREE.Group();G.add(bk,dl,tg);G.visible=false;scene.add(G);let siap=false;
 return{G,bk,dl,tg,layar:[],bangun(){if(siap)return;siap=true;const M=keras({sh:80,rim:.3});
  // bagian depan: meja di sisi kursi dan tuas untuk adegan masuk; panel yang dilihat pilot ada di hz_zzzzz_kokpit_layar.js
  ker(bk,'kokD',M,R=>{sisR(R,'kda',[[.62,.2],[1.05,.2],[1.0,.66],[.6,.62]],1.2,0x2b3440,[0,0,0],{b:.05});
   [-1,1].forEach(s=>{sisR(R,'kds',[[-.35,.38],[.5,.42],[.5,.62],[-.35,.6]],.26,0x36414f,[s*.62,0,0],{b:.04});R.ta(pelat(.2,.02,.6,.008),0x151a20,[s*.62,.64,.1],[-.02,0,0])})});
  ker(dl,'kokT',M,R=>[-1,1].forEach(s=>{R.ta(cylG(.035,.05,.05,12),GEL2,[s*.42,.64,.42]);R.ta(cylG(.016,.02,.2,10),PRK,[s*.42,.74,.43],[.15,0,0]);R.ta(sphG(.036,12,10),0xdc2626,[s*.42,.85,.445]);R.ta(pelat(.05,.09,.05,.015),GEL2,[s*.42,.8,.44],[.15,0,0])}));
  kokpitPanel(bk,tg);
  // bagian belakang: kursi, dinding bulat, dan layar keliling; hanya untuk adegan masuk
  ker(dl,'kokB',M,R=>{sisR(R,'ksa',[[-.3,.22],[.34,.26],[.38,.42],[-.2,.4],[-.42,1.36],[-.6,1.32],[-.42,.24]],.6,0x2a323d,[0,0,0],{b:.05});sisR(R,'ksb',[[-.16,.41],[.36,.43],[.36,.47],[-.13,.46],[-.33,1.28],[-.38,1.27]],.44,0x9b1c1c,[0,0,0],{b:.015});[-1,1].forEach(s=>{sisR(R,'ksc',[[-.3,.42],[.3,.46],[.3,.6],[-.38,.98]],.07,0x3a4654,[s*.32,0,0],{b:.02});R.ta(pelat(.09,.05,.42,.02),GEL2,[s*.36,.66,.06])});sisR(R,'ksd',[[-.44,1.36],[-.34,1.36],[-.4,1.66],[-.54,1.64]],.34,0x2a323d,[0,0,0],{b:.03});R.ta(cylG(1.25,1.35,.12,28),0x2b3440,[0,.12,.2]);R.ta(cylG(.3,.4,.2,18),GEL,[0,.2,0]);
   for(let i=0;i<12;i++){const a=i/12*6.283;R.ta(pelat(.09,2.5,.1,.02),0x38434f,[Math.sin(a)*1.62,1.35,.2+Math.cos(a)*1.62],[0,a,0]);R.ta(pelat(.025,2.2,.02,.006),i%3?0x4dffe4:0xffd23f,[Math.sin(a)*1.55,1.35,.2+Math.cos(a)*1.55],[0,a,0],1,{g:.9})}[.18,2.6].forEach(y=>R.ta(new THREE.TorusGeometry(1.6,.07,8,40),0x38434f,[0,y,.2],[Math.PI/2,0,0]))});
  const dd=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.7,2.7,40,1,true),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,map:cv(1024,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#060a1c');q.addColorStop(.6,'#141a3a');q.addColorStop(.62,'#59606e');q.addColorStop(1,'#2a2e38');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(255,255,255,${Math.random()})`;g.fillRect(Math.random()*w,Math.random()*h*.58,1.6,1.6)}g.fillStyle='#7b8291';g.beginPath();g.moveTo(0,h*.62);for(let x=0;x<=w;x+=32)g.lineTo(x,h*(.6-.09*Math.abs(Math.sin(x*.013)+.4*Math.sin(x*.05))));g.lineTo(w,h*.62);g.fill();g.strokeStyle='rgba(77,255,228,.22)';g.lineWidth=2;for(let x=0;x<w;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<h;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}})}));dd.position.set(0,1.35,.2);dl.add(dd);KOK.dd=dd;[.02,2.7].forEach((y,i)=>{const c=new THREE.Mesh(new THREE.CircleGeometry(1.75,32).rotateX(i?Math.PI/2:-Math.PI/2),new THREE.MeshBasicMaterial({color:i?0x10141c:0x1b212b,fog:false}));c.position.set(0,y,.2);dl.add(c)});
  G.traverse(m=>{m.userData.nc=true;m.frustumCulled=false;if(m.isMesh){m.castShadow=false;m.receiveShadow=false}})}}})();

/* ---------- tali katrol, tulisan, dan tombol lewati ---------- */
const TLK=(()=>{const g=new THREE.Group(),a=new THREE.Mesh(cylG(.035,.035,1,6),new THREE.MeshPhongMaterial({color:0xdfe6ee,specular:0xffffff})),b=new THREE.Mesh(new THREE.TorusGeometry(.2,.035,8,18),new THREE.MeshPhongMaterial({color:0xf5b92e,specular:0xffffff}));g.add(a,b);g.userData={a,b};g.traverse(m=>m.userData.nc=true);g.visible=false;scene.add(g);return g})();
{const e=document.createElement('div');e.id='kkU';e.innerHTML='<div id="kkT"><b></b><span></span></div><button type="button" id="kkX">Lewati ⏭</button>';document.body.appendChild(e);const s=document.createElement('style');s.textContent=`#kkU{position:fixed;inset:0;z-index:6;display:none;pointer-events:none;color:#fff;font-family:Nunito,sans-serif}body.kkp #kkU{display:block}
body.kkp #hud,body.kkp #mm,body.kkp #nav,body.kkp #sos,body.kkp #aksi,body.kkp #help,body.kkp #prompt,body.kkp #chat,body.kkp #run,body.kkp #jump,body.kkp #talk,body.kkp #joy,body.kkp #ksBar,body.kkp #petHud,body.kkp #lacak,body.kkp #toast,body.kkp #mkU,body.kkp #axHud{display:none!important}
#kkT{position:absolute;left:50%;bottom:max(26px,env(safe-area-inset-bottom));transform:translateX(-50%);text-align:center;width:max-content;max-width:88vw;padding:8px 20px;border-radius:14px;background:rgba(4,14,32,.74);border:1px solid rgba(77,255,228,.4)}#kkT b{display:block;font-size:18px;font-weight:900;color:#ffd23f}#kkT span{font-size:14px;font-weight:800}
#kkX{position:absolute;right:max(14px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));pointer-events:auto;min-height:42px;padding:0 18px;border-radius:21px;border:1.5px solid rgba(255,255,255,.45);background:rgba(9,20,50,.8);color:#fff;font:900 14px Nunito,sans-serif;cursor:pointer}
body.mek.kokdlm:not(.touch) #kdT{transform:translateX(-50%) scale(.72);transform-origin:50% 100%;bottom:6px}body.mek.kokdlm #mdR{bottom:auto!important;left:50%!important;top:84px!important;max-width:min(400px,42vw)!important}body.kkp.kknyala #kkT{bottom:auto;top:max(16px,env(safe-area-inset-top))}
#mkV{pointer-events:auto;margin:7px 0 0 5px;min-height:36px;padding:0 12px;border-radius:18px;border:1.5px solid rgba(77,255,228,.55);background:rgba(77,255,228,.14);color:#fff;font:900 12.5px Nunito,sans-serif;cursor:pointer}@media (max-height:430px){#mkV{margin-top:5px;min-height:34px;font-size:11px;padding:0 7px}#mkX{padding-left:7px!important;padding-right:7px!important;font-size:11px!important}#kkT b{font-size:15px}#kkT span{font-size:12.5px}}`;document.head.appendChild(s);
 $('kkX').addEventListener('click',()=>{SFX.click();kokpitUsai()});const v=document.createElement('button');v.type='button';v.id='mkV';$('mkX').after(v);v.addEventListener('click',()=>{SFX.click();kokpitGanti()});kokpitTulis()}
function kokpitTulis(){document.body.classList.toggle('kokdlm',KKP.dalam);$('mkV').textContent=KKP.dalam?'👁 Luar':'👁 Kokpit';$('mkV').title='Ganti pandangan (V)'}
function kokpitGanti(){KKP.dalam=!KKP.dalam;try{localStorage.setItem('pilarmas-kokpit',KKP.dalam?'1':'0')}catch(e){}kokpitTulis()}
addEventListener('keydown',v=>{if(KKP.on){if(v.code==='Escape'||v.code==='Space'||v.code==='Enter')kokpitUsai();v.preventDefault();v.stopImmediatePropagation();return}if(RKA.on&&v.code==='KeyV'&&!v.repeat&&!dlgOpen&&!PANEL&&!/INPUT|TEXTAREA/.test(v.target&&v.target.tagName||'')){v.preventDefault();v.stopImmediatePropagation();kokpitGanti()}},true);
const teksK=(a,b)=>{const e=$('kkT');if(e.children[0].textContent!==a)e.children[0].textContent=a;if(e.children[1].textContent!==b)e.children[1].textContent=b};

/* ---------- adegan naik ---------- */
// kokpitNaik, kokpitUsai, dan adegan di luar kokpit ada di hz_zzzzz_parkir.js
let kokpitNaik,kokpitUsai;
function poseKursi(){const A=KKP.at;const{root,AD,bd}=DIRI;if(AD&&AD.m.visible){AD.m.position.y=-.36;root.updateMatrixWorld(true);const kn=new THREE.Vector3(Math.cos(root.rotation.y),0,-Math.sin(root.rotation.y)),mj=new THREE.Vector3(-kn.z,0,kn.x);for(const[k,s]of[['l',1],['r',-1]]){boneRot(tulang(AD,'thigh_'+k),kn,-1.42);boneRot(tulang(AD,'calf_'+k),kn,1.25);/* tangan menggenggam tuas */jangkau(AD,k,_k1.set(A.x+s*.41,KKY+.8,A.z+.4),_k2.set(s*.8,-.5,-.5))}}else{bd.position.y=-.36;const L=bd.userData.limbs||[];if(L[0])L[0].rotation.x=-1.4;if(L[1])L[1].rotation.x=-1.4;[2,3].forEach(i=>{if(L[i])L[i].rotation.x=-1.02})}}
function poseLepas(){const{AD,bd}=DIRI;if(AD)AD.m.position.y=0;bd.position.y=0;const L=bd.userData.limbs||[];if(L[0])L[0].rotation.x=0;if(L[1])L[1].rotation.x=0;[2,3].forEach(i=>{if(L[i])L[i].rotation.x=0})}
function kokpitTick(dt,t){if(RKA.on)RKID.forEach(k=>{const o=RKA.pj[k];if(o&&o.g.visible&&!PKR.L[k]&&o.g.position.distanceTo(cam.position)<30)o.g.visible=false});if(!KKP.on){if(KKP.ps){KKP.ps=false;poseLepas()}return}const p=pl.position,K=RKS[KKP.id];KKP.t+=dt;if(PET_ON){const q=petObj();q.g.visible=false;if(q.lb)q.lb.visible=false}
 if(KKP.f!=='nyala')return adeganTick(dt,t);const A=KKP.at,T=KKP.t;vy=0;
 {// di dalam kokpit
  LUMI.visible=HLM.visible=false;  KOK.G.visible=KOK.dl.visible=true;KOK.G.position.set(A.x,KKY,A.z);KOK.G.rotation.set(0,0,0);pl.visible=true;p.set(A.x,KKY+.02,A.z-.06);pl.rotation.y=0;KKP.ps=true;poseKursi();const u=T;KOK.tg.visible=u>=2.6;document.body.classList.add('kknyala');kokpitHidup(dt,false);KOK.layar.forEach((m,i)=>{const v=u>.5+i*.35;if(v&&!m.visible&&KKP.sr<4){KKP.sr++;SFX.click()}m.visible=v;m.material.opacity=v?(u<.8+i*.35?.4+.6*(Math.sin(t/24)>0):1):0});const q=halus(1.5,2.2,u);KOK.dd.material.color.setRGB(.1+.9*q,.1+.9*q,.12+.88*q);teksK(u<1.5?'Menyalakan sistem...':u<2.7?'Sistem RAKSA menyala':`${K.n} siap bertempur!`,u<1.5?'Sabuk pengaman terpasang':u<2.7?'Inti Nox stabil · senjata siap':'Kamu yang memegang kendali');if(u>1.55&&!KKP.ny){KKP.ny=1;SFX.magic()}if(u>4.2){KKP.ny=0;KOK.G.visible=false;poseLepas();KKP.ps=false;document.body.classList.remove('kknyala');adF('bangkit')}}}

/* ---------- kamera ---------- */
{const f=konserTick;konserTick=function(dt,t){f(dt,t);kokpitTick(Math.min(dt,.05),t)}}
{const f=rpgBusyF;rpgBusyF=function(){return f()||KKP.on}}
{const f=rpgNearF;rpgNearF=function(p){if(KKP.on){near=null;return}f(p)}}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);
 if(KKP.on){const H=RKS[KKP.id].h,A=KKP.at,T=KKP.t;let fv=60;
  if(KKP.f!=='nyala')fv=adeganKam();
  else{fv=62;/* dari samping depan, memutar naik lewat atas bahu, lalu duduk di mata pilot */
   if(T<2.6){fv=68;const a=.62-T*.12;cam.position.set(A.x+Math.sin(a)*1.5,KKY+1.72,A.z+.2+Math.cos(a)*1.42);cam.lookAt(A.x,KKY+1.0,A.z+.1);pl.visible=true}else{const w=halus(2.6,4,T);cam.position.set(A.x,KKY+1.5-w*.3,A.z-.12+w*.14);cam.lookAt(A.x,KKY+1.02,A.z+2.4);pl.visible=false}}
  if(cam.fov!==fv){cam.fov=fv;cam.updateProjectionMatrix()}return}
 const di=RKA.on&&KKP.dalam&&RKA.o;if(!di){if(KOK.G.visible){KOK.G.visible=false;if(RKA.o)RKA.o.g.visible=true}return}
 // melihat dari dalam: mata pilot di kepala robot, panel kendali ikut kamera
 KOK.bangun();KOK.layar.forEach(m=>{m.visible=true;m.material.opacity=1});KOK.G.visible=KOK.tg.visible=true;KOK.dl.visible=false;kokpitHidup(Math.min(dt,.05),true);RKA.o.g.visible=false;const K=RKS[RKA.id],h=K.h*(K.kd?.8:.62),g=Math.sin(RKA.fase)*RKA.jl*.1,sy=Math.sin(yaw),cy=Math.cos(yaw),pt=Math.max(-.9,Math.min(.75,pitch*.8+.02));cam.position.set(p.x-sy*2.2,p.y+h+g,p.z-cy*2.2);_k3.set(cam.position.x-sy*Math.cos(pt)*10,cam.position.y-Math.sin(pt)*10,cam.position.z-cy*Math.cos(pt)*10);cam.lookAt(_k3);
 KOK.G.quaternion.copy(cam.quaternion).multiply(_kqP);_k1.set(0,1.2,.04).applyQuaternion(KOK.G.quaternion);KOK.G.position.copy(cam.position).sub(_k1);KOK.G.updateMatrixWorld(true)}}
const _kqP=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI);

/* bukit daratan Bumi yang mengintip di balik pegunungan Bulan disembunyikan selama pemain di Bulan */
{const f=konserTick;let L=null,dl=false;konserTick=function(dt,t){f(dt,t);const b=diBln(pl.position)&&BLN.siap;if(b===dl)return;dl=b;if(b&&!L){const B3=new THREE.Box3(),z=new THREE.Vector3();L=scene.children.filter(o=>{if(!o.isMesh||!o.geometry||!o.visible)return false;B3.setFromObject(o);B3.getSize(z);return B3.min.z>-1000&&B3.max.x>200&&z.x>200&&z.y>60})}if(L)L.forEach(o=>o.visible=!b)}}
