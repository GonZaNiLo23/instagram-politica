// 115 · Bizum y Hacienda. Voz Rafalupi (voz.txt = 'Texto de voz limpio').
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const DUR = r(T.duracion + 1.5);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
// 0 Tus · 14 Hacienda · 29 Lo hacen · 35 Envían · 47 Y no es nuevo · 62 Entonces · 69 ¿Repartes
const b2 = S(14), b2b = r(t(27)), b3 = S(35), b4 = S(47), b5 = S(69);
const rel = (base, i) => r(t(i) - 0.1 - base);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `ENTRE${NB}AMIGOS: FUERA${NB}DEL AVISO${NB}MENSUAL`, y: 305, tamano: 84, en: -1},
  {tipo: 'circulosBz', y: 1010, modo: 'gancho', en: -1, auto: 1.0},
  nota(['Según Hacienda · nota 15-12-2025'], 0.3),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  rot(`Solo se informa: cobros de empresarios y${NB}profesionales`, 330, 0.05),
  rot(`Establecidos en${NB}España`, 520, 2.2),
  {tipo: 'circulosBz', modo: 'filtro', y: 830, en: 0},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 830, y: 790, tamano: 48, en: 2.0, suave: true},
  nota(['Quedan así excluidos los cobros entre particulares'], 2.6),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  rot(`Desde febrero de${NB}2026`, 330, 0.05),
  rot(`Entidades financieras → Agencia${NB}Tributaria`, 430, 0.05),
  {tipo: 'calBz', y: 800, en: 0.1},
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`Total acumulado del${NB}mes`, 330, 0.05),
  rot(`No operación a${NB}operación`, 430, rel(b3, 41) - 0.2),
  {tipo: 'totalBz', y: 740, en: 0.1, apaga: Math.max(1.4, rel(b3, 41) - 0.2)},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 790, y: 1050, tamano: 56, en: 1.6, suave: true},
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`Real Decreto 253/2025 · BOE${NB}2-4-2025`, 330, 0.05),
  rot(`Hacienda: «informaciones${NB}incorrectas»`, 520, rel(b4, 62) - 0.3),
  {tipo: 'tlBz', y: 1000, en: 0.1, t2: rel(b4, 54) },
  nota(['Fuente: Hacienda, 15-12-2025'], rel(b4, 62)),
]);
esc(b5, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿BIZUM${NB}O EFECTIVO?`, tamano: 84, cta: 'siguenos', pulso: true, yFrase: 400, sinFuentes: true},
  {tipo: 'circulosBz', y: 760, modo: 'cierre', en: 0.1},
  {tipo: 'abSerie', a: 'Bizum', b: 'Efectivo', neutro: true, y: 920, en: 0.5},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `ENTRE${NB}AMIGOS: FUERA${NB}DEL AVISO${NB}MENSUAL`, y: 330, tamano: 84, en: -1},
  {tipo: 'circulosBz', y: 1040, modo: 'gancho', en: -1, auto: 0},
  {tipo: 'notas', lineas: ['Según Hacienda'], en: -1, tamano: 48},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 2.2, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'investigations.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2), {b2, b2b, b3, b4, b5});
