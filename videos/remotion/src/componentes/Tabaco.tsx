import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 098 (precios del tabaco). SVG a lienzo completo; `en` en segundos desde el inicio de la ESCENA.
 * REGISTRO_098: cajetillaT (cajetilla genérica sin marca, con precio opcional), escaleraT (dos cajetillas en escalones),
 * fabricaT (fábrica → flecha → documento BOE), barraImpT (barra 0-4,60 € con tramo de 3,80 €).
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

/** Cajetilla plana sin marca ni logo: cuerpo, tapa y banda central. Origen (0,0) = centro de la base. */
const Pack: React.FC<{w: number; h: number; color: string; precio?: string; tam?: number}> = ({w, h, color, precio, tam = 64}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke={C.tinta} strokeWidth={6} />
    <rect x={-w / 2} y={-h} width={w} height={h * 0.22} fill={C.tinta} opacity={0.25} stroke={C.tinta} strokeWidth={6} />
    <rect x={-w / 2 + 14} y={-h * 0.62} width={w - 28} height={h * 0.34} fill={C.crema} stroke={C.tinta} strokeWidth={4} />
    {precio ? (
      <text x={0} y={-h * 0.62 + h * 0.34 * 0.5 + tam * 0.34} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={tam} fill={C.tinta}>{precio}</text>
    ) : null}
  </g>
);

export const CajetillaT: React.FC<{x?: number; y?: number; w?: number; h?: number; en?: number; hasta?: number; color?: string; precio?: string}> = ({
  x = 540, y = 1060, w = 380, h = 520, en = -1, hasta, color = C.mostaza, precio,
}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.4);
  const bal = Math.sin(t * 2.6) * 10;
  const giro = Math.sin(t * 1.8) * 3;
  const esc = en < 0 ? 1 + 0.05 * Math.sin(t * 3.2) : 0.7 + 0.3 * k;
  return lienzo(
    <g opacity={k} transform={`translate(${x} ${y + bal}) rotate(${giro}) scale(${esc})`}>
      <Pack w={w} h={h} color={color} precio={precio} />
    </g>,
    s,
  );
};

/** Dos cajetillas sobre escalones (izquierda barata, derecha cara), precios sobre la cara de cada una. */
export const EscaleraT: React.FC<{base?: number; enB?: number; enA?: number; hasta?: number}> = ({base = 1090, enB = 0.2, enA = 3.4, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const kb = ease(t, enB, enB + 0.5);
  const ka = ease(t, enA, enA + 0.5);
  const bal = Math.sin(t * 2.4) * 6;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <g opacity={kb}>
        <rect x={140} y={base - 40 + (1 - kb) * 40} width={320} height={40} fill={C.piedra} stroke={C.tinta} strokeWidth={5} />
        <g transform={`translate(300 ${base - 40 + (1 - kb) * 40})`}><Pack w={300} h={210} color={C.piedra} precio="4,60 €" /></g>
      </g>
      <g opacity={ka}>
        <rect x={540} y={base - 120 + (1 - ka) * 60} width={320} height={120} fill={C.piedra} stroke={C.tinta} strokeWidth={5} />
        <g transform={`translate(700 ${base - 120 + (1 - ka) * 60})`}><Pack w={300} h={210} color={C.mostaza} precio="10,75 €" /></g>
      </g>
    </g>,
    s,
  );
};

/** Fábrica → flecha → documento BOE. Fases por `en` (fábrica), `enF` (flecha), `enD` (documento). */
export const FabricaT: React.FC<{y?: number; en?: number; enF?: number; enD?: number; hasta?: number}> = ({y = 1080, en = 0.2, enF = 2.6, enD = 3.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.5);
  const kf = ease(t, enF, enF + 0.5);
  const kd = ease(t, enD, enD + 0.5);
  const bal = Math.sin(t * 2.4) * 6;
  const humo = (t * 40) % 60;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <g opacity={k}>
        <rect x={90} y={y - 200} width={300} height={200} fill={C.piedra} stroke={C.tinta} strokeWidth={6} />
        <rect x={120} y={y - 330} width={56} height={130} fill={C.piedra} stroke={C.tinta} strokeWidth={6} />
        <rect x={220} y={y - 280} width={56} height={80} fill={C.piedra} stroke={C.tinta} strokeWidth={6} />
        {[0, 1].map((i) => (
          <circle key={i} cx={148 + ((humo + i * 30) % 60) * 0.6} cy={y - 350 - ((humo + i * 30) % 60)} r={18 + i * 4} fill={C.crema} stroke={C.tinta} strokeWidth={4} opacity={1 - ((humo + i * 30) % 60) / 70} />
        ))}
        {[0, 1, 2].map((i) => (<rect key={i} x={120 + i * 85} y={y - 130} width={50} height={70} fill={C.crema} stroke={C.tinta} strokeWidth={4} />))}
      </g>
      <g opacity={kf}>
        <line x1={420} y1={y - 100} x2={420 + 160 * kf} y2={y - 100} stroke={C.tinta} strokeWidth={10} />
        <polygon points={`${420 + 160 * kf},${y - 130} ${420 + 160 * kf + 40},${y - 100} ${420 + 160 * kf},${y - 70}`} fill={C.tinta} />
      </g>
      <g opacity={kd} transform={`translate(0 ${(1 - kd) * 30})`}>
        <rect x={650} y={y - 280} width={250} height={290} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <rect x={650} y={y - 280} width={250} height={80} fill={C.tinta} />
        <text x={775} y={y - 222} textAnchor="middle" fontFamily={F.titular} fontWeight={900} fontSize={64} fill={C.crema}>BOE</text>
        {[0, 1, 2, 3].map((i) => (<line key={i} x1={680} y1={y - 150 + i * 36} x2={870 - (i === 3 ? 70 : 0)} y2={y - 150 + i * 36} stroke={C.piedra} strokeWidth={8} />))}
      </g>
    </g>,
    s,
  );
};

/** Barra 0-4,60 € (eje en 0) con un tramo de 3,80 € (82,6 %). Cifras de los extremos desde el primer fotograma. */
export const BarraImpT: React.FC<{y?: number; enTramo?: number; hasta?: number}> = ({y = 880, enTramo = 2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const X0 = 100;
  const W = 780;
  const alto = 170;
  const kb = ease(t, 0.05, 0.6);
  const kt = ease(t, enTramo, enTramo + 0.9);
  const wt = (3.8 / 4.6) * W * kt;
  const bal = Math.sin(t * 2.4) * 6;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <rect x={X0} y={y} width={W * kb} height={alto} fill={C.piedra} stroke={C.tinta} strokeWidth={6} />
      <text x={X0} y={y + alto + 56} textAnchor="middle" fontFamily={F.texto} fontWeight={700} fontSize={44} fill={C.tinta} opacity={kb}>0 €</text>
      <text x={X0 + W} y={y + alto + 56} textAnchor="middle" fontFamily={F.texto} fontWeight={800} fontSize={44} fill={C.tinta} opacity={kb}>4,60 €</text>
      <rect x={X0} y={y} width={Math.max(0.001, wt)} height={alto} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
      <text x={X0 + (3.8 / 4.6) * W * 0.5} y={y + alto / 2 + 28} textAnchor="middle" fontFamily={F.cifra} fontWeight={800} fontSize={84} fill={C.tinta} opacity={kt}>3,80 €</text>
    </g>,
    s,
  );
};

export const REGISTRO_098: Record<string, React.FC<any>> = {cajetillaT: CajetillaT, escaleraT: EscaleraT, fabricaT: FabricaT, barraImpT: BarraImpT};
