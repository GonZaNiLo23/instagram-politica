// Pausas para leer rótulos; fusiona la fonética Pe-pe en PP.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const PAU = [[12, 0.6], [29, 0.4], [50, 0.7], [60, 1.6], [90, 0.4], [99, 0.6], [129, 0.9], [136, 0.6]];
const T = JSON.parse(fs.readFileSync('tiempos-orig.json', 'utf8'));
const f = 'aformat=sample_rates=44100:channel_layouts=mono';
const cortes = PAU.map(([i]) => +((T.palabras[i - 1].fin + T.palabras[i].inicio) / 2).toFixed(3));
const partes = []; const ins = ['-i', 'voz-orig.mp3'];
let filtro = '';
const lim = [0, ...cortes, 9999];
for (let k = 0; k < lim.length - 1; k++) filtro += `[0:a]atrim=${lim[k]}${k < lim.length - 2 ? ':' + lim[k + 1] : ''},asetpts=PTS-STARTPTS,${f}[s${k}];`;
PAU.forEach(([, d], k) => { ins.push('-f', 'lavfi', '-t', String(d), '-i', 'anullsrc=r=44100:cl=mono'); });
let cat = '';
for (let k = 0; k < lim.length - 1; k++) { cat += `[s${k}]`; if (k < PAU.length) cat += `[${k + 1}:a]`; }
filtro += `${cat}concat=n=${lim.length - 1 + PAU.length}:v=0:a=1[o]`;
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...ins, '-filter_complex', filtro, '-map', '[o]', '-b:a', '192k', 'voz.mp3']);
let tot = 0;
T.palabras = T.palabras.map((p, i) => {
  const d = PAU.reduce((a, [j, x]) => a + (i >= j ? x : 0), 0);
  return {...p, inicio: +(p.inicio + d).toFixed(2), fin: +(p.fin + d).toFixed(2)};
});
T.duracion = +(T.duracion + PAU.reduce((a, [, x]) => a + x, 0)).toFixed(2);
T.palabras.forEach((p) => { p.t = p.t.replace('Pe-pe', 'PP'); });
fs.writeFileSync('tiempos.json', JSON.stringify(T));
console.log('duración', T.duracion);
