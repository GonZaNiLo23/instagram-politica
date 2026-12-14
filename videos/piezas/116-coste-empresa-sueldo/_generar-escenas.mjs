// 116 · Coste de empresa de un sueldo de 2.000 € (voz Rafalupi; voz.txt = 'Texto de voz limpio').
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
const nota = (lineas, en = 0.4, o = {}) => ({tipo: 'notas', lineas, en, tamano: 36, ...o});
const NB = ' ';
// 0 Imagina · 13 Tú · 22 Ella · 25 El grueso · 36 Paro · 46 Tu empresa · 55 Falta · 66 A ti · 76 ¿Lo has
const b2 = S(13), b2b = S(25), b3 = S(36), b4 = S(46), b5 = S(76);
const rel = (base, i) => r(t(i) - 0.1 - base);
const EJ = {tipo: 'ejemploH', y: 785, en: -0.4};

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `2.000${NB}€${NB}BRUTOS · 12${NB}PAGAS`, y: 330, tamano: 100, en: -1},
  {tipo: 'ejemploH', y: 555, en: -0.4},
  rot(`¿CUÁNTO PAGA TU${NB}EMPRESA?`, 655, rel(0, 7) - 0.2),
  {tipo: 'nominaCoste', y: 835, en: -0.3},
  nota(['Indefinido · 12 pagas (extras prorrateadas)', '· Cálculo propio'], 0.4),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  rot(`TÚ: 130${NB}€ (6,5${NB}%)`, 330, 0.1),
  rot(`EMPRESA: ¿?`, 420, rel(b2, 22) - 0.1),
  EJ,
  {tipo: 'costeBarras', y: 880, tuEn: 0.3, baseEn: rel(b2, 22) - 0.3, qEn: rel(b2, 22) + 0.1},
  nota(['Orden PJC/297/2026 · cálculo propio'], 0.4),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  rot(`CONTINGENCIAS COMUNES: 23,60${NB}% = 472${NB}€`, 330, 0.1),
  EJ,
  {tipo: 'costeBarras', y: 880, tuEn: -1, baseEn: -1, qEn: -1, gruesoEn: rel(b2b, 31) - 0.1},
  nota(['Fuente: BOE (Orden PJC/297/2026)'], 0.4),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`PARO 5,50${NB}% · 110${NB}€`, 330, 0.1),
  rot(`FOGASA 0,20${NB}% · 4${NB}€`, 410, 0.7),
  rot(`FORMACIÓN 0,60${NB}% · 12${NB}€`, 490, 1.2),
  rot(`MEI 0,75${NB}% · 15${NB}€`, 570, 1.7),
  rot(`= 141${NB}€`, 650, 2.5),
  EJ,
  {tipo: 'costeBarras', y: 880, tuEn: -1, baseEn: -1, gruesoEn: -1, restoEn: [0.15, 0.75, 1.25, 1.75]},
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`2.000 + 613 = 2.613${NB}€ (AL${NB}MENOS)`, 330, 0.1, {hasta: 3.5}),
  rot(`ACCIDENTES DE${NB}TRABAJO: ¿?`, 330, 3.6, {hasta: 7.4}),
  rot(`A TI: 1.870${NB}€ ANTES DE${NB}IRPF`, 330, 7.5),
  rot(`DIFERENCIA: 743${NB}€`, 520, 9.5),
  EJ,
  {tipo: 'costeBarras', y: 880, baseEn: -1, gruesoEn: -1, restoEn: [-1, -1, -1, -1], acciEn: 3.7, tuEn: 8.0, sinTajada: true, huecoEn: 9.6},
  nota(['IRPF = impuesto sobre la renta (retención)'], 7.6),
]);
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿LO HAS VISTO EN TU${NB}NÓMINA?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 430, sinFuentes: true},
  {tipo: 'nominaCoste', modo: 'aporta', y: 660, en: 0.2},
  nota(['Aportación de la empresa · Orden ESS/2098/2014'], 0.6),
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `TU${NB}EMPRESA PAGA${NB}MÁS`, y: 330, tamano: 104, en: -1},
  rot(`2.000${NB}€ → 2.613${NB}€+`, 640, -1),
  {tipo: 'ejemploH', y: 740, en: -1},
  {tipo: 'costeBarras', y: 880, tuEn: -1, baseEn: -1, gruesoEn: -1, restoEn: [-1, -1, -1, -1], acciEn: -1, huecoEn: -1, sinTajada: true},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 2.2, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
