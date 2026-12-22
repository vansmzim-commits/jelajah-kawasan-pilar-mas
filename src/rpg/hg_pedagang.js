/* Pedagang di empat lapak Pasar Seni Pilar Mas (v2.3.2). Lapak dibangun pasarSeni() di src/tata.js; sumbu lapaknya diputar -90 derajat. */
{const[X,Z]=TT(1005,558);
[[-9.4,'Ceu Euis','Oleh-oleh','Mochi Sukabumi-nya baru matang, masih lembut!',{shirt:0xef4444,pants:0x1f2937,hair:0x1c1410},[['Mochi Kacang',10,'bowl',0xf8f4ea,0xd9a066],['Mochi Pandan',10,'bowl',0x9bd08a,0xf8f4ea],['Opak Ketan',8,'bowl',0xf0d9a8]]],
 [-3.2,'Mang Dadang','Jajanan','Cilok sama cirengnya hangat, sok dicoba!',{shirt:0x2563eb,pants:0x374151,hat:0xffffff},[['Cilok Bumbu Kacang',5,'bowl',0xe8dcc6,0x8b5a2b],['Cireng Rujak',7,'bowl',0xf3e3c0,0xb45309],['Bubur Ayam Sukabumi',12,'bowl',0xf8f4ea,0xd08a3a]]],
 [3.2,'Teh Yanti','Jus buah','Buahnya segar, langsung dipetik tadi pagi.',{shirt:0x16a34a,pants:0x1f2937,hair:0x2b1d14},[['Jus Mangga',8,'cup',0xfb923c],['Jus Jambu',8,'cup',0xf472b6],['Jus Alpukat',10,'cup',0x9ccc65]]],
 [9.4,'Kang Jajang','Es tradisional','Panas-panas begini paling pas minum es!',{shirt:0xf59e0b,pants:0x1f2937,hat:0x7c2d12},[['Es Doger',8,'cup',0xf9a8d4],['Es Cendol',7,'cup',0x86b86b],['Es Potong',5,'cone',0xf472b6]]]
].forEach(([a,nama,lapak,sapa,look,isi],i)=>{const judul=nama+' · '+lapak,g=human(look);g.position.set(X+3.65,0,Z+a);g.rotation.y=-Math.PI/2;scene.add(g);
 const beli=it=>jajan(it,judul,'. Hatur nuhun!',menu,{oke:'Sama-sama!'}),
  menu=()=>say(judul,`Wilujeng sumping di <b>Pasar Seni</b>!<br>${sapa}<br>Koinmu: <b>🪙${KOIN.ada()}</b>`,[...isi.map(([n,h,k,c,top])=>({t:`${n} · ${hargaJ({h})}`,f:()=>beli({n,h,k,c,top})})),{t:'Nanti dulu',p:1}]),
  n={g,l:g.userData.limbs,t:2+i*2,k:0,wait:0,name:nama,role:lapak+' · E beli',talk:menu};
 n.lb=label(n.name,n.role,2.8);n.lb.position.y=2.95;g.add(n.lb);npcs.push(n)})}
