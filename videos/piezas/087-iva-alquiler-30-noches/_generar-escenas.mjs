// 087 · IVA del alquiler de piso por días (desde 1-12-2026)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 2.4);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.2) => ({tipo: 'notas', lineas, en, tamano: 40});
const NB = ' ';

// Índices: 12 Hasta · 26 por(cada cien) · 35 Si · 43 Una · 57 El · 71 ¿Piso
const b1 = S(12), b2 = S(35), b3 = S(43), b4 = S(57), b5 = S(71);

// 1 · Gancho
esc(0, b1, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `PISO${NB}POR${NB}DÍAS: IVA`, y: 330, tamano: 96, en: -1},
  rot('1 dic', 610, 0.8),
  {tipo: 'calAl', y: 780},
]);
// 2 · Primera prueba
const eEj = rel(b1, 26) - 0.2;
esc(b1, b2, {fondo: 'crema', fuente: 'BOE, RDL 29/2026, art. 7'}, [
  rot(`≤${NB}30${NB}noches · IVA${NB}10${NB}%`, 330, 0.05, {hasta: eEj - 0.1}),
  rot(`EJEMPLO: 100${NB}€ →${NB}+10${NB}€${NB}IVA`, 330, eEj),
  {tipo: 'nochesAl', y: 610, en: 0.2, dur: 2.0},
  {tipo: 'facturaAl', y: 830, en: eEj + 0.1},
]);
// 3a · Vive ahí
esc(b2, b3, {fondo: 'crema'}, [
  rot(`Vive${NB}ahí: exento`, 330, 0.05),
  {tipo: 'exentoAl', modo: 'casa', y: 740, en: 0.3},
]);
// 3b · Más de 30 noches
esc(b3, b4, {fondo: 'crema'}, [
  rot(`>${NB}30${NB}noches: exento`, 330, 0.05),
  {tipo: 'exentoAl', modo: 'noches', y: 680, en: 0.3},
]);
// 4 · Giro
esc(b4, b5, {fondo: 'crema', fuente: 'LIVA art. 91'}, [
  rot(`Hotel${NB}10${NB}% = piso${NB}por${NB}días${NB}10${NB}%`, 330, 0.05),
  {tipo: 'igualAl', y: 740, en: 0.3},
]);
// 5 · Cierre
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿PISO U${NB}HOTEL?`, cta: 'siguenos', tamano: 84, pulso: true, yFrase: 420},
  {tipo: 'abSerie', a: 'Piso', b: 'Hotel', y: 800, en: 0.6},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `PISO${NB}POR${NB}DÍAS: IVA`, y: 340, tamano: 96, en: -1},
  {tipo: 'calAl', y: 800},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 45, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
