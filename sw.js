/* Service worker aplikasi (v2.90.0): game tetap terbuka saat internet mati atau lambat.
   Selalu mendahulukan jaringan, jadi pembaruan lewat versi.json (src/pembaruan.js) tetap jalan.
   Simpanan pemain ada di localStorage dan tidak disentuh dari sini. Berkas ini disalin build.py ke game/. */
const C='pilarmas-app-1',AKAR=new URL('./',location).href;
const NPM='https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/';
const BEKAL=['./','manifest.webmanifest','logo-pilarmas.webp','trystero.js','map-ground.jpg','rev3.json','kolam.json','mushola.json','kantor-ghs.json','saung-pelangi.json','adela.json','adela-dewasa.json','ikon-tab.png',
 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',NPM+'loaders/GLTFLoader.js',NPM+'utils/SkeletonUtils.js'];
const CDN=/^https:\/\/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
const cors=u=>fetch(u,{mode:'cors',credentials:'omit'});
const taruh=async(k,r)=>{try{const c=await caches.open(C),l=await c.match(k),e=r.headers.get('etag');if(l&&e&&l.headers.get('etag')===e){r.body&&r.body.cancel();return}await c.put(k,r)}catch(e){}}; // memori HP penuh: game tetap jalan tanpa salinan
self.addEventListener('install',e=>{self.skipWaiting();
 e.waitUntil((async()=>{for(const b of BEKAL)try{const u=new URL(b,AKAR).href,r=await(CDN.test(u)?cors(u):fetch(u));if(r.ok)await taruh(u,r)}catch(x){}})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('pilarmas-app-')&&k!==C)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=q.url;if(q.method!=='GET')return;
 // pustaka dan huruf berversi tetap: salinan dulu
 if(CDN.test(u))return e.respondWith((async()=>{const l=await caches.match(u);if(l)return l;
  let r;try{r=await cors(u)}catch(x){return fetch(q)}if(r.ok)e.waitUntil(taruh(u,r.clone()));return r})());
 if(!u.startsWith(AKAR)||q.headers.has('range'))return;
 const p=u.slice(AKAR.length).split(/[?#]/)[0];
 if(p==='versi.json'||p==='sw.js'||/^audio\/lagu-/.test(p))return; // penanda versi harus asli; lagu konser terlalu besar untuk disalin
 const hal=p===''||p==='index.html',k=hal?AKAR:u,ulang=q.cache==='reload'&&q.mode!=='navigate'; // ulang = pembaruan.js mengambil versi baru
 e.respondWith((async()=>{
  const jar=fetch(q).then(r=>{if(r.status===200)e.waitUntil(taruh(k,r.clone()));return r});
  if(ulang)return jar;
  const lama=()=>caches.match(k);
  // internet lambat: halaman dibuka dari salinan sesudah 6 detik, lalu pembaruan.js memeriksa versinya
  if(hal){const r=await Promise.race([jar.catch(()=>null),new Promise(s=>setTimeout(s,6000,0))]);
   if(r&&r.ok)return r;const l=await lama();if(l){jar.catch(()=>{});return l}return r||jar}
  try{const r=await jar;if(r.ok)return r;return(await lama())||r}catch(x){const l=await lama();if(l)return l;throw x}})())});
