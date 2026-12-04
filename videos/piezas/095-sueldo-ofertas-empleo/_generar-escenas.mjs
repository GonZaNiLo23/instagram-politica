// 095 · Sueldo en ofertas de empleo (Real Decreto-ley 39/2026)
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
const H = '‑';
// 13 La(oferta) · 23 Lo manda · 34 Y(entrevista) · 39 pueden · 46 Ojo · 51 no(todo) · 57 Además · 67 ¿Dirías · 79 Síguenos
const b2 = S(13), b3 = S(34), b4 = S(46), b4b = S(57), b5 = S(67), b7 = S(79);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `NO PUEDEN PREGUNTARTE TU${NB}SUELDO ANTERIOR`, y: 330, tamano: 98, en: -1},
  {tipo: 'bocadilloL', lineas: ['¿CUÁNTO', 'COBRABAS ANTES?'], x: 540, y: 1060, ancho: 740, colaX: 300, colaY: 1250, en: -1},
  {tipo: 'caja', x: 110, y: 1120, ancho: 840, alto: 16, color: '#C0392B', opacidad: 1, en: 0.7},
  {tipo: 'caja', x: 110, y: 790, ancho: 840, alto: 170, color: '#14213D', opacidad: 1, en: 0},
  ...[0, 1, 2, 3].flatMap((k) => [rot('SALARIO: ___', 825, 0.0 + k * 1.4, {tamano: 80, color: '#F4ECD8', hasta: 0.0 + k * 1.4 + 1.0, izq: 150, ancho: 780})]),
  nota(['Fuente: BOE'], -1),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot('Oferta = retribución inicial', 330, 0.05),
  rot('EJEMPLO', 470, 0.05, {hasta: rel(b2, 23) - 0.1, pastilla: 'tinta', color: '#F4ECD8'}),
  {tipo: 'caja', x: 110, y: 740, ancho: 840, alto: 240, color: '#14213D', opacidad: 1, en: 0.05, hasta: rel(b2, 23) - 0.1},
  rot(`SALARIO: 28.000${NB}€`, 830, 0.2, {hasta: rel(b2, 23) - 0.1, tamano: 76, color: '#F4ECD8', izq: 140, ancho: 800}),
  rot(`Real Decreto${H}ley 39/2026`, 470, rel(b2, 23) - 0.05),
  rot(`En vigor: 19${H}11${H}2026`, 560, rel(b2, 23) + 0.3),
  {tipo: 'calendarioX', mes: 'NOVIEMBRE', primer: 6, dias: 30, x: 540, y: 650, cw: 118, ch: 100, fuente: 52, diaMin: 15, en: rel(b2, 23) - 0.05, aro: {d: 19, en: rel(b2, 28)}, pin: {d: 19, en: rel(b2, 28)}},
  {tipo: 'selloTexto', lineas: ['BOE'], x: 640, y: 1080, tamano: 64, angulo: 6, desde: 40, en: rel(b2, 23) + 0.5},
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`Entrevista: sin preguntas sobre tu${NB}historial retributivo`, 330, 0.05),
  {tipo: 'bocadilloL', lineas: ['¿CUÁNTO', 'COBRABAS?'], x: 330, y: 830, ancho: 460, colaX: 280, colaY: 960, en: 0.3},
  {tipo: 'bocadilloL', lineas: ['…'], x: 760, y: 830, ancho: 240, colaX: 770, colaY: 960, en: 0.3},
  {tipo: 'icono', nombre: 'aspa', x: 560, y: 740, tamano: 150, en: rel(b3, 39) - 0.1},
  {tipo: 'icono', nombre: 'busto', x: 270, y: 1070, tamano: 340, en: 0.1, latido: [1.5, 4]},
  {tipo: 'icono', nombre: 'busto', x: 760, y: 1070, tamano: 340, en: 0.1, latido: [1.5, 4]},
]);
esc(b4, b4b, {fondo: 'crema'}, [
  rot(`Retribución inicial ≠ todo lo que${NB}cobrarás`, 330, 0.05),
  {tipo: 'caja', x: 60, y: 800, ancho: 300, alto: 200, color: '#2B2B2B', opacidad: 1, en: 0.1},
  rot('Retribución inicial', 1030, 0.1, {izq: 60, ancho: 380}),
  {tipo: 'caja', x: 400, y: 840, ancho: 150, alto: 160, color: '#E8B923', opacidad: 0.6, en: rel(b4, 51) + 0.2},
  {tipo: 'caja', x: 580, y: 740, ancho: 150, alto: 260, color: '#E8B923', opacidad: 0.6, en: rel(b4, 51) + 0.6},
  {tipo: 'caja', x: 760, y: 620, ancho: 150, alto: 380, color: '#E8B923', opacidad: 0.6, en: rel(b4, 51) + 1.0},
  rot('Subidas futuras', 1030, rel(b4, 51) + 0.2, {izq: 560, ancho: 380}),
]);
esc(b4b, b5, {fondo: 'crema'}, [
  rot('Anuncio: neutro en género', 330, 0.05),
  rot('Personal de sala', 560, 0.9),
  {tipo: 'dib', nombre: 'lista', x: 540, y: 950, tamano: 440, en: 0.1, dur: 0.8, latido: [1.5, 4]},
]);
esc(b5, b7, {fondo: 'crema'}, [
  rot(`¿Lo dirías o te lo${NB}guardarías?`, 330, 0.05),
  {tipo: 'abSerie', a: 'LO DIRÍA', b: 'ME LO GUARDO', y: 800, en: 0.4},
]);
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿LO DIRÍAS O TE LO${NB}GUARDARÍAS?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `NO PUEDEN PREGUNTARTE TU${NB}SUELDO ANTERIOR`, y: 330, tamano: 98, en: -1},
  {tipo: 'bocadilloL', lineas: ['¿CUÁNTO', 'COBRABAS ANTES?'], x: 540, y: 1000, ancho: 740, colaX: 300, colaY: 1190, en: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'investigations.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
