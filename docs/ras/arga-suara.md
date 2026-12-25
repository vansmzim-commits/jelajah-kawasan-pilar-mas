# Musik dan suara planet Arga

> Kode: `src/rpg/hz_zzzzzz_zzzzzzzzzz_xb_wl_arga_suara.js` (satu berkas, dimuat sesudah `..._xb_wl_arga.js`). Satu-satunya berkas lama yang diubah: `a_suara.js`, keterangan ElevenLabs di pengaturan suara.
> Musik dan siulan dihitung di HP saat pemain tiba, seperti gamelan Arunala. Suara naga, kepak sayap, dan alam memakai rekaman di `game/audio/arga.json` (831 KB, dimuat saat tiba di Arga). Bank bunyinya sekitar 5 MB dan dicicil 2,5 sampai 4 ms per bingkai.

## Lagu Penetas

Melodi baru untuk Arga, 16 birama 3/4, tangga nada A B Cis E Fis (sama dengan lagu wilayah Arga yang sudah ada). Satu angka = seperempat ketuk ke berapa, 0 sampai 47.

| Birama | Suku Pawana (suling dan suara tinggi) | Suku Ranu (gong kecil dan suara rendah) |
|---|---|---|
| 1-4 | B4 E5 Fis5, A5 (2) Fis5 | Cis4 (2) E4, B3 (3) |
| 5-8 | B4 E5 Fis5, B5 (2) A5 | E4 (2) Cis4, Fis3 (3) |
| 9-12 | A5 Fis5 E5 ... Fis5 E5 Cis5 | ... Fis3 A3 B3 ... A3 B3 Cis4 |
| 13-16 | E5 (2) Fis5, A5 Fis5 E5, Cis5 (2) B4, A4 (3) | Cis4 (2) B3, A3 B3 Cis4, E4 (2) E4, A3 (3) |

- Birama 1 sampai 12 saling mengisi: Pawana bertanya dengan nada naik, Ranu menjawab dengan nada turun. Sendirian, tiap separuh terdengar berlubang.
- Birama 13 sampai 16 dinyanyikan berdua, "langit turun, laut naik", dan baru di sini lagu pulang ke nada dasar A.
- Sebelum cerita tamat, birama 13 sampai 16 tidak pernah terdengar di musik jelajah. Hanya **Mbah Gending** yang menyanyikannya, sendirian, di Air Terjun Senandung.
- Sesudah cerita tamat, kedua suku menyanyikan lagu utuh di semua pulau.
- Kegiatan `penetas`: 36 nada dari lagu yang sebenarnya. Landasan emas = Pawana, toska = Ranu, putih = nada sela dan nada bersama. Nada yang tepat dinyanyikan suku pemiliknya. Syarat menang tetap 24.
- `pesta`: lagu utuh 24 detik, telur retak, Si Rukun bersuara, naga-naga menjawab.

## Musik jelajah

Satu jam ketukan untuk semua lapis; berpindah pulau hanya mengubah keras tiap lapis.

| Lapis | Tempat | Isi |
|---|---|---|
| P | Sarang Pawana, Tebing Sarang, Gerbang Angin, Desa Awang, balap | suling, petikan bambu, rebana |
| R | Kampung Ranu, Taman Lamun, Gua Biru, selancar | gong kecil, kendang air, dengung suara rendah |
| B | Panggung Tiba, Batu Sumpah | bilah dan gong; kedua separuh lagu terdengar pelan dari jauh |
| G | gua Mbah Gending | satu suara menyanyikan lagu utuh |
| J | kegiatan Kabut Jelaga | dengung gelap dan degup kendang |

Di Lembah Jelaga sebelum tamat, semua suara teredam: kabut memakan suara.

## Rekaman ElevenLabs

Rekaman dipilih Irpan dari akun ElevenLabs miliknya (paket Free: wajib menyebut elevenlabs.io dan tidak untuk keperluan komersial). Berkas asli ada di folder proyek `arga/suara/mentah`.

**Satu pengaturan untuk mematikan rekaman:** `const SUARA_REKAM=true;` di `src/rpg/a_suara.js`. Ubah ke `false` lalu `python3 src/build.py`: rekaman tidak dimuat, semua bunyi Arga kembali dibuat kode di HP, dan sebutan ElevenLabs di Pengaturan ikut hilang.

- `python3 src/suara/arga.py FOLDER_MENTAH` memotong, menyetel keras, dan menulis `game/audio/arga.json`. Titik potongnya di `src/suara/arga-potong.json`. Mengganti satu rekaman cukup taruh berkas baru dengan nama yang sama, sesuaikan detiknya, lalu jalankan lagi.
- Isi: `sembrani` 3, `bahari` 3, `rukun` 4, `kepak` 5 ragam, dan putaran `angin`, `ombak`, `terjun`, `bawah`.
- Bunyi yang tidak ada di `arga.json` (`kibas` air, tetes, letupan), atau semuanya bila berkas itu gagal dimuat, memakai bunyi buatan kode.

## Naga, siulan, alam

- **Sembrani** 3 raungan (Si Mega lebih rendah, Kilap lebih tinggi), **Bahari** 3 panggilan panjang, **Si Rukun** 4 suara kecil. Raungan jauh dipantulkan menara batu.
- **Kepakan sayap** mengikuti gerak sayap yang sebenarnya: `agsKepak` mencari sendi yang ayunannya paling lebar dan berbunyi saat sayap mulai turun. Kalau gerakan naga diubah, bunyinya ikut sendiri selama sayap diputar lewat `rotation.z`.
- **Siulan pribadi** empat nada (`AGSW`): Layang, Selam, Ratu Kemuning, Ki Sangga, Paman Garang, dan `pemain`. Mereka bersiul saat pemain mendekat, lalu naganya menjawab. Naga Paman Garang baru menjawab setelah cerita tamat.
- **Alam**: angin (naik di ketinggian dan di Gerbang Angin), ombak (naik di tepi pulau), air terjun (Senandung dan semua air terjun Pulau Awang, makin keras dan makin tajam saat didekati), bawah air, tetes gua di Gua Biru, letupan bara di Lembah Jelaga.

## Untuk berkas lain

- `agsNaga('rukun', benda atau [x,y,z] atau null, {v, r, t, i})` membunyikan naga (`'sembrani'`, `'bahari'`, `'rukun'`). v keras, r tinggi nada, t tunda (detik), i ragam.
- `agsSiul('pemain', benda, {v, t})` membunyikan siulan.
- `AGS.selam = true` atau `false` memaksa suara bawah air. Biarkan `null` untuk otomatis (kamera di bawah muka air laguna).
- `SFX.pet(id)` sudah menjawab dengan suara Si Rukun untuk pet yang id-nya memuat `rukun`.
- Fungsi pembuat naga baru (selain `argSembrani`, `argBahari`, `argRukun`) perlu didaftarkan: `AGS.naga.push({g, j:'sembrani', v:0, s:null, z:0, a:0, k:0})`.

## Uji

`window.__ags`. Musik memakai tombol Musik latar (`RS.vm`), naga dan alam memakai Efek & suasana (`RS.ve`). Kalau keduanya mati, tidak ada bunyi yang dibuat.
