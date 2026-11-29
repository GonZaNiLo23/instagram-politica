import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 085 (paro 70 % → 60 %). REGISTRO_085: ganchoP, escalonP, barrasP, calP, bandaP, tarjetasP, botonesP. Tiempos en segundos de la ESCENA. */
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
const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** Gancho: "70 %" a la izquierda y "180 DÍAS" a la derecha, visibles desde el fotograma 0, con golpe de zoom. */
export const GanchoP: React.FC<{a: string; b: string; y?: number; tamano?: number; hasta?: number}> = ({a, b, y = 310, tamano = 130, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const z = 1 + 0.3 * (1 - ease(t, 0, 0.35));
  const zb = 1 + 0.18 * (1 - ease(t, 0.25, 0.6));
  const base: React.CSSProperties = {position: 'absolute', fontFamily: F.titular, fontSize: tamano, lineHeight: 1.06, color: C.tinta, textTransform: 'uppercase', whiteSpace: 'nowrap'};
  return (
    <div style={{opacity: s}}>
      <div style={{...base, left: 60, top: y, transform: `scale(${z})`, transformOrigin: '0 50%'}}>{a}</div>
      <div style={{...base, right: 140, top: y + 140, transform: `scale(${zb})`, transformOrigin: '100% 50%'}}>{b}</div>
    </div>
  );
};

/** Barra de 180 días que se llena (70 %) y cae en escalón a 60 %. `lleno`: ya llena al empezar (bucle del cierre). */
export const EscalonP: React.FC<{y?: number; ini?: number; dur?: number; cae?: number; lleno?: boolean; h?: number; hasta?: number}> = ({y = 1110, ini = 0, dur = 1.2, cae = 1.5, lleno = false, h = 270, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = lleno ? 1 : ease(t, ini, ini + dur);
  const e = ease(t, cae, cae + 0.45);
  const h70 = h, h60 = (60 / 70) * h70;
  const bal = Math.sin(t * 2.4) * 5;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <line x1={60} y1={y} x2={950} y2={y} stroke={C.tinta} strokeWidth={6} strokeLinecap="round" />
      <rect x={60} y={y - h70} width={Math.max(0.01, 700 * k)} height={h70} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
      {k > 0.25 ? <text x={100} y={y - h70 / 2 + 28} fontFamily={F.cifra} fontWeight={800} fontSize={84} fill={C.tinta}>70 %</text> : null}
      {e > 0 ? (
        <g opacity={Math.min(1, e * 2)} transform={`translate(0 ${(1 - e) * -50})`}>
          <rect x={760} y={y - h60} width={180} height={h60} fill={C.piedra} stroke={C.tinta} strokeWidth={5} />
          <text x={850} y={y - h60 - 18} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={64} fill={C.tinta}>60 %</text>
        </g>
      ) : null}
      {e > 0 ? <path d={`M 760 ${y - h70} L 760 ${y - h60}`} stroke={C.tinta} strokeWidth={5} strokeDasharray="10 8" /> : null}
    </g>,
    s,
  );
};

/** Dos barras proporcionales (eje en 0): 1.050 € y 900 €. */
export const BarrasP: React.FC<{y?: number; hMax?: number; max?: number; en1?: number; en2?: number; hasta?: number}> = ({y = 1060, hMax = 360, max = 1200, en1 = 0.4, en2 = 3, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 5;
  const barras = [
    {cx: 280, v: 1050, en: en1, l1: 'Días 1–180:', l2: '70 % = 1.050 €', col: C.mostaza},
    {cx: 720, v: 900, en: en2, l1: 'Desde el día 181:', l2: '60 % = 900 €', col: C.piedra},
  ];
  const yTop1 = y - (1050 / max) * hMax;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <line x1={60} y1={y} x2={950} y2={y} stroke={C.tinta} strokeWidth={6} strokeLinecap="round" />
      {barras.map((b, i) => {
        const e = ease(t, b.en, b.en + 0.3);
        const k = ease(t, b.en, b.en + 0.9);
        const h = (b.v / max) * hMax * k;
        const top = y - (b.v / max) * hMax;
        return (
          <g key={i} opacity={e}>
            <rect x={b.cx - 120} y={y - h} width={240} height={h} fill={b.col} stroke={C.tinta} strokeWidth={5} />
            {k > 0.6 ? (
              <g>
                <text x={b.cx} y={top - 62} textAnchor="middle" fontFamily={F.texto} fontWeight={700} fontSize={44} fill={C.tinta}>{b.l1}</text>
                <text x={b.cx} y={top - 14} textAnchor="middle" fontFamily={F.texto} fontWeight={700} fontSize={44} fill={C.tinta}>{b.l2}</text>
              </g>
            ) : null}
          </g>
        );
      })}
    </g>,
    s,
  );
};

/** 180 casillas (30 × 6) que se resumen en la cifra "1.500 €". */
export const CalP: React.FC<{y?: number; en?: number; junta?: number; yCifra?: number; hasta?: number}> = ({y = 720, en = 0.2, junta = 2.2, yCifra = 1010, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const j = ease(t, junta, junta + 0.9);
  const cifra = ease(t, junta + 0.6, junta + 1.0);
  const bal = Math.sin(t * 2.4) * 4;
  const cells = [];
  for (let n = 0; n < 180; n++) {
    const c = n % 30, r = Math.floor(n / 30);
    const e = ease(t, en + n * 0.004, en + n * 0.004 + 0.3);
    const x0 = 60 + c * 30, y0 = y + r * 30;
    const x = x0 + (540 - 14 - x0) * j, yy = y0 + (yCifra - 60 - y0) * j;
    cells.push(<rect key={n} x={x} y={yy} width={26} height={26} rx={4} fill={C.mostaza} stroke={C.tinta} strokeWidth={3} opacity={e * (1 - j * 0.9)} transform={`translate(0 ${bal})`} />);
  }
  return lienzo(
    <g>
      {cells}
      {cifra > 0 ? <text x={500} y={yCifra + 70} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={150 * (0.8 + 0.2 * cifra)} fill={C.tinta} opacity={cifra} transform={`translate(0 ${bal})`}>1.500 €</text> : null}
    </g>,
    s,
  );
};

/** Banda de prestación (suelo y techo, sin hijos) con el 1.050 € del ejemplo dentro. */
export const BandaP: React.FC<{y?: number; en?: number; pulsa?: number; hasta?: number}> = ({y = 700, en = 0.3, pulsa = 3.8, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const e = ease(t, en, en + 0.6);
  const px = (v: number) => 60 + v * 0.5;
  const p = t > pulsa ? 0.5 + 0.5 * Math.sin((t - pulsa) * 5) : 0;
  const bal = Math.sin(t * 2.4) * 4;
  return lienzo(
    <g opacity={e} transform={`translate(0 ${bal})`}>
      <line x1={60} y1={y + 80} x2={900} y2={y + 80} stroke={C.tinta} strokeWidth={5} strokeLinecap="round" />
      <rect x={px(560)} y={y} width={(1225 - 560) * 0.5 * e} height={80} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
      <rect x={px(1225) - 8} y={y - 14} width={16} height={108} fill={C.tinta} opacity={0.35 + 0.65 * p} />
      <path d={`M ${px(1050)} ${y + 6} l -16 -34 l 32 0 z`} fill={C.tinta} />
      <text x={px(1050)} y={y - 42} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={48} fill={C.tinta}>1.050 €</text>
    </g>,
    s,
  );
};

/** Tarjetas planas en cascada. */
export const TarjetasP: React.FC<{filas: string[]; y?: number; en?: number; paso?: number; tam?: number; hasta?: number}> = ({filas, y = 830, en = 0, paso = 0.45, tam = 52, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 4;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      {filas.map((f, i) => {
        const e = ease(t, en + i * paso, en + i * paso + 0.4);
        return (
          <g key={i} opacity={e} transform={`translate(${(1 - e) * -80} ${i * 108})`}>
            <rect x={60} y={y} width={880} height={92} rx={22} fill={i === 0 ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={5} />
            <text x={96} y={y + 63} fontFamily={F.texto} fontWeight={700} fontSize={tam} fill={C.tinta}>{f}</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

/** Botones SÍ / NO. */
export const BotonesP: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 860, en = 0.6, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k1 = ease(t, en, en + 0.4), k2 = ease(t, en + 0.25, en + 0.65);
  const bal = Math.sin(t * 2.4) * 6;
  const b = (x: number, txt: string, k: number, fill: string) => (
    <g transform={`translate(${x} ${y}) scale(${k || 0.001})`} opacity={k}>
      <rect x={0} y={0} width={400} height={150} rx={30} fill={fill} stroke={C.tinta} strokeWidth={6} />
      <text x={200} y={106} textAnchor="middle" fontFamily={F.titular} fontSize={96} fill={C.tinta}>{txt}</text>
    </g>
  );
  return lienzo(<g transform={`translate(0 ${bal})`}>{b(70, 'SÍ', k1, C.mostaza)}{b(520, 'NO', k2, C.crema)}</g>, s);
};

export const REGISTRO_085: Record<string, React.FC<any>> = {ganchoP: GanchoP, escalonP: EscalonP, barrasP: BarrasP, calP: CalP, bandaP: BandaP, tarjetasP: TarjetasP, botonesP: BotonesP};
