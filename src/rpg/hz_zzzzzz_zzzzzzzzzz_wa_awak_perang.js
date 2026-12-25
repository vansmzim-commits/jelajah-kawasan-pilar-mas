/* =====================================================================
   AWAK SAAT PERANG v2.84 — awak kapal induk bereaksi terhadap serangan Nox.
     AWPT[i]   tugas awak geladak ke-i (urutan sama dengan AWDEK):
       tembak   berlari ke tempat berlindung lalu menembak musuh terdekat, menunduk saat mengisi peluru
       pikul    bolak-balik membawa peluru meriam dari peti ke meriam besar
       api      memadamkan api di geladak dengan selang
       komando  menunjuk musuh dan memberi aba-aba
       luka     jatuh terluka saat perisai kapal melemah, lalu ditolong medis
       medis    menolong yang terluka
       lindung  berlari ke tempat aman lalu menunduk
     Urutan: alarm -> melihat ke langit -> berlari ke pos -> bertugas -> bersorak saat menang -> kembali ke tempat semula.
     Jalan dicari di petak 2 m (awpJalur), jadi awak tidak menembus menara, meriam, jet, atau robot.
     Tembakan awak hanya hiasan: nilai dan darah musuh tidak berubah.
   Letak memakai sumbu kapal. Yang dipanggil aRegu: awpAtur (geladak), awpRuang (ruang kendali), awpDarat (pelabuhan).
   ===================================================================== */
const AWPT=[
 {k:'tembak',t:[19.6,46.6]},{k:'pikul',t:[19.4,45.6],u:[17.6,96]},{k:'api',t:[24.5,64.5],p:[28.6,70.6]},{k:'tembak',t:[-17.4,40.6]},{k:'pikul',t:[-20.8,45.6],u:[-17.8,96]},
 {k:'medis',t:[17.9,30.4]},{k:'lindung',t:[31.6,9.2]},{k:'pikul',t:[31.4,11.6],u:[31.6,21.4]},{k:'tembak',t:[29.6,-6.4],b:1},{k:'tembak',t:[29.6,.6],b:1},
 {k:'komando',t:[-15.6,12]},{k:'api',t:[-38.5,2.6],p:[-43.6,8]},{k:'api',t:[21.4,-90.4],p:[26.6,-93.6]},{k:'tembak',t:[17,-66]},{k:'luka',t:[17.2,31.6]},
 {k:'pikul',t:[-29.6,8.6],u:[-30.2,-24]},{k:'lindung',t:[16.6,-103]}];
const AWPK={// api kecil di geladak yang dipadamkan petugas: nyala 0..1
 2:{n:0,t:9},11:{n:0,t:20},12:{n:0,t:14}},AWPH={t:-99,x:0,z:0};
let awpKisi=null,awpKisiT=-99,awpGiliran=0;
const awpPerang=()=>KI.raid&&KI.T>-24&&!KI.selesai,AWPN=[53,148],awpI=(x,z)=>[Math.max(0,Math.min(AWPN[0]-1,Math.round((x+52)/2))),Math.max(0,Math.min(AWPN[1]-1,Math.round((z+150)/2)))],awpX=(i,j)=>[i*2-52,j*2-150];
const awpDalam=[];// petak yang ada di dalam geladak; tidak berubah
function awpPeta(t){if(awpKisi&&t-awpKisiT<4000)return awpKisi;awpKisiT=t;const[N,M]=AWPN,K=awpKisi||(awpKisi=new Uint8Array(N*M));if(!awpDalam.length)for(let j=0;j<M;j++)for(let i=0;i<N;i++)awpDalam.push(kpDalam(...awpX(i,j),1.1)?0:1);K.set(awpDalam);
 for(const[p,q,w,l]of KIHL){if(Math.abs(p)>90)continue;const W=w+.55,L=(l||w)+.55,[a,b]=awpI(p-W,q-L),[c,d]=awpI(p+W,q+L);for(let j=b;j<=d;j++)for(let i=a;i<=c;i++){const[x,z]=awpX(i,j);if(l?Math.abs(x-p)<W&&Math.abs(z-q)<L:(x-p)**2+(z-q)**2<W*W)K[j*N+i]=1}}return K}
function awpLurus(K,a,b,c,d){const n=Math.ceil(Math.hypot(c-a,d-b)/.7);for(let k=0;k<=n;k++){const[i,j]=awpI(a+(c-a)*k/n,b+(d-b)*k/n);if(K[j*AWPN[0]+i])return false}return true}
// jalur dari a ke b: daftar titik yang sudah diluruskan
function awpJalur(a,b,c,d,t){const K=awpPeta(t),[N,M]=AWPN;if(awpLurus(K,a,b,c,d))return[[c,d]];const bebas=(x,z)=>{const[i,j]=awpI(x,z);if(!K[j*N+i])return j*N+i;for(let r=1;r<6;r++)for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const I=i+u,J=j+v;if(Math.max(Math.abs(u),Math.abs(v))===r&&I>=0&&J>=0&&I<N&&J<M&&!K[J*N+I])return J*N+I}return -1},s=bebas(a,b),e=bebas(c,d);if(s<0||e<0)return[[c,d]];
 const dr=new Int32Array(N*M).fill(-1),Q=[e];dr[e]=e;for(let h=0;h<Q.length&&dr[s]<0;h++){const q=Q[h],i=q%N,j=q/N|0;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const I=i+u,J=j+v,o=J*N+I;if(I<0||J<0||I>=N||J>=M||K[o]||dr[o]>=0||u&&v&&(K[j*N+I]||K[J*N+i]))continue;dr[o]=q;Q.push(o)}}
 if(dr[s]<0)return[[c,d]];const P=[];for(let q=s,n=0;q!==e&&n<900;n++){q=dr[q];P.push(awpX(q%N,q/N|0))}P.push([c,d]);const H=[];let x=a,z=b,i=0;while(i<P.length){let k=i;while(k+1<P.length&&k-i<40&&awpLurus(K,x,z,...P[k+1]))k++;H.push(P[k]);[x,z]=P[k];i=k+1}return H}
/* berlari ke titik; mengembalikan true kalau sudah sampai */
function awpLari(q,c,d,dt,v=5){const S=q.pg;if(Math.hypot(c-q.x,d-q.z)<.35){S.J=null;return true}if(!S.J||S.jx!==c||S.jz!==d){if(awpGiliran)return false;awpGiliran=1;S.J=awpJalur(q.x,q.z,c,d,performance.now());S.jx=c;S.jz=d}
 let l=v*dt;while(l>0&&S.J.length){const[a,b]=S.J[0],ex=a-q.x,ez=b-q.z,e=Math.hypot(ex,ez);if(e>.01)q.th=Math.atan2(ex,ez);if(e<=l){q.x=a;q.z=b;l-=e;S.J.shift()}else{q.x+=ex/e*l;q.z+=ez/e*l;l=0}}q.lk+=v*dt*(v>4?2.15:2.7);if(!S.J.length){S.J=null;return Math.hypot(c-q.x,d-q.z)<.35}return false}
// musuh terdekat dari seorang awak, dalam sumbu kapal
function awpSasar(q,T){if(q.se&&!q.se.mati&&T<q.st_)return q.se;q.st_=T+.8+Math.random()*.6;const[x,z]=kiDunia(q.x,q.z),y=kiDek();let b=null,s=250;for(const e of KI.E){if(e.mati||e.y<y+3)continue;const d=Math.hypot(e.x-x,e.y-y,e.z-z);if(d<s){s=d;b=e}}const I=KI.induk;return q.se=b||(I&&I.masuk&&!I.mati?I:null)}
function awpBidik(q,dt,T){const e=awpSasar(q,T);if(!e){q.el=(q.el||0)+(.5-(q.el||0))*Math.min(1,dt*2);q.th=Math.atan2(-150-q.x,330-q.z)+.5*Math.sin(T*.6+q.f);return null}const[a,b]=kiLok(e.x,e.z),dx=a-q.x,dz=b-q.z;q.th=Math.atan2(dx,dz);const v=Math.max(0,Math.min(1.15,Math.atan2(e.y-kiDek()-1.4,Math.hypot(dx,dz))));q.el=(q.el||0)+(v-(q.el||0))*Math.min(1,dt*7);return e}
function awpTembak(q,dt,T,d){q.rc=Math.max(0,(q.rc||0)-dt*9);const S=q.pg,e=awpBidik(q,dt,T);if((S.isi=(S.isi||0)-dt)>0)return'isi';if(!e||Math.abs(beda(q.th,q.ry))>.25)return S.b?'bidik':'bidikJ';
 if((S.cd=(S.cd??Math.random())-dt)<=0){S.n=(S.n||0)+1;q.rc=1;S.cd=S.n%4?.13:.7+Math.random()*1.1;if(S.n%20===0)S.isi=1.7;
  if(d<130){const s=Math.sin(q.ry),c=Math.cos(q.ry),E=q.el,y=S.b?1.55:1.12,r=.95*Math.cos(E),a=kiTitik(q.x+s*r-c*.07,KIB.dk+y+.95*Math.sin(E),q.z+c*r+s*.07,new THREE.Vector3());
   if(KI.B.length<(GFX.r?34:62)&&(!GFX.r||S.n%2)){const t=kiPusat(e).clone();t.x+=serak(e.besar?26:2.5);t.y+=serak(e.besar?7:2);t.z+=serak(e.besar?26:2.5);kiPeluru(a,{d:t.sub(a).normalize(),v:230,c:0x7fe0ff,w:.24,l:9,kena:v=>{if(!GFX.r)ptk(v.x,v.y,v.z,{sel:'bintang',c:0xffffff,c1:0x49c8ff,t:.14,s:2.6,s1:.8,a:.9})}})}
   ptk(a.x,a.y,a.z,{sel:'bintang',c:0xffffff,c1:0x6fd6ff,t:.06,s:.85,s1:.3,a:1});if(d<26&&S.n%4===1)kiBunyi('meriam',.1,a.x,a.y,a.z,{r:2.1})}}
 return S.b?'bidik':'bidikJ'}
function awpApi(i,q,dt,T,d){const K=AWPK[i],[x,z]=AWPT[i].p,P=kiTitik(x,KIB.dk+.15,z,new THREE.Vector3());q.th=Math.atan2(x-q.x,z-q.z);const s=Math.sin(q.ry),c=Math.cos(q.ry),a=kiTitik(q.x+s*.85-c*.06,KIB.dk+1.2,q.z+c*.85+s*.06,new THREE.Vector3());
 if(d<110){const[u,w]=[P.x-a.x,P.z-a.z],L=Math.hypot(u,w)||1,n=banyak(dt*(GFX.r?22:70));for(let k=0;k<n;k++){const v=11+Math.random()*2;ptk(a.x+u/L*Math.random()*.4,a.y,a.z+w/L*Math.random()*.4,{sel:Math.random()<.5?'lembut':'asap',n:1,c:0xf4fbff,c1:0xc9e6f4,v:[u/L*v+serak(.7),1.9+serak(.5),w/L*v+serak(.7)],g:9,t:.62,s:.22,s1:1.15,a:.7,vr:.6})}if(d<30&&Math.random()<dt*2.2)kiBunyi('semprot',.22,a.x,a.y,a.z,{r:.8})}
 K.n=Math.max(0,K.n-dt/11)}
function awpApiTick(dt){for(const i in AWPK){const K=AWPK[i],[x,z]=AWPT[i].p;if(!awpPerang()){K.n=Math.max(0,K.n-dt/3);K.t=6+Math.random()*12;if(!K.n)continue}else if(K.n<=0&&KI.T>2&&(K.t-=dt)<=0){K.n=1;K.t=13+Math.random()*16;const p=kiTitik(x,KIB.dk+.8,z,_kv2);impactFX(p,0xff4fb8,4);kiBunyi('ledak',.35,p.x,p.y,p.z,{r:1.2});AWPH.t=KI.T;AWPH.x=x;AWPH.z=z}
  if(K.n>0){const p=kiTitik(x,KIB.dk+.2,z,_kv1);if(Math.hypot(p.x-pl.position.x,p.z-pl.position.z)<170)kiBakar(p.x,p.y,p.z,.35+K.n*.95,dt)}}}
// serangan mengenai geladak: awak di dekatnya menunduk
{const f=kiKena;kiKena=function(v,d){const y=v.y-kiDek();if(y>-3&&y<5||d>.6){const[a,b]=kiLok(v.x,v.z);if(d>.6||KI.T-AWPH.t>.8){AWPH.t=KI.T;AWPH.x=a;AWPH.z=b;AWPH.r=d>.6?34:13}}f(v,d)}}
function awpKaget(q,dt){if(q.kj===undefined)q.kj=0;q.kj-=dt;if(KI.T-AWPH.t>=0&&KI.T-AWPH.t<.35&&q.kj<=0&&Math.hypot(AWPH.x-q.x,AWPH.z-q.z)<(AWPH.r||14)){q.kg=.7+Math.random()*.7;q.kj=5+Math.random()*4}if(q.kg>0){q.kg-=dt;return true}return false}

/* ---------- awak geladak ---------- */
function awpAtur(q,dt,T,d,rg){const i=rg.L.indexOf(q);if(i===0)awpGiliran=0;const P=awpPerang(),O=AWPT[i];if(!P&&!q.pg)return null;
 if(!q.pg){if(!q.rm)q.rm={x:q.x,z:q.z,ry:q.ry0};q.rm.ry=q.j?q.rm.ry:q.ry0;q.pg={s:0,t:.2+((i*7)%10)*.17,b:O.b};q.th=q.ry}const S=q.pg;
 if(!P){// menang: bersorak dulu, lalu kembali ke tempat semula
  if(KI.raid&&KI.selesai){if(S.s!==8){S.s=8;S.t=9+i%4;S.J=null}S.t-=dt;if(S.t>0){q.th=Math.atan2(-150-q.x,330-q.z);return S.t>12-i%3?'lihat':'sorak'}}
  if(awpLari(q,q.rm.x,q.rm.z,dt,3)){q.ry0=q.rm.ry;q.pg=null;q.th=undefined;q.kg=0;if(q.j){q.i=0;q.tu=1}return null}return'lari'}
 if(S.s===8)S.s=0,S.t=.3;
 if(S.s===0){S.t-=dt;q.el=.6;q.th=Math.atan2(-150-q.x,330-q.z);if(S.t<=-1.1)S.s=1;return S.t>0?q.p==='jalan'?'istirahat':q.p:'lihat'}
 const kg=awpKaget(q,dt);if(kg&&O.k!=='luka'&&O.k!=='medis')return'tunduk';
 if(S.s===1){const L=O.k==='luka'?[O.t[0]+6,O.t[1]+9]:O.t;if(O.k==='luka'&&KI.kuat<88&&KI.T>12){S.s=2;return'lihat'}if(!awpLari(q,...L,dt,4.7+(i%4)*.25))return'lari';S.s=2;S.f=0}
 switch(O.k){
 case'tembak':return awpTembak(q,dt,T,d);
 case'pikul':{// 0 mengambil, 1 membawa, 2 memasukkan, 3 kembali
  if(S.f===0||S.f===2){const[a,b]=S.f?O.u:O.t;S.w=(S.w??(S.f?1.5:1.1))-dt;const m=S.f?KIB.meriam.reduce((o,v)=>Math.hypot(v[0]-a,v[1]-b)<Math.hypot(o[0]-a,o[1]-b)?v:o):[O.t[0]+(O.t[0]>0?3:-1),O.t[1]+.4];q.th=Math.atan2(m[0]-q.x,m[1]-q.z);if(S.w<=0){S.f=(S.f+1)%4;S.w=undefined}return'taruh'}
  if(S.f===1){if(awpLari(q,...O.u,dt,3.9))S.f=2;return'pikul'}if(awpLari(q,...O.t,dt,5.4))S.f=0;return'lari'}
 case'api':if(AWPK[i].n>0||S.g>0){S.g=AWPK[i].n>0?1.2:S.g-dt;awpApi(i,q,dt,T,d);return'semprot'}awpBidik(q,dt,T);return'lihat';
 case'komando':{const e=awpBidik(q,dt,T);return e?'komando':'lihat'}
 case'luka':{if(S.f!==5){if(KI.kuat<88&&KI.T>12){if(!awpLari(q,...O.t,dt,2.6))return'lari';S.f=5}else return awpTembak(q,dt,T,d)}q.th=Math.PI*.75;return'luka'}
 case'medis':{const l=rg.L[14],S2=l&&l.pg;if(S2&&S2.f===5){if(!awpLari(q,l.x+.62,l.z-.72,dt,5.2))return'lari';q.th=Math.atan2(l.x-q.x,l.z-q.z);return'medis'}q.el=.55;q.th=Math.atan2(-150-q.x,330-q.z);return'lihat'}
 default:q.th=Math.atan2(150+q.x,-330+q.z);return'tunduk'}}

/* ---------- ruang kendali dan pelabuhan ---------- */
function awpRuang(q,dt){if(!awpPerang())return null;if(KI.T-AWPH.t<.3&&KI.T>=AWPH.t&&(AWPH.r||0)>20)q.kg=1;q.kg=Math.max(0,(q.kg||0)-dt*1.6);q.th=q.ry0;return'sibuk'}
function awpDarat(q,dt,T,d,rg){if(!KI.raid||KI.T<-24||KI.T>KIDUR-2)return null;const i=rg.L.indexOf(q);if(KI.T<-24+1.2+(i*5%8)*.35)return null;const dx=KI.x-PNTI.G.position.x-q.x,dz=KI.z-PNTI.G.position.z-q.z,L=Math.hypot(dx,dz),e=Math.max(0,Math.atan2(KI.y-6,L));q.th=Math.atan2(dx,dz);if(KI.selesai)return'sorak';
 q.el=(q.el||0)+(e-(q.el||0))*Math.min(1,dt*3);const k=i%4;if(q.w===AWW.navy)return'bidik';return k===0?'komando':k===1?'lihat':k===2?(Math.sin(T*.16+i)>0?'lihat':'komando'):(Math.sin(T*.13+i)>-.2?'tunduk':'lihat')}

/* ---------- tokoh bernama dan detak ---------- */
// Laksamana Bahari dan Letnan Arunika menunjuk musuh dan memberi aba-aba
const AWPL=['bahari','arunika'].map(k=>({n:KN[k],r:KN[k].g.userData.limbs.map(l=>[l.rotation.x,l.rotation.z]),on:0,l:KN[k].l,kosong:[0,1,2,3].map(()=>({rotation:{x:0,y:0,z:0}}))}));
function awpTokohTick(dt,t){const P=awpPerang()&&KI.on,I=KI.induk,M=KI.raid&&KI.selesai&&KI.on;AWPL.forEach((o,j)=>{const L=o.n.g.userData.limbs,g=o.n.g;o.on=Math.max(0,Math.min(1,o.on+(P||M?dt*3:-dt*3)));o.n.l=o.on?o.kosong:o.l;/* gerak biasa warga tidak menimpa pose perang */if(!o.on)return;const T=t/1000+j*2,k=o.on,set=(i,x,z)=>{L[i].rotation.x=o.r[i][0]+(x-o.r[i][0])*k;L[i].rotation.z=o.r[i][1]+(z-o.r[i][1])*k};
  if(M){const s=Math.sin(T*9)*.2;set(2,-2.8+s,-.15);set(3,-2.8-s,.15)}else{const u=Math.sin(T*.7)>-.7,s=.06*Math.sin(T*10);set(2,u?-1.75+s:-.5,-.05);set(3,u?-.35:-2.3+.05*Math.sin(T*7),u?.25:-.12);
   const p=pl.position,q=g.position;if(Math.hypot(p.x-q.x,p.z-q.z)>5){const e=KI.E.find(m=>!m.mati)||I;const a=e?Math.atan2(e.x-q.x,e.z-q.z):KI.h-.4;g.rotation.y+=beda(a,g.rotation.y)*Math.min(1,dt*3)}}
  if(!o.on)L.forEach((l,i)=>l.rotation.set(o.r[i][0],l.rotation.y,o.r[i][1]))})}
{const f=kiTick;kiTick=function(dt,t){f(dt,t);if(!KI.siap||!KIV.awak||!dt)return;awpTokohTick(dt,t);if(KI.raid||AWPK[2].n||AWPK[11].n||AWPK[12].n)awpApiTick(dt)}}
window.__ap={AWPT,AWPK,AWPH,awpJalur,awpPeta,KIHL,L:()=>KIV.awak&&KIV.awak.L};
