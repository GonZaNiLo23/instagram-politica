// 090 · La Constitución se ha reformado cuatro veces en 48 años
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
const NB = '\u00A0';
const H = '‑';

// Índices: 7 Una · 11 Fueron · 12 «y · 18 Con · 27 candidatos · 31 Las · 34 límite · 37 «personas · 42 senador · 45 Estrenado
// 50 Cambiarla · 54 tres · 58 doscientos · 61 Y · 64 décima · 70 pide · 73 Cuatro · 79 pocas · 82 Síguenos
const b2 = S(11), b3 = S(30), b4 = S(50) - 0.4, b5 = S(61) - 0.2, b6 = S(73), b7 = S(82);
const TXT4 = `REFORMAS ·${NB}48${NB}AÑOS`.replace('·' + NB, '·' + NB);
const GANCHO = `REFORMAS${NB}· 48${NB}AÑOS`;

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'cuatroRef', y: 320, tam: 300, en: 0},
  {tipo: 'gancho', texto: GANCHO, y: 600, tamano: 104, en: -1, hasta: 2.0},
  {tipo: 'gancho', texto: `UNA, POR 2${NB}PALABRAS`, y: 600, tamano: 104, en: 2.1},
  {tipo: 'lineaRef', y: 1050, en: 0.2, dibuja: 1.3, vacias: 1.9, on: [rel(0, 7), null, null, null], foco: 0, focoEn: rel(0, 7)},
  nota([`Fuente: BOE, Constitución (texto consolidado)`], 0.2),
]);
const r2 = rel(b2, 18) - 0.2;
esc(b2, b3, {fondo: 'crema'}, [
  rot(`1992 · ART. 13.2`, 330, 0.05, {hasta: r2}),
  rot(`+ «Y${NB}PASIVO»`, 410, rel(b2, 12) - 0.1, {hasta: r2}),
  rot(`CON RECIPROCIDAD · TRATADO${NB}O${NB}LEY`, 330, r2 + 0.15),
  {tipo: 'citaRef', y: 540, en: 0.2, subEn: rel(b2, 12) - 0.05},
  {tipo: 'iconoRef', tipo2: 'papeleta', x: 280, y: 900, en: 0.3},
  {tipo: 'iconoRef', tipo2: 'candidato', x: 720, y: 900, en: rel(b2, 20) - 0.2, luzEn: rel(b2, 27) - 0.1},
  {tipo: 'lineaRef', y: 1120, en: -1, dibuja: 0.01, vacias: -1, on: [-1, null, null, null], foco: 0, focoEn: -1},
  nota([`SUFRAGIO PASIVO = PODER SER ELEGIDO`, `Fuente: BOE-A-1992-20403`], 0.5),
]);
const a1 = rel(b3, 37) - 0.45, a2 = rel(b3, 42) - 0.25, a3 = rel(b3, 45) - 0.1;
esc(b3, b4, {fondo: 'crema'}, [
  rot(`2011 · ART. 135 · LÍMITE AL DÉFICIT${NB}ESTRUCTURAL`, 330, 0.05, {hasta: a1}),
  rot(`2024 · ART. 49 · «PERSONAS CON${NB}DISCAPACIDAD»`, 330, a1 + 0.05, {hasta: a2}),
  rot(`2026 · ART. 69.3 · SENADOR${NB}DE${NB}FORMENTERA`, 330, a2 + 0.05),
  rot(`ESTRENADO EL 29${H}11${H}2026`, 520, a3),
  {tipo: 'iconoRef', tipo2: 'balanza', x: 540, y: 930, en: 0.3, hasta: a1},
  {tipo: 'iconoRef', tipo2: 'acc', x: 540, y: 930, en: a1 + 0.05, hasta: a2},
  {tipo: 'iconoRef', tipo2: 'isla', x: 540, y: 950, en: a2 + 0.05},
  {tipo: 'selloTexto', lineas: ['1.ª VEZ: GENERALES', `DEL 29${H}11${H}2026`], x: 450, y: 640, tamano: 48, angulo: -4, desde: 40, en: a3 + 0.05},
  {tipo: 'lineaRef', y: 1120, en: -1, dibuja: 0.01, vacias: -1, on: [-1, rel(b3, 34), rel(b3, 37), rel(b3, 42)]},
  nota([`Fuente: BOE-A-2011-15210 · BOE-A-2024-3099 ·`, `BOE-A-2026-10881 · RD 806/2026, art. 3.2`], 0.5),
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`CONGRESO: MÍNIMO 210${NB}DE${NB}350`, 330, 0.05),
  {tipo: 'notas', lineas: ['DIPUTADOS NECESARIOS', '(MÍNIMO 3/5 DEL CONGRESO)'], en: 0.2, tamano: 40, y: 500},
  {tipo: 'rejillaRef', x: 150, y: 625, paso: 22, en: 0.05, llena: 210, llenaEn: rel(b4, 54), llenaDur: 1.8},
  {tipo: 'candadoRef', x: 300, y: 985, esc: 0.7, texto: '3/5', en: 0.2, llaves: ['CONGRESO', 'SENADO'], llavesEn: 1.0},
  {tipo: 'notas', lineas: [`Art. 167: 3/5 de cada Cámara, o 2/3 del Congreso`, `y mayoría absoluta del Senado`], en: 0.05, tamano: 36, y: 1125},
  nota([`Fuente: CE, art. 167.1 y 167.2 · LOREG, art. 162.1 ·`, `cálculo: 3/5 de 350`], 0.1),
]);
esc(b5, b6, {fondo: 'crema'}, [
  rot(`1/10 DE UNA CÁMARA${NB}→${NB}REFERÉNDUM`, 330, 0.05),
  {tipo: 'rejillaRef', x: 150, y: 540, paso: 24, en: 0.05, dest: 35, destEn: rel(b5, 64) - 0.2},
  {tipo: 'urnaRef', x: 760, y: 900, cae: rel(b5, 70) - 0.2, en: 0.3, desdeY: 560},
  {tipo: 'candadoRef', x: 260, y: 960, esc: 0.6, texto: '2/3', en: 0.8},
  {tipo: 'notas', lineas: [`EN 15 DÍAS (ART. 167.3)`, `Revisión total, Título preliminar, Cap. II Sec. 1.ª del`, `Título I o Título II: art. 168`], en: 0.05, tamano: 36, y: 1060},
  nota([`Fuente: CE, arts. 167.3 y 168.1`], 0.1),
]);
esc(b6, b7, {fondo: 'crema'}, [
  {tipo: 'cuatroRef', y: 320, tam: 300, en: 0},
  rot(`4 EN 48 AÑOS: ¿POCAS O${NB}MUCHAS?`, 600, 0.05),
  {tipo: 'fichasRef', y: 900, en: rel(b6, 79) - 0.1},
  {tipo: 'lineaRef', y: 1110, en: -1, dibuja: 0.01, vacias: -1, on: [-1, -1, -1, -1]},
]);
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿POCAS O${NB}MUCHAS?`, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'cuatroRef', y: 320, tam: 300, en: -1},
  {tipo: 'gancho', texto: GANCHO, y: 600, tamano: 104, en: -1},
  {tipo: 'lineaRef', y: 1050, en: -1, dibuja: 0.01, vacias: -1, on: [-1, -1, -1, -1]},
]}]};
// iconoRef usa la prop `tipo` del icono; el campo `tipo` del componente es el nombre registrado
const fix = (c) => (c.tipo2 ? {...c, tipo: 'iconoRef', _t: c.tipo2} : c);
for (const e of [...ESC, ...portada.escenas]) e.componentes = e.componentes.map((c) => (c.tipo2 ? (({tipo2, ...o}) => ({...o, ico: tipo2}))(c) : c));
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
