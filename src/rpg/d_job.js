/* ---------- bahan & bentuk pipih bersama ---------- */
const PH2=(c,e=0,sh=80,o)=>new THREE.MeshPhongMaterial(Object.assign({color:c,emissive:e,specular:0xffffff,shininess:sh},o||{}));
function bilah(pts,m,d=0.022){const s=new THREE.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const geo=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:0.008,bevelSize:0.008,bevelSegments:1});geo.translate(0,0,-d/2);return new THREE.Mesh(geo,m)}
