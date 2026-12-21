import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';
import {puntosHemiciclo} from './Hemiciclo';

/** Pieza 125 (Diputación Permanente, 22-12). REGISTRO_DP125: cincoDP (5 carpetas numeradas), carpetasDP (5 tarjetas RDL + pensión con flecha +3,5 %),
 * sillasDP (hemiciclo de 350 apagable + círculo de 68 + presidenta + hoja ACUERDO 2023), plazoDP (hoja BOE → barra de 30 días → CONVALIDA/DEROGA),
 * balanzaDP (modo 'reparto' 33 | 34 + 2 fichas, o 'voto' 35 | 34), hemi186DP (350 con 186 y raya de 176). Tiempos de ESCENA (s). Todo en x ≤ 920. */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps};
};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const eb = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.8))});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const GRIS = 'rgba(141,153,174,0.55)';
const APAGADO = 'rgba(141,153,174,0.14)';

/** Cinco carpetas numeradas (gancho). */
export const CincoDP: React.FC<{en?: number; hasta?: number; y?: number}> = ({en = 0, hasta, y = 900}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const num = ['42', '43', '44', '45', '46'];
  return lienzo(
    <g>
      {num.map((n, i) => {
        const p = eb(t, en + i * 0.2, en + i * 0.2 + 0.5);
        const cx = 145 + i * 175;
        const bob = Math.sin(t * 3 + i) * 5;
        const gira = i === 4 ? Math.sin(t * 4) * 2.5 : 0;
        return (
          <g key={n} transform={`translate(${cx} ${y + bob + (1 - p) * -80}) scale(${Math.max(p, 0.001)}) rotate(${gira})`} opacity={cl(p * 2)}>
            <path d="M-72 -56 H-20 L-4 -76 H40 L56 -56 H72 V60 H-72 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" />
            <text x={0} y={30} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.tinta}>{n}</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

const DATOS = [
  ['RDL 42', 'JORNADA Y PERMISOS'],
  ['RDL 43', 'BANCA Y AUTÓNOMOS'],
  ['RDL 44', 'CRÉDITOS AL CONSUMO'],
  ['RDL 45', 'ABONOS DE TRANSPORTE'],
  ['RDL 46', 'PENSIONES'],
];

/** Cinco tarjetas de decreto; en `pensEn` las cuatro primeras se van, la quinta sube y una flecha sube hasta +3,5 %. */
export const CarpetasDP: React.FC<{en?: number; hasta?: number; pensEn?: number; cifraEn?: number}> = ({en = 0, hasta, pensEn = 99, cifraEn = 99}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const sube = eo(t, pensEn, pensEn + 0.7);
  const cif = eb(t, cifraEn, cifraEn + 0.5);
  const arrow = eo(t, cifraEn, cifraEn + 1.2);
  const bob = Math.sin(t * 3) * 6;
  return lienzo(
    <g>
      {DATOS.map(([a, b], i) => {
        const p = eo(t, en + i * 0.35, en + i * 0.35 + 0.35);
        const y0 = 360 + i * 152;
        const quinta = i === 4;
        const y = quinta ? y0 + (380 - y0) * sube : y0;
        const op = quinta ? p : p * (1 - cl(eo(t, pensEn, pensEn + 0.5)));
        const pul = quinta && t > en + 1.9 && t < pensEn ? 1 + 0.03 * Math.sin((t - en) * 9) : 1;
        return (
          <g key={a} opacity={op} transform={`translate(${-(1 - p) * 140} ${y}) translate(480 74) scale(${pul}) translate(-480 -74)`}>
            <rect x={60} y={0} width={840} height={148} rx={18} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
            <rect x={60} y={0} width={20} height={148} rx={8} fill={quinta ? C.turquesa : C.mostaza} />
            <text x={100} y={66} fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.tinta}>{a}</text>
            <text x={100} y={132} fontFamily={F.texto} fontWeight={800} fontSize={64} fill={C.tinta} textLength={Math.min(b.length * 39, 730)} lengthAdjust="spacingAndGlyphs">{b}</text>
          </g>
        );
      })}
      <g opacity={arrow} transform={`translate(0 ${bob})`}>
        <path d={`M170 1110 V${1110 - 270 * arrow} M110 ${1110 - 270 * arrow + 60} L170 ${1110 - 270 * arrow} L230 ${1110 - 270 * arrow + 60}`} fill="none" stroke={C.turquesa} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
        <text x={560} y={1060} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={150} fill={C.tinta} transform={`translate(560 1060) scale(${Math.max(cif, 0.001)}) translate(-560 -1060)`}>+3,5 %</text>
      </g>
    </g>,
    s,
  );
};

const Puntos: React.FC<{cx: number; base: number; radio: number; filas: number; total: number; color: (i: number) => string; esc?: (i: number) => number; fx?: (i: number) => number}> = ({cx, base, radio, filas, total, color, esc}) => {
  const pts = React.useMemo(() => puntosHemiciclo(total, filas, radio), [total, filas, radio]);
  const dot = ((radio * 0.58) / (filas - 1)) * 0.42;
  return (
    <g>
      {pts.map((p, i) => (
        <circle key={i} cx={cx + p.x} cy={base + p.y} r={dot * (esc ? esc(i) : 1)} fill={color(i)} />
      ))}
    </g>
  );
};

/** Hemiciclo de 350 (gris) con el círculo de 68 en mostaza dentro y la silla de la presidenta. `apagaEn` apaga el grande; `hojaEn` saca la hoja ACUERDO 2023. */
export const SillasDP: React.FC<{en?: number; hasta?: number; presEn?: number; apagaEn?: number; hojaEn?: number}> = ({en = 0, hasta, presEn = 99, apagaEn = 99, hojaEn = 99}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const kb = eo(t, en, en + 0.9);
  const ks = eo(t, en + 0.7, en + 2.0);
  const apaga = eo(t, apagaEn, apagaEn + 0.8);
  const grande = kb * (1 - apaga * 0.8);
  const pres = eb(t, presEn, presEn + 0.5);
  const c68 = eb(t, en + 2.0, en + 2.4);
  const base = 980;
  const hoja = eb(t, hojaEn, hojaEn + 0.5);
  const bob = Math.sin(t * 3) * 3;
  return lienzo(
    <g transform={`translate(0 ${bob})`}>
      <g opacity={grande}>
        <Puntos cx={480} base={base} radio={400} filas={10} total={350} color={() => GRIS} />
      </g>
      <Puntos cx={480} base={base} radio={150} filas={4} total={68} color={(i) => (i < 68 * ks ? C.mostaza : APAGADO)} esc={(i) => (i < 68 * ks && i > 68 * ks - 8 ? 1.5 : 1)} />
      <g transform={`translate(480 ${base + 48}) scale(${Math.max(pres, 0.001)})`} opacity={cl(pres * 2)}>
        <rect x={-30} y={-30} width={60} height={60} rx={12} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
        <circle cx={0} cy={0} r={42 + 6 * Math.sin(t * 6)} fill="none" stroke={C.turquesa} strokeWidth={4} opacity={0.6} />
      </g>
      <text x={480} y={base + 150} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={84} fill={C.tinta} opacity={c68} transform={`translate(480 ${base + 150}) scale(${0.8 + 0.2 * c68}) translate(-480 ${-(base + 150)})`}>{pres > 0.5 ? '68 + 1' : '68'}</text>
      <g opacity={hoja} transform={`translate(480 690) scale(${Math.max(0.6 + 0.4 * hoja, 0.001)}) translate(-480 -690)`}>
        <rect x={270} y={575} width={420} height={230} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
        <path d="M630 575 L690 635 H630 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={5} strokeLinejoin="round" />
        <text x={480} y={680} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta}>ACUERDO</text>
        <text x={480} y={760} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={72} fill={C.turquesa}>2023</text>
      </g>
    </g>,
    s,
  );
};

/** Hoja BOE → barra de 30 casillas → sello doble CONVALIDA / DEROGA. */
export const PlazoDP: React.FC<{en?: number; hasta?: number; boeEn?: number; marcoEn?: number; selloEn?: number; barraEn?: number; barraDur?: number}> = ({en = 0, hasta, boeEn = 0.2, marcoEn = 2.5, selloEn = 4, barraEn = 5, barraDur = 2.4}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const boe = eb(t, en + boeEn, en + boeEn + 0.5);
  const marco = eo(t, en + marcoEn, en + marcoEn + 0.5);
  const kb = eo(t, en + barraEn, en + barraEn + barraDur);
  const sel = eb(t, en + selloEn, en + selloEn + 0.5);
  const sel2 = eb(t, en + selloEn + 0.25, en + selloEn + 0.75);
  const n = Math.floor(kb * 30);
  const bob = Math.sin(t * 3) * 4;
  const cel = [];
  for (let i = 0; i < 30; i++) cel.push(<rect key={i} x={346 + i * 18.5} y={700} width={15} height={90} rx={3} fill={i < n ? C.turquesa : 'none'} stroke={C.tinta} strokeWidth={3} />);
  return lienzo(
    <g transform={`translate(0 ${bob})`}>
      <g transform={`translate(180 760) scale(${Math.max(boe, 0.001)})`} opacity={cl(boe * 2)}>
        <rect x={-110} y={-130} width={220} height={260} rx={12} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
        <text x={0} y={-30} textAnchor="middle" fontFamily={F.titular} fontSize={80} fill={C.tinta}>BOE</text>
        <rect x={-70} y={10} width={140} height={14} fill={C.tinta} opacity={0.5} />
        <rect x={-70} y={46} width={140} height={14} fill={C.tinta} opacity={0.5} />
        <rect x={-70} y={82} width={90} height={14} fill={C.tinta} opacity={0.5} />
      </g>
      <g opacity={marco}>
        <path d="M300 745 H330 M318 730 L333 745 L318 760" fill="none" stroke={C.tinta} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        {cel}
        <text x={620} y={690} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.tinta}>30 DÍAS</text>
      </g>
      <g transform={`translate(0 ${(1 - Math.min(sel, 1)) * -60})`} opacity={cl(sel * 2)}>
        <rect x={346} y={850} width={540} height={96} rx={16} fill={C.turquesa} stroke={C.tinta} strokeWidth={7} />
        <text x={616} y={920} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.crema} stroke={C.tinta} strokeWidth={1}>CONVALIDA</text>
      </g>
      <g transform={`translate(0 ${(1 - Math.min(sel2, 1)) * -60})`} opacity={cl(sel2 * 2)}>
        <rect x={346} y={970} width={540} height={96} rx={16} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
        <text x={616} y={1040} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta}>DEROGA</text>
      </g>
    </g>,
    s,
  );
};

/** Balanza. modo 'reparto': 33 círculos | 34 cuadrados, rótulos al pie y dos fichas que la inclinan. modo 'voto': 35 | 34 con sus cifras. */
export const BalanzaDP: React.FC<{en?: number; hasta?: number; modo?: 'reparto' | 'voto'; izqEn?: number; derEn?: number; fichasEn?: number; inclinaEn?: number; cifraEn?: number}> = ({
  en = 0, hasta, modo = 'reparto', izqEn = 0.2, derEn = 2.2, fichasEn = 99, inclinaEn = 99, cifraEn = 0.8,
}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const rep = modo === 'reparto';
  const nL = rep ? 33 : 35;
  const nR = 34;
  const kL = eo(t, en + izqEn, en + izqEn + 1.2);
  const kR = eo(t, en + derEn, en + derEn + 1.2);
  const base = rep ? (t < en + derEn ? -5 : 3 * eo(t, en + derEn, en + derEn + 0.8) - 5 * (1 - eo(t, en + derEn, en + derEn + 0.8))) : -4.5 * eo(t, en + cifraEn - 0.3, en + cifraEn + 0.8);
  const dt = t - (en + inclinaEn);
  const wob = rep && dt > 0 ? 6 * Math.sin(dt * 5) * Math.exp(-dt * 0.5) : 0;
  const idle = 1.2 * Math.sin(t * 2);
  const a = (rep ? base : base) + wob + idle;
  const rad = (a * Math.PI) / 180;
  const px = 480, py = 600, L = 300;
  const ex = (sg: number) => px + sg * L * Math.cos(rad);
  const ey = (sg: number) => py + sg * L * Math.sin(rad);
  const montón = (cx: number, ty: number, n: number, k: number, cuadrado: boolean) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      const fila = Math.floor(i / 12), col = i % 12;
      const aparece = cl(k * n - i);
      const x = cx - 132 + col * 24 + 12;
      const y = ty - 16 - fila * 26;
      out.push(cuadrado
        ? <rect key={i} x={x - 9} y={y - 9 - (1 - aparece) * 30} width={18} height={18} rx={3} fill={C.turquesa} stroke={C.tinta} strokeWidth={2.5} opacity={aparece} />
        : <circle key={i} cx={x} cy={y - (1 - aparece) * 30} r={10} fill={C.mostaza} stroke={C.tinta} strokeWidth={2.5} opacity={aparece} />);
    }
    return out;
  };
  const bandeja = (sg: number, n: number, k: number, cuad: boolean) => {
    const x0 = ex(sg), y0 = ey(sg), ty = y0 + 110, cx = x0;
    return (
      <g key={sg}>
        <line x1={x0} y1={y0} x2={cx - 140} y2={ty} stroke={C.tinta} strokeWidth={5} />
        <line x1={x0} y1={y0} x2={cx + 140} y2={ty} stroke={C.tinta} strokeWidth={5} />
        {montón(cx, ty, n, k, cuad)}
        <rect x={cx - 144} y={ty} width={288} height={20} rx={8} fill={C.tinta} />
      </g>
    );
  };
  const fich = eb(t, en + fichasEn, en + fichasEn + 0.5);
  const rebote = rep && dt > 0 ? Math.abs(Math.sin(dt * 4)) * Math.exp(-dt * 0.4) * 38 : 0;
  const cap = (a0: number) => eo(t, en + a0, en + a0 + 0.4);
  const rotar = `rotate(${a} ${px} ${py})`;
  return lienzo(
    <g>
      <path d={`M${px - 16} ${py} L${px - 70} 800 H${px + 70} L${px + 16} ${py} Z`} fill={C.piedra} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
      <rect x={px - 110} y={770} width={220} height={22} rx={8} fill={C.tinta} />
      {bandeja(-1, nL, kL, false)}
      {bandeja(1, nR, kR, true)}
      <line x1={px - L} y1={py} x2={px + L} y2={py} stroke={C.tinta} strokeWidth={14} strokeLinecap="round" transform={rotar} />
      <circle cx={px} cy={py} r={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
      {rep ? (
        <g transform={`translate(0 ${-rebote})`} opacity={cl(fich * 2)}>
          <g transform={`translate(${px - 46} ${548 - (1 - Math.min(fich, 1)) * 80}) scale(${Math.max(fich, 0.001)})`}>
            <path d="M0 -30 L30 0 L0 30 L-30 0 Z" fill={C.crema} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
          </g>
          <g transform={`translate(${px + 46} ${548 - (1 - Math.min(fich, 1)) * 80}) scale(${Math.max(fich, 0.001)})`}>
            <path d="M0 -30 L30 0 L0 30 L-30 0 Z" fill={C.crema} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
          </g>
        </g>
      ) : null}
      {rep ? (
        <g>
          <g opacity={cap(izqEn + 0.3)}>
            <circle cx={78} cy={838} r={12} fill={C.mostaza} stroke={C.tinta} strokeWidth={3} />
            <text x={104} y={864} fontFamily={F.texto} fontWeight={800} fontSize={64} fill={C.tinta}>PP 27 + VOX 6 = 33</text>
          </g>
          <g opacity={cap(derEn + 0.3)}>
            <rect x={66} y={916} width={24} height={24} rx={3} fill={C.turquesa} stroke={C.tinta} strokeWidth={3} />
            <text x={104} y={942} fontFamily={F.texto} fontWeight={800} fontSize={64} fill={C.tinta}>PSOE 24 + PRESIDENTA</text>
            <text x={104} y={1019} fontFamily={F.texto} fontWeight={800} fontSize={64} fill={C.tinta}>+ SUMAR 6 + ERC</text>
            <text x={104} y={1096} fontFamily={F.texto} fontWeight={800} fontSize={64} fill={C.tinta}>+ BILDU + MIXTO = 34</text>
          </g>
        </g>
      ) : (
        <g>
          <text x={180} y={960} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={130} fill={C.tinta} opacity={cap(cifraEn)}>35</text>
          <text x={780} y={960} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={130} fill={C.tinta} opacity={cap(cifraEn + 0.3)}>34</text>
        </g>
      )}
    </g>,
    s,
  );
};

/** Hemiciclo de 350: se llena gris, el círculo de 68 se encoge en la esquina y 186 pasan a mostaza con la raya de 176. */
export const Hemi186DP: React.FC<{en?: number; hasta?: number; llenaEn?: number}> = ({en = 0, hasta, llenaEn = 5}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const kg = eo(t, en, en + 1.2);
  const kf = eo(t, en + llenaEn, en + llenaEn + 2.2);
  const pts = React.useMemo(() => puntosHemiciclo(350, 10, 400), []);
  const mid = pts[175];
  const lin = eo(t, en + llenaEn + 1.3, en + llenaEn + 1.8);
  const base = 1040, cx = 480;
  const peq = 1 - 0.55 * eo(t, en + 0.5, en + llenaEn);
  const fin = eb(t, en + llenaEn + 2.2, en + llenaEn + 2.7);
  return lienzo(
    <g>
      <g opacity={kg}>
        <Puntos cx={cx} base={base} radio={400} filas={10} total={350} color={(i) => (i < 186 * kf ? C.mostaza : GRIS)} esc={(i) => (i < 186 * kf && i > 186 * kf - 14 ? 1.45 : 1)} />
      </g>
      <line x1={cx + mid.x} y1={base + mid.y - 22} x2={cx + mid.x} y2={base + mid.y - 22 - 80 * lin} stroke={C.tinta} strokeWidth={8} strokeDasharray="12 8" />
      <text x={cx + mid.x} y={base + mid.y - 112} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={72} fill={C.tinta} opacity={lin}>176</text>
      <text x={cx} y={base - 30} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={110} fill={C.tinta} opacity={cl(fin * 2)} transform={`translate(${cx} ${base - 30}) scale(${Math.max(fin, 0.001)}) translate(${-cx} ${-(base - 30)})`}>186</text>
      <g transform={`translate(150 1105) scale(${peq})`} opacity={kg}>
        <Puntos cx={0} base={0} radio={100} filas={4} total={68} color={() => C.turquesa} />
      </g>
    </g>,
    s,
  );
};

export const REGISTRO_DP125: Record<string, React.FC<any>> = {cincoDP: CincoDP, carpetasDP: CarpetasDP, sillasDP: SillasDP, plazoDP: PlazoDP, balanzaDP: BalanzaDP, hemi186DP: Hemi186DP};
