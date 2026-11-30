import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 087 (IVA alquiler de piso por días). SVG a lienzo completo; `en` en segundos desde el inicio de la ESCENA.
 * REGISTRO_087: calAl (calendario 1 DIC + llave sobre factura), nochesAl (30 casillas), facturaAl (100 € + 10 €),
 * exentoAl (casa con persona / barra de más de 30 noches, con tick), igualAl (hotel = piso, 10 %).
 */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps};
};
const ease = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const T = (p: {x: number; y: number; s: number; w?: number; a?: string; f?: string; fill?: string; o?: number; children: React.ReactNode}) => (
  <text x={p.x} y={p.y} textAnchor={(p.a as any) ?? 'middle'} fontFamily={p.f ?? F.texto} fontWeight={p.w ?? 800} fontSize={p.s} fill={p.fill ?? C.tinta} opacity={p.o ?? 1}>{p.children}</text>
);
const Tick: React.FC<{x: number; y: number; k: number; r?: number}> = ({x, y, k, r = 64}) => (
  <g opacity={k} transform={`translate(${x} ${y - (1 - k) * 20})`}>
    <circle cx={0} cy={0} r={r} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
    <path d={`M${-r * 0.45} ${r * 0.03} L${-r * 0.14} ${r * 0.38} L${r * 0.48} ${-r * 0.35}`} fill="none" stroke={C.crema} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Llave: React.FC = () => (
  <g>
    <circle cx={0} cy={0} r={46} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
    <circle cx={0} cy={0} r={16} fill={C.crema} stroke={C.tinta} strokeWidth={4} />
    <rect x={-12} y={44} width={24} height={150} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
    <rect x={12} y={130} width={36} height={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
    <rect x={12} y={168} width={28} height={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
  </g>
);

/** Calendario "1 DIC" (golpe desde el fotograma 0) y llave que cae sobre una factura con IVA. */
export const CalAl: React.FC<{y?: number; hasta?: number}> = ({y = 760, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const pop = 1 + 0.12 * Math.max(0, 1 - t * 3);
  const caida = ease(t, 0.5, 1.0);
  const rebote = t > 1.0 ? Math.abs(Math.sin((t - 1.0) * 7)) * Math.max(0, 1 - (t - 1.0) * 1.4) * 22 : 0;
  const bal = Math.sin(t * 2.4) * 6;
  const p = 1 + Math.sin(t * 4) * 0.03;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <g transform={`translate(270 ${y + 150}) scale(${pop}) translate(-270 ${-(y + 150)})`}>
        <rect x={110} y={y} width={320} height={320} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <rect x={110} y={y} width={320} height={86} fill={C.teja} stroke={C.tinta} strokeWidth={6} />
        <T x={270} y={y + 66} s={60} f={F.cifra} fill={C.crema}>DIC</T>
        <T x={270} y={y + 250} s={170} f={F.cifra}>1</T>
      </g>
      <g transform={`translate(700 ${y + 170}) scale(${p})`}>
        <path d="M-130 -190 H130 V190 L100 170 L65 190 L30 170 L0 190 L-30 170 L-65 190 L-100 170 L-130 190 Z" fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <T x={0} y={-60} s={96} f={F.cifra}>IVA</T>
        {[10, 70, 130].map((d, i) => <line key={i} x1={-90} y1={d} x2={90} y2={d} stroke={C.piedra} strokeWidth={10} strokeLinecap="round" />)}
      </g>
      <g opacity={caida} transform={`translate(872 ${y - 230 + caida * 340 - rebote}) rotate(${(1 - caida) * -12}) scale(0.8)`}>
        <Llave />
      </g>
    </g>,
    s,
  );
};

/** 30 casillas (2 filas de 15) que se iluminan una a una. */
export const NochesAl: React.FC<{y?: number; en?: number; dur?: number; hasta?: number}> = ({y = 600, en = 0.1, dur = 2.0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 5;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      {Array.from({length: 30}).map((_, i) => {
        const f = i % 15;
        const r = Math.floor(i / 15);
        const k = ease(t, en + (i / 30) * dur, en + (i / 30) * dur + 0.2);
        return <rect key={i} x={100 + f * 56} y={y + r * 100} width={50} height={90} fill={k > 0.5 ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={4} />;
      })}
    </g>,
    s,
  );
};

/** Factura de alquiler 100 € con +10 € que sale como moneda. */
export const FacturaAl: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 800, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const m = ease(t, en + 0.7, en + 1.1);
  const bal = Math.sin(t * 2.4) * 7;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <g opacity={k} transform={`translate(330 ${y + 160 + (1 - k) * 40})`}>
        <path d="M-200 -160 H200 V160 L165 140 L110 160 L55 140 L0 160 L-55 140 L-110 160 L-165 140 L-200 160 Z" fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <T x={0} y={20} s={100} f={F.cifra}>100 €</T>
        {[-95, -135].map((d, i) => <line key={i} x1={-140} y1={d} x2={140 - i * 60} y2={d} stroke={C.piedra} strokeWidth={10} strokeLinecap="round" />)}
      </g>
      <g opacity={m} transform={`translate(${690 + (1 - m) * -70} ${y + 160}) scale(${0.6 + 0.4 * m})`}>
        <circle cx={0} cy={0} r={120} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
        <T x={0} y={26} s={68} f={F.cifra}>+10 €</T>
      </g>
    </g>,
    s,
  );
};

/** modo 'casa': casa con persona y tick; modo 'noches': barra con más de 30 noches y tick. */
export const ExentoAl: React.FC<{y?: number; modo: 'casa' | 'noches'; en?: number; hasta?: number}> = ({y = 700, modo, en = 0.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const tk = ease(t, en + 0.8, en + 1.1);
  const bal = Math.sin(t * 2.4) * 7;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      {modo === 'casa' ? (
        <g opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>
          <path d={`M180 ${y + 130} L400 ${y - 40} L620 ${y + 130} V${y + 380} H180 Z`} fill={C.crema} stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" />
          <rect x={360} y={y + 250} width={80} height={130} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
          <circle cx={290} cy={y + 190} r={34} fill={C.tinta} />
          <path d={`M245 ${y + 300} Q290 ${y + 220} 335 ${y + 300} V${y + 380} H245 Z`} fill={C.tinta} />
          <Tick x={760} y={y + 190} k={tk} r={80} />
        </g>
      ) : (
        <g opacity={k}>
          {Array.from({length: 30}).map((_, i) => (
            <rect key={i} x={100 + (i % 15) * 56} y={y + Math.floor(i / 15) * 100} width={50} height={90} fill={C.mostaza} stroke={C.tinta} strokeWidth={4} />
          ))}
          {Array.from({length: 15}).map((_, i) => {
            const kk = ease(t, en + 0.3 + i * 0.05, en + 0.55 + i * 0.05);
            return <rect key={i} x={100 + i * 56} y={y + 200} width={50} height={90} fill={C.piedra} stroke={C.tinta} strokeWidth={4} opacity={kk} />;
          })}
          <Tick x={520} y={y + 390} k={tk} r={70} />
        </g>
      )}
    </g>,
    s,
  );
};

/** Hotel (cama) = piso, los dos con moneda del 10 %. */
export const IgualAl: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 720, en = 0.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const a = ease(t, en, en + 0.4);
  const b = ease(t, en + 0.6, en + 1.0);
  const e = ease(t, en + 1.2, en + 1.5);
  const bal = Math.sin(t * 2.4) * 7;
  const Moneda = (x: number, k: number) => (
    <g opacity={k} transform={`translate(${x} ${y + 310 + (1 - k) * -20})`}>
      <circle cx={0} cy={0} r={100} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
      <T x={0} y={20} s={60} f={F.cifra}>10 %</T>
    </g>
  );
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <g opacity={a}>
        <rect x={110} y={y + 90} width={330} height={40} fill={C.tinta} />
        <rect x={110} y={y + 130} width={330} height={20} fill={C.piedra} stroke={C.tinta} strokeWidth={5} />
        <rect x={125} y={y + 60} width={110} height={42} rx={12} fill={C.crema} stroke={C.tinta} strokeWidth={5} />
        <rect x={110} y={y - 10} width={18} height={160} fill={C.tinta} />
        <rect x={422} y={y + 60} width={18} height={90} fill={C.tinta} />
      </g>
      {Moneda(275, a)}
      <g opacity={b}>
        <path d={`M640 ${y + 70} L780 ${y - 30} L920 ${y + 70} V${y + 150} H640 Z`} fill={C.crema} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
        <rect x={755} y={y + 90} width={50} height={60} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
      </g>
      {Moneda(780, b)}
      <g opacity={e}>
        <rect x={470} y={y + 280} width={70} height={14} fill={C.tinta} />
        <rect x={470} y={y + 316} width={70} height={14} fill={C.tinta} />
      </g>
    </g>,
    s,
  );
};

export const REGISTRO_087: Record<string, React.FC<any>> = {calAl: CalAl, nochesAl: NochesAl, facturaAl: FacturaAl, exentoAl: ExentoAl, igualAl: IgualAl};
