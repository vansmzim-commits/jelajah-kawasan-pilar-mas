/* =====================================================================
   v1.6.1 — PEMAIN LAIN TAMPIL LENGKAP
   Perlengkapan, kostum, dan peliharaan ikut dikirim lewat presence "q":
   5 huruf perlengkapan (senjata, helm, zirah, perisai, sepatu; 0 = kosong),
   2 huruf kostum (bit), 1 huruf pet (0 = tidak ada), 1 huruf naik pet.
   Semua huruf basis 36; isinya selalu diperiksa karena datang dari pemain lain.
   EQ, COS, dan PETS hanya boleh ditambah di AKHIR supaya versi lama tetap cocok.
   ===================================================================== */
const SLOTQ=['w','helm','zirah','perisai','sepatu'];
const no35=n=>n>34?0:n+1; // satu huruf hanya muat 35 barang; daftar lengkapnya ada di presence "x" (jobKode)
function alatKode(){let k=0;COS.forEach((c,i)=>{if(kostumDipakai(c.id))k|=1<<i});
 const q=eqTampil();return SLOTQ.map(s=>no35(EQ.findIndex(e=>e.id===q[s])).toString(36)).join('')+k.toString(36).padStart(2,'0')+(PET_ON?PETS.findIndex(p=>p.id===RS.pets.act)+1:0).toString(36)+(RIDE.on?1:0)}
window.__alat=alatKode;
function alatBaca(q){const o={eq:{w:null,helm:null,zirah:null,perisai:null,sepatu:null},k:0,pet:null,naik:false};if(typeof q!=='string'||!/^[0-9a-z]{9}$/.test(q))return o;
 SLOTQ.forEach((s,i)=>{const e=EQ[parseInt(q[i],36)-1];if(e&&e.t===s)o.eq[s]=e.id});o.k=parseInt(q.slice(5,7),36);o.pet=PETS[parseInt(q[7],36)-1]||null;o.naik=q[8]==='1'&&!!o.pet&&o.pet.big;return o}
// Mochi milik pemain lain = salinan kucing yang sudah ada
function klonMochi(){const a=[],b=[],g=CAT.g.clone(true);CAT.g.traverse(o=>a.push(o));g.traverse(o=>b.push(o));const c=o=>b[a.indexOf(o)],lb=c(CAT.lb);if(lb)lb.parent.remove(lb);
 g.visible=true;return{g,body:c(CAT.body),legs:CAT.legs.map(c),head:c(CAT.head),tail:c(Array.isArray(CAT.tail)?CAT.tail[0]:CAT.tail),cat:true,ph:0,stuck:0}}
function petTeman(a,P){if(a.pet){scene.remove(a.pet.o.g);if(a.pet.o.lb){a.pet.o.lb.material.map.dispose();a.pet.o.lb.material.dispose()}a.pet=null}if(!P)return;
 const o=P.id==='mochi'?klonMochi():petMesh(P.id);if(o.lb){o.g.remove(o.lb);o.lb.material.map.dispose();o.lb.material.dispose()}
 o.lb=label(P.n,(P.gm?'Naga GM · ':'Peliharaan ')+a.nick,2.2);o.lb.position.y=(o.g.userData.h||0.9)+0.45;o.g.add(o.lb);const p=a.g.position;o.g.position.set(p.x+1.5,0,p.z+1.5);scene.add(o.g);a.pet={P,o}}
rpgAv=(a,dt,t,sp)=>{const s=a.tgt,H={root:a.g,AD:a.ad,bd:a.body};
 if(a.q!==s.q||a.x!==s.x||!a.alat){a.q=s.q;a.x=s.x;const n=alatBaca(s.q);jobBaca(a,s.x,n);if(!a.alat)a.alat=setAlat();a.isi=n;alatIsi(a.alat,n.eq);kostumIsi(a.alat,id=>!!(n.k>>COS.findIndex(c=>c.id===id)&1));if((a.pet&&a.pet.P)!==n.pet&&(a.pet||n.pet))petTeman(a,n.pet)}
 avaTeman(a,s,!!a.isi.eq.helm,t);if(a.ad&&a.ad.ava)H.AD=a.ad;duelTubuh(a,H,dt);
 const kp=s.d===1&&MOBIL[s.k|0]&&MOBIL[s.k|0].air?MOBIL[s.k|0]:null,sembunyi=!a.g.visible||s.d===1||s.d===2,air=s.s===1,naik=a.isi.naik&&!sembunyi&&!air;
 if(a.pet){const o=a.pet.o,big=a.pet.P.big;if(o.naga){const k=s.g|0;o.air=naik&&!!(k&1);o.api=naik&&!!(k&2)}o.g.visible=!sembunyi&&!(air&&big)&&!a.dPA;if(o.g.visible){
  if(naik){o.g.position.copy(a.g.position);o.g.rotation.y=a.g.rotation.y;petAnim(o,dt,t,sp>0.6?Math.max(9,Math.min(sp,30)):0,big);poseNaik(H,a.pet.P.ry+(o.body.position.y-(o.body.userData.y0||0)))}else petFollow(o,dt,t,a.g,big);
  o.lb.visible=!naik&&Math.hypot(o.g.position.x-pl.position.x,o.g.position.z-pl.position.z)<9}}
 if(!a.dPA&&!naik&&!sembunyi&&!air)langkahTeman(a,H,sp,dt);else if(a.lk)a.lk.W=0;
 konserAv(a,H,!sembunyi&&!air&&!naik&&sp<.6);
 if(kp)dudukPerahu(H,kp);if(!naik&&!kp&&a.naik&&!a.ad)a.body.position.y=0;a.naik=naik||!!kp;if(a.lbY===undefined)a.lbY=a.lb.position.y;a.lb.position.y=a.lbY+(naik?a.pet.P.ry:0);
 const hide=sembunyi||air||/^(Mandi|CuciTangan|Tidur)$/.test(s.a);a.alat.g.visible=!hide;if(hide)a.alat.balInit=false;else H.jauh=Math.hypot(a.g.position.x-pl.position.x,a.g.position.z-pl.position.z)>(GFX.r?11:GFX.g?34:20),alatPasang(a.alat,H,{arah:duAyun(a)},dt,t,sp>0.6,sp>9)};
{const f=dropAv;dropAv=a=>{f(a);if(a.heli)scene.remove(a.heli);petTeman(a,null);if(a.ad&&a.ad.ava)a.ad.buang();if(a.alat)scene.remove(a.alat.g)}}

