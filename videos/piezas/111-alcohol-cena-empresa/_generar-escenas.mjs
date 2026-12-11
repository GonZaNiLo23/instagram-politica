// 111 · Alcohol al volante tras la cena de empresa. Voz Rafalupi; voz.txt = línea 2 de "Texto de voz limpio".
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 0.7);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
// 0 Desde · 6 ¿Cuándo · 10 Es la multa · 21 El alcoholímetro · 27 El límite general · 37 En sangre · 45 Noveles · 52 Mil euros · 61 O si ya · 71 Por encima · 78 ¿Coche
const b2 = S(9), b3 = S(21), b4 = S(37), b5 = S(45), b6 = S(52), b6b = S(61), b6c = S(71), b7 = S(78);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `ALCOHOL AL${NB}VOLANTE`, y: 330, tamano: 110, en: -1},
  {tipo: 'cifraAl', texto: '500 €', sub: '4 PUNTOS', y: 790, en: -1},
  rot(`¿CUÁNDO SUBE A${NB}1.000${NB}€?`, 905, 1.2),
  {tipo: 'cocheAl', x: 640, y: 1095, esc: 0.9, en: -1},
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`SI PASAS EL${NB}LÍMITE`, 330, 0.05),
  {tipo: 'medidorAl', y: 600, en: 0.1, multa: 1.1, aguja: {de: 0.05, a: 0.33, en: 0.3, dur: 0.8}, marcas: [{v: 0.25, txt: '0,25', en: 0.9}], pildora: {texto: '500 € · 4 PUNTOS', en: 1.2}},
  {tipo: 'selloTexto', lineas: ['DATO'], x: 690, y: 980, angulo: -4, suave: true, en: 1.5},
  nota(['Multa por alcohol: art. 77.c y 80 · Ley de Tráfico'], 0.4),
]);
const b3b = S(27);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`SE MIDE EL${NB}AIRE`, 330, 0.05),
  rot(`LÍMITE GENERAL: 0,25${NB}mg/l`, 430, rel(b3, 27) - 0.1),
  {tipo: 'columnasAl', y: 660, en: 0.1, aire: rel(b3, 27) + 0.3},
  nota(['Reglamento General de Circulación, art. 20'], rel(b3, 27) + 0.2),
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`SANGRE: 0,5${NB}g/l`, 330, 0.05),
  {tipo: 'columnasAl', y: 560, en: -1, aire: -1, sangre: 0.2, distinto: 1.0},
  rot(`No son la${NB}misma cifra`, 960, 1.3),
]);
esc(b5, b6, {fondo: 'crema'}, [
  rot(`NOVELES Y ALGUNOS PROFESIONALES`, 330, 0.05),
  {tipo: 'medidorAl', y: 620, en: -1, multa: -1, lim: {de: 0.25, a: 0.15, en: 0.4, dur: 0.8}, marcas: [{v: 0.25, txt: '0,25', arriba: true}, {v: 0.15, lim: true, txt: '0,15', en: 1.3}]},
  rot(`0,15${NB}mg/l`, 810, 1.0),
  {tipo: 'lAl', x: 540, y: 1030, en: 1.4},
]);
esc(b6, b6b, {fondo: 'crema'}, [
  rot(`SI DOBLAS EL${NB}LÍMITE`, 330, 0.05),
  {tipo: 'medidorAl', y: 520, en: -1, multa: -1, mil: 0.7, aguja: {de: 0.3, a: 0.56, en: 0.1, dur: 0.6}, marcas: [{v: 0.5, txt: '0,50'}]},
  {tipo: 'cifraAl', texto: '1.000 €', sub: '6 PUNTOS', y: 960, en: 0.7},
  nota(['Más de 0,50 mg/l (noveles y profesionales: más de 0,30) · art. 80.2.a'], 0.05),
]);
esc(b6b, b6c, {fondo: 'crema'}, [
  rot(`O SI YA TE SANCIONARON POR${NB}ALCOHOL`, 330, 0.05),
  {tipo: 'medidorAl', y: 580, en: -1, multa: -1, mil: -1, aguja: {de: 0.56, a: 0.56, en: 0, dur: 0.1}, marcas: [{v: 0.5, txt: '0,50'}]},
  {tipo: 'anioAl', x: 270, y: 830, en: 0.4},
  {tipo: 'selloTexto', lineas: ['VERIFICADO'], x: 700, y: 930, angulo: -4, suave: true, en: 1.0},
  nota(['«en el año inmediatamente anterior» (art. 80.2.a)'], 0.5),
]);
esc(b6c, b7, {fondo: 'crema'}, [
  rot(`MÁS DE 0,60${NB}mg/l: DELITO`, 330, 0.05),
  {tipo: 'medidorAl', y: 580, en: -1, multa: -1, mil: -1, delito: 0.8, aguja: {de: 0.56, a: 0.72, en: 0.2, dur: 0.6}, marcas: [{v: 0.6, txt: '0,60', arriba: true}]},
  {tipo: 'avisoAl', x: 540, y: 940, en: 0.8},
  nota(['Código Penal, art. 379.2'], 0.4),
]);
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿COCHE O${NB}TAXI?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 400},
  {tipo: 'abSerie', a: 'Coche', b: 'Taxi', neutro: true, y: 700, en: 0.5},
  {tipo: 'cocheAl', x: 640, y: 1090, esc: 0.8, en: 0.2, copa: false},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `ALCOHOL AL${NB}VOLANTE`, y: 330, tamano: 110, en: -1},
  {tipo: 'cifraAl', texto: '500 €', sub: '4 PUNTOS', y: 790, en: -1},
  {tipo: 'cocheAl', x: 640, y: 1095, esc: 0.9, en: -1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
