// ════════════════════════════════════════════════════════════════════════════
// pm_config.js — Configuración del HUB Puesta en Marcha (acceso controlado)
//
// USUARIOS: la clave se guarda como SHA-256 de "usuario:clave" (nunca en claro).
// Para generar el hash de un usuario nuevo: abrí la consola del navegador en el
// index del HUB-PM y ejecutá  pmHash('usuario','clave')  — copiá el resultado acá.
//
// LOG_URL: URL /exec del Apps Script desplegado como Web App (ver _setup/Code.gs
// e instructivo). Mientras esté vacío, el HUB funciona igual pero sin registro.
//
// ⚠ LÍMITE HONESTO: GitHub Pages es un sitio estático. Este control de acceso
// disuade el acceso casual y registra quién entra, pero NO es seguridad de
// servidor: los archivos del repo siguen siendo descargables por URL directa.
// Por eso acá NUNCA se publican datos sensibles (RUT, correos, etc.).
// ════════════════════════════════════════════════════════════════════════════
// Equipo de Puesta en Marcha (04-11-2026): ve las plataformas de gestión interna. Sin Gabriella
// Brignardello (dejó la coordinación en oct-2026). Para sumar o quitar a alguien, editar sólo esta lista.
var PM_EQUIPO = ['mpinto', 'msepulveda', 'lperez', 'mcanales', 'faraya', 'jpacheco', 'csepulveda',
                 'rvargas', 'mrivera', 'cpoch', 'crivera'];
// Revisión de Autorización Sanitaria (30-12-2026): los únicos que ven la 57. Entran con su usuario y una clave propia
// que valida el servidor de AS (Apps Script v5, CLAVES_HUB). Para sumar a alguien: aquí y en ese servidor.
var AS_REVISION = ['mpinto', 'mcanales', 'csepulveda'];
window.PM_CONFIG = {
  AS_REVISION: AS_REVISION,
  AS_URL: 'https://script.google.com/macros/s/AKfycbzOkdj1TkaZG7BS6NdVDx8hUKLShOqxZTI37YpCPeGRRZPGLqlqECwnhf8MhYeLNxWW-w/exec',
  LOG_URL: 'https://script.google.com/macros/s/AKfycbx-v6nDDB2YLNszxh3qg5eWJcxtKrBTlzKK1f91OQwV1NKAm6zKBQ6J_fBJvL9jrEA_/exec', /*__PM_LOG_URL__*/
  // Armador de Pautas (etapa 2): backend Apps Script propio (ver _setup/Code_pautas.gs)
  PAUTAS_URL: 'https://script.google.com/macros/s/AKfycby-FekqC8Lo1FimauntBJKmloeUrCD5NroP63LbwIdM0LxRVqRwf1JXuHVNqyjlrhsX/exec', /*__PM_PAUTAS_URL__*/
  // BITACORA_URL: Apps Script de la Bitácora y Huddle PM (_setup/Code_bitacora.gs).
  // Vacío = cada navegador guarda sus cambios solo para sí (consulta + prueba).
  BITACORA_URL: '', /*__PM_BITACORA_URL__*/
  // usuarios con rol asignador (pueden ASIGNAR pautas AS a recintos desde la
  // plataforma de Autorización Sanitaria del HUB-PM; el resto solo consulta)
  // cpoch (Costanza Poch), jpacheco (Javiera Pacheco) y lperez (Loreto Pérez) se suman el
  // 01-12-2026 por pedido de Matías
  ASIGNADORES: ['mpinto', 'mcanales', 'csepulveda', 'cpoch', 'jpacheco', 'lperez'],
  // Autoguardado de Navegación: backend Apps Script propio (ver _setup/Code_nav.gs).
  // Guarda el estado en un JSON de Drive — el trabajo deja de vivir solo en el
  // navegador de quien edita. Vacío = sin autoguardado (todo sigue funcionando).
  NAV_URL: '', /*__PM_NAV_URL__*/
  // usuarios con rol EDITOR de Navegación (dibujan circulación peatonal y
  // vertical, marcadores, puntos de flujo y calibración desde el HUB-PM; el
  // resto del equipo solo consulta). Su trabajo se guarda en el navegador de
  // cada uno: para consolidarlo hay que usar 💾 Respaldar y enviar el JSON.
  EDITORES_NAV: ['mpinto', 'rvargas'],
  // Atlas (AtlasWeb del 🟡): backend Apps Script propio (ver _setup/Code_atlas.gs).
  // Recibe el DELTA de quien edita y lo deja en Drive. Vacío = sin envío
  // automático; el botón 📤 igual descarga el archivo para mandarlo a mano.
  ATLAS_URL: '', /*__PM_ATLAS_URL__*/
  // usuarios con rol EDITOR ACOTADO del Atlas: pueden SOLO asignar funcionarios
  // a los recintos y corregir el nombre de un recinto. Nada de dibujar, mover,
  // borrar ni exportar. Su trabajo se guarda en una capa propia de SU navegador
  // (prefijo pm_, el snapshot publicado no se toca) y se consolida mandando el
  // delta con 📤 Enviar mis cambios.
  EDITORES_ATLAS: ['mpinto', 'crivera'],
  // usuarios con rol EXPORTADOR del Atlas: ven el menú ⬇ Exportar para bajar
  // planillas de recintos, señalética, camas, equipamiento, mobiliario clínico
  // y MNC·TI·MOA (impresoras incluidas). Las de DOTACIÓN no se ofrecen nunca.
  EXPORTADORES: ['mpinto', 'csoto', 'ebecerra'],
  // EXPORTADORES CON DOTACIÓN: lo mismo + las planillas de dotación (puestos
  // de trabajo vs personas y dotación en recinto), generadas desde la versión
  // slim (nombre, cargo, estamento, unidad; SIN RUT ni correos). Equipo de Cabida.
  EXPORTADORES_DOT: ['mpinto', 'crivera', 'lperez'],
  // ── ACCESOS TEMPORALES ────────────────────────────────────────────────────
  // usuario → ÚLTIMO día en que puede entrar (inclusive, hora de Chile).
  // Pasada esa fecha el login se rechaza y las sesiones ya abiertas dejan de
  // valer, sin que nadie tenga que acordarse de quitar nada. Sin fecha acá =
  // acceso permanente. Para cortar antes: poner una fecha pasada, o borrar
  // al usuario de USERS.
  // También acepta fecha y HORA de Chile: 'aaaa-mm-ddThh:mm' (23-11-2026).
  VENCEN: {
    // (Carolina Rivera pasó a acceso permanente el 08-09-2026, antes vencía el 20-ago)
    // invitado · prueba de la Guía NHDS con el supervisor de guardias: tope duro del acceso
    'invitado': '2026-11-24T23:59',
    // cpacheco: acceso retirado el 24-12-2026 (la fecha pasada cierra las sesiones abiertas)
    'cpacheco': '2026-12-23'
  },
  // ── ACCESOS DE PRUEBA ─────────────────────────────────────────────────────
  // SOLO: usuario → únicas plataformas que puede abrir (al entrar va directo a la primera).
  SOLO: { 'invitado': ['55.GuiaSC.html'],
          // Comunicaciones · trípticos de gestión del cambio: solo los planos con su circulación (22-12-2026)
          'mopazo': ['55.GuiaSC.html'], 'nalvarez': ['55.GuiaSC.html'] },
  // GUIA_PERFIL: usuario → perfil fijo de la 55 · Guía NHDS (sin pantalla de elección).
  GUIA_PERFIL: { 'mopazo': 'circulacion', 'nalvarez': 'circulacion' },
  // NOMBRES: usuario → nombre con que se firma la ventana «Pedir un cambio» de la Guía.
  NOMBRES: { 'mopazo': 'María Graciela Opazo', 'nalvarez': 'Nai Álvarez' },
  // SESION_MIN: duración de la sesión en minutos para ese usuario (el resto, SESSION_HOURS).
  SESION_MIN: { 'invitado': 60 },
  // UNA_VEZ: el acceso dura esos minutos desde el PRIMER ingreso en ese equipo; volver a
  // entrar no suma tiempo. ⚠ Se recuerda en el navegador: otro equipo o una ventana
  // privada parte de nuevo, pero nunca pasa del tope de VENCEN.
  UNA_VEZ: { 'invitado': 60 },
  // ── PLATAFORMAS RESTRINGIDAS ──────────────────────────────────────────────
  // archivo → usuarios que pueden abrirlo. Lo que NO figure acá lo ve todo el
  // padrón. pm_gate.js lo verifica al abrir y el index oculta la tarjeta.
  // ⚠ Es control de INTERFAZ, no seguridad de servidor: en un repo público el
  // archivo sigue siendo descargable por URL directa para quien conozca la ruta.
  RESTRINGIDAS: {
    // Protección Radiológica: solo la OPR y quienes la acompañan
    '37.ProteccionRadiologica.html': ['mpinto', 'csepulveda', 'mcanales', 'adavis'],
    // Proceso Quirúrgico: borrador interno de Eficiencia Hospitalaria; el padrón
    // incluye contrapartes externas (SSMO, AIF). Lo revisan Ivana Milio y Dan Hebel (Farmacia)
    '47.ProcesoQuirurgico.html': ['mpinto', 'imilio', 'dhebel'],
    // Gestión interna de PM: no la ven contrapartes externas (SSMO, AIF) ni otras unidades
    '57.AutorizacionSanitariaNHDS.html': AS_REVISION,
    '14.Bitacora.html': PM_EQUIPO,
    '52.PresentacionPM.html': PM_EQUIPO
  },
  // ── ACCESOS CON RECORTES POR PERSONA (22-12-2026) ─────────────────────────
  // BLOQUEADAS: usuario → plataformas que NO puede abrir (el resto, según RESTRINGIDAS).
  // La portada oculta la tarjeta y este archivo lo verifica al abrir.
  BLOQUEADAS: {
    // Marisol Salvatierra: sin Autorización Sanitaria (las fichas y pautas de la portada son solo de PM_EQUIPO)
    'msalvatierra': ['16.AutorizacionSanitaria.html', '39.ASTerreno.html', '41.Catymey.html', '50.AutorizacionSanitaria.html'],
    // La 39 y la 50 no llevan la puerta que aplica SOLO: se bloquean también acá
    'mopazo':   ['16.AutorizacionSanitaria.html', '39.ASTerreno.html', '41.Catymey.html', '50.AutorizacionSanitaria.html'],
    'nalvarez': ['16.AutorizacionSanitaria.html', '39.ASTerreno.html', '41.Catymey.html', '50.AutorizacionSanitaria.html']
  },
  // SIN_PERSONAL: usuarios que ven los planos pero no el personal ni la dotación. pm_gate.js
  // vacía esos datos antes de que la plataforma los lea (Atlas, Atlas HDS Actual y Organigramas).
  SIN_PERSONAL: ['msalvatierra', 'mopazo', 'nalvarez'],
  SESSION_HOURS: 12,
  USERS: {
    // usuario : sha256("usuario:clave")
    // Equipo Puesta en Marcha (clave inicial: primeros 4 dígitos del RUT;
    // cada persona debe cambiarla por otra de 4 dígitos vía Matías)
    'lperez':     '8db82755fcf9a844add0114df36e3bb98234c54fc7f5a66682b2052ae630f8a2',
    'mcanales':   '11ad79546ae4a772534aadb718d5218ad47f689e9585f16e8cd54508850dcf1b',
    'faraya':     'a1d25346d1ea182cbd8613badf785628efedd8b0ceecde2c2fdc44a91009910f',
    'jpacheco':   '6592df481d205fb4334a462a7452b83589defa01f4eeccfb6917429a7395d060',
    'csepulveda': '78e0be6b452fc7d2b411c3f932739bab848ac2692ec0a2993750fbee86342d37',
    'mpinto':     '405ce04bf68d5cf8cb2e74ae353d946916bd9676253c68b4ab2894bb850456b3',
    // Renata Vargas · ingeniera biomédica (apoyo Puesta en Marcha) — editora de Navegación
    'rvargas':    'e05cf96e26effda2598f05acb46a87a82bcc631a716a6b8eb77b35b7a069a6a8',
    // Monserrat Rivera · biomédica (apoyo Puesta en Marcha)
    'mrivera':    '330dc6785e48327d41569c8e057c0c2f56d1839800d2967890f9f35cd51551f4',
    // Costanza Poch Trabucco · profesional de la Unidad de Puesta en Marcha
    'cpoch':      '31f36f0a477f2876b575feed828316551646baec80e4150d1558878566733de1',
    // Carolina Rivera · arquitecta — acceso permanente (08-09-2026) y editora
    // del Atlas (asignar funcionarios a recintos y corregir nombres de recinto)
    'crivera':    '76f87477cabc82337fed39924accb34d3934d33525e497ba3103ebd6ab3c573a',
    // Isabel Rojas Correa · Jefa de la Unidad de Capacitación
    'irojas':     '01abb8cc8c03fa388bfa0ae87768275cf2edfe49fb9a219823288cd2cbd7d339',
    // Francisca Cid Cabrera · Jefa de Proyecto NHDS — Servicio de Salud
    // Metropolitano Oriente (contraparte SSMO, externa al HDS)
    'fcid':       '1340e5ed85a653630ad8c28347e40a92759d5d4108762eaa7dbb5eddc2858dce',
    // Karen González · Ingeniera Biomédica del proyecto — SSMO (externa al HDS)
    'kgonzalez':  'd51f341099fadc6a8b4f83e85c147da279f2f56d267bb5593520299d1a2053e1',
    // Pablo Silva Pereira · Encargado EMMC de la Asesoría a la Inspección Fiscal
    // (AIF · MOP). Contraparte de FISCALIZACIÓN,
    // externa al HDS y al SSMO.
    'psilva':     'fffc0cb70c2ea2847b29f4f3f8febb34a6f813d99b87dcbdc5fc992f7ca19fac',
    // Allyson Davis Zubiri · Tecnóloga Médica, Oficial de Protección
    // Radiológica (OPR) del HDS — asume el 04-09-2026
    'adavis':     '5e6f457b13191210fe60149d02ff6a2a0581dad0eea972f0fb0c2f42e7597198',
    // Constanza Ortiz · ingeniera de la Asesoría a la Inspección Fiscal
    // (AIF · MOP). Contraparte de
    // FISCALIZACIÓN, externa al HDS y al SSMO. Solo consulta.
    'cortiz':     '04f4ea706c4dae3e865e5eb3d0d699db20c7df21a3e91d4ea0fc154820f8013f',
    // Cynthia Soto Pérez · Departamento de Informática — exportadora del Atlas
    // (cubicación de impresoras y equipos TI por recinto)
    'csoto':      '3d890c00eaf2e280de4c876efcdf90588ae463e1962ddea43a4df0a77922ff57',
    // Elías Becerra Astorga · Departamento de Informática — exportador del Atlas
    // (cubicación de impresoras y equipos TI por recinto)
    'ebecerra':   '81c1cb19bc0b745f748185734aea04aa8df298b3754f1602fba580134e439e0e',
    // Dra. Gabriella Brignardello Garrido · médica de Medicina Familiar,
    // Unidad de Puesta en Marcha
    'gbrignardello': '4d605ea08497f067cf03dac710513d59eb17cb14b56bb7317faf35d3222ad8d9',
    // Dra. Mariluz Lozano González · odontóloga, Departamento de Atención
    // Abierta (Subdirección Médica) — consulta
    'mlozano':    '66b49203d548e902e2e72a945f7f141813d756d70d3930e955b86e361f6a9f5f',
    // Servicio de Farmacia — actualización de paquetes quirúrgicos en FarmaBox
    // (encargo M.E. Sepúlveda, 26-10-2026). Clave inicial: primeros 4 dígitos del RUT.
    // Ivana Milio Cepa · Química Farmacéutica
    'imilio':     '2353256ec97ec6cdec3a8725033da0aa4786b7524986372f8fc96a05e73a0721',
    // Alejandra Díaz Chacón · Química Farmacéutica, Área Pabellón
    'adiazch':    '3b56cc0059218c744b1033697b498288673073094636679b47b9b39329230672',
    // Dan Hebel Silva · Químico Farmacéutico, Farmacia Área Hospitalizados (03-11-2026)
    'dhebel':     '35accc520756671b3756d8f13b9aa47e47738d3916e23d4ffbe83378c796ff42',
    // María Elena Sepúlveda · Subdirectora SDADT y Coordinadora Técnica de Puesta en Marcha
    // (27-10-2026). Clave inicial: primeros 4 dígitos del RUT.
    'msepulveda': '10a0b7229c8dfee90e0e92c4a0f6b0c8e3641d70c3af00d431ce854196bf0b27',
    // Marisol Salvatierra Palma · Jefatura del Departamento de Operaciones (22-12-2026).
    // Clave inicial: primeros 4 dígitos del RUT. Con recortes: ver BLOQUEADAS y SIN_PERSONAL
    'msalvatierra': 'ee3eb426cb2d5ccaed9e357c06556c04c1e55f9d1c1e7e7b7c2784f4db433313',
    // María Graciela Opazo · periodista, Departamento de Comunicaciones del SSMO, y Nai Álvarez · diseño
    // de los trípticos (22-12-2026). Externas al HDS. Clave inicial: primeros 4 dígitos del RUT.
    // Solo la 55 · Guía NHDS en su perfil Circulación: ver SOLO, GUIA_PERFIL y BLOQUEADAS
    'mopazo':     '2059a7fae877dcb9840328008535c5bf461a9f1cf83cc86f3e366192474dc01b',
    'nalvarez':   '131ff2ba4ec9bcc4aff0f32d7a4695e286f293698ef763a423eab373d100688c',
    // invitado · acceso de prueba para el supervisor de guardias (23-11-2026): solo la
    // 55 · Guía NHDS, 1 hora desde el primer ingreso, tope el 24-11-2026 23:59
    'invitado':   '693a6f3579dadef5a9a3ef3545145cb2688c0f8ed23888e4d5004aa11e0115c7'
  }
};

// ── ¿El acceso de este usuario sigue vigente? ───────────────────────────────
// Se compara en formato ISO (yyyy-mm-dd), que ordena bien como texto, y con la
// fecha de Chile: si alguien tiene el equipo en otro huso, la vigencia no cambia.
function pmVigente(u){
  try{
    var hasta = (window.PM_CONFIG.VENCEN || {})[u];
    if (!hasta) return true;                       // sin fecha = permanente
    if (String(hasta).indexOf('T') > 0)            // con hora de Chile (verano: UTC-3)
      return Date.now() < Date.parse(hasta + ':00-03:00');
    var hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Santiago' });
    return hoy <= hasta;
  }catch(e){ return true; }
}

// ── Sesión (localStorage, expira a las SESSION_HOURS) ───────────────────────
// La vigencia se chequea ACÁ y no en cada pantalla: por este punto pasan el
// login, la puerta de cada plataforma y los roles (editor de Atlas/Navegación),
// así que una fecha vencida los apaga todos a la vez.
function pmSession(){
  try{
    var s = JSON.parse(localStorage.getItem('pm_session') || 'null');
    if (s && s.u && s.exp && Date.now() < s.exp && pmVigente(s.u)) return s;
  }catch(e){}
  return null;
}
function pmSetSession(u){
  var cfg = window.PM_CONFIG, ahora = Date.now();
  var exp = ahora + cfg.SESSION_HOURS * 3600 * 1000;
  var m = (cfg.SESION_MIN || {})[u]; if (m) exp = ahora + m * 60000;
  var uv = (cfg.UNA_VEZ || {})[u];
  if (uv){ var k = 'pm_uso_' + u, ini = +(localStorage.getItem(k) || 0);
    if (!ini){ ini = ahora; localStorage.setItem(k, String(ini)); }
    exp = Math.min(exp, ini + uv * 60000); }
  localStorage.setItem('pm_session', JSON.stringify({ u: u, exp: exp }));
}
// Acceso de una sola vez ya consumido en este equipo (UNA_VEZ)
function pmUsoAgotado(u){
  var uv = ((window.PM_CONFIG || {}).UNA_VEZ || {})[u]; if (!uv) return false;
  var ini = +(localStorage.getItem('pm_uso_' + u) || 0);
  return !!ini && Date.now() > ini + uv * 60000;
}
// Plataforma a la que va un usuario con acceso SOLO a algunas (o null)
function pmSoloDestino(u){ var L = ((window.PM_CONFIG || {}).SOLO || {})[u]; return (L && L.length) ? L : null; }
function pmLogout(){
  var s = pmSession();
  if (s) pmLog('logout', 'index');
  localStorage.removeItem('pm_session'); ['as57_ses', 'as57_est'].forEach(function(k){ localStorage.removeItem(k); });
  location.href = 'index.html';
}

// ── Plataformas bloqueadas para una persona (BLOQUEADAS) ────────────────────
// Va acá y no en pm_gate.js porque la 39 y la 50 no llevan la puerta del HUB
// (tienen su propio ingreso por correo), pero sí cargan este archivo.
(function(){
  var here = location.pathname.split('/').pop() || 'index.html', s = pmSession();
  if (!s || ((window.PM_CONFIG.BLOQUEADAS || {})[s.u] || []).indexOf(here) === -1) return;
  window.PM_BLOQUEADA = true;
  document.documentElement.style.display = 'none';
  pmLog('denegado', here);
  alert('Esta plataforma no está incluida en tu acceso.\n\n'
      + 'Si necesitas entrar, escríbele a Matías Pinto (mpinto@hsalvador.cl).');
  location.replace('index.html');
})();

// ── Hash SHA-256 "usuario:clave" (crypto.subtle) ────────────────────────────
async function pmHash(user, pass){
  var data = new TextEncoder().encode(user + ':' + pass);
  var buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(function(b){
    return b.toString(16).padStart(2, '0');
  }).join('');
}

// ── Registro de acceso: usuario / evento / plataforma / IP / navegador ──────
// La IP se obtiene una vez por sesión (api.ipify.org) y se cachea.
// El POST va con mode:no-cors + keepalive para no bloquear la navegación.
function pmLog(evento, plataforma){
  var cfg = window.PM_CONFIG;
  if (!cfg.LOG_URL) return;
  var s = pmSession();
  var send = function(ip){
    var body = new URLSearchParams({
      u: (s && s.u) || 'anon',
      evento: evento || '',
      plataforma: plataforma || '',
      ip: ip || '',
      ua: navigator.userAgent
    });
    try{
      fetch(cfg.LOG_URL, { method:'POST', mode:'no-cors', keepalive:true,
        headers:{'Content-Type':'application/x-www-form-urlencoded'}, body: body.toString() });
    }catch(e){}
  };
  var cached = sessionStorage.getItem('pm_ip');
  if (cached){ send(cached); return; }
  fetch('https://api.ipify.org?format=json').then(function(r){ return r.json(); })
    .then(function(j){ sessionStorage.setItem('pm_ip', j.ip || ''); send(j.ip); })
    .catch(function(){ send(''); });
}
