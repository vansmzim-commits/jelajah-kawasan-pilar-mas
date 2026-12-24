/* =====================================================================
   PELABUHAN NUSANTARA v2.74 — tempat kapal induk Nusantara bersandar, di pasir utara Pantai Pilar Mas.
     PLN.dok     letak kapal saat bersandar (haluan ke selatan, sisi menara menghadap darat)
     PLN.y       tinggi lantai pelabuhan;  PLN.hal, PLN.der  batas halaman dan dermaga tengah [x0,x1,z0,z1]
     PLN.j       jembatan naik: kaki xa, puncak xb, ujung tetap xc, ujung lidah xd, poros z, setengah lebar w
     plnY(x)     tinggi lantai jembatan;  plnDi(x,z)  titik di lantai pelabuhan
   Kapal turun lurus dari atas, jadi benda setinggi lebih dari 14 m harus di timur x = -596.
   Lidah jembatan, papan waktu, awak, dan aturan masuk ada di src/rpg/hz_zzzzzz_zzzzzzzzzz_u_pelabuhan.js.
   ===================================================================== */
const PLN={dok:[-690,-186,0],y:.35,hal:[-598,-452,-298,-88],der:[-655,-598,-232,-140],j:{xa:-500,xb:-636,xc:-645,xd:-650.6,z:-146,w:2.5,h:19.1},
 cahaya:[[-460,-128],[-460,-164],[-506,-128],[-530,-164],[-556,-128],[-584,-164],[-540,-96],[-500,-96],[-470,-200],[-470,-240],[-540,-292],[-500,-292]]};
const plnY=x=>{const J=PLN.j;return x>=J.xa?PLN.y:x<=J.xb?J.h:PLN.y+(J.h-PLN.y)*(J.xa-x)/(J.xa-J.xb)};
const plnDi=(x,z)=>{const a=PLN.hal,b=PLN.der;return x>a[0]&&x<a[1]&&z>a[2]&&z<a[3]||x>b[0]&&x<=b[1]&&z>b[2]&&z<b[3]};
const plnTeks=(a,b,o={})=>cv(o.w||1024,o.h||256,(g,w,h)=>{g.fillStyle=o.bg||'#10335f';g.fillRect(0,0,w,h);g.strokeStyle='#e9b43a';g.lineWidth=h*.035;g.strokeRect(h*.05,h*.05,w-h*.1,h-h*.1);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font=`900 ${h*(b?.4:.5)|0}px Nunito,Arial,sans-serif`;g.fillText(a,w/2,h*(b?.4:.53),w-h*.4);if(b){g.fillStyle='#ffd76a';g.font=`800 ${h*.19|0}px Nunito,Arial,sans-serif`;g.fillText(b,w/2,h*.76,w-h*.4)}});

function bangunPelabuhan(){const A=PNTI,G=A.G,P=PLN,Y=P.y,J=P.j,H=P.hal,D=P.der,OX=-525,OZ=-193,X=x=>x-OX,Z=z=>z-OZ,TAU=6.2832;
 const baru=()=>susunP(OX,OZ),jadi=(K,d,bayang=true)=>{const g=K.jadi(bayang);g.traverse(m=>{m.userData.nc=true});G.add(g);if(d)A.area.push({g,x:OX,z:OZ,d});return g};
 const kaki=new THREE.TorusGeometry(.8,.3,8,18).toNonIndexed(),lengkung=new THREE.TorusGeometry(1,.045,6,20,Math.PI).toNonIndexed();
 // batang lurus antara dua titik
 const btg=(K,a,b,r,c,k='polos',n=8)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d);const q=_tc['btg'+n]||(_tc['btg'+n]=new THREE.CylinderGeometry(1,1,1,n).rotateX(Math.PI/2).toNonIndexed());K.geo(k,q,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,r,L,-Math.asin(d[1]/L),Math.atan2(d[0],d[2]))};

 /* == lantai beton, dinding dermaga, bantalan kapal, dan garis marka == */
 {const K=baru(),L=(a,y,c,k,sk)=>K.lantai(X((a[0]+a[1])/2),Z((a[2]+a[3])/2),a[1]-a[0],a[3]-a[2],y,c,k,sk);L(H,Y,0xd3d5d3,'beton',9);L(D,Y,0xc9ccca,'beton',9);
  // tepi: balok penutup, dinding ke dasar laut, dan strip bahaya
  const tepi=(x0,z0,x1,z1,air)=>{const w=Math.abs(x1-x0),d=Math.abs(z1-z0),mx=X((x0+x1)/2),mz=Z((z0+z1)/2),h=air?8:1.2;K.B(mx,Y-h/2-.02,mz,w+1,h,d+1,0x8f9698);if(air){K.B(mx,Y+.12,mz,w+.7,.26,d+.7,0xb6babb);K.lantai(mx,mz,w+.6,d+.6,Y+.262,0xffffff,'bahaya',2)}};
  tepi(H[0],H[2],H[0],D[2],1);tepi(H[0],D[3],H[0],H[3],1);tepi(D[0],D[2],D[0],D[3],1);tepi(D[0],D[2],D[1],D[2],1);tepi(D[0],D[3],D[1],D[3],1);tepi(H[0],H[2],H[1],H[2]);tepi(H[0],H[3],H[1],H[3]);tepi(H[1],H[2],H[1],H[3]);
  // jalan masuk dan garis pejalan kaki dari gerbang sampai kaki jembatan
  K.lantai(X(-448),Z(J.z),12,9,Y-.02,0xd3d5d3,'beton',9);K.B(X(-442.6),.1,Z(J.z),2.4,.12,9,0xb6babb,0,0,-.13);
  L([J.xa,-452,J.z-3,J.z+3],Y+.02,0x9fb4c8,'paving',2.4);[-3.1,3.1].forEach(s=>L([J.xa,-452,J.z+s-.15,J.z+s+.15],Y+.03,0xe9b43a,'marka'));
  for(let x=-458;x>-496;x-=8)[-1,1].forEach(s=>K.muka('marka',[[X(x-1.6),Y+.035,Z(J.z)],[X(x),Y+.035,Z(J.z)+s*1.5],[X(x+.9),Y+.035,Z(J.z)+s*1.5],[X(x-.7),Y+.035,Z(J.z)]][s>0?'slice':'reverse'](),0xffffff));
  // jalan truk melingkar dan kotak parkir
  L([-592,-458,-190,-180],Y+.02,0xffffff,'aspal',6);for(let x=-588;x<-462;x+=8)L([x,x+4,-185.15,-184.85],Y+.04,0xffffff,'marka');L([-606,-596,-296,-90].map((v,i)=>i<2?v+12:v),Y+.02,0xffffff,'aspal',6);for(let z=-292;z<-94;z+=8)L([-589.2,-588.8,z,z+4],Y+.04,0xffffff,'marka');
  for(let i=0;i<6;i++)L([-484+i*3.4-.07,-484+i*3.4+.07,-122,-116],Y+.03,0xffffff,'marka');
  // tiang pancang dan bantalan karet di muka dermaga
  for(let z=D[2]+4;z<D[3];z+=7){K.C(X(D[0]-.6),-3.4,Z(z),.5,.55,7.4,0x6d7577,12);[.0,-1.15].forEach(y=>K.geo('polos',kaki,0x1d2126,X(D[0]-.95),y-.35,Z(z+3.4),.8,.8,1,0,Math.PI/2))}
  for(let x=D[0]+6;x<D[1]-3;x+=8)[D[2],D[3]].forEach(z=>{K.C(X(x),-3.4,Z(z+(z===D[2]?-.6:.6)),.45,.5,7.4,0x6d7577,12)});
  // penambat kapal
  const tb=(x,z)=>{K.C(X(x),Y+.18,Z(z),.42,.5,.36,0x23282f,14);K.C(X(x),Y+.55,Z(z),.24,.28,.6,0x2c323a,14);K.C(X(x),Y+.92,Z(z),.46,.36,.22,0xe9b43a,14);circ.push([x,z,.4])};P.tambat=[-222,-196,-172,-152];P.tambat.forEach(z=>tb(D[0]+1.5,z));[[-596,-276],[-596,-250],[-596,-108],[-596,-94]].forEach(q=>tb(...q));jadi(K,900,false)}

 /* == pagar kawasan dan pagar tepi air == */
 {const K=baru(),sek=(x0,z0,x1,z1,t,c)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/3.6)),r=Math.atan2(-(z1-z0),x1-x0),mx=(x0+x1)/2,mz=(z0+z1)/2;for(let i=0;i<=n;i++){const u=i/n;K.C(X(x0+(x1-x0)*u),Y+t/2,Z(z0+(z1-z0)*u),.055,.07,t,c,8)}
   (t>2?[.35,.85,1.35,1.85,2.35,2.8]:[.5,1.02]).forEach(y=>K.B(X(mx),Y+y,Z(mz),L,t>2?.045:.07,.05,c,r));if(t>2){K.B(X(mx),Y+.14,Z(mz),L,.32,.26,0xaeb4b8,r);// kawat berduri miring ke luar
    [.12,.26].forEach(k=>K.B(X(mx),Y+t+k,Z(mz),L,.025,.025,0xd9dfe4,r))}obb.push([mx,mz,L/2,.12,r,-9,Y+3.2])};
  const a=0x7d8894,k=0xe9b43a;sek(H[0],H[3],H[1],H[3],3,a);sek(H[0],H[2],H[1],H[2],3,a);sek(H[1],H[2],H[1],J.z-5,3,a);sek(H[1],J.z+5,H[1],H[3],3,a);
  sek(H[0],H[2],H[0],D[2],1.1,k);sek(H[0],D[3],H[0],H[3],1.1,k);sek(D[0],D[2],D[1],D[2],1.1,k);sek(D[0],D[3],D[1],D[3],1.1,k);sek(D[0],D[2],D[0],D[3],1.1,k);jadi(K,420,false)}

 /* == gerbang pelabuhan dan pos jaga == */
 {const K=baru(),gx=X(-452),gz=Z(J.z);[-1,1].forEach(s=>{const z=gz+s*6.2;K.B(gx,Y+3.4,z,2.2,6.8,2.2,0x3b4a5e);K.B(gx,Y+.35,z,2.7,.7,2.7,0x8f9698);[2.2,4.4].forEach(y=>K.B(gx,Y+y,z,2.3,.16,2.3,0xe9b43a));K.B(gx+1.12,Y+3.3,z,.06,1.7,.5,0x9fe8ff);K.geo('sinar',_tb,0x9fe8ff,gx+1.15,Y+3.3,z,.04,1.6,.4);K.geo('sinar',_tb,0x9fe8ff,gx-1.13,Y+3.3,z,.04,1.6,.4);
    // puncak bertingkat seperti candi bentar
    K.B(gx,Y+7.1,z+s*.25,1.8,.6,1.7,0x2c3848);K.B(gx,Y+7.7,z+s*.45,1.4,.6,1.3,0x3b4a5e);K.B(gx,Y+8.3,z+s*.62,1,.6,.9,0x2c3848);K.geo('sinar',_tbg,0xffd76a,gx,Y+9.05,z+s*.7,.34,.6,.34);K.padat(gx,z,1.15,1.15)});
  K.B(gx,Y+5.9,gz,.7,2,10.4,0x10335f);const t=plnTeks('PELABUHAN NUSANTARA','Pangkalan kapal induk · Teluk Pilar Mas');[1,-1].forEach(s=>K.papan(t,9.9,1.9,gx+s*.37,Y+5.9,gz,s*Math.PI/2));
  // palang parkir terangkat dan pos jaga kaca
  [-1,1].forEach(s=>{K.B(gx+2.6,Y+.55,gz+s*4.6,.5,1.1,.5,0xe9b43a);for(let i=0;i<5;i++)K.B(gx+2.6,Y+1.4+i*.78,gz+s*(4.55+i*.1),.12,.76,.14,i%2?0xffffff:0xdc2626,0,-s*.13);K.padat(gx+2.6,gz+s*4.6,.3,.3)});
  {const x=X(-462),z=Z(-134);K.B(x,Y+.15,z,4.4,.3,4,0x8f9698);K.B(x,Y+.85,z,3.8,1.1,3.4,0xe7ebee);K.geo('kacaA',_tb,0x7fa6c4,x,Y+2,z,3.6,1.3,3.2);[[-1.85,-1.65],[1.85,-1.65],[-1.85,1.65],[1.85,1.65]].forEach(([a,b])=>K.B(x+a,Y+1.7,z+b,.16,2.8,.16,0x3b4a5e));K.B(x,Y+3.15,z,4.8,.3,4.4,0x10335f);K.B(x,Y+3.34,z,4.2,.12,3.8,0xe9b43a);K.C(x+1.2,Y+4.2,z,.04,.04,1.8,0xc9d0d6,6);K.geo('sinar',_ts,0xff5a4a,x+1.2,Y+5.15,z,.13,.13,.13);const p=plnTeks('POS JAGA','',{w:512,h:128});K.papan(p,2.6,.6,x,Y+2.9,z-2.26,Math.PI);K.padat(x,z,2.2,2)}
  jadi(K,560)}

 /* == jembatan naik: jalan landai 136 m dari halaman ke geladak == */
 {const K=baru(),z=Z(J.z),w=J.w,S=Math.atan((J.h-Y)/(J.xa-J.xb)),n=34,dx=(J.xa-J.xb)/n,Lp=dx/Math.cos(S);
  for(let i=0;i<n;i++){const x=J.xa-dx*(i+.5),y=plnY(x);K.geo('baja',_tb,i%2?0x59646f:0x626d79,X(x),y-.14,z,Lp+.02,.26,w*2,0,0,-S);if(i%2===0)K.geo('polos',_tb,0x2f363e,X(x),y-.5,z,.3,.5,w*2+.5);
   // garis anti selip
   K.geo('polos',_tb,0x454e58,X(x),y+.005,z,.14,.03,w*1.7,0,0,-S);if(i%4===1)[-1,1].forEach(s=>K.geo('marka',_tb,0xffd76a,X(x),y+.02,z+s*.5,1.3,.02,.2,0,s*.72,-S))}
  [-1,1].forEach(s=>{const zz=z+s*(w+.12),a=[X(J.xa),Y,zz],b=[X(J.xb),J.h,zz],u=(k,y)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+y,zz];
   // balok induk, rangka segitiga, pegangan, dan kaca
   btg(K,u(0,-.3),u(1,-.3),.2,0x2c3848);btg(K,u(.14,-2),u(1,-2),.17,0x2c3848);for(let i=5;i<n;i++){const k=i/n,q=(i+1)/n;btg(K,u(k,i%2?-.3:-2),u(q,i%2?-2:-.3),.09,0x465364,'polos',6)}
   btg(K,u(0,1.12),u(1,1.12),.06,0xe9b43a);btg(K,u(0,.62),u(1,.62),.035,0xdfe5ea,'polos',6);for(let i=0;i<=n;i++){const q=u(i/n,.55);K.B(q[0],q[1],zz,.08,1.14,.08,0xdfe5ea)}
   const d=u(.5,.08);K.geo('sinar',_tb,0x7fe0ff,d[0],d[1],zz-s*.09,Lp*n,.07,.05,0,0,-S)});
  // lengkung bercahaya di atas jembatan
  for(let i=1;i<10;i++){const x=J.xa-(J.xa-J.xb)*i/10,y=plnY(x);K.geo('licin',lengkung,0xe7ebee,X(x),y+1.1,z,(w+.12),3.1,1.6,0,Math.PI/2);K.geo('sinar',lengkung,i%2?0x7fe0ff:0xffd98a,X(x)-.12,y+1.1,z,(w+.02),2.98,.6,0,Math.PI/2)}
  // menara penyangga
  for(let i=2;i<=8;i++){const x=J.xa-(J.xa-J.xb)*i/8,h=plnY(x)-2;if(h<2)continue;[-1,1].forEach(s=>{K.C(X(x),h/2+Y/2,z+s*2.1,.42,.6,h-Y,0xb3babd,16);K.C(X(x),Y+.35,z+s*2.1,.95,1.05,.7,0x8f9698,16);K.C(X(x),Y+1.1,z+s*2.1,.63,.63,.5,0xe9b43a,16);obb.push([x,J.z+s*2.1,.7,.7,0,-9,h-.4])});K.B(X(x),h-.25,z,1.2,.7,6,0xaab1b5);if(h>7)[[Y+1.6,h-1],[h-1,Y+1.6]].forEach(([p,q])=>btg(K,[X(x),p,z-2.1],[X(x),q,z+2.1],.1,0x59646f,'polos',6))}
  // panggung ujung: ruang kendali dan gerbang pintu kapal
  const px=X((J.xb+J.xc)/2);K.geo('baja',_tb,0x59646f,px,J.h-.16,z,9.2,.3,7);K.B(px,J.h-.7,z,9,.8,6.6,0x2c3848);[[-3.8,-2.4],[3.8,-2.4],[-3.8,2.4],[3.8,2.4]].forEach(([a,b])=>{K.C(px+a,(J.h-1)/2,z+b,.5,.7,J.h-1.2,0xb3babd,16);obb.push([(J.xb+J.xc)/2+a,J.z+b,.7,.7,0,-9,15])});[5,10,15].forEach(h=>{[-2.4,2.4].forEach(b=>K.B(px,h,z+b,7.6,.24,.24,0x59646f));[-3.8,3.8].forEach(a=>K.B(px+a,h,z,.24,.24,4.8,0x59646f))});
  [-1,1].forEach(s=>{const zz=z+s*(w+.12);[.62,1.12].forEach(y=>K.B(px,J.h+y,zz,9.2,.07,.07,0xe9b43a));for(let i=0;i<6;i++)K.B(px-4.4+i*1.76,J.h+.55,zz,.08,1.14,.08,0xdfe5ea);const q=X(J.xc+.6);K.B(q,J.h+2.1,z+s*3,1.1,4.2,.9,0x3b4a5e);K.geo('sinar',_tb,0x7fe0ff,q+.57,J.h+2.1,z+s*3,.04,3.4,.22)});
  {const q=X(J.xc+.6);K.B(q,J.h+4.5,z,1.3,.9,7.2,0x10335f);K.papan(plnTeks('KAPAL INDUK NUSANTARA','Selamat datang di geladak',{h:192}),5.8,.86,q+.67,J.h+4.5,z,Math.PI/2);K.papan(plnTeks('KE PANTAI PILAR MAS','',{h:192}),5.8,.86,q-.67,J.h+4.5,z,-Math.PI/2)}
  // tanda di kaki jembatan
  [-1,1].forEach(s=>{const x=X(J.xa+1.6),zz=z+s*3.7;K.B(x,Y+1.9,zz,.8,3.8,.8,0x3b4a5e);K.B(x,Y+3.9,zz,1,.2,1,0xe9b43a);K.geo('sinar',_tbg,0x9fe8ff,x,Y+4.5,zz,.3,.46,.3);K.padat(x,zz,.45,.45)});K.B(X(J.xa+1.6),Y+5.1,z,.35,1,8.2,0x10335f);[1,-1].forEach(s=>K.papan(plnTeks(s>0?'▲ NAIK KE KAPAL INDUK':'▼ KE GERBANG PELABUHAN','',{h:128}),7.6,.92,X(J.xa+1.6)+s*.19,Y+5.1,z,s*Math.PI/2));
  jadi(K,900)}

 /* == derek pelabuhan: kaki portal di rel, menara putar, lengan rangka == */
 {const K=baru(),derek=(cx,cz,ar,c)=>{const x=X(cx),z=Z(cz),d=0x2c3848;[-1,1].forEach(a=>{K.B(x+a*4,Y+.08,z,.3,.16,22,0x59616b);[-1,1].forEach(b=>{K.B(x+a*4,Y+.8,z+b*4.4,1.2,1.2,3.2,d);[-.9,.9].forEach(q=>PROP.roda(K,x+a*4,z+b*4.4+q,.5,.7));btg(K,[x+a*4,Y+1.3,z+b*4.4],[x+a*2.4,13,z+b*2.6],.42,c,'licin',12);K.padat(x+a*4,z+b*4.4,.7,1.7)});K.B(x+a*3.4,7,z,.4,.5,7.2,c);btg(K,[x+a*3.9,2,z-4.3],[x+a*3.4,7,z+3.5],.13,c);btg(K,[x+a*3.9,2,z+4.3],[x+a*3.4,7,z-3.5],.13,c)});
   K.B(x,13.4,z,6.4,1.1,7,d);K.C(x,14.4,z,2.3,2.6,1.2,0x8f9698,24);const C=Math.cos(ar),Q=Math.sin(ar),T=(f,s,y)=>[x+Q*f+C*s,y,z+C*f-Q*s];
   const kb=(f,s,y,a,b,e,w,k='polos')=>{const p=T(f,s,y);K.geo(k,_tb,w,...p,a,b,e,0,ar)};kb(-2.4,0,17,4.6,4,6.4,c,'licin');kb(-5.9,0,16.4,4.2,2.6,1.2,d);kb(2.4,2.5,17.4,2.2,2.6,2.8,0xe7ebee);kb(3.2,2.5,17.8,2,1.5,1.5,0x7fa6c4,'kacaA');[-1.6,0,1.6].forEach(q=>kb(-2.4+q,2.33,17,.08,2.4,.9,d));
   // lengan: empat batang dengan silang
   const p0=[1.4,18],p1=[19,42],sd=(k,s,y)=>{const f=p0[0]+(p1[0]-p0[0])*k,h=p0[1]+(p1[1]-p0[1])*k,m=1.1*(1-k*.6);return T(f-(y?m*.8:0),s*m,h+(y?m*.6:0))};for(const s of[-1,1])for(const y of[0,1])btg(K,sd(0,s,y),sd(1,s,y),.17,c,'licin',8);const n=11;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,e=i%2;for(const s of[-1,1])btg(K,sd(a,s,e),sd(b,s,1-e),.075,c,'polos',5);btg(K,sd(a,e?1:-1,1),sd(b,e?-1:1,1),.075,c,'polos',5);btg(K,sd(a,e?1:-1,0),sd(b,e?-1:1,0),.075,c,'polos',5)}
   const ap=T(-3,0,29);[-1,1].forEach(s=>{btg(K,T(-5,s*1.6,19),ap,.18,d);btg(K,T(.4,s*1.6,19),ap,.18,d);btg(K,ap,sd(1,s,1),.05,0x1d2126,'polos',5);btg(K,ap,T(-7,s,18),.06,0x1d2126,'polos',5)});const uj=T(p1[0],0,p1[1]);btg(K,uj,[uj[0],22,uj[2]],.05,0x1d2126,'polos',5);K.B(uj[0],21.6,uj[2],.9,1.4,.6,0xe9b43a);K.geo('polos',lengkung,0x23282f,uj[0],20.6,uj[2],.45,.5,2,Math.PI);K.geo('sinar',_ts,0xff4a3a,uj[0],p1[1]+.5,uj[2],.28,.28,.28)};
  derek(-576,-206,2.5,0xe0572f);derek(-576,-262,.75,0x2f77c9);jadi(K,900)}

 /* == peti kemas bergelombang, ditumpuk == */
 {const K=baru(),W=[0xc2412d,0x1f6fb2,0x2f8f5b,0xe0a42a,0x6b4fa3,0xd8dde1,0x0f7c86,0xb5562a],kt=(x,z,lt,c,n)=>{const y=Y+.02+lt*2.62,mx=X(x),mz=Z(z),g=new THREE.Color(c).multiplyScalar(.74).getHex();K.B(mx,y+1.3,mz,2.36,2.5,6,c);for(let i=0;i<13;i++)[-1,1].forEach(s=>K.B(mx+s*1.2,y+1.3,mz-2.7+i*.45,.07,2.24,.2,g));[-1,1].forEach(a=>[-1,1].forEach(b=>K.B(mx+a*1.18,y+1.3,mz+b*3,.16,2.6,.16,g)));[.08,2.54].forEach(h=>{[-1,1].forEach(a=>K.B(mx+a*1.18,y+h,mz,.16,.16,6.1,g));[-1,1].forEach(b=>K.B(mx,y+h,mz+b*3,2.4,.16,.16,g))});[-.75,-.3,.3,.75].forEach(a=>K.C(mx+a,y+1.3,mz+3.09,.03,.03,2.3,0xd9dfe4,6));K.B(mx,y+1.3,mz+3.04,.05,2.3,.05,0x23282f)};
  let i=0;for(const[x,z,n]of[[-552,-276,3],[-549,-276,2],[-546,-276,3],[-543,-276,1],[-552,-268,2],[-549,-268,3],[-546,-268,1],[-540,-268,2],[-552,-256,1],[-549,-256,2],[-543,-256,2],[-540,-256,1],[-562,-122,2],[-559,-122,1],[-562,-114,1]]){for(let l=0;l<n;l++)kt(x,z,l,W[(i++*5+l*3)%8]);K.padat(X(x),Z(z),1.3,3.1)}jadi(K,420)}

 /* == dua gudang beratap lengkung == */
 {const K=baru(),gd=(cx,cz,c,no)=>{const x=X(cx),z=Z(cz),w=13,d=11,h=7;K.B(x,Y+.12,z,w*2+1,.24,d*2+1,0x8f9698);// dinding seng dan rangka
   const s1=(a,b)=>K.muka('seng',[[...a],[...b],[b[0],Y+h,b[2]],[a[0],Y+h,a[2]]],c,2);s1([x+w,Y,z-d],[x-w,Y,z-d]);s1([x-w,Y,z-d],[x-w,Y,z+d]);s1([x+w,Y,z+d],[x+w,Y,z-d]);[[-w,-6.5],[6.5,w]].forEach(([a,b])=>s1([x+a,Y,z+d],[x+b,Y,z+d]));
   const m=14,r=k=>{const a=Math.PI*k/m;return[x-Math.cos(a)*w,Y+h+Math.sin(a)*4.2]};for(let i=0;i<m;i++){const a=r(i),b=r(i+1);K.muka('seng',[[a[0],a[1],z+d+.6],[b[0],b[1],z+d+.6],[b[0],b[1],z-d-.6],[a[0],a[1],z-d-.6]],0xcfd6db,2);[d,-d].forEach(q=>K.muka('polos',q>0?[[a[0],Y+h,z+q],[b[0],Y+h,z+q],[b[0],b[1],z+q],[a[0],a[1],z+q]]:[[b[0],Y+h,z+q],[a[0],Y+h,z+q],[a[0],a[1],z+q],[b[0],b[1],z+q]],0x10335f))}
   [-w,-6.5,6.5,w].forEach(a=>K.B(x+a,Y+h/2,z+d+.1,.5,h,.5,0x3b4a5e));K.B(x,Y+h-.2,z+d+.15,w*2+.6,.6,.6,0x3b4a5e);// pintu gulung setengah terbuka, isi gudang
   K.B(x,Y+h-1.6,z+d-.1,12.6,2.4,.2,0xdfe5ea);for(let i=0;i<5;i++)K.B(x,Y+h-2.6+i*.46,z+d+.02,12.6,.06,.1,0x9aa5b0);K.B(x,Y+h-2.85,z+d,12.8,.2,.3,0xe9b43a);K.B(x,Y+2.2,z-d+.4,12,.14,2.4,0xe0a42a);K.B(x,Y+4.2,z-d+.4,12,.14,2.4,0xe0a42a);for(let i=0;i<8;i++)PROP.peti(K,x-5.4+i*1.5,z-d+1.2,1.1,[0xb0814e,0x9c6f41,0xc29a63][i%3],i%2?Y:2.62);[[-8.6,5],[-8.6,3.4],[8.6,4.6],[9.6,3]].forEach(([a,b],i)=>PROP.tong(K,x+a,z+b,[0x2563eb,0xdc2626,0xf59e0b][i%3]));
   K.papan(plnTeks('GUDANG '+no,'Perbekalan Nusantara',{h:256}),8,2,x,Y+h+1.5,z+d+.05,0);for(const a of[-4,4])K.geo('sinar',_tb,0xfff0c4,x+a,Y+h-.6,z+d+.5,1,.12,.3);
   K.padat(x,z-d,w,.3);K.padat(x-w,z,.3,d);K.padat(x+w,z,.3,d);[-1,1].forEach(s=>K.padat(x+s*9.75,z+d,3.3,.35));K.padat(x,z-d+1,6.6,1.1)};
  gd(-512,-224,0x9fb4c8,1);gd(-512,-262,0xb9c4a8,2);jadi(K,480)}

 /* == menara pengawas == */
 {const K=baru(),x=X(-474),z=Z(-276);K.C(x,Y+.6,z,4.6,5,1.2,0x8f9698,24);K.C(x,Y+12,z,2.2,3,23,0xe7ebee,24,'licin');[5,11,17].forEach(y=>K.C(x,Y+y,z,2.92-(y-5)*.035,2.95-(y-5)*.035,.5,0x10335f,24));for(let i=0;i<6;i++)K.geo('kacaA',_tb,0x4b6f8f,x+Math.sin(i*1.05)*2.6,Y+4+i*3.1,z+Math.cos(i*1.05)*2.6,.9,1.5,.4,0,i*1.05);
  K.C(x,Y+24.2,z,5.4,2.6,2.4,0x3b4a5e,8);K.C(x,Y+27.2,z,6,5,3.6,0x4b7696,8,'kacaA');for(let i=0;i<8;i++){const a=(i+.5)*TAU/8;btg(K,[x+Math.sin(a)*5,Y+25.3,z+Math.cos(a)*5],[x+Math.sin(a)*6,Y+29,z+Math.cos(a)*6],.14,0xe7ebee)}K.C(x,Y+29.4,z,6.2,6.7,.8,0x10335f,8);K.C(x,Y+29.9,z,5,5.6,.4,0xe9b43a,8);K.C(x,Y+33,z,.1,.2,6,0xd9dfe4,8);[31,32.4,33.8].forEach((y,i)=>K.B(x,Y+y,z,3-i*.8,.08,.08,0xd9dfe4,i));K.geo('sinar',_ts,0xff4a3a,x,Y+36.2,z,.32,.32,.32);K.B(x+2.6,Y+31,z,2.6,1.5,.3,0xe7ebee,.6);
  for(let i=0;i<20;i++){const a=i*TAU/20;K.C(x+Math.sin(a)*5.4,Y+25.8,z+Math.cos(a)*5.4,.04,.04,1,0xe9b43a,5)}K.B(x,Y+1.9,z+3.1,1.5,2.4,.3,0x24384e);K.bulat(x,z,4.8);
  const t=plnTeks('MENARA PENGAWAS','',{h:160});K.papan(t,5,.8,x,Y+3.7,z+3.12,0);jadi(K,900)}

 /* == kendaraan, tangki, lampu sorot, dan perlengkapan == */
 {const K=baru();for(const[x,z,r,c]of[[-482.3,-119,0,0x1f4f8f],[-475.5,-119,0,0xdfe5ea],[-468.7,-119,0,0x2f8f5b]])PROP.mobil(K,X(x),Z(z),r,c);
  const truk=(cx,cz,r,c)=>{const Q=susunP(cx,cz,r);PROP.bodi(Q,[[2.6,.7],[4.9,.7],[5,1.7],[4.5,2.9],[2.6,3]],2.3,c);Q.muka('kacaA',[[-1,1.8,4.98],[1,1.8,4.98],[.95,2.7,4.6],[-.95,2.7,4.6]],0x24384e);Q.B(0,.85,-1,1.1,.3,9.6,0x23282f);Q.B(0,1.15,-1.7,2.4,.2,7.6,0x59616b);Q.B(0,2.6,-1.7,2.36,2.6,7,0x1f6fb2);for(let i=0;i<14;i++)[-1,1].forEach(s=>Q.B(s*1.2,2.6,-5+i*.51,.06,2.3,.22,0x174f80));[-1.06,1.06].forEach(s=>{[3.6,-3.4,-4.6].forEach(z=>PROP.roda(Q,s,z,.52,.42,Math.sign(s)));Q.geo('sinar',_tb,0xfff4cf,s*.75,1.15,5.02,.34,.2,.06)});Q.padat(0,-.2,1.3,5.3);const g=Q.jadi();g.traverse(m=>{m.userData.nc=true});G.add(g);g.position.y=Y;A.area.push({g,x:cx,z:cz,d:300})};truk(-524,-187.6,Math.PI/2,0xe0572f);truk(-593,-128,0,0xe7ebee);
  // forklift dengan palet
  const fork=(cx,cz)=>{const x=X(cx),z=Z(cz);K.B(x,Y+.75,z-.3,1.2,.7,1.9,0xe9b43a);K.B(x,Y+1.05,z-1.1,1.2,.9,.5,0x2c3239);[[-.52,-.9],[.52,-.9],[-.52,.4],[.52,.4]].forEach(([a,b])=>K.B(x+a,Y+1.6,z+b,.08,1.7,.08,0x2c3239));K.B(x,Y+2.45,z-.25,1.2,.08,1.5,0x2c3239);[-.4,.4].forEach(a=>{K.B(x+a,Y+1.5,z+.85,.1,2.8,.12,0x59616b);K.B(x+a*.7,Y+.32,z+1.6,.14,.06,1.4,0x8f9698)});[-.6,.6].forEach(a=>{PROP.roda(K,x+a,z+.45,.34,.25,Math.sign(a));PROP.roda(K,x+a,z-.95,.28,.25,Math.sign(a))});PROP.peti(K,x,z+1.7,1.05,0xb0814e,Y+.36);K.padat(x,z+.3,.8,2)};fork(-531,-206);fork(-560,-246);
  // dua tangki bahan bakar dengan tangga melingkar
  [[-470,-222],[-470,-208]].forEach(([a,b])=>{const x=X(a),z=Z(b);K.C(x,Y+3.4,z,4.4,4.4,6.8,0xeef1f3,32,'licin');K.C(x,Y+7.1,z,1,4.4,.7,0xdfe5ea,32);[1,6.5].forEach(y=>K.C(x,Y+y,z,4.46,4.46,.24,0x10335f,32));K.C(x,Y+3.8,z,4.44,4.44,.9,0xe9b43a,32);for(let i=0;i<18;i++){const q=i*.2;K.B(x+Math.sin(q)*4.75,Y+.5+i*.37,z+Math.cos(q)*4.75,.75,.07,.5,0x59616b,q)}K.bulat(x,z,5)});btg(K,[X(-470),Y+.5,Z(-217.6)],[X(-470),Y+.5,Z(-212.4)],.18,0xdc2626);btg(K,[X(-474.4),Y+.5,Z(-215)],[X(-590),Y+.5,Z(-238)],.16,0xdc2626);for(let i=0;i<9;i++)K.B(X(-484-i*12),Y+.22,Z(-217-i*2.4),.3,.45,.6,0x8f9698);
  // tiang lampu sorot tinggi
  P.sorot=[[-590,-236],[-590,-134],[-456,-290],[-456,-96]];P.sorot.forEach(([a,b])=>{const x=X(a),z=Z(b);K.C(x,9,z,.18,.32,18,0x8a95a0,12);K.C(x,Y+.4,z,.7,.8,.8,0x8f9698,14);K.C(x,17.6,z,1.7,1.7,.25,0x59616b,18);for(let i=0;i<6;i++){const q=i*TAU/6;K.B(x+Math.sin(q)*1.7,17.4,z+Math.cos(q)*1.7,.9,.6,.4,0x2c3239,q,.5);K.geo('sinar',_tb,0xfff6d8,x+Math.sin(q)*1.88,17.28,z+Math.cos(q)*1.88,.76,.46,.1,.5,q)}K.bulat(x,z,.75)});
  P.cahaya.forEach(([a,b])=>lampu({C:(p,h,...r)=>K.C(p,h+Y,...r),B:(p,h,...r)=>K.B(p,h+Y,...r),bulat:K.bulat},X(a),Z(b),4));
  for(let i=0;i<7;i++)PROP.kerucut(K,X(-592+i*.0),Z(-226+i*5));[[-566,-140],[-566,-143]].forEach(([a,b])=>PROP.pembatas(K,X(a),Z(b),Math.PI/2));[[-540,-138],[-541.5,-138],[-540.7,-136.6]].forEach(([a,b],i)=>PROP.tong(K,X(a),Z(b),[0x2563eb,0xf59e0b,0xdc2626][i]));[[-536,-138,1.4],[-534.4,-138,1.2],[-535.4,-136.2,1.3]].forEach(([a,b,s])=>PROP.peti(K,X(a),Z(b),s,0xb0814e));[[-464,-110],[-464,-104]].forEach(([a,b])=>PROP.pot(K,X(a),Z(b),3,Math.PI/2));[[-464,-156],[-470,-156]].forEach(([a,b])=>bangkuT(K,X(a),Z(b),0));
  // tiang bendera merah putih
  {const x=X(-466),z=Z(-162);K.C(x,6.6,z,.06,.1,13,0xe7ebee,10);K.B(x-1.6,12.4,z,3.1,.95,.04,0xd7262e);K.B(x-1.6,11.45,z,3.1,.95,.04,0xffffff);K.C(x,Y+.2,z,.8,1,.4,0xb6babb,16);K.bulat(x,z,.6)}
  jadi(K,480)}
}
