# Sumber game (RPG v1.x)

`game/index.html` adalah hasil build. Jangan edit langsung; edit file di sini lalu jalankan:

```
python3 src/build.py
```

- `base-v0.9.4.html`: game dasar v0.9.4 (dunia, NPC, multiplayer).
- `rpg/*.js`: modul RPG, digabung berurutan sesuai nama file lalu disisipkan ke game dasar.
- `rpg/a_suara.js`: mesin suara (musik per tempat, efek, suasana). `suara/olah.py` mengolah rekaman mentah ElevenLabs menjadi `game/audio/` dan `suara/musik.json` (titik loop, dibaca `build.py`).
- `rpg/e_model.js`: alat pahat model (`Pahat` untuk kulit mulus, `Rakit` untuk bagian keras, mata, gigi, mahkota, sayap). `rpg/e_model_pet.js`: 4 pet. `rpg/e_monster.js`: semua monster dan boss; bentuknya baru dihitung saat pemain mendekat (`monRinci`) atau bertarung (`monIsi`). Kunci bentuk tersimpan harus unik untuk tiap bagian.
- `rpg/e_model_kendaraan.js`: model semua kendaraan (`badanMobil`, `kabinMobil`, `tempel`) dan geraknya. Cara mengendarainya ada di `base-v0.9.4.html` (`MOBIL`, `driveUpdate`). Urutan `MOBIL` dikirim ke pemain lain, jadi hanya boleh ditambah di akhir.
- `rpg/hy_teman.js`: perlengkapan, kostum, dan pet milik pemain lain. Daftar `EQ`, `COS`, dan `PETS` hanya boleh ditambah di akhir karena nomornya dipakai di jaringan.
- `rpg/a_job.js`, `rpg/d_job.js`, `rpg/gz_jurus.js`: 6 job (bakat, mahir, senjata, set armor), dan 18 jurus dengan animasi. `JOBS` dan `EQ` hanya boleh ditambah di akhir karena nomornya dipakai di jaringan (presence `x`).
- `rpg/d_a_tempa.js`: `TEMPA`, alat merakit perlengkapan jadi satu mesh dengan satu bahan logam bersama. `LUAR` = bahan yang digeser 4 cm ke arah kamera supaya baju tidak menembus armor. `TINGKAT.rinci` = model penuh (pemain sendiri) atau separuh (pemain lain, NPC, mode Ringan).
- `rpg/d_b_zirah.js` (`ZIRAH`: helm, perisai, dan bagian zirah per gaya), `rpg/d_c_senjata.js` (`SENJATA`), `rpg/d_gear.js` (kostum). Pemasangan ke tulang badan ada di `zirahPasang` (`g_battle.js`). Panjang senjata harus tetap cocok dengan `ujungS` di `gz_kilau.js`.
- Batas poin keahlian: `atMax(lv)` di `rpg/a_core.js`, dihitung dari level. Kalau `MAXLV` naik, batasnya ikut naik sendiri.
- `rpg/h_menu.js`: semua jendela menu. Tambah halaman lewat tabel `JENDELA` (`[kunci, nama, ikon, fungsi]`), buka dengan `openPanel(kunci)`. Toko lewat `TOKO`. CSS jendela ada di sini. `rpg/h_ikon.js`: ikon Lucide, `ik(nama)` atau `ikonMenu(nama)` dari luar blok RPG.
- `rpg/h_ui.js` + `rpg/j_layout.js`: tombol di layar. `#nav` = tombol menu, `#sos` = obrolan (di bawah peta kecil), `#aksi` = tombol sesuai keadaan (Naik, Api). Tombol baru masuk ke salah satu wadah itu, jangan diberi posisi sendiri.
- `rpg/h_lihat.js`: tampil/sembunyi (`RS.hd`, bit urutan `SLOTQ`), cermin di Karakter > Profil, dan gambar barang. Untuk tampilan pakai `eqTampil()`, untuk kekuatan tetap `RS.eq`.
- `gz_kilau.js` : mode grafik/efek, mesin partikel, versi baru semua efek jurus, efek senjata (`UNSUR`)
- `../tata.js` (di luar blok RPG, disisipkan build.py sebelum pohon ditanam): tata letak kawasan. Koordinat = piksel foto udara lewat `TT(u,v)`; `gedung()`, `pendopo()`, `kanopi()`, `pagar()`, `petak()`, `alas()`. Letak landmark lama diubah lewat `DEFAULT_LAYOUT` di build.py
- `rpg/gz_zzbenua.js`: benua Dunia Seberang (x 10..290, z -432..-152): 4 wilayah, 12 monster, 4 boss, langit/kabut, peta kecil, batu teleport, Peti Kuno. `rpg/h_zdesa.js`: warga Desa Cahaya, papan buronan, lanjutan kisah, hadiah tambahan.
- `rpg/gz_zzlangit.js`: Pulau Langit (x -160..290, z -1540..-1080, lantai y = 0). `PUL` = daftar pulau, `tepiP` = bentuk tepinya, `langitDarat` = daratan yang bisa diinjak (dipakai `hit()` untuk z < -1000), `li()` = hiasan instanced per pulau/petak. Kalau wilayahnya berubah, ubah juga `LANGIT_` di `hz_zterbang.js`. Pulang dengan naga atau helikopter: `terbangPulang()` di berkas yang sama. `rpg/e_monster_langit.js`: model musuhnya. `rpg/h_zlangit.js`: warganya. Angka Ketua ada di `gz_zzz_imbang.js`, bab misinya di `h_zkisah.js`.
- `rpg/gz_zzzz_gabung.js`: penggabung bangunan diam (`gabungBenda`) dan penyembunyi benda jauh. Benda yang bergerak, tampil/hilang, atau berganti warna sendiri harus bertanda `userData.dyn`/`nc` atau masuk `DIAMKAN`, kalau tidak akan membeku.
- `rpg/e_model_pet_naga.js`, `rpg/hz_zterbang.js`: naga terbang GM (model, terbang, api). Izinnya `AKUN.gm()` di `akun.js`, disetujui server sekali lalu diingat di perangkat selama akunnya masih masuk: `GM_SIDIK` berisi sidik nama akun GM, bukan namanya. Tambah atau ganti: `hashlib.pbkdf2_hmac('sha256', nama, b'pilarmas-gm:'+nama, 150000).hex()` dengan nama akun login huruf kecil (bytes). Keadaan terbang/menyembur dikirim lewat presence `g` (1 terbang, 2 menyembur). Pengecekannya di perangkat, jadi tidak menahan orang yang mengubah kode game.
- `rpg/hd_keluarga.js`: tombol Karakter keluarga dan kuncinya. Yang disimpan hanya sidik kode (`KLG_SIDIK`), jangan pernah menulis kodenya di repo. Ganti kode: hitung `hashlib.pbkdf2_hmac('sha256', kode, b'pilarmas-keluarga-v1', 200000).hex()` dengan kode huruf kecil tanpa spasi dan tanda hubung, lalu ganti `KLG_SIDIK`; semua orang perlu memasukkan kode baru.
- `hf_npc.js` : badan rinci NPC dan karakter lama (`WRG` = gaya tiap warga)
- `rpg/hz_zzkonser.js`: konser di Panggung Hiburan. Hanya memakai presence `m`. Tambah lagu: `python3 src/suara/olah_lagu.py ID BERKAS "JUDUL" "PENYANYI" IKON` lalu `python3 src/build.py`; hasilnya `game/audio/lagu-ID.mp3`, `game/audio/lagu-ID.json` (ketukan dan kekuatan lagu), dan satu baris di `suara/lagu.json`. Lirik ditulis lebih dulu di `suara/lirik/ID.lrc` (boleh tidak ada). Saat rilis, salin juga `game/audio/`. ID lagu dikirim ke pemain lain, jadi jangan diganti.
- `antariksa_bahan.js` (dimuat sebelum `antariksa.js`): tekstur, `susunA()` (susun + uv dalam meter + bayangan sudut), `PROP` (truk, mobil, pohon, tong, peti), bukit, rumput, awan. `RUMPUN` = tumbuhan instanced yang jumlahnya diatur per mode.
- `antariksa.js` (di luar blok RPG): bentuk Pangkalan Antariksa. `AXB` = letak area dan pegangan benda yang bergerak, `ROKET` = model roket. Nama `AX` sudah dipakai arena di `rpg/e_bangunan.js`.
- `rpg/h_zzantariksa.js`: Program Astronot (`AXS`, langkah baru hanya di akhir; simpanan `RS.ax`), warga, kuis, Bab 15. `rpg/hz_zzzroket.js`: peluncuran sebagai fungsi waktu T (`axPose`), jadwal tiap 10 menit, presence `l`, kamera penumpang, orbit, latihan mini.
- Kenyamanan mata saat bertarung (`rpg/gz_fight.js`): kamera hanya diatur `camTick` dan harus diam (`camTempat` memilih tempatnya sekali). Jangan menambah guncangan, kilat putih, atau badan yang melesat ke lawan; langkah dibatasi `LANGKAH`, serangan jarak jauh memakai `serangFX`, gerak baru dihaluskan dengan `luwes`.
- Tata letak (v2.19, `tata.js`): `jalanan(R)` = jalan bertepi yang terputus di persimpangan, `petakM` = petak taman (meter dunia), `pohonBak` = pohon dalam bak batu, `jalanKawasan()` = semua jalan dan pohon kawasan. `AXB.setapak` dan `AXB.taman` untuk pangkalan. Di modul RPG pakai `susunT` (nama `susun` sudah terpakai) dan `taruhKota(grup)`. Bukit pembatas digeser keluar dari `LAHAN` di `antariksa.js`: tambah kotaknya bila ada wilayah baru.
- Peta kecil: `peta-mini.webp` adalah potret game dari atas. Buat ulang bila letak bangunan berubah. Nama tempat ada di `ZONES` (`Q(u,v)`, yang kecil ditulis lebih dulu).
- Kamera jalan-jalan (v2.18, kait di `build.py`): `yaw` dan `pitch` (-1.45 mendongak .. 1.4 dari atas). Tempat kamera memakai `pitchK()` (tidak pernah di bawah `KMIN`), sisanya jadi putaran pandangan `KDG`.
- Kunci kamera (`rpg/j_kunci.js`): `KUNCI`, `kameraKunci(true/false)`, disimpan di localStorage `pilarmas-kamera`. Tombol `#kamBtn`, baris `#kamrow` di menu awal, tombol K.
- Gerak badan (`rpg/gz_zgerak.js`): pose 30 angka dipasang dengan kinematika balik (`pasangPose`). Gerakan umum ada di `GRK`, jurus di `JG` (detiknya harus sama dengan saat kena di `gz_jurus.js`), kuda-kuda di `KUDA`, monster di `gerakMon`, jalan dan lari di `langkahPose`. Jurus baru wajib punya klip di `JG`.
- `rpg/hw_duel.js`: duel antar pemain. Hanya memakai presence `u`: tiap pemain mengirim catatan jurusnya sendiri dan kedua HP menghitung hasil yang sama. Mengubah angka kerusakan atau format catatan membuat versi lama dan baru tidak cocok.
- `rpg/hz_zzzzz_posisi.js`: posisi terakhir (localStorage `pilarmas-posisi`, per perangkat, tidak ikut akun). `psTetap()` = keadaan yang posisinya tidak boleh dicatat; adegan baru yang memindahkan pemain sementara harus ditambahkan di sana.
- `rpg/hx_sahabat.js`: berteman, minta bantuan, dan datang ke tempat teman. Hanya memakai presence `b`; kode teman dan daftarnya ada di `RS.tm`, jadi ikut akun.
- `rpg/hb_avatar.js`: model avatar buatan pemain (wajah, rambut, baju) di atas rangka Adela. Urutan `SKEMA` dan daftar pilihannya adalah format simpan: hanya boleh ditambah di akhir.
- `rpg/hc_studio.js`, `studio.css`: layar pembuat avatar dan pemasangannya di game. Kodenya disimpan di `RS.av` dan dikirim ke pemain lain lewat presence `v`.
- `build.py`: menggabungkan dan memasang kait (hook) ke game dasar.
- `start_ui.py`: layar awal.
- `akun.js`: login dan simpan progres online. Kunci localStorage baru yang ikut akun harus ditambahkan ke `KS` di sini **dan** ke `KUNCI` di `akun-server/periksa.js`.
- `akun-server/*.js`: isi node Code "Periksa" dan "Putuskan" di workflow n8n "GAME · Akun Pilar Mas" (`POST /webhook/game/akun`, tabel `game_akun`). Kalau diubah di sini, salin juga ke n8n lalu publish.
