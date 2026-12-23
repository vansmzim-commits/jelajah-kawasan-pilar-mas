/* ---------- server main bareng (src/main-server) ----------
   Alamatnya dibaca dari server.json, jadi server bisa dinyalakan, dipindah, atau dimatikan tanpa merilis game.
   url kosong, server mati, atau penuh: kembali ke cara lama, HP langsung ke HP (p2pRoom). */
const SRVL=['s','d','w','f','u','k']; // keadaan yang sering berubah; isian lain dianggap penampilan
function srvSambung(url){return new Promise((ok,no)=>{let ws;try{ws=new WebSocket(url)}catch(e){return no(e)}
 const t=setTimeout(()=>{ws.onclose=null;ws.close();no(new Error('lama'))},8000);
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.i){clearTimeout(t);ws.onclose=ws.onmessage=null;ok({ws,id:m.i})}};
 ws.onclose=()=>{clearTimeout(t);no(new Error('ditolak'))}})}
function srvKanal(url,awal){let ws=null,id=0,mine={},kirimP='',kirimL='',kirimH='',tm=0,akhir=0,total=1,tutup=false,ulang=0,maks=0,mic=null,onS=null;
 const peers=new Map(),subs=[],chat=[],pcs=new Map();
 const snap=()=>[{peer:'me',sameTab:true,kind:'viewer',presence:mine},...[...peers].filter(([,v])=>v.p&&v.c).map(([k,v])=>({peer:k,sameTab:false,kind:'viewer',presence:v}))];
 const fire=()=>{const p=snap();subs.forEach(f=>{try{f({peers:p})}catch(e){console.warn(e)}})};
 const kirim=o=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify(o))};
 const lihat=()=>window.__lihat?window.__lihat():20;
 // hanya bagian yang berubah yang dikirim; posisi paling cepat tiap 110 ms, kejadian penting tiap 50 ms
 const dorong=()=>{tm=0;if(!ws||ws.readyState!==1||!mine.p)return;const o={},L={},H={};let n=0;
  for(const k in mine)if(!/^[pra]$/.test(k))(SRVL.includes(k)?L:H)[k]=mine[k];
  const P=[...mine.p,mine.r,mine.a],a=JSON.stringify(P),b=JSON.stringify(L),c=JSON.stringify(H);
  if(a!==kirimP){kirimP=a;o.p=P;n=1}if(b!==kirimL){kirimL=b;o.L=L;n=1}if(c!==kirimH){kirimH=c;o.H=H;n=1}
  if(maks!==lihat()){o.m=maks=lihat();n=1}if(n){akhir=performance.now();kirim(o)}};
 const jadwal=penting=>{const j=Math.max(0,(penting?50:110)-(performance.now()-akhir));if(tm){if(!penting)return;clearTimeout(tm)}tm=setTimeout(dorong,j)};
 const pasang=s=>{ws=s.ws;id=s.id;kirimP=kirimL=kirimH='';maks=0;ulang=0;ws.onmessage=terima;ws.onclose=putus;dorong()};
 const terima=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
  if(m.u){total=m.o;for(const[k,P,L,H]of m.u){const v=Object.assign({},peers.get(k));if(P){v.p=P.slice(0,3);v.r=P[3];v.a=P[4]}if(L)Object.assign(v,L);if(H)Object.assign(v,H);peers.set(k,v)}
   for(const k of m.x||[])peers.delete(k);fire()}
  if(m.c)chat.forEach(f=>f(m.c));if(m.v)suaraTerima(m.v[0],m.v[1])};
 const putus=()=>{ws=null;peers.clear();total=1;[...pcs.keys()].forEach(k=>suaraTutup(k));if(tutup)return;fire();mpStatus('Multiplayer terputus, menyambung lagi…');
  const lagi=()=>{if(tutup)return;srvSambung(url).then(s=>{if(tutup)return s.ws.close();pasang(s);mpStatus('Tersambung. Semua pemain otomatis masuk dunia yang sama.')}).catch(coba)},
   coba=()=>{setTimeout(lagi,Math.min(15000,1000*2**ulang++)*(.6+Math.random()*.8))};coba()};
 /* Suara: HP yang mikrofonnya menyala menyambung langsung ke paling banyak 6 pemain terdekat. */
 const jarak=k=>{const v=peers.get(k);return v&&v.p&&mine.p?Math.hypot(v.p[0]-mine.p[0],v.p[2]-mine.p[2]):1e9};
 function suaraTutup(k,kabari){const s=pcs.get(k);if(!s)return;pcs.delete(k);s.pc.close();if(kabari)kirim({v:[k,{x:1}]});const a=MP.aud.get(k);if(a){a.remove();MP.aud.delete(k)}}
 function suaraBuka(k){let s=pcs.get(k);if(s)return s;const pc=new RTCPeerConnection({iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}]});
  s={pc,buat:false,abai:false};pcs.set(k,s);
  pc.onnegotiationneeded=async()=>{try{s.buat=true;await pc.setLocalDescription();kirim({v:[k,{d:pc.localDescription.type,s:pc.localDescription.sdp}]})}catch(e){}finally{s.buat=false}};
  pc.onicecandidate=e=>{if(e.candidate)kirim({v:[k,{k:e.candidate.toJSON()}]})};
  pc.ontrack=e=>onS&&onS(e.streams[0]||new MediaStream([e.track]),k);
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed')suaraTutup(k,true)};
  if(mic)mic.getTracks().forEach(t=>pc.addTrack(t,mic));return s}
 async function suaraTerima(k,m){if(m.x)return suaraTutup(k);if(!pcs.has(k)&&(m.d!=='offer'||pcs.size>=12))return;const s=suaraBuka(k),pc=s.pc;
  try{if(m.d){const tabrak=m.d==='offer'&&(s.buat||pc.signalingState!=='stable');s.abai=tabrak&&id<k;if(s.abai)return;
    await pc.setRemoteDescription({type:m.d,sdp:m.s});if(m.d==='offer'){await pc.setLocalDescription();kirim({v:[k,{d:pc.localDescription.type,s:pc.localDescription.sdp}]})}}
   else if(m.k)try{await pc.addIceCandidate(m.k)}catch(e){if(!s.abai)throw e}}catch(e){console.warn('suara',e)}}
 const suaraCek=()=>{for(const k of[...pcs.keys()])if(jarak(k)>85)suaraTutup(k,true);
  if(mic&&ws)[...peers.keys()].map(k=>[jarak(k),k]).filter(q=>q[0]<65).sort((a,b)=>a[0]-b[0]).slice(0,6).forEach(q=>{if(pcs.size<6)suaraBuka(q[1])})};
 const iv=setInterval(()=>{suaraCek();if(maks!==lihat())jadwal()},2000);
 pasang(awal);
 return{total:()=>total,peers:snap,
  presence:p=>{const l=mine;mine=Object.assign({},mine,p);let penting=!l.p;for(const k of SRVL)if(JSON.stringify(l[k])!==JSON.stringify(mine[k]))penting=true;jadwal(penting);return Promise.resolve()},
  sendChat:d=>kirim({c:d}),onChat:f=>{chat.push(f);return()=>{const i=chat.indexOf(f);if(i>=0)chat.splice(i,1)}},
  addMic:m=>{mic=m;pcs.forEach(s=>m.getTracks().forEach(t=>s.pc.addTrack(t,m)));suaraCek()},onStream:f=>{onS=f;return()=>{onS=null}},
  onPeers:f=>{subs.push(f);setTimeout(fire,0);return()=>{const i=subs.indexOf(f);if(i>=0)subs.splice(i,1)}},
  leave:()=>{tutup=true;clearInterval(iv);clearTimeout(tm);[...pcs.keys()].forEach(k=>suaraTutup(k));if(ws)ws.close();return Promise.resolve()}}}
async function mainRoom(){let url='',p2p=null,jaga=0;
 try{const r=await fetch('server.json?t='+Date.now(),{cache:'no-store'});if(r.ok)url=String((await r.json()).url||'')}catch(e){}
 if(!/^wss:\/\/|^ws:\/\/localhost[:/]/.test(url))return p2pRoom();
 // selama memakai cara lama, server dicoba lagi tiap 30-45 detik supaya semua kembali ke satu dunia (tidak saat bertarung atau berduel)
 const pantau=()=>{clearTimeout(jaga);jaga=setTimeout(async()=>{const u=window.__duel&&window.__duel();if(window.__fp&&window.__fp()||u&&(u.s===1||u.s===2))return pantau();
  try{(await srvSambung(url)).ws.close();mpJoin()}catch(e){pantau()}},30000+Math.random()*15000)};
 return{join:async n=>{for(let i=0;i<2;i++)try{return srvKanal(url,await srvSambung(url))}catch(e){}
  p2p=p2p||await p2pRoom();pantau();return p2p.join(n)}}}
