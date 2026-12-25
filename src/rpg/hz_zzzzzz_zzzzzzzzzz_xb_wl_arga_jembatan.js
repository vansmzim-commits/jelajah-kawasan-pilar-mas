/* =====================================================================
   JEMBATAN AKAR ARGA — akar beringin hidup yang dianyam menjadi jembatan, dari pulau ke pulau (docs/ras/arga.md).
   Dimuat sesudah ..._xb_wl_arga_alam.js. Acuan bentuk: Jembatan Akar Bayang, Pesisir Selatan, Sumatra Barat.
     ALGJ     pasangan pulau melayang yang terhubung (nomor di AGW). Semua pulau harus tersambung ke Desa Awang (0)
     ALG.pl   pulau melayang yang bisa diinjak {u,w,y,r}; ALG.jb jembatannya {a,b,A,L,dx,dz,y(t)}; t = meter dari tepi pulau a
     algAtas  lantai, batas, dan penghalang di ketinggian: dipakai groundAt dan tabrakan (window.__kapal), jadi pemain tidak bisa
              jatuh dari jembatan atau tepi pulau, dan rumah serta pohon di atas pulau tidak bisa ditembus
   Jembatan bawah (AGJ) memakai anyaman yang sama lewat ARGA.o.jembatanRupa.
   ===================================================================== */
const ALGJ=[[0,10],[10,1],[1,11],[11,2],[2,3],[3,12],[12,0],[0,6],[0,7],[0,9],[1,5],[1,8],[2,4]];
const ALGA={lantai:[.5,1],jaring:[.25,.5],rambut:[0,.25]};// potongan gambar akar (v bawah, v atas)
ALG.pl=AGW.map(([u,w,y,r])=>({u,w,y:y+.86,r}));
ALG.arah=AGW.map((_,j)=>ALGJ.filter(q=>q.includes(j)).map(([a,b])=>{const k=a===j?b:a;return Math.atan2(AGW[k][0]-AGW[j][0],AGW[k][1]-AGW[j][1])-j*.7}));
ALG.jb=ALGJ.map(([a,b])=>{const P=ALG.pl[a],Q=ALG.pl[b],l=Math.hypot(Q.u-P.u,Q.w-P.w),dx=(Q.u-P.u)/l,dz=(Q.w-P.w)/l,g=Math.atan2(dx,dz),r0=algTepi(P.r,a,g-a*.7)*.955,r1=algTepi(Q.r,b,g+Math.PI-b*.7)*.955,L=l-r0-r1,sg=L*.045;
 return{a,b,L,dx,dz,u:P.u+dx*r0,w:P.w+dz*r0,y:t=>{const f=Math.max(0,Math.min(1,t/L)),k=f*f*(3-2*f);return P.y+(Q.y-P.y)*k-sg*16*f*f*(1-f)*(1-f)+.05}}});
const ALGL=1.25;// setengah lebar yang bisa dilewati di jembatan atas
// tempat berpijak di ketinggian: {h, k:1 jembatan 0 pulau, p nomor pulau} atau null
function algAtas(u,w,y){for(const J of ALG.jb){const x=u-J.u,z=w-J.w,t=x*J.dx+z*J.dz;if(t<-3||t>J.L+3||Math.abs(x*J.dz-z*J.dx)>ALGL)continue;const h=J.y(t);if(y>h-2.6&&y<h+9)return{h,k:1}}
 for(let p=0;p<ALG.pl.length;p++){const P=ALG.pl[p];if(y>P.y-2.6&&y<P.y+9){const x=u-P.u,z=w-P.w,d=Math.hypot(x,z);if(d<P.r*1.05&&d<algTepi(P.r,p,Math.atan2(x,z)-p*.7)*.93)return{h:P.y,k:0,p}}}return null}
// penghalang di atas pulau p, dicatat algAwang dan algJembatan dalam koordinat pulau yang belum diputar
const algKena=(p,u,w)=>{const P=ALG.pl[p],c=Math.cos(p*.7),s=Math.sin(p*.7),X=u-P.u,Z=w-P.w,x=X*c-Z*s,z=X*s+Z*c;return(ALG.hl[p]||[]).some(q=>(q[0]-x)**2+(q[1]-z)**2<(q[2]+.35)**2)};
const algTutup=(u,w,y)=>{const q=algAtas(u,w,y);return!q||!q.k&&algKena(q.p,u,w)};
{const f=groundAt;groundAt=function(x,z,y){if(y>20&&RMK.kini===ARGA){const q=algAtas(x-ARGA.c[0],z-ARGA.c[1],y);if(q&&y>q.h-2.6)return q.h}return f(x,z,y)}}
{const f=window.__kapal;window.__kapal=(x,z,y)=>{const p=pl.position;if(p.y>20&&RMK.kini===ARGA&&!AGM.on){const u=x-ARGA.c[0],w=z-ARGA.c[1],U=p.x-ARGA.c[0],W=p.z-ARGA.c[1];
  if(!algAtas(U,W,p.y))return null;// sedang melayang turun: aturan biasa
  if(!y)y=p.y;// peliharaan tidak mengirim ketinggiannya
  const q=algAtas(u,w,y);if(!q)return true;return!q.k&&algKena(q.p,u,w)&&!algTutup(U,W,p.y)}return f?f(x,z,y):null}}

// Mochi ikut naik: jalannya selalu setinggi tanah, jadi di atas pulau dan jembatan ditambah tinggi pijakannya
{const f=catUpdate;catUpdate=function(dt,t,p){const g=CAT.g,T=ALG.ky||0;g.position.y-=T;f(dt,t,p);const q=RMK.kini===ARGA&&p.y>20?algAtas(g.position.x-ARGA.c[0],g.position.z-ARGA.c[1],p.y)||algAtas(p.x-ARGA.c[0],p.z-ARGA.c[1],p.y):null;ALG.ky=q?q.h:0;g.position.y+=ALG.ky}}

/* ---------- gambar akar: anyaman lantai, jaring pagar, akar rambut; menyambung ke samping ---------- */
const algAkarT=()=>cv(512,1024,(g,w,h)=>{const r=ACAK(307);g.clearRect(0,0,w,h);
 const garis=(P,l,c)=>{for(const o of[-w,0,w]){[[l,c[0],0],[l*.62,c[1],-l*.10],[l*.22,c[2],-l*.22]].forEach(([b,k,d])=>{g.strokeStyle=k;g.lineWidth=b;g.lineCap='round';g.lineJoin='round';g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x+o,y+d):g.moveTo(x+o,y+d));g.stroke()})}},
  W=()=>{const v=120+r()*70|0;return[`rgb(${v*.42|0},${v*.33|0},${v*.24|0})`,`rgb(${v},${v*.82|0},${v*.65|0})`,`rgb(${Math.min(255,v*1.28)|0},${v*1.10|0},${v*.89|0})`]},
  dalam=(y,t,f)=>{g.save();g.beginPath();g.rect(0,y+2,w,t-4);g.clip();f(y,t);g.restore()};
 // lantai: alas tanah berlumut, akar memanjang yang saling melilit, akar melintang menyelip
 dalam(0,h/2,(y0,t)=>{g.fillStyle='#4a3a28';g.fillRect(0,y0+26,w,t-52);for(let i=0;i<500;i++){g.fillStyle=r()<.5?'rgba(30,22,14,.35)':'rgba(96,112,52,.30)';g.fillRect(r()*w,y0+26+r()*(t-56),2+r()*8,2+r()*4)}
  for(let i=0;i<15;i++){const x=(i+r()*.6)*w/15,k=(r()-.5)*50;garis([0,.25,.5,.75,1].map((f,n)=>[x+k*f+8*Math.sin(n*2+i),y0+8+f*(t-16)]),9+r()*9,W())}
  for(let i=0;i<17;i++){const y=y0+22+(i+.5)*(t-44)/17,a=5+r()*13,f=r()*6,n=1+(r()*2|0);garis(Array.from({length:17},(_,q)=>[q*w/16,y+a*Math.sin(q/16*6.2832*n+f)]),8+r()*13,W())}});
 // jaring pagar: akar miring bersilangan dari lantai ke pegangan, jarang supaya pemandangan terlihat
 dalam(h/2,h/4,(y0,t)=>{const lk=(x0,x1,b,l)=>{const f=r()*6,a=5+r()*9;garis(Array.from({length:9},(_,q)=>{const e=q/8;return[x0+(x1-x0)*(e*e*(3-2*e))+a*Math.sin(e*7+f)*Math.sin(e*3.14),y0-8+(t+16)*e]}),l,W())};
  for(let i=0;i<11;i++){const x=(i+r()*.7)*w/11;lk(x,x+(i%2?1:-1)*(18+r()*70),0,5+r()*r()*13)}for(let i=0;i<4;i++){const x=(i+.3+r()*.4)*w/4;lk(x,x+(r()-.5)*30,0,15+r()*8)}
  [.34,.68].forEach((f,k)=>garis(Array.from({length:17},(_,q)=>[q*w/16,y0+t*f+(9+k*5)*Math.sin(q/16*6.2832*(2-k)+k)]),7+k*3,W()));for(let i=0;i<12;i++){const x=r()*w,y=y0+r()*t;for(const o of[-w,0,w]){g.fillStyle=['#8aa04a','#6a8a3a','#a4b45a'][i%3];g.beginPath();g.ellipse(x+o,y,9,5,r()*3,0,7);g.fill()}}});
 // akar rambut menggantung
 dalam(h*.75,h/4,(y0,t)=>{for(let i=0;i<46;i++){const x=r()*w,l=t*(.18+.8*r()*r());garis([[x,y0-4],[x+(r()-.5)*14,y0+l*.5],[x+(r()-.5)*22,y0+l]],2.5+r()*5,W())}for(let i=0;i<5;i++)garis([[i*w/5,y0+6],[(i+.5)*w/5,y0+13],[(i+1)*w/5,y0+6]],14,W())})});

/* ---------- bentuk ----------
   A = [x,z] titik t=0, (dx,dz) arah, L panjang, Y(t) tinggi lantai, lb setengah lebar, ex sambungan ke dalam pulau, o.tg tinggi pagar */
function algJembatan(K,A,dx,dz,L,Y,lb,ex,o={}){algBahan();const hm=algRingan(),nx=dz,nz=-dx,ps=(t,s,h)=>[A[0]+dx*t+nx*s,Y(t)+h,A[1]+dz*t+nz*s],tg=o.tg||1.15,sd=o.sd||0,n=Math.max(6,Math.round((L+ex*2)/(hm?3:1.9))),T0=-ex,T1=L+ex,at=i=>T0+(T1-T0)*i/n;
 const t=K.L.agakar||(K.L.agakar={p:[],n:[],c:[],t:[]}),ty=x=>tg*(.55+.45*Math.min(1,Math.min(x-T0,T1-x)/3))+.05*Math.sin(x*.9+sd),lr=x=>lb+.10*Math.sin(x*.6+sd)+.06*Math.sin(x*1.7);
 // pita: titik kiri/kanan tiap ruas, potongan gambar q, arah cahaya N, warna
 const pita=(f,q,N,c)=>{for(let i=0;i<n;i++){const a=f(at(i)),b=f(at(i+1)),u0=at(i)/3.6,u1=at(i+1)/3.6;[[a[0],u0,q[0]],[b[0],u1,q[0]],[b[1],u1,q[1]],[a[0],u0,q[0]],[b[1],u1,q[1]],[a[1],u0,q[1]]].forEach(([p,u,v])=>{t.p.push(...p);t.n.push(...N);t.c.push(...c);t.t.push(u,v)})}};
 pita(x=>[ps(x,lr(x),0),ps(x,-lr(x),0)],ALGA.lantai,[0,1,0],[1.12,1.04,.92]);
 [-1,1].forEach(s=>{const N=[nx*s*-.45,.89,nz*s*-.45];pita(x=>[ps(x,s*lr(x),-.02),ps(x,s*(lr(x)+.16),ty(x))],ALGA.jaring,N,[1.10,1.0,.88]);if(!o.rendah||!hm)pita(x=>[ps(x,s*lr(x)*.93,-(o.rendah?.55:1.5)-.4*Math.sin(x*.5+s)),ps(x,s*lr(x),.04)],ALGA.rambut,N,[.90,.80,.68])});
 // akar besar: dua di tepi lantai, dua atau tiga melilit di bawah, dua pegangan
 const tb=(f,m,s,c)=>arnTab(K,'agbatu',c,Array.from({length:m+1},(_,i)=>f(T0+(T1-T0)*i/m)),hm?m:Math.round(m*1.7),s),m=Math.max(3,Math.round(L/9)),wr=[0x8a6e4c,0x7a6040,0x987a56];
 [-1,1].forEach((s,k)=>{tb(x=>[...ps(x,s*(lr(x)+.02),-.05+.05*Math.sin(x+k)),.17+.05*Math.sin(x*.7+k*2)],m,hm?3:4,wr[k]);tb(x=>[...ps(x,s*(lr(x)+.17),ty(x)),.085+.025*Math.sin(x*.8+k)],m,hm?3:4,wr[2])});
 if(!o.rendah)for(let k=0;k<(hm?1:3);k++)tb(x=>[...ps(x,lb*.72*Math.sin(x*.16+k*2.1+sd),-.30-.16*Math.cos(x*.16+k*2.1)),.20+.05*Math.sin(x*.4+k)],m,3,wr[k]);
 // rusuk: akar yang memeluk lantai dari pegangan ke pegangan
 const nr=Math.floor(L/(hm?8:5));for(let i=0;i<=nr;i++){const x=(i+.5)*L/(nr+1)+.5*Math.sin(i*3),a=lr(x),h=ty(x);arnTab(K,'agbatu',wr[i%3],[[...ps(x-.25,-(a+.18),h+.04),.05],[...ps(x,-(a+.10),.1),.085],[...ps(x+.1,0,o.rendah?-.16:-.34),.10],[...ps(x+.2,a+.10,.1),.085],[...ps(x+.4,a+.18,h+.04),.05]],4,3);
  if(o.rendah&&i%2===0)[-1,1].forEach(s=>arnTab(K,'agbatu',wr[(i+1)%3],[[...ps(x,s*a,0),.13],[...ps(x+.3,s*(a+.25),-1),.10],[...ps(x+.1,s*(a+.15),-2.6),.13]],3,4))}
 // jembatan bawah: ujungnya mencengkeram pasir dengan akar menjari
 if(o.rendah)[[0,-1],[L,1]].forEach(([x,e])=>{for(let i=0;i<(hm?3:6);i++){const m=hm?2:5,f=i/m*2-1,b=f*lb*1.06,q=1.6+1.5*((i*3)%4)/3;arnTab(K,'agbatu',wr[i%3],[[...ps(x-e*.8,b,Math.abs(f)>.9?ty(x)*.8:.02),.12],[...ps(x+e*.6,b*1.08,Math.abs(f)>.9?.42:.06),.13],[...ps(x+e*(.6+q*.5),b*1.2+.2*Math.sin(i*2),-.02),.11],[...ps(x+e*(.6+q),b*1.32+.35*Math.sin(i*3),-.30),.05]],hm?4:7,4)}});
 // daun muda di pegangan
 if(!hm)for(let i=0;i<Math.floor(L/(o.rendah?14:9));i++){const x=(i+.6)*L/Math.floor(L/(o.rendah?14:9))-2,s=i%2?1:-1;algSulur(K,...ps(x,s*(lr(x)+.3),ty(x)+.1),1.3+.8*(i%3),1.1,Math.atan2(nx*s,nz*s),[0x6a9a44,0x86a84a][i%2],i%2)}}
// beringin penjaga jembatan: batang berlekuk dari beberapa akar, tajuk lebar, akar gantung. (x,z) pangkal, y tanah, a arah menjauhi jalan
function algBeringin(K,x,y,z,s,a,j){const hm=algRingan(),h=5.2*s,wr=[0x8a7050,0x7a6244,0x967a58];for(let i=0;i<(hm?3:5);i++){const b=i/(hm?3:5)*Math.PI*2+j,q=[Math.sin(b),Math.cos(b)];arnTab(K,'agbatu',wr[i%3],[[x+q[0]*1.7*s,y-.35,z+q[1]*1.7*s,.13*s],[x+q[0]*.75*s,y+.55*s,z+q[1]*.75*s,.30*s],[x+q[0]*.36*s,y+2.4*s,z+q[1]*.36*s,.34*s],[x+q[0]*.7*s,y+4.2*s,z+q[1]*.7*s,.22*s],[x+q[0]*2.0*s,y+h,z+q[1]*2.0*s,.09*s]],5,4)}
 const T=[[0,h+.9*s,0,2.3],[1.9,h+.2*s,.7,1.7],[-1.7,h+.3*s,.9,1.75],[.3,h+.1*s,-2.0,1.7]];T.forEach(([b,e,d,r],i)=>algGumpal(K,x+b*s,y+e,z+d*s,r*s,[0x5a8a3c,0x6f9c44,0x4c7a36,0x82a64a][(i+j)%4],hm?6:11));
 for(let i=0;i<(hm?2:6);i++){const b=a+(i-2.5)*.5,d=(1.5+.5*(i%2))*s;algSulur(K,x+Math.sin(b)*d,y+h-.1*s,z+Math.cos(b)*d,(2.2+.9*(i%3))*s,1.2*s,b,0x6a8a4a,i%2)}}

/* ---------- pasang ---------- */
// pulau kecil dan jembatan tidak bergerak: satukan per bahan supaya panggilan gambar tidak bertambah. Bayangannya hanya dihitung waktu pemain di atas
function algGabung(H,K){const G=K.jadi(true),M=new Map(),o=new THREE.Vector3(H.c[0],0,H.c[1]),B=[],v=new THREE.Vector3(),nm=new THREE.Matrix3();G.updateMatrixWorld(true);
 const ambil=(m,W)=>{if(!M.has(m.material))M.set(m.material,{p:[],n:[],c:[],t:[]});const g=m.geometry,a=g.attributes,ix=g.index,Q=M.get(m.material),n=ix?ix.count:a.position.count;nm.getNormalMatrix(W);for(let k=0;k<n;k++){const i=ix?ix.getX(k):k;v.fromBufferAttribute(a.position,i).applyMatrix4(W).sub(o);Q.p.push(v.x,v.y,v.z);v.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();Q.n.push(v.x,v.y,v.z);if(a.color)Q.c.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i));else Q.c.push(1,1,1);if(a.uv)Q.t.push(a.uv.getX(i),a.uv.getY(i));else Q.t.push(0,0)}};
 G.traverse(m=>{if(m.isMesh)B.push([m,m.matrixWorld.clone(),null])});H.agAwKecil.forEach(g=>{g.updateMatrixWorld(true);g.traverse(m=>{if(m.isMesh&&Object.values(tataM).includes(m.material))B.push([m,m.matrixWorld.clone(),1])})});
 B.forEach(([m,W])=>{ambil(m,W);if(m.parent)m.parent.remove(m);m.geometry.dispose()});const J=new THREE.Group();J.position.copy(o);J.userData.nc=true;H.G.add(J);
 M.forEach((Q,mt)=>{const g=new THREE.BufferGeometry();[['position','p',3],['normal','n',3],['color','c',3],['uv','t',2]].forEach(([a,k,n])=>g.setAttribute(a,new THREE.Float32BufferAttribute(Q[k],n)));const m=new THREE.Mesh(g,mt);m.receiveShadow=true;m.userData.nc=true;J.add(m)});
 H.gerak.push(()=>{const a=pl.position.y>60;if(J.userData.a!==a){J.userData.a=a;J.children.forEach(m=>m.castShadow=a)}})}
function algBangunJembatan(H){const K=susunA(...rmB(H,0,0));
 ALG.jb.forEach((J,i)=>{algJembatan(K,[J.u,J.w],J.dx,J.dz,J.L,J.y,1.6,3,{sd:i*1.7});
  // satu beringin di tiap ujung, berselang kiri dan kanan; akarnya merambat ke pegangan dan turun di tebing
  [[J.a,-1.6,1],[J.b,J.L+1.6,-1]].forEach(([p,t,e],k)=>{const P=ALG.pl[p],s=(i+k)%2?1:-1,b=3.2,x=J.u+J.dx*t+J.dz*s*b,z=J.w+J.dz*t-J.dx*s*b,g=AGW[p][5]?1.05:.8,y=P.y-.04;algBeringin(K,x,y,z,g,Math.atan2(J.dz*s,-J.dx*s),i+k);
   const c=Math.cos(p*.7),q=Math.sin(p*.7),X=x-P.u,Z=z-P.w;ALG.hl[p].push([X*c-Z*q,X*q+Z*c,.95*g]);
   const hm2=algRingan()?5:9,R=(d,m,h)=>[J.u+J.dx*(t+e*d)+J.dz*m,y+h,J.w+J.dz*(t+e*d)-J.dx*m];for(let n=0;n<(algRingan()?1:3);n++){const q=n*2.1+i;arnTab(K,'agbatu',[0x8a7050,0x967a58,0x7a6244][n],[[...R(0,s*b,2.3-n*.55),.17-.03*n],[...R(1.3,s*(b-.25+.22*Math.sin(q)),1.55-n*.35),.13-.02*n],[...R(2.8,s*(b-.75+.18*Math.sin(q+2)),1.62-n*.42),.10-.01*n],[...R(4.6,s*(1.84+.08*Math.sin(q+4)),1.05-n*.3),.08],[...R(6.4,s*1.8,1.22-n*.4+J.y(t+e*6.4)-P.y),.06],[...R(8.6,s*1.78,.95-n*.35+J.y(t+e*8.6)-P.y),.03]],hm2,4)}
   if(!algRingan())[[1.2,2.7,-2.6],[2.0,3.5,-4.4],[1.6,-2.2,-3.4]].forEach(([d,m,h],n)=>arnTab(K,'agbatu',[0x7a6244,0x8a7050,0x967a58][n],[[...R(.2,s*(m>0?b:-1.9),.25),.18],[...R(d+1.2,s*m,.05),.15],[...R(d+2.5,s*(m+.2),h*.4),.11],[...R(d+2.2,s*(m+.5),h),.03]],4,4))})});
 algGabung(H,K);
 // papan cerita di ujung jembatan pertama Desa Awang
 const J=ALG.jb[0],[x,z]=rmB(H,J.u-J.dx*4.4,J.w-J.dz*4.4);BNO.push({name:'Beringin Jembatan Akar',verb:'Amati ',btn:'AMATI',x,z,r:3,ada:()=>RMK.kini===H&&!AGM.on&&pl.position.y>60,talk:()=>say('🌳 Jembatan Akar','Akar beringin di tiap tepi pulau dianyam pelan-pelan sampai bertemu di tengah. Pohonnya masih hidup, jadi jembatannya makin kuat setiap tahun.'+AGF+'di Pesisir Selatan, <b>Sumatra Barat</b>, ada <b>jembatan akar</b> sungguhan sepanjang sekitar 25 meter. Akar dua pohon beringin mulai dianyam tahun <b>1890</b> dan baru aman dilewati pada <b>1916</b>, 26 tahun kemudian.',[{t:'Sabar sekali! 🌱',p:1}])})}
{const f=ARGA.o.bangun2;ARGA.o.bangun2=function(H,X){f(H,X);algBangunJembatan(H)}}
// jembatan bawah: anyaman yang sama, lebar dan jalurnya tetap
ARGA.o.jembatanRupa=function(K,H,m,A,B_,ar,l){algJembatan(K,A,Math.sin(ar),Math.cos(ar),l,()=>.06,2.15,.6,{rendah:1,tg:1.05,sd:l})};
// peta kecil di ketinggian: pulau melayang dan jembatannya
{const f=ARGA.peta;ARGA.peta=function(H,X,Y,S){f(H,X,Y,S);if(pl.position.y<20)return;mg.strokeStyle='#e8c890';mg.lineWidth=Math.max(2,3*S);ALG.jb.forEach(J=>{mg.beginPath();mg.moveTo(X(J.u),Y(J.w));mg.lineTo(X(J.u+J.dx*J.L),Y(J.w+J.dz*J.L));mg.stroke()});ALG.pl.forEach((P,i)=>rkTitik(X,Y,S,P.u,P.w,P.r,AGW[i][5]?'#7ab050':'#9ac06a','#ffffff'))}}
