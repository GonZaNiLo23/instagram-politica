// 094 · Paro y afiliación, noviembre 2026
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 1.0);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
const H = '‑';
// Índices: 8 Y(el paro) · 15 En · 27 paro · 36 Afiliado · 40 Parado · 45 en(los servicios) · 51 Quien · 58 qué · 62 paro. · 63 Y(la regularización) · 75 ¿Qué · 83 Síguenos
const b2 = S(15), b3 = S(36), b3b = S(40), b4 = S(51), b4b = r(t(63) - 0.5), b5 = S(75), b7 = S(83);
const G1 = `CASI${NB}788.000 AFILIADOS${NB}MÁS`;
const G2 = `EL${NB}PARO, CASI IGUAL: ¿POR${NB}QUÉ?`;

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: G1, y: 330, tamano: 98, en: -1, hasta: S(8) - 0.05},
  {tipo: 'gancho', texto: G2, y: 330, tamano: 100, en: S(8)},
  {tipo: 'barrasVSerie', barras: [
    {etiqueta: 'AFILIADOS', valor: 787895, en: -1, dur: 1.6, prefijo: '+', sufijo: '', miles: true},
    {etiqueta: 'PARO', valor: 6562, color: '#C8553D', en: S(8), dur: 0.3, prefijo: '-', sufijo: '', miles: true},
  ], max: 787895, base: 1100, hMax: 340, w: 200, centros: [300, 700], tamEtiqueta: 64, vivo: true},
  {tipo: 'selloTexto', lineas: ['?'], x: 700, y: 830, tamano: 88, angulo: -4, desde: 40, en: S(12) - 0.1},
  nota(['Seguridad Social · noviembre 2026 · en un año'], -1),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`12 MESES A NOV${H}2026`, 330, 0.05),
  rot(`PARO: -6.562${NB}PERSONAS`, 440, rel(b2, 27) - 0.05),
  {tipo: 'barrasVSerie', barras: [
    {etiqueta: 'AFILIADOS', valor: 3.61, en: 0.3, dur: 0.05, prefijo: '+', sufijo: `${NB}%`, dec: 2},
    {etiqueta: 'PARADOS', valor: 0.27, color: '#C8553D', en: rel(b2, 26), dur: 0.05, prefijo: '-', sufijo: `${NB}%`, dec: 2},
  ], max: 4, base: 1100, hMax: 400, w: 200, centros: [300, 700], tamEtiqueta: 64, vivo: true},
  nota(['Variación en 12 meses, %', 'Afiliados: cálculo propio', 'Fuente: La Moncloa (SEPE y Seguridad Social)'], 0.3),
]);
esc(b3, b3b, {fondo: 'crema'}, [
  rot(`AFILIADO${NB}=${NB}COTIZA`, 330, 0.05),
  {tipo: 'icono', nombre: 'nomina', x: 540, y: 900, tamano: 440, en: 0.1, dur: 0.8},
]);
esc(b3b, b4, {fondo: 'crema'}, [
  rot(`PARADO REGISTRADO =${NB}INSCRITO`, 330, 0.05),
  rot(`EN LOS SERVICIOS DE${NB}EMPLEO`, 560, rel(b3b, 45) - 0.05, {tamano: 64}),
  {tipo: 'icono', nombre: 'nomina', x: 300, y: 1090, tamano: 300, en: -1, dur: 0.4},
  {tipo: 'dib', nombre: 'lista', x: 780, y: 1090, tamano: 300, en: 0.1, dur: 0.8},
]);
esc(b4, b4b, {fondo: 'crema'}, [
  rot(`COTIZAR ≠ ESTAR EN${NB}EL${NB}PARO`, 330, 0.05),
  rot(`DOS LISTAS${NB}DISTINTAS`, 540, rel(b4, 58) - 0.1),
  {tipo: 'icono', nombre: 'nomina', x: 300, y: 1090, tamano: 300, en: -1, mover: {x: 300, y: 990, en: 0.4, dur: 0.8}},
  {tipo: 'dib', nombre: 'lista', x: 780, y: 1090, tamano: 300, en: -1, mover: {x: 840, y: 1090, en: 0.4, dur: 0.8}},
]);
esc(b4b, b5, {fondo: 'crema'}, [
  rot(`REGULARIZACIÓN: 544.810 EN${NB}ALTA (30${H}11)`, 330, 0.05),
  {tipo: 'cifraGrandeSerie', valor: '544.810', y: 800, tam: 190, en: 0.4},
  {tipo: 'icono', nombre: 'nomina', x: 800, y: 1120, tamano: 240, en: 0.2, dur: 0.8, vibra: [1.4, 4.2], mover: {x: 800, y: 1120, en: 1.0, dur: 3.0, arco: 70}},
  nota(['Dato de fin de mes; no se resta de la media'], 0.4),
]);
esc(b5, b7, {fondo: 'crema'}, [
  rot(`¿QUÉ MIDE MEJOR EL${NB}EMPLEO?`, 330, 0.05),
  {tipo: 'abSerie', a: 'AFILIADOS', b: 'PARO', y: 700, en: 0.4},
  rot(`LISTAS DISTINTAS + REGULARIZACIÓN`, 980, 1.0),
]);
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿QUÉ MIDE MEJOR EL${NB}EMPLEO?`, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `CASI${NB}788.000 AFILIADOS${NB}MÁS. EL${NB}PARO,${NB}IGUAL`, y: 330, tamano: 100, en: -1},
  {tipo: 'barrasVSerie', barras: [
    {etiqueta: 'AFILIADOS', valor: 787895, en: -1, dur: 0.01, sinValor: true},
    {etiqueta: 'PARO', valor: 6562, color: '#C8553D', en: -1, dur: 0.01, sinValor: true},
  ], max: 787895, base: 1100, hMax: 400, w: 200, centros: [300, 700], tamEtiqueta: 64},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'investigations.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
