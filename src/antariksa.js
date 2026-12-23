/* =====================================================================
   PANGKALAN ANTARIKSA PILAR MAS v2.16 — bentuk bangunan dan roket.
   Letaknya di lahan kosong sebelah barat Pilar Mas (x -428..-156, z -118..198),
   masuk dari ujung barat jalan depan. Ukuran roket mengikuti Starship V3:
   tinggi 124 m, garis tengah 9 m, 33 mesin; menara penangkap 146 m.
   Peluncuran, misi, dan warga ada di src/rpg/h_zzantariksa.js dan hz_zzzroket.js.
   AXB.G selalu bertanda nc (tidak digabung ulang, tidak masuk LAMA); tampil dan
   hilangnya diatur per area di hz_zzzroket.js lewat AXB.area.
   ===================================================================== */
const AXB={x0:-428,x1:-156.2,z0:-118,z1:198,pad:[-365,109],menara:[-365,89],dudukan:18,dek:102,area:[],putar:[],tinggi:[],kamera:[],G:new THREE.Group(),
 plaza:[-215,109],hanggar:[-290,-62],pabrik:[-205,-75],kubah:[-186,45,19],sentri:[-242,42],tangki:[-368,12],kendali:[-232,168],galeri:[-180,168],tribun:[-279,158],uji:[-322,182],radar:[-400,-70],asrama:[-183,-12]};
Object.assign(tataM,(()=>{const ulang=(w,h,f)=>{const t=cv(w,h,f);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t},dt=n=>({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-n,polygonOffsetUnits:-n});let q=11;const r=()=>(q=q*16807%2147483647)/2147483647;
 return{beton:new THREE.MeshLambertMaterial(Object.assign(dt(1),{map:ulang(256,256,(g,w,h)=>{g.fillStyle='#a6a9a8';g.fillRect(0,0,w,h);for(let i=0;i<1800;i++){g.fillStyle=['#9c9f9e','#b0b3b1','#a1a4a2'][i%3];g.fillRect(r()*w,r()*h,2,2)}g.fillStyle='#838685';for(const a of[0,128]){g.fillRect(a,0,2,h);g.fillRect(0,a,w,2)}})})),
  marka:new THREE.MeshLambertMaterial(dt(3)),
  bahaya:new THREE.MeshLambertMaterial(Object.assign(dt(3),{map:ulang(64,64,(g,w,h)=>{g.fillStyle='#facc15';g.fillRect(0,0,w,h);g.fillStyle='#18181b';for(const a of[-64,0,64]){g.beginPath();g.moveTo(a,64);g.lineTo(a+32,64);g.lineTo(a+96,0);g.lineTo(a+64,0);g.fill()}})})),
  baja:new THREE.MeshPhongMaterial({vertexColors:true,specular:0x99a2ad,shininess:60}),
  kacaA:new THREE.MeshPhongMaterial({vertexColors:true,specular:0xffffff,shininess:120}),
  sinar:new THREE.MeshBasicMaterial({vertexColors:true})}})());

/* ---------- roket ---------- */
const ROKET=(()=>{
 // langit kecil untuk pantulan baja tahan karat
 const sisi=k=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,64);if(k){g.fillStyle=k;g.fillRect(0,0,64,64)}else{[[0,'#7fb4e2'],[.35,'#cfe6f8'],[.48,'#ffffff'],[.52,'#9aa59a'],[1,'#5c6660']].forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,64,64)}return c};
 const env=new THREE.CubeTexture([sisi(),sisi(),sisi('#dff0ff'),sisi('#59605c'),sisi(),sisi()]);env.needsUpdate=true;
 const kulitR=(T,gambar)=>{const t=cv(1024,2048,(g,w,h)=>{const m=h/T,n=Math.round(T/1.83);let s=T*7|0;const r=()=>(s=s*16807%2147483647)/2147483647;
   for(let i=0;i<n;i++){const v=214+r()*26|0;g.fillStyle=`rgb(${v},${v+3},${v+7})`;g.fillRect(0,i*h/n,w,h/n+1);for(let j=0;j<9;j++){const a=v+(r()-.5)*22|0;g.fillStyle=`rgba(${a},${a+2},${a+6},.7)`;g.fillRect(r()*w,i*h/n,30+r()*90,h/n)}g.fillStyle='rgba(60,70,84,.5)';g.fillRect(0,i*h/n,w,2.5);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,i*h/n+3,w,2)}gambar(g,w,h,m)});t.wrapS=THREE.RepeatWrapping;t.anisotropy=8;
  return new THREE.MeshPhongMaterial({map:t,fog:false,emissive:0x3c4046,emissiveMap:t,specular:0xcfd6de,shininess:70,envMap:env,combine:THREE.MixOperation,reflectivity:.26})};
 const tegak=(g,s,x,y,px,w)=>{g.save();g.translate(x,y);g.rotate(-Math.PI/2);g.scale(1,1024/28.3/(2048/72));g.font=`900 ${px}px Nunito,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=w;g.fillText(s,0,0);g.restore()};
 const M1=kulitR(72,(g,w,h,m)=>{for(let i=0;i<64;i++){g.fillStyle='rgba(70,80,94,.35)';g.fillRect(i*16,h-9*m,2,9*m);g.fillRect(i*16,0,2,5*m)}for(const u of[.27,.77]){tegak(g,'PILAR MAS',w*u,h*.52,190,'#10335f');g.fillStyle='#d9a521';g.fillRect(w*u-56,h*.79,112,14);g.fillRect(w*u-56,h*.225,112,14)}});
 const M2=kulitR(52,(g,w,h,m)=>{// ubin pelindung panas segi enam di satu sisi
  const pet=(x0,x1)=>{g.fillStyle='#17191d';g.fillRect(x0,0,x1-x0,h);for(let y=0,b=0;y<h;y+=17,b++)for(let x=x0+(b%2)*10;x<x1;x+=20){const v=26+((x*7+b*13)%19);g.fillStyle=`rgb(${v},${v+2},${v+6})`;g.fillRect(x+1,y+1,18,15)}};pet(0,w*.235);pet(w*.765,w);
  g.fillStyle='#d7dbe0';g.fillRect(w*.36,h*.40,150,52);g.fillStyle='#dc2626';g.fillRect(w*.36,h*.40,150,52);g.fillStyle='#fff';g.fillRect(w*.36,h*.40+52,150,52);tegak(g,'PM-1',w*.5,h*.7,150,'#10335f');
  g.fillStyle='#0f172a';for(let i=0;i<7;i++){g.beginPath();g.ellipse(w*(.35+i*.05),h*.27,13,18,0,0,7);g.fill()}});
 const baja=(K,...a)=>K.geo('baja',...a),kot=new THREE.BoxGeometry(1,1,1).toNonIndexed(),lonceng=(()=>{const g=new THREE.LatheGeometry([[.18,0],[.24,-.35],[.44,-.95],[.62,-1.7]].map(([a,b])=>new THREE.Vector2(a,b)),14);return g.toNonIndexed()})();
 const mesin=(K,L,y,s=1)=>L.forEach(([n,r])=>{for(let i=0;i<n;i++){const a=i/n*6.283+r;K.geo('mesin',lonceng,0xb08a63,Math.cos(a)*r,y,Math.sin(a)*r,s,s,s)}});
 tataM.mesin=new THREE.MeshPhongMaterial({vertexColors:true,side:THREE.DoubleSide,specular:0xffd9b0,shininess:50});
 const TK=new Map(),lepas=K=>{const G=K.jadi();scene.remove(G);G.position.set(0,0,0);G.traverse(m=>{if(!m.isMesh)return;let q=TK.get(m.material);if(!q){q=m.material.clone();q.fog=false;TK.set(m.material,q)}m.material=q});return G};
 function booster(){const G=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(4.5,4.5,69,48,1,true),M1);b.position.y=34.5+1;b.castShadow=true;G.add(b);const K=susun(0,0,0);
  K.C(0,1.1,0,4.35,4.35,.5,0x2c3036,40);mesin(K,[[3,.9],[10,2.35],[20,3.78]],1);
  // sirip bawah, jalur pipa, dan tutup atas
  for(let i=0;i<4;i++){const a=i*Math.PI/2+.6;baja(K,kot,0xb9c0c8,Math.sin(a)*4.75,8,Math.cos(a)*4.75,1.5,15,1,0,a);baja(K,kot,0xaeb6bf,Math.sin(a)*4.7,16,Math.cos(a)*4.7,.8,3,.7,0,a)}
  baja(K,kot,0xa3abb5,Math.sin(2.4)*4.6,36,Math.cos(2.4)*4.6,.7,62,.4,0,2.4);
  // cincin pemisah panas: rangka terbuka
  for(let i=0;i<24;i++){const a=i/24*6.283;baja(K,kot,0x59616b,Math.sin(a)*4.35,71.2,Math.cos(a)*4.35,.28,3.2,.28,0,a,i%2?.42:-.42)}K.C(0,70,0,4.5,4.5,.5,0x8b939d,40);K.C(0,72.6,0,4.5,4.5,.5,0x8b939d,40);K.C(0,70.6,0,2.5,4.2,1.4,0x4a5058,24);
  // tiga sirip kisi
  for(let i=0;i<3;i++){const a=i*2.094+.35,P=(u,v,w,h,d)=>{const r=4.6+u;baja(K,kot,0x5b626c,Math.sin(a)*r+Math.cos(a)*v,64.5,Math.cos(a)*r-Math.sin(a)*v,w,h,d,0,a)};P(.2,0,1.4,1.5,1);for(let j=0;j<=6;j++){P(2.7,-2.4+j*.8,.12,1,4.4);P(.5+j*.73,0,4.9,1,.12)}}
  G.add(lepas(K));return G}
 const profil=[];for(let i=0;i<=8;i++)profil.push([4.5,1+i*4.1]);for(let i=1;i<=16;i++){const k=i/16;profil.push([4.5*Math.pow(Math.max(0,1-Math.pow(k,2.05)),.62),33.8+18.2*k])}
 const lathe=new THREE.LatheGeometry(profil.map(([a,b])=>new THREE.Vector2(Math.max(a,.001),b)),48);{const p=lathe.attributes.position,u=lathe.attributes.uv;for(let i=0;i<p.count;i++)u.setY(i,p.getY(i)/52)}
 const sayapG=(L,T,s)=>{const q=new THREE.Shape();q.moveTo(0,0);q.lineTo(L,T*.12);q.lineTo(L,T*(1-s));q.lineTo(0,T);q.closePath();return new THREE.ExtrudeGeometry(q,{depth:.5,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:1}).toNonIndexed()};const sA=sayapG(4.4,13.5,.42),sD=sayapG(3.1,8.4,.5);
 function kapal(){const G=new THREE.Group(),b=new THREE.Mesh(lathe,M2);b.castShadow=true;G.add(b);const K=susun(0,0,0);K.C(0,1.1,0,4.35,4.35,.5,0x2c3036,40);mesin(K,[[3,1.05],[3,2.95]],1,1.5);
  [1,-1].forEach(s=>{const r=s>0?0:Math.PI;baja(K,sA,0x25282d,s*4.35,2.2,-s*.25,1,1,1,0,r);baja(K,sD,0x25282d,s*3.7,36,-s*.25,1,1,1,0,r);baja(K,kot,0xaab2bc,s*4.4,9,0,.8,13,1.1);baja(K,kot,0xaab2bc,s*3.95,40,0,.7,8,.9)});
  G.add(lepas(K));return G}
 function utuh(){const G=new THREE.Group(),b=booster(),k=kapal();k.position.y=72;k.rotation.y=-.3;G.add(b,k);G.b=b;G.k=k;return G}
 return{booster,kapal,utuh,M1,M2,mesin}})();

/* ---------- bangunan ---------- */
function bangunAntariksa(){const A=AXB,Gx=A.G;Gx.userData.nc=true;scene.add(Gx);
 // gunung yang menimpa lahan digeser ke luar searah dari tengah kawasan
 scene.children.forEach(m=>{if(!m.userData.gunung)return;const r=m.geometry.parameters.radius,p=m.position,l=Math.hypot(p.x,p.z);for(let i=0;i<80;i++){const dx=Math.max(A.x0-p.x,0,p.x-A.x1),dz=Math.max(A.z0-p.z,0,p.z-A.z1);if(Math.hypot(dx,dz)>r+12)break;p.x+=p.x/l*10;p.z+=p.z/l*10}});
 // selesai: pindahkan hasil gabungan ke kelompok pangkalan. d = jarak tampil (0 = selalu selama pangkalan tampil)
 const jadi=(K,d=0,bayang=true)=>{const g=K.jadi(bayang);g.traverse(m=>{if(m.isMesh&&[tataM.beton,tataM.marka,tataM.bahaya,tataM.sinar].includes(m.material))m.castShadow=false});Gx.add(g);if(d)A.area.push({g,x:K.x,z:K.z,d});return g};
 const kel=(K,g,d)=>{g.position.x+=K.x;g.position.z+=K.z;Gx.add(g);if(d)A.area.push({g,x:K.x,z:K.z,d});return g};
 const _b=new THREE.BoxGeometry(1,1,1).toNonIndexed(),bj=(K,x,y,z,sx,sy,sz,c,ry=0,rx=0,rz=0)=>K.geo('baja',_b,c,x,y,z,sx,sy,sz,rx,ry,rz),kc=(K,x,y,z,sx,sy,sz,c=0x27435f,ry=0)=>K.geo('kacaA',_b,c,x,y,z,sx,sy,sz,0,ry),sn=(K,x,y,z,sx,sy,sz,c,ry=0)=>K.geo('sinar',_b,c,x,y,z,sx,sy,sz,0,ry);
 // batang dari titik a ke b
 const _u=new THREE.Vector3(),batang=(K,a,b,t,c,k='baja')=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz);K.geo(k,_b,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,t,t,L,-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz))};
 const bundar=(K,k,x,z,r,y,c,sk=5,n=40)=>K.muka(k,Array.from({length:n},(_,i)=>{const a=i/n*6.283;return[x+Math.cos(a)*r,y,z-Math.sin(a)*r]}),c,sk);
 const cincin=(K,k,x,z,r0,r1,y,c,sk=3,n=40)=>{for(let i=0;i<n;i++){const P=(j,r)=>{const a=j/n*6.283;return[x+Math.cos(a)*r,y,z-Math.sin(a)*r]};K.muka(k,[P(i,r0),P(i,r1),P(i+1,r1),P(i+1,r0)],c,sk)}};
 // dinding pejal: kotak + penghalang + penghalang kamera
 const kamG=new THREE.BoxGeometry(1,1,1),kamM=new THREE.MeshBasicMaterial();
 const pejal=(K,x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(kamG,kamM),[wx,wz]=K.dunia(x,z);m.position.set(wx,y,wz);m.rotation.y=K.ry;m.scale.set(sx,sy,sz);m.updateMatrix();m.matrixWorld.copy(m.matrix);m.matrixAutoUpdate=false;A.kamera.push(m)};
 const dinding=(K,x,y,z,sx,sy,sz,c)=>{K.B(x,y,z,sx,sy,sz,c);if(y-sy/2<3)K.padat(x,z,sx/2,sz/2,0,-1,y+sy/2);pejal(K,x,y,z,sx,sy,sz)};
 const tulis=(a,b,o={})=>cv(o.w||1024,o.h||256,(g,w,h)=>{g.fillStyle=o.bg||'#0b2447';g.fillRect(0,0,w,h);if(o.lis!==0){g.strokeStyle='#d9a521';g.lineWidth=10;g.strokeRect(8,8,w-16,h-16)}g.textAlign='center';g.textBaseline='middle';g.fillStyle=o.fg||'#fff';g.font=`900 ${o.px||104}px Nunito,Arial,sans-serif`;g.fillText(a,w/2,b?h*.4:h*.53,w-60);if(b){g.fillStyle=o.fs||'#7dd3fc';g.font=`800 ${o.ps||50}px Nunito,Arial,sans-serif`;g.fillText(b,w/2,h*.75,w-60)}});
 const pohon=(K,x,z,s=1)=>{K.C(x,1.5*s,z,.16*s,.26*s,3*s,0x7a5a3c,7);[[0,3.7,0,1.9],[.95,3.1,.5,1.25],[-.9,3.3,-.4,1.3],[.1,4.8,-.2,1.2]].forEach(([e,y,f,r],j)=>K.bola(x+e*s,y*s,z+f*s,r*s,r*.88*s,r*s,[0x3d8a36,0x4c9a3f,0x357a33,0x58a849][j]));K.bulat(x,z,.4*s)};
 const lampuJ=(K,x,z,s)=>{K.C(x,4,z,.09,.15,8,0x59616b,8);K.B(x,7.95,z+s*.9,.14,.12,2,0x59616b);sn(K,x,7.85,z+s*1.7,.34,.08,.8,0xfff4cf);K.bulat(x,z,.25)};

 /* == tanah, jalan, dan marka == */
 {const cx=(A.x0+A.x1)/2,cz=(A.z0+A.z1)/2,K=susun(cx,cz),X=x=>x-cx,Z=z=>z-cz,L=(x0,x1,z0,z1,y,c,k,sk)=>K.lantai(X((x0+x1)/2),Z((z0+z1)/2),x1-x0,z1-z0,y,c,k,sk);
  L(A.x0-6,-157,A.z0-6,A.z1+6,.03,0xb4c49c,'rumput',9);
  L(-196,-150,102,116,.07,0xffffff,'aspal',6);L(-318,-234,102,116,.07,0xffffff,'aspal',6);L(-220,-210,-42,90,.07,0xffffff,'aspal',6);L(-220,-210,128,152,.07,0xffffff,'aspal',6);
  L(-299,-281,-39,102,.07,0xf1f1ee,'beton',9);L(-281,-220,-34,-24,.07,0xffffff,'aspal',6);L(-256,-160,150,156,.07,0xe9dfc9,'paving',3);L(-320,-265,-39,-30,.07,0xf1f1ee,'beton',9);L(-240,-170,-53,-42,.07,0xf1f1ee,'beton',9);
  L(-376,-354,34,64,.07,0xf1f1ee,'beton',9);L(-290,-274,116,145,.07,0xe9dfc9,'paving',3);
  bundar(K,'beton',X(A.pad[0]),Z(A.pad[1]),48,.09,0xffffff,10,64);cincin(K,'bahaya',X(A.pad[0]),Z(A.pad[1]),46.6,48,.12,0xffffff,2,64);cincin(K,'marka',X(A.pad[0]),Z(A.pad[1]),30,30.6,.13,0xd9a521,3,56);
  bundar(K,'paving',X(-215),Z(109),20,.09,0xf3e6c8,3);cincin(K,'marka',X(-215),Z(109),18.8,19.3,.12,0x10335f,3);
  for(let x=-314;x<-160;x+=8)if(x<-238||x>-194)L(x,x+4,108.85,109.15,.12,0xffffff,'marka');for(let z=-38;z<84;z+=8)L(-215.15,-214.85,z,z+4,.12,0xffffff,'marka');
  [[-196,-157],[-318,-234]].forEach(([a,b])=>[102.4,115.6].forEach(z=>L(a,b,z-.12,z+.12,.12,0xfacc15,'marka')));[-298.2,-281.8].forEach(x=>L(x-.15,x+.15,-38,100,.12,0xfacc15,'marka'));
  jadi(K,0,false)}

 /* == pagar kawat keliling + gerbang == */
 {const K=susun(A.x0,A.z0),w=A.x1-A.x0,h=A.z1-A.z0,sisi=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/8);[.4,1.5,2.6].forEach(y=>batang(K,[x0,y,z0],[x1,y,z1],.07,0xaeb6bf,'polos'));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;K.B(x,1.45,z,.16,2.9,.16,0x8b939d)}K.B((x0+x1)/2,.18,(z0+z1)/2,x1===x0?.3:L,.36,x1===x0?L:.3,0xb9bcc0)};
  sisi(0,0,w,0);sisi(0,h,w,h);sisi(0,0,0,h);sisi(w,0,w,220.5);sisi(w,234,w,h);jadi(K,0,false)}
 {const K=susun(-159,109.4),B=0x10335f;// dua sirip roket raksasa + papan nama melengkung
  [-1,1].forEach(s=>{const z=s*8.2;K.B(0,1,z,3.6,2,3.2,0x8b939d);K.B(0,8,z+s*.3,2.2,15,2.2,0xf4f6f8);K.C(0,17.2,z+s*.3,.05,1.5,4,0xd9a521,20);K.B(0,6,z+s*1.9,1.2,8,1.6,B);bj(K,0,3.5,z+s*2.6,.5,5,2.2,0xd9a521);sn(K,1.15,9,z+s*.3,.06,9,.3,0x7dd3fc);sn(K,-1.15,9,z+s*.3,.06,9,.3,0x7dd3fc);K.padat(0,z+s*.6,1.9,2.6)});
  K.B(0,12.4,0,.7,4.2,15,B);K.B(0,14.6,0,.9,.25,15.2,0xd9a521);K.B(0,10.2,0,.9,.25,15.2,0xd9a521);const t=tulis('PANGKALAN ANTARIKSA','PILAR MAS · SUKABUMI',{w:1024,h:288,lis:0,px:92,ps:56});K.papan(t,14.2,3.9,.38,12.4,0,Math.PI/2);K.papan(t,14.2,3.9,-.38,12.4,0,-Math.PI/2);
  // pos jaga
  K.B(-7,1.5,-9.5,3,3,3,0xf4f6f8);kc(K,-7,2,-7.96,2.2,1.1,.1);K.B(-7,3.15,-9.5,3.8,.3,3.8,B);K.padat(-7,-9.5,1.6,1.6);
  jadi(K,0)}

 /* == jalan raya: lampu, pohon, umbul-umbul == */
 {const K=susun(-215,109);[-46,-26,40,60,80,100].forEach((a,i)=>[-1,1].forEach(s=>lampuJ(K,-a,s*9,-s)));for(let i=0;i<6;i++)[-1,1].forEach(s=>{if(i<4)pohon(K,-30-i*18-(i>1?4:0),s*12.5,1.15+.1*(i%3))});
  for(let z=-128;z<-24;z+=26)[-1,1].forEach(s=>{const x=s*8;K.C(x,4,z,.09,.15,8,0x59616b,8);K.B(x-s*.9,7.95,z,2,.12,.14,0x59616b);sn(K,x-s*1.7,7.85,z,.8,.08,.34,0xfff4cf);K.bulat(x,z,.25)});
  for(let z=-116;z<-24;z+=26)pohon(K,9.5,z,1);jadi(K,170)}

 /* == bundaran: bumi berputar di atas air mancur, bendera, papan hitung mundur == */
 {const K=susun(-215,109);K.C(0,.45,0,7,7.3,.9,0xe9ecef,40);K.C(0,.8,0,6.5,6.5,.3,0x2f9fd8,40);K.C(0,1.6,0,1.1,2.4,2.6,0xf4f6f8,24);K.C(0,3.2,0,.3,.9,1.4,0xd9a521,16);K.bulat(0,0,7.3);
  for(let i=0;i<10;i++){const a=i/10*6.283+.31;if(Math.abs(Math.sin(a))<.36||Math.abs(Math.cos(a))<.3)continue;const x=Math.cos(a)*15.5,z=Math.sin(a)*15.5;K.C(x,4.5,z,.07,.1,9,0xd6dbe1,8);const c=i%3?(i%3===1?0x10335f:0xd9a521):0xdc2626;K.B(x+.95,7.9,z,1.8,c===0xdc2626?.6:1.2,.05,c);if(c===0xdc2626)K.B(x+.95,7.3,z,1.8,.6,.05,0xffffff);K.bulat(x,z,.25)}
  bangkuT(K,11,9.5,.8);bangkuT(K,-11,9.5,-.8);bangkuT(K,11,-9.5,2.4);jadi(K,0);
  const bumi=new THREE.Mesh(new THREE.SphereGeometry(3.6,40,26),new THREE.MeshPhongMaterial({map:A.bumiT=petaBumi(),specular:0x335577,shininess:30}));bumi.position.y=7.6;const bl=new THREE.Mesh(new THREE.SphereGeometry(.75,18,12),new THREE.MeshLambertMaterial({map:A.bulanT=petaBulan()}));bl.position.set(6.6,0,0);const pv=new THREE.Group();pv.position.y=8.4;pv.rotation.z=.25;pv.add(bl);const g=new THREE.Group();g.add(bumi,pv);kel(K,g,230);A.putar.push([bumi,'y',.18],[pv,'y',.42])}

 /* == papan hitung mundur (satu tekstur dipakai bersama) == */
 A.papanC=document.createElement('canvas');A.papanC.width=512;A.papanC.height=256;A.papanT=new THREE.CanvasTexture(A.papanC);A.papanM=new THREE.MeshBasicMaterial({map:A.papanT});
 const layar=(par,w,x,y,z,r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/2),A.papanM);m.position.set(x,y,z);m.rotation.y=r;par.add(m);return m};
 {const K=susun(-240,121);[-3.4,3.4].forEach(a=>{K.C(a,2.6,0,.16,.2,5.2,0x59616b,8);K.bulat(a,0,.25)});K.B(0,5.4,0,9.4,4.9,.4,0x0b2447);const g=jadi(K,190);g.rotation.y=0;layar(g,8.8,0,5.4,-.22,Math.PI);layar(g,8.8,0,5.4,.22,0)}

 /* == taman roket == */
 {const K=susun(-178,109),mini=(x,z,h,r,c1,c2,n)=>{K.C(x,.25,z,r*2.4,r*2.6,.5,0xd6dbe1,24);K.C(x,.5+h*.38,z,r,r,h*.72,c1,20);K.C(x,.5+h*.87,z,.05,r,h*.26,c2,20);K.C(x,.5+h*.6,z,r*1.03,r*1.03,h*.05,c2,20);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;K.B(x+Math.cos(a)*r*1.35,.5+h*.1,z+Math.sin(a)*r*1.35,r*1.5,h*.17,.12,c2,-a)}K.bulat(x,z,r*2.6);K.B(x,1,z+(z<0?1:-1)*(r*2.6+.7),2.6,1.1,.12,0x10335f);const p=papanNama(n[0],n[1]);[0,Math.PI].forEach(q=>K.papan(p,2.5,.95,x,1,z+(z<0?1:-1)*(r*2.6+.7)+(q?-.08:.08),q))};
  mini(6,-17,9,.7,0x38bdf8,0xffffff,['Roket Air','Percobaan pertama']);mini(-7,-18.5,15,1.1,0xffffff,0xdc2626,['Garuda Kecil','Terbang 12 km']);mini(6,18,12,.95,0xf4f6f8,0xf59e0b,['Kujang-2','Pembawa satelit']);mini(-7,19.5,21,1.45,0xd1d5db,0x10335f,['Pajajaran-3','Kapsul pertama']);jadi(K,170)}

 /* == landasan luncur == */
 {const[px,pz]=A.pad,K=susun(px,pz),H=A.dudukan;
  // meja luncur: enam kaki, cincin baja, saluran api dua arah
  for(let i=0;i<6;i++){const a=i/6*6.283+.52,x=Math.cos(a)*9.2,z=Math.sin(a)*9.2;K.C(x,H/2-1.2,z,1.05,1.3,H-2.4,0xc9ced4,14);K.B(x,.5,z,3.4,1,3.4,0x9aa1a9,-a);K.bulat(x,z,1.7);const b=(i+1)/6*6.283+.52;batang(K,[x,3,z],[Math.cos(b)*9.2,11,Math.sin(b)*9.2],.4,0x8b939d)}
  for(let i=0;i<30;i++){const a=(i+.5)/30*6.283;K.B(Math.cos(a)*7.6,H-1.2,Math.sin(a)*7.6,5.4,2.4,1.75,i%2?0x7b838d:0x868e98,-a);if(i%3===0)bj(K,Math.cos(a)*5.1,H+.25,Math.sin(a)*5.1,1.1,.9,.6,0xd9a521,-a)}
  K.muka('baja',[[-5,.1,7.5],[5,.1,7.5],[5,5.5,0],[-5,5.5,0]],0x59616b);K.muka('baja',[[5,.1,-7.5],[-5,.1,-7.5],[-5,5.5,0],[5,5.5,0]],0x59616b);K.padat(0,0,5,5);
  K.lantai(0,17,10,19,.14,0x4b4f55,'beton',4);[-1,1].forEach(s=>{K.B(s*5.6,.8,17,1,1.6,19,0xb9bcc0);K.padat(s*5.6,17,.5,9.5);for(let j=0;j<6;j++)K.C(s*4.9,.5,9.5+j*3,.2,.2,.7,0x38bdf8,8)});
  // empat menara lampu dan penangkal petir
  [[-38,-24],[38,-24],[-38,26],[38,26]].forEach(([x,z])=>{for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])batang(K,[x+a*1.3,0,z+b*1.3],[x+a*.3,34,z+b*.3],.22,0xd6dbe1);for(let y=4;y<33;y+=5){const q=1.3-y/34;[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(([a,b,c,d])=>batang(K,[x+a*q,y,z+b*q],[x+c*q,y+(y%2?2:-2),z+d*q],.12,0xd6dbe1))}K.B(x,34.4,z,3.2,1.4,3.2,0x59616b);for(let j=-1;j<2;j++)sn(K,x+j*1,34.4,z-Math.sign(z)*1.66,.8,.8,.1,0xfffbe6);batang(K,[x,35,z],[x,44,z],.12,0xd6dbe1);K.bulat(x,z,1.8)});
  // tangki air penyiram
  [-1,0,1].forEach(i=>{K.C(-33,9,-2+i*7.4-0,2.6,2.6,18,0x3b9fd6,24);K.C(-33,18.6,-2+i*7.4,.4,2.6,1.4,0xeaf4fb,24);K.C(-33,12,-2+i*7.4,2.65,2.65,.5,0xeaf4fb,24);K.bulat(-33,-2+i*7.4,2.8)});batang(K,[-30,.8,-2],[-9,.8,-2],1,0x3b9fd6);K.padat(-19.5,-2,10.5,.7);
  jadi(K,0)}

 /* == menara penangkap 146 m dengan dua lengan == */
 {const[mx_,mz_]=A.menara,K=susun(mx_,mz_),W5=5.4,N=9,T=16.2,c=0x4a525d,c2=0x5c6571;
  [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>{K.B(a*W5,N*T/2,b*W5,1.25,N*T,1.25,c);K.B(a*W5,.8,b*W5,2.6,1.6,2.6,0x9aa1a9);K.padat(a*W5,b*W5,1.1,1.1)});
  for(let i=0;i<N;i++){const y=i*T;[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(([a,b,d,e],s)=>{batang(K,[a*W5,y+T,b*W5],[d*W5,y+T,e*W5],.75,c2);if(i||s!==0){if(s!==2||i!==6)batang(K,[a*W5,y+.4,b*W5],[d*W5,y+T/2,e*W5],.42,c2);if(s!==2||i!==5&&i!==6)batang(K,[a*W5,y+T-.4,b*W5],[d*W5,y+T/2,e*W5],.42,c2)}})}
  K.B(-2.6,N*T/2,-2.6,3,N*T,3,0x7b838d);K.padat(-2.6,-2.6,1.5,1.5);sn(K,-2.6,2,-4.13,1.6,2.6,.06,0x7dd3fc);K.B(0,N*T+.6,0,12.6,1.2,12.6,c);K.B(0,N*T+4,1,3,6,8,0x59616b);batang(K,[0,N*T+4,0],[0,N*T+15,0],.25,0xd6dbe1);sn(K,0,N*T+15,0,.7,.7,.7,0xff3b30);
  for(let i=1;i<N;i++)sn(K,W5+.68,i*T-2,W5,.06,1.8,.4,0xfde68a);
  const t=tulis('PILAR MAS','ANTARIKSA',{w:512,h:512,lis:0,px:92,ps:66});K.papan(t,9.4,9.4,W5+.8,122,0,Math.PI/2);K.papan(t,9.4,9.4,0,122,W5+.8,0);
  // dek awak
  const D=A.dek;K.B(0,D-.3,0,11.6,.6,11.6,0x868e98);[[-5.6,0,.1,11.2],[5.6,0,.1,11.2],[0,-5.6,11.2,.1],[-3.7,5.6,3.8,.1],[3.7,5.6,3.8,.1]].forEach(([x,z,sx,sz])=>{[.55,1.1].forEach(y=>K.B(x,D+y,z,sx,.09,sz,0xfacc15));obb.push([mx_+x,mz_+z,sx/2,sz/2,0,D-3,D+4])});
  sn(K,-1.05,D+1.4,-2.6,.06,2.5,1.6,0x7dd3fc);
  jadi(K,0);
  // lift di kaki menara
  // lengan sumpit: poros di sisi selatan menara, menghadap roket
  const L=A.lengan=new THREE.Group();L.position.set(mx_,A.dudukan+63,mz_);Gx.add(L);const Kc=susun(0,0);Kc.B(0,1.6,W5+1.2,14,5.5,1.2,0x2f3640);[-1,1].forEach(s=>{Kc.B(s*(W5+1.2),1.6,0,1.1,4,12,0x2f3640);Kc.B(s*6.2,1.6,W5+1.9,2.2,6.4,1.8,0xd9a521)});const gc=Kc.jadi();scene.remove(gc);gc.position.set(0,0,0);L.add(gc);
  L.lg=[-1,1].map(s=>{const Q=susun(0,0),n=8,Lp=22;for(const[a,y]of[[-.7,0],[.7,0],[-.7,3.4],[.7,3.4]])batang(Q,[a,y,0],[a*(y?1:1),y?3.4-(1.4):0,Lp],.42,0x3a424d);for(let i=0;i<n;i++){const z=i*Lp/n,z2=(i+1)*Lp/n,y=3.4-1.4*i/n,y2=3.4-1.4*(i+1)/n;[-.7,.7].forEach(a=>{batang(Q,[a,0,z],[a,y2,z2],.24,0x59616b);batang(Q,[a,0,z2],[a,y2,z2],.24,0x59616b)});batang(Q,[-.7,y,z],[.7,y2,z2],.2,0x59616b)}Q.B(-s*.9,.3,14,.5,.8,13,0xd9a521);const g=Q.jadi();scene.remove(g);const p=new THREE.Group();g.position.set(0,0,0);p.add(g);p.position.set(s*6.1,0,W5+2.2);L.add(p);return p});
  // lengan awak (jembatan putih) dan lengan pengisi bahan bakar
  const J=A.jembatan=new THREE.Group();J.position.set(mx_+1.6,D,mz_+W5+.5);Gx.add(J);const Kj=susun(0,0);Kj.B(-1.6,-.25,4.6,3,.5,9.6,0xf4f6f8);[-1,1].forEach(s=>{Kj.B(-1.6+s*1.4,.55,4.6,.12,1.1,9.6,0xf4f6f8);for(let i=0;i<5;i++)Kj.B(-1.6+s*1.4,1.9,.3+i*2.2,.14,1.8,.14,0x10335f)});for(let i=0;i<5;i++)Kj.B(-1.6,2.85,.3+i*2.2,2.94,.14,.14,0x10335f);[-1,1].forEach(s=>{sn(Kj,-1.6+s*1.4,2.85,4.6,.1,.08,9,0xeaf6ff)});const gj=Kj.jadi();scene.remove(gj);gj.position.set(0,0,0);J.add(gj);
  [-1,1].forEach(s=>obb.push([mx_+s*1.4,mz_+W5+5.2,.1,4.6,0,D-3,D+4]));A.ujung=[mx_,mz_+W5+9.8,2,.1,0,D-3,D+4];obb.push(A.ujung);
  const QD=A.isi=new THREE.Group();QD.position.set(mx_-5.2,92,mz_+W5+.6);Gx.add(QD);const Kq=susun(0,0);Kq.B(1.6,0,4.3,1.6,2.2,8.8,0x8b939d);batang(Kq,[1,-1.8,0],[1,-1,8.6],.5,0xeaf4fb);batang(Kq,[2.2,-1.8,0],[2.2,-1,8.6],.5,0x38bdf8);Kq.B(1.6,0,8.6,3,3,1,0xd9a521);const gq=Kq.jadi();scene.remove(gq);gq.position.set(0,0,0);QD.add(gq);
  const gG=new THREE.Group();gG.position.set(mx_,0,mz_);Gx.add(gG);gG.updateMatrixWorld(true);A.dekP={G:gG,ramps:[],flats:[[-5.7,5.7,-5.7,5.7,D],[-1.7,1.7,5.4,15.4,D]]};PLATS.push(A.dekP);
  A.tinggi.push([mx_,mz_,8.5,162])}

 /* == roket di landasan == */
 {const r=A.roket=ROKET.utuh();r.position.set(A.pad[0],A.dudukan,A.pad[1]);Gx.add(r)}

 /* == hanggar raksasa == */
 {const[x,z]=A.hanggar,w=60,d=46,h=78,K=susun(x,z),X=w/2,Z=d/2,P=0xeef1f4,N=0x10335f;
  dinding(K,0,h/2,-Z,w,h,.8,P);dinding(K,-X,h/2,0,.8,h,d,P);dinding(K,X,h/2,0,.8,h,d,P);[-1,1].forEach(s=>dinding(K,s*(X-5),h/2,Z,10,h,.8,P));dinding(K,0,h-7,Z,40,14,.8,P);K.B(0,h+.4,0,w+1.6,1,d+1.6,N);K.B(0,h-15,Z+.5,40,1,.6,0xd9a521);
  // rusuk luar, garis warna, jendela tinggi
  for(let i=0;i<=6;i++){const a=-Z+i*d/6;[-1,1].forEach(s=>K.B(s*(X+.6),h/2,a,.7,h,.9,0xc3cad2))}for(let i=0;i<=7;i++)K.B(-X+i*w/7,h/2,-Z-.6,.9,h,.7,0xc3cad2);[-1,1].forEach(s=>{K.B(s*(X-.6),h/2,Z+.5,1.2,h,.6,N);K.B(s*(X-9.4),h/2-7,Z+.5,1.2,h-14,.6,0xd9a521);for(let y=12;y<60;y+=8)kc(K,s*(X-5),y,Z+.45,5,4.6,.15);K.B(s*(X+.5),h-10,0,.6,5,d,N);K.B(s*(X+.5),h-13.5,0,.6,.8,d,0xd9a521)});
  const t=tulis('PILAR MAS ANTARIKSA','HANGGAR PERAKITAN',{w:1024,h:300,lis:0,px:92,ps:62});K.papan(t,36,10.5,0,h-7,Z+.95,0);{const e=tulis('PILAR MAS','',{w:1024,h:256,bg:'#eef1f4',fg:'#10335f',lis:0,px:170});K.papan(e,38,9.5,X+1.05,40,0,Math.PI/2)}
  sn(K,0,h/2,-Z+.43,w-.9,h-.4,.04,0x9fb0c3);K.lantai(0,0,w-1,d-1,.1,0xf7f8f9,'beton',8);[-14,14].forEach(a=>K.lantai(a,1,17,17,.13,0xffffff,'bahaya',3));[-14,14].forEach(a=>K.lantai(a,1,15.6,15.6,.15,0xe3e6ea,'beton',8));
  // rak lampu, panggung kerja bertingkat, derek
  for(let i=0;i<4;i++)for(const s of[-1,1])sn(K,s*13,h-3,-16+i*11,9,.2,1,0xffffff);
  [-1,1].forEach(s=>{const cx=s*14,cz=1;for(let l=1;l<6;l++){const y=l*8.5+2;for(const[a,b,e,f]of[[-7.4,0,2,16.8],[7.4,0,2,16.8],[0,-7.4,12.8,2]])K.B(cx+a,y,cz+b,e,.3,f,0x59616b);[[-8.4,0,.08,16.8],[8.4,0,.08,16.8],[0,-8.4,16.8,.08]].forEach(([a,b,e,f])=>K.B(cx+a,y+1.1,cz+b,e,.09,f,0xfacc15))}[[-8.3,-8.3],[8.3,-8.3],[-8.3,8.3],[8.3,8.3]].forEach(([a,b])=>{K.B(cx+a,23,cz+b,.45,46,.45,0x59616b);K.bulat(cx+a,cz+b,.35)});K.C(cx,1.4,cz,4.9,5.4,2.6,0x868e98,24);K.bulat(cx,cz,5.5)});
  // rak perkakas dan peti
  [-24,24].forEach((a,i)=>{for(let j=0;j<4;j++){K.B(a,1.1,-17+j*4,3,2.2,2.4,[0x2563eb,0xf59e0b,0x16a34a,0xdc2626][(j+i)%4]);K.B(a,2.35,-17+j*4,3.1,.2,2.5,0x374151)}K.padat(a,-11,1.6,7.6)});
  jadi(K,0);
  // kapal yang sedang dirakit dan badan pendorong setengah jadi
  const k=ROKET.kapal();k.position.set(-14,2.7,1);k.rotation.y=.9;const pd=new THREE.Group();[0,1,2,3].forEach(i=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(4.5,4.5,9,36,1,true),i===3?tataMCincin():ROKET.M1);m.position.y=7.3+i*9.05;pd.add(m)});pd.position.set(14,0,1);const cr=new THREE.Group(),Kd=susun(0,0);bj(Kd,0,0,0,57,1.8,2,0xfacc15);bj(Kd,0,0,-3,57,1.8,1,0xfacc15);const g1=Kd.jadi();scene.remove(g1);g1.position.set(0,0,0);cr.add(g1);const Ke=susun(0,0);bj(Ke,0,-.4,-1.5,4,2,4.4,0x374151);batang(Ke,[0,-1,-1.5],[0,-14,-1.5],.18,0x18181b);bj(Ke,0,-14.4,-1.5,1.6,1.4,1,0xdc2626);const tr=Ke.jadi();scene.remove(tr);tr.position.set(0,0,0);cr.add(tr);cr.position.set(0,68,4);const g=new THREE.Group();g.add(k,pd,cr);kel(K,g,260);A.derek=[cr,tr];
  A.tinggi.push([x-X/2,z,Z+6,h+2],[x+X/2,z,Z+6,h+2]);A.hgr=[x-X,x+X,z-Z,z+Z]}

 /* == pabrik roket == */
 {const[x,z]=A.pabrik,w=62,d=42,h=15,K=susun(x,z),X=w/2,Z=d/2,P=0xf1f4f6;dinding(K,0,h/2,-Z,w,h,.6,P);[-1,1].forEach(s=>dinding(K,s*X,h/2,0,.6,h,d,P));for(let i=0;i<=3;i++)dinding(K,-X+1.5+i*(w-3)/3,h/2,Z,3,h,.8,i%3?0x10335f:P);dinding(K,0,h-1.8,Z,w-.7,3.62,.86,0x10335f);
  for(let i=0;i<6;i++){const a=-X+i*w/6,b=a+w/6;K.muka('seng',[[a,h,Z+.5],[b,h+4,Z+.5],[b,h+4,-Z-.5],[a,h,-Z-.5]],0xdfe5ea,1.6);kc(K,b,h+2,0,.1,3.6,d+.6,0x6fb1dc);K.muka('polos',[[a,h,Z+.4],[b,h,Z+.4],[b,h+4,Z+.4]],0xe3e8ec)}
  sn(K,0,h/2,-Z+.33,w-.7,h-.2,.04,0xaebccd);K.papan(tulis('PABRIK ROKET','Badan roket & mesin',{w:1024,h:200,lis:0,px:96,ps:48}),17,3.3,0,h-1.8,Z+.42,0);K.lantai(0,0,w-1,d-1,.1,0xf7f8f9,'beton',8);
  // jalur perakitan: rel dan rak mesin
  [-1.8,1.8].forEach(b=>K.B(0,.35,b,w-6,.5,.5,0x59616b));K.padat(0,0,w/2-3,2.6);K.B(0,.9,-15.5,42,1.8,3.4,0x59616b);K.padat(0,-15.5,21,1.8);for(let i=0;i<14;i++)ROKET.mesin(K,[[1,0]],0,0);const lc=new THREE.CylinderGeometry(.2,.62,1.7,14,1).toNonIndexed();for(let i=0;i<13;i++){K.geo('baja',lc,0xb08a63,-18.6+i*3.1,2.75,-15.5,1.2,1.2,1.2);K.C(-18.6+i*3.1,4,-15.5,.4,.3,.8,0x8b939d,10)}
  for(let i=0;i<5;i++)sn(K,-24+i*12,h-1,0,8,.15,.7,0xffffff);jadi(K,0);
  const g=new THREE.Group();A.cincin=[0,1,2,3].map(i=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(4.5,4.5,3.6,32,1,true),tataMCincin());m.rotation.z=Math.PI/2;m.position.set(-24+i*13,5.2,0);g.add(m);return m});
  A.robot=[-17,-3,11].map((a,i)=>{const R_=new THREE.Group(),q=susun(0,0);q.C(0,.8,0,.7,1,1.6,0xf59e0b,14);const b=q.jadi();scene.remove(b);b.position.set(0,0,0);R_.add(b);const l=new THREE.Group();l.position.y=1.6;const q2=susun(0,0);q2.B(0,1.6,0,.6,3.4,.7,0xf59e0b);const b2=q2.jadi();scene.remove(b2);b2.position.set(0,0,0);l.add(b2);const l2=new THREE.Group();l2.position.y=3.3;const q3=susun(0,0);q3.B(0,0,-1.4,.45,.5,3,0xfbbf24);q3.C(0,0,-3,.1,.16,.8,0x374151,8);const b3=q3.jadi();scene.remove(b3);b3.position.set(0,0,0);l2.add(b3);l.add(l2);R_.add(l);R_.position.set(a,0,6.6);R_.l=l;R_.l2=l2;g.add(R_);K.bulat(a,6.6,1);return R_});kel(K,g,95);A.tinggi.push([x-18,z,24,20],[x+18,z,24,20])}

 /* == gedung kaca biasa (asrama) == */
 const modern=(K,w,d,h,nm,sub,muka=1)=>{const Z=d/2*muka;dinding(K,0,h/2,0,w,h,d,0xf4f6f8);for(let y=2;y<h;y+=3.2){kc(K,0,y,d/2+.03,w-1.4,1.7,.1);kc(K,0,y,-d/2-.03,w-1.4,1.7,.1);kc(K,w/2+.03,y,0,.1,1.7,d-1.4);kc(K,-w/2-.03,y,0,.1,1.7,d-1.4)}for(let a=-w/2+3;a<w/2-1;a+=3)[1,-1].forEach(s=>K.B(a,h/2,s*(d/2+.08),.22,h,.14,0xf4f6f8));K.B(0,h+.1,0,w+1.2,.3,d+1.2,0xd9a521);K.B(0,h+.45,0,w+1,.5,d+1,0x10335f);K.B(0,h+.72,0,w-.4,.1,d-.4,0xdfe4e8);[-1,1].forEach(s=>K.B(s*w*.28,h+1.3,0,3,1.2,2.4,0xc3cad2));kc(K,0,1.6,Z+muka*.12,4,3.1,.12,0x16324d);K.B(0,3.6,Z+muka*1.4,6.4,.3,2.9,0x10335f);K.papan(tulis(nm,sub,{h:220,lis:0,px:88,ps:48}),10,2.15,0,h-1.3,Z+muka*.25,muka>0?0:Math.PI)};
 {const K=susun(A.asrama[0],A.asrama[1]);modern(K,34,14,11,'ASRAMA & KANTIN','Istirahat gratis untuk astronot');for(let i=0;i<4;i++){const a=-12+i*8;K.B(a,.75,12,1.9,.1,1.1,0xffffff);K.C(a,.4,12,.1,.3,.7,0x59616b,8);[-1,1].forEach(s=>K.B(a,.45,12+s*1,1.7,.1,.4,0x38bdf8));K.C(a,2.6,12,.05,.05,1.2,0xffffff,6);K.C(a,3,12,.05,1.9,.7,i%2?0xf59e0b:0x2563eb,12);K.padat(a,12,.95,.6)}pohon(K,-20,9,1);pohon(K,20,9,1.1);jadi(K,190)}

 /* == pusat kendali (bisa dimasuki, pintu di utara) == */
 const ruang=(K,w,d,h,nm,sub,wr)=>{const X=w/2,Z=d/2;dinding(K,0,h/2,Z,w,h,.5,0xf1f4f6);[-1,1].forEach(s=>{dinding(K,s*X,h/2,0,.5,h,d,0xf1f4f6);dinding(K,s*(X/2+1.6),h/2,-Z,X-3.2,h,.5,0xf1f4f6);kc(K,s*(X/2+1.6),3.4,-Z-.28,X-6,3.6,.12,0x2c4f70);for(let i=0;i<4;i++)K.B(s*(4.4+i*(X-6)/3.4),3.4,-Z-.36,.18,3.6,.1,0xffffff)});dinding(K,0,(h+4)/2,-Z,6.6,h-4,.5,wr);K.B(0,h+.1,0,w+1.8,.3,d+1.8,0xd9a521);K.B(0,h+.45,0,w+1.6,.6,d+1.6,wr);pejal(K,0,h+.2,0,w,.5,d);K.B(0,h+.78,0,w,.1,d,0xdfe4e8);[-1,1].forEach(s=>K.B(s*w*.3,h+1.5,4,4,1.4,3,0xc3cad2));K.B(0,4.1,-Z-1.6,8.4,.3,3.4,wr);[-3.8,3.8].forEach(a=>{K.C(a,2,-Z-3,.12,.14,4,0xf4f6f8,8);K.bulat(a,-Z-3,.2)});K.papan(tulis(nm,sub,{h:220,lis:0,px:88,ps:48}),12,2.6,0,h-1.9,-Z-.32,Math.PI);
  K.lantai(0,0,w-.6,d-.6,.12,0xffffff,'beton',5);sn(K,0,h-.06,0,w-.5,.06,d-.5,0xbcc8d6);sn(K,0,h/2,Z-.28,w-.5,h-.2,.04,0xaebccd);for(let i=0;i<3;i++)sn(K,0,h-.15,-Z+4+i*(d-8)/2,w-8,.1,.5,0xf5fbff)};
 {const[x,z]=A.kendali,w=40,d=24,h=10.5,K=susun(x,z);ruang(K,w,d,h,'PUSAT KENDALI','Misi Bulan Pilar Mas',0x10335f);
  K.B(0,5,11.6,30,7.2,.3,0x0b1220);// layar dinding di selatan
  for(let r=0;r<3;r++)for(const s of[-1,1])for(let i=0;i<3;i++){const a=s*(4.6+i*4.6),b=-3.4+r*4;K.B(a,.95,b,3.9,.14,1.5,0xdfe6ee);K.B(a,.45,b+.3,3.7,.9,.2,0x10335f);[-1,1].forEach(q=>{K.B(a+q*.95,1.6,b+.35,1.6,.95,.08,0x0b1220);sn(K,a+q*.95,1.6,b+.3,1.46,.8,.02,[0x0ea5e9,0x22c55e,0xf59e0b,0x6366f1][(r+i+(q>0?1:0))%4]);for(let l=0;l<3;l++)sn(K,a+q*.95-.2+l*.12,1.45+l*.17,b+.285,.7-l*.14,.04,.02,0xffffff)});K.B(a,.55,b-1.3,.8,.12,.8,0x1f2937);K.B(a,1.05,b-1.68,.8,.9,.1,0x1f2937);K.padat(a,b,1.95,.8)}
  jadi(K,0);const g=new THREE.Group();layar(g,13.5,0,5,11.4,Math.PI);const pt=new THREE.Mesh(new THREE.PlaneGeometry(7.6,6.6),new THREE.MeshBasicMaterial({map:petaOrbit(A)}));pt.position.set(-10.8,5,11.4);pt.rotation.y=Math.PI;const pt2=pt.clone();pt2.position.x=10.8;g.add(pt,pt2);kel(K,g,46);
  const Ka=susun(x+14,z-3);Ka.C(0,h+2.4,0,.4,.6,4,0x8b939d,10);jadi(Ka,0);A.tinggi.push([x-10,z,15,13],[x+10,z,15,13])}

 /* == galeri bulan (bisa dimasuki) == */
 {const[x,z]=A.galeri,w=36,d=24,h=10.5,K=susun(x,z);ruang(K,w,d,h,'GALERI BULAN','Museum antariksa · masuk gratis',0x4c1d95);
  K.C(0,.35,2,4.4,4.6,.7,0x1f2937,32);K.bulat(0,2,4.6);const alas_=(a,b)=>{K.C(a,.55,b,.9,1.05,1.1,0xffffff,20);K.C(a,1.15,b,1,1,.12,0xd9a521,20);K.bulat(a,b,1.05)};A.pajang=[[-13,-6],[-13,5],[13,-6],[13,5]];A.pajang.forEach(([a,b])=>alas_(a,b));
  K.bola(-13,1.75,-6,.62,.5,.55,0x9ca3af);K.C(-13,1.9,5,.5,.8,1.3,0xe5e7eb,16);K.C(-13,2.7,5,.18,.5,.4,0x374151,16);bj(K,13,1.6,-6,1,.5,1.5,0xd1d5db);[-1,1].forEach(s=>[-.5,.5].forEach(q=>K.C(13+s*.6,1.42,-6+q,.24,.24,.12,0x374151,12)));K.bola(13,2.1,5,.55,.6,.5,0xffffff);kc(K,13,2.15,4.55,.7,.5,.3,0xf59e0b);K.B(13,1.45,5,.9,.5,.5,0xffffff);
  const fot=(s,b,a,c)=>K.papan(tulis(a,c,{w:640,h:256,bg:'#1e1b4b',px:62,ps:36}),6,2.4,s*(w/2-.3),4.6,b,-s*Math.PI/2);fot(-1,-6,'BATU BULAN','Umurnya miliaran tahun');fot(-1,5,'KAPSUL','Rumah kecil di angkasa');fot(1,-6,'MOBIL BULAN','Berjalan tanpa jalan raya');fot(1,5,'BAJU ASTRONOT','Pakaian 14 lapis');K.papan(tulis('Dari Pilar Mas ke Bulan','384.400 kilometer jauhnya',{w:1024,h:256,bg:'#1e1b4b',px:84,ps:52}),14,3.5,0,6.6,d/2-.32,Math.PI);
  jadi(K,0);const g=new THREE.Group(),bl=new THREE.Mesh(new THREE.SphereGeometry(3,44,30),new THREE.MeshLambertMaterial({map:A.bulanT,emissive:0x2a2a30}));bl.position.set(0,4.2,2);g.add(bl);[[-7,7.5,-3,.7,0xf59e0b],[-4,8.2,-6,.45,0xef4444],[5,7.8,-5,.9,0xeab308],[8.5,7.3,-1,.6,0x38bdf8]].forEach(([a,y,b,r,c],i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),new THREE.MeshLambertMaterial({color:c}));m.position.set(a,y,b);g.add(m);if(i===2){const q=new THREE.Mesh(new THREE.RingGeometry(1.2,1.9,30),new THREE.MeshLambertMaterial({color:0xfde68a,side:THREE.DoubleSide}));q.rotation.x=1.2;q.position.copy(m.position);g.add(q)}});kel(K,g,60);A.putar.push([bl,'y',.12]);A.tinggi.push([x-9,z,15,13],[x+9,z,15,13])}

 /* == kubah simulasi bulan: gravitasi ringan == */
 {const[x,z,r]=A.kubah,K=susun(x,z);bundar(K,'beton',0,0,r,.1,0x8d8f94,14,44);cincin(K,'marka',0,0,r-.6,r,.13,0x10335f,3,44);let q=77;const rn=()=>(q=q*16807%2147483647)/2147483647;
  for(let i=0;i<13;i++){const a=rn()*6.28,d=4+rn()*(r-8),s=.8+rn()*2,cx=Math.cos(a)*d,cz=Math.sin(a)*d;bundar(K,'marka',cx,cz,s,.13+i*.002,0x5d6066,3,16);cincin(K,'marka',cx,cz,s,s*1.22,.16+i*.002,0xb6b8bd,3,16)}for(let i=0;i<14;i++){const a=rn()*6.28,d=5+rn()*(r-7);K.bola(Math.cos(a)*d,.15,Math.sin(a)*d,.3+rn()*.5,.25+rn()*.3,.3+rn()*.4,0x74777d)}
  // pendarat dan bendera
  K.C(-9,2.3,-8,1.7,2,1.5,0xd9a521,8);K.C(-9,3.7,-8,1.1,1.5,1.5,0xe5e7eb,8);kc(K,-9,3.8,-6.75,.8,.6,.2,0x111827);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;batang(K,[-9+Math.cos(a)*1.5,2.4,-8+Math.sin(a)*1.5],[-9+Math.cos(a)*3.1,.2,-8+Math.sin(a)*3.1],.16,0xd6dbe1);K.C(-9+Math.cos(a)*3.1,.2,-8+Math.sin(a)*3.1,.5,.5,.12,0xd9a521,12)}K.bulat(-9,-8,2.4);K.C(5,1.9,-9,.05,.05,3.8,0xffffff,6);K.B(6,3.4,-9,1.9,.55,.05,0xdc2626);K.B(6,2.85,-9,1.9,.55,.05,0xffffff);
  // pintu masuk di barat
  [-1,1].forEach(s=>K.B(-r,2.2,s*3,1,4.4,.8,0x10335f));K.B(-r,4.7,0,1.2,1.1,7,0x10335f);K.papan(tulis('KUBAH BULAN','Lompat setinggi di Bulan!',{w:768,h:192,lis:0,px:82,ps:46}),6.6,1.6,-r-.64,4.7,0,-Math.PI/2);
  for(let i=0;i<48;i++){const a=i/48*6.283,cx=Math.cos(a)*r,cz=Math.sin(a)*r;if(cx<0&&Math.abs(cz)<2.9)continue;K.bulat(cx,cz,.95);if(i%2===0)K.B(cx,.6,cz,.5,1.2,2.7,0xe5e7eb,-a)}
  const g=jadi(K,0);const s=new THREE.IcosahedronGeometry(r,3),p=s.attributes.position,L=[];const v=[];for(let i=0;i<p.count;i+=3){const T=[0,1,2].map(j=>[p.getX(i+j),p.getY(i+j),p.getZ(i+j)]);if(T.some(t=>t[1]<-.2)||T.some(t=>t[0]<-r*.86&&t[1]<5))continue;for(let j=0;j<3;j++)L.push(...T[j],...T[(j+1)%3]);v.push(...T.flat())}
  const e=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(L,3)),new THREE.LineBasicMaterial({color:0xe8f4ff}));g.add(e);const kg=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(v,3)),km=new THREE.Mesh(kg,new THREE.MeshBasicMaterial({color:0x7cc4f5,transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));g.add(km)}

 /* == sentrifugal == */
 {const[x,z]=A.sentri,K=susun(x,z);bundar(K,'beton',0,0,13,.1,0xf1f1ee,6);cincin(K,'bahaya',0,0,11.6,12.4,.13,0xffffff,2);for(let i=0;i<32;i++){const a=i/32*6.283;K.B(Math.cos(a)*13,.7,Math.sin(a)*13,.4,1.4,2.6,i%2?0xf4f6f8:0x10335f,-a);K.bulat(Math.cos(a)*13,Math.sin(a)*13,1.2)}K.C(0,1.6,0,1.6,2.2,3.2,0x59616b,24);
  K.B(16,1.1,0,1.2,2.2,2,0x10335f);sn(K,16.62,1.6,0,.04,.8,1.5,0x22c55e);K.padat(16,0,.7,1.1);K.B(17,4.6,-7,.2,2.2,7,0x10335f);[-10,-4].forEach(b=>{K.C(17,1.8,b,.1,.12,3.6,0x59616b,8);K.bulat(17,b,.2)});K.papan(tulis('SENTRIFUGAL','Latihan gaya dorong roket',{w:768,h:220,lis:0,px:86,ps:46}),6.8,1.95,17.12,4.6,-7,Math.PI/2);jadi(K,170);
  const g=A.lengS=new THREE.Group(),q=susun(0,0);bj(q,0,3.4,1.2,1.4,1.2,20,0xd6dbe1);bj(q,0,3.4,-8.8,2.4,2,2.4,0x59616b);q.C(0,3.6,0,1.2,1.4,1.4,0xd9a521,20);q.B(0,2.9,11,2.6,2.8,3.2,0xf4f6f8);kc(q,0,3.2,12.62,1.8,1.2,.1,0x111827);kc(q,1.32,3.2,11,.1,1.2,1.8,0x111827);const b=q.jadi();scene.remove(b);b.position.set(0,0,0);g.add(b);kel(K,g,170)}

 /* == tangki bahan bakar == */
 {const[x,z]=A.tangki,K=susun(x,z);K.lantai(0,0,72,44,.1,0xe7e7e3,'beton',9);
  const tg=(a,b,r,h,c,n,col)=>{K.C(a,h/2+1,b,r,r,h,c,30);K.C(a,h+1.6,b,.6,r,1.4,c,30);K.C(a,.5,b,r+.5,r+.7,1,0x9aa1a9,30);[.3,.7].forEach(k=>K.C(a,h*k+1,b,r+.06,r+.06,.35,col,30));for(let i=0;i<Math.floor(h/1.4);i++)K.B(a+r+.25,1.6+i*1.4,b,.5,.1,.9,0x8b939d);K.bulat(a,b,r+.7);K.papan(papanNama(n[0],n[1]),r*1.5,r*.42,a,h*.52,b+r+.08,0)};
  tg(-28,-10,5.4,25,0xf7f9fb,['OKSIGEN CAIR','−183 °C'],0x38bdf8);tg(-14,-10,5.4,25,0xf7f9fb,['OKSIGEN CAIR','−183 °C'],0x38bdf8);tg(1,-10,5.4,22,0xf7f9fb,['METANA CAIR','−162 °C'],0xf97316);tg(16,-10,5.4,22,0xf7f9fb,['METANA CAIR','−162 °C'],0xf97316);
  const bl=new THREE.SphereGeometry(1,28,20).toNonIndexed();[[29,-13],[29,4]].forEach(([a,b])=>{K.geo('baja',bl,0xe9edf1,a,7.5,b,5.6,5.6,5.6);K.C(a,7.5,b,5.68,5.68,.5,0x10335f,30);for(let i=0;i<6;i++){const q=i/6*6.283;batang(K,[a+Math.cos(q)*5,0,b+Math.sin(q)*5],[a+Math.cos(q)*5,7.5,b+Math.sin(q)*5],.4,0x8b939d)}K.bulat(a,b,5.4)});
  [-26,-14,-2].forEach(a=>{K.geo('baja',new THREE.CylinderGeometry(1,1,1,24).toNonIndexed(),0xdfe5ea,a,2.6,9,1.9,9.6,1.9,0,0,Math.PI/2);[-3,3].forEach(o=>K.B(a+o,.9,9,.8,1.8,3,0x59616b));K.padat(a,9,5,2)});
  // pipa menuju landasan
  [[-9,0x38bdf8],[-7.4,0xf97316],[-5.8,0xf7f9fb]].forEach(([a,c])=>{batang(K,[a,3.6,14],[a,3.6,76],.55,c);batang(K,[a,.4,14],[a,3.6,14],.55,c);batang(K,[a,3.6,-4],[a,3.6,14],.55,c)});for(let b=18;b<76;b+=9){K.B(-7.4,3.1,b,5,.3,.4,0x59616b);[-2.3,2.3].forEach(s=>{K.B(-7.4+s,1.6,b,.3,3.2,.4,0x59616b);K.bulat(-7.4+s,b,.3)})}
  K.B(12,1.2,20,3.4,2.4,1.2,0x10335f);sn(K,11.2,1.6,20.62,1.2,.9,.04,0x38bdf8);sn(K,12.8,1.6,20.62,1.2,.9,.04,0xf97316);K.padat(12,20,1.7,.6);K.papan(tulis('STASIUN BAHAN BAKAR','Oksigen & metana cair',{w:768,h:192,lis:0,px:70,ps:44}),7,1.75,12,4.6,20,0);K.B(12,4.6,19.85,7.3,2,.2,0xd9a521);[9,15].forEach(a=>{K.C(a,1.9,19.85,.1,.1,3.8,0x59616b,8)});
  jadi(K,0);A.tinggi.push([x-21,z-10,13,28],[x+9,z-10,13,25])}

 /* == radar dan ladang surya == */
 {const[x,z]=A.radar,K=susun(x,z);[[0,0,9],[-6,38,6],[8,-32,6]].forEach(([a,b,r],i)=>{K.C(a,r*.45,b,r*.22,r*.34,r*.9,0xf4f6f8,20);K.C(a,.3,b,r*.7,r*.75,.6,0xb9bcc0,28);K.bulat(a,b,r*.6);const g=new THREE.Group(),q=susun(0,0),pr=[];for(let j=0;j<=8;j++)pr.push(new THREE.Vector2(r*j/8,r*.3*(j/8)**2));const lg=new THREE.LatheGeometry(pr,32).toNonIndexed(),lb=lg.clone();lb.attributes.normal.array.forEach((v,j,s)=>{s[j]=-v});{const s=lb.attributes.position.array;for(let j=0;j<s.length;j+=9)for(let k=0;k<3;k++){const t=s[j+3+k];s[j+3+k]=s[j+6+k];s[j+6+k]=t}}q.geo('polos',lg,0xffffff,0,0,0,1,1,1);q.geo('polos',lb,0xe5eaef,0,0,0,1,1,1);for(let j=0;j<3;j++){const t=j*2.094;batang(q,[Math.cos(t)*r*.8,r*.2,Math.sin(t)*r*.8],[0,r*.62,0],.2,0x8b939d)}q.C(0,r*.62,0,.3,.5,1,0xdc2626,12);const m=q.jadi();scene.remove(m);m.position.set(0,0,0);const t=new THREE.Group();t.rotation.x=.75;t.position.y=r*.95;t.add(m);g.add(t);g.position.set(a,0,b);kel(K,g,260);A.putar.push([g,'y',.1+.06*i])});jadi(K,260)}
 {const K=susun(-352,-72);for(let i=0;i<4;i++)for(let j=0;j<6;j++){const a=-18+i*12,b=-25+j*10;K.geo('kacaA',_b,0x17315f,a,1.9,b,10,.14,4.6,.5);for(let l=-2;l<=2;l++)K.B(a+l*2,1.98,b+.05,.08,.12,4.6,0xcbd5e1,0,.5);K.B(a-3,.9,b,.2,1.8,.2,0x8b939d);K.B(a+3,.9,b,.2,1.8,.2,0x8b939d);K.padat(a,b,4.8,1.5)}jadi(K,210)}

 /* == tribun penonton, menghadap landasan di barat == */
 {const[x,z]=A.tribun,K=susun(x,z);for(let i=0;i<7;i++){K.B(-6+i*1.9,.3+i*.35,0,1.9,.6+i*.7,24,i%2?0xdfe5ea:0xcfd6dd);if(i)for(let j=0;j<9;j++)if(j!==4)K.B(-5.6+i*1.9,.95+i*.7,-10.4+j*2.6,.7,.12,2.1,[0x2563eb,0xfacc15,0xdc2626][(i+j)%3])}K.B(7,3.4,0,.3,6.6,24.4,0x10335f);K.padat(7.1,0,.2,12.2);[-12.1,12.1].forEach(b=>{K.B(.3,2.6,b,13.6,.1,.1,0xfacc15,0,0,.35);K.padat(.4,b,6.8,.15)});[-11,0,11].forEach(b=>K.B(6.4,5.4,b,.3,8,.3,0x59616b));K.muka('seng',[[-6,8.6,12.6],[7.4,9.6,12.6],[7.4,9.6,-12.6],[-6,8.6,-12.6]],0xf4f6f8,1.6);[-11,11].forEach(b=>{K.C(-5.6,4.4,b,.12,.14,8.6,0x59616b,8);K.bulat(-5.6,b,.2)});K.papan(tulis('TRIBUN PENONTON','Tempat aman melihat peluncuran',{w:1024,h:200,lis:0,px:92,ps:48}),14,2.7,7.32,4.6,0,Math.PI/2);
  jadi(K,0);const g=new THREE.Group();g.position.set(x,0,z);Gx.add(g);g.updateMatrixWorld(true);PLATS.push({G:g,ramps:[[-7.1,6.9,-12,12,'x',-7,5.4,0,4.85]],flats:[]});A.tinggi.push([x,z,13,11])}

 /* == uji mesin dan landasan helikopter == */
 {const[x,z]=A.uji,K=susun(x,z);K.lantai(0,0,30,16,.1,0xe7e7e3,'beton',8);K.B(8,3,0,3,6,8,0x9aa1a9);K.B(8,6.4,0,4,.8,9,0x10335f);K.padat(8,0,1.7,4.2);bj(K,5.6,3,0,2,1.6,1.6,0x59616b);const lc=new THREE.CylinderGeometry(.3,1.1,2.6,24,1,true).toNonIndexed();K.geo('mesin',lc,0xb08a63,3.6,3,0,1,1,1,0,0,-Math.PI/2);K.muka('baja',[[-12,6,4.6],[-7,.2,4.6],[-7,.2,-4.6],[-12,6,-4.6]],0x59616b);K.B(-12.4,3,0,.8,6,9.4,0x9aa1a9);K.padat(-10,0,2.8,4.8);K.B(13,1.1,5.5,1.2,2.2,2,0x10335f);sn(K,13,1.6,6.52,.8,.7,.04,0xf97316);K.padat(13,5.5,.7,1.1);K.papan(tulis('UJI MESIN','Jangan mendekat saat menyala',{w:768,h:200,lis:0,px:92,ps:44}),6,1.55,9.55,4.4,0,Math.PI/2);jadi(K,190)}
 {const K=susun(-402,172);bundar(K,'beton',0,0,11,.1,0xbfc4ca,8);cincin(K,'marka',0,0,9.4,10,.13,0xfacc15,3);[-2.4,2.4].forEach(a=>K.lantai(a,0,1.1,8,.14,0xffffff,'marka'));K.lantai(0,0,4,1.1,.14,0xffffff,'marka');jadi(K,200,false)}

 /* == kendaraan pajangan: pengangkut roket, truk tangki, penjelajah bulan == */
 {const roda=(K,x,z,r,w=.5)=>K.geo('polos',new THREE.CylinderGeometry(1,1,1,16).toNonIndexed(),0x1f2328,x,r,z,r,w,r,0,0,Math.PI/2);
  {const K=susun(-290,18);K.B(0,1.55,0,11,.9,26,0xfacc15);K.B(0,1.02,0,9.5,.3,25,0x374151);for(let i=0;i<9;i++)[-1,1].forEach(s=>[4.3,2.6].forEach(q=>roda(K,s*q,-11.6+i*2.9,.75,.8)));K.C(0,2.4,0,4.6,5,.9,0x59616b,28);K.B(0,2.9,14,4,2.6,3,0xf4f6f8);kc(K,0,3.4,15.52,3.4,1.1,.1,0x111827);roda(K,0,14.4,.8,4.2);K.padat(0,1,5.6,14.6);jadi(K,180)}
  {const K=susun(-346,46,.4);K.B(0,1.9,3.8,2.5,2.6,2.2,0xdc2626);kc(K,0,2.4,4.92,2.2,1.1,.1,0x111827);K.geo('baja',new THREE.CylinderGeometry(1,1,1,22).toNonIndexed(),0xeef2f5,0,2.3,-1.4,1.35,7.6,1.35,Math.PI/2);K.B(0,.95,-.6,2.2,.4,10,0x374151);[3.6,-2.6,-4.2].forEach(b=>[-1,1].forEach(s=>roda(K,s*1.05,b,.55)));K.padat(0,0,1.4,5.3);jadi(K,130)}
  {const K=susun(-181,38,.6);K.B(0,.95,0,1.9,.24,3.2,0xe5e7eb);[[-.5,-.2],[.5,-.2]].forEach(([a,b])=>{K.B(a,1.3,b,.7,.12,.7,0xd9a521);K.B(a,1.75,b-.36,.7,.9,.1,0xd9a521)});[-1,1].forEach(s=>[-1.2,1.2].forEach(b=>roda(K,s*1.15,b,.52,.4)));K.C(.6,2,1.4,.04,.04,1.8,0xd6dbe1,6);K.C(.6,2.9,1.4,.7,.1,.2,0xffffff,16);K.padat(0,0,1.4,1.8);jadi(K,90)}}
 Gx.updateMatrixWorld(true)}
let _mc=null;function tataMCincin(){return _mc||(_mc=new THREE.MeshPhongMaterial({color:0xc4ccd5,specular:0xffffff,shininess:80,side:THREE.DoubleSide}))}
// peta bumi dan bulan dilukis sendiri (tanpa berkas tambahan)
function petaBumi(){const t=cv(1024,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);[[0,'#dff1fb'],[.12,'#2f86c9'],[.5,'#1767b3'],[.88,'#2f86c9'],[1,'#eef8fd']].forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,w,h);
  const X=l=>(l+180)/360*w,Y=b=>(90-b)/180*h,p=(P,c)=>{g.fillStyle=c;g.beginPath();P.forEach(([a,b],i)=>i?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.closePath();g.fill()};g.lineJoin='round';
  const L=[[[[-168,66],[-140,70],[-95,72],[-62,60],[-55,50],[-70,43],[-81,30],[-81,25],[-90,30],[-97,26],[-97,20],[-88,21],[-83,10],[-78,8],[-95,16],[-106,22],[-115,31],[-124,42],[-130,55],[-150,60]],'#5d9a45'],[[[-78,8],[-60,10],[-50,0],[-35,-6],[-40,-22],[-55,-34],[-66,-46],[-72,-53],[-73,-40],[-70,-18],[-81,-5]],'#4b8f3a'],[[[-17,15],[-6,35],[10,37],[32,31],[43,12],[51,11],[40,-5],[40,-16],[32,-28],[19,-35],[12,-18],[9,3],[-8,4]],'#c9a85e'],[[[-10,37],[-9,43],[0,49],[8,54],[10,58],[6,62],[25,71],[60,70],[100,76],[140,72],[178,67],[160,60],[140,54],[130,43],[121,39],[122,30],[110,20],[106,10],[100,14],[98,8],[103,1],[95,16],[88,22],[80,14],[77,8],[72,20],[66,25],[56,26],[58,20],[45,13],[36,28],[35,36],[27,37],[22,38],[15,38],[10,44],[3,42]],'#7ba64a'],[[[114,-22],[122,-17],[131,-12],[137,-12],[142,-11],[146,-19],[153,-28],[147,-38],[138,-34],[125,-33],[115,-34]],'#cf9d54'],[[[95,5],[104,-1],[106,-6],[98,0]],'#3f8f3a'],[[[105,-6],[114,-7],[114,-9],[106,-7.5]],'#3f8f3a'],[[[109,1],[117,6],[118,1],[115,-4],[110,-2]],'#3f8f3a'],[[[119,1],[125,1],[121,-1],[123,-5],[119,-5]],'#3f8f3a'],[[[131,-1],[141,-3],[147,-6],[150,-10],[141,-9],[137,-5]],'#3f8f3a'],[[[-50,60],[-22,70],[-20,80],[-60,82],[-55,70]],'#f4f8fb']];L.forEach(([P,c])=>p(P,c));
  g.fillStyle='#f4f9fc';g.fillRect(0,h*.93,w,h);let s=5;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<120;i++){const x=r()*w,y=h*(.12+r()*.76),a=20+r()*70;g.fillStyle=`rgba(255,255,255,${.1+r()*.22})`;for(let j=0;j<4;j++){g.beginPath();g.ellipse(x+(r()-.5)*a,y+(r()-.5)*14,a*.5,4+r()*7,(r()-.5)*.5,0,7);g.fill()}}});t.anisotropy=4;return t}
function petaBulan(){const t=cv(1024,512,(g,w,h)=>{g.fillStyle='#b9bbc0';g.fillRect(0,0,w,h);let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<26;i++){g.fillStyle='rgba(112,116,126,.22)';const x=w*(.2+r()*.45),y=h*(.2+r()*.5);g.beginPath();g.ellipse(x,y,30+r()*80,20+r()*46,r()*3,0,7);g.fill()}
  for(let i=0;i<420;i++){const x=r()*w,y=h*(.05+r()*.9),q=2+Math.pow(r(),4)*30,e=1/Math.max(.35,Math.cos((y/h-.5)*3.1));g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(x-1.5,y-1.5,q*1.14*e,q*1.14,0,0,7);g.fill();g.fillStyle='rgba(98,102,112,.55)';g.beginPath();g.ellipse(x,y,q*e,q,0,0,7);g.fill();g.fillStyle='rgba(180,183,190,.55)';g.beginPath();g.ellipse(x+q*.18,y+q*.2,q*.74*e,q*.74,0,0,7);g.fill()}});t.anisotropy=4;return t}
function petaOrbit(A){return cv(512,448,(g,w,h)=>{g.fillStyle='#06122b';g.fillRect(0,0,w,h);g.strokeStyle='rgba(56,189,248,.18)';for(let i=0;i<w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.moveTo(0,i);g.lineTo(w,i);g.stroke()}g.fillStyle='#2f86c9';g.beginPath();g.arc(120,320,58,0,7);g.fill();g.fillStyle='#5d9a45';g.beginPath();g.ellipse(108,308,26,20,.4,0,7);g.fill();g.fillStyle='#c5c7cc';g.beginPath();g.arc(410,96,30,0,7);g.fill();g.strokeStyle='#facc15';g.lineWidth=5;g.setLineDash([14,9]);g.beginPath();g.ellipse(120,320,92,80,0,0,7);g.stroke();g.beginPath();g.moveTo(206,296);g.bezierCurveTo(300,250,330,140,372,104);g.stroke();g.setLineDash([]);g.fillStyle='#fff';g.font='900 34px Nunito,Arial,sans-serif';g.fillText('JALUR KE BULAN',28,54);g.font='700 24px Nunito,Arial,sans-serif';g.fillStyle='#7dd3fc';g.fillText('3 hari perjalanan',28,88)})}
