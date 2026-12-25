/* =====================================================================
   NAIK KE SABIT PERAK v2.100 — kapal jemputan dari Luna Raya, geladak dan hanggar yang bisa dijelajahi, dan jalan pulangnya.
     NSB.di    0 di luar, 1 di geladak, 2 di hanggar, 3 di anjungan (hz_zzzzzzz_g_kemudi_sabit.js); dihitung dari ketinggian pemain, jadi pindah tempat dengan cara apa pun tidak membuatnya salah
     nsW(a,b)  meter kapal -> dunia, nsL(x,z) sebaliknya. a: + ke kanan (utara), - ke sisi kota; b: + ke haluan
     nsPeta()  peta tinggi benda (kotak setengah meter) dari bentuk yang digambar: dipakai tabrakan, pijakan, dan kamera
     NSF       film pendek: letak sampan dari titik-titik waktu, bidikan kamera, teks; selalu bisa dilewati
     NSB.tujuan  daftar tujuan jelajah di Meja Jelajah: push({n,ic,d,f}); NSB.naik true bila para RAKSA sudah di kapal
   Kapal berhenti mengayun (SBP.diam) selama pemain di atasnya atau di jalan ke sana, supaya pijakan dan gambar sama.
   Hanya di HP pemain sendiri; teman melihat tokoh pemain di ketinggian yang sama.
   ===================================================================== */
const NSB={di:0,siap:0,pd:null,s:null,sat:'bawah',naik:false,H:null,D:null,BN:[],tujuan:[],pet:[null,null,null],far:0,sg:0,cek:0,jepit:0,blm:[],Z:null},NSP=[57,118],NSD=[-28,104],NSC=Math.cos(SBP.ry),NSS=Math.sin(SBP.ry),NSX=BLC[0]+SBP.at[0],NSZ=BLC[1]+SBP.at[2],NSY=SBP.at[1]+20.02*KLN.sk[1],NSH=SBP.at[1]-9,NSA=NSY+27;
const nsW=(a,b)=>[NSX+a*NSC+b*NSS,NSZ-a*NSS+b*NSC],nsL=(x,z)=>{const u=x-NSX,w=z-NSZ;return[u*NSC-w*NSS,u*NSS+w*NSC]};
const nsLv=(x,y,z)=>{if(!(y>NSH-3))return 0;const u=x-NSX,w=z-NSZ;if(u*u+w*w>70000)return 0;const[a,b]=nsL(x,z);if(y>NSA-3&&Math.abs(a)<8.6&&b>-95.5&&b<-72)return 3;if(Math.abs(a)>54||b<-26||b>240)return 0;return y>NSY-2.6?1:y<NSH+27?2:0};
const nsLantai=v=>v===1?NSY:v===3?NSA:NSH,nsPerang=()=>srPerang();

/* ---------- peta tinggi benda ---------- */
function nsPetaBaru(a0,a1,b0,b1,min=.5,atas=60){const n=Math.ceil((a1-a0)*2),m=Math.ceil((b1-b0)*2);return{a0,b0,n,m,min,atas,P:new Uint8Array(n*m),U:new Float32Array(n*m),V:new Float32Array(n*m).fill(99)}}
function nsIsi(Q,g,M){// M: matriks bentuk -> meter kapal dari lantai
 const p=g.attributes.position,I=g.index?g.index.array:null,N=I?I.length:p.count,e=M.elements,v=new Float32Array(9),A=p.array,sd=p.itemSize,{a0,b0,n,m,min,atas}=Q,a1=a0+n/2,b1=b0+m/2;
 for(let i=0;i<N;i+=3){for(let k=0;k<3;k++){const j=(I?I[i+k]:i+k)*sd,x=A[j],y=A[j+1],z=A[j+2],o=k*3;v[o]=e[0]*x+e[4]*y+e[8]*z+e[12];v[o+1]=e[1]*x+e[5]*y+e[9]*z+e[13];v[o+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}
  if(v[1]<min&&v[4]<min&&v[7]<min||v[1]>atas&&v[4]>atas&&v[7]>atas)continue;if(Math.max(v[0],v[3],v[6])<a0||Math.min(v[0],v[3],v[6])>a1||Math.max(v[2],v[5],v[8])<b0||Math.min(v[2],v[5],v[8])>b1)continue;
  const ax=v[3]-v[0],ay=v[4]-v[1],az=v[5]-v[2],bx=v[6]-v[0],by=v[7]-v[1],bz=v[8]-v[2],s=Math.min(220,Math.ceil(Math.max(Math.hypot(ax,ay,az),Math.hypot(bx,by,bz),Math.hypot(bx-ax,by-ay,bz-az))/.42));
  for(let q=0;q<=s;q++)for(let r=0;r<=s-q;r++){const f=s?q/s:0,h=s?r/s:0,y=v[1]+ay*f+by*h;if(y<min||y>atas)continue;const c=(v[0]+ax*f+bx*h-a0)*2|0,d=(v[2]+az*f+bz*h-b0)*2|0;if(c<0||d<0||c>=n||d>=m)continue;const o=d*n+c;if(y>Q.U[o])Q.U[o]=y;if(y<2)Q.P[o]=1;else if(y<Q.V[o])Q.V[o]=y}}}
const nsSel=(Q,a,b)=>{const c=Math.floor((a-Q.a0)*2),d=Math.floor((b-Q.b0)*2);return c<0||d<0||c>=Q.n||d>=Q.m?-1:d*Q.n+c};
let _nsW=null;const nsLebar=b=>{if(!_nsW)_nsW=klnA();const u=(b+240)/480;return _nsW.C(Math.max(0,Math.min(1,u)))[1][0]*KLN.sk[0]};
const nsLuar=(v,a,b)=>v===3?Math.abs(a)>7.05||b<-93.1||b>-74.4:v===1?b<-12.6||b>222||Math.abs(a)>nsLebar(b)-.7:a<HSU.x0+.7||a>HSU.x1-.7||b<HSU.z0+.7||b>HSU.z1-1.6;
// sampan yang sedang parkir: badannya padat, landainya bisa dinaiki
function nsSampan(x,z,y){const S=NSB.s;if(!S||NSF.on)return null;const g=S.g.position,u=x-g.x,w=z-g.z;if(u*u+w*w>150||Math.abs(y-g.y)>9)return null;const c=Math.cos(S.g.rotation.y),s=Math.sin(S.g.rotation.y);return[u*c-w*s,u*s+w*c]}
function nsPadat(x,z,y,v){const[a,b]=nsL(x,z);if(nsLuar(v,a,b))return true;const Q=NSB.pet[v];if(Q){const f=y-nsLantai(v);for(const[i,j]of[[0,0],[.36,0],[-.36,0],[0,.36],[0,-.36]]){const o=nsSel(Q,a+i,b+j);if(o>=0&&Q.P[o]&&(v===3||f<Q.U[o]-.56))return true}}return nsSampanPadat(x,z,y)}
function nsSampanPadat(x,z,y){const q=nsSampan(x,z,y);if(!q||y>NSB.s.g.position.y+4.5)return false;const[u,w]=q;if(w>-7.5&&w<9&&Math.abs(u)<2.75)return true;return w<=-7.5&&w>-10.4&&Math.abs(u)>1.35&&Math.abs(u)<1.95||Math.abs(u)<1.4&&w>-7.9&&w<9}
function nsPijak(x,z,y,v){const[a,b]=nsL(x,z),L=nsLantai(v),Q=NSB.pet[v];let h=0;if(Q){const o=nsSel(Q,a,b),f=y-L;if(o>=0&&Q.U[o]>0&&(Q.P[o]?f>Q.U[o]-1.1:f>Q.U[o]-.45))h=Q.U[o]}if(v===2){const[c,d,w,l]=HSU.lift;if(Math.abs(a-c)<w&&Math.abs(b-d)<l)h=Math.max(h,.06)}return L+Math.max(h,nsLandai(x,z,y))}
const nsLandai=(x,z,y)=>{const q=nsSampan(x,z,y);return q&&Math.abs(q[0])<1.4&&q[1]<-7.2&&q[1]>-9.95?1.04*(q[1]+9.95)/2.75:0};
{const f=window.__kapal;window.__kapal=(x,z,y=0)=>{if(NSB.kc)y+=NSB.kc;const v=NSB.siap>1?nsLv(x,y,z):0;if(v)return nsPadat(x,z,y,v);if(NSB.pd&&y<12&&nsSampanPadat(x,z,y))return true;return f?f(x,z,y):null}}
{const f=groundAt;groundAt=function(x,z,y){if(y!==undefined&&y>NSH-3&&NSB.siap>1){const v=nsLv(x,y,z);if(v)return nsPijak(x,z,y,v)}const h=f(x,z,y);if(!NSB.pd||h>1)return h;const u=x-BLC[0]-NSP[0],w=z-BLC[1]-NSP[1],d=Math.hypot(u,w);if(d<14.2&&(y===undefined||y<9))return Math.max(h,(d<DSU.R?DSU.h:DSU.h*(14-Math.min(14,d))/1.5)+(d<DSU.R?nsLandai(x,z,y??0):0));return w>-1.7&&w<1.7&&u<-13.5&&u>DSU.jalan[0]?Math.max(h,.11):h}}
// kamera: berhenti sebelum masuk ke benda, dinding, atau lantai
{const f=camHit;camHit=function(p){f(p);const v=NSB.siap>1?nsLv(p.x,p.y,p.z):0;if(!v)return;const c=Math.cos(pitch),x=Math.sin(yaw)*c,y=Math.sin(pitch),z=Math.cos(yaw)*c,Q=NSB.pet[v],L=nsLantai(v),[a,b]=nsL(p.x,p.z),da=x*NSC-z*NSS,db=x*NSS+z*NSC;let m=10;for(let d=.5;d<m;d+=.35){const h=p.y+1.6+y*d-L,A=a+da*d,B_=b+db*d;let k=h<.25;if(v===2&&(A<HSU.x0+.9||A>HSU.x1-.9||B_<HSU.z0+.9||B_>HSU.z1-1.8||h>HSU.h-2.4))k=true;if(v===3&&(Math.abs(A)>7.3||B_<-93.9||B_>-73.8||h>4.9))k=true;if(!k&&Q){const o=nsSel(Q,A,B_);k=o>=0&&Q.U[o]>0&&h<Q.U[o]+.25&&(Q.P[o]===1||h>Q.V[o]-.3)}if(k){m=Math.max(1.3,d-.45);break}}camD=Math.min(camD,m);if(m>=10&&camD<10)camD=Math.min(10,camD+.12)}}
// titik bebas terdekat, dalam meter kapal
function nsBebas(a,b,v){for(let r=0;r<16;r+=.6)for(let i=0;i<(r?12:1);i++){const A=a+Math.cos(i*.524+r)*r,B_=b+Math.sin(i*.524+r)*r,[x,z]=nsW(A,B_);if(!nsPadat(x,z,nsLantai(v)+.1,v))return[A,B_]}return[a,b]}
function nsTaruh(a,b,v,ry,yw){const[A,B_]=nsBebas(a,b,v),[x,z]=nsW(A,B_),p=pl.position;p.set(x,nsLantai(v)+(v===2&&Math.abs(A-HSU.lift[0])<HSU.lift[2]&&Math.abs(B_-HSU.lift[1])<HSU.lift[3]?.06:0),z);vy=0;pl.rotation.y=ry;yaw=yw??ry+Math.PI;pitch=.24;pl.visible=true;nsSahabat()}
function nsSahabat(){const p=pl.position;if(PET_ON){const o=petObj();o.g.position.set(p.x+Math.cos(pl.rotation.y)*1.6,p.y,p.z-Math.sin(pl.rotation.y)*1.6)}}

/* ---------- membangun ---------- */
const nsRingkas=(g,uji)=>{// buang segitiga yang seluruhnya memenuhi uji(x,y,z)
 const I=g.index&&g.index.array;if(!I)return 0;const p=g.attributes.position,o=[];let b=0;for(let i=0;i<I.length;i+=3){let k=0;for(let j=0;j<3;j++)k+=uji(p.getX(I[i+j]),p.getY(I[i+j]),p.getZ(I[i+j]))?1:0;if(k===3){b++;continue}o.push(I[i],I[i+1],I[i+2])}if(b)g.setIndex(p.count>65535?new THREE.Uint32BufferAttribute(o,1):new THREE.Uint16BufferAttribute(o,1));return b};
function nsDermaga(){if(NSB.pd||!SBP.K)return;const g=new THREE.Group(),m=(G,M)=>{const o=new THREE.Mesh(G,M);o.userData.nc=true;g.add(o);return o};g.position.set(BLC[0]+NSP[0],0,BLC[1]+NSP[1]);const b=m(dsG(),klnDktM());b.castShadow=!GFX.r;m(dsTandaG('bawah'),dsTandaM()).renderOrder=1;const h=m(ringkas(SBP.G[1],GFX.r?7:4.5),dsHoloM());h.scale.setScalar(.0135);h.position.set(DSU.holo[0],3.1,DSU.holo[1]);NSB.holo=h;BLN.G.add(g);NSB.pd=g;BLN.area.push({g,x:g.position.x,z:g.position.z,d:GFX.r?170:300});
 const S=smpBuat();NSB.s=S;S.g.traverse(o=>o.userData.nc=true);BLN.G.add(S.g);nsParkir('bawah');
 // yang menghalangi di sekitar dermaga
 const c=(u,w,r)=>circ.push([g.position.x+u,g.position.z+w,r]);[-1,1].forEach(s=>c(DSU.gapura,s*4.1,.95));c(...DSU.holo,2.2);DSU.tiang.forEach(q=>c(...q,.4));[-2,0,2].forEach(q=>c(DSU.halte[0]+q,DSU.halte[1]-1,1));c(15.2,-5.6,1.8);c(14.9,5.4,.9);c(15.6,8.2,1.5);
 const[X,Z]=[g.position.x,g.position.z];BNO.push({name:'Sampan Perak',verb:'Naik ',btn:'NAIK',x:X-9.4,z:Z,r:4.6,ada:()=>!NSB.di&&NSB.sat==='bawah',talk:nsAjak})}
function nsParkir(k){const S=NSB.s;NSB.sat=k;if(!S)return;S.g.rotation.set(0,0,0);if(k==='bawah'){S.g.position.set(BLC[0]+NSP[0],DSU.h,BLC[1]+NSP[1]);S.g.rotation.y=Math.PI/2}else{const[x,z]=nsW(...NSD);S.g.position.set(x,NSY,z);S.g.rotation.y=SBP.ry}S.atur({pintu:1,arah:0,gas:0,kaki:1});S.g.visible=true}
// bagian yang berat dikerjakan sedikit demi sedikit selama film; nsSiapkan(true) menyelesaikan semuanya sekarang
const NSQ=[()=>{NSB.H=new THREE.Group();NSB.H.position.set(NSX,NSH,NSZ);NSB.H.rotation.y=SBP.ry;NSB.H.visible=false;NSB.H.userData.nc=true;BLN.G.add(NSB.H);nsMesh(hsRuangG(),hsBahan())},
 ()=>{nsMesh(hsPapanG(),hsPapanM());nsMesh(hsTiraiG(),hsTiraiM()).renderOrder=5;NSB.derek=nsMesh(hsDerekG(),hsBahan());NSB.kait=nsMesh(hsKaitG(),hsBahan());NSB.lift=nsMesh(hsLiftG(),hsBahan());NSB.lift.position.set(HSU.lift[0],.06,HSU.lift[1])},
 ()=>{const J=new THREE.InstancedMesh(GFX.r?klJetG():jtG(1),GFX.r?klnM():jtM(),2),o=new THREE.Object3D();NSJ.forEach(([a,b,r],i)=>{o.position.set(a,0,b);o.rotation.y=r;o.scale.setScalar(1.35);o.updateMatrix();J.setMatrixAt(i,o.matrix)});J.frustumCulled=false;J.userData.nc=true;NSB.H.add(J);NSB.jet=J},
 ...RKID.map(id=>()=>{nrPajang(id)}),
 ()=>nsAwak(),()=>nsGeladak(),
 ()=>{if(SBP.K.garap(6)!==false&&KLD.Q&&KLD.Q.length)return 1},()=>{nsPangkas();nsPetaGeladak(0)},()=>nsPetaGeladak(1),()=>nsPetaGeladak(2),()=>nsPetaHanggar(),()=>ajBangun(),()=>ajPeta(),()=>{NSB.siap=2;nsTempat()}];
const NSJ=[[-20.5,99.6,-Math.PI/2],[-20.5,38,-Math.PI/2]];
function nsMesh(G,M){const o=new THREE.Mesh(G,M);o.userData.nc=true;o.frustumCulled=false;NSB.H.add(o);return o}
function nsSiapkan(habis){if(NSB.siap===2)return true;if(!NSB.siap)NSB.siap=1;const t0=performance.now();do{NSB.qi=NSB.qi||0;if(!NSQ[NSB.qi]())NSB.qi++}while(NSB.siap<2&&(habis||performance.now()-t0<5));return NSB.siap===2}
// orang dan peti hiasan yang berdiri tepat di tempat sampan mendarat, di lift, dan di jalur RAKSA mendarat disingkirkan
function nsPangkas(){const[sx,sy]=KLN.sk,K=[[NSD[0]-8.5,NSD[0]+8.5,NSD[1]-13,NSD[1]+10],[HSU.lift[0]-6.6,HSU.lift[0]+6.2,HSU.lift[1]-8,HSU.lift[1]+8]];KLD.L.forEach(m=>nsRingkas(m.geometry||m,(x,y,z)=>{x*=sx;return y>20.03&&y<30&&K.some(q=>x>q[0]&&x<q[1]&&z>q[2]&&z<q[3])}))}
const nsMat=()=>new THREE.Matrix4().makeTranslation(0,-20.02*KLN.sk[1],0).multiply(new THREE.Matrix4().makeScale(...KLN.sk));
function nsPetaGeladak(k){const Q=NSB.pet1=NSB.pet1||nsPetaBaru(-52,52,-16,232),M=nsMat();if(k===0)nsIsi(Q,klnBadanG(),M);else if(k===1)KLD.L.forEach((m,i)=>i%2&&nsIsi(Q,m.geometry||m,M));else{KLD.L.forEach((m,i)=>i%2||nsIsi(Q,m.geometry||m,M));const o=new THREE.Matrix4();SBP.K.jet.children.forEach(J=>{for(let i=0;i<J.count;i++){J.getMatrixAt(i,o);nsIsi(Q,J.geometry,M.clone().multiply(o))}});NSB.D.traverse(m=>{if(m.isMesh&&m.material===klnM())nsIsi(Q,m.geometry,new THREE.Matrix4())});NSB.pet[1]=Q}}
function nsPetaHanggar(){const Q=nsPetaBaru(HSU.x0,HSU.x1,HSU.z0,HSU.z1,.5,22.6),o=new THREE.Matrix4();nsIsi(Q,hsRuangG(),new THREE.Matrix4());for(let i=0;i<2;i++){NSB.jet.getMatrixAt(i,o);nsIsi(Q,NSB.jet.geometry,o)}NSB.pet[2]=Q;NSB.petK={P:Q.P.slice(),U:Q.U.slice(),V:Q.V.slice()}}
// RAKSA di bilik adalah robot pajangan Hanggar RAKSA itu sendiri (RKA.pj), jadi rupanya sama dengan yang ada di Bulan; mereka menghalangi hanya selama ada di kapal
function nsBilik(ada){const l=NSB.naik;NSB.naik=ada;const Q=NSB.pet[2];if(Q){Q.P.set(NSB.petK.P);Q.U.set(NSB.petK.U);Q.V.set(NSB.petK.V)}if(!ada){if(l)RKID.forEach(nrPulang);return}
 RKID.forEach(nrBilik);if(!Q)return;NSB.H.updateMatrixWorld(true);const I=new THREE.Matrix4().copy(NSB.H.matrixWorld).invert(),M=new THREE.Matrix4();RKID.forEach(id=>{const g=RKA.pj[id].g;g.updateMatrixWorld(true);g.traverse(m=>{if(m.isMesh&&m.geometry.attributes.position&&!m.material.transparent)nsIsi(Q,m.geometry,M.multiplyMatrices(I,m.matrixWorld))})})}

/* ---------- tanda di geladak ---------- */
function nsGeladak(){const g=NSB.D=new THREE.Group();g.position.set(NSX,NSY,NSZ);g.rotation.y=SBP.ry;g.userData.nc=true;const m=(G,M)=>{const o=new THREE.Mesh(G,M);o.userData.nc=true;g.add(o);return o};m(dsGeladakG(),klnDktM());ajPintu(g);m(dsTandaG('atas'),dsTandaM()).renderOrder=2;BLN.G.add(g);
 // awak dek bergerak: letaknya meter kapal, di luar jalur RAKSA dan sampan
 const D=(x,z,ry,p,w,k,j)=>({x,z,ry,p,w:AWW[w],k,j,y:.01}),H=Math.PI;NSB.awakD=aRegu(g,'dek',[D(10.2,122.4,H,'marsal','kuning',0),D(18,112.2,-H/2,'periksa','hijau',1),D(4.4,104.4,1.3,'jongkok','merah',2),D(-12,30.6,H,'marsal','kuning',3),D(-17.2,15,1.4,'periksa','biru',1),D(6.4,20,1.5,'bicara','putih',0),D(7.6,20.6,-2.2,'bicara','biru',2),D(-18.2,98.6,-1.3,'marsal','kuning',1),D(0,60,0,'jalan','putih',2,[[.4,64],[.4,94]]),
  ...(GFX.r?[]:[D(17,17,-1.3,'jongkok','ungu',3),D(-6.6,36.4,-1.6,'periksa','hijau',0),D(-18.6,46,1.2,'istirahat','navy',1),D(17.2,61.6,-1.7,'tunjuk','kuning',2),D(-18,112.2,H/2,'periksa','hijau',3),D(16.6,101,-2,'tunjuk','putih',1),D(-19.8,60,0,'jalan','merah',0,[[-19.8,62],[-19.8,8]]),D(20.4,110,0,'jalan','navy',3,[[20.4,106],[20.4,146]]),D(-23.2,85.4,-1.9,'istirahat','biru',2),D(25.6,56,2.6,'jongkok','hijau',1),D(-24,8.4,.4,'tunjuk','ungu',0),D(3,186,0,'istirahat','putih',2),D(1.8,186.6,1.6,'bicara','kuning',3)])])}

/* ---------- awak hanggar: orang, robot kota yang membantu, dan nakhoda ---------- */
const NSR=[['satpam',[[-5,14],[-5,72]],1.5],['kurir',[[-15,68],[-15,26]],2.2],['pelayan',[[-10,2],[1.5,2]],1],['bersih',[[-7,90],[-7,28]],1.3]];
function nsAwak(){const D=(x,z,ry,p,w,k,j)=>({x,z,ry,p,w:AWW[w],k,j,y:.02}),hm=!!GFX.r;NSB.awak=aRegu(NSB.H,'dek',[D(5.2,5.4,1.2,'periksa','hijau',1),D(4.4,30,1.6,'tunjuk','kuning',2),D(5.6,31.4,-2.4,'bicara','putih',0),D(6,53.6,1.4,'jongkok','merah',3),D(4.2,77.6,1.7,'periksa','ungu',1),D(-15.6,43.4,2.2,'periksa','hijau',2),D(-14.6,95.4,-1.2,'marsal','kuning',0),D(-23,71,1.4,'istirahat','navy',1),
  ...(hm?[]:[D(-31.6,13,-1.5,'periksa','biru',3),D(-9,60,0,'jalan','navy',2,[[-9.4,64],[-9.4,96]]),D(-11,8.4,0,'jalan','kuning',1,[[-11,10],[-11,58]]),D(-22,82.6,2,'tunjuk','biru',0),D(-1,102.6,3.1,'istirahat','navy',2),D(-5.4,102.8,3.1,'istirahat','navy',3),D(6.2,99,2.2,'jongkok','merah',1)])]);
 NSB.rb=NSR.slice(0,hm?2:4).map(([id,L,v])=>{const g=robotBuat(id);g.traverse(o=>o.userData.nc=true);NSB.H.add(g);g.position.set(L[0][0],.04,L[0][1]);return{g,L,v,i:1,tu:0}});
 NPCAT.ratih=nsW(-9.4,-2.4);const n=kNpc('ratih','Nakhoda Ratih','Nakhoda Sabit Perak',{shirt:0xe8edf2,pants:0x26313d,hair:0x1c1410,hat:0xc4202b,sleeve:0xe8edf2},{},nsJelajah);aTokoh(n);n.g.position.y=NSH+.02;n.g.rotation.y=SBP.ry+.6;n.g.visible=false;n.g.userData.nc=true}

/* ---------- tempat yang bisa dipakai di kapal ---------- */
function nsTempat(){const T=(di,a,b,r,name,verb,btn,talk,ada)=>{const[x,z]=nsW(a,b);NSB.BN.push({di,name,verb,btn,x,z,r,ada:ada||(()=>true),talk})},[c,d]=HSU.lift;
 T(1,NSD[0],NSD[1]-10.6,3.6,'Sampan Perak','Naik ','TURUN',nsPamit);T(1,c,d,5.6,'Lift Hanggar','Pakai ','TURUN',()=>nsLift(2));T(2,c,d,5.6,'Lift Geladak','Pakai ','NAIK',()=>nsLift(1));
 T(2,HSU.meja[0],HSU.meja[1],5.6,'Meja Jelajah','Buka ','BUKA',nsJelajah);
 HSU.buka.forEach(([p,q],i)=>T(2,HSU.x0+4,(p+q)/2,6,'Tirai Energi','Lihat ','LIHAT',()=>say('✨ Tirai Energi',['Dari sini terlihat <b>Bulan</b> dan <b>Kota Luna Raya</b> jauh di bawah. Tirai cahaya menahan udara di dalam hanggar, tetapi robot dan pesawat bisa menembusnya.<br><small>Di dunia nyata, ilmuwan memakai <b>jendela plasma</b> untuk menahan udara di lubang kecil. Untuk pintu sebesar ini, tirainya hanya ada di cerita.</small>','Pesawat Luna Raya keluar lewat bukaan ini. Di luar tidak ada udara, jadi pesawat tidak perlu sayap untuk melayang: yang mendorongnya hanya <b>mesin roket</b>.','Lihat tanah Bulan di bawah. Lubang-lubangnya adalah <b>kawah</b>, bekas tumbukan batu dari luar angkasa. Karena tidak ada angin dan hujan, bekasnya bertahan <b>jutaan tahun</b>.'][i],[{t:'Keren!',p:1}])));
 ajTempat(T);
 RKID.forEach((id,i)=>T(2,HSU.x1-19.5,HSU.bil[i],4.6,'Bilik '+(i+1)+' · '+RKS[id].n,'Lihat ','LIHAT',()=>say(`${RKS[id].ic} Bilik ${RKS[id].n}`,NSB.naik?`<b>${RKS[id].n}</b> sudah terkunci aman di biliknya dan sedang diisi tenaga. Tingginya sekitar <b>${Math.round(RKS[id].h)} meter</b>.`:`Bilik ini untuk <b>${RKS[id].n}</b>. Sekarang ia masih berjaga di <b>Hanggar RAKSA</b> di Luna Raya. Minta <b>Nakhoda Ratih</b> memanggilnya saat akan menjelajah.`,[{t:'Siap!',p:1}])))}

/* ---------- percakapan ---------- */
function nsAjak(){if(RIDE.on)rideOff();say('🚀 Sampan Perak · SP-07',`Kapal jemputan ke kapal induk <b>Sabit Perak</b>. Kamu akan terbang di atas kubah kota, lalu mendarat di <b>geladak</b>.<br>Dari geladak ada <b>lift</b> ke hanggar. Mau berangkat?`,[{t:'🚀 Berangkat!',p:1,f:nsNaik},{t:'Nanti dulu'}])}
function nsPamit(){say('🚀 Sampan Perak · SP-07',`Kembali ke <b>Luna Raya</b>?${NSB.naik?' Para RAKSA ikut pulang ke hanggar mereka di kota.':''}`,[{t:'🌙 Turun ke Luna Raya',p:1,f:nsTurun},{t:'Di sini dulu'}])}
function nsJelajah(){const T=NSB.tujuan;if(nsPerang())return say('Nakhoda Ratih · Nakhoda Sabit Perak','Kota sedang diserang <b>armada Nox</b>! Para RAKSA berjaga di bawah, dan turet kapal ini membantu dari atas. Kita bersiap menjelajah setelah kota aman.',[{t:'Siap, Nakhoda!',p:1}]);
 if(!NSB.naik)return say('Nakhoda Ratih · Nakhoda Sabit Perak','Selamat datang di <b>Sabit Perak</b>, Kesatria! Sebelum menjelajah ke luar angkasa, para <b>RAKSA</b> dari Luna Raya ikut naik ke kapal ini.<br>Mau kupanggil mereka sekarang?',[{t:'🤖 Panggil para RAKSA!',p:1,f:()=>nrNaik()},{t:'Lihat-lihat dulu'}]);
 say('Nakhoda Ratih · Nakhoda Sabit Perak',T.length?'Kelima RAKSA sudah di biliknya. Pilih tujuan kita!':'Kelima RAKSA sudah di biliknya dan kapal siap. Di <b>Pertempuran Galaksi</b>, kapal ini yang membawa mereka ke medan perang. Kamu bisa ikut lewat <b>Meja Rute</b> di Nusantara.',[...T.map((q,i)=>({t:`${q.ic||'✨'} ${q.n}`,p:!i,f:q.f})),{t:'Oke',p:!T.length}])}

/* ---------- film ---------- */
const NSF={on:null,t:0,kam:-1,akhir:0,tx:''},_nfo=new THREE.Vector3(),_nfs=new THREE.Vector3(),nfH=u=>u*u*(3-2*u),nfA=(a,b,t)=>nfH(Math.max(0,Math.min(1,(t-a)/(b-a))));
// titik waktu [t, nilai...]: lengkung halus lewat semua titik, berhenti mulus di titik yang diam
function nfKurva(K,t,o){const n=K.length;if(t<=K[0][0])return K[0].slice(1);if(t>=K[n-1][0])return K[n-1].slice(1);let i=0;while(t>K[i+1][0])i++;const A=K[i],B_=K[i+1],h=B_[0]-A[0],u=(t-A[0])/h,m=(j,k)=>{const p=K[j-1],q=K[j+1],r=K[j];if(!p||!q||p[k]===r[k]||q[k]===r[k])return 0;return(q[k]-p[k])/(q[0]-p[0])},r=o||[];for(let k=1;k<A.length;k++){const u2=u*u,u3=u2*u;r[k-1]=(2*u3-3*u2+1)*A[k]+(u3-2*u2+u)*h*m(i,k)+(-2*u3+3*u2)*B_[k]+(u3-u2)*h*m(i+1,k)}return r}
{const[X,Z]=nsW(...NSD),r=(a,b)=>{const[x,z]=nsW(a,b);return[x-BLC[0],z-BLC[1]]},[lx,lz]=[X-BLC[0],Z-BLC[1]],s1=r(-150,20),s2=r(-78,30),s3=r(-36,92);
// [t, u, y, w, arah hidung]
NSF.K={naik:[[0,NSP[0],DSU.h,NSP[1],Math.PI/2],[3.2,NSP[0],DSU.h,NSP[1],Math.PI/2],[6.2,NSP[0]-1,30,NSP[1]-5,2.3],[8.6,5,106,30,3.62],[11,-150,176,-84,4],[12.8,s1[0]-34,232,s1[1]-20,3.5],[14.4,s2[0],NSY+27,s2[1],2.1],[16.6,s3[0],NSY+10,s3[1],1.7],[18.6,lx,NSY,lz,SBP.ry],[20.4,lx,NSY,lz,SBP.ry]],
 turun:[[0,lx,NSY,lz,SBP.ry],[1.6,lx,NSY,lz,SBP.ry],[3.8,s3[0]+6,NSY+20,s3[1]+16,1.2],[6,-96,196,-120,.5],[8.4,30,92,58,.9],[10.6,NSP[0],22,NSP[1],Math.PI/2],[12.8,NSP[0],DSU.h,NSP[1],Math.PI/2],[14.2,NSP[0],DSU.h,NSP[1],Math.PI/2]]};}
const nfP=(u,y,w,o)=>o.set(BLC[0]+u,y,BLC[1]+w),nfD=(a,y,b,o)=>{const[x,z]=nsW(a,b);return o.set(x,NSY+y,z)},nfJ=(a,y,b,o)=>{const[x,z]=nsW(a,b);return o.set(x,NSH+y,z)};
const nfEkor=(o,s,j,h,k,sm=0)=>{const g=NSB.s.g,x=Math.sin(g.rotation.y+sm),z=Math.cos(g.rotation.y+sm);o.set(g.position.x-x*j,g.position.y+h,g.position.z-z*j);s.set(g.position.x+x*k,g.position.y+2,g.position.z+z*k)},nfS=(s,h=2.4)=>s.copy(NSB.s.g.position).setY(NSB.s.g.position.y+h);
const NFL={
 naik:{T:20.4,siap:true,shot:[
  [0,(t,o,s)=>{nfP(NSP[0]-16.4+t*.35,3.1,NSP[1]+9.6-t*.7,o);nfS(s,2.6)},50,'<b>Sampan Perak</b> siap. Pintu ditutup, pegangan yang kuat!'],
  [3.4,(t,o,s)=>{nfP(NSP[0]-19,1.9,NSP[1]+15,o);nfS(s,3)},56,'Mesin menyala. Kita lepas landas!'],
  [6.3,(t,o,s)=>nfEkor(o,s,30,10-(t-6.3)*.6,26,-.22),58,'Terbang di atas kubah <b>Kota Luna Raya</b>. Itu dia <b>Sabit Perak</b>!'],
  [12,(t,o,s)=>{const u=t-12;nfD(-128+u*12,-30+u*18,46+u*2,o);nfS(s,1.5)},50,'Panjang <b>Sabit Perak</b> 480 meter, hampir lima lapangan bola berjajar.'],
  [14.9,(t,o,s)=>{const u=t-14.9;nfD(-14.5+u*.3,2.3+u*.25,NSD[1]-21+u*.4,o);nfS(s,2.6)},56,'Mendarat di <b>geladak</b>. Pelan-pelan…']],
  gerak(t){nfSampan('naik',t,[[0,1],[.7,1],[2.6,0],[18.8,0],[20.2,1]],3,18.6)},akhir(){nsParkir('atas');nsTaruh(NSD[0],NSD[1]-12.4,1,SBP.ry+Math.PI,SBP.ry+.5);if(!RS.bl.sq2){RS.bl.sq2=1;rsave()}rtoast('🌙 Geladak Sabit Perak','Cari lift bergaris kuning untuk turun ke hanggar')}},
 turun:{T:14.2,shot:[
  [0,(t,o,s)=>{nfD(-13+t*.4,2.4,NSD[1]-19,o);nfS(s,2.8)},56,()=>NSB.naikTadi?'Kita pulang. Para RAKSA ikut turun ke hanggar kota.':'Sampai jumpa, Sabit Perak. Kita pulang!'],
  [4,(t,o,s)=>nfEkor(o,s,30,11,30,.2),58,'Luna Raya terlihat di bawah.'],
  [8.8,(t,o,s)=>{nfP(NSP[0]-20,2.6,NSP[1]+15,o);nfS(s,2.4)},54,'Mendarat di dermaga <b>Luna Raya</b>.']],
  mulai(){NSB.naikTadi=NSB.naik;nsBilik(false)},gerak(t){nfSampan('turun',t,[[0,1],[1.3,0],[13,0],[14.1,1]],1.5,12.8)},akhir(){nsParkir('bawah');const p=pl.position;p.set(BLC[0]+NSP[0]-11.4,DSU.h,BLC[1]+NSP[1]);vy=0;pl.rotation.y=-Math.PI/2;yaw=Math.PI/2;pitch=.26;pl.visible=true;nsSahabat()}},
 lift:{T:4.6,dalam:1,shot:[[0,(t,o,s)=>{const u=nfA(0,4.4,t);nfJ(-15.5+u*1.5,3.4+u*1.2,62+u*3,o);nfJ(-28+u*4,Math.max(3,NSB.lift.position.y+1.2),80,s)},64,()=>NSF.x.ke===2?'Selamat datang di <b>hanggar utama</b>!':'Naik ke <b>geladak</b>.']],
  gerak(t){const k=NSF.x.ke===2?1-nfA(.1,4.2,t):nfA(.1,4.2,t),y=.06+k*27.6;NSB.lift.position.y=y;const[x,z]=nsW(HSU.lift[0],HSU.lift[1]);pl.position.set(x,NSH+y,z);pl.visible=true;pl.rotation.y=SBP.ry+2.2;if(NSF.x.ke===2&&t>4&&!NSF.x.b){NSF.x.b=1;bunyi('tapak',{v:.6})}},
  akhir(){NSB.lift.position.y=.06;const k=NSF.x.ke;if(k===2){nsTaruh(HSU.lift[0],HSU.lift[1],2,SBP.ry+2.1,SBP.ry-1.0);if(!RS.bl.sq3){RS.bl.sq3=1;rsave();rtoast('🏗️ Hanggar Sabit Perak','Temui Nakhoda Ratih di Meja Jelajah')}}else nsTaruh(HSU.lift[0],HSU.lift[1],1,SBP.ry+Math.PI/2,SBP.ry-Math.PI/2)}}};
function nfSampan(k,t,P,t0,t1){const S=NSB.s,g=S.g,[u,y,w,r]=nfKurva(NSF.K[k],t),q=.1,B_=nfKurva(NSF.K[k],t+q),C=nfKurva(NSF.K[k],t-q),vx=(B_[0]-C[0])/2/q,vy_=(B_[1]-C[1])/2/q,vz=(B_[2]-C[2])/2/q,v=Math.hypot(vx,vz),dr=(B_[3]-C[3])/2/q;
 g.position.set(BLC[0]+u,y,BLC[1]+w);const maju=vx*Math.sin(r)+vz*Math.cos(r);g.rotation.set(Math.max(-.3,Math.min(.3,-vy_*.006*Math.min(1,v/20)))-Math.min(.0,0),r,Math.max(-.5,Math.min(.5,-dr*.5))*Math.min(1,v/14));
 const terbang=t>t0-.8&&t<t1+.2;S.atur({pintu:nfKurva(P,t)[0],arah:Math.max(0,Math.min(1,(maju-9)/26)),gas:terbang?Math.min(1,nfA(t0-.8,t0+.4,t)*(.55+Math.min(.45,v/70))*(1-.8*nfA(t1-.5,t1+.2,t))):0,kaki:1-nfA(t0+.8,t0+1.8,t)+nfA(t1-2.6,t1-1.5,t)});
 const p=pl.position;p.set(g.position.x,g.position.y,g.position.z);pl.visible=false;vy=0;
 // debu Bulan tersibak saat dekat tanah
 const dy=Math.min(y-DSU.h,Math.abs(y-NSY));if(terbang&&y<14&&y-DSU.h<9&&(NSF.db=(NSF.db||0)-NSF.dt)<=0){NSF.db=GFX.r?.16:.07;const a=Math.random()*6.283,c=Math.cos(a),s=Math.sin(a);kepul(g.position.x+c*6,.5,g.position.z+s*6,{vx:c*9,vz:s*9,vy:.6,s:2.4,s1:8,T:1.5,a:.34,c:.62,d:.7})}
 gemuruh(terbang?.32+Math.min(.3,v/200):0,1.3)}
function nsFilm(k,x={}){if(NSF.on||NSF.go||B)return;const F=NFL[k];closeDlg();if(PANEL)closePanel();if(typeof lepasTombol==='function')lepasTombol();NSF.go=1;gelapkan(()=>{NSF.go=0;NSF.on=F;NSF.k=k;NSF.t=0;NSF.kam=-1;NSF.akhir=0;NSF.x=x;NSF.db=0;SBP.diam=true;document.body.classList.add('flm');nfTeks('');try{F.mulai&&F.mulai(x);NSF.dt=0;F.gerak(0,0)}catch(e){console.error('film Sabit Perak',e);nfTutup()}},360)}
function nfTeks(t){if(NSF.tx===t)return;NSF.tx=t;FLP.classList.toggle('on',!!t);if(t)FLP.innerHTML=t}
function nfTutup(){const F=NSF.on;if(!F)return;nsSiapkan(true);NSF.on=null;gemuruh(0);nfTeks('');document.body.classList.remove('flm');cam.fov=60;cam.updateProjectionMatrix();pl.visible=true;try{F.akhir(NSF.x)}catch(e){console.error('film Sabit Perak',e)}const p=pl.position;camD=6;cam.position.set(p.x+Math.sin(yaw)*6,p.y+3.4,p.z+Math.cos(yaw)*6);nsPeriksa(true);psCatat();window.__mpSend&&window.__mpSend(true)}
function nfLewati(){if(!NSF.on||NSF.akhir)return;NSF.akhir=1;SFX.click();gelapkan(nfTutup,300)}
{const f=flLewati;flLewati=function(){if(NSF.on)return nfLewati();f()}}
addEventListener('keydown',e=>{if(!NSF.on||dlgOpen)return;if((e.code==='Escape'||e.code==='Enter')&&!e.repeat)nfLewati();e.preventDefault();e.stopImmediatePropagation()},true);
function nfTick(dt){const F=NSF.on;if(!F)return;NSF.dt=dt;if(!NSF.akhir)NSF.t+=dt;F.gerak(NSF.t,dt);if(NSB.siap<2)nsSiapkan();if(NSF.t>=F.T&&!NSF.akhir){NSF.akhir=1;F.T>6&&F.siap&&NSB.siap===2&&!F.gelap?nfTutup():gelapkan(nfTutup,300)}}
function nfKamera(){const F=NSF.on;if(!F)return;const t=Math.min(NSF.t,F.T);let i=F.shot.length-1;while(i&&F.shot[i][0]>t)i--;const[,f,v,x]=F.shot[i];if(NSF.kam!==i){NSF.kam=i;nfTeks(typeof x==='function'?x():x)}f(t,_nfo,_nfs);cam.up.set(0,1,0);cam.position.copy(_nfo);cam.lookAt(_nfs);const l=innerWidth/innerHeight<1?v+16:v;if(cam.fov!==l){cam.fov=l;cam.updateProjectionMatrix()}cam.updateMatrixWorld()}
const nsNaik=()=>{if(NSB.di||NSB.sat!=='bawah')return;nsBilik(false);bunyi('nyala',{v:.6});nsFilm('naik')},nsTurun=()=>{if(NSB.di!==1)return;bunyi('nyala',{v:.6});nsFilm('turun')},nsLift=k=>{if(NSB.di===k||NSF.on)return;bunyi('lift',{v:.8});nsFilm('lift',{ke:k})};

/* ---------- detak ---------- */
const nsDalam=()=>NSF.on?typeof NSF.on.dalam==='function'?NSF.on.dalam(NSF.t):!!NSF.on.dalam:NSB.di===2,nsAtas=()=>NSB.di>0||!!NSF.on;
function nsPeriksa(){const p=pl.position,v=BLN.siap&&diBln(p)&&!BLJ.on&&!MDN.on&&NSB.siap>1&&!NSF.on?nsLv(p.x,p.y,p.z):0;if(v!==NSB.di&&!NSF.on){const l=NSB.di;NSB.di=v;if(!v&&l){nsBilik(false);nsParkir('bawah')}if(v&&NSB.sat!=='atas')nsParkir('atas');NSB.zt=0}window.__spDalam=nsDalam()||NSB.di===3;SBP.diam=nsAtas();nsBumi(SBP.diam)}
// dari ketinggian kapal, tanah Bumi dan Pulau Langit bisa terlihat di balik tepi Bulan: disembunyikan selama di kapal
function nsBumi(ada){const L=NSB.bm;if(!ada){if(L){L.forEach(o=>o.visible=true);NSB.bm=null}return}if(L){L.forEach(o=>{if(o.visible)o.visible=false});return}NSB.bm=scene.children.filter(o=>{if(!o.visible||o===BLN.G||o===pl||o.isLight)return false;if(o.isMesh){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();return g.boundingSphere.radius>200}return o.isGroup&&o.children.length>150});NSB.bm.forEach(o=>o.visible=false)}
function nsTick(dt,t){if(!NSB.pd||!BLN.siap)return;const p=pl.position;nfTick(dt);nsPeriksa();if(NSF.on)LUMI.visible=false;const di=diBln(p)&&!BLJ.on&&!MDN.on&&!EB.on;NSB.s.g.visible=di&&NSB.s.g.visible!==null&&(NSB.di>0||!!NSF.on||NSB.pd.visible)&&!(nsDalam()&&!NSF.on);if(!di){if(NSB.H)NSB.H.visible=false;if(NSB.D)NSB.D.visible=false;return}
 const T=t/1000,dl=nsDalam(),at=nsAtas();if(NSB.s.g.visible)NSB.s.tick(T);if(NSB.pd.visible){NSB.holo.visible=Math.hypot(p.x-NSB.pd.position.x,p.z-NSB.pd.position.z)<(GFX.r?60:110);NSB.holo.rotation.y=T*.35;NSB.holo.position.y=3.1+Math.sin(T*1.3)*.08}
 if(NSB.D)NSB.D.visible=at&&!dl;if(!NSB.dk)SBP.K.g.traverse(m=>{if(m.isMesh&&m.material===klDekM())NSB.dk=m});if(NSB.dk){const b=at&&!GFX.r;if(NSB.dk.receiveShadow!==b){NSB.dk.receiveShadow=b;SBP.K.jet.children.forEach(o=>o.castShadow=b)}}// bayangan pemain dan sampan jatuh di geladak
if(!at&&NSB.H){NSB.H.visible=false;if(KN.ratih)KN.ratih.g.visible=false}
 if(!NSB.siap&&Math.hypot(p.x-NSB.pd.position.x,p.z-NSB.pd.position.z)<16&&!NSF.on&&SBP.K)NSB.siap=1;if(NSB.siap===1&&!NSF.on&&!SRG.on)nsSiapkan();
 if(!RS.bl.sq&&RS.bl.sp&&playing&&!dlgOpen&&!B&&!at&&!nsPerang()&&(NSB.kt=(NSB.kt||0)+dt)>14){RS.bl.sq=1;rsave();rtoast('🚀 Sampan Perak siap berangkat','Naik ke Sabit Perak dari dermaga di samping Pelabuhan Luna')}
 if(at&&!dl&&NSB.awakD){const[a,b]=nsL(cam.position.x,cam.position.z);NSB.awakD.tick(dt,t,a,b,GFX.r?46:130)}
 if(!at)return;SBP.g.visible=!dl;if(!NSB.H||NSB.siap<2){return}NSB.H.visible=dl;KN.ratih.g.visible=dl;
 // penyerang datang: RAKSA pulang membantu kota
 if(NSB.naik&&nsPerang()&&!NSF.on){nsBilik(false);rtoast('🚨 Nox menyerang!','Para RAKSA turun membantu menjaga kota')}
 if(dl){const[a,b]=nsL(p.x,p.z);NSB.awak.tick(dt,t,a,b,GFX.r?46:110);const z=44+34*Math.sin(T*.11);NSB.derek.position.z=z;NSB.kait.position.set(-10+9*Math.sin(T*.19+1),HSU.h-4,z);
  NSB.rb.forEach(q=>{const[x,w]=q.L[q.i],g=q.g,ex=x-g.position.x,ez=w-g.position.z,e=Math.hypot(ex,ez),dk=Math.hypot(a-g.position.x,b-g.position.z)<1.8;if(q.tu>0||dk){q.tu-=dt;return}if(e<.3){q.i=1-q.i;q.tu=2+Math.random()*3;return}const l=Math.min(e,q.v*dt);g.position.x+=ex/e*l;g.position.z+=ez/e*l;g.rotation.y+=beda(Math.atan2(ex,ez),g.rotation.y)*Math.min(1,dt*4)});
  NSB.sg+=((nsPerang()?1:0)-NSB.sg)*Math.min(1,dt*2);HSV.sg.value=NSB.sg;const S=HSV.st.value;for(let i=0;i<5;i++)S[i].set(HSU.rx,HSU.bil[i],6.4,NSB.naik||NSF.on&&NSF.on.isi?1:0);NSJ.forEach((q,i)=>S[5+i].set(q[0],q[1],5.6,.8));S[7].set(-9.4,-2.4,.6,.8);S[8].set(a,b,.62,NSF.on?0:.85)}
 // terjepit di dalam benda: digeser ke titik bebas
 if(!NSF.on&&NSB.di&&!NSB.cek--){NSB.cek=20;if(nsPadat(p.x,p.z,p.y,NSB.di)){if(++NSB.jepit>1){NSB.jepit=0;const[a,b]=nsL(p.x,p.z),q=NSB.di===3?nsBebas(Math.max(-6.5,Math.min(6.5,a)),Math.max(-92,Math.min(-76,b)),3):nsBebas(Math.max(-40,Math.min(40,a)),Math.max(-11,Math.min(220,b)),NSB.di),[x,z]=nsW(...q);p.x=x;p.z=z;p.y=Math.max(p.y,nsLantai(NSB.di))}}else NSB.jepit=0}}
{const f=bulanBangun;bulanBangun=function(){const b=!BLN.siap;f();if(b)try{nsDermaga()}catch(e){console.error('Dermaga Sampan',e)}}}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);try{nsTick(Math.min(dt,.05),t)}catch(e){if(!NSB.er){NSB.er=1;console.error('Naik Sabit Perak',e)}}}}
// dari kapal seluruh kota terlihat, jadi bagian kota yang jauh ikut digambar
{const f=benuaTick;benuaTick=function(dt,t,p){f(dt,t,p);if(!nsAtas()||!BLN.siap||GFX.r&&!NSF.on)return;const c=cam.position;for(const a of BLN.area)if(!a.g.visible&&Math.hypot(a.x-BLC[0],a.z-BLC[1])<330)a.g.visible=true}}
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);if(!nsAtas()||!BLN.siap||!diBln(p)){if(NSB.lg){NSB.lg=0}return}NSB.lg=1;const dl=nsDalam();scene.fog.near=GFX.r?420:480;scene.fog.far=GFX.r?760:800;
 if(playing&&!B){sun.position.y+=p.y;sun.target.position.set(p.x,p.y,p.z);sun.target.updateMatrixWorld()}
 if(!dl)hemi.intensity=.6;
 if(NSB.di===3){hemi.intensity=.95;hemi.groundColor.setHex(0x59616e);sun.intensity=.35}
 if(dl){hemi.intensity=.78;hemi.groundColor.setHex(0x5a6472);sun.intensity=.5;sun.position.set(p.x-24*NSC,p.y+70,p.z+24*NSS)}
 nfKamera();if(dl&&NSB.H)NSB.H.worldToLocal(HSV.cL.value.copy(cam.position))}}
{const f=rpgBusyF;rpgBusyF=function(){return f()||!!NSF.on||!!NSF.go}}
{const f=psCatat;psCatat=function(){if(NSF.on||NSF.go)return;f()}}
{const f=pilihMusik;pilihMusik=p=>NSF.on&&NSF.on.T>6?'luncur':f(p)}
{const f=rpgNearF;rpgNearF=function(p){if(NSF.on||NSF.go){near=null;return}if(!NSB.di){f(p);if(near&&near===KN.ratih)near=null;return}
 const n=near===KN.ratih&&NSB.di===2?near:null;near=n;if(n||ACT||B)return;let d=99;for(const o of NSB.BN){if(o.di!==NSB.di||!o.ada())continue;const e=Math.hypot(o.x-p.x,o.z-p.z);if(e<o.r&&e<d){d=e;near=o}}}}
// naga dan robot tunggangan tidak dipakai di kapal
{const f=rideOn;rideOn=function(){if(NSB.di)return toast('Tidak bisa di sini','Tunggangan menunggu di Bulan. Di kapal, kita berjalan kaki');f()}}

// peliharaan dihitung seolah lantai kapal adalah tanah: ketinggiannya dikurangi dulu, dihitung, lalu dikembalikan
const _nsk=new THREE.Vector3();
{const f=catUpdate;catUpdate=function(dt,t,p){const g=CAT.g,L=NSB.di&&!NSF.on?nsLantai(NSB.di):0,T=NSB.ky||0;NSB.ky=L;if(!L&&!T)return f(dt,t,p);g.position.y=L?Math.max(0,g.position.y-(T||L)):0;NSB.kc=L;try{f(dt,t,L?_nsk.set(p.x,p.y-L,p.z):p)}finally{NSB.kc=0}g.position.y+=L}}

/* ---------- nama tempat dan peta kecil ---------- */
{const[a,b]=nsW(0,100),z=P2(a,b);NSB.Z=['Geladak Sabit Perak','Landasan kapal induk Luna Raya',z[0],z[1],-1];ZONES.unshift(NSB.Z);const q=P2(BLC[0]+NSP[0],BLC[1]+NSP[1]);ZONES.unshift(['Dermaga Sampan Perak','Kapal jemputan ke Sabit Perak',q[0],q[1],17/S])}
{const f=zoneCheck;zoneCheck=function(){const v=NSB.di;NSB.Z[4]=v?400/S:-1;if(v){NSB.Z[0]=v===1?'Geladak Sabit Perak':v===3?'Anjungan Sabit Perak':'Hanggar Sabit Perak';NSB.Z[1]=v===1?'Landasan kapal induk Luna Raya':v===3?'Ruang kemudi kapal induk':'Rumah para RAKSA saat menjelajah';if(NSB.zl!==v){NSB.zl=v;zone=null}}else NSB.zl=0;f()}}
{const f=benuaMM;benuaMM=function(){const r=f();if(!BLN.siap||!diBln(pl.position))return r;const X=x=>mx(P2(x,0)[0]),Y=z=>my(P2(0,z)[1]);if(!NSB.di){if(NSB.pd)dot(NSB.pd.position.x,NSB.pd.position.z,'#e8edf2',5,'#c4202b');return r}
 mg.fillStyle='#070a14';mg.fillRect(0,0,328,258);const G=(L,c,w)=>{mg.beginPath();L.forEach(([a,b],i)=>{const[x,z]=nsW(a,b);i?mg.lineTo(X(x),Y(z)):mg.moveTo(X(x),Y(z))});mg.closePath();if(c){mg.fillStyle=c;mg.fill()}if(w){mg.strokeStyle=w;mg.lineWidth=2;mg.stroke()}},K=(a,b,w,l,c,s)=>G([[a-w,b-l],[a+w,b-l],[a+w,b+l],[a-w,b+l]],c,s);
 if(NSB.di===3){G([[-8,-95],[8,-95],[8,-73],[-8,-73]],'#4a5561','#eef2f5');K(0,-73.4,7,.5,'#6fd8ff');K(0,-80.2,1,1,'#c4202b')}else if(NSB.di===1){const L=[];for(let b=-200;b<=232;b+=18)L.push([nsLebar(b)+9,b]);G([...L,...L.map(([a,b])=>[-a,b]).reverse()],'#c9d1d8');const D=[];for(let b=-12;b<=222;b+=18)D.push([nsLebar(b),b]);G([...D,...D.map(([a,b])=>[-a,b]).reverse()],'#434d58');K(0,104,.5,112,'#e2a21d');K(0,-92,16,20,'#eef2f5')}
 else{G([[HSU.x0,HSU.z0],[HSU.x1,HSU.z0],[HSU.x1,HSU.z1],[HSU.x0,HSU.z1]],'#4a5561','#c9d1d8');HSU.buka.forEach(([p,q])=>K(HSU.x0,(p+q)/2,1,(q-p)/2,'#4fb4ff'));HSU.bil.forEach((b,i)=>K(HSU.rx+4,b,8,9,NSB.naik?['#3ff5dd','#ffe14a','#ffb347','#5ab4ff','#ffd86b'][i]:'#2f3842','#8f9ba7'))}
 NSB.BN.forEach(o=>{if(o.di===NSB.di&&!/^Bilik|^Tirai/.test(o.name))dot(o.x,o.z,/Lift/.test(o.name)?'#e2a21d':/Meja/.test(o.name)?'#5bffd0':'#f4f7fa',5,'#15181c')});return r}}

/* ---------- halaman dimuat ulang ---------- */
if(BLN.siap){try{nsDermaga()}catch(e){console.error('Dermaga Sampan',e)}}
function nsPulihkan(){let s;try{s=JSON.parse(localStorage.getItem(PSK))}catch(e){}if(!s||s.a!==psNama()||![s.x,s.y,s.z,s.r,s.w].every(Number.isFinite)||!BLN.siap||!NSB.pd)return;const v=nsLv(s.x,s.y+.3,s.z);if(!v)return;nsSiapkan(true);const[a,b]=nsL(s.x,s.z);nsTaruh(a,b,v,s.r,s.w);nsParkir('atas');nsPeriksa()}
// nsPulihkan() dipanggil di akhir hz_zzzzzzz_g_kemudi_sabit.js, setelah bagian anjungan siap
window.__nsb={nsLantaiT:nsLantai,NSB,NSF,NFL,NSQ,nsW,nsL,nsLv,nsNaik,nsTurun,nsLift,nsSiapkan,nsTaruh,nsPadat,nsPijak,nsBilik,nsParkir,nfTutup,nfLewati,nsFilm,nsPeriksa};
