// 125 · Diputación Permanente 22-12. Voz Rafalupi (73 s), escenas ancladas a tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const DUR = r(T.duracion + 2.2);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const NB = '\u00A0';
const H = '\u2011';
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.05, o = {}) => ({tipo: 'notas', lineas, en, tamano: 36, ...o});
const CRE = '#F4EFE6';
const CF1 = 'Foto: JJ Merelo · CC BY-SA 2.0 · Wikimedia Commons';
const F1 = (zoom, dur, extra = {}) => ({tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 48%', zoom, dur, en: -1, velo: 0.6, credito: CF1, sobre: 'oscuro', ...extra});
const PT = {pastilla: 'tinta'};

const g2 = S(8), b2 = S(12), bp = S(18), b2b = S(32), b2c = S(37), b3 = S(47), b3b = S(71), b3r = S(80), b3c = S(92);
const b3d = S(122), b4 = S(146), b4b = S(154), b5 = S(168), b5q = S(178), b5c = S(190);
const rel = (base, i, d = 0.1) => r(Math.max(0.05, t(i) - d - base));

// 1 · Gancho
esc(0, b2, {fondo: 'tinta'}, [
  F1([1.0, 1.08], b2, {notas: [`Orden del día · Congreso · 22${H}12${H}2026`, 'Imagen de archivo (2014)']}),
  {tipo: 'gancho', texto: `VOTÓ UN CONGRESO DISUELTO`, y: 350, tamano: 110, en: -1, hasta: g2, color: CRE},
  {tipo: 'selloTexto', lineas: ['DISUELTO'], x: 480, y: 760, en: 0.4, hasta: g2, angulo: -5},
  {tipo: 'gancho', texto: `5${NB}DECRETOS ·${NB}PENSIONES INCLUIDAS`, y: 350, tamano: 110, en: g2, color: CRE},
  {tipo: 'cincoDP', en: r(g2 + 0.15), y: 930},
]);

// 2 · Primera prueba y pensión
esc(b2, b2b, {fondo: 'crema'}, [
  {tipo: 'carpetasDP', en: 0.05, pensEn: r(bp - b2), cifraEn: rel(b2, 26, 0.0)},
  rot(`CONTRIBUTIVAS, EN GENERAL: +3,5${NB}% EN${NB}2027`, 540, r(bp - b2 + 0.7)),
  nota([`Orden del día, sesión 13 · Moncloa 15${H}12`]),
]);

// 2b · Quién votó
esc(b2b, b3, {fondo: 'crema'}, [
  rot(`22${H}12 · 10:00 · DIPUTACIÓN${NB}PERMANENTE`, 380, 0.05, {hasta: r(b2c - b2b - 0.05)}),
  rot(`68 DIPUTADOS + LA${NB}PRESIDENTA (VOTA)`, 380, r(b2c - b2b)),
  {tipo: 'sillasDP', en: 0.05, presEn: rel(b2b, 42, 0.1)},
  nota([`Acuerdo de la Mesa, 3${H}11${H}2023 · 69 votos el 12${H}11`]),
]);

// 3a · Mecanismo
const p3 = (i, d = 0.1) => rel(b3, i, d);
esc(b3, b3b, {fondo: 'crema'}, [
  rot(`DECRETO${H}LEY = NORMA${NB}URGENTE`, 380, 0.05, {hasta: p3(54, 0.15)}),
  rot(`VALE DESDE EL${NB}BOE`, 380, p3(54), {hasta: p3(61, 0.15)}),
  rot(`EL CONGRESO: CONFIRMAR${NB}O TUMBAR`, 380, p3(61), {hasta: p3(68, 0.15)}),
  rot(`PLAZO:${NB}30 DÍAS`, 380, p3(68)),
  {tipo: 'plazoDP', en: 0.05, boeEn: p3(54, 0.0), marcoEn: p3(61, 0.0), selloEn: p3(64, 0.0), barraEn: p3(68, 0.0), barraDur: r(b3b - t(68) - 0.1)},
  nota([`CE art. 86.2`]),
]);

// 3b · Disuelto
esc(b3b, b3c, {fondo: 'crema'}, [
  rot(`CORTES DISUELTAS → LA${NB}DIPUTACIÓN PERMANENTE`, 380, 0.05, {hasta: r(b3r - b3b - 0.05)}),
  rot(`REPARTO FIJADO EN${NB}2023`, 380, r(b3r - b3b)),
  {tipo: 'sillasDP', en: -5, presEn: -3, apagaEn: 0.3, hojaEn: r(b3r - b3b)},
  nota([`CE 78.2 · Acuerdo de la Mesa 3${H}11${H}2023`]),
]);

// 3c · El reparto
esc(b3c, b3d, {fondo: 'crema'}, [
  {tipo: 'balanzaDP', modo: 'reparto', en: 0.05, izqEn: 0.2, derEn: rel(b3c, 99, 0.1), fichasEn: rel(b3c, 111, 0.1), inclinaEn: rel(b3c, 118, 0.1)},
  rot(`PNV 1 · JUNTS${NB}1`, 380, rel(b3c, 111, 0.1)),
  nota([`Acuerdo de la Mesa 3${H}11${H}2023 · 69 votos el 12${H}11`]),
]);

// 3d · Prueba
esc(b3d, b4, {fondo: 'crema'}, [
  rot(`12${H}N · RDL 29/2026${NB}(VIVIENDA)`, 380, 0.05, {hasta: rel(b3d, 133, 0.15)}),
  rot(`35 A FAVOR · 34${NB}EN CONTRA`, 380, rel(b3d, 133, 0.1)),
  {tipo: 'balanzaDP', modo: 'voto', en: 0.05, izqEn: rel(b3d, 128, 0.1), derEn: rel(b3d, 128, -0.3), cifraEn: rel(b3d, 134, 0.1)},
  {tipo: 'selloTexto', lineas: ['CONVALIDADO'], x: 480, y: 1000, en: rel(b3d, 143, 0.0), angulo: -3, desde: 400},
  nota([`Nota de prensa del Congreso, 12${H}11${H}2026`]),
]);

// 4 · Giro
esc(b4, b5, {fondo: 'crema'}, [
  rot(`23${H}12 · SE CONSTITUYE EL${NB}NUEVO CONGRESO`, 380, 0.05, {hasta: r(b4b - b4 - 0.05)}),
  rot(`PP + VOX + UPN: 186${NB}DE 350 ESCAÑOS`, 380, r(b4b - b4)),
  {tipo: 'hemi186DP', en: 0.1, llenaEn: rel(b4, 160, 0.1)},
  nota([`RD 806/2026, art. 5`], 0.05, {hasta: r(b4b - b4 - 0.05)}),
  nota([`Escrutinio 29${H}N (EFE), pendiente de BOE`], r(b4b - b4)),
]);

// 5 · Cierre
esc(b5, b5c, {fondo: 'tinta'}, [
  F1([1.1, 1.18], r(b5c - b5), {velo: 0.6}),
  rot(`LO QUE SIGA EN VIGOR,`, 380, 0.05, {...PT, hasta: r(b5q - b5 - 0.05)}),
  rot(`SE PODRÁ CAMBIAR`, 470, rel(b5, 173, 0.1), {...PT, hasta: r(b5q - b5 - 0.05)}),
  {tipo: 'selloTexto', lineas: ['DISUELTO'], x: 480, y: 800, en: 0.5, hasta: r(b5q - b5 - 0.05), angulo: -5},
  rot(`¿CONGRESO SALIENTE${NB}O NUEVO?`, 380, r(b5q - b5), PT),
  {tipo: 'abMesa', a: ['Congreso', 'saliente'], b: ['Congreso', 'nuevo'], y: 700, en: rel(b5, 184, 0.1)},
]);
esc(b5c, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿CONGRESO SALIENTE${NB}O NUEVO?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  F1([1.0, 1.0], 1, {notas: ['Imagen de archivo (2014)']}),
  {tipo: 'gancho', texto: `VOTÓ UN CONGRESO DISUELTO`, y: 350, tamano: 110, en: -1, color: CRE},
  {tipo: 'selloTexto', lineas: ['DISUELTO'], x: 480, y: 760, en: -3, angulo: -5},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'hidden-agenda.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
