// 122 · PP, Senado y Constitucional. Voz Rafalupi + pausa (_pausas.mjs). Escenas ancladas a palabras de tiempos.json.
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
const NB = '\u00A0';
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const rel = (base, i, d = 0.1) => r(Math.max(0.05, t(i) - d - base));
const MOS = '#F2B134', TUR = '#2A9D8F', PIE = '#8D99AE';
const CF1 = 'Foto: Albert galiza · CC BY-SA 3.0 · Wikimedia Commons';
const CF2 = 'Foto: AlonsoMartinez · CC BY-SA 3.0 · Wikimedia Commons';
const CRE = '#F4EFE6';
const F1 = (zoom, dur, extra = {}) => ({tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '36% 50%', zoom, dur, en: -1, velo: 0.55, credito: CF1, sobre: 'oscuro', ...extra});

const b2 = S(13), b21 = S(26), b22 = S(40), b23 = S(45), b3 = S(61), b3b = S(100), b4 = S(113), b4a = S(119), b5 = S(128), b5b = S(133), b5c = S(143), b6 = S(155), b7 = S(166);

// 1 · Gancho: foto real desde el fotograma 0
const g2 = rel(0, 8, 0.1);
esc(0, b2, {fondo: 'tinta'}, [
  F1([1.0, 1.06], b2, {notas: ['Senado tras el 29\u201111 · El Español y Ara, 30\u201111', 'Imagen de archivo (2005)']}),
  {tipo: 'gancho', texto: `MAYORÍA ABSOLUTA${NB}EN EL SENADO`, y: 380, tamano: 80, en: -1, hasta: g2, color: CRE},
  {tipo: 'gancho', texto: `¿Y${NB}RENOVAR${NB}EL CONSTITUCIONAL?`, y: 380, tamano: 80, en: g2, color: CRE},
  {tipo: 'selloTexto', lineas: ['MAYORÍA', 'ABSOLUTA'], x: 430, y: 930, en: 0.45, desde: 40, angulo: -4},
  {tipo: 'interrogaFn', x: 800, y: 760, en: g2 + 0.25, tam: 200},
]);

// 2 · Primera prueba: dos iconos sobre la fachada
const r19 = rel(b2, 19, 0.1);
esc(b2, b21, {fondo: 'tinta'}, [
  F1([1.06, 1.11], r(b21 - b2), {notas: ['CE art. 161']}),
  rot(`EL${NB}CONSTITUCIONAL: REVISA${NB}LEYES`, 380, 0.05, {hasta: r19 - 0.05, pastilla: 'tinta'}),
  rot(`Y RESUELVE${NB}AMPAROS`, 380, r19, {pastilla: 'tinta'}),
  {tipo: 'tilesFn', tiles: [
    {ico: 'ley', x: 300, y: 720, ancho: 330, en: 0.35},
    ]},
  {tipo: 'dib', nombre: 'persona', x: 700, y: 885, tamano: 300, en: r19 + 0.1},
]);

// 2b · Contexto: doce sillas, cuatro caducadas
const FICHAS = (gris) => Array.from({length: 12}, (_, i) => (i < 4 ? {en: gris ? -1 : 0.1 + i * 0.08, c: 'piedra', cEn: gris ? -1 : 1.0} : {en: gris ? -1 : 0.2 + i * 0.07}));
const d34 = rel(b21, 34, 0.1);
esc(b21, b22, {fondo: 'crema'}, [
  rot(`4 DE 12 MAGISTRADOS:${NB}MANDATO CADUCADO`, 380, 0.05, {hasta: d34 - 0.05}),
  rot(`DESDE DICIEMBRE${NB}DE 2025`, 380, d34),
  {tipo: 'fichasMesa', modo: 'dos', filasN: 3, y: 700, x0: 90, tam: 96, fichas: FICHAS(false)},
  {tipo: 'calendarioX', mes: 'DIC 2025', primer: 0, dias: 31, x: 760, y: 700, cw: 52, ch: 52, en: 0.5, aro: {d: 31, en: d34 + 0.2}},
  nota(['LOTC art. 17.2 · Europa Press, 4\u20118\u20112025'], 0.4),
]);
esc(b22, b23, {fondo: 'crema'}, [
  {tipo: 'foto', src: 'F2.jpg', forma: 'rect', foco: '50% 12%', x: 400, y: 880, ancho: 560, alto: 500, zoom: [1.02, 1.12], dur: r(b23 - b22), en: -1, credito: CF2, notas: ['LOTC art. 17.2 · Europa Press, 4\u20118\u20112025', 'Imagen de archivo (2012)']},
  rot(`CONDE\u2011PUMPIDO, PRESIDENTE`, 380, 0.05),
]);
esc(b23, b3, {fondo: 'crema'}, [
  rot(`SIGUEN HASTA QUE${NB}LLEGUEN SUCESORES`, 380, 0.05),
  {tipo: 'fichasMesa', modo: 'dos', filasN: 3, y: 700, x0: 90, tam: 96, fichas: FICHAS(true)},
  {tipo: 'interrogaFn', x: 640, y: 760, en: 0.6, tam: 120},
  {tipo: 'interrogaFn', x: 760, y: 760, en: 1.2, tam: 120},
  {tipo: 'interrogaFn', x: 870, y: 760, en: 1.8, tam: 120},
  nota(['LOTC art. 17.2 · Europa Press, 4\u20118\u20112025'], 0.4),
]);

// 3a · Mecanismo: dos barras a la misma escala (senadores)
const m68 = rel(b3, 68, 0.1), m77 = rel(b3, 77, 0.1), m79 = rel(b3, 79, 0.1), m92 = rel(b3, 92, 0.1);
const BX = {max: 265, ancho: 800, x0: 100, alto: 90, tam: 56};
esc(b3, b3b, {fondo: 'crema'}, [
  rot(`SENADO PROPONE${NB}4 PLAZAS`, 380, 0.05, {hasta: m68 - 0.05}),
  rot(`EXIGE 3/5${NB}DE LA CÁMARA`, 380, m68, {hasta: m77 - 0.05}),
  rot(`PP + VOX + UPN:${NB}A 5–6 DE LOS 3/5 (PRENSA)`, 380, m77, {hasta: m92 - 0.05}),
  rot(`HACE FALTA${NB}PACTAR`, 380, m92),
  {tipo: 'barraMesa', ...BX, y: 720, segmentos: [{v: 133, color: MOS, en: 0.3, txt: 'PP'}], lineas: [{v: 133, txt: 'ABSOLUTA', en: 1.0}]},
  {tipo: 'barraMesa', ...BX, y: 920, limite: 160, segmentos: [{v: 133, color: MOS, en: m77}, {v: 21, color: TUR, en: m79, txt: ''}], lineas: [{v: 160, txt: '3/5', en: m68 + 0.1}], fin: {txt: 'FALTAN 5–6', en: m79 + 1.0}},
  nota(['CE art. 159.1 · El Español y Ara, 30\u201111'], 0.4),
]);

// 3b · Otra vía: autonómicas
const o102 = rel(b3b, 102, 0.1), o105 = rel(b3b, 105, 0.1);
esc(b3b, b4, {fondo: 'crema'}, [
  rot(`SENADORES DESIGNADOS POR${NB}PARLAMENTOS AUTONÓMICOS`, 380, 0.05, {hasta: o102 - 0.05}),
  rot(`AUTONÓMICAS DE MAYO${NB}DE 2027`, 380, o102),
  {tipo: 'mapaCcaa', x: 250, y: 700, esc: 0.27, en: 0.1, hasta: o105, ilumina: ['Galicia', 'Asturias', 'Cataluña', 'Madrid', 'Andalucía', 'Aragón', 'Murcia', 'C. Valenciana', 'Castilla y León', 'Extremadura', 'Navarra', 'País Vasco', 'Cantabria', 'La Rioja', 'Castilla-La Mancha'].map((c, i) => ({ccaa: c, en: 0.5 + i * 0.12}))},
  {tipo: 'calendarioX', mes: 'MAYO 2027', primer: 5, dias: 31, x: 540, y: 640, cw: 104, ch: 64, en: o105, aro: {d: 31, en: o105 + 0.8}},
  nota(['Según El Español, 30\u201111'], 0.4),
]);

// 4 · Giro: sin fecha / 23 de diciembre
const f118 = rel(b4, 118, 0.1);
esc(b4, b4a, {fondo: 'crema'}, [
  rot(`¿CUÁNDO?${NB}HOY, SIN FECHA`, 380, 0.05),
  {tipo: 'lineaTiempo', y: 760, tramos: true, hitos: [{etiqueta: 'DIC 2025', en: 0, ya: true}, {etiqueta: 'HOY', en: 1.0}, {etiqueta: '?', en: 99, apagado: true}]},
  {tipo: 'selloTexto', lineas: ['SIN FECHA'], x: 480, y: 1000, en: f118, desde: 40, angulo: -4},
  nota(['RD 806/2026, art. 5'], 0.4),
]);
esc(b4a, b5, {fondo: 'tinta'}, [
  F1([1.0, 1.06], r(b5 - b4a), {notas: ['RD 806/2026, art. 5']}),
  rot(`NUEVO SENADO:${NB}23 DE DICIEMBRE`, 380, 0.05, {color: CRE}),
  {tipo: 'calFn', x: 60, y: 760, en: 0.4},
]);

// 4b · Dato final: se resta el retraso
esc(b5, b5c, {fondo: 'crema'}, [
  rot(`LOTC${NB}ART. 16.5`, 380, 0.05, {hasta: rel(b5, 133, 0.1) - 0.05}),
  rot(`A LOS NUEVOS:${NB}SE LES RESTA EL RETRASO`, 380, rel(b5, 133, 0.1)),
  {tipo: 'barraMesa', max: 9, ancho: 800, x0: 100, alto: 100, y: 800, tam: 56, segmentos: [{v: 9, color: MOS, en: 0.2, txt: '9 AÑOS'}]},
  nota(['LOTC art. 16.5 (texto consolidado)'], 0.4),
]);
esc(b5c, b6, {fondo: 'crema'}, [
  rot(`9 AÑOS${NB}− RETRASO`, 380, 0.05),
  {tipo: 'barraMesa', max: 9, ancho: 800, x0: 100, alto: 100, y: 800, tam: 56, segmentos: [{v: 6.5, color: MOS, en: -1}, {v: 2.5, color: PIE, en: 0.4}], lineas: [{v: 7.8, txt: 'RETRASO', en: 0.8}]},
  {tipo: 'selloTexto', lineas: ['EJEMPLO'], x: 540, y: 960, en: 1.2, suave: true, angulo: -3},
  nota(['LOTC art. 16.5 (texto consolidado)'], 0.4),
]);

// 5 · Cierre
esc(b6, b7, {fondo: 'tinta'}, [
  F1([1.06, 1.12], r(b7 - b6), {velo: 0.6}),
  rot(`¿3/5 O${NB}ABSOLUTA?`, 380, 0.05, {color: CRE}),
  {tipo: 'selloTexto', lineas: ['MAYORÍA', 'ABSOLUTA'], x: 430, y: 470, en: 0.3, desde: 40, angulo: -4},
  {tipo: 'abMesa', a: ['Tres', 'quintos (3/5)'], b: ['Mayoría', 'absoluta'], y: 720, en: 0.6},
]);
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿3/5 O${NB}ABSOLUTA?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  F1([1.0, 1.0], 1, {notas: ['Imagen de archivo (2005)']}),
  {tipo: 'gancho', texto: `SENADO: MAYORÍA ABSOLUTA. ¿Y EL CONSTITUCIONAL?`, y: 380, tamano: 80, en: -1, color: CRE},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'hidden-agenda.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
