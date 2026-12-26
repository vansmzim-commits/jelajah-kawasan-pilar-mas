/* =====================================================================
   EKSPEDISI BINTANG v2.62. Bagian B: kemudi, senjata Nusantara, musuh Nox, dan layar.
     kemudi    EB.Y arah, EB.P angguk (dibatasi supaya tidak terbalik), EB.v laju; miring saat berbelok hanya tampilan (EB.qv)
     senjata   8 meriam plasma (tahan TEMBAK, mengejar sasaran terkunci), 10 meriam cepat (menembak sendiri), 8 rudal pemburu,
               perisai ion, Meriam Inti Bumi (terisi dari kerusakan yang dibuat), dan LAJU
     EBJ       jenis musuh Nox; EB.M daftar musuh hidup; ebMusuh() memunculkan, ebLuka() melukai
     layar     #ebU: tugas, radio, batang lambung, radar, kanvas penanda sasaran; tombol sentuh dan papan ketik
   ===================================================================== */
Object.assign(EB,{Y:0,P:0,yr:0,pr:0,roll:0,laju:0,energi:1,lmax:1000,lambung:1000,perisai:0,pcd:0,rcd:0,inti:0,intiT:0,M:[],R:[],K:[],jaga:null,kunci:null,kt:0,ky:0,kp:0,kseret:0,skor:0,jatuh:0,diam:false,sinema:null,tugas:'',titik:null,dor:false,kuat:1,beam:[],aman:0,kenaT:0});
EB.tg=KIB.meriam.map(([x,z,a],i)=>({ry:a,rx:-.15,m:0,cd:.2+i*.15}));EB.kc=KIB.kecil.map(([x,z,a],i)=>({ry:a,rx:-.2,m:0,cd:i*.07,s:1,e:null}));
const ebLokal=(v,o=new THREE.Vector3())=>o.copy(v).sub(EB.p).applyQuaternion(_ebq.copy(EB.q).invert()),ebDunia=(x,y,z,o=new THREE.Vector3())=>o.set(x,y,z).applyQuaternion(EB.q).add(EB.p);
const ebMaju=(o=new THREE.Vector3())=>o.set(0,0,1).applyQuaternion(EB.q);
// badan kapal kira-kira elips: setengah lebar 70, tinggi 38, panjang 150 (pusat sedikit di atas garis air)
const ebDalam=(l,m=0)=>{const[a,b,c,y,z]=KPB.el;return(l.x/(a+m))**2+((l.y-y)/(b+m))**2+((l.z-z)/(c+m))**2<1},ebDalamP=l=>{const[a,b,c,y,z]=KPB.ep;return(l.x/a)**2+((l.y-y)/b)**2+((l.z-z)/c)**2<1};

/* ---------- jenis musuh Nox ---------- */
const EBJM={};const ebNoxM=k=>EBJM[k]||(EBJM[k]=kiNox(0));
const ebPijar=(()=>{const t=cv(64,64,(g,w,h)=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});return c=>{const m=new THREE.SpriteMaterial({map:t,color:c,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true});m.toneMapped=false;return new THREE.Sprite(m)}})();
const EBJ={
 pemburu:{n:'Pemburu Nox',geo:()=>ptPesawat(),s:4.4,hp:55,r:13,v:190,belok:1.5,skor:10,mesin:[[0,0,-11,10]],tembak:{cd:2.1,n:3,v:640,dmg:9,c:0xff4fd8}},
 pembom:{n:'Pembom Nox',geo:()=>ptInduk(),s:2.6,hp:320,r:28,v:90,belok:.55,skor:30,mesin:[[0,-3,0,26]],torpedo:{cd:5.5}},
 torpedo:{n:'Torpedo Nox',geo:()=>gget('ebTorp',()=>new THREE.IcosahedronGeometry(1,1)),s:3.2,hp:6,r:7,v:165,belok:2.2,skor:2,kecil:1,mesin:[[0,0,0,22]],dmg:70},
 penjelajah:{n:'Penjelajah Nox',geo:()=>ptInduk(),s:9,hp:4200,r:86,v:42,belok:.25,skor:200,besar:1,mesin:[[0,-10,0,90]],tembak:{cd:1.3,n:4,v:540,dmg:12,c:0xff4fd8},sinar:{cd:10,dps:110},anak:{cd:16,n:2}},
 relai:{n:'Menara Relai Nox',geo:()=>ptSarang(),s:14,hp:2000,r:120,v:0,belok:0,skor:120,besar:1,diam:1,mesin:[[0,135,0,60]],tembak:{cd:1,n:2,v:520,dmg:11,c:0xff4fd8}},
 puing:{n:'Satelit rusak',geo:()=>gget('ebPuing',()=>{const R_=new Rakit();R_.ta(pelat(3,2,4,.2),0x8a8f99);R_.ta(pelat(7,.2,3,.05),0x1d3f8a,[5,0,0],[0,0,.2]);R_.ta(pelat(7,.2,3,.05),0x1d3f8a,[-5,0,0],[0,0,-.3]);R_.ta(cylG(.9,.2,1.4,10),0xd0d4da,[0,1.6,0]);return R_.jadi()}),bahan:'kapal',s:2.4,hp:20,r:12,v:0,belok:0,skor:5,diam:1,mesin:[]},
 benteng:{n:'Benteng Induk Nox',geo:()=>ptInduk(),s:34,hp:9000,r:330,v:18,belok:.08,skor:1000,besar:1,bos:1,mesin:[[0,-40,0,320]],tembak:{cd:.95,n:3,v:540,dmg:10,c:0xff4fd8},sinar:{cd:12,dps:120},anak:{cd:14,n:3}},
 generator:{n:'Generator Perisai',geo:()=>gget('ebGen',()=>{const R_=new Rakit();R_.ta(sphG(1,24,16),0x7dfff0,[0,0,0],[0,0,0],1,{g:.95});R_.ta(TRS(1.5,.18,10,32),0x37245e,[0,0,0],[Math.PI/2,0,0]);R_.ta(TRS(1.5,.18,10,32),0x7a3fd0,[0,0,0],[0,0,0]);return R_.jadi()}),s:14,hp:1200,r:30,v:0,belok:0,skor:150,diam:1,ikut:1,mesin:[[0,0,0,70]]}};
const ebKapalM=kiSekali(()=>kiBahan(2));
function ebMusuh(j,p,o={}){const J=EBJ[j],g=new THREE.Mesh(J.geo(),J.bahan==='kapal'?ebKapalM():ebNoxM(j==='generator'?'g':'n'));g.scale.setScalar(J.s*(o.s||1));g.castShadow=false;g.frustumCulled=true;
 const e={j,J,g,p:new THREE.Vector3(...p),q:new THREE.Quaternion(),v:J.v*(o.cepat||1),hp:J.hp*(o.hp||1)*(EB.mudah?.75:1),hm:0,r:J.r*(o.s||1),st:'serang',st_t:0,cd:(J.tembak?J.tembak.cd:3)*Math.random()+1,tcd:(J.torpedo?J.torpedo.cd:0)*(.4+Math.random()*.6),scd:J.sinar?J.sinar.cd*.6:0,acd:J.anak?J.anak.cd*.5:0,o,ofs:new THREE.Vector3(serak(140),serak(80),serak(140)),kebal:0};e.hm=e.hp;
 if(o.arah)e.q.setFromEuler(new THREE.Euler(0,o.arah,0));else{_ebo.position.copy(e.p);_ebo.lookAt(EB.p);e.q.copy(_ebo.quaternion)}
 J.mesin.forEach(([x,y,z,s])=>{const c=ebPijar(j==='generator'?0x7dfff0:j==='torpedo'?0xff4fd8:0xd06bff);c.position.set(x/J.s,y/J.s,z/J.s);c.scale.setScalar(s/J.s);g.add(c)});
 if(j==='benteng'||o.perisai){const s=new THREE.Mesh(gget('ebBola',()=>new THREE.SphereGeometry(1,48,24)),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},o:{value:1}},vertexShader:'varying vec3 n,w,q;void main(){q=position;n=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);w=-v.xyz;gl_Position=projectionMatrix*v;}',fragmentShader:'uniform float t,o;varying vec3 n,w,q;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(w))),2.2);float g=.5+.5*sin(q.y*40.+t*3.)*sin(q.x*30.-t*2.);gl_FragColor=vec4(vec3(.85,.35,1.)*(f*.9+g*.05)*o,1.);}'}));s.material.toneMapped=false;s.scale.set(11.5,5.2,11.5);s.position.y=.6;g.add(s);e.kubah=s}
 g.position.copy(e.p);g.quaternion.copy(e.q);EBS.add(g);EB.M.push(e);return e}
function ebMusuhBuang(e){EBS.remove(e.g);e.g.children.forEach(c=>{if(c.material&&c.material!==ebNoxM('n'))c.material.dispose()});EB.M=EB.M.filter(q=>q!==e);if(EB.kunci===e)EB.kunci=null}
function ebMati(e,diam){if(e.mati)return;e.mati=1;const J=e.J,s=J.besar?Math.min(140,e.r*.8):Math.max(8,e.r*.9);if(!diam){ebLedak(e.p.x,e.p.y,e.p.z,s,J.kecil?0xff6ad8:0xff8a3a,{pecah:J.kecil?0:J.besar?14:7});if(J.besar)for(let i=1;i<6;i++)setTimeout(()=>EB.on&&ebLedak(e.p.x+serak(e.r),e.p.y+serak(e.r*.3),e.p.z+serak(e.r),s*.6),i*180);EB.skor+=J.skor;if(!J.kecil)EB.jatuh++;EB.inti=Math.min(1,EB.inti+(J.besar?.2:.03))}
 ebMusuhBuang(e);e.o.mati&&e.o.mati(e)}
function ebLuka(e,n,v){if(e.mati)return;if(e.kebal>0||e.kubah&&e.kubah.visible){if(v&&ebHalus)ebFx(v.x,v.y,v.z,{t:.35,s:e.r*.25,s1:e.r*.5,c:0xd06bff,c1:0x5020a0,a:.9,k:1});return}e.hp-=n*EB.kuat;EB.inti=Math.min(1,EB.inti+n/9000);e.kena=.12;
 if(v){ebFx(v.x,v.y,v.z,{t:.22,s:8,s1:3,c:0xfff0c0,c1:0xff6a20,a:1.1});if(ebHalus&&Math.random()<.4)ebFx(v.x,v.y,v.z,{t:1.6,s:6,s1:16,c:0x2e2a34,c1:0x141318,a:.45,v:[serak(6),serak(6),serak(6)]},true)}if(e.hp<=0)ebMati(e)}
// kapal Nusantara terkena
function ebKena(n,v){if(EB.aman>0||EB.diam)return;const l=ebLokal(v,_eb3);if(EB.perisai>0){n*=.12;ebPerisaiKena(l);if(Math.random()<.5)bunyi('perisai',{v:.25,acak:.15})}else{ebFx(v.x,v.y,v.z,{t:.3,s:9,s1:4,c:0xfff0c0,c1:0xff5a20,a:1.1});if(ebHalus)ebFx(v.x,v.y,v.z,{t:2,s:8,s1:22,c:0x34303a,c1:0x18171c,a:.5,v:[serak(5),serak(5),serak(5)]},true);EB.kenaT=.5}
 EB.lambung=Math.max(0,EB.lambung-n);if(EB.lambung<=0&&!EB.kalah)ebKalah()}

/* ---------- peluru: gerak dan benturan ---------- */
function ebPelTick(dt){const kap=EB.p;EBPL.L=EBPL.L.filter(q=>{q.t+=dt;if(q.t>q.T)return false;if(q.tj){const b=q.tj();if(b){_eb1.copy(b).sub(_eb2.set(q.x,q.y,q.z)).normalize();q.d.lerp(_eb1,Math.min(1,dt*(q.kejar||3))).normalize()}}
  const s=q.v*dt,x0=q.x,y0=q.y,z0=q.z;q.x+=q.d.x*s;q.y+=q.d.y*s;q.z+=q.d.z*s;_eb1.set(q.x,q.y,q.z);
  if(q.kawan){for(const e of EB.M){const rr=e.r+q.w*2;if(Math.abs(e.p.x-q.x)>rr+s||Math.abs(e.p.z-q.z)>rr+s)continue;if(ebSegBola(x0,y0,z0,q,e.p,rr)){ebLuka(e,q.rusak,_eb1,q);return false}}
   for(const a of EBA.L){if(a.mati)continue;const rr=a.r*.92;if(Math.abs(a.x-q.x)>rr+s||Math.abs(a.z-q.z)>rr+s)continue;if(ebSegBola(x0,y0,z0,q,_eb2.set(a.x,a.y,a.z),rr)){ebBatuLuka(a,q.rusak,_eb1);return false}}}
  else{if(EB.rbP&&ebSegBola(x0,y0,z0,q,EB.rbP,17)){__rbKena(q.rusak,_eb1);return false}const dx=q.x-kap.x,dy=q.y-kap.y,dz=q.z-kap.z;if(dx*dx+dy*dy+dz*dz<300*300){const l=ebLokal(_eb1,_eb2);if(EB.perisai>0?ebDalamP(l):ebDalam(l)){ebKena(q.rusak,_eb1);return false}}
   if(EB.sekutu&&EB.sekutu.some(T=>!T.mati&&T.kena(q,_eb1)))return false;
   if(EB.jaga&&!EB.jaga.mati&&_eb1.distanceToSquared(EB.jaga.p)<(EB.jaga.r)**2){ebJagaLuka(q.rusak,_eb1);return false}}
  return true})}
const ebSegBola=(x0,y0,z0,q,c,r)=>{const dx=q.x-x0,dy=q.y-y0,dz=q.z-z0,L=dx*dx+dy*dy+dz*dz||1,u=Math.max(0,Math.min(1,((c.x-x0)*dx+(c.y-y0)*dy+(c.z-z0)*dz)/L)),X=x0+dx*u-c.x,Y=y0+dy*u-c.y,Z=z0+dz*u-c.z;return X*X+Y*Y+Z*Z<r*r};
function ebBatuLuka(a,n,v){a.hp-=n;if(v&&ebHalus)ebFx(v.x,v.y,v.z,{t:1.4,s:a.r*.15,s1:a.r*.4,c:0x6a6058,c1:0x2a2622,a:.5,v:[serak(4),serak(4),serak(4)]},true);if(a.hp<=0){a.mati=1;ebLedak(a.x,a.y,a.z,Math.min(60,a.r*.7),0xffb070,{asap:0x5a5048,pc:0x6a5e52,pecah:Math.min(14,3+a.r/6|0)});EB.skor+=1}}
function ebTembakMusuh(e,dari){const J=e.J.tembak;if(window.__rbSasar&&__rbSasar(e))_eb2.copy(EB.rbP).add(_eb3.set(serak(16),serak(16),serak(16)));else _eb2.copy(ebKe(e)&&e.kt||EB.p).add(_eb3.copy(e.ofs).multiplyScalar(.35));const d=_eb1.copy(_eb2).sub(dari).normalize();d.x+=serak(.02);d.y+=serak(.02);d.z+=serak(.02);d.normalize();ebPel(dari,{d,v:J.v,c:J.c,w:2.2,l:28,T:4,rusak:J.dmg*(EB.mudah?.7:1)});if(ebHalus)ebFx(dari.x,dari.y,dari.z,{t:.12,s:9,s1:4,c:0xff9ae8,c1:0xff2fc0,a:1})}

/* ---------- otak musuh ---------- */
// e.o.ke = sasaran selain Nusantara (benteng, planet, atau kapal kawan di Pertempuran Galaksi): {p, r, mati, luka(n,v)}. Tanpa ke, semuanya mengejar Nusantara.
// titik di kulit sasaran yang paling dekat dengan musuh itu
const ebKulit=(e,T)=>(e.kt||(e.kt=new THREE.Vector3())).copy(e.p).sub(T.p).setLength(T.r*.9).add(T.p),ebKe=e=>e.o.ke&&!e.o.ke.mati?e.o.ke:null;
function ebMusuhTick(dt){const fw=ebMaju(_eb4);for(const e of [...EB.M]){if(e.mati)continue;const J=e.J,Tk=ebKe(e),kap=Tk?ebKulit(e,Tk):EB.p;e.st_t+=dt;if(e.kena>0)e.kena-=dt;
  if(J.diam){if(e.o.ikut&&e.o.induk){const I=e.o.induk;if(I.mati){ebMati(e);continue}e.p.copy(e.o.lok).applyQuaternion(I.q).add(I.p);e.q.copy(I.q)}else{e.q.multiply(_ebq.setFromAxisAngle(_eb1.set(0,1,0),dt*.08))}}
  else{let tj;if(e.j==='torpedo'){tj=e.o.tj&&!e.o.tj.mati?e.o.tj.p:kap}
   else if(J.besar){tj=_eb1.copy(kap).addScaledVector(Tk?_eb2.copy(kap).sub(Tk.p).normalize():fw,Tk?1000:600).add(_eb2.set(Math.sin(EB.t*.05+e.hm)*900,200,Math.cos(EB.t*.05)*700));if(e.p.distanceTo(kap)<J.r*2.2+500)tj=_eb1.copy(e.p).addScaledVector(_eb2.copy(e.p).sub(kap).normalize(),400)}
   else{const sas=e.o.sasar&&EB.jaga&&!EB.jaga.mati?EB.jaga.p:kap;const d=e.p.distanceTo(sas);
    if(e.st==='serang'){tj=_eb1.copy(sas).add(e.ofs);if(d<(Tk?420:sas===kap?230:120)||e.st_t>14){e.st='lewat';e.st_t=0}}
    else if(e.st==='lewat'){tj=_eb1.copy(e.p).addScaledVector(_eb2.set(0,0,1).applyQuaternion(e.q),300);if(Tk)tj.addScaledVector(_eb2.copy(e.p).sub(Tk.p).normalize(),260);if(e.st_t>2.2){e.st='putar';e.st_t=0;e.bal=new THREE.Vector3(serak(1),serak(.5),serak(1)).normalize().multiplyScalar(900+Math.random()*600).add(sas);if(Tk)e.bal.addScaledVector(_eb2.copy(e.p).sub(Tk.p).normalize(),1200)}}
    else{tj=e.bal;if(e.p.distanceTo(e.bal)<220||e.st_t>7){e.st='serang';e.st_t=0;e.ofs.set(serak(140),serak(80),serak(140))}}
    // jangan menabrak lambung kapal
    const l=ebLokal(e.p,_eb3);if(ebDalam(l,40)){tj=_eb1.copy(e.p).add(_eb2.copy(e.p).sub(EB.p).normalize().multiplyScalar(300))}}
   _ebo.position.copy(e.p);_ebo.lookAt(tj);e.q.rotateTowards(_ebo.quaternion,J.belok*dt);const v=e.v*(e.j==='torpedo'?Math.min(1.6,.6+e.st_t*.35):1);e.p.addScaledVector(_eb2.set(0,0,1).applyQuaternion(e.q),v*dt)}
  // serangan
  const jarak=e.p.distanceTo(kap);if(J.tembak&&jarak<(J.besar?2600:1300)){e.cd-=dt;if(e.cd<=0){const ar=_eb2.copy(kap).sub(e.p).normalize(),mk=_eb3.set(0,0,1).applyQuaternion(e.q).dot(ar);if(J.besar||J.diam||mk>.85){e.cd=J.tembak.cd*(.8+Math.random()*.5);const n=J.tembak.n;for(let k=0;k<n;k++)setTimeout(()=>{if(e.mati||!EB.on)return;const a=J.besar||J.diam?_eb3.copy(e.p).addScaledVector(_eb2.copy(kap).sub(e.p).normalize(),e.r*.9).add(_eb1.set(serak(e.r*.5),serak(e.r*.15),serak(e.r*.5))):_eb3.copy(e.p).addScaledVector(_eb2.set(0,0,1).applyQuaternion(e.q),e.r);ebTembakMusuh(e,a.clone())},k*110)}else e.cd=.3}}
  if(J.torpedo&&jarak<2200){e.tcd-=dt;if(e.tcd<=0){e.tcd=J.torpedo.cd*(.8+Math.random()*.4);const t=ebMusuh('torpedo',[e.p.x,e.p.y-e.r*.4,e.p.z],{tj:Tk||(e.o.sasar&&EB.jaga?EB.jaga:null)});t.q.copy(e.q);bunyi('semprot',{v:.3,r:.7})}}
  if(J.anak){e.acd-=dt;if(e.acd<=0&&EB.M.filter(q=>q.j==='pemburu').length<12){e.acd=J.anak.cd;for(let k=0;k<J.anak.n;k++)ebMusuh('pemburu',[e.p.x+serak(e.r),e.p.y-e.r*.2,e.p.z+serak(e.r)])}}
  if(J.sinar&&!(e.kubah&&e.o.gen&&e.o.gen.some(g=>!g.mati)&&false)){e.scd-=dt;if(e.scd<=0&&jarak<4200){e.scd=J.sinar.cd*(.85+Math.random()*.3);ebSinarMulai(e)}}
  if(e.j==='torpedo'){const T=e.o.tj&&!e.o.tj.mati?e.o.tj:null;if(T){if(e.p.distanceTo(T.p)<T.r+8){(T.luka||ebJagaLuka)(J.dmg,e.p);ebMati(e)}}else{const l=ebLokal(e.p,_eb3);if(EB.perisai>0?ebDalamP(l):ebDalam(l,6)){ebKena(J.dmg*(EB.mudah?.7:1),e.p);ebMati(e)}}if(e.st_t>16)ebMati(e)}
  // asteroid menabrak pesawat kecil
  e.g.position.copy(e.p);e.g.quaternion.copy(e.q);if(e.kubah){e.kubah.material.uniforms.t.value=EB.t;e.kubah.visible=!!(e.o.gen&&e.o.gen.some(g=>!g.mati))}
  if(e.j==='torpedo'){e.g.rotation.x+=dt*3}
  if(!J.diam&&!J.besar&&e.p.distanceToSquared(kap)>9000*9000&&!e.o.jauh)ebMati(e,1)}}

/* ---------- sinar berat Nox (penjelajah, benteng): diberi tanda dulu, lalu menembak ---------- */
const ebSinarG=new THREE.CylinderGeometry(1,1,1,16,1,true).rotateX(Math.PI/2).translate(0,0,.5);
const ebSinarBM=c=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{t:{value:0},o:{value:0},c:{value:new THREE.Color(c)}},vertexShader:'varying vec3 q;varying vec2 u;void main(){q=position;u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t,o;uniform vec3 c;varying vec3 q;varying vec2 u;void main(){float g=.65+.35*sin(q.z*.02-t*40.+u.x*30.);vec3 k=mix(c,vec3(1.),.35)*g;gl_FragColor=vec4(k*o,1.);}'});m.toneMapped=false;return m};
function ebSinarMulai(e){const g=new THREE.Group(),a=new THREE.Mesh(ebSinarG,ebSinarBM(0xd64dff)),b=new THREE.Mesh(ebSinarG,ebSinarBM(0xffffff));g.add(a,b);a.frustumCulled=b.frustumCulled=false;a.renderOrder=b.renderOrder=9;EBS.add(g);
 EB.beam.push({e,g,a,b,t:0,arah:new THREE.Vector3().copy(ebKe(e)?ebKulit(e,ebKe(e)):EB.p).sub(e.p).normalize(),dps:e.J.sinar.dps*(EB.mudah?.7:1)});if(!ebKe(e))ebPesan('arunika','⚠️ Sinar berat Nox sedang diisi! Nyalakan <b>PERISAI</b>!',3.2,1);bunyi('alarm',{v:.45})}
function ebSinarTick(dt){EB.beam=EB.beam.filter(B=>{B.t+=dt;const e=B.e;if(e.mati||B.t>4.4||!EB.on){EBS.remove(B.g);B.a.material.dispose();B.b.material.dispose();return false}
  const Tk=ebKe(e),ke=Tk?_eb1.copy(ebKulit(e,Tk)).sub(e.p).normalize():_eb1.copy(EB.p).add(_eb2.set(0,15,0)).sub(e.p).normalize();B.arah.lerp(ke,Math.min(1,dt*(B.t<1.9?2.2:.9))).normalize();const L=Tk?e.p.distanceTo(e.kt)+e.r*.2:Math.min(6000,e.p.distanceTo(EB.p)+600),api=B.t>1.9;
  B.g.position.copy(e.p).addScaledVector(B.arah,e.r*.7);B.g.lookAt(_eb3.copy(B.g.position).add(B.arah));const w=api?18+5*Math.sin(B.t*30):2.2+B.t*1.2;B.a.scale.set(w,w,L);B.b.scale.set(w*.35,w*.35,L);
  [B.a,B.b].forEach(m=>{m.material.uniforms.t.value=EB.t;m.material.uniforms.o.value=api?Math.min(1,(4.4-B.t)*2)*1.2:.25+.25*Math.sin(B.t*16)});
  if(api&&Tk){Tk.luka(B.dps*.5*dt,Math.random()<dt*12?e.kt:null);if(Math.random()<dt*30)ebFx(e.kt.x,e.kt.y,e.kt.z,{t:.4,s:60,s1:20,c:0xffc8ff,c1:0xb030ff,a:1})}
  else if(api){// kena kapal?
   const l=ebLokal(_eb1.copy(B.g.position),_eb2),d=_eb3.copy(B.arah).applyQuaternion(_ebq.copy(EB.q).invert());let hit=null;for(let s=0;s<L;s+=30){_eb4.copy(l).addScaledVector(d,s);if(EB.perisai>0?ebDalamP(_eb4):ebDalam(_eb4)){hit=s;break}}
   if(hit!==null){const v=ebDunia(_eb4.x,_eb4.y,_eb4.z,_eb1);ebKena(B.dps*dt,v);B.a.scale.z=B.b.scale.z=hit+e.r*.2;if(Math.random()<dt*30)ebFx(v.x,v.y,v.z,{t:.3,s:22,s1:8,c:0xffc8ff,c1:0xb030ff,a:1})}
   if(EB.jaga&&!EB.jaga.mati){const J_=EB.jaga;_eb4.copy(J_.p).sub(B.g.position);const u=_eb4.dot(B.arah);if(u>0&&u<L&&_eb4.addScaledVector(B.arah,-u).length()<J_.r+12)ebJagaLuka(B.dps*.6*dt,J_.p)}}
  return true})}

/* ---------- objek misi: kristal, gerbang, wahana yang dijaga ---------- */
const ebKristalG=kiSekali(()=>{const R_=new Rakit();R_.ta(new THREE.OctahedronGeometry(1,0),0x8ff8ff,[0,0,0],[0,0,0],[1,1.8,1],{g:.9});[0,1,2].forEach(i=>R_.ta(new THREE.OctahedronGeometry(.45,0),0x5fd0ff,[Math.cos(i*2.1)*1.2,-.4,Math.sin(i*2.1)*1.2],[0,i,0],[1,1.6,1],{g:.8}));return R_.jadi()});
function ebKristal(L,ambil){EB.K.forEach(k=>EBS.remove(k.g));EB.K=L.map(p=>{const g=new THREE.Group(),m=new THREE.Mesh(ebKristalG(),ebKapalM());m.scale.setScalar(14);g.add(m);const s=ebPijar(0x66f0ff);s.scale.setScalar(150);g.add(s);g.position.set(...p);EBS.add(g);return{p:g.position,g,ambil}})}
const ebGerbangM=kiSekali(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{t:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t;varying vec2 u;void main(){float g=.6+.4*sin(u.x*60.-t*6.);gl_FragColor=vec4(vec3(.35,.95,1.)*g*1.2,1.);}'});m.toneMapped=false;return m});
function ebGerbang(L){EB.K.forEach(k=>EBS.remove(k.g));EB.K=L.map((p,i)=>{const g=new THREE.Group(),m=new THREE.Mesh(gget('ebGb',()=>new THREE.TorusGeometry(260,9,10,96)),ebGerbangM());g.add(m);g.position.set(...p);const n=L[i+1]||[p[0]+(p[0]-(L[i-1]||[0,0,0])[0]),p[1],p[2]+800];g.lookAt(n[0],n[1],n[2]);EBS.add(g);return{p:g.position,g,gerbang:1}})}
const ebWahanaG=kiSekali(()=>{const R_=new Rakit(),[a,b,c,e,l,w]=KIW;R_.ta(cylG(4,4,14,24),0xd8dde3,[0,0,0],[Math.PI/2,0,0]);R_.ta(sphG(4,20,12),0xe9b43a,[0,0,7]);R_.ta(cylG(1.6,4,4,20),b,[0,0,-9],[Math.PI/2,0,0]);
 [-1,1].forEach(s=>{R_.ta(pelat(16,.3,6,.05),0x1d3f8a,[s*13,0,0]);for(let i=0;i<4;i++)R_.ta(pelat(.15,.35,6.1,.02),0xc8d2dc,[s*(6+i*4),0,0])});R_.ta(cylG(5,.6,2.2,24,true),0xf2f5f7,[0,6,2],[.4,0,0]);R_.ta(sphG(.6,10,8),l,[0,8,3],[0,0,0],1,{g:1});R_.ta(pelat(2,1,.2,.05),0xd7262e,[0,4.2,-2]);return R_.jadi()});
function ebJagaBuat(p,hp,nama){if(EB.jaga)EBS.remove(EB.jaga.g);const g=new THREE.Group(),m=new THREE.Mesh(ebWahanaG(),ebKapalM());m.scale.setScalar(4);g.add(m);const s=ebPijar(0x7dff9a);s.scale.setScalar(90);s.position.set(0,32,12);g.add(s);g.position.set(...p);EBS.add(g);EB.jaga={p:g.position,g,hp,hm:hp,r:70,nama}}
function ebJagaLuka(n,v){const J_=EB.jaga;if(!J_||J_.mati)return;if(J_.luka)return J_.luka(n,v);J_.hp-=n;if(v)ebFx(v.x,v.y,v.z,{t:.3,s:12,s1:4,c:0xfff0c0,c1:0xff5a20,a:1});if(J_.hp<=0){J_.mati=1;ebLedak(J_.p.x,J_.p.y,J_.p.z,40);EBS.remove(J_.g);ebGagal(`<b>${J_.nama}</b> hancur.`)}}

/* ---------- senjata Nusantara ---------- */
const ebMulut=(q,k)=>{const e=EB.tg[q.i],s=Math.sin(e.ry),c=Math.cos(e.ry),C=Math.cos(e.rx),u=4.4+11,o=(k-1)*1.15;return ebDunia(q.x+s*C*u+c*o,KPB.dk+4.6-Math.sin(e.rx)*11,q.z+c*C*u-s*o,new THREE.Vector3())};
function ebSudut(x,y,z,v){ebLokal(v,_eb1).sub(_eb2.set(x,y,z));return[Math.atan2(_eb1.x,_eb1.z),-Math.atan2(_eb1.y,Math.hypot(_eb1.x,_eb1.z))]}
function ebBidik(dari,e,v){// titik temu peluru dan sasaran yang bergerak
 const ke=_eb1.copy(e.p),d=dari.distanceTo(ke),t=d/v;if(!e.J.diam&&e.v){_eb2.set(0,0,1).applyQuaternion(e.q).multiplyScalar(e.v*t*.9);ke.add(_eb2)}return ke}
function ebSenjataTick(dt){const T=EB.kunci&&!EB.kunci.mati?EB.kunci:null,maju=ebMaju(_eb4).clone();
 // meriam plasma besar
 KPB.tg().forEach((q,i)=>{const e=EB.tg[i];e.m*=Math.pow(.03,dt);e.cd-=dt;let ty=q.a0,tx=-.15,ada=false;
  if(T){[ty,tx]=ebSudut(q.x,KPB.dk+4.6,q.z,T.p);ada=true}else if(EB.dor){const v=_eb3.copy(EBK.position).addScaledVector(_eb2.set(0,0,-1).applyQuaternion(EBK.quaternion),3000);[ty,tx]=ebSudut(q.x,KPB.dk+4.6,q.z,v);ada=true}
  tx=Math.max(-1.35,Math.min(.22,tx));const b=beda(ty,e.ry);e.ry+=Math.max(-2.4*dt,Math.min(2.4*dt,b));e.rx+=(tx-e.rx)*Math.min(1,dt*5);
  if(EB.dor&&ada&&e.cd<=0&&Math.abs(b)<.35&&!EB.diam){e.cd=1.1+Math.random()*.15;e.m=1.9;for(let k=0;k<3;k++){const a=ebMulut(Object.assign({i},q),k);const ke=T?ebBidik(a,T,1150):_eb3.copy(EBK.position).addScaledVector(_eb2.set(0,0,-1).applyQuaternion(EBK.quaternion),3500);const d=ke.clone().sub(a).normalize();d.x+=serak(.006);d.y+=serak(.006);d.z+=serak(.006);
    ebPel(a,{d:d.normalize(),v:1150,c:0x7fe8ff,w:2.4,l:46,T:3.4,kawan:1,rusak:15,tj:T&&!T.J.diam&&Math.random()<.5?()=>T.mati?null:T.p:null,kejar:1.2});if(k===1){ebFx(a.x,a.y,a.z,{t:.12,s:16,s1:6,c:0xffffff,c1:0x6fe0ff,a:1.2});if(ebHalus)ebFx(a.x,a.y,a.z,{t:1.2,s:5,s1:14,c:0x5a6a7a,c1:0x2a2f36,a:.3,v:[d.x*8,d.y*8,d.z*8]},true);ebLampu(a,0x7fe8ff,46,.12)}}
   if(i%3===0)bunyi('meriam',{v:.22,r:1.25,acak:.1})}});
 // meriam cepat: menembak sendiri (torpedo lebih dulu)
 KPB.kc().forEach((q,i)=>{const e=EB.kc[i];e.cd-=dt;e.m*=Math.pow(.002,dt);if((e.cr=(e.cr||0)-dt)<=0||e.e&&e.e.mati){e.cr=.4;let b=null,bs=760*760;const o=ebDunia(q.x,KPB.dk+2,q.z,_eb2);for(const m of EB.M){if(m.J.besar)continue;let d=m.p.distanceToSquared(o);if(m.j==='torpedo')d*=.25;if(d<bs){bs=d;b=m}}e.e=b}
  let ty=q.a0+Math.sin(EB.t*.4+i)*.4,tx=-.25;if(e.e)[ty,tx]=ebSudut(q.x,KPB.dk+2.8,q.z,e.e.p);e.ry+=beda(ty,e.ry)*Math.min(1,dt*6);e.rx+=(Math.max(-1.4,Math.min(.3,tx))-e.rx)*Math.min(1,dt*6);
  if(e.e&&e.cd<=0&&!EB.diam){e.cd=.22+Math.random()*.08;e.m=.4;e.s*=-1;const s=Math.sin(e.ry),c=Math.cos(e.ry),C=Math.cos(e.rx),a=ebDunia(q.x+s*C*5+c*e.s*.5,KPB.dk+2.8-Math.sin(e.rx)*5,q.z+c*C*5-s*e.s*.5,new THREE.Vector3()),ke=ebBidik(a,e.e,1300),d=ke.sub(a).normalize();
   ebPel(a,{d,v:1300,c:0xffd27a,w:1.1,l:26,T:1.2,kawan:1,rusak:5});if(ebHalus&&i%2)ebFx(a.x,a.y,a.z,{t:.06,s:6,s1:2,c:0xffffff,c1:0xffb84a,a:1});if(Math.random()<.12)bunyi('meriam',{v:.08,r:1.9,acak:.15})}});
 // rudal pemburu
 EB.R=EB.R.filter(m=>{m.t+=dt;const e=m.e&&!m.e.mati?m.e:null;if(e){_eb1.copy(e.p).sub(m.p).normalize();m.d.lerp(_eb1,Math.min(1,dt*(m.t<.5?1:4))).normalize()}m.v=Math.min(720,m.v+dt*520);m.p.addScaledVector(m.d,m.v*dt);
  if(ebHalus||Math.random()<.5){ebFx(m.p.x,m.p.y,m.p.z,{t:1.6,s:4,s1:12,c:0xd8d4dc,c1:0x5a5860,a:.4,v:[serak(2),serak(2),serak(2)]},true)}ebFx(m.p.x,m.p.y,m.p.z,{t:.08,s:10,s1:5,c:0xffe0a0,c1:0xff7a20,a:1});
  if(e&&m.p.distanceTo(e.p)<e.r+12){ebLedak(m.p.x,m.p.y,m.p.z,14,0xffa040,{pecah:2});ebLuka(e,75,m.p);return false}if(m.t>6){ebLedak(m.p.x,m.p.y,m.p.z,8);return false}return true});
 // Meriam Inti Bumi
 if(EB.intiT>0){EB.intiT-=dt;const a=ebDunia(...KPB.inti,_eb1),d=maju;ebIntiGambar(a,d,EB.intiT);for(const e of [...EB.M]){_eb2.copy(e.p).sub(a);const u=_eb2.dot(d);if(u<0||u>7000)continue;if(_eb2.addScaledVector(d,-u).length()<e.r+45)ebLuka(e,1300*dt,e.p)}
  for(const b of EBA.L){if(b.mati)continue;_eb2.set(b.x,b.y,b.z).sub(a);const u=_eb2.dot(d);if(u<0||u>7000)continue;if(_eb2.addScaledVector(d,-u).length()<b.r+45)ebBatuLuka(b,400*dt,null)}if(EB.intiT<=0)ebIntiGambar(null)}
 if(EB.perisai>0)EB.perisai-=dt;EB.pcd=Math.max(0,EB.pcd-dt);EB.rcd=Math.max(0,EB.rcd-dt);if(EB.aman>0)EB.aman-=dt}
function ebRudal(){if(EB.rcd>0||EB.diam||!EB.on)return;const L=EB.M.filter(e=>!e.mati&&e.p.distanceTo(EB.p)<4200&&!(e.kubah&&e.kubah.visible)&&!e.kebal).sort((a,b)=>(b.J.besar?0:1)-(a.J.besar?0:1)||a.p.distanceTo(EB.p)-b.p.distanceTo(EB.p));if(!L.length){ebPesan('arunika','Belum ada sasaran untuk rudal.',2.2);return}
 EB.rcd=8;bunyi('semprot',{v:.6,r:.6});for(let i=0;i<8;i++){const q=KPB.rudal[i%4],e=EB.kunci&&!EB.kunci.mati&&i<3?EB.kunci:L[i%L.length];setTimeout(()=>{if(!EB.on)return;const a=ebDunia(q[0],KPB.dk+5,q[1],new THREE.Vector3()),d=ebDunia(serak(.4),1,serak(.4),new THREE.Vector3()).sub(EB.p).normalize();ebFx(a.x,a.y,a.z,{t:.25,s:22,s1:6,c:0xffffff,c1:0xff8a30,a:1.2});ebLampu(a,0xff8a30,60,.4);EB.R.push({p:a,d,v:120,e,t:0})},i*90)}}
function ebPerisai(){if(EB.pcd>0||EB.diam)return;EB.perisai=6;EB.pcd=15;bunyi('perisai',{v:.7});ebPesan('ai','🛡️ Perisai ion menyala selama 6 detik.',2)}
const ebIntiV=(()=>{const g=new THREE.Group(),a=new THREE.Mesh(ebSinarG,ebSinarBM(0x49d6ff)),b=new THREE.Mesh(ebSinarG,ebSinarBM(0xffffff));a.frustumCulled=b.frustumCulled=false;a.renderOrder=b.renderOrder=9;g.add(a,b);g.visible=false;EBS.add(g);return{g,a,b}})();
function ebIntiGambar(a,d,t){const V=ebIntiV;if(!a){V.g.visible=false;return}V.g.visible=true;V.g.position.copy(a);V.g.lookAt(_eb3.copy(a).add(d));const k=Math.min(1,t*2,(3.2-t)*4),w=(40+8*Math.sin(EB.t*40))*k;V.a.scale.set(w,w,7000);V.b.scale.set(w*.35,w*.35,7000);[V.a,V.b].forEach(m=>{m.material.uniforms.t.value=EB.t;m.material.uniforms.o.value=1.3*k});
 if(Math.random()<.6)ebFx(a.x,a.y,a.z,{t:.25,s:90,s1:40,c:0xffffff,c1:0x49d6ff,a:1});ebLampu(a,0x49d6ff,260,.15)}
function ebInti(){if(EB.inti<1||EB.intiT>0||EB.diam)return;EB.inti=0;EB.intiT=3.2;bunyi('induk',{v:.9});bunyi('sinar',{v:.8});ebPesan('bahari','🌏 <b>MERIAM INTI BUMI, TEMBAK!</b>',2.5)}

/* ---------- radio dan tugas ---------- */
const EBSI={bahari:['🫡','Laksamana Bahari'],lintang:['🔭','Dr. Lintang · ilmuwan'],arunika:['🎯','Letnan Arunika'],ai:['🤖','NARA · komputer kapal'],nox:['👾','Sinyal Nox'],damar:['🛠️','Sersan Damar · teknik']};
const EBRQ=[];let ebRT=0;
function ebPesan(s,x,T,segera){const q={s,x,T:T||Math.min(9,3+x.replace(/<[^>]*>/g,'').length/22)};if(segera){EBRQ.unshift(q);ebRT=0}else EBRQ.push(q)}
function ebRadioTick(dt){const e=$('ebRd');if(ebRT>0){ebRT-=dt;if(ebRT<=0)e.classList.remove('on');return}if(!EBRQ.length)return;const q=EBRQ.shift(),[ik,nm]=EBSI[q.s]||EBSI.ai;e.innerHTML=`<i>${ik}</i><div><b>${nm}</b><span>${q.x}</span></div>`;e.classList.add('on');ebRT=q.T;if(q.s!=='ai')bunyi('data',{v:.25})}

/* ---------- layar dan tombol ---------- */
const ebUI=(()=>{const e=document.createElement('div');e.id='ebU';e.innerHTML=`<canvas id="ebCv"></canvas><div id="ebTop"><b id="ebBab"></b><p id="ebTg"></p></div><div id="ebBr"><div class="ebb"><i id="ebHl"></i><span id="ebHt"></span></div><div class="ebb bos" id="ebBo"><i></i><span></span></div></div>
<canvas id="ebRadar" width="240" height="240"></canvas><div id="ebRd"></div><div id="ebNa"><button type="button" id="ebPt">🌀 Pulang</button><button type="button" id="ebKm">🎥</button><button type="button" id="ebX">☰ Misi</button></div><p id="ebHint"></p>
<div id="ebJ"><i></i></div><div id="ebBt"><button type="button" id="ebF" class="ebq">🔥<span>TEMBAK</span></button><button type="button" id="ebR" class="ebq">🚀<span>RUDAL</span><u></u></button><button type="button" id="ebP" class="ebq">🛡️<span>PERISAI</span><u></u></button><button type="button" id="ebI" class="ebq">🌏<span>INTI</span><u></u></button><button type="button" id="ebL" class="ebq">⚡<span>LAJU</span><u></u></button></div>`;document.body.appendChild(e);
 const s=document.createElement('style');s.textContent=`#ebU{display:none}body.ebm #ebU{display:block}body.ebm #nav,body.ebm #sos,body.ebm #aksi,body.ebm #joy,body.ebm #run,body.ebm #jump,body.ebm #talk,body.ebm #prompt,body.ebm #help,body.ebm #lacak,body.ebm #hud,body.ebm #mm,body.ebm #kiU,body.ebm #kiN,body.ebm #kiG,body.ebm #axHud,body.ebm #mis{display:none!important}
#ebCv{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
#ebU button{border:0;color:#fff;font:900 12px Nunito,sans-serif;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;background:rgba(8,20,44,.82)}
#ebTop{position:fixed;left:max(12px,env(safe-area-inset-left));top:10px;max-width:min(46vw,360px);padding:7px 12px;border-radius:12px;background:rgba(8,20,44,.78);color:#fff;font:800 12.5px/1.35 Nunito,sans-serif;pointer-events:none}#ebTop b{display:block;color:#8fe4ff;font-size:13px}#ebTop p{margin:3px 0 0}
#ebBr{position:fixed;left:50%;top:10px;transform:translateX(-50%);width:min(34vw,300px);pointer-events:none}.ebb{position:relative;height:15px;margin-bottom:5px;border-radius:5px;background:rgba(8,20,44,.75);overflow:hidden;box-shadow:inset 0 0 0 1px rgba(143,228,255,.35)}.ebb i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#1e9fd6,#5fe0ff);transition:width .2s}.ebb span{position:absolute;inset:0;color:#fff;font:900 11px/15px Nunito,sans-serif;text-align:center;text-shadow:0 1px 2px #000}.ebb.bos{display:none}.ebb.bos i{background:linear-gradient(90deg,#8a2be2,#ff4fd8)}.ebb.mrh i{background:linear-gradient(90deg,#c62828,#ff6a3c)}
#ebRadar{position:fixed;right:max(12px,env(safe-area-inset-right));top:10px;width:110px;height:110px;pointer-events:none}
#ebRd{position:fixed;left:max(12px,env(safe-area-inset-left));top:76px;max-width:min(52vw,420px);display:flex;gap:9px;align-items:flex-start;padding:8px 12px;border-radius:12px;background:rgba(8,20,44,.86);box-shadow:inset 3px 0 0 #5fe0ff;color:#fff;font:800 12.5px/1.38 Nunito,sans-serif;pointer-events:none;opacity:0;transform:translateX(-12px);transition:opacity .3s,transform .3s}#ebRd.on{opacity:1;transform:none}#ebRd i{font-style:normal;font-size:24px;line-height:1}#ebRd>div>b{display:block;color:#ffd76a;font-size:11.5px}#ebRd span b{color:#8fe4ff}
#ebNa{position:fixed;right:max(12px,env(safe-area-inset-right));top:126px;display:flex;gap:6px}#ebNa button{min-height:38px;padding:0 12px;border-radius:10px}#ebPt{background:linear-gradient(160deg,#1a5a7a,#6a4a12)!important;box-shadow:inset 0 0 0 1.5px rgba(255,210,120,.6)}
#ebHint{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);margin:0;max-width:52vw;padding:5px 12px;border-radius:10px;background:rgba(8,20,44,.7);color:#dfefff;font:800 11.5px/1.35 Nunito,sans-serif;text-align:center;pointer-events:none}#ebHint:empty{display:none}
#ebJ{position:fixed;left:max(22px,env(safe-area-inset-left));bottom:22px;width:128px;height:128px;border-radius:50%;background:rgba(8,20,44,.45);box-shadow:inset 0 0 0 2px rgba(255,255,255,.5);touch-action:none}#ebJ i{position:absolute;left:38px;top:38px;width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.85)}
#ebBt{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:18px;width:236px;height:206px}.ebq{position:absolute;border-radius:50%;width:62px;height:62px;font-size:20px!important;line-height:1.05!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.55)}.ebq span{display:block;font-size:9.5px}.ebq u{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:conic-gradient(rgba(8,20,44,.72) var(--k,0%),transparent 0)}
#ebF{right:0;bottom:0;width:96px;height:96px;background:#c62828!important;font-size:28px!important}#ebF.on{background:#ff5a3c!important}#ebR{right:104px;bottom:6px}#ebP{right:86px;bottom:78px}#ebI{right:16px;bottom:110px}#ebL{right:156px;bottom:66px}#ebL.on,#ebP.on{background:#1f6fb0!important}#ebI.siap{background:#1765a8!important;box-shadow:0 0 0 3px #5fe0ff,0 0 18px #5fe0ff}
@media (hover:hover) and (pointer:fine){#ebJ{display:none}}`;document.head.appendChild(s);return e})();
const EBK_={};const EBKP={KeyW:1,KeyS:1,KeyA:1,KeyD:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Space:1,ShiftLeft:1,ShiftRight:1};const EBT={f:0,r:0};let ebJid=null,ebSr=null;
const ebNol=()=>{for(const k in EBK_)EBK_[k]=0;EBT.f=EBT.r=0;ebJid=null;EB.dor=false;EB.lajuT=0;$('ebJ').firstChild.style.transform='';['ebF','ebL'].forEach(i=>$(i).classList.remove('on'))};
addEventListener('keydown',e=>{if(!EB.on||/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))return;if(dlgOpen){if(EBKP[e.code]){e.preventDefault();e.stopImmediatePropagation()}return}const k=e.code;
 if(EBKP[k])EBK_[k]=1;else if(e.repeat){}else if(k==='KeyQ')ebRudal();else if(k==='KeyF')ebPerisai();else if(k==='KeyR')ebInti();else if(k==='KeyC')ebKamGanti();else if(k==='KeyP')ebPortal();else if(k==='Escape'||k==='KeyE')ebMenu();else return;e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('keyup',e=>{if(EBKP[e.code])EBK_[e.code]=0},true);addEventListener('lepas-tombol',()=>{if(EB.on)ebNol()});
{const tahan=(id,on,off)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();on();b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(x){}});['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,()=>{off();b.classList.remove('on')}));b.addEventListener('contextmenu',e=>e.preventDefault())};
 tahan('ebF',()=>{EB.dorT=1},()=>{EB.dorT=0});tahan('ebL',()=>{EB.lajuT=1},()=>{EB.lajuT=0});
 [['ebR',()=>ebRudal()],['ebP',()=>ebPerisai()],['ebI',()=>ebInti()]].forEach(([i,f])=>$(i).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f()}));$('ebX').addEventListener('click',()=>ebMenu());$('ebPt').addEventListener('click',()=>ebPortal());$('ebKm').addEventListener('click',()=>ebKamGanti())}
{const j=$('ebJ'),g=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/44,y=(e.clientY-r.top-r.height/2)/44;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}j.firstChild.style.transform=`translate(${x*38}px,${y*38}px)`;EBT.r=Math.abs(x)<.12?0:x;EBT.f=Math.abs(y)<.12?0:-y};j.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ebJid=e.pointerId;try{j.setPointerCapture(e.pointerId)}catch(x){}g(e)});j.addEventListener('pointermove',e=>{if(e.pointerId===ebJid)g(e)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>j.addEventListener(n,e=>{if(e.pointerId===ebJid){ebJid=null;EBT.f=EBT.r=0;j.firstChild.style.transform=''}}))}
$('c').addEventListener('pointerdown',e=>{if(EB.on&&!ebSr)ebSr={id:e.pointerId,x:e.clientX,y:e.clientY}});addEventListener('pointermove',e=>{const s=ebSr;if(!s||s.id!==e.pointerId||!EB.on)return;EB.ky-=(e.clientX-s.x)*.005;EB.kp=Math.max(-.9,Math.min(1.1,EB.kp+(e.clientY-s.y)*.004));EB.kseret=2.2;s.x=e.clientX;s.y=e.clientY});['pointerup','pointercancel'].forEach(v=>addEventListener(v,e=>{if(ebSr&&ebSr.id===e.pointerId)ebSr=null}));
let ebKamGanti=()=>{EB.km=((EB.km||0)+1)%2};
let ebMasuk=()=>{if(!playing||dlgOpen||PANEL)return{f:0,r:0};const q=(a,b)=>EBK_[a]||EBK_[b]?1:0;return{f:Math.max(-1,Math.min(1,q('KeyW','ArrowUp')-q('KeyS','ArrowDown')+EBT.f)),r:Math.max(-1,Math.min(1,q('KeyD','ArrowRight')-q('KeyA','ArrowLeft')+EBT.r))}};

/* ---------- kemudi dan kamera ---------- */
function ebKemudiTick(dt){const m=EB.diam||EB.sinema?{f:0,r:0}:ebMasuk();EB.dor=!EB.diam&&!EB.sinema&&!!(EB.apDor||!EB.awak&&(EB.dorT||EBK_.Space));/* EB.awak, EB.ap*: galaksi_c.js */
 const lj=!EB.diam&&!EB.sinema&&(EB.apLaju||!EB.awak&&(EB.lajuT||EBK_.ShiftLeft||EBK_.ShiftRight))&&EB.energi>.02;EB.energi=Math.max(0,Math.min(1,EB.energi+(lj?-.22:.1)*dt));EB.laju+=((lj?1:0)-EB.laju)*Math.min(1,dt*2.2);
 const v0=EB.v0||85;EB.v+=((v0+EB.laju*190)*(EB.lambat||1)-EB.v)*Math.min(1,dt*1.4);
 EB.yr+=((-m.r*.42)-EB.yr)*Math.min(1,dt*2.6);EB.pr+=((-m.f*.34)-EB.pr)*Math.min(1,dt*2.6);EB.Y+=EB.yr*dt;EB.P=Math.max(-1.15,Math.min(1.15,EB.P+EB.pr*dt));
 EB.roll+=((EB.yr*1.15)-EB.roll)*Math.min(1,dt*2);EB.q.setFromEuler(_ebE.set(EB.P,EB.Y,0,'YXZ'));EB.qv.setFromEuler(_ebE.set(EB.P,EB.Y,EB.roll+Math.sin(EB.t*.5)*.01,'YXZ'));
 EB.p.addScaledVector(ebMaju(_eb1),EB.v*dt);EB.mesin=.75+EB.laju*.5;
 // asteroid menabrak
 for(const a of EBA.L){if(a.mati)continue;const dx=a.x-EB.p.x,dz=a.z-EB.p.z,R_=a.r+KPB.r;if(dx*dx+dz*dz>R_*R_||Math.abs(a.y-EB.p.y)>a.r+80)continue;const l=ebLokal(_eb2.set(a.x,a.y,a.z),_eb3);if(EB.perisai>0?ebDalamP(_eb3.multiplyScalar(1)):ebDalam(l,a.r*.8)){const n=Math.min(160,a.r*2.2);ebKena(n,_eb2);if(a.r<70){a.mati=1;ebLedak(a.x,a.y,a.z,Math.min(50,a.r*.8),0xffb070,{asap:0x5a5048,pc:0x6a5e52,pecah:6})}else{EB.v*=.4;EB.p.addScaledVector(_eb2.sub(EB.p).normalize(),-30)}if(EB.perisai<=0)ebPesan('ai','💥 Asteroid menabrak lambung!',1.6,1)}}}
const _ebE=new THREE.Euler();
function ebKameraTick(dt){if(EB.sinema){EB.sinema(dt);return}if(EB.kseret>0)EB.kseret-=dt;else{EB.ky*=Math.pow(.25,dt);EB.kp*=Math.pow(.25,dt)}
 const D=(EB.km?720:430)*KPB.kam,H=(EB.km?190:118)*KPB.kam,a=EB.ky,b=EB.kp;_eb1.set(Math.sin(a)*Math.cos(b)*-D*-1,0,0);
 const off=_eb1.set(-Math.sin(a)*D*Math.cos(b),H+Math.sin(b)*D*.9,-Math.cos(a)*D*Math.cos(b)).applyQuaternion(EB.q);const ke=_eb2.copy(EB.p).add(off);
 const k=1-Math.exp(-dt*6);if(!EB.kmS){EBK.position.copy(ke);EB.kmS=1}else EBK.position.lerp(ke,k);
 const lihat=_eb3.set(-Math.sin(a)*-220*Math.cos(b),24-Math.sin(b)*90,220*Math.cos(b)).applyQuaternion(EB.q).add(EB.p);
 const up=_eb4.set(Math.sin(EB.roll*.35),1,0).normalize().applyQuaternion(EB.q);EBK.up.copy(up);EBK.lookAt(lihat);const f=62+EB.laju*12;if(Math.abs(EBK.fov-f)>.05){EBK.fov+=(f-EBK.fov)*Math.min(1,dt*3);EBK.updateProjectionMatrix()}}

/* ---------- kunci sasaran ---------- */
function ebKunciTick(dt){if((EB.kt-=dt)>0)return;EB.kt=.15;const f=_eb1.set(0,0,-1).applyQuaternion(EBK.quaternion);let b=null,bs=.94;
 for(const e of EB.M){if(e.mati||e.j==='torpedo')continue;_eb2.copy(e.p).sub(EBK.position);const d=_eb2.length();if(d>7000)continue;const c=_eb2.dot(f)/d+(e.J.bos?-.01:0)+(e===EB.kunci?.012:0)-(e.kubah&&e.kubah.visible?.05:0);if(c>bs){bs=c;b=e}}
 if(!b&&EB.kunci&&!EB.kunci.mati&&EB.kunci.p.distanceTo(EB.p)<5000)b=EB.kunci;if(!b){let dm=3200;for(const e of EB.M){if(e.mati||e.j==='torpedo'||e.kubah&&e.kubah.visible)continue;const d=e.p.distanceTo(EB.p);if(d<dm){dm=d;b=e}}}EB.kunci=b}

/* ---------- gambar penanda di kanvas ---------- */
const EBCV=$('ebCv'),EBCX=EBCV.getContext('2d'),EBRD=$('ebRadar').getContext('2d');let ebRdT=0,ebUT=0;
function ebLayarTick(dt){const W=innerWidth,H=innerHeight,pr=Math.min(2,devicePixelRatio||1);if(EBCV.width!==Math.round(W*pr)||EBCV.height!==Math.round(H*pr)){EBCV.width=Math.round(W*pr);EBCV.height=Math.round(H*pr)}const g=EBCX;g.setTransform(pr,0,0,pr,0,0);g.clearRect(0,0,W,H);const sn=EB.sinema&&!EB.sinemaHud||EB.polos;
 const P=(v)=>{_eb1.copy(v).project(EBK);return[(_eb1.x*.5+.5)*W,(-_eb1.y*.5+.5)*H,_eb1.z<1]},fov=H/2/Math.tan(EBK.fov*Math.PI/360);
 const tepi=(x,y,c,t)=>{const cx=W/2,cy=H/2;let dx=x-cx,dy=y-cy;const k=Math.min((W/2-34)/Math.abs(dx||1e-4),(H/2-34)/Math.abs(dy||1e-4));dx*=k;dy*=k;const a=Math.atan2(dy,dx);g.save();g.translate(cx+dx,cy+dy);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(12,0);g.lineTo(-6,-8);g.lineTo(-6,8);g.fill();g.restore();if(t){g.fillStyle=c;g.font='900 11px Nunito,sans-serif';g.textAlign='center';g.fillText(t,cx+dx*.9,cy+dy*.9+4)}};
 const pos=(v)=>{_eb2.copy(v).applyMatrix4(EBK.matrixWorldInverse);let[x,y,ok]=P(v);if(_eb2.z>0){x=W-x;y=H-y;return[x,y,false,true]}return[x,y,ok&&x>-20&&x<W+20&&y>-20&&y<H+20,false]};
 if(!sn){ // musuh
 let tepiN=0;const near=EB.M.filter(e=>!e.mati).sort((a,b)=>a.p.distanceToSquared(EB.p)-b.p.distanceToSquared(EB.p));
 for(const e of near){const[x,y,ok,bel]=pos(e.p),d=e.p.distanceTo(EBK.position),s=Math.max(10,Math.min(220,e.r/d*fov*1.15)),kn=e===EB.kunci;
  if(ok){const c=kn?'#ffd23f':e.j==='torpedo'?'#ff7ad8':'rgba(255,90,200,.9)';g.strokeStyle=c;g.lineWidth=kn?2.4:1.6;const k=s*.38;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{g.beginPath();g.moveTo(x+a*s,y+b*(s-k));g.lineTo(x+a*s,y+b*s);g.lineTo(x+a*(s-k),y+b*s);g.stroke()});
   if(kn||e.J.besar){const w=Math.max(46,s*1.4);g.fillStyle='rgba(8,20,44,.7)';g.fillRect(x-w/2,y+s+6,w,5);g.fillStyle=e.kubah&&e.kubah.visible?'#b07aff':'#ff4fd8';g.fillRect(x-w/2,y+s+6,w*Math.max(0,e.hp/e.hm),5);g.fillStyle='#fff';g.font='900 11px Nunito,sans-serif';g.textAlign='center';g.fillText((kn?'🎯 ':'')+e.J.n+(d>900?' · '+(d/1000).toFixed(1)+' km':''),x,y-s-6)}
   if(kn){g.save();g.translate(x,y);g.rotate(EB.t*1.5);g.strokeStyle='rgba(255,210,63,.6)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,s+9,0,1.2);g.stroke();g.beginPath();g.arc(0,0,s+9,3.14,4.34);g.stroke();g.restore()}}
  else if(tepiN<7&&d<3500&&!e.J.diam){tepiN++;tepi(x,y,e===EB.kunci?'#ffd23f':'#ff5ac8')}}
 // titik tujuan, kristal, gerbang, wahana
 const tanda=(v,c,t,bentuk)=>{const[x,y,ok]=pos(v);if(!ok){tepi(x,y,c,t);return}g.strokeStyle=c;g.fillStyle=c;g.lineWidth=2;g.beginPath();if(bentuk===1){g.arc(x,y,9,0,7)}else{g.moveTo(x,y-11);g.lineTo(x+9,y);g.lineTo(x,y+11);g.lineTo(x-9,y);g.closePath()}g.stroke();g.font='900 11.5px Nunito,sans-serif';g.textAlign='center';g.fillText(t,x,y+26)};
 const km=v=>{const d=v.distanceTo(EB.p);return d>1000?(d/1000).toFixed(1)+' km':Math.round(d)+' m'};
 if(EB.titik)tanda(EB.titik,'#5fe0ff',(EB.titikN||'Tujuan')+' · '+km(EB.titik));
 EB.K.forEach((k,i)=>{if(k.ambil===false)return;if(k.gerbang&&i!==EB.gi)return;tanda(k.p,k.gerbang?'#5fe0ff':'#9ffcff',(k.gerbang?'Gerbang '+(i+1):'Kristal')+' · '+km(k.p),1)});
 if(EB.jaga&&!EB.jaga.mati){const J_=EB.jaga;tanda(J_.p,'#7dff9a',J_.nama+' · '+km(J_.p),1);const[x,y,ok]=pos(J_.p);if(ok){g.fillStyle='rgba(8,20,44,.7)';g.fillRect(x-30,y+32,60,5);g.fillStyle='#7dff9a';g.fillRect(x-30,y+32,60*J_.hp/J_.hm,5)}}
 EBW.L.forEach(w=>{if(w.st==='parkir'||w.st==='pemain')return;const[x,y,ok]=pos(w.p);if(!ok)return;g.fillStyle='#7dff9a';g.font='800 10px Nunito,sans-serif';g.textAlign='center';g.beginPath();g.moveTo(x,y-7);g.lineTo(x+5,y+3);g.lineTo(x-5,y+3);g.fill();if(w.p.distanceTo(EBK.position)<2500)g.fillText(w.K.n.split(' ')[0],x,y-11)});
 // bidikan tengah
 if(!EB.diam&&EB.awak!==1){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.5;g.beginPath();g.arc(W/2,H/2,16,0,7);g.stroke();g.beginPath();g.moveTo(W/2-26,H/2);g.lineTo(W/2-19,H/2);g.moveTo(W/2+19,H/2);g.lineTo(W/2+26,H/2);g.stroke()}
 }
 // radar
 if(!sn&&(ebRdT-=dt)<=0){ebRdT=.1;const r=EBRD,S=240,c=S/2,R_=3600;r.clearRect(0,0,S,S);r.fillStyle='rgba(8,20,44,.72)';r.beginPath();r.arc(c,c,c-2,0,7);r.fill();r.strokeStyle='rgba(143,228,255,.4)';r.lineWidth=2;[1,.5].forEach(k=>{r.beginPath();r.arc(c,c,(c-4)*k,0,7);r.stroke()});r.beginPath();r.moveTo(c,8);r.lineTo(c,S-8);r.moveTo(8,c);r.lineTo(S-8,c);r.stroke();
  const ti=(v,col,z)=>{const l=ebLokal(v,_eb2),d=Math.hypot(l.x,l.z),k=Math.min(1,d/R_)*(c-10)/(d||1);r.fillStyle=col;r.beginPath();r.arc(c-l.x*k,c-l.z*k,z,0,7);r.fill()};
  EB.M.forEach(e=>{if(!e.mati)ti(e.p,e===EB.kunci?'#ffd23f':e.J.besar?'#d06bff':'#ff4fd8',e.J.besar?9:e.j==='torpedo'?3:5)});if(EB.titik)ti(EB.titik,'#5fe0ff',6);EBW.L.forEach(w=>{if(w.st!=='parkir')ti(w.p,'#7dff9a',4)});EB.K.forEach(k=>{if(k.ambil!==false)ti(k.p,'#9ffcff',5)});if(EB.jaga&&!EB.jaga.mati)ti(EB.jaga.p,'#7dff9a',7);
  r.fillStyle='#fff';r.beginPath();r.moveTo(c,c-12);r.lineTo(c+8,c+9);r.lineTo(c-8,c+9);r.fill()}
 // batang dan tombol (4 kali sedetik)
 if((ebUT-=dt)<=0){ebUT=.12;const h=EB.lambung/EB.lmax;$('ebHl').style.width=h*100+'%';$('ebHt').textContent=(EB.perisai>0?'🛡️ ':'')+'Lambung '+KPB.nama+' '+Math.round(h*100)+'%';$('ebHl').parentNode.classList.toggle('mrh',h<.35);
  const B_=EB.M.find(e=>e.J.bos||e.o.bosBar),bo=$('ebBo');bo.style.display=B_?'block':'none';if(B_){const gen=B_.o.gen&&B_.o.gen.filter(g=>!g.mati).length;bo.querySelector('i').style.width=Math.max(0,B_.hp/B_.hm*100)+'%';bo.querySelector('span').textContent=B_.J.n+(gen?' · perisai: '+gen+' generator':' '+Math.round(B_.hp/B_.hm*100)+'%')}
  $('ebR').querySelector('u').style.setProperty('--k',EB.rcd/8*100+'%');$('ebP').querySelector('u').style.setProperty('--k',EB.pcd/15*100+'%');$('ebP').classList.toggle('on',EB.perisai>0);$('ebI').querySelector('u').style.setProperty('--k',(1-EB.inti)*100+'%');$('ebI').classList.toggle('siap',EB.inti>=1);$('ebL').querySelector('u').style.setProperty('--k',(1-EB.energi)*100+'%');
  const t=EB.tugas+(EB.tugasN?` <b style="color:#ffd76a">${EB.tugasN()}</b>`:'');if($('ebTg').innerHTML!==t)$('ebTg').innerHTML=t;const hn=EB.hint>0?(sentuh()?'Tuas kiri: belok dan naik-turun · tahan TEMBAK · geser layar untuk melihat':'W/S naik-turun · A/D belok · Spasi tembak · Q rudal · F perisai · R Inti · Shift laju · P portal · E menu'):'';if($('ebHint').textContent!==hn)$('ebHint').textContent=hn}}
