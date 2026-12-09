// 106 · Garantía 3 años en regalos. Voz Rafalupi sin pausas; voz.txt = línea 2 de "Texto de voz limpio".
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 0.7);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
// 0 Regalos · 13 Se cuenta · 20 Los dos · 33 Tiene que probar · 42 El tercer · 52 La Comunidad · 65 Si es regalo · 75 ¿Guardas
const b2 = S(13), b2b = S(20), b3 = S(42), b4 = S(52), b4b = S(65), b5 = S(75);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `3${NB}AÑOS DE GARANTÍA, NO${NB}2`, y: 330, tamano: 110, en: -1},
  {tipo: 'golpeGar', y: 900, en: -1},
  nota(['Compra nueva a un comercio · Fuente: BOE'], 0.3),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  rot(`Plazo: desde la${NB}entrega`, 330, 0.05),
  {tipo: 'lineaGar', y: 760, en: 0.05, fill: {de: 0, a: 3, en: 0.3, dur: 2.0}},
  nota(['Art. 120'], 0.4),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  rot(`Años 1–2: presunción a${NB}tu${NB}favor`, 330, 0.05),
  {tipo: 'lineaGar', y: 600, en: -1, llena: 3, anios: false, verdeEn: 0.2},
  rot(`lo prueba el${NB}vendedor`, 800, rel(b2b, 33) - 0.1),
  {tipo: 'balanzaGar', y: 1010, en: 0.3, de: 0, a: -9},
  nota(['Art. 121'], 0.4),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`Año 3: lo${NB}pruebas${NB}tú`, 330, 0.05),
  {tipo: 'lineaGar', y: 600, en: -1, llena: 3, anios: false, verdeEn: -1, grisEn: 0.2},
  {tipo: 'balanzaGar', y: 1010, en: -1, ini: -9, de: -9, a: 0},
]);
esc(b4, b4b, {fondo: 'crema'}, [
  rot(`Conserva tique o${NB}factura`, 330, 0.05),
  {tipo: 'lineaGar', y: 560, en: -1, llena: 3, anios: false, verdeEn: -1, grisEn: -1, tique: {en: 0.3, quita: 2.7, vuelve: 3.8}},
  nota(['Fuente: Comunidad de Madrid'], 0.4),
]);
esc(b4b, b5, {fondo: 'crema'}, [
  rot('pídelo', 330, rel(b4b, 68) - 0.3),
  {tipo: 'pideGar', y: 760, en: 0.05},
]);
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿GUARDAS EL${NB}TIQUE O${NB}LO${NB}TIRAS?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 400},
  {tipo: 'abSerie', a: 'Guardas', b: 'Tiras', neutro: true, y: 700, en: 0.5},
  {tipo: 'tiqueGar', x: 540, y: 1055, esc: 0.5, en: 0.2},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `REGALOS${NB}NUEVOS: 3${NB}AÑOS DE${NB}GARANTÍA`, y: 330, tamano: 88, en: -1},
  {tipo: 'lineaGar', y: 760, en: -1, llena: 3, anios: false, verdeEn: -1, grisEn: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
