// 108 · Cesta de Navidad = retribución. Voz Rafalupi; voz.txt = línea 41 del guion (texto de voz limpio).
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
// 0 Tu · 8 ¿Y el comedor · 11 Para la ley · 20 Es lo que · 24 gratis · 33 uso · 35 En cambio · 41 comedor · 48 ¿Prefieres
const b2 = S(11), b3 = S(20), b4 = S(35), b5 = S(48);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `CESTA${NB}DE EMPRESA${NB}= RETRIBUCIÓN`, y: 330, tamano: 108, en: -1},
  {tipo: 'cestaCe', x: 300, y: 1070, esc: 1.05, en: -1, abreEn: 0.2},
  {tipo: 'nominaCe', y: 740, en: 0.45},
  {tipo: 'bandejaCe', x: 690, y: 1100, esc: 1.0, en: rel(0, 8) - 0.15, interroga: true},
  nota(['Fuente: Ley del IRPF, arts. 17 y 42'], 0.3),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot('Renta en especie', 330, 0.05),
  {tipo: 'nominaCe', y: 780, en: -1, pastilla: 'EN ESPECIE', pEn: 0.5},
  {tipo: 'cestaCe', x: 300, y: 1100, esc: 1.15, en: -1, abreEn: -1},
  nota(['Arts. 17.1 y 42.1 LIRPF'], 0.4),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`Gratis o por debajo del${NB}precio normal de${NB}mercado`, 330, 0.05),
  {tipo: 'preciosCe', y: 800, en: rel(b3, 24) - 0.2},
  {tipo: 'selloTexto', lineas: ['USO', 'PARTICULAR'], x: 300, y: 1040, en: rel(b3, 33) - 0.2, suave: true, tamano: 64},
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`Comedor de${NB}empresa: exento, con${NB}condiciones`, 330, 0.05),
  {tipo: 'semaforoCe', y: 700, en: 0.2, e2: rel(b4, 41) - 0.2},
  nota(['Art. 42.3'], 0.4),
]);
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿CESTA${NB}O${NB}DINERO?`, tamano: 84, cta: 'siguenos', pulso: true, yFrase: 400},
  {tipo: 'abSerie', a: 'Cesta', b: 'Dinero', neutro: true, y: 700, en: 0.5},
  {tipo: 'cestaCe', x: 540, y: 1030, esc: 0.8, en: 0.2, abreEn: 0.5},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `TU${NB}CESTA DE${NB}EMPRESA: RETRIBUCIÓN`, y: 330, tamano: 96, en: -1},
  {tipo: 'cestaCe', x: 540, y: 960, esc: 1.5, en: -1, abreEn: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
