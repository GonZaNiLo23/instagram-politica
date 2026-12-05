// 097 · Constitución: 88 % o 59 %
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
// 12 Referéndum · 17 veintiséis · 23 Dijeron · 28 Sobre(todo) · 36 cincuenta · 41 Pero · 47 no(votó) · 49 Sobre(quienes) · 59 Las · 64 ¿Cuál · 75 Síguenos
const b2 = S(12), b3 = S(28), b4 = S(49), b5 = S(64), b7 = S(75);
const gancho = {tipo: 'gancho', texto: `88${NB}%${NB}DE${NB}SÍES`, y: 330, tamano: 120, en: -1};

esc(0, b2, {fondo: 'crema'}, [
  gancho,
  {tipo: 'golpeRef', y: 480, en: 1.5},
  rot('SÍ A LA CONSTITUCIÓN', 700, 0.8),
  {tipo: 'rejilla100Ref', x: 330, y: 790, paso: 42, tam: 34, en: -1, dibuja: 2.4, fondo: true},
  nota(['Fuente: BOE, 22-12-1978'], -1),
]);
esc(b2, b3, {fondo: 'crema'}, [
  rot(`REFERÉNDUM 6${H}12${H}1978`, 330, 0.05),
  {tipo: 'barrasRef', y: 560, en: 0.2, enA: rel(b2, 17) - 0.1, enB: rel(b2, 23) - 0.1},
  nota(['Fuente: Junta Electoral Central, BOE 22-12-1978'], 0.4),
]);
esc(b3, b4, {fondo: 'crema'}, [
  rot(`SOBRE EL CENSO: 59${NB}%`, 330, 0.05, {hasta: rel(b3, 41) - 0.15}),
  rot(`NO VOTÓ: 33${NB}%`, 330, rel(b3, 41) - 0.05),
  {tipo: 'rejilla100Ref', x: 80, y: 600, paso: 54, tam: 46, en: 0.1, dibuja: 0.9, llenaEn: rel(b3, 34), llenaDur: 2.0, parpEn: rel(b3, 47) - 0.1, titulo: true, marco: rel(b3, 36) + 1.0, leyenda: 1.0,
    etq: [{txt: '59 de 100', y: 1070, tam: 56, en: rel(b3, 36) + 1.2}]},
  nota(['Redondeado a casillas enteras', 'Fuente: BOE-A-1978-30906 · cálculo propio'], 0.4),
]);
esc(b4, b5, {fondo: 'crema'}, [
  rot(`SOBRE VOTANTES: 88${NB}%`, 330, 0.05),
  {tipo: 'rejilla100Ref', x: 80, y: 600, paso: 54, tam: 46, en: -5, dibuja: 0.1, llenaEn: -9, llenaDur: 0.1, apagaEn: 0.2, marco: -5, encoge: 0.5,
    etq: [{txt: '59 de 67', y: 680, tam: 56, en: 1.2}, {txt: `→${NB}88${NB}%`, y: 760, tam: 56, en: 1.5}]},
  {tipo: 'selloTexto', lineas: ['LAS DOS,', 'CIERTAS'], x: 750, y: 920, tamano: 56, angulo: -4, fondo: '#2A9D8F', suave: true, en: rel(b4, 59)},
  nota(['Fuente: BOE-A-1978-30906 · cálculo propio'], 0.4),
]);
esc(b5, b7, {fondo: 'crema'}, [
  rot(`¿88${NB}%${NB}O 59${NB}%?`, 330, 0.05),
  {tipo: 'abSerie', neutro: true, a: '88 %', b: '59 %', y: 760, en: 0.4},
  rot('Fuentes en la descripción', 1010, 1.4),
]);
esc(b7, DUR, {fondo: 'mostaza', sinSubtitulos: true}, [
  {tipo: 'cierre', frase: `¿88${NB}%${NB}O 59${NB}%?`, tamano: 76, cta: 'siguenos', pulso: true},
]);

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'crema', sinMarca: true, componentes: [
  gancho,
  {tipo: 'golpeRef', y: 480, en: -1},
  rot('SÍ A LA CONSTITUCIÓN', 700, -1),
  {tipo: 'rejilla100Ref', x: 330, y: 790, paso: 42, tam: 34, en: -1, dibuja: 0.1, fondo: true, llenaEn: -9, llenaDur: 0.1},
]}]};
const out = {plantilla: 'flash', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 80, musica: {pista: 'wallpaper.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, 'voz', T.duracion.toFixed(2));
