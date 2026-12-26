import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';

/** Pieza 130 (indulto a García Ortiz). Tiempos de ESCENA (s). Contenido hasta y≈1140 (debajo van los subtítulos). */
const useT = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const lienzo = (children: React.ReactNode) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const T: React.FC<{x: number; y: number; s?: number; c?: string; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, s = 64, c = C.tinta, f = F.titular, a = 'middle', children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={f === F.titular ? 400 : 700} fontSize={s} fill={c}>{children}</text>
);

/** Gancho: retrato recortado con zoom rápido y barra larga que se encoge de golpe en `corteEn`. */
export const Retrato130: React.FC<{corteEn?: number; barra?: boolean; arriba?: number}> = ({corteEn = 2.5, barra = true, arriba = 660}) => {
  const t = useT();
  const z = 0.95 + 0.06 * eo(t, 0, 0.5) + 0.04 * eo(t, 0.5, 4.6);
  const k = eo(t, corteEn, corteEn + 0.25);
  return (
    <>
      <Img src={staticFile('imagenes/ortiz.png')} style={{position: 'absolute', left: 250, top: arriba, width: 580, transform: `scale(${z})`, transformOrigin: '50% 40%'}} />
      {barra ? lienzo(
        <g>
          <rect x={90} y={580} width={850} height={60} rx={16} fill="rgba(20,33,61,0.75)" stroke={C.crema} strokeWidth={6} />
          <rect x={96} y={586} width={mix(838, 74, k)} height={48} rx={11} fill={C.mostaza} />
        </g>,
      ) : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1370, bottom: 0, background: 'linear-gradient(rgba(20,33,61,0), rgba(20,33,61,0.95) 14%)'}} />
    </>
  );
};

/** Retrato a la izquierda; en `supremoEn` entra la fachada del Supremo y el retrato queda en la esquina. */
export const Supremo130: React.FC<{supremoEn?: number}> = ({supremoEn = 3.5}) => {
  const t = useT();
  const k = eo(t, supremoEn, supremoEn + 0.55);
  const ancho = mix(560, 300, k);
  const izq = mix(mix(170, 260, eo(t, 0, supremoEn)), 60, k);
  const arriba = mix(560, 726, k);
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 545, width: 880, height: 600, borderRadius: 30, border: `8px solid ${C.tinta}`, overflow: 'hidden', boxSizing: 'border-box', opacity: k, transform: `translateX(${(1 - k) * -200}px)`}}>
        <Img src={staticFile('imagenes/supremo.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 22%', transformOrigin: '50% 20%', transform: `scale(${1 + 0.14 * eo(t, supremoEn, supremoEn + 4)})`}} />
      </div>
      <div style={{position: 'absolute', left: izq, top: arriba, width: ancho, height: 1145 - arriba, overflow: 'hidden'}}>
        <Img src={staticFile('imagenes/ortiz.png')} style={{width: '100%', filter: 'drop-shadow(8px 0 0 #fff) drop-shadow(-8px 0 0 #fff) drop-shadow(0 -8px 0 #fff)'}} />
      </div>
    </>
  );
};

const X0 = 90;
const AN = 850;
/** Barra dic. 2025 → dic. 2027. 'llena': se llena y el primer año se vuelve gris. 'corta': el pendiente se recorta a 1 mes en `corteEn`.
 * 'mes': ya recortada, con un marcador que avanza. */
const Barra: React.FC<{t: number; modo: 'llena' | 'corta' | 'mes'; y: number; corteEn?: number; dur?: number}> = ({t, modo, y, corteEn = 2, dur = 8}) => {
  const llena = modo === 'llena' ? eo(t, 0.2, 1.8) : 1;
  const gris = modo === 'llena' ? eo(t, 2.2, 2.9) : 1;
  const k = modo === 'corta' ? eo(t, corteEn, corteEn + 0.6) : modo === 'mes' ? 1 : 0;
  const H = 140;
  const xm = X0 + AN * 0.5;
  const xf = mix(X0 + AN, xm + AN / 24, k);
  const bob = Math.sin(t * 3.2) * 5;
  return (
    <g>
      <rect x={X0} y={y} width={AN} height={H} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
      <rect x={X0} y={y} width={AN * llena} height={H} fill={C.mostaza} opacity={modo === 'llena' && llena >= 1 ? 0.875 + 0.125 * Math.cos(t * 4) : 1} />
      <rect x={X0} y={y} width={AN * 0.5 * Math.min(1, gris)} height={H} fill={C.piedra} />
      {modo !== 'llena' ? (
        <>
          <rect x={xm} y={y} width={AN * 0.5} height={H} fill={C.crema} />
          <rect x={xm} y={y} width={xf - xm} height={H} fill={C.mostaza} />
        </>
      ) : null}
      <rect x={X0} y={y} width={AN} height={H} fill="none" stroke={C.tinta} strokeWidth={7} />
      <line x1={xm} y1={y - 14} x2={xm} y2={y + H + 14} stroke={C.tinta} strokeWidth={7} />
      {modo === 'mes' ? <rect x={xm} y={y} width={(AN / 24) * 0.1 * Math.min(1, t / dur)} height={H} fill={C.tinta} /> : null}
      <T x={X0} y={y + H + 66} s={48} a="start">DIC. 2025</T>
      <T x={X0 + AN} y={y + H + 66} s={48} a="end">DIC. 2027</T>
      {k > 0.95 ? (
        <g transform={`translate(0 ${bob})`}>
          <T x={xm + 20} y={y - 62} s={84}>1 MES</T>
          <path d={`M${xm + 20} ${y - 46} v30 m-18 -18 l18 20 l18 -20`} stroke={C.tinta} strokeWidth={8} fill="none" />
        </g>
      ) : null}
    </g>
  );
};

export const Condena130: React.FC = () => {
  const t = useT();
  return lienzo(<Barra t={t} modo="llena" y={760} />);
};

/** Hoja del BOE con fecha + barra pendiente que se recorta; `multaEn` añade un billete con tic. */
export const Pendiente130: React.FC<{corteEn?: number; multaEn?: number}> = ({corteEn = 2.6, multaEn = 9.7}) => {
  const t = useT();
  const a = eo(t, 0.05, 0.5);
  const m = eo(t, multaEn, multaEn + 0.4);
  return lienzo(
    <g>
      <g transform={`translate(${mix(-500, 0, a)} ${4 + Math.sin(t * 2.4) * 5}) rotate(-2 280 560)`}>
        <rect x={90} y={460} width={420} height={190} rx={14} fill="#fff" stroke={C.tinta} strokeWidth={7} />
        <T x={120} y={535} s={60} a="start">BOE</T>
        <path d="M290 500 H480 M290 530 H480" stroke={C.piedra} strokeWidth={10} />
        <rect x={120} y={565} width={340} height={66} rx={10} fill={C.mostaza} />
        <T x={290} y={613} s={46} f={F.cifra}>22‑12‑2026</T>
      </g>
      <Barra t={t} modo="corta" y={790} corteEn={corteEn} />
      <g opacity={m} transform={`translate(${mix(-120, 0, m)} ${4 + Math.sin(t * 3) * 6})`}>
        <rect x={590} y={485} width={250} height={140} rx={14} fill={C.turquesa} stroke={C.tinta} strokeWidth={7} />
        <circle cx={715} cy={555} r={46} fill={C.crema} />
        <T x={715} y={576} s={60}>€</T>
        <circle cx={845} cy={625} r={48} fill={C.tinta} />
        <path d="M821 625 l18 18 l32 -36" stroke={C.crema} strokeWidth={12} fill="none" />
      </g>
    </g>,
  );
};

const Mazo: React.FC<{t: number}> = ({t}) => {
  const g = -28 + 28 * Math.abs(Math.sin(t * 2.6));
  return (
    <g>
      <g transform={`rotate(${g} 60 50)`} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round">
        <rect x={-70} y={-60} width={100} height={62} rx={14} fill={C.mostaza} />
        <path d="M-10 4 L60 60" strokeWidth={18} strokeLinecap="round" />
      </g>
      <rect x={-80} y={62} width={110} height={26} rx={8} fill={C.tinta} />
    </g>
  );
};
const BalanzaDoc: React.FC<{t: number}> = ({t}) => {
  const g = Math.sin(t * 2.6) * 8;
  return (
    <g stroke={C.tinta} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M-20 -60 V70 M-55 74 H15" />
      <g transform={`rotate(${g} -20 -52)`}>
        <path d="M-85 -52 H45 M-85 -52 l-22 50 h44 Z M45 -52 l-22 50 h44 Z" />
      </g>
      <rect x={40} y={18} width={52} height={68} rx={6} fill="#fff" />
      <path d="M52 40 H80 M52 58 H80" strokeWidth={6} />
    </g>
  );
};

/** Dos tarjetas del mismo tamaño: tribunal (mazo) y Fiscalía (balanza y documento). */
export const Informe130: React.FC<{fiscEn?: number}> = ({fiscEn = 4.3}) => {
  const t = useT();
  const carta = (y: number, en: number, icono: React.ReactNode, l1: string, l2: string) => {
    const k = eo(t, en, en + 0.4);
    return (
      <g opacity={k} transform={`translate(${mix(-300, 0, k)} ${Math.sin(t * 2 + y) * 4})`}>
        <rect x={80} y={y} width={860} height={290} rx={26} fill="#fff" stroke={C.tinta} strokeWidth={8} />
        <g transform={`translate(230 ${y + 140})`}>{icono}</g>
        <T x={640} y={y + 128} s={70}>{l1}</T>
        <T x={640} y={y + 218} s={64} f={F.texto}>{l2}</T>
      </g>
    );
  };
  return lienzo(
    <g>
      {carta(440, 0.02, <Mazo t={t} />, 'TRIBUNAL: NO', '(POR MAYORÍA)')}
      {carta(790, fiscEn, <BalanzaDoc t={t} />, 'FISCALÍA:', 'PARCIAL, SÍ')}
    </g>,
  );
};

const Puerta: React.FC<{x: number; t: number; rotulo: string; abre: number; candado?: number; y: number}> = ({x, t, rotulo, abre, candado = 0, y}) => {
  const W = 390;
  const H = 440;
  const w = mix(W - 30, (W - 30) * 0.55, abre);
  return (
    <g>
      <rect x={x} y={y} width={W} height={H} rx={14} fill={C.tinta} />
      <rect x={x + 15} y={y + 15} width={W - 30} height={H - 15} fill={C.mostaza} opacity={0.35} />
      <path d={`M${x + 15} ${y + 15} L${x + 15 + w} ${y + 15 + 34 * abre} V${y + H - 34 * abre} L${x + 15} ${y + H} Z`} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={x + 15 + w - 40} cy={y + 270 + Math.sin(t * 4) * 4} r={17} fill={C.crema} />
      <rect x={x + 15} y={y + 55} width={360} height={96} rx={14} fill={C.crema} />
      <T x={x + W / 2} y={y + 127} s={rotulo.length > 2 ? 64 : 72}>{rotulo}</T>
      {candado > 0 ? (
        <g transform={`translate(${x + W / 2} ${y + 330 - (1 - candado) * 60}) rotate(${Math.sin(t * 5) * 4})`} opacity={candado}>
          <path d="M-36 0 V-30 Q-36 -66 0 -66 Q36 -66 36 -30 V0" fill="none" stroke={C.crema} strokeWidth={18} />
          <rect x={-60} y={-8} width={120} height={92} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
          <circle cx={0} cy={34} r={13} fill={C.tinta} />
        </g>
      ) : null}
    </g>
  );
};

/** Dos puertas. Con `cierraEn`/`abreEn`: TOTAL se cierra con candado y PARCIAL se abre. Sin ellos (cierre): SÍ y NO, mismo trato. */
export const Puertas130: React.FC<{a?: string; b?: string; cierraEn?: number; abreEn?: number; y?: number}> = ({a = 'TOTAL', b = 'PARCIAL', cierraEn, abreEn, y = 640}) => {
  const t = useT();
  const ley = cierraEn !== undefined;
  const k = eo(t, 0, 0.5);
  const respira = 0.06 + 0.05 * Math.sin(t * 2.4);
  const cierra = ley ? eo(t, cierraEn!, cierraEn! + 0.5) : 0;
  const abre = ley ? eo(t, abreEn!, abreEn! + 0.6) : 0;
  const igual = 0.45 + 0.2 * Math.sin(t * 2.6);
  return lienzo(
    <g transform={`translate(0 ${(1 - k) * 120})`} opacity={k}>
      <Puerta x={90} y={y} t={t} rotulo={a} abre={ley ? (0.25 + respira) * (1 - cierra) : igual} candado={cierra} />
      <Puerta x={550} y={y} t={t} rotulo={b} abre={ley ? mix(0.25 + respira, 1, abre) : igual} />
    </g>,
  );
};

/** Dos tarjetas iguales solo con texto e icono de bocadillo. */
export const Reacciones130: React.FC<{voxEn?: number}> = ({voxEn = 2.7}) => {
  const t = useT();
  const carta = (y: number, en: number, l1: string, l2: string) => {
    const k = eo(t, en, en + 0.35);
    return (
      <g opacity={k} transform={`translate(${mix(-300, 0, k)} ${Math.sin(t * 2.5 + y) * 6})`}>
        <rect x={80} y={y} width={860} height={300} rx={26} fill="#fff" stroke={C.tinta} strokeWidth={8} />
        <g transform={`translate(215 ${y + 140}) scale(${1 + 0.07 * Math.sin(t * 5 + y)})`}>
          <path d="M-85 -70 H85 V45 H-10 L-60 90 L-50 45 H-85 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
          <circle cx={-40} cy={-12} r={11} fill={C.tinta} /><circle cx={0} cy={-12} r={11} fill={C.tinta} /><circle cx={40} cy={-12} r={11} fill={C.tinta} />
        </g>
        <T x={625} y={y + 132} s={64}>{l1}</T>
        <T x={630} y={y + 222} s={64} f={F.texto}>{l2}</T>
      </g>
    );
  };
  return lienzo(
    <g>
      {carta(440, 0.05, 'PP: «desprecio»', 'a la Justicia')}
      {carta(800, voxEn, 'Vox:', '«traición»')}
    </g>,
  );
};

/** Línea de tiempo 22-12 BOE → recursos (anunciado: a trazos; presentado: macizo) → interrogante, y la barra con 1 MES avanzando. */
export const Recursos130: React.FC<{gaEn?: number; mlEn?: number; dur?: number}> = ({gaEn = 2, mlEn = 6, dur = 10}) => {
  const t = useT();
  const Y = 640;
  const linea = eo(t, 0.05, 1);
  const doc = (x: number, en: number, trazos: boolean) => {
    const k = eo(t, en, en + 0.4);
    return (
      <g opacity={k} transform={`translate(${x} ${Y - (1 - k) * 80 + Math.sin(t * 3 + x) * 5})`}>
        <rect x={-48} y={-62} width={96} height={124} rx={10} fill="#fff" stroke={C.tinta} strokeWidth={8} strokeDasharray={trazos ? '18 12' : undefined} />
        <path d="M-24 -26 H24 M-24 4 H24 M-24 34 H10" stroke={C.tinta} strokeWidth={7} />
      </g>
    );
  };
  return lienzo(
    <g>
      <line x1={120} y1={Y} x2={120 + 750 * linea} y2={Y} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
      <circle cx={150} cy={Y} r={30} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
      <T x={150} y={Y - 55} s={46} f={F.cifra}>22‑12</T>
      <T x={150} y={Y + 92} s={48}>BOE</T>
      {doc(410, gaEn, true)}
      <g opacity={eo(t, gaEn, gaEn + 0.4)}><T x={410} y={Y - 86} s={44} f={F.texto}>González Amador</T></g>
      {doc(640, mlEn, false)}
      <g opacity={eo(t, mlEn, mlEn + 0.4)}><T x={640} y={Y + 118} s={44} f={F.texto}>Manos Limpias</T></g>
      <g transform={`translate(860 ${Y}) scale(${1 + 0.1 * Math.sin(t * 4)})`}>
        <circle r={56} fill={C.tinta} />
        <T x={0} y={27} s={76} c={C.crema}>?</T>
      </g>
      <Barra t={t} modo="mes" y={930} dur={dur} />
    </g>,
  );
};

export const REGISTRO_130 = {
  retrato130: Retrato130, supremo130: Supremo130, condena130: Condena130, pendiente130: Pendiente130, informe130: Informe130,
  puertas130: Puertas130, reacciones130: Reacciones130, recursos130: Recursos130,
};
