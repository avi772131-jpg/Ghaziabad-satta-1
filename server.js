// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'site-data.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
app.use(express.json({ limit: '2mb' }));

app.use((req, res, next) => {
  const p = req.path.toLowerCase();
  if (p.startsWith('/data') || p.endsWith('site-data.json')) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
});

app.use(express.static(__dirname, {
  maxAge: '5m',
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    }
  }
}));

const initialData = {
  passwordHash: crypto.createHash('sha256').update('admin123').digest('hex'),
  adminTokens: [],
  metaTitle: 'Satta King Fast Live Result, Desawar Faridabad Ghaziabad Gali Chart 2026',
  metaDescription: 'Sabse tez Satta King live result, Desawar, Faridabad, Ghaziabad aur Gali ka aaj ka number aur monthly record chart (1 to 31) turant dekhein.',
  metaKeywords: 'satta king, satta king fast, desawar live result, faridabad result, ghaziabad result, gali result, satta chart 2026, monthly satta chart',
  siteTitle: 'SATTA KING FAST',
  siteTagline: 'SUPER FAST LIVE RESULT & ROYAL RECORD CHART',
  marqueeText: 'Aapka hardik swagat hai! Sabse tez aur sateek Satta King live result (DESAWAR, FARIDABAD, GHAZIABAD, GALI) ke liye page refresh karte rahein.',
  topHeading: 'Sabse Tez, Saaf aur Bharosemand Satta King Live Result Portal',
  topBanner: 'Yahan par aapko sabhi pramukh markets (Desawar, Faridabad, Ghaziabad, Gali, Delhi Bazar, Shri Ganesh) ke aaj aur kal ke number bade aur saaf aksharon mein sabse pehle milte hain.',
  sattaHeading: 'Satta King Kya Hai? Live Result, Chart aur Sampoorna Jankari',
  sattaBody: 'Satta King ek paramparik number-based record aur result chart pranali hai jisme 00 se 99 tak ke ankon ka record rakha jata hai.\n\nDelhi Bazar, Shri Ganesh, Faridabad, Najibabad, Ghaziabad, Gali aur Desawar pramukh result boards hain. Har market ka result apne nirdharit samay par update kiya jata hai aur monthly record chart (1 se 31 tarikh) mein surakshit rakha jata hai.\n\nMonthly chart ka upyog purane records aur pattern ki jaanch ke liye kiya jata hai.',
  disclaimer: 'Yeh website keval jaankari aur purane record chart dekhne ke uddeshya se banai gayi hai. Kisi bhi prakar ki kanooni ya gair-kanooni gatividhi ke liye aap swayam zimmedar honge.',
  chartSubtitle: 'November 2026 - Complete Date-wise Result Chart (1 to 31)',
  highlightGameId: 'desawar',
  onlineConfig: {
    mode: 'fake',
    fakeBaseCount: 148,
    fakeMinOffset: -24,
    fakeMaxOffset: 38
  },
  khaiwalBoxes: [
    {
      id: 'kw_default_1',
      title: 'Online Khaiwal',
      position: 'above',
      lines: 'Delhi Bazar.....3:00 PM\nShri Ganesh...........4:30 PM\nFaridabad..........5:55 PM\nNajibabad ........7:35 PM\nGhaziabad........9:30 PM\nGali................11:30 PM\nDesawar..............4:30 AM',
      rateText: 'Rate 10 ke 950',
      serviceText: 'Fast service',
      whatsappNumber: '919876543210',
      whatsappBtnText: 'WHATSAPP',
      whatsappPrefill: 'Hello Bhai, mujhe game likhwana hai.'
    }
  ],
  adBox: {
    enabled: true,
    title: 'VIGYAPAN KE LIYE SAMPARK KARE (ADVERTISEMENT)',
    text: 'Jahan bhi jis bhai ko apni Ad ya Khaiwal ka parcha hamari website par dalwana hai, woh neeche diye gaye WhatsApp button par click karke seedha message karein.',
    whatsappNumber: '919876543210',
    btnText: 'WhatsApp Par Message Kare',
    prefill: 'Hello Admin, mujhe website par apni Ad dalwani hai.'
  },
  contacts: {
    adminName: 'Royal Admin Support',
    adminPhone: '+91 98765 43210',
    adminWhatsapp: '919876543210',
    devName: 'Royal Web Developer',
    devPhone: '+91 91234 56789',
    devWhatsapp: '919123456789'
  },
  games: [
    { id: 'delhi_bazar', name: 'DELHI BAZAR', time: '03:00 PM', yesterday: '27', today: '54', status: 'LIVE' },
    { id: 'shri_ganesh', name: 'SHRI GANESH', time: '04:30 PM', yesterday: '90', today: '18', status: 'LIVE' },
    { id: 'faridabad', name: 'FARIDABAD', time: '05:55 PM', yesterday: '82', today: '36', status: 'LIVE' },
    { id: 'najibabad', name: 'NAJIBABAD', time: '07:35 PM', yesterday: '41', today: '67', status: 'LIVE' },
    { id: 'ghaziabad', name: 'GHAZIABAD', time: '09:30 PM', yesterday: '15', today: '91', status: 'LIVE' },
    { id: 'gali', name: 'GALI', time: '11:30 PM', yesterday: '63', today: 'WAIT', status: 'WAIT' },
    { id: 'desawar', name: 'DESAWAR', time: '04:30 AM', yesterday: '49', today: '74', status: 'LIVE' }
  ],
  chart: {}
};

const sampleNums = ['14','72','39','85','06','94','23','51','68','47','32','89','11','76','54','20','98','43','65','19'];
for (let d = 1; d <= 31; d++) {
  initialData.chart[d] = {};
  initialData.games.forEach((g, idx) => {
    initialData.chart[d][g.id] = d <= 25 ? sampleNums[(d * 3 + idx * 5) % sampleNums.length] : '-';
  });
}

function readStore() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), 'utf8');
      return JSON.parse(JSON.stringify(initialData));
    }
    const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    return {
      ...JSON.parse(JSON.stringify(initialData)),
      ...raw,
      adminTokens: Array.isArray(raw.adminTokens) ? raw.adminTokens : [],
      onlineConfig: { ...initialData.onlineConfig, ...(raw.onlineConfig || {}) },
      adBox: { ...initialData.adBox, ...(raw.adBox || {}) },
      contacts: { ...initialData.contacts, ...(raw.contacts || {}) },
      games: Array.isArray(raw.games) && raw.games.length ? raw.games : initialData.games,
      chart: raw.chart && typeof raw.chart === 'object' ? raw.chart : initialData.chart
    };
  } catch (err) {
    console.error('Read store error:', err);
    return JSON.parse(JSON.stringify(initialData));
  }
}

function writeStore(data) {
  const tmpFile = DATA_FILE + '.tmp';
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpFile, DATA_FILE);
}

let store = readStore();
const activeVisitors = new Map();
const sseClients = new Set();

function cleanupVisitors() {
  const now = Date.now();
  for (const [id, ts] of activeVisitors.entries()) {
    if (now - ts > 25000) {
      activeVisitors.delete(id);
    }
  }
}

function computeOnlineCount() {
  cleanupVisitors();
  const realCount = Math.max(1, activeVisitors.size);
  const cfg = store.onlineConfig || { mode: 'fake', fakeBaseCount: 148, fakeMinOffset: -24, fakeMaxOffset: 38 };
  if (cfg.mode === 'real') {
    return { count: realCount, mode: 'real', realCount };
  }
  const base = Number(cfg.fakeBaseCount) || 148;
  const minOff = Number(cfg.fakeMinOffset) || -24;
  const maxOff = Number(cfg.fakeMaxOffset) || 38;
  const t = Date.now() / 1000;
  const wave = (Math.sin(t / 11) * 0.5 + Math.cos(t / 29) * 0.35 + Math.sin(t / 7) * 0.15);
  const span = Math.max(4, maxOff - minOff);
  const normalized = (wave + 1) / 2;
  const offset = Math.round(minOff + normalized * span);
  const fakeCount = Math.max(5, base + offset);
  return { count: fakeCount, mode: 'fake', realCount };
}

function broadcastEvent(eventName, payload) {
  const msg = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const res of sseClients) {
    try { res.write(msg); } catch (_) {}
  }
}

function getPublicPayload() {
  const { passwordHash, adminTokens, activeAdminToken, ...safeData } = store;
  return {
    ...safeData,
    online: computeOnlineCount()
  };
}

function verifyToken(req) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token || !Array.isArray(store.adminTokens)) return false;
  const now = Date.now();
  store.adminTokens = store.adminTokens.filter(t => t && t.token && t.expires > now);
  return store.adminTokens.some(t => t.token === token);
}

app.get('/api/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const visitorId = String(req.query.vid || crypto.randomBytes(6).toString('hex')).slice(0, 40);
  activeVisitors.set(visitorId, Date.now());
  sseClients.add(res);

  res.write(`event: init\ndata: ${JSON.stringify(getPublicPayload())}\n\n`);
  broadcastEvent('online', computeOnlineCount());

  const keepAlive = setInterval(() => {
    try { res.write(': ping\n\n'); } catch (_) {}
  }, 15000);

  req.on('close', () => {
    clearInterval(keepAlive);
    sseClients.delete(res);
    activeVisitors.delete(visitorId);
    broadcastEvent('online', computeOnlineCount());
  });
});

app.post('/api/heartbeat', (req, res) => {
  const visitorId = String(req.body?.vid || '').trim().slice(0, 40);
  if (visitorId) {
    activeVisitors.set(visitorId, Date.now());
  }
  res.json({ ok: true, online: computeOnlineCount() });
});

app.get('/api/state', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json(getPublicPayload());
});

app.post('/api/admin/login', (req, res) => {
  const pwd = String(req.body?.password || '');
  const hash = crypto.createHash('sha256').update(pwd).digest('hex');
  if (hash !== store.passwordHash) {
    return res.status(401).json({ ok: false, message: 'Galat password!' });
  }
  const token = crypto.randomBytes(24).toString('hex');
  const now = Date.now();
  store.adminTokens = (store.adminTokens || []).filter(t => t && t.token && t.expires > now);
  store.adminTokens.push({ token, expires: now + 7 * 24 * 60 * 60 * 1000 });
  writeStore(store);
  res.json({ ok: true, token });
});

app.post('/api/admin/logout', (req, res) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (token && Array.isArray(store.adminTokens)) {
    store.adminTokens = store.adminTokens.filter(t => t.token !== token);
    writeStore(store);
  }
  res.json({ ok: true });
});

app.post('/api/admin/save', (req, res) => {
  if (!verifyToken(req)) {
    return res.status(401).json({ ok: false, message: 'Session expired. Login again.' });
  }
  const incoming = req.body?.state || {};
  const newPassword = String(req.body?.newPassword || '').trim();

  const updated = {
    ...store,
    metaTitle: incoming.metaTitle ?? store.metaTitle,
    metaDescription: incoming.metaDescription ?? store.metaDescription,
    metaKeywords: incoming.metaKeywords ?? store.metaKeywords,
    siteTitle: incoming.siteTitle ?? store.siteTitle,
    siteTagline: incoming.siteTagline ?? store.siteTagline,
    marqueeText: incoming.marqueeText ?? store.marqueeText,
    topHeading: incoming.topHeading ?? store.topHeading,
    topBanner: incoming.topBanner ?? store.topBanner,
    sattaHeading: incoming.sattaHeading ?? store.sattaHeading,
    sattaBody: incoming.sattaBody ?? store.sattaBody,
    disclaimer: incoming.disclaimer ?? store.disclaimer,
    chartSubtitle: incoming.chartSubtitle ?? store.chartSubtitle,
    highlightGameId: incoming.highlightGameId ?? store.highlightGameId,
    onlineConfig: {
      ...store.onlineConfig,
      ...(incoming.onlineConfig || {})
    },
    khaiwalBoxes: Array.isArray(incoming.khaiwalBoxes) ? incoming.khaiwalBoxes : store.khaiwalBoxes,
    adBox: {
      ...store.adBox,
      ...(incoming.adBox || {})
    },
    contacts: {
      ...store.contacts,
      ...(incoming.contacts || {})
    },
    games: Array.isArray(incoming.games) && incoming.games.length ? incoming.games : store.games,
    chart: incoming.chart && typeof incoming.chart === 'object' ? incoming.chart : store.chart
  };

  if (newPassword && newPassword.length >= 4) {
    updated.passwordHash = crypto.createHash('sha256').update(newPassword).digest('hex');
  }

  store = updated;
  writeStore(store);
  broadcastEvent('update', getPublicPayload());
  res.json({ ok: true, data: getPublicPayload() });
});

app.post('/api/admin/reset', (req, res) => {
  if (!verifyToken(req)) {
    return res.status(401).json({ ok: false, message: 'Unauthorized' });
  }
  const keepTokens = store.adminTokens || [];
  const keepHash = store.passwordHash;
  store = {
    ...JSON.parse(JSON.stringify(initialData)),
    passwordHash: keepHash,
    adminTokens: keepTokens
  };
  writeStore(store);
  broadcastEvent('update', getPublicPayload());
  res.json({ ok: true, data: getPublicPayload() });
});

setInterval(() => {
  broadcastEvent('online', computeOnlineCount());
}, 4000);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});