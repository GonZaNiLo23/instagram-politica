// 114 · Depósitos FGD 100.000 €. Voz Rafalupi (voz.txt = 'Texto de voz limpio').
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
// 0 Si · 12 Imagina · 30 Lo paga · 38 El límite · 48 Repartidos · 61 El Fondo · 66 siete · 72 Hasta · 78 ¿Tus
const b2 = S(12), b2b = S(30), b3 = S(48) - 0.8, b4 = S(61), b5 = S(78);
const rel = (base, i) => r(t(i) - 0.1 - base);
const PIE = 'Depósitos (cuentas, imposiciones). Los valores tienen su propio tope de 100.000 €. Excepciones temporales: ver post.';

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `100.000${NB}€`, y: 330, tamano: 140, en: -1},
  rot(`SI QUIEBRA TU BANCO: HASTA 100.000${NB}€ EN DEPÓSITOS`, 500, 0.2),
  {tipo: 'golpeFgd', y: 760, en: 0, grieta: 1.1},
  nota(['Fuente: BOE'], 0.3),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  {tipo: 'ejemploH', y: 335, en: -0.4},
  rot(`150.000${NB}€ → 100.000${NB}€ cubiertos`, 430, 0.05),
  {tipo: 'barraFgd', y: 700, en: 0.2, fueraEn: rel(b2, 22) + 0.2},
  rot(`50.000${NB}€ fuera de la garantía`, 930, rel(b2, 26)),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  rot('Lo paga el Fondo de Garantía de Depósitos', 330, 0.05),
  {tipo: 'edificioFgd', y: 560, en: 0.1, fusionEn: rel(b2b, 44)},
  rot(`Por persona y por entidad, no por cuenta`, 960, rel(b2b, 38) - 0.35),
  nota([PIE], 0),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`2 entidades distintas × 100.000${NB}€`, 330, 0.05),
  rot(`Dos marcas de la misma entidad = un tope`, 500, 2.0),
  {tipo: 'duoFgd', y: 740, en: 0.2},
  {tipo: 'selloTexto', lineas: ['CUBIERTO'], x: 540, y: 840, tamano: 64, en: 2.0, suave: true, angulo: -3},
  nota([PIE], 0),
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`7 días hábiles`, 330, 0.05),
  rot(`Hasta 2018: 20 días hábiles`, 430, rel(b4, 72) - 0.5),
  {tipo: 'calFgd', y: 650, en: 0.1, sieteEn: Math.max(0.5, rel(b4, 66) - 0.3), veinteEn: rel(b4, 72)},
  nota([`2019–20: 15 · 2021–23: 10 · desde 2024: 7 (RD 2606/1996, DT 6.ª)`], 0.4),
]);
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿TUS AHORROS: UN BANCO O${NB}REPARTIDOS?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 400, sinFuentes: true},
  {tipo: 'abSerie', a: 'Un banco', b: 'Repartidos', neutro: true, y: 700, en: 0.5},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `100.000${NB}€ ¿Y SI TIENES MÁS?`, y: 330, tamano: 104, en: -1},
  {tipo: 'golpeFgd', y: 800, en: -5, grieta: -5},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 2.2, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2), {b2, b2b, b3, b4, b5});
