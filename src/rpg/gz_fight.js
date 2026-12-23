/* =====================================================================
   PERTARUNGAN v1.2 — layar tempur khusus + animasi & efek
   Alur giliran: pemain memilih jurus → animasi (ancang-ancang → hantam →
   kembali) → monster membalas (ancang-ancang → terjang → kembali).
   Nyaman di mata (v2.14): kamera DIAM selama bertarung, tanpa guncangan.
   Petarung hanya melangkah pendek; serangan sampai ke lawan lewat bola
   tenaga (serangFX), bukan lewat badan yang melesat bolak-balik. Semua
   gerak badan dihaluskan (luwes) supaya pukulan beruntun tidak menyentak.
   Rasa pukulan: warna hangat sesaat, partikel, suara, dan angka kerusakan.
   ===================================================================== */
const FW={on:false};          // senjata diarahkan oleh animasi tempur
let HS=0;                     // hit-stop, hanya untuk pukulan kritis
const FQ=[];                  // antrean kejadian berwaktu
let FT_=0;                    // jam tempur
function at(s,f){FQ.push({t:FT_+s,f})}
function fqRun(){for(let i=0;i<FQ.length;i++){if(FQ[i].t<=FT_){const q=FQ.splice(i,1)[0];i--;try{q.f()}catch(e){console.warn(e)}}}}

const luwes=(S,P,ks,dt,v=12)=>{const a=1-Math.exp(-dt*v);ks.forEach(k=>{S[k]=S[k]===undefined?P[k]:S[k]+(P[k]-S[k])*a});return S};
const LANGKAH=0.7;            // langkah maju terjauh saat menyerang (meter)

/* ---------- efek visual ---------- */
const FXS=[];// {o,t,d,u(o,k,dt)}
function fx(o,d,u){scene.add(o);FXS.push({o,t:0,d,u})}
function fxUpdate(dt){for(let i=FXS.length-1;i>=0;i--){const f=FXS[i];f.t+=dt;const k=Math.min(1,f.t/f.d);f.u(f.o,k,dt);if(k>=1){scene.remove(f.o);f.o.traverse(q=>{if(q.material&&!q.material.userData.keep){if(q.material.map&&q.material.map!==glowTex&&!q.material.map.keep)q.material.map.dispose();q.material.dispose()}if(q.geometry&&!q.geometry.userData.keep)q.geometry.dispose()});FXS.splice(i,1)}}}
const addM=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
const glowS=(c,s=1,o=1)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,transparent:true,opacity:o,depthWrite:false,blending:THREE.AdditiveBlending}));sp.scale.setScalar(s);return sp};
// tebasan melengkung
function slashFX(pos,fwd,col=0xffffff,big=1,flip=1){const g=new THREE.Group();g.position.copy(pos);
 const a=new THREE.Mesh(new THREE.RingGeometry(0.85,1.25,40,1,0,2.6),addM(col,0.95)),b=new THREE.Mesh(new THREE.RingGeometry(1.0,1.12,40,1,0,2.6),addM(0xffffff,1));g.add(a);g.add(b);
 const yaw=Math.atan2(fwd.x,fwd.z);g.rotation.set(0,yaw+Math.PI/2,0);g.rotateZ(flip>0?-0.6:0.6+Math.PI);g.scale.setScalar(big);
 fx(g,0.28,(o,k)=>{o.children.forEach(c=>{c.material.opacity=(1-k)*(c===b?1:0.9)});o.rotateZ(-0.09*flip);o.scale.setScalar(big*(0.8+k*0.5))})}
// kilatan benturan: bintang cahaya + gelang
function impactFX(pos,col=0xffffff,s=1){const sp=glowS(col,0.4*s,1);sp.position.copy(pos);fx(sp,0.22,(o,k)=>{o.scale.setScalar((0.6+k*2.6)*s);o.material.opacity=1-k});
 const r=new THREE.Mesh(new THREE.RingGeometry(0.3,0.42,32),addM(col,0.9));r.position.copy(pos);r.lookAt(cam.position);fx(r,0.32,(o,k)=>{o.scale.setScalar(1+k*4*s);o.material.opacity=0.9*(1-k)});
 burst(pos.x,pos.y,pos.z,Math.round(10*s),col,3.2*s)}
// gelang kejut di tanah
function shockFX(x,z,col=0xffffff,s=1){const r=new THREE.Mesh(new THREE.RingGeometry(0.6,0.85,40),addM(col,0.85));r.rotation.x=-Math.PI/2;r.position.set(x,0.08,z);fx(r,0.5,(o,k)=>{o.scale.setScalar(1+k*5*s);o.material.opacity=0.85*(1-k)})}
// debu kaki
function dustFX(x,z,n=6){for(let i=0;i<n;i++){const sp=glowS(0xd6c3a1,0.5,0.55);sp.material.blending=THREE.NormalBlending;const a=Math.random()*6.28;sp.position.set(x+Math.cos(a)*0.3,0.2,z+Math.sin(a)*0.3);const v=new THREE.Vector3(Math.cos(a)*1.2,0.6+Math.random()*0.6,Math.sin(a)*1.2);
 fx(sp,0.6,(o,k,dt)=>{o.position.addScaledVector(v,dt);o.scale.setScalar(0.5+k*0.9);o.material.opacity=0.55*(1-k)})}}
// semprotan air: tetesan berbusur dari tangan ke sasaran
function waterFX(from,to,dur=0.5){const n=34;for(let i=0;i<n;i++){const d0=(i/n)*dur*0.75;setTimeout0(d0,()=>{const sp=glowS(i%3?0x7dd3fc:0xffffff,0.32+Math.random()*0.2,0.95);sp.position.copy(from);const T=0.28,dl=to.clone().sub(from),j=new THREE.Vector3((Math.random()-.5)*0.5,(Math.random()-.5)*0.4,(Math.random()-.5)*0.5);
  fx(sp,T,(o,k)=>{o.position.copy(from).addScaledVector(dl,k).add(j.clone().multiplyScalar(k));o.position.y+=Math.sin(k*Math.PI)*0.6;o.material.opacity=0.95-k*0.3})})}}
function splashFX(pos){burst(pos.x,pos.y,pos.z,22,0x7dd3fc,4);burst(pos.x,pos.y,pos.z,8,0xffffff,3);shockFX(pos.x,pos.z,0x38bdf8,0.8);
 for(let i=0;i<6;i++){const s=glowS(0xbae6fd,0.25,0.9);s.position.set(pos.x+(Math.random()-.5)*1.2,pos.y-0.4+Math.random()*0.8,pos.z+(Math.random()-.5)*1.2);fx(s,1.2,(o,k,dt)=>{o.position.y+=dt*0.8;o.scale.setScalar(0.25+k*0.25);o.material.opacity=0.9*(1-k)})}}
// bintang sihir
const _starG=(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?0.16:0.4,a=i/10*Math.PI*2+Math.PI/2;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const g=new THREE.ExtrudeGeometry(s,{depth:0.12,bevelEnabled:false});g.center();g.userData.keep=1;return g})();
function starFX(from,to,dur=0.45,onHit){const g=new THREE.Group();const m=new THREE.Mesh(_starG,new THREE.MeshBasicMaterial({color:0xffe066}));g.add(m);const h=glowS(0xffd23f,1.6,0.9);g.add(h);g.position.copy(from);
 fx(g,dur,(o,k,dt)=>{o.position.copy(from).lerp(to,k);o.position.y+=Math.sin(k*Math.PI)*1.2;m.rotation.z+=dt*14;m.rotation.y+=dt*5;
  if(Math.random()<0.8){const s=glowS(Math.random()<.5?0xffe066:0xffffff,0.3,0.9);s.position.copy(o.position).add(new THREE.Vector3((Math.random()-.5)*0.3,(Math.random()-.5)*0.3,(Math.random()-.5)*0.3));fx(s,0.45,(q,kk)=>{q.material.opacity=0.9*(1-kk);q.scale.setScalar(0.3*(1-kk*0.6))})}});
 setTimeout0(dur,()=>{burst(to.x,to.y,to.z,26,0xffe066,5);burst(to.x,to.y,to.z,10,0xffffff,3);impactFX(to,0xffd23f,1.5);
  for(let i=0;i<5;i++){const s=new THREE.Mesh(_starG,new THREE.MeshBasicMaterial({color:0xffe066,transparent:true}));s.position.copy(to);s.scale.setScalar(0.5);const a=i/5*6.28,v=new THREE.Vector3(Math.cos(a)*3,3+Math.random()*2,Math.sin(a)*3);
   fx(s,0.8,(o,k,dt)=>{v.y-=12*dt;o.position.addScaledVector(v,dt);o.rotation.z+=dt*10;o.material.opacity=1-k})}if(onHit)onHit()})}
// tiang cahaya Jurus Pintar
function pillarFX(x,z,col=0xffd23f){const g=new THREE.Group();g.position.set(x,0,z);const c=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.4,26,24,1,true),addM(col,0.7));c.position.y=13;g.add(c);const c2=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.5,26,12,1,true),addM(0xffffff,0.9));c2.position.y=13;g.add(c2);
 fx(g,0.9,(o,k)=>{const e=k<0.2?k/0.2:1-(k-0.2)/0.8;c.material.opacity=0.7*e;c2.material.opacity=0.9*e;c.scale.set(1+k*0.6,1,1+k*0.6);c.rotation.y+=0.2});
 for(let i=0;i<3;i++)setTimeout0(i*0.12,()=>shockFX(x,z,i?0xffffff:col,1.2))}
function boltFX(top,bot){const pts=[];const n=9;for(let i=0;i<=n;i++){const k=i/n;pts.push(new THREE.Vector3(top.x+(bot.x-top.x)*k+(i&&i<n?(Math.random()-.5)*0.9:0),top.y+(bot.y-top.y)*k,top.z+(bot.z-top.z)*k+(i&&i<n?(Math.random()-.5)*0.9:0)))}
 const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xfff7c2,transparent:true,blending:THREE.AdditiveBlending}));fx(l,0.25,(o,k)=>{o.material.opacity=1-k})}
// ramuan: kilau hijau berputar naik
function healFX(p){shockFX(p.x,p.z,0x4ade80,0.7);for(let i=0;i<22;i++){const s=glowS(i%4?0x4ade80:0xffffff,0.35,0.9);const a0=Math.random()*6.28,r=0.6+Math.random()*0.4,sp=2+Math.random()*2;
 fx(s,1.1,(o,k)=>{const a=a0+k*sp*3;o.position.set(p.x+Math.cos(a)*r,p.y+0.2+k*2.4,p.z+Math.sin(a)*r);o.material.opacity=0.9*(1-k);o.scale.setScalar(0.35*(1-k*0.5))})}}
// perisai biru
function shieldFX(pos,fwd){const m=new THREE.Mesh(new THREE.SphereGeometry(1.1,24,12,0,Math.PI*2,0,Math.PI/2),addM(0x60a5fa,0.6));m.position.copy(pos).addScaledVector(fwd,0.5);m.lookAt(pos.clone().addScaledVector(fwd,3));m.rotateX(Math.PI/2);
 fx(m,0.45,(o,k)=>{o.material.opacity=0.6*(1-k);o.scale.setScalar(1+k*0.25)});burst(pos.x+fwd.x,pos.y,pos.z+fwd.z,12,0x93c5fd,3)}
// koin terbang ke pemain
function coinsFX(from,n){for(let i=0;i<n;i++){setTimeout0(0.05*i,()=>{const s=glowS(0xffd23f,0.42,1);const st=from.clone().add(new THREE.Vector3((Math.random()-.5)*1.5,0.5,(Math.random()-.5)*1.5));
 fx(s,0.7,(o,k)=>{const e=pl.position.clone();e.y+=1.2;o.position.copy(st).lerp(e,k*k);o.position.y+=Math.sin(k*Math.PI)*1.6;o.material.opacity=k>0.9?(1-k)*10:1});setTimeout0(0.7,()=>{if(i%2===0)SFX.coin&&SFX.coin()})})}}
// bintang pusing
let STUNG=null;
function stunFX(on,m){if(on&&!STUNG){STUNG=new THREE.Group();for(let i=0;i<3;i++){const s=new THREE.Mesh(_starG,new THREE.MeshBasicMaterial({color:0xffe066}));s.scale.setScalar(0.45);STUNG.add(s)}scene.add(STUNG)}
 if(STUNG){STUNG.visible=on;if(on&&m){const h=(m.g.userData.h||1.5);STUNG.position.set(m.g.position.x,h+0.2,m.g.position.z);STUNG.children.forEach((s,i)=>{const a=FT_*4+i*2.09;s.position.set(Math.cos(a)*0.6,Math.sin(FT_*6+i)*0.08,Math.sin(a)*0.6);s.rotation.y=FT_*5})}}}
// bola tenaga: membawa serangan monster, anak buah, dan pet ke sasarannya
function serangFX(a,b,dur,c,s=1){const g=new THREE.Group(),k=glowS(c,1.1*s,0.85),i=glowS(0xffffff,0.45*s,0.8);k.material.blending=THREE.NormalBlending;g.add(k,i);terbang(g,a,b,dur,0.35,null,c)}
// penghitung waktu yang ikut jam tempur (setTimeout0 = berdasarkan detik permainan)
const T0=[];function setTimeout0(s,f){T0.push({t:s,f})}
function t0Update(dt){for(let i=T0.length-1;i>=0;i--){T0[i].t-=dt;if(T0[i].t<=0){const f=T0[i].f;T0.splice(i,1);try{f()}catch(e){console.warn(e)}}}}

/* ---------- suara tempur ---------- */
const SFX2={swish:()=>bunyi('ayun',{v:0.7,acak:0.08}),spray:()=>bunyi('semprot',{v:0.8}),charge:()=>bunyi('isi',{v:0.6}),thud:()=>bunyi('pukul',{v:0.6,r:0.7}),
 roar:()=>{const d=B&&B.m.d;d&&d.boss?bunyi('raung',{v:0.9,r:d.tier?0.88:1.05}):bunyi('geram',{v:0.8,r:1.15-Math.min(0.35,(d?d.lv:1)*0.015),acak:0.08})},
 drink:()=>bunyi('minum'),boom:()=>bunyi('ledak',{v:0.9})};

/* ---------- layar tempur ---------- */
{const st=document.createElement('style');st.textContent=`
#bui{position:fixed;inset:0;z-index:6;display:none;pointer-events:none;font-family:Nunito,sans-serif;color:#fff}#bui.on{display:block}
#bui .pl{position:absolute;background:linear-gradient(180deg,rgba(9,26,56,.9),rgba(9,26,56,.78));border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:8px 12px;box-shadow:0 8px 24px rgba(0,0,0,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
#bE{top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(460px,64vw)}
#bE .nm{display:flex;align-items:center;gap:8px;font-weight:900;font-size:15px}#bE .nm em{margin-left:auto;font-style:normal;font-size:12px;background:#7f1d1d;border:1px solid #fca5a5;border-radius:10px;padding:1px 8px}
#bE.boss{border-color:#c084fc;box-shadow:0 0 0 2px rgba(192,132,252,.35),0 8px 24px rgba(0,0,0,.35)}#bE.boss .nm em{background:#581c87;border-color:#d8b4fe}
.hb{position:relative;height:14px;border-radius:8px;background:rgba(0,0,0,.45);margin-top:6px;overflow:hidden;border:1px solid rgba(255,255,255,.2)}
.hb i{position:absolute;left:0;top:0;bottom:0;border-radius:8px}.hb .gh{background:#fde68a;transition:width .55s ease .25s}.hb .cu{background:linear-gradient(180deg,#f87171,#dc2626);transition:width .12s}
.hb.en .cu{background:linear-gradient(180deg,#4ade80,#16a34a)}.hb.en.low .cu{background:linear-gradient(180deg,#fb923c,#dc2626)}
.hb span{position:absolute;inset:0;text-align:center;font:900 10.5px/14px Nunito,sans-serif;text-shadow:0 1px 2px #000}
#bSt{font-size:12px;font-weight:800;color:#fde68a;margin-top:4px;min-height:0;line-height:1.25}
#bMin{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;pointer-events:auto}#bMin .mc{display:flex;align-items:center;gap:5px;font:900 12px Nunito,sans-serif;color:#fff;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.25);border-radius:14px;padding:3px 8px;min-height:32px;cursor:pointer}
#bMin .mc.on{border-color:#ffe066;background:rgba(255,224,102,.18);box-shadow:0 0 0 2px rgba(255,224,102,.25)}#bMin .mc.on:after{content:'🎯';font-size:11px}#bMin .mc.dd{opacity:.35}
#bMin .mc i{display:block;width:38px;height:6px;border-radius:4px;background:rgba(0,0,0,.5);overflow:hidden}#bMin .mc i b{display:block;height:100%;background:#f87171}
#bui.mins #bTurn{top:calc(max(10px,env(safe-area-inset-top)) + 122px)}#bui.mins #bLog{top:calc(max(10px,env(safe-area-inset-top)) + 152px)}
#bPty{color:#f9a8d4!important}#bPty .off{opacity:.5;text-decoration:line-through}
#bP{left:max(12px,env(safe-area-inset-left));bottom:12px;width:min(300px,40vw);display:flex;gap:10px;align-items:center}
#bP .av{flex:none;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#ffe9a8,#d9a521);color:#10335f;display:grid;place-items:center;font:900 12px/1 Nunito,sans-serif;border:3px solid #fff;text-align:center}
#bP .av b{display:block;font-size:17px}#bP .tx{flex:1;min-width:0}#bP .tx b{font-size:14px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bP .pt{font-size:11px;color:#cfe3ff;font-weight:800;margin-top:3px}
#bTurn{position:absolute;top:calc(max(10px,env(safe-area-inset-top)) + 82px);left:50%;transform:translateX(-50%);font:900 12px Nunito,sans-serif;padding:4px 12px;border-radius:20px;background:#d9a521;color:#10335f;box-shadow:0 4px 12px rgba(0,0,0,.3);transition:background .2s}
#bTurn.m{background:#dc2626;color:#fff}
#bLog{position:absolute;top:calc(max(10px,env(safe-area-inset-top)) + 112px);left:50%;transform:translateX(-50%);width:min(440px,60vw);text-align:center;font-size:13.5px;font-weight:700;line-height:1.35;text-shadow:0 1px 3px #000,0 0 8px rgba(0,0,0,.6);transition:opacity .3s}
#bSk{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:12px;width:236px;height:210px;pointer-events:none}
#bSk .sk{position:absolute;pointer-events:auto;border-radius:50%;border:3px solid rgba(255,255,255,.85);background:radial-gradient(circle at 35% 30%,#3b82c4,#173f73);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font:900 10px/1.05 Nunito,sans-serif;box-shadow:0 6px 16px rgba(0,0,0,.4);transition:transform .08s,filter .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#bSk .sk i{font-style:normal;font-size:24px;line-height:1}#bSk .sk span{margin-top:2px}#bSk .sk em{position:absolute;top:-6px;right:-6px;font-style:normal;background:#10335f;border:2px solid #fff;border-radius:10px;padding:1px 5px;font-size:10px}
#bSk .sk:active{transform:scale(.9)}#bSk .sk:disabled{filter:grayscale(.85) brightness(.6);cursor:default}
#bSk .atk{right:0;bottom:0;width:92px;height:92px;background:radial-gradient(circle at 35% 30%,#ffe08a,#c98a0c);color:#10335f;border-color:#fff}#bSk .atk i{font-size:36px}#bSk .atk span{font-size:12px}
#bSk .sp{right:110px;bottom:8px;width:64px;height:64px}#bSk .qz{right:86px;bottom:86px;width:64px;height:64px;background:radial-gradient(circle at 35% 30%,#a78bfa,#5b21b6)}
#bSk .po{right:10px;bottom:112px;width:60px;height:60px;background:radial-gradient(circle at 35% 30%,#4ade80,#166534)}
#bRun{position:absolute;left:max(12px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));pointer-events:auto;font:900 12px Nunito,sans-serif;padding:8px 14px;border-radius:20px;border:2px solid rgba(255,255,255,.5);background:rgba(9,26,56,.8);color:#fff;min-height:40px;cursor:pointer}
#bQ{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(480px,92vw);pointer-events:auto;padding:14px 16px;border-color:#a78bfa!important;display:none}#bQ.on{display:block}
#bQ h3{margin:0;font-size:13px;color:#c4b5fd;font-weight:900}#bQ p{margin:6px 0 10px;font-size:19px;font-weight:900;line-height:1.25}
#bQ .tm{height:6px;border-radius:4px;background:rgba(255,255,255,.15);overflow:hidden;margin-bottom:10px}#bQ .tm i{display:block;height:100%;background:linear-gradient(90deg,#a78bfa,#f0abfc);width:100%}
#bQ .ans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#bQ .ans button{font:900 15px Nunito,sans-serif;padding:10px 6px;border-radius:14px;border:2px solid rgba(255,255,255,.35);background:#1d4f8a;color:#fff;min-height:52px;cursor:pointer}
#bQ .ans button.ok{background:#16a34a;border-color:#bbf7d0}#bQ .ans button.no{background:#b91c1c;border-color:#fecaca}
#bBan{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%) scale(.6);opacity:0;font:900 clamp(30px,7vw,58px)/1 Nunito,sans-serif;color:#ffe066;-webkit-text-stroke:2px #7c2d12;text-shadow:0 4px 0 #7c2d12,0 8px 24px rgba(0,0,0,.5);white-space:nowrap;letter-spacing:.02em}
#bBan.go{animation:ban 1.1s ease-out forwards}#bBan.b{color:#c4b5fd;-webkit-text-stroke-color:#3b0764;text-shadow:0 4px 0 #3b0764,0 8px 24px rgba(0,0,0,.5)}#bBan.r{color:#fecaca;-webkit-text-stroke-color:#450a0a;text-shadow:0 4px 0 #450a0a}
@keyframes ban{0%{opacity:0;transform:translate(-50%,-50%) scale(.96)}18%{opacity:1;transform:translate(-50%,-50%) scale(1)}80%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(1)}}
#bRes{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,92vw);max-height:86vh;overflow:auto;pointer-events:auto;padding:16px;text-align:center;display:none;border-color:var(--gold)!important}#bRes.on{display:block;animation:pop .35s ease-out}
@keyframes pop{0%{transform:translate(-50%,-50%) scale(.7);opacity:0}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}
#bRes h2{margin:0 0 8px;font-size:26px;font-weight:900;color:#ffe066}#bRes .rw{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}#bRes .rw span{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:20px;padding:6px 12px;font-weight:900;font-size:14px}
#bRes p{margin:6px 0;font-size:14px;color:#dbeafe}#bRes .tip{text-align:left}#bRes button{margin-top:10px;font:900 16px Nunito,sans-serif;padding:12px 28px;border-radius:26px;border:0;background:var(--gold);color:var(--navy);min-height:48px;cursor:pointer}
@media (orientation:portrait){#bP{bottom:auto;top:calc(max(10px,env(safe-area-inset-top)) + 116px);width:min(280px,62vw)}#bTurn{top:calc(max(10px,env(safe-area-inset-top)) + 82px)}#bLog{top:auto;bottom:236px;width:92vw}#bE{width:min(460px,70vw);left:auto;right:12px;transform:none}}
@media (max-height:430px){#bP{padding:5px 8px;width:min(230px,30vw);gap:7px}#bP .av{width:34px;height:34px;border-width:2px;font-size:10px}#bP .av b{font-size:14px}#bP .tx b{font-size:12.5px}#bPx{display:none}#bPty{font-size:10px!important}#bPty.solo{display:none!important}#bE{width:min(460px,56vw)}#bSt{font-size:10.5px;margin-top:2px}#bMin{margin-top:3px;gap:4px}#bMin .mc{min-height:26px;padding:1px 6px;font-size:11px}#bui.mins #bTurn{top:calc(max(8px,env(safe-area-inset-top)) + 96px)!important}#bui.mins #bLog{top:calc(max(8px,env(safe-area-inset-top)) + 122px)!important}}
@media (max-height:500px){#bE{padding:6px 10px}#bE .nm{font-size:13.5px}.hb{height:12px;margin-top:4px}.hb span{line-height:12px}#bTurn{top:calc(max(8px,env(safe-area-inset-top)) + 64px)}#bLog{top:calc(max(8px,env(safe-area-inset-top)) + 92px);font-size:12.5px}
 #bSk{transform:scale(.86);transform-origin:right bottom}#bP{width:min(260px,34vw)}#bQ p{font-size:16px;margin:4px 0 8px}#bQ .ans button{min-height:44px}}
@media (prefers-reduced-motion:reduce){#bBan.go{animation-duration:.01s}}
`;document.head.appendChild(st)}
const BUI=document.createElement('div');BUI.id='bui';BUI.innerHTML=`
<div id="bE" class="pl"><div class="nm"><span id="bEi">👾</span><span id="bEn"></span><em id="bEl"></em></div><div class="hb"><i class="gh" id="bEg"></i><i class="cu" id="bEh"></i><span id="bEt"></span></div><div id="bSt"></div><div id="bMin"></div></div>
<div id="bTurn">GILIRANMU</div><div id="bLog"></div>
<div id="bP" class="pl"><div class="av" id="bPa"></div><div class="tx"><b id="bPn"></b><div class="hb en" id="bPb"><i class="gh" id="bPg"></i><i class="cu" id="bPh"></i><span id="bPt"></span></div><div class="pt" id="bPx"></div><div class="pt" id="bPty"></div></div></div>
<button id="bRun" type="button">🏃 Kabur</button>
<div id="bSk"><button class="sk atk" data-k="atk" type="button"><i>⚔️</i><span>Pukul</span></button><button class="sk sp" data-k="sp" type="button"><i>💦</i><span>Semprot</span><em>12⚡</em></button>
<button class="sk qz" data-k="quiz" type="button"><i>💡</i><span>Pintar</span></button><button class="sk po" data-k="pot" type="button"><i>🧪</i><span>Ramuan</span><em id="bPc">0</em></button></div>
<div id="bQ" class="card"><h3>💡 JURUS PINTAR · jawab untuk serangan 2×</h3><p id="bQq"></p><div class="tm"><i id="bQt"></i></div><div class="ans" id="bQa"></div></div>
<div id="bBan"></div><div id="bRes" class="card"></div>`;document.body.appendChild(BUI);
['pointerdown','touchstart','mousedown'].forEach(ev=>BUI.addEventListener(ev,e=>{if(e.target.closest('button'))e.stopPropagation()},{passive:true}));
$('bMin').addEventListener('click',e=>{const b=e.target.closest('.mc');if(!b||!B||b.disabled)return;e.stopPropagation();B.tgt=+b.dataset.t;SFX.click();bUI()});
BUI.querySelectorAll('.sk').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();fAct(b.dataset.k)}));
$('bRun').addEventListener('click',e=>{e.stopPropagation();fRun()});
addEventListener('keydown',e=>{if(!B||B.over)return;const k={Digit1:'atk',Digit2:'sp',Digit3:'quiz',Digit4:'pot',KeyJ:'atk',Space:'atk'}[e.code];if(k&&!$('bQ').classList.contains('on')){e.preventDefault();e.stopImmediatePropagation();fAct(k)}
 if(e.code==='Escape'){e.stopImmediatePropagation();if(!B.busy||B.D)fRun()}},true);
function banner(t,cls=''){const b=$('bBan');b.className='';b.textContent=t;void b.offsetWidth;b.className='go '+cls}
function blog(h){$('bLog').innerHTML=h}
function bUI(){if(!B)return;if(B.D)return duelUI();const m=B.m,w=eqOf('w'),mg=w&&w.magic,pc=RS.pot.kecil+RS.pot.besar+RS.pot.super;
 $('bE').classList.toggle('boss',!!m.d.boss);$('bEi').textContent=m.d.boss?'👑':m.d.train?'🎯':'👾';$('bEn').textContent=m.name;$('bEl').textContent=(m.d.ket?'KETUA · ':m.d.boss?'BOSS · ':'')+'Lv '+m.d.lv;
 const hp=Math.max(0,B.hp)/B.mx*100;$('bEh').style.width=hp+'%';$('bEg').style.width=hp+'%';$('bEt').textContent=Math.max(0,B.hp)+' / '+B.mx;const al=minsAlive();$('bSt').textContent=(B.stun?'💫 Pusing: tidak bisa menyerang 1 giliran. ':'')+statusTxt()+(al.length?`🛡️ ${al.length} anak buah melindungi boss (kerusakan ½). Kalahkan mereka dulu atau pakai 💡 Pintar!`:'');
 BUI.classList.toggle('mins',B.mins.length>0);const mn=$('bMin');if(B.mins.length){const cur=pickTgt();mn.style.display='';mn.innerHTML=`<button type="button" class="mc ${!cur?'on':''}" data-t="-2">👑 Boss</button>`+B.mins.map(o=>`<button type="button" class="mc ${o.dead?'dd':''} ${cur===o?'on':''}" data-t="${o.i}" ${o.dead?'disabled':''}>${MT[o.t].ic||'🥫'}<i><b style="width:${Math.max(0,o.hp)/o.mx*100}%"></b></i></button>`).join('')}else{mn.style.display='none';mn.innerHTML=''}
 const pt=[...B.pt.values()];$('bPty').innerHTML=pt.length?'👥 Party: '+pt.map(o=>`<span class="${o.live?'':'off'}">${esc(o.n)} ⚡${o.h}%</span>`).join(' · '):(m.d.boss?'👥 Sendirian. Ajak teman melawan musuh ini!':'');$('bPty').style.display=(pt.length||m.d.boss)?'':'none';$('bPty').classList.toggle('solo',!pt.length);
 const en=RS.en/enMax()*100;$('bPh').style.width=en+'%';$('bPg').style.width=en+'%';$('bPt').textContent='⚡ '+Math.round(RS.en)+' / '+enMax();$('bPb').classList.toggle('low',en<25);
 $('bPa').innerHTML='Lv<b>'+RS.lv+'</b>';$('bPn').textContent=(MP&&MP.nick)||'Ksatria';$('bPx').textContent=(RS.job?JOBBY[RS.job].ic+' ':'')+'⚔️ '+atkV()+' serang · 🛡️ '+defV()+' tahan';
 const A=BUI.querySelector('.atk');A.querySelector('i').textContent=w?w.ic:'👊';A.querySelector('span').textContent=w?'Serang':'Pukul';
 const S=BUI.querySelector('.sp');S.querySelector('i').textContent=mg?'✨':'💦';S.querySelector('span').textContent=mg?'Sihir':'Semprot';
 $('bPc').textContent=m.d.train?pc:Math.min(pc,maxPot(m)-(B.pm||0));const lock=B.busy||B.turn!=='p'||B.over;BUI.querySelectorAll('.sk').forEach(b=>{const k=b.dataset.k;b.disabled=lock||(k==='sp'&&RS.en<12)||(k==='pot'&&(!pc||B.pm>=maxPot(m)))});jurusUI(lock);$('bRun').disabled=lock;$('bSk').style.visibility=$('bRun').style.visibility=B.over?'hidden':'';
 const tn=$('bTurn');tn.textContent=B.over?'':B.turn==='intro'?'⚔️ BERSIAP…':B.turn==='p'?(B.busy?'⚔️ MENYERANG…':'GILIRANMU · pilih jurus'):'⚠️ GILIRAN MONSTER';tn.classList.toggle('m',B.turn==='m');tn.style.display=B.over?'none':''}

/* ---------- mulai & akhiri ---------- */
function battle(m,ok,bt=0){if(B||m.dead||DRIVE||FLY||ACT)return;
 if(!ok&&!m.d.boss&&!m.d.train&&m.d.lv>RS.lv+4)return say('⚠️ '+m.name+' · Lv '+m.d.lv,`Monster ini jauh lebih kuat darimu (levelmu ${RS.lv}). Tempat berburu yang pas untukmu ada di <b>🎒 Tas → 📜 Misi</b>. Tetap mau melawan?`,[{t:'Nanti saja',p:1},{t:'Tetap lawan! ⚔️',f:()=>battle(m,true)}]);
 const pn0=m.d.train?0:partyPeers(m).length;
 if(m.d.req&&RS.lv<m.d.req-(pn0?4:0))return say(m.name+' 👑',`Sarang ini untuk ksatria <b>Level ${m.d.req}</b> ke atas (levelmu ${RS.lv}).${pn0?'':' Kalau ada teman yang sedang bertarung di sini, kamu boleh membantu mulai <b>Level '+(m.d.req-4)+'</b>.'}<br><br>👥 Boss ini disarankan dilawan bersama <b>${m.d.party}+ pemain</b>.`,[{t:'Siap, aku latihan dulu!',p:1}]);
 if(m.t==='raja'&&RS.lv<6&&!pn0)return say('Raja Gumpal 👑','HOHOHO! Kamu masih terlalu kecil, ksatria cilik! Kembalilah saat sudah <b>Level 6</b>!',[{t:'Aku pasti kembali!',p:1}]);
 if(RS.en<5&&!m.d.train)return say('Energi habis 😴','Kamu terlalu capek untuk bertarung. Jajan, minum ramuan, atau istirahat gratis di <b>Wisma Bintang</b> dulu ya!',[{t:'Oke',p:1}]);
 if(!ok&&m.d.boss&&!pn0)return ajakan(m);
 closeDlg();if(PANEL)closePanel();const p=pl.position,g=m.g.position;
 // atur jarak tarung
 const want=m.d.tier?6.6:m.d.boss?4.6:m.static?2.4:2.9;let dx=p.x-g.x,dz=p.z-g.z,dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;
 if(pn0){const a=(pn0%2?1:-1)*Math.ceil(pn0/2)*0.62,c=Math.cos(a),sn=Math.sin(a);[dx,dz]=[dx*c-dz*sn,dx*sn+dz*c]}const nx=g.x+dx*want,nz=g.z+dz*want;if(!hit(nx,nz,p.y)){p.x=nx;p.z=nz}
 const face=Math.atan2(g.x-p.x,g.z-p.z);pl.rotation.y=face;if(!m.static)m.g.rotation.y=Math.atan2(p.x-g.x,p.z-g.z);
 B={m,hp:m.d.hp,mx:m.d.hp,stun:false,busy:true,turn:'intro',over:false,face,px:p.x,pz:p.z,mx0:g.x,mz0:g.z,side:Math.sign(Math.sin(yaw-face+Math.PI))||1,
  myD:0,pt:new Map(),sid:Math.random().toString(36).slice(2,8),mins:[],tgt:-1,aim:null,bt:0,cd:[0,0,0],dot:null,jaga:0,kuat:0,gesit:0,imun:0,hl:0};m.bx=g.x;m.bz=g.z;B.pm=0;B.mins=mkMins(m);if(!m.d.train){for(let i=0;i<bt;i++)bantuMasuk(i);partyTick();window.__mpSend&&window.__mpSend(true)}
 FQ.length=0;FT_=0;MA={k:'roar',t:0};PA={k:'ready',t:0};document.body.classList.add('inbattle');BUI.classList.add('on');$('bRes').classList.remove('on');$('bQ').classList.remove('on');
 camB.init=false;bUI();banner(m.d.ket?'👑 KETUA!':m.d.boss?'👑 BOSS!':m.d.train?'🎯 LATIHAN':'⚔️ BERTARUNG!',m.d.boss?'b':'');if(!m.d.train)SFX2.roar();
 blog(m.d.intro?m.d.intro+(B.mins.length?` (${B.mins.length} anak buah)`:''):m.d.boss?'👑 <b>Raja Gumpal</b> bangkit dari gunungan sampah!':m.d.train?'Boneka latihan tidak akan melawan. Coba semua jurus!':`<b>${m.name}</b> menghadang! Pilih jurusmu.`);
 m.lb.visible=false;petBattleStart();at(0.9,()=>{if(!B)return;B.turn='p';B.busy=false;bUI()})}
function fRun(){if(B&&B.D)return duelSerah();if(!B||B.busy||B.over)return;const m=B.m;fEnd();toast('Kabur! 🏃','Monster sampah masih berkeliaran…');m.wait=2}
function fEnd(){const D=B&&B.D,m=D?null:B&&B.m;bantuPulang();minsClear();if(AD)AD.m.rotation.x=0;bd.rotation.x=0;bd.position.y=0;if(AD)AD.m.position.y=0;pitch=0.38;B=null;FQ.length=0;FW.on=false;PA=null;MA=null;stunFX(false);document.body.classList.remove('inbattle');BUI.classList.remove('on');$('bQ').classList.remove('on');$('bRes').classList.remove('on');
 if(m&&!m.dead&&m.bx!==undefined){m.g.position.x=m.bx;m.g.position.z=m.bz;m.g.position.y=0;const b=m.g.userData.body;if(b){b.scale.set(1,1,1);b.rotation.set(0,0,0)}}flashMon(m,0);petBattleEnd();if(m)m.lb.visible=!m.static;if(D)duelTutup(D);if(camB.init)camLepas();hudR();window.__mpSend&&window.__mpSend(true)}

/* ---------- aksi pemain ---------- */
function fAct(k){if(!B||B.busy||B.turn!=='p'||B.over)return;if(B.D)return duelAct(k);const m=B.m,w=eqOf('w'),mg=w&&w.magic;
 if(k[0]==='j')return jurus(+k[1]-1);
 if(k==='sp'&&RS.en<12){SFX.fail();blog('Energimu kurang untuk jurus ini! ⚡');return}
 if(k==='pot'){if(!(RS.pot.kecil+RS.pot.besar+RS.pot.super))return;if(!m.d.train&&B.pm>=maxPot(m)){SFX.fail();blog(`Maksimal ${maxPot(m)} ramuan dalam satu pertarungan!`);return}B.pm++}
 if(k==='quiz')return openQuiz();
 B.busy=true;bUI();
 if(k==='atk'){const cr=Math.random()<critV(),d=roll(atkV()*(cr?2:1)*pBoost()),tg=pickTgt();B.aim=tg;if(RS.job==='ninja'&&Math.random()<0.2)setTimeout0(0.55,()=>{if(!B||B.over||B.hp<=0)return;SFX2.swish();floatTxt('GANDA!','#86efac');kena(0.6,{col:0x86efac})});(w&&w.jw==='pemanah'?pPanah:pAttack)(cr?1.35:1,()=>{if(!B)return;(cr?SFX.crit:SFX.hit)();if(cr)banner('KRITIS!');
   if(tg){dmgMin(tg,d,cr,cr?0xffd23f:0xffffff);if(!tg.dead)blog(`${w?w.ic+' <b>'+w.n+'</b>':'👊 <b>Pukulan</b>'} ke <b>${tg.n}</b>: <b>-${d}</b>${cr?' · ✨ KRITIS!':''}`);return}
   const got=dmgMon(d,cr,cr?0xffd23f:0xffffff);let t=`${w?w.ic+' <b>'+w.n+'</b>':'👊 <b>Pukulan</b>'}: <b>-${got}</b>${cr?' · ✨ KRITIS!':''}${got<d?' · 🛡️ ditahan anak buah':''}`;
   if(w&&w.stun&&Math.random()<w.stun&&B.hp>0){B.stun=true;t+=` · ${m.name} pusing! 💫`}blog(t)})}
 else if(k==='sp'){addEn(-12);const d=roll(atkV()*(mg?2.1:1.6)*pBoost()),al=minsAlive(),area=al.length?Math.round(d*0.75):d;B.aim=null;
  const hitAll=()=>{al.forEach(o=>{if(!o.dead)dmgMin(o,Math.round(d*0.8),false,mg?0xffd23f:0x7dd3fc)})};
  if(mg)pCast(()=>{const from=handPos(),to=monPos(0.6);SFX.magic();al.forEach(o=>starFX(from,minPos(o),0.45));starFX(from,to,0.45,()=>{const got=dmgMon(area,false,0xffd23f,1.3);hitAll();SFX2.boom();blog(`✨ <b>Sihir Bintang</b> menyapu semua musuh: boss <b>-${got}</b>${al.length?' · anak buah -'+Math.round(d*0.8):''}`)})});
  else pSpray(()=>{const from=handPos(),to=monPos(0.6);SFX2.spray();waterFX(from,to,0.5);al.forEach(o=>waterFX(from,minPos(o),0.5));setTimeout0(0.42,()=>{splashFX(to);al.forEach(o=>splashFX(minPos(o)));const got=dmgMon(area,false,0x7dd3fc,1.1);hitAll();blog(`💦 <b>Semprot Air</b> membersihkan semua musuh: boss <b>-${got}</b>${al.length?' · anak buah -'+Math.round(d*0.8):''}`)})})}
 else if(k==='pot'){const kr=enMax()-RS.en,ada=['kecil','besar','super'].filter(q=>RS.pot[q]),pk=ada.find(q=>POT[q].en>=kr*0.7)||ada[ada.length-1],P=POT[pk];RS.pot[pk]--;PA={k:'drink',t:0};SFX2.drink();
  setTimeout0(0.55,()=>{addEn(P.en);healFX(pl.position);SFX.magic();floatTxt('+'+P.en+' ⚡','#4ade80');blog(`${P.ic} <b>${P.n}</b>: energi +${P.en}`);rsave();bUI()});at(1.2,afterPlayer);return}
 at(k==='sp'?1.35:1.05,afterPlayer)}
function afterPlayer(){if(!B)return;B.aim=null;if(B.hp<=0)return fWin();if(petCanHelp()){petStrike(()=>{if(!B)return;if(B.hp<=0)return fWin();bantuPukul(monTurn)});return}bantuPukul(monTurn)}
function pBoost(){const n=partyN();return(n>1?1+0.1*(n-1):1)*(B&&B.kuat>0?1.25:1)}
function handPos(){const o=bodyPts();return o.handR.clone().addScaledVector(o.fwd,0.3)}
function monPos(y=0.6){const g=B.m.g.position,h=B.m.g.userData.h||1.5;return new THREE.Vector3(g.x,Math.min(h*0.5,y+h*0.25),g.z)}
function dmgMon(d,crit,col,s=1,pierce=false){const m=B.m;d=Math.max(1,Math.round(d*jarakLv(m)));if(!pierce&&minsAlive().length){d=Math.max(1,Math.round(d*0.5));const q0=monPos();floatTxt('🛡️','#c4b5fd',new THREE.Vector3(q0.x+1,q0.y-0.6,q0.z),1)}B.myD+=d;if(!m.d.train){syncHP();window.__mpSend&&window.__mpSend(true)}else B.hp-=d;const q=monPos();floatTxt((crit?'KRITIS -':'-')+d,crit?'#ffd23f':'#ffffff',new THREE.Vector3(q.x,q.y-1.6,q.z),crit?1.5:1.15);impactFX(q,col,(crit?1.5:1)*s);
 MA={k:'hit',t:0,kb:crit?1:0.7};flashMon(m,0.18);if(crit)HS=0.05;bUI();return d}
// gerak pemain: tebas
let PA=null,MA=null;
function pAttack(pow,onHit){PA={k:'atk',t:0,pow};FW.on=true;SFX2.swish();dustFX(pl.position.x,pl.position.z,4);
 setTimeout0(0.3,()=>{const o=bodyPts(),q=aimPos();slashFX(q.clone().addScaledVector(o.fwd,-0.5),o.fwd,pow>1?0xffd23f:0xe0f2fe,pow>1?1.3:1,B?B.side:1);onHit()});setTimeout0(0.75,()=>{FW.on=false})}
function pCast(onFire){PA={k:'cast',t:0};FW.on=true;SFX2.charge();const p=pl.position;const r=glowS(0xffd23f,0.3,1);fx(r,0.4,(o,k)=>{const h=handPos();o.position.copy(h);o.scale.setScalar(0.3+k*1.2);o.material.opacity=1-k*0.3});setTimeout0(0.32,onFire);setTimeout0(0.9,()=>{FW.on=false})}
function pSpray(onFire){PA={k:'spray',t:0};FW.on=false;setTimeout0(0.18,onFire)}

/* ---------- Jurus Pintar (kuis) ---------- */
let QT=0,QON=false,QO=null;
function openQuiz(){B.busy=true;bUI();const[q,o]=QZ[(Math.random()*QZ.length)|0],ord=[0,1,2];for(let i=2;i>0;i--){const j=(Math.random()*(i+1))|0;[ord[i],ord[j]]=[ord[j],ord[i]]}
 $('bQq').textContent=q;const A=$('bQa');A.innerHTML='';ord.forEach(j=>{const b=document.createElement('button');b.type='button';b.textContent=o[j];b.addEventListener('click',e=>{e.stopPropagation();answer(j,o,b)});A.appendChild(b)});
 $('bQ').classList.add('on');QT=B.qt=15;$('bQ').querySelector('h3').textContent='💡 JURUS PINTAR · jawab untuk serangan 2×';QON=true;QO=o;PA={k:'think',t:0}}
function answer(j,o,btn){if(!QON||!B)return;QON=false;const btns=[...$('bQa').children];btns.forEach(b=>{b.disabled=true;if(b.textContent===o[0])b.classList.add('ok')});if(btn&&j!==0)btn.classList.add('no');
 if(B.D)return duelJawab(j,o);
 const w=eqOf('w'),mg=w&&w.magic;setTimeout0(0.55,()=>{$('bQ').classList.remove('on');if(!B)return;
  if(j===0){const d=roll(atkV()*(mg?3.2:2.1)*pBoost());RS.quizOk++;daily('quiz');achCheck();banner('💡 JURUS PINTAR!','b');SFX.benar();PA={k:'power',t:0};FW.on=true;
   const q=monPos();setTimeout0(0.35,()=>{SFX.petir();pillarFX(B.m.g.position.x,B.m.g.position.z,mg?0xc084fc:0xffd23f);boltFX(q.clone().add(new THREE.Vector3(0,9,0)),q);boltFX(q.clone().add(new THREE.Vector3(0.6,9,0.3)),q)});
   setTimeout0(0.6,()=>{dmgMon(d,true,0xffe066,1.7,true);SFX2.boom();blog(`✅ Benar! <b>Jurus Pintar</b>${mg?' + Tongkat Sihir':''}: <b>-${d}</b>`)});setTimeout0(1.1,()=>{FW.on=false});at(1.75,afterPlayer)}
  else{SFX.fail();banner(j<0?'⏰ WAKTU HABIS':'❌ KURANG TEPAT','r');blog(`Jawaban yang benar: <b>${o[0]}</b>. Ayo coba lagi nanti!`);PA={k:'sad',t:0};at(1.2,afterPlayer)}})}

/* ---------- giliran monster ---------- */
function monTurn(){if(!B||B.over)return;if(dotTick())return;const m=B.m,d=m.d,n=m.name;B.turn='m';B.busy=true;bUI();
 if(d.train){blog(`${n} ${d.say[0]}. (tidak menyerang)`);MA={k:'wobble',t:0};at(0.9,pTurn);return}
 if(B.stun){B.stun=false;blog(`${n} masih pusing 💫 dan tidak bisa menyerang!`);at(1.0,pTurn);return}
 const act=d.say[(Math.random()*d.say.length)|0];MA={k:'atk',t:0};if(d.boss)SFX2.roar();
 at(0.36,()=>{if(B&&!B.over)serangFX(monPos(),pl.position.clone().setY(1.2),0.26,d.boss?0xc084fc:0xa3e635,d.boss?1.5:1)});
 at(0.62,()=>{if(!B)return;const o=bodyPts();
  if(Math.random()<blokV()){SFX.block();floatTxt('TANGKIS!','#93c5fd');shieldFX(pl.position.clone().setY(1.1),o.fwd);PA={k:'block',t:0};blog(`${n} ${act}, tapi <b>ditangkis perisai</b>! 🛡️`)}
  else if(Math.random()<hindarV()+(B.gesit>0?0.3:0)){floatTxt('MELESET','#e5e7eb');PA={k:'dodge',t:0};blog(`${n} ${act}… tapi meleset! 😝`)}
  else{const dm=sakit(d.atk,1+0.35*(partyN()-1));addEn(-dm);SFX.hurt();SFX2.thud();floatTxt('-'+dm+' ⚡','#fca5a5');hurtT=0.45;PA={k:'hurt',t:0};
   impactFX(pl.position.clone().setY(1.2),0xf87171,d.boss?1.4:1);if(d.boss)shockFX(pl.position.x,pl.position.z,0xa855f7,1.2);blog(`${n} ${act}: energi kamu <b>-${dm}</b>`)}bUI()});
 B.bt++;if(B.bt===MARAH&&!d.train){banner('😡 '+(d.boss?'BOSS':'MONSTER')+' MENGAMUK!','r');blog(`😡 ${n} mengamuk! Serangannya makin kuat tiap giliran, cepat selesaikan!`)}let tt=1.35;
 minsAlive().forEach((o,i)=>{const t0=tt+i*0.55;at(t0,()=>{if(!B||o.dead)return;o.a={k:'atk',t:0}});at(t0+0.12,()=>{if(B&&!o.dead&&!B.over)serangFX(minPos(o),pl.position.clone().setY(1.1),0.2,0xc084fc,0.7)});at(t0+0.32,()=>{if(!B||o.dead||B.over)return;
   if(Math.random()<hindarV()+0.02+(B.gesit>0?0.3:0)){floatTxt('MELESET','#e5e7eb');PA={k:'dodge',t:0};return}const dm=sakit(o.atk,1);addEn(-dm);SFX.hurt();floatTxt('-'+dm+' ⚡','#fca5a5');hurtT=0.3;PA={k:'hurt',t:0};impactFX(pl.position.clone().setY(1.1),0xf87171,0.7);blog(`${o.n} ikut menyerang: energi <b>-${dm}</b>`);bUI()})});
 tt+=minsAlive().length*0.55;
 if(d.summon&&B.bt%d.summon===0&&minsAlive().length<d.minN){at(tt+0.1,()=>{if(!B||B.over)return;const free=B.mins.findIndex(o=>o.dead);const i=free>=0?free:B.mins.length;const o=mkMin(m,i,true);if(free>=0){scene.remove(B.mins[free].g);B.mins[free]=o}else B.mins.push(o);MA={k:'roar',t:0};SFX2.roar();blog(`📣 ${n} memanggil anak buah baru!`);banner('📣 BALA BANTUAN!','r');bUI()});tt+=0.9}
 at(tt,()=>{if(!B)return;if(RS.en<=0)return fLose();pTurn()})}
function pTurn(){if(!B)return;if(B.hp<=0)return fWin();giliranBaru();B.turn='p';B.busy=false;bUI()}

/* ---------- menang / kalah ---------- */
function fWin(){if(!B||B.over)return;const m=B.m,d=m.d;B.over=true;B.busy=true;bUI();MA={k:'die',t:0};d.train?SFX.win():SFX.menang();
 setTimeout0(0.75,()=>{SFX.lenyap();const q=monPos();burst(q.x,q.y,q.z,30,0x86efac,5);burst(q.x,q.y,q.z,12,0xffffff,4);shockFX(q.x,q.z,0x86efac,1.3);if(!d.train)coinsFX(q,Math.min(10,3+Math.round(d.koin/4)));if(!d.train)m.g.visible=false;banner(d.boss?'🏆 KEMENANGAN!':'MENANG!');PA={k:'cheer',t:0}});
 B.mins.forEach(o=>{if(!o.dead){o.dead=true;o.a={k:'die',t:0}}});
 const b0=B;setTimeout0(1.7,()=>{if(B!==b0)return;let xp=d.xp,k=d.koin;const ex=[],pn=[...B.pt.values()].filter(o=>!o.npc&&o.d>0).length,sl=d.train?1:susutLv(d);if(d.boss&&!d.tier&&RS.st.boss>0){xp=Math.round(xp*0.5);k=Math.round(k*0.5)}
  if(d.tier){const key='b_'+m.t;if(RS.st[key]>0){xp=Math.round(xp*0.6);k=Math.round(k*0.6)}RS.st[key]=(RS.st[key]||0)+1;if(!d.ket){RS.pot.besar++;ex.push('⚗️ Ramuan Besar')}}
  if(pn&&!d.train){const b=Math.min(50,pn*25);xp=Math.round(xp*(1+b/100));RS.st.party=(RS.st.party||0)+1;ex.push(`🤝 Bonus party +${b}% XP`);tmMenang(ex)}
  if(sl<1){xp=Math.max(1,Math.round(xp*sl));k=Math.round(k*sl);ex.push('📉 Monster terlalu lemah untuk levelmu')}
  if(d.train){if(trainCD>0)xp=1;trainCD=60}
  if(!d.train){RS.st.mon++;daily('mon');if(Math.random()<(d.boss?1:0.15)){RS.pot.kecil++;ex.push('🧪 Ramuan Kecil')}}
  if(d.train)kisahEv('bunuh',m.t);else menangLagi(m,ex); // boneka tidak memberi hadiah monster, tapi tetap dihitung untuk misi latihan
  if(d.boss&&!d.tier){RS.st.boss++;if(!RS.cos.includes('jubah')){RS.cos.push('jubah');RS.cosOn.push('jubah');cosRefresh();ex.push('🦸 Jubah Pahlawan')}}
  m.dead=true;m.rs=d.ket?150:d.tier?240:d.boss?180:d.train?1.5:45;const ptn=[...B.pt.values()].map(o=>esc(o.n));
  $('bRes').innerHTML=`<h2>${d.boss?'🏆 Kemenangan Besar!':'🎉 Menang!'}</h2><p><b>${m.name}</b> berhasil dibersihkan!${ptn.length?`<br>👥 Bersama: <b>${ptn.join(', ')}</b>`:''}</p><div class="rw"><span>✨ +${xp} XP</span>${k?`<span>🪙 +${k} koin</span>`:''}${ex.map(x=>`<span>${x}</span>`).join('')}</div><div class="tip">💡 ${d.tip}</div><button type="button" id="bOk">Lanjut</button>`;
  $('bRes').classList.add('on');$('bOk').addEventListener('click',e=>{e.stopPropagation();fEnd()});$('bOk').focus();
  gainXP(xp);if(k)addKoin(k);rsave(true);storyCheck();achCheck()})}
function fLose(){const m=B.m;B.over=true;B.busy=true;bUI();PA={k:'faint',t:0};banner('KELELAHAN…','r');SFX.kalah();MA={k:'laugh',t:0};
 const b0=B;setTimeout0(1.4,()=>{if(B!==b0)return;RS.en=15;rsave(true);$('bRes').innerHTML=`<h2>😵 Kamu kelelahan</h2><p><b>${m.name}</b> kabur sambil tertawa. Jangan menyerah!</p><p>Isi energi dengan jajan, ramuan, atau istirahat gratis di <b>Wisma Bintang</b>, lalu coba lagi.</p>${m.d.boss?`<p><small>👥 Musuh ini dibuat untuk <b>${m.d.party} ksatria</b>. Tekan 📣 Panggil teman, atau ajak Ksatria Bantuan sebelum bertarung.</small></p>`:''}${RS.lv<m.d.lv?`<p><small>Tips: monster ini level ${m.d.lv}. Naikkan levelmu atau beli perlengkapan yang lebih kuat.</small></p>`:''}<button type="button" id="bOk">Oke</button>`;
  $('bRes').classList.add('on');$('bOk').addEventListener('click',e=>{e.stopPropagation();m.wait=3;fEnd()})})}

/* ---------- monster kena pukul: warna hangat sesaat, paling sering dua kali per detik ---------- */
function flashMon(m,s){if(!m)return;if(s>0){if(Math.abs(FT_-(m.fj??-9))<0.5)return;m.fj=FT_}m.g.traverse(o=>{if(!o.isMesh||!o.material||!o.material.emissive)return;const u=o.material.userData;if(u.em0===undefined)u.em0=o.material.emissive.getHex();o.material.emissive.setHex(s>0?0x6b4a2c:u.em0)});m.fl=s}

/* ---------- animasi monster saat bertarung (dipanggil tiap frame) ---------- */
function fightMon(m,dt,t){const g=m.g,b=g.userData.body;m.lb.visible=false;if(!MA)return;const d=HS>0?dt*0.05:dt;MA.t+=d;const k=MA.t;
 if(m.fl>0){m.fl-=dt;if(m.fl<=0)flashMon(m,0)}
 const fx_=pl.position.x-m.bx,fz_=pl.position.z-m.bz,fl=Math.hypot(fx_,fz_)||1,ux=fx_/fl,uz=fz_/fl;let off=0,sy=1,sxz=1,yy=0;
 if(MA.k==='roar'){const e=Math.sin(Math.min(1,k/0.7)*Math.PI);sy=1+e*0.1;sxz=1+e*0.05}
 else if(MA.k==='hit'){const u=Math.min(1,k/0.5),e=Math.sin(u*Math.PI);off=-e*0.2*MA.kb;sy=1-e*0.05;sxz=1+e*0.03;if(u>=1)MA.k='idle'}
 else if(MA.k==='atk'){const maju=Math.max(0,Math.min(LANGKAH*(m.d.tier?1.3:1),fl-(m.d.tier?3.2:1.1)));// condong ke belakang, melangkah pendek, lalu kembali pelan
  if(k<0.34){const u=ease(k/0.34);off=-u*0.15;sy=1-u*0.08;sxz=1+u*0.05}else if(k<0.62){const u=ease((k-0.34)/0.28);off=-0.15+u*(maju+0.15);sy=0.92+u*0.12;sxz=1.05-u*0.05;if(!MA.ds){MA.ds=1;dustFX(m.bx,m.bz,3)}}else if(k<1.3){const u=ease((k-0.62)/0.68);off=maju*(1-u);sy=1.04-u*0.04}else MA.k='idle'}
 else if(MA.k==='wobble'){g.rotation.z=Math.sin(k*8)*0.1*Math.max(0,1-k)}
 else if(MA.k==='laugh'){sy=1+Math.abs(Math.sin(k*5))*0.06;yy=Math.abs(Math.sin(k*5))*0.08}
 else if(MA.k==='die'){const u=Math.min(1,k/0.75);g.rotation.y+=dt*2.5*u;sy=sxz=Math.max(0.01,1-u*u);yy=u*1.4}
 if(MA.k!=='die'&&MA.k!=='wobble'&&!m.static){let dd=Math.atan2(fx_,fz_)-g.rotation.y;dd=Math.atan2(Math.sin(dd),Math.cos(dd));g.rotation.y+=dd*Math.min(1,dt*10)}
 if(m.static){off*=0.25;yy=0}
 if(MA.k!=='die'){const H=luwes(B.hm||(B.hm={}),{off,yy,sy,sxz},['off','yy','sy','sxz'],dt,14);off=H.off;yy=H.yy;sy=H.sy;sxz=H.sxz}
 g.position.x=m.bx+ux*off;g.position.z=m.bz+uz*off;g.position.y=yy;
 if(b){const base=b.scale;if(!m.g.userData.float){b.scale.set(base.x*sxz,base.y*sy,base.z*sxz)}else{b.scale.set(sxz,sy,sxz)}}
 stunFX(!!(B&&B.stun),m)}

/* ---------- pose pemain (dipanggil tiap frame, setelah animasi bawaan) ---------- */
const _qa=new THREE.Quaternion(),_qp=new THREE.Quaternion(),_qr=new THREE.Quaternion();
// Animasi bawaan hanya menulis ulang tulang yang nilainya berubah. Karena itu tiap tulang yang
// diputar di sini dikembalikan dulu di awal frame berikutnya; kalau tidak, putarannya menumpuk
// (kaki penunggang pet dulu berputar seperti baling-baling).
const TLG=new Map();rpgLepas=()=>{TLG.forEach((q,b)=>b.quaternion.copy(q));TLG.clear()};
function boneRot(bn,axis,ang){if(!bn||!ang)return;if(!TLG.has(bn))TLG.set(bn,bn.quaternion.clone());bn.parent.getWorldQuaternion(_qp);_qr.setFromAxisAngle(axis,ang);_qa.copy(_qp).invert().multiply(_qr).multiply(_qp);bn.quaternion.premultiply(_qa);bn.updateMatrixWorld(true)}
const ease=u=>u<0?0:u>1?1:u*u*(3-2*u);
// P = {k: nama gerak, t: detik}; hasilnya dipakai pemain sendiri dan lawan duel (hw_duel.js)
function poseHitung(PA,d){PA.t+=d;const k=PA.t;
 let lunge=0,twist=0,arm=0,lean=0,hop=0,armL=0;
 if(PA.k==='atk'){// ancang-ancang 0-0.22, tebas 0.22-0.34, tahan, kembali 0.5-0.8
  if(k<0.22){const u=ease(k/0.22);arm=-2.7*u;twist=0.5*u;lean=-0.08*u}else if(k<0.34){const u=ease((k-0.22)/0.12);arm=-2.7+2.0*u;twist=0.5-0.95*u;lunge=0.45*u;lean=0.18*u}
  else if(k<0.5){arm=-0.7;twist=-0.45;lunge=0.45;lean=0.18}else if(k<0.8){const u=ease((k-0.5)/0.3);arm=-0.7*(1-u);twist=-0.45*(1-u);lunge=0.45*(1-u);lean=0.18*(1-u)}else PA.k='ready'}
 else if(PA.k==='cast'){if(k<0.32)arm=-2.9*ease(k/0.32);else if(k<0.6)arm=-2.9+1.5*ease((k-0.32)/0.28);else arm=-1.4*(1-ease((k-0.6)/0.35));hop=Math.sin(Math.min(1,k/0.5)*Math.PI)*0.25;lean=k>0.32&&k<0.7?0.12:0;if(k>1)PA.k='ready'}
 else if(PA.k==='spray'){const u=k<0.15?ease(k/0.15):k<0.75?1:1-ease((k-0.75)/0.25);arm=-1.55*u;armL=-1.45*u;lean=0.1*u;lunge=0.15*u;if(k>1)PA.k='ready'}
 else if(PA.k==='drink'){const u=k<0.25?ease(k/0.25):k<0.8?1:1-ease((k-0.8)/0.25);arm=-2.2*u;lean=-0.25*u;if(k>1.1)PA.k='ready'}
 else if(PA.k==='think'){arm=-2.4+Math.sin(k*3)*0.08;lean=-0.05;twist=Math.sin(k*1.5)*0.06}
 else if(PA.k==='power'){if(k<0.3){const u=ease(k/0.3);arm=-3.0*u;hop=u*0.35}else if(k<0.5){const u=ease((k-0.3)/0.2);arm=-3.0+2.4*u;hop=0.35*(1-u);lunge=0.45*u;lean=0.22*u;twist=-0.4*u}else if(k<1.0){const u=ease((k-0.5)/0.5);arm=-0.6*(1-u);lunge=0.45*(1-u);lean=0.22*(1-u);twist=-0.4*(1-u)}else PA.k='ready'}
 else if(PA.k==='hurt'){const u=Math.min(1,k/0.45);lunge=-Math.sin(u*Math.PI)*0.15;lean=-Math.sin(u*Math.PI)*0.16;if(u>=1)PA.k='ready'}
 else if(PA.k==='block'){const u=Math.min(1,k/0.5);armL=-1.5*Math.sin(u*Math.PI);lunge=-Math.sin(u*Math.PI)*0.1;if(u>=1)PA.k='ready'}
 else if(PA.k==='dodge'){const u=Math.min(1,k/0.5);hop=Math.sin(u*Math.PI)*0.25;lunge=-Math.sin(u*Math.PI)*0.25;if(u>=1)PA.k='ready'}
 else if(PA.k==='sad'){lean=Math.min(1,k/0.3)*0.2*(k<1?1:Math.max(0,2-k));if(k>2)PA.k='ready'}
 else if(PA.k==='cheer'){arm=-2.9;armL=-2.9;hop=Math.abs(Math.sin(k*4.5))*0.2}
 else if(PA.k==='faint'){lean=-Math.min(1,k/0.6)*0.55;lunge=-Math.min(1,k/0.6)*0.3}
 else if(PA.k==='ready'){arm=-0.35;armL=-0.25;lean=0.04+Math.sin(k*3)*0.015}
 return{lunge,twist,arm,lean,hop,armL}}
// badan dihaluskan (lengan tidak, supaya tebasan tetap tegas); putaran penuh tidak diputar balik
function poseHalus(S,P,dt){if(S.twist!==undefined){const d=P.twist-S.twist;if(Math.abs(d)>Math.PI)S.twist+=Math.sign(d)*Math.PI*2}return Object.assign({},P,luwes(S,P,['lunge','twist','lean','hop'],dt))}
function poseLengan(bd,{arm,armL}){const L=bd.userData.limbs||[];if(L[2])L[2].rotation.x=arm;if(L[3])L[3].rotation.x=armL;if(L[2]&&arm<-0.2)L[2].rotation.z=0;
 const P=bd.userData.pingo;if(P){P.fl[0].rotation.z=-0.12+arm*0.7;P.fl[1].rotation.z=0.12-armL*0.7}}
function poseTick(dt){if(!B||!PA)return;const P=poseHalus(B.hp_||(B.hp_={}),poseHitung(PA,HS>0?dt*0.08:dt),dt),{lunge,twist,arm,lean,hop,armL}=P,yaw0=B.face;
 const p=pl.position,fx_=Math.sin(yaw0),fz_=Math.cos(yaw0);p.x=B.px+fx_*lunge;p.z=B.pz+fz_*lunge;pl.rotation.y=yaw0+twist;
 const G=AD&&AD.m.visible?AD.m:bd;G.rotation.x=lean;G.position.y=(AD&&AD.m.visible?0:0)+hop;
 if(AD&&AD.m.visible){pl.updateMatrixWorld(true);const right=new THREE.Vector3(Math.cos(pl.rotation.y),0,-Math.sin(pl.rotation.y)),fwd=new THREE.Vector3(fx_,0,fz_);
  const bn=n=>AD.m.getObjectByName(n);if(!PA.bn)PA.bn={ur:bn('upperarm_r'),lr:bn('lowerarm_r'),ul:bn('upperarm_l'),sp:bn('spine_02')};
  boneRot(PA.bn.ur,right,arm);boneRot(PA.bn.lr,right,arm*0.12);boneRot(PA.bn.ul,right,armL)}
 else poseLengan(bd,P)}

/* ---------- kamera tempur ---------- */
const camB={init:false,p:new THREE.Vector3(),l:new THREE.Vector3()};
// tempat kamera dipilih sekali di awal: kalau tembok atau tribun menghalangi, kamera dinaikkan, bukan digoyang tiap frame
function camBebas(m,look,want){const d0=camD;camT=-1e9;camHit(pl.position);camD=d0;// daftar penghalang di sekitar sini diperbarui dulu
 const T=[look,new THREE.Vector3(B.px,1.3,B.pz),new THREE.Vector3(m.bx,1.3,m.bz)],v=new THREE.Vector3(),milik=o=>{for(;o;o=o.parent)if(o===m.g)return true;return false};
 const halang=q=>{let n=99;for(const a of T){v.copy(q).sub(a);const l=v.length();camRC.set(a,v.normalize());camRC.far=l+0.4;const h=camRC.intersectObjects(camL,false).find(x=>x.distance>0.8&&!milik(x.object));if(h)n=Math.min(n,h.distance/l)}return n};
 const d=want.clone().sub(look),r=d.length(),el=Math.asin(d.y/r),az=Math.atan2(d.x,d.z);let best=want,bn=halang(want);
 for(const e of[0.18,0.36,0.54,0.72]){if(bn>1)break;const u=Math.min(1.25,el+e),q=new THREE.Vector3(Math.sin(az)*Math.cos(u),Math.sin(u),Math.cos(az)*Math.cos(u)).multiplyScalar(r).add(look),k=halang(q);if(k>bn){bn=k;best=q}}
 if(bn<1)best=look.clone().addScaledVector(best.clone().sub(look),Math.max(0.3,bn*0.9));return best}
function camTempat(m){const mp=new THREE.Vector3(m.bx,0,m.bz),mid=new THREE.Vector3((B.px+mp.x)/2,0,(B.pz+mp.z)/2);
 const dir=new THREE.Vector3(mp.x-B.px,0,mp.z-B.pz),sep=dir.length()||1;dir.normalize();const side=new THREE.Vector3(dir.z,0,-dir.x).multiplyScalar(B.side);
 const hf=2*Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect),need=(sep+3.2+(m.d.boss?3:0)+(m.d.tier?4:0)+(B.mins.length?5:0))/2/Math.tan(hf/2),dist=B.D?Math.max(4.6,need*(cam.aspect<1?1.15:0.8)):Math.max(5.4,need*0.92);
 const want=mid.clone().addScaledVector(side,dist*0.86).addScaledVector(dir,-dist*0.42);want.y=2.4+dist*0.28+(m.d.boss?1.4:0)+(m.d.tier?1.6:0);
 if(m.lair){const L=m.lair,ex=want.x-L.x,ez=want.z-L.z,ed=Math.hypot(ex,ez),R0=8.6;if(ed>R0){want.x=L.x+ex/ed*R0;want.z=L.z+ez/ed*R0;want.y+=(ed-R0)*0.55}}
 const look=mid.clone();look.y=(m.d.tier?2.6:m.d.boss?1.9:1.05)+(cam.aspect<1?0.4:0);return{want:camBebas(m,look,want),look}}
function camTick(dt){if(!B)return;const m=B.m,pp=pl.position,kunci=[cam.aspect,B.px,B.pz,m.bx,m.bz,B.mins.length>0].join();
 if(B.kk!==kunci){B.kk=kunci;B.kam=camTempat(m)}const{want,look}=B.kam;
 if(!camB.init){camB.p.copy(cam.position);camB.l.copy(pp).setY(pp.y+1.6);camB.t=0;camB.init=true;if(camB.p.distanceTo(want)>25){camB.p.copy(want);camB.l.copy(look)}}// pindah jauh (duel): langsung di tempat, tidak menyapu peta
 // berangkat pelan, lalu diam di tempat sampai pertarungan selesai
 camB.t+=dt;const a=1-Math.exp(-dt*4*ease(camB.t/0.6));camB.p.lerp(want,a);camB.l.lerp(look,a);cam.position.copy(camB.p);
 cam.lookAt(camB.l);
 // kamera biasa lanjut mulus dari sini setelah tarung
 yaw=Math.atan2(cam.position.x-B.px,cam.position.z-B.pz)}
// sesudah tarung: titik pandang kembali ke pemain sedikit demi sedikit
function camLepas(){const p=pl.position;GSR.x=camB.l.x-p.x;GSR.y=camB.l.y-p.y-1.6;GSR.z=camB.l.z-p.z;GSR.v=1.5;if(Math.hypot(GSR.x,GSR.z)>9)GSR.x=GSR.y=GSR.z=0}

/* ---------- detak utama tempur ---------- */
let ptT=0;
function fightTick(dt,t){fxUpdate(dt);t0Update(HS>0?dt*0.1:dt);if(HS>0)HS-=dt;lairTick(dt,t);huntTick();if(!B){if(GSR.x||GSR.z){const a=Math.exp(-dt*2.5);['x','y','z'].forEach(k=>{GSR[k]=Math.abs(GSR[k])<0.004?0:GSR[k]*a})}if(STUNG)stunFX(false);return}FT_+=dt;fqRun();minTick(dt);
 ptT-=dt;if(ptT<=0){ptT=0.25;partyTick()}if(B&&!B.D&&!B.m.d.train&&B.hp<=0&&!B.busy&&!B.over&&B.turn==='p')fWin();if(!B)return;
 if(QON){QT-=dt;$('bQt').style.width=Math.max(0,QT/B.qt*100)+'%';if(QT<=0)answer(-1,QO,null)}
 poseTick(dt);camTick(dt)}
function rpgBusyF(){return !!B}
