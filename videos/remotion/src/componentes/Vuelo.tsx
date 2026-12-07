import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 102 (retraso de vuelo). SVG a lienzo completo; tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_102: panelV (panel de llegadas genérico: hora prevista tachada, hora nueva, pastilla RETRASADO +3:00),
 * precioV (pastilla mostaza con golpe de cifra desde el fotograma 0), anillosV (tres anillos de distancia con columna de cuantías;
 * `solo` atenúa los dos interiores), relojV (reloj con sector de horas de retraso que crece de `h0` a `h1`),
 * trayectoV (línea de vuelo con dos tramos y reloj de llegada en el último punto), balanzaV (250 € frente a documento de prueba),
 * tarjetasV (dos tarjetas: vigente / reforma con candado y calendario).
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

export const PanelV: React.FC<{x?: number; y?: number; ancho?: number; en?: number; hasta?: number; tacha?: number; nueva?: number; pastilla?: number; fondoPastilla?: string}> = ({x = 100, y = 860, ancho = 800, en = -1, hasta, tacha = 0.2, nueva = 0.8, pastilla = 1.3, fondoPastilla = C.mostaza}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.35);
  const a = ease(t, tacha, tacha + 0.5);
  const n = ease(t, nueva, nueva + 0.25);
  const p = ease(t, pastilla, pastilla + 0.3);
  const golpe = 1 + 0.25 * Math.max(0, 1 - p);
  const vivo = Math.sin(t * 5) > 0.2 ? 1 : 0.88;
  const h = 330;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.4) * 5})`}>
      <rect x={x} y={y} width={ancho} height={h} rx={26} fill={T} stroke={T} strokeWidth={6} />
      <rect x={x + 24} y={y + 22} width={ancho - 48} height={10} rx={5} fill={C.piedra} opacity={0.6} />
      <text x={x + 60} y={y + 150} fontFamily={F.cifra} fontWeight={700} fontSize={100} fill={C.crema} opacity={a > 0.95 ? 0.55 : 1}>14:00</text>
      <line x1={x + 40} y1={y + 118} x2={x + 40 + 320 * a} y2={y + 112 - 14 * a + 14} stroke={C.teja} strokeWidth={14} strokeLinecap="round" opacity={a > 0 ? 1 : 0} />
      <path d={`M${x + 395} ${y + 110} h60 m-24 -24 l24 24 l-24 24`} stroke={C.crema} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={n} />
      <g opacity={n} transform={`translate(0 ${(1 - n) * 24})`}>
        <text x={x + 490} y={y + 150} fontFamily={F.cifra} fontWeight={700} fontSize={100} fill={C.mostaza}>17:00</text>
      </g>
      <g opacity={p} transform={`translate(${x + ancho / 2} ${y + 250}) scale(${golpe})`}>
        <rect x={-340} y={-52} width={680} height={104} rx={20} fill={fondoPastilla} opacity={vivo} />
        <text x={0} y={24} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={T}>{`RETRASADO${NB}+3:00`}</text>
      </g>
    </g>, s);
};

export const PrecioV: React.FC<{texto: string; pre?: string; x?: number; y?: number; tamano?: number; en?: number; hasta?: number}> = ({texto, pre, x = 60, y = 640, tamano = 150, en = -1, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const golpe = 1 + 0.3 * Math.max(0, 1 - k) + Math.sin(t * 2.4) * 0.015;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: s, transform: `scale(${golpe})`, transformOrigin: 'left center'}}>
      <div style={{display: 'inline-block', fontFamily: F.titular, fontSize: tamano, lineHeight: 1.1, color: T, background: C.mostaza, padding: '6px 28px', borderRadius: 20, border: `8px solid ${T}`, whiteSpace: 'nowrap'}}>{pre ? <div style={{fontSize: 64, lineHeight: 1.1}}>{pre}</div> : null}{texto}</div>
    </div>
  );
};

const CX = 310, CY = 840, R1 = 90, R2 = 210, R3 = 290;
export const AnillosV: React.FC<{en?: number; hasta?: number; a?: number; b?: number; c?: number; solo?: boolean; cy?: number; columna?: boolean}> = ({en = 0, hasta, a = 0.8, b = 1.8, c = 2.8, solo = false, cy = CY, columna = true}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const ra = ease(t, a, a + 0.35), rb = ease(t, b, b + 0.35), rc = ease(t, c, c + 0.35);
  const pul = (t * 0.9) % 1;
  const dim = solo ? 0.2 : 1;
  const fill = (v: number, col: string, base: number) => ({fill: col, opacity: v * base});
  const filas = [
    {v: ra, y: cy - 190, px: CX, py: cy - 45, p: '250 €', km: 'HASTA 1.500 KM', col: C.mostaza},
    {v: rb, y: cy, px: CX + 150, py: cy, p: '400 €', km: '1.500–3.500 KM', col: C.turquesa},
    {v: rc, y: cy + 190, px: CX + 161, py: cy + 191, p: '600 €', km: '+3.500 KM', col: C.teja},
  ];
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.4) * 4})`}>
      <circle cx={CX} cy={cy} r={R3} {...fill(rc, C.teja, solo ? 0.45 : 0.35)} stroke={T} strokeWidth={solo ? 10 : 6} />
      <circle cx={CX} cy={cy} r={R2} {...fill(rb, C.turquesa, 0.45 * dim / (solo ? 1 : 1))} fillOpacity={1} opacity={rb * (solo ? 0.25 : 1)} stroke={T} strokeWidth={6} style={{fill: solo ? C.crema : '#8EC9C2'}} />
      <circle cx={CX} cy={cy} r={R1} opacity={ra * (solo ? 0.25 : 1)} stroke={T} strokeWidth={6} style={{fill: solo ? C.crema : C.mostaza}} />
      <circle cx={CX} cy={cy} r={16 + pul * 40} fill="none" stroke={T} strokeWidth={6} opacity={(1 - pul) * ra} />
      <circle cx={CX} cy={cy} r={14} fill={T} opacity={ra} />
      {columna ? filas.map((f, i) => {
        const apaga = solo && i < 2;
        const op = f.v * (apaga ? 0.2 : 1);
        return (
          <g key={i} opacity={op}>
            <line x1={f.px} y1={f.py} x2={620} y2={f.y} stroke={T} strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round" />
            <circle cx={f.px} cy={f.py} r={12} fill={T} />
            <text x={632} y={f.y + 22} fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={T}>{f.p}</text>
            <text x={632} y={f.y + 66} fontFamily={F.texto} fontWeight={700} fontSize={40} fill={T}>{f.km}</text>
          </g>
        );
      }) : null}
    </g>, s);
};

export const RelojV: React.FC<{x?: number; y?: number; r?: number; en?: number; hasta?: number; h0?: number; h1?: number; sube?: number; dur?: number}> = ({x = 790, y = 900, r = 150, en = 0, hasta, h0 = 3, h1 = 4, sube = 1.5, dur = 1.4}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.35);
  const h = h0 + (h1 - h0) * ease(t, sube, sube + dur);
  const ang = (hh: number) => (hh / 12) * Math.PI * 2 - Math.PI / 2;
  const a1 = ang(h);
  const a0 = ang(0);
  const px = x + r * Math.cos(a1), py = y + r * Math.sin(a1);
  const sx = x + r * Math.cos(a0), sy = y + r * Math.sin(a0);
  const grande = h > 6 ? 1 : 0;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.4) * 4})`}>
      <circle cx={x} cy={y} r={r} fill={C.crema} stroke={T} strokeWidth={10} />
      <path d={`M${x} ${y} L${sx} ${sy} A${r} ${r} 0 ${grande} 1 ${px} ${py} Z`} fill={C.mostaza} stroke={T} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({length: 12}, (_, i) => {
        const aa = ang(i);
        return <line key={i} x1={x + (r - 6) * Math.cos(aa)} y1={y + (r - 6) * Math.sin(aa)} x2={x + (r - 22) * Math.cos(aa)} y2={y + (r - 22) * Math.sin(aa)} stroke={T} strokeWidth={5} />;
      })}
      <line x1={x} y1={y} x2={px} y2={py} stroke={T} strokeWidth={9} strokeLinecap="round" />
      <circle cx={x} cy={y} r={11} fill={T} />
    </g>, s);
};

export const TrayectoV: React.FC<{y?: number; en?: number; hasta?: number; llega?: number}> = ({y = 820, en = 0, hasta, llega = 1.2}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.35);
  const p = ease(t, 0.15, llega);
  const xs = [140, 480, 780];
  const px = xs[0] + (xs[2] - xs[0]) * p;
  const pul = (t * 1.2) % 1;
  const fin = ease(t, llega, llega + 0.3);
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.4) * 4})`}>
      <path d={`M${xs[0]} ${y} Q${(xs[0] + xs[1]) / 2} ${y - 120} ${xs[1]} ${y}`} fill="none" stroke={T} strokeWidth={8} strokeDasharray="6 18" strokeLinecap="round" />
      <path d={`M${xs[1]} ${y} Q${(xs[1] + xs[2]) / 2} ${y - 120} ${xs[2]} ${y}`} fill="none" stroke={T} strokeWidth={8} strokeDasharray="6 18" strokeLinecap="round" />
      <circle cx={xs[0]} cy={y} r={22} fill={C.crema} stroke={T} strokeWidth={8} />
      <circle cx={xs[1]} cy={y} r={22} fill={C.crema} stroke={T} strokeWidth={8} />
      <circle cx={xs[2]} cy={y} r={26 + fin * 6} fill={C.mostaza} stroke={T} strokeWidth={8} />
      <circle cx={xs[2]} cy={y} r={30 + pul * 60} fill="none" stroke={C.teja} strokeWidth={7} opacity={fin * (1 - pul)} />
      <g transform={`translate(${px} ${y - 70 - Math.sin(p * Math.PI) * 55})`} opacity={1 - fin * 0.0}>
        <path d="M-34 8 L34 0 L-34 -12 L-20 0 Z" fill={T} />
      </g>
      <g opacity={fin} transform={`translate(${xs[2]} ${y + 170})`}>
        <circle r={78} fill={C.crema} stroke={T} strokeWidth={9} />
        <line x1={0} y1={0} x2={0} y2={-52} stroke={T} strokeWidth={9} strokeLinecap="round" />
        <line x1={0} y1={0} x2={44} y2={14} stroke={T} strokeWidth={9} strokeLinecap="round" />
        <circle r={9} fill={T} />
      </g>
    </g>, s);
};

export const BalanzaV: React.FC<{y?: number; en?: number; hasta?: number; prueba?: number}> = ({y = 760, en = 0, hasta, prueba = 1.6}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.35);
  const q = ease(t, prueba, prueba + 0.9);
  const ang = (-7 + 20 * q) * (Math.PI / 180); // + = lado derecho abajo
  const cx = 520, L = 300;
  const lx = cx - L * Math.cos(ang), ly = y + 20 - L * Math.sin(ang);
  const rx = cx + L * Math.cos(ang), ry = y + 20 + L * Math.sin(ang);
  const pan = (px: number, py: number) => `M${px - 120} ${py + 130} Q${px} ${py + 230} ${px + 120} ${py + 130} Z`;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.4) * 3})`}>
      <path d={`M${cx} ${y + 20} v${270}`} stroke={T} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${cx - 150} ${y + 290} h300`} stroke={T} strokeWidth={18} strokeLinecap="round" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={T} strokeWidth={16} strokeLinecap="round" />
      <circle cx={cx} cy={y + 20} r={20} fill={C.mostaza} stroke={T} strokeWidth={8} />
      {[[lx, ly], [rx, ry]].map(([px, py], i) => (
        <g key={i}>
          <line x1={px} y1={py} x2={px - 100} y2={py + 130} stroke={T} strokeWidth={5} />
          <line x1={px} y1={py} x2={px + 100} y2={py + 130} stroke={T} strokeWidth={5} />
          <path d={pan(px, py)} fill={i === 0 ? C.mostaza : C.crema} stroke={T} strokeWidth={8} strokeLinejoin="round" />
        </g>
      ))}
      <rect x={lx - 120} y={ly - 112} width={240} height={84} rx={18} fill={C.crema} stroke={T} strokeWidth={7} />
      <text x={lx} y={ly - 50} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={T}>250 €</text>
      <g transform={`translate(${rx} ${ry + 20})`}>
        <rect x={-48} y={-24} width={96} height={118} rx={10} fill={C.crema} stroke={T} strokeWidth={7} transform="rotate(-5)" />
        <line x1={-26} y1={8} x2={26} y2={4} stroke={T} strokeWidth={6} strokeLinecap="round" />
        <line x1={-26} y1={34} x2={26} y2={30} stroke={T} strokeWidth={6} strokeLinecap="round" />
        <line x1={-26} y1={60} x2={6} y2={57} stroke={T} strokeWidth={6} strokeLinecap="round" />
      </g>
    </g>, s);
};

export const TarjetasV: React.FC<{y?: number; en?: number; hasta?: number; segunda?: number}> = ({y = 560, en = 0, hasta, segunda = 0.9}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k1 = ease(t, en, en + 0.35);
  const k2 = ease(t, segunda, segunda + 0.35);
  const tick = ease(t, en + 0.3, en + 0.7);
  const cand = ease(t, segunda + 0.3, segunda + 0.7);
  const W = 880, H = 230, X = 40;
  return lienzo(
    <g>
      <g opacity={k1} transform={`translate(0 ${(1 - k1) * 40 + Math.sin(t * 2.4) * 4})`}>
        <rect x={X} y={y} width={W} height={H} rx={26} fill={C.crema} stroke={T} strokeWidth={8} />
        <circle cx={X + 80} cy={y + H / 2} r={46} fill={C.turquesa} stroke={T} strokeWidth={7} />
        <path d={`M${X + 60} ${y + H / 2} l16 18 l28 -36`} stroke={C.crema} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={80} strokeDashoffset={80 * (1 - tick)} />
        <text x={X + 160} y={y + 100} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={T}>Reglamento 261/2004:</text>
        <text x={X + 160} y={y + 172} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={T}>vigente</text>
      </g>
      <g opacity={k2} transform={`translate(0 ${(1 - k2) * 40 + Math.sin(t * 2.4 + 1) * 4})`}>
        <rect x={X} y={y + H + 50} width={W} height={H + 20} rx={26} fill={C.crema} stroke={T} strokeWidth={8} />
        <g transform={`translate(${X + 80} ${y + H + 50 + (H + 20) / 2})`}>
          <rect x={-46} y={-60} width={92} height={96} rx={10} fill={C.mostaza} stroke={T} strokeWidth={7} />
          <rect x={-46} y={-60} width={92} height={26} fill={T} />
          <path d="M-34 4 h68" stroke={T} strokeWidth={5} />
          <g transform="translate(26 36)" opacity={cand}>
            <path d="M-20 -10 v-14 a20 20 0 0 1 40 0 v14" fill="none" stroke={T} strokeWidth={9} />
            <rect x={-32} y={-10} width={64} height={46} rx={10} fill={C.teja} stroke={T} strokeWidth={7} />
          </g>
        </g>
        <text x={X + 160} y={y + H + 50 + 92} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={T}>Reforma: se aplica</text>
        <text x={X + 160} y={y + H + 50 + 164} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={T}>{`desde el${NB}23‑10‑2027`}</text>
      </g>
    </g>, s);
};

export const REGISTRO_102: Record<string, React.FC<any>> = {panelV: PanelV, precioV: PrecioV, anillosV: AnillosV, relojV: RelojV, trayectoV: TrayectoV, balanzaV: BalanzaV, tarjetasV: TarjetasV};
