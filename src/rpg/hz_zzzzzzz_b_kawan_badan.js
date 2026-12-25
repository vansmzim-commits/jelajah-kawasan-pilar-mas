/* =====================================================================
   TEMAN KOMPUTER, bagian 2: BADAN, GERAK, PERTARUNGAN, DAN TOMBOL
   Lima pemain yang dijalankan game (BTK). Bukan orang sungguhan, tidak masuk MP.av, jadi tidak dihitung sebagai pemain online.
   - Keliling : tempat dan jalannya dihitung dari jam (btkSlot), jadi semua perangkat melihat mereka di tempat yang sama tanpa kiriman jaringan.
   - Diajak   : pemain yang mengajak mengumumkannya lewat presence "bt" ([[nomor, x, z, arah, renang]]); layar lain menggambarnya di dekat pemain itu.
   - Obrolan  : pesan untuk mereka tidak pernah dikirim ke jaringan. Jawabannya dibuat BTKO (bagian 1) di perangkat ini.
   - Bertarung: memukul 0,42 kali serangan pemain (Ksatria Bantuan 0,85) dan tidak mengambil XP, koin, atau barang.
   Mode b.md: jadwal, ikut, tunggu, antar, datang (menyusul pemain), pulang (kembali ke jadwal), lain (bersama pemain lain).
   Nama boleh diganti di BTK (nm). Jangan mengubah urutannya: nomornya dipakai di jaringan.
   ===================================================================== */
const BTK=[
 {id:'gilang',nm:'Gilang',job:'pendekar',dl:1,perisai:1,fav:'Arena Ksatria',av:{frame:0,rambut:3,rambutWarna:'1d1512',rambutUjung:'6b3e22',kulit:'c98d5f',mata:6,alis:3,hidung:1,mulut:1,wajah:7,atas:5,atas1:'8b1e2d',atas2:'ffe27a',bawah:4,bawah1:'3a4252',sepatu:1,sepatu1:'15171c',sepatu2:'d7263d',tinggi:12}},
 {id:'tara',nm:'Tara',job:'tabib',dl:0,pet:'bobo',fav:'Taman Tengah',av:{frame:1,rambut:19,hijab:'7cb342',mata:9,bulu:2,alis:0,mulut:0,rona:1,kulit:'e3b08a',wajah:1,atas:7,atas1:'f1ece2',atas2:'1f7a4d',motif:6,bawah:6,bawah1:'1f7a4d',sepatu:4,sepatu1:'f5f5f5',sepatu2:'7cb342'}},
 {id:'zidan',nm:'Zidan',job:'pemanah',dl:0,fav:'Raja Coffee',av:{frame:0,rambut:7,rambutWarna:'2e1c14',rambutUjung:'4a2c1a',kulit:'a5683f',mata:7,alis:0,hidung:2,mulut:2,wajah:0,atas:4,atas1:'f26b3a',atas2:'ffffff',gambar:1,bawah:2,bawah1:'22304f',sepatu:0,sepatu1:'ffffff',sepatu2:'f26b3a',topi:6,topiWarna:'15171c',badan:9}},
 {id:'keisha',nm:'Keisha',job:'penyihir',dl:1,fav:'Menara Ajaib',av:{frame:1,rambut:11,rambutWarna:'4a2c1a',rambutUjung:'7a4bc2',kulit:'ecbf97',mata:2,bulu:2,iris:'6b48b8',alis:2,mulut:0,wajah:3,atas:2,atas1:'b79be8',atas2:'ffffff',motif:5,bawah:5,bawah1:'4a3d73',sepatu:1,sepatu1:'ffffff',sepatu2:'7a4bc2',kacamata:1,kacaWarna:'7a4bc2',badan:7}},
 {id:'kinan',nm:'Kinan',job:'ninja',dl:0,pet:'mochi',fav:'Gelanggang Duel',av:{frame:1,rambut:13,rambutWarna:'1d1512',rambutUjung:'22a39a',kulit:'d9a077',mata:5,bulu:1,alis:5,mulut:4,wajah:5,atas:6,atas1:'3fa7a0',atas2:'14305c',bawah:1,bawah1:'14305c',sepatu:0,sepatu1:'ffe27a',sepatu2:'3fa7a0',punggung:2,punggungWarna:'f1b32b',badan:8,tinggi:8}}];
const BTS={T:100,on:true,siap:false,kom:null,L:{},mem:{},geser:0,ke:'semua',antre:[],kerja:null,dekat:null,diam:0,peer:new Map(),pt:0},btkJam=()=>Date.now()+BTS.geser;
try{const o=JSON.parse(localStorage.getItem('pilarmas-kawan')||'{}');BTS.on=!o.off;if(o.m&&typeof o.m==='object')BTS.mem=o.m}catch(e){}
BTK.forEach((b,i)=>{const m=BTS.mem[b.id]||{};b.i=i;b.nm0=b.nm;b.md='jadwal';b.x=b.z=0;b.y=0;b.r=0;b.sp=0;b.ada=false;b.g=null;b.ob={r:Array.isArray(m.r)?m.r.filter(q=>q&&typeof q.t==='string').slice(-6):[],pk:{},sk:typeof m.sk==='string'?m.sk.slice(0,40):'',jm:+m.jm||0}});
let btkSt=0;const btkSimpan=()=>{try{localStorage.setItem('pilarmas-kawan',JSON.stringify({off:BTS.on?0:1,m:BTS.mem}))}catch(e){}};
function btkIngat(b){BTS.mem[b.id]={r:b.ob.r.slice(-6),sk:b.ob.sk||'',jm:b.ob.jm};clearTimeout(btkSt);btkSt=setTimeout(btkSimpan,1500)}
const btkLv=b=>Math.max(1,Math.min(MAXLV,RS.lv+b.dl)),btkIkutku=()=>BTK.filter(b=>/^(ikut|antar|datang|tunggu)$/.test(b.md));

/* ---------- tempat mereka berkeliling: [nama, x, z, jarak berdiri, kegiatan] ---------- */
const BTT={S:[['Titik Awal',9,140,4.5],['Gelanggang Duel',-21,125,6,'latih'],['kedai es krim',-8,146,4],['Halaman Selatan',30,132,4],['Padang Pemula',47,133,3],['Raja Coffee',104,20,4]],
 K:[['Alun-alun Kota Petualang',141,-48,6],['Arena Ksatria',170,-104,5,'latih'],['Pandai Besi Pak Gatot',125,-44,3.5],['Menara Ajaib',158,-44,3.5],['Wisma Bintang',160,-32,3.5],['Zirah Kencana',122,-36,3]],
 T:[['Kolam Tengah',55,34,3,'renang'],['Taman Tengah',-34,40,5],['Panggung Hiburan',-72,0,5],['Kolam 8',54,-12,3],['Parkir Pilar Mas',-16,-12,4]]};
const BTPOLA=['S','K','T','S','K'],btkAcak=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
// jadwal ke-n milik teman i: selalu dua di sekitar titik awal, dua di kota, dan satu di tengah
function btkTempat(i,n){const k=BTPOLA[((i+n)%5+5)%5],L=BTT[k],j=(btkAcak(n,k.charCodeAt(0))*L.length|0),g=btkAcak(n+7,k.charCodeAt(0))<.45?0:i<3?0:1+(btkAcak(n,i)*(L.length-1)|0);return L[(j+g)%L.length]}
const btkWaktu=(i,t=btkJam())=>{const w=t/1000+i*17,n=Math.floor(w/BTS.T);return{n,u:w-n*BTS.T}};

/* ---------- peta jalan: satu daerah yang saling tersambung, lalu A* yang dicicil ---------- */
function btkKomponen(){const n=NX*NZ0,K=new Uint8Array(n),Q=[bebasDekat(9,140)];if(Q[0]<0)return null;K[Q[0]]=1;for(let i=0;i<Q.length;i++)tetangga(Q[i],q=>{if(q<n&&!K[q]){K[q]=1;Q.push(q)}});return K}
// sel terdekat yang bisa dicapai dari titik awal
function btkSel(x,z,R=18){const c=x<AR0||x>AR1||z<AZ0||z>AZ1?-1:sel(x,z);if(c<0||c>=NX*NZ0||!BTS.kom)return -1;const cx=c%NX,cz=c/NX|0;for(let r=0;r<=R;r++){let b=-1,bd=1e9;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const X=cx+i,Z=cz+j;if(X<0||Z<0||X>=NX||Z>=NZ0)continue;const q=Z*NX+X;if(!BTS.kom[q])continue;const d=(kx(q)-x)**2+(kz(q)-z)**2;if(d<bd){bd=d;b=q}}if(b>=0)return b}return -1}
let btG=null,btF=null,btC=0,btU=null;
function*btkCari(a,b){// A* dengan tumpukan biner; hasilnya garis yang sudah diluruskan
 const n=NX*NZ0;if(!btG){btG=new Float32Array(n);btF=new Int32Array(n);btU=new Uint16Array(n)}if(++btC>65000){btU.fill(0);btC=1}const S=btC,bx=b%NX,bz=b/NX|0,H=[],P=[],h=c=>{const x=Math.abs(c%NX-bx),z=Math.abs((c/NX|0)-bz);return x+z},
 naik=(c,p)=>{let i=H.length;H.push(c);P.push(p);while(i){const u=i-1>>1;if(P[u]<=p)break;H[i]=H[u];P[i]=P[u];i=u}H[i]=c;P[i]=p},turun=()=>{const c=H[0],e=H.pop(),p=P.pop(),m=H.length;if(m){let i=0;for(;;){let k=2*i+1;if(k>=m)break;if(k+1<m&&P[k+1]<P[k])k++;if(P[k]>=p)break;H[i]=H[k];P[i]=P[k];i=k}H[i]=e;P[i]=p}return c};
 btU[a]=S;btG[a]=0;btF[a]=-1;naik(a,h(a));let k=0,ok=a===b;while(H.length&&!ok){const c=turun();if(c===b){ok=true;break}const g=btG[c]+1;tetangga(c,q=>{if(q>=n||btU[q]===S&&btG[q]<=g+.001)return;btU[q]=S;btG[q]=g;btF[q]=c;naik(q,g+h(q)*1.001)});if((++k&127)===0)yield}
 if(!ok)return null;const Q=[];for(let c=b;c>=0&&Q.length<4000;c=c===a?-1:btF[c])Q.push([kx(c),kz(c)]);Q.reverse();const L=[Q[0]];let i=0;while(i<Q.length-1){let j=Math.min(Q.length-1,i+16);while(j>i+1&&!lurus(Q[i][0],Q[i][1],Q[j][0],Q[j][1])){j--;}L.push(Q[j]);i=j;yield}return L}
const btkUkur=L=>{const s=[0];for(let i=1;i<L.length;i++)s.push(s[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));return{L,s,p:s[s.length-1]}};
function btkJalan(x0,z0,x1,z1,cb,dulu){const a=btkSel(x0,z0),b=btkSel(x1,z1);if(a<0||b<0)return cb(null);BTS.antre[dulu?'unshift':'push']({a,b,cb,g:null})}
function btkKerja(ms){const t0=performance.now();let k=0;while(BTS.antre.length&&k++<9000){const q=BTS.antre[0];if(!q.g)q.g=btkCari(q.a,q.b);BTS.kerja=q;const r=q.g.next();if(r.done){BTS.antre.splice(BTS.antre.indexOf(q),1);q.cb(r.value?btkUkur(r.value):null)}if((k&3)===0&&performance.now()-t0>ms)break}}
function btkTitik(P,d){const s=P.s;if(d<=0||s.length<2)return[P.L[0][0],P.L[0][1],s.length>1?Math.atan2(P.L[1][0]-P.L[0][0],P.L[1][1]-P.L[0][1]):0];if(d>=P.p){const n=s.length-1;return[P.L[n][0],P.L[n][1],Math.atan2(P.L[n][0]-P.L[n-1][0],P.L[n][1]-P.L[n-1][1])]}let a=0,b=s.length-1;while(b-a>1){const m=a+b>>1;s[m]<=d?a=m:b=m}const k=(d-s[a])/(s[b]-s[a]||1),A=P.L[a],B_=P.L[b];return[A[0]+(B_[0]-A[0])*k,A[1]+(B_[1]-A[1])*k,Math.atan2(B_[0]-A[0],B_[1]-A[1])]}

/* ---------- berdiri di mana dan sedang apa menurut jadwal ---------- */
function btkDiri(i,n){const T=btkTempat(i,n),a=i*1.2566+n*.7,c=btkSel(T[1]+Math.sin(a)*T[3],T[2]+Math.cos(a)*T[3]);return c<0?[9,140]:[kx(c),kz(c)]}
function btkRute(b,n){const k=b.i+':'+n,o=BTS.L[k];if(o)return o.P||null;const q=BTS.L[k]={P:null},A=btkDiri(b.i,n-1),D=btkDiri(b.i,n);btkJalan(A[0],A[1],D[0],D[1],P=>{q.P=P||btkUkur([D,D]);const T=btkTempat(b.i,n);if(T[4]==='renang'){// titik renang: masuk kolam terdekat yang jalannya tidak terhalang
   const e=q.P.L[q.P.L.length-1];for(let r=3;r<16&&!q.air;r+=2)for(let j=0;j<16;j++){const s=j*.3927+b.i,x=e[0]+Math.sin(s)*r,z=e[1]+Math.cos(s)*r;if(!inPool(x,z)||!inPool(x+1.6,z)||!inPool(x-1.6,z)||!inPool(x,z+1.6)||!inPool(x,z-1.6))continue;let ok=true;for(let u=.1;u<1&&ok;u+=.1)if(hit(e[0]+(x-e[0])*u,e[1]+(z-e[1])*u))ok=false;if(ok){q.air=[x,z];break}}}});
 for(const j in BTS.L)if(+j.split(':')[1]<n-2)delete BTS.L[j];return q.P}
// {x,z,r,g:gerak ('jalan'|'diam'|'latih'|'renang'), n, s:detik sejak tiba}
function btkJadwal(b){const w=btkWaktu(b.i),P=btkRute(b,w.n);if(w.u>BTS.T*.55)btkRute(b,w.n+1);if(!P)return null;const v=Math.max(2.6,P.p/(BTS.T*.62)),d=w.u*v,T=btkTempat(b.i,w.n);if(d<P.p){const q=btkTitik(P,d);return{x:q[0],z:q[1],r:q[2],g:'jalan',n:w.n,s:-1,T}}
 const s=w.u-P.p/v,e=P.L[P.L.length-1],ss=BTS.T-w.u,air=BTS.L[b.i+':'+w.n].air;let x=e[0],z=e[1],r=Math.atan2(T[1]-x,T[2]-z),g=T[4]==='latih'?'latih':'diam';
 if(air&&s>2){const k=Math.min(1,(s-2)/4,Math.max(0,ss-1)/4),R=1.4,a=s*.5;x+=(air[0]+Math.sin(a)*R*k-x)*k;z+=(air[1]+Math.cos(a)*R*k-z)*k;r=k<1?Math.atan2(air[0]-e[0],air[1]-e[1])+(ss<6?Math.PI:0):a+Math.PI/2;g='renang'}
 return{x,z,r,g,n:w.n,s,ss,T}}
function btkTempatNama(b){const w=btkWaktu(b.i);return b.md==='jadwal'?btkTempat(b.i,w.n)[0]:''}

/* ---------- rupa: senjata mengikuti level pemain; zirah tidak dipakai supaya baju tiap orang tetap terlihat ---------- */
function btkKirim(b){const lv=btkLv(b),J=JOBS.findIndex(j=>j.id===b.job),rg=HEMAT||GFX.r,k=lv+(rg?'r':'');if(b.kl===k)return b.tgt;b.kl=k;
 const pilih=t=>{let i=-1,s=-99;EQ.forEach((e,n)=>{if(e.t!==t||e.lv>lv||!e.h&&e.lv>1&&!e.job||e.job&&e.job!==b.job)return;const v=e.lv*2+(e.job?1:0)+(t==='w'&&!e.job?-30:0);if(v>s){s=v;i=n}});return i},I=SLOTQ.map(t=>t!=='w'&&(rg||t!=='perisai'||!b.perisai)?-1:pilih(t)),pt=b.pet&&!rg?PETS.findIndex(p=>p.id===b.pet)+1:0;
 const x=(J+1).toString(36)+lv.toString(36).padStart(2,'0')+I.map(i=>(i+1).toString(36).padStart(2,'0')).join('');
 b.lbT=`Teman main · ${JOBS[J].n} · Lv ${lv}`;b.lbN=(JOBS[J].id)+lv;
 return b.tgt=Object.assign(b.tgt||{p:[0,0,0],a:'Idle',s:0,w:0,d:0},{q:I.map(i=>no35(i).toString(36)).join('')+'00'+pt.toString(36)+'0',x,v:b.kv||(b.kv=AVA.kode(Object.assign(AVA.bawaan(),b.av)))})}
// kalau ada pemain sungguhan dengan nama yang sama, teman komputer yang memakai nama lain
const BTKGANTI={Gilang:'Galuh',Tara:'Tiara',Zidan:'Zaki',Keisha:'Kayla',Kinan:'Kirani'};
function btkNama(){const S=new Set([MP.nick,...[...MP.av.values()].map(a=>a.nick)].map(n=>String(n||'').toLowerCase().trim()));BTK.forEach(b=>{const n=S.has(b.nm0.toLowerCase())?BTKGANTI[b.nm0]||b.nm0+' K':b.nm0;if(n!==b.nm){b.nm=n;btkBuang(b);btkChip()}})}
let btkBuatT=0;
function btkBuat(b,t){if(t<btkBuatT)return false;btkBuatT=t+(HEMAT?900:350);rigPerlu('adela.json');if(RIGS['adela.json'])AVA.ambilRangka(RIGS['adela.json']);const s=btkKirim(b),a=b.a=mkAv('kustom',b.nm);a.tgt=s;a.wn=0;a.init=true;btkLabel(b);a.g.position.set(b.x,b.y,b.z);a.g.rotation.y=b.r;b.g=a.g;return true}
function btkLabel(b){const a=b.a,l=a.lb,n=label(b.nm,b.lbT,2.4);n.position.y=l.position.y;a.g.add(n);a.g.remove(l);l.material.map.dispose();l.material.dispose();a.lb=n;a.jk=b.lbN;b.lbK=b.lbN}
function btkBuang(b){btkDiam(b);b.hk='';if(b.a){dropAv(b.a);b.a=null}b.g=null}
// gelembung ucapan di atas kepala
function btkDiam(b){if(!b.gl)return;b.gl.parent&&b.gl.parent.remove(b.gl);b.gl.material.map.dispose();b.gl.material.dispose();b.gl=null}
function btkUcap(b,x,lama=5){if(!b.a||!b.a.g.visible)return;btkDiam(b);x=x.length>74?x.slice(0,72).replace(/\s+\S*$/,'')+'…':x;
 const c=cv(512,190,(g,w,h)=>{g.font='800 33px Nunito,sans-serif';const L=[''];x.split(' ').forEach(q=>{const u=(L[L.length-1]+' '+q).trim();if(g.measureText(u).width>w-56&&L[L.length-1])L.push(q);else L[L.length-1]=u});const n=Math.min(3,L.length),W_=n>1?w-10:Math.max(110,g.measureText(L[0]).width+56),X=(w-W_)/2,H=28+n*42,y=h-22-H;g.fillStyle='#fffdf5';g.strokeStyle='#2f7fd1';g.lineWidth=5;rrect(g,X,y,W_,H,24);g.fill();g.stroke();g.beginPath();g.moveTo(w/2-16,h-25);g.lineTo(w/2,h-3);g.lineTo(w/2+16,h-25);g.fill();g.fillStyle='#10335f';g.textAlign='center';for(let i=0;i<n;i++)g.fillText(L[i],w/2,y+45+i*42)});
 const s=b.gl=new THREE.Sprite(new THREE.SpriteMaterial({map:c,transparent:true,depthTest:false}));s.scale.set(3.6,3.6*190/512,1);s.position.y=b.a.lb.position.y+1;s.renderOrder=9;s.userData.nc=true;b.a.g.add(s);b.glT=lama}

/* ---------- boleh menemani atau tidak ---------- */
function btkHalang(){if(!pl.visible||RKA.on||WI.on||EB.on||BLJ.on||AGM.on||NG.air||KI.km||alamDi(pl.position)==='medan'||KI.on&&!plnSandar())return 2;if(DRIVE||FLY)return 1;if(ACT||RIDE.on)return 0;return 0}
const BTMAKS=()=>HEMAT?1:2;
function btkBisa(b){if(!BTS.on||!started)return'Aku belum bisa ikut sekarang.';if(b.md==='lain')return`Maaf, aku sedang menemani ${b.tuan||'pemain lain'}. Nanti ajak aku lagi, ya.`;if(B)return'Sebentar, selesaikan dulu pertarungannya. Semangat!';const h=btkHalang();if(h===1)return'Kamu masih di kendaraan. Turun dulu, nanti aku ikut.';if(h)return'Di sini aku belum bisa ikut. Ajak aku lagi kalau kamu sudah berjalan kaki.';
 const L=btkIkutku();if(!L.includes(b)&&L.length>=BTMAKS())return`Kamu sudah ditemani ${L.map(q=>q.nm).join(' dan ')}. Kalau mau ganti, bilang dulu ke dia "jalan sendiri dulu".`;return true}
function btkMuncul(b){const p=pl.position;// muncul di belakang kamera, lalu berlari mendekat
 if(izDiBumi()&&BTS.kom&&p.z>AZ0&&p.x>AR0)for(const s of[0,.5,-.5,1,-1]){const a=yaw+s,c=btkSel(p.x+Math.sin(a)*20,p.z+Math.cos(a)*20,3);if(c>=0){b.x=kx(c);b.z=kz(c);b.y=0;b.r=a+Math.PI;return}}btkSamping(b)}
function btkSamping(b){const p=pl.position,H=RMK.kini,u=btkIkutku().indexOf(b)===1?-1:1;for(const s of[1.9*u,-1.9*u,3.14,1.2,-1.2,0]){const x=p.x+Math.sin(pl.rotation.y+s)*2.2,z=p.z+Math.cos(pl.rotation.y+s)*2.2;if(hit(x,z,p.y)||inPool(x,z)&&!swim||H&&!H.darat(x-H.c[0],z-H.c[1]))continue;b.x=x;b.z=z;b.y=p.y;b.r=pl.rotation.y;b.J=[];return}b.x=p.x;b.z=p.z;b.y=p.y;b.J=[]}
// satu pintu untuk semua perintah; mengembalikan true atau kalimat penolakan
function btkLaku(b,k,o){const jauh=()=>Math.hypot(b.x-pl.position.x,b.z-pl.position.z);
 if(k==='sapa'){if(b.a)b.a.wv=2.2;return true}if(k==='lompat'){b.vy=6.4;return true}if(k==='gaya'){b.gy=3.4;return true}
 if(k==='bebas'){if(!/^(ikut|antar|datang|tunggu)$/.test(b.md))return false;btkLepas(b);return true}
 const r=btkBisa(b);if(r!==true)return r;
 if(k==='tunggu'){if(jauh()>40&&b.md==='jadwal')return'Aku masih jauh darimu. Mau aku susul? Bilang "ke sini".';b.md='tunggu';b.J=[];b.jl=null;return true}
 if(k==='ikut'){if(b.md==='ikut'||b.md==='datang')return true;const d=jauh();b.J=[];b.jl=null;b.ov=null;if(!b.ada||d>45||alamDi(b)!==alamDi(pl.position))btkMuncul(b);if(jauh()>9){b.md='datang';btkKe(b,pl.position.x,pl.position.z)}else b.md='ikut';b.dg=0;return true}
 if(k==='antar'){if(!BTS.kom||btkSel(o.x,o.z,10)<0)return`Aku belum hafal jalan ke ${o.n}. Ikuti panah emas saja, aku temani dari sampingmu.`;if(!b.ada||jauh()>30)btkMuncul(b);if(jauh()>14)btkSamping(b);b.md='antar';b.J=[];b.tj=Object.assign({},o);b.jl=null;b.tk=0;btkKe(b,o.x,o.z);return true}
 return true}
function btkKe(b,x,z){const id=b.jid=(b.jid||0)+1;b.jl=null;b.jd=0;btkJalan(b.x,b.z,x,z,P=>{if(b.jid!==id)return;if(P)b.jl=P;else b.gagal=true},true)}
function btkLepas(b){b.tj=null;b.jl=null;b.ov=null;b.J=[];if(izDiBumi()&&b.ada&&Math.hypot(b.x-pl.position.x,b.z-pl.position.z)<90&&BTS.kom&&btkSel(b.x,b.z,4)>=0){b.md='pulang';b.mk=false}else{b.md='jadwal';b.ada=false}btkDeret()}

/* ---------- gerak ---------- */
const btkPutar=(b,r,k)=>{let d=r-b.r;d=Math.atan2(Math.sin(d),Math.cos(d));b.r+=d*Math.min(1,k)};
// maju sepanjang jalur; mengembalikan true kalau sudah sampai
function btkMaju(b,v,dt){const P=b.jl;if(!P)return false;b.jd=Math.min(P.p,b.jd+v*dt);const q=btkTitik(P,b.jd),dx=q[0]-b.x,dz=q[1]-b.z,l=Math.hypot(dx,dz),m=Math.min(l,v*dt*1.6);if(l>.01){b.x+=dx/l*m;b.z+=dz/l*m;btkPutar(b,Math.atan2(dx,dz),dt*9)}return b.jd>=P.p-.05&&l<.5}
function btkIkuti(b,dt){const p=pl.position,J=b.J,e=J[J.length-1],no=btkIkutku().filter(q=>q.md==='ikut').indexOf(b),jr=2.1,H=RMK.kini;let d=Math.hypot(p.x-b.x,p.z-b.z);
 if(!e||Math.hypot(p.x-e[0],p.z-e[2])>7||d>38){if(d>7)btkSamping(b);J.length=0;J.push([p.x,p.y,p.z])}else if(Math.hypot(p.x-e[0],p.z-e[2])>.3){J.push([p.x,p.y,p.z]);if(J.length>90)J.shift()}
 const bl=pl.rotation.y+(no===1?2.55:RS.pt&&RS.pt.t?1.75:no?1.75:-1.75),jj=no===1?2.9:jr,sx=p.x+Math.sin(bl)*jj,sz=p.z+Math.cos(bl)*jj,ok=(x,z)=>!hit(x,z,p.y)&&(swim||!inPool(x,z))&&(!H||H.darat(x-H.c[0],z-H.c[1])),x0=b.x,z0=b.z;
 const maju=(X,Z,s)=>{const l=Math.hypot(X,Z)||1;b.x+=X/l*s;b.z+=Z/l*s;b.ar=Math.atan2(X,Z)};b.ar=b.ar===undefined?b.r:b.ar;
 if(d<5.5&&ok(sx,sz)&&ok((sx+b.x)/2,(sz+b.z)/2)&&ok((sx+p.x)/2,(sz+p.z)/2)){const X=sx-b.x,Z=sz-b.z,l=Math.hypot(X,Z);if(l>(b.jj?.15:1)){b.jj=true;maju(X,Z,Math.min(l,(l*4+1)*dt))}else{b.jj=false;if(b.sp<.4)b.ar=pl.rotation.y+(b.gl?Math.PI*.5*(no===1?0:1):0)}while(J.length>1&&Math.hypot(p.x-J[0][0],p.z-J[0][2])>jj*.8)J.shift()}
 else if(d>jr*.8){let s=Math.min(16,(d-jr*.8)*4+1.2)*dt;while(s>0&&J.length){const q=J[0],X=q[0]-b.x,Z=q[2]-b.z,l=Math.hypot(X,Z);if(l<=s&&J.length>1){if(l>.05)b.ar=Math.atan2(X,Z);b.x=q[0];b.z=q[2];s-=Math.max(l,.001);J.shift();continue}if(l>.05)maju(X,Z,Math.min(l,s));break}}
 if(b.sp<.4&&BTS.dg>0&&d<5)b.ar=Math.atan2(p.x-b.x,p.z-b.z);btkPutar(b,b.ar,dt*8);const y=J.length?J[0][1]:p.y;b.yt=Math.abs(y-p.y)>1.2?y:Math.min(y,p.y)}
function btkAntar(b,dt){const p=pl.position,o=b.tj,d=Math.hypot(p.x-b.x,p.z-b.z);if((b.tk-=dt)<=0){b.tk=1.5;if(o.misi){const q=tujuan();if(!q||!izDiBumi()){b.md='ikut';b.J=[];return}if(Math.hypot(q.x-o.x,q.z-o.z)>7){o.x=q.x;o.z=q.z;btkKe(b,q.x,q.z)}}}
 if(d>70){b.md='ikut';b.J=[];btkKata(b,'Kita terpisah, jadi aku ikut kamu saja, ya.');return}
 if(b.gagal){b.gagal=false;b.md='ikut';b.J=[];btkKata(b,'Aku tersesat, hehe. Aku ikut kamu saja.');return}
 const tj=Math.hypot(o.x-b.x,o.z-b.z);if(tj<3.2&&b.jl||b.jl&&b.jd>=b.jl.p-.05){if(d<9){b.md='ikut';b.J=[];btkKata(b,o.misi?pilih_(['Sampai! Ini tempat misimu.','Nah, di sini tempatnya.']):o.lawan?'Itu dia! Dekati, lalu tekan Lawan. Aku bantu.':`Sampai! Ini ${o.n}.`)}else btkPutar(b,Math.atan2(p.x-b.x,p.z-b.z),dt*5);return}
 if(d>(b.nt?8:13)){if(!b.nt){b.nt=true;b.nT=0}btkPutar(b,Math.atan2(p.x-b.x,p.z-b.z),dt*5);if((b.nT-=dt)<=0){b.nT=9;if(b.a)b.a.wv=1.8;btkUcap(b,pilih_(['Sini, lewat sini!','Ayo, ikuti aku!','Aku tunggu di sini.']),3.5)}return}b.nt=false;btkMaju(b,d<4?8.2:d<8?6.6:5,dt)}
const pilih_=L=>L[Math.random()*L.length|0];
// kabar singkat yang juga masuk chat, hanya dari teman yang sedang diajak pemain
function btkKata(b,x){chatAdd(b.nm,x);btkUcap(b,x)}

function btkTik(dt,t){if(!BTS.on||!started){return}
 if(!BTS.kom){if(ARAH.i<NX*NZ0)return;BTS.kom=btkKomponen();if(!BTS.kom)return}btkKerja(HEMAT?1:2.2);if((BTS.pt-=dt)<=0){BTS.pt=.5;btkPeer();btkNama()}
 const p=pl.position,hl=btkHalang(),R0=HEMAT?46:GFX.r?72:GFX.g?150:115,di=izDiBumi()&&!KI.on;BTS.diam=Math.hypot(p.x-(BTS.px||0),p.z-(BTS.pz||0))<.02?BTS.diam+dt:0;BTS.px=p.x;BTS.pz=p.z;if(BTS.dg>0)BTS.dg-=dt;
 for(const b of BTK){const x0=b.x,z0=b.z;let g='diam',lihat=true;b.yt=null;
  const J=(b.md==='jadwal'||b.md==='pulang')?btkJadwal(b):null;b.J_=J;
  if(b.md==='jadwal'){if(!J){b.ada=false}else{b.x=J.x;b.z=J.z;if(!b.ada)b.r=J.r;b.ada=true;g=J.g;let r=J.r;const dp=Math.hypot(p.x-b.x,p.z-b.z);if(g==='diam'||g==='latih'&&dp<4){g='diam';let m=null,md=4.6;for(const q of BTK)if(q!==b&&q.ada&&q.J_&&q.J_.g!=='jalan'){const d=Math.hypot(q.x-b.x,q.z-b.z);if(d<md){md=d;m=q}}if(dp<4.2)r=Math.atan2(p.x-b.x,p.z-b.z);else if(m)r=Math.atan2(m.x-b.x,m.z-b.z)}btkPutar(b,r,dt*7);btkRamai(b,J,dp)}lihat=di}
  else if(b.md==='pulang'){lihat=di;g='jalan';if(!J)b.sp=0;else if(!b.mk){b.mk=true;btkKe(b,J.x,J.z)}else if(b.gagal){b.gagal=false;b.md='jadwal'}else{const d=Math.hypot(J.x-b.x,J.z-b.z);if(d<1.2||Math.hypot(p.x-b.x,p.z-b.z)>120)b.md='jadwal';else if(b.jl&&btkMaju(b,Math.max(7.5,4+b.sp),dt)||d<9&&b.jl&&lurus(b.x,b.z,J.x,J.z)){const l=d||1,s=Math.min(d,(5+d)*dt);b.x+=(J.x-b.x)/l*s;b.z+=(J.z-b.z)/l*s;btkPutar(b,Math.atan2(J.x-b.x,J.z-b.z),dt*8);if(d>9&&b.jl&&b.jd>=b.jl.p-.1)btkKe(b,J.x,J.z)}}}
  else if(b.md==='lain'){const q=b.lt;b.ada=true;const X=q.x-b.x,Z=q.z-b.z,l=Math.hypot(X,Z);if(l>20){b.x=q.x;b.z=q.z}else if(l>.05){const s=Math.min(l,Math.max(1.5,l*4)*dt);b.x+=X/l*s;b.z+=Z/l*s}btkPutar(b,q.r,dt*7);if(q.s)g='renang';lihat=true}
  else{b.ada=true;if(b.md==='tunggu'){if(Math.hypot(p.x-b.x,p.z-b.z)<9)btkPutar(b,Math.atan2(p.x-b.x,p.z-b.z),dt*4);lihat=alamDi(b)===alamDi(p)&&!KI.on}
   else if(hl){lihat=false;b.J=[];if(b.md==='antar'&&hl===2)b.md='ikut'}
   else if(B&&b.tr)btkTarung(b,dt);
   else if(!B){if(b.md==='datang'){const d=Math.hypot(p.x-b.x,p.z-b.z);b.dg+=dt;if(d<4.5||b.gagal||b.dg>16||alamDi(p)!=='bumi'){if(b.gagal||d>=4.5)btkSamping(b);b.gagal=false;b.md='ikut';b.J=[]}else{btkMaju(b,11,dt);if(b.jl&&b.jd>=b.jl.p-.1)btkKe(b,p.x,p.z)}}
    else if(b.md==='antar')btkAntar(b,dt);else btkIkuti(b,dt)}
   if(b.md!=='tunggu'&&swim&&inPool(b.x,b.z))g='renang'}
  if(!b.ada)lihat=false;const d=Math.hypot(b.x-p.x,b.z-p.z),dkt=lihat&&d<R0&&Math.abs(b.y-p.y)<90,v=Math.hypot(b.x-x0,b.z-z0)/Math.max(dt,1e-3);b.sp=v>40?0:b.sp+(v-b.sp)*Math.min(1,dt*10);b.dl_=d;b.lihat=dkt;
  if(!dkt){if(b.a){b.a.g.visible=false;if(b.a.pet)b.a.pet.o.g.visible=false;if(b.a.alat)b.a.alat.g.visible=false;if(d>R0+35||!lihat&&(b.pg=(b.pg||0)+dt)>8)btkBuang(b)}continue}b.pg=0;
  if(!b.a&&!btkBuat(b,t))continue;btkGambar(b,dt,t,g,d)}
 btkDeret()}
/* menggambar satu teman: sama dengan pemain lain (mpUpdate), hanya sumber letaknya berbeda */
function btkGambar(b,dt,t,g,d){const a=b.a,G=a.g,s=btkKirim(b),air=g==='renang'&&inPool(b.x,b.z);if(b.lbK!==b.lbN)btkLabel(b);
 let y=b.yt;if(y===null||y===undefined)y=air?0:d<60&&(!HEMAT||d<18)?groundAt(b.x,b.z,Math.max(b.y,0)):b.y;if(air)y=-.35+Math.sin(t/420+b.i)*.05;b.y=Math.abs(y-b.y)>3?y:b.y+(y-b.y)*Math.min(1,dt*10);
 if(b.vy!==undefined){b.lo=Math.max(0,(b.lo||0)+b.vy*dt);b.vy-=18*dt;if(b.lo<=0&&b.vy<0){b.vy=undefined;b.lo=0}}
 G.visible=true;G.position.set(b.x,b.y+(b.lo||0),b.z);G.rotation.y=b.r;const mv=b.sp>.6;s.p[0]=b.x;s.p[1]=b.y;s.p[2]=b.z;s.r=b.r;s.s=air?1:0;s.a=air?'Swim':b.lo>0?'Jump':a.wv>0?'Wave':mv?b.sp>6?'Run':'Walk':'Idle';if(a.wv>0)a.wv-=dt;
 const latih=!air&&!mv&&(g==='latih'||b.gy>0||b.tr&&B);if(b.gy>0)b.gy-=dt;
 if(latih){if(!s.u)s.u={i:'btk0000'+b.i,l:btkLv(b),b:1,s:2,t:'',k:'',g:''};if(!(b.tr&&B)&&(b.lj=(b.lj||0)-dt)<=0&&a.dPA){b.lj=1.5+Math.random();a.dPA={k:'atk',t:0}}}else if(s.u)s.u=null;
 if(HEMAT&&d>22&&(b.lw=(b.lw||0)+1)%3){return}const dT=HEMAT&&d>22?dt*3:dt;
 if(a.rig&&!a.ad&&!a.noAd)avAdela(a);
 if(a.ad){const n=a.ad.A[s.a]?s.a:'Idle';a.ad.m.position.y=air?-.15:0;avAct(a,n,n==='Walk'?1.5:n==='Run'?1.4:n==='Swim'?(mv?1.3:.6):1);a.ad.mx.update(dT)}
 else{const L=a.l;a.body.rotation.x+=((air?1.25:0)-a.body.rotation.x)*Math.min(1,dT*8);if(air){L[0].rotation.x=Math.sin(t/200)*.45;L[1].rotation.x=-L[0].rotation.x}else{a.walk+=Math.min(b.sp,14)*dT*1.6;animLimbs(L,mv?Math.sin(a.walk)*.7:0)}L[3].rotation.z=a.wv>0&&!air?2.6+Math.sin(t/110)*.35:0}
 // avatar dibangun di sini, bukan oleh avaTeman, supaya bisa lebih ringan di HP lemah
 const hk=s.v+(s.x.substr(5,2)!=='00'?'h':'')+(HEMAT?2:GFX.r?1:0);if(b.hk!==hk&&AVA.siap()&&t>=avaJeda){avaJeda=t+250;b.hk=hk;const D=AVA.bangun(AVA.baca(s.v),{q:HEMAT?.4:GFX.r?.5:.72,helm:hk.at(-2)==='h',tex:HEMAT||GFX.r?256:512});if(a.ad)a.ad.buang();a.ad=D;D.m.position.y=0;if(HEMAT||GFX.r)D.m.traverse(o=>{o.castShadow=false});a.g.add(D.m);a.body.visible=false}
 a.vk=String(s.v).slice(0,400)+(a.isi&&a.isi.eq.helm?'h':'');rpgAv(a,dT,t,b.sp);a.lb.visible=d<(HEMAT?30:60)&&!b.gl&&!B;if(b.gl)b.gl.visible=!B;if(b.gl){b.gl.position.y=a.lb.position.y+.35;const z=Math.max(.4,Math.min(1.3,cam.position.distanceTo(G.position)/9))*Math.min(1,.35+cam.aspect*.5);b.gl.scale.set(3.6*z,3.6*z*190/512,1);if((b.glT-=dt)<=0)btkDiam(b)}}

/* ---------- saling menyapa dan kegiatan kecil; hanya gelembung, tidak masuk chat ---------- */
const BTR={sapa:['Halo, {o}!','Eh, ada {o}!','{o}! Sini, sini.','Akhirnya ketemu juga, {o}.'],balas:['Halo juga!','Hai! Baru sampai?','Dari mana saja?','Yuk, ngobrol sebentar.'],
 gilang:['Siapa mau latihan?','Hari ini aku mau lawan boss!','Satu ayunan lagi!'],tara:['Jangan lupa isi energi, ya.','Udaranya segar.','Ada sampah? Pungut, yuk.'],zidan:['Enaknya jajan apa, ya?','Santai dulu, ah.','Aku punya teka-teki baru.'],keisha:['Aku habis baca kartu antariksa.','Kalian tahu Venus itu panas sekali?','Belajar sambil main itu seru.'],kinan:['Tempat ini belum kujelajahi semua.','Habis ini ke mana, ya?','Di sana ada jalan pintas!'],renang:['Airnya segar!','Ayo berenang!'],latih:['Hiyaa!','Ayo, latihan dulu!']};
function btkRamai(b,J,dp){if(J.g==='jalan'||dp>32||!b.a||!b.a.g.visible)return;const k=J.n+':'+(J.s/12|0);if(b.rk===k)return;const s=J.s%12;if(s<1.2+b.i*.5)return;b.rk=k;if(J.s<6&&btkAcak(J.n,b.i+20)<.8||btkAcak(J.n*31+(J.s/12|0),b.i)<.3){
 const m=BTK.find(q=>q!==b&&q.ada&&q.J_&&q.J_.g!=='jalan'&&Math.hypot(q.x-b.x,q.z-b.z)<9);if(m&&J.s<12){b.a.wv=2;btkUcap(b,pilih_(BTR.sapa).replace('{o}',m.nm),3.6);setTimeout(()=>{if(m.a&&m.md==='jadwal'){m.a.wv=1.8;btkUcap(m,pilih_(BTR.balas),3.4)}},2300)}else if(dp<6&&J.s<14){b.a.wv=2;btkUcap(b,BTKO.isiN(pilih_(BTKO.SALAM[b.id])),4)}else btkUcap(b,pilih_(J.T[4]&&Math.random()<.6?BTR[J.T[4]]:BTR[b.id]),3.8)}}

/* ---------- membantu bertarung ---------- */
function btkMasuk(m){if(!BTS.on||!B||B.D||m.d.train)return;btkIkutku().filter(b=>b.ada&&(b.md!=='tunggu'||Math.hypot(b.x-pl.position.x,b.z-pl.position.z)<30)).slice(0,BTMAKS()).forEach((b,i)=>{const s=B.side,sx=-Math.cos(B.face),sz=Math.sin(B.face),ks=KSB.some(k=>k.on)?1.7:0,q=(i?-s*.6:-s*2.6)-s*ks,mj=i?-2.3-ks*.4:1.3+ks;let x=B.px+sx*q+Math.sin(B.face)*mj,z=B.pz+sz*q+Math.cos(B.face)*mj;if(hit(x,z)){x=B.px-Math.sin(B.face)*(1.8+i);z=B.pz-Math.cos(B.face)*(1.8+i)}
  if(Math.hypot(b.x-x,b.z-z)>14){b.x=x-Math.sin(B.face)*5;b.z=z-Math.cos(B.face)*5}b.tr={x,z,m:0,sb:false};b.yt=pl.position.y;B.pt.set('btk'+b.i,{n:b.nm,d:0,h:100,hl:0,live:true,npc:9,bot:b.i+1});btkUcap(b,{gilang:'Ini bagianku!',tara:'Hati-hati, aku jaga!',zidan:'Panah siap!',keisha:'Tongkatku siap!',kinan:'Dari samping!'}[b.id],2.6)})}
function btkTarung(b,dt){const T=b.tr,M=B.m.g.position,dx=M.x-T.x,dz=M.z-T.z,l=Math.hypot(dx,dz)||1,dekat=b.job==='pemanah'||b.job==='penyihir'||b.job==='tabib'?0:Math.max(0,Math.min(LANGKAH,l-2.4));if(T.m>0)T.m=Math.max(0,T.m-dt);const u=T.m>.5?(.75-T.m)/.25:T.m/.5,k=T.m>0?dekat*Math.max(0,Math.min(1,u)):0,X=T.x+dx/l*k-b.x,Z=T.z+dz/l*k-b.z,j=Math.hypot(X,Z),s=Math.min(j,(T.m>0?26:9)*dt);if(j>.01){b.x+=X/j*s;b.z+=Z/j*s}if(T.m>0||j<.6)b.sp=0;btkPutar(b,j>1&&T.m<=0?Math.atan2(X,Z):Math.atan2(dx,dz),dt*10);b.yt=lantai(b.x,b.z)}
function btkPukul(next){const L=B?[...B.pt.values()].filter(o=>o.bot):[];if(!L.length)return next();
 L.forEach((o,i)=>at(i*.5,()=>{if(!B||B.over||B.hp<=0)return;const b=BTK[o.bot-1];if(!b.tr)return;b.tr.m=.75;if(b.a)b.a.dPA={k:'atk',t:0};SFX2.swish();
  if(b.id==='tara'&&!b.tr.sb&&RS.en<enMax()*.4){b.tr.sb=true;const n=Math.round(enMax()*.15);setTimeout0(.3,()=>{if(!B||B.over)return;addEn(n);floatTxt('+'+n+' ⚡','#4ade80');blog(`💚 <b>${esc(b.nm)}</b> memulihkan energimu: <b>+${n}</b>`);bUI()});return}
  setTimeout0(.26,()=>{if(!B||B.over||B.hp<=0)return;const d=Math.max(1,Math.round(roll(atkV()*.42)*jarakLv(B.m))),q=monPos(),c={pendekar:0xfbbf24,tabib:0x4ade80,pemanah:0x86efac,penyihir:0xc084fc,ninja:0x94a3b8}[b.job];o.d+=d;syncHP();SFX.hit();floatTxt('-'+d,'#93c5fd',new THREE.Vector3(q.x+(i?1.2:-1.2),q.y-1.2,q.z),1);tebas(q,c,1);impactFX(q,c,.7);flashMon(B.m,.16);blog(`🤝 <b>${esc(b.nm)}</b> membantu: <b>-${d}</b>`);bUI()})}));
 at(L.length*.5+.35,()=>{if(!B||B.over)return;if(B.hp<=0)return fWin();next()})}
{const f=bantuPukul;bantuPukul=next=>f(()=>btkPukul(next))}
{const f=battle;battle=function(m,...q){const b0=B;f(m,...q);if(B&&B!==b0&&B.m===m)btkMasuk(m)}}
{const f=fWin;fWin=function(){const ada=B&&!B.over&&BTK.filter(b=>b.tr);f();if(ada&&ada.length)setTimeout(()=>{const b=ada[0];btkUcap(b,pilih_(['Hebat! Kita menang!','Mantap, kerja sama yang bagus!','Yes! Lanjut?']),3.5);if(b.a)b.a.wv=2},1900)}}
{const f=fLose;fLose=function(){const ada=BTK.filter(b=>b.tr);f();if(ada.length)setTimeout(()=>btkUcap(ada[0],pilih_(['Tidak apa-apa, coba lagi nanti.','Isi energi dulu, ya.']),4),2600)}}

/* ---------- pemain lain: siapa mengajak siapa ---------- */
window.__kawan=()=>{if(!BTS.on)return 0;const L=btkIkutku().filter(b=>b.ada&&b.md!=='tunggu'&&!btkHalang()).map(b=>[b.i,Math.round(b.x*2)/2,Math.round(b.z*2)/2,Math.round(b.r*4)/4,inPool(b.x,b.z)?1:0]);return L.length?L:0};
function btkPeer(){const K=new Map();for(const a of MP.av.values()){const L=a.tgt&&a.tgt.bt;if(!Array.isArray(L)||!a.init)continue;for(const q of L.slice(0,2)){if(!Array.isArray(q)||!Number.isInteger(q[0])||!BTK[q[0]]||![q[1],q[2],q[3]].every(Number.isFinite)||Math.hypot(q[1]-a.tgt.p[0],q[2]-a.tgt.p[2])>90)continue;const id=String(a.tgt.u&&a.tgt.u.i||'z'),o=K.get(q[0]);if(!o||id<o.id)K.set(q[0],{x:q[1],z:q[2],r:q[3],s:q[4]===1,n:a.nick,id})}}
 for(const b of BTK){const o=K.get(b.i),ku=/^(ikut|antar|datang)$/.test(b.md);if(o&&ku&&!(o.id<DU.id))continue;if(o){if(ku){b.tr=null;btkKata(b,`Aku menemani ${o.n} dulu, ya. Dia yang mengajak lebih dulu.`)}if(b.md!=='lain'&&!b.ada){b.x=o.x;b.z=o.z}b.md='lain';b.lt=o;b.tuan=o.n}else if(b.md==='lain'){b.md='jadwal';b.ada=false}}}

/* ---------- mengobrol ---------- */
const btkNamaCari=t=>{const W=' '+BTKO.rapi(t)+' ';return BTK.find(b=>W.includes(' '+b.nm.toLowerCase()+' '))||null},btkBuangNama=(t,b)=>t.replace(new RegExp('(^|[^\\p{L}])'+b.nm+'(?=$|[^\\p{L}])','giu'),'$1 ').replace(/^[\s,.!?]+/,'').trim();
const btkDekat=()=>btkIkutku()[0]||BTK.filter(b=>b.md!=='lain').sort((a,b)=>(a.ada?a.dl_||0:1e6)-(b.ada?b.dl_||0:1e6))[0]||BTK[0];
function btkBalas(b,L,awal=0){let w=awal;const n=(b.ur=(b.ur||0)+1);L.forEach(x=>{w+=Math.min(2300,650+x.length*17);setTimeout(()=>{if(!BTS.on)return;chatAdd(b.nm,x);if(b.ur===n||L.length===1)btkUcap(b,x,Math.min(8,2.6+x.length*.05))},w)});b.kt=performance.now()+w;if(b.a&&w>900)btkUcap(b,'…',w/1000);return w}
function btkSapaan(b,t){BTS.dg=12;return BTKO.jawab(b,t)}
// true = pesan sudah ditangani di sini dan tidak boleh dikirim ke jaringan
function btkPesan(t){if(!BTS.on)return false;let N=btkNamaCari(t);const ke=BTS.ke==='semua'?null:BTK[BTS.ke],lain=MP.av.size>0;
 if(!ke&&MP.ch&&lain){/* pesan umum: tetap dikirim seperti biasa, dan hanya dijawab kalau namanya disebut atau isinya mengkhawatirkan */const G=BTKO.gawat(t);if(N)btkBalas(N,btkSapaan(N,btkBuangNama(t,N)||'halo'),500);else if(G)btkBalas(btkDekat(),G,400);return false}
 if(ke&&N&&N!==ke&&!BTKO.rapi(t).startsWith(N.nm.toLowerCase()))N=ke;const b=N||ke||btkDekat();if(N&&ke&&N!==ke){BTS.ke=N.i;btkChip()}chatAdd((MP.nick||'Pemain')+' (kamu)'+(ke?' ke '+b.nm:''),t);const w=btkBalas(b,btkSapaan(b,N?btkBuangNama(t,N)||'halo':t));
 if(!ke&&!N&&/^(halo|hai|hi|p|pagi|siang|sore|malam|assalam)/.test(BTKO.rapi(t))){const c=BTK.find(q=>q!==b&&q.lihat);if(c)btkBalas(c,[BTKO.isiN(pilih_(BTKO.SALAM[c.id]))],w+700)}return true}
{const st=document.createElement('style');st.textContent=`#ckw{display:none;pointer-events:auto;margin-bottom:6px}#chat.open #ckw.on{display:block}#ckw div{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0;-webkit-overflow-scrolling:touch;touch-action:pan-x}#ckw div::-webkit-scrollbar{display:none}
#ckw button{flex:none;font:800 13px Nunito,sans-serif;min-height:38px;padding:6px 12px;border-radius:20px;border:2px solid rgba(255,255,255,.35);background:rgba(16,51,95,.9);color:#fff;cursor:pointer}#ckw button[aria-pressed=true]{background:#d9a521;border-color:#d9a521;color:#0c2347}#ckw .cp button{background:rgba(255,255,255,.94);border-color:#9fb3cc;color:#10335f}#ckw small{display:inline-block;font:700 11.5px Nunito,sans-serif;color:#dbe9ff;background:rgba(16,51,95,.82);border-radius:8px;padding:2px 8px;margin-top:4px}
#kwnrow{display:flex;gap:6px;align-items:center;flex-wrap:wrap;color:#5b6f8c;font-weight:900;font-size:13px}#kwnrow button{font:800 13px Nunito,sans-serif;padding:6px 12px;border-radius:20px;border:2px solid #d5deea;background:transparent;color:#10335f;cursor:pointer;min-height:36px}#kwnrow button.on{background:#10335f;color:#fff;border-color:#10335f}
@media (max-height:500px){#ckw button{min-height:34px;padding:4px 10px;font-size:12px}#ckw small{display:none}body.touch #chat.open #clog{max-height:26vh;overflow:hidden;justify-content:flex-end}}`;document.head.appendChild(st);
 const e=document.createElement('div');e.id='ckw';chatBox.insertBefore(e,$('cform'));
 e.addEventListener('pointerdown',q=>q.stopPropagation());e.addEventListener('click',q=>{q.stopPropagation();const k=q.target.closest('button');if(!k)return;if(k.dataset.k!==undefined){BTS.ke=k.dataset.k==='semua'?'semua':+k.dataset.k;SFX.click();btkChip()}else if(k.dataset.p){const b=BTS.ke==='semua'?btkDekat():BTK[BTS.ke];if(BTS.ke==='semua'){BTS.ke=b.i;btkChip()}btkPesan(k.dataset.p)}});
 chatBox.addEventListener('submit',q=>{if(!BTS.on)return;const t=String(cin.value).replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,120);if(!t)return;if(btkPesan(t)){q.preventDefault();q.stopImmediatePropagation();q.stopPropagation();cin.value=''}},true)}
function btkChip(){const e=$('ckw');if(!e)return;e.classList.toggle('on',BTS.on);if(!BTS.on)return;const b=BTS.ke==='semua'?null:BTK[BTS.ke],ik_=b&&/^(ikut|antar|datang)$/.test(b.md),P=[ik_?'Tunggu di sini':'Ikut aku',ik_?'Jalan sendiri dulu, kamu':'Misiku apa?','Tunjukkan misiku','Ayo lawan monster','Teka-teki','Fakta seru'];
 const h=`<div class="ck" role="group" aria-label="Kirim ke siapa"><button type="button" data-k="semua" aria-pressed="${!b}">Semua</button>${BTK.map(q=>`<button type="button" data-k="${q.i}" aria-pressed="${b===q}">${q.nm}</button>`).join('')}</div>${b?`<div class="cp" role="group" aria-label="Kalimat cepat">${P.map(x=>`<button type="button" data-p="${x}">${x.replace(', kamu','')}</button>`).join('')}</div><small>${b.nm} teman komputer. Obrolan ini hanya di layarmu.</small>`:''}`;if(e.dataset.h!==h){const s=e.firstChild?e.firstChild.scrollLeft:0;e.innerHTML=h;e.dataset.h=h;e.firstChild.scrollLeft=s}cin.placeholder=b?`Ngobrol dengan ${b.nm}…`:'Ketik pesan…'}
function btkDeret(){const k=BTK.map(b=>b.md[0]).join('')+BTS.ke;if(k!==BTS.dk){BTS.dk=k;btkChip()}}
{const f=chatOpen;chatOpen=function(){if(BTS.on){const L=btkIkutku();if(BTS.ke==='semua'&&(L.length||!MP.av.size))BTS.ke=btkDekat().i;btkChip()}f()}}

/* ---------- kartu profil, tombol OBROL, peta kecil, menu ---------- */
function btkKartu(b){if(b.a)b.a.wv=1.6;const J=JOBBY[b.job],ku=/^(ikut|antar|datang)$/.test(b.md),L=(k,o,x)=>()=>{const r=btkLaku(b,k,o);const y=r===true?x:r;chatAdd(b.nm,y);btkUcap(b,y)},obrol=()=>{BTS.ke=b.i;btkChip();chatOpen()};
 say(`${b.nm} · teman komputer`,`${J.ic} <b>${J.n} Level ${btkLv(b)}</b><br>${esc(BTKO.isiN(pilih_(BTKO.SALAM[b.id])))}<br><small>${b.nm} dijalankan oleh game, bukan orang sungguhan. Bisa diajak jalan, bertarung, dan ngobrol.</small>`,
  [{t:'💬 Ngobrol',p:1,f:obrol},ku?{t:'✋ Tunggu di sini',f:L('tunggu',0,'Oke, aku tunggu di sini.')}:{t:'🚶 Ikut aku',f:L('ikut',0,'Ayo, aku ikut!')},ku||b.md==='tunggu'?{t:'👋 Jalan sendiri dulu',f:L('bebas',0,'Oke, sampai ketemu lagi!')}:{t:'🧭 Tunjukkan misiku',f:()=>btkBalas(b,btkSapaan(b,'tunjukkan misiku'))},{t:'Nanti dulu'}])}
BTK.forEach(b=>{b.o={get name(){return b.nm},verb:'Ngobrol dengan ',btn:'OBROL',get g(){return b.g||pl},talk:()=>btkKartu(b),kawan:b}});
{const f=rpgNearF;rpgNearF=function(p){f(p);if(near&&near!==CAT||!BTS.on||ACT||DRIVE||FLY||B||RIDE.on)return;let m=null,d=2.9;for(const b of BTK){if(!b.a||!b.lihat||b.sp>2.5&&b.md==='jadwal')continue;if(/^(ikut|antar|datang)$/.test(b.md)&&BTS.diam<1.2)continue;if(b.dl_<d&&Math.abs(b.y-p.y)<2){d=b.dl_;m=b}}if(m)near=m.o}}
{const f=rpgMMf;rpgMMf=function(...q){f(...q);if(BTS.on&&izDiBumi())for(const b of BTK)if(b.ada&&(b.md==='jadwal'||b.md==='pulang'||b.lihat))dot(b.x,b.z,/^(ikut|antar|datang|tunggu)$/.test(b.md)?'#22c55e':'#38bdf8',5,'#ffffff')}}
function btkNyala(on){BTS.on=on;if(!on){BTK.forEach(b=>{b.md='jadwal';b.ada=false;b.tr=null;b.lihat=false;btkBuang(b)});if(near&&near.kawan)near=null;BTS.ke='semua';cin.placeholder='Ketik pesan…'}btkSimpan();btkChip();btkBaris();window.__mpSend&&window.__mpSend(true)}
function btkBaris(){const e=$('kwnrow');if(e)e.querySelectorAll('button').forEach(q=>{const on=(q.dataset.w==='1')===BTS.on;q.classList.toggle('on',on);q.setAttribute('aria-pressed',on)})}
{const e=$('kwnrow');if(e){e.querySelectorAll('button').forEach(q=>q.addEventListener('click',()=>btkNyala(q.dataset.w==='1')));btkBaris()}}
{const f=pAtur;pAtur=function(){return f()+'<h3>Teman komputer</h3>'+barisAtur('teman','Teman komputer','Lima teman main yang dijalankan game, bukan orang sungguhan. Bisa diajak jalan, bertarung, dan ngobrol di chat',saklar(BTS.on,'kwset','','Teman komputer'))}}
{const f=pTeman;pTeman=function(){let h=f();if(!BTS.on)return h;return h+'<h3>Teman komputer</h3>'+BTK.map(b=>{const J=JOBBY[b.job],ku=/^(ikut|antar|datang|tunggu)$/.test(b.md);return`<div class="it ${ku?'on':''}"><span class="ic">${J.ic}</span><span class="tx"><b>${b.nm} · Lv ${btkLv(b)}</b><small>${ku?'Bersamamu':b.md==='lain'?'Bersama '+esc(b.tuan||'pemain lain'):'Sedang di '+(btkTempatNama(b)||'jalan')}</small></span><span class="tmb"><button class="rbtn g" data-a="kwobrol" data-v="${b.i}">Ngobrol</button><button class="rbtn" data-a="kwajak" data-v="${b.i}">${ku?'Lepas':'Ajak'}</button></span></div>`}).join('')+'<p class="s">Mereka dijalankan oleh game, jadi tidak dihitung sebagai pemain online. Bisa dimatikan di Pengaturan.</p>'}}
{const f=act;act=function(a,v){if(!a.startsWith('kw'))return f(a,v);SFX.click();if(a==='kwset'){btkNyala(!BTS.on);return renderPanel()}const b=BTK[+v];if(!b)return;if(a==='kwobrol'){closePanel();BTS.ke=b.i;btkChip();return chatOpen()}
 if(a==='kwajak'){if(/^(ikut|antar|datang|tunggu)$/.test(b.md)){btkLaku(b,'bebas');return renderPanel()}const r=btkLaku(b,'ikut');if(r===true){closePanel();toast(`${b.nm} datang!`,'Ajak ngobrol lewat tombol Chat')}else toast(b.nm,r)}}}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);if(!B)BTK.forEach(b=>{if(b.tr){b.tr=null;b.J=[]}});try{btkTik(Math.min(dt,.05),t)}catch(e){if(!BTS.er){BTS.er=1;console.error('teman komputer',e)}}}}
let btkLvS=0;{const f=hudR;hudR=function(){f();if(btkLvS&&RS.lv>btkLvS){const b=btkIkutku()[0];if(b)setTimeout(()=>{btkKata(b,`Selamat, kamu naik ke Level ${RS.lv}!`);if(b.a)b.a.wv=2},1200)}btkLvS=RS.lv}}
btkChip();window.__kwn={BTK,BTS,BTKO,btkLaku,btkPesan,btkJadwal,btkTempat,btkWaktu,btkRute,btkNyala,btkKartu,btkPeer,btkSel};
