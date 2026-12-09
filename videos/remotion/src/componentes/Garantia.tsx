import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 106 (garantía de 3 años). Tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_106: golpeGar (3 aplasta un 2 tachado + caja de regalo), lineaGar (línea de 3 años con caja en el día 0,
 * tramo verde 1-2, gris 3 y tique-pilar que se quita y vuelve), balanzaGar (inclinada hacia vendedor o equilibrada),
 * tiqueGar (tique suelto), pideGar (regalo -> comprador con "pídelo").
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

const Caja: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-40} width={180} height={130} rx={10} fill={C.mostaza} {...sw} />
    <rect x={-102} y={-80} width={204} height={44} rx={10} fill={C.mostaza} {...sw} />
    <rect x={-16} y={-80} width={32} height={170} fill={C.teja} {...sw} />
    <path d="M0 -80 C-60 -150 -100 -90 -20 -84 Z M0 -80 C60 -150 100 -90 20 -84 Z" fill={C.teja} {...sw} />
  </g>
);

export const GolpeGar: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 960, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const caida = ease(t, en, en + 0.35);
  const y3 = y - 700 * (1 - caida * caida);
  const golpe = t > en + 0.35 ? Math.max(0, 1 - (t - en - 0.35) * 3) : 0;
  const aplasta = ease(t, en + 0.35, en + 0.5);
  const bote = Math.abs(Math.sin(Math.max(0, t - en - 0.4) * 5)) * Math.exp(-(t - en) * 0.5) * 40;
  const bob = Math.sin(t * 3) * 18;
  const pulso = 1 + Math.sin(t * 4) * 0.04;
  const giroC = Math.sin(t * 3) * 5;
  return lienzo(
    <g>
      <g transform={`translate(350 ${y + 20}) scale(${1 + 0.3 * aplasta} ${1 - 0.55 * aplasta})`}>
        <text x={0} y={0} fontFamily={F.titular} fontSize={280} fill={C.piedra} textAnchor="middle">2</text>
      </g>
      <line x1={230} y1={y - 80} x2={470} y2={y - 10} stroke={C.teja} strokeWidth={16} strokeLinecap="round" opacity={aplasta} />
      <g transform={`translate(660 ${y3 + golpe * 14}) scale(${(1 + golpe * 0.12) * pulso})`}>
        <text x={0} y={0} fontFamily={F.titular} fontSize={330} fill={T} textAnchor="middle">3</text>
      </g>
      <g transform={`rotate(${giroC} 540 ${y + 220})`}><Caja x={540} y={y + 220 - bote + bob} s={1.05} /></g>
    </g>,
    s,
  );
};

export const LineaGar: React.FC<{
  y?: number; en?: number; hasta?: number; llena?: number; fill?: {de: number; a: number; en: number; dur: number};
  verdeEn?: number; grisEn?: number; anios?: boolean; tique?: {en: number; quita?: number; vuelve?: number};
}> = ({y = 640, en = 0, hasta, llena = 0, fill, verdeEn, grisEn, anios = true, tique}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k0 = Math.min(1, ease(t, en, en + 0.3));
  const x0 = 110, x1 = 900, w = (x1 - x0) / 3;
  const f = fill ? fill.de + (fill.a - fill.de) * ease(t, fill.en, fill.en + fill.dur) : llena;
  const xr = x0 + w * f;
  const vib = Math.sin(t * 3) * 5;
  const kv = verdeEn === undefined ? 0 : ease(t, verdeEn, verdeEn + 0.5);
  const kg = grisEn === undefined ? 0 : ease(t, grisEn, grisEn + 0.5);
  // tique-pilar
  let caida = 0, tiqueY = 0;
  if (tique) {
    const entra = ease(t, tique.en, tique.en + 0.5);
    const sale = tique.quita !== undefined ? ease(t, tique.quita, tique.quita + 0.4) : 0;
    const vuelve = tique.vuelve !== undefined ? ease(t, tique.vuelve, tique.vuelve + 0.5) : 0;
    const pres = entra * (1 - sale + sale * vuelve);
    tiqueY = (1 - pres) * 320;
    caida = (sale * (1 - vuelve)) * 110;
  }
  const rot = caida ? -caida * 0.06 : 0;
  const sacude = caida > 100 ? Math.sin(t * 40) * 3 : 0;
  return lienzo(
    <g opacity={k0}>
      {tique && (
        <g transform={`translate(${(x0 + x1) / 2 - 90} ${y + 60 + tiqueY})`}>
          <rect x={0} y={0} width={180} height={300} fill={C.crema} {...sw} />
          <path d="M0 300 L22 276 L45 300 L68 276 L90 300 L113 276 L136 300 L158 276 L180 300" fill={C.crema} {...sw} />
          <rect x={30} y={36} width={120} height={14} rx={7} fill={T} />
          <rect x={30} y={76} width={90} height={14} rx={7} fill={T} />
          <rect x={30} y={116} width={120} height={14} rx={7} fill={T} />
          <rect x={30} y={156} width={70} height={14} rx={7} fill={T} />
          <rect x={30} y={216} width={120} height={30} rx={8} fill={C.mostaza} />
        </g>
      )}
      <g transform={`translate(0 ${caida + sacude}) rotate(${rot} 540 ${y})`}>
        <rect x={x0} y={y} width={x1 - x0} height={36} rx={18} fill={C.crema} {...sw} />
        <rect x={x0} y={y} width={Math.max(0, xr - x0)} height={36} rx={18} fill={C.turquesa} {...sw} />
        {kv > 0 && <rect x={x0} y={y} width={2 * w * kv} height={36} rx={18} fill={C.turquesa} {...sw} />}
        {kg > 0 && <rect x={x0 + 2 * w} y={y} width={w * kg} height={36} fill={C.piedra} {...sw} />}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line x1={x0 + w * i} y1={y + 36} x2={x0 + w * i} y2={y + 70} stroke={T} strokeWidth={6} />
            <text x={x0 + w * i} y={y + 130} fontFamily={F.titular} fontSize={64} fill={T} textAnchor="middle">{i}</text>
          </g>
        ))}
        {anios && <text x={(x0 + x1) / 2} y={y + 200} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={T} textAnchor="middle">años</text>}
        <g transform={`translate(${x0} ${y - 70 + vib})`}>
          <Caja x={0} y={0} s={0.5} />
        </g>
      </g>
    </g>,
    s,
  );
};

export const BalanzaGar: React.FC<{y?: number; en?: number; hasta?: number; de?: number; a?: number; ini?: number}> = ({y = 980, en = 0, hasta, de = 0, a = -9, ini}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const ang0 = ini ?? de;
  const mov = ease(t, en + 0.4, en + 1.3);
  const bal = a === 0 ? Math.sin((t - en) * 6) * 3 * Math.exp(-(t - en - 1.3) * 1.2) * (t > en + 1.3 ? 1 : 0) : 0;
  const ang = ang0 + (a - ang0) * mov + bal;
  const rad = (ang * Math.PI) / 180;
  const L = 310;
  const lx = 540 - L * Math.cos(rad), ly = y - L * Math.sin(rad);
  const rx = 540 + L * Math.cos(rad), ry = y + L * Math.sin(rad);
  const pan = (px: number, py: number) => (
    <g>
      <line x1={px} y1={py} x2={px - 60} y2={py + 90} stroke={T} strokeWidth={5} />
      <line x1={px} y1={py} x2={px + 60} y2={py + 90} stroke={T} strokeWidth={5} />
      <path d={`M${px - 80} ${py + 90} L${px + 80} ${py + 90} Q${px + 60} ${py + 130} ${px} ${py + 130} Q${px - 60} ${py + 130} ${px - 80} ${py + 90} Z`} fill={C.mostaza} {...sw} />
    </g>
  );
  return lienzo(
    <g opacity={k}>
      <path d={`M540 ${y} L470 ${y + 190} L610 ${y + 190} Z`} fill={T} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={T} strokeWidth={14} strokeLinecap="round" />
      <circle cx={540} cy={y} r={20} fill={C.mostaza} {...sw} />
      {pan(lx, ly)}
      {pan(rx, ry)}
      <text x={lx} y={ly - 40} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={T} textAnchor="middle">vendedor</text>
      <text x={rx} y={ry - 40} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={T} textAnchor="middle">tú</text>
    </g>,
    s,
  );
};

export const TiqueGar: React.FC<{x?: number; y?: number; esc?: number; en?: number; hasta?: number}> = ({x = 540, y = 960, esc = 1, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const bob = Math.sin(t * 3) * 7;
  const giro = Math.sin(t * 2) * 3;
  return lienzo(
    <g opacity={k} transform={`translate(${x} ${y + bob + (1 - k) * 60}) rotate(${giro}) scale(${esc})`}>
      <rect x={-90} y={-150} width={180} height={300} fill={C.crema} {...sw} />
      <path d="M-90 150 L-68 126 L-45 150 L-22 126 L0 150 L23 126 L46 150 L68 126 L90 150" fill={C.crema} {...sw} />
      <rect x={-60} y={-114} width={120} height={14} rx={7} fill={T} />
      <rect x={-60} y={-74} width={90} height={14} rx={7} fill={T} />
      <rect x={-60} y={-34} width={120} height={14} rx={7} fill={T} />
      <rect x={-60} y={6} width={70} height={14} rx={7} fill={T} />
      <rect x={-60} y={66} width={120} height={30} rx={8} fill={C.mostaza} />
    </g>,
    s,
  );
};

export const PideGar: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 860, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const fl = ease(t, en + 0.4, en + 1.2);
  const tq = ease(t, en + 1.2, en + 1.8);
  const bob = Math.sin(t * 3) * 6;
  const xa = 240, xb = 800;
  const xf = xb - 130 - (xb - 130 - (xa + 130)) * fl;
  return lienzo(
    <g opacity={k}>
      <Caja x={xa} y={y + 40 + bob} s={1.1} />
      <g transform={`translate(${xb} ${y + bob})`}>
        <circle cx={0} cy={-40} r={50} fill={C.crema} {...sw} />
        <path d="M-80 120 L-80 40 Q-80 14 -54 14 L54 14 Q80 14 80 40 L80 120 Z" fill={C.turquesa} {...sw} />
      </g>
      {/* flecha del regalo al comprador */}
      <path d={`M${xa + 140} ${y - 110} L${xa + 140 + (xb - 140 - xa - 140 - 20) * fl} ${y - 110}`} stroke={T} strokeWidth={12} strokeLinecap="round" fill="none" />
      {fl > 0.95 && <path d={`M${xb - 150} ${y - 140} L${xb - 110} ${y - 110} L${xb - 150} ${y - 80}`} stroke={T} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
      <g opacity={tq} transform={`translate(${xf} ${y + 150 + (1 - tq) * 20}) scale(0.6)`}>
        <rect x={-90} y={-150} width={180} height={300} fill={C.crema} {...sw} />
        <rect x={-60} y={-100} width={120} height={14} rx={7} fill={T} />
        <rect x={-60} y={-60} width={90} height={14} rx={7} fill={T} />
        <rect x={-60} y={60} width={120} height={30} rx={8} fill={C.mostaza} />
      </g>
    </g>,
    s,
  );
};

export const REGISTRO_106: Record<string, React.FC<any>> = {
  golpeGar: GolpeGar,
  lineaGar: LineaGar,
  balanzaGar: BalanzaGar,
  tiqueGar: TiqueGar,
  pideGar: PideGar,
};
