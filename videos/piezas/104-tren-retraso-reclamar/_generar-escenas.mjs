// 104 · Tren con retraso: cuánto del billete puedes reclamar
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
const CR = 'Foto: Bonaventura Leris, CC BY 2.0, Wikimedia Commons';
// 5 tarde · 9 cincuenta · 14 Según · 19 noventa · 22 cien · 25 El mínimo · 28 veinticinco · 34 cincuenta · 37 Excepciones · 46 temporal · 49 robo · 52 Según · 66 enero · 69 veinticuatro · 75 tres · 78 ¿Reclamas
const b2 = S(14), b3 = S(25), b4 = S(37) - 0.1, b5 = S(52), b6 = S(66), b7 = S(78);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `AVE:${NB}1${NB}HORA TARDE`, y: 330, tamano: 110, en: -1, hasta: 2.85},
  {tipo: 'gancho', texto: `50${NB}% DEL${NB}BILLETE`, y: 330, tamano: 110, en: 2.95},
  {tipo: 'recorte', src: 'ave.png', x: 520, y: 800, ancho: 800, giro: -2, desde: 'escala', en: 0, notas: [`AVE, Avlo, Euromed, Intercity${NB}·${NB}Renfe`], credito: CR, notasTamano: 32},
  {tipo: 'relojR', x: 60, y: 960, ancho: 340, en: -1, salta: 0.6},
  {tipo: 'billeteR', x: 520, y: 960, ancho: 360, alto: 150, en: -1, parte: 3.0, golpe: 3.1},
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`+90${NB}MIN${NB}→${NB}100${NB}%`, 330, 0.05),
  {tipo: 'billeteR', y: 620, en: 0.1, a: 0.3, b: rel(b2, 22) - 0.1},
  {tipo: 'relojR', x: 330, y: 880, ancho: 420, en: 0.3, salta: -1, segunda: rel(b2, 19), ultimo: '1:30'},
  nota([`Fuente: Renfe, compromiso de puntualidad`], 0.4),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`MÍNIMO UE: 25${NB}%${NB}(1${NB}h)${NB}·${NB}50${NB}%${NB}(2${NB}h)`, 330, 0.05),
  {tipo: 'escaleraR', y: 1090, en: 0.1, p1: rel(b3, 28) - 0.15, p2: rel(b3, 34) - 0.15},
  nota([`Reglamento (UE) 2021/782, art. 19`], 0.4),
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`SIN COMPENSACIÓN: TEMPORAL${NB}·${NB}CULPA TUYA${NB}·${NB}TERCEROS`, 330, 0.05),
  {tipo: 'semaforoR', y: 640, en: 0.1, e1: rel(b4, 46) - 0.2, e2: rel(b4, 48) - 0.1, e3: rel(b4, 51) - 0.3, e4: 2.65},
  rot(`La huelga de${NB}su${NB}personal no${NB}cuenta`, 940, 2.65),
]);
esc(b5, b6, {fondo: 'crema'}, [
  rot(`SEGÚN RENFE: SIN INDEMNIZACIÓN POR LÍMITES DE VELOCIDAD DE${NB}ADIF`, 330, 0.05),
  {tipo: 'limiteR', y: 800, en: 0.05},
  {tipo: 'recorte', src: 'ave.png', x: 330, y: 1000, ancho: 520, giro: -1, desde: 'izquierda', en: 0.3},
  nota([`Billetes comprados desde 31‑1‑2026`], 0.4),
]);
esc(b6, b7, {fondo: 'crema'}, [
  rot(`DESDE 24${NB}H TRAS LLEGAR${NB}·${NB}HASTA 3${NB}MESES`, 330, 0.05),
  {tipo: 'plazoR', y: 760, en: 0.1, abre: rel(b6, 69) - 0.1, cierra: rel(b6, 75) - 0.1},
  nota([`Plazo de Renfe; UE: 3${NB}meses`], 0.4),
]);
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿RECLAMAS O${NB}LO${NB}DEJAS${NB}PASAR?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 400},
  {tipo: 'billeteR', x: 90, y: 650, ancho: 860, alto: 140, en: -1, a: 0.1, b: 0.3},
  {tipo: 'abSerie', a: 'A · RECLAMAR', b: 'B · LO DEJO', y: 840, en: 0.4},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `AVE${NB}TARDE: RECLAMA EL${NB}50${NB}%`, y: 330, tamano: 100, en: -1},
  {tipo: 'recorte', src: 'ave.png', x: 540, y: 880, ancho: 820, giro: -2, desde: 'escala', en: -1, flota: false},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 70, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
