// 112 · MEI enero 2027. Voz Rafalupi (voz.txt = 'Texto de voz limpio').
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const DUR = r(T.duracion + 1.5);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
// 0 Si · 9 Imagina · 18 cuarenta · 23 Es · 31 Fondo · 34 En · 38 tú · 46 La empresa · 53 tres · 54 Sube · 59 el cero · 65 cuatro · 68 sigue · 73 ¿Revisas
const b2 = S(9), b2b = S(23), b3 = S(34), b4 = S(54), b5 = S(73);
const rel = (base, i) => r(t(i) - 0.1 - base);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: 'EN ENERO COTIZAS MÁS', y: 305, tamano: 104, en: -1},
  rot(`¿HASTA${NB}CUÁNDO?`, 640, Math.max(0.5, rel(0, 7) - 0.3)),
  {tipo: 'nominaMei', y: 740, zoom: true, soloMEI: true, en: -1},
  nota(['Asalariados · BOE'], 0.4),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  {tipo: 'ejemploH', y: 335, en: -0.4},
  rot(`BASE${NB}2.000${NB}€`, 430, 0.05),
  rot(`3,00${NB}€ → 3,40${NB}€`, 515, 0.5),
  {tipo: 'nominaMei', y: 720, en: 0.05, salta: Math.max(1.2, rel(b2, 18) - 0.1)},
  nota(['Cálculo propio con datos del BOE'], 0.4),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  rot(`MEI = Mecanismo de Equidad${NB}Intergeneracional`, 330, 0.05),
  rot(`Fondo de Reserva de la${NB}Seguridad${NB}Social`, 575, 2.0),
  {tipo: 'huchaMei', y: 790, en: 0.1},
  nota(['Ley General de la Seguridad Social'], 0.4),
]);
const e38 = Math.max(0.5, rel(b3, 38) - 0.2), e46 = rel(b3, 46) - 0.1, e53 = rel(b3, 50);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`2027: TRABAJADOR${NB}0,17${NB}%`, 330, e38),
  rot(`EMPRESA${NB}0,83${NB}%`, 430, e46),
  rot(`TOTAL${NB}1${NB}PUNTO`, 530, e53),
  {tipo: 'barraMei', y: 690, en: 0.1, enA: e38, enB: e46},
  nota(['% sobre la base de cotización'], 0.4),
]);
const e59 = rel(b4, 59) - 0.1, e68 = rel(b4, 68) - 0.2;
esc(b4, b5, {fondo: 'crema'}, [
  rot(`2029: 4,00${NB}€ (BASE 2.000${NB}€, EJEMPLO)`, 330, e59),
  rot(`2030–2050:${NB}0,2${NB}%`, 580, e68),
  {tipo: 'escaleraMei', y: 1110, ens: [0.2, 0.7, 1.2, rel(b4, 56), e68 - 0.2], hi: [{i: 1, en: 0.9}, {i: 3, en: rel(b4, 58)}]},
  nota(['Trabajador, %', 'Cálculo propio'], 0.4),
]);
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿CADA MES O SOLO${NB}SI${NB}CAMBIA?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 400, sinFuentes: true},
  {tipo: 'abSerie', a: 'Cada mes', b: 'Solo si cambia', neutro: true, y: 700, en: 0.5},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: 'EN ENERO COTIZAS MÁS', y: 330, tamano: 112, en: -1},
  {tipo: 'nominaMei', y: 760, soloMEI: true, en: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 2.2, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2), {e38, e46, e53, e59, e68});
