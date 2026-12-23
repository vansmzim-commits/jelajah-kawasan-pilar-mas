/* =====================================================================
   KOTA PETUALANG — di sawah utara Kolam Dewasa (piksel peta 790–1045 × 338–640)
   ===================================================================== */
const KX0=(790-575)*S,KX1=(1045-575)*S,KZ0=(338-680)*S,KZ1=(640-680)*S,GX=(902-575)*S,KZM=-92;
const KOTA=new THREE.Group();scene.add(KOTA);
const DYN=[];// objek bergerak (tidak digabung)
const dyn=o=>{o.userData.dyn=1;DYN.push(o);return o};
function groundPlane(x0,z0,x1,z1,m,y){const g=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),m);g.rotation.x=-Math.PI/2;g.position.set((x0+x1)/2,y,(z0+z1)/2);g.receiveShadow=true;KOTA.add(g);return g}
const gmat=(painter,rx,ry,off)=>{const t=painter().clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return new THREE.MeshLambertMaterial({map:t,polygonOffset:true,polygonOffsetFactor:off,polygonOffsetUnits:off})};
// tanah kota & ladang
groundPlane(KX0-2,-92,KX1+2,-12.6,gmat(T_GRASS,22,16,-1),0.02);
groundPlane(KX0-2,KZ0-2,KX1+2,-92,gmat(T_WILD,22,12,-1),0.02);
const cob=(x0,z0,x1,z1)=>groundPlane(x0,z0,x1,z1,gmat(T_COBBLE,Math.max(1,(x1-x0)/3.2),Math.max(1,(z1-z0)/3.2),-2),0.04);
cob(GX-4.3,-36,GX+4.3,-9.5);          // jalan raya dari gerbang
cob(GX-4,-70,GX+4,-58);               // ke Balai Ksatria
cob(GX-22.8,-60,GX-12.8,-20);cob(GX+12.8,-60,GX+22.8,-20); // jalan barat & timur, sama jauh dari sumbu gerbang
cob(GX-13.6,-51,GX+13.6,-45);                 // penghubung alun-alun
cob(GX-22.8,-97,GX-16.6,-60);cob(GX+16.6,-100,GX+22.8,-60);     // jalan ke Ladang Liar & Arena
cob(GX+22.8,-100,186,-93.6);cob(GX+22.8,-79,172,-73); // ke Arena & sarang Naga Limbah
// batu tepi jalan, terputus di persimpangan dan di alun-alun
const taruhKota=g=>{scene.remove(g);KOTA.add(g);return g};
{const K=susunT(0,0),a=GX-22.8,b=GX-12.8,c=GX+12.8,d=GX+22.8,e=GX-16.6,f=GX+16.6,T=(x0,z0,x1,z1)=>{const w=Math.abs(x1-x0),l=Math.abs(z1-z0);K.B((x0+x1)/2,.08,(z0+z1)/2,w||.24,.16,l||.24,0xb7ab95)};
 [[a,-97,a,-20],[a,-20,b,-20],[b,-20,b,-43],[b,-53,b,-60],[e,-60,b,-60],[e,-60,e,-97],[c,-20,d,-20],[c,-20,c,-43],[c,-53,c,-60],[c,-60,f,-60],[f,-60,f,-100],[d,-20,d,-73],[d,-79,d,-93.6],[d,-73,172,-73],[d,-79,172,-79],[d,-93.6,186,-93.6],[f,-100,176,-100],[GX-4.3,-20,GX-4.3,-34.6],[GX+4.3,-20,GX+4.3,-34.6]].forEach(q=>T(...q));taruhKota(K.jadi(false));
 [[184,-61,197,-52],[184,-48,197,-39],[95.5,-41.5,102.5,-37.5]].forEach(([p,q,r,s],i)=>taruhKota(petakM(p,q,r,s,{pohon:i<2?3:1})))}
{const pz=new THREE.Mesh(new THREE.CircleGeometry(14,48),gmat(T_COBBLE,9,9,-3));pz.rotation.x=-Math.PI/2;pz.position.set(GX,0.05,-48);pz.receiveShadow=true;KOTA.add(pz);
 const rg=new THREE.Mesh(new THREE.RingGeometry(13.6,14.2,48),new THREE.MeshLambertMaterial({color:0xe0c27a,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));rg.rotation.x=-Math.PI/2;rg.position.set(GX,0.06,-48);KOTA.add(rg)}

/* ---------- tembok kota, menara sudut, gerbang ---------- */
const MERL=[];// posisi gigi tembok (instanced)
function wall(x0,z0,x1,z1,h=4.6,t=1.6){const L=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(x1-x0,z1-z0),g=GRP((x0+x0+x1-x0)/2,(z0+z1)/2,ang,KOTA);
 g.position.set((x0+x1)/2,0,(z0+z1)/2);BX(g,t,h,L,M_STONE(1,Math.max(1,L/4)),0,h/2,0);BX(g,t+0.5,0.35,L,M_DSTONE(1,Math.max(1,L/4)),0,0.17,0);BX(g,t+0.3,0.25,L,M_DSTONE(1,Math.max(1,L/4)),0,h,0);
 for(let s=-L/2+0.8;s<L/2-0.4;s+=1.7){MERL.push([toW(g,-t/2+0.25,s),h+0.55]);MERL.push([toW(g,t/2-0.25,s),h+0.55])}}
function tower(x,z,r=3.2,h=10,roofC=0x1d4ed8,fl=true){const g=GRP(x,z,0,KOTA);MK(g,cylG(r,r+0.35,h,20),M_STONE(4,3),0,h/2,0);MK(g,cylG(r+0.45,r+0.45,0.7,20),M_DSTONE(4,1),0,h+0.35,0);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;BX(g,0.8,0.8,0.6,M_DSTONE(),Math.cos(a)*(r+0.2),h+1.1,Math.sin(a)*(r+0.2),-a)}
 MK(g,coneG(r+0.9,r*1.9,20),roofC===0xb91c1c?M_ROOF('#dc2626','#7f1d1d',4,3):M_ROOF('#2563eb','#1e3a8a',4,3),0,h+1.1+r*0.95,0);MK(g,sphG(0.35,10,8),GOLD,0,h+1.2+r*1.9,0);
 if(fl){MK(g,cylG(0.06,0.06,2.4,6),IRON,0,h+2.4+r*1.9,0,1,1,1,0,false);dyn(flag(g,0.05,h+3+r*1.9,0,FLAGTX,1.3,1.9))}
 for(let i=0;i<4;i++){const a=i/4*Math.PI*2+0.4;const w=MK(g,BOXG,WIN,Math.cos(a)*(r+0.02),h*0.62,Math.sin(a)*(r+0.02),0.12,1.3,0.7,-a,false)}
 circ.push([x,z,r+0.4]);return g}
wall(KX0-0.8,KZ0-0.8,KX0-0.8,KZ1+0.8);wall(KX1+0.8,KZ0-0.8,KX1+0.8,KZ1+0.8);wall(KX0-0.8,KZ0-0.8,(KX0+KX1)/2-5.6,KZ0-0.8);wall((KX0+KX1)/2+5.6,KZ0-0.8,KX1+0.8,KZ0-0.8);
wall(KX0-0.8,KZ1+0.8,GX-5.6,KZ1+0.8);wall(GX+5.6,KZ1+0.8,KX1+0.8,KZ1+0.8);
[[KX0-0.8,KZ0-0.8],[KX1+0.8,KZ0-0.8],[KX0-0.8,KZ1+0.8],[KX1+0.8,KZ1+0.8]].forEach(([x,z])=>tower(x,z,3.3,10.5));
tower(KX0-0.8,-82,2.6,8.4,0xb91c1c,false);tower(KX1+0.8,-82,2.6,8.4,0xb91c1c,false);[-5.8,5.8].forEach(d=>tower((KX0+KX1)/2+d,KZ0-0.8,1.9,8.6,0xb91c1c));
// gerbang utama
{const g=GRP(GX,KZ1+0.8,0,KOTA);
 [-5.6,5.6].forEach(sx=>{MK(g,cylG(2.6,2.9,11,20),M_STONE(4,3),sx,5.5,0);MK(g,cylG(3.05,3.05,0.7,20),M_DSTONE(4,1),sx,11.35,0);
  MK(g,coneG(3.4,5.6,20),M_ROOF('#2563eb','#1e3a8a',4,3),sx,14.5,0);MK(g,sphG(0.35,10,8),GOLD,sx,17.4,0);MK(g,cylG(0.06,0.06,2.2,6),IRON,sx,18.5,0,1,1,1,0,false);dyn(flag(g,sx+0.05,19.1,0,FLAGRED,1.3,1.9));
  torch(g,sx+(sx<0?2.2:-2.2),3.6,2.15);torch(g,sx+(sx<0?2.2:-2.2),3.6,-2.15);circ.push([GX+sx,KZ1+0.8,3.1])});
 BX(g,8.6,3.4,2.4,M_STONE(3,1),0,8.8,0);BX(g,9.4,0.5,2.9,M_DSTONE(3,1),0,10.7,0);
 for(let i=-3;i<=3;i++)BX(g,0.7,0.8,0.6,M_DSTONE(),i*1.3,11.35,0.9),BX(g,0.7,0.8,0.6,M_DSTONE(),i*1.3,11.35,-0.9);
 const arch=MK(g,new THREE.TorusGeometry(3.25,0.55,8,24,Math.PI),M_DSTONE(3,1),0,5.9,1.0,1,0.62,1,0);arch.rotation.z=0;const a2=arch.clone();a2.position.z=-1.0;g.add(a2);
 for(let i=-3;i<=3;i++){MK(g,cylG(0.07,0.07,2.1,6),GOLD,i*0.85,7.3,0,1,1,1,0,false);MK(g,coneG(0.1,0.25,6),GOLD,i*0.85,6.15,0,1,-1,1,0,false)}BX(g,6.4,0.18,0.18,GOLD,0,6.6,0,0,false);
 signBoard(g,'KOTA PETUALANG','Ksatria Kebersihan Pilar Mas',7.4,1.8,0,9.3,1.25,0,'#10335f','#ffd23f');
 signBoard(g,'SELAMAT BERTUALANG!','Jaga kebersihan, jadilah pahlawan',7.4,1.8,0,9.3,-1.25,Math.PI,'#10335f','#ffd23f');
 // jembatan batu dari kawasan ke gerbang
 BX(g,9,0.3,6.2,M_DSTONE(2,2),0,0.08,4.6,0,false);[-4.3,4.3].forEach(sx=>{BX(g,0.45,0.9,6.2,M_STONE(1,2),sx,0.45,4.6);for(let k=0;k<3;k++)MK(g,sphG(0.28,8,6),M_STONE(),sx,1.05,2.2+k*2.4)})}
// gigi tembok: satu InstancedMesh supaya ringan
{const im=new THREE.InstancedMesh(BOXG,M_DSTONE(),MERL.length),o=new THREE.Object3D();MERL.forEach(([[x,z],y],i)=>{o.position.set(x,y,z);o.scale.set(0.75,0.9,0.75);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.castShadow=true;im.receiveShadow=true;KOTA.add(im)}
// spanduk lambang di sisi dalam tembok selatan & samping
for(let x=KX0+8;x<KX1-4;x+=13){if(Math.abs(x-GX)<10)continue;const b=new THREE.Mesh(new THREE.PlaneGeometry(1.7,2.6),new THREE.MeshLambertMaterial({map:FLAGTX,side:THREE.DoubleSide}));b.position.set(x,2.9,KZ1-0.02);b.rotation.y=Math.PI;KOTA.add(b);
 BX(KOTA,2.1,0.12,0.12,GOLD,x,4.25,KZ1-0.06,0,false)}
for(let z=KZ1-14;z>-88;z-=16){[KX0+0.02,KX1-0.02].forEach((x,i)=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(1.7,2.6),new THREE.MeshLambertMaterial({map:i?FLAGRED:FLAGTX,side:THREE.DoubleSide}));b.position.set(x,2.9,z);b.rotation.y=i?-Math.PI/2:Math.PI/2;KOTA.add(b)});
 torch(KOTA,KX0+0.25,3.4,z-8);torch(KOTA,KX1-0.25,3.4,z-8)}

/* ---------- alun-alun: air mancur & patung ksatria ---------- */
const WATERM=new THREE.MeshLambertMaterial({color:0x4fd1f5,emissive:0x0b4a6b,transparent:true,opacity:.82});
let JET=null,JETR=null;
{const g=GRP(GX,-48,0,KOTA);
 MK(g,cylG(4.8,5,0.8,32),M_MARBLE(6,1),0,0.4,0);MK(g,cylG(4.95,4.95,0.15,32),GOLD,0,0.84,0,1,1,1,0,false);MK(g,cylG(4.4,4.4,0.1,32),WATERM,0,0.7,0,1,1,1,0,false);
 MK(g,cylG(1.1,1.4,2.2,16),M_MARBLE(2,1),0,1.6,0);MK(g,cylG(2.3,1.2,0.5,24),M_MARBLE(3,1),0,2.85,0);MK(g,cylG(2.1,2.1,0.08,24),WATERM,0,3.06,0,1,1,1,0,false);
 MK(g,cylG(0.6,0.8,1.0,12),M_MARBLE(),0,3.4,0);MK(g,cylG(0.85,0.85,0.12,12),GOLD,0,3.95,0,1,1,1,0,false);
 // patung ksatria emas mengangkat pedang
 const k=new THREE.Group();k.position.set(0,4.0,0);g.add(k);const P=(geo,x,y,z,sx,sy,sz,m=GOLD)=>MK(k,geo,m,x,y,z,sx,sy,sz,0,true);
 P(BOXG,-0.22,0.55,0,0.3,1.1,0.34);P(BOXG,0.22,0.55,0,0.3,1.1,0.34);P(BOXG,0,1.55,0,0.85,1.0,0.5);P(sphG(0.33,14,10),0,2.35,0,1,1,1);
 P(sphG(0.36,14,8),0,2.42,0,1,0.85,1,SILVER);P(BOXG,0,2.85,-0.05,0.08,0.4,0.5,new THREE.MeshLambertMaterial({color:0xb91c1c}));
 P(BOXG,-0.58,1.6,0,0.24,0.8,0.26);const ar=P(BOXG,0.55,2.2,0,0.24,0.8,0.26);ar.rotation.z=0.25;
 P(BOXG,0.75,3.15,0,0.12,1.7,0.05,SILVER);P(BOXG,0.72,2.3,0,0.5,0.1,0.14);P(sphG(0.4,12,8),-0.68,1.5,0.18,1,1,0.3,SILVER);
 const cape=P(BOXG,0,1.3,-0.32,0.9,1.9,0.06,new THREE.MeshLambertMaterial({color:0xb91c1c}));cape.rotation.x=0.12;
 // semburan air (bergerak)
 JET=dyn(MK(g,cylG(0.1,0.22,1.6,10,true),new THREE.MeshBasicMaterial({color:0xbfefff,transparent:true,opacity:.55,depthWrite:false}),0,7.6,0,1,1,1,0,false));JET.visible=false;
 JETR=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const d=dyn(MK(g,sphG(0.12,6,4),new THREE.MeshBasicMaterial({color:0xdff7ff,transparent:true,opacity:.8}),Math.cos(a)*1.7,3.4,Math.sin(a)*1.7,1,1,1,0,false));d.userData.a=a;d.userData.t=i/8;JETR.push(d)}
 circ.push([GX,-48,5.1]);
 const pl2=cv(512,128,(c)=>{c.fillStyle='#10335f';c.fillRect(0,0,512,128);c.strokeStyle='#e0a92a';c.lineWidth=8;c.strokeRect(6,6,500,116);c.fillStyle='#ffd23f';c.font='900 46px Nunito,sans-serif';c.textAlign='center';c.fillText('KSATRIA PILAR MAS',256,62);c.fillStyle='#fff';c.font='700 26px Nunito,sans-serif';c.fillText('Berani · Jujur · Cinta Kebersihan',256,100)});
 [0,Math.PI].forEach(r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,0.55),new THREE.MeshLambertMaterial({map:pl2}));m.position.set(Math.sin(r)*1.42,1.75,Math.cos(r)*1.42);m.rotation.y=r;g.add(m)})}
// lampu, bangku, bedeng bunga, tong pilah sampah
for(let i=0;i<10;i++){const a=i/10*Math.PI*2+0.31;if(Math.abs(Math.sin(a))>0.97)continue;lamp(KOTA,GX+Math.cos(a)*12.8,-48+Math.sin(a)*12.8)}
[-22,-28].forEach(z=>{lamp(KOTA,GX-5.2,z);lamp(KOTA,GX+5.2,z)});[-62,-67].forEach(z=>{lamp(KOTA,GX-5,z);lamp(KOTA,GX+5,z)});
function bench(par,x,z,ry){const g=GRP(x,z,ry,par);BX(g,2.2,0.12,0.6,M_WOOD(),0,0.55,0);BX(g,2.2,0.5,0.1,M_WOOD(),0,0.9,-0.28);[-0.95,0.95].forEach(s=>{BX(g,0.1,0.55,0.55,IRON,s,0.28,0);BX(g,0.1,0.6,0.1,IRON,s,0.85,-0.28)});colB(g,0,0,1.1,0.35)}
[[GX-9,-41,Math.PI*0.75],[GX+9,-41,-Math.PI*0.75],[GX-9,-55,Math.PI*0.25],[GX+9,-55,-Math.PI*0.25]].forEach(([x,z,r])=>bench(KOTA,x,z,r));
const FLW=[];
function bed(x,z,r=1.6){const g=GRP(x,z,0,KOTA);MK(g,cylG(r,r,0.5,20),M_STONE(3,1),0,0.25,0);MK(g,cylG(r-0.15,r-0.15,0.1,20),new THREE.MeshLambertMaterial({color:0x5a3b22}),0,0.5,0,1,1,1,0,false);
 for(let i=0;i<14;i++){const a=Math.random()*6.28,rr=Math.random()*(r-0.4);FLW.push([x+Math.cos(a)*rr,0.62+Math.random()*0.15,z+Math.sin(a)*rr,i%5])}circ.push([x,z,r])}
[[GX-7.5,-31],[GX+7.5,-31],[GX-11,-66],[GX+11,-66]].forEach(([x,z])=>bed(x,z,1.5));
// tong pilah sampah (edukasi)
{const g=GRP(GX+6.6,-37.5,-Math.PI/2,KOTA);[['#16a34a','ORGANIK'],['#eab308','ANORGANIK'],['#dc2626','B3']].forEach(([c,t],i)=>{const x=(i-1)*0.95;
  MK(g,cylG(0.38,0.32,1.0,14),new THREE.MeshLambertMaterial({color:new THREE.Color(c)}),x,0.5,0);MK(g,cylG(0.42,0.42,0.12,14),new THREE.MeshLambertMaterial({color:new THREE.Color(c).multiplyScalar(0.75)}),x,1.06,0);
  const lt=cv(128,64,(q)=>{q.fillStyle='#fff';q.fillRect(0,0,128,64);q.fillStyle=c;q.font='900 22px Nunito,sans-serif';q.textAlign='center';q.fillText(t,64,40,120)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(0.55,0.27),new THREE.MeshLambertMaterial({map:lt}));m.position.set(x,0.6,0.37);g.add(m)});
 signBoard(g,'PILAH SAMPAHMU!','Organik · Anorganik · B3',2.8,0.9,0,1.9,0,0,'#14532d','#bbf7d0');BX(g,0.1,1.5,0.1,M_WOOD(),-1.3,0.75,-0.1);BX(g,0.1,1.5,0.1,M_WOOD(),1.3,0.75,-0.1);colB(g,0,0,1.5,0.5)}
