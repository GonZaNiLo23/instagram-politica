import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 110 (precio anterior de las rebajas). Tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_PRECIO: reglaPre (golpe de cifra "30" que se expande a 30 marcas; `etiqueta` escribe PRECIO ANTERIOR; `barrido` mueve una ventana;
 * `tacha` tacha la regla desde ese segundo), seriePre (precios de 30 días con eje desde 0 y casilla del menor), cajasPre (80 € tachado -> 60 €),
 * relojPre (reloj "día 1"), tiquePre (tique con check).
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
const sw = {stroke: T, strokeWidth: 6, strokeLinejoin: 'round' as const};
const TX = {fontFamily: F.titular, fill: T, textAnchor: 'middle' as const};

const X0 = 130, PASO = 26;

export const ReglaPre: React.FC<{
  y?: number; en?: number; hasta?: number; golpe?: boolean; etiqueta?: number; barrido?: boolean; tacha?: number; esc?: number;
}> = ({y = 1000, en = 0, hasta, golpe = false, etiqueta, barrido = false, tacha, esc = 1}) => {
  const {t: t0} = usa();
  const t = t0 - en;
  const s = useSalida(hasta);
  const k = golpe ? 1 : ease(t, 0, 0.5);
  const num = golpe ? 1 - ease(t, 0.55, 1.0) : 0;
  const numEsc = golpe ? 1.5 - 0.5 * ease(t, 0, 0.45) : 1;
  const ventana = barrido ? (t * 9) % 36 - 3 : -99;
  const cl = etiqueta !== undefined ? ease(t0, etiqueta, etiqueta + 1.0) : 0;
  const ta = tacha !== undefined ? ease(t0, tacha, tacha + 0.6) : 0;
  const bob = Math.sin(t0 * 3) * 5;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bob})`}>
      <g transform={`translate(540 ${y}) scale(${esc}) translate(-540 ${-y})`}>
        <rect x={X0 - 28} y={y - 30} width={30 * PASO + 40} height={120} rx={20} fill={C.crema} {...sw} opacity={golpe ? ease(t, 0.5, 0.9) : 1} />
        {Array.from({length: 30}, (_, i) => {
          const a = golpe ? 0.6 + (i / 30) * 0.7 : 0;
          const o = golpe ? ease(t, a, a + 0.2) : 1;
          const luz = barrido && i >= ventana && i < ventana + 6;
          return <rect key={i} x={X0 + i * PASO} y={luz ? y - 14 : y} width={14} height={luz ? 92 : 64 + (i % 5 === 4 ? 20 : 0)} rx={4} fill={luz || i === 29 ? C.mostaza : T} stroke={luz || i === 29 ? T : 'none'} strokeWidth={3} opacity={o} />;
        })}
        {golpe && num > 0 && (
          <g opacity={num} transform={`translate(540 ${y + 55}) scale(${numEsc})`}>
            <rect x={-150} y={-120} width={300} height={170} rx={24} fill={C.mostaza} {...sw} />
            <text x={0} y={25} {...TX} fontSize={140}>30</text>
          </g>
        )}
        {ta > 0 && (
          <g>
            <path d={`M${X0 - 10} ${y - 20} L${X0 - 10 + (30 * PASO + 10) * ta} ${y - 20 + 110 * ta}`} stroke={C.teja} strokeWidth={14} strokeLinecap="round" />
            <path d={`M${X0 - 10} ${y + 90} L${X0 - 10 + (30 * PASO + 10) * ta} ${y + 90 - 110 * ta}`} stroke={C.teja} strokeWidth={14} strokeLinecap="round" />
          </g>
        )}
      </g>
      {etiqueta !== undefined && (
        <g>
          <clipPath id="cl-pre"><rect x={60} y={y + 80} width={960 * cl} height={120} /></clipPath>
          <g clipPath="url(#cl-pre)"><text x={500} y={y + 150} {...TX} fontSize={64}>PRECIO ANTERIOR</text></g>
        </g>
      )}
    </g>,
    s,
  );
};

export const SeriePre: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 1010, en = 0, hasta}) => {
  const {t: t0} = usa();
  const t = t0 - en;
  const s = useSalida(hasta);
  const xs = [200, 420, 640, 850];
  const vs = [100, 90, 80, 90];
  const K = 2.0;
  const py = (v: number) => y - v * K;
  const pts = xs.map((x, i) => [x, py(vs[i])] as [number, number]);
  const prog = ease(t, 0.2, 2.0) * 3;
  const aparece = (i: number) => (prog >= i - 0.02 ? 1 : 0);
  // longitud parcial de la polilínea
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i <= 3; i++) {
    const f = Math.max(0, Math.min(1, prog - (i - 1)));
    if (f <= 0) break;
    d += ` L${pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f} ${pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f}`;
  }
  const luz = ease(t, 2.3, 2.7);
  const baja = ease(t, 2.9, 3.5);
  const caja = ease(t, 3.3, 3.8);
  const pulso = 1 + Math.sin(t * 8) * 0.12 * luz;
  return lienzo(
    <g>
      <path d={`M90 ${y} L900 ${y}`} stroke={T} strokeWidth={5} strokeLinecap="round" />
      <path d={`M90 ${y} L90 ${y - 300}`} stroke={T} strokeWidth={5} strokeLinecap="round" />
      <path d={d} stroke={T} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(([x, yy], i) => (
        <g key={i} opacity={aparece(i)}>
          <circle cx={x} cy={yy} r={i === 2 ? 14 + 12 * luz : 14} fill={i === 2 && luz > 0.5 ? C.mostaza : T} stroke={T} strokeWidth={5} transform={i === 2 ? `translate(${x} ${yy}) scale(${pulso}) translate(${-x} ${-yy})` : undefined} />
          <text x={x} y={yy - 30} {...TX} fontSize={64}>{`${vs[i]} €`}</text>
        </g>
      ))}
      <path d={`M${pts[2][0]} ${pts[2][1] + 30} L${pts[2][0]} ${pts[2][1] + 30 + (y + 38 - pts[2][1] - 30) * baja}`} stroke={T} strokeWidth={6} strokeDasharray="12 12" opacity={baja > 0 ? 1 : 0} />
      <g opacity={caja} transform={`translate(0 ${(1 - caja) * 30})`}>
        <rect x={70} y={y + 40} width={880} height={100} rx={18} fill={C.mostaza} {...sw} />
        <text x={510} y={y + 112} {...TX} fontSize={64}>PRECIO ANTERIOR: 80 €</text>
      </g>
    </g>,
    s,
  );
};

export const CajasPre: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 900, en = 0, hasta}) => {
  const {t: t0} = usa();
  const t = t0 - en;
  const s = useSalida(hasta);
  const k = ease(t, 0, 0.5);
  const ta = ease(t, 0.9, 1.5);
  const fl = ease(t, 1.5, 2.1);
  const b = ease(t, 2.0, 2.5);
  const bob = Math.sin(t0 * 3) * 6;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bob})`}>
      <rect x={60} y={y - 150} width={860} height={340} rx={40} fill={C.crema} {...sw} />
      <g>
        <rect x={100} y={y - 110} width={320} height={260} rx={26} fill={C.crema} {...sw} />
        <text x={260} y={y + 50} {...TX} fontSize={118}>80 €</text>
        <path d={`M110 ${y + 130} L${110 + 300 * ta} ${y + 130 - 220 * ta}`} stroke={C.teja} strokeWidth={14} strokeLinecap="round" opacity={ta > 0 ? 1 : 0} />
      </g>
      <g opacity={fl}>
        <path d={`M436 ${y + 20} L${436 + 90 * fl} ${y + 20}`} stroke={T} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${500 + 0 * fl} ${y - 20} L${530} ${y + 20} L${500} ${y + 60}`} stroke={T} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={fl > 0.9 ? 1 : 0} />
      </g>
      <g transform={`translate(${590 + 160} ${y + 20}) scale(${0.6 + 0.4 * b}) translate(-160 0)`} opacity={b}>
        <rect x={-150} y={-130} width={320} height={260} rx={26} fill={C.mostaza} {...sw} />
        <text x={10} y={30} {...TX} fontSize={118}>60 €</text>
      </g>
    </g>,
    s,
  );
};

export const RelojPre: React.FC<{x?: number; y?: number; en?: number; hasta?: number}> = ({x = 270, y = 850, en = 0, hasta}) => {
  const {t: t0} = usa();
  const t = t0 - en;
  const s = useSalida(hasta);
  const k = ease(t, 0, 0.5);
  const barr = ease(t, 0.4, 2.2);
  const ang = barr * 30;
  const R = 120;
  const p = (a: number) => [Math.sin((a * Math.PI) / 180) * R, -Math.cos((a * Math.PI) / 180) * R];
  const [ex, ey] = p(ang);
  return lienzo(
    <g opacity={k} transform={`translate(${x} ${y + Math.sin(t0 * 3) * 6})`}>
      <circle r={R + 14} fill={C.crema} {...sw} />
      <path d={`M0 0 L0 ${-R} A${R} ${R} 0 0 1 ${ex} ${ey} Z`} fill={C.mostaza} />
      {Array.from({length: 12}, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return <path key={i} d={`M${Math.sin(a) * (R - 4)} ${-Math.cos(a) * (R - 4)} L${Math.sin(a) * (R + 8)} ${-Math.cos(a) * (R + 8)}`} stroke={T} strokeWidth={6} strokeLinecap="round" />;
      })}
      <path d={`M0 0 L${ex * 0.9} ${ey * 0.9}`} stroke={T} strokeWidth={10} strokeLinecap="round" />
      <circle r={12} fill={T} />
      <text x={190} y={22} fontFamily={F.titular} fontSize={72} fill={T} textAnchor="start" opacity={ease(t, 0.3, 0.8)}>día 1</text>
    </g>,
    s,
  );
};

export const TiquePre: React.FC<{x?: number; y?: number; esc?: number; en?: number; hasta?: number}> = ({x = 540, y = 850, esc = 1.4, en = 0, hasta}) => {
  const {t: t0} = usa();
  const t = t0 - en;
  const s = useSalida(hasta);
  const k = ease(t, 0, 0.4);
  const ck = ease(t, 0.8, 1.4);
  const bob = Math.sin(t0 * 3) * 7;
  const giro = Math.sin(t0 * 2) * 3;
  return lienzo(
    <g opacity={k} transform={`translate(${x} ${y + bob + (1 - k) * 60}) rotate(${giro}) scale(${esc})`}>
      <rect x={-90} y={-150} width={180} height={300} fill={C.crema} {...sw} />
      <path d="M-90 150 L-68 126 L-45 150 L-22 126 L0 150 L23 126 L46 150 L68 126 L90 150" fill={C.crema} {...sw} />
      <rect x={-60} y={-114} width={120} height={14} rx={7} fill={T} />
      <rect x={-60} y={-74} width={90} height={14} rx={7} fill={T} />
      <rect x={-60} y={-34} width={120} height={14} rx={7} fill={T} />
      <rect x={-60} y={6} width={70} height={14} rx={7} fill={T} />
      <rect x={-60} y={66} width={120} height={30} rx={8} fill={C.mostaza} />
      <g transform={`translate(100 90) scale(${ck})`} opacity={ck}>
        <circle r={62} fill={C.turquesa} {...sw} />
        <path d="M-30 4 L-8 28 L32 -22" stroke={C.crema} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </g>,
    s,
  );
};

export const REGISTRO_PRECIO: Record<string, React.FC<any>> = {
  reglaPre: ReglaPre,
  seriePre: SeriePre,
  cajasPre: CajasPre,
  relojPre: RelojPre,
  tiquePre: TiquePre,
};
