/* Server main bareng "Jelajah Kawasan Pilar Mas".
   Satu dunia untuk semua pemain. Tiap HP hanya dikirimi pemain di sekitarnya (paling banyak BATAS_LIHAT),
   ditambah lawan duel dan teman yang melawan musuh yang sama, supaya ringan walau ratusan orang online.

   Pesan pemain -> server (JSON):
     {p:[x,y,z,arah,gerak], L:{...}, H:{...}}   hanya bagian yang berubah; L = keadaan ringan, H = nama dan penampilan
     {m:20}                                      jumlah pemain yang sanggup digambar HP ini
     {c:{n,t}}                                   chat ke semua pemain
     {v:[id,data]}                               perantara sambungan suara; suaranya sendiri langsung antar HP
   Pesan server -> pemain:
     {i:idku} · {o:jumlahOnline,u:[[id,p|0,L|0,H|0],...],x:[idYangHilang]} · {c:{n,t}} · {v:[idPengirim,data]}
   Isi L dan H tidak ditafsirkan di sini (kecuali f.b, u.i, u.t), jadi game boleh menambah isian baru tanpa mengganti server. */
'use strict';
const http = require('http');
const { WebSocketServer } = require('ws');

const PORT = +process.env.PORT || 8080;
const HOST = process.env.HOST || '127.0.0.1';
const MAKS = +process.env.MAKS_PEMAIN || 500;
const MAKS_IP = +process.env.MAKS_PER_IP || 150; // satu WiFi atau satu operator seluler bisa berbagi satu IP
const ASAL = (process.env.ASAL || 'https://vansmzim-commits.github.io').split(',').map(s => s.trim());
const DETAK = 125;            // ms antar kiriman (8 kali per detik)
const BATAS_LIHAT = 40;
const DEKAT = 12;             // pemain terdekat dikirim tiap detak, sisanya tiap dua detak
const TUNGGAKAN = 128 * 1024; // sambungan yang macet dilewati dulu

const pemain = new Map();
const perIP = new Map();
let nomor = 0;

/* ---------- pemeriksaan isi pesan ---------- */
const objek = o => !!o && typeof o === 'object' && !Array.isArray(o);
const nilai = v => typeof v === 'number' ? Number.isFinite(v) : typeof v === 'string' ? v.length <= 400 : typeof v === 'boolean';
function isian(o, dalam) {
  if (!objek(o)) return null;
  const h = {};
  for (const k of Object.keys(o).slice(0, 16)) {
    if (!/^[a-z]{1,4}$/i.test(k)) continue;
    if (nilai(o[k])) h[k] = o[k];
    else if (dalam && objek(o[k])) h[k] = isian(o[k], false);
  }
  return h;
}
function letak(p) {
  if (!Array.isArray(p) || p.length !== 5) return null;
  for (let i = 0; i < 4; i++) if (!Number.isFinite(p[i]) || Math.abs(p[i]) > 5000) return null;
  return typeof p[4] === 'string' && /^[A-Za-z]{1,20}$/.test(p[4]) ? p : null;
}

/* ---------- pesan masuk ---------- */
function terima(q, data) {
  const kini = Date.now();
  q.jatah = Math.min(120, q.jatah + (kini - q.isi) * 0.04); q.isi = kini; // rata-rata 40 pesan per detik
  if (--q.jatah < 0) return q.ws.close(1008, 'terlalu banyak pesan');
  let m; try { m = JSON.parse(data); } catch (e) { return; }
  if (!objek(m)) return;
  if (m.p) { const p = letak(m.p); if (p) { q.x = p[0]; q.z = p[2]; q.P = JSON.stringify(p); q.vP++; } }
  if (m.L) {
    const L = isian(m.L, true);
    if (L) {
      q.L = JSON.stringify(L); q.vL++;
      q.lawan = objek(L.f) && !L.f.o && typeof L.f.b === 'string' ? L.f.b : '';
      q.duel = objek(L.u) && typeof L.u.i === 'string' ? L.u.i : '';
      q.duelKe = objek(L.u) && typeof L.u.t === 'string' ? L.u.t : '';
    }
  }
  if (m.H) { const H = isian(m.H, false); if (H) { q.H = JSON.stringify(H); q.vH++; } }
  if (Number.isFinite(m.m)) q.maks = Math.max(4, Math.min(BATAS_LIHAT, m.m | 0));
  if (objek(m.c) && typeof m.c.t === 'string' && typeof m.c.n === 'string') {
    if (kini - q.chat < 800) return;
    q.chat = kini;
    const s = JSON.stringify({ c: { n: m.c.n.slice(0, 16), t: m.c.t.slice(0, 120) } });
    for (const o of pemain.values()) if (o !== q) kirim(o, s);
  }
  if (Array.isArray(m.v) && objek(m.v[1])) {
    const o = pemain.get(m.v[0]);
    if (o && o !== q && Math.hypot(o.x - q.x, o.z - q.z) < 120) kirim(o, JSON.stringify({ v: [q.id, m.v[1]] }));
  }
}
function kirim(q, s) { if (q.ws.readyState === 1 && q.ws.bufferedAmount < TUNGGAKAN) { q.ws.send(s); return true; } return false; }

/* ---------- siapa melihat siapa ---------- */
function pilih(q) {
  const calon = [];
  for (const o of pemain.values()) {
    if (o === q || !o.P || !o.H || !o.L) continue;
    let d = Math.hypot(o.x - q.x, o.z - q.z);
    if (q.kenal.has(o.id)) d *= 0.8; // yang sudah terlihat dipertahankan, supaya tidak muncul-hilang di batas
    if ((q.duelKe && o.duel === q.duelKe) || (q.duel && o.duelKe === q.duel)) d = -2;
    else if (q.lawan && o.lawan === q.lawan) d = -1 + d / 1e5;
    calon.push({ d, o });
  }
  calon.sort((a, b) => a.d - b.d);
  q.lihat = calon.slice(0, q.maks).map(c => c.o);
}
let detak = 0;
function kirimSemua() {
  detak++;
  for (const q of pemain.values()) {
    if (q.ws.readyState !== 1 || q.ws.bufferedAmount >= TUNGGAKAN) continue;
    if ((detak + q.id) % 4 === 0 || q.baru) { pilih(q); q.baru = false; }
    const u = [], ada = new Set();
    q.lihat.forEach((o, i) => {
      if (!pemain.has(o.id)) return;
      ada.add(o.id);
      let k = q.kenal.get(o.id); if (!k) q.kenal.set(o.id, k = { P: -1, L: -1, H: -1 });
      const L = k.L !== o.vL, H = k.H !== o.vH, P = k.P !== o.vP && (i < DEKAT || L || H || (detak + o.id) % 2 === 0);
      if (!P && !L && !H) return;
      u.push('[' + o.id + ',' + (P ? o.P : 0) + ',' + (L ? o.L : 0) + ',' + (H ? o.H : 0) + ']');
      if (P) k.P = o.vP; k.L = o.vL; k.H = o.vH;
    });
    const x = []; for (const id of q.kenal.keys()) if (!ada.has(id)) { x.push(id); q.kenal.delete(id); }
    if (u.length || x.length || q.jumlah !== pemain.size) {
      q.jumlah = pemain.size;
      q.ws.send('{"o":' + pemain.size + ',"u":[' + u.join() + '],"x":[' + x.join() + ']}');
    }
  }
}

/* ---------- sambungan ---------- */
const alamat = req => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',').pop().trim();
const web = http.createServer((req, res) => { // untuk memeriksa apakah server hidup
  res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify({ ok: true, pemain: pemain.size, maks: MAKS, memoriMB: Math.round(process.memoryUsage().rss / 1e6) }));
});
const wss = new WebSocketServer({ noServer: true, maxPayload: 16 * 1024, perMessageDeflate: false });
web.on('upgrade', (req, soket, kepala) => {
  const ip = alamat(req), tolak = s => { soket.end('HTTP/1.1 ' + s + '\r\nConnection: close\r\n\r\n'); };
  soket.on('error', () => {});
  if (!ASAL.includes(req.headers.origin)) return tolak('403 Forbidden');
  if (pemain.size >= MAKS || (perIP.get(ip) || 0) >= MAKS_IP) return tolak('503 Service Unavailable');
  wss.handleUpgrade(req, soket, kepala, ws => masuk(ws, ip));
});
function masuk(ws, ip) {
  const q = { id: ++nomor, ws, x: 0, z: 0, P: '', L: '', H: '', vP: 0, vL: 0, vH: 0, lawan: '', duel: '', duelKe: '', maks: 20,
    lihat: [], kenal: new Map(), jumlah: 0, baru: true, jatah: 120, isi: Date.now(), chat: 0, hidup: true };
  pemain.set(q.id, q); perIP.set(ip, (perIP.get(ip) || 0) + 1);
  ws.on('message', (d, biner) => { if (!biner) terima(q, d); });
  ws.on('pong', () => { q.hidup = true; });
  ws.on('error', () => {});
  ws.on('close', () => { pemain.delete(q.id); const n = perIP.get(ip) - 1; if (n > 0) perIP.set(ip, n); else perIP.delete(ip); });
  ws.send(JSON.stringify({ i: q.id }));
}
setInterval(kirimSemua, DETAK);
setInterval(() => { for (const q of pemain.values()) { if (!q.hidup) { q.ws.terminate(); continue; } q.hidup = false; q.ws.ping(); } }, 20000);
web.listen(PORT, HOST, () => console.log('Server game siap di ' + HOST + ':' + PORT + ', maksimal ' + MAKS + ' pemain'));
const tutup = () => { for (const q of pemain.values()) q.ws.close(1012, 'server dimulai ulang'); setTimeout(() => process.exit(0), 500); };
process.on('SIGTERM', tutup); process.on('SIGINT', tutup);
