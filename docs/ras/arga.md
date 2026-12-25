# Panduan Ras: Arga, penunggang naga langit dan naga laut

> Status: **v2.93.0 sudah dibangun**: model bangsa (dua suku, enam tokoh), naga Sembrani, Bahari, dan Si Rukun, Teluk Seribu Menara (sepuluh pulau), sembilan langkah cerita dengan empat kegiatan dan pesta penutup, serta **planet Arga** sendiri di tata bintang **Bintang Sembrani**, lengkap dengan **Pulau Awang** yang melayang di langitnya. Pemain datang lewat Meja Rute seperti ke planet bangsa lain. Setelah tamat terbuka **delapan misi sampingan** (bagian 8), **Si Rukun** sebagai peliharaan yang tumbuh, bagian **Kisah tambahan** di halaman Petualangan, dan **Layang** sebagai teman jalan. Belum dibangun: badan bangsa untuk pemain.
> Kode: `src/rpg/e_model_ras_arga.js` (model) dan `src/rpg/hz_zzzzzz_zzzzzzzzzz_xb_wl_arga.js` (wilayah, warga, cerita, planet di Peta Galaksi, Pulau Awang).
> Bentuk panduan ini mengikuti panduan Segara (`docs/ras/segara.md`) dan susunan data rumah bangsa yang sudah ada: nama dan sambutan, warga, langkah cerita, kegiatan, lagu, fakta, lalu kaitannya dengan ras lain.
> Ilham genre: film *Avatar* karya James Cameron (suku yang dekat dengan alam, ikatan dengan tunggangan, suku langit dan suku laut, rasa takjub saat terbang dan menyelam). **Semua nama, rupa, makhluk, dan alur di sini orisinal.** Lihat bagian 3, "Yang sengaja dihindari".

## 0. Ringkasan

**Arga** adalah bangsa penunggang naga dari **planet Arga**, planet laut dangkal di tata bintang **Bintang Sembrani**. Mereka tinggal di **Teluk Seribu Menara**, laguna luas yang dipenuhi menara batu kapur menjulang dari air, di bawah **Pulau Awang**, pulau-pulau batu yang melayang di langit. Bangsanya satu, tetapi sejak empat puluh tahun lalu terbelah menjadi dua suku:

- **Suku Pawana** tinggal di puncak menara batu dan terbang menunggang **Sembrani**, naga langit berbulu yang bermahkota tanduk seperti burung rangkong.
- **Suku Ranu** tinggal di rumah panggung di tepi laguna dan gua laut, lalu menyelam menunggang **Bahari**, naga laut bersirip lebar seperti pari manta.

Telur naga Arga hanya mau menetas kalau mendengar **Lagu Penetas** dinyanyikan utuh: separuh tinggi milik Pawana (nada angin) dan separuh rendah milik Ranu (nada ombak). Sejak dua suku berpisah, tiap suku hanya menyanyikan separuhnya, dan **hampir tidak ada telur yang menetas lagi**. Naga-naga tua makin sedikit.

Sekarang **Kabut Jelaga**, awan asap hidup dari hutan yang terbakar dan disuburkan kesunyian HAMPA, menutup langit dan menggelapkan laguna. Sembrani tidak bisa mendengar siulan penunggangnya di dalam kabut, dan Bahari tersesat di air yang gelap. Pemain menjadi **orang luar pertama** yang dibawa masuk ke teluk, dan satu-satunya yang diterima di kedua suku.

Pelajaran bab ini: **Langit dan laut, satu lagu.** Cara kita boleh berbeda, tetapi lagu yang kita jaga sama.

| Data | Isi usulan |
|---|---|
| id rumah | `arga` |
| nm | Teluk Seribu Menara |
| ket | laguna penunggang naga bangsa Arga (planet Arga) |
| ic | 🐉 |
| sambut | Laguna menara batu tempat bangsa Arga terbang dan menyelam bersama naganya |
| tamat | Telur Senandung menetas, dua suku bernyanyi lagi |
| id model | `arga` di `e_model_ras.js`, tinggi `RASH.arga = 2.9` |

## 1. Kenapa ras ini akan disukai pemain (hasil riset)

Riset dari film *Avatar* dan tulisan para perancangnya menunjukkan apa yang membuat dunia seperti itu memikat. Yang diambil hanya **polanya**, bukan isinya:

- **Ikatan dengan tunggangan.** Penonton paling ingat saat tokoh mendapatkan dan menunggang makhluknya sendiri. Di game, itu berarti tunggangan harus terasa **milik pemain**, punya nama, dan tumbuh bersama pemain.
- **Rasa takjub dua arah.** Terbang tinggi di antara tebing, lalu menyelam di laut yang jernih. Dua pengalaman yang berlawanan dalam satu bangsa membuat wilayahnya tidak membosankan.
- **Makhluk yang masuk akal.** Para perancang *Avatar* mengaku selalu mulai dari hewan nyata (misalnya ubur-ubur dan sotong), karena alam sudah merancang lebih baik daripada sketsa cepat. Arga melakukan hal yang sama, dengan hewan **Indonesia**: rangkong dari Sulawesi dan pari manta dari Raja Ampat.
- **Budaya yang tampak dari benda.** Di film, alat dan pakaian menunjukkan nilai sukunya (contohnya tali yang tidak melukai hewan). Di Arga, pelana anyaman rotan yang diikat tanpa melukai naga dan bulu yang hanya dipungut kalau rontok sendiri menunjukkan hal yang sama.
- **Dua suku yang berbeda tetapi satu bangsa** memberi konflik yang mudah dipahami anak-anak, tanpa perang.

Keputusan rancangan dari riset itu:

1. **Pemain mendapat naga sendiri di akhir cerita** (Si Rukun, bagian 5), bukan sekadar meminjam.
2. **Satu wilayah, dua cara bergerak**: terbang di bagian atas, menyelam di laguna, tanpa batas napas (pemain diberi **Insang Daun** oleh Suku Ranu).
3. **Pertarungan tetap memakai sistem giliran** yang sudah ada. Terbang dan menyelam dipakai untuk menjelajah dan kegiatan.
4. **Setiap distrik punya pemandangan "wah"**: menara batu di atas air hijau toska, air terjun yang jatuh dari puncak ke laguna, gua laut biru, dan kawanan naga pulang saat senja.

## 2. Konsep bangsa

- **Asal:** bangsa penjaga **nada angin dan ombak**, bagian lagu besar semua bangsa yang terdengar di antara langit dan laut planet Arga. Segara menjaga dengung dasar laut Bumi, Arga menjaga suara di permukaan planetnya: desir angin di tebing dan debur ombak di laguna.
- **Watak umum:** terbuka, suka bercanda, bangga pada naganya. Mereka memanggil naga dengan **siulan pribadi**, empat nada yang dipilih sejak kecil dan tidak pernah sama dengan siulan orang lain.
- **Adat:**
  - Salam Arga: **"Angin baik!"** dijawab **"Ombak tenang!"** Sejak dua suku berpisah, Pawana hanya mau mengucapkan bagian pertama, dan Ranu hanya bagian kedua. Di akhir cerita keduanya kembali diucapkan bersama.
  - Setiap anak Arga **menyanyikan siulannya kepada satu telur** sejak kecil. Naga yang menetas akan menjawab siulan itu dan memilih penunggangnya sendiri. **Naga tidak dijinakkan dengan paksa.**
  - Naga tidak pernah diikat dengan logam. Pelana dianyam dari **rotan dan serat pandan**, dan diikat di tonjolan sisik yang memang tidak berasa.
  - Bulu Sembrani dan sisik Bahari **hanya dipungut kalau rontok sendiri.**

### Dua suku, satu bangsa

**Ukuran dan desain badan kedua suku sama persis**: tinggi ramping, kulit, wajah, telinga, tanduk, rambut, dan pakaian sama (bagian 3). **Yang membedakan hanya corak di kulit mereka**, yang terbentuk dari kebiasaan berbeda: terbang di udara atau menyelam di air. Selain itu, mereka berbeda dalam cara hidup dan naganya:

| | **Suku Pawana** (langit) | **Suku Ranu** (laut) |
|---|---|---|
| Tempat | puncak menara batu, sarang di tebing | rumah panggung di tepi laguna, gua laut |
| Naga | Sembrani (naga langit berbulu) | Bahari (naga laut bersirip) |
| Badan dan pakaian | sama untuk dua suku | sama untuk dua suku |
| **Corak** | **Corak Angin**: garis-garis miring seperti helai bulu dan arus angin, dari pelipis menyapu ke bahu, sepanjang lengan, dan ke betis | **Corak Riak**: lingkaran-lingkaran seperti riak air dan jaring cahaya seperti pantulan matahari di dasar laut, di pipi, punggung, dan lengan |
| Asal corak | tumbuh dari angin yang menerpa kulit saat terbang tinggi | tumbuh dari air dan cahaya yang menari di kulit saat menyelam |
| Alat kerja | **selendang layang** untuk meluncur | **insang daun** dan jaring kecil |
| Musik | suling bambu, siulan tinggi | gong kecil, kendang air, dengung rendah |
| Watak | berani, cepat bertindak, kadang sombong | sabar, teliti, kadang keras kepala |

Kedua suku bisa menjadi pilihan "asal suku" pemain kalau nanti badan bangsa boleh dipakai pemain.

## 3. Gaya visual

### Palet

| Nama | Warna | Dipakai untuk |
|---|---|---|
| Tembaga Tebing | `#A8612F` | kulit kedua suku, batu menara saat senja |
| Zaitun Laguna | `#5E7A4E` | lumut tebing, kain tenun |
| Toska Laguna | `#2EC4B6` | air laguna, sirip Bahari |
| Gading Kapur | `#EFE6D2` | menara batu kapur, Corak Riak |
| Emas Tanduk | `#E0A526` | tanduk, mahkota Sembrani, Corak Angin |
| Hitam Bulu | `#1E1E24` | bulu Sembrani, tepi kain |
| Merah Paruh | `#C8452B` | mahkota Sembrani, aksen pakaian |

Tiga ragam (`v` 0, 1, 2) seperti bangsa lain, dan bedanya **hanya di corak**: **0** Corak Angin emas (Pawana), **1** Corak Riak gading (Ranu), **2** dua corak bercampur (orang yang terbiasa terbang dan menyelam, seperti Layang dan Selam di akhir cerita).

### Bentuk dan siluet bangsa Arga

Aturan repo: tiap bangsa dikenali dari bentuk badannya, bukan hanya warnanya. Arga harus beda dari Segara (manusia ikan bersirip mahkota), Tirta (duyung berekor), dan Alayang (bangsa awan Venus).

- **Tinggi dan ramping, sekitar 2,9 m**, jauh lebih tinggi dari manusia (pemain dan warga Pilar Mas hanya setinggi pinggang sampai dada mereka). Ini pilihan Irpan, mengikuti kesan poster film yang ia suka.
- **Proporsi panjang**: leher jenjang, bahu sempit, pinggang kecil, lengan dan kaki panjang dengan jari panjang. Gerakannya ringan dan lentur seperti penari.
- **Kulit hijau zamrud** (pilihan Irpan, 25 Desember 2026), sama untuk kedua suku, dengan bayangan lebih gelap di punggung.
- Tegak seperti manusia, dengan **ekor naga bersisik**: tebal di pangkal, berduri kecil di punggung ekor, ujung pipih seperti sekop (permintaan Irpan). Ekornya sama untuk dua suku; yang berbeda hanya corak di atasnya. Ukuran dan proporsi ini **sama untuk Suku Pawana dan Suku Ranu**.
- Kulit diberi tekstur pori halus, bibir tertutup, alis melengkung, otot bahu, lengan, dan betis, serta rok tenun yang berlipat di bawah.
- Laki-laki berbahu lebih lebar dan memakai selempang bermanik tanpa ikat dada; perempuan memakai ikat dada tenun.
- **Dua tanduk pendek** melengkung ke belakang dari pelipis, berwarna emas tua. Ini ciri yang dipakai kedua suku dan paling terlihat dari jauh.
- **Telinga kecil membulat** yang tertutup bulu halus, sama untuk dua suku. **Bukan telinga besar dan runcing.**
- **Mata kuning ambar** dengan pupil bulat.
- **Corak** di kulit (Corak Angin atau Corak Riak, lihat tabel di bagian 2) **berpendar hangat** hanya ketika pemiliknya bersiul kepada naganya. Corak mulai tumbuh pada hari seorang anak Arga pertama kali menunggang naga, lalu makin jelas seiring kebiasaannya.
- **Rambut disanggul tinggi** dengan anyaman yang terlihat, bando bermanik, dan dua untai pendek bermanik di depan telinga, ditusuk tusuk konde dari tulang ikan atau bambu. **Bukan rambut dikepang panjang.**
- **Pakaian sama untuk dua suku**: kain tenun ringan yang dililit di badan, sabuk anyaman, dan kalung kerang. Dengan begitu yang terlihat berbeda hanya coraknya.
- Corak Arga berwarna **terang di atas kulit hijau zamrud** (emas atau gading) dan berbentuk helai bulu atau riak, **bukan garis belang gelap seperti kulit harimau**.

### Sembrani, naga langit

- **Ilham hewan nyata:** burung **rangkong** (enggang), terutama julang Sulawesi yang bermahkota merah.
- Panjang sekitar 10 m, rentang sayap sekitar 16 m. Leher panjang melengkung, badan bersisik, **empat kaki** bercakar, **sayap berbulu** hitam dengan ujung putih, duri bulu merah emas di sepanjang punggung, moncong naga bergigi dengan mahkota tanduk seperti rangkong, ekor panjang berakhir dengan kipas bulu.
- **Tanduk mahkota** (balung) besar di atas paruh, berwarna emas dan merah. Tidak bergigi: mulutnya berupa paruh.
- **Tidak menyemburkan api.** Kekuatannya angin: kepakan sayap yang mendorong lawan dan suara "wusss" yang terdengar jauh.
- Makan buah ara dan buah hutan, lalu **menebar bijinya** saat terbang. Suku Pawana menyebut Sembrani "petani hutan".
- Bersarang di lubang tebing. Saat mengeram, induk betina **menutup pintu sarang dengan tanah liat** dan hanya menyisakan celah, lalu pasangannya menyuapinya dari luar. (Ini meniru rangkong sungguhan, lihat bagian 10.)

### Bahari, naga laut

- **Ilham hewan nyata:** **pari manta** dan ular laut.
- Panjang sekitar 12 m. Badan pipih memanjang, **dua pasang sirip lebar** seperti sayap pari, kepala tumpul dengan **sungut panjang** seperti naga dalam ukiran Nusantara.
- Sisik berkilau seperti cangkang mutiara, dengan bintik pucat di perut yang **berbeda pada tiap Bahari**, seperti sidik jari. (Pari manta sungguhan juga dikenali dari pola perutnya.)
- Bisa **melompat keluar dari air dan meluncur pendek** di atas laguna, tetapi tidak terbang.
- Makan ikan kecil dan udang renik. Bahari tua suka diam di **Batu Bersih**, tempat ikan-ikan kecil membersihkan sisiknya, seperti stasiun pembersih pari manta.
- Bersuara dengan dengung rendah yang bisa dirasakan di dada.

### Ikatan penunggang dan naga

- Bukan sambungan rambut atau saraf. Ikatannya lewat **siulan pribadi** yang dinyanyikan kepada telur, lalu dijawab naga yang menetas.
- Penunggang duduk di **pelana anyaman** di pangkal leher. Sembrani dikendalikan dengan condong badan dan siulan, Bahari dengan tepukan di sisi leher.
- Naga boleh menolak penunggang. Di cerita, Paman Garang pernah ditinggal naganya karena terlalu kasar, dan itu menjadi luka lamanya.

### Arsitektur Teluk Seribu Menara

- **Menara batu kapur** menjulang dari laguna, puncaknya ditumbuhi hutan. Ilham pemandangannya adalah pulau-pulau karst seperti di Wayag, Raja Ampat, tetapi tempatnya khayalan.
- **Sarang Pawana**: rumah-rumah bundar dari rotan dan ijuk yang menempel di dinding menara, dihubungkan **jembatan tali** dan tangga gantung. Panggung lepas landas dari papan kayu ulin menjorok ke udara.
- **Kampung Ranu**: rumah panggung di atas air dengan atap daun nipah, jalan papan di antara rumah, perahu bercadik, dan **kolam naga** berpagar bambu untuk Bahari kecil.
- **Air Terjun Senandung**: air yang jatuh dari puncak menara tertinggi ke laguna, satu-satunya tempat yang dipakai kedua suku. Di baliknya ada gua tempat Mbah Gending tinggal.

### Yang sengaja dihindari

Supaya orisinal dan tidak meniru film *Avatar* atau waralaba lain:

- **Tidak ada kulit biru, tidak ada garis belang di kulit, tidak ada telinga besar runcing, tidak ada ekor tipis berumbai** (ekor Arga ekor naga bersisik), mata berukuran wajar, dan rambut tidak dikepang panjang. Irpan sempat meminta rupanya dibuat sama dengan makhluk film; itu tidak dilakukan karena karakter itu milik pembuat film dan game ini dimainkan umum.
- Yang diambil dari kesan poster hanyalah **tubuh tinggi ramping**. Warna kulit, wajah, telinga, tanduk, rambut, dan pola tetap milik Arga sendiri.
- **Tidak ada ikatan saraf lewat rambut atau ekor** dengan hewan atau pohon.
- **Tidak ada gunung yang melayang.** Menara batu Arga berdiri di atas air, seperti karst sungguhan.
- **Naga tidak dijinakkan dengan cara ditaklukkan atau dilawan.** Naga yang menetas memilih penunggangnya.
- **Tidak ada hutan atau tumbuhan yang berpendar biru**, dan tidak ada pohon roh.
- **Tidak ada penjajah dari luar angkasa, tambang, atau pemburu paus.** Masalah utamanya pertengkaran dua suku dan kabut asap.
- Tidak memakai nama, tempat, makhluk, atau istilah dari film itu.
- Sembrani dan Bahari juga harus beda dari naga yang sudah ada di game: **naga terbang GM** dan **NAGA** robot (bersisik, bergigi, dan bisa menyemburkan api). Naga Arga **berbulu atau bersirip, berparuh atau bersungut, dan tidak berapi.**
- Rangkong dihormati oleh banyak suku Dayak. Arga tidak meniru motif atau upacara adat Dayak tertentu, dan cerita menekankan bahwa bulu hanya dipungut kalau rontok.

### Syarat mutu grafik (wajib)

Irpan meminta grafik dan detail Arga **wajib bagus**. Ukurannya:

- **Model warga:** proporsi tinggi ramping terlihat jelas dari jauh, wajah punya mata ambar, alis, dan hidung (bukan bola polos), tanduk melengkung, sanggul bertusuk konde, jari terpisah, dan kain tenun berlapis dengan tepi berwarna.
- **Corak:** digambar sebagai tekstur kanvas yang rapi di kulit (bukan kotak warna), ujung garisnya halus, dan bisa berpendar saat bersiul.
- **Naga:** Sembrani punya bulu sayap berlapis dengan ujung putih, paruh dan mahkota yang jelas, ekor kipas, dan sayap yang mengepak. Bahari punya sirip lebar yang bergelombang, sungut yang melambai, sisik berkilau mutiara, dan bintik perut.
- **Tempat:** menara batu kapur dengan hutan di puncak, air toska yang jernih dengan dasar terlihat, air terjun yang bergerak, rumah rotan dan rumah panggung yang berdetail (tiang, atap, jembatan tali).
- **Cahaya:** matahari hangat sore, kabut tipis di kejauhan, pantulan di air, dan Kabut Jelaga yang gelap dengan bara merah.
- **Hemat tetap jalan:** di mode Ringan detail dikurangi, tetapi siluet dan warna tetap sama.
- **Dicek dengan foto layar** di alat uji sebelum dirilis: tiap distrik, model warga dua suku, dua naga, dan langkah cerita.

## 4. Kemampuan bangsa

**Kemampuan alami** (untuk cerita dan, nanti, badan bangsa pemain):

- **Siul Panggil**: memanggil naganya sendiri dari jauh.
- **Rasa Tanduk**: tanduk merasakan perubahan angin dan arus, jadi Arga tahu badai atau pasang sebelum datang.
- **Sisik Pelita**: bercak sisik berpendar emas saat bersiul, dipakai untuk saling memberi tanda di kabut atau air gelap.
- Pawana: **Luncur Selendang**, meluncur pendek dengan selendang layang saat jatuh dari ketinggian.
- Ranu: **Napas Panjang**, menahan napas sangat lama, dan **Insang Daun** (daun laut yang ditempel di leher) untuk tamu supaya bisa bernapas di air.

**Jurus usulan** (untuk teman seperjalanan atau tempur):

| Jurus | Efek usulan | Suku |
|---|---|---|
| Kepak Sembrani | dorongan angin, lawan mundur satu giliran | Pawana |
| Hujan Biji | menanam biji yang memulihkan sedikit HP tim tiap giliran | Pawana |
| Gelombang Bahari | serangan ombak ke semua lawan | Ranu |
| Tirai Riak | perisai air yang menahan satu serangan untuk satu kawan | Ranu |
| Lagu Penetas (khusus berdua) | kalau Layang dan Selam satu tim: serangan gabungan angin dan ombak | dua suku |

## 5. Tokoh

Mengikuti pola warga utama di tiap rumah (anak, pemimpin, pemandu kegiatan, warga pelengkap), ditambah penjahat dan naga.

### Pemimpin Pawana: Ratu Kemuning

- `k:'kemuning'`, pemimpin Suku Pawana, skala sekitar 1,1 (setinggi 3,2 m).
- **Tampilan:** sanggul tinggi berhias bulu putih, jubah bulu hitam berujung putih, tanduk emas paling panjang di Sarang Pawana. Menunggang Sembrani tua bernama **Si Mega**.
- **Watak:** tegas, cepat memutuskan, sangat bangga. Diam-diam merindukan adiknya.
- **Rahasia:** ia **kakak kandung Ki Sangga Riak**, pemimpin Suku Ranu. Empat puluh tahun lalu mereka bertengkar di Batu Sumpah, dan sejak itu tidak pernah bicara.
- **Kalimat contoh:** "Orang bawah selalu bilang langit itu sombong. Padahal dari atas sini, kami yang paling dulu melihat badai."

### Pemimpin Ranu: Ki Sangga Riak

- `k:'sangga'`, pemimpin Suku Ranu, skala sekitar 1,1 (setinggi 3,2 m).
- **Tampilan:** tinggi ramping seperti kakaknya, agak bungkuk karena tua, janggut putih pendek, kalung mutiara besar, tongkat dari tulang ikan. Menunggang Bahari tua bernama **Nini Mutiara**, yang sungutnya sudah memutih.
- **Watak:** sabar, pendiam, suka memancing sambil bercerita. Kalau sudah memutuskan, sangat keras kepala.
- **Kalimat contoh:** "Ombak tidak pernah terburu-buru, tetapi ia selalu sampai ke pantai. Kakakku tidak pernah mengerti itu."

### Layang, anak Pawana

- `k:'layang'`, putri Ratu Kemuning, skala sekitar 0,65 (setinggi 1,9 m, sudah lebih tinggi dari orang dewasa Pilar Mas).
- **Tampilan:** Corak Angin yang masih tipis karena baru dua tahun menunggang naga, selendang layang merah.
- **Naga:** **Kilap**, Sembrani muda yang baru bisa terbang jauh.
- **Watak:** berani, tidak sabar, suka pamer. Ia yakin Suku Ranu malas dan penakut.
- **Peran:** menemukan pemain di Pilar Mas, menjadi pemandu di Sarang Pawana, dan teman seperjalanan setelah bab tamat.
- **Kalimat contoh:** "Kamu belum pernah terbang? Sama sekali? Pegangan yang kuat, jangan teriak, nanti Kilap ikut teriak."

### Selam, anak Ranu

- `k:'selam'`, putra Ki Sangga Riak, skala sekitar 0,65 (setinggi 1,9 m).
- **Tampilan:** rambut disanggul kecil dengan tusuk tulang ikan, Corak Riak di pipi dan punggung, selalu membawa jaring kecil untuk memungut sampah.
- **Naga:** **Gelembung**, anak Bahari yang gemuk, lambat, dan suka meniup gelembung di air.
- **Watak:** tenang, teliti, banyak bertanya, tidak suka terburu-buru. Ia yakin Suku Pawana sombong.
- **Peran:** pemandu di Kampung Ranu dan saingan Layang. Di akhir cerita keduanya tahu bahwa mereka **saudara sepupu**.
- **Kalimat contoh:** "Kamu menyelam dengan mata terbuka? Bagus. Orang langit biasanya menutup mata, lalu menabrak karang."

### Mbah Gending, penjaga telur

- `k:'gending'`, perempuan tua yang tinggal di gua di balik Air Terjun Senandung.
- **Tampilan:** tanduknya sudah patah sebelah, kulitnya bercorak dua sekaligus (Corak Angin dan Corak Riak) karena dulu ia terbang dan menyelam, memegang gong kecil.
- **Watak:** jahil, suka berteka-teki, satu-satunya warga yang masih menyanyikan **Lagu Penetas utuh** setiap malam, sendirian.
- **Rahasia:** malam badai empat puluh tahun lalu, telur naga terakhir yang dijaga kedua suku dikira hilang. Sebenarnya Mbah Gending yang menangkapnya di air terjun dan menyembunyikannya, karena **telur yang mendengar pertengkaran tidak mau menetas**. Telur itu, **Telur Senandung**, masih menunggu.
- **Kalimat contoh:** "Telur itu seperti anak kecil. Ia pura-pura tidur kalau orang dewasa bertengkar."

### Paman Garang, kepala penjaga langit

- `k:'garang'`, adik Ratu Kemuning dan Ki Sangga Riak yang paling muda, kepala pasukan penjaga Sarang Pawana.
- **Tampilan:** tanduk retak, jubah bulu yang compang-camping, tidak punya naga.
- **Watak:** galak, curiga pada orang luar dan Suku Ranu, paling keras menolak dua suku bersatu.
- **Luka lama:** naganya pergi meninggalkannya karena ia terlalu kasar. Ia diam-diam iri pada siapa pun yang punya naga.
- **Perkembangan:** setelah pemain menolongnya di Lembah Jelaga, ia meminta maaf kepada naga-naga dan memimpin **Balap Gerbang Angin**. Di akhir cerita naganya yang dulu pulang.
- **Kalimat contoh:** "Naga memilih penunggangnya. Aku tahu. Aku juga tahu rasanya tidak dipilih."

### Warga pelengkap

- **Bu Ijuk** (`k:'ijuk'`): penganyam pelana di Sarang Pawana. Menjual pelana, selendang layang, dan buah ara untuk naga. Kalimat: "Pelana yang baik itu seperti pelukan. Kencang, tapi tidak sakit."
- **Pak Cadik** (`k:'cadik'`): tukang perahu dan penjual ikan asap di Kampung Ranu, cerewet dan lucu. Kalimat: "Ikan ini tidak sombong. Ia rela diasap supaya kamu kenyang."
- **Si Siput** (`k:'siput'`): anak Ranu yang takut ketinggian dan ingin sekali naik Sembrani sekali saja.

### Penjahat: Kabut Jelaga

- Awan asap hitam kelabu yang hidup, lahir dari **hutan yang dibakar** di Lembah Jelaga di tepi teluk, lalu disuburkan kesunyian HAMPA.
- Ia **memakan suara**: siulan, kepak sayap, dan debur ombak hilang di dalamnya. Karena itu naga tidak bisa mendengar penunggangnya.
- Bentuknya seperti gumpalan asap besar dengan bara merah sebagai mata, membawa abu dan puntung yang berputar di sekelilingnya.
- Ia bukan raja penjahat. Ia **tumbuh dari kesalahan banyak orang** dan mengecil kalau api dipadamkan dan hutan ditanam lagi.
- Bertarung dua babak: di udara (pemain di atas Sembrani) dan di permukaan laguna (pemain di atas Bahari).

### Naga untuk pemain: Si Rukun

- Anak naga yang menetas dari **Telur Senandung** di akhir cerita. Karena mendengar dua lagu sekaligus, ia lahir dengan **sayap berbulu dan sirip lebar**: bisa terbang dan menyelam.
- Si Rukun memilih pemain sebagai penunggangnya, lalu menjadi **pet atau tunggangan** pemain (perlu diputuskan apakah masuk `PETS` atau `MOBIL`).

## 6. Planet Arga dan Teluk Seribu Menara

### Planet sendiri, seperti bangsa lain (keputusan Irpan, 25 Desember 2026)

- Awalnya teluk ini diusulkan sebagai wilayah Bumi dengan pintu **Batu Sarang** di Tanjung Utara Pantai Pilar Mas. Irpan memilih **"Jadikan planet seperti bangsa lain"**, jadi pintu itu tidak dipakai.
- **Planet Arga** ada di tata bintang baru **Bintang Sembrani** (`GXS.naga`, ikon 🐉) di Peta Galaksi, di atas Utopia. Planetnya laut toska yang ditaburi ribuan pulau kecil, ditemani **Bulan Sarang**. Ini planet cerita kita, seperti Lumora, Kromaris, dan Sayapura.
- Cara datang sama dengan planet bangsa lain: **🌌 Meja Rute** di geladak Nusantara, butuh **🧭 Izin Jelajah**. Penerbangan pertama lewat Jelajah Galaksi ke Bintang Sembrani, lalu tombol mendarat di dekat planet. Sesudah pernah datang, pemain boleh langsung mendarat.
- Pulang lewat **Si Mega** di Panggung Tiba, yang mengantar ke kapal Nusantara.

### Pulau Awang: pulau batu yang melayang

- **Tiga pulau raksasa berdesa** (jari-jari 46 sampai 58 m): **Desa Awang** Suku Pawana, rumah rotan berkaki, jalan papan, api unggun, tiang bendera, warga, dan Sembrani yang hinggap. Satu pulau melayang tepat di atas **Kampung Ranu**, jadi Suku Pawana tinggal di atas pulau dan Suku Ranu di pantai di bawahnya. Tangga tali dan keranjang angkut menjulur dari dua desa sampai ke pantai.
- Atap rumah rotan dan rumah panggung dari ijuk berlapis dengan tepi bergerigi dan rumbai. Desa diisi jemuran kain, tungku batu, keranjang anyaman, dan kayu bakar.
- **Semua pulau melayang terhubung jembatan akar beringin hidup** (13 jembatan, 13 pulau), bisa diseberangi dua arah tanpa jatuh; jembatan antarpulau di laguna memakai anyaman akar yang sama. Acuannya jembatan akar di Pesisir Selatan, Sumatra Barat, dan faktanya diceritakan di Beringin Jembatan Akar (ujung jembatan pertama Desa Awang).
- **Desa Awang bisa dinaiki**: dua desa punya tangga tali dari pantai (Kampung Ranu dan Sarang Pawana). Tekan NAIK di kaki tangga untuk naik, berjalan di atas pulau (lantai khusus lewat `groundAt`, hanya aktif bila pemain sudah di atas), sapa warga desa, lalu TURUN lagi. Kalau berjalan melewati tepi pulau, pemain jatuh ke laguna. Pulau berdesa tidak naik turun supaya lantainya diam.
- Tujuh pulau lain yang lebih kecil melayang 78 sampai 150 m di atas laguna. Bentuknya lancip ke bawah, dengan rumput, pohon, kelapa, akar dan sulur yang menggantung, dan kadang menara kecil di atasnya. Pulau-pulau itu naik turun pelan.
- Delapan di antaranya punya **air terjun** yang jatuh dari tepi lalu memudar menjadi kabut sebelum sampai ke laut.
- Dalam dongeng planet Arga, batu Pulau Awang penuh rongga berisi gas yang sangat ringan. Layang menyebutnya dongeng, lalu memberi fakta nyata: **batu apung** di Bumi mengapung di air karena penuh gelembung gas, dan setelah letusan gunung api bisa membentuk rakit batu apung yang hanyut di laut.
- Ilhamnya hanya suasana gambar pulau melayang yang dikirim Irpan. Nama, bentuk, dan penjelasannya buatan kita sendiri, tanpa mineral atau nama dari film.

### Wilayah: Teluk Seribu Menara

- Teluk dibangun sebagai **wilayah luas** memakai `wlDaftar` (peta besar 12 ras), dengan **slot 12**. Pusatnya **[3500, -24900]**, batas x 3250 sampai 3750 dan z -25150 sampai -24650. Tempat ini tidak menabrak Karang Gema, rumah planet, atau 12 wilayah ras.
- Tanpa kota asal (`asal` kosong) dan `ARGA.bumi=false`, jadi muncul di Meja Rute dan memakai `kapal` (Si Mega) untuk pulang, bukan gapura.
- Bentuk `pulau`: sepuluh pulau dihubungkan jembatan tali dan jalan papan, laguna di antaranya untuk naga laut.
- Lantai wilayah tetap di y = 0. Terbang sungguhan dipakai di kegiatan `rkTerbang` dengan `tunggang`.

### Distrik Teluk Seribu Menara

| Distrik | Suku | Suasana | Isi |
|---|---|---|---|
| **Panggung Tiba** | bersama | panggung kayu di menara rendah | tempat kapal tamu mendarat, Batu Teleport, Si Mega yang mengantar pulang ke Nusantara |
| **Sarang Pawana** | Pawana | rumah rotan di dinding menara, angin kencang | Ratu Kemuning, Bu Ijuk, panggung lepas landas |
| **Tebing Sarang** | Pawana | lubang sarang Sembrani di tebing | sarang yang ditutup tanah liat, anak Sembrani |
| **Gerbang Angin** | Pawana | celah sempit di antara dua menara | lintasan balap terbang |
| **Kampung Ranu** | Ranu | rumah panggung, perahu bercadik | Ki Sangga Riak, Pak Cadik, kolam naga |
| **Taman Lamun** | Ranu | air dangkal toska, padang lamun | tempat belajar menyelam, anak Bahari bermain |
| **Gua Biru** | Ranu | gua laut, cahaya biru dari bawah | Batu Bersih tempat Bahari tua dibersihkan ikan |
| **Air Terjun Senandung** | bersama | air terjun dari puncak ke laguna | gua Mbah Gending, Telur Senandung |
| **Batu Sumpah** | bersama | batu besar yang terbelah dua di tengah laguna | tempat dua suku berpisah, tempat pesta penutup |
| **Lembah Jelaga** | tidak ada | hutan terbakar, abu, asap | sarang Kabut Jelaga (boss) |

Mengikuti aturan "makin jauh, makin tinggi levelnya", monster makin kuat dari Taman Lamun dan Gerbang Angin ke Lembah Jelaga.

### Monster (usulan)

Monster di game ini berupa sampah dan selalu membawa pesan peduli lingkungan (`tip`). Arga meneruskan pola itu, dengan pesan tentang **api, asap, dan cara menangkap ikan yang merusak**.

| Monster | Tempat | Level usulan | Pesan (`tip`) |
|---|---|---|---|
| Puntung Bara | Gerbang Angin | 44 | Puntung rokok yang dibuang sembarangan bisa membakar hutan kering. |
| Abu Melayang | Tebing Sarang | 45 | Asap kebakaran hutan bisa terbawa angin ke negara lain dan membuat orang sesak napas. |
| Jerat Tali | Tebing Sarang | 46 | Burung liar seperti rangkong jangan ditangkap. Mereka penanam hutan. |
| Botol Gelegar | Gua Biru | 47 | Menangkap ikan dengan bom menghancurkan karang menjadi puing. |
| Puing Karang | Taman Lamun | 48 | Karang yang hancur sulit tumbuh lagi, tapi bisa ditanam ulang. |
| Asap Gambut (boss kecil) | Lembah Jelaga | 50 | Api di tanah gambut bisa menyala di bawah tanah berbulan-bulan. |
| **Kabut Jelaga** (boss besar) | Lembah Jelaga | 52 | Hutan yang dibakar membuat asap yang menutup langit. Jangan bakar hutan. |

Angka level hanyalah usulan dan perlu diseimbangkan dengan `gz_zzz_imbang.js` dan level wilayah 12 ras.

## 7. Cerita utama: Senandung Pasang Angin

### Pembuka (tiba di planet Arga)

Meja Rute Nusantara menangkap tujuan baru: planet **Arga** di Bintang Sembrani. Saat kapal kecil turun menembus awan, **Si Mega**, naga tua milik Ratu Kemuning, datang mengawal di antara Pulau Awang sampai ke **Panggung Tiba**. Di sana **Layang** menunggu bersama Sembrani mudanya, **Kilap**, yang terbatuk-batuk abu. Mereka baru tersesat di Kabut Jelaga.

### Delapan langkah cerita (format `langkah` di `rmDaftar`)

| No | Langkah | Kegiatan | Jenis kegiatan di perkakas |
|---|---|---|---|
| 0 | Sembuhkan Kilap di Sarang Pawana | cari buah ara dan embun bersih di sekitar menara | `rkCari` |
| 1 | Temui Ratu Kemuning, lalu pelajari Siul Panggil | pemain memilih empat nada siulan sendiri, lalu memanggil Si Mega | `rkIrama` |
| 2 | Balap Gerbang Angin melawan Paman Garang | tunggang Si Mega lewat cincin angin di antara menara | `rkTerbang` (dengan `tunggang`) |
| 3 | Turun ke Kampung Ranu dan menyelam bersama Selam | Layang menolak ikut. Ki Sangga Riak memberi Insang Daun, lalu pemain menyelam lewat cincin gelembung di Taman Lamun | `rkLari` (renang) |
| 4 | Bangunkan Nini Mutiara di Gua Biru | ketuk batu pemanggil sesuai urutan dengung Bahari | `rkKetuk` |
| 5 | Padamkan Lembah Jelaga bersama Layang dan Selam | lima titik bara: Sembrani menebar biji, Bahari menyemburkan air. Layang dan Selam terpaksa bekerja sama, dan pemain menolong Paman Garang yang terjebak asap | `rkCari` (lima tempat) |
| 6 | Dengar rahasia Mbah Gending di Air Terjun Senandung | Telur Senandung ditunjukkan. Pemain membujuk Ratu Kemuning dan Ki Sangga Riak untuk datang ke Batu Sumpah | percakapan dengan pilihan (`pilih`) |
| 7 | Hadapi Kabut Jelaga, lalu nyanyikan Lagu Penetas | boss dua babak (udara dan laguna), lalu penutup: dua suku menyanyikan Lagu Penetas bersama di Batu Sumpah | pertarungan + `rkIrama` + `rkAkhir` |

### Kelokan cerita

Di langkah 6, Mbah Gending membuka dua rahasia:

1. **Telur yang "hilang" empat puluh tahun lalu tidak pernah hilang.** Ratu Kemuning mengira Ranu membiarkannya tenggelam, Ki Sangga Riak mengira Pawana menjatuhkannya. Mbah Gending menangkapnya di air terjun dan menyembunyikannya, karena telur tidak mau menetas di tengah pertengkaran.
2. **Ratu Kemuning dan Ki Sangga Riak bersaudara.** Jadi Layang dan Selam, yang selama ini saling mengejek, adalah **saudara sepupu**.

Pemain memilih cara bicara kepada dua pemimpin (format `pilih`), misalnya:

- "Kalian berdua menjaga telur yang sama. Kalian di pihak yang sama sejak awal." 🥚
- "Layang dan Selam sudah bisa bekerja sama. Masa kalah sama anak-anak?" 😄
- "Lagu itu tidak bisa dinyanyikan setengah. Tolong, sekali ini saja, nyanyikan bersama." 🎶

Semua pilihan berhasil dengan jawaban yang berbeda. Ratu Kemuning terbang turun ke Batu Sumpah, dan untuk pertama kalinya dalam empat puluh tahun ia menyapa adiknya: "Angin baik." Ki Sangga Riak menjawab: "Ombak tenang."

### Penutup

- Kabut Jelaga terurai menjadi abu biasa, lalu hanyut dan menjadi pupuk di Lembah Jelaga. Sembrani menebar biji di sana, dan di kunjungan berikutnya pohon kecil sudah tumbuh.
- Di bawah bulan purnama dan air pasang, dua suku menyanyikan **Lagu Penetas utuh** untuk pertama kali dalam empat puluh tahun. **Telur Senandung menetas**, dan anak naganya, **Si Rukun**, lahir dengan sayap dan sirip. Ia menjawab siulan pemain.
- Telur-telur lain di Tebing Sarang dan kolam naga Kampung Ranu ikut retak dan menetas malam itu.
- Naga Paman Garang yang dulu pergi pulang dan hinggap di sampingnya.
- Gong Bumi di Taman Dua Belas Nada **berdesir dan berdebur**: nada angin dan ombak kembali.
- Kalimat Mbah Gending di akhir: "Empat puluh tahun aku bernyanyi sendirian. Ternyata lagunya cuma butuh satu malam, asal dinyanyikan bersama."

## 8. Misi sampingan

Untuk dimainkan berulang setelah cerita tamat. Semuanya sudah dibangun, dan daftarnya bisa dibuka dari Petualangan lewat Kisah tambahan:

- **Rawat Si Rukun**: beri makan buah ara dan ikan, ajari siulan baru, dan lihat Si Rukun tumbuh dari kecil sampai bisa ditunggangi.
- **Balap Gerbang Angin Mingguan**: lomba terbang dengan catatan waktu terbaik, melawan Paman Garang dan Layang.
- **Lomba Selam Taman Lamun**: lomba menyelam bersama Gelembung dan Selam.
- **Tanam Lembah Jelaga**: tanam bibit setiap kali datang, dan lihat lembah berubah dari abu menjadi hutan.
- **Tanam Karang Gua Biru**: pasang rangka karang di puing bekas bom ikan, lalu lihat karang tumbuh.
- **Buku Naga**: catat Bahari dari pola bintik perutnya yang berbeda-beda, dan Sembrani dari bentuk mahkotanya.
- **Antar Pelana**: antar pelana buatan Bu Ijuk dan ikan asap Pak Cadik ke suku seberang. Pengiriman ini membuat dua suku makin akrab.
- **Si Siput Terbang**: bantu Si Siput mengatasi takut tinggi sampai berani naik Sembrani.

## 9. Kaitan dengan ras dan cerita lain

- **Segara (Karang Gema):** Ki Sangga Riak dan Prabu Arung adalah sahabat lama. Bahari kadang berenang sampai ke laut Pilar Mas dan berlomba dengan Kuda Segara. Segara menjaga dengung dasar laut, Arga menjaga suara permukaan, jadi bersama-sama mereka menjaga suara laut dari atas sampai dasar. Pelajaran dua bab ini saling melengkapi: **laut dan darat satu rumah**, lalu **langit dan laut satu lagu**. Tiup bisa datang sebagai tamu dan berkata, "Naga kalian punya sirip! Hampir seperti kami. Hampir."
- **Petualangan Dua Belas Nada (HAMPA):** bab ini menjelaskan kenapa angin dan ombak di Bumi pernah terdengar lemah: kesunyian HAMPA menyuburkan Kabut Jelaga. Karena Arga sekarang planet sendiri, bab ini dimainkan setelah pemain punya **Izin Jelajah**, dan bisa dan tercatat sebagai **Bab 14: Senandung Pasang Angin** di halaman Petualangan (Bab 13 untuk Segara).
- **Alayang (Venus, Kota Layang):** sesama bangsa langit. Puan Semilir pernah melihat Sembrani di awan Bumi dari teropongnya. Layang ingin sekali melihat kota awan.
- **Tirta (Triton):** sesama bangsa air. Selam dan Balik bisa beradu siapa yang lebih lama menyelam.
- **Gemuruh (Jupiter, Balai Guntur):** Paman Garang mengagumi bangsa guntur, tetapi Gemuruh mengajarinya bahwa suara keras tidak sama dengan suara yang didengar.
- **Halimun (Pluto, Kampung Hati):** bangsa kabut yang hangat, kebalikan dari Kabut Jelaga. Mereka bisa mengajarkan bahwa kabut tidak selalu jahat, asal tidak lahir dari api.
- **Pulau Langit (Lv 60 sampai 100):** Sembrani yang sudah dewasa terbang bermigrasi di atas Pulau Langit. Pemain yang sudah menunggang Si Rukun bisa melihat kawanan itu di sana.
- **Monster sampah di darat (Raja Gumpal, Ratu Plastik, dan lainnya):** Bukit Asap di Pilar Mas sudah mengajarkan bahaya asap. Arga menyambungkan pesan itu dengan kebakaran hutan.
- **Warga Pilar Mas:** Kang Samudra (pembuka), awak Pelabuhan Nusantara yang melihat naga di atas kapal, dan Bi Eneng yang bisa menjual "buah ara untuk naga" setelah tamat.
- **Teman seperjalanan:** Layang (dengan Kilap) bergabung ke `PTS` setelah tamat. Selam bisa menyusul sebagai teman kedua. Contoh `ucap` Layang:
  - bumi: "Pilar Mas datar sekali! Di mana tebingnya? Aku mau lompat."
  - kapal: "Kapal ini terbang tanpa sayap? Kilap pasti cemburu."
  - triton: "Air lagi. Selam pasti senang. Aku pura-pura senang saja."
  - venus: "Kota di atas awan! Akhirnya ada yang mengerti hidup di ketinggian."

## 10. Fakta dunia nyata (untuk `FAKTA`)

Repo mewajibkan fakta bersumber. Usulan fakta dan sumbernya:

1. **Julang Sulawesi** (rangkong bermahkota merah) hanya hidup di Indonesia: di Sulawesi dan beberapa pulau di dekatnya. ([Wikipedia: Knobbed hornbill](https://en.wikipedia.org/wiki/Knobbed_hornbill))
2. Saat bertelur, rangkong betina **menutup dirinya di lubang pohon**, dan jantannya menyuapi makanan lewat celah sempit. ([Wikipedia: Knobbed hornbill](https://en.wikipedia.org/wiki/Knobbed_hornbill))
3. Rangkong adalah **penyebar biji** yang penting bagi hutan tropis, karena biji buah yang dimakannya tumbuh di tempat lain. ([Wikipedia: Knobbed hornbill](https://en.wikipedia.org/wiki/Knobbed_hornbill))
4. Pari manta mendatangi **stasiun pembersih** di terumbu karang, tempat ikan kecil memakan parasit di kulitnya. ([Wikipedia: Manta ray](https://en.wikipedia.org/wiki/Manta_ray))
5. Pari manta punya **otak terbesar di antara semua ikan**, dan lebarnya bisa mencapai **7 m**. ([Wikipedia: Manta ray](https://en.wikipedia.org/wiki/Manta_ray))
6. Pari manta kadang **melompat keluar dari air**. Belum ada yang tahu pasti alasannya. ([Wikipedia: Manta ray](https://en.wikipedia.org/wiki/Manta_ray))
7. Di Kepulauan Spermonde, Sulawesi, peneliti merekam **lebih dari 8.000 ledakan bom ikan** setahun. Puing karang bekas ledakan membuat karang baru sulit tumbuh, tetapi karang bisa pulih kalau pengeboman berhenti dan karangnya ditanam ulang. ([Yale Environment 360](https://e360.yale.edu/digest/bomb-fishing-coral-reefs))
8. Tahun **2015**, kebakaran di lahan gambut Sumatra dan Kalimantan membuat asap tebal. Api gambut bisa **menyala di bawah tanah berbulan-bulan**, dan di Kalimantan jarak pandang sempat kurang dari **50 meter**. ([NASA Earth Observatory](https://science.nasa.gov/earth/earth-observatory/smoke-blankets-indonesia-86681/))

Seperti rumah lain, cerita ini diberi catatan bahwa Arga, Sembrani, Bahari, dan Teluk Seribu Menara adalah **khayalan**. Fakta kebakaran 2015 sebaiknya disampaikan dengan tenang, karena kabut asap masih dialami banyak keluarga di Sumatra dan Kalimantan.

## 11. Data teknis usulan

```js
// e_model_ras.js
RASH.arga = 2.9;             // tinggi ramping; anak 0.65, pemimpin skala 1.1
RASM.arga = (b,g,v)=>{...}   // dua tanduk pendek, telinga kecil membulat, sanggul, bercak sisik berpendar
// suku lewat pilihan tambahan: rasBuat('arga',{v, suku:'pawana'|'ranu'})
//   badan, kulit, wajah, pakaian SAMA untuk dua suku; yang beda hanya tekstur corak:
//   pawana: Corak Angin (garis helai bulu, emas)   ranu: Corak Riak (lingkaran riak, gading)
//   proporsi: leher, lengan, dan kaki dipanjangkan, bahu dan pinggang dirampingkan

// model naga baru, misalnya e_model_naga_arga.js
// sembrani: badan ular, sayap berbulu, paruh dan tanduk mahkota, ekor kipas bulu
// bahari:   badan pipih, dua pasang sirip lebar, sungut, bintik perut acak per ekor
// rukun:    anak naga dengan sayap kecil dan sirip

// berkas wilayah baru, misalnya hz_zzzzzz_zzzzzzzzzz_xb_arga.js (dimuat sesudah wilayah 12 ras)
const ARGA = wlDaftar({
  slot:12, id:'arga', nm:'Teluk Seribu Menara', ic:'🐉', planet:'arga',   // tanpa asal
  ket:'laguna penunggang naga bangsa Arga (planet Arga)', kapal:[15,177], kapalN:'🐉 Si Mega',
  sambut:'Laguna menara batu tempat bangsa Arga terbang dan menyelam bersama naganya',
  tamat:'Telur Senandung menetas, dua suku bernyanyi lagi',
  bentuk:'pulau', pulau:[ /* menara batu dan tepi laguna */ ], jembatan:[ /* jembatan tali, jalan papan */ ],
  distrik:[ /* 10 distrik di bagian 6 */ ],
  langkah:[ /* 8 langkah di bagian 7 */ ],
  orang:[ /* layang, selam, kemuning, sangga, gending, garang, ijuk, cadik, siput */ ],
  lagu:{ /* dua bagian: tinggi (suling) untuk Pawana, rendah (gong) untuk Ranu */ }
});
```

- **Planet:** `ARGA.bumi=false` membuatnya muncul di Meja Rute (`izTujuan`, iz 2). `wlPintuAsal` langsung selesai bila `asal` kosong. Tata bintang `GXS.naga` dan rupa planet `EB_RUPA.arga` dipasang di berkas wilayah. `izTerbang` memilih `naga` untuk tujuan `arga`, `izSis` mengenal `naga` supaya tombol mendarat muncul, dan `flAntariksa` mencari planet Arga di `GXS.naga`.
- **Menyelam di laguna:** bisa memakai cara renang di Pantai (`hz_zzzz_pantai.js`) dan pelajaran dari perbaikan selam Segara (v2.92.1).
- **Menunggang naga:** Sembrani bisa memakai gerak terbang yang sudah ada (`hz_zterbang.js` milik naga GM, atau `rkTerbang` dengan `tunggang`). Bahari perlu gerak baru di permukaan air (mirip perahu di `hz_zzzz_perahu.js`) dan saat menyelam.
- **Simpanan:** `RS.rs.p.arga = {v, a, c}` seperti wilayah lain. Si Rukun (tumbuh, makan, siulan) dan Buku Naga perlu simpanan sendiri, dan kuncinya harus ditambahkan ke `KS` di `akun.js` dan `KUNCI` di `akun-server/periksa.js` bila ikut akun.
- Aturan daftar yang hanya boleh ditambah di akhir (`EQ`, `COS`, `PETS`, `MOBIL`, `KISAH`, `PTBAB`) tetap berlaku. Si Rukun sebagai pet atau tunggangan ditambahkan di akhir daftar.
- **Ukuran:** karena Arga setinggi 2,9 m, pintu rumah, jembatan tali, dan pelana di Teluk dibuat untuk ukuran mereka. Kamera percakapan perlu dicek supaya wajah warga dewasa tetap terlihat saat bicara dengan pemain.
- **Hemat:** kawanan naga di langit, lamun, dan ikan memakai InstancedMesh dan dikurangi di mode Ringan dan `HEMAT`. Naga yang jauh cukup berupa siluet sederhana.

## 12. Hal yang perlu diputuskan Irpan

1. **Nama** bangsa (Arga), suku (Pawana dan Ranu), naga (Sembrani, Bahari, Si Rukun), wilayah (Teluk Seribu Menara), dan tokoh: sudah cocok, atau mau diganti?
2. ~~**Letak pintu masuk**~~: sudah diputuskan, planet sendiri seperti bangsa lain (lewat Meja Rute).
3. **Si Rukun**: sementara dibangun sebagai keduanya. Ia peliharaan yang mengikuti pemain, dan setelah dewasa bisa dinaiki di seluruh peta. Terbang dan berenang hanya di Teluk Seribu Menara. Perlu diubah?
4. **Badan bangsa untuk pemain**: apakah pemain nanti boleh memilih menjadi Arga (Pawana atau Ranu), atau cukup sebagai warga dan teman jalan?
5. **Urutan bab**: sementara Arga ada di bagian **Kisah tambahan**, di luar dua belas bab, supaya hitungan Dua Belas Nada dan festival penutup tidak berubah. Perlu dijadikan Bab 14?

## Sumber riset

- Cara perancang *Avatar* membuat makhluk dan budaya yang terasa nyata (hanya sebagai ilham genre): [National Geographic](https://www.nationalgeographic.com/culture/article/avatar-fire-and-ash-production-design-science)
- Ilham pemandangan menara batu kapur di atas laut (tempatnya khayalan): [Wayag, Raja Ampat (Indonesia Travel)](https://www.indonesia.travel/fr/en/destinations/maluku-papua/raja-ampat/wayag-island)
- Sumber fakta: lihat bagian 10.
