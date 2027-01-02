// 137 · Fijo de los grupos del Congreso. Escenas ancladas a tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const r = (x) => +x.toFixed(2);
const S = (i) => r(T.palabras[i].inicio - 0.1);
const rel = (base, i) => r(Math.max(0.05, S(i) - base));
const NB = '\u00A0';
const ESC = [];
const esc = (a, b, componentes, extra = {}) => ESC.push({inicio: a, fin: b, fondo: 'crema', ...extra, componentes});
const rot = (texto, o = {}) => ({tipo: 'rotulo', texto, y: 345, en: 0.05, tamano: 72, ...o});
const pie = (lineas, o = {}) => ({tipo: 'notas', lineas: [].concat(lineas), en: 0.05, tamano: 36, ...o});
const osc = {sobre: 'oscuro', en: -1};
const CRE = `Imagen de archivo · JJ Merelo · CC${NB}BY\u2011SA${NB}2.0`;
const PIE1 = ['Propuesta sin aprobar · grupos del Congreso', CRE];

const DUR = r(T.duracion + 1.25);
const b2 = S(9), b3 = S(21), b4 = S(33), b5 = S(45), b6 = S(55), b7 = S(71), b8 = S(78), b9 = S(95), b10 = S(105), b11 = S(126), b12 = S(141), b13 = S(158), b14 = S(167);

esc(0, b2, [
  {tipo: 'foto137', z0: 1.04, z1: 1.2, dur: b2, golpe: true, velo: 0.52},
  {tipo: 'gancho137', corte: 1.2},
  pie(PIE1[0], {...osc, y: 1392}),
  pie(PIE1[1], osc),
], {fondo: 'tinta'});

esc(b2, b3, [
  rot(`PP Y VOX PROPONEN: MITAD DEL${NB}FIJO`, {tamano: 68}),
  {tipo: 'parte137', en: rel(b2, 13)},
]);
const pieCongreso = pie('por grupo · fuente: Congreso');
esc(b3, b4, [
  rot(`HOY: 30.346,72${NB}€ AL${NB}MES`),
  {tipo: 'fichas137', modo: 'cae', en: 0.2},
  pieCongreso,
]);
esc(b4, b5, [
  rot(`PROPUESTA: UNOS 15.000${NB}€`),
  {tipo: 'fichas137', modo: 'mitad', en: rel(b4, 36), nomina: rel(b4, 38)},
]);
esc(b5, b6, [
  rot(`POR DIPUTADO: HOY 1.746,16${NB}€ AL${NB}MES`, {tamano: 68}),
  {tipo: 'fichas137', modo: 'pilas', en: 0.2, duda: rel(b5, 52)},
]);
esc(b6, b7, [
  rot(`GRUPO PP: −5,8${NB}%`),
  {tipo: 'corte137', en: rel(b6, 65)},
  pie('sin contar la subida · cálculo propio'),
]);
esc(b7, b8, [
  rot(`GRUPO DE${NB}4: −40,6${NB}%`, {y: 335}),
  rot('como el Mixto previsto (según Infobae)', {y: 430, tamano: 64, en: 0.05}),
  {tipo: 'corte137', en: 0.3, chica: true},
  pie('cálculo propio'),
]);
esc(b8, b9, [
  rot(`PSOE: "ASFIXIAR ECONÓMICAMENTE" A${NB}LAS${NB}MINORÍAS`, {tamano: 64}),
  {tipo: 'tarjetas137', y: 740, items: [
    {n: 'PSOE', en: 0.05}, {n: 'Compromís', en: rel(b8, 87)}, {n: 'UPN', en: rel(b8, 88)}, {n: 'Coalición Canaria', en: rel(b8, 90)},
  ]},
]);
esc(b9, b10, [
  rot(`PP: "MÁS EQUITATIVO" · VOX: MENOS${NB}GASTO`, {tamano: 68}),
  {tipo: 'tarjetas137', y: 850, items: [{n: 'PP', en: 0.05}, {n: 'Vox', en: rel(b9, 102)}]},
]);
esc(b10, b11, [
  rot(`POR DIPUTADO: 9.333${NB}€ / 1.974${NB}€`, {tamano: 68}),
  {tipo: 'dos137', enA: 0.2, enB: rel(b10, 120)},
  pie('fijo + variable · cálculo propio'),
]);
esc(b11, b12, [
  rot(`CON +120${NB}€, EL${NB}PP${NB}GANA`),
  {tipo: 'gana137', en: 0.3, gana: rel(b11, 136)},
  pie('EJEMPLO · cálculo propio'),
]);
esc(b12, b13, [
  {tipo: 'foto137', z0: 1.3, z1: 1.45, dur: r(b13 - b12), origen: '50% 55%', velo: 0.55},
  rot(`JUEVES 7: DECIDE LA${NB}MESA`, {color: '#F4EFE6'}),
  {tipo: 'sillas137', en: rel(b12, 153)},
  pie(['PP y Vox: 5 de 9', CRE], osc),
], {fondo: 'tinta'});
esc(b13, b14, [
  rot(`¿IGUAL POR GRUPO O${NB}POR${NB}DIPUTADOS?`),
  {tipo: 'duda137'},
]);
esc(b14, DUR, [
  {tipo: 'cierre', frase: '¿Igual por grupo o por diputados?', cta: 'siguenos', pulso: true, tamano: 76, guardaEn: 0.15},
  {tipo: 'cruce137', dur: r(DUR - b14), y: 920},
], {fondo: 'mostaza', sinSubtitulos: true});

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'foto137', z0: 1.1, z1: 1.1, dur: 3, velo: 0.52},
  {tipo: 'gancho137', corte: -1},
  pie(['Imagen de archivo', `JJ Merelo · CC${NB}BY\u2011SA${NB}2.0`], osc),
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
