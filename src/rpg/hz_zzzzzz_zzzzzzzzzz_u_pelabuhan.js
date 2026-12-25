/* =====================================================================
   PELABUHAN NUSANTARA v2.74 — jembatan naik, lidah jembatan, izin masuk, papan waktu, dan awak pelabuhan.
   Bentuk pelabuhan di src/pelabuhan.js (PLN, plnY, plnDi).
     plnSandar()   kapal sedang bersandar diam di pelabuhan
     PLS.s         lidah jembatan: 0 ditarik, 1 menempel di geladak. Orang di lidah digeser ke panggung sebelum kapal naik.
     plnPadat      tabrakan jembatan; dipanggil lebih dulu dari tabrakan kapal
   ===================================================================== */
const _plA=new THREE.Vector3(),PLS={s:0,lidah:null,papan:null,usir:0,tp:0,tx:''};
function plnSandar(){const D=PLN.dok;return KI.a>=0&&kiMau()===0&&!KN_.w&&!FLM.pose&&Math.abs(KI.x-D[0])<.3&&Math.abs(KI.z-D[1])<.3&&Math.abs(KI.h-D[2])<.01&&KI.y<PNTI.SL+.12}
const plnJemb=(x,z)=>x<PLN.j.xa&&x>PLN.j.xd-1.5&&Math.abs(z-PLN.j.z)<PLN.j.w;

/* ---------- lantai dan tabrakan ---------- */
{const f=groundAt;groundAt=function(x,z,y){if(x<-451&&x>-657&&z>-300&&z<-86){const J=PLN.j;if(y>.2&&x<J.xa&&x>(PLS.s>.9?J.xd:J.xc)&&Math.abs(z-J.z)<J.w+.3){const h=plnY(x);if(y>h-1.3)return h}const g=f(x,z,y);return g>2?g:plnDi(x,z)?PLN.y:g}return f(x,z,y)}}
function plnPadat(x,z,y){const J=PLN.j,dz=Math.abs(z-J.z);if(dz>3.2||x>J.xa+.4||x<J.xd-1.6)return null;const h=plnY(x),d=y-h;
 if(d>-1.3&&d<1.7){if(y>PLN.y-.2&&x<J.xa-3&&x>J.xa-6&&dz<2.2&&!izBoleh('kapal'))return true;if(x<J.xc-3){/* di atas geladak */return PLS.s>.9&&dz<2.05?false:null}if(dz>2.05&&x<J.xa-.5)return true;if(x<J.xc+.4&&PLS.s<.9)return true;return dz<=2.05?false:null}
 if(d<=-1.3&&y>-5&&h-y<2.7&&dz<3)return true;return null}
{const f=window.__kapal;window.__kapal=(x,z,y)=>{if(x<-496&&x>-656&&z<-140&&z>-152){const r=plnPadat(x,z,kiY(y));if(r!==null)return r}return f(x,z,y)}}
// kamera tidak menembus lantai jembatan dari bawah
{const f=camHit;camHit=function(p){f(p);if(!plnJemb(p.x,p.z)||KI.on)return;const c=Math.cos(pitch),x=Math.sin(yaw)*c,y=Math.sin(pitch),z=Math.cos(yaw)*c,at=p.y>plnY(p.x)-1;for(let d=1;d<camD;d+=.5){const X=p.x+x*d;if(!plnJemb(X,p.z+z*d))break;const h=plnY(X)+.3;if(at?p.y+1.6+y*d<h:p.y+1.6+y*d>h-.6){camD=Math.max(1.4,d-.5);break}}}}

/* ---------- lidah jembatan, tali tambat, papan waktu ---------- */
{const G=new THREE.Group(),J=PLN.j,L=J.xc-J.xd+.9,M=keras({sh:80}),m=new THREE.Mesh(rakitT(R=>{const cx=-L/2;R.ta(kotakB(L,.16,3.9,.04),0x59646f,[cx,-.05,0]);for(let i=0;i<9;i++)R.ta(kotakB(.1,.04,3.6,.01),i%2?0xe9b43a:0x2c3239,[-.4-i*.68,.045,0]);[-1,1].forEach(s=>{R.ta(kotakB(L,.3,.2,.05),0x2c3848,[cx,.02,s*2.05]);[.62,1.12].forEach(y=>R.ta(cylG(.04,.04,L-1.6,8),0xe9b43a,[cx+.7,y,s*2.05],[0,0,Math.PI/2]));for(let i=0;i<4;i++)R.ta(cylG(.04,.04,1.1,8),0xdfe5ea,[-.4-i*1.45,.56,s*2.05]);R.ta(kotakB(L,.05,.05,.01),0x7fe0ff,[cx,.2,s*1.94],[0,0,0],1,{g:1})})}),M);m.castShadow=true;G.add(m);
 G.position.set(J.xc+.45,J.h+.02,J.z);G.traverse(o=>{o.userData.nc=true});PNTI.G.add(G);PLS.lidah=G;
 // daun pintu panggung: tertutup selama kapal tidak ada
 const p=PLS.pintu=[-1,1].map(s=>{const q=new THREE.Mesh(gget('plnPintu',()=>rakitT(R=>{R.ta(kotakB(.14,1.5,2.4,.04),0xdc2626,[0,.8,0]);for(let i=0;i<3;i++)R.ta(kotakB(.16,.18,2.42,.03),0xf4f6f8,[0,.4+i*.42,0])})),M);q.position.set(J.xc+.45,J.h,J.z+s*1.25);q.userData.nc=true;PNTI.G.add(q);return q});
 // lampu panggung: hijau boleh naik, merah tutup
 PLS.lampu=[-1,1].map(s=>{const g=glowS(0xff4a3a,2.6,.9);g.position.set(J.xc+1.4,J.h+3.6,J.z+s*3);PNTI.G.add(g);const k=glowS(0xff4a3a,2.2,.9);k.position.set(J.xa+2.1,PLN.y+4.5,J.z+s*3.7);PNTI.G.add(k);return[g,k]}).flat();
 // tali tambat dari dermaga ke lambung
 PLS.tali=new THREE.Mesh(rakitT(R=>{PLN.tambat.forEach((z,i)=>{const x0=PLN.der[0]+1.5,z1=z+(i%2?9:-9),b=z1-PLN.dok[1],xk=PLN.dok[0]+kpLebar(b,9)+.1,T=[];for(let k=0;k<=8;k++){const u=k/8;T.push([x0+(xk-x0)*u,1.25+(8-1.25)*u-1.3*Math.sin(u*Math.PI),z+(z1-z)*u,.09])}R.ta(tabung(T,16,6),0xd8c39a)})}),M);PLS.tali.userData.nc=true;PNTI.G.add(PLS.tali);
 // papan waktu di kaki jembatan
 const c=document.createElement('canvas');c.width=512;c.height=256;const t=new THREE.CanvasTexture(c),b=new THREE.Group(),bk=new THREE.Mesh(rakitT(R=>{R.ta(kotakB(.35,2.7,5.2,.08),0x1c2733,[0,3.1,0]);[-2.1,2.1].forEach(z=>R.ta(cylG(.12,.16,2,12),0x59646f,[0,.95,z]));R.ta(kotakB(.5,.16,5.5,.05),0xe9b43a,[0,4.5,0])}),M),l=new THREE.Mesh(new THREE.PlaneGeometry(4.8,2.4),new THREE.MeshBasicMaterial({map:t}));l.position.set(.19,3.1,0);l.rotation.y=Math.PI/2;b.add(bk,l);b.position.set(J.xa+1.5,PLN.y,J.z-8);b.traverse(o=>{o.userData.nc=true});PNTI.G.add(b);PLS.papan={c,t,b};obb.push([J.xa+1.5,J.z-8,.3,2.6,0,-9,6])}
const plnBerikut=()=>{const t=kiJam()%1800,a=KIPT[0]-t,b=1800-26-t;return a>0?[a,'Patroli']:[Math.max(0,b),'Siaga serangan']};
function plnPapan(){const P=PLS.papan,s=plnSandar(),n=plnBerikut(),m=q=>{q=Math.max(0,Math.ceil(q));return(q/60|0)+':'+String(q%60).padStart(2,'0')},T=s?['BERSANDAR','Silakan naik',`${n[1]} dalam ${m(n[0])}`]:KI.raid?['BERTEMPUR','Jembatan ditutup','Berlindung di darat']:KN_.w===1?['BERLAYAR','Dikemudikan kapten','Temui Sersan Damar']:['TERBANG','Jembatan ditutup','Temui Sersan Damar'],k=T.join();if(k===PLS.tx)return;PLS.tx=k;
 const g=P.c.getContext('2d');g.fillStyle='#07131f';g.fillRect(0,0,512,256);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#8fb4d8';g.font='800 26px Nunito,Arial,sans-serif';g.fillText('KAPAL INDUK NUSANTARA',256,34);g.fillStyle=s?'#5dff9a':'#ff8a6a';g.font='900 74px Nunito,Arial,sans-serif';g.fillText(T[0],256,102,480);g.fillStyle='#fff';g.font='800 34px Nunito,Arial,sans-serif';g.fillText(T[1],256,166,480);g.fillStyle='#ffd76a';g.fillText(T[2],256,216,480);P.t.needsUpdate=true}

/* ---------- awak pelabuhan ---------- */
{const o=(x,z,ry,w,p,k,j)=>({x,z,y:PLN.y,ry,w:AWW[w],p,k,j});
 PLS.awak=aRegu(PNTI.G,'dek',[o(-459.4,-138.6,Math.PI/2,'navy','istirahat',1),o(-455,-151.5,Math.PI/2,'navy','istirahat',2),o(-505,-138.5,0,'kuning','periksa',0),o(-528.5,-202,2,'merah','bicara',3),o(-545,-262,1,'kuning','tunjuk',1),o(-566,-226,-1.4,'kuning','marsal',2),o(-650,-164,-1.57,'kuning','marsal',0),o(-650,-206,-1.57,'merah','istirahat',1),o(-508,-210,.4,'hijau','periksa',2),o(-586,-150,.9,'kuning','jongkok',3),o(-527.2,-203.2,-1.1,'hijau','bicara',0)],{atur:awpDarat});[[-459.4,-138.6],[-455,-151.5],[-505,-138.5],[-528.5,-202],[-545,-262],[-566,-226],[-650,-164],[-650,-206],[-508,-210],[-586,-150]].forEach(([x,z])=>circ.push([x,z,.4]))}
// dari pelabuhan dan dari geladak kapal yang bersandar, kota di kejauhan tertutup bukit dan pangkalan, jadi tidak digambar
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);if(LAMA.visible&&ptAda&&!FLM.on&&!FLY&&!RK.naik&&!RK.or&&p.y<60&&(KI.on?KI.x>-760:p.x<-440&&plnDi(p.x,p.z)||plnJemb(p.x,p.z)))LAMA.visible=false;
 if(!FLM.on&&!KI.on&&!FLY&&!GFX.r&&GFX.g!==1&&ptAda&&plnDi(p.x,p.z)&&cam.getWorldDirection(_plA).x>.3){if(cam.far!==760){cam.far=760;PLS.far=1;cam.updateProjectionMatrix()}}else if(PLS.far){PLS.far=0;if(cam.far===760){cam.far=CF0;cam.updateProjectionMatrix()}}}}
{const T={id:'pelabuhan',n:'Pelabuhan Nusantara',ic:'⚓',at:[-438,-158]};TP.push(T);buatTP([T])}
PLNH.push([-576,-206,12,52,0],[-576,-262,12,52,0],[-474,-276,10,42,0]);

/* ---------- detak ---------- */
function plnTick(dt,t){const p=pl.position,s=plnSandar(),J=PLN.j;PLS.s+=Math.max(-dt/.9,Math.min(dt/2.2,(s?1:0)-PLS.s));
 if(!KI.on&&PLS.s<.9&&p.x<J.xc+.4&&p.x>J.xc-4&&Math.abs(p.z-J.z)<J.w&&p.y>J.h-3){p.x=J.xc+1.6;p.y=J.h;vy=0;if(performance.now()>PLS.usir){PLS.usir=performance.now()+5000;toast('Jembatan ditarik','Nusantara akan lepas landas')}}
 if(!ptAda)return;const dk=Math.hypot(p.x+560,p.z+180)<(GFX.r?200:330);PLS.lidah.position.x=J.xc+.45+(1-ptS(0,1,PLS.s))*6.2;PLS.lidah.visible=dk;PLS.tali.visible=s&&dk;PLS.pintu.forEach((q,i)=>{q.visible=dk;q.position.z=J.z+(i?1:-1)*(1.25+2.4*ptS(.2,.9,PLS.s))});PLS.awak.G.visible=dk;if(dk&&dt)PLS.awak.tick(dt,t,p.x,p.z,GFX.r?80:170);PLS.papan.b.visible=dk;
 PLS.lampu.forEach(g=>{g.visible=dk;g.material.color.setHex(PLS.s>.9?0x4dff8a:0xff4a3a);g.material.opacity=PLS.s>.9?.9:.45+.45*Math.sin(t/160)});
 if(dk&&(PLS.tp-=dt)<=0){PLS.tp=.5;plnPapan()}
 // tanpa Kartu Awak: penjelasan di palang kaki jembatan
 if(p.x<J.xa-1.2&&p.x>J.xa-4&&Math.abs(p.z-J.z)<2.4&&p.y<3&&!KI.on&&!dlgOpen&&!PANEL&&!izBoleh('kapal')&&performance.now()>PLS.usir){PLS.usir=performance.now()+6000;bolehAngkasa('kapal')}}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);plnTick(dt,t)}}
Object.assign(window,{__pln:{PLN,PLS,plnSandar,plnDi,plnY,plnPadat,plnBerikut,groundAt:(...a)=>groundAt(...a),hit:(...a)=>hit(...a),inPool:(...a)=>inPool(...a),scene,obb,circ}});
