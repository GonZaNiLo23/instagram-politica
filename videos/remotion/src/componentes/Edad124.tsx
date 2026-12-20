import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 124 (Mesa de edad, 23-D). REGISTRO_ED124: reglaEd (regla 0-100 años con marcador que salta a 75 y golpe de cifra), diputadoEd (busto sin cara),
 * candadoEd (candado que cae + etiqueta debajo), mesaEd (presidente + dos secretarios), pasosEd (4 casillas numeradas con panel), mandoEd (relevo de la Presidencia),
 * resaltaEd (cita con la palabra resaltada). Tiempos de ESCENA. Todo en x ≤ 940. Balanceo suave anti-quietud. */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps};
};
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const eb = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))});
const lienzo = (children: React.ReactNode, s = 1, dy = 0) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(0 ${dy})`}>{children}</g>
    </svg>
  </div>
);
const bal = (t: number, a = 5, f = 2.2) => Math.sin(t * f) * a;
const T = (x: number, y: number, s: string, tam: number, fill: string = C.tinta, o: {anchor?: 'start' | 'middle' | 'end'; font?: string; op?: number; sc?: string} = {}) => (
  <text x={x} y={y} textAnchor={o.anchor ?? 'start'} fontFamily={o.font ?? F.texto} fontWeight={700} fontSize={tam} fill={fill} opacity={o.op ?? 1} stroke={o.sc} strokeWidth={o.sc ? 8 : 0} paintOrder="stroke">{s}</text>
);

/** Busto sin cara, centrado en (0,0) con altura ~ s. */
const Busto: React.FC<{s: number; fill: string; stroke?: string; op?: number}> = ({s, fill, stroke = C.tinta, op = 1}) => (
  <g opacity={op}>
    <path d={`M ${-s * 0.5} ${s * 0.5} C ${-s * 0.5} ${s * 0.02}, ${-s * 0.28} ${-s * 0.04}, 0 ${-s * 0.04} C ${s * 0.28} ${-s * 0.04}, ${s * 0.5} ${s * 0.02}, ${s * 0.5} ${s * 0.5} Z`} fill={fill} stroke={stroke} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={0} cy={-s * 0.26} r={s * 0.24} fill={fill} stroke={stroke} strokeWidth={7} />
  </g>
);

/** Regla de edades 0-100: el marcador salta a 75 y la cifra golpea. `ya`: ya en 75 (sin salto). `claro`: texto crema (sobre foto con velo). x0 = inicio de la cifra. */
export const ReglaEd: React.FC<{y?: number; en?: number; golpeEn?: number; ya?: boolean; claro?: boolean; hasta?: number}> = ({y = 820, en = 0, golpeEn = 1.0, ya = false, claro = true, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const tx = claro ? C.crema : C.tinta;
  const x0 = 100, ancho = 780;
  const px = (v: number) => x0 + (v / 100) * ancho;
  const k = ya ? 1 : eo(t, en, en + 0.9);
  const mx = px(75 * k);
  const g = ya ? 1 : eb(t, golpeEn, golpeEn + 0.35);
  const aparece = ya ? 1 : eo(t, golpeEn, golpeEn + 0.15);
  const pulso = 1 + 0.05 * Math.sin(t * 5);
  const ty = y + 250;
  return lienzo(
    <g>
      <g transform={`translate(60 ${y + 175}) scale(${Math.max(0.001, g * pulso)})`} opacity={aparece}>
        {T(0, 0, '75', 200, C.mostaza, {font: F.cifra, sc: C.tinta})}
      </g>
      <g opacity={aparece}>{T(330, y + 175, 'AÑOS', 80, tx, {font: F.titular})}</g>
      <rect x={x0} y={ty} width={ancho} height={34} rx={17} fill={claro ? C.crema : C.piedra} opacity={0.35} stroke={C.tinta} strokeWidth={5} />
      <rect x={x0} y={ty} width={Math.max(0, mx - x0)} height={34} rx={17} fill={C.turquesa} stroke={C.tinta} strokeWidth={5} />
      {[0, 25, 50, 75, 100].map((v) => <line key={v} x1={px(v)} y1={ty + 34} x2={px(v)} y2={ty + 62} stroke={tx} strokeWidth={6} strokeLinecap="round" />)}
      <g transform={`translate(${mx} ${ty - 6 + bal(t, 4, 3)})`}>
        <polygon points="-24,-44 24,-44 0,2" fill={C.mostaza} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>, s, bal(t, 3, 1.7));
};

/** Diputado de edad: busto sin cara en un escaño. x,y = centro. */
export const DiputadoEd: React.FC<{x?: number; y?: number; tam?: number; color?: string; en?: number; hasta?: number}> = ({x = 300, y = 900, tam = 280, color = C.crema, en = 0.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eb(t, en, en + 0.45);
  return lienzo(
    <g transform={`translate(${x} ${y + bal(t, 6)}) scale(${Math.max(0.001, k)})`}>
      <rect x={-tam * 0.62} y={tam * 0.36} width={tam * 1.24} height={tam * 0.2} rx={20} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
      <Busto s={tam} fill={color} />
    </g>, s);
};

/** Candado que cae y se cierra; la etiqueta va debajo. x = centro. */
export const CandadoEd: React.FC<{x?: number; y?: number; etiqueta?: string; en?: number; claro?: boolean; hasta?: number}> = ({x = 720, y = 820, etiqueta = 'ART. 2', en = 0.8, claro = true, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eb(t, en, en + 0.5);
  const cierra = eo(t, en + 0.5, en + 0.75);
  const dy = (1 - k) * -200;
  return lienzo(
    <g opacity={Math.min(1, k * 4)}>
      <g transform={`translate(${x} ${y + dy + bal(t, 5, 3)})`}>
        <path d={`M -48 0 L -48 ${-70 + (1 - cierra) * -36} A 48 48 0 0 1 48 ${-70 + (1 - cierra) * -36} L 48 0`} fill="none" stroke={C.tinta} strokeWidth={22} strokeLinecap="round" />
        <path d={`M -48 0 L -48 ${-70 + (1 - cierra) * -36} A 48 48 0 0 1 48 ${-70 + (1 - cierra) * -36} L 48 0`} fill="none" stroke={C.piedra} strokeWidth={10} strokeLinecap="round" />
        <rect x={-95} y={0} width={190} height={150} rx={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
        <circle cx={0} cy={64} r={18} fill={C.tinta} />
        <rect x={-6} y={70} width={12} height={40} rx={5} fill={C.tinta} />
      </g>
      <g opacity={eo(t, en + 0.5, en + 0.8)}>{T(x, y + 260, etiqueta, 72, claro ? C.crema : C.tinta, {anchor: 'middle', font: F.titular, sc: claro ? C.tinta : undefined})}</g>
    </g>, s);
};

/** Mesa: presidente (centro, grande) y dos secretarios (lados, pequeños, mismo gris). Etiquetas VOX y PSOE a la vez. */
export const MesaEd: React.FC<{y?: number; presEn?: number; secEn?: number; etqEn?: number; hasta?: number; etqIzq?: string; etqDer?: string}> = ({y = 900, presEn = 0.1, secEn = 4.0, etqEn = 7.0, hasta, etqIzq = 'VOX', etqDer = 'PSOE'}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const kp = eb(t, presEn, presEn + 0.5);
  const ks = eb(t, secEn, secEn + 0.5);
  const ke = eo(t, etqEn, etqEn + 0.3);
  return lienzo(
    <g>
      <g transform={`translate(${540 - 30} ${y + 14 + bal(t, 5)})`}>
        <g transform={`scale(${Math.max(0.001, kp)})`}><Busto s={230} fill={C.turquesa} /></g>
      </g>
      <g transform={`translate(190 ${y + 54 + bal(t, 5, 2.6)}) scale(${Math.max(0.001, ks)})`}><Busto s={140} fill={C.piedra} /></g>
      <g transform={`translate(790 ${y + 54 + bal(t, 5, 2.9)}) scale(${Math.max(0.001, ks)})`}><Busto s={140} fill={C.piedra} /></g>
      <rect x={70} y={y + 130} width={800} height={34} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} opacity={eo(t, presEn, presEn + 0.3)} />
      <g opacity={ke}>
        {T(190, y + 232, etqIzq, 64, C.tinta, {anchor: 'middle', font: F.titular})}
        {T(790, y + 232, etqDer, 64, C.tinta, {anchor: 'middle', font: F.titular})}
      </g>
    </g>, s);
};

type Panel = 'rollo' | 'mesa' | 'ninguno';
/** Cuatro casillas numeradas que se encienden una a una (en = segundos de escena); panel debajo (rollo con ELECTOS/RECURSOS, o la Mesa). */
export const PasosEd: React.FC<{y?: number; ens: number[]; rolloEn?: number; recursosEn?: number; mesaEn?: number; hasta?: number}> = ({y = 700, ens, rolloEn = 99, recursosEn = 99, mesaEn = 99, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const w = 200, gap = 26, x0 = 60;
  const ico = (i: number) => {
    switch (i) {
      case 0: return <g><rect x={-46} y={30} width={92} height={18} rx={6} fill={C.tinta} /><rect x={-14} y={-6} width={28} height={40} fill={C.tinta} /><rect x={-48} y={-50} width={96} height={46} rx={10} fill={C.tinta} /></g>;
      case 1: return <g><rect x={-40} y={-52} width={80} height={104} rx={8} fill={C.crema} stroke={C.tinta} strokeWidth={7} /><line x1={-24} y1={-24} x2={24} y2={-24} stroke={C.tinta} strokeWidth={7} strokeLinecap="round" /><line x1={-24} y1={0} x2={24} y2={0} stroke={C.tinta} strokeWidth={7} strokeLinecap="round" /><line x1={-24} y1={24} x2={8} y2={24} stroke={C.tinta} strokeWidth={7} strokeLinecap="round" /></g>;
      case 2: return <g><rect x={-46} y={-44} width={92} height={88} rx={10} fill={C.crema} stroke={C.tinta} strokeWidth={7} /><circle cx={-46} cy={-44} r={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} /><circle cx={46} cy={44} r={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} /></g>;
      default: return <g><rect x={-52} y={-8} width={104} height={62} rx={8} fill={C.tinta} /><rect x={-26} y={-28} width={52} height={36} rx={4} fill={C.crema} stroke={C.tinta} strokeWidth={6} /><line x1={-26} y1={-8} x2={26} y2={-8} stroke={C.tinta} strokeWidth={8} /></g>;
    }
  };
  const kr = eb(t, rolloEn, rolloEn + 0.5);
  const km = eb(t, mesaEn, mesaEn + 0.5);
  return lienzo(
    <g>
      {ens.map((en, i) => {
        const k = eb(t, en, en + 0.4);
        const act = t >= en && (i === ens.length - 1 || t < ens[i + 1]);
        const cx = x0 + i * (w + gap) + w / 2;
        return (
          <g key={i} transform={`translate(${cx} ${y + w / 2}) scale(${Math.max(0.001, k)})`} opacity={Math.min(1, k * 3)}>
            <rect x={-w / 2} y={-w / 2} width={w} height={w} rx={26} fill={C.crema} stroke={act ? C.mostaza : C.tinta} strokeWidth={act ? 14 : 8} />
            {T(-w / 2 + 22, -w / 2 + 70, String(i + 1), 76, C.mostaza, {font: F.cifra, sc: C.tinta})}
            <g transform={`translate(8 34) scale(0.9)`}>{ico(i)}</g>
          </g>
        );
      })}
      {rolloEn < 90 ? (
        <g transform={`translate(0 ${(1 - kr) * 40})`} opacity={Math.min(1, kr * 2) * (1 - eo(t, mesaEn - 0.2, mesaEn))}>
          <rect x={120} y={y + 250} width={700} height={190} rx={22} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
          <rect x={90} y={y + 236} width={34} height={218} rx={17} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
          <rect x={816} y={y + 236} width={34} height={218} rx={17} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
          {T(180, y + 322, 'ELECTOS', 64, C.tinta, {font: F.titular})}
          <g opacity={eo(t, recursosEn, recursosEn + 0.3)}>{T(180, y + 410, 'RECURSOS', 64, C.tinta, {font: F.titular})}</g>
        </g>
      ) : null}
      {mesaEn < 90 ? (
        <g transform={`translate(0 ${(1 - km) * 40})`} opacity={Math.min(1, km * 2)}>
          {Array.from({length: 9}, (_, i) => {
            const z = i === 0 ? 98 : 72;
            const xx = i === 0 ? 70 : 70 + 98 + 30 + (i - 1) * 84 + 0;
            const yy = y + 240 + (i === 0 ? 0 : 20);
            return <rect key={i} x={xx} y={yy} width={z} height={z} rx={z * 0.2} fill={i === 0 ? C.turquesa : C.crema} stroke={C.tinta} strokeWidth={6} />;
          })}
          {T(70, y + 420, 'MESA', 64, C.tinta, {font: F.titular})}
        </g>
      ) : null}
    </g>, s, bal(t, 3));
};

/** Relevo: el busto de edad se desliza a la izquierda y se atenúa; la Presidencia elegida ocupa el centro con maza. */
export const MandoEd: React.FC<{y?: number; en?: number; relevoEn?: number; hasta?: number}> = ({y = 800, en = 0.1, relevoEn = 1.4, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eb(t, en, en + 0.45);
  const r = eo(t, relevoEn, relevoEn + 0.7);
  const kn = eb(t, relevoEn + 0.3, relevoEn + 0.85);
  const golpe = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - relevoEn - 1.0) / 0.5)));
  const xv = 540 - 330 * r;
  return lienzo(
    <g>
      <g transform={`translate(${xv} ${y + 90 + bal(t, 5)}) scale(${Math.max(0.001, k) * (1 - 0.25 * r)})`} opacity={1 - 0.55 * r}>
        <Busto s={260} fill={C.piedra} />
      </g>
      <g transform={`translate(600 ${y + 90 + bal(t, 5, 2.8)}) scale(${Math.max(0.001, kn)})`} opacity={Math.min(1, kn * 2)}>
        <Busto s={300} fill={C.turquesa} />
        <g transform={`translate(150 ${60 - golpe * 20}) rotate(${-30 + golpe * 50})`}>
          <rect x={-8} y={-10} width={16} height={110} rx={6} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
          <rect x={-40} y={-36} width={80} height={44} rx={10} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
        </g>
      </g>
      <g opacity={eo(t, relevoEn + 0.6, relevoEn + 0.9)}>{T(600, y + 330, 'PRESIDENCIA', 64, C.tinta, {anchor: 'middle', font: F.titular})}{T(600, y + 400, 'ELEGIDA', 64, C.tinta, {anchor: 'middle', font: F.titular})}</g>
    </g>, s);
};

/** Cita con la palabra resaltada con marcador mostaza. */
export const ResaltaEd: React.FC<{y?: number; palabra?: string; en?: number; hasta?: number}> = ({y = 880, palabra = '«INICIALMENTE»', en = 0.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en, en + 0.4);
  const m = eo(t, en + 0.3, en + 0.9);
  const w = 800;
  return lienzo(
    <g transform={`translate(0 ${(1 - k) * 40})`} opacity={k}>
      <rect x={60} y={y} width={w} height={150} rx={22} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
      <rect x={90} y={y + 36} width={(w - 60) * m} height={84} rx={12} fill={C.mostaza} />
      {T(60 + w / 2, y + 100, palabra, 66, C.tinta, {anchor: 'middle', font: F.titular})}
    </g>, s, bal(t, 4));
};

/** Reloj de las 10:00 (la aguja de los minutos da la vuelta y se para en las 12). x,y = centro. */
export const RelojEd: React.FC<{x?: number; y?: number; r?: number; en?: number; hasta?: number}> = ({x = 700, y = 900, r = 150, en = 0.5, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eb(t, en, en + 0.45);
  const g = eo(t, en + 0.2, en + 1.6);
  const ang = (a: number) => ({x2: Math.sin((a * Math.PI) / 180) * 1, y2: -Math.cos((a * Math.PI) / 180) * 1});
  const m = ang(360 * g), h = ang(300);
  return lienzo(
    <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, k)})`}>
      <circle r={r} fill={C.crema} stroke={C.tinta} strokeWidth={10} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={Math.sin((i * Math.PI) / 6) * r * 0.82} y1={-Math.cos((i * Math.PI) / 6) * r * 0.82} x2={Math.sin((i * Math.PI) / 6) * r * 0.93} y2={-Math.cos((i * Math.PI) / 6) * r * 0.93} stroke={C.tinta} strokeWidth={i % 3 === 0 ? 9 : 5} strokeLinecap="round" />)}
      <line x1={0} y1={0} x2={h.x2 * r * 0.5} y2={h.y2 * r * 0.5} stroke={C.tinta} strokeWidth={14} strokeLinecap="round" />
      <line x1={0} y1={0} x2={m.x2 * r * 0.78} y2={m.y2 * r * 0.78} stroke={C.mostaza} strokeWidth={10} strokeLinecap="round" />
      <circle r={12} fill={C.tinta} />
    </g>, s);
};

export const REGISTRO_ED124: Record<string, React.FC<any>> = {reglaEd: ReglaEd, diputadoEd: DiputadoEd, candadoEd: CandadoEd, mesaEd: MesaEd, pasosEd: PasosEd, mandoEd: MandoEd, resaltaEd: ResaltaEd, relojEd: RelojEd};
