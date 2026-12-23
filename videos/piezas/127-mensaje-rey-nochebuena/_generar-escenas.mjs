// 127 · Mensaje del Rey. Voz Rafalupi; escenas ancladas a tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(Math.max(0.05, t(i) - 0.1 - base));
const NB = '\u00A0';
const CRE = '#F4EFE6';
const TINTA = '#1F2A44';
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.05, o = {}) => ({tipo: 'notas', lineas, en, tamano: 36, ...o});
const PIE1 = 'Imagen de archivo · Ricardo Stuckert · CC BY 2.0';
const PIE2 = 'Imagen de archivo · JJ Merelo · CC BY-SA 2.0';
const gancho = (en) => ({tipo: 'gancho', texto: `EL REY NO ELIGE PRESIDENTE`, y: 335, tamano: 108, en, color: CRE});

const b2 = S(14), b2b = S(26), b3 = S(54), b3b = S(111), b4 = S(132), b5 = S(170), fin = S(180);
const DUR = r(T.duracion + 1.4);

esc(0, b2, {fondo: 'tinta'}, [
  {tipo: 'rey127', sillaEn: 1.2, golpeEn: rel(0, 8), papelEn: rel(0, 10)},
  gancho(-1),
  nota([PIE1], -1, {sobre: 'oscuro'}),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  {tipo: 'puerta127', choqueEn: rel(b2, 16), msgEn: rel(b2, 22)},
  rot(`ESTA NOCHE, MENSAJE DEL REY`, 330, rel(b2, 22), {tamano: 80}),
]);
esc(b2b, b3, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F2.jpg', forma: 'completa', foco: '50% 48%', zoom: [1.05, 1.3], dur: r(b3 - b2b), en: -1, velo: 0.6},
  nota([PIE2], 0.05, {sobre: 'oscuro'}),
  rot(`CORTES NUEVAS`, 340, 0.05, {hasta: r(t(32) - b2b - 0.15), pastilla: 'tinta', tamano: 80}),
  rot(`GOBIERNO EN FUNCIONES`, 340, rel(b2b, 32), {hasta: r(t(48) - b2b - 0.15), pastilla: 'tinta'}),
  rot(`ARTS. 99 Y 101`, 340, rel(b2b, 48), {pastilla: 'tinta', tamano: 80}),
  {tipo: 'congreso127', gobEn: rel(b2b, 32), selloEn: rel(b2b, 35), libroEn: rel(b2b, 41), abreEn: rel(b2b, 43), fichasEn: rel(b2b, 48)},
]);
esc(b3, b3b, {fondo: 'crema'}, [
  {tipo: 'camino127', gruposEn: rel(b3, 60), propEn: rel(b3, 64), presEn: rel(b3, 68), progEn: rel(b3, 75), votaEn: rel(b3, 82), absEn: rel(b3, 87), cifraEn: rel(b3, 91), segEn: rel(b3, 94), masEn: rel(b3, 100), nombraEn: rel(b3, 105)},
]);
esc(b3b, b4, {fondo: 'crema'}, [
  rot(`REFRENDO: OTRO FIRMA Y RESPONDE`, 330),
  {tipo: 'firma127', reyEn: rel(b3b, 115), respEn: rel(b3b, 121), presEn: rel(b3b, 126)},
  nota([`CE, arts. 56.3, 64 y 65.2`]),
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`PROPUESTA: SIN FECHA LÍMITE`, 330, 0.05, {hasta: r(t(140) - b4 - 0.15)}),
  rot(`2 MESES DESDE LA 1.ª${NB}VOTACIÓN`, 330, rel(b4, 140)),
  {tipo: 'plazo127', votoEn: rel(b4, 145), sinEn: rel(b4, 150), agotaEn: rel(b4, 162), elecEn: rel(b4, 167)},
]);
esc(b5, fin, {fondo: 'tinta'}, [
  {tipo: 'rey127', sillaEn: 0.1, golpeEn: rel(b5, 175), y: 565, ancho: 620, sy: -110},
  rot(`¿EN DIRECTO O${NB}MAÑANA?`, 335, 0.05, {tamano: 96, color: CRE}),
  {tipo: 'botones127', dirEn: rel(b5, 175), manEn: rel(b5, 178)},
  nota([PIE1], 0.05, {sobre: 'oscuro'}),
]);
esc(fin, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿EN DIRECTO O${NB}MAÑANA?`, tamano: 96, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'rey127', sillaEn: -3},
  {tipo: 'gancho', texto: `EL REY NO ELIGE PRESIDENTE`, y: 335, tamano: 108, en: -1, color: CRE},
  nota([PIE1], -1, {sobre: 'oscuro'}),
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
