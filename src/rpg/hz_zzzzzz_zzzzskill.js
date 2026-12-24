/* =====================================================================
   SKILL KHAS RAKSA — tiap robot punya senjata, dua skill, kelebihan, dan kekurangan sendiri.
     SKD[id]      data robot: peran, kelebihan, kekurangan, kena (pengali kerusakan yang diterima),
                  mel (pengali kuat dan lama tebasan), R (jurus pamungkas), J (skill kedua)
                  badak = [mode robot, mode naga]
     skD(id)      data yang sedang berlaku (NAGA mengikuti wujudnya)
     skMulai(A)   mengganti jurus pamungkas umum dengan jurus khas saat tombol R ditekan
     skDua()      skill kedua, tombol J
     SKL.L        jurus yang sedang berjalan: {t, T, f(dt,s), akhir(s)}; dimajukan skTick, jadi ikut berhenti saat jeda
     fxPasang     bentuk cahaya sesaat (sabit, tiang, pusaran, bulu); bahannya di SKM
   Angka kerusakan adalah pengali mkAtk(). Tidak ada guncangan layar atau kilat layar penuh.
   ===================================================================== */
const SKD={
 garuda:{peran:'Penembak serba bisa',lebih:['Tembakan paling seimbang dan jauh','Skill cepat menjatuhkan satu musuh kuat'],kurang:['Tidak punya serangan area','Lemah kalau dikepung banyak musuh'],kena:1,mel:{k:1,T:1},
  R:{n:'Salvo Cahaya',p:'Salvo',ik:'salvo',cd:13,d:'Semua laras menembak bersama ke sasaran di depan'},
  J:{n:'Sayap Cahaya',p:'Sayap',ik:'sayapc',cd:18,en:20,d:'Sayap cahaya terbuka 7 detik: melaju 45% lebih cepat dan laser tidak panas'}},
 macan:{peran:'Pemburu jarak dekat',lebih:['Paling lincah, cakarnya paling cepat','Jurus pamungkasnya paling cepat terisi'],kurang:['Laser hanya untuk jarak dekat','Menerima 10% kerusakan lebih banyak'],kena:1.1,mel:{k:.9,T:.76},
  R:{n:'Terkaman Kilat',p:'Terkam',ik:'cakar',cd:10,d:'Enam terkaman beruntun dari satu musuh ke musuh lain'},
  J:{n:'Auman Raksasa',p:'Auman',ik:'auman',cd:16,en:22,d:'Auman ke depan membuat musuh pusing, sehingga lebih mudah dilukai'}},
 badak:[{peran:'Benteng dan serangan area',lebih:['Menerima 20% kerusakan lebih sedikit','Peluru dan jurusnya mengenai banyak musuh'],kurang:['Paling lambat di darat','Peluru pelan, sulit mengenai musuh lincah'],kena:.8,mel:{k:1.1,T:1.08},
  R:{n:'Tebasan Naga',p:'Tebasan',ik:'sabit',cd:14,d:'Dua sabit cahaya bersilang melesat menembus semua musuh'},
  J:{n:'Sisik Naga',p:'Sisik',ik:'sisik',cd:22,en:25,d:'Sisik cahaya 6 detik: kerusakan berkurang 65% dan badan diperbaiki'}},
  {peran:'Naga penguasa udara',lebih:['Bebas terbang dan menyembur api','Menerima 10% kerusakan lebih sedikit'],kurang:['Nafasnya lemah untuk musuh jauh','Skill menghabiskan banyak energi'],kena:.9,mel:{k:1,T:1},
  R:{n:'Nafas Naga',p:'Nafas',ik:'nafas',cd:14,d:'Semburan besar yang membakar tanah selama 5 detik'},
  J:{n:'Badai Sayap',p:'Badai',ik:'topan',cd:20,en:30,d:'Pusaran angin api di sekeliling naga melukai semua musuh dekat'}}],
 elang:{peran:'Penembak runduk',lebih:['Jangkauan paling jauh, lasernya menembus','Kebal gelombang kejut dari tanah'],kurang:['Paling rapuh: menerima 20% kerusakan lebih banyak','Laser cepat panas, tebasan lemah'],kena:1.2,mel:{k:.75,T:.95},
  R:{n:'Hujan Bulu Cahaya',p:'Hujan',ik:'bulu',cd:14,d:'Dua puluh bulu cahaya jatuh dari langit ke arah musuh'},
  J:{n:'Mata Elang',p:'Mata',ik:'mata',cd:17,en:18,d:'Menandai satu musuh 9 detik: semua seranganmu ke sana 40% lebih sakit'}},
 gatot:{peran:'Petarung berat',lebih:['Hantaman paling kuat, tebasan 35% lebih sakit','Perisai yang membalas serangan musuh'],kurang:['Tebasan dan tembakan lambat','Skill paling lama terisi dan boros energi'],kena:.95,mel:{k:1.35,T:1.2},
  R:{n:'Hantaman Bintang',p:'Hantam',ik:'meteor',cd:18,d:'Melompat tinggi lalu menghantam tanah dengan ledakan matahari'},
  J:{n:'Perisai Surya',p:'Surya',ik:'surya',cd:24,en:35,d:'Perisai 4 detik menyerap semua serangan, lalu meledakkannya kembali'}}};
const skD=(id=RKA.id)=>id==='badak'?SKD.badak[RKA.on&&RKA.o&&RKA.id===id&&RKA.o.md?1:0]:SKD[id];
RKID.forEach(id=>{RKS[id].sp=skD(id).R.n});NGK.forEach((q,i)=>q.sp=SKD.badak[i].R.n);
Object.assign(IKD,{
 salvo:'<circle cx="12" cy="12" r="2.4"/><path d="M12 9V2M14.800 11l6.200-3M14.800 13l6.200 3M12 15v7M9.200 13L3 16M9.200 11L3 8"/>',
 sayapc:'<path d="M12 20V9M12 12C9 5 5 4 2 4c1 6 4 10 10 11M12 12c3-7 7-8 10-8-1 6-4 10-10 11M5 8l4 4M19 8l-4 4"/>',
 cakar:'<path d="M5 3c0 7 1 12 4 18M11 3c0 7 1 12 3 17M17 3c0 6 1 10 3 14"/>',
 auman:'<path d="M3 9l6-3v12l-6-3zM13 8c2 2 2 6 0 8M16.500 5.500c3.500 4 3.500 9 0 13M20 3c5 5 5 13 0 18"/>',
 sabit:'<path d="M4 3c9 2 14 8 16 18-4-7-9-12-16-18zM20 3C11 5 6 11 4 21c4-7 9-12 16-18z"/>',
 sisik:'<path d="M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5z"/><path d="M4 10c2.700 3 5.300 3 8 0 2.700 3 5.300 3 8 0M8 5.500c1.300 2 2.700 2 4 0 1.300 2 2.700 2 4 0M7.500 16c1.500 1.500 3 1.500 4.500 0 1.500 1.500 3 1.500 4.500 0"/>',
 nafas:'<path d="M2 10h5l3-3M2 14h5l3 3M10 12c4-6 8-7 12-6-2 1-2 3 0 4-2 0-2 3 0 4-2 0-2 3 0 5-4 1-8-1-12-7z"/>',
 topan:'<path d="M3 4h18M5 8h14M7.500 12h10M10 16h6M12 20h2"/>',
 bulu:'<path d="M20 3C12 4 7 9 6 17l-3 4M20 3c0 8-5 13-13 14M7 16l8-8M10 13l5 0M12 10.500V6.500"/>',
 mata:'<path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3"/>',
 meteor:'<path d="M9 21a6 6 0 1 0-6-6 6 6 0 0 0 6 6zM12 9l9-7M15 13l7-6M8 8l5-5"/>',
 surya:'<circle cx="12" cy="12" r="4.500"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'});
const SKL={L:[],o:null,sy:0,sk:0,mt:0,srp:0,mata:null,mtT:0,K:{}},skJeda=()=>skD().R.cd,skLaju=()=>SKL.sy>0?1.45:SKL.mt>0?.5:1;

/* ---------- bahan dan bentuk cahaya ---------- */
const SKV='varying vec2 q;varying vec3 n,v,o;void main(){q=uv;o=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',SKF='varying vec2 q;varying vec3 n,v,o;uniform vec3 c;uniform float k,a,t;',SKO='gl_FragColor=vec4(mix(c,vec3(1.),clamp(w,0.,1.))*b*a,min(1.,b*.72)*a);}';
const SKM={// q = uv, k = kemajuan 0..1, a = kepekatan, b = terang, w = putih
 sabit:'void main(){float e=smoothstep(0.,.16,q.x)*smoothstep(1.,.84,q.x),s=n3(vec3(q.x*9.,q.y*5.+t*7.,t*3.)),l=n3(vec3(q.x*46.,q.y*3.+t*10.,1.));float b=pow(q.y,1.6)*(.55+.6*s)+smoothstep(.86,.98,q.y)*1.1+pow(q.y,3.)*l*.5;b*=e;float w=smoothstep(.8,.97,q.y)*.95;',
 kubahS:'float hx(vec2 p){p.x*=1.1547;p.y+=mod(floor(p.x),2.)*.5;p=abs(fract(p)-.5);return abs(max(p.x*1.5+p.y,p.y*2.)-1.);}void main(){float f=1.-abs(dot(normalize(n),normalize(v))),h=hx(vec2(q.x*30.,q.y*13.)),r=n3(o*3.+vec3(0.,-t*1.4,0.)),p=fract(q.y*1.5-t*.55);float g=1.-smoothstep(.04,.16,h);float b=pow(f,2.4)*1.15+g*(.22+.5*r+.6*smoothstep(.8,1.,p))+.05;float w=pow(f,5.)*.8+g*smoothstep(.86,1.,p)*.7;',
 kubahN:'void main(){float f=1.-abs(dot(normalize(n),normalize(v)));vec2 p=vec2(q.x*34.,q.y*20.);float r=floor(p.y);p.x+=mod(r,2.)*.5;vec2 g=vec2(fract(p.x)-.5,fract(p.y));float d=length(vec2(g.x*1.15,g.y-1.)),e=smoothstep(.12,.0,abs(d-.78)),s=n3(vec3(floor(p.x),r,floor(t*1.6)));float y=fract(q.y-t*.35);float b=pow(f,2.2)*1.05+e*(.28+.45*f+.7*smoothstep(.82,1.,y))+smoothstep(.72,1.,s)*(1.-d)*.45+.04;float w=pow(f,5.)*.7+e*smoothstep(.85,1.,y)*.7;',
 sayap:'void main(){float N=7.,i=floor(q.x*N),x=fract(q.x*N)-.5,m=n3(vec3(i*3.1,q.y*4.-t*5.,t)),l=.72+.28*fract(sin(i*12.9)*43.7),y=q.y/l,W=.5*pow(max(0.,1.-y),.55)*smoothstep(0.,.12,q.y+.05);float d=abs(x)/max(W,.001);float b=(1.-smoothstep(.55,1.,d))*(.45+.55*m)*(1.-.35*y)+(1.-smoothstep(.0,.22,d))*.55;b*=step(y,1.);b*=1.-smoothstep(k-.12,k,q.y);float w=(1.-smoothstep(0.,.3,d))*(1.-y)*.9;',
 tiang:'void main(){float s=n3(vec3(q.x*22.,q.y*5.-t*9.,t)),m=n3(vec3(q.x*60.,q.y*3.-t*14.,3.)),f=abs(dot(normalize(n),normalize(v)));float b=(.35+.7*s+.35*m)*(1.-smoothstep(.25,1.,q.y))*smoothstep(0.,.5,f)*(1.-k);float w=smoothstep(.55,1.,f)*(1.-q.y)*.85;',
 pusaran:'void main(){float g=q.x*6.283,s=n3(vec3(cos(g-t*5.+q.y*5.)*2.6,sin(g-t*5.+q.y*5.)*2.6,q.y*5.-t*2.)),l=fract(q.x*3.+q.y*2.2-t*1.7),e=smoothstep(.0,.5,l)*smoothstep(1.,.86,l);float b=(e*.8+smoothstep(.45,.8,s)*.75)*smoothstep(0.,.08,q.y)*(1.-smoothstep(.55,1.,q.y));b*=smoothstep(0.,.12,k)*(1.-smoothstep(.75,1.,k));float w=smoothstep(.7,.86,l)*e*.75;',
 bulu:'void main(){float x=abs(q.x*2.-1.),y=q.y,W=pow(max(0.,sin(3.1416*pow(y,.6))),.8);float r=n3(vec3((x+y*1.6)*14.,y*3.,0.)),d=x/max(W,.01);float b=(1.-smoothstep(.75,1.,d))*(.5+.5*r)+(1.-smoothstep(0.,.14,x))*.9;b*=smoothstep(0.,.03,y)*smoothstep(1.,.97,y);float w=(1.-smoothstep(0.,.3,d))*.85;'};
const skBahan=(j,c)=>new THREE.ShaderMaterial(Object.assign({},EFBMk,{side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color(c)},k:{value:0},a:{value:1},t:EFT},vertexShader:SKV,fragmentShader:EFN+SKF+SKM[j]+SKO}));
// permukaan dari fungsi (u,v) → titik
function skPermukaan(nu,nv,f){const P=[],U=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){P.push(...f(i/nu,j/nv));U.push(i/nu,j/nv);if(i<nu&&j<nv){const a=j*(nu+1)+i;I.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g}
const SKG={
 sabit:()=>skPermukaan(48,6,(u,v)=>{const a=(u*2-1)*1.45,l=.5*Math.pow(Math.cos(a/1.45*1.5708),.8)+.01,r=1-l*(1-v);return[Math.sin(a)*r,0,Math.cos(a)*r-.35]}),
 kubah:()=>new THREE.SphereGeometry(1,40,26),
 sayap:()=>skPermukaan(42,14,(u,v)=>{const a=.28+u*1.75,L=1.12-.42*Math.abs(u-.32),r=.06+v*L;return[Math.sin(a)*r,Math.cos(a)*r,-.16*v*v-.1*u]}),
 tiang:()=>new THREE.CylinderGeometry(.62,1,1,36,8,true).translate(0,.5,0),
 pusaran:()=>skPermukaan(44,16,(u,v)=>{const a=u*6.283,r=.62+.5*v*v+.05*Math.sin(v*9);return[Math.cos(a)*r,v,Math.sin(a)*r]}),
 bulu:()=>{const g=skPermukaan(2,14,(u,v)=>[(u-.5)*.24,0,v]),h=g.clone().rotateZ(1.5708),P=[...g.attributes.position.array,...h.attributes.position.array],U=[...g.attributes.uv.array,...h.attributes.uv.array],I=[...g.index.array],n=g.attributes.position.count,k=new THREE.BufferGeometry();k.setAttribute('position',new THREE.Float32BufferAttribute(P,3));k.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));k.setIndex(I.concat(I.map(i=>i+n)));k.computeVertexNormals();return k}};
// bentuk dipakai ulang dari kolam; f(m,k,dt) menggerakkannya tiap bingkai, T = 0 berarti sampai dilepas
const SKFX=[],SKKL={};
function fxPasang(g,b,c,T,f,ayah){const kn=g+b,L=SKKL[kn]=SKKL[kn]||[];let m=L.find(q=>!q.pakai);if(!m){m=new THREE.Mesh(gget('sk-'+g,SKG[g]),skBahan(b,c));m.userData.nc=true;m.frustumCulled=false;m.renderOrder=6;L.push(m)}m.pakai=1;m.t=0;m.T=T;m.f=f;m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.setScalar(1);const u=m.material.uniforms;u.c.value.setHex(c);u.k.value=0;u.a.value=1;m.visible=true;(ayah||scene).add(m);f&&f(m,0,0);SKFX.push(m);return m}
function fxLepas(m){if(!m||!m.pakai)return;m.pakai=0;m.visible=false;m.parent&&m.parent.remove(m);const i=SKFX.indexOf(m);if(i>=0)SKFX.splice(i,1)}
function fxTick(dt){for(const m of SKFX.slice()){m.t+=dt;const k=m.T?m.t/m.T:0;if(m.T&&k>=1){fxLepas(m);continue}if(m.T)m.material.uniforms.k.value=k;m.f&&m.f(m,k,dt)}}
const fxTiang=(v,R,H,c,T=.7)=>fxPasang('tiang','tiang',c,T,(m,k)=>{m.position.set(v.x,kdTanah(v.x,v.z)-.5,v.z);const e=1-Math.pow(1-k,3);m.scale.set(R*(.45+.55*e),H*(.6+.4*e),R*(.45+.55*e))});

/* ---------- alat bantu serangan ---------- */
const skRun=(T,f,akhir)=>{const s={t:0,T,f,akhir};SKL.L.push(s);return s};
// tiap musuh hanya terkena sekali; bagian inti didahulukan
function skArea(v,R_,d,o={},kena){const L=new Map();for(const s of kdBola()){if(s.e.mati||kena&&kena.has(s.e))continue;const j=s.v.distanceTo(v)-s.r;if(j>R_||o.arah!==undefined&&Math.abs(beda(sudutKe(s.v.x,s.v.z),o.arah))>o.lebar)continue;const q=L.get(s.e);if(!q||s.i>=0&&q.s.i<0||j<q.j&&!(q.s.i>=0&&s.i<0))L.set(s.e,{s,j})}L.forEach(({s,j})=>{kena&&kena.add(s.e);kdLuka(s,d*(1-(o.pudar??.4)*Math.max(0,j)/R_),{st:o.st||1,v});o.tiap&&o.tiap(s)});return L.size}
function skPusing(e,T){if(e.mati||e.pus>0||e.t==='sarang')return;if(MDN.on)e.kol?mdGoyah(e,e.mst*.45):mdPusing(e,T);else if(e.boss)goyah(e,(e.mst||0)*.45);else{e.pus=T;e.aksi=null}}
const skDepan=(j,y=0)=>new THREE.Vector3(pl.position.x+Math.sin(pl.rotation.y)*j,pl.position.y+y,pl.position.z+Math.cos(pl.rotation.y)*j);
const skHadap=(v,dt,k=14)=>{pl.rotation.y+=beda(sudutKe(v.x,v.z),pl.rotation.y)*Math.min(1,dt*k)};
// percikan yang mengalir masuk ke satu titik saat robot mengumpulkan tenaga
function skKumpul(v,R_,c,n){for(let i=banyak(n);i--;){const a=Math.random()*6.283,b=Math.random()*2-1,q=Math.sqrt(1-b*b),x=Math.cos(a)*q*R_,y=b*R_,z=Math.sin(a)*q*R_;ptk(v.x+x,v.y+y,v.z+z,{sel:'garis',c:0xffffff,c1:c,v:[-x*3.4,-y*3.4,-z*3.4],t:.28,s:1,s1:.3})}}

/* ---------- jurus pamungkas ---------- */
function skSalvo(A){const id=RKA.id,h=RKS[id].h,gl=RKS[id].w[3],q0=A.q,s=skRun(1.7,(dt,s)=>{const p=pl.position,q=tbSegar(q0),tj=q?q.v:KDL.titik;skHadap(tj,dt);const y=pl.rotation.y,C=Math.cos(y),S=Math.sin(y),lr=(x,t,z)=>new THREE.Vector3(p.x+C*x*h+S*z*h,p.y+t*h,p.z-S*x*h+C*z*h),M=[[.3,.82,.1,0xffd24a],[-.3,.82,.1,0xffd24a],[.15,.5,.16,0xff5570],[-.15,.5,.16,0xff5570]];
  if(s.t<.5){if(!KKP.dalam)M.forEach(m=>{const v=lr(m[0],m[1],m[2]);skKumpul(v,4,m[3],GFX.r?.4:1.6);ptk(v.x,v.y,v.z,{c:0xffffff,c1:m[3],t:.07,s:4*s.t+.6,s1:2.6*s.t})});return}
  if(s.n>=5||s.t<.5+s.n*.24)return;const L=kdRudal().filter((a,i,L)=>L.findIndex(b=>b.e===a.e&&b.i===a.i)===i);if(q){const i=L.findIndex(a=>a.e===q.e&&a.i===q.i);if(i>=0)L.splice(i,1);L.unshift(q)}const v0=s.n++,semua=[{v:kdLaras(),c:gl,w:.95}].concat(M.map(m=>({v:lr(m[0],m[1],m[2]),c:m[3],w:.6})));
  semua.forEach((m,i)=>{const t=L.length?L[(i+v0)%L.length]:null,b=t?t.v.clone():KDL.titik.clone().add(new THREE.Vector3((Math.random()-.5)*9,(Math.random()-.5)*4,(Math.random()-.5)*9));laserFX(m.v,b,m.c,m.w,.23);kilatLaras(m.v,b.clone().sub(m.v).normalize(),m.c,i?6:11);impactFX(b,m.c,i?2.6:4.2);if(t)kdLuka(t,mkAtk()*.27,{st:.7})});
  const g=rgGk();if(g){dorong(g.sp,'rc',6);dorong(g.sp,'pd',-1.4)}if(!GFX.r)debuKeliling(p.x,p.z,5);kejutFX(p.x+S*6,p.y+h*.6,p.z+C*6,7,gl,.25,1);bunyi('semprot',{v:.55,r:.72,acak:.06});bunyi('pukul',{v:.35,r:1.3})});s.n=0;RKA.A={j:'berat',t:0,T:1.75,u:0}}
function skTerkam(A){const gl=RKS.macan.w[3],h=RKS.macan.h,s=skRun(3,(dt,s)=>{const p=pl.position;RKA.kebal=Math.max(RKA.kebal,.3);if(!s.H){if(s.n>=6)return void(s.t=s.T);let L=tbSasaran(62,6);if(A.q&&!s.n&&tbSegar(A.q))L=[tbSegar(A.q)];if(L.length>1)L=L.filter(q=>q.e!==s.akhirE);const q=L.length?L[s.n%L.length]:null;if(!q&&s.n>=3)return void(s.t=s.T);const a=q?sudutKe(q.v.x,q.v.z):pl.rotation.y,j=q?Math.hypot(q.v.x-p.x,q.v.z-p.z)+Math.min(9,q.r+5):24;s.akhirE=q&&q.e;s.H={q,a,j,t:0,T:Math.max(.17,j/150),x:p.clone()};pl.rotation.y=a;RKA.A={j:'tebas',n:s.n%2,t:.1,T:.42,u:.25,kena:true,sisi:s.n%2?-1:1};SFX2.swish();s.n++}
  const H=s.H,l=Math.min(dt,H.T-H.t);H.t+=dt;kdGeser(Math.sin(H.a)*H.j/H.T*l,Math.cos(H.a)*H.j/H.T*l);if(H.q){const y=H.q.v.y-h*.55;if(y-p.y>5||p.y>kdTanah(p.x,p.z)+2){p.y+=jepit(y-p.y,-70*dt,70*dt);vy=Math.max(vy,1)}}
  if(!KKP.dalam)for(let i=GFX.r?1:4;i--;)ptk(p.x+(Math.random()-.5)*4,p.y+Math.random()*h,p.z+(Math.random()-.5)*4,{sel:'garis',c:0xffffff,c1:gl,v:[Math.sin(H.a)*-34,0,Math.cos(H.a)*-34],t:.3,s:1.5,s1:.3});
  if(H.t>=H.T*.6&&!H.k){H.k=1;const q=H.q&&tbSegar(H.q);if(q){const v=q.v.clone();lukaFX(v,8,gl,s.n%2?1:-1);lukaFX(v,5,0xffffff,s.n%2?-1:1);for(let i=GFX.r?1:3;i--;)petirFX(v,v.clone().add(new THREE.Vector3((Math.random()-.5)*20,Math.random()*10-3,(Math.random()-.5)*20)),gl,.2);kdLuka(q,mkAtk()*(s.n===6?1.7:.85),{st:1.1})}bunyi('pukul',{v:.42,r:1.5,acak:.1})}
  if(H.t>=H.T){const a=H.x.setY(H.x.y+h*.5),b=p.clone().setY(p.y+h*.5);if(!KKP.dalam)petirFX(a,b,gl,.34);debuKeliling(p.x,p.z,3);s.H=null}});s.n=0}
function skSabit(A){const gl=RKS.badak.w[3],q=A&&A.qs&&tbSegar(A.qs),v=skDepan(7,9),d=(q?q.v.clone():KDL.titik.clone()).sub(v);d.y=jepit(d.y,-d.length()*.35,d.length()*.6);d.normalize();SFX2.boom();SFX.pet('naga');const kena=new Set();
 [-.6,.6].forEach((r,i)=>fxPasang('sabit','sabit',i?0xffffff:gl,1.35,(m,k)=>{m.position.copy(v);m.lookAt(v.clone().add(d));m.rotateZ(r);m.scale.setScalar((9+13*Math.min(1,k*3))*(1+.1*i));m.material.uniforms.a.value=(1-Math.max(0,k-.7)/.3)*(i?.55:1)}));
 skRun(1.3,(dt,s)=>{v.addScaledVector(d,88*dt);const g=kdTanah(v.x,v.z);if(v.y<g+7)v.y=g+7;skArea(v,12,mkAtk()*3.7,{st:2,pudar:.15,tiap:q=>{lukaFX(q.v.clone(),8,gl);impactFX(q.v,gl,5);bunyi('pukul',{v:.5,r:.7})}},kena);
  const x=d.z,z=-d.x;for(let i=GFX.r?1:5;i--;){const w=(Math.random()-.5)*26;ptk(v.x+x*w,v.y+(Math.random()-.5)*12,v.z+z*w,{sel:'api',c:0xeafcff,c1:gl,v:[d.x*12,3,d.z*12],t:.55,s:3,s1:.6,a:.8})}
  if((s.j=(s.j||0)+dt)>.11){s.j=0;if(v.y-g<14){hangusFX(v.x,v.z,7,gl);pecahFX(_t1.set(v.x,g+1,v.z),4,13,.6,efWarna(v.x,v.z));debuKeliling(v.x,v.z,6)}lampuFX(v,gl,40,1.1,.3)}})}
// tanah terbakar setelah Nafas Naga
function skBara(v){const gl=RKS.badak.w[3],y=kdTanah(v.x,v.z);v=v.clone();skRun(5,(dt,s)=>{for(let i=banyak(dt*(GFX.r?26:80));i--;){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*13,x=v.x+Math.cos(a)*r,z=v.z+Math.sin(a)*r;ptk(x,kdTanah(x,z)+.6,z,{sel:'api',c:0xeafcff,c1:gl,v:[0,7+Math.random()*7,0],t:.7,s:3.4,s1:.8,a:.75*(1-s.t/6)})}if((s.j=(s.j??.5)-dt)<=0){s.j=.5;skArea(_t1.set(v.x,y+4,v.z),14,mkAtk()*.22,{st:.3,pudar:0})}})}
function skHujan(A){const gl=RKS.elang.w[3],h=RKS.elang.h;RKA.A={j:'berat',t:0,T:.9,u:0};const p0=(A.q?A.q.v:KDL.titik).clone();if(!A.q&&p0.distanceTo(pl.position)>120)p0.sub(pl.position).setLength(120).add(pl.position);
 // bulu dilontarkan ke atas dulu
 for(let i=0;i<8;i++){const a=i*.785,b=pl.position.clone().setY(pl.position.y+h*.7),d=new THREE.Vector3(Math.cos(a)*.35,1,Math.sin(a)*.35).normalize();if(!KKP.dalam)fxPasang('bulu','bulu',gl,.55,(m,k)=>{m.position.copy(b).addScaledVector(d,k*k*95);m.lookAt(m.position.clone().add(d));m.scale.set(16,16,11);m.material.uniforms.a.value=1-k*k})}SFX2.swish();
 const s=skRun(2.5,(dt,s)=>{if(s.n>=20||s.t<.45+s.n*.075)return;const L=tbSasaran(210,6).filter(q=>q.v.distanceTo(p0)<70),i=s.n++,q=L.length?L[i%L.length]:null,o=q?q.v:p0,a=i*2.4,r=q?q.r*.4+Math.random()*4:4+Math.random()*14,b=new THREE.Vector3(o.x+Math.cos(a)*r,0,o.z+Math.sin(a)*r),ud=q&&q.v.y-kdTanah(o.x,o.z)>16;b.y=ud?o.y:kdTanah(b.x,b.z)+1;const d=new THREE.Vector3(Math.sin(a)*.22,-1,Math.cos(a)*.22).normalize();
  fxPasang('bulu','bulu',i%3?gl:0xffe2a0,.34,(m,k)=>{m.position.copy(b).addScaledVector(d,-(1-k)*92-13);m.lookAt(b);m.scale.set(24,24,14);if(!GFX.r&&m.t)ptk(m.position.x,m.position.y,m.position.z,{c:0xffffff,c1:gl,t:.3,s:1.6,s1:.2})});
  skRun(.34,()=>{},()=>{/* bulu menancap */fxTiang(b,2.6,20,gl,.4);if(i%2)kejutFX(b.x,ud?b.y:null,b.z,8,gl,.35,ud?1:0);impactFX(b,gl,3.6);percik(b,GFX.r?4:14,gl,26,{s:1.2,s1:.2,t:.5});if(!ud){if(i%3===0)hangusFX(b.x,b.z,4.5,gl);pecahFX(b,2,12,.5,efWarna(b.x,b.z))}if(i%2)bunyi('pukul',{v:.3,r:1.35,acak:.15});skArea(b,8,mkAtk()*.34,{st:.7})})});s.n=0}
const SKTL=.46*1.9;// saat tangan menyentuh tanah pada gerak khusus sepanjang 1,9 detik
function skLompat(A){const p=pl.position,q=A.q,x0=p.x,z0=p.z,y0=p.y;A.q=null;A.T=1.9;let a=q?sudutKe(q.v.x,q.v.z):pl.rotation.y,j=q?Math.max(0,Math.hypot(q.v.x-x0,q.v.z-z0)-q.r-6):24,m0=0;j=Math.min(j,85);A.ps=q;pl.rotation.y=a;kejutFX(x0,null,z0,11,0xffc53a,.4);debuKeliling(x0,z0,6);SFX2.swish();
 skRun(SKTL,(dt,s)=>{if(RKA.A!==A)return void(s.t=s.T);RKA.kebal=Math.max(RKA.kebal,.4);const u=Math.min(1,s.t/SKTL),m=u*u*(3-2*u),g=kdTanah(p.x,p.z);kdGeser(Math.sin(a)*j*(m-m0),Math.cos(a)*j*(m-m0));m0=m;const n=u<.62?1-Math.pow(1-u/.62,2):1-Math.pow((u-.62)/.38,2.4);p.y=Math.max(g,(y0+(g-y0)*m)+34*n);vy=0;if(KKP.dalam)return;const v=_t1.set(p.x,p.y+13,p.z);if(u<.62)skKumpul(v,9,0xffc53a,GFX.r?1:4);else for(let i=GFX.r?2:8;i--;)ptk(p.x+(Math.random()-.5)*9,p.y+4+Math.random()*14,p.z+(Math.random()-.5)*9,{sel:'api',c:0xfff4c0,c1:0xffa020,v:[0,30,0],t:.4,s:4.5,s1:1,a:.8})},()=>{if(RKA.A===A){p.y=kdTanah(p.x,p.z);vy=0}})}
function skHantam(A){const q=A.ps&&tbSegar(A.ps),v=skDepan(q?Math.min(10,Math.max(4,Math.hypot(q.v.x-pl.position.x,q.v.z-pl.position.z)-q.r*.5)):9);v.y=kdTanah(v.x,v.z)+2;SFX2.boom();ledakFX(v,17,0xffb52a);fxTiang(v,11,70,0xffc53a,1);fxTiang(v,5,95,0xfff2c0,.75);[0,.16,.34].forEach((t,i)=>skRun(t+.01,()=>{},()=>kejutFX(v.x,null,v.z,24+i*9,i%2?0xfff2c0:0xffb52a,.6)));
 for(let i=0;i<8;i++){const a=i*.785+.2;hangusFX(v.x+Math.cos(a)*13,v.z+Math.sin(a)*13,4.6,0xffb52a);pecahFX(_t1.set(v.x+Math.cos(a)*9,v.y,v.z+Math.sin(a)*9),4,17,.9,efWarna(v.x,v.z))}sembur(v,GFX.r?10:46,{sel:'bintang',c:0xffffff,c1:0xffc53a,v:34,up:24,t:1.3,s:2.6,s1:.3,g:20,rad:4,d:.6});
 skArea(v,25,mkAtk()*7,{st:2.4,pudar:.6,tiap:s=>s.e.mati||skPusing(s.e,1.5)});bunyi('pukul',{v:.9,r:.38});RKA.kebal=Math.max(RKA.kebal,.9)}
function skMulai(A){const id=RKA.id;if(id==='garuda')skSalvo(A);else if(id==='macan')skTerkam(A);else if(id==='elang')skHujan(A);else if(id==='gatot')skLompat(A);else if(!RKA.o.md){A.qs=A.q;A.q=null;if(A.qs)pl.rotation.y=sudutKe(A.qs.v.x,A.qs.v.z)}}
{const f=kdPamungkas;kdPamungkas=function(){const A=RKA.A;if(RKA.id==='gatot')return skHantam(A);if(RKA.id==='badak'){if(!RKA.o.md)return skSabit(A);f();if(A&&A.vt)skBara(A.vt);return}f()}}

/* ---------- skill kedua ---------- */
function skDua(){const id=RKA.id,o=RKA.o,D=skD(),J=D.J;if((RKA.cd.jurus2||0)>0){SFX.fail();return}if(o.tf||RKA.A&&RKA.A.j!=='tembak'||SKL.mt>0)return;if(RKA.en<J.en){SFX.fail();toast('Energi belum cukup',`${J.n} butuh ${J.en} energi`);return}
 const p=pl.position,h=RKS[id].h,gl=RKS[id].w[3];let q=null;if(id==='elang'){q=KDL.kunci||KDL.bid||tbSasaran(200,1)[0];if(!q){SFX.fail();toast('Belum ada sasaran','Arahkan bidikan ke musuh lalu tekan lagi');return}}
 RKA.en-=J.en;RKA.cd.jurus2=J.cd;rtoast('✨ '+J.n+'!',J.d);SFX2.charge();
 if(id==='garuda'){SKL.sy=7;kejutFX(p.x,p.y+h*.6,p.z,12,gl,.4,1);SFX2.swish();sembur({x:p.x,y:p.y+h*.7,z:p.z},GFX.r?8:34,{sel:'lembut',c:0xffffff,c1:gl,v:22,up:4,t:1,s:1.8,s1:.2,rad:3,d:1.4})}
 else if(id==='macan')skAuman();
 else if(id==='badak'){if(o.md)skTopan();else{SKL.sk=6;SFX.pet('naga');kejutFX(p.x,null,p.z,15,gl,.5)}}
 else if(id==='elang'){SKL.mata={e:q.e,i:q.i};SKL.mtT=9;impactFX(q.v,0xffd23f,4);laserFX(kdLaras(),q.v,0xffd23f,.2,.4)}
 else{SKL.mt=4;SKL.srp=0;kejutFX(p.x,null,p.z,18,0xffc53a,.5);SFX2.thud()}}
function skAuman(){const p=pl.position,q=KDL.bid,gl=RKS.macan.w[3];if(q)pl.rotation.y=sudutKe(q.v.x,q.v.z);const a=pl.rotation.y,d=new THREE.Vector3(Math.sin(a),0,Math.cos(a)),v=skDepan(7,7);RKA.A={j:'berat',t:0,T:.9,u:0};SFX.pet('naga');bunyi('pukul',{v:.6,r:.32});const g=rgGk();if(g){dorong(g.sp,'rc',9);dorong(g.sp,'jk',5)}const kena=new Set();
 const s=skRun(.72,(dt,s)=>{const j=s.t*78;if(s.n<6&&s.t>=s.n*.085){const n=s.n++,x=v.clone().addScaledVector(d,2+n*2),m=CKJ[ckI%CKJ.length];kejutFX(x.x,x.y,x.z,9+n*3.4,n%2?0xffe6b0:gl,.55,1);m.lookAt(m.position.clone().add(d));m.rotateX(Math.PI/2);if(!GFX.r)for(let i=0;i<2;i++){const b=a+(Math.random()-.5)*1.7,r=20+Math.random()*28,X=p.x+Math.sin(b)*r,Z=p.z+Math.cos(b)*r;petirFX(v,new THREE.Vector3(X,kdTanah(X,Z)+1,Z),gl,.16)}}
  for(let i=banyak(GFX.r?2:7);i--;){const b=a+(Math.random()-.5)*1.9,X=p.x+Math.sin(b)*j,Z=p.z+Math.cos(b)*j;ptk(X,kdTanah(X,Z)+1,Z,{sel:'asap',n:1,c:efWarna(X,Z),v:[Math.sin(b)*24,5,Math.cos(b)*24],d:1.6,t:1,s:2.4,s1:7,a:.36,vr:.6})}
  skArea(_t1.set(p.x,p.y+5,p.z),j,mkAtk()*.7,{st:1,pudar:0,arah:a,lebar:1.05,tiap:s=>{impactFX(s.v,gl,3.5);skPusing(s.e,2.8)}},kena)});s.n=0}
function skTopan(){const gl=RKS.badak.w[3],R0=()=>pl.position;SFX.pet('naga');SFX2.swish();[[1,gl],[.72,0xffffff],[.5,gl]].forEach(([r,c],i)=>fxPasang('pusaran','pusaran',c,2.8,(m,k,dt)=>{const p=R0(),e=1-Math.pow(1-Math.min(1,k*2),3),R_=(9+21*e)*r,g=kdTanah(p.x,p.z),b=Math.max(g,p.y-12);m.position.set(p.x,b,p.z);m.rotation.y-=dt*(4+i*2);m.scale.set(R_,30-i*3,R_);m.material.uniforms.a.value=i===1?.4:.85}));
 skRun(2.7,(dt,s)=>{const p=R0(),R_=9+21*Math.min(1,s.t/1.2);for(let i=banyak(GFX.r?2:9);i--;){const a=Math.random()*6.283,r=R_*(.75+Math.random()*.3);ptk(p.x+Math.cos(a)*r,Math.max(kdTanah(p.x,p.z),p.y-12)+Math.random()*22,p.z+Math.sin(a)*r,{sel:Math.random()<.5?'api':'garis',c:0xeafcff,c1:gl,v:[Math.sin(a)*42,9,-Math.cos(a)*42],t:.5,s:2.4,s1:.5,a:.8})}if((s.j=(s.j??.2)-dt)<=0){s.j=.42;bunyi('ayun',{v:.5,r:.5,acak:.1});skArea(_t1.set(p.x,p.y+4,p.z),R_+4,mkAtk()*.55,{st:.8,pudar:0,tiap:s=>impactFX(s.v,gl,2.6)});if(!GFX.r)pecahFX(_t1.set(p.x+(Math.random()-.5)*R_,kdTanah(p.x,p.z)+1,p.z+(Math.random()-.5)*R_),3,15,.6,efWarna(p.x,p.z))}})}
function skBalas(){const p=pl.position,d=mkAtk()*2.2+Math.min(SKL.srp*1.6,mkAtk()*5),v=p.clone().setY(p.y+8);SFX2.boom();fxPasang('kubah','kubahS',0xffc53a,.5,(m,k)=>{m.position.copy(v);m.scale.setScalar(13+20*(1-Math.pow(1-k,2)));m.material.uniforms.a.value=(1-k)*.9});kejutFX(p.x,null,p.z,34,0xffc53a,.6);kejutFX(p.x,null,p.z,22,0xfff2c0,.45);sembur(v,GFX.r?10:40,{sel:'garis',c:0xffffff,c1:0xffb52a,v:52,t:.6,s:2,s1:.3,rad:11,d:1});debuKeliling(p.x,p.z,14);skArea(v,30,d,{st:1.8,pudar:.4,tiap:s=>impactFX(s.v,0xffc53a,4)});if(SKL.srp>0)floatTxt('BALAS '+Math.round(SKL.srp)+'!','#ffd97a',p.clone().setY(p.y+24),4)}

/* ---------- pengaruh skill yang sedang menyala ---------- */
const SKTD=[0,1].map(i=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:gget('sktd'+i,()=>cv(128,128,g=>{g.strokeStyle='#fff';g.lineCap='round';if(i){g.lineWidth=5;for(let k=0;k<3;k++){g.beginPath();g.arc(64,64,54,k*2.094+.25,k*2.094+1.7);g.stroke()}for(let k=0;k<12;k++){const a=k*.5236;g.lineWidth=k%3?2:5;g.beginPath();g.moveTo(64+Math.cos(a)*42,64+Math.sin(a)*42);g.lineTo(64+Math.cos(a)*47,64+Math.sin(a)*47);g.stroke()}}else{g.lineWidth=7;g.beginPath();g.moveTo(16,64);g.quadraticCurveTo(64,18,112,64);g.quadraticCurveTo(64,110,16,64);g.stroke();g.beginPath();g.arc(64,64,14,0,7);g.stroke()}})),color:0xffd23f,transparent:true,depthTest:false,fog:false}));s.renderOrder=11;s.visible=false;s.userData.nc=true;scene.add(s);return s});
{const f=kdLuka;kdLuka=function(q,d,o){if(SKL.mtT>0&&q&&SKL.mata&&q.e===SKL.mata.e)d*=1.4;f(q,d,o)}}
const skTahan=f=>function(d,q){if(!RKA.on||RKA.kebal>0)return f(d,q);if(SKL.mt>0){SKL.srp+=d;RKA.kebal=.25;SKL.mk=1;SFX.block();floatTxt('Diserap','#ffe08a',pl.position.clone().setY(pl.position.y+22),2.6);return}f(d*skD().kena*(SKL.sk>0?.35:1),q)};
mkKena=skTahan(mkKena);mdKena=skTahan(mdKena);
function skTick(dt){for(const s of SKL.L.slice()){if(!SKL.L.includes(s))continue;s.t+=dt;s.f(dt,s);if(s.t>=s.T){const i=SKL.L.indexOf(s);if(i>=0)SKL.L.splice(i,1);s.akhir&&s.akhir(s)}}
 const p=pl.position,o=RKA.o,h=RKS[RKA.id].h,gl=RKS[RKA.id].w[3],M=SKL.K,dl=KKP.dalam;
 if(SKL.sy>0){SKL.sy-=dt;KDL.pns=0;KDL.lebih=0;if(!M.sy)M.sy=[-1,1].map(s=>fxPasang('sayap','sayap',gl,0,null,o.r.td));const n=7-SKL.sy,b=Math.min(1,n*2.6),a=Math.min(1,SKL.sy*1.6),y=.5+.5*Math.sin(RKA.t*3.2);M.sy.forEach((m,i)=>{const s=i?1:-1;m.visible=!dl;m.position.set(s*.35,2.3,-1.05);m.rotation.set(-.18,s*(.35+.12*y),0);m.scale.set(s*8.6*b,8.6*b,8.6);m.material.uniforms.k.value=b*1.15;m.material.uniforms.a.value=a});if(!dl&&RKA.jl+KDL.lesat>.1&&!GFX.r)for(let i=banyak(5);i--;){const x=(Math.random()-.5)*26,y=pl.rotation.y;ptk(p.x+Math.cos(y)*x-Math.sin(y)*5,p.y+h*(.6+Math.random()*.5),p.z-Math.sin(y)*x-Math.cos(y)*5,{c:0xffffff,c1:gl,t:.7,s:1.3,s1:.2,v:[0,-2,0]})}}else if(M.sy){M.sy.forEach(fxLepas);M.sy=null}
 if(SKL.sk>0){SKL.sk-=dt;RKA.hp=Math.min(RKA.mhp,RKA.hp+RKA.mhp*.16/6*dt);if(!M.sk)M.sk=fxPasang('kubah','kubahN',gl,0,null);const m=M.sk,a=Math.min(1,(6-SKL.sk)*3,SKL.sk*2);m.visible=!dl;m.position.set(p.x,p.y+h*.5,p.z);m.rotation.y=o.g.rotation.y;const r=h*(o.md?.95:.68);m.scale.set(r*.9*(1.25-.25*a),r*(1.25-.25*a),r*.9*(1.25-.25*a));m.material.uniforms.a.value=a*.8;if(!dl&&Math.random()<dt*14)ptk(p.x+(Math.random()-.5)*12,p.y+2,p.z+(Math.random()-.5)*12,{c:0xffffff,c1:0x86efac,v:[0,9,0],t:1.1,s:1.3,s1:.2})}else if(M.sk){kejutFX(p.x,p.y+h*.5,p.z,h*.7,gl,.35,1);fxLepas(M.sk);M.sk=null}
 if(SKL.mt>0){SKL.mt-=dt;SKL.mk=Math.max(0,(SKL.mk||0)-dt*3);if(!M.mt)M.mt=fxPasang('kubah','kubahS',0xffc53a,0,null);const m=M.mt,b=Math.min(1,(4-SKL.mt)*3.5),r=h*.74*(.4+.6*b)*(1+.03*Math.sin(RKA.t*7));m.visible=!dl;m.position.set(p.x,p.y+h*.5,p.z);m.rotation.y=RKA.t*.5;m.scale.setScalar(r);m.material.uniforms.a.value=(.62+.35*SKL.mk+.25*Math.max(0,1-SKL.mt))*b;if(!dl)skKumpul(_t1.set(p.x,p.y+h*.5,p.z),r*1.3,0xffc53a,GFX.r?.4:1.5);if(SKL.mt<=0){fxLepas(M.mt);M.mt=null;skBalas()}}
 if(SKL.mtT>0){SKL.mtT-=dt;const q=(KDL.S||[]).find(s=>s.e===SKL.mata.e&&s.i===SKL.mata.i&&tbHidup(s))||(KDL.S||[]).find(s=>s.e===SKL.mata.e&&tbHidup(s));if(!q)SKL.mtT=0;SKTD.forEach((s,i)=>{s.visible=!!q&&SKL.mtT>0;if(!q)return;const u=Math.min(1,(9-SKL.mtT)*4);s.position.copy(q.v);s.scale.setScalar((i?q.r*2.7+6:q.r*1.1+3)*(2.2-1.2*u));s.material.opacity=.95*Math.min(1,SKL.mtT*2);if(i)s.material.rotation-=dt*1.3})}else if(SKTD[0].visible)SKTD.forEach(s=>s.visible=false)}
function skBersih(){SKL.L=[];SKL.sy=SKL.sk=SKL.mt=SKL.mtT=SKL.srp=0;SKL.mata=null;SKL.K={};SKFX.slice().forEach(fxLepas);SKTD.forEach(s=>s.visible=false)}

/* ---------- sambungan ---------- */
{const f=mkSerang;mkSerang=function(dt){const T=RKA.tb,A0=RKA.A;if(T.jurus2_)skDua();T.jurus2_=false;f(dt);const A=RKA.A;if(A&&A!==A0){if(A.j==='tebas')A.T*=skD().mel.T;else if(A.j==='khusus')skMulai(A)}skTick(dt)}}
{const f=upTerap;upTerap=function(){f();RKID.forEach(id=>{WPN[id].dk*=skD(id).mel.k})};upTerap()}
{const f=raksaTick;raksaTick=function(dt,t){const o=RKA.on&&!KKP.on?RKA.o:null;if(SKL.o!==o){skBersih();SKL.o=o}f(dt,t);if(RKA.on&&!(dlgOpen||PANEL||!playing||MDN.peta||KDL.set_buka))fxTick(Math.min(dt,.05));else RKA.tb.jurus2_=false}}
{const f=raksaTurun;raksaTurun=function(...a){skBersih();return f(...a)}}
{const f=kdHud;let w=0;kdHud=function(t){f(t);if(!RKA.on||KKP.on||!RKA.o||t-w<80)return;w=t;const D=skD(),b=$('kd-jurus2'),c=RKA.cd.jurus2||0,on=SKL.sy>0||SKL.sk>0||SKL.mt>0||SKL.mtT>0;b.querySelector('s').style.height=c/D.J.cd*100+'%';b.querySelector('em').textContent=c>0?Math.ceil(c):'';b.classList.toggle('siap',c<=0&&RKA.en>=D.J.en);b.classList.toggle('diam',!on&&(c>0||RKA.en<D.J.en));b.classList.toggle('nyl',on);if(kdHud.sk!==D){kdHud.sk=D;[['khusus',D.R],['jurus2',D.J]].forEach(([k,q])=>{const e=$('kd-'+k);e.querySelector('b').innerHTML=ikd(q.ik);e.querySelector('span').textContent=q.p;e.setAttribute('aria-label',q.n)})}}}

/* ---------- keterangan di bengkel dan kartu robot ---------- */
const skBaris=(q,t)=>`<div class="br skb"><i>${ikd(q.ik)}</i><div><b>${q.n}</b><span>${q.d}</span><u>${t}Isi ulang ${q.cd} detik${q.en?` · ${q.en} energi`:''}</u></div></div>`;
const skLK=D=>`<div class="sklk"><div><b>Kelebihan</b>${D.lebih.map(a=>`<span>${a}</span>`).join('')}</div><div><b>Kekurangan</b>${D.kurang.map(a=>`<span>${a}</span>`).join('')}</div></div>`;
function skBengkel(id){const L=id==='badak'?SKD.badak:[SKD[id]],t=sentuhL();return L.map((D,i)=>`<h4>${L.length>1?['Mode robot: ','Mode naga: '][i]:''}${D.peran}</h4>${skLK(D)}${skBaris(D.R,t?'':'R · ')}${skBaris(D.J,t?'':'J · ')}`).join('')}
{const s=document.createElement('style');s.textContent=`#kd-jurus2{--d:50px;--x:236px;--y:160px;background:rgba(109,40,217,.78)!important}#kdT button.nyl{box-shadow:0 0 0 3px #ffd23f}#bkl .tb{grid-template-columns:repeat(5,1fr)!important}#bkl .tb button{font-size:11.5px;gap:3px}#bkl .skb{grid-template-columns:36px 1fr!important}.sklk{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 6px;font-size:12px;line-height:1.3;text-align:left}.sklk>div{padding:7px 9px;border-radius:10px;background:rgba(74,222,128,.14)}.sklk>div+div{background:rgba(251,113,133,.15)}.sklk b{display:block;font-size:12.5px;margin-bottom:2px}.sklk span{display:block;margin-top:3px}@media (max-height:430px){#bkl .tb svg{display:none}}`;document.head.appendChild(s)}
