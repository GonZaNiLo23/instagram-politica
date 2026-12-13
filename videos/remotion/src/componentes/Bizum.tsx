import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 115 (Bizum y Hacienda). REGISTRO_BZ: circulosBz (TÚ→AMIGO con tic, AUTÓNOMO con ?; modo gancho|filtro|cierre), calBz (FEB 2026 + ENTIDADES→AEAT mensual), totalBz (flechas que convergen en una barra), tlBz (ABR 2025 → FEB 2026). Tiempos en segundos de la ESCENA. */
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
const VERDE = C.turquesa;

const Nodo: React.FC<{x: number; y: number; r: number; txt: string; fill?: string; col?: string; k?: number; fs?: number}> = ({x, y, r, txt, fill = C.crema, col = C.tinta, k = 1, fs = 40}) => (
  <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`} opacity={Math.min(1, k * 1.5)}>
    <circle cx={x} cy={y} r={r} fill={fill} stroke={C.tinta} strokeWidth={7} />
    <text x={x} y={y + fs * 0.36} textAnchor="middle" fontFamily={F.titular} fontSize={fs} fill={col}>{txt}</text>
  </g>
);
const Flecha: React.FC<{x1: number; x2: number; y: number; p?: number; col?: string}> = ({x1, x2, y, p = 1, col = C.tinta}) => {
  const xe = x1 + (x2 - x1) * p;
  return (
    <g opacity={Math.min(1, p * 3)}>
      <line x1={x1} y1={y} x2={xe} y2={y} stroke={col} strokeWidth={9} strokeLinecap="round" />
      <path d={`M ${xe - 26} ${y - 22} L ${xe} ${y} L ${xe - 26} ${y + 22}`} fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
const Euro: React.FC<{x: number; y: number; k?: number; fs?: number}> = ({x, y, k = 1, fs = 44}) => (
  <g opacity={k}>
    <circle cx={x} cy={y} r={34} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
    <text x={x} y={y + fs * 0.36} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={fs} fill={C.tinta}>€</text>
  </g>
);
const Tic: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 2)}>
    <circle r={38} fill={VERDE} stroke={C.tinta} strokeWidth={5} />
    <path d="M -17 2 L -5 15 L 19 -13" fill="none" stroke={C.crema} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Aspa: React.FC<{x: number; y: number; k: number; col?: string}> = ({x, y, k, col = C.teja}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 2)}>
    <path d="M -28 -28 L 28 28 M 28 -28 L -28 28" stroke={col} strokeWidth={12} strokeLinecap="round" />
  </g>
);

/** modo gancho: TÚ→AMIGO con tic y € en marcha desde el fotograma 0; aparece AUTÓNOMO con ?. filtro: particulares tachados en gris y cobro de autónomo con tic. cierre: TÚ→AMIGO con € que va y viene. */
export const CirculosBz: React.FC<{y?: number; modo?: 'gancho' | 'filtro' | 'cierre'; en?: number; hasta?: number; auto?: number}> = ({y = 900, modo = 'gancho', en = 0, hasta, auto = 0.9}) => {
  const {t: t0} = usa();
  const s = useSalida(hasta);
  const t = t0 - en;
  const bob = Math.sin(t0 * 2.6) * 8;
  const loop = (t0 * 0.8) % 1;
  if (modo === 'filtro') {
    const gris = C.piedra;
    const yB = y + 230;
    const k1 = ease(t, 0, 0.4), k2 = ease(t, 0.5, 0.9), kAs = ease(t, 0.9, 1.2);
    return lienzo(
      <g transform={`translate(0 ${bob})`}>
        <g opacity={0.8}>
          <Nodo x={170} y={y} r={85} txt="TÚ" fill={C.crema} col={gris} k={k1} fs={46} />
          <Nodo x={620} y={y} r={85} txt="AMIGO" fill={C.crema} col={gris} k={k1} fs={34} />
          <Flecha x1={270} x2={515} y={y} p={ease(t, 0.2, 0.7)} col={gris} />
          <Euro x={392} y={y} k={k1 * 0.7} />
        </g>
        <Aspa x={392} y={y} k={kAs} />
        <Nodo x={170} y={yB} r={85} txt="CLIENTE" k={k2} fs={30} />
        <Nodo x={620} y={yB} r={110} txt="AUTÓNOMO" fill={C.mostaza} k={k2} fs={27} />
        <Flecha x1={270} x2={505} y={yB} p={ease(t, 0.9, 1.4)} col={C.tinta} />
        <Euro x={392} y={yB} k={ease(t, 1.0, 1.4)} />
        <Tic x={810} y={yB} k={ease(t, 1.5, 1.9)} />
      </g>,
      s,
    );
  }
  if (modo === 'cierre') {
    return lienzo(
      <g transform={`translate(0 ${bob * 0.6})`}>
        <Nodo x={250} y={y} r={90} txt="TÚ" fs={48} />
        <Nodo x={650} y={y} r={90} txt="AMIGO" fs={36} />
        <Flecha x1={350} x2={545} y={y} />
        <Euro x={350 + 195 * loop} y={y - 70} fs={40} />
      </g>,
      s,
    );
  }
  const kT = Math.min(1, 0.7 + t * 3), kA = ease(t, 0.3, 0.7), kQ = ease(t, auto, auto + 0.4);
  const tic = ease(t, 0.5, 0.9);
  return lienzo(
    <g transform={`translate(0 ${bob})`}>
      <Nodo x={150} y={y} r={90} txt="TÚ" k={kT} fs={46} />
      <Nodo x={470} y={y} r={90} txt="AMIGO" k={kT} fs={34} />
      <Flecha x1={250} x2={365} y={y} p={Math.max(0.35, ease(t, 0, 0.5))} />
      <Euro x={250 + 115 * loop} y={y - 66} fs={38} />
      <Tic x={470 + 74} y={y - 78} k={tic} />
      <g opacity={kA}>
        <Nodo x={800} y={y} r={125} txt="AUTÓNOMO" fill={C.mostaza} k={kA} fs={30} />
        <g opacity={kQ} transform={`translate(800 ${y - 150}) scale(${0.6 + 0.4 * kQ})`}>
          <text textAnchor="middle" fontFamily={F.titular} fontSize={96} fill={C.tinta}>?</text>
        </g>
      </g>
    </g>,
    s,
  );
};

/** Calendario FEB 2026 + ENTIDADES→AEAT con un sobre/€ que viaja cada mes. */
export const CalBz: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 760, en = 0.1, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.5);
  const bob = Math.sin(t * 2.4) * 7;
  const ciclo = ((t - en) * 0.9) % 1;
  const yN = y + 330;
  return lienzo(
    <g transform={`translate(0 ${bob})`} opacity={k}>
      <rect x={110} y={y} width={300} height={260} rx={18} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
      <rect x={110} y={y} width={300} height={84} rx={18} fill={C.tinta} />
      <rect x={110} y={y + 50} width={300} height={34} fill={C.tinta} />
      <text x={260} y={y + 62} textAnchor="middle" fontFamily={F.titular} fontSize={46} fill={C.crema}>FEB 2026</text>
      {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => (
        <rect key={`${r}${c}`} x={134 + c * 52} y={y + 108 + r * 36} width={34} height={22} rx={5} fill={C.tinta} opacity={r === 0 && c === 0 ? 1 : 0.16} />
      )))}
      <Flecha x1={450} x2={610} y={y + 130} col={C.tinta} />
      <Euro x={450 + 160 * ciclo} y={y + 62} fs={38} />
      <rect x={640} y={y + 60} width={290} height={140} rx={70} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
      <text x={785} y={y + 144} textAnchor="middle" fontFamily={F.titular} fontSize={54} fill={C.tinta}>AEAT</text>
      <rect x={110} y={yN - 40} width={300} height={100} rx={50} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
      <text x={260} y={yN + 22} textAnchor="middle" fontFamily={F.titular} fontSize={34} fill={C.tinta}>ENTIDADES</text>
      <Flecha x1={430} x2={620} y={yN + 10} p={ease(t, en + 0.8, en + 1.3)} />
      <text x={785} y={yN + 22} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={46} fill={C.tinta} opacity={ease(t, en + 1.2, en + 1.6)}>CADA MES</text>
    </g>,
    s,
  );
};

/** Flechas pequeñas de cobros que convergen en una barra TOTAL DEL MES; las individuales se tachan y se apagan. */
export const TotalBz: React.FC<{y?: number; en?: number; hasta?: number; apaga?: number}> = ({y = 760, en = 0.1, hasta, apaga = 1.6}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bob = Math.sin(t * 2.4) * 7;
  const xs = [150, 300, 450, 600, 750];
  const kc = ease(t, apaga, apaga + 0.6);
  const kb = ease(t, en + 0.2, en + 0.8);
  const yBar = y + 330;
  const kEnv = ease(t, apaga + 0.5, apaga + 1.3);
  return lienzo(
    <g transform={`translate(0 ${bob})`}>
      {xs.map((x, i) => {
        const p = ease(t, en + i * 0.15, en + i * 0.15 + 0.5);
        const cx = 450 + (x - 450) * (1 - 0.8 * kb);
        return (
          <g key={i} opacity={(1 - 0.75 * kc) * Math.min(1, p * 2)}>
            <line x1={x} y1={y} x2={x + (cx - x) * 0.0} y2={y + 70 + 110 * p} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
            <path d={`M ${x - 18} ${y + 50 + 110 * p} L ${x} ${y + 76 + 110 * p} L ${x + 18} ${y + 50 + 110 * p}`} fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            <Euro x={x} y={y - 8} k={1} fs={34} />
          </g>
        );
      })}
      <g opacity={kb}>
        <rect x={90} y={yBar - 150} width={720} height={130} rx={20} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
        <text x={450} y={yBar - 66} textAnchor="middle" fontFamily={F.titular} fontSize={54} fill={C.tinta}>TOTAL DEL MES</text>
      </g>
      <Aspa x={450} y={y + 120} k={kc} />
      <g opacity={kEnv}>
        <Flecha x1={450} x2={450} y={yBar} p={0} />
        <Tic x={450} y={yBar + 40} k={kEnv} />
      </g>
    </g>,
    s,
  );
};

/** Línea de tiempo ABR 2025 (BOE) → FEB 2026 (primer envío mensual). */
export const TlBz: React.FC<{y?: number; en?: number; hasta?: number; t2?: number}> = ({y = 800, en = 0.1, hasta, t2 = 1.8}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bob = Math.sin(t * 2.4) * 6;
  const p = ease(t, en, en + 1.2);
  const k1 = ease(t, en, en + 0.4), k2 = ease(t, t2, t2 + 0.5);
  return lienzo(
    <g transform={`translate(0 ${bob})`}>
      <line x1={150} y1={y} x2={150 + 640 * p} y2={y} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(150 ${y}) scale(${k1})`}>
        <circle r={26} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
        <text x={0} y={-52} textAnchor="middle" fontFamily={F.titular} fontSize={52} fill={C.tinta}>ABR 2025</text>
        <text x={0} y={92} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={50} fill={C.tinta}>BOE</text>
      </g>
      <g transform={`translate(790 ${y}) scale(${k2})`} opacity={k2}>
        <circle r={26} fill={VERDE} stroke={C.tinta} strokeWidth={7} />
        <text x={-20} y={-52} textAnchor="middle" fontFamily={F.titular} fontSize={52} fill={C.tinta}>FEB 2026</text>
        <text x={-20} y={92} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={50} fill={C.tinta}>primer envío</text>
      </g>
    </g>,
    s,
  );
};

export const REGISTRO_BZ: Record<string, React.FC<any>> = {circulosBz: CirculosBz, calBz: CalBz, totalBz: TotalBz, tlBz: TlBz};
