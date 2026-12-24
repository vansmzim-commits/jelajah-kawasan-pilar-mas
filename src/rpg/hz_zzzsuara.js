/* =====================================================================
   SUARA PANGKALAN ANTARIKSA v2.31 — musik dan suasana sendiri (dibuat di ElevenLabs, diolah suara/tambah.py)
   antariksa = pangkalan dan permukaan Bulan · luncur = hitung mundur sampai roket pulang
   Jangkrik dan burung tidak terdengar di sini: di pangkalan diganti suara kerja, di Bulan memang tidak ada udara.
   ===================================================================== */
{const f=pilihMusik;pilihMusik=p=>{const n=f(p);if(n!=='siang'&&n!=='malam'&&n!=='kolam')return n;const ax=diAx(p);
 if((ax||RK.naik)&&RK.L&&RK.T>-26&&RK.T<108)return'luncur';return ax||RK.naik||BLJ.on||diBln(p)?'antariksa':n}}
{const f=suasana,dlm=(p,q,w,d)=>Math.abs(p.x-q[0])<w&&Math.abs(p.z-q[1])<d;
 suasana=function(n,v,r){const p=pl.position,ax=diAx(p),bl=diBln(p);
  if(n==='s-siang'){const on=started&&!B?FLY||DRIVE?.3:1:0,rg=ax&&p.y<9&&(dlm(p,AXB.kendali,20,12)||dlm(p,AXB.galeri,18,12));f('s-pangkalan',ax&&!rg?on*.6:0);f('s-kendali',rg?on*.7:bl&&diKubah(p)?on*.35:0)}
  f(n,(ax||bl)&&(n==='s-siang'||n==='s-malam')?0:v,r)}}
