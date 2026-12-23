/* ---------- model senjata, armor & kostum ---------- */
const LM2=c=>new THREE.MeshLambertMaterial({color:c});
const MLEATHER=LM2(0x7c4a24),MDLEATHER=LM2(0x4a2b14),MWOODL=LM2(0xc79a5b),MRED=LM2(0xb91c1c),MBLUE=LM2(0x1d4ed8);
const RAINBOW=cv(256,64,(g)=>{['#ef4444','#f97316','#facc15','#22c55e','#3b82f6','#8b5cf6'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*256/6,0,256/6+1,64)})});
const CRYST=new THREE.MeshPhongMaterial({color:0x7dd3fc,specular:0xffffff,shininess:120,emissive:0x0e7490,transparent:true,opacity:.86});
const LIGHTB=new THREE.MeshBasicMaterial({color:0xfff4c2});
const GEMR=new THREE.MeshPhongMaterial({color:0xe11d48,emissive:0x5a0010,shininess:100,specular:0xffffff});
const GEMB=new THREE.MeshPhongMaterial({color:0x22d3ee,emissive:0x0e7490,shininess:100,specular:0xffffff});
function P_(g,geo,m,x,y,z,sx=1,sy=1,sz=1,cs=false){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=cs;g.add(o);return o}
function weaponMesh(id){const g=new THREE.Group();
 const grip=(m=MDLEATHER,h=0.17)=>{P_(g,cylG(0.022,0.024,h,8),m,0,h/2-0.05,0);for(let i=0;i<3;i++)P_(g,cylG(0.026,0.026,0.012,8),IRON,0,-0.02+i*0.05,0)};
 const tip=(m,w,y)=>{const t=P_(g,coneG(w*0.72,0.1,4),m,0,y,0,1,1,0.28);t.rotation.y=Math.PI/4};
 const jw=EQBY[id]&&EQBY[id].jw;if(jw)return senjataJob(jw,EQBY[id].tk);
 if(id==='pedang-kayu'){grip(MDLEATHER);P_(g,BOXG,MWOODL,0,0.13,0,0.17,0.035,0.06);P_(g,BOXG,MWOODL,0,0.42,0,0.055,0.55,0.02);tip(MWOODL,0.055,0.74);P_(g,sphG(0.032,8,6),MWOODL,0,-0.08,0)}
 else if(id==='pedang-besi'){grip(MRED);P_(g,BOXG,GOLD,0,0.13,0,0.22,0.035,0.05);[-0.11,0.11].forEach(x=>P_(g,sphG(0.025,8,6),GOLD,x,0.13,0));
  P_(g,BOXG,SILVER,0,0.48,0,0.06,0.66,0.016);P_(g,BOXG,IRON,0,0.45,0,0.012,0.55,0.018);tip(SILVER,0.06,0.86);P_(g,sphG(0.034,10,8),GOLD,0,-0.08,0)}
 else if(id==='palu-pelangi'){P_(g,cylG(0.022,0.026,0.66,8),MWOODL,0,0.25,0);[0.0,0.45].forEach(y=>P_(g,cylG(0.03,0.03,0.03,8),GOLD,0,y,0));
  const h=P_(g,cylG(0.1,0.1,0.3,16),new THREE.MeshLambertMaterial({map:RAINBOW}),0,0.62,0);h.rotation.z=Math.PI/2;[-0.16,0.16].forEach(x=>{const c=P_(g,cylG(0.11,0.11,0.025,16),GOLD,x,0.62,0);c.rotation.z=Math.PI/2});P_(g,STARG,GOLD,0,0.62,0.1,0.12,0.12,0.12)}
 else if(id==='tongkat-bintang'){P_(g,cylG(0.019,0.024,1.0,8),LM2(0x6d28d9),0,0.35,0);for(let i=0;i<4;i++)P_(g,new THREE.TorusGeometry(0.026,0.008,6,12),GOLD,0,0.0+i*0.2,0).rotation.x=Math.PI/2;
  const st=P_(g,STARG,GOLD,0,0.98,0,0.26,0.26,0.26);st.userData.spin=1;P_(g,sphG(0.055,12,8),GEMB,0,0.98,0);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x8be9ff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.9}));sp.position.y=0.98;sp.scale.set(0.45,0.45,1);g.add(sp)}
 else if(id==='pedang-kristal'){grip(LM2(0x1e3a8a));const gd=P_(g,new THREE.OctahedronGeometry(0.06),SILVER,-0.1,0.14,0,1.6,0.5,0.6);const gd2=gd.clone();gd2.position.x=0.1;g.add(gd2);P_(g,sphG(0.03,10,8),GEMB,0,0.14,0.02);
  P_(g,new THREE.OctahedronGeometry(0.1),CRYST,0,0.56,0,0.55,4.4,0.18);P_(g,sphG(0.03,10,8),SILVER,0,-0.08,0)}
 else if(id==='pedang-cahaya'){grip(LM2(0xfef3c7));[-1,1].forEach(s=>{const w=P_(g,BOXG,GOLD,s*0.1,0.16,0,0.16,0.04,0.05);w.rotation.z=s*0.5});P_(g,sphG(0.035,10,8),GEMR,0,0.14,0.02);
  P_(g,BOXG,LIGHTB,0,0.55,0,0.075,0.78,0.02);tip(LIGHTB,0.075,0.99);P_(g,BOXG,GOLD,0,0.5,0,0.014,0.6,0.024);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffe9a0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.75}));sp.position.y=0.55;sp.scale.set(0.5,1.2,1);g.add(sp);P_(g,sphG(0.04,10,8),GOLD,0,-0.08,0)}
 return g}
const SHT={};const shieldTex=id=>SHT[id]||(SHT[id]=id==='perisai-kayu'?cv(128,128,(g)=>{g.fillStyle='#9a6a3a';g.fillRect(0,0,128,128);g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<6;i++)g.fillRect(i*22,0,3,128);g.fillStyle='#6b7280';g.fillRect(0,56,128,16)}):
 cv(128,128,(g)=>{const naga=id==='perisai-naga';g.fillStyle=naga?'#1e40af':'#cbd5e1';g.fillRect(0,0,128,128);g.fillStyle=naga?'#facc15':'#10335f';starPath(g,64,64,40,17);g.fill();if(naga){g.strokeStyle='#22d3ee';g.lineWidth=5;g.beginPath();g.arc(64,64,52,0,7);g.stroke()}}));
function shieldMesh(id){if(SETBY[id])return setMesh('perisai',id);const g=new THREE.Group();const r=0.25,rim=id==='perisai-kayu'?IRON:GOLD;
 const d=P_(g,cylG(r,r,0.04,24),id==='perisai-kayu'?MWOODL:id==='perisai-besi'?SILVER:LM2(0x1e40af),0,0,0);d.rotation.x=Math.PI/2;
 const f=P_(g,new THREE.CircleGeometry(r*0.94,24),new THREE.MeshLambertMaterial({map:shieldTex(id)}),0,0,0.022);
 const t=P_(g,new THREE.TorusGeometry(r,0.022,6,28),rim,0,0,0.01);P_(g,sphG(0.05,10,8),rim,0,0,0.03,1,1,0.6);
 if(id==='perisai-naga')for(let i=0;i<6;i++){const a=i/6*Math.PI*2,s=P_(g,coneG(0.025,0.08,6),GOLD,Math.cos(a)*r,Math.sin(a)*r,0.0);s.rotation.z=a-Math.PI/2}
 return g}
// helm: ukuran untuk kepala berjari-jari 1, titik asal = pusat kepala
function helmMesh(id){if(SETBY[id])return setMesh('helm',id);const g=new THREE.Group();const dome=new THREE.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI*0.55);
 if(id==='helm-kulit'){P_(g,dome,MLEATHER,0,0.02,0,1.1,1.1,1.1);P_(g,new THREE.TorusGeometry(1.06,0.09,6,24),MDLEATHER,0,0.22,0).rotation.x=Math.PI/2;[-1,1].forEach(s=>P_(g,BOXG,MLEATHER,s*0.98,-0.25,0,0.12,0.6,0.5))}
 else if(id==='helm-besi'){P_(g,dome,SILVER,0,0.02,0,1.12,1.14,1.12);P_(g,new THREE.TorusGeometry(1.1,0.08,6,24),GOLD,0,0.2,0).rotation.x=Math.PI/2;P_(g,BOXG,SILVER,0,-0.05,1.08,0.14,0.62,0.1);
  P_(g,BOXG,SILVER,0,0.95,0,0.12,0.25,1.3);[-1,1].forEach(s=>P_(g,BOXG,SILVER,s*1.0,-0.3,0.1,0.1,0.65,0.7))}
 else{P_(g,dome,GOLD,0,0.02,0,1.14,1.16,1.14);P_(g,new THREE.TorusGeometry(1.12,0.09,6,24),MRED,0,0.2,0).rotation.x=Math.PI/2;P_(g,BOXG,GOLD,0,0.05,1.1,0.16,0.7,0.1);
  for(let i=0;i<6;i++)P_(g,sphG(0.26,8,6),MRED,0,1.05+Math.sin(i/5*Math.PI)*0.35,0.6-i*0.3);[-1,1].forEach(s=>P_(g,coneG(0.18,0.6,6),GOLD,s*1.0,0.6,0).rotation.z=-s*0.6);P_(g,STARG,GOLD,0,0.55,1.12,0.5,0.5,0.5)}
 return g}
// zirah: ukuran untuk badan lebar 1, tinggi 1, tebal 1; asal = pusat dada
function armorMesh(id){if(SETBY[id])return setMesh('zirah',id);const g=new THREE.Group();const barrel=cylG(0.5,0.47,1,18);
 if(id==='rompi-kulit'){P_(g,barrel,MLEATHER,0,0,0,1.06,0.95,1.08);P_(g,cylG(0.5,0.5,0.14,18),MDLEATHER,0,-0.42,0,1.1,1,1.12);P_(g,BOXG,GOLD,0,-0.42,0.56,0.14,0.12,0.05);for(let i=0;i<3;i++)P_(g,sphG(0.035,6,4),GOLD,0,0.25-i*0.2,0.56)}
 else{const m=id==='zirah-besi'?SILVER:GOLD;P_(g,barrel,m,0,0,0,1.08,0.98,1.1);P_(g,cylG(0.5,0.5,0.12,18),id==='zirah-besi'?MDLEATHER:MRED,0,-0.43,0,1.12,1,1.14);
  [-1,1].forEach(s=>{P_(g,new THREE.SphereGeometry(0.3,12,8,0,Math.PI*2,0,Math.PI/2),m,s*0.62,0.46,0,1,0.8,1.1);P_(g,new THREE.TorusGeometry(0.3,0.03,6,16),id==='zirah-besi'?GOLD:MRED,s*0.62,0.46,0).rotation.x=Math.PI/2});
  P_(g,STARG,id==='zirah-besi'?GOLD:MRED,0,0.12,0.56,0.32,0.32,0.3);if(id==='zirah-emas'){const sa=P_(g,BOXG,MRED,0,0.02,0.02,0.16,1.25,1.13);sa.rotation.z=0.6}}
 return g}
function bootMesh(id){if(SETBY[id])return setMesh('sepatu',id);const g=new THREE.Group();const m=id==='sepatu-bot'?MLEATHER:LM2(0x0ea5e9);P_(g,BOXG,m,0,0.06,0.03,0.17,0.13,0.27);P_(g,cylG(0.08,0.085,0.2,10),m,0,0.2,-0.02);P_(g,cylG(0.09,0.09,0.03,10),id==='sepatu-bot'?MDLEATHER:GOLD,0,0.3,-0.02);
 if(id==='sepatu-angin')[-1,1].forEach(s=>{const w=P_(g,BOXG,LM2(0xffffff),s*0.1,0.22,-0.06,0.02,0.1,0.16);w.rotation.x=-0.6});return g}
// kostum
function cosMesh(id){const g=new THREE.Group();
 if(id==='balon'){const b=P_(g,sphG(0.28,16,12),new THREE.MeshPhongMaterial({color:0xfacc15,specular:0xffffff,shininess:80,emissive:0x3a2a00}),0,0,0,1,1.15,1);P_(g,STARG,MRED,0,0,0.27,0.26,0.26,0.26);P_(g,coneG(0.05,0.07,8),LM2(0xeab308),0,-0.33,0)}
 else if(id==='aura'||id==='aurasalju'||id==='auraemas'){const m=new THREE.MeshBasicMaterial({color:id==='aura'?0xffd23f:id==='auraemas'?0xff9d2e:0x7dd3fc,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const r=P_(g,new THREE.RingGeometry(0.55,0.68,40),m,0,0,0);r.rotation.x=-Math.PI/2;const r2=P_(g,new THREE.RingGeometry(0.8,0.85,40),m,0,0,0);r2.rotation.x=-Math.PI/2;
  if(id==='auraemas')for(let i=0;i<12;i++){const a=i/12*Math.PI*2,s=P_(g,coneG(0.05,0.3,4),m,Math.cos(a)*1.02,0.02,Math.sin(a)*1.02);s.rotation.set(0,-a,-Math.PI/2)}
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const s=P_(g,STARG,m,Math.cos(a)*0.75,0.08,Math.sin(a)*0.75,0.16,0.16,0.16);s.rotation.x=-Math.PI/2}}
 else if(id==='sayapnaga'||id==='sayapnebula'){const nb=id==='sayapnebula',wm=nb?new THREE.MeshLambertMaterial({map:ptex('nebsayap',128,128,(q,w,h)=>{const r=q.createLinearGradient(0,h,w,0);r.addColorStop(0,'#1e1b4b');r.addColorStop(.5,'#7e22ce');r.addColorStop(1,'#22d3ee');q.fillStyle=r;q.fillRect(0,0,w,h);for(let i=0;i<90;i++){q.fillStyle=`rgba(255,255,255,${.4+Math.random()*.6})`;const s=.6+Math.random()*1.8;q.fillRect(Math.random()*w,Math.random()*h,s,s)}}),emissive:0x4c1d95,side:THREE.DoubleSide}):new THREE.MeshLambertMaterial({color:0xdc2626,emissive:0x7f1d1d,side:THREE.DoubleSide}),bm=nb?PH2(0xc084fc,0x581c87):LM2(0x450a0a),shp=new THREE.Shape();shp.moveTo(0,0);shp.lineTo(0.35,0.65);shp.lineTo(1.25,0.8);shp.quadraticCurveTo(1.0,0.45,1.1,0.1);shp.quadraticCurveTo(0.8,0.2,0.72,-0.22);shp.quadraticCurveTo(0.5,0.02,0.32,-0.35);shp.lineTo(0,0);
  const wg=new THREE.ShapeGeometry(shp);[-1,1].forEach(s=>{const p=new THREE.Group();p.userData.wing=s;g.add(p);const w=new THREE.Mesh(wg,wm);w.scale.set(s,1,1);p.add(w);[[0.17,0.33,0.74,-0.49],[0.8,0.72,0.92,-1.4]].forEach(([x,y,l,r])=>{P_(p,cylG(0.025,0.035,l,6),bm,s*x,y,0).rotation.z=s*r});P_(p,coneG(0.05,0.18,6),GOLD,s*0.36,0.75,0)})}
 else if(id==='sayap'){const wm=new THREE.MeshLambertMaterial({color:0xe0f2fe,transparent:true,opacity:.72,side:THREE.DoubleSide,emissive:0x3b82f6,emissiveIntensity:0.25});
  const shp=new THREE.Shape();shp.moveTo(0,0);shp.bezierCurveTo(0.3,0.5,0.85,0.75,0.95,0.45);shp.bezierCurveTo(0.9,0.15,0.6,0.05,0.45,0.0);shp.bezierCurveTo(0.7,-0.15,0.6,-0.45,0.35,-0.4);shp.lineTo(0,0);
  const wg=new THREE.ShapeGeometry(shp);[-1,1].forEach(s=>{const p=new THREE.Group();p.userData.wing=s;g.add(p);const w=new THREE.Mesh(wg,wm);w.scale.set(s,1,1);p.add(w)})}
 else if(id==='jubah'){const geo=new THREE.PlaneGeometry(1,1,1,4);geo.translate(0,-0.5,0);const m=new THREE.MeshLambertMaterial({map:FLAGRED,side:THREE.DoubleSide});const c=new THREE.Mesh(geo,m);c.userData.cape=1;g.add(c)}
 else if(id==='mahkota'){const base=P_(g,cylG(1,1,0.35,16,true),GOLD,0,0,0);base.material=GOLD;for(let i=0;i<8;i++){const a=i/8*Math.PI*2;P_(g,coneG(0.2,0.5,4),GOLD,Math.cos(a)*0.95,0.4,Math.sin(a)*0.95);P_(g,sphG(0.11,8,6),i%2?GEMR:GEMB,Math.cos(a)*1.0,0.02,Math.sin(a)*1.0)}}
 return g}
