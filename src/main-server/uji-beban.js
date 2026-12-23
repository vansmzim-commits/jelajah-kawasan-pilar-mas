/* Uji beban: node uji-beban.js [alamat] [jumlah] [detik]
   Contoh: node uji-beban.js wss://game.pilarmas.online 300 20 (jalankan saat tidak ada yang bermain) */
'use strict';
const WebSocket = require('ws');
const url = process.argv[2] || 'ws://127.0.0.1:8080', N = +process.argv[3] || 300, DTK = +process.argv[4] || 10;
const tidur = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const P = []; let byte = 0, pesan = 0, gagal = 0, putus = 0, ukur = false; const jeda = [];
  for (let i = 0; i < N; i++) {
    const ws = new WebSocket(url, { origin: 'https://vansmzim-commits.github.io' }), q = { ws, x: Math.random() * 300, z: Math.random() * 300, h: Math.random() * 6, t: 0 };
    ws.on('error', () => { gagal++; }); ws.on('close', () => { if (ukur) putus++; });
    ws.on('message', d => { if (!ukur) return; byte += d.length; pesan++; const n = performance.now(); if (q.t) jeda.push(n - q.t); q.t = n; });
    ws.on('open', () => {
      ws.send(JSON.stringify({ m: 22, p: [q.x, 0, q.z, 0, 'Idle'], L: { s: 0, d: 0, w: 0, f: 0, u: { i: 'u' + i, l: 5, b: 0 }, k: 0 }, H: { n: 'Uji ' + i, c: 'kustom', q: '100000010', v: 'x'.repeat(80), x: 'abcdef' } }));
      q.iv = setInterval(() => { q.h += (Math.random() - .5) * .4; q.x += Math.cos(q.h) * .9; q.z += Math.sin(q.h) * .9; ws.send(JSON.stringify({ p: [+q.x.toFixed(2), 0, +q.z.toFixed(2), +q.h.toFixed(2), 'Run'] })); }, 110);
    });
    P.push(q); if (i % 10 === 9) await tidur(50);
  }
  await tidur(2000); ukur = true; const t0 = performance.now(); await tidur(DTK * 1000); ukur = false; const s = (performance.now() - t0) / 1000;
  jeda.sort((a, b) => a - b);
  console.log(`${N} pemain: gagal ${gagal}, putus ${putus}, kiriman ${(pesan / N / s).toFixed(1)}/detik, jeda p95 ${Math.round(jeda[Math.floor(jeda.length * .95)])} ms, ${(byte / N / s / 1024).toFixed(1)} KB/detik per pemain (${(byte / N / s * 3600 / 1e6).toFixed(0)} MB/jam), server keluar ${(byte * 8 / s / 1e6).toFixed(1)} Mbps`);
  P.forEach(q => { clearInterval(q.iv); q.ws.terminate(); }); process.exit(0);
})();
