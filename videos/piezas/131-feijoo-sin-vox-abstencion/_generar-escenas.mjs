// 131 · Feijóo sin Vox. Escenas ancladas a tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const tp = path.join(dir, 'tiempos.json');
const T = JSON.parse(fs.readFileSync(tp, 'utf8'));
for (const p of T.palabras) p.t = p.t.replace('pe-ene-uve', 'PNV').replace('pe-pe', 'PP');
fs.writeFileSync(tp, JSON.stringify(T, null, 1));
const r = (x) => +x.toFixed(2);
const S = (i) => r(T.palabras[i].inicio - 0.1);
const rel = (base, i) => r(Math.max(0.05, T.palabras[i].inicio - 0.1 - base));
const CRE = '#F4EFE6';
const ESC = [];
const esc = (a, b, componentes, extra = {}) => ESC.push({inicio: a, fin: b, fondo: 'crema', ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const pie = (texto, en = 0.05, o = {}) => ({tipo: 'notas', lineas: [texto].flat(), en, tamano: 36, ...o});
const gancho = (texto, y, o) => ({tipo: 'gancho', texto, y, color: CRE, ...o});
const sello = (lineas, en, o) => ({tipo: 'selloTexto', lineas, en, suave: true, ...o});
const CF1 = ['Feijóo · imagen de archivo', 'European People’s Party · CC BY 2.0'];
const CF2 = 'Imagen de archivo · JJ Merelo · CC BY-SA 2.0';

const DUR = r(T.duracion + 2.3);
const s2 = S(11), s2b = S(24), v1 = S(30), h48 = S(40) - 0.35, mas = S(48), abs = S(54), s3 = S(63), noes = S(80), s4 = S(89), s4b = S(99) , s3b = S(101), s3c = S(136), y16 = S(147), s5 = S(158), fin = S(170);
const dep = S(8);

esc(0, s2, [
  {tipo: 'foto131', z0: 1.02, z1: 1.18, dur: s2},
  gancho('¿SIN VOTOS DE VOX?', 880, {en: -1, hasta: r(dep - 0.05), tamano: 120}),
  gancho('DEPENDE DEL PSOE', 880, {en: dep, tamano: 120}),
  {tipo: 'notas', lineas: CF1, en: -1, sobre: 'oscuro', tamano: 36},
], {fondo: 'tinta'});
esc(s2, s2b, [
  rot('SI EL PSOE SE\u00A0ABSTIENE', 345),
  {tipo: 'hemi131', modo: 'absten', cambio: rel(s2, 14)},
  rot('132 SÍES BASTAN', 515, rel(s2, 14), {tamano: 72}),
  pie(['En la segunda votación · cálculo propio', 'CE art. 99.3'], 0.05),
]);
esc(s2b, v1, [
  rot('350 DIPUTADOS', 345, 0.05, {tamano: 80}),
  {tipo: 'real131', dur: r(v1 - s2b)},
  pie(CF2),
]);
esc(v1, h48, [
  rot('1.ª VOTACIÓN: 176\u00A0SÍES', 345),
  {tipo: 'hemi131', modo: 'mayoria'},
  pie('CE art. 99.3 · La Moncloa'),
]);
esc(h48, s3, [
  rot('48 H DESPUÉS: MÁS SÍES QUE\u00A0NOES', 345, 0.05, {hasta: r(abs - h48 - 0.05)}),
  rot('ABSTENCIÓN: NI SÍ NI\u00A0NO', 345, r(abs - h48)),
  {tipo: 'reloj131', dur: r(mas - h48), fuera: r(mas - h48)},
  {tipo: 'balanza131', desde: r(mas - h48), saleEn: r(abs - h48 + 0.3)},
  pie('CE art. 99.3 · La Moncloa'),
]);
esc(s3, noes, [
  rot('PP: 132 · PSOE: 117', 345),
  {tipo: 'hemi131', modo: 'huecos', resalta: rel(s3, 71), cambio: rel(s3, 75)},
  pie(['Escrutinio general 29-N, pendiente de BOE', 'cálculo propio'], 0.05),
]);
esc(noes, s4, [
  rot('NOES: COMO MUCHO 101', 345),
  rot('VOX, INCLUIDO', 510, rel(noes, 86), {tamano: 72}),
  {tipo: 'columnas131', cols: [{txt: 'SÍ 132', n: 132, color: '#F2B134'}, {txt: 'NO 101', n: 101, color: '#8D99AE', marca: 52, marcaTxt: 'VOX'}], marcaEn: rel(noes, 87)},
  pie(['Escrutinio general 29-N, pendiente de BOE', 'cálculo propio'], 0.05),
]);
const col4 = r(S(99) - s4);
esc(s4, s3b, [
  rot('BASTAN 87 ABSTENCIONES', 345, 0.05, {hasta: r(col4 - 0.05)}),
  rot('132 SÍES · 131 NOES', 345, col4),
  {tipo: 'hemi131', modo: 'menos', cambio: rel(s4, 95), fuera: col4},
  sello(['ESQUEMA'], col4, {x: 510, y: 450, tamano: 56, angulo: -3}),
  {tipo: 'columnas131', desde: col4, cols: [{txt: 'SÍ 132', n: 132, color: '#F2B134'}, {txt: 'NO 131', n: 131, color: '#8D99AE'}]},
  pie(['Cálculo propio: solo el PP a favor.', 'Con UPN-PP, bastan 83'], 0.05),
]);
esc(s3b, s3c, [
  {tipo: 'fichas131', fichas: [
    {lineas: ['PNV LO', 'PLANTEÓ (30-11)'], ico: 'bocadillo', en: 0.15},
    {lineas: ['PSOE: NO'], ico: 'aspa', en: rel(s3b, 116)},
    {lineas: ['VOX: APOYARÁ', 'A FEIJÓO'], ico: 'tick', en: rel(s3b, 123)},
    {lineas: ['¿ENTRARÁ EN', 'EL GOBIERNO?'], ico: 'duda', en: rel(s3b, 129)},
  ]},
  pie('EFE, 30-11 y 22-12 · Infobae, 1-12'),
]);
esc(s3c, y16, [
  rot('ABSTENCIÓN ≠ VOX\u00A0FUERA', 345, 0.05, {tamano: 72}),
  {tipo: 'distinto131'},
]);
esc(y16, s5, [
  rot('2016: 170 SÍ · 111 NO · 68\u00A0ABSTENCIONES', 345),
  sello(['DATO'], 0.6, {x: 790, y: 650, tamano: 56}),
  {tipo: 'columnas131', porFila: 9, paso: 28, cols: [{txt: 'SÍ 170', n: 170, color: '#F2B134'}, {txt: 'NO 111', n: 111, color: '#8D99AE'}, {txt: 'ABST. 68', n: 68, color: '#2A9D8F', hueco: true}]},
  pie('Congreso · EITB · 15 del PSOE votaron no'),
]);
esc(s5, fin, [
  {tipo: 'foto131', z0: 1.0, z1: 1.08, dur: r(fin - s5), velo: 520},
  gancho('¿TE ABSTIENES O VOTAS NO?', 700, {en: -1, tamano: 96}),
  {tipo: 'botones131', y: 1030},
  {tipo: 'notas', lineas: CF1, en: -1, sobre: 'oscuro', tamano: 36},
], {fondo: 'tinta'});
esc(fin, DUR, [
  {tipo: 'cierre', frase: '¿TE ABSTIENES O\u00A0VOTAS\u00A0NO?', tamano: 76, cta: 'siguenos', pulso: true},
], {fondo: 'mostaza', sinSubtitulos: true});

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'foto131', z0: 1.05, z1: 1.05, dur: 3},
  ...['¿SIN VOTOS', 'DE VOX?', 'DEPENDE', 'DEL PSOE'].map((l, i) => gancho(l, 830 + i * 112, {en: -1, tamano: 104})),
  {tipo: 'notas', lineas: CF1, en: -1, sobre: 'oscuro', tamano: 36},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
