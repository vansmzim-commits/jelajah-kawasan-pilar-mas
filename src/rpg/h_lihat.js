/* =====================================================================
   v2.10.0 — TAMPIL / SEMBUNYI, CERMIN, DAN GAMBAR BARANG
   RS.hd menyimpan bagian yang disembunyikan (bit sesuai urutan SLOTQ). Yang berubah hanya tampilan: angka
   serangan dan pertahanan tetap memakai RS.eq. Bagian tersembunyi dikirim ke pemain lain sebagai kosong,
   jadi game versi lama pun ikut menyembunyikannya. Senjata selalu tampil selama bertarung dan duel.
   ===================================================================== */
const sembunyiS=s=>!!((RS.hd|0)>>SLOTQ.indexOf(s)&1);
const eqTampil=()=>{const o={};SLOTQ.forEach(s=>{o[s]=RS.eq[s]&&(!sembunyiS(s)||s==='w'&&!!B)?RS.eq[s]:null});return o};
function hdAct(v){RS.hd=v==='semua'?((RS.hd|0)===31?0:31):(RS.hd|0)^(1<<SLOTQ.indexOf(v));SFX.click();eqRefresh();window.__mpSend&&window.__mpSend(true)}
let hdB=false;function hdTick(){if(EQS.rc!==!GFX.r)eqRefresh();const b=!!B;if(b===hdB)return;hdB=b;if(sembunyiS('w')){eqRefresh();window.__mpSend&&window.__mpSend(true)}}
const hdBtn=s=>`<button class="rbtn ${sembunyiS(s)?'sm':'g'}" data-a="hd" data-v="${s}" aria-pressed="${!sembunyiS(s)}">${sembunyiS(s)?'🙈 Tersembunyi':'👁️ Tampil'}</button>`;
function lihatPanel(){const semua=(RS.hd|0)===31;return `<div class="lht"><canvas id="cermin" width="240" height="320" aria-label="Karaktermu"></canvas><div class="lhk"><h3>Tampilan perlengkapan</h3>
 <div class="lhs">${SLOTQ.map(s=>{const e=eqOf(s),h=sembunyiS(s);return `<button data-a="hd" data-v="${s}" class="${h?'':'on'}" aria-pressed="${!h}"><span class="ic">${e?ikon(e.id,e.ic):'▫️'}</span><b>${SLOT[s]}</b><small>${h?'🙈 Sembunyi':'👁️ Tampil'}</small></button>`}).join('')}<button data-a="hd" data-v="semua" class="all"><b>${semua?'👁️ Tampilkan semua':'🙈 Sembunyikan semua'}</b></button></div>
 <p class="s">Ketuk untuk menampilkan atau menyembunyikan. Kekuatannya tetap berlaku, dan pemain lain melihat pilihanmu. Senjata tetap terlihat saat bertarung.</p></div></div>`}
{const s=document.createElement('style');s.textContent=`.lht{display:flex;gap:12px;align-items:stretch;margin:8px 0}#cermin{width:150px;height:200px;flex:none;border-radius:16px;background:radial-gradient(circle at 50% 38%,#5d8fd0,#1b3f74 62%,#0d2750);border:2px solid var(--gold);touch-action:pan-y;cursor:grab}
.lhk{flex:1;min-width:0}.lhk h3{margin-top:0!important}.lhs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.lhs button{font:inherit;color:#fff;background:rgba(255,255,255,.07);border:2px solid transparent;border-radius:12px;padding:5px 4px;min-height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer}
.lhs button.on{background:rgba(217,165,33,.22);border-color:var(--gold)}.lhs button:not(.on):not(.all) .ic{opacity:.35}.lhs b{font-size:12.5px;line-height:1.15}.lhs small{font-size:11px;color:#cfe3ff}.lhs .all{background:#1d4f8a;border-color:rgba(255,255,255,.35)}
.ik{width:40px;height:40px;object-fit:contain;display:block;margin:auto}.it .ic:has(.ik){width:44px}.lhs .ik{width:32px;height:32px}.rbtn.sm{background:#334155;color:#cbd5e1;border:2px dashed rgba(255,255,255,.35)}
@media(max-width:480px){.lht{gap:8px}#cermin{width:112px;height:178px}.lhs{grid-template-columns:repeat(2,minmax(0,1fr))}}`;document.head.appendChild(s)}

/* ---------- gambar barang: model asli dipotret sekali lalu disimpan ---------- */
const IKON={},IKQ=[];let ikS=null,ikRT=null;
const ikon=(id,em)=>{if(IKON[id])return `<img class="ik" src="${IKON[id]}" alt="">`;if(id==='jejak')return em;if(!IKQ.includes(id))IKQ.push(id);return `<span data-ik="${id}">${em}</span>`};
function potret(rt,W,H,render){const cc=new THREE.Color(),ca=R.getClearAlpha(),sh=R.shadowMap.autoUpdate,nu=R.shadowMap.needsUpdate,buf=new Uint8Array(W*H*4);R.getClearColor(cc);R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=false;
 try{R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();render();R.readRenderTargetPixels(rt,0,0,W,H,buf)}finally{R.setRenderTarget(null);R.setClearColor(cc,ca);R.shadowMap.autoUpdate=sh;R.shadowMap.needsUpdate=nu}return buf}
// piksel WebGL tersusun dari bawah; dibalik sambil dikecilkan setengah supaya tepinya halus
function tuang(buf,W,H,cv){const w=W/2,h=H/2;cv.width=w;cv.height=h;const g=cv.getContext('2d'),im=g.createImageData(w,h),d=im.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=((H-1-2*y)*W+2*x)*4,b=a+4,c=a-W*4,e=c+4,o=(y*w+x)*4,al=buf[a+3]+buf[b+3]+buf[c+3]+buf[e+3];if(!al)continue;
 for(let k=0;k<3;k++)d[o+k]=(buf[a+k]*buf[a+3]+buf[b+k]*buf[b+3]+buf[c+k]*buf[c+3]+buf[e+k]*buf[e+3])/al;d[o+3]=al/4}g.putImageData(im,0,0)}
const targetRT=(W,H)=>new THREE.WebGLRenderTarget(W,H,{encoding:R.outputEncoding});
function ikModel(id){const e=EQBY[id];if(!e)return cosMesh(id);if(e.t==='w'){const o=weaponMesh(id);o.rotation.set(0,-.35,e.jw==='pemanah'?-.3:-.7);return o}
 if(e.t==='helm'){const o=helmMesh(id);o.rotation.y=.5;return o}if(e.t==='perisai'){const o=shieldMesh(id);o.rotation.y=.35;return o}if(e.t==='zirah'){const o=armorMesh(id);o.scale.set(.78,.88,.46);o.rotation.y=.4;return o}
 const g=new THREE.Group(),y=ZIRAH.gaya(id);[1,-1].forEach(s=>{const p=new THREE.Group(),k=ZIRAH.bagian('kaki',y,s<0),b=ZIRAH.bagian('betis',y,s<0);b.position.y=.218;p.add(k,b);p.position.x=s*.085;g.add(p)});g.rotation.y=.6;return g}
function ikBuat(id){if(!ikS){ikS=new THREE.Scene();ikS.add(new THREE.HemisphereLight(0xffffff,0x9a8f80,.8));const a=new THREE.DirectionalLight(0xfff4e0,.9);a.position.set(2,4,5);ikS.add(a);ikRT=targetRT(192,192)}
 let o;rinciku(()=>{o=ikModel(id)});const w=new THREE.Group();w.add(o);ikS.add(w);w.updateMatrixWorld(true);const bx=new THREE.Box3().setFromObject(w),c=bx.getCenter(new THREE.Vector3()),s=bx.getSize(new THREE.Vector3()),r=Math.max(s.x,s.y)*.54,cm=new THREE.OrthographicCamera(-r,r,r,-r,.01,60);cm.position.set(c.x,c.y+4,c.z+20);cm.lookAt(c);
 const kv=BAJA_.envMapIntensity;TEMPA.pantul(1);const cv=document.createElement('canvas');tuang(potret(ikRT,192,192,()=>R.render(ikS,cm)),192,192,cv);TEMPA.pantul(kv);ikS.remove(w);IKON[id]=cv.toDataURL()}
const BAJA_=TEMPA.BAJA;

/* ---------- cermin: karakter pemain sendiri dari dunia, benda lain disembunyikan sesaat ---------- */
let cmRT=null,cmT=0,cmA=.35,cmGeser=null,cmCv=null;const cmK=new THREE.PerspectiveCamera(26,.75,.1,60);
function cerminIsi(){const cv=$('cermin');if(!cv)return;if(cv!==cmCv){cmCv=cv;cv.onpointerdown=e=>{cmGeser=[e.clientX,cmA];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(cmGeser)cmA=cmGeser[1]-(e.clientX-cmGeser[0])*.014};cv.onpointerup=cv.onpointercancel=()=>{cmGeser=null}}
 if(!cmRT)cmRT=targetRT(480,640);const p=pl.position,y=pl.rotation.y+cmA,o=bodyPts(),h=Math.max(1,o.head.y-p.y+o.hr*1.5),d=h*2.75,cy=p.y+h*.5;cmK.position.set(p.x+Math.sin(y)*d,cy+h*.18,p.z+Math.cos(y)*d);cmK.lookAt(p.x,cy,p.z);
 const L=[],simpan=[hemi.intensity,sun.intensity],kv=BAJA_.envMapIntensity;scene.children.forEach(c=>{if(!c.isLight&&c!==pl&&c!==EQG&&c.visible){c.visible=false;L.push(c)}});const lt=scene.background;scene.background=null;hemi.intensity=.85;sun.intensity=.8;TEMPA.pantul(1);
 try{tuang(potret(cmRT,480,640,()=>R.render(scene,cmK)),480,640,cv)}finally{L.forEach(c=>{c.visible=true});scene.background=lt;[hemi.intensity,sun.intensity]=simpan;TEMPA.pantul(kv)}}
function lihatTick(dt){hdTick();if(!PANEL){cmCv=null;if(IKQ.length>12)IKQ.length=0;return}
 if((cmT+=dt)>.1){cmT=0;cerminIsi()}
 if(IKQ.length){const id=IKQ.shift();if(!IKON[id])ikBuat(id);document.querySelectorAll('#rbody [data-ik="'+id+'"]').forEach(s=>{s.outerHTML=ikon(id,'')})}}
