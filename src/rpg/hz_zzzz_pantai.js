/* =====================================================================
   PANTAI PILAR MAS v2.55 — warga, renang di laut, suara ombak, langit, dan peta kecil.
   Bentuk pantainya di src/pantai.js (PNTI, ptGaris, ptH, ptOmbak).
   ===================================================================== */
const diPt=p=>p.x<PNTI.x1-.3&&p.x>-1300&&p.z>PNTI.z0-40&&p.z<PNTI.z1+40;
const _ptA=new THREE.Vector3(),ptJam=()=>PNTI.u.t.value;

/* ---------- tanah landai, air, dan batas renang ---------- */
{const f=groundAt;groundAt=function(x,z,y){const h=f(x,z,y);return h>0||x>PNTI.x1||z<PNTI.z0-60||z>PNTI.z1+60||x<-1300?h:ptDerma(x,z)??ptH(x,z)}}
const diLaut=(x,z)=>x<-500&&x>-1300&&z>PNTI.z0&&z<PNTI.z1&&x<ptGaris(z)-PNTI.renang&&ptDerma(x,z)===null&&!plnDi(x,z);
{const f=inPool;inPool=(x,z)=>x<PNTI.x1?diLaut(x,z):f(x,z)}
window.__laut=p=>diLaut(p.x,p.z)?PNTI.SL-.18+ptOmbak(p.x,p.z,ptJam())*.85:0;// tinggi air dibanding kolam renang
{const f=heliIn;heliIn=(x,z)=>f(x,z)||x>PNTI.xb&&x<PNTI.x1+20&&z>PNTI.z0&&z<PNTI.z1}
// helikopter tidak bisa hinggap di air
{const f=heliBlocked;heliBlocked=(x,z,y,h)=>f(x,z,y,h)||y<PNTI.SL+3&&diLaut(x,z)}

/* ---------- warga ---------- */
Object.assign(NPCAT,{samudra:[PNTI.menara[0]+8,PNTI.menara[1]+2],eneng:[PNTI.warung[0]-.3,PNTI.warung[1]-1.5]});
const PTMK=[{n:'Es Kelapa Muda',h:10,k:'cup',c:0xeaf7e0},{n:'Jagung Bakar',h:12,k:'bowl',c:0xf8f4ea,top:0xf5b921},{n:'Rujak Buah',h:12,k:'bowl',c:0xf8f4ea,top:0xe8743a},{n:'Ikan Bakar Pantai',h:20,k:'bowl',c:0xf8f4ea,top:0x8a4b22}];
const ptWarung=()=>say('Bi Eneng · Warung Kelapa Muda',`Haus habis berenang? Koinmu <b>🪙${KOIN.ada()}</b>.`,PTMK.map(it=>({t:`${it.n} · ${hargaJ(it)}`,f:()=>jajan(it,'Bi Eneng · Warung Kelapa Muda',', segarnya! 🥥',ptWarung)})).concat([{t:'Lihat dulu',p:1}]));
kNpc('eneng','Bi Eneng','Warung Kelapa Muda',{shirt:0xf472b6,pants:0x7c2d12,hair:0x1c1410},{},ptWarung);
kNpc('samudra','Kang Samudra','Penjaga pantai',{shirt:0xdc2626,pants:0xfacc15,hair:0x1c1410,sleeve:0xdc2626},{},()=>say('Kang Samudra · Penjaga pantai','Selamat datang di <b>Pantai Pilar Mas</b>! 🏖️ Panjangnya lebih dari 600 meter.<br>Di laut sungguhan, berenanglah <b>bersama orang dewasa</b> dan jangan melewati <b>garis pelampung</b>. Kalau langit gelap atau ombak tinggi, segera naik ke pasir.',[{t:'Siap, Kang! 🌊',p:1},{t:'🚢 Apa yang di utara itu?',f:()=>say('Kang Samudra · Penjaga pantai','Itu <b>Pelabuhan Nusantara</b>! Lautnya dalam, jadi kapal induk bisa bersandar. Ikuti jalan di tepi pasir ke utara sampai gerbangnya, lalu naik lewat jembatan. Yang boleh naik ke kapal hanya pemegang <b>Kartu Awak</b>.',[{t:'Aku ke sana! ⚓',p:1}])}]));
KN.samudra.g.position.y=ptH(KN.samudra.g.position.x,KN.samudra.g.position.z);

/* ---------- zona, batu teleport ---------- */
// didahulukan dari lingkaran Pangkalan Antariksa yang melebar sampai ke pasir
{const L=[],z=(n,s,x,y,r)=>L.push([n,s,...P2(x,y),r/S]);z('Gerbang Pantai','Pantai Pilar Mas',-436,PNTI.jz,17);z('Warung Kelapa Muda','Jajan segar di tepi pantai',...PNTI.warung,13);z('Pos Penjaga Pantai','Kang Samudra',...PNTI.menara,13);z('Pelabuhan Nusantara','Tempat kapal induk bersandar',-530,-190,142);for(let i=0;i<12;i++)z('Pantai Pilar Mas','Pasir luas di tepi laut',-560,-310+i*54,125);ZONES.unshift(...L)}
{const T={id:'pantai',n:'Pantai Pilar Mas',ic:'🏖️',at:[-450,PNTI.jz-9]};TP.push(T);buatTP([T])}

/* ---------- suara ombak: dibuat dari derau, tanpa berkas ---------- */
const OMB={g:null,v:0};
function ombakSuara(v){if(!AC||AC.state!=='running'||!OMB.g&&v<.01)return;
 if(!OMB.g){const n=AC.sampleRate*4|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=.97*l+.03*(Math.random()*2-1);d[i]=l*6}for(let i=0,m=AC.sampleRate/4|0;i<m;i++){const k=i/m;d[i]=d[i]*k+d[n-m+i]*(1-k)}
  OMB.g=AC.createGain();OMB.g.gain.value=0;OMB.g.connect(G_.sua);
  // dua lapis: gemuruh jauh yang tetap, dan debur yang naik turun
  [[420,.5,0],[1500,.34,.151],[2600,.2,.113]].forEach(([fr,k,lf])=>{const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;s.loop=true;s.loopEnd=(n-(AC.sampleRate/4|0))/AC.sampleRate;s.playbackRate.value=1+lf;q.type='lowpass';q.frequency.value=fr;g.gain.value=k;s.connect(q);q.connect(g);g.connect(OMB.g);s.start(0,Math.random()*2);if(lf){const o=AC.createOscillator(),a=AC.createGain();o.frequency.value=lf;a.gain.value=k*.85;o.connect(a);a.connect(g.gain);o.start()}})}
 if(Math.abs(v-OMB.v)>.01||!v&&OMB.v){OMB.v=v;ke(OMB.g.gain,v,.8)}}
{const f=suasana;suasana=function(n,v,r){const p=pl.position;if(n==='s-siang'){const d=p.z<PNTI.z0-150||p.z>PNTI.z1+150?400:p.x-ptGaris(p.z);ombakSuara(started&&!B&&p.z>-1000?Math.max(0,1-Math.max(0,d-12)/150)*(FLY||DRIVE?.45:1):0)}
 f(n,n==='s-siang'&&diPt(p)?v*.45:v,r)}}
{const f=pilihMusik;pilihMusik=p=>{const n=f(p);return n==='siang'&&diPt(p)?'kolam':n}}

/* ---------- detak ---------- */
const PTC=Array.from({length:14},(_,i)=>({x:-560+Math.sin(i*2.1)*50,z:-240+i*38,r:14+(i%5)*7,y:9+(i*5%7)*2.6,v:(i%2?1:-1)*(.16+(i%4)*.04),f:i*1.7})),_po=new THREE.Object3D();
let ptV=0,ptAda=true;
function ptTick(dt,t){const p=pl.position,A=PNTI,u=A.u;u.t.value=t/1000;const jr=Math.hypot(Math.max(0,p.x-A.x1,-1300-p.x),Math.max(0,A.z0-p.z,p.z-A.z1));
 if((ptV-=dt)<=0){ptV=.35;{const K=window.__diKapal;ptAda=K||p.z>-900&&jr<(GFX.r?345:760);A.G.visible=ptAda&&(!K||jr<(GFX.r?345:1500))}if(ptAda){const f=GFX.r?.55:GFX.g?1.3:.9;A.area.forEach(a=>a.g.visible=Math.hypot(a.x-p.x,a.z-p.z)<a.d*f);A.banyak.forEach(([m,n])=>m.count=GFX.r?0:n);A.awan.visible=A.camar.visible=!GFX.r&&jr<260;A.semburat.visible=jr<330;A.pelampung.visible=jr<150;A.laut.visible=true}}
 if(!ptAda||RK.or)return;
 // langit dan matahari ikut mundur saat pemain jauh di tengah laut, supaya kaki langit tidak pernah tersusul
 {const m=Math.min(0,p.x+620);A.semburat.position.x=-520+m;A.surya.position.x=-1700+m;A.awan.position.x=-560+m*.8}
 const du=Math.max(0,1-Math.abs(dayF-.5)*2.4);u.siang.value=dayF;u.senja.value=du;
 A.semburat.material.color.setHex(0xffffff).multiplyScalar(.10+.9*dayF).lerp(_kc.setHex(0xff9a56),du*.85);A.semburat.material.opacity=.5+.4*du;
 if(A.awan.visible)A.awan.material=AWANA.material;
 A.surya.visible=du>.05&&jr<330;A.surya.material.opacity=Math.min(1,du*1.3);A.surya.position.y=20+Math.max(0,dayF-.1)*150;
 const ml=Math.max(0,1-dayF*1.8);A.sorot.visible=ml>.05;A.sorot.material.opacity=ml*.32;A.sorot.rotation.y=t/2600;A.lampu.forEach(([m,k])=>{m.visible=ml>.05;m.material.opacity=ml*k});
 if(jr>150)return;
 if(A.pelampung.visible){A.pelampungP.forEach(([x,z],i)=>{_po.position.set(x,A.SL+.1+ptOmbak(x,z,u.t.value),z);_po.rotation.set(0,0,0);_po.scale.setScalar(1);_po.updateMatrix();A.pelampung.setMatrixAt(i,_po.matrix)});A.pelampung.instanceMatrix.needsUpdate=true}
 A.apung.forEach(({g,x,z},i)=>{g.position.y=A.SL-.28+ptOmbak(x,z,u.t.value)*1.5;g.rotation.z=.05*Math.sin(t/1100+i);g.rotation.x=.04*Math.sin(t/1500+i*2)});
 A.bendera.rotation.y=2.6+Math.sin(t/900)*.25;A.bendera.scale.x=.94+.06*Math.sin(t/240);
 if(A.camar.visible){PTC.forEach((c,i)=>{const a=t/1000*c.v+c.f,k=c.v>0?1:-1;_po.position.set(c.x+Math.cos(a)*c.r*1.5,c.y+Math.sin(t/2300+i)*1.6,c.z-Math.sin(a)*c.r);_po.rotation.set(0,Math.atan2(-Math.sin(a)*1.5*k,-Math.cos(a)*k),-.3*k,'YXZ');_po.scale.setScalar(1.15);_po.updateMatrix();A.camar.setMatrixAt(i,_po.matrix)});A.camar.instanceMatrix.needsUpdate=true}
 if(started&&playing&&!RS.v255){RS.v255=1;rsave();if(RS.intro&&RS.lv>1&&!diPt(p))POPS.push(()=>say('🏖️ BARU! Pantai Pilar Mas','Ada pantai luas di sebelah barat <b>Pangkalan Antariksa</b>! Dari pangkalan, ikuti jalan aspal ke barat sampai gerbang pantai.<br>Kamu bisa berenang di laut, jajan kelapa muda, dan melihat matahari terbenam.',[{t:'Ayo ke pantai! 🌊',p:1}]))}}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);ptTick(dt,t)}}
// dipanggil paling akhir: laut butuh jarak pandang jauh supaya kaki langitnya terlihat
// kawasan lama lebih dari 270 m di belakang pangkalan: dari pasir tidak digambar
{const f=benuaSky;benuaSky=function(dt,t,p){f(dt,t,p);if(!ptAda||RK.or)return;const K=window.__diKapal;if(diPt(p)&&!FLY&&!RK.naik&&!(K&&p.x>-760))LAMA.visible=false;if(GFX.r&&(K||diPt(p))&&!RK.naik){scene.fog.near=130;scene.fog.far=360;const jp=(K&&p.x>-760)||cam.getWorldDirection(_ptA).x>.4?380:900;/* menghadap darat: di balik kabut tidak ada yang perlu digambar */if(cam.far!==jp){cam.far=jp;cam.updateProjectionMatrix()}}PNTI.u.kabut.value.copy(scene.background)}}

/* ---------- peta kecil ---------- */
const PTP=document.createElement('canvas');PTP.width=328;PTP.height=258;
{const f=benuaMM;benuaMM=function(){const p=pl.position;if(!diPt(p))return f();const c=P2(Math.min(-505,Math.max(PNTI.xb+55,p.x+18)),Math.max(-215,Math.min(175,p.z)));MMO[0]=c[0]-QX-180-158/k;MMO[1]=Math.round(c[1]-QY-100-123/k);
 const X=x=>mx(P2(x,0)[0]),Y=z=>my(P2(0,z)[1]);MMO[0]=Math.round(MMO[0]);if(PTP.k!==MMO[1]||PTP.kx!==MMO[0]){PTP.k=MMO[1];PTP.kx=MMO[0];const g=PTP.getContext('2d'),L=(d,w)=>{g.fillStyle=w;g.beginPath();g.moveTo(328,0);for(let y=0;y<=258;y+=6){const z=((y-6)/k+QY+100+MMO[1]-680)*S;g.lineTo(X(ptGaris(z)+d),y)}g.lineTo(328,258);g.fill()},R_=(x0,x1,z0,z1,w)=>{g.fillStyle=w;g.fillRect(X(x0),Y(z0),X(x1)-X(x0),Y(z1)-Y(z0))},O=([x,z],r,w)=>{g.fillStyle=w;g.beginPath();g.arc(X(x),Y(z),r,0,7);g.fill()};
  g.fillStyle='#1b6fa3';g.fillRect(0,0,328,258);L(-46,'#2f9cc4');L(-14,'#6fd3d6');L(-1.5,'#ffffff');L(1,'#d9bd86');L(12,'#f3e2b6');R_(PNTI.x1,-100,-900,900,'#7fb35c');R_(AXB.x0,-100,PNTI.jz-5,PNTI.jz+5,'#8b8f96');R_(-442,-434,PNTI.z0+12,PNTI.z1-12,'#d8c39a');R_(-455,-433,PNTI.jz-13,PNTI.jz+13,'#e9d6b4');R_(-900,0,-900,PNTI.z0,'#3f7d3a');R_(-900,0,PNTI.z1,900,'#3f7d3a');{const[a,b,w,u,s]=PNTI.derma;R_(b,a+8,PNTI.jz-w,PNTI.jz+w,'#a8672f');R_(b,b+7,u,s,'#a8672f')}g.strokeStyle='#ff6a3c';g.lineWidth=3;g.setLineDash([7,6]);g.beginPath();g.moveTo(X(PNTI.xb),Y(PNTI.z0));g.lineTo(X(PNTI.xb),Y(PNTI.z1));g.stroke();g.setLineDash([]);
  O(PNTI.warung,7,'#a8672f');O(PNTI.menara,6,'#dc2626');O(PNTI.voli,5,'#1d4ed8');O(AXB.pad,16,'#d5d7da');g.strokeStyle='#d9a521';g.lineWidth=3;g.beginPath();g.moveTo(X(PNTI.x1),Y(PNTI.z0));g.lineTo(X(PNTI.x1),Y(PNTI.jz-6));g.moveTo(X(PNTI.x1),Y(PNTI.jz+6));g.lineTo(X(PNTI.x1),Y(PNTI.z1));g.stroke();
  {const[a,b,c,d]=PLN.hal,[e,f,u,s]=PLN.der;R_(a,b,c,d,'#b4babd');R_(e,f,u,s,'#a4abaf');R_(-524,-499,-235,-213,'#7f93a8');R_(-524,-499,-273,-251,'#8f9a80');R_(-552,-539,-279,-253,'#c2412d');R_(PLN.j.xc,PLN.j.xa,PLN.j.z-3.5,PLN.j.z+3.5,'#e9b43a');R_(PLN.j.xa,-434,PLN.j.z-3.5,PLN.j.z+3.5,'#6f9fc4');g.fillStyle='#10335f';g.font='900 13px Nunito,Arial,sans-serif';g.textAlign='center';g.fillText('⚓ Pelabuhan',X(-520),Y(-186))}}
 mg.drawImage(PTP,0,0);TP.forEach(T=>{if(T.id==='pantai')dot(T.x,T.z,RS.tp.includes(T.id)?'#38bdf8':'#94a3b8',5,'#fff')});return true}}
