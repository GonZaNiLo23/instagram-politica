import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';
import {puntosHemiciclo} from './Hemiciclo';

/** Pieza 119 (Mesa del Congreso). REGISTRO_MESA119: fichasMesa (9 fichas de la Mesa: filas con etiquetas, una sola fila o dos filas de 4),
 * barraMesa (barra horizontal por tramos con líneas de referencia), votoMesa (papeleta EJEMPLO a la urna y seis barras que se ordenan),
 * tramiteMesa (documento que entra por un embudo y calendario que se rellena). Tiempos de ESCENA (segundos). Todo dentro de x ≤ 950. */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps};
};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const eb = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2.2))});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const COL: Record<string, string> = {mostaza: C.mostaza, turquesa: C.turquesa, tinta: C.tinta, piedra: C.piedra, vacia: C.crema};

type Ficha = {c?: string; cEn?: number; en?: number};

const FichaSvg: React.FC<{x: number; y: number; s: number; f: Ficha; t: number; base: number}> = ({x, y, s, f, t, base}) => {
  const en = (f.en ?? 0) + base;
  const k = eb(t, en, en + 0.5);
  const cEn = f.cEn ?? 0;
  const pasa = f.c && t >= cEn + base;
  const pop = f.c ? 1 + 0.22 * Math.sin(Math.PI * cl((t - cEn - base) / 0.45)) : 1;
  const fill = pasa ? COL[f.c as string] : COL.vacia;
  return (
    <g transform={`translate(${x + s / 2} ${y + s / 2}) scale(${k * pop}) translate(${-s / 2} ${-s / 2})`} opacity={cl(k * 3)}>
      <rect x={0} y={s * 0.06} width={s} height={s * 0.94} rx={s * 0.2} fill={fill} stroke={C.tinta} strokeWidth={6} />
      <rect x={s * 0.14} y={s * 0.62} width={s * 0.72} height={s * 0.14} rx={s * 0.07} fill={C.tinta} opacity={0.28} />
      <rect x={s * 0.2} y={s * 0.2} width={s * 0.6} height={s * 0.2} rx={s * 0.08} fill={C.tinta} opacity={0.18} />
    </g>
  );
};

/** modo 'filas': Presidencia / Vicepresidencias / Secretarías con etiqueta; 'una': 9 fichas en una fila; 'dos': dos filas de 4. */
export const FichasMesa: React.FC<{y?: number; modo?: 'filas' | 'una' | 'dos'; fichas?: Ficha[]; en?: number; hasta?: number; x0?: number; tam?: number; etiquetas?: boolean; filasN?: number}> = ({
  y = 600, modo = 'filas', fichas = [], en = 0, hasta, x0 = 90, tam, etiquetas = true, filasN = 2,
}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const dy = Math.sin(t * 2.2) * 4;
  const f = (i: number): Ficha => fichas[i] ?? {};
  const out: React.ReactNode[] = [];
  if (modo === 'filas') {
    const z = tam ?? 110;
    const filas = [{n: 1, desde: 0, etq: 'Presidencia'}, {n: 4, desde: 1, etq: 'Vicepresidencias'}, {n: 4, desde: 5, etq: 'Secretarías'}];
    filas.forEach((fl, r) => {
      const yy = y + r * (z + 80);
      if (etiquetas) out.push(<text key={`e${r}`} x={x0} y={yy + 58} fontFamily={F.texto} fontWeight={700} fontSize={64} fill={C.tinta} opacity={eo(t, en + (f(fl.desde).en ?? 0), en + (f(fl.desde).en ?? 0) + 0.3)}>{fl.etq}</text>);
      for (let j = 0; j < fl.n; j++) out.push(<FichaSvg key={`${r}-${j}`} x={x0 + j * (z + 24)} y={yy + 78} s={z} f={f(fl.desde + j)} t={t} base={en} />);
    });
  } else if (modo === 'una') {
    const z = tam ?? 72;
    let x = x0;
    for (let i = 0; i < 9; i++) {
      const zz = i === 0 ? z + 24 : z;
      out.push(<FichaSvg key={i} x={x} y={y + (i === 0 ? 0 : 12)} s={zz} f={f(i)} t={t} base={en} />);
      x += zz + (i === 0 || i === 4 ? 36 : 12);
    }
  } else {
    const z = tam ?? 96;
    for (let r = 0; r < filasN; r++) for (let j = 0; j < 4; j++) out.push(<FichaSvg key={`${r}${j}`} x={x0 + j * (z + 22)} y={y + r * (z + 26)} s={z} f={f(r * 4 + j)} t={t} base={en} />);
  }
  return lienzo(<g transform={`translate(0 ${dy})`}>{out}</g>, s);
};

type Seg = {v: number; color: string; en: number; txt?: string; tc?: string};
/** Barra horizontal por tramos (x 100–940). `limite` = contorno hasta v (p. ej. 350); `lineas` = marcas con etiqueta; `fin` = etiqueta parpadeante sobre el final. */
export const BarraMesa: React.FC<{y?: number; max: number; segmentos: Seg[]; lineas?: {v: number; txt: string; en?: number}[]; limite?: number; fin?: {txt: string; en: number}; alto?: number; x0?: number; ancho?: number; en?: number; hasta?: number; dur?: number; tam?: number}> = ({
  y = 700, max, segmentos, lineas = [], limite, fin, alto = 96, x0 = 100, ancho = 840, en = 0, hasta, dur = 0.7, tam = 56,
}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const px = (v: number) => (v / max) * ancho;
  let acc = 0;
  const segs = segmentos.map((sg) => {
    const a = acc;
    acc += sg.v;
    const k = eo(t, en + sg.en, en + sg.en + dur);
    return {sg, a, k};
  });
  const dy = Math.sin(t * 2.4) * 3;
  const finX = x0 + px(acc);
  return lienzo(
    <g transform={`translate(0 ${dy})`}>
      {limite !== undefined ? <rect x={x0} y={y} width={px(limite)} height={alto} rx={14} fill="none" stroke={C.tinta} strokeWidth={6} strokeDasharray="14 10" /> : null}
      {segs.map(({sg, a, k}, i) => {
        const w = px(sg.v) * k;
        return (
          <g key={i}>
            <rect x={x0 + px(a)} y={y} width={Math.max(0, w)} height={alto} fill={sg.color} stroke={C.tinta} strokeWidth={w > 4 ? 5 : 0} />
            {sg.txt && k > 0.95 ? <text x={x0 + px(a) + w / 2} y={y + alto / 2 + tam * 0.36} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={tam} fill={sg.tc ?? C.tinta}>{sg.txt}</text> : null}
          </g>
        );
      })}
      {lineas.map((l, i) => {
        const k = eo(t, en + (l.en ?? 0), en + (l.en ?? 0) + 0.3);
        return (
          <g key={i} opacity={k}>
            <line x1={x0 + px(l.v)} y1={y - 52} x2={x0 + px(l.v)} y2={y + alto + 14} stroke={C.tinta} strokeWidth={8} />
            <text x={x0 + px(l.v)} y={y - 62} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={tam} fill={C.tinta}>{l.txt}</text>
          </g>
        );
      })}
      {fin && t > en + fin.en ? <text x={Math.min(finX, x0 + ancho - 20)} y={y + alto + 64} textAnchor="end" fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.tinta} opacity={0.35 + 0.65 * Math.abs(Math.sin((t - en - fin.en) * 5))}>{fin.txt}</text> : null}
    </g>,
    s,
  );
};

const CAND = [['A', 110], ['B', 90], ['C', 70], ['D', 40], ['E', 25], ['F', 15]] as const;
const ORDEN0 = [2, 5, 0, 4, 1, 3]; // posición inicial (índice de candidato por fila)

/** Papeleta (EJEMPLO) que cae en la urna y, después, seis barras A–F que se ordenan y dejan pasar a las cuatro primeras. */
export const VotoMesa: React.FC<{en?: number; hasta?: number; papeletaHasta?: number; barrasEn?: number}> = ({en = 0, hasta, papeletaHasta = 2.0, barrasEn = 2.1}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const dy = Math.sin(t * 2.4) * 3;
  const caida = eo(t, en + 0.3, en + 1.4);
  const py = 600 + caida * 300;
  const gir = -8 + caida * 8;
  const salePap = 1 - cl((t - (papeletaHasta - 0.35)) / 0.35);
  const bars = t >= barrasEn - 0.05;
  const orden = eo(t, barrasEn + 0.7, barrasEn + 1.4);
  const bx = 170;
  const bw = 600;
  const rowY = (rank: number) => 640 + rank * 62;
  return lienzo(
    <g transform={`translate(0 ${dy})`}>
      {!bars ? (
        <g opacity={salePap}>
          <g transform={`translate(540 ${py}) rotate(${gir})`}>
            <rect x={-190} y={-115} width={380} height={230} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
            <text x={0} y={22} textAnchor="middle" fontFamily={F.texto} fontWeight={700} fontSize={56} fill={C.tinta}>Candidata A</text>
          </g>
          <rect x={300} y={940} width={480} height={170} rx={20} fill={C.piedra} stroke={C.tinta} strokeWidth={7} />
          <rect x={350} y={960} width={380} height={20} rx={10} fill={C.tinta} />
          <rect x={300} y={1000} width={480} height={110} rx={20} fill={C.turquesa} stroke={C.tinta} strokeWidth={7} />
        </g>
      ) : null}
      {bars ? (
        <g>
          {CAND.map(([n, v], i) => {
            const r0 = ORDEN0.indexOf(i);
            const rank = r0 + (i - r0) * orden;
            const k = eo(t, barrasEn + (i * 0.08), barrasEn + 0.6 + i * 0.08);
            const dentro = i < 4;
            const col = dentro ? interpolateColor(eo(t, barrasEn + 1.5, barrasEn + 1.8)) : C.piedra;
            return (
              <g key={n}>
                <text x={bx - 24} y={rowY(rank) + 40} textAnchor="end" fontFamily={F.titular} fontSize={56} fill={C.tinta}>{n}</text>
                <rect x={bx} y={rowY(rank)} width={(v / 110) * bw * k} height={48} rx={8} fill={col} stroke={C.tinta} strokeWidth={5} />
              </g>
            );
          })}
          <line x1={110} y1={rowY(4) - 7} x2={850} y2={rowY(4) - 7} stroke={C.tinta} strokeWidth={7} strokeDasharray="16 10" opacity={eo(t, barrasEn + 1.4, barrasEn + 1.7)} />
          {[0, 1, 2, 3].map((j) => (
            <FichaSvg key={j} x={170 + j * 100} y={1030} s={76} f={{en: barrasEn + 1.9 + j * 0.15, c: 'mostaza', cEn: barrasEn + 2.2 + j * 0.15}} t={t} base={0} />
          ))}
        </g>
      ) : null}
    </g>,
    s,
  );
};
const interpolateColor = (k: number) => (k > 0.5 ? C.mostaza : C.piedra);

/** Documento que entra por un embudo (admite a trámite) y calendario que se rellena (fija el calendario). */
export const TramiteMesa: React.FC<{y?: number; en?: number; hasta?: number; docEn?: number; calEn?: number}> = ({y = 640, en = 0, hasta, docEn = 0.4, calEn = 2.4}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const dy = Math.sin(t * 2.4) * 3;
  const k = eo(t, docEn, docEn + 1.3);
  const doc = {x: 270, y: y - 60 + k * 190, sc: 1 - 0.55 * k};
  const ok = eb(t, docEn + 1.2, docEn + 1.7);
  const ent = eb(t, en, en + 0.5);
  const celdas = Array.from({length: 20}, (_, i) => i);
  return lienzo(
    <g transform={`translate(0 ${dy})`}>
      {/* embudo */}
      <g opacity={ent}>
        <polygon points={`120,${y + 130} 420,${y + 130} 320,${y + 300} 220,${y + 300}`} fill={C.piedra} stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" />
        <rect x={236} y={y + 296} width={68} height={74} fill={C.piedra} stroke={C.tinta} strokeWidth={7} />
      </g>
      <g transform={`translate(${doc.x} ${doc.y}) scale(${doc.sc})`} opacity={k > 0.97 ? 0 : 1}>
        <rect x={-70} y={-90} width={140} height={180} rx={10} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
        {[-50, -20, 10, 40].map((yy) => <line key={yy} x1={-42} y1={yy} x2={42} y2={yy} stroke={C.tinta} strokeWidth={7} strokeLinecap="round" />)}
      </g>
      <g transform={`translate(270 ${y + 480}) scale(${ok})`}>
        <circle r={66} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
        <path d="M-30 4 L-8 28 L32 -24" fill="none" stroke={C.tinta} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* calendario */}
      <g opacity={eo(t, calEn - 0.3, calEn + 0.2)}>
        <rect x={580} y={y + 20} width={340} height={380} rx={20} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
        <rect x={580} y={y + 20} width={340} height={84} rx={20} fill={C.tinta} />
        <rect x={580} y={y + 70} width={340} height={34} fill={C.tinta} />
        {[640, 860].map((xx) => <rect key={xx} x={xx - 8} y={y - 4} width={16} height={56} rx={8} fill={C.mostaza} stroke={C.tinta} strokeWidth={4} />)}
        {celdas.map((i) => {
          const c = i % 5, r = Math.floor(i / 5);
          const kk = eb(t, calEn + 0.2 + i * 0.075, calEn + 0.5 + i * 0.075);
          return <rect key={i} x={600 + c * 62} y={y + 124 + r * 66} width={50} height={52} rx={8} fill={kk > 0.1 ? C.mostaza : 'none'} stroke={C.tinta} strokeWidth={4} opacity={kk > 0.1 ? 1 : 0.3} />;
        })}
      </g>
    </g>,
    s,
  );
};


/** Línea radial sobre el hemiciclo de 350 puntos que marca entre el punto idx-1 y idx (mayoría absoluta). Mismos y/ancho que el hemiciclo. */
export const LineaHemiMesa: React.FC<{y?: number; ancho?: number; idx?: number; en?: number; hasta?: number}> = ({y = 640, ancho = 880, idx = 176, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const pts = React.useMemo(() => puntosHemiciclo(350, 10, ancho / 2), [ancho]);
  const a = (pts[idx - 1].ang + pts[idx].ang) / 2;
  const R = ancho / 2;
  const cx = 540, cy = y + R;
  const k = eo(t, en, en + 0.5);
  return lienzo(<line x1={cx + R * 0.38 * Math.cos(a)} y1={cy - R * 0.38 * Math.sin(a)} x2={cx + (R * 0.38 + (R * 0.72) * k) * Math.cos(a)} y2={cy - (R * 0.38 + (R * 0.72) * k) * Math.sin(a)} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />, s);
};

/** Dos botones A/B neutros con texto en dos líneas (64 px). */
export const AbMesa: React.FC<{a: [string, string]; b: [string, string]; y?: number; en?: number; hasta?: number}> = ({a, b, y = 760, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const fila = (letra: string, tx: [string, string], yy: number, k: number) => (
    <g transform={`translate(540 ${yy + 90}) scale(${Math.max(k, 0.001)}) translate(-540 -90)`} opacity={cl(k * 2)}>
      <rect x={60} y={0} width={840} height={180} rx={26} fill={C.tinta} stroke={C.tinta} strokeWidth={6} />
      <circle cx={130} cy={90} r={44} fill={C.mostaza} />
      <text x={130} y={110} textAnchor="middle" fontFamily={F.titular} fontSize={60} fill={C.tinta}>{letra}</text>
      <text x={206} y={80} fontFamily={F.titular} fontSize={64} fill={C.crema}>{tx[0]}</text>
      <text x={206} y={150} fontFamily={F.titular} fontSize={64} fill={C.crema}>{tx[1]}</text>
    </g>
  );
  const dy = Math.sin(t * 2.4) * 3;
  return lienzo(<g transform={`translate(0 ${dy})`}>{fila('A', a, y, eb(t, en, en + 0.5))}{fila('B', b, y + 210, eb(t, en + 0.3, en + 0.8))}</g>, s);
};
export const REGISTRO_MESA119: Record<string, React.FC<any>> = {lineaHemiMesa: LineaHemiMesa, abMesa: AbMesa, fichasMesa: FichasMesa, barraMesa: BarraMesa, votoMesa: VotoMesa, tramiteMesa: TramiteMesa};
