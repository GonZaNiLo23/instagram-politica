// 107 · Jurado. Voz Rafalupi sin pausas; voz.txt = línea 2 de "Texto de voz limpio".
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 0.9);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, pastilla: true, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
// 0 Una · 10 Si no te presentas · 23 Pero · 30 tener · 35 O haber · 45 Tienes · 57 Faltar · 71 ¿Irías
const b2 = S(10), b3 = S(23), b3b = S(30), b3c = S(35), b4 = S(45), b4b = S(57), b5 = S(71);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `TE TOCA${NB}SER JURADO`, y: 330, tamano: 120, en: -1},
  {tipo: 'sobreJ', y: 960, en: -1, sale: 0.4},
  nota(['Ley Orgánica 5/1995 del Tribunal del Jurado'], 0.3),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`SIN JUSTIFICAR: ≈${NB}150${NB}€`, 330, 0.05),
  {tipo: 'balanzaJ', y: 700, en: 0.1, valor: '≈ 150 €', vTam: 130, vY: 360, a: 10, monedas: 2},
  rot(`25.000${NB}PTS →${NB}150,25${NB}€`, 1100, rel(b2, 21) - 0.2),
  nota(['25.000 pesetas (art. 39.2) · conversión: cálculo propio'], 0.4),
]);
esc(b3, b3b, {fondo: 'crema'}, [
  rot(`EXCUSAS (art.${NB}12)`, 330, 0.05),
  {tipo: 'semaforoJ', y: 590, en: 0.1},
  nota(['Lista de 7 excusas: más en el post'], 0.05),
]);
esc(b3b, b3c, {fondo: 'crema'}, [
  rot(`+65${NB}AÑOS`, 330, 0.05),
  {tipo: 'fichaJ', icono: 'cal', y: 700, en: 0.05},
]);
esc(b3c, b4, {fondo: 'crema'}, [
  rot(`JURADO EN LOS 4${NB}AÑOS ANTERIORES`, 330, 0.05),
  {tipo: 'fichaJ', icono: 'arena', y: 700, en: 0.1},
]);
esc(b4, b4b, {fondo: 'crema'}, [
  rot(`5 DÍAS · CUESTIONARIO · CON${NB}JUSTIFICANTES`, 330, 0.05),
  {tipo: 'cuentaJ', y: 780, en: 0.1, paso: 0.7},
]);
esc(b4b, b5, {fondo: 'crema'}, [
  rot(`2.ª VEZ: ≈${NB}600–1.500${NB}€`, 330, 0.05),
  {tipo: 'balanzaJ', y: 700, en: 0.1, valor: '≈ 600–1.500 €', vTam: 80, vY: 360, a: 17, monedas: 5},
  nota(['Arts. 19.2, 20 y 39.2 · cálculo propio en euros'], 0.4),
]);
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿IR O${NB}EXCUSARTE?`, tamano: 84, cta: 'siguenos', pulso: true, yFrase: 400},
  {tipo: 'abSerie', a: 'Ir', b: 'Excusarme', neutro: true, y: 640, en: 0.5},
  {tipo: 'sobreJ', y: 1010, en: 0.2, sale: 99, esc: 0.6},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `TE TOCA${NB}SER JURADO`, y: 330, tamano: 120, en: -1},
  {tipo: 'sobreJ', y: 960, en: -1, sale: -5},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
