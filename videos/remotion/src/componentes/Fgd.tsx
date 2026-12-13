import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 114 (FGD). REGISTRO_FGD: golpeFgd (hucha + barra que sube hasta la línea y se agrieta), barraFgd (150.000 € = 100.000 cubierto + 50.000 fuera, 2:1), edificioFgd (edificio genérico "FGD" + 3 cuentas que se funden en una barra de 100.000 €), duoFgd (dos huchas 75.000 + 75.000), calFgd (7 casillas laborables sobre una rejilla de 20). Tiempos en segundos de la ESCENA. */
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

/** Hucha de cerdito vectorial centrada en (0,0), ancho ≈ 450. */
const Hucha: React.FC<{grieta?: number; moneda?: number}> = ({grieta = 0, moneda = 0}) => (
  <g>
    <rect x={-120} y={90} width={56} height={80} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
    <rect x={60} y={90} width={56} height={80} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
    <ellipse cx={0} cy={0} rx={190} ry={140} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
    <path d="M-60 -120 L-30 -185 L20 -128 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
    <rect x={160} y={-48} width={72} height={86} rx={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
    <circle cx={198} cy={-14} r={7} fill={C.tinta} />
    <circle cx={198} cy={14} r={7} fill={C.tinta} />
    <circle cx={110} cy={-50} r={11} fill={C.tinta} />
    <path d="M-188 -20 q-50 -10 -30 -60 q20 -30 40 0" fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
    <rect x={-50} y={-146} width={110} height={16} rx={8} fill={C.tinta} />
    {moneda > 0 && <circle cx={5} cy={-200 + moneda * 62} r={28} fill={C.crema} stroke={C.tinta} strokeWidth={6} opacity={1 - Math.max(0, moneda - 0.85) * 6} />}
    {grieta > 0 && (
      <path d="M20 -139 L-6 -90 L30 -60 L-4 -20 L26 20 L0 70" fill="none" stroke={C.tinta} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={260} strokeDashoffset={260 * (1 - grieta)} />
    )}
  </g>
);

/** Gancho: hucha a la izquierda y medidor a la derecha; la barra sube hasta la línea y se queda; la hucha se agrieta. */
export const GolpeFgd: React.FC<{y?: number; en?: number; grieta?: number; hasta?: number}> = ({y = 800, en = 0, grieta = 1.0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const sube = ease(t, en, en + 0.9);
  const g = ease(t, grieta, grieta + 0.5);
  const bal = Math.sin(t * 2.6) * 8;
  const intento = Math.max(0, Math.sin((t - grieta - 0.5) * 4)) * 34 * (t > grieta + 0.5 ? 1 : 0);
  const alto = 300, lineaY = 70;
  const nivel = alto * sube;
  const sacude = t > grieta && t < grieta + 0.6 ? Math.sin(t * 70) * 6 : 0;
  return lienzo(
    <g transform={`translate(0 ${y + bal})`}>
      <g transform={`translate(${340 + sacude} 190) rotate(${g * -3})`}><Hucha grieta={g} moneda={ease(t, 0, 0.8) * (t < 0.8 ? 1 : 0) + 0.0001} /></g>
      <rect x={720} y={0} width={100} height={alto + 90} rx={16} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
      <rect x={730} y={alto + 80 - Math.min(nivel, alto - lineaY + 10) - 0} width={80} height={Math.min(nivel, alto - lineaY + 10)} rx={8} fill={C.turquesa} />
      {intento > 0 && <rect x={730} y={lineaY + 80 - intento + 0} width={80} height={intento} fill={C.mostaza} opacity={0.5} />}
      <line x1={680} y1={lineaY + 80} x2={860} y2={lineaY + 80} stroke={C.tinta} strokeWidth={9} strokeLinecap="round" strokeDasharray="22 12" />
    </g>,
    s,
  );
};

/** 150.000 € en una barra proporcional: 100.000 cubierto (verde) + 50.000 fuera (gris). */
export const BarraFgd: React.FC<{y?: number; en?: number; fueraEn?: number; hasta?: number}> = ({y = 800, en = 0.1, fueraEn = 1.6, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const x0 = 90, w100 = 520, w50 = 260, h = 150;
  const a = ease(t, en, en + 0.8);
  const b = ease(t, fueraEn, fueraEn + 0.7);
  const ta = ease(t, en + 0.7, en + 1.0);
  const tb = ease(t, fueraEn + 0.6, fueraEn + 0.9);
  const bal = Math.sin(t * 2.4) * 7;
  const pulso = 1 + Math.sin(t * 5) * 0.018;
  return lienzo(
    <g transform={`translate(0 ${y + bal})`}>
      <rect x={x0} y={0} width={w100 * a} height={h} rx={14} fill={C.turquesa} stroke={C.tinta} strokeWidth={7} />
      <text x={x0 + w100 / 2} y={h / 2 + 22} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.crema} opacity={ta} transform={`translate(${(x0 + w100 / 2) * (1 - pulso)} 0) scale(${pulso} 1)`}>CUBIERTO</text>
      <rect x={x0 + w100} y={0} width={w50 * b} height={h} rx={14} fill={C.piedra} stroke={C.tinta} strokeWidth={7} />
      <text x={x0 + w100 + w50 / 2} y={h / 2 + 22} textAnchor="middle" fontFamily={F.titular} fontSize={60} fill={C.tinta} opacity={tb}>FUERA</text>
      <line x1={x0 + w100} y1={-30} x2={x0 + w100} y2={h + 30} stroke={C.tinta} strokeWidth={8} strokeDasharray="14 10" opacity={a} />
    </g>,
    s,
  );
};

/** Edificio genérico "FGD" y tres cuentas del mismo banco que se funden en una sola barra de 100.000 €. */
export const EdificioFgd: React.FC<{y?: number; en?: number; fusionEn?: number; hasta?: number}> = ({y = 640, en = 0.1, fusionEn = 3.0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const e = ease(t, en, en + 0.5);
  const f = ease(t, fusionEn, fusionEn + 0.8);
  const bal = Math.sin(t * 2.4) * 7;
  const cuentas = [0, 1, 2].map((i) => {
    const ent = ease(t, en + 0.4 + i * 0.3, en + 0.9 + i * 0.3);
    const yy = i * 100 + (1 - f) * 0 + f * (100 - i * 100);
    return (
      <g key={i} opacity={ent * (1 - f * (i === 1 ? 0 : 1) * (f > 0.98 ? 1 : 0))} transform={`translate(${(1 - ent) * -90} ${yy})`}>
        <rect x={500} y={0} width={400} height={84} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <rect x={524} y={22} width={160} height={14} rx={7} fill={C.tinta} opacity={0.2} />
        <rect x={524} y={50} width={110} height={14} rx={7} fill={C.tinta} opacity={0.2} />
        <circle cx={850} cy={42} r={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
      </g>
    );
  });
  return lienzo(
    <g transform={`translate(0 ${y + bal})`}>
      <g opacity={e} transform={`translate(0 ${(1 - e) * 40})`}>
        <path d="M60 110 L250 0 L440 110 Z" fill={C.tinta} />
        <text x={250} y={96} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.crema}>FGD</text>
        {[100, 180, 260, 340].map((x) => <rect key={x} x={x - 6} y={130} width={44} height={200} rx={8} fill={C.crema} stroke={C.tinta} strokeWidth={6} />)}
        <rect x={60} y={340} width={380} height={40} rx={8} fill={C.tinta} />
      </g>
      {cuentas}
      <g opacity={f}>
        <rect x={500} y={100} width={400} height={110} rx={14} fill={C.turquesa} stroke={C.tinta} strokeWidth={7} />
        <text x={700} y={177} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.crema}>100.000 €</text>
      </g>
    </g>,
    s,
  );
};

/** Dos huchas pequeñas, cada una con su barra de 75.000 € bajo la línea de 100.000 €, ambas en verde. */
export const DuoFgd: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 740, en = 0.1, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 7;
  const col = (x: number, d: number) => {
    const e = ease(t, en + d, en + d + 0.5);
    const b = ease(t, en + d + 0.5, en + d + 1.3);
    return (
      <g opacity={e} transform={`translate(${x} 0)`}>
        <g transform="translate(190 85) scale(0.42)"><Hucha /></g>
        <rect x={0} y={250} width={380} height={96} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={6} strokeDasharray="16 10" />
        <rect x={0} y={250} width={285 * b} height={96} rx={14} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
        <text x={190} y={410} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.tinta} opacity={b}>75.000 €</text>
        <g opacity={ease(t, en + d + 1.2, en + d + 1.5)} transform={`translate(320 298) scale(${0.8 + 0.2 * ease(t, en + d + 1.2, en + d + 1.5)})`}>
          <circle cx={0} cy={0} r={32} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
          <path d="M-14 0 L-4 11 L16 -11" fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    );
  };
  return lienzo(<g transform={`translate(0 ${y + bal})`}>{col(60, 0)}{col(500, 0.5)}</g>, s);
};

/** Rejilla de 20 días laborables; los 7 primeros se marcan uno a uno (`sieteEn`); los otros 13 aparecen en `veinteEn` ("Hasta 2018"). */
export const CalFgd: React.FC<{y?: number; en?: number; sieteEn?: number; veinteEn?: number; hasta?: number}> = ({y = 660, en = 0.1, sieteEn = 0.7, veinteEn = 4.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const e = ease(t, en, en + 0.5);
  const cw = 136, ch = 104, x0 = 480 - (5 * cw) / 2;
  const cel: React.ReactNode[] = [];
  for (let i = 0; i < 20; i++) {
    const c = i % 5, r = Math.floor(i / 5);
    const marcada = i < 7 && t >= sieteEn + i * 0.16;
    const tarde = i >= 7;
    const ap = tarde ? ease(t, veinteEn + (i - 7) * 0.07, veinteEn + (i - 7) * 0.07 + 0.3) : e;
    const pop = marcada ? 1 + 0.08 * Math.max(0, 1 - (t - sieteEn - i * 0.16) * 4) + Math.sin(t * 3 + i) * 0.015 : 1;
    cel.push(
      <g key={i} opacity={ap} transform={`translate(${x0 + c * cw + cw / 2} ${r * ch + ch / 2}) scale(${pop})`}>
        <rect x={-cw / 2 + 6} y={-ch / 2 + 6} width={cw - 12} height={ch - 12} rx={12} fill={marcada ? C.mostaza : tarde ? C.piedra : C.crema} stroke={C.tinta} strokeWidth={5} opacity={tarde ? 0.55 : 1} />
        <text x={0} y={14} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={44} fill={C.tinta}>{i + 1}</text>
      </g>,
    );
  }
  return lienzo(<g transform={`translate(0 ${y})`}>{cel}</g>, s);
};

export const REGISTRO_FGD = {
  golpeFgd: GolpeFgd, barraFgd: BarraFgd, edificioFgd: EdificioFgd, duoFgd: DuoFgd, calFgd: CalFgd,
};
