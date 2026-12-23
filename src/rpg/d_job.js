/* ---------- model senjata job (4 tingkat) & 3 set armor baru ---------- */
const PH2=(c,e=0,sh=80,o)=>new THREE.MeshPhongMaterial(Object.assign({color:c,emissive:e,specular:0xffffff,shininess:sh},o||{}));
const NYALA=(g,y,c,s,sy=s)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.8}));sp.position.y=y;sp.scale.set(s,sy,1);g.add(sp);return sp};
function bilah(pts,m,d=0.022){const s=new THREE.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const geo=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:0.008,bevelSize:0.008,bevelSegments:1});geo.translate(0,0,-d/2);return new THREE.Mesh(geo,m)}
// tingkat langit: bentuk tingkat 4 dengan bahan baru, sayap kecil, dan permata yang mengorbit
const LGTW=[{m:PH2(0xeaf4ff,0x1b3b5c,130),t:PH2(0x60a5fa,0x1e3a8a,110),h:new THREE.MeshBasicMaterial({color:0xbfeaff}),g:0x7dd3fc,p:PH2(0x38bdf8,0x0369a1,130)},{m:PH2(0x4338ca,0x2a1470,130),t:PH2(0xf0abfc,0x86198f,120),h:new THREE.MeshBasicMaterial({color:0xffc6ff}),g:0xd58bff,p:PH2(0xfde68a,0xb45309,130)}];
function senjataLangit(j,q){const g=senjataJob(j,3),M=LGTW[q],y=j==='penjaga'?0.76:j==='pemanah'?0.05:j==='penyihir'||j==='tabib'?1:0.16,x=j==='pemanah'?0.16:0;
 g.traverse(o=>{if(o.isSprite){o.material.color.setHex(M.g);return}if(!o.isMesh)return;const c=o.material;o.material=c===GOLD||c===SILVER?M.t:c===GEMR||c===GEMB?M.p:c.isMeshBasicMaterial?M.h:c===MDLEATHER||c===eyeKJ?c:M.m});
 [-1,1].forEach(s=>{const w=bilah([[0,0],[0.1,0.05],[0.25,0.2],[0.19,0.03],[0.2,-0.05],[0.07,-0.06]],M.t,0.012);w.scale.set(s*(q?1.15:1),q?1.15:1,1);w.position.set(x+s*0.04,y,j==='penjaga'?0.16:0);g.add(w)});
 const o=new THREE.Group();o.position.set(x,j==='penjaga'?1.06:j==='penyihir'||j==='tabib'?1.02:0.34,0);o.userData.spin=1;g.add(o);for(let i=0;i<3+q*2;i++){const a=i/(3+q*2)*6.283;P_(o,new THREE.OctahedronGeometry(0.022+q*0.006),M.p,Math.cos(a)*0.17,Math.sin(a*2)*0.04,Math.sin(a)*0.17,1,1.7,1)}
 if(q)P_(o,new THREE.TorusGeometry(0.17,0.006,5,30),M.h,0,0,0).rotation.x=1.35;return g}
function senjataJob(j,tk){if(tk>3)return senjataLangit(j,tk-4);const g=new THREE.Group(),gr=(c,h=0.18)=>{P_(g,cylG(0.022,0.025,h,8),LM2(c),0,h/2-0.06,0);P_(g,sphG(0.034,10,8),GOLD,0,-0.08,0)};
 const glow=[null,0x7dd3fc,0xa78bfa,0xffa53a][tk];
 if(j==='pendekar'){gr([0x5b3a1e,0x1e3a8a,0x4c1d95,0x7f1d1d][tk]);const m=[SILVER,PH2(0xcfe8ff,0x12283a),PH2(0xfde047,0x6b4e00),PH2(0xff7a3a,0x8a1f00)][tk],w=0.045+tk*0.012,L=0.72+tk*0.13;
  if(tk===0)g.add(bilah([[-0.03,0.14],[0.035,0.14],[0.09,0.55],[0.08,0.76],[0.0,0.84],[-0.03,0.5]],m));
  else if(tk===2)g.add(bilah([[-w,0.14],[w,0.14],[w,0.42],[w+0.06,0.46],[w-0.01,0.72],[w+0.04,0.76],[0,0.14+L],[-w-0.02,0.7],[-w+0.02,0.66],[-w-0.05,0.4],[-w,0.36]],m));
  else g.add(bilah([[-w,0.14],[w,0.14],[w*1.25,L*0.75],[0,0.14+L],[-w*1.25,L*0.75]],m));
  P_(g,BOXG,GOLD,0,0.13,0,0.2+tk*0.04,0.04,0.06);if(tk)P_(g,sphG(0.035,10,8),tk===3?GEMR:GEMB,0,0.13,0.035);if(tk===3){[-1,1].forEach(s=>P_(g,coneG(0.035,0.16,6),GOLD,s*0.16,0.2,0).rotation.z=-s*0.5);P_(g,BOXG,LIGHTB,0,0.55,0,0.02,0.62,0.045)}}
 else if(j==='penjaga'){P_(g,cylG(0.026,0.03,0.85,8),[MWOODL,IRON,PH2(0x475569),PH2(0x3b1d0a)][tk],0,0.3,0);[0,0.2].forEach(y=>P_(g,cylG(0.034,0.034,0.03,8),GOLD,0,y,0));
  if(tk===0){P_(g,cylG(0.12,0.08,0.36,10),MWOODL,0,0.75,0);for(let i=0;i<8;i++){const a=i*0.785;P_(g,sphG(0.03,6,4),IRON,Math.cos(a)*0.11,0.7+(i%2)*0.14,Math.sin(a)*0.11)}}
  else{const m=[0,SILVER,PH2(0x7dd3fc,0x0b4a6b,120,{transparent:true,opacity:.9}),PH2(0x44403c,0x7c2d12)][tk],s=0.2+tk*0.035;P_(g,BOXG,m,0,0.76,0,s*2.1,s,s);[-1,1].forEach(q=>P_(g,BOXG,GOLD,q*s*1.05,0.76,0,0.035,s*1.15,s*1.15));P_(g,STARG,GOLD,0,0.76,s*0.55,0.16,0.16,0.14);
   if(tk===2)[-1,1].forEach(q=>P_(g,coneG(0.07,0.24,5),m,q*0.16,0.98,0));if(tk===3)for(let i=0;i<3;i++)P_(g,BOXG,LIGHTB,-0.14+i*0.14,0.76,0,0.025,s*1.02,s*1.04)}}
 else if(j==='pemanah'){const m=[MWOODL,PH2(0x7c4a24,0,40),PH2(0x67e8f9,0x0e5a70),GOLD][tk],R_=0.5+tk*0.05;
  const a=P_(g,new THREE.TorusGeometry(R_,0.024+tk*0.003,8,28,Math.PI*0.86),m,-R_*0.72,0.05,0);a.rotation.z=-Math.PI*0.43;const e=[Math.cos(Math.PI*0.43)*R_-R_*0.72,Math.sin(Math.PI*0.43)*R_];
  P_(g,cylG(0.005,0.005,e[1]*2,4),new THREE.MeshBasicMaterial({color:tk>1?0xffffff:0xe5e7eb}),e[0],0.05,0);P_(g,cylG(0.036,0.036,0.16,8),MDLEATHER,R_*0.28,0.05,0);
  if(tk)[-1,1].forEach(s=>{P_(g,coneG(0.04,0.16,6),tk===3?GEMR:SILVER,e[0],0.05+s*(e[1]+0.04),0).rotation.z=s>0?0:Math.PI});
  if(tk===3)[-1,1].forEach(s=>{const w=bilah([[0,0],[0.34,0.16],[0.26,0.02],[0.3,-0.06],[0.05,-0.1]],GOLD,0.012);w.position.set(R_*0.22,0.05+s*0.2,0);w.rotation.z=s*0.7;w.scale.y=s;g.add(w)});if(tk>1){const s=NYALA(g,0.05,glow,0.8);s.position.x=0.1}}
 else if(j==='penyihir'||j==='tabib'){const T=j==='tabib',m=T?[MWOODL,LM2(0x4d7c0f),PH2(0x166534),PH2(0xfef3c7)][tk]:[LM2(0x7f1d1d),PH2(0x1e3a8a),PH2(0x312e81),PH2(0x1e1b4b)][tk];P_(g,cylG(0.02,0.027,1.05,8),m,0,0.35,0);[0,0.6].forEach(y=>P_(g,cylG(0.032,0.032,0.03,8),GOLD,0,y,0));
  if(T){const lf=[LM2(0x4ade80),PH2(0xf9a8d4,0x4a1030),PH2(0x86efac,0x14532d),PH2(0xfde68a,0x6b4e00)][tk],n=[3,8,6,10][tk];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,p=P_(g,sphG(0.1,8,6),lf,Math.cos(a)*0.11,0.96+(tk===1?0:(i%2)*0.08),Math.sin(a)*0.11,0.5,1.2,0.35);p.rotation.set(Math.sin(a)*0.7,-a,-Math.cos(a)*0.7)}
   P_(g,sphG(0.065,12,8),[LM2(0xfde047),PH2(0xfde047,0x7a5a00),GEMB,LIGHTB][tk],0,1.0,0);if(tk)NYALA(g,1,[0,0xf9a8d4,0x86efac,0xffe9a0][tk],0.5+tk*0.1)}
  else{const gem=[GEMR,PH2(0x38bdf8,0x075985,120),PH2(0xe0e7ff,0x6366f1,120),PH2(0xc084fc,0x7e22ce,120)][tk];P_(g,tk===1?new THREE.OctahedronGeometry(0.1):sphG(0.085,14,10),gem,0,1.0,0);
   if(tk===2){const c=P_(g,new THREE.TorusGeometry(0.17,0.024,6,24,Math.PI*1.4),SILVER,0,1.0,0);c.rotation.z=Math.PI*0.8}else for(let i=0;i<4;i++){const a=i*Math.PI/2+0.4;P_(g,coneG(0.025,0.2,5),GOLD,Math.cos(a)*0.09,0.95,Math.sin(a)*0.09).rotation.set(Math.sin(a)*0.35,0,-Math.cos(a)*0.35)}
   if(tk===3){const o=new THREE.Group();o.position.y=1;o.userData.spin=1;g.add(o);for(let i=0;i<5;i++){const a=i*1.257;P_(o,STARG,GOLD,Math.cos(a)*0.22,Math.sin(a*2)*0.05,Math.sin(a)*0.22,0.09,0.09,0.09)}}NYALA(g,1,[0xff6b6b,0x7dd3fc,0xc7d2fe,0xd8b4fe][tk],0.45+tk*0.1)}}
 else{// kujang
  P_(g,cylG(0.02,0.024,0.15,8),MDLEATHER,0,0,0);P_(g,sphG(0.03,8,6),GOLD,0,-0.08,0);const m=[IRON,PH2(0x334155,0x0f172a,120),PH2(0x34d399,0x065f46,120),PH2(0xfcd34d,0x7a4a00,120)][tk],k=1+tk*0.13;
  const b=bilah([[-0.02,0.07],[0.03,0.07],[0.05,0.2],[0.11,0.26],[0.07,0.3],[0.13,0.44],[0.08,0.58],[-0.05,0.68],[0.02,0.52],[0.0,0.36],[-0.05,0.24]],m);b.scale.setScalar(k);g.add(b);[0.28,0.36,0.44].forEach(y=>P_(g,sphG(0.014,6,4),tk?LIGHTB:eyeKJ,0.045*k,y*k,0.016));P_(g,BOXG,GOLD,0,0.075,0,0.1,0.025,0.05)}
 if(glow&&j!=='penyihir'&&j!=='tabib'&&j!=='pemanah')NYALA(g,j==='penjaga'?0.76:0.5,glow,0.35+tk*0.12,j==='penjaga'?0.6:0.9);
 return g}
const eyeKJ=LM2(0x111111);
function setMesh(t,id){const S_=SETBY[id],i=SETS.indexOf(S_),g=new THREE.Group(),m=PH2(S_.c,0,70),m2=PH2(S_.c2,[0x222211,0x222211,0x7c2d12,0x0c4a6e,0x701a75][i],90);
 if(t==='helm'){P_(g,new THREE.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI*0.56),m,0,0.02,0,1.14,1.18,1.14);P_(g,new THREE.TorusGeometry(1.12,0.09,6,24),m2,0,0.2,0).rotation.x=Math.PI/2;[-1,1].forEach(s=>P_(g,BOXG,m,s*1.0,-0.28,0.1,0.12,0.65,0.75));P_(g,new THREE.OctahedronGeometry(0.18),i===2?GEMR:GEMB,0,0.42,1.12);
  if(i===0){for(let k=0;k<5;k++)P_(g,BOXG,m2,0,1.15+Math.sin(k/4*Math.PI)*0.35,0.7-k*0.35,0.1,0.55,0.34)}
  else if(i===1)[-1,1].forEach(s=>{for(let k=0;k<3;k++){const c=P_(g,cylG(0.05,0.08,0.7-k*0.12,6),MWOODL,s*(0.75+k*0.3),1.0+k*0.25,0);c.rotation.z=-s*(0.5+k*0.35)}P_(g,sphG(0.2,8,6),LM2(0x4ade80),s*0.95,0.5,0.4,0.4,1,0.8)});
  else if(i===3){[-1,1].forEach(s=>[0,1,2].forEach(k=>{const w=bilah([[0,0],[0.5,0.25],[1.15,0.75],[0.9,0.2],[0.4,-0.12]],k===1?m2:m,0.05);w.scale.set((0.8-k*0.16)*s,0.85-k*0.16,1);w.position.set(s*1.02,0.42-k*0.3,-0.15);w.rotation.y=s*0.55;g.add(w)}));P_(g,coneG(0.13,0.75,6),m2,0,1.35,0.25)}
  else if(i===4){const h=P_(g,new THREE.TorusGeometry(1.15,0.055,6,36),m2,0,0.75,-0.75);for(let k=0;k<7;k++){const a=(k-3)*0.42;P_(g,coneG(0.09,k===3?0.75:0.5,4),m2,Math.sin(a)*1.32,0.75+Math.cos(a)*1.32,-0.75).rotation.z=-a}[-1,1].forEach(s=>{const c=P_(g,coneG(0.16,0.95,6),m2,s*0.8,1.05,0.2);c.rotation.set(-0.25,0,-s*0.3)})}
  else{[-1,1].forEach(s=>{const c=P_(g,coneG(0.2,1.2,8),m2,s*0.85,1.05,-0.1);c.rotation.set(-0.5,0,-s*0.45)});for(let k=0;k<4;k++)P_(g,coneG(0.16,0.5,5),m2,0,1.25-k*0.12,0.3-k*0.42).rotation.x=-0.3-k*0.25}}
 else if(t==='zirah'){P_(g,cylG(0.5,0.47,1,18),m,0,0,0,1.1,0.98,1.12);P_(g,cylG(0.5,0.5,0.13,18),m2,0,-0.42,0,1.14,1,1.16);for(let k=0;k<3;k++)P_(g,new THREE.TorusGeometry(0.5,0.022,6,22),m2,0,0.05-k*0.13,0,1.12,1.14,1).rotation.x=Math.PI/2;
  [-1,1].forEach(s=>{P_(g,new THREE.SphereGeometry(0.33,12,8,0,Math.PI*2,0,Math.PI/2),m,s*0.63,0.44,0,1,0.85,1.12);P_(g,new THREE.TorusGeometry(0.33,0.035,6,16),m2,s*0.63,0.44,0).rotation.x=Math.PI/2;if(i)P_(g,coneG(0.1,0.4,6),m2,s*0.75,0.8,0).rotation.z=-s*0.5});
  P_(g,new THREE.OctahedronGeometry(0.12),i===2?GEMR:GEMB,0,0.2,0.57);P_(g,STARG,m2,0,0.2,0.53,0.42,0.42,0.3)}
 else if(t==='perisai'){const r=0.27+i*0.015,s=new THREE.Shape();s.moveTo(0,r*1.2);s.quadraticCurveTo(r*0.6,r*0.95,r,r*0.9);s.quadraticCurveTo(r*1.05,-r*0.5,0,-r*1.35);s.quadraticCurveTo(-r*1.05,-r*0.5,-r,r*0.9);s.quadraticCurveTo(-r*0.6,r*0.95,0,r*1.2);
  const q=new THREE.ExtrudeGeometry(s,{depth:0.03,bevelEnabled:false}),a=P_(g,q,m2,0,0,-0.02,1.08,1.08,1),b=P_(g,q,m,0,0,0.0);P_(g,STARG,m2,0,0.03,0.045,0.3,0.3,0.2);P_(g,new THREE.OctahedronGeometry(0.05),i===2?GEMR:GEMB,0,0.03,0.07);if(i===2)[-1,1].forEach(k=>P_(g,coneG(0.03,0.16,6),m2,k*r*0.95,r*1.05,0).rotation.z=-k*0.6)}
 else{P_(g,BOXG,m,0,0.06,0.03,0.18,0.14,0.29);P_(g,cylG(0.085,0.09,0.24,10),m,0,0.22,-0.02);P_(g,cylG(0.098,0.098,0.035,10),m2,0,0.34,-0.02);P_(g,BOXG,m2,0,0.1,0.17,0.13,0.07,0.04);if(i)[-1,1].forEach(s=>P_(g,coneG(0.03,0.16,5),m2,s*0.1,0.3,-0.06).rotation.set(-0.5,0,-s*0.5))}
 return g}
