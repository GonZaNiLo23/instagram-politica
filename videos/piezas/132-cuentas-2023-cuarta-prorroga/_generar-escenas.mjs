// 132 · Cuentas de 2023. Escenas ancladas a tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const r = (x) => +x.toFixed(2);
const S = (i) => r(T.palabras[i].inicio - 0.1);
const rel = (base, i) => r(Math.max(0.05, T.palabras[i].inicio - 0.1 - base));
const CRE = '#F4EFE6';
const ESC = [];
const esc = (a, b, componentes, extra = {}) => ESC.push({inicio: a, fin: b, fondo: 'crema', ...extra, componentes});
const rot = (texto, y = 345, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const pie = (texto, o = {}) => ({tipo: 'notas', lineas: [texto], en: 0.05, tamano: 36, ...o});
const osc = {en: -1, sobre: 'oscuro'};
const gancho = (texto, y, o) => ({tipo: 'gancho', texto, y, color: CRE, ...o});
const CF1 = 'Imagen de archivo · Stenbocki maja · CC BY 4.0';

const DUR = r(T.duracion + 1.7);
const b2 = S(10), b3 = S(30), b4 = S(53), b5 = S(77), b6 = S(95), b7 = S(115), b8 = S(141), b9 = S(159), fin = S(171);
const h2 = S(8);

esc(0, b2, [
  {tipo: 'foto132', z0: 1.0, z1: 1.14, dur: b2, velo: 560},
  {tipo: 'cae132', en: 0.7, y: 660},
  gancho('2027 CON CUENTAS DE\u00A02023', 815, {en: -1, hasta: r(h2 - 0.05), tamano: 108}),
  gancho('¿HASTA CUÁNDO?', 860, {en: h2, tamano: 120}),
  pie(CF1, osc),
], {fondo: 'tinta'});
esc(b2, b3, [
  rot('PRESUPUESTOS DEL\u00A0ESTADO'),
  rot('CUARTA PRÓRROGA SEGUIDA', 510, rel(b2, 15), {tamano: 64}),
  {tipo: 'sellos132', ens: [25, 26, 27, 29].map((i) => rel(b2, i))},
  pie('Ley 31/2022 · BOE'),
]);
const p1 = rel(b3, 35), p2 = rel(b3, 46);
esc(b3, b4, [
  rot('CONSTITUCIÓN, ARTÍCULO 134.3', 345, 0.05, {hasta: r(p1 - 0.05)}),
  rot('PRESENTARLAS ANTES DEL 1\u2011OCT', 345, p1, {hasta: r(p2 - 0.05)}),
  rot('LEGISLATURA PASADA: NINGUNA PRESENTADA', 345, p2),
  {tipo: 'plazo132', bandera: rel(b3, 41), vacio: rel(b3, 50)},
  pie('CE art. 134.3 · RTVC, 21\u201112\u20112026'),
]);
esc(b4, b5, [
  {tipo: 'foto132', src: 'F2.jpg', z0: 1.0, z1: 1.18, dur: r(b5 - b4), velo: 900, oscuro: 0.6},
  {tipo: 'posturas132', en2: rel(b4, 67)},
  {tipo: 'notas', lineas: ['Imagen de archivo · JJ Merelo · CC BY-SA 2.0', 'Alegría, 25\u20113\u20112025 · Gamarra, 14\u20115\u20112026'], en: 0.05, tamano: 36, sobre: 'oscuro'},
], {fondo: 'tinta'});
const a1 = rel(b5, 87);
esc(b5, b6, [
  rot('¿SIN CUENTAS EL 1 DE\u00A0ENERO?', 345, 0.05, {hasta: r(a1 - 0.05)}),
  rot('PRÓRROGA AUTOMÁTICA · ART.\u00A0134.4', 345, a1),
  {tipo: 'cruce132', salto: a1},
  pie('CE art. 134.4 · BOE'),
]);
const c2 = rel(b6, 104), c3 = rel(b6, 111);
esc(b6, b7, [
  rot('21\u2011DIC: CRITERIOS DE LA\u00A0PRÓRROGA', 345, 0.05, {hasta: r(c2 - 0.05)}),
  rot('FUERA CRÉDITOS DEL PLAN\u00A0EUROPEO', 345, c2, {hasta: r(c3 - 0.05)}),
  rot('Y SE REASIGNAN OTROS', 345, c3),
  {tipo: 'ajustes132', sale: c2, cambia: c3},
  pie('Consejo de Ministros, 21\u201112\u20112026'),
]);
const d2 = rel(b7, 125), d3 = rel(b7, 135);
esc(b7, b8, [
  rot('SIN FECHA FINAL', 345, 0.05, {hasta: r(d2 - 0.05), tamano: 80}),
  rot('«HASTA LA APROBACIÓN DE LOS\u00A0NUEVOS»', 345, d2, {hasta: r(d3 - 0.05)}),
  rot('EL ARTÍCULO 134 NO FIJA\u00A0CASTIGO', 345, d3),
  {tipo: 'selloTexto', lineas: ['DATO'], en: d2 + 0.4, suave: true, x: 790, y: 660, tamano: 56},
  {tipo: 'sinfin132'},
  pie('CE art. 134 · BOE'),
]);
const e2 = rel(b8, 154);
esc(b8, b9, [
  rot('EN FUNCIONES: NO PUEDE APROBARLO', 345, 0.05, {hasta: r(e2 - 0.05)}),
  rot('LE TOCA AL PRÓXIMO GOBIERNO', 345, e2),
  {tipo: 'relevo132', sello: rel(b8, 149), pasa: e2},
  pie('Ley 50/1997, art. 21.5 · BOE'),
]);
esc(b9, fin, [
  {tipo: 'foto132', z0: 1.0, z1: 1.1, dur: r(fin - b9), velo: 500},
  {tipo: 'cae132', en: 0.05, y: 610, k: 0.52},
  gancho('¿CONSECUENCIAS O BASTA PRORROGAR?', 755, {en: -1, tamano: 84}),
  {tipo: 'botones132', y: 1045},
  pie(CF1, osc),
], {fondo: 'tinta'});
esc(fin, DUR, [
  {tipo: 'cierre', frase: '¿CONSECUENCIAS O\u00A0BASTA PRORROGAR?', tamano: 68, cta: 'siguenos', pulso: true},
], {fondo: 'mostaza', sinSubtitulos: true});

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'foto132', z0: 1.02, z1: 1.02, dur: 3, velo: 560},
  {tipo: 'cae132', en: -1, y: 660},
  gancho('2027 CON CUENTAS DE\u00A02023', 850, {en: -1, tamano: 108}),
  pie(CF1, osc),
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
