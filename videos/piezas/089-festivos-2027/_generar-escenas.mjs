// 089 · 1 día de vacaciones, 5 libres (festivos 2027)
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
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
const H = '‑';

// Índices: 14 Seis · 16 ocho · 23 lunes · 25 miércoles · 26 Pide · 30 siete · 32 tendrás · 36 Si · 46 Según · 55 De · 57 ocho · 62 dos · 66 El · 75 ¿Cambiarías
const b2 = S(14), b3 = S(36), b4 = S(55), b5 = S(75);
const GANCHO = `1${NB}DÍA${NB}→ 5${NB}LIBRES`;

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: GANCHO, y: 330, tamano: 130, en: -1},
  {tipo: 'calFest', y: 760, ch: 150, zoom: true, franja: 0.35, mar7: 0.35},
  nota([`Diciembre 2027 · lunes a viernes`], 0.2),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`LUN 6 + MIÉ 8${NB}=${NB}FESTIVOS`, 330, 0.05, {hasta: rel(b2, 26) - 0.2}),
  rot(`PIDES SOLO EL${NB}MAR${NB}7`, 330, rel(b2, 26) - 0.05),
  {tipo: 'calFest', y: 560, ch: 135, en: -1, fest: [rel(b2, 14) - 0.1, rel(b2, 16) - 0.1], mar7: rel(b2, 30) - 0.1},
  {tipo: 'barraFest', y: 990, en: 0.05, mar7: rel(b2, 30) - 0.1, cinco: rel(b2, 33)},
  nota([`Fuente: BOE 13${H}10${H}2026`], 0.5),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`VALE EN TODA${NB}ESPAÑA`, 330, 0.05, {hasta: rel(b3, 46) - 0.2}),
  rot(`NO${NB}SUSTITUIBLES POR${NB}LAS${NB}CCAA`, 330, rel(b3, 46) - 0.05),
  {tipo: 'mapaPuente', x: 230, y: 730, esc: 0.29, en: -1, cajaEn: 0.3, festEn: -9, paso: 0.1, restoEn: -9, todasEn: 0.3, todasColor: '#2A9D8F', contador: {valor: '19', etiqueta: 'de 19', color: '#2A9D8F', en: 0.5}},
  nota([`Salvo convenio o fiesta propia`], rel(b3, 49)),
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`8${NB}NO${NB}SUSTITUIBLES ${NB}·${NB}2${NB}EN${NB}SÁBADO`, 330, 0.05, {hasta: rel(b4, 66) - 0.2}),
  rot(`1 MAYO${NB}·${NB}25 DIC`, 330, rel(b4, 66) - 0.05),
  {tipo: 'fichasFest', y: 680, en: rel(b4, 57) - 0.1 - 0.0, paso: 0.28, sabado: rel(b4, 66), ocho: 0.3, dos: rel(b4, 62) - 0.1},
  nota([`Fuente: BOE; calendario 2027`], 0.5),
]);
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿FESTIVO EN SÁBADO${NB}O LUNES LIBRE?`, cta: 'siguenos', tamano: 76, pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `1${NB}DÍA,${NB}5 LIBRES`, y: 340, tamano: 130, en: -1},
  {tipo: 'calFest', y: 760, ch: 150, zoom: false, en: -1, franja: -1, mar7: 0},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 45, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
