// 093 · Tu paga extra sí cotiza (flash, Cómo funciona). Genera escenas.json desde tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 1.5);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const NB = ' ';

// Índices: 0 Si · 12 doce · 14 Ejemplo · 19 catorce · 21 Cada · 32 La · 36 dos · 42 De · 47 ciento · 53 Con · 54 catorce · 58 doce · 61 mismo · 62 mil · 68 ¿Extra · 75 Síguenos
const b2 = S(14), b2b = S(21), b3 = S(32), b3b = S(42), b4 = S(53), b5 = S(68), b6 = S(75);
const GANCHO = `TU${NB}EXTRA SÍ${NB}COTIZA`;

// 1 · Gancho
esc(0, b2, {fondo: 'crema', subDy: 90}, [
  {tipo: 'gancho', texto: GANCHO, y: 330, tamano: 130, en: -1},
  {tipo: 'ejemploP'},
  {tipo: 'mesesPaga', y: 640, ini: 0.3, paso: 0.4},
]);
// 2 · Primera prueba
esc(b2, b2b, {fondo: 'crema', subDy: 90}, [
  {tipo: 'ejemploP'},
  rot(`EJEMPLO: 30.000${NB}€${NB}BRUTOS`, 330, 0.05),
  rot(`14${NB}PAGAS · CONTRATO${NB}INDEFINIDO`, 500, rel(b2, 17) - 0.1),
  {tipo: 'fichasPaga', y: 760, resalta: rel(b2, 19) + 0.2, texto: `2.142,86${NB}€`},
]);
// 2b · Contexto
const BARRAS = [
  {etiqueta: 'PAGA', valor: 2142.86, texto: `2.142,86${NB}€`, color: 'piedra'},
  {etiqueta: 'BASE', valor: 2500, texto: `2.500${NB}€`},
];
const colorPiedra = '#8D99AE';
esc(b2b, b3, {fondo: 'crema', subDy: 90}, [
  {tipo: 'ejemploP'},
  rot(`BASE DE COTIZACIÓN: 2.500${NB}€ AL${NB}MES`, 330, 0.05),
  rot(`30.000${NB}÷${NB}12`, 490, rel(b2b, 26) - 0.1),
  {tipo: 'barrasPaga', max: 3000, base: 1080, hMax: 540, centros: [300, 700], barras: [
    {...BARRAS[0], color: colorPiedra, en: 0.2},
    {...BARRAS[1], en: rel(b2b, 24) - 0.1},
  ]},
]);
// 3 · Explicación
esc(b3, b3b, {fondo: 'crema', subDy: 90}, [
  {tipo: 'ejemploP'},
  rot(`+357${NB}€ = 2${NB}EXTRAS${NB}÷${NB}12`, 330, 0.05),
  {tipo: 'barrasPaga', max: 3000, base: 1080, hMax: 540, centros: [300, 700], barras: [
    {...BARRAS[0], color: colorPiedra, en: -1},
    {...BARRAS[1], en: -1},
  ], tramo: {barra: 1, desde: 2142.86, hasta: 2500, en: rel(b3, 36) - 0.2, texto: 'tus 2 extras ÷ 12'}},
  {tipo: 'notas', lineas: ['Art. 147.1 LGSS'], en: 0.4, tamano: 40},
]);
// 3b · Cuota
esc(b3b, b4, {fondo: 'crema', subDy: 90}, [
  {tipo: 'ejemploP'},
  rot(`TU PARTE: 6,5${NB}% DE 2.500${NB}€`, 330, 0.05),
  rot(`162,50${NB}€ AL${NB}MES`, 500, rel(b3b, 47) - 0.4),
  {tipo: 'nominaPaga', y: 680, valor: 162.5, ini: rel(b3b, 47) - 0.1, dur: 1.6},
  {tipo: 'notas', lineas: ['4,70 + 1,55 + 0,10 + 0,15', 'Orden PJC/297/2026 · 2026'], en: 0.4, tamano: 40},
]);
// 4 · Giro
esc(b4, b5, {fondo: 'crema', subDy: 90}, [
  {tipo: 'ejemploP'},
  rot(`12${NB}MESES DE 162,50${NB}€`, 330, rel(b4, 62) - 0.3),
  {tipo: 'barrasPaga', max: 2000, base: 1080, hMax: 520, centros: [300, 700], igual: {en: rel(b4, 61)}, barras: [
    {etiqueta: '14 PAGAS', valor: 1950, texto: `1.950${NB}€`, color: colorPiedra, en: rel(b4, 54) - 0.1},
    {etiqueta: '12 PAGAS', valor: 1950, texto: `1.950${NB}€`, en: rel(b4, 58) - 0.1},
  ]},
]);
// 5 · Pregunta A/B
esc(b5, b6, {fondo: 'crema', subDy: 90}, [
  rot(`¿EXTRA EN${NB}DICIEMBRE O${NB}REPARTIDA?`, 330, 0.05, {tamano: 80}),
  {tipo: 'dosPaga', y: 720, en: 0.3},
]);
// 6 · Cierre
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: GANCHO, tamano: 104, pulso: true, guardaEn: 0.1},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: GANCHO, y: 330, tamano: 130, en: -1},
  {tipo: 'ejemploP'},
  {tipo: 'barrasPaga', max: 3000, base: 1150, hMax: 540, centros: [300, 700], barras: [
    {...BARRAS[0], color: colorPiedra, en: -1, dur: 0.01},
    {...BARRAS[1], en: -1, dur: 0.01},
  ]},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 90, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
