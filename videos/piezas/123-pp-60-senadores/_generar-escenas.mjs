// 123 · PP, 60 % de los senadores elegidos. Voz Rafalupi + pausa de 0,8 s antes de "Imagina" (_pausas.mjs). Escenas ancladas a tiempos.json.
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
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.05) => ({tipo: 'notas', lineas, en, tamano: 36});
const rel = (base, i, d = 0.1) => r(Math.max(0.05, t(i) - d - base));
const CRE = '#F4EFE6';
const CF1 = 'Foto: Albert galiza · CC BY-SA 3.0 · Wikimedia Commons';
const CF2 = 'Foto: JJ Merelo · CC BY-SA 2.0 · Wikimedia Commons';
const F1 = (zoom, dur, extra = {}) => ({tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '36% 50%', zoom, dur, en: -1, velo: 0.55, credito: CF1, sobre: 'oscuro', ...extra});
const F2 = (zoom, dur, extra = {}) => ({tipo: 'foto', src: 'F2.jpg', forma: 'completa', foco: '50% 48%', zoom, dur, en: -1, velo: 0.62, credito: CF2, sobre: 'oscuro', ...extra});
const PT = {pastilla: 'tinta'};

const g2 = S(8), b2 = S(14), b2s = S(23), b2b = S(33), b2c = S(48), b2d = S(55), b2e = S(62), b3 = S(76), b3m = S(91), b3c = S(96);
const b3b = r(t(101) + 0.6), b3b2 = r(S(105) - 0.3), b3b3 = S(113), b4 = S(128), b4b = S(132), b4c = S(147), b5 = S(161), b5c = S(182);

// 1 · Gancho: foto real desde el fotograma 0
esc(0, b2, {fondo: 'tinta'}, [
  F1([1.0, 1.08], b2, {notas: [`Votos al Congreso, 29\u201111 · senadores elegidos`, 'Imagen de archivo (2005)']}),
  {tipo: 'gancho', texto: `PP:${NB}32,5${NB}% DE${NB}LOS${NB}VOTOS`, y: 330, tamano: 104, en: -1, hasta: g2, color: CRE},
  {tipo: 'gancho', texto: `6${NB}DE${NB}CADA${NB}10 SENADORES ELEGIDOS`, y: 330, tamano: 104, en: g2, color: CRE},
  {tipo: 'ganchoS123', siluEn: r(g2 + 0.15)},
]);

// 2 · Primera prueba: Senado 128 de 209, Congreso 132 de 350
esc(b2, b2b, {fondo: 'tinta'}, [
  F2([1.0, 1.1], r(b2b - b2), {notas: [`29\u201111 · EFE e Interior · pendiente de BOE`]}),
  rot(`SENADO: 128 DE${NB}209 ELEGIDOS`, 380, 0.05, {hasta: r(b2s - b2 - 0.05), ...PT}),
  rot(`CONGRESO:${NB}132 DE 350`, 380, r(b2s - b2), PT),
  {tipo: 'hemisDosS123', en: 0.2},
]);

// 2b · Contexto: el 32,5 % es del Congreso; el Senado no tiene cifra única; 128 incluye UPN y Vox
esc(b2b, b2c, {fondo: 'crema'}, [
  rot(`OJO: EL 32,5 %${NB}ES AL CONGRESO`, 380, 0.05),
  {tipo: 'urnaS123', x: 540, y: 790, cifra: '32,5 %', etiqueta: 'CONGRESO', en: 0.2},
  nota(['LOREG art. 166.1 · EFE, 30\u201111']),
]);
esc(b2c, b2d, {fondo: 'crema'}, [
  rot(`NO HAY % ÚNICO`, 380, 0.05),
  {tipo: 'urnaS123', x: 235, y: 800, esc: 0.7, cifra: '32,5 %', tam: 130, etiqueta: 'CONGRESO', en: -2, sinPapeleta: true},
  {tipo: 'papeletaS123', x: 470, y: 720, en: 0.1, cruces: [9, 9, 9]},
  nota(['LOREG art. 166.1 · EFE, 30\u201111']),
]);
const pp = r(b2d - b2c);
esc(b2d, b2e, {fondo: 'crema'}, [
  rot(`SENADO: HASTA 3${NB}VOTOS POR PERSONA`, 380, 0.05),
  {tipo: 'urnaS123', x: 235, y: 800, esc: 0.7, cifra: '32,5 %', tam: 130, etiqueta: 'CONGRESO', en: -2, sinPapeleta: true},
  {tipo: 'papeletaS123', x: 470, y: 720, en: -1, cruces: [r(t(57) - b2d), r(t(59) - b2d + 0.1), r(t(61) - b2d + 0.1)]},
  nota(['LOREG art. 166.1 · EFE, 30\u201111']),
]);
esc(b2e, b3, {fondo: 'crema'}, [
  rot(`128 INCLUYE UPN-PP${NB}Y LISTAS CON VOX`, 380, 0.05),
  {tipo: 'hemiSenS123', en: 0.1, upn: rel(b2e, 67, 0.1), vox: rel(b2e, 75, 0.2)},
  nota(['LOREG art. 166.1 · EFE, 30\u201111']),
]);

// 3 · Mecanismo
const b3s = r(t(87) - 0.4), ND = 'CE arts. 68.3 y 69.2';
esc(b3, b3s, {fondo: 'crema'}, [
  rot('CONGRESO: PROPORCIONAL', 380, 0.05, {ancho: 760}),
  {tipo: 'pastelS123', x: 540, y: 890, r: 250, en: 0.2},
  nota([`CE arts. 68.3 y 69.2 · LOREG arts. 165.1 y 166.1`]),
]);
esc(b3s, b3m, {fondo: 'crema'}, [
  rot(`SENADO: LOS 4${NB}MÁS VOTADOS`, 380, 0.05),
  {tipo: 'corteS123', y: 680, en: 0.1, corteEn: 0.9},
  nota(['LOREG art. 166.1']),
]);
esc(b3m, b3c, {fondo: 'crema'}, [
  rot(`4 POR${NB}PROVINCIA`, 380, 0.05),
  {tipo: 'mapa4S123', x: 225, y: 640, sc: 0.33, en: 0.05, bEn: 0.5, bPaso: 0.08},
  nota([ND]),
]);
esc(b3c, b3b, {fondo: 'crema'}, [
  rot(`SENADO: LOS 4${NB}MÁS VOTADOS`, 380, 0.05),
  {tipo: 'corteS123', y: 680, en: -1, corteEn: 0},
  nota(['LOREG arts. 165.1 y 166.1']),
]);

// 3b · Ejemplo
const ej = {tipo: 'ejemploS123', barrasEn: r(t(107) - 0.1 - b3b), sillasEn: r(t(113) - 0.1 - b3b), cuartaEn: r(t(124) - 0.3 - b3b)};
esc(b3b, b3b2, {fondo: 'crema'}, [
  rot(`EJEMPLO · IMAGINA${NB}UNA PROVINCIA`, 380, 0.05),
  ej,
  nota(['EJEMPLO, no es un caso real']),
]);
esc(b3b2, b3b3, {fondo: 'crema'}, [
  rot(`UN PARTIDO QUEDA 1.º,`, 380, 0.05),
  rot(`AUNQUE SEA POR POCO`, 460, 0.05),
  {...ej, en: r(b3b - b3b2)},
  nota(['EJEMPLO, no es un caso real']),
]);
esc(b3b3, b4, {fondo: 'crema'}, [
  rot(`SI TODOS VOTAN A LOS 3`, 380, 0.05),
  rot(`DE SU PARTIDO: 3 DE 4`, 460, 0.05),
  {...ej, en: r(b3b - b3b3)},
  nota(['EJEMPLO, no es un caso real']),
]);

// 4 · Giro
esc(b4, b4b, {fondo: 'tinta'}, [
  F1([1.08, 1.14], r(b4b - b4), {notas: ['CE art. 69.5']}),
  rot(`MISMO DÍA,${NB}DOS PAPELETAS`, 380, 0.05, PT),
  {tipo: 'urnaS123', x: 300, y: 770, en: 0.2},
  {tipo: 'urnaS123', x: 780, y: 770, en: 0.8},
]);
esc(b4b, b4c, {fondo: 'crema'}, [
  rot(`CONGRESO: FALTAN${NB}44 PARA 176`, 380, 0.05),
  {tipo: 'hemiCongS123', en: 0.1},
  nota(['132 + 44 = 176 (cálculo propio)']),
]);
esc(b4c, b5, {fondo: 'crema'}, [
  rot(`SENADO: MAYORÍA ABSOLUTA${NB}CON SUS DESIGNADOS`, 380, 0.05),
  {tipo: 'hemiFinS123', en: 0.1, bloqueEn: rel(b4c, 154, 0.1)},
  nota([`CE art. 69.5 · 128 elegidos + 23 designados = 151 · EFE, 30\u201111`]),
]);

// 5 · Cierre
esc(b5, b5c, {fondo: 'tinta'}, [
  F1([1.1, 1.18], r(b5c - b5), {velo: 0.6}),
  rot(`¿PROPORCIONAL O${NB}EL MÁS VOTADO?`, 380, 0.05, PT),
  {tipo: 'urnaS123', x: 300, y: 770, en: 0.2, hasta: rel(b5, 169, 0.1)},
  {tipo: 'urnaS123', x: 780, y: 770, en: 0.8, hasta: rel(b5, 169, 0.1)},
  {tipo: 'abMesa', a: ['Senado', 'proporcional'], b: ['Senado', 'el más votado'], y: 700, en: rel(b5, 169, 0.0)},
]);
esc(b5c, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿PROPORCIONAL O${NB}EL MÁS VOTADO?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  F1([1.0, 1.0], 1, {notas: ['Imagen de archivo (2005)']}),
  {tipo: 'gancho', texto: `PP:${NB}32,5${NB}% DE${NB}LOS${NB}VOTOS`, y: 330, tamano: 104, en: -1, color: CRE},
  {tipo: 'ganchoS123', siluEn: -3},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'hidden-agenda.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
