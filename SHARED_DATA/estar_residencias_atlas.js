// Estar, Residencias y Salas de Reuniones (Atlas + matriz MNC)
// Generado desde estar_residencias_atlas.json por _DEV/build_shared_data.py — no editar a mano.
window.ESTAR_RESIDENCIAS = {
 "version": "2026-08-10 · Estar, Residencias y Salas de Reuniones según el Atlas",
 "fuente": "atlas_plantas.json (salas dibujadas) + mobiliario_nc.json (mobiliario) + recinto_pma_bim.json (puente BIM ↔ código de recinto) + pma_recintos_2026.json (servicio 2026)",
 "generado": "2026-08-10",
 "regla": "La lista de salas la define el Atlas; el mobiliario sale de la matriz MNC. Las cantidades son POR SALA: el total del bloque dividido por la cantidad de recintos iguales que declara la matriz.",
 "nota_fotografias": "Sin fotografías del mobiliario todavía.",
 "totales": {
  "servicios": 37,
  "salas": 221,
  "por_tipo": {
   "Reuniones": 65,
   "Estar": 94,
   "Residencia": 62
  },
  "con_mobiliario": 162,
  "enlace": {
   "servicio + tipo + piso": 30,
   "BIM": 128,
   "sin enlace": 48,
   "solo matriz": 15
  },
  "piezas": 1585,
  "bloques_matriz_sin_sala_en_atlas": 15
 },
 "servicios": [
  {
   "servicio_2026": "ADMINISTRACION",
   "pisos": [
    "P-1",
    "P1",
    "P4"
   ],
   "salas_por_tipo": {
    "Estar": 11,
    "Residencia": 18,
    "Reuniones": 19
   },
   "salas": [
    {
     "nombre_atlas": "Kitchenette",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "A.1.3",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 9
    },
    {
     "nombre_atlas": "Kitchenette",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "A.2.4.1",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "OIRS",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "OIRS",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "OIRS",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "OIRS",
     "bim": "H0980",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "SOME",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "ATENCION USUARIO",
     "bim": "H2687",
     "cod_mnc": "L.3.58.5.1",
     "enlace": "BIM",
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "MOA",
       "tipo_item": "KITCH.2",
       "nombre": "Kitchenette Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 1
    },
    {
     "nombre_atlas": "Admin 1",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "ADMINISTRACION",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Admin 2",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "ADMINISTRACION",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Kitchenette",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RRHH",
     "bim": "A0153",
     "cod_mnc": "L.2.57.7.1",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Kitchenette",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "L.1.56.6.3",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2.c",
       "nombre": "Kitchenet Corta",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "Kitchenette",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "L.1.56.8.5",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2.c",
       "nombre": "Kitchenet Corta",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "Med",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "JEFES MEDICOS",
     "bim": "A0322",
     "cod_mnc": "L.5.60.6.1",
     "enlace": "BIM",
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2.c",
       "nombre": "Kitchenette Corta",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "Resi 1",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1508",
     "cod_mnc": "M.2.63.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 9,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 18,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 9,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 10",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1491",
     "cod_mnc": "I.5.49.2.2",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Tecnólogos",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker funcionarios",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 11",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H2462",
     "cod_mnc": "I.5.49.2.3",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Paramédico",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker funcionarios",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 13",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1518",
     "cod_mnc": "I.5.49.2.3.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso (adicional)",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker funcionarios",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 14",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H2460",
     "cod_mnc": "I.5.49.2.3.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso (adicional)",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker funcionarios",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 15",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1513",
     "cod_mnc": "M.2.63.2",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso becado",
     "n_bloque": 5,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 10,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 5,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 16",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1511",
     "cod_mnc": "M.2.63.2",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso becado",
     "n_bloque": 5,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 10,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 5,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 17",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1512",
     "cod_mnc": "M.2.63.2",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso becado",
     "n_bloque": 5,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 10,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 5,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 18",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1490",
     "cod_mnc": "M.2.63.2",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso becado",
     "n_bloque": 5,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 10,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 5,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 19",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1510",
     "cod_mnc": "M.2.63.2",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso becado",
     "n_bloque": 5,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 10,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 5,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 5,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 2",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1507",
     "cod_mnc": "M.2.63.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 9,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 18,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 9,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 3",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1506",
     "cod_mnc": "M.2.63.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 9,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 18,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 9,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 4",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1501",
     "cod_mnc": "M.2.63.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 9,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 18,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 9,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 5",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1505",
     "cod_mnc": "M.2.63.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 9,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 18,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 9,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 6",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H1509",
     "cod_mnc": "M.2.63.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 9,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 18,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 9,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 7",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H2456",
     "cod_mnc": "M.2.63.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 9,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 18,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 9,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 8",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H2457",
     "cod_mnc": "M.2.63.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 9,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 18,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 9,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 9",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RESIDENCIAS",
     "bim": "H2458",
     "cod_mnc": "M.2.63.1",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 9,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 18,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 9,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 9,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Comite Asesores",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "DIRECCION",
     "bim": "A0003",
     "cod_mnc": "L.1.56.5.6",
     "enlace": "BIM",
     "nombre_pma": "Reuniones Comite asesores",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 16
    },
    {
     "nombre_atlas": "Jefes Medicos 1",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "JEFES MEDICOS",
     "bim": "A0325",
     "cod_mnc": "L.5.60.1.4",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 24,
       "cant": 12
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 19
    },
    {
     "nombre_atlas": "Jefes Medicos 3",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "JEFES MEDICOS",
     "bim": "A0795",
     "cod_mnc": "L.2.57.1.5",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 24,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 14
    },
    {
     "nombre_atlas": "Jefes Medicos 3",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "JEFES MEDICOS",
     "bim": "A0781",
     "cod_mnc": "L.5.60.1.4",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 24,
       "cant": 12
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 19
    },
    {
     "nombre_atlas": "RRHH",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RRHH",
     "bim": "A0795",
     "cod_mnc": "L.2.57.1.5",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 24,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 14
    },
    {
     "nombre_atlas": "Sala Reunion",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "JEFES MEDICOS",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Sala Reunion",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "RRHH",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Sala Reunion",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "ADMINISTRACION",
     "bim": "A0109",
     "cod_mnc": "L.1.56.8.4",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 6
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 9
    },
    {
     "nombre_atlas": "Sala Reunion",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "ADMINISTRACION",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Sala Reunion",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "ADMINISTRACION",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Sala Reunion",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "ADMINISTRACION",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "DIRECCION",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "DIRECCION",
     "bim": "A0013",
     "cod_mnc": "L.1.56.5.5",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150047",
       "nombre": "Mesa De Reunión 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "DIRECCION",
     "bim": "A0016",
     "cod_mnc": "L.1.56.9.3",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150047",
       "nombre": "Mesa De Reunión 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "DIRECCION",
     "bim": "A0370",
     "cod_mnc": "L.1.56.2.5a",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones (Sala de consejo Consultivo)",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 15
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": "ADMINISTRACION",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "L.1.56.2.5",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 19
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "L.1.56.7.4",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150047",
       "nombre": "Mesa De Reunión 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150.066.a",
       "nombre": "Pizarra 150 x 80 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 10
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "ADMINISTRACION",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "L.1.56.16.3",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150047",
       "nombre": "Mesa De Reunión 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150.066.a",
       "nombre": "Pizarra 150 x 80 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 10
    }
   ],
   "total_salas": 48,
   "con_mobiliario": 36,
   "piezas": 275
  },
  {
   "servicio_2026": "ALIVIO DEL DOLOR",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "Alivio Dolor",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "ALIVIO DEL DOLOR",
     "area_atlas": "ALIVIO DEL DOLOR",
     "bim": "",
     "cod_mnc": "A.23.3.1",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    }
   ],
   "total_salas": 1,
   "con_mobiliario": 1,
   "piezas": 11
  },
  {
   "servicio_2026": "ANATOMIA PATOLOGICA",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Anatomia Pat",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "ANATOMIA PATOLOGICA",
     "area_atlas": "ANATOMIA PATOLOGICA",
     "bim": "H0791",
     "cod_mnc": "I.2.46.2.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Anatomia Pat",
     "piso": "P-1",
     "tipo": "Reuniones",
     "servicio_2026": "ANATOMIA PATOLOGICA",
     "area_atlas": "ANATOMIA PATOLOGICA",
     "bim": "",
     "cod_mnc": "I.2.46.1.4",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 29
  },
  {
   "servicio_2026": "DERMATOLOGIA",
   "pisos": [
    "P3"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Dermatologia",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "DERMATOLOGIA",
     "area_atlas": "DERMATOLOGIA",
     "bim": "A0241",
     "cod_mnc": "A.17.4.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150041",
       "nombre": "Mesa Comedor 6 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 6,
       "cant": 6
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2.c",
       "nombre": "Kitchenette Corta",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Dermatologia",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "DERMATOLOGIA",
     "area_atlas": "DERMATOLOGIA",
     "bim": "A0283",
     "cod_mnc": "A.17.1.8",
     "enlace": "BIM",
     "nombre_pma": "Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 20
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 31
  },
  {
   "servicio_2026": "DIALISIS",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "Dialisis",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "DIALISIS",
     "area_atlas": "DIALISIS",
     "bim": "H0689",
     "cod_mnc": "A.19.4.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 9
    }
   ],
   "total_salas": 1,
   "con_mobiliario": 1,
   "piezas": 9
  },
  {
   "servicio_2026": "DROGUERIA",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Logistica",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "DROGUERIA",
     "area_atlas": "DROGUERIA",
     "bim": "H3077",
     "cod_mnc": "P.19.85.4.3",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Logistica",
     "piso": "P-1",
     "tipo": "Reuniones",
     "servicio_2026": "DROGUERIA",
     "area_atlas": "DROGUERIA",
     "bim": "H3072",
     "cod_mnc": "P.19.85.1.6",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "MNC",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MNC",
       "tipo_item": "150.074.a",
       "nombre": "Silla de visita sin apoyabrazo",
       "total_bloque": 10,
       "cant": 10
      },
      {
       "familia": "MNC",
       "tipo_item": "150.082.c",
       "nombre": "Televisor 75\"",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MNC",
       "tipo_item": "150.045.a",
       "nombre": "Mesa Reuniones 10 personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "EMMC",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "CDT",
       "nombre": "Impresora",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 15
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 1,
   "piezas": 15
  },
  {
   "servicio_2026": "ENDOSCOPIA",
   "pisos": [
    "P2"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "Endoscopia",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "ENDOSCOPIA",
     "area_atlas": "ENDOSCOPIA",
     "bim": "",
     "cod_mnc": "A.8.3.3",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    }
   ],
   "total_salas": 1,
   "con_mobiliario": 1,
   "piezas": 11
  },
  {
   "servicio_2026": "ESTERILIZACION",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Esterilizacion",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "ESTERILIZACION",
     "area_atlas": "ESTERILIZACION",
     "bim": "H1838",
     "cod_mnc": "J.1.50.2.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenette Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Esterilizacion",
     "piso": "P-1",
     "tipo": "Reuniones",
     "servicio_2026": "ESTERILIZACION",
     "area_atlas": "ESTERILIZACION",
     "bim": "H1339",
     "cod_mnc": "J.1.50.1.4",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 29
  },
  {
   "servicio_2026": "FARMACIA",
   "pisos": [
    "P1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "Farmacia Atencion Ambulatoria",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "FARMACIA",
     "area_atlas": "FARMACIA ABIERTA",
     "bim": "A0696",
     "cod_mnc": "A.25.2.3",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    }
   ],
   "total_salas": 1,
   "con_mobiliario": 1,
   "piezas": 11
  },
  {
   "servicio_2026": "FARMACIA ATENCION CERRADA",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 2,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Farmacia Cerrada",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "FARMACIA ATENCION CERRADA",
     "area_atlas": "FARMACIA HOSPITALIZADOS",
     "bim": "H1836",
     "cod_mnc": "K.3.54.2.3",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 8
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenette Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    },
    {
     "nombre_atlas": "Resi 1",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "FARMACIA ATENCION CERRADA",
     "area_atlas": "FARMACIA HOSPITALIZADOS",
     "bim": "H2753",
     "cod_mnc": "K.3.54.2.4",
     "enlace": "BIM",
     "nombre_pma": "Residencia Habitacion QF Turno Baño",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi 2",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "FARMACIA ATENCION CERRADA",
     "area_atlas": "FARMACIA HOSPITALIZADOS",
     "bim": "H2749",
     "cod_mnc": "K.3.54.2.4",
     "enlace": "BIM",
     "nombre_pma": "Residencia Habitacion QF Turno Baño",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Farmacia Cerrada",
     "piso": "P-1",
     "tipo": "Reuniones",
     "servicio_2026": "FARMACIA ATENCION CERRADA",
     "area_atlas": "FARMACIA HOSPITALIZADOS",
     "bim": "H1835",
     "cod_mnc": "K.3.54.1.5",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    }
   ],
   "total_salas": 4,
   "con_mobiliario": 4,
   "piezas": 42
  },
  {
   "servicio_2026": "FARMACIA MAGISTRAL",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "Farmacia Magistral",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "FARMACIA MAGISTRAL",
     "area_atlas": "FARMACIA RECETARIO MAGISTRAL IV",
     "bim": "H0058",
     "cod_mnc": "K.4.55.4.3",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenette Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 10
    }
   ],
   "total_salas": 1,
   "con_mobiliario": 1,
   "piezas": 10
  },
  {
   "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
   "pisos": [
    "P3",
    "P4"
   ],
   "salas_por_tipo": {
    "Estar": 28,
    "Residencia": 17,
    "Reuniones": 11
   },
   "salas": [
    {
     "nombre_atlas": "MQ 3-1",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H2317",
     "cod_mnc": "D.1.31.2.6",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 3-10",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1648",
     "cod_mnc": "D.3.33.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 9
    },
    {
     "nombre_atlas": "MQ 3-12",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H0369",
     "cod_mnc": "D.3.33.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 9
    },
    {
     "nombre_atlas": "MQ 3-2",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1608",
     "cod_mnc": "D.1.31.2.6",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 3-3",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H2297",
     "cod_mnc": "D.1.31.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 10
    },
    {
     "nombre_atlas": "MQ 3-4",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1597",
     "cod_mnc": "D.1.31.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 10
    },
    {
     "nombre_atlas": "MQ 3-5",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1624",
     "cod_mnc": "D.2.32.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "MQ 3-6",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H2429",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 3-7",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1041",
     "cod_mnc": "D.2.32.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "MQ 3-9",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1445",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-1",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-10",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-11",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-12",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-2",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-3",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-4",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-5",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-6",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-7",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-8",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-9",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4-10",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H1588",
     "cod_mnc": "D.6.36.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "MQ 4-12",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H0305",
     "cod_mnc": "D.6.36.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "MQ 4-3",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H2354",
     "cod_mnc": "D.4.34.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "MQ 4-4",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H1578",
     "cod_mnc": "D.4.34.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "MQ 4-5",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H0195",
     "cod_mnc": "D.5.35.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "MQ 4-7",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H1586",
     "cod_mnc": "D.5.35.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "MQ 3-11",
     "piso": "P3",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1830",
     "cod_mnc": "D.3.33.2.6",
     "enlace": "BIM",
     "nombre_pma": "Residencia Personal Enfermería",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": null
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Gama Media",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 0,
       "cant": 0
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "MQ 3-8",
     "piso": "P3",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1442",
     "cod_mnc": "D.2.32.2.6",
     "enlace": "BIM",
     "nombre_pma": "Residencia Personal Enfermería",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": null
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi MQ",
     "piso": "P3",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Resi MQ",
     "piso": "P3",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Resi MQ",
     "piso": "P3",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Resi MQ 1",
     "piso": "P3",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1047",
     "cod_mnc": "D.2.32.2.9",
     "enlace": "BIM",
     "nombre_pma": "Residencia Internistas",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi MQ 2",
     "piso": "P3",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1046",
     "cod_mnc": "D.2.32.2.8",
     "enlace": "BIM",
     "nombre_pma": "Residencia Becados",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi MQ 3",
     "piso": "P3",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1048",
     "cod_mnc": "D.2.32.2.10",
     "enlace": "BIM",
     "nombre_pma": "Residencia Médica",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "MQ 4-1",
     "piso": "P4",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H0166",
     "cod_mnc": "D.4.34.2.6",
     "enlace": "BIM",
     "nombre_pma": "Resid. Pers. Enfermería",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 4,
       "cant": 2
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "MQ 4-11",
     "piso": "P4",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H1797",
     "cod_mnc": "D.6.36.2.6",
     "enlace": "BIM",
     "nombre_pma": "Residencia Personal Enfermería",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": null
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "MQ 4-2",
     "piso": "P4",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H0167",
     "cod_mnc": "D.4.34.2.6",
     "enlace": "BIM",
     "nombre_pma": "Resid. Pers. Enfermería",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 4,
       "cant": 2
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "MQ 4-6",
     "piso": "P4",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H1584",
     "cod_mnc": "D.5.35.2.6",
     "enlace": "BIM",
     "nombre_pma": "Residencia Personal Enfermería",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 4,
       "cant": 2
      }
     ],
     "piezas": 4
    },
    {
     "nombre_atlas": "MQ 4-8",
     "piso": "P4",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H1404",
     "cod_mnc": "D.5.35.2.6",
     "enlace": "BIM",
     "nombre_pma": "Residencia Personal Enfermería",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 4,
       "cant": 2
      }
     ],
     "piezas": 4
    },
    {
     "nombre_atlas": "MQ 4-9",
     "piso": "P4",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H1403",
     "cod_mnc": "D.6.36.2.6",
     "enlace": "BIM",
     "nombre_pma": "Residencia Personal Enfermería",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": null
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "Resi MQ 1",
     "piso": "P4",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H0973",
     "cod_mnc": "D.5.35.2.9",
     "enlace": "BIM",
     "nombre_pma": "Residencia Internistas",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi MQ 2",
     "piso": "P4",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H0972",
     "cod_mnc": "D.5.35.2.8",
     "enlace": "BIM",
     "nombre_pma": "Residencia Becados",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi MQ 3",
     "piso": "P4",
     "tipo": "Residencia",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H0974",
     "cod_mnc": "D.5.35.2.10",
     "enlace": "BIM",
     "nombre_pma": "Residencia Médica",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "MQ 3",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "H1831",
     "cod_mnc": "D.3.33.2.4",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    },
    {
     "nombre_atlas": "MQ 3",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "MQ 4",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 3",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "D.1.31.2.4",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 19
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "D.2.32.2.4",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    },
    {
     "nombre_atlas": "MQ 4",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H2786",
     "cod_mnc": "D.6.36.2.4",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    },
    {
     "nombre_atlas": "MQ 4",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "",
     "cod_mnc": "D.4.34.2.4",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    },
    {
     "nombre_atlas": "MQ 4",
     "piso": "P4",
     "tipo": "Reuniones",
     "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
     "area_atlas": "HOSPITALIZACION MQ 4",
     "bim": "H0193",
     "cod_mnc": "D.5.35.2.4",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    }
   ],
   "total_salas": 56,
   "con_mobiliario": 32,
   "piezas": 282
  },
  {
   "servicio_2026": "HOSPITALIZACION PENSIONADO",
   "pisos": [
    "P3",
    "P4"
   ],
   "salas_por_tipo": {
    "Estar": 2,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "Pens 3",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION PENSIONADO",
     "area_atlas": "PENSIONADO 3",
     "bim": "H1020",
     "cod_mnc": "G.1.42.2.4",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Pens 4",
     "piso": "P4",
     "tipo": "Estar",
     "servicio_2026": "HOSPITALIZACION PENSIONADO",
     "area_atlas": "PENSIONADO 4",
     "bim": "H0068",
     "cod_mnc": "G.1.42.2.4",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 22
  },
  {
   "servicio_2026": "IMAGENOLOGIA",
   "pisos": [
    "P1"
   ],
   "salas_por_tipo": {
    "Estar": 2,
    "Residencia": 2,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Estar Imagenologia",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "IMAGENOLOGIA",
     "area_atlas": "IMAGENOLOGIA",
     "bim": "H1742",
     "cod_mnc": "I.3.47.3.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 10
    },
    {
     "nombre_atlas": "Estar Imagenologia",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "IMAGENOLOGIA",
     "area_atlas": "IMAGENOLOGIA",
     "bim": "H1845",
     "cod_mnc": "I.3.47.3.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 10
    },
    {
     "nombre_atlas": "Resi 1",
     "piso": "P1",
     "tipo": "Residencia",
     "servicio_2026": "IMAGENOLOGIA",
     "area_atlas": "IMAGENOLOGIA",
     "bim": "H1748",
     "cod_mnc": "I.3.47.3.2",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Tecnólogos",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 6
    },
    {
     "nombre_atlas": "Resi 2",
     "piso": "P1",
     "tipo": "Residencia",
     "servicio_2026": "IMAGENOLOGIA",
     "area_atlas": "IMAGENOLOGIA",
     "bim": "",
     "cod_mnc": "I.3.47.3.3",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Descanso Paramédico",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 6
    },
    {
     "nombre_atlas": "Imagenologia",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "IMAGENOLOGIA",
     "area_atlas": "IMAGENOLOGIA",
     "bim": "H1740",
     "cod_mnc": "I.3.47.2.7",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 19
    }
   ],
   "total_salas": 5,
   "con_mobiliario": 5,
   "piezas": 51
  },
  {
   "servicio_2026": "INFECTOLOGIA",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Infectologia",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "INFECTOLOGIA",
     "area_atlas": "INFECTOLOGIA",
     "bim": "",
     "cod_mnc": "A.18.3.1",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150052",
       "nombre": "Mesa Comedor 2 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Infectologia",
     "piso": "P-1",
     "tipo": "Reuniones",
     "servicio_2026": "INFECTOLOGIA",
     "area_atlas": "INFECTOLOGIA",
     "bim": "",
     "cod_mnc": "A.18.1.4",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 17
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 22
  },
  {
   "servicio_2026": "LABORATORIO CLINICO",
   "pisos": [
    "P-1",
    "PS1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 4,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Lab Clinico",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "LABORATORIO CLINICO",
     "area_atlas": "LABORATORIO CLINICO",
     "bim": "H1249",
     "cod_mnc": "I.1.45.2.1/45.2.2",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 8
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 16
    },
    {
     "nombre_atlas": "Resi 1",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "LABORATORIO CLINICO",
     "area_atlas": "LABORATORIO CLINICO",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Resi 2",
     "piso": "P-1",
     "tipo": "Residencia",
     "servicio_2026": "LABORATORIO CLINICO",
     "area_atlas": "LABORATORIO CLINICO",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Residencia",
     "piso": "PS1",
     "tipo": "Residencia",
     "servicio_2026": "LABORATORIO CLINICO",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "I.1.45.2.3",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Residencia",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150012",
       "nombre": "Cama",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 6
    },
    {
     "nombre_atlas": "Residencia Paramédico",
     "piso": "PS1",
     "tipo": "Residencia",
     "servicio_2026": "LABORATORIO CLINICO",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "I.1.45.2.4",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Residencia Paramédico",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150012",
       "nombre": "Cama",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker funcionarios",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 7
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P-1",
     "tipo": "Reuniones",
     "servicio_2026": "LABORATORIO CLINICO",
     "area_atlas": "LABORATORIO CLINICO",
     "bim": "",
     "cod_mnc": "I.1.45.1.6",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    }
   ],
   "total_salas": 6,
   "con_mobiliario": 4,
   "piezas": 47
  },
  {
   "servicio_2026": "MEDICINA FISICA Y REHABILITACION",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Med Fisica y Reab",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "MEDICINA FISICA Y REHABILITACION",
     "area_atlas": "MED FISICA Y REHABILITACION",
     "bim": "H0066",
     "cod_mnc": "A.15.3.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Med Fisica y Reab",
     "piso": "P-1",
     "tipo": "Reuniones",
     "servicio_2026": "MEDICINA FISICA Y REHABILITACION",
     "area_atlas": "MED FISICA Y REHABILITACION",
     "bim": "",
     "cod_mnc": "A.15.1.5",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 20
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 31
  },
  {
   "servicio_2026": "MEDICINA NUCLEAR",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Med Nuclear",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "MEDICINA NUCLEAR",
     "area_atlas": "MED NUCLEAR",
     "bim": "H1543",
     "cod_mnc": "I.4.48.3.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Sala Reunion",
     "piso": "P-1",
     "tipo": "Reuniones",
     "servicio_2026": "MEDICINA NUCLEAR",
     "area_atlas": "MED NUCLEAR",
     "bim": "",
     "cod_mnc": "I.4.48.2.6",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 29
  },
  {
   "servicio_2026": "NEUROLOGIA",
   "pisos": [
    "P3"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Neurologia",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "NEUROLOGIA",
     "area_atlas": "NEUROLOGIA",
     "bim": "A0783",
     "cod_mnc": "A.11.3.3",
     "enlace": "BIM",
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2.c",
       "nombre": "Kitchenette Corta",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "Neurologia",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "NEUROLOGIA",
     "area_atlas": "NEUROLOGIA",
     "bim": "A0477",
     "cod_mnc": "A.11.1.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Reunión (12p)",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 19
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 21
  },
  {
   "servicio_2026": "ODONTOLOGIA",
   "pisos": [
    "P3"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Odontologia",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "ODONTOLOGIA",
     "area_atlas": "ODONTOLOGIA",
     "bim": "A0122",
     "cod_mnc": "A.12.3.4",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2.c",
       "nombre": "Kitchenette Corta",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 9
    },
    {
     "nombre_atlas": "Odontologia",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "ODONTOLOGIA",
     "area_atlas": "ODONTOLOGIA",
     "bim": "H0393",
     "cod_mnc": "A.12.1.5",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 27
  },
  {
   "servicio_2026": "OFTALMOLOGIA",
   "pisos": [
    "P1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Oftalmologia",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "OFTALMOLOGIA",
     "area_atlas": "OFTALMOLOGIA",
     "bim": "",
     "cod_mnc": "A.13.6.3",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 9
    },
    {
     "nombre_atlas": "Oftalmologia",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "OFTALMOLOGIA",
     "area_atlas": "OFTALMOLOGIA",
     "bim": "",
     "cod_mnc": "A.13.1.11",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 19
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 28
  },
  {
   "servicio_2026": "ONCOLOGIA",
   "pisos": [
    "P2"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Quimio Amb",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "ONCOLOGIA",
     "area_atlas": "QUIMIO AMBULATORIA",
     "bim": "",
     "cod_mnc": "A.22.5.1",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 9
    },
    {
     "nombre_atlas": "Quimio Amb",
     "piso": "P2",
     "tipo": "Reuniones",
     "servicio_2026": "ONCOLOGIA",
     "area_atlas": "QUIMIO AMBULATORIA",
     "bim": "",
     "cod_mnc": "A.22.1.6",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 20
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 29
  },
  {
   "servicio_2026": "OTORRINOLARINGOLOGIA",
   "pisos": [
    "P3"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Otorrino",
     "piso": "P3",
     "tipo": "Estar",
     "servicio_2026": "OTORRINOLARINGOLOGIA",
     "area_atlas": "OTORRINOLARINGOLOGIA",
     "bim": "",
     "cod_mnc": "A.14.3.3",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2.c",
       "nombre": "Kitchenette Corta",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Otorrino",
     "piso": "P3",
     "tipo": "Reuniones",
     "servicio_2026": "OTORRINOLARINGOLOGIA",
     "area_atlas": "OTORRINOLARINGOLOGIA",
     "bim": "",
     "cod_mnc": "A.14.1.7",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reunión (12p)",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 20
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 31
  },
  {
   "servicio_2026": "PABELLON CENTRAL",
   "pisos": [
    "P1",
    "P2"
   ],
   "salas_por_tipo": {
    "Estar": 13,
    "Residencia": 0,
    "Reuniones": 11
   },
   "salas": [
    {
     "nombre_atlas": "Pab Historico B",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "B0041",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab Historicos A",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "B0038",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "PAB 1 - Enfermeria",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H2075",
     "cod_mnc": "C.2.28.3.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal M1",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150039",
       "nombre": "Mesa de Centro",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150076",
       "nombre": "Sillón 2 Cuerpos",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150041",
       "nombre": "Mesa Comedor 6 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 6,
       "cant": 6
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 16
    },
    {
     "nombre_atlas": "PAB 2 - TENS",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H2039",
     "cod_mnc": "C.1.27.3.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal M1",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150039",
       "nombre": "Mesa de Centro",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150041",
       "nombre": "Mesa Comedor 6 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150076",
       "nombre": "Sillón 2 Cuerpos",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 6,
       "cant": 6
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 16
    },
    {
     "nombre_atlas": "PAB 3 - Anestesia",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H2040",
     "cod_mnc": "C.1.27.3.2",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal M1",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150039",
       "nombre": "Mesa de Centro",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150076",
       "nombre": "Sillón 2 Cuerpos",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150041",
       "nombre": "Mesa Comedor 6 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 6,
       "cant": 6
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 15
    },
    {
     "nombre_atlas": "PAB 4 - Auxiliares",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H0085",
     "cod_mnc": "C.2.28.3.2",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal M2",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150039",
       "nombre": "Mesa de Centro",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150076",
       "nombre": "Sillón 2 Cuerpos",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 13
    },
    {
     "nombre_atlas": "Pab 07",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H0092",
     "cod_mnc": "C.1.27.6.3",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab 08",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H3040",
     "cod_mnc": "C.1.27.6.2",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab 09",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H0095",
     "cod_mnc": "C.1.27.6.3",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab 10",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H0516",
     "cod_mnc": "C.1.27.6.3",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab 11",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H0517",
     "cod_mnc": "C.1.27.6.2.TM",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab 12",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H3041",
     "cod_mnc": "C.1.27.6.3",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab 25 - Angio",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H0530",
     "cod_mnc": "C.4.30.2",
     "enlace": "BIM",
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Auditorio 1A",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "B0031",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Auditorio 1B",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "B0018",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Auditorio 2A",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "B0033",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Auditorio 2B",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "B0005",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Auditorio 3A",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "B0004",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Auditorio 4A",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "B0032",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab Historico",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "B0001",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab Historico A",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab Historico B",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pab Historico C",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PAB HISTORICO",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "Pabellon",
     "piso": "P2",
     "tipo": "Reuniones",
     "servicio_2026": "PABELLON CENTRAL",
     "area_atlas": "PABELLONES",
     "bim": "H0533",
     "cod_mnc": "C.0.27.0.4",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 20
    }
   ],
   "total_salas": 24,
   "con_mobiliario": 5,
   "piezas": 80
  },
  {
   "servicio_2026": "POLICLINICO CIRUGIA",
   "pisos": [
    "P2"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "Poli Cirugia",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "POLICLINICO CIRUGIA",
     "area_atlas": "CONSULTAS ESPECIALIDADES QUIRURGICAS",
     "bim": "",
     "cod_mnc": "A.6.3.3",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 9
    }
   ],
   "total_salas": 1,
   "con_mobiliario": 1,
   "piezas": 9
  },
  {
   "servicio_2026": "PROCURAMIENTO",
   "pisos": [
    "P1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "Procuramiento",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "PROCURAMIENTO",
     "area_atlas": "PROCURAMIENTO",
     "bim": "",
     "cod_mnc": "A.20.3.2",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 10
    }
   ],
   "total_salas": 1,
   "con_mobiliario": 1,
   "piezas": 10
  },
  {
   "servicio_2026": "PSIQUIATRIA AMBULATORIA",
   "pisos": [
    "P1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "Psiquiatria",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "PSIQUIATRIA AMBULATORIA",
     "area_atlas": "PSIQUIATRIA",
     "bim": "",
     "cod_mnc": "A.16.3.5",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    }
   ],
   "total_salas": 1,
   "con_mobiliario": 1,
   "piezas": 11
  },
  {
   "servicio_2026": "PSIQUIATRIA HOSPITALIZADOS (UHCIP)",
   "pisos": [
    "P1"
   ],
   "salas_por_tipo": {
    "Estar": 2,
    "Residencia": 2,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Psiquiatria",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "PSIQUIATRIA HOSPITALIZADOS (UHCIP)",
     "area_atlas": "HOSP PSIQUIATRIA",
     "bim": "H0782",
     "cod_mnc": "H.1.43.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150052",
       "nombre": "Mesa Comedor 2 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 8
    },
    {
     "nombre_atlas": "Psiquiatria",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "PSIQUIATRIA HOSPITALIZADOS (UHCIP)",
     "area_atlas": "HOSP PSIQUIATRIA",
     "bim": "H0132",
     "cod_mnc": "H.1.43.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150052",
       "nombre": "Mesa Comedor 2 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 8
    },
    {
     "nombre_atlas": "Resi 1",
     "piso": "P1",
     "tipo": "Residencia",
     "servicio_2026": "PSIQUIATRIA HOSPITALIZADOS (UHCIP)",
     "area_atlas": "HOSP PSIQUIATRIA",
     "bim": "H0770",
     "cod_mnc": "H.1.43.2.8",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi 2",
     "piso": "P1",
     "tipo": "Residencia",
     "servicio_2026": "PSIQUIATRIA HOSPITALIZADOS (UHCIP)",
     "area_atlas": "HOSP PSIQUIATRIA",
     "bim": "H0786",
     "cod_mnc": "H.1.43.2.8",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Reuniones Entrevista Circulación",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "PSIQUIATRIA HOSPITALIZADOS (UHCIP)",
     "area_atlas": "HOSP PSIQUIATRIA",
     "bim": "",
     "cod_mnc": "H.1.43.2.3",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    }
   ],
   "total_salas": 5,
   "con_mobiliario": 5,
   "piezas": 40
  },
  {
   "servicio_2026": "SERVICIO PSIQUIATRIA",
   "pisos": [
    "P1"
   ],
   "salas_por_tipo": {
    "Estar": 2,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Estar Personal Kitchenette",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "SERVICIO PSIQUIATRIA",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "H.2.44.1.5/44.3.4",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 10
    },
    {
     "nombre_atlas": "Sala Estar Pacientes",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "SERVICIO PSIQUIATRIA",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "H.2.44.5.4",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Sala Estar Pacientes",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150022",
       "nombre": "Estante Libros, Revistas, Papers",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150075",
       "nombre": "Sillón 1 Cuerpo",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150076",
       "nombre": "Sillón 2 Cuerpos",
       "total_bloque": 3,
       "cant": 3
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150.082.b",
       "nombre": "Televisor 55\"",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 10,
       "cant": 10
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150039",
       "nombre": "Mesa de Centro",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150023",
       "nombre": "Meson Apoyo Admisión",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150073",
       "nombre": "Silla Ergonometrica",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150094",
       "nombre": "Estación De Trabajo Simple",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60008",
       "nombre": "Computador Bajo Rendimiento con Ofimatica",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 25
    },
    {
     "nombre_atlas": "Sala Reuniones",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "SERVICIO PSIQUIATRIA",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "H.2.44.3.3",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 19
    }
   ],
   "total_salas": 3,
   "con_mobiliario": 3,
   "piezas": 54
  },
  {
   "servicio_2026": "TRASPLANTE",
   "pisos": [
    "P2"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Trasplantes",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "TRASPLANTE",
     "area_atlas": "TRASPLANTES",
     "bim": "A0908",
     "cod_mnc": "A.21.2.3",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Estar Personal",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Reuniones Estar",
     "piso": "P2",
     "tipo": "Reuniones",
     "servicio_2026": "TRASPLANTE",
     "area_atlas": "TRASPLANTES",
     "bim": "",
     "cod_mnc": "A.21.1.9",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 20
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 31
  },
  {
   "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
   "pisos": [
    "P2"
   ],
   "salas_por_tipo": {
    "Estar": 3,
    "Residencia": 6,
    "Reuniones": 2
   },
   "salas": [
    {
     "nombre_atlas": "Kitchenette",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": null,
     "bim": "",
     "cod_mnc": "F.0.38.1.9",
     "enlace": "solo matriz",
     "n_recintos_bloque": 1,
     "nombre_pma": "Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "UCI 1",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "H2215",
     "cod_mnc": "F.1.38.3.4",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "UCI 2",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "H1894",
     "cod_mnc": "F.2.39.2.4",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Resi 1",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "H2197",
     "cod_mnc": "F.1.38.3.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 6
    },
    {
     "nombre_atlas": "Resi 2",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "H2194",
     "cod_mnc": "F.1.38.3.5",
     "enlace": "BIM",
     "nombre_pma": "Residencia Médica",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 3",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "H1993",
     "cod_mnc": "F.2.39.2.5",
     "enlace": "BIM",
     "nombre_pma": "Residencia Médica",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 6
    },
    {
     "nombre_atlas": "Resi 4",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "H2628",
     "cod_mnc": "F.2.39.2.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 3,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 3,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi 5",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "H1902",
     "cod_mnc": "F.2.39.2.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 3,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 3,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi 6",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "H1992",
     "cod_mnc": "F.2.39.2.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 3,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 3,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "UCI 1",
     "piso": "P2",
     "tipo": "Reuniones",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "",
     "cod_mnc": null,
     "enlace": null,
     "nombre_pma": "",
     "n_bloque": null,
     "items": [],
     "piezas": 0
    },
    {
     "nombre_atlas": "UCI 2",
     "piso": "P2",
     "tipo": "Reuniones",
     "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
     "area_atlas": "UCI",
     "bim": "H0917",
     "cod_mnc": "F.0.38.1.5",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 24,
       "cant": 12
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": null
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 3,
       "cant": null
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 3,
       "cant": null
      }
     ],
     "piezas": 15
    }
   ],
   "total_salas": 11,
   "con_mobiliario": 10,
   "piezas": 65
  },
  {
   "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
   "pisos": [
    "P2"
   ],
   "salas_por_tipo": {
    "Estar": 2,
    "Residencia": 8,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "UTI 1",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H2657",
     "cod_mnc": "F.3.40.2.4",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "UTI 2",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H2151",
     "cod_mnc": "F.4.41.2.4",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Resi 1",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H2658",
     "cod_mnc": "F.3.40.2.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 3,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": null
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "Resi 2",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H2023",
     "cod_mnc": "F.3.40.2.5",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 3",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H2025",
     "cod_mnc": "F.3.40.2.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 3,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": null
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "Resi 4",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H1945",
     "cod_mnc": "F.3.40.2.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 3,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 4,
       "cant": null
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 2
    },
    {
     "nombre_atlas": "Resi 5",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H2164",
     "cod_mnc": "F.4.41.2.5",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso Médico",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 5
    },
    {
     "nombre_atlas": "Resi 6",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H2190",
     "cod_mnc": "F.4.41.2.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 3,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi 7",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H2170",
     "cod_mnc": "F.4.41.2.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 3,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Resi 8",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE CUIDADOS INTERMEDIOS (UTI)",
     "area_atlas": "UTI",
     "bim": "H2171",
     "cod_mnc": "F.4.41.2.6",
     "enlace": "BIM",
     "nombre_pma": "Sala Descanso UPC",
     "n_bloque": 3,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 3,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": null
      }
     ],
     "piezas": 3
    }
   ],
   "total_salas": 10,
   "con_mobiliario": 10,
   "piezas": 47
  },
  {
   "servicio_2026": "UNIDAD DE HEMATOLOGIA INTENSIVA (UHI)",
   "pisos": [
    "P2"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 1,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "UHI",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD DE HEMATOLOGIA INTENSIVA (UHI)",
     "area_atlas": "UHI",
     "bim": "H1459",
     "cod_mnc": "E.37.2.2.6",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Resi",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE HEMATOLOGIA INTENSIVA (UHI)",
     "area_atlas": "UHI",
     "bim": "H1460",
     "cod_mnc": "E.2.37.2.2.8",
     "enlace": "BIM",
     "nombre_pma": "Residencia Personal",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 4
    },
    {
     "nombre_atlas": "UHI",
     "piso": "P2",
     "tipo": "Reuniones",
     "servicio_2026": "UNIDAD DE HEMATOLOGIA INTENSIVA (UHI)",
     "area_atlas": "UHI",
     "bim": "H0596",
     "cod_mnc": "E.2.37.2.2.5",
     "enlace": "BIM",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150073",
       "nombre": "Silla Ergonometrica",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 15
    }
   ],
   "total_salas": 3,
   "con_mobiliario": 3,
   "piezas": 30
  },
  {
   "servicio_2026": "UNIDAD DE INTERMEDIO HEMATOLOGIA (UIH)",
   "pisos": [
    "P2"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 1,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "UHI",
     "piso": "P2",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD DE INTERMEDIO HEMATOLOGIA (UIH)",
     "area_atlas": "UIH",
     "bim": "H0619",
     "cod_mnc": "E.37.1.2.5",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Resi",
     "piso": "P2",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD DE INTERMEDIO HEMATOLOGIA (UIH)",
     "area_atlas": "UIH",
     "bim": "H0615",
     "cod_mnc": "E.1.37.1.2.6",
     "enlace": "BIM",
     "nombre_pma": "Residencia Personal",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "AR.1",
       "nombre": "Locker Funcionarios",
       "total_bloque": 2,
       "cant": 2
      }
     ],
     "piezas": 7
    },
    {
     "nombre_atlas": "UHI",
     "piso": "P2",
     "tipo": "Reuniones",
     "servicio_2026": "UNIDAD DE INTERMEDIO HEMATOLOGIA (UIH)",
     "area_atlas": "UIH",
     "bim": "H2661",
     "cod_mnc": "E.1.37.1.2.4",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Videoconferencia Grupal/ Telemedicina",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 19
    }
   ],
   "total_salas": 3,
   "con_mobiliario": 3,
   "piezas": 37
  },
  {
   "servicio_2026": "UNIDAD DE TRAUMA OCULAR (UTO)",
   "pisos": [
    "P1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 0
   },
   "salas": [
    {
     "nombre_atlas": "UTO",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD DE TRAUMA OCULAR (UTO)",
     "area_atlas": "UTO",
     "bim": "H0636",
     "cod_mnc": "B.26.12.3.3",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150041",
       "nombre": "Mesa Comedor 6 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 6,
       "cant": 6
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 13
    }
   ],
   "total_salas": 1,
   "con_mobiliario": 1,
   "piezas": 13
  },
  {
   "servicio_2026": "UNIDAD EMERGENCIA HOSPITALARIA (UEH)",
   "pisos": [
    "P1"
   ],
   "salas_por_tipo": {
    "Estar": 2,
    "Residencia": 1,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "Urgencias A",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD EMERGENCIA HOSPITALARIA (UEH)",
     "area_atlas": "EMERGENCIA",
     "bim": "H2091",
     "cod_mnc": "B.26.10.3",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Urgencias B",
     "piso": "P1",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD EMERGENCIA HOSPITALARIA (UEH)",
     "area_atlas": "EMERGENCIA",
     "bim": "H2092",
     "cod_mnc": "B.26.10.3",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 2,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 2,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 4,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 8,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 2,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "Resi",
     "piso": "P1",
     "tipo": "Residencia",
     "servicio_2026": "UNIDAD EMERGENCIA HOSPITALARIA (UEH)",
     "area_atlas": "EMERGENCIA",
     "bim": "",
     "cod_mnc": "B.26.10.10",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Residencia Personal",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150014",
       "nombre": "Camarote",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150058",
       "nombre": "Velador",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "Teléfono Estándar",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 3
    },
    {
     "nombre_atlas": "Urgencias",
     "piso": "P1",
     "tipo": "Reuniones",
     "servicio_2026": "UNIDAD EMERGENCIA HOSPITALARIA (UEH)",
     "area_atlas": "EMERGENCIA",
     "bim": "",
     "cod_mnc": "B.26.10.9",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala de Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150.074.a",
       "nombre": "Silla Visita sin apoya brazo",
       "total_bloque": 6,
       "cant": 6
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150048",
       "nombre": "Mesa De Reunión 6 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150.066.a",
       "nombre": "Pizarra 150 x 80 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150.082.a",
       "nombre": "Televisor 43\"",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "TI",
       "tipo_item": "-",
       "nombre": "TV 55\" + Soporte Muro",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    }
   ],
   "total_salas": 4,
   "con_mobiliario": 4,
   "piezas": 36
  },
  {
   "servicio_2026": "UNIDAD MEDICINA TRANSFUSIONAL (UMT)",
   "pisos": [
    "P-1"
   ],
   "salas_por_tipo": {
    "Estar": 1,
    "Residencia": 0,
    "Reuniones": 1
   },
   "salas": [
    {
     "nombre_atlas": "UMT",
     "piso": "P-1",
     "tipo": "Estar",
     "servicio_2026": "UNIDAD MEDICINA TRANSFUSIONAL (UMT)",
     "area_atlas": "UMT",
     "bim": "H1529",
     "cod_mnc": "I.5.49.2.1",
     "enlace": "BIM",
     "nombre_pma": "Estar Personal Kitchenette",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150040",
       "nombre": "Mesa Comedor 4 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150078",
       "nombre": "Sillón Reclinable",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150025",
       "nombre": "Silla Apilable",
       "total_bloque": 4,
       "cant": 4
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150036",
       "nombre": "Locker 1/2 Cuerpo Bloque De 10",
       "total_bloque": 2,
       "cant": 2
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150030",
       "nombre": "Frigobar",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "MOA",
       "tipo_item": "KITC.2",
       "nombre": "Kitchenet Completa",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 11
    },
    {
     "nombre_atlas": "UMT",
     "piso": "P-1",
     "tipo": "Reuniones",
     "servicio_2026": "UNIDAD MEDICINA TRANSFUSIONAL (UMT)",
     "area_atlas": "UMT",
     "bim": "",
     "cod_mnc": "I.5.49.1.7",
     "enlace": "servicio + tipo + piso",
     "nombre_pma": "Sala Reuniones",
     "n_bloque": 1,
     "items": [
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150045",
       "nombre": "Mesa De Reunión 12 Personas",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150065",
       "nombre": "Pizarra 200 x 120 cm.",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "Mobiliario No Clínico",
       "tipo_item": "150074",
       "nombre": "Silla Visita con apoya brazo",
       "total_bloque": 12,
       "cant": 12
      },
      {
       "familia": "Apoyo TI",
       "tipo_item": "60020",
       "nombre": "Notebook",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Pantalla AV",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Proyector",
       "total_bloque": 1,
       "cant": 1
      },
      {
       "familia": "CCDD",
       "tipo_item": "Sin cód.",
       "nombre": "Telon",
       "total_bloque": 1,
       "cant": 1
      }
     ],
     "piezas": 18
    }
   ],
   "total_salas": 2,
   "con_mobiliario": 2,
   "piezas": 29
  }
 ],
 "sin_sala_en_atlas": [
  {
   "rec_cod": "A.1.3",
   "tipo": "Estar",
   "recinto": "Kitchenette",
   "piso": "P1",
   "edificio": "HDS",
   "servicio_2026": "ADMINISTRACION",
   "servicio_2014": "Area Administrativa Centralizada Consultorios y Procedimientos",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150040",
     "nombre": "Mesa Comedor 4 Personas",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150025",
     "nombre": "Silla Apilable",
     "total_bloque": 4,
     "cant": 4
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150036",
     "nombre": "Locker 1/2 Cuerpo Bloque De 10",
     "total_bloque": 2,
     "cant": 2
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150030",
     "nombre": "Frigobar",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "MOA",
     "tipo_item": "KITC.2",
     "nombre": "Kitchenet Completa",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 9
  },
  {
   "rec_cod": "A.2.4.1",
   "tipo": "Estar",
   "recinto": "Kitchenette",
   "piso": "P1",
   "edificio": "HDS-AA",
   "servicio_2026": "ADMINISTRACION",
   "servicio_2014": "Servicio Atención al Paciente AA",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150030",
     "nombre": "Frigobar",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "MOA",
     "tipo_item": "KITC.2",
     "nombre": "Kitchenet Completa",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 2
  },
  {
   "rec_cod": "L.1.56.6.3",
   "tipo": "Estar",
   "recinto": "Kitchenette",
   "piso": "P4",
   "edificio": "HDS-AA",
   "servicio_2026": "ADMINISTRACION",
   "servicio_2014": "Dirección Hospital Salvador",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150030",
     "nombre": "Frigobar",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "MOA",
     "tipo_item": "KITC.2.c",
     "nombre": "Kitchenet Corta",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 2
  },
  {
   "rec_cod": "L.1.56.8.5",
   "tipo": "Estar",
   "recinto": "Kitchenette",
   "piso": "P4",
   "edificio": "HDS-AA",
   "servicio_2026": "ADMINISTRACION",
   "servicio_2014": "Dirección Hospital Salvador",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150030",
     "nombre": "Frigobar",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "MOA",
     "tipo_item": "KITC.2.c",
     "nombre": "Kitchenet Corta",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 2
  },
  {
   "rec_cod": "L.1.56.16.3",
   "tipo": "Reuniones",
   "recinto": "Sala Reuniones",
   "piso": "P4",
   "edificio": "HDS-AA",
   "servicio_2026": "ADMINISTRACION",
   "servicio_2014": "Dirección Hospital Salvador",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150047",
     "nombre": "Mesa De Reunión 4 Personas",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150074",
     "nombre": "Silla Visita con apoya brazo",
     "total_bloque": 4,
     "cant": 4
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150.066.a",
     "nombre": "Pizarra 150 x 80 cm.",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Pantalla AV",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Proyector",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Telon",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Apoyo TI",
     "tipo_item": "60020",
     "nombre": "Notebook",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 10
  },
  {
   "rec_cod": "L.1.56.2.5",
   "tipo": "Reuniones",
   "recinto": "Sala Reuniones",
   "piso": "P4",
   "edificio": "HDS-AA",
   "servicio_2026": "ADMINISTRACION",
   "servicio_2014": "Dirección Hospital Salvador",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150045",
     "nombre": "Mesa De Reunión 12 Personas",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150065",
     "nombre": "Pizarra 200 x 120 cm.",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150074",
     "nombre": "Silla Visita con apoya brazo",
     "total_bloque": 12,
     "cant": 12
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Pantalla AV",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Proyector",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Telon",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Apoyo TI",
     "tipo_item": "60020",
     "nombre": "Notebook",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "TI",
     "tipo_item": "-",
     "nombre": "Videoconferencia Grupal/ Telemedicina",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 19
  },
  {
   "rec_cod": "L.1.56.7.4",
   "tipo": "Reuniones",
   "recinto": "Sala Reuniones",
   "piso": "P4",
   "edificio": "HDS-AA",
   "servicio_2026": "ADMINISTRACION",
   "servicio_2014": "Dirección Hospital Salvador",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150047",
     "nombre": "Mesa De Reunión 4 Personas",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150074",
     "nombre": "Silla Visita con apoya brazo",
     "total_bloque": 4,
     "cant": 4
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150.066.a",
     "nombre": "Pizarra 150 x 80 cm.",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Pantalla AV",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Proyector",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Telon",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Apoyo TI",
     "tipo_item": "60020",
     "nombre": "Notebook",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 10
  },
  {
   "rec_cod": "D.1.31.2.4",
   "tipo": "Reuniones",
   "recinto": "Sala Reuniones",
   "piso": "P3",
   "edificio": "HDS-AC",
   "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
   "servicio_2014": "Hospitalización Unidad N°1 Doble",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150045",
     "nombre": "Mesa De Reunión 12 Personas",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150065",
     "nombre": "Pizarra 200 x 120 cm.",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150074",
     "nombre": "Silla Visita con apoya brazo",
     "total_bloque": 12,
     "cant": 12
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Pantalla AV",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Proyector",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Telon",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Apoyo TI",
     "tipo_item": "60020",
     "nombre": "Notebook",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "TI",
     "tipo_item": "-",
     "nombre": "TV 55\" + Soporte Muro",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 19
  },
  {
   "rec_cod": "D.2.32.2.4",
   "tipo": "Reuniones",
   "recinto": "Sala Reuniones",
   "piso": "P3",
   "edificio": "HDS-AC",
   "servicio_2026": "HOSPITALIZACION MEDICO QUIRURGICA",
   "servicio_2014": "Hospitalización Unidad N°2 Doble",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150045",
     "nombre": "Mesa De Reunión 12 Personas",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150065",
     "nombre": "Pizarra 200 x 120 cm.",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150074",
     "nombre": "Silla Visita con apoya brazo",
     "total_bloque": 12,
     "cant": 12
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Pantalla AV",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Proyector",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Telon",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Apoyo TI",
     "tipo_item": "60020",
     "nombre": "Notebook",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 18
  },
  {
   "rec_cod": "I.1.45.2.3",
   "tipo": "Residencia",
   "recinto": "Residencia",
   "piso": "PS1",
   "edificio": "HDS-AC",
   "servicio_2026": "LABORATORIO CLINICO",
   "servicio_2014": "Laboratorio",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150058",
     "nombre": "Velador",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150014",
     "nombre": "Camarote",
     "total_bloque": 2,
     "cant": 2
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150012",
     "nombre": "Cama",
     "total_bloque": 2,
     "cant": 2
    },
    {
     "familia": "TI",
     "tipo_item": "-",
     "nombre": "Teléfono Estándar",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 6
  },
  {
   "rec_cod": "I.1.45.2.4",
   "tipo": "Residencia",
   "recinto": "Residencia Paramédico",
   "piso": "PS1",
   "edificio": "HDS-AC",
   "servicio_2026": "LABORATORIO CLINICO",
   "servicio_2014": "Laboratorio",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150058",
     "nombre": "Velador",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150014",
     "nombre": "Camarote",
     "total_bloque": 2,
     "cant": 2
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150012",
     "nombre": "Cama",
     "total_bloque": 2,
     "cant": 2
    },
    {
     "familia": "TI",
     "tipo_item": "-",
     "nombre": "Teléfono Estándar",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "MOA",
     "tipo_item": "AR.1",
     "nombre": "Locker funcionarios",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 7
  },
  {
   "rec_cod": "H.2.44.1.5/44.3.4",
   "tipo": "Estar",
   "recinto": "Estar Personal Kitchenette",
   "piso": "P1",
   "edificio": "HDS-AC",
   "servicio_2026": "SERVICIO PSIQUIATRIA",
   "servicio_2014": "Hospital de Día Psquiátrico",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150036",
     "nombre": "Locker 1/2 Cuerpo Bloque De 10",
     "total_bloque": 2,
     "cant": 2
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150040",
     "nombre": "Mesa Comedor 4 Personas",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150078",
     "nombre": "Sillón Reclinable",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150025",
     "nombre": "Silla Apilable",
     "total_bloque": 4,
     "cant": 4
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150030",
     "nombre": "Frigobar",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "MOA",
     "tipo_item": "KITC.2",
     "nombre": "Kitchenet Completa",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 10
  },
  {
   "rec_cod": "H.2.44.5.4",
   "tipo": "Estar",
   "recinto": "Sala Estar Pacientes",
   "piso": "P1",
   "edificio": "HDS-AC",
   "servicio_2026": "SERVICIO PSIQUIATRIA",
   "servicio_2014": "Hospital de Día Psquiátrico",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150022",
     "nombre": "Estante Libros, Revistas, Papers",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150075",
     "nombre": "Sillón 1 Cuerpo",
     "total_bloque": 4,
     "cant": 4
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150076",
     "nombre": "Sillón 2 Cuerpos",
     "total_bloque": 3,
     "cant": 3
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150.082.b",
     "nombre": "Televisor 55\"",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150025",
     "nombre": "Silla Apilable",
     "total_bloque": 10,
     "cant": 10
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150039",
     "nombre": "Mesa de Centro",
     "total_bloque": 2,
     "cant": 2
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150023",
     "nombre": "Meson Apoyo Admisión",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150073",
     "nombre": "Silla Ergonometrica",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150094",
     "nombre": "Estación De Trabajo Simple",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Apoyo TI",
     "tipo_item": "60008",
     "nombre": "Computador Bajo Rendimiento con Ofimatica",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 25
  },
  {
   "rec_cod": "H.2.44.3.3",
   "tipo": "Reuniones",
   "recinto": "Sala Reuniones",
   "piso": "P1",
   "edificio": "HDS-AC",
   "servicio_2026": "SERVICIO PSIQUIATRIA",
   "servicio_2014": "Hospital de Día Psquiátrico",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150045",
     "nombre": "Mesa De Reunión 12 Personas",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150065",
     "nombre": "Pizarra 200 x 120 cm.",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150074",
     "nombre": "Silla Visita con apoya brazo",
     "total_bloque": 12,
     "cant": 12
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Pantalla AV",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Proyector",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "CCDD",
     "tipo_item": "Sin cód.",
     "nombre": "Telon",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "Apoyo TI",
     "tipo_item": "60020",
     "nombre": "Notebook",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "TI",
     "tipo_item": "-",
     "nombre": "Videoconferencia Grupal/ Telemedicina",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 19
  },
  {
   "rec_cod": "F.0.38.1.9",
   "tipo": "Estar",
   "recinto": "Kitchenette",
   "piso": "P2",
   "edificio": "HDS-AC",
   "servicio_2026": "UNIDAD DE CUIDADOS INTENSIVOS (UCI)",
   "servicio_2014": "Unidad Administrativa Central UPC",
   "n_recintos": 1,
   "items": [
    {
     "familia": "Mobiliario No Clínico",
     "tipo_item": "150030",
     "nombre": "Frigobar",
     "total_bloque": 1,
     "cant": 1
    },
    {
     "familia": "MOA",
     "tipo_item": "KITC.2",
     "nombre": "Kitchenet Completa",
     "total_bloque": 1,
     "cant": 1
    }
   ],
   "piezas_bloque": 2
  }
 ]
};
