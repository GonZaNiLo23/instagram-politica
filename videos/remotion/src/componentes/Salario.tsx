import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, SEGURA} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 086 (salario mínimo vs precios). SVG a lienzo completo; `en` en segundos desde el inicio de la ESCENA.
 * REGISTRO_086: cestaS (cesta genérica de iconos con etiqueta de precio que pasa de `de` a `a`), fichasS (n fichas iguales con su cifra).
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

/** Cesta genérica (sin marcas) con etiqueta de precio: `de` hasta `cambio` s, `a` después. `y` = borde superior de la cesta. */
export const CestaS: React.FC<{y?: number; cx?: number; en?: number; cambio?: number; de?: string; a?: string; hasta?: number}> = ({y = 960, cx = 300, en = 0, cambio = 1.5, de = '100 €', a = '122 €', hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.5);
  const kc = ease(t, cambio, cambio + 0.4);
  const bob = Math.sin(t * 3) * 6;
  const pop = 1 + 0.12 * Math.sin(Math.min(1, kc) * Math.PI);
  return lienzo(
    <g opacity={k} transform={`translate(0 ${(1 - k) * 40 + bob})`}>
      {/* contenido */}
      <rect x={cx - 95} y={y - 78} width={50} height={90} rx={10} fill={C.turquesa} stroke={C.tinta} strokeWidth={5} />
      <rect x={cx - 84} y={y - 100} width={28} height={28} fill={C.crema} stroke={C.tinta} strokeWidth={5} />
      <circle cx={cx} cy={y - 28} r={44} fill="#B4BBC8" stroke={C.tinta} strokeWidth={5} />
      <rect x={cx + 50} y={y - 56} width={90} height={62} rx={30} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
      {/* asa */}
      <path d={`M ${cx - 130} ${y + 6} Q ${cx} ${y - 190} ${cx + 130} ${y + 6}`} fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
      {/* cesta */}
      <path d={`M ${cx - 170} ${y} L ${cx + 170} ${y} L ${cx + 130} ${y + 130} L ${cx - 130} ${y + 130} Z`} fill={C.crema} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
      {[-70, 0, 70].map((dx) => <line key={dx} x1={cx + dx * 1.15} y1={y + 12} x2={cx + dx * 0.85} y2={y + 118} stroke={C.tinta} strokeWidth={5} />)}
      {/* etiqueta de precio */}
      <g transform={`translate(${cx + 330} ${y + 62}) scale(${pop})`}>
        <rect x={-150} y={-52} width={300} height={104} rx={22} fill={kc > 0.5 ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={7} />
        <text x={0} y={22} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={72} fill={C.tinta}>{kc > 0.5 ? a : de}</text>
      </g>
    </g>,
    s,
  );
};

/** `n` fichas iguales con `texto` (3 filas máx.), entran una a una cada `paso` s. Todo dentro de x ≤ 960. */
export const FichasS: React.FC<{n?: number; texto?: string; y?: number; en?: number; paso?: number; porFila?: number; hasta?: number}> = ({n = 14, texto = '1.184 €', y = 540, en = 0, paso = 0.07, porFila = 5, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const w = 168, h = 78, gx = 10, gy = 18;
  return lienzo(
    <g transform={`translate(0 ${Math.sin(t * 2.4) * 6})`}>
      {Array.from({length: n}).map((_, i) => {
        const fila = Math.floor(i / porFila), col = i % porFila;
        const enFila = Math.min(porFila, n - fila * porFila);
        const ancho = enFila * w + (enFila - 1) * gx;
        const x0 = SEGURA.izq + (900 - ancho) / 2;
        const e = ease(t, en + i * paso, en + i * paso + 0.3);
        return (
          <g key={i} opacity={e} transform={`translate(0 ${(1 - e) * 36})`}>
            <rect x={x0 + col * (w + gx)} y={y + fila * (h + gy)} width={w} height={h} rx={16} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
            <text x={x0 + col * (w + gx) + w / 2} y={y + fila * (h + gy) + 54} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={32} fill={C.tinta}>{texto}</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

export const REGISTRO_086: Record<string, React.FC<any>> = {cestaS: CestaS, fichasS: FichasS};
