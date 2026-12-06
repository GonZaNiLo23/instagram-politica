import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 100 (pasillo de emergencia). SVG a lienzo completo; tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_100: autoviaP (vista cenital de 2/3 carriles con coches que se orillan, hueco, ambulancia y signo ?),
 * relojP (esfera de 24 h con franja 16-23 h y carretera), normaP (documento BOE con renglones que se resaltan).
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

const X0 = 150;
const W = 740;
const CW = 104;
const CH = 156;
const PITCH = 196;
const COLS = [C.piedra, C.crema, C.mostaza, C.turquesa, C.crema, C.piedra];

const Coche: React.FC<{x: number; y: number; color: string; luz?: boolean}> = ({x, y, color}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-CW / 2} y={-CH / 2} width={CW} height={CH} rx={20} fill={color} stroke={C.tinta} strokeWidth={5} />
    <rect x={-CW / 2 + 14} y={-CH / 2 + 22} width={CW - 28} height={34} rx={8} fill={C.tinta} opacity={0.75} />
    <rect x={-CW / 2 + 14} y={CH / 2 - 44} width={CW - 28} height={22} rx={8} fill={C.tinta} opacity={0.5} />
  </g>
);

export const AutoviaP: React.FC<{
  carriles?: 2 | 3; y0?: number; y1?: number; enAbre?: number; zoom?: number; amb?: number; signo?: boolean;
  flechas?: boolean; avanza?: boolean; hasta?: number;
}> = ({carriles = 2, y0 = 760, y1 = 1250, enAbre = 99, zoom = 1, amb = -1, signo = false, flechas = false, avanza = false, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, enAbre, enAbre + 0.9);
  const z = 1 + (zoom - 1) * (1 - ease(t, 0, 1.2));
  const lw = W / carriles;
  const cx = (i: number) => X0 + lw * (i + 0.5);
  // destino de cada carril al abrir el pasillo
  const dest = (i: number) => {
    if (carriles === 2) return i === 0 ? X0 + 66 : X0 + W - 66;
    return i === 0 ? X0 + 66 : i === 1 ? X0 + 2 * lw - 66 : X0 + W - 66;
  };
  const gapL = (carriles === 2 ? X0 + 66 : X0 + 66) + CW / 2 + 8;
  const gapR = (carriles === 2 ? X0 + W - 66 : X0 + 2 * lw - 66) - CW / 2 - 8;
  const gapC = (gapL + gapR) / 2;
  const filas = Math.max(2, Math.floor((y1 - y0 - 20) / PITCH));
  const off = avanza ? (t * 26) % PITCH : 0;
  const midY = (y0 + y1) / 2;
  const pulso = 0.28 + 0.12 * Math.sin(t * 5);
  const ayuda = Math.sin(t * 2.2);
  const dash = (t * 90) % 80;
  // ambulancia: sube por el hueco
  const ta = amb < 0 ? -1 : t - amb;
  const ay = ta < 0 ? 99999 : y1 + 150 - ta * 520;
  const luz = Math.floor(t * 6) % 2 === 0;
  const id = `clipP${carriles}${y0}`;
  return lienzo(
    <g transform={`translate(540 ${midY}) scale(${z}) translate(-540 ${-midY})`}>
      <defs><clipPath id={id}><rect x={X0 - 10} y={y0} width={W + 20} height={y1 - y0} /></clipPath></defs>
      <rect x={X0} y={y0} width={W} height={y1 - y0} fill={C.tinta} opacity={0.92} />
      <g clipPath={`url(#${id})`}>
        {Array.from({length: carriles - 1}).map((_, j) => (
          <line key={j} x1={X0 + lw * (j + 1)} y1={y0 - 80 + dash} x2={X0 + lw * (j + 1)} y2={y1 + 80} stroke={C.crema} strokeWidth={6} strokeDasharray="40 40" opacity={0.7 * (1 - 0.6 * k)} />
        ))}
        {k > 0 ? <rect x={gapL} y={y0} width={gapR - gapL} height={y1 - y0} fill={C.mostaza} opacity={pulso * k} /> : null}
        {Array.from({length: carriles}).map((_, i) =>
          Array.from({length: filas + 1}).map((__, r) => {
            const y = y0 + 20 + CH / 2 + r * PITCH + off - (avanza ? 0 : 0) + Math.sin(t * 2.4 + i * 1.7 + r) * 3;
            if (y > y1 + CH / 2 || y < y0 - CH / 2) return null;
            if (!avanza && r >= filas) return null;
            const x = cx(i) + (dest(i) - cx(i)) * k + Math.sin(t * 1.9 + r * 2 + i) * 2;
            return <Coche key={`${i}-${r}`} x={x} y={y} color={COLS[(i * 2 + r) % COLS.length]} />;
          }),
        )}
        {amb >= 0 ? (
          <g transform={`translate(${gapC} ${ay})`}>
            <rect x={-52} y={-110} width={104} height={220} rx={18} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
            <rect x={-40} y={-90} width={80} height={36} rx={8} fill={C.tinta} opacity={0.75} />
            <rect x={-12} y={-30} width={24} height={72} fill={C.mostaza} />
            <rect x={-36} y={-6} width={72} height={24} fill={C.mostaza} />
            <circle cx={-34} cy={-104} r={10} fill={luz ? C.turquesa : C.mostaza} />
            <circle cx={34} cy={-104} r={10} fill={luz ? C.mostaza : C.turquesa} />
          </g>
        ) : null}
        {signo ? (
          <text x={X0 + lw} y={midY + 105 * (1 + 0.06 * ayuda) * 1} textAnchor="middle" fontFamily={F.titular} fontWeight={900} fontSize={300 * (1 + 0.06 * ayuda)} fill={C.mostaza} stroke={C.tinta} strokeWidth={10} paintOrder="stroke">?</text>
        ) : null}
        {flechas && k > 0 ? (
          <g opacity={ease(t, enAbre + 0.5, enAbre + 1)}>
            <g transform={`translate(${gapC - 20} ${midY + 100 + ayuda * 6})`}>
              <line x1={0} y1={0} x2={-(gapC - gapL - 40)} y2={0} stroke={C.crema} strokeWidth={14} strokeLinecap="round" />
              <polygon points={`${-(gapC - gapL - 40) - 6},0 ${-(gapC - gapL - 40) + 30},-30 ${-(gapC - gapL - 40) + 30},30`} fill={C.crema} />
            </g>
            <g transform={`translate(${gapC + 20} ${midY + 100 + ayuda * 6})`}>
              <line x1={0} y1={0} x2={gapR - gapC - 40} y2={0} stroke={C.crema} strokeWidth={14} strokeLinecap="round" />
              <polygon points={`${gapR - gapC - 40 + 6},0 ${gapR - gapC - 40 - 30},-30 ${gapR - gapC - 40 - 30},30`} fill={C.crema} />
            </g>
          </g>
        ) : null}
      </g>
      <rect x={X0} y={y0} width={W} height={y1 - y0} fill="none" stroke={C.tinta} strokeWidth={6} />
    </g>,
    s,
  );
};

/** Esfera de 24 h con la franja 16:00-23:00 en mostaza y carretera con coches lentos debajo. */
export const RelojP: React.FC<{cx?: number; cy?: number; r?: number; en?: number; hasta?: number}> = ({cx = 540, cy = 800, r = 230, en = 0.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 1.2);
  const pt = (h: number, rr: number) => [cx + rr * Math.sin((h / 24) * 2 * Math.PI), cy - rr * Math.cos((h / 24) * 2 * Math.PI)];
  const hA = 16;
  const hB = 16 + 7 * k;
  const [ax, ay] = pt(hA, r - 12);
  const [bx, by] = pt(hB, r - 12);
  const grande = (hB - hA) / 24 > 0.5 ? 1 : 0;
  const manoH = 16 + ((t * 3) % 7);
  const [mx, my] = pt(manoH, r * 0.85);
  const yr = cy + r + 70;
  const dash = (t * 70) % 90;
  return lienzo(
    <g>
      <circle cx={cx} cy={cy} r={r} fill={C.crema} stroke={C.tinta} strokeWidth={10} />
      <path d={`M ${cx} ${cy} L ${ax} ${ay} A ${r - 12} ${r - 12} 0 ${grande} 1 ${bx} ${by} Z`} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
      {Array.from({length: 24}).map((_, h) => {
        const [x1, y1] = pt(h, r - 14);
        const [x2, y2] = pt(h, r - (h % 6 === 0 ? 40 : 26));
        return <line key={h} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.tinta} strokeWidth={h % 6 === 0 ? 8 : 4} strokeLinecap="round" />;
      })}
      <path d={`M ${cx} ${cy} L ${ax} ${ay} A ${r - 12} ${r - 12} 0 0 1 ${mx} ${my} Z`} fill={C.tinta} opacity={0.35} />
      <line x1={cx} y1={cy} x2={mx} y2={my} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={12} fill={C.tinta} />
      <text x={cx - r * 0.866 - 24} y={cy + r * 0.5 + 70} textAnchor="end" fontFamily={F.cifra} fontWeight={800} fontSize={52} fill={C.tinta}>16:00</text>
      <text x={cx - r * 0.259 - 10} y={cy - r * 0.966 - 30} textAnchor="end" fontFamily={F.cifra} fontWeight={800} fontSize={52} fill={C.tinta}>23:00</text>
      {/* carretera con coches lentos */}
      <rect x={X0} y={yr} width={W} height={150} fill={C.tinta} opacity={0.92} />
      <line x1={X0} y1={yr + 75} x2={X0 + W} y2={yr + 75} stroke={C.crema} strokeWidth={6} strokeDasharray="40 40" strokeDashoffset={-dash} opacity={0.7} />
      {[0, 1, 2, 3].map((i) => {
        const x = X0 + 60 + ((i * 170 + t * 70) % 620);
        return (
          <g key={i} transform={`translate(${x} ${yr + 75})`}>
            <rect x={-62} y={-34} width={124} height={68} rx={16} fill={COLS[i]} stroke={C.tinta} strokeWidth={5} />
            <rect x={14} y={-24} width={30} height={48} rx={6} fill={C.tinta} opacity={0.7} />
          </g>
        );
      })}
    </g>,
    s,
  );
};

/** Documento BOE con renglones; un resaltado mostaza recorre los renglones (sin texto de norma: lo dice el rótulo). */
export const NormaP: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 1000, en = 0.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.5);
  const bal = Math.sin(t * 2.4) * 6;
  const hl = Math.floor((t * 1.4) % 5);
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bal + (1 - k) * 30})`}>
      <rect x={290} y={y - 300} width={500} height={600} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
      <rect x={290} y={y - 300} width={500} height={130} fill={C.tinta} />
      <text x={540} y={y - 205} textAnchor="middle" fontFamily={F.titular} fontWeight={900} fontSize={96} fill={C.crema}>BOE</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={330} y={y - 130 + i * 78} width={420 - (i === 4 ? 150 : 0)} height={34} rx={6} fill={i === hl ? C.mostaza : C.piedra} opacity={i === hl ? 1 : 0.55} stroke={C.tinta} strokeWidth={i === hl ? 4 : 0} />
        </g>
      ))}
    </g>,
    s,
  );
};

export const REGISTRO_100: Record<string, React.FC<any>> = {autoviaP: AutoviaP, relojP: RelojP, normaP: NormaP};
