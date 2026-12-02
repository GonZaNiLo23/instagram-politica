// 091 · La inflación baja, los precios no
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
// Índices: 9 ¿Pagas · 15 Imagina · 28 ciento · 30 La · 40 Si · 48 En · 52 bajaron · 61 Pero · 62 comparados · 67 siguen · 69 cuatro · 74 más · 76 ¿Notas · 84 Síguenos
const b2 = S(15), b3 = S(30), b4 = S(48), b5 = S(76), b7 = S(84);
const GANCHO = `BAJA LA INFLACIÓN: 4,1${NB}%`;

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: GANCHO, y: 330, tamano: 110, en: -1, hasta: S(9) - 0.05},
  {tipo: 'gancho', texto: '¿PAGAS MENOS?', y: 330, tamano: 110, en: S(9)},
  {tipo: 'golpeInfl', y: 790, cae: 0.8},
  {tipo: 'cestaInfl', x: 540, y: 1110, esc: 0.8, en: 1.2},
  nota(['Avance INE, 27-11-2026 · dato provisional hasta el 15-12'], -1),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot('EJEMPLO', 330, -1),
  rot(`100 € → ≈${NB}104 €`, 420, 0.05),
  {tipo: 'ticketInfl', y: 590, cambio: rel(b2, 28) - 0.1},
  nota(['Media del IPC · cálculo propio'], 0.3),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`INFLACIÓN = RITMO,${NB}NO${NB}NIVEL`, 330, 0.05),
  {tipo: 'rampaInfl', y: 1100, en: 0.3, nueva: rel(b3, 40) - 0.3},
  nota(['Tasa anual: últimos 12 meses'], 0.3),
]);
const a1 = rel(b4, 61) - 0.1;
esc(b4, b5, {fondo: 'crema'}, [
  rot(`MENSUAL (vs OCTUBRE): −0,6${NB}%`, 330, 0.05, {hasta: a1}),
  rot(`ANUAL (vs NOV${'‑'}2025): +4,1${NB}%`, 330, a1 + 0.05),
  {tipo: 'notas', lineas: ['Índice general de precios,', 'nov-2025 = 100'], en: 0.3, tamano: 40, y: 500},
  {tipo: 'indiceInfl', y: 880, en: 0.15, baja: rel(b4, 52) - 0.2, brecha: rel(b4, 67) - 0.2},
  {tipo: 'mitoInfl', y: 970, en: rel(b4, 62)},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 735, y: 825, tamano: 64, angulo: -4, desde: 40, en: rel(b4, 69)},
  {tipo: 'selloTexto', lineas: ['MITO'], x: 735, y: 1070, tamano: 64, angulo: 4, desde: 40, fondo: '#C8553D', en: rel(b4, 74)},
]);
esc(b5, b7, {fondo: 'crema'}, [
  rot(`¿LO NOTAS EN TU${NB}COMPRA?`, 330, 0.05),
  {tipo: 'golpeInfl', y: 700, solo41: true},
  {tipo: 'abSerie', a: 'SÍ', b: 'NO', y: 920, en: 0.5},
]);
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿LO NOTAS EN TU${NB}COMPRA?`, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `BAJA LA INFLACIÓN. ¿Y TU${NB}COMPRA?`, y: 330, tamano: 104, en: -1},
  {tipo: 'golpeInfl', y: 790, cae: 0.0},
  {tipo: 'cestaInfl', x: 540, y: 1110, esc: 0.8, en: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'investigations.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
