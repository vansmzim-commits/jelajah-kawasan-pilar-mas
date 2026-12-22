// Putuskan jawaban dan baris yang ditulis. Setiap tulisan menaikkan "versi", jadi dua kiriman bersamaan tidak saling menimpa.
const MAKS_AKUN=800,MAKS_GAGAL=8,KUNCI_MENIT=10,MAKS_PERANGKAT=6;
const q=$('Periksa').first().json,a=($('Baca Akun').first()||{}).json||{},akhir=($('Akun Terakhir').first()||{}).json||{};
const ada=!!a.nama&&a.nama===q.nama,kini=Date.now();
const jawab=(balas,tulis)=>[{json:{balas,tulis:tulis?(ada?'ubah':'baru'):'tidak',id:a.id||0,versiLama:a.versi||0,
 baris:Object.assign({nama:q.nama,kunci:a.kunci||'',pulih:a.pulih||'',sesi:a.sesi||'[]',data:a.data||'{}',rev:a.rev||0,level:a.level||1,gagal:a.gagal||0,blokir:a.blokir||0,terakhir:a.terakhir||''},tulis||{},{versi:(a.versi||0)+1})}}];
const salah=(galat,x)=>jawab(Object.assign({ok:false,galat},x||{}));
if(q.galat)return salah(q.galat);
const waktu=new Date(kini).toISOString();
if(q.aksi==='daftar'){
 if(ada)return salah('SUDAH_ADA');
 if((akhir.id||0)>=MAKS_AKUN)return salah('PENUH');
 return jawab({ok:true,rev:1},{kunci:q.kunci,pulih:q.pulih,sesi:JSON.stringify([q.token]),data:q.data,rev:1,level:q.level,terakhir:waktu})}
if(!ada)return salah('TIDAK_ADA');
let sesi=[];try{sesi=JSON.parse(a.sesi)||[]}catch(e){}
const isi=()=>{try{return JSON.parse(a.data)}catch(e){return{}}};
if(q.aksi==='masuk'||q.aksi==='pulih'){
 if((a.blokir||0)>kini)return salah('TERKUNCI',{menit:Math.ceil((a.blokir-kini)/60000)});
 const benar=q.aksi==='masuk'?[q.kunci,...q.lain].includes(a.kunci):q.pulih===a.pulih;
 if(!benar){const g=(a.gagal||0)+1,kunci=g>=MAKS_GAGAL;return jawab({ok:false,galat:kunci?'TERKUNCI':'SALAH',menit:KUNCI_MENIT,sisa:MAKS_GAGAL-g},{gagal:kunci?0:g,blokir:kunci?kini+KUNCI_MENIT*60000:0})}
 const t={gagal:0,blokir:0,terakhir:waktu};
 if(q.aksi==='pulih'){t.kunci=q.kunci;t.pulih=q.pulihBaru;t.sesi=JSON.stringify([q.token])}
 else{t.kunci=q.kunci;t.sesi=JSON.stringify([q.token,...sesi.filter(s=>s!==q.token)].slice(0,MAKS_PERANGKAT))}
 return jawab({ok:true,rev:a.rev,level:a.level,data:isi()},t)}
if(!sesi.includes(q.token))return salah('SESI');
if(q.aksi==='keluar')return jawab({ok:true},{sesi:JSON.stringify(sesi.filter(s=>s!==q.token))});
if(q.aksi==='muat')return salah('',{ok:true,rev:a.rev,level:a.level,data:q.dasar===a.rev?null:isi()});
if(q.dasar!==a.rev)return salah('BENTROK',{rev:a.rev,level:a.level,data:isi()});
return jawab({ok:true,rev:a.rev+1},{data:q.data,rev:a.rev+1,level:q.level,terakhir:waktu});
