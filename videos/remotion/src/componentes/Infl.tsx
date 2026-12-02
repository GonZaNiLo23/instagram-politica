import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 091 (inflación baja, precios no). SVG a lienzo completo; tiempos en segundos de la ESCENA.
 * REGISTRO_091: golpeInfl (4,9 % cae a 4,1 %), cestaInfl, ticketInfl (100 € -> ≈ 104 €), rampaInfl (4,9 vs 4,1 sobre punto de partida),
 * indiceInfl (índice nov-2025 = 100 con escalón del último mes y brecha +4,1 %), mitoInfl (tarjeta del mito).
 */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps, fr, fps};
};
const ease = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const T = (p: {x: number; y: number; s: number; w?: number; a?: string; f?: string; o?: number; fill?: string; children: React.ReactNode}) => (
  <text x={p.x} y={p.y} textAnchor={(p.a as any) ?? 'middle'} fontFamily={p.f ?? F.titular} fontWeight={p.w ?? 800} fontSize={p.s} fill={p.fill ?? C.tinta} opacity={p.o ?? 1}>{p.children}</text>
);

/** "4,9 %" con golpe desde el fotograma 0, tachado y "4,1 %" que cae con rebote. solo41: solo la cifra final (bucle del cierre). */
export const GolpeInfl: React.FC<{y?: number; cae?: number; hasta?: number; solo41?: boolean}> = ({y = 760, cae = 0.8, hasta, solo41 = false}) => {
  const {t, fr, fps} = usa();
  const s = useSalida(hasta);
  const k0 = spring({frame: fr, fps, config: {damping: 8, stiffness: 170}, from: 1.25, to: 1});
  const k1 = spring({frame: fr - Math.round(cae * fps), fps, config: {damping: 8, stiffness: 150, mass: 0.8}});
  const tacha = ease(t, cae - 0.1, cae + 0.2);
  const bal = Math.sin(t * 2.2) * 5;
  const vis1 = solo41 || fr >= Math.round(cae * fps);
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      {!solo41 ? (
        <g transform={`translate(250 ${y + 70}) scale(${k0}) translate(-250 -70)`} opacity={1 - 0.45 * tacha}>
          <T x={250} y={110} s={130} fill={C.piedra}>4,9 %</T>
          <line x1={70} y1={62} x2={70 + 360 * tacha} y2={62} stroke={C.teja} strokeWidth={14} strokeLinecap="round" />
        </g>
      ) : null}
      {vis1 ? (
        <g transform={`translate(${solo41 ? 540 : 730} ${y + 60 + (1 - Math.min(k1, 1.2)) * -240}) scale(${solo41 ? 1 : 0.95 + 0.05 * k1})`}>
          <rect x={-190} y={-100} width={380} height={180} rx={30} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
          <T x={0} y={40} s={132}>4,1 %</T>
        </g>
      ) : null}
    </g>,
    s,
  );
};

/** Cesta con moneda de euro; entra con pop. */
export const CestaInfl: React.FC<{x?: number; y?: number; esc?: number; en?: number; hasta?: number}> = ({x = 540, y = 1000, esc = 1, en = 1.2, hasta}) => {
  const {t, fr, fps} = usa();
  const s = useSalida(hasta);
  const k = fr >= Math.round(en * fps) ? spring({frame: fr - Math.round(en * fps), fps, config: {damping: 9, stiffness: 150}}) : 0;
  const bal = Math.sin(t * 2.6) * 6;
  return lienzo(
    <g transform={`translate(${x} ${y + bal}) scale(${esc * k})`}>
      <path d="M-120 -40 Q0 -170 120 -40" fill="none" stroke={C.tinta} strokeWidth={12} strokeLinecap="round" />
      <path d="M-170 -40 H170 L135 130 H-135 Z" fill={C.turquesa} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
      {[-70, 0, 70].map((dx) => <line key={dx} x1={dx} y1={-20} x2={dx * 0.8} y2={110} stroke={C.tinta} strokeWidth={6} opacity={0.5} />)}
      <circle cx={0} cy={-120} r={62} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
      <T x={0} y={-98} s={72}>€</T>
    </g>,
    s,
  );
};

/** Ticket de caja: 100 € que pasa a ≈ 104 € con golpe en `cambio` (sin cifras intermedias) y flecha ascendente. */
export const TicketInfl: React.FC<{y?: number; cambio?: number; hasta?: number}> = ({y = 640, cambio = 3.4, hasta}) => {
  const {t, fr, fps} = usa();
  const s = useSalida(hasta);
  const ent = spring({frame: fr, fps, config: {damping: 11, stiffness: 150}});
  const pop = fr >= Math.round(cambio * fps) ? spring({frame: fr - Math.round(cambio * fps), fps, config: {damping: 8, stiffness: 170}, from: 1.35, to: 1}) : 1;
  const despues = fr >= Math.round(cambio * fps);
  const bal = Math.sin(t * 2.3) * 7;
  const kF = ease(t, cambio + 0.1, cambio + 0.6);
  const zig = Array.from({length: 11}).map((_, i) => `${200 + i * 60},${y + 520 + (i % 2 ? 0 : 36)}`).join(' ');
  return lienzo(
    <g transform={`translate(0 ${bal}) translate(540 ${y + 260}) scale(${ent}) translate(-540 ${-(y + 260)})`}>
      <polygon points={`200,${y} 860,${y} 860,${y + 520} ${zig.split(' ').reverse().join(' ')} 200,${y + 520}`} fill={C.crema} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
      <T x={290} y={y + 100} s={64} a="start" f={F.cifra} w={700}>COMPRA</T>
      {[0, 1, 2].map((i) => <line key={i} x1={290} y1={y + 150 + i * 36} x2={770} y2={y + 150 + i * 36} stroke={C.piedra} strokeWidth={8} strokeDasharray="14 12" />)}
      <g transform={`translate(530 ${y + 360}) scale(${pop}) translate(-530 -${y + 360})`}>
        <T x={530} y={y + 400} s={despues ? 150 : 170} f={F.cifra} w={800} fill={despues ? C.teja : C.tinta}>{despues ? '≈ 104 €' : '100 €'}</T>
      </g>
      <g opacity={kF} transform={`translate(0 ${(1 - kF) * 30})`}>
        <path d={`M790 ${y + 330} V${y + 250}`} stroke={C.teja} strokeWidth={14} strokeLinecap="round" />
        <path d={`M760 ${y + 275} L790 ${y + 235} L820 ${y + 275}`} fill="none" stroke={C.teja} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>,
    s,
  );
};

/** Dos rampas desde el mismo punto de partida: 4,9 % (gris) y 4,1 % (mostaza); ambas quedan por encima de la línea de partida. */
export const RampaInfl: React.FC<{y?: number; en?: number; nueva?: number; hasta?: number}> = ({y = 1080, en = 0.2, nueva = 3.0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const x0 = 130, x1 = 800, esc = 70;
  const kA = ease(t, en, en + 1.4);
  const kB = ease(t, nueva, nueva + 1.2);
  const yA = y - 4.9 * esc, yB = y - 4.1 * esc;
  const bal = Math.sin(t * 2.4) * 4;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <line x1={x0} y1={y} x2={x1 + 60} y2={y} stroke={C.tinta} strokeWidth={6} strokeDasharray="6 14" strokeLinecap="round" />
      <circle cx={x0} cy={y} r={16} fill={C.tinta} />
      <line x1={x0} y1={y} x2={x0 + (x1 - x0) * kA} y2={y + (yA - y) * kA} stroke={C.piedra} strokeWidth={18} strokeLinecap="round" />
      <T x={x1} y={yA - 26} s={72} a="end" fill={C.piedra} o={kA}>4,9 %</T>
      <line x1={x0} y1={y} x2={x0 + (x1 - x0) * kB} y2={y + (yB - y) * kB} stroke={C.mostaza} strokeWidth={22} strokeLinecap="round" />
      <T x={x1} y={yB + 170} s={72} a="end" o={kB}>4,1 %</T>
    </g>,
    s,
  );
};

/** Índice de precios nov-2025 = 100: sube hasta octubre, escalón del último mes y brecha final +4,1 % sobre 100. */
export const IndiceInfl: React.FC<{y?: number; en?: number; baja?: number; brecha?: number; hasta?: number}> = ({y = 880, en = 0.1, baja = 1.0, brecha = 4.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const esc = 55;
  const xs = 120, xo = 430, xn = 560;
  const yO = y - 4.73 * esc, yN = y - 4.1 * esc;
  const kU = ease(t, en, en + 0.8);
  const kD = ease(t, baja, baja + 0.5);
  const kB = ease(t, brecha, brecha + 0.5);
  const bal = Math.sin(t * 2.4) * 4;
  const xp = xs + (xo - xs) * kU;
  const yp = y + (yO - y) * kU;
  const xe = xo + (xn - xo) * kD;
  const ye = yO + (yN - yO) * kD;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <line x1={xs - 30} y1={y} x2={xn + 40} y2={y} stroke={C.tinta} strokeWidth={5} strokeDasharray="6 12" strokeLinecap="round" />
      <path d={`M100 ${y - 150} V${y - 120} l-14 10 l28 14 l-28 14 l14 10 V${y}`} fill="none" stroke={C.tinta} strokeWidth={5} strokeLinejoin="round" />
      <T x={xs} y={y + 48} s={40} a="start" w={700} f={F.cifra}>NOV-2025</T>
      <T x={xn + 20} y={y + 48} s={40} a="end" w={700} f={F.cifra} o={kD}>NOV-2026</T>
      <T x={xs - 10} y={y - 24} s={44} a="end" w={700} f={F.cifra} o={kU}>100</T>
      <polyline points={`${xs},${y} ${xp},${yp}`} fill="none" stroke={C.tinta} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      {kD > 0 ? <polyline points={`${xo},${yO} ${xe},${ye}`} fill="none" stroke={C.turquesa} strokeWidth={16} strokeLinecap="round" /> : null}
      <circle cx={xs} cy={y} r={14} fill={C.tinta} />
      {kD >= 1 ? <circle cx={xn} cy={yN} r={18} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} /> : null}
      {kD > 0.2 ? <T x={xn - 6} y={yN - 36} s={48} a="end" w={800} f={F.cifra} o={kD}>≈ 104,1</T> : null}
      <g opacity={kB}>
        <path d={`M${xn + 70} ${y} H${xn + 90} V${yN} H${xn + 70}`} fill="none" stroke={C.teja} strokeWidth={8} strokeLinejoin="round" />
        <T x={xn + 110} y={(y + yN) / 2 + 24} s={72} a="start" fill={C.tinta}>+4,1 %</T>
      </g>
    </g>,
    s,
  );
};

/** Tarjeta del mito (el sello MITO lo pone la escena con selloTexto). */
export const MitoInfl: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 1020, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.35);
  return (
    <div style={{position: 'absolute', left: 60, top: y, width: 840, opacity: k * s, transform: `translateY(${(1 - k) * 40}px)`, background: C.crema, border: `8px solid ${C.tinta}`, borderRadius: 24, padding: '14px 24px', boxShadow: '0 10px 0 rgba(20,33,61,0.25)'}}>
      <div style={{fontFamily: F.titular, fontSize: 64, lineHeight: 1.15, color: C.tinta}}>Baja inflación = precios más baratos</div>
    </div>
  );
};

export const REGISTRO_091: Record<string, React.FC<any>> = {golpeInfl: GolpeInfl, cestaInfl: CestaInfl, ticketInfl: TicketInfl, rampaInfl: RampaInfl, indiceInfl: IndiceInfl, mitoInfl: MitoInfl};
