import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';

/** Pieza 134 (investidura 12-13 de enero). Tiempos de ESCENA (s). Contenido hasta y≈1150. */
const useT = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const T: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 40, c = C.tinta, a = 'middle', o = 1, children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={F.titular} fontSize={s} fill={c} opacity={o}>{children}</text>
);

/** Foto a pantalla completa con zoom y velo inferior. */
export const Foto134: React.FC<{src: string; z0?: number; z1?: number; dur?: number; origen?: string; velo?: number}> = ({src, z0 = 1, z1 = 1.14, dur = 4, origen = '50% 20%', velo = 640}) => {
  const t = useT();
  const z = interpolate(t, [0, dur], [z0, z1], {extrapolateRight: 'clamp'});
  return (
    <>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: origen}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: velo, bottom: 0, background: 'linear-gradient(rgba(20,33,61,0), rgba(20,33,61,0.82) 20%, rgba(20,33,61,0.95))'}} />
    </>
  );
};

/** Gancho: "186" que golpea y el resto de la frase. Visible desde el fotograma 0. */
export const Gancho134: React.FC<{y?: number}> = ({y = 800}) => {
  const t = useT();
  const golpe = (a: number) => (t >= a ? Math.max(0, 1 - (t - a) / 0.35) : 0);
  const k = 1 + 0.2 * golpe(0) + 0.3 * golpe(1.1) + 0.3 * golpe(2.2) + 0.035 * Math.sin(t * 6);
  const q = 1 + 0.07 * golpe(3.1) + 0.07 * golpe(4.3);
  return lienzo(
    <g>
      <g transform={`translate(510 ${y + 10}) scale(${k})`}><T x={0} y={80} s={230} c={C.mostaza}>186</T></g>
      <T x={510} y={y + 210} s={112} c={C.crema}>APOYOS.</T>
      <rect x={225} y={y + 455} width={570 * eo(t, 3.1, 3.9)} height={18} rx={9} fill={C.mostaza} />
      <g transform={`translate(510 ${y + 370}) scale(${q}) translate(-510 ${-(y + 370)})`}>
        <T x={510} y={y + 320} s={110} c={t > 3.1 ? C.mostaza : C.crema}>¿Y GANAR</T>
        <T x={510} y={y + 430} s={110} c={t > 3.1 ? C.mostaza : C.crema}>NO BASTA?</T>
      </g>
    </g>,
  );
};

/** Ficha con borde (sello) que entra con golpe. */
export const Ficha134: React.FC<{texto: string; x?: number; y: number; en?: number; ancho?: number; giro?: number; s?: number}> = ({texto, x = 510, y, en = 0, ancho = 520, giro = -4, s = 64}) => {
  const t = useT();
  if (t < en) return null;
  const k = 1 + 0.25 * (1 - eo(t, en, en + 0.25)) + 0.02 * Math.sin(t * 5);
  return lienzo(
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${k})`}>
      <rect x={-ancho / 2} y={-58} width={ancho} height={116} rx={16} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
      <T x={0} y={s * 0.36} s={s}>{texto}</T>
    </g>,
  );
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

/** Hemiciclo de 350. modo 'contorno': 186 en contorno parpadeando; 'vota': se encienden uno a uno desde `en`. */
export const Hemi134: React.FC<{modo: 'contorno' | 'vota'; cy?: number; en?: number; marca?: number; cifra?: boolean}> = ({modo, cy = 1060, en = 0, marca, cifra}) => {
  const t = useT();
  const a176 = (PUNTOS[175].a + PUNTOS[176].a) / 2;
  const m = marca === undefined ? 0 : eo(t, marca, marca + 0.4);
  const pulso = marca === undefined ? 1 : 1 + 0.12 * Math.max(0, Math.sin((t - marca) * 5));
  const z = 1 + 0.015 * Math.sin(t * 2.3);
  return lienzo(
    <g transform={`translate(${CX} ${cy}) scale(${z}) translate(${-CX} ${-cy})`}>
      {PUNTOS.map((p, i) => {
        const si = i < 186;
        const col = i < 134 ? C.mostaza : C.turquesa;
        if (modo === 'contorno') {
          const b = 0.55 + 0.45 * Math.abs(Math.sin(t * 3.2 - i * 0.015));
          return <circle key={i} cx={CX + p.dx} cy={cy + p.dy} r={si ? 8.5 : 9} fill={si ? C.crema : C.piedra} stroke={si ? col : 'none'} strokeWidth={5} opacity={si ? b : 0.6} />;
        }
        const on = si && t > en + i * 0.019;
        return <circle key={i} cx={CX + p.dx} cy={cy + p.dy} r={9.5} fill={on ? col : C.piedra} />;
      })}
      {m > 0 ? (
        <g>
          <line x1={CX + 170 * Math.cos(a176)} y1={cy - 170 * Math.sin(a176)} x2={CX + (170 + 265 * m) * Math.cos(a176)} y2={cy - (170 + 265 * m) * Math.sin(a176)} stroke={C.tinta} strokeWidth={9 * pulso} strokeDasharray="20 10" />
          <g transform={`translate(${CX} ${cy - 100}) scale(${m * pulso})`}>
            <rect x={-130} y={-70} width={260} height={112} rx={14} fill={C.tinta} />
            <T x={0} y={-22} s={48} c={C.crema}>176</T>
            <T x={0} y={28} s={38} c={C.crema}>MAYORÍA</T>
          </g>
        </g>
      ) : null}
      {cifra ? <g transform={`translate(${CX} ${cy - 30}) scale(${1 + 0.2 * (1 - eo(t, 0, 0.3))})`}><T x={0} y={15} s={150}>186</T></g> : null}
    </g>,
  );
};

/** Barra 0-350 con la línea 176 y los anunciados. */
export const Barra134: React.FC<{en: number; y?: number}> = ({en, y = 1090}) => {
  const t = useT();
  const X = 110, W = 800;
  const k = eo(t, en, en + 3.6);
  const x176 = X + (W * 176) / 350;
  return lienzo(
    <g>
      <rect x={X} y={y} width={W} height={46} rx={10} fill={C.piedra} />
      <rect x={X} y={y} width={(W * 186 * k) / 350} height={46} rx={10} fill={C.mostaza} />
      <line x1={x176} y1={y - 16} x2={x176} y2={y + 60} stroke={C.tinta} strokeWidth={8} />
      <T x={x176} y={y - 24} s={38}>176</T>
      <T x={510} y={y + 108} s={40}>SI SE CUMPLEN LOS ANUNCIOS</T>
    </g>,
  );
};

/** Calendario de enero de 2027 (1 = viernes) con el 12 y el 13 rodeados. */
export const Calendario134: React.FC<{marca: number}> = ({marca}) => {
  const t = useT();
  const X = 125, Y = 640, cw = 110, ch = 82;
  const ent = eo(t, 0, 0.35);
  return lienzo(
    <g transform={`translate(0 ${(1 - ent) * 60 + 4 * Math.sin(t * 3)})`}>
      <rect x={X - 20} y={Y - 140} width={cw * 7 + 40} height={ch * 5 + 165} rx={24} fill="#FFFFFF" stroke={C.tinta} strokeWidth={7} />
      <T x={510} y={Y - 72} s={52}>ENERO 2027</T>
      {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, i) => <T key={d} x={X + cw * i + cw / 2} y={Y - 15} s={34} c={C.teja}>{d}</T>)}
      {Array.from({length: 31}, (_, i) => {
        const c = (i + 4) % 7, f = Math.floor((i + 4) / 7);
        const x = X + cw * c + cw / 2, y = Y + ch * f + ch / 2;
        const dia = i + 1;
        const k = dia === 12 ? eo(t, marca, marca + 0.35) : dia === 13 ? eo(t, marca + 0.7, marca + 1.05) : 0;
        return (
          <g key={dia}>
            {k > 0 ? <circle cx={x} cy={y} r={46 * k * (1 + 0.08 * Math.sin(t * 6))} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} /> : null}
            <T x={x} y={y + 15} s={42}>{dia}</T>
          </g>
        );
      })}
    </g>,
  );
};

/** Franja del hemiciclo (foto) entre rótulo y gráficos. */
export const Franja134: React.FC<{dur?: number}> = ({dur = 7}) => {
  const t = useT();
  const z = interpolate(t, [0, dur], [1.05, 1.2], {extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 0, top: 440, width: 1080, height: 420, overflow: 'hidden'}}>
      <Img src={staticFile('imagenes/F2.jpg')} style={{width: 1080, height: 420, objectFit: 'cover', objectPosition: '50% 53%', transform: `scale(${z})`, transformOrigin: '50% 0%'}} />
    </div>
  );
};

/** Reloj sin tope y después cronómetro de 30:00 con bocadillos alternos. */
export const Reloj134: React.FC<{cambio: number}> = ({cambio}) => {
  const t = useT();
  if (t < cambio) {
    return lienzo(
      <g transform="translate(510 1010)">
        <circle r={125} fill="#FFFFFF" stroke={C.tinta} strokeWidth={12} />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={-4} y={-112} width={8} height={22} fill={C.tinta} transform={`rotate(${i * 30})`} />)}
        <line y2={-92} stroke={C.teja} strokeWidth={13} strokeLinecap="round" transform={`rotate(${t * 260})`} />
        <line y2={-60} stroke={C.tinta} strokeWidth={15} strokeLinecap="round" transform={`rotate(${t * 40})`} />
        <circle r={16} fill={C.tinta} />
      </g>,
    );
  }
  const u = t - cambio;
  const turno = Math.floor(u / 0.8) % 2;
  const boca = (x: number, on: boolean, col: string, izq: boolean) => (
    <g transform={`translate(${x} 990) scale(${on ? 1.12 : 0.88})`} opacity={on ? 1 : 0.45}>
      <rect x={-100} y={-70} width={200} height={130} rx={34} fill={col} />
      <path d={izq ? 'M-60 55 L-75 108 L-15 55 Z' : 'M60 55 L75 108 L15 55 Z'} fill={col} />
      {[-45, 0, 45].map((d, i) => <circle key={d} cx={d} cy={-5 + 9 * Math.sin(u * 9 + i)} r={14} fill={C.crema} />)}
    </g>
  );
  return lienzo(
    <g>
      {boca(195, turno === 0, C.tinta, true)}
      {boca(825, turno === 1, C.turquesa, false)}
      <rect x={345} y={925} width={330} height={135} rx={24} fill={C.mostaza} stroke={C.tinta} strokeWidth={9} />
      <T x={510} y={1025} s={96}>30:00</T>
    </g>,
  );
};

/** Plan B: segunda votación a las 48 h con balanza de síes y noes; el SÍ pesa más desde `pesa`. */
export const PlanB134: React.FC<{pesa: number}> = ({pesa}) => {
  const t = useT();
  const ent = eo(t, 0, 0.4);
  const k = eo(t, pesa, pesa + 0.8);
  const ang = -11 * k + 2.5 * Math.sin(t * 4) * (1 - k);
  const rad = (ang * Math.PI) / 180;
  const plato = (lado: -1 | 1, n: string, col: string) => {
    const x = 510 + lado * 260 * Math.cos(rad), y = 890 + lado * 260 * Math.sin(rad);
    return (
      <g>
        <line x1={x} y1={y} x2={x} y2={y + 100} stroke={C.tinta} strokeWidth={7} />
        <rect x={x - 100} y={y + 100} width={200} height={92} rx={18} fill={col} />
        <T x={x} y={y + 166} s={60} c={C.crema}>{n}</T>
      </g>
    );
  };
  return lienzo(
    <g opacity={ent}>
      <g transform={`translate(510 ${650 + 5 * Math.sin(t * 3)})`}>
        <rect x={-95} y={-10} width={190} height={130} rx={14} fill="#FFFFFF" stroke={C.tinta} strokeWidth={8} />
        <rect x={-50} y={-10} width={100} height={14} fill={C.tinta} />
        <T x={0} y={85} s={58}>48 h</T>
      </g>
      <g opacity={0.85}>
        <path d="M510 890 L450 1150 H570 Z" fill={C.piedra} />
        <line x1={510 - 260 * Math.cos(rad)} y1={890 - 260 * Math.sin(rad)} x2={510 + 260 * Math.cos(rad)} y2={890 + 260 * Math.sin(rad)} stroke={C.tinta} strokeWidth={14} strokeLinecap="round" />
        {plato(-1, 'SÍ', C.tinta)}
        {plato(1, 'NO', C.tinta)}
      </g>
      <g transform="translate(800 640) rotate(6)">
        <rect x={-105} y={-45} width={210} height={90} rx={14} fill="none" stroke={C.tinta} strokeWidth={6} strokeDasharray="16 9" />
        <T x={0} y={17} s={48}>PLAN B</T>
      </g>
    </g>,
  );
};

/** Lista con check y cruz que entran por turnos (sobre foto). */
export const Lista134: React.FC<{si: number; no: number}> = ({si, no}) => {
  const t = useT();
  const fila = (y: number, en: number, texto: string, ok: boolean) => {
    if (t < en) return null;
    const k = eo(t, en, en + 0.35);
    return (
      <g transform={`translate(${-80 * (1 - k)} 0)`} opacity={k}>
        <rect x={80} y={y} width={840} height={112} rx={20} fill={C.crema} />
        <circle cx={150} cy={y + 56} r={40 * (1 + 0.08 * Math.sin(t * 5))} fill={ok ? C.turquesa : C.teja} />
        <path d={ok ? `M130 ${y + 56} L145 ${y + 72} L172 ${y + 40}` : `M132 ${y + 38} L168 ${y + 74} M168 ${y + 38} L132 ${y + 74}`} fill="none" stroke={C.crema} strokeWidth={11} strokeLinecap="round" />
        <T x={220} y={y + 79} s={64} a="start">{texto}</T>
      </g>
    );
  };
  return lienzo(
    <g>
      {fila(870, si, 'Día a día: sí', true)}
      {fila(995, no, 'Presupuestos: no', false)}
    </g>,
  );
};

/** Camino del relevo: Votación → BOE → Promesa → Ministros. */
export const Camino134: React.FC<{paso?: number}> = ({paso = 0.7}) => {
  const t = useT();
  const pasos = ['Votación', 'Nombramiento en el BOE', 'Promesa', 'Ministros'];
  const punto = interpolate(t, [0.3, 0.3 + paso * 3], [0, 3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return lienzo(
    <g>
      <line x1={170} y1={610} x2={170} y2={1060} stroke={C.piedra} strokeWidth={14} />
      <line x1={170} y1={610} x2={170} y2={610 + punto * 150} stroke={C.tinta} strokeWidth={14} />
      {pasos.map((p, i) => {
        const on = punto >= i - 0.02;
        return (
          <g key={p}>
            <circle cx={170} cy={610 + i * 150} r={on ? 36 + 4 * Math.sin(t * 5 - i) : 28} fill={on ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={8} />
            <T x={240} y={632 + i * 150} s={p.length > 12 ? 50 : 64} a="start" o={on ? 1 : 0.35}>{p}</T>
          </g>
        );
      })}
    </g>,
  );
};

/** Noviembre de 2023: del voto (16) a los ministros (21), día a día desde `avanza`. */
export const Hueco134: React.FC<{avanza: number; llega: number}> = ({avanza, llega}) => {
  const t = useT();
  const d = t < avanza ? 16 : Math.min(21, 17 + Math.floor(((t - avanza) / Math.max(0.1, llega - avanza)) * 4));
  const ent = eo(t, 0, 0.45);
  return lienzo(
    <g transform={`translate(510 850) scale(${0.6 + 0.4 * ent}) translate(-510 -850)`} opacity={ent}>
      <T x={510} y={610} s={52}>NOVIEMBRE 2023</T>
      <g transform={`translate(510 770) scale(${1 + 0.03 * Math.sin(t * 5)})`}>
        <rect x={-140} y={-120} width={280} height={250} rx={24} fill="#FFFFFF" stroke={C.tinta} strokeWidth={9} />
        <rect x={-140} y={-120} width={280} height={52} rx={20} fill={C.teja} />
        <T x={0} y={92} s={160}>{d}</T>
      </g>
      {[16, 17, 18, 19, 20, 21].map((n, i) => (
        <g key={n}>
          <rect x={87 + i * 143} y={960} width={130} height={100} rx={16} fill={n <= d ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={6} />
          <T x={152 + i * 143} y={1027} s={52}>{n}</T>
        </g>
      ))}
      <T x={152} y={1120} s={38}>VOTO</T>
      <T x={842} y={1120} s={38} o={d === 21 ? 1 : 0.25}>MINISTROS</T>
    </g>,
  );
};

/** Dos botones que laten alternando. */
export const Botones134: React.FC<{y?: number}> = ({y = 1110}) => {
  const t = useT();
  const sel = Math.floor(t / 0.8) % 2;
  return lienzo(
    <g>
      {['ESCUCHO', 'DECIDIDO'].map((n, i) => (
        <g key={n} transform={`translate(${[290, 730][i]} ${y}) scale(${sel === i ? 1.06 : 0.95})`}>
          <rect x={-190} y={-55} width={380} height={110} rx={55} fill={sel === i ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={7} />
          <T x={0} y={20} s={54}>{n}</T>
        </g>
      ))}
    </g>,
  );
};

export const REGISTRO_134 = {foto134: Foto134, gancho134: Gancho134, ficha134: Ficha134, hemi134: Hemi134, barra134: Barra134, calendario134: Calendario134, franja134: Franja134, reloj134: Reloj134, planB134: PlanB134, lista134: Lista134, camino134: Camino134, hueco134: Hueco134, botones134: Botones134};
