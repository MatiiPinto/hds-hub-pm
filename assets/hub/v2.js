// Piezas comunes de las maquetas v2 (barra lateral, vistas, ficha lateral, globo)
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nf = n => Number(n || 0).toLocaleString('es-CL');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const llano = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const suma = (a, f) => a.reduce((t, x) => t + (f(x) || 0), 0);
const TRAZO = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const ICO = {
  buscar: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/>',
  inicio: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  plano: '<path d="M3 4h18v16H3zM3 11h7M10 4v10M10 20v-2M15 11h6M15 11v4"/>',
  semana: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  prest: '<path d="M9 3h6v3H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4"/>',
  docs: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h6"/>',
  sello: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
  idea: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
  enlace: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  mapa: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
  capas: '<path d="M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
  tubos: '<rect x="3" y="4" width="18" height="6" rx="3"/><rect x="3" y="14" width="18" height="6" rx="3"/><path d="M7 7h.01M7 17h.01"/>',
  libro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  brujula: '<circle cx="12" cy="12" r="10"/><path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
  edificio: '<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-6 10 6z"/>',
  caja: '<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
  nodos: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>',
  flujo: '<path d="M4 12h12M12 8l4 4-4 4M20 6v12"/>',
  radio: '<circle cx="12" cy="12" r="2.5"/><path d="M12 3a9 9 0 0 1 7.8 4.5l-3.9 2.25A4.5 4.5 0 0 0 12 7.5zM19.8 16.5A9 9 0 0 1 12 21v-4.5a4.5 4.5 0 0 0 3.9-2.25zM4.2 16.5a9 9 0 0 1 0-9l3.9 2.25a4.5 4.5 0 0 0 0 4.5z"/>',
  arbol: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 7v5M5 16v-4h14v4"/>',
  carpeta: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  pantalla: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  duda: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/>',
  video: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/>',
  barras: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
};
const SUF = window.V2_SUF || 'v2';   // las maquetas v3 se enlazan entre sí
const V2 = {
  // vistas: [[id, icono, texto]…]; aqui: 1|2|3
  marco({ aqui, vistas, alBuscar, inicio = '0.HUB_v2.html', extra = '', nota = 'Maqueta visual con datos reales. La plataforma actual no cambia.', links }) {
    const P = links || [['1.QuirurBox_v2.html', 'Qr', 'QuirurBox · instrumental'], ['2.EquiBox_v2.html', 'Eq', 'EquiBox · equipamiento'], ['3.QuiroBox_v2.html', 'Qx', 'QuiroBox · pabellones']];
    document.body.insertAdjacentHTML('afterbegin', `<nav class="rail" aria-label="Navegación"><a class="logo" href="${inicio}" title="Volver al HUB">H<span>D</span>S</a>
      ${vistas.map(([id, ic, t], i) => `<button data-v="${id}" class="${i ? '' : 'on'}" aria-label="${t}"><svg ${TRAZO}>${ICO[ic]}</svg><span class="tip">${t}</span></button>`).join('')}
      <div class="esp"></div>${P.map(([h, s, t], i) => `<a href="${h}" class="${i + 1 === aqui ? 'aqui' : ''}" aria-label="${t}">${s}<span class="tip">${t}</span></a>`).join('')}${extra}</nav>`);
    document.body.insertAdjacentHTML('beforeend', `<div class="velo"></div><aside class="ficha" role="dialog" aria-label="Ficha"><button class="cerrar" aria-label="Cerrar ficha">✕</button><div class="rollo" style="padding:0"></div></aside><div class="globo"></div>`);
    $('main').insertAdjacentHTML('beforeend', `<p class="nota" style="margin-top:22px">${nota}</p>`);
    $$('.rail button[data-v]').forEach(b => b.onclick = () => V2.ir(b.dataset.v));
    $('.velo').onclick = $('.ficha .cerrar').onclick = V2.cierra;
    addEventListener('keydown', e => e.key === 'Escape' && V2.cierra());
    const q = $('.buscar input'); if (q && alBuscar) q.oninput = () => alBuscar(q.value);
    // Globo: cualquier elemento con data-g
    const g = $('.globo');
    document.addEventListener('pointermove', e => { const el = e.target.closest?.('[data-g]'); if (!el) return g.classList.remove('on');
      g.textContent = el.dataset.g; g.classList.add('on');
      g.style.left = Math.min(e.clientX + 14, innerWidth - g.offsetWidth - 10) + 'px'; g.style.top = Math.min(e.clientY + 16, innerHeight - g.offsetHeight - 10) + 'px'; });
    V2.anima();
  },
  ir(id) { $$('.rail button[data-v]').forEach(x => x.classList.toggle('on', x.dataset.v === id)); $$('.vista').forEach(v => v.classList.toggle('on', v.id === 'v-' + id)); scrollTo(0, 0); V2.anima(); },
  anima() { $$('.vista.on .barra i').forEach(i => { i.style.width = 0; setTimeout(() => i.style.width = i.dataset.w + '%', 60); }); },
  ficha(html) { $('.ficha .rollo').innerHTML = html; $('.ficha .rollo').scrollTop = 0; $('.ficha').classList.add('on'); $('.velo').classList.add('on'); $('.ficha .cerrar').focus(); },
  cierra() { $('.ficha').classList.remove('on'); $('.velo').classList.remove('on'); },
  // Lista con barra: [[texto, valor, dato]…]
  filas(a, attr, color) { const m = Math.max(...a.map(x => x[1])); return a.map(([t, v, d]) => { const e = attr ? 'button' : 'div';
    return `<${e} class="fil" ${attr ? `${attr}="${esc(d ?? t)}"` : ''}><span>${esc(t)}</span><b>${nf(v)}</b><span class="riel"><i style="width:${v / m * 100}%${color ? ';background:' + color : ''}"></i></span></${e}>`; }).join(''); },
};

// ── Cruce con la cartera de prestaciones (SHARED_DATA/cruce_prestaciones.js, propuesta por validar) ──
const CRUCE = (() => { const G = window.CRUCE_PRESTACIONES?.grupos || [], eq = {}, cx = {}, id = {};
  G.forEach(g => { id[g.id] = g; g.corto = llano(g.n + ' ' + g.al + ' ' + g.p.map(p => p[0]).join(' ')); g.txt = g.corto + ' ' + llano(g.a + ' ' + g.p.map(p => p[1]).join(' '));
    g.eq.forEach(([c, r], k) => (eq[c] = eq[c] || []).push([g, r, k])); g.cx.forEach(([c, r], k) => (cx[c] = cx[c] || []).push([g, r, k])); });
  [eq, cx].forEach(o => Object.values(o).forEach(a => a.sort((x, y) => y[1] - x[1])));
  return { G, eq, cx, id, est: { externa: 'Hoy se deriva', sin: 'Sin código en la cartera' } }; })();

// ── Buscador: todas las palabras deben calzar, sin importar tildes, orden ni mayúsculas ──
// hondo puede ser un texto o una lista (piezas): en la lista, las palabras deben estar en la misma pieza
// Orden del resultado: 0 nombre o código · 1 marca, servicio y otros datos · 2 prestación · 3 texto profundo (ficha técnica o piezas)
V2.buscador = ({ items, nombre, base, hondo, cruce }) => {
  let I; const V = new Set();
  const arma = () => { I = items.map(x => ({ x, n: llano(nombre(x)), b: llano(nombre(x) + ' ' + base(x)), h: hondo(x) || '', g: cruce(x) || [] })); };
  arma(); I.forEach(i => i.n.split(/[^a-z0-9]+/).forEach(w => w.length > 4 && V.add(w))); CRUCE.G.forEach(g => llano(g.n + ' ' + g.al).split(/[^a-z0-9]+/).forEach(w => w.length > 4 && V.add(w)));
  const dist = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
  const parte = q => llano(q).replace(/\b(\d\d)-(\d\d)-(\d{3})\b/g, '$1$2$3').split(/\s+/).filter(Boolean);
  const busca = T => { const todas = s => T.every(t => s.includes(t)), r = [];
    for (const i of I) { let v = null;
      if (todas(i.n)) v = { niv: 0, ord: i.n.startsWith(T[0]) ? 0 : 1 };
      else if (todas(i.b)) v = { niv: 1, ord: 0 };
      else { let m = 900, h = null; for (const [g, rol, pos] of i.g) { const o = pos + 100 * ((T.every(t => g.corto.includes(t) || i.b.includes(t)) ? 0 : T.every(t => g.txt.includes(t) || i.b.includes(t)) ? 2 : 9) + (rol ? 0 : 1)); if (o < 900 && o < m) { m = o; h = [g, rol]; } }
        if (h) v = { niv: 2, ord: m, g: h[0], rol: h[1] }; else if ([].concat(i.h).some(h => T.every(t => h.includes(t) || i.b.includes(t)))) v = { niv: 3, ord: 0 }; }
      if (v) r.push({ x: i.x, ...v }); }
    return r.map((v, k) => [v, k]).sort((a, z) => a[0].niv - z[0].niv || a[0].ord - z[0].ord || a[1] - z[1]).map(a => a[0]); };
  const prest = T => CRUCE.G.map(g => [g, T.every(t => llano(g.n).includes(t)) ? 0 : T.every(t => g.corto.includes(t)) ? 1 : T.every(t => g.txt.includes(t)) ? 2 : 9]).filter(a => a[1] < 9).sort((a, z) => a[1] - z[1]);
  // La glosa o el área solo cuentan si nada calza mejor: «pabellón» no debe llenar la pantalla de prestaciones
  const visibles = (T, r) => { const a = prest(T), cerca = a.filter(x => x[1] < 2); return (cerca.length || r.some(v => !v.niv) ? cerca : a.length < 6 ? a : []).map(x => x[0]); };
  return Object.assign(q => { let T = parte(q), r = busca(T), p = visibles(T, r), otra = '';
    if (!r.length && !p.length) { // tolera un error de tipeo
      const T2 = T.map(t => { if (t.length < 5 || I.some(i => (i.b + i.h).includes(t)) || CRUCE.G.some(g => g.txt.includes(t))) return t;
        const c = [...V].map(w => [w, dist(t, w)]).sort((a, z) => a[1] - z[1])[0]; return c && c[1] <= (t.length > 8 ? 2 : 1) ? c[0] : t; });
      if (T2.join() !== T.join()) { r = busca(T2); p = visibles(T2, r); if (r.length || p.length) otra = T2.join(' '); } }
    return { r, p, otra }; }, { rearma: arma }); };

// Tarjetas de prestación sobre la grilla. mio: 'eq' o 'cx' (lo que muestra esta plataforma); abre(clave) y nombre(clave) son de la página
V2.prestas = (gs, q, { mio, nombre }) => gs.map(g => { const otro = mio === 'eq' ? 'cx' : 'eq', n = g[otro].length, m = g[mio].length;
  return `<div class="presta"><button data-p="${g.id}"><b>${esc(g.n)}</b>${CRUCE.est[g.est] ? `<span class="etq av">${CRUCE.est[g.est]}</span>` : ''}</button>
    <small>${g.p.length ? g.p.slice(0, 3).map(p => esc(p[0])).join(' · ') + (g.p.length > 3 ? ` y ${g.p.length - 3} más` : '') : 'No encontré su código en la RE-3535'}</small>
    <small>${m ? g[mio].filter(e => e[1]).concat(g[mio].filter(e => !e[1])).slice(0, 2).map(e => esc(nombre(e[0]))).join(', ') + (m > 2 ? ` y ${m - 2} más` : '') : mio === 'eq' ? 'Sin equipo específico' : 'Sin caja específica'}</small>
    ${n ? `<a class="enlace" href="${mio === 'eq' ? `1.QuirurBox_${SUF}.html` : `2.EquiBox_${SUF}.html`}?p=${g.id}">${mio === 'eq' ? (n === 1 ? 'Ver su caja' : `Ver sus ${n} cajas`) : (n === 1 ? 'Ver su equipo' : `Ver sus ${n} equipos`)}</a>` : ''}</div>`; }).join('');
// Sección de la ficha
V2.fichaPresta = (lista, mio) => `<h4>Prestaciones que permite</h4>` + (lista?.length ? lista.map(([g, rol]) => { const otro = mio === 'eq' ? 'cx' : 'eq', n = g[otro].length;
  return `<div class="pf"><button data-p="${g.id}"><b>${esc(g.n)}</b></button> <span class="etq${rol ? ' pr' : ''}">${rol ? 'Principal' : 'Complementa'}</span>${CRUCE.est[g.est] ? ` <span class="etq av">${CRUCE.est[g.est]}</span>` : ''}
    ${g.p.slice(0, 4).map(p => `<small><i>${esc(p[0])}</i> ${esc(p[1][0] + p[1].slice(1).toLowerCase())}</small>`).join('')}${g.p.length > 4 ? `<small>y ${g.p.length - 4} prestaciones más</small>` : ''}${g.nota ? `<small class="nt">${esc(g.nota)}</small>` : ''}
    ${n ? `<a class="enlace" href="${mio === 'eq' ? `1.QuirurBox_${SUF}.html` : `2.EquiBox_${SUF}.html`}?p=${g.id}">${mio === 'eq' ? (n === 1 ? 'Su caja en QuirurBox' : `Sus ${n} cajas en QuirurBox`) : (n === 1 ? 'Su equipo en EquiBox' : `Sus ${n} equipos en EquiBox`)}</a>` : ''}</div>`; }).join('') + '<p class="nota">Cruce propuesto con la RE-3535, por validar con el servicio.</p>'
  : `<p class="nota" style="margin:0">Sin prestación específica asociada. ${mio === 'eq' ? 'Es de uso transversal o falta cruzarlo.' : 'Es de uso general o falta cruzarla.'}</p>`);
// Vista «Prestaciones»: toda la cartera cruzada, por área
V2.vistaPrestas = (el, { mio, nombre }) => { const A = [...new Set(CRUCE.G.map(g => g.a))]; let area = '';
  const lista = (g, k) => g[k].length ? g[k].slice(0, 3).map(e => esc(k === mio ? nombre(e[0]) : '')).filter(Boolean).join(', ') + (k === mio && g[k].length > 3 ? ` y ${g[k].length - 3} más` : '') : '';
  const pinta = () => { const G = CRUCE.G.filter(g => (!area || g.a === area) && (area || g[mio].length));
    el.innerHTML = `<div class="filtros"><select aria-label="Área clínica"><option value="">Todas las áreas</option>${A.map(a => `<option ${a === area ? 'selected' : ''}>${a}</option>`).join('')}</select><span class="cta2" style="margin-left:auto">${G.length} procedimientos</span></div>
      <div class="card tabla"><table><thead><tr><th>Procedimiento</th><th>Códigos</th><th>${mio === 'eq' ? 'Equipos' : 'Cajas'}</th></tr></thead><tbody>${G.map(g => `<tr data-p="${g.id}" tabindex="0"><td><b>${esc(g.n)}</b><small>${esc(g.a)}</small></td><td>${g.p.length ? g.p.slice(0, 3).map(p => esc(p[0])).join(' · ') + (g.p.length > 3 ? ` +${g.p.length - 3}` : '') : ''} ${CRUCE.est[g.est] ? `<span class="etq av">${CRUCE.est[g.est]}</span>` : ''}</td><td>${lista(g, mio) || '<span style="color:var(--suave)">Ninguno específico</span>'}</td></tr>`).join('')}</tbody></table></div>`;
    $('select', el).onchange = e => { area = e.target.value; pinta(); }; };
  pinta(); };
// Atajos: «/» enfoca el buscador, Enter abre el primer resultado, Esc limpia. En computador parte con el cursor puesto.
V2.atajos = (limpia) => { const q = $('.buscar input'); if (matchMedia('(hover:hover)').matches) q.focus();
  addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); q.select(); } });
  q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('.vista.on .comp-grid [data-id]')?.click(); } else if (e.key === 'Escape' && !$('.ficha.on')) limpia(); });
  $('.buscar .limpia').onclick = () => { limpia(); q.focus(); }; };
