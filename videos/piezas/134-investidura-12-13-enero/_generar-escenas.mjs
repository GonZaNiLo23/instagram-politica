// 134 · Feijóo suma 186 y aún no es presidente. Escenas ancladas a tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const r = (x) => +x.toFixed(2);
const S = (i) => r(T.palabras[i].inicio - 0.1);
const rel = (base, i) => r(Math.max(0.05, S(i) - base));
const CRE = '#F4EFE6';
const ESC = [];
const esc = (a, b, componentes, extra = {}) => ESC.push({inicio: a, fin: b, fondo: 'crema', ...extra, componentes});
const rot = (texto, o = {}) => ({tipo: 'rotulo', texto, y: 345, en: 0.05, tamano: 64, ...o});
const pie = (lineas, o = {}) => ({tipo: 'notas', lineas: [].concat(lineas), en: 0.05, tamano: 36, ...o});
const osc = {sobre: 'oscuro', en: -1};
const C1 = "Imagen de archivo · European People's Party · CC\u00A0BY\u00A02.0";
const C2 = 'Imagen de archivo · JJ Merelo · CC\u00A0BY\u2011SA\u00A02.0';
const C3 = 'Imagen de archivo · Stenbocki maja · CC\u00A0BY\u00A04.0';

const DUR = r(T.duracion + 1.9);
const prim = S(14), rey = S(21), inv = r(S(29) + 0.4), d12 = S(39), d13 = S(57), gob = S(100), giro = S(120), cie = S(155), fin = S(172);
const f1 = {tipo: 'foto134', src: 'imagenes/F1.jpg', origen: '50% 14%'};

esc(0, prim, [
  {...f1, z0: 1.08, z1: 1.26, dur: prim},
  {tipo: 'gancho134', y: 700},
  pie(C1, osc),
], {fondo: 'tinta'});
esc(prim, rey, [
  rot('PP y UPN 134 + Vox\u00A052'),
  {tipo: 'ficha134', texto: 'Anunciados', y: 540, en: 0.3, ancho: 460},
  {tipo: 'hemi134', modo: 'contorno', cy: 1080, marca: rel(prim, 18)},
]);
esc(rey, inv, [
  {...f1, z0: 1.26, z1: 1.12, dur: r(inv - rey), velo: 700},
  {tipo: 'rotulo', texto: '29-12: candidato, no\u00A0presidente', y: 860, en: 0.05, tamano: 72, color: CRE},
  {tipo: 'ficha134', texto: 'CANDIDATO', y: 1100, en: rel(rey, 26)},
  pie(C1, osc),
], {fondo: 'tinta'});
esc(inv, d12, [
  rot('Investidura: 12 y 13\u00A0enero'),
  {tipo: 'calendario134', marca: rel(inv, 34)},
  pie('Fecha fijada por la presidenta del Congreso'),
]);
const gr = rel(d12, 49);
esc(d12, d13, [
  rot('12: programa, sin\u00A0límite', {hasta: r(gr - 0.05)}),
  rot('Grupos: 30\u00A0minutos', {en: gr}),
  {tipo: 'franja134', dur: r(d13 - d12)},
  {tipo: 'reloj134', cambio: gr},
  pie(C2),
]);
const nom = S(72), sino = S(82), basta = S(93);
esc(d13, sino, [
  rot('13: últimos grupos y\u00A0votación', {hasta: r(nom - d13 - 0.05)}),
  rot('176: nombrado', {en: r(nom - d13)}),
  {tipo: 'hemi134', modo: 'vota', cy: 950, en: rel(d13, 62), marca: rel(d13, 62)},
  {tipo: 'barra134', en: rel(d13, 62), y: 1030},
]);
esc(sino, gob, [
  rot('Si no: 48 horas\u00A0después', {hasta: r(basta - sino - 0.05)}),
  rot('Basta más síes que\u00A0noes', {en: r(basta - sino)}),
  {tipo: 'planB134', pesa: r(basta - sino + 0.3)},
]);
esc(gob, giro, [
  {tipo: 'foto134', src: 'imagenes/F3.jpg', z0: 1.04, z1: 1.16, dur: r(giro - gob), origen: '45% 10%', velo: 620},
  {tipo: 'rotulo', texto: 'Gobierno en\u00A0funciones', y: 720, en: 0.05, tamano: 72, color: CRE},
  {tipo: 'lista134', si: rel(gob, 110), no: rel(gob, 116)},
  pie(C3, osc),
], {fondo: 'tinta'});
const a23 = S(139), min = S(149);
esc(giro, a23, [
  rot('Ganar no es\u00A0relevar'),
  {tipo: 'camino134', paso: r((a23 - giro - 1.6) / 3)},
]);
esc(a23, cie, [
  rot('2023: voto, 16-11', {hasta: r(min - a23 - 0.05)}),
  rot('Ministros nuevos: 21-11', {en: r(min - a23)}),
  {tipo: 'hueco134', avanza: rel(a23, 149), llega: rel(a23, 154)},
]);
esc(cie, fin, [
  rot('¿Escuchas primero o ya vas\u00A0decidido?'),
  {tipo: 'hemi134', modo: 'contorno', cy: 990, cifra: true},
  {tipo: 'botones134', y: 1100},
]);
esc(fin, DUR, [
  {tipo: 'cierre', frase: '¿Escuchas primero o ya vas decidido?', cta: 'siguenos', pulso: true, tamano: 88},
], {fondo: 'mostaza', sinSubtitulos: true});

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {...f1, z0: 1.14, z1: 1.14, dur: 3},
  {tipo: 'gancho134', y: 720},
  pie(C1, osc),
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
