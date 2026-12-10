import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 107 (jurado). Tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_107: sobreJ (sobre abierto con papeleta "JURADO" que sale), semaforoJ (verde encendido),
 * fichaJ (tipo cal = calendario con 65 | arena = reloj de arena), balanzaJ (se inclina hacia las monedas, con cifra),
 * cuentaJ (sobre + 5 casillas de día que se marcan).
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

const Sobre: React.FC<{papeleta?: number; esc?: number}> = ({papeleta = 1, esc = 1}) => (
  <g transform={`scale(${esc})`}>
    {/* papeleta que sale */}
    <g transform={`translate(0 ${-20 - 230 * papeleta})`}>
      <rect x={-210} y={-110} width={420} height={300} rx={14} fill={C.crema} {...sw} />
      <rect x={-210} y={-110} width={420} height={70} rx={14} fill={C.mostaza} {...sw} />
      <text x={0} y={-58} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={54} fill={T}>JURADO</text>
      <rect x={-150} y={20} width={300} height={14} rx={7} fill={T} />
      <rect x={-150} y={64} width={220} height={14} rx={7} fill={T} />
      <rect x={-150} y={108} width={260} height={14} rx={7} fill={T} />
    </g>
    {/* sobre */}
    <path d="M-330 -170 L0 -330 L330 -170 Z" fill={C.crema} {...sw} opacity={0.0} />
    <rect x={-330} y={-60} width={660} height={300} rx={18} fill={C.crema} {...sw} />
    <path d="M-330 -60 L0 130 L330 -60" fill="none" {...sw} />
    <rect x={190} y={150} width={110} height={70} fill={C.mostaza} stroke={T} strokeWidth={5} />
  </g>
);

export const SobreJ: React.FC<{y?: number; en?: number; hasta?: number; sale?: number; esc?: number}> = ({y = 900, en = 0, hasta, sale = 0.5, esc = 1}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const z = 0.65 + 0.35 * ease(t, Math.max(en, 0), Math.max(en, 0) + 0.6);
  const p = ease(t, sale, sale + 0.9);
  const bob = Math.sin(t * 2.6) * 9;
  const giro = Math.sin(t * 1.7) * 2.5;
  return lienzo(
    <g transform={`translate(540 ${y + bob}) rotate(${giro}) scale(${z})`} opacity={en < 0 ? 1 : ease(t, en, en + 0.2)}>
      <Sobre papeleta={p} esc={esc} />
    </g>,
    s,
  );
};

export const SemaforoJ: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 560, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const pulso = 1 + Math.sin(t * 5) * 0.06;
  return lienzo(
    <g opacity={k} transform={`translate(540 ${y + (1 - k) * 40})`}>
      <rect x={-120} y={0} width={240} height={560} rx={40} fill={T} />
      <circle cx={0} cy={110} r={64} fill={C.piedra} opacity={0.5} />
      <circle cx={0} cy={280} r={64} fill={C.piedra} opacity={0.5} />
      <circle cx={0} cy={450} r={64 * pulso} fill={C.turquesa} />
      <circle cx={0} cy={450} r={86 * pulso} fill="none" stroke={C.turquesa} strokeWidth={6} opacity={0.5} />
      <path d="M-30 450 L-8 474 L34 424" fill="none" stroke={C.crema} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    </g>,
    s,
  );
};

export const FichaJ: React.FC<{icono: 'cal' | 'arena'; y?: number; en?: number; hasta?: number}> = ({icono, y = 640, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.45);
  const bob = Math.sin(t * 3) * 8;
  const arena = Math.min(1, Math.max(0, (t - en - 0.3) / 2.6));
  return lienzo(
    <g opacity={k} transform={`translate(540 ${y + bob + (1 - k) * 70})`}>
      <rect x={-250} y={0} width={500} height={430} rx={26} fill={C.crema} {...sw} />
      <circle cx={190} cy={50} r={36} fill={C.turquesa} stroke={T} strokeWidth={5} />
      <path d="M172 50 L186 64 L210 36" fill="none" stroke={C.crema} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      {icono === 'cal' ? (
        <g>
          <rect x={-170} y={60} width={340} height={320} rx={16} fill={C.crema} {...sw} />
          <rect x={-170} y={60} width={340} height={80} rx={16} fill={C.mostaza} {...sw} />
          <rect x={-100} y={36} width={16} height={48} rx={8} fill={T} />
          <rect x={84} y={36} width={16} height={48} rx={8} fill={T} />
          <text x={0} y={310} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={150} fill={T}>65</text>
        </g>
      ) : (
        <g transform="translate(0 215)">
          <rect x={-120} y={-150} width={240} height={26} rx={10} fill={T} />
          <rect x={-120} y={124} width={240} height={26} rx={10} fill={T} />
          <path d="M-96 -124 L96 -124 L96 -70 L12 0 L96 70 L96 124 L-96 124 L-96 70 L-12 0 L-96 -70 Z" fill={C.crema} {...sw} />
          <path d={`M${-80 + 70 * arena} ${-120 + 50 * arena} L${80 - 70 * arena} ${-120 + 50 * arena} L${80 - 70 * arena} ${-70 + 20 * arena} L0 -2 L${-80 + 70 * arena} ${-70 + 20 * arena} Z`} fill={C.mostaza} />
          <path d={`M0 -2 L0 ${110 - 40 * arena}`} stroke={C.mostaza} strokeWidth={6} />
          <path d={`M-80 120 L80 120 L${80 - 80 * Math.min(1, arena * 1.2)} ${120 - 70 * arena} L${-80 + 80 * Math.min(1, arena * 1.2)} ${120 - 70 * arena} Z`} fill={C.mostaza} />
        </g>
      )}
    </g>,
    s,
  );
};

export const BalanzaJ: React.FC<{y?: number; en?: number; hasta?: number; valor: string; vTam?: number; vY?: number; a?: number; monedas?: number}> = ({y = 600, en = 0, hasta, valor, vTam = 130, vY = 330, a = 12, monedas = 2}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const mov = ease(t, en + 0.4, en + 1.2);
  const ang = a * mov + Math.sin((t - en) * 3) * 1.2;
  const rad = (ang * Math.PI) / 180;
  const L = 250;
  const lx = 540 - L * Math.cos(rad), ly = y - L * Math.sin(rad);
  const rx = 540 + L * Math.cos(rad), ry = y + L * Math.sin(rad);
  const pop = interpolate(t, [en + 0.5, en + 0.9, en + 1.2], [0.3, 1.06, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pan = (px: number, py: number, contenido: React.ReactNode) => (
    <g>
      <line x1={px} y1={py} x2={px - 60} y2={py + 90} stroke={T} strokeWidth={5} />
      <line x1={px} y1={py} x2={px + 60} y2={py + 90} stroke={T} strokeWidth={5} />
      {contenido}
      <path d={`M${px - 80} ${py + 90} L${px + 80} ${py + 90} Q${px + 60} ${py + 130} ${px} ${py + 130} Q${px - 60} ${py + 130} ${px - 80} ${py + 90} Z`} fill={C.mostaza} {...sw} />
    </g>
  );
  return lienzo(
    <g opacity={k}>
      <path d={`M540 ${y} L470 ${y + 190} L610 ${y + 190} Z`} fill={T} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={T} strokeWidth={14} strokeLinecap="round" />
      <circle cx={540} cy={y} r={20} fill={C.mostaza} {...sw} />
      {pan(lx, ly, <rect x={lx - 34} y={ly + 40} width={68} height={50} rx={6} fill={C.crema} {...sw} />)}
      {pan(
        rx,
        ry,
        <g>
          {Array.from({length: monedas}).map((_, i) => (
            <ellipse key={i} cx={rx + (i % 2 ? 14 : -10)} cy={ry + 80 - i * 22} rx={46} ry={13} fill={C.mostaza} {...sw} />
          ))}
        </g>,
      )}
      <g transform={`translate(540 ${y + vY}) scale(${pop})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={vTam} fill={C.mostaza} stroke={T} strokeWidth={vTam / 14} paintOrder="stroke" strokeLinejoin="round">{valor}</text>
      </g>
    </g>,
    s,
  );
};

export const CuentaJ: React.FC<{y?: number; en?: number; hasta?: number; paso?: number}> = ({y = 640, en = 0, hasta, paso = 0.6}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const bob = Math.sin(t * 2.6) * 7;
  return lienzo(
    <g opacity={k}>
      <g transform={`translate(540 ${y + bob}) scale(0.62)`}>
        <Sobre papeleta={0} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const on = ease(t, en + 0.5 + i * paso, en + 0.5 + i * paso + 0.25);
        const cx = 220 + i * 160;
        return (
          <g key={i} transform={`translate(${cx} ${y + 330})`}>
            <rect x={-65} y={-65} width={130} height={130} rx={16} fill={on > 0.5 ? C.mostaza : C.crema} {...sw} />
            <text x={0} y={30} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={84} fill={T}>{i + 1}</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

export const REGISTRO_107: Record<string, React.FC<any>> = {sobreJ: SobreJ, semaforoJ: SemaforoJ, fichaJ: FichaJ, balanzaJ: BalanzaJ, cuentaJ: CuentaJ};
