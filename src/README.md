# Sumber game (RPG v1.x)

`game/index.html` adalah hasil build. Jangan edit langsung; edit file di sini lalu jalankan:

```
python3 src/build.py
```

- `base-v0.9.4.html`: game dasar v0.9.4 (dunia, NPC, multiplayer).
- `rpg/*.js`: modul RPG, digabung berurutan sesuai nama file lalu disisipkan ke game dasar.
- `rpg/a_suara.js`: mesin suara (musik per tempat, efek, suasana). `suara/olah.py` mengolah rekaman mentah ElevenLabs menjadi `game/audio/` dan `suara/musik.json` (titik loop, dibaca `build.py`).
- `rpg/hy_teman.js`: perlengkapan, kostum, dan pet milik pemain lain. Daftar `EQ`, `COS`, dan `PETS` hanya boleh ditambah di akhir karena nomornya dipakai di jaringan.
- `rpg/hw_duel.js`: duel antar pemain. Hanya memakai presence `u`: tiap pemain mengirim catatan jurusnya sendiri dan kedua HP menghitung hasil yang sama. Mengubah angka kerusakan atau format catatan membuat versi lama dan baru tidak cocok.
- `rpg/hb_avatar.js`: model avatar buatan pemain (wajah, rambut, baju) di atas rangka Adela. Urutan `SKEMA` dan daftar pilihannya adalah format simpan: hanya boleh ditambah di akhir.
- `rpg/hc_studio.js`, `studio.css`: layar pembuat avatar dan pemasangannya di game. Kodenya disimpan di `RS.av` dan dikirim ke pemain lain lewat presence `v`.
- `build.py`: menggabungkan dan memasang kait (hook) ke game dasar.
- `start_ui.py`: layar awal.
- `akun.js`: login dan simpan progres online. Kunci localStorage baru yang ikut akun harus ditambahkan ke `KS` di sini **dan** ke `KUNCI` di `akun-server/periksa.js`.
- `akun-server/*.js`: isi node Code "Periksa" dan "Putuskan" di workflow n8n "GAME · Akun Pilar Mas" (`POST /webhook/game/akun`, tabel `game_akun`). Kalau diubah di sini, salin juga ke n8n lalu publish.
