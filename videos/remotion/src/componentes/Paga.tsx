import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 093 (paga extra). REGISTRO_093: mesesPaga (12 casillas E–D con sobre EXTRA), fichasPaga (14 pagas), barrasPaga (barras con tramo), nominaPaga (ficha de nómina con contador), dosPaga (sobre EXTRA frente a 12 monedas). Tiempos en segundos de la ESCENA. */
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
const fmt = (n: number, dec = 0) => n.toLocaleString('de-DE', {minimumFractionDigits: dec, maximumFractionDigits: dec}).replace(/^(\d)(\d{3})/, '$1.$2');

/** Sobre con "EXTRA". cx, cy = centro. */
const Sobre: React.FC<{cx: number; cy: number; esc?: number; texto?: string}> = ({cx, cy, esc = 1, texto = 'EXTRA'}) => (
  <g transform={`translate(${cx} ${cy}) scale(${esc})`}>
    <rect x={-150} y={-95} width={300} height={190} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
    <path d="M-150 -95 L0 15 L150 -95" fill="none" stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-105} y={28} width={210} height={52} rx={8} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
    <text x={0} y={68} textAnchor="middle" fontFamily={F.titular} fontSize={42} fill={C.tinta}>{texto}</text>
  </g>
);

const MESES = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

/** Sobre EXTRA y 12 casillas de meses que se iluminan una a una (cada una recibe una fracción del sobre). */
export const MesesPaga: React.FC<{y?: number; ini?: number; paso?: number; hasta?: number}> = ({y = 640, ini = 0.35, paso = 0.38, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const pop = 1 + 0.12 * Math.exp(-t * 6) * Math.cos(t * 16);
  const w = 130, g = 12;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <Sobre cx={540} cy={y + 110} esc={0.9 * pop} />
      {MESES.map((m, i) => {
        const fila = Math.floor(i / 6), col = i % 6;
        const x = 60 + col * (w + g), yy = y + 300 + fila * (w + 40);
        const t0 = ini + i * paso;
        const k = ease(t, t0, t0 + 0.25);
        const flash = 1 + 0.18 * Math.exp(-Math.max(0, t - t0) * 7) * (t >= t0 ? 1 : 0);
        return (
          <g key={i} transform={`translate(${x + w / 2} ${yy + w / 2}) scale(${flash}) translate(${-w / 2} ${-w / 2})`}>
            <rect width={w} height={w} rx={14} fill={k > 0.5 ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={6} />
            <text x={w / 2} y={w / 2 + 22} textAnchor="middle" fontFamily={F.titular} fontSize={70} fill={C.tinta}>{m}</text>
            {k > 0.5 ? <rect x={w / 2 - 34} y={w - 26} width={68} height={12} rx={6} fill={C.tinta} opacity={k} /> : null}
          </g>
        );
      })}
    </g>,
    s,
  );
};

/** 14 fichas de paga (7 + 7), 2 con estrella EXTRA; una se agranda con su importe. */
export const FichasPaga: React.FC<{y?: number; resalta?: number; texto?: string; hasta?: number}> = ({y = 760, resalta = 1.0, texto = '2.142,86 €', hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const w = 112, g = 10;
  const hl = ease(t, resalta, resalta + 0.4);
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      {Array.from({length: 14}).map((_, i) => {
        const fila = Math.floor(i / 7), col = i % 7;
        const e = ease(t, 0.1 + i * 0.05, 0.4 + i * 0.05);
        const x = 60 + col * (w + g), yy = y + fila * (w + 40);
        const extra = i === 6 || i === 13;
        const es = i === 0;
        return (
          <g key={i} opacity={e} transform={`translate(${x + w / 2} ${yy + w / 2}) scale(${1 + (es ? 0.12 * hl : 0)}) translate(${-w / 2} ${-w / 2})`}>
            <rect width={w} height={w} rx={12} fill={extra ? C.mostaza : es && hl > 0.5 ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={6} />
            {extra ? (
              <text x={w / 2} y={w / 2 + 28} textAnchor="middle" fontFamily={F.titular} fontSize={86} fill={C.tinta}>★</text>
            ) : (
              <text x={w / 2} y={w / 2 + 22} textAnchor="middle" fontFamily={F.titular} fontSize={60} fill={C.tinta}>€</text>
            )}
          </g>
        );
      })}
      <g opacity={hl} transform={`translate(0 ${(1 - hl) * 20})`}>
        <rect x={60} y={y + 2 * (w + 40) - 10} width={430} height={96} rx={16} fill={C.tinta} />
        <text x={275} y={y + 2 * (w + 40) + 60} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={64} fill={C.crema}>{texto}</text>
      </g>
    </g>,
    s,
  );
};

type Barra = {etiqueta: string; valor: number; texto: string; color?: string; en: number; dur?: number};
/** Barras verticales con eje desde 0, valor en texto, tramo opcional resaltado (de `desde` a `hasta` sobre una barra) y "=" opcional entre dos barras iguales. */
export const BarrasPaga: React.FC<{
  barras: Barra[]; max: number; base?: number; hMax?: number; w?: number; centros: number[];
  tramo?: {barra: number; desde: number; hasta: number; en: number; texto?: string};
  igual?: {en: number}; hasta?: number;
}> = ({barras, max, base = 1100, hMax = 560, w = 280, centros, tramo, igual, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const alto = (v: number) => (v / max) * hMax;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <line x1={60} y1={base} x2={900} y2={base} stroke={C.tinta} strokeWidth={6} strokeLinecap="round" />
      {barras.map((b, i) => {
        const cx = centros[i];
        const e = ease(t, b.en, b.en + 0.3);
        const k = ease(t, b.en, b.en + (b.dur ?? 0.9));
        const h = alto(b.valor) * k;
        const tr = tramo && tramo.barra === i ? ease(t, tramo.en, tramo.en + 0.6) : 0;
        const ht = tramo && tramo.barra === i ? alto(tramo.hasta - tramo.desde) * tr : 0;
        const hb = tramo && tramo.barra === i ? alto(tramo.desde) * k : h;
        const color = b.color ?? C.tinta;
        const top = base - hb - ht;
        const pul = tramo && tramo.barra === i && tr > 0 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 3)) : 1;
        return (
          <g key={i} opacity={e}>
            <rect x={cx - w / 2} y={base - hb} width={w} height={hb} fill={color} stroke={C.tinta} strokeWidth={5} />
            {ht > 0 ? <rect x={cx - w / 2} y={base - hb - ht} width={w} height={ht} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} opacity={pul} /> : null}
            {ht > 0 && tramo?.texto ? (
              <g opacity={tr}>
                <rect x={370} y={top - 200} width={580} height={76} rx={14} fill={C.tinta} />
                <text x={660} y={top - 146} textAnchor="middle" fontFamily={F.texto} fontWeight={800} fontSize={64} fill={C.crema}>{tramo.texto}</text>
                <line x1={905} y1={top - 124} x2={cx + w / 2 + 8} y2={top + ht / 2} stroke={C.tinta} strokeWidth={6} strokeLinecap="round" />
              </g>
            ) : null}
            <text x={cx} y={Math.min(top, base - 10) - 22} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={64} fill={C.tinta} opacity={k > 0.85 ? 1 : 0}>{b.texto}</text>
            <text x={cx} y={base + 74} textAnchor="middle" fontFamily={F.texto} fontWeight={800} fontSize={64} fill={C.tinta}>{b.etiqueta}</text>
          </g>
        );
      })}
      {igual ? (
        <g opacity={ease(t, igual.en, igual.en + 0.4)} transform={`translate(${(centros[0] + centros[1]) / 2} ${base - hMax * 0.35})`}>
          <rect x={-46} y={-34} width={92} height={18} rx={9} fill={C.tinta} />
          <rect x={-46} y={14} width={92} height={18} rx={9} fill={C.tinta} />
        </g>
      ) : null}
    </g>,
    s,
  );
};

/** Ficha de nómina con una sola fila "Seguridad Social 6,5 %" y un contador hasta `valor` con su etiqueta desde el primer fotograma. */
export const NominaPaga: React.FC<{y?: number; valor?: number; ini?: number; dur?: number; hasta?: number}> = ({y = 640, valor = 162.5, ini = 1.2, dur = 1.6, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const k = ease(t, ini, ini + dur);
  const e = ease(t, 0.1, 0.5);
  return lienzo(
    <g transform={`translate(0 ${bal + (1 - e) * 40})`} opacity={e}>
      <rect x={80} y={y} width={800} height={470} rx={20} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
      <rect x={80} y={y} width={800} height={90} rx={20} fill={C.tinta} />
      <text x={120} y={y + 64} fontFamily={F.texto} fontWeight={800} fontSize={44} fill={C.crema}>NÓMINA</text>
      {[190, 330].map((dy) => <rect key={dy} x={120} y={y + dy - 40} width={420} height={18} rx={9} fill={C.tinta} opacity={0.18} />)}
      <rect x={110} y={y + 120} width={740} height={190} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
      <text x={140} y={y + 178} fontFamily={F.texto} fontWeight={800} fontSize={44} fill={C.tinta}>Seguridad Social 6,5 %</text>
      <text x={820} y={y + 282} textAnchor="end" fontFamily={F.cifra} fontWeight={800} fontSize={76} fill={C.tinta}>{k > 0.05 ? `-${fmt(valor, 2)} €` : ''}</text>
    </g>,
    s,
  );
};

/** Sobre EXTRA (diciembre) frente a doce monedas (repartida). */
export const DosPaga: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 700, en = 0.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const a = ease(t, en, en + 0.4);
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <g opacity={a}>
        <Sobre cx={270} cy={y + 130} esc={0.95} />
        <text x={270} y={y + 330} textAnchor="middle" fontFamily={F.texto} fontWeight={800} fontSize={64} fill={C.tinta}>DICIEMBRE</text>
      </g>
      {[270, 745].map((cx, i) => (
        <g key={i} opacity={a}>
          <circle cx={cx} cy={y - 40} r={40} fill={C.tinta} />
          <text x={cx} y={y - 17} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.crema}>{i === 0 ? 'A' : 'B'}</text>
        </g>
      ))}
      <line x1={540} y1={y + 20} x2={540} y2={y + 400} stroke={C.tinta} strokeWidth={5} strokeDasharray="14 12" opacity={a} />
      {Array.from({length: 12}).map((_, i) => {
        const col = i % 4, fila = Math.floor(i / 4);
        const e = ease(t, en + 0.3 + i * 0.07, en + 0.6 + i * 0.07);
        return <g key={i} opacity={e} transform={`translate(0 ${(1 - e) * -40})`}><circle cx={620 + col * 78} cy={y + 60 + fila * 78} r={32} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} /></g>;
      })}
      <text x={745} y={y + 330} textAnchor="middle" fontFamily={F.texto} fontWeight={800} fontSize={64} fill={C.tinta} opacity={a}>REPARTIDA</text>
    </g>,
    s,
  );
};

export const REGISTRO_093: Record<string, React.FC<any>> = {mesesPaga: MesesPaga, fichasPaga: FichasPaga, barrasPaga: BarrasPaga, nominaPaga: NominaPaga, dosPaga: DosPaga};
