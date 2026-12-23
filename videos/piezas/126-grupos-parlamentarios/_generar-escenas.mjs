// 126 · Grupos parlamentarios. Voz Rafalupi; escenas ancladas a tiempos-fonetico.json (índices originales).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos-fonetico.json'), 'utf8'));
// tiempos.json con la grafía del guion (Junts, PSC)
const pal = T.palabras.map((p) => ({...p, t: p.t.replace('Yunts', 'Junts')}));
const une = (desde, txt) => { const i = pal.findIndex((p, k) => k >= desde && p.t === txt[0]); pal.splice(i, 3, {t: txt[1], inicio: pal[i].inicio, fin: pal[i + 2].fin}); };
une(115, ['pe', 'PSC.']);
une(180, ['be', 'BNG.']);
fs.writeFileSync(path.join(dir, 'tiempos.json'), JSON.stringify({...T, palabras: pal}, null, 2));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const DUR = r(T.duracion + 1.3);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const NB = '\u00A0';
const H = '\u2011';
const CRE = '#F4EFE6';
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.05, o = {}) => ({tipo: 'notas', lineas, en, tamano: 36, ...o});
const PT = {pastilla: 'tinta'};
const F1 = (zoom, dur, extra = {}) => ({tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 48%', zoom, dur, en: -1, velo: 0.55, credito: 'Foto: JJ Merelo · CC BY-SA 2.0 · Wikimedia Commons', sobre: 'oscuro', ...extra});
const PIE1 = [`Recuento del 29${H}N, sin voto exterior`, 'Imagen de archivo'];
const gancho = (en, o = {}) => ({tipo: 'gancho', texto: `MENOS VOTOS… ¿Y${NB}CON GRUPO?`, y: 330, tamano: 112, en, color: CRE, ...o});
const TINTA = '#1F2A44';

const b2 = S(17), b3 = S(49), b4 = S(103), b5 = S(157), b6 = S(200), fin = S(209);
const rel = (base, i) => r(Math.max(0.05, t(i) - 0.1 - base));

// 1-2 · Gancho y primera prueba
esc(0, b2, {fondo: 'tinta'}, [
  F1([1.0, 1.16], b2, {notas: PIE1}),
  gancho(-1, {hasta: 1.2}),
  gancho(1.2, {tamano: 90}),
  {tipo: 'barras126', en: 1.4, fichasEn: rel(0, 12)},
  rot(`Votos Congreso 29${H}N`, 615, 1.4, {hasta: r(t(12) - 0.15), color: TINTA}),
  rot(`JUNTS 5 · ADELANTE${NB}4`, 615, rel(0, 12), {color: TINTA}),
]);

// 2b · Puerta 1
esc(b2, b3, {fondo: 'crema'}, [
  {tipo: 'puertas126', turnoEn: rel(b2, 30), sitioEn: rel(b2, 31), dineroEn: rel(b2, 35), unoEn: rel(b2, 38), ppEn: rel(b2, 45), psoeEn: rel(b2, 46), voxEn: rel(b2, 48)},
  rot(`GRUPO: TURNO, COMISIONES, DINERO`, 330, 0.05, {hasta: r(t(38) - b2 - 0.15)}),
  rot(`PUERTA 1: 15${NB}DIPUTADOS`, 330, rel(b2, 38)),
  nota([`Reglamento, arts. 23, 28 y 40`], 0.05, {hasta: r(t(38) - b2 - 0.15)}),
  nota([`Escaños tras el voto exterior`, `Reglamento, arts. 23, 28 y 40`], rel(b2, 38)),
]);

// 3 · Puerta 2
esc(b3, b4, {fondo: 'crema'}, [
  {tipo: 'segunda126', tresEn: rel(b3, 59), diezEn: rel(b3, 66), medidorEn: rel(b3, 72), mapaEn: rel(b3, 83), bcnEn: rel(b3, 85), giEn: rel(b3, 86), lleEn: rel(b3, 88), sumaEn: rel(b3, 89)},
  rot(`PUERTA 2: 5 ESCAÑOS +${NB}VOTOS`, 330, 0.05, {hasta: r(t(72) - b3 - 0.15)}),
  rot(`JUNTS: 1,5${NB}% ESPAÑA`, 330, rel(b3, 72), {hasta: r(t(83) - b3 - 0.15)}),
  rot(`JUNTS: 10,1${NB}% EN SUS TRES PROVINCIAS`, 330, rel(b3, 83)),
  nota([`Cálculo propio · recuento sin voto exterior`], rel(b3, 72)),
]);

// 4 · Giro
esc(b4, b5, {fondo: 'crema'}, [
  {tipo: 'giro126', pscEn: rel(b4, 113), bajaEn: rel(b4, 124), votoEn: rel(b4, 131), contraEn: rel(b4, 137), tarjEn: rel(b4, 142), tarj2En: rel(b4, 147)},
  rot(`ANTES: 5${NB}% o 15${NB}%`, 330, 0.05, {hasta: r(t(113) - b4 - 0.15)}),
  rot(`2023: DIPUTADOS PRESTADOS`, 330, rel(b4, 113), {hasta: r(t(124) - b4 - 0.15)}),
  rot(`AHORA: 3${NB}% o 10${NB}%`, 330, rel(b4, 124)),
  nota([`Reforma del 23${H}7${H}2026`], rel(b4, 124)),
]);

// 5 · Mixto
esc(b5, b6, {fondo: 'crema'}, [
  {tipo: 'mixto126', relojEn: rel(b5, 164), compEn: rel(b5, 179), adelEn: rel(b5, 189)},
  rot(`GRUPO MIXTO`, 330, 0.05, {hasta: r(t(164) - b5 - 0.15)}),
  rot(`SIN ACUERDO: MÁXIMO 3${NB}ORADORES`, 330, rel(b5, 164), {hasta: r(t(179) - b5 - 0.15)}),
  rot(`COMPROMÍS: AL${NB}MIXTO`, 330, rel(b5, 179), {hasta: r(t(189) - b5 - 0.15)}),
  rot(`ADELANTE + BNG: PACTO`, 330, rel(b5, 189)),
  nota([`Regla general (art. 75)`], rel(b5, 164), {hasta: r(t(179) - b5 - 0.15)}),
  nota([`Plazo: 5 días desde la sesión`], rel(b5, 179), {hasta: r(t(189) - b5 - 0.15)}),
  nota([`elDiario.es, 22${H}12 · pendiente de la Mesa`], rel(b5, 189)),
]);

// 6 · Cierre con bucle a las barras
esc(b6, fin, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F2.jpg', forma: 'completa', foco: '45% 50%', zoom: [1.05, 1.18], dur: r(fin - b6), en: -1, velo: 0.5, credito: 'Foto: Vickybol · CC BY-SA 3.0 · Wikimedia Commons', sobre: 'oscuro', notas: ['Imagen de archivo']},
  rot(`¿5 O 15${NB}DIPUTADOS?`, 350, 0.05, PT),
  {tipo: 'botones126', en: 0.2},
  {tipo: 'barras126', en: rel(b6, 202), dy: 30},
]);
esc(fin, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿5 O 15${NB}DIPUTADOS?`, tamano: 96, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  F1([1.0, 1.0], 1, {notas: ['Imagen de archivo']}),
  gancho(-1),
  {tipo: 'barras126', en: -3, dy: 240},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
