import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * 097 (referéndum de 1978: 88 % / 59 %). Tiempos en segundos desde el inicio de la ESCENA.
 * golpeRef: "¿O 59 %?" en mostaza que entra a golpe en `en`.
 * barrasRef: dos barras horizontales mismo eje (26,6 M y 15,7 M), eje desde 0.
 * rejilla100Ref: 100 casillas (10x10) que se dibujan (`dibuja`), se rellenan (59 sí, 8 no/blanco/nulo, 33 vacías),
 *   parpadean (`parpEn`), se apagan (`apagaEn`); marco que rodea las 100 y se encoge a las 67 (`encoge`);
 *   leyenda y etiquetas en la columna derecha.
 */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {fr, t: fr / fps};
};
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const T = C.tinta;

export const GolpeRef: React.FC<{y?: number; en?: number; hasta?: number; tamano?: number; x?: number}> = ({y = 560, en = 1.5, hasta, tamano = 130, x = 90}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = interpolate(t, [en, en + 0.35], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))});
  const dx = (1 - Math.min(k, 1)) * -120;
  return lienzo(
    <g opacity={Math.min(k, 1)} transform={`translate(${dx} ${Math.sin(t * 2.4) * 4})`}>
      <text x={x} y={y + tamano * 0.8} fontFamily={F.titular} fontSize={tamano} fill={C.mostaza} stroke={T} strokeWidth={7} paintOrder="stroke">¿O 59 %?</text>
    </g>,
    s,
  );
};

export const BarrasRef: React.FC<{y?: number; en?: number; hasta?: number; enA?: number; enB?: number}> = ({y = 540, en = 0, hasta, enA = 0.6, enB = 3.0}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const W = 840, X = 90, H = 120;
  const kA = ease(t, enA, enA + 0.9), kB = ease(t, enB, enB + 0.9);
  const k0 = ease(t, en, en + 0.4);
  const lab = (txt: string, yy: number, k: number) => (
    <text x={X} y={yy} fontFamily={F.titular} fontSize={64} fill={T} opacity={k}>{txt}</text>
  );
  return lienzo(
    <g opacity={k0} transform={`translate(0 ${Math.sin(t * 2.2) * 3})`}>
      {lab('26,6 M DE ELECTORES', y, ease(t, enA, enA + 0.3))}
      <rect x={X} y={y + 24} width={W} height={H} rx={14} fill="none" stroke={T} strokeWidth={4} strokeOpacity={0.25} />
      <rect x={X} y={y + 24} width={W * kA} height={H} rx={14} fill={C.piedra} stroke={T} strokeWidth={5} />
      {lab('15,7 M DIJERON SÍ', y + 290, ease(t, enB, enB + 0.3))}
      <rect x={X} y={y + 314} width={W} height={H} rx={14} fill="none" stroke={T} strokeWidth={4} strokeOpacity={0.25} />
      <rect x={X} y={y + 314} width={Math.max(0.01, (W * 15.7 / 26.6) * kB)} height={H} rx={14} fill={C.turquesa} stroke={T} strokeWidth={5} />
    </g>,
    s,
  );
};

export const Rejilla100Ref: React.FC<{
  x?: number; y?: number; paso?: number; tam?: number; en?: number; hasta?: number; dibuja?: number; fondo?: boolean;
  llenaEn?: number; llenaDur?: number; parpEn?: number; apagaEn?: number; marco?: number; encoge?: number; titulo?: boolean;
  leyenda?: number; leyendaHasta?: number; etq?: {txt: string; y: number; en: number; tam?: number}[]; cx?: number;
}> = ({x = 80, y = 540, paso = 54, tam = 46, en = 0, hasta, dibuja = 1.2, fondo = false, llenaEn = 99, llenaDur = 1.5, parpEn = 99, apagaEn = 99, marco = -99, encoge = 99, titulo = false, leyenda = -1, leyendaHasta = 99, etq = [], cx = 650}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const cel: React.ReactNode[] = [];
  for (let i = 0; i < 100; i++) {
    const c = i % 10, r = Math.floor(i / 10);
    const vis = ease(t, en + (i / 100) * dibuja, en + (i / 100) * dibuja + 0.25);
    const rell = i < 67 && t >= llenaEn + (i / 67) * llenaDur;
    const sí = i < 59;
    const vacia = i >= 67;
    let op = vis * (fondo ? 0.55 : 1);
    if (vacia && t >= parpEn) op *= 0.55 + 0.45 * Math.sin((t - parpEn) * 9) ** 2;
    if (vacia && t >= apagaEn) op *= 1 - 0.8 * ease(t, apagaEn, apagaEn + 0.5);
    const onda = fondo ? 1 + 0.12 * Math.sin(t * 3 - (c + r) * 0.6) : 1;
    const col = rell ? (sí ? C.turquesa : C.piedra) : 'none';
    cel.push(
      <rect key={i} x={x + c * paso + (paso - tam * onda) / 2} y={y + r * paso + (paso - tam * onda) / 2} width={tam * onda} height={tam * onda} rx={7} fill={col} stroke={T} strokeWidth={4} opacity={op} />,
    );
  }
  // marco: rectángulo que se encoge a las 67 que votaron (6 filas completas + 7 casillas)
  const km = marco > -90 ? ease(t, marco, marco + 0.5) : 0;
  const ke = ease(t, encoge, encoge + 0.9);
  const h1 = 10 - 4 * ke, w2 = 10 - 3 * ke, h2 = 10 - 3 * ke;
  const m = 6;
  const px = (u: number) => x + u * paso - (u === 0 ? m : -m + 2 * m * 0) ;
  const X0 = x - m, X1 = x + 10 * paso + m - 4, X2 = x + w2 * paso + m - 4;
  const Y0 = y - m, Y1 = y + h1 * paso + m - 4, Y2 = y + h2 * paso + m - 4;
  void px;
  const d = `M ${X0} ${Y0} L ${X1} ${Y0} L ${X1} ${Y1} L ${X2} ${Y1} L ${X2} ${Y2} L ${X0} ${Y2} Z`;
  const ley = leyenda >= 0 ? ease(t, leyenda, leyenda + 0.4) * (1 - ease(t, leyendaHasta, leyendaHasta + 0.3)) : 0;
  const item = (cy: number, col: string, lineas: string[], k: number) => (
    <g opacity={k}>
      <rect x={cx} y={cy - 26} width={40} height={40} rx={7} fill={col === 'none' ? 'none' : col} stroke={T} strokeWidth={4} />
      {lineas.map((l, j) => <text key={j} x={cx + 56} y={cy + 8 + j * 50} fontFamily={F.titular} fontSize={44} fill={T}>{l}</text>)}
    </g>
  );
  return lienzo(
    <g transform={`translate(0 ${Math.sin(t * 2) * 3})`}>
      {titulo ? <g opacity={ease(t, en, en + 0.4)} fontFamily={F.titular} fontSize={42} fill={T}><text x={x} y={y - 66}>100 ELECTORES DE 1978</text><text x={x} y={y - 20}>(CÁLCULO PROPIO)</text></g> : null}
      {cel}
      {marco > -90 ? <path d={d} fill="none" stroke={C.mostaza} strokeWidth={9} strokeLinejoin="round" opacity={km} /> : null}
      <g opacity={ley}>
        {item(y + 40, C.turquesa, ['SÍ'], 1)}
        {item(y + 170, C.piedra, ['NO,', 'BLANCO', 'O NULO'], 1)}
        {item(y + 400, 'none', ['NO VOTÓ'], 1)}
      </g>
      {etq.map((e, i) => (
        <text key={i} x={cx} y={e.y} fontFamily={F.cifra} fontWeight={700} fontSize={e.tam ?? 64} fill={T} opacity={ease(t, e.en, e.en + 0.3)}>{e.txt}</text>
      ))}
    </g>,
    s,
  );
};

export const REGISTRO_REFERENDUM: Record<string, React.FC<any>> = {
  golpeRef: GolpeRef, barrasRef: BarrasRef, rejilla100Ref: Rejilla100Ref,
};
