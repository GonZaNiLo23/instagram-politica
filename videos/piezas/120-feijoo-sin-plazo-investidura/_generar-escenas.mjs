// 120 · Feijóo, sin plazo para la investidura. Voz Rafalupi (voz.txt = 'Texto de voz limpio'). Escenas ancladas a palabras de tiempos.json.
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
const NB = ' ';
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const rel = (base, i, d = 0.1) => r(Math.max(0.05, t(i) - d - base));
const CRE = '#F4EFE6', MOS = '#F2B134';
const CF1 = 'Foto: JJ Merelo · CC BY-SA 2.0 · Wikimedia Commons';
const CF2 = 'Foto de archivo · European People\'s Party · CC BY 2.0 · Wikimedia Commons';
const PIE_ESC = 'Escrutinio general 29-N (con voto exterior), pendiente de BOE · RD 806/2026, art. 5';

const b2 = S(11), b2a = S(28), b2c = S(48), b2d = S(60), b3a = S(66), b3b = S(97), b3c = S(122), b4 = S(152), b5 = S(172), b6 = S(182);

// 1 · Gancho: hemiciclo real y calendario que pasa hojas
const g4 = S(4);
esc(0, b2, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 48%', zoom: [1.0, 1.22], dur: b2 + 0.5, en: -1, velo: 0.5, notas: ['Art. 99 CE · BOE'], credito: 'Foto: JJ Merelo · CC BY-SA 2.0', sobre: 'oscuro'},
  {tipo: 'gancho', texto: `¿CUÁNDO${NB}HABRÁ PRESIDENTE?`, y: 380, tamano: 100, en: -1, hasta: g4, color: CRE},
  {tipo: 'gancho', texto: `LA${NB}CONSTITUCIÓN NO${NB}PONE PLAZO PARA${NB}VOTARLO`, y: 380, tamano: 96, en: g4, color: CRE},
  {tipo: 'hojaP', x: 540, y: 960, w: 560, h: 380, interr: true, en: -1, pasos: [{mes: 'DIC 2026', en: 0}, {mes: 'ENE 2027', en: 1.3}, {mes: 'FEB 2027', en: 2.6}, {mes: 'MAR 2027', en: 3.9}]},
]);
// 2 · Primera prueba: 73 días en 2016
const y15 = rel(b2, 15, 0.1), y21 = rel(b2, 21, 0.1);
esc(b2, b2a, {fondo: 'crema'}, [
  {tipo: 'contador', desde: 0, hasta: 73, en: 0, dur: 1.5, etiqueta: 'DÍAS', y: 330, tamano: 190, tamEtiqueta: 72},
  rot(`2016: DEL${NB}20-DIC AL${NB}2-MAR`, 640, y15),
  {tipo: 'filasP', y0: 900, paso: 170, filas: [
    {txt: ['ELECCIONES', '20-12-2015'], en: 0.2},
    {txt: ['1.ª VOTACIÓN', '2-3-2016'], en: 1.7, con: {color: '#2A9D8F', grosor: 24, pre: 1.5, dur: 1.5}}]},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 800, y: 900, en: y21, suave: true, angulo: -4},
  nota(['Cálculo propio · Congreso (XI Legislatura)'], 0.4),
]);
// 2b · Contexto: hemiciclo (186 y 176), Feijóo + 23-12, Cortes
const h39 = rel(b2a, 39, 0.1);
esc(b2a, b2c, {fondo: 'crema'}, [
  rot(`PP + VOX +${NB}UPN = 186`, 350, 0.05, {hasta: h39 - 0.05}),
  rot(`MAYORÍA${NB}ABSOLUTA = 176`, 350, h39),
  {tipo: 'hemiciclo', y: 660, ancho: 880, dur: 2.2, en: 0.1, leyenda: false, grupos: [{nombre: 'PP+VOX+UPN', escanos: 186, color: MOS}]},
  {tipo: 'lineaHemiMesa', y: 660, ancho: 880, idx: 176, en: h39 + 0.2},
  nota([PIE_ESC], 0.4),
]);
esc(b2c, b2d, {fondo: 'crema'}, [
  rot(`FEIJÓO: ACUERDO CON${NB}VOX PARA EL${NB}23-12`, 350, 0.05),
  {tipo: 'foto', src: 'F2.jpg', forma: 'rect', x: 300, y: 880, ancho: 400, alto: 480, foco: '50% 30%', zoom: [1.02, 1.12], dur: rel(b2c, 60, 0), en: 0.05, notas: ['EFE, 6-12'], credito: CF2},
  {tipo: 'hojaP', x: 720, y: 880, w: 340, h: 320, dia: '23', en: 0.6, pasos: [{mes: 'DIC', en: 0}]},
]);
esc(b2d, b3a, {fondo: 'crema'}, [
  rot(`23-12 · 10:00: SE${NB}CONSTITUYEN LAS${NB}CORTES`, 350, 0.05),
  {tipo: 'hojaP', x: 540, y: 900, w: 600, h: 440, dia: '23', tick: true, en: 0.1, pasos: [{mes: 'DIC', en: 0}]},
]);
// 3a · Artículo 99: marcas con "?"
const a84 = rel(b3a, 84, 0.1), a87 = rel(b3a, 87, 0.1);
esc(b3a, b3b, {fondo: 'crema'}, [
  rot(`ART. 99: EL${NB}REY CONSULTA Y${NB}PROPONE`, 350, 0.05, {hasta: a84 - 0.05}),
  rot(`NO DICE${NB}CUÁNDO`, 350, a84, {hasta: a87 - 0.05}),
  rot(`LA PRESIDENCIA DEL${NB}CONGRESO CONVOCA${NB}EL PLENO`, 350, a87),
  {tipo: 'filasP', y0: 720, paso: 130, filas: [
    {txt: ['23-DIC'], en: 0, ya: true},
    {txt: ['CONSULTAS DEL REY'], en: rel(b3a, 76, 0.1), duda: true, con: {color: '#8D99AE', punteada: true, grosor: 10}},
    {txt: ['PROPUESTA'], en: rel(b3a, 81, 0.1), duda: true, con: {color: '#8D99AE', punteada: true, grosor: 10}},
    {txt: ['PLENO'], en: rel(b3a, 94, 0.1), duda: true, con: {color: '#8D99AE', punteada: true, grosor: 10}}]},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 760, y: 1010, en: rel(b3a, 94, 0.1) + 0.3, suave: true, angulo: -4},
  nota(['CE art. 99.1 · Reglamento del Congreso, art. 170'], 0.4),
]);
// 3b · El reloj: 99.5
const w113 = rel(b3b, 113, 0.1), w117 = rel(b3b, 117, 0.1), w105 = rel(b3b, 105, 0.1), w116 = rel(b3b, 116, 0.1);
esc(b3b, b3c, {fondo: 'crema'}, [
  rot(`99.5: 2${NB}MESES DESDE LA${NB}1.ª VOTACIÓN`, 350, 0.05, {hasta: w113 - 0.05}),
  rot(`SIN INVESTIDURA${NB}= ELECCIONES`, 350, w113, {hasta: w117 - 0.05}),
  rot(`NO CUENTA${NB}DESDE EL${NB}29-N`, 350, w117),
  {tipo: 'filasP', y0: 760, paso: 130, filas: [
    {txt: ['29-N'], en: 0, ya: true, gris: true},
    {txt: ['1.ª VOTACIÓN'], en: 0, ya: true, duda: true, con: {color: '#8D99AE', punteada: true, grosor: 10}},
    {txt: ['ELECCIONES'], en: w105 + 3.0, con: {color: MOS, grosor: 26, pre: 3.0, dur: 3.0}}]},
  {tipo: 'arenaP', cx: 830, cy: 955, tam: 110, en: 0.3, corre: w105, dur: 3.0},
  {tipo: 'arenaP', cx: 830, cy: 825, tam: 110, en: w117, tacha: w117 + 0.5, gris: true},
  nota(['CE art. 99.5'], 0.4),
]);
// 3c · Qué se espera
const e126 = rel(b3c, 126, 0.1), e133 = rel(b3c, 133, 0.1), e142 = rel(b3c, 142, 0.1), e148 = rel(b3c, 148, 0.1);
esc(b3c, b4, {fondo: 'crema'}, [
  rot(`FEIJÓO (6-12): «MUY${NB}DIFÍCIL» ANTES DEL${NB}6-ENE`, 350, 0.05, {hasta: e133 - 0.05}),
  rot(`ROLLÁN (3-12): ENTRE EL${NB}15 Y EL${NB}20 DE${NB}ENERO`, 350, e133, {hasta: e148 - 0.05}),
  rot(`NINGUNA FECHA${NB}CONVOCADA`, 350, e148),
  {tipo: 'bandasP', y: 750, paso: 130, bandas: [
    {d0: 0, d1: 14, etq: 'hasta 6-ENE', en: e126, lado: 'der'},
    {d0: 23, d1: 28, etq: '15–20 ENE', en: e142, lado: 'izq', color: '#2A9D8F'}]},
  {tipo: 'sinFechaP', y: 1075, txt: 'PLENO ?', en: e148 + 0.2},
  {tipo: 'selloTexto', lineas: ['PREVISIÓN,', 'NO FECHA'], x: 620, y: 615, en: e148 + 0.8, suave: true, angulo: -4},
  nota(['EFE vía Infobae, 6-12 y 3-12'], 0.4),
]);
// 4 · Giro: 2016
const c160 = rel(b4, 160, 0.1), c164 = rel(b4, 164, 0.1), c165 = rel(b4, 165, 0.1), c169 = rel(b4, 169, 0.1), c171 = rel(b4, 171, 0.1);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`2016: 1.ª${NB}VOTACIÓN 2-MAR`, 350, 0.05, {hasta: c164 - 0.05}),
  rot(`3-MAYO: CORTES${NB}DISUELTAS`, 350, c164, {hasta: c169 - 0.05}),
  rot(`ELECCIONES${NB}26-JUN`, 350, c169),
  {tipo: 'filasP', y0: 700, paso: 170, filas: [
    {txt: ['2-MAR'], en: 0, ya: true},
    {txt: ['3-MAY'], en: c165, con: {color: MOS, grosor: 26, pre: 2.9, dur: 2.9}},
    {txt: ['26-JUN'], en: c169 + 0.2, con: {color: '#2A9D8F', grosor: 12, dur: 0.6}}]},
  {tipo: 'arenaP', cx: 800, cy: 655, tam: 110, en: 0.3, corre: c160 - 0.2, dur: c165 - c160 + 0.2},
  {tipo: 'hojaP', x: 740, y: 890, w: 280, h: 240, dia: '3', en: c165 - 0.3, rota: c165 + 0.4, pasos: [{mes: 'MAY', en: 0}]},
  {tipo: 'icono', nombre: 'urnaSin', x: 760, y: 1070, tamano: 120, en: c169 + 0.2},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 470, y: 950, en: c171, suave: true, angulo: -4},
  nota(['Congreso · RD 184/2016 (BOE-A-2016-4280)'], 0.4),
]);
// 5 · Cierre: vuelve el hemiciclo y los botones A/B
esc(b5, b6, {fondo: 'tinta'}, [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 48%', zoom: [1.22, 1.32], dur: 11, en: -1, velo: 0.62, credito: CF1, sobre: 'oscuro'},
  rot(`¿PLAZO MÁXIMO${NB}O ABIERTO?`, 350, 0.05, {color: CRE}),
  {tipo: 'abMesa', a: ['Plazo', 'máximo'], b: ['Dejarlo', 'abierto'], y: 560, en: 0.5},
  {tipo: 'hojaP', x: 540, y: 1020, w: 300, h: 160, interr: false, dia: '?', en: -1, pasos: [{mes: 'ENE', en: 0}, {mes: 'FEB', en: 1.1}, {mes: 'MAR', en: 2.2}, {mes: 'ABR', en: 3.3}]},
]);
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿PLAZO MÁXIMO${NB}O ABIERTO?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 48%', zoom: [1.1, 1.1], dur: 1, en: -1, velo: 0.5, notas: ['Imagen de archivo'], credito: CF1, sobre: 'oscuro'},
  {tipo: 'gancho', texto: `NUEVO PRESIDENTE:${NB}SIN PLAZO${NB}PARA VOTAR`, y: 520, tamano: 96, en: -1, color: CRE},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
