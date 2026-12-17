import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 121 (Gobierno en funciones). REGISTRO_FN121: actaFn (sello ACTA tachado), interrogaFn, casillasFn (✗ ✗ ✓), paginaFn (página de la CE con banda),
 * lineaFn (29-N → toma de posesión), tilesFn (iconos en baldosas con sello NO PUEDE / aspas), presupFn (calendario, carpeta 2023, hucha fuera de PRÓRROGA),
 * boeFn (portada vectorial del BOE), penFn (una barra de pensiones +3,5 %), tarjetasFn (solo lo ordinario / salvo urgencia), calFn (hoja 23-12).
 * Tiempos de ESCENA (segundos). Todo dentro de x ≤ 950. Balanceo suave para evitar quietud. */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps};
};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const eb = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))});
const TEJA = C.teja;
const lienzo = (children: React.ReactNode, s = 1, dy = 0) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(0 ${dy})`}>{children}</g>
    </svg>
  </div>
);
const bal = (t: number, a = 5) => Math.sin(t * 2.2) * a;
const T = (x: number, y: number, s: string, tam: number, fill: string = C.tinta, o: {anchor?: 'start' | 'middle' | 'end'; font?: string; op?: number} = {}) => (
  <text x={x} y={y} textAnchor={o.anchor ?? 'start'} fontFamily={o.font ?? F.texto} fontWeight={700} fontSize={tam} fill={fill} opacity={o.op ?? 1}>{s}</text>
);

/** Sello ACTA con tachado teja. x = centro, y = parte alta. Fade + caída corta, sin sobreescala. */
export const ActaFn: React.FC<{x?: number; y?: number; en?: number; tachaEn?: number; hasta?: number}> = ({x = 480, y = 560, en = 0.5, tachaEn = 1.0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en, en + 0.35);
  const w = 400, h = 160;
  const tk = eo(t, tachaEn, tachaEn + 0.3);
  return lienzo(
    <g transform={`translate(${x} ${y + h / 2 - (1 - k) * 90}) rotate(-5)`} opacity={k}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill={C.crema} stroke={C.tinta} strokeWidth={10} />
      {T(0, 36, 'ACTA', 104, C.tinta, {anchor: 'middle', font: F.titular})}
      <line x1={-w / 2 + 14} y1={0} x2={-w / 2 + 14 + (w - 28) * tk} y2={0} stroke={TEJA} strokeWidth={18} strokeLinecap="round" />
      <line x1={-w / 2 + 24} y1={-50} x2={-w / 2 + 24 + (w - 48) * tk} y2={50} stroke={TEJA} strokeWidth={14} strokeLinecap="round" opacity={0.0} />
    </g>, s, bal(t, 4));
};

/** "?" que pulsa. x = centro. */
export const InterrogaFn: React.FC<{x?: number; y?: number; en?: number; hasta?: number; tam?: number}> = ({x = 800, y = 520, en = 1.2, hasta, tam = 230}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eb(t, en, en + 0.3);
  const pulso = 1 + 0.12 * Math.sin((t - en) * 6) * (t > en ? 1 : 0);
  return lienzo(
    <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, k * pulso)})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={F.titular} fontSize={tam} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} paintOrder="stroke">?</text>
    </g>, s, 0);
};

type Casilla = {lineas: string[]; marca: 'x' | 'ok'; en: number; marcaEn: number};
/** Casillas con ✗ (teja) o ✓ (turquesa), una a una. Filas de 64 px a x 60-900. */
export const CasillasFn: React.FC<{y?: number; items: Casilla[]; hasta?: number}> = ({y = 560, items, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  let yy = y;
  const filas = items.map((it, i) => {
    const h = it.lineas.length * 72 + 34;
    const top = yy;
    yy += h + 16;
    const k = eo(t, it.en, it.en + 0.35);
    const m = eb(t, it.marcaEn, it.marcaEn + 0.3);
    const ok = it.marca === 'ok';
    const col = ok ? C.turquesa : TEJA;
    return (
      <g key={i} opacity={k} transform={`translate(${(1 - k) * -80} 0)`}>
        <rect x={60} y={top} width={840} height={h} rx={22} fill={C.crema} stroke={t >= it.marcaEn ? col : C.tinta} strokeWidth={8} />
        {it.lineas.map((l, j) => T(100, top + 68 + j * 72 - 6, l, 64, C.tinta, {op: ok || t < it.marcaEn ? 1 : 0.55}))}
        <g transform={`translate(830 ${top + h / 2}) scale(${Math.max(0.001, m)})`}>
          <circle r={46} fill={col} stroke={C.tinta} strokeWidth={6} />
          {ok
            ? <polyline points="-22,2 -6,20 24,-18" fill="none" stroke={C.crema} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            : <g stroke={C.crema} strokeWidth={14} strokeLinecap="round"><line x1={-20} y1={-20} x2={20} y2={20} /><line x1={20} y1={-20} x2={-20} y2={20} /></g>}
        </g>
      </g>
    );
  });
  return lienzo(<>{filas}</>, s, bal(t, 4));
};

/** Página de la Constitución (vectorial) con banda resaltada en el apartado 2. */
export const PaginaFn: React.FC<{x?: number; y?: number; en?: number; bandaEn?: number; hasta?: number}> = ({x = 340, y = 540, en = 0.1, bandaEn = 1.0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en, en + 0.4);
  const w = 520, h = 600;
  const banda = eo(t, bandaEn, bandaEn + 0.6);
  const barras = [0, 1, 2, 3, 4, 5, 6];
  return lienzo(
    <g transform={`translate(${x - w / 2} ${y + (1 - k) * 60}) rotate(${-2 + (1 - k) * 4} ${w / 2} ${h / 2})`} opacity={k}>
      <rect x={0} y={0} width={w} height={h} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
      {T(w / 2, 150, '101.2', 124, C.tinta, {anchor: 'middle', font: F.titular})}
      {barras.map((b) => <rect key={b} x={44} y={200 + b * 52} width={w - 88 - (b % 3) * 40} height={16} rx={8} fill={C.piedra} opacity={0.55} />)}
      <rect x={30} y={200 + 2 * 52 - 12} width={(w - 60) * banda} height={52} rx={10} fill={C.mostaza} opacity={0.75} />
      <rect x={44} y={200 + 2 * 52} width={w - 128} height={16} rx={8} fill={C.tinta} opacity={0.8} />
    </g>, s, bal(t, 4));
};

/** Línea de tiempo: 29-N → barra EN FUNCIONES avanza → "?" TOMA DE POSESIÓN. */
export const LineaFn: React.FC<{y?: number; en?: number; barraEn?: number; barraDur?: number; hasta?: number}> = ({y = 640, en = 0.1, barraEn = 0.5, barraDur = 3.2, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en, en + 0.4);
  const b = eo(t, barraEn, barraEn + barraDur);
  const x0 = 110, x1 = 830;
  const largo = 560 * b + 40;
  return lienzo(
    <g opacity={k}>
      {T(60, y, '29-N', 64, C.tinta, {font: F.titular})}
      {T(60, y + 72, 'ELECCIONES', 64, C.tinta)}
      <line x1={x0} y1={y + 200} x2={x1} y2={y + 200} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" strokeDasharray="4 22" />
      <circle cx={x0} cy={y + 200} r={34} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
      <rect x={x0 + 20} y={y + 150} width={largo} height={100} rx={18} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
      <g clipPath="url(#clipFn)">
        <clipPath id="clipFn"><rect x={x0 + 20} y={y + 150} width={largo} height={100} /></clipPath>
        {T(x0 + 44, y + 221, 'EN FUNCIONES', 64, C.tinta)}
      </g>
      <circle cx={x1 + 50} cy={y + 200} r={52} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
      {T(x1 + 50, y + 238, '?', 96, C.tinta, {anchor: 'middle', font: F.titular})}
      {T(900, y + 340, 'TOMA DE POSESIÓN', 64, C.tinta, {anchor: 'end'})}
    </g>, s, bal(t, 4));
};

const IcoHemi: React.FC<{dis: number}> = ({dis}) => {
  const pts: React.ReactNode[] = [];
  [[46, 7], [72, 11], [98, 15]].forEach(([r, n], ri) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI + (Math.PI * (i + 0.5)) / n;
      const h = Math.sin((i + 1) * 12.9898 + ri * 7.3) * 43758.5453;
      const rnd = h - Math.floor(h);
      pts.push(<circle key={`${ri}-${i}`} cx={100 + r * Math.cos(a) + (rnd - 0.5) * 80 * dis} cy={160 + r * Math.sin(a) - dis * (20 + rnd * 40)} r={9} fill={C.tinta} opacity={1 - dis * 0.45} />);
    }
  });
  return <>{pts}<line x1={20} y1={172} x2={180} y2={172} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" /></>;
};
const IcoPapeleta: React.FC = () => (
  <>
    <rect x={44} y={14} width={112} height={160} rx={12} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
    {T(100, 128, '?', 112, C.tinta, {anchor: 'middle', font: F.titular})}
  </>
);
const IcoUrna: React.FC = () => (
  <>
    <rect x={66} y={8} width={68} height={84} rx={8} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
    <rect x={20} y={90} width={160} height={92} rx={10} fill={C.tinta} />
    <rect x={56} y={102} width={88} height={12} rx={6} fill={C.crema} />
  </>
);
const IcoCarpeta: React.FC<{sim: 'euro' | 'ley'}> = ({sim}) => (
  <>
    <rect x={14} y={30} width={76} height={36} rx={10} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
    <rect x={14} y={52} width={172} height={124} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
    {sim === 'euro'
      ? T(100, 142, '€', 84, C.tinta, {anchor: 'middle', font: F.titular})
      : [0, 1, 2].map((i) => <rect key={i} x={46} y={80 + i * 28} width={108 - i * 22} height={12} rx={6} fill={C.tinta} />)}
  </>
);
const IcoSilla: React.FC = () => (
  <>
    <rect x={56} y={14} width={88} height={96} rx={14} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
    <rect x={44} y={106} width={112} height={26} rx={10} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
    <line x1={60} y1={132} x2={52} y2={186} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
    <line x1={140} y1={132} x2={148} y2={186} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
  </>
);
const IcoButaca: React.FC = () => (
  <>
    <path d="M40 120 L40 60 Q40 16 100 16 Q160 16 160 60 L160 120 Z" fill={C.tinta} />
    <rect x={30} y={108} width={140} height={40} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
    <line x1={52} y1={148} x2={46} y2={186} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
    <line x1={148} y1={148} x2={154} y2={186} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
  </>
);
const IcoMoncloa: React.FC = () => (
  <>
    <polygon points="100,10 190,62 10,62" fill={C.piedra} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
    <rect x={18} y={66} width={164} height={14} fill={C.tinta} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={28 + i * 44} y={84} width={20} height={80} fill={C.crema} stroke={C.tinta} strokeWidth={6} />)}
    <rect x={10} y={164} width={180} height={22} rx={4} fill={C.tinta} />
  </>
);
const ICO = (n: string, dis: number) => {
  switch (n) {
    case 'hemi': return <IcoHemi dis={dis} />;
    case 'papeleta': return <IcoPapeleta />;
    case 'urna': return <IcoUrna />;
    case 'euro': return <IcoCarpeta sim="euro" />;
    case 'ley': return <IcoCarpeta sim="ley" />;
    case 'silla': return <IcoSilla />;
    case 'butaca': return <IcoButaca />;
    default: return <IcoMoncloa />;
  }
};

type Tile = {ico: string; x: number; y: number; ancho?: number; en: number; selloEn?: number; aspaEn?: number; resaltaEn?: number; queda?: boolean; queEn?: number; leyenda?: string};
/** Baldosas con icono (200 u. escaladas), sello NO PUEDE (teja, 2 líneas) o aspa, y baldosa que "queda" con ✓. x = centro. */
export const TilesFn: React.FC<{tiles: Tile[]; hasta?: number}> = ({tiles, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  return lienzo(<>{tiles.map((ti, i) => {
    const w = ti.ancho ?? 270;
    const k = eo(t, ti.en, ti.en + 0.4);
    const sc = (w - 70) / 200;
    const sel = eo(t, ti.selloEn ?? 999, (ti.selloEn ?? 999) + 0.28);
    const asp = eo(t, ti.aspaEn ?? 999, (ti.aspaEn ?? 999) + 0.3);
    const grisa = ti.aspaEn !== undefined && t > ti.aspaEn ? 0.45 : 1;
    const res = ti.resaltaEn !== undefined && t >= ti.resaltaEn && (ti.selloEn === undefined || t < ti.selloEn);
    const alto = w + (ti.leyenda ? 90 : 0);
    const dis = ti.ico === 'hemi' ? eo(t, ti.selloEn ?? 999, (ti.selloEn ?? 999) + 0.6) : 0;
    const q = ti.queda && ti.queEn !== undefined ? eb(t, ti.queEn, ti.queEn + 0.4) : 0;
    return (
      <g key={i} transform={`translate(${ti.x - w / 2} ${ti.y}) scale(${Math.max(0.001, k)})`} opacity={Math.min(1, k * 2)}>
        <g opacity={grisa}>
          <rect x={0} y={0} width={w} height={w} rx={26} fill={C.crema} stroke={res || q ? C.mostaza : C.tinta} strokeWidth={res || q ? 14 : 8} />
          <g transform={`translate(35 35) scale(${sc})`}>{ICO(ti.ico, dis)}</g>
        </g>
        {ti.leyenda ? <text x={w / 2} y={w + 68} textAnchor="middle" fontFamily={F.texto} fontWeight={700} fontSize={64} fill={C.tinta} textLength={Math.min(w - 10, ti.leyenda.length * 40)} lengthAdjust="spacingAndGlyphs">{ti.leyenda}</text> : null}
        {ti.selloEn !== undefined ? (
          <g transform={`translate(${w / 2} ${w * 0.62 - (1 - sel) * 60}) rotate(-9)`} opacity={sel}>
            <rect x={-(w * 0.46)} y={-72} width={w * 0.92} height={144} rx={16} fill={TEJA} stroke={C.tinta} strokeWidth={6} opacity={0.96} />
            {T(0, -6, 'NO', 64, C.crema, {anchor: 'middle', font: F.titular})}
            {T(0, 56, 'PUEDE', 64, C.crema, {anchor: 'middle', font: F.titular})}
          </g>
        ) : null}
        {ti.aspaEn !== undefined ? (
          <g transform={`translate(${w - 40} 40) scale(${Math.max(0.001, asp)})`}>
            <circle r={40} fill={TEJA} stroke={C.tinta} strokeWidth={6} />
            <g stroke={C.crema} strokeWidth={12} strokeLinecap="round"><line x1={-16} y1={-16} x2={16} y2={16} /><line x1={16} y1={-16} x2={-16} y2={16} /></g>
          </g>
        ) : null}
        {ti.queda ? (
          <g transform={`translate(${w - 40} 40) scale(${Math.max(0.001, q)})`}>
            <circle r={40} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
            <polyline points="-18,2 -5,16 20,-14" fill="none" stroke={C.crema} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}
      </g>
    );
  })}</>, s, bal(t, 4));
};

/** Hoja de calendario. */
const Hoja: React.FC<{x: number; y: number; w: number; h: number; sup: string; grande: string; k?: number}> = ({x, y, w, h, sup, grande, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(1 ${Math.max(0.001, k)})`}>
    <rect x={0} y={0} width={w} height={h} rx={18} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
    <rect x={0} y={0} width={w} height={86} rx={18} fill={C.tinta} />
    {T(w / 2, 64, sup, 64, C.crema, {anchor: 'middle', font: F.cifra})}
    {T(w / 2, h - 60, grande, 96, C.tinta, {anchor: 'middle', font: F.cifra})}
  </g>
);

const Hucha: React.FC = () => (
  <g>
    <ellipse cx={170} cy={120} rx={130} ry={95} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
    <polygon points="110,40 128,0 152,40" fill={C.mostaza} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
    <rect x={280} y={100} width={44} height={50} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
    <circle cx={242} cy={92} r={9} fill={C.tinta} />
    <rect x={130} y={26} width={70} height={10} rx={5} fill={C.tinta} />
    <rect x={92} y={196} width={28} height={50} rx={8} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
    <rect x={202} y={196} width={28} height={50} rx={8} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
  </g>
);

/** 3b: calendario 2026→2027 con 1-ENE; carpeta con sello 2023; marco PRÓRROGA con la hucha de pensiones fuera. */
export const PresupFn: React.FC<{y?: number; flipEn?: number; carpetaEn?: number; marcoEn?: number; hasta?: number}> = ({y = 700, flipEn = 1.0, carpetaEn = 2.2, marcoEn = 4.9, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const ent = eo(t, 0, 0.4);
  const flip = t < flipEn ? 1 : eo(t, flipEn, flipEn + 0.4);
  const sup = t < flipEn + 0.2 ? '2026' : '2027';
  const hojaOut = 1 - eo(t, marcoEn, marcoEn + 0.4);
  const ck = eo(t, carpetaEn, carpetaEn + 0.45);
  const sk = eo(t, carpetaEn + 0.6, carpetaEn + 0.95);
  const hk = eo(t, marcoEn + 0.1, marcoEn + 0.6);
  const mk = eo(t, marcoEn, marcoEn + 0.5);
  return lienzo(
    <g opacity={ent}>
      <g opacity={hojaOut}><Hoja x={60} y={y} w={380} h={330} sup={sup} grande={'1\u2011ENE'} k={Math.abs(Math.cos(flip * Math.PI * (t < flipEn ? 0 : 1)))} /></g>
      <g transform={`translate(${60} ${y + 20}) scale(${Math.max(0.001, hk * 1.0)})`} opacity={hk}>
        <g transform="translate(0 0) scale(0.9)"><Hucha /></g>
        {T(180, 290, 'PENSIONES', 64, C.tinta, {anchor: 'middle'})}
      </g>
      <g transform={`translate(500 ${y + 30}) scale(${Math.max(0.001, ck)})`} opacity={Math.min(1, ck * 2)}>
        <rect x={0} y={0} width={190} height={50} rx={12} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
        <rect x={0} y={30} width={400} height={250} rx={16} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
        {T(200, 150, '€', 130, C.tinta, {anchor: 'middle', font: F.titular})}
        <g transform={`translate(215 195) rotate(-10) scale(${Math.max(0.001, sk * 1.0)})`} opacity={sk}>
          <rect x={-120} y={-52} width={240} height={104} rx={14} fill={C.crema} stroke={TEJA} strokeWidth={10} />
          {T(0, 26, '2023', 80, TEJA, {anchor: 'middle', font: F.titular})}
        </g>
      </g>
      <rect x={470} y={y - 20} width={460} height={340} rx={30} fill="none" stroke={C.tinta} strokeWidth={8} strokeDasharray="22 16" opacity={mk} />
      <g opacity={mk}>{T(700, y + 410, 'PRÓRROGA', 64, C.tinta, {anchor: 'middle', font: F.titular})}</g>
    </g>, s, bal(t, 4));
};

/** Portada vectorial del BOE con "Real Decreto-ley 46/2026". */
export const BoeFn: React.FC<{y?: number; en?: number; hasta?: number}> = ({y = 560, en = 0.1, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en, en + 0.5);
  const w = 600, h = 560;
  return lienzo(
    <g transform={`translate(${540 - w / 2} ${y + (1 - k) * 120}) rotate(${(1 - k) * 6} ${w / 2} ${h / 2})`} opacity={k}>
      <rect x={0} y={0} width={w} height={h} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
      <rect x={0} y={0} width={w} height={110} rx={14} fill={C.tinta} />
      {T(w / 2, 82, 'BOE', 84, C.crema, {anchor: 'middle', font: F.titular})}
      {T(w / 2, 210, 'Real Decreto-ley', 64, C.tinta, {anchor: 'middle'})}
      {T(w / 2, 290, '46/2026', 84, C.tinta, {anchor: 'middle', font: F.cifra})}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={60} y={350 + i * 42} width={w - 120 - (i % 2) * 80} height={14} rx={7} fill={C.piedra} opacity={0.6} />)}
      <rect x={60} y={500} width={w - 120} height={18} rx={9} fill={C.mostaza} opacity={0.8 * eo(t, en + 0.8, en + 1.4)} />
    </g>, s, bal(t, 4));
};

/** Una sola barra de pensiones y su incremento (+3,5 %, a escala real, desde cero). */
export const PenFn: React.FC<{y?: number; en?: number; incEn?: number; hasta?: number}> = ({y = 1080, en = 0.1, incEn = 1.4, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const g = eo(t, en, en + 0.9);
  const hb = 520 * g;
  const inc = eo(t, incEn, incEn + 0.6);
  const pop = eo(t, incEn, incEn + 0.35);
  return lienzo(
    <g>
      <line x1={70} y1={y} x2={500} y2={y} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
      <rect x={110} y={y - hb} width={300} height={hb} rx={6} fill={C.piedra} stroke={C.tinta} strokeWidth={6} />
      <rect x={110} y={y - hb - 18.2 * inc - 3} width={300} height={Math.max(0.1, 18.2 * inc)} fill={C.turquesa} stroke={C.tinta} strokeWidth={4} />
      <g transform={`translate(520 ${y - 420}) scale(${Math.max(0.001, pop)})`}>
        <text x={0} y={0} fontFamily={F.cifra} fontWeight={700} fontSize={104} fill={C.tinta}>+3,5 %</text>
        <text x={0} y={90} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={C.tinta}>EN 2027</text>
      </g>
    </g>, s, bal(t, 3));
};

/** Dos tarjetas enfrentadas con subrayado turquesa en "salvo urgencia". */
export const TarjetasFn: React.FC<{y?: number; en?: number; subEn?: number; hasta?: number}> = ({y = 440, en = 0.1, subEn = 3.6, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const a = eo(t, en, en + 0.45), b = eo(t, en + 1.3, en + 1.75);
  const u = eo(t, subEn, subEn + 0.5);
  return lienzo(
    <g>
      <g transform={`translate(${60 - (1 - a) * 200} ${y})`} opacity={Math.min(1, a * 2)}>
        <rect x={0} y={0} width={840} height={250} rx={26} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
        {T(50, 100, 'EN FUNCIONES:', 64, C.tinta)}
        {T(50, 184, 'SOLO LO ORDINARIO', 64, C.tinta, {font: F.titular})}
      </g>
      <g transform={`translate(${60 - (1 - b) * 200} ${y + 330})`} opacity={Math.min(1, b * 2)}>
        <rect x={0} y={0} width={840} height={200} rx={26} fill={C.tinta} />
        {T(50, 108, '…SALVO URGENCIA', 64, C.crema, {font: F.titular})}
        <rect x={50 + 90} y={134} width={640 * u} height={12} rx={6} fill={C.turquesa} />
      </g>
    </g>, s, bal(t, 4));
};

/** Hoja de calendario con 23-12 (solo esa fecha). */
export const CalFn: React.FC<{x?: number; y?: number; en?: number; hasta?: number}> = ({x = 60, y = 760, en = 0.3, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en, en + 0.5);
  return lienzo(
    <g opacity={Math.min(1, k * 2)}>
      <Hoja x={x} y={y} w={380} h={300} sup="DIC" grande={'23\u201112'} k={Math.max(0.001, k)} />
    </g>, s, bal(t, 4));
};

export const REGISTRO_FN121: Record<string, React.FC<any>> = {actaFn: ActaFn, interrogaFn: InterrogaFn, casillasFn: CasillasFn, paginaFn: PaginaFn, lineaFn: LineaFn, tilesFn: TilesFn, presupFn: PresupFn, boeFn: BoeFn, penFn: PenFn, tarjetasFn: TarjetasFn, calFn: CalFn};
