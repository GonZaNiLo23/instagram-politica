import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';

/** Pieza 137 (fijo de los grupos del Congreso). Tiempos de ESCENA (s). */
const useT = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const eo = (t: number, a: number, d = 0.5) => interpolate(t, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const T: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, s = 44, c = C.tinta, w, a = 'middle', children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={F.titular} fontSize={s} fill={c} {...(w ? {textLength: w, lengthAdjust: 'spacingAndGlyphs' as const} : {})}>{children}</text>
);

const Tijera: React.FC<{x: number; y: number; ab: number; k?: number}> = ({x, y, ab, k = 1}) => {
  const hoja = (s: number) => (
    <g transform={`rotate(${s * ab})`}>
      <path d={`M-20 ${-14 * s} L150 ${-2 * s} L-20 ${16 * s} Z`} fill={C.crema} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
      <line x1={-15} y1={0} x2={-85} y2={-s * 45} stroke={C.mostaza} strokeWidth={26} />
      <circle cx={-115} cy={-s * 62} r={40} fill="none" stroke={C.mostaza} strokeWidth={26} />
    </g>
  );
  return <g transform={`translate(${x} ${y}) scale(${k})`}>{hoja(1)}{hoja(-1)}<circle r={13} fill={C.tinta} /></g>;
};
const corta = (t: number) => 6 + 18 * Math.abs(Math.sin(t * 9));

/** Foto F1 a pantalla completa con zoom y velo. */
export const Foto137: React.FC<{z0?: number; z1?: number; dur?: number; velo?: number; origen?: string; golpe?: boolean}> = ({z0 = 1, z1 = 1.12, dur = 4, velo = 0.5, origen = '50% 45%', golpe}) => {
  const t = useT();
  const z = interpolate(t, [0, dur], [z0, z1], {extrapolateRight: 'clamp'}) + (golpe ? 0.12 * (1 - eo(t, 0, 0.5)) : 0);
  return (
    <>
      <Img src={staticFile('imagenes/F1.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: origen}} />
      <div style={{position: 'absolute', inset: 0, background: `rgba(20,33,61,${velo})`}} />
    </>
  );
};

/** Gancho: "LA MISMA TIJERA PARA TODOS" y unas tijeras que cortan la pantalla en `corte`. */
export const Gancho137: React.FC<{corte?: number; y?: number}> = ({corte = 1.2, y = 520}) => {
  const t = useT();
  const k = 1 + 0.12 * (1 - eo(t, 0, 0.3)) + 0.012 * Math.sin(t * 5);
  const p = corte < 0 ? 1 : eo(t, corte, 0.9);
  const x = -160 + 1000 * p;
  const yc = 1060;
  return lienzo(
    <g>
      <g transform={`translate(510 ${y + 150}) scale(${k}) translate(-510 ${-(y + 150)})`}>
        <T x={510} y={y} s={130} c={C.crema}>LA MISMA</T>
        <T x={510} y={y + 180} s={170} c={C.mostaza} w={800}>TIJERA</T>
        <T x={510} y={y + 340} s={130} c={C.crema} w={840}>PARA TODOS</T>
      </g>
      {p > 0 ? <line x1={0} y1={yc} x2={Math.min(1080, corte < 0 || p >= 1 ? 1080 : x)} y2={yc} stroke={C.crema} strokeWidth={14} strokeDasharray="46 20" strokeDashoffset={-t * 60} /> : null}
      {p > 0 ? <Tijera x={Math.min(x, 780) + 14 * Math.sin(t * 3)} y={yc} ab={corta(t)} k={1.05} /> : null}
    </g>,
  );
};

const Monedas: React.FC<{x: number; y: number; n: number; w?: number; c?: string}> = ({x, y, n, w = 110, c = C.mostaza}) => (
  <g>{Array.from({length: n}, (_, i) => <ellipse key={i} cx={x} cy={y - i * 28} rx={w / 2} ry={18} fill={c} stroke={C.tinta} strokeWidth={5} />)}</g>
);

/** Bloque "FIJO" de monedas que las tijeras parten en dos. */
export const Parte137: React.FC<{en: number; y?: number}> = ({en, y = 1080}) => {
  const t = useT();
  const p = eo(t, en, 0.7);
  const s = eo(t, en + 0.6, 0.6);
  const ent = eo(t, 0, 0.5);
  const alto = 440;
  const medio = y - alto / 2;
  return lienzo(
    <g transform={`translate(0 ${(1 - ent) * 160 + 5 * Math.sin(t * 4)})`}>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(0 ${i === 0 ? -55 * s : 25 * s}) rotate(${i === 0 ? -4 * s : 0} 510 ${medio})`}>
          <rect x={250} y={i === 0 ? y - alto : medio} width={520} height={alto / 2} rx={24} fill={i === 0 && s > 0.5 ? C.crema : C.mostaza} stroke={C.tinta} strokeWidth={10} />
          {[1, 2, 3].map((j) => <line key={j} x1={280} x2={740} y1={(i === 0 ? y - alto : medio) + j * 55} y2={(i === 0 ? y - alto : medio) + j * 55} stroke={C.tinta} strokeWidth={4} opacity={0.35} />)}
        </g>
      ))}
      <g transform={`translate(510 ${medio + 130})`}><rect x={-135} y={-68} width={270} height={115} rx={20} fill={C.tinta} /><T x={0} y={20} s={80} c={C.crema}>FIJO</T></g>
      <Tijera x={180 + 560 * p} y={medio} ab={p < 1 ? corta(t) : 14 + 6 * Math.sin(t * 4)} />
    </g>,
  );
};

const GRUPOS = [{x: 165, w: 150, n: 3}, {x: 390, w: 190, n: 8}, {x: 625, w: 170, n: 5}, {x: 850, w: 160, n: 2}];
/** Fichas "GRUPO" con el mismo bloque fijo. `modo` cae | mitad | pilas. */
export const Fichas137: React.FC<{modo: 'cae' | 'mitad' | 'pilas'; en?: number; nomina?: number; duda?: number}> = ({modo, en = 0, nomina, duda}) => {
  const t = useT();
  const base = 1120;
  const yf = modo === 'mitad' && nomina !== undefined ? -0 : 0;
  return lienzo(
    <g transform={`translate(0 ${yf})`}>
      {GRUPOS.map((g, i) => {
        const cae = modo === 'cae' ? eo(t, en + i * 0.35, 0.45) : 1;
        const m = modo === 'mitad' ? eo(t, en + i * 0.1, 0.8) : modo === 'pilas' ? 1 : 0;
        const h = 270 - 135 * m;
        const bob = 5 * Math.sin(t * 4 + i);
        const top = base - 110 - h - (1 - cae) * 380;
        const pilas = modo === 'pilas' ? Math.max(0, Math.round(g.n * eo(t, en + i * 0.15, 1.6))) : 0;
        return (
          <g key={i}>
            <rect x={g.x - g.w / 2} y={base - 100} width={g.w} height={100} rx={18} fill="#FFFFFF" stroke={C.tinta} strokeWidth={7} />
            <T x={g.x} y={base - 36} s={36}>GRUPO</T>
            <g opacity={cae > 0 ? 1 : 0} transform={`translate(0 ${bob})`}>
              {modo === 'mitad' && m > 0 ? <rect x={g.x - 60} y={base - 380} width={120} height={135} fill="none" stroke={C.tinta} strokeWidth={5} strokeDasharray="12 9" /> : null}
              <rect x={g.x - 60} y={top} width={120} height={h} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
              <T x={g.x} y={top + h / 2 + 14} s={40}>FIJO</T>
              {modo === 'pilas' ? <Monedas x={g.x} y={top - 30} n={pilas} c={C.turquesa} /> : null}
              {duda !== undefined && t > duda ? (
                <g opacity={Math.floor(t / 0.35) % 2 ? 1 : 0.35}><T x={g.x} y={top - 55 - g.n * 28} s={90} c={C.teja}>¿?</T></g>
              ) : null}
            </g>
          </g>
        );
      })}
      {nomina !== undefined && t > nomina ? (
        <g transform={`translate(${510 - (1 - eo(t, nomina, 0.4)) * 260} ${600 + 8 * Math.sin(t * 4)}) rotate(-4) scale(0.75)`} opacity={eo(t, nomina, 0.3)}>
          <rect x={-120} y={-150} width={240} height={300} rx={18} fill="#FFFFFF" stroke={C.tinta} strokeWidth={8} />
          {[0, 1, 2].map((j) => <rect key={j} x={-85} y={-110 + j * 40} width={j === 2 ? 110 : 170} height={14} rx={7} fill={C.piedra} />)}
          <T x={0} y={105} s={110}>€</T>
        </g>
      ) : null}
    </g>,
  );
};

/** Barras del fijo cortado: grande (PP) y, en modo 2, también la de 4 diputados. Escala común desde cero. */
export const Corte137: React.FC<{en?: number; chica?: boolean}> = ({en = 0, chica}) => {
  const t = useT();
  const base = 1090, K = 390 / 262586;
  const datos = [
    {x: 290, v: 262586, n: 'PP', txt: '262.586 €'},
    ...(chica ? [{x: 740, v: 37331, n: '4 diputados', txt: '37.331 €'}] : []),
  ];
  return lienzo(
    <g>
      {datos.map((d, i) => {
        const a = chica && i === 0 ? -9 : i === 1 ? 0 : 0;
        const ent = chica && i === 0 ? 1 : eo(t, a, 0.6);
        const cut = eo(t, chica && i === 0 ? -9 : en + (i === 1 ? 0.15 : 0), 0.7);
        const h = d.v * K * ent, c = 15173 * K;
        return (
          <g key={d.n}>
            <rect x={d.x - 125} y={base - h + c * cut} width={250} height={Math.max(0, h - c * cut)} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
            <g transform={`translate(${60 * cut * (i === 0 ? 1 : -1) * 0.5} ${-34 * cut + 4 * Math.sin(t * 5)}) rotate(${(i === 0 ? 5 : -5) * cut} ${d.x} ${base - h})`}>
              <rect x={d.x - 125} y={base - h} width={250} height={c} fill={cut > 0 ? C.teja : C.turquesa} stroke={C.tinta} strokeWidth={5} />
            </g>
            <T x={d.x} y={base - h - 62} s={52}>{d.txt}</T>
            <T x={d.x} y={base + 58} s={46}>{d.n}</T>
          </g>
        );
      })}
      <line x1={80} y1={base} x2={920} y2={base} stroke={C.tinta} strokeWidth={8} />
      {eo(t, en, 0.3) > 0 || chica ? (
        <g transform={`translate(${chica ? 515 : 680} ${chica ? 760 : 800}) scale(${1 + 0.05 * Math.sin(t * 6)})`} opacity={chica ? 1 : eo(t, en + 0.3, 0.3)}>
          <rect x={-165} y={-55} width={330} height={105} rx={18} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
          <T x={0} y={18} s={52}>−15.173 €</T>
        </g>
      ) : null}
      {chica ? null : <Tijera x={-140 + 560 * eo(t, en - 0.5, 0.8)} y={base - 390 + 30} ab={corta(t)} k={0.5 * (t > en - 0.5 && t < en + 0.8 ? 1 : 0)} />}
    </g>,
  );
};

const Megafono: React.FC<{x: number; y: number; t: number; i: number}> = ({x, y, t, i}) => (
  <g transform={`translate(${x} ${y}) rotate(${6 * Math.sin(t * 6 + i)})`}>
    <path d="M-55 -18 L30 -60 V60 L-55 18 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-85} y={-20} width={34} height={40} rx={8} fill={C.tinta} />
    <path d="M-45 20 L-30 70 H-8 L-20 28" fill={C.tinta} />
    <path d="M50 -30 Q70 0 50 30 M72 -46 Q105 0 72 46" fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 5 + i))} />
  </g>
);
/** Tarjetas con megáfono, todas del mismo tamaño. */
export const Tarjetas137: React.FC<{items: {n: string; en: number}[]; y?: number}> = ({items, y = 690}) => {
  const t = useT();
  return lienzo(
    <g>
      {items.map((it, i) => {
        if (t < it.en) return null;
        const k = eo(t, it.en, 0.35);
        const cx = i % 2 ? 730 : 290, cy = y + Math.floor(i / 2) * 310;
        return (
          <g key={it.n} transform={`translate(${cx} ${cy + (1 - k) * 60 + 5 * Math.sin(t * 4 + i)}) scale(${0.85 + 0.15 * k})`} opacity={k}>
            <rect x={-205} y={-135} width={410} height={270} rx={28} fill="#FFFFFF" stroke={C.tinta} strokeWidth={8} />
            <Megafono x={0} y={-40} t={t} i={i} />
            <T x={0} y={100} s={it.n.length > 10 ? 40 : 56}>{it.n}</T>
          </g>
        );
      })}
    </g>,
  );
};

/** Euros al mes por diputado: 4 diputados frente a PP, eje desde cero. */
export const Dos137: React.FC<{enA?: number; enB?: number}> = ({enA = 0.2, enB = 2}) => {
  const t = useT();
  const base = 1090, K = 460 / 9333;
  return lienzo(
    <g>
      {[{x: 290, v: 9333, n: '4 diputados', txt: '9.333 €', en: enA, c: C.mostaza}, {x: 730, v: 1974, n: 'PP', txt: '1.974 €', en: enB, c: C.turquesa}].map((d) => {
        const h = d.v * K * eo(t, d.en, 0.9);
        const o = t > d.en ? 1 : 0;
        return (
          <g key={d.n}>
            <rect x={d.x - 125} y={base - h} width={250} height={h} fill={d.c} stroke={C.tinta} strokeWidth={7} />
            <g opacity={o}><T x={d.x} y={base - h - 24 + 5 * Math.sin(t * 5)} s={72}>{d.txt}</T></g>
            <T x={d.x} y={base + 58} s={46}>{d.n}</T>
          </g>
        );
      })}
      <line x1={80} y1={base} x2={920} y2={base} stroke={C.tinta} strokeWidth={8} />
    </g>,
  );
};

/** Ejemplo: 133 monedas de 120 € (15.960 €) frente al recorte de 15.173 €. */
export const Gana137: React.FC<{en?: number; gana?: number}> = ({en = 0.3, gana = 3}) => {
  const t = useT();
  const base = 1090, K = 330 / 15960;
  const hr = 15173 * K;
  const n = Math.round(133 * eo(t, en, gana - en));
  const filas = 19, cols = 7, dh = 330 / filas;
  return lienzo(
    <g>
      <g transform="translate(510 590)"><rect x={-150} y={-42} width={300} height={82} rx={16} fill={C.tinta} /><T x={0} y={18} s={50} c={C.crema}>EJEMPLO</T></g>
      <rect x={150} y={base - hr} width={230} height={hr} fill={C.teja} stroke={C.tinta} strokeWidth={6} />
      <T x={265} y={base - hr - 22} s={48}>−15.173 €</T>
      <T x={265} y={base + 58} s={44}>recorte</T>
      {Array.from({length: n}, (_, i) => <circle key={i} cx={600 + (i % cols) * 36} cy={base - dh / 2 - Math.floor(i / cols) * dh} r={10} fill={C.mostaza} stroke={C.tinta} strokeWidth={3} />)}
      <T x={708} y={base + 58} s={44}>133 × 120 €</T>
      <line x1={110} y1={base - hr} x2={880} y2={base - hr} stroke={C.tinta} strokeWidth={6} strokeDasharray="18 12" strokeDashoffset={-t * 30} />
      <line x1={110} y1={base} x2={880} y2={base} stroke={C.tinta} strokeWidth={8} />
      {t > gana ? (
        <g transform={`translate(640 688) scale(${1 + 0.3 * (1 - eo(t, gana, 0.25)) + 0.04 * Math.sin(t * 6)})`}>
          <rect x={-225} y={-52} width={450} height={104} rx={18} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
          <T x={0} y={19} s={54}>+787 € al mes</T>
        </g>
      ) : null}
    </g>,
  );
};

const Silla: React.FC<{x: number; y: number; on: boolean}> = ({x, y, on}) => (
  <g transform={`translate(${x} ${y})`} fill={on ? C.mostaza : C.piedra} stroke={C.tinta} strokeWidth={7}>
    <rect x={-55} y={-100} width={110} height={110} rx={26} />
    <rect x={-70} y={2} width={140} height={34} rx={14} />
    <rect x={-55} y={36} width={16} height={50} /><rect x={39} y={36} width={16} height={50} />
  </g>
);
/** Nueve sillas de la Mesa; cinco se iluminan. */
export const Sillas137: React.FC<{en: number}> = ({en}) => {
  const t = useT();
  return lienzo(
    <g>
      <rect x={60} y={680} width={900} height={460} rx={34} fill={C.crema} opacity={0.95} />
      {Array.from({length: 9}, (_, i) => {
        const x = i < 5 ? 160 + i * 175 : 248 + (i - 5) * 175;
        return <Silla key={i} x={x} y={(i < 5 ? 820 : 1020) + 5 * Math.sin(t * 4 + i)} on={i < 5 && t > en + i * 0.18} />;
      })}
    </g>,
  );
};

/** Bloques iguales frente a pilas de distinta altura. */
export const Duda137: React.FC = () => {
  const t = useT();
  const sel = Math.floor(t / 0.9) % 2;
  return lienzo(
    <g>
      {[0, 1].map((l) => (
        <g key={l} transform={`translate(0 ${sel === l ? -14 : 0})`}>
          <rect x={l ? 520 : 70} y={620} width={420} height={520} rx={30} fill="#FFFFFF" stroke={sel === l ? C.mostaza : C.tinta} strokeWidth={sel === l ? 16 : 7} />
          {[0, 1, 2].map((i) => {
            const x = (l ? 605 : 155) + i * 125;
            const h = (l ? [400, 230, 90][i] : 210) * eo(t, i * 0.15, 0.6);
            return <rect key={i} x={x - 45} y={1100 - h} width={90} height={h} rx={10} fill={l ? C.turquesa : C.mostaza} stroke={C.tinta} strokeWidth={6} />;
          })}
        </g>
      ))}
    </g>,
  );
};

/** Tijeras que cruzan (bucle en el cierre). */
export const Cruce137: React.FC<{y?: number; dur?: number}> = ({y = 1350, dur = 3}) => {
  const t = useT();
  const x = 180 + 600 * eo(t, 0, dur);
  return lienzo(
    <g>
      <line x1={0} y1={y} x2={x} y2={y} stroke={C.tinta} strokeWidth={10} strokeDasharray="40 18" />
      <Tijera x={x} y={y} ab={corta(t)} />
    </g>,
  );
};

export const REGISTRO_137 = {foto137: Foto137, gancho137: Gancho137, parte137: Parte137, fichas137: Fichas137, corte137: Corte137, tarjetas137: Tarjetas137, dos137: Dos137, gana137: Gana137, sillas137: Sillas137, duda137: Duda137, cruce137: Cruce137};
