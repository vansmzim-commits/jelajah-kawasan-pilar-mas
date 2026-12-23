/* ---------- model senjata, armor & kostum ---------- */
const LM2=c=>new THREE.MeshLambertMaterial({color:c});
const MLEATHER=LM2(0x7c4a24),MDLEATHER=LM2(0x4a2b14),MWOODL=LM2(0xc79a5b),MRED=LM2(0xb91c1c),MBLUE=LM2(0x1d4ed8);
const GEMB=new THREE.MeshPhongMaterial({color:0x22d3ee,emissive:0x0e7490,shininess:100,specular:0xffffff});
function P_(g,geo,m,x,y,z,sx=1,sy=1,sz=1,cs=false){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=cs;g.add(o);return o}
// kostum
function cosMesh(id){const g=new THREE.Group();
 if(id==='balon'){const b=P_(g,sphG(0.28,16,12),new THREE.MeshPhongMaterial({color:0xfacc15,specular:0xffffff,shininess:80,emissive:0x3a2a00}),0,0,0,1,1.15,1);P_(g,STARG,MRED,0,0,0.27,0.26,0.26,0.26);P_(g,coneG(0.05,0.07,8),LM2(0xeab308),0,-0.33,0)}
 else if(id==='aura'||id==='aurasalju'||id==='auraemas'){const m=new THREE.MeshBasicMaterial({color:id==='aura'?0xffd23f:id==='auraemas'?0xff9d2e:0x7dd3fc,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const r=P_(g,new THREE.RingGeometry(0.55,0.68,40),m,0,0,0);r.rotation.x=-Math.PI/2;const r2=P_(g,new THREE.RingGeometry(0.8,0.85,40),m,0,0,0);r2.rotation.x=-Math.PI/2;
  if(id==='auraemas')for(let i=0;i<12;i++){const a=i/12*Math.PI*2,s=P_(g,coneG(0.05,0.3,4),m,Math.cos(a)*1.02,0.02,Math.sin(a)*1.02);s.rotation.set(0,-a,-Math.PI/2)}
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const s=P_(g,STARG,m,Math.cos(a)*0.75,0.08,Math.sin(a)*0.75,0.16,0.16,0.16);s.rotation.x=-Math.PI/2}}
 else KOSTUM[id]&&KOSTUM[id](g);
 return g}
/* ---------- kostum rinci (sayap, jubah, mahkota) dirakit dengan TEMPA ---------- */
const KOSTUM=(()=>{const{V,PI,hx,mix,sm,bh,B,lain,mesh}=TEMPA,G=ZIRAH.GY;
 const sayapDua=(g,k,f)=>[-1,1].forEach(s=>{const p=new THREE.Group();p.userData.wing=s;p.add(mesh('k:'+k,f,s<0));g.add(p)});
 // sayap naga: tulang jari dan selaput melengkung di antaranya
 const naga=(kt,tl,t,w)=>T=>{const S0=[.34,.62,-.04],J=[[1.28,.86,-.16],[1.22,.3,-.2],[.92,-.12,-.18],[.5,-.38,-.12],[.05,-.22,-.02]],kr=(A,C,n)=>u=>{const m=[(A[0]+C[0])/2,(A[1]+C[1])/2+n,(A[2]+C[2])/2+.05],q=1-u;return[0,1,2].map(i=>q*q*A[i]+2*q*u*m[i]+u*u*C[i])};
  for(let i=0;i<J.length-1;i++){const a=kr(S0,J[i],.09),b=kr(S0,J[i+1],.06);T.lembar((u,v)=>{const p=a(v),q=b(v),lk=.16*Math.sin(u*PI)*v*v;return[0,1,2].map(k=>p[k]+(q[k]-p[k])*u+(S0[k]-(p[k]+(q[k]-p[k])*u))*lk+(k===2?-.05*Math.sin(u*PI)*v:0))},8,10,kt,{C:[0,0,-9],w})}
  T.lembar((u,v)=>[S0[0]*v*(1-u)+J[4][0]*u*v,S0[1]*v*(1-u)+J[4][1]*u*v,-.03*v],5,5,kt,{C:[0,0,-9],w:(u,v)=>w(u,v*.4)});
  T.kawat([[0,0,.01,.05],[.12,.34,.02,.04],[...S0,.042]],tl,12);J.slice(0,4).forEach((j,i)=>{const f=kr(S0,j,i?.07:.09),L=[];for(let k=0;k<=6;k++)L.push([...f(k/6),.034*(1-k/7.2)]);T.kawat(L,tl,14)});T.kawat([[S0[0],S0[1],0,.04],[.36,.76,.04,.026],[.44,.86,.03,.003]],t,10);T.permata(t,[...S0].map((x,i)=>i===2?.02:x),null,.045);J.slice(0,4).forEach(j=>T.kerucut(t,j,[0,0,-1.2],.018,.08,6))};
 return{
 sayapnaga:g=>sayapDua(g,'naga',naga(bh(0xc51f1a,.1,.5),G.bara.l,G.bara.t,(u,v)=>{const r=Math.abs(Math.sin(u*PI*3+v*2));return[mix(hx(0x5a0a0c),hx(0xff6a24),sm(.1,1,v)*(.55+.45*r)),.05+.45*sm(.75,1,v)]})),
 sayapnebula:g=>sayapDua(g,'nebula',T=>{naga(bh(0x3a1a8a,.3,.3),G.nebula.l,G.nebula.t,(u,v)=>[mix(mix(hx(0x1a1550),hx(0x8a2be0),sm(0,.65,v)),hx(0x5ff0ff),sm(.6,1,v)*(.4+.6*Math.abs(Math.sin(u*5+v*4)))),.18+.5*sm(.4,1,v)])(T);let s=5;const rn=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<22;i++){const x=.3+rn()*.75,y=.75-rn()*.75*(.4+x*.4);T.bintang(G.nebula.ny,[x,y,.0-.14*x+.05],null,.012+rn()*.022,4,.3)}}),
 // sayap peri: empat helai berurat, tepinya bercahaya
 sayap:g=>sayapDua(g,'peri',T=>{const h=(p,r,L,w,a,b)=>T.di(p,[0,0,r],null,q=>{const f=(u,v)=>{const x=u*2-1,e=w*Math.pow(Math.sin(Math.pow(v,.8)*PI*.97+.03),.75);return[x*e+.1*L*Math.sin(v*PI),v*L,-.05*L*x*x+.06*L*Math.sin(v*PI)]};q.lembar(f,12,14,bh(a,.25,.2,.25),{C:[0,0,-9],w:(u,v)=>{const x=Math.abs(u*2-1),k=Math.max(sm(.8,1,x),sm(.88,1,v));return[mix(mix(hx(a),hx(b),v),[1,1,1],k*.7),.22+.5*k]}});[.2,.35,.5,.65,.8].forEach(u=>q.jalur(f,t=>[.5+(u-.5)*Math.min(1,t*1.5),t*.93],t=>.0085*(1-t*.8),.005,B.emas,{n:12,C:[0,0,-9]}));q.tepi(f,'cd',.007,bh(0xeafcff,0,.3,.9),{n:20,C:[0,0,-9]});[[.5,.72],[.3,.6],[.7,.6]].forEach(([u,v])=>{const e=f(u,v);q.permata(bh(0xfff0a8,0,.1,.7),[e[0],e[1],e[2]+.01],null,[.03,.04,.014])})});h([0,.02,0],-.72,1.02,.27,0x57b9ff,0xc78bff);h([0,-.02,-.02],-1.95,.66,.2,0x6fe8d8,0xff9ae0);T.permata(B.emas,[.02,0,.02],null,.05)}),
 jubah:g=>{const f=(u,v)=>{const x=u*2-1,w=.5*(.82+.34*v);return[x*w,-v,-.13*Math.sin(v*1.5)*(1-.35*x*x)-.035*Math.sin(u*PI*7)*(.25+v)]},c=mesh('k:jubah',T=>{const b=bh(0xb0121f,0,.8),k={C:[0,0,9]};T.lembar(f,42,14,b,Object.assign({w:(u,v)=>{const l=.5+.5*Math.sin(u*PI*7),e=Math.abs(u-.5)>.455||v>.94;return[(e?hx(0xf2b93c):mix(hx(0x7a0b14),hx(0xd8202c),l*.8+.1)).map(x=>x*(.85+.15*l)),0]}},k));T.tepi(f,'bcd',.012,B.emas,Object.assign({n:30,nb:60},k));[-1,1].forEach(z=>T.bintang(B.emas,[0,-.42,-.17+z*.012],null,[.17,.1,.05],5,.45));T.dua(q=>q.bintang(B.emas,[.38,-.0,.03],null,[.085,.05,.08],5,.45));T.kawat([[-.38,0,.04,.018],[0,-.05,.05,.02],[.38,0,.04,.018]],B.emas,14)});c.userData.cape=1;g.add(c)},
 mahkota:g=>g.add(mesh('k:mahkota',T=>{T.lembar((u,v)=>{const a=u*2*PI,r=1+.05*v;return[Math.sin(a)*r,-.16+v*.34,Math.cos(a)*r]},40,3,B.emas);[-.16,.18].forEach((y,i)=>T.cincin(i?B.emas:B.emasT,[0,y,0],[PI/2,0,0],1.02+i*.03,.055,44));T.bola(bh(0x9f1239,0,.8),[0,.12,0],null,[.92,.5,.92],18);
  for(let i=0;i<8;i++){const a=i*PI/4,s=Math.sin(a),c=Math.cos(a),b=i%2;T.di([s*1.05,.16,c*1.05],[0,a,0],null,q=>{q.cetak(b?[[-.13,0],[.13,0],[0,.38]]:[[-.2,0],[.2,0],[.11,.24],[.2,.42],[0,.68],[-.2,.42],[-.11,.24]],.07,B.emas);q.bola(b?B.perak:B.emas,[0,b?.42:.76,0],null,.075,10);q.permata([bh(0xe11d48,0,.05,.5),bh(0x22d3ee,0,.05,.5),bh(0x8b5cf6,0,.05,.5),bh(0x34d399,0,.05,.5)][i%4],[0,b?-.14:.28,.05],null,b?[.09,.09,.06]:[.075,.11,.05])})}}))}})();
