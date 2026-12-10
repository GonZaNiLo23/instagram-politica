import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 108 (cesta de Navidad = retribución). Tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_108: cestaCe (cesta con lazo, tapa que se abre), nominaCe (línea de nómina con pastilla opcional),
 * bandejaCe (bandeja de comedor, con "?" opcional), preciosCe (etiqueta GRATIS + etiqueta con flecha abajo),
 * semaforoCe (cesta ámbar / bandeja verde).
 */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {fr, fps, t: fr / fps};
};
const ease = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const T = C.tinta;
const sw = {stroke: T, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const Cesta: React.FC<{abre: number; col?: string}> = ({abre, col = C.turquesa}) => (
  <g>
    <g transform={`translate(0 ${-abre * 26}) rotate(${-abre * 10} -150 -40)`}>
      <path d="M-130 -40 H130 V-6 H-130 Z" fill={C.mostaza} {...sw} />
    </g>
    <path d="M-120 -4 H120 L92 130 H-92 Z" fill={col} {...sw} />
    {[-60, 0, 60].map((dx) => <line key={dx} x1={dx} y1={10} x2={dx * 0.78} y2={118} stroke={T} strokeWidth={5} opacity={0.45} />)}
    <path d="M-100 -40 Q0 -170 100 -40" fill="none" {...sw} />
    <g transform={`translate(0 ${-44 - abre * 20})`}>
      <path d="M0 0 C-56 -62 -92 -14 -16 -2 Z M0 0 C56 -62 92 -14 16 -2 Z" fill={C.teja} {...sw} />
      <circle cx={0} cy={0} r={12} fill={C.teja} {...sw} />
    </g>
  </g>
);

export const CestaCe: React.FC<{x?: number; y?: number; esc?: number; en?: number; hasta?: number; abreEn?: number; col?: string}> = ({x = 540, y = 900, esc = 1, en = -1, hasta, abreEn = 0.3, col}) => {
  const {t, fr, fps} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : spring({frame: fr - Math.round(en * fps), fps, config: {damping: 9, stiffness: 150}});
  const abre = ease(t, abreEn, abreEn + 0.35) * (0.6 + 0.4 * Math.sin(t * 3));
  const bob = Math.sin(t * 2.6) * 8;
  return lienzo(
    <g transform={`translate(${x} ${y + bob}) rotate(${Math.sin(t * 2) * 2}) scale(${esc * Math.max(k, 0)})`}>
      <Cesta abre={abre} col={col} />
    </g>,
    s,
  );
};

export const NominaCe: React.FC<{y?: number; en?: number; hasta?: number; pastilla?: string; pEn?: number; x?: number}> = ({y = 700, en = 0, hasta, pastilla, pEn = 0.5, x = 80}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.5);
  const pk = pastilla ? ease(t, pEn, pEn + 0.35) : 0;
  const bob = Math.sin(t * 2.4) * 7;
  return lienzo(
    <g transform={`translate(${x} ${y + bob})`} opacity={k}>
      <rect x={0} y={0} width={800} height={210} rx={16} fill={C.crema} {...sw} />
      <rect x={30} y={34} width={200} height={16} rx={8} fill={T} />
      <rect x={30} y={78} width={420} height={14} rx={7} fill={C.piedra} />
      <rect x={30} y={116} width={340} height={14} rx={7} fill={C.piedra} />
      <rect x={30} y={154} width={260} height={14} rx={7} fill={C.piedra} />
      <rect x={560} y={150} width={210} height={26} rx={8} fill={C.mostaza} />
      {pastilla && (
        <g transform={`translate(330 ${-70 + (1 - pk) * 30})`} opacity={pk}>
          <rect x={0} y={0} width={470} height={92} rx={46} fill={T} />
          <text x={235} y={66} textAnchor="middle" fontFamily={F.titular} fontWeight={800} fontSize={64} fill={C.crema}>{pastilla}</text>
        </g>
      )}
    </g>,
    s,
  );
};

const Bandeja: React.FC = () => (
  <g>
    <path d="M-150 20 H150 L126 70 H-126 Z" fill={C.piedra} {...sw} />
    <ellipse cx={0} cy={4} rx={96} ry={26} fill={C.crema} {...sw} />
    <ellipse cx={0} cy={0} rx={52} ry={12} fill={C.mostaza} stroke={T} strokeWidth={5} />
    <path d="M-170 -4 V30 M-186 -4 V30 M-178 30 V70" stroke={T} strokeWidth={7} strokeLinecap="round" fill="none" />
    <path d="M170 -4 V70 M170 -4 Q190 20 170 38" stroke={T} strokeWidth={7} strokeLinecap="round" fill="none" />
  </g>
);

export const BandejaCe: React.FC<{x?: number; y?: number; esc?: number; en?: number; hasta?: number; interroga?: boolean}> = ({x = 540, y = 900, esc = 1, en = 0, hasta, interroga = false}) => {
  const {t, fr, fps} = usa();
  const s = useSalida(hasta);
  const k = spring({frame: fr - Math.round(en * fps), fps, config: {damping: 9, stiffness: 150}});
  const bob = Math.sin(t * 2.7 + 1) * 8;
  return lienzo(
    <g transform={`translate(${x} ${y + bob}) scale(${esc * Math.max(k, 0)})`}>
      <Bandeja />
      {interroga && (
        <text x={0} y={-56} textAnchor="middle" fontFamily={F.titular} fontWeight={900} fontSize={120} fill={C.mostaza} stroke={T} strokeWidth={4} paintOrder="stroke">?</text>
      )}
    </g>,
    s,
  );
};

const Etiqueta: React.FC<{tipo: 'gratis' | 'baja'; k: number; t: number}> = ({tipo, k, t}) => (
  <g transform={`scale(${k})`}>
    <path d="M-190 -70 H100 L170 0 L100 70 H-190 Z" fill={C.crema} {...sw} />
    <circle cx={128} cy={0} r={11} fill={T} />
    {tipo === 'gratis' ? (
      <>
        <text x={-45} y={22} textAnchor="middle" fontFamily={F.titular} fontWeight={900} fontSize={60} fill={T}>GRATIS</text>
        <line x1={-175} y1={52} x2={80} y2={-52} stroke={C.teja} strokeWidth={10} strokeLinecap="round" opacity={ease(t, 0.8, 1.1)} />
      </>
    ) : (
      <g transform={`translate(-20 ${Math.sin(t * 4) * 5})`}>
        <path d="M0 -42 V34 M-34 4 L0 38 L34 4" fill="none" stroke={C.turquesa} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )}
  </g>
);

export const PreciosCe: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 900, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k1 = ease(t, en, en + 0.4);
  const k2 = ease(t, en + 1.2, en + 1.6);
  return lienzo(
    <g>
      <g transform={`translate(340 ${y + Math.sin(t * 2.5) * 7})`}><Etiqueta tipo="gratis" k={k1} t={t - en} /></g>
      <g transform={`translate(765 ${y + 230 + Math.sin(t * 2.5 + 1) * 7})`}><Etiqueta tipo="baja" k={k2} t={t - en} /></g>
    </g>,
    s,
  );
};

const Luz: React.FC<{col: string; on: number}> = ({col, on}) => (
  <g>
    <circle r={52} fill={T} />
    <circle r={38} fill={col} opacity={0.25 + 0.75 * on} />
  </g>
);

export const SemaforoCe: React.FC<{y?: number; en?: number; hasta?: number; e2?: number}> = ({y = 640, en = 0, hasta, e2 = 0.9}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k1 = ease(t, en, en + 0.4);
  const k2 = ease(t, e2, e2 + 0.4);
  const pulso = 0.8 + 0.2 * Math.sin(t * 5);
  return lienzo(
    <g>
      <g transform={`translate(200 ${y + 70 + Math.sin(t * 3) * 12})`} opacity={k1}>
        <Luz col={C.mostaza} on={pulso} />
        <g transform="translate(300 0) scale(1.15)"><Cesta abre={0} /></g>
      </g>
      <g transform={`translate(200 ${y + 330 + Math.sin(t * 3 + 1.5) * 12})`} opacity={k2}>
        <Luz col={C.turquesa} on={pulso} />
        <g transform="translate(300 0) scale(1.3)"><Bandeja /></g>
      </g>
    </g>,
    s,
  );
};

export const REGISTRO_108: Record<string, React.FC<any>> = {
  cestaCe: CestaCe,
  nominaCe: NominaCe,
  bandejaCe: BandejaCe,
  preciosCe: PreciosCe,
  semaforoCe: SemaforoCe,
};
