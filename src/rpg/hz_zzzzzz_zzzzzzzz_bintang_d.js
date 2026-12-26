/* =====================================================================
   EKSPEDISI BINTANG v2.66. Bagian D: skuadron robot pesawat dan portal pulang.
     EBW       robot pesawat geladak (WIK: ORION, VANGUARD, RAJAWALI, SATRIA) sebagai kawan di antariksa.
               Saat Nox datang mereka lepas landas dari geladak, terbang dalam wujud pesawat, berubah menjadi robot
               di dekat sasaran besar, lalu mendarat lagi setelah musuh habis. Bentuknya dibuat ulang dari WIK (salinan sendiri),
               jadi unit di geladak dunia tidak tersentuh.
     EBPT      portal pulang: tombol PULANG membuka portal di depan kapal; terbang masuk = pulang ke geladak Nusantara.
               Kemajuan bab disimpan di RS.eb.l supaya bisa dilanjutkan dari titik aman terakhir.
   ===================================================================== */
const EBW={L:[],siap:false,diam:0,kabar:0};
function ebWiraBuat(){if(EBW.siap)return;EBW.siap=true;WIK.forEach((K,i)=>{const bentuk=j=>{const f=K.F.findIndex(q=>q.j===j);if(f<0)return null;try{const m=K.F[f].buat(),g=new THREE.Group();m.g.scale.setScalar(K.F[f].s);g.add(m.g);if(j==='robot'&&typeof wrDiri==='function')try{wrDiri(m)}catch(e){}g.traverse(q=>{if(q.isMesh){q.castShadow=false;q.receiveShadow=false}});if(m.r&&m.r.sj)m.r.sj.visible=false;g.visible=false;EBS.add(g);return{g,m,y:j==='robot'?-14*(K.u||1):0}}catch(e){console.warn('ebWira',K.id,e);return null}};
  const P=bentuk('pesawat'),Rb=bentuk('robot');if(!P)return;const c=ebPijar(K.ph||0x38b0ff);c.scale.setScalar(26*(K.u||1));c.position.z=-11*(K.u||1);P.g.add(c);
  EBW.L.push({K,i,P,Rb,c,p:new THREE.Vector3(),q:new THREE.Quaternion(),st:'parkir',md:0,e:null,cd:Math.random(),rcd:3+Math.random()*3,t:0,v:0,ofs:new THREE.Vector3(serak(1),serak(.4),serak(1)).normalize(),dek:K.dek})})}
const ebWiraLuncur=()=>EB.M.some(e=>!e.mati&&e.j!=='puing');
function ebWiraTick(dt){if(!EB.on||KPB.tanpaRobot)return;const ada=ebWiraLuncur()&&!EB.diam;if(ada&&!EBW.siap)ebWiraBuat();
 if(ada&&EBW.L.some(w=>w.st==='parkir')&&(EBW.kabar-=dt)<=0){EBW.kabar=30;ebPesan('arunika','🛩️ <b>Skuadron robot pesawat</b> lepas landas! ORION, VANGUARD, RAJAWALI, dan SATRIA ikut bertempur.',3.5)}
 if(!ada)EBW.diam+=dt;else EBW.diam=0;
 EBW.L.forEach((w,n)=>{if(w.st==='pemain')return;/* dikemudikan pemain: galaksi_c.js */w.t+=dt;const deck=()=>ebDunia(w.dek[0],KPB.dk+3,w.dek[1],_eb1);
  if(w.st==='parkir'){if(ada&&w.t>n*.7&&!(w.ist>EB.t)){w.st='luncur';if(w.c)w.c.visible=true;w.t=0;w.p.copy(deck());w.q.copy(EB.q);w.v=EB.v;ebFx(w.p.x,w.p.y,w.p.z,{t:.4,s:30,s1:10,c:0xffffff,c1:w.K.ph,a:1})}else{ebWiraPajang(w);return}}
  if(w.st==='luncur'){w.v=Math.min(260,w.v+dt*160);_eb2.set(0,.18,1).applyQuaternion(EB.q).normalize();_ebo.position.copy(w.p);_ebo.lookAt(_eb3.copy(w.p).add(_eb2));w.q.rotateTowards(_ebo.quaternion,dt*2);w.p.addScaledVector(_eb2.set(0,0,1).applyQuaternion(w.q),w.v*dt);if(w.t>2.2){w.st='tempur';w.t=0}}
  else if(w.st==='tempur'){if(EBW.diam>4){w.st='pulang';w.t=0}
   if(!w.e||w.e.mati||(w.tc=(w.tc||0)-dt)<=0){w.tc=1.2;let b=null,bs=1e18;for(const e of EB.M){if(e.mati||e.j==='puing'||e.kubah&&e.kubah.visible&&e.J.bos)continue;let d=e.p.distanceToSquared(w.p)*(e.j==='torpedo'?.3:1)*(e.p.distanceToSquared(EB.p)<1e6?.6:1);if(d<bs){bs=d;b=e}}w.e=b}
   const e=w.e,besar=e&&(e.J.besar||e.J.diam);if(!e){w.md=0;const o=_eb2.set(Math.sin(w.t*.4+n*1.6)*500,180,Math.cos(w.t*.4+n*1.6)*500).add(EB.p);ebWiraSetir(w,o,dt,160)}
   else{const d=e.p.distanceTo(w.p),mau=besar&&d<e.r+700?1:0;if(mau!==w.md&&w.Rb){w.md=mau;ebFx(w.p.x,w.p.y,w.p.z,{t:.5,s:20,s1:60,c:0xffffff,c1:w.K.ph,a:1,k:1});bunyi('nyala',{v:.15})}
    if(w.md){// robot: melayang di samping sasaran dan menembak
     const o=_eb2.copy(w.ofs).multiplyScalar(e.r+380).add(e.p);w.p.lerp(o,Math.min(1,dt*.6));_ebo.position.copy(w.p);_ebo.lookAt(e.p);w.q.slerp(_ebo.quaternion,Math.min(1,dt*3));w.v=0}
    else{const o=w.st_l?_eb2.copy(w.p).addScaledVector(_eb3.set(0,0,1).applyQuaternion(w.q),300):_eb2.copy(e.p).addScaledVector(w.ofs,e.r+60);ebWiraSetir(w,o,dt,e.j==='torpedo'?240:220);if(!w.st_l&&d<e.r+160){w.st_l=1;w.lt=1.4}if(w.st_l&&(w.lt-=dt)<=0)w.st_l=0}
    w.cd-=dt;const ar=_eb3.copy(e.p).sub(w.p).normalize(),mk=_eb4.set(0,0,1).applyQuaternion(w.q).dot(ar);if(w.cd<=0&&d<(w.md?1400:1100)&&mk>(w.md?.6:.9)){w.cd=w.md?.32:.45;const a=w.p.clone().addScaledVector(ar,12*(w.K.u||1));const ke=ebBidik(a,e,1200),dr=ke.clone().sub(a).normalize();ebPel(a,{d:dr,v:1200,c:w.K.w,w:1.6,l:30,T:2,kawan:1,rusak:w.md?6:3});ebFx(a.x,a.y,a.z,{t:.08,s:8,s1:3,c:0xffffff,c1:w.K.w,a:1})}
    if((w.rcd-=dt)<=0&&d<2600&&e.j!=='torpedo'){w.rcd=9+Math.random()*4;const a=w.p.clone();EB.R.push({p:a,d:_eb3.copy(e.p).sub(a).normalize().clone(),v:200,e,t:0})}}}
  else if(w.st==='pulang'){w.md=0;const k=deck(),d=w.p.distanceTo(k);ebWiraSetir(w,_eb2.copy(k).addScaledVector(_eb3.set(0,1,0).applyQuaternion(EB.q),Math.min(160,d*.4)),dt,Math.max(EB.v+20,Math.min(240,d)));if(d<40||w.t>25){w.st='parkir';w.t=0;w.e=null;ebFx(k.x,k.y,k.z,{t:.4,s:24,s1:8,c:0xffffff,c1:w.K.ph,a:.9})}if(ada){w.st='tempur';w.t=0}}
  // gambar
  const robot=w.md&&w.Rb;w.P.g.visible=!robot;if(w.Rb)w.Rb.g.visible=!!robot;const G=robot?w.Rb:w.P;G.g.position.copy(w.p);G.g.quaternion.copy(w.q);if(robot)G.g.position.addScaledVector(_eb3.set(0,1,0).applyQuaternion(w.q),G.y*.35);
  if(!robot&&ebHalus&&Math.random()<dt*20){const v=_eb3.set(0,0,-10*(w.K.u||1)).applyQuaternion(w.q).add(w.p);ebFx(v.x,v.y,v.z,{t:.4,s:5,s1:1,c:0xbfe6ff,c1:w.K.ph,a:.7})}})}
function ebWiraSetir(w,ke,dt,v){_ebo.position.copy(w.p);_ebo.lookAt(ke);w.q.rotateTowards(_ebo.quaternion,dt*2.6);w.v+=(v-w.v)*Math.min(1,dt*2);w.p.addScaledVector(_eb2.set(0,0,1).applyQuaternion(w.q),w.v*dt);
 // jangan menembus lambung Nusantara
 const l=ebLokal(w.p,_eb3);if(ebDalam(l,25))w.p.add(_eb4.copy(w.p).sub(EB.p).normalize().multiplyScalar(dt*300))}
function ebWiraParkir(){EBW.L.forEach(w=>{w.st='parkir';w.t=0;w.e=null;w.md=0;w.P.g.visible=false;if(w.Rb)w.Rb.g.visible=false});EBW.diam=0;EBW.kabar=0}

/* ---------- portal pulang ---------- */
const EBPT=(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},o:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:EB_DERAU+`uniform float t,o;varying vec2 q;void main(){float r=length(q),a=atan(q.y,q.x);if(r>1.)discard;float s=a*3.+log(r+.02)*-4.-t*3.;float g=n3(vec3(cos(s)*2.,sin(s)*2.,r*3.-t*.5));float sp=.5+.5*sin(s*2.+g*4.);
 vec3 c=mix(vec3(.25,.85,1.),vec3(1.,.82,.35),smoothstep(.2,.9,sp*g+.2));float k=smoothstep(1.,.86,r)*(smoothstep(.0,.5,r)*(.35+.65*sp*g)+exp(-r*r*14.)*1.4)+smoothstep(.05,.0,abs(r-.94))*1.3;gl_FragColor=vec4(c*k*o,1.);}`});m.toneMapped=false;
 const g=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m);g.scale.setScalar(560);g.visible=false;g.frustumCulled=false;g.renderOrder=8;EBS.add(g);return{g,m,on:0,t:0}})();
function ebPortal(){if(!EB.on||EB.diam||EB.sinema||EB.kalah||EB.selesai)return;const P=EBPT;if(P.on){P.on=0;P.g.visible=false;if(EB.titikPortal){EB.titik=EB.titikLama;EB.titikN=EB.titikNLama;EB.titikPortal=0}ebPesan('ai','Portal pulang ditutup.',1.8);return}
 P.on=1;P.t=0;P.g.position.copy(EB.p).addScaledVector(ebMaju(_eb1),1300).add(_eb2.set(0,40,0).applyQuaternion(EB.q));P.g.quaternion.copy(EB.q);P.m.uniforms.o.value=0;EB.titikLama=EB.titik;EB.titikNLama=EB.titikN;EB.titik=P.g.position;EB.titikN='Portal pulang';EB.titikPortal=1;bunyi('sihir',{v:.6});
 ebPesan('ai','🌀 <b>Portal pulang</b> terbuka di depan. Terbang masuk untuk pulang ke geladak Nusantara. Tekan PULANG lagi untuk menutupnya.',4,1)}
function ebPortalTick(dt){const P=EBPT;if(!P.on){return}P.t+=dt;P.m.uniforms.t.value=EB.t;P.m.uniforms.o.value=Math.min(1,P.t*1.5)*(P.t>45?Math.max(0,1-(P.t-45)):1);P.g.visible=true;if(ebHalus&&Math.random()<dt*20){const a=Math.random()*6.283,v=_eb1.set(Math.cos(a)*260,Math.sin(a)*260,0).applyQuaternion(P.g.quaternion).add(P.g.position);ebFx(v.x,v.y,v.z,{v:[(P.g.position.x-v.x)*.8,(P.g.position.y-v.y)*.8,(P.g.position.z-v.z)*.8],t:1.2,s:14,s1:4,c:0x9ff0ff,c1:0xffc45a,a:.9,k:2})}
 if(P.t>46){P.on=0;P.g.visible=false;if(EB.titikPortal){EB.titik=EB.titikLama;EB.titikN=EB.titikNLama;EB.titikPortal=0}return}
 // masuk: titik tengah kapal menembus bidang portal di dalam lingkarannya
 const l=_eb2.copy(EB.p).sub(P.g.position).applyQuaternion(_ebq.copy(P.g.quaternion).invert());if(Math.abs(l.z)<60&&Math.hypot(l.x,l.y)<300)ebPortalMasuk()}
function ebPortalMasuk(){const P=EBPT;P.on=0;EB.diam=true;EB.titik=EB.titikPortal?EB.titikLama:EB.titik;EB.titikPortal=0;ebSimpanLanjut();bunyi('lenyap',{v:.8});bunyi('nyala',{v:.6});const t0=EB.t,u=EBWR.material.uniforms;u.c.value.setHex(0xffd27a);
 EB.sinema=dt=>{const k=EB.t-t0;EBWR.visible=true;EBWR.position.copy(EB.p).addScaledVector(ebMaju(_eb1),1500);EBWR.quaternion.copy(EB.q);u.t.value=EB.t;u.o.value=Math.min(1,k);EB.v=85+Math.min(1,k)*600;P.g.visible=k<.6;
  const o=_eb2.set(0,110,-430).applyQuaternion(EB.q).add(EB.p);EBK.position.lerp(o,1-Math.exp(-dt*5));EBK.up.set(0,1,0).applyQuaternion(EB.q);EBK.lookAt(_eb3.set(0,20,300).applyQuaternion(EB.q).add(EB.p));
  if(k>2.6&&!EB.pulangP){EB.pulangP=1;u.c.value.setHex(0x7fc8ff);ebKeluar('Pulang lewat Portal Bintang 🌀')}}}
// simpan titik aman bab yang sedang berjalan, supaya bisa dilanjutkan
function ebSimpanLanjut(){if(!EB.on||EB.selesai||EB.bab==null)return;const R_=ebSimpanan();const p=EB.cpP||EB.p;R_.l={i:EB.bab,li:EB.cpi??0,p:p.toArray().map(v=>Math.round(v)),Y:+(EB.cpY||0).toFixed(3),P:+(EB.cpPi||0).toFixed(3)};rsave()}
Object.assign(window.__eb,{EBW,EBPT,ebPortal});
