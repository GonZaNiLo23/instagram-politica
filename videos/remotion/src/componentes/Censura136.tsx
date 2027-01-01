import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';

/** Pieza 136 (moción de censura). Tiempos de ESCENA (s). */
const useT = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const golpe = (t: number, a: number) => (t >= a ? Math.max(0, 1 - (t - a) / 0.35) : 0);
const lienzo = (children: React.ReactNode) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const T: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 40, c = C.tinta, a = 'middle', o = 1, children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={F.titular} fontSize={s} fill={c} opacity={o}>{children}</text>
);

/** Gancho sobre la foto: pregunta desde el fotograma 0 y después "164 NO BASTAN". */
export const Gancho136: React.FC<{cambio: number; y?: number}> = ({cambio, y = 820}) => {
  const t = useT();
  if (cambio > 0 && t < cambio) {
    const k = 1 + 0.02 * golpe(t, 0) + 0.02 * golpe(t, 1.3) + 0.008 * Math.sin(t * 5);
    return lienzo(
      <g transform={`translate(510 ${y + 150}) scale(${k}) translate(-510 ${-(y + 150)})`}>
        <T x={510} y={y + 100} s={104} c={C.crema}>SI GOBIERNA,</T>
        <text x={510} y={y + 230} textAnchor="middle" fontFamily={F.titular} fontSize={106} fill={C.mostaza} textLength={860} lengthAdjust="spacingAndGlyphs">¿QUIÉN PODRÍA</text>
        <T x={510} y={y + 360} s={106} c={C.mostaza}>ECHARLE?</T>
      </g>,
    );
  }
  const u = t - cambio;
  const k = 1 + 0.35 * golpe(u, 0) + 0.15 * golpe(u, 1.6) + 0.025 * Math.sin(t * 6);
  return lienzo(
    <g>
      <g transform={`translate(510 ${y + 110}) scale(${k})`}><T x={0} y={95} s={270} c={C.mostaza}>164</T></g>
      <T x={510} y={y + 360} s={130} c={C.crema}>NO BASTAN</T>
      <rect x={200} y={y + 390} width={620 * eo(u, 0.4, 2.2)} height={18} rx={9} fill={C.mostaza} />
    </g>,
  );
};

/** Foto a pantalla completa con zoom, paneo y velo. */
export const Foto136: React.FC<{src?: string; z0?: number; z1?: number; dur?: number; velo?: number; origen?: string; oscuro?: number}> = ({src = 'imagenes/F1.jpg', z0 = 1, z1 = 1.14, dur = 4, velo, origen = '50% 14%', oscuro = 0}) => {
  const t = useT();
  const z = interpolate(t, [0, dur], [z0, z1], {extrapolateRight: 'clamp'});
  return (
    <>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', objectPosition: '49% 50%', transform: `scale(${z})`, transformOrigin: origen}} />
      {oscuro ? <div style={{position: 'absolute', inset: 0, background: `rgba(20,33,61,${oscuro})`}} /> : null}
      {velo ? <div style={{position: 'absolute', left: 0, right: 0, top: velo, bottom: 0, background: 'linear-gradient(rgba(20,33,61,0), rgba(20,33,61,0.82) 20%, rgba(20,33,61,0.95))'}} /> : null}
    </>
  );
};

/** Panel crema que sube (fondo de gráficos sobre foto). */
export const Panel136: React.FC<{en?: number; y?: number; h?: number}> = ({en = 0, y = 570, h = 590}) => {
  const t = useT();
  const k = eo(t, en, en + 0.4);
  return <div style={{position: 'absolute', left: 34, width: 926, top: y + (1 - k) * 260, height: h, borderRadius: 36, background: C.crema, opacity: k}} />;
};

const CX = 510;
const PUNTOS = (() => {
  const filas = 10;
  const radios = Array.from({length: filas}, (_, i) => 190 + i * (220 / (filas - 1)));
  const suma = radios.reduce((a, b) => a + b, 0);
  const n = radios.map((r) => Math.round((350 * r) / suma));
  n[filas - 1] += 350 - n.reduce((a, b) => a + b, 0);
  const p: {dx: number; dy: number; a: number}[] = [];
  radios.forEach((r, i) => {
    for (let j = 0; j < n[i]; j++) {
      const a = Math.PI - (j / (n[i] - 1)) * Math.PI;
      p.push({dx: r * Math.cos(a), dy: -r * Math.sin(a), a});
    }
  });
  return p.sort((q, w) => w.a - q.a);
})();

type Modo = 'meta' | 'firmas' | 'si66' | 'si180' | 'bloques' | 'demas' | 'abst' | 'vox';
/** Hemiciclo de 350 puntos con la línea de 176. */
export const Hemi136: React.FC<{modo: Modo; cy?: number; en?: number; linea?: number; sin?: number; quieto?: boolean}> = ({modo, cy = 1090, en = 0, linea = 0, sin, quieto}) => {
  const t = useT();
  const a176 = (PUNTOS[175].a + PUNTOS[176].a) / 2;
  const m = eo(t, linea, linea + 0.5);
  const pulso = 1 + 0.18 * Math.max(0, Math.sin(t * 5));
  const z = quieto ? 1 : 1 + 0.012 * Math.sin(t * 2.3);
  const apaga = sin === undefined ? 0 : eo(t, en, en + 1.4);
  const punto = (p: {dx: number; dy: number}, i: number) => {
    const base = {key: i, cx: CX + p.dx, cy: cy + p.dy, r: 9.5};
    const pie = <circle {...base} fill={C.piedra} />;
    if (modo === 'meta') return <circle {...base} fill={C.piedra} opacity={t > en + i * 0.004 ? 1 : 0.15} />;
    if (modo === 'firmas') return i < 35 && t > en + i * 0.03 ? <circle {...base} fill={C.turquesa} r={10.5} /> : pie;
    if (modo === 'si66') return i < 66 && t > en + i * 0.022 ? <circle {...base} fill={C.mostaza} /> : pie;
    if (modo === 'si180') return i < 180 && t > en + i * 0.011 ? <circle {...base} fill={C.mostaza} /> : pie;
    if (modo === 'bloques') {
      // misma geografía que 'demas' y 'abst': resto (164) a la izquierda; UPN, PP y Vox a la derecha
      const col = i < 164 ? C.piedra : i < 166 ? C.tinta : i < 298 ? C.mostaza : C.turquesa;
      const on = i < 164 || t > en + (349 - i) * 0.011;
      return <circle {...base} fill={on ? col : C.piedra} />;
    }
    if (modo === 'demas') {
      if (i < 164) return t > en + i * 0.009 ? <circle {...base} fill={C.piedra} stroke={C.tinta} strokeWidth={3} /> : <circle {...base} fill={C.piedra} opacity={0.25} />;
      if (i < 176) return <circle {...base} fill={C.crema} stroke={C.tinta} strokeWidth={4} opacity={Math.floor(t / 0.35) % 2 ? 1 : 0.2} />;
      return <circle {...base} fill={C.piedra} opacity={0.25} />;
    }
    if (modo === 'abst') {
      // 164 resto + 2 UPN a la izquierda; 10 huecos; PP (132) y Vox (52) a la derecha, sin voto a favor
      if (i < 164) return <circle {...base} fill={C.piedra} stroke={C.tinta} strokeWidth={3} />;
      if (i < 166) return <circle {...base} fill={C.tinta} />;
      if (i < 176) return <circle {...base} fill={C.crema} stroke={C.tinta} strokeWidth={4} opacity={Math.floor(t / 0.4) % 2 ? 1 : 0.25} />;
      const col = i < 298 ? C.mostaza : C.turquesa;
      const off = apaga > (i - 166) / 184;
      return <circle {...base} r={off ? 8 : 9.5} fill={off ? C.crema : col} stroke={off ? col : 'none'} strokeWidth={4} />;
    }
    // vox: 52 puntos quietos
    return i >= 298 ? <circle {...base} fill={C.turquesa} r={10.5} /> : <circle {...base} fill={C.piedra} opacity={0.4} />;
  };
  const marca = modo !== 'vox' && modo !== 'firmas';
  return lienzo(
    <g transform={`translate(${CX} ${cy}) scale(${z}) translate(${-CX} ${-cy})`}>
      {PUNTOS.map(punto)}
      {marca && m > 0 ? (
        <g>
          <line x1={CX + 172 * Math.cos(a176)} y1={cy - 172 * Math.sin(a176)} x2={CX + (172 + 262 * m) * Math.cos(a176)} y2={cy - (172 + 262 * m) * Math.sin(a176)} stroke={C.teja} strokeWidth={9 * pulso} strokeDasharray="20 10" />
          <g transform={`translate(${CX} ${cy - 85}) scale(${m * (1 + 0.04 * Math.sin(t * 5))})`}>
            <rect x={-120} y={-62} width={240} height={112} rx={16} fill={C.tinta} />
            <T x={0} y={32} s={88} c={C.crema}>176</T>
          </g>
        </g>
      ) : null}
    </g>,
  );
};

const Busto: React.FC<{x: number; y: number; c: string; k?: number; o?: number}> = ({x, y, c, k = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
    <circle cx={0} cy={-70} r={48} fill={c} />
    <path d="M-85 60 Q-85 -15 0 -15 Q85 -15 85 60 Z" fill={c} />
  </g>
);

/** Ficha del sustituto: silueta con línea de nombre. */
export const Ficha136: React.FC<{en: number; y?: number}> = ({en, y = 800}) => {
  const t = useT();
  if (t < en) return null;
  const k = eo(t, en, en + 0.35);
  return lienzo(
    <g transform={`translate(${510 + (1 - k) * -250} ${y + 6 * Math.sin(t * 4)}) rotate(-3)`} opacity={k}>
      <rect x={-170} y={-165} width={340} height={335} rx={26} fill="#FFFFFF" stroke={C.tinta} strokeWidth={9} />
      <Busto x={0} y={5} c={C.turquesa} />
      <rect x={-125} y={90} width={250 * eo(t, en + 0.35, en + 1.2)} height={16} rx={8} fill={C.tinta} />
      <T x={0} y={150} s={40}>NOMBRE</T>
    </g>,
  );
};

const SillaDib: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} fill={C.tinta}>
    <rect x={-105} y={-150} width={210} height={190} rx={40} />
    <rect x={-140} y={30} width={280} height={55} rx={20} fill={C.teja} />
    <rect x={-120} y={80} width={28} height={110} />
    <rect x={92} y={80} width={28} height={110} />
  </g>
);

/** Silla: sale una silueta y entra otra. `sale` inicia el relevo. */
export const Relevo136: React.FC<{sale: number; y?: number; k?: number}> = ({sale, y = 850, k = 1}) => {
  const t = useT();
  const a = eo(t, sale, sale + 0.7);
  const b = eo(t, sale + 0.6, sale + 1.3);
  return lienzo(
    <g transform={`translate(510 ${y}) scale(${k}) translate(-510 ${-y})`}>
      <SillaDib x={510} y={y} />
      <Busto x={510 - 300 * a} y={y + 20 + (a > 0 ? 0 : 5 * Math.sin(t * 4))} c={C.piedra} k={1.15} o={1 - 0.65 * a} />
      <Busto x={790 - 280 * b} y={y + 20 + 5 * Math.sin(t * 4)} c={C.mostaza} k={1.15} o={b > 0 ? 1 : 0} />
    </g>,
  );
};

/** Contador de días 1→5 (hoja de calendario). */
export const Dias136: React.FC<{dur?: number; y?: number}> = ({dur = 1.8, y = 870}) => {
  const t = useT();
  const d = Math.min(5, 1 + Math.floor((t / dur) * 5));
  return lienzo(
    <g transform={`translate(510 ${y}) scale(${1 + 0.03 * Math.sin(t * 6)})`}>
      <rect x={-210} y={-230} width={420} height={440} rx={34} fill="#FFFFFF" stroke={C.tinta} strokeWidth={10} />
      <rect x={-210} y={-230} width={420} height={90} rx={30} fill={C.teja} />
      <T x={0} y={-165} s={56} c={C.crema}>DÍA</T>
      <T x={0} y={110} s={260}>{d}</T>
      {[1, 2, 3, 4, 5].map((n) => <circle key={n} cx={-140 + (n - 1) * 70} cy={165} r={20} fill={n <= d ? C.mostaza : C.piedra} />)}
    </g>,
  );
};

/** Año grande sobre el gráfico. */
export const Anio136: React.FC<{texto: string; y?: number}> = ({texto, y = 555}) => {
  const t = useT();
  const k = 1 + 0.3 * golpe(t, 0);
  return lienzo(
    <g transform={`translate(510 ${y}) scale(${k})`}>
      <rect x={-130} y={-55} width={260} height={100} rx={20} fill={C.tinta} />
      <T x={0} y={24} s={72} c={C.crema}>{texto}</T>
    </g>,
  );
};

/** Sello que entra con golpe (x = centro). */
export const Sello136: React.FC<{texto: string; en: number; y?: number; c?: string}> = ({texto, en, y = 640, c = C.teja}) => {
  const t = useT();
  if (t < en) return null;
  const k = 1 + 0.3 * (1 - eo(t, en, en + 0.25)) + 0.02 * Math.sin(t * 5);
  const w = 80 + texto.length * 56;
  return lienzo(
    <g transform={`translate(510 ${y}) rotate(-5) scale(${k})`}>
      <rect x={-w / 2} y={-55} width={w} height={110} rx={16} fill={C.crema} stroke={c} strokeWidth={10} />
      <T x={0} y={26} s={72} c={c}>{texto}</T>
    </g>,
  );
};

/** Cifra en caja bajo el centro del hemiciclo. */
export const Cifra136: React.FC<{texto: string; sub?: string; en: number; y?: number}> = ({texto, sub, en, y = 1110}) => {
  const t = useT();
  if (t < en) return null;
  const k = 1 + 0.3 * (1 - eo(t, en, en + 0.25)) + 0.025 * Math.sin(t * 5);
  return lienzo(
    <g transform={`translate(510 ${y}) scale(${k})`}>
      <rect x={-250} y={-52} width={500} height={104} rx={18} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
      <T x={0} y={sub ? 24 : 26} s={72}>{texto}</T>
    </g>,
  );
};

/** Dos etiquetas iguales: el 52 no cambia. */
export const Etiquetas136: React.FC<{en: number}> = ({en}) => {
  const t = useT();
  const k = eo(t, en, en + 0.4);
  const p = 1 + 0.035 * Math.sin(t * 5);
  return lienzo(
    <g opacity={k}>
      {['con ministros', 'sin ministros'].map((n, i) => (
        <g key={n} transform={`translate(${[290, 730][i]} 600) scale(${p})`}>
          <rect x={-205} y={-52} width={410} height={104} rx={20} fill="#FFFFFF" stroke={C.tinta} strokeWidth={7} />
          <T x={0} y={17} s={48}>{n}</T>
        </g>
      ))}
    </g>,
  );
};
export const Cincuenta136: React.FC<{y?: number}> = ({y = 1060}) =>
  lienzo(
    <g>
      <rect x={410} y={y - 80} width={200} height={140} rx={22} fill={C.tinta} />
      <T x={510} y={y + 24} s={100} c={C.crema}>52</T>
    </g>,
  );

/** Marcador (guardar), 35 firmas y candado al lado. */
export const Firmas136: React.FC<{candado: number}> = ({candado}) => {
  const t = useT();
  const k = eo(t, candado, candado + 0.35);
  return lienzo(
    <g>
      <g transform={`translate(180 ${760 + 12 * Math.sin(t * 5)})`}>
        <path d="M-70 -120 H70 V120 L0 60 L-70 120 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={10} strokeLinejoin="round" />
      </g>
      <g transform="translate(470 760)">
        <rect x={-150} y={-170} width={300} height={360} rx={20} fill="#FFFFFF" stroke={C.tinta} strokeWidth={8} />
        {Array.from({length: 35}, (_, i) => <path key={i} d={`M${-125 + (i % 5) * 52} ${-130 + Math.floor(i / 5) * 46} q10 -18 18 0 t18 -4`} fill="none" stroke={C.tinta} strokeWidth={5} opacity={t > i * 0.025 ? 1 : 0} />)}
      </g>
      <g transform={`translate(790 ${780 + (1 - k) * -160}) scale(${1 + 0.05 * Math.sin(t * 5)})`} opacity={k}>
        <path d="M-55 -20 V-70 A55 55 0 0 1 55 -70 V-20" fill="none" stroke={C.tinta} strokeWidth={22} />
        <rect x={-95} y={-25} width={190} height={150} rx={24} fill={C.teja} />
        <circle cy={40} r={20} fill={C.crema} /><rect x={-9} y={45} width={18} height={40} fill={C.crema} />
      </g>
    </g>,
  );
};

/** Calendario de 12 meses con los dos periodos de sesiones. */
export const Meses136: React.FC = () => {
  const t = useT();
  const meses = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  return lienzo(
    <g transform={`translate(0 ${4 * Math.sin(t * 4)})`}>
      {meses.map((m, i) => {
        const p = i >= 1 && i <= 5 ? 1 : i >= 8 ? 2 : 0;
        const on = p && t > (p === 2 ? 0.2 + (i - 8) * 0.12 : 0.9 + (i - 1) * 0.12);
        const x = 90 + (i % 4) * 215, y = 600 + Math.floor(i / 4) * 170;
        return (
          <g key={m}>
            <rect x={x} y={y} width={195} height={145} rx={22} fill={on ? (p === 2 ? C.mostaza : C.turquesa) : '#FFFFFF'} stroke={C.tinta} strokeWidth={7} />
            <T x={x + 97} y={y + 96} s={64} c={on && p === 1 ? C.crema : C.tinta}>{m}</T>
          </g>
        );
      })}
    </g>,
  );
};

/** Botones SÍ / NO que laten alternando. */
export const Botones136: React.FC<{y?: number}> = ({y = 1100}) => {
  const t = useT();
  const sel = Math.floor(t / 0.8) % 2;
  return lienzo(
    <g>
      {['SÍ', 'NO'].map((n, i) => (
        <g key={n} transform={`translate(${[290, 730][i]} ${y}) scale(${sel === i ? 1.08 : 0.94})`}>
          <rect x={-175} y={-60} width={350} height={120} rx={60} fill={sel === i ? C.mostaza : '#FFFFFF'} stroke={C.tinta} strokeWidth={8} />
          <T x={0} y={28} s={78}>{n}</T>
        </g>
      ))}
    </g>,
  );
};
export const Silla136: React.FC<{y?: number}> = ({y = 770}) => {
  const t = useT();
  return lienzo(<g transform={`translate(510 ${y}) rotate(${3 * Math.sin(t * 3)}) scale(${1 + 0.04 * Math.sin(t * 2)}) translate(-510 ${-y})`}><SillaDib x={510} y={y} /></g>);
};

export const REGISTRO_136 = {gancho136: Gancho136, foto136: Foto136, panel136: Panel136, hemi136: Hemi136, ficha136: Ficha136, relevo136: Relevo136, dias136: Dias136, anio136: Anio136, sello136: Sello136, cifra136: Cifra136, etiquetas136: Etiquetas136, cincuenta136: Cincuenta136, firmas136: Firmas136, meses136: Meses136, botones136: Botones136, silla136: Silla136};
