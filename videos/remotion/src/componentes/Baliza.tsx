import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';
import {MAPA_ES} from './datosMapaSenado';

/**
 * Pieza 101 (baliza V-16). Tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_101: trianguloB (triángulo de emergencia con aspa que se dibuja), mapaB (mapa con punto que pulsa, línea a "DGT 3.0",
 * `nube` = muchas balizas parpadeando), tarjetaB (tarjeta con cifra y sello FALSO opcional con fade), cifraB (cifra grande con golpe desde el fotograma 0).
 */
const M = MAPA_ES as any;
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

export const TrianguloB: React.FC<{x?: number; y?: number; tam?: number; en?: number; tacha?: number; hasta?: number}> = ({x = 800, y = 900, tam = 230, en = 0, tacha, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.3);
  const a = tacha === undefined ? 0 : ease(t, tacha, tacha + 1.0);
  const h = tam * 0.87;
  const p = `${x},${y - h / 2} ${x + tam / 2},${y + h / 2} ${x - tam / 2},${y + h / 2}`;
  const x1 = x - tam * 0.62, y1 = y - h * 0.6, x2 = x + tam * 0.62, y2 = y + h * 0.6;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.4) * 5})`}>
      <polygon points={p} fill={C.crema} stroke={C.teja} strokeWidth={22} strokeLinejoin="round" />
      <polygon points={`${x},${y - h * 0.22} ${x + tam * 0.2},${y + h * 0.3} ${x - tam * 0.2},${y + h * 0.3}`} fill="none" stroke={C.teja} strokeWidth={10} strokeLinejoin="round" opacity={0.6} />
      {a > 0 ? <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * a} y2={y1 + (y2 - y1) * a} stroke={T} strokeWidth={22} strokeLinecap="round" /> : null}
    </g>, s);
};

export const MapaB: React.FC<{x?: number; y?: number; esc?: number; en?: number; hasta?: number; linea?: number; nube?: boolean; pulsa?: boolean}> = ({x = 100, y = 520, esc = 0.42, en = 0, hasta, linea = 1.2, nube = false, pulsa = true}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const px = x + 950 * esc, py = y + 640 * esc;
  const bx = 760, by = y + 40;
  const l = ease(t, linea, linea + 0.8);
  const pul = (t * 1.1) % 1;
  // puntos de la nube: rejilla pseudoaleatoria dentro del mapa
  const pts: [number, number][] = [];
  if (nube) for (let i = 0; i < 46; i++) pts.push([x + (180 + ((i * 7919) % 1300)) * esc, y + (150 + ((i * 104729) % 1250)) * esc]);
  return lienzo(
    <g opacity={k} transform={`translate(0 ${Math.sin(t * 2.4) * 4})`}>
      <g transform={`translate(${x} ${y}) scale(${esc})`}>
        {Object.keys(M.prov).map((p) => <path key={p} d={M.prov[p].d} fill="#D6D2C8" stroke={C.crema} strokeWidth={1.5} fillRule="evenodd" strokeLinejoin="round" />)}
      </g>
      {nube ? pts.map(([cx, cy], i) => {
        const on = Math.sin(t * 5 + i * 1.7) > 0.1;
        return <circle key={i} cx={cx} cy={cy} r={on ? 11 : 6} fill={on ? C.mostaza : T} stroke={T} strokeWidth={3} opacity={on ? 1 : 0.5} />;
      }) : null}
      {!nube ? (
        <g>
          <line x1={px} y1={py} x2={px + (bx - px) * l} y2={py + (by + 70 - py) * l} stroke={T} strokeWidth={8} strokeDasharray="18 14" strokeLinecap="round" />
          {pulsa ? <circle cx={px} cy={py} r={20 + pul * 70} fill="none" stroke={C.teja} strokeWidth={8} opacity={1 - pul} /> : null}
          <circle cx={px} cy={py} r={22} fill={C.mostaza} stroke={T} strokeWidth={7} />
          <g opacity={ease(t, linea + 0.5, linea + 0.9)}>
            <rect x={bx - 170} y={by} width={340} height={140} rx={22} fill={T} />
            <text x={bx} y={by + 94} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.crema}>DGT 3.0</text>
          </g>
        </g>
      ) : null}
    </g>, s);
};

export const TarjetaB: React.FC<{cifra: string; x?: number; y?: number; ancho?: number; en?: number; hasta?: number; sello?: number; tacha?: number; sub?: string}> = ({cifra, x = 500, y = 760, ancho = 700, en = 0, hasta, sello, tacha, sub}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.35);
  const f = sello === undefined ? 0 : ease(t, sello, sello + 0.4);
  const a = tacha === undefined ? 0 : ease(t, tacha, tacha + 0.6);
  const h = 300;
  return (
    <div style={{opacity: s}}>
      <div style={{position: 'absolute', left: x - ancho / 2, top: y, width: ancho, height: h, opacity: k, transform: `translateY(${(1 - k) * 40 + Math.sin(t * 2.4) * 5}px)`}}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', background: C.crema, border: `10px solid ${T}`, borderRadius: 26, boxShadow: '0 14px 0 rgba(20,33,61,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
          <div style={{fontFamily: F.cifra, fontWeight: 700, fontSize: 124, lineHeight: 1.1, color: T, position: 'relative', whiteSpace: 'nowrap'}}>
            {cifra}
            {a > 0 ? <div style={{position: 'absolute', left: -20, top: '50%', height: 18, width: `${a * 105}%`, background: C.teja, borderRadius: 9, transform: 'rotate(-6deg)'}} /> : null}
          </div>
          {sub ? <div style={{fontFamily: F.texto, fontWeight: 700, fontSize: 64, color: T}}>{sub}</div> : null}
        </div>
        {sello !== undefined ? (
          <div style={{position: 'absolute', left: 80, top: h - 40, opacity: f, transform: 'rotate(-6deg)', fontFamily: F.titular, fontSize: 104, color: C.crema, background: C.teja, border: `10px solid ${T}`, borderRadius: 18, padding: '4px 30px', lineHeight: 1.2}}>FALSO</div>
        ) : null}
      </div>
    </div>
  );
};

export const CifraB: React.FC<{texto: string; x?: number; y?: number; tamano?: number; en?: number; hasta?: number; etiqueta?: string}> = ({texto, x = 540, y = 800, tamano = 260, en = -1, hasta, etiqueta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.4);
  const golpe = 1 + 0.35 * Math.max(0, 1 - ease(t, en, en + 0.4)) + Math.sin(t * 2.4) * 0.015;
  return (
    <div style={{position: 'absolute', left: x - 450, width: 900, top: y, textAlign: 'center', opacity: s, transform: `scale(${golpe})`}}>
      <div style={{fontFamily: F.cifra, fontWeight: 700, fontSize: tamano, lineHeight: 1.1, color: T, opacity: Math.max(k, en < 0 ? 1 : 0)}}>{texto}</div>
      {etiqueta ? <div style={{fontFamily: F.titular, fontSize: 64, lineHeight: 1.2, color: T, background: C.mostaza, display: 'inline-block', padding: '4px 22px', borderRadius: 14}}>{etiqueta}</div> : null}
    </div>
  );
};

export const REGISTRO_101: Record<string, React.FC<any>> = {trianguloB: TrianguloB, mapaB: MapaB, tarjetaB: TarjetaB, cifraB: CifraB};
