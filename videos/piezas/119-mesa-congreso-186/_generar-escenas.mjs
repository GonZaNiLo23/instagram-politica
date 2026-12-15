// 119 · Mesa del Congreso con 186. Voz Rafalupi (voz.txt = 'Texto de voz limpio'). Escenas ancladas a palabras de tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const DUR = r(T.duracion + 2.2);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const NB = ' ';
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const rel = (base, i, d = 0.1) => r(Math.max(0.05, t(i) - d - base));
const MOS = '#F2B134', TUR = '#2A9D8F', TIN = '#14213D', PIE = '#8D99AE', CRE = '#F4EFE6';
const CF1 = 'Foto: JJ Merelo · CC BY-SA 2.0 · Wikimedia Commons';
const CF2 = 'Foto: Yann Droneaud · CC BY-SA 2.0 · Wikimedia Commons';

// Anclas (índices de palabra en voz.txt)
const b2 = S(14), b2b = S(27), b2c = S(39), b3a = S(51), b3a2 = S(63), b3a3 = S(70), b3b = S(83), b3c = S(105), b4 = S(132), b5 = S(159), b6 = S(183);

// 1 · Gancho: hemiciclo real a pantalla casi completa, zoom lento desde el fotograma 0
esc(0, b2, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 48%', zoom: [1.0, 1.22], dur: b2 + 0.5, en: -1, velo: 0.5, notas: ['Fuente: escrutinio 29-N con voto exterior · pendiente del BOE'], credito: 'Foto: JJ Merelo · CC BY-SA 2.0', sobre: 'oscuro'},
  {tipo: 'contador', desde: 0, hasta: 186, en: 0, dur: 1.0, etiqueta: 'DIPUTADOS', y: 330, tamano: 200, tamEtiqueta: 72, color: CRE},
  {tipo: 'gancho', texto: `NO${NB}ASEGURAN TODA${NB}LA${NB}MESA`, y: 640, tamano: 96, en: -1, color: CRE},
  {tipo: 'fichasMesa', modo: 'una', y: 960, tam: 72, en: 2.4, fichas: Array.from({length: 9}, (_, i) => ({en: i * 0.1}))},
]);
// 2 · Primera prueba: hemiciclo vectorial
const h21 = rel(b2, 21, 0.1);
esc(b2, b2b, {fondo: 'crema'}, [
  rot(`PP${NB}132 · VOX${NB}52 · UPN-PP${NB}2`, 350, 0.05, {hasta: h21 - 0.05}),
  rot(`176 = MAYORÍA ABSOLUTA${NB}·${NB}+10`, 350, h21),
  {tipo: 'hemiciclo', y: 640, ancho: 880, dur: 2.2, en: 0.1, leyenda: false,
    grupos: [{nombre: 'PP', escanos: 132, color: MOS}, {nombre: 'VOX', escanos: 52, color: MOS}, {nombre: 'UPN-PP', escanos: 2, color: MOS}],
    resalta: {desde: 176, cuenta: 10, color: TIN, en: h21, dur: 0.6, pulso: h21 + 0.9}},
  {tipo: 'lineaHemiMesa', y: 640, ancho: 880, idx: 176, en: h21 - 0.2},
  nota(['Escrutinio general 29-N (con CERA) · sin publicar en el BOE'], 0.4),
]);
// 2b · La Mesa: fachada 2 s y fichas
const f33 = rel(b2b, 33, 0.15), f34 = rel(b2b, 34, 0.15), f37 = rel(b2b, 37, 0.15);
esc(b2b, b2c, {fondo: 'crema'}, [
  rot(`LA${NB}MESA: 1${NB}+${NB}4${NB}+${NB}4 = 9${NB}PUESTOS`, 350, 0.05),
  {tipo: 'foto', src: 'F2.jpg', forma: 'rect', x: 500, y: 850, ancho: 880, alto: 540, foco: '50% 45%', zoom: [1.02, 1.14], dur: 2.2, en: 0.05, hasta: Math.max(2.2, f33 - 0.1), notas: ['Reglamento del Congreso, arts. 30.2 y 31.1 (BOE)'], credito: CF2},
  {tipo: 'fichasMesa', modo: 'filas', y: 560, tam: 100, en: 0, fichas: [
    {en: f33}, {en: f34}, {en: f34 + 0.12}, {en: f34 + 0.24}, {en: f34 + 0.36}, {en: f37}, {en: f37 + 0.12}, {en: f37 + 0.24}, {en: f37 + 0.36}]},
  nota(['Reglamento del Congreso, arts. 30.2 y 31.1 (BOE)'], Math.max(2.4, f33)),
]);
esc(b2c, b3a, {fondo: 'crema'}, [
  rot(`ADMITE A${NB}TRÁMITE Y FIJA EL${NB}CALENDARIO`, 350, 0.05),
  {tipo: 'tramiteMesa', y: 640, docEn: 0.5, calEn: rel(b2c, 48, 0.3)},
  nota(['Reglamento del Congreso, arts. 30.2 y 31.1 (BOE)'], 0.4),
]);
// 3a · Cómo se vota
const j61 = rel(b3a, 61, 0.1);
esc(b3a, b3a2, {fondo: 'crema'}, [
  rot(`PRESIDENCIA: 176${NB}VOTOS`, 350, 0.05, {hasta: j61 - 0.05}),
  rot(`186 ≥ 176`, 350, j61 - 0.05),
  {tipo: 'barraMesa', y: 780, max: 200, dur: Math.max(1.5, j61 - 0.5), segmentos: [{v: 186, color: MOS, en: 0.3, txt: '186'}], lineas: [{v: 176, txt: '176', en: 0.2}]},
  {tipo: 'fichasMesa', modo: 'una', y: 980, tam: 72, en: 0.1, fichas: [{c: 'mostaza', cEn: rel(b3a, 62, 0)}, {}, {}, {}, {}, {}, {}, {}, {}]},
  nota(['Reglamento del Congreso, art. 37'], 0.4),
]);
esc(b3a2, b3a3, {fondo: 'crema'}, [
  rot(`VOTO${NB}SEPARADO`, 350, 0.05),
  {tipo: 'fichasMesa', modo: 'filas', y: 500, tam: 100, en: 0, fichas: [
    {c: 'mostaza', cEn: 0}, {c: 'turquesa', cEn: 0.3}, {c: 'turquesa', cEn: 0.3}, {c: 'turquesa', cEn: 0.3}, {c: 'turquesa', cEn: 0.3},
    {c: 'tinta', cEn: rel(b3a2, 65, 0)}, {c: 'tinta', cEn: rel(b3a2, 65, 0)}, {c: 'tinta', cEn: rel(b3a2, 65, 0)}, {c: 'tinta', cEn: rel(b3a2, 65, 0)}]},
  nota(['Reglamento del Congreso, art. 37'], 0.4),
]);
const p2 = rel(b3a3, 77, 0.3);
esc(b3a3, b3b, {fondo: 'crema'}, [
  {tipo: 'ejemploH', y: 335, en: -0.4},
  rot(`1${NB}NOMBRE POR${NB}DIPUTADO`, 430, 0.05, {hasta: p2 - 0.05}),
  rot(`ENTRAN LOS${NB}4 MÁS${NB}VOTADOS`, 430, p2),
  {tipo: 'votoMesa', papeletaHasta: p2, barrasEn: p2},
  nota(['Reglamento del Congreso, art. 37'], 0.4),
]);
// 3b · La cuenta
const c91 = rel(b3b, 91, 0.2), c100 = rel(b3b, 100, 0.2), c99 = rel(b3b, 99, 0.12);
esc(b3b, b3c, {fondo: 'crema'}, [
  rot(`350${NB}VOTOS · 4${NB}PUESTOS`, 350, 0.05, {hasta: c91 - 0.05}),
  rot(`71${NB}VOTOS =${NB}PUESTO${NB}SEGURO`, 350, c91 - 0.05, {hasta: c99 - 0.05}),
  rot(`5${NB}×${NB}71 =${NB}355 >${NB}350`, 350, c99 - 0.05),
  {tipo: 'barraMesa', y: 720, max: 360, ancho: 790, limite: 350, dur: 0.5, lineas: [{v: 350, txt: '350', en: 0.3}], fin: {txt: '355', en: c100 + 1.4},
    segmentos: [
      {v: 71, color: MOS, en: c91, txt: '71'}, {v: 71, color: TUR, en: c100, txt: '71', tc: CRE}, {v: 71, color: MOS, en: c100 + 0.3, txt: '71'},
      {v: 71, color: TUR, en: c100 + 0.6, txt: '71', tc: CRE}, {v: 71, color: TIN, en: c100 + 1.0, txt: '71', tc: CRE}]},
  {tipo: 'fichasMesa', modo: 'dos', filasN: 1, y: 1000, tam: 108, x0: 100, en: 0.2, fichas: [{c: 'mostaza', cEn: c91 + 0.6}, {}, {}, {}]},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 700, y: 1000, en: 0.5, suave: true, angulo: -4},
  nota(['Cálculo propio · si votan los 350'], 0.4),
]);
// 3c · El reparto
const r109 = rel(b3c, 109, 0.2), r119 = rel(b3c, 119, 0.15), r129 = rel(b3c, 129, 0.15);
esc(b3c, b4, {fondo: 'crema'}, [
  rot(`186 = 93 + 93 →${NB}2${NB}PUESTOS`, 350, 0.05, {hasta: r119 - 0.05}),
  rot(`164 = 82 + 82 →${NB}2${NB}PUESTOS`, 350, r119 - 0.05, {hasta: r129 - 0.05}),
  rot(`MÍNIMO SEGURO,${NB}NO${NB}TOPE`, 350, r129 - 0.05),
  {tipo: 'barraMesa', y: 640, max: 350, dur: 0.5, segmentos: [{v: 186, color: MOS, en: 0.3, txt: '186'}, {v: 164, color: TUR, en: 0.5, txt: '164', tc: CRE}]},
  {tipo: 'barraMesa', y: 790, max: 350, dur: 0.5, segmentos: [{v: 93, color: MOS, en: r109 + 0.2, txt: '93'}, {v: 93, color: MOS, en: r109 + 0.5, txt: '93'}, {v: 82, color: TUR, en: r119 + 0.2, txt: '82', tc: CRE}, {v: 82, color: TUR, en: r119 + 0.5, txt: '82', tc: CRE}]},
  {tipo: 'fichasMesa', modo: 'dos', y: 940, tam: 80, x0: 100, en: 0.2, fichas: [
    {c: 'mostaza', cEn: r109 + 0.5}, {c: 'mostaza', cEn: r109 + 0.7}, {c: 'turquesa', cEn: r119 + 0.5}, {c: 'turquesa', cEn: r119 + 0.7},
    {c: 'mostaza', cEn: r109 + 0.9}, {c: 'mostaza', cEn: r109 + 1.1}, {c: 'turquesa', cEn: r119 + 0.9}, {c: 'turquesa', cEn: r119 + 1.1}]},
  nota(['Cálculo propio · 350 votantes · 4 puestos por votación'], 0.4),
]);
// 4 · Giro (2023)
const g143 = rel(b4, 143, 0.15), g152 = rel(b4, 152, 0.1), g141 = rel(b4, 141, 0.2), g151 = rel(b4, 151, 0.2);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`2023: PSOE + SUMAR${NB}5 · PP${NB}4 · VOX${NB}0`, 350, 0.05, {hasta: g143 - 0.05}),
  rot(`PP: 137${NB}DIPUTADOS`, 350, g143 - 0.05, {hasta: g152 - 0.05}),
  rot(`VOX: 33${NB}DIPUTADOS · ÚLTIMO${NB}PUESTO: 65${NB}VOTOS`, 350, g152 - 0.05),
  {tipo: 'fichasMesa', modo: 'una', y: 650, tam: 68, x0: 70, en: 0.1, fichas: [
    {c: 'mostaza', cEn: g141}, {c: 'mostaza', cEn: g141 + 0.1}, {c: 'mostaza', cEn: g141 + 0.2}, {c: 'mostaza', cEn: g141 + 0.3}, {c: 'mostaza', cEn: g141 + 0.4},
    {c: 'turquesa', cEn: g151}, {c: 'turquesa', cEn: g151 + 0.1}, {c: 'turquesa', cEn: g151 + 0.2}, {c: 'turquesa', cEn: g151 + 0.3}]},
  {tipo: 'barraMesa', y: 880, max: 70, dur: 0.9, en: g152, segmentos: [{v: 33, color: MOS, en: 0.2, txt: '33'}], lineas: [{v: 65, txt: '65', en: 0.5}]},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 480, y: 1010, en: g152 + 1.2, suave: true, angulo: -4},
  nota(['Congreso, nota de prensa y Diario de Sesiones, 17‑8‑2023'], 0.4),
]);
// 5 · Cierre: vuelve la foto del hemiciclo y los botones A/B
const k173 = rel(b5, 173, 0.15), k164 = rel(b5, 164, 0.2);
esc(b5, b6, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 48%', zoom: [1.22, 1.32], dur: 11, en: -1, velo: 0.62, credito: CF1, sobre: 'oscuro'},
  rot(`CON 186: 5${NB}PUESTOS SEGUROS${NB}DE${NB}9`, 350, 0.05, {hasta: k173 - 0.05, color: CRE}),
  rot(`¿MESA${NB}REPARTIDA O${NB}PARA LA${NB}MAYORÍA?`, 350, k173 - 0.05, {color: CRE}),
  {tipo: 'fichasMesa', modo: 'una', y: 650, tam: 72, x0: 90, en: -1, fichas: [
    {c: 'mostaza', cEn: k164}, {c: 'mostaza', cEn: k164 + 0.2}, {c: 'mostaza', cEn: k164 + 0.4}, {c: 'mostaza', cEn: k164 + 0.6}, {c: 'mostaza', cEn: k164 + 0.8}, {}, {}, {}, {}]},
  {tipo: 'abMesa', a: ['Repartida', 'entre grupos'], b: ['Para quien', 'tiene mayoría'], y: 735, en: k173 + 0.4},
]);
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `CON 186: 5${NB}PUESTOS SEGUROS${NB}DE${NB}9`, tamano: 76, cta: 'siguenos', pulso: true},
  {tipo: 'fichasMesa', modo: 'una', y: 860, tam: 72, x0: 90, en: -1, fichas: [{c: 'mostaza'}, {c: 'mostaza'}, {c: 'mostaza'}, {c: 'mostaza'}, {c: 'mostaza'}, {}, {}, {}, {}]},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 48%', zoom: [1.1, 1.1], dur: 1, en: -1, velo: 0.5, notas: ['Imagen de archivo'], credito: CF1, sobre: 'oscuro'},
  {tipo: 'gancho', texto: `186${NB}DIPUTADOS. NO${NB}TODA LA${NB}MESA.`, y: 560, tamano: 112, en: -1, color: CRE},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
