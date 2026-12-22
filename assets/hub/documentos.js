// Buscador de fichas clínico-técnicas y pautas de Autorización Sanitaria (solo 🟡). Usa v2.js, hub.js y documentos_unidades.js.
// Los PDF viven en Drive: aquí solo hay enlaces, y Drive decide quién los abre.
const DOCS = (() => {
  const D = window.DOCUMENTOS_UNIDADES, pdf = id => `https://drive.google.com/file/d/${id}/view`, baja = id => `https://drive.google.com/uc?export=download&id=${id}`, dir = id => `https://drive.google.com/drive/folders/${id}`;
  const P = HUB.palabras, SD = { SDM: 'Subdirección Médica', SDADT: 'Subdirección de Apoyo Diagnóstico y Terapéutico' };
  const U = D.unidades.map((x, i) => { const [a, b] = x.n.includes(' · ') ? x.n.split(' · ') : ['', x.n];
    // Orden de los campos = importancia: 0 nombre o sigla · 1 jefatura · 2 subrogante o coordinación · 3 departamento, edificio o piso · 4 recinto
    return { ...x, i, sig: a, nom: b, lugar: x.ed === x.n ? x.pi : `${x.ed} · ${x.pi}`, w: [P(x.n + ' ' + x.al), P(x.j + ' ' + x.je.map(e => e.join(' ')).join(' ')), P(x.s + ' ' + x.c), P([x.dep, x.ed, SD[x.sd], x.sd].join(' '))],
      rec: (x.r || []).map(([n, nom, id, bim]) => ({ n, nom, id, bim, w: P(nom + ' ' + bim), k: +n.replace(/\D/g, '') || n })) }; });
  const voc = [...new Set(U.flatMap(u => [...u.w.flat(), ...u.rec.flatMap(r => r.w)]))].filter(w => !HUB.VACIAS.has(w));
  const calza = (r, t) => /^\d+$/.test(t) ? r.k === +t : r.w.some(w => w.startsWith(t));

  const una = (T, piso) => { const r = [];
    for (const u of U) { if (piso !== null && u.pi !== 'Piso ' + piso) continue;
      const L = T.map(t => { const num = /^\d+$/.test(t); let n = u.w.findIndex(w => num ? w.includes(t) : w.some(x => x.startsWith(t))); return n < 0 ? 4 : n; });
      const TR = T.filter((t, k) => L[k] === 4), rec = TR.length ? u.rec.filter(x => TR.every(t => calza(x, t))) : [];
      // Un número suelto no busca recintos: todas las unidades tienen un N° 7
      if (TR.length && (!rec.length || (TR.length === T.length && TR.every(t => /^\d+$/.test(t))))) continue;
      const otros = L.filter(n => n < 4), niv = !TR.length ? Math.max(0, ...L) : otros.length ? Math.max(...otros) : 4;
      const exac = T.filter((t, k) => L[k] < 4 && !u.w[L[k]].includes(t)).length;
      r.push({ u, niv, exac, rec, T }); }
    return r.sort((a, z) => a.niv - z.niv || a.exac - z.exac || a.u.i - z.u.i); };
  const junta = L => { const v = new Map(); L.flat().forEach(x => { const y = v.get(x.u.n); if (!y || x.niv < y.niv) v.set(x.u.n, x); }); return [...v.values()]; };

  function busca(q) { let s = ' ' + llano(q) + ' ', piso = null, otra = '';
    s = s.replace(/\bsubterraneo\b/, 'piso -1').replace(/\s(?:piso\s*|p)(-?\d)(?=\s)/, (_, n) => (piso = n, ' '));
    const T = HUB.utiles(s), pide = /paut/.test(s);
    if (!T.length) return { r: piso !== null || /fich|paut|jef/.test(s) ? una([], piso) : [], T, piso, pide, otra };
    // «ucih o utih», «ucih, utih»: une los resultados
    const partes = s.split(/\s+[ou]\s+|[,;/+]/).map(HUB.utiles).filter(p => p.length);
    let r = partes.length > 1 ? junta(partes.map(p => una(p, piso))) : una(T, piso);
    if (!r.length) { const C = HUB.corrige(T, voc); if (C.join() !== T.join()) { r = una(C, piso); if (!r.length) r = junta(C.map(t => una([t], piso).filter(x => x.niv < 2))); if (r.length) { otra = C.join(' '); return { r, T: C, piso, pide, otra }; } } }
    if (!r.length && T.length > 1) { const p = T.map(t => una([t], piso).filter(x => x.niv < 2)); if (p.every(a => a.length)) r = junta(p); }
    return { r, T, piso, pide, otra }; }

  const M = HUB.marca, porque = (u, T) => { // la persona que calza se muestra siempre, aunque no sea la jefatura
    const hay = s => P(s).some(w => T.some(t => !/^\d+$/.test(t) && w.startsWith(t))), l = [];
    const je = u.je.filter(e => hay(e.join(' '))); l.push(`<span>Jefatura</span> ${u.j ? M(u.j, T) : 'por confirmar'}`);
    je.forEach(e => l.push(`<span>${M(e[0], T)}</span> ${M(e[1], T)}`)); if (hay(u.s)) l.push(`<span>Subrogante</span> ${M(u.s, T)}`); if (hay(u.c)) l.push(`<span>Coordinación</span> ${M(u.c, T)}`); return l.map(x => `<small>${x}</small>`).join(''); };
  const bot = (u, k, txt, pri) => { const id = k === 'f' ? u.f[0] : u.pq; return id ? `<a class="bt${pri ? ' pri' : ''}" href="${pdf(id)}" target="_blank" rel="noopener" data-doc="${k}" data-u="${u.i}">${txt}</a><a class="bt baja${pri ? ' pri2' : ''}" href="${baja(id)}" target="_blank" rel="noopener" data-doc="${k}" data-u="${u.i}" aria-label="Descargar ${k === 'f' ? 'la ficha' : 'las pautas'} de ${esc(u.n)}" title="Descargar PDF"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg></a>` : `<span class="bt no" data-g="Esta unidad aún no tiene pautas publicadas en Drive">Sin pautas</span>`; };
  const fila = (u, { T = [], rec = [], pide = false } = {}) => `<article class="doc"><button class="abre" data-det="${u.i}" aria-label="Ver detalle de ${esc(u.n)}"><b>${u.sig ? `<i>${M(u.sig, T)}</i> ` : ''}${M(u.nom, T)}</b><small class="lug">${u.lugar}${u.dep ? ' · ' + M(u.dep, T) : ''} · Ficha ${u.f[2] ? 'en revisión' : 'del'} ${u.f[1]}</small>${porque(u, T)}</button>
    <div class="acc">${pide ? bot(u, 'p', 'Pautas', 1) + bot(u, 'f', 'Ficha') : bot(u, 'f', 'Ficha', 1) + bot(u, 'p', 'Pautas')}</div>
    ${rec.length ? `<div class="recs">${rec.slice(0, 8).map(r => chip(u, r, T)).join('')}${rec.length > 8 ? `<button class="rc" data-det="${u.i}">y ${rec.length - 8} más</button>` : ''}</div>` : ''}</article>`;
  const chip = (u, r, T = []) => `<a class="rc" href="${pdf(r.id)}" target="_blank" rel="noopener" data-doc="r" data-u="${u.i}" data-r="${esc(r.n)}"><b>N° ${esc(r.n)}</b> ${M(r.nom, T)}</a>`;

  const TIT = { 2: 'También como subrogante o coordinación', 3: 'Del mismo departamento, edificio o subdirección', 4: 'Por recinto' };
  function resultados({ r, T, pide, piso }) { const fuerte = r.some(x => x.niv < 2), v = fuerte ? r.filter(x => x.niv < 4) : r; let ant = r[0]?.niv;
    const pisos = piso === null ? [] : D.pisos.filter(p => p[1] === 'Piso ' + piso && (!T.some(t => t === 'aa' || t === 'hds') || T.includes(p[0].toLowerCase())));
    return (pisos.length ? `<div class="recs suelto">${pisos.map(p => `<a class="rc" href="${pdf(p[2])}" target="_blank" rel="noopener" data-doc="piso" data-r="${p[0]} ${p[1]}"><b>${p[0]} · ${p[1]}</b> Todas las pautas, para imprimir</a>`).join('')}</div>` : '') + v.map(x => { let t = ''; if (x.niv > 1 && x.niv !== ant) t = `<h4 class="sep">${TIT[x.niv]}</h4>`; ant = x.niv; return t + fila(x.u, { T: x.T, rec: x.rec, pide }); }).join(''); }

  function detalle(i, papel) { const u = U[i]; const dato = (t, v) => v ? `<dt>${t}</dt><dd>${esc(v)}</dd>` : '';
    V2.ficha(`<div class="pf2"><h2>${esc(u.n)}</h2><p class="lug">${u.lugar}${u.dep ? ' · ' + esc(u.dep) : ''}</p>
      <dl>${dato('Jefatura', u.j || 'Por confirmar')}${u.je.map(e => dato(e[0], e[1])).join('')}${dato('Subrogante', u.s)}${dato('Coordinación', u.c)}</dl>
      <div class="gd"><div><b>Ficha clínico-técnica</b><small>${u.f[2] ? 'En revisión, ' : 'Versión '}${u.f[1]}</small></div><button class="bt" data-copia="${pdf(u.f[0])}">Copiar enlace</button>${bot(u, 'f', 'Abrir', 1)}</div>
      ${u.p ? `<div class="gd"><div><b>Pautas de Autorización Sanitaria</b><small>Paquete completo, versión ${u.p[1]}</small></div><button class="bt" data-copia="${pdf(u.pq)}">Copiar enlace</button>${bot(u, 'p', 'Abrir', 1)}</div>
      <div class="recs">${u.pg ? `<a class="rc" href="${pdf(u.pg)}" target="_blank" rel="noopener" data-doc="g" data-u="${i}">Generales de la unidad</a>` : ''}${u.pu ? `<a class="rc" href="${pdf(u.pu)}" target="_blank" rel="noopener" data-doc="t" data-u="${i}">Toda la unidad</a>` : ''}<a class="rc" href="${dir(u.p[0])}" target="_blank" rel="noopener">Carpeta en Drive</a>${papel && u.pp ? `<a class="rc" href="${dir(u.pp)}" target="_blank" rel="noopener">Revisión en papel</a>` : ''}</div>
      <h4>Pauta por recinto <span>${u.rec.length}</span></h4><input class="fr" placeholder="Filtra por N°, nombre o BIM" aria-label="Filtra los recintos"><div class="rl"></div>` : '<p class="nota">Esta unidad aún no tiene pautas publicadas en Drive.</p>'}</div>`);
    const fr = $('.pf2 .fr'); if (!fr) return; const pinta = () => { const T = P(fr.value), a = u.rec.filter(r => T.every(t => calza(r, t)));
      $('.pf2 .rl').innerHTML = a.map(r => `<a href="${pdf(r.id)}" target="_blank" rel="noopener" data-doc="r" data-u="${i}" data-r="${esc(r.n)}"><b>${esc(r.n)}</b><span>${M(r.nom, T)}</span><small>${esc(r.bim)}</small></a>`).join('') || '<p class="nota">Ningún recinto calza.</p>'; }; fr.oninput = pinta; pinta(); }

  return { D, U, SD, pdf, baja, dir, busca, resultados, fila, detalle };
})();
