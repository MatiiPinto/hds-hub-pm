// ════════════════════════════════════════════════════════════════════════════
// pm_gate.js — Puerta de acceso para cada plataforma del HUB Puesta en Marcha.
// Lo inyecta deploy_web_pm.py al inicio del <head> de cada plataforma publicada
// (justo después de pm_config.js). Si no hay sesión vigente → vuelve al index
// (con ?next= para retomar tras el login). Si hay sesión → registra el acceso.
// ════════════════════════════════════════════════════════════════════════════
(function(){
  if (window.PM_BLOQUEADA) return;   // pm_config.js ya la devolvió a la portada
  var here = location.pathname.split('/').pop() || 'index.html';
  var s = null;
  try { s = pmSession(); } catch(e){}
  if (!s){
    location.replace('index.html?next=' + encodeURIComponent(here + location.search));
    return;
  }
  // ¿Usuario de prueba que sólo puede abrir algunas plataformas? (SOLO)
  var solo = (typeof pmSoloDestino === 'function') ? pmSoloDestino(s.u) : null;
  if (solo && solo.indexOf(here) === -1){ location.replace(solo[0]); return; }
  // La sesión caduca con la página abierta: se revisa cada 20 s y se vuelve al ingreso
  setInterval(function(){ try{ if (!pmSession()) location.replace('index.html'); }catch(e){} }, 20000);
  // ¿Plataforma restringida a ciertos usuarios?
  var permitidos = ((window.PM_CONFIG && window.PM_CONFIG.RESTRINGIDAS) || {})[here];
  var bloqueadas = ((window.PM_CONFIG && window.PM_CONFIG.BLOQUEADAS) || {})[s.u] || [];
  if (permitidos && permitidos.indexOf(s.u) === -1){
    try { pmLog('denegado', here); } catch(e){}
    alert('Esta plataforma está restringida y tu usuario no tiene acceso.\n\n'
        + 'Si necesitas entrar, escríbele a Matías Pinto (mpinto@hsalvador.cl).');
    location.replace('index.html');
    return;
  }
  if (((window.PM_CONFIG && window.PM_CONFIG.SIN_PERSONAL) || []).indexOf(s.u) !== -1) sinPersonal();
  if (bloqueadas.indexOf('16.AutorizacionSanitaria.html') !== -1) sinPautas();
  // Registrar el acceso a esta plataforma cuando el DOM esté listo
  var log = function(){ try { pmLog('abre', here); } catch(e){} };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', log);
  else log();

  // ── Recortes por persona (PM_CONFIG.SIN_PERSONAL y BLOQUEADAS) ────────────
  // La puerta corre antes que los datos: cada variable queda interceptada y la
  // plataforma recibe la versión vacía, no una que después se oculte.
  function intercepta(nombre, limpia){
    var v; Object.defineProperty(window, nombre, { configurable: true, get: function(){ return v; }, set: function(x){ v = limpia(x); } });
  }
  function estilo(css){ var e = document.createElement('style'); e.textContent = css; document.head.appendChild(e); }
  function sinPersonal(){
    var vacia = function(){ return { version: '', generado: '', total: 0, staff: [] }; };
    intercepta('DOTACION_DATA', vacia); intercepta('SHARED_DOTACION', vacia);
    ['PUESTOS_CARGO_SIS', 'COMPRAS_SERVICIO'].forEach(function(n){ intercepta(n, function(){ return {}; }); });
    var foto = function(d){
      if (!d) return d;
      if (d.cabida_cad_ws){ d.cabida_cad_ws.dots = {}; d.cabida_cad_ws.dotLinks = []; }
      // marcas de revisión cuya clave es el nombre de una persona
      ['funcTens', 'bajas', 'salidaRev', 'reempRev', 'sentarRev', 'cdsRev', 'revDesc', 'avMarcas'].forEach(function(k){
        if (d.cabida_cad_names && d.cabida_cad_names[k]) d.cabida_cad_names[k] = {}; });
      return d;
    };
    ['ATLAS_WEB_DATA', 'ATLAS_ACTUAL_DATA', 'HDS_ACTUAL_SEED'].forEach(function(n){ intercepta(n, foto); });
    // controles que sin esos datos quedarían en cero
    estilo('#hdrAvance,#gSearch,#dbBadge,#dotPanel,#avBody,#perBody,button[data-tab="av"],button[data-tab="per"],#btnDotServ,#btnDotLista,#btnDotNames,'
         + '#btnAsigN,#btnOficinas,#btnSoloReemp,#btnOrdenarDots,#btnServPuestos,#staffPanel,svg .area-sub,.pst,'
         + '#hdr .hdr-stat,#subnav .badge,.meta-chip:has(#panel-staff),.meta-chip:has(#panel-email),#footer{display:none!important}');
  }
  function sinPautas(){
    intercepta('SHARED_PAUTAS_RECINTOS', function(){ return { version: '', asignaciones: {} }; });
    intercepta('PAUTAS_CENTRAL', function(){ return { url: '' }; });
    window.PM_CONFIG.PAUTAS_URL = '';
    estilo('#btnAutSan,.fk-pauta,.fk-sec:has(.fk-pauta),a[href*="AutorizacionSanitaria.html"],a[href*="ASTerreno.html"],a[href*="Catymey.html"]{display:none!important}');
  }
})();
