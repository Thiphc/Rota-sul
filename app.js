/* Rota Sul — app */
'use strict';
{
/* ================= dados de partida (roteiro provisório) ================= */
const ROUTE = [
 ['2026-12-19','Mogi das Cruzes, SP','Curitiba, PR','07:00','15:00',480,'','Régis; almoço em Registro',[-25.43,-49.27],300,20,150],
 ['2026-12-20','Curitiba, PR','Ópera de Arame, Curitiba','09:00','18:00',30,'Largo da Ordem, Curitiba; Jardim Botânico de Curitiba','Passeio em Curitiba (domingo tem feira no Largo da Ordem)',[-25.385,-49.276],300,0,150],
 ['2026-12-21','Curitiba, PR','Guarapuava, PR','08:00','14:30',260,'Parque Estadual de Vila Velha','Parada em Vila Velha (arenitos)',[-25.39,-51.46],250,10,150],
 ['2026-12-22','Guarapuava, PR','Puerto Iguazú, Argentina','07:30','14:00',400,'Foz do Iguaçu, PR','Chegar em Foz por volta das 14h; à noite, jantar em Puerto Iguazú (ir de táxi se forem beber)',[-25.60,-54.57],400,20,300],
 ['2026-12-23','Foz do Iguaçu, PR','Ciudad del Este, Paraguay','08:00','16:00',40,'','Compras (quarta, comércio em horário normal); ir sem a moto; cota de US$ 500 por pessoa',[-25.51,-54.61],400,0,150],
 ['2026-12-24','Foz do Iguaçu, PR','Cascavel, PR','08:30','15:30',170,'Cataratas do Iguaçu','Cataratas na abertura (9h, comprar ingresso antes); ceia de Natal em Cascavel',[-24.96,-53.46],300,5,300],
 ['2026-12-25','Cascavel, PR','Chapecó, SC','09:00','15:00',330,'','Dia de Natal: estrada vazia, levar lanche; conferir km no Maps',[-27.10,-52.62],250,0,150],
 ['2026-12-26','Chapecó, SC','Lages, SC','07:30','14:30',380,'','BR-282',[-27.82,-50.33],250,0,150],
 ['2026-12-27','Lages, SC','Bom Jardim da Serra, SC','07:30','16:00',280,'Urubici, SC; Serra do Corvo Branco; Urubici, SC; São Joaquim, SC','Corvo Branco só até o topo e voltar; encher o tanque em Urubici',[-28.34,-49.63],350,0,150],
 ['2026-12-28','Bom Jardim da Serra, SC','Palhoça, SC','08:00','13:30',220,'Serra do Rio do Rastro; Lauro Müller, SC; Tubarão, SC','Descer o Rio do Rastro de manhã, em marcha baixa e sem neblina',[-27.64,-48.67],350,5,150],
 ['2026-12-29','Palhoça, SC','Curitiba, PR','08:00','13:30',310,'','BR-101 duplicada; tarde livre em Curitiba',[-25.43,-49.27],300,15,150],
 ['2026-12-30','Curitiba, PR','Mogi das Cruzes, SP','07:00','15:00',480,'','Chegada em casa',[-23.52,-46.19],0,20,150]];
const KNOWN = {'largo da ordem, curitiba':[-25.4275,-49.2716],'jardim botânico de curitiba':[-25.442,-49.239],'parque estadual de vila velha':[-25.2445,-49.9994],'foz do iguaçu, pr':[-25.5478,-54.5882],'cataratas do iguaçu':[-25.6953,-54.4367],'urubici, sc':[-28.015,-49.5917],'serra do corvo branco':[-28.0547,-49.3711],'são joaquim, sc':[-28.2939,-49.9317],'serra do rio do rastro':[-28.388,-49.545],'lauro müller, sc':[-28.3928,-49.3967],'tubarão, sc':[-28.4667,-49.0069]};
const G = {
 cidade:'M4 21V9l5-3v15M9 21V4l7 3v14M16 21v-8l4 2v6M2 21h20', monumento:'M12 2l2 4v13h-4V6zM7 21h10M9 19h6',
 mirante:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6', serra:'M3 20l6-10 4 6 3-4 5 8z',
 cachoeira:'M7 3v8M12 3v12M17 3v8M4 19c2-2 4 2 6 0s4 2 6 0 4 2 4 0', atracao:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
 restaurante:'M7 3v8a2 2 0 0 0 2 2v8M11 3v8M5 3v8M17 21V3c-2 1-3 4-3 8h3', posto:'M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M6 9h6M14 8l3 3v6a1.5 1.5 0 0 0 3 0V9l-3-3',
 hospedagem:'M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5', outro:'M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 6.5v4.5M12 13.5v.5',
 cam:'M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 9.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7', pen:'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',
 up:'m6 15 6-6 6 6', down:'m6 9 6 6 6-6', check:'M5 12l5 5 9-10'};
const CATS = {cidade:'Cidade de passagem',monumento:'Monumento',mirante:'Mirante',serra:'Serra / estrada cênica',cachoeira:'Cachoeira',atracao:'Atração turística',restaurante:'Restaurante / parada',posto:'Posto / abastecimento',hospedagem:'Hospedagem',outro:'Outro lugar'};
const TYPES = {momento:'Momento',visita:'Visita',parada:'Parada',abastecimento:'Abastecimento',nota:'Nota'};
const EXCATS = ['Combustível','Hospedagem','Alimentação','Pedágio','Passeios e ingressos','Manutenção da moto','Compras','Outros'];
const CUR = ['BRL','PYG','ARS','USD'];
const CKS = ['Revisão da moto: óleo, corrente, freios, pneus','Kit de ferramentas, reparo de pneu e cadeado','Capa de chuva para os dois e roupa para o frio da serra','CNH, documento da moto e RG ou passaporte (Paraguai e Argentina)','Carta Verde (seguro para entrar no Paraguai e na Argentina)','Ingresso das Cataratas comprado antes','Reservas de hotel em cada parada','Mapas offline baixados no Google Maps','Carregador e suporte de celular na moto','Dinheiro em espécie (reais, guaranis e pesos)'];
const FSVG = {br:'<svg viewBox="0 0 34 34"><rect width="34" height="34" fill="#229e45"/><path d="M17 6 30 17 17 28 4 17Z" fill="#f8e509"/><circle cx="17" cy="17" r="6" fill="#2b49a3"/></svg>',
 ar:'<svg viewBox="0 0 34 34"><rect width="34" height="34" fill="#fff"/><rect width="34" height="11.3" fill="#74acdf"/><rect y="22.7" width="34" height="11.3" fill="#74acdf"/><circle cx="17" cy="17" r="3" fill="#f6b40e"/></svg>',
 py:'<svg viewBox="0 0 34 34"><rect width="34" height="34" fill="#fff"/><rect width="34" height="11.3" fill="#d52b1e"/><rect y="22.7" width="34" height="11.3" fill="#0038a8"/><circle cx="17" cy="17" r="2.6" fill="none" stroke="#0038a8" stroke-width="1"/></svg>'};
const WD = ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const MOTO = '<svg viewBox="0 0 24 24"><circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 10h5l2 6.5M14 10l-1.5-3H10M15 7h3l2 5"/></svg>';
const PINI = '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>';

/* ================= utilidades ================= */
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg = (d, cls) => `<svg class="${cls || 'ico'}" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const local = () => iso(new Date());
const pd = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const addDays = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return iso(d); };
const fmtD = s => s ? pd(s).toLocaleDateString('pt-BR', {day:'2-digit', month:'short'}).replace('.', '') : '';
const fmtT = ts => new Date(ts).toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
const fmtDT = ts => new Date(ts).toLocaleString('pt-BR', {day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit'});
const dtLocal = ts => { const d = new Date(ts); return iso(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const brl = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const city = s => (s || '').split(',')[0].trim();
const hav = (a, b) => { const R = 6371, r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r, x = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
const kmTxt = k => k < 1 ? Math.round(k * 1000) + ' m' : (k < 10 ? k.toFixed(1).replace('.', ',') : Math.round(k)) + ' km';
const llTxt = ll => ll ? ll[0].toFixed(4) + ', ' + ll[1].toFixed(4) : '';
const ctyOf = t => /argentin/i.test(t) ? 'ar' : /paragua/i.test(t) ? 'py' : 'br';
let toastT = 0;
function toast(msg, bad) { const t = $('toast'); t.textContent = msg; t.classList.toggle('bad', !!bad); t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, bad ? 6000 : 3200); }
function guessCat(n) {
  if (/serra|estrada|rota/i.test(n) && !/monumento|biker/i.test(n)) return 'serra';
  if (/monumento|biker/i.test(n)) return 'monumento';
  if (/mirante/i.test(n)) return 'mirante';
  if (/cachoeira|catarata|salto/i.test(n)) return 'cachoeira';
  if (/restaurante|lanchonete|caf[eé]|parada|churrascaria/i.test(n)) return 'restaurante';
  if (/posto/i.test(n)) return 'posto';
  if (/parque|jardim|largo|museu|[óo]pera|igreja|catedral/i.test(n)) return 'atracao';
  if (/,\s*[A-Z]{2}$/.test(n.trim())) return 'cidade';
  return 'outro';
}

/* ================= estado ================= */
const DEF = () => {
  const S = {v:4, cfg:{name:'Sul do Brasil', home:'Mogi das Cruzes, SP', homeLL:[-23.52,-46.19], cons:30, price:6.3, range:350, budget:'', rates:{BRL:1, PYG:'', ARS:'', USD:''}},
   stops: ROUTE.map((s, i) => ({id:'s' + i, date:s[0], from:s[1], to:s[2], sai:s[3], che:s[4], km:s[5], via:s[6], notes:s[7], ll:s[8], hosp:s[9], ped:s[10], ali:s[11], done:false})),
   wps:[], log:[], exps:[], cks:{}, track:[]};
  return migrate(S);
};
function migrate(o) {
  o = o && typeof o === 'object' ? o : {};
  o.cfg = Object.assign({name:'Sul do Brasil', home:'Mogi das Cruzes, SP', homeLL:[-23.52,-46.19], cons:30, price:6.3, range:350, budget:'', rates:{BRL:1}}, o.cfg || {});
  o.cfg.rates = Object.assign({BRL:1, PYG:'', ARS:'', USD:''}, o.cfg.rates || {});
  o.stops = Array.isArray(o.stops) ? o.stops : [];
  o.wps = Array.isArray(o.wps) ? o.wps : [];
  o.log = Array.isArray(o.log) ? o.log : [];
  o.exps = Array.isArray(o.exps) ? o.exps : [];
  o.cks = o.cks || {}; o.track = Array.isArray(o.track) ? o.track : [];
  // "Passando por" (texto) vira pontos de passagem, sem perder nomes
  o.stops.forEach(s => {
    if (!s.id) s.id = uid();
    const via = String(s.via || '').split(';').map(x => x.trim()).filter(Boolean);
    if (via.length && !o.wps.some(w => w.stop === s.id)) {
      via.forEach((n, k) => o.wps.push({id:uid(), stop:s.id, ord:k, name:n, addr:n, cat:guessCat(n), ll:KNOWN[n.toLowerCase()] || null, note:'', visited:false}));
    }
    delete s.via;
  });
  // registros antigos do diário
  o.log.forEach(e => { if (!e.id) e.id = uid(); if (e.stop == null && e.day != null) e.stop = e.day; delete e.day; e.photos = Array.isArray(e.photos) ? e.photos : []; e.type = e.type || 'nota'; e.ts = e.ts || Date.now(); });
  o.v = 4;
  return o;
}
let S = null, idbOK = true, saveT = 0;
async function loadState() {
  idbOK = await DB.ok();
  if (idbOK) { try { const st = await DB.get('state'); if (st && st.stops) return migrate(st); } catch (e) { idbOK = false; } }
  for (const k of ['rotaSul.v4', 'rotaSul.v3', 'rotaSul.v2']) {
    try { const o = JSON.parse(localStorage.getItem(k) || 'null'); if (o && o.stops) { const m = migrate(o); if (idbOK) await DB.set('state', m).catch(() => {}); return m; } } catch (e) {}
  }
  return DEF();
}
async function saveNow() {
  clearTimeout(saveT); saveT = 0;
  if (idbOK) {
    try { await DB.set('state', S); return true; }
    catch (e) { if (isQuota(e)) toast('Sem espaço no celular para salvar. Faça um backup e apague fotos antigas.', true); else toast('Não consegui salvar no banco do app: ' + (e.message || e), true); }
  }
  try { localStorage.setItem('rotaSul.v4', JSON.stringify(S)); return true; }
  catch (e) { toast('Sem espaço para salvar os dados. Faça um backup agora.', true); return false; }
}
const save = () => { clearTimeout(saveT); saveT = setTimeout(saveNow, 300); };
addEventListener('pagehide', () => { if (saveT) saveNow(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && saveT) saveNow(); });

/* ================= consultas ================= */
const stopById = id => S.stops.find(s => s.id === id);
const stopIdx = id => S.stops.findIndex(s => s.id === id);
const wpById = id => S.wps.find(w => w.id === id);
const wpsOf = sid => S.wps.filter(w => w.stop === sid).sort((a, b) => a.ord - b.ord);
const entriesOfWp = id => S.log.filter(e => e.wp === id);
const rate = c => c === 'BRL' ? 1 : (+S.cfg.rates[c] || 0);
const total = () => S.exps.reduce((t, e) => t + e.val * rate(e.cur), 0);
const fuelCost = km => km / (+S.cfg.cons || 30) * (+S.cfg.price || 0);
const planned = s => fuelCost(+s.km || 0) + (+s.hosp || 0) + (+s.ped || 0) + (+s.ali || 0);
const label = s => s.to ? city(s.from) + ' → ' + city(s.to) : city(s.from);
const ctys = s => [...new Set([ctyOf(s.from), ...wpsOf(s.id).map(w => ctyOf(w.name)), ctyOf(s.to || s.from)])];
const dur = s => { if (!s.sai || !s.che) return ''; const [a, b] = s.sai.split(':').map(Number), [c, d] = s.che.split(':').map(Number); const m = (c * 60 + d) - (a * 60 + b); return m > 0 ? Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : '') : ''; };
const trackKm = () => { let k = 0; for (let i = 1; i < S.track.length; i++) { const a = S.track[i - 1], b = S.track[i]; if (!b.brk) k += hav([a.lat, a.lon], [b.lat, b.lon]); } return k; };
const curDay = () => S.stops.find(s => s.date === local()) || S.stops.find(s => !s.done) || S.stops[0];
const stopForTs = ts => { const d = iso(new Date(ts)); return S.stops.find(s => s.date === d) || null; };
const prevLL = i => i === 0 ? S.cfg.homeLL : S.stops[i - 1].ll;
const legPoint = (s, w) => w.ll ? w.ll[0].toFixed(5) + ',' + w.ll[1].toFixed(5) : w.name;
const gmaps = s => { const p = [s.from, ...wpsOf(s.id).map(w => legPoint(s, w)), s.to].map(x => (x || '').trim()).filter(Boolean); return p.length < 2 ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p[0] || '') : 'https://www.google.com/maps/dir/' + p.map(encodeURIComponent).join('/'); };
const gpin = (ll, q) => 'https://www.google.com/maps/search/?api=1&query=' + (ll ? ll[0] + ',' + ll[1] : encodeURIComponent(q || ''));
const entryLL = e => e.lat != null ? [e.lat, e.lon] : (e.wp && wpById(e.wp)?.ll) || null;
const entryPlace = e => { const w = e.wp && wpById(e.wp); if (w) return w.name; if (e.place) return e.place; const s = stopById(e.stop); if (e.lat != null) return 'Lugar não planejado' + (s ? ' · dia ' + (stopIdx(s.id) + 1) : ''); return s ? label(s) : ''; };
function segInfo(p, a, b) { // distância aproximada (km) do ponto p ao segmento a-b, e posição t
  const k = Math.cos(p[0] * Math.PI / 180), ax = a[1] * k, ay = a[0], bx = b[1] * k, by = b[0], px = p[1] * k, py = p[0];
  const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy; let t = L ? ((px - ax) * dx + (py - ay) * dy) / L : 0; t = Math.max(0, Math.min(1, t));
  return {d: Math.hypot(px - (ax + t * dx), py - (ay + t * dy)) * 111, t};
}
function nearestStop(ll) { let best = null; S.stops.forEach((s, i) => { const a = prevLL(i), b = s.ll; if (!a || !b) return; const r = segInfo(ll, a, b); if (!best || r.d < best.d) best = {s, d:r.d}; }); return best ? best.s : curDay(); }
function renumber(sid) { wpsOf(sid).forEach((w, k) => w.ord = k); }
function placeWp(w) { // posiciona o ponto na ordem do trajeto, pela localização
  const i = stopIdx(w.stop), s = S.stops[i];
  const others = wpsOf(w.stop).filter(x => x.id !== w.id);
  let pos = others.length;
  if (w.ll && s && s.ll && prevLL(i)) { const a = prevLL(i), t = segInfo(w.ll, a, s.ll).t; const k = others.findIndex(x => x.ll && segInfo(x.ll, a, s.ll).t > t); if (k >= 0) pos = k; }
  others.splice(pos, 0, w); others.forEach((x, k) => x.ord = k);
}

/* ================= fotos (URLs em cache) ================= */
const URLS = new Map();
async function photoURL(id, full) {
  const k = (full ? 'f' : 't') + id; if (URLS.has(k)) return URLS.get(k);
  try { const p = await DB.getPhoto(id); if (!p) return null; const u = URL.createObjectURL(full ? p.blob : (p.thumb || p.blob)); URLS.set(k, u); return u; } catch (e) { return null; }
}
function dropURLs(id) { ['t', 'f'].forEach(x => { const u = URLS.get(x + id); if (u) { URL.revokeObjectURL(u); URLS.delete(x + id); } }); }
function hydrate(root) { (root || document).querySelectorAll('img[data-ph]:not([data-ok])').forEach(async img => { img.dataset.ok = 1; const u = await photoURL(img.dataset.ph, img.dataset.full === '1'); if (u) img.src = u; else img.alt = 'Foto indisponível'; }); }
const photoCount = () => S.log.reduce((t, e) => t + e.photos.length, 0);

/* ================= clima (Open-Meteo, sem chave) ================= */
let WX = {}; try { WX = JSON.parse(localStorage.getItem('rotaSul.wx') || '{}'); } catch (e) {}
const WMO = {0:'Céu limpo',1:'Quase limpo',2:'Parcialmente nublado',3:'Nublado',45:'Neblina',48:'Neblina com geada',51:'Garoa fraca',53:'Garoa',55:'Garoa forte',56:'Garoa congelante',57:'Garoa congelante',61:'Chuva fraca',63:'Chuva',65:'Chuva forte',66:'Chuva congelante',67:'Chuva congelante',71:'Neve fraca',73:'Neve',75:'Neve forte',77:'Granizo fino',80:'Pancadas fracas',81:'Pancadas de chuva',82:'Pancadas fortes',85:'Pancadas de neve',86:'Pancadas de neve',95:'Trovoadas',96:'Trovoadas com granizo',99:'Trovoadas com granizo'};
const bad = c => [45,48,65,66,67,75,82,86,95,96,99].includes(c);
const kx = ll => ll[0].toFixed(2) + ',' + ll[1].toFixed(2);
const WURL = 'https://api.open-meteo.com/v1/forecast?current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=America%2FSao_Paulo&forecast_days=16';
async function wxFetch(lls) { const r = await fetch(WURL + '&latitude=' + lls.map(l => l[0]).join(',') + '&longitude=' + lls.map(l => l[1]).join(',')); if (!r.ok) throw new Error('http'); const j = await r.json(); return Array.isArray(j) ? j : [j]; }
const wxAt = () => new Date(WX.at).toLocaleString('pt-BR', {day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit'});
async function loadWx(force) {
  const lls = [], seen = new Set(); S.stops.forEach(s => { if (s.ll && !seen.has(kx(s.ll))) { seen.add(kx(s.ll)); lls.push(s.ll); } });
  if (!lls.length) return;
  if (!force && WX.at && Date.now() - WX.at < 3600e3) { $('wxSt').textContent = 'Clima atualizado ' + wxAt() + '.'; return; }
  $('wxSt').textContent = 'Buscando previsão…';
  try { const res = await wxFetch(lls); const m = {}; res.forEach((d, i) => m[kx(lls[i])] = d); WX = {at:Date.now(), m}; try { localStorage.setItem('rotaSul.wx', JSON.stringify(WX)); } catch (e) {} renderDays(); $('wxSt').textContent = 'Clima atualizado ' + wxAt() + '.'; }
  catch (e) { $('wxSt').textContent = WX.at ? 'Sem conexão: previsão de ' + wxAt() + '.' : 'Sem conexão com o serviço de clima.'; }
}
const wxDay = s => { const d = s.ll && WX.m && WX.m[kx(s.ll)]; if (!d || !d.daily) return null; return {d, i:d.daily.time.indexOf(s.date)}; };
function wxShort(s) { const w = wxDay(s); if (!w || w.i < 0) return ''; const D = w.d.daily, c = D.weather_code[w.i]; return Math.round(D.temperature_2m_min[w.i]) + '°–' + Math.round(D.temperature_2m_max[w.i]) + '°' + (bad(c) ? ' · ' + (WMO[c] || '') : D.precipitation_probability_max[w.i] >= 60 ? ' · chuva' : ''); }
function wxHtml(s) {
  const w = wxDay(s); if (!w) return ''; const {d, i} = w, D = d.daily, place = esc(city(s.to || s.from)); let o = '';
  if (i >= 0) { const c = D.weather_code[i], pp = D.precipitation_probability_max[i];
    o += `<span><b>${Math.round(D.temperature_2m_min[i])}° a ${Math.round(D.temperature_2m_max[i])}°</b> em ${place} · ${esc(WMO[c] || '')}${pp != null ? ' · chuva ' + pp + '%' : ''} · vento até ${Math.round(D.wind_speed_10m_max[i])} km/h</span>`;
    if (bad(c)) o += `<span class="w-bad">${c === 45 || c === 48 ? 'Neblina prevista: vá devagar na serra e use farol.' : 'Tempo ruim previsto: leve capa e considere sair mais cedo.'}</span>`;
    else if (pp >= 60) o += '<span class="w-bad">Chance alta de chuva: capa de chuva à mão.</span>';
  } else if (s.date > D.time[D.time.length - 1]) o += `<span>Previsão deste dia sai a partir de ${esc(fmtD(addDays(s.date, -15)))}.</span>`;
  if (s.date === local() && d.current) o += `<span class="w-now">Agora em ${place}: ${Math.round(d.current.temperature_2m)}° (sensação ${Math.round(d.current.apparent_temperature)}°), ${esc(WMO[d.current.weather_code] || '')}</span>`;
  return o ? `<div class="wx">${o}</div>` : '';
}
const getPos = (maxAge = 15000) => new Promise((ok, no) => { if (!navigator.geolocation) return no({code:0}); navigator.geolocation.getCurrentPosition(ok, no, {enableHighAccuracy:true, timeout:20000, maximumAge:maxAge}); });
const wxHere = async (lat, lon) => (await wxFetch([[lat, lon]]))[0].current;
async function revGeo(ll) { try { const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=14&lat=${ll[0]}&lon=${ll[1]}`, {headers:{'Accept-Language':'pt-BR'}}); const j = await r.json(); const a = j.address || {}; return [a.village || a.town || a.city || a.hamlet || a.suburb || a.county, a.state_code || a.state].filter(Boolean).join(', ') || null; } catch (e) { return null; } }
async function geoSearch(q) { const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=br,py,ar&q=' + encodeURIComponent(q), {headers:{'Accept-Language':'pt-BR'}}); if (!r.ok) throw new Error('busca'); return (await r.json()).map(x => ({ll:[+(+x.lat).toFixed(5), +(+x.lon).toFixed(5)], name:x.display_name})); }

/* ================= render: topo ================= */
let openId = null;
function renderHead() {
  const st = S.stops; $('tTitle').textContent = S.cfg.name || 'Sul do Brasil';
  const cs = [...new Set(st.flatMap(ctys))];
  const f = x => pd(x).toLocaleDateString('pt-BR', {day:'2-digit', month:'2-digit', year:'2-digit'});
  $('tSub').textContent = st.length ? f(st[0].date) + ' – ' + f(st[st.length - 1].date) + ' • ' + st.length + ' dias • ' + cs.length + (cs.length > 1 ? ' países' : ' país') : '';
  $('flags').innerHTML = cs.map(c => FSVG[c]).join('');
  const t = local(); let cd = '';
  if (st.length) { const a = st[0].date, b = st[st.length - 1].date, n = Math.round((pd(a) - pd(t)) / 864e5); cd = t < a ? (n === 1 ? 'Falta 1 dia' : 'Faltam ' + n + ' dias') : t <= b ? 'Dia ' + (Math.round((pd(t) - pd(a)) / 864e5) + 1) + ' de ' + st.length : 'Viagem concluída'; }
  $('cdown').textContent = cd;
  $('pDays').textContent = st.filter(s => s.done).length + '/' + st.length;
  $('pKm').textContent = Math.round(trackKm()).toLocaleString('pt-BR');
  $('pVis').textContent = S.wps.filter(w => w.visited).length + '/' + S.wps.length;
  $('pLog').textContent = S.log.length;
}

/* ================= render: roteiro ================= */
function wpRow(w) {
  const n = entriesOfWp(w.id).length;
  return `<div class="wpt${w.visited ? ' vis' : ''}"><span class="gl">${svg(G[w.cat] || G.outro)}</span>
   <button class="nm" data-wedit="${esc(w.id)}">${esc(w.name)}<small>${esc(CATS[w.cat] || 'Outro lugar')}${w.visited ? ' · <b>visitado' + (w.visitedAt ? ' ' + esc(fmtDT(w.visitedAt)) : '') + '</b>' : ' · planejado'}${w.ll ? '' : ' · sem local no mapa'}${n ? ' · ' + n + ' registro' + (n > 1 ? 's' : '') : ''}</small></button>
   <span class="ops"><button data-wup="${esc(w.id)}" aria-label="Subir">${svg(G.up)}</button><button data-wdown="${esc(w.id)}" aria-label="Descer">${svg(G.down)}</button><button class="chk${w.visited ? ' on' : ''}" data-wvis="${esc(w.id)}" aria-label="${w.visited ? 'Desmarcar visitado' : 'Marcar visitado'}">${svg(G.check)}</button></span></div>`;
}
function renderDays() {
  const t = local(), R = +S.cfg.range || 350, F = $('flt').value, Q = $('q').value.trim().toLowerCase();
  const nx = (S.stops.find(s => s.date === t) || S.stops.find(s => !s.done) || {}).id;
  const list = S.stops.map((s, i) => [s, i]).filter(([s]) => { const km = +s.km || 0;
    if (F === 'pend' && s.done) return false; if (F === 'done' && !s.done) return false; if (F === 'road' && km <= 50) return false; if (F === 'tour' && km > 50) return false;
    if (Q && ![s.from, s.to, s.notes, ...wpsOf(s.id).map(w => w.name + ' ' + (w.note || ''))].join(' ').toLowerCase().includes(Q)) return false; return true; });
  $('days').innerHTML = list.map(([s, i]) => { const km = +s.km || 0, L = km / (+S.cfg.cons || 30), dt = dur(s), ws = wxShort(s), tour = km <= 50, W = wpsOf(s.id);
    const dd = pd(s.date).getDate(), mm = pd(s.date).toLocaleDateString('pt-BR', {month:'short'}).replace('.', '').toUpperCase();
    return `<div class="d${s.done ? ' done' : ''}${s.id === nx ? ' cur' : ''}${openId === s.id ? ' open' : ''}">
  <button class="dh" data-open="${esc(s.id)}" aria-expanded="${openId === s.id}">
   <span class="date"><b>${dd}</b><small>${esc(mm)}</small></span>
   <span><span class="rt">${esc(city(s.from))}${s.to ? '<i>→</i>' + esc(city(s.to)) : ''}</span>
    <span class="s2">Dia ${pad(i + 1)} · ${WD[pd(s.date).getDay()]} · ${tour ? PINI + ' Passeio' : MOTO + ' ' + esc(dt || km + ' km')}${W.length ? ' · ' + W.length + (W.length > 1 ? ' pontos' : ' ponto') : ''}${ws ? ' · <span class="wxs">' + esc(ws) + '</span>' : ''}</span></span>
   <svg class="chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>
  </button>
  <div class="dbody">
   <p>${km ? `<span class="pill">${km} km</span><span class="pill">${L.toFixed(1)} l · ${brl(fuelCost(km))}</span>` : ''}${s.sai ? `<span class="pill">Saída ${esc(s.sai)}</span>` : ''}${s.che ? `<span class="pill">Chegada ${esc(s.che)}</span>` : ''}</p>
   ${km > R * 0.8 ? '<p class="warn">Passa de 80% da autonomia: pare para abastecer.</p>' : ''}
   <div class="wps">${W.map(wpRow).join('')}<button class="addwp" data-wadd="${esc(s.id)}">+ Ponto de passagem</button></div>
   ${s.notes ? `<p>${esc(s.notes)}</p>` : ''}
   ${wxHtml(s)}
   <p>Previsto: hospedagem ${brl(+s.hosp || 0)} · pedágio ${brl(+s.ped || 0)} · comida ${brl(+s.ali || 0)} · <b style="color:var(--ink)">dia ${brl(planned(s))}</b></p>
   <div class="dacts"><a class="nav" href="${esc(gmaps(s))}" target="_blank" rel="noopener">Rota com paradas no Maps</a><button data-done="${i}" class="${s.done ? '' : 'ok'}">${s.done ? 'Desmarcar' : 'Concluir dia'}</button><button data-edit="${i}">Editar dia</button><button data-onmap="${esc(s.id)}">Ver no mapa</button></div>
  </div></div>`; }).join('') || '<p class="note">Nenhuma etapa encontrada.</p>';
}
const dayOptions = sel => S.stops.map((s, i) => `<option value="${esc(s.id)}"${s.id === sel ? ' selected' : ''}>Dia ${i + 1} · ${esc(fmtD(s.date))} · ${esc(label(s))}</option>`).join('');

/* ================= render: diário ================= */
function entryCard(e, opts) {
  const i = stopIdx(e.stop), ty = TYPES[e.type] ? e.type : 'nota';
  const ph = e.photos.map((p, k) => `<button data-view="${esc(e.id)}" data-k="${k}" aria-label="Abrir foto"><img data-ph="${esc(p)}" alt="Foto do registro" loading="lazy"></button>`).join('');
  const ll = entryLL(e);
  return `<article class="ent" id="${opts && opts.aid ? 'a-' : 'e-'}${esc(e.id)}">
   <div class="meta"><span class="tag ${ty}">${TYPES[ty]}</span>${i >= 0 ? '<b>Dia ' + (i + 1) + '</b>' : ''}<span>${esc(fmtDT(e.ts))}</span>${e.temp != null ? `<span>${esc(e.temp)}° ${esc(e.wx || '')}</span>` : ''}${e.odo ? `<span>${esc(e.odo)} km</span>` : ''}</div>
   <div class="place">${esc(entryPlace(e))}</div>
   ${e.tit ? `<h3>${esc(e.tit)}</h3>` : ''}${e.txt ? `<p>${esc(e.txt)}</p>` : ''}
   ${opts && opts.mosaic && ph ? `<div class="mosaic">${ph}</div>` : ph ? `<div class="thumbs">${ph}</div>` : ''}
   <div class="acts"><button data-eedit="${esc(e.id)}">Editar</button>${ll ? `<button data-eonmap="${esc(e.id)}">Ver no mapa</button>` : ''}</div>
  </article>`;
}
function renderLogs() {
  const L = [...S.log].sort((a, b) => b.ts - a.ts);
  $('logs').innerHTML = L.length ? L.map(e => entryCard(e)).join('') : '<div class="empty">Nada registrado ainda. Durante a viagem, use "Registrar momento": foto, uma frase e o GPS, em poucos toques.</div>';
  hydrate($('logs'));
}

/* ================= render: álbum ================= */
let amode = 'time';
function renderAlbum() {
  const E = [...S.log].sort((a, b) => a.ts - b.ts);
  const days = new Set(E.map(e => iso(new Date(e.ts))));
  const places = new Set(E.map(e => e.wp || e.place || (e.lat != null ? kx([e.lat, e.lon]) : 's' + e.stop)));
  S.wps.filter(w => w.visited).forEach(w => places.add(w.id));
  $('aDays').textContent = days.size; $('aPlaces').textContent = places.size; $('aPhotos').textContent = photoCount(); $('aKm').textContent = Math.round(trackKm()).toLocaleString('pt-BR');
  $('aSub').textContent = S.stops.length ? (S.cfg.name || 'Viagem') + ' · ' + fmtD(S.stops[0].date) + ' a ' + fmtD(S.stops[S.stops.length - 1].date) : '';
  document.querySelectorAll('[data-am]').forEach(b => b.setAttribute('aria-pressed', b.dataset.am === amode));
  if (!E.length && !S.wps.some(w => w.visited)) { $('album').innerHTML = `<div class="empty">Sua aventura começa em ${esc(S.stops[0] ? pd(S.stops[0].date).toLocaleDateString('pt-BR') : '')}. Os momentos que você registrar aparecem aqui como uma linha do tempo, com fotos, relatos e lugares.</div>`; drawAlbumMap(); return; }
  if (amode === 'time') {
    const g = new Map(); E.forEach(e => { const d = iso(new Date(e.ts)); if (!g.has(d)) g.set(d, []); g.get(d).push(e); });
    $('album').innerHTML = [...g].map(([d, list]) => { const s = S.stops.find(x => x.date === d), i = s ? stopIdx(s.id) : -1, dt = pd(d);
      return `<div class="tday"><span class="date"><b>${dt.getDate()}</b><small>${esc(dt.toLocaleDateString('pt-BR', {month:'short'}).replace('.', '').toUpperCase())}</small></span><div><h3>${i >= 0 ? 'Dia ' + (i + 1) + ' · ' : ''}${WD[dt.getDay()]}</h3><p>${s ? esc(label(s)) : ''}</p></div></div>
       <div class="tl">${list.map(e => entryCard(e, {mosaic:true, aid:true})).join('')}</div>`; }).join('');
  } else {
    const groups = [];
    S.stops.forEach((s, i) => {
      wpsOf(s.id).forEach(w => { const es = E.filter(e => e.wp === w.id); if (es.length || w.visited) groups.push({key:'w:' + w.id, title:w.name, cat:w.cat, sub:'Dia ' + (i + 1) + ' · ' + (CATS[w.cat] || '') + (w.visited ? ' · visitado' + (w.visitedAt ? ' em ' + fmtDT(w.visitedAt) : '') : ' · planejado'), es}); });
      const es = E.filter(e => !e.wp && e.stop === s.id); if (es.length) groups.push({key:'s:' + s.id, title:city(s.to || s.from) + ' e no caminho', cat:'cidade', sub:'Dia ' + (i + 1) + ' · ' + label(s), es});
    });
    const rest = E.filter(e => !e.wp && !stopById(e.stop)); if (rest.length) groups.push({key:'o', title:'Outros lugares', cat:'outro', sub:'Fora do roteiro', es:rest});
    $('album').innerHTML = groups.map(gr => `<div class="place" id="g-${esc(gr.key)}"><h3>${svg(G[gr.cat] || G.outro)}${esc(gr.title)}</h3><div class="sub">${esc(gr.sub)}</div></div>${gr.es.length ? gr.es.map(e => entryCard(e, {mosaic:true, aid:true})).join('') : '<p class="note">Visitado, sem registro no diário.</p>'}`).join('');
  }
  hydrate($('album')); drawAlbumMap();
}

/* ================= render: gastos e ajustes ================= */
function renderExps() {
  const T = total(), P = S.stops.reduce((t, s) => t + planned(s), 0);
  $('gPlan').textContent = brl(P); $('gTot').textContent = brl(T); $('gLeft').textContent = S.cfg.budget ? brl(S.cfg.budget - T) : '—';
  const sum = f => S.stops.reduce((t, s) => t + f(s), 0);
  const pl = {'Combustível':sum(s => fuelCost(+s.km || 0)), 'Hospedagem':sum(s => +s.hosp || 0), 'Alimentação':sum(s => +s.ali || 0), 'Pedágio':sum(s => +s.ped || 0)};
  const re = {}; S.exps.forEach(e => re[e.cat] = (re[e.cat] || 0) + e.val * rate(e.cur));
  const cats = EXCATS.filter(c => pl[c] || re[c]); const m = Math.max(1, ...cats.map(c => Math.max(pl[c] || 0, re[c] || 0)));
  $('byCat').innerHTML = cats.map(c => `<div class="cmp"><span>${esc(c)}</span><span class="bars"><i style="width:${((pl[c] || 0) / m * 100).toFixed(1)}%"></i><i class="r" style="width:${((re[c] || 0) / m * 100).toFixed(1)}%"></i></span><em>${brl(re[c] || 0)}<br><span class="status">de ${brl(pl[c] || 0)}</span></em></div>`).join('');
  const miss = [...new Set(S.exps.filter(e => !rate(e.cur)).map(e => e.cur))];
  const E = [...S.exps].sort((a, b) => b.ts - a.ts);
  $('exps').innerHTML = (miss.length ? `<p class="warn">Sem cotação para ${esc(miss.join(', '))}: preencha em Ajustes.</p>` : '') + (E.length ? E.map(e => { const i = stopIdx(e.day); return `<div class="line"><div class="meta"><b>${i >= 0 ? 'Dia ' + (i + 1) : ''}</b><span>${esc(e.cat)}</span><button class="x" data-de="${esc(e.id)}">apagar</button></div><div><b>${esc(e.cur)} ${Number(e.val).toLocaleString('pt-BR', {maximumFractionDigits:2})}</b>${e.cur !== 'BRL' && rate(e.cur) ? ' · ' + brl(e.val * rate(e.cur)) : ''}${e.desc ? ' — ' + esc(e.desc) : ''}</div></div>`; }).join('') : '<p class="note">Nenhum gasto lançado.</p>');
}
function renderCfg() { const c = S.cfg; $('cName').value = c.name || ''; $('cHome').value = c.home || ''; $('cCons').value = c.cons || ''; $('cPrice').value = c.price || ''; $('cRange').value = c.range || ''; $('cBudget').value = c.budget || ''; ['PYG', 'ARS', 'USD'].forEach(k => $('r' + k).value = c.rates[k] || ''); }
function renderCks() { $('cks').innerHTML = CKS.map((c, i) => `<label class="ck"><input type="checkbox" data-ck="${i}" ${S.cks[i] ? 'checked' : ''}><span>${esc(c)}</span></label>`).join(''); }
async function renderStorage() {
  const o = await storageInfo(); const mb = b => (b / 1048576).toFixed(b > 104857600 ? 0 : 1).replace('.', ',') + ' MB';
  $('stoBar').style.width = o.quota ? Math.min(100, o.usage / o.quota * 100).toFixed(1) + '%' : '0';
  $('stoTxt').textContent = (o.quota ? 'Usando ' + mb(o.usage) + ' de ' + mb(o.quota) + ' disponíveis. ' : '') + photoCount() + ' fotos · ' + S.log.length + ' registros. ' + (idbOK ? '' : 'Banco de fotos indisponível neste navegador. ') + (o.persisted ? 'Dados protegidos contra limpeza automática.' : 'O Android pode limpar os dados se faltar espaço: toque em proteger.');
  $('persistBtn').hidden = o.persisted;
}
function renderAll() { renderHead(); renderDays(); fillDaySelects(); renderLogs(); renderExps(); renderCks(); if (route.cur === 'aventura') renderAlbum(); drawMap(); }
function fillDaySelects() { const cur = (curDay() || {}).id; const keep = $('eDay').value; $('eDay').innerHTML = dayOptions(S.stops.some(s => s.id === keep) ? keep : cur); }

/* ================= mapa principal ================= */
let map = null, layer = null, pickCb = null, pickBack = '';
const icon = (cls, inner, size) => L.divIcon({className:'', html:`<div class="mk ${cls}" style="width:${size}px;height:${size}px">${inner}</div>`, iconSize:[size, size], iconAnchor:[size / 2, size / 2], popupAnchor:[0, -size / 2]});
function initMap() {
  if (map) return true;
  if (!window.L) { $('mapNote').textContent = 'O mapa precisa de internet na primeira vez. Conecte e volte aqui.'; return false; }
  map = L.map('lmap', {zoomControl:true, zoomSnap:0.5}).setView([-25.8, -51], 6);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:18, attribution:'© OpenStreetMap'}).addTo(map);
  layer = L.layerGroup().addTo(map);
  map.on('click', ev => {
    const ll = [+ev.latlng.lat.toFixed(5), +ev.latlng.lng.toFixed(5)];
    if (pickCb) { const cb = pickCb; endPick(); cb(ll); return; }
    L.popup().setLatLng(ev.latlng).setContent(`<div class="pp"><h4>Este lugar</h4><div class="cat">${llTxt(ll)}</div><div class="acts"><button class="p" data-act="newwp" data-ll="${ll.join(',')}">+ Ponto de passagem aqui</button></div></div>`).openOn(map);
  });
  map.on('popupopen', ev => { const el = ev.popup.getElement(); hydrate(el); });
  $('lmap').addEventListener('click', onMapAction);
  drawMap(true); return true;
}
function thumbsOf(es, n) { const ids = es.flatMap(e => e.photos).slice(0, n || 6); return ids.length ? `<div class="th">${ids.map(p => `<img data-ph="${esc(p)}" alt="Foto">`).join('')}</div>` : ''; }
function drawMap(fit) {
  if (!map) return; layer.clearLayers();
  const seq = [S.cfg.homeLL];
  L.marker(S.cfg.homeLL, {icon:icon('dest', svg(G.cidade), 30), title:'Origem'}).bindPopup(`<div class="pp"><h4>${esc(S.cfg.home || 'Origem')}</h4><div class="cat">Origem e chegada da viagem</div></div>`).addTo(layer);
  S.stops.forEach((s, i) => {
    wpsOf(s.id).forEach(w => {
      if (!w.ll) return; seq.push(w.ll);
      const es = entriesOfWp(w.id);
      L.marker(w.ll, {icon:icon('wp' + (w.visited ? ' vis' : ''), svg(G[w.cat] || G.outro), 30), title:w.name, zIndexOffset:100}).bindPopup(`<div class="pp"><h4>${esc(w.name)}</h4><div class="cat">${esc(CATS[w.cat] || '')} · Dia ${i + 1} · ${w.visited ? 'visitado' + (w.visitedAt ? ' em ' + esc(fmtDT(w.visitedAt)) : '') : 'planejado'}</div>${w.note ? `<div>${esc(w.note)}</div>` : ''}${thumbsOf(es)}${es.length ? `<div class="cat">${es.length} registro${es.length > 1 ? 's' : ''} no diário</div>` : ''}<div class="acts"><button class="p" data-act="momwp" data-id="${esc(w.id)}">Registrar aqui</button>${es.length ? `<button data-act="album" data-key="w:${esc(w.id)}">Ver registros</button>` : ''}<button data-act="editwp" data-id="${esc(w.id)}">Editar</button><button data-act="viswp" data-id="${esc(w.id)}">${w.visited ? 'Desmarcar' : 'Visitado'}</button></div></div>`).addTo(layer);
    });
    if (!s.ll) return; seq.push(s.ll);
    const es = S.log.filter(e => e.stop === s.id && !e.wp);
    L.marker(s.ll, {icon:icon('dest' + (s.done ? ' done' : ''), String(i + 1), 34), title:'Dia ' + (i + 1), zIndexOffset:200}).bindPopup(`<div class="pp"><h4>Dia ${i + 1} · ${esc(city(s.to || s.from))}</h4><div class="cat">Destino · ${esc(fmtD(s.date))} · ${esc(label(s))}${s.km ? ' · ' + s.km + ' km' : ''}</div>${thumbsOf(es)}<div class="acts"><button class="p" data-act="day" data-id="${esc(s.id)}">Ver dia</button>${es.length ? `<button data-act="album" data-key="s:${esc(s.id)}">Ver registros</button>` : ''}</div></div>`).addTo(layer);
  });
  if (seq.length > 1) L.polyline(seq, {color:'#1f3b2d', weight:3, dashArray:'6 7', opacity:.8, interactive:false}).addTo(layer);
  const segs = []; let cur = []; S.track.forEach(p => { if (p.brk && cur.length) { segs.push(cur); cur = []; } cur.push([p.lat, p.lon]); }); if (cur.length) segs.push(cur);
  if (segs.length) L.polyline(segs, {color:'#ef8f4f', weight:5, opacity:.95, interactive:false}).addTo(layer);
  S.log.forEach(e => {
    if (e.lat == null) return;
    const ic = e.photos.length ? icon('ph', '', 40) : icon('ent', svg(G.pen), 26);
    const m = L.marker([e.lat, e.lon], {icon:ic, title:e.tit || 'Registro', zIndexOffset:300}).bindPopup(`<div class="pp"><h4>${esc(e.tit || TYPES[e.type] || 'Registro')}</h4><div class="cat">${esc(fmtDT(e.ts))} · ${esc(entryPlace(e))}</div>${e.txt ? `<div>${esc(e.txt.slice(0, 160))}${e.txt.length > 160 ? '…' : ''}</div>` : ''}${thumbsOf([e])}<div class="acts"><button class="p" data-act="entry" data-id="${esc(e.id)}">Ver no álbum</button><button data-act="editent" data-id="${esc(e.id)}">Editar</button></div></div>`).addTo(layer);
    if (e.photos.length) photoURL(e.photos[0]).then(u => { const el = m.getElement()?.querySelector('.mk'); if (u && el) el.style.backgroundImage = `url("${u}")`; });
  });
  setTimeout(() => { map.invalidateSize(); if (fit) fitAll(); }, 80);
}
function fitAll() { if (!map) return; const b = [S.cfg.homeLL, ...S.stops.map(s => s.ll), ...S.wps.map(w => w.ll), ...S.log.map(entryLL), ...S.track.map(p => [p.lat, p.lon])].filter(Boolean); if (b.length) map.fitBounds(b, {padding:[30, 30]}); }
function onMapAction(ev) {
  const b = ev.target.closest('[data-act]'); if (!b) return; const id = b.dataset.id;
  map.closePopup();
  switch (b.dataset.act) {
    case 'newwp': { const ll = b.dataset.ll.split(',').map(Number); openWp(null, {ll, stop:nearestStop(ll).id}); break; }
    case 'momwp': openMoment({wp:id}); break;
    case 'editwp': openWp(id); break;
    case 'viswp': { const w = wpById(id); if (w) { w.visited = !w.visited; w.visitedAt = w.visited ? Date.now() : null; save(); renderAll(); } break; }
    case 'album': showAlbumAt(b.dataset.key); break;
    case 'day': openId = id; go('roteiro'); renderDays(); setTimeout(() => document.querySelector(`[data-open="${CSS.escape(id)}"]`)?.scrollIntoView({block:'start', behavior:'smooth'}), 80); break;
    case 'entry': showAlbumEntry(id); break;
    case 'editent': openMoment({edit:id}); break;
  }
}
function focusMap(ll) { go('mapa'); setTimeout(() => { if (initMap()) { map.setView(ll, 14); } }, 80); }
function startPick(cb, dialogId) { pickCb = ll => { cb(ll); if (dialogId) { go(pickBack || 'roteiro'); $(dialogId).showModal(); } }; pickBack = route.cur; if (dialogId) $(dialogId).close(); go('mapa'); $('pickBar').hidden = false; setTimeout(() => initMap(), 50); }
function endPick() { pickCb = null; $('pickBar').hidden = true; }

/* ================= mapa do álbum ================= */
let amap = null, alayer = null;
function drawAlbumMap() {
  if (!window.L) { $('amap').hidden = true; return; }
  const pts = S.log.filter(e => entryLL(e)), vis = S.wps.filter(w => w.visited && w.ll);
  $('amap').hidden = !pts.length && !vis.length; if ($('amap').hidden) return;
  if (!amap) { amap = L.map('amap', {zoomControl:false, attributionControl:true, zoomSnap:0.5}); L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:18, attribution:'© OpenStreetMap'}).addTo(amap); alayer = L.layerGroup().addTo(amap); }
  alayer.clearLayers(); const b = [];
  const seq = S.track.length ? null : [...pts].sort((a, c) => a.ts - c.ts).map(entryLL);
  if (seq && seq.length > 1) L.polyline(seq, {color:'#1f3b2d', weight:2, dashArray:'4 6', interactive:false}).addTo(alayer);
  if (S.track.length) L.polyline(S.track.map(p => [p.lat, p.lon]), {color:'#ef8f4f', weight:4, interactive:false}).addTo(alayer);
  vis.forEach(w => { b.push(w.ll); L.marker(w.ll, {icon:icon('wp vis', svg(G[w.cat] || G.outro), 26)}).on('click', () => showAlbumAt('w:' + w.id)).addTo(alayer); });
  pts.forEach(e => { const ll = entryLL(e); b.push(ll); const m = L.marker(ll, {icon:e.photos.length ? icon('ph', '', 36) : icon('ent', svg(G.pen), 24), zIndexOffset:100}).on('click', () => showAlbumEntry(e.id)).addTo(alayer); if (e.photos.length) photoURL(e.photos[0]).then(u => { const el = m.getElement()?.querySelector('.mk'); if (u && el) el.style.backgroundImage = `url("${u}")`; }); });
  setTimeout(() => { amap.invalidateSize(); if (b.length) amap.fitBounds(b, {padding:[24, 24], maxZoom:13}); }, 60);
}
function showAlbumAt(key) { amode = 'place'; go('aventura'); setTimeout(() => { const el = document.getElementById('g-' + key); el?.scrollIntoView({behavior:'smooth', block:'start'}); }, 120); }
function showAlbumEntry(id) { go('aventura'); setTimeout(() => { const el = document.getElementById('a-' + id); if (el) { el.scrollIntoView({behavior:'smooth', block:'center'}); el.style.outline = '3px solid var(--ac)'; setTimeout(() => el.style.outline = '', 2000); } }, 120); }

/* ================= percurso (GPS) ================= */
let watch = null, lock = null, lastSave = 0, lastDraw = 0;
async function keepAwake() { try { lock = await navigator.wakeLock?.request('screen'); } catch (e) {} }
function trackStatus() { const b = $('startBtn'); b.classList.toggle('on', !!watch); b.querySelector('span').textContent = watch ? 'Pausar percurso' : (S.track.length ? 'Retomar percurso' : 'Iniciar percurso'); b.querySelector('svg').innerHTML = watch ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>' : '<path d="M7 4l13 8-13 8z" fill="currentColor"/>';
  $('trackSt').textContent = watch ? 'Gravando trajeto · ' + Math.round(trackKm()).toLocaleString('pt-BR') + ' km. Mantenha o app aberto na tela.' : (S.track.length ? 'Trajeto pausado · ' + Math.round(trackKm()).toLocaleString('pt-BR') + ' km gravados.' : ''); }
function startTrack() {
  if (!navigator.geolocation) { toast('Este navegador não oferece GPS.', true); return; }
  let first = true;
  watch = navigator.geolocation.watchPosition(p => {
    const c = p.coords; if (c.accuracy > 80) return;
    const pt = {lat:+c.latitude.toFixed(5), lon:+c.longitude.toFixed(5), t:Date.now()}; const last = S.track[S.track.length - 1];
    if (first) { pt.brk = 1; first = false; S.track.push(pt); } else if (!last || hav([last.lat, last.lon], [pt.lat, pt.lon]) > 0.05) S.track.push(pt); else return;
    if (S.track.length > 40000) S.track.splice(0, 2000);
    if (Date.now() - lastSave > 15000) { save(); lastSave = Date.now(); }
    renderHead(); trackStatus(); if (map && Date.now() - lastDraw > 10000) { lastDraw = Date.now(); drawMap(); }
  }, e => { $('trackSt').textContent = e.code === 1 ? 'Permissão de localização negada. Libere nas configurações do navegador.' : 'Sinal de GPS fraco. Continuo tentando.'; }, {enableHighAccuracy:true, maximumAge:5000, timeout:30000});
  keepAwake(); trackStatus();
}
function stopTrack() { if (watch != null) navigator.geolocation.clearWatch(watch); watch = null; try { lock?.release(); } catch (e) {} lock = null; saveNow(); trackStatus(); }
document.addEventListener('visibilitychange', () => { if (watch && document.visibilityState === 'visible') keepAwake(); });

/* ================= editor de ponto de passagem ================= */
let W = null; // rascunho
function openWp(id, preset) {
  const w = id ? wpById(id) : null;
  W = w ? {...w, ll:w.ll ? [...w.ll] : null} : {id:null, stop:(preset && preset.stop) || (curDay() || {}).id, name:'', addr:'', cat:'outro', ll:(preset && preset.ll) || null, note:'', visited:false};
  $('wTitle').textContent = w ? 'Editar ponto' : 'Novo ponto de passagem';
  $('wName').value = W.name; $('wAddr').value = W.addr || ''; $('wNote').value = W.note || ''; $('wVis').checked = !!W.visited;
  $('wCat').innerHTML = Object.entries(CATS).map(([k, v]) => `<option value="${k}"${k === W.cat ? ' selected' : ''}>${esc(v)}</option>`).join('');
  $('wStop').innerHTML = dayOptions(W.stop);
  $('wRes').innerHTML = ''; $('wSt').textContent = ''; $('wDel').hidden = !w; $('wDel').dataset.sure = ''; $('wDel').textContent = 'Excluir ponto';
  wLocTxt(); $('wdlg').showModal();
  if (W.ll && !W.name && navigator.onLine) revGeo(W.ll).then(n => { if (n && !$('wName').value) $('wName').placeholder = 'Ex.: ' + n; });
}
function wLocTxt() { $('wLoc').innerHTML = W.ll ? `Local definido: <b>${llTxt(W.ll)}</b> · <a href="${esc(gpin(W.ll))}" target="_blank" rel="noopener">conferir no Maps</a>` : 'Sem localização: o ponto não aparece no mapa (busque, escolha no mapa ou use sua posição).'; }
$('wSearch').onclick = async () => { const q = $('wAddr').value.trim() || $('wName').value.trim(); if (!q) { $('wSt').textContent = 'Digite um nome ou endereço.'; return; }
  $('wRes').innerHTML = '<span class="status">Buscando…</span>';
  try { const r = await geoSearch(q); $('wRes').innerHTML = r.length ? r.map((x, k) => `<button type="button" data-k="${k}">${esc(x.name.split(',').slice(0, 2).join(','))}<small>${esc(x.name)}</small></button>`).join('') : '<span class="status">Nada encontrado. Tente outro nome ou escolha no mapa.</span>';
    $('wRes').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const x = r[+b.dataset.k]; W.ll = x.ll; $('wAddr').value = x.name; if (!$('wName').value.trim()) $('wName').value = x.name.split(',')[0]; $('wRes').innerHTML = ''; wLocTxt(); }; }
  catch (e) { $('wRes').innerHTML = '<span class="status">Sem internet para buscar. Escolha no mapa ou use sua posição.</span>'; } };
$('wPick').onclick = () => { W.name = $('wName').value; W.addr = $('wAddr').value; W.note = $('wNote').value; startPick(ll => { W.ll = ll; wLocTxt(); }, 'wdlg'); };
$('wHere').onclick = async () => { $('wLoc').textContent = 'Buscando posição…'; try { const p = await getPos(); W.ll = [+p.coords.latitude.toFixed(5), +p.coords.longitude.toFixed(5)]; } catch (e) { toast('Não consegui sua posição.', true); } wLocTxt(); };
$('wClr').onclick = () => { W.ll = null; wLocTxt(); };
$('wCancel').onclick = () => { W = null; $('wdlg').close(); };
$('wdlg').addEventListener('cancel', () => { W = null; });
$('wDel').onclick = () => { const b = $('wDel'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Toque de novo para excluir'; return; }
  const n = entriesOfWp(W.id).length; S.log.forEach(e => { if (e.wp === W.id) e.wp = null; }); S.wps = S.wps.filter(x => x.id !== W.id); renumber(W.stop); W = null; save(); $('wdlg').close(); renderAll(); toast(n ? 'Ponto excluído. Os ' + n + ' registros dele continuam no diário.' : 'Ponto excluído.'); };
$('fWp').addEventListener('submit', e => { e.preventDefault();
  const name = $('wName').value.trim(); if (!name) { $('wSt').textContent = 'Dê um nome ao ponto.'; return; }
  const was = W.id ? wpById(W.id) : null, stopChanged = was && was.stop !== $('wStop').value;
  const v = {name, addr:$('wAddr').value.trim(), cat:$('wCat').value, stop:$('wStop').value, note:$('wNote').value.trim(), ll:W.ll, visited:$('wVis').checked};
  let w = was;
  if (w) { const llChanged = JSON.stringify(w.ll) !== JSON.stringify(v.ll); const oldStop = w.stop; if (v.visited && !w.visited) w.visitedAt = Date.now(); if (!v.visited) w.visitedAt = null; Object.assign(w, v); if (stopChanged || (llChanged && v.ll)) { placeWp(w); renumber(oldStop); } }
  else { w = {id:uid(), ord:0, visitedAt:v.visited ? Date.now() : null, ...v}; S.wps.push(w); placeWp(w); }
  W = null; save(); $('wdlg').close(); openId = w.stop; renderAll(); toast('Ponto salvo.');
});

/* ================= registrar momento / editar registro ================= */
let M = null, gpsSeq = 0;
function setType(t) { M.type = t; $('mTypes').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t)); }
function wpOptions(sel) { return '<option value="">— Lugar não planejado —</option>' + S.stops.map((s, i) => { const ws = wpsOf(s.id); return ws.length ? `<optgroup label="Dia ${i + 1} · ${esc(label(s))}">${ws.map(w => `<option value="${esc(w.id)}"${w.id === sel ? ' selected' : ''}>${esc(w.name)}${w.visited ? ' (visitado)' : ''}</option>`).join('')}</optgroup>` : ''; }).join(''); }
function mLocTxt() {
  const src = {gps:'pelo GPS', foto:'pela foto', mapa:'escolhida no mapa', ponto:'do ponto planejado'}[M.src] || '';
  $('mLoc').innerHTML = M.lat != null ? `Localização ${src}: <b>${llTxt([M.lat, M.lon])}</b>${M.acc ? ' (precisão ' + M.acc + ' m)' : ''}` : (M.gpsBusy ? 'Localização: buscando GPS…' : 'Sem localização. O registro fica no diário, mas não aparece no mapa.');
  const w = $('mWp').value && wpById($('mWp').value); $('mVisL').hidden = !w || (w.visited && !M.id);
}
function suggestWp() {
  if (M.lat == null || $('mWp').value || M.userPickedWp) return;
  let best = null; S.wps.forEach(w => { if (!w.ll) return; const d = hav([M.lat, M.lon], w.ll); if (d < 2 && (!best || d < best.d)) best = {w, d}; });
  if (best) { $('mWp').value = best.w.id; $('mSt').textContent = 'Perto de: ' + best.w.name + ' (' + kmTxt(best.d) + '). Troque se não for este lugar.'; if (M.type === 'momento') setType('visita'); mLocTxt(); }
}
async function mGps() {
  const seq = ++gpsSeq; M.gpsBusy = true; mLocTxt();
  try { const p = await getPos(5000); if (seq !== gpsSeq || !M) return; M.lat = +p.coords.latitude.toFixed(5); M.lon = +p.coords.longitude.toFixed(5); M.acc = Math.round(p.coords.accuracy); M.src = 'gps'; suggestWp(); exifHint(); }
  catch (e) { if (seq === gpsSeq && M) $('mSt').textContent = e && e.code === 1 ? 'Localização negada: libere nas configurações para salvar onde você está.' : 'GPS indisponível agora.'; }
  if (seq === gpsSeq && M) { M.gpsBusy = false; mLocTxt(); }
}
function exifHint() {
  const el = $('mExif'); const ex = M.pend.map(p => p.exif).find(x => x && x.lat != null);
  if (!ex) { el.hidden = true; return; }
  const here = M.lat != null ? hav([M.lat, M.lon], [ex.lat, ex.lon]) : null;
  if (M.src === 'foto' || (here != null && here < 0.3)) { el.hidden = true; return; }
  el.hidden = false; el.className = 'sugg';
  el.innerHTML = `A foto tem localização própria${here != null ? ', a ' + kmTxt(here) + ' daqui' : ''}${ex.date ? ' e foi tirada em ' + esc(fmtDT(ex.date)) : ''}. <div class="row" style="margin-top:6px"><button type="button" id="mUseExif">Usar local${ex.date ? ' e hora' : ''} da foto</button></div>`;
  $('mUseExif').onclick = () => { M.lat = ex.lat; M.lon = ex.lon; M.acc = null; M.src = 'foto'; gpsSeq++; M.gpsBusy = false; if (ex.date) { $('mWhen').value = dtLocal(ex.date); const s = stopForTs(ex.date); if (s) $('mStop').value = s.id; } el.hidden = true; M.userPickedWp = false; $('mWp').value = ''; suggestWp(); mLocTxt(); };
}
function renderPend() {
  $('mPend').innerHTML = [...M.keep.map(id => `<span class="pi"><img data-ph="${esc(id)}" alt="Foto"><button type="button" data-rmk="${esc(id)}" aria-label="Remover foto">×</button></span>`), ...M.pend.map((p, k) => `<span class="pi"><img src="${p.url}" alt="Foto nova"><button type="button" data-rmp="${k}" aria-label="Remover foto">×</button></span>`)].join('');
  hydrate($('mPend'));
}
function openMoment(o) {
  o = o || {}; const e = o.edit ? S.log.find(x => x.id === o.edit) : null;
  M = {id:e ? e.id : null, pend:[], keep:e ? [...e.photos] : [], removed:[], lat:e ? e.lat : null, lon:e ? e.lon : null, acc:e ? e.acc : null, src:e && e.lat != null ? (e.src || 'gps') : null, type:e ? e.type : (o.wp ? 'visita' : 'momento'), userPickedWp:!!(e || o.wp), gpsBusy:false};
  $('mTitle').textContent = e ? 'Editar registro' : 'Registrar momento';
  $('mSave').textContent = e ? 'Salvar alterações' : 'Salvar momento';
  $('mTxt').value = e ? e.txt || '' : ''; $('mTit').value = e ? e.tit || '' : ''; $('mOdo').value = e ? e.odo || '' : '';
  $('mWhen').value = dtLocal(e ? e.ts : Date.now());
  $('mWp').innerHTML = wpOptions(e ? e.wp : o.wp || '');
  const st = e ? e.stop : (o.wp ? wpById(o.wp)?.stop : (stopForTs(Date.now()) || curDay() || {}).id);
  $('mStop').innerHTML = '<option value="">— Fora do roteiro —</option>' + dayOptions(st);
  setType(M.type); $('mVis').checked = true; $('mExif').hidden = true; $('mSt').textContent = '';
  $('mDel').hidden = !e; $('mDel').dataset.sure = ''; $('mDel').textContent = 'Excluir registro';
  $('mMore').open = !!o.full || !!e;
  renderPend(); mLocTxt(); $('mdlg').showModal();
  if (!e) mGps();
}
async function addFiles(files) {
  if (!files || !files.length) return;
  if (!idbOK) { toast('Este navegador não deixa o app guardar fotos. O texto pode ser salvo normalmente.', true); return; }
  const info = await storageInfo(); if (info.quota && info.quota - info.usage < 30 * 1048576) toast('Pouco espaço livre no celular para fotos. Faça um backup e libere espaço.', true);
  $('mSt').textContent = 'Preparando ' + files.length + (files.length > 1 ? ' fotos…' : ' foto…');
  for (const f of files) {
    if (!/^image\//.test(f.type) && !/\.(jpe?g|png|webp|heic)$/i.test(f.name)) continue;
    try { const p = await processPhoto(f); p.url = URL.createObjectURL(p.blob); M.pend.push(p); }
    catch (e) { toast('Não consegui abrir uma das fotos (' + (f.name || 'formato não suportado') + ').', true); }
  }
  $('mSt').textContent = ''; renderPend(); exifHint();
}
$('mCam').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
$('mGal').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
$('mPend').addEventListener('click', e => { const k = e.target.dataset.rmk, p = e.target.dataset.rmp; if (k) { M.keep = M.keep.filter(x => x !== k); M.removed.push(k); } else if (p != null) { URL.revokeObjectURL(M.pend[+p].url); M.pend.splice(+p, 1); exifHint(); } else return; renderPend(); });
$('mTypes').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) setType(b.dataset.t); });
$('mWp').addEventListener('change', () => { M.userPickedWp = true; const w = wpById($('mWp').value); if (w) { $('mStop').value = w.stop; if (M.lat == null && w.ll) { M.lat = w.ll[0]; M.lon = w.ll[1]; M.src = 'ponto'; } } mLocTxt(); });
$('mGps').onclick = () => mGps();
$('mPick').onclick = () => startPick(ll => { M.lat = ll[0]; M.lon = ll[1]; M.acc = null; M.src = 'mapa'; gpsSeq++; M.gpsBusy = false; suggestWp(); mLocTxt(); }, 'mdlg');
function closeMoment() { if (M) M.pend.forEach(p => URL.revokeObjectURL(p.url)); M = null; gpsSeq++; $('mdlg').close(); }
$('mCancel').onclick = closeMoment;
$('mdlg').addEventListener('cancel', e => { if (pickCb) return; e.preventDefault(); closeMoment(); });
$('mDel').onclick = async () => { const b = $('mDel'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Toque de novo: apaga o registro e as fotos'; return; }
  const e = S.log.find(x => x.id === M.id); if (!e) return; for (const id of e.photos) { try { await DB.delPhoto(id); } catch (er) {} dropURLs(id); }
  S.log = S.log.filter(x => x.id !== e.id); await saveNow(); closeMoment(); renderAll(); toast('Registro excluído.'); };
$('fMom').addEventListener('submit', async ev => { ev.preventDefault(); if (!M) return;
  const txt = $('mTxt').value.trim(), tit = $('mTit').value.trim();
  if (!txt && !tit && !M.pend.length && !M.keep.length && !M.id) { $('mSt').textContent = 'Tire uma foto ou escreva algo para registrar.'; return; }
  $('mSave').disabled = true; $('mSt').textContent = 'Salvando…';
  const isNew = !M.id, id = M.id || uid(); const old = isNew ? null : S.log.find(x => x.id === id);
  const ts = $('mWhen').value ? new Date($('mWhen').value).getTime() : Date.now();
  const wp = $('mWp').value || null;
  const e = old || {id, photos:[]};
  Object.assign(e, {ts, txt, tit, type:M.type, wp, stop:$('mStop').value || (stopForTs(ts) || {}).id || null, lat:M.lat, lon:M.lon, acc:M.acc, src:M.src, odo:$('mOdo').value});
  // fotos
  for (const rid of M.removed) { try { await DB.delPhoto(rid); } catch (er) {} dropURLs(rid); }
  const ids = [...M.keep]; let lost = 0, full = false;
  for (const p of M.pend) {
    const pid = uid();
    try { await DB.putPhoto({id:pid, entry:id, blob:p.blob, thumb:p.thumb, w:p.w, h:p.h, ts:p.exif.date || ts, exifLat:p.exif.lat ?? null, exifLon:p.exif.lon ?? null, size:p.blob.size, orig:p.orig}); ids.push(pid); }
    catch (er) { lost++; if (isQuota(er)) { full = true; toast('Sem espaço para guardar todas as fotos. O texto e ' + ids.length + ' foto(s) foram salvos. Faça um backup e libere espaço.', true); break; } }
  }
  e.photos = ids;
  if (isNew) S.log.push(e);
  const w = wp && wpById(wp); if (w && $('mVis').checked && !w.visited) { w.visited = true; w.visitedAt = ts; }
  const ok = await saveNow();
  $('mSave').disabled = false;
  if (!ok) { $('mSt').textContent = 'Não consegui salvar. Libere espaço e tente de novo.'; return; }
  M.pend.forEach(p => URL.revokeObjectURL(p.url)); M = null; $('mdlg').close();
  renderAll();
  if (full) toast('Registro salvo, mas ' + lost + ' foto(s) ficaram de fora: falta espaço no celular. Faça um backup e libere espaço.', true);
  else if (lost) toast(lost > 1 ? lost + ' fotos não puderam ser salvas; o texto foi salvo.' : 'Uma foto não pôde ser salva; o texto foi salvo.', true);
  else toast(isNew ? 'Momento salvo' + (w && w.visited ? ' · ' + w.name + ' visitado' : '') + '.' : 'Registro atualizado.');
  // complementos quando houver internet
  if (navigator.onLine && e.lat != null) {
    if (isNew && e.temp == null) wxHere(e.lat, e.lon).then(c => { if (!c) return; e.temp = Math.round(c.temperature_2m); e.wx = WMO[c.weather_code] || ''; save(); renderLogs(); }).catch(() => {});
    if (!e.wp && !e.place) revGeo([e.lat, e.lon]).then(n => { if (n) { e.place = n; save(); renderLogs(); } });
  }
});

/* ================= visualizador de fotos ================= */
function openViewer(list, start) {
  $('vs').innerHTML = list.map(x => `<figure><img data-ph="${esc(x.id)}" data-full="1" alt="${esc(x.cap)}"><figcaption><b>${esc(x.cap)}</b>${esc(x.sub)}</figcaption></figure>`).join('');
  $('viewer').showModal(); hydrate($('vs'));
  requestAnimationFrame(() => { const f = $('vs').children[start]; if (f) $('vs').scrollLeft = f.offsetLeft; });
}
function viewEntryPhotos(eid, k) {
  const ctx = route.cur === 'aventura' ? [...S.log].sort((a, b) => a.ts - b.ts) : [S.log.find(x => x.id === eid)];
  const list = []; let start = 0;
  ctx.forEach(e => e && e.photos.forEach((p, j) => { if (e.id === eid && j === k) start = list.length; list.push({id:p, cap:e.tit || entryPlace(e) || 'Registro', sub:' ' + fmtDT(e.ts) + (e.tit && entryPlace(e) ? ' · ' + entryPlace(e) : '')}); }));
  openViewer(list, start);
}
const vstep = d => { const v = $('vs'); v.scrollBy({left:d * v.clientWidth, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); };
$('vPrev').onclick = () => vstep(-1); $('vNext').onclick = () => vstep(1); $('vClose').onclick = () => $('viewer').close();
$('viewer').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') vstep(-1); if (e.key === 'ArrowRight') vstep(1); });
$('viewer').addEventListener('close', () => { $('vs').innerHTML = ''; });

/* ================= backup ================= */
let pendingImport = null;
const fname = ext => 'rota-sul-backup-' + local() + '.' + ext;
function offerFile(blob, name) {
  const a = $('dlLink'); if (a.href && a.href.startsWith('blob:')) URL.revokeObjectURL(a.href);
  a.href = URL.createObjectURL(blob); a.download = name; a.hidden = false; a.textContent = 'Baixar ' + name;
  try { a.click(); } catch (e) {}
}
async function shareOrSave(blob, name) {
  const file = new File([blob], name, {type:blob.type});
  if (navigator.canShare && navigator.canShare({files:[file]})) { try { await navigator.share({files:[file], title:'Backup Rota Sul'}); $('stBk').textContent = 'Backup compartilhado. Se não salvou, use o botão de baixar.'; offerFile(blob, name); return; } catch (e) { if (e.name === 'AbortError') { offerFile(blob, name); return; } } }
  offerFile(blob, name); $('stBk').textContent = 'Backup pronto. Guarde o arquivo num lugar seguro (Drive, computador).';
}
$('expJson').onclick = async () => { await saveNow(); shareOrSave(new Blob([JSON.stringify({app:'rota-sul', v:4, at:Date.now(), state:S}, null, 1)], {type:'application/json'}), fname('json')); };
$('expZip').onclick = async () => {
  if (!window.JSZip) { toast('O gerador de backup precisa de internet na primeira vez. Conecte e tente de novo.', true); return; }
  $('stBk').textContent = 'Montando backup…'; await saveNow();
  try {
    const zip = new JSZip(); const photos = idbOK ? await DB.allPhotos() : []; const meta = [];
    zip.file('rota-sul.json', JSON.stringify({app:'rota-sul', v:4, at:Date.now(), state:S}));
    photos.forEach(p => { zip.file('fotos/' + p.id + '.jpg', p.blob); if (p.thumb) zip.file('fotos/' + p.id + '_mini.jpg', p.thumb); const {blob, thumb, ...m} = p; meta.push(m); });
    zip.file('fotos.json', JSON.stringify(meta));
    const blob = await zip.generateAsync({type:'blob', compression:'STORE', mimeType:'application/zip'});
    $('stBk').textContent = 'Backup com ' + photos.length + ' fotos e ' + S.log.length + ' registros (' + (blob.size / 1048576).toFixed(1).replace('.', ',') + ' MB).';
    await shareOrSave(blob, fname('zip'));
  } catch (e) { $('stBk').textContent = 'Não consegui montar o backup: ' + (e.message || e); }
};
$('imp').addEventListener('change', async ev => {
  const f = ev.target.files[0]; ev.target.value = ''; if (!f) return;
  $('stBk').textContent = 'Lendo backup…';
  try {
    let state, photos = [];
    if (/\.zip$/i.test(f.name) || f.type.includes('zip')) {
      if (!window.JSZip) throw new Error('o leitor de backup precisa de internet na primeira vez');
      const zip = await JSZip.loadAsync(f); const j = zip.file('rota-sul.json'); if (!j) throw new Error('arquivo sem rota-sul.json');
      const d = JSON.parse(await j.async('string')); state = d.state || d;
      const mj = zip.file('fotos.json'); const meta = mj ? JSON.parse(await mj.async('string')) : [];
      photos = meta.map(m => ({m, big:zip.file('fotos/' + m.id + '.jpg'), mini:zip.file('fotos/' + m.id + '_mini.jpg')})).filter(x => x.big);
    } else { const d = JSON.parse(await f.text()); state = d.state || d; }
    if (!state || !Array.isArray(state.stops)) throw new Error('não parece um backup do Rota Sul');
    pendingImport = {state, photos};
    $('stBk').innerHTML = `Backup com ${state.stops.length} dias, ${(state.log || []).length} registros e ${photos.length} fotos. <button class="btn r" id="impOk" type="button" style="margin-top:8px">Restaurar (substitui os dados atuais)</button>`;
    $('impOk').onclick = doImport;
  } catch (e) { $('stBk').textContent = 'Não consegui ler o backup: ' + (e.message || e); }
});
async function doImport() {
  const p = pendingImport; if (!p) return; pendingImport = null; stopTrack();
  $('stBk').textContent = 'Restaurando…';
  try {
    if (idbOK && p.photos.length) {
      await DB.clearPhotos(); URLS.forEach(u => URL.revokeObjectURL(u)); URLS.clear();
      let n = 0; for (const x of p.photos) { const big = await x.big.async('blob'), mini = x.mini ? await x.mini.async('blob') : null;
        try { await DB.putPhoto({...x.m, blob:new Blob([big], {type:'image/jpeg'}), thumb:mini ? new Blob([mini], {type:'image/jpeg'}) : null}); n++; }
        catch (e) { if (isQuota(e)) { toast('Faltou espaço: ' + n + ' de ' + p.photos.length + ' fotos restauradas.', true); break; } } }
    }
    S = migrate(p.state); await saveNow(); renderCfg(); renderAll(); fitAll(); renderStorage();
    $('stBk').textContent = 'Backup restaurado.';
  } catch (e) { $('stBk').textContent = 'Falha ao restaurar: ' + (e.message || e); }
}

/* ================= eventos ================= */
$('days').addEventListener('click', e => {
  const t = e.target.closest('[data-open],[data-done],[data-edit],[data-wadd],[data-wedit],[data-wup],[data-wdown],[data-wvis],[data-onmap]'); if (!t) return; const d = t.dataset;
  if (d.open) { openId = openId === d.open ? null : d.open; renderDays(); return; }
  if (d.done) { const s = S.stops[+d.done]; s.done = !s.done; save(); renderAll(); return; }
  if (d.edit) { openDay(+d.edit); return; }
  if (d.wadd) { openWp(null, {stop:d.wadd}); return; }
  if (d.wedit) { openWp(d.wedit); return; }
  if (d.onmap) { const s = stopById(d.onmap); const pts = [prevLL(stopIdx(s.id)), ...wpsOf(s.id).map(w => w.ll), s.ll].filter(Boolean); go('mapa'); setTimeout(() => { if (initMap() && pts.length) map.fitBounds(pts, {padding:[40, 40], maxZoom:13}); }, 80); return; }
  const id = d.wup || d.wdown || d.wvis; const w = wpById(id); if (!w) return;
  if (d.wvis) { w.visited = !w.visited; w.visitedAt = w.visited ? Date.now() : null; }
  else { const list = wpsOf(w.stop), k = list.indexOf(w), j = k + (d.wup ? -1 : 1); if (j < 0 || j >= list.length) return; [list[k].ord, list[j].ord] = [list[j].ord, list[k].ord]; }
  save(); renderAll();
});
$('logs').addEventListener('click', onEntryClick); $('album').addEventListener('click', onEntryClick);
function onEntryClick(e) {
  const v = e.target.closest('[data-view]'); if (v) { viewEntryPhotos(v.dataset.view, +v.dataset.k); return; }
  const ed = e.target.closest('[data-eedit]'); if (ed) { openMoment({edit:ed.dataset.eedit}); return; }
  const om = e.target.closest('[data-eonmap]'); if (om) { const en = S.log.find(x => x.id === om.dataset.eonmap); const ll = en && entryLL(en); if (ll) focusMap(ll); }
}
document.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('[data-am]'); if (b) { amode = b.dataset.am; renderAlbum(); } });
$('momentBtn').onclick = () => openMoment(); $('momentBtn2').onclick = () => openMoment(); $('fullEntry').onclick = () => openMoment({full:true});
$('addDay').onclick = () => openDay(-1);
$('wxBtn').onclick = () => loadWx(true);
$('qBtn').onclick = () => { const q = $('q'); q.classList.toggle('on'); if (q.classList.contains('on')) q.focus(); else { q.value = ''; renderDays(); } };
$('q').addEventListener('input', renderDays); $('flt').addEventListener('change', renderDays);
$('startBtn').onclick = () => watch ? stopTrack() : startTrack();
$('hereBtn').onclick = async () => { const t = $('hereTxt'); t.textContent = 'Buscando…';
  try { const p = await getPos(); const c = await wxHere(p.coords.latitude, p.coords.longitude); t.innerHTML = `<b>${Math.round(c.temperature_2m)}°</b>${esc(WMO[c.weather_code] || '')} · sensação ${Math.round(c.apparent_temperature)}° · vento ${Math.round(c.wind_speed_10m)} km/h`; }
  catch (e) { t.textContent = e && e.code === 1 ? 'Libere a localização nas configurações.' : 'Sem clima agora. Confira a internet.'; } };
$('fitBtn').onclick = () => fitAll();
$('bigBtn').onclick = () => { const m = $('mapbox'); m.classList.toggle('big'); $('bigBtn').textContent = m.classList.contains('big') ? 'Fechar' : 'Ampliar'; if (map) setTimeout(() => map.invalidateSize(), 60); };
$('pickCancel').onclick = () => { const back = pickBack; endPick(); go(back || 'roteiro'); if (M) $('mdlg').showModal(); else if (W) $('wdlg').showModal(); };
$('copyBtn').onclick = async () => { const txt = (S.cfg.name || 'Roteiro') + '\n\n' + S.stops.map((s, i) => `Dia ${i + 1} (${WD[pd(s.date).getDay()]} ${fmtD(s.date)}): ${s.from}${s.to ? ' → ' + s.to : ''}${s.sai ? ' | ' + s.sai + '–' + (s.che || '') : ''}${s.km ? ' | ' + s.km + ' km' : ''}${wpsOf(s.id).length ? '\nPontos: ' + wpsOf(s.id).map(w => w.name).join(' → ') : ''}${s.notes ? '\n' + s.notes : ''}\n${gmaps(s)}`).join('\n\n');
  try { await navigator.clipboard.writeText(txt); $('copySt').textContent = 'Roteiro copiado. Cole no WhatsApp.'; } catch (e) { $('copySt').textContent = 'Não deu para copiar neste aparelho.'; } };
$('eCat').innerHTML = EXCATS.map(c => `<option>${c}</option>`).join('');
$('eCur').innerHTML = CUR.map(c => `<option>${c}</option>`).join('');
$('fExp').addEventListener('submit', e => { e.preventDefault(); const v = parseFloat($('eVal').value); if (!(v > 0)) return; S.exps.push({id:uid(), ts:Date.now(), day:$('eDay').value, cat:$('eCat').value, val:v, cur:$('eCur').value, desc:$('eDesc').value.trim()}); save(); $('eVal').value = $('eDesc').value = ''; $('stExp').textContent = 'Lançado.'; renderExps(); });
$('exps').addEventListener('click', e => { const id = e.target.dataset.de; if (!id) return; S.exps = S.exps.filter(x => x.id !== id); save(); renderExps(); });
$('saveCfg').onclick = async () => { const c = S.cfg; const home = $('cHome').value.trim(); c.name = $('cName').value.trim(); c.cons = +$('cCons').value || 30; c.price = +$('cPrice').value || 0; c.range = +$('cRange').value || 350; c.budget = +$('cBudget').value || ''; ['PYG', 'ARS', 'USD'].forEach(k => c.rates[k] = +$('r' + k).value || '');
  if (home && home !== c.home) { c.home = home; const r = await geoSearch(home).catch(() => []); if (r[0]) c.homeLL = r[0].ll; }
  save(); $('stCfg').textContent = 'Salvo.'; renderAll(); };
$('cks').addEventListener('change', e => { const i = e.target.dataset.ck; if (i == null) return; S.cks[i] = e.target.checked; save(); });
$('persistBtn').onclick = async () => { let ok = false; try { ok = await navigator.storage?.persist(); } catch (e) {} toast(ok ? 'Dados protegidos neste aparelho.' : 'O navegador não liberou a proteção agora. Instalar o app na tela inicial costuma resolver.', !ok); renderStorage(); };
$('clrTrack').onclick = () => { const b = $('clrTrack'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Toque de novo para apagar o trajeto'; return; } stopTrack(); S.track = []; save(); renderAll(); b.dataset.sure = ''; b.textContent = 'Apagar trajeto gravado'; $('stBk').textContent = 'Trajeto apagado.'; };
$('reset').onclick = async () => { const b = $('reset'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Toque de novo: apaga roteiro, pontos, diário, fotos e gastos'; return; }
  stopTrack(); try { await DB.clearPhotos(); } catch (e) {} URLS.forEach(u => URL.revokeObjectURL(u)); URLS.clear(); S = DEF(); await saveNow(); b.dataset.sure = ''; b.textContent = 'Voltar ao roteiro original'; renderCfg(); renderAll(); fitAll(); renderStorage(); $('stBk').textContent = 'Roteiro original restaurado.'; };

/* editor de dia */
let edit = -1;
function openDay(i) {
  edit = i; const s = i >= 0 ? S.stops[i] : null, last = S.stops[S.stops.length - 1];
  $('dTitle').textContent = s ? 'Editar dia ' + (i + 1) : 'Novo dia';
  $('dDate').value = s ? s.date : (last && last.date ? addDays(last.date, 1) : local()); $('dKm').value = s ? s.km : '';
  $('dFrom').value = s ? s.from : (last ? (last.to || last.from) : S.cfg.home); $('dTo').value = s ? s.to : '';
  $('dSai').value = s ? (s.sai || '') : '07:30'; $('dChe').value = s ? (s.che || '') : ''; $('dNotes').value = s ? s.notes || '' : '';
  $('dHosp').value = s ? (s.hosp ?? '') : ''; $('dPed').value = s ? (s.ped ?? '') : ''; $('dAli').value = s ? (s.ali ?? '') : 150;
  ['dUp', 'dDown', 'dDel'].forEach(b => $(b).hidden = !s); $('dSt').textContent = ''; $('dDel').dataset.sure = ''; $('dDel').textContent = 'Apagar dia';
  $('dlg').showModal();
}
function move(d) { const j = edit + d; if (edit < 0 || j < 0 || j >= S.stops.length) return; const a = S.stops; [a[edit], a[j]] = [a[j], a[edit]]; edit = j; save(); renderAll(); $('dTitle').textContent = 'Editar dia ' + (edit + 1); }
$('dCancel').onclick = () => $('dlg').close();
$('dUp').onclick = () => move(-1); $('dDown').onclick = () => move(1);
$('dDel').onclick = () => { if (edit < 0) return; const b = $('dDel'); const s = S.stops[edit]; const n = wpsOf(s.id).length;
  if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = n ? 'Toque de novo: apaga o dia e ' + n + ' ponto(s)' : 'Toque de novo para apagar'; return; }
  S.wps = S.wps.filter(w => w.stop !== s.id); S.log.forEach(e => { if (e.stop === s.id) e.stop = null; }); S.stops.splice(edit, 1); save(); $('dlg').close(); renderAll(); };
$('fDay').addEventListener('submit', async e => { e.preventDefault();
  const v = {date:$('dDate').value, km:+$('dKm').value || 0, from:$('dFrom').value.trim(), to:$('dTo').value.trim(), sai:$('dSai').value, che:$('dChe').value, notes:$('dNotes').value.trim(), hosp:+$('dHosp').value || 0, ped:+$('dPed').value || 0, ali:+$('dAli').value || 0};
  if (!v.from) { $('dSt').textContent = 'Preencha "Saindo de".'; return; }
  let s = edit >= 0 ? S.stops[edit] : null; const place = v.to || v.from, changed = !s || (s.to || s.from) !== place;
  if (s) Object.assign(s, v); else { s = {id:uid(), done:false, ll:null, ...v}; S.stops.push(s); }
  save(); $('dlg').close(); openId = s.id; renderAll();
  if (changed) { const r = await geoSearch(place).catch(() => []); if (r[0]) { s.ll = r[0].ll; save(); drawMap(); loadWx(true); } }
});

/* ================= navegação ================= */
const VIEWS = ['roteiro', 'mapa', 'diario', 'aventura', 'gastos', 'ajustes'];
function go(v) { if (location.hash !== '#' + v) location.hash = v; else route(); }
function route() {
  const v = (location.hash || '#roteiro').slice(1), ok = VIEWS.includes(v) ? v : 'roteiro';
  if (pickCb && ok !== 'mapa') endPick();
  route.cur = ok;
  document.querySelectorAll('section[data-v]').forEach(s => s.classList.toggle('on', s.dataset.v === ok));
  document.querySelectorAll('nav.tabs a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + ok));
  $('top').hidden = ok !== 'roteiro';
  if (ok === 'mapa') { initMap(); if (map) setTimeout(() => map.invalidateSize(), 60); }
  if (ok === 'aventura') renderAlbum();
  if (ok === 'ajustes') renderStorage();
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

/* rede */
const NET_ON = '<svg viewBox="0 0 24 24"><path d="M17.5 19H8a5 5 0 1 1 1-9.9A6 6 0 0 1 20.6 11 4 4 0 0 1 17.5 19z"/></svg>', NET_OFF = '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M9 5.3A6 6 0 0 1 20.6 11a4 4 0 0 1 .9 6.6M17 19H8a5 5 0 0 1-2-9.6"/></svg>';
const net = () => { const on = navigator.onLine; $('net').innerHTML = on ? NET_ON : NET_OFF; $('net').setAttribute('aria-label', on ? 'Conectado' : 'Sem internet: usando dados salvos'); $('net').title = $('net').getAttribute('aria-label'); };
addEventListener('online', () => { net(); loadWx(true); }); addEventListener('offline', net);

/* instalação */
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; const b = $('install'); b.style.display = 'block'; b.innerHTML = 'Instale o app para usar como aplicativo, até sem sinal. <button class="btn" id="instBtn" style="margin-left:6px">Instalar</button>'; $('instBtn').onclick = async () => { deferred.prompt(); await deferred.userChoice; b.style.display = 'none'; }; });
if (!standalone && /iphone|ipad/i.test(navigator.userAgent)) { const b = $('install'); b.style.display = 'block'; b.textContent = 'No iPhone: toque em Compartilhar (□↑) no Safari e depois em "Adicionar à Tela de Início".'; }
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

/* ================= início ================= */
(async () => {
  S = await loadState();
  await saveNow();
  if (!idbOK) toast('Este navegador não permite o banco de fotos. Roteiro e diário funcionam, mas sem fotos.', true);
  try { if (navigator.storage?.persisted && !(await navigator.storage.persisted())) navigator.storage.persist?.(); } catch (e) {}
  const cd = curDay(); if (cd && cd.date === local()) openId = cd.id;
  net(); renderCfg(); renderAll(); route(); trackStatus(); loadWx(false);
  window.__rota = {get S() { return S; }, saveNow, DB};
})();
}
