// 110 · Rebajas: el precio anterior son treinta días. Voz Rafalupi + pausa de 2 s antes de "Las infracciones" (_pausa.mjs).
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
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
// 0 Ese · 12 Es el menor · 25 Si una tienda · 40 Salvo · 50 Las infracciones · 62 Para reclamar · 73 ¿Comparas
const b2 = S(12), b2b = S(25), b3 = S(40), b4 = S(50), b4b = S(62), b5 = S(73);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `PRECIO TACHADO: 30${NB}DÍAS`, y: 305, tamano: 140, en: -1},
  {tipo: 'reglaPre', y: 990, golpe: true, etiqueta: 1.3},
  {tipo: 'selloTexto', lineas: ['ART. 20', 'LEY 7/1996'], x: 700, y: 745, tamano: 64, en: 1.6, hasta: b2 - 0.2, suave: true, angulo: -3},
  nota(['Precio anterior en ofertas con precio rebajado', 'Fuente: BOE, art. 20'], 0.3),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  {tipo: 'ejemploH', y: 335, en: -0.4},
  rot(`El menor de los${NB}30 días${NB}previos`, 425, 0.05),
  rot(`Productos${NB}idénticos`, 615, Math.max(2.3, rel(b2, 18) - 0.3)),
  {tipo: 'seriePre', y: 1010, en: 0.05},
]);
esc(b2b, b3, {fondo: 'crema'}, [
  {tipo: 'ejemploH', y: 335, en: -0.4},
  rot(`Precio anterior + precio${NB}reducido`, 440, 0.05),
  {tipo: 'cajasPre', y: 930, en: 0.1},
  nota(['Art. 20.1'], 0.4),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`Excepción: a la venta por${NB}primera${NB}vez`, 330, 0.05),
  rot(`Si el comercio lo vende por primera${NB}vez`, 540, 2.4),
  {tipo: 'relojPre', x: 250, y: 830, en: 0.3},
  {tipo: 'reglaPre', y: 1010, en: 0.05, tacha: 3.2},
]);
esc(b4, b4b, {fondo: 'crema'}, [
  rot(`Sanciona cada comunidad${NB}autónoma`, 330, 0.05),
  rot(`Consumo de tu${NB}comunidad`, 520, 2.1),
  {tipo: 'mapaCcaa', x: 90, y: 600, esc: 0.36, modo: 'uno', tono: '#8D99AE', canarias: true, canX: 40, canY: 1060, canEsc: 0.5, en: 0.1,
   ilumina: ['Galicia', 'Asturias', 'Cantabria', 'País Vasco', 'Navarra', 'La Rioja', 'Aragón', 'Cataluña', 'Castilla y León', 'Madrid', 'Castilla-La Mancha', 'Extremadura', 'C. Valenciana', 'Murcia', 'Andalucía', 'Baleares', 'Canarias'].map((c, i) => ({ccaa: c, en: r(0.5 + i * 0.16)}))},
  nota(['Art. 63.1'], 0.4),
]);
esc(b4b, b5, {fondo: 'crema'}, [
  rot('Guarda el tique', 330, 0.05),
  {tipo: 'tiquePre', x: 540, y: 850, esc: 1.8, en: 0.2},
  {tipo: 'notas', lineas: ['Fuente: CEC-España (3-1-2025)'], en: 0.3, tamano: 44},
]);
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿COMPARAS O${NB}TE${NB}FÍAS DEL${NB}CARTEL?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 400, sinFuentes: true},
  {tipo: 'abSerie', a: 'Comparas', b: 'Te fías', neutro: true, y: 700, en: 0.5},
  {tipo: 'reglaPre', y: 1000, en: -1, barrido: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `PRECIO ANTERIOR: 30${NB}DÍAS`, y: 330, tamano: 120, en: -1},
  {tipo: 'reglaPre', y: 900, golpe: true},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 2.2, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
