/* =====================================================================
   MEDAN TITAN v2.36 (b) — titan penjelajah, enam Kolosus, dan pertarungannya.
   Model: e_monster_titan.js. Senjata pemain: hz_zzzzzz_kendali.js.
   Aturan yang dipegang: setiap serangan musuh diberi tanda merah lebih dulu,
   kamera tidak bergoyang, tidak ada kilat putih, dan kalah tidak mengurangi apa pun.
   Kolosus punya inti emas: selama masih ada inti, badannya hanya menerima 55% kerusakan.
   Inti pecah = Kolosus tersungkur sebentar.
   ===================================================================== */
// [nama, tinggi m, darah, serangan, kecepatan, jarak serang, warna, jenis serangan]
const TTN={cakar:['Cakar Debu',9.5,620,70,15,15,0xff7a2a,'terkam'],labam:['Laba Meriam',14,820,82,7,85,0x5bffd0,'meriam'],manta:['Manta Nebula',9,600,72,17,75,0xc084fc,'sambar'],banteng:['Banteng Magma',13.5,1300,104,8,70,0xffb020,'seruduk'],raksasa:['Raksasa Batu',21,2000,122,7,80,0x8be9ff,'hantam'],sarang:['Sarang Titan',13,1500,0,0,0,0x86efac,'']};
const KLS={kura:['KURA GUNUNG','🐢',42,9000,130,5,0x5bffd0,['hentak','batu','gelombang','bola'],'Gunung berjalan. Inti emasnya ada di puncak tempurung dan di dagu.'],
 ular:['CACING KRISTAL','🐍',22,9500,138,26,0xf0abfc,['terkam','bola','terkam','kipas'],'Ia menyelam lalu menerkam dari bawah tanah. Inti ada di ruas punggungnya.'],
 kala:['KALA BARA','🦂',40,11500,145,9,0xff8a3c,['sapu','sinar','seruduk','bola','hentak'],'Dua capit dan ekor penyembur api. Terbanglah untuk mencapai inti di ekornya.'],
 arca:['ARCA PENJAGA','🗿',56,13500,155,6,0x5bffd0,['hentak','sapu','batu','sinar','gelombang'],'Patung raksasa purba. Serang lututnya, lalu dadanya.'],
 gurita:['GURITA NEBULA','🐙',46,14000,160,9,0xc084fc,['bola','sinar','lingkar','sapu','panggil'],'Ia melayang di atas tanah. Pakai jet untuk mencapai inti di puncak kepalanya.'],
 raja6:['RAJA TITAN','👑',62,20000,150,8,0xff5a7a,['hentak','sinar','sapu','batu','gelombang','seruduk','bola'],'Penguasa cekungan. Semua kemampuan titan ada padanya.']};
const mdLv=z=>Math.max(MDZ[z].lv,Math.min(RS.lv,MDZ[z].lv+4)),mdF=l=>1+.022*Math.max(0,l-100),mdFs=l=>1+.013*Math.max(0,l-100);

/* ---------- kelompok titan yang berkeliaran ---------- */
const MDS=[];{const r=ACAK(606),J=[['cakar','labam'],['cakar','manta'],['banteng','labam'],['raksasa','manta'],['cakar','labam','manta','banteng','raksasa']];MDZ.slice(0,5).forEach((Z,z)=>{for(let k=0,c=0;k<400&&c<(z===4?6:5);k++){const a=r()*6.283,d=45+r()*170,u=Z.at[0]+Math.cos(a)*d,w=Z.at[1]+Math.sin(a)*d;if(Math.hypot(u,w)>515||mdZona(...mdB(u,w))!==z||MDF.some(q=>Math.hypot(q[0]-u,q[1]-w)<q[2]+24)||MDKL.some(q=>Math.hypot(q.x-MDC[0]-u,q.z-MDC[1]-w)<118)||MDS.some(q=>Math.hypot(q.u-u,q.w-w)<78))continue;const j=J[z][(c+(r()<.3?1:0))%J[z].length];MDS.push({u,w,x:MDC[0]+u,z:MDC[1]+w,zn:z,t:j,n:{cakar:3,manta:3,labam:2,banteng:2,raksasa:1}[j],mati:-1e9});c++}});
 MDPOS.forEach((q,i)=>{q.jaga={x:q.x,z:q.z,zn:[0,1,2,3,4][i],t:J[i][0],t2:J[i][1],n:3,mati:-1e9,pos:i,rj:26}});MDKP.forEach((q,i)=>{const z=mdZona(q.x,q.z);q.jaga={x:q.x,z:q.z,zn:Math.min(4,z),t:J[Math.min(4,z)][0],n:2,mati:-1e9,kapsul:i,rj:20}})}

/* ---------- tanda bahaya yang mengikuti lekuk tanah ---------- */
const TDM=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6,uniforms:{u:{value:0},c:{value:new THREE.Color(0xff3b4e)},l:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 q;uniform float u,l;uniform vec3 c;void main(){float e=l>.5?max(step(.94,abs(q.y)),step(.985,q.x)):step(.95,q.x);float a=.15+.3*step(q.x,u)+.55*e;gl_FragColor=vec4(c,a);}'});
function mdTanda(o){const P=[],U=[],I=[],ln=!!o.panjang,A=ln?Math.max(6,Math.ceil(o.panjang/4)):9,B_=ln?6:40;for(let i=0;i<=A;i++)for(let j=0;j<=B_;j++){let x,z;if(ln){const f=o.panjang*i/A,s=(j/B_*2-1)*o.r;x=Math.sin(o.a)*f+Math.cos(o.a)*s;z=Math.cos(o.a)*f-Math.sin(o.a)*s;U.push(i/A,j/B_*2-1)}else{const f=o.r*i/A,a=j/B_*6.2832;x=Math.cos(a)*f;z=Math.sin(a)*f;U.push(i/A,0)}P.push(x,tgM(o.x+x,o.z+z)+.45,z);if(i<A&&j<B_){const k=i*(B_+1)+j;I.push(k,k+1,k+B_+1,k+1,k+B_+2,k+B_+1)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const m=new THREE.Mesh(g,TDM());m.position.set(o.x,0,o.z);m.material.uniforms.l.value=ln?1:0;m.renderOrder=2;m.frustumCulled=false;m.userData.nc=true;scene.add(m);const q=Object.assign({m,t:0},o);MDN.TG.push(q);return q}
const mdBuang=m=>{scene.remove(m);m.geometry.dispose();m.material.dispose()};
const mdTinggi=()=>pl.position.y-tgM(pl.position.x,pl.position.z);
function mdTandaTick(dt){const p=pl.position;MDN.TG=MDN.TG.filter(q=>{if(q.dari&&(q.dari.mati||q.dari.pus>0)){mdBuang(q.m);return false}q.t+=dt;q.m.material.uniforms.u.value=Math.min(1,q.t/q.T);if(q.t<q.T)return true;mdBuang(q.m);if(kenaTanda(q,p)&&mdTinggi()<(q.tinggi||7))mdKena(q.dmg,q);q.jadi&&q.jadi(q);return false})}
// gelombang kejut melingkar: lompat atau terbang untuk menghindar
function mdGelombang(e,v=36,R=130,dmg=e.dmg*.9){const n=72,g=new THREE.BufferGeometry(),P=new Float32Array((n+1)*6),I=[];for(let i=0;i<n;i++){const k=i*2;I.push(k,k+1,k+2,k+2,k+1,k+3)}g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(I);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:e.c,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.frustumCulled=false;m.userData.nc=true;scene.add(m);MDN.GL.push({m,x:e.x,z:e.z,r:e.r*.6,v,R,dmg,e,n})}
function mdGelTick(dt){const p=pl.position;MDN.GL=MDN.GL.filter(q=>{q.r+=q.v*dt;const a=q.m.geometry.attributes.position,A=a.array;for(let i=0;i<=q.n;i++){const w=i/q.n*6.2832,x=q.x+Math.cos(w)*q.r,z=q.z+Math.sin(w)*q.r,y=tgM(x,z);A.set([x,y+.3,z,x-Math.cos(w)*2.6,y+4.6,z-Math.sin(w)*2.6],i*6)}a.needsUpdate=true;q.m.material.opacity=.8*(1-Math.pow(q.r/q.R,3));const d=Math.hypot(p.x-q.x,p.z-q.z);if(!q.kena&&Math.abs(d-q.r)<3.4){if(mdTinggi()<5){q.kena=1;mdKena(q.dmg,{dari:q.e})}else if(d<q.r)q.kena=1}if(q.r<q.R)return true;mdBuang(q.m);return false})}

/* ---------- peluru musuh ---------- */
// bongkah yang dilempar: batu retak dengan celah membara
const batuTT=()=>{if(!MDN.bkh){const S=new Pahat(GFX.r?.15:.08),mt=KULITT({p:'lempeng',sk:.5,tb:1.1,ku:.8,sh:14,u:0xff6a1f,ub:.55,db:0x8d8894,dk:.2});S.el(0,0,0,.82,.7,.76,0x5a5450,{k:.1}).ko(.34,.2,.1,.42,.4,.44,.14,0x4b4643,{k:.12}).ko(-.36,-.12,-.16,.42,.42,.4,.14,0x635c57,{k:.12}).el(.05,-.36,.34,.44,.36,.4,0x4b4643,{k:.12});S.rip=(x,y,z)=>.06*riak(x*3.4,y*3.4,z*3.4);MDN.bkh={geometry:S.jadi(),material:mt}}return MDN.bkh};
function mdPeluru(o){const m=new THREE.Mesh(PLG,GRM[o.c]=GRM[o.c]||new THREE.MeshBasicMaterial({color:o.c,fog:false})),s=glowS(o.c,5,.85);m.scale.setScalar(o.s||1.4);m.add(s);if(o.batu){const b=batuTT();m.geometry=b.geometry;m.material=b.material;m.rotation.set(Math.random()*6,Math.random()*6,0);m.remove(s)}m.position.copy(o.a);m.traverse(q=>q.userData.nc=true);scene.add(m);MDN.P.push(Object.assign({m,t:0,T:6,r:(o.s||1.4)*1.5},o))}
function mdPeluruTick(dt){const p=pl.position,H=RKS[RKA.id].h;MDN.P=MDN.P.filter(q=>{q.t+=dt;const m=q.m.position;if(q.g)q.v.y-=q.g*dt;if(q.belok&&q.t<3.4){_kv.set(p.x,p.y+H*.5,p.z).sub(m).normalize();const v=q.v.length();q.v.normalize().lerp(_kv,Math.min(1,dt*q.belok)).normalize().multiplyScalar(v)}m.addScaledVector(q.v,dt);if(q.batu){q.m.rotation.x+=dt*2;q.m.rotation.z+=dt}if(Math.random()<dt*(GFX.r?7:20))ptk(m.x,m.y,m.z,{c:0xffffff,c1:q.batu?0x6b6458:q.c,t:.5,s:1.4*(q.s||1),s1:.2,a:.8});
  const d=Math.hypot(m.x-p.x,m.z-p.z);if(!q.batu&&d<q.r+3&&m.y>p.y-1&&m.y<p.y+H+1){mdKena(q.dmg,q);impactFX(m.clone(),q.c,3);scene.remove(q.m);return false}if(q.t>q.T||m.y<tgM(m.x,m.z)){impactFX(m.clone(),q.batu?0xd6c3a1:q.c,q.batu?5:2.4);scene.remove(q.m);return false}return true})}

/* ---------- robot terkena ---------- */
function mdKena(d,q){if(!RKA.on||!MDN.on||RKA.kebal>0||MDN.jatuh)return;if(RKA.jaga>.5){if(RKA.t-RKA.jagaT<.32){SFX.block();impactFX(pl.position.clone().setY(pl.position.y+9),0xffe08a,3);floatTxt('SEMPURNA!','#ffe08a',pl.position.clone().setY(pl.position.y+16),4);RKA.en=Math.min(100,RKA.en+25);RKA.kebal=.4;const e=q&&q.dari;if(e&&!e.mati)mdGoyah(e,e.kol?e.mst*.2:e.mst);return}d*=.2;SFX.block()}else{SFX.hurt();RKA.kena=1}
 RKA.hp-=d;RKA.kebal=Math.max(RKA.kebal,.5);MDN.aman=0;floatTxt('-'+Math.round(d),'#fca5a5',pl.position.clone().setY(pl.position.y+15),3.6);impactFX(pl.position.clone().setY(pl.position.y+8),0xff8a5c,2.4);if(RKA.hp<=0)mdJatuh()}

/* ---------- memunculkan titan ---------- */
function mdMuncul(t,x,z,o={}){const D=TTN[t],K=KLS[t],lv=o.lv||mdLv(mdZona(x,z)),f=mdF(lv),H=K?K[2]:D[1],g=t==='sarang'?mdSarangG():monMesh(t),u=t==='sarang'?1:g.userData.h||1,s=t==='ular'?7:H/u;g.scale.setScalar(s);g.traverse(q=>{q.userData.nc=true;if(q.isMesh)q.castShadow=!GFX.r});const y=tgM(x,z);g.position.set(x,y,z);g.rotation.y=Math.random()*6.28;scene.add(g);
 const hp=(K?K[3]:D[2])*f*(o.f||1),e=Object.assign({t,g,s,H,x,z,y,hx:x,hz:z,lv,hp,mhp:hp,dmg:(K?K[4]:D[3]*.8)*mdFs(lv),spd:K?K[5]:D[4],jr:K?0:D[5],c:K?K[6]:D[6],nama:K?K[0]:D[0],kol:!!K,r:H*(K?.36:.32),cd:1+Math.random()*2,st:0,mst:hp*(K?.16:.5),pus:0,kl:0,f:Math.random()*6,jl:0,sisi:Math.random()<.5?1:-1,yw:g.rotation.y,pola:0,pt:Math.random()*9},o);
 const U=g.userData;if(U.inti){const kh=hp*.085;e.inti=U.inti.map(q=>({o:q.o,r:q.r,hp:kh,mhp:kh}))}e.sasar=U.sasar||[{o:g,p:[0,.5,0],r:.5}];if(K){e.tidur=true;if(t==='ular'){e.jj=[];e.mode='putar';e.sd=0}}
 if(!K){const a=new THREE.Sprite(BRG),b=new THREE.Sprite(BRI);a.scale.set(9,.95,1);b.scale.set(8.7,.62,1);a.renderOrder=8;b.renderOrder=9;const q=new THREE.Group();q.add(a,b);q.traverse(m=>m.userData.nc=true);q.visible=false;scene.add(q);e.bg=q;e.br=b}
 MDN.E.push(e);return e}
function mdSarangG(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);kul(b,'mdsrg',.07,MDN.ms=MDN.ms||BATU({sk:1.4,ku:.6}),S=>{S.el(0,.2,0,.72,.34,.72,0x2f4a3a,{k:.14}).el(0,.48,0,.4,.42,.4,0x3b5c46,{k:.16}).el(0,.98,0,.2,.16,.2,0x0b1a12,{neg:1,k:.08});for(let i=0;i<7;i++){const a=i*.9;S.ka([Math.cos(a)*.4,.3,Math.sin(a)*.4],[Math.cos(a)*1.05,-.02,Math.sin(a)*1.05],.14,.05,0x35523f,{k:.1})}S.cat=(x,y,z,C)=>uratT(C,x,y,z,.9,0x86efac,.13)});ker(b,'mdsrk',keras({sh:120}),R=>{for(let i=0;i<9;i++){const a=i*2.4,q=.4+(i%3)*.16;R.ta(sphG(.12,12,9),(x,y)=>[...campur(hexC(0x1c4a3a),hexC(0xa7ffb0),halus(-.08,.1,y)),.6],[Math.cos(a)*q,.52-(i%3)*.12,Math.sin(a)*q])}for(let i=0;i<5;i++){const a=i*1.257;R.ta(tanduk(.8,.08,.7),0xb8d8b0,[Math.cos(a)*.34,.62,Math.sin(a)*.34],[Math.sin(a)*.5,0,-Math.cos(a)*.5])}});g.userData.sasar=[{o:b,p:[0,.45,0],r:.55}];g.userData.pose=t=>{const k=1+Math.sin(t*1.8)*.025;b.scale.set(k,2-k,k)};return g}
/* ---------- badan bergerak ----------
   Satu wadah s untuk pose: kecepatan sungguhan, arah melihat pemain, dorongan pukulan, bobot langkah,
   dan pijakan kaki yang menancap di tanah. */
const poseRaung=u=>KV(u,[[0,0],[.35,1,'e'],[1.6,1],[2.3,0]]);
function mdDebuKaki(e,x,y,z,k){const n=Math.ceil((e.kol?9:4)*k*(GFX.r?.35:1)),h=e.H;for(let i=0;i<n;i++){const a=Math.random()*6.283,q=h*.05;ptk(x+Math.cos(a)*q,y+.4,z+Math.sin(a)*q,{sel:'asap',n:1,c:0xb3adb2,c1:0x5a5560,v:[Math.cos(a)*h*.22,h*.05+Math.random()*2,Math.sin(a)*h*.22],d:1.6,t:.9+h*.012,s:h*.035,s1:h*.11,a:.34,vr:.5})}
 if(e.kol&&k>.3){const d=Math.hypot(x-pl.position.x,z-pl.position.z);if(k>.9)debuKeliling(x,z,e.H*.11);if(d<150&&performance.now()-(MDN.sf||0)>220){MDN.sf=performance.now();if(k>.9)pecahFX(new THREE.Vector3(x,y+1,z),4,9,.55,efWarna(x,z));bunyi('pukul',{v:k>.9?.26:.12,r:e.H>45?.34:.42,acak:.06})}}}
function poseT(e,dt,t,d){const g=e.g,U=g.userData,p=pl.position,G=g.position,W=U.gk,q=e.gs=e.gs||{sp:{},x:G.x,z:G.z,yw:e.yw,tl:e.tidur?1:0,vx:0,vz:0,wy:0,td:e.tidur},sp=q.sp;dt=Math.max(.001,Math.min(.1,dt));
 const h=Math.min(1,dt*9),lp=Math.hypot(G.x-q.x,G.z-q.z)>e.H*2;q.vx+=((lp?0:(G.x-q.x)/dt)-q.vx)*h;q.vz+=((lp?0:(G.z-q.z)/dt)-q.vz)*h;q.wy+=(beda(e.yw,q.yw)/dt-q.wy)*h;q.x=G.x;q.z=G.z;q.yw=e.yw;
 if(q.td&&!e.tidur){q.bg=0}q.td=e.tidur;if(q.bg!==undefined&&(q.bg+=dt)>2.4)q.bg=undefined;
 const f=e.kol?.7:1.5,sn=Math.sin(e.yw),cs=Math.cos(e.yw),A=e.aksi;
 if(e.dorong_){const[a,b,k]=e.dorong_,m=k*(e.kol?1.5:3.6);dorong(sp,'hx',(a*sn+b*cs)*m);dorong(sp,'hz',-(a*cs-b*sn)*m);e.dorong_=null}
 const s={dt,jl:e.jl,f:e.f,v:Math.hypot(q.vx,q.vz),wy:jepit(q.wy,-3,3),k:A?A.k:null,u:A?Math.min(1,A.t/A.T):0,tt:A?A.t/(A.f||1):0,T:A?A.T/(A.f||1):1,mt:e.mt||0};
 s.pus=jepit(pegas(sp,'pus',e.pus>0?1:0,dt,e.kol?.8:1.5,.62),0,1.15);s.tl=jepit(pegas(sp,'tl',e.tidur?1:0,dt,.38,.9),0,1);s.bg=q.bg!==undefined?poseRaung(q.bg):0;
 const L=!e.tidur&&!(e.pus>0)&&!e.mt&&d<230,a=beda(Math.atan2(p.x-G.x,p.z-G.z),e.yw);s.lk=pegas(sp,'lk',L&&Math.abs(a)<2.3?jepit(a,-1,1):0,dt,f*.8,.85);s.lt=pegas(sp,'lt',L?jepit(Math.atan2(G.y+e.H*.72-p.y-8,Math.max(12,d)),-.7,.7):0,dt,f*.8,.85);
 s.hx=jepit(pegas(sp,'hx',0,dt,f,.32),-.6,.6);s.hz=jepit(pegas(sp,'hz',0,dt,f,.32),-.5,.5);s.pd=jepit(pegas(sp,'pd',0,dt,e.kol?1.15:2.1,.4),-.3,.3);
 if(W&&!e.mt){if(e.lompat||e.lh>.1){tapakUlang(W);s.K=null;q.ud=1}
  else if(e.lari&&W.r.length>2||W.S&&e.lari){/* menderap: kaki berputar mengikuti jarak yang ditempuh */tapakUlang(W);const n=W.r.length,P=e.f*(n>2?2.4:1.5);s.K=W.r.map(([x,z],i)=>{const o=n===4?[0,.7,3.0,3.7][i]:W.k[i]*3.14+(i%4)*.4,c=Math.cos(P+o),l=Math.sin(P+o),y=(tgM(G.x+(x*cs+z*sn)*e.s,G.z+(-x*sn+z*cs)*e.s)-G.y)/e.s;return[x,W.h+jepit(y,-.6,.6)+Math.max(0,l)*W.H*1.5,z+c*W.A*1.25,l>0?.7*l:-.2*c]});const c=Math.sin(P*2);if(c>0&&q.dc<=0){dorong(sp,'pd',-.35);mdDebuKaki(e,G.x,G.y,G.z,.8)}q.dc=c;q.ud=1}
  else{if(q.ud){q.ud=0;tapakUlang(W);dorong(sp,'pd',-1.3)}const kd=(s.k==='hentak'||s.k==='gelombang'||s.k==='hantam'||s.k==='sapu')&&W.r.length<9;s.K=tapakT(W,{x:G.x,y:G.y,z:G.z,yw:e.yw,s:e.s,vx:q.vx,vz:q.vz,dt,tn:tgM,diam:kd?W.r.map(()=>1):null,darat:(i,x,y,z,k)=>{dorong(sp,'pd',-k*(e.kol?.42:.6)*(W.r.length>4?.35:1));mdDebuKaki(e,x,y,z,W.r.length>4?k*.4:k)}})}}
 if(e.t==='ular'){const S=e.st2||0;s.buka=e.pus>0?.25:e.tidur?0:e.mode==='selam'?(S>2.3&&S<4.4?1:.1):Math.max(s.bg,A?KV(A.t,[[0,.15],[.65,.45],[.85,1,'o'],[1.9,.9],[2.3,.2]]):.12)}
 U.pose(t/1000+e.pt,s);
 // hantaman anggota badan menggetarkan badan sendiri
 if(A&&!A.hm&&(s.k==='hentak'||s.k==='gelombang'||s.k==='hantam')&&s.u>(s.k==='hantam'?.684:.62)){A.hm=1;dorong(sp,'pd',-1.1)}}
function mdHapus(e){scene.remove(e.g);if(e.bg)scene.remove(e.bg);if(e.sn)scene.remove(e.sn)}

/* ---------- bola sasaran ---------- */
function mdBola(){const L=[],p=pl.position;for(const e of MDN.E){if(e.mati||Math.hypot(e.x-p.x,e.z-p.z)>290)continue;e.g.updateMatrixWorld(true);if(e.inti)e.inti.forEach((q,i)=>{if(!q.mati)L.push({e,i,v:q.o.getWorldPosition(new THREE.Vector3()),r:q.r*e.s*1.25})});for(const q of e.sasar)L.push({e,i:-1,v:new THREE.Vector3(...q.p).applyMatrix4(q.o.matrixWorld),r:q.r*e.s})}MDN.sas=L.filter(s=>s.v.y+s.r>tgM(s.v.x,s.v.z))}

/* ---------- melukai titan ---------- */
function mdLuka(q,d,o={}){const e=q.e;if(e.mati)return;if(e.tidur){e.tidur=false;e.cd=1.6}e.marah=12;let t='',w='#ffffff',sk=3.4;const it=q.i>=0?e.inti[q.i]:null;if(it&&!it.mati){d*=1.6;w='#ffd23f';t=' INTI';sk=4.4}else if(e.inti&&e.inti.some(x=>!x.mati)){d*=.55;w='#b6c2d6'}
 if(e.pus>0){d*=1.5;w='#ffd23f'}else if(!e.kol&&e.t!=='sarang'){const b=Math.abs(beda(Math.atan2(pl.position.x-e.x,pl.position.z-e.z),e.yw));if(e.t==='banteng'&&b<.9){d*=.35;w='#94a3b8';t=' ZIRAH'}else if(b>2.1){d*=1.5;w='#ffb86b';t=' BELAKANG'}}
 d*=.92+Math.random()*.16;if(Math.random()<.1){d*=1.5;w='#ffd23f'}e.hp-=d;e.kl=.14;if(!e.dorong_){const x=e.x-pl.position.x,z=e.z-pl.position.z,l=Math.hypot(x,z)||1;e.dorong_=[x/l,z/l,Math.min(.8,.12+d/e.mst*1.6)]}const v=(o.v||q.v).clone();
 // angka digabung supaya layar tidak penuh saat menembak beruntun
 e.an=(e.an||0)+d;e.ant=e.ant||0;if(performance.now()-e.ant>240||d>90){e.ant=performance.now();floatTxt(Math.round(e.an)+t,w,v,sk*Math.max(1,Math.min(2.6,v.distanceTo(cam.position)/55)));e.an=0}
 mdGoyah(e,d*(o.st||1));if(it&&!it.mati&&(it.hp-=d)<=0){it.mati=true;it.o.visible=false;const x=q.v.clone();impactFX(x,0xffb020,9);burst(x.x,x.y,x.z,GFX.r?14:34,0xffd23f,14);SFX2.boom();e.hp-=e.mhp*.05;e.st=0;mdPusing(e,4.2);const n=e.inti.filter(q=>!q.mati).length;rtoast('💥 Inti hancur!',n?`Tersisa ${n} inti. Ia tersungkur, serang sekarang!`:'Semua inti hancur. Badannya tidak terlindung lagi!')}
 if(e.hp<=0)mdMati(e)}
function mdPusing(e,T){e.pus=T;e.aksi=null;e.snr=null;if(e.t==='ular'){e.mode='putar';e.tk=null;e.jt=0}if(e.sn){scene.remove(e.sn);e.sn=null}e.lari=null;SFX.crit()}
function mdGoyah(e,n){if(e.pus>0||e.t==='sarang')return;e.st+=n;if(e.st>=e.mst){e.st=0;mdPusing(e,e.kol?3.4:1.7)}}
function mdMati(e){e.mati=true;const v=new THREE.Vector3(e.x,e.y+e.H*.45,e.z),n=e.kol?5:1;for(let i=0;i<n;i++)setTimeout(()=>{const a=v.clone().add(new THREE.Vector3((Math.random()-.5)*e.r*1.6,(Math.random()-.5)*e.H*.6,(Math.random()-.5)*e.r*1.6));impactFX(a,i%2?0xffd8a0:e.c,e.kol?11:6);burst(a.x,a.y,a.z,GFX.r?8:20,e.c,e.kol?14:8);SFX2.boom()},i*190);mdHapus(e);if(e.kol)MDN.GL.forEach(q=>{if(q.e===e)q.R=0});if(!e.kol&&RKA.hp<RKA.mhp*.85&&Math.random()<.42||e.kol)for(let i=0;i<(e.kol?3:1);i++)mdJatuhin(e.x+(Math.random()-.5)*10,e.z+(Math.random()-.5)*10);mdEv('mati',e)}
function mdJatuhin(x,z){const m=new THREE.Mesh(DRG,DRM);m.scale.setScalar(2);m.add(glowS(0x4ade80,6,.7));m.position.set(x,tgM(x,z)+3,z);m.traverse(q=>q.userData.nc=true);scene.add(m);MDN.DR.push({m,x,z,t:0})}
function mdDrTick(dt,t){const p=pl.position;MDN.DR=MDN.DR.filter(q=>{q.t+=dt;const d=Math.hypot(p.x-q.x,p.z-q.z);if(d<34&&RKA.hp<RKA.mhp){q.x+=(p.x-q.x)*dt*4.5;q.z+=(p.z-q.z)*dt*4.5}q.m.rotation.y=t/300;q.m.position.set(q.x,tgM(q.x,q.z)+3+Math.sin(t/260)*.5,q.z);if(d<7&&RKA.hp<RKA.mhp){const n=RKA.mhp*.14;RKA.hp=Math.min(RKA.mhp,RKA.hp+n);floatTxt('+'+Math.round(n),'#86efac',p.clone().setY(p.y+15),3.6);SFX.coin();scene.remove(q.m);return false}if(q.t>40){scene.remove(q.m);return false}return true})}

/* ---------- serangan; ev = [saat (detik), kerjakan] ---------- */
const mdMulut=e=>{const m=e.g.userData.mulut;return m?m.getWorldPosition(new THREE.Vector3()):e.t==='ular'?e.g.userData.seg[0].getWorldPosition(new THREE.Vector3()):new THREE.Vector3(e.x+Math.sin(e.yw)*e.r,e.y+e.H*.6,e.z+Math.cos(e.yw)*e.r)};
const mdDuga=(T=.5)=>{const p=pl.position,v=MDN.vp||[0,0];return[p.x+v[0]*T,p.z+v[1]*T]};
function mdLempar(e,x,z,o){const a=mdMulut(e),T=o.T||1.5,v=new THREE.Vector3((x-a.x)/T,(tgM(x,z)-a.y)/T+.5*26*T,(z-a.z)/T);mdPeluru({a,v,g:26,T:T+.6,c:e.c,s:o.s||3,batu:o.batu,dmg:0,r:0});mdTanda({x,z,r:o.r,T,dmg:o.dmg,jadi:q=>{impactFX(new THREE.Vector3(q.x,tgM(q.x,q.z)+2,q.z),e.c,5);SFX2.thud()}})}
function mdSerang(e,k){const p=pl.position,f=e.hp<e.mhp*.4&&e.kol?.82:1,a=Math.atan2(p.x-e.x,p.z-e.z),d=Math.hypot(p.x-e.x,p.z-e.z),ev=[];let T=2,diam=0,fk=1;
 if(k==='hentak'){T=2*f;mdTanda({x:e.x,z:e.z,r:e.kol?e.H*.5+14:15,T:T*.62,dmg:e.dmg*1.2,dari:e,tinggi:e.kol?8:6,jadi:()=>{SFX2.boom();if(e.kol)mdGelombang(e,34,e.r+75,e.dmg*.7);debuTM(e,e.r)}})}
 else if(k==='gelombang'){T=2.2*f;ev.push([T*.62,()=>{SFX2.boom();mdGelombang(e);debuTM(e,e.r)}],[T*.62+.75,()=>mdGelombang(e)])}
 else if(k==='batu'||k==='meriam'){const n=k==='meriam'?1:4;T=n>1?2.6:1.5;for(let i=0;i<n;i++)ev.push([.7+i*.3,()=>{const[x,z]=mdDuga(i?.9:.45),r=i>1?16:0,b=Math.random()*6.3;mdLempar(e,x+Math.cos(b)*r,z+Math.sin(b)*r,{r:n>1?11:9,s:n>1?4.4:2.4,batu:n>1,dmg:e.dmg*(n>1?1:.95),T:n>1?1.55:1.35})}])}
 else if(k==='bola'||k==='kipas'){T=2.3*f;const n=k==='kipas'?7:e.hp<e.mhp*.5?6:4;for(let i=0;i<n;i++)ev.push([k==='kipas'?.9:.7+i*.2,()=>{const b=mdMulut(e),v=new THREE.Vector3(p.x-b.x,p.y+6-b.y,p.z-b.z).normalize();const q=k==='kipas'?(i-3)*.17:(i%2?.5:-.5);v.applyAxisAngle(new THREE.Vector3(0,1,0),q).multiplyScalar(k==='kipas'?44:33);mdPeluru({a:b,v,c:e.c,s:2,dmg:e.dmg*.6,dari:e,belok:k==='kipas'?0:1.25});if(!i)SFX2.charge()}])}
 else if(k==='sinar'){T=4;const q=[p.x,p.y+5,p.z];e.snr={q,t:0};ev.push([1.1,()=>{SFX2.charge()}])}
 else if(k==='sapu'){T=1.9*f;const r=e.H*.42+12,j=e.r+r*.35;mdTanda({x:e.x+Math.sin(a)*j,z:e.z+Math.cos(a)*j,r,T:T*.6,dmg:e.dmg*1.15,dari:e,tinggi:e.H*.55,jadi:q=>{SFX2.swish();impactFX(new THREE.Vector3(q.x,tgM(q.x,q.z)+5,q.z),e.c,7)}})}
 else if(k==='seruduk'||k==='sambar'){const j=Math.min(e.kol?140:85,d+28),w=e.kol?e.r*.62:5.6;T=1.15+j/(e.kol?72:60);diam=1;fk=e.kol?f:1;mdTanda({x:e.x,z:e.z,a,r:w,panjang:j,T:1.05*f,dmg:0,dari:e,tinggi:-1});e.yw=a;ev.push([1.05*f,()=>{e.lari={a,j,v:e.kol?76:62,w};SFX2.boom()}])}
 else if(k==='terkam'&&e.t==='cakar'){T=1.35;diam=1;const j=Math.min(d,30),x=e.x+Math.sin(a)*j,z=e.z+Math.cos(a)*j;mdTanda({x,z,r:8.5,T:.95,dmg:e.dmg,dari:e,tinggi:9});ev.push([.55,()=>{e.lompat={x0:e.x,z0:e.z,x:e.x+Math.sin(a)*Math.max(0,j-6),z:e.z+Math.cos(a)*Math.max(0,j-6),t:0,T:.42}}])}
 else if(k==='terkam'){T=9;e.mode='selam';e.st2=0}
 else if(k==='lingkar'){T=2.4;for(let i=0;i<5;i++)ev.push([.3+i*.36,()=>{const[x,z]=mdDuga(.35);mdTanda({x,z,r:12,T:1.05*f,dmg:e.dmg*.95,tinggi:26,jadi:q=>{const y=tgM(q.x,q.z);sinarFX(new THREE.Vector3(q.x,y,q.z),new THREE.Vector3(q.x,y+70,q.z),e.c,5,.45);SFX2.thud()}})}])}
 else if(k==='panggil'){T=1.8;ev.push([1,()=>{if(MDN.E.filter(q=>!q.kol).length<4)for(let i=0;i<2;i++){const b=a+(i?1.4:-1.4);mdMuncul('manta',e.x+Math.sin(b)*(e.r+16),e.z+Math.cos(b)*(e.r+16),{lv:e.lv,anak:1,marah:30})}}])}
 else if(k==='hantam'){T=1.9;const j=Math.min(d,e.r+9);mdTanda({x:e.x+Math.sin(a)*j,z:e.z+Math.cos(a)*j,r:13,T:1.3,dmg:e.dmg,dari:e,tinggi:13,jadi:q=>{SFX2.thud();impactFX(new THREE.Vector3(q.x,tgM(q.x,q.z)+2,q.z),0xd6c3a1,5)}})}
 e.aksi={k,t:0,T,ev,diam,f:fk};e.cd=T+(e.kol?1.15+Math.random()*.5:1.7+Math.random()*1.5)}
const debuTM=(e,r)=>{for(let i=0;i<(GFX.r?8:22);i++){const a=Math.random()*6.283,x=e.x+Math.cos(a)*r,z=e.z+Math.sin(a)*r;ptk(x,tgM(x,z)+1,z,{c:0xb9b3aa,c1:0x55505a,v:[Math.cos(a)*16,5+Math.random()*7,Math.sin(a)*16],g:7,t:1.2,s:4,s1:8,a:.4})}};
// sinar menyapu: garis tipis dulu, lalu sinar yang mengejar pelan
function mdSinar(e,dt){const S=e.snr,p=pl.position;S.t+=dt;const a=mdMulut(e);if(!e.sn){e.sn=SNB.clone();e.sn.material=cahayaM(e.c);scene.add(e.sn);e.sn.visible=true}
 const v=S.t<1.1?60:e.kol&&e.hp<e.mhp*.5?21:17;const dx=p.x-S.q[0],dy=p.y+4-S.q[1],dz=p.z-S.q[2],l=Math.hypot(dx,dy,dz)||1,s=Math.min(l,v*dt);S.q[0]+=dx/l*s;S.q[1]+=dy/l*s;S.q[2]+=dz/l*s;S.q[1]=Math.max(S.q[1],tgM(S.q[0],S.q[2])+.5);const b=_k4.set(...S.q),nyala=S.t>1.35,w=nyala?3.4+Math.sin(S.t*38)*.25:.3;if(nyala&&S.t%.3<dt)lampuFX(b,e.c,34,1,.4);if(nyala&&S.t%.22<dt)hangusFX(b.x,b.z,5,e.c);e.sn.position.copy(a);e.sn.scale.set(w,w,a.distanceTo(b));e.sn.lookAt(b);e.sn.visible=S.t<1.1||nyala;
 if(nyala){if(Math.random()<dt*30)ptk(b.x,b.y,b.z,{c:0xffffff,c1:e.c,v:[(Math.random()-.5)*16,12,(Math.random()-.5)*16],g:16,t:.7,s:2.8,s1:.2});const H=RKS[RKA.id].h;_kv.set(p.x,p.y+H*.45,p.z);const u=b.clone().sub(a),L=u.length();u.divideScalar(L);const t=Math.max(0,Math.min(L,_kv.clone().sub(a).dot(u)));if(a.clone().addScaledVector(u,t).distanceTo(_kv)<5.4)mdKena(e.dmg*.5,{dari:e})}
 if(S.t>3.7||!e.aksi){scene.remove(e.sn);e.sn=null;e.snr=null}}

/* ---------- Cacing Kristal: kepala bergerak, ruas mengikuti jejaknya ---------- */
function mdUlar(e,dt,t){const p=pl.position,U=e.g.userData,L=e.L;e.hd=e.hd||{x:e.x,y:e.y+4,z:e.z,yw:0,pt:0};const h=e.hd,pr=[h.x,h.y,h.z];
 if(e.pus>0){h.y+=(tgM(h.x,h.z)+5-h.y)*Math.min(1,dt*2)}
 else if(e.mode==='selam'){e.st2+=dt;const q=e.st2;if(q<1.2){h.y-=26*dt;h.x+=Math.sin(h.yw)*20*dt;h.z+=Math.cos(h.yw)*20*dt}else if(!e.tk){const[x,z]=mdDuga(.7);e.tk={x,z,a:Math.atan2(p.x-L.x,p.z-L.z)+(Math.random()-.5)};mdTanda({x,z,r:17,T:1.35,dmg:e.dmg*1.3,dari:e,tinggi:30,jadi:q=>{debuTM({x:q.x,z:q.z},12);SFX2.boom()}})}
  else if(q<2.55){const k=Math.min(1,dt*5);h.x+=(e.tk.x-h.x)*k;h.z+=(e.tk.z-h.z)*k;h.y+=(tgM(e.tk.x,e.tk.z)-24-h.y)*k}
  else if(q<5.1){const u=(q-2.55)/2.55,g0=tgM(e.tk.x,e.tk.z);h.x=e.tk.x+Math.sin(e.tk.a)*u*78;h.z=e.tk.z+Math.cos(e.tk.a)*u*78;h.y=g0-14+Math.sin(u*Math.PI)*62;if(!e.jt&&u>.86){e.jt=1;mdGelombang({x:h.x,z:h.z,r:8,c:e.c,dmg:e.dmg},34,90,e.dmg*.7)}}
  else{e.mode='putar';e.tk=null;e.jt=0;e.aksi=null;e.cd=2.4;e.sd=Math.atan2(h.x-L.x,h.z-L.z)}}
 else{const v=e.tidur?7:e.spd;e.sd+=dt*v/62;const x=L.x+Math.sin(e.sd)*62,z=L.z+Math.cos(e.sd)*62,k=Math.min(1,dt*1.6),dx=x-h.x,dz=z-h.z,l=Math.hypot(dx,dz)||1,s=Math.min(l,v*1.5*dt);h.x+=dx/l*s;h.z+=dz/l*s;const y=tgM(h.x,h.z)+3+Math.sin(e.sd*7)*9;h.y+=(y-h.y)*k}
 const vx=h.x-pr[0],vy_=h.y-pr[1],vz=h.z-pr[2],l=Math.hypot(vx,vy_,vz);if(l>.02){h.yw+=beda(Math.atan2(vx,vz),h.yw)*Math.min(1,dt*7);h.pt+=(-Math.atan2(vy_,Math.hypot(vx,vz))-h.pt)*Math.min(1,dt*7)}
 const J=e.jj;if(!J.length)for(let i=0;i<150;i++)J.push([h.x-Math.sin(h.yw)*i*.9,h.y,h.z-Math.cos(h.yw)*i*.9]);if(Math.hypot(h.x-J[0][0],h.y-J[0][1],h.z-J[0][2])>.8){J.unshift([h.x,h.y,h.z]);if(J.length>260)J.pop()}
 e.g.position.set(h.x,h.y,h.z);e.g.rotation.set(0,0,0);const S=U.seg;S[0].position.set(0,0,0);S[0].rotation.set(h.pt,h.yw,0);let k=0,px=h.x,py=h.y,pz=h.z,ac=0;for(let i=1;i<S.length;i++){const jarak=e.s*(i<8?1.12:.95);let r=jarak;while(k<J.length){const q=J[k],d=Math.hypot(q[0]-px,q[1]-py,q[2]-pz);if(d>=r){const u=r/d,a=px,b=py,c=pz;px+=(q[0]-px)*u;py+=(q[1]-py)*u;pz+=(q[2]-pz)*u;break}r-=d;px=q[0];py=q[1];pz=q[2];k++}const w=S[i-1].position,x=(px-h.x)/e.s,y=(py-h.y)/e.s,z=(pz-h.z)/e.s;S[i].rotation.set(-Math.atan2(w.y-y,Math.hypot(w.x-x,w.z-z)),Math.atan2(w.x-x,w.z-z),0);S[i].position.set(x,y,z)}
 e.x=h.x;e.z=h.z;e.y=h.y;e.yw=h.yw;if(e.mode==='putar'&&!e.tidur&&!(e.pus>0)&&e.tubruk!==1){const s=S[0].getWorldPosition(_kv);if(s.distanceTo(p)<9)mdKena(e.dmg*.6,{dari:e})}}

/* ---------- detak titan ---------- */
function mdTitanTick(dt,t){const p=pl.position;MDN.E=MDN.E.filter(e=>!e.mati);/* saat melawan Kolosus, titan kecil menjauh supaya duelnya adil */KTW.value=t/1000%3600;const duel=MDN.E.some(e=>e.kol&&!e.tidur);for(const e of MDN.E){const d=Math.hypot(p.x-e.x,p.z-e.z),U=e.g.userData;if(e.kl>0)e.kl-=dt;e.marah=Math.max(0,(e.marah||0)-dt);if(e.pus>0)e.pus-=dt;
  if(e.t==='sarang'){U.pose(t/1000);e.g.scale.setScalar(e.s*(1+Math.max(0,e.kl)*.2));if(d<150&&(e.cd-=dt)<0){e.cd=11;const n=MDN.E.filter(q=>q.induk===e).length;if(n<2){const a=Math.random()*6.28,z=mdZona(e.x,e.z);const j=['cakar','manta','labam','manta','cakar','banteng'][z];mdMuncul(j,e.x+Math.cos(a)*15,e.z+Math.sin(a)*15,{induk:e,marah:20,anak:1,f:.7})}}}
  else{const diamK=e.tidur;if(e.kol&&e.tidur&&d<e.L.R*.72){e.tidur=false;e.cd=2.4;mdBangun(e)}
   if(e.kol&&!diamK&&e.hp<e.mhp*(1-.17*((e.nj||0)+1))){e.nj=(e.nj||0)+1;const a=Math.atan2(p.x-e.x,p.z-e.z)+(Math.random()-.5);mdJatuhin(e.x+Math.sin(a)*(e.r+16),e.z+Math.cos(a)*(e.r+16))}const aktif=!diamK&&(e.kol||d<(duel?42:e.marah>0?200:e.pos!==undefined||e.jaga?95:88));
   if(e.aksi){const A=e.aksi;A.t+=dt;while(A.ev.length&&A.ev[0][0]<=A.t){const f=A.ev.shift()[1];f()}if(e.aksi&&A.t>=A.T&&!e.lari&&!(e.t==='ular'&&e.mode==='selam'))e.aksi=null}
   if(e.snr)mdSinar(e,dt);
   if(e.t==='ular'){mdUlar(e,dt,t);if(d<420)poseT(e,dt,t,d);if(!e.tidur&&!e.aksi&&!(e.pus>0)&&(e.cd-=dt)<0){const K=KLS.ular[7];mdSerang(e,K[e.pola++%K.length])}}
   else{const a=Math.atan2(p.x-e.x,p.z-e.z),ter=e.t==='manta'?20+Math.sin(t/900+e.pt)*4:0;let v=0,s=0,ar=a;
    if(!(e.pus>0)&&!diamK){if(e.lari){const L=e.lari,q=Math.min(L.j,L.v*dt);L.j-=q;e.x+=Math.sin(L.a)*q;e.z+=Math.cos(L.a)*q;e.f+=q*.12;if(!L.kena&&Math.hypot(p.x-e.x,p.z-e.z)<L.w+4&&mdTinggi()<(e.kol?e.H*.5:14)){L.kena=1;mdKena(e.dmg*1.2,{dari:e})}if(Math.random()<dt*24)debuTM({x:e.x,z:e.z},2);if(L.j<=0){e.lari=null;e.aksi=null}}
     else if(e.lompat){const L=e.lompat;L.t+=dt;const u=Math.min(1,L.t/L.T);e.x=L.x0+(L.x-L.x0)*u;e.z=L.z0+(L.z-L.z0)*u;e.lh=Math.sin(u*Math.PI)*8;if(u>=1){e.lompat=null;e.lh=0}}
     else if(!e.aksi){if(aktif){const dekat=e.kol?e.r+16:e.jr*(e.jr>40?.62:.7);if(d>dekat)v=1;else if(e.jr>40&&d<dekat*.4&&!e.kol)v=-.7;if(!e.kol&&d<dekat*1.4)s=.5*e.sisi;
        if((e.cd-=dt)<0&&!MDN.jatuh){if(e.kol){const K=KLS[e.t][7];let k=K[e.pola++%K.length];const jauh=d>e.H*.5+26;if(jauh&&(k==='hentak'||k==='sapu'))k=K.find(q=>/sinar|batu|bola|seruduk/.test(q));else if(!jauh&&k==='seruduk')k=K.includes('sapu')?'sapu':'hentak';mdSerang(e,k)}else if(d<e.jr*1.15)mdSerang(e,TTN[e.t][7]==='hantam'&&d>e.r+22?'meriam':TTN[e.t][7])}}
      else{/* berkeliaran di sekitar rumahnya */if((e.wt=(e.wt||0)-dt)<0){e.wt=3+Math.random()*5;const b=Math.random()*6.28,r=Math.random()*30;e.tj=[e.hx+Math.cos(b)*r,e.hz+Math.sin(b)*r]}const dx=e.tj[0]-e.x,dz=e.tj[1]-e.z;if(Math.hypot(dx,dz)>4){v=.35;ar=Math.atan2(dx,dz)}}}
     if(!e.lari&&!e.lompat){const bl=e.aksi?e.aksi.diam?0:/hentak|gelombang|sapu|hantam/.test(e.aksi.k)?.35:1.1:e.kol?.9:3.4;e.yw+=beda(ar,e.yw)*Math.min(1,dt*bl);const w=e.spd*dt;let x=e.x+(Math.sin(e.kol?e.yw:ar)*v+Math.cos(a)*s)*w,z=e.z+(Math.cos(e.kol?e.yw:ar)*v-Math.sin(a)*s)*w;for(const q of MDN.E)if(q!==e){const dx=x-q.x,dz=z-q.z,D=Math.hypot(dx,dz)||1,m=(e.r+q.r)*.8;if(D<m&&!e.kol){x+=dx/D*(m-D)*.2;z+=dz/D*(m-D)*.2}}
      if(e.kol){const D=Math.hypot(x-e.L.x,z-e.L.z);if(D>e.L.R*.8){x=e.L.x+(x-e.L.x)/D*e.L.R*.8;z=e.L.z+(z-e.L.z)/D*e.L.R*.8}}e.f+=Math.hypot(x-e.x,z-e.z)/(e.H*.17);e.x=x;e.z=z}}
    e.jl+=((Math.abs(v)+Math.abs(s)>.1||e.lari?Math.min(1,Math.abs(v)+Math.abs(s)+(e.lari?1:0)):0)-e.jl)*Math.min(1,dt*4);const g=tgM(e.x,e.z)+ter*(e.lari?.25:1)*(e.pus>0?.3:1);e.y+=(g-e.y)*Math.min(1,dt*(ter?2.4:9));e.g.position.set(e.x,e.y+(e.lh||0),e.z);e.g.rotation.y=e.yw;
    if(d<420)poseT(e,dt,t,d)}
   if(e.pus>0&&Math.random()<dt*9)ptk(e.x+(Math.random()-.5)*e.r,e.y+e.H*.9,e.z+(Math.random()-.5)*e.r,{c:0xffd23f,v:[0,3,0],t:.8,s:e.kol?3:1.6})}
  if(e.inti)e.inti.forEach((q,i)=>{if(!q.mati)q.o.rotation.y=t/700+i});
  if(e.bg){const u=e.hp/e.mhp;e.bg.visible=u<.999&&d<170;if(e.bg.visible){e.bg.position.set(e.x,e.y+e.H+3+(e.t==='manta'?1:0),e.z);const k=Math.max(1,d/70);e.bg.scale.setScalar(k);e.br.scale.x=8.7*Math.max(0,u)}}}}
