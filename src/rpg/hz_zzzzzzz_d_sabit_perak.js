/* =====================================================================
   SABIT PERAK DI ATAS LUNA RAYA v2.96 — kapal induk Luna Raya melayang di langit utara Kota Luna Raya.
   Modelnya e_model_kapal_luna.js (klnBuat), alatnya e_bahan_kapal_ras.js.
     SBP.at   letak dari pusat kota (u, tinggi, w) dan arah haluan. Di barat laut supaya terlihat di sebelah kubah dari pelabuhan, di luar jalur kapal induk Nox (barat) dan rasi (timur laut).
   SBP.diam: kapal tidak mengayun, dipakai selama pemain di atasnya atau di jalan ke sana (hz_zzzzzzz_e_naik_sabit.js).
   Dari Bulan hanya hiasan: tidak menghalangi, tidak memberi bayangan, dan tidak mengubah hitungan serangan Nox.
   Lebih jauh dari SBP.maks kapal digambar lebih dekat dengan ukuran mengecil (sudut pandangnya sama), supaya tidak terpotong batas pandang.
   Bahan kapal memakai cahaya bersama KIU milik Nusantara; di Bulan nilainya (dan terang bahan kapal) diganti lalu dikembalikan saat pergi.
   SBP.ge: jarak kapal sudah maju dari tempatnya (film berangkat, hz_zzzzzzz_g_kemudi_sabit.js).
   SBP.G = [bentuk penuh, bentuk ringkas]; bentuk ringkas dipakai mulai 330 m, dan selalu di mode Ringan.
   ===================================================================== */
const SBP={at:[-250,238,-330],ry:1.66,maks:690,diam:false,K:null,g:null,on:false,cd:3,sH:new THREE.Color(),sZ:new THREE.Color(),sL:new THREE.Color(),sun:new THREE.Vector3(),sC:new THREE.Color()};
const _sp1=new THREE.Vector3(),_sp2=new THREE.Vector3(),_spq=new THREE.Quaternion();
function spBangun(){if(SBP.K||!BLN.siap)return;const g=new THREE.Group(),K=klnBuat();g.add(K.g);g.traverse(o=>{o.userData.nc=true;if(o.isMesh)o.castShadow=o.receiveShadow=false});K.mesin=.35;{const f=ringkas(klnBadanG(),GFX.r?HEMAT?2.6:2:1.2);SBP.G=[GFX.r?f:klnBadanG(),f]}if(GFX.r){K.jet.visible=false;K.g.traverse(o=>{if(o.isSprite)o.visible=false})}BLN.G.add(g);SBP.K=K;SBP.g=g}
{const f=bulanBangun;bulanBangun=function(){const b=!BLN.siap;f();if(b)try{spBangun()}catch(e){console.error('Sabit Perak',e)}}}
function spCahaya(on){if(on===SBP.on)return;SBP.on=on;SBP.tr=1.75;[klnM(),klDekM(),klnStikerM(),jtM()].forEach(m=>m.color.setScalar(on?1.75:1));if(on){['sH','sZ','sL','sC','sun'].forEach(k=>SBP[k].copy(KIU[k].value))}else['sH','sZ','sL','sC','sun'].forEach(k=>KIU[k].value.copy(SBP[k]))}
function spTick(dt,t){const di=!!SBP.K&&BLN.siap&&diBln(pl.position)&&!BLJ.on&&!MDN.on&&!EB.on;if(SBP.K)SBP.g.visible=di;spCahaya(di);if(!di)return;
 KIU.sH.value.setHex(0x2a3040);KIU.sZ.value.setHex(0x060a16);KIU.sL.value.setHex(0x4a4c58);KIU.sC.value.setHex(0xfff8ee);KIU.sun.value.copy(_bs);KIU.si.value=.55;KIU.t.value=t/1000%5000;
 const K=SBP.K,[u,h,w]=SBP.at,T=t/1000,G=SBP.diam?0:1,ge=SBP.ge||0,asli=_sp1.set(BLC[0]+u+Math.sin(SBP.ry)*ge,h+Math.sin(T*.21)*2.6*G,BLC[1]+w+Math.cos(SBP.ry)*ge),c=cam.position,d=asli.distanceTo(c),k=SBP.diam?1:Math.min(1,SBP.maks/d);
 SBP.g.position.copy(c).lerp(asli,k);SBP.g.scale.setScalar(k);SBP.g.rotation.set(Math.sin(T*.17)*.006*G,SBP.ry,Math.sin(T*.13+1)*.01*G);
 // di atas kapal warnanya diredupkan supaya putihnya tidak silau dari dekat
 {const T2=d<300&&(SBP.diam||NSF.on)?1.22:1.75;if(Math.abs((SBP.tr??1.75)-T2)>.004){SBP.tr=(SBP.tr??1.75)+(T2-(SBP.tr??1.75))*(d<300?1:Math.min(1,dt*4));klnM().color.setScalar(SBP.tr);klnStikerM().color.setScalar(SBP.tr)}}
 K.badan.geometry=SBP.dalam?SBP.dalam:SBP.G[d<330?0:1];if(!GFX.r)K.jet.visible=d<330;
 // rincian kecil hanya dikerjakan dan digambar kalau pemain berada hampir di bawah kapal
 if(d<560){K.garap(3);K.jarak(c)}else if(K.dekat.visible)K.dekat.children.forEach(o=>o.visible=false);
 // saat Nox menyerang, turet membidik kapal induk mereka
 const P=srPerang()&&SRG.T>18&&SRG.T<SRX&&!SRG.jatuhI;K.meriam.forEach((q,i)=>{let ry=q.a0,rx=-.1;if(P){_sp2.set(SRG.ix,SRG.iy,SRG.iz).sub(SBP.g.position).applyQuaternion(_spq.copy(SBP.g.quaternion).invert()).divideScalar(k);_sp2.x-=q.x;_sp2.y-=q.y+3;_sp2.z-=q.z;ry=Math.atan2(_sp2.x,_sp2.z);rx=Math.max(-1.2,Math.min(.2,-Math.atan2(_sp2.y,Math.hypot(_sp2.x,_sp2.z))))}q.ry+=beda(ry,q.ry)*Math.min(1,dt*1.6);q.rx+=(rx-q.rx)*Math.min(1,dt*2)});
 if(P&&srLihat()&&(SBP.cd-=dt)<=0){SBP.cd=(GFX.r?3.2:1.5)+Math.random()*1.4;const i=Math.random()*K.meriam.length|0,q=K.meriam[i];q.m=1.6;SBP.g.updateMatrixWorld(true);const s=Math.sin(q.ry),e=Math.cos(q.ry),a=new THREE.Vector3(q.x+s*15,q.y+4,q.z+e*15).applyMatrix4(K.dalam.matrixWorld),b=new THREE.Vector3(SRG.ix+serak(70),SRG.iy+serak(16),SRG.iz+serak(70));laserFX(a,b,0x9fdcff,2.2,.34);if(!GFX.r)percik(b,8,0xbfeaff,20,{s:2,s1:.4,t:.6});srBunyi('meriam',SRG.ix,SRG.iz,.5,{r:.7})}
 K.tick(dt,T)}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);try{spTick(Math.min(dt,.05),t)}catch(e){if(!SBP.er){SBP.er=1;console.error('Sabit Perak',e)}}
 if(SBP.K&&SBP.g.visible&&playing&&!dlgOpen&&!B&&!RS.bl.sp&&!srPerang()&&RS.bl.v){RS.bl.sp=1;rsave();rtoast('🌙 Kapal induk SABIT PERAK','Lihat ke langit utara: kapal induk Luna Raya bersiaga di atas kota')}}}
if(BLN.siap)spBangun();// halaman dimuat ulang saat pemain di Bulan
window.__spk={SBP,KLD,spBangun};
