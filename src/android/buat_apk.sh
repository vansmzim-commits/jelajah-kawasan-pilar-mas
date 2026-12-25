#!/bin/bash
# Membuat game/pilar-mas.apk. Perlu (Ubuntu): apt install aapt apksigner dalvik-exchange libandroid-23-java zipalign, JDK 11+, python3-pil
# Pakai: src/android/buat_apk.sh <versionCode> <versionName>
# Kunci tanda tangan TIDAK boleh masuk repo. APK baru harus memakai kunci yang sama, kalau tidak HP menolak memperbarui.
set -euo pipefail
KODE=$1 NAMA=$2
D=$(cd "$(dirname "$0")" && pwd) G=$(cd "$D/../../game" && pwd) K=${KUNCI:-/mnt/project-files/aplikasi-android/kunci}
A=/usr/lib/android-sdk/platforms/android-23/android.jar T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
cp -r "$D/res" "$T/res"
python3 - "$G" "$T/res" <<'P'
import sys,os
from PIL import Image,ImageFilter
g,r=sys.argv[1:]
a=Image.open(g+'/ikon-512.png').convert('RGBA');m=Image.open(g+'/ikon-maskable-512.png').convert('RGBA')
for n,k in (('mdpi',1),('hdpi',1.5),('xhdpi',2),('xxhdpi',3),('xxxhdpi',4)):
    d=f'{r}/mipmap-{n}-v4';os.makedirs(d)
    a.resize((int(48*k),)*2,Image.LANCZOS).save(d+'/ikon.png')
    # ikon adaptif hanya memperlihatkan 72 dari 108 dp di tengah; tepinya diisi latar yang diburamkan
    u,v=int(108*k),int(72*k);b=m.resize((u,u)).filter(ImageFilter.GaussianBlur(u/8));b.paste(m.resize((v,v),Image.LANCZOS),((u-v)//2,)*2);b.save(d+'/ikon_depan.png')
P
mkdir "$T/kelas" "$T/stub"
javac -nowarn --release 8 -cp "$A" -d "$T/stub" "$D"/stub/android/webkit/*.java
javac -nowarn --release 8 -cp "$A:$T/stub" -d "$T/kelas" "$D"/java/online/pilarmas/game/*.java
dalvik-exchange --dex --min-sdk-version=24 --output="$T/classes.dex" "$T/kelas"
aapt package -f -M "$D/AndroidManifest.xml" -S "$T/res" -I "$A" --min-sdk-version 24 --target-sdk-version 34 --version-code "$KODE" --version-name "$NAMA" -F "$T/a.apk"
(cd "$T" && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$K/pilarmas.jks" --ks-pass "file:$K/sandi.txt" --min-sdk-version 24 --out "$T/c.apk" "$T/b.apk"
cp "$T/c.apk" "$G/pilar-mas.apk"
apksigner verify --verbose --print-certs "$G/pilar-mas.apk" | head -8
