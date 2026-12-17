// 121 · Gobierno en funciones. Voz Rafalupi + pausas (_pausas.mjs). Escenas ancladas a palabras de tiempos.json.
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
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const rel = (base, i, d = 0.1) => r(Math.max(0.05, t(i) - d - base));
const CF1 = 'Foto: Stenbocki maja · CC BY 4.0 · Wikimedia Commons';
const CF2 = 'Foto: JJ Merelo · CC BY-SA 2.0 · Wikimedia Commons';
const CRE = '#F4EFE6';

const b2 = S(12), b21 = S(25), b22 = S(34), b23 = S(48), b3a = S(61), b3a2 = S(75), b3b = S(90), b4 = S(115), b4b = S(130), b4c = S(143), b4d = S(164), b5 = S(178), b6 = S(190);

// 1 · Gancho: foto real a pantalla casi completa desde el fotograma 0
const g2 = rel(0, 7, 0.1);
esc(0, b2, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 50%', zoom: [1.0, 1.08], dur: b2 + 0.4, en: -1, velo: 0.5, notas: ['Lo anunció el 30-11 · EFE', 'Imagen de archivo'], credito: CF1, sobre: 'oscuro'},
  {tipo: 'gancho', texto: 'SIN ACTA DE DIPUTADO', y: 720, tamano: 84, en: -1, hasta: g2, color: CRE},
  {tipo: 'gancho', texto: `¿CON${NB}QUÉ PODERES GOBIERNA?`, y: 720, tamano: 84, en: g2, color: CRE},
  {tipo: 'actaFn', x: 470, y: 520, en: 0.45, tachaEn: 0.9},
  {tipo: 'interrogaFn', x: 800, y: 560, en: g2 + 0.25, tam: 220},
]);

// 2 · Primera prueba
const r17 = rel(b2, 18, -0.05);
esc(b2, b21, {fondo: 'crema'}, [
  rot(`30-N: DEJA LA${NB}SECRETARÍA GENERAL DEL${NB}PSOE`, 350, 0.05, {hasta: r17 - 0.05}),
  rot(`SIGUE: PRESIDENTE EN${NB}FUNCIONES`, 350, r17),
  {tipo: 'casillasFn', y: 545, items: [
    {lineas: ['SECRETARÍA', 'GENERAL PSOE'], marca: 'x', en: 0.15, marcaEn: rel(b2, 14, 0)},
    {lineas: ['ACTA DE', 'DIPUTADO'], marca: 'x', en: rel(b2, 15, 0.2), marcaEn: rel(b2, 17, 0.1)},
    {lineas: ['PRESIDENTE', 'EN FUNCIONES'], marca: 'ok', en: rel(b2, 17, 0.1), marcaEn: rel(b2, 22, 0.3)},
  ]},
  nota(['EFE 30-11 · Moncloa 14-12'], 0.4),
]);

// 2b · Contexto
esc(b21, b22, {fondo: 'crema'}, [
  rot(`ART. 101.2${NB}CE`, 350, 0.05),
  {tipo: 'paginaFn', x: 340, y: 580, en: 0.1, bandaEn: 1.0},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 760, y: 760, en: 1.4, suave: true, angulo: -4},
  nota(['CE art. 101.2 · BOE consolidado'], 0.4),
]);
const h41 = rel(b22, 41, 0);
esc(b22, b23, {fondo: 'crema'}, [
  rot(`EL GOBIERNO CESANTE SIGUE EN${NB}FUNCIONES`, 350, 0.05, {hasta: h41 - 0.05}),
  rot(`HASTA LA TOMA DE POSESIÓN DEL${NB}NUEVO`, 350, h41),
  {tipo: 'lineaFn', y: 740, en: 0.1, barraEn: 0.6, barraDur: Math.max(2, rel(b22, 47, 0) - 0.8)},
  nota(['CE art. 101.2 · BOE consolidado'], 0.4),
]);
esc(b23, b3a, {fondo: 'crema'}, [
  rot(`ESCAÑO ≠${NB}GOBIERNO`, 350, 0.05),
  {tipo: 'tilesFn', tiles: [
    {ico: 'silla', x: 200, y: 700, ancho: 280, en: 0.15, leyenda: 'PSOE', aspaEn: rel(b23, 52, 0.2)},
    {ico: 'butaca', x: 500, y: 700, ancho: 280, en: 0.45, leyenda: 'ESCAÑO', aspaEn: rel(b23, 55, 0.2)},
    {ico: 'moncloa', x: 800, y: 700, ancho: 280, en: 0.75, leyenda: 'MONCLOA', queda: true, queEn: rel(b23, 59, 0.1)},
  ]},
  nota(['CE art. 101.2 · BOE consolidado'], 0.4),
]);

// 3a · Límites
const L = 1.5;
const dA = r(b3a2 - b3a);
esc(b3a, b3a2, {fondo: 'crema'}, [
  rot(`LEY 50/1997,${NB}ART. 21`, 350, 0.05, {hasta: L}),
  rot(`PRESIDENTE: NO PUEDE${NB}PROPONER DISOLVER`, 350, L + 0.05, {hasta: L + 1.75}),
  rot(`NI PLANTEAR CUESTIÓN${NB}DE CONFIANZA`, 350, L + 1.8, {hasta: L + 3.45}),
  rot(`NI PROPONER UN${NB}REFERÉNDUM`, 350, L + 3.5),
  {tipo: 'tilesFn', tiles: [
    {ico: 'hemi', x: 195, y: 740, ancho: 270, en: L, resaltaEn: L + 0.1, selloEn: L + 0.9},
    {ico: 'papeleta', x: 495, y: 740, ancho: 270, en: L + 1.8, resaltaEn: L + 1.9, selloEn: L + 2.5},
    {ico: 'urna', x: 795, y: 740, ancho: 270, en: L + 3.5, resaltaEn: L + 3.55, selloEn: L + 4.1},
  ]},
  nota(['Ley 50/1997, art. 21.4 y 21.5 (lista cerrada)'], 0.4),
]);
const k86 = rel(b3a2, 86, 0.1);
esc(b3a2, b3b, {fondo: 'crema'}, [
  rot(`GOBIERNO: NO PUEDE${NB}APROBAR`, 350, 0.05, {hasta: k86 - 0.05}),
  rot(`EL PROYECTO DE${NB}PRESUPUESTOS`, 520, 0.05, {hasta: k86 - 0.05}),
  rot(`NI PRESENTAR PROYECTOS DE${NB}LEY`, 350, k86),
  {tipo: 'tilesFn', tiles: [
    {ico: 'euro', x: 290, y: 760, ancho: 340, en: 0.3, selloEn: rel(b3a2, 80, 0)},
    {ico: 'ley', x: 700, y: 760, ancho: 340, en: k86, selloEn: k86 + 0.8},
  ]},
  nota(['Ley 50/1997, art. 21.4 y 21.5 (lista cerrada)'], 0.4),
]);

// 3b · Prórroga
const p97 = rel(b3b, 97, 0.1), p104 = rel(b3b, 104, 0.3), p107 = rel(b3b, 107, 0.1);
esc(b3b, b4, {fondo: 'crema'}, [
  rot(`1-ENE: SIN${NB}PRESUPUESTOS NUEVOS`, 350, 0.05, {hasta: p97 - 0.05}),
  rot(`SE PRORROGAN LOS${NB}DE 2023`, 350, p97, {hasta: p104 - 0.05}),
  rot(`PRÓRROGA ≠ SUBIDA${NB}DE PENSIONES`, 350, p104),
  rot(`«COMO REGLA${NB}GENERAL»`, 520, p107),
  {tipo: 'presupFn', y: 740, flipEn: rel(b3b, 92, 0.1), carpetaEn: p97 + 0.1, marcoEn: p104 + 0.4},
  nota(['CE art. 134.4 · Ley 31/2022 · RDL 46/2026, preámbulo'], 0.4),
]);

// 4 · Giro
esc(b4, b4b, {fondo: 'crema'}, [
  rot(`15-12: DECRETO-LEY${NB}DE PENSIONES`, 350, 0.05),
  {tipo: 'boeFn', y: 580, en: 0.1},
  nota(['RDL 46/2026 (BOE-A-2026-26373) · Moncloa 15\u201112'], 0.4),
]);
esc(b4b, b4c, {fondo: 'crema'}, [
  rot(`CONTRIBUTIVAS: +3,5 %${NB}EN 2027`, 350, 0.05),
  {tipo: 'penFn', y: 1080, en: 0.1, incEn: rel(b4b, 135, 0.2)},
  nota(['RDL 46/2026 (BOE-A-2026-26373) · Moncloa 15\u201112'], 0.4),
]);
const u158 = rel(b4c, 158, 0.1);
esc(b4c, b4d, {fondo: 'crema'}, [
  rot(`EN FUNCIONES: SOLO LO${NB}ORDINARIO, SALVO URGENCIA`, 350, 0.05, {hasta: u158 - 0.05}),
  rot(`EL DECRETO DEFIENDE QUE${NB}HAY URGENCIA`, 350, u158),
  {tipo: 'tarjetasFn', y: 600, en: 0.1, subEn: rel(b4c, 157, 0.2)},
  nota(['RDL 46/2026 (BOE-A-2026-26373) · Moncloa 15\u201112'], 0.4),
]);

// 4b · Convalidación
const c168 = rel(b4d, 168, 0.1), c175 = rel(b4d, 175, 0.15);
esc(b4d, b5, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F2.jpg', forma: 'completa', foco: '50% 50%', zoom: [1.0, 1.1], dur: r(b5 - b4d) + 0.5, en: -1, velo: 0.5, notas: ['Moncloa 15\u201112 · RD 806/2026, art. 5'], credito: CF2, sobre: 'oscuro'},
  rot(`PENDIENTE DE${NB}CONVALIDAR`, 350, 0.05, {hasta: c168 - 0.05, pastilla: 'tinta'}),
  rot(`CONVALIDAR = CONFIRMARLO${NB}EL CONGRESO`, 350, c168, {hasta: c175 - 0.05, pastilla: 'tinta'}),
  rot(`ANTES DEL 23-12: SE CONSTITUYEN${NB}LAS CORTES`, 350, c175, {pastilla: 'tinta'}),
  {tipo: 'selloTexto', lineas: ['PENDIENTE'], x: 540, y: 640, en: 0.3, hasta: 1.5, suave: true, angulo: -4},
  {tipo: 'selloTexto', lineas: ['PENDIENTE'], x: 540, y: 640, en: 1.9, hasta: 3.1, suave: true, angulo: -4},
  {tipo: 'selloTexto', lineas: ['PENDIENTE'], x: 540, y: 640, en: 3.5, suave: true, angulo: -4},
  {tipo: 'calFn', x: 60, y: 810, en: c175 - 0.2},
]);

// 5 · Cierre
esc(b5, b6, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 50%', zoom: [1.08, 1.14], dur: r(b6 - b5) + 0.5, en: -1, velo: 0.6, credito: CF1, sobre: 'oscuro'},
  rot(`¿MÁS${NB}LÍMITES O${NB}COMO${NB}ESTÁ?`, 520, 0.05, {color: CRE}),
  {tipo: 'abMesa', a: ['Más', 'límites'], b: ['Como', 'está'], y: 740, en: 0.6},
]);
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿MÁS LÍMITES O${NB}COMO ESTÁ?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 50%', zoom: [1.0, 1.0], dur: 1, en: -1, velo: 0.5, notas: ['Imagen de archivo'], credito: CF1, sobre: 'oscuro'},
  {tipo: 'gancho', texto: `NO${NB}RECOGERÁ ACTA: SIGUE EN${NB}FUNCIONES`, y: 700, tamano: 84, en: -1, color: CRE},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
