// 124 · Mesa de edad 23-D. Voz Rafalupi. Escenas ancladas a palabras de tiempos.json (PSOE fusionado; índices ya sin "pe sóe" doble).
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
const CRE = '#F4EFE6';
const CF1 = 'Foto: JJ Merelo · CC BY-SA 2.0 · Wikimedia Commons';
const F1 = (zoom, dur, extra = {}) => ({tipo: 'foto', src: 'F1.jpg', forma: 'completa', foco: '50% 48%', zoom, dur, en: -1, velo: 0.55, credito: CF1, sobre: 'oscuro', ...extra});

const b2 = S(14), b2b = S(31), b2c = S(47), b2d = S(58), b3 = S(78), b4 = S(118), b4b = S(123), b4c = S(138), b5 = S(147), b6 = S(160);

// 1 · Gancho: hemiciclo real, regla de edades que salta a 75
const g2 = rel(0, 8, 0.1);
esc(0, b2, {fondo: 'tinta'}, [
  F1([1.0, 1.08], b2, {notas: ['Sesión constitutiva · mié 23\u201112 · 10:00', 'Imagen de archivo']}),
  {tipo: 'gancho', texto: 'ABRE EL CONGRESO EL DE MÁS EDAD', y: 350, tamano: 104, en: -1, hasta: g2, color: CRE},
  {tipo: 'gancho', texto: 'NO LO CONSTITUYE ÉL', y: 350, tamano: 104, en: g2, color: CRE},
  {tipo: 'reglaEd', y: 780, en: 0, golpeEn: 1.0},
]);

// 2 · Primera prueba: Asarta, 75 años, candado ART. 2
const r22 = rel(b2, 22, 0.1), r27 = rel(b2, 27, 0.1);
esc(b2, b2b, {fondo: 'tinta'}, [
  F1([1.08, 1.14], r(b2b - b2), {notas: ['Edad: ficha del Congreso · Presidencia: Europa Press', 'Imagen de archivo']}),
  rot('ALBERTO ASARTA · 75 AÑOS', 380, 0.05, {hasta: r22 - 0.05, pastilla: 'tinta'}),
  rot('NO LO ELIGE UNA VOTACIÓN', 380, r22, {hasta: r27 - 0.05, pastilla: 'tinta'}),
  rot('LO FIJA EL REGLAMENTO', 380, r27, {pastilla: 'tinta'}),
  {tipo: 'diputadoEd', x: 260, y: 900, tam: 280, en: 0.3},
  {tipo: 'candadoEd', x: 700, y: 700, en: r27, etiqueta: 'ART. 2'},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 700, y: 975, en: r27 + 0.9, desde: 40, angulo: -4, tamano: 64},
]);

// 2b · Contexto: fecha y hora, después la mesa
esc(b2b, b2c, {fondo: 'crema'}, [
  rot(`MIÉ 23\u201112 · 10:00:${NB}SE CONSTITUYEN LAS CORTES`, 380, 0.05),
  {tipo: 'calFn', x: 60, y: 780, en: 0.3},
  {tipo: 'relojEd', x: 700, y: 930, r: 150, en: 0.9},
  nota(['RD 806/2026, art. 5 · Reglamento, art. 2'], 0.4),
]);
const e65 = rel(b2d, 65, 0.1), e70 = rel(b2d, 70, 0.1);
esc(b2c, b2d, {fondo: 'crema'}, [
  rot('PRESIDE: EL DE MAYOR EDAD PRESENTE', 380, 0.05),
  {tipo: 'mesaEd', y: 860, presEn: 0.3, secEn: 99, etqEn: 99},
  nota(['RD 806/2026, art. 5 · Reglamento, art. 2'], 0.4),
]);
esc(b2d, b3, {fondo: 'crema'}, [
  rot('SECRETARIOS: LOS DOS MÁS JÓVENES', 380, 0.05, {hasta: e65 - 0.05}),
  rot(`UNA DE VOX, OTRA DEL PSOE${NB}(EUROPA PRESS)`, 380, e65),
  {tipo: 'mesaEd', y: 860, presEn: -1, secEn: 0.2, etqEn: e70},
  nota(['RD 806/2026, art. 5 · Reglamento, art. 2'], 0.4),
]);

// 3 · Explicación: cuatro casillas
const p80 = rel(b3, 80, 0.1), p86 = rel(b3, 86, 0.1), p95 = rel(b3, 95, 0.1), p105 = rel(b3, 105, 0.1), p112 = rel(b3, 112, 0.1);
esc(b3, b4, {fondo: 'crema'}, [
  rot('1 · ABRE LA SESIÓN', 380, 0.05, {hasta: p86 - 0.05}),
  rot('2 · LEE EL DECRETO', 380, p86, {hasta: p95 - 0.05}),
  rot(`3 · LISTA DE ELECTOS${NB}Y RECURSOS`, 380, p95, {hasta: p105 - 0.05}),
  rot(`RECURSOS = IMPUGNACIONES${NB}DEL RESULTADO`, 380, p105, {hasta: p112 - 0.05}),
  rot('4 · SE ELIGE LA MESA', 380, p112),
  {tipo: 'pasosEd', y: 700, ens: [p80, p86, p95, p112], rolloEn: p95 + 0.3, recursosEn: p95 + 1.2, mesaEn: p112 + 0.3},
  nota(['Reglamento, art. 3.1 y 3.2'], 0.4),
]);

// 4 · Giro
esc(b4, b4b, {fondo: 'crema'}, [
  rot('AQUÍ CAMBIA EL MANDO', 380, 0.05),
  {tipo: 'mandoEd', y: 740, en: 0.1, relevoEn: 1.2},
]);
esc(b4b, b4c, {fondo: 'crema'}, [
  rot(`CONSTITUYE EL CONGRESO:${NB}LA PRESIDENCIA ELEGIDA`, 380, 0.05),
  {tipo: 'mandoEd', y: 740, en: -1, relevoEn: -1},
  nota(['Reglamento, art. 4.1 y art. 2'], 0.4),
]);
esc(b4c, b5, {fondo: 'crema'}, [
  rot('ART. 2: «INICIALMENTE»', 380, 0.05),
  {tipo: 'resaltaEd', y: 780, en: 0.2},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 700, y: 980, en: 1.0, desde: 40, angulo: -4, tamano: 64},
  nota(['Reglamento, art. 4.1 y art. 2'], 0.4),
]);

// 5 · Cierre
const c150 = rel(b5, 150, 0.1);
esc(b5, b6, {fondo: 'tinta'}, [
  F1([1.08, 1.16], r(b6 - b5), {velo: 0.6}),
  rot('¿QUIÉN DEBERÍA ABRIRLA?', 380, 0.05, {color: CRE}),
  {tipo: 'abMesa', a: ['EL DE', 'MÁS EDAD'], b: ['EL PARTIDO', 'MÁS VOTADO'], y: 720, en: c150},
]);
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: '¿DE MÁS EDAD O DEL PARTIDO MÁS VOTADO?', tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  F1([1.0, 1.0], 1, {notas: ['Imagen de archivo']}),
  {tipo: 'gancho', texto: 'ABRE EL CONGRESO QUIEN MÁS AÑOS TIENE', y: 380, tamano: 100, en: -1, color: CRE},
  {tipo: 'reglaEd', y: 860, ya: true},
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'hidden-agenda.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
