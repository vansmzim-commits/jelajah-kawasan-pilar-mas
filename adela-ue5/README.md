# Adela — Karakter Utama Pilar Mas Open World (v1.0)

## Isi paket

| File | Fungsi |
|---|---|
| `Adela_SK.fbx` | Skeletal mesh + skeleton + 6 animasi (satuan cm, siap UE5) |
| `anims/Adela_*.fbx` | Animasi terpisah per gerakan (skeleton saja, tanpa mesh) |
| `Adela.glb` | Versi glTF (meter) untuk web/three.js, Godot, Blender, dan cek cepat |
| `Adela.blend` | File sumber Blender 5.1 (bisa diedit) |
| `tex/Adela_Face_*.png` | 9 tekstur ekspresi wajah (tukar tekstur di material wajah) |
| `source/` | Script pembuat model (Python/Blender), untuk dibangun ulang atau diubah |
| `preview/` | Render tampak 4 arah, wajah, pose animasi, renang |

## Spesifikasi

- Tinggi 1,23 m (123 cm di UE5), menghadap −Y di Blender (menjadi +X di UE5 setelah impor FBX standar).
- 44.756 verteks / 83.920 segitiga, satu mesh, 11 material (kulit, wajah, rambut, gaun, gaun gelap, pita, putih, sepatu, sol, tas, tali tas).
- Maksimal 4 pengaruh tulang per verteks, bobot sudah dinormalisasi.
- Skeleton 24 tulang dengan nama mengikuti UE5 Mannequin:
  `pelvis, spine_01, spine_02, neck_01, head, clavicle_l/r, upperarm_l/r, lowerarm_l/r, hand_l/r, thigh_l/r, calf_l/r, foot_l/r, ball_l/r`
  ditambah tulang rambut `ponytail_01..03`. Objek armature bernama `root`, jadi di UE akan menjadi tulang root.
- Animasi berjalan di tempat (in-place), 30 fps:

  | Animasi | Frame | Keterangan |
  |---|---|---|
  | Adela_Idle | 60 | napas, kepala bergoyang pelan |
  | Adela_Walk | 30 | siklus jalan berulang |
  | Adela_Run | 20 | lari, badan condong, siku menekuk |
  | Adela_Jump | 36 | jongkok, melompat, mendarat |
  | Adela_Wave | 48 | melambai tangan kanan |
  | Adela_Swim | 40 | gaya bebas telungkup, kepala di atas air |

  Ponytail ikut berayun di setiap animasi.
- Ekspresi wajah: Senang (default), Tertawa, MataBerkedip, Terkejut, Penasaran, Berpikir, Sedih, Kesal, Semangat.

## Cara impor ke Unreal Engine 5

1. Seret `Adela_SK.fbx` ke Content Browser.
   - Pilih **Skeletal Mesh**, Skeleton: *(kosong, buat baru)*.
   - **Import Animations: aktif**, Import Uniform Scale: **1.0**.
   - Material Import Method: *Create New Materials*, Import Textures: aktif.
2. Hasilnya: `Adela_SK`, `Adela_SK_Skeleton`, `Adela_SK_PhysicsAsset`, material, dan 6 AnimSequence.
3. Jika ingin nama animasi yang rapi, impor juga `anims/Adela_*.fbx` dan pilih skeleton `Adela_SK_Skeleton` (Import Mesh: nonaktif).
4. Ganti ekspresi: buka material `M_Adela_Face`, jadikan Texture Sample sebagai **Texture Parameter** (misalnya `FaceTex`). Di Blueprint, buat Dynamic Material Instance lalu `Set Texture Parameter Value` dengan salah satu `Adela_Face_*`.
5. Pakai di Third Person Template:
   - **Cara cepat:** di Blueprint karakter, ganti Skeletal Mesh menjadi `Adela_SK`. Buat Blend Space 1D (Idle 0 → Walk 150 → Run 400 cm/s), lalu pakai di Animation Blueprint baru dengan state Jump dan Swim.
   - **Cara retarget:** pakai animasi Mannequin. Buat IK Rig untuk Adela, lalu IK Retargeter Mannequin → Adela. Nama tulangnya sudah sama, jadi chain bisa dipetakan otomatis. Rantai jari tidak ada, karena tangan berbentuk mitten.
6. Kapsul karakter: Half Height kira-kira **62**, Radius kira-kira **22** (karakter anak, lebih kecil dari Mannequin).

## Kendala yang masih ada

- Paket ini **belum diuji di dalam Unreal Engine 5** karena UE tidak tersedia di lingkungan pembuatan. Yang sudah diuji: impor ulang FBX dan GLB di Blender (tulang, animasi, skala, bobot, tekstur), serta render preview.
- Model dibuat secara prosedural (bentuk dasar yang dihaluskan), bukan dipahat tangan oleh seniman 3D. Bentuknya sudah mengikuti desain Adela (rambut cokelat bergelombang, ponytail, pita pink besar, gaun pink berkerah putih dengan dua garis putih, pita pinggang, kaus kaki berenda, sepatu putih, tas ransel pink). Tapi detailnya belum sehalus ilustrasi referensi: helai rambut, lipatan gaun, dan wajah 3D yang benar-benar dipahat. Untuk kualitas setara render referensi, file `.blend` ini bisa dijadikan blockout/rig dasar oleh modeler.
- Ekspresi wajah memakai tukar tekstur, bukan morph target/blendshape.
- Tangan berbentuk mitten (ibu jari + telapak), tanpa tulang jari.
- Rok di-skin ke panggul dan paha, tanpa simulasi kain. Pada lari atau lompat ekstrem bisa sedikit menembus kaki. Bisa ditambah Cloth/Chaos atau tulang rok bila perlu.
- Animasi dibuat dengan keyframe prosedural. Gerakannya wajar untuk game, tapi tidak seluwes motion capture.
