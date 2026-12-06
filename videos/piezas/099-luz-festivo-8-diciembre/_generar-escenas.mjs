// 099 · Valle 24 h el martes 8 de diciembre (Circular 3/2020 CNMC + BOE 2026)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 1.0);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
const H = '‑';

// 8 Hoy · 10 Entre · 20 Pero · 28 valle · 43 El(martes) · 54 Hoy(es festivo) · 60 pero · 64 Ojo · 70 Tu(precio) · 76 ¿Lavadora · 84 Síguenos
const b2 = S(10), b3 = S(20), b4 = S(43), b5 = r(t(54) - 0.4), b5b = S(60), b6 = S(64), b7 = S(76), b8 = S(84);
const MAPA = {x: 80, y: 580, esc: 0.34};

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `VALLE 24${NB}H: MARTES${NB}8`, y: 330, tamano: 120, en: -1},
  rot(`Peaje 2.0TD (hasta 15${NB}kW)`, 640, -1),
  {tipo: 'relojValle', x: 380, y: 950, r: 180, en: -1, pop: true, patron: 'verde', horas: true},
  {tipo: 'relojValle', x: 800, y: 950, r: 100, en: rel(0, 8) - 0.1, patron: 'gris', etiqueta: 'HOY'},
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`LABORABLE:${NB}VALLE${NB}0${H}8${NB}H`, 330, 0.05),
  {tipo: 'relojValle', x: 540, y: 880, r: 215, en: 0.05, patron: 'lab', barrido: 1, horas: true, leyenda: 0.9},
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`CNMC · Circular 3/2020,${NB}art.${NB}7.3`, 330, 0.05),
  {tipo: 'relojValle', x: 540, y: 740, r: 140, en: -1, patron: 'lab', horas: true, cambia: {en: rel(b3, 28) - 0.1, patron: 'verde'}},
  {tipo: 'casillasValle', y: 960, en: 0, tiempos: [rel(b3, 33) - 0.2, rel(b3, 38) - 0.2, rel(b3, 41) - 0.2]},
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`BOE 2026: «FIESTA NACIONAL${NB}NO SUSTITUIBLE»`, 330, 0.05),
  {tipo: 'calPuente', y: 620, filas: 2, cw: 118, ch: 120, en: 0.05, zoom: false, late7: false, sin7: true, verde8: true, mar8: rel(b4, 45)},
  {tipo: 'casillasValle', y: 1040, en: 0.2, tiempos: [rel(b4, 49) - 0.3, rel(b4, 50) + 0.1, rel(b4, 52) + 0.1]},
  nota([`fecha fija: 8${H}12`], 0.5),
]);
esc(b5, b5b, {fondo: 'crema'}, [
  rot(`LUNES 7: FESTIVO EN${NB}10${NB}TERRITORIOS`, 330, 0.05),
  {tipo: 'mapaPuente', ...MAPA, en: 0.05, cajaEn: 0.3, festEn: 0.4, paso: 0.15, restoEn: 99, leyenda: 1.8, contador: {valor: '10', etiqueta: 'festivo', color: '#2A9D8F', en: 0.5}},
  nota([`Festivo el 7${H}12 (BOE)`], 0.6),
]);
esc(b5b, b6, {fondo: 'crema'}, [
  rot(`SUSTITUIBLE: NO ES${NB}VALLE 24${NB}H`, 330, 0.05),
  {tipo: 'relojValle', x: 540, y: 880, r: 215, en: 0.05, patron: 'lab', horas: true, cruz: 0.7},
]);
esc(b6, b7, {fondo: 'crema'}, [
  rot(`VALLE = PEAJE`, 330, 0.05, {hasta: rel(b6, 70) - 0.15}),
  rot(`PRECIO = TU${NB}CONTRATO`, 330, rel(b6, 70) - 0.05),
  {tipo: 'facturaValle', y: 640, en: 0.15, valleEn: rel(b6, 66) - 0.1, energiaEn: rel(b6, 70) - 0.05, contratoEn: rel(b6, 74)},
]);
esc(b7, b8, {fondo: 'crema'}, [
  rot(`¿MEDIODÍA O${NB}MADRUGADA?`, 330, 0.05),
  {tipo: 'abSerie', a: 'MEDIODÍA', b: 'MADRUGADA', y: 800, en: 0.5},
]);
esc(b8, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿MEDIODÍA O${NB}MADRUGADA?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `VALLE 24${NB}H: MARTES${NB}8`, y: 340, tamano: 120, en: -1},
  {tipo: 'relojValle', x: 540, y: 960, r: 250, en: -1, patron: 'verde', horas: true, centro: '24 H'},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
