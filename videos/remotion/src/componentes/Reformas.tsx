import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * 090 (reformas de la Constitución). Tiempos en segundos desde el inicio de la ESCENA.
 * cuatroRef: el "4" del gancho, con golpe de zoom desde el fotograma 0.
 * lineaRef: línea 1978-2026 con 4 marcas (1992, 2011, 2024, 2026); `on` = tiempos de encendido (null = apagada, negativo = ya encendida).
 * iconoRef: balanza | acc | isla | papeleta | candidato.
 * rejillaRef: 350 puntos (25x14); llena `llena` (210) desde `llenaEn`, destaca `dest` (35) desde `destEn`.
 * candadoRef: candado con texto, con llaves opcionales.
 * urnaRef: urna con papeleta que cae. fichasRef: dos fichas neutras POCAS / MUCHAS.
 */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {fr, t: fr / fps};
};
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const T = C.tinta;

export const CuatroRef: React.FC<{y?: number; en?: number; hasta?: number; tam?: number}> = ({y = 270, en = 0, hasta, tam = 340}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const z = interpolate(t, [en, en + 0.5], [1.8, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.2))});
  const by = y + tam * 0.74;
  return lienzo(
    <g transform={`translate(0 ${Math.sin(t * 2.2) * 5}) translate(150 ${by}) scale(${z}) translate(-150 ${-by})`}>
      <text x={64} y={by} fontFamily={F.titular} fontSize={tam} fill={C.mostaza} stroke={T} strokeWidth={6} paintOrder="stroke">4</text>
    </g>,
    s,
  );
};

const X0 = 90, X1 = 900;
const px = (yr: number) => X0 + ((yr - 1978) / 48) * (X1 - X0);
const MARCAS: [number, number, number][] = [[1992, -52, 0], [2011, -52, 0], [2024, 66, 0], [2026, -52, 0]];

export const LineaRef: React.FC<{
  y?: number; en?: number; hasta?: number; dibuja?: number; vacias?: number; on?: (number | null)[]; foco?: number; focoEn?: number; sinAnios?: boolean;
}> = ({y = 1000, en = 0, hasta, dibuja = 1.2, vacias = 0.4, on = [null, null, null, null], foco = -1, focoEn = 0, sinAnios = false}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + dibuja);
  const xf = X0 + (X1 - X0) * k;
  return lienzo(
    <g transform={`translate(0 ${Math.sin(t * 2.4) * 4})`}>
      <line x1={X0} y1={y} x2={xf} y2={y} stroke={T} strokeWidth={10} strokeLinecap="round" />
      <circle cx={X0} cy={y} r={11} fill={T} />
      {!sinAnios ? <text x={X0} y={y + 66} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={40} fill={C.piedra}>1978</text> : null}
      {MARCAS.map(([yr, dy], i) => {
        const x = px(yr);
        const vis = t >= vacias && k >= (x - X0) / (X1 - X0);
        const enc = on[i] !== null && on[i] !== undefined && t >= (on[i] as number);
        const f = foco === i && t >= focoEn ? 1 + 0.5 * ease(t, focoEn, focoEn + 0.4) : 1;
        const r = (enc ? 24 : 18) * f * (enc ? 1 + 0.06 * Math.sin(t * 6 + i) : 1);
        const ly = i === 2 ? y + 66 : y - 40 - (f > 1 ? 14 : 0);
        return vis ? (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={enc ? C.mostaza : C.crema} stroke={T} strokeWidth={enc ? 7 : 5} />
            {!sinAnios && enc ? <text x={x} y={ly} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={44} fill={T}>{yr}</text> : null}
          </g>
        ) : null;
      })}
    </g>,
    s,
  );
};

export const IconoRef: React.FC<{ico: string; x?: number; y?: number; en?: number; hasta?: number; esc?: number; luzEn?: number}> = ({ico, x = 540, y = 800, en = 0, hasta, esc = 1, luzEn = -1}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = interpolate(t, [en, en + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.5))});
  const luz = luzEn >= 0 && t >= luzEn;
  let g: React.ReactNode = null;
  const st = {stroke: T, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  if (ico === 'balanza') {
    const inc = 8 * Math.sin(t * 2.2);
    g = (
      <g {...st} fill="none">
        <line x1={0} y1={-110} x2={0} y2={110} />
        <line x1={-70} y1={110} x2={70} y2={110} />
        <g transform={`rotate(${inc} 0 -90)`}>
          <line x1={-110} y1={-90} x2={110} y2={-90} />
          <path d="M-150 -10 L-110 -90 L-70 -10 Z" fill={C.mostaza} />
          <path d="M70 -10 L110 -90 L150 -10 Z" fill={C.mostaza} />
          <path d="M-150 -10 Q-110 30 -70 -10 Z" fill={C.crema} />
          <path d="M70 -10 Q110 30 150 -10 Z" fill={C.crema} />
        </g>
      </g>
    );
  } else if (ico === 'acc') {
    g = (
      <g {...st} fill="none">
        <circle cx={-20} cy={-100} r={26} fill={C.mostaza} />
        <path d="M-20 -66 L-20 10 L50 10 L90 80" />
        <path d="M-20 -30 L40 -30" />
        <circle cx={-10} cy={50} r={70} />
      </g>
    );
  } else if (ico === 'isla') {
    g = (
      <g {...st}>
        <ellipse cx={0} cy={60} rx={150} ry={42} fill={C.turquesa} />
        <ellipse cx={0} cy={40} rx={95} ry={30} fill={C.mostaza} />
        <path d="M-10 30 L-10 -60" fill="none" />
        <path d="M-10 -60 Q-70 -80 -90 -40 M-10 -60 Q50 -90 80 -40 M-10 -60 Q-20 -110 20 -100" fill="none" />
        <rect x={50} y={-20} width={56} height={48} rx={10} fill={C.crema} />
        <rect x={56} y={-6} width={44} height={14} rx={6} fill={T} stroke="none" />
      </g>
    );
  } else if (ico === 'papeleta') {
    g = (
      <g {...st}>
        <rect x={-90} y={20} width={180} height={110} rx={12} fill={C.crema} />
        <rect x={-70} y={-10} width={110} height={70} rx={4} fill={C.mostaza} transform={`rotate(${6 * Math.sin(t * 2)} 0 20)`} />
        <line x1={-45} y1={70} x2={45} y2={70} />
      </g>
    );
  } else if (ico === 'candidato') {
    g = (
      <g {...st}>
        <circle cx={0} cy={-70} r={34} fill={luz ? C.mostaza : C.crema} />
        <path d="M-70 110 Q-70 -10 0 -10 Q70 -10 70 110 Z" fill={luz ? C.mostaza : C.crema} />
        <rect x={34} y={-6} width={80} height={56} rx={8} fill={C.crema} transform="rotate(10 74 22)" />
        <path d="M40 4 L74 28 L108 4" fill="none" transform="rotate(10 74 22)" />
      </g>
    );
  }
  return lienzo(<g transform={`translate(${x} ${y}) scale(${esc * k})`} opacity={Math.min(k, 1)}>{g}</g>, s);
};

const NC = 25, NF = 14;
export const RejillaRef: React.FC<{
  x?: number; y?: number; paso?: number; en?: number; hasta?: number; llena?: number; llenaEn?: number; llenaDur?: number; dest?: number; destEn?: number;
}> = ({x = 150, y = 540, paso = 31, en = 0, hasta, llena = 0, llenaEn = 0.6, llenaDur = 1.6, dest = 0, destEn = 0.6}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const nLl = Math.floor(llena * ease(t, llenaEn, llenaEn + llenaDur));
  const pts: React.ReactNode[] = [];
  for (let i = 0; i < NC * NF; i++) {
    const c = i % NC, f = Math.floor(i / NC);
    const rell = i < nLl;
    const d = dest > 0 && i < dest && t >= destEn + (i / dest) * 0.5;
    const pul = d ? 1 + 0.18 * Math.sin(t * 7 + i * 0.3) : 1;
    pts.push(<circle key={i} cx={x + c * paso} cy={y + f * paso} r={(d ? 12 : 11) * pul} fill={d ? C.turquesa : rell ? C.mostaza : C.piedra} fillOpacity={d || rell ? 1 : 0.35} stroke={d || rell ? T : 'none'} strokeWidth={2.5} />);
  }
  return lienzo(<g opacity={k} transform={`translate(0 ${Math.sin(t * 2) * 3})`}>{pts}</g>, s);
};

export const CandadoRef: React.FC<{
  x?: number; y?: number; texto?: string; esc?: number; en?: number; hasta?: number; llaves?: [string, string]; llavesEn?: number;
}> = ({x = 300, y = 990, texto = '3/5', esc = 1, en = 0, hasta, llaves, llavesEn = 0.8}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = interpolate(t, [en, en + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.5))});
  const llave = (cx: number, etq: string, d: number) => {
    const g = ease(t, llavesEn + d, llavesEn + d + 0.7);
    const rot = -70 * (1 - g);
    return (
      <g key={etq} transform={`translate(${cx} 60)`}>
        <g transform={`rotate(${rot})`} stroke={T} strokeWidth={6} strokeLinecap="round" fill={C.mostaza}>
          <circle cx={-52} cy={0} r={22} />
          <line x1={-30} y1={0} x2={46} y2={0} />
          <line x1={30} y1={0} x2={30} y2={18} />
          <line x1={46} y1={0} x2={46} y2={18} />
        </g>
        <text x={0} y={82} textAnchor="middle" fontFamily={F.titular} fontSize={44} fill={T} opacity={ease(t, llavesEn + d + 0.7, llavesEn + d + 1.0)}>{etq}</text>
      </g>
    );
  };
  return lienzo(
    <g opacity={Math.min(k, 1)} transform={`translate(0 ${Math.sin(t * 2.4) * 4})`}>
      <g transform={`translate(${x} ${y}) scale(${esc * k})`}>
        <path d="M-55 0 L-55 -50 Q-55 -105 0 -105 Q55 -105 55 -50 L55 0" fill="none" stroke={T} strokeWidth={14} strokeLinecap="round" />
        <rect x={-100} y={-8} width={200} height={130} rx={20} fill={C.mostaza} stroke={T} strokeWidth={8} />
        <text x={0} y={80} textAnchor="middle" fontFamily={F.titular} fontSize={72} fill={T}>{texto}</text>
      </g>
      {llaves ? <g transform={`translate(${x + 170 * esc} ${y - 40})`}>{llave(110, llaves[0], 0)}{llave(390, llaves[1], 0.4)}</g> : null}
    </g>,
    s,
  );
};

export const UrnaRef: React.FC<{x?: number; y?: number; cae?: number; en?: number; hasta?: number; desdeY?: number}> = ({x = 740, y = 1060, cae = 1.2, en = 0, hasta, desdeY = 600}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const p = ease(t, cae, cae + 0.8);
  const py = desdeY + (y - 50 - desdeY) * p;
  const dentro = p >= 1;
  return lienzo(
    <g opacity={k}>
      <rect x={x - 100} y={y} width={200} height={130} rx={14} fill={C.turquesa} stroke={T} strokeWidth={8} />
      <rect x={x - 60} y={y + 20} width={120} height={14} rx={7} fill={T} />
      {!dentro ? <rect x={x - 45} y={py - 40} width={90} height={60} rx={5} fill={C.crema} stroke={T} strokeWidth={6} transform={`rotate(${10 * (1 - p)} ${x} ${py})`} /> : null}
      <rect x={x - 100} y={y} width={200} height={130} rx={14} fill="none" stroke={T} strokeWidth={8} opacity={dentro ? 1 : 0} />
    </g>,
    s,
  );
};

export const FichasRef: React.FC<{y?: number; en?: number; hasta?: number; textos?: [string, string]}> = ({y = 900, en = 0, hasta, textos = ['POCAS', 'MUCHAS']}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const f = (txt: string, x: number, d: number) => {
    const k = interpolate(t, [en + d, en + d + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.4))});
    return (
      <g key={txt} transform={`translate(${x} ${y + Math.sin(t * 2.3 + d * 5) * 5}) scale(${k || 0.001})`} opacity={Math.min(k, 1)}>
        <rect x={-190} y={-60} width={380} height={120} rx={28} fill={C.crema} stroke={T} strokeWidth={7} />
        <text x={0} y={22} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={T}>{txt}</text>
      </g>
    );
  };
  return lienzo(<g>{f(textos[0], 270, 0)}{f(textos[1], 690, 0.3)}</g>, s);
};

export const CitaRef: React.FC<{y?: number; en?: number; hasta?: number; subEn?: number}> = ({y = 560, en = 0, hasta, subEn = 1.2}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const u = ease(t, subEn, subEn + 0.6);
  return (
    <div style={{position: 'absolute', left: 60, width: 880, top: y, opacity: k * s, fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontSize: 46, lineHeight: '58px', color: T, transform: `translateY(${(1 - k) * 20}px)`}}>
      …derecho de sufragio activo{' '}
      <span style={{backgroundImage: `linear-gradient(${C.mostaza},${C.mostaza})`, backgroundSize: `${u * 100}% 100%`, backgroundRepeat: 'no-repeat', borderBottom: `6px solid ${T}`, padding: '0 6px', fontStyle: 'normal'}}>[y pasivo]</span>{' '}
      en las elecciones municipales
    </div>
  );
};

export const REGISTRO_REFORMAS: Record<string, React.FC<any>> = {
  cuatroRef: CuatroRef, lineaRef: LineaRef, iconoRef: IconoRef, rejillaRef: RejillaRef, candadoRef: CandadoRef, urnaRef: UrnaRef, fichasRef: FichasRef, citaRef: CitaRef,
};
