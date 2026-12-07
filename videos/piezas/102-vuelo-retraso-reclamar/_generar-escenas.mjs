// 102 · Tu vuelo llega 3 horas tarde: te pueden deber desde 250 euros
// Voz con dos pausas de 0,8 s (_pausa.mjs, antes de la palabra 42 y de la 63): tiempos.json ya las incluye.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 0.6);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
// 0 Tu · 13 Depende · 17 250 · 19 400 · 21 600 · 23 Seiscientos · 35 Cuenta · 42 Si · 47 causa · 51 no(paga) · 53 La reforma · 62 cuantías · 68 ¿Reclamarías · 73 Síguenos
const b2 = S(13), b2b = S(23), b3 = S(34), b4 = r(S(42) + 0.15), b5 = S(53), b5b = S(62), b6 = S(68);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `TU${NB}VUELO: 3${NB}H${NB}TARDE`, y: 330, tamano: 120, en: -1},
  {tipo: 'precioV', pre: 'DESDE', texto: `250${NB}€`, y: 630, en: -1},
  {tipo: 'panelV', y: 890, tacha: 0.1, nueva: 0.7, pastilla: 1.2},
]);
esc(b2, b2b, {fondo: 'crema'}, [
  rot(`COMPENSACIÓN SEGÚN KILÓMETROS`, 330, 0.05),
  {tipo: 'anillosV', en: 0.05, a: rel(b2, 17) - 0.2, b: rel(b2, 19) - 0.2, c: rel(b2, 21) - 0.2},
  nota(['Fuente: Your Europe (UE)'], 0.4),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  rot(`600${NB}€:${NB}+3.500${NB}KM Y${NB}4${NB}H`, 330, 0.05),
  {tipo: 'anillosV', en: -1, a: -1, b: -1, c: -1, solo: true, columna: false},
  {tipo: 'relojV', x: 790, y: 840, r: 150, en: 0.05, h0: 3, h1: 4, sube: rel(b2b, 31), dur: 1.2},
  nota(['Vuelos desde o hacia fuera de la UE'], 0.4),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`CUENTA LA LLEGADA AL DESTINO FINAL`, 330, 0.05),
  {tipo: 'trayectoV', y: 780, en: 0.05, llega: 1.6},
  nota(['Vuelos desde la UE, o hacia la UE con aerolínea europea'], 0.05),
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`CAUSA EXTRAORDINARIA E${NB}INEVITABLE: NO${NB}PAGA`, 330, 0.05),
  {tipo: 'balanzaV', y: 640, en: 0.05, prueba: rel(b4, 51) - 0.1},
  {tipo: 'selloTexto', lineas: ['CIRCUNSTANCIA', 'EXTRAORDINARIA'], y: 1000, x: 540, tamano: 64, en: rel(b4, 47), suave: true, angulo: -3},
  nota(['Circunstancias extraordinarias (Your Europe)'], 0.4),
]);
esc(b5, b5b, {fondo: 'crema'}, [
  rot(`REFORMA UE: MANTIENE 3${NB}H Y${NB}CUANTÍAS`, 330, 0.05),
  {tipo: 'relojV', x: 800, y: 580, r: 80, en: 0.05, h0: 3, h1: 3, sube: 0, dur: 0.1},
  {tipo: 'anillosV', en: 0.05, a: 0.4, b: 0.7, c: 1.0, cy: 900},
  nota(['Fuente: Comisión Europea, 15-6-2026'], 0.4),
]);
esc(b5b, b6, {fondo: 'crema'}, [
  rot(`HOY RIGE EL${NB}REGLAMENTO DE${NB}2004`, 330, 0.05),
  {tipo: 'tarjetasV', y: 560, en: 0.1, segunda: rel(b5b, 65) - 0.1},
]);
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿RECLAMARÍAS O${NB}LO${NB}DEJARÍAS PASAR?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 400},
  {tipo: 'panelV', y: 760, en: -1, tacha: 0.2, nueva: 0.7, pastilla: 1.1, fondoPastilla: '#F4EFE6'},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `3${NB}HORAS TARDE: DESDE${NB}250${NB}€`, y: 330, tamano: 110, en: -1},
  {tipo: 'panelV', y: 900, en: -1, tacha: -1, nueva: -1, pastilla: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
