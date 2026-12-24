// 128 · Consultas del Rey. Voz Rafalupi; escenas ancladas a tiempos.json.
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
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.05, o = {}) => ({tipo: 'notas', lineas, en, tamano: 36, ...o});
const PIE1 = 'Imagen de archivo · Ricardo Stuckert · CC BY 2.0';
const PIE2 = 'Imagen de archivo · JJ Merelo · CC BY-SA 2.0';
const PIE3 = 'Foto de archivo · Stenbocki maja · CC BY 4.0';
const gancho = (texto, o) => ({tipo: 'gancho', texto, y: 350, color: CRE, ...o});

const b2 = S(13), b2b = S(31), b3 = S(52), f2 = S(60), hemi = r(f2 + 2.75), b3b = S(83), b4 = S(104), b4b = S(111), b5 = S(142), fin = S(157);
const DUR = r(T.duracion + 2.6);

esc(0, b2, {fondo: 'tinta'}, [
  {tipo: 'retrato128', sillasEn: 1.2, ancho: 700},
  gancho('ERC Y BILDU NO VERÁN AL REY', {tamano: 108, en: -1, hasta: rel(0, 9) - 0.1}),
  gancho('¿SE BLOQUEA LA INVESTIDURA?', {tamano: 90, en: rel(0, 9)}),
  nota([PIE1], -1, {sobre: 'oscuro'}),
]);
const dAg = rel(b2, 21);
esc(b2, b2b, {fondo: 'crema'}, [
  rot('TAMPOCO: JUNTS · BNG · ADELANTE ANDALUCÍA', 335, 0.05, {hasta: r(dAg - 0.15)}),
  rot('AGENDA DEL REY, 28 Y 29', 335, dAg),
  {tipo: 'sala128', enc: [0.1, 0.35, rel(b2, 15), rel(b2, 17), rel(b2, 19)], repasoEn: dAg},
  nota(['Agenda de la Casa del Rey, consultada el 24-12'], dAg - 0.3),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  rot('CONSULTAS: ANTES DE PROPONER CANDIDATO', 335, 0.05, {hasta: r(t(43) - b2b - 0.25)}),
  rot('ART. 99 CE', 335, rel(b2b, 43), {tamano: 96}),
  {tipo: 'desfile128', flechaEn: rel(b2b, 37), artEn: rel(b2b, 43)},
  nota(['BOE'], rel(b2b, 43)),
]);
esc(b3, f2, {fondo: 'crema'}, [
  rot('SILLA VACÍA EN ZARZUELA', 335, 0.05, {tamano: 80}),
  {tipo: 'sala128', enc: [0, 0, 0, 0, 0], repasoEn: rel(b3, 56)},
]);
esc(f2, hemi, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F2.jpg', forma: 'completa', foco: '50% 50%', zoom: [1.04, 1.22], dur: r(hemi - f2), en: -1, velo: 0.5},
  rot('NO EN EL CONGRESO', 350, 0.05, {pastilla: 'tinta', tamano: 80}),
  nota([PIE2], 0.05, {sobre: 'oscuro'}),
]);
esc(hemi, b3b, {fondo: 'crema'}, [
  rot('CONSERVAN SU VOTO', 335, 0.05, {hasta: r(t(72) - hemi - 0.25), tamano: 80}),
  rot('NO IR ≠ VOTAR NO', 335, rel(hemi, 72), {tamano: 80}),
  {tipo: 'vuela128', vueloEn: 0.1, votoEn: rel(hemi, 68), noEn: rel(hemi, 78)},
]);
esc(b3b, b4, {fondo: 'crema'}, [
  rot('DECIDE EL CONGRESO', 335, 0.05, {hasta: r(t(88) - b3b - 0.25)}),
  rot('1.ª: MAYORÍA ABSOLUTA', 335, rel(b3b, 88), {hasta: r(t(95) - b3b - 0.25)}),
  rot('48 H DESPUÉS: MÁS SÍES QUE NOES', 335, rel(b3b, 95)),
  {tipo: 'votacion128', mayEn: rel(b3b, 88), dosEn: rel(b3b, 95), masEn: rel(b3b, 98)},
  nota(['CE art. 99.3'], rel(b3b, 88)),
]);
esc(b4, b4b, {fondo: 'crema'}, [
  rot('¿SE BLOQUEA? POR ESTO, NO', 335, 0.05, {tamano: 80}),
  {tipo: 'sala128', enc: [0, 0, 0, 0, 0], noEn: rel(b4, 107)},
]);
const f3a = 7.0, f3b = r(f3a + 2.15);
const PIEF = 'Congreso · El Independiente · Voz de América';
esc(b4b, b5, {fondo: 'crema'}, [
  rot('2023: ERC, JUNTS, BILDU Y BNG, TAMPOCO', 335, 0.05, {hasta: r(t(134) - b4b - 0.25)}),
  rot('LOS CUATRO VOTARON SÍ', 335, rel(b4b, 134), {hasta: r(t(138) - b4b - 0.15)}),
  rot('16-NOV-2023: INVESTIDO', 335, rel(b4b, 138)),
  {tipo: 'linea128', sillasEn: rel(b4b, 114), propEn: 5.3, siEn: f3b, novEn: rel(b4b, 138), ocultarDe: f3a, ocultarA: f3b},
  {tipo: 'foto', src: 'F3.jpg', x: 505, y: 830, ancho: 480, alto: 640, foco: '50% 30%', zoom: [1.02, 1.12], dur: 2.15, en: f3a, hasta: f3b},
  nota([PIEF], 0.05, {hasta: f3a}),
  nota([PIE3], f3a, {hasta: r(f3a + 2.7)}),
]);
esc(b5, fin, {fondo: 'tinta'}, [
  {tipo: 'retrato128', sillasEn: 0.1, y: 575, ancho: 600, col0: 600, paso: 92, botonesEn: rel(b5, 149)},
  rot('¿VAS A DECIRLO O NO VAS?', 335, 0.05, {tamano: 88, color: CRE}),
  nota([PIE1], 0.05, {sobre: 'oscuro'}),
]);
esc(fin, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: '¿VAS A DECIRLO O NO VAS?', tamano: 96, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'retrato128', sillasEn: -3, ancho: 700},
  gancho('ERC Y BILDU NO VERÁN AL REY', {tamano: 108, en: -1}),
  nota([PIE1], -1, {sobre: 'oscuro'}),
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
