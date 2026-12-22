// Piezas comunes de los dos HUB v2 (🟡 Puesta en Marcha y 🔵 público). Usa v2.js.
// RAIZ: carpeta de las plataformas vigentes. En la maqueta apunta a WEB_DEPLOY; publicada en el HUB es ''.
const HUB = {
  // Palabras que la gente escribe y no ayudan a encontrar nada
  VACIAS: new Set('dr dra doctor doctora sr sra eu ficha fichas pauta pautas documento documentos jefe jefa jefes jefatura jefaturas servicio servicios unidad unidades de del la las el los en con que para cuya cuyo es y a al por tecnica clinica as'.split(' ')),
  palabras: s => llano(s).split(/[^a-z0-9]+/).filter(Boolean),
  utiles: q => HUB.palabras(q).filter(t => !HUB.VACIAS.has(t)),
  dist(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; },
  // Corrige un error de tipeo contra el vocabulario; deja igual lo que ya calza con algo
  corrige(T, voc) { return T.map(t => { if (t.length < 4 || /\d/.test(t) || voc.some(w => w.startsWith(t))) return t;
    const c = voc.filter(w => w.length > 3 && w[0] === t[0]).map(w => [w, HUB.dist(t, w)]).sort((a, z) => a[1] - z[1])[0]; return c && c[1] <= (t.length > 8 ? 2 : 1) ? c[0] : t; }); },
  // Marca en el texto el comienzo de las palabras buscadas
  marca(txt, T) { const s = String(txt || ''), l = llano(s); if (l.length !== s.length || !T.length) return esc(s);
    let o = '', i = 0; const re = /[a-z0-9]+/g; let m;
    while ((m = re.exec(l))) { const t = T.filter(t => m[0].startsWith(t)).sort((a, z) => z.length - a.length)[0]; if (t) { o += esc(s.slice(i, m.index)) + '<mark>' + esc(s.slice(m.index, m.index + t.length)) + '</mark>'; i = m.index + t.length; } }
    return o + esc(s.slice(i)); },
  // Plataformas: p = {h, n, d, ic, img, k (palabras extra), g (grupo), pronto}
  buscaPlat(P, q) { const T = HUB.palabras(q).filter(t => t.length > 1); if (!T.length) return [];
    return P.filter(p => { const w = HUB.palabras([p.n, p.d, p.k].join(' ')); return T.every(t => w.some(x => x.startsWith(t)) || HUB.VACIAS.has(t)) && T.some(t => w.some(x => x.startsWith(t))); }); },
  tile: p => p.pronto ? `<div class="app pronto"><span class="ci"><svg ${TRAZO}>${ICO[p.ic]}</svg></span><span><b>${esc(p.n)}</b><small>Próximamente</small></span></div>`
    : `<a class="app" href="${RAIZ + p.h}" data-plat="${p.h}"><span class="ci"><svg ${TRAZO}>${ICO[p.ic]}</svg></span><span><b>${esc(p.n)}</b><small>${esc(p.d)}</small></span></a>`,
  banner: p => p.pronto ? `<div class="plat pronto"><img src="${p.img}" alt=""><div class="pie"><span>${esc(p.n)}</span><i>Próximamente</i></div></div>`
    : `<a class="plat" href="${RAIZ + p.h}" data-plat="${p.h}"><img src="${p.img}" alt=""><div class="pie"><span>${esc(p.n)}</span><i>→</i></div></a>`,
  aviso(t) { let a = $('.aviso'); if (!a) { document.body.insertAdjacentHTML('beforeend', '<div class="aviso" role="status"></div>'); a = $('.aviso'); } a.textContent = t; a.classList.add('on'); clearTimeout(HUB._t); HUB._t = setTimeout(() => a.classList.remove('on'), 1900); },
  copia(t) { const ok = () => HUB.aviso('Enlace copiado'), plan = () => { const i = document.createElement('textarea'); i.value = t; document.body.append(i); i.select(); document.execCommand('copy'); i.remove(); ok(); };
    navigator.clipboard ? navigator.clipboard.writeText(t).then(ok, plan) : plan(); },
  // Buscador: «/» enfoca, Enter abre lo primero, Esc limpia
  buscador(pinta, primero) { const q = $('.buscar input'), caja = $('.buscar');
    const corre = () => { caja.classList.toggle('con', !!q.value); if (q.value && !$('#v-inicio').classList.contains('on')) V2.ir('inicio'); pinta(q.value.trim()); };
    q.oninput = corre; $('.buscar .limpia').onclick = () => { q.value = ''; corre(); q.focus(); };
    if (matchMedia('(hover:hover)').matches) q.focus();
    addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); q.select(); } });
    q.addEventListener('keydown', e => { if (e.key === 'Enter' && q.value.trim()) { e.preventDefault(); primero()?.click(); } else if (e.key === 'Escape' && !$('.ficha.on')) { q.value = ''; corre(); } });
    return t => { q.value = t; corre(); q.focus(); }; },
  // Sugerencias: misma hoja de hoy (origen 'hub-pm' o 'hub-publico'). Sin url no envía nada.
  sugerencias(url, origen, nombre = '') { V2.ficha(`<div class="pf2"><h2>Deja tu sugerencia</h2><form><label>Tu nombre<input name="n" maxlength="60" value="${esc(nombre)}" required></label><label>Sugerencia<textarea name="s" rows="5" maxlength="1500" minlength="5" required placeholder="¿Qué mejorarías o agregarías?"></textarea></label><button class="bt pri">Enviar</button></form></div>`);
    $('.pf2 form').onsubmit = e => { e.preventDefault(); const f = e.target, fin = t => { V2.cierra(); HUB.aviso(t); };
      if (!url) return fin('Maqueta: la sugerencia no se envió');
      fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ tipo: 'sugerencia', nombre: f.n.value.trim(), sugerencia: f.s.value.trim(), origen }) }).then(() => fin('Gracias, sugerencia enviada'), () => fin('No se pudo enviar. Intenta de nuevo.')); }; },
};
