// 098 · Cuánto de tu cajetilla es del Estado (BOE 5-12-2026)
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
// 10 Es · 23 La(más cara) · 27 El(precio) · 37 la(ley) · 39 El(Comisionado) · 48 Pero · 52 el(Estado) · 59 ¿Prefieres · 70 Síguenos
const b2 = S(10), b3 = S(27), b4 = S(48), b5 = S(59), b6 = S(70);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `4,60${NB}€`, y: 330, tamano: 140, en: -1},
  rot(`¿CUÁNTO ES DEL${NB}ESTADO?`, 520, -1, {tamano: 72}),
  {tipo: 'cajetillaT', x: 540, y: 1190, w: 300, h: 400, en: -1},
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`Cajetilla de 20 · BOE${NB}5-12`, 330, 0.05),
  rot(`Más cara: 10,75${NB}€`, 510, rel(b2, 23)),
  rot(`Península e Illes${NB}Balears`, 600, 0.9),
  {tipo: 'escaleraT', base: 1170, enB: 0.2, enA: rel(b2, 24)},
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`FIJA: fabricante o${NB}importador`, 330, 0.05),
  rot(`Ley 13/1998, art.${NB}4`, 510, rel(b3, 37) - 0.2),
  rot(`PUBLICA: Comisionado`, 600, rel(b3, 39)),
  {tipo: 'fabricaT', y: 1160, en: 0.2, enF: rel(b3, 39) - 0.3, enD: rel(b3, 47) - 0.6},
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`IMPUESTOS: 3,80 de 4,60${NB}€`, 330, rel(b4, 52) - 0.3),
  {tipo: 'barraImpT', y: 960, enTramo: rel(b4, 52)},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 660, y: 560, tamano: 64, angulo: 6, desde: 40, suave: true, en: rel(b4, 56) + 0.1},
  nota([`Cálculo propio · Ley 38/1992, art. 60 + IVA${NB}21${NB}%`], 0.3),
]);
esc(b5, b6, {fondo: 'crema'}, [
  rot(`¿Fabricante o${NB}Estado?`, 330, 0.05),
  {tipo: 'abSerie', a: 'FABRICANTE', b: 'ESTADO', y: 800, en: 0.4},
]);
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿FABRICANTE O${NB}ESTADO?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `4,60${NB}€: 3,80${NB}SON IMPUESTOS`, y: 330, tamano: 104, en: -1},
  {tipo: 'cajetillaT', x: 540, y: 1250, w: 340, h: 460, en: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
