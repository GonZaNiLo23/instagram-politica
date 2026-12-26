// 130 · Indulto parcial a García Ortiz. Escenas ancladas a tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(Math.max(0.05, t(i) - 0.1 - base));
const CRE = '#F4EFE6';
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 72, ...o});
const nota = (lineas, en = 0.05, o = {}) => ({tipo: 'notas', lineas, en, tamano: 36, ...o});
const sello = (lineas, en, o) => ({tipo: 'selloTexto', lineas, en, suave: true, ...o});
const gancho = (texto, y, o) => ({tipo: 'gancho', texto, y, color: CRE, ...o});
const F1 = 'Imagen de archivo · Pool Moncloa / Fernando Calvo';
const F2 = 'Javier Perez Montes · CC BY-SA 4.0';

const b2 = S(12), b2b = S(27), b3 = S(37), b3b = S(57), b4 = S(83), b4b = S(113), b4c = S(124), b5 = S(152), fin = S(162);
const DUR = r(T.duracion + 2.0);
const ahora = 1.8;

esc(0, b2, {fondo: 'tinta'}, [
  {tipo: 'retrato130', corteEn: r(t(6) - 0.1)},
  gancho('LE QUEDABA CASI\u00A0UN\u00A0AÑO', 340, {en: -1, hasta: r(ahora - 0.05), tamano: 108}),
  gancho('AHORA, UN\u00A0MES', 340, {en: ahora, tamano: 112}),
  nota(['García Ortiz · imagen de archivo', 'Pool Moncloa / Fernando Calvo', 'Fuentes: EFE y BOE'], -1, {sobre: 'oscuro'}),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  rot('INDULTO AL EX FISCAL GENERAL', 345),
  {tipo: 'supremo130', supremoEn: rel(b2, 17)},
  sello(['INFORME: NO'], rel(b2, 23), {x: 560, y: 640, tamano: 80}),
  nota([F1, F2], 0.05),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  rot('2 AÑOS DE INHABILITACIÓN', 345),
  {tipo: 'condena130'},
  rot('Sentencia: 9‑12‑2025', 1040, rel(b2b, 32)),
]);
esc(b3, b3b, {fondo: 'crema'}, [
  {tipo: 'informe130', fiscEn: rel(b3, 48)},
]);
esc(b3b, b4, {fondo: 'crema'}, [
  rot('LEY DE INDULTO · 1870', 345, 0.05, {hasta: r(rel(b3b, 66) - 0.1)}),
  rot('TOTAL: si el tribunal ve razones', 345, rel(b3b, 66), {hasta: r(rel(b3b, 79) - 0.1)}),
  rot('PARCIAL: sigue abierto', 345, rel(b3b, 79)),
  {tipo: 'puertas130', cierraEn: rel(b3b, 75), abreEn: rel(b3b, 79), y: 660},
]);
esc(b4, b4b, {fondo: 'crema'}, [
  rot('PENDIENTE: CASI UN AÑO', 345, 0.05, {tamano: 64, hasta: r(rel(b4, 91) - 0.1)}),
  rot('PENDIENTE: UN MES', 345, rel(b4, 91), {tamano: 64}),
  {tipo: 'pendiente130', corteEn: rel(b4, 91), multaEn: rel(b4, 106)},
  rot('Gobierno: justicia y equidad', 1030, rel(b4, 94), {tamano: 64, hasta: r(rel(b4, 106) - 0.1)}),
  rot('Multa pagada: no cambia', 1030, rel(b4, 106), {tamano: 64}),
]);
esc(b4b, b4c, {fondo: 'crema'}, [
  {tipo: 'reacciones130', voxEn: rel(b4b, 121)},
]);
esc(b4c, b5, {fondo: 'crema'}, [
  rot('¿FIN? NO', 345, 0.05, {hasta: r(rel(b4c, 129) - 0.1)}),
  rot('Recursos ante el Supremo', 345, rel(b4c, 129), {tamano: 64, hasta: r(rel(b4c, 145) - 0.1)}),
  rot('Indulto: EN VIGOR', 345, rel(b4c, 145)),
  {tipo: 'recursos130', gaEn: rel(b4c, 129), mlEn: rel(b4c, 139), dur: r(b5 - b4c)},
]);
esc(b5, fin, {fondo: 'tinta'}, [
  gancho('¿DEBE PODER?', 355, {en: 0.05, tamano: 112}),
  {tipo: 'puertas130', a: 'SÍ', b: 'NO', y: 680},
]);
esc(fin, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: '¿DEBE PODER? SÍ\u00A0/\u00A0NO', tamano: 104, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'retrato130', barra: false, arriba: 830},
  gancho('LE QUEDABA CASI\u00A0UN\u00A0AÑO. AHORA, UN\u00A0MES', 320, {en: -1, tamano: 104}),
  nota(['García Ortiz · imagen de archivo', 'Pool Moncloa / Fernando Calvo'], -1, {sobre: 'oscuro'}),
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'hidden-agenda.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
