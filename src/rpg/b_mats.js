/* ---------- bahan & tekstur Kota Petualang ---------- */
const TXC={};
function ptex(key,w,h,fn){if(TXC[key])return TXC[key];const t=cv(w,h,fn);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return TXC[key]=t}
const MC={};
function tmat(key,painter,rx=1,ry=1,o={}){const k=key+'|'+rx+'|'+ry+'|'+(o.c||'');if(MC[k])return MC[k];let t=painter();if(rx!==1||ry!==1){t=t.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry)}
 return MC[k]=new THREE.MeshLambertMaterial(Object.assign({map:t},o.c?{color:o.c}:{}))}
const noise=(g,w,h,a,n=900)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${Math.random()*a})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*3,2+Math.random()*3)}};
const T_STONE=()=>ptex('stone',256,256,(g,w,h)=>{g.fillStyle='#b9ab95';g.fillRect(0,0,w,h);const rh=32;
 for(let r=0;r<8;r++){const off=r%2?32:0;for(let c=-1;c<5;c++){const x=c*64+off,y=r*rh,v=200+Math.random()*30|0;g.fillStyle=`rgb(${v},${v-12},${v-30})`;g.fillRect(x+2,y+2,60,rh-4);
  g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x+2,y+2,60,3);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+2,y+rh-5,60,3)}}noise(g,w,h,.08)});
const T_DSTONE=()=>ptex('dstone',256,256,(g,w,h)=>{g.fillStyle='#5d636e';g.fillRect(0,0,w,h);for(let r=0;r<6;r++){const off=r%2?40:0;for(let c=-1;c<4;c++){const x=c*80+off,y=r*43,v=120+Math.random()*30|0;
 g.fillStyle=`rgb(${v},${v+4},${v+14})`;g.fillRect(x+3,y+3,74,37);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+3,y+3,74,4)}}noise(g,w,h,.1)});
const T_COBBLE=()=>ptex('cobble',256,256,(g,w,h)=>{g.fillStyle='#6f6a62';g.fillRect(0,0,w,h);for(let y=0;y<9;y++)for(let x=0;x<9;x++){const cx=x*29+(y%2)*14+Math.random()*5,cy=y*29+Math.random()*5,v=150+Math.random()*50|0;
 g.fillStyle=`rgb(${v},${v-8},${v-22})`;g.beginPath();g.ellipse(cx,cy,12+Math.random()*2,11,Math.random(),0,7);g.fill();g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.ellipse(cx-3,cy-4,6,4,0,0,7);g.fill()}});
const T_WOOD=()=>ptex('wood',256,256,(g,w,h)=>{for(let i=0;i<8;i++){const v=110+Math.random()*30|0;g.fillStyle=`rgb(${v+30},${v-5},${v-40})`;g.fillRect(i*32,0,32,h);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(i*32,0,2,h);
 g.strokeStyle='rgba(60,30,10,.25)';for(let k=0;k<5;k++){g.beginPath();const x=i*32+6+Math.random()*20;g.moveTo(x,0);g.bezierCurveTo(x+6,h*.3,x-6,h*.6,x+3,h);g.stroke()}}});
const T_ROOF=(c1,c2)=>ptex('roof'+c1,256,256,(g,w,h)=>{g.fillStyle=c2;g.fillRect(0,0,w,h);for(let r=0;r<9;r++)for(let c=-1;c<9;c++){const x=c*32+(r%2)*16,y=r*30;g.fillStyle=c1;g.beginPath();g.moveTo(x,y);g.lineTo(x+30,y);g.lineTo(x+30,y+18);g.quadraticCurveTo(x+15,y+34,x,y+18);g.closePath();g.fill();
 g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x+2,y+2,26,4)}});
const T_GRASS=()=>ptex('grass',256,256,(g,w,h)=>{g.fillStyle='#5b9a3c';g.fillRect(0,0,w,h);for(let i=0;i<2500;i++){const v=Math.random();g.fillStyle=v<.33?'#6fb04a':v<.66?'#4d8a33':'#82c05a';g.fillRect(Math.random()*w,Math.random()*h,2,4)}});
const T_WILD=()=>ptex('wild',256,256,(g,w,h)=>{g.fillStyle='#4d7a32';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const v=Math.random();g.fillStyle=v<.3?'#6b8f3a':v<.6?'#3f6a2a':v<.8?'#7a6a3a':'#5c8a3a';g.fillRect(Math.random()*w,Math.random()*h,2,5)}});
const T_MARBLE=()=>ptex('marble',256,256,(g,w,h)=>{g.fillStyle='#f3efe6';g.fillRect(0,0,w,h);g.strokeStyle='rgba(150,140,130,.35)';for(let i=0;i<14;i++){g.lineWidth=0.6+Math.random()*1.5;g.beginPath();let x=Math.random()*w,y=0;g.moveTo(x,y);while(y<h){x+=(Math.random()-.5)*30;y+=20;g.lineTo(x,y)}g.stroke()}});
const T_SAND=()=>ptex('sand',256,256,(g,w,h)=>{g.fillStyle='#dcc38f';g.fillRect(0,0,w,h);noise(g,w,h,.12,2500)});
const M_STONE=(rx=1,ry=1)=>tmat('stone',T_STONE,rx,ry),M_DSTONE=(rx=1,ry=1)=>tmat('dstone',T_DSTONE,rx,ry),M_WOOD=(rx=1,ry=1)=>tmat('wood',T_WOOD,rx,ry),M_MARBLE=(rx=1,ry=1)=>tmat('marble',T_MARBLE,rx,ry);
const M_ROOF=(c1,c2,rx=2,ry=2)=>tmat('roof'+c1,()=>T_ROOF(c1,c2),rx,ry);
const GOLD=new THREE.MeshPhongMaterial({color:0xe0a92a,specular:0xfff1b0,shininess:70,emissive:0x3a2600});
const SILVER=new THREE.MeshPhongMaterial({color:0xc9d1d9,specular:0xffffff,shininess:90,emissive:0x1a1f26});
const IRON=new THREE.MeshPhongMaterial({color:0x6b7280,specular:0xcccccc,shininess:40});
const WIN=new THREE.MeshLambertMaterial({color:0x2b3346,emissive:0xffb547,emissiveIntensity:0});
const FLAME=new THREE.MeshBasicMaterial({color:0xffa53a});
const GLOWS=[];// sprite cahaya yang menyala saat malam
const glowTex=ptex('glow',64,64,(g,w,h)=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,220,150,1)');r.addColorStop(.4,'rgba(255,170,60,.5)');r.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const glowSprite=(par,x,y,z,s=3,c=0xffc070,day=0.0)=>{const m=new THREE.SpriteMaterial({map:glowTex,color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0});const sp=new THREE.Sprite(m);sp.position.set(x,y,z);sp.scale.set(s,s,1);sp.userData.day=day;par.add(sp);GLOWS.push(sp);return sp};

/* ---------- penolong bangun ---------- */
const GC={};const gget=(k,f)=>GC[k]||(GC[k]=f());
const BOXG=box;
const cylG=(rt,rb,h,s=16,open=false)=>gget(`c${rt},${rb},${h},${s},${open}`,()=>new THREE.CylinderGeometry(rt,rb,h,s,1,open));
const sphG=(r,a=16,b=12)=>gget(`s${r},${a},${b}`,()=>new THREE.SphereGeometry(r,a,b));
const coneG=(r,h,s=16)=>gget(`k${r},${h},${s}`,()=>new THREE.ConeGeometry(r,h,s));
function GRP(x,z,ry=0,par=scene){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;par.add(g);return g}
function MK(g,geo,m,x,y,z,sx=1,sy=1,sz=1,ry=0,cs=true){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);if(ry)o.rotation.y=ry;o.castShadow=cs;o.receiveShadow=true;g.add(o);return o}
const BX=(g,w,h,d,m,x,y,z,ry=0,cs=true)=>MK(g,BOXG,m,x,y,z,w,h,d,ry,cs);
function toW(g,lx,lz){const c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y);return[g.position.x+lx*c+lz*s,g.position.z-lx*s+lz*c]}
const colB=(g,lx,lz,hw,hd,y0,y1)=>{const[x,z]=toW(g,lx,lz);obb.push(y0===undefined?[x,z,hw,hd,g.rotation.y]:[x,z,hw,hd,g.rotation.y,y0,y1])};
const colC=(g,lx,lz,r)=>{const[x,z]=toW(g,lx,lz);circ.push([x,z,r])};
// papan nama kayu berbingkai emas
function boardTex(t,sub,bg='#6b3f1f',fg='#ffe9a8',w=512,h=160){return cv(w,h,(g)=>{g.fillStyle=bg;rrect(g,4,4,w-8,h-8,22);g.fill();g.strokeStyle='#e0a92a';g.lineWidth=8;g.stroke();
 g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;for(let i=24;i<h-10;i+=22){g.beginPath();g.moveTo(14,i);g.lineTo(w-14,i);g.stroke()}
 g.fillStyle=fg;g.textAlign='center';g.font=`900 ${sub?56:66}px Nunito,sans-serif`;g.fillText(t,w/2,sub?h*0.46:h/2+22,w-40);if(sub){g.fillStyle='#fff';g.font='700 30px Nunito,sans-serif';g.fillText(sub,w/2,h*0.8,w-40)}})}
function signBoard(g,t,sub,w,h,x,y,z,ry=0,bg,fg){const tx=boardTex(t,sub,bg,fg);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tx}));m.position.set(x,y,z);m.rotation.y=ry;g.add(m);
 const b=BX(g,w+0.12,h+0.12,0.08,M_WOOD(),x,y,z,ry);b.position.x-=Math.sin(ry)*0.05;b.position.z-=Math.cos(ry)*0.05;return m}
// lambang bintang perisai Pilar Mas (untuk bendera & perisai)
const crestTex=(bg='#10335f',fg='#e0a92a',w=256,h=384,txt='PILAR MAS')=>cv(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.fillRect(0,0,w,14);g.fillRect(0,h-60,w,6);
 g.beginPath();g.moveTo(w*.5,70);g.lineTo(w*.82,100);g.lineTo(w*.8,200);g.quadraticCurveTo(w*.72,262,w*.5,290);g.quadraticCurveTo(w*.28,262,w*.2,200);g.lineTo(w*.18,100);g.closePath();g.fill();
 g.fillStyle=bg;starPath(g,w*.5,180,48,20);g.fill();g.fillStyle=fg;g.font='900 30px Nunito,sans-serif';g.textAlign='center';g.fillText(txt,w/2,h-20,w-16);
 for(let i=0;i<8;i++){g.beginPath();g.moveTo(i*w/8,h);g.lineTo(i*w/8+w/16,h-26);g.lineTo((i+1)*w/8,h);g.fillStyle=bg;g.fill()}});
function starPath(g,cx,cy,R,r,n=5){g.beginPath();for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,rr=i%2?r:R;i?g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):g.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}g.closePath()}
const starShape=(R,r)=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,rr=i%2?r:R;i?s.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):s.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}return s};
const STARG=new THREE.ExtrudeGeometry(starShape(0.5,0.22),{depth:0.14,bevelEnabled:true,bevelThickness:0.05,bevelSize:0.04,bevelSegments:2});STARG.center();
const FLAGS=[];// bendera berkibar
function flag(par,x,y,z,tx,w=1.6,h=2.4,ry=0){const geo=new THREE.PlaneGeometry(w,h,8,1);geo.translate(w/2,0,0);const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tx,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry;par.add(m);
 const p=geo.attributes.position;m.userData.base=Float32Array.from(p.array);FLAGS.push(m);return m}
const FLAGTX=crestTex();
const FLAGRED=crestTex('#b91c1c','#ffd23f',256,384,'KSATRIA');
// obor dinding/tiang
function torch(par,x,y,z,h=0){MK(par,cylG(0.07,0.09,0.7+h,8),M_WOOD(),x,y-0.35-h/2,z,1,1,1,0,false);MK(par,cylG(0.16,0.09,0.22,8),IRON,x,y+0.05,z,1,1,1,0,false);
 const f=MK(par,coneG(0.13,0.42,8),FLAME,x,y+0.33,z,1,1,1,0,false);f.userData.flame=1;FLAMES.push(f);glowSprite(par,x,y+0.4,z,3.4)}
const FLAMES=[];
// lampu taman bergaya klasik
function lamp(par,x,z){MK(par,cylG(0.09,0.14,3.6,8),IRON,x,1.8,z,1,1,1,0,true);MK(par,cylG(0.28,0.28,0.12,8),IRON,x,0.06,z,1,1,1,0,false);
 MK(par,cylG(0.22,0.14,0.5,6),WIN,x,3.85,z,1,1,1,0,false);MK(par,coneG(0.3,0.28,6),IRON,x,4.24,z,1,1,1,0,false);MK(par,sphG(0.07,8,6),GOLD,x,4.42,z,1,1,1,0,false);glowSprite(par,x,3.85,z,4.2);
 const[wx,wz]=toW(par,x,z);circ.push([wx,wz,0.25])}
