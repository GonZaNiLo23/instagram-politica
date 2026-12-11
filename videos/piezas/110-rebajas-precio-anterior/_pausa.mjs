// Pausa de 2 s antes de "Las infracciones" para leer los dos rótulos de la excepción.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const P = 2.0, ANTES = [50];
const T = JSON.parse(fs.readFileSync('tiempos-orig.json', 'utf8'));
const cortes = ANTES.map((i) => +((T.palabras[i - 1].fin + T.palabras[i].inicio) / 2).toFixed(3));
const [c1] = cortes;
const f = 'aformat=sample_rates=44100:channel_layouts=mono';
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', 'voz-orig.mp3', '-f', 'lavfi', '-t', String(P), '-i', 'anullsrc=r=44100:cl=mono',
  '-filter_complex', `[0:a]atrim=0:${c1},asetpts=PTS-STARTPTS,${f}[a];[0:a]atrim=${c1},asetpts=PTS-STARTPTS,${f}[b];[a][1:a][b]concat=n=3:v=0:a=1[o]`,
  '-map', '[o]', '-b:a', '192k', 'voz.mp3']);
T.palabras = T.palabras.map((p, i) => {
  const d = (i >= ANTES[0] ? P : 0);
  return {...p, inicio: +(p.inicio + d).toFixed(2), fin: +(p.fin + d).toFixed(2)};
});
T.duracion = +(T.duracion + P).toFixed(2);
fs.writeFileSync('tiempos.json', JSON.stringify(T));
console.log('duración', T.duracion);
