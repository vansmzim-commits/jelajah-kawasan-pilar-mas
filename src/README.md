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
- `rpg/a_job.js`, `rpg/d_job.js`, `rpg/gz_jurus.js`: 6 job (bakat, mahir, senjata, set armor), model senjata/armornya, dan 18 jurus dengan animasi. `JOBS` dan `EQ` hanya boleh ditambah di akhir karena nomornya dipakai di jaringan (presence `x`).
- `gz_kilau.js` : mode grafik/efek, mesin partikel, versi baru semua efek jurus, efek senjata (`UNSUR`)
- `../tata.js` (di luar blok RPG, disisipkan build.py sebelum pohon ditanam): tata letak kawasan. Koordinat = piksel foto udara lewat `TT(u,v)`; `gedung()`, `pendopo()`, `kanopi()`, `pagar()`, `petak()`, `alas()`. Letak landmark lama diubah lewat `DEFAULT_LAYOUT` di build.py
- `rpg/gz_zzbenua.js`: benua Dunia Seberang (x 10..290, z -432..-152): 4 wilayah, 12 monster, 4 boss, langit/kabut, peta kecil, batu teleport, Peti Kuno. `rpg/h_zdesa.js`: warga Desa Cahaya, papan buronan, lanjutan kisah, hadiah tambahan.
- `rpg/gz_zzzz_gabung.js`: penggabung bangunan diam (`gabungBenda`) dan penyembunyi benda jauh. Benda yang bergerak, tampil/hilang, atau berganti warna sendiri harus bertanda `userData.dyn`/`nc` atau masuk `DIAMKAN`, kalau tidak akan membeku.
- `rpg/hd_keluarga.js`: tombol Karakter keluarga dan kuncinya. Yang disimpan hanya sidik kode (`KLG_SIDIK`), jangan pernah menulis kodenya di repo. Ganti kode: hitung `hashlib.pbkdf2_hmac('sha256', kode, b'pilarmas-keluarga-v1', 200000).hex()` dengan kode huruf kecil tanpa spasi dan tanda hubung, lalu ganti `KLG_SIDIK`; semua orang perlu memasukkan kode baru.
- `hf_npc.js` : badan rinci NPC dan karakter lama (`WRG` = gaya tiap warga)
- `rpg/hw_duel.js`: duel antar pemain. Hanya memakai presence `u`: tiap pemain mengirim catatan jurusnya sendiri dan kedua HP menghitung hasil yang sama. Mengubah angka kerusakan atau format catatan membuat versi lama dan baru tidak cocok.
- `rpg/hb_avatar.js`: model avatar buatan pemain (wajah, rambut, baju) di atas rangka Adela. Urutan `SKEMA` dan daftar pilihannya adalah format simpan: hanya boleh ditambah di akhir.
- `rpg/hc_studio.js`, `studio.css`: layar pembuat avatar dan pemasangannya di game. Kodenya disimpan di `RS.av` dan dikirim ke pemain lain lewat presence `v`.
- `build.py`: menggabungkan dan memasang kait (hook) ke game dasar.
- `start_ui.py`: layar awal.
- `akun.js`: login dan simpan progres online. Kunci localStorage baru yang ikut akun harus ditambahkan ke `KS` di sini **dan** ke `KUNCI` di `akun-server/periksa.js`.
- `akun-server/*.js`: isi node Code "Periksa" dan "Putuskan" di workflow n8n "GAME · Akun Pilar Mas" (`POST /webhook/game/akun`, tabel `game_akun`). Kalau diubah di sini, salin juga ke n8n lalu publish.
- `server_main.js`: sambungan game ke server main bareng, dengan `p2pRoom` sebagai cadangan. Alamatnya di `../game/server.json` (`{"url":"wss://game.pilarmas.online"}`), yang juga harus disalin ke gh-pages. Isian presence baru yang sering berubah ditambahkan ke `SRVL`; server tidak perlu diganti.
- `main-server/`: server main bareng (Node.js + `ws`). `npm test` menguji aturannya, `uji-beban.js` meniru ratusan pemain, `pasang.sh` memasang atau memperbaruinya di VPS (Caddy untuk HTTPS, layanan `pilarmas-game` dan `pilarmas-caddy`).
