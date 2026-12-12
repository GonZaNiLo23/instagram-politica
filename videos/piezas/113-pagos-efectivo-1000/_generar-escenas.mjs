// 113 · Pagos en efectivo desde 1.000 €. Voz Rafalupi, sin pausas.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 1.5);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const nota = (lineas, en = 0.4) => ({tipo: 'notas', lineas, en, tamano: 36});
const NB = ' ';
// 0 Mil · 12 Imagina · 34 Desde · 43 Rige · 53 Responden · 64 Se libra · 75 ¿Límite
const b2 = S(12), b2b = S(34), b3 = S(53), b4 = S(75);

esc(0, b2, {fondo: 'crema'}, [
  {tipo: 'gancho', texto: `1.000${NB}€${NB}EN EFECTIVO${NB}= INFRACCIÓN`, y: 340, tamano: 88, en: -1},
  {tipo: 'golpeEf', y: 860, en: -1, rojo: 0.5},
  {tipo: 'selloTexto', lineas: ['INFRACCIÓN'], x: 500, y: 1010, tamano: 72, en: 1.4, hasta: b2 - 0.2, angulo: -4, suave: true},
  nota(['Fuente: BOE, Ley 7/2012, art. 7'], 0.3),
]);
esc(b2, b2b, {fondo: 'crema'}, [
  {tipo: 'ejemploH', y: 335, en: -0.4},
  rot(`1.200${NB}€${NB}×${NB}25${NB}%${NB}=${NB}300${NB}€`, 430, 0.05),
  {tipo: 'barraEf', y: 760, en: 0.1, cae: rel(b2, 26) },
  nota(['Multa del 25 % de lo pagado en efectivo', 'Cálculo propio'], 0.4),
]);
esc(b2b, b3, {fondo: 'crema'}, [
  rot(`Desde${NB}1.000${NB}€:${NB}no en${NB}efectivo`, 330, 0.05),
  rot(`Una parte, empresario o${NB}profesional`, 540, Math.max(0.5, rel(b2b, 43) - 0.4)),
  {tipo: 'tiendaEf', y: 900, en: 0.1},
  nota(['10.000 € si quien paga es persona física sin domicilio fiscal en España y no actúa como empresario o profesional.'], 0.3),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`Responden los dos, a${NB}la${NB}vez`, 330, 0.05),
  rot(`Se libra quien denuncie en${NB}3${NB}meses`, 540, Math.max(0.5, rel(b3, 64) - 0.3)),
  {tipo: 'manosEf', y: 880, en: 0.1, libra: rel(b3, 69) },
  nota(['No vale en bancos. Se suman los pagos de una operación que se hayan podido fraccionar.'], 0.3),
]);
esc(b4, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿1.000${NB}€: RAZONABLE O${NB}BAJO?`, tamano: 76, cta: 'siguenos', pulso: true, yFrase: 400, sinFuentes: true},
  {tipo: 'abSerie', a: 'Razonable', b: 'Bajo', neutro: true, y: 700, en: 0.5},
  {tipo: 'golpeEf', y: 1060, en: -1, rojo: 99, tam: 120, billetes: false},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `EFECTIVO: DESDE${NB}1.000${NB}€, MULTA`, y: 330, tamano: 88, en: -1},
  {tipo: 'golpeEf', y: 880, en: -1, rojo: 0},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 2.2, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 0, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
