# Jelajah Kawasan Pilar Mas

Game 3D open world di browser yang meniru Kawasan Pilar Mas, Sukabumi. Pemain menjadi **Adela** yang menjelajah kawasan, menyelesaikan misi tiap divisi Pilarmas Grup, jajan, naik mobil, dan beraktivitas di rumahnya.

- **Main langsung (link artifact, v0.6.0 multiplayer):** https://claude.ai/artifact/EXou1mq5tyzX5wFa49wtmK
- Link lama (sampai v0.5.4): https://claude.ai/artifact/Y4341CbSx71tarTJxR1qsZ
- **Main dari repo ini:** jalankan server statis di folder `game/`, misalnya `npx serve game` atau `python3 -m http.server -d game`, lalu buka `http://localhost:8000`. File model `.json` dimuat lewat `fetch`, jadi tidak bisa dibuka langsung dengan klik dua kali.

## Isi repo

| Folder / file | Isi |
|---|---|
| `game/index.html` | Seluruh kode game (Three.js r128, satu file) |
| `game/adela.json` | Model 3D Adela + 9 animasi (glTF, buffer tertanam) |
| `game/rev3.json`, `mushola.json`, `kolam.json`, `saung-pelangi.json`, `kantor-ghs.json` | Model bangunan dari paket asset (glTF JSON) |
| `game/map-ground.jpg` | Peta kawasan sebagai alas tanah |
| `adela-ue5/` | Paket karakter Adela untuk Unreal Engine 5: FBX, GLB, animasi terpisah, ekspresi wajah, script Blender pembuatnya, dan panduan impor |
| `docs/CHANGELOG.md` | Riwayat versi |

## Kontrol

| Aksi | Keyboard | HP |
|---|---|---|
| Jalan | WASD / panah | Joystick |
| Lari | Shift | Tombol LARI |
| Lompat | Spasi | Tombol lompat |
| Bicara / pakai / naik-turun mobil | E | Tombol bicara |
| Putar kamera | Seret mouse | Seret layar |
| Sapa pemain lain | Q | Tombol 👋 Sapa |
| Menu (misi, karakter, multiplayer, waktu, tata letak) | Esc | Tombol menu |
| Tas RPG (profil, perlengkapan, misi, prestasi, peta harta) | B | Tombol 🎒 Tas |

Di dalam mobil: W/S maju-mundur, A/D belok, Shift ngebut, Spasi klakson (paku jangkar di TIV), E turun.

## Fitur utama

- **5 misi divisi** dengan lencana: Hydro (kumpulkan galon), HD Star (kuis), Global Hospitality (antar pesanan), Globe.Net (perbaiki router), dan Kolam Renang (ambil pelampung).
- **Adela**, karakter 3D ber-rig dengan 9 animasi: idle, jalan, lari, lompat, lambai, renang, mandi, cuci tangan, dan tidur.
- **Mochi**, kucing yang mengikuti Adela, dan **Pingo**, maskot kedai.
- **Rumah Adela**: bisa dimasuki, ada tempat mandi, cuci tangan, dan tidur.
- **Tempat jajan** (uang saku tak terbatas):
  - Pilar Mas Ice Cream & Tea
  - Pilarmas Cafeteria
  - Raja Coffee Pilar Mas (dua lantai, dengan tangga)
- **Lima mobil dan helikopter** yang semuanya bisa dikendarai.
- **Bangunan yang mengikuti foto**: gerbang, kanopi dalam, depot Hydro Pilar Mas, panggung hiburan, dan Menara Pandang Pilar Mas Sukabumi.
- Siang/malam, minimap, NPC berjalan, dan editor tata letak fasilitas.

## Kota Petualang & RPG (v1.0.0)

- Masuk lewat gerbang batu di utara Kolam Dewasa. Temui **Kapten Raka** di Balai Ksatria untuk mulai (dapat pedang kayu & rompi kulit).
- Naik level dengan XP dari misi, kuis, jajan, menyapa warga, mengumpulkan bintang, membuka peti, dan mengalahkan monster sampah di Ladang Liar.
- Belanja senjata di Pandai Besi (Pak Gatot), armor di Zirah Kencana (Bu Sekar), ramuan & kostum di Menara Ajaib (Kak Laras). Istirahat gratis di Wisma Bintang.
- Pertarungan bergiliran: Pukul, Semprot Air/Sihir, Jurus Pintar (jawab kuis untuk serangan 2×), Ramuan, Kabur. Boss Raja Gumpal di Arena mulai Level 6.
- Kode RPG ada di bagian akhir skrip `game/index.html` (blok `RPG`), progres disimpan di `localStorage` kunci `pilarmas-rpg-v1`.

## Multiplayer & karakter (v0.6.0)

- Di menu awal pilih salah satu dari 24 karakter. Hanya Adela yang bisa mandi, cuci tangan, dan tidur (animasinya khusus Adela).
- Multiplayer memakai kemampuan `room` artifact claude.ai: posisi, karakter, animasi, dan sapaan tiap pemain dikirim lewat *presence* (±12 kali/detik). Tidak ada server sendiri.
- Sejak v1.9.0 ada benua kedua, **Dunia Seberang** (Lv 24–60), lewat Gerbang Seberang di tembok utara kota, dan **6 job kesatria** di Tas → Job. Level maksimal 60.
- Sejak v1.1.0 hanya ada satu server/room: semua pemain otomatis masuk dunia yang sama. Progres misi tetap milik masing-masing pemain.
- Batasan platform: yang bisa tersambung hanya akun yang diberi akses langsung ke artifact (anggota organisasi atau tamu yang diundang). Pengunjung lewat link publik tetap bisa main sendiri, tapi tidak masuk multiplayer.

## Teknis singkat

- Koordinat peta dalam piksel (1149×1368), dikonversi ke meter dengan `W(px,py)` dan skala 0,43 m/px.
- Collider 2D: `boxes`, `circ`, `ell`, dan `obb`. `obb` boleh punya rentang tinggi `[x,z,hx,hz,rot,yMin,yMax]` untuk bangunan bertingkat.
- Pijakan bertingkat (tangga/lantai atas) memakai `groundAt(x,z,y)` dan `PLATS`.
- Pengujian dilakukan di Node dengan stub WebGL (harness `fullrun.js`, tidak disertakan di repo ini).
