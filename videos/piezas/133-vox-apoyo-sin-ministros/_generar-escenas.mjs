// 133 · Apoyar sin ministros. Escenas ancladas a tiempos.json por el TEXTO de la voz (el bloque 6 puede cambiar).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));

// ===== BLOQUE 6 (cambiar aquí si hay novedad de Abascal; además, voz.txt + voz.mjs --voz --forzar) =====
const B6 = {
  inicio: ['¿Y', 'Vox?'],           // primeras palabras del bloque en la voz
  r1: '¿Y VOX?',
  r2: {texto: '1.º PACTAR EL\u00A0PROGRAMA', en: 'primero,'},
  r3: {texto: '2.º DECIDIR SI\u00A0ENTRA', en: 'Después,'},
  pie: 'Abascal, 22-12 · Servimedia y\u00A0EFE',
};
// =====================================================================================================

const T = JSON.parse(fs.readFileSync(path.join(dir, 'tiempos.json'), 'utf8'));
// "pe pe" (guía fonética) -> "PP" en los subtítulos
for (let i = 0; i < T.palabras.length - 1; i++) {
  const a = T.palabras[i], b = T.palabras[i + 1];
  if (/^pe$/i.test(a.t) && /^pe[,.]?$/i.test(b.t)) {
    a.t = 'PP' + b.t.slice(2); a.fin = b.fin; T.palabras.splice(i + 1, 1);
  }
}
fs.writeFileSync(path.join(dir, 'tiempos.json'), JSON.stringify(T, null, 2));
const r = (x) => +x.toFixed(2);
const idx = (seq, desde = 0) => {
  for (let i = desde; i < T.palabras.length; i++) if (seq.every((w, k) => T.palabras[i + k]?.t === w)) return i;
  throw new Error('No está en la voz: ' + seq.join(' '));
};
const S = (...seq) => r(T.palabras[idx(seq)].inicio - 0.1);
const rel = (base, ...seq) => {
  const desde = T.palabras.findIndex((p) => p.inicio >= base);
  return r(Math.max(0.05, T.palabras[idx(seq, desde)].inicio - 0.1 - base));
};
const CRE = '#F4EFE6';
const ESC = [];
const esc = (a, b, componentes, extra = {}) => ESC.push({inicio: a, fin: b, fondo: 'crema', ...extra, componentes});
const rots = (lista) => lista.map(([texto, en], i) => ({tipo: 'rotulo', texto, y: 345, en, tamano: 64, ...(lista[i + 1] ? {hasta: r(lista[i + 1][1] - 0.05)} : {})}));
const pie = (lineas, o = {}) => ({tipo: 'notas', lineas: [].concat(lineas), en: 0.05, tamano: 36, ...o});
const gancho = (texto, y, o) => ({tipo: 'gancho', texto, y, color: CRE, ...o});
const CF1 = 'Imagen de archivo · Gage Skidmore · CC\u00A0BY\u2011SA\u00A02.0';
const osc = {en: -1, sobre: 'oscuro'};

const DUR = r(T.duracion + 1.9);
const b2 = S('En', 'la'), b3 = S('Vox', 'y'), b4 = S('¿Apoyar'), b5 = S('La', 'otra'), b6 = S(...B6.inicio), b7 = S('Y', 'ojo:'), b8 = S('Fuera', 'del'), b9 = S('Cuando'), fin = S('Síguenos');
const h2 = S('¿Y', 'ni');

esc(0, b2, [
  {tipo: 'foto133', z0: 1.0, z1: 1.15, dur: b2},
  {tipo: 'nombre133', texto: 'ABASCAL · VOX', y: 755, en: -1},
  gancho('52 VOTOS PARA FEIJÓO', 855, {en: -1, hasta: r(h2 - 0.05), tamano: 120}),
  gancho('¿Y NI UN MINISTRO?', 855, {en: h2, tamano: 120}),
  pie(CF1, osc),
], {fondo: 'tinta'});

const no = rel(b2, 'No', 'se'), salen = rel(b2, 'A', 'los');
esc(b2, b3, [
  {tipo: 'hemi133', modo: 'investidura'},
  {tipo: 'silla133', no, salen},
  {tipo: 'encoge133'},
  ...rots([['INVESTIDURA: SE VOTA PRESIDENTE', 0.45], ['NO SE REPARTEN MINISTERIOS', no], ['LOS PROPONE EL\u00A0PRESIDENTE', salen]]),
  pie('Constitución, arts. 99 y 100'),
]);
const may = rel(b3, 'Para', 'ser');
esc(b3, b4, [
  {tipo: 'hemi133', modo: 'cuenta', en: may},
  ...rots([['PP 132 + VOX 52 = 184', 0.05], ['MAYORÍA: 176', may]]),
  pie(['Sin contar UPN-PP (2) · escrutinio, pendiente de\u00A0BOE']),
]);
const si = rel(b4, 'Ciudadanos'), sin = rel(b4, 'y', 'no'), pac = rel(b4, 'Firmó');
esc(b4, b5, [
  {tipo: 'hemi133', modo: 'dosmil16', en: rel(b4, 'En', 'dos'), etiqueta: '2016'},
  {tipo: 'gobierno133', llenas: si, fueraCs: sin},
  {tipo: 'pacto133', en: pac},
  ...rots([['2016: APOYO DESDE\u00A0FUERA', 0.05], ['CIUDADANOS: SÍ A\u00A0RAJOY', si], ['SIN MINISTROS', sin], ['PACTO: 150 COMPROMISOS', pac]]),
  pie('170 síes · Congreso'),
]);
const up = rel(b5, 'En', 'dos'), ent = rel(b5, 'y', 'sí'), vice = rel(b5, 'Pablo');
esc(b5, b6, [
  {tipo: 'hemi133', modo: 'dosmil20', en: up, etiqueta: '2020'},
  {tipo: 'gobierno133', llenas: 0.3, entra: ent, vice},
  ...rots([['COALICIÓN: GOBIERNO COMPARTIDO', 0.05], ['2020: UNIDAS PODEMOS\u00A0ENTRA', up], ['IGLESIAS, VICEPRESIDENTE', vice]]),
  pie('BOE, 13-1-2020'),
]);
const q2 = rel(b6, B6.r2.en), q3 = rel(b6, B6.r3.en);
esc(b6, b7, [
  {tipo: 'hemi133', modo: 'vox'},
  {tipo: 'duda133', duda: q3},
  ...rots([[B6.r1, 0.05], [B6.r2.texto, q2], [B6.r3.texto, q3]]),
  pie(B6.pie),
]);
const sa = rel(b7, 'Y', 'también'), sg = rel(b7, 'Sin', 'repetir');
esc(b7, b8, [
  {tipo: 'hemi133', modo: 'giro'},
  {tipo: 'cese133', propone: rel(b7, 'a', 'cada'), sale: sa, sigue: sg},
  ...rots([['EL PRESIDENTE PROPONE', 0.05], ['Y PUEDE PROPONER SU\u00A0CESE', sa], ['SIN NUEVA INVESTIDURA', sg]]),
  pie('Constitución, art. 100'),
]);
const solo = rel(b8, 'Y', 'el');
esc(b8, b9, [
  {tipo: 'hemi133', modo: 'fuera', en: solo},
  {tipo: 'fuera133', en: 99},
  ...rots([['FUERA: CONSERVA 52\u00A0VOTOS', 0.05], ['PP SOLO: SIN\u00A0MAYORÍA', solo]]),
]);
esc(b9, fin, [
  {tipo: 'foto133', z0: 1.02, z1: 1.14, dur: r(fin - b9)},
  gancho('¿DENTRO O FUERA?', 750, {en: -1, tamano: 120}),
  {tipo: 'botones133', y: 1085},
  pie(CF1, osc),
], {fondo: 'tinta'});
esc(fin, DUR, [
  {tipo: 'cierre', frase: '¿DENTRO O FUERA?', cta: 'siguenos', pulso: true},
], {fondo: 'mostaza', sinSubtitulos: true});

const portada = {escenas: [{inicio: 0, fin: 3, fondo: 'tinta', sinMarca: true, componentes: [
  {tipo: 'foto133', z0: 1.02, z1: 1.02, dur: 3},
  gancho('¿52 VOTOS Y NI UN MINISTRO?', 830, {en: -1, tamano: 112}),
  pie('Imagen de archivo · Gage Skidmore · CC\u00A0BY\u2011SA\u00A02.0', osc),
]}]};
const out = {plantilla: 'estandar', duracion: DUR, portadaSegundo: 1.5, marca: '@loquepasaenunminuto', subSinHuerfanas: true, subDy: 40, musica: {pista: 'hidden-agenda.mp3', volumen: -16}, portada, escenas: ESC};
fs.writeFileSync(path.join(dir, 'escenas.json'), JSON.stringify(out, null, 2));
console.log('escenas:', ESC.length, 'duración', DUR, ESC.map((e) => e.inicio).join(' '));
