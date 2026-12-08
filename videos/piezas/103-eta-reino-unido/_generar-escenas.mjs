// 103 · ETA Reino Unido. Voz Rafalupi sin pausas añadidas; voz.txt = línea 39 del guion (Texto de voz limpio).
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
// 0 Pasaporte · 11 no · 13 Es · 23 Vale · 32 La respuesta · 38 día · 43 tres · 46 La necesita · 59 Quien · 66 estudiar · 71 ¿La · 81 Síguenos
const b2 = S(13), b3 = S(23), b4 = S(32), b5 = S(46), b6 = S(59), b7 = S(71);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `SIN${NB}PERMISO, NO${NB}EMBARCAS`, y: 330, tamano: 100, en: -1},
  {tipo: 'docDni', doc: 'pasaporte', x: 540, y: 980, esc: 2.0, en: -1},
  {tipo: 'selloTexto', lineas: ['DENEGADO'], y: 1020, x: 540, tamano: 72, en: rel(0, 11) - 0.1, suave: true, angulo: -6, fondo: '#C8553D'},
  nota(['Pasaporte español, no residentes'], 0.3),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`ETA${NB}=${NB}autorización electrónica de${NB}viaje`, 330, 0.05),
  {tipo: 'cifraGrandeSerie', valor: `20${NB}£`, sub: '(gov.uk)', y: 560, tam: 150, en: rel(b2, 18) - 0.3, pill: true},
  {tipo: 'docDni', doc: 'pasaporte', x: 700, y: 930, esc: 1.3, en: 0.1, marca: 'tick', marcaEn: 1.0, marcaDx: 0, marcaDy: 190},
  nota(['Fuente: GOV.UK'], 0.4),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`2 años o${NB}hasta que caduque el${NB}pasaporte`, 330, 0.05),
  {tipo: 'lineaEta', y: 960, en: 0.2, dur: 2.2, corte: 0.7},
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`Respuesta: 1${NB}día, hasta 3${NB}laborables`, 330, 0.05),
  {tipo: 'ejemploEta', x: 650, y: 790, en: 0.05},
  {tipo: 'calendarioX', mes: 'DICIEMBRE', primer: 1, dias: 31, x: 540, y: 920, cw: 118, ch: 84, diaMin: 14, diaMax: 20, en: 0.1,
    rellenos: [{d0: 14, d1: 14, en: rel(b4, 38) - 0.1, paso: 0.1}, {d0: 15, d1: 16, en: rel(b4, 43) - 0.1, paso: 0.35}]},
]);
esc(b5, b6, {fondo: 'crema'}, [
  rot(`Cada viajero, bebés${NB}incluidos`, 330, 0.05),
  {tipo: 'familiaEta', y: 780, en: 0.3, suma: rel(b5, 56) - 0.3},
  nota([`4 × 20 £ = 80 £ (cálculo propio, sin reembolso)`], 0.9),
]);
esc(b6, b7, {fondo: 'crema'}, [
  {tipo: 'tarjetaEta', lineas: ['Permiso para vivir,', 'trabajar o estudiar'], y: 330, en: 0.05, tick: rel(b6, 70) - 0.1},
  {tipo: 'tarjetaEta', lineas: ['Pasaporte británico', 'o irlandés'], y: 640, en: rel(b6, 66) - 0.2, tick: 0.5},
  {tipo: 'docDni', doc: 'permiso', x: 300, y: 1010, esc: 1.0, en: 0.4},
  {tipo: 'docDni', doc: 'pasaporte', x: 700, y: 1010, esc: 1.0, en: rel(b6, 66) - 0.1},
]);
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿CON MARGEN O${NB}A${NB}ÚLTIMA HORA?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 400},
  {tipo: 'docDni', doc: 'pasaporte', x: 540, y: 830, esc: 1.2, en: -1, marca: 'tick', marcaEn: 0.4, marcaDy: 170},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `SIN${NB}PERMISO, NO${NB}EMBARCAS`, y: 330, tamano: 100, en: -1},
  {tipo: 'docDni', doc: 'pasaporte', x: 540, y: 980, esc: 2.0, en: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
