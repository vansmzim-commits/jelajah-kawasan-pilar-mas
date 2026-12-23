/* =====================================================================
   v1.7.0 — AVATAR BUATAN SENDIRI: pemasangan di game & layar pembuatnya
   Kode avatar disimpan di RS.av (ikut akun), karakter aktif = "kustom",
   dan dikirim ke pemain lain lewat presence "v".
   ===================================================================== */

/* ---------- avatar sebagai karakter ---------- */
const hexN=h=>parseInt(h,16);
const lookDari=c=>({shirt:hexN(c.atas1),pants:hexN(c.bawah1),hair:hexN(c.rambut>=18?c.hijab:c.rambutWarna),skin:hexN(c.kulit)}); // badan kotak selama rangka belum termuat
const AVCH={id:'kustom',n:'Avatarku',r:'Buatan sendiri',lb:'Penjelajah',look:lookDari(AVA.bawaan())};
CHARS.unshift(AVCH);CHBY.kustom=AVCH;
let AVD=null; // avatar pemain yang sedang terpasang
const avaCfg=()=>AVA.baca(RS.av);
{let c=null;try{c=localStorage.getItem('pilarmas-karakter')}catch(e){}if(c==='kustom'&&avaCfg())CHAR='kustom'}
{const f=applyChar;applyChar=function(){AVA.ambilRangka(RIGS['adela.json']);const c=CHAR==='kustom'?avaCfg():null;
  if(!c){if(AVD){AVD.buang();AVD=null}f();return}
  AVCH.look=lookDari(c);f();if(!AVA.siap())return;const kunci=RS.av+(eqTampil().helm?'h':'');
  if(!AVD||AVD.kunci!==kunci){if(HELD&&HELD.parent)HELD.parent.remove(HELD);if(AVD)AVD.buang();AVD=AVA.bangun(c,{helm:!!eqTampil().helm});AVD.kunci=kunci;pl.add(AVD.m)}
  AD=AVD;AD.m.visible=true;AD.mx.stopAllAction();AD.cur=null;adAct('Idle');AD.mx.update(0);bd.visible=false}}
// rambut dimampatkan saat helm dipakai, jadi bentuknya dibangun ulang ketika helm berubah
{const f=eqRefresh;eqRefresh=function(){f();if(AVD&&AVD.kunci!==RS.av+(eqTampil().helm?'h':''))applyChar()}}
window.__ava=()=>CHAR==='kustom'&&avaCfg()?RS.av:'';
// pemain lain: bangun avatar dari kode yang diterima, paling banyak satu tiap 0,25 detik
let avaJeda=0;
function avaTeman(a,s,helm,t){if(a.cid!=='kustom')return;const k=String(s.v||'').slice(0,400)+(helm?'h':'');if(a.vk===k||t<avaJeda||t<(a.vt||0)||!AVA.siap())return;avaJeda=t+250;a.vt=t+1200;a.vk=k;
 const c=AVA.baca(s.v);if(!c)return;const d=AVA.bangun(c,{q:.72,helm,tex:512});if(a.ad)a.ad.buang();a.ad=d;d.m.position.y=0;a.g.add(d.m);a.body.visible=false}

/* ---------- layar pembuat avatar ---------- */
const PAL={kulit:['f9dcc4','f4cfae','ecbf97','e3b08a','d9a077','c98d5f','b97a50','a5683f','8a5634','6f4329','55321f','3d2317'],
 rambut:['1d1512','2e1c14','4a2c1a','6b3e22','94582c','c08a4a','e3c078','f3e3bd','8e2f1c','c7522a','6b6661','cfd2d6','2a62c9','22a39a','7a4bc2','e0709f'],
 iris:['2a1a12','5b3418','8a5a2b','b58a3a','4f7d3a','2f8f7a','2f8fd0','274b9f','6b48b8','a83f6b','7b8794'],
 bibir:['c4685c','b5524e','d9807a','e0607a','c23b56','8f3a3f','a8654a','7a4334'],
 kain:['ffffff','f1ece2','cfd4dc','7b8494','3a4252','15171c','d7263d','8b1e2d','f26b3a','f1b32b','ffe27a','7cb342','1f7a4d','3fa7a0','6fc7e8','2f7fd1','14305c','7a4bc2','b79be8','e98aa5','d9468a','8a5a30','5a3218','c9a06a']};
const TABS=[
 {id:'jadi',ic:'✨',n:'Siap pakai',cam:'badan'},
 {id:'tubuh',ic:'🧍',n:'Tubuh',cam:'badan',isi:[['frame','Model badan'],['kulit','Warna kulit','kulit'],['tinggi','Tinggi','Pendek','Tinggi'],['badan','Badan','Ramping','Gempal'],['bahu','Bahu','Sempit','Lebar'],['kaki','Kaki','Pendek','Panjang'],['kepala','Kepala','Kecil','Besar']]},
 {id:'wajah',ic:'🙂',n:'Wajah',cam:'muka',isi:[['wajah','Bentuk wajah'],['rahang','Rahang','Sempit','Lebar'],['dagu','Dagu','Pendek','Panjang'],['pipi','Pipi','Tirus','Tembam'],['telinga','Telinga']]},
 {id:'mata',ic:'👁️',n:'Mata',cam:'mata',isi:[['mata','Bentuk mata'],['iris','Warna mata','iris'],['bulu','Bulu mata'],['pupil','Pupil'],['mataBesar','Ukuran','Kecil','Besar'],['mataJarak','Jarak','Rapat','Renggang'],['mataTinggi','Letak','Rendah','Tinggi'],['mataMiring','Kemiringan','Turun','Naik']]},
 {id:'alis',ic:'〰️',n:'Alis',cam:'mata',isi:[['alis','Bentuk alis'],['alisWarna','Warna alis','rambut'],['alisTebal','Ketebalan','Tipis','Tebal'],['alisTinggi','Letak','Rendah','Tinggi'],['alisMiring','Kemiringan','Turun','Naik']]},
 {id:'hidung',ic:'👃',n:'Hidung',cam:'hidung',isi:[['hidung','Bentuk hidung'],['hidungBesar','Ukuran','Kecil','Besar'],['hidungTinggi','Letak','Rendah','Tinggi']]},
 {id:'mulut',ic:'👄',n:'Mulut',cam:'mulut',isi:[['mulut','Bentuk mulut'],['bibir','Warna bibir','bibir'],['mulutLebar','Lebar','Kecil','Lebar'],['mulutTinggi','Letak','Rendah','Tinggi']]},
 {id:'rias',ic:'🎨',n:'Riasan',cam:'muka',isi:[['rona','Rona pipi'],['bintik','Bintik & tahi lalat'],['cat','Cat wajah'],['jambang','Kumis & jenggot']]},
 {id:'rambut',ic:'💇',n:'Rambut',cam:'kepala',isi:[['rambut','Gaya rambut & hijab'],['rambutWarna','Warna rambut','rambut',c=>c.rambut<18],['rambutUjung','Warna ujung rambut','rambut',c=>c.rambut<18],['hijab','Warna hijab','kain',c=>c.rambut>=18]]},
 {id:'atas',ic:'👕',n:'Baju',cam:'dada',isi:[['atas','Model baju'],['atas1','Warna utama','kain'],['atas2','Warna kedua','kain'],['motif','Motif'],['gambar','Gambar dada',null,c=>c.atas!==5]]},
 {id:'bawah',ic:'👖',n:'Bawahan',cam:'kaki',isi:[['bawah','Model bawahan'],['bawah1','Warna bawahan','kain']]},
 {id:'sepatu',ic:'👟',n:'Sepatu',cam:'sepatu',isi:[['sepatu','Model sepatu'],['sepatu1','Warna utama','kain',c=>c.sepatu!==5],['sepatu2','Warna kedua','kain',c=>c.sepatu!==5]]},
 {id:'aks',ic:'🕶️',n:'Aksesori',cam:'kepala',isi:[['topi','Topi'],['topiWarna','Warna topi','kain',c=>c.topi>0],['kacamata','Kacamata'],['kacaWarna','Warna kacamata','kain',c=>c.kacamata>0],['leher','Leher'],['leherWarna','Warna aksesori leher','kain',c=>c.leher>0],['punggung','Punggung'],['punggungWarna','Warna aksesori punggung','kain',c=>c.punggung>0],['anting','Anting',null,c=>c.rambut<18]]}];
// kamera: tinggi pandang (0 kaki – 1 pucuk kepala, atau m: satuan muka dari pusat kepala), lebar bidang, putaran
const KAM={badan:{y:.50,h:1.46,a:.30},muka:{m:0,h:.56,a:.0},mata:{m:.05,h:.40,a:.0},hidung:{m:-.2,h:.44,a:.62},mulut:{m:-.45,h:.38,a:.12},kepala:{m:.02,h:.80,a:.42},dada:{y:.60,h:1.1,a:.22},kaki:{y:.26,h:.84,a:.35},sepatu:{y:.07,h:.40,a:.75},punggung:{y:.60,h:.86,a:2.7},leher:{y:.66,h:.56,a:.15}};
const KAMOPSI={frame:'badan',wajah:'muka',telinga:'kepala',mata:'mata',bulu:'mata',pupil:'mata',alis:'mata',hidung:'hidung',mulut:'mulut',rona:'muka',bintik:'muka',cat:'muka',jambang:'mulut',rambut:'kepala',atas:'dada',motif:'dada',gambar:'dada',bawah:'kaki',sepatu:'sepatu',topi:'kepala',kacamata:'muka',leher:'leher',punggung:'punggung',anting:'kepala'};

// gambar pilihan bagian muka lebih dekat supaya bedanya terlihat
const DEKAT={mata:{m:.02,h:.25,a:0},bulu:{m:.02,h:.25,a:0},pupil:{m:.02,h:.25,a:0},alis:{m:.14,h:.27,a:0},hidung:{m:-.22,h:.25,a:.34},mulut:{m:-.52,h:.23,a:0},jambang:{m:-.45,h:.36,a:.2},rona:{m:-.15,h:.36,a:0},bintik:{m:-.15,h:.36,a:.1},cat:{m:-.05,h:.42,a:0},kacamata:{m:0,h:.42,a:.3},telinga:{m:-.05,h:.42,a:1.1},anting:{m:-.25,h:.36,a:1.0},wajah:{m:.0,h:.46,a:0},gambar:{y:.62,h:.5,a:0},motif:{y:.58,h:.62,a:.15}};
// wajah avatar di lingkaran profil
window.__muka=v=>{const p=$('avp');if(v&&p&&p.width>4&&CHAR==='kustom'&&avaCfg()){v.style.background='#a9dbe6 url('+p.toDataURL()+') center/cover';v.style.borderColor='#1f2b6b'}};
const STU=(()=>{
let S=null,buka_=false,c=null,av=null,tab=TABS[0],awal='',riw=[],kotor=0,geser=false,last={},tq=[],jadwal=0,pop=1,sapa=0,mb=null;
const cam2=new THREE.PerspectiveCamera(26,1,.05,60),kk={ty:1,h:2,a:0},tk={ty:1,h:2,a:0},put={a:0,z:1};
const el=(t,k,x)=>{const e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e};
const id=x=>document.getElementById(x);

/* panggung: ubin kolam bundar berbingkai emas dengan cahaya studio */
function panggung(){const s=new THREE.Scene(),g=new THREE.Group();s.add(g);
 const langit=new THREE.Mesh(new THREE.SphereGeometry(24,24,16),new THREE.MeshBasicMaterial({side:THREE.BackSide,depthWrite:false,map:cv(16,256,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5fb7d4');q.addColorStop(.42,'#a9dbe6');q.addColorStop(.52,'#e6f4f2');q.addColorStop(.60,'#8fcbd6');q.addColorStop(1,'#3b8fae');x.fillStyle=q;x.fillRect(0,0,w,h)})}));s.add(langit);
 const ubin=cv(512,512,(x,w)=>{for(let i=0;i<16;i++)for(let j=0;j<16;j++){const v=(i*7+j*13)%5;x.fillStyle=['#2aa7bd','#33b3c7','#259bb1','#41bccd','#2ba9c0'][v];x.fillRect(i*32,j*32,32,32);x.fillStyle='rgba(255,255,255,.55)';x.fillRect(i*32,j*32,32,2);x.fillRect(i*32,j*32,2,32)}x.fillStyle='#fff';starPath(x,w/2,w/2,120,52);x.fill();x.strokeStyle='#d9a521';x.lineWidth=10;x.stroke()});
 const l=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.2,.16,64),[new THREE.MeshLambertMaterial({color:0xf4f7f8}),new THREE.MeshLambertMaterial({map:ubin}),new THREE.MeshLambertMaterial({color:0xffffff})]);l.position.y=-.08;l.receiveShadow=true;g.add(l);
 const r=new THREE.Mesh(new THREE.TorusGeometry(1.165,.022,10,80),new THREE.MeshPhongMaterial({color:0xe0a92a,specular:0xfff1b0,shininess:70,emissive:0x3a2600}));r.rotation.x=PI2;g.add(r);
 const l2=new THREE.Mesh(new THREE.CylinderGeometry(9,9,.1,48),new THREE.MeshLambertMaterial({color:0x9fb6ba}));l2.position.y=-.21;s.add(l2);
 s.add(new THREE.HemisphereLight(0xffffff,0xc9b6a0,.70));const k=new THREE.DirectionalLight(0xfff0dc,.62);k.position.set(2,4.4,4);k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-1.6,right:1.6,top:2.6,bottom:-1,near:.5,far:12});k.shadow.bias=-.0012;k.shadow.normalBias=.012;s.add(k);
 const b=new THREE.DirectionalLight(0xbfe6ff,.30);b.position.set(-3,2.5,-3);s.add(b);
 const putar=new THREE.Group();s.add(putar);
 // panggung kecil untuk gambar pilihan
 const t=new THREE.Scene();t.add(new THREE.HemisphereLight(0xffffff,0xc9b6a0,.74));const tk_=new THREE.DirectionalLight(0xfff0dc,.60);tk_.position.set(1.6,3,3.4);t.add(tk_);
 return{s,putar,t,hiasan:[g,l2]}}
const PI2=Math.PI/2;
const bidik=(A,K)=>{const s=A.m.scale.x,t=(A.K.y1+.02)*s;return{ty:K.m!==undefined?(A.K.cy+K.m*A.K.unit)*s:K.y*t,h:K.h*(K.m!==undefined?s*A.U.hk/.93:t/1.26*1),a:K.a}};

/* gambar kecil: satu avatar dibangun, difoto ke kanvas 2D, lalu dibuang */
let RT=null,buf=null,kv=null;
function foto(A,K,cvs,W=160){const f=2;if(!RT||RT.width!==W*f){RT&&RT.dispose();RT=new THREE.WebGLRenderTarget(W*f,W*f);buf=new Uint8Array(W*W*f*f*4);kv=document.createElement('canvas');kv.width=kv.height=W*f}
 const q=bidik(A,K),cm=new THREE.PerspectiveCamera(20,1,.05,40),d=q.h/2/Math.tan(10*Math.PI/180);cm.position.set(Math.sin(q.a)*d,q.ty,Math.cos(q.a)*d);cm.lookAt(0,q.ty,0);
 S.t.add(A.m);const cc=new THREE.Color();R.getClearColor(cc);const ca=R.getClearAlpha(),sh=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.setRenderTarget(RT);R.setClearColor(0xffffff,0);R.clear();R.render(S.t,cm);R.readRenderTargetPixels(RT,0,0,W*f,W*f,buf);R.setRenderTarget(null);R.setClearColor(cc,ca);R.shadowMap.autoUpdate=sh;S.t.remove(A.m);
 const x=kv.getContext('2d'),im=x.createImageData(W*f,W*f),r=W*f*4;for(let y=0;y<W*f;y++)im.data.set(buf.subarray(y*r,(y+1)*r),(W*f-1-y)*r);x.putImageData(im,0,0);cvs.width=cvs.height=W;const o=cvs.getContext('2d');o.imageSmoothingQuality='high';o.drawImage(kv,0,0,W,W)}
function fotoCfg(cfg,K,cvs,W){const A=AVA.bangun(cfg,{q:.6,tex:512,thumb:1});if(!A)return false;A.A.Idle.play();A.mx.update(.3);foto(A,K,cvs,W);A.buang();return true}
// potret di kartu layar awal
function potret(){const p=id('avp');if(!p||!AVA.siap())return;S=S||panggung();const d=avaCfg();fotoCfg(d||AVA.JADI[1][1],{m:.0,h:.62,a:.28},p,120);window.__muka($('sav'))}
function kartu(){const ada=!!avaCfg();if(!id('avo'))return;id('avo').textContent=ada?'Ubah':'Buat avatar';id('avt').textContent=ada?'Avatar buatanmu':'Buat avatar sendiri';id('avs').textContent=ada?(CHAR==='kustom'?'Sedang dipakai':'Tersimpan. Pilih “Avatarku” di Karakter keluarga untuk memakainya.'):'Atur wajah, mata, alis, rambut, warna, sampai bajunya.'}

/* ---------- mengubah pilihan ---------- */
function ubah(k,v,terus){if(c[k]===v)return;if(!terus||last.k!==k){riw.push(Object.assign({},c));if(riw.length>40)riw.shift()}last={k};c[k]=v;
 if(k==='rambutWarna'){const p=riw[riw.length-1];if(p.rambutUjung===p.rambutWarna)c.rambutUjung=v;if(p.alisWarna===p.rambutWarna||p.alisWarna==='2a1a12')c.alisWarna=v}
 kotor=terus?1:2;if(!terus)jadwal=.45;id('st-undo').disabled=false}
function ganti(n){riw.push(Object.assign({},c));last={};c=AVA.bersih(n);kotor=2;id('st-undo').disabled=false;isiPanel()}
function acak(){const P=a=>a[Math.random()*a.length|0],r=n=>Math.random()*n|0,m=()=>6+r(9),g=r(2),n={};for(const k of AVA.KEYS){const s=AVA.SKEMA[k];n[k]=s.n?r(s.n.length):s.s?m():s.d}
 n.frame=g;n.kulit=P(PAL.kulit.slice(1,9));n.iris=Math.random()<.6?P(PAL.iris.slice(0,4)):P(PAL.iris);n.rambutWarna=Math.random()<.65?P(PAL.rambut.slice(0,5)):P(PAL.rambut);n.rambutUjung=Math.random()<.75?n.rambutWarna:P(PAL.rambut);n.alisWarna=n.rambutWarna;n.bibir=P(PAL.bibir.slice(0,g?5:3));
 n.rambut=g?P([10,11,12,13,14,15,16,17,18,19,20]):P([1,2,3,4,5,6,7,8,9]);n.hijab=P(PAL.kain);n.atas=g?P([0,1,2,4,5,7,7,8]):P([0,1,2,3,4,5,6,8]);n.bawah=g?(n.rambut>=18?P([0,3,6]):P([0,2,3,5,6])):P([0,1,2,4,7]);
 n.motif=Math.random()<.5?0:r(12);n.gambar=n.motif||Math.random()<.4?0:r(8);[n.atas1,n.atas2]=[P(PAL.kain),P(PAL.kain)];if(n.atas1===n.atas2)n.atas2=n.atas1==='ffffff'?'14305c':'ffffff';n.bawah1=P(['2f4a78','14305c','3a4252','15171c','5a3218','c9a06a','7b8494','8b1e2d']);n.sepatu=r(5);n.sepatu1=P(PAL.kain);n.sepatu2=P(PAL.kain);
 n.bulu=g?1+r(3):r(2);n.jambang=g||Math.random()<.75?0:1+r(4);n.pupil=Math.random()<.9?0:r(4);n.bintik=Math.random()<.7?0:r(6);n.cat=Math.random()<.85?0:r(6);n.rona=g?r(3):0;if(n.alis===7)n.alis=0;if(g&&n.alis===3)n.alis=2;
 n.topi=Math.random()<.65?0:r(9);n.topiWarna=P(PAL.kain);n.kacamata=Math.random()<.75?0:r(6);n.kacaWarna=P(['1f2430','8b1e2d','5a3218']);n.leher=Math.random()<.7?0:r(5);n.leherWarna=P(PAL.kain);n.punggung=Math.random()<.65?0:r(4);n.punggungWarna=P(PAL.kain);n.anting=g?r(3):0;n.telinga=Math.random()<.9?0:r(4);ganti(n)}

/* ---------- panel ---------- */
const NW={kulit:'Kulit'};
function isiPanel(){tq=[];const P=id('st-isi');P.textContent='';id('st-rel').querySelectorAll('button').forEach(b=>{const on=b.dataset.t===tab.id;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
 if(tab.id==='jadi'){P.append(el('h3','','Mulai dari salah satu, lalu ubah sesukamu'));const G=el('div','sg');AVA.JADI.forEach(([n,d])=>{const b=kotak(n,AVA.kode(c)===AVA.kode(d));b.b.addEventListener('click',()=>{SFX.pakai();ganti(d)});G.append(b.b);tq.push({cfg:()=>d,K:{y:.5,h:1.42,a:.3},cvs:b.v,k:'j'+n})});P.append(G);return}
 for(const[k,n,a,b]of tab.isi){const s=AVA.SKEMA[k],x=el('section','sc');x.dataset.k=k;const syarat=typeof b==='function'?b:null;if(syarat&&!syarat(c))x.hidden=true;x._syarat=syarat;
  if(s.n){x.append(el('h3','',n));const G=el('div','sg');s.n.forEach((nm,i)=>{const q=kotak(nm,c[k]===i);q.b.dataset.i=i;q.b.addEventListener('click',()=>{if(c[k]===i)return;SFX.pakai();ubah(k,i);pop=0;tandai()});G.append(q.b);tq.push({x,cfg:()=>Object.assign({},c,ekstra(k,i),{[k]:i}),K:DEKAT[k]||KAM[KAMOPSI[k]],cvs:q.v,k:k+i})});x.append(G)}
  else if(s.c)x.append(warna(k,n,PAL[a]));else x.append(geserW(k,n,a,b));P.append(x)}
 P.scrollTop=0}
// supaya gambar pilihan jelas, benda yang menutupi dilepas dulu di gambarnya saja
const ekstra=(k,i)=>k==='telinga'||k==='anting'?{rambut:1,topi:0}:k==='rambut'?{topi:0}:k==='wajah'||k==='cat'||k==='rona'||k==='bintik'||k==='mata'||k==='alis'||k==='bulu'||k==='pupil'?{kacamata:0}:k==='atas'||k==='motif'||k==='gambar'?Object.assign({leher:0,punggung:0},c.rambut===18||c.rambut===20?{rambut:19}:{}):k==='leher'||k==='punggung'?(c.rambut>10&&c.rambut<13?{rambut:15}:{}):k==='sepatu'?{bawah:c.bawah===3||c.bawah>=5?0:c.bawah}:{};
function kotak(n,on){const b=el('button','so'+(on?' on':''));b.type='button';b.setAttribute('aria-pressed',on);const v=el('canvas');v.width=v.height=2;b.append(v,el('span','',n));return{b,v}}
function warna(k,n,pal){const x=el('div');x.append(el('h3','',n));const G=el('div','sw');pal.forEach(h=>{const b=el('button',c[k]===h?'on':'');b.type='button';b.style.setProperty('--w','#'+h);b.dataset.h=h;b.setAttribute('aria-label',n+' '+h);b.addEventListener('click',()=>{SFX.click();ubah(k,h);tandai()});G.append(b)});
 const l=el('label','swx');const i=el('input');i.type='color';i.value='#'+c[k];i.setAttribute('aria-label',n+', warna lain');i.addEventListener('input',()=>{ubah(k,i.value.slice(1).toLowerCase(),true);tandai()});i.addEventListener('change',()=>{kotor=2;jadwal=.3;last={}});l.append(i,el('span','','Warna lain'));G.append(l);x.append(G);return x}
function geserW(k,n,a,b){const l=el('label','ss');l.append(el('b','',n));const i=el('input');i.type='range';i.min=0;i.max=20;i.step=1;i.value=c[k];i.dataset.g=k;i.addEventListener('input',()=>{geser=true;ubah(k,+i.value,true)});i.addEventListener('change',()=>{geser=false;kotor=2;jadwal=.3;last={}});const r=el('span','sr');r.append(el('small','',a),i,el('small','',b));l.append(r);return l}
function tandai(){id('st-isi').querySelectorAll('section').forEach(x=>{const k=x.dataset.k;if(x._syarat)x.hidden=!x._syarat(c);x.querySelectorAll('.so').forEach(b=>{const on=+b.dataset.i===c[k];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});x.querySelectorAll('.sw button').forEach(b=>b.classList.toggle('on',b.dataset.h===c[k]));const w=x.querySelector('input[type=color]');if(w){w.value='#'+c[k];w.parentNode.classList.toggle('on',!PAL_ada(x,c[k]));w.parentNode.style.setProperty('--w','#'+c[k])}})}
const PAL_ada=(x,h)=>!!x.querySelector('.sw button[data-h="'+h+'"]');
// gambar pilihan dibuat satu per satu di sela-sela frame, yang terlihat lebih dulu
const kunciGbr=q=>q.k+AVA.kode(q.cfg());
function gambarSatu(){if(geser||kotor||!tq.length)return;const P=id('st-isi').getBoundingClientRect();let best=null;for(const q of tq){if(q.x&&q.x.hidden)continue;const r=q.cvs.getBoundingClientRect();if(r.bottom<P.top-40||r.top>P.bottom+120)continue;const k=kunciGbr(q);if(q.jadi===k)continue;best=q;q.baru=k;break}
 if(!best)return;best.jadi=best.baru;fotoCfg(best.cfg(),best.K,best.cvs,innerWidth*devicePixelRatio>1500?150:120);best.cvs.classList.add('ok')}

/* ---------- buka, simpan, tutup ---------- */
function pasangDOM(){if(id('studio'))return;const s=el('div');s.id='studio';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');s.setAttribute('aria-label','Buat avatar');
 s.innerHTML='<div id="st-pg"><button type="button" id="st-x">Kembali</button><div id="st-alat"><button type="button" id="st-undo">Urungkan</button><button type="button" id="st-acak">Acak</button></div><p id="st-tip">Geser untuk memutar, cubit untuk memperbesar</p></div><div id="st-rel" role="tablist"></div><div id="st-isi"></div><div id="st-bar"><button type="button" id="st-ok">Simpan avatar</button></div><div id="st-tanya" hidden><div><b>Simpan perubahan avatarmu?</b><div><button type="button" id="st-buang">Jangan simpan</button><button type="button" id="st-simpan">Simpan</button></div></div></div>';
 document.body.append(s);const rel=id('st-rel');TABS.forEach(t=>{const b=el('button');b.type='button';b.dataset.t=t.id;b.setAttribute('role','tab');b.append(el('i','',t.ic),el('span','',t.n));b.addEventListener('click',()=>{SFX.click();pindah(t)});rel.append(b)});
 id('st-x').addEventListener('click',()=>{SFX.click();tutup()});id('st-ok').addEventListener('click',simpan);id('st-simpan').addEventListener('click',simpan);id('st-buang').addEventListener('click',()=>{SFX.click();keluar()});id('st-tanya').addEventListener('click',e=>{if(e.target===id('st-tanya'))id('st-tanya').hidden=true});
 id('st-acak').addEventListener('click',()=>{SFX.pakai();acak();pop=0});id('st-undo').addEventListener('click',()=>{if(!riw.length)return;SFX.click();c=riw.pop();last={};kotor=2;id('st-undo').disabled=!riw.length;const y=id('st-isi').scrollTop;isiPanel();id('st-isi').scrollTop=y});
 // putar & perbesar
 const pg=id('st-pg'),jari=new Map();let d0=0;pg.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;pg.setPointerCapture(e.pointerId);jari.set(e.pointerId,[e.clientX,e.clientY]);id('st-tip').classList.add('pudar')});
 pg.addEventListener('pointermove',e=>{const o=jari.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];if(jari.size===1)put.a-=(n[0]-o[0])*.011;jari.set(e.pointerId,n);if(jari.size===2){const[a,b]=[...jari.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0)put.z=Math.max(.55,Math.min(1.6,put.z*d0/d));d0=d}});
 const lepas=e=>{jari.delete(e.pointerId);d0=0};pg.addEventListener('pointerup',lepas);pg.addEventListener('pointercancel',lepas);pg.addEventListener('wheel',e=>{e.preventDefault();put.z=Math.max(.55,Math.min(1.6,put.z*(1+Math.sign(e.deltaY)*.09)))},{passive:false});
 addEventListener('keydown',e=>{if(!buka_)return;if(e.key==='Escape'){e.preventDefault();id('st-tanya').hidden?tutup():id('st-tanya').hidden=true}e.stopImmediatePropagation()},true)}
function pindah(t){tab=t;put.a=0;put.z=1;isiPanel();const b=id('st-rel').querySelector('[data-t="'+t.id+'"]');b&&b.scrollIntoView({block:'nearest',inline:'nearest'})}
function buka(){if(buka_)return;if(ACT||DRIVE||FLY||B||RIDE.on){id('avs').textContent='Turun dari kendaraan atau peliharaan dan selesaikan pertarungan dulu, lalu buka lagi.';return}
 if(!AVA.siap()){id('avs').textContent='Model karakter masih dimuat. Coba lagi sebentar.';return}
 S=S||panggung();pasangDOM();const d=avaCfg();c=d||Object.assign({},AVA.JADI[0][1]);awal=d?AVA.kode(c):'';riw=[];last={};kotor=2;buka_=true;put.a=0;put.z=1;sapa=0;id('st-tanya').hidden=true;id('st-undo').disabled=true;id('st-tip').classList.remove('pudar');
 document.body.classList.add('studio');tab=d?TABS[2]:TABS[0];isiPanel();const K=KAM[tab.cam];bangunUlang(true);Object.assign(kk,bidik(av,K));id('st-ok').focus({preventScroll:true})}
function bangunUlang(penuh){const A=AVA.bangun(c,penuh?{studio:1}:{q:.8,tex:512});let w=0,n='Idle';if(av){n=av.cur||'Idle';w=av.A[n]?av.A[n].time:0;av.buang()}av=A;S.putar.add(A.m);A.A[n].play();A.A[n].time=w;A.cur=n;A.mx.update(0)}
const main_=(n)=>{if(av.cur===n)return;const a=av.A[n],b=av.A[av.cur];a.reset().play();b&&b.crossFadeTo(a,.2,false);av.cur=n};
function simpan(){SFX.lvl?SFX.lvl():0;RS.av=AVA.kode(c);delete RS.avo;rsave(true);CHAR='kustom';try{localStorage.setItem('pilarmas-karakter','kustom')}catch(e){}applyChar();id('st-tanya').hidden=true;id('st-ok').disabled=true;id('st-ok').textContent='Tersimpan';pindah(TABS[0]);tab=TABS[0];sapa=1.7;awal=RS.av;if(window.__mpSend)window.__mpSend(true)}
function tutup(){if(sapa>0)return keluar();if(AVA.kode(c)!==awal&&riw.length){id('st-tanya').hidden=false;id('st-simpan').focus();return}keluar()}
function keluar(){buka_=false;sapa=0;document.body.classList.remove('studio');id('st-ok').disabled=false;id('st-ok').textContent='Simpan avatar';tq=[];if(av){av.buang();av=null}R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);potret();charList();if(!started)$('go').scrollIntoView({block:'nearest'})}

/* ---------- tiap frame ---------- */
function detak(dt,t){if(!buka_)return false;dt=Math.max(0,dt);if(kotor&&(kotor===2||t-(detak.t||0)>60)){detak.t=t;bangunUlang(kotor===2);kotor=0}else if(jadwal>0)jadwal-=dt;else if(sapa<=0&&performance.now()>(detak.n||0)){const m=performance.now();gambarSatu();const l=performance.now()-m;if(l>2)detak.n=m+l*2} // beri jeda supaya HP tetap lancar
 if(sapa>0){main_('Wave');sapa-=dt;if(sapa<=0){keluar();return true}}else main_('Idle');
 av.mx.update(dt);av.kedip(dt);pop=Math.min(1,pop+dt*4.5);const q=1+Math.sin(pop*Math.PI)*.022,s=av.U.skala;av.m.scale.set(s*(2-q),s*q,s*(2-q));
 S.hiasan.forEach(o=>o.visible=true);const T=bidik(av,KAM[sapa>0?'badan':tab.cam]),f=1-Math.pow(.0015,dt);tk.ty=T.ty;tk.h=T.h*put.z;tk.a=T.a+put.a;kk.ty+=(tk.ty-kk.ty)*f;kk.h+=(tk.h-kk.h)*f;kk.a+=(tk.a-kk.a)*(1-Math.pow(.00002,dt));
 const r=id('st-pg').getBoundingClientRect(),W=Math.max(1,r.width),H=Math.max(1,r.height);cam2.aspect=W/H;cam2.updateProjectionMatrix();
 const t2=Math.tan(cam2.fov*Math.PI/360),d=Math.max(kk.h/2/t2,kk.h*.62/2/t2/cam2.aspect)*1.04,ang=kk.a;cam2.position.set(Math.sin(ang)*d,kk.ty+d*.045,Math.cos(ang)*d);cam2.lookAt(0,kk.ty,0);
 const y=innerHeight-r.bottom;R.setViewport(r.left,y,W,H);R.setScissor(r.left,y,W,H);R.setScissorTest(true);R.render(S.s,cam2);R.setScissorTest(false);return true}
return{buka,detak,potret,kartu,uji:()=>({c,av,tq,gambarSatu,simpan,pindah,TABS,ganti,acak,ubah,tandai,put})}})();
rpgStudio=STU.detak;
if($('avo'))$('avk').addEventListener('click',STU.buka);
// daftar karakter: "Avatarku" muncul setelah avatar pertama dibuat
{const f=charList;charList=function(){f();const b=$('chars').querySelector('[data-id=kustom]');if(b){b.hidden=!avaCfg();const p=$('avp');if(avaCfg()&&p&&p.width>4){const i=b.querySelector('.av');i.style.cssText='background:#e6f4f2 url('+p.toDataURL()+') center/cover;border-color:#d9a521'}}STU.kartu();window.__muka($('sav'))}}
{const f=applyChar;let sudah=false;applyChar=function(){f();if(!sudah&&AVA.siap()){sudah=true;setTimeout(()=>{STU.potret();charList()},60)}}}
applyChar();charList();
