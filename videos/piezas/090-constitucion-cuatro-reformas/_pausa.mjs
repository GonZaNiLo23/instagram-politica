// // Pausa tras «referéndum» para leer las notas del bloque 5.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const P = 3.1, CORTE = 30.42;
const T = JSON.parse(fs.readFileSync('tiempos-orig.json', 'utf8'));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', 'voz-orig.mp3', '-f', 'lavfi', '-t', String(P), '-i', 'anullsrc=r=44100:cl=mono',
  '-filter_complex', `[0:a]atrim=0:${CORTE},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono[a];[0:a]atrim=${CORTE},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono[b];[a][1:a][b]concat=n=3:v=0:a=1[o]`,
  '-map', '[o]', '-b:a', '192k', 'voz.mp3']);
T.palabras = T.palabras.map((p, i) => (i >= 73 ? {...p, inicio: +(p.inicio + P).toFixed(2), fin: +(p.fin + P).toFixed(2)} : p));
T.duracion = +(T.duracion + P).toFixed(2);
fs.writeFileSync('tiempos.json', JSON.stringify(T));
console.log('duración', T.duracion);
