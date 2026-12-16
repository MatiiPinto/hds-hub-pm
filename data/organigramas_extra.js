// data/organigramas_extra.js — organigramas adicionales de la 15 (Puesta en Marcha y hospital concesionado).
// PM: pizarra de Puesta en Marcha (foto IMG_0557) + organización acordada en la reunión del 27-10-2026. Lo que no consta con certeza va con «por confirmar».
// Concesionado: conducto formal del contrato + 14 servicios de los PAPS aprobados (SHARED_DATA/paps_full.js).
window.ORG_EXTRA = {
  // Sigla de profesión/estamento antes del nombre (28-10-2026). Se aplica al mostrar a cada persona
  // (también a las que se escriban en el editor) por inicial + apellido. Fuente: dotación del HDS
  // revisada a mano; quien no está aquí se muestra sin sigla (completar cuando se confirme).
  titulos: {
    'Catherine Sepúlveda': 'EU', 'Meylin Canales': 'EU', 'Fernando Araya': 'EU', 'Lorena Encina': 'EU',
    'María Elena Sepúlveda': 'QF', 'Matías Pinto': 'Ing.', 'Fernando Lacalle': 'Ing.',
    'Javiera Pacheco': 'Ps.', 'Isabel Rojas': 'Ps.', 'Loreto Pérez': 'Ps.',
    'Horacio Díaz': 'Dr.', 'Manuel Ramírez': 'Dr.', 'Jorge Zajjur Castro': 'Dr.',
    'Allyson Davis': 'TM', 'Carolina Rivera': 'Arq.', 'Andrés Villarroel': 'Adm. Púb.',
    // 12-12-2026 · organigrama V.12-12 de Rodrigo Hermosilla
    'Costanza Poch': 'EU', 'Naifer Jaramillo': 'EU', 'Javiera Flores': 'EU', 'Soledad Carvajal': 'EU', 'Mariangel Melendo': 'EU',
    'Edith Honores': 'EU', 'Angie Bernales': 'EU', 'Rodrigo Hermosilla': 'Ing.', 'Manuel Navarro': 'Ing.', 'Rodrigo Espinosa': 'Arq.'
  },
  // 12-12-2026: reemplaza la organización del 27-10 por el organigrama V.12-12-2026 que compartió Rodrigo Hermosilla
  // (ORG CT HDS V.12DIC26.pptx, lámina 1 «pre-traslado»; las 10 líneas son la lámina 3). El editor usa la clave v4: lo del 27-10 queda en v3.
  pm: {
    titulo: 'Coordinación Técnica e Inspección Sanitaria · Proyecto Reposición HDS (pre-traslado)',
    sub: 'Organigrama V.12-12-2026 (Rodrigo Hermosilla) · línea continua: dependencia · lateral punteada: coordinación sin dependencia · el orden no implica jerarquía',
    fasesTit: 'Puesta en Marcha · 10 líneas de gestión posteriores a la PSP (Orientaciones Técnicas MINSAL)',
    fases: [
      { n: 1, t: 'Gestión del Cambio y Comunicación', cuando: '', c: 'azul', items: [] },
      { n: 2, t: 'Gestión de Recursos Humanos (dotación, inducción y capacitación)', cuando: '', c: 'azul', items: [] },
      { n: 3, t: 'Gestión Clínica y Modelo de Atención (procesos y flujos)', cuando: '', c: 'verde', items: [] },
      { n: 4, t: 'Habilitación y Puesta en Operación del Equipamiento Médico y Mobiliario', cuando: '', c: 'verde', items: [] },
      { n: 5, t: 'Puesta en Operación de Tecnologías de la Información y Comunicaciones (TIC)', cuando: '', c: 'verde', items: [] },
      { n: 6, t: 'Coordinación y Operación de Servicios de Apoyo No Clínicos (bata gris / Concesionaria)', cuando: '', c: 'durazno', items: [] },
      { n: 7, t: 'Abastecimiento, Logística y Farmacia', cuando: '', c: 'durazno', items: [] },
      { n: 8, t: 'Autorizaciones Sanitarias, Certificaciones y Seguridad Hospitalaria', cuando: '', c: 'durazno', items: [] },
      { n: 9, t: 'Marcha Blanca Clínica y Simulaciones Operativas', cuando: '', c: 'lila', items: [] },
      { n: 10, t: 'Plan de Traslado y Apertura Progresiva', cuando: '', c: 'lila', items: [] }
    ],
    // árbol: cada nodo { t (rol), s (detalle), p (personas), c (color), q (por confirmar), h (hijos), lat (al costado, coordinación sin dependencia) }
    arbol: {
      t: 'Hospital del Salvador', s: 'Director HDS', c: 'navy', z: 'M', h: [
        { t: 'Subdirecciones', s: 'el orden no implica jerarquía', c: 'lila', enFila: true, h: [
          { t: 'SDM · Médica', c: 'lila', p: ['Dr. Manuel Ramírez'] },
          { t: 'SDGC · Gestión del Cuidado', c: 'lila', p: ['Lorena Encina'] },
          { t: 'SDADT · Apoyo Dx y Terapéutico', c: 'lila', p: ['María Elena Sepúlveda'] },
          { t: 'SDA · Administrativa', c: 'lila', p: ['Fernando Lacalle'] },
          { t: 'SDGP · Gestión de Personas', c: 'lila', p: ['Andrés Villarroel'] }
        ]},
        { t: 'Unidad de Coordinación Técnica del Proyecto HDS', s: 'Jefa de Unidad e Inspectora Sanitaria', c: 'azul', z: 'L', p: ['María Elena Sepúlveda'], h: [
          { t: 'Coordinación sin dependencia · HDS y SSMO', c: 'lila', lat: true, z: 'M', p: ['Subdirecciones HDS', 'Deptos. Control de Gestión, TIC, Logística y Operaciones SDA (Equipos Médicos, Alimentación, Ropería, Aseo, Vectores, REAS, Seguridad, Estacionamientos y Mantención)', 'Unidades de Equipos Médicos, Arquitectura y Procesos de Proyectos SSMO (apoyo)'] },
          { t: 'Coordinación sin dependencia · externa', c: 'lila', lat: true, z: 'M', p: ['Inspección Fiscal MOP', 'Subdirección de Concesiones INGER', 'Depto. Asociación Público-Privada · Div. Inversiones MINSAL'] },
          { t: 'Gestión administrativa', c: 'azul', z: 'M', p: ['Loreto Pérez'] },
          { t: 'Secretaría', c: 'azul', z: 'M', p: ['Katherine Arellano'] },
          { t: 'Comunicaciones', c: 'azul', z: 'M', q: 'Sin persona nombrada en el organigrama V.12-12' },
          { t: 'Coordinador de Servicios Concesionados', c: 'azul', z: 'M', p: ['Rodrigo Hermosilla'] },
          { t: 'Plan Piloto', c: 'verde', z: 'M', p: ['Meylin Canales'] },
          { t: 'Capacitación Equipamiento Médico', c: 'verde', z: 'M', p: ['Matías Pinto'] },
          { t: 'Revisión EMMC', c: 'verde', z: 'M', p: ['Costanza Poch'] },
          { t: 'Autorización Sanitaria', c: 'verde', z: 'M', p: ['Catherine Sepúlveda', 'Meylin Canales', 'Naifer Jaramillo', 'Javiera Flores'] },
          { t: 'Simulación Clínico Logística', c: 'durazno', z: 'M', p: ['Horacio Díaz', 'Soledad Carvajal (22 h)', 'Mariangel Melendo (22 h)', 'Edith Honores (22 h)', 'Angie Bernales (22 h)'] },
          { t: 'Prueba Equipamiento Médico y TIC', c: 'durazno', z: 'M', p: ['Matías Pinto', 'Manuel Navarro', 'Rodrigo Espinosa'] },
          { t: 'Traslado', c: 'durazno', z: 'M', p: ['Fernando Araya', 'Costanza Poch'] },
          { t: 'Gestión del Cambio', c: 'durazno', z: 'M', p: ['Javiera Pacheco'] }
        ]}
      ]
    },
    // frentes de la pizarra del 27-10 que no figuran en el organigrama V.12-12 (los que ahora están en la estructura salieron de aquí)
    transversales: [
      { t: 'Gestión documental', p: 'N. Jaramillo · T. Cataldo · V. Duque · K. Alfaro', c: 'azul', ok: 'Listo' },
      { t: 'Mesa de trabajo y manuales de uso', p: 'Javiera Pacheco · casilleros, residencia, auditorios', c: 'verde' },
      { t: 'Señalética', p: 'Catherine Sepúlveda', c: 'verde' },
      { t: 'Recepción instrumental quirúrgico', p: 'Matías Pinto', c: 'lila' },
      { t: 'Comité Estratégico de Gestión Clínica', p: 'Loreto Pérez', c: 'lila' }
    ],
    agenda: ['L–J 08:00 · Reunión diaria PM', 'Mié 10:00 · Traslado (Dirección)', 'Vie · Comité Estratégico'],
    notas: ['Desde la PSP (10-11-2026) lo formal va del Director a la Inspección Fiscal MOP (→ AIF → Concesionaria). El SSMO apoya con sus unidades de Equipos Médicos, Arquitectura y Procesos de Proyectos, sin dependencia.',
            'Después del traslado de pacientes, la unidad pasa a Subdirección de Concesiones e Inspección Sanitaria (ver la pestaña «Hospital concesionado»).',
            'Los frentes transversales son de la pizarra del 27-10 y no figuran en el organigrama V.12-12.']
  },

  // 01-12-2026: conducto post-PSP (el SSMO sale) + referente del hospital por servicio (mini organigrama de referentes del 30-11,
  // ~/Desktop/ClaudeCode/OrgConcesiones). Titular (ref) y subrogante (sub) confirmados por Matías el 01-12-2026.
  // e: ok = confirmado · pc = por confirmar · no = sin referente nombrado. Sin RUT.
  concesionado: {
    titulo: 'Hospital concesionado · relación contractual',
    sub: 'Conducto formal, quién conduce los servicios en el hospital y el referente de cada uno de los 14 servicios de la Sociedad Concesionaria (PAPS aprobados 2026)',
    corte: 'referentes titular y subrogante confirmados por Matías Pinto el 01-12-2026',
    conducto: [
      { t: 'HDS · Dirección', s: 'firma los ORD · Director (S)', p: 'Ing. Fernando Lacalle', c: 'azul' },
      { t: 'HDS · Unidad de Coordinación Técnica Proyecto HDS', s: 'Jefa e Inspectora Sanitaria', p: 'QF María Elena Sepúlveda', c: 'azul' },
      { t: 'MOP · Inspección Fiscal', s: 'Inspectora Fiscal', p: 'Paz Fuentes', c: 'lila' },
      { t: 'AIF · Asesoría a la Inspección Fiscal', s: 'C&D Ingeniería', c: 'lila' },
      { t: 'Sociedad Concesionaria (CSSO)', s: 'Consorcio de Salud Santiago Oriente', c: 'durazno' }
    ],
    nota: 'Desde la PSP (10-11-2026) el hospital se relaciona directo con la Inspección Fiscal: las materias formales van por ORD del Director, HDS → Inspección Fiscal → AIF → CSSO. El SSMO (Coordinación Técnica, F. Cid) ya no media en el conducto. Las consultas técnicas a la CSSO van con copia a la AIF.',
    coordinacion: [
      { t: 'Coordinador de Servicios Concesionados', s: 'Unidad de Coordinación Técnica Proyecto HDS', p: 'Ing. Rodrigo Hermosilla', c: 'azul' },
      { t: 'Plan piloto de los servicios', s: 'prueba en el edificio con la Concesionaria', p: 'EU Meylin Canales con Marisol Salvatierra', c: 'verde', punt: true }
    ],
    ramas: [
      { t: 'Servicios de apoyo (soft)', s: 'coordina el Depto. de Operaciones (SDA)', p: 'Jefa: Marisol Salvatierra', c: 'verde' },
      { t: 'Servicios básicos e infraestructura (hard)', s: 'Unidad de Mantención · Depto. de Informática · Unidad de Equipos Médicos (SDA)', p: 'Cristian Romero · Cynthia Soto · Mariana Bravo', c: 'azul' }
    ],
    categorias: [
      { t: 'Servicios básicos no clínicos de apoyo', c: 'verde', s: [
        { n: '01', t: 'Aseo y Limpieza General', sig: 'AS', dot: 'SC: 275 personas', ref: 'Ivania Wilenmann', cargo: 'Unidad de Medio Ambiente', sub: 'Tamara Catricura', subc: 'Jefa Unidad de Servicios Integrales', e: 'ok' },
        { n: '02', t: 'Gestión Integral de Residuos (REAS)', sig: 'RE', dot: 'SC: 15 (compartida con INGER)', ref: 'Ivania Wilenmann', cargo: 'Unidad de Medio Ambiente', sub: 'Tamara Catricura', subc: 'Jefa Unidad de Servicios Integrales', e: 'ok' },
        { n: '03', t: 'Control Sanitario de Vectores', sig: 'VE', dot: 'SC: 6 personas', ref: 'Ivania Wilenmann', cargo: 'Unidad de Medio Ambiente', sub: 'Tamara Catricura', subc: 'Jefa Unidad de Servicios Integrales', e: 'ok' },
        { n: '04', t: 'Gestión de Ropería', sig: 'RO', dot: 'SC: 32 (compartida con INGER)', ref: 'Tamara Catricura', cargo: 'Jefa Unidad de Servicios Integrales', sub: 'Ivania Wilenmann', subc: 'Unidad de Medio Ambiente', e: 'ok' },
        { n: '05', t: 'Alimentación de Pacientes y Funcionarios', sig: 'AL', dot: 'SC: 146 personas', ref: 'Carla Montesinos', cargo: 'Jefa Unidad de Alimentación', sub: 'Marcia Traslaviña', subc: 'Nutricionista · Unidad de Alimentación', e: 'ok' }
      ] },
      { t: 'Servicios básicos', c: 'azul', s: [
        { n: '06', t: 'Mantenimiento y Operación de la Infraestructura', sig: 'MOI', dot: 'SC: 64 personas', ref: 'Cristian Romero', cargo: 'Jefe Unidad de Mantención', sub: 'Tamara Catricura', subc: 'Jefa Unidad de Servicios Integrales', e: 'ok' },
        { n: '07', t: 'Adm. y Mantenimiento de Mobiliario No Clínico', sig: 'AMMNC', dot: 'SC: 5 personas', ref: 'Mariana Bravo', cargo: 'Jefa Unidad de Equipos Médicos', sub: 'Ivania Wilenmann', subc: 'Unidad de Medio Ambiente', e: 'ok' },
        { n: '08', t: 'Adquisición y Reposición de Mobiliario No Clínico', sig: 'ARMNC', dot: 'SC: 2 personas', ref: 'Mariana Bravo', cargo: 'Jefa Unidad de Equipos Médicos', sub: 'Ivania Wilenmann', subc: 'Unidad de Medio Ambiente', e: 'ok' }
      ] },
      { t: 'Servicios especiales obligatorios', c: 'durazno', s: [
        { n: '09', t: 'Cafetería', sig: 'CA', dot: 'SC: 11 personas', ref: 'Carla Montesinos', cargo: 'Jefa Unidad de Alimentación', sub: 'Marcia Traslaviña', subc: 'Nutricionista · Unidad de Alimentación', e: 'ok' },
        { n: '10', t: 'Seguridad y Vigilancia', sig: 'VI', dot: 'SC: 75 personas', ref: 'Tamara Catricura', cargo: 'Jefa Unidad de Servicios Integrales', sub: 'Ivania Wilenmann', subc: 'Unidad de Medio Ambiente', e: 'ok' },
        { n: '11', t: 'Estacionamiento de Funcionarios y Visitas', sig: 'ES', dot: 'SC: 1.474 plazas', ref: 'Tamara Catricura', cargo: 'Jefa Unidad de Servicios Integrales', sub: 'Ivania Wilenmann', subc: 'Unidad de Medio Ambiente', e: 'ok' },
        { n: '12', t: 'Adm. y Mantenimiento de Equipamiento Médico y Mobiliario Clínico', sig: 'AMEQM', dot: 'SC: 21 personas', ref: 'Mariana Bravo', cargo: 'Jefa Unidad de Equipos Médicos', sub: 'Ivania Wilenmann', subc: 'Unidad de Medio Ambiente', nota: 'Referente EMMC: Ing. Matías Pinto', e: 'ok' },
        { n: '13', t: 'Adquisición y Reposición de Equipamiento Médico y Mobiliario Clínico', sig: 'AREQM', dot: 'SC: 2 personas', ref: 'Mariana Bravo', cargo: 'Jefa Unidad de Equipos Médicos', sub: 'Ivania Wilenmann', subc: 'Unidad de Medio Ambiente', nota: 'Referente EMMC: Ing. Matías Pinto', e: 'ok' },
        { n: '14', t: 'Sistemas de Información e Infraestructura Tecnológica', sig: 'SIIT', dot: 'SC: 17 personas', ref: 'Cynthia Soto', cargo: 'Jefa Depto. de Informática', sub: 'Elías Becerra', subc: 'Encargado Infraestructura TI · Depto. de Informática', e: 'ok' }
      ] }
    ],
    // 12-12-2026 · organigrama V.12-12 de Rodrigo Hermosilla, láminas 2, 4-5 y 6
    post: {
      t: 'Después del traslado · Subdirección de Concesiones e Inspección Sanitaria (SDC)',
      jefe: { t: 'Subdirección de Concesiones (SDC)', s: 'depende del Director HDS', p: 'Subdirector e Inspector Sanitario', c: 'azul' },
      dep: [ { t: 'Secretaría', c: 'azul' }, { t: 'Analista Documental, SIC y Proyectos', c: 'azul' }, { t: 'Analista de Gestión del Cambio', s: '2027', c: 'azul' } ],
      coord: [ { t: 'Depto. TIC y Depto. de Operaciones SDA HDS', s: 'unidades de Equipos Médicos, Alimentación, Ropería, Aseo, Vectores, REAS, Seguridad, Estacionamientos y Mantención', c: 'verde', punt: true },
               { t: 'Inspección Fiscal MOP', c: 'lila', punt: true }, { t: 'Subdirección de Concesiones INGER', c: 'lila', punt: true } ],
      nota: 'Hasta que termine el traslado de pacientes, estas funciones y cargos dependen directamente de la Jefa de la Unidad de Coordinación Técnica e Inspectora Sanitaria del Proyecto HDS, QF María Elena Sepúlveda. Para la SDC se propone una organización muy reducida, que actúa en todos los servicios con los referentes y coordinadores de los Deptos. de Operaciones y TIC de la SDA.'
    },
    funciones: {
      t: 'Funciones del Inspector Sanitario',
      intro: 'Contraparte técnica y clínica del sector salud frente a la Inspección Fiscal del MOP y la Sociedad Concesionaria (creado por convenio MINSAL/Servicio de Salud–MOP; el contrato solo contempla al Inspector Fiscal).',
      ambitos: [
        { n: 1, t: 'Supervisión técnica y cumplimiento contractual', c: 'azul', items: ['Controlar el cumplimiento de las Bases de Licitación y los estándares sanitarios', 'Resguardar la pertinencia clínica (seguridad del paciente, IAAS, continuidad asistencial)'] },
        { n: 2, t: 'Contraparte del Inspector Fiscal del MOP', c: 'azul', items: ['Articulación interministerial', 'Informar incumplimientos y respaldar multas (solo el Inspector Fiscal las cursa)', 'Participar en el Comité de Coordinación de Explotación y las mesas técnicas'] },
        { n: 3, t: 'Servicios adicionales y contingencias', c: 'verde', items: ['Tramitar servicios no programados y adicionales', 'Coordinar los planes de continuidad ante fallas críticas'] },
        { n: 4, t: 'Monitoreo de desempeño y calidad', c: 'verde', items: ['Evaluar los niveles de servicio', 'Recepción y control del equipamiento médico y mobiliario clínico'] },
        { n: 5, t: 'Control presupuestario y gestión interna', c: 'durazno', items: ['Seguimiento financiero del contrato', 'Coordinación con la comunidad hospitalaria (jefes de servicio y unidades de apoyo)'] }
      ]
    },
    inger: {
      t: 'Referente · Subdirección de Concesiones e Inspección Sanitaria del INGER',
      jefe: { t: 'Subdirección de Concesiones INGER', p: 'Subdirectora e Inspectora Sanitaria', c: 'verde' },
      dep: [ { t: 'Unidad de operaciones · hard facilities', s: '4 personas: ingeniero biomédico, 2 ingenieros de ejecución y auxiliar de servicio', c: 'lila' },
             { t: 'Unidad de apoyo asistencial · soft facilities', s: '5 personas: enfermera jefe, enfermera, prevencionista de riesgos y 2 nutricionistas', c: 'lila' },
             { t: 'Unidad asesora de análisis estratégico y proyectos', s: '2 personas: ingeniero y arquitecto', c: 'lila' } ],
      nota: 'Información entregada por la Subdirectora de Concesiones e Inspectora Sanitaria del INGER (14-11-2026).'
    },
    fuentes: 'Referentes titular (A) y subrogante (B) definidos por Matías Pinto el 01-12-2026. Dotación de la Sociedad Concesionaria según los PAPS HDS 2026; cargos según la dotación y las firmas del correo institucional.'
  }
};
