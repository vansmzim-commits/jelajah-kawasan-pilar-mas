'use strict';
const test = require('node:test'), assert = require('node:assert'), { spawn } = require('child_process'), WebSocket = require('ws');
const PORT = 8123, ASAL = 'https://vansmzim-commits.github.io', tidur = ms => new Promise(r => setTimeout(r, ms));
let proses;
test.before(async () => {
  proses = spawn(process.execPath, [__dirname + '/server.js'], { env: { ...process.env, PORT, MAKS_PEMAIN: 60, MAKS_PER_IP: 60 } });
  await new Promise(r => proses.stdout.once('data', r));
});
test.after(() => proses.kill());

function sambung(origin = ASAL) {
  return new Promise((ok, no) => {
    const ws = new WebSocket('ws://127.0.0.1:' + PORT, { origin }), q = { ws, lihat: new Map(), chat: [], suara: [], total: 0, tutup: 0 };
    q.kirim = o => ws.send(JSON.stringify(o));
    ws.on('error', no); ws.on('close', c => { q.tutup = c; });
    ws.on('message', d => {
      const m = JSON.parse(d);
      if (m.i) { q.id = m.i; ok(q); }
      if (m.c) q.chat.push(m.c);
      if (m.v) q.suara.push(m.v);
      if (m.u) { q.total = m.o; for (const [k, P, L, H] of m.u) { const v = { ...q.lihat.get(k) }; if (P) v.P = P; if (L) v.L = L; if (H) v.H = H; q.lihat.set(k, v); } for (const k of m.x) q.lihat.delete(k); }
    });
  });
}
async function masuk(nama, x, L = {}) { const q = await sambung(); q.kirim({ p: [x, 0, 0, 0, 'Idle'], L: { s: 0, f: 0, u: 0, ...L }, H: { n: nama, c: 'adela' } }); return q; }
const semua = []; const m2 = async (...a) => { const q = await masuk(...a); semua.push(q); return q; };
test.afterEach(async () => { semua.splice(0).forEach(q => q.ws.terminate()); await tidur(150); });

test('pemain saling melihat, bergerak, dan hilang saat keluar', async () => {
  const a = await m2('Ani', 0), b = await m2('Budi', 5); await tidur(700);
  assert.equal(a.lihat.get(b.id).H.n, 'Budi'); assert.equal(b.lihat.get(a.id).H.n, 'Ani'); assert.equal(a.total, 2);
  b.kirim({ p: [9, 0, 1, 2, 'Run'] }); await tidur(400);
  assert.deepEqual(a.lihat.get(b.id).P, [9, 0, 1, 2, 'Run']); assert.equal(a.lihat.get(b.id).H.n, 'Budi');
  b.ws.close(); await tidur(700); assert.equal(a.lihat.size, 0); assert.equal(a.total, 1);
});
test('hanya yang terdekat dikirim, tetapi lawan duel dan teman melawan boss selalu ikut', async () => {
  const a = await m2('A', 0, { u: { i: 'aaaaaaaa', t: 'dddddddd', s: 1 }, f: { b: '4raja', s: 'x' } }); a.kirim({ m: 5 });
  for (let i = 0; i < 12; i++) await m2('dekat' + i, 2 + i);
  const duel = await m2('Duel', 900, { u: { i: 'dddddddd', s: 0 } }), teman = await m2('Teman', 800, { f: { b: '4raja', s: 'y' } });
  await tidur(900); assert.equal(a.lihat.size, 5); assert.ok(a.lihat.has(duel.id)); assert.ok(a.lihat.has(teman.id)); assert.ok(duel.lihat.has(a.id)); assert.equal(a.total, 15);
});
test('chat sampai ke semua dan dibatasi', async () => {
  const a = await m2('A', 0), b = await m2('B', 3000); a.kirim({ c: { n: 'A', t: 'halo' } }); a.kirim({ c: { n: 'A', t: 'spam' } }); await tidur(200);
  assert.deepEqual(b.chat, [{ n: 'A', t: 'halo' }]); assert.equal(a.chat.length, 0);
});
test('perantara suara hanya untuk yang dekat', async () => {
  const a = await m2('A', 0), b = await m2('B', 10), c = await m2('C', 2000); await tidur(100);
  a.kirim({ v: [b.id, { x: 1 }] }); a.kirim({ v: [c.id, { x: 1 }] }); await tidur(200);
  assert.deepEqual(b.suara, [[a.id, { x: 1 }]]); assert.equal(c.suara.length, 0);
});
test('pesan rusak diabaikan, banjir pesan diputus, situs lain ditolak', async () => {
  const a = await m2('A', 0), b = await m2('B', 1); await tidur(600);
  for (const s of ['x', '[]', 'null', '{"p":[1,2]}', '{"p":["a",0,0,0,"Idle"]}', '{"p":[1,0,0,0,"<b>"]}', '{"L":5,"H":[1]}', '{"v":[1]}', '{"c":{"t":1}}']) a.ws.send(s);
  await tidur(400); assert.deepEqual(b.lihat.get(a.id).P, [0, 0, 0, 0, 'Idle']); assert.equal(a.ws.readyState, 1);
  for (let i = 0; i < 400; i++) a.ws.send('{}'); await tidur(300); assert.equal(a.tutup, 1008); assert.equal(b.ws.readyState, 1);
  await assert.rejects(sambung('https://jahat.example'), /403/);
});
test('server penuh menolak dengan 503', async () => {
  for (let i = 0; i < 60; i++) await m2('p' + i, i); await assert.rejects(sambung(), /503/);
});
