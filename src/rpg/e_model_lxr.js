/* =====================================================================
   LXR-01 MOON EXPLORER X v2.95 — mobil bulan lapis baja mengikuti lembar desain Irpan (ORION Lunar Systems).
   Panjang 7,8 m, lebar 3,4 m, 8 roda. Depan = +z, lantai y = 0. Putih, abu, hitam, biru (lampu), merah (roket), emas (rincian).
   lxrBangun(C) mengisi C.body dan C.g: C.tb turet (diputar mengikuti kamera), C.mc moncong, C.lg = [bahu, siku] lengan robot, C.sen kubah sensor.
   ===================================================================== */
const LXW={p:0xeef1f5,a:0x9aa3ae,g:0x4a515b,h:0x15181d,b:0x2f8dff,m:0xd81e2c,e:0xf0b429};
// bidang datar tebal-satu-sisi; arah luar dihitung menjauhi titik `c`
function lxBid(R,k,w,P,m=1,c=[0,1.6,0],g=0){const v=P.map(p=>new THREE.Vector3(...p)),n=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).normalize(),t=v.reduce((a,b)=>a.add(b),new THREE.Vector3()).divideScalar(v.length).sub(new THREE.Vector3(c[0],c[1],c[2]===0?v[0].z*.75:c[2]));if(n.dot(t)<0){v.reverse();n.negate()}
 const p=[],q=[];for(let i=1;i<v.length-1;i++)[v[0],v[i],v[i+1]].forEach(a=>{p.push(a.x,a.y,a.z);q.push(n.x,n.y,n.z)});const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(q,3));R.ta(k,G,w,NOL,NOL,1,{m,g})}
// bidang yang digeser keluar sedikit, untuk kaca dan panel di atas badan
const lxGes=(P,d)=>{const v=P.map(p=>new THREE.Vector3(...p)),n=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).normalize();return s=>P.map((p,i)=>[p[0]+n.x*d*s,p[1]+n.y*d*s,p[2]+n.z*d*s])};
function lxRoda(){const R=new Rakit(),r=.76,h=.33,ax=[0,0,Math.PI/2];
 R.ta(bubut([[.46,-h],[.6,-h*1.02],[.7,-h*.9],[.745,-h*.55],[.75,0],[.745,h*.55],[.7,h*.9],[.6,h*1.02],[.46,h]],36),0x121417,[0,0,0],ax);
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2;[-1,1].forEach(s=>R.di([0,0,0],[a+(s>0?.12:0),0,0],1,q=>{q.ta(BOXG,0x23272d,[s*.2,.75,0],[.0,s*.35,0],[.25,.05,.1]);q.ta(BOXG,0x1b1e23,[s*.325,.66,0],[0,0,s*-.5],[.05,.18,.1])}))}
 for(let i=0;i<13;i++)R.di([0,0,0],[i/13*Math.PI*2,0,0],1,q=>[-1,1].forEach(s=>q.ta(BOXG,0xe9edf2,[s*.036,.762,0],[0,s*.75,0],[.1,.02,.045])));// panah putih di telapak
 [-1,1].forEach(s=>{R.ta(TRS(.475,.03,8,40),0xf2f5f8,[s*h*1.0,0,0],[0,Math.PI/2,0]);R.ta(cylG(.45,.45,.04,32),0x0c0e11,[s*.2,0,0],ax);for(let i=0;i<10;i++)R.di([0,0,0],[i/10*Math.PI*2,0,0],1,q=>q.ta(BOXG,0x3a4049,[s*.27,.27,0],[0,0,s*.18],[.05,.38,.055]));R.ta(cylG(.13,.16,.12,18),0x59616c,[s*.29,0,0],ax);R.ta(cylG(.06,.06,.13,14),LXW.b,[s*.3,0,0],ax,1,{g:1})});return R.jadi()}
const LXRT=()=>LXRT.t||(LXRT.t=cv(1024,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.textBaseline='middle';g.fillStyle='#f4f7fa';g.font='900 128px Arial,sans-serif';g.textAlign='left';g.fillText('LXR-01',14,76);g.font='800 40px Arial,sans-serif';g.fillText('MOON EXPLORER',18,176);g.fillStyle='#ff2a36';g.fillText('X',372,176);
 // lambang: cincin emas dan elang kecil
 g.strokeStyle='#f0b429';g.lineWidth=15;g.beginPath();g.arc(640,128,98,0,7);g.stroke();g.fillStyle='#f0b429';g.beginPath();g.moveTo(640,176);g.lineTo(616,132);g.lineTo(566,96);g.lineTo(624,108);g.lineTo(640,74);g.lineTo(656,108);g.lineTo(714,96);g.lineTo(664,132);g.closePath();g.fill();
 g.fillStyle='#f4f7fa';g.beginPath();g.moveTo(880,186);g.lineTo(852,128);g.lineTo(780,76);g.lineTo(862,96);g.lineTo(880,60);g.lineTo(898,96);g.lineTo(980,76);g.lineTo(908,128);g.closePath();g.fill()}));
function lxrBangun(C,kargo=false){const K=new Bengkel(),W=LXW,q=(k,w,P,m=1,c)=>lxBid(K,k,w,P,m,c);
 /* rangka bawah hitam di antara roda */
 q('baja',W.h,[[.95,.62,3.1],[.95,1.5,3.45],[.95,1.5,-3.8],[.95,.7,-3.6]]);q('baja',W.h,[[-.95,.62,3.1],[.95,.62,3.1],[.95,.7,-3.6],[-.95,.7,-3.6]],0);
 /* muka: pelat miring dengan lampu biru */
 q('baja',0x20242b,[[-.92,.66,3.3],[.92,.66,3.3],[1.12,1.52,3.88],[-1.12,1.52,3.88]],0,[0,1.2,0]);q('baja',W.g,[[.92,.66,3.3],[1.12,1.52,3.88],[1.42,1.56,3.2],[.95,.66,2.8]]);
 q('baja',W.h,[[-1.12,1.52,3.88],[1.12,1.52,3.88],[1.1,1.68,3.84],[-1.1,1.68,3.84]],0,[0,1.2,0]);q('baja',W.h,[[1.12,1.52,3.88],[1.42,1.56,3.2],[1.46,1.74,3.1],[1.1,1.68,3.84]]);
 K.ta('lampu',BOXG,0x7cc4ff,[.86,1.36,3.8],[.32,0,0],[.34,.11,.05],{m:1});K.ta('lampu',BOXG,0xe4f3ff,[.86,1.36,3.83],[.32,0,0],[.09,.08,.03]);K.ta('lampu',BOXG,0xe4f3ff,[-.86,1.36,3.83],[.32,0,0],[.09,.08,.03]);K.ta('lampu',BOXG,W.b,[0,1.4,3.81],[.32,0,0],[1.36,.025,.04]);K.ta('baja',BOXG,W.h,[0,.68,3.34],[.3,0,0],[1.9,.1,.16]);
 /* kap depan: putih di sisi, hitam di tengah */
 q('baja',W.p,[[1.1,1.68,3.84],[.42,1.7,3.84],[.42,2.02,2.62],[1.24,1.98,2.5]],1,[0,0,0]);q('baja',W.p,[[1.1,1.68,3.84],[1.46,1.74,3.1],[1.5,1.94,2.3],[1.24,1.98,2.5]],1,[0,1,0]);q('baja',W.g,[[-.42,1.7,3.84],[.42,1.7,3.84],[.42,2.02,2.62],[-.42,2.02,2.62]],0,[0,0,0]);
 K.ta('baja',kotakB(.72,.16,.8,.05),W.h,[0,2.0,2.78],[.26,0,0]);
 /* kaca depan dan samping, pilar putih */
 const A=[1.24,1.98,2.5],B_=[.06,2.02,2.62],D=[.06,2.68,1.1],E=[.98,2.62,1.0],F=[1.5,1.94,2.3],G=[1.46,2.02,.35],H=[1.12,2.62,.35];
 q('kaca',0x2f7fd6,[A,B_,D,E],1,[0,1,0]);q('kaca',0x2f7fd6,[A,F,[1.48,1.98,1.3],[1.1,2.55,.96],E],1,[0,1.4,1]);q('kaca',0x286fc0,[[1.48,2.0,1.22],G,H,[1.08,2.56,.92]],1,[0,1.4,1]);
 [[A,E,.07],[[1.48,1.99,1.26],[1.09,2.57,.94],.05],[[.3,2.04,2.6],[.3,2.72,1.06],.055]].forEach(([a,b,r])=>K.ta('baja',tabung([[a[0],a[1],a[2]+.02,r],[(a[0]+b[0])/2,(a[1]+b[1])/2+.04,(a[2]+b[2])/2+.03,r],[b[0],b[1]+.03,b[2],r]],6,6),a[0]===.3?W.p:W.g,NOL,NOL,1,{m:1}));
 /* alis lampu di atas kaca */
 K.ta('baja',kotakB(1.02,.16,.42,.05),W.h,[.56,2.74,1.06],[.12,-.1,-.05],1,{m:1});K.ta('lampu',BOXG,0x8fd0ff,[.62,2.74,1.29],[0,-.1,0],[.44,.07,.04],{m:1});
 /* sisi badan depan: hitam dengan tulisan, spatbor di atas roda */
 q('baja',W.h,[[1.46,1.74,3.1],[1.5,1.94,2.3],[1.5,2.0,.2],[1.55,1.6,.2],[1.5,1.58,2.4]],1,[0,1.8,1.5]);q('baja',W.h,[[.95,1.5,3.2],[1.46,1.72,3.1],[1.55,1.6,.2],[.95,1.5,.2]],1,[0,3,1.5]);
 q('baja',W.a,[G,[1.5,2.0,.2],[1.5,2.02,-.5],[1.12,2.72,-.5],H],1,[0,1.8,0]);
 /* atap */
 q('baja',W.p,[[0,2.72,1.1],[.98,2.64,1.0],[1.12,2.62,.35],[1.12,2.72,-.5],[0,2.84,-.5]],1,[0,1,0]);K.ta('baja',kotakB(.5,.06,1.3,.02),W.g,[.62,2.77,.2],[0,0,-.1],1,{m:1});
 /* pintu: jendela kecil dan tangga */
 K.ta('baja',kotakB(.1,.62,.62,.04),W.h,[1.36,2.32,-.12],[0,0,.52],1,{m:1});K.ta('kaca',BOXG,0x2f7fd6,[1.41,2.34,-.12],[0,0,.52],[.03,.36,.36],{m:1});[-.14,0,.14].forEach(y=>K.ta('krom',cylG(.02,.02,.42,6),0xc9d1da,[1.6,1.86+y,-.1],[Math.PI/2,0,0],1,{m:1}));[-.2,.2].forEach(z=>K.ta('krom',cylG(.02,.02,.4,6),0xc9d1da,[1.6,1.86,-.1+z],NOL,1,{m:1}));
 /* badan belakang */
 const zb=-3.88,zd=-.5;q('baja',0x262b33,[[1.55,1.56,zd],[1.6,2.12,zd],[1.6,2.12,zb+.1],[1.5,1.56,zb]],1,[0,1.8,-2]);q('baja',W.h,[[.95,1.5,zd],[1.55,1.56,zd],[1.5,1.56,zb],[.95,1.5,zb]],1,[0,3,-2]);
 if(!kargo){q('baja',W.p,[[1.6,2.12,zd-.1],[1.12,2.86,zd-.1],[1.12,2.86,-2.1],[1.6,2.12,-2.1]],1,[0,1.8,-2]);q('baja',W.a,[[1.6,2.12,-2.16],[1.12,2.86,-2.16],[1.1,2.82,zb+.35],[1.6,2.12,zb+.1]],1,[0,1.8,-2]);[-.95,-1.55,-2.6,-3.2].forEach(z=>K.ta('baja',kotakB(.09,.62,.5,.03),z<-2?W.p:W.a,[1.4,2.5,z],[0,0,.575],1,{m:1}));
  q('baja',W.a,[[0,2.92,zd],[1.12,2.86,zd-.1],[1.1,2.82,zb+.35],[0,2.88,zb+.35]],1,[0,1,-2]);q('baja',W.g,[[1.5,2.02,zd],[1.12,2.72,zd],[0,2.84,zd],[0,2.92,zd],[1.12,2.86,zd-.1],[1.6,2.12,zd-.1]],1,[0,2.2,-3])}
 else{K.ta('baja',kotakB(2.9,.14,3.3,.04),W.g,[0,2.14,-2.2]);[[-.72,-1.35],[.72,-1.35],[-.72,-3.0],[.72,-3.0]].forEach(([x,z],i)=>{K.ta('baja',kotakB(1.34,.92,1.5,.06),W.e,[x,2.68,z]);[-.5,0,.5].forEach(d=>K.ta('baja',BOXG,0xb8841a,[x,2.68,z+d],NOL,[1.37,.86,.07]));K.ta('rinci',BOXG,W.h,[x,3.16,z],NOL,[1.0,.05,.12])})}
 q('baja',0x1c2026,[[-1.5,1.56,zb],[1.5,1.56,zb],[1.6,2.12,zb+.1],[-1.6,2.12,zb+.1]],0,[0,1.8,-3]);if(!kargo)q('baja',W.h,[[-1.6,2.12,zb+.1],[1.6,2.12,zb+.1],[1.1,2.82,zb+.35],[-1.1,2.82,zb+.35]],0,[0,1.8,-3]);
 K.ta('lampu',BOXG,0xff2a30,[1.05,2.0,zb+.03],[-.17,0,0],[.5,.2,.05],{m:1});K.ta('lampu',BOXG,W.b,[0,1.72,zb-.0],[-.17,0,0],[1.1,.05,.04]);K.ta('lampu',BOXG,W.e,[1.57,1.6,-2.2],NOL,[.03,.035,2.9],{m:1});
 for(let i=0;i<3;i++)K.ta('krom',BOXG,0xdfe5ec,[1.61,1.78+i*.1,-2.75],NOL,[.05,.05,1.5],{m:1});
 /* suspensi dan lampu kolong */
 LXZ.forEach(z=>{K.ta('krom',cylG(.07,.07,.9,10),0x6b7480,[1.02,1.12,z+.1],[.2,0,-.5],1,{m:1});K.ta('rinci',cylG(.09,.09,2.2,10),0x2a2f37,[0,.76,z],[0,0,Math.PI/2])});K.ta('lampu',BOXG,W.b,[.98,1.02,-1.7],NOL,[.03,.3,.12],{m:1});
 /* antena */
 [[.95,-.7,1.7],[-1.0,-3.4,2.1],[.9,-3.5,1.5]].forEach(([x,z,h])=>{K.ta('rinci',cylG(.012,.02,h,6),0xaab2bc,[x,2.8+h/2,z]);K.ta('lampu',sphG(.03,8,6),W.m,[x,2.8+h,z])});
 K.pasang(C.body);
 /* tulisan dan lambang */
 const mt=new THREE.MeshBasicMaterial({map:LXRT(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),bid=(w,h,u0,u1,x,y,z,ry,rx=0)=>{const g=new THREE.PlaneGeometry(w,h),a=g.attributes.uv;for(let i=0;i<4;i++)a.setX(i,a.getX(i)?u1:u0);const m=new THREE.Mesh(g,mt);m.rotation.order='YXZ';m.position.set(x,y,z);m.rotation.set(rx,ry,0);C.body.add(m)};
 [-1,1].forEach(s=>{bid(1.2,.6,0,.47,s*1.56,1.74,1.25,s*Math.PI/2,.0);bid(.52,.52,.51,.74,s*1.6,1.85,-1.15,s*Math.PI/2,0)});bid(.6,.6,.74,.98,0,2.1,2.8,0,-1.31);
 const bagian=(par,x,y,z,f)=>{const g=new THREE.Group();g.position.set(x,y,z);const k=new Bengkel();f(k);k.pasang(g);par.add(g);return g};
 /* turet railgun */
 C.tb=bagian(C.body,0,2.84,-.05,k=>{k.ta('baja',cylG(.52,.6,.16,12),W.h,[0,.04,0]);k.ta('baja',kotakB(.8,.34,1.15,.08),W.g,[0,.28,-.05]);k.ta('baja',kotakB(.5,.2,.7,.05),W.p,[0,.48,-.2]);
  k.ta('baja',cylG(.17,.2,.9,12),W.h,[0,.36,.9],[Math.PI/2,0,0]);k.ta('krom',cylG(.115,.13,2.3,16),0x59616c,[0,.36,2.3],[Math.PI/2,0,0]);[-1,1].forEach(s=>k.ta('lampu',BOXG,W.b,[s*.125,.36,2.1],NOL,[.02,.035,1.5]));k.ta('krom',cylG(.17,.17,.42,16),0x8b95a1,[0,.36,3.42],[Math.PI/2,0,0]);k.ta('rinci',cylG(.13,.13,.02,16),0x0a0c0f,[0,.36,3.64],[Math.PI/2,0,0]);k.ta('lampu',sphG(.1,14,10),0x9fdcff,[0,.36,3.62])});
 C.mc=new THREE.Object3D();C.mc.position.set(0,.36,3.7);C.tb.add(C.mc);const cy=glowS(0x4aa8ff,1.1,.75);cy.material.fog=false;cy.name='peer';C.mc.add(cy);C.cy=cy;
 C.sen=bagian(C.tb,0,.66,-.3,k=>{k.ta('baja',cylG(.1,.14,.16,10),W.h);k.ta('baja',kotakB(.62,.3,.46,.09),W.p,[0,.24,0]);k.ta('kaca',BOXG,0x2f8dff,[0,.24,.235],NOL,[.44,.15,.03]);k.ta('lampu',sphG(.035,8,6),0xbfe6ff,[.12,.24,.26]);k.ta('baja',kotakB(.12,.2,.34,.03),W.g,[.36,.22,0],NOL,1,{m:1})});
 /* peluncur roket */
 if(!kargo)C.rk=bagian(C.body,0,2.88,-2.2,k=>{k.ta('baja',cylG(.24,.34,.24,12),W.h,[0,.1,0]);k.ta('baja',kotakB(1.16,.62,1.05,.1),W.a,[0,.54,0]);k.ta('baja',kotakB(1.0,.5,.1,.04),W.h,[0,.54,.52]);k.ta('baja',kotakB(.1,.44,.8,.03),W.p,[.6,.54,-.03],NOL,1,{m:1});for(let i=0;i<6;i++){const p=[(i%3-1)*.31,.42+(i>2?.25:0),.57];k.ta('rinci',cylG(.125,.125,.06,16),0x0b0d10,p,[Math.PI/2,0,0]);k.ta('cat',sphG(.1,14,10),W.m,p,NOL,[1,1,1.1]);k.ta('lampu',sphG(.03,8,6),0xff8a8a,[p[0]-.03,p[1]+.04,p[2]+.1])}});
 /* lengan robot emas di sisi kanan belakang */
 const bahu=bagian(C.body,1.62,2.2,-3.3,k=>{k.ta('baja',cylG(.17,.2,.24,14),W.h);k.ta('cat',kotakB(.17,.17,1.7,.05),W.e,[.02,.2,.85]);k.ta('krom',cylG(.13,.13,.24,14),0x8b95a1,[.02,.2,1.7],[0,0,Math.PI/2])}),siku=bagian(bahu,.02,.2,1.7,k=>{k.ta('cat',kotakB(.13,.13,1.5,.04),W.e,[0,0,-.75]);k.ta('krom',sphG(.11,12,8),0x8b95a1,[0,0,-1.5]);[-1,1].forEach(s=>k.ta('baja',kotakB(.04,.05,.36,.015),W.h,[s*.09,0,-1.68],[0,s*.25,0]));k.ta('lampu',sphG(.04,8,6),W.b,[0,.09,-1.5])});siku.position.z=1.7;C.lg=[bahu,siku];bahu.rotation.order=siku.rotation.order='YXZ';
 pasangRoda(C,lxRoda(),.76,LXZ.flatMap((z,i)=>[[1.34,z,i<2],[-1.34,z,i<2]]))}
const LXZ=[3.0,1.35,-.95,-2.65];
