/* =====================================================================
   PANTAI PILAR MAS v2.55 — teluk selebar 620 m di sebelah barat Pangkalan Antariksa.
   Masuk lewat gerbang di pagar barat pangkalan (z = PNTI.jz). Pasir x garis..-428, laut di baratnya.
     ptGaris(z)  : x garis air; dermaga dan kapal cukup memakai ini untuk tahu tepi laut
     ptH(x,z)    : tinggi tanah (0 di pasir kering, turun ke laut); permukaan air = PNTI.SL
     ptOmbak     : tinggi ombak, rumusnya sama dengan yang di shader laut
   Bagian utara (z < PNTI.jz-30) sengaja lapang: disiapkan untuk pelabuhan militer dan kapal induk.
   Warga, renang, suara, dan peta kecil ada di src/rpg/hz_zzzz_pantai.js.
   ===================================================================== */
const PNTI={x1:-428,z0:-330,z1:290,jz:-19,SL:-.9,renang:13.5,xb:-1250,/* batas laut: 700 m dari pasir */derma:[-537,-604,2.2,-35,5,.45],/* dermaga: pangkal, ujung, setengah lebar, bagian T z..z, tinggi */G:new THREE.Group(),area:[],banyak:[],u:{t:{value:0},siang:{value:1},senja:{value:0},kabut:{value:new THREE.Color(0xbfe6ff)}},
 warung:[-466,52],menara:[-506,96],voli:[-470,142],tanda:[-452,-62]};
const ptS=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
// teluk: tengahnya melengkung ke darat, kedua ujungnya menjorok ke laut jadi tanjung
const ptGaris=z=>{const u=Math.abs(z+20)/310;return -552+5*Math.sin(z*.021)+3*Math.sin(z*.047+1)-20*u*u*(u<1?1:1/u/u)-95*ptS(.93,1.3,u)*(1-.7*ptS(1.7,2.3,u))};
const ptH=(x,z)=>{const d=x-ptGaris(z);if(d<0)return Math.max(PNTI.SL-9,PNTI.SL+d*.075);
 if(d<45)return PNTI.SL*Math.pow(1-d/45,1.6);
 const m=ptS(45,60,d)*ptS(0,8,-446-x)*ptS(14,24,Math.abs(z-PNTI.jz));return m?m*(.14+.14*Math.sin(x*.11+Math.sin(z*.07)*1.3)*Math.sin(z*.083+x*.03)):0};
const ptOmbak=(x,z,t)=>{const D=ptGaris(z)-x,q=.9*Math.sin(z*.017+1)+.5*Math.sin(z*.041),env=(1-ptS(22,70,D))*ptS(-1,9,D);
 return .7*env*(.65+.35*Math.sin(z*.06+t*.05))*(Math.pow(.5+.5*Math.sin(D*.23+t*.95+q),4)-.2)+.1*ptS(10,60,D)*Math.sin(D*.09+t*.7+z*.02)+.11*(1-ptS(0,12,D))*Math.sin(t*.95+q)};

/* ---------- bahan ---------- */
// satu tekstur untuk laut: r,g = arah riak, b = renda buih (jarak ke tepi sel), semuanya menyambung di tepi
const ptRiak=()=>{const N=128,r=ACAK(29),H=new Float32Array(N*N),D=new Uint8Array(N*N*4);
 for(const[n,a]of[[4,1],[8,.55],[16,.3],[32,.14]]){const V=Array.from({length:n*n},r),v=(i,j)=>V[(j%n)*n+i%n],s=q=>q*q*(3-2*q);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*n,w=y/N*n,i=u|0,j=w|0,p=s(u-i),q=s(w-j);H[y*N+x]+=a*((v(i,j)*(1-p)+v(i+1,j)*p)*(1-q)+(v(i,j+1)*(1-p)+v(i+1,j+1)*p)*q)}}
 const P=Array.from({length:34},()=>[r()*N,r()*N]),h=(x,y)=>H[(y+N)%N*N+(x+N)%N],b=v=>Math.max(0,Math.min(255,v));
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){let a=1e9,c=1e9;for(const[u,v]of P){let i=Math.abs(x-u),j=Math.abs(y-v);if(i>N/2)i=N-i;if(j>N/2)j=N-j;const d=Math.hypot(i,j);if(d<a){c=a;a=d}else if(d<c)c=d}
  const o=(y*N+x)*4;D[o]=b(128+(h(x+1,y)-h(x-1,y))*760);D[o+1]=b(128+(h(x,y+1)-h(x,y-1))*760);D[o+2]=b((c-a)*26);D[o+3]=255}
 const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t};
const ptAirM=()=>new THREE.ShaderMaterial({uniforms:Object.assign({n:{value:ptRiak()}},PNTI.u),transparent:true,depthWrite:false,
 vertexShader:`attribute vec2 aD;uniform float t;varying vec3 vW;varying float vD,vC,vK;varying vec2 vN;
 float om(float D,float z,out float c){float q=.9*sin(z*.017+1.)+.5*sin(z*.041),env=(1.-smoothstep(22.,70.,D))*smoothstep(-1.,9.,D),am=env*(.65+.35*sin(z*.06+t*.05));c=pow(.5+.5*sin(D*.23+t*.95+q),4.);
  float h=.7*am*(c-.2)+.1*smoothstep(10.,60.,D)*sin(D*.09+t*.7+z*.02)+.11*(1.-smoothstep(0.,12.,D))*sin(t*.95+q);c*=am;return h;}
 void main(){vec4 w=modelMatrix*vec4(position,1.);float c,e,h=om(aD.x,w.z,c),s=(om(aD.x+.7,w.z,e)-om(aD.x-.7,w.z,e))/1.4;w.y+=h;vW=w.xyz;vD=aD.x;vK=aD.y+h;vC=c;vN=vec2(-s,0.);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform sampler2D n;uniform float t,siang,senja;uniform vec3 kabut;varying vec3 vW;varying float vD,vC,vK;varying vec2 vN;
 void main(){if(vK<=0.)discard;vec3 E=cameraPosition-vW;float jr=length(E);vec3 V=E/jr;vec2 p=vW.xz;
  vec3 a=texture2D(n,p*.052+vec2(t*.020,t*.013)).rgb,b=texture2D(n,p*.019-vec2(t*.009,-t*.007)).rgb,m=texture2D(n,p*.0031+t*.0006).rgb;
  float hl=1./(1.+jr*.007);vec2 g=((a.rg+b.rg)-1.004)*(.62*hl+.05)+vN*.9;vec3 N=normalize(vec3(-g.x,1.,-g.y));
  float tr=mix(.10,1.,siang);vec3 cy=mix(vec3(tr*.9,tr*.98,tr*1.08),vec3(1.05,.78,.62)*(tr+.12),senja);
  vec3 air=mix(vec3(.42,.86,.78),vec3(.04,.53,.62),smoothstep(0.,2.4,vK));air=mix(air,vec3(.014,.235,.40),smoothstep(2.,8.5,vK+(m.r-.5)*2.5));air*=cy;
  air+=vec3(.05,.30,.25)*vC*cy;
  // jaring cahaya di dasar yang dangkal
  float js=(1.-smoothstep(.25,2.6,vK))*(1.-smoothstep(40.,110.,jr));float ca=texture2D(n,p*.11+a.rg*.10+t*.012).b;air+=js*.20*(1.-smoothstep(.0,.42,ca))*cy;
  float f=.03+.74*pow(1.-max(dot(V,N),0.),4.);vec3 R=reflect(-V,N);vec3 lg=mix(kabut*1.02,kabut*vec3(.52,.72,.92),smoothstep(.02,.6,R.y));lg=mix(lg,vec3(1.,.55,.28),senja*.55*(1.-smoothstep(0.,.5,R.y)));
  vec3 c=mix(air,lg,f);
  vec3 L=normalize(vec3(-.86,mix(.46,.10,senja),.22));float sp=pow(max(dot(N,normalize(V+L)),0.),mix(260.,90.,senja));c+=sp*mix(vec3(1.,.97,.88),vec3(1.4,.78,.36),senja)*(siang*.9+senja*.7);
  // buih: tepi air, puncak ombak, dan sisa buih yang ditinggalkan ombak
  float r1=texture2D(n,p*.145+a.rg*.05+vec2(t*.02,0.)).b,r2=texture2D(n,p*.055+b.rg*.06).b,rd=1.-smoothstep(.10,.55,r1),rb=1.-smoothstep(.08,.62,r2);
  float tepi=1.-smoothstep(.02,.20,vK),dk=1.-smoothstep(4.,46.,vD);
  float bu=max(tepi*(.45+.55*rd),smoothstep(.34,.80,vC+rd*.16)*(.62+.38*rd));bu=max(bu,dk*rd*rb*.62);bu=max(bu,(1.-smoothstep(0.,.05,vK))*.9);bu*=1.-smoothstep(260.,620.,jr);
  c=mix(c,vec3(1.,1.,1.)*cy*1.02,clamp(bu,0.,1.));
  float al=mix(.16,.985,smoothstep(0.,2.3,vK));al=max(max(al,f),bu);
  c=mix(c,kabut,.86*smoothstep(170.,1350.,jr));gl_FragColor=vec4(c,al);}`});
const ptPasirT=()=>{const t=cv(512,512,(g,w,h)=>{const r=ACAK(43);g.fillStyle='#efdfb8';g.fillRect(0,0,w,h);
  for(let i=0;i<60;i++){const x=r()*w,y=r()*h,s=24+r()*70,k=r()>.5?'255,248,222':'196,166,112',a=.05+r()*.1;for(const e of[-w,0,w])for(const f of[-h,0,h]){const q=g.createRadialGradient(x+e,y+f,0,x+e,y+f,s);q.addColorStop(0,`rgba(${k},${a})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(x+e-s,y+f-s,s*2,s*2)}}
  // riak angin: garis bergelombang yang menyambung di tepi
  for(let j=0;j<22;j++){const y0=(j+.5)*h/22,a=.10+r()*.12,f=r()*6.28;for(const[d,k]of[[0,`rgba(150,118,70,${a})`],[2.6,`rgba(255,250,230,${a*1.5})`]]){g.strokeStyle=k;g.lineWidth=2.4;g.beginPath();for(let x=0;x<=w;x+=8){const y=y0+d+6*Math.sin(x/w*12.566+f)+3*Math.sin(x/w*31.416+f*2);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}}
  for(let i=0;i<9000;i++){const v=r();g.fillStyle=v<.4?'rgba(150,116,70,.35)':v<.85?'rgba(255,250,232,.5)':'rgba(92,72,48,.4)';g.fillRect(r()*w,r()*h,1.3,1.3)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t};

/* ---------- dermaga wahana air (v2.56) ---------- */
// tinggi lantai dermaga di titik itu, atau null di luar dermaga
const ptDerma=(x,z)=>{const[a,b,w,u,s,y]=PNTI.derma,dz=Math.abs(z-PNTI.jz);if(x<=b+7&&x>=b&&z>=u&&z<=s)return y;if(dz>w||x<b||x>a+8)return null;return x<=a?y:y+(ptH(a+8,z)-y)*(x-a)/8};
function ptDermaga(jadi,tulis){const[a,b,w,u,s,y]=PNTI.derma,jz=PNTI.jz,K=susunA(b,jz),X=x=>x-b,kayu=[0xb98a55,0xa97a47,0xc49763,0xb08150],cahaya=[];
 for(let x=b+7.25,i=0;x<a;x+=.5,i++)K.B(X(x),y-.05,0,.46,.1,w*2,kayu[(i*7+i%3)%4]);// papan melintang di badan dermaga
 for(let i=0;i<14;i++){const k=(i+.5)/14;K.B(X(a+k*8),ptDerma(a+k*8,jz)-.05,0,.56,.1,w*2,kayu[i%4],0,0,-Math.atan((y-ptH(a+8,jz))/8))}
 for(let z=u+.25,i=0;z<s;z+=.5,i++)K.B(3.5,y-.05,z-jz,7,.1,.46,kayu[(i*5+i%3)%4]);
 [-w+.15,w-.15].forEach(q=>K.B(X((a+b+7)/2),y-.24,q,a-b-7,.26,.2,0x7d5834));[.15,6.85].forEach(q=>K.B(q,y-.24,(u+s)/2-jz,.2,.26,s-u,0x7d5834));
 const tiang=(x,z,t=.9)=>{const d=Math.min(-1.2,ptH(x,z)-.4);K.C(X(x),(d+y+t)/2,z-jz,.15,.17,y+t-d,0x8a6238,10);K.C(X(x),y+t+.05,z-jz,.19,.19,.1,0xf1ede4,10);K.C(X(x),PNTI.SL+.25,z-jz,.185,.185,.9,0x4c5a44,10)};
 for(let x=a-1;x>b+8;x-=6.2)[-w,w].forEach(q=>tiang(x,jz+q));for(let z=u;z<=s+.1;z+=(s-u)/6){tiang(b+.05,z,.55);if(Math.abs(z-jz)>w+1)tiang(b+7,z)}
 // tali pagar di badan dermaga: menahan pemain supaya tidak terpeleset dari jembatan
 const tali=(p,q)=>{const n=6;for(let i=0;i<n;i++){const f=k=>{const v=k/n;return[p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v-.22*Math.sin(v*Math.PI),p[2]+(q[2]-p[2])*v]},m=f(i),e=f(i+1),d=[e[0]-m[0],e[1]-m[1],e[2]-m[2]],L=Math.hypot(...d);K.geo('polos',_tb,0xe9dcc0,(m[0]+e[0])/2,(m[1]+e[1])/2,(m[2]+e[2])/2,.06,.06,L,-Math.asin(d[1]/L),Math.atan2(d[0],d[2]))}};
 for(let x=a-1;x-6.2>b+8;x-=6.2)[-w,w].forEach(q=>tali([X(x),y+.8,q],[X(x-6.2),y+.8,q]));{const d=(s-u)/6;for(let z=u;z<s-.1;z+=d)if(z+d<jz-w-1||z>jz+w+1)tali([7,y+.8,z-jz],[7,y+.8,z+d-jz])}
 [-w,w].forEach(q=>K.padat(X((a+b+7)/2),q,(a-b-7)/2,.08,0,-9));[[u,jz-w],[jz+w,s]].forEach(([p,q])=>K.padat(7,(p+q)/2-jz,.08,(q-p)/2,0,-9));
 // perlengkapan: lampu, cincin pelampung, papan nama, tangga renang, tambatan
 const lp=(x,z)=>{lampu({C:(a,h,...r)=>K.C(a,h+y,...r),B:(a,h,...r)=>K.B(a,h+y,...r),bulat:K.bulat},X(x),z-jz,3.6);cahaya.push([x,z])};lp(b+6.3,u+1);lp(b+6.3,s-1);lp(b+18,jz-w+.35);lp(b+36,jz+w-.35);
 const cc=new THREE.TorusGeometry(.42,.12,10,26).toNonIndexed();[[7.2,-9],[7.2,9]].forEach(([p,q])=>{K.geo('licin',cc,0xff5a1a,p,y+.75,q,1,1,1,0,Math.PI/2);for(let i=0;i<4;i++){const e=i*1.571+.785;K.geo('licin',_tb,0xffffff,p,y+.75+Math.sin(e)*.42,q+Math.cos(e)*.42,.28,.27,.12,-e)}});
 for(const z of[u+3.5,-21,s-1.2]){[-.3,.3].forEach(q=>{K.C(-.12,y-.6,z-jz+q,.04,.04,2.6,0xd6dbe1,8);});for(let i=0;i<5;i++)K.B(-.12,y+.3-i*.42,z-jz,.07,.05,.62,0xd6dbe1)}
 for(const z of[-29,-13,-1])[-1.5,1.5].forEach(q=>{K.C(.55,y+.16,z-jz+q,.1,.13,.32,0x2f353d,10);K.C(.55,y+.33,z-jz+q,.17,.17,.07,0x2f353d,10)});
 // gapura kecil di pangkal dermaga
 {const gx=X(a+6.5);[-1,1].forEach(q=>{K.C(gx,2,q*2.75,.14,.18,4.6,0x8a5a33,12);K.bulat(gx,q*2.75,.3);K.bulat(gx,q*1.45,.12);K.C(gx,.35,q*1.45,.1,.12,.9,0xf97316,12,'licin');K.C(gx,.82,q*1.45,.11,.11,.1,0xffffff,12)});K.B(gx,4.25,0,.3,.28,6.4,0x8a5a33);const t=tulis('WAHANA AIR','Speedboat · Perahu Motor · Banana Boat','#0b4f6c',1024,232);K.B(gx,3.35,0,.16,1.3,5.3,0xf1ede4);K.papan(t,5.1,1.16,gx+.1,3.35,0,Math.PI/2);K.papan(t,5.1,1.16,gx-.1,3.35,0,-Math.PI/2)}
 jadi(K,260);return cahaya}

/* ---------- pohon kelapa: batang melengkung, pelepah berdaun, buah ---------- */
const ptKelapa=(tg,lk,bn)=>{const K=susunA(0,0,0,false),n=9,P=i=>{const u=i/n;return[lk*u*u,tg*u-.2,0]};
 for(let i=0;i<n;i++){const a=P(i),b=P(i+1),L=Math.hypot(b[0]-a[0],b[1]-a[1]),r=.24-.012*i;K.geo('polos',_tc.kl||(_tc.kl=new THREE.CylinderGeometry(.9,1.06,1,8,1,true).toNonIndexed()),i%2?0x9c8465:0x8a7356,(a[0]+b[0])/2,(a[1]+b[1])/2,0,r,L*1.04,r,0,0,-Math.atan2(b[0]-a[0],b[1]-a[1]))}
 const[ux,uy]=P(n);for(let i=0;i<6;i++){const a=i*1.05;K.geo('polos',_ts,i%2?0x6f8f2f:0x8a6a34,ux+Math.cos(a)*.34,uy-.18,Math.sin(a)*.34,.2,.24,.2)}
 const G=K.jadi();scene.remove(G);const p=[],q=[],w=[],ix=[],kr=[];
 for(let k=0;k<bn;k++){const a=k/bn*6.283+k*.37,c=Math.cos(a),s=Math.sin(a),nk=k%3,L=4.5-nk*.35,m=6;for(let i=0;i<=m;i++){const u=i/m,e=L*(u*.94),y=[1.7,.9,.1][nk]*u-[2.6,3.1,2.6][nk]*u*u,lb=.92*(.35+.65*Math.sin(Math.min(1,u*1.25+.12)*Math.PI*.8)),t=-.34*lb;
   for(const v of[-1,0,1]){p.push(ux+c*e-s*v*lb,uy+.1+y+(v?t:0),s*e+c*v*lb);q.push(c*.35-s*v*.3,.9,s*.35+c*v*.3);w.push(u,.5+v*.5);kr.push(e)}
   if(i<m){const o=p.length/3-3;for(const j of[0,1])ix.push(o+j,o+j+1,o+j+3,o+j+1,o+j+4,o+j+3)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(q,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(w,2));g.setAttribute('aL',new THREE.Float32BufferAttribute(kr,1));g.setIndex(ix);return[G.children[0].geometry,G.children[0].material,g]};
const ptPelepahM=()=>{const t=cv(256,128,(g,w,h)=>{g.clearRect(0,0,w,h);const r=ACAK(19);for(const s of[-1,1])for(let i=0;i<46;i++){const x=4+i*5.3,l=(h/2-3)*(.72+r()*.28),v=r();g.strokeStyle=v<.35?'#3f7d2c':v<.8?'#5c9c3a':'#86b84e';g.lineWidth=4.2;g.beginPath();g.moveTo(x,h/2);g.quadraticCurveTo(x+9,h/2+s*l*.55,x+20+r()*5,h/2+s*l);g.stroke()}g.strokeStyle='#b9c46a';g.lineWidth=4;g.beginPath();g.moveTo(0,h/2);g.lineTo(w-8,h/2);g.stroke()});
 const m=new THREE.MeshLambertMaterial({map:t,alphaTest:.4,side:THREE.DoubleSide,color:0xd2d8c4,emissive:0x0a1006});
 m.onBeforeCompile=s=>{s.uniforms.uT=PNTI.u.t;s.vertexShader='uniform float uT;attribute float aL;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat fz=uT*1.25+instanceMatrix[3].x*.21+instanceMatrix[3].z*.13;transformed.y+=aL*.045*sin(fz+position.x*.9+position.z*.7);transformed.x+=aL*.03*sin(fz*.7);')};return m};

/* ---------- pembangunan ---------- */
function bangunPantai(){const A=PNTI,G=A.G,SL=A.SL;G.userData.nc=true;scene.add(G);
 // alas hijau kawasan berhenti di pagar barat; di baratnya tanah pantai sendiri
 out.geometry.dispose();out.geometry=new THREE.PlaneGeometry(800-A.x1,1600);out.position.x=(800+A.x1)/2;
 const jadi=(K,d=0,bayang=true,naik=false)=>{const g=K.jadi(bayang);if(naik)g.position.y=ptH(K.x,K.z);G.add(g);if(d)A.area.push({g,x:K.x,z:K.z,d});return g};
 const petak=(kolom,baris,isi)=>{const P=[],X={},I=[],n=kolom.length,add=(k,...v)=>(X[k]||(X[k]=[])).push(...v);baris.forEach(z=>kolom.forEach(c=>isi(c,z,P,add)));for(let j=0;j<baris.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;I.push(a,a+n,a+1,a+1,a+n,a+n+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);return[g,X]};
 const baris=[-1500,-1100,-800,-640,-540,-470,-430,-400,-380];for(let z=-365;z<=325;z+=5)baris.push(z);baris.push(340,360,390,430,480,560,700,900,1200,1500);

 /* == pasir dan dasar laut == */
 {const D=[-75,-48,-32,-21,-14,-9,-5,-2,1,4,7,11,16,23,31,38,45].map(d=>[d,0]);for(let i=1;i<=16;i++)D.push([45,i/16]);const _a=new THREE.Color(),_b=new THREE.Color(),s=Math.sin;
  const[g,X]=petak(D,baris,([d,u],z,P,add)=>{const x0=ptGaris(z),x=u?x0+45+(A.x1+.4-x0-45)*u:x0+d,e=x-x0,y=ptH(x,z);P.push(x,u===1?0:y,z);add('uv',x/6.5,z/6.5);
   const nz=.5+.28*s(x*.06+z*.031)+.22*s(z*.09-x*.045+2);_a.setRGB(.72,.71,.73);_b.setRGB(.64,.62,.62);_a.lerp(_b,nz*.5);_b.setRGB(.40,.37,.35);_a.lerp(_b,1-ptS(3,15,e));_b.setRGB(.60,.66,.50);_a.lerp(_b,.6*(1-ptS(-30,-4,e)));
   const luar=ptS(300,322,Math.abs(z+20)),hj=Math.max(luar*ptS(8,24,e),.85*ptS(-441,-430,x)*ptS(.35,.75,nz)*ptS(9,16,Math.abs(z-A.jz)));_b.setRGB(.38,.52,.27);_a.lerp(_b,hj);add('color',_a.r,_a.g,_a.b)});
  g.setAttribute('uv',new THREE.Float32BufferAttribute(X.uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(X.color,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:ptPasirT(),vertexColors:true}));m.receiveShadow=true;m.frustumCulled=false;G.add(m);A.pasir=m}
 /* == laut == */
 {const D=[-9,-7,-5.5,-4,-2.5,-1];for(let d=.5;d<44;d+=2)D.push(d);for(let d=46;d<90;d+=4)D.push(d);D.push(98,112,132,160,200,260,350,500,750,1100,1600);D.reverse();
  const[g,X]=petak(D,baris,(D_,z,P,add)=>{const x=ptGaris(z)-D_;P.push(x,SL,z);add('aD',D_,SL-(D_>95?-20:ptH(x,z)))});g.setAttribute('aD',new THREE.Float32BufferAttribute(X.aD,2));const m=new THREE.Mesh(g,ptAirM());m.frustumCulled=false;m.renderOrder=-1;G.add(m);A.laut=m}

 /* == tanjung di kedua ujung: bukit berhutan, batu karang == */
 [[-520,-418,62,40,0],[-612,-432,44,27,1],[-446,-428,70,50,2],[-520,376,60,38,3],[-616,390,46,30,1],[-444,388,70,46,0]].forEach(([x,z,r,h,i])=>{const m=new THREE.Mesh(BUKIT[i],tataM.hutan);m.position.set(x,h/2-4,z);m.scale.set(r,h,r);m.rotation.y=x+z;m.userData.nc=true;G.add(m)});
 {const g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position,v=new THREE.Vector3(),C=[];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const s=.78+.2*Math.sin(v.x*3.1+v.y*2)*Math.cos(v.z*2.7)+.09*Math.sin(v.x*9+v.z*7);p.setXYZ(i,v.x*s,v.y*s,v.z*s);const k=v.y>.35?1:.72+.2*v.y;C.push(.62*k,.58*k,.53*k)}g.computeVertexNormals();g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  const r=ACAK(61),T=[];for(const q of[-1,1])for(let i=0;i<34;i++){const z=q<0?A.z0+4-r()*48:A.z1-4+r()*48,x=ptGaris(z)+(r()-.62)*46,s=1.6+r()*r()*6;T.push([x,z,s])}
  [[-598,-236,3.4],[-602,-231,2],[-594,-228,1.4],[-603,214,3],[-598,219,1.8],[-607,220,2.2],[-556,262,1.6],[-560,266,2.3]].forEach(q=>T.push(q));
  const m=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({vertexColors:true}),T.length),d=new THREE.Object3D();T.forEach(([x,z,s],i)=>{d.position.set(x,ptH(x,z)+s*.12,z);d.rotation.set(r()*.6,r()*6.28,r()*.6);d.scale.set(s*(1+r()*.4),s*(.7+r()*.4),s);d.updateMatrix();m.setMatrixAt(i,d.matrix);circ.push([x,z,s*.8])});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;G.add(m)}
 /* == mercusuar di tanjung selatan == */
 {const x=-618,z=352,K=susunA(x,z),y=1;K.C(0,y,0,7,8.5,4,0x8d8880,20);for(let i=0;i<6;i++)K.C(0,y+4.5+i*4.6,0,3.2-(i+1)*.24,3.2-i*.24,4.6,i%2?0xf7f7f5:0xd42a2a,28);K.C(0,y+30.2,0,2.6,2.2,.6,0x2f353d,24);for(let i=0;i<14;i++){const a=i/14*6.283;K.C(Math.cos(a)*2.4,y+31,Math.sin(a)*2.4,.05,.05,1.1,0xe5e7eb,6)}K.C(0,y+32.3,0,1.2,1.2,2.6,0xbfe3f5,16,'kacaA');K.geo('sinar',_ts,0xfff3b0,0,y+32.3,0,.7,.9,.7);K.C(0,y+34.4,0,.1,1.7,1.7,0xd42a2a,20);[6,14,22].forEach((h,i)=>K.B(Math.sin(i)*2.9,y+h,Math.cos(i)*2.9,.7,1.2,.3,0x24384e,i));jadi(K,0);
  const t=cv(64,128,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(255,246,200,.9)');q.addColorStop(.5,'rgba(255,246,200,.28)');q.addColorStop(1,'rgba(255,246,200,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}),c=new THREE.Mesh(new THREE.ConeGeometry(13,150,20,1,true).translate(0,-75,0).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:0,depthWrite:false,fog:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));c.position.set(x,y+32.3,z);c.visible=false;G.add(c);A.sorot=c}

 /* == jalan dari pangkalan, gerbang, dan promenade == */
 const _b=new THREE.BoxGeometry(1,1,1).toNonIndexed(),tulis=(a,b,bg='#0b4f6c',w=1024,h=256)=>cv(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#ffe08a';g.lineWidth=10;g.strokeRect(9,9,w-18,h-18);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font=`900 ${h*.42|0}px Nunito,Arial,sans-serif`;g.fillText(a,w/2,h*.4,w-60);g.fillStyle='#ffe08a';g.font=`800 ${h*.19|0}px Nunito,Arial,sans-serif`;g.fillText(b,w/2,h*.76,w-60)});
 {const jz=A.jz,K=susunA(-364,jz),L=(x0,x1,z0,z1,y,c,k,sk)=>K.lantai((x0+x1)/2+364,(z0+z1)/2-jz,x1-x0,z1-z0,y,c,k,sk);L(-428,-298.6,jz-5,jz+5,.075,0xffffff,'aspal',6);for(let x=-424;x<-304;x+=8)L(x,x+4,jz-.15,jz+.15,.12,0xffffff,'marka');[-4.6,4.6].forEach(s=>L(-428,-300,jz+s-.12,jz+s+.12,.12,0xfacc15,'marka'));
  for(let x=-418;x<-310;x+=27)[-1,1].forEach(s=>{K.C(x+364,4,s*6.2,.09,.15,8,0x59616b,8);K.B(x+364,7.95,s*5.3,.14,.12,2,0x59616b);K.geo('sinar',_b,0xfff4cf,x+364,7.85,s*4.5,.34,.08,.8);K.bulat(x+364,s*6.2,.25)});jadi(K,0)}
 {const K=susunA(-437,A.jz),z0=A.z0+12,z1=A.z1-12,L=(x,z,w,d,y,c,k,sk)=>K.lantai(x,z,w,d,y,c,k,sk);L(-1,(z0+z1)/2-A.jz,8,z1-z0,.09,0xe9d6b4,'paving',3);L(-7,0,22,26,.1,0xf0e2c4,'paving',3);
  for(const s of[-1,1]){const a=s<0?z0:A.jz+13,b=s<0?A.jz-13:z1;K.B(-5.1,.16,(a+b)/2-A.jz,.3,.34,b-a,0xd8d2c4);K.B(3.1,.16,(z0+z1)/2-A.jz,.3,.34,z1-z0,0xd8d2c4)}[-13,13].forEach(z=>K.B(-11.5,.16,z,13,.34,.3,0xd8d2c4));jadi(K,0,false)}
 // pagar pangkalan menahan pemain, kecuali di gerbang
 [[A.z0-20,A.jz-6.4],[A.jz+6.4,A.z1+20]].forEach(([a,b])=>obb.push([A.x1,(a+b)/2,.25,(b-a)/2,0,-9,99]));
 {const K=susunA(-429,A.jz);[-1,1].forEach(s=>{const z=s*7.6;K.B(0,.5,z,2.4,1.2,2.4,0xb9a88a);for(let i=0;i<4;i++){const a=i*1.571+.785;K.C(Math.cos(a)*.55,4.6,z+Math.sin(a)*.55,.2,.26,8.4,0x9a6b3f,10)}[2.4,5,7.6].forEach(y=>K.C(0,y,z,.98,.98,.3,0xd8c29a,14));
   // papan selancar di kaki gerbang
   const sp=new THREE.SphereGeometry(1,20,14).toNonIndexed();[[0xff7a45,-1.5],[0x22b8cf,-2.3]].forEach(([c,o],i)=>K.geo('licin',sp,c,-1.35,1.75,z+s*(o*.5+.4),.09,1.75,.36,0,0,.13+i*.05));K.padat(0,z,1.3,1.3,0,-9)});
  K.B(0,9.1,0,1.1,.5,17.6,0x8a5a33);K.B(0,12.3,0,1.1,.5,17.6,0x8a5a33);const t=tulis('PANTAI PILAR MAS','Selamat datang di teluk Pilar Mas');K.B(0,10.7,0,.5,3,15,0x0b4f6c);[1,-1].forEach(s=>K.papan(t,14.6,2.9,s*.3,10.7,0,s*Math.PI/2));
  K.muka('seng',[[-2.2,12.3,9.6],[0,13.9,9.6],[0,13.9,-9.6],[-2.2,12.3,-9.6]],0xc9a25e,1);K.muka('seng',[[0,13.9,9.6],[2.2,12.3,9.6],[2.2,12.3,-9.6],[0,13.9,-9.6]],0xc9a25e,1);jadi(K,0)}
 const cahaya=ptDermaga(jadi,tulis);for(let z=A.z0+30;z<A.z1-20;z+=56){const K=susunA(-438,z);[-22,6].forEach(o=>{if(Math.abs(z+o-A.jz)>16){lampu(K,-3.4,o,4);cahaya.push([-441.4,z+o])}});if(Math.abs(z-A.jz)>18){bangkuT(K,2.4,-8,-Math.PI/2);bangkuT(K,2.4,18,-Math.PI/2);if(Math.abs(z+22-A.jz)>16)PROP.pot(K,2.2,26,3,Math.PI/2)}jadi(K,170)}
 // malam: kepala lampu berpendar dan lingkaran cahaya jatuh di jalan (dua kali gambar untuk semua lampu)
 {const t=cv(64,64,(g,w,h)=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,240,200,1)');q.addColorStop(.25,'rgba(255,214,140,.5)');q.addColorStop(1,'rgba(255,190,100,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}),bh=(o)=>Object.assign({map:t,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false},o);
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(cahaya.flatMap(([x,z])=>[x,4.3,z]),3));const pt=new THREE.Points(pg,new THREE.PointsMaterial(bh({size:3.2})));
  const o=new THREE.Object3D(),li=new THREE.InstancedMesh(new THREE.PlaneGeometry(13,13).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(bh({})),cahaya.length);cahaya.forEach(([x,z],i)=>{o.position.set(x+(x<-500?0:1.5),Math.max(ptH(x,z),ptDerma(x,z)??-9)+.13,z);o.updateMatrix();li.setMatrixAt(i,o.matrix)});
  A.lampu=[[pt,.95],[li,.42]];A.lampu.forEach(([m])=>{m.frustumCulled=false;m.visible=false;G.add(m)})}

 /* == kelapa == */
 {const r=ACAK(47),T=[[],[]],taruh=(x,z,s=1)=>{for(const q of[A.warung,A.menara,A.voli,A.tanda])if(Math.hypot(x-q[0],z-q[1])<11)return;if(Math.abs(z-A.jz)<17)return;T[T[0].length>T[1].length?1:0].push([x,z,(.86+r()*.34)*s,r()*6.28]);circ.push([x,z,.3])};
  for(let z=A.z0+16;z<A.z1-10;z+=11)taruh(-446.5-r()*3,z+r()*4);
  // rumpun di pasir hanya di sisi selatan; sisi utara dibiarkan lapang untuk pelabuhan
  for(const[x,z]of[[-476,20],[-486,74],[-474,112],[-484,176],[-472,206],[-488,236],[-470,262]])for(let i=0;i<5;i++)taruh(x+(r()-.5)*15,z+(r()-.5)*15,1.05);
  for(const q of[-1,1])for(let i=0;i<16;i++){const z=q<0?A.z0+6-r()*22:A.z1-6+r()*22;taruh(ptGaris(z)+42+r()*70,z)}
  const mp=ptPelepahM(),mb=tataM.cat.clone()/* tidak berbagi bahan dengan pohon hutan, yang berwarna per pohon */,d=new THREE.Object3D();[[8.4,2.3,15],[7,-1.7,14]].forEach((q,j)=>{const[gb,,gd]=ptKelapa(...q);[[gb,mb],[gd,mp]].forEach(([g,m])=>{const o=new THREE.InstancedMesh(g,m,T[j].length);T[j].forEach(([x,z,s,a],i)=>{d.position.set(x,ptH(x,z),z);d.rotation.set(0,a,0);d.scale.setScalar(s);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.castShadow=true;o.receiveShadow=m===mb;o.frustumCulled=false;G.add(o)})})}
 /* == rumput pantai, kerang, dan bintang laut == */
 {const t=cv(128,96,(g,w,h)=>{const q=ACAK(77);g.clearRect(0,0,w,h);for(let i=0;i<40;i++){const x=20+q()*(w-40),l=40+q()*50,v=q();g.strokeStyle=v<.4?'#7d9650':v<.8?'#a9b871':'#d2cb8f';g.lineWidth=2+q()*1.8;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+(q()-.5)*14,h-l*.6,x+(q()-.5)*60,h-l);g.stroke()}}),P=[],U=[],N=[],I=[];for(let k=0;k<3;k++){const a=k*1.047,c=Math.cos(a)*.75,s=Math.sin(a)*.75,o=P.length/3;P.push(-c,0,-s,c,0,s,c,1.05,s,-c,1.05,-s);U.push(0,0,1,0,1,1,0,1);for(let i=0;i<4;i++)N.push(0,1,0);I.push(o,o+1,o+2,o,o+2,o+3,o+2,o+1,o,o+3,o+2,o)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);const n=620,m=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({map:t,alphaTest:.4}),n),r=ACAK(83),d=new THREE.Object3D();let i=0;
  for(let k=0;k<9000&&i<n;k++){const x=-444-r()*r()*46,z=A.z0+8+r()*(A.z1-A.z0-16);if(Math.abs(z-A.jz)<18||Math.sin(x*.13+z*.05)+Math.sin(z*.11)<.35||Math.hypot(x-A.warung[0],z-A.warung[1])<12||Math.hypot(x-A.voli[0],z-A.voli[1])<14)continue;const s=.6+r()*.7;d.position.set(x,ptH(x,z)-.04,z);d.rotation.set(0,r()*6.28,0);d.scale.set(s,s,s);d.updateMatrix();m.setMatrixAt(i++,d.matrix)}m.count=i;m.frustumCulled=false;G.add(m);A.banyak.push([m,i])}
 {const K=susunA(-530,-20),r=ACAK(97),b=new THREE.SphereGeometry(1,7,5,0,6.3,0,1.57).toNonIndexed(),ks=new THREE.ConeGeometry(1,2.6,5).toNonIndexed();for(let i=0;i<150;i++){const z=A.z0+14+r()*(A.z1-A.z0-28),x=ptGaris(z)+5+r()*20,y=ptH(x,z),c=[0xfff3e2,0xf6c9b2,0xe9a58c,0xd9c7a8][i%4];if(i%6)K.geo('polos',b,c,x+530,y,z+20,.12+r()*.1,.07,.1+r()*.07,0,r()*6);else{const a0=r()*6;for(let j=0;j<5;j++){const a=a0+j*1.2566;K.geo('polos',ks,i%12?0xf0703a:0xd8443c,x+530+Math.sin(a)*.17,y+.05,z+20+Math.cos(a)*.17,.085,.14,.05,Math.PI/2,a)}}}jadi(K,0,false)}

 /* == payung dan kursi santai == */
 const kain=['#ef4444','#0ea5e9','#f59e0b','#10b981','#ec4899','#6366f1'].map(c=>new THREE.Color(c).getHex());
 const payung=(K,x,z,i,y=0)=>{const c=kain[i%6],N=12;K.C(x,y+1.35,z,.045,.05,2.7,0xf1ede4,8);for(let j=0;j<N;j++){const a=j/N*6.283,b=(j+1)/N*6.283,q=(r,u,h)=>[x+Math.cos(u)*r,y+h,z+Math.sin(u)*r],k=j%2?0xfffaf0:c;K.muka('seng',[q(.02,a,2.92),q(.02,b,2.92),q(1.05,b,2.66),q(1.05,a,2.66)],k,9);K.muka('seng',[q(1.05,a,2.66),q(1.05,b,2.66),q(1.9,b,2.16),q(1.9,a,2.16)],k,9);K.muka('seng',[q(1.9,a,2.16),q(1.9,b,2.16),q(1.9,b,1.98),q(1.9,a,1.98)],k,9)}K.bola(x,y+2.98,z,.08,.1,.08,0xd9a521)};
 const santai=(K,x,z,i,y=0)=>{// kursi santai menghadap laut (barat)
  const c=kain[(i+2)%6];K.B(x-.35,y+.4,z,1.3,.07,.66,0xc89a63);K.B(x-.35,y+.47,z,1.26,.08,.56,c);K.B(x+.52,y+.66,z,.75,.07,.66,0xc89a63,0,0,.75);K.B(x+.5,y+.73,z,.72,.08,.56,c,0,0,.75);K.bola(x+.62,y+.92,z,.12,.09,.22,0xffffff);[[-.9,-.26],[-.9,.26],[.2,-.26],[.2,.26]].forEach(([a,b])=>K.B(x+a,y+.2,z+b,.06,.42,.06,0x9a6b3f))};
 for(let k=0;k<4;k++){const z0=[14,68,186,226][k],K=susunA(-503,z0);for(let i=0;i<6;i++){const z=-15+i*6,x=(i%2)*4.5-2,wy=ptH(-503+x,z0+z);payung(K,x,z,i+k,wy);santai(K,x-.6,z-1.25,i+k,wy);santai(K,x-.6,z+1.25,i+k+1,wy);K.bulat(x,z,.2);K.padat(x-.3,z-1.25,1,.4,0,-9);K.padat(x-.3,z+1.25,1,.4,0,-9);if(i%2)K.B(x+.8,wy+.2,z,.42,.4,.42,0xb88a55)}jadi(K,190)}

 /* == warung kelapa muda beratap ijuk == */
 {const[x,z]=A.warung,K=susunA(x,z),ij=0xb08d57;K.B(0,.12,0,9.4,.3,8.4,0xa77b4e);for(let i=0;i<12;i++)K.B(-4.4+i*.8,.29,0,.03,.02,8.4,0x7d5833);[[-4.2,-3.7],[4.2,-3.7],[-4.2,3.7],[4.2,3.7],[-4.2,0],[4.2,0]].forEach(([a,b])=>{K.C(a,1.8,b,.12,.15,3.4,0x9a6b3f,9);K.bulat(a,b,.2)});
  const at=(r0,r1,y0,y1,c)=>{const n=20;for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283,q=(r,u,y)=>[Math.cos(u)*r*1.08,y+(r===r1?((i*7)%3)*.05:0),Math.sin(u)*r];K.muka('seng',[q(r0,a,y0),q(r0,b,y0),q(r1,b,y1),q(r1,a,y1)],i%2?c:new THREE.Color(c).multiplyScalar(.9).getHex(),.45)}};at(.1,2.6,6.1,4.9,ij);at(2.3,4.6,5.1,4,ij);at(4.2,6.4,4.25,3.15,ij);
  // meja layan di tiga sisi
  K.B(-1.9,.85,-1.6,.5,1.1,3.6,0xc89a63);K.B(-1.9,1.44,-1.6,.8,.1,4,0x7d4f2a);K.B(.3,.85,.2,4,1.1,.5,0xc89a63);K.B(.3,1.44,.2,4.4,.1,.8,0x7d4f2a);K.padat(-1.9,-1.6,.4,2);K.padat(.3,.2,2.2,.4);K.B(4,1.4,-2,.4,2.4,3.2,0x8a5a33);K.padat(4,-2,.3,1.7);
  [[-1.9,-2.8],[-1.9,-1.9],[-.9,.2],[.2,.2],[1.3,.2]].forEach(([a,b],i)=>{K.geo('daun',_ts,0x7cb342,a,1.72,b,.25,.27,.25);K.C(a,1.96,b,.13,.17,.08,0xfffdf4,10);K.C(a+.05,2.16,b,.018,.018,.42,[0xef4444,0x0ea5e9,0xfacc15][i%3],6)});for(let i=0;i<9;i++)K.geo('daun',_ts,i%2?0x7cb342:0x8bc34a,2.6+(i%3)*.5,.55+(i/3|0)*.0,2+(i/3|0)*.5,.27,.29,.27);
  for(let i=0;i<4;i++)K.C(-3.1,.72,-2.9+i*1,.24,.2,.86,0xb88a55,10);const pn=tulis('KELAPA MUDA','Es kelapa · Jagung bakar · Rujak','#7a4a22',768,192);K.papan(pn,4.8,1.2,-7.12,3.5,0,-Math.PI/2);K.papan(pn,4.8,1.2,0,3.5,6.66,0);K.B(-7.04,3.5,0,.1,1.3,4.9,0x5b3820);K.B(0,3.5,6.58,4.9,1.3,.1,0x5b3820);jadi(K,240)}

 /* == menara penjaga pantai == */
 {const[x,z]=A.menara,K=susunA(x,z),W=0xf8fafc,M=0xe11d2e;[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]].forEach(([a,b])=>{K.B(a*1.12,1.5,b*1.12,.2,3.6,.2,0xc89a63,0,-b*.05,a*.05);K.bulat(a*1.15,b*1.15,.25)});K.B(0,3.2,0,4.4,.18,4.4,0xc89a63);[[0,1.7,3.4,.07],[0,-1.7,3.4,.07]].forEach(([a,b,w,d])=>K.B(a,1.6,b,w,.1,d,0xa77b4e,0,0,.6));
  K.B(.45,4.5,0,2.6,2.5,3,W);K.B(.45,3.75,0,2.66,.5,3.06,M);K.geo('kacaA',_b,0x24384e,-.87,4.8,0,.06,1,2.4);[-1,1].forEach(s=>K.geo('kacaA',_b,0x24384e,.45,4.8,s*1.52,1.6,1,.06));K.B(.1,5.9,0,4.6,.16,4.2,M,0,0,.06);K.B(.1,6.0,0,4.3,.1,3.9,W,0,0,.06);
  [[-2.1,0,.07,4.3],[0,-2.1,4.3,.07],[0,2.1,4.3,.07]].forEach(([a,b,w,d])=>[3.8,4.3].forEach(y=>K.B(a,y,b,w,.08,d,W)));[-2.1,2.1].forEach(b=>[-2.1,-.7].forEach(a=>K.B(a,3.8,b,.09,1.1,.09,W)));
  for(let i=0;i<9;i++)K.B(2.4+i*.32,3-i*.34,0,.36,.1,1.2,0xc89a63);[-.6,.6].forEach(s=>K.B(3.7,1.72,s,.1,.12,4.2,0xa77b4e,Math.PI/2,0,0));K.padat(3.7,0,1.5,.7,0,-9);const ps=new THREE.TorusGeometry(.42,.13,10,24).toNonIndexed();K.geo('licin',ps,0xff6a1a,-2.18,4,1.1,1,1,1,0,Math.PI/2);K.C(-1.9,7.2,-1.9,.05,.06,6.4,W,8);K.papan(tulis('PENJAGA PANTAI','Berenang di dalam batas pelampung','#c81e1e',768,192),3.9,1,-2.25,2.75,0,-Math.PI/2);jadi(K,260,true,true);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.05,8,1).translate(.85,0,0),new THREE.MeshLambertMaterial({map:cv(64,32,(g,w,h)=>{g.fillStyle='#dc2626';g.fillRect(0,0,w,h/2);g.fillStyle='#facc15';g.fillRect(0,h/2,w,h/2)}),side:THREE.DoubleSide}));b.position.set(x-1.9,9.8+ptH(x,z),z-1.9);G.add(b);A.bendera=b}

 /* == voli pantai, istana pasir, selancar, perahu nelayan == */
 {const[x,z]=A.voli,K=susunA(x,z,Math.PI/2);[-4.8,4.8].forEach(a=>{K.C(a,1.5,0,.07,.08,3.1,0xffffff,10);K.C(a,.5,0,.16,.16,1,0x0ea5e9,12);K.bulat(a,0,.25)});for(let i=0;i<=24;i++)K.B(-4.8+i*.4,2.2,0,.02,.96,.02,0xf1f5f9);for(let i=0;i<=5;i++)K.B(0,1.74+i*.19,0,9.6,i%5?.02:.08,.03,i%5?0xf1f5f9:0xfacc15);[[-4.3,0,.08,16.6],[4.3,0,.08,16.6],[0,-8.3,8.6,.08],[0,8.3,8.6,.08]].forEach(([a,b,w,d])=>K.B(a,.3,b,w,.05,d,0x1d4ed8));const by=ptH(x,z);K.geo('licin',new THREE.SphereGeometry(1,18,12).toNonIndexed(),0xfacc15,1.8,.46,3.4,.2,.2,.2);const g=jadi(K,150);g.position.y=by*.6}
 [[-516,34],[-519,152],[-514,208]].forEach(([x,z],n)=>{const K=susunA(x,z,n),c=0xd9bd86,d=0xc9aa70;K.C(0,.18,0,1.5,1.8,.4,d,14);[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach(([a,b])=>{K.C(a,.75,b,.27,.32,.9,c,12);K.C(a,1.4,b,.02,.34,.45,d,12)});K.B(0,.62,0,1.3,.6,1.3,c);K.C(0,1.15,0,.34,.4,.7,c,12);K.C(0,1.72,0,.02,.42,.5,d,12);K.C(0,2.15,0,.015,.015,.5,0x8a5a33,5);K.B(.17,2.3,0,.32,.2,.02,kain[n]);for(let i=0;i<8;i++)K.B(-.75+i*.215,.68,.98,.12,.18,.12,d);K.C(1.9,.2,1,.2,.15,.36,kain[n+1],12,'licin');K.C(2.2,.12,-.7,.03,.03,.7,0x8a5a33,6);K.bulat(0,0,1.4);jadi(K,110,true,true)});
 {const K=susunA(-478,96),sp=new THREE.SphereGeometry(1,18,14).toNonIndexed();[-1.9,1.9].forEach(a=>K.B(a,.7,0,.12,1.4,.12,0x9a6b3f));[.5,1.2].forEach(y=>K.B(0,y,0,4.4,.1,.12,0x9a6b3f));for(let i=0;i<5;i++){K.geo('licin',sp,kain[i],-1.5+i*.75,1.35,.22,.3,1.4,.05,-.14);K.geo('licin',sp,0xffffff,-1.5+i*.75,1.35,.235,.07,1.36,.05,-.14)}K.padat(0,0,2.2,.4,0,-9);jadi(K,140,true,true)}
 const perahu=(K,c,c2)=>{const n=16,q=(u,s,y)=>{const w=.62*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),2.6)),.8),nk=.95*Math.pow(Math.abs(u),4);return[s*w*(.42+.58*y),.12+nk+y*.78,u*4.2]};
  for(let i=0;i<n;i++){const u=-1+i*2/n,v=-1+(i+1)*2/n;for(const s of[-1,1]){const f=(a,b,co)=>{const p=[q(u,s,a),q(v,s,a),q(v,s,b),q(u,s,b)];K.muka('polos',s>0?p.reverse():p,co);const e=[q(u,s*.9,a),q(v,s*.9,a),q(v,s*.9,b),q(u,s*.9,b)];K.muka('polos',s>0?e:e.reverse(),0xc9a06a)};f(0,.6,c);f(.6,.8,0xfffaf0);f(.8,1,c2)}const a=q(u,-1,.12),b=q(v,-1,.12),e=q(v,1,.12),d=q(u,1,.12);K.muka('polos',[a,b,e,d],0x9a6b3f);K.muka('polos',[d,e,b,a],c)}
  [-1.6,0,1.6].forEach(z=>K.B(0,.78,z,1.1,.07,.34,0xc89a63));[-1.9,1.9].forEach(z=>{K.B(0,1.02,z,5.4,.09,.09,0xd9bd86);[-1,1].forEach(s=>K.B(s*2.65,.65,z,.07,.75,.07,0xd9bd86))});[-1,1].forEach(s=>{K.geo('polos',_tc.pr||(_tc.pr=new THREE.CylinderGeometry(1,1,1,8).rotateX(Math.PI/2).toNonIndexed()),0xf1e6c8,s*2.65,.3,0,.1,.1,6.6)});K.C(0,2.6,.7,.05,.07,3.6,0xc89a63,8);K.geo('polos',_tc.pr,c2,.1,3.1,-.1,.13,.13,4.2,.35)};
 [[-524,164,1.45,0x0ea5e9,0xf97316],[-521,172,1.62,0xdc2626,0xfacc15],[-526,254,1.5,0x16a34a,0xf8fafc]].forEach(([x,z,r,a,b])=>{const K=susunA(x,z,r);perahu(K,a,b);K.padat(0,0,1.2,4,0,-9);const g=jadi(K,220,true,true);g.rotation.z=.05});
 // dua perahu mengapung di luar garis pelampung
 A.apung=[[-668,60,.4,0xfacc15,0x1d4ed8],[-655,188,-1.9,0xf8fafc,0xdc2626]].map(([x,z,r,a,b])=>{const K=susunA(0,0,0,false);perahu(K,a,b);const g=jadi(K);g.position.set(x,SL,z);g.rotation.y=r;circ.push([x,z,2.2]);return{g,x,z}});

 /* == pelampung batas renang == */
 {const P=[];for(let z=A.z0+6;z<A.z1-4;z+=7)P.push([A.xb-2,z]);for(const z of[A.z0+2,A.z1-2])for(let x=A.xb+5;x<ptGaris(z)-12;x+=7)P.push([x,z]);const n=P.length,g=new THREE.SphereGeometry(.62,12,9),m=new THREE.InstancedMesh(g,new THREE.MeshPhongMaterial({specular:0x777777,shininess:60}),n),c=new THREE.Color();for(let i=0;i<n;i++){c.set(i%2?0xffffff:0xff4a1c);m.setColorAt(i,c)}m.frustumCulled=false;G.add(m);A.pelampung=m;A.pelampungP=P}
 /* == camar == */
 {const P=[],C=[],W_=[],f=(a,b,c,w,k)=>{[a,b,c].forEach(v=>{P.push(...v);C.push(...k)});W_.push(...w)};for(const s of[-1,1]){const w=[1,1,1],g=[.62,.66,.72],h=[.16,.17,.2];f([s*.08,0,.16],[s*.08,0,-.14],[s*.62,.03,-.08],[0,0,.6],w);f([s*.08,0,.16],[s*.62,.03,-.08],[s*.6,.03,.2],[0,.6,.6],w);f([s*.6,.03,.2],[s*.62,.03,-.08],[s*1.2,0,-.2],[.6,.6,1.25],g);f([s*1.02,.01,.02],[s*1.0,.01,-.14],[s*1.25,0,-.24],[1,1,1.3],h);f([0,.1,.1],[s*.1,0,.1],[0,0,.5],[0,0,0],w);f([0,.1,.1],[s*.1,0,.1],[0,.02,-.45],[0,0,0],w);f([0,-.09,.05],[s*.1,0,.1],[0,0,.5],[0,0,0],g);f([0,-.09,.05],[s*.1,0,.1],[0,.02,-.45],[0,0,0],g);f([0,.02,-.38],[s*.02,.02,-.4],[s*.16,.03,-.66],[0,0,0],w)}f([-.03,.01,.48],[.03,.01,.48],[0,-.02,.64],[0,0,0],[1,.7,.1]);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('aS',new THREE.Float32BufferAttribute(W_,1));
  const m=new THREE.InstancedMesh(g,new THREE.ShaderMaterial({uniforms:PNTI.u,vertexColors:true,side:THREE.DoubleSide,vertexShader:'attribute float aS;uniform float t;varying vec3 vC;void main(){float f=instanceMatrix[3].x*.05+instanceMatrix[1].y*9.,k=t*6.5+f*4.,g=smoothstep(-.35,.35,sin(t*.5+f));vec3 p=position;p.y+=aS*aS*(.30*sin(k)*g+.10);vC=color;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);}',fragmentShader:'uniform float siang,senja;varying vec3 vC;void main(){gl_FragColor=vec4(vC*mix(.22,1.,siang)*mix(vec3(1.),vec3(1.05,.82,.68),senja),1.);}'}),14);m.frustumCulled=false;G.add(m);A.camar=m}
 /* == langit laut: awan rendah, semburat di kaki langit, matahari terbenam == */
 {const aw=AWANA.clone();aw.position.set(-560,-70,-60);aw.userData.nc=true;A.awan=aw;G.add(aw);
  const t=cv(256,128,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.55,'rgba(255,255,255,.28)');q.addColorStop(1,'rgba(255,255,255,.95)');g.fillStyle=q;g.fillRect(0,0,w,h);/* kedua ujungnya memudar */g.globalCompositeOperation='destination-in';const e=g.createLinearGradient(0,0,w,0);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(.16,'#000');e.addColorStop(.84,'#000');e.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=e;g.fillRect(0,0,w,h)}),c=new THREE.Mesh(new THREE.CylinderGeometry(1290,1290,330,40,1,true,Math.PI,Math.PI),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,side:THREE.BackSide}));c.position.set(-520,155,-20);c.renderOrder=-3;c.frustumCulled=false;G.add(c);A.semburat=c;
  const st=cv(256,256,(g,w)=>{const q=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);q.addColorStop(0,'rgba(255,250,224,1)');q.addColorStop(.17,'rgba(255,236,170,1)');q.addColorStop(.2,'rgba(255,190,100,.5)');q.addColorStop(1,'rgba(255,130,60,0)');g.fillStyle=q;g.fillRect(0,0,w,w)}),s=new THREE.Sprite(new THREE.SpriteMaterial({map:st,transparent:true,depthWrite:false,fog:false,opacity:0}));s.position.set(-1700,60,180);s.scale.set(420,420,1);s.renderOrder=-2;s.visible=false;G.add(s);A.surya=s}

 /* == papan lahan pelabuhan == */
 {const[x,z]=A.tanda,K=susunA(x,z,-Math.PI/2);[-3.4,3.4].forEach(a=>{K.C(a,2.2,0,.12,.15,4.6,0x59616b,10);K.bulat(a,0,.25)});K.B(0,3.6,0,8.2,2.7,.2,0x1f2937);K.papan(tulis('PELABUHAN MILITER','Lahan ini disiapkan untuk pelabuhan dan kapal induk','#22384f',1024,320),7.9,2.45,0,3.6,.12,0);jadi(K,240)}
 G.updateMatrixWorld(true)}
