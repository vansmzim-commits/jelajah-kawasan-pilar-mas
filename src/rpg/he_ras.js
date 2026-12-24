/* =====================================================================
   BADAN BANGSA LAIN v2.69 — dipakai warga yang catatannya di WRG berisi ras:'...'.
   hf_npc.js memanggil RASW[ras] sesudah membuat bagian manusia biasa:
     kepala(S,o) memahat kulit kepala · wajah(R,o) hiasan kepala · hias(R,o) hiasan badan
     mata        warna mata          · jubah true: rok panjang bermotif cincin
   ===================================================================== */
const arnPm=()=>gget('arnpm',()=>new THREE.OctahedronGeometry(1,0));
const RASW={laras:{mata:0x3f7fd8,
 // telinga panjang yang meruncing ke belakang atas, tulang pipi tinggi, dagu ramping
 kepala(S,o){const k=o.anak?.82:1,X=u=>.24+(u-.24)*k;S.ka([.225,.2,-.01],[X(.44),.3,-.05],.058,.044,o.sk,{m:1,k:.03,so:.008}).ka([X(.44),.3,-.05],[X(.7),.45,-.13],.044,.006,o.sk,{m:1,k:.03,so:.008}).ka([.29,.235,.035],[X(.57),.375,-.055],.02,.006,gelap(o.sk,.8),{m:1,neg:1,k:.015})},
 wajah(R,o){// ikat kepala perak dengan kristal, anting cincin
  const T=(a,b)=>gget(`tr${a},${b}`,()=>new THREE.TorusGeometry(a,b,8,32)),e=o.hs||0xe6c77e,k=o.kr||0x8fe8ff;
  R.ta(tb([[-.262,.33,-.02,.008],[-.2,.36,.15,.009],[-.08,.385,.235,.01],[0,.36,.262,.012],[.08,.385,.235,.01],[.2,.36,.15,.009],[.262,.33,-.02,.008]],22),e);R.ta(arnPm(),k,[0,.372,.278],[0,0,0],[.026,.05,.018],{g:.8});
  if(o.x.includes('mahkota'))[-2,-1,0,1,2].forEach(i=>{const a=i*.38,s=Math.sin(a),c=Math.cos(a),h=.2-Math.abs(i)*.045;R.ta(coneG(.02,h,6),e,[s*.25,.42+h/2,c*.235+.0],[-.18*c,0,.18*s]);R.ta(sphG(.016,8,6),k,[s*.265,.44+h,c*.215],[0,0,0],1,{g:.8})});
  [1,-1].forEach(s=>{R.ta(T(1,.16),e,[s*.33,.17,-.02],[0,s*.4,0],[.04,.04,.04]);R.ta(arnPm(),k,[s*.33,.095,-.02],[0,0,0],[.016,.036,.016],{g:.7})})},
 hias(R,o){// kerah tinggi terbuka, selempang cincin emas, jubah belakang
  const e=o.hs||0xe6c77e,J=hexC(o.rk||o.sh),L=campur(J,[1,1,1],.55),E=hexC(e);
  [1,-1].forEach(s=>{R.ta(tb([[s*.05,1.68,.17,.012],[s*.14,1.76,.11,.03],[s*.2,1.87,-.02,.03],[s*.17,1.98,-.13,.012]],14),campurH(o.sh,0xffffff,.45));R.ta(tb([[s*.3,1.72,.02,.04],[s*.41,1.74,-.01,.05],[s*.5,1.7,-.05,.008]],10),e)});
  const T=(a,b)=>gget(`tr${a},${b}`,()=>new THREE.TorusGeometry(a,b,8,32));[[.31,1.22,.012],[.335,1.12,.016],[.36,1.01,.012]].forEach(([r,y,t])=>R.ta(T(1,.05),e,[0,y,0],[Math.PI/2,0,0],[r*.87,r*.68,.3+t*8]));R.ta(arnPm(),o.kr||0x8fe8ff,[0,1.12,.222],[0,0,0],[.04,.075,.025],{g:.8});
  if(!o.anak)R.ta(gget('arnjb',()=>{const n=14,m=12,p=[],q=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n*2-1,v=j/m,w=.27+.3*v;p.push(u*w,1.72-v*1.58,-.2-.1*v-.12*Math.sin(v*3)*(1-u*u)+.022*Math.sin(u*13+v*2)*v)}for(let s=0;s<2;s++)for(let j=0;j<m;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i+s*(m+1)*(n+1),a=k+1,b=k+n+1,c=b+1;s?q.push(k,b,a,a,b,c):q.push(k,a,b,a,c,b)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...p,...p.map((x,i)=>i%3===2?x-.006:x)],3));g.setIndex(q);g.computeVertexNormals();return g}),(x,y)=>{const b=.5+.5*Math.sin(y*34+Math.sin(x*9)*.5);return y<.2?E:b>.93?E:campur(J,L,.15+.5*b*(1-y*.35))})},
 // bawahan panjang bergaris seperti cincin Saturnus
 rok(S,o){S.ka([0,1.0,0],[0,.16,0],.28,.4,o.rk,{k:.02}).ko(0,-.29,0,.8,.34,.8,.01,gelap(o.rk,.5),{neg:1,k:.02});const A_=hexC(o.rk),B_=campur(A_,[1,1,1],.5),E=hexC(o.hs||0xe6c77e);S.rip=(x,y,z)=>.016*Math.sin(Math.atan2(x,z)*11)*halus(1,.3,y);S.cat=(x,y,z,C)=>{const b=.5+.5*Math.sin(y*30),d=.5+.5*Math.sin(y*83);return y<.1?[...E,0]:y>.62&&y<.645?[...E,0]:[...campur(A_,B_,b*.6+d*.25),0]}}}};
