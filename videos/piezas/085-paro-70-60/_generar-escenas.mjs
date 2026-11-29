// 085 · Paro: 70 % los 180 primeros días, luego 60 %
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
const TINTA = '#14213D';
const EJ = (y, en = 0.05) => rot('EJEMPLO', y, en, {color: TINTA});

// Índices: 0 Paro · 12 Imagina · 19 Los primeros · 26 Después · 32 La base · 47 Pero hay techo · 68 Setenta · 74 ¿Te parece · 84 Síguenos
const b2 = S(12), b2b = S(32), b3 = S(47), b5 = S(68), b5b = S(73), b5c = S(84);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'ganchoP', a: '70 %', b: '180 DÍAS', y: 310, tamano: 130},
  rot('70 % de tu base reguladora', 620, 1.0),
  {tipo: 'escalonP', y: 1190, h: 330, ini: 0.05, dur: 1.2, cae: 1.5},
  nota(['Prestación contributiva · Fuente: SEPE'], 2.0),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  EJ(330),
  rot('Base reguladora: 1.500 €/mes', 420, 0.05),
  {tipo: 'barrasP', y: 1180, hMax: 440, en1: rel(b2, 19) - 0.3, en2: rel(b2, 26) - 0.2},
  nota(['Cálculo propio con las reglas del SEPE'], 0.3),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  EJ(330),
  rot('Base reguladora = media de tus bases de cotización', 420, 0.05),
  {tipo: 'calP', y: 780, en: 0.3, junta: 2.4, yCifra: 1060},
  nota(['No es tu sueldo neto'], 2.0),
]);
esc(b3, b5, {fondo: 'crema'}, [
  rot('Mínimo y máximo de la prestación, por hijos a cargo', 330, 0.05, {hasta: rel(b3, 55) - 0.15}),
  rot('Base > 1.750 € → menos del 70 %', 330, rel(b3, 55) - 0.05),
  {tipo: 'bandaP', y: 720, en: 0.4, pulsa: rel(b3, 55)},
  {tipo: 'tarjetasP', filas: ['SIN HIJOS: 560 – 1.225 €', '1 HIJO: 749 – 1.400 €', '2 O MÁS: 749 – 1.575 €'], y: 890, en: 1.5, paso: 0.5},
  nota(['IPREM 2026: 600 €/mes. Cuantías mensuales, SEPE'], 0.3),
]);
esc(b5, b5b, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `70${NB}%${NB}→${NB}60${NB}%`, y: 330, tamano: 110, en: 0.05},
  {tipo: 'escalonP', y: 1190, h: 330, lleno: true, cae: 0.4},
]);
esc(b5b, b5c, {fondo: 'crema'}, [
  rot('¿Te parece bien que baje a los 180 días?', 330, 0.05),
  {tipo: 'botonesP', y: 860, en: 0.6},
]);
esc(b5c, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `70${NB}%${NB}→${NB}60${NB}%`, pregunta: '¿Te parece bien que baje a los 180 días?', cta: 'siguenos', tamano: 104, pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'ganchoP', a: '70 %', b: '180 DÍAS', y: 330, tamano: 130},
  rot('PRESTACIÓN POR DESEMPLEO', 700, -1),
  {tipo: 'escalonP', y: 1190, h: 330, lleno: true, cae: -1},
].filter(Boolean)}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 90, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
