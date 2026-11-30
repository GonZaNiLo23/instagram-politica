// 088 · Baja médica: la base de cotización es la de octubre (Cómo funciona)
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
const nota = (lineas, en = 0.2, tamano = 40) => ({tipo: 'notas', lineas, en, tamano});
const NB = ' ';

// Índices: 13 Imagina · 33 La · 44 Si · 52 Casos · 62 trastorno · 72 ¿Qué
const b1 = S(13), b2 = S(33), b3 = S(52), b4 = S(62), b5 = S(72);

// 1 · Gancho
esc(0, b1, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `BAJA${NB}EN DICIEMBRE: SE${NB}MIRA OCTUBRE`, y: 330, tamano: 100, en: -1},
  {tipo: 'calBaja', y: 920, flecha: 1.2},
  nota(['Enfermedad común o accidente no laboral', 'Fuente: BOE'], 0.9),
]);
// 2 · Primera prueba
esc(b1, b2, {fondo: 'crema'}, [
  rot(`EJEMPLO: baja el 15‑11`.replace('15‑11', '15‑12'), 330, 0.05),
  {tipo: 'calBaja', y: 520, golpe: false, marca: 0.2, gris: rel(b1, 25), oct: rel(b1, 27)},
  {tipo: 'nominaBaja', y: 880, en: rel(b1, 23), enTxt: rel(b1, 28)},
  nota(['Base de cotización = lo que consta', 'en tu nómina para cotizar'], 0.3, 36),
]);
// 2b · Contexto
esc(b2, b3, {fondo: 'crema'}, [
  rot('Mes anterior al mes previo', 330, 0.05),
  {tipo: 'lineaBaja', y: 520, casillas: rel(b2, 47), sello: rel(b2, 36)},
  nota(['Cobro mensual, alta todo el mes: entre 30', 'Altas recientes: otro cálculo'], 0.9),
]);
// 3 · Explicación
esc(b3, b4, {fondo: 'crema'}, [
  rot(`2 casos nuevos · sin${NB}cotización${NB}mínima`, 330, 0.05, {hasta: 2.25}),
  rot('1) Menopausia: patología limitante, codificada', 330, 2.3),
  {tipo: 'tarjetaBaja', caso: 'meno', y: 600, en: 0.2},
]);
// 4 · Giro
esc(b4, b5, {fondo: 'crema'}, [
  rot('2) Violencia de género: lesiones acreditadas', 330, 0.05),
  {tipo: 'tarjetaBaja', caso: 'meno', y: 600, en: -1},
  {tipo: 'tarjetaBaja', caso: 'viol', y: 900, en: 0.3},
  nota(['Con documentos oficiales previos al alta'], 0.6),
]);
// 5 · Cierre
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿ÚLTIMO MES O${NB}DOS MESES${NB}ANTES?`, cta: 'siguenos', tamano: 76, pulso: true, yFrase: 420},
  {tipo: 'abSerie', a: 'Último mes', b: '2 meses antes', y: 800, en: 0.6},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `BAJA${NB}EN DICIEMBRE: SE${NB}MIRA OCTUBRE`, y: 340, tamano: 100, en: -1},
  {tipo: 'calBaja', y: 920, flecha: 0, golpe: false},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 70, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
