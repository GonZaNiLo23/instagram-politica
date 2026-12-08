import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 103 (ETA Reino Unido). Tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_103: lineaEta (línea de 2 años que se corta si caduca el pasaporte), familiaEta (4 figuras con 20 £ y suma 80 £, con etiqueta EJEMPLO),
 * tarjetaEta (tarjeta de texto con tick que entra desde la izquierda).
 */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps};
};
const ease = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const T = C.tinta;
const sw = {stroke: T, strokeWidth: 6, strokeLinejoin: 'round' as const};

export const LineaEta: React.FC<{y?: number; en?: number; hasta?: number; dur?: number; corte?: number}> = ({y = 800, en = 0, hasta, dur = 2.2, corte = 0.72}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + dur);
  const x0 = 110, x1 = 900;
  const xc = x0 + (x1 - x0) * corte;
  const xr = x0 + (x1 - x0) * Math.min(k, 1);
  const cortado = k > corte;
  const xe = cortado ? xc : xr;
  const sacude = cortado ? Math.sin((t - en) * 18) * 4 * Math.max(0, 1 - (k - corte) * 6) : 0;
  const vib = Math.sin(t * 3) * 5;
  return lienzo(
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={36} rx={18} fill={C.crema} {...sw} />
      <rect x={x0} y={y} width={Math.max(0, xe - x0)} height={36} rx={18} fill={C.turquesa} {...sw} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <line x1={x0 + ((x1 - x0) * i) / 2} y1={y + 36} x2={x0 + ((x1 - x0) * i) / 2} y2={y + 70} stroke={T} strokeWidth={6} />
          <text x={x0 + ((x1 - x0) * i) / 2} y={y + 130} fontFamily={F.titular} fontSize={64} fill={T} textAnchor="middle">{i === 0 ? '0' : i === 1 ? '1' : '2'}</text>
        </g>
      ))}
      <text x={x0 + (x1 - x0) / 2} y={y + 200} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={T} textAnchor="middle">años</text>
      <g transform={`translate(${xe} ${y - 90 + vib + sacude}) scale(0.5)`}>
        <rect x={-80} y={-110} width={160} height={220} rx={12} fill={T} {...sw} />
        <circle cx={0} cy={-20} r={36} fill="none" stroke={C.mostaza} strokeWidth={8} />
        <rect x={-46} y={50} width={92} height={12} rx={6} fill={C.mostaza} />
      </g>
      {cortado && (
        <g transform={`translate(${xc} ${y + 18}) scale(${ease(t, en + dur * corte, en + dur * corte + 0.3)})`}>
          <circle r={44} fill={C.teja} {...sw} />
          <path d="M-20 -20 L20 20 M20 -20 L-20 20" fill="none" stroke={C.crema} strokeWidth={12} strokeLinecap="round" />
        </g>
      )}
    </g>,
    s,
  );
};

const Fig: React.FC<{x: number; y: number; esc: number}> = ({x, y, esc}) => (
  <g transform={`translate(${x} ${y}) scale(${esc})`}>
    <circle cx={0} cy={-62} r={34} fill={C.crema} {...sw} />
    <path d="M-52 60 L-52 -6 Q-52 -22 -36 -22 L36 -22 Q52 -22 52 -6 L52 60 Z" fill={C.turquesa} {...sw} />
  </g>
);

export const FamiliaEta: React.FC<{y?: number; en?: number; hasta?: number; suma?: number}> = ({y = 700, en = 0, hasta, suma = 2.6}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const xs = [175, 395, 615, 835];
  const esc = [1.0, 1.0, 0.72, 0.72];
  const pop = (i: number) => ease(t, en + 0.2 + i * 0.35, en + 0.5 + i * 0.35);
  const k = ease(t, en + suma, en + suma + 0.4);
  const vib = Math.sin(t * 3) * 4;
  return lienzo(
    <g>
      {xs.map((x, i) => (
        <g key={i} opacity={pop(i)} transform={`translate(0 ${(1 - pop(i)) * 40 + vib})`}>
          <Fig x={x} y={y + (1 - esc[i]) * 60} esc={esc[i]} />
          <rect x={x - 80} y={y + 100} width={160} height={80} rx={40} fill={C.mostaza} {...sw} />
          <text x={x} y={y + 156} fontFamily={F.titular} fontSize={52} fill={T} textAnchor="middle">20 £</text>
        </g>
      ))}
      <g opacity={k} transform={`translate(0 ${(1 - k) * 40})`}>
        <rect x={140} y={y + 250} width={800} height={150} rx={30} fill={T} />
        <text x={540} y={y + 358} fontFamily={F.titular} fontSize={110} fill={C.crema} textAnchor="middle">= 80 £</text>
      </g>
      <g>
        <rect x={650} y={y - 190} width={290} height={70} rx={14} fill={T} />
        <text x={795} y={y - 138} fontFamily={F.texto} fontWeight={700} fontSize={44} fill={C.crema} textAnchor="middle">EJEMPLO</text>
      </g>
    </g>,
    s,
  );
};

export const TarjetaEta: React.FC<{lineas: string[]; y?: number; en?: number; hasta?: number; alto?: number; tick?: number}> = ({lineas, y = 330, en = 0, hasta, alto, tick = 0.5}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.45);
  const m = ease(t, en + tick, en + tick + 0.3);
  const h = alto ?? 40 + lineas.length * 78;
  if (t < en) return null;
  return (
    <div style={{opacity: s}}>
      <div style={{position: 'absolute', left: 80, top: y, width: 800, height: h, background: C.crema, border: `8px solid ${T}`, borderRadius: 28, boxShadow: '0 12px 0 rgba(20,33,61,0.25)', transform: `translateX(${(1 - k) * -300}px)`, opacity: k, padding: '18px 28px', boxSizing: 'border-box'}}>
        {lineas.map((l, i) => <div key={i} style={{fontFamily: F.titular, fontSize: 64, lineHeight: 1.2, color: T}}>{l}</div>)}
      </div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${885} ${y + h / 2}) scale(${m})`}>
          <circle r={40} fill={C.turquesa} {...sw} />
          <path d="M-18 2 L-5 16 L20 -13" fill="none" stroke={C.crema} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
};

export const REGISTRO_103: Record<string, React.FC<any>> = {
  lineaEta: LineaEta,
  familiaEta: FamiliaEta,
  tarjetaEta: TarjetaEta,
};

export const EjemploEta: React.FC<{x?: number; y?: number; en?: number; hasta?: number}> = ({x = 650, y = 780, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  if (t < en) return null;
  return lienzo(
    <g>
      <rect x={x} y={y} width={290} height={70} rx={14} fill={T} />
      <text x={x + 145} y={y + 50} fontFamily={F.texto} fontWeight={700} fontSize={44} fill={C.crema} textAnchor="middle">EJEMPLO</text>
    </g>,
    s,
  );
};
REGISTRO_103.ejemploEta = EjemploEta;
