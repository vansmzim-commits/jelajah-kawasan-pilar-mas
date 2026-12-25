# Panduan Ras: Segara, manusia ikan di bawah laut Pilar Mas

> Status: **v2.91.0 sudah dibangun**: model bangsa, kota Karang Gema, tujuh langkah cerita, empat kegiatan dan pesta penutup, pelampung dan kerang terompet di pantai. Belum dibangun: monster laut (bagian 6), misi sampingan (bagian 8), Bab 13 di halaman Petualangan, Tiup sebagai teman jalan, dan badan bangsa untuk pemain.
> Bentuk panduan ini mengikuti susunan data rumah bangsa yang sudah ada (contoh: Arus Balik di `hz_zzzzzz_zzzzzzzzz_y7_triton.js`): nama dan sambutan, warga, langkah cerita, kegiatan, lagu, fakta, lalu kaitannya dengan Petualangan Dua Belas Nada.

## 0. Ringkasan

**Segara** adalah bangsa manusia ikan yang tinggal di **Karang Gema**, kota terumbu di dasar laut Pantai Pilar Mas. Mereka berdiri tegak seperti manusia, tetapi bersirip mahkota, berinsang, dan berenang secepat ikan. Raja mereka, **Prabu Arung**, memegang **Trisula Tiga Arus** dan bisa merasakan getaran bumi dari dasar laut, mirip Poseidon sang Pengguncang Bumi dalam mitos Yunani.

Sejak HAMPA mencicipi suara Bumi (Bab 1, Konser yang Hilang), terumbu Karang Gema **makin sunyi**. Ikan pergi, dan di palung paling dalam bangun **Jaring Hantu**, gumpalan jaring dan sampah yang hidup. Pemain adalah **orang darat pertama** yang diundang turun dalam seratus tahun, padahal Segara curiga sampah itu datang dari darat.

Pelajaran bab ini: **Laut dan darat satu rumah**. Menjaga sesuatu tidak sama dengan mengurungnya.

| Data | Isi usulan |
|---|---|
| id rumah | `segara` |
| nm | Karang Gema |
| ket | kota terumbu Segara (laut Pilar Mas, Bumi) |
| ic | 🔱 |
| sambut | Kota terumbu bangsa Segara di bawah Pantai Pilar Mas |
| tamat | Karang Gema bernyanyi lagi |
| id model | `segara` di `e_model_ras.js`, tinggi `RASH.segara = 2.2` |

## 1. Kenapa ras ini akan disukai pemain (hasil riset)

Riset tentang bagian bawah laut di game menunjukkan pola yang jelas:

- **Yang membuat pemain kesal:** kendali renang yang berat, **batas napas yang membuat panik**, dan bertarung di air yang kaku. Bagian air sering terasa seperti tugas, bukan petualangan.
- **Yang membuat pemain betah:** renang yang **lincah ke segala arah**, tidak ada hitungan napas, dan **rasa takjub**: kapal karam, reruntuhan, cahaya dari permukaan, dan ekosistem yang hidup. Tempat yang awalnya tertutup lalu terbuka belakangan juga membuat penasaran.
- **Hal lain yang terbukti disukai:** tunggangan (di sini kuda laut raksasa), koleksi (buku ikan), tokoh saingan yang menjadi kawan, dan penjahat yang punya makna (di sini jaring hantu dan sampah laut, yang memang masalah nyata).

Keputusan rancangan dari riset itu:

1. **Tanpa batas napas.** Pemain diberi **Kalung Embun** oleh Segara di awal, jadi bisa bernapas di air selama berada di Karang Gema.
2. **Renang lincah**, ditambah tunggangan **Kuda Segara** untuk jarak jauh.
3. **Pertarungan tetap memakai sistem giliran yang sudah ada**, jadi tidak ada pertarungan air yang kaku.
4. **Setiap zona punya pemandangan "wah"**: berkas cahaya, kapal karam, padang lamun, lorong gema, dan palung gelap yang diterangi suku lentera.

## 2. Konsep bangsa

- **Asal:** bangsa tertua di Bumi yang masih bernyanyi. Mereka menjaga **dengung laut**, bagian rendah dari nada Bumi. Lagu darat terdengar di panggung, dengung laut terdengar di dasar.
- **Watak umum:** hangat, suka berkumpul, dan bangga pada terumbunya. Mereka bicara sambil bernyanyi pendek, karena suara di air terdengar jauh. Kepada orang darat mereka **curiga tetapi sopan**.
- **Adat:**
  - Tamu disambut dengan **"Arus tenang!"** dan dijawab **"Karang subur!"**.
  - Setiap anak Segara merawat satu **karang lahir**, karang kecil yang ditanam di hari kelahirannya.
  - Mereka tidak pernah mengambil lebih dari yang dibutuhkan. Mutiara hanya dipungut dari kerang yang sudah membuka sendiri.
- **Empat suku**, satu bangsa (bentuk dasarnya sama, perlengkapannya berbeda):

| Suku | Peran | Ciri tampilan |
|---|---|---|
| **Cucut** | penjaga, pemburu, paling cepat | sirip mahkota runcing, kulit abu biru, garis gelap di bahu |
| **Pari** | pembawa pesan, penari arus | sirip lengan lebar seperti jubah, meluncur pelan |
| **Kuda Laut** | penyembuh dan pengasuh telur | ekor melingkar, moncong pendek, warna kuning koral |
| **Lentera** | penghuni palung, penerang jalan | kulit pucat, satu lampu kecil bergantung di dahi |

Suku ini bisa menjadi pilihan "asal suku" pemain kalau nanti badan bangsa boleh dipakai pemain.

## 3. Gaya visual

### Palet

| Nama | Warna | Dipakai untuk |
|---|---|---|
| Teal Dalam | `#0E5E6F` | kulit dasar, bayangan kota |
| Pirus Arus | `#2FB6C0` | sirip, cahaya air |
| Koral | `#FF7F5C` | sirip mahkota, karang |
| Mutiara | `#F4EFE6` | perut, hiasan, kerang |
| Kuningan | `#D9A441` | mahkota, trisula, tepi kain |
| Ungu Anemon | `#7A4FB0` | aksen, malam hari |

Tiga ragam warna (`v` 0, 1, 2) seperti bangsa lain: **0** teal dan koral, **1** biru nila dan kuningan, **2** pasir dan hijau lamun.

### Bentuk dan siluet

Aturan repo: tiap bangsa dikenali dari bentuk badannya, bukan hanya warnanya. Segara harus beda dari Tirta (duyung berekor yang berjalan di atas gelembung) dan Pendar (ubur-ubur bercahaya).

- **Berdiri tegak di dua kaki**, tinggi sekitar 2,2 m. Kaki berakhir dengan **telapak dayung berselaput**, ada sirip kecil di betis.
- **Sirip mahkota**: sirip kipas dari dahi sampai tengkuk, bergaris jari-jari seperti sirip ikan. Ini ciri yang paling terlihat dari jauh.
- **Insang berjumbai** di kedua pipi (tiga garis dan rumbai tipis yang bergerak saat bicara).
- **Mata bulat besar** yang memantulkan cahaya di tempat gelap.
- **Sirip lengan** memanjang dari siku. **Ekor pendek bercabang** di punggung bawah, dipakai untuk mendorong saat berenang.
- Sisik hanya di bahu, punggung, dan lengan luar. Dada dan wajah halus.
- **Pakaian**: selendang lamun bermotif gelombang yang mengambil ilham dari motif **mega mendung** Cirebon (Jawa Barat), dengan tepi kuningan. Sabuk mutiara. Perhiasan dari cangkang.
- **Arsitektur Karang Gema**: rumah dari karang otak dan kerang raksasa yang berputar seperti spiral, menara istana berbentuk **trisula**, lentera dari ubur-ubur dan anemon, jalan dari pasir putih yang ditandai cangkang.

### Yang sengaja dihindari

Supaya orisinal dan tidak meniru waralaba mana pun:

- Bukan raja laut berambut pirang berbaju oranye dan hijau.
- Bukan putri duyung berambut merah, dan tidak ada penyihir gurita laut sebagai penjahat.
- Bukan kota kristal bertato biru dari film Atlantis mana pun, dan bukan kota laut bergaya Maya.
- Bukan manusia ikan berkepala ikan yang menggeram, dan bukan bangsa ikan bertubuh biru dengan "ekor kepala".
- Tidak memakai tokoh **Nyi Roro Kidul**, karena kepercayaan itu masih dihormati warga Sukabumi dan Palabuhanratu.

## 4. Kemampuan bangsa

**Kemampuan alami** (untuk cerita dan, nanti, badan bangsa pemain):

- **Gurat Gema**: merasakan gerak di sekitar tanpa melihat, seperti garis gurat sisi pada ikan. Di palung gelap, musuh yang mendekat ditandai.
- **Nyanyian Jauh**: bicara dengan bangsa lain lewat lagu di air.
- **Sisik Cermin**: memantulkan cahaya untuk menyilaukan musuh.
- **Napas Ganda**: bernapas di air, dan di darat selama memakai **Kalung Embun**.

**Jurus usulan** (untuk teman seperjalanan atau tempur):

| Jurus | Efek usulan | Suku |
|---|---|---|
| Hantaman Arus | serangan dorong, lawan mundur satu giliran | Cucut |
| Tirai Gelembung | perisai gelembung untuk seluruh tim | Kuda Laut |
| Sinar Lentera | mengungkap musuh tersembunyi, menyilaukan | Lentera |
| Luncur Pari | menghindari satu serangan, lalu menyerang balik | Pari |
| Tiga Arus (khusus Prabu Arung) | tiga gelombang: dingin, hangat, pasang | Raja |

## 5. Tokoh

Mengikuti pola lima warga utama di tiap rumah (anak, pemimpin, pemandu kegiatan, dan warga pelengkap), ditambah satu penjahat.

### Pemimpin: Prabu Arung, Raja Segara

- `k:'arung'`, Raja Karang Gema, skala sekitar 1,4 (setinggi 3 m).
- **Ilham:** Poseidon, Pengguncang Bumi. Trisula, kekuatan atas arus, dan amarah yang bisa mengguncang.
- **Tampilan:** mahkota karang merah dan kuningan, janggut dari rumbai insang yang panjang, jubah lamun, **Trisula Tiga Arus** dengan ujung dingin (biru), hangat (jingga), dan pasang (putih).
- **Watak:** suaranya keras, hatinya hangat, sangat melindungi, tidak sabar. Ia lebih suka memerintah daripada mendengar.
- **Rahasia (dibuka di tengah cerita):** saat HAMPA mencicipi suara Bumi, Prabu Arung **menutup Lorong Gema** untuk menyembunyikan dengung laut. Niatnya melindungi, tetapi kesunyian justru membuat terumbu sakit dan memancing Jaring Hantu.
- **Kalimat contoh:** "Orang darat! Seratus tahun tidak ada yang turun. Yang turun hanya jaring, botol, dan kantong. Kamu bawa yang mana?"

### Ratu Lirih, Penjaga Lagu

- `k:'lirih'`, Ratu Karang Gema.
- **Ilham:** Amphitrite, ratu laut dalam mitos Yunani.
- **Tampilan:** sirip mahkota ungu anemon, selendang mutiara, menunggang **Kuda Segara** putih bernama **Si Riung**.
- **Watak:** tenang, lucu dengan cara halus, pendengar yang baik. Ia penyeimbang Prabu Arung.
- **Peran:** memimpin kegiatan **Nyanyian Gema** di Lorong Gema. Ia menyimpan lagu pengantar tidur Segara.
- **Kalimat contoh:** "Raja kami pandai bicara keras. Aku pandai bicara pelan. Biasanya yang pelan yang didengar."

### Tiup, si peniup kerang

- `k:'tiup'`, anak Raja dan Ratu, skala sekitar 0,7.
- **Ilham:** Triton, putra Poseidon yang meniup kerang untuk menenangkan atau membangkitkan ombak.
- **Tampilan:** kecil, sirip mahkota belum tumbuh penuh, selalu membawa **kerang terompet** yang terlalu besar untuknya.
- **Watak:** riang, penasaran pada darat, suaranya sering pecah saat meniup kerang.
- **Peran:** menyambut pemain di gerbang, dan menjadi **teman seperjalanan** setelah bab tamat.
- **Kalimat contoh:** "Kamu punya KAKI? Dua? Dan kamu tidak jatuh? Hebat!"

### Nini Malih, si pengubah rupa

- `k:'malih'`, peramal tua. Wujud aslinya gurita kecil berbintik.
- **Ilham:** Proteus, Pak Tua Lautan dalam mitos Yunani, yang hanya mau menjawab kalau ditemukan dan dipegang saat berganti rupa. Di dunia nyata, **gurita peniru** dari Sulawesi bisa menyamar menjadi ikan singa, ular laut, dan ubur-ubur.
- **Watak:** pemalu, jahil, selalu berkata jujur kalau sudah tertangkap.
- **Peran:** kegiatan **Cari Nini**: pemain harus menemukan Nini di antara makhluk yang mirip. Nini lalu memberi tahu rahasia Lorong Gema.
- **Kalimat contoh:** "Kamu menemukanku tiga kali. Baiklah. Satu jawaban jujur, satu saja, jangan serakah."

### Senapati Cucut, kepala penjaga

- `k:'cucut'`, kepala pasukan suku Cucut.
- **Tampilan:** sirip mahkota runcing, tombak bercabang dua, bekas luka jaring di lengan.
- **Watak:** galak, disiplin, **tidak percaya orang darat** karena pernah terjerat jaring. Ia saingan pemain di awal.
- **Perkembangan:** setelah pemain menyelamatkan anak-anak suku Cucut dari jaring, ia menjadi kawan dan memimpin **Balap Arus**.
- **Kalimat contoh:** "Jangan sentuh apa pun. Jangan ambil apa pun. Jangan buang apa pun. Kalau bisa, jangan bernapas."

### Warga pelengkap

- **Pak Kerapu** (`k:'kerapu'`): pedagang di Pasar Mutiara, gemuk dan murah senyum. Menjual makanan laut khayalan (sup lamun, roti karang) dan perlengkapan selam. Kalimat: "Harga teman: gratis. Harga tamu: senyum."
- **Lampit** (`k:'lampit'`): anak suku Lentera yang takut gelap, padahal lampunya sendiri di dahi. Muncul di Palung Senyap.

### Penjahat: Jaring Hantu

- Gumpalan **jaring ikan yang hilang**, tali, kantong plastik, dan botol yang dihidupkan oleh kesunyian HAMPA. Bentuknya seperti awan jaring besar dengan mata dari pelampung tua.
- Ia tidak jahat seperti raja penjahat. Ia **lapar sunyi**: semua yang terjerat menjadi bisu.
- Bertarung di Palung Senyap sebagai boss. Di dunia nyata, jaring yang ditinggal di laut disebut **jaring hantu** karena terus menjerat hewan.

### Tunggangan: Kuda Segara

Makhluk berkepala dan berdada kuda dengan ekor ikan, ilham dari hippocampus dalam mitos Yunani, tetapi bersisik koral dan bersirip punggung seperti kuda laut. Dipakai untuk Balap Arus dan perjalanan antarzona.

## 6. Wilayah di peta Pilar Mas

### Letak laut yang ada sekarang

Dari `src/pantai.js`:

- Pantai Pilar Mas adalah teluk selebar 620 m di barat Pangkalan Antariksa. Garis air sekitar **x = -552**, laut sampai **x = -1250** (`PNTI.xb`), dari **z = -330 sampai 290**.
- Dasar lautnya dangkal: paling dalam sekitar 9 m di bawah permukaan (`ptH`). Batas renang 13,5 m dari garis air (`PNTI.renang`).
- Bagian utara (z kira-kira di bawah -88) adalah **Pelabuhan Nusantara**, dan dermaga wahana air ada di z sekitar -19.

### Usulan penempatan

1. **Pintu masuk di permukaan**: sebuah **Pelampung Merah Segara** di bagian selatan teluk, sekitar **x -1050 sampai -1150, z 150 sampai 250**. Tempat ini jauh dari pelabuhan dan dermaga, dan di luar batas renang, jadi pemain ke sana dengan **perahu Mang Dadan** (sudah ada di `hz_zzzz_perahu.js`). Dari atas air terlihat bayangan terumbu dan gelembung naik.
2. **Turun ke kota**: pemain menyelam di pelampung, lalu ada adegan turun (mirip film keberangkatan di `..._v_film.js`, tetapi ke bawah).
3. **Kota dibangun sebagai wilayah sendiri**, sama seperti rumah planet, karena dasar teluk terlalu dangkal untuk kota. Usulan pusat: **[3500, -12400]** (satu petak setelah Proxima di [3500, -11400]). Bedanya: tempat ini dihitung sebagai **Bumi**, jadi **tidak butuh Izin Angkasa**.
4. Letak pastinya perlu dicek lagi dengan pekerjaan peta besar 12 ras yang sedang berjalan, supaya tidak bertabrakan.

### Zona Karang Gema

| Zona | Suasana | Isi |
|---|---|---|
| **Gerbang Kerang** | terang, berkas cahaya dari permukaan | tempat tiba, Batu Teleport, Tiup menyambut |
| **Taman Karang Dangkal** | warna-warni, ramai ikan | lima **Karang Bisu** yang harus dibebaskan, tempat belajar renang |
| **Pasar Mutiara** | ramai, lentera anemon | Pak Kerapu, toko perlengkapan selam, papan misi |
| **Istana Gema** | menara trisula, kerang raksasa | takhta Prabu Arung dan Ratu Lirih |
| **Padang Lamun** | tenang, hijau, berayun | kandang Kuda Segara, kawanan dugong |
| **Kapal Karam Layar Senja** | misterius, kayu tua | peti harta, teka-teki, tempat Nini Malih bersembunyi |
| **Lorong Gema** | terowongan batu panjang, suara memantul | kegiatan Nyanyian Gema |
| **Palung Senyap** | gelap, hanya lampu suku Lentera | Lampit, sarang Jaring Hantu (boss) |

Mengikuti aturan "makin jauh, makin tinggi levelnya", monster laut makin kuat dari Taman Karang Dangkal ke Palung Senyap.

### Monster laut (usulan)

Monster di game ini berupa sampah dan selalu membawa pesan peduli lingkungan (`tip`). Segara meneruskan pola itu.

| Monster | Level usulan | Pesan (`tip`) |
|---|---|---|
| Kantong Melayang | 28 | Kantong plastik di laut mirip ubur-ubur. **Penyu** bisa mengira itu makanan. Bawa tas sendiri. |
| Botol Karam | 30 | Botol plastik bisa bertahan ratusan tahun di laut. Isi ulang botolmu. |
| Sedotan Duri | 31 | Sedotan kecil mudah hanyut ke laut. Tidak semua minuman perlu sedotan. |
| Kail Nyasar | 34 | Tali pancing dan kail yang dibuang bisa menjerat burung laut. Bawa pulang sisa pancingmu. |
| Kawanan Mikro | 36 | Plastik yang hancur menjadi serpihan kecil disebut **mikroplastik**. |
| Induk Kantong (boss kecil) | 38 | Gabungan semua kantong di Taman Karang. |
| **Jaring Hantu** (boss besar) | 42 | Jaring yang hilang terus menjerat hewan. Itulah kenapa disebut jaring hantu. |

Angka level hanyalah usulan dan perlu diseimbangkan dengan `gz_zzz_imbang.js`.

## 7. Cerita utama: Dengung dari Dasar

### Pembuka

Malam hari di Pantai Pilar Mas, **Kang Samudra** (penjaga pantai) mendengar **dengung rendah** dari laut, lalu menemukan **kerang terompet** yang terdampar. Saat ditiup, kerangnya tidak berbunyi. Di dalamnya ada coretan: *"Tolong. Karang kami bisu."* Kang Samudra meminta pemain menemui Mang Dadan dan pergi ke pelampung merah di selatan teluk.

### Tujuh langkah cerita (format `langkah` di `rmDaftar`)

| No | Langkah | Kegiatan | Jenis kegiatan di perkakas |
|---|---|---|---|
| 0 | Sapa Tiup di Gerbang Kerang | Tiup memberi **Kalung Embun** dan mengajari renang | `rkLari` (latihan renang lewat cincin gelembung) |
| 1 | Temui Prabu Arung di Istana Gema | Raja marah dan menyalahkan orang darat, tetapi Ratu Lirih meminta pemain membuktikan niat baik | percakapan dengan pilihan (`pilih`) |
| 2 | Bebaskan lima Karang Bisu di Taman Karang Dangkal | lepaskan jaring dan sampah dari karang, tiap karang yang bebas bernyanyi lagi | `rkCari` (lima tempat) |
| 3 | Selamatkan anak Cucut, lalu Balap Arus bersama Senapati Cucut | tunggang Kuda Segara melewati arus ke Kapal Karam | `rkTerbang` (terbang di air lewat cincin arus) |
| 4 | Cari Nini Malih di Kapal Karam | temukan Nini di antara makhluk yang mirip, tiga kali | `rkMuncul` (cari yang asli) |
| 5 | Buka Lorong Gema bersama Ratu Lirih | Nini membuka rahasia Raja. Pemain membujuk Raja, lalu Ratu memimpin **Nyanyian Gema** | `rkIrama` (permainan irama) |
| 6 | Hadapi Jaring Hantu di Palung Senyap, lalu nyalakan Karang Gema | boss, lalu penutup: seluruh kota bernyanyi | pertarungan + `rkAkhir` |

### Kelokan cerita

Di langkah 5, Nini Malih memberi satu jawaban jujur: **yang membuat laut sunyi bukan hanya sampah dari darat, tetapi juga Lorong Gema yang ditutup Raja sendiri.** Pemain memilih cara bicara kepada Raja (format `pilih`), misalnya:

- "Raja ingin melindungi. Tapi karangnya butuh suara." 💙
- "Darat juga salah. Ayo bereskan bersama." 🤝
- "Kalau Raja mendengar, mungkin karangnya juga mau bicara." 👂

Semua pilihan membuat Raja luluh dengan jawaban yang berbeda. Raja membuka lorong dengan Trisula Tiga Arus.

### Penutup

- Jaring Hantu terurai menjadi jaring dan sampah biasa. Suku Cucut dan pemain mengangkutnya ke darat.
- Terumbu yang tadinya bisu **berdetak dan berdesis lagi**, dan ikan kembali. (Ini meniru penelitian nyata, lihat bagian Fakta.)
- Prabu Arung naik ke permukaan untuk pertama kali dan bertemu Kang Samudra di pantai. Mereka sepakat mengadakan **Hari Bersih Pantai** bersama.
- Gong Bumi di Taman Dua Belas Nada **berdengung dua kali**: sekali untuk lagu darat, sekali untuk dengung laut.
- Kalimat Prabu Arung di akhir: "Aku menutup lorong supaya laut aman. Ternyata yang membuat laut aman adalah pintu yang terbuka."

## 8. Misi sampingan

Untuk dimainkan berulang setelah cerita tamat:

- **Buku Ikan**: temukan dan catat 20 jenis ikan dan hewan laut (badut, pari manta, kuda laut, dugong, penyu, gurita peniru, dan lainnya). Setiap halaman berisi satu fakta.
- **Peti Kapal Karam**: teka-teki membuka peti kuno di Layar Senja (bisa memakai sistem Peti Kuno yang sudah ada).
- **Balap Arus Mingguan**: lomba Kuda Segara dengan catatan waktu terbaik.
- **Karang Lahir**: tanam karangmu sendiri di Taman Karang, lalu lihat tumbuh setiap kali datang.
- **Patroli Bersih**: setiap hari ada sampah baru yang terbawa arus. Bersihkan untuk hadiah kecil.
- **Pesanan Pak Kerapu**: antar sup lamun ke warga, mirip misi antar pesanan Global Hospitality.

## 9. Kaitan dengan ras dan cerita lain

- **Petualangan Dua Belas Nada (HAMPA):** bab ini menjelaskan kenapa suara Bumi pernah dicicipi HAMPA di Bab 1 tetapi tidak hilang: dengung laut disembunyikan Segara. Usulan: bab ini bisa dimainkan **setelah Bab 1** sebagai cerita Bumi, tanpa Izin Angkasa, dan tercatat sebagai **Bab 13: Dengung dari Dasar** di halaman Petualangan.
- **Tirta (Triton):** sesama bangsa laut. Lagu pengantar tidur Ratu Lirih **sama dengan lagu Tirta yang dinyanyikan terbalik**. Balik (anak Tirta) bisa muncul sebagai tamu dan berkata, "Kami lupa cara menyanyikannya maju!"
- **Pendar (Europa):** suku Lentera dan bangsa Pendar sama-sama bicara dengan cahaya. Lampit bisa belajar kata-kata cahaya dari Kelip.
- **Laras (Arunala, Saturnus):** Empu Wilaras bercerita tentang piringan emas dari kapal Bumi. Di dunia nyata, piringan emas Voyager memang berisi **nyanyian paus bungkuk**. Segara bisa berkata, "Paus itu sepupu kami. Lagunya sudah sampai ke bintang sebelum kalian."
- **Monster sampah di darat (Raja Gumpal, Ratu Plastik, dan lainnya):** sampah yang dikalahkan di darat tetapi tidak dibuang dengan benar akhirnya hanyut ke laut. Ini menyambungkan pesan lingkungan darat dan laut.
- **Warga Pilar Mas:** Kang Samudra (pembuka dan penutup), Mang Dadan (perahu ke pelampung), Bi Eneng (bisa menjual "es kelapa untuk Prabu Arung" setelah tamat).
- **Divisi Pilarmas Grup:** Hydro (air bersih) dan Kolam Renang cocok untuk misi tambahan, misalnya Tiup ingin mencoba kolam renang darat.
- **Teman seperjalanan:** Tiup bergabung ke `PTS` setelah tamat. Contoh `ucap`:
  - bumi: "Udaranya kering sekali! Kalung Embun, jangan habis dulu!"
  - kapal: "Kapal ini mengapung di atas awan? Kapal kami tenggelam di bawah air."
  - triton: "Sepupu! Kalian berenang mundur? Aku coba juga."
  - mars: "Gurun merah ... aku kangen genangan."

## 10. Fakta dunia nyata (untuk `FAKTA`)

Repo mewajibkan fakta bersumber. Usulan fakta dan sumbernya:

1. Di air laut, suara merambat sekitar **1.500 meter per detik**, kira-kira **empat kali lebih cepat** daripada di udara. ([DOSITS](https://dosits.org/tutorials/science/tutorial-speed), [NOAA Ocean Explorer](https://oceanexplorer.noaa.gov/explorations/sound01/background/acoustics/acoustics.html))
2. Terumbu yang sehat itu **berisik**. Peneliti memutar rekaman suara terumbu sehat di karang yang rusak di Great Barrier Reef, dan ikan yang datang **dua kali lebih banyak**. ([ScienceDaily, 2019](https://www.sciencedaily.com/releases/2019/11/191130092054.htm))
3. Indonesia termasuk **Segitiga Terumbu Karang**, tempat hidup sekitar **tiga perempat jenis karang dunia** (605 dari 798 jenis). ([WWF](https://wwf.panda.org/knowledge_hub/where_we_work/coraltriangle/coraltrianglefacts))
4. **Gurita peniru** pertama kali ditemukan tahun **1998** di lepas pantai **Sulawesi**. Ia bisa menyamar menjadi ikan singa, ular laut, dan ubur-ubur. ([National Geographic](https://www.nationalgeographic.com/animals/invertebrates/facts/mimic-octopus))
5. Siput **triton raksasa** (kerang terompet) memakan **bintang laut mahkota duri**, pemakan karang. ([Barrier Reef Foundation](https://barrierreef.org/the-reef/animals/giant-triton))
6. Pada **kuda laut**, yang mengandung dan melahirkan anak adalah **jantannya**. ([PADI](https://www.padi.com/nz/en/blog/spectacular-seahorses-10-things-to-know-about-these-tiny-undersea-wonders))
7. Jaring dan alat tangkap yang hilang di laut terus menjerat hewan. Ini disebut **ghost fishing** atau jaring hantu. ([NOAA Marine Debris](https://marinedebris.noaa.gov/why-marine-debris-problem/wildlife-entanglement-and-ghost-fishing))
8. Piringan emas **Voyager** (1977) membawa **nyanyian paus bungkuk** bersama salam dari manusia. ([The Planetary Society](https://www.planetary.org/articles/the-voyager-golden-records))
9. Dugong (di Indonesia disebut duyung) memakan **lamun**. ([Dugong & Seagrass Conservation Project](https://www.dugongseagrass.org/where-we-work/indonesia/))
10. **Siaga tsunami (pilihan, untuk Prabu Arung sebagai pengguncang bumi):** pedoman **20-20-20** yang dipakai di Indonesia: bila gempa terasa **20 detik** atau lebih di pantai, segera pergi dalam **20 menit** ke tempat setinggi sekitar **20 meter**. ([Good News From Indonesia](https://ceritakawan.goodnewsfromindonesia.id/iptek/mengenal-skema-20-20-20-langkah-tanggap-mitigasi-tsunami)) Sebaiknya dicocokkan dulu dengan sumber resmi BMKG sebelum masuk game, dan disampaikan dengan tenang, karena pantai selatan Jawa Barat pernah mengalami tsunami.

Seperti rumah lain, cerita ini diberi catatan bahwa Segara dan Karang Gema adalah **khayalan**.

## 11. Data teknis usulan

```js
// e_model_ras.js
RASH.segara = 2.2;           // anak 0.7, Raja skala 1.4
RASM.segara = (b,g,v)=>{...} // sirip mahkota, insang berjumbai, sirip lengan, ekor pendek bercabang, kaki dayung
// suku: lewat pilihan tambahan, misalnya rasBuat('segara',{v, suku:'cucut'|'pari'|'kudalaut'|'lentera'})

// berkas baru, misalnya hz_zzzzzz_zzzzzzzzz_z1_segara.js
const SEGARA = rmDaftar({
  id:'segara', nm:'Karang Gema', ket:'kota terumbu Segara (laut Pilar Mas, Bumi)', ic:'🔱',
  sambut:'Kota terumbu bangsa Segara di bawah Pantai Pilar Mas', tamat:'Karang Gema bernyanyi lagi',
  c:[3500,-12400],            // cek dulu dengan peta 12 ras
  langkah:[ /* 7 langkah di bagian 7 */ ],
  orang:[ /* tiup, arung, lirih, malih, cucut, kerapu, lampit */ ],
  main:{ renang, karang, balap, nini, gema },
  lagu:{ skala:PELOG, dasar:/* rendah, karena dengung laut */ }
});
```

- Pintu masuk: `BNO` baru di pelampung merah teluk selatan, hanya muncul bila pemain di perahu atau berenang di dekatnya.
- Bumi atau bukan: `izDiBumi()` dan `alamDi()` perlu mengenali wilayah ini sebagai Bumi (atau `laut`) supaya tidak butuh Izin Angkasa.
- Simpanan: memakai `RS.rs.p.segara = {v, a}` seperti rumah lain. Buku Ikan dan Karang Lahir perlu simpanan sendiri, dan kuncinya harus ditambahkan ke `KS` di `akun.js` dan `KUNCI` di `akun-server/periksa.js` bila ikut akun.
- Aturan daftar yang hanya boleh ditambah di akhir (`EQ`, `COS`, `PETS`, `MOBIL`, `KISAH`, `PTBAB`) tetap berlaku. Kuda Segara sebagai tunggangan perlu dicek apakah masuk `MOBIL` atau `PETS`.
- Hemat: kawanan ikan dan lamun memakai InstancedMesh dan dikurangi di mode Ringan dan `HEMAT`, seperti di Arus Balik.

## 12. Hal yang perlu diputuskan Irpan

1. **Nama** bangsa (Segara), kota (Karang Gema), dan tokoh: sudah cocok, atau mau diganti?
2. **Kapan bisa dimainkan**: setelah Bab 1 (usulan), atau setelah semua dua belas nada pulang?
3. **Badan bangsa untuk pemain**: apakah pemain nanti boleh memilih menjadi Segara (dengan empat suku), atau Segara cukup sebagai warga dan teman jalan?
4. **Fakta tsunami**: dimasukkan atau tidak.

## Sumber riset

- Desain bagian bawah laut di game: [GamesRadar](https://www.gamesradar.com/why-underwater-sections-in-horizon-forbidden-west-succeed-where-most-fail), [Massively Overpowered](https://massivelyop.com/2020/05/22/the-daily-grind-are-you-a-fan-of-underwater-mmo-zones-and-content/), [Den of Geek](https://www.denofgeek.com/games/todays-mmorpgs-need-better-underwater-combat)
- Mitos Yunani (domain umum): [Triton](https://en.wikipedia.org/wiki/Triton_(mythology)), [Amphitrite](https://en.wikipedia.org/wiki/Amphitrite), [Dewa-dewa air Yunani](https://Www.Wikipedia.org/wiki/Greek_sea_gods)
- Sumber fakta: lihat bagian 10.
