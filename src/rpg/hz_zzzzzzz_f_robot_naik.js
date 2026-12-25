/* =====================================================================
   PARA RAKSA NAIK KE SABIT PERAK v2.100 — sebelum menjelajah, kelima robot besar Luna Raya pindah ke kapal induk.
   Yang dipakai robot pajangan Hanggar RAKSA itu sendiri (RKA.pj), jadi rupanya sama dengan yang dimiliki pemain; setelah film mereka berdiri di bilik hanggar kapal (nsBilik) sampai pemain turun.
     nrNaik(f)   putar film (sekali), lalu jalankan f(); kalau RAKSA sudah di kapal, f() langsung jalan
   ===================================================================== */
const NRB=[[-1,42],[-1,76],[-1,110],[-1,143],[-1,176]],NRU=[34,17,0,-17,-34];// tempat mendarat di geladak (meter kapal), urutan robot dari buritan
function nrNaik(f){if(NSB.naik){f&&f();return}if(nsPerang()||NSF.on||NSB.di<1)return;nsFilm('robot',{f,di:NSB.di,p:pl.position.clone(),ry:pl.rotation.y,yw:yaw})}
function nrPajang(id){let o=RKA.pj[id];if(!o){o=RKA.pj[id]=raksaBuat(id);const i=RKID.indexOf(id),[x,z]=blB(PJX[i],PJZ);o.g.position.set(x,.66,z);BLN.G.add(o.g);o.g.visible=false}return o}
const nrDiam=(o,i,t)=>raksaPose(o,{jalan:0,fase:0,jaga:0,serang:null},t+i*2);
function nrPulang(id,i){const o=RKA.pj[id];if(!o)return;const[x,z]=blB(PJX[i],PJZ);o.g.position.set(x,.66,z);o.g.rotation.set(0,0,0)}
function nrBilik(id,i){const o=nrPajang(id),[x,z]=nsW(HSU.rx,HSU.bil[i]);o.g.position.set(x,NSH+.02,z);o.g.rotation.set(0,SBP.ry-Math.PI/2,0);nrDiam(o,i,0)}
let nrG=0;// selama di kapal, tiap bingkai hanya satu robot yang digerakkan
{const f=pajangTick;pajangTick=function(p,t){if(NSF.on&&NSF.k==='robot')return;if(!NSB.naik)return f(p,t);const dl=nsDalam();RKID.forEach((id,i)=>{const o=RKA.pj[id];if(!o)return;o.g.visible=dl;if(dl&&i===nrG)nrDiam(o,i,t/1000)});nrG=(nrG+1)%5}}
const NRF=[];function nrApi(){if(NRF.length)return;const M=NSB.apiR=krApiM(0xdff4ff,0x2a8cff);for(let i=0;i<10;i++){const m=new THREE.Mesh(krApiG(),M);m.rotation.x=-Math.PI/2;m.frustumCulled=false;m.renderOrder=6;m.userData.nc=true;m.visible=false;NRF.push(m)}}
// letak robot i pada detik t: berjalan keluar hanggar, melesat, terbang beriringan, lalu mendarat di geladak
const _nrA=new THREE.Vector3(),_nrB=new THREE.Vector3();
const NRK=RKID.map((id,i)=>{const j=(i-2),d=i*.28,[a,b]=NRB[4-i],q=(a_,b_)=>{const[x,z]=nsW(a_,b_);return[x-BLC[0],z-BLC[1]]},e=q(a-92,b-6),g=q(a-14,b),l=q(a,b);return[[4.4+d,PJX[i]*.8,.1,-116],[5.2+d,PJX[i]*.8,3,-116],[7.4+d,PJX[i]*.72,62,-122],[8.4+d,PJX[i]*.6-14,96+Math.abs(j)*4,-140],[11+d,-70-j*22,176+Math.abs(j)*7,-196+j*10],[13.4+d,e[0],NSY+34,e[1]],[14.8+d,g[0],NSY+30,g[1]],[17+d*.8,l[0],NSY+.02,l[1]],[19,l[0],NSY+.02,l[1]]]});
function nrRobot(t,dt){RKID.forEach((id,i)=>{const o=RKA.pj[id];if(!o)return;const g=o.g,X=PJX[i],K=NRK[i],w0=HGZ+14;NRF.slice(i*2,i*2+2).forEach(m=>m.visible=false);if(t>=19.4){g.visible=true;if(!o.nb){o.nb=1;nrBilik(id,i)}nrDiam(o,i,t);return}g.visible=true;
 if(t<4.4+i*.28){const u=Math.min(1,t/4.2),w=w0+(-116-w0)*u;g.position.set(BLC[0]+X*(1-.2*u),.1,BLC[1]+w);g.rotation.y=0;const jl=u<1?1:0;o.nf=(o.nf||0)+dt*jl*5.4;raksaPose(o,{jalan:jl,fase:o.nf,serang:null},t);return}
 const[x,y,z]=nfKurva(K,t),[X2,,Z2]=nfKurva(K,t+.12),k=K[K.length-2][0],vx=X2-x,vz=Z2-z,v=Math.hypot(vx,vz)/.12,tu=t<k+.1?1:0,mdr=nfA(k-2.4,k-.4,t);g.position.set(BLC[0]+x,y,BLC[1]+z);
 const h=v>4&&mdr<.5?Math.atan2(vx,vz):mdr>=.5?SBP.ry+Math.PI:g.rotation.y;g.rotation.y+=beda(h,g.rotation.y)*Math.min(1,dt*3.2);const cd=Math.min(1,v/60)*.75*(1-mdr);g.rotation.x+=(cd-g.rotation.x)*Math.min(1,dt*4);raksaPose(o,{jalan:0,fase:0,jet:tu*(.6+.4*Math.min(1,v/40)),serang:null},t);
 if(tu){// semburan dari kaki dan punggung
  NRF.slice(i*2,i*2+2).forEach((m,q)=>{const s=g.scale.x||1;if(m.parent!==g)g.add(m);m.visible=true;m.position.set((q?1:-1)*1.5/s,(RKS[id].h>15?.6:2)/s,-.6/s);m.scale.set(.95/s,.95/s,(5.5+Math.random()*1.4)*(1-.5*mdr)/s)});NSB.apiR.uniforms.t.value=t;
  const n=GFX.r?1:2;for(let q=0;q<n;q++){_nrA.set((q?1:-1)*1.6,g.rotation.x>.3?8:1.2,-1.4).applyQuaternion(g.quaternion).add(g.position);_nrB.set((Math.random()-.5)*3,-22,-6).applyQuaternion(g.quaternion);ptk(_nrA.x,_nrA.y,_nrA.z,{c:0xeaf8ff,c1:0x3aa0ff,v:[_nrB.x,_nrB.y,_nrB.z],t:.42,s:2.3,s1:.3})}
  o.ndb=(o.ndb||0)-dt;if(y<16&&o.ndb<=0){o.ndb=GFX.r?.2:.1;const a=Math.random()*6.283;kepul(g.position.x+Math.cos(a)*4,.6,g.position.z+Math.sin(a)*4,{vx:Math.cos(a)*11,vz:Math.sin(a)*11,vy:.8,s:4,s1:13,T:1.7,a:.34,c:.62,d:.7})}}
 else if(!o.nd){o.nd=1;bunyi('tapak',{v:.9,r:.7})}
 if(t>5.1+i*.28&&!o.nl){o.nl=1;bunyi('nyala',{v:.7,r:.8+i*.06})}})}
NFL.robot={T:25,gelap:1,isi:1,dalam:t=>t>=19.6,shot:[
 [0,(t,o,s)=>{nfP(-30+t*1.4,3.2,-96+t*1.2,o);nfP(4,11,-140+t*4,s)},58,'<b>Nakhoda Ratih:</b> Semua RAKSA, bersiap! Kita akan menjelajah.'],
 [4.5,(t,o,s)=>{const u=t-4.5;nfP(68,2.6,-82,o);nfP(4,15+u*u*8,-118,s)},60,'Para penjaga <b>Luna Raya</b> lepas landas!'],
 [8,(t,o,s)=>{const u=t-8,g=RKA.pj.badak.g.position;o.set(g.x+46-u*2,g.y+17,g.z+44);s.set(g.x-60,g.y+12,g.z-40)},60,'Menuju kapal induk <b>Sabit Perak</b>.'],
 [12.8,(t,o,s)=>{const u=t-12.8;nfD(-13+u*.3,8.6-u*.3,8+u*.9,o);nfD(0,24-u*2.3,100,s)},62,'Mendarat satu per satu di <b>geladak</b>.'],
 [19.6,(t,o,s)=>{const u=t-19.6;nfJ(-13+u*.5,4.6+u*.5,-2+u*5.2,o);nfJ(12,9.5,40+u*6,s)},64,'Kelima RAKSA sudah di biliknya. <b>Sabit Perak</b> siap menjelajah!']],
 mulai(){nsSiapkan(true);RKID.forEach(id=>{const o=nrPajang(id);o.g.rotation.set(0,0,0);o.g.visible=true;o.nf=o.nd=o.nl=o.ndb=o.nb=0;const T=PKR.T&&PKR.T[id];if(T)T.g.visible=false});nrApi()},
 gerak(t,dt){nrRobot(t,dt);pl.visible=false;pl.position.copy(NSF.x.p);vy=0;gemuruh(t>4.8&&t<17.5?.5:0,.8)},
 akhir(x){NRF.forEach(m=>m.visible=false);pl.position.copy(x.p);pl.rotation.y=x.ry;yaw=x.yw;nsBilik(true);const[a,b]=nsL(x.p.x,x.p.z);nsTaruh(a,b,x.di,x.ry,x.yw);RS.bl.sq4=1;rsave();rtoast('🤖 Para RAKSA di Sabit Perak','Kelimanya siap ikut menjelajah');x.f&&setTimeout(x.f,400)}};
window.__nsb.nrNaik=nrNaik;
