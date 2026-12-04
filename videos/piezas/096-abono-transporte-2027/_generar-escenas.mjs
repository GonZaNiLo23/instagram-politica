// 096 · Abono transporte 2027 (flash, Cómo funciona). Genera escenas.json desde tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 1.2);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
const H = '‑';
// 11 Lo · 18 Aún · 25 Mantiene · 39 Pero · 43 Desde · 56 Lo(decide) · 62 Tu · 75 ¿Debe · 84 Síguenos
const b2 = S(11), b3 = S(25), b3b = S(43), b4 = S(56), b5 = S(75), b6 = S(84);
const GANCHO = `ABONO${NB}2027: ¿Y${NB}DESDE${NB}JULIO?`;

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: GANCHO, y: 330, tamano: 88, en: -1},
  {tipo: 'cifraGrandeSerie', valor: `20${NB}%`, y: 820, tam: 220, en: -1},
  {tipo: 'selloTexto', lineas: ['?'], x: 700, y: 1000, tamano: 100, angulo: -4, desde: 40, en: S(8) - 0.1},
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`DECRETO${H}LEY 45/2026`, 330, 0.05),
  rot(`PENDIENTE DE${NB}CONVALIDAR`, 440, rel(b2, 18) - 0.1),
  {tipo: 'dib', nombre: 'lista', x: 540, y: 800, tamano: 360, en: 0.2, dur: 0.8},
  {tipo: 'selloTexto', lineas: [`BOE 25${H}11${H}2026`], x: 540, y: 960, tamano: 64, angulo: -4, desde: 40, suave: true, en: 0.9},
]);
esc(b3, b3b, {fondo: 'crema'}, [
  rot(`ABONOS GENERALES · ENE–JUN${NB}2027: 20${NB}%`, 330, 0.05),
  {tipo: 'barrasVSerie', barras: [
    {etiqueta: 'ENE–JUN', valor: 20, prefijo: '', en: 0.5, dur: 0.8},
  ], max: 30, base: 1100, hMax: 420, w: 220, centros: [300], tamEtiqueta: 64, vivo: true},
  nota([`Cercanías: abono 20${NB}€/mes`], rel(b3, 39)),
]);
esc(b3b, b4, {fondo: 'crema'}, [
  rot(`JUL–DIC: ESTADO, HASTA 10${NB}PUNTOS${NB}MENOS`, 330, 0.05),
  {tipo: 'barrasVSerie', barras: [
    {etiqueta: 'ENE–JUN', valor: 20, prefijo: '', en: -1, dur: 0.05},
    {etiqueta: 'JUL–DIC', valor: 10, color: '#8D99AE', sinValor: true, en: 0.3, dur: 0.6},
  ], tramo: {barra: 1, desde: 10, hasta: 20, en: rel(b3b, 52)}, max: 30, base: 1100, hMax: 420, w: 220, centros: [300, 700], tamEtiqueta: 64, vivo: true},
  {tipo: 'selloTexto', lineas: ['HASTA 10', 'PUNTOS MENOS'], x: 610, y: 505, tamano: 64, angulo: -4, desde: 40, suave: true, en: rel(b3b, 52)},
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`DECIDE: CONSEJO DE${NB}MINISTROS`, 330, 0.05),
  rot(`TU COMUNIDAD ELIGE: PAGAR O${NB}BAJAR`, 540, rel(b4, 62) - 0.1),
  {tipo: 'abSerie', a: 'PAGAR', b: 'BAJAR', y: 860, en: rel(b4, 68) - 0.1},
]);
esc(b5, b6, {fondo: 'crema'}, [
  rot(`¿ESTADO O${NB}TU${NB}COMUNIDAD?`, 330, 0.05, {tamano: 80}),
  {tipo: 'abSerie', a: 'ESTADO', b: 'COMUNIDAD', y: 720, en: 0.3},
]);
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: GANCHO, tamano: 80, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: GANCHO, y: 330, tamano: 88, en: -1},
  {tipo: 'cifraGrandeSerie', valor: `20${NB}%`, y: 820, tam: 220, en: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
