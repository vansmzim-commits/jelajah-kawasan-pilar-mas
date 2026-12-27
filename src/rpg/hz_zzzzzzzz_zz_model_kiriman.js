/* =====================================================================
   v2.106.0 — MODEL KIRIMAN PAK IRPAN
   Kucing (Mochi), anjing (Bobo), Dodo, dan Raja Naga Bara memakai model
   dari game/hewan/*.json (bagian kaku per sendi, warna per titik), dan
   enam karakter anak di layar awal bisa dipakai semua pemain.
   Bila berkas gagal dimuat, bentuk lama tetap dipakai.
   ===================================================================== */
const HWN={},HWN_ID={mochi:'kucing',bobo:'anjing',dino:'dodo'};
const hwnMat=new THREE.MeshLambertMaterial({vertexColors:true});
function hwnGeo(b){const u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,v=new Int16Array(u(b.v)),g=new THREE.BufferGeometry();
 const p=new Float32Array(v.length);for(let i=0;i<v.length;i++)p[i]=v[i]/1000;
 g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(u(b.o)),3,true));
 g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(u(b.c)),3,true));g.setIndex(new THREE.BufferAttribute(new Uint16Array(u(b.i)),1));return g}
const hwnMesh=b=>{const m=new THREE.Mesh(b.geo||(b.geo=hwnGeo(b)),hwnMat);m.castShadow=true;return m};
const hwnBag=d=>Object.fromEntries(d.bagian.map(b=>[b.n,b]));
const hwnKosong=n=>n.children.slice().forEach(c=>{if(c.isMesh)n.remove(c)});
// pasang ke rangka peliharaan: body, head, tail di bawah body; kaki di bawah g
function hwnPet(o,d){const B=hwnBag(d),bp=B.body.p,rel=(n,p,dari)=>n.position.set(p[0]-dari[0],p[1]-dari[1],p[2]-dari[2]),nol=[0,0,0];
 const ruas=Array.isArray(o.tail)?o.tail:[o.tail];
 [o.body,o.head,...o.legs,...ruas].forEach(hwnKosong);
 rel(o.body,bp,nol);delete o.body.userData.y0;o.body.add(hwnMesh(B.body));
 rel(o.head,B.head.p,bp);o.head.add(hwnMesh(B.head));
 ruas.forEach((t,i)=>{t.rotation.set(0,0,0);if(i)t.position.set(0,0,0)});
 if(B.tail){rel(ruas[0],B.tail.p,bp);ruas[0].add(hwnMesh(B.tail))}
 ['a0','a1'].forEach(k=>{if(!B[k])return;const a=new THREE.Group();a.name='hwn-'+k;const lama=o.body.getObjectByName(a.name);if(lama)o.body.remove(lama);rel(a,B[k].p,bp);a.add(hwnMesh(B[k]));o.body.add(a)});
 o.legs.forEach((l,i)=>{const b=B['l'+i];if(!b)return;rel(l,b.p,nol);l.add(hwnMesh(b))})}
function hwnSiap(id){const d=HWN[HWN_ID[id]];if(!d)return;
 if(id==='mochi'){hwnPet({body:CAT.body,head:CAT.head,legs:CAT.legs,tail:CAT.tail},d);return}
 const o=PETO[id];if(o){hwnPet(o,d);o.g.userData.h=d.t+.1;if(o.lb)o.lb.position.y=d.t+.55}}
{const f=petMesh;petMesh=function(id){const o=f(id),d=HWN[HWN_ID[id]];if(d&&id!=='mochi'){hwnPet(o,d);o.g.userData.h=d.t+.1;o.lb.position.y=d.t+.55}return o}}
// Raja Naga Bara: kepala, sayap, dan ekor digerakkan seperti bentuk lama
{const f=MODEL.ragabara;MODEL.ragabara=function(b,g){const d=HWN.naga;if(!d)return f(b,g);const B=hwnBag(d),N={};
 for(const k in B){const n=new THREE.Group();n.position.set(...B[k].p);n.add(hwnMesh(B[k]));b.add(n);N[k]=n}
 g.userData.hd=N.head;g.userData.gerak=t=>{const s=Math.sin(t/420);[N.w0,N.w1].forEach((w,i)=>{if(!w)return;const a=i?1:-1;w.rotation.z=a*s*.3;w.rotation.y=a*(.12+Math.cos(t/420)*.14)});if(N.tail)N.tail.rotation.y=Math.sin(t/700)*.3}}}
for(const n of['kucing','anjing','dodo','naga'])fetch('hewan/'+n+'.json').then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(d=>{HWN[n]=d;for(const id in HWN_ID)if(HWN_ID[id]===n)hwnSiap(id)}).catch(e=>console.warn('model '+n,e));
