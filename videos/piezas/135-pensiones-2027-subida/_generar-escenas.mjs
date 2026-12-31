// 135 · Pensiones 2027. Escenas ancladas a tiempos.json (índices de palabra).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const r = (x) => +x.toFixed(2);
const S = (i) => r(T.palabras[i].inicio - 0.1);
const rel = (base, i) => r(Math.max(0.05, S(i) - base));
const ESC = [];
const esc = (a, b, componentes, extra = {}) => ESC.push({inicio: a, fin: b, fondo: 'crema', ...extra, componentes});
const rot = (texto, o = {}) => ({tipo: 'rotulo', texto, y: 320, en: 0.05, tamano: 64, ...o});
const pie = (texto, o = {}) => ({tipo: 'pie135', texto, ...o});
const F1 = {tipo: 'foto135', src: 'imagenes/F1.jpg', dy: -180, velo: 780};
const PIE1 = pie('Elma Saiz · ministra en funciones · Archivo 2024', {osc: true, w: 860});

const DUR = r(T.duracion + 2.2);
const ej = S(12), mat = S(32), cal = S(44), dec = S(52), gob = S(81), vox = S(110), cinco = S(123), fig = S(131), cie = S(148), fin = S(159);

esc(0, ej, [{...F1, z0: 1.0, z1: 1.1, dur: ej, golpe: true}, {tipo: 'gancho135', cambio: S(6)}, PIE1], {fondo: 'tinta'});
esc(ej, mat, [{tipo: 'recibo135', sube: rel(ej, 17), fichas: rel(ej, 23), fin: rel(ej, 26)}]);
esc(mat, cal, [
  rot('+3,5 % con carácter general'),
  rot('Mínimas y no contributivas: +8,8 % a +14,2 %', {y: 500, en: 0.15}),
  {tipo: 'barras135', sube: 0.5},
  pie('BOE, RDL 46/2026 · La Moncloa'),
]);
esc(cal, dec, [
  rot('Se cobra con la mensualidad de enero', {y: 330}),
  {tipo: 'calendario135', marca: rel(cal, 50)},
  pie('BOE, RDL 46/2026 · La Moncloa'),
]);
const conf = rel(dec, 64), sesenta = rel(dec, 75);
esc(dec, gob, [
  {tipo: 'foto135', src: 'imagenes/F2.jpg', z0: 1.0, z1: 1.14, dur: r(gob - dec), origen: '55% 20%', velo: 1100},
  rot('DECRETO LEY: norma urgente', {pastilla: 'tinta', y: 330, hasta: r(conf - 0.05)}),
  rot('Convalidado el 22-12-2026', {pastilla: 'tinta', y: 330, en: conf}),
  {tipo: 'votos135', entra: rel(dec, 57), en: r(sesenta - 1.3), cifra: sesenta},
  pie('Foto: Vickybol, CC BY-SA 3.0 · EFE', {osc: true}),
], {fondo: 'tinta'});
const pp = rel(gob, 94);
esc(gob, vox, [
  {tipo: 'postura135', nombre: 'GOBIERNO:', lineas: ['mantiene el', 'poder de compra'], y: 350, en: 0.05, hasta: pp},
  {tipo: 'postura135', nombre: 'PP:', lineas: ['sí a la subida,', 'sin otras medidas'], y: 750, en: pp},
]);
esc(vox, cinco, [{tipo: 'flechas135', separa: rel(vox, 117)}, pie('EFE · RTVC, 22-12-2026')]);
esc(cinco, fig, [rot('Vox: no a los 5 decretos del día', {y: 320}), {tipo: 'cinco135'}, pie('EFE · RTVC, 22-12-2026')]);
esc(fig, cie, [
  rot('Figaredo: critica cambios en autónomos', {y: 320}),
  {tipo: 'documento135', abre: rel(fig, 139), micro: rel(fig, 135)},
  pie('EFE · RTVC, 22-12-2026'),
]);
esc(cie, fin, [{...F1, z0: 1.12, z1: 1.0, dur: r(fin - cie), velo: 1000}, {tipo: 'botones135', b: rel(cie, 156)}, PIE1], {fondo: 'tinta'});
esc(fin, DUR, [{tipo: 'cierre', frase: '¿Tú qué prefieres: cada medida en su decreto… o todo junto?', cta: 'siguenos', pulso: true, tamano: 72}], {fondo: 'mostaza', sinSubtitulos: true});

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [{...F1, z0: 1.1, z1: 1.1, dur: 3}, {tipo: 'gancho135', portada: true}, PIE1]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'hidden-agenda.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
