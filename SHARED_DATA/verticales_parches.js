// SHARED_DATA/verticales_parches.js — parches puntuales de ascensores/escaleras que el Atlas aplica UNA vez al abrirse
// (cabida_parches_vert en localStorage), solo en el piso indicado: no toca lo ajustado a mano en otros pisos.
// Se aplican en orden; un «agregar» cuyo id ya existe no se duplica.
window.VERTICALES_PARCHES = [
 {
  "id": "P5-ascensores-2026-09-28",
  "piso": "P5",
  "motivo": "Ascensores de P5 pedidos el 28-09-2026 (G1, G2, E1, J1, O1, V1) ubicados en el mismo ducto que en P4 (similitud por escaleras P4→P5, residuo 0,29 m); se quita el S que había quedado.",
  "quitar": [
   {
    "etq": "S",
    "familia": "asc"
   }
  ],
  "agregar": [
   {
    "id": "P5-sup-O1",
    "kind": "asc-S",
    "x": 7007.0,
    "y": 5566.3,
    "w": 121.8,
    "h": 105.8,
    "etq": "O1",
    "salida": "w",
    "salida_fuente": "piso inferior (P4)",
    "origen": "ducto de P4"
   },
   {
    "id": "P5-sup-J1",
    "kind": "asc-S",
    "x": 3491.8,
    "y": 5137.0,
    "w": 111.4,
    "h": 116.3,
    "etq": "J1",
    "salida": "s",
    "salida_fuente": "piso inferior (P4)",
    "origen": "ducto de P4"
   },
   {
    "id": "P5-sup-E1",
    "kind": "asc-S",
    "x": 1371.8,
    "y": 5272.1,
    "w": 105.8,
    "h": 135.4,
    "etq": "E1",
    "salida": "n",
    "salida_fuente": "piso inferior (P4)",
    "origen": "ducto de P4"
   },
   {
    "id": "P5-sup-G2",
    "kind": "asc-Pplus",
    "x": 3261.7,
    "y": 2220.3,
    "w": 122.5,
    "h": 149.1,
    "etq": "G2",
    "salida": "s",
    "salida_fuente": "piso inferior (P4)",
    "origen": "ducto de P4"
   },
   {
    "id": "P5-sup-G1",
    "kind": "asc-Pplus",
    "x": 3262.4,
    "y": 2579.8,
    "w": 119.7,
    "h": 146.3,
    "etq": "G1",
    "salida": "n",
    "salida_fuente": "piso inferior (P4)",
    "origen": "ducto de P4"
   },
   {
    "id": "P5-sup-V1",
    "kind": "asc-S",
    "x": 9056.7,
    "y": 8325.6,
    "w": 195.6,
    "h": 111.0,
    "etq": "V1",
    "salida": "w",
    "salida_fuente": "piso inferior (P4)",
    "origen": "ducto de P4"
   }
  ]
 },
 {
  "id": "relojes-ficha-2026-09-28",
  "piso": "P1",
  "motivo": "Relojes control ubicados a mano el 28-09-2026: se les completa la ficha del ORD SSMO 5040029-145 (N°, edificio, acceso, observación) por cercanía a su marca del oficio (0,1–3,0 m). No se mueven.",
  "completar": [
   {
    "id": "P1-st-1790618009358",
    "campos": {
     "n": 1,
     "edificio": "AA",
     "acceso": "Acceso Ambulantes CCEE",
     "obs": "2 lectores en el sector de circulación de la entrada, entre las mamparas de ingreso",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   },
   {
    "id": "P1-st-1790618008516",
    "campos": {
     "n": 2,
     "edificio": "AA",
     "acceso": "Acceso Ambulantes CCEE",
     "obs": "2 lectores en el sector de circulación de la entrada, entre las mamparas de ingreso",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   },
   {
    "id": "P1-st-1790617475510",
    "campos": {
     "n": 3,
     "edificio": "HDS",
     "acceso": "Acceso Visitas Hospitalización",
     "obs": "2 lectores en el sector de circulación de la entrada, entre las mamparas de ingreso",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   },
   {
    "id": "P1-st-1790617477949",
    "campos": {
     "n": 4,
     "edificio": "HDS",
     "acceso": "Acceso Visitas Hospitalización",
     "obs": "2 lectores en el sector de circulación de la entrada, entre las mamparas de ingreso",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   },
   {
    "id": "P1-st-1790616836615",
    "campos": {
     "n": 5,
     "edificio": "INGER",
     "acceso": "Acceso Visitas Hospitalización",
     "obs": "2 lectores en tabique bajo la escalera, en las cercanías al recinto 12.3.1",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   },
   {
    "id": "P1-st-1790616858731",
    "campos": {
     "n": 6,
     "edificio": "INGER",
     "acceso": "Acceso Visitas Hospitalización",
     "obs": "2 lectores en tabique bajo la escalera, en las cercanías al recinto 12.3.1",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   },
   {
    "id": "P1-st-1790618028910",
    "campos": {
     "n": 7,
     "edificio": "HDS",
     "acceso": "Acceso Urgencias Ambulantes",
     "obs": "1 lector en el sector de circulación de la entrada, entre las mamparas de ingreso",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   }
  ]
 },
 {
  "id": "relojes-ficha-2026-09-28-P-2",
  "piso": "P-2",
  "motivo": "Relojes control ubicados a mano el 28-09-2026: se les completa la ficha del ORD SSMO 5040029-145 (N°, edificio, acceso, observación) por cercanía a su marca del oficio (0,1–3,0 m). No se mueven.",
  "completar": [
   {
    "id": "P-2-st-1790616767432",
    "campos": {
     "n": 8,
     "edificio": "HDS / INGER",
     "acceso": "Circulación de ascensores PUB.1_NE.07 y PUB.2_NE.07",
     "obs": "1 lector fuera de los ascensores que conectan al piso 1, entre los accesos HDS e INGER",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   }
  ]
 },
 {
  "id": "relojes-ficha-2026-09-28-P-3",
  "piso": "P-3",
  "motivo": "Relojes control ubicados a mano el 28-09-2026: se les completa la ficha del ORD SSMO 5040029-145 (N°, edificio, acceso, observación) por cercanía a su marca del oficio (0,1–3,0 m). No se mueven.",
  "completar": [
   {
    "id": "P-3-st-1790616169475",
    "campos": {
     "n": 9,
     "edificio": "AA",
     "acceso": "Cercano a ascensor PUB.2_NP.01",
     "obs": "1 lector en el sector norponiente del estacionamiento, fuera de los ascensores",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   },
   {
    "id": "P-3-st-1790616126267",
    "campos": {
     "n": 10,
     "edificio": "HDS",
     "acceso": "Circulación de ascensor PUB.1_NE.05",
     "obs": "1 lector en el sector suroriente del estacionamiento, fuera de los ascensores",
     "origen": "ORD 5040029-145",
     "etq": "Rc"
    }
   }
  ]
 },
 {
  "id": "escaleras-numeradas-2026-09-28-P1",
  "piso": "P1",
  "motivo": "Número de escalera por hueco, igual en todos los pisos (poniente→oriente, norte→sur), _DEV/numera_escaleras.py. No mueve nada.",
  "completar": [
   {
    "id": "P1-nav-1785247193673_hed",
    "campos": {
     "etq": "1"
    }
   },
   {
    "id": "P1-nav-1785247167667_xav",
    "campos": {
     "etq": "2"
    }
   },
   {
    "id": "P1-nav-1785247061760_q0w",
    "campos": {
     "etq": "3"
    }
   },
   {
    "id": "P1-nav-1785247236791_19n",
    "campos": {
     "etq": "4"
    }
   },
   {
    "id": "P1-nav-1785247020007_qdw",
    "campos": {
     "etq": "5"
    }
   },
   {
    "id": "P1-nav-1785246916665_gy7",
    "campos": {
     "etq": "6"
    }
   },
   {
    "id": "P1-nav-1785247029976_0d1",
    "campos": {
     "etq": "7"
    }
   },
   {
    "id": "P1-st-1790603905651",
    "campos": {
     "etq": "9"
    }
   },
   {
    "id": "P1-nav-1785246893251_84n",
    "campos": {
     "etq": "10"
    }
   },
   {
    "id": "P1-nav-1785246843961_3bj",
    "campos": {
     "etq": "11"
    }
   },
   {
    "id": "P1-nav-1787053224185_5ja",
    "campos": {
     "etq": "12"
    }
   },
   {
    "id": "P1-nav-1785246761053_6y4",
    "campos": {
     "etq": "13"
    }
   },
   {
    "id": "P1-nav-1785246825728_0sn",
    "campos": {
     "etq": "14"
    }
   },
   {
    "id": "P1-nav-1785246756856_tvc",
    "campos": {
     "etq": "15"
    }
   },
   {
    "id": "P1-nav-1787053093445_i2y",
    "campos": {
     "etq": "16"
    }
   }
  ]
 },
 {
  "id": "escaleras-numeradas-2026-09-28-P2",
  "piso": "P2",
  "motivo": "Número de escalera por hueco, igual en todos los pisos (poniente→oriente, norte→sur), _DEV/numera_escaleras.py. No mueve nada.",
  "completar": [
   {
    "id": "P2-nav-1785786320373_bcy",
    "campos": {
     "etq": "1"
    }
   },
   {
    "id": "P2-nav-1785786331436_zic",
    "campos": {
     "etq": "2"
    }
   },
   {
    "id": "P2-nav-1785786356974_aye",
    "campos": {
     "etq": "3"
    }
   },
   {
    "id": "P2-nav-1785786387619_nk5",
    "campos": {
     "etq": "6"
    }
   },
   {
    "id": "P2-nav-1785786449305_2js",
    "campos": {
     "etq": "7"
    }
   },
   {
    "id": "P2-st-1790603958381",
    "campos": {
     "etq": "8"
    }
   },
   {
    "id": "P2-nav-1785786401316_c5c",
    "campos": {
     "etq": "10"
    }
   },
   {
    "id": "P2-nav-1785786437315_bu5",
    "campos": {
     "etq": "11"
    }
   },
   {
    "id": "P2-nav-1787055831197_ppf",
    "campos": {
     "etq": "12"
    }
   },
   {
    "id": "P2-nav-1785786414673_wkg",
    "campos": {
     "etq": "13"
    }
   },
   {
    "id": "P2-nav-1785786425886_hbq",
    "campos": {
     "etq": "14"
    }
   },
   {
    "id": "P2-nav-1787055821388_trl",
    "campos": {
     "etq": "16"
    }
   }
  ]
 },
 {
  "id": "escaleras-numeradas-2026-09-28-P-1",
  "piso": "P-1",
  "motivo": "Número de escalera por hueco, igual en todos los pisos (poniente→oriente, norte→sur), _DEV/numera_escaleras.py. No mueve nada.",
  "completar": [
   {
    "id": "P-1-nav-1785804807128_hzt",
    "campos": {
     "etq": "1"
    }
   },
   {
    "id": "P-1-nav-1785804817397_qon",
    "campos": {
     "etq": "2"
    }
   },
   {
    "id": "P-1-nav-1785804701998_kz8",
    "campos": {
     "etq": "3"
    }
   },
   {
    "id": "P-1-nav-1785804796743_47b",
    "campos": {
     "etq": "4"
    }
   },
   {
    "id": "P-1-nav-1785804713854_78u",
    "campos": {
     "etq": "5"
    }
   },
   {
    "id": "P-1-nav-1785804837906_6eh",
    "campos": {
     "etq": "6"
    }
   },
   {
    "id": "P-1-nav-1785804741486_1xh",
    "campos": {
     "etq": "7"
    }
   },
   {
    "id": "P-1-nav-1785804788914_wje",
    "campos": {
     "etq": "9"
    }
   },
   {
    "id": "P-1-nav-1785805129737_7vv",
    "campos": {
     "etq": "11"
    }
   },
   {
    "id": "P-1-nav-1787053321191_ogd",
    "campos": {
     "etq": "12"
    }
   },
   {
    "id": "P-1-nav-1785804756020_1ak",
    "campos": {
     "etq": "15"
    }
   },
   {
    "id": "P-1-nav-1787053310978_jt5",
    "campos": {
     "etq": "16"
    }
   }
  ]
 },
 {
  "id": "escaleras-numeradas-2026-09-28-P3",
  "piso": "P3",
  "motivo": "Número de escalera por hueco, igual en todos los pisos (poniente→oriente, norte→sur), _DEV/numera_escaleras.py. No mueve nada.",
  "completar": [
   {
    "id": "P3-nav-1785804141518_1nu",
    "campos": {
     "etq": "1"
    }
   },
   {
    "id": "P3-nav-1785804149969_9qm",
    "campos": {
     "etq": "2"
    }
   },
   {
    "id": "P3-nav-1785804159202_ea0",
    "campos": {
     "etq": "3"
    }
   },
   {
    "id": "P3-nav-1785804229021_sjv",
    "campos": {
     "etq": "6"
    }
   },
   {
    "id": "P3-nav-1785804181089_9ky",
    "campos": {
     "etq": "7"
    }
   },
   {
    "id": "P3-nav-1785804193143_ydw",
    "campos": {
     "etq": "11"
    }
   },
   {
    "id": "P3-nav-1787055882206_qa7",
    "campos": {
     "etq": "12"
    }
   },
   {
    "id": "P3-nav-1785804217765_ke1",
    "campos": {
     "etq": "13"
    }
   },
   {
    "id": "P3-nav-1785804208905_clp",
    "campos": {
     "etq": "14"
    }
   },
   {
    "id": "P3-nav-1787055872823_kti",
    "campos": {
     "etq": "16"
    }
   }
  ]
 },
 {
  "id": "escaleras-numeradas-2026-09-28-P4",
  "piso": "P4",
  "motivo": "Número de escalera por hueco, igual en todos los pisos (poniente→oriente, norte→sur), _DEV/numera_escaleras.py. No mueve nada.",
  "completar": [
   {
    "id": "P4-nav-1785798713881_g68",
    "campos": {
     "etq": "1"
    }
   },
   {
    "id": "P4-nav-1785798720838_g2c",
    "campos": {
     "etq": "2"
    }
   },
   {
    "id": "P4-nav-1785798729522_hns",
    "campos": {
     "etq": "3"
    }
   },
   {
    "id": "P4-nav-1785798747430_1ts",
    "campos": {
     "etq": "7"
    }
   },
   {
    "id": "P4-nav-1785798757921_93a",
    "campos": {
     "etq": "11"
    }
   },
   {
    "id": "P4-nav-1787057111170_7bt",
    "campos": {
     "etq": "12"
    }
   },
   {
    "id": "P4-nav-1785798785136_ju1",
    "campos": {
     "etq": "13"
    }
   },
   {
    "id": "P4-nav-1785798771131_g52",
    "campos": {
     "etq": "14"
    }
   },
   {
    "id": "P4-nav-1787057103701_0z8",
    "campos": {
     "etq": "16"
    }
   }
  ]
 },
 {
  "id": "escaleras-numeradas-2026-09-28-P-2",
  "piso": "P-2",
  "motivo": "Número de escalera por hueco, igual en todos los pisos (poniente→oriente, norte→sur), _DEV/numera_escaleras.py. No mueve nada.",
  "completar": [
   {
    "id": "P-2-plano-8",
    "campos": {
     "etq": "2"
    }
   },
   {
    "id": "P-2-plano-3",
    "campos": {
     "etq": "4"
    }
   },
   {
    "id": "P-2-plano-2",
    "campos": {
     "etq": "5"
    }
   },
   {
    "id": "P-2-plano-4",
    "campos": {
     "etq": "9"
    }
   },
   {
    "id": "P-2-plano-10",
    "campos": {
     "etq": "11"
    }
   },
   {
    "id": "P-2-plano-5",
    "campos": {
     "etq": "12"
    }
   },
   {
    "id": "P-2-plano-6",
    "campos": {
     "etq": "15"
    }
   },
   {
    "id": "P-2-plano-7",
    "campos": {
     "etq": "16"
    }
   }
  ]
 },
 {
  "id": "escaleras-numeradas-2026-09-28-P5",
  "piso": "P5",
  "motivo": "Número de escalera por hueco, igual en todos los pisos (poniente→oriente, norte→sur), _DEV/numera_escaleras.py. No mueve nada.",
  "completar": [
   {
    "id": "P5-plano-2",
    "campos": {
     "etq": "1"
    }
   },
   {
    "id": "P5-plano-1",
    "campos": {
     "etq": "3"
    }
   },
   {
    "id": "P5-plano-3",
    "campos": {
     "etq": "6"
    }
   },
   {
    "id": "P5-plano-4",
    "campos": {
     "etq": "7"
    }
   },
   {
    "id": "P5-plano-6",
    "campos": {
     "etq": "11"
    }
   },
   {
    "id": "P5-plano-5",
    "campos": {
     "etq": "12"
    }
   },
   {
    "id": "P5-plano-7",
    "campos": {
     "etq": "13"
    }
   }
  ]
 },
 {
  "id": "escaleras-numeradas-2026-09-28-P-3",
  "piso": "P-3",
  "motivo": "Número de escalera por hueco, igual en todos los pisos (poniente→oriente, norte→sur), _DEV/numera_escaleras.py. No mueve nada.",
  "completar": [
   {
    "id": "P-3-plano-1",
    "campos": {
     "etq": "2"
    }
   },
   {
    "id": "P-3-plano-2",
    "campos": {
     "etq": "4"
    }
   },
   {
    "id": "P-3-plano-3",
    "campos": {
     "etq": "5"
    }
   },
   {
    "id": "P-3-plano-4",
    "campos": {
     "etq": "9"
    }
   },
   {
    "id": "P-3-plano-5",
    "campos": {
     "etq": "15"
    }
   }
  ]
 },
 {
  "id": "ascensores-paradas-publico-2026-10-21-P1",
  "piso": "P1",
  "motivo": "F, K y P (núcleos N_E.02, N_E.03, N_E.05) paran en P1 según la señalética y no estaban dibujados. Posición por similitud con los ascensores comunes entre pisos (_DEV/ascensores/parche_paradas_publico.py).",
  "agregar": [
   {
    "id": "P1-par-F",
    "kind": "asc-G",
    "x": 3468.0,
    "y": 1695.0,
    "w": 181.0,
    "h": 163.0,
    "etq": "F",
    "salida": "e",
    "salida_fuente": "misma cabina en P-2",
    "origen": "parada de público según señalética (cruce 15-10-2026); ducto de P-2"
   },
   {
    "id": "P1-par-K",
    "kind": "asc-G",
    "x": 3394.0,
    "y": 6919.0,
    "w": 175.0,
    "h": 159.0,
    "etq": "K",
    "salida": "w",
    "salida_fuente": "misma cabina en P-2",
    "origen": "parada de público según señalética (cruce 15-10-2026); ducto de P-2"
   },
   {
    "id": "P1-par-P",
    "kind": "asc-G",
    "x": 9878.0,
    "y": 6921.0,
    "w": 171.0,
    "h": 152.0,
    "etq": "P",
    "salida": "e",
    "salida_fuente": "misma cabina en P-2",
    "origen": "parada de público según señalética (cruce 15-10-2026); ducto de P-2"
   }
  ]
 },
 {
  "id": "ascensores-paradas-publico-2026-10-21-P-1",
  "piso": "P-1",
  "motivo": "C1 y C2 (núcleo N_P.02) paran en P-1 según la señalética y no estaban dibujados. Posición por similitud con los ascensores comunes entre pisos (_DEV/ascensores/parche_paradas_publico.py).",
  "agregar": [
   {
    "id": "P-1-par-C2",
    "kind": "asc-G",
    "x": 327.6,
    "y": 6908.0,
    "w": 143.0,
    "h": 143.0,
    "etq": "C2",
    "salida": "e",
    "salida_fuente": "misma cabina en P1",
    "origen": "parada de público según señalética (cruce 15-10-2026); ducto de P1"
   },
   {
    "id": "P-1-par-C1",
    "kind": "asc-G",
    "x": 328.5,
    "y": 7056.0,
    "w": 145.0,
    "h": 139.0,
    "etq": "C1",
    "salida": "e",
    "salida_fuente": "misma cabina en P1",
    "origen": "parada de público según señalética (cruce 15-10-2026); ducto de P1"
   }
  ]
 },
 {
  "id": "escaleras-bim-2026-12-12-P-1",
  "piso": "P-1",
  "motivo": "BIM de cada escalera según el plano de Coordinación Mobiliario ARQ-PL-GEN-PS1-Ce-G-038 - Coordinación Mobiliario - CRA v.2.pdf (_DEV/build_escaleras_bim.py)",
  "completar": [
   {
    "id": "P-1-nav-1785804807128_hzt",
    "campos": {
     "bim": "A0629"
    }
   },
   {
    "id": "P-1-nav-1785805129737_7vv",
    "campos": {
     "bim": "H1213"
    }
   },
   {
    "id": "P-1-nav-1785804701998_kz8",
    "campos": {
     "bim": "A0631"
    }
   },
   {
    "id": "P-1-nav-1785804713854_78u",
    "campos": {
     "bim": "H1211"
    }
   },
   {
    "id": "P-1-nav-1785804817397_qon",
    "campos": {
     "bim": "A0630"
    }
   },
   {
    "id": "P-1-nav-1785804796743_47b",
    "campos": {
     "bim": "H1209"
    }
   },
   {
    "id": "P-1-nav-1785804788914_wje",
    "campos": {
     "bim": "H1215"
    }
   },
   {
    "id": "P-1-nav-1785804756020_1ak",
    "campos": {
     "bim": "H1204"
    }
   },
   {
    "id": "P-1-nav-1785804837906_6eh",
    "campos": {
     "bim": "H1210"
    }
   },
   {
    "id": "P-1-nav-1785804741486_1xh",
    "campos": {
     "bim": "H1212"
    }
   },
   {
    "id": "P-1-nav-1787053321191_ogd",
    "campos": {
     "bim": "I0582"
    }
   },
   {
    "id": "P-1-nav-1787053310978_jt5",
    "campos": {
     "bim": "I0485"
    }
   }
  ]
 },
 {
  "id": "escaleras-bim-2026-12-12-P-2",
  "piso": "P-2",
  "motivo": "BIM de cada escalera según el plano de Coordinación Mobiliario ARQ-PL-GEN-PS2-Ce-G-037 - Coordinación Mobiliario - CRA.pdf (_DEV/build_escaleras_bim.py)",
  "completar": [
   {
    "id": "P-2-plano-3",
    "campos": {
     "bim": "H3581"
    }
   },
   {
    "id": "P-2-plano-5",
    "campos": {
     "bim": "I0949"
    }
   },
   {
    "id": "P-2-plano-2",
    "campos": {
     "bim": "H3580"
    }
   },
   {
    "id": "P-2-plano-6",
    "campos": {
     "bim": "H3577"
    }
   },
   {
    "id": "P-2-plano-7",
    "campos": {
     "bim": "I0950"
    }
   },
   {
    "id": "P-2-plano-4",
    "campos": {
     "bim": "H3579"
    }
   },
   {
    "id": "P-2-plano-8",
    "campos": {
     "bim": "A1035"
    }
   },
   {
    "id": "P-2-plano-10",
    "campos": {
     "bim": "H3578"
    }
   }
  ]
 },
 {
  "id": "escaleras-bim-2026-12-12-P1",
  "piso": "P1",
  "motivo": "BIM de cada escalera según el plano de Coordinación Mobiliario ARQ-PL-GEN-P1-Ce-G-039  - Coordinación Mobiliario.pdf (_DEV/build_escaleras_bim.py)",
  "completar": [
   {
    "id": "P1-nav-1785246893251_84n",
    "campos": {
     "bim": "H1822"
    }
   },
   {
    "id": "P1-nav-1785247029976_0d1",
    "campos": {
     "bim": "H3089"
    }
   },
   {
    "id": "P1-nav-1785247193673_hed",
    "campos": {
     "bim": "A0633"
    }
   },
   {
    "id": "P1-nav-1787053224185_5ja",
    "campos": {
     "bim": "I0770"
    }
   },
   {
    "id": "P1-nav-1785246756856_tvc",
    "campos": {
     "bim": "H1219"
    }
   },
   {
    "id": "P1-nav-1785247236791_19n",
    "campos": {
     "bim": "H1216"
    }
   },
   {
    "id": "P1-nav-1785246843961_3bj",
    "campos": {
     "bim": "H1218"
    }
   },
   {
    "id": "P1-st-1790603905651",
    "campos": {
     "bim": "H1220"
    }
   },
   {
    "id": "P1-nav-1785247061760_q0w",
    "campos": {
     "bim": "A0635"
    }
   },
   {
    "id": "P1-nav-1785247020007_qdw",
    "campos": {
     "bim": "H1217"
    }
   },
   {
    "id": "P1-nav-1785246761053_6y4",
    "campos": {
     "bim": "H1222"
    }
   },
   {
    "id": "P1-nav-1785247167667_xav",
    "campos": {
     "bim": "A0634"
    }
   }
  ]
 },
 {
  "id": "escaleras-bim-2026-12-12-P2",
  "piso": "P2",
  "motivo": "BIM de cada escalera según el plano de Coordinación Mobiliario ARQ-PL-GEN-P2-Ce-G-040 - Coordinación Mobiliario.pdf (_DEV/build_escaleras_bim.py)",
  "completar": [
   {
    "id": "P2-nav-1785786331436_zic",
    "campos": {
     "bim": "A0637"
    }
   },
   {
    "id": "P2-nav-1785786356974_aye",
    "campos": {
     "bim": "A0638"
    }
   },
   {
    "id": "P2-nav-1785786320373_bcy",
    "campos": {
     "bim": "A0636"
    }
   },
   {
    "id": "P2-nav-1785786401316_c5c",
    "campos": {
     "bim": "H2666"
    }
   },
   {
    "id": "P2-nav-1785786414673_wkg",
    "campos": {
     "bim": "H2665"
    }
   },
   {
    "id": "P2-nav-1785786449305_2js",
    "campos": {
     "bim": "H1348"
    }
   },
   {
    "id": "P2-nav-1787055831197_ppf",
    "campos": {
     "bim": "I0489"
    }
   },
   {
    "id": "P2-nav-1787055821388_trl",
    "campos": {
     "bim": "I0490"
    }
   },
   {
    "id": "P2-nav-1785786425886_hbq",
    "campos": {
     "bim": "H1401"
    }
   },
   {
    "id": "P2-nav-1785786437315_bu5",
    "campos": {
     "bim": "H1225"
    }
   },
   {
    "id": "P2-nav-1785786387619_nk5",
    "campos": {
     "bim": "H1226"
    }
   }
  ]
 },
 {
  "id": "escaleras-bim-2026-12-12-P3",
  "piso": "P3",
  "motivo": "BIM de cada escalera según el plano de Coordinación Mobiliario ARQ-PL-GEN-P3-Ce-G-041 - Coordinación Mobiliario.pdf (_DEV/build_escaleras_bim.py)",
  "completar": [
   {
    "id": "P3-nav-1785804141518_1nu",
    "campos": {
     "bim": "A0640"
    }
   },
   {
    "id": "P3-nav-1785804149969_9qm",
    "campos": {
     "bim": "A0641"
    }
   },
   {
    "id": "P3-nav-1785804159202_ea0",
    "campos": {
     "bim": "A0642"
    }
   },
   {
    "id": "P3-nav-1787055882206_qa7",
    "campos": {
     "bim": "I0491"
    }
   },
   {
    "id": "P3-nav-1785804193143_ydw",
    "campos": {
     "bim": "H2775"
    }
   },
   {
    "id": "P3-nav-1785804181089_9ky",
    "campos": {
     "bim": "H2765"
    }
   },
   {
    "id": "P3-nav-1785804229021_sjv",
    "campos": {
     "bim": "H1227"
    }
   },
   {
    "id": "P3-nav-1787055872823_kti",
    "campos": {
     "bim": "I0492"
    }
   },
   {
    "id": "P3-nav-1785804217765_ke1",
    "campos": {
     "bim": "H1228"
    }
   },
   {
    "id": "P3-nav-1785804208905_clp",
    "campos": {
     "bim": "H1402"
    }
   }
  ]
 },
 {
  "id": "escaleras-bim-2026-12-12-P4",
  "piso": "P4",
  "motivo": "BIM de cada escalera según el plano de Coordinación Mobiliario ARQ-PL-GEN-P4-Ce-G-042 - Coordinación Mobiliario.pdf (_DEV/build_escaleras_bim.py)",
  "completar": [
   {
    "id": "P4-nav-1785798713881_g68",
    "campos": {
     "bim": "A0645"
    }
   },
   {
    "id": "P4-nav-1785798720838_g2c",
    "campos": {
     "bim": "A0646"
    }
   },
   {
    "id": "P4-nav-1785798729522_hns",
    "campos": {
     "bim": "A0647"
    }
   },
   {
    "id": "P4-nav-1785798771131_g52",
    "campos": {
     "bim": "H1230"
    }
   },
   {
    "id": "P4-nav-1787057111170_7bt",
    "campos": {
     "bim": "I0493"
    }
   },
   {
    "id": "P4-nav-1785798757921_93a",
    "campos": {
     "bim": "H2780"
    }
   },
   {
    "id": "P4-nav-1787057103701_0z8",
    "campos": {
     "bim": "I0494"
    }
   },
   {
    "id": "P4-nav-1785798747430_1ts",
    "campos": {
     "bim": "H2779"
    }
   },
   {
    "id": "P4-nav-1785798785136_ju1",
    "campos": {
     "bim": "H1229"
    }
   }
  ]
 },
 {
  "id": "escalera-P2-8a9-2026-12-15",
  "piso": "P2",
  "motivo": "Matías 15-12-2026: la escalera 8 de P2 es la salida de emergencia de Pabellón que baja a P1 por fuera del edificio; es la misma escalera 9 de P1. Solo cambia el número; no se mueve.",
  "completar": [
   {
    "id": "P2-st-1790603958381",
    "campos": {
     "etq": "9"
    }
   }
  ]
 },
 {
  "id": "puente-P1-bim-2026-12-21",
  "piso": "P1",
  "motivo": "Puente AA ↔ AC colocado por Matías el 21-12-2026: BIM A0616 (Circulaciones Generales) leído del plano. Solo escribe el BIM; no se mueve.",
  "completar": [
   {
    "id": "P1-st-1797901842745",
    "campos": {
     "bim": "A0616"
    }
   }
  ]
 },
 {
  "id": "puente-P2-bim-2026-12-21",
  "piso": "P2",
  "motivo": "Puente AA ↔ AC colocado por Matías el 21-12-2026: BIM A0836 (Circulaciones Generales) leído del plano. Solo escribe el BIM; no se mueve.",
  "completar": [
   {
    "id": "P2-st-1797901925122",
    "campos": {
     "bim": "A0836"
    }
   }
  ]
 },
 {
  "id": "puente-P3-bim-2026-12-21",
  "piso": "P3",
  "motivo": "Puente AA ↔ AC colocado por Matías el 21-12-2026: BIM A0617 (Circulaciones Generales) leído del plano. Solo escribe el BIM; no se mueve.",
  "completar": [
   {
    "id": "P3-st-1797901985356",
    "campos": {
     "bim": "A0617"
    }
   }
  ]
 },
 {
  "id": "puente-P4-bim-2026-12-21",
  "piso": "P4",
  "motivo": "Puente AA ↔ AC colocado por Matías el 21-12-2026: BIM A0618 (Circulaciones Generales) leído del plano. Solo escribe el BIM; no se mueve.",
  "completar": [
   {
    "id": "P4-st-1797902022136",
    "campos": {
     "bim": "A0618"
    }
   }
  ]
 },
 {
  "id": "rampa-P1-2026-12-22",
  "piso": "P1",
  "motivo": "Rampa vehicular dibujada por Matías el 22-12-2026 en dos tramos que se cruzaban en el quiebre: se unen en uno, bajada por la derecha y subida por la izquierda desde Av. Salvador hacia el edificio.",
  "unir": [
   [
    "P1-tr-1797939157326-91",
    "P1-tr-1797939194137-92"
   ]
  ]
 },
 {"id":"plazas-P3-R8-2026-12-28","piso":"P-3","motivo":"Número de cada plaza según la lámina R8 del 26-06-2026 (visto bueno de Matías, 28-12-2026). Solo cambia la etiqueta.","completar":[{"id":"P-3-nav-1790868499715_9g8","campos":{"etq":"3136"}},{"id":"P-3-nav-1790868499715_mxr","campos":{"etq":"3137"}},{"id":"P-3-nav-1790868499715_f3t","campos":{"etq":"3135"}},{"id":"P-3-nav-1790868499715_r4j","campos":{"etq":"3002"}},{"id":"P-3-nav-1790868499715_ak2","campos":{"etq":"3003"}},{"id":"P-3-nav-1790868499715_404","campos":{"etq":"3004"}},{"id":"P-3-nav-1790868499715_65w","campos":{"etq":"3005"}},{"id":"P-3-nav-1790868499715_41r","campos":{"etq":"3006"}},{"id":"P-3-nav-1790868499716_w3f","campos":{"etq":"3001"}},{"id":"P-3-nav-1790868499716_hlr","campos":{"etq":"3007"}},{"id":"P-3-nav-1790868499716_z3e","campos":{"etq":"3008"}},{"id":"P-3-nav-1790868499716_1nx","campos":{"etq":"3009"}},{"id":"P-3-nav-1790868499716_c1g","campos":{"etq":"3014"}},{"id":"P-3-nav-1790868499716_wly","campos":{"etq":"3013"}},{"id":"P-3-nav-1790868499716_jfh","campos":{"etq":"3010"}},{"id":"P-3-nav-1790868499716_jew","campos":{"etq":"3249"}},{"id":"P-3-nav-1790868499716_re5","campos":{"etq":"3248"}},{"id":"P-3-nav-1790868499716_kz1","campos":{"etq":"3247"}},{"id":"P-3-nav-1790868499716_q4o","campos":{"etq":"3252"}},{"id":"P-3-nav-1790868499716_6yj","campos":{"etq":"3251"}},{"id":"P-3-nav-1790868499716_4a1","campos":{"etq":"3250"}},{"id":"P-3-nav-1790868499716_vek","campos":{"etq":"3253"}},{"id":"P-3-nav-1790868499716_ti3","campos":{"etq":"3246"}},{"id":"P-3-nav-1790868499716_nbe","campos":{"etq":"3245"}},{"id":"P-3-nav-1790868499716_x6v","campos":{"etq":"3244"}},{"id":"P-3-nav-1790868499716_z9c","campos":{"etq":"3254"}},{"id":"P-3-nav-1790868499716_7ri","campos":{"etq":"3255"}},{"id":"P-3-nav-1790868499716_wml","campos":{"etq":"3242"}},{"id":"P-3-nav-1790868499716_x0k","campos":{"etq":"3243"}},{"id":"P-3-nav-1790868499716_b0c","campos":{"etq":"3256"}},{"id":"P-3-nav-1790868499716_s1w","campos":{"etq":"3257"}},{"id":"P-3-nav-1790868499716_q4c","campos":{"etq":"3241"}},{"id":"P-3-nav-1790868499716_xol","campos":{"etq":"3258"}},{"id":"P-3-nav-1790868499716_e63","campos":{"etq":"3305"}},{"id":"P-3-nav-1790868499716_azj","campos":{"etq":"3306"}},{"id":"P-3-nav-1790868499717_u96","campos":{"etq":"3304"}},{"id":"P-3-nav-1790868499717_tg4","campos":{"etq":"3240"}},{"id":"P-3-nav-1790868499717_8tp","campos":{"etq":"3259"}},{"id":"P-3-nav-1790868499717_d83","campos":{"etq":"3260"}},{"id":"P-3-nav-1790868499717_chj","campos":{"etq":"3239"}},{"id":"P-3-nav-1790868499717_wzg","campos":{"etq":"3238"}},{"id":"P-3-nav-1790868499717_05q","campos":{"etq":"3261"}},{"id":"P-3-nav-1790868499717_o89","campos":{"etq":"3262"}},{"id":"P-3-nav-1790868499717_ulv","campos":{"etq":"3237"}},{"id":"P-3-nav-1790868499717_gl0","campos":{"etq":"3236"}},{"id":"P-3-nav-1790868499717_t9f","campos":{"etq":"3235"}},{"id":"P-3-nav-1790868499717_q02","campos":{"etq":"3263"}},{"id":"P-3-nav-1790868499717_503","campos":{"etq":"3264"}},{"id":"P-3-nav-1790868499718_yg7","campos":{"etq":"3334"}},{"id":"P-3-nav-1790868499718_psg","campos":{"etq":"3333"}},{"id":"P-3-nav-1790868499718_t8t","campos":{"etq":"3299"}},{"id":"P-3-nav-1790868499718_g28","campos":{"etq":"3300"}},{"id":"P-3-nav-1790868499718_4wm","campos":{"etq":"3331"}},{"id":"P-3-nav-1790868499718_vlm","campos":{"etq":"3301"}},{"id":"P-3-nav-1790868499718_s81","campos":{"etq":"3330"}},{"id":"P-3-nav-1790868499718_d2f","campos":{"etq":"3329"}},{"id":"P-3-nav-1790868499718_rl8","campos":{"etq":"3328"}},{"id":"P-3-nav-1790868499718_j7x","campos":{"etq":"3303"}},{"id":"P-3-nav-1790868499718_m30","campos":{"etq":"3302"}},{"id":"P-3-nav-1790868499718_py0","campos":{"etq":"3327"}},{"id":"P-3-nav-1790868499718_ngf","campos":{"etq":"3326"}},{"id":"P-3-nav-1790868499718_b03","campos":{"etq":"3325"}},{"id":"P-3-nav-1790868499718_kgu","campos":{"etq":"3371"}},{"id":"P-3-nav-1790868499718_4qi","campos":{"etq":"3370"}},{"id":"P-3-nav-1790868499718_n50","campos":{"etq":"3369"}},{"id":"P-3-nav-1790868499718_1dy","campos":{"etq":"3368"}},{"id":"P-3-nav-1790868499718_rl5","campos":{"etq":"3367"}},{"id":"P-3-nav-1790868499718_v9r","campos":{"etq":"3366"}},{"id":"P-3-nav-1790868499718_7e0","campos":{"etq":"3365"}},{"id":"P-3-nav-1790868499718_9ba","campos":{"etq":"3364"}},{"id":"P-3-nav-1790868499718_g8e","campos":{"etq":"3363"}},{"id":"P-3-nav-1790868499718_l4d","campos":{"etq":"3362"}},{"id":"P-3-nav-1790868499718_6mq","campos":{"etq":"3127"}},{"id":"P-3-nav-1790868499718_3zu","campos":{"etq":"3126"}},{"id":"P-3-nav-1790868499718_hl1","campos":{"etq":"3125"}},{"id":"P-3-nav-1790868499718_0xq","campos":{"etq":"3124"}},{"id":"P-3-nav-1790868499718_lt0","campos":{"etq":"3123"}},{"id":"P-3-nav-1790868499718_7om","campos":{"etq":"3122"}},{"id":"P-3-nav-1790868499718_19p","campos":{"etq":"3128"}},{"id":"P-3-nav-1790868499718_8y7","campos":{"etq":"3129"}},{"id":"P-3-nav-1790868499718_htl","campos":{"etq":"3423"}},{"id":"P-3-nav-1790868499718_mtr","campos":{"etq":"3422"}},{"id":"P-3-nav-1790868499718_72l","campos":{"etq":"3427"}},{"id":"P-3-nav-1790868499718_2oe","campos":{"etq":"3428"}},{"id":"P-3-nav-1790868499719_s3x","campos":{"etq":"3429"}},{"id":"P-3-nav-1790868499719_gjv","campos":{"etq":"3421"}},{"id":"P-3-nav-1790868499719_k1t","campos":{"etq":"3392"}},{"id":"P-3-nav-1790868499719_u41","campos":{"etq":"3389"}},{"id":"P-3-nav-1790868499719_9w0","campos":{"etq":"3388"}},{"id":"P-3-nav-1790868499719_xx0","campos":{"etq":"3387"}},{"id":"P-3-nav-1790868499719_3ri","campos":{"etq":"3386"}},{"id":"P-3-nav-1790868499719_kc4","campos":{"etq":"3385"}},{"id":"P-3-nav-1790868499719_6ay","campos":{"etq":"3384"}},{"id":"P-3-nav-1790868499719_rmz","campos":{"etq":"3383"}},{"id":"P-3-nav-1790868499719_6q8","campos":{"etq":"3382"}},{"id":"P-3-nav-1790868499719_ayp","campos":{"etq":"3381"}},{"id":"P-3-nav-1790868499719_pf1","campos":{"etq":"3380"}},{"id":"P-3-nav-1790868499719_pya","campos":{"etq":"3605"}},{"id":"P-3-nav-1790868499719_71s","campos":{"etq":"3578"}},{"id":"P-3-nav-1790868499719_2an","campos":{"etq":"3579"}},{"id":"P-3-nav-1790868499719_5j5","campos":{"etq":"3580"}},{"id":"P-3-nav-1790868499719_p8p","campos":{"etq":"3581"}},{"id":"P-3-nav-1790868499719_196","campos":{"etq":"3582"}},{"id":"P-3-nav-1790868499719_70y","campos":{"etq":"3583"}},{"id":"P-3-nav-1790868499719_wb9","campos":{"etq":"3584"}},{"id":"P-3-nav-1790868499719_lcq","campos":{"etq":"3596"}},{"id":"P-3-nav-1790868499719_ymq","campos":{"etq":"3597"}},{"id":"P-3-nav-1790868499719_jo5","campos":{"etq":"3598"}},{"id":"P-3-nav-1790868499719_xi5","campos":{"etq":"3599"}},{"id":"P-3-nav-1790868499719_vmw","campos":{"etq":"3600"}},{"id":"P-3-nav-1790868499719_r8i","campos":{"etq":"3601"}},{"id":"P-3-nav-1790868499719_k2g","campos":{"etq":"3602"}},{"id":"P-3-nav-1790868499719_b0p","campos":{"etq":"3604"}},{"id":"P-3-nav-1790868499719_ul3","campos":{"etq":"3606"}},{"id":"P-3-nav-1790868499719_yls","campos":{"etq":"3577"}},{"id":"P-3-nav-1790868499719_h5q","campos":{"etq":"3576"}},{"id":"P-3-nav-1790868499719_zqk","campos":{"etq":"3607"}},{"id":"P-3-nav-1790868499719_afi","campos":{"etq":"3590"}},{"id":"P-3-nav-1790868499719_vbv","campos":{"etq":"3592"}},{"id":"P-3-nav-1790868499719_h9p","campos":{"etq":"3593"}},{"id":"P-3-nav-1790868499719_qma","campos":{"etq":""}},{"id":"P-3-nav-1790868499719_gtr","campos":{"etq":"3585"}},{"id":"P-3-nav-1790868499719_59i","campos":{"etq":"3586"}},{"id":"P-3-nav-1790868499719_64o","campos":{"etq":"3587"}},{"id":"P-3-nav-1790868499719_1dc","campos":{"etq":"3588"}},{"id":"P-3-nav-1790868499719_4ks","campos":{"etq":"3589"}},{"id":"P-3-nav-1790868499719_8d1","campos":{"etq":"3635"}},{"id":"P-3-nav-1790868499719_rmb","campos":{"etq":"3634"}},{"id":"P-3-nav-1790868499720_n24","campos":{"etq":"3633"}},{"id":"P-3-nav-1790868499720_h5l","campos":{"etq":"3631"}},{"id":"P-3-nav-1790868499720_xg5","campos":{"etq":""}},{"id":"P-3-nav-1790868499720_wfl","campos":{"etq":"3630"}},{"id":"P-3-nav-1790868499720_cni","campos":{"etq":"3629"}},{"id":"P-3-nav-1790868499720_ma3","campos":{"etq":"3628"}},{"id":"P-3-nav-1790868499720_hvh","campos":{"etq":"3627"}},{"id":"P-3-nav-1790868499720_03b","campos":{"etq":"3626"}},{"id":"P-3-nav-1790868499720_yjn","campos":{"etq":"3625"}},{"id":"P-3-nav-1790868499720_xi0","campos":{"etq":"3500"}},{"id":"P-3-nav-1790868499720_xig","campos":{"etq":"3499"}},{"id":"P-3-nav-1790868499720_jui","campos":{"etq":"3498"}},{"id":"P-3-nav-1790868499720_uyp","campos":{"etq":"3497"}},{"id":"P-3-nav-1790868499720_zp3","campos":{"etq":"3495"}},{"id":"P-3-nav-1790868499720_yci","campos":{"etq":"3496"}},{"id":"P-3-nav-1790868499720_9yl","campos":{"etq":"3494"}},{"id":"P-3-nav-1790868499720_v4l","campos":{"etq":"3491"}},{"id":"P-3-nav-1790868499720_38t","campos":{"etq":"3501"}},{"id":"P-3-nav-1790868499720_mqg","campos":{"etq":"3502"}},{"id":"P-3-nav-1790868499720_ahf","campos":{"etq":"3503"}},{"id":"P-3-nav-1790868499720_jlr","campos":{"etq":"3504"}},{"id":"P-3-nav-1790868499720_tq2","campos":{"etq":"3505"}},{"id":"P-3-nav-1790868499720_h02","campos":{"etq":"3506"}},{"id":"P-3-nav-1790868499720_mvk","campos":{"etq":"3507"}},{"id":"P-3-nav-1790868499720_9i5","campos":{"etq":"3508"}},{"id":"P-3-nav-1790868499720_zef","campos":{"etq":"3510"}},{"id":"P-3-nav-1790868499720_pbv","campos":{"etq":"3512"}},{"id":"P-3-nav-1790868499720_4xo","campos":{"etq":"3513"}},{"id":"P-3-nav-1790868499720_z3d","campos":{"etq":"3514"}},{"id":"P-3-nav-1790868499720_lfp","campos":{"etq":"3515"}},{"id":"P-3-nav-1790868499720_6n7","campos":{"etq":"3516"}},{"id":"P-3-nav-1790868499720_vaq","campos":{"etq":"3517"}},{"id":"P-3-nav-1790868499720_26e","campos":{"etq":"3518"}},{"id":"P-3-nav-1790868499720_7qk","campos":{"etq":"3519"}},{"id":"P-3-nav-1790868499720_0gn","campos":{"etq":"3562"}},{"id":"P-3-nav-1790868499720_61w","campos":{"etq":"3561"}},{"id":"P-3-nav-1790868499720_g3z","campos":{"etq":"3560"}},{"id":"P-3-nav-1790868499720_5ew","campos":{"etq":"3559"}},{"id":"P-3-nav-1790868499720_sgi","campos":{"etq":"3558"}},{"id":"P-3-nav-1790868499720_rto","campos":{"etq":"3557"}},{"id":"P-3-nav-1790868499720_dw0","campos":{"etq":"3556"}},{"id":"P-3-nav-1790868499720_rad","campos":{"etq":"3555"}},{"id":"P-3-nav-1790868499720_hlj","campos":{"etq":"3554"}},{"id":"P-3-nav-1790868499720_89z","campos":{"etq":"3553"}},{"id":"P-3-nav-1790868499720_3ag","campos":{"etq":"3552"}},{"id":"P-3-nav-1790868499720_j28","campos":{"etq":"3551"}},{"id":"P-3-nav-1790868499720_k5r","campos":{"etq":"3550"}},{"id":"P-3-nav-1790868499720_i1t","campos":{"etq":"3575"}},{"id":"P-3-nav-1790868499720_kwv","campos":{"etq":"3574"}},{"id":"P-3-nav-1790868499720_y41","campos":{"etq":"3608"}},{"id":"P-3-nav-1790868499720_zx8","campos":{"etq":"3609"}},{"id":"P-3-nav-1790868499720_0id","campos":{"etq":"3610"}},{"id":"P-3-nav-1790868499720_6gc","campos":{"etq":"3573"}},{"id":"P-3-nav-1790868499720_0j4","campos":{"etq":"3572"}},{"id":"P-3-nav-1790868499720_imm","campos":{"etq":"3611"}},{"id":"P-3-nav-1790868499720_asx","campos":{"etq":"3612"}},{"id":"P-3-nav-1790868499720_y8w","campos":{"etq":"3571"}},{"id":"P-3-nav-1790868499720_ebk","campos":{"etq":"3569"}},{"id":"P-3-nav-1790868499720_0f9","campos":{"etq":"3613"}},{"id":"P-3-nav-1790868499720_6qn","campos":{"etq":"3614"}},{"id":"P-3-nav-1790868499720_ke7","campos":{"etq":"3615"}},{"id":"P-3-nav-1790868499720_bzf","campos":{"etq":"3616"}},{"id":"P-3-nav-1790868499720_isp","campos":{"etq":"3617"}},{"id":"P-3-nav-1790868499720_noz","campos":{"etq":"3618"}},{"id":"P-3-nav-1790868499720_23g","campos":{"etq":"3619"}},{"id":"P-3-nav-1790868499720_4bc","campos":{"etq":"3511"}},{"id":"P-3-nav-1790868499720_1wm","campos":{"etq":"3563"}},{"id":"P-3-nav-1790868499720_u3r","campos":{"etq":"3564"}},{"id":"P-3-nav-1790868499720_7h3","campos":{"etq":"3565"}},{"id":"P-3-nav-1790868499720_7ak","campos":{"etq":"3566"}},{"id":"P-3-nav-1790868499720_9cq","campos":{"etq":"3567"}},{"id":"P-3-nav-1790868499720_dj2","campos":{"etq":"3568"}},{"id":"P-3-nav-1790868499720_f6u","campos":{"etq":"3521"}},{"id":"P-3-nav-1790868499720_n16","campos":{"etq":"3548"}},{"id":"P-3-nav-1790868499720_ti1","campos":{"etq":"3547"}},{"id":"P-3-nav-1790868499720_97r","campos":{"etq":"3546"}},{"id":"P-3-nav-1790868499720_cgk","campos":{"etq":"3522"}},{"id":"P-3-nav-1790868499720_lwv","campos":{"etq":"3523"}},{"id":"P-3-nav-1790868499720_lnc","campos":{"etq":"3545"}},{"id":"P-3-nav-1790868499720_lyd","campos":{"etq":"3544"}},{"id":"P-3-nav-1790868499720_0rw","campos":{"etq":"3543"}},{"id":"P-3-nav-1790868499720_gcr","campos":{"etq":"3525"}},{"id":"P-3-nav-1790868499720_jcf","campos":{"etq":"3524"}},{"id":"P-3-nav-1790868499720_k8f","campos":{"etq":"3526"}},{"id":"P-3-nav-1790868499720_s9n","campos":{"etq":"3541"}},{"id":"P-3-nav-1790868499720_ona","campos":{"etq":"3542"}},{"id":"P-3-nav-1790868499720_hbr","campos":{"etq":"3637"}},{"id":"P-3-nav-1790868499720_i3y","campos":{"etq":"3535"}},{"id":"P-3-nav-1790868499720_p64","campos":{"etq":"3530"}},{"id":"P-3-nav-1790868499720_hz9","campos":{"etq":"3531"}},{"id":"P-3-nav-1790868499720_toe","campos":{"etq":"3485"}},{"id":"P-3-nav-1790868499720_zpy","campos":{"etq":"3486"}},{"id":"P-3-nav-1790868499720_pim","campos":{"etq":"3489"}},{"id":"P-3-nav-1790868499720_7gf","campos":{"etq":"3488"}},{"id":"P-3-nav-1790868499720_wa5","campos":{"etq":"3404"}},{"id":"P-3-nav-1790868499720_cl1","campos":{"etq":"3445"}},{"id":"P-3-nav-1790868499720_dxt","campos":{"etq":"3035"}},{"id":"P-3-nav-1790868499720_pj5","campos":{"etq":"3087"}},{"id":"P-3-nav-1790868499720_vug","campos":{"etq":"3080"}},{"id":"P-3-nav-1790868499720_tkl","campos":{"etq":"3079"}},{"id":"P-3-nav-1790868499720_a42","campos":{"etq":"3011"}},{"id":"P-3-nav-1790868499720_fwa","campos":{"etq":"3012"}},{"id":"P-3-nav-1790868499720_pe4","campos":{"etq":"3078"}},{"id":"P-3-nav-1790868499720_vyz","campos":{"etq":"3089"}},{"id":"P-3-nav-1790868499720_70g","campos":{"etq":"3088"}},{"id":"P-3-nav-1790868499720_i3x","campos":{"etq":"3090"}},{"id":"P-3-nav-1790868499720_7b9","campos":{"etq":"3091"}},{"id":"P-3-nav-1790868499720_x1w","campos":{"etq":"3076"}},{"id":"P-3-nav-1790868499720_q46","campos":{"etq":"3077"}},{"id":"P-3-nav-1790868499720_iij","campos":{"etq":"3075"}},{"id":"P-3-nav-1790868499720_cov","campos":{"etq":"3092"}},{"id":"P-3-nav-1790868499720_cl9","campos":{"etq":"3074"}},{"id":"P-3-nav-1790868499720_qom","campos":{"etq":"3073"}},{"id":"P-3-nav-1790868499720_g7c","campos":{"etq":"3072"}},{"id":"P-3-nav-1790868499720_c4j","campos":{"etq":"3071"}},{"id":"P-3-nav-1790868499720_g4a","campos":{"etq":"3070"}},{"id":"P-3-nav-1790868499720_qvu","campos":{"etq":"3069"}},{"id":"P-3-nav-1790868499720_ao1","campos":{"etq":"3098"}},{"id":"P-3-nav-1790868499720_skl","campos":{"etq":"3097"}},{"id":"P-3-nav-1790868499720_qp2","campos":{"etq":"3096"}},{"id":"P-3-nav-1790868499720_s0w","campos":{"etq":"3095"}},{"id":"P-3-nav-1790868499720_rqi","campos":{"etq":"3094"}},{"id":"P-3-nav-1790868499720_62p","campos":{"etq":"3093"}},{"id":"P-3-nav-1790868499720_9o3","campos":{"etq":"3068"}},{"id":"P-3-nav-1790868499720_k6p","campos":{"etq":"3099"}},{"id":"P-3-nav-1790868499720_cir","campos":{"etq":"3067"}},{"id":"P-3-nav-1790868499720_7ne","campos":{"etq":"3100"}},{"id":"P-3-nav-1790868499720_qle","campos":{"etq":"3101"}},{"id":"P-3-nav-1790868499720_3v4","campos":{"etq":"3066"}},{"id":"P-3-nav-1790868499720_psj","campos":{"etq":"3065"}},{"id":"P-3-nav-1790868499720_mpk","campos":{"etq":"3102"}},{"id":"P-3-nav-1790868499720_3cr","campos":{"etq":"3177"}},{"id":"P-3-nav-1790868499720_elq","campos":{"etq":"3176"}},{"id":"P-3-nav-1790868499720_25y","campos":{"etq":"3082"}},{"id":"P-3-nav-1790868499720_2dz","campos":{"etq":"3083"}},{"id":"P-3-nav-1790868499720_h0h","campos":{"etq":"3175"}},{"id":"P-3-nav-1790868499720_ftl","campos":{"etq":"3178"}},{"id":"P-3-nav-1790868499720_4u3","campos":{"etq":"3110"}},{"id":"P-3-nav-1790868499720_3i9","campos":{"etq":"3057"}},{"id":"P-3-nav-1790868499720_f11","campos":{"etq":"3058"}},{"id":"P-3-nav-1790868499720_5ju","campos":{"etq":"3059"}},{"id":"P-3-nav-1790868499720_agx","campos":{"etq":"3060"}},{"id":"P-3-nav-1790868499720_rsw","campos":{"etq":"3061"}},{"id":"P-3-nav-1790868499720_uej","campos":{"etq":"3062"}},{"id":"P-3-nav-1790868499721_zim","campos":{"etq":"3063"}},{"id":"P-3-nav-1790868499721_eqr","campos":{"etq":"3064"}},{"id":"P-3-nav-1790868499721_hii","campos":{"etq":"3103"}},{"id":"P-3-nav-1790868499721_hlm","campos":{"etq":"3104"}},{"id":"P-3-nav-1790868499721_sel","campos":{"etq":"3105"}},{"id":"P-3-nav-1790868499721_6j5","campos":{"etq":"3106"}},{"id":"P-3-nav-1790868499721_r6y","campos":{"etq":"3107"}},{"id":"P-3-nav-1790868499721_0ay","campos":{"etq":"3108"}},{"id":"P-3-nav-1790868499721_0cb","campos":{"etq":"3109"}},{"id":"P-3-nav-1790868499721_uo2","campos":{"etq":"3024"}},{"id":"P-3-nav-1790868499721_jev","campos":{"etq":"3025"}},{"id":"P-3-nav-1790868499721_jhl","campos":{"etq":"3026"}},{"id":"P-3-nav-1790868499721_6nv","campos":{"etq":"3027"}},{"id":"P-3-nav-1790868499721_dt6","campos":{"etq":"3028"}},{"id":"P-3-nav-1790868499721_57m","campos":{"etq":"3029"}},{"id":"P-3-nav-1790868499721_aol","campos":{"etq":"3030"}},{"id":"P-3-nav-1790868499721_5t6","campos":{"etq":"3031"}},{"id":"P-3-nav-1790868499721_x1s","campos":{"etq":"3032"}},{"id":"P-3-nav-1790868499721_hud","campos":{"etq":"3033"}},{"id":"P-3-nav-1790868499721_jz7","campos":{"etq":"3034"}},{"id":"P-3-nav-1790868499721_8la","campos":{"etq":"3046"}},{"id":"P-3-nav-1790868499721_hew","campos":{"etq":"3117"}},{"id":"P-3-nav-1790868499721_1zq","campos":{"etq":"3036"}},{"id":"P-3-nav-1790868499721_ryj","campos":{"etq":"3037"}},{"id":"P-3-nav-1790868499721_jbl","campos":{"etq":"3038"}},{"id":"P-3-nav-1790868499721_ivk","campos":{"etq":"3039"}},{"id":"P-3-nav-1790868499721_dsr","campos":{"etq":"3040"}},{"id":"P-3-nav-1790868499721_o92","campos":{"etq":"3041"}},{"id":"P-3-nav-1790868499721_95a","campos":{"etq":"3042"}},{"id":"P-3-nav-1790868499721_4jz","campos":{"etq":"3043"}},{"id":"P-3-nav-1790868499721_oqg","campos":{"etq":"3044"}},{"id":"P-3-nav-1790868499721_fu5","campos":{"etq":"3045"}},{"id":"P-3-nav-1790868499721_oqo","campos":{"etq":"3121"}},{"id":"P-3-nav-1790868499721_zvc","campos":{"etq":"3120"}},{"id":"P-3-nav-1790868499721_ds9","campos":{"etq":"3119"}},{"id":"P-3-nav-1790868499721_k80","campos":{"etq":"3047"}},{"id":"P-3-nav-1790868499721_55w","campos":{"etq":"3048"}},{"id":"P-3-nav-1790868499721_gtz","campos":{"etq":"3049"}},{"id":"P-3-nav-1790868499721_abf","campos":{"etq":"3050"}},{"id":"P-3-nav-1790868499721_4w6","campos":{"etq":"3051"}},{"id":"P-3-nav-1790868499721_ljh","campos":{"etq":"3116"}},{"id":"P-3-nav-1790868499721_q13","campos":{"etq":"3118"}},{"id":"P-3-nav-1790868499721_t7u","campos":{"etq":"3115"}},{"id":"P-3-nav-1790868499721_wde","campos":{"etq":"3114"}},{"id":"P-3-nav-1790868499721_ili","campos":{"etq":"3113"}},{"id":"P-3-nav-1790868499721_ubr","campos":{"etq":"3112"}},{"id":"P-3-nav-1790868499721_p4f","campos":{"etq":"3111"}},{"id":"P-3-nav-1790868499721_y67","campos":{"etq":"3056"}},{"id":"P-3-nav-1790868499721_m33","campos":{"etq":"3055"}},{"id":"P-3-nav-1790868499721_3vj","campos":{"etq":"3054"}},{"id":"P-3-nav-1790868499721_i1y","campos":{"etq":"3053"}},{"id":"P-3-nav-1790868499721_upl","campos":{"etq":"3052"}},{"id":"P-3-nav-1790868499721_odj","campos":{"etq":"3022"}},{"id":"P-3-nav-1790868499721_lbk","campos":{"etq":"3021"}},{"id":"P-3-nav-1790868499721_6mj","campos":{"etq":"3020"}},{"id":"P-3-nav-1790868499721_4sx","campos":{"etq":"3019"}},{"id":"P-3-nav-1790868499721_g7v","campos":{"etq":"3018"}},{"id":"P-3-nav-1790868499721_up4","campos":{"etq":"3017"}},{"id":"P-3-nav-1790868499721_hf6","campos":{"etq":"3016"}},{"id":"P-3-nav-1790868499721_azp","campos":{"etq":"3015"}},{"id":"P-3-nav-1790868499721_nvb","campos":{"etq":"3086"}},{"id":"P-3-nav-1790868499721_a9y","campos":{"etq":"3132"}},{"id":"P-3-nav-1790868499721_nud","campos":{"etq":"3133"}},{"id":"P-3-nav-1790868499721_nsf","campos":{"etq":"3134"}},{"id":"P-3-nav-1790868499721_neo","campos":{"etq":"3533"}},{"id":"P-3-nav-1790868499721_jah","campos":{"etq":"3620"}},{"id":"P-3-nav-1790868499721_lx5","campos":{"etq":"3621"}},{"id":"P-3-nav-1790868499721_m57","campos":{"etq":""}},{"id":"P-3-nav-1790868499721_awp","campos":{"etq":"3622"}},{"id":"P-3-nav-1790868499721_0q4","campos":{"etq":"3623"}},{"id":"P-3-nav-1790868499721_sl1","campos":{"etq":"3624"}},{"id":"P-3-nav-1790868499721_602","campos":{"etq":"3638"}},{"id":"P-3-nav-1790868499721_pl2","campos":{"etq":"3639"}},{"id":"P-3-nav-1790868499721_ti9","campos":{"etq":"3640"}},{"id":"P-3-nav-1790868499721_a7u","campos":{"etq":"3641"}},{"id":"P-3-nav-1790868499721_a9j","campos":{"etq":"3642"}},{"id":"P-3-nav-1790868499721_u6d","campos":{"etq":"3643"}},{"id":"P-3-nav-1790868499721_2eh","campos":{"etq":"3644"}},{"id":"P-3-nav-1790868499721_sue","campos":{"etq":"3645"}},{"id":"P-3-nav-1790868499721_nqa","campos":{"etq":"3647"}},{"id":"P-3-nav-1790868499721_ayd","campos":{"etq":"3651"}},{"id":"P-3-nav-1790868499721_2p8","campos":{"etq":"3650"}},{"id":"P-3-nav-1790868499721_x9d","campos":{"etq":"3649"}},{"id":"P-3-nav-1790868499721_wbq","campos":{"etq":"3648"}},{"id":"P-3-nav-1790868499721_qet","campos":{"etq":"3653"}},{"id":"P-3-nav-1790868499721_pd5","campos":{"etq":"3654"}},{"id":"P-3-nav-1790868499721_ypc","campos":{"etq":"3655"}},{"id":"P-3-nav-1790868499721_1of","campos":{"etq":"3656"}},{"id":"P-3-nav-1790868499721_5yv","campos":{"etq":"3657"}},{"id":"P-3-nav-1790868499721_hbk","campos":{"etq":"3658"}},{"id":"P-3-nav-1790868499721_th7","campos":{"etq":"3659"}},{"id":"P-3-nav-1790868499721_uis","campos":{"etq":"3660"}},{"id":"P-3-nav-1790868499721_epf","campos":{"etq":"3661"}},{"id":"P-3-nav-1790868499721_jqn","campos":{"etq":"3662"}},{"id":"P-3-nav-1790868499721_51b","campos":{"etq":"3663"}},{"id":"P-3-nav-1790868499721_kw4","campos":{"etq":"3664"}},{"id":"P-3-nav-1790868499723_lav","campos":{"etq":"3233"}},{"id":"P-3-nav-1790868499723_1sw","campos":{"etq":"3234"}},{"id":"P-3-nav-1790868499723_5qc","campos":{"etq":"3161"}},{"id":"P-3-nav-1790868499723_e0z","campos":{"etq":"3265"}},{"id":"P-3-nav-1790868499723_jhy","campos":{"etq":"3162"}},{"id":"P-3-nav-1790868499723_z7a","campos":{"etq":"3636"}},{"id":"P-3-nav-1790868499723_20u","campos":{"etq":"3490"}},{"id":"P-3-nav-1790868499724_94g","campos":{"etq":"3081"}},{"id":"P-3-nav-1790868499724_8dd","campos":{"etq":"3085"}},{"id":"P-3-nav-1790868499724_ecz","campos":{"etq":"3084"}},{"id":"P-3-nav-1790868499725_emk","campos":{"etq":"3540"}},{"id":"P-3-nav-1790868499725_qjf","campos":{"etq":"3527"}},{"id":"P-3-nav-1790868499725_e0q","campos":{"etq":""}},{"id":"P-3-nav-1790868499725_ott","campos":{"etq":"3469"}},{"id":"P-3-nav-1790868499725_u0p","campos":{"etq":"3470"}},{"id":"P-3-nav-1790868499725_wwn","campos":{"etq":"3471"}},{"id":"P-3-nav-1790868499725_bil","campos":{"etq":"3472"}},{"id":"P-3-nav-1790868499725_yi4","campos":{"etq":"3509"}},{"id":"P-3-nav-1790869250715_bpd","campos":{"etq":"3307"}},{"id":"P-3-nav-1790869251610_28z","campos":{"etq":"3308"}},{"id":"P-3-nav-1790869252358_o3w","campos":{"etq":"3309"}},{"id":"P-3-nav-1790869253160_kh6","campos":{"etq":"3310"}},{"id":"P-3-nav-1790869253755_v7c","campos":{"etq":"3311"}},{"id":"P-3-nav-1790869254496_27v","campos":{"etq":"3312"}},{"id":"P-3-nav-1790869255294_g6y","campos":{"etq":"3313"}},{"id":"P-3-nav-1790869255841_ji1","campos":{"etq":"3314"}},{"id":"P-3-nav-1790869256502_3w3","campos":{"etq":"3315"}},{"id":"P-3-nav-1790869257267_je4","campos":{"etq":"3316"}},{"id":"P-3-nav-1790869258037_kka","campos":{"etq":"3317"}},{"id":"P-3-nav-1790869259069_uy4","campos":{"etq":"3318"}},{"id":"P-3-nav-1790869259856_qmi","campos":{"etq":"3319"}},{"id":"P-3-nav-1790869260493_eve","campos":{"etq":"3320"}},{"id":"P-3-nav-1790869261089_4jo","campos":{"etq":"3321"}},{"id":"P-3-nav-1790869261769_iok","campos":{"etq":"3322"}},{"id":"P-3-nav-1790869262335_3az","campos":{"etq":"3323"}},{"id":"P-3-nav-1790869262933_lhm","campos":{"etq":"3324"}},{"id":"P-3-nav-1790869406640_4w5","campos":{"etq":"3468"}},{"id":"P-3-nav-1790869407626_4uo","campos":{"etq":"3467"}},{"id":"P-3-nav-1790869409287_oue","campos":{"etq":""}},{"id":"P-3-nav-1790869410292_7xa","campos":{"etq":"3465"}},{"id":"P-3-nav-1790869411082_ekx","campos":{"etq":"3464"}},{"id":"P-3-nav-1790869411924_irr","campos":{"etq":"3463"}},{"id":"P-3-nav-1790869493250_kfm","campos":{"etq":"3420"}},{"id":"P-3-nav-1790869594197_q8k","campos":{"etq":"3390"}},{"id":"P-3-nav-1790869611039_l6t","campos":{"etq":"3375"}},{"id":"P-3-nav-1790869612099_4eo","campos":{"etq":"3374"}},{"id":"P-3-nav-1790869613243_se3","campos":{"etq":"3376"}},{"id":"P-3-nav-1790869614460_zdd","campos":{"etq":"3373"}},{"id":"P-3-nav-1790869615709_416","campos":{"etq":"3478"}},{"id":"P-3-nav-1790869619900_wms","campos":{"etq":"3377"}},{"id":"P-3-nav-1790869642138_s19","campos":{"etq":"3131"}},{"id":"P-3-nav-1790870099927_tr4","campos":{"etq":"3528"}},{"id":"P-3-nav-1790870100850_zb4","campos":{"etq":"3529"}},{"id":"P-3-nav-1790870101900_cpl","campos":{"etq":"3539"}},{"id":"P-3-nav-1790870104162_zzu","campos":{"etq":"3538"}},{"id":"P-3-nav-1790870105527_xke","campos":{"etq":"3537"}},{"id":"P-3-nav-1790870108720_bhf","campos":{"etq":"3536"}},{"id":"P-3-nav-1790870112377_eqc","campos":{"etq":"3532"}},{"id":"P-3-nav-1790870156274_i16","campos":{"etq":""}},{"id":"P-3-nav-1790870237970_kzu","campos":{"etq":"3023"}},{"id":"P-3-nav-1790870273165_dck","campos":{"etq":"3191"}},{"id":"P-3-nav-1790870274302_c2f","campos":{"etq":"3190"}},{"id":"P-3-nav-1790870275125_ooz","campos":{"etq":"3189"}},{"id":"P-3-nav-1790870275891_093","campos":{"etq":"3188"}},{"id":"P-3-nav-1790870276616_znw","campos":{"etq":"3187"}},{"id":"P-3-nav-1790870277269_234","campos":{"etq":"3186"}},{"id":"P-3-nav-1790870277840_q1v","campos":{"etq":"3185"}},{"id":"P-3-nav-1790870278357_0pw","campos":{"etq":"3184"}},{"id":"P-3-nav-1790870278872_yl2","campos":{"etq":"3183"}},{"id":"P-3-nav-1790870279390_nsv","campos":{"etq":"3182"}},{"id":"P-3-nav-1790870280222_to1","campos":{"etq":"3181"}},{"id":"P-3-nav-1790870280697_k0i","campos":{"etq":"3180"}},{"id":"P-3-nav-1790870281455_wik","campos":{"etq":"3179"}},{"id":"P-3-nav-1790870282194_hsr","campos":{"etq":"3174"}},{"id":"P-3-nav-1790870282871_huj","campos":{"etq":"3173"}},{"id":"P-3-nav-1790870283414_mrz","campos":{"etq":"3172"}},{"id":"P-3-nav-1790870284288_b0h","campos":{"etq":"3171"}},{"id":"P-3-nav-1790870284869_dwh","campos":{"etq":"3170"}},{"id":"P-3-nav-1790870285758_7bs","campos":{"etq":"3169"}},{"id":"P-3-nav-1790870286298_c20","campos":{"etq":"3168"}},{"id":"P-3-nav-1790870286830_dee","campos":{"etq":"3167"}},{"id":"P-3-nav-1790870287438_7oi","campos":{"etq":"3166"}},{"id":"P-3-nav-1790870288025_hja","campos":{"etq":"3165"}},{"id":"P-3-nav-1790870288598_xxf","campos":{"etq":"3164"}},{"id":"P-3-nav-1790870289192_dt9","campos":{"etq":"3163"}},{"id":"P-3-nav-1790870308202_jhi","campos":{"etq":"3192"}},{"id":"P-3-nav-1790870309833_aiu","campos":{"etq":"3195"}},{"id":"P-3-nav-1790871149359_i2q","campos":{"etq":"3493"}},{"id":"P-3-nav-1790871149939_3ax","campos":{"etq":"3492"}},{"id":"P-3-nav-1790948927679_c5s","campos":{"etq":"3570"}},{"id":"P-3-nav-1790949055545_wdo","campos":{"etq":"3591"}},{"id":"P-3-nav-1790949064633_bkx","campos":{"etq":"3603"}},{"id":"P-3-nav-1790949262297_ml2","campos":{"etq":"3549"}},{"id":"P-3-nav-1790949262997_cay","campos":{"etq":"3520"}},{"id":"P-3-nav-1790949543630_s1d","campos":{"etq":"3646"}},{"id":"P-3-nav-1790949555031_opa","campos":{"etq":"3632"}},{"id":"P-3-nav-1790950291674_l6e","campos":{"etq":"3379"}},{"id":"P-3-nav-1790950292407_qez","campos":{"etq":"3372"}}]}
];
