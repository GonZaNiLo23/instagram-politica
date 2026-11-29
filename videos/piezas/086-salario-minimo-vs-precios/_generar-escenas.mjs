// 086 · Salario mínimo +61 % (735,90 → 1.184 €/mes) vs precios IPCA +22 %; poder de compra +31 % (1,609 ÷ 1,224). Serie "8 años en cifras".
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 2.4);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.2) => ({tipo: 'notas', lineas, en, tamano: 40});
const NB = ' ';
const TINTA = '#14213D', MOST = '#F2B134', GRIS = '#B4BBC8';
const MAX = 70;
const bar = (etiqueta, valor, color, en, o = {}) => ({etiqueta, valor, color, en, dur: 0.05, prefijo: '+', ...o});
const V = (extra) => ({tipo: 'barrasVSerie', max: MAX, w: 170, tamEtiqueta: 64, vivo: true, ...extra});

// Índices: 11 En dos mil dieciocho · 22 En dos mil veinticinco · 26 mil · 31 Los precios · 38 Imagina · 44 serían · 47 Descontados · 60 Ojo · 67 ¿El mínimo · 79 Síguenos
const b2 = S(11), b3 = S(31), b4 = S(47), b5 = S(60), b6 = S(67), b7 = S(79);

// 1 · Gancho
esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `SALARIO MÍNIMO +61${NB}%`, y: 320, tamano: 104, en: -1},
  rot('8 años en cifras', 610, -1),
  V({base: 1100, hMax: 330, centros: [290, 730], barras: [
    bar('SMI', 61, TINTA, -1, {dur: 1.0, dec: false}),
    {etiqueta: '¿PRECIOS?', valor: 0, en: rel(0, 8) - 0.2, contorno: true, altoContorno: 150},
  ]}),
  nota(['2018 → 2025 · euros al mes, 14 pagas', 'BOE · cálculo propio'], 0.2),
]);
// 2 · Primera prueba
esc(b2, b3, {fondo: 'crema'}, [
  {tipo: 'barrasHSerie', filas: [
    {etiqueta: `2018: 735,90${NB}€/mes`, valor: 735.9, color: TINTA, en: 0.1},
    {etiqueta: `2025: 1.184${NB}€/mes`, valor: 1184, color: MOST, en: rel(b2, 22) - 0.1},
  ], max: 1200, paso: 400, sufijoEje: ' €', y0: 360, alto: 200, vivo: true},
  rot(`+448${NB}€ al${NB}mes`, 900, rel(b2, 22) + 0.5),
  rot(`1.184 − 735,90 = 448,10${NB}€`, 1050, rel(b2, 26) - 0.2),
  {tipo: 'selloTexto', lineas: ['DATO'], x: 700, y: 860, desde: 40, angulo: -5, tamano: 80, en: rel(b2, 28) - 0.1},
  nota(['Salario mínimo interprofesional ·', '14 pagas · bruto'], 0.4),
]);
// 3 · Precios y ejemplo
esc(b3, b4, {fondo: 'crema'}, [
  rot(`PRECIOS EN GENERAL +22${NB}%`, 330, 0.05),
  V({base: 800, hMax: 220, centros: [200, 640], w: 170, lineasRef: [{valor: 22, en: rel(b3, 35) + 0.2, color: '#14213D'}], barras: [
    bar('SMI', 61, TINTA, -1, {dec: false}),
    bar('PRECIOS', 22, GRIS, 0.1, {dur: 1.2, dec: false}),
  ]}),
  {tipo: 'ejemploG', y: 905, },
  {tipo: 'cestaS', y: 985, cx: 260, en: rel(b3, 38) - 0.2, cambio: rel(b3, 44) - 0.1},
  nota([`IPCA (índice de precios armonizado de la UE),`, 'media anual · Eurostat'], 0.4),
]);
// 4 · Giro
esc(b4, b5, {fondo: 'crema'}, [
  rot(`PODER DE COMPRA DEL SMI +31${NB}%`, 330, 0.05),
  V({base: 900, hMax: 330, centros: [180, 450, 770], w: 160, barras: [
    bar('SMI', 61, TINTA, -1, {dec: false}),
    bar('PRECIOS', 22, GRIS, -1, {dec: false, cx: 450}),
    bar('COMPRA', 31, MOST, rel(b4, 53) - 0.2, {dur: 1.0, dec: false}),
  ]}),
  {tipo: 'selloTexto', lineas: ['CÁLCULO', 'PROPIO'], x: 540, y: 470, desde: 40, angulo: -5, tamano: 72, en: rel(b4, 53) + 0.6},
  rot(`1,609 ÷ 1,224 = 1,31`, 1030, rel(b4, 53) - 0.3),
  nota([`Cálculo propio con datos del BOE y Eurostat`], 0.3),
]);
// 5 · Lo que no mide
esc(b5, b6, {fondo: 'crema'}, [
  rot(`BRUTO · 14${NB}PAGAS`, 330, 0.05),
  rot('No es el sueldo medio', 440, 0.4),
  {tipo: 'fichasS', n: 14, texto: `1.184${NB}€`, y: 560, en: 0.3, paso: 0.07},
  rot(`× 14 = 16.576${NB}€ al${NB}año`, 860, 1.2),
  {tipo: 'selloTexto', lineas: ['NO MIDE:', 'SUELDO MEDIO'], x: 470, y: 960, desde: 40, angulo: -4, tamano: 64, en: 1.9},
  nota(['RD 87/2025, art. 3'], 0.5),
]);
// 6a · Pregunta
esc(b6, b7, {fondo: 'crema'}, [
  rot(`¿MÁS QUE LOS PRECIOS… O AL${NB}MISMO RITMO?`, 330, 0.05),
  {tipo: 'abSerie', a: 'MÁS', b: 'AL MISMO RITMO', y: 540, en: 0.5},
  V({base: 1090, hMax: 230, centros: [290, 730], barras: [bar('SMI', 61, TINTA, -1, {dec: false}), bar('PRECIOS', 22, GRIS, -1, {dec: false})]}),
]);
// 6b · Cierre
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿AL MISMO${NB}RITMO?`, cta: 'siguenos', tamano: 76, pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `SALARIO MÍNIMO +61${NB}%`, y: 340, tamano: 104, en: -1},
  rot('8 años en cifras', 630, -1),
  V({base: 1150, hMax: 330, centros: [290, 730], barras: [
    bar('SMI', 61, TINTA, -1, {dur: 0.05, dec: false}),
    {etiqueta: '¿PRECIOS?', valor: 0, en: -1, contorno: true, altoContorno: 150},
  ]}),
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 45, musica: {pista: 'investigations.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
