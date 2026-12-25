/* =====================================================================
   WILAYAH LUAS v2.91 — tiap bangsa Dua Belas Nada punya tanah luas di luar kotanya,
   kira-kira seluas Kawasan Pilar Mas (sekitar 450 x 450 m), dengan misi panjang lintas wilayah.
   Wilayah adalah rumah planet biasa (rmDaftar) yang letaknya di belakang semua rumah:
     pusat [3500, -12900 - 1000*i], batas x 3250..3750, z pusat ± 250 (di sela rumah planet yang berjarak 1000 m). Lantai yang diinjak di y = 0.
   wlDaftar({...}) mendaftarkan satu wilayah. Isian (u, w = koordinat setempat dari pusat):
     slot (0..11, menentukan letak; jangan diubah setelah rilis), id, asal ('mars' dst., atau 'arunala'; tanpa asal = wilayah di planetnya sendiri, setel H.bumi=false agar muncul di Meja Rute), nm, ket, ic, sambut, tamat, planet
     bentuk 'tanah' (satu daratan, batas(a) = jari-jari tepi pada sudut a) atau 'pulau' (pulau:[[u,w,r]], jembatan:[[a,b]])
     tanah {m, c(u,w,e) warna [r,g,b], y(u,w,e) tinggi di luar tepi, nu}   e = jarak ke tepi (negatif = di dalam)
     distrik [{k, nm, ket, u, w, r, bangun(K,H,o,X)}]  X = alat: X.halang(u,w,r) X.acak() X.lampu(...)
     jalan [[k1,k2], ...] jalan antar distrik (dicat di tanah, dijauhi hiasan)
     hias [{n, r, s:[a,b], buat(K,x,z,s,j,acak,H,o), di?(u,w), luar?}] benda tersebar di tanah kosong (luar: angka = di luar tepi, sejauh itu)
     tiangJalan {jarak, tepi, r, buat(K,x,z,ar,i,H,o)} lampu atau penanda di tepi jalan, o = pusat petak untuk X.lampu
     orang (sama dengan rmDaftar; boleh memakai di:'k distrik' untuk at relatif: at:[du,dw], di:'kebun')
     cari {langkah: {n, verb, btn, ic, c, jml, buat(H,i), di?(u,w), jauh, jd, jx, jt, koin}} benda yang dicari, disimpan sebagian
     langkah, lagu, kubah (isian rkKubah), cahaya (isian rkCahaya), bangun2(H) tambahan, langit2(H,dt,t,p)
     peta {bg, tanah, tepi, jalan, distrik:[warna]}
     pintu [u,w] gerbang pulang ke kota asal (dekat tiba)
   Pintu dari kota asal ke wilayah dipasang sendiri di dekat Batu Teleport kota itu.
   Pusat distrik sebaiknya bisa diinjak (penunjuk jalan mencari rute ke sana).
   Simpanan: RS.rs.p[id] = {v, a, c:{langkah: bit benda yang sudah ditemukan}}.
   ===================================================================== */
const WLL=[],WLB=250,WLG=1;// setengah lebar batas, ukuran petak penghalang (m)
const wlAcak=s=>{let x=(s*9301+49297)%233280||1;return()=>(x=(x*16807)%2147483647)/2147483647};
const wlHal=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
const wlRiak=(u,w,s=1)=>Math.sin(u*.031*s+1.7*Math.sin(w*.017*s))*.5+Math.sin(w*.043*s-u*.012*s)*.35+Math.sin((u+w)*.091*s)*.15;
// jarak titik ke ruas
const wlRuas=(u,w,a,b,c,d)=>{const X=c-a,Z=d-b,l=X*X+Z*Z||1,k=Math.max(0,Math.min(1,((u-a)*X+(w-b)*Z)/l));return Math.hypot(a+X*k-u,b+Z*k-w)};
const wlS=H=>{const s=rmS(H);if(!s.c||typeof s.c!=='object')s.c={};return s};
const wlPunya=(H,a,i)=>!!((wlS(H).c[a]||0)&1<<i),wlSudah=(H,a)=>{const C=H.cariL[a];return C?C.q.filter((_,i)=>wlPunya(H,a,i)).length:0};
const wlDekat=(H,a)=>{const C=H.cariL[a],p=pl.position;let b=null,d=1e9;if(!C)return null;C.q.forEach((q,i)=>{if(wlPunya(H,a,i))return;const e=Math.hypot(q.x-p.x,q.z-p.z);if(e<d){d=e;b=[q.u,q.w]}});return b};

function wlDaftar(o){const i=o.slot??WLL.length,c=[3500,-12900-1000*i],pulau=o.bentuk==='pulau',N=2*WLB/WLG,PG=new Uint8Array(N*N),r0=wlAcak(i*131+7);
 const D={};(o.distrik||[]).forEach(d=>D[d.k]=d);
 // penghalang: petak 1 m. Rumah dan menara di distrik tetap memakai circ bersama (K.bulat)
 const halang=(u,w,r)=>{const a=Math.floor((u-r+WLB)/WLG),b=Math.floor((u+r+WLB)/WLG),e=Math.floor((w-r+WLB)/WLG),f=Math.floor((w+r+WLB)/WLG);for(let y=Math.max(0,e);y<=Math.min(N-1,f);y++)for(let x=Math.max(0,a);x<=Math.min(N-1,b);x++){const U=x*WLG-WLB+.5*WLG,W_=y*WLG-WLB+.5*WLG;if(Math.hypot(U-u,W_-w)<r)PG[y*N+x]=1}};
 const kena=(u,w)=>{const x=Math.floor((u+WLB)/WLG),y=Math.floor((w+WLB)/WLG);return x<0||y<0||x>=N||y>=N||PG[y*N+x]===1};
 const batas=o.batas||(a=>205+20*Math.sin(3*a+.7)+12*Math.sin(5*a+2.1)),tepi=(u,w)=>Math.hypot(u,w)-batas(Math.atan2(u,w));
 const graf=pulau?rkGraf(o.pulau,o.jembatan||[],o.lb||2.2):null;
 const jalanL=(o.jalan||[]).map(([a,b])=>[D[a].u,D[a].w,D[b].u,D[b].w]),jalanD=(u,w)=>{let d=1e9;for(const j of jalanL){const e=wlRuas(u,w,...j);if(e<d)d=e}return d};
 const tepiE=pulau?(u,w)=>{let d=1e9;o.pulau.forEach(([a,b,r])=>{d=Math.min(d,Math.hypot(u-a,w-b)-r)});return d}:tepi;
 const darat=(u,w)=>Math.abs(u)<WLB-2&&Math.abs(w)<WLB-2&&(pulau?graf.di(u,w):tepi(u,w)<-2)&&!kena(u,w);
 // orang boleh ditaruh relatif ke distrik
 const orang=(o.orang||[]).map(q=>{if(!q.di_)return q;const d=D[q.di_],f=([a,b])=>[d.u+a,d.w+b];return Object.assign({},q,{at:f(q.at),jalan:q.jalan&&q.jalan.map(f)})});
 // bumi:true = tidak muncul di Meja Rute (izTujuan menyaringnya); wilayah dicapai lewat gapura di kota asalnya
 const W={id:o.id,nm:o.nm,ket:o.ket,ic:o.ic,planet:o.planet,sambut:o.sambut,tamat:o.tamat,wl:true,bumi:true,asal:o.asal,o,c,x0:c[0]-WLB,x1:c[0]+WLB,z0:c[1]-WLB,z1:c[1]+WLB,tiba:o.tiba,tp:o.tp,darat,orang,main:o.main||{},langkah:o.langkah,lagu:o.lagu,rute:rkRute,
  zona:[...(o.distrik||[]).map(d=>[d.nm,d.ket,d.u,d.w,d.r]),[o.nm,o.ket[0].toUpperCase()+o.ket.slice(1),0,0,WLB*.9]],
  halang,kena,tepiE,jalanD,graf,D,cariL:{},
  bangun:H=>wlBangun(H),
  langit(H,dt,t,p){if(o.cahaya)rkCahaya(...o.cahaya);if(playing&&!B){const s=o.matahari||[30,80,20];sun.position.set(p.x+s[0],s[1],p.z+s[2])}o.langit2&&o.langit2(H,dt,t,p)},
  peta:(H,X,Y,S)=>wlPeta(H,X,Y,S)};
 // penghalang dari isian tetap (danau, tebing) dipasang sejak awal supaya warga dan Batu Teleport berdiri di tempat yang benar
 (o.halang||[]).forEach(([u,w,r])=>halang(u,w,r));
 const H=rmDaftar(W);WLL.push(H);H.r0=r0;
 // benda yang dicari: letaknya tetap (acak dengan benih tetap), tersebar di seluruh wilayah
 Object.entries(o.cari||{}).forEach(([a,C])=>{a=+a;const r=wlAcak(i*977+a*31+3),q=[],jauh=C.jauh||48,boleh=C.di||(()=>true);
  if(C.pos)C.pos.forEach(([u,w])=>q.push({u,w}));
  for(let k=0;k<6000&&q.length<C.jml;k++){const u=(r()*2-1)*(WLB-24),w=(r()*2-1)*(WLB-24);if(!darat(u,w)||!boleh(u,w)||tepiE(u,w)>-8||q.some(e=>Math.hypot(e.u-u,e.w-w)<jauh)||(o.distrik||[]).some(d=>Math.hypot(d.u-u,d.w-w)<d.r*.9)||Math.hypot(u-H.tiba[0],w-H.tiba[1])<30)continue;q.push({u,w})}
  q.forEach(e=>{[e.x,e.z]=rmB(H,e.u,e.w)});H.cariL[a]={C,q,g:[]};
  q.forEach((e,j)=>BNO.push({name:C.n,verb:C.verb+' ',btn:C.btn,x:e.x,z:e.z,r:C.jarak||3.6,ada:()=>RMK.kini===H&&!AGM.on&&rmS(H).a===a&&!wlPunya(H,a,j),talk:()=>wlAmbil(H,a,j)}))});
 // gerbang pulang ke kota asal
 if(o.pintu){const[x,z]=rmB(H,...o.pintu);BNO.push({name:o.pintuN||'Gerbang Pulang',verb:'Lewati ',btn:'PULANG',x,z,r:4.2,ada:()=>RMK.kini===H&&!AGM.on,talk:()=>wlPulangTanya(H)})}
 if(o.kapal){const[x,z]=rmB(H,...o.kapal);BNO.push({name:o.kapalN||'Landasan Kapal',verb:'Naik ',btn:'BERANGKAT',x,z,r:4.2,ada:()=>RMK.kini===H&&!AGM.on,talk:()=>rmPergi(H,o.kapalN||'🛳️ Landasan',o.kapalX||'Dari sini kapal kecil mengantar tamu ke <b>Nusantara</b>.')})}
 ACH.push([o.id,o.sahabat||('Penjelajah '+o.nm),o.ic,'Tamatkan misi panjang di '+o.nm,()=>rmS(H).a>=o.langkah.length]);
 wlPintuAsal(H);
 // dipasang sesudah wlDaftar selesai, supaya kode pembangun boleh memakai nama wilayah yang dikembalikan
 setTimeout(()=>rmPulih(H),0);
 return H}

/* ---------- bangun: tanah, jalan, distrik, hiasan, benda dicari ---------- */
function wlBangun(H){const o=H.o,hm=GFX.r||HEMAT,r=wlAcak(WLL.indexOf(H)*53+11),X={halang:H.halang,acak:r,H,lampu:(K,oo,x,y,z,c,s,g)=>rkLampu(K,H,oo,x,y,z,c,s,g)};
 if(o.kubah)rkKubah(H,o.kubah);
 if(o.bentuk!=='pulau'){const T=o.tanah,nu=hm?(T.nu||150)*.7|0:T.nu||150,L=2*WLB+260;
  const yy=(u,w)=>{const e=H.tepiE(u,w);return e<=0?0:T.y?T.y(u,w,e):wlHal(0,70,e)*(26+14*wlRiak(u,w))};
  rkTanah(H,{lu:L,lw:L,nu,nw:nu,m:tataM[T.m]||tataM.rkbatu,uv:T.uv||11,y:yy,c:(u,w)=>{const e=H.tepiE(u,w),j=H.jalanD(u,w);let k=T.c(u,w,e);if(j<(T.lj||4.2)&&e<-3){const q=T.jalan||[1.12,1.08,1.02],f=wlHal(T.lj||4.2,(T.lj||4.2)-1.6,j);k=k.map((v,i)=>v*(1-f)+v*q[i]*f)}return k}})}
 else wlPulauBangun(H);
 // distrik
 (o.distrik||[]).forEach(d=>{const K=susunA(...rmB(H,d.u,d.w));d.bangun&&d.bangun(K,H,[d.u,d.w],X);rmPasang(H,K,d.u,d.w,d.lihat||300)});
 // hiasan tersebar, dikelompokkan per petak 125 m supaya bisa disembunyikan dari jauh
 const P=125,petak={};const ambil=(u,w)=>{const k=Math.floor((u+WLB)/P)+'_'+Math.floor((w+WLB)/P);return petak[k]||(petak[k]={K:susunA(...rmB(H,Math.floor((u+WLB)/P)*P-WLB+P/2,Math.floor((w+WLB)/P)*P-WLB+P/2)),u:Math.floor((u+WLB)/P)*P-WLB+P/2,w:Math.floor((w+WLB)/P)*P-WLB+P/2})};
 (o.hias||[]).forEach((h,j)=>{const n=Math.round(h.n*(hm?.55:1));let m=0;for(let k=0;k<n*30&&m<n;k++){const u=(r()*2-1)*(WLB-6),w=(r()*2-1)*(WLB-6),s=h.s?h.s[0]+r()*(h.s[1]-h.s[0]):1,R_=(h.r||1)*s;const e=H.tepiE(u,w);
   if(h.luar?!(e>2&&e<(h.luar||40)):!H.darat(u,w))continue;if(e>-R_-3&&!h.luar)continue;if(H.jalanD(u,w)<R_+4.5)continue;if((o.distrik||[]).some(d=>Math.hypot(d.u-u,d.w-w)<d.r+R_))continue;if(Math.hypot(u-H.tiba[0],w-H.tiba[1])<14+R_)continue;if(h.di&&!h.di(u,w))continue;
   if(Object.values(H.cariL).some(C=>C.q.some(q=>Math.hypot(q.u-u,q.w-w)<R_+3)))continue;
   const t=ambil(u,w);h.buat(t.K,u-t.u,w-t.w,s,m,r,H,[t.u,t.w]);if(h.r&&!h.luar)H.halang(u,w,R_);m++}});
 // tiang di tepi jalan (lampu, pelita, penanda), bergantian kiri dan kanan
 if(o.tiangJalan){const T=o.tiangJalan,J=T.jarak||24;let n=0;(o.jalan||[]).forEach(([a,b])=>{const A=H.D[a],B_=H.D[b],l=Math.hypot(B_.u-A.u,B_.w-A.w),ar=Math.atan2(B_.u-A.u,B_.w-A.w),c=Math.cos(ar),sn=Math.sin(ar);for(let d=A.r+6;d<l-B_.r-6;d+=J){const s=n%2?1:-1,u=A.u+sn*d+c*s*(T.tepi||5.6),w=A.w+c*d-sn*s*(T.tepi||5.6);if(!H.darat(u,w)){n++;continue}const t=ambil(u,w);T.buat(t.K,u-t.u,w-t.w,ar,n,H,[t.u,t.w]);if(T.r)H.halang(u,w,T.r);n++}})}
 Object.values(petak).forEach(t=>rmPasang(H,t.K,t.u,t.w,hm?190:260));
 // benda yang dicari
 Object.entries(H.cariL).forEach(([a,L])=>{a=+a;L.q.forEach((q,j)=>{const g=L.C.buat(H,j);if(!g)return;g.position.set(q.x,0,q.z);g.traverse(e=>e.userData.nc=true);H.G.add(g);L.g[j]=g;g.userData.y0=g.position.y})});
 H.gerak.push((dt,t)=>{const s=rmS(H);Object.entries(H.cariL).forEach(([a,L])=>{a=+a;L.g.forEach((g,j)=>{if(!g)return;const ada=s.a===a&&!wlPunya(H,a,j);g.visible=!!(ada||(L.C.tetap&&wlPunya(H,a,j)));if(ada){g.rotation.y=t/900+j;g.position.y=g.userData.y0+.25+.25*Math.sin(t/400+j)}})})});
 o.bangun2&&o.bangun2(H,X);
 // gerbang pulang
 if(o.pintu)wlGapura(H,H,o.pintu,o.warna||0xffd070,'Pulang ke '+(o.asalN||'kota'),o.asalIc||'🏠');}

// pulau-pulau di atas lautan (awan, laut, atau kehampaan): o.pulauRupa(K,H,o,r,i) menggambar badan pulau
function wlPulauBangun(H){const o=H.o;o.pulau.forEach(([u,w,r],i)=>{const K=susunA(...rmB(H,u,w));if(o.pulauRupa)o.pulauRupa(K,H,[u,w],r,i);else{arnPutar(K,'rkbatu',0,0,0,[[.1,-r*.8],[r*.3,-r*.62],[r*.62,-r*.36],[r*.9,-r*.14],[r*1.02,-.6],[r*1.02,.05],[r*.98,.08]],{c:0x7a6a5a,c1:0xd8c8b0,n:48,m:18,rata:1});K.geo('rkbatu',new THREE.CircleGeometry(r,48).rotateX(-Math.PI/2).toNonIndexed(),0xd8c8a8,0,.06,0,1,1,1)}rmPasang(H,K,u,w,(o.lihat||320)+r)});
 const J=o.jembatan||[];J.forEach(([a,b])=>{const[x0,z0]=H.graf.tepi(a,b,-1),[x1,z1]=H.graf.tepi(b,a,-1),l=Math.hypot(x1-x0,z1-z0),n=Math.max(2,Math.round(l/1.5)),ar=Math.atan2(x1-x0,z1-z0),K=susunA(...rmB(H,(x0+x1)/2,(z0+z1)/2)),m=[(x0+x1)/2,(z0+z1)/2];
  if(o.jembatanRupa)o.jembatanRupa(K,H,m,[x0-m[0],z0-m[1]],[x1-m[0],z1-m[1]],ar,l);else for(let k=0;k<=n;k++){const f=k/n;K.geo('vnpapan',_kbs,[0xc8a078,0xb08a68][k%2],x0+(x1-x0)*f-m[0],-.06,z0+(z1-z0)*f-m[1],4.4,.2,1.4,0,ar,0)}rmPasang(H,K,...m,360)});
 o.lautan&&o.lautan(H)}

/* ---------- gapura penghubung (gaya umum, warnanya dari bangsa) ---------- */
function wlGapura(H,Hp,[u,w],c,teks,ic,par){const G=new THREE.Group(),K=susunA(0,0),cc=new THREE.Color(c),gelap_=cc.clone().multiplyScalar(.45).getHex();
 [-1,1].forEach(s=>{arnPutar(K,'rkbatu',s*2.6,0,0,[[.75,0],[.62,.4],[.5,1],[.46,3.6],[.62,3.9],[.4,4.3],[0,4.4]],{c:0x6a5a50,c1:0xd8ccb8,n:12,m:10,rata:1});K.geo('sinar',vnTs,c,s*2.6,4.55,0,.32,.32,.32)});
 tor(K,'rklogam',gelap_,0,4.1,0,2.62,.16,0,0,0,32);tor(K,'sinar',c,0,4.1,0,2.2,.06,0,0,0,32);
 const g=K.jadi(false);scene.remove(g);G.add(g);const l=label(ic+' '+teks,'',3.4);l.position.y=6;G.add(l);const s=glowS(c,7,.45);s.position.y=2.2;G.add(s);
 const[x,z]=rmB(Hp,u,w);G.position.set(x,0,z);G.rotation.y=Math.atan2(-u,-w);G.traverse(e=>e.userData.nc=true);(par||Hp.G).add(G);return G}

/* ---------- mencari benda ---------- */
function wlAmbil(H,a,j){const L=H.cariL[a],C=L.C,s=wlS(H),q=L.q[j];s.c[a]=(s.c[a]||0)|1<<j;rsave(true);burst(q.x,1.8,q.z,24,C.c||0xffd070,6);SFX.magic();if(H.lagu)arNada('bilah',H.lagu.dasar+H.lagu.skala[j%H.lagu.skala.length]+(j>4?1200:0),.6);
 const n=wlSudah(H,a);ARAH.T=0;hudR();C.tiap&&C.tiap(H,j,n);if(n<L.q.length)return floatTxt(`${C.ic} ${n}/${L.q.length}`,'#fff0b8');
 setTimeout(()=>{rmMaju(H,a);say(C.jd,`${C.jx}<br><b>${arHadiah(C.koin||220,.14)}</b>`,[{t:C.jt||'Ayo! 🌟',p:1}])},700)}

/* ---------- pindah antara kota asal dan wilayah ---------- */
const wlBisa=()=>{if(B||DRIVE||FLY||ACT||AGM.on){toast('Belum bisa berangkat','Selesaikan dulu yang sedang berjalan');return false}if(RIDE.on)rideOff();if(typeof lepasTombol==='function')lepasTombol();return true};
function wlTaruh(x,z,yw){const p=pl.position;p.set(x,0,z);vy=0;yaw=yw;pitch=.2;pl.rotation.y=yw+Math.PI;pl.visible=true;cam.position.set(x+Math.sin(yw)*9,5,z+Math.cos(yw)*9);if(PET_ON){const q=petObj();if(q)q.g.position.set(x+1.5,0,z+1)}window.__mpSend&&window.__mpSend(true)}
function wlMasuk(H){if(!wlBisa())return;SFX.magic();gelapkan(()=>{rmBangun(H);rmTaruh(H,...H.tiba);toast(H.ic+' '+H.nm,H.sambut)},500)}
function wlPulang(H){if(!wlBisa())return;const A=wlAsal(H);if(!A)return;SFX.magic();gelapkan(()=>{if(A.H)rmBangun(A.H);wlTaruh(A.x,A.z,A.yw);toast(A.ic+' '+A.nm,'Kembali ke kota')},500)}
function wlPulangTanya(H){const A=wlAsal(H);say((H.o.asalIc||'🏠')+' '+(H.o.pintuN||'Gerbang Pulang'),`Gerbang ini membawamu pulang ke <b>${A?A.nm:'kota'}</b>.${rmS(H).a<H.langkah.length?`<br><small>Misimu di sini tersimpan. Kembali lewat gerbang yang sama kapan saja.</small>`:''}`,[{t:'🏠 Pulang ke kota',f:()=>wlPulang(H)},{t:'Masih menjelajah',p:1}])}
function wlMasukTanya(H){const s=rmS(H),n=H.langkah.length,a=Math.min(s.a,n);say(H.ic+' '+H.nm,`${H.o.ajak||H.sambut}<br><small>${s.v?(a>=n?'Misi di sana sudah kamu tamatkan. Wilayahnya tetap terbuka untuk dijelajahi.':`Kemajuan misi: langkah <b>${a+1} dari ${n}</b>.`):`Wilayahnya luas, kira-kira seluas Kawasan Pilar Mas. Misinya panjang, dan kemajuanmu tersimpan.`}</small>`,[{t:H.ic+' Berangkat ke '+H.nm,p:1,f:()=>wlMasuk(H)},{t:'Nanti saja'}])}
// pintu di kota asal: dicari tempat kosong di dekat Batu Teleport kota itu, setelah kotanya dibangun (rumah memasang penghalangnya sendiri)
function wlTempat(dr,c,u0,w0,ok){for(let k=0;k<160;k++){const d=6+k*.07,a=k*2.39996,u=u0+Math.sin(a)*d,w=w0+Math.cos(a)*d,[x,z]=c(u,w);if(!dr(u,w)||[[0,0],[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]].some(([e,f])=>!dr(u+e,w+f)))continue;if(circ.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+3.4))continue;if(BNO.some(q=>Math.hypot(q.x-x,q.z-z)<5))continue;if(ok&&!ok(u,w))continue;return[u,w]}return null}
function wlPintuAsal(W){const o=W.o;
 // wilayah Bumi yang dimasuki dari Pilar Mas (Teluk Seribu Menara): pintunya dipasang berkas wilayah itu sendiri, pulang ke titik pintuAsal
 // wilayah tanpa kota asal ada di planetnya sendiri: datang lewat Meja Rute, pulang lewat landasan kapal
 if(!o.asal)return;
 if(o.asal==='arunala'){const t=wlTempat((u,w)=>Math.hypot(u,w)<ARN.R-8&&!arnJalan(u,w,1),arnB,...(o.pintuAsal||[ARNL.tp[0]+12,ARNL.tp[1]-4]));if(!t)return console.warn('pintu wilayah tidak dapat tempat',o.id);const[x,z]=arnB(...t),a=Math.atan2(-t[0],-t[1]);W._pa={x:x+Math.sin(a)*2.6,z:z+Math.cos(a)*2.6,yw:Math.atan2(t[0],t[1]),nm:'Arunala',ic:'🪐'};wlGapura(W,{c:ARNC,G:ARN.G},t,o.warna||0xffd070,o.nm,o.ic);BNO.push({name:o.nm,verb:'Jelajahi ',btn:'BERANGKAT',x,z,r:4.2,ada:()=>diArn(pl.position)&&!AGM.on,talk:()=>wlMasukTanya(W)});return}
 const A=RMK.L.find(h=>h.id===o.asal);if(!A)return console.warn('kota asal wilayah tidak ada',o.id);W.asalH=A;
 W.pasangPintu=()=>{if(W._pa)return;const t=wlTempat(A.darat,(u,w)=>rmB(A,u,w),...(o.pintuAsal||A.tp));if(!t)return console.warn('pintu wilayah tidak dapat tempat',o.id);const[x,z]=rmB(A,...t),a=Math.atan2(-t[0],-t[1]);W._pa={H:A,x:x+Math.sin(a)*2.6,z:z+Math.cos(a)*2.6,yw:Math.atan2(t[0],t[1]),nm:A.nm,ic:A.ic};wlGapura(W,A,t,o.warna||0xffd070,o.nm,o.ic);BNO.push({name:o.nm,verb:'Jelajahi ',btn:'BERANGKAT',x,z,r:4.2,ada:()=>RMK.kini===A&&!AGM.on,talk:()=>wlMasukTanya(W)})};
 const f=A.bangun;A.bangun=h=>{f(h);W.pasangPintu()};if(A.siap)W.pasangPintu()}
// tempat pulang; kota asal dibangun dulu kalau belum (misalnya halaman dimuat ulang di wilayah)
const wlAsal=W=>{if(!W._pa&&W.asalH){rmBangun(W.asalH);W.pasangPintu()}return W._pa};

/* ---------- peta kecil ---------- */
function wlPeta(H,X,Y,S){const o=H.o,P=o.peta||{};mg.fillStyle=P.bg||'#2a1a14';mg.fillRect(0,0,328,258);
 if(o.bentuk==='pulau'){mg.strokeStyle=P.jembatan||'#e8d0a0';mg.lineWidth=Math.max(2,3*S);(o.jembatan||[]).forEach(([a,b])=>{const A=o.pulau[a],B_=o.pulau[b];mg.beginPath();mg.moveTo(X(A[0]),Y(A[1]));mg.lineTo(X(B_[0]),Y(B_[1]));mg.stroke()});o.pulau.forEach(([u,w,r])=>rkTitik(X,Y,S,u,w,r,P.tanah||'#c8a878',P.tepi))}
 else{mg.beginPath();for(let k=0;k<=96;k++){const a=k/96*Math.PI*2,R_=(o.batas||(a=>205+20*Math.sin(3*a+.7)+12*Math.sin(5*a+2.1)))(a)-2;mg[k?'lineTo':'moveTo'](X(Math.sin(a)*R_),Y(Math.cos(a)*R_))}mg.closePath();mg.fillStyle=P.tanah||'#c87a50';mg.fill();mg.strokeStyle=P.tepi||'#ffd0a0';mg.lineWidth=2.5;mg.stroke()}
 (o.halang||[]).forEach(([u,w,r])=>rkTitik(X,Y,S,u,w,r,P.halang||'rgba(0,0,0,.35)'));
 mg.strokeStyle=P.jalan||'rgba(255,240,210,.75)';mg.lineWidth=Math.max(2,4*S);(o.jalan||[]).forEach(([a,b])=>{const A=H.D[a],B_=H.D[b];mg.beginPath();mg.moveTo(X(A.u),Y(A.w));mg.lineTo(X(B_.u),Y(B_.w));mg.stroke()});
 (o.distrik||[]).forEach((d,i)=>rkTitik(X,Y,S,d.u,d.w,Math.max(6,d.r*.5),(P.distrik||['#ffd070'])[i%(P.distrik||['#ffd070']).length],'#ffffff'));
 const s=rmS(H);Object.entries(H.cariL).forEach(([a,L])=>{if(s.a!==+a)return;L.q.forEach((q,j)=>{if(!wlPunya(H,+a,j))rkTitik(X,Y,S,q.u,q.w,2.6,P.cari||'#ffe040','#5a3a00')})});
 if(o.pintu)rkTitik(X,Y,S,...o.pintu,3,'#ffffff','#38bdf8')}

/* ---------- penutup misi ---------- */
const wlTamat=(H,a,judul,x,t)=>{if(rmS(H).a!==a)return;rmMaju(H,a);SFX.magic();achCheck();const p=pl.position;for(let k=0;k<8;k++)setTimeout(()=>burst(p.x+Math.sin(k*2.4)*6,5+k%3*2,p.z+Math.cos(k*2.4)*6,34,[0xffd070,0xff7a9a,0x7ad0ff,0xa0ff9a][k%4],9),k*260);say(judul,`${x}<br><b>${arHadiah(900,.5)}</b><br>Kamu sekarang <b>${H.o.sahabat||('Penjelajah '+H.nm)}</b>.`,[{t:t||'Terima kasih! 🌟',p:1}])};
// langkah biasa: bicara lalu maju, dengan hadiah kecil
const wlMaju=(H,a,judul,x,t)=>{if(rmS(H).a!==a)return;rmMaju(H,a);say(judul,`${x}<br><b>${arHadiah(120,.06)}</b>`,[{t:t||'Siap! 🌟',p:1}])};
window.__wl={WLL,wlMasuk,wlPulang,wlSudah,wlPunya,wlAmbil,arah:(y,p)=>{yaw=y;pitch=p}};
