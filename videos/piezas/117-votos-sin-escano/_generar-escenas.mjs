// 117 · Votos sin escaño (Datos y mitos, Estándar). Lee tiempos.json (voz real); si no existe, estima 155 pal/min a partir de voz.txt
// (NO escribe tiempos.json, para no bloquear a voz.mjs). Tras generar la voz, vuelve a ejecutar este script y revisa los avisos LECTURA.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const fT = path.join(dir, 'tiempos.json');
const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
let pal, DURVOZ, estimado = false;
if (fs.existsSync(fT)) {
  const T = JSON.parse(fs.readFileSync(fT, 'utf8'));
  pal = T.palabras.map((w) => ({t: w.t, inicio: w.inicio}));
  DURVOZ = T.duracion;
} else {
  estimado = true;
  const toks = fs.readFileSync(path.join(dir, 'voz.txt'), 'utf8').trim().split(/\s+/);
  pal = toks.map((t, i) => ({t, inicio: +(i * 60 / 155).toFixed(3)}));
  DURVOZ = toks.length * 60 / 155;
}
const N = pal.map((w) => norm(w.t));
const idx = (frase, desde = 0) => {
  const f = frase.split(/\s+/).map(norm);
  for (let i = desde; i < N.length; i++) if (f.every((x, j) => N[i + j] === x)) return i;
  throw new Error('No encuentro: ' + frase);
};
const r = (x) => +x.toFixed(2);
const t = (i) => pal[i].inicio;
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(DURVOZ + 1.2);
const NB = ' ';
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.3) => ({tipo: 'notas', lineas, en});
const GRIS = '#B4BBC8';

// Anclas de palabra
const iEso = idx('Eso le pasó'), iCoal = idx('Una coalición'), iCiento = idx('ciento veintinueve');
const iCero = idx('Cero diputados'), iComo = idx('Cómo es'), iCada = idx('Cada provincia'), iLaLey = idx('La ley electoral'), iEsEl = idx('Es el tres');
const iQuien = idx('Quien no llega'), iMadrid = idx('en Madrid'), iPalmas = idx('En Las Palmas', iMadrid), iPero = idx('Pero pasar'), iAlli = idx('Allí para');
const iDieciocho = idx('tuvo dieciocho'), iCoal2 = idx('La coalición canaria'), iTenerife = idx('Y de cincuenta'), iUnDip = idx('Un diputado en');
const iMasVotos = idx('tuvo más votos que'), iQueJunts = idx('que Junts'), iJuntsTiene = idx('Junts tiene cinco'), iCasi = idx('Casi dos'), iConEste = idx('Con este sistema');
const iDejarias = idx('Dejarías'), iSiguenos = idx('Síguenos');
const iBarcelona = idx('en Barcelona');

// 1 · Gancho (foto real desde el fotograma 0)
const b1 = S(iEso);
esc(0, b1, {fondo: 'crema'}, [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', zoom: [1.05, 1.32], dur: r(b1 + 0.5), velo: 0.45, foco: '50% 40%', en: -1, credito: 'Foto: JJ Merelo, CC BY-SA 2.0', notas: ['Interior, escrutinio provisional 29-N'], sobre: 'oscuro'},
  {tipo: 'contador', prefijo: '+', hasta: 460000, en: -1, espera: 0.1, dur: 1.1, etiqueta: 'VOTOS', y: 350, tamano: 150, izq: 60, color: '#F4EFE6'},
  {tipo: 'gancho', texto: '0 DIPUTADOS', y: 600, tamano: 120, color: '#F4EFE6', en: rel(0, iCero) - 0.15},
  {tipo: 'hemi117', x: 540, y: 1130, radio: 380, color: '#F4EFE6', en: rel(0, iComo) - 0.1, dur: 1.2, vivo: false},
]);

// 2 · Primera prueba: SALF, bloque vacío
const b2 = S(iCoal);
esc(b1, b2, {fondo: 'crema'}, [
  rot('SE ACABÓ LA FIESTA (SALF)', 330, 0.05),
  rot('0 diputados', 500, 0.9),
  {tipo: 'hemi117', x: 540, y: 1080, radio: 400, en: 0.1, dur: 1.0, vacio: {desde: 150, cuenta: 12, en: 0.9}},
]);

// 2b · Prueba contraria: CC con 129.000 votos y 2 diputados
const b3 = S(iCada);
esc(b2, b3, {fondo: 'crema'}, [
  rot('COALICIÓN CANARIA–PRIMERO CANARIAS', 330, 0.05, {hasta: rel(b2, iCiento) - 0.1}),
  rot('±129.000 votos · 2 diputados', 330, rel(b2, iCiento) - 0.05),
  {tipo: 'barras117', max: 500000, y0: 620, en: 0, filas: [
    {etiqueta: 'SALF', valor: 460000, texto: '+460.000', color: '#14213D', en: 0.3},
    {etiqueta: 'CC', valor: 129000, texto: '±129.000', color: '#14213D', en: rel(b2, iCiento), asientos: 2},
  ]},
  {tipo: 'mapa117', peninsula: false, vivo: true, canarias: {x: 300, y: 1000, esc: 0.4, en: rel(b2, iCiento) + 0.6, luz: [{grupo: 'palmas', en: rel(b2, iCiento) + 1.8}, {grupo: 'tenerife', en: rel(b2, iCiento) + 2.2}]}},
]);

// 3a · Dónde se cuenta: Constitución, barrera del 3 %
const b4 = S(iQuien);
const mapaIni = rel(b3, iLaLey) - 0.1;
esc(b3, b4, {fondo: 'crema'}, [
  rot('CE art. 68.2: provincia', 330, 0.05, {hasta: rel(b3, iLaLey) - 0.1}),
  {tipo: 'foto', src: 'F2.jpg', forma: 'rect', x: 495, y: 820, ancho: 880, alto: 440, foco: '50% 40%', zoom: [1.04, 1.16], dur: r(mapaIni + 0.2), en: 0.1, hasta: mapaIni, credito: 'Foto: Yann Droneaud, CC BY-SA 2.0'},
  rot('LOREG art. 163.1: barrera del 3 %', 330, rel(b3, iLaLey) - 0.05, {hasta: rel(b3, iEsEl) - 0.1}),
  rot('3 % de los votos válidos', 330, rel(b3, iEsEl) - 0.05),
  rot('de la provincia', 410, rel(b3, iEsEl) - 0.05),
  {tipo: 'mapa117', x: 520, y: 540, sc: 0.36, en: mapaIni, partir: {en: mapaIni + 0.5, dur: 1.2}, puntos: {en: rel(b3, iEsEl), dur: 1.8, color: '#F2B134'}},
]);

// 3b · Quién queda fuera
const bMad = S(iMadrid);
esc(b4, bMad, {fondo: 'crema'}, [
  rot('Quien no llega al 3 %, fuera', 330, 0.05),
  {tipo: 'mapa117', x: 520, y: 540, sc: 0.36, en: -1, partir: {en: -1, dur: 0.01}, resalta: [{n: 'Madrid', color: '#F2B134', en: 1.2}]},
]);
const bPal = S(iPalmas);
const LINEA3 = {valor: 3, etiqueta: '3 %', en: 0.8};
esc(bMad, bPal, {fondo: 'crema'}, [
  rot('MADRID · SALF 1,49 % (62.033 votos)', 330, 0.05),
  {tipo: 'barras117', max: 4, y0: 620, filas: [{etiqueta: 'MADRID', valor: 1.49, texto: '1,49 %', en: 0.3}], linea: LINEA3},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 540, y: 1000, tamano: 80, angulo: -6, en: 1.0, suave: true},
  nota(['Interior, provisional (sin voto CERA)']),
]);
const bPero = S(iPero);
esc(bPal, bPero, {fondo: 'crema'}, [
  rot('LAS PALMAS · SALF 2,85 % (18.102)', 330, 0.05),
  {tipo: 'barras117', max: 4, y0: 620, filas: [
    {etiqueta: 'MADRID', valor: 1.49, texto: '1,49 %', en: -1, grisEn: rel(bPal, iPero) - 0.4},
    {etiqueta: 'LAS PALMAS', valor: 2.85, texto: '2,85 %', en: 0.4, grisEn: rel(bPal, iPero) - 0.4},
  ], linea: {...LINEA3, en: -1}},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 540, y: 1000, tamano: 80, angulo: -6, en: -1, suave: true},
  nota(['Interior, provisional (sin voto CERA)'], -1),
]);

// 3c · Lo que cuesta un escaño
const b6 = S(iCoal2);
esc(bPero, b6, {fondo: 'crema'}, [
  rot('Con el 3 %, tampoco', 330, 0.05, {hasta: rel(bPero, iAlli) - 0.1}),
  rot('LAS PALMAS · para entrar: > 60.545 votos', 330, rel(bPero, iAlli) - 0.05, {hasta: rel(bPero, iDieciocho) - 0.1}),
  rot('SALF: 18.102', 330, rel(bPero, iDieciocho) - 0.05),
  {tipo: 'barras117', max: 70000, y0: 640, filas: [{etiqueta: 'SALF', valor: 18102, texto: '18.102', color: GRIS, en: rel(bPero, iDieciocho)}],
    linea: {valor: 60545, etiqueta: '60.545', en: rel(bPero, iAlli)}},
  {tipo: 'mapa117', peninsula: false, canarias: {x: 330, y: 930, esc: 0.5, en: -1, luz: [{grupo: 'palmas', en: rel(bPero, iAlli)}]}},
  nota(['Cálculo propio (reparto del art. 163.1 LOREG) con datos provisionales de Interior']),
]);

// 3d · Quién entra
const b7 = S(iMasVotos - 4);
const L60 = {valor: 60545, etiqueta: '60.545', en: -1, filas: [0, 1]};
esc(b6, b7, {fondo: 'crema'}, [
  rot('LAS PALMAS: 69.624 votos → 1 diputado', 330, 0.05, {hasta: rel(b6, iTenerife) - 0.1}),
  rot('TENERIFE: 59.442 votos → 1 diputado', 330, rel(b6, iTenerife) - 0.05, {hasta: rel(b6, iUnDip) - 0.1}),
  rot('Misma provincia, mismo reparto', 330, rel(b6, iUnDip) - 0.05),
  {tipo: 'barras117', max: 75000, y0: 610, barra: 56, paso: 180, filas: [
    {etiqueta: 'CC LAS PALMAS', valor: 69624, texto: '69.624', color: '#14213D', en: 0.3, asientos: 1},
    {etiqueta: 'SALF LAS PALMAS', valor: 18102, texto: '18.102', color: GRIS, en: 0.3},
    {etiqueta: 'CC TENERIFE', valor: 59442, texto: '59.442', color: '#14213D', en: rel(b6, iTenerife), asientos: 1},
  ], linea: L60},
]);

// 4 · Giro: más votos no es más diputados
const b7b = S(iQueJunts);
esc(b7, b7b, {fondo: 'crema'}, [
  rot('Más votos = más diputados', 330, 0.05),
  {tipo: 'selloTexto', lineas: ['MITO'], x: 540, y: 540, tamano: 96, angulo: -6, en: 0.5, suave: true},
  {tipo: 'hemi117', x: 540, y: 1100, radio: 380, en: 0.1, dur: 1.0},
]);
const bTiene = S(iJuntsTiene);
const b8 = S(iCasi);
esc(b7b, b8, {fondo: 'crema'}, [
  rot('SALF 462.618 > JUNTS 428.895', 330, 0.05, {hasta: rel(b7b, iJuntsTiene) - 0.1}),
  rot('JUNTS: 5 diputados', 330, rel(b7b, iJuntsTiene) - 0.05),
  {tipo: 'barras117', max: 500000, y0: 620, filas: [
    {etiqueta: 'SALF', valor: 462618, texto: '462.618', color: GRIS, en: 0.3},
    {etiqueta: 'JUNTS', valor: 428895, texto: '428.895', color: '#14213D', en: 0.6, asientos: 5},
  ]},
  nota(['Cálculo propio con datos de Interior']),
]);
const b9 = S(iConEste);
esc(b8, b9, {fondo: 'crema'}, [
  rot('Barcelona: 65,8 % de sus votos', 330, 0.05),
  {tipo: 'mapa117', x: 520, y: 620, sc: 0.3, en: 0, resalta: [{n: 'Barcelona', color: '#F2B134', en: rel(b8, iBarcelona) - 0.2}], puntos: {en: 0.6, dur: 2.2, color: GRIS}},
  nota(['Cálculo propio con datos de Interior']),
]);

// 5 · Cierre
const b10 = S(iDejarias);
esc(b9, b10, {fondo: 'crema'}, [
  rot('Concentrado vs. repartido', 330, 0.05),
  {tipo: 'mapa117', x: 520, y: 540, sc: 0.3, en: -1, puntos: {en: -1, dur: 0.01, color: GRIS}, canarias: {x: 60, y: 990, esc: 0.33, en: -1, luz: [{grupo: 'palmas', en: 0.6}, {grupo: 'tenerife', en: 1.0}]}},
]);
const b11 = S(iSiguenos);
esc(b10, b11, {fondo: 'crema'}, [
  rot('¿Provincias o recuento nacional?', 330, 0.05),
  {tipo: 'abSerie', neutro: true, a: 'Provincias', b: 'Recuento nacional', y: 620, en: 0.6},
  {tipo: 'hemi117', x: 540, y: 1140, radio: 290, en: 0.1, dur: 1.2},
]);
esc(b11, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [{tipo: 'cierre', frase: '¿PROVINCIAS O RECUENTO NACIONAL?', tamano: 76, pulso: true}]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', zoom: [1.08, 1.08], dur: 0.01, velo: 0.5, foco: '50% 40%', en: -1, credito: 'Foto: JJ Merelo, CC BY-SA 2.0', sobre: 'oscuro'},
  {tipo: 'gancho', texto: '+460.000 VOTOS', y: 350, tamano: 96, color: '#F4EFE6', en: -1},
  {tipo: 'gancho', texto: '0 DIPUTADOS', y: 520, tamano: 120, color: '#F4EFE6', en: -1, resalta: undefined},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 45, musica: {pista: 'investigations.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', DURVOZ.toFixed(2), estimado ? '(ESTIMADA: reejecutar tras voz.mjs)' : '(voz real)');
