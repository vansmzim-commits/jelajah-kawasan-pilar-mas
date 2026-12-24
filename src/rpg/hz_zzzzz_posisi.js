/* =====================================================================
   POSISI TERAKHIR v2.23 — memuat ulang halaman tidak mengembalikan pemain ke titik awal.
   Yang disimpan (localStorage, per perangkat, tidak ikut akun): tempat terakhir yang aman untuk berdiri.
     x y z, r arah badan, w arah kamera, k nomor kendaraan + 1 (urutan MOBIL, helikopter = 99), a pemilik (nama akun atau '')
   Saat bertarung, duel, misi robot, di dalam roket, atau memakai benda, catatan sebelumnya dibiarkan.
   Saat terbang atau berkendara yang dicatat adalah titik di bawahnya, kalau bisa diinjak.
   ===================================================================== */
const PSK='pilarmas-posisi',psNama=()=>(AKUN.info()||{}).nama||'';let psT=1,psAkhir='';
const psTetap=()=>!started||AKUN.muat()||B||ACT||TL.on||DU.back||RK.naik||BLJ.on||BLJ.akhir||KKP.on||pdL||RKA.M||AGM.on;
function psCatat(){if(psTetap())return;const p=pl.position,terbang=FLY||NG.air||!!window.__terbang,y=terbang||DRIVE?groundAt(p.x,p.z,p.y+.4):p.y,b=v=>Math.round(v*100)/100;
 // selama dikendarai badan kendaraan tidak menghalangi hit(), jadi titiknya sah bila tanahnya bebas
 if(![p.x,p.y,p.z].every(Number.isFinite)||hit(p.x,p.z,y))return;
 const s=JSON.stringify({x:b(p.x),y:b(Math.max(0,y)),z:b(p.z),r:b(pl.rotation.y),w:b(yaw),k:DRIVE?MOBIL.indexOf(MBL)+1:FLY?99:0,a:psNama()});
 if(s===psAkhir)return;psAkhir=s;try{localStorage.setItem(PSK,s)}catch(e){}}
function psPulihkan(){let s;try{s=JSON.parse(localStorage.getItem(PSK))}catch(e){}
 if(!s||s.a!==psNama()||![s.x,s.y,s.z,s.r,s.w].every(Number.isFinite))return;
 // wilayah berlevel hanya untuk progres yang memang sudah membukanya
 const di={x:s.x,z:s.z};if(diBln(di)){if(!RS.bl.v&&RS.lv<LVBULAN)return;if(!BLN.siap)bulanBangun()}else if(diArn(di)){if(!RS.rs.v)return;arnBangun()}else if(s.z<-1000&&!RS.langit&&RS.lv<LVL_)return;
 // kendaraan yang sedang dipakai ikut dipindahkan, pemain berdiri di sampingnya
 const C=s.k===99?HELI:s.k?MOBIL[s.k-1]:null;let x=s.x,z=s.z,y=groundAt(x,z,s.y+.4);
 if(C&&y<.3){C.ob[2]=-99;const muat=!carTabrak(C,x,z,s.r);C.ob[2]=C.w;if(muat)C.taruh(x,z,s.r)}
 if(hit(x,z,y)){const t=tmTempat(x,z);if(!t)return;[x,z]=t;y=groundAt(x,z,.4)}
 pl.position.set(x,y,z);pl.rotation.y=s.r;yaw=s.w;vy=0;cam.position.set(x+Math.sin(yaw)*9,y+5,z+Math.cos(yaw)*9);
 if(PET_ON){const o=petObj();o.g.position.set(x+1.5,y,z+1)}}
try{psPulihkan()}catch(e){console.warn('posisi terakhir tidak bisa dipasang',e)}
{const f=rpgTickF;rpgTickF=function(dt,...a){f(dt,...a);if((psT-=dt)<=0){psT=1;psCatat()}}}
addEventListener('pagehide',psCatat);document.addEventListener('visibilitychange',()=>{if(document.hidden)psCatat()});
// pengganti kebiasaan lama "muat ulang supaya kembali ke awal", juga jalan keluar kalau pemain terjepit
function keTitikAwal(){if(!tmBisa()||RKA.on||KKP.on||RK.naik||BLJ.on||pdL){SFX.fail();return toast('Belum bisa kembali','Turun dari kendaraan atau selesaikan kegiatanmu dulu')}closePanel();if(RIDE.on)rideOff();tpPergi(TP[0])}
