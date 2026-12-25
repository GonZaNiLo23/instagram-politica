import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, PARTIDOS} from '../tema';
import {useSalida} from './util';
import {puntosHemiciclo} from './Hemiciclo';

/** Pieza 129 (carburantes, RDL 49/2026). REGISTRO_C129: enero129, barras129, precio129, boe129, plazo129, caminos129,
 * mayoria129, tarjetas129, botones129. Tiempos de ESCENA (s). Contenido entre y 540 y 1140, x 60..940. */
const useT = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const lienzo = (children: React.ReactNode, o = 1) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: o}}>{children}</svg>
);
const T: React.FC<{x: number; y: number; s?: number; c?: string; f?: string; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 64, c = C.tinta, f = F.titular, a = 'middle', o = 1, children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={f === F.titular ? 400 : 700} fontSize={s} fill={c} opacity={o}>{children}</text>
);
const Surtidor: React.FC<{x: number; y: number; k?: number; color?: string}> = ({x, y, k = 1, color = C.turquesa}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-60} y={-90} width={100} height={180} rx={14} fill={color} />
    <rect x={-42} y={-68} width={64} height={52} rx={6} fill={C.crema} />
    <path d="M40 -40 H66 V40 Q66 62 84 62 Q100 62 100 40 V-30 L72 -64" fill="none" />
    <path d="M-76 90 H56" fill="none" />
  </g>
);

/** Calendario: enero 2027 (empieza en viernes) se enciende; febrero en gris con «?». */
export const Enero129: React.FC<{llenaEn?: number}> = ({llenaEn = 0.6}) => {
  const t = useT();
  const bob = Math.sin(t * 3) * 6;
  const k = eo(t, llenaEn, llenaEn + 1.4);
  const dias = [];
  for (let d = 0; d < 31; d++) {
    const p = d + 4;
    const x = 90 + (p % 7) * 86;
    const y = 700 + Math.floor(p / 7) * 76;
    const on = d < 31 * k;
    dias.push(
      <g key={d}>
        <rect x={x} y={y} width={76} height={66} rx={10} fill={on ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={4} />
        <T x={x + 38} y={y + 46} s={34} f={F.cifra}>{d + 1}</T>
      </g>,
    );
  }
  const feb = eo(t, llenaEn + 1.2, llenaEn + 1.7);
  return lienzo(
    <g transform={`translate(0 ${bob})`}>
      <T x={388} y={660} s={72}>ENERO 2027</T>
      {dias}
      <g opacity={feb}>
        <rect x={720} y={700} width={220} height={370} rx={18} fill={C.piedra} stroke={C.tinta} strokeWidth={6} />
        <T x={830} y={780} s={64} c={C.tinta}>FEB</T>
        <g transform={`translate(830 950) scale(${1 + 0.08 * Math.sin(t * 5)})`}><T x={0} y={40} s={140} c={C.crema}>?</T></g>
      </g>
    </g>,
  );
};

/** Rebaja del impuesto, diciembre → enero: dos barras desde cero; en `gasEn` la de gasolina baja de 20 a 15. */
export const Barras129: React.FC<{gasEn?: number}> = ({gasEn = 2}) => {
  const t = useT();
  const sube = eo(t, 0.05, 0.6);
  const baja = eo(t, gasEn + 0.4, gasEn + 1.6);
  const base = 1070;
  const U = 19;
  const bob = Math.sin(t * 3) * 4;
  const hD = 20 * U * sube;
  const hG = (20 - 5 * baja) * U * sube;
  const barra = (x: number, h: number, color: string) => <rect x={x} y={base - h} width={260} height={h} fill={color} stroke={C.tinta} strokeWidth={7} />;
  return lienzo(
    <g>
      {barra(150, hD, C.turquesa)}
      {barra(580, hG, C.mostaza)}
      <line x1={90} y1={base} x2={930} y2={base} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
      <T x={280} y={base + 72}>DIÉSEL</T>
      <T x={710} y={base + 72}>GASOLINA</T>
      <g transform={`translate(0 ${bob})`}>
        <T x={280} y={base - hD - 30} s={84} f={F.cifra}>20</T>
        <T x={710} y={base - hG + 100 * baja - 30 * (1 - baja)} s={84} f={F.cifra}>{baja < 0.5 ? '20' : '15'}</T>
      </g>
      <g opacity={baja}>
        <rect x={580} y={base - 20 * U} width={260} height={5 * U} fill="none" stroke={C.tinta} strokeWidth={5} strokeDasharray="16 12" />
        <g transform={`translate(0 ${bob})`}><T x={710} y={base - 20 * U + 70} s={72} c={C.teja} f={F.cifra}>−5</T></g>
      </g>
    </g>,
  );
};

/** Línea de precio esquemática que se aplana, sin cifras ni ejes numéricos. */
export const Precio129: React.FC<{en?: number}> = ({en = 0.1}) => {
  const t = useT();
  const k = interpolate(t, [en, en + 3.6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const d = 'M110 1020 C230 990 290 850 440 810 C520 790 560 790 640 790 L922 790';
  const px = 930;
  return lienzo(
    <g>
      <g transform={`translate(0 ${Math.sin(t * 3) * 10})`}>
      <path d="M100 600 V1100 H940" fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.turquesa} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
      <circle cx={px - 8} cy={790} r={22 + 8 * Math.abs(Math.sin(t * 4))} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} opacity={cl((k - 0.95) * 20)} />
      <T x={140} y={650} s={48} a="start">PRECIO</T>
      <T x={930} y={1070} s={44} f={F.texto} a="end">Esquema ilustrativo</T>
      </g>
    </g>,
  );
};

/** Página esquemática del BOE. */
export const Boe129: React.FC<{hasta?: number}> = ({hasta}) => {
  const t = useT();
  const s = useSalida(hasta);
  const p = eo(t, 0.0, 0.5);
  return lienzo(
    <g transform={`translate(500 ${850 + (1 - p) * 90 + Math.sin(t * 3) * 7}) scale(${0.9 + 0.1 * p + t * 0.015}) rotate(${-2 + Math.sin(t * 2)})`} opacity={p}>
      <rect x={-230} y={-290} width={460} height={580} rx={18} fill="#FFFFFF" stroke={C.tinta} strokeWidth={8} />
      <T x={0} y={-160} s={130}>BOE</T>
      <rect x={-180} y={-120} width={360} height={10} fill={C.tinta} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-180} y={-60 + i * 52} width={(i === 5 ? 220 : 360) * eo(t, 0.3 + i * 0.25, 0.8 + i * 0.25)} height={20} rx={8} fill={i === 2 ? C.mostaza : C.piedra} />)}
    </g>,
    s,
  );
};

/** 30 casillas «días hábiles» que se llenan. */
export const Plazo129: React.FC<{dur?: number}> = ({dur = 3}) => {
  const t = useT();
  const n = Math.floor(30 * interpolate(t, [0.2, 0.2 + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const bob = Math.sin(t * 3) * 5;
  const cel = [];
  for (let i = 0; i < 30; i++) {
    const x = 95 + (i % 6) * 140;
    const y = 640 + Math.floor(i / 6) * 84;
    cel.push(<rect key={i} x={x} y={y} width={116} height={66} rx={12} fill={i < n ? C.turquesa : '#FFFFFF'} stroke={C.tinta} strokeWidth={5} />);
  }
  return lienzo(
    <g transform={`translate(0 ${bob})`}>
      {cel}
      <T x={505} y={1130} s={80}>días hábiles</T>
    </g>,
  );
};

/** Dos caminos: check (convalidar) y aspa (derogar). En `sigueEn` se ilumina la rebaja «en vigor»; en `derEn` el surtidor del camino del aspa apaga la etiqueta. */
export const Caminos129: React.FC<{sigueEn?: number; derEn?: number}> = ({sigueEn = 99, derEn = 99}) => {
  const t = useT();
  const k = eo(t, 0.05, 0.7);
  const sig = eo(t, sigueEn, sigueEn + 0.4);
  const der = eo(t, derEn + 0.5, derEn + 1.1);
  const foco = eo(t, derEn, derEn + 0.4);
  const flota = Math.sin(t * 3.2) * 9;
  const rama = (d: string) => <path d={d} fill="none" stroke={C.tinta} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />;
  const etiqueta = (x: number, on: boolean) => (
    <g>
      <rect x={x - 170} y={1052} width={340} height={96} rx={20} fill={on ? C.mostaza : C.piedra} stroke={C.tinta} strokeWidth={6} />
      <T x={x} y={1124} s={64}>REBAJA</T>
    </g>
  );
  return lienzo(
    <g>
      {rama('M500 560 C500 620 270 600 270 680')}
      {rama('M500 560 C500 620 730 600 730 680')}
      <g opacity={k * (1 - 0.6 * foco)} transform={`translate(0 ${flota})`}>
        <circle cx={270} cy={755} r={74} fill={C.turquesa} stroke={C.tinta} strokeWidth={7} />
        <path d="M235 757 L260 785 L308 728" fill="none" stroke={C.crema} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g opacity={k} transform={`translate(730 ${755 - flota}) scale(${1 + 0.14 * foco})`}>
        <circle cx={0} cy={0} r={74} fill={C.teja} stroke={C.tinta} strokeWidth={7} />
        <path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke={C.crema} strokeWidth={18} strokeLinecap="round" />
      </g>
      <g opacity={sig} transform={`translate(0 ${flota * 0.6})`}>
        <g opacity={1 - foco}>
          <Surtidor x={500} y={940} />
          {etiqueta(500, true)}
        </g>
      </g>
      <g opacity={foco} transform={`translate(0 ${flota * 0.6})`}>
        <Surtidor x={720} y={940} color={der > 0.5 ? C.piedra : C.turquesa} />
        {etiqueta(720, der < 0.5)}
        <path d="M590 1138 L850 1062" stroke={C.teja} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - der} opacity={der > 0 ? 1 : 0} />
      </g>
    </g>,
  );
};

/** 350 puntos: 132 (PP) y luego 52 (VOX); la línea del 176 se cruza y parpadea. */
export const Mayoria129: React.FC<{ppEn?: number; voxEn?: number}> = ({ppEn = 0.1, voxEn = 1.2}) => {
  const t = useT();
  const pts = React.useMemo(() => puntosHemiciclo(350, 10, 420), []);
  const a = eo(t, ppEn, ppEn + 1.0);
  const b = eo(t, voxEn, voxEn + 0.9);
  const mid = pts[175];
  const cx = 505;
  const base = 1020;
  const par = t > voxEn + 0.8 ? 0.55 + 0.45 * Math.abs(Math.cos(t * 6)) : 1;
  return lienzo(
    <g>
      {pts.map((p, i) => {
        const color = i < 132 * a ? PARTIDOS.PP : i >= 132 && i < 132 + 52 * b ? PARTIDOS.VOX : '#C3C9D4';
        return <circle key={i} cx={cx + p.x} cy={base + p.y} r={10.5 + (i < 184 ? Math.max(0, Math.sin(t * 5 - i * 0.05)) * 1.5 : 0)} fill={color} />;
      })}
      <g opacity={par}>
        <line x1={cx + mid.x} y1={base - 440} x2={cx + mid.x} y2={base - 130} stroke={C.tinta} strokeWidth={8} strokeDasharray="14 10" />
      </g>
      <g>
        <rect x={120} y={1052} width={44} height={44} rx={8} fill={PARTIDOS.PP} stroke={C.tinta} strokeWidth={4} />
        <T x={184} y={1098} a="start">PP 132</T>
        <rect x={590} y={1052} width={44} height={44} rx={8} fill={PARTIDOS.VOX} stroke={C.tinta} strokeWidth={4} opacity={cl(b * 3)} />
        <T x={654} y={1098} a="start" o={cl(b * 3)}>VOX 52</T>
      </g>
    </g>,
  );
};

/** Dos tarjetas iguales (PP, VOX) con su voto; recuento 62 · 6 · 1; en VOX, flecha hasta la línea «mínimo UE». */
export const Tarjetas129: React.FC<{ppEn?: number; voxEn?: number; minEn?: number}> = ({ppEn = 3, voxEn = 7, minEn = 9}) => {
  const t = useT();
  const flecha = eo(t, minEn + 0.2, minEn + 1.2);
  const carta = (x: number, nombre: string, color: string, en: number, voto: string | null, extra?: React.ReactNode) => {
    const p = eo(t, en, en + 0.4);
    const y = Math.sin(t * 3 + x) * 6;
    return (
      <g transform={`translate(0 ${y})`}>
        <rect x={x} y={560} width={420} height={390} rx={24} fill="#FFFFFF" stroke={C.tinta} strokeWidth={7} />
        <rect x={x + 28} y={586} width={364} height={22} rx={11} fill={color} />
        <T x={x + 210} y={705} s={90}>{nombre}</T>
        {voto ? (
          <g opacity={p} transform={`translate(${x + 210} 774) scale(${1.25 - 0.25 * p})`}>
            <T x={0} y={34} s={96} c={voto === 'NO' ? C.teja : C.turquesa}>{voto}</T>
          </g>
        ) : null}
        {extra}
      </g>
    );
  };
  const col = (x: number, n: string, l: string, en: number) => (
    <g opacity={eo(t, en, en + 0.4)}>
      <T x={x} y={1052} s={84} f={F.cifra}>{n}</T>
      <T x={x} y={1112} s={44} f={F.texto}>{l}</T>
    </g>
  );
  return lienzo(
    <g>
      {carta(60, 'PP', PARTIDOS.PP, 0, t >= ppEn ? 'SÍ' : null)}
      {carta(520, 'VOX', PARTIDOS.VOX, 0, t >= voxEn ? 'NO' : null, (
        <g opacity={eo(t, minEn, minEn + 0.3)}>
          <path d={`M730 830 V${830 + 20 * flecha} M714 ${816 + 20 * flecha} L730 ${832 + 20 * flecha} L746 ${816 + 20 * flecha}`} fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <line x1={555} y1={862} x2={905} y2={862} stroke={C.tinta} strokeWidth={6} strokeDasharray="16 10" />
          <T x={730} y={910} s={48} f={F.texto}>mínimo UE</T>
        </g>
      ))}
      {col(190, '62', 'a favor', 1.0)}
      {col(505, '6', 'en contra', 1.4)}
      {col(810, '1', 'abstención', 1.8)}
    </g>,
  );
};

export const Botones129: React.FC = () => {
  const t = useT();
  const boton = (y: number, texto: string, color: string, tc: string, en: number, fase: number) => {
    const p = eo(t, en, en + 0.4);
    const k = 1 + 0.04 * Math.max(0, Math.sin(t * 4 + fase));
    return (
      <g opacity={p} transform={`translate(505 ${y + (1 - p) * 60}) scale(${k})`}>
        <rect x={-330} y={-85} width={660} height={170} rx={36} fill={color} stroke={C.tinta} strokeWidth={8} />
        <T x={0} y={34} s={92} c={tc}>{texto}</T>
      </g>
    );
  };
  return lienzo(<g>{boton(720, 'Mantener', C.crema, C.tinta, 0.2, 0)}{boton(950, 'Quitar', C.tinta, C.crema, 0.45, Math.PI)}</g>);
};

export const REGISTRO_C129: Record<string, React.FC<any>> = {
  enero129: Enero129, barras129: Barras129, precio129: Precio129, boe129: Boe129, plazo129: Plazo129,
  caminos129: Caminos129, mayoria129: Mayoria129, tarjetas129: Tarjetas129, botones129: Botones129,
};
