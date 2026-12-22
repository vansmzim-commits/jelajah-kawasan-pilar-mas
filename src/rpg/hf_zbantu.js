/* badan rinci untuk Ksatria Bantuan (data model ada di WRG, posisinya diatur gz_zzz_imbang.js) */
WRG['Ksatria Bimo']={rb:'helm',bj:'kemeja',x:['alis']};WRG['Ksatria Sari']={f:1,rb:'kuncir',bj:'kemeja',x:['anting']};
KSB.forEach(k=>{const W=rinciWarga(k.g,k.n,k.look,k);if(W)WG.push(W)});
