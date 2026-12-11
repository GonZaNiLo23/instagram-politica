import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 111 (alcohol al volante). Tiempos en segundos desde el inicio de la ESCENA; en:-1 = ya activo en el fotograma 0.
 * REGISTRO_111: cifraAl (golpe de cifra + subtítulo), cocheAl (coche + copa que se sacuden), medidorAl (franjas 0-0,8 mg/l con aguja,
 * límite móvil, marcas, píldora), columnasAl (AIRE / SANGRE con ≠), calAl (calendario "1 año"), avisoAl (triángulo de aviso), lAl (placa L).
 */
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
const sw = {stroke: T, strokeWidth: 6, strokeLinejoin: 'round' as const};

export const CifraAl: React.FC<{texto: string; sub?: string; y?: number; en?: number; hasta?: number; tam?: number; tamSub?: number; color?: string}> = ({texto, sub, y = 800, en = 0, hasta, tam = 130, tamSub = 80, color = T}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.15);
  const te = t - (en < 0 ? 0 : en);
  const golpe = te < 0.4 ? 1 + (0.4 - te) * 0.9 : 1;
  const vib = te < 1.2 ? Math.sin(te * 60) * 3 * (1.2 - te) : Math.sin(t * 3) * 1.5;
  const giro = Math.sin(t * 4) * 1.2;
  return lienzo(
    <g opacity={k} transform={`translate(${540 + vib} ${y}) rotate(${giro}) scale(${golpe})`}>
      <text x={0} y={0} fontFamily={F.titular} fontSize={tam} fill={color} textAnchor="middle">{texto}</text>
      {sub && <text x={0} y={tamSub + 10} fontFamily={F.titular} fontSize={tamSub} fill={C.teja} textAnchor="middle">{sub}</text>}
    </g>,
    s,
  );
};

const Copa: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-50 -90 L50 -90 Q50 -10 0 0 Q-50 -10 -50 -90 Z" fill={C.mostaza} {...sw} />
    <path d="M-44 -50 L44 -50" stroke={T} strokeWidth={5} />
    <line x1={0} y1={0} x2={0} y2={70} stroke={T} strokeWidth={8} />
    <line x1={-40} y1={74} x2={40} y2={74} stroke={T} strokeWidth={10} strokeLinecap="round" />
  </g>
);

export const CocheAl: React.FC<{x?: number; y?: number; esc?: number; en?: number; hasta?: number; copa?: boolean}> = ({x = 540, y = 1090, esc = 1, en = 0, hasta, copa = true}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.3);
  const te = t - Math.max(0, en);
  const sac = te < 2.2 ? Math.sin(te * 46) * 5 * Math.min(1, (2.2 - te)) : 0;
  const bob = Math.sin(t * 3) * 6;
  return lienzo(
    <g opacity={k} transform={`translate(${x + sac} ${y + bob}) scale(${esc})`}>
      <g transform="translate(-130 0)">
        <path d="M-150 20 L-150 -30 Q-150 -50 -120 -55 L-80 -60 L-50 -105 Q-40 -120 -20 -120 L90 -120 Q110 -120 120 -105 L150 -60 L190 -55 Q210 -50 210 -30 L210 20 Z" fill={C.turquesa} {...sw} />
        <path d="M-40 -100 L-65 -62 L30 -62 L30 -100 Z M50 -100 L50 -62 L130 -62 L105 -100 Z" fill={C.crema} {...sw} />
        <circle cx={-80} cy={26} r={34} fill={T} />
        <circle cx={-80} cy={26} r={13} fill={C.crema} />
        <circle cx={150} cy={26} r={34} fill={T} />
        <circle cx={150} cy={26} r={13} fill={C.crema} />
      </g>
      {copa && <g transform="translate(270 -15) scale(0.9)"><Copa x={0} y={0} /></g>}
    </g>,
    s,
  );
};

type Franja = number | undefined;
/** Medidor 0-0,8 mg/l: x = 110 + 987,5·v. Franjas: libre | multa 500 € | 1.000 € | delito. Valor 'en': undefined apagada, -1 encendida desde el inicio. */
export const MedidorAl: React.FC<{
  y?: number; en?: number; hasta?: number; lim?: {de: number; a: number; en: number; dur: number};
  multa?: Franja; mil?: Franja; delito?: Franja;
  aguja?: {de: number; a: number; en: number; dur: number};
  marcas?: {v: number; txt: string; arriba?: boolean; en?: number; lim?: boolean}[];
  pildora?: {texto: string; en: number; color?: string};
  ele?: number;
}> = ({y = 560, en = 0, hasta, lim = {de: 0.25, a: 0.25, en: 0, dur: 0.1}, multa, mil, delito, aguja, marcas = [], pildora}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.35);
  const X = (v: number) => 110 + 987.5 * v;
  const L = lim.de + (lim.a - lim.de) * ease(t, lim.en, lim.en + lim.dur);
  const luz = (e: Franja) => (e === undefined ? 0.22 : e < 0 ? 1 : 0.22 + 0.78 * ease(t, e, e + 0.35));
  const pulso = (e: Franja) => (e === undefined ? 0 : t > Math.max(0, e) + 0.35 ? 0.12 * Math.max(0, Math.sin(t * 5)) : 0);
  const ag = aguja ? aguja.de + (aguja.a - aguja.de) * ease(t, aguja.en, aguja.en + aguja.dur) : undefined;
  const xa = ag === undefined ? 0 : X(ag) + Math.sin(t * 9) * 3;
  const h = 70;
  const pk = pildora ? ease(t, pildora.en, pildora.en + 0.3) : 0;
  return lienzo(
    <g opacity={k}>
      <rect x={110} y={y} width={790} height={h} rx={10} fill={C.crema} {...sw} />
      <rect x={110} y={y} width={X(L) - 110} height={h} fill={C.turquesa} opacity={0.9} />
      <rect x={X(L)} y={y} width={X(0.5) - X(L)} height={h} fill={C.mostaza} opacity={luz(multa)} />
      <rect x={X(0.5)} y={y} width={X(0.6) - X(0.5)} height={h} fill={C.teja} opacity={luz(mil)} />
      <rect x={X(0.6)} y={y} width={900 - X(0.6)} height={h} fill={T} opacity={luz(delito)} />
      {[multa, mil, delito].map((e, i) => pulso(e) > 0 && <rect key={i} x={[X(L), X(0.5), X(0.6)][i]} y={y - 8} width={[X(0.5) - X(L), X(0.6) - X(0.5), 900 - X(0.6)][i]} height={h + 16} fill="none" stroke={T} strokeWidth={4} opacity={pulso(e) * 6} />)}
      <rect x={110} y={y} width={790} height={h} rx={10} fill="none" {...sw} />
      {/* límite móvil */}
      <line x1={X(L)} y1={y - 16} x2={X(L)} y2={y + h + 26} stroke={T} strokeWidth={8} />
      {marcas.map((m, i) => {
        const vis = m.en === undefined || m.en < 0 ? 1 : ease(t, m.en, m.en + 0.3);
        const xm = m.lim ? X(L) : X(m.v);
        return (
          <g key={i} opacity={vis}>
            {!m.arriba && <line x1={xm} y1={y + h} x2={xm} y2={y + h + 20} stroke={T} strokeWidth={6} />}
            <text x={xm} y={m.arriba ? y - 36 : y + h + 78} fontFamily={F.titular} fontSize={64} fill={T} textAnchor="middle">{m.txt}</text>
          </g>
        );
      })}
      {ag !== undefined && (
        <g>
          <line x1={xa} y1={y - 44} x2={xa} y2={y + h + 8} stroke={T} strokeWidth={10} strokeLinecap="round" />
          <circle cx={xa} cy={y - 50} r={20} fill={C.mostaza} {...sw} />
        </g>
      )}
      {pildora && (
        <g opacity={pk} transform={`translate(0 ${(1 - pk) * 20})`}>
          <rect x={145} y={y + 170} width={720} height={100} rx={22} fill={pildora.color ?? C.mostaza} {...sw} />
          <text x={505} y={y + 242} fontFamily={F.titular} fontSize={64} fill={T} textAnchor="middle">{pildora.texto}</text>
        </g>
      )}
    </g>,
    s,
  );
};

const Soplido: React.FC<{cx: number; cy: number; t: number}> = ({cx, cy, t}) => (
  <g transform={`translate(${cx} ${cy})`}>
    {[-30, 0, 30].map((dy, i) => (
      <path key={i} d={`M-70 ${dy} Q-40 ${dy - 22} -10 ${dy} T50 ${dy}`} fill="none" stroke={T} strokeWidth={9} strokeLinecap="round" transform={`translate(${Math.sin(t * 4 + i) * 8} 0)`} />
    ))}
    <path d="M62 -18 L84 0 L62 18" fill="none" stroke={T} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Gota: React.FC<{cx: number; cy: number; t: number}> = ({cx, cy, t}) => (
  <g transform={`translate(${cx} ${cy + Math.sin(t * 3) * 6})`}>
    <path d="M0 -70 Q50 -5 50 22 A50 50 0 0 1 -50 22 Q-50 -5 0 -70 Z" fill={C.teja} {...sw} />
  </g>
);

export const ColumnasAl: React.FC<{
  y?: number; en?: number; hasta?: number; aire?: number; sangre?: number; distinto?: number; vAire?: string; vSangre?: string;
}> = ({y = 640, en = 0, hasta, aire, sangre, distinto, vAire = '0,25 mg/l', vSangre = '0,5 g/l'}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.4);
  const luz = (e?: number) => (e === undefined ? 0 : e < 0 ? 1 : ease(t, e, e + 0.35));
  const la = luz(aire), ls = luz(sangre), ld = luz(distinto);
  const card = (x: number, l: number, titulo: string, valor: string, icono: React.ReactNode) => (
    <g>
      <rect x={x} y={y} width={360} height={330} rx={22} fill={l > 0.5 ? C.mostaza : C.crema} stroke={l > 0.5 ? T : C.piedra} strokeWidth={6} opacity={0.45 + 0.55 * l} />
      <g opacity={0.45 + 0.55 * l}>{icono}</g>
      <text x={x + 180} y={y + 220} fontFamily={F.titular} fontSize={64} fill={l > 0.5 ? T : C.piedra} textAnchor="middle">{titulo}</text>
      <text x={x + 180} y={y + 300} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={T} textAnchor="middle" opacity={l}>{valor}</text>
    </g>
  );
  return lienzo(
    <g opacity={k}>
      {card(100, la, 'AIRE', vAire, <Soplido cx={280} cy={y + 100} t={t} />)}
      {card(560, ls, 'SANGRE', vSangre, <Gota cx={740} cy={y + 100} t={t} />)}
      <g opacity={ld} transform={`translate(510 ${y + 165})`}>
        <line x1={-34} y1={-26} x2={34} y2={-26} stroke={T} strokeWidth={12} strokeLinecap="round" />
        <line x1={-34} y1={26} x2={34} y2={26} stroke={T} strokeWidth={12} strokeLinecap="round" />
        <line x1={24} y1={-52} x2={-24} y2={52} stroke={C.teja} strokeWidth={12} strokeLinecap="round" />
      </g>
    </g>,
    s,
  );
};

export const LAl: React.FC<{x?: number; y?: number; en?: number; hasta?: number}> = ({x = 540, y = 900, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.35);
  const giro = Math.sin(t * 3) * 5;
  return lienzo(
    <g opacity={k} transform={`translate(${x} ${y + (1 - k) * 30}) rotate(${giro})`}>
      <rect x={-90} y={-90} width={180} height={180} rx={18} fill={C.mostaza} {...sw} />
      <text x={0} y={52} fontFamily={F.titular} fontSize={150} fill={T} textAnchor="middle">L</text>
    </g>,
    s,
  );
};

export const CalAl: React.FC<{x?: number; y?: number; en?: number; hasta?: number}> = ({x = 290, y = 800, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.35);
  const pop = ease(t, en + 0.5, en + 0.8);
  const bob = Math.sin(t * 3) * 7;
  return lienzo(
    <g opacity={k} transform={`translate(${x} ${y + bob + (1 - k) * 40})`}>
      <rect x={-150} y={0} width={300} height={270} rx={18} fill={C.crema} {...sw} />
      <rect x={-150} y={0} width={300} height={80} rx={18} fill={C.teja} {...sw} />
      <line x1={-80} y1={-24} x2={-80} y2={24} stroke={T} strokeWidth={14} strokeLinecap="round" />
      <line x1={80} y1={-24} x2={80} y2={24} stroke={T} strokeWidth={14} strokeLinecap="round" />
      <text x={0} y={190} fontFamily={F.titular} fontSize={88} fill={T} textAnchor="middle">1 año</text>
      <g transform={`translate(130 20) scale(${pop})`}>
        <circle r={46} fill={C.mostaza} {...sw} />
        <text x={0} y={22} fontFamily={F.titular} fontSize={64} fill={T} textAnchor="middle">!</text>
      </g>
    </g>,
    s,
  );
};

export const AvisoAl: React.FC<{x?: number; y?: number; esc?: number; en?: number; hasta?: number}> = ({x = 540, y = 900, esc = 1, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.35);
  const p = 1 + Math.sin(t * 5) * 0.04;
  return lienzo(
    <g opacity={k} transform={`translate(${x} ${y + (1 - k) * 40}) scale(${esc * p})`}>
      <path d="M0 -120 L130 100 L-130 100 Z" fill={C.mostaza} {...sw} strokeWidth={10} />
      <text x={0} y={78} fontFamily={F.titular} fontSize={190} fill={T} textAnchor="middle">!</text>
    </g>,
    s,
  );
};

export const REGISTRO_111: Record<string, React.FC<any>> = {
  cifraAl: CifraAl,
  cocheAl: CocheAl,
  medidorAl: MedidorAl,
  columnasAl: ColumnasAl,
  lAl: LAl,
  anioAl: CalAl,
  avisoAl: AvisoAl,
};
