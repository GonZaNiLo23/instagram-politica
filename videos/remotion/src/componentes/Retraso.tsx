import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 104 (tren con retraso). SVG a lienzo completo; tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_104: relojR (pastilla digital 0:00 -> 1:00 -> 1:30), billeteR (billete con tramo al 50 % y al 100 %; `parte` lo divide),
 * escaleraR (dos peldaños 25 % / 50 %, anillo UE), semaforoR (cuatro tarjetas: tres causas con aspa y una excusa tachada),
 * limiteR (señal de límite de velocidad sin cifra sobre la vía), plazoR (línea de tiempo llegada, +24 h, +3 meses).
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
const NB = ' ';

export const RelojR: React.FC<{x?: number; y?: number; ancho?: number; en?: number; hasta?: number; salta?: number; segunda?: number; ultimo?: string}> = ({x = 70, y = 900, ancho = 380, en = -1, hasta, salta = 0.5, segunda, ultimo = '1:30'}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.3);
  const d1 = t >= salta;
  const d2 = segunda !== undefined && t >= segunda;
  const txt = d2 ? ultimo : d1 ? '1:00' : '0:00';
  const golpe1 = d1 ? 1 + 0.22 * Math.max(0, 1 - (t - salta) / 0.3) : 1;
  const golpe2 = d2 ? 1 + 0.22 * Math.max(0, 1 - (t - (segunda as number)) / 0.3) : 1;
  const golpe = d2 ? golpe2 : golpe1;
  const h = 150;
  const cx = x + ancho / 2;
  const ang = (d2 ? 90 : d1 ? 0 : -90) + t * 8;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.4) * 5})`}>
      <rect x={x} y={y} width={ancho} height={h} rx={26} fill={T} />
      <g transform={`translate(${cx} ${y + h / 2}) scale(${golpe})`}>
        <text x={0} y={34} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={100} fill={d1 ? C.mostaza : C.crema}>{txt}</text>
      </g>
      <circle cx={x + ancho - 6} cy={y + 6} r={34} fill={C.crema} stroke={T} strokeWidth={6} />
      <line x1={x + ancho - 6} y1={y + 6} x2={x + ancho - 6 + 22 * Math.cos((ang * Math.PI) / 180)} y2={y + 6 + 22 * Math.sin((ang * Math.PI) / 180)} stroke={T} strokeWidth={6} strokeLinecap="round" />
    </g>, s);
};

/** Billete (rectángulo con muescas). Rellena de izquierda a derecha: `a` = en de 50 %, `b` = en de 100 %. `parte` = en de la separación de mitades. */
export const BilleteR: React.FC<{x?: number; y?: number; ancho?: number; alto?: number; en?: number; hasta?: number; a?: number; b?: number; parte?: number; etiquetaA?: string; etiquetaB?: string; golpe?: number}> = ({x = 90, y = 640, ancho = 860, alto = 140, en = -1, hasta, a, b, parte, etiquetaA = '50 %', etiquetaB = '100 %', golpe}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.35);
  const fa = a === undefined ? 0 : ease(t, a, a + 0.5);
  const fb = b === undefined ? 0 : ease(t, b, b + 0.5);
  const lleno = Math.max(fa * 0.5, fb);
  const sep = parte === undefined ? 0 : ease(t, parte, parte + 0.5) * 34;
  const g = golpe === undefined || t < golpe ? 0 : Math.max(0, 1 - (t - golpe) / 0.35);
  const w1 = ancho / 2;
  const id = `bil${x}${y}`;
  const marco = (xx: number, ww: number) => <rect x={xx} y={y} width={ww} height={alto} rx={22} fill={C.crema} stroke={T} strokeWidth={8} />;
  const mitad = !!parte;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.2) * 5})`}>
      <defs>
        <clipPath id={`${id}c`}><rect x={x} y={y} width={ancho} height={alto} rx={22} /></clipPath>
      </defs>
      {mitad ? (
        <>
          <g transform={`translate(${-sep} 0)`}>
            <rect x={x} y={y} width={w1} height={alto} rx={22} fill={C.mostaza} stroke={T} strokeWidth={8} />
            <g transform={`translate(${x + w1 / 2} ${y + alto / 2 + 22}) scale(${1 + 0.12 * g})`}>
              <text textAnchor="middle" fontFamily={F.titular} fontSize={56} fill={T}>50{NB}%</text>
            </g>
          </g>
          <g transform={`translate(${sep} 0) rotate(${sep * 0.15} ${x + w1 * 1.5} ${y + alto})`}>
            <rect x={x + w1} y={y} width={w1} height={alto} rx={22} fill={C.crema} stroke={T} strokeWidth={8} strokeDasharray="14 10" />
            <circle cx={x + ancho} cy={y + alto / 2} r={20} fill={C.crema} stroke={T} strokeWidth={8} />
          </g>
        </>
      ) : (
        <>
          {marco(x, ancho)}
          <g clipPath={`url(#${id}c)`}>
            <rect x={x} y={y} width={ancho * lleno} height={alto} fill={C.mostaza} />
          </g>
          <rect x={x} y={y} width={ancho} height={alto} rx={22} fill="none" stroke={T} strokeWidth={8} />
          <g opacity={fa > 0.5 && fb < 0.5 ? 1 : 0}>
            <text x={x + ancho * 0.25} y={y + alto / 2 + 24} textAnchor="middle" fontFamily={F.titular} fontSize={72} fill={T}>{etiquetaA}</text>
          </g>
          <g opacity={fb > 0.5 ? 1 : 0} transform={`translate(${x + ancho / 2} ${y + alto / 2 + 24}) scale(${1 + 0.25 * Math.max(0, 1 - Math.max(0, t - ((b as number) + 0.3)) / 0.3)})`}>
            <text textAnchor="middle" fontFamily={F.titular} fontSize={80} fill={T}>{etiquetaB}</text>
          </g>
        </>
      )}
      {/* muescas del billete */}
      {!mitad && <><circle cx={x} cy={y + alto / 2} r={20} fill={C.crema} stroke={T} strokeWidth={8} />
      <circle cx={x + ancho} cy={y + alto / 2} r={20} fill={C.crema} stroke={T} strokeWidth={8} /></>}
    </g>, s);
};

export const EscaleraR: React.FC<{y?: number; en?: number; hasta?: number; p1?: number; p2?: number}> = ({y = 1090, en = 0, hasta, p1 = 0.6, p2 = 2.0}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k1 = ease(t, p1, p1 + 0.45);
  const k2 = ease(t, p2, p2 + 0.45);
  const kk = ease(t, en, en + 0.3);
  const peld = (xx: number, alto: number, k: number, col: string, num: string, h: string) => (
    <g>
      <rect x={xx} y={y - alto * k} width={380} height={alto * k} fill={col} stroke={T} strokeWidth={8} rx={14} />
      <g opacity={k > 0.9 ? 1 : 0}>
        <text x={xx + 190} y={y - alto * k + 90} textAnchor="middle" fontFamily={F.titular} fontSize={80} fill={T}>{num}</text>
        <text x={xx + 190} y={y + 76} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={T}>{h}</text>
      </g>
    </g>
  );
  const estrellas = Array.from({length: 12}, (_, i) => {
    const an = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return <circle key={i} cx={Math.cos(an) * 56} cy={Math.sin(an) * 56} r={7} fill={C.mostaza} />;
  });
  return lienzo(
    <g opacity={kk} transform={`translate(0 ${Math.sin(t * 2.4) * 5})`}>
      <g transform={`translate(140 760) rotate(${t * 18})`}>
        <circle r={96} fill={T} />
        <g>{estrellas}</g>
      </g>
      {peld(110, 170, k1, C.mostaza, '25 %', '1 H')}
      {peld(520, 340, k2, C.turquesa, '50 %', '2 H')}
      <line x1={80} y1={y} x2={940} y2={y} stroke={T} strokeWidth={8} strokeLinecap="round" />
    </g>, s);
};

const IcoTormenta = () => (
  <g>
    <path d="M-60 10 a40 40 0 0 1 22 -74 a52 52 0 0 1 98 14 a34 34 0 0 1 -10 60 z" fill={C.piedra} stroke={T} strokeWidth={6} strokeLinejoin="round" />
    <path d="M6 -2 l-30 54 h22 l-12 44 l46 -64 h-24 l16 -34 z" fill={C.mostaza} stroke={T} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
const IcoViajero = () => (
  <g>
    <circle cx={0} cy={-52} r={26} fill={T} />
    <path d="M-34 70 v-86 a34 34 0 0 1 68 0 v86" fill={T} />
    <rect x={30} y={30} width={44} height={50} rx={8} fill={C.mostaza} stroke={T} strokeWidth={5} />
  </g>
);
const IcoCable = () => (
  <g>
    <path d="M-80 -20 q40 -50 70 -10" fill="none" stroke={T} strokeWidth={9} strokeLinecap="round" />
    <path d="M80 -20 q-40 -50 -70 -10" fill="none" stroke={T} strokeWidth={9} strokeLinecap="round" strokeDasharray="1 0" opacity={0} />
    <path d="M-10 -30 l12 -14 M10 -30 l-4 -22 M24 -22 l18 -8" stroke={C.mostaza} strokeWidth={8} strokeLinecap="round" />
    <path d="M24 -22 q40 20 56 70" fill="none" stroke={T} strokeWidth={9} strokeLinecap="round" />
    <path d="M-80 60 q50 -20 80 -4" fill="none" stroke={T} strokeWidth={9} strokeLinecap="round" />
  </g>
);
const IcoHuelga = () => (
  <g>
    <rect x={-8} y={-10} width={16} height={90} fill={T} />
    <rect x={-62} y={-72} width={124} height={72} rx={8} fill={C.crema} stroke={T} strokeWidth={7} />
    <path d="M-34 -50 h68 M-34 -34 h68 M-34 -18 h42" stroke={T} strokeWidth={7} strokeLinecap="round" />
  </g>
);

export const SemaforoR: React.FC<{y?: number; en?: number; hasta?: number; e1?: number; e2?: number; e3?: number; e4?: number}> = ({y = 640, en = 0, hasta, e1 = 0.8, e2 = 1.6, e3 = 2.4, e4 = 3.0}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const kk = ease(t, en, en + 0.3);
  const ancho = 200, alto = 230, sep = 20, x0 = 60;
  const tarjeta = (i: number, e: number, ico: React.ReactNode, ultima = false) => {
    const k = ease(t, e, e + 0.35);
    const x = x0 + i * (ancho + sep);
    const aspa = ease(t, e + 0.3, e + 0.55);
    const flot = Math.sin(t * 2.6 + i) * 6;
    return (
      <g key={i} opacity={k} transform={`translate(${x} ${y + (1 - k) * 40 + flot})`}>
        <rect width={ancho} height={alto} rx={22} fill={C.crema} stroke={T} strokeWidth={7} strokeDasharray={ultima ? '14 10' : undefined} />
        {!ultima && <rect x={0} y={0} width={ancho} height={22} rx={10} fill={C.teja} />}
        <g transform={`translate(${ancho / 2} ${alto / 2 + 6}) scale(0.95)`}>{ico}</g>
        {!ultima && (
          <g opacity={aspa} transform={`translate(${ancho - 14} ${alto - 8})`}>
            <circle r={34} fill={C.teja} stroke={C.crema} strokeWidth={5} />
            <path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke={C.crema} strokeWidth={9} strokeLinecap="round" />
          </g>
        )}
        {ultima && (
          <line x1={14} y1={alto - 14} x2={ancho - 14} y2={14} stroke={T} strokeWidth={12} strokeLinecap="round" opacity={aspa} />
        )}
      </g>
    );
  };
  return lienzo(
    <g opacity={kk}>
      {tarjeta(0, e1, <IcoTormenta />)}
      {tarjeta(1, e2, <IcoViajero />)}
      {tarjeta(2, e3, <IcoCable />)}
      {tarjeta(3, e4, <IcoHuelga />, true)}
    </g>, s);
};

export const LimiteR: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 900, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const aguja = -40 + 80 * (0.5 + 0.5 * Math.sin(t * 1.8));
  const pulso = 1 + 0.04 * Math.sin(t * 4);
  const dur = Array.from({length: 12}, (_, i) => i);
  const mov = (t * 90) % 90;
  return lienzo(
    <g opacity={k}>
      <g transform={`translate(780 ${y - 20}) scale(${pulso})`}>
        <rect x={-8} y={100} width={16} height={190} fill={T} />
        <circle r={120} fill={C.crema} stroke={C.teja} strokeWidth={22} />
        <path d="M-70 40 a76 76 0 0 1 140 0" fill="none" stroke={T} strokeWidth={10} strokeLinecap="round" />
        <g transform={`rotate(${aguja} 0 30)`}>
          <line x1={0} y1={30} x2={0} y2={-46} stroke={T} strokeWidth={10} strokeLinecap="round" />
        </g>
        <circle cx={0} cy={30} r={12} fill={T} />
      </g>
      <line x1={60} y1={y + 250} x2={960} y2={y + 250} stroke={T} strokeWidth={8} strokeLinecap="round" />
      <line x1={60} y1={y + 280} x2={960} y2={y + 280} stroke={T} strokeWidth={8} strokeLinecap="round" />
      {dur.map((i) => {
        const xx = 60 + i * 90 - mov + 90;
        return xx > 60 && xx < 955 ? <line key={i} x1={xx} y1={y + 244} x2={xx - 18} y2={y + 286} stroke={C.piedra} strokeWidth={10} /> : null;
      })}
    </g>, s);
};

export const PlazoR: React.FC<{y?: number; en?: number; hasta?: number; abre?: number; cierra?: number}> = ({y = 700, en = 0, hasta, abre = 1.6, cierra = 3.0}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.35);
  const xA = 160, xB = 480, xC = 790;
  const kb = ease(t, abre, abre + 0.35);
  const kc = ease(t, cierra, cierra + 0.35);
  const marcha = xA + (xC - xA) * ease(t, 0.3, cierra + 0.1);
  const banda = (xC - xB) * ease(t, abre + 0.1, cierra);
  const nodo = (x: number, kn: number, col: string) => (
    <circle cx={x} cy={y} r={28 + 4 * kn} fill={kn > 0.5 ? col : C.crema} stroke={T} strokeWidth={8} />
  );
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.4) * 5})`}>
      <line x1={xA} y1={y} x2={xC} y2={y} stroke={T} strokeWidth={10} strokeLinecap="round" />
      <rect x={xB} y={y - 26} width={banda} height={52} rx={12} fill={C.mostaza} stroke={T} strokeWidth={6} />
      {nodo(xA, 1, T)}
      {nodo(xB, kb, C.mostaza)}
      {nodo(xC, kc, C.teja)}
      {/* pin de llegada */}
      <g transform={`translate(${xA} ${y - 60})`}>
        <path d="M0 40 q-34 -40 -34 -64 a34 34 0 0 1 68 0 q0 24 -34 64 z" fill={T} />
        <circle cx={0} cy={-24} r={12} fill={C.crema} />
      </g>
      <circle cx={marcha} cy={y} r={14} fill={T} stroke={C.crema} strokeWidth={5} />
      <g opacity={kb} transform={`translate(0 ${(1 - kb) * 16})`}>
        <text x={xB} y={y + 110} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={T}>+24{NB}H</text>
      </g>
      <g opacity={kc} transform={`translate(0 ${(1 - kc) * 16})`}>
        <text x={xC - 10} y={y + 110} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={T}>+3{NB}MESES</text>
      </g>
    </g>, s);
};

export const REGISTRO_104: Record<string, React.FC<any>> = {relojR: RelojR, billeteR: BilleteR, escaleraR: EscaleraR, semaforoR: SemaforoR, limiteR: LimiteR, plazoR: PlazoR};
