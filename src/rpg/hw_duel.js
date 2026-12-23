/* =====================================================================
   DUEL v1.8 — satu lawan satu antar pemain (persahabatan, tanpa taruhan)
   Jaringan: hanya lewat presence "u", karena presence selalu berisi keadaan
   terakhir sehingga pesan yang hilang tidak merusak duel:
     i id sesi · l level · b sibuk (0 bebas, 1 sibuk, 2 menolak duel)
     s 0 tidak ada, 1 menantang, 2 berduel, 3 menolak · t id lawan · k kode duel
     g catatan jurus sendiri (4 huruf per jurus, hanya bertambah)
     e akhir sepihak: 1 menyerah, 2 lawan terlalu lama
   Kedua HP menghitung hasil yang sama dari dua catatan jurus itu.
   Adil: HP dan kekuatan semua pemain sama; level & perlengkapan hanya tampilan.
   Huruf jurus: a serang, s semprot/sihir, q Jurus Pintar, p bertahan;
   lalu 2 huruf kerusakan (basis 36) dan 1 tanda (kritis / jawaban benar).
   ===================================================================== */
const DHP=120,DMAX={a:27,s:26,q:30,p:0},DHEAL=8,DPICK=15,DQUIZ=10,DLAMA=38,DBATAS=20;
const DU={id:Math.random().toString(36).slice(2,10).padEnd(8,'0'),out:null,ask:null,seen:new Set(),mute:new Map(),back:null,next:null,t:0,w:performance.now()};
const jamD=()=>performance.now()/1000;
const DN={};// jawaban kosong untuk pemain versi lama
function duBaca(a){const r=a&&a.tgt&&a.tgt.u;if(!a||!r||typeof r!=='object')return DN;if(a.ur===r)return a.uv;a.ur=r;
 const s=(v,re)=>typeof v==='string'&&re.test(v)?v:'';const i=s(r.i,/^[a-z0-9]{8}$/);
 return a.uv=i?{i,l:Math.max(1,Math.min(MAXLV,Math.floor(+r.l)||1)),b:r.b===0?0:r.b===2?2:1,s:[1,2,3].includes(r.s)?r.s:0,t:s(r.t,/^[a-z0-9]{8}$/),k:s(r.k,/^[a-z0-9]{13}$/),g:s(r.g,/^([asqp][0-9a-z]{2}[01]){0,40}$/),e:r.e===1||r.e===2?r.e:0}:DN}
function duCari(id){if(id&&MP.av)for(const a of MP.av.values())if(duBaca(a).i===id)return a;return null}
const duBebas=()=>started&&(playing||!!PANEL)&&!B&&!DRIVE&&!FLY&&!ACT;
window.__duel=()=>{const o=DU.out,r={i:DU.id,l:RS.lv,b:RS.duelOff?2:duBebas()&&!DU.ask&&!(o&&o.s<3)?0:1};if(o){r.s=o.s;r.t=o.t;r.k=o.k;if(o.s===2)r.g=o.g;if(o.e)r.e=o.e}return r};
const duKirim=()=>window.__mpSend&&window.__mpSend(true);
ACH.push(['duel1','Ksatria Sportif','🤝','Selesaikan 1 duel dengan pemain lain',()=>(RS.st.duel||0)>=1],
 ['duel5','Bintang Gelanggang','🏅','Menangkan 5 duel',()=>(RS.st.duelw||0)>=5],
 ['duel25','Juara Gelanggang','🏆','Menangkan 25 duel',()=>(RS.st.duelw||0)>=25]);

/* ---------- gelanggang: tiga ring supaya beberapa pasangan bisa berduel bersamaan ---------- */
const RINGS=[[-38,124.5],[-21,124.5],[-4,124.5]];
{const M=new THREE.Matrix4(),O=new THREE.Object3D(),inst=(g,m,list,sh)=>{const q=new THREE.InstancedMesh(g,m,list.length);list.forEach(([x,y,z,s=1,ry=0,c],i)=>{O.position.set(x,y,z);O.scale.setScalar(s);O.rotation.set(0,ry,0);O.updateMatrix();q.setMatrixAt(i,O.matrix);if(c!==undefined)q.setColorAt(i,new THREE.Color(c))});q.frustumCulled=false;q.castShadow=!!sh;q.receiveShadow=!sh;scene.add(q);return q};
 const rata=(r0,r1)=>{const g=new THREE.RingGeometry(r0,r1,56);g.rotateX(-Math.PI/2);return g},W3=0xffffff,C=[0x1e3f86,0x8a2346,0x1f6b4f];
 inst(rata(0.01,6),new THREE.MeshLambertMaterial({color:W3}),RINGS.map(([x,z],i)=>[x,0.05,z,1,0,C[i]]));
 inst(rata(5.55,6),new THREE.MeshBasicMaterial({color:0xe0a92a}),RINGS.map(([x,z])=>[x,0.07,z]));
 inst(rata(2.7,2.85),new THREE.MeshBasicMaterial({color:W3,transparent:true,opacity:.7}),RINGS.map(([x,z])=>[x,0.07,z]));
 inst(rata(0.75,0.9),new THREE.MeshBasicMaterial({color:0xffe066}),RINGS.flatMap(([x,z])=>[-1,1].map(s=>[x+s*1.6,0.08,z])));
 const st=_starG.clone();st.rotateX(-Math.PI/2);inst(st,new THREE.MeshBasicMaterial({color:0xffe066}),RINGS.map(([x,z])=>[x,0.06,z,1.5]));
 const tg=[];RINGS.forEach(([x,z])=>{for(let i=0;i<8;i++){const a=(i+0.5)/8*Math.PI*2,px=x+Math.cos(a)*6.2,pz=z+Math.sin(a)*6.2;tg.push([px,pz]);circ.push([px,pz,0.25])}});
 inst(new THREE.CylinderGeometry(0.1,0.13,1.2,8),new THREE.MeshLambertMaterial({color:0xf1f5f9}),tg.map(([x,z])=>[x,0.6,z]),true);
 inst(new THREE.SphereGeometry(0.17,10,8),new THREE.MeshBasicMaterial({color:0xffd23f}),tg.map(([x,z])=>[x,1.28,z]));
 // tali antar tiang, kosong di sisi masuk (utara & selatan)
 const tl=[];RINGS.forEach(([x,z])=>{for(let i=0;i<8;i++){if(i===1||i===5)continue;const a=(i+1)/8*Math.PI*2;tl.push([x+Math.cos(a)*6.2*Math.cos(Math.PI/8),0.95,z+Math.sin(a)*6.2*Math.cos(Math.PI/8),1,-a])}});
 inst(new THREE.BoxGeometry(0.05,0.05,2*6.2*Math.sin(Math.PI/8)),new THREE.MeshLambertMaterial({color:0xdc2626}),tl);
 const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#10335f';x.fillRect(0,0,512,128);x.strokeStyle='#e0a92a';x.lineWidth=10;x.strokeRect(5,5,502,118);x.textAlign='center';x.fillStyle='#ffe066';x.font='900 50px Nunito,sans-serif';x.fillText('⚔ GELANGGANG DUEL',256,62);x.fillStyle='#fff';x.font='800 26px Nunito,sans-serif';x.fillText('Bertanding sportif, tetap berteman!',256,102);
 const tx=new THREE.CanvasTexture(c);tx.anisotropy=4;const[cx,cz]=RINGS[1],g=new THREE.Group();g.position.set(cx,0,cz-7.6);scene.add(g);
 [-1,1].forEach(s=>{P_(g,cylG(0.12,0.15,4.4,8),LM2(0x6b4423),s*2.7,2.2,0,1,1,1,true);circ.push([cx+s*2.7,cz-7.6,0.3])});
 [0,Math.PI].forEach(r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(5.6,1.4),new THREE.MeshBasicMaterial({map:tx}));m.position.set(0,3.8,r?-0.08:0.08);m.rotation.y=r;g.add(m)});P_(g,BOXG,LM2(0x6b4423),0,3.8,0,5.7,1.5,0.12,true);
 const[a,b]=P2(cx,cz);ZONES.unshift(['Gelanggang Duel','Tantang pemain lain, menang atau kalah tetap berteman',a,b,26/S])}
const PAPAND={name:'Gelanggang Duel',verb:'Cari lawan di ',btn:'DUEL',talk(){openPanel('duel')}};
// dipanggil dari rpgNearF hanya bila tidak ada hal lain di dekat pemain
function duelNear(p){let best=null,bd_=3;if(DU.out&&DU.out.s===1)return null;
 for(const a of MP.av.values()){const s=a.tgt;if(!a.init||!a.g.visible||!s||!duBaca(a).i||duBaca(a).s===2)continue;const d=Math.hypot(a.g.position.x-p.x,a.g.position.z-p.z);if(d<bd_){bd_=d;best=a.dn_||(a.dn_={name:a.nick,verb:'Ajak ',btn:'AJAK',talk(){duelMenu(a)}})}}
 if(!best&&Math.hypot(RINGS[1][0]-p.x,RINGS[1][1]-7.6-p.z)<3)best=PAPAND;return best}

/* ---------- ajakan ---------- */
const DC=document.createElement('div');DC.id='duc';DC.className='card';DC.setAttribute('role','alertdialog');DC.setAttribute('aria-label','Ajakan duel');document.body.appendChild(DC);
{const st=document.createElement('style');st.textContent=`#duc{position:fixed;z-index:12;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);width:min(400px,92vw);padding:12px 14px;display:none;border-color:var(--gold)!important;box-shadow:0 10px 30px rgba(0,0,0,.45);font-family:Nunito,sans-serif}
#duc.on{display:block}#duc b{font-size:16px;font-weight:900;color:#ffe066;display:block}#duc small{display:block;font-size:12.5px;color:#dbeafe;margin-top:2px;line-height:1.3}
#duc .tm{height:5px;border-radius:4px;background:rgba(255,255,255,.18);overflow:hidden;margin:8px 0}#duc .tm i{display:block;height:100%;background:var(--gold);width:100%}
#duc .bt2{display:flex;gap:8px}#duc button{flex:1;font:900 15px Nunito,sans-serif;min-height:46px;border-radius:24px;border:2px solid rgba(255,255,255,.35);background:#1d4f8a;color:#fff;cursor:pointer}#duc button.y{background:var(--gold);color:var(--navy);border-color:#fff}
body.inbattle #duc,body.tl #duc{display:none!important}#bui.duel #bE em{background:#1d4f8a;border-color:#93c5fd}
#bRes .b2{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}#bRes button.g{background:#1d4f8a;color:#fff}
@media (max-height:430px){#duc{padding:8px 12px}#duc .tm{margin:6px 0}}`;document.head.appendChild(st)}
['pointerdown','touchstart','mousedown'].forEach(ev=>DC.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
function kartuD(judul,isi,opsi){DC.innerHTML=`<b>${judul}</b><small>${isi}</small><div class="tm"><i></i></div><div class="bt2"></div>`;const bx=DC.querySelector('.bt2');opsi.forEach(([t,f,y])=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(y)b.className='y';b.addEventListener('click',e=>{e.stopPropagation();SFX.click();f()});bx.appendChild(b)});DC.classList.add('on')}
const kartuTutup=()=>DC.classList.remove('on');
const kartuSisa=(s)=>{const i=DC.querySelector('.tm i');if(i)i.style.width=Math.max(0,s/DBATAS*100)+'%'};
function duelMenu(a){const u=duBaca(a),n=esc(a.nick),v=tmBaca(a),tm=v.i&&v.i!==RS.tm.id&&!tmTeman(v.i)?[{t:TM.minta.has(v.i)?'👫 Terima jadi teman':'👫 Jadi teman',f:()=>tmMinta(v.i)}]:[];
 say((tmTeman(v.i)?'👫 ':'⚔️ ')+a.nick+' · Lv '+u.l,`Ajak <b>${n}</b> duel persahabatan?<br><small>Kekuatan kalian dibuat <b>sama</b>, jadi level tidak berpengaruh. Yang kalah tidak kehilangan apa-apa.</small>`,[{t:'⚔️ Tantang!',p:1,f:()=>duelAjak(u.i)},...tm,{t:'👋 Sapa saja',f:wave},{t:'Nanti'}])}
function duelAjak(id){const a=duCari(id),u=duBaca(a);if(!a)return toast('Pemain sudah keluar','Coba ajak pemain lain');if(!duBebas())return toast('Belum bisa duel','Turun dari kendaraan atau selesaikan kegiatanmu dulu');if(DU.out&&DU.out.s===1)return;
 if(u.b===2){SFX.fail();return toast(a.nick+' sedang tidak menerima duel','Coba ajak pemain lain')}if(u.b===1&&DU.last!==id){SFX.fail();return toast(a.nick+' sedang sibuk','Coba lagi sebentar lagi')}
 // ring terakhir = yang belum dipakai pasangan lain
 const pakai=new Set();for(const q of MP.av.values()){const v=duBaca(q);if(v.s===2&&v.k)pakai.add(parseInt(v.k[12],36)%3)}let r=(Math.random()*3)|0;for(let i=0;i<3&&pakai.has(r);i++)r=(r+1)%3;
 DU.out={s:1,t:id,k:DU.id+Math.random().toString(36).slice(2,6).padEnd(4,'0')+r,till:jamD()+DBATAS};if(PANEL)closePanel();closeDlg();duKirim();
 kartuD('⚔️ Menunggu '+esc(a.nick)+'…','Ajakan duel sudah dikirim. Kamu tetap bisa berjalan-jalan.',[['Batalkan',()=>{DU.out=null;DU.back=null;kartuTutup();duKirim()}]])}
function duGagal(t,s){DU.out=null;DU.back=null;kartuTutup();duKirim();SFX.fail();toast(t,s)}
function duTerima(id,k){DU.ask=null;kartuTutup();DU.out={s:2,t:id,k,g:''};duelMulai(id,k,false)}
function duTolak(id,k){DU.ask=null;kartuTutup();DU.out={s:3,t:id,k,till:jamD()+4};DU.mute.set(id,jamD()+30);duKirim()}
function duelUndang(){const o=DU.out,now=jamD();
 if(o&&o.s===3&&now>o.till){DU.out=null;duKirim()}
 if(o&&o.s===2&&!(B&&B.D)&&now>o.till){DU.out=null;duKirim()}
 if(DU.next&&!DU.out&&!B){const id=DU.next;DU.next=null;duelAjak(id)}
 if(o&&o.s===1){const a=duCari(o.t),u=duBaca(a);kartuSisa(o.till-now);
  if(!a)duGagal('Lawan keluar dari game','Ajakan duel dibatalkan');
  else if(u.s===2&&u.k===o.k&&u.t===DU.id){if(!duBebas())return duGagal('Duel dibatalkan','Kamu sedang sibuk');kartuTutup();DU.out={s:2,t:o.t,k:o.k,g:''};duelMulai(o.t,o.k,true);return}
  else if(u.s===3&&u.k===o.k)duGagal(a.nick+' belum mau duel','Tidak apa-apa, ajak lagi lain waktu 😊');
  else if(u.s===1&&u.t===DU.id&&DU.id>u.i&&duBebas()){DU.seen.add(u.k);return duTerima(u.i,u.k)}// saling menantang: id terkecil jadi penantang
  else if(now>o.till)duGagal('Ajakan tidak dijawab',a.nick+' mungkin sedang sibuk');
  else if(!duBebas())duGagal('Ajakan duel dibatalkan','Kamu sedang sibuk')}
 // ajakan masuk
 if(DU.ask){const q=DU.ask,u=duBaca(duCari(q.id));kartuSisa(q.till-now);
  if(u.s!==1||u.k!==q.k){DU.ask=null;kartuTutup();toast('Ajakan duel dibatalkan',q.n+' membatalkan ajakannya')}
  else if(now>q.till||!duBebas())duTolak(q.id,q.k);return}
 if(DU.out||!duBebas()||RS.duelOff)return;
 for(const a of MP.av.values()){const u=duBaca(a);if(u.s!==1||u.t!==DU.id||!u.k.startsWith(u.i)||DU.seen.has(u.k))continue;DU.seen.add(u.k);
  if((DU.mute.get(u.i)||0)>now){duTolak(u.i,u.k);return}// baru saja ditolak: jangan mengganggu lagi
  DU.ask={id:u.i,k:u.k,n:a.nick,till:now+DBATAS-1};SFX.win();duKirim();
  kartuD('⚔️ '+esc(a.nick)+' mengajakmu duel!',`Level ${u.l} · kekuatan kalian dibuat sama, tidak ada yang dirugikan.`,[['Tidak dulu',()=>duTolak(u.i,u.k)],['⚔️ Terima!',()=>duBebas()?duTerima(u.i,u.k):duTolak(u.i,u.k),1]]);return}}

/* ---------- mulai ---------- */
function duelMulai(id,k,penantang){const a=duCari(id);if(!a){DU.out=null;return}closeDlg();if(PANEL)closePanel();if(RIDE.on)rideOff();const p=pl.position;
 if(!DU.back)DU.back={x:p.x,y:p.y,z:p.z,r:pl.rotation.y,yaw};
 const R_=RINGS[parseInt(k[12],36)%3],s=penantang?-1:1;let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))%99991;
 // yang mulai belakangan sudah bertahan, supaya giliran pertama tidak menguntungkan
 const px=R_[0]+s*1.6,pz=R_[1],face=s<0?Math.PI/2:-Math.PI/2,duluan=(h%2===0)===penantang;
 p.set(px,0,pz);pl.rotation.y=face;vy=0;CATON=false;if(PETO[RS.pets.act]&&PETO[RS.pets.act].lb)PETO[RS.pets.act].lb.visible=false;
 const sisi=dl=>({hp:DHP,vh:DHP,ch:1,gd:!dl,g:'',n:0,q:false});
 const D={id,k,a,n:a.nick,l:duBaca(a).l,me:sisi(duluan),op:sisi(!duluan),turn:duluan?'me':'op',intro:true,step:false,ready:false,gone:0,wait:0,oe:0,ox:R_[0]-s*1.6,oz:R_[1],of:-face};
 a.dPA={k:'ready',t:0};
 B={D,m:{t:'duel',name:D.n,d:{lv:D.l,duel:true,say:[]},get g(){return D.a.g},bx:D.ox,bz:D.oz,lb:{visible:false}},hp:DHP,mx:DHP,stun:false,busy:true,turn:'intro',over:false,face,px,pz,mx0:D.ox,mz0:D.oz,side:s,myD:0,pt:new Map(),sid:k,mins:[],tgt:-1,aim:null,bt:0};
 DU.last=id;FQ.length=0;FT_=0;MA=null;PA={k:'ready',t:0};document.body.classList.add('inbattle');BUI.classList.add('on','duel');BUI.classList.remove('mins');$('bRes').classList.remove('on');$('bQ').classList.remove('on');camB.init=false;
 duKirim();bUI();banner('⚔️ DUEL!');SFX.crit();blog(`Duel persahabatan melawan <b>${esc(D.n)}</b>. ${duluan?'Kamu':'Lawan'} mulai duluan!`);at(1.5,()=>{D.intro=false})}

/* ---------- tampilan ---------- */
function duelUI(){const D=B.D,w=eqOf('w'),mg=w&&w.magic,lock=B.busy||B.turn!=='p'||B.over;
 $('bE').classList.remove('boss');$('bEi').textContent='⚔️';$('bEn').textContent=D.n;$('bEl').textContent='Lv '+D.l;const pc=v=>Math.max(0,v)/DHP*100+'%';
 $('bEh').style.width=$('bEg').style.width=pc(D.op.vh);$('bEt').textContent='❤️ '+Math.max(0,D.op.vh)+' / '+DHP;$('bSt').textContent=D.op.gd?'🛡️ Bertahan: seranganmu berikutnya hanya ½':'';$('bMin').style.display='none';
 $('bPh').style.width=$('bPg').style.width=pc(D.me.vh);$('bPt').textContent='❤️ '+Math.max(0,D.me.vh)+' / '+DHP;$('bPb').classList.toggle('low',D.me.vh<DHP*0.25);
 $('bPa').innerHTML='Lv<b>'+RS.lv+'</b>';$('bPn').textContent=MP.nick||'Ksatria';$('bPx').textContent='';$('bPty').style.display='';$('bPty').classList.remove('solo');$('bPty').textContent='Tenaga '+'⚡'.repeat(D.me.ch)+'·'.repeat(3-D.me.ch)+(D.me.gd?' · 🛡️ bertahan':'');
 const q=c=>BUI.querySelector(c);q('.atk i').textContent=w?w.ic:'👊';q('.atk span').textContent=w?'Serang':'Pukul';q('.sp i').textContent=mg?'✨':'💦';q('.sp span').textContent=mg?'Sihir':'Semprot';q('.sp em').textContent='2⚡';q('.po i').textContent='🛡️';q('.po span').textContent='Tahan';$('bPc').textContent='+'+DHEAL;
 BUI.querySelectorAll('.sk').forEach(b=>{const k=b.dataset.k;b.disabled=lock||(k==='sp'&&D.me.ch<2)||(k==='quiz'&&D.me.q)});
 const r=$('bRun');r.textContent='🏳️ Menyerah';r.disabled=B.over;$('bSk').style.visibility=r.style.visibility=B.over?'hidden':'';
 duelGilir()}
function duelGilir(){const D=B.D,tn=$('bTurn');tn.style.display=B.over?'none':'';tn.classList.toggle('m',B.turn==='m');
 tn.textContent=B.turn==='intro'?(D.intro?'⚔️ BERSIAP…':'Menyambungkan…'):D.step?'⚔️ …':B.turn==='p'?(QON?'💡 Jawab soalnya!':`GILIRANMU · ${Math.max(0,Math.ceil(DPICK-D.wait))}`):D.wait>14?`Menunggu ${D.n}… ${Math.max(0,Math.ceil(DLAMA-D.wait))}`:`GILIRAN ${D.n.toUpperCase()}`}
// tombol umum dikembalikan ke bentuk melawan monster
function duelUIReset(){BUI.classList.remove('duel');const q=c=>BUI.querySelector(c);q('.sp em').textContent='12⚡';q('.po i').textContent='🧪';q('.po span').textContent='Ramuan';$('bRun').textContent='🏃 Kabur'}

/* ---------- jurus ---------- */
const acakD=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function duelAct(k){const D=B.D;if(D.step||(k==='sp'&&D.me.ch<2)||(k==='quiz'&&D.me.q)){SFX.fail();return}
 if(k==='quiz'){openQuiz();QT=B.qt=DQUIZ;$('bQ').querySelector('h3').textContent='💡 JURUS PINTAR · jawab benar untuk serangan terkuat';return}
 if(k==='atk'){const cr=Math.random()<0.15;duelCatat('a',cr?acakD(21,27):acakD(14,18),cr)}else if(k==='sp')duelCatat('s',acakD(21,26),0);else duelCatat('p',0,0)}
function duelJawab(j,o){const D=B.D;setTimeout0(0.6,()=>{$('bQ').classList.remove('on');if(!B||B.D!==D||B.over)return;if(j!==0)blog(`Jawaban yang benar: <b>${o[0]}</b>`);duelCatat('q',j===0?acakD(24,30):0,j===0);if(j===0){RS.quizOk++;daily('quiz')}else banner(j<0?'⏰ WAKTU HABIS':'❌ KURANG TEPAT','r')})}
function duelCatat(t,d,f){const D=B.D;if(B.over||D.step||D.turn!=='me')return;D.me.g+=t+d.toString(36).padStart(2,'0')+(f?1:0);DU.out.g=D.me.g;duKirim();duelMain('me')}
// jalankan satu jurus dari catatan (milik sendiri maupun lawan)
function duelMain(who){const D=B.D,A=D[who],Z=D[who==='me'?'op':'me'],j=A.g.substr(A.n*4,4),t=j[0],f=j[3]==='1',raw=Math.min(DMAX[t],parseInt(j.slice(1,3),36)),nm=who==='me'?'Kamu':`<b>${esc(D.n)}</b>`;
 A.n++;D.step=true;D.wait=0;B.busy=true;A.gd=false;A.q=t==='q';A.ch=Math.max(0,Math.min(3,A.ch+(t==='p'?2:t==='s'?-1:1)));
 const tahan=Z.gd&&raw>0,dm=tahan?Math.ceil(raw/2):raw;if(raw){Z.hp-=dm;Z.gd=false}if(t==='p'){A.gd=true;A.hp=Math.min(DHP,A.hp+DHEAL)}bUI();
 const X=who==='me'?{me:1}:{a:D.a},Y=who==='me'?{a:D.a}:{me:1};
 const T=duelFx(t,X,Y,{f,mg:duMagic(X),sound:1,big:1},()=>{if(!B||B.D!==D)return;Z.vh=Z.hp;A.vh=A.hp;const at_=duPos(Y);
  if(t==='p'){floatTxt('+'+DHEAL+' ❤️','#4ade80',duPos(X).setY(-0.3));blog(`${nm} <b>bertahan</b> 🛡️: +${DHEAL} HP, serangan berikutnya hanya ½`)}
  else if(raw){floatTxt((f&&t==='a'?'KRITIS -':'-')+dm,f&&t==='a'?'#ffd23f':'#fff',at_.clone().setY(-0.3),f?1.5:1.15);if(f)HS=0.05;if(who==='op')hurtT=0.4;
   duPose(Y,tahan?'block':'hurt');if(tahan){SFX.block();shieldFX(duPos(Y).setY(1.1),duArah(Y,X))}else SFX.hurt();
   if(f&&t==='a')banner('KRITIS!');blog(`${nm}: ${{a:'⚔️ serangan',s:duMagic(X)?'✨ Sihir Bintang':'💦 Semprot Air',q:'💡 Jurus Pintar'}[t]} <b>-${dm}</b>${tahan?' · 🛡️ ditahan!':''}`)}
  else if(who==='op')blog(`${nm} mencoba 💡 Jurus Pintar, tapi jawabannya kurang tepat`);bUI()});
 at(T,()=>{if(!B||B.D!==D||B.over)return;Z.vh=Z.hp;A.vh=A.hp;D.step=false;
  if(Z.hp<=0)return duelUsai(who==='me'?'w':'l');
  if(D.me.n+D.op.n>=40)return duelUsai(D.me.hp===D.op.hp?'d':D.me.hp>D.op.hp?'w':'l','Waktu duel habis, HP terbanyak menang.');
  D.turn=who==='me'?'op':'me';duelGiliran()})}
function duelGiliran(){const D=B.D;D.wait=0;B.turn=D.turn==='me'?'p':'m';B.busy=D.turn!=='me';bUI()}

/* ---------- gerak & efek, dipakai petarung sendiri, lawan, dan yang ditonton ---------- */
const duAkar=X=>X.me?pl:X.a.g,duPos=X=>{const p=duAkar(X).position;return new THREE.Vector3(p.x,p.y+1.1,p.z)};
const duArah=(X,Y)=>duPos(Y).sub(duPos(X)).setY(0).normalize();
const duMagic=X=>{const id=X.me?RS.eq.w:X.a.isi&&X.a.isi.eq.w;return !!(id&&EQBY[id].magic)};
function duPose(X,k){if(X.me)PA={k,t:0};else X.a.dPA={k,t:0}}
function duTangan(X){const o=bodyPts(X.me?DIRI:X.a.H||{root:X.a.g,AD:X.a.ad,bd:X.a.body});return o.handR.clone().addScaledVector(o.fwd,0.3)}
function duelFx(t,X,Y,{f,mg,sound},kena){const s=sound?SFX2:null,fw=duArah(X,Y),tuju=()=>duPos(Y),senj=d=>{if(X.me){FW.on=true;setTimeout0(d,()=>{FW.on=false})}};
 if(t==='a'){duPose(X,'atk');senj(0.75);s&&s.swish();const p=duAkar(X).position;dustFX(p.x,p.z,4);setTimeout0(0.3,()=>{const q=tuju();slashFX(q.clone().addScaledVector(fw,-0.5),fw,f?0xffd23f:0xe0f2fe,f?1.3:1,X.me?1:-1);impactFX(q,f?0xffd23f:0xffffff,f?1.5:1);sound&&(f?SFX.crit:SFX.hit)();kena()});return 1.15}
 if(t==='s'){if(mg){duPose(X,'cast');senj(0.9);s&&s.charge();setTimeout0(0.32,()=>{sound&&SFX.magic();starFX(duTangan(X),tuju(),0.45,()=>{s&&s.boom();kena()})})}
  else{duPose(X,'spray');setTimeout0(0.18,()=>{s&&s.spray();waterFX(duTangan(X),tuju(),0.5);setTimeout0(0.42,()=>{splashFX(tuju());kena()})})}return 1.5}
 if(t==='q'){if(!f){duPose(X,'sad');sound&&SFX.fail();kena();return 1.3}duPose(X,'power');senj(1.1);sound&&SFX.benar();setTimeout0(0.35,()=>{const q=tuju();sound&&SFX.petir();pillarFX(q.x,q.z,mg?0xc084fc:0xffd23f);boltFX(q.clone().add(new THREE.Vector3(0,9,0)),q);boltFX(q.clone().add(new THREE.Vector3(0.6,9,0.3)),q)});
  setTimeout0(0.6,()=>{impactFX(tuju(),0xffe066,1.7);s&&s.boom();kena()});return 1.75}
 duPose(X,'block');sound&&SFX.block();shieldFX(duPos(X),fw);healFX(duAkar(X).position);setTimeout0(0.2,kena);return 1}

/* ---------- tubuh lawan (dipanggil rpgAv sebelum perlengkapan dipasang) ---------- */
function duelTubuh(a,H,dt){const u=duBaca(a),D=B&&B.D&&B.D.id===u.i&&u.i?B.D:null;a.H=H;if(D)D.a=a;const G=H.AD?H.AD.m:a.body;
 if(!D&&u.s!==2){if(a.dPA){a.lb.material.opacity=1;a.dPA=null;a.dj=null;G.rotation.x=0;if(!H.AD)a.body.position.y=0}return}
 // penonton: jurus baru di catatan → mainkan animasinya
 if(!D){const n=u.g.length/4;if(a.dk!==u.k){a.dk=u.k;a.dj=n}else if(n>a.dj){a.dj=n;const Z=duCari(u.t),d=Math.hypot(a.g.position.x-pl.position.x,a.g.position.z-pl.position.z);if(Z&&d<45){const j=u.g.slice(-4),raw=Math.min(DMAX[j[0]],parseInt(j.slice(1,3),36));
   duelFx(j[0],{a},{a:Z},{f:j[3]==='1',mg:duMagic({a}),sound:d<20&&!B},()=>{if(raw)Z.dPA={k:'hurt',t:0}})}}}
 if(!a.dPA)a.dPA={k:'ready',t:0};const P=poseHalus(a.dPH||(a.dPH={}),poseHitung(a.dPA,HS>0?dt*0.08:dt),dt);
 if(D){const fx_=Math.sin(D.of),fz_=Math.cos(D.of);a.g.position.set(D.ox+fx_*P.lunge,0,D.oz+fz_*P.lunge);a.g.rotation.y=D.of+P.twist}
 a.lb.material.opacity=D?0:1;// namanya sudah ada di bar HP
 G.rotation.x=P.lean;G.position.y=P.hop;
 if(H.AD){a.g.updateMatrixWorld(true);const y=a.g.rotation.y,r=new THREE.Vector3(Math.cos(y),0,-Math.sin(y));boneRot(tulang(H.AD,'upperarm_r'),r,P.arm);boneRot(tulang(H.AD,'lowerarm_r'),r,P.arm*0.12);boneRot(tulang(H.AD,'upperarm_l'),r,P.armL)}
 else poseLengan(a.body,P)}
const duAyun=a=>a.dPA&&/^(atk|power|cast)$/.test(a.dPA.k)?(d,o)=>d.copy(o.armR).cross(o.right).normalize().addScaledVector(o.armR,0.55):null;

/* ---------- selesai ---------- */
function duelSerah(){const D=B.D;if(B.over)return;if(!D.yakin){D.yakin=true;const r=$('bRun');r.textContent='Yakin menyerah?';setTimeout(()=>{if(B&&B.D===D&&!B.over){D.yakin=false;r.textContent='🏳️ Menyerah'}},3000);return}DU.out.e=1;duelUsai('l','Kamu menyerah.')}
function duelUsai(h,ket=''){const D=B.D,n=esc(D.n),op={a:D.a};B.over=true;B.busy=true;QON=false;$('bQ').classList.remove('on');DU.out.till=jamD()+4;duKirim();bUI();
 if(h==='w'){banner('🏆 MENANG!');PA={k:'cheer',t:0};duPose(op,'faint');SFX.menang();coinsFX(duPos(op),5)}else if(h==='l'){banner('KALAH TIPIS','r');PA={k:'faint',t:0};duPose(op,'cheer');SFX.kalah()}else{banner(h==='d'?'🤝 SERI!':'DUEL BERHENTI',h==='d'?'':'r');PA={k:'ready',t:0}}
 // hadiah: 5 duel pertama tiap hari penuh, sesudahnya kecil; duel yang terlalu singkat tidak dihitung
 let xp=0,ko=0;const sah=h!=='x'&&D.me.n>=3&&D.op.n>=2;if(sah){if(!RS.duel||RS.duel.d!==today())RS.duel={d:today(),n:0};const penuh=RS.duel.n++<5;xp=penuh?(h==='w'?30+RS.lv*6:15+RS.lv*3):5;ko=penuh?(h==='w'?15:6):0;RS.st.duel=(RS.st.duel||0)+1;if(h==='w')RS.st.duelw=(RS.st.duelw||0)+1;rsave(true)}
 setTimeout0(1.7,()=>{if(!B||B.D!==D)return;$('bRes').innerHTML=`<h2>${h==='w'?'🏆 Kamu menang!':h==='l'?'💪 Duel yang seru!':h==='d'?'🤝 Seri!':'📡 Duel berhenti'}</h2><p>${h==='w'?`Kamu mengalahkan <b>${n}</b>.`:h==='l'?`<b>${n}</b> menang kali ini. Kamu tidak kehilangan apa-apa.`:h==='d'?`Kamu dan <b>${n}</b> sama kuat.`:`Sambungan dengan <b>${n}</b> terputus.`}${ket?`<br><small>${ket}</small>`:''}</p>${sah?`<div class="rw"><span>✨ +${xp} XP</span>${ko?`<span>🪙 +${ko} koin</span>`:''}</div>${ko?'':'<p><small>Hadiah penuh untuk 5 duel pertama setiap hari.</small></p>'}`:h!=='x'?'<p><small>Duel terlalu singkat, jadi tidak ada hadiah.</small></p>':''}<div class="b2">${h!=='x'?'<button type="button" class="g" id="bLagi">🔁 Duel lagi</button>':''}<button type="button" id="bOk">Lanjut</button></div>`;
  $('bRes').classList.add('on');$('bOk').addEventListener('click',e=>{e.stopPropagation();fEnd()});if($('bLagi'))$('bLagi').addEventListener('click',e=>{e.stopPropagation();const id=D.id;DU.lagi=true;fEnd();DU.next=id});$('bOk').focus();
  if(sah){gainXP(xp);if(ko)addKoin(ko);rsave(true);achCheck()}})}
// dipanggil fEnd setelah layar tempur dibereskan
function duelTutup(D){duelUIReset();if(D.a.dPA)D.a.dPA={k:'ready',t:0};if(DU.out&&!DU.out.till)DU.out.till=jamD();if(DU.lagi){DU.lagi=false;return}const b=DU.back;DU.back=null;if(b){pl.position.set(b.x,b.y,b.z);pl.rotation.y=b.r;yaw=b.yaw}}

/* ---------- detak ---------- */
function duelTick(){const now=performance.now(),dw=Math.min(1,(now-DU.w)/1000);DU.w=now;// jam dinding, tetapi waktu saat game disembunyikan tidak dihitung
 if((DU.t+=dw)>=0.1){DU.t=0;if(!(B&&B.D))duelUndang();if(PANEL&&(PANEL.view||PANEL.tab)==='duel'){const s=duDaftar();if(s!==DU.sig)renderPanel()}}
 const D=B&&B.D;if(!D||B.over)return;const a=duCari(D.id),u=duBaca(a);
 if(u.s===2&&u.k===D.k&&u.t===DU.id){D.a=a;D.ready=true;D.gone=0;if(u.g.length>D.op.g.length&&u.g.startsWith(D.op.g))D.op.g=u.g;if(u.e)D.oe=u.e}else D.gone+=dw;
 if(D.intro||D.step)return;
 if(D.turn==='op'&&D.op.g.length>D.op.n*4){B.turn='m';return duelMain('op')}
 if(D.oe){return duelUsai(D.oe===1?'w':'l',D.oe===1?esc(D.n)+' menyerah.':'Kamu terlalu lama tidak menjawab.')}
 if(D.gone>10)return duelUsai('x');
 if(!D.ready)return;if(B.turn==='intro')duelGiliran();
 D.wait+=dw;if((D.ut=(D.ut||0)+dw)>0.3){D.ut=0;duelGilir()}
 if(D.turn==='me'){if(D.wait>DPICK&&!QON&&!B.busy)duelCatat('p',0,0)}
 else if(D.wait>DLAMA){DU.out.e=2;duelUsai('w',esc(D.n)+' terlalu lama tidak menjawab.')}}

/* ---------- tab Duel di Tas ---------- */
const duDaftar=()=>[...MP.av.values()].map(a=>{const u=duBaca(a);return [a.nick,u.i,u.l,u.b,u.s].join()}).join('|')+(MP.ch?1:0);
function pDuel(){DU.sig=duDaftar();const n=RS.st.duel||0,w=RS.st.duelw||0,L=[...MP.av.values()],hr=RS.duel&&RS.duel.d===today()?Math.min(5,RS.duel.n):0;
 return `<h3>⚔️ Ajak pemain online</h3>${L.length?L.map(a=>{const u=duBaca(a),st=!u.i?'Memakai game versi lama, perlu muat ulang':u.b===2?'Tidak menerima duel':u.s===2?'Sedang berduel':u.b?'Sedang sibuk':'Siap diajak';return `<div class="it ${u.i&&!u.b?'':'lock'}"><span class="ic">🧒</span><span class="tx"><b>${esc(a.nick)}${u.l?' · Lv '+u.l:''}</b><small>${st}</small></span><button class="rbtn" data-a="duel" data-v="${u.i||''}" ${u.i&&!u.b?'':'disabled'}>Tantang</button></div>`}).join(''):`<p class="s">${MP.ch?'Belum ada pemain lain yang online. Bagikan link game ke temanmu, lalu tantang mereka di sini.':'Belum tersambung ke multiplayer.'}</p>`}
 <h3>Catatanmu</h3><div class="stg"><div>🏆 Menang<b>${w}</b></div><div>⚔️ Total duel<b>${n}</b></div></div><p class="s">Hadiah penuh hari ini: ${hr}/5 duel.</p>
 <h3>Aturan</h3><p class="s">Semua pemain punya ${DHP} HP dan kekuatan yang sama, jadi level rendah pun bisa menang. Yang kalah tidak kehilangan apa-apa.<br>⚔️ <b>Serang</b>: 14–18, kadang kritis. 💦 <b>Semprot/Sihir</b>: 21–26, butuh 2 ⚡. 💡 <b>Jurus Pintar</b>: 24–30 kalau jawabanmu benar, tidak bisa dua kali berturut-turut. 🛡️ <b>Tahan</b>: +${DHEAL} HP, ⚡ lebih banyak, serangan berikutnya hanya ½.</p>
 <div class="it"><span class="ic">${RS.duelOff?'🔕':'🔔'}</span><span class="tx"><b>Terima ajakan duel: ${RS.duelOff?'mati':'nyala'}</b><small>Kalau mati, pemain lain tidak bisa mengajakmu.</small></span><button class="rbtn g" data-a="duelset">${RS.duelOff?'Nyalakan':'Matikan'}</button></div>`}
