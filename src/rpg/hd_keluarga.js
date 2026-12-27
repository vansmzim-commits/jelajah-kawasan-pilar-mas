/* =====================================================================
   v2.1.0 — KARAKTER KELUARGA
   Semua karakter lama (Adela, Bintang, Pingo, dan lainnya) ada di balik
   satu tombol dan terkunci kode. Pemain biasa memakai avatar buatannya.
   Izin disimpan di RS.klg, jadi ikut akun ke perangkat lain. Hanya sidik
   kodenya yang ada di sini; cara mengganti kode ada di src/README.md.
   Penguncian berjalan di perangkat pemain, bukan di server.
   ===================================================================== */
const KLG_SIDIK='8a438e505038a7e379f7d5b4b90939f2584245fc68555bf660b3ae72861ebb14',KLG_TANDA=KLG_SIDIK.slice(0,12);
const klgBuka=()=>RS.klg===KLG_TANDA;
const klgSimpan=()=>{try{const s=localStorage.getItem('pilarmas-karakter');return s&&CHBY[s]?s:null}catch(e){return null}};
// v2.106.0: enam karakter jagoan terbuka untuk semua pemain (tanpa kode)
const UMUM=['adela','ksatria','pemanah','penyihir','gadis','astronot'];
const klgKet=(judul,isi)=>{$('klgj').textContent=judul;$('klgp').textContent=isi};
// pemain yang belum pernah membuat avatar mendapat salah satu avatar siap pakai
function klgAvatar(){if(!avaCfg()){RS.av=AVA.kode(Object.assign({},AVA.JADI[Math.floor(Math.random()*AVA.JADI.length)][1]));RS.avo=1;rsave(true)}CHAR='kustom'}
function klgTombol(){const b=$('klgb');if(!b)return;const buka=klgBuka(),c=CHBY[CHAR],pakai=buka&&CHAR!=='kustom'&&c;
 $('klgt').textContent=pakai?'Sedang dipakai: '+c.n:buka?'Terbuka. Ketuk untuk memilih karakter.':'Khusus keluarga, perlu kode.';$('klgi').textContent=buka?'Pilih':'🔒 Buka';b.classList.toggle('on',!!pakai)}
function klgLayar(){const buka=klgBuka();$('klgf').hidden=buka;$('klgd').hidden=!buka;
 if(buka)klgKet('Karakter keluarga','Pilih karakter yang mau dipakai.');else klgKet('Karakter keluarga','Karakter ini khusus keluarga. Tulis kode keluarga untuk membukanya.');$('klge').textContent=''}
function klgTutup(){$('klg').classList.remove('on');$('klgk').value='';$('klgb').focus({preventScroll:true})}
async function klgCek(teks){const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(teks.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g,'')),'PBKDF2',false,['deriveBits']);
 const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('pilarmas-keluarga-v1'),iterations:200000},k,256);return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')===KLG_SIDIK}
let klgSalah=0,klgTahan=0;
{const f=setChar;setChar=function(id){if(id!=='kustom'&&!UMUM.includes(id)&&!klgBuka())return;if(id==='kustom')klgAvatar();f(id)}}
{const f=charList;charList=function(){f();if(RS.avo&&CHAR==='kustom'&&$('avo')){$('avt').textContent='Buat avatar sendiri';$('avs').textContent='Sekarang memakai avatar siap pakai.';$('avo').textContent='Buat avatar'}klgTombol()}}
if(!klgBuka()&&!UMUM.includes(klgSimpan()))klgAvatar();
// pilihan karakter jagoan di layar awal
function umumPilihan(){const el=$('umum');if(!el)return;el.querySelectorAll('button').forEach(b=>{const on=b.dataset.id===CHAR;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
{const el=$('umum');if(el){el.innerHTML=UMUM.map(i=>`<button type="button" data-id="${i}"><img src="wajah/${i}.webp" alt="" width="96" height="96"><span>${CHBY[i].n}</span></button>`).join('');
 el.addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(b)setChar(b.dataset.id)})}}
{const f=charList;charList=function(){f();umumPilihan()}}
$('klgb').addEventListener('click',()=>{klgLayar();$('klg').classList.add('on');if(!klgBuka())setTimeout(()=>$('klgk').focus(),30)});
$('klgx').addEventListener('click',klgTutup);$('klg').addEventListener('click',e=>{if(e.target===$('klg'))klgTutup()});
for(const n of['keydown','keyup'])$('klg').addEventListener(n,e=>{e.stopPropagation();if(n==='keydown'&&e.key==='Escape')klgTutup()});
$('chars').addEventListener('click',e=>{if(e.target.closest('button[data-id]'))klgTutup()});
$('klgf').addEventListener('submit',async e=>{e.preventDefault();const g=$('klge'),b=$('klgo'),sisa=Math.ceil((klgTahan-Date.now())/1000);
 if(sisa>0){g.textContent='Terlalu banyak percobaan. Coba lagi '+sisa+' detik lagi.';return}
 if(!(window.crypto&&crypto.subtle)){g.textContent='Browser ini tidak bisa memeriksa kode. Buka game lewat Chrome.';return}
 b.disabled=true;b.textContent='Memeriksa…';let ok=false;try{ok=await klgCek($('klgk').value)}catch(x){}b.disabled=false;b.textContent='Buka karakter';
 if(!ok){if(++klgSalah>=5){klgSalah=0;klgTahan=Date.now()+60000}g.textContent='Kodenya salah. Cek lagi tulisannya.';SFX.fail();return}
 klgSalah=0;RS.klg=KLG_TANDA;rsave(true);SFX.lvl&&SFX.lvl();$('klgk').value='';const s=klgSimpan();if(s&&s!==CHAR)setChar(s);else charList();klgLayar()});
$('klgq').addEventListener('click',()=>{delete RS.klg;rsave(true);if(!UMUM.includes(CHAR))setChar('kustom');else charList();klgTutup()});
applyChar();charList();
