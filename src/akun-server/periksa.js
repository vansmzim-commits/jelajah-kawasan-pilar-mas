// Periksa kiriman game: rapikan, tolak yang tidak wajar, dan ubah rahasia jadi hash (kata sandi asli tidak pernah sampai ke sini).
function sha256(s){const K=[],H=[];let n=2,c=0;const fr=x=>((x-Math.floor(x))*4294967296)|0;
 while(c<64){let p=true;for(let i=2;i*i<=n;i++)if(n%i===0){p=false;break}if(p){if(c<8)H[c]=fr(Math.pow(n,1/2));K[c++]=fr(Math.pow(n,1/3))}n++}
 const u=unescape(encodeURIComponent(s)),l=u.length,w=[];for(let i=0;i<l;i++)w[i>>2]|=u.charCodeAt(i)<<(24-(i%4)*8);w[l>>2]|=0x80<<(24-(l%4)*8);const N=((l+8>>6)+1)*16;w[N-1]=l*8;for(let i=0;i<N;i++)w[i]|=0;
 const r=(x,k)=>(x>>>k)|(x<<(32-k));let h=H.slice(0,8);
 for(let o=0;o<N;o+=16){const m=w.slice(o,o+16);let[a,b,d,e,f,g,j,k]=h;for(let i=0;i<64;i++){if(i>15){const x=m[i-15],y=m[i-2];m[i]=(m[i-16]+(r(x,7)^r(x,18)^(x>>>3))+m[i-7]+(r(y,17)^r(y,19)^(y>>>10)))|0}
  const t=(k+(r(f,6)^r(f,11)^r(f,25))+((f&g)^(~f&j))+K[i]+m[i])|0,v=((r(a,2)^r(a,13)^r(a,22))+((a&b)^(a&d)^(b&d)))|0;k=j;j=g;g=f;f=(e+t)|0;e=d;d=b;b=a;a=(t+v)|0}
  h=[a,b,d,e,f,g,j,k].map((x,i)=>(x+h[i])|0)}
 return h.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
const b=($input.first().json||{}).body||{};
const tolak=(galat)=>[{json:{galat,nama:'~'}}];
const aksi=String(b.aksi||'');
if(!['daftar','masuk','muat','simpan','pulih','keluar'].includes(aksi))return tolak('AKSI');
const nama=String(b.nama||'').toLowerCase();
if(!/^[a-z0-9_]{3,16}$/.test(nama))return tolak('NAMA');
const hex=v=>/^[0-9a-f]{64}$/.test(String(v||''))?String(v):'';
const h=(j,v)=>hex(v)?sha256('pilarmas|'+j+'|'+nama+'|'+v):'';
const o={galat:'',aksi,nama,kunci:h('kunci',b.kunci),pulih:h('pulih',b.pulih),pulihBaru:h('pulih',b.pulihBaru),token:h('token',b.token),dasar:Number(b.dasar)||0,data:'',level:1};
// Ejaan lain dari kata sandi yang sama (huruf besar di awal, spasi di akhir), untuk akun sebelum v1.5.1.
o.lain=(Array.isArray(b.lain)?b.lain:[]).slice(0,5).map(v=>h('kunci',v)).filter(Boolean);
if(!o.token)return tolak('TOKEN');
if(['daftar','masuk','pulih'].includes(aksi)&&!o.kunci)return tolak('KUNCI');
if((aksi==='daftar'||aksi==='pulih')&&!o.pulih||aksi==='pulih'&&!o.pulihBaru)return tolak('PULIH');
if(aksi==='daftar'||aksi==='simpan'){
 const KUNCI=['pilarmas-rpg-v1','pilarmas-jelajah-v03','pilarmas-karakter','pilarmas-nama','pilarmas-peliharaan'],d={};
 for(const k of KUNCI)if(b.data&&typeof b.data[k]==='string')d[k]=b.data[k];
 o.data=JSON.stringify(d);if(o.data.length>12000)return tolak('BESAR');
 try{o.level=Math.max(1,Math.min(99,Math.floor(Number(JSON.parse(d['pilarmas-rpg-v1']||'{}').lv)||1)))}catch(e){return tolak('DATA')}}
return [{json:o}];
