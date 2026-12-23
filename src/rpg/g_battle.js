/* ---------- efek: angka melayang, naik level, kepulan ---------- */
const FT=[];// angka melayang
function floatTxt(t,c='#fff',at,sc=1){const cvs=document.createElement('canvas');cvs.width=256;cvs.height=64;const g=cvs.getContext('2d');g.font='900 40px Nunito,sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='rgba(16,51,95,.9)';g.strokeText(t,128,46);g.fillStyle=c;g.fillText(t,128,46);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cvs),transparent:true,depthTest:false}));s.renderOrder=20;s.scale.set(1.7*sc,0.42*sc,1);const p=at||pl.position;s.position.set(p.x+(Math.random()-.5)*0.6,(at?at.y:p.y)+2.6+FT.length%3*0.35,p.z);scene.add(s);FT.push({s,t:0,sc})}
function ftUpdate(dt){for(let i=FT.length-1;i>=0;i--){const f=FT[i];f.t+=dt;f.s.position.y+=dt*1.2;const pop=f.t<0.12?1.7-f.t/0.12*0.7:1;f.s.scale.set(1.7*(f.sc||1)*pop,0.42*(f.sc||1)*pop,1);f.s.material.opacity=Math.min(1,2.2-f.t*1.5);if(f.t>1.5){scene.remove(f.s);f.s.material.map.dispose();f.s.material.dispose();FT.splice(i,1)}}}
const SPK=[];const spkM=new THREE.SpriteMaterial({map:glowTex,color:0xffe08a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
function burst(x,y,z,n=14,c=0xffe08a,sp=4){for(let i=0;i<n;i++){const s=new THREE.Sprite(spkM.clone());s.material.color.setHex(c);s.position.set(x,y,z);s.scale.setScalar(0.5);scene.add(s);
 const a=Math.random()*6.28,u=Math.random();SPK.push({s,v:new THREE.Vector3(Math.cos(a)*sp*(0.4+u),2+Math.random()*sp,Math.sin(a)*sp*(0.4+u)),t:0})}}
function spkUpdate(dt){for(let i=SPK.length-1;i>=0;i--){const k=SPK[i];k.t+=dt;k.v.y-=9*dt;k.s.position.addScaledVector(k.v,dt);k.s.material.opacity=Math.max(0,1-k.t);if(k.t>1){scene.remove(k.s);k.s.material.dispose();SPK.splice(i,1)}}}
FXL=(()=>{const g=new THREE.Group();g.userData.nc=true;scene.add(g);g.visible=false;const bm=new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(0.9,1.3,14,20,1,true),bm);beam.position.y=7;g.add(beam);const ring=new THREE.Mesh(new THREE.RingGeometry(0.8,1.2,32),bm.clone());ring.rotation.x=-Math.PI/2;ring.position.y=0.1;g.add(ring);
 let t=9;return{play(){t=0;g.visible=true;const p=pl.position;burst(p.x,p.y+1.5,p.z,26,0xffd23f,5)},update(dt){if(t>3){g.visible=false;return}t+=dt;g.position.copy(pl.position);beam.material.opacity=0.55*Math.max(0,1-t/2.2);beam.scale.set(1+t*0.3,1,1+t*0.3);ring.scale.setScalar(1+t*6);ring.material.opacity=Math.max(0,0.8-t*0.4);beam.rotation.y+=dt*2}}})();

/* ---------- PERTARUNGAN (giliran, lewat kotak dialog) ---------- */
const QZ=[['5 + 7 = ?',['12','11','13']],['9 − 4 = ?',['5','6','4']],['3 × 4 = ?',['12','7','9']],['8 + 6 = ?',['14','13','15']],['10 − 3 = ?',['7','6','8']],['2 × 5 = ?',['10','7','12']],['15 + 5 = ?',['20','25','15']],['6 × 3 = ?',['18','16','12']],['20 − 8 = ?',['12','14','10']],['4 × 4 = ?',['16','8','12']],
 ['Bahasa Inggris "kucing"?',['Cat','Dog','Car']],['Bahasa Inggris "air"?',['Water','Fire','Wind']],['"Thank you" artinya…',['Terima kasih','Selamat pagi','Sampai jumpa']],['"Swimming pool" artinya…',['Kolam renang','Kolam ikan','Kamar mandi']],['"Good night" diucapkan saat…',['Mau tidur','Bangun pagi','Makan siang']],['Warna "blue" adalah…',['Biru','Merah','Hijau']],['Bahasa Inggris "sampah"?',['Trash','Treasure','Tree']],['"Clean" artinya…',['Bersih','Kotor','Basah']],
 ['Kulit pisang dibuang ke tong…',['Hijau (organik)','Kuning (anorganik)','Merah (B3)']],['Botol plastik dibuang ke tong…',['Kuning (anorganik)','Hijau (organik)','Merah (B3)']],['Baterai bekas termasuk sampah…',['B3 (berbahaya)','Organik','Kertas']],['Sampah daun bisa diolah jadi…',['Kompos','Plastik','Kaca']],
 ['3R artinya Reduce, Reuse, dan…',['Recycle','Remove','Run']],['Kalau lihat sampah di jalan, sebaiknya…',['Dipungut & dibuang ke tong','Ditendang','Dibiarkan saja']],['Sebelum makan kita harus…',['Cuci tangan pakai sabun','Langsung makan','Berenang dulu']],['Buang sampah ke sungai bisa bikin…',['Banjir','Pelangi','Hujan es']],
 ['Air minum galon di Pilar Mas namanya…',['Hydro Pilar Mas','Globe.Net','Raja Coffee']],['Internet WiFi di kawasan dari…',['Globe.Net','Hydro Pilar Mas','HD Star']],['Kursus bahasa Inggris di Pilar Mas…',['HD Star Course','Raja Coffee','Kolam Bayi']],['Sekolah perhotelan di Pilar Mas…',['Global Hospitality Sukabumi','Depot Hydro','Kolam 8']]];
let B=null;
const bar=(v,max,c)=>`<span class="rbar"><i style="width:${Math.max(0,Math.min(100,v/max*100))}%;background:${c}"></i></span>`;
const roll=v=>Math.max(1,Math.round(v*(0.85+Math.random()*0.3)));
/* pertarungan: lihat gz_fight.js */
let swingT=0,hurtT=0,trainCD=0;

/* ---------- perlengkapan tampil di karakter ---------- */
// E = satu set perlengkapan yang terpasang; H = tubuh pemakainya {root,AD,bd}. Dipakai pemain sendiri dan pemain lain (hy_teman.js).
const setAlat=()=>{const g=new THREE.Group();g.userData.nc=true;scene.add(g);return{g,o:{},id:{},cos:{},tali:null,balP:new THREE.Vector3(),balV:new THREE.Vector3(),balInit:false}};
const EQS=setAlat(),EQG=EQS.g;
const DIRI={root:pl,get AD(){return AD},get bd(){return bd}};
const _v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_v3=new THREE.Vector3(),_up=new THREE.Vector3(0,1,0),_m4=new THREE.Matrix4(),_q=new THREE.Quaternion();
function alatIsi(E,eq){const want={w:eq.w,w2:eq.w&&EQBY[eq.w].jw==='ninja'?eq.w:null,helm:eq.helm,zirah:eq.zirah,perisai:eq.perisai,bootL:eq.sepatu,bootR:eq.sepatu};
 for(const k in want){if(E.id[k]===want[k])continue;if(E.o[k]){E.g.remove(E.o[k]);E.o[k]=null}E.id[k]=want[k];if(!want[k])continue;
  const id=want[k],o=k==='w'||k==='w2'?weaponMesh(id):k==='helm'?helmMesh(id):k==='zirah'?armorMesh(id):k==='perisai'?shieldMesh(id):bootMesh(id);o.traverse(q=>{q.userData.nc=true});E.g.add(o);E.o[k]=o}}
function kostumIsi(E,ada){COS.forEach(c=>{const on=ada(c.id);if(on&&!E.cos[c.id]){const o=cosMesh(c.id);o.traverse(q=>{q.userData.nc=true});E.g.add(o);E.cos[c.id]=o}else if(!on&&E.cos[c.id]){E.g.remove(E.cos[c.id]);delete E.cos[c.id]}});
 if(E.cos.balon&&!E.tali){E.tali=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xffffff}));E.g.add(E.tali)}if(E.tali)E.tali.visible=!!E.cos.balon}
const kostumDipakai=id=>RS.cosOn.includes(id)&&RS.cos.includes(id);
function eqRefresh(){alatIsi(EQS,RS.eq)}
function cosRefresh(){kostumIsi(EQS,kostumDipakai)}
const TRAIL=[];
// titik pasang tubuh: kepala, dada, tangan, kaki — mengikuti rig Adela atau badan kotak
const tulang=(A,n)=>{const b=A.bn||(A.bn={});return n in b?b[n]:(b[n]=A.m.getObjectByName(n)||null)};
function bodyPts(H=DIRI){const o={},{root,AD,bd}=H;const yaw=root.rotation.y;o.fwd=_v3.set(Math.sin(yaw),0,Math.cos(yaw)).clone();o.right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));root.updateMatrixWorld(true);
 if(AD&&AD.m.visible){const sc=AD.m.scale.x/1.55,gp=n=>tulang(AD,n)?tulang(AD,n).getWorldPosition(new THREE.Vector3()):root.position.clone();
  o.head=gp('head').addScaledVector(_up,0.29*sc);o.hr=0.26*sc;o.chest=gp('spine_02').addScaledVector(_up,-0.04*sc);o.tw=0.36*sc;o.th=0.4*sc;o.td=0.27*sc;
  if(AD.pas){const u=AD.pas,S=AD.m.scale.x;o.head=gp('head').addScaledVector(_up,u.hy*S);o.hr=u.hr*S;o.chest=gp('spine_02').addScaledVector(_up,0.006*S);o.tw=u.tw*S;o.th=u.th*S;o.td=u.td*S} // avatar buatan sendiri membawa ukurannya sendiri
  o.handR=gp('hand_r');o.handL=gp('hand_l');o.armR=o.handR.clone().sub(gp('lowerarm_r')).normalize();o.armL=o.handL.clone().sub(gp('lowerarm_l')).normalize();o.footL=gp('foot_l');o.footR=gp('foot_r');o.k=0.85*sc;o.H=1.45*sc;return o}
 const s=bd.scale.x,L=bd.userData.limbs||[],w=(ob,x,y,z)=>ob&&ob.parent?ob.localToWorld(new THREE.Vector3(x,y,z)):bd.localToWorld(new THREE.Vector3(x,y,z));
 if(bd.userData.pingo){const P=bd.userData.pingo;o.head=bd.localToWorld(new THREE.Vector3(0,1.55,0));o.hr=0.34*s;o.chest=bd.localToWorld(new THREE.Vector3(0,0.95,0));o.tw=0.8*s;o.th=0.7*s;o.td=0.7*s;
  o.handR=bd.localToWorld(new THREE.Vector3(-0.5,0.8,0.1));o.handL=bd.localToWorld(new THREE.Vector3(0.5,0.8,0.1));o.armR=new THREE.Vector3(0,-1,0);o.armL=o.armR.clone();o.footL=bd.localToWorld(new THREE.Vector3(-0.2,0.02,0.1));o.footR=bd.localToWorld(new THREE.Vector3(0.2,0.02,0.1));o.k=1.1*s;o.H=1.8*s;return o}
 o.head=bd.localToWorld(new THREE.Vector3(0,2.05,0));o.hr=0.31*s;o.chest=bd.localToWorld(new THREE.Vector3(0,1.38,0));o.tw=0.76*s;o.th=0.86*s;o.td=0.44*s;
 o.handR=w(L[2],0,-0.7,0);o.handL=w(L[3],0,-0.7,0);const sR=w(L[2],0,0,0),sL=w(L[3],0,0,0);o.armR=o.handR.clone().sub(sR).normalize();o.armL=o.handL.clone().sub(sL).normalize();
 o.footL=w(L[0],0,-0.78,0);o.footR=w(L[1],0,-0.78,0);o.k=1.25*s;o.H=2.35*s;return o}
const _bx=new THREE.Vector3(),_by=new THREE.Vector3(),_bz=new THREE.Vector3();
function orient(obj,yv,zHint){_by.copy(yv).normalize();_bx.crossVectors(_by,zHint).normalize();if(_bx.lengthSq()<1e-6)_bx.set(1,0,0);_bz.crossVectors(_bx,_by).normalize();_m4.makeBasis(_bx,_by,_bz);obj.quaternion.setFromRotationMatrix(_m4)}
// s: {pegang: tangan sedang memegang jajanan, arah(d,o): mengubah arah senjata}
function alatPasang(E,H,s,dt,t,moving,fast){
 const o=bodyPts(H),pl=H.root,yaw=pl.rotation.y,EQO=E.o,COSO=E.cos;
 if(EQO.helm){EQO.helm.position.copy(o.head);EQO.helm.rotation.set(0,yaw,0);EQO.helm.scale.setScalar(o.hr)}
 if(EQO.zirah){EQO.zirah.position.copy(o.chest);EQO.zirah.rotation.set(0,yaw,0);EQO.zirah.scale.set(o.tw,o.th,o.td)}
 if(EQO.w){const W_=EQO.w;W_.visible=!s.pegang;W_.position.copy(o.handR);let d=o.fwd.clone().multiplyScalar(0.9).addScaledVector(_up,0.35).addScaledVector(o.armR,0.55);
  if(s.arah)s.arah(d,o);
  orient(W_,d,o.right);W_.scale.setScalar(o.k);W_.traverse(q=>{if(q.userData.spin)q.rotation.y=t/400})}
 if(EQO.w2){const W2=EQO.w2;W2.visible=!s.pegang;W2.position.copy(o.handL);const d=o.fwd.clone().multiplyScalar(0.9).addScaledVector(_up,0.35).addScaledVector(o.armL,0.55);orient(W2,d,o.right);W2.scale.setScalar(o.k)}
 if(EQO.perisai){const S_=EQO.perisai;S_.visible=!EQO.w2;S_.position.copy(o.handL).addScaledVector(o.right,0.07*o.k).addScaledVector(_up,0.12*o.k);const n=o.right.clone().multiplyScalar(0.8).addScaledVector(o.fwd,0.6).normalize();
  _bz.copy(n);_bx.crossVectors(_up,_bz).normalize();_by.crossVectors(_bz,_bx);_m4.makeBasis(_bx,_by,_bz);S_.quaternion.setFromRotationMatrix(_m4);S_.scale.setScalar(o.k*1.05)}
 if(EQO.bootL){[['bootL',o.footL],['bootR',o.footR]].forEach(([k,p])=>{const b=EQO[k];b.position.copy(p);b.position.y=Math.max(pl.position.y,p.y-0.08*o.k);b.rotation.set(0,yaw,0);b.scale.setScalar(o.k*0.95)})}
 if(COSO.mahkota){const c=COSO.mahkota;c.position.copy(o.head).addScaledVector(_up,o.hr*(EQO.helm?1.25:0.95));c.rotation.set(0,yaw+t/2000,0);c.scale.setScalar(o.hr*0.62)}
 for(const a of[COSO.aura,COSO.aurasalju,COSO.auraemas])if(a){a.position.set(pl.position.x,pl.position.y+0.06,pl.position.z);a.rotation.y=t/600;a.scale.setScalar(o.H/1.6*(1+Math.sin(t/300)*0.05))}
 for(const g of[COSO.sayap,COSO.sayapnaga,COSO.sayapnebula])if(g){g.position.copy(o.chest).addScaledVector(o.fwd,-o.td*0.6).addScaledVector(_up,o.th*0.15);g.rotation.set(0,yaw,0);g.scale.setScalar(o.H*0.55);
  const fl=Math.sin(t/(fast?90:220))*(moving?0.5:0.25);g.children.forEach(c=>{c.rotation.y=c.userData.wing*(0.55+fl)})}
 if(COSO.jubah){const g=COSO.jubah;g.position.copy(o.chest).addScaledVector(o.fwd,-o.td*0.58).addScaledVector(_up,o.th*0.45);g.rotation.set(0,yaw,0);const c=g.children[0];c.scale.set(o.tw*1.05,o.H*0.55,1);c.rotation.x=-(moving?(fast?0.75:0.35):0.06)-Math.sin(t/180)*0.05}
 if(COSO.balon){const anc=o.handL.clone(),tgt=pl.position.clone().addScaledVector(o.right,0.5*o.k).addScaledVector(o.fwd,-0.3).add(new THREE.Vector3(0,o.H+0.9,0));if(!E.balInit){E.balP.copy(tgt);E.balV.set(0,0,0);E.balInit=true}
  E.balV.addScaledVector(tgt.clone().sub(E.balP),dt*14);E.balV.multiplyScalar(Math.pow(0.08,dt));E.balP.addScaledVector(E.balV,dt);COSO.balon.position.copy(E.balP).add(new THREE.Vector3(0,Math.sin(t/500)*0.1,0));COSO.balon.rotation.set(0,yaw,Math.sin(t/700)*0.15);
  const pa=E.tali.geometry.attributes.position;pa.setXYZ(0,anc.x,anc.y,anc.z);pa.setXYZ(1,E.balP.x,E.balP.y-0.3,E.balP.z);pa.needsUpdate=true;E.tali.geometry.computeBoundingSphere()}}
function arahSenjata(d,o){if(FW.on)d.copy(o.armR).cross(o.right).normalize().addScaledVector(o.armR,0.55);
 else if(swingT>0){const u=1-swingT/0.45;d.copy(o.fwd).multiplyScalar(Math.sin(u*Math.PI)*1.2+0.3).addScaledVector(_up,Math.cos(u*Math.PI)*1.3)}}
function eqUpdate(dt,t,moving,fast){if(AD&&AD.kedip)AD.kedip(dt);const hide=!pl.visible||swim||!!ACT||DRIVE||FLY;EQG.visible=!hide;if(hide){EQS.balInit=false;return}
 if(swingT>0&&EQS.o.w&&!FW.on)swingT-=dt;alatPasang(EQS,DIRI,{pegang:!!HELD,arah:arahSenjata},dt,t,moving,fast);
 if(RS.cosOn.includes('jejak')&&RS.cos.includes('jejak')&&moving&&Math.random()<(fast?0.7:0.25)){const s=new THREE.Sprite(spkM.clone());s.material.color.setHSL(Math.random(),0.9,0.6);s.position.set(pl.position.x+(Math.random()-.5)*0.5,pl.position.y+0.2+Math.random()*0.4,pl.position.z+(Math.random()-.5)*0.5);s.scale.setScalar(0.45);scene.add(s);TRAIL.push({s,t:0})}
 for(let i=TRAIL.length-1;i>=0;i--){const q=TRAIL[i];q.t+=dt;q.s.position.y+=dt*0.4;q.s.material.opacity=Math.max(0,1-q.t/1.1);if(q.t>1.1){scene.remove(q.s);q.s.material.dispose();TRAIL.splice(i,1)}}}
