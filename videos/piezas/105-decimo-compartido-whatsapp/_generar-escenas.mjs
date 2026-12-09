// 105 · Décimo compartido por WhatsApp. Voz Rafalupi sin pausas; voz.txt = línea 2 de 'Texto de voz limpio'.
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
const NB = "\u00A0";
// 12 Pasado · 20 Ojo · 31 La Comunidad · 43 Y si es · 56 Y si lo pierdes · 69 ¿Lo apuntas · 78 Síguenos
const b2 = r(S(12) - 0.5), b3 = S(20), b4 = S(31), b5 = S(56), b6 = S(69);
const GANCHO = `DÉCIMO COMPARTIDO: 3${NB}MESES PARA${NB}COBRAR`;

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: GANCHO, y: 330, tamano: 100, en: -1},
  {tipo: 'decimoD', y: 820, w: 620, h: 200, en: -1, parte: 0.3},
  {tipo: 'chatD', y: 1030, cifra: '3 MESES', en: -1, ticks: 0.6, ancho: 640},
  nota(['Lotería de Navidad'], 0.3),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`DESPUÉS: SE PIERDE EL${NB}PREMIO`, 330, 0.05),
  {tipo: 'mesesD', y: 620, en: 0.1, llena: 0.2, tacha: 1.5},
  {tipo: 'decimoD', y: 890, w: 640, h: 260, en: 0.1, parte: -1, gris: 1.9},
  nota(['Real Decreto 1136/1979 · Comunidad de Madrid'], 0.4),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`1 DÉCIMO · 4${NB}PARTES`, 330, 0.05),
  {tipo: 'decimoD', y: 560, w: 760, h: 340, en: 0.1, parte: -1, siluetas: 0.8},
]);
esc(b4, b5, {fondo: 'crema', fuente: 'Fuente: Comunidad de Madrid (consumo), 2026'}, [
  rot(`RECOMIENDA: FOTOCOPIA CON LA${NB}PARTE DE CADA${NB}UNO`, 330, 0.05, {hasta: rel(b4, 43) - 0.15}),
  rot(`POR WHATSAPP: CAPTURAS, CHAT Y EL${NB}SÍ DE${NB}TODOS`, 330, rel(b4, 43) - 0.1),
  {tipo: 'copiaD', y: 720, esc: 1.17, en: 0.1, sale: 0.5, carpeta: rel(b4, 48) - 0.1, hasta: rel(b4, 43) - 0.15},
  {tipo: 'chatD', y: 960, en: rel(b4, 43) - 0.1, ticks: 0.8, si: 0.5, ancho: 760},
  nota(['Fuente: Comunidad de Madrid (consumo), 2026'], 0.4),
]);
esc(b5, b6, {fondo: 'crema'}, [
  rot(`PERDIDO O ROBADO: DENUNCIA + AVISO A${NB}LOTERÍAS`, 330, 0.05),
  {tipo: 'avisoD', y: 900, esc: 1.17, en: 0.1, desvanece: 0.3, sello: rel(b5, 60) - 0.1, sobre: rel(b5, 62) - 0.1},
  nota(['Policía, Guardia Civil o juzgado ·', 'con foto o fotocopia del décimo'], 0.5),
]);
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿PAPEL O${NB}WHATSAPP?`, cta: 'siguenos', tamano: 76, pulso: true, yFrase: 420},
  {tipo: 'decimoD', y: 630, w: 560, h: 210, en: -1},
  {tipo: 'abSerie', a: 'PAPEL', b: 'CHAT', y: 900, en: 0.5},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: GANCHO, y: 330, tamano: 100, en: -1},
  {tipo: 'decimoD', y: 820, w: 620, h: 200, en: -1, parte: -1},
  {tipo: 'chatD', y: 1030, cifra: '3 MESES', en: -1, ancho: 640},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
