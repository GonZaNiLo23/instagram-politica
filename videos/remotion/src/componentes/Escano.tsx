import React, {useMemo} from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';
import {puntosHemiciclo} from './Hemiciclo';
import {MAPA_ES} from './datosMapaSenado';

/**
 * Pieza 117 · votos sin escaño. Componentes (todos opt-in, tiempos `en` en segundos de la ESCENA):
 * hemi117 (hemiciclo de 350 puntos, tramos encendidos y un bloque vacío discontinuo), barras117 (barras horizontales con eje en cero,
 * línea de umbral, asientos y tramo resaltado; la cifra aparece al terminar la barra, nunca intermedia) y mapa117 (provincias peninsulares
 * que se parten en piezas, provincias resaltadas, puntitos dispersos e inserto de Canarias con Las Palmas / Tenerife).
 */
const M = MAPA_ES as any;
const usa = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: f / fps};
};
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode, s: number) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const GRIS = '#B4BBC8';

export const Hemi117: React.FC<{
  x?: number; y?: number; radio?: number; filas?: number; color?: string; en?: number; dur?: number; estatico?: boolean; vivo?: boolean; hasta?: number;
  enc?: {desde: number; cuenta: number; color: string; en: number}[];
  vacio?: {desde: number; cuenta: number; en: number; etiqueta?: string};
}> = ({x = 540, y = 1000, radio = 400, filas = 10, color = C.tinta, en = 0, dur = 1.4, estatico = false, vivo = true, hasta, enc = [], vacio}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const pts = useMemo(() => puntosHemiciclo(350, filas, radio), [filas, radio]);
  const dot = ((radio * 0.58) / (filas - 1)) * 0.42;
  const caja = useMemo(() => {
    if (!vacio) return null;
    const sel = pts.slice(vacio.desde, vacio.desde + vacio.cuenta);
    const xs = sel.map((p) => p.x), ys = sel.map((p) => p.y);
    return {x0: Math.min(...xs) - dot * 2.2, x1: Math.max(...xs) + dot * 2.2, y0: Math.min(...ys) - dot * 2.2, y1: Math.max(...ys) + dot * 2.2};
  }, [pts, vacio, dot]);
  const ke = vacio ? ease(t, vacio.en, vacio.en + 0.5) : 0;
  return lienzo(
    <g transform={`translate(0 ${vivo ? Math.sin(t * 2.2) * 6 : 0})`}>
      {pts.map((p, i) => {
        const k = estatico ? 1 : ease(t, en + (i / 350) * dur * 0.7, en + (i / 350) * dur * 0.7 + 0.3);
        const e = enc.find((q) => i >= q.desde && i < q.desde + q.cuenta && t >= q.en);
        const esVacio = vacio && i >= vacio.desde && i < vacio.desde + vacio.cuenta && t >= vacio.en;
        const pop = e ? 1 + 0.6 * Math.max(0, 1 - (t - e.en) / 0.5) : 1;
        if (esVacio) return <circle key={i} cx={x + p.x} cy={y + p.y} r={dot * 1.1 * k} fill="none" stroke={C.mostaza} strokeWidth={3} strokeDasharray="4 4" />;
        return <circle key={i} cx={x + p.x} cy={y + p.y} r={dot * k * pop} fill={e ? e.color : color} />;
      })}
      {caja && vacio && ke > 0 ? (
        <g opacity={ke}>
          <rect x={x + caja.x0} y={y + caja.y0} width={caja.x1 - caja.x0} height={caja.y1 - caja.y0} fill="none" stroke={C.mostaza} strokeWidth={6} strokeDasharray="16 12" rx={10} />
          <text x={x + (caja.x0 + caja.x1) / 2} y={y + caja.y1 + 130} textAnchor="middle" fontFamily={F.titular} fontSize={150} fill={C.tinta}>0</text>
        </g>
      ) : null}
    </g>,
    s,
  );
};

type FilaB = {etiqueta: string; valor: number; texto: string; color?: string; en: number; grisEn?: number; asientos?: number; parte?: {frac: number; color: string; en: number}; marca?: number};

export const Barras117: React.FC<{
  filas: FilaB[]; max: number; y0?: number; x0?: number; largo?: number; barra?: number; paso?: number; dur?: number; hasta?: number; vivo?: boolean;
  linea?: {valor: number; etiqueta: string; en: number; filas?: [number, number]; apagaEn?: number};
}> = ({filas, max, y0 = 540, x0 = 70, largo = 600, barra = 70, paso = 215, dur = 0.9, hasta, vivo = true, linea}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const xl = linea ? x0 + (linea.valor / max) * largo : 0;
  const lk = linea ? ease(t, linea.en, linea.en + 0.6) : 0;
  const lf = linea?.filas ?? [0, filas.length - 1];
  const ly0 = y0 + lf[0] * paso - 10;
  const ly1 = y0 + lf[1] * paso + 70 + barra + 20;
  const lop = linea?.apagaEn !== undefined ? 1 - 0.65 * ease(t, linea.apagaEn, linea.apagaEn + 0.5) : 1;
  return lienzo(
    <g transform={`translate(0 ${vivo ? Math.sin(t * 2.4) * 5 : 0})`}>
      <line x1={x0} y1={y0 - 10} x2={x0} y2={y0 + (filas.length - 1) * paso + 70 + barra + 20} stroke={C.tinta} strokeWidth={5} />
      {linea ? (
        <g opacity={lk * lop}>
          <line x1={xl} y1={ly0 + (1 - lk) * (ly1 - ly0)} x2={xl} y2={ly1} stroke={C.tinta} strokeWidth={8} strokeDasharray="18 12" />
          <text x={xl} y={ly0 - 16} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta}>{linea.etiqueta}</text>
        </g>
      ) : null}
      {filas.map((f, i) => {
        const top = y0 + i * paso;
        const k = ease(t, f.en, f.en + dur);
        const w = Math.max(2, (f.valor / max) * largo) * k;
        const gris = f.grisEn !== undefined && t >= f.grisEn;
        const col = gris ? GRIS : f.color ?? C.tinta;
        const kv = ease(t, f.en + dur, f.en + dur + 0.3);
        const ke = ease(t, f.en, f.en + 0.3);
        const xv = x0 + (f.valor / max) * largo + 18;
        return (
          <g key={i}>
            <text x={x0 + 8} y={top + 58} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={C.tinta} opacity={ke}>{f.etiqueta}</text>
            {Array.from({length: f.asientos ?? 0}).map((_, j) => (
              <circle key={j} cx={x0 + 8 + f.etiqueta.length * 36 + 40 + j * 46} cy={top + 36} r={19} fill={C.mostaza} stroke={C.tinta} strokeWidth={4} opacity={kv} />
            ))}
            <rect x={x0} y={top + 80} width={w} height={barra} fill={col} />
            {f.parte ? <rect x={x0} y={top + 80} width={w * f.parte.frac * ease(t, f.parte.en, f.parte.en + 0.6)} height={barra} fill={f.parte.color} /> : null}
            <text x={xv} y={top + 80 + barra - 8} fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.tinta} stroke={C.crema} strokeWidth={18} paintOrder="stroke" strokeLinejoin="round" opacity={kv}>{f.texto}</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

const centroDe = (d: string) => {
  const n = (d.match(/-?\d+\.?\d*/g) ?? []).map(Number);
  let sx = 0, sy = 0, c = 0;
  for (let i = 0; i + 1 < n.length; i += 2) { sx += n[i]; sy += n[i + 1]; c++; }
  return [sx / c, sy / c];
};

const PALMAS = ['gcanaria', 'fuerteventura', 'lanzarote'];
const TENERIFE = ['tenerife', 'gomera', 'palma', 'hierro'];

export const Mapa117: React.FC<{
  x?: number; y?: number; sc?: number; en?: number; hasta?: number; peninsula?: boolean; vivo?: boolean;
  partir?: {en: number; dur: number};
  resalta?: {n: string; color: string; en: number}[];
  puntos?: {en: number; dur: number; color?: string};
  canarias?: {x: number; y: number; esc: number; en?: number; luz?: {grupo: 'palmas' | 'tenerife'; en: number; color?: string}[]};
}> = ({x = 520, y = 520, sc = 0.38, en = 0, hasta, peninsula = true, vivo = true, partir, resalta = [], puntos, canarias}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const [x0, y0, x1, y1] = M.bb as number[];
  const w = (x1 - x0) * sc;
  const ox = x - w / 2, oy = y;
  const nombres = Object.keys(M.prov);
  const cents = useMemo(() => Object.fromEntries(nombres.map((n) => [n, centroDe(M.prov[n].d)])), []);
  const g = partir ? ease(t, partir.en, partir.en + partir.dur) * 0.1 : 0;
  const bcx = (x0 + x1) / 2, bcy = (y0 + y1) / 2;
  const kin = ease(t, en, en + 0.5);
  const col = (n: string) => {
    const r = resalta.find((q) => q.n === n && t >= q.en);
    return r ? r.color : C.tinta;
  };
  return lienzo(
    <g transform={`translate(0 ${vivo ? Math.sin(t * 2) * 6 : 0})`} opacity={kin}>
      {peninsula ? (
        <g transform={`translate(${ox} ${oy}) scale(${sc}) translate(${-x0} ${-y0})`}>
          {nombres.map((n) => {
            const [cx, cy] = cents[n];
            return <path key={n} d={M.prov[n].d} fill={col(n)} stroke={C.crema} strokeWidth={5} fillRule="evenodd" strokeLinejoin="round" transform={`translate(${(cx - bcx) * g} ${(cy - bcy) * g})`} />;
          })}
          {puntos
            ? nombres.map((n, i) => {
                const [cx, cy] = cents[n];
                const k = ease(t, puntos.en + (i / nombres.length) * puntos.dur, puntos.en + (i / nombres.length) * puntos.dur + 0.3);
                return <circle key={n} cx={cx + (cx - bcx) * g} cy={cy + (cy - bcy) * g} r={30 * k * (1 + 0.12 * Math.sin(t * 3 + i))} fill={puntos.color ?? C.mostaza} stroke={C.tinta} strokeWidth={8} />;
              })
            : null}
        </g>
      ) : null}
      {canarias ? (
        <g transform={`translate(${canarias.x} ${canarias.y}) scale(${canarias.esc})`} opacity={ease(t, canarias.en ?? en, (canarias.en ?? en) + 0.5)}>
          {Object.keys(M.canarias).map((k) => {
            const l = canarias.luz?.find((q) => (q.grupo === 'palmas' ? PALMAS : TENERIFE).includes(k) && t >= q.en);
            return <path key={k} d={M.canarias[k].d} fill={l ? l.color ?? C.mostaza : C.tinta} stroke={C.crema} strokeWidth={4} fillRule="evenodd" />;
          })}
        </g>
      ) : null}
    </g>,
    s,
  );
};

export const REGISTRO_117: Record<string, React.FC<any>> = {hemi117: Hemi117, barras117: Barras117, mapa117: Mapa117};
