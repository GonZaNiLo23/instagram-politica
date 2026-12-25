// 129 · Carburantes (RDL 49/2026). Escenas ancladas a tiempos.json (tras _pausas.mjs).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(Math.max(0.05, t(i) - 0.1 - base));
const CRE = '#F4EFE6';
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 72, ...o});
const nota = (lineas, en = 0.05, o = {}) => ({tipo: 'notas', lineas, en, tamano: 36, ...o});
const PIE1 = 'Imagen de archivo · Rjcastillo · CC BY-SA 4.0';
const PIE2 = 'Imagen de archivo · JJ Merelo · CC BY-SA 2.0';
const surt = (foco, zoom, dur, velo = 0.5) => ({tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco, zoom, dur: r(dur), en: -1, velo});
const gancho = (texto, y, o) => ({tipo: 'gancho', texto, y, tamano: 108, color: CRE, ...o});

const b2 = S(12), b3 = S(22), b3g = S(29), b3e = S(40), b4 = r(S(50) - 0.2), b4b = S(57), b5 = S(60), b5b = S(70), b6 = S(90), b7 = S(99), b8 = S(129), b9 = S(136), fin = S(141);
const DUR = r(T.duracion + 2.8);
const c1 = 1.0;

esc(0, b2, {fondo: 'tinta'}, [
  {...surt('37% 50%', [1.0, 1.12], c1 + 0.5), hasta: c1 + 0.3},
  {...surt('37% 50%', [1.25, 1.42], b2 - c1), en: c1},
  gancho('DIÉSEL: −20 CÉNT. DE IMPUESTO', 350, {en: -1}),
  gancho('PP Y VOX PUEDEN QUITARLOS', 730, {en: r(t(7) - 0.1), color: '#F2B134'}),
  nota(['Fuente: BOE, RDL 49/2026', PIE1], -1, {sobre: 'oscuro'}),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot('GOBIERNO EN FUNCIONES', 335, 0.05, {hasta: r(rel(b2, 16) - 0.1)}),
  rot('PRÓRROGA: 1–31 ENERO', 335, rel(b2, 16)),
  {tipo: 'enero129', llenaEn: rel(b2, 16)},
]);
esc(b3, b3e, {fondo: 'crema'}, [
  rot('DIÉSEL: 20 → 20 CÉNT.', 335, 0.05, {hasta: r(b3g - b3 - 0.1)}),
  rot('GASOLINA: 20 → 15 CÉNT.', 335, r(b3g - b3)),
  {tipo: 'barras129', gasEn: r(b3g - b3)},
  nota(['Rebaja del impuesto, diciembre → enero']),
]);
esc(b3e, b4, {fondo: 'crema'}, [
  rot('GOBIERNO: PRECIO ESTABILIZÁNDOSE', 335),
  {tipo: 'precio129'},
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot('EN EL BOE: 22 DICIEMBRE', 335, 0.05, {hasta: r(b4b - b4 - 0.1)}),
  rot('FALTA EL CONGRESO', 335, r(b4b - b4)),
  {tipo: 'boe129', hasta: r(b4b - b4)},
  {tipo: 'foto', src: 'F2.jpg', x: 505, y: 840, ancho: 880, alto: 580, foco: '50% 50%', zoom: [1.02, 1.16], dur: r(b5 - b4b), en: r(b4b - b4)},
  nota([PIE2], r(b4b - b4)),
]);
esc(b5, b5b, {fondo: 'crema'}, [
  rot('30 DÍAS HÁBILES PARA VOTARLO', 335, 0.05, {hasta: r(rel(b5, 65) + 0.25)}),
  rot('CONVALIDAR o DEROGAR', 335, rel(b5, 65) + 0.35),
  {tipo: 'plazo129', dur: r(b5b - b5 - 0.6)},
  nota(['Constitución, art. 86.2 · STC 32/2026']),
]);
esc(b5b, b6, {fondo: 'crema'}, [
  rot('SIN VOTO, SIGUE EN VIGOR', 335, 0.05, {hasta: r(rel(b5b, 78) - 0.1)}),
  rot('DEROGADO: SIN REBAJA', 335, rel(b5b, 78)),
  {tipo: 'caminos129', sigueEn: 0.5, derEn: rel(b5b, 78)},
  nota(['Constitución, art. 86.2 · STC 32/2026']),
]);
esc(b6, b7, {fondo: 'crema'}, [
  rot('PP 132 + VOX 52 = 184', 335, 0.05),
  rot('MAYORÍA: 176', 440, rel(b6, 96)),
  {tipo: 'mayoria129', ppEn: 0.1, voxEn: rel(b6, 94)},
  nota(['Escrutinio general 29-N']),
]);
esc(b7, b8, {fondo: 'crema'}, [
  rot('OCTUBRE: VOTARON DISTINTO', 335, 0.05, {hasta: r(rel(b7, 107) - 0.1)}),
  rot('PP: SÍ, Y MÁS REBAJAS', 335, rel(b7, 107), {hasta: r(rel(b7, 117) - 0.1)}),
  rot('VOX: NO', 335, rel(b7, 117), {hasta: r(rel(b7, 121) - 0.1)}),
  rot('VOX PEDÍA EL MÍNIMO EUROPEO', 335, rel(b7, 121)),
  {tipo: 'tarjetas129', ppEn: rel(b7, 109), voxEn: rel(b7, 118), minEn: rel(b7, 122)},
  nota(['Diputación Permanente, 16-10: 62-6-1']),
]);
esc(b8, b9, {fondo: 'tinta'}, [
  surt('37% 50%', [1.45, 1.0], b9 - b8 + 1),
  gancho('¿Y AHORA?', 560, {en: 0.05, tamano: 150}),
  nota([PIE1], 0.05, {sobre: 'oscuro'}),
]);
esc(b9, fin, {fondo: 'mostaza'}, [
  rot('FEBRERO: ¿MANTENER O QUITAR?', 335),
  {tipo: 'botones129'},
]);
esc(fin, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: 'FEBRERO: ¿MANTENER O QUITAR?', tamano: 88, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  surt('37% 50%', [1.15, 1.15], 3),
  gancho('TU DIÉSEL: PP Y VOX DECIDEN', 520, {en: -1, tamano: 120}),
  nota([PIE1], -1, {sobre: 'oscuro'}),
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
