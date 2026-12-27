import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';

/** Pieza 131 (Feijóo sin Vox). Tiempos de ESCENA (s). Contenido hasta y≈1150. */
const useT = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const lienzo = (children: React.ReactNode) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const T: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 64, c = C.tinta, a = 'middle', o = 1, children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={F.titular} fontSize={s} fill={c} opacity={o}>{children}</text>
);

/** Foto de Feijóo a pantalla completa con zoom continuo y velo inferior. */
export const Foto131: React.FC<{z0?: number; z1?: number; dur?: number; velo?: number}> = ({z0 = 1, z1 = 1.16, dur = 5, velo = 600}) => {
  const t = useT();
  const z = interpolate(t, [0, dur], [z0, z1], {extrapolateRight: 'clamp'});
  return (
    <>
      <Img src={staticFile('imagenes/F1.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: '50% 22%'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: velo, bottom: 0, background: 'linear-gradient(rgba(20,33,61,0), rgba(20,33,61,0.82) 22%, rgba(20,33,61,0.95))'}} />
    </>
  );
};

/** 350 puntos en hemiciclo, ordenados de izquierda a derecha. */
const PUNTOS = (() => {
  const filas = 10;
  const radios = Array.from({length: filas}, (_, i) => 200 + i * (230 / (filas - 1)));
  const suma = radios.reduce((a, b) => a + b, 0);
  const n = radios.map((r) => Math.round((350 * r) / suma));
  n[filas - 1] += 350 - n.reduce((a, b) => a + b, 0);
  const p: {x: number; y: number; a: number}[] = [];
  radios.forEach((r, i) => {
    for (let j = 0; j < n[i]; j++) {
      const a = Math.PI - (j / (n[i] - 1)) * Math.PI;
      p.push({x: 510 + r * Math.cos(a), y: 1070 - r * Math.sin(a), a});
    }
  });
  return p.sort((q, w) => w.a - q.a);
})();

/**
 * Hemiciclo. modo 'absten': 117 (del extremo derecho tras los 132) pasan a gris y 132 se encienden en mostaza (en `cambio`).
 * 'mayoria': 176 mostaza con línea. 'huecos': 132 mostaza, 117 en contorno (en `cambio`). 'menos': los contornos bajan de 117 a 87 (en `cambio`).
 */
export const Hemi131: React.FC<{modo?: 'total' | 'absten' | 'mayoria' | 'huecos' | 'menos'; cambio?: number; rotuloHueco?: boolean; fuera?: number; resalta?: number}> = ({modo = 'total', cambio = 1, rotuloHueco = true, fuera = 999, resalta = 999}) => {
  const t = useT();
  const z = 1 + 0.025 * Math.sin(t * 1.6);
  if (t >= fuera) return null;
  return lienzo(
    <g transform={`translate(510 1070) scale(${z}) translate(-510 -1070)`}>
      {PUNTOS.map((p, i) => {
        const ent = modo === 'total' ? eo(t, i * 0.004, i * 0.004 + 0.25) : 1;
        let fill: string = C.piedra;
        let stroke: string = 'none';
        if (modo === 'absten') {
          const k = t > cambio + (i < 132 ? i * 0.006 : (i - 132) * 0.002);
          if (i < 132) fill = k ? C.mostaza : C.piedra;
          else if (i < 249) fill = k ? '#C9CDD6' : C.piedra;
        } else if (modo === 'mayoria') {
          if (i < 176 && t > i * 0.006) fill = C.mostaza;
        } else if (modo === 'huecos') {
          if (i < 132 && t > i * 0.005) fill = C.mostaza;
          else if (i >= 132 && i < 249 && t > cambio + (i - 132) * 0.004) { fill = C.crema; stroke = C.turquesa; }
          else if (i >= 132 && i < 249 && t > resalta + (i - 132) * 0.003) fill = C.turquesa;
        } else if (modo === 'menos') {
          if (i < 132) fill = C.mostaza;
          else if (i < 249) {
            const sale = i >= 219 && t > cambio + (i - 219) * 0.025;
            if (!sale) { fill = C.crema; stroke = C.turquesa; }
          }
        }
        return <circle key={i} cx={p.x} cy={p.y} r={stroke === 'none' ? 10 : 8} fill={fill} stroke={stroke} strokeWidth={4} opacity={ent} />;
      })}
      {modo === 'mayoria' ? <line x1={510} y1={1070 - 200 + 20} x2={510} y2={1070 - 200 - 250 * eo(t, 0.6, 1.1)} stroke={C.tinta} strokeWidth={8} strokeDasharray="18 10" /> : null}
      {modo === 'mayoria' ? <T x={510} y={1060} s={96}>176</T> : <T x={510} y={1060} s={96}>350</T>}
      {(modo === 'huecos' || modo === 'menos') && rotuloHueco && t > cambio ? <T x={510} y={1140} s={44} c={C.turquesa}>○ ABSTENCIÓN</T> : null}
    </g>,
  );
};

/** Hemiciclo real (F2) en tarjeta con Ken Burns. */
export const Real131: React.FC<{dur?: number}> = ({dur = 2.2}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', left: 60, top: 540, width: 880, height: 610, borderRadius: 30, border: `8px solid ${C.tinta}`, overflow: 'hidden', boxSizing: 'border-box'}}>
      <Img src={staticFile('imagenes/F2.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.02 + 0.2 * eo(t, 0, dur)})`, transformOrigin: '55% 80%'}} />
    </div>
  );
};

/** Reloj de 48 horas: el sector mostaza se llena. */
export const Reloj131: React.FC<{dur?: number; fuera?: number}> = ({dur = 2.2, fuera = 999}) => {
  const t = useT();
  const k = interpolate(t, [0, dur], [0.04, 0.999], {extrapolateRight: 'clamp'});
  const a = k * Math.PI * 2;
  const R = 230;
  const cx = 510, cy = 880;
  if (t >= fuera) return null;
  return lienzo(
    <g>
      <circle cx={cx} cy={cy} r={R + 24} fill={C.crema} stroke={C.tinta} strokeWidth={14} />
      <path d={`M${cx} ${cy} L${cx} ${cy - R} A${R} ${R} 0 ${a > Math.PI ? 1 : 0} 1 ${cx + R * Math.sin(a)} ${cy - R * Math.cos(a)} Z`} fill={C.mostaza} />
      <circle cx={cx} cy={cy} r={110} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
      <T x={cx} y={cy + 32} s={90}>48 H</T>
    </g>,
  );
};

/** Balanza SÍ / NO inclinada hacia el SÍ; en `saleEn` una ficha de abstención sale fuera. */
export const Balanza131: React.FC<{saleEn?: number; desde?: number}> = ({saleEn = 99, desde = 0}) => {
  const t = useT();
  const ang = -9 * eo(t, desde + 0.2, desde + 0.9) + 0.8 * Math.sin(t * 3);
  const rad = (ang * Math.PI) / 180;
  const cx = 510, cy = 700, L = 290;
  const izq = {x: cx - L * Math.cos(rad), y: cy - L * Math.sin(rad)};
  const der = {x: cx + L * Math.cos(rad), y: cy + L * Math.sin(rad)};
  const s = eo(t, saleEn, saleEn + 0.7);
  const plato = (p: {x: number; y: number}, txt: string, n: number, color: string) => (
    <g>
      <line x1={p.x} y1={p.y} x2={p.x - 110} y2={p.y + 190} stroke={C.tinta} strokeWidth={6} />
      <line x1={p.x} y1={p.y} x2={p.x + 110} y2={p.y + 190} stroke={C.tinta} strokeWidth={6} />
      <path d={`M${p.x - 135} ${p.y + 190} H${p.x + 135} Q${p.x} ${p.y + 260} ${p.x - 135} ${p.y + 190}Z`} fill={color} stroke={C.tinta} strokeWidth={7} />
      {Array.from({length: n}, (_, i) => <circle key={i} cx={p.x - 72 + (i % 5) * 36} cy={p.y + 170 - Math.floor(i / 5) * 34} r={15} fill={color} stroke={C.tinta} strokeWidth={3} />)}
      <T x={p.x} y={p.y + 320} s={80}>{txt}</T>
    </g>
  );
  if (t < desde) return null;
  return lienzo(
    <g>
      <path d={`M${cx - 70} 1140 H${cx + 70} L${cx + 16} ${cy} H${cx - 16} Z`} fill={C.tinta} />
      <line x1={izq.x} y1={izq.y} x2={der.x} y2={der.y} stroke={C.tinta} strokeWidth={16} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
      {plato(izq, 'SÍ', 10, C.mostaza)}
      {plato(der, 'NO', 6, C.piedra)}
      {t > saleEn - 0.1 ? (
        <g transform={`translate(510 ${600 + 470 * s})`} opacity={eo(t, saleEn - 0.1, saleEn + 0.1)}>
          <circle r={50} fill={C.crema} stroke={C.turquesa} strokeWidth={12} strokeDasharray="20 10" />
        </g>
      ) : null}
    </g>,
  );
};

type Col = {txt: string; n: number; color: string; hueco?: boolean; marca?: number; marcaTxt?: string};
/** Columnas de puntos desde la misma base (un punto = un diputado). */
export const Columnas131: React.FC<{cols: Col[]; porFila?: number; paso?: number; marcaEn?: number; base?: number; desde?: number}> = ({cols, porFila = 11, paso = 33, marcaEn = 0, base = 1140, desde = 0}) => {
  const t = useT();
  const ancho = porFila * paso;
  const hueco = (880 - cols.length * ancho) / (cols.length + 1);
  if (t < desde) return null;
  return lienzo(
    <g>
      {cols.map((c, k) => {
        const x0 = 70 + hueco + k * (ancho + hueco);
        const filas = Math.ceil(c.n / porFila);
        const sube = eo(t, desde + 0.05 * k, desde + 0.05 * k + 0.7);
        const vis = Math.round(c.n * (0.35 + 0.65 * sube));
        const ver = !!c.marca && t >= marcaEn;
        return (
          <g key={k} transform={`translate(0 ${3 * Math.sin(t * 3 + k * 2)})`}>
            {Array.from({length: vis}, (_, i) => {
              const marc = ver && i < (c.marca as number);
              return <circle key={i} cx={x0 + paso / 2 + (i % porFila) * paso} cy={base - paso / 2 - Math.floor(i / porFila) * paso} r={paso * (c.hueco ? 0.32 : 0.4)} fill={c.hueco ? C.crema : marc ? C.tinta : c.color} stroke={c.hueco ? c.color : 'none'} strokeWidth={4} />;
            })}
            <T x={x0 + ancho / 2} y={base - filas * paso - 24} s={cols.length > 2 ? 52 : 68}>{c.txt}</T>
            {ver ? (
              <g>
                <rect x={x0 + ancho / 2 - 120} y={base - 118} width={240} height={86} rx={16} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
                <T x={x0 + ancho / 2} y={base - 53} s={64}>{c.marcaTxt}</T>
              </g>
            ) : null}
          </g>
        );
      })}
    </g>,
  );
};

/** Cuatro fichas sobre una línea de tiempo, con icono. */
export const Fichas131: React.FC<{fichas: {lineas: string[]; ico: 'bocadillo' | 'aspa' | 'tick' | 'duda'; en: number}[]}> = ({fichas}) => {
  const t = useT();
  return lienzo(
    <g>
      <line x1={110} y1={350} x2={110} y2={350 + 790 * eo(t, 0, 6)} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
      {fichas.map((f, i) => {
        const k = eo(t, f.en, f.en + 0.35);
        const y = 345 + i * 205;
        const act = t >= f.en && (i === fichas.length - 1 || t < fichas[i + 1].en);
        return (
          <g key={i} opacity={k} transform={`translate(${(1 - k) * -80} ${act ? 9 * Math.sin(t * 4) : 0})`}>
            <circle cx={110} cy={y + 90} r={act ? 26 + 4 * Math.sin(t * 6) : 22} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
            <rect x={155} y={y} width={790} height={180} rx={24} fill={act ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={8} />
            <g transform={`translate(235 ${y + 90})`} fill="none" stroke={C.tinta} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round">
              {f.ico === 'bocadillo' ? <path d="M-45 -34 H45 V22 H-5 L-32 45 L-27 22 H-45 Z" /> : null}
              {f.ico === 'aspa' ? <path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke={C.teja} strokeWidth={16} /> : null}
              {f.ico === 'tick' ? <path d="M-40 2 L-10 32 L42 -30" strokeWidth={16} /> : null}
              {f.ico === 'duda' ? <circle r={44} strokeDasharray="18 14" /> : null}
            </g>
            {f.ico === 'duda' ? <T x={235} y={y + 114}>?</T> : null}
            {f.lineas.map((l, j) => <T key={j} x={305} y={y + (f.lineas.length === 1 ? 112 : 80 + j * 72)} s={58} a="start">{l}</T>)}
          </g>
        );
      })}
    </g>,
  );
};

/** Golpe del signo ≠ entre dos cajas. */
export const Distinto131: React.FC = () => {
  const t = useT();
  const k = eo(t, 0, 0.3);
  return lienzo(
    <g>
      <g transform={`translate(510 850) scale(${(1.6 - 0.6 * k) * (1 + 0.03 * Math.sin(t * 5))})`} opacity={k}>
        <path d="M-190 -65 H190 M-190 75 H190" stroke={C.tinta} strokeWidth={62} />
        <path d="M95 -210 L-95 220" stroke={C.teja} strokeWidth={50} />
      </g>
    </g>,
  );
};

/** Dos botones que laten alternando. */
export const Botones131: React.FC<{y?: number}> = ({y = 1035}) => {
  const t = useT();
  const sel = Math.floor(t / 0.9) % 2;
  return lienzo(
    <g>
      {['Me abstengo', 'Voto que no'].map((txt, i) => {
        const x = 65 + i * 455;
        const s = sel === i ? 1.04 : 1;
        return (
          <g key={i} transform={`translate(${x + 210} ${y + 60}) scale(${s * eo(t, 0.2 + i * 0.2, 0.6 + i * 0.2)})`}>
            <rect x={-210} y={-60} width={420} height={120} rx={60} fill={sel === i ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={8} />
            <T x={0} y={19} s={50}>{txt}</T>
          </g>
        );
      })}
    </g>,
  );
};

export const REGISTRO_131 = {foto131: Foto131, hemi131: Hemi131, real131: Real131, reloj131: Reloj131, balanza131: Balanza131, columnas131: Columnas131, fichas131: Fichas131, distinto131: Distinto131, botones131: Botones131};
