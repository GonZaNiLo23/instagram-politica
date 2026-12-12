import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 112 (MEI). REGISTRO_MEI: nominaMei (nómina con línea MEI, zoom de entrada, contador 3,00→3,40 sin cifra intermedia, `cierra`), huchaMei (nómina → flecha → fondo de reserva), barraMei (1 punto partido 0,17/0,83 con 2026 en gris), escaleraMei (0,15→0,2 %). Tiempos en segundos de la ESCENA. */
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
const coma = (n: number, d = 2) => n.toFixed(d).replace('.', ',');

/** Nómina con la línea MEI. soloMEI: gancho (línea resaltada con pulso, sin cifras). valorA→valorB: salta en `salta`. cierra: se pliega desde `cierra`. */
export const NominaMei: React.FC<{y?: number; en?: number; zoom?: boolean; soloMEI?: boolean; valorA?: number; valorB?: number; salta?: number; cierra?: number; esc?: number; hasta?: number}> = ({
  y = 760, en = 0, zoom = false, soloMEI = false, valorA = 3, valorB = 3.4, salta = 1.6, cierra, esc = 1, hasta,
}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const e = ease(t, en, en + 0.5);
  const bal = Math.sin(t * 2.4) * 7;
  const z = zoom ? 0.62 + 0.38 * e : 1;
  const k = cierra !== undefined ? ease(t, cierra, cierra + 0.9) : 0;
  const alto = 400;
  const sc = z * esc;
  const pulso = 1 + Math.sin(t * 6) * 0.025;
  const sube = t >= salta;
  const pop = sube ? 1 + 0.12 * Math.max(0, 1 - (t - salta) * 5) : 1;
  const valor = sube ? valorB : valorA;
  const pliegue = 1 - 0.55 * k;
  return lienzo(
    <g transform={`translate(0 ${y + bal}) translate(440 ${alto / 2}) scale(${sc} ${sc * pliegue}) translate(-440 ${-alto / 2})`} opacity={Math.min(1, e + (zoom ? 0 : 0))}>
      <rect x={80} y={0} width={720} height={alto} rx={20} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
      <rect x={80} y={0} width={720} height={90} rx={20} fill={C.tinta} />
      <rect x={80} y={50} width={720} height={40} fill={C.tinta} />
      <text x={120} y={64} fontFamily={F.texto} fontWeight={800} fontSize={44} fill={C.crema}>NÓMINA</text>
      {[130, 330].map((dy) => <rect key={dy} x={120} y={dy} width={460} height={18} rx={9} fill={C.tinta} opacity={0.18} />)}
      <g transform={`translate(440 215) scale(${soloMEI ? pulso : 1}) translate(-440 -215)`}>
        <rect x={104} y={160} width={672} height={110} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
        <text x={136} y={236} fontFamily={F.titular} fontSize={64} fill={C.tinta}>MEI</text>
        {!soloMEI && (
          <g transform={`translate(740 236) scale(${pop}) translate(-740 -236)`}>
            <text x={740} y={236} textAnchor="end" fontFamily={F.cifra} fontWeight={800} fontSize={68} fill={C.tinta}>{`${coma(valor)} €`}</text>
          </g>
        )}
      </g>
    </g>,
    s * (1 - 0.0 * k),
  );
};

/** Nómina → flecha con monedas → fondo de reserva (hucha). */
export const HuchaMei: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 700, en = 0.1, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const e = ease(t, en, en + 0.5);
  const bal = Math.sin(t * 2.4) * 7;
  const monedas = [0, 0.33, 0.66].map((o) => ((t * 0.9 + o) % 1));
  return lienzo(
    <g transform={`translate(0 ${y + bal})`} opacity={e}>
      <rect x={80} y={0} width={300} height={330} rx={18} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
      <rect x={80} y={0} width={300} height={70} rx={18} fill={C.tinta} />
      <rect x={80} y={40} width={300} height={30} fill={C.tinta} />
      <text x={230} y={52} textAnchor="middle" fontFamily={F.texto} fontWeight={800} fontSize={40} fill={C.crema}>NÓMINA</text>
      <rect x={104} y={110} width={252} height={84} rx={12} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
      <text x={230} y={170} textAnchor="middle" fontFamily={F.titular} fontSize={56} fill={C.tinta}>MEI</text>
      <rect x={110} y={230} width={160} height={14} rx={7} fill={C.tinta} opacity={0.18} />
      <rect x={110} y={266} width={120} height={14} rx={7} fill={C.tinta} opacity={0.18} />
      <line x1={410} y1={160} x2={540} y2={160} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
      <path d="M520 130 L560 160 L520 190" fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      {monedas.map((m, i) => (
        <circle key={i} cx={404 + m * 130} cy={160 + Math.sin(m * Math.PI * 2) * 0} r={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} opacity={Math.sin(m * Math.PI)} />
      ))}
      <g transform="translate(570 20)">
        <rect x={0} y={60} width={310} height={250} rx={36} fill={C.turquesa} stroke={C.tinta} strokeWidth={7} />
        <rect x={80} y={60} width={150} height={16} rx={8} fill={C.tinta} />
        <circle cx={155} cy={190} r={62} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <text x={155} y={212} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta}>€</text>
        <rect x={40} y={308} width={50} height={22} rx={6} fill={C.tinta} />
        <rect x={220} y={308} width={50} height={22} rx={6} fill={C.tinta} />
        <circle cx={155 + 0} cy={20 + Math.sin(t * 5) * 6} r={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
      </g>
    </g>,
    s,
  );
};

/** Barra única de 1 punto (800 px) partida 0,17 / 0,83 y, detrás, 2026 (0,15 / 0,75) en gris. */
export const BarraMei: React.FC<{y?: number; en?: number; enA?: number; enB?: number; hasta?: number}> = ({y = 640, en = 0.1, enA = 0.6, enB = 1.3, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const g = ease(t, en, en + 0.5);
  const a = ease(t, enA, enA + 0.6);
  const b = ease(t, enB, enB + 0.7);
  const bal = Math.sin(t * 2.4) * 7;
  const P = 800; // px por punto
  const x0 = 80;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      {/* 2026 detrás */}
      <g opacity={g}>
        <rect x={x0} y={y + 250} width={0.15 * P} height={100} fill={C.piedra} stroke={C.tinta} strokeWidth={5} />
        <rect x={x0 + 0.15 * P} y={y + 250} width={0.75 * P} height={100} fill={C.piedra} opacity={0.55} stroke={C.tinta} strokeWidth={5} />
        <text x={x0} y={y + 400} fontFamily={F.cifra} fontWeight={800} fontSize={48} fill={C.tinta}>2026: 0,15 + 0,75</text>
      </g>
      {/* 2027 */}
      <rect x={x0} y={y + 60} width={0.17 * P * a} height={120} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
      <rect x={x0 + 0.17 * P} y={y + 60} width={0.83 * P * b} height={120} fill={C.tinta} stroke={C.tinta} strokeWidth={6} />
      <text x={x0} y={y + 30} fontFamily={F.cifra} fontWeight={800} fontSize={56} fill={C.tinta} opacity={a}>0,17 %</text>
      <text x={x0 + 0.17 * P + 0.415 * P} y={y + 140} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={56} fill={C.crema} opacity={b}>0,83 %</text>
      <text x={x0 + P} y={y + 30} textAnchor="end" fontFamily={F.cifra} fontWeight={800} fontSize={48} fill={C.tinta} opacity={b}>2027</text>
    </g>,
    s,
  );
};

/** Escalera del tipo del trabajador 2026-2029 y tramo plano 2030-2050 (eje desde 0). hi: peldaños que se iluminan [{i, en}]. */
export const EscaleraMei: React.FC<{y?: number; en?: number; paso?: number; ens?: number[]; hi?: {i: number; en: number}[]; hasta?: number}> = ({y = 1100, en = 0.2, paso = 0.55, ens, hi = [], hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const K = 1650; // px por 1 %
  const cols = [
    {x: 80, w: 130, v: 0.15, a: '2026', val: '0,15'},
    {x: 224, w: 130, v: 0.17, a: '2027', val: '0,17'},
    {x: 368, w: 130, v: 0.18, a: '2028', val: '0,18'},
    {x: 512, w: 130, v: 0.2, a: '2029', val: '0,2'},
    {x: 660, w: 280, v: 0.2, a: '2030–2050', val: '0,2'},
  ];
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <line x1={60} y1={y} x2={950} y2={y} stroke={C.tinta} strokeWidth={6} />
      {cols.map((c, i) => {
        const e0 = ens ? ens[i] : en + i * paso;
        const k = ease(t, e0, e0 + 0.5);
        const h = c.v * K * k;
        const h1 = hi.find((q) => q.i === i);
        const on = h1 && t >= h1.en;
        const pulso = on ? 1 + 0.03 * Math.sin((t - (h1 as {en: number}).en) * 7) : 1;
        return (
          <g key={i}>
            <rect x={c.x} y={y - h} width={c.w} height={h} fill={on ? C.mostaza : i === 4 ? C.piedra : C.tinta} stroke={C.tinta} strokeWidth={5} opacity={i === 0 ? 0.55 : 1} />
            <g transform={`translate(${c.x + c.w / 2} ${y - h - 16}) scale(${pulso}) translate(${-(c.x + c.w / 2)} ${-(y - h - 16)})`} opacity={k}>
              <text x={c.x + c.w / 2} y={y - h - 16} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={52} fill={C.tinta}>{c.val}</text>
            </g>
            <text x={c.x + c.w / 2} y={y + 56} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={i === 4 ? 40 : 40} fill={C.tinta} opacity={k}>{c.a}</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

export const REGISTRO_MEI: Record<string, React.FC<any>> = {nominaMei: NominaMei, huchaMei: HuchaMei, barraMei: BarraMei, escaleraMei: EscaleraMei};
