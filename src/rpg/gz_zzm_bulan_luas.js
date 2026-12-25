/* =====================================================================
   DATARAN CANDRA v2.95 — tanah luas Bulan di timur Luna Raya, menyambung langsung tanpa layar muat.
   Bulan jadi sekitar 7 kali lebih luas (± 1,6 km persegi). Kota, tempat berburu, dan hanggar tidak berubah.
     u, w      : koordinat dari pusat kota (BLC), sama dengan x, z di gz_zzm_bulan.js
     LUE       : elips tanah baru (pusat u, w dan setengah lebar)
     LUS       : tempat-tempat [u, w, jari-jari rata, tinggi]; LUK urutan penemuan (bit simpanan RS.bl.j, hanya tambah di AKHIR)
     luH(u,w)  : tinggi tanah, dibaca dari kisi yang sama dengan yang digambar, jadi kaki tidak pernah terbenam
     lantai bertingkat (jembatan batu, atap gua) ada di luAtas()
   Tanah baru tidak pernah lebih rendah dari y = 0. Batu penghalang disimpan di petak LUP, bukan di `circ`, supaya hit() tetap ringan.
   Cerita, warga, dan papan: h_zzzz_bulan_luas.js. Mobil bulan, kepingan, balapan, dan langit: hz_zzzzzzz_c_bulan_luas.js.
   ===================================================================== */
const LUE=[1060,-200,860,440],LUG=HEMAT?10:6,LUX0=-460,LUZ0=-850,LUNX=Math.ceil(2580/LUG),LUNZ=Math.ceil(1300/LUG);
const luS=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
const luPalung=w=>960+46*Math.sin(w*.0125)+18*Math.sin(w*.034+1),LUJ=[luPalung(-150),-150];// tengah palung, tengah jembatan batu
const LUS={pos:[322,-40,44,0],seimbang:[470,122,30,11],purnama:[640,-350,0,0],tenang:[720,60,118,9],palung:[LUJ[0],LUJ[1],62,15],bangkai:[1120,-545,46,17],gua:[1260,70,0,15],teleskop:[1260,-390,74,15],puncak:[1560,-330,0,14],es:[1640,90,0,13],fajar:[1806,-130,46,14]};
const LUK=['seimbang','purnama','tenang','palung','bangkai','gua','teleskop','puncak','es','fajar'];
const LUGA=[1172,116],LUGB=[1348,24],LUGL=Math.hypot(LUGB[0]-LUGA[0],LUGB[1]-LUGA[1]),LUGN=[(LUGB[0]-LUGA[0])/LUGL,(LUGB[1]-LUGA[1])/LUGL];// gua lava: mulut barat, mulut timur
const luGua=(u,w)=>{const a=u-LUGA[0],b=w-LUGA[1];return[a*LUGN[0]+b*LUGN[1],-a*LUGN[1]+b*LUGN[0]]};// [sepanjang gua, ke samping]
const LUATAP=[[0,.42],[.58,1]];// bagian gua yang beratap; di antaranya lubang langit
// jalur berlampu dari tempat ke tempat
const LUJL=[['pos','seimbang'],['pos','purnama'],['seimbang','tenang'],['purnama','palung'],['tenang','palung'],['palung','gua'],['palung','teleskop'],['purnama','bangkai'],['bangkai','teleskop'],['gua','es'],['teleskop','puncak'],['puncak','fajar'],['es','fajar']].map(([a,b])=>[LUS[a][0],LUS[a][1],LUS[b][0],LUS[b][1]]);
// Balap Kawah: gerbang dari Pos Jelajah sampai Kubah Fajar, lewat jembatan batu
const LUR=[[424,24],[540,74],[640,-6],[746,-74],[850,-128],[LUJ[0],LUJ[1]],[1040,-172],[1134,-72],[1244,-46],[1370,-70],[1500,-48],[1640,-62],[1768,-118]],LURR=[[352,-22],...LUR].slice(0,-1).map((p,i)=>[...p,...LUR[i]]);
const luJalan=(u,w)=>{let m=1e9;for(const[a,b,c,d]of[...LUJL,...LURR]){const X=c-a,Z=d-b,k=Math.max(0,Math.min(1,((u-a)*X+(w-b)*Z)/(X*X+Z*Z)));m=Math.min(m,Math.hypot(a+X*k-u,b+Z*k-w))}return m};
// jarak (kira-kira meter) ke tepi daratan: negatif = di dalam
const luElips=(x,z,a,b)=>{const p=x/a,q=z/b,n=Math.pow(p**4+q**4,.25);if(n<1e-3)return -Math.min(a,b);const g=Math.hypot(p**3/a,q**3/b)/n**3;return(n-1)/g};
const luTepi=(u,w)=>Math.min(luElips(u,w,270,222),luElips(u-LUE[0],w-LUE[1],LUE[2],LUE[3])),luTimur=(u,w)=>u>190&&luElips(u-LUE[0],w-LUE[1],LUE[2],LUE[3])<-3;

/* ---------- tinggi tanah ---------- */
function luKawah(h,d,R_,dasar,bibir){const q=d/R_;if(q>1.5)return h;const t=q<1?dasar+(h+bibir-dasar)*luS(.52,.97,q):h+bibir*(1-luS(1,1.5,q));return t}
function luDasar(u,w){const k=luS(372,540,u);if(k<=0)return 0;const s=Math.sin;let h=k*(14+4.5*s(u*.013+1.2*s(w*.009))+2.6*s(w*.017-u*.006)+1.4*s((u+w)*.034)+7*luS(-400,-560,w));
 for(const n in LUS){const[a,b,r,L]=LUS[n];if(!r)continue;const d=Math.hypot(u-a,w-b);if(d<r*1.7)h+=(L-h)*(1-luS(r,r*1.7,d))}
 {const[s_,t]=luGua(u,w),d=Math.hypot(Math.max(0,-s_,s_-LUGL),t);if(d<120)h+=(15-h)*(1-luS(52,120,d))}
 {const[a,b]=LUS.purnama,d=Math.hypot(u-a,w-b),R_=112+5*Math.sin(3*Math.atan2(u-a,w-b)+1);h=luKawah(h,d,R_,2,11);if(d<34)h+=17*(1-luS(4,32,d))}
 {const[a,b]=LUS.es;h=luKawah(h,Math.hypot(u-a,w-b),80,1.4,8)}
 {const[a,b]=LUS.teleskop,d=Math.hypot(u-a,w-b);if(d<60)h=2+14*(d/60)**2;else if(d<76)h=Math.max(h,16-(d-60)/16)}
 {const[a,b]=LUS.puncak,d=Math.hypot(u-a,w-b),t=Math.atan2(u-a,w-b);if(d<190)h+=60*(1-luS(11,172*(1+.13*Math.sin(5*t+.6)*luS(20,70,d)),d))}
 {const q=luS(-625,-560,w)*(1-luS(165,232,w)),d=Math.abs(u-luPalung(w));if(d<36&&q>0)h+=(2.2+.6*s(w*.05)-h)*(1-luS(10,35,d))*q}
 {const[a,t]=luGua(u,w);if(Math.abs(t)<14&&a>-52&&a<LUGL+52){const q=luS(-50,-6,a)*(1-luS(LUGL+6,LUGL+50,a));h+=(2.6-h)*(1-luS(7.6,12.6,Math.abs(t)))*q}}
 return h}
let LUH=null;const LUKK=[];// kisi tinggi; kawah kecil [u,w,r]
const luAman=(u,w,r)=>{for(const n in LUS){const[a,b,q]=LUS[n];if(Math.hypot(u-a,w-b)<({purnama:150,es:110,puncak:185}[n]||q+10)+r)return false}if(Math.abs(u-luPalung(w))<40+r)return false;const[s,t]=luGua(u,w);return!(Math.abs(t)<24+r&&s>-70-r&&s<LUGL+70+r)};
{const r=ACAK(5150);for(let k=0;k<4000&&LUKK.length<58;k++){const u=400+r()*1510,w=-630+r()*860,s=11+Math.pow(r(),2)*27;if(luTepi(u,w)>-s-14||!luAman(u,w,s*1.2)||LUKK.some(q=>Math.hypot(q[0]-u,q[1]-w)<(q[2]+s)*1.25))continue;LUKK.push([u,w,s])}}
function luKisi(){if(LUH)return LUH;const N=LUNX+1,M=LUNZ+1,H=new Float32Array(N*M),s=Math.sin;
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const u=LUX0+i*LUG,w=LUZ0+j*LUG,e=luTepi(u,w);let h=e<150?luDasar(u,w):0;if(e>0)h+=luS(3,82,e)*(27+17*(s(u*.041+w*.02)*s(w*.047-u*.013+2)+.5*s(u*.11+w*.07)*s(w*.12+1))+10*s(u*.09)*s(w*.08))-luS(125,215,e)*70;H[j*N+i]=h}
 for(const[u,w,r]of LUKK){const a=Math.ceil((u-r*1.6-LUX0)/LUG),b=Math.floor((u+r*1.6-LUX0)/LUG),c=Math.ceil((w-r*1.6-LUZ0)/LUG),d=Math.floor((w+r*1.6-LUZ0)/LUG);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){const q=Math.hypot(LUX0+i*LUG-u,LUZ0+j*LUG-w)/r,k=j*N+i;H[k]=Math.max(.6,H[k]-r*.2*(1-luS(.35,.95,q))+r*.085*Math.exp(-(((q-1.02)/.22)**2)))}}
 return LUH=H}
// tinggi tepat di atas segitiga yang digambar (diagonal dari kiri-bawah ke kanan-atas kisi)
function luH(u,w){const H=luKisi(),N=LUNX+1,x=(u-LUX0)/LUG,z=(w-LUZ0)/LUG,i=Math.floor(x),j=Math.floor(z);if(i<0||j<0||i>=LUNX||j>=LUNZ)return 0;const a=x-i,b=z-j,k=j*N+i,p=H[k],q=H[k+1],r=H[k+N],s=H[k+N+1];return a+b<1?p+(q-p)*a+(r-p)*b:s+(r-s)*(1-a)+(q-s)*(1-b)}
// lantai kedua: jembatan batu di atas palung dan atap gua
const luAtapY=t=>1+16*Math.sqrt(Math.max(0,1-(t/15.5)**2));
function luAtas(u,w,y){const a=u-LUJ[0],b=w-LUJ[1];if(Math.abs(a)<40&&Math.abs(b)<7.2){const h=15.1+2.6*(1-(a/40)**2);if(y>h-2.6)return h}
 const[s,t]=luGua(u,w);if(y>11&&Math.abs(t)<14.4&&s>0&&s<LUGL&&LUATAP.some(([p,q])=>s>p*LUGL&&s<q*LUGL))return luAtapY(t);return 0}
const luY=(u,w,y=0)=>Math.max(luH(u,w),luAtas(u,w,y));
const luDi=(x,z)=>x>BLC[0]+190&&x<BLC[0]+LUE[0]+LUE[2]&&z>BLC[1]+LUE[1]-LUE[3]&&z<BLC[1]+LUE[1]+LUE[3];

/* ---------- batu penghalang ---------- */
const LUB=[],LUP=new Map();
{const r=ACAK(8811),taruh=(u,w,s,x)=>{LUB.push([u,w,s,r()*6.28,r()]);if(s<.95)return;const R_=s*.94+PR,a=Math.floor((u-R_)/8),b=Math.floor((u+R_)/8),c=Math.floor((w-R_)/8),d=Math.floor((w+R_)/8);for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){const k=i*1000+j;(LUP.get(k)||LUP.set(k,[]).get(k)).push([u,w,R_*R_])}};
 for(let k=0;k<9000&&LUB.length<(HEMAT?300:520);k++){const u=300+r()*1610,w=-635+r()*868,s=.6+Math.pow(r(),3)*5.2;if(luTepi(u,w)>-s-5||!luAman(u,w,s)||luJalan(u,w)<s+8||luElips(u,w,270,222)<4)continue;if(LUB.some(q=>Math.hypot(q[0]-u,q[1]-w)<q[2]+s+2.6))continue;taruh(u,w,s)}
 // pecahan batu di bibir kawah raksasa
 for(let i=0;i<34;i++){const a=i/34*6.283+r()*.1,d=118+r()*22,u=LUS.purnama[0]+Math.sin(a)*d,w=LUS.purnama[1]+Math.cos(a)*d,s=1+r()*2.6;if(luJalan(u,w)>s+9)taruh(u,w,s)}}
const luBatu=(u,w)=>{const L=LUP.get(Math.floor(u/8)*1000+Math.floor(w/8));if(L)for(const q of L)if((u-q[0])**2+(w-q[1])**2<q[2])return true;return false};
{const f=langitDarat;langitDarat=(x,z)=>{if(luDi(x,z)){const u=x-BLC[0],w=z-BLC[1];if(luTimur(u,w))return!luBatu(u,w)}return f(x,z)}}
{const f=groundAt;groundAt=function(x,z,y){const h=f(x,z,y);if(h>0||!luDi(x,z)||!BLN.siap)return h;return luY(x-BLC[0],z-BLC[1],y??0)}}
// dinding dalam gua: hanya menahan orang yang ada di dalam, bukan yang berjalan di atapnya
{const a=Math.atan2(LUGN[0],LUGN[1]);LUATAP.forEach(([p,q])=>[-1,1].forEach(s=>{const m=(p+q)/2*LUGL,x=LUGA[0]+LUGN[0]*m-LUGN[1]*s*9.4,z=LUGA[1]+LUGN[1]*m+LUGN[0]*s*9.4;obb.push([...blB(x,z),.7,(q-p)/2*LUGL,a,-5,11])}))}

/* ---------- gambar tanah (dipanggil bulanBangun, menggantikan tanah lama) ---------- */
function luTanah(G){const H=luKisi(),N=LUNX+1,s=Math.sin,B_=HEMAT?32:36,[pu,pw]=LUS.purnama,[tu,tw]=LUS.tenang,[eu,ew]=LUS.es;
 const warna=(u,w,h,e)=>{const n=s(u*.041+w*.02)*s(w*.047-u*.013+2)+.5*s(u*.11+w*.07)*s(w*.12+1);let v=.78+.12*n+(e>0?.1*luS(0,80,e):0),b=1.05;
  const dt=Math.hypot(u-tu,w-tw);if(dt<190)v*=1-.36*(1-luS(105+14*s(5*Math.atan2(u-tu,w-tw)),180,dt));// laut lava yang gelap
  const dp=Math.hypot(u-pu,w-pw);if(dp>70&&dp<330){const a=Math.atan2(u-pu,w-pw),k=Math.pow(Math.max(0,s(a*7+1.3*s(a*3))),5);v+=.2*k*(1-luS(110,320,dp))}// sinar kawah muda
  if(dp<62)v*=.86;const de=Math.hypot(u-eu,w-ew);if(de<70){const k=1-luS(38,70,de);v=v*(1-k*.4)+.34*k;b=1.05+.2*k}
  if(Math.abs(u-luPalung(w))<34&&h<11)v*=.8;return[v*.96,v*.96,Math.min(1,v*b)].map(q=>Math.max(.12,Math.min(1,q)))};
 for(let J=0;J<LUNZ;J+=B_)for(let I=0;I<LUNX;I+=B_){const nx=Math.min(B_,LUNX-I),nz=Math.min(B_,LUNZ-J),P=[],C=[],U=[],K=[],Q=[];let ada=false;
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const a=I+i,b=J+j,k=b*N+a,u=LUX0+a*LUG,w=LUZ0+b*LUG,h=H[k],e=luTepi(u,w);if(e<205)ada=true;P.push(BLC[0]+u,h-.02,BLC[1]+w);U.push(u/17,w/17);C.push(...warna(u,w,h,e));
   const L=H[b*N+Math.max(0,a-1)],R_=H[b*N+Math.min(LUNX,a+1)],D=H[Math.max(0,b-1)*N+a],F=H[Math.min(LUNZ,b+1)*N+a],l=Math.hypot((L-R_)/(2*LUG),1,(D-F)/(2*LUG));Q.push((L-R_)/(2*LUG)/l,1/l,(D-F)/(2*LUG)/l)}
  if(!ada)continue;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;K.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Q,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(K);const m=new THREE.Mesh(g,tataM.debu);m.receiveShadow=true;m.userData.nc=true;G.add(m);
  if(I*LUG+LUX0>150)LUD.push({g:m,x:BLC[0]+LUX0+(I+nx/2)*LUG,z:BLC[1]+LUZ0+(J+nz/2)*LUG})}}
const LUD=[];// petak tanah timur, disembunyikan bila jauh di balik kabut

/* ---------- isi tanah baru ---------- */
tataM.luKr=new THREE.MeshPhongMaterial({vertexColors:true,emissive:0x30384a,specular:0xffffff,shininess:120,flatShading:true});// kristal berpendar
const LUO={};// pegangan benda yang bergerak
function luBangun(){const G=BLN.G,r=ACAK(616),OCT=new THREE.OctahedronGeometry(1,0).toNonIndexed(),
 petak=(u,w,ry=0)=>susunA(...blB(u,w),ry),
 pasang=(K,u,w,y,d,by=true)=>{const g=K.jadi(by);g.position.y=y;G.add(g);g.traverse(o=>{o.userData.nc=true});BLN.area.push({g,x:BLC[0]+u,z:BLC[1]+w,d});return g},
 batu=(K,x,y,z,a,b,c,k,ry=0,rz=0,w=0xe4e4ec)=>K.geo('debu',batuG(k%3).toNonIndexed(),w,x,y,z,a,b,c,0,ry,rz),
 kristal=(K,x,y,z,s,c,n=5,k='luKr')=>{for(let i=0;i<n;i++){const a=i*2.4+x,d=i?.55*s:0,h=s*(i?.9+.5*Math.sin(i*3+z):1.9);K.geo(k,OCT,c,x+Math.sin(a)*d,y+h*.55,z+Math.cos(a)*d,s*.26,h,s*.26,Math.cos(a)*(i?.35:0),0,-Math.sin(a)*(i?.35:0))}};
 /* batu tersebar: satu gambar per bentuk per seperempat wilayah */
 {const d=new THREE.Object3D(),mt_=BATU({sk:.55,ku:.5,tb:.03});for(let q=0;q<5;q++)for(let k=0;k<3;k++){const L=LUB.filter((b,i)=>i%3===k&&Math.min(4,Math.floor((b[0]-300)/325))===q);if(!L.length)continue;const m=new THREE.InstancedMesh(batuG(k),mt_,L.length);let mu=0,mw=0;L.forEach(([u,w,s,a,t],i)=>{mu+=u;mw+=w;d.position.set(BLC[0]+u,luH(u,w)+s*.2,BLC[1]+w);d.rotation.set(t*.5,a,t*.4);d.scale.set(s,s*(.7+t*.6),s);d.updateMatrix();m.setMatrixAt(i,d.matrix)});m.castShadow=true;m.frustumCulled=false;m.userData.nc=true;G.add(m);BLN.area.push({g:m,x:BLC[0]+mu/L.length,z:BLC[1]+mw/L.length,d:620})}}
 /* tiang lampu penunjuk jalur */
 {const T=[];LUJL.forEach(([a,b,c,d],q)=>{const L=Math.hypot(c-a,d-b);for(let s=34;s<L-30;s+=36){const x=a+(c-a)*s/L,z=b+(d-b)*s/L,k=T.length%2?4.4:-4.4,u=x-(d-b)/L*k,w=z+(c-a)/L*k;if(Math.abs(u-luPalung(w))<37)continue;const[gs,gt]=luGua(u,w);if(Math.abs(gt)<15&&gs>-50&&gs<LUGL+50)continue;T.push([u,w])}});
  const p=new THREE.InstancedMesh(new THREE.CylinderGeometry(.06,.1,3,7),new THREE.MeshLambertMaterial({color:0xcfd6de}),T.length),l=new THREE.InstancedMesh(new THREE.SphereGeometry(.2,10,8),new THREE.MeshBasicMaterial({color:0x7ff5e2,fog:false}),T.length),d=new THREE.Object3D();T.forEach(([u,w],i)=>{const y=luH(u,w);d.position.set(BLC[0]+u,y+1.4,BLC[1]+w);d.updateMatrix();p.setMatrixAt(i,d.matrix);d.position.y=y+3;d.updateMatrix();l.setMatrixAt(i,d.matrix)});[p,l].forEach(m=>{m.frustumCulled=false;m.userData.nc=true;G.add(m)});
  for(let i=0;i<4;i++){const K=petak(196+i*28,-36);boxB(K,0,.03,0,27.8,.1,7,i%2?0x8d96a1:0x97a0ab,0,.04);[-1,1].forEach(s=>K.geo('sinar',_kbs,0x67e8f9,0,.1,s*3.2,28,.04,.12));pasang(K,196+i*28,-36,0,300,false)}}
 /* 0. Pos Jelajah: garasi mobil bulan, menara radio, papan peta */
 {const[u,w,,y]=LUS.pos,K=petak(u,w);cincinB(K,'polos',0,20,0,6.2832,.06,0x8b94a0);cincinB(K,'sinar',19.3,19.7,0,6.2832,.09,0x5bffd0);
  boxB(K,4,2.6,-13,15,5.2,8,0xe8edf2,0,.8);boxB(K,4,5.5,-13,15.6,.5,8.6,0xf59e0b,0,.2);[-1,1].forEach(s=>{boxB(K,4+s*3.6,2,-8.9,5.6,3.8,.2,0x24303f,0,.1);K.geo('sinar',_kbs,0xffd9a0,4+s*3.6,4.2,-8.8,5,.14,.1)});K.padat(4,-13,7.6,4.2);papanB(K,'POS JELAJAH','Gerbang Dataran Candra',9,2.1,4,7,-8.6,0);
  K.C(-10,7,-10,.12,.3,14,0xd6dde5,10);K.geo('sinar',_ts,0xff5a6a,-10,14.2,-10,.28,.28,.28);tor(K,'krom',0xdfe6ee,-10,11,-10,1.5,.09,.9,.6,0);K.bulat(-10,-10,.5);[[-12,8],[12,10],[-17,-2],[17,-6]].forEach(([a,b])=>lampuB(K,a,b,0xcffcff,4.4));
  for(let i=0;i<5;i++)PROP.peti(K,14+(i%2)*1.5,-14+Math.floor(i/2)*1.5,1.3,[0x4b6b8a,0xd97706][i%2]);pasang(K,u,w,y,420)}
 /* 1. Taman Batu Seimbang */
 {const[u,w,,y]=LUS.seimbang,K=petak(u,w);[[0,0,1.5],[-13,6,1],[11,11,.85],[12,-10,1.1],[-9,-13,.8]].forEach(([x,z,s],i)=>{let h=0;[2.6,2,2.4,1.5,1.9,1].slice(0,i?4+i%2:6).forEach((a,j)=>{const b=a*s;batu(K,x+Math.sin(j*2.1+i)*.45*s,h+b*.72,z+Math.cos(j*1.7+i)*.45*s,b,b*.86,b,j+i,j*1.3+i,.1*Math.sin(j*3),[0xffffff,0xcfcfd8,0xe8e4e0][j%3]);h+=b*1.36});K.bulat(x,z,2.4*s)});K.geo('sinar',_ts,0xfff2b0,0,15.6,0,.5,.5,.5);pasang(K,u,w,y,520)}
 /* 2. Kawah Raksasa Purnama: tugu cincin di puncak tengah */
 {const[u,w]=LUS.purnama,y=luH(u,w),K=petak(u,w);tor(K,'krom',0xf7d06a,0,5.6,0,4.6,.42,0,.6,0,60);tor(K,'sinar',0xfff2c0,0,5.6,0,4.1,.08,0,.6,0,60);cincinB(K,'polos',0,4.4,0,6.2832,.12,0x6d727c);[-1,1].forEach(s=>batu(K,s*3.6,.5,-s*2.4,1.7,1.4,1.7,s+1));K.bulat(0,0,1.1);K.C(0,.5,0,.9,1.2,1,0xaab2bc,16);pasang(K,u,w,y,700)}
 /* 3. Laut Tenang Kedua: tiruan pesawat pendarat pertama dan jejak kaki yang tidak pernah hilang */
 {const[u,w,,y]=LUS.tenang,K=petak(u,w),E=0xe2b24a;K.C(0,2.5,0,2.5,2.5,1.9,E,8,'krom');K.C(0,3.6,0,2.2,2.5,.35,0x2c3038,8);boxB(K,0,5,0,3,2.6,2.7,0xc4cad2,.4,.7);K.geo('kacaA',_kbs,0x182434,-.62,5.4,1.38,.8,.6,.1,0,.1,.5);K.geo('kacaA',_kbs,0x182434,.62,5.4,1.38,.8,.6,.1,0,-.1,-.5);K.C(0,6.9,0,.4,.7,1,0xaab2bc,14);tor(K,'krom',0xdfe6ee,1.4,7,-.6,.7,.05,.8,.4,0);K.C(0,1.2,0,.5,.95,.9,0x3a3f48,16);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,X=Math.sin(a),Z=Math.cos(a);K.geo('krom',_kbs,E,X*3.4,1.75,Z*3.4,.22,3.4,.22,-.62,a);K.C(X*4.4,.12,Z*4.4,.75,.85,.16,0xc9a040,16);K.bulat(X*4.4,Z*4.4,.7)}K.bulat(0,0,2.5);for(let i=0;i<8;i++)K.B(0,.5+i*.32,3.1-i*.04,.7,.06,.06,0xd6dde5);[-.36,.36].forEach(x=>K.B(x,1.7,3.02,.06,2.7,.06,0xd6dde5));
  let a=.3,x=0,z=5;for(let i=0;i<60;i++){a+=Math.sin(i*.35)*.09;x+=Math.sin(a)*.85;z+=Math.cos(a)*.85;const s=i%2?.24:-.24;K.geo('polos',_ts,0x3e3e46,x+Math.cos(a)*s,.02,z-Math.sin(a)*s,.17,.03,.36,0,a)}
  // bendera merah putih para perintis Luna Raya
  K.C(7,2.4,2,.05,.06,4.8,0xe8edf2,8);K.muka('polos',[[7,4.7,2],[9.6,4.62,2.2],[9.6,3.86,2.2],[7,3.9,2]],0xd4212b);K.muka('polos',[[7,3.9,2],[9.6,3.86,2.2],[9.6,3.06,2.2],[7,3.1,2]],0xffffff);K.muka('polos',[[9.6,4.62,2.2],[7,4.7,2],[7,3.9,2],[9.6,3.86,2.2]],0xd4212b);K.muka('polos',[[9.6,3.86,2.2],[7,3.9,2],[7,3.1,2],[9.6,3.06,2.2]],0xffffff);
  for(let i=0;i<20;i++){const q=i/20*6.283;K.C(Math.sin(q)*24,.55,Math.cos(q)*24,.05,.07,1.1,0xf7d06a,7)}tor(K,'sinar',0xffe9a8,0,1.05,0,24,.04,Math.PI/2,0,0,80);pasang(K,u,w,y,620)}
 /* 4. Palung Kelok: jembatan batu alami dan kristal di dasarnya */
 {const[u,w]=LUJ,K=petak(u,w),n=22,L=(a,f)=>15.1+2.6*(1-(a/40)**2)-f*(2.4+7*(Math.abs(a)/40)**2.4),W=(a,b)=>b*(7.4+2.2*(Math.abs(a)/40)**2+.7*Math.sin(a*.6+b*2)),C=0xf2f2fa;for(let i=0;i<n;i++){const a=-42+84*i/n,b=-42+84*(i+1)/n,v=.97+.03*Math.sin(i*2.3),c=new THREE.Color(C).multiplyScalar(v).getHex(),d=new THREE.Color(0xc4c4d0).multiplyScalar(v).getHex();K.muka('debu',[[a,L(a,0),W(a,1)],[b,L(b,0),W(b,1)],[b,L(b,0),W(b,-1)],[a,L(a,0),W(a,-1)]],c,17);K.muka('debu',[[a,L(a,1),W(a,-.8)],[b,L(b,1),W(b,-.8)],[b,L(b,1),W(b,.8)],[a,L(a,1),W(a,.8)]],d,17);[1,-1].forEach(s=>{const q=[[a,L(a,1),W(a,.8*s)],[b,L(b,1),W(b,.8*s)],[b,L(b,0),W(b,s)],[a,L(a,0),W(a,s)]];K.muka('debu',s>0?q:q.reverse(),d,17)})}
  for(let i=0;i<8;i++){const a=-34+i*9.6;[-1,1].forEach(s=>{K.C(a,L(a,0)+.5,s*6.9,.05,.07,1,0xd6dde5,7);K.geo('sinar',_ts,0x7ff5e2,a,L(a,0)+1.05,s*6.9,.12,.12,.12)})}pasang(K,u,w,0,620);
  const Q=petak(u,w);for(let i=0;i<34;i++){const b=-190+i*11.5+r()*6,s=r()<.5?-1:1,a=luPalung(w+b)-u+s*(8+r()*4);kristal(Q,a,luH(u+a,w+b)-.2,b,.6+r()*1.1,[0x7fd8ff,0xb79bff,0x5bffd0][i%3],4)}pasang(Q,u,w,0,460,false)}
 /* 5. Bangkai kapal induk Nox */
 {const[u,w,,y]=LUS.bangkai,K=petak(u,w),n=30,ti=.34,D=(a,d,h)=>{const x=Math.sin(a)*d,z=Math.cos(a)*d;return[x,4.6+h+z*ti*-1,z]},c0=0x4a4460,c1=0x35304a;for(let i=0;i<n;i++){if(i>20&&i<25)continue;const a=i/n*6.2832,b=(i+1)/n*6.2832,q=i%3?c0:c1;[[4,3.6,13,3],[13,3,25,.6],[25,.6,25.6,-.6]].forEach(([p,h,s,k])=>K.muka('licin',[D(a,p,h),D(a,s,k),D(b,s,k),D(b,p,h)],q,4));K.muka('licin',[D(b,8,-2.4),D(b,25.6,-.6),D(a,25.6,-.6),D(a,8,-2.4)],c1,4);if(i%2)K.geo('sinar',_ts,0xc05bff,...D((a+b)/2,23,1.3),.5,.3,.5)}
  K.geo('licin',_ts,0x5a5374,0,9.2,0,5,3,5);K.geo('sinar',_ts,0xd58bff,0,10.9,1.6,1.5,.9,1.5);for(let i=0;i<9;i++){const a=4.6+i*.11,d=27+i%3*5;K.geo('licin',_kbs,[c0,c1][i%2],Math.sin(a)*d,.6+i%2*.4,Math.cos(a)*d,2.4+i%3,.5,3.2,i*.4,i,.3*i);K.bulat(Math.sin(a)*d,Math.cos(a)*d,1.5)}
  [[0,0,8.5],[14,8,6],[-14,8,6],[0,17,7],[10,18,5],[-12,17,5]].forEach(q=>K.bulat(...q));for(let i=0;i<26;i++){const a=i/26*6.283;batu(K,Math.sin(a)*31,.1,Math.cos(a)*31,2.6,1.1+.6*Math.sin(i*3),2.2,i,i)}pasang(K,u,w,y,660)}
 /* 6. Gua Lava Seribu Kristal */
 {const a=Math.atan2(LUGN[0],LUGN[1]),mu=(LUGA[0]+LUGB[0])/2,mw=(LUGA[1]+LUGB[1])/2;LUATAP.forEach(([p,q],k)=>{const s0=(p-.5)*LUGL,s1=(q-.5)*LUGL,K=petak(mu,mw,a),m=Math.round((s1-s0)/6),n=14,T=(i,z,o)=>{const f=i/n*Math.PI,g=o?0:.55*Math.sin(z*.5+i*1.7)+.4*Math.sin(z*.23+i*2.9),R_=o?15.5:12.4+g,Y=o?16:12.6+g;return[-Math.cos(f)*R_,1+Math.sin(f)*Y,z]};
   for(let j=0;j<m;j++){const z0=s0+(s1-s0)*j/m,z1=s0+(s1-s0)*(j+1)/m;for(let i=0;i<n;i++){const c=new THREE.Color(0xf0f0f8).multiplyScalar(.97+.03*Math.sin(i*2+j*3)).getHex(),d=new THREE.Color(0xb4a8d0).multiplyScalar(.9+.1*Math.sin(i*3+j*2)).getHex();K.muka('debu',[T(i,z1,1),T(i+1,z1,1),T(i+1,z0,1),T(i,z0,1)],c,17);K.muka('debu',[T(i,z0,0),T(i+1,z0,0),T(i+1,z1,0),T(i,z1,0)],d,9)}}
   [s0,s1].forEach((z,e)=>{for(let i=0;i<n;i++){const L=[T(i,z,0),T(i,z,1),T(i+1,z,1),T(i+1,z,0)];K.muka('debu',e?L.reverse():L,0xd8d8e2,9)}});pasang(K,mu,mw,0,560);
   const Q=petak(mu,mw,a);for(let i=0;i<26;i++){const z=s0+4+(s1-s0-8)*i/25,s=i%2?1:-1,f=.3+r()*.9;if(i%4===3){const c=1.4+r()*2;Q.geo('debu',new THREE.ConeGeometry(.5,1,7).toNonIndexed(),0x6d667a,(r()-.5)*10,12.4-c/2,z,1,c,1,Math.PI)}else kristal(Q,s*(8.4-r()*.5),2.1,z,.7+r()*1.3,[0x5bffd0,0x7fb4ff,0xff8be0,0xffd36b][(i+k)%4],5);Q.geo('sinar',_ts,[0x5bffd0,0x7fb4ff,0xff8be0][i%3],-Math.cos(f)*s*11.4,1+Math.sin(f)*11.6,z+2,.16,.16,.16)}pasang(Q,mu,mw,0,340,false)});
  LUO.gua=[0,1,2,3].map(i=>{const z=[.1,.3,.7,.9][i]*LUGL,l=glowS([0x5bffd0,0x7fb4ff,0xff8be0,0xffd36b][i],26,.32);l.position.set(BLC[0]+LUGA[0]+LUGN[0]*z,6,BLC[1]+LUGA[1]+LUGN[1]*z);l.userData.nc=true;G.add(l);return l})}
 /* 7. Teleskop Sunyi: piringan radio selebar kawah */
 {const[u,w]=LUS.teleskop,K=petak(u,w),n=48,Y=d=>2+14*(d/60)**2+.55,R_=[3,12,21,30,39,48,57];for(let j=0;j<R_.length-1;j++)for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=R_[j]+.12,q=R_[j+1]-.12,P=(a,d)=>[Math.sin(a)*d,Y(d),Math.cos(a)*d];K.muka('licin',[P(a+.003,p),P(a+.003,q),P(b-.003,q),P(b-.003,p)],(i+j)%2?0xcdd5de:0xbac3ce,3)}
  tor(K,'krom',0xe8edf2,0,Y(57.4),0,57.6,.35,Math.PI/2,0,0,90);const M=[0,1,2].map(i=>{const a=i*2.0944+.5;return[Math.sin(a)*66,Math.cos(a)*66]});M.forEach(([x,z])=>{K.C(x,31,z,.7,1.5,34,0xd6dde5,10);K.geo('sinar',_ts,0xff5a6a,x,48.6,z,.6,.6,.6);K.bulat(x,z,1.6);for(let i=1;i<10;i++){const t=i/10,h=47-t*13-Math.sin(t*Math.PI)*2,t2=(i-1)/10,h2=47-t2*13-Math.sin(t2*Math.PI)*2,X=x*(1-t),Z=z*(1-t),X2=x*(1-t2),Z2=z*(1-t2),l=Math.hypot(X-X2,h-h2,Z-Z2);K.geo('polos',_kbs,0x9aa3ad,(X+X2)/2,(h+h2)/2,(Z+Z2)/2,.12,.12,l,Math.atan2(h2-h,Math.hypot(X-X2,Z-Z2)),Math.atan2(X-X2,Z-Z2))}});
  K.C(0,34,0,4,3,2,0xdfe6ee,18);K.C(0,31.6,0,.3,2.4,3,0xf59e0b,18);K.geo('sinar',_ts,0x7ff5e2,0,29.8,0,.5,.5,.5);boxB(K,72,2.2+14-15,6,9,4.4,6,0xe8edf2,.2,.7);papanB(K,'TELESKOP SUNYI','Mendengar sisi alam semesta yang tenang',8,1.9,72,4.6,9.4,0);K.padat(72,6,4.6,3.2);pasang(K,u,w,0,760)}
 /* 8. Puncak Cahaya Abadi: menara cermin surya */
 {const[u,w]=LUS.puncak,y=luH(u,w),K=petak(u,w);K.C(0,9,0,.5,1.1,18,0xe8edf2,14);for(let j=0;j<3;j++)for(let i=0;i<6;i++){const a=i/6*6.2832+j*.5,d=3.1;K.geo('krom',_kbs,0xffe3a0,Math.sin(a)*d,8.4+j*3.6,Math.cos(a)*d,2.6,3,.1,-.3,a);K.geo('polos',_kbs,0x8b94a0,Math.sin(a)*1.7,8.4+j*3.6,Math.cos(a)*1.7,.1,.1,2.6,0,a)}K.geo('sinar',_ts,0xfff4c8,0,19.2,0,1.2,1.2,1.2);cincinB(K,'polos',0,8,0,6.2832,.1,0x7d858f);for(let i=0;i<10;i++){const a=i/10*6.283;K.C(Math.sin(a)*8.6,.6,Math.cos(a)*8.6,.05,.07,1.2,0xe8edf2,7);}tor(K,'krom',0xdfe6ee,0,1.15,0,8.6,.05,Math.PI/2,0,0,50);K.bulat(0,0,1.3);pasang(K,u,w,y,1000);const s=glowS(0xffe9a8,30,.75);s.material.fog=false;s.position.set(BLC[0]+u,y+19.2,BLC[1]+w);s.userData.nc=true;G.add(s);LUO.suar=s}
 /* 9. Danau Es Abadi */
 {const[u,w]=LUS.es,K=petak(u,w),es=new THREE.Mesh(new THREE.CircleGeometry(44,56),new THREE.MeshPhongMaterial({color:0x8fd0f2,specular:0xffffff,shininess:160,transparent:true,opacity:.72,envMap:LANGITK,combine:THREE.MixOperation,reflectivity:.35,depthWrite:false}));es.rotation.x=-Math.PI/2;es.position.set(BLC[0]+u,1.75,BLC[1]+w);es.userData.nc=true;G.add(es);
  for(let i=0;i<30;i++){const a=i*2.39996,d=16+Math.sqrt(i/30)*36,x=Math.sin(a)*d,z=Math.cos(a)*d;kristal(K,x,luH(u+x,w+z)-.1,z,1.1+r()*1.9,[0xdff4ff,0x9fdcff,0xc0ecff][i%3],5);if(i%3===0){K.geo('sinar',OCT,0x9fe4ff,x+1.6,luH(u+x,w+z)+.8,z+1,.22,.8,.22)}K.bulat(x,z,1.1)}for(let i=0;i<14;i++){const a=i*.9,b=a+.5+r();K.muka('sinar',[[Math.sin(a)*4,1.8,Math.cos(a)*4],[Math.sin(b)*(18+r()*20),1.8,Math.cos(b)*(18+r()*20)],[Math.sin(b+.012)*30,1.8,Math.cos(b+.012)*30]],0xe8fbff)}pasang(K,u,w,0,560);const s=glowS(0x7fd0ff,70,.3);s.position.set(BLC[0]+u,8,BLC[1]+w);s.userData.nc=true;G.add(s)}
 /* 10. Kubah Fajar: rumah penjaga di ujung timur, tempat merakit peta bintang */
 {const[u,w,,y]=LUS.fajar,K=petak(u,w),A=6.2832;cincinB(K,'polos',0,22,0,A,.06,0x868f9b);cincinB(K,'sinar',21.3,21.7,0,A,.09,0xffc46b);
  K.geo('kbh',new THREE.SphereGeometry(12,36,14,0,A,0,Math.PI/2).toNonIndexed(),0xbff0ff,0,.1,-4,1,1,1);tor(K,'krom',0xdfe6ee,0,.3,-4,12,.35,Math.PI/2,0,0,60);for(let i=0;i<6;i++)tor(K,'krom',0xdfe6ee,0,.2,-4,12.02,.09,0,i*Math.PI/6,0,60);
  PROP.pohon(K,-5,-8,1);[[4,-10],[-7,-2],[6,-1.5]].forEach(([x,z])=>PROP.pot(K,x,z,3,x*.3));boxB(K,3,1.5,-7,4.4,3,3.4,0xf1e4cf,.3,.5);K.padat(3,-7,2.2,1.7,.3);for(let i=0;i<20;i++){const a=i/20*A;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.34)continue;K.bulat(Math.sin(a)*12,-4+Math.cos(a)*12,.9)}
  // meja peta bintang
  K.C(0,.7,14,1.3,1.7,1.4,0x3a4657,24);K.C(0,1.45,14,1.9,1.9,.12,0xf7d06a,32,'krom');K.bulat(0,14,1.8);papanB(K,'KUBAH FAJAR','Ujung timur Dataran Candra',7,1.6,-13,3.4,10,.5);K.C(-13,1.4,10,.12,.14,2.8,0xd6dde5,8);K.bulat(-13,10,.3);[[14,10],[-16,2],[16,-4]].forEach(([a,b])=>lampuB(K,a,b,0xffe3b0,4.4));pasang(K,u,w,y,620)}
 luHidup&&luHidup(G)}
var luHidup;// diisi hz_zzzzzzz_c_bulan_luas.js: kepingan, tiang cahaya, gerbang balap
const luTempat=k=>{const[u,w]=LUS[k];return[u,w,k==='palung'?luAtas(u,w,20):luH(u,w)]};

/* ---------- langit dan detak ---------- */
{const f=bulanBangun;bulanBangun=function(){if(BLN.siap)return;f();luBangun()}}
{const f=bulanLangit;bulanLangit=function(dt,t,p){f(dt,t,p);if(!blOn||!luDi(p.x,p.z))return;if(playing&&!B)sun.position.y+=p.y;sun.target.position.y=p.y;const[a,b]=luGua(p.x-BLC[0],p.z-BLC[1]);if(p.y<11&&Math.abs(b)<11&&a>0&&a<LUGL)hemi.intensity=.72;
 {const c=cam.position,h=luY(c.x-BLC[0],c.z-BLC[1],p.y>11?20:0)+.7;if(luDi(c.x,c.z)&&c.y<h)c.y=h}/* pandangan tidak pernah masuk ke dalam tanah */}}
let luT=0;{const f=benuaTick;benuaTick=function(dt,t,p){f(dt,t,p);if(!diBln(p)||!BLN.siap||(luT-=dt)>0)return;luT=.4;const j=GFX.r?330:800;LUD.forEach(a=>a.g.visible=Math.hypot(a.x-p.x,a.z-p.z)<j+150)}}
// kamera tidak menembus lereng
{const f=camHit;camHit=function(p){f(p);if(!luDi(p.x,p.z)||!BLN.siap||!diBln(p))return;const c=Math.cos(pitch),x=Math.sin(yaw)*c,y=Math.sin(pitch),z=Math.cos(yaw)*c,at=p.y>11?20:0;for(let d=1;d<camD;d+=.6){const u=p.x+x*d-BLC[0],w=p.z+z*d-BLC[1],h=p.y+1.6+y*d;if(h<luY(u,w,at)+.8){camD=Math.max(1.4,d-.6);return}}}}

/* ---------- peta kecil dan nama tempat ---------- */
function luPeta(X,Y,O){mg.fillStyle='#8b8d97';mg.beginPath();for(let i=0;i<=64;i++){const q=i/64*6.2832,c=Math.cos(q),s=Math.sin(q),r=1/Math.pow(c**4+s**4,.25);mg.lineTo(X(LUE[0]+c*r*LUE[2]),Y(LUE[1]+s*r*LUE[3]))}mg.fill();
 O(LUS.tenang[0],LUS.tenang[1],130,'#5f616b');LUKK.forEach(q=>O(q[0],q[1],q[2],'#777983'));O(...LUS.purnama,0);O(LUS.purnama[0],LUS.purnama[1],112,'#6d6f7a','#b9bcc7');O(LUS.es[0],LUS.es[1],76,'#6f8ea6','#c4ecff');O(LUS.puncak[0],LUS.puncak[1],90,'#a4a6b0');O(LUS.puncak[0],LUS.puncak[1],34,'#c9cbd3');O(LUS.teleskop[0],LUS.teleskop[1],58,'#cfd6de');O(LUS.bangkai[0],LUS.bangkai[1],26,'#4a4460','#c05bff');O(LUS.fajar[0],LUS.fajar[1],22,'#ffc46b');O(LUS.pos[0],LUS.pos[1],20,'#5bffd0');O(LUS.seimbang[0],LUS.seimbang[1],14,'#b3b3bb');
 const S_=X(1)-X(0),g=(L,c,w)=>{mg.strokeStyle=c;mg.lineWidth=Math.max(1.5,w*S_);mg.beginPath();L.forEach(([a,b],i)=>i?mg.lineTo(X(a),Y(b)):mg.moveTo(X(a),Y(b)));mg.stroke()},P=[];for(let w=-585;w<=190;w+=20)P.push([luPalung(w),w]);g(P,'#4f515b',34);LUJL.forEach(([a,b,c,d])=>g([[a,b],[c,d]],'rgba(127,245,226,.45)',3));g([[LUJ[0]-38,LUJ[1]],[LUJ[0]+38,LUJ[1]]],'#aeb1bb',14);g([LUGA,LUGB],'#5bffd0',14)}
const LUN={pos:['Pos Jelajah','Garasi mobil bulan dan awal Dataran Candra','🚙'],seimbang:['Taman Batu Seimbang','Batu bertumpuk yang tidak pernah roboh','🪨'],purnama:['Kawah Raksasa Purnama','Kawah selebar 220 meter dengan gunung di tengahnya','🌕'],tenang:['Laut Tenang Kedua','Dataran lava gelap dan pesawat pendarat','🚀'],palung:['Jembatan Batu Palung Kelok','Lembah berliku bekas sungai lava','🌉'],bangkai:['Bangkai Kapal Nox','Kapal induk alien yang jatuh','🛸'],gua:['Gua Lava Seribu Kristal','Lorong bawah tanah yang berpendar','💎'],teleskop:['Teleskop Sunyi','Piringan radio selebar kawah','📡'],puncak:['Puncak Cahaya Abadi','Gunung tertinggi, hampir selalu kena Matahari','⛰️'],es:['Danau Es Abadi','Dasar kawah yang tidak pernah kena Matahari','🧊'],fajar:['Kubah Fajar','Ujung timur, tempat merakit peta bintang','🌅']};
{const L=[];for(const k in LUS)L.push([LUN[k][0],LUN[k][1],...P2(...blB(LUS[k][0],LUS[k][1])),({purnama:125,tenang:125,puncak:120,es:85,teleskop:78,gua:100}[k]||44)/S]);for(let w=-520;w<170;w+=80)L.push(['Palung Kelok','Bekas sungai lava yang berliku',...P2(...blB(luPalung(w),w)),46/S]);L.push(['Dataran Candra','Tanah luas di timur Luna Raya',...P2(...blB(LUE[0],LUE[1])),900/S]);const i=ZONES.findIndex(z=>z[0]==='Permukaan Bulan');ZONES.splice(i,0,...L)}
