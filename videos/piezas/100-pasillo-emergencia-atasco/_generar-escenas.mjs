// 100 · Atasco en autovía: el pasillo es obligatorio (art. 32 RGC)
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
// 7 Con(dos) · 21 Con(tres) · 37 Vale · 48 Lo(fija) · 57 Mañana · 72 Tres · 81 Síguenos
const b2 = S(7), b3 = S(21), b4 = S(37), b5 = S(48), b6 = S(57), b7 = S(72), b8 = S(81);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `ATASCO EN${NB}AUTOVÍA`, y: 330, tamano: 120, en: -1},
  rot(`PASILLO${NB}OBLIGATORIO`, 640, -1, {tamano: 80}),
  {tipo: 'autoviaP', carriles: 2, y0: 800, y1: 1190, enAbre: 1.0, zoom: 1.1},
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`2 CARRILES: PASILLO${NB}EN${NB}EL${NB}CENTRO`, 330, 0.05),
  {tipo: 'autoviaP', carriles: 2, y0: 640, y1: 1190, enAbre: 0.2, amb: rel(b2, 17) - 0.2, flechas: true},
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`3 O MÁS: ENTRE IZQUIERDO${NB}Y${NB}CONTIGUO`, 330, 0.05),
  {tipo: 'autoviaP', carriles: 3, y0: 640, y1: 1190, enAbre: rel(b3, 25) - 0.2, amb: rel(b3, 29), flechas: true},
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`AUTOPISTAS${NB}Y${NB}AUTOVÍAS`, 330, 0.05),
  {tipo: 'autoviaP', carriles: 3, y0: 560, y1: 1190, avanza: true},
]);
esc(b5, b6, {fondo: 'crema'}, [
  rot(`ART. 32 · EN VIGOR DESDE${NB}EL${NB}1-10-2026`, 330, 0.05),
  {tipo: 'normaP', y: 880, en: 0.2},
]);
esc(b6, b7, {fondo: 'crema'}, [
  rot(`MARTES 8 · 16:00–23:00`, 330, 0.05),
  {tipo: 'relojP', cx: 540, cy: 720, r: 220, en: 0.3},
  nota([`FUENTE: DGT`], 0.4),
]);
esc(b7, b8, {fondo: 'crema'}, [
  rot(`¿POR DÓNDE${NB}SE${NB}ABRE?`, 330, 0.05),
  {tipo: 'autoviaP', carriles: 3, y0: 640, y1: 1190, signo: true},
]);
esc(b8, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿POR DÓNDE${NB}SE${NB}ABRE?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `ATASCO:${NB}ABRE EL PASILLO`, y: 330, tamano: 104, en: -1},
  {tipo: 'autoviaP', carriles: 2, y0: 700, y1: 1190, enAbre: -5},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
