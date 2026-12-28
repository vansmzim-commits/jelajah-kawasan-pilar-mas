/* =====================================================================
   v2.107.0 — MASKOT PILAR MAS sebagai NPC
   Bae, Bung Jin, Halaf, Kuya, Monpil & Ubbie, Tanbo. Model kiriman Pak
   Irpan di game/maskot/*.json (bagian kaku, warna per titik).
   ===================================================================== */
const MSK=[
 ['bae','Bae',[298,537],'Halo! Aku <b>Bae</b>, maskot Pilar Mas.'],
 ['bungjin','Bung Jin',[349,575],'Halo! Aku <b>Bung Jin</b>, maskot Pilar Mas.'],
 ['halaf','Halaf',[514,515],'Halo! Aku <b>Halaf</b>, maskot Pilar Mas.'],
 ['kuya','Kuya',[800,570],'Halo! Aku <b>Kuya</b>, maskot Pilar Mas.'],
 ['monpil','Monpil & Ubbie',[611,743],'Halo! Kami <b>Monpil &amp; Ubbie</b>, maskot Pilar Mas.'],
 ['tanbo','Tanbo',[700,475],'Halo! Aku <b>Tanbo</b>, maskot Pilar Mas.']];
const mskKaca=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.38,depthWrite:false});
function mskIsi(g,d,id,fase){const isi=new THREE.Group(),N={};g.add(isi);let angkat=null,tinggi=-1;
 d.bagian.forEach(b=>{const m=new THREE.Mesh(hwnGeo(b),b.kaca?mskKaca:hwnMat);m.castShadow=!b.kaca;const n=new THREE.Group();n.position.set(...b.p);n.add(m);isi.add(n);N[b.n+(b.kaca?'_k':'')]=n;
  if(b.n.startsWith('arm')){m.geometry.computeBoundingBox();const y=b.p[1]+m.geometry.boundingBox.max.y;if(y>tinggi){tinggi=y;angkat=n}}});
 const lambai=id==='tanbo'||id==='monpil'||id==='bae',ikanY=N.ikan?N.ikan.position.y:0;
 const badan=N.badan&&N.badan.children[0];if(badan)badan.onBeforeRender=()=>{const t=performance.now()/1000+fase;
  isi.position.y=Math.abs(Math.sin(t*1.6))*.025;
  if(N.head)N.head.rotation.set(Math.sin(t*1.3)*.035,Math.sin(t*.7)*.14,0);
  if(N.tail)N.tail.rotation.y=Math.sin(t*2)*.2;
  if(N.ikan){N.ikan.position.y=ikanY+Math.sin(t*2.4)*.025;N.ikan.rotation.y=Math.sin(t*1.1)*.5}
  if(lambai&&angkat)angkat.rotation.z=Math.sin(t*3)*.07}}
MSK.forEach(([id,nama,at,teks],i)=>{
 const n=npc({name:nama,role:'Maskot Pilar Mas',maskot:id,at,face:0,build:()=>{const g=new THREE.Group();g.userData.limbs=[0,1,2,3].map(()=>new THREE.Object3D());return g},
  talk:()=>{SFX.click();say(nama+' · Maskot Pilar Mas',teks+'<br>Selamat datang di Kawasan Pilar Mas!',[{t:'Halo juga!',p:1}])}});
 fetch('maskot/'+id+'.json').then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(d=>{mskIsi(n.g,d,id,i*1.7);if(n.lb)n.lb.position.y=d.t+.5}).catch(e=>console.warn('maskot '+id,e))});
