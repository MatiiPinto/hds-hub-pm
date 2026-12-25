// Búsqueda por prestación, compartida por 1.QuirurBox.html y 2.EquiBox.html · 24-12-2026
// Dato: SHARED_DATA/cruce_prestaciones.js (_DEV/genera_cruce_prestaciones.py). PROPUESTA por validar con cada servicio clínico.
// Si el dato no está, PREST.on es falso y las plataformas funcionan igual que sin este archivo.
window.PREST = (() => {
  const G = (window.CRUCE_PRESTACIONES || {}).grupos || [], $ = s => document.querySelector(s);
  const pal = s => ' ' + String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ');
  // Lo escrito: sin plural, y las palabras de hasta 4 letras deben ir completas («cama» no trae «cámara»)
  const pt = t => { const w = pal(t).trimEnd(); return w.length < 6 ? w + ' ' : w.replace(/s$/, ''); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const EST = { externa: 'Hoy se deriva', sin: 'Sin código en la cartera' }, AVISO = 'Cruce propuesto con la cartera RE-3535, por validar con cada servicio.';
  const idx = { eq: {}, cx: {} }, id = {};
  G.forEach(g => { id[g.id] = g; g.corto = pal([g.n, g.al, ...g.p.map(p => p[0])].join(' ')) + ' '; g.glosa = g.corto + pal([g.a, ...g.p.map(p => p[1])].join(' ')) + ' ';
    ['eq', 'cx'].forEach(k => g[k].forEach(([c, r], i) => (idx[k][c] = idx[k][c] || []).push([g, r, i]))); });
  let C = {}, otro, todas = false;   // C = { mio, nombre(clave), ir(), pinta() } de cada página
  const cuantos = (n, k) => n + ' ' + (k === 'eq' ? (n === 1 ? 'equipo' : 'equipos') : (n === 1 ? 'caja' : 'cajas'));
  const PAG = { eq: ['2.EquiBox.html', 'EquiBox'], cx: ['1.QuirurBox.html', 'QuirurBox'] };
  const enlace = g => g[otro].length ? `<a href="${PAG[otro][0]}?prestacion=${g.id}">${cuantos(g[otro].length, otro)} en ${PAG[otro][1]}</a>` : '';
  const codigos = g => { const c = [...new Set(g.p.map(p => p[0]))].filter(x => x !== 'S/C'); return c.length ? `Código ${c.slice(0, 4).join(', ')}${c.length > 4 ? ` y ${c.length - 4} más` : ''}` : ''; };
  const etq = g => EST[g.est] ? `<span class="p-etq">${EST[g.est]}</span>` : '';
  const P = {
    on: !!G.length, activa: null,
    inicia(c) { C = c; otro = c.mio === 'eq' ? 'cx' : 'eq'; if (!P.on) { document.querySelectorAll('[data-prest]').forEach(e => e.remove()); return; }
      const g = id[new URLSearchParams(location.search).get('prestacion')]; if (g) P.elige(g.id); },
    // Prestaciones que calzan con lo escrito, por inicio de palabra. La glosa y el área solo cuentan si nada calza mejor y son pocas
    busca(T) { T = T.map(t => t.replace(/^(\d\d)-(\d\d)-(\d{3})$/, '$1$2$3')); if (!P.on || !T.some(t => t.length > 2)) return [];
      const con = k => G.filter(g => T.every(t => g[k].includes(pt(t)))), a = con('corto'), en = g => T.every(t => (pal(g.n) + ' ').includes(pt(t))) ? 0 : 1;
      if (a.length) return a.sort((x, y) => en(x) - en(y)); const b = con('glosa'); return b.length < 6 ? b : []; },
    // Mejor prestación de un equipo o caja para lo escrito: [grupo, es principal, orden] o null. datos = texto propio del equipo
    de(clave, T, H, datos) { let m = null; if (!P.on || !T.some(t => t.length > 2)) return m;
      for (const [g, r, i] of idx[C.mio][clave] || []) if (H.includes(g) || T.every(t => g.corto.includes(pt(t)) || datos.includes(t))) { const o = i + (r ? 0 : 100); if (!m || o < m[2]) m = [g, r, o]; }
      return m; },
    rol(clave) { const h = (idx[C.mio][clave] || []).find(x => x[0] === P.activa); return h && [h[0], h[1], h[2] + (h[1] ? 0 : 100)]; },
    elige(k) { P.activa = id[k] || null; C.ir(); C.pinta(); },
    // Línea sobre los resultados: la prestación elegida, o las que calzan con la búsqueda
    linea(H, T) { const el = $('#prestLinea'); if (!el) return; const g = P.activa; P._H = H; P._T = T;
      if (g) { el.innerHTML = `<div class="p-act"><button class="fbtn on" onclick="PREST.elige('')" title="Quitar el filtro">${esc(g.n)} ×</button>${etq(g)}<span>${codigos(g)}</span>${enlace(g)}<small>${AVISO}</small></div>`; return; }
      const v = H.filter(g => g[C.mio].length || g[otro].length); if (!v.length) { el.innerHTML = ''; const z = $('#noResults'); if (z && z.dataset.t) z.textContent = z.dataset.t; return; }
      const n = todas ? v.length : 4, nr = $('#noResults');
      if (nr) { nr.dataset.t = nr.dataset.t || nr.textContent; nr.textContent = v.some(g => g[C.mio].length) ? nr.dataset.t : `Aquí no hay ${C.mio === 'eq' ? 'un equipo específico' : 'una caja específica'}. Abre la prestación de arriba para verla en ${PAG[otro][1]}.`; }
      el.innerHTML = `<div class="p-sug"><span>Prestaciones</span>${v.slice(0, n).map(g => g[C.mio].length ? `<button class="fbtn" onclick="PREST.elige('${g.id}')">${esc(g.n)} <span>${cuantos(g[C.mio].length, C.mio)}</span></button>` : `<a class="fbtn" href="${PAG[otro][0]}?prestacion=${g.id}">${esc(g.n)} <span>${cuantos(g[otro].length, otro)} en ${PAG[otro][1]}</span></a>`).join('')}${v.length > n ? `<button class="fbtn" onclick="PREST.mas()">Ver ${v.length - n} más</button>` : ''}</div>`; },
    mas() { todas = true; P.linea(P._H, P._T); todas = false; },
    porque: h => `<span class="porq">${esc(h[0].n)}${h[1] ? '' : ', complementa'}</span>`,
    // Sección de la ficha
    ficha(clave) { const a = [...(idx[C.mio][clave] || [])].sort((x, y) => y[1] - x[1]); if (!P.on) return '';
      return `<div class="section-title">Prestaciones que permite${a.length ? ` (${a.length})` : ''}</div>` + (a.length ? `<div class="p-ficha">${a.map(([g, r]) => `<details><summary><b>${esc(g.n)}</b><span>${r ? 'Principal' : 'Complementa'}</span>${etq(g)}</summary>
        ${g.p.map(p => `<p><i>${esc(p[0])}</i> ${esc(p[1][0] + p[1].slice(1).toLowerCase())}</p>`).join('')}<div><button class="fbtn" onclick="closeModal();PREST.elige('${g.id}')">Ver sus ${C.mio === 'eq' ? 'equipos' : 'cajas'}</button>${enlace(g)}</div></details>`).join('')}</div><p class="p-nota">${AVISO}</p>`
        : `<p class="p-nota">Sin prestación específica asociada: es de uso general o falta cruzarl${C.mio === 'eq' ? 'o' : 'a'}.</p>`); },
    // Vista «Por prestación»: la cartera cruzada, por área clínica
    vista(el, area = '') { const A = [...new Set(G.map(g => g.a))], L = G.filter(g => g[C.mio].length && (!area || g.a === area));
      el.innerHTML = `<div class="p-vista"><div class="p-cab"><select aria-label="Área clínica" onchange="PREST.vista(this.closest('.p-vista').parentNode,this.value)"><option value="">Todas las áreas clínicas</option>${A.filter(a => G.some(g => g.a === a && g[C.mio].length)).map(a => `<option${a === area ? ' selected' : ''}>${esc(a)}</option>`).join('')}</select><b>${L.length} procedimientos</b><span>${AVISO}</span></div>
        ${[...new Set(L.map(g => g.a))].map(a => `<h2>${esc(a)}</h2><div class="p-tabla">${L.filter(g => g.a === a).map(g => { const v = g[C.mio];
          return `<button onclick="PREST.elige('${g.id}')"><b>${esc(g.n)}</b>${etq(g)}<span>${v.slice(0, 2).map(e => esc(C.nombre(e[0]))).join(', ')}${v.length > 2 ? ` y ${v.length - 2} más` : ''}</span></button>`; }).join('')}</div>`).join('')}</div>`; },
  };
  document.head.insertAdjacentHTML('beforeend', `<style>
#prestLinea:not(:empty){padding:10px var(--lado) 0}
.p-sug,.p-act{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:14px}.p-sug>span{font-weight:700}
a.fbtn{display:inline-flex;align-items:center;gap:5px;text-decoration:none}.fbtn span{color:var(--suave)}.fbtn.on span{color:#c8d2ea}
.p-act small{font-size:13px;color:var(--suave)}.p-act a,.p-ficha a{color:#1b5f86;font-size:14px;font-weight:700}
.p-etq{padding:3px 8px;border-radius:6px;background:#fdf0cf;color:#6b4a00;font-size:13px;font-weight:600;white-space:nowrap}
.p-ficha details{border:1px solid var(--linea);border-radius:8px;margin-bottom:6px;color:var(--azul)}
.p-ficha summary{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;padding:9px 12px;cursor:pointer;font-size:14px}.p-ficha summary b{flex:1;min-width:150px}.p-ficha summary>span:not(.p-etq){font-size:13px;color:var(--suave)}
.p-ficha summary::before{content:'+';width:12px;font-weight:700}.p-ficha [open] summary::before{content:'−'}
.p-ficha p{padding:0 12px 6px 34px;font-size:13px;line-height:1.4}.p-ficha i{font-style:normal;font-weight:700;margin-right:4px}.p-ficha details>div{display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:4px 12px 12px 34px}
.p-ficha .fbtn{height:36px;padding:0 11px;border:1px solid var(--linea);border-radius:7px;background:#fff;color:var(--azul);font-weight:700;cursor:pointer}
#modalPrest .section-title{margin:16px 0 8px;font-size:15px;font-weight:700}
.p-nota{font-size:13px;line-height:1.4;color:var(--suave);margin:8px 0 14px}
.p-vista{grid-column:1/-1;min-width:0}.p-cab{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;font-size:14px}.p-cab span{color:var(--suave)}
.p-cab select{height:36px;max-width:100%;padding:0 6px 0 11px;border:1px solid var(--linea);border-radius:7px;background:#fff;color:var(--azul);font-size:14px;font-weight:600}
.p-vista h2{font:600 18px Clash,system-ui,sans-serif;margin:20px 0 8px}
.p-tabla{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr))}
.p-tabla button{display:flex;flex-wrap:wrap;gap:3px 8px;align-content:flex-start;align-items:center;padding:11px 14px;border:0;border-radius:10px;background:#fff;color:var(--azul);text-align:left;cursor:pointer;min-width:0}
.p-tabla b{font-size:14.5px;line-height:1.25}.p-tabla button>span:last-child{flex-basis:100%;font-size:13px;line-height:1.3;color:var(--suave);overflow-wrap:anywhere}
@media (hover:hover) and (pointer:fine){.p-tabla button:hover{outline:2px solid var(--azul)}}
@media (max-width:760px){.p-sug{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.p-sug>*{flex:0 0 auto}}
</style>`);
  return P;
})();
