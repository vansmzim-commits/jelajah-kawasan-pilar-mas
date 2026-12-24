/* =====================================================================
   GERBANG BINTANG v2.74 — cincin raksasa di atas laut, khusus untuk kapal induk Nusantara.
     GBN          pusat cincin (x, y, z), jari-jari lubang r; bidangnya menghadap timur dan barat
     GBN.nyala    0 redup .. 1 menyala penuh (film keberangkatan)
   Pemain memilih rute di Meja Rute (geladak), lewat Laksamana Bahari, atau tombol ANTARIKSA di anjungan.
   Sesudah itu kapal terbang masuk ke cincin ini: film di ..._v_film.js.
   Kapten yang mengemudikan kapal sendiri menembus cincin juga membuka daftar rute.
   ===================================================================== */
const GBN={x:-1500,y:176,z:-186,r:127,G:null,nyala:0,u:{t:{value:0},a:{value:0},k:{value:0},w:{value:0}},sisi:0,jeda:0};
const gbPortalM=()=>new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:GBN.u,vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform float t,a,k,w;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(q),v=r*3.4-w;vec2 p=mat2(cos(v),-sin(v),sin(v),cos(v))*q;float c=n(p*3.1+t*.08)*.55+n(p*8.)*.3+n(p*21.)*.15;
 vec3 o=mix(vec3(.012,.02,.09),vec3(.16,.13,.58),c*c*1.5);o=mix(o,vec3(.16,.7,1.),smoothstep(.48,.95,c)*(.55+.45*a));
 float s=.5+.5*sin(atan(p.y,p.x)*5.+r*9.);o+=vec3(.25,.5,1.)*pow(s,6.)*(.10+.4*a)*(1.-r);
 vec2 g=p*26.;float b=h(floor(g));o+=vec3(1.,.95,.86)*step(.93,b)*smoothstep(.3,.04,length(fract(g)-.5))*(.6+.4*sin(t*3.+b*40.));
 o+=vec3(1.,.86,.6)*exp(-r*(7.-2.2*a))*(.7+a*.5)+vec3(.35,.85,1.)*smoothstep(.80,1.,r)*(.7+a);o+=vec3(.7,.9,1.)*k*exp(-pow((r-k*1.1)*5.,2.))*1.5;
 gl_FragColor=vec4(o*(.72+.4*a),1.);}`});
function gbBangun(){if(GBN.G)return;const G=GBN.G=new THREE.Group(),ku=GFX.r?1:0,M0=keras({sh:110,rim:.3}),M=M0.clone();M.onBeforeCompile=M0.onBeforeCompile;M.customProgramCacheKey=M0.customProgramCacheKey;M.extensions=M0.extensions;kiPantul(M,{kabut:.42});
 const T=6.28318,r=GBN.r,W=[0x4a5768,0x65748a,0x2d3746,0xd9a93a,0x67e2ff],pas=(f,par=G)=>{const m=new THREE.Mesh(rakitT(f),M);m.userData.nc=true;m.frustumCulled=false;par.add(m);return m};
 // cincin luar: 36 blok berlapis, pelat emas, alur cahaya di muka dan di dinding dalam
 pas(R=>{const n=36,ls=T*(r+13)/n;for(let i=0;i<n;i++){const a=(i+.5)/n*T,c=Math.cos(a),s=Math.sin(a),e=[0,0,a+Math.PI/2],di=(q,z,w,h,d,k,g,rr=1.2)=>R.ta(kotakB(w,h,d,rr),k,[c*q,s*q,z],e,1,g?{g:1}:undefined);
   di(r+12,0,ls*.985,22,i%2?26:30,i%2?W[0]:W[1]);di(r+3.4,0,ls*.9,3,34,W[2]);di(r+21.5,0,ls*.8,5,20,W[2]);[-1,1].forEach(z=>{di(r+13,z*(i%2?13.4:15.4),ls*.62,9,1.4,W[2],0,.4);di(r+13,z*(i%2?14.3:16.3),ls*.4,1.5,.6,W[4],1,.2);di(r+6.4,z*(i%2?13.6:15.6),ls*.9,1.6,1.2,W[3],0,.3);if(!ku){di(r+20.6,z*(i%2?12.8:14.8),ls*.7,1,1,W[3],0,.3);R.ta(cylG(1,1,1.6,10),W[1],[c*(r+17),s*(r+17),z*(i%2?14:16)],[Math.PI/2,0,0])}});di(r+1.6,0,ls*.55,.8,8,W[4],1,.2)}
  // sembilan kunci besar yang menjepit cincin
  for(let i=0;i<9;i++){const a=i/9*T+Math.PI/2,c=Math.cos(a),s=Math.sin(a),e=[0,0,a-Math.PI/2];R.ta(kotakB(19,30,42,2.4),W[2],[c*(r+16),s*(r+16),0],e);R.ta(kotakB(13,24,46,2),W[1],[c*(r+17),s*(r+17),0],e);[-1,1].forEach(z=>{R.ta(kotakB(9,5,2,.6),W[3],[c*(r+25),s*(r+25),z*23.4],e);R.ta(new THREE.OctahedronGeometry(4.6,0),W[4],[c*(r+14),s*(r+14),z*23.4],e,[.8,1.5,.4],{g:1})});R.ta(kotakB(23,5,30,1.2),W[3],[c*(r+31),s*(r+31),0],e)}});
 // cincin dalam yang berputar
 GBN.putar=pas(R=>{for(let i=0;i<27;i++){const a=i/27*T,c=Math.cos(a),s=Math.sin(a),k=i%3===0;R.ta(kotakB(T*(r-1.5)/27*.93,k?7:4.4,k?17:12,.8),k?W[3]:W[1],[c*(r-1.4),s*(r-1.4),0],[0,0,a+Math.PI/2]);[-1,1].forEach(z=>R.ta(kotakB(k?6:12,1,.6,.2),W[4],[c*(r-1.4),s*(r-1.4),z*(k?8.7:6.2)],[0,0,a+Math.PI/2],1,{g:1}))}});
 // dua menara candi bentar yang berdiri dari dasar laut, sisi dalamnya tegak
 pas(R=>{[-1,1].forEach(q=>{let y=-GBN.y-10;const L=[[74,52,60],[64,46,52],[56,40,46],[48,36,42],[40,32,36],[31,28,30],[22,22,24],[13,16,16]];L.forEach(([w,h,d],i)=>{const x=q*(r+38+w/2);R.ta(kotakB(w,h,d,2),i%2?W[1]:W[0],[x,y+h/2,0]);R.ta(kotakB(w+6,4,d+6,1.2),W[2],[x,y+h-1,0]);R.ta(kotakB(w+4,1.8,d+4,.6),W[3],[x,y+h+1.4,0]);
    [-1,1].forEach(z=>{for(let k=0,n=ku?1:Math.max(1,Math.round(w/16));k<n;k++)R.ta(kotakB(3,h*.56,1,.4),W[4],[x+(k-(n-1)/2)*(w/n),y+h*.46,z*(d/2+.3)],[0,0,0],1,{g:1});if(!ku){R.ta(kotakB(w*.86,2.2,1.4,.5),W[2],[x,y+h*.82,z*(d/2+.5)]);R.ta(kotakB(w*.86,2.2,1.4,.5),W[2],[x,y+h*.12,z*(d/2+.5)])}});
    // sayap ukiran bertingkat di sisi luar
    if(i<7&&!ku)R.ta(kotakB(5,h*.4,d*.5,1),W[3],[x+q*(w/2+1.5),y+h*.62,0]);y+=h});R.ta(new THREE.OctahedronGeometry(8,0),0xffd76a,[q*(r+44),y+13,0],[0,0,0],[.8,1.7,.8],{g:1});
   // lengan penahan cincin
   [-58,0,58].forEach(h=>{const x0=Math.sqrt((r+20)**2-h*h),x1=r+52;R.ta(kotakB(x1-x0+14,9,16,1.6),W[2],[q*(x0+x1)/2,h,0]);R.ta(kotakB(x1-x0+8,2,17.4,.6),W[3],[q*(x0+x1)/2,h+4,0]);R.ta(kotakB(x1-x0+4,1.4,17.2,.4),W[4],[q*(x0+x1)/2,h-1.5,0],[0,0,0],1,{g:1})})})});
 const d=GBN.cakram=new THREE.Mesh(new THREE.PlaneGeometry(1,1,1,1),gbPortalM());d.geometry.dispose();d.geometry=new THREE.CircleGeometry(r+1,72);d.userData.nc=true;d.frustumCulled=false;G.add(d);
 // pendar sejajar cakram, supaya tidak memotongnya
 const pdr=(w,s)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),new THREE.MeshBasicMaterial({map:glowS(w,1,1).material.map,color:w,transparent:true,opacity:0,depthWrite:false,fog:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));m.frustumCulled=false;G.add(m);return m};GBN.sinar=pdr(0x6fd0ff,560);GBN.inti=pdr(0xfff0cc,150);
 G.position.set(GBN.x,GBN.y,GBN.z);G.rotation.y=Math.PI/2;G.traverse(o=>{o.userData.nc=true});G.visible=false;scene.add(G)}
// menara gerbang ikut dihindari pilot; lorong di tengahnya menaikkan kapal setinggi lubang cincin
[-1,1].forEach(s=>PLNH.push([GBN.x,GBN.z+s*(GBN.r+72),52,235,0]));PLNH.push([GBN.x,GBN.z,104,GBN.y-36,0]);

/* ---------- detak: putaran, cahaya, dan kapten yang menembus cincin ---------- */
function gbTick(dt,t){const p=pl.position,d=Math.hypot(cam.position.x-GBN.x,cam.position.z-GBN.z),ada=ptAda&&!RK.or&&!EB.on&&d<(GFX.r?FLM.on?2600:880:3200)&&(started||FLM.on);if(!ada){if(GBN.G)GBN.G.visible=false}else{gbBangun();const g=GBN.G,U=GBN.u;g.visible=true;U.t.value=t/1000%2000;U.w.value=(U.w.value+dt*(.22+U.a.value*.9))%6.28318;if(KIV.awan&&d<1000&&Math.hypot(KI.x-GBN.x,KI.z-GBN.z)<900){KIV.awan.visible=false;if(PNTI.semburat&&KIV.kubah.visible&&KIV.kubah.material.uniforms.o.value>.5)PNTI.semburat.visible=false}/* awan tidak boleh terpotong cakram gerbang */U.a.value+=(GBN.nyala-U.a.value)*Math.min(1,dt*1.8);U.k.value=Math.max(0,U.k.value-dt*.7);GBN.putar.rotation.z+=dt*(.05+U.a.value*.8);GBN.sinar.material.opacity=(.10+.12*(1-dayF))+U.a.value*.22;GBN.inti.material.opacity=U.a.value*.32;GBN.inti.position.z=GBN.sinar.position.z=(cam.position.x>GBN.x?1:-1)*6}
 if(KI.km&&!FLM.on){const s=Math.sign(KI.x-GBN.x);if(GBN.sisi&&s!==GBN.sisi&&Math.abs(KI.z-GBN.z)<70&&Math.abs(KI.y+15-GBN.y)<95&&performance.now()>GBN.jeda){GBN.jeda=performance.now()+20000;SFX.magic();GBN.u.k.value=1;toast('🌌 Nusantara menembus Gerbang Bintang','Pilih rutenya');izBuka()}GBN.sisi=s}else GBN.sisi=0}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);gbTick(dt,t)}}
{const f=kaPeta;kaPeta=function(c,x,y,w,h,s,cx=KI.x,cz=KI.z,nama){const r=f(c,x,y,w,h,s,cx,cz,nama),X=a=>x+w/2+(a-cx)*s,Y=b=>y+h/2+(b-cz)*s;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const tt=(a,b,i,n,k)=>{const u=X(a),v=Y(b);if(u<x-20||u>x+w+20||v<y-20||v>y+h+20)return;c.fillStyle=k;c.beginPath();c.arc(u,v,7,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();if(nama){c.textAlign='center';c.fillStyle='#fff';kaF(c,900,15);c.fillText(n,u,v-13)}};tt(GBN.x,GBN.z,0,'Gerbang Bintang','#7a5cff');tt(PLN.dok[0]+70,PLN.dok[1],0,'Pelabuhan','#e9b43a');c.restore();return r}}

/* ---------- Meja Rute di geladak: meja bundar dengan peta tata surya bercahaya ---------- */
KIHL.push([IZG[0],IZG[1],2.1,0,3]);
KIBG.splice(KIBG.length-1,0,()=>{const G=new THREE.Group();G.position.set(IZG[0],KIB.dk,IZG[1]);KI.G.add(G);const M=keras({sh:110}),pas=(f,y=0,par=G)=>{const m=new THREE.Mesh(rakitT(f),M);m.position.y=y;par.add(m);return m};
 pas(R=>{R.ta(cylG(2.5,2.7,.14,40),0x2f3947,[0,.07,0]);R.ta(TRS(2.45,.05,8,48),0x5fe0ff,[0,.15,0],[Math.PI/2,0,0],1,{g:1});R.ta(bubut(tajam([[0,0],[1.15,0],[.9,.25],[.72,.6],[.8,.86],[1.55,.98],[1.66,1.06],[1.66,1.18],[1.5,1.22],[0,1.22]]),40),0x4d5a6b,[0,.12,0]);R.ta(TRS(1.62,.045,8,48),0xd9a93a,[0,1.28,0],[Math.PI/2,0,0]);R.ta(cylG(1.42,1.42,.03,40),0x0e3a5c,[0,1.35,0],[0,0,0],1,{g:.35});for(let i=0;i<8;i++){const a=i*.7854;R.ta(kotakB(.14,.62,.06,.02),0x5fe0ff,[Math.sin(a)*.84,.62,Math.cos(a)*.84],[0,a,0],1,{g:1})}
  // tiga layar kecil di tepi meja
  [0,2.094,4.189].forEach(a=>{R.di([0,0,0],[0,a,0],1,q=>{q.ta(kotakB(1,.08,.5,.03),0x2c3239,[0,1.36,1.72],[.5,0,0]);q.ta(kotakB(.86,.03,.36,.01),0x6fe6ff,[0,1.405,1.73],[.5,0,0],1,{g:1})})})});
 const H=new THREE.Group();H.position.y=2.35;H.rotation.x=.24;G.add(H);const PL_=[[0,.26,0xffd15a],[.5,.07,0xc9b08a],[.72,.1,0xf0c27a],[.95,.11,0x4fa8ff],[1.2,.09,0xe0704a],[1.52,.19,0xd9b98a],[1.86,.16,0xe8d8a0]],B_=new THREE.MeshBasicMaterial({color:0x6fdcff,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending});
 izCincin=[];PL_.forEach(([r,s,c],i)=>{if(r){const o=new THREE.Mesh(new THREE.TorusGeometry(r,.008,4,56).rotateX(Math.PI/2),B_);H.add(o)}const g=new THREE.Group(),m=new THREE.Mesh(sphG(1,18,12),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.92}));m.scale.setScalar(s);m.position.x=r;g.add(m);if(i===6){const k=new THREE.Mesh(new THREE.RingGeometry(1.35,2.1,32).rotateX(-1.35),new THREE.MeshBasicMaterial({color:0xf3e2b0,transparent:true,opacity:.7,side:THREE.DoubleSide}));m.add(k)}g.rotation.y=i*1.7;H.add(g);if(r)izCincin.push([g,.5/Math.sqrt(r*r*r)])});
 const kr=new THREE.Mesh(new THREE.CylinderGeometry(2,1.35,1.9,36,1,true).translate(0,2.3,0),kiPendar('float y=(q.y-1.35)/1.9;gl_FragColor=vec4(vec3(.2,.7,1.)*pow(1.-clamp(y,0.,1.),2.)*(.7+.3*sin(q.y*40.-t*4.))*o,1.);'));kr.material.uniforms.o.value=.5;G.add(kr);
 const L=label('Meja Rute','Pilih tujuan kapal',3.6);L.position.y=4.9;G.add(L);G.traverse(o=>{o.userData.nc=true})});
Object.assign(window,{__gb:{GBN,gbBangun}});
