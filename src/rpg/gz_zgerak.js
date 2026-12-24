/* =====================================================================
   GERAK v2.15 — gerakan seluruh tubuh: bertarung, jalan, dan lari
   Satu pose = 28 angka (lihat SALUR). Pose dipasang di atas rangka Adela
   memakai kinematika balik: telapak kaki tetap menapak, lutut dan siku
   menekuk sendiri, pinggul dan dada berputar terpisah.
   Arah: [keluar, atas, depan]; "keluar" = menjauhi badan di sisi itu.
   b geser badan (m) · h pinggul · t dada · d kepala [belok, tunduk, miring]
   R/L tangan dari bahu (1 = sepanjang lengan) · w arah senjata
   p/q telapak kanan/kiri (m) · a [jinjit kanan, jinjit kiri, putar badan]
   belok + = ke kiri, tunduk + = ke depan, miring + = ke kanan
   ===================================================================== */
const SALUR={b:0,h:3,t:6,d:9,R:12,L:15,w:18,p:21,q:24,a:27},NSAL=30;
const kePose=(dasar,o)=>{const v=dasar.slice();for(const k in o)if(k in SALUR)o[k].forEach((x,i)=>{v[SALUR[k]+i]=x});return v};
const NOLP=new Array(NSAL).fill(0),TEGAKP=kePose(NOLP,{b:[0,-.02,0],R:[.15,-.93,.12],L:[.15,-.93,.12],w:[0,.35,.9],p:[.11,0,0],q:[.11,0,0]});

/* ---------- memasang pose ke rangka ---------- */
const TLP=new Map();// letak model yang digeser, dikembalikan di awal frame berikutnya
{const f=rpgLepas;rpgLepas=()=>{f();TLP.forEach((s,o)=>{o.position.copy(s[0]);o.quaternion.copy(s[1])});TLP.clear()}}
const pinjam=o=>{if(!TLP.has(o))TLP.set(o,[o.position.clone(),o.quaternion.clone()])};
const _g=Array.from({length:12},()=>new THREE.Vector3()),_gq=Array.from({length:9},()=>new THREE.Quaternion()),_ge=new THREE.Euler(0,0,0,'YXZ'),_gi=new THREE.Quaternion();
function rangka(A){if(A.rk&&A.rk.m===A.m)return A.rk;const n=k=>A.m.getObjectByName(k),K={m:A.m,pv:n('pelvis'),s1:n('spine_01'),s2:n('spine_02'),nk:n('neck_01'),hd:n('head'),S:{}};
 for(const s of['r','l'])K.S[s]={ua:n('upperarm_'+s),la:n('lowerarm_'+s),ha:n('hand_'+s),th:n('thigh_'+s),ca:n('calf_'+s),ft:n('foot_'+s)};
 A.m.updateMatrixWorld(true);const j=(a,b)=>a.getWorldPosition(_g[0]).distanceTo(b.getWorldPosition(_g[1])),r=K.S.r;K.La=j(r.ua,r.la)+j(r.la,r.ha);K.Lk=j(r.th,r.ca)+j(r.ca,r.ft);K.s=K.Lk/.72;return A.rk=K}
const arahkan=(bn,anak,ke)=>{bn.getWorldPosition(_g[8]);anak.getWorldPosition(_g[9]).sub(_g[8]).normalize();_g[10].copy(ke).sub(_g[8]).normalize();_gq[8].setFromUnitVectors(_g[9],_g[10]);tulangQ(bn,_gq[8])};
// dua ruas (lengan/kaki) menuju titik T; H = arah tekukan siku/lutut
function duaRuas(a,b,c,T,H){const A=a.getWorldPosition(_g[2]),B_=b.getWorldPosition(_g[3]),C=c.getWorldPosition(_g[4]),l1=A.distanceTo(B_),l2=B_.distanceTo(C),D=_g[5].copy(T).sub(A),d=Math.max(Math.abs(l1-l2)+.02,Math.min((l1+l2)*.992,D.length()));D.normalize();
 const k=(l1*l1+d*d-l2*l2)/(2*l1*d),P=_g[6].copy(H).addScaledVector(D,-H.dot(D)).normalize(),E=_g[7].copy(A).addScaledVector(D,l1*k).addScaledVector(P,l1*Math.sqrt(Math.max(0,1-k*k))),U=A.clone().addScaledVector(D,d);arahkan(a,b,E);arahkan(b,c,U)}
const eul=(q,v,i,w)=>q.setFromEuler(_ge.set(v[i+1]*w,v[i]*w,v[i+2]*w,'YXZ'));
// H={root,AD,bd}; W 0..1 = seberapa kuat pose menimpa animasi bawaan
function pasangPose(H,V,W=1){const A=H.AD,bd=H.bd;
 if(!A||!A.m.visible){if(!bd)return;pinjam(bd);const L=bd.userData.limbs||[],lg=(i,k,s)=>{const x=V[k]*s,y=V[k+1],z=V[k+2];if(L[i]){L[i].rotation.x=L[i].rotation.x*(1-W)-Math.atan2(z,-y+.001)*W;L[i].rotation.z=L[i].rotation.z*(1-W)+Math.max(-.7,Math.min(.7,x*.7))*W}},kk=(i,k)=>{if(L[i])L[i].rotation.x=L[i].rotation.x*(1-W)-Math.atan2(V[k+2]-V[2],.85)*W};
  lg(2,12,-1);lg(3,15,1);kk(0,21);kk(1,24);const P=bd.userData.pingo;if(P){P.fl[0].rotation.z=-.12-Math.max(0,V[13]+.9)*W;P.fl[1].rotation.z=.12+Math.max(0,V[16]+.9)*W}
  bd.rotation.x+=V[7]*.8*W;bd.rotation.z+=V[8]*W;bd.rotation.y+=V[6]*.5*W;bd.position.x+=V[0]*W;bd.position.y+=Math.max(0,V[1])*W;bd.position.z+=V[2]*.6*W;H.arahW=null;return}
 const K=rangka(A),root=H.root,s=K.s,S=K.S;pinjam(A.m);root.updateMatrixWorld(true);const Y=_gq[0].setFromAxisAngle(_up,root.rotation.y),Yi=_gq[1].copy(Y).invert(),ke=q=>q.premultiply(Y).multiply(Yi);
 // telapak: letak dan arah semula dicatat dulu
 const F={};for(const k of['r','l']){const f=S[k].ft;F[k]={q:f.getWorldQuaternion(new THREE.Quaternion()),p:root.worldToLocal(f.getWorldPosition(new THREE.Vector3()))}}
 A.m.position.x+=V[0]*s*W;A.m.position.y+=V[1]*s*W;A.m.position.z+=V[2]*s*W;A.m.updateMatrixWorld(true);
 const qh=ke(eul(_gq[2],V,3,W)),qt=ke(eul(_gq[3],V,6,W)),qd=ke(eul(_gq[4],V,9,W)),qm=_gq[5].copy(qh).slerp(qt,.5);
 tulangQ(K.pv,qh);tulangQ(K.s1,_gq[6].copy(qh).invert().premultiply(qm));tulangQ(K.s2,_gq[6].copy(qm).invert().premultiply(qt));
 _gq[6].copy(qt).invert().premultiply(qd);_gq[7].identity().slerp(_gq[6],.4);tulangQ(K.nk,_gq[7]);_gq[7].invert().premultiply(_gq[6]);tulangQ(K.hd,_gq[7]);
 [['r',-1,21,27],['l',1,24,28]].forEach(([k,sg,i,j])=>{const b=S[k],r=F[k],T=_g[11].set(sg*V[i]*s,V[i+1]*s,V[i+2]*s);T.y+=.13*s;T.lerp(r.p,1-W);root.localToWorld(T);const hi=new THREE.Vector3(sg*.22,0,1).applyQuaternion(Y);duaRuas(b.th,b.ca,b.ft,T,hi);
  // telapak kembali datar, ditambah jinjit
  b.ft.getWorldQuaternion(_gq[7]).invert();_gi.setFromAxisAngle(_g[6].set(1,0,0).applyQuaternion(Y),V[j]*W);tulangQ(b.ft,_gi.multiply(r.q).multiply(_gq[7]))});
 const qa=_gq[2].copy(qt).multiply(Y);// arah dada di dunia
 [['r',-1,12],['l',1,15]].forEach(([k,sg,i])=>{const b=S[k],T=new THREE.Vector3(sg*V[i],V[i+1],V[i+2]);const l=T.length();if(l>.99)T.multiplyScalar(.99/l);T.multiplyScalar(K.La).applyQuaternion(qa).add(b.ua.getWorldPosition(_g[0]));if(W<1)T.lerp(b.ha.getWorldPosition(_g[0]),1-W);
  duaRuas(b.ua,b.la,b.ha,T,new THREE.Vector3(sg*.75,-.75,-.55).applyQuaternion(qa))});
 H.arahW=W>.5&&(V[18]||V[19]||V[20])?(H.arahV||(H.arahV=new THREE.Vector3())).set(-V[18],V[19],V[20]).applyQuaternion(qa).normalize():null}

/* ---------- pemutar gerakan ---------- */
const LAJU={s:ease,o:u=>1-Math.pow(1-u,3),i:u=>u*u*u,l:u=>u,b:u=>{const c=1.9,x=u-1;return 1+(c+1)*x*x*x+c*x*x}};
// klip: [[detik, perubahan pose, laju]]; $ = kembali ke kuda-kuda dulu
function klipHitung(K,kuda,t){let a=kuda,ta=0,b=kuda,tb=0,lj='s';for(const[tk,o,l]of K){a=b;ta=tb;b=kePose(o.$?kuda:a,o);tb=tk;lj=l||'s';if(tk>=t)break}
 if(t>=tb)return b.slice();const x=(t-ta)/Math.max(.001,tb-ta),u=LAJU[lj](x),v=a.map((p,i)=>p+(b[i]-p)*u);
 // kaki yang berpindah diangkat, bukan digeser
 [21,24].forEach(i=>{const j=Math.hypot(b[i]-a[i],b[i+2]-a[i+2]);if(j>.05&&a[i+1]<.03&&b[i+1]<.03)v[i+1]+=Math.min(.13,j*.4)*Math.sin(Math.PI*x)});return v}

/* ---------- kuda-kuda tiap job ---------- */
const KUDA={
 tinju:{b:[0,-.07,.02],h:[-.25,.05,0],t:[-.35,.14,0],d:[0,.02,0],R:[-.12,-.2,.5],L:[-.1,-.12,.68],p:[.16,0,-.18],q:[.13,0,.16]},
 pendekar:{b:[0,-.08,0],h:[-.3,.04,0],t:[-.4,.12,0],d:[0,.02,0],R:[.02,-.5,.5],L:[.05,-.3,.6],w:[-.15,.75,.65],p:[.17,0,-.22],q:[.14,0,.2]},
 penjaga:{b:[0,-.11,-.02],h:[-.25,.05,0],t:[-.3,.12,0],d:[.05,.02,0],R:[.35,-.5,.15],L:[-.25,-.3,.62],w:[.1,.95,.25],p:[.2,0,-.22],q:[.17,0,.2]},
 pemanah:{b:[0,-.05,-.02],h:[.4,.02,0],t:[.5,.06,0],d:[.05,.03,0],R:[.1,-.55,.65],L:[0,-.5,.42],w:[.15,.95,.2],p:[.12,0,.2],q:[.16,0,-.18]},
 penyihir:{b:[0,-.03,0],h:[-.15,0,0],t:[-.2,-.03,0],d:[0,.04,0],R:[.3,-.45,.5],L:[.1,-.35,.6],w:[.08,1,.08],p:[.14,0,-.1],q:[.11,0,.12]},
 tabib:{b:[0,-.03,0],h:[-.08,0,0],t:[-.1,.04,.02],d:[0,.05,-.03],R:[.25,-.5,.48],L:[-.35,-.35,.42],w:[.05,1,.06],p:[.11,0,-.06],q:[.1,0,.08]},
 ninja:{b:[0,-.19,.02],h:[-.4,.18,0],t:[-.5,.36,0],d:[0,.05,0],R:[.2,-.55,.1],L:[-.3,-.2,.62],w:[.25,-.1,-.95],p:[.22,0,-.28],q:[.17,0,.24]}};
Object.keys(KUDA).forEach(k=>{KUDA[k]=kePose(TEGAKP,KUDA[k])});

/* ---------- gerakan umum ---------- */
const GRK={
 // serangan biasa: kena di detik 0.3
 tinju1:[[.16,{b:[0,-.11,-.05],h:[-.5,.03,0],t:[-.75,.05,.05],R:[.1,-.3,.1],L:[-.1,-.1,.6]}],[.29,{b:[0,-.09,.26],h:[.25,.08,0],t:[.6,.2,-.05],R:[-.25,.02,.98],L:[.05,-.25,.35],q:[.13,0,.42],a:[.5,0,0]},'o'],[.42,{b:[0,-.09,.27],t:[.66,.22,-.05]}],[.8,{$:1}]],
 tinju2:[[.16,{b:[0,-.14,-.02],h:[.3,.08,0],t:[.5,.2,-.1],L:[.15,-.5,.15],R:[-.15,-.1,.55]}],[.29,{b:[0,-.02,.24],h:[-.45,0,0],t:[-.75,-.05,.1],L:[-.3,.35,.8],q:[.13,0,.38],a:[.4,0,0]},'o'],[.42,{b:[0,-.02,.25],L:[-.35,.45,.72]}],[.8,{$:1}]],
 pedang1:[[.18,{b:[0,-.1,-.08],h:[-.55,0,0],t:[-.95,-.08,.12],d:[-.1,.02,0],R:[.45,.45,.1],L:[-.1,-.15,.7],w:[.5,.75,-.5]}],[.25,{b:[0,-.12,.14],t:[-.1,.1,0],R:[.35,.2,.8],w:[.5,.6,.6],q:[.13,0,.42]},'i'],[.32,{b:[0,-.15,.27],h:[.3,.12,0],t:[.75,.3,-.1],R:[-.6,-.35,.6],L:[.45,-.5,-.2],w:[-.8,-.35,.45],a:[.55,0,0]},'o'],[.48,{t:[.85,.32,-.12],R:[-.7,-.5,.42],w:[-.85,-.5,.1]}],[.88,{$:1}]],
 pedang2:[[.18,{b:[0,-.12,-.04],h:[.3,.05,0],t:[.8,.12,-.1],R:[-.7,-.1,.4],L:[.3,-.6,.1],w:[-.8,.4,.1]}],[.25,{b:[0,-.12,.14],t:[.2,.12,0],R:[-.2,-.05,.9],w:[-.5,.2,.85],q:[.13,0,.4]},'i'],[.32,{b:[0,-.11,.25],h:[-.4,.05,0],t:[-.75,.08,.1],R:[.75,.05,.55],L:[.2,-.55,-.1],w:[.9,.25,.2],a:[.4,0,0]},'o'],[.48,{t:[-.85,.05,.12],R:[.85,.15,.3],w:[.85,.45,-.2]}],[.88,{$:1}]],
 pedang3:[[.2,{b:[0,.03,-.06],h:[-.1,-.1,0],t:[-.1,-.25,0],d:[0,.12,0],R:[-.1,.92,.05],L:[-.12,.85,.15],w:[0,.35,-.95],a:[.3,.3,0]}],[.31,{b:[0,-.21,.28],h:[0,.25,0],t:[.05,.6,0],d:[0,-.15,0],R:[-.25,-.35,.8],L:[-.2,-.4,.75],w:[0,-.25,.98],q:[.15,0,.46],a:[.6,0,0]},'i'],[.36,{b:[0,-.23,.28],t:[.05,.66,0]},'o'],[.52,{b:[0,-.21,.28]}],[.95,{$:1}]],
 palu1:[[.2,{b:[0,-.08,-.1],h:[-.6,-.05,0],t:[-1,-.15,.1],R:[.4,.6,-.15],L:[-.2,-.2,.65],w:[.2,.6,-.75]}],[.31,{b:[0,-.2,.26],h:[.35,.2,0],t:[.6,.5,-.05],d:[0,-.1,0],R:[-.4,-.4,.75],L:[.2,-.4,.2],w:[-.3,-.3,.9],q:[.17,0,.45],a:[.6,0,0]},'i'],[.36,{b:[0,-.23,.26],t:[.65,.56,-.05]},'o'],[.55,{b:[0,-.2,.26]}],[1,{$:1}]],
 pisau1:[[.15,{b:[0,-.26,-.06],h:[-.6,.2,0],t:[-.9,.4,0],R:[.4,-.35,-.25],w:[.1,.1,.98]}],[.28,{b:[0,-.24,.38],h:[.3,.2,0],t:[.7,.42,0],R:[-.2,.02,.97],L:[.4,-.4,-.4],w:[-.1,.05,1],q:[.15,0,.55],a:[.8,0,0]},'o'],[.4,{t:[.75,.42,0]}],[.8,{$:1}]],
 pisau2:[[.14,{b:[0,-.24,0],t:[.7,.35,-.1],R:[-.6,.1,.45],w:[-.8,.4,.3]}],[.28,{b:[0,-.23,.32],h:[-.4,.18,0],t:[-.8,.35,.1],R:[.65,-.35,.55],w:[.9,-.2,.3],q:[.16,0,.5],a:[.6,0,0]},'o'],[.42,{t:[-.88,.33,.1]}],[.8,{$:1}]],
 tongkat1:[[.18,{b:[0,-.02,-.08],h:[-.4,-.04,0],t:[-.7,-.12,.06],R:[.35,.25,.2],L:[.05,-.1,.7],w:[.2,.9,-.4]}],[.3,{b:[0,-.1,.22],h:[.2,.1,0],t:[.4,.28,0],R:[-.2,-.15,.92],L:[.35,-.5,.1],w:[-.1,.25,.96],q:[.12,0,.36],a:[.4,0,0]},'o'],[.46,{t:[.44,.3,0]}],[.85,{$:1}]],
 // menembakkan sihir: lepas di detik 0.32
 cast1:[[.16,{b:[0,-.07,-.09],h:[-.4,-.04,0],t:[-.75,-.14,.08],d:[-.05,.02,0],R:[.4,.1,-.1],L:[-.1,-.05,.75],w:[.35,.8,-.45]}],[.31,{b:[0,-.09,.2],h:[.2,.08,0],t:[.5,.2,-.03],R:[-.22,.12,.95],L:[.5,-.25,-.1],w:[0,.45,.9],q:[.12,0,.36],a:[.4,0,0]},'b'],[.6,{b:[0,-.08,.18],R:[-.2,.16,.92]}],[1,{$:1}]],
 semprot:[[.16,{b:[0,-.13,-.04],h:[0,.06,0],t:[0,.02,0],R:[-.3,-.22,.72],L:[-.3,-.3,.78],p:[.17,0,-.26],q:[.15,0,.22]}],[.24,{b:[0,-.15,-.1],t:[.03,-.08,0],R:[-.32,-.15,.85],L:[-.3,-.24,.9]},'o'],[.42,{b:[0,-.14,-.07],t:[.1,0,0]}],[.62,{b:[0,-.15,-.1],t:[-.1,-.05,0]}],[.75,{b:[0,-.12,-.05]}],[1.1,{$:1}]],
 // jurus pintar: petir turun di detik 0.35, ledakan 0.6
 pintar:[[.2,{b:[0,.01,-.05],h:[-.1,-.06,0],t:[-.15,-.25,0],d:[0,-.35,0],R:[.05,.97,.1],L:[.3,-.55,.1],w:[0,1,.1],a:[.35,.35,0]}],[.36,{b:[0,.04,-.04]}],[.52,{b:[0,-.16,.24],h:[.2,.14,0],t:[.45,.32,0],d:[0,-.02,0],R:[-.2,.08,.97],L:[.35,-.4,-.35],w:[0,.2,1],q:[.13,0,.42],a:[.5,0,0]},'b'],[.95,{b:[0,-.15,.22]}],[1.35,{$:1}]],
 minum:[[.25,{t:[-.1,-.02,0],R:[-.38,.05,.45],w:[0,.4,.9],d:[0,.05,0]}],[.45,{b:[0,-.02,-.03],t:[-.1,-.2,0],d:[0,-.42,0],R:[-.42,.3,.4],L:[.35,-.65,.1]}],[.8,{d:[0,-.46,0]}],[.95,{b:[0,-.03,0],t:[0,.02,0],d:[0,.05,0],R:[.35,-.35,.35],L:[-.15,-.1,.55]},'b'],[1.25,{$:1}]],
 pikir:[[.35,{b:[.02,-.03,-.02],h:[.1,0,.03],t:[.1,.05,.04],d:[.12,.12,.12],R:[-.3,-.55,.42],L:[-.38,.02,.42],p:[.13,0,-.04],q:[.12,0,.07]}]],
 salah:[[.25,{b:[0,-.06,-.03],t:[0,.3,0],d:[0,.4,0],R:[.12,-.92,.2],L:[.12,-.92,.2],w:[.1,-.7,.6]}],[.5,{d:[.35,.35,0]}],[.75,{d:[-.35,.35,0]}],[1,{d:[.2,.3,0]}],[1.5,{$:1}]],
 // situasi
 luka1:[[.07,{b:[.03,-.1,-.09],h:[-.1,-.05,.06],t:[-.45,-.24,.12],d:[-.3,-.2,.1],R:[.35,-.5,.35],L:[.3,-.35,.45]},'o'],[.24,{b:[.02,-.14,-.06],t:[-.3,.24,.05],d:[0,.15,0],L:[-.35,-.5,.3]}],[.6,{$:1}]],
 luka2:[[.07,{b:[-.03,-.1,-.09],h:[-.3,-.05,-.06],t:[.35,-.24,-.12],d:[.35,-.2,-.1],R:[.45,-.4,.3],L:[.45,-.4,.2]},'o'],[.24,{b:[-.02,-.14,-.06],t:[0,.24,-.05],d:[0,.15,0],R:[-.2,-.55,.3]}],[.6,{$:1}]],
 lukaberat:[[.09,{b:[0,-.06,-.2],h:[0,-.12,0],t:[-.1,-.5,0],d:[0,-.45,0],R:[.75,.1,.35],L:[.75,.15,.35],p:[.18,0,-.45]},'o'],[.3,{b:[0,-.24,-.28],h:[0,.15,0],t:[0,.55,0],d:[0,.3,0],R:[.4,-.75,.2],L:[-.3,-.55,.3],p:[.2,0,-.55],q:[.16,0,-.02]}],[.55,{b:[0,-.27,-.26],t:[0,.6,.05]}],[.8,{b:[0,-.14,-.12],t:[-.1,.25,0],d:[0,0,0]}],[1.05,{$:1}]],
 tangkis:[[.07,{b:[0,-.16,-.05],h:[-.35,.05,0],t:[-.55,.2,0],d:[.1,.05,0],L:[-.38,.02,.62],R:[.35,-.5,-.05],p:[.2,0,-.3]},'o'],[.2,{b:[0,-.18,-.12],t:[-.5,.05,0],L:[-.4,-.02,.5]},'o'],[.38,{b:[0,-.1,.08],t:[-.2,.2,0],L:[-.1,.02,.85]},'b'],[.7,{$:1}]],
 hindar1:[[.1,{b:[.24,-.24,-.04],h:[-.2,.05,-.12],t:[-.3,.25,-.42],d:[0,0,-.15],R:[.4,-.4,.3],L:[.55,-.45,.1],q:[.42,0,.1]},'o'],[.32,{b:[.27,-.22,-.02]}],[.65,{$:1}]],
 hindar2:[[.12,{b:[0,-.14,-.22],h:[0,-.2,0],t:[0,-.75,0],d:[0,-.35,0],R:[.75,-.3,-.1],L:[.75,-.3,-.1],p:[.18,0,-.34]},'o'],[.34,{b:[0,-.16,-.24],t:[0,-.8,0]}],[.7,{$:1}]],
 // awal pertarungan: berdiri santai, menghunus, masuk kuda-kuda
 masuk:[[0,{b:[0,-.02,0],h:[0,0,0],t:[0,0,0],R:[.12,-.92,.15],L:[.12,-.92,.15],w:[.1,-.6,.8],p:[.11,0,0],q:[.11,0,0]}],[.28,{b:[0,-.08,-.04],t:[.45,.1,-.05],R:[-.65,-.45,.3],L:[-.1,-.6,.35],w:[-.8,.1,-.5]}],[.52,{t:[-.5,-.05,.05],R:[.7,.35,.45],L:[.1,-.3,.6],w:[.6,.8,.2]},'o'],[.95,{$:1},'b']],
 gaya:[[.25,{R:[.1,-.35,.6],w:[-.7,.6,.2],b:[.03,-.06,0]}],[.45,{w:[-.5,-.6,.5]}],[.65,{w:[.6,-.5,.6],b:[-.02,-.08,0]}],[.85,{w:[.5,.7,.4]}],[1.2,{$:1}]],
 kalah:[[.3,{b:[0,-.16,-.05],t:[0,.45,.1],d:[0,.35,0],R:[.25,-.85,.2],L:[-.3,-.6,.3]}],[.75,{b:[0,-.36,.02],h:[0,.12,0],t:[0,.55,0],d:[0,.45,0],R:[.1,-.6,.55],L:[-.2,-.8,.35],w:[0,.98,.1],p:[.12,.02,-.38],q:[.15,0,.26],a:[1.1,0,0]},'i'],[.9,{b:[0,-.35,.02],t:[0,.5,0]},'o']],
 menangtinju:[[.25,{b:[0,-.14,0],t:[0,.2,0],R:[.2,-.4,.4],L:[.2,-.4,.4]}],[.42,{b:[0,.02,0],h:[0,-.04,0],t:[0,-.18,0],d:[0,-.2,0],R:[.3,.9,.1],L:[.3,.9,.1],w:[.1,1,0],p:[.15,0,0],q:[.15,0,0],a:[.3,.3,0]},'b'],[.75,{b:[0,-.05,0],R:[.35,.55,.25],L:[.35,.55,.25],a:[0,0,0]}],[1.05,{b:[0,.02,0],R:[.3,.9,.1],L:[.3,.9,.1],a:[.3,.3,0]}]],
 menangpendekar:[[.25,{b:[0,-.12,0],t:[.4,.15,0],R:[-.5,-.5,.35],w:[-.7,.1,.3]}],[.5,{b:[0,0,0],h:[-.1,-.04,0],t:[-.2,-.16,.04],d:[0,-.25,0],R:[.12,.95,.12],L:[.35,-.55,.05],w:[0,1,.05],p:[.17,0,-.08],q:[.16,0,.1]},'b'],[.95,{b:[0,-.04,0],R:[.15,.8,.3],w:[.1,.95,.2]}],[1.3,{b:[0,0,0],R:[.12,.95,.12],w:[0,1,.05]}]],
 menangpenjaga:[[.3,{b:[0,0,0],t:[-.1,-.1,0],R:[.2,.75,.3],L:[.3,-.6,.2],w:[0,1,0]}],[.5,{b:[0,-.12,0],t:[0,.15,0],R:[.1,-.45,.65],w:[0,-.95,.25],p:[.22,0,0],q:[.22,0,0]},'i'],[.85,{b:[0,-.03,0],t:[0,-.12,0],d:[0,-.12,0],L:[.25,.75,.35]},'b'],[1.25,{L:[.2,.6,.45],b:[0,-.05,0]}],[1.6,{L:[.25,.75,.35],b:[0,-.03,0]}]],
 menangpemanah:[[.3,{b:[0,-.06,0],t:[.2,.08,0],R:[.1,-.5,.6]}],[.55,{b:[0,0,0],h:[.1,0,.05],t:[.15,-.14,.08],d:[0,-.12,.1],R:[.3,.9,.15],L:[.45,-.35,.1],w:[.3,.95,0],p:[.12,0,.02],q:[.14,0,-.04]},'b'],[.95,{R:[.45,.8,.2],t:[.1,-.12,.12]}],[1.35,{R:[.2,.92,.15],t:[.2,-.14,.04]}]],
 menangpenyihir:[[.25,{R:[.4,.1,.6],w:[-.8,.6,0]}],[.45,{R:[.4,.3,.6],w:[.2,-.95,.2]}],[.65,{R:[.4,.5,.5],w:[.9,.3,.1]}],[.85,{b:[0,0,0],t:[0,-.15,0],d:[0,-.22,0],R:[.25,.85,.3],L:[.55,.3,.45],w:[0,1,.05]},'b'],[1.3,{L:[.6,.45,.35],b:[0,-.02,0]}],[1.8,{L:[.55,.3,.45],b:[0,0,0]}]],
 menangtabib:[[.35,{R:[-.1,-.35,.55],L:[-.1,-.3,.55],b:[0,-.02,0],w:[0,1,.05]}],[.7,{h:[0,.18,0],t:[0,.55,0],d:[0,.6,0],b:[0,-.04,-.06]}],[1.1,{t:[0,.55,0]}],[1.5,{h:[0,0,0],t:[0,-.05,0],d:[0,-.05,.08],b:[0,-.02,0],L:[.45,.35,.5]},'s'],[1.8,{L:[.65,.4,.35]}],[2.1,{L:[.4,.42,.5]}]],
 menangninja:[[.2,{b:[0,-.24,0],t:[.5,.35,0],R:[-.5,-.2,.4],w:[-.8,.2,.3]}],[.38,{b:[0,-.03,0],h:[-.2,0,0],t:[-.35,-.05,.05],d:[.25,-.02,0],R:[.45,-.75,.1],L:[-.45,-.1,.5],w:[.5,-.75,-.2],p:[.12,0,-.08],q:[.11,0,.06]},'o'],[1,{L:[-.42,-.05,.5],d:[.25,.12,0]}],[1.3,{d:[.25,-.05,0]}]]};
const ULANG={menangtinju:.45,menangpendekar:.5,menangpenjaga:.9,menangpemanah:.58,menangpenyihir:.88,menangtabib:1.52,menangninja:.4};

/* ---------- 18 jurus: detik di sini mengikuti saat kena di gz_jurus.js ---------- */
const JG={
 pendekar:[// tiga tebasan: 0.14, 0.44, 0.74
  [[.08,{b:[0,-.11,-.05],t:[-.95,-.05,.1],R:[.5,.45,.05],w:[.5,.75,-.4]}],[.16,{b:[0,-.15,.2],h:[.25,.1,0],t:[.7,.28,-.1],R:[-.6,-.35,.6],L:[.4,-.5,-.1],w:[-.85,-.3,.4],q:[.13,0,.38],a:[.5,0,0]},'o'],[.33,{t:[.95,.25,-.1],R:[-.75,-.1,.3],w:[-.85,.35,-.2]}],[.45,{b:[0,-.13,.28],h:[-.4,.06,0],t:[-.8,.12,.1],R:[.75,-.05,.55],L:[.1,-.5,.2],w:[.9,.2,.3]},'o'],[.63,{b:[0,.07,.16],h:[0,-.1,0],t:[0,-.3,0],d:[0,.1,0],R:[-.1,.92,.05],L:[-.12,.86,.12],w:[0,.4,-.9],a:[.5,.4,0]}],[.75,{b:[0,-.24,.34],h:[0,.25,0],t:[.05,.62,0],d:[0,-.12,0],R:[-.25,-.35,.8],L:[-.2,-.4,.75],w:[0,-.25,.98],q:[.16,0,.5],a:[.7,0,0]},'i'],[.98,{b:[0,-.23,.33]}],[1.45,{$:1}]],
  // berputar penuh dengan pedang terentang, menyapu di 0.45
  [[.2,{b:[0,-.2,-.04],h:[-.6,.08,0],t:[-1.1,.15,0],R:[.85,-.15,-.15],L:[-.3,-.3,.5],w:[.95,.1,-.2],a:[0,0,-.4]}],[.48,{b:[0,-.16,.12],h:[.1,.05,0],t:[.2,.1,-.05],R:[.9,-.05,.35],L:[.8,-.1,-.2],w:[1,.05,.1],a:[.6,.3,3.6]},'i'],[.74,{b:[0,-.2,.16],t:[.6,.2,-.08],R:[.35,-.2,.85],w:[.4,0,.9],a:[.3,0,6.283]},'o'],[1,{t:[.7,.24,-.1],R:[-.4,-.4,.7],w:[-.7,-.3,.5]}],[1.4,{$:1,a:[0,0,6.283]}]],
  // menunjuk langit, lalu menghunjam saat pedang raksasa jatuh di 0.47
  [[.24,{b:[0,.05,-.05],h:[0,-.08,0],t:[-.1,-.3,0],d:[0,-.45,0],R:[-.08,.97,.08],L:[.45,.35,.4],w:[0,1,.05],a:[.45,.4,0]}],[.36,{b:[0,.07,-.05]}],[.48,{b:[0,-.32,.24],h:[0,.25,0],t:[0,.6,0],d:[0,-.2,0],R:[-.28,-.5,.65],L:[-.25,-.5,.65],w:[0,-.95,.3],q:[.17,0,.42],p:[.18,0,-.36],a:[.9,0,0]},'i'],[1,{b:[0,-.31,.24],t:[0,.55,0]}],[1.25,{b:[0,-.12,.08],t:[-.1,.05,0],d:[0,0,0]}],[1.7,{$:1}]]],
 penjaga:[// hantaman perisai 0.35
  [[.18,{b:[0,-.18,-.13],h:[-.6,.05,0],t:[-.9,.1,.05],L:[-.45,-.25,.4],R:[.45,-.5,.1],p:[.22,0,-.34]}],[.35,{b:[0,-.16,.36],h:[-.55,.1,0],t:[-.75,.24,.05],d:[.1,0,0],L:[.1,.02,.96],R:[.4,-.55,-.35],q:[.17,0,.58],p:[.2,0,-.1],a:[.6,0,0]},'o'],[.55,{b:[0,-.17,.38]}],[1.1,{$:1}]],
  // benteng: menghentak kaki, menyilang di depan dada
  [[.16,{b:[0,0,0],t:[0,-.08,0],R:[.6,.2,.4],L:[.6,.2,.4],p:[.14,.22,.05],w:[.4,.9,0]}],[.32,{b:[0,-.24,0],h:[0,.04,0],t:[0,.16,0],d:[0,-.04,0],R:[-.45,.02,.5],L:[-.45,-.12,.6],w:[-.3,.95,.1],p:[.3,0,-.05],q:[.28,0,.08]},'i'],[.9,{b:[0,-.22,0],t:[0,.1,0]}],[1.25,{$:1}]],
  // gempa: melompat lalu menghantam tanah di 0.5
  [[.16,{b:[0,-.24,0],t:[0,.3,0],R:[.3,-.6,-.3],L:[.3,-.6,-.3],w:[0,.4,-.9]}],[.34,{b:[0,.3,.06],h:[0,-.1,0],t:[0,-.35,0],d:[0,.1,0],R:[-.05,.92,-.05],L:[-.05,.9,.02],w:[0,.4,-.9],p:[.14,.3,-.1],q:[.13,.34,.08],a:[.7,.7,0]},'o'],[.5,{b:[0,-.36,.16],h:[0,.3,0],t:[0,.75,0],d:[0,-.3,0],R:[-.25,-.6,.65],L:[-.22,-.6,.65],w:[0,-.7,.7],p:[.26,0,-.26],q:[.24,0,.32],a:[.6,0,0]},'i'],[.95,{b:[0,-.34,.16],t:[0,.7,0]}],[1.6,{$:1}]]],
 pemanah:[// dua anak panah, lepas di 0.3 dan 0.52
  [[.22,{b:[0,-.09,-.03],h:[.7,.02,0],t:[1.05,0,-.03],d:[.1,.02,0],R:[.72,.02,.68],L:[-.62,.02,.2],w:[0,1,.04]}],[.29,{L:[-.52,.02,.05]}],[.33,{b:[0,-.09,-.07],L:[.1,.05,-.25],R:[.7,.08,.7]},'o'],[.45,{L:[-.62,.02,.2],b:[0,-.1,-.03]}],[.52,{L:[-.52,.02,.02]}],[.56,{b:[0,-.09,-.08],L:[.15,.08,-.3],R:[.7,.1,.7]},'o'],[.85,{t:[1,0,0]}],[1.4,{$:1}]],
  // membidik langit, lepas di 0.25
  [[.18,{b:[0,-.12,-.05],h:[.6,-.1,0],t:[.95,-.4,0],d:[.1,-.45,0],R:[.6,.55,.55],L:[-.5,.05,.1],w:[0,.8,-.6],q:[.18,0,-.3]}],[.29,{b:[0,-.14,-.1],L:[.2,-.15,-.3]},'o'],[.6,{t:[.8,-.3,0],d:[.1,-.4,0]}],[1,{t:[.6,.05,0],d:[0,.05,0],R:[.2,-.4,.7],L:[.45,.2,.5]}],[1.7,{$:1}]],
  // berlutut, menarik busur lama, lepas di 0.5
  [[.24,{b:[0,-.3,-.02],h:[.7,.03,0],t:[1.05,.02,-.04],d:[.1,.02,0],R:[.72,.06,.68],L:[-.6,.02,.2],w:[0,1,.04],p:[.13,0,.32],q:[.16,.02,-.34],a:[0,1.1,0]}],[.49,{b:[0,-.31,-.06],t:[1.12,-.04,-.05],L:[-.48,.03,-.05]}],[.55,{b:[0,-.28,-.14],t:[1.0,-.16,0],L:[.3,.1,-.4],R:[.7,.2,.7]},'o'],[1.05,{b:[0,-.28,-.1],t:[1,-.08,0]}],[1.7,{$:1}]]],
 penyihir:[// bola api, lepas di 0.32
  [[.15,{b:[0,-.1,-.12],h:[-.5,0,0],t:[-1,-.1,.1],R:[.55,.15,-.35],L:[-.15,0,.8],w:[.5,.6,-.6]}],[.24,{t:[-.4,-.1,0],R:[.5,.75,.2],w:[.2,.95,-.1]}],[.33,{b:[0,-.13,.26],h:[.25,.1,0],t:[.6,.3,-.05],R:[-.2,.1,.97],L:[.55,-.3,-.25],w:[0,.3,.95],q:[.12,0,.44],a:[.55,0,0]},'o'],[.75,{b:[0,-.12,.24]}],[1.4,{$:1}]],
  // badai es: menyapu dari bawah lalu membuka kedua tangan
  [[.16,{b:[0,-.22,-.03],t:[-.5,.4,0],d:[0,-.05,0],R:[-.3,-.8,.3],L:[-.4,-.75,.3],w:[-.5,.5,.6]}],[.34,{b:[0,.02,.05],h:[0,-.06,0],t:[.1,-.25,0],d:[0,-.15,0],R:[.75,.45,.45],L:[.75,.45,.45],w:[.2,1,.1],a:[.35,.35,0]},'b'],[.65,{b:[0,0,.05],R:[.8,.35,.45],L:[.8,.35,.45]}],[.95,{b:[0,-.08,.04],t:[0,.12,0],R:[.4,-.3,.7],L:[.4,-.3,.7]}],[1.5,{$:1}]],
  // meteor: menahan langit, lalu menariknya jatuh sampai 1.15
  [[.24,{b:[0,-.02,-.05],h:[0,-.05,0],t:[0,-.32,0],d:[0,-.45,0],R:[.25,.92,.1],L:[.4,.85,.1],w:[0,1,-.05],p:[.18,0,-.14],q:[.17,0,.12]}],[.55,{b:[.02,-.05,-.06],t:[.12,-.36,0]}],[.85,{b:[-.02,0,-.06],t:[-.1,-.4,0],a:[.3,.3,0]}],[1.13,{b:[0,-.26,.2],h:[0,.2,0],t:[0,.6,0],d:[0,-.15,0],R:[-.1,-.45,.8],L:[.1,-.5,.75],w:[0,-.15,1],q:[.17,0,.36],a:[.6,0,0]},'i'],[1.5,{b:[0,-.24,.2]}],[2.05,{$:1}]]],
 tabib:[// penyembuhan: tangan di dada, lalu membuka ke atas
  [[.25,{b:[0,-.07,0],t:[0,.22,0],d:[0,.35,0],R:[-.25,-.3,.5],L:[-.35,-.25,.45],w:[0,1,.05]}],[.65,{b:[0,.03,0],t:[0,-.2,0],d:[0,-.35,0],R:[.45,.65,.4],L:[.5,.7,.35],a:[.4,.4,0]}],[1,{b:[0,.01,0],R:[.6,.45,.35],L:[.65,.5,.3]}],[1.35,{$:1}]],
  // akar: menekan tanah, lalu mengangkat di 0.5
  [[.26,{b:[0,-.34,.06],h:[0,.2,0],t:[.2,.7,0],d:[0,-.25,0],L:[-.1,-.85,.4],R:[.3,-.3,.55],w:[.1,1,.1],p:[.14,.02,-.32],q:[.15,0,.26],a:[1,0,0]}],[.52,{b:[0,-.05,.05],h:[0,-.04,0],t:[-.1,-.18,0],d:[0,-.05,0],L:[.1,.7,.6],R:[.35,-.1,.6],a:[.2,0,0]},'b'],[.85,{L:[.15,.6,.68]}],[1.35,{$:1}]],
  // cahaya bulan: merentang ke langit, turun di 0.55
  [[.3,{b:[0,.02,-.03],t:[0,-.32,0],d:[0,-.5,0],R:[.5,.8,.1],L:[.6,.75,.1],w:[.1,1,0],a:[.4,.4,0]}],[.45,{b:[0,.04,-.03]}],[.58,{b:[0,-.13,.12],h:[0,.1,0],t:[0,.3,0],d:[0,0,0],R:[-.05,-.1,.92],L:[.1,-.1,.92],w:[0,.7,.7],q:[.13,0,.28],a:[.3,0,0]},'o'],[1.05,{R:[.4,-.1,.8],L:[.5,-.1,.75],t:[0,.05,0],b:[0,-.06,.06]}],[1.65,{$:1}]]],
 ninja:[// empat sabetan: 0.12, 0.29, 0.46, 0.63
  [[.05,{t:[-.9,.35,.05],R:[.6,.2,.05],w:[.6,.6,-.3]}],[.13,{b:[0,-.24,.24],h:[.3,.18,0],t:[.7,.4,-.1],R:[-.55,-.3,.65],L:[.35,-.35,-.2],w:[-.9,-.1,.4],q:[.16,0,.44],a:[.6,0,0]},'o'],[.21,{t:[.9,.35,-.1],R:[-.7,.15,.3],w:[-.8,.5,0]}],[.3,{b:[.04,-.22,.3],h:[-.3,.15,0],t:[-.7,.3,.12],R:[.7,-.25,.5],w:[.95,-.1,.2]},'o'],[.38,{t:[-.5,.45,0],R:[.4,-.75,-.05],w:[.3,-.7,.5]}],[.47,{b:[-.02,-.1,.3],t:[.5,-.05,-.05],R:[-.25,.65,.65],w:[-.2,.9,.4]},'o'],[.55,{b:[0,-.02,.26],t:[-.2,-.15,0],R:[.15,.9,-.05],L:[-.1,.5,.6],w:[0,.4,-.9]}],[.64,{b:[0,-.3,.4],h:[0,.28,0],t:[.2,.62,0],d:[0,-.15,0],R:[-.2,-.4,.8],L:[.5,-.3,-.45],w:[0,-.3,.95],q:[.17,0,.58],a:[.9,0,0]},'i'],[.9,{b:[0,-.29,.39]}],[1.35,{$:1}]],
  // segel tangan, lalu menebar kabut di 0.32
  [[.14,{b:[0,-.17,-.03],t:[0,.15,0],d:[0,.1,0],R:[-.42,-.12,.5],L:[-.4,-.12,.5],w:[0,1,.1]}],[.22,{R:[-.42,.02,.5],L:[-.4,0,.5]}],[.36,{b:[0,-.27,.14],h:[.1,.15,0],t:[.3,.45,0],d:[0,-.1,0],R:[.65,-.2,.7],L:[.7,-.25,.65],w:[.7,.1,.7],q:[.18,0,.4]},'b'],[.7,{b:[0,-.3,-.12],t:[-.2,.4,0],R:[.4,-.5,.2],L:[-.35,-.05,.6],q:[.18,0,.12],p:[.22,0,-.42]}],[1.35,{$:1}]],
  // seribu bayangan: segel, lalu sabetan kilat di tempat dan satu tebasan penutup
  [[.16,{b:[0,-.2,0],t:[0,.15,0],d:[0,.15,0],R:[-.42,.02,.5],L:[-.4,0,.5],w:[0,1,.1]}],[.3,{b:[0,-.3,.05],h:[-.5,.25,0],t:[-.9,.5,0],R:[.5,-.4,-.3],L:[-.3,-.2,.6],w:[.4,.1,-.9]}],[.42,{b:[.1,-.24,.2],t:[.7,.35,-.1],R:[-.6,-.2,.6],w:[-.9,0,.4]},'o'],[.55,{b:[-.08,-.22,.2],t:[-.7,.3,.1],R:[.7,-.2,.5],w:[.95,0,.2]},'o'],[.68,{b:[.08,-.26,.24],t:[.7,.4,-.1],R:[-.55,-.4,.6],w:[-.8,-.4,.4]},'o'],[.81,{b:[-.06,-.15,.24],t:[-.6,.05,.1],R:[.55,.55,.5],w:[.6,.75,.2]},'o'],[1,{b:[0,-.02,.1],h:[0,-.05,0],t:[-.6,-.2,.1],R:[.4,.8,-.1],L:[-.1,.1,.8],w:[.3,.6,-.7]}],[1.18,{b:[0,-.34,.42],h:[.2,.25,0],t:[.8,.55,-.1],d:[0,-.1,0],R:[-.5,-.6,.5],L:[.5,.1,-.5],w:[-.7,-.5,.4],q:[.18,0,.62],p:[.18,0,-.42],a:[1,0,0]},'o'],[1.5,{b:[0,-.33,.42]}],[1.95,{$:1}]]]};
const PANAH_=[[.22,{b:[0,-.08,-.03],h:[.65,.02,0],t:[1,0,-.03],d:[.1,.02,0],R:[.72,.02,.68],L:[-.6,.02,.2],w:[0,1,.04]}],[.3,{L:[-.5,.02,.04]}],[.35,{b:[0,-.08,-.08],L:[.15,.06,-.3],R:[.7,.09,.7]},'o'],[.55,{t:[.95,0,0]}],[.9,{$:1}]];

/* ---------- memilih gerakan ---------- */
const jenisS=id=>{const e=id&&EQBY[id];return !e?'tinju':e.jw||(e.magic?'penyihir':/palu/.test(id)?'penjaga':'pendekar')};
const SERANG_={tinju:['tinju1','tinju2'],pendekar:['pedang1','pedang2','pedang3'],penjaga:['palu1','pedang3'],pemanah:['tongkat1'],penyihir:['tongkat1'],tabib:['tongkat1'],ninja:['pisau1','pisau2','pisau1']};
const acakG=L=>L[Math.random()*L.length|0];
// P={k,t}: nama lama tetap dipakai pemanggilnya; klipnya dipilih sekali di sini. j = jenis senjata
function klipnya(P,j){if(P.kl)return P.kl;const k=P.k;let n;
 if(k==='jurus')return P.kl=JG[P.job][P.i];if(k==='panah')return P.kl=PANAH_;
 if(k==='atk')n=P.pow>1&&j!=='ninja'&&j!=='tinju'&&j!=='penyihir'&&j!=='tabib'?'pedang3':acakG(SERANG_[j]);
 else n={cast:'cast1',spray:'semprot',power:'pintar',drink:'minum',think:'pikir',sad:'salah',hurt:P.q?'lukaberat':acakG(['luka1','luka2']),block:'tangkis',dodge:acakG(['hindar1','hindar2']),cheer:'menang'+j,faint:'kalah',masuk:'masuk',gaya:'gaya'}[k];
 P.nm=n;return P.kl=GRK[n]||null}
/* S = keadaan tiap petarung (pose halus, napas). lelah 0..1, siaga: menunggu serangan */
function gerakPose(S,P,j,dt,o={}){const kd=KUDA[j]||KUDA.pendekar;P.t+=dt;S.n=(S.n||0)+dt;let V;const K=P.k==='ready'?null:klipnya(P,j);
 if(K){const akhir=K[K.length-1][0],u=ULANG[P.nm];let t=P.t;if(u!==undefined&&t>akhir){const r=akhir-u;let q=(t-akhir)%(r*2);t=q<r?akhir-q:u+(q-r)}
  V=klipHitung(K,kd,t);if(P.t>=akhir&&u===undefined&&!/^(think|faint)$/.test(P.k)){P.k='ready';P.kl=null}}
 else V=kd.slice();
 // napas, pindah berat badan, dan tanda lelah
 const L=o.lelah||0,diam=P.k==='ready'?1:P.k==='think'||P.k==='faint'?.8:.25,f=2.3+L*2.2,s1=Math.sin(S.n*f),s2=Math.sin(S.n*1.15+1),kc=j==='ninja'||j==='tinju'?1.7:1;
 V[1]+=(s1*.012*kc-.004-L*.05*diam)*1;V[0]+=s2*.022*diam;V[5]+=s2*.03*diam;V[7]+=(s1*.022*(1+L)+L*.3)*diam;V[10]+=(L*.22-s1*.015)*diam;V[13]+=(s1*.025-L*.12)*diam;V[16]+=(Math.sin(S.n*f+.6)*.03-L*.18)*diam;V[14]+=s2*.02*diam;V[17]+=s1*.02*diam;
 if(o.siaga&&P.k==='ready'){V[1]-=.05;V[7]+=.06;V[2]-=.03;V[16]+=.12;V[13]+=.06}
 // gerak dihaluskan sedikit; tebasan tetap tegas
 if(!S.v)S.v=V.slice();const d=V[29]-S.v[29];if(Math.abs(d)>Math.PI)S.v[29]+=Math.sign(d)*Math.PI*2;const a=1-Math.exp(-dt*(P.k==='ready'?10:26));for(let i=0;i<NSAL;i++)S.v[i]+=(V[i]-S.v[i])*a;return S.v}
// pose pemain sendiri tiap frame
poseTick=function(dt){if(!B||!PA)return;if(B.pj){if(B.pj.k!=='jurus'||B.turn!=='p'||B.over)B.pj=null;else if(PA!==B.pj)PA=B.pj}const S=B.gr||(B.gr={}),L=B.D?B.D.me.vh/DHP:RS.en/enMax(),j=jenisS(RS.eq.w),d=HS>0?dt*.15:dt;
 if(PA.k==='ready'){S.dm=(S.dm||0)+dt;if(S.dm>6&&B.turn==='p'&&!B.busy&&RS.eq.w&&L>.3){S.dm=-Math.random()*4;PA={k:'gaya',t:0}}}else S.dm=0;
 const V=gerakPose(S,PA,j,d,{lelah:B.over?0:Math.max(0,Math.min(1,(.4-L)/.3)),siaga:B.turn==='m'});
 // menghadap sasaran yang dipilih
 let hd=0;const q=B.aim&&!B.aim.dead?B.aim.g.position:null;if(q&&B.busy&&B.turn==='p'){hd=Math.atan2(q.x-B.px,q.z-B.pz)-B.face;hd=Math.atan2(Math.sin(hd),Math.cos(hd))}S.hd=(S.hd||0)+(hd-(S.hd||0))*Math.min(1,dt*10);
 pl.position.x=B.px;pl.position.z=B.pz;pl.rotation.y=B.face+S.hd+V[29];S.mw=Math.min(1,(S.mw||0)+dt*5);pasangPose(DIRI,V,ease(S.mw));B.tg=ujungTangan(DIRI,B.tg);SISA.V=V;SISA.w=1};
// letak tangan dicatat setelah pose dipasang, supaya jurus keluar dari tangan yang terlihat
const SISA={V:null,w:0},ujungTangan=(H,v)=>{const o=bodyPts(H);return(v||new THREE.Vector3()).copy(o.handR).addScaledVector(o.fwd,.3)};
// lawan duel dan yang ditonton
function gerakDuel(a,H,dt){const S=a.gr||(a.gr={}),D=B&&B.D&&B.D.a===a?B.D:null,V=gerakPose(S,a.dPA,jenisS(a.isi&&a.isi.eq.w),HS>0?dt*.15:dt,{lelah:D?Math.max(0,Math.min(1,(.4-D.op.vh/DHP)/.3)):0});a.g.rotation.y=(D?D.of:a.g.rotation.y)+V[29];pasangPose(H,V);a.arahW=H.arahW;a.tg=ujungTangan(H,a.tg)}
// jurus memakai satu gerakan utuh, bukan potongan gerakan serangan biasa
Object.keys(JR).forEach(j=>{JR[j]=JR[j].map((f,i)=>()=>{const T=f();PA={k:'jurus',t:0,job:j,i};B.pj=PA;return T})});

/* =====================================================================
   JALAN & LARI: langkah mengikuti kecepatan sebenarnya, jadi telapak
   tidak lagi meluncur di tanah. S = keadaan per orang.
   ===================================================================== */
const halusS=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)},campurS=(a,b,u)=>a+(b-a)*u;
function langkahPose(S,v,belok,dt){const s=S.s||1,rn=halusS(2.4,5.5,v),sp=halusS(8,13,v),f=campurS(.75+.32*v/s,1.3+.08*v/s,rn),St=campurS(Math.min(.74,.3+v*.24),.82+.06*sp,rn),duty=Math.max(.16,Math.min(.62,St*s*f/Math.max(.3,v)));
 S.f=((S.f||0)+f*dt)%1;S.v=v;const V=NOLP.slice(),ka=[];
 [0,.5].forEach((of,n)=>{const u=(S.f+of)%1,i=n?24:21,dp=St*campurS(.46,.4,rn);let y,z,tk;
  if(u<duty){const k=u/duty,e=halusS(.55,1,k);z=dp-St*k;y=e*campurS(.07,.1,rn);tk=k<.25?campurS(-.32,-.05,rn)*(1-k/.25):e*campurS(.6,.8,rn)}
  else{const k=(u-duty)/(1-duty),e=ease(k);z=dp-St+(St+campurS(.04,.1,rn)*Math.sin(Math.PI*k))*e;y=campurS(.07,.1,rn)*(1-k)*(1-k)+Math.pow(Math.sin(Math.PI*Math.pow(k,.8)),1.2)*campurS(.1,.23+.17*sp,rn);tk=campurS(campurS(.6,.8,rn),campurS(-.32,-.05,rn),halusS(.15,.95,k))+Math.sin(Math.PI*k)*.35*rn}
  V[i]=campurS(.085,.06,rn);V[i+1]=y;V[i+2]=z;V[27+n]=tk;/* v2.40: saat berlari tapak cepat mundur lalu lama mengayun maju; ayunan tangan mengikuti letak tapak itu supaya tetap berlawanan */ka.push(campurS(Math.cos(2*Math.PI*(u-duty*.1)),u<duty?Math.cos(Math.PI*u/duty):-Math.cos(Math.PI*(u-duty)/(1-duty)),rn))});
 const c=ka[0],ayun=Math.cos(4*Math.PI*(S.f-duty/2)),A=campurS(.13,.24,rn);
 V[1]=campurS(-.045+.014*ayun,-.085-.045*ayun,rn);V[0]=campurS(-.026,-.012,rn)*Math.sin(2*Math.PI*(S.f+.02))*1;V[2]=campurS(0,.03,rn);
 V[3]=A*c;V[4]=campurS(.02,.06+.1*sp,rn);V[5]=campurS(.045,.03,rn)*Math.sin(2*Math.PI*S.f);
 const mr=Math.max(-.24,Math.min(.24,-belok*Math.min(v,9)*.012));V[6]=-A*1.15*c;V[7]=campurS(.035,.1+.2*sp,rn)+.015*ayun;V[8]=mr-V[5]*.5;V[5]+=mr*.6;V[9]=Math.max(-.35,Math.min(.35,belok*.08));V[10]=campurS(.03,.04,rn);V[11]=mr*.3;
 // lengan berlawanan dengan kaki; saat lari siku menekuk
 [[12,-c],[15,c]].forEach(([i,q])=>{const m=(q+1)/2;V[i]=campurS(.14,campurS(.24,-.2,m),rn);V[i+1]=campurS(-.9+.07*m,campurS(-.62,-.32+.08*sp,m),rn);V[i+2]=campurS(.06+.33*q,campurS(-.34-.1*sp,.6,m),rn)});return V}
// v kecepatan (m/detik), arah = hadap badan
function langkahTick(H,S,v,arah,dt,udara){if(S.r===undefined)S.r=arah;let bl=arah-S.r;S.r=arah;bl=Math.atan2(Math.sin(bl),Math.cos(bl))/Math.max(dt,.004);S.bl=(S.bl||0)+(Math.max(-6,Math.min(6,bl))-(S.bl||0))*Math.min(1,dt*7);
 const jln=v>.35,k0=S.k||0;S.k=k0+((jln?v:0)-k0)*Math.min(1,dt*(jln?9:7));if(jln&&!S.on){S.on=true;if((S.W||0)<.05)S.f=.02}else if(!jln)S.on=false;S.W=(S.W||0)+((jln?1:0)-(S.W||0))*Math.min(1,dt*(jln?13:udara?16:9));if(S.W<.02){S.W=0;return}
 const A=H.AD&&H.AD.m.visible?H.AD:null;if(A)S.s=rangka(A).s;const V=langkahPose(S,Math.max(.6,S.k),S.bl,dt);
 // mulai jalan condong ke depan, berhenti condong ke belakang
 const pc=Math.max(-.14,Math.min(.14,((jln?v:0)-S.k)*.025));V[7]+=pc;V[4]+=pc*.5;pasangPose(H,V,S.W);H.arahW=null}
const LKU={};let tnh=0,lkDrt=true;
const bisaLangkah=()=>!B&&!swim&&!ACT&&!DRIVE&&!FLY&&!RIDE.on&&!window.__terbang;
window.__lk=()=>!!(AD&&AD.m.visible&&bisaLangkah());
const jauhLk=a=>Math.hypot(a.g.position.x-pl.position.x,a.g.position.z-pl.position.z)>(GFX.r?12:GFX.g?34:18);
window.__lkA=a=>!jauhLk(a)&&!a.dPA&&!(a.isi&&a.isi.naik);
function langkahku(dt,p){if(LKU.x===undefined){LKU.x=p.x;LKU.z=p.z}const v=Math.hypot(p.x-LKU.x,p.z-LKU.z)/Math.max(dt,.001);LKU.x=p.x;LKU.z=p.z;
 if(onG&&!lkDrt&&!B)tnh=1;lkDrt=onG;if(B)return void(LKU.W=0,LKU.k=0,LKU.r=undefined,LKU.on=false);if(!bisaLangkah()){SISA.w=0;LKU.W=0;LKU.k=0;LKU.r=undefined;LKU.on=false;return}
 if(SISA.w>0){DIRI.arahW=null;SISA.w-=dt*3.5;if(SISA.w>0)pasangPose(DIRI,SISA.V,ease(SISA.w));DIRI.arahW=null}
 langkahTick(DIRI,LKU,v>30||!onG?0:v,pl.rotation.y,dt,!onG);
 // mendarat: lutut meredam sebentar
 if(tnh>0){tnh=Math.max(0,tnh-dt*4);if(LKU.W<.3&&AD&&AD.m.visible){const w=Math.sin(tnh*Math.PI);TNHV[1]=-.16*w;TNHV[7]=.18*w;pasangLutut(DIRI,TNHV)}}}
const TNHV=NOLP.slice();
// hanya menurunkan badan; telapak dan tangan tetap di tempat animasi bawaannya
function pasangLutut(H,V){const A=H.AD,K=rangka(A);H.root.updateMatrixWorld(true);const F=['r','l'].map(k=>K.S[k].ft.getWorldPosition(new THREE.Vector3())),hi=new THREE.Vector3(0,0,1).applyAxisAngle(_up,H.root.rotation.y);pinjam(A.m);A.m.position.y+=V[1]*K.s;A.m.updateMatrixWorld(true);['r','l'].forEach((k,i)=>duaRuas(K.S[k].th,K.S[k].ca,K.S[k].ft,F[i],hi))}
// pemain lain: sp = kecepatannya
function langkahTeman(a,H,sp,dt){const S=a.lk||(a.lk={});if(jauhLk(a)||!/^(Idle|Walk|Run)$/.test(a.tgt.a||'Idle')){S.W=0;S.k=0;S.r=undefined;return}S.vv=(S.vv||0)+(sp-(S.vv||0))*Math.min(1,dt*8);langkahTick(H,S,S.vv<.6?0:S.vv,a.g.rotation.y,dt)}

/* =====================================================================
   MONSTER: cara menyerang mengikuti kalimat serangannya
   ===================================================================== */
const seranganM=t=>/putar|gelinding|gulung|kibas|cambuk|lilit|pantul/.test(t)?'putar':/guncang|injak|hentak|getar|tanah|lantai|runtuh/.test(t)?'hentak':/lempar|tembak|hujan|jatuh|tebar|jaring|jerat|panggil|menghujani|sinar|tetes|ledak|turun|bungkus|ruang/.test(t)?'lempar':/sembur|semprot|napas|tiup|hembus|asap|gas|spora|debu|oli|serbuk|asam|cair|cipr|lolong|raung|pekik|dengung|klontang|gelegar|kepak|sedot|setrum|cahaya|dingin|bau/.test(t)?'sembur':'terjang';
// sepasang lengan (atau sayap) dicari dari bentuknya: dua kelompok yang bercermin kiri-kanan
function lenganM(g){const u=g.userData,b=u.body;if(!b||u.isi)return[];if(u.lgn)return u.lgn;const h=(u.h||1.5)/(g.scale.y||1);let best=null;const cek=(p,d)=>{const C=p.children.filter(c=>!c.isMesh);for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const a=C[i].position,c=C[j].position;if(Math.abs(a.x)>.15&&Math.abs(a.x+c.x)<.08&&Math.abs(a.y-c.y)<.1&&Math.abs(a.z-c.z)<.1&&a.y>h*.25){const n=a.y+Math.abs(a.x)*.5-(a.z<-.12?1:0);if(!best||n>best.n)best={n,L:a.x<0?[C[i],C[j]]:[C[j],C[i]]}}}if(d<2)C.forEach(c=>cek(c,d+1))};cek(b,0);return u.lgn=best?best.L:[]}
const simpanQ=o=>{if(!TLG.has(o))TLG.set(o,o.quaternion.clone())};
/* mengembalikan {off,yy,sy,sxz,rx,ry,rz,ln}: maju, naik, regang, miring, putar, lengan */
function gerakMon(m,A,k,jarak,o={}){const r={off:0,yy:0,sy:1,sxz:1,rx:0,ry:0,rz:0,ln:0,lb:0},apung=m.g.userData.float,bs=o.besar?1:0,e=(a,b)=>ease((k-a)/(b-a));
 if(A.k==='roar'){const u=Math.sin(Math.min(1,k/.9)*Math.PI);r.sy=1+u*.1;r.sxz=1+u*.04;r.rx=-u*.22;r.ln=-u*1.6;r.lb=u*.5;r.ry=Math.sin(k*16)*.05*u}
 else if(A.k==='hit'){const u=Math.min(1,k/.6),p=k<.09?k/.09:1-e(.09,.6),z=A.s||(A.s=Math.random()<.5?-1:1),K=A.kb||.7;r.off=-p*.26*K;r.rx=-p*.3*K;r.rz=z*p*.2*K;r.ry=z*p*.35*K;r.sy=1-p*.07;r.sxz=1+p*.04;r.ln=-p*.7;r.lb=p*.5;r.yy=apung?p*.12:0;if(u>=1)A.k='idle'}
 else if(A.k==='atk'){const g=A.g||'terjang',mj=Math.max(0,Math.min(jarak,g==='terjang'?.85+bs*.1:g==='putar'?.75+bs*.1:g==='hentak'?.45:.25)),an=e(0,.34),ln=k<.62?ease((k-.4)/.22):1-e(.72,1.35),tahan=k<.4?an:k<.62?1-ease((k-.4)/.22):0;
  if(g==='terjang'){r.off=-tahan*.3+ln*mj;r.rx=-tahan*.28+ln*.34;r.sy=1-tahan*.12+ln*.04;r.sxz=1+tahan*.06;r.yy=k>.4&&k<.64?Math.sin((k-.4)/.24*Math.PI)*(bs?.18:.32):0;r.ln=-tahan*2+ln*.7;r.lb=tahan*.4}
  else if(g==='putar'){r.off=-tahan*.2+ln*mj;r.ry=-tahan*.8+(k>.36?ease((k-.36)/.55)*Math.PI*2:0);r.rx=ln*.12;r.sy=1-tahan*.08;r.ln=-ln*.5;r.lb=ln*1.1}
  else if(g==='hentak'){const nk=k<.42?e(.12,.42):1-ease((k-.42)/.2),hb=k>.62?Math.exp(-(k-.62)*7):0;r.yy=nk*(bs?.7:.55);r.rx=-nk*.22+ln*.2;r.sy=1+nk*.08-hb*.16;r.sxz=1-nk*.03+hb*.1;r.off=ln*mj;r.ln=-nk*2.4+ln*.4}
  else if(g==='lempar'){r.off=-tahan*.15+ln*mj;r.rx=-tahan*.34+ln*.26;r.ry=-tahan*.35+ln*.15;r.sy=1+tahan*.08;r.yy=apung?tahan*.35:0;r.ln=-tahan*2.7+ln*.3;r.lb=tahan*.35}
  else{const tp=k>.34&&k<1.05?Math.sin((k-.34)/.71*Math.PI):0;r.rx=-tahan*.36+tp*.3;r.sxz=1+tahan*.12-tp*.05;r.sy=1+tahan*.06-tp*.03;r.off=-tahan*.12+tp*mj;r.ln=tp*.5;r.lb=tp*.5+tahan*.3;r.yy=apung?tahan*.2:0}
  if(k>1.35)A.k='idle'}
 else if(A.k==='laugh'){const u=Math.abs(Math.sin(k*5));r.sy=1+u*.06;r.yy=u*.08;r.rx=-.16+Math.sin(k*10)*.05;r.ln=-.7;r.rz=Math.sin(k*2.5)*.06}
 else if(A.k==='wobble')r.rz=Math.sin(k*8)*.14*Math.max(0,1-k);
 else if(A.k==='die'){if(apung){const u=Math.min(1,k/.7);r.yy=-u*u*.3;r.ry=u*2.2;r.rz=u*.7;r.rx=u*.3}else{const u=Math.min(1,k/.5);r.rx=-(u*u)*1.25+(k>.5?Math.sin(Math.min(1,(k-.5)/.18)*Math.PI)*.12:0);r.yy=Math.sin(u*Math.PI)*.12;r.ln=-u*1.6;r.lb=u*.6}const z=k>.62?Math.max(.01,1-(k-.62)/.13):1;r.sy=r.sxz=z}
 if(A.k==='idle'||A.k==='roar'){const l=o.lemah||0,mr=o.marah?1.6:1,q=(m.ph||0)+FT_*mr;r.rz+=Math.sin(q*1.7)*(.035+l*.07);r.rx+=Math.sin(q*2.3)*.03+l*.14;r.ry+=Math.sin(q*.9)*.09;r.ln+=Math.sin(q*2.1)*.16-(o.marah?.5:0)+l*.3}
 if(o.pusing){r.rz+=Math.sin(FT_*3)*.16;r.rx+=Math.cos(FT_*3)*.12;r.ln+=.4}
 return r}
const KUNM=['off','yy','sy','sxz','rx','ry','rz','ln','lb'];
function pasangMon(g,r){const b=g.userData.body;if(!b)return;simpanQ(b);const q=_gq[7].setFromEuler(_ge.set(r.rx,r.ry,r.rz,'YXZ'));b.quaternion.premultiply(q);b.updateMatrix();
 lenganM(g).forEach((o,i)=>{simpanQ(o);o.quaternion.premultiply(_gq[8].setFromEuler(_ge.set(r.ln,0,(i?1:-1)*r.lb,'YXZ')))})}
// sabetan monster di dekat pemain, untuk serangan yang menyentuh badan
function cakarFX(p,dari,c,s=1){const g=new THREE.Group();g.position.copy(p).lerp(dari,.22);g.lookAt(cam.position);g.rotateZ(Math.random()*6);const q=sabit(c,1.05*s,.34);g.add(q.m);q.jalan(g)}
// monster yang berkeliaran: badannya melenggang mengikuti langkah
function jalanMon(m,t){const g=m.g,b=g.userData.body;if(!b||g.userData.float)return;simpanQ(b);const f=t/170+m.ph;b.quaternion.premultiply(_gq[7].setFromEuler(_ge.set(.05,Math.sin(f)*.1,Math.sin(f)*.075,'YXZ')));b.updateMatrix();lenganM(g).forEach((o,i)=>{simpanQ(o);o.quaternion.premultiply(_gq[8].setFromEuler(_ge.set(Math.sin(f)*(i?.5:-.5),0,0,'YXZ')))})}
