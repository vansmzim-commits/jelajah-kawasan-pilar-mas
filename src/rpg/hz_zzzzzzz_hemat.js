/* =====================================================================
   HEMAT v2.54 — supaya game tetap jalan di HP ber-RAM 2 GB.
   HEMAT (base) menyala sejak halaman dimuat bila memori HP kecil atau pemain memilih Ringan.
     1. bekuGerak  : kelompok tersembunyi/jauh tidak dihitung ulang letaknya (mode Normal dan Ringan)
     2. padatkan   : arah permukaan dan warna benda diam disimpan 1 byte per angka, bukan 4
     3. kosongkan  : saat pindah wilayah, isi kartu grafis dari wilayah lama dilepas
     4. penanda    : bila halaman mati mendadak saat bermain, pembukaan berikutnya langsung mode hemat
   ===================================================================== */

/* ---------- 1. yang tidak terlihat tidak dihitung letaknya ---------- */
const _umw=THREE.Object3D.prototype.updateMatrixWorld;
const bekukan=o=>{o.updateMatrixWorld=function(f){if(GFX.g||this.visible)_umw.call(this,f)}};
// yang bergerak bersama pemain (badan, kendaraan, pet) selalu dihitung karena letaknya dibaca fitur lain
{const ikut=new Set([pl,CAT.g,HELI.g,...MOBIL.map(m=>m.g),...Object.values(PETO).map(o=>o.g)]);scene.children.forEach(o=>{if((o.isGroup||o.isMesh)&&!ikut.has(o))bekukan(o)});bekukan(LAMA)}
// benda kecil dan warga yang disembunyikan jauhTick ikut berhenti dihitung sampai didekati lagi
{const f=lapis;lapis=(o,on)=>{f(o,on);if(on)delete o.updateMatrixWorld;else o.updateMatrixWorld=function(x){if(GFX.g)_umw.call(this,x)}}}

/* ---------- 2. geometri benda diam dipadatkan ---------- */
const PADAT=new WeakSet();
function padatkan(g){if(PADAT.has(g))return 0;PADAT.add(g);const A=g.attributes;if(!A.position||A.position.count<60)return 0;let n=0;
 const N=A.normal;if(N&&N.array instanceof Float32Array&&N.itemSize===3&&!N.isInterleavedBufferAttribute&&N.usage===THREE.StaticDrawUsage){const c=N.count,q=new Int8Array(c*4),a=N.array;for(let i=0;i<c;i++)for(let k=0;k<3;k++)q[i*4+k]=Math.max(-127,Math.min(127,Math.round(a[i*3+k]*127)));const b=new THREE.InterleavedBuffer(q,4);g.setAttribute('normal',new THREE.InterleavedBufferAttribute(b,3,0,true));n+=c*8}
 const C=A.color;if(C&&C.array instanceof Float32Array&&C.itemSize===3&&!C.isInterleavedBufferAttribute&&C.usage===THREE.StaticDrawUsage){const c=C.count,a=C.array;let ok=true;for(let i=0;i<a.length&&ok;i++)if(a[i]>1||a[i]<0)ok=false;if(ok){const q=new Uint8Array(c*4);for(let i=0;i<c;i++)for(let k=0;k<3;k++)q[i*4+k]=Math.round(a[i*3+k]*255);g.setAttribute('color',new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(q,4),3,0,true));n+=c*8}}
 const I=g.index;if(I&&I.array instanceof Uint32Array&&A.position.count<65536){g.setIndex(new THREE.BufferAttribute(new Uint16Array(I.array),1));n+=I.count*2}
 return n}
let padatL=null,padatN=0;
// dicicil sedikit per bingkai, dimulai saat menu awal masih terbuka
function padatTick(){if(!HEMAT||padatL&&!padatL.length)return;if(!padatL){const orang=new Set([pl,...npcs.map(n=>n.g),...WG.map(w=>w.g),...MONS.map(m=>m.g),...MOBIL.map(m=>m.g),HELI.g,...UT.org.map(q=>q.g)]),S=new Set();
  const cari=o=>{if(orang.has(o))return;if(o.isMesh&&!o.isSkinnedMesh&&!FLAGS.includes(o)&&!o.geometry.morphAttributes.position)S.add(o.geometry);o.children.forEach(cari)};scene.children.forEach(cari);padatL=[...S]}
 const t0=performance.now();while(padatL.length&&performance.now()-t0<4){const g=padatL.pop(),n=padatkan(g);if(n){padatN+=n;g.dispose()}}}

/* ---------- 3. pindah wilayah: lepas isi kartu grafis yang lama ---------- */
const wilayahH=p=>window.__diKapal?wlH||2:diUt(p)?8:rmDi(p)?9+RMK.L.indexOf(rmDi(p)):diArn(p)?7:diBln(p)?p.z<-2300?6:5:p.z<-1000?4:p.z<-150&&p.x>-156?3:p.x<-156?2:1;let wlH=0,wlT=0;
function kosongkan(){const T=new Set(),G=new Set();scene.traverse(o=>{if(o.geometry&&!o.isInstancedMesh)G.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)for(const k in m){const t=m[k];if(t&&t.isTexture&&!t.isCubeTexture&&!t.isRenderTargetTexture)T.add(t)}});G.forEach(g=>g.dispose());T.forEach(t=>t.dispose())}
function wilayahTick(dt,p){if(!HEMAT||!started)return;wlT-=dt;const w=wilayahH(p);if(w===wlH||wlT>0&&w<4&&wlH<4)return;if(wlH)kosongkan();wlH=w;wlT=25;padatL=null/* wilayah baru mungkin baru saja dibangun */}

/* ---------- 4. penanda halaman mati mendadak ---------- */
const tandaHidup=on=>{try{on?localStorage.setItem('pilarmas-hidup','1'):localStorage.removeItem('pilarmas-hidup')}catch(e){}};let tandaOn=false;
document.addEventListener('visibilitychange',()=>{if(document.hidden){tandaHidup(false);tandaOn=false}});addEventListener('pagehide',()=>{tandaHidup(false);tandaOn=true});addEventListener('pageshow',()=>{tandaOn=false});
if(HEMAT)simpanGfx();let padamKata=PADAM;
// kartu grafis kehabisan memori dan tidak pulih sendiri: muat ulang, paling sering sekali dalam 2 menit (letak pemain tersimpan)
{let hilang=0;R.domElement.addEventListener('webglcontextlost',()=>{hilang=setTimeout(()=>{try{const k='pilarmas-gl',l=+sessionStorage.getItem(k)||0;if(Date.now()-l<120000)return;sessionStorage.setItem(k,Date.now());if(!GFX.p){GFX.r=1;GFX.g=GFX.e=0;simpanGfx()}location.reload()}catch(e){}},5000)});R.domElement.addEventListener('webglcontextrestored',()=>clearTimeout(hilang))}

{const f=rpgTickF;rpgTickF=function(dt,t,p,...a){f(dt,t,p,...a);padatTick();wilayahTick(dt,p);
 if(started&&playing&&!tandaOn&&!document.hidden){tandaOn=true;tandaHidup(true)}
 if(padamKata&&started&&playing){padamKata=false;toast('Mode hemat menyala','Tadi game tertutup sendiri, jadi grafiknya diringankan. Bisa diubah di menu Pengaturan.')}}}
