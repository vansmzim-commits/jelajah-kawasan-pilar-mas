/* =====================================================================
   GUDANG PESAWAT NUSANTARA — ruang di dalam lambung, tepat di bawah tempat parkir geladak.
     GDL        lift: 4 kotak robot, 6 pesawat jaga kecil, dan 1 palka badan SATRIA. u 0 = di geladak, 1 = di gudang dan geladak tertutup
     GDG.di     pemain sedang di dalam gudang; GDG.jln = pesawat disimpan karena kapal menjelajah luar angkasa
     gdSimpan(ya, jeda)  turunkan atau naikkan semua pesawat; gdTurun(o) = seberapa dalam sebuah robot turun
     Lubang di geladak, lambung, dan langit-langit digambar lewat KILB (e_bahan_kapal.js), jadi bentuk kapalnya tidak dirakit ulang.
   Sumbu setempat kapal: +z haluan, lantai gudang GDY, langit-langit GDA. Simpanan dihitung di tiap HP, tidak dikirim ke pemain lain.
   ===================================================================== */
const GDY=1.5,GDA=16.7,GDW=16.4,GDZ=[-104,69],GDT=KIB.dk-GDY,GDK=[19.5,-14],GDX=[13.4,-14],GDM=[-13.2,-55];// kios di geladak, lift orang di gudang, meja kendali lift
const gdLantai=()=>KI.y+GDY;
const GDL=[[0,51.4,15.4,14.9],[0,8.7,15,17],[0,-32.7,11,12.6],[0,-75.2,5.6,5.3]].map(([x,z,w,l],i)=>({j:'wira',i,x,z,w,l,t:GDT}))
 .concat(KIB.jet.map(([x,z,r],i)=>({j:'jet',i,x:x+Math.sin(r)*1.6,z:z+Math.cos(r)*1.6,w:6.6,l:7.2,t:5.3,r}))).concat([{j:'badan',i:0,x:0,z:-89,w:11,l:8,t:0}]);
GDL.forEach(q=>{q.u=q.ke=q.jd=0;q.ob=[q.x,q.z,q.w,q.l,-1];KIHL.push(q.ob);if(q.j==='jet')q.hl=KIHL.find(k=>k[0]===KIB.jet[q.i][0]&&k[1]===KIB.jet[q.i][1]&&k[2]===3.1)});
const GDB=GDL[GDL.length-1],gdPl=q=>ptS(0,.72,q.u),gdPintu=q=>q.j==='badan'?1-q.u:ptS(.7,1,q.u);// turunnya lantai lift; rapatnya pintu geladak
const gdTurun=o=>o.dek&&GDL[o.i]&&Math.hypot(o.dek[0]-o.K.dek[0],o.dek[1]-o.K.dek[1])<.1?gdPl(GDL[o.i])*GDT:0;
const gdAtas=o=>GDL[o.i].u===0;
function gdSimpan(ya,jeda=0){let n=0;for(const q of GDL){if(q.j==='badan')continue;if(q.j==='wira'&&ya){const o=WI.U[q.i];if(!o||o===WI.on||o.jg||o.tf)continue;if(!o.dek||Math.hypot(o.dek[0]-o.K.dek[0],o.dek[1]-o.K.dek[1])>.1||o.md)wiPulangkan(o)}if(q.ke!==(ya?1:0)){q.ke=ya?1:0;q.jd=n++*jeda}}return n}
// sebelum kapal berangkat: robot yang masih terbang atau terparkir di tempat lain dikembalikan ke kotaknya
function wiSemuaPulang(){for(const o of WI.U){if(!o.F[0]||o===WI.on)continue;if(o.jg)wjParkir(o);else if(!o.dek||o.tf||o.md)wiPulangkan(o)}}
function gdLangsung(u){GDL.forEach(q=>{if(q.j!=='badan'){q.u=q.ke=u;q.jd=0}})}
// sebelum robot dinaiki atau terbang sendiri, liftnya harus sudah di atas
const gdSiap=o=>{const q=GDL[o.i];if(q.u===0&&!q.ke)return true;q.ke=0;q.jd=0;return false};

/* ---------- ruang gudang ---------- */
const GDU={cL:{value:new THREE.Vector3()},st:{value:[0,1,2,3].map(()=>new THREE.Vector4())},sg:{value:0}};
const gdBahan=()=>new THREE.ShaderMaterial({side:THREE.DoubleSide,extensions:{derivatives:true},uniforms:{uD:{value:kiTDerau()},t:KIU.t,cL:GDU.cL,st:GDU.st,sg:GDU.sg,uH:KILB.uH,uHn:KILB.uHn},
 vertexShader:'attribute float aG;attribute vec3 color;varying vec3 p,n,c;varying float g;void main(){p=position;n=normal;c=color;g=aG;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:KILB.g+`uniform vec3 cL;uniform vec4 st[4];uniform float t,sg;uniform sampler2D uD;varying vec3 p,n,c;varying float g;
/* dua jalur lampu langit-langit, satu lampu tiap 12 m */
float lampu(vec2 q,float b){vec2 d=vec2(abs(abs(q.x)-7.),abs(fract(q.y/12.)-.5)*12.);return (1.-smoothstep(.45,.5+b,d.x))*(1.-smoothstep(3.6,3.7+b*2.,d.y));}
void main(){if(p.y>16.)kiLubang(p.xz);vec3 N=normalize(n),V=normalize(cL-p);if(dot(N,V)<0.)N=-N;float lt=step(.9,N.y)*step(p.y,1.6),nb=texture2D(uD,p.xz*.045+p.y*.05).b,nh=texture2D(uD,(abs(N.y)>.6?p.xz:abs(N.x)>.6?p.zy:p.xy)*vec2(.31,.31)).g;vec3 a=c*(.86+.28*nh);
 vec2 fw=fwidth(p.xz)+.001;
 if(lt>.5){vec2 q=abs(fract(p.xz/4.+.5)-.5)*4.;float s=max(1.-smoothstep(.015,.02+fw.x,q.x),1.-smoothstep(.015,.02+fw.y,q.y))*(1.-smoothstep(.3,1.2,fw.x));a*=1.-.55*s;a*=.82+.3*nb;a*=1.-.35*smoothstep(.55,.8,texture2D(uD,p.xz*.021).g);}
 vec3 L=vec3(.42,.47,.55)*(.75+.25*N.y);
 for(int s=0;s<2;s++)for(int k=-1;k<2;k++){vec3 l=vec3(s==0?7.:-7.,16.2,(floor(p.z/12.)+.5+float(k))*12.)-p;float r2=dot(l,l);L+=vec3(1.,.97,.9)*(max(0.,dot(N,l)/sqrt(r2))*.85+.15)*95./(70.+r2)*(1.-.45*sg);}
 L+=vec3(.75,.05,.03)*sg*(.3+.3*sin(t*5.));
 float ao=mix(.5,1.,smoothstep(0.,1.6,16.4-abs(p.x)))*mix(.6,1.,smoothstep(0.,1.2,p.y-1.5)*.7+lt*.3+.3*step(3.,p.y));
 if(lt>.5)for(int i=0;i<4;i++){float d=length((p.xz-st[i].xy)/vec2(9.,11.)/max(.45,st[i].w));ao*=1.-.62*st[i].z*(1.-smoothstep(.25,1.15,d));}
 vec3 o=a*L*ao;vec3 I=reflect(-V,N);float fr=.04+.6*pow(1.-clamp(dot(N,V),0.,1.),5.);
 if(lt>.5){float m=(16.6-p.y)/max(.05,I.y);vec2 h=p.xz+I.xz*m;o+=vec3(1.,.97,.9)*lampu(h,.8+nh*2.)*fr*(1.-.6*nb)*1.6*ao;}else o+=vec3(.55,.62,.7)*fr*.25;
 if(g>.4)o=c*(g>.9?1.15:.9+.25*sin(t*3.+p.z));
 gl_FragColor=vec4(o,1.);}`});
const gdRuang=()=>{const R=new Rakit(),hm=!!GFX.r,K=_kaKot(),b=(w,x,y,z,a,h,c,g=0,r=[0,0,0])=>R.ta(K,w,[x,y,z],r,[a,h,c],{g}),[A,B,C,D,E]=[0x6d7a88,0x4d5966,0x2a333d,0x9aa6b2,0xf0b429],zt=(GDZ[0]+GDZ[1])/2,P=GDZ[1]-GDZ[0],tg=GDA-GDY,yt=(GDA+GDY)/2;
 b(0x59636e,0,GDY-.1,zt,GDW*2,.2,P);b(0x2c343d,0,GDA+.05,zt,GDW*2,.1,P);[-1,1].forEach(s=>b(A,s*GDW,yt,zt,.2,tg,P));GDZ.forEach((z,i)=>{b(0x475360,0,yt,z,GDW*2,tg,.2);const s=i?-1:1;b(C,0,GDY+4.6,z+s*.2,17,9.2,.3);for(let k=0;k<5;k++)b(B,0,GDY+1+k*1.8,z+s*.42,16.2,1.5,.2);for(let k=0;k<9;k++)b(k%2?E:0x14181d,-8+k*2,GDY+9.5,z+s*.4,2,.5,.2)});
 // rusuk lambung, jalur lampu, pipa, dan jembatan servis di kedua sisi
 for(let z=-102;z<69;z+=hm?12:6){[-1,1].forEach(s=>{b(B,s*(GDW-.3),yt,z,.6,tg,.7);b(B,s*(GDW-1),GDA-1.1,z,2.2,.5,.6,0,[0,0,s*.6])})}
 for(let i=Math.ceil(GDZ[0]/12);i<=5;i++){const z=(i+.5)*12;if(z>GDZ[1]-3||z<GDZ[0]+3)continue;const tutup=GDL.some(q=>q.j!=='jet'&&Math.abs(q.z-z)<q.l+4&&q.w>6);[-1,1].forEach(s=>{const x=tutup?GDW-.75:7;b(0xfff6e0,s*x,GDA-(tutup?1.9:.15),z,tutup?.14:.9,tutup?.5:.1,7.2,1);b(D,s*x,GDA-(tutup?1.5:.08),z,tutup?.4:1.2,.16,7.6)})}
 [-1,1].forEach(s=>{[[13.6,.16,E],[13.1,.12,D],[12.7,.1,0xb23a3a]].forEach(([y,r,w])=>R.ta(cylG(r,r,P-1,8),w,[s*(GDW-.55),y,zt],[Math.PI/2,0,0]));
  b(B,s*(GDW-1.1),8.2,zt,2,.14,P-6);[8.75,9.3].forEach(y=>b(E,s*(GDW-2.1),y,zt,.07,.07,P-6));for(let z=-98;z<64;z+=hm?9:4.5)b(E,s*(GDW-2.1),8.75,z,.07,1.1,.07)});
 // kotak lift di lantai dengan garis bahaya
 GDL.slice(0,4).forEach((q,i)=>{const w=q.w-.2,l=q.l-.2;[-1,1].forEach(s=>{const n=Math.round(l),m=Math.round(w);for(let k=0;k<n;k++)b(k%2?E:0x15181d,s*w,GDY+.02,q.z-l+(k+.5)*2*l/n,.5,.04,2*l/n);for(let k=0;k<m;k++)b(k%2?E:0x15181d,-w+(k+.5)*2*w/m,GDY+.02,q.z+s*l,2*w/m,.04,.5)});b(0x3d4751,0,GDY+.01,q.z,w*2-.6,.03,l*2-.6);
  if(i<3)[-1,1].forEach(s=>[-1,1].forEach(e=>{b(D,s*Math.min(GDW-.7,q.w+.35),yt,q.z+e*(q.l-.6),.5,tg,.5);b(0x6fe0ff,s*Math.min(GDW-.98,q.w+.07),4.4,q.z+e*(q.l-.6),.06,3,.16,.6)}))});
 // rak alat, tangki, rudal di gerobak, peti
 const rak=(x,z,s)=>{b(C,x,GDY+1.6,z,1,3.2,3.4);for(let i=0;i<4;i++)b(D,x+s*.1,GDY+.5+i*.85,z,1.05,.07,3.3);for(let i=0;i<(hm?4:10);i++)b([0xc0392b,0x2f7fd0,E,0x4b8f5a][i%4],x+s*.2,GDY+.78+(i%3)*.85,z-1.3+(i*.77)%2.7,.6,.42,.5)};
 [[-15,28.6,1],[-15,-17,1],[15,-20.2,-1],[-15,-50,1],[15,-50,-1],[15,-60,-1],[-15,-66,1]].forEach(q=>rak(...q));
 [[14.4,30],[14.4,32.6],[-14.4,-62.6]].forEach(([x,z])=>{R.ta(cylG(1,1,2.6,hm?10:18),0xd7dde3,[x,GDY+1.5,z]);R.ta(sphG(1,hm?10:18,8),0xd7dde3,[x,GDY+2.8,z],[0,0,0],[1,.4,1]);R.ta(cylG(1.02,1.02,.3,hm?10:18),0xc0392b,[x,GDY+2,z])});
 [[-12.6,-64,0],[12.6,-66,0],[12.8,-54.5,0]].forEach(([x,z])=>{b(E,x,GDY+.55,z,1.7,.16,3.4);[-1,1].forEach(s=>[-1,1].forEach(e=>R.ta(cylG(.26,.26,.2,10),0x15181d,[x+s*.8,GDY+.26,z+e*1.2],[0,0,Math.PI/2])));[-.42,.42].forEach(q=>{R.ta(cylG(.2,.2,2.8,10),0xe8edf1,[x+q,GDY+.85,z],[Math.PI/2,0,0]);R.ta(gget('gdUjung',()=>new THREE.ConeGeometry(.2,.6,10)),0xc0392b,[x+q,GDY+.85,z+1.7],[Math.PI/2,0,0])})});
 // meja kendali lift dan pintu lift orang
 {const[x,z]=GDM;b(C,x,GDY+.55,z,1.1,1.1,3);b(D,x+.15,GDY+1.2,z,1.3,.1,3.2,0,[0,0,-.3]);[-.95,0,.95].forEach((k,i)=>b([0x5fe0ff,0x7dff9a,0xffc34d][i],x+.2,GDY+1.28,z+k,.8,.03,.75,.6,[0,0,-.3]));b(C,x-1.2,GDY+3,z,.2,2,3.6);b(0x2aa6d8,x-1.08,GDY+3,z,.04,1.6,3.2,.6)}
 {const[,z]=GDX,x=GDW-.9;b(D,x,GDY+2.1,z,1.6,4.2,4);b(C,x-.75,GDY+1.6,z,.2,3.2,2.6);[-.62,.62].forEach(k=>b(0xb9c4cf,x-.88,GDY+1.55,z+k,.08,3,1.18));b(0x7dff9a,x-.86,GDY+3.6,z,.08,.3,1.6,1)}
 return R.jadi()};
const gdKios=()=>gget('gdKios'+(GFX.r?'r':''),()=>{const R=new Rakit(),K=_kaKot(),b=(w,x,y,z,a,h,c,g=0)=>R.ta(K,w,[x,y,z],[0,0,0],[a,h,c],{g});b(0x55616f,0,1.6,0,3,3.2,3);b(0x2c3540,0,3.3,0,3.4,.25,3.4);b(0x9aa7b5,0,3.5,0,2.6,.2,2.6);[-1,1].forEach(s=>{b(0x20272f,s*1.5,1.4,0,.1,2.7,2);[-.48,.48].forEach(k=>b(0xaeb9c4,s*1.56,1.35,k,.06,2.5,.9));b(0x7dff9a,s*1.56,2.92,0,.06,.16,1.4,1);b(0xe9b43a,0,.12,s*1.52,3,.24,.06)});return R.jadi()});
KIHL.push([GDK[0],GDK[1],1.7,1.7,3.4]);
KIBG.splice(KIBG.length-1,0,()=>{const m=kiMesh(gdKios(),KIBH.l);m.position.set(GDK[0],KIB.dk,GDK[1]);const L=label('Gudang Pesawat','Lift ke bawah geladak',3);L.position.set(GDK[0],KIB.dk+4.9,GDK[1]);KI.G.add(L)});
function gdBangun(){if(GDG.G)return;const G=GDG.G=new THREE.Group();G.userData.nc=true;KI.G.add(G);const r=GDG.ruang=new THREE.Mesh(gdRuang(),GDG.bahan=gdBahan());r.frustumCulled=false;G.add(r);
 WIK.forEach((K,i)=>{const L=label(K.n,'Kotak lift '+(i+1),3.2);L.position.set(i%2?-GDW+1.6:GDW-1.6,GDY+9.6,GDL[i].z);G.add(L)});const L=label('Badan SATRIA S4','Bagian bawah dan atas',3.2);L.position.set(0,GDY+13.2,-95);G.add(L);const M=label('Meja Kendali Lift','Simpan atau keluarkan pesawat',2.2);M.position.set(GDM[0],GDY+4.7,GDM[1]);G.add(M);const N=label('Lift ke geladak','',2);N.position.set(GDX[0]+1,GDY+4.9,GDX[1]);G.add(N);
 const D=(x,z,ry,p,w,k,j)=>({x,z,ry,p,w:AWW[w],k,j,y:GDY+.02});GDG.awak=aRegu(G,'dek',[D(-13.6,-82.5,2.6,'periksa','hijau',1),D(0,-84,Math.PI,'tunjuk','kuning',2),D(13.8,-84,3.5,'jongkok','merah',0),D(-11.5,-51.8,.4,'bicara','putih',3),D(-10.4,-50.6,-2.5,'bicara','biru',1),D(12.6,-24.5,-1.3,'periksa','hijau',2),D(13,31.4,-1.7,'istirahat','ungu',0),D(12.2,-62,0,'jalan','navy',1,[[8.6,-50],[8.6,-66]])]);
 G.traverse(q=>{q.userData.nc=true})}
// lantai lift, pintu geladak, dan bibir lubang; dibuat saat pertama dipakai
function gdAlat(q){if(q.g)return q.g;const g=q.g=new THREE.Group(),dk=GDG.dekM||(GDG.dekM=kiBahanDek(KIV.dek.material.userData.tM,KIV.dek.material.userData.tB,1)),rata=(x0,x1)=>{const a=new THREE.PlaneGeometry(x1-x0,q.l*2).rotateX(-Math.PI/2);a.translate((x0+x1)/2,0,q.z);return a},ktk=(x0,x1,h)=>{const R=new Rakit();R.ta(_kaKot(),0x333c46,[(x0+x1)/2,-h/2-.02,q.z],[0,0,0],[x1-x0,h,q.l*2]);[-1,1].forEach(s=>R.ta(_kaKot(),0xe9b43a,[(x0+x1)/2,-.2,q.z+s*q.l],[0,0,0],[x1-x0,.25,.06]));return R.jadi()};
 const pr=(x0,x1,h)=>{const p=new THREE.Group(),a=new THREE.Mesh(rata(x0,x1),dk),b=new THREE.Mesh(ktk(x0,x1,h),KIBH.l);a.receiveShadow=!GFX.r;p.add(a,b);g.add(p);return p};
 if(q.t)q.la=pr(q.x-q.w,q.x+q.w,.7);q.pi=[pr(q.x-q.w,q.x,.8),pr(q.x,q.x+q.w,.8)];
 const R=new Rakit(),y0=q.j==='jet'?KIB.dk-q.t-1:GDA,h=KIB.dk-y0,y=y0+h/2-.01;[-1,1].forEach(s=>{R.ta(_kaKot(),0x454f5a,[q.x+s*(q.w+.1),y,q.z],[0,0,0],[.2,h,q.l*2+.4]);R.ta(_kaKot(),0x454f5a,[q.x,y,q.z+s*(q.l+.1)],[0,0,0],[q.w*2,h,.2]);R.ta(_kaKot(),0xffc34d,[q.x+s*(q.w-.03),KIB.dk-1.4,q.z],[0,0,0],[.06,.16,q.l*2-.6],{g:1})});q.bi=new THREE.Mesh(R.jadi(),KIBH.l);g.add(q.bi);g.traverse(m=>{m.userData.nc=true;m.frustumCulled=false});KI.G.add(g);return g}
function gdGambar(q){const buka=q.u>0&&(q.j==='badan'||q.u<1),dl=GDG.di&&q.j!=='jet';if(!buka&&!(dl&&q.u===1)){if(q.g)q.g.visible=false;return buka}const g=gdAlat(q);g.visible=true;const y=KIB.dk+.012,d=gdPintu(q);if(q.la){q.la.position.y=y-gdPl(q)*q.t+(q.u===1?.03:0)}
 q.pi.forEach((p,i)=>{p.visible=buka&&d>.002;p.position.set((i?1:-1)*(1-d)*q.w,y-.9*(1-ptS(.86,1,d)),0)});q.bi.visible=buka;return buka}

/* ---------- masuk, keluar, dan memakai lift ---------- */
const gdSah=()=>!(ACT||DRIVE||FLY||B||WI.on||KI.gun>=0||KI.km>0||FLM.on||FLM.go);
function gdTaruh(x,z,y,r){const[a,b]=kiDunia(x,z);pl.position.set(a,y,b);pl.rotation.y=KI.h+r;yaw=KI.h+r+Math.PI;vy=0;KI.on=window.__diKapal=true;cam.position.set(a+Math.sin(yaw)*7,y+4,b+Math.cos(yaw)*7);if(PET_ON){const o=petObj();if(o)o.g.position.set(a+1.2,y,b+1)}}
function gdMasuk(){if(!gdSah())return;if(RIDE.on)rideOff();bunyi('semprot',{v:.4,r:.6});gelapkan(()=>{if(!gdSah()||!KI.siap)return;gdBangun();GDG.di=1;gdTaruh(GDX[0]-1.6,GDX[1],gdLantai(),-Math.PI/2);if(!GDG.tahu){GDG.tahu=1;toast('Gudang pesawat Nusantara','Badan SATRIA di ujung belakang. Meja Kendali Lift ada di sisi seberang')}})}
function gdKeluar(f){if(!gdSah())return;bunyi('semprot',{v:.4,r:.8});gelapkan(()=>{if(!gdSah())return;GDG.di=0;gdTaruh(GDK[0]-3.2,GDK[1],kiDek(),-Math.PI/2);f&&f()})}
function gdNaikDari(o){if(!gdSah())return;gelapkan(()=>{if(!gdSah()||!o.dek)return;const q=GDL[o.i];GDG.di=0;q.u=q.ke=0;o.y=kiDek();[o.x,o.z]=kiDunia(o.dek[0],o.dek[1]);o.h=KI.h+o.dek[2];KI.on=window.__diKapal=true;wiNaik(o)})}
function gdPanggil(o){const q=GDL[o.i];if(!q.ke)return;q.ke=0;q.jd=.3;bunyi('sirene',{v:.2});toast('🛗 '+o.K.n+' naik dari gudang','Mundur sedikit dari garis lift')}
const gdIlmu=()=>say('Meja Kendali Lift','Di kapal induk sungguhan, pesawat juga disimpan di <b>hanggar</b> di bawah geladak. Di sana pesawat diperbaiki dan terlindung dari angin dan air laut.<br><b>Lift raksasa</b> mengangkatnya ke geladak saat akan terbang.<br><small>Robot dan badan SATRIA hanya ada di cerita game ini.</small>',[{t:'Keren! 🤩',p:1},{t:'Kembali',f:gdMeja}]);
function gdMeja(){const n=GDL.filter(q=>q.j==='wira'&&q.ke).length,pr=KI.raid&&!KI.selesai;say('Meja Kendali Lift',pr?'Kapal sedang diserang! Semua pesawat harus siap di geladak.':n?`<b>${n} robot</b> tersimpan di gudang. Dekati salah satunya untuk naik, atau kirim semuanya ke geladak.`:'Semua pesawat sedang di geladak. Mau disimpan ke gudang?<br>Saat kapal menjelajah luar angkasa, semuanya masuk ke sini sendiri.',[...(pr?[]:n?[{t:'⬆️ Keluarkan semua',f:()=>{gdSimpan(0,.4);bunyi('sirene',{v:.25})}}]:[{t:'⬇️ Simpan semua pesawat',f:()=>{gdSimpan(1,.4);bunyi('sirene',{v:.25});toast('Lift turun','Tunggu di luar garis kuning hitam')}}]),{t:'Tentang gudang ini',f:gdIlmu},{t:'Tutup',p:1}])}
// tombol di geladak
{const o={name:'Gudang Pesawat',verb:'Masuk ',btn:'MASUK',x:1e6,z:0,r:4.6,ada:()=>KI.on&&!GDG.di&&KI.gun<0&&KI.siap,talk:gdMasuk};BNO.push(o);KI.bn.push([o,...GDK]);GDG.kios=o}
WI.U.forEach((o,i)=>{const b=o.bp={name:o.K.n,verb:'Panggil ',btn:'PANGGIL',x:1e6,z:0,r:5,ada:()=>!GDG.di&&!WI.on&&!GDG.jln&&GDL[i].ke===1&&KI.gun<0,talk:()=>gdPanggil(o)};BNO.push(b)});
// tombol di dalam gudang
GDG.BN=[{name:'Lift ke geladak',verb:'Naik ',btn:'NAIK',p:GDX,r:3.6,talk:()=>gdKeluar()},{name:'Meja Kendali Lift',verb:'Pakai ',btn:'PAKAI',p:[GDM[0]+1,GDM[1]],r:3.4,talk:gdMeja},...WI.U.map((o,i)=>({name:o.K.n,verb:'Naik ',btn:'NAIK',o,p:[0,o.K.dek[1]],r:i===3?6:8.5,ada:()=>GDL[i].u===1&&!!o.dek&&!!o.F[0],talk:()=>gdNaikDari(o)}))];
{const f=rpgNearF;rpgNearF=function(p){if(!GDG.di)return f(p);near=null;if(ACT||DRIVE||FLY||B)return;const[a,b]=kiLok(p.x,p.z);let d0=99;for(const o of GDG.BN){if(o.ada&&!o.ada())continue;const d=Math.hypot(a-o.p[0],b-o.p[1]);if(d<o.r&&d<d0){d0=d;near=o}}}}

/* ---------- lantai, dinding, dan kamera di dalam gudang (dipanggil dari hz_zzzzzz_zzzzzkapal.js) ---------- */
const GDH=[[-15,28.6,.9,2],[-15,-17,.9,2],[15,-20.2,.9,2],[-15,-50,.9,2],[15,-50,.9,2],[15,-60,.9,2],[-15,-66,.9,2],[14.4,31.3,1.4,2.6],[-14.4,-62.6,1.3,1.3],[-12.6,-64,1.1,2],[12.6,-66,1.1,2],[12.8,-54.5,1.1,2],[GDM[0]-.4,GDM[1],1.3,1.9],[15.4,GDX[1],1.2,2.2],[-7,-91.5,5,4],[7,-91.5,6.2,4]];
function gdPadat(a,b,y){if(Math.abs(a)>GDW-.7||b<GDZ[0]+.9||b>GDZ[1]-.9)return true;const t=y-gdLantai();if(t<3.4&&GDH.some(([x,z,w,l])=>Math.abs(a-x)<w&&Math.abs(b-z)<l))return true;
 return GDL.some(q=>q.j==='wira'&&(q.u===1?t<3&&Math.abs(a)<(q.i===3?1.2:2.6)&&Math.abs(b-WIK[q.i].dek[1])<(q.i===3?4:9):q.u>0&&t<3&&Math.abs(a-q.x)<q.w-.2&&Math.abs(b-q.z)<q.l-.2))}
function gdKamera(p){const c=Math.cos(pitch),x=Math.sin(yaw)*c,y=Math.sin(pitch),z=Math.cos(yaw)*c,L=gdLantai();for(let d=.6;d<camD;d+=.4){const Y=p.y+1.6+y*d,[a,b]=kiLok(p.x+x*d,p.z+z*d);if(Y<L+.3||Y>KI.y+GDA-.5||Math.abs(a)>GDW-.9||b<GDZ[0]+.8||b>GDZ[1]-.8){camD=Math.max(1.2,d-.4);return}}}
// pemain yang dipindahkan ke tempat lain (peta, teman, pulang) otomatis dianggap keluar
function gdCek(){if(!GDG.di)return false;const p=pl.position,[a,b]=kiLok(p.x,p.z);if(Math.abs(a)>GDW+3||b<GDZ[0]-3||b>GDZ[1]+3||Math.abs(p.y-gdLantai())>9||DRIVE||FLY||WI.on)GDG.di=0;return!!GDG.di}

/* ---------- detak ---------- */
const _gdv=new THREE.Vector3();
function gdTick(dt,t){if(!KI.siap){return}const jauh=EB.on||!kiAda();
 // menjelajah: semua tersimpan selama film berangkat, di luar angkasa, sampai film pulang selesai
 if(EB.on||FLM.on==='pulang'){if(!GDG.jln||GDL[0].u<1)gdLangsung(1);GDG.jln=1}
 else if(GDG.jln&&!FLM.on&&!FLM.go&&(jauh||!FLM.on)){GDG.jln=0;jauh||Math.hypot(pl.position.x-KI.x,pl.position.z-KI.z)>190?gdLangsung(0):gdSimpan(0,.35)}
 if(KI.raid&&!KI.selesai&&KI.T>-24&&!GDG.jln&&!FLM.on)gdSimpan(0,.25);
 const s=WI.U[3],T=s&&s.tf&&s.dekatDok?s.tf:null,w=T?(T.maju?T.t/T.T:1-T.t/T.T):1;GDB.ke=T&&w<(T.jn==='modul'?.72:T.jn==='rapat'?.37:-1)?1:0;
 const p=pl.position,[a,b]=kiLok(p.x,p.z),dek=KI.on&&!GDG.di&&!WI.on&&Math.abs(p.y-kiDek())<2;let n=0,ruang=!!GDG.di;
 for(const q of GDL){if(q.u!==q.ke){if((q.jd-=dt)<=0){const di=dek&&!FLM.on&&q.j!=='badan'&&Math.abs(a-q.x)<q.w+.7&&Math.abs(b-q.z)<q.l+.7;
    if(di&&(q.u===0||q.u===1)){const m=q.x+(a<q.x?-1:1)*(q.w+1);const g=a+Math.sign(m-a)*Math.min(Math.abs(m-a),dt*9);[p.x,p.z]=kiDunia(g,b)}// lubang belum dibuka selama masih ada orang di atasnya
    else{const v=dt/(q.j==='badan'?.45:q.j==='jet'?3:4.2);if(q.u===0||q.u===1){const[X,Z]=kiDunia(q.x,q.z);kiBunyi('semprot',.5,X,kiDek(),Z,{r:.5})}q.u=q.u<q.ke?Math.min(q.ke,q.u+v):Math.max(q.ke,q.u-v);if(q.u===q.ke&&q.j!=='badan'){const[X,Z]=kiDunia(q.x,q.z);kiBunyi('pukul',.45,X,kiDek(),Z,{r:.5})}}}}
  const buka=jauh&&!EB.on?0:gdGambar(q);if(buka){if(q.j!=='jet')ruang=true;KILB.uH.value[n++].set(q.x,q.z,q.w,q.l)}q.ob[4]=buka&&q.j!=='badan'?2:-1;
  if(q.j==='jet'){const[x,z,r]=KIB.jet[q.i];kiSet(KIV.jet,q.i,x,KIB.dk-gdPl(q)*q.t-(q.u===1?300:0),z,r);if(q.hl)q.hl[4]=q.u>0?-1:4;if(q.u!==q.ul){q.ul=q.u;KIV.jet.instanceMatrix.needsUpdate=true}}}
 for(let i=n;i<KILB.uH.value.length;i++)KILB.uH.value[i].set(0,0,-1,-1);KILB.uHn.value=n;
 if(ruang&&!jauh)gdBangun();const G=GDG.G;GDG.tampak=ruang&&!jauh;if(G){G.visible=GDG.tampak;if(G.visible){KI.G.worldToLocal(GDU.cL.value.copy(cam.position));GDU.sg.value+=((KI.raid&&!KI.selesai?1:0)-GDU.sg.value)*Math.min(1,dt*2);GDL.slice(0,4).forEach((q,i)=>GDU.st.value[i].set(0,q.z,WI.U[i].dek&&q.u>.6?ptS(.6,.72,q.u):0,i===3?.4:1));GDG.awak.G.visible=!!GDG.di;if(GDG.di&&dt)GDG.awak.tick(dt,t,a,b,GFX.r?70:120)}}
 for(const o of WI.U){const[X,Z]=kiDunia(...o.K.dek),d=Math.hypot(p.x-X,p.z-Z),e=Math.min(1,8/Math.max(8,d));o.bp.x=X+(p.x-X)*(d>8?e:1);o.bp.z=Z+(p.z-Z)*(d>8?e:1)}
 if(GDG.di&&!GFX.r)for(let i=0;i<4;i++){const z=(Math.round(b/24)+(i>>1)*(b>Math.round(b/24)*24?1:-1))*24;kiTitik(i%2?9:-9,GDA-2,z,_gdv);KIU.L.value[i].set(_gdv.x,_gdv.y,_gdv.z,34);KIU.C.value[i].set(1.1,1.05,.95)}
 if(GDG.di)gdLangit()}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);gdTick(dt,t)}}
// di dalam gudang, kota, laut, dan bagian luar kapal tidak digambar. Pembungkusnya dipasang saat pertama masuk supaya berjalan paling akhir
function gdLangit(){if(GDG.bk)return;GDG.bk=1;const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);if(GDG.di){if(!GDG.sm)GDG.sm=KI.G.children.filter(m=>m!==GDG.G&&!GDL.some(q=>q.g===m)).map(m=>[m,m.visible]);GDG.sm.forEach(([m])=>m.visible=false);LAMA.visible=PNTI.G.visible=false;KIV.kubah.visible=false;if(cam.far!==190){GDG.far=cam.far;cam.far=190;cam.updateProjectionMatrix()}}
  else if(GDG.sm){GDG.sm.forEach(([m,v])=>m.visible=v);GDG.sm=null;if(GDG.far){cam.far=GDG.far;cam.updateProjectionMatrix()}LAMA.visible=PNTI.G.visible=true}}}
Object.assign(window,{__gd:{GDG,GDL,gdSimpan,gdMasuk,gdKeluar}});
