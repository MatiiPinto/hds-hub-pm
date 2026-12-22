// Planillas y presentaciones de acceso rápido del 🟡 HUB-PM (22-12-2026). Es el botón «Planillas» del 🔴 en la web.
// La usan la portada (_DEV/hub_v2/HUB_PM_v2.html) y la 55 · Guía NHDS. Va después de pm_config.js.
// ve: usuarios del HUB que ya pueden abrir el archivo en Drive. Al compartirlo con alguien más, súmalo aquí.
// soloVer: su dueña no permite descargarlo.
// ⛔ Archivo público: solo ids de Drive. Sin correos, rutas del Mac, RUT ni planillas con datos de pacientes.
window.ACCESOS = (() => {
  const PM = window.PM_EQUIPO || [];
  const L = [
    { g: 'Presentaciones', n: 'Presentación a jefaturas clínicas', d: 'Avances y próximos desafíos de la Unidad Coordinación Técnica Reposición Proyecto HDS. Versión V.5, 29 láminas', f: '22-12-2026',
      id: '1JLv2Cr6SCtyI8YLUezPEAAVe1V0tDws7', ve: [...PM, 'mopazo'] },
    { g: 'Recintos y cabida', n: 'Matriz de recintos del NHDS', d: 'Versión final cuadrada con los planos: consultas, camas, pabellones y salas de reunión, por servicio', f: '12-12-2026',
      id: '19I8QPmFXpCa59Jzn4xJk-PcN_2dlP1eI', ve: PM },
    { g: 'Recintos y cabida', n: 'Estudio de aumento de puestos de trabajo', d: 'Subterráneo 2 a piso 4, resumen por servicio', f: '24-11-2026',
      id: '1rN6JxXWrA_dC-tSTSCXB4HIh5BZlwpa-', ve: ['mpinto', 'crivera'] },
    { g: 'Recintos y cabida', n: 'Numeración de recintos', d: 'Matriz de numeración, RDI 1361 Rev. 5', f: '01-10-2026',
      id: '1cz-Eb8W-iyo6rK4hkbjTYxWZk68WS4qa', ve: ['mpinto'] },
    { g: 'Equipamiento médico', n: 'Seguimiento y Control EMMC', d: 'Planilla oficial: despliegue, capacitaciones y estado', f: 'Vigente',
      id: '1JpctY0pLR7zDP8T57l5Bba_gVfeTJk_A', ve: ['mpinto', 'jpacheco', 'faraya', 'csepulveda', 'rvargas'] },
    { g: 'Equipamiento médico', n: 'Coordinación MNC-EMMC-MOA v.21', d: 'Recinto por recinto, con mobiliario, equipamiento y MOA', f: '30-03-2026',
      id: '15dtOOIG8Yvh-PI9Sft_HqHyzczDjuOMF', ve: ['mpinto', 'rvargas'] },
    { g: 'Equipamiento médico', n: 'Traslados y comodatos EMMC', d: 'Equipos propios y en comodato, versión 25-11', f: '25-11-2026',
      id: '1fwfyfKmZ1Gcyk1g_qpeANdVDuCm7exZv', ve: ['mpinto'] },
    { g: 'Cartera de servicios', n: 'Cartera de Servicios 2026', d: 'Compartida solo para ver', f: 'Noviembre de 2026',
      id: '1rzgqBo4xs5cVRRIwxe8z9yFcjDGkPtJi', ve: ['mpinto'], soloVer: true },
  ];
  return { de: u => L.filter(x => x.ve.includes(u)), ver: x => `https://drive.google.com/file/d/${x.id}/view`, baja: x => x.soloVer ? '' : `https://drive.google.com/uc?export=download&id=${x.id}` };
})();
