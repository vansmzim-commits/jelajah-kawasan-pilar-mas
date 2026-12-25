/* =====================================================================
   BENTENG BINTANG — benteng antariksa yang dipertahankan di Pertempuran Galaksi.
     Bentuk bintang delapan: kota bertingkat di tengah, delapan bastion bermeriam, taman berkubah, dan inti perisai di puncak.
     bgtBuat() -> {g, meriam, garap(ms), jarak(p), tick(dt,t)} ; memakai alat galangan yang sama dengan kapal ras.
   Satuan meter, jari-jari sekitar 290, tinggi -190..240.
   ===================================================================== */
const BGC={w:0xb4bac0,l:0x868f99,g:0x4a525c,k:0x14181d,d:0x343c46,m:0x6a727c,r:0x9c1f26,e:0xc48a16,o:[1,.62,.2],f:[.5,.85,1],h:[1,.86,.6]};
const bgNg=(n,r,a=0)=>[...Array(n)].map((_,i)=>{const t=a+i*Math.PI*2/n;return[Math.sin(t)*r,Math.cos(t)*r]});
const BGD={Q:null,L:[],S:null};
// ubin besar dan sedikit aksen: benteng jauh lebih besar daripada bangunan kapal
const bgTumpuk=(R,P,L,o={})=>krTumpuk(R,P,L,Object.assign({a:6,a2:11,b:5,aksen:[.3,.34,.4]},o));
const bgBadanG=kiSekali(()=>{const R=new Rakit(),c=BGC,r=krAcak(4711),n16=Math.PI/16;R.tugas=GFX.r||HEMAT?null:[];
 // piringan utama dan kota bertingkat
 const A=bgNg(16,156,n16);bgTumpuk(R,A,[[72,-74],[34,-48,c.g],[8,-30,c.d],[0,-20,c.l],[2,-19,c.k],[2,-9,c.k],[0,-8,c.l],[0,8,c.w],[10,17,c.w]],{atap:c.g});krLampu(R,A,1.6,-14,5.4,{jarak:7,isi:.6,r,padam:.2});
 const B=bgNg(16,104,n16);bgTumpuk(R,B,[[0,17],[0,22,c.d],[1.4,22.4,c.k],[1.4,30,c.k],[0,30.4,c.l],[0,38,c.w],[7,44,c.w]],{atap:c.g});krLampu(R,B,1,26,4.4,{jarak:5.4,isi:.6,r,padam:.24});
 const C=bgNg(12,72);bgTumpuk(R,C,[[0,44],[0,50,c.l],[1.2,50.4,c.k],[1.2,57,c.k],[0,57.4,c.l],[0,62,c.w],[1.2,62.4,c.k],[1.2,69,c.k],[0,69.4,c.l],[3,78,c.w],[14,86,c.w]],{atap:c.g});[53.6,65.8].forEach(y=>krLampu(R,C,.8,y,3.8,{jarak:4.4,isi:.62,r,padam:.3}));
 const D=bgNg(8,33,Math.PI/8);bgTumpuk(R,D,[[0,86],[4,94,c.d],[9,132,c.l]],{atap:null});for(let i=0;i<8;i++){const a=i*Math.PI/4;R.ta(krKotak(1.1,30,.8),i%2?c.o:c.f,[Math.sin(a)*24.6,112,Math.cos(a)*24.6],[.13*0,a,0],1,{g:1})}
 const E=bgNg(16,56,n16);bgTumpuk(R,E,[[26,128],[6,137,c.d],[0,140,c.l],[1.2,140.4,c.k],[1.2,147,c.k],[0,147.4,c.l],[4,153,c.w],[20,158,c.w]],{atap:c.g});krLampu(R,E,.8,143.7,4,{jarak:3.8,isi:.66,r,padam:.1,w:c.h});
 bgTumpuk(R,bgNg(8,20),[[0,158],[2,170,c.l],[8,178,c.w]],{atap:c.d});R.ta(cylG(1.6,5,44,10),c.d,[0,198,0]);[186,196,206].forEach((y,i)=>R.ta(TRS(13-i*2.6,.8,8,36),i%2?c.l:c.e,[0,y,0],[Math.PI/2,0,0]));
 // sirip menara
 for(let i=0;i<4;i++)R.di([0,0,0],[0,i*Math.PI/2+Math.PI/4,0],1,q=>{bgTumpuk(q,[[-2.4,30],[2.4,30],[1.6,62],[-1.6,62]],[[0,78],[0,96,c.l],[1,104,c.r]],{atap:c.w});q.ta(krKotak(3,26,20),c.l,[0,112,30],[.5,0,0])});
 // bawah: tungku tenaga
 const F=bgNg(12,86);bgTumpuk(R,F,[[70,-150],[46,-128,c.g],[30,-104,c.d],[30,-100,c.k],[30,-90,c.k],[16,-88,c.l],[0,-72,c.g]],{atap:null});krLampu(R,F,30.4,-95,7,{jarak:5,isi:.5,r,padam:0,w:c.f});R.ta(cylG(9,2,46,12),c.d,[0,-170,0]);[-156,-168,-180].forEach((y,i)=>R.ta(TRS(11-i*2.4,1,8,28),c.f,[0,y,0],[Math.PI/2,0,0],1,{g:1}));
 // delapan lengan dan bastion
 for(let i=0;i<8;i++)R.di([0,0,0],[0,i*Math.PI/4,0],1,q=>{const P=krKotakP(-17,17,138,222,0),L=[[-36,214],[36,214],[48,244],[0,294],[-48,244]];
   bgTumpuk(q,P,[[6,-22],[0,-16,c.g],[0,-7,c.d],[0,4,c.l],[5,10,c.w]],{atap:c.g});[-1,1].forEach(s=>{q.ta(krKotak(.8,1.4,70),i%2?c.f:c.o,[s*17.1,-3,180],[0,0,0],1,{g:1});q.ta(tabung([[s*12,-20,140,1.6],[s*13,-24,180,1.6],[s*12,-20,220,1.6]],8,7),c.m)});
   bgTumpuk(q,L,[[22,-46],[8,-32,c.g],[0,-20,c.d],[0,-14,c.l],[1.6,-13.6,c.k],[1.6,-5,c.k],[0,-4.6,c.l],[0,10,c.w],[9,18,c.w]],{atap:c.g});krLampu(q,L,1.2,-9.3,4.6,{jarak:5.4,isi:.6,r,padam:.2});q.ta(krKotak(20,.5,2),c.r,[0,18.2,222]);
   q.ta(cylG(12,13.4,3,20),c.d,[0,19,246]);q.ta(TRS(11.6,.5,6,32),c.o,[0,20.6,246],[Math.PI/2,0,0],1,{g:1});krStikerBintang(q,i);
   [-1,1].forEach(s=>{q.ta(cylG(.35,.6,16,6),c.l,[s*30,25,226]);q.ta(sphG(1.1,8,6),0xff3a2e,[s*30,33.6,226],[0,0,0],1,{g:1})})});
 // dinding cincin di antara bastion
 for(let i=0;i<8;i++)R.di([0,0,0],[0,(i+.5)*Math.PI/4,0],1,q=>{const P=[[-58,190],[58,190],[66,206],[-66,206]];bgTumpuk(q,P,[[3,-20],[0,-14,c.g],[0,-9,c.k],[0,-3,c.k],[0,4,c.l],[3,9,c.w]],{atap:c.g});krLampu(q,P,.3,-6,3.4,{jarak:5,isi:.55,r,padam:.3,sisi:[0,2]});
   // taman berkubah di piringan utama
   q.ta(cylG(17,18.5,5,24),c.l,[0,19,128]);q.ta(cylG(15.6,15.6,1.2,24),[.12,.34,.12],[0,21.6,128]);for(let k=0;k<9;k++){const a=k*2.4,d=3+k*1.25;q.ta(sphG(1.6+k%3*.5,8,6),k%2?[.16,.44,.16]:[.26,.5,.14],[Math.sin(a)*d,23.6,128+Math.cos(a)*d],[0,0,0],1,{g:.25})}
   for(let k=0;k<6;k++)q.ta(TRS(15.8,.32,5,20),c.l,[0,21.6,128],[0,k*Math.PI/6,0]);q.ta(TRS(15.9,.7,6,28),c.h,[0,22.4,128],[Math.PI/2,0,0],1,{g:.9})});
 const G=krAO(R.jadi(),6,.9);BGD.Q=R.tugas;BGD.S=G.userData.ruang;return G});
// bintang pada geladak bastion: bidang tipis, tanpa tekstur
function krStikerBintang(q,i){const P=[],N=[],I=[],n=10;P.push(0,18.4,268);N.push(0,1,0);for(let k=0;k<n;k++){const a=k*Math.PI*2/n,r=k%2?3.2:8;P.push(Math.sin(a)*r,18.4,268+Math.cos(a)*r);N.push(0,1,0)}for(let k=0;k<n;k++)I.push(0,k+1,(k+1)%n+1);q.ta(krGeo(P,N,I),i%2?BGC.r:BGC.e)}
const bgKacaM=kiSekali(()=>new THREE.MeshPhongMaterial({color:0x9fd8ff,transparent:true,opacity:.2,shininess:120,specular:0xffffff,depthWrite:false}));
function bgtBuat(){const g=new THREE.Group(),M=kiBahan(2,1.6),pas=(G,m,s=1)=>{const o=new THREE.Mesh(G,m);o.castShadow=!!s&&ebHalus;o.receiveShadow=ebHalus&&!!s;g.add(o);return o},_o=new THREE.Object3D();pas(bgBadanG(),M);
 const n=8,kc=new THREE.InstancedMesh(gget('bgKaca',()=>new THREE.SphereGeometry(15.4,24,10,0,6.2832,0,1.5708)),bgKacaM(),n);for(let i=0;i<n;i++){const a=(i+.5)*Math.PI/4;_o.position.set(Math.sin(a)*128,21.6,Math.cos(a)*128);_o.updateMatrix();kc.setMatrixAt(i,_o.matrix)}kc.renderOrder=3;g.add(kc);
 const T=new THREE.InstancedMesh(klTuretG(),M,n),L=new THREE.InstancedMesh(klLarasG(),M,n),S=2.1;[T,L].forEach(o=>{o.castShadow=ebHalus;o.frustumCulled=false;g.add(o)});
 const K={g,r:300,meriam:[...Array(n)].map((_,i)=>{const a=i*Math.PI/4;return{x:Math.sin(a)*246,y:20.5,z:Math.cos(a)*246,a0:a,ry:a,rx:-.12,m:0,cd:Math.random()*2}}),S};
 const inti=new THREE.Mesh(gget('bgInti',()=>new THREE.IcosahedronGeometry(6.5,GFX.r?1:3)),new THREE.MeshBasicMaterial({color:0xbfeaff}));inti.position.y=228;g.add(inti);const p=ebPijar(0x5fc8ff);p.position.y=228;p.scale.setScalar(80);g.add(p);const q=ebPijar(0x4fb0ff);q.position.y=-168;q.scale.setScalar(90);g.add(q);
 const ck=[0,1].map(i=>{const m=pas(gget('bgCk'+i,()=>{const R=new Rakit();R.ta(TRS(12+i*5,.7,8,48),BGC.w);for(let k=0;k<6;k++)R.ta(krKotak(2.2,2.2,1.6),k%2?BGC.f:BGC.r,[Math.cos(k*1.047)*(12+i*5),Math.sin(k*1.047)*(12+i*5),0],[0,0,k*1.047],1,{g:k%2?1:0});return R.jadi()}),M,0);m.position.y=228;return m});
 const dk=krDekat(BGD,M);g.add(dk.g);K.garap=dk.garap;K.jarak=dk.jarak;K.inti=p;
 K.tick=(dt,t)=>{K.meriam.forEach((e,i)=>{e.m*=Math.pow(.02,dt);_o.position.set(e.x,e.y,e.z);_o.rotation.set(0,e.ry,0);_o.scale.setScalar(S);_o.updateMatrix();T.setMatrixAt(i,_o.matrix);const s=Math.sin(e.ry),c=Math.cos(e.ry),u=(3.4-e.m)*S;_o.position.set(e.x+s*u,e.y+2.6*S,e.z+c*u);_o.rotation.set(e.rx,e.ry,0,'YXZ');_o.updateMatrix();L.setMatrixAt(i,_o.matrix)});T.instanceMatrix.needsUpdate=L.instanceMatrix.needsUpdate=true;
  ck[0].rotation.set(t*.7,t*.4,0);ck[1].rotation.set(-t*.4,.6,t*.5);p.scale.setScalar(80+Math.sin(t*2.3)*8)};K.tick(0,0);return K}
