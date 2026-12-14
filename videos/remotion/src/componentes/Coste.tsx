import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 116 (coste de empresa). REGISTRO_COSTE: nominaCoste (nómina 2.000 € → empresa con ?, o nómina con recuadro de la aportación de la empresa),
 * costeBarras (dos filas a escala común 0,26 px/€: A = lo que llega al trabajador, B = lo que paga la empresa). Tiempos en segundos de la ESCENA; en ≤ -0,5 = ya presente. */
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

/** Nómina. modo 'gancho': 2.000 € golpea y flecha hacia una empresa con "?". modo 'aporta': nómina grande con el recuadro de la aportación de la empresa resaltado. */
export const NominaCoste: React.FC<{y?: number; en?: number; modo?: 'gancho' | 'aporta'; hasta?: number}> = ({y = 840, en = 0, modo = 'gancho', hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const e = ease(t, en, en + 0.5);
  const bal = Math.sin(t * 2.4) * 7;
  if (modo === 'aporta') {
    const pulso = 1 + Math.sin(t * 6) * 0.03;
    const marca = ease(t, en + 0.5, en + 1.1);
    return lienzo(
      <g transform={`translate(0 ${y + bal})`} opacity={e}>
        <rect x={80} y={0} width={760} height={420} rx={20} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
        <rect x={80} y={0} width={760} height={90} rx={20} fill={C.tinta} />
        <rect x={80} y={50} width={760} height={40} fill={C.tinta} />
        <text x={120} y={64} fontFamily={F.texto} fontWeight={800} fontSize={44} fill={C.crema}>NÓMINA</text>
        {[120, 170].map((dy) => <rect key={dy} x={120} y={dy} width={420} height={16} rx={8} fill={C.tinta} opacity={0.18} />)}
        <g transform={`translate(460 290) scale(${pulso}) translate(-460 -290)`} opacity={marca}>
          <rect x={104} y={225} width={712} height={130} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
          <g transform="translate(150 240)">
            <rect x={0} y={20} width={80} height={80} fill={C.tinta} />
            <path d="M-8 22 L40 -10 L88 22 Z" fill={C.tinta} />
            {[0, 1, 2].flatMap((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={14 + c * 34} y={30 + r * 24} width={18} height={14} fill={C.mostaza} />))}
          </g>
          <rect x={280} y={265} width={420} height={18} rx={9} fill={C.tinta} />
          <rect x={280} y={300} width={300} height={18} rx={9} fill={C.tinta} opacity={0.6} />
          <text x={790} y={322} textAnchor="end" fontFamily={F.cifra} fontWeight={800} fontSize={64} fill={C.tinta}>+</text>
        </g>
      </g>,
      s,
    );
  }
  // gancho
  const golpe = ease(t, 0.15, 0.45);
  const pop = 1 + 0.18 * Math.max(0, 1 - Math.abs(t - 0.35) * 4) * (t < 0.7 ? 1 : 0);
  const z = 0.7 + 0.3 * e;
  const flecha = ease(t, 0.6, 1.2);
  const interr = 1 + Math.sin(t * 5) * 0.08;
  return lienzo(
    <g transform={`translate(0 ${y + bal}) translate(480 160) scale(${z}) translate(-480 -160)`} opacity={Math.max(e, 0.001)}>
      <rect x={70} y={0} width={400} height={330} rx={20} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
      <rect x={70} y={0} width={400} height={80} rx={20} fill={C.tinta} />
      <rect x={70} y={45} width={400} height={35} fill={C.tinta} />
      <text x={104} y={58} fontFamily={F.texto} fontWeight={800} fontSize={40} fill={C.crema}>NÓMINA</text>
      <g transform={`translate(270 205) scale(${pop}) translate(-270 -205)`} opacity={golpe}>
        <text x={270} y={232} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={84} fill={C.tinta}>2.000 €</text>
      </g>
      <rect x={110} y={270} width={240} height={14} rx={7} fill={C.tinta} opacity={0.18} />
      <g opacity={flecha}>
        <line x1={490} y1={165} x2={590} y2={165} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
        <path d="M570 135 L610 165 L570 195" fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g opacity={flecha} transform="translate(640 0)">
        <path d="M0 50 L125 -20 L250 50 Z" fill={C.tinta} />
        <rect x={0} y={50} width={250} height={280} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
        {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={30 + c * 72} y={80 + r * 70} width={40} height={44} fill={C.tinta} opacity={0.2} />))}
        <circle cx={125} cy={185} r={58} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} transform={`translate(125 185) scale(${interr}) translate(-125 -185)`} />
        <text x={125} y={212} textAnchor="middle" fontFamily={F.titular} fontSize={80} fill={C.tinta}>?</text>
      </g>
    </g>,
    s,
  );
};

const K = 0.26; // px por euro, común a las dos filas
const X0 = 190;
/** Filas a escala común. A (tú): 1.870 € que llegan + 130 € que cotizas (dentro de los 2.000). B (empresa): 2.000 + 472 + (110, 4, 12, 15) + accidentes (punteado). Los tiempos son de la escena. */
export const CosteBarras: React.FC<{
  y?: number; hasta?: number;
  /** fila A: 1.870 llegan + 130 cotizas (mostaza) */ tuEn?: number; sinTajada?: boolean;
  /** hueco de 743 € */ huecoEn?: number;
  /** fila B: base 2.000 */ baseEn?: number;
  /** recuadro ¿? sobre los 613 */ qEn?: number;
  /** 472 € */ gruesoEn?: number;
  /** 110, 4, 12, 15 */ restoEn?: number[];
  /** punteado de accidentes */ acciEn?: number;
}> = ({y = 870, hasta, tuEn = 9999, sinTajada = false, huecoEn = 9999, baseEn = 9999, qEn = 9999, gruesoEn = 9999, restoEn = [9999, 9999, 9999, 9999], acciEn = 9999}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const H = 90;
  const yA = y;
  const yB = y + 125;
  const w2000 = 2000 * K;
  const g = (en: number) => ease(t, en, en + 0.6);
  const aA = g(tuEn);
  const aH = g(huecoEn);
  const aB = g(baseEn);
  const aQ = ease(t, qEn, qEn + 0.4) * (1 - g(gruesoEn));
  const a472 = g(gruesoEn);
  const xs: number[] = [];
  let acum = X0 + w2000 + 472 * K;
  const vals = [110, 4, 12, 15];
  vals.forEach((v) => { xs.push(acum); acum += v * K; });
  const xAcc = acum;
  const q = 1 + Math.sin(t * 5) * 0.06;
  const hatch = (t * 20) % 24;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <defs>
        <pattern id="rayasCoste" width={24} height={24} patternUnits="userSpaceOnUse" patternTransform={`translate(${hatch} 0) rotate(45)`}>
          <rect width={24} height={24} fill={C.mostaza} />
          <rect width={9} height={24} fill={C.tinta} opacity={0.35} />
        </pattern>
      </defs>
      {/* iconos de fila */}
      <g opacity={aA}>
        <circle cx={125} cy={yA + 28} r={22} fill={C.tinta} />
        <path d={`M85 ${yA + 90} C85 ${yA + 55} 165 ${yA + 55} 165 ${yA + 90} Z`} fill={C.tinta} />
      </g>
      <g opacity={Math.max(aB, aQ)}>
        <path d={`M85 ${yB + 25} L125 ${yB - 5} L165 ${yB + 25} Z`} fill={C.tinta} />
        <rect x={90} y={yB + 25} width={70} height={65} fill={C.tinta} />
        {[0, 1].flatMap((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={100 + c * 31} y={yB + 36 + r * 26} width={16} height={14} fill={C.crema} />))}
      </g>
      {/* fila A */}
      <rect x={X0} y={yA} width={w2000} height={H} fill="none" stroke={C.tinta} strokeWidth={4} strokeDasharray="12 10" opacity={aA * 0.5} />
      <rect x={X0} y={yA} width={1870 * K * aA} height={H} fill={C.tinta} />
      {!sinTajada && <rect x={X0 + 1870 * K} y={yA} width={130 * K} height={H} fill={C.mostaza} stroke={C.tinta} strokeWidth={4} opacity={aA} />}
      {/* hueco de 743 € */}
      <rect x={X0 + 1870 * K} y={yA} width={743 * K * aH} height={H} fill="url(#rayasCoste)" stroke={C.tinta} strokeWidth={5} />
      {/* fila B */}
      <rect x={X0} y={yB} width={w2000 * aB} height={H} fill={C.piedra} stroke={C.tinta} strokeWidth={5} />
      <g opacity={aQ}>
        <rect x={X0 + w2000} y={yB} width={613 * K} height={H} fill="none" stroke={C.tinta} strokeWidth={5} strokeDasharray="12 10" />
        <text x={X0 + w2000 + (613 * K) / 2} y={yB + 66} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta} transform={`translate(0 0) scale(1)`}>{q > 1 ? '¿?' : '¿?'}</text>
      </g>
      <rect x={X0 + w2000} y={yB} width={472 * K * a472} height={H} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
      {vals.map((v, i) => (
        <rect key={i} x={xs[i]} y={yB} width={Math.max(2, v * K) * g(restoEn[i])} height={H} fill={C.tinta} stroke={C.crema} strokeWidth={1} />
      ))}
      <g opacity={g(acciEn)}>
        <rect x={xAcc + 4} y={yB} width={56} height={H} fill="none" stroke={C.tinta} strokeWidth={5} strokeDasharray="10 8" />
        <text x={xAcc + 32} y={yB + 62} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta}>?</text>
      </g>
    </g>,
    s,
  );
};

export const REGISTRO_COSTE = {nominaCoste: NominaCoste, costeBarras: CosteBarras};
