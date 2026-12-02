// 092 · Euríbor y cuota de la hipoteca (flash, Economía). Genera escenas.json desde tiempos.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
const t = (i) => T.palabras[i].inicio;
const r = (x) => +x.toFixed(2);
const S = (i) => r(t(i) - 0.1);
const rel = (base, i) => r(t(i) - base);
const DUR = r(T.duracion + 1.9);
const ESC = [];
const esc = (a, b, extra, componentes) => ESC.push({inicio: a, fin: b, ...extra, componentes});
const rot = (texto, y, en = 0.05, o = {}) => ({tipo: 'rotulo', texto, y, en, tamano: 64, ...o});
const NB = ' ';
const FOTO = 'Foto: JLVwiki / Wikimedia Commons, CC BY-SA 4.0';

// Índices: 0 Imagina · 7 casi · 15 Hace · 19 Euríbor · 24 Este · 26 tres · 29 Tu · 39 Ejemplo · 49 Con · 57 Con · 61 quinientos · 65 Aunque · 71 tu · 78 ¿Fija · 84 Síguenos
const b2 = S(15), b2b = S(29), b3 = S(39), b3b = S(49), b4 = S(65), b5 = S(78), b6 = S(84);

// 1 · Gancho
esc(0, b2, {fondo: 'crema', subDy: 90}, [
  {tipo: 'gancho', texto: `CASI${NB}+59${NB}€/MES`, y: 330, tamano: 96, en: -1},
  {tipo: 'ejemploP'},
  {tipo: 'foto', src: 'casa-foto.jpg', x: 500, y: 790, ancho: 880, alto: 280, foco: '50% 50%', zoom: [1.0, 1.12], dur: 5, en: -1, credito: FOTO},
  {tipo: 'cuotaH', y: 1000, de: 472.50, a: 531.38, sube: 0.5, dur: 3.2, golpe: r(t(7) - 0.2), badge: 'casi +59 €', badgeAncho: 340},
]);
// 2 · Primera prueba
esc(b2, b2b, {fondo: 'crema', subDy: 90}, [
  rot(`Euríbor a 12${NB}meses, noviembre`, 330, 0.05),
  {tipo: 'barrasVSerie', max: 4, base: 1090, hMax: 520, w: 280, centros: [300, 700], tamEtiqueta: 64, vivo: true, barras: [
    {etiqueta: 'NOV‑2025', valor: 2.217, dec: 3, prefijo: '', sufijo: ' %', color: 'piedra', en: 0.2, dur: 0.8},
    {etiqueta: 'NOV‑2026', valor: 3.314, dec: 3, prefijo: '', sufijo: ' %', en: rel(b2, 24) - 0.1, dur: 0.8},
  ]},
  {tipo: 'notas', lineas: ['Media mensual del Euríbor a 12 meses', 'Fuente: Banco de España'], en: 0.2},
]);
// 2b · Contexto
esc(b2b, b3, {fondo: 'crema', subDy: 90}, [
  rot(`Euríbor${NB}+${NB}diferencial`, 330, 0.05),
  {tipo: 'contratoH', x: 540, y: 850, esc: 1.2, check: rel(b2b, 36) - 0.1},
]);
// 3 · Explicación: datos del ejemplo
esc(b3, b3b, {fondo: 'crema', subDy: 90}, [
  {tipo: 'ejemploP'},
  {tipo: 'fichasH', y: 400, paso: 240, alto: 210, items: [
    {icono: 'importe', lineas: [`100.000${NB}€`, 'pendientes'], en: 0.1},
    {icono: 'plazo', lineas: [`25${NB}años`, 'por delante'], en: rel(b3, 46) - 0.1},
    {icono: 'dif', lineas: ['diferencial', `0,75${NB}%`], en: rel(b3, 40) - 0.1},
  ]},
]);
// 3b · Cuotas
esc(b3b, b4, {fondo: 'crema', subDy: 90}, [
  {tipo: 'ejemploP'},
  rot(`472,50${NB}€ → 531,38${NB}€ · +58,88${NB}€`, 330, 0.05),
  {tipo: 'barrasCuotaH', base: 1130, k: 0.95, a: 472.50, b: 531.38, ta: `472,50${NB}€`, tb: `531,38${NB}€`, dif: `+58,88${NB}€`, subA: `2,967${NB}%`, subB: `4,064${NB}%`, bEn: rel(b3b, 57) - 0.1, difEn: rel(b3b, 64) - 0.2},
  {tipo: 'notas', lineas: ['Cálculo propio, sin seguros ni comisiones'], en: 0.2},
]);
// 4 · Giro
esc(b4, b5, {fondo: 'crema', subDy: 90}, [
  rot(`La cuota cambia en tu fecha de${NB}revisión`, 330, 0.05),
  {tipo: 'lineaEuriH', y: 640, marcaEn: rel(b4, 76) - 0.1},
]);
// 5 · Pregunta A/B
esc(b5, b6, {fondo: 'crema', subDy: 90}, [
  rot('¿FIJA O VARIABLE?', 330, 0.05, {tamano: 80}),
  {tipo: 'abSerie', a: 'FIJA', b: 'VARIABLE', y: 560, en: 0.35},
]);
// 6 · Cierre
esc(b6, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: '¿FIJA O VARIABLE?', tamano: 96, pulso: true},
  rot(`CASI${NB}+59${NB}€/MES`, 760, 0.3, {tamano: 80}),
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  {tipo: 'gancho', texto: `CASI${NB}+59${NB}€/MES`, y: 330, tamano: 96, en: -1},
  {tipo: 'foto', src: 'casa-foto.jpg', x: 500, y: 790, ancho: 880, alto: 280, foco: '50% 50%', dur: 0.01, en: -1, credito: FOTO},
  {tipo: 'cuotaH', y: 1000, de: 531.38, a: 531.38, sube: 0, dur: 0.01, golpe: 0, badge: 'casi +59 €', badgeAncho: 340},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 90, musica: {pista: 'investigations.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
