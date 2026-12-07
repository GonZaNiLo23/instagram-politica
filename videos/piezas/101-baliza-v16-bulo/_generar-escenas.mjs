// 101 · Baliza V-16: 80 euros, no 30.000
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
const CRED = ['Imagen de archivo', 'HelpFlash Photos · CC BY-SA 4.0 · Wikimedia Commons'];
const foto = (o = {}) => ({tipo: 'foto', src: 'baliza.png', forma: 'rect', x: 340, y: 975, ancho: 540, alto: 440, zoom: [1.02, 1.25], dur: 5, credito: undefined, notas: CRED, ...o});
// 7 Y · 13 Desde · 24 Al · 35 Un · 46 La(DGT desmiente) · 50 No(llevarla) · 55 La(DGT cuenta) · 67 Por · 75 ¿Tu · 80 Síguenos
const b2 = S(7), b3 = S(13), b4 = S(24), b5 = S(35), b6 = S(50), b7 = S(55), b8 = S(67), b9 = S(75), b10 = S(80);

esc(0, b3, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `SIN V-16:\n80${NB}€`.replace('\n', ' '), y: 330, tamano: 130, en: -1},
  rot(`TRIÁNGULOS:${NB}NO`, 690, -1),
  foto({en: -1, zoom: [1.05, 1.5], dur: 5.7, pan: [-30, 10]}),
  {tipo: 'trianguloB', x: 800, y: 975, tam: 220, en: -1, tacha: rel(0, 9) - 0.1},
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`DESDE EL${NB}1-1-2026`, 330, 0.05, {hasta: rel(b3, 20)}),
  rot(`SOLO V-16${NB}CONECTADA`, 330, rel(b3, 20) + 0.1),
  {tipo: 'calendarioX', mes: 'ENERO 2026', primer: 3, dias: 31, x: 540, y: 560, cw: 118, ch: 84, aro: {d: 1, en: 0.6}, rellenos: [{d0: 1, d1: 1, en: 0.8}], en: 0.1},
  nota(['FUENTE: DGT', 'Excepción: vehículos matriculados en otros países'], 0.4),
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`SE ENCIENDE`, 330, 0.05, {hasta: rel(b4, 26) - 0.1}),
  rot(`ENVÍA TU POSICIÓN${NB}A LA${NB}DGT`, 330, rel(b4, 26)),
  {tipo: 'mapaB', x: 100, y: 540, esc: 0.42, en: 0.05, linea: rel(b4, 26)},
]);
esc(b5, b6, {fondo: 'crema'}, [
  rot(`BULO: "30.000 €${NB}POR NO${NB}LLEVARLA"`, 330, 0.05),
  {tipo: 'tarjetaB', cifra: '30.000 €', x: 500, y: 600, ancho: 800, en: 0.1, sello: rel(b5, 46) + 0.1},
  rot(`DGT: 80${NB}€`, 1040, rel(b5, 47)),
]);
esc(b6, b7, {fondo: 'crema'}, [
  rot(`INFRACCIÓN${NB}LEVE`, 330, 0.05),
  {tipo: 'cifraB', texto: `80${NB}€`, y: 560, tamano: 260, en: 0.1, etiqueta: 'LEVE'},
]);
esc(b7, b8, {fondo: 'crema'}, [
  rot(`≈ 2.500 ACTIVACIONES${NB}AL${NB}DÍA`, 330, 0.05),
  {tipo: 'mapaB', x: 100, y: 540, esc: 0.42, en: 0.05, nube: true},
  nota(['DGT 3-12-2026'], 0.4),
]);
esc(b8, b9, {fondo: 'crema'}, [
  {tipo: 'cifraB', texto: `80${NB}€`, y: 340, tamano: 230, en: 0.1},
  rot(`NO${NB}30.000`, 760, rel(b8, 72)),
  {tipo: 'tarjetaB', cifra: '30.000 €', x: 500, y: 860, ancho: 800, en: rel(b8, 72), tacha: rel(b8, 72) + 0.5},
]);
esc(b9, b10, {fondo: 'crema'}, [
  rot(`¿LA${NB}LLEVAS?`, 330, 0.05),
  foto({en: 0.05, x: 480, y: 900, ancho: 640, alto: 522, notas: CRED}),
  {tipo: 'cifraB', texto: '?', x: 800, y: 640, tamano: 300, en: 0.4},
]);
esc(b10, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿LA${NB}LLEVAS?`, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `BALIZA V-16: 80${NB}€, NO${NB}30.000`, y: 330, tamano: 110, en: -1},
  foto({en: -1, y: 1000, notas: CRED}),
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'investigations.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
