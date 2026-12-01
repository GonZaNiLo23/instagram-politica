import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * 089 (festivos 2027). Tiempos en segundos desde el inicio de la ESCENA.
 * calFest: calendario de diciembre 2027 (1 dic = miércoles), 2 filas; franja 4-8, 6 y 8 festivo, 7 mostaza.
 * barraFest: SÁB 4 · DOM 5 · LUN 6 · MAR 7 · MIÉ 8 que se enciende de uno en uno.
 * fichasFest: ocho festivos 2027 sobre la semana L-D; los del sábado se tachan.
 */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {fr, t: fr / fps};
};
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode, s: number) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const T = C.tinta;

export const CalFest: React.FC<{
  y?: number; ch?: number; cw?: number; en?: number; hasta?: number; zoom?: boolean;
  franja?: number; fest?: [number, number]; mar7?: number;
}> = ({y = 600, ch = 140, cw = 118, en = 0, hasta, zoom = false, franja = -1, fest = [-1, -1], mar7 = -1}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const cx0 = 540 - (7 * cw) / 2 - 10;
  const top0 = y + 96;
  const col = (d: number) => (d + 1) % 7;
  const fila = (d: number) => Math.floor((d + 1) / 7);
  const cen = (d: number): [number, number] => [cx0 + col(d) * cw + cw / 2, top0 + fila(d) * ch + ch / 2];
  const ent = zoom ? interpolate(t, [0, 0.6], [0.55, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.4))}) : ease(t, en, en + 0.4);
  const op = zoom ? 1 : ease(t, en, en + 0.4);
  const cel: React.ReactNode[] = [];
  for (let d = 1; d <= 12; d++) {
    const [cx, cy] = cen(d);
    const en7 = d === 7 && mar7 >= 0 && t >= mar7;
    const enF = d === 6 ? fest[0] : d === 8 ? fest[1] : -1;
    const esFest = enF >= 0 && t >= enF;
    const enFr = franja >= 0 && d >= 4 && d <= 8 && t >= franja + (d - 4) * 0.08;
    const fill = en7 ? C.mostaza : esFest || enFr ? C.turquesa : C.crema;
    const k = en7 ? 1 + 0.05 * Math.sin((t - mar7) * 6.5) : esFest ? 1 + 0.03 * Math.sin(t * 5) : 1;
    const dia = ['MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'][d - 1];
    const marca = en7 || esFest || (enFr && (d === 4 || d === 5 || d === 6 || d === 8)) || en7;
    cel.push(
      <g key={d} transform={`translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`}>
        <rect x={cx - cw / 2 + 4} y={cy - ch / 2 + 4} width={cw - 8} height={ch - 8} rx={12} fill={fill} stroke={T} strokeWidth={en7 ? 6 : 3} />
        <text x={cx} y={cy + (marca ? -4 : 16)} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={en7 ? 56 : 48} fill={T}>{d}</text>
        {marca ? <text x={cx} y={cy + 38} textAnchor="middle" fontFamily={F.titular} fontSize={30} fill={T}>{dia}</text> : null}
      </g>,
    );
  }
  return lienzo(
    <g opacity={op} transform={`translate(0 ${Math.sin(t * 2.2) * 5}) translate(540 ${y + 250}) scale(${ent}) translate(-540 ${-(y + 250)})`}>
      <text x={530} y={y + 40} textAnchor="middle" fontFamily={F.titular} fontSize={56} fill={T}>DICIEMBRE 2027</text>
      {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((l, i) => <text key={i} x={cx0 + i * cw + cw / 2} y={y + 88} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={32} fill={C.piedra}>{l}</text>)}
      {cel}
    </g>,
    s,
  );
};

export const BarraFest: React.FC<{y?: number; en?: number; hasta?: number; mar7?: number; cinco?: number}> = ({y = 900, en = 0, hasta, mar7 = -1, cinco = -1}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const dias = [['SÁB', 4], ['DOM', 5], ['LUN', 6], ['MAR', 7], ['MIÉ', 8]] as const;
  const w = 164, g = 12, x0 = 62;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${(1 - k) * 24 + Math.sin(t * 2.4) * 4})`}>
      {dias.map(([n, d], i) => {
        const cin = cinco >= 0 && t >= cinco + i * 0.15;
        const m7 = i === 3 && mar7 >= 0 && t >= mar7;
        const fill = cin ? C.turquesa : m7 ? C.mostaza : C.crema;
        const cx = x0 + i * (w + g) + w / 2, cy = y + 85;
        const pul = m7 && !cin ? 1 + 0.04 * Math.sin((t - mar7) * 7) : 1;
        return (
          <g key={n} transform={`translate(${cx} ${cy}) scale(${pul}) translate(${-cx} ${-cy})`}>
            <rect x={x0 + i * (w + g)} y={y} width={w} height={170} rx={18} fill={fill} stroke={T} strokeWidth={6} />
            <text x={cx} y={y + 64} textAnchor="middle" fontFamily={F.titular} fontSize={40} fill={T}>{n}</text>
            <text x={cx} y={y + 140} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={72} fill={T}>{d}</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

// [día, mes, columna L=0.., hueco]
const FICHAS: [string, string, number, number][] = [
  ['1', 'ENE', 4, 0], ['26', 'MAR', 4, 1], ['1', 'MAY', 5, 0], ['12', 'OCT', 1, 0],
  ['1', 'NOV', 0, 0], ['6', 'DIC', 0, 1], ['8', 'DIC', 2, 0], ['25', 'DIC', 5, 1],
];

export const FichasFest: React.FC<{
  y?: number; en?: number; hasta?: number; paso?: number; sabado?: number; ocho?: number; dos?: number;
}> = ({y = 640, en = 0, hasta, paso = 0.28, sabado = 99, ocho = 0.3, dos = 99}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const cw = 118, x0 = 70, fw = 108, fh = 140, sp = 150;
  const cxC = (c: number) => x0 + c * cw + cw / 2;
  const yBad = y + 2 * sp + 120;
  const badge = (cx: number, valor: string, etiqueta: string, color: string, e0: number) => {
    const e = ease(t, e0, e0 + 0.3);
    const pop = e < 1 ? 1 + 0.2 * Math.sin(e * Math.PI) : 1;
    return (
      <g opacity={e > 0 ? 1 : 0} transform={`translate(${cx} ${yBad}) scale(${pop * (e > 0 ? 1 : 0)}) translate(${-cx} ${-yBad})`}>
        <circle cx={cx} cy={yBad} r={64} fill={color} stroke={T} strokeWidth={6} />
        <text x={cx} y={yBad + 28} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={84} fill={T}>{valor}</text>
        <text x={cx + 84} y={yBad + 13} fontFamily={F.texto} fontWeight={700} fontSize={38} fill={T}>{etiqueta}</text>
      </g>
    );
  };
  return lienzo(
    <g>
      {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((l, i) => (
        <text key={i} x={cxC(i)} y={y - 18} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={38} fill={i === 5 && t >= sabado ? T : C.piedra}>{l}</text>
      ))}
      <line x1={x0} y1={y - 4} x2={x0 + 7 * cw} y2={y - 4} stroke={T} strokeWidth={4} opacity={0.4} />
      {FICHAS.map(([d, m, c, h], i) => {
        const a = en + i * paso;
        const e = ease(t, a, a + 0.45);
        if (e <= 0) return null;
        const sab = c === 5;
        const tach = sab && t >= sabado + h * 0.35;
        const bob = e >= 1 ? Math.sin(t * 3 + i) * 4 : 0;
        const yy = y + h * sp + (1 - e) * -260 + bob;
        const cx = cxC(c);
        const te = tach ? ease(t, sabado + h * 0.35, sabado + h * 0.35 + 0.3) : 0;
        return (
          <g key={i} opacity={Math.min(1, e * 3)}>
            <rect x={cx - fw / 2} y={yy} width={fw} height={fh} rx={14} fill={tach ? C.crema : C.turquesa} stroke={T} strokeWidth={5} />
            {te > 0 ? (
              <g stroke={C.teja} strokeWidth={5} opacity={0.8} strokeLinecap="round">
                <line x1={cx - 40} y1={yy + 14} x2={cx - 40 + 80 * te} y2={yy + 14 + 100 * te} />
                <line x1={cx + 40} y1={yy + 14} x2={cx + 40 - 80 * te} y2={yy + 14 + 100 * te} />
              </g>
            ) : null}
            <text x={cx} y={yy + 66} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={58} fill={T}>{d}</text>
            <text x={cx} y={yy + 108} textAnchor="middle" fontFamily={F.titular} fontSize={32} fill={T}>{m}</text>
          </g>
        );
      })}
      {badge(150, '8', 'no sustituibles', C.turquesa, ocho)}
      {badge(620, '2', 'en sábado', C.crema, dos)}
    </g>,
    s,
  );
};

export const REGISTRO_FESTIVOS: Record<string, React.FC<any>> = {
  calFest: CalFest, barraFest: BarraFest, fichasFest: FichasFest,
};
