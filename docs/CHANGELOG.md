# Riwayat versi

## v2.107.0 (28 Desember 2026)

- **Enam maskot Pilar Mas jadi NPC**: Bae, Bung Jin, Halaf, Kuya, Monpil & Ubbie, Tanbo (model kiriman Pak Irpan, `game/maskot/`, kode `src/rpg/hz_zzzzzzzz_zzz_maskot.js`). Sapaan masih singkat, menunggu naskah dari Pak Irpan.
- Diuji di browser tanpa kartu grafis, belum di HP asli.

## v2.106.0 (28 Desember 2026)

- **Model kiriman Pak Irpan**: Adela (gadis kelinci), Pemanah, Penyihir, Gadis Ungu, kucing Mochi, anjing Bobo, Dodo, dan Raja Naga Bara. Berkas hewan: `game/hewan/`, kode: `src/rpg/hz_zzzzzzzz_zz_model_kiriman.js`.
- **Karakter jagoan** di layar awal: enam karakter bisa dipakai semua pemain tanpa kode. Karakter keluarga lama tetap terkunci.
- Diuji di browser tanpa kartu grafis, belum di HP asli.

## v2.105.0 (28 Desember 2026)

- **🧒 Karakter pemain baru** sesuai lembar desain Pak Irpan: Adela versi baru (kaus kelinci), Ksatria (model Raja Muda), Pemanah, Penyihir, Gadis Ungu, dan Astronot. Pilih di daftar karakter pada menu awal. Nama selain Adela masih sementara.
- Semua punya gerakan diam, jalan, lari, lompat, lambai, renang, mandi, cuci tangan, dan tidur. Berkas: `game/adela-baru.json`, `ksatria.json`, `pemanah.json`, `penyihir.json`, `gadis.json`, `astronot.json`.
- Diuji di browser tanpa kartu grafis (model dan gerakan), belum di HP asli. Dino dan naga belum diubah.

## v2.104.1 (27 Desember 2026)

- **📱 Layar HP mendatar di antariksa.** Tombol mode pindah ke bawah, di antara tuas dan tombol tembak; radar, tuas, dan tombol tempur sedikit diperkecil; tombol Pangkalan tinggal ikon. Tengah layar tidak tertutup lagi.

## v2.104.0 (26 Desember 2026)

- **🌑 Perang Gerhana.** Dua belas ras bersatu melawan Kala Rahu, raksasa penelan matahari dari kisah gerhana Nusantara. Masuk lewat Meja Rute, kartu Perang Gerhana, dengan syarat yang sama seperti Pertempuran Galaksi.
- **⚔️ Enam babak**: matahari ditelan, dua belas ras datang lewat portal, melawan dua tangan raksasa, masuk ke mulutnya dengan Pesawat Sabit atau RAKSA Garuda, Serangan 12 Nada, dan fajar. Kalau kalah, mengulang dari babak terakhir.
- **🎶 Jurus tiap ras**: palu matahari, lampion pemancing, gong, petir, kraken, pembeku, dan lainnya, masing-masing dengan tugas sendiri. Laras Jingga ikut kapal Laras.
- **👾 Pasukan Gerhana**: Serpih Malam, Taring Terbang, Topeng Kala, dan Ular Gerhana.
- **🪐 Lima medan**: Bumi, Lumora, Mars, Europa, dan Proxima b. Di akhir ada kartu fakta tentang gerhana yang sebenarnya.
- Beban grafiknya saat bertempur setara Pertempuran Galaksi di mode Normal dan Ringan. Belum diuji di HP sungguhan dan main bareng.

## v2.103.0 (26 Desember 2026)

- **✨ Detail dan grafik kapal induk semua ras dimaksimalkan.** Lantai geladak punya corak timbul khas bangsanya: papan kayu berserat, batu pahat, sisik, cangkang bergelombang, kristal, es retak, dan pelat baja berbaut. Coraknya dihitung langsung, jadi tetap tajam sedekat apa pun.
- **💡 Geladak menyala**: tiang lampu khas bangsa di sepanjang jalur, cahayanya jatuh ke lantai, lampu tanam di tepi jalur, dan cat landasan robot dengan hiasan bangsa.
- **📦 Muatan di tepi geladak**: peti, tong, guci, gulungan tali, bangku dan meja awak, tanaman, dan kristal.
- **🔫 Meriam lebih rinci**: tangga, baut, kisi pendingin, lampu bidik, dan hiasan bangsa. Meriam cepat dirancang ulang.
- **🐉 Kulit lambung khas** untuk tujuh kapal hidup: sisik (Arga, Segara), bulu (Sayapura), cangkang (Tirta, Halimun), dan kulit bercahaya (Lumora, Pendar). Sayapnya tidak lagi bertekstur pelat besi.
- **🚢 Buritan** berangka, berlampu, dan memuat papan nama kapal. Kartu pilihan kapal memakai foto baru.
- Mode Ringan memakai versi pendek: corak dan lampu tetap ada, timbul dan muatan tidak digambar.

## v2.102.0 (26 Desember 2026)

- **🛸 Kapal induk untuk semua ras.** Enam belas kapal baru: Medusa Cahaya (Lumora), Bahtera Permata (Kroma), Rajawali Angin (Sayapura), Fajar Ungu (Nox Fajar), Cincin Gema (Laras), Trisula Samudra (Segara), Naga Sembrani (Arga), Tungku Senja (Tambra), Layang Kartika (Alayang), Pelita Merah (Abrit), Karavan Garam (Krikil), Bedug Guntur (Gemuruh), Lentera Dalam (Pendar), Rusa Dwimusim (Intara), Mutiara Arus (Tirta), dan Hati Salju (Halimun). **Sabit Perak** (Luna Raya) bisa dipilih lewat kartu yang sama, dalam versi ringkas yang membawa empat robot. Kemudi dari anjungannya (v2.101.0) tetap berjalan seperti semula.
- Standar operasionalnya sama dengan Nusantara di antariksa: 8 meriam besar, 10 meriam cepat, 8 rudal, perisai, Meriam Inti dengan nama dan warna sendiri, LAJU, autopilot, dan geladak yang bisa dijelajahi. Berlaku di Ekspedisi Bintang, Jelajah Galaksi, dan Pertempuran Galaksi.
- **🎮 Anjungan kemudi** di haluan tiap kapal: roda kemudi, meja kendali, atap, dan nakhoda khas bangsanya. Dekati rodanya lalu tekan PEGANG KEMUDI, atau tekan 🎥 sampai masuk ke kursi kemudi. Rodanya berputar mengikuti tuas.
- **🦾 68 robot baru**, empat untuk tiap kapal, dengan wujud robot dan pesawat. Kepala, bahu, sayap, senjata, dan perisainya mengikuti bangsanya.
- Tombol **🛸 KAPAL** di antariksa dan **Ganti kapal** di Meja Rute membuka kartu bergambar semua kapal. Pilihan tersimpan bersama progres.
- Kapal semua ras bergantian datang membantu di Pertempuran Galaksi, tuan rumah lokasinya lebih dulu. Kapal ras yang sandar di Stasiun Utopia memakai bentuk baru.

## v2.101.0 (26 Desember 2026)

- **🎮 Sabit Perak punya kemudi.** Anjungan baru dicapai lewat Lift Anjungan di geladak atau Meja Jelajah Nakhoda Ratih. Pegang kemudinya, lalu kapal berangkat ke antariksa: berbelok, melaju, menembak, rudal, perisai, Tombak Purnama, autopilot, berjalan di geladak, dan pandangan dari kursi kemudi (🎥 atau C). Tombol Pulang mengembalikan pemain ke anjungan. Semua yang boleh masuk Luna Raya boleh menerbangkannya.
- **✈️ Pesawat baru di geladak dan hanggar**: kokpit, roda, sirip, rudal, dan tulisan yang jelas dari dekat.
- **🛠️ Geladak dirapikan**: cat garis tajam, papan penahan di belakang pesawat, traktor, gerobak, tangga, rantai pengikat, kabel pendarat, rel pelontar, dan awak yang bergerak. Benda yang dulu menembus, melayang, atau tidak ada gunanya sudah diganti.
- Perbaikan: warna putih kapal, dermaga, dan Sampan Perak tidak lagi silau dari dekat.
- Lencana dan aturan kapal Nusantara tidak berubah.

## v2.100.0 (25 Desember 2026)

- **🚀 Naik ke kapal induk Sabit Perak.** Dermaga Sampan Perak di samping Pelabuhan Luna punya kapal jemputan SP-07. Ia terbang di atas kubah kota, menyusuri lambung kapal, lalu mendarat di geladak. Perjalanan naik dan turun bisa dilewati.
- **🌙 Geladak bisa dijelajahi**: berjalan di antara pesawat, meriam, dan robot; ada batas supaya pemain tidak jatuh. Lift bergaris kuning turun ke hanggar.
- **🏗️ Hanggar Sabit Perak**: lima bilik robot, dua pesawat, awak yang bekerja, robot kota yang membantu, derek berjalan, dan bukaan bertirai energi dengan pemandangan Bulan.
- **🤖 Para RAKSA ikut naik**: Nakhoda Ratih memanggil kelima RAKSA dari Hanggar RAKSA di kota. Mereka terbang ke geladak dan berdiri di biliknya, lalu ikut pulang saat pemain turun. Kalau Nox menyerang, mereka langsung membantu kota.
- Menutup lalu membuka game di atas kapal mengembalikan pemain ke tempat yang sama. Kucing dan peliharaan ikut naik.

## v2.99.0 (25 Desember 2026)

- **⚔️ Pertempuran Galaksi**, tujuan baru di Meja Rute (butuh Lencana Astronot, sama seperti Ekspedisi Bintang). Nox menyerang benteng atau planet, dan kapal induk ras berdatangan lewat portal untuk mempertahankannya. Isinya dua gelombang, senjata andalan, lalu Benteng Induk Nox.
- Medannya berpindah setiap kali menang dan setiap 20 menit: Benteng Purnama di orbit Bulan, Planet Mars, Benteng Cincin di Saturnus, Lumora, Benteng Kencana di Sabuk Kromaris, Europa, Benteng Nirwana, dan Proxima.
- **Nusantara** (Bumi) memakai Meriam Inti Bumi. **Sabit Perak** (Luna Raya) memakai **Tombak Purnama**, bulan perak kecil yang meledak seperti bulan purnama, dan ikut menembak saat tombol INTI ditekan.
- **Regu RAKSA** dari hanggar Bulan dibawa Sabit Perak: Gatotkaca (Sinar Dada), Garuda (Meriam Rel), Naga (Nafas Naga), Macan (Cakar Laser), dan Elang (Laser Runduk). Robot ORION dan kawan-kawan tetap berangkat dari Nusantara.
- Autopilot, geladak, dan robot yang dikemudikan sendiri juga bisa dipakai di sini. Adegan bisa dilewati, dan kalau kalah gelombangnya bisa diulang dari titik aman.
- Perbaikan: warna asteroid di Ekspedisi dan Jelajah Galaksi (hanya asteroid pertama yang mendapat warna yang benar).

## v2.98.0 (25 Desember 2026)

- **🏠 Menu Kembali ke pangkalan** di antariksa, bisa dibuka dari kemudi, geladak, atau robot (tombol di kanan atas, atau L). Pilihannya: mendarat di kapal Nusantara, Stasiun Utopia, Pangkalan Antariksa di Bumi, Kota Luna Raya (bila sudah punya izin), dan geladak Nusantara di Bumi.

## v2.97.0 (25 Desember 2026)

- **🤖 Autopilot kapal Nusantara** di Ekspedisi Bintang dan Jelajah Galaksi. Saat perjalanan: terbang ke tujuan, meluncur sendiri, menghindari planet dan asteroid, lalu berkeliling memindai planet kalau tidak ada tujuan. Saat perang: memilih sasaran, menembak, meluncurkan rudal, menyalakan perisai, dan menembakkan Meriam Inti Bumi. Tuas yang digerakkan pemain mengambil alih sebentar.
- **🚶 Turun dari kemudi**: berjalan di geladak Nusantara di antariksa, melihat ke segala arah (sampai tegak lurus ke atas), menonton pertempuran dari geladak, pandangan mata (🎥), dan layar polos tanpa tulisan (👁️). Autopilot memegang kapal selama itu.
- **🦾 Robot di antariksa**: ORION, VANGUARD, RAJAWALI, dan SATRIA bisa dikemudikan sendiri. Tembakan, enam rudal, pedang, perisai, jurus sinar, melesat, dan ubah wujud pesawat atau robot. Musuh ikut menembaki robot; zirah habis berarti robot pulang untuk diperbaiki 20 detik. Robot juga punya mode otomatis.
- Tombol papan ketik: O autopilot, J geladak atau kemudi, B robot, T ubah wujud, V pedang, H layar polos.

## v2.96.1 (25 Desember 2026)

- Perbaikan: Sabit Perak tidak muncul di langit Bulan kalau pemain sudah bertemu monster Kaleng di Bumi, karena keduanya memakai nama simpanan bentuk yang sama.

## v2.96.0 (25 Desember 2026)

- **Sabit Perak**, kapal induk bangsa Luna Raya (manusia yang sudah lama tinggal di Bulan bersama robot), kini melayang di langit utara Kota Luna Raya. Rancangannya mengikuti lembar desain Irpan: geladak bergaris merah dan emas, menara bertingkat, hanggar berlampu jingga, delapan turet, radar, dan tujuh pendorong biru. Kode lambung LR-01, lambang bulan sabit bersayap.
- Kapal terlihat dari pelabuhan, dari dalam kota, dan dari Dataran Candra. Saat Nox menyerang Luna Raya, turetnya ikut membidik dan menembak kapal induk Nox. Tembakan ini hanya hiasan; jalannya serangan dan hadiahnya tidak berubah.
- Ringan untuk HP: dari jauh dipakai bentuk ringkas, dan rincian kecil hanya digambar kalau pemain berada hampir di bawah kapal.

## v2.95.0 (25 Desember 2026)

- **Dataran Candra**: Bulan sekarang sekitar 7 kali lebih luas (± 1,6 km persegi). Tanah barunya menyambung langsung di timur Luna Raya tanpa layar muat. Kota, tempat berburu, dan hanggar tidak berubah.
- Sebelas tempat baru: Pos Jelajah, Taman Batu Seimbang, Kawah Raksasa Purnama (220 m), Laut Tenang Kedua, Jembatan Batu Palung Kelok, Bangkai Kapal Nox, Gua Lava Seribu Kristal, Teleskop Sunyi, Puncak Cahaya Abadi, Danau Es Abadi, dan Kubah Fajar. Tiap tempat punya papan pengetahuan.
- **LXR-01 Moon Explorer X**: mobil bulan 8 roda sesuai lembar desain Irpan. Railgun memecah kristal, lengan robot mengambil sampel, dan mobilnya melayang kalau lewat bibir kawah dengan kencang. Tombol LXR memanggil mobilnya. Ada juga versi Dukungan Koloni di Kubah Fajar.
- Petualangan peta bintang: 10 kepingan ditandai tiang cahaya emas. Setelah dirakit Nenek Sasi, rasi Perahu Nusantara menyala di langit Bulan.
- 24 kristal Bulan, Balap Kawah 13 gerbang, Kapsul Lompat antar tempat yang sudah ditemukan, tiga prestasi baru, dan perhentian maglev Pos Jelajah.

## v2.94.0 (25 Desember 2026)

- **Lima teman komputer**: Gilang (Pendekar), Tara (Tabib), Zidan (Pemanah), Keisha (Penyihir), dan Kinan (Ninja). Mereka dijalankan oleh game, berkeliling Kawasan Pilar Mas dan Kota Petualang, berlatih, berenang, dan saling menyapa.
- Bisa diajak jalan, disuruh menunggu, diminta mengantar ke misi atau ke tempat yang disebut, dan membantu melawan monster. Paling banyak dua yang ikut (satu di HP lemah). Mereka tidak mengambil XP, koin, atau barang, dan level serta senjatanya mengikuti level pemain.
- Bisa diajak ngobrol di chat: tombol nama di atas kotak chat memilih teman bicara, dengan kalimat cepat. Mereka paham misi, tempat, monster, senjata, job, pet, planet, cara bermain, kartu pengetahuan, hitungan, teka-teki, dan obrolan ringan. Obrolan ini hanya ada di layar pemain, tidak dikirim ke jaringan, dan tidak memakai layanan AI.
- Namanya nama biasa, tetapi mereka selalu jujur kalau ditanya. Kartu profilnya bertuliskan "teman komputer", dan mereka tidak dihitung sebagai pemain online.
- Aman untuk anak: tidak menanyakan data pribadi, mengingatkan kalau pemain menulis nomor telepon, alamat, atau sandi, dan mengarahkan ke orang dewasa atau layanan resmi untuk hal yang mengkhawatirkan.
- Saat bermain bersama, semua pemain melihat teman yang sama di tempat yang sama. Yang sedang diajak seorang pemain terlihat berjalan bersamanya.
- Bisa dimatikan di Pengaturan > Permainan > Teman komputer, atau di menu awal.

## v2.93.1 (25 Desember 2026)

- Tangga Desa Awang di Sarang Pawana pindah ke tanah lapang: dulu titik bawahnya di dalam panggung lepas landas sehingga pemain terbenam. Ujung atasnya kini punya tiang, palang, dan lubang tangga, dan tangga talinya beranak tangga rapat.
- Panggung Tiba bisa dipijak (pemain tidak terbenam sampai betis). Warga di tanah tidak lagi menyahut dari atas Pulau Awang.
- Layang dan Selam lebih tinggi dari pemain, Si Siput sedikit lebih tinggi. Sarang Si Rukun tidak menembus panggung, telurnya utuh dan lonjong.
- Batu Teleport Arga tidak lagi putih menyilaukan di mode Ultra, dan papan namanya memudar saat kamera terlalu dekat.

## v2.93.0 (25 Desember 2026)

- Bangsa baru **Arga**, penunggang naga yang tinggal di **Teluk Seribu Menara**, laguna berisi menara batu kapur. Panduan rancangannya di `docs/ras/arga.md`. Ilhamnya genre film petualangan suku alam penunggang naga, tetapi semua nama, rupa, dan ceritanya orisinal.
- Satu bangsa, dua suku: **Suku Pawana** terbang menunggang **Sembrani** (naga langit berbulu, ilham burung rangkong), **Suku Ranu** menyelam menunggang **Bahari** (naga laut bersirip, ilham pari manta). Badan kedua suku sama, tinggi ramping sekitar 2,9 m, berkulit hijau zamrud dan berekor naga. Yang membedakan hanya corak di kulit: Corak Angin dan Corak Riak.
- Bangsa Arga punya **planet sendiri**, seperti bangsa lain: planet laut **Arga** di tata bintang baru **Bintang Sembrani** (Peta Galaksi), ditemani Bulan Sarang. Datang lewat **🌌 Meja Rute** di Nusantara (butuh 🧭 Izin Jelajah), pulang diantar naga Si Mega.
- **Pulau Awang**: pulau batu melayang di langit teluk. Tiga pulau raksasa berisi **Desa Awang** Suku Pawana, satu di antaranya tepat di atas Kampung Ranu di pantai bawah, dengan tangga tali dan keranjang angkut. Ada akar gantung, pohon, dan air terjun yang memudar menjadi kabut. Desa Awang di dua pulau bisa dinaiki lewat tangga tali dari pantai, dijelajahi, dan warganya bisa disapa.
- Wajah warga Arga lebih ramah: kelopak mata atas dan bawah, alis utuh melengkung, bibir dengan sudut sedikit naik; bahu dan tulang selangka menyatu. Kepala Sembrani kini satu bentuk dengan moncong, lubang hidung terukir, sendi sayap membulat, dan sayapnya terlipat rapi di sisi punggung.
- Rupa bangsa Arga dipertajam: kulit **hijau zamrud**, **ekor naga bersisik**, wajah dan badan lebih halus, sanggul anyaman, warga laki-laki berselempang manik. **Sembrani** kini berleher panjang, berkaki empat, bersayap lebih besar, dan berduri bulu. **Si Rukun** kini anak naga berkaki empat dengan mahkota kecil, sirip pipi, sayap berbulu, dan ekor bersirip. **Bahari** berkepala naga bermoncong, bergigi, bersirip punggung, dan badannya melengkung.
- Rumah rotan dan rumah panggung beratap ijuk berlapis dengan rumbai. Desa diisi jemuran kain, tungku batu, keranjang, dan kayu bakar. Teluk diringankan untuk HP.
- Cerita **Senandung Pasang Angin** dalam 9 langkah dengan Layang, Ratu Kemuning, Paman Garang, Selam, Ki Sangga Riak, dan Mbah Gending, termasuk Balap Gerbang Angin menunggang Sembrani, Selancar Bahari, memadamkan Kabut Jelaga, dan Lagu Penetas. Di akhir cerita, Telur Senandung menetas menjadi **Si Rukun**.
- Sepuluh pulau dengan jembatan tali, rumah rotan Pawana, rumah panggung Ranu, air terjun, sarang naga di tebing, naga yang terbang dan berenang di laguna, fakta tentang rangkong, pari manta, bom ikan, kabut asap, dan batu apung. Prestasi baru Sahabat Teluk Seribu Menara.

- Setelah cerita Arga tamat, terbuka **delapan misi sampingan** yang bisa diulang: Rawat Si Rukun, Balap Gerbang Angin Mingguan, Lomba Selam Taman Lamun, Tanam Lembah Jelaga, Tanam Karang Gua Biru, Buku Naga, Antar Pelana, dan Si Siput Terbang. Lembah Jelaga dan Gua Biru benar-benar berubah hijau dan berwarna seiring pemain menanam.
- **Si Rukun** menjadi peliharaan pemain. Ia tumbuh kalau diberi makan dan diajari siulan, membantu bertarung, dan setelah dewasa bisa dinaiki. Di Teluk Seribu Menara ia bisa terbang dan berenang.
- Halaman Petualangan punya bagian **Kisah tambahan** untuk Arga, lengkap dengan daftar misi dan halaman Buku Naga. **Layang** bisa diajak jalan setelah cerita tamat. Tiga prestasi baru.

## v2.92.1 (25 Desember 2026)

- Masuk ke Karang Gema lebih mudah: di dekat Pelampung Segara muncul tombol **🤿 Selam**, baik saat masih di perahu maupun saat berenang. Dari perahu, pemain otomatis turun dan perahunya menunggu di pelampung.
- Jangkauan tombol Menyelam di pelampung diperlebar dari 7 menjadi 10 meter.

## v2.92.0 (25 Desember 2026)

Setiap bangsa Dua Belas Nada sekarang punya **wilayah luas** di luar kotanya, kira-kira seluas Kawasan Pilar Mas, dengan misi panjang 11 langkah.

- Masuk lewat **gapura baru** di dekat Batu Teleport tiap kota bangsa. Kembali lewat Gapura Pulang, atau naik kendaraan ke Nusantara. Kemajuan misi tersimpan, termasuk benda yang sudah ditemukan.
- Dua belas wilayah: Lembah Gema (Laras, Saturnus), Padang Merah (Abrit, Mars), Kepulauan Angin (Alayang, Venus), Dataran Senja (Tambra, Merkurius), Padang Cerealia (Krikil, Ceres), Samudra Jingga (Gemuruh, Jupiter), Samudra Senyap (Pendar, Europa), Pesisir Kraken (Laras Jingga, Titan), Kepulauan Dua Musim (Intara, Uranus), Laut Jungkir Balik (Tirta, Triton), Padang Hati (Halimun, Pluto), dan Ladang Senandung (Nox, Proxima b).
- Tiap wilayah punya tujuh distrik bernama, jalan dengan lampu khas bangsanya, warga baru dan tokoh lama, tiga pencarian benda yang tersebar ke seluruh peta, fakta sains, lagu, peta kecil, dan prestasi Penjelajah sendiri. Bangunan dan warnanya memakai gaya kota bangsa itu.
- Ceritanya menyambung cerita kota masing-masing, misalnya Kobar akhirnya mencari laut purba Mars, dan Uyah di Ceres menerima hadiah pertamanya. Tidak ada yang bisa kalah.
- Panah emas menunjukkan jalan ke langkah berikutnya, juga ke benda terdekat yang belum ditemukan.

## v2.91.0 (25 Desember 2026)

- Bangsa baru **Segara**, manusia ikan yang tinggal di **Karang Gema**, kota terumbu di bawah laut Pantai Pilar Mas. Panduan rancangannya di `docs/ras/segara.md`.
- Ceritanya dimulai dari **kerang terompet** di dekat menara Kang Samudra. Pintu masuknya **Pelampung Segara** di selatan teluk: naik perahu Mang Dadan atau berenang ke sana, lalu tekan Menyelam. Tidak butuh Izin Angkasa.
- Tujuh langkah cerita dengan Tiup, Prabu Arung, Senapati Cucut, Nini Malih, dan Ratu Lirih, ditambah empat kegiatan: Balap Arus menunggang Kuda Segara, mencari Nini Malih yang menyamar, Nyanyian Gema, dan mengurai Jaring Hantu, lalu pesta penutup.
- Kota makin terang dan ikan makin banyak seiring cerita. Fakta laut di percakapan (kecepatan suara di air, suara terumbu, gurita peniru, kuda laut, jaring hantu, dan lainnya).
- Prestasi baru Sahabat Segara. Hitungan dua belas nada tidak berubah.

## v2.90.2 (25 Desember 2026)

- Ada aplikasi Android sendiri (`pilar-mas.apk`, 0,4 MB) untuk HP yang ikon dari Chrome-nya tidak mau terbuka. Isinya game yang sama, layar penuh, dan ikut diperbarui sendiri.
- Progres di aplikasi ini terpisah dari Chrome, jadi pemain diminta masuk dengan akunnya.

## v2.90.1 (25 Desember 2026)

- Tombol Pasang di HP tidak lagi diam saja. Setelah ditekan selalu muncul keterangan: jendela Instal sedang dibuka, sedang dipasang, atau cara lain kalau jendelanya tidak muncul.
- Di Android selalu ada tombol "Buka di Chrome", karena browser bawaan aplikasi lain sering tidak bisa memasang game.
- Dari versi Claude, tombol Pasang menampilkan link web game yang harus dibuka.

## v2.90.0 (25 Desember 2026)

- Game bisa dipasang sebagai aplikasi di HP dan komputer. Tekan "Pasang" di menu awal, atau Menu > Pengaturan > Pasang aplikasi. Setelah itu tinggal klik ikon Pilar Mas.
- Di Android, Chrome, dan Edge pemasangan langsung dari tombolnya. Di iPhone, Mac, dan browser lain muncul langkah-langkah yang sesuai.
- Aplikasi di HP terbuka layar penuh dan mendatar. Setelah pernah dibuka sekali, game tetap bisa dibuka saat internet mati (bermain bareng dan akun tetap perlu internet).
- Pembaruan tetap otomatis dan progres tidak berubah. Di iPhone dan Safari, aplikasi punya tempat simpan sendiri, jadi pemain diingatkan memakai akun supaya progresnya ikut.

## v2.89.0 (25 Desember 2026)

- Program Astronot dan Ekspedisi Bintang Bab 1 sampai 3 sekarang bagian dari cerita utama, di Bab 9 dan 10 (Level 41 sampai 51), lengkap dengan panah penunjuk jalan.
- Syarat ke Bulan disebutkan di cerita utama. Pemain yang sudah melewati Level 40-an tanpa menamatkan Ekspedisi Bab 3 diberi tahu sekali, dan diingatkan lagi sebelum ke Bulan.
- Cerita Kaum Nox di Bulan menyambung dengan Ekspedisi Bintang. Yang ditemui di Level 100 adalah rombongan terakhir yang dipimpin Ratu Nox, bukan musuh baru.
- Nomor langkah cerita tidak berubah. Yang sudah lulus latihan atau menamatkan Ekspedisi langsung lewat, dan progres lama tetap aman.

## v2.88.0 (25 Desember 2026)

- Letak monster di kawasan disusun ulang: makin jauh dari titik mulai, makin kuat. Monster dan boss kuat tidak lagi berada di dekat Titik Awal.
- Halaman selatan dekat Titik Awal sekarang menjadi Padang Pemula, berisi monster Level 1 sampai 7. Yang paling lemah berada di depan.
- Rawa Oli pindah ke utara kolam renang, Bukit Asap ke lapangan parkir, dan Benteng Asap (Kaisar Asap, Level 28) ke taman utara, bagian terdalam kawasan.
- Naga Limbah (Level 22) keluar dari Kota Petualang ke lapangan parkir. Penggantinya di kota adalah Ratu Plastik (Level 15).
- Jalan kaki antar tujuan misi Bab 1 sampai 6 menjadi sekitar sepertiga lebih pendek. Urutan misi dan progres pemain tidak berubah.
- Papan "Makin ke dalam, makin kuat" di Titik Awal dan di Kota Petualang menunjukkan urutan tempat dan levelnya. Peta kecil ikut diperbarui.

## v2.87.1 (25 Desember 2026)

- Cincin emas dari jurus Pusaran VANGUARD tidak lagi tertinggal di langit setelah serangan selesai.
- Bola api, cincin ledakan, dan bekas hangus juga tidak lagi membeku kalau robot kapal induk menembak saat tidak ada serangan.

## v2.87.0 (25 Desember 2026)

- Kapal induk Nusantara punya gudang pesawat di dalam lambungnya. Badan robot SATRIA sekarang disimpan di sana, bukan lagi berdiri di geladak.
- Saat kapal berangkat ke luar angkasa, semua robot dan pesawat jaga turun ke gudang dengan lift, lalu pintu geladak menutup rapat. Adegannya menjadi pembuka film keberangkatan. Setelah kapal pulang, semuanya naik lagi ke geladak.
- Saat SATRIA berubah wujud di dekat kapal, palka geladak terbuka. Badan robot dan bagian Benteng Samudra keluar dari gudang.
- Pemain bisa masuk ke gudang lewat lift di geladak, melihat pesawat dari dekat, dan naik langsung dari sana.
- Meja Kendali Lift di gudang bisa menyimpan atau mengeluarkan semua pesawat kapan saja. Robot yang tersimpan bisa dipanggil dari kotak parkirnya.
- Kalau armada Nox menyerang, semua lift naik sendiri supaya robot tetap ikut melawan.

## v2.86.0 (25 Desember 2026)

- Awak kapal induk bereaksi saat armada Nox menyerang. Begitu alarm berbunyi mereka melihat ke langit, lalu berlari ke pos masing-masing.
- Lima penembak berlindung dan menembak pesawat Nox, tiga regu membawa peluru dari peti ke meriam besar, tiga petugas memadamkan api di geladak, seorang medis menolong awak yang terluka, dan yang lain memberi aba-aba atau berlindung.
- Awak menunduk saat tembakan mengenai tempat di dekatnya, bersorak saat menang, lalu berlari kembali ke pekerjaan semula.
- Laksamana Bahari dan Letnan Arunika menunjuk musuh. Awak ruang kendali bekerja lebih sibuk, dan awak pelabuhan bersiaga.
- Tembakan awak hanya hiasan, jadi tingkat kesulitan pertempuran tidak berubah.
- Lambung belakang kapal sekarang tertutup rapat. Sebelumnya ada celah di belakang landasan sehingga laut terlihat menembus kapal. Di sana ada geladak buritan dengan pagar, tiang tambat, dan gulungan tali.
- Corong mesin punya dinding dalam dan bibir tebal, jadi cincinnya tidak lagi melayang. Sayap belakang tidak lagi putih silau.
- Cat merah di bawah garis air tidak lagi berubah menjadi emas.
- Di mode Ringan, penyangga robot SATRIA tidak lagi putih polos. Sebabnya ada di pembuat bentuk ringan, jadi model lain yang bisa terkena juga ikut diperbaiki.

## v2.85.0 (25 Desember 2026)

- Tiap robot di kapal induk sekarang punya senjata, jurus, kelebihan, dan efek sendiri. Tombolnya juga memakai nama jurus robot itu:
  - ORION RAVEN X (penembak tepat): sinar sapuan yang bisa digerakkan, Bilah Gagak yang memburu musuh lalu kembali, dan gelembung energi.
  - VANGUARD X9 (penghancur area): bola plasma yang meledak, pusaran yang menarik musuh ke tengah, hujan tombak cahaya, dan perisai yang memantulkan tembakan. Zirahnya paling tebal.
  - RAJAWALI X3 (pemburu tercepat): senapan rentet dengan selongsong yang berjatuhan, satu tembakan runduk yang menembus, kawanan rudal berpilin, dan Bayangan yang membuat tembakan musuh meleset.
  - SATRIA S4 (penggempur berat): tembakan tiga ketukan, bazoka dengan semburan balik, roket pundak, dan perisai baja. Benteng Samudra memakai dua meriam bergantian, meriam mega, dan 16 rudal.
- Tembakan keluar tepat dari moncong. Robot mengangkat lengan dulu, larasnya menunjuk ke sasaran, dan senapannya tersentak. Meriam Benteng ikut membidik, dan hidung pesawat mengarah ke sasaran.
- VANGUARD dan pesawat inti SATRIA mendapat laras di badannya, karena sebelumnya tembakannya keluar dari udara kosong.
- Robot bisa bergeser ke samping sambil tetap menghadap sasaran, tanpa kamera ikut berputar.
- Skuadron yang menjaga kapal memakai jurus khasnya masing-masing.

## v2.84.0 (25 Desember 2026)

- Awal permainan lebih mudah. Pemain baru mulai di Kota Petualang, sekitar 13 m dari Kapten Raka (sebelumnya 272 m). Hanya ada satu jendela pembuka yang pendek, dan percakapan Kapten Raka diringkas.
- Hadiah harian pemain baru muncul setelah kemenangan pertama, dengan sapaan yang sesuai.
- Enam kegiatan baru di misi utama: pilah sampah, tanam pohon, tolong hewan, lomba lari, ingat urutan kristal, dan antar paket. Semuanya punya cerita dan ucapan penutup.
- 31 langkah "Capai Level" diganti kegiatan itu. XP-nya mengantar pemain ke level yang dituju, jadi tidak perlu berburu berulang-ulang. Progres pemain lama tetap di langkah yang sama.
- Kalau level belum cukup untuk boss atau perlengkapan, panah menunjuk tempat berlatih yang cocok.
- Tombol di HP mendatar menjadi 44 sampai 60 px dengan tulisan paling kecil 11 px, dan tombol jawaban percakapan 44 px.

## v2.83.0 (25 Desember 2026)

- Musuh di serangan rutin Bulan dan kapal induk sekarang beragam. Delapan jenis baru, masing-masing dengan bentuk, warna cahaya, dan cara menyerang sendiri:
  - Pemburu (hijau): menyerbu zig-zag, menembak beruntun, lalu berguling pergi.
  - Pembom (jingga): melintas di atas perisai sambil menjatuhkan bom plasma.
  - Kawanan duri (merah): berputar bersama lalu menukik dan meledakkan diri.
  - Pelindung (biru): memberi gelembung pelindung ke kawannya, jadi perlu dihancurkan lebih dulu.
  - Tombak cahaya (ungu): mengisi tenaga di kejauhan lalu menembakkan sinar panjang.
  - Naga Kabut: naga raksasa beruas yang meliuk mengelilingi medan dan menyembur bola api.
  - Mortir berkaki (emas, hanya di Bulan): menembak melengkung melewati perisai. Lingkaran merah menandai tempat jatuhnya.
  - Cacing penggali (hanya di Bulan): datang dari bawah tanah lalu melompat keluar.
- Susunan musuh berganti tiap jam, sama untuk semua pemain. Bulan punya tiga ragam untuk tiap gelombang, kapal induk punya empat ragam serangan. Raksasa terakhir di Bulan bergantian: Naganox, Kepiting, atau Naga Kabut.
- Efek baru: pusaran tempat musuh muncul, lidah api mesin, gelembung pelindung, bangkai yang jatuh berputar dan berasap, dan naga yang runtuh ruas demi ruas.
- Di kapal induk, pertahanan otomatis tidak lagi menghabiskan musuh sebelum pemain sempat ikut menembak. Nilai tiap jenis musuh berbeda.
- Perbaikan: badan kapal induk Nox dan sarang alien dulu tergambar terbalik (bagian dalamnya yang terlihat).

## v2.82.0 (25 Desember 2026)

- Awak kapal induk dibuat ulang: 17 orang di geladak, 5 di ruang kendali, dan 11 di pelabuhan. Mereka memakai rompi warna sesuai tugas, helm, kacamata, dan radio, lalu bekerja, mengobrol, berjalan, menoleh, dan memberi hormat saat pemain mendekat.
- Laksamana Bahari, Letnan Arunika, dan Sersan Damar memakai seragam baru yang rinci.
- Logam lambung dan geladak lebih tajam: sambungan pelat, paku, goresan, dan tepi garis cat tetap jelas dari dekat.
- Menara kapal punya jendela berbingkai, pintu baja, tangga, pelampung, kipas, dan pipa. Jet tempur, penarik pesawat, dan gerobak rudal dibuat ulang, ditambah truk pemadam, peti, dan pos pemadam.
- Nama NUSANTARA dan nomor 01 terpasang di lambung dan menara.
- Awak dan nama kapal tetap terbaca pada malam hari.
- Awak yang jauh memakai bentuk hemat supaya HP lemah tetap kuat.

## v2.81.0 (25 Desember 2026)

- Perubahan wujud empat robot kapal induk dibuat ulang. Tidak ada bagian yang membesar atau mengecil lagi.
- ORION, VANGUARD, dan RAJAWALI berubah lewat engsel: kaki turun dari perut pesawat, badan tegak, hidung melipat ke punggung, dan sayap menempel ke punggung robot.
- SATRIA berubah lewat penggabungan: pesawat inti melipat jadi balok, lalu badan bawah dan badan atas robot terbang mendekat dan mengunci. Kedua badan itu menunggu di penyangga baru di geladak kapal. Modul Benteng Samudra datang satu per satu dan menempel, sedangkan robotnya tetap sebesar semula.
- Pesawat inti SATRIA sekarang lebih kecil (sekitar 10 m) supaya muat di dalam badan robotnya.
- Bahan baru untuk keempat robot: sambungan pelat, paku, noda pemakaian, pantulan langit, dan kaca kokpit yang memantul. Garis tepi hitam dihapus. Ada tutup servis berbaut, kisi panas, pendorong kecil, dan torak hidrolik di lutut dan siku.
- Kamera mundur saat berubah wujud supaya semua bagian kelihatan.

## v2.80.0 (25 Desember 2026)

- Semua rumah planet tersambung menjadi satu cerita dua belas bab. Setiap bab dibuka dengan surat dari teman di planet sebelumnya. Kemajuan lama ikut terhitung.
- Bab 1 yang baru, "Konser yang Hilang", dimulai di Taman Dua Belas Nada di samping Panggung Hiburan.
- Taman Dua Belas Nada: dua belas gong muncul satu per satu saat nada tiap dunia pulang, dan bisa dipukul. Setelah lengkap, pemain bisa mengadakan Festival Dua Belas Nada.
- Enam teman seperjalanan (Kobar, Kapas, Ting, Lindu, Sira, Upi) berjalan bersama pemain di semua dunia dan berkomentar di setiap tempat baru.
- Halaman baru: Menu > Petualangan (Bab dan Teman jalan). Meja Rute menampilkan tujuan bab yang sedang berjalan.
- Perbaikan: tombol terbang ke Bandar Kraken (Titan) di Meja Rute tidak muncul karena namanya bentrok dengan Medan Titan.

## v2.79.0 (25 Desember 2026)

Rumah planet terakhir dan bab penutup: Rumah Lama (bangsa Nox, Proxima b). Sekarang semua bangsa punya planet tempat tinggal.

- Rumah Lama: kota sunyi yang tertutup rongsokan. Cerita asal mula HAMPA, Zizi yang pulang, Bibi Rongsok, dan Nada, anak yang tetap bersenandung. Kegiatan: memilah sampah, lima Gema Senandung, bersenandung dengan jeda, dan mengejar suara yang hilang.
- Lagu terakhir Dua Belas Nada menunggu nada dari sembilan planet lain. Utusan sebelas bangsa datang, HAMPA berubah menjadi Penjaga Jeda, dan kota tumbuh menjadi Taman Baru.
- Proxima b bisa didarati dari sektor Proxima Centauri di Jelajah Galaksi, dan muncul di papan Gerbang Bintang.
- Judul tempat tidak lagi muncul di tengah kegiatan.

## v2.78.0 (25 Desember 2026)

Dua rumah planet baru: Arus Balik (bangsa Tirta, Triton di Neptunus) dan Kampung Hati (bangsa Halimun, Pluto). Ceritanya saling menyambung.

- Arus Balik: kota kerang di laut bawah es Triton, tempat semua hal dilakukan terbalik. Cerita Ibu Palung yang merasa bangsanya kehilangan saudara. Kegiatan: membaca Sandi Balik, berenang naik dengan ekor pinjaman, lima Kerang Kenangan, dan memanen mutiara.
- Kampung Hati: kampung salju dengan satu kursi yang selalu kosong. Cerita Eyang Salju, Upi, dan Mbok Karon yang melambai ke Charon tiap malam. Kegiatan: perang bola salju, lima Lampu Nama, mengingat kedip lampu, dan meluncur dengan kereta salju.
- Neptunus, Triton, dan Pluto ditambahkan ke Jelajah Galaksi. Jalan masuknya sama dengan kota planet lain.

## v2.77.0 (25 Desember 2026)

Dua rumah planet baru: Bandar Kraken (Laras Jingga, Titan) dan Taman Dua Musim (bangsa Intara, Uranus).

- Bandar Kraken: kampung perahu di tepi danau metana Titan. Cerita Kapten Jingga dan Empu Wilaras yang berselisih soal cara bermain musik. Kegiatan: berlayar, terbang memakai sayap kain sampai Saturnus terlihat, mencabut lima Papan Salah, dan menabuh tong.
- Taman Dua Musim: taman terapung yang separuhnya siang dan separuhnya malam. Cerita Wening dan Wengi, sahabat pena yang belum pernah bertemu. Kegiatan: berlari menunggang Rintik, mencari pasangan kuncup, lima surat tersesat, dan menangkap hujan intan.
- Titan dan Uranus ditambahkan ke Jelajah Galaksi. Jalan masuknya sama dengan kota planet lain.
- Kapten Jingga dan para pelaut Titan di Arunala dan Kota Utopia sekarang berkulit gelap, sama seperti di kampungnya.

## v2.76.0 (25 Desember 2026)

Dua rumah planet baru: Balai Guntur (bangsa Gemuruh, Jupiter) dan Kampung Pendar (bangsa Pendar, Europa).

- Balai Guntur: lima pelataran kayu yang digantung balon di atas awan Jupiter, dengan Bedug Guntur dan Bintik Merah Raksasa. Cerita bersama Lindu, Ageng Bedug, dan Pak Guruh. Kegiatan: menunggang paus awan, menolong anak paus di pusaran, mencari lima Kain Bisu, dan menabuh bedug.
- Kampung Pendar: kampung bercahaya di laut bawah es Europa. Penghuninya bicara dengan warna. Cerita bersama Kelip, Eyang Lentera, dan Redup. Kegiatan: bahasa cahaya, berenang mengikuti ikan pita, menyalakan lima Karang Lampu, dan gelembung warna.
- Europa ditambahkan ke Jelajah Galaksi. Jalan masuk kedua tempat sama dengan kota planet lain.

## v2.75.0 (24 Desember 2026)

Dua rumah planet baru: Karavan Senja (bangsa Tambra, Merkurius) dan Pasar Garam (bangsa Krikil, Ceres).

- Merkurius dan Ceres sekarang ada di Jelajah Galaksi. Jalan masuknya sama dengan kota planet lain.
- Karavan Senja: enam mesin berkaki yang berjalan di garis senja. Cerita "Matahari Terbit" bersama Ting, Mpu Baja, dan Nini Arang. Kegiatan: tambang es, tempa berirama, dan kereta luncur di depan matahari terbit.
- Pasar Garam: pasar di dasar kawah Occator dengan Timbangan Besar. Cerita "Nada yang Terjual" bersama Cek, Cok, Bos Kerakal, dan Uyah. Kegiatan: petak umpet, gerobak garam, sandi cahaya, dan rantai tukar-menukar.
- Penunjuk jalan di kedua kota memutari bangunan dan benda besar.
- Fakta dan cerita diberi tanda terpisah.

## v2.74.0 (24 Desember 2026)

Pelabuhan Nusantara, Gerbang Bintang raksasa, dan video perjalanan kapal induk.

- Pelabuhan baru di utara Pantai Pilar Mas: dermaga beton, derek, gudang, menara pengawas, peti kemas, dan papan waktu. Nusantara bersandar di sana, kecuali saat patroli (dua kali tiap jam, 4 menit), diserang, atau dikemudikan pemain.
- Naik ke kapal cukup jalan kaki lewat jembatan. Jembatan ditarik sendiri sebelum kapal lepas landas. Sersan Damar berdiri di kaki jembatan.
- Gerbang Bintang tidak lagi untuk orang. Sekarang bentuknya cincin raksasa di atas laut yang dimasuki kapal induk. Tujuan dipilih di Meja Rute di geladak, lewat Laksamana Bahari, atau tombol ANTARIKSA di Pusat Kendali.
- Video tiap keberangkatan: lepas landas, terbang ke gerbang, lorong bintang, lalu tiba di planet. Ada video pendek saat pulang dan saat kapal diterbangkan dari pelabuhan. Semuanya bisa dilewati.
- Kapten yang mendarat dekat pelabuhan akan bersandar otomatis. Menembus gerbang sambil mengemudi membuka daftar rute.

## v2.73.0 (24 Desember 2026)

Kota Layang, rumah bangsa Alayang di Venus: enam pulau terapung di atas lautan awan.

- Planet Venus sekarang ada di Jelajah Galaksi. Jalan masuknya sama dengan kota planet lain: Izin Jelajah, lalu Gerbang Bintang di Nusantara atau MENDARAT di Venus.
- Alun-alun dengan Menara Seruling dan Ibu Balon, Taman Awan, Kampung Kelopak, Menara Petir, Tebing Janji, dan Dermaga Balon, dihubungkan jembatan tali.
- Cerita tujuh langkah "Angin yang Kehilangan Lagu" bersama Kapas, Puan Semilir, Ki Kilat, dan Nini Kelopak. Kota terasa naik setiap kali satu Tali Sunyi dilepas.
- Tiga kegiatan: menangkap petir dengan jaring, terbang mengejar Layangan Badai, dan melepaskan lima Tali Sunyi. Penutupnya Lompat Janji.
- Fakta Venus dan cerita diberi tanda terpisah.

## v2.72.0 (24 Desember 2026)

Izin Angkasa: satu jalan yang rapi ke dunia atas. Bulan, Mars, Saturnus, dan Utopia sekarang hanya bisa dicapai dengan kapal induk Nusantara.

- Lima izin bertahap: Kartu Awak (Lv 20), Lencana Astronot (Lv 40 dan Program Astronot), Izin Jelajah (Lv 60 dan Bab 3 Ekspedisi Bintang), Izin Bulan (Lv 100), lalu Pilot RAKSA (misi Simulasi) untuk Medan Titan.
- Gerbang Bintang di geladak: satu papan berisi semua tujuan, lengkap dengan syarat yang kurang. Papan yang sama dibuka Laksamana Bahari dan tombol ANTARIKSA di Pusat Kendali.
- Jendela baru Izin Angkasa di Menu, dengan tombol "Tunjukkan jalan" yang mengarahkan panah emas ke syarat berikutnya.
- Dunia yang belum pernah dikunjungi didatangi dengan terbang, yang sudah pernah bisa langsung didarati dari Gerbang Bintang.
- Tombol MENDARAT di dekat planet sekarang besar, berada di tengah bawah, dan tetap muncul saat ada tugas berjalan. Dulu tombol itu hilang selama tugas berjalan. Label planet juga menyebut nama kotanya.
- Tugas acak di antariksa, seperti kristal hanyut, bisa dilewati lewat ☰ Misi.
- Batu Teleport hanya menghubungkan tempat di Bumi. Semua jalan pulang dari antariksa tiba di geladak Nusantara.
- Roket PILAR MAS 1 khusus latihan mengitari Bumi. Perjalanan ke Bulan berangkat dari Nusantara.
- Datang ke tempat teman di antariksa atau di kapal juga memeriksa izin.
- Pemain yang sudah pernah mengunjungi suatu dunia tetap boleh kembali ke sana.
- Enam pengumuman "BARU" tentang kapal dan antariksa diganti satu penjelasan.

## v2.71.0 (24 Desember 2026)

Gua Pelita, rumah bangsa Abrit di Mars: kota kebun di dalam lorong lava raksasa.

- Jalan masuk: kapal induk Nusantara, Laksamana Bahari, Jelajah Galaksi, lalu MENDARAT di Mars. Setelah berkunjung, Batu Teleport Gua Pelita terbuka.
- Telaga di bawah lubang langit, Menara Rambat dengan kebun melingkar, sungai dan jembatan, rumah kubah bertingkat, pasar, dan ribuan pelita.
- Cerita tujuh langkah "Air yang Berhenti Bernyanyi" bersama Pak Selo, Nyi Rantan, Bu Lumut, dan Kobar. Fakta Mars dan cerita diberi tanda terpisah.
- Tiga kegiatan: berkebun tomat, menyalakan delapan pelita di Lorong Gelap, dan balap Kereta Pasir menembus badai debu. Penutupnya Malam Sejuta Pelita.
- Kerangka rumah planet baru (`RMK`) supaya planet berikutnya lebih cepat dibangun.
- Duta di Kota Utopia memakai nama sendiri, tidak lagi sama dengan tokoh planet.

## v2.70.0 (24 Desember 2026)

Kota Utopia: Stasiun Utopia sekarang bisa dimasuki. Di dalamnya ada kota besar tempat delapan belas bangsa hidup bertetangga.

- Jalan masuk: SANDAR di Utopia pada Jelajah Galaksi, lalu pilih "Masuk Kota Utopia". Setelah menyentuh Batu Teleport di dermaga kota, kota bisa didatangi langsung dari Batu Teleport lain.
- Menara Harmoni setinggi 80 m, kolam dengan enam jembatan, taman, dua jalan lingkar, pencakar langit, mobil terbang, dan langit nebula di balik kubah stasiun.
- 18 Rumah Bangsa dengan bentuk khas masing-masing, dan duta yang bisa diajak bicara. Cerita dan fakta diberi tanda terpisah.
- 14 model bangsa baru (e_model_ras.js) yang juga dipakai sebagai warga yang berjalan dan mengobrol di kota.
- Paspor Utopia: 18 cap dengan hadiah. Dua belas batu nada: injak semuanya.
- Enam gedung: Pasar Semesta, Balai Dewan Bangsa, Akademi Bintang (kuis), Panggung Harmoni (gamelan), Museum Jejak Bangsa, dan Wisma Rasi.
- Memuat ulang halaman di dalam kota tidak mengembalikan pemain ke titik awal.

## v2.69.0 (24 Desember 2026)

Arunala, rumah bangsa elf Laras di cincin Saturnus. Ini rumah pertama dari rangkaian cerita antar planet "Dua Belas Nada".

- Kota kristal di bulan kecil di celah cincin: Pohon Nada, 12 menara es, rumah kuncup, jembatan, dan langit dengan Saturnus serta cincinnya.
- 16 warga elf Laras dengan badan baru (telinga panjang, ikat kepala, jubah bermotif cincin) dan satu tamu dari Titan.
- Cerita "Nada yang Hilang" dengan tujuh langkah, terbuka untuk semua level dan dipandu panah emas.
- Empat kegiatan: menyetel lima pilar kristal, memanah balok es, meluncur di antara cincin, dan tontonan Malam Orkestra. Tidak ada yang bisa kalah.
- Musik gamelan pelog dimainkan langsung oleh game. Nada keenam (nem) diam sampai cerita selesai.
- Jalan masuk: Perahu Cincin dari pengumuman versi baru, tombol MENDARAT DI ARUNALA di dekat Saturnus pada Jelajah Galaksi, atau Batu Teleport setelah pernah datang.
- Fakta Saturnus dan Voyager selalu diberi label terpisah dari cerita khayalan.

## v2.68.0 (24 Desember 2026)

Jelajah Galaksi: Nusantara bebas menjelajah antariksa, dan Stasiun Utopia menjadi rumah semua bangsa yang berdamai.

- Tujuh sistem bintang: Nebula Nirwana (Stasiun Utopia), Tata Surya, Bintang Lazuardi (bangsa Lumora), Bintang Kencana (bangsa Kroma), Bintang Bayu (bangsa Sayapura), Proxima Centauri, dan Noxara (Nox Fajar, terbuka setelah Ekspedisi Bintang selesai).
- Stasiun Utopia: poros putih-emas setinggi 3 km, dua cincin hunian yang berputar, cincin dermaga dengan enam lengan, kubah Taman Surga, menara cahaya, dan pesawat ulang-alik yang lalu-lalang. Tekan SANDAR untuk masuk dermaga.
- Di Utopia: isi semua persediaan gratis (lambung, rudal, Sel Bintang, Meriam Inti), Pasar Utopia dengan lima peningkatan kapal, Dewan Perdamaian, dan Peta Galaksi untuk melompat ke sistem lain.
- Empat bangsa baru yang bisa diajak berdamai: Lumora (makhluk cahaya dari planet lautan), Kroma (makhluk kristal), Sayapura (bangsa bersayap dari kota awan), dan Nox Fajar. Setelah misi utamanya selesai, kapal induk mereka berangkat dan bersandar di Utopia. Kalau semua sudah bergabung, Utopia mengadakan Pesta Perdamaian dan pemain mendapat gelar Duta Utopia.
- 13 tantangan: melindungi Kota Mutiara, Kapal Perompak, Pangkalan Bajak Hampa, lomba gerbang angin dan cincin Saturnus, badai ion dan badai bintang, kristal es, sisa armada Nox, dan latihan di Utopia. Ada juga sergapan Bajak Hampa dan kristal hanyut saat menjelajah.
- Musuh baru Bajak Hampa: Pemburu Bajak, Kapal Perompak, dan Pangkalan Bajak di asteroid berongga.
- Planet bisa dipindai: dekati planet sampai pemindai bekerja sendiri, lalu Dr. Lintang menceritakan faktanya. Planet baru: Swarga, Lumora, Kromaris, Sayapura, dan bulan-bulan es.
- Navigasi (🧭 atau N) untuk memilih tujuan dan MELUNCUR (⏩ atau M) untuk terbang cepat saat tidak ada musuh. Sel Bintang dipakai untuk tiap lompatan; kalau habis ada panggilan darurat ke Utopia.
- Masuk lewat Laksamana Bahari (pilihan Jelajah Galaksi) atau tombol ANTARIKSA di Pusat Kendali. Kemajuan Ekspedisi Bintang tidak berubah.

## v2.67.0 (24 Desember 2026)

Skuadron robot ikut melawan serangan Nox di kapal induk Nusantara.

- Saat armada Nox mendekat, ORION, VANGUARD, RAJAWALI, dan SATRIA lepas landas sendiri dari geladak, satu per satu.
- Mereka memilih musuh masing-masing, menyerang sambil lewat sebagai pesawat, lalu berubah jadi robot untuk mengitari musuh, menembak, meluncurkan rudal, menembakkan meriam sinar, dan menebas. SATRIA berubah menjadi Benteng Samudra untuk melawan kapal induk Nox.
- Mereka tetap mengikuti kapal yang sedang dikemudikan, dan setelah serangan selesai pulang lalu parkir di tempatnya.
- Mau ikut terbang saat perang? Datangi kotak parkir yang kosong dan tekan PANGGIL. Robotnya mendarat dan menunggu dinaiki.
- Pesawat Nox datang lebih banyak selama skuadron bertempur. Tembakan robot jaga tidak mengambil skor pemain.

## v2.66.0 (24 Desember 2026)

Portal pulang dan skuadron robot pesawat di Ekspedisi Bintang.

- Portal Bintang: tombol 🌀 Pulang (atau tombol P, atau menu Misi) membuka portal di depan kapal. Terbang masuk ke portal untuk pulang ke geladak Nusantara. Portal tertutup lagi setelah 46 detik atau jika tombolnya ditekan lagi.
- Kemajuan bab disimpan saat pulang lewat portal. Laksamana Bahari menawarkan "Lanjutkan Bab" supaya ekspedisi bisa diteruskan dari titik terakhir.
- Skuadron robot pesawat: saat Nox menyerang, ORION, VANGUARD, RAJAWALI, dan SATRIA lepas landas sendiri dari geladak, menyerang dalam wujud pesawat, berubah menjadi robot di dekat kapal besar atau menara, menembakkan laser dan rudal, lalu mendarat lagi setelah musuh habis.
- Kawan tampil sebagai titik hijau di radar dengan nama di layar.

## v2.65.0 (24 Desember 2026)

Ekspedisi Bintang: kapal induk Nusantara terbang ke antariksa, menjelajahi planet, lalu melompat ke bintang lain.

- Delapan bab cerita: orbit Bumi, Bulan, Mars dan Phobos, sabuk asteroid, Jupiter dan Europa, cincin Saturnus, lompatan ke Proxima Centauri, dan Benteng Induk Nox di bulan gelap Noxara.
- Mulai lewat Laksamana Bahari (pilihan Ekspedisi Bintang) atau tombol ANTARIKSA di Pusat Kendali.
- Kemudikan Nusantara sendiri: tuas atau W/S/A/D untuk belok dan naik-turun, LAJU untuk ngebut, geser layar untuk melihat sekeliling, tombol kamera dekat dan jauh.
- Persenjataan: 8 meriam plasma yang mengejar sasaran terkunci (tahan TEMBAK), 10 meriam cepat yang menembak sendiri dan menembak jatuh torpedo, 8 rudal pemburu, perisai ion, dan Meriam Inti Bumi yang terisi dari kerusakan yang dibuat.
- Tantangan: armada Nox (pemburu, pembom bertorpedo, penjelajah dengan sinar berat, menara relai), badai matahari yang harus ditahan perisai, asteroid yang bisa menabrak lambung, kristal energi yang dikumpulkan, gerbang cahaya di cincin Saturnus, wahana riset yang harus dijaga, dan Benteng Induk Nox dengan empat generator perisai.
- Langit antariksa baru: nebula dan pita galaksi, ribuan bintang, matahari, dan planet dengan awan, atmosfer, Bintik Merah Raksasa Jupiter, cincin Saturnus, serta lorong lompat bintang.
- Dr. Lintang menceritakan fakta singkat tiap planet. Tiap bab memberi koin dan XP, dan tiap bab baru yang selesai menambah lambung dan kekuatan meriam. Bab terakhir memberi gelar Laksamana Bintang.
- Misi berjalan di HP masing-masing. Kapal Nusantara di dunia tetap di tempatnya untuk pemain lain.

## v2.64.0 (24 Desember 2026)

Kapal induk Nusantara bebas ke mana saja.

- Batas wilayah patroli dan kotak hijau dihapus. Kapal bisa ke laut lepas sampai 20 km, di atas Pilar Mas, Kota Petualang, Pangkalan Antariksa, dan Dunia Seberang.
- Kapal naik sendiri melewati bangunan, bukit, dan menara roket. Tombol Mendarat mencari laut terdekat lalu turun ke air.
- Laut baru mengelilingi seluruh daratan. Kabut dimundurkan saat di kapal supaya pemandangan dari atas jelas.
- Peta tujuan memperlihatkan seluruh daratan dengan nama tempat, dan bisa diperbesar atau diperkecil sampai 40 km.
- Kecepatan terbang naik dari sekitar 80 menjadi 137 km/jam.
- Setelah kemudi dilepas, kapal tetap di tempatnya 10 menit (dulu 45 detik). Pemain yang baru masuk melihat kapal di tempat yang sama.
- Perbaikan: kamera tidak lagi tertutup atap kecil di atas pintu Pusat Kendali.

## v2.63.0 (24 Desember 2026)

Robot keempat di geladak kapal induk Nusantara: SATRIA S4, putih, biru, dan merah.

- Tiga wujud: pesawat inti kecil, robot, dan Benteng Samudra (unit pendukung raksasa dengan robot di tengahnya). Tombol UBAH atau T memutar ketiganya.
- Robot membawa bazoka lipat di bahu kanan, senapan sinar, dua pedang sinar, dan perisai panjang. Saat menembak biasa ia memakai senapan dan bazokanya terlipat di punggung. Tombol Meriam menembakkan bazoka.
- Benteng Samudra selalu melayang, menembakkan meriam panjang yang lebih kuat, 16 rudal sekaligus, dan pedang raksasa dari lengan bawahnya.
- Perbaikan: tombol B (perisai) di komputer tidak lagi membuka Tas saat mengemudikan robot pesawat.

## v2.62.0 (24 Desember 2026)

Pusat Kendali kapal Nusantara dibangun ulang jadi lebih canggih dan rinci.

- Ruangan baru: meja kendali melengkung, stasiun awak dengan layar bergerak, kursi kapten, lemari server, lantai mengilap yang memantulkan lampu dan jendela. Lampu ruangan biru saat biasa, kuning saat pilot otomatis, merah saat diserang.
- Meja hologram: peta laut hidup dengan garis pantai, wilayah patroli, tujuan, dan musuh, dengan kapal Nusantara melayang di atasnya.
- Dua layar kaca besar (navigasi dan keadaan kapal) serta penunjuk arah, laju, dan tinggi di kaca depan. Musuh ditandai kurung sasaran.
- Pilot otomatis: pilih tujuan di peta, kapal berlayar sendiri. Ada juga lepas landas dan mendarat otomatis.
- Tombol baru: Turbo, Serentak (delapan meriam besar menembak bersama), dan Perisai penuh 12 detik.
- Empat kamera: anjungan, luar kapal, haluan, dan dari atas.

## v2.61.0 (24 Desember 2026)

Robot pesawat ketiga di kapal induk: RAJAWALI X3 dengan tiga wujud.

- RAJAWALI X3 (RJX-03): putih bergaris merah, kanopi ungu, mesin jingga. Parkir di belakang VANGUARD X9.
- Tombol ubah wujud berputar di antara tiga wujud: pesawat tempur, pesawat berkaki dan berlengan, lalu robot. Wujud berkaki bisa melayang dan berjalan sambil tetap berbentuk pesawat.
- Senapan panjang tergantung di perut pesawat dan pindah ke tangan saat berubah. Lengan kiri membawa perisai runcing.
- Warna putih semua robot kapal induk tidak lagi kehijauan di bagian yang teduh.

## v2.60.0 (24 Desember 2026)

Dua robot pesawat tempur untuk kapal induk Nusantara.

- ORION RAVEN X (ORX-01) dan VANGUARD X9 (VX-09) parkir di geladak. Dekati lalu tekan Naik (E di komputer).
- Keduanya bisa berubah antara pesawat dan robot di udara. Pesawat cepat dan bisa melesat, robot bisa melayang, berjalan, dan memakai pedang cahaya.
- Senjata: tembakan cepat, meriam, delapan rudal, perisai energi, dan pedang. Bisa dipakai melawan armada Nox saat kapal diserang.
- Tombol Pulang menerbangkan unit kembali dan mendaratkannya di geladak. Kalau zirah habis, unit pulang sendiri untuk diperbaiki tanpa kehilangan apa pun.
- Pemain lain melihat unit, wujud, dan perisainya.

## v2.59.0 (24 Desember 2026)

Kapal induk Nusantara: grafik dan efek dirombak, dan sekarang bisa dikemudikan.

- Pusat Kendali: masuk lewat pintu menara (atau minta kemudi ke Laksamana Bahari), lalu kemudikan kapalnya: maju, mundur, belok, naik, dan turun. Ada kemudi kayu, awak, dan tiga layar hidup (peta laut, arah dan tinggi, keadaan kapal). Kamera bisa dipindah ke luar kapal, dan ada klakson.
- Pemain lain melihat kapal bergerak ke tempat yang sama. Kaptennya satu; yang lain menunggu giliran. Kapal kembali ke jalur patroli 45 detik setelah kemudi dilepas.
- Kapal hanya boleh turun ke air di kotak hijau di peta, dan naik sendiri saat armada Nox menyerang.
- Logam kapal memantulkan langit dan laut, dengan sambungan pelat, paku, dan noda. Garis landasan tetap tajam dari dekat, ada jejak ban dan genangan. Bayangan di geladak kini tampil juga saat kapal terbang.
- Meriam besar, meriam cepat enam laras, peluncur rudal, menara, kendaraan geladak, dan kabel pendaratan dibuat ulang lebih rinci.
- Kilat meriam menerangi kapal, peluru berekor cahaya, ledakan berlapis dengan serpihan menyala, asap yang bertahan, api saat kapal rusak, dan perisai yang lebih bening.
- Langit dan awan baru di sekitar kapal. Mode Ringan memakai versi hemat.

## v2.58.1 (24 Desember 2026)

Info peluncuran roket bisa disembunyikan.

- Tombol ✕ baru di bar hitung mundur roket (yang berisi tombol Ikuti) menyembunyikannya. Pilihannya diingat di perangkat.
- Saklar "Info peluncuran roket" di Menu > Pengaturan menampilkannya lagi.
- Bar roket tidak lagi menutupi bar konser: di dekat panggung, yang tampil adalah bar konser.

## v2.58.0 (24 Desember 2026)

Kapal induk benteng "Nusantara", penjaga bumi di tengah Laut Pilar Mas.

- Kapal induk raksasa sepanjang hampir 300 meter dengan landasan pesawat, menara komando, dan empat baling-baling raksasa. Kapalnya mengapung di laut, lalu lepas landas dan berpatroli di udara. Letaknya sama untuk semua pemain.
- Persenjataan: 8 meriam besar tiga laras, 10 meriam cepat, 4 peluncur rudal, dan Meriam Inti Bumi di bawah haluan.
- Naik lewat Sersan Damar di dermaga, lift di lambung saat berenang, atau mendarat dengan helikopter. Pemain, peliharaan, dan helikopter ikut terbawa saat kapal bergerak.
- Laksamana Bahari menerima perintah terbang, turun ke laut, dan latihan tempur.
- Armada Nox menyerang tiap jam di menit ke-30. Semua meriam menembak sendiri, dan pemain bisa memakai delapan meriam besar. Hadiah koin dan XP sekali tiap jam.

## v2.57.0 (24 Desember 2026)

Jet ski, dan seluruh area pantai dibuat lebih detail dengan efek baru.

- Jet Ski di dermaga: paling lincah dan paling kencang (sekitar 150 km/jam), miring saat berbelok, melompat di atas ombak, dan menyemburkan ekor air.
- Laut: buih berenda, cahaya bergoyang di dasar air dangkal, kilau matahari, dan pantulan awan. Pasir: butiran, kerikil, garis bekas ombak, dan pasir basah yang memantulkan langit.
- Pohon kelapa, dermaga, warung, menara penjaga, payung, kursi, istana pasir, papan selancar, dan batu dibuat ulang dengan tekstur kayu, ijuk, dan kain, ditambah perlengkapan kecil.
- Efek baru: jejak kaki di pasir, cipratan saat berjalan di air dangkal, ombak pecah, api unggun dan lampu gantung di malam hari, asap jagung bakar, kepiting, layang-layang, dan lumba-lumba.
- Perbaikan untuk seluruh game: partikel (percikan jurus, api, asap, cipratan) sudah lama tidak tampil karena dua fungsi bernama sama saling menimpa. Sekarang tampil lagi dan tidak menumpuk di memori.
- Mode Ringan memakai laut dan pasir versi sederhana.

## v2.56.0 (24 Desember 2026)

Wahana air dan laut yang jauh lebih luas di Pantai Pilar Mas.

- Batas laut dimundurkan dari 86 meter menjadi sekitar 700 meter dari pasir, ditandai garis pelampung oranye dan garis putus-putus di peta kecil.
- Dermaga kayu baru di ujung jalan pantai, dengan lampu, pagar tali, tangga, dan Mang Dadan yang mengantar pemain ke perahu.
- Tiga perahu yang bisa dikendarai: Speedboat (paling kencang), Perahu Motor beratap kain (paling santai), dan Banana Boat yang ditarik speedboat dan bisa terguling kalau berbelok tajam sambil ngebut.
- Perahu naik turun mengikuti ombak, meninggalkan jejak buih, dan pemain duduk di dalamnya. Pemain lain yang naik perahu juga terlihat duduk.
- Pemain bisa turun di tengah laut, berenang, lalu naik lagi. Perahu yang ditinggal jauh kembali sendiri ke dermaga.

## v2.55.1 (24 Desember 2026)

Tombol Kamera di layar bisa disembunyikan.

- Saklar baru "Tombol Kamera di layar" di Menu > Pengaturan. Pilihannya diingat di perangkat, dan tombolnya bisa ditampilkan lagi kapan saja.
- Saat tombolnya disembunyikan, kunci kamera tetap bisa diatur lewat Pengaturan atau tombol K di komputer.

## v2.55.0 (24 Desember 2026)

Pantai Pilar Mas: pantai luas di sebelah barat Pangkalan Antariksa, sebagai tempat pelabuhan militer dan kapal induk nanti.

- Pasir sepanjang sekitar 620 meter dan selebar sekitar 100 meter, dengan laut lepas sampai kaki langit: ombak, buih, air dangkal yang jernih, dan pasir basah.
- Pemain bisa berenang sampai garis pelampung. Mobil bisa dibawa ke pasir dan berhenti di air dangkal. Helikopter bisa terbang di atas laut, tetapi tidak bisa hinggap di air.
- Isi pantai: gerbang, jalan tepi pantai, pohon kelapa, warung Bi Eneng, menara Kang Samudra (penjaga pantai), lapangan voli, payung dan kursi, istana pasir, papan selancar, perahu jukung, mercusuar, dan burung camar. Ada Batu Teleport baru.
- Senja menampilkan matahari terbenam di laut; malamnya lampu jalan menyala dan mercusuar menyorot.
- Sisi utara pantai sengaja dibiarkan kosong untuk pelabuhan.
- Jalan aspal baru menghubungkan pangkalan dengan pantai. Teropong Bintang, beberapa papan ilmu, dan planet Pluto digeser sedikit supaya tidak menghalangi jalan.
- Pemberitahuan nama tempat tidak muncul berulang saat pemain masih berada di tempat yang sama.

## v2.54.0 (24 Desember 2026)

Mode hemat untuk HP ber-RAM 2 GB. Tampilan mode Tinggi tidak berubah.

- HP yang melaporkan RAM 2 GB atau kurang otomatis memakai mode Ringan versi hemat. Pilihan lama di HP itu diganti sekali; sesudahnya pemain tetap boleh memilih sendiri.
- Pemakaian memori halaman di mode Ringan turun sekitar 40% pada pengukuran di komputer. Gambar papan dan label dibuat hanya saat terlihat, bentuk benda disimpan lebih padat, musik dan efek suara dimuat seperlunya, dan isi kartu grafis wilayah lama dilepas saat pindah wilayah.
- Kerja prosesor tiap bingkai turun sekitar seperempat di mode Ringan. Benda jauh dan tersembunyi tidak dihitung ulang (berlaku juga di mode Normal).
- Bila halaman tertutup mendadak saat bermain di HP ber-RAM 4 GB atau kurang, pembukaan berikutnya langsung memakai mode hemat.

## v2.53.1 (24 Desember 2026)

Karakter tidak lagi berjalan sendiri.

- Tombol gerak dilepas saat jendela game kehilangan fokus (mengambil screenshot, pindah tab atau aplikasi), saat menu klik kanan terbuka, dan saat mengetik di chat. Sebelumnya game tidak pernah tahu tombolnya sudah dilepas. Berlaku juga untuk robot, naga, mobil, helikopter, dan joystick di HP.
- Panel "Serangan alien" di Bulan tidak lagi menutupi pelacak misi; letaknya sekarang tepat di bawahnya.

## v2.53.0 (24 Desember 2026)

Tiap robot RAKSA sekarang punya senjata, dua skill, kelebihan, dan kekurangan sendiri. Skill kedua memakai tombol baru: J di komputer, tombol ungu di HP.

- GARUDA, penembak serba bisa: Salvo Cahaya (semua laras menembak bersama) dan Sayap Cahaya (lebih cepat, laser tidak panas). Tidak punya serangan area.
- MACAN, pemburu jarak dekat: Terkaman Kilat (enam terkaman beruntun) dan Auman Raksasa (musuh pusing). Lasernya pendek dan badannya lebih rapuh.
- NAGA mode robot, benteng: Tebasan Naga (dua sabit menembus semua musuh) dan Sisik Naga (tahan pukul dan memperbaiki badan). Senjata utamanya menjadi Bola Naga yang meledak, tetapi pelurunya pelan.
- NAGA mode naga: Nafas Naga sekarang membakar tanah, dan Badai Sayap memutar angin api di sekelilingnya. Boros energi.
- ELANG, penembak runduk: Hujan Bulu Cahaya dan Mata Elang (musuh yang ditandai menerima 40% kerusakan lebih banyak). Paling rapuh.
- GATOTKACA, petarung berat: Hantaman Bintang (melompat lalu menghantam) dan Perisai Surya (menyerap serangan lalu meledakkannya kembali). Lambat dan lama terisi.
- Tebasan, laser, dan kerusakan yang diterima juga berbeda tiap robot. Penjelasannya ada di Bengkel RAKSA bagian Skill dan di kartu robot Profesor Wira.

## v2.52.1 (24 Desember 2026)

- Akun GM mendapat 3.000 Inti Nox, sekali saja, cukup untuk menaikkan tingkat dan membeli semua upgrade kelima robot (totalnya 975). Pemain lain tidak berubah.

## v2.52.0 (24 Desember 2026)

Dua upgrade baru di Bengkel RAKSA, bagian Senjata: meriam tambahan dan drone sayap. Keduanya berbeda untuk tiap robot.

- Meriam terpasang di bahu atau punggung, membidik dan menembak sendiri. Bentuknya bertambah besar pada tingkat 3 dan 5. GARUDA memakai Meriam Rel (satu sasaran, jauh), MACAN Gatling Punggung (rentetan jarak dekat), NAGA Mortir Naga (ledakan luas, lambat), ELANG Meriam Petir (menyambar beberapa musuh), GATOTKACA Meriam Surya (sangat kuat, isi ulang lama).
- Tombol Drone (H): sayap lepas dari badan, menjadi empat drone, mengejar monster, lalu kembali terpasang. Tekan lagi untuk memanggilnya pulang.
- Cara menyerang drone: GARUDA mengepung dengan laser, MACAN menerjang dan menebas, NAGA menyembur api, ELANG menembak runduk dari jauh, GATOTKACA berkumpul lalu menembak satu sinar gabungan.
- MACAN mendapat empat sirip sebagai drone, ELANG memakai ujung sayap dan dua sirip supaya tetap bisa terbang, dan NAGA melepas bilah sayap di kedua wujudnya.
- Upgrade lama tidak berubah. Tingkat baru disimpan terpisah di akun.

## v2.51.1 (24 Desember 2026)

Logo Pilar Mas sekarang menjadi ikon web, menggantikan gambar bola dunia.

- Tab browser menampilkan huruf P dari logo 3D, karena tulisan lengkap tidak terbaca di ukuran sekecil itu.
- Saat game disimpan ke layar utama HP, ikonnya logo PILAR MAS lengkap dengan matahari dan pohon kelapa.

## v2.51.0 (24 Desember 2026)

GM bisa mendatangkan serangan alien kapan saja, dan semua pemain melihat hitung mundurnya.

- Tombol 👑 Atur (khusus akun GM) di layar Bulan, saat naik robot, dan di Menu dengan nama Atur serangan.
- GM memilih kapan datang (sekarang, 1 menit, 5 menit), jenisnya (lengkap, darat, udara, kapsul, raksasa), dan kekuatannya (ringan, normal, dahsyat). Serangan yang berjalan bisa dihentikan.
- Serangan GM ikut datang untuk pemain lain yang sedang online di Bulan. Jadwal otomatis tiap jam tetap berjalan.
- Hitung mundur ke serangan berikutnya selalu tampil di layar Bulan.

## v2.50.0 (24 Desember 2026)

Naik robot sekarang dengan sinar penarik, bukan tali.

- Kelima RAKSA memancarkan sinar dari pintu kokpit ke tanah. Pilot terangkat pelan, melayang sambil berputar, lalu tersedot masuk ke kokpit.
- Turun juga memakai sinar: pilot diturunkan perlahan sampai menginjak tanah.
- Jalur sinar melengkung di depan robot, jadi pilot tidak lagi menembus badan, lutut, atau tangan robot.
- Robot yang terparkir menyalakan sinar redup dan lingkaran cahaya di tanah sebagai tempat naik.
- Warna sinar mengikuti robotnya, dan ada suara baru untuk sinar.

## v2.49.0 (24 Desember 2026)

Efek turbo dan jet semua RAKSA dibuat ulang supaya lebih realistis.

- Api keluar dari mulut pendorong yang memang ada di badan robot (ekor ELANG, ransel dan telapak kaki GARUDA, NAGA, GATOTKACA, pinggul MACAN), bukan lagi corong polos di bawah badan.
- Isi api dihitung sebagai gas padat: inti putih panas, cincin kejut, warna pendorong, lalu ujung jingga yang robek dan bergolak. Terlihat benar dari samping, belakang, maupun bawah.
- Api mengikuti tenaga: kecil saat melayang, memanjang saat naik dan lari, menyembur paling panjang saat melesat, dengan sentakan saat menyala dan padam perlahan.
- Api condong ke belakang saat robot bergerak, meninggalkan bara dan asap tipis, menerangi tanah, dan menyapu debu saat rendah.
- Robot penjaga saat serangan Bulan dan robot pemain lain memakai api yang sama. Mode Ringan kini juga punya api, versi hemat.

## v2.48.0 (24 Desember 2026)

Setiap jam tepat (menit 00) koloni manusia di Bulan diserang bangsa Nox selama lima menit, dari darat dan dari luar angkasa. Sirene berbunyi dua menit sebelumnya.

- Empat gelombang: Serbuan Darat dari tiga sarang Nox, Serbuan Udara dari kapal induk, Hujan Kapsul, lalu Raksasa Nox.
- Kelima RAKSA (GARUDA, MACAN, NAGA, ELANG, GATOTKACA) menjaga koloni sendiri. Tiap robot memilih sasaran sesuai keahliannya, menghindar, menangkis, mundur ke hanggar saat rusak berat, dan mengeroyok raksasa bersama. NAGA berubah menjadi naga terbang saat bertempur.
- Pertahanan baru: 12 menara meriam, 4 baterai rudal, drone penjaga, robot BIMA, perisai segi enam di atas kubah, dan Meriam Surya Agung yang menjatuhkan kapal induk di akhir serangan.
- Musik perang, sirene, suara meriam, dan suara kapal induk. Musik biasa kembali setelah serangan selesai.
- Pemain bisa menekan "Ikut bertempur" untuk mengambil alih salah satu robot. Hadiah diberikan sekali tiap jam. Kalau perisai habis tidak ada yang hilang.
- Kapten Sagara menyediakan Latihan Siaga untuk mencoba serangan kapan saja.

## v2.47.0 (24 Desember 2026)

BADAK berganti menjadi NAGA, robot dua wujud sesuai lembar desain bos. Kepemilikan, tingkat, dan upgrade BADAK terbawa ke NAGA.

- Mode robot: kesatria putih, biru, dan emas dengan perisai naga di dada, sayap bilah di punggung, pedang cahaya, dan meriam.
- Mode naga: kepala bertanduk emas dengan gigi menyala, leher bersisik, cakar emas, ekor berduri, dan sayap lebar berselaput biru.
- Tombol Berubah (X) menukar wujud kapan saja dengan adegan: tiap bagian robot meluncur dan mengunci menjadi bagian naga.
- Mode naga terbang dengan mengepakkan sayap: tahan Naik (Spasi) untuk naik, Turun (Z) untuk turun, lepas untuk melayang. Dalam pertempuran terbang memakai energi; kalau habis naga mendarat dulu.
- Senjata mode naga: Nafas Energi, Cakar Laser dan sabetan ekor, Roket Sayap, dan jurus Nafas Naga.
- Bengkel RAKSA bisa menampilkan kedua wujud. Cat dan modul berlaku untuk keduanya, dan pemain lain melihat wujud yang sedang dipakai.

## v2.46.0 (24 Desember 2026)

ELANG berganti rupa menjadi burung perang mekanis sesuai lembar desain bos.

- Warna: zirah putih dan kelabu muda, rangka kelabu gelap dan hitam, hiasan emas, lampu sensor merah, pendorong biru.
- Kepala elang putih dengan paruh emas berkait, alis tebal, mata merah menyala, dan bulu runcing tersapu ke belakang.
- Sayap lebar berlapis bulu pisau putih berujung emas, bahu berzirah dengan lampu merah, polong rudal enam tabung oranye di atas tiap sayap, dan meriam rel ganda di bawahnya.
- Ekor kipas berujung emas, sendi pinggul berlensa biru, paha putih berbulu, betis gelap bercincin emas, dan cakar tempur emas.
- Saat parkir sayap dilipat ke belakang di sisi badan seperti mode siaga. Cat, warna cahaya serangan, dan modul Bengkel RAKSA ikut menyesuaikan. Kekuatan dan kendali tidak berubah.

## v2.45.0 (24 Desember 2026)

GATOTKACA sekarang memakai rancangan kesatria garuda orisinal yang sempat dipakai GARUDA di v2.43.0. GARUDA tetap berbentuk v2.40.0.

- Kepala: helm berparuh emas, satu visor menyala, mahkota emas tiga lidah api, dan jambul bulu ke belakang.
- Sayap: lima bulu utama putih berujung emas, bulu penutup biru, dan empat bulu ekor biru panjang yang mengembang saat terbang.
- Dada putih biru dengan sayap kecil emas, kerah emas bergerigi, pintu kokpit berlambang sayap, bahu bertumpuk seperti bulu, perisai matahari, keris cahaya, senapan cahaya, dan sarung keris di pinggul.
- Warna dasar putih, biru, dan emas. Cat, warna cahaya, dan modul Bengkel RAKSA ikut menyesuaikan. Kekuatan dan kendali tidak berubah.

## v2.44.0 (24 Desember 2026)

GARUDA dikembalikan ke bentuk v2.40.0 atas permintaan pemilik. Bentuk orisinal dari v2.43.0 tidak dipakai lagi. GATOTKACA dan cara berjalan tidak berubah.

## v2.43.0 (24 Desember 2026)

GARUDA dirancang ulang menjadi robot kesatria orisinal khas Pilar Mas.

- Kepala garuda: helm berparuh emas, satu visor menyala, mahkota emas tiga lidah api, dan jambul bulu ke belakang.
- Sayap bulu garuda: lima bulu utama putih berujung emas yang mengembang ke atas, bulu penutup biru, dan empat bulu ekor biru panjang yang menjuntai.
- Dada putih dan biru dengan sayap kecil berlis emas, kerah emas bergerigi, dan pintu kokpit berlambang sayap emas.
- Zirah bahu bertumpuk seperti bulu dengan roset emas, perisai bundar bermotif matahari, dan sarung keris di pinggul.
- Kekuatan, kendali, cat, dan modul bengkel tidak berubah.

## v2.42.0 (24 Desember 2026)

GATOTKACA dibentuk ulang menjadi kesatria baja yang ramping dan lincah.

- Zirah putih berlapis dengan pinggir merah, rangka abu gelap, hiasan emas, dan mata hijau. Cat dan warna cahaya di Bengkel RAKSA ikut menyesuaikan.
- Kepala bergaya wayang: gelung supit urang di belakang, jamang dan sumping emas, alis merah, kumis emas, dan garuda mungkur.
- Dada dengan kalung emas bulan sabit dan pintu kokpit berbentuk belah ketupat, bahu berlapis, kelat bahu emas, dan tumpal merah di pinggul.
- Sayap praba: dua kipas bilah merah bertulang hitam dengan ujung emas, yang mengembang saat terbang.
- Senjata baru: pedang lengkung di tangan kiri (Pedang Laser), senapan cahaya di tangan kanan, perisai di lengan kanan, dan sarung pedang di pinggul.

## v2.41.0 (24 Desember 2026)

Tangan dan kaki sekarang berayun berlawanan saat berjalan dan berlari: kaki kiri maju bersama tangan kanan, lalu sebaliknya.

- GARUDA dan GATOTKACA yang dikendarai: tangan tidak lagi maju bersama kaki di sisinya. Pinggul ikut kaki yang melangkah, dada dan bahu berputar ke arah sebaliknya.
- MACAN dan BADAK: berjalan dengan urutan empat ketukan seperti hewan sungguhan (belakang kiri, depan kiri, belakang kanan, depan kanan). Saat berlari mereka berderap, jadi dua kaki depan tidak lagi melangkah barengan.
- Alien berkaki dua di Medan Titan (Raksasa Batu, ARCA PENJAGA, dan RAJA TITAN): lengan berayun berlawanan dengan kakinya, pinggul dan dada berputar dengan benar.
- Pemain dan avatar: saat berlari, tangan tetap tepat berlawanan dengan kaki. Saat berjalan, warga, dan pemain lain sudah benar sejak sebelumnya.

## v2.40.0 (24 Desember 2026)

GARUDA disamakan lagi dengan gambar acuan di tiga bagian yang tersisa.

- Lengan sayap hitam: ruas-ruasnya kini tersambung engsel berinti emas, tiap ruas punya rel emas di tepi atas dan alur garis panel.
- Wajah: alis gelap di atas mata, celah pipi, garis rahang, dan dagu bertingkat.
- Betis: keping emas di sisi lutut, garis V di tulang kering, garis panel samping, dan keping merah kecil di betis.

## v2.39.0 (24 Desember 2026)

GARUDA disamakan lagi dengan lembar gambar acuan, bagian demi bagian.

- Garis tinta gelap di tepi dan sela setiap pelat, seperti pada gambar.
- Pinggang ramping, dada bertingkat, dan rok depan pendek yang terpisah dari paha.
- Pelat lutut runcing di atas V hitam, betis membulat dari dua pelat, dan manset kaki melebar.
- Perisai lengan besar dan lancip, kepalan utuh dengan empat jari, dan meriam pinggul panjang yang miring keluar.
- Bilah biru bertingkat dengan ujung terbelah, dan sayap membentang lebih lebar.

## v2.38.0 (24 Desember 2026)

GARUDA dipahat ulang lagi supaya jauh lebih dekat ke gambar acuan.

- Berdiri gagah dengan kaki terbuka, kepala lebih kecil di antara bahu, bahu lebar dan tebal menyapu ke samping atas.
- Dada bertingkat dengan kotak ventilasi menonjol dan kerah merah besar, rok pinggul lebar, betis tebal, manset kaki lebar, dan meriam pinggul panjang yang terlihat jelas.
- Sayap berupa pelat tebal yang bersambung, permukaan zirah lebih halus dengan bayangan lembut.
- Saat dipajang atau diparkir, senjatanya disimpan dan tangannya mengepal seperti di gambar.

## v2.37.0 (24 Desember 2026)

GARUDA dan MACAN dibentuk ulang mengikuti gambar acuan.

- GARUDA: dada gelap berkerah merah, bahu putih yang menyapu naik, jendela emas di seluruh rangka, tangan emas, meriam pinggul panjang, serta sayap hitam ke atas dan bilah biru panjang ke bawah yang merentang saat terbang.
- MACAN: kepala baji dengan mata celah merah, surai bilah, zirah bahu dan pinggul bersudut, kaca jingga di punggung, poros merah, cakar emas tebal, dan ekor ramping dengan unit penyeimbang.
- Cat, warna cahaya, modul badan, kekuatan, dan kendali robot tidak berubah.

## v2.36.0 (24 Desember 2026)

Robot RAKSA bergerak seperti mesin raksasa, dan semua alien Medan Titan dipahat ulang.

- Robot: kaki menapak di tanah, badan berancang-ancang sebelum menebas, senjata menghantam cepat lalu tertahan, dan badan terdorong saat basoka atau rudal ditembakkan. Tebasan pedang lebih lambat tetapi lebih sakit.
- Efek serangan: jejak bilah mengikuti ayunan pedang, bekas tebasan menyala di badan alien, kilat di laras, semburan di belakang basoka, dan tanah retak pada tebasan ketiga.
- Alien: 5 titan dan 6 Kolosus dibentuk ulang dengan kulit batu, sisik, atau daging, retakan membara, mata yang masuk ke rongga, taring, dan rahang yang bisa terbuka.
- Gerakan alien: tiap kaki menginjak tanah dan mengikuti lereng, kepala mengikuti pemain, tiap serangan punya ancang-ancang sendiri, ekor dan lengan menyusul gerak badan, badan terdorong saat terkena, meraung saat bangun, dan roboh membentur tanah saat kalah.
- Batu yang dilempar alien kini batu retak yang membara.

## v2.35.0 (24 Desember 2026)

Hanggar RAKSA menjadi bengkel berteknologi tinggi, dan semua robot bisa di-upgrade.

- Hanggar baru: menara dan titian perawatan di tiap bilik, ruang kendali berkaca, layar besar status armada, papan hologram, derek langit-langit yang membawa mesin, dan lantai bergambar jalur.
- Robot montir bekerja sendiri: mengelas, mengencangkan baut, memindai, dan mengantar peti. Ada juga lengan mekanik, robot panjat, drone pemindai, dan kereta barang. Enam robot bisa diajak bicara.
- Bengkel RAKSA: temui OBENG-9, meja hologram, atau bilik robot untuk upgrade. Tiap robot punya 10 jenis upgrade sampai tingkat 5 untuk senjata, kapasitas, dan energi, dibayar dengan koin dan Inti Nox.
- Tampilan: 8 cat badan dan 7 warna cahaya yang bisa dicoba dulu sebelum dibeli. Meriam bahu, zirah, dan reaktor punggung tumbuh di badan robot mengikuti upgrade.
- Upgrade tersimpan bersama akun, dan rupa robot ikut dikirim ke pemain lain.

## v2.34.0 (24 Desember 2026)

Tata letak Permukaan Bulan dirapikan.

- Hanggar RAKSA dipindah 32 meter menjauh dari kubah kota, jadi papan nama dan robotnya terlihat utuh.
- Gerbang Titan sekarang sejajar dan searah dengan hanggar, tidak lagi miring di antara kawah.
- Pelataran baru menyambung pintu utara kota, hanggar, dan gerbang, dengan tempat parkir robot, lampu, dan panah menuju gerbang.
- Kawah disebar ulang supaya tidak menutupi bangunan dan jalan. Jalan ke Tambang Es dan Kilang Helium tersambung sampai tujuan, dan Reaktor Cahaya punya jalan.
- Perbaikan: kaki tidak terbenam lagi di lereng kawah. Orang, robot, dan peliharaan mendaki mengikuti tanah, dan tidak tertahan dinding tak terlihat.
- Perbaikan: peta kecil menggambar ukuran hanggar dan jalan yang sebenarnya. Pencuri di misi Kejar Pencuri Inti tidak lagi terbang menembus hanggar.

## v2.33.1 (24 Desember 2026)

- Perbaikan: Gerbang Titan tidak muncul kalau halaman dimuat ulang saat berada di Bulan. Penunjuk arahnya ada, tetapi portalnya kosong.
- Perbaikan: lis emas pada papan nama gerbang tidak tergambar.

## v2.33.0 (24 Desember 2026)

Robot RAKSA tidak hilang lagi saat pilot turun, dan adegan naik turunnya baru.

- Setelah turun, robot berlutut di tempatnya dengan pintu kokpit terbuka dan tali menjuntai. Dekati lalu tekan Naik untuk menaikinya lagi, dengan sisa tenaga terakhirnya (paling sedikit 30 persen).
- Beberapa robot bisa ditinggal di tempat berbeda, dan tetap ada setelah halaman dimuat ulang. Bilik kosongnya di hanggar punya pilihan untuk memanggil robot pulang.
- Sepulang dari misi atau Medan Titan, robot menunggu di pelataran hanggar.
- Adegan naik: robot berlutut dengan uap dan debu, lengan derek menurunkan tali, pilot terangkat ke kokpit yang menyala, pintu menutup, lalu robot bangkit.
- Adegan turun: urutan sebaliknya, pilot turun dengan tali. Keduanya bisa dilewati.

## v2.32.1 (24 Desember 2026)

Perbaikan: perlengkapan dan progres terbaru hilang setelah masuk akun.

- Penyebabnya: saat server akun tidak terjangkau, progres hanya ada di perangkat. Keluar lalu masuk lagi, atau masuk di perangkat lain, memasang simpanan lama dari server tanpa menyisakan salinan.
- Setiap progres yang akan diganti sekarang disalin dulu di perangkat. Salinannya bisa dikembalikan lewat Pulihkan progres lama di menu awal.
- Progres yang belum sempat tersimpan online ditawarkan lagi saat masuk ke akun yang sama.
- Pilihan progres menampilkan perlengkapan dan tanggal main, dan menyarankan yang perlengkapannya lebih tinggi kalau levelnya sama.
- Kalau progres belum tersimpan online lebih dari 3 menit, muncul peringatan saat bermain. Menu awal menampilkan waktu simpan terakhir dan alasan gagalnya.
- Akun GM menerima satu kali set armor dan senjata tertinggi dengan tempa penuh sebagai pengganti yang hilang.

## v2.32.0 (24 Desember 2026)

Gerbang Titan: portal raksasa khusus RAKSA menuju Medan Titan.

- Berdiri di sebelah Hanggar RAKSA, setinggi lebih dari 35 meter, dengan pilar bergaya candi bentar. Di dalam portalnya terlihat Medan Titan dan bayangan alien raksasa.
- Sambil naik robot, berjalan saja menembus portalnya. Tenaga robot terbawa. Portal terbuka setelah misi Simulasi selesai, dan tertutup selama misi lain berjalan.
- Manusia ditahan pelindung portal. Tombol Periksa di depannya langsung menawarkan robot untuk dinaiki, lalu kamu muncul di depan portal.
- Penunjuk arah ungu, tiang cahaya, dan ikon di peta kecil menunjukkan tempatnya selama kamu berjalan dengan robot di Bulan.
- Gerbang Pulang di Perkemahan Titan mengantar kembali ke Bulan tanpa turun dari robot. Pilihan yang sama ada di tombol Pulang.

## v2.31.0 (24 Desember 2026)

Musik dan efek suara baru untuk Pangkalan Antariksa.

- Musik pangkalan yang bersemangat, siang dan malam, menggantikan musik malam yang membuat mengantuk. Permukaan Bulan memakai musik yang sama.
- Musik khusus peluncuran, dari hitung mundur sampai roket pulang.
- Suara baru: sirene, hitung mundur, mesin menyala, gemuruh mesin, pintu lift, dan pembuka papan pengetahuan.
- Suasana kerja di pangkalan dan ruang komputer di Pusat Kendali. Jangkrik dan burung tidak terdengar lagi di pangkalan dan di Bulan.
- Langkah kaki di jalan dan beton pangkalan berbunyi keras, bukan seperti di rumput.

## v2.30.0 (24 Desember 2026)

Kokpit RAKSA dibangun ulang supaya canggih dan hidup.

- Layar lengkung menampilkan keadaan yang sebenarnya: hologram robotmu yang berputar, radar musuh, nama, jarak, dan tenaga sasaran, serta kesiapan setiap senjata.
- Tangan pilot menggenggam dua tuas yang bergerak mengikuti kendalimu. Lampu, lis cahaya, kompas, kecepatan, dan ketinggian ikut bergerak.
- Warna kokpit mengikuti robot, menjadi kuning dengan tulisan MENGHINDAR saat ada serangan ke tempatmu berdiri, dan merah dengan kaca retak saat robot rusak berat.
- Di HP, layar terletak di antara tongkat gerak dan tombol sehingga tidak tertutup. Di komputer, deretan tombol mengecil di dalam kokpit.

## v2.29.0 (24 Desember 2026)

Pangkalan Antariksa menjadi tempat belajar luar angkasa.

- 50 papan pengetahuan bergambar dengan fakta dari NASA, ESA, dan sumber lain yang ditulis di tiap kartu. Topiknya: pusat kendali, tata surya, Bulan, penjelajahan, cara kerja roket, bintang, dan Indonesia di antariksa.
- Pusat Kendali dibangun ulang: meja petugas dengan tiga layar, operator, lemari komputer, dan peta dunia dengan siang dan malam sesuai waktu sebenarnya.
- Galeri Bulan dibangun ulang dengan langit bintang, tata surya gantung, dan pajangan baru.
- Area baru: Jalur Tata Surya, Taman Bintang dengan teropong, dan Taman Roket berisi model roket sungguhan.
- Buku Antariksa di menu: baca ulang semua kartu, tombol Bacakan (kalau perangkat punya suara bahasa Indonesia), petunjuk arah, dan timbangan berat badan di planet lain.
- Kuis Ilmuwan Cilik: 10 soal acak dengan penjelasan, hadiah koin sekali sehari.
- Perbaikan: pohon yang menutupi gerbang Kubah Bulan ditebang.

## v2.28.0 (24 Desember 2026)

Efek tempur RAKSA dan suasana Medan Titan dibuat jauh lebih detail.

- Ledakan: bola api bergejolak, asap, percikan, gelombang kejut, pecahan batu yang memantul, dan bekas hangus membara di tanah. Cahayanya menerangi tanah dan batu di sekitarnya.
- Senjata: energi mengalir di dalam laser dan sinar dada, sabetan pedang berpijar, jejak api dan asap rudal, perisai heksagon yang menyala saat terkena, serta semburan jet yang menerbangkan debu.
- Titan: peluru plasma berputar, debu di tiap langkah Kolosus, dan tubuh yang roboh menjadi abu saat dikalahkan.
- Tiap daerah punya partikel suasana sendiri: debu, serbuk kristal, bara, dan spora.
- Mode Tinggi mendapat pendar cahaya lembut. Mode Normal memakai efek yang sama dengan jumlah lebih sedikit, dan mode Ringan tetap hemat.
- Perbaikan: warna sinar titan sekarang sesuai jenis titannya.

## v2.27.0 (24 Desember 2026)

Medan Titan: wilayah luas khusus RAKSA di Bulan, dengan pertarungan bebas dari segala arah.

- Cekungan Titan, lebar lebih dari satu kilometer, dengan enam daerah: Padang Kawah, Hutan Kristal, Ngarai Lava, Reruntuhan Purba, Sarang Titan, dan Kawah Raja. Masuk lewat Kapten Sagara di Hanggar RAKSA setelah misi Simulasi selesai.
- Lima jenis titan berkeliaran bebas, ditambah enam Kolosus setinggi 22 sampai 62 meter: Kura Gunung, Cacing Kristal, Kala Bara, Arca Penjaga, Gurita Nebula, dan Raja Titan. Inti emasnya harus dihancurkan untuk membuka zirahnya.
- 17 misi berurutan, lalu kontrak yang terus berganti. Ada 5 pos untuk direbut (perbaikan, ganti robot, pindah cepat), kapsul penambang untuk diselamatkan, sarang titan, dan 36 kristal tenaga.
- Kendali semua RAKSA dirombak, juga di 9 misi lama: bidikan di tengah layar dengan bantuan bidik, senjata laser, pedang laser, rudal pengejar, dan senjata berat (basoka, granat plasma, atau sinar dada) yang berbeda untuk tiap robot, melesat, perisai, jet, dan kunci sasaran.
- HP: tombol melingkar di bawah ibu jari kanan, tombol tembak bisa digeser untuk membidik, tongkat gerak muncul di tempat jari menyentuh. Komputer: mouse untuk membidik, klik kiri laser, klik kanan pedang, E rudal, Q senjata berat, R jurus, Shift melesat, Spasi jet, C perisai, T kunci, M peta, K panduan. Pandangan kokpit pindah dari Q ke V.
- Kalah tidak menghilangkan apa pun. Memuat ulang halaman melanjutkan di tempat yang sama.

## v2.26.0 (24 Desember 2026)

Kelima RAKSA dipahat ulang supaya sekelas model kit robot modern. Kekuatan dan harganya tidak berubah.

- GARUDA: badan lebih ramping, rangka dalam emas mengilap yang terlihat di sela zirah, zirah putih biru berlapis dengan garis panel dan tulisan kecil, meriam pinggul, dan sepasang sayap besar berisi lima bulu bercahaya.
- MACAN: menjadi macan putih dengan kepala baji, mata celah menyala, taring dan cakar emas, surai dari bilah bersusun, bahu berbingkai, dan sendi merah yang terbuka.
- GATOTKACA, BADAK, dan ELANG: rangka logam yang memantulkan cahaya studio serta garis panel di zirahnya.

## v2.25.2 (24 Desember 2026)

- Kaki pemain tidak lagi terbenam di landasan Pelabuhan Luna, lantai Hanggar RAKSA, dan pelat Tambang Es.

## v2.25.1 (24 Desember 2026)

Perlengkapan Bulan dibuat ulang dengan desain teknologi. Angka kekuatan dan harganya tidak berubah.

- Set Orbit (Lv 105): eksosuit astronot putih dengan helm berkaca data, ransel daya, pendorong di bahu dan betis, sepatu magnet, dan perisai medan energi segi enam.
- Set Kuasar (Lv 118): baju tempur hitam bersudut dengan tenaga emas di celah pelatnya, helm bersirip, dan perisai empat pelat.
- 12 senjata baru bentuknya: Pedang Saber Orbit dan Pedang Saber Kuasar (dulu Pedang Plasma Orbit dan Pedang Kuasar), palu berpendorong, busur rel magnet, tongkat reaktor, tongkat lubang hitam, tongkat nano medis, tongkat kubah benih, dan kujang laser.
- Efek pukulan dan jejak ayunan senjata Bulan memakai warna energinya sendiri: plasma toska dan surya jingga.

## v2.24.1 (24 Desember 2026)

- Memuat ulang halaman tidak lagi mengembalikan pemain ke titik awal. Posisi, arah badan, dan arah kamera terakhir diingat di semua wilayah: kawasan Pilar Mas, Kota Petualang, Dunia Seberang, Pulau Langit, Pangkalan Antariksa, dan Bulan. Berlaku juga saat game memuat versi baru.
- Kalau halaman dimuat ulang saat berkendara, kendaraannya ikut menunggu di samping pemain. Saat terbang, pemain muncul di tanah terdekat yang tadi dilewati. Saat bertarung atau menjalankan misi robot, pemain kembali ke tempat sebelum pertarungan.
- Tombol baru di Menu > Pengaturan: Kembali ke titik awal.

## v2.24.0 (24 Desember 2026)

Batas poin keahlian ikut naik bersama level, untuk semua pemain.

- Kekuatan, Stamina, dan Kelincahan tetap maksimal 20 sampai Level 61, lalu naik 1 setiap 3 level: 33 di Level 100 dan 43 di Level 130. Di Level 130 ketiganya bisa penuh, jadi tidak ada poin yang tersisa.
- Efek Kekuatan dan Stamina per poin tidak berubah. Setelah 20 poin, Kelincahan menambah lari 0,5% per poin (sebelumnya 1%) supaya karakter tetap mudah dikendalikan, dan kesempatan menghindar tetap naik.
- Tombol +10 muncul kalau poin yang tersimpan banyak.

## v2.23.0 (24 Desember 2026)

Robot RAKSA dipahat ulang, dua kali lebih besar, dan dikemudikan dari kokpit.

- Kelima robot dibuat ulang dengan pelat zirah berlapis, sendi, piston, roket punggung, dan senjata yang lebih rinci. GARUDA dan GATOTKACA setinggi 18 sampai 20 meter; MACAN, BADAK, dan ELANG berupa robot hewan dengan rangka mekanik yang terlihat.
- Hanggar, kamera, jangkauan senjata, dan musuh ikut diperbesar.
- Pilot naik ke robot dengan tali katrol, masuk lewat pintu kokpit, lalu menyalakan sistemnya. Adegannya bisa dilewati.
- Tombol Kokpit (atau Q) mengganti pandangan dari luar ke dalam kokpit.
- Latihan dan pertempuran besar pindah ke Padang Kristal, di sebelah Pelabuhan Luna.
- Misi Kejar Pencuri Inti sedikit lebih mudah.

## v2.22.2 (24 Desember 2026)

- Akun GM langsung Level 130 dan kelima robot RAKSA terbuka. Diberikan sekali; koin dan progres yang sudah ada tidak berubah.

## v2.22.1 (24 Desember 2026)

- Perbaikan: jembatan putih ke pintu roket PILAR MAS 1 bisa dilewati lagi. Kaki dudukan roket di tanah menghalangi pemain di ketinggian 102 meter, sehingga tulisan "Masuk ke Roket" tidak pernah muncul.
- Lift Menara menurunkan pemain tepat di depan jembatan.

## v2.22.0 (23 Desember 2026)

Petualangan Bulan untuk Level 100 ke atas.

- Perjalanan ke Bulan dengan roket PILAR MAS 1: lepas landas, menghindari batu antariksa, mengorbit, lalu mendaratkan kapal sendiri. Bisa dilewati, dan ada penerbangan pulang.
- Kota Luna Raya di bawah kubah kaca: 16 menara, 8 bangunan layanan, kereta magnet, pelabuhan, tambang helium, ladang surya, dan Hanggar RAKSA. Robot dan drone AI bekerja sendiri di seluruh kota.
- Lima robot tempur RAKSA yang bisa dinaiki, desain asli game ini: GARUDA, MACAN, BADAK, ELANG, dan GATOTKACA. Bisa ditingkatkan di Lab RAKSA.
- Sembilan misi robot, 8 jenis alien Nox, dan 3 boss.
- Cerita Bab 16 sampai 20 dengan 10 warga baru.
- Level maksimal menjadi 130, 12 senjata baru, serta set armor Orbit (Lv 105) dan Kuasar (Lv 118).
- Gravitasi rendah, jetpack, helm kaca, dan pemandu LUMI saat berada di Bulan.

## v2.21.0 (23 Desember 2026)

Semua menu dan tombol di layar ditata ulang.

- Satu jendela untuk satu urusan: Karakter, Tas, Pet, Misi, Teman, Panduan, dan Pengaturan. Pet tidak lagi berada di dalam Tas. Dulu sepuluh tab bercampur di satu panel.
- Tombol Menu membuka halaman berisi semua jendela, toko, layar penuh, dan menu awal.
- Tas berupa petak barang bergambar dengan rincian di samping. Senjata, armor, ramuan, dan kostum dipisah.
- Toko memakai tampilan yang sama, dengan halaman beli dan jual terpisah.
- Layar permainan: kartu pemain dan misi aktif di kiri atas, peta kecil dengan nama tempat dan jumlah pemain online di kanan atas, tombol obrolan di bawahnya, dan satu baris tombol menu. Tombol Naik dan Api hanya muncul bila dapat dipakai.
- Semua saklar (waktu, arah misi, pet, permintaan teman, duel, suara, grafik) dikumpulkan di Pengaturan.
- Emoji di tombol dan judul menu diganti ikon garis yang seragam.
- Tombol komputer: I Karakter, B Tas, P Pet, M Misi, Esc Menu atau tutup.
- Tombol Kamera (kunci kamera) berjajar dengan tombol obrolan, dan saklarnya ada di Pengaturan.

## v2.20.0 (23 Desember 2026)

Kamera bisa dikunci.

- Tombol Kamera di layar (atau K di komputer) memilih kamera bebas atau terkunci. Pilihannya juga ada di menu awal dan diingat di perangkat.
- Saat terkunci, kamera mengikuti pemain dari belakang dan berputar pelan sendiri, dan geseran layar diabaikan. Pemain baru tetap mulai dengan kamera bebas.

## v2.19.0 (23 Desember 2026)

Letak bangunan di semua peta dirapikan seperti area awal.

- Kawasan Pilar Mas: gudang, kelas, cafe, toko, gazebo, dan kanopi berdiri lurus dan tidak lagi saling menembus. Pagar utara menjadi lurus. Jalan paving bertepi menyambungkan semua bangunan, taman tengah menjadi petak yang seragam, dan pohon ditanam berjajar dalam bak batu. Payung, meja piknik, dan buah raksasa diatur berbaris.
- Pangkalan Antariksa: jalan setapak ke Kubah Bulan, sentrifugal, asrama, uji mesin, dan radar, dua taman baru, lampu, dan pohon.
- Kota Petualang: jalan barat dan timur sama lebar dan bertepi, ada jalan ke sarang Naga Limbah, papan misi tidak lagi menimpa bedeng bunga, dan pohon serta batu di Ladang Liar tidak bertumpuk.
- Dunia Seberang: bukit berhutan yang menutupi Puncak Salju dan wilayah lain dipindahkan ke luar peta. Gunung api tidak lagi menimpa sarang Raja Naga Bara. Rumah Desa Cahaya punya jendela dan rangka kayu di semua sisi, tiang lampu tidak menembus atap, dan jalannya bertepi.
- Pulau Langit: pohon tidak lagi menempel pada tenda.
- Informasi: nama dan keterangan sekitar 60 tempat di kawasan ditulis ulang sesuai letaknya sekarang, papan nama melayang tepat di atas bangunannya, petunjuk peti harta diperbarui, dan peta kecil memakai gambar kawasan yang baru.
- Peti harta di belakang Balai Ksatria dipindahkan karena sebelumnya terkubur di dalam bangunan.

## v2.18.0 (23 Desember 2026)

Kamera bebas ke segala arah.

- Geser layar (HP) atau seret mouse (komputer) sekarang bisa melihat sampai lurus ke atas dan hampir lurus ke bawah. Dulu kamera berhenti sebelum bisa mendongak, jadi puncak roket tidak terlihat dari bawah.
- Saat mendongak, kamera tetap di belakang pemain dan tidak menembus tanah. Pemain tetap bisa berjalan sambil melihat ke atas.
- Berlaku juga saat naik mobil, helikopter, naga, dan pet. Saat bertarung kamera tetap diam seperti sebelumnya.
- Geser atas bawah sekarang secepat geser kiri kanan.
- Asap roket menjelang peluncuran tidak bisa lagi membuat permainan macet bila waktu antar gambar sempat mundur.

## v2.17.0 (23 Desember 2026)

Grafik Pangkalan Antariksa dibuat jauh lebih detail.

- Truk tangki, pengangkut roket, dan penjelajah bulan dibentuk ulang: kabin membulat, roda berpelek, kaca, lampu, tangga, dan tangki mengilap.
- Tangki bahan bakar dan tangki bola punya sambungan las, kubah, tangga melingkar, pagar, pipa, dan katup.
- Hanggar, pabrik, pusat kendali, galeri, dan menara mendapat tekstur panel, rusuk baja, jendela, dan perlengkapan.
- Gunung di sekeliling peta menjadi bukit berhutan. Rumput, beton, pohon, semak, pot bunga, dan awan di pangkalan juga baru.
- Mode Ringan menyembunyikan awan dan rumpun rumput, dan mengurangi pohon di luar pagar.

## v2.16.0 (23 Desember 2026)

Pangkalan Antariksa: roket raksasa di sebelah barat Pilar Mas.

- Lahan kosong di barat Pilar Mas menjadi Pangkalan Antariksa dengan 14 area: landasan luncur, menara penangkap, hanggar perakitan, pabrik roket, stasiun bahan bakar, Kubah Bulan, sentrifugal, pusat kendali, galeri, tribun, uji mesin, radar, asrama dan kantin, serta bundaran Bumi. Masuk dari ujung barat jalan depan atau lewat batu teleport.
- Roket PILAR MAS 1 setinggi 124 meter dengan 33 mesin dan menara 146 meter, mengikuti ukuran Starship V3.
- Roket berangkat sendiri tiap 10 menit, atau dimulai pemain lewat Komandan Bayu. Pendorong dan kapalnya pulang dan ditangkap lengan menara. Semua pemain di pangkalan melihat peluncuran yang sama.
- Program Astronot: 8 latihan untuk semua level (jelajah, suku cadang, lompat di gravitasi Bulan, sentrifugal, isi bahan bakar, kuis, dan terbang).
- Pemain yang lulus latihan bisa naik lift, masuk ke roket, lalu terbang mengitari Bumi dan melihat Bulan dari dekat.
- Bab 15 untuk Level 100 menyambungkan cerita ke Misi Bulan, yang dibuat di tahap berikutnya.
- Helikopter dan naga bisa terbang di atas pangkalan.

## v2.15.1 (23 Desember 2026)

Terbang pulang dari Pulau Langit.

- Naga GM dan helikopter bisa pulang dari Pulau Langit: terbang ke atas awan di luar pulau lalu tahan Turun, atau terus terbang melewati batas wilayah. Keduanya muncul di langit Dunia Seberang dan tetap terbang.
- Helikopter sekarang bisa terbang ke Dunia Seberang dan naik ke Pulau Langit (Level 60 ke atas). Dulu helikopter hanya bisa di kawasan Pilar Mas dan Kota Petualang.
- Helikopter yang diparkir di pulau menunggu selama pemain masih di sana.

## v2.15.0 (23 Desember 2026)

Gerakan bertarung, jalan, dan lari dibuat lebih hidup.

- Pemain sekarang bergerak dengan seluruh tubuh: lutut menekuk, pinggul dan dada berputar, siku melipat, kaki melangkah. Dulu hanya bahu yang bergerak.
- Setiap jurus dari 18 jurus punya gerakan sendiri, pas dengan saat jurusnya kena. Serangan biasa mengikuti jenis senjata dan berganti-ganti.
- Gerakan mengikuti keadaan: menghunus senjata di awal, kuda-kuda tiap job, bersiap saat giliran musuh, kena pukul ringan atau berat, menangkis, menghindar, minum, berpikir, lelah saat energi hampir habis, menang, dan kalah.
- Monster menyerang sesuai serangannya: menerjang, berputar, menghentak tanah, melempar, atau menyembur. Lengan dan sayapnya ikut bergerak.
- Langkah kaki mengikuti kecepatan, jadi telapak tidak lagi meluncur di tanah. Lengan mengayun, badan condong saat berlari dan miring saat berbelok. Berlaku juga untuk pemain lain yang dekat.
- Kamera tetap diam selama bertarung dan langkah ke arah lawan tetap pendek.

## v2.14.0 (23 Desember 2026)

Pertarungan dibuat nyaman di mata.

- Kamera diam selama bertarung. Dulu kamera jalan-jalan ikut menimpa kamera tempur dan menoleh mengikuti pemain yang maju mundur, sehingga seluruh layar terayun 6 sampai 9 derajat tiap serangan. Kalau ada tembok atau tribun yang menghalangi, kamera dinaikkan sekali di awal.
- Guncangan layar dihapus.
- Pemain, monster, anak buah, pet, dan Ksatria Bantuan hanya melangkah pendek. Serangan monster dan pet sampai ke sasaran lewat bola tenaga, bukan badan yang melesat bolak-balik. Gerak badan dihaluskan supaya jurus beruntun tidak menyentak.
- Monster yang kena pukul berwarna hangat sesaat, tidak lagi putih menyala. Cahaya jurus, petir, tepi merah saat kena serang, tulisan besar, dan angka kerusakan dilembutkan.
- Sesudah bertarung kamera kembali ke pemain dengan pelan. Berlaku juga untuk duel.

## v2.13.2 (23 Desember 2026)

- Let Your Child's Star Shine (HD Star Course) dikeluarkan dari Mesin Lagu karena bukan lagu. Sekarang ada 11 lagu.

## v2.13.1 (23 Desember 2026)

- Tiga lagu dikeluarkan dari Mesin Lagu: Air Murni dari Sukabumi, Global Hospitality Sukabumi, dan Potensi Masa Depan Anda. Sekarang ada 12 lagu.

## v2.13.0 (23 Desember 2026)

- 🔁 Putar semua lagu di Mesin Lagu: semua lagu tampil bergantian dan berulang dari awal sampai dihentikan. Tombol ⏹ Hentikan ada di bawah layar dan di Mesin Lagu.
- Pemain lain bisa memilih lagu berikutnya; daftarnya lalu berlanjut dari lagu itu.
- Putar semua tetap jalan walau yang menyalakannya keluar. Sesudah itu siapa pun boleh menghentikannya.

## v2.12.1 (23 Desember 2026)

- Akun GM langsung menjadi level 100 dengan 10 juta koin dan poin kemampuan untuk setiap level yang ditambahkan. Diberikan sekali; akun lain tidak berubah.
- Jumlah koin ditampilkan dengan pemisah ribuan.

## v2.12.0 (23 Desember 2026)

- 14 lagu baru di Mesin Lagu, jadi 15 lagu Pilar Mas, HD Star, Hydro Pilar Mas, dan Global Hospitality Sukabumi. Lima musik instrumental sementara dikeluarkan dari daftar.
- Lirik tampil untuk 13 lagu. Waktunya dicocokkan dengan suara penyanyi. Liburan Keluarga Cerah tidak punya lirik, dan lirik Soda Lemon belum bisa dicocokkan.
- Lirik Hari Spesialmu di Pilar Mas kini pas dengan nyanyiannya, tidak lagi mengikuti waktu di videonya.
- Gerak band di lagu balada mengikuti tempo yang pelan (`"lambat":1` di `src/suara/lagu.json`).

## v2.11.2 (23 Desember 2026)

- Naga GM tidak lagi hilang saat server akun tidak terjangkau. Setelah server pernah menyetujui akunnya, izinnya diingat di perangkat itu selama akunnya masih masuk.

## v2.11.1 (23 Desember 2026)

- Lagu pertama Pilar Mas di Mesin Lagu: 🎂 Hari Spesialmu di Pilar Mas, lagu ulang tahun (2:40).
- Lirik ikut tampil di layar LED panggung dan di bawah layar pemain. Lirik tiap lagu ditulis di `src/suara/lirik/ID.lrc`.

## v2.11.0 (23 Desember 2026)

Konser Pilar Mas: pertunjukan di Panggung Hiburan dengan lagu yang dipilih pemain.

- Mesin Lagu di depan panggung (atau tombol Pilih lagu konser saat dekat panggung) membuka daftar lagu. Lagu berikutnya bisa diantrekan selagi konser berjalan.
- Band enam orang: vokalis, gitaris, basis, drummer, pemain keyboard, dan pemain angklung. Gerak band, lampu, layar LED, dan penonton mengikuti ketukan dan kekuatan lagunya.
- Suasana di sekitar panggung meredup selama konser, lalu ada asap, confetti, dan kembang api di puncak lagu.
- Tombol 💃 Joget dan 🎥 Kamera konser. Bergerak menghentikan keduanya.
- Semua pemain online menonton lagu yang sama di detik yang sama. Volume lagu mengikuti jarak ke panggung dan pengaturan Musik latar.
- Lagu baru ditambah dengan `src/suara/olah_lagu.py`; untuk sementara daftarnya berisi 5 musik game.

## v2.10.0 (23 Desember 2026)

Semua perlengkapan pemain dibuat ulang, dan tiap bagian bisa ditampilkan atau disembunyikan.

- Model baru untuk 42 senjata, 8 helm, 8 zirah, 8 perisai, 7 sepatu, dan 5 kostum (Sayap Peri, Sayap Naga Api, Sayap Nebula, Jubah Pahlawan, Mahkota Bintang). Logamnya memantulkan cahaya, permatanya menyala, dan pantulannya meredup di malam hari.
- Zirah kini punya pelindung bahu, lengan, pinggang, dan paha yang ikut bergerak bersama badan.
- 🎒 Tas → 🧒 Profil: cermin yang bisa diputar, dan tombol Tampil/Sembunyi untuk Senjata, Helm, Zirah, Perisai, dan Sepatu, juga semuanya sekaligus. Kekuatan tidak berubah, pemain lain melihat pilihan yang sama, dan senjata tetap terlihat saat bertarung.
- Toko dan Tas menampilkan gambar asli tiap barang, bukan emoji.
- Pemain lain, patung toko, dan mode Ringan memakai model yang lebih ringan supaya HP tetap lancar.

## v2.9.1 (23 Desember 2026)

- Di HP kecil yang dipegang tegak, tombol Naik pet tidak lagi menutupi tombol lompat.
- Di jendela komputer yang pendek, tombol Naik dan Api pindah ke kolom kedua supaya tidak keluar layar.

## v2.9.0 (23 Desember 2026)

Pulau Langit: kepulauan terbang untuk Level 60 sampai 100.

- Enam pulau di atas lautan awan, dihubungkan jembatan marmer: Kota Mega (kota aman), Taman Sakura (Lv 60–70), Lembah Petir (Lv 70–80), Reruntuhan Emas (Lv 80–90), Rimba Bintang (Lv 90–100), dan Istana Nebula. Luas yang bisa dijelajahi sekitar 83.000 m². Tiap pulau punya langit, tanaman, air terjun, dan cuaca sendiri.
- Jalan naik: Gerbang Langit di utara Desa Cahaya mulai Level 60, 5 Batu Teleport baru, atau terbang dengan naga GM ke pulau yang terlihat di atas desa.
- Level maksimal 100. Kebutuhan XP Level 1–60 tidak berubah.
- 12 monster baru, 4 Ketua, dan 4 boss: Paus Plastik (70), Kraken Kabel (80), Kolosus Emas (90), Kaisar Naga Nebula (100).
- Set Awan dan senjata Level 65, Set Nebula dan senjata Level 85, dan 2 kostum hadiah boss.
- 4 bab misi baru (Bab 11–14) dengan penunjuk jalan, 4 Peti Langit, dan 3 warga: Nyi Mega, Mang Angin, Teh Embun.

## v2.8.1 (23 Desember 2026)

- Masuk akun di level maksimal tidak lagi mengganti progres perangkat diam-diam. Kalau level dan XP sama tetapi isinya berbeda, pemain memilih progres mana yang dipakai.
- Kalau sesi akun berakhir saat bermain, muncul pemberitahuan bahwa progres hanya tersimpan di perangkat ini.

## v2.8.0 (23 Desember 2026)

Naga Limbah jadi tunggangan terbang khusus GM.

- Model naga baru yang lebih detail (`src/rpg/e_model_pet_naga.js`): sisik, tanduk beruas, rahang yang membuka, sayap dua sendi, ekor empat ruas, perhiasan emas, dan pelana zamrud.
- Terbang sampai 130 m (`src/rpg/hz_zterbang.js`). Komputer: Spasi naik, C turun, Shift lebih cepat, F api, R mendarat dan turun. HP: tombol Naik, Turun, dan Api.
- Semburan api hijau menyapu kiri dan kanan. Monster biasa yang terkena hilang 45 detik tanpa memberi XP atau koin; boss tidak terpengaruh.
- Naga ikut menyembur saat membantu bertarung, dan pemain lain dengan versi ini bisa melihatnya.
- Hanya akun GM yang sesinya diterima server akun yang bisa memakainya. Boss Naga Limbah di sarangnya tetap ada.
- Tombol Naik/Turun pet tidak lagi menutupi tombol Teman.

## v2.7.1 (23 Desember 2026)

- Misi "Kalahkan 1 Boneka Latihan" sekarang selesai setelah pemain menang melawan boneka. Sejak v2.4.0 kemenangan itu tidak dihitung, jadi pemain baru tertahan di misi kedua.

## v2.7.0 (23 Desember 2026)

Berteman dan saling membantu.

- Tombol baru **👫 Teman**: ajak pemain online berteman, lihat teman yang online, tempatnya, dan apa yang sedang ia lakukan.
- **Datang**: langsung pindah ke tempat teman di mana pun, termasuk Dunia Seberang. Ada tombol untuk kembali ke tempat semula.
- Kalau teman sedang melawan monster atau boss, tombolnya menjadi **Bantu** dan pemain langsung ikut bertarung sebagai party.
- **🆘 Panggil teman** di layar pertarungan dan di tab Teman: semua teman yang online mendapat kartu ajakan.
- Dekati pemain lain lalu tekan AJAK untuk berteman, berduel, atau menyapa.
- Teman tampil sebagai titik hijau di peta kecil. Daftar teman ikut tersimpan di akun (paling banyak 30).
- Permintaan teman bisa ditolak atau dimatikan, dan teman bisa dihapus.
- Nomor v2.6.0 disimpan untuk server main bareng (PR 35).

## v2.5.2 (23 Desember 2026)

- Kalau pemain memilih sendiri mode grafik Tinggi, ketajaman gambar tidak lagi diturunkan otomatis.

## v2.5.1 (23 Desember 2026)

Lebih ringan di HP.

- Ribuan bentuk penyusun bangunan digabung per bahan (`src/rpg/gz_zzzz_gabung.js`). Perintah gambar tiap bingkai turun dari 3.300-5.600 menjadi 650-1.100 dengan tampilan yang sama.
- Benda kecil, warga, dan monster yang jauh tidak digambar.
- Mode grafik baru **Ringan**: tanpa bayangan, jarak pandang lebih dekat, 340-540 perintah gambar.
- HP dengan memori kecil langsung memakai mode yang sesuai. Kalau gambar tetap patah-patah, ketajaman lalu mode grafik diturunkan sendiri, kecuali pemain memilih modenya sendiri.

## v2.5.0 (23 Desember 2026)

Semua kendaraan dibuat ulang dan bisa dikendarai.

- Model baru: Mobil Keluarga, Minibus Pilar Mas, Mobil Sport, Pickup Hydro, Mobil TIV, dan Helikopter PM-01 (`src/rpg/e_model_kendaraan.js`).
- Empat mobil parkir yang dulu hanya pajangan sekarang bisa dinaiki. Tiap mobil punya laju, tarikan, dan kelincahan sendiri.
- Tombol NAIK muncul dari semua sisi kendaraan. Dulu TIV tidak bisa dinaiki dari depan atau belakang.
- Roda berputar dan berbelok, badan miring saat menikung, debu saat ngebut, lampu sorot di malam hari, klakson, dan penunjuk laju.
- Mobil yang terjepit bisa keluar lagi. Kendaraan yang ditinggal jauh kembali ke tempat parkirnya setelah 45 detik.
- Pemain lain melihat mobil yang benar (presence `k`); versi lama menampilkannya sebagai TIV.
- Pickup Hydro dipindah ke halaman terbuka di dekat lingkaran antar galon, karena letak lamanya menembus tangga panggung.
- Peliharaan ikut naik selama berkendara.

## v2.4.2 (23 Desember 2026)

- Game memeriksa versi terbaru sendiri (`versi.json`). Di menu awal langsung dimuat ulang; saat bermain muncul tombol "Versi baru siap". Setiap rilis wajib menyalin `game/versi.json` bersama `game/index.html`.

## v2.4.1 (23 Desember 2026)

- Semua jajanan (Kedai Es Krim, Cafeteria, Raja Coffee, Pasar Seni) dibayar dengan koin petualang, 5 sampai 18 koin. Uang saku tak terbatas dihapus.
- Energi dari jajanan mengikuti harganya: 20 + 2 × harga.
- Kalau koin kurang, penjual memberi tahu harga dan sisa koin.

## v2.4.0 (23 Desember 2026)

Tantangan, party, dan alur misi.

- Naik level lebih lama: kebutuhan XP = 6 monster selevel di Lv 1, 28 di Lv 20, 75 di Lv 50. Akun lama tetap level, koin, dan barangnya; persentase batang XP dipertahankan.
- Darah dan serangan semua musuh dihitung ulang dengan simulasi pemain selevel (`src/rpg/gz_zzz_imbang.js`). Kekuatan boss tetap, tidak naik setelah dikalahkan.
- 9 Ketua baru, satu di tiap tempat berburu, untuk 2 ksatria. Boss sarang untuk 2 sampai 3 ksatria.
- Semua monster bisa dilawan bersama; bonus XP party +25% per teman, maksimal +50%. Tombol Panggil teman dan Ksatria Bantuan (dibayar koin, pertama kali gratis di Raja Gumpal).
- Koin lebih sulit: monster setengahnya, bintang +1 dan muncul lagi setelah 3 menit. Ramuan dibatasi 3 per pertarungan, 5 saat melawan boss.
- 10 bab misi berurutan (75 langkah, `src/rpg/h_zkisah.js`) menggantikan daftar kisah lama, dengan panah di tanah, cahaya tujuan, rute di peta kecil, dan tab Panduan.
- Perbaikan: monster tidak lagi tetap putih setelah diserang; tulisan RAJA COFFEE PILAR MAS tidak terpotong di perangkat tanpa font Georgia.

## v2.3.2 (23 Desember 2026)
- Kak Nara (kasir) dan Pingo kembali di kedai es krim. Sebelumnya mereka tertinggal di letak lama kedai.
- Empat pedagang baru di lapak Pasar Seni.
- Tiang lampu di badan jalan, tempat parkir, dan lorong kanopi dipindah ke tepi atau dihapus.
- Peliharaan yang berdiri di dekat pemain tidak lagi merebut tombol Bicara dari pedagang atau warga.

## v2.3.1 (23 Desember 2026)
- Logo 3D Pilar Mas dari poster dipasang di menu utama, di atas gerbang masuk, dan di papan kolam (`game/logo-pilarmas.webp`).

## v2.3.0 (23 Desember 2026)
- Tata letak kawasan Pilar Mas dirapikan mengikuti foto udara: promenade dari Rumah Adela ke bundaran air mancur, lalu lurus ke gerbang.
- Bangunan menghadap jalan: masjid, kedai, cafeteria, Gedung Praktek GHS, Kantor GHS, dan saung bambu.
- Bangunan yang kurang ditambahkan: kantor, gudang & bengkel Hydro, joglo, kelas HD Star, cafe & resto, toilet, menara air, garasi, kamar bilas & ganti, saung kolam, pasar seni, dan lain-lain.
- Pagar kawasan, tembok parkiran/kolam, jalan depan, dan halaman selatan tersambung dan tidak bisa ditembus. Jalan masuk hanya lewat gerbang.
- Alas paving, aspal, rumput, petak taman, lampu, bangku, papan arah, serta pohon dan kelapa yang lebih rinci.
- Sarang Rawa Plastik & Benteng Asap serta tempat berburu Taman Botol, Rawa Oli, dan Bukit Asap digeser supaya tidak menutup jalan.

## v2.2.0 (23 Des 2026)
- Pengaturan **Grafik** dan **Efek visual**, masing-masing Tinggi atau Normal (menu awal dan Tas → Profil → Pengaturan). Disimpan per perangkat; HP yang lebih lemah mulai dari Normal.
- 18 jurus job dan semua serangan memakai efek baru: api, asap, percikan, petir bercabang, lingkaran sihir, retakan tanah, dan cahaya.
- Setiap senjata punya unsur sendiri (daun, baja, pelangi, bintang, es, petir, cahaya, api, bayangan, bunga, racun): serpihan, kilatan bilah, dan jejak ayunan. Terlihat juga pada pemain lain.
- Semua NPC dan karakter lama dibuat ulang: wajah, rambut, jari, baju, dan perlengkapan. Mereka berkedip dan menoleh.

- **v2.1.0**: **Karakter keluarga**: semua karakter lama dirapikan dalam satu tombol di menu utama dan dikunci dengan kode keluarga. Pemain biasa memakai avatar buatannya; yang belum punya mendapat avatar siap pakai. Izin ikut akun ke perangkat lain. Menu utama tidak lagi bergeser ke samping di HP.
- **v2.0.1**: Perbaikan: kaki pemain tidak lagi berputar seperti baling-baling saat menunggangi Pelangi atau Dodo, termasuk pada pemain lain. Penunggang sekarang duduk dengan kaki di kedua sisi pelana, dan langkah semua pet dibuat lebih pelan dan halus.
- **v2.0.0**: **Model pet & monster dibuat ulang**, lebih halus dan detail: 4 pet (Mochi, Bobo, Pelangi, Dodo), 22 monster, dan 8 boss. Badan dipahat jadi satu kulit mulus tanpa sambungan kotak, dengan sisik, bulu, batu, atau retakan lava; mata, gigi, cakar, tanduk, mahkota, dan sayap dibuat ulang. Sayap, ekor, kaki, dan tangan monster sekarang bergerak. Dodo sekarang berjalan dengan dua kaki. Bentuk rinci hanya dihitung untuk monster yang dekat; yang jauh memakai versi ringan. Kekuatan monster, simpanan, dan format jaringan tidak berubah. Kode: `src/rpg/e_model.js` (alat pahat), `e_model_pet.js`, `e_monster.js`.
- **v1.9.2**: Barang yang tidak dipakai bisa **dijual** di Tas: senjata, armor, dan kostum yang dibeli. Harga jual setengah dari harga beli ditambah koin tempa, dan setengah Batu Tempa kembali. Barang yang sedang dipakai dan kostum hadiah tidak bisa dijual; tombol harus ditekan dua kali supaya tidak terjual tanpa sengaja.
- **v1.9.1**: Perbaikan: di Dunia Seberang, tunggangan, pet, dan semua perlengkapan pemain tidak lagi hilang. Tombol Tas tidak lagi menutupi peta kecil di HP, dan sambungan jalan di depan gerbang dirapikan.
- **v1.9.0**: **Dunia Seberang & job kesatria**. Benua baru di utara Kota Petualang lewat **Gerbang Seberang**: Hutan Kristal (Lv 24–32), Gurun Rongsok (32–40), Puncak Salju (40–50), Kawah Bara (50–60), dengan Desa Cahaya di tengahnya. 12 monster dan 4 boss baru beranak buah (Ratu Jaring Nilon, Raksasa Rongsok, Yeti Styrofoam, Raja Naga Bara); kekuatannya tetap, tidak naik setelah dikalahkan. **6 job** (Pendekar, Penjaga, Pemanah, Penyihir, Tabib, Ninja), masing-masing dengan bakat, 3 jurus beranimasi, dan tingkat mahir 1–10; pilihan pertama gratis mulai Lv 5. 24 senjata job, 3 set armor dengan bonus set, tempa armor, dan tempa sampai +10 dengan Batu Tempa. Level maksimal 60. Fitur baru: 7 Batu Teleport, papan buronan, 8 Peti Kuno, Ramuan Super, 7 bab kisah lanjutan, prestasi baru, dan 2 kostum hadiah boss. Progres lama tetap dipakai. Duel tidak berubah: kekuatan semua pemain tetap sama. Job dan level pemain lain terlihat bila keduanya memakai versi ini (presence `x`).
- **v1.8.0**: **Duel antar pemain**. Dekati pemain lain lalu tekan DUEL, atau pilih lawan di Tas → ⚔️ Duel. Yang diajak bisa menerima atau menolak (penolakan menahan ajakan orang yang sama 30 detik, dan ajakan bisa dimatikan). Duel berlangsung di **Gelanggang Duel** baru, tiga ring di dekat titik awal, dan bisa ditonton pemain lain. HP (120) dan kekuatan semua pemain dibuat sama, jadi level dan perlengkapan hanya tampilan. Empat jurus: Serang, Semprot/Sihir (2 ⚡), Jurus Pintar (kuis), Tahan. Giliran 15 detik; yang mulai belakangan sudah dalam posisi bertahan. Yang kalah tidak kehilangan apa pun dan tetap dapat XP; hadiah penuh untuk 5 duel pertama tiap hari. Bisa menyerah, duel lagi, dan duel berhenti sendiri bila lawan terputus. 3 prestasi baru. Kedua pemain perlu memakai versi ini (presence `u`, lihat `src/rpg/hw_duel.js`).
- **v1.7.0**: **Buat avatar sendiri** di layar awal. Layar studio 3D dengan 13 kategori: 8 avatar siap pakai, bentuk tubuh, wajah, mata, alis, hidung, mulut, riasan, 21 gaya rambut & hijab, baju, bawahan, sepatu, dan aksesori. Semua warna bisa dipilih bebas, ukuran dan letak bagian wajah diatur dengan penggeser, dan gambar tiap pilihan dirender langsung dari avatar pemain. Ada Acak, Urungkan, putar, dan perbesar. Avatar tersimpan bersama progres (ikut akun), memakai semua animasi, senjata, zirah, dan kostum, serta terlihat oleh pemain lain.
- **v1.6.1**: **Pemain lain tampil sama seperti di layarnya sendiri**. Sebelumnya hanya karakter, posisi, dan animasi yang dikirim, jadi di layar teman tidak ada senjata, helm, zirah, perisai, sepatu, kostum, maupun peliharaan. Sekarang semuanya ikut terlihat, termasuk saat menunggangi Pelangi atau Dodo (presence `q`, lihat `src/rpg/hy_teman.js`). Kedua pemain perlu memakai versi ini.
- **v1.6.0**: **Musik & suara baru** (dibuat di ElevenLabs), menggantikan bunyi "bip" sintetis. 8 musik latar yang berganti sendiri: layar awal, siang, malam, area kolam, Kota Petualang, tempat berburu & sarang boss, pertarungan, dan boss. Lagu pendek untuk menang, kelelahan, naik level, dan misi selesai (musik latar otomatis mengecil). 33 efek dengan beberapa variasi: serangan, tangkis, sihir, raungan boss, koin, peti, tempa, langkah di rumput/batu, renang, suara tiap pet, dan lainnya. Suasana: burung siang, jangkrik malam, riak kolam, helikopter, mesin mobil, pancuran. Volume musik dan efek diatur terpisah di Tas → Profil, tombol cepat di layar awal. Musik mengecil saat mic atau obrolan suara aktif dan berhenti saat game disembunyikan. Pemain yang dulu mematikan suara tetap hening.
- **v1.5.2**: Saat login, kalau progres di perangkat lebih tinggi daripada yang di akun, pemain memilih dulu mana yang dipakai.
- **v1.5.1**: Perbaikan login akun: huruf besar/kecil dan spasi di awal/akhir kata sandi tidak lagi membuat login gagal (keyboard HP sering menambahkannya), kata sandi terlihat saat mendaftar, dan nama akun + kata sandi ditampilkan bersama kode pemulihan. Akun lama tetap bisa masuk.
- **v1.5.0**: **Akun lintas perangkat**: daftar dengan nama akun + kata sandi (tanpa email), lalu masuk dari perangkat mana pun untuk melanjutkan level, koin, senjata, pet, misi, karakter, dan nama. Progres tersimpan otomatis tiap 90 detik dan saat game ditutup/disembunyikan; tetap bisa main saat internet putus. Kalau dua perangkat punya progres berbeda, pemain memilih yang dipakai. Kode pemulihan untuk lupa kata sandi. Main sebagai tamu tetap bisa. Kata sandi diubah jadi kunci PBKDF2 di browser dan hanya hash yang disimpan; 8 kali salah mengunci login 10 menit. Server: workflow n8n "GAME · Akun Pilar Mas" + tabel `game_akun` (maks. 800 akun, 12 KB per akun). Hanya di versi github.io; di aplikasi Claude tampil tautan ke versi web karena artifact tidak boleh menghubungi server lain.
- **v1.4.0**: **Tempat berburu bertingkat**: Padang Latihan (Lv 1–7) ditambah Taman Botol (Lv 8–12, barat), Lorong Kardus (Lv 12–16, timur dekat kolam), Rawa Oli (Lv 16–20, barat laut), dan Bukit Asap (Lv 20–26, tenggara). Tiap tempat punya papan level dua sisi, lingkar batas berbendera, dan papan nama. 6 monster baru dengan model & pesan edukasi sendiri: Botol Kaca Retak (Lv 9), Kardus Basah (Lv 11), Ban Bekas (Lv 14), Siluman Oli (Lv 17), Baterai Bocor (Lv 20), Gumpalan Asap (Lv 24). Peringatan bila melawan monster jauh di atas levelmu. Daftar tempat berburu dan kecocokannya di Tas → Misi.
- **v1.3.0**: **Boss sarang bertingkat**: Ratu Plastik (Lv 15, Rawa Plastik di parkir utara, 2 anak buah), Naga Limbah (Lv 22, Lembah Limbah di Kota Petualang, 3 anak buah + memanggil bala bantuan), Kaisar Asap (Lv 28, Benteng Asap di alun-alun selatan, 4 anak buah). Tiap sarang punya lantai rune, pilar kristal, gerbang berpapan nama, dan hiasan sesuai tema. Raja Gumpal tidak berubah. **Anak buah**: melindungi boss (kerusakan ke boss ½ selama masih ada), ikut menyerang tiap giliran, bisa dipilih sebagai sasaran; Semprot/Sihir mengenai semua musuh, Jurus Pintar menembus perisai. **Mode party**: semua pemain yang melawan boss sarang yang sama otomatis jadi party lewat multiplayer: darah boss dibagi, serangan teman terlihat, serangan boss terbagi ke anggota, serangan +10% per teman, hadiah +20% XP. **Peliharaan**: tab 🐾 Pet; 4 pet (Mochi kucing, Bobo anjing, Pelangi kuda poni, Dodo dino hijau), makanan pet & rasa kenyang, tingkat akrab, pet kenyang ikut menyerang tiap giliran, pet besar bisa ditunggangi (tombol Naik / R, lari lebih cepat tanpa energi). Daftar sarang boss di tab Misi; prestasi baru.
- **v1.2.1**: Tata letak khusus layar landscape yang pendek (tinggi di bawah 430px, mis. game di dalam aplikasi Claude Android): kartu pemain hanya level, koin, bar, dan misi aktif; tombol ikon kecil berjajar di atas samping peta; joystick dan tombol aksi lebih kecil. Tombol ⛶ Penuh untuk masuk/keluar layar penuh; game mencoba layar penuh saat Mulai dan memberi petunjuk bila aplikasi memblokirnya.
- **v1.2.0**: **Layar tempur baru** ala game mobile: bar HP monster di atas, kartu pemain di kiri bawah, tombol jurus melingkar di kanan bawah (Serang, Semprot/Sihir, Pintar, Ramuan), tombol Kabur, penanda giliran, kuis Jurus Pintar dengan batas waktu 15 detik, layar Menang/Kelelahan. **Animasi & efek**: ancang-ancang lalu tebas dengan lintasan cahaya, hit-stop, guncangan kamera, monster terpental & berkilat putih, angka kerusakan meletup, semprotan air berbusur + cipratan, bintang sihir terbang + ledakan bintang, tiang cahaya & petir Jurus Pintar, ramuan dengan kilau hijau, monster ancang-ancang lalu menerjang, perisai biru saat menangkis, bintang pusing, monster berputar lenyap + koin terbang. Kamera tempur otomatis membingkai pemain dan monster. Keyboard: 1-4/Spasi jurus, Esc kabur. **Tata letak landscape**: HUD ringkas di kiri atas, tombol jadi ikon bulat di bawah peta kecil, layar penuh + kunci landscape saat Mulai (jika perangkat mengizinkan), ajakan memutar HP saat main tegak.
- **v1.1.1**: **Peliharaan bisa disembunyikan**: pilihan Peliharaan 🐱 Tampil/Sembunyi di layar awal & menu (tombol ☰ Misi). Pilihan tersimpan di perangkat (`pilarmas-peliharaan`). Saat Mochi disembunyikan, misi harian "Elus Mochi" tidak dipilih.
- **v1.1.0**: **Layar awal baru** yang lebih rapi: lambang Pilar Mas, daftar fitur, kartu Profil Pemain (nama, avatar, level, gelar, koin, prestasi), karakter bisa digeser ke samping, progres misi divisi ringkas (bisa dibuka), tombol Mulai besar. Di layar lebar tampil dua kolom. **Satu server untuk semua pemain**: kolom kode room dihapus, semua pemain otomatis masuk dunia yang sama (kode room lama di perangkat diabaikan). Panel kiri atas di HP dibuat lebih ringkas.
- **v1.0.0**: **Kota Petualang & dunia RPG** untuk menyemangati anak-anak. Kota bertembok baru di utara Kolam Dewasa (gerbang batu raksasa, jembatan, menara, obor, bendera, alun-alun dengan air mancur patung ksatria emas) berisi **Balai Ksatria** (Kapten Raka, papan misi), **Pandai Besi Pak Gatot** (tungku, landasan, cerobong berasap), **Zirah Kencana** (Bu Sekar), **Menara Ajaib** (Kak Laras, kristal melayang), **Wisma Bintang** (istirahat isi energi gratis), **Arena Ksatria** (Pelatih Bima, boneka latihan) dan **Ladang Liar** berisi monster sampah. Sistem RPG: level 1-30 dengan gelar, XP, energi, koin bintang, poin keahlian (Kekuatan, Stamina, Kelincahan), 6 senjata (pedang kayu sampai Pedang Cahaya Pilar Mas), helm, zirah, perisai dan sepatu (3 tingkat, bisa ditempa +5), kostum (balon, aura, jejak, sayap, jubah, mahkota), ramuan. Perlengkapan tampil di semua karakter. Pertarungan bergiliran melawan monster sampah dengan Jurus Pintar (kuis pengetahuan & kebersihan), boss **Raja Gumpal** (perlu Level 6), 8 peti harta dengan petunjuk, 44 bintang untuk dikumpulkan, alur cerita 9 bab, misi harian + hadiah login beruntun, 24 prestasi. Misi divisi, jajan, dan menyapa warga juga memberi XP/koin. Panel Tas (tombol 🎒 / B), HUD level & energi, penanda di minimap. Progres RPG tersimpan di perangkat (`pilarmas-rpg-v1`).
- **v0.9.4**: Gerbang Tengah dipindah ke posisi yang benar di peta (sesuai koreksi udin), zona dan banner Swimming Club disesuaikan.
- **v0.9.3**: **Gerbang Tengah** antara parkiran dalam dan area kolam (sesuai foto udin): tembok pemisah (pagar kawat di utara, tembok mural gurun-kaktus di selatan), pilar biru, pintu besi berpapan kayu dengan ukiran, satu daun terbuka, lengkung tanaman merambat berbunga putih, banner jerapah "Ukur Tinggimu Disini", papan peta kawasan, Harga Sewa, banner Swimming Club, bangku, kerucut, tong sampah hijau. Zona baru "Gerbang Tengah".
- **v0.9.2**: **Tata letak dikunci** (`LAYOUT_LOCK=true`): semua pemain memakai DEFAULT_LAYOUT, tata letak simpanan di perangkat diabaikan, tombol Mode Tata Letak disembunyikan. Ubah ke false untuk membuka lagi.
- **v0.9.1**: **Gerbang depan & dalam sesuai foto**: kompleks gerbang (kanopi bendera biru, LED "SELAMAT DATANG DI PILAR MAS", papan awan "PILAR MAS Edu Wisata Kolam Renang", loket, panah KOLAM RENANG / KANTOR GHS) dan area dalam (kanopi bendera, mushola/Learning Center, papan arah hijau, patung panda) dipindah ke gerbang selatan peta baru. Papan HD Star di gerbang dihapus; papan splash baru "PILAR MAS Kolam Renang Keluarga" di dalam.
- **v0.9.0**: **Peta baru dari foto udara Pilar Mas** (peta-pilarmas.jpg): batas kawasan, gerbang selatan + kanopi bendera, kolam (Kolam 8, Kolam Tengah, Kolam Dewasa, Kolam Bayi), pohon, payung, lampu, minimap, zona, warga, misi, mobil TIV & helikopter dipindah sesuai foto. Semua bangunan ditata ulang lewat DEFAULT_LAYOUT sesuai pin dari udin; Masjid, Rumah Adela & kedai es krim di luar gerbang; Kantor Pilar Mas Group di samping mushola; Menara Pandang di atas aula. Kunci tata letak simpanan diganti ke v2.
- **v0.8.1**: **Mode Tata Letak 3D** (Menu → 🏗️ Mode tata letak): ketuk bangunan lalu geser langsung di dunia 3D, putar per 15°, grid 1 m, urungkan, posisi asli, pilih dari daftar, zoom (cubit/scroll), Simpan (tersimpan di perangkat) dan Salin kode (kirim ke Claude untuk dipasang permanen). Penghalang, lantai atap & tangga ikut pindah/berputar. Format kode kini [geserX, geserY, putaran°].
- **v0.8.0**: **Helikopter PM-01** yang bisa diterbangkan, di landasan H dekat mobil TIV. E naik/turun, Spasi naik, Shift/C turun, W/S maju-mundur, A/D belok; di HP ada tombol NAIK/TURUN. Tampil ketinggian & kecepatan, bisa mendarat di atap. Pemain lain melihat helikopter terbang. Tombol aksi di HP kini berlabel NAIK/KELUAR/PAKAI sesuai konteks.
- **v0.7.3**: Karakter baru **Adela dewasa**: rambut hitam panjang berponi tipis, kardigan rajut pink bermotif bunga timbul dan kancing krem, jeans lebar biru muda, sneakers pink-putih. Rig & 9 animasi sama dengan Adela (build_adela_dewasa.py). Adela yang lama tetap ada.
- **v0.7.2**: Tombol 💬 Chat dan 🎤 Mic langsung tampil di HP.
- **v0.7.1**: Chat teks (tombol 💬 / T) dan obrolan suara (tombol 🎤, makin jauh makin pelan) antar pemain di room yang sama. Suara hanya di versi GitHub Pages.
- **v0.7.0**: Multiplayer untuk semua pemegang link: versi GitHub Pages memakai sinkron P2P (WebRTC, Trystero + relay Nostr publik, tanpa akun/server). Di claude.ai tetap memakai room bawaan.
- **v0.6.4**: Adela tampil baru sesuai lembar karakter: rambut hitam sebahu berponi, kaus biru muda bergambar kelinci & balon, jeans lebar, sandal slide krem. Model dibangun ulang dengan build_adela.py (rig & 9 animasi tetap). FBX UE5 belum diperbarui.
- **v0.6.3**: Bulan tampil baru (rambut cokelat panjang, kaus es krim lengan ruffle, jogger pink, sepatu velcro).
- **v0.6.2**: Nama kembar diganti: tamu Bintang jadi Dimas, penjaga kolam Adam jadi Bang Asep, Adela kecil jadi Alya.
- **v0.6.1**: Karakter baru **Bintang**, anak pemain bola (rambut hitam lebat, jersey hitam bintang emas & nomor 7, manset biru/merah, celana hitam strip merah, kaus kaki putih, sepatu hitam). Tamu Bintang di pilihan karakter jadi "Bintang (tamu)".
- **v0.6.0**: Multiplayer online (pemain lain terlihat di dunia yang sama, kode room untuk main bareng, tombol 👋 Sapa / tombol Q, titik pink di minimap) dan pilih karakter: 24 karakter dari dalam game (Adela, Adam & Adela kecil, Pingo, Sakil, Bulan, Adel, Nabil, Adam, kasir, tamu, pengunjung). Artifact baru: https://claude.ai/artifact/EXou1mq5tyzX5wFa49wtmK
- **v0.5.4**: Perbaikan penghalang tak terlihat (lingkaran ±17 m) di sekitar bangunan model GLB: Saung Pelangi, masjid, aula, mushola, wahana kolam.
- **v0.5.3**: Kantor Global Hospitality Sukabumi sesuai foto: 2 lantai, balkon & 2 tangga, lobi resepsionis (Kak Sinta), F&B Service Laboratory, kolam koi.
- **v0.5.2**: Panggung hiburan + Menara Pandang Pilar Mas Sukabumi, bisa dinaiki; istana balon digeser.
- **v0.5.1**: Raja Coffee Pilar Mas dua lantai, tangga merah, rooftop, penjual Bu Ratna.
- **v0.5.0**: Depot Hydro Pilar Mas sesuai foto.
- **v0.4.9**: Mobil TIV bisa dinaiki dan dikendarai, dengan paku jangkar.
- **v0.4.8**: NPC anak Adam & Adela berhelm balon.
- **v0.4.7**: Pilarmas Cafeteria sesuai foto, menu makanan & minuman.
- **v0.4.6**: Uang saku Adela tak terbatas.
- **v0.4.5**: Adela bisa mandi, cuci tangan, dan tidur di rumah (3 animasi baru).
- **v0.4.4**: Kedai Pilar Mas Ice Cream & Tea, maskot Pingo, sistem belanja.
- **v0.4.3**: Kucing Mochi.
- **v0.4.2**: Rumah Adela yang bisa dimasuki.
- **v0.4.1**: Perbaikan bangunan hitam (normal & warna vertex).
- **v0.4.0**: Adela menjadi karakter utama (model 3D + rig + animasi).
- **v0.3.x**: Gerbang & kanopi dalam sesuai foto, model GLB dari paket asset, kamera anti-tembus.
