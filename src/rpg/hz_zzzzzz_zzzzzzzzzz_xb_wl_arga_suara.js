/* =====================================================================
   SUARA PLANET ARGA — Lagu Penetas, musik jelajah dua suku, suara naga, siulan, dan suara alam Teluk Seribu Menara.
   Panduan dan not lengkapnya: docs/ras/arga-suara.md.
   Musik, siulan, dan cadangan semua bunyi dibuat di HP saat pemain tiba, seperti gamelan Arunala (arBuf).
   Suara naga, sayap, dan alam memakai rekaman ElevenLabs bila audio/arga.json ada (agsRekam).
   Tombol suara tetap berlaku: musik lewat G_.duck (Musik latar), suara naga lewat G_.ef dan alam lewat G_.sua (Efek & suasana).
   Lagu Penetas (AGSP separuh Pawana, AGSN separuh Ranu): 16 birama 3/4. Separuh tinggi dan separuh rendah saling mengisi; birama 13-16
     ("langit turun, laut naik") baru terdengar setelah dua suku bernyanyi bersama (langkah cerita > 8), atau di kegiatan penetas dan pesta.
   Musik jelajah: satu jam ketukan untuk semua lapis (P Pawana, R Ranu, B bersama, G Mbah Gending, J jelaga); berpindah pulau hanya
     mengubah keras tiap lapis, jadi tidak pernah putus atau bertabrakan nada.
   Dipakai berkas lain: agsNaga(jenis, benda atau [x,y,z], {v,r,t}) jenis 'sembrani' | 'bahari' | 'rukun'; agsSiul(k, tempat);
     AGS.selam=true/false memaksa suara bawah air (tanpa itu: kamera di bawah muka air laguna). Uji: window.__ags.
   ===================================================================== */
const AGS={rk:0,rg:{},L:{},B:{},antre:[],minta:{},alam:null,mus:null,naga:[],bisu:0,selam:null,q:0,air:0,T:0,jeda:9,siulT:{},kini:false,lepas:0};
const AGSR=22050,AGSK=6.28318531;

/* ---------- bengkel bunyi: dicicil sedikit per bingkai supaya game tidak tersendat ---------- */
// satu gelombang dari kekuatan nada-nada harmoniknya, dibaca dengan agsBc(tabel, fase)
const agsTb=A=>{const n=1024,d=new Float32Array(n+1);let m=0;for(let i=0;i<=n;i++){let v=0;A.forEach((a,k)=>{if(a)v+=a*Math.sin(i/n*AGSK*(k+1))});d[i]=v;m=Math.max(m,Math.abs(v))}for(let i=0;i<=n;i++)d[i]/=m;return d};
const agsBc=(T,p)=>{p=(p-Math.floor(p))*1024;const i=p|0;return T[i]+(T[i+1]-T[i])*(p-i)};
// saringan kecil: keluaran pita sekitar f; o.l = bagian rendah
const agsSv=()=>{let l=0,b=0;const o=(x,f,q)=>{const g=2*Math.sin(Math.PI*Math.min(f,3300)/AGSR);l+=g*b;b+=g*(x-l-q*b);o.l=l;return b};return o};
// garis patah [[detik, nilai], ...]
const agsGr=(L,t)=>{if(t<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(t<L[i][0]){const[a,b]=L[i-1],[c,d]=L[i],k=(t-a)/(c-a);return b+(d-b)*k*k*(3-2*k)}return L[L.length-1][1]};
const agsAc=()=>Math.random()*2-1;
function*agsIsi(D,f){const n=AGSR*D|0,d=new Float32Array(n);let m=0;for(let i=0;i<n;i++){const v=f(i/AGSR);d[i]=v;if(v>m)m=v;else if(-v>m)m=-v;if((i&1023)===1023)yield}const k=.9/(m||1),e=Math.min(n,400);for(let i=0;i<n;i++)d[i]*=k*(n-i<e?(n-i)/e:1);return d}
const agsHz=m=>440*Math.pow(2,(m-69)/12);
// suling bambu: tiupan awal, desis napas, getar yang datang belakangan
const agsSuling=m=>{const f=agsHz(m),T=agsTb([1,.34,.13,.05,.02]),N=agsSv(),N2=agsSv();let p=0;return[2.8,t=>{const g=Math.min(1,Math.max(0,(t-.28)/.5)),s=Math.sin(AGSK*5.1*t);p+=f*(1+.0055*g*s-.028*Math.exp(-t/.035))/AGSR;const n=agsAc(),e=Math.min(1,t/.05);return e*(1+.09*g*s)*agsBc(T,p)+(.05*e+.3*Math.exp(-t/.035))*N(n,f*2,.35)+.05*e*N2(n,Math.min(3200,f*3.1),.5)}]};
// tiga penyanyi: mulai bergumam lalu membuka mulut; F = letak dengung rongga mulut [hz, lebar, kuat]
const agsSwara=(m,F,D=3.1)=>{const f=agsHz(m),n=Math.min(40,9000/f|0),B=(L,s)=>agsTb(Array.from({length:n},(_,k)=>{const h=(k+1)*f;let v=.012;L.forEach(([a,b,g])=>v+=g*Math.exp(-(((h-a)/b)**2)));return v/Math.pow(k+1,s)})),T0=B([[260,170,1]],.9),T1=B(F,.55),N=agsSv(),
  O=[[-.0042,4.8,0,.36],[0,5.25,.025,.4],[.0037,5.6,.055,.33]].map(([d,r,w,a],i)=>({d,r,w,a,p:i*.31}));return[D,t=>{const o=Math.min(1,t/.22),k=o*o*(3-2*o),g=Math.min(1,t/.7);let v=0;for(const q of O){if(t<q.w)continue;q.p+=f*(1+q.d+.0085*g*Math.sin(AGSK*q.r*t+q.a*20))/AGSR;v+=q.a*Math.min(1,(t-q.w)/.09)*(agsBc(T0,q.p)*(1-k)+agsBc(T1,q.p)*k)}return v+.035*N(agsAc(),F[0][0],.4)*k}]};
const AGSF={tinggi:[[560,210,1],[1150,260,.5],[2900,420,.16]],rendah:[[430,170,1],[820,190,.55],[2450,350,.12]]};
const agsPukul=(P,D,f,ketuk=.12)=>{let N=agsSv();return[D,t=>{let v=0;for(const[r,a,q]of P)v+=a*Math.sin(AGSK*f*r*(t+.0006*Math.exp(-t/.02)))*Math.exp(-q*t);return v*Math.min(1,t*500)+ketuk*N(agsAc(),900,.6)*Math.exp(-t/.008)}]};
// suara naga: pita suara bergetar kasar yang disaring rongga mulut yang membuka dan menutup
const agsRaung=(D,F,M,E,{kasar=.5,G=31,napas=.25,sub=.5,h=24,dua=0}={})=>{const T=agsTb(Array.from({length:h},(_,k)=>1/Math.pow(k+1,.95))),A=agsSv(),B=agsSv();let p=Math.random(),j=0;return[D,t=>{j+=.004*(agsAc()-j*.6);const f=agsGr(F,t)*(1+j);p+=f/AGSR;let s=agsBc(T,p)+sub*agsBc(T,p*.5)+(dua?dua*agsBc(T,p*1.5):0);s*=1-kasar*(.5+.5*Math.sin(AGSK*G*t+2*Math.sin(AGSK*3.1*t)));const x=s+napas*agsAc(),m=agsGr(M,t),a=A(x,m,.24);return Math.tanh(1.3*(a+.55*B(x,m*2.45,.22)+.3*A.l))*agsGr(E,t)}]};
const agsSiulan=N=>{const J=[];let w=.02;N.forEach(([m,d])=>{J.push([w,agsHz(m)],[w+d-.035,agsHz(m)]);w+=d});const D=w+.22,B=agsSv();let p=0;const E=[[0,0]];w=.02;N.forEach(([,d],i)=>{E.push([w+.03,1],[w+d*.7,.85],[w+d-.012,i<N.length-1?.3:.8]);w+=d});E.push([w+.16,0]);return[D,t=>{const f=agsGr(J,t);p+=f*(1+.004*Math.sin(AGSK*6*t))/AGSR;const e=agsGr(E,t);return e*(Math.sin(AGSK*p)+.05*Math.sin(AGSK*2*p)+.16*B(agsAc(),Math.min(3200,f),.2))}]};
// siulan pribadi tiap penunggang: empat nada, tidak ada yang sama
const AGSW={layang:[[83,.17],[88,.2],[85,.15],[90,.42]],selam:[[85,.3],[81,.26],[83,.22],[78,.5]],kemuning:[[90,.36],[88,.18],[83,.18],[88,.55]],sangga:[[78,.42],[81,.3],[76,.3],[78,.62]],garang:[[88,.13],[88,.13],[81,.2],[85,.4]],pemain:[[81,.2],[85,.2],[88,.2],[93,.5]]};
const AGSB_={
 ...Object.fromEntries([69,76,83].map(m=>['suling'+m,()=>agsSuling(m)])),...Object.fromEntries([71,76,81].map(m=>['tinggi'+m,()=>agsSwara(m,AGSF.tinggi)])),...Object.fromEntries([45,54,61].map(m=>['rendah'+m,()=>agsSwara(m,AGSF.rendah,m<50?4.2:3.1)])),
 bonang57:()=>agsPukul([[1,1,2.1],[1.004,.5,1.9],[1.51,.24,4],[2.02,.32,3.4],[2.98,.12,7],[4.12,.05,12]],2.4,220),
 bambu69:()=>agsPukul([[1,1,8.5],[2.02,.08,15],[3.03,.22,24],[5.2,.06,40]],.75,440,.35),
 dung:()=>{let p=0,q=0;return[.75,t=>{p+=(64+96*Math.exp(-t/.034))/AGSR;let v=Math.tanh(2.4*Math.sin(AGSK*p)*Math.exp(-t/.17));if(t>.045){const u=t-.045;q+=(270+1500*u)/AGSR;v+=.42*Math.sin(AGSK*q)*Math.exp(-u/.045)}return v}]},
 tak:()=>{const N=agsSv();return[.26,t=>1.6*N(agsAc(),1450,.35)*Math.exp(-t/.02)+.7*Math.sin(AGSK*395*t)*Math.exp(-t/.04)]},
 rebana:()=>{const N=agsSv();let p=0;return[.85,t=>{p+=(84+58*Math.exp(-t/.022))/AGSR;return Math.tanh(2.2*Math.sin(AGSK*p)*Math.exp(-t/.2))+.8*N(agsAc(),820,.5)*Math.exp(-t/.03)}]},
 plung:()=>{let p=0;return[.4,t=>{p+=(470+7200*t*Math.exp(-t/.09))/AGSR;return Math.sin(AGSK*p)*Math.min(1,t*300)*Math.exp(-t/.06)}]},
 letup:()=>{const N=agsSv();return[.07,t=>N(agsAc(),2600,.4)*Math.exp(-t/.009)]},
 pecah:()=>{const N=agsSv(),K=[0,.09,.15,.31,.36,.4,.62,.65];return[1,t=>{let v=0;K.forEach((w,i)=>{if(t>=w)v+=(1+i*.12)*Math.exp(-(t-w)/.012)});return v*N(agsAc(),2100+700*Math.sin(t*40),.4)}]},
 sembrani0:()=>agsRaung(1.65,[[0,150],[.2,238],[.6,268],[1.05,182],[1.65,112]],[[0,380],[.45,860],[1,640],[1.65,340]],[[0,0],[.09,.8],[.5,1],[1,.7],[1.65,0]],{kasar:.55}),
 sembrani1:()=>agsRaung(1.05,[[0,225],[.12,318],[.36,205],[.46,240],[.6,345],[1.05,190]],[[0,480],[.14,980],[.36,460],[.62,1050],[1.05,420]],[[0,0],[.05,1],[.28,.6],[.4,.04],[.47,.1],[.56,1],[.8,.5],[1.05,0]],{kasar:.35,G:38,napas:.32}),
 sembrani2:()=>agsRaung(2.4,[[0,205],[.35,392],[1.2,428],[1.8,330],[2.4,226]],[[0,420],[.5,900],[1.5,780],[2.4,400]],[[0,0],[.16,.8],[.9,1],[1.7,.6],[2.4,0]],{kasar:.2,G:9,napas:.2,sub:.3}),
 bahari0:()=>agsRaung(3.8,[[0,72],[.9,121],[2,99],[2.9,150],[3.8,90]],[[0,210],[1,430],[2,300],[2.9,560],[3.8,230]],[[0,0],[.5,.8],[1.7,.75],[2.8,1],[3.8,0]],{kasar:.16,G:5.4,napas:.05,sub:.35,h:30,dua:.28}),
 bahari1:()=>agsRaung(2.1,[[0,112],[.45,157],[1.2,128],[2.1,82]],[[0,240],[.5,520],[2.1,220]],[[0,0],[.2,1],[1.1,.8],[2.1,0]],{kasar:.22,G:6.2,napas:.06,sub:.3,h:30,dua:.24}),
 // Si Rukun mendengar dua lagu sekaligus, jadi suaranya dua nada berjarak kwint
 rukun0:()=>agsRaung(.58,[[0,430],[.14,700],[.32,610],[.58,840]],[[0,800],[.2,1500],[.58,1200]],[[0,0],[.04,1],[.24,.6],[.36,.95],[.58,0]],{kasar:.1,G:24,napas:.08,sub:0,h:7,dua:.7}),
 rukun1:()=>agsRaung(.95,[[0,480],[.2,560],[.26,540],[.44,660],[.5,620],[.95,860]],[[0,900],[.3,1500],[.95,1300]],[[0,0],[.04,1],[.17,.1],[.26,1],[.4,.1],[.52,1],[.7,.7],[.95,0]],{kasar:.05,G:20,napas:.06,sub:0,h:7,dua:.7}),
 rukun2:()=>agsRaung(1.3,[[0,265],[.6,300],[1.3,235]],[[0,600],[.6,900],[1.3,600]],[[0,0],[.15,1],[.9,.8],[1.3,0]],{kasar:.85,G:23,napas:.12,sub:.2,h:12,dua:.4}),
 kepak:()=>{const N=agsSv(),F=[[0,170],[.1,560],[.28,300],[.66,140]],E=[[0,0],[.085,1],[.2,.5],[.66,0]];let p=0;return[.66,t=>{p+=(48+40*Math.exp(-t/.08))/AGSR;return N(agsAc(),agsGr(F,t),.95)*agsGr(E,t)*(1-.28*Math.sin(AGSK*37*t))+.3*Math.sin(AGSK*p)*Math.exp(-(((t-.1)/.07)**2))}]},
 kibas:()=>{const N=agsSv(),F=[[0,420],[.28,1700],[1.1,480]],E=[[0,0],[.22,1],[.5,.5],[1.1,0]];return[1.1,t=>N(agsAc(),agsGr(F,t)*(1+.25*Math.sin(t*71)*Math.sin(t*43)),.7)*agsGr(E,t)]},
 ...Object.fromEntries(Object.keys(AGSW).map(k=>['siul-'+k,()=>agsSiulan(AGSW[k])]))};
function agsMinta(k,dulu){if(AGS.B[k]||AGS.minta[k]||!AGSB_[k])return;AGS.minta[k]=1;const[D,f]=AGSB_[k]();AGS.antre[dulu?'unshift':'push']({k,g:agsIsi(D,f)})}
function agsKerja(ms){const t0=performance.now();while(AGS.antre.length&&performance.now()-t0<ms){const q=AGS.antre[0],h=q.g.next();if(!h.done)continue;if(!AGS.B[q.k]){const b=AC.createBuffer(1,h.value.length,AGSR);b.getChannelData(0).set(h.value);AGS.B[q.k]=b}AGS.antre.splice(AGS.antre.indexOf(q),1)}}
const agsBuf=k=>AGS.B[k]||(agsMinta(k,true),null);
// rekaman ElevenLabs (audio/arga.json, dibuat src/suara/arga.py) dimuat saat tiba dan menggantikan bunyi buatan kode yang senama;
//   tanpa berkasnya, atau bila gagal dimuat, semua tetap memakai bunyi buatan kode. AGS.rg = jumlah ragam tiap jenis, AGS.L = suara alam berputar
function agsRekam(){if(AGS.rk||!SUARA_REKAM)return;AGS.rk=1;ambil('arga.json').then(r=>r.json()).then(j=>{const N={};Object.keys(j.p).forEach(k=>{const a=k.replace(/\d+$/,'');(N[a]=N[a]||[]).push(k)});
  for(const a in N)Promise.all(N[a].sort().map(k=>decode(bita(j.p[k])))).then(B=>{B.forEach((b,i)=>AGS.B[a+i]=b);AGS.rg[a]=B.length}).catch(()=>{});
  Promise.all(Object.keys(j.l).map(k=>decode(bita(j.l[k].d)).then(b=>AGS.L[k]={b,s:j.l[k]}).catch(()=>{}))).then(()=>{if(AGS.alam&&Object.keys(AGS.L).length){const A=AGS.alam;Object.keys(A.v).forEach(k=>agsSet(A,k,0,.5));setTimeout(()=>{if(AGS.alam===A)agsLepas()},500)}})}).catch(()=>{})}
// kepak dan kibas boleh punya beberapa ragam rekaman
const agsRagam=k=>AGS.rg[k]?k+(Math.random()*AGS.rg[k]|0):k;

/* ---------- memainkan bunyi ---------- */
const agsArah=(x,z)=>{const e=cam.matrixWorld.elements,a=x-cam.position.x,b=z-cam.position.z,l=Math.hypot(a,b);return l<1?0:(a*e[0]+b*e[2])/l*Math.min(1,l/12)*.75};
const agsPan=(ke_,p)=>{if(!p||!AC.createStereoPanner)return ke_;const q=AC.createStereoPanner();q.pan.value=Math.max(-1,Math.min(1,p));q.connect(ke_);return q};
function agsMain(k,{v=1,r=1,w=0,pan=0,ke:J,lp=0}={}){if(!AC||AC.state!=='running'||v<.004)return null;const b=agsBuf(agsRagam(k));if(!b)return null;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;let o=s;if(lp){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;s.connect(f);o=f}o.connect(g);g.connect(agsPan(J||G_.ef,pan));s.start(Math.max(AC.currentTime,w));return{s,g}}
// satu nada: alat k, not m (69 = A4), mulai w, lama d detik; alat pukul meluruh sendiri
const AGSD={suling:[69,76,83],tinggi:[71,76,81],rendah:[45,54,61],bonang:[57],bambu:[69]},AGSU={suling:[.02,.07],tinggi:[.05,.16],rendah:[.07,.2]};
function agsNot(k,m,w,d,v,J,pan){const D=AGSD[k];let a=D[0];D.forEach(q=>{if(Math.abs(q-m)<Math.abs(a-m))a=q});const q=agsMain(k+a,{v,r:Math.pow(2,(m-a)/12),w,pan,ke:J});if(!q)return;const U=AGSU[k];if(!U)return;const t=Math.max(AC.currentTime,w),G=q.g.gain;G.value=0;G.setValueAtTime(0,t);G.linearRampToValueAtTime(v,t+U[0]);G.setValueAtTime(v,t+Math.max(U[0],d-.04));G.setTargetAtTime(0,t+Math.max(U[0],d-.04),U[1]);q.s.stop(t+d+U[1]*7)}

/* ---------- Lagu Penetas: [ketuk, lama, not], satu ketuk = seperempat, 48 ketuk ---------- */
const AGSP=[[0,1,71],[1,1,76],[2,1,78],[3,2,81],[5,1,78], [12,1,71],[13,1,76],[14,1,78],[15,2,83],[17,1,81], [24,1,81],[25,1,78],[26,1,76],[30,1,78],[31,1,76],[32,1,73], [36,2,76],[38,1,78],[39,1,81],[40,1,78],[41,1,76],[42,2,73],[44,1,71],[45,3,69]];
const AGSN=[[6,2,61],[8,1,64],[9,3,59], [18,2,64],[20,1,61],[21,3,54], [27,1,54],[28,1,57],[29,1,59],[33,1,57],[34,1,59],[35,1,61], [36,2,61],[38,1,59],[39,1,57],[40,1,59],[41,1,61],[42,2,64],[44,1,64],[45,3,57]];
// sela di antara lagu: suling bebas Pawana dan gong kecil Ranu
const AGSV={P:[[[0,3,81],[3,1.5,83],[4.5,.5,81],[5,1,78],[6,3,76],[12,1,73],[13,1,76],[14,1,78],[15,3,81],[18,1.5,83],[19.5,1.5,81],[21,3,78],[27,.5,76],[27.5,.5,78],[28,2,81],[30,1,88],[31,1,85],[32,1,83],[33,3,81],[39,1,78],[40,1,76],[41,1,73],[42,4,76]],[[0,5,76],[6,5,83],[12,2,81],[14,4,78],[24,5,85],[30,2,83],[32,4,78],[38,5,76]]],
 R:[[[0,2,57],[2,1,59],[3,3,61],[6,2,64],[8,1,61],[9,3,59],[15,1,54],[16,1,57],[17,1,59],[18,3,57],[24,2,61],[26,1,64],[27,3,66],[30,1,64],[31,1,61],[32,1,59],[33,3,61],[39,2,59],[41,1,57],[42,4,54]],[[0,3,57],[6,3,61],[12,3,59],[18,3,54],[24,3,57],[30,3,64],[36,3,61],[42,3,57]]]};
// iringan tiap birama: [nada dasar, tiga nada petikan]
const AGSC=(E,F,A,B)=>[E,F,A,B,E,B,A,F,A,F,A,E,A,F,E,A],AGSH=AGSC([40,[64,71,76]],[42,[66,69,73]],[45,[69,73,76]],[47,[66,71,76]]);
const agsBus=()=>{if(AGS.mus&&AGS.mus.ac===AC)return AGS.mus;const g=(v,ke_)=>{const q=AC.createGain();q.gain.value=v;q.connect(ke_);return q},f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=9000;const M=AGS.mus={ac:AC,f,w:0,i:0,k:{},dgr:0};M.ut=g(0,G_.duck);f.connect(M.ut);
 // ruang bergema: hanya di HP yang kuat
 if(!HEMAT&&!GFX.r){const R_=AC.sampleRate,n=R_*1.7|0,b=AC.createBuffer(2,n,R_)/* laju harus sama dengan AC */;for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){l+=(.5-.35*i/n)*Math.min(1,22050/R_)*(agsAc()-l);d[i]=l*Math.exp(-i/n*5)*Math.min(1,i/300)}}const C=AC.createConvolver();C.buffer=b;M.gema=g(.34,C);C.connect(f)}
 ['P','R','B','G','J'].forEach(k=>{M[k]=g(0,f);M.k[k]=0;if(M.gema&&k!=='J')M[k].connect(M.gema)});return M};
const agsLagu=(L,s,f)=>{for(const n of L)if(n[0]===s)f(n[1],n[2])};
// satu setengah ketuk musik jelajah. i = setengah ketuk ke berapa, L = lama satu ketuk
function agsKetuk(M,i,w,L){const x=i%96,s=x/2,br=(x/6|0)%16,b=x%6,n=(i/96|0)%4,[d,T]=AGSH[br],a=rmS(ARGA).a,utuh=a>8,on=k=>M.k[k]>.02,sm=AGM.on,h=L/2,tema=n%2===0,l4=s>=36&&!utuh;
 if(on('P')){const J=M.P,p=sm==='balap';
  if(p||n<3||b%2===0)agsNot('bambu',T[[0,1,2,1,2,1][b]]+(br%4===3&&b>3?12:0),w,0,(b?.075:.12)*(p?1.3:1),J,.25);
  if(b===0)agsMain('rebana',{v:p?.42:.17,w,ke:J});else if(p&&(b===3||b===5))agsMain('rebana',{v:.24,r:1.25,w,ke:J});if(p&&b%2)agsMain('tak',{v:.07,r:1.4,w,ke:J,pan:-.3});
  if(tema){if(!l4)agsLagu(AGSP,s,(D,m)=>{agsNot('suling',m,w,D*L,.3,J,.12);if(n===2||utuh)agsNot('tinggi',m,w,D*L,.13,J,-.15)})}else agsLagu(AGSV.P[n===1?0:1],s,(D,m)=>{agsNot('suling',m,w,D*L,.24,J,.12);if(D>=3&&Math.random()<.5)agsNot('suling',m>83?m-12:m+(m%12===4||m%12===9||m%12===6?7:5),w+L,(D-1)*L,.06,J,-.35)});
  if(x%24===0&&n===3)agsNot('tinggi',T[1],w,5.4*L,.07,J,-.2)}
 if(on('R')){const J=M.R,p=sm==='selancar',K=x%12;
  if(K===0||K===7&&(p||n!==3)||p&&K===3)agsMain('dung',{v:K?.24:.36,w,ke:J});if(K===4||K===9||K===11||p&&K%2===1&&K!==7)agsMain('tak',{v:K===11?.06:.11,r:.8+.05*(K%3),w,ke:J,pan:.2});if(Math.random()<(p?.1:.05))agsMain('plung',{v:.07,r:.7+Math.random()*.8,w:w+Math.random()*h,ke:J,pan:Math.random()*1.2-.6});
  if([0,2,5].includes(b)||p&&b===3)agsNot('bonang',[d+12,0,d+19,d+24,0,d+24][b],w,0,b?.11:.17,J,-.25);
  if(x%12===0)agsNot('rendah',d,w,5.6*L,.15,J,0);
  if(tema){if(!l4)agsLagu(AGSN,s,(D,m)=>{agsNot('rendah',m,w,D*L,.32,J,-.1);agsNot('bonang',m,w,0,.13,J,.15)})}else agsLagu(AGSV.R[n===1?0:1],s,(D,m)=>agsNot('bonang',m,w,0,.22,J,.15))}
 if(on('B')){const J=M.B;if(x%48===0)arNada('gong',-100,.34,w,J);else if(x%48===24)arNada('gong',400,.2,w,J);if(b===0||b===3&&n%2)arNada('bilah',(T[(br+b)%3]-60)*100,.12,w,J);if(b===4&&br%2)arNada('bilah',(T[2]-60)*100,.06,w,J)}
 if(on('G')){const J=M.G;agsLagu(AGSP,s,(D,m)=>agsNot('tinggi',m,w,D*L*1.05,.17,J,0));if(s<36)agsLagu(AGSN,s,(D,m)=>agsNot('rendah',m,w,D*L*1.05,.2,J,0));if(x%24===0)agsNot('bonang',d+12,w,0,.16,J,0)}
 if(on('J')){const J=M.J,K=x%8;if(K===0||K===3)agsMain('dung',{v:K?.3:.45,r:.8,w,ke:J});if(K===6||K===7&&n%2)agsMain('rebana',{v:.22,r:.9,w,ke:J});if(x%16===0){agsNot('rendah',42,w,9*h,.26,J,-.2);agsNot('rendah',43,w+.05,9*h,.1,J,.25)}if(x%32===20)agsNot('suling',[69,66+3,73,71][(i/32|0)%4],w,3*L,.1,J,.3)}}
// keras tiap lapis menurut tempat pemain
function agsLapis(M,u,w,y){const a=rmS(ARGA).a,V={P:0,R:0,B:0,G:0,J:0},m=AGM.on;if(m==='balap')V.P=1.1;else if(m==='selancar')V.R=1.1;else if(m==='jelaga')V.J=1;else{const h=wlHal(12,60,y),di=AGI.map(([p,q,r])=>Math.max(0,1-Math.max(0,Math.hypot(u-p,w-q)-r)/34)),tm=Math.max(di[6],di[7],di[8]),br=Math.max(di[2],di[3],di[4]),g=wlHal(30,14,Math.hypot(u,w+8));
  V.P=Math.max(h,tm*(1-h));V.R=br*(1-h);V.B=(1-Math.max(tm,br))*(1-h);V.P=Math.max(V.P,V.B*.38);V.R=Math.max(V.R,V.B*.38);V.B=Math.max(V.B,.25);
  if(a>8){V.P=Math.max(V.P,.55);V.R=Math.max(V.R,.55)}else{V.G=g*(1-h);const k=1-.92*V.G;V.P*=k;V.R*=k;V.B*=k}}
 for(const k in V)if(Math.abs(V[k]-M.k[k])>.03||!V[k]&&M.k[k]){M.k[k]=V[k];ke(M[k].gain,V[k],m?.8:3)}}
function agsMusik(){if(!AC||AC.state!=='running'||!RS.vm)return;const M=agsBus(),n=AC.currentTime,L=.55;M.dgr=n;if(!M.nut){M.nut=1.15;ke(M.ut.gain,1.15,1)}if(M.w<n-.5){M.w=n+.25}while(M.w<n+.35){agsKetuk(M,M.i++,M.w,L);M.w+=L/2}}
{const f=rmMusik;rmMusik=function(H){return H===ARGA?agsMusik():f(H)}}

/* ---------- kegiatan Lagu Penetas dan pesta: lagunya dinyanyikan utuh ---------- */
{const f=arNada;arNada=function(k,c,v,w,j){if(!AGS.bisu)return f(k,c,v,w,j)}}
// iringan utuh pada setengah ketuk x; vP dan vR = keras nyanyian tiap suku
function agsUtuh(x,w,L,vP,vR,J){const s=x/2,b=x%6,br=(x/6|0)%16,[d,T]=AGSH[br];if(x>=96)return;agsNot('bambu',T[[0,1,2,1,2,1][b]],w,0,b?.07:.11,J,.3);if([0,2,5].includes(b))agsNot('bonang',[d+12,0,d+19,0,0,d+24][b],w,0,b?.1:.16,J,-.3);if(b===0){agsMain(br%2?'rebana':'dung',{v:.26,w,ke:J});if(br%2===0)agsNot('rendah',d,w,5.6*L,.13,J,0)}else if(b===4)agsMain('tak',{v:.07,w,ke:J,pan:.2});if(x%48===0||x===90)arNadaAsli('gong',-300,.42,w,J);
 if(vP)agsLagu(AGSP,s,(D,m)=>{agsNot('tinggi',m,w,D*L,.3*vP,J,.18);agsNot('suling',m,w,D*L,.17*vP,J,.3);if(s>=36)agsNot('suling',m+12>88?m:m+12,w,D*L,.05*vP,J,.4)});if(vR)agsLagu(AGSN,s,(D,m)=>{agsNot('rendah',m,w,D*L,.42*vR,J,-.18);agsNot('bonang',m,w,0,.12*vR,J,-.3)})}
const arNadaAsli=(k,c,v,w,J)=>{const b=AGS.bisu;AGS.bisu=0;arNada(k,c,v,w,J);AGS.bisu=b};
// T = detik lagu yang sedang berjalan; menjadwalkan sedikit di depan
function agsIring(d,T,L,vP,vR){if(!AC||AC.state!=='running')return;const M=agsBus(),J=M.f;M.dgr=AC.currentTime;if(M.nut!==1.15){M.nut=1.15;ke(M.ut.gain,1.15,.3)}if((M.lp||9000)!==9000){M.lp=9000;ke(M.f.frequency,9000,.3)}d.agx=d.agx||0;while(d.agx<96&&d.agx*L/2<T+.22){const t=d.agx*L/2-T;if(t>-.1)agsUtuh(d.agx,AC.currentTime+Math.max(0,t),L,vP,vR,RS.vm?J:G_.ef);d.agx++}}
// landasan: 0 emas (Pawana), 2 toska (Ranu), 1 putih (nada sela dan nada bersama)
const AGSTK=(()=>{const N=Array(48).fill(-1),isi=(L,a)=>L.forEach(([s],i)=>{if(s<36)N[s]=s%2?1:a});isi(AGSP,0);isi(AGSN,2);[36,38,39,40,41,42,44,45].forEach((s,i)=>N[s]=[0,1,2,1,0,2,1,1][i]);return N})();
{const M=AGM_.penetas,mulai=M.mulai,tick=M.tick,tekan=M.tekan;M.sunyi=1;
 M.mulai=function(H){['tinggi71','tinggi76','tinggi81','rendah54','rendah61','rendah45','suling76','suling83','bonang57','bambu69','dung','rebana','tak'].forEach(k=>agsMinta(k,true));mulai.call(this,H);if(window.__rk&&window.__rk.o)window.__rk.o.nada=AGSTK};
 M.tick=function(H,dt,t){tick.call(this,H,dt,t);const d=AGM.d;if(d&&AGM.f!=='usai')agsIring(d,d.T-1.9,.5,.16,.16)};
 // nada yang tepat dinyanyikan suku pemiliknya; yang meleset tetap bunyi gong pelan seperti kegiatan irama lain
 M.tekan=function(j){const S=window.__rk&&window.__rk.S,L=S?S.n.filter(n=>n.on&&n.j===j).map(n=>[n,n.t]):[],s0=AGM.s;AGS.bisu=1;try{tekan.call(this,j)}finally{AGS.bisu=0}if(AGM.f==='usai')return;if(AGM.s===s0)return arNada('gong',ARGA.lagu.dasar-600,.12);const q=L.find(([n])=>!n.on);if(!q||!AC||AC.state!=='running')return;const s=Math.round((q[1]-1.9)/.5),w=AC.currentTime;let ada=0;
  agsLagu(AGSP,s,(D,m)=>{ada=1;agsNot('tinggi',m,w,D*.5,.42,G_.ef,.15);agsNot('suling',m,w,D*.5,.24,G_.ef,.25)});agsLagu(AGSN,s,(D,m)=>{ada=1;agsNot('rendah',m,w,D*.5,.55,G_.ef,-.15);agsNot('bonang',m,w,0,.3,G_.ef,-.2)});if(!ada)arNada('bilah',ARGA.lagu.dasar,.4)}}
{const M=AGM_.pesta,mulai=M.mulai,tick=M.tick;
 M.mulai=function(H){mulai.call(this,H);AGM.d.ags=[[5.7,()=>agsMain('pecah',{v:.7})],[6.9,()=>agsNaga('rukun',AGX.rukun,{v:1,i:0})],[9.6,()=>agsNaga('rukun',AGX.rukun,{v:.9,i:1})],[13.8,()=>agsNaga('sembrani',null,{v:.7,i:2,pan:-.5})],[15,()=>agsNaga('bahari',null,{v:.7,i:0,pan:.5})],[16.6,()=>agsNaga('sembrani',null,{v:.45,i:0,r:.85,pan:.4})],[20.6,()=>agsNaga('rukun',AGX.rukun,{v:.8,i:1})]]};
 M.tick=function(H,dt,t){AGS.bisu=1;try{tick.call(this,H,dt,t)}finally{AGS.bisu=0}const d=AGM.d;if(!d||AGM.f==='usai')return;agsIring(d,AGM.t-.8,.5,1,1);while(d.ags&&d.ags.length&&AGM.t>=d.ags[0][0])d.ags.shift()[1]()}}

/* ---------- naga dan siulan ---------- */
// tiap naga yang dibuat dicatat, jadi suaranya datang dari tempat naganya
{const c=(f,j)=>function(...q){const g=f.apply(this,q);AGS.naga.push({g,j,v:q[0]||0,s:null,z:0,a:0,k:0});return g};argSembrani=c(argSembrani,'sembrani');argBahari=c(argBahari,'bahari');argRukun=c(argRukun,'rukun')}
const _agv=new THREE.Vector3(),agsTampak=g=>{for(let o=g;o;o=o.parent){if(!o.visible)return false;if(o===scene)return true}return false};
const agsDi=q=>q?Array.isArray(q)?_agv.set(...q):q.getWorldPosition(_agv):null;
// jenis: sembrani | bahari | rukun. i = ragam suara, r = tinggi rendah (naga tua .82, naga muda 1.25), t = tunda
function agsNaga(j,di,{v=1,r=1,t=0,i,pan}={}){const n=AGS.rg[j]||{sembrani:3,bahari:2,rukun:3}[j];if(!n||!AC||AC.state!=='running'||!RS.ve)return null;const p=agsDi(di),d=p?p.distanceTo(cam.position):8,k=v*34/(34+d)*(1-.95*AGS.q),P=pan??(p?agsArah(p.x,p.z):0);i=i===undefined?Math.random()*n|0:i%n;const R_=r*(.96+Math.random()*.08),w=AC.currentTime+t,K=j+i,lp=d>50?Math.max(900,7000-d*30):0,o=agsMain(K,{v:k*.62,r:R_,w,pan:P,lp});
 // pantulan dari menara batu
 if(o&&j!=='rukun'&&d>14&&!AGS.air){agsMain(K,{v:k*.2,r:R_,w:w+.38,pan:-P,lp:1500});agsMain(K,{v:k*.1,r:R_,w:w+.81,pan:P*.5,lp:900})}return o}
function agsSiul(k,di,{v=1,t=0}={}){const p=agsDi(di),d=p?p.distanceTo(cam.position):5;return RS.ve?agsMain('siul-'+(AGSW[k]?k:'pemain'),{v:v*.34*16/(16+d)*(1-.95*AGS.q),w:AC?AC.currentTime+t:0,pan:p?agsArah(p.x,p.z):0}):null}
// kepakan mengikuti gerak sayap yang sebenarnya: sendi yang paling lebar ayunannya dianggap sayap, bunyi saat mulai mengayun turun
function agsKepak(q,dt){const g=q.g;if(!q.s){q.s=[];const cari=(o,n)=>{o.children.forEach(c=>{if(c.isMesh)return;q.s.push([c,c.rotation.z,0]);if(n<3)cari(c,n+1)})};cari(g,0)}
 let b=null;for(const e of q.s){const d=e[0].rotation.z-e[1];e[1]=e[0].rotation.z;e[2]=e[2]*.985+Math.abs(d);e[3]=d;if(!b||e[2]>b[2])b=e}if(!b||dt<=0)return;const l=b[3]/dt*(b[0].position.x<0?-1:1);q.k=Math.max(q.k*.97,Math.abs(l));const naik=l>.15?1:l<-.15?-1:q.a;if(q.a===1&&naik===-1&&q.k>.8){const p=agsDi(g),d=p.distanceTo(cam.position),s=g.getWorldScale(_agw).x;if(d<80){const v=(1-.95*AGS.q)*14/(14+d)*(1-d/80);if(q.j==='bahari')agsMain('kibas',{v:v*.3,r:.9+Math.random()*.2,pan:agsArah(p.x,p.z)});else agsMain('kepak',{v:v*(q.j==='rukun'?.4:.8),r:(q.j==='rukun'?1.7:s<.7?1.12:.86)*(.94+Math.random()*.12),pan:agsArah(p.x,p.z)})}}q.a=naik}
const _agw=new THREE.Vector3();
{const f=SFX.pet;SFX.pet=id=>/rukun/i.test(id)?agsNaga('rukun',pl,{v:.9}):f(id)}

/* ---------- alam: angin, ombak, air terjun, bawah air (satu derau, beberapa saringan) ---------- */
// air terjun [u, w, y bawah, y atas]: Air Terjun Senandung dan semua air terjun Pulau Awang
const AGSA=[[0,-29,0,46,1],...AGW.map(([u,w,y,r,L],j)=>{const a=j*2+.4;return L?[u+Math.sin(a)*r,w+Math.cos(a)*r,y-L,y,.8]:null}).filter(Boolean)];
// lapis alam -> [rekaman, keras, saringan, frekuensi]. Air terjun dari jauh hanya gemuruhnya, dari dekat ditambah desis percik
const AGSRL={angin:['angin',1.9],ombak:['ombak',1.9],terjun:['terjun',2.6,'lowpass',750],percik:['terjun',2,'highpass',750],bawah:['bawah',1.7]};
function agsAlam(){if(AGS.alam)return AGS.alam;const n=AGSR*5|0,m=AGSR*.4|0,b=AC.createBuffer(1,n,AGSR),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=agsAc()*.5;for(let i=0;i<m;i++){const k=i/m;d[i]=d[i]*Math.sqrt(k)+d[n-m+i]*Math.sqrt(1-k)}const S=[],A=AGS.alam={S,v:{}};
 const g=(v,J)=>{const q=AC.createGain();q.gain.value=v;q.connect(J);return q},lfo=(f,v,par)=>{const o=AC.createOscillator(),a=AC.createGain();o.frequency.value=f;a.gain.value=v;o.connect(a);a.connect(par);o.start();S.push(o)};
 const lapis_=(nm,L)=>{const pn=AC.createStereoPanner?AC.createStereoPanner():null;if(pn)pn.connect(A.f);const G=A[nm]=g(0,pn||A.f);G.pan=pn;A.v[nm]=0;const k_=AGSRL[nm],r_=k_&&AGS.L[k_[0]];if(r_){const s=AC.createBufferSource();s.buffer=r_.b;s.loop=true;s.loopStart=r_.s.a;s.loopEnd=r_.s.b;let o=s;if(k_[2]){const q=AC.createBiquadFilter();q.type=k_[2];q.frequency.value=k_[3];s.connect(q);o=q}o.connect(g(k_[1],G));s.start(0,r_.s.a+Math.random()*3);S.push(s);return}L.forEach(([tp,fr,Q,v,r,lf,dv,df])=>{const s=AC.createBufferSource(),q=AC.createBiquadFilter(),e=g(v,G);s.buffer=b;s.loop=true;s.loopEnd=(n-m)/AGSR;s.playbackRate.value=r;q.type=tp;q.frequency.value=fr;q.Q.value=Q;s.connect(q);q.connect(e);s.start(0,Math.random()*3);S.push(s);if(lf)lfo(lf,v*dv,e.gain);if(df)lfo(lf*1.37,df,q.frequency)})};
 A.f=AC.createBiquadFilter();A.f.type='lowpass';A.f.frequency.value=9500;A.f.connect(G_.sua);
 lapis_('angin',[['bandpass',330,.9,1.5,.7,.11,.45,130],['bandpass',900,3.2,.55,1,.17,.8,320],['lowpass',160,.5,1.3,.6,.07,.4]]);
 lapis_('ombak',[['lowpass',380,.4,1.1,.8,.13,.35],['bandpass',1100,.6,.62,1,.119,.85,260],['highpass',2800,.4,.11,1.1,.119,.9]]);
 lapis_('terjun',[['lowpass',420,.5,1.5,.75,.31,.08],['bandpass',1000,.5,.8,1,.43,.1]]);lapis_('percik',[['highpass',2300,.4,.55,1.15,.7,.12],['bandpass',1900,.6,.6,.9,.53,.12]]);
 // bawah air melewati saringan sendiri supaya tetap terdengar saat yang lain teredam
 lapis_('bawah',[['lowpass',210,.8,2.4,.55,.09,.4,60],['bandpass',420,2.5,.7,.5,.15,.6,110]]);return A}
function agsLepas(){const A=AGS.alam;AGS.alam=null;if(A)A.S.forEach(s=>{try{s.stop()}catch(e){}})}
const agsSet=(A,k,v,s=1.2)=>{if(Math.abs(v-A.v[k])>.012||!v&&A.v[k]){A.v[k]=v;ke(A[k].gain,v,s)}};
function agsAlamTick(u,w,y){const A=agsAlam(),m=AGM.on,a=rmS(ARGA).a,c=ARGA.c,cx=cam.position.x-c[0],cz=cam.position.z-c[1],cy=cam.position.y,jauh=m==='selancar'||m==='jelaga';
 const q=m==='jelaga'?.55:a<9&&!m?wlHal(66,30,Math.hypot(u+6,w+182))*wlHal(60,30,y):0;AGS.q=q;const air=AGS.selam!==null?+!!AGS.selam:!jauh&&cy<-.6?1:0;if(air!==AGS.air){AGS.air=air;if(air)agsMain('kibas',{v:.5,r:.7})}
 const e=agTepi(u,w),darat=1-.8*wlHal(-4,-30,e),tinggi=1/(1+Math.max(0,y)/22),gb=wlHal(52,16,Math.hypot(u-100,w+118)),dg=1-q*.8,ud=1-air;
 agsSet(A,'angin',(m==='balap'?.85:m==='selancar'?.3:m==='jelaga'?.35:Math.min(.8,.12+.42*wlHal(20,90,y)+.5*gb*tinggi))*(m==='jelaga'?1:dg)*ud);
 // air terjun didengar dari antara kamera dan pemain; ombak mengalah bila air terjun dekat
 let v=0,px=0,b=0;const lx=cx*.4+u*.6,lz=cz*.4+w*.6;if(!jauh)AGSA.forEach(([p,r,y0,y1,s])=>{const d=Math.max(0,Math.hypot(lx-p,lz-r,Math.max(0,y0-cy,cy-y1))-5),k=s/(1+(d/19)**2);v+=k;if(k>b)b=k;px+=k*agsArah(p+c[0],r+c[1])});
 agsSet(A,'ombak',(m==='selancar'?.75:m==='jelaga'?0:m==='balap'?.12:.6*darat*tinggi*(1-.6*Math.min(1,v)))*dg*ud);
 agsSet(A,'terjun',Math.min(1,v)*dg*(1-.6*air),.7);agsSet(A,'percik',Math.min(1,Math.pow(Math.min(1,v),1.7))*dg*ud,.7);if(A.terjun.pan&&v>.02){const P=px/v*(1-b*.6);[A.terjun,A.percik].forEach(o=>ke(o.pan.pan,P,.6))}
 agsSet(A,'bawah',air?.9:0,.4);const f=air?1100:9500-7600*q;if(Math.abs(f-(A.lp||9500))>60){A.lp=f;ke(A.f.frequency,f,.5)}
 const M=AGS.mus;if(M&&m!=='penetas'&&m!=='pesta'){const h=air?620:m==='jelaga'?9000:9000-8350*Math.min(1,q*1.15);if(Math.abs(h-(M.lp||9000))>50){M.lp=h;ke(M.f.frequency,Math.max(320,h),.8)}const o=1.15*(m?1:1-.55*q)*(air?.8:1);if(Math.abs(o-M.nut)>.03){M.nut=o;ke(M.ut.gain,o,.8)}}
 // bunyi kecil: gelembung, tetes gua, letupan bara
 if(air&&Math.random()<.35)for(let i=0,n=2+Math.random()*4;i<n;i++)agsMain('plung',{v:.05+.06*Math.random(),r:.6+Math.random()*.9,w:AC.currentTime+i*.07,pan:Math.random()*1.2-.6,ke:G_.sua});
 const dgua=Math.hypot(u+126,w+104);if(!m&&!air&&dgua<30&&Math.random()<.1){const r=1.1+Math.random()*.7;[0,.23,.46].forEach((x,i)=>agsMain('plung',{v:.2*(1-dgua/32)*Math.pow(.42,i),r,w:AC.currentTime+x,pan:(i%2?-.4:.4),ke:G_.sua}))}
 if((q>.12&&y<30)&&Math.random()<.75*q+.1)for(let i=0;i<3;i++)agsMain('letup',{v:q*(.1+.35*Math.random()),r:.6+Math.random()*.9,w:AC.currentTime+Math.random()*.2,pan:Math.random()*1.4-.7,ke:G_.sua})}
// burung siang dan jangkrik dari suasana umum ikut meredup di dalam kabut, di bawah air, dan di atas awan
{const f=suasana;suasana=function(n,v,r){f(n,AGS.kini&&(n==='s-siang'||n==='s-malam')?v*(1-.95*AGS.q)*(AGS.air?0:1)*(pl.position.y>40?.4:.8):v,r)}}

/* ---------- detak ---------- */
// penunggang bersiul saat pemain mendekat, lalu naganya menjawab
const AGSJ={layang:['sembrani',1.22],kemuning:['sembrani',.82],garang:['sembrani',.9],selam:['bahari',1.5],sangga:['bahari',.85]};
function agsHidup(dt,H,p){if(AGM.on||dlgOpen||AGS.q>.5||AGS.air&&Math.random()<.5)return;for(const k in AGSJ){AGS.siulT[k]=(AGS.siulT[k]||0)-dt;const o=H.org[k];if(!o||AGS.siulT[k]>0||Math.hypot(o.x-p.x,o.z-p.z)>13||p.y>8)continue;AGS.siulT[k]=55;if(!agsSiul(k,[o.x,2.4,o.z])){AGS.siulT[k]=1;continue}for(const e in AGSJ)if(e!==k)AGS.siulT[e]=Math.max(AGS.siulT[e]||0,8);/* bergantian, tidak bersahutan sekaligus */const J=AGSJ[k];if(k!=='garang'||rmS(H).a>8){// naga Paman Garang baru pulang di akhir cerita
  const q=AGS.naga.filter(n=>n.j===J[0]&&agsTampak(n.g)).map(n=>[n,agsDi(n.g).distanceTo(p)]).sort((a,b)=>a[1]-b[1])[0];agsNaga(J[0],q&&q[1]<120?q[0].g:null,{v:q&&q[1]<120?1:.35,r:J[1],t:1.5})}AGS.jeda=Math.max(AGS.jeda,9)}
 if((AGS.jeda-=dt)<=0){const L=AGS.naga.filter(n=>agsTampak(n.g)&&agsDi(n.g).distanceTo(p)<230);if(!L.length){AGS.jeda=8;return}const n=L[Math.random()*L.length|0];AGS.jeda=13+Math.random()*17;agsNaga(n.j,n.g,{v:n.j==='rukun'?.7:.85,r:n.j==='sembrani'?[1,.82,1.22][n.v%3]:n.j==='bahari'?[1,.85,1.2][n.v%3]:1})}}
{const f=konserTick;konserTick=function(dt,t){f(dt,t);const H=RMK.kini,on=started&&H===ARGA&&!B;AGS.kini=on;if(!AC||AC.state!=='running')return;const M=AGS.mus;
  if(M&&M.nut&&AC.currentTime-M.dgr>.5){M.nut=0;ke(M.ut.gain,0,1)}// pertarungan atau pergi: musik surut
  if(!on){if(AGS.alam){const A=AGS.alam;if(!AGS.lepas)Object.keys(A.v).forEach(k=>agsSet(A,k,0,.8));if((AGS.lepas+=dt)>4)agsLepas()}return}
  AGS.lepas=0;if(!RS.vm&&!RS.ve)return;agsRekam();if(!AGS.mulai){AGS.mulai=true;['bambu69','rebana','suling76','suling83','bonang57','dung','tak','rendah54','rendah45','rendah61','suling69','kepak','plung','sembrani1','sembrani0','siul-layang','tinggi76','tinggi71','tinggi81','bahari1','bahari0','sembrani2','kibas','letup','siul-selam','siul-kemuning','siul-sangga','siul-garang','rukun0','rukun1','rukun2','pecah'].forEach(k=>agsMinta(k))}
  agsKerja(HEMAT||GFX.r?2.5:4);const p=pl.position,[u,w]=[p.x-H.c[0],p.z-H.c[1]],h=Math.min(dt,.05),jauh=AGM.on==='selancar'||AGM.on==='jelaga',y=jauh?0:p.y;
  if(RS.ve)for(const q of AGS.naga){if(!agsTampak(q.g)){q.s&&(q.a=0);continue}if(agsDi(q.g).distanceTo(cam.position)<90)agsKepak(q,dt)}
  agsHidup(h,H,p);if((AGS.T-=dt)<=0){AGS.T=.2;if(RS.ve)agsAlamTick(u,w,y);if(RS.vm)agsLapis(agsBus(),u,w,y)}}}
window.__ags={AGS,AGSB_,AGSP,AGSN,AGSTK,agsMain,agsNaga,agsSiul,agsKetuk,agsUtuh,agsBus,agsIsi,agsAlam};
