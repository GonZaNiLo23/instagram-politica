// 136 · Moción de censura sin Vox. Escenas ancladas a tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const r = (x) => +x.toFixed(2);
const S = (i) => r(T.palabras[i].inicio - 0.1);
const rel = (base, i) => r(Math.max(0.05, S(i) - base));
const NB = '\u00A0';
const CRE = '#F4EFE6';
const ESC = [];
const esc = (a, b, componentes, extra = {}) => ESC.push({inicio: a, fin: b, fondo: 'crema', ...extra, componentes});
const rot = (texto, o = {}) => ({tipo: 'rotulo', texto, y: 345, en: 0.05, tamano: 72, ...o});
const pie = (lineas, o = {}) => ({tipo: 'notas', lineas: [].concat(lineas), en: 0.05, tamano: 36, ...o});
const osc = {sobre: 'oscuro', en: -1};
const C1 = `Imagen de archivo · European People's Party · CC${NB}BY${NB}2.0`;
const C2 = `Imagen de archivo · JJ Merelo · CC${NB}BY\u2011SA${NB}2.0`;
const foto = (o) => ({tipo: 'foto136', ...o});

const DUR = 69.8;
const b2 = r(S(13) + 0.22), b3 = S(30), b4 = S(55), b5 = S(71), b6 = S(83), b7 = S(109), b8 = S(131), b9 = S(149), b10 = S(161), cie = S(172), loop = r(cie + 1.9);
const pieG = pie(['164 = todos menos PP, Vox y UPN · cálculo propio', C1], osc);

const gancho = rel(0, 6);
esc(0, b2, [
  foto({z0: 1.08, z1: 1.28, dur: b2, velo: 620}),
  {tipo: 'gancho136', cambio: gancho, y: 800},
  pieG,
], {fondo: 'tinta'});

const hem = rel(b2, 18);
esc(b2, b3, [
  foto({src: 'imagenes/F2.jpg', z0: 1.0, z1: 1.18, dur: r(b3 - b2), origen: '50% 40%', oscuro: 0.45}),
  {tipo: 'panel136', en: 0.05, y: 280, h: 240},
  rot(`MOCIÓN DE CENSURA: 176${NB}SÍES`, {y: 315, tamano: 68, color: '#14213D', hasta: r(S(25) - b2 - 0.05)}),
  rot('Y UN SUSTITUTO', {y: 355, color: '#14213D', en: r(S(25) - b2)}),
  {tipo: 'panel136', en: hem, y: 570, h: 590},
  {tipo: 'hemi136', modo: 'meta', cy: 1100, en: hem, linea: r(hem + 0.5)},
  {tipo: 'ficha136', en: rel(b2, 27), y: 760},
  pie(['Constitución, arts. 113 y 114', C2], osc),
], {fondo: 'tinta'});

const firmas = S(39), dias = S(47);
esc(b3, firmas, [
  rot(`SALE UNO, ENTRA${NB}OTRO`),
  {tipo: 'relevo136', sale: rel(b3, 33), y: 870, k: 1.15},
]);
esc(firmas, dias, [
  rot(`35${NB}FIRMAS`),
  {tipo: 'hemi136', modo: 'firmas', cy: 1060, en: 0.15},
]);
esc(dias, b4, [
  rot(`MÍNIMO 5${NB}DÍAS`),
  {tipo: 'dias136', dur: r(b4 - dias - 0.7), y: 820},
]);

esc(b4, b5, [
  rot(`1987: 66${NB}SÍES`),
  {tipo: 'hemi136', modo: 'si66', cy: 1100, en: rel(b4, 63), linea: 0.3},
  {tipo: 'anio136', texto: '1987', y: 490},
  {tipo: 'sello136', texto: 'RECHAZADA', en: rel(b4, 68), y: 635},
  pie('195 en contra · 71 abstenciones · Congreso'),
]);
esc(b5, b6, [
  rot(`2018: 180${NB}SÍES`),
  {tipo: 'hemi136', modo: 'si180', cy: 1100, en: rel(b5, 76), linea: 0.1},
  {tipo: 'sello136', texto: 'APROBADA', en: rel(b5, 80), y: 555, c: '#14213D'},
  pie('169 en contra · 1 abstención · Congreso'),
]);

const igual = S(92), demas = S(98), faltan = S(106);
const pieB6 = pie(['164: cálculo propio (350 − 186) · UPN va en', 'coalición con el PP']);
esc(b6, demas, [
  rot(`PP 132 + VOX 52 + UPN${NB}2`),
  {tipo: 'hemi136', modo: 'bloques', cy: 1110, en: rel(b6, 88), linea: 0.2},
  {tipo: 'cifra136', texto: `= 186`, en: r(igual - b6), y: 610},
  pieB6,
]);
esc(demas, b7, [
  rot(`LOS DEMÁS: 164`),
  {tipo: 'hemi136', modo: 'demas', cy: 1110, en: 0.1, linea: 0},
  {tipo: 'cifra136', texto: 'FALTAN 12', en: r(faltan - demas), y: 610},
  pieB6,
]);

const solo = S(114), sinS = S(120), nosale = r(S(127) + 0.3);
const pieB7 = pie('Ni sumando a UPN: 166 de 176 · cálculo propio');
esc(b7, sinS, [
  rot('ABSTENERSE NO SUMA', {hasta: r(solo - b7 - 0.05)}),
  rot(`SOLO CUENTAN LOS${NB}SÍES`, {en: r(solo - b7)}),
  {tipo: 'hemi136', modo: 'abst', cy: 1110, sin: 1, en: rel(b7, 111), linea: 0.1},
  pieB7,
]);
esc(sinS, b8, [
  rot(`SIN SÍES DE PP NI${NB}VOX`, {hasta: r(nosale - sinS - 0.05)}),
  rot('NO SALE', {en: r(nosale - sinS), tamano: 110}),
  {tipo: 'hemi136', modo: 'abst', cy: 1110, sin: 1, en: -3, linea: -1},
  {tipo: 'cifra136', texto: '166 de 176', en: 0.2, y: 610},
  pieB7,
]);

const dentro = S(139);
const pieB8 = pie('Entrada en el Gobierno: sin decidir, a 29-12');
esc(b8, dentro, [
  rot(`VOX: SÍ A LA${NB}INVESTIDURA`),
  {tipo: 'hemi136', modo: 'vox', cy: 1110},
  {tipo: 'cincuenta136', y: 1070},
  pieB8,
]);
esc(dentro, b9, [
  rot(`DENTRO O FUERA: 52${NB}ESCAÑOS`, {tamano: 68}),
  {tipo: 'etiquetas136', en: rel(dentro, 141)},
  {tipo: 'hemi136', modo: 'vox', cy: 1110, quieto: true},
  {tipo: 'cincuenta136', y: 1070},
  pieB8,
]);

const per = S(155);
const pieB9 = pie('Constitución, arts. 73 y 113.4');
esc(b9, per, [
  rot(`SI FRACASA: NO${NB}REPITEN`),
  {tipo: 'firmas136', candado: rel(b9, 152)},
  pieB9,
]);
esc(per, b10, [
  rot('PERIODOS: SEPT–DIC Y FEB–JUN', {tamano: 68}),
  {tipo: 'meses136'},
  pieB9,
]);

esc(b10, cie, [
  rot(`¿ECHAR SIN TENER${NB}RELEVO?`),
  {tipo: 'silla136', y: 780},
  {tipo: 'botones136', y: 1095},
]);
esc(cie, loop, [
  {tipo: 'cierre', frase: '¿Echar sin tener relevo?', cta: 'siguenos', pulso: true, tamano: 88, guardaEn: 0.15},
], {fondo: 'mostaza', sinSubtitulos: true});
esc(loop, DUR, [
  foto({z0: 1.18, z1: 1.08, dur: r(DUR - loop), velo: 620}),
  {tipo: 'gancho136', cambio: 0, y: 800},
  pie(C1, osc),
], {fondo: 'tinta', sinSubtitulos: true});

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  foto({z0: 1.1, z1: 1.1, dur: 3, velo: 620}),
  {tipo: 'gancho136', cambio: 99, y: 800},
  pie(C1, osc),
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
