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
    'Allyson Davis': 'TM', 'Carolina Rivera': 'Arq.', 'Andrés Villarroel': 'Adm. Púb.'
  },
  pm: {
    titulo: 'Puesta en Marcha · Nuevo HDS',
    sub: 'Organización acordada con el Director (reunión del equipo PM, 27-10-2026): cada rol con su persona · sobre la pizarra y el bosquejo en papel del 27-10',
    fases: [
      { n: 1, t: 'Pre-PSP', cuando: 'jun · jul · ago', c: 'azul', items: ['Planificación del Plan Piloto', 'Gestión documental (AS · ISP)', 'Capacitación general y específica (EMMC, mobiliario, servicios de apoyo)'] },
      { n: 2, t: 'PSP · Marcha blanca', cuando: '4 semanas', c: 'verde', items: ['Piloto: casos de uso y paciente ficticio', 'Autorización Sanitaria ✓ · ISP ✓', 'Simulacro de traslado (estrés)', 'Inspección conjunta → subsanación → recepción'] },
      { n: 3, t: 'Traslado', cuando: 'nov · 7 días', c: 'durazno', items: ['Modelo de Operación Dual Transitoria'] },
      { n: 4, t: 'Operativo', cuando: '', c: 'lila', items: ['Red AP-GC-O · financiamiento Gestión del Cambio'] }
    ],
    // árbol: cada nodo { t (rol), s (detalle), p (personas), c (color), q (por confirmar), h (hijos) }
    // 27-10-2026 · reunión del equipo PM (Minutas/2026-10-27_reunion-diaria-pm.md): María Elena Sepúlveda
    // coordinadora técnica de PM en espejo con Francisca Cid (SSMO); Catherine 100 % AS; TIC y Logística
    // salen de PM (pedido de F. Lacalle); PM se divide en ámbito clínico y administrativo-logístico.
    arbol: {
      t: 'SSMO', s: 'Servicio de Salud Metropolitano Oriente · Dirección del Servicio', c: 'navy',
      lado: { t: 'Coordinación Técnica SSMO', s: 'canal oficial: todo entra y sale por ella', c: 'azul', p: ['Francisca Cid'],
              q: 'Cargo de origen por confirmar: jefa del departamento de Planificación y Proyectos, dependiente del Subdirector Administrativo del SSMO, encomendada como coordinadora técnica del Director' },
      h: [
        { t: 'Hospital del Salvador', s: 'Director', c: 'navy', z: 'M', p: ['Dr. Jorge Zajjur Castro'], h: [
          { t: 'Coordinación Técnica de Puesta en Marcha', s: 'de director a director con la CT del SSMO', c: 'azul', z: 'M', p: ['María Elena Sepúlveda'], lat: true },
          { t: 'Ámbito clínico', s: 'frentes clínicos', c: 'verde', h: [
            { t: 'Autorización Sanitaria', s: 'SEREMI · ISP · cartera de prestaciones', c: 'verde', z: 'M', p: ['Catherine Sepúlveda (100 %)', 'Javiera Flores'] },
            { t: 'Equipamiento médico (EMMC)', s: 'existencias · subsanaciones · traslado', c: 'verde', z: 'M', p: ['Matías Pinto', 'Meylin Canales'] },
            { t: 'Plan Piloto (SCL)', s: 'enrolamiento y capacitación del piloto', c: 'verde', z: 'M', p: ['Javiera Pacheco', 'Horacio Díaz', 'Meylin Canales', 'Marisol Salvatierra'], q: 'Responsable único por definir (se trabaja en la presentación)' },
            { t: 'Plan de Traslado y poblamiento', s: 'programa de traslado · despoblamiento', c: 'verde', z: 'M', p: ['Fernando Araya', 'Costanza Poch'] },
            { t: 'Capacitación', s: 'general y específica', c: 'verde', z: 'M', p: ['C. Guerrero', 'Javi', 'Isabel Rojas', 'Matías Pinto'], q: 'Nombres de la pizarra: confirmar «Javi» y C. Guerrero' },
            { t: 'Cabida', s: 'quién trabaja dónde en el NHDS', c: 'verde', z: 'M', p: ['Loreto Pérez', 'Matías Pinto'] }
          ]},
          { t: 'Ámbito administrativo y logístico', s: 'con la Subdirección Administrativa', c: 'durazno', z: 'M', p: ['Rodrigo Hermosilla', 'Fernando Lacalle', 'Marisol Salvatierra'], h: [
            { t: 'Traslado de equipos propios y comodatos', s: 'con Mariana Bravo (SSMO)', c: 'durazno', z: 'M', p: ['Rodrigo Hermosilla', 'Matías Pinto'] },
            { t: 'Logística en terreno', s: 'racks · bodegas · oficinas', c: 'durazno', z: 'M', p: ['Rodrigo Espinoza'] },
            { t: 'Sociedad Concesionaria', s: 'servicios concesionados: seguridad, aseo, alimentación, ropería, esterilización', c: 'durazno', z: 'M', p: ['Marisol Salvatierra'], q: 'Responsable de los servicios concesionados por confirmar' }
          ]},
          { t: 'Subdirecciones', s: 'resuelven; PM facilita y coordina', c: 'lila', enFila: true, h: [
            { t: 'SDM · Médica', c: 'lila', p: ['Dr. Manuel Ramírez'] },
            { t: 'SDADT · Apoyo Dx y Terapéutico', c: 'lila', p: ['María Elena Sepúlveda'] },
            { t: 'SDGC · Gestión del Cuidado', c: 'lila', p: ['Lorena Encina'] },
            { t: 'SDGP · Gestión de Personas', c: 'lila', p: ['Andrés Villarroel'] },
            { t: 'SDA · Administrativa', s: 'TIC y Logística (salen de PM)', c: 'lila', p: ['Fernando Lacalle'] }
          ]}
        ]},
        { t: 'INGER', s: 'Instituto Nacional de Geriatría', c: 'navy' }
      ]
    },
    transversales: [
      { t: 'Comunicaciones', p: 'Martín Navarro · Javi', c: 'azul' },
      { t: 'Gestión documental', p: 'N. Jaramillo · T. Cataldo · V. Duque · K. Alfaro', c: 'azul', ok: 'Listo' },
      { t: 'Mesa de trabajo y manuales de uso', p: 'Javiera Pacheco · casilleros, residencia, auditorios', c: 'verde' },
      { t: 'Señalética', p: 'Catherine Sepúlveda', c: 'verde' },
      { t: 'Simulación de flujo clínico (SCL)', p: 'por definir', c: 'durazno' },
      { t: 'Revisión EMMC · MNC', p: 'Meylin Canales', c: 'durazno' },
      { t: 'Recepción instrumental quirúrgico', p: 'Matías Pinto', c: 'lila' },
      { t: 'Comité Estratégico de Gestión Clínica', p: 'Loreto Pérez', c: 'lila' }
    ],
    agenda: ['L–J 08:00 · Reunión diaria PM', 'Mié 10:00 · Traslado (Dirección)', 'Jue 29-10 · Equipamiento con F. Cid', 'Vie · Comité Estratégico'],
    notas: ['Lo oficial va de director a director: entra y sale por la Coordinación Técnica del SSMO (Francisca Cid) y la de Puesta en Marcha (María Elena Sepúlveda). Lo operativo sigue en el uno a uno (p. ej., con Felipe Rojas), siempre con copia a la coordinación técnica.', 'PM facilita y coordina; las decisiones las toman los subdirectores y el Director.']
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
    fuentes: 'Referentes titular (A) y subrogante (B) definidos por Matías Pinto el 01-12-2026. Dotación de la Sociedad Concesionaria según los PAPS HDS 2026; cargos según la dotación y las firmas del correo institucional.'
  }
};
