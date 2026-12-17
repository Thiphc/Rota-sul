/* Rota Sul — armazenamento (IndexedDB), fotos e EXIF */
'use strict';
const DB = (() => {
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((ok, no) => {
      if (!('indexedDB' in self)) return no(new Error('sem IndexedDB'));
      let r;
      try { r = indexedDB.open('rotaSul', 1); } catch (e) { return no(e); }
      r.onupgradeneeded = () => {
        const d = r.result;
        if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
        if (!d.objectStoreNames.contains('photos')) d.createObjectStore('photos', { keyPath: 'id' }).createIndex('entry', 'entry');
      };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error);
      r.onblocked = () => no(new Error('banco bloqueado por outra aba'));
    });
    dbp.catch(() => { dbp = null; });
    return dbp;
  }
  async function run(store, mode, fn) {
    const d = await open();
    return new Promise((ok, no) => {
      let t;
      try { t = d.transaction(store, mode); } catch (e) { return no(e); }
      let res;
      const rq = fn(t.objectStore(store));
      if (rq) rq.onsuccess = () => { res = rq.result; };
      t.oncomplete = () => ok(res);
      t.onerror = () => no(t.error || new Error('erro no banco'));
      t.onabort = () => no(t.error || new Error('operação cancelada'));
    });
  }
  return {
    ok: () => open().then(() => true, () => false),
    get: k => run('kv', 'readonly', s => s.get(k)),
    set: (k, v) => run('kv', 'readwrite', s => s.put(v, k)),
    putPhoto: p => run('photos', 'readwrite', s => s.put(p)),
    getPhoto: id => run('photos', 'readonly', s => s.get(id)),
    delPhoto: id => run('photos', 'readwrite', s => s.delete(id)),
    allPhotos: () => run('photos', 'readonly', s => s.getAll()),
    photoKeys: () => run('photos', 'readonly', s => s.getAllKeys()),
    clearPhotos: () => run('photos', 'readwrite', s => s.clear())
  };
})();

const isQuota = e => e && (e.name === 'QuotaExceededError' || e.code === 22 || /quota/i.test(e.message || ''));

/* Lê data e GPS do EXIF de um JPEG (sem bibliotecas). Retorna {lat, lon, date} ou null. */
async function readExif(file) {
  try {
    const v = new DataView(await file.slice(0, 512 * 1024).arrayBuffer());
    if (v.byteLength < 4 || v.getUint16(0) !== 0xFFD8) return null;
    let o = 2;
    while (o < v.byteLength - 10) {
      const m = v.getUint16(o);
      if ((m & 0xFF00) !== 0xFF00) return null;
      const len = v.getUint16(o + 2);
      if (m === 0xFFE1 && v.getUint32(o + 4) === 0x45786966) return parseTiff(v, o + 10);
      if (m === 0xFFDA) return null;
      o += 2 + len;
    }
  } catch (e) { /* arquivo sem EXIF legível */ }
  return null;
}
function parseTiff(v, t) {
  const le = v.getUint16(t) === 0x4949;
  const u16 = p => v.getUint16(p, le), u32 = p => v.getUint32(p, le);
  const ifd = off => {
    const tags = {}; const n = u16(t + off);
    for (let i = 0; i < n; i++) { const e = t + off + 2 + i * 12; tags[u16(e)] = { count: u32(e + 4), vo: e + 8 }; }
    return tags;
  };
  const out = {};
  const ifd0 = ifd(u32(t + 4));
  const rat = p => { const d = u32(p + 4); return d ? u32(p) / d : 0; };
  if (ifd0[0x8769]) {
    const ex = ifd(u32(ifd0[0x8769].vo)); const d = ex[0x9003] || ex[0x9004];
    if (d) { const p = t + u32(d.vo); let s = ''; for (let i = 0; i < 19; i++) s += String.fromCharCode(v.getUint8(p + i));
      const m = s.match(/^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/); if (m) out.date = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime(); }
  }
  if (ifd0[0x8825]) {
    const g = ifd(u32(ifd0[0x8825].vo));
    if (g[2] && g[4]) {
      const dms = tg => { const p = t + u32(tg.vo); return rat(p) + rat(p + 8) / 60 + rat(p + 16) / 3600; };
      const ref = tg => tg ? String.fromCharCode(v.getUint8(tg.vo)) : '';
      let lat = dms(g[2]), lon = dms(g[4]);
      if (ref(g[1]) === 'S') lat = -lat;
      if (ref(g[3]) === 'W') lon = -lon;
      if (isFinite(lat) && isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && !(lat === 0 && lon === 0)) { out.lat = +lat.toFixed(6); out.lon = +lon.toFixed(6); }
    }
  }
  return out;
}

/* Reduz a foto (respeitando a orientação) para economizar espaço. */
async function shrinkImage(file, max, q) {
  let src, w, h, url;
  try { src = await createImageBitmap(file, { imageOrientation: 'from-image' }); w = src.width; h = src.height; }
  catch (e) {
    url = URL.createObjectURL(file);
    src = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('imagem ilegível')); i.src = url; });
    w = src.naturalWidth; h = src.naturalHeight;
  }
  const s = Math.min(1, max / Math.max(w, h));
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
  c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
  if (src.close) src.close();
  if (url) URL.revokeObjectURL(url);
  const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', q));
  if (!blob) throw new Error('não foi possível processar a foto');
  return { blob, w: c.width, h: c.height };
}
async function processPhoto(file) {
  const exif = await readExif(file);
  const big = await shrinkImage(file, 1600, 0.82);
  const th = await shrinkImage(big.blob, 360, 0.75);
  return { blob: big.blob, thumb: th.blob, w: big.w, h: big.h, exif: exif || {}, name: file.name || '', orig: file.size };
}

/* Espaço disponível */
async function storageInfo() {
  const o = { usage: 0, quota: 0, persisted: false };
  try { if (navigator.storage?.estimate) { const e = await navigator.storage.estimate(); o.usage = e.usage || 0; o.quota = e.quota || 0; } } catch (e) {}
  try { if (navigator.storage?.persisted) o.persisted = await navigator.storage.persisted(); } catch (e) {}
  return o;
}
