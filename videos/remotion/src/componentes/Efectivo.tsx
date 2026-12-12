import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 113 (pagos en efectivo desde 1.000 €). REGISTRO_EFECTIVO: golpeEf (billetes + cifra), barraEf (1.200 € y 25 % que cae), tiendaEf (tienda, persona, billete tachado), manosEf (dos partes, multa, plazo de 3 meses). `en`/tiempos en segundos de la ESCENA. */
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

const Billete: React.FC<{x: number; y: number; w?: number; h?: number; giro?: number}> = ({x, y, w = 260, h = 130, giro = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={C.turquesa} stroke={C.tinta} strokeWidth={5} />
    <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={6} fill="none" stroke={C.crema} strokeWidth={3} />
    <circle cx={0} cy={0} r={h * 0.26} fill={C.crema} stroke={C.tinta} strokeWidth={4} />
    <text x={0} y={h * 0.13} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={h * 0.36} fill={C.tinta}>€</text>
  </g>
);

const Persona: React.FC<{x: number; y: number; esc?: number; color?: string}> = ({x, y, esc = 1, color = C.mostaza}) => (
  <g transform={`translate(${x} ${y}) scale(${esc})`}>
    <circle cx={0} cy={-90} r={46} fill={color} stroke={C.tinta} strokeWidth={6} />
    <path d="M-90 100 V30 A90 80 0 0 1 90 30 V100 Z" fill={color} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

const Tienda: React.FC<{x: number; y: number; esc?: number; color?: string}> = ({x, y, esc = 1, color = C.mostaza}) => (
  <g transform={`translate(${x} ${y}) scale(${esc})`}>
    <rect x={-110} y={-30} width={220} height={150} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
    <path d="M-130 -30 L-100 -100 H100 L130 -30 Z" fill={color} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
    {[-90, -30, 30, 90].map((xx) => <path key={xx} d={`M${xx - 30} -30 q30 40 60 0`} fill={C.crema} stroke={C.tinta} strokeWidth={5} />)}
    <rect x={-30} y={30} width={60} height={90} fill={C.tinta} />
    <rect x={50} y={20} width={44} height={50} fill={C.mostaza} stroke={C.tinta} strokeWidth={4} />
  </g>
);

/** Montón de billetes con la cifra "1.000 €" en golpe (cae de 1,5 a 1) que se pone en rojo; sin nada quieto: los billetes flotan. */
export const GolpeEf: React.FC<{y?: number; en?: number; hasta?: number; rojo?: number; tam?: number; billetes?: boolean}> = ({y = 800, en = 0, hasta, rojo = 0.7, tam = 150, billetes = true}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const e = ease(t, en, en + 0.35);
  const esc = 1 + 0.5 * (1 - e);
  const r = ease(t, rojo, rojo + 0.2);
  const col = r > 0.5 ? C.teja : C.tinta;
  return lienzo(
    <g opacity={Math.min(1, (t - en) * 12 + 1)}>
      {billetes ? [0, 1, 2, 3, 4].map((i) => (
        <Billete key={i} x={540 + (i - 2) * 70} y={y + 190 - i * 26 + Math.sin(t * 2.2 + i) * 8} giro={(i - 2) * 6} />
      )) : null}
      <g transform={`translate(540 ${y} ) scale(${esc})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={tam} fill={col} stroke={C.crema} strokeWidth={10} paintOrder="stroke">1.000 €</text>
      </g>
    </g>,
    s,
  );
};

/** Barra de 1.200 € en billetes; el 25 % se separa y cae como "300 €". */
export const BarraEf: React.FC<{y?: number; en?: number; hasta?: number; cae?: number}> = ({y = 880, en = 0.1, hasta, cae = 2.6}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const d = ease(t, cae, cae + 0.7);
  const bal = Math.sin(t * 2.4) * 6;
  const x0 = 100, w = 760, h = 140, cut = w * 0.75;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bal})`}>
      <text x={x0 + cut / 2} y={y - 24} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={72} fill={C.tinta}>1.200 €</text>
      <g>
        {Array.from({length: 9}).map((_, i) => <Billete key={i} x={x0 + 42 + i * 85} y={y + h / 2} w={80} h={h} />).slice(0, 7)}
      </g>
      <g transform={`translate(${d * 40} ${d * 110}) rotate(${d * 6} ${x0 + cut + 85} ${y + h / 2})`}>
        {[7, 8].map((i) => <Billete key={i} x={x0 + 42 + i * 85} y={y + h / 2} w={80} h={h} />)}
        <rect x={x0 + cut - 3} y={y - 4} width={w - cut + 6} height={h + 8} fill="none" stroke={C.teja} strokeWidth={6} strokeDasharray="14 8" opacity={1 - d} />
      </g>
      <text x={x0 + cut + 130} y={y + h + 70 + d * 110} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={72} fill={C.teja} opacity={d} stroke={C.crema} strokeWidth={8} paintOrder="stroke">300 €</text>
    </g>,
    s,
  );
};

/** Tienda y persona con un billete tachado entre ambos y el umbral. */
export const TiendaEf: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 880, en = 0.1, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const tachado = ease(t, en + 0.9, en + 1.3);
  const bal = Math.sin(t * 2.4) * 8;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bal})`}>
      <Tienda x={230} y={y} esc={1.25} />
      <Persona x={820} y={y} esc={1.1} />
      <g transform={`translate(525 ${y + 10}) rotate(${Math.sin(t * 3) * 3})`}>
        <Billete x={0} y={0} w={220} h={110} />
        <path d="M-120 -70 L120 70" stroke={C.teja} strokeWidth={18} strokeLinecap="round" strokeDasharray="300" strokeDashoffset={300 * (1 - tachado)} />
      </g>
    </g>,
    s,
  );
};

/** Dos partes unidas por una multa de 300 €; el calendario de 3 meses y la denuncia liberan a una. */
export const ManosEf: React.FC<{y?: number; en?: number; hasta?: number; libra?: number}> = ({y = 820, en = 0.1, hasta, libra = 3.4}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const f = ease(t, libra, libra + 0.6);
  const bal = Math.sin(t * 2.4) * 7;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bal})`}>
      <Persona x={190} y={y} esc={1.05} color={f > 0.5 ? C.turquesa : C.mostaza} />
      <Tienda x={800} y={y + 20} esc={1.0} />
      <line x1={290} y1={y + 20} x2={705} y2={y + 20} stroke={C.tinta} strokeWidth={10} strokeDasharray="22 10" opacity={1 - f} />
      <g transform={`translate(${497 + f * 150} ${y + 20}) rotate(${-4 + f * 8})`}>
        <rect x={-120} y={-52} width={240} height={104} rx={14} fill={C.teja} stroke={C.tinta} strokeWidth={6} />
        <text x={0} y={22} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={64} fill={C.crema}>300 €</text>
      </g>
      <g transform={`translate(190 ${y + 190})`} opacity={ease(t, 1.4, 1.8)}>
        <rect x={-95} y={-60} width={190} height={150} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <rect x={-95} y={-60} width={190} height={46} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
        <text x={0} y={60} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={64} fill={C.tinta}>3</text>
      </g>
      <text x={310} y={y + 235} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={C.tinta} opacity={ease(t, 1.4, 1.8)}>meses</text>
      {f > 0.5 ? <path d={`M${330} ${y - 30} l28 30 l56 -64`} fill="none" stroke={C.turquesa} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </g>,
    s,
  );
};

export const REGISTRO_EFECTIVO: Record<string, React.FC<any>> = {golpeEf: GolpeEf, barraEf: BarraEf, tiendaEf: TiendaEf, manosEf: ManosEf};
