/* =====================================================================
   HADIAH AKUN — hadiah sekali pakai dari pemilik game untuk akun tertentu.
     HADIAH  {id, s: sidik nama akun, lv: level sesudahnya, koin: tambahan koin, izin: 1 = semua izin di dalam game}
             id tidak boleh dipakai ulang atau diganti: itu tanda "sudah diterima" di progres pemain.
             s = hashlib.pbkdf2_hmac('sha256', nama, b'pilarmas-hadiah:'+nama, 150000).hex() dengan nama akun login huruf kecil (bytes).
             Nama akunnya sendiri jangan ditulis di repo.
     Diberikan hanya kalau server sudah menerima sesi akun dan progres di perangkat sama dengan yang di akun (AKUN.siap).
     Progres lama disalin dulu ke cadangan perangkat. Isi hadiah dan tandanya ditulis dalam satu simpanan, jadi tidak bisa
     masuk dua kali walau pindah perangkat atau dimuat ulang. Hanya menambah: barang, misi, dan level yang lebih tinggi tetap.
   Simpanan: RS.hdh = [id yang sudah diterima], RS.izb = 1 semua izin terbuka (dibaca jalur.js, raksa.js, medan_c.js, galaksi_b.js, roket.js)
   ===================================================================== */
const HADIAH=[/*HADIAH*/];
const HDH={n:'',L:null,cek:0,sibuk:false},hdSudah=h=>Array.isArray(RS.hdh)&&RS.hdh.includes(h.id);
async function hdCari(){const n=AKUN.info().nama;HDH.sibuk=true;try{const s=await AKUN.sidikNama('hadiah');HDH.L=HADIAH.filter(h=>h.s===s);HDH.n=n}catch(e){HDH.L=[];HDH.n=n}HDH.sibuk=false}
function hdBeri(h){if(AKUN.ukuran()>11500||!AKUN.cadang()){HDH.L=[];return rtoast('🎁 Hadiahmu belum bisa dibuka','Penyimpanan penuh. Hubungi pengelola game')}
 const n=Math.max(0,h.lv-RS.lv),L=[];if(n){RS.lv+=n;RS.sp+=n;RS.xp=0;L.push(`⭐ Level <b>${RS.lv}</b> dan <b>${n} poin keahlian</b>. Bagikan di menu Karakter.`)}
 if(h.koin){RS.koin+=h.koin;L.push(`🪙 <b>${ribu(h.koin)} koin</b>. Koinmu sekarang ${ribu(RS.koin)}.`)}
 if(h.izin){RS.izb=1;RS.iz=IZT.length;TP.forEach(T=>{if(alamTp(T)==='bumi'&&!RS.tp.includes(T.id))RS.tp.push(T.id)});L.push('🗺️ <b>Semua izin terbuka</b>: kapal Nusantara, semua planet, Bulan, Medan Titan, kelima robot RAKSA, roket, dan Batu Teleport.')}
 RS.hdh=[...(Array.isArray(RS.hdh)?RS.hdh:[]),h.id];RS.en=enMax();rsave(true);
 SFX.lvl();FXL&&FXL.play();hudR();if(PANEL)renderPanel();achCheck();storyCheck();rsave(true);window.__mpSend&&window.__mpSend(true);AKUN.simpan();
 POPS.push(()=>say('🎁 Hadiah untukmu!',L.join('<br>')+'<br><small>Cerita, misi, dan barangmu tetap seperti sebelumnya.</small>',[{t:'Hore, terima kasih!',p:1},...(h.izin?[{t:'🗺️ Lihat izinku',f:()=>openPanel('izin')}]:[])]))}
function hdTick(dt){if(!HADIAH.length||(HDH.cek-=dt)>0)return;HDH.cek=1;
 if(!started||!playing||HDH.sibuk||!AKUN.siap()||B||EB.on||BLJ.on||RK.naik||RKA.M||AGM.on||dlgOpen)return;
 if(HDH.n!==AKUN.info().nama)return void hdCari();const h=HDH.L.find(h=>!hdSudah(h));if(h)hdBeri(h)}
{const f=rpgTickF;rpgTickF=function(dt,...a){f(dt,...a);hdTick(dt)}}
