import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';
import {puntosHemiciclo} from './Hemiciclo';
import {MAPA_ES} from './datosMapaSenado';

/** Pieza 123 (PP, 60 % de los senadores elegidos). REGISTRO_S123: ganchoS123 (barra 32,5 % + 10 siluetas), hemisDosS123 (209 y 350),
 * hemiSenS123 (209 con 128 y chips UPN/VOX), hemiCongS123 (350: 132, hueco de 44 y línea 176), hemiFinS123 (128 + 23 = 151),
 * urnaS123 (urna con papeleta que cae), papeletaS123 (EJEMPLO con tres cruces), pastelS123, mapa4S123, corteS123, ejemploS123.
 * Tiempos de ESCENA (segundos). Todo dentro de x ≤ 940. */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps};
};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const eb = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.8))});
const lienzo = (children: React.ReactNode, s = 1, extra?: React.ReactNode) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}{extra}</svg>
  </div>
);
const CREMA_T = 'rgba(244,239,230,0.30)';
const TINTA_T = 'rgba(20,33,61,0.20)';

const Persona: React.FC<{x: number; y: number; s: number; fill: string; k?: number; stroke?: string; badge?: string; sq?: boolean}> = ({x, y, s, fill, k = 1, stroke = C.tinta, badge, sq}) => (
  <g transform={`translate(${x} ${y}) scale(${Math.max(k, 0.001)})`} opacity={cl(k * 3)}>
    <circle cx={0} cy={-s * 0.62} r={s * 0.24} fill={fill} stroke={stroke} strokeWidth={5} />
    <path d={`M${-s * 0.4} ${s * 0.5} C${-s * 0.4} ${-s * 0.1} ${-s * 0.2} ${-s * 0.28} 0 ${-s * 0.28} C${s * 0.2} ${-s * 0.28} ${s * 0.4} ${-s * 0.1} ${s * 0.4} ${s * 0.5} Z`} fill={fill} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
    {badge ? (
      <g>
        {sq ? <rect x={-s * 0.2} y={s * 0.02} width={s * 0.4} height={s * 0.4} fill={C.crema} stroke={C.tinta} strokeWidth={4} /> : <circle cx={0} cy={s * 0.22} r={s * 0.21} fill={C.crema} stroke={C.tinta} strokeWidth={4} />}
        <text x={0} y={s * 0.22 + s * 0.12} textAnchor="middle" fontFamily={F.titular} fontSize={s * 0.34} fill={C.tinta}>{badge}</text>
      </g>
    ) : null}
  </g>
);

/** Gancho: barra del 32,5 % (marco = 100 %) y diez siluetas de las que seis se llenan. */
export const GanchoS123: React.FC<{hasta?: number; siluEn?: number}> = ({hasta, siluEn = 3.0}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, 0.05, 1.5);
  const base = 1120, top = 720, alto = base - top;
  const h = alto * 0.325 * k;
  const dy = Math.sin(t * 3) * 3;
  const xs = [490, 580, 670, 760, 850];
  const pers = [];
  for (let i = 0; i < 10; i++) {
    const fila = Math.floor(i / 5), col = i % 5;
    const ent = eb(t, siluEn - 0.2 + i * 0.05, siluEn + 0.3 + i * 0.05);
    const llena = i < 6;
    const pasa = llena && t >= siluEn + 0.3 + i * 0.25;
    const pop = llena ? 1 + 0.25 * Math.sin(Math.PI * cl((t - siluEn - 0.3 - i * 0.25) / 0.4)) : 1;
    pers.push(<Persona key={i} x={xs[col]} y={800 + fila * 170} s={92} fill={pasa ? C.mostaza : CREMA_T} stroke={pasa ? C.tinta : 'rgba(244,239,230,0.7)'} k={ent * pop} />);
  }
  const sello = eo(t, siluEn + 1.4, siluEn + 1.9);
  return lienzo(
    <g transform={`translate(0 ${dy})`}>
      <rect x={70} y={top} width={260} height={alto} fill="none" stroke={C.crema} strokeWidth={6} rx={8} />
      <rect x={70} y={base - h} width={260} height={h} fill={C.turquesa} />
      <text x={200} y={base - h - 18} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.crema} opacity={eo(t, 0.5, 1.0)}>32,5 %</text>
      {pers}
      <text x={668} y={1128} textAnchor="middle" fontFamily={F.titular} fontSize={110} fill={C.mostaza} stroke={C.tinta} strokeWidth={2} opacity={sello} transform={`translate(0 ${(1 - sello) * 20})`}>6 / 10</text>
    </g>,
    s,
  );
};

const Dots: React.FC<{cx: number; base: number; radio: number; filas: number; total: number; color: (i: number) => string; esc?: (i: number) => number}> = ({cx, base, radio, filas, total, color, esc}) => {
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

/** Dos hemiciclos (Senado 209 con 128; Congreso 350 con 132) que se llenan a la vez. Sobre fondo oscuro. */
export const HemisDosS123: React.FC<{en?: number; hasta?: number}> = ({en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en + 0.3, en + 2.4);
  const pop = (c: number) => 1 + 0.4 * Math.sin(Math.PI * cl((t - en - 2.4) / 0.6)) * (c ? 1 : 0);
  const mk = (cx: number, total: number, llenos: number, filas: number, etq: string, cifra: string, ent: number) => (
    <g opacity={eo(t, en + ent, en + ent + 0.4)}>
      <Dots cx={cx} base={950} radio={210} filas={filas} total={total} color={(i) => (i < llenos * k ? C.mostaza : CREMA_T)} esc={(i) => (i < llenos * k && i > llenos * k - 12 ? 1.5 : 1)} />
      <text x={cx} y={1030} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.crema} transform={`translate(0 ${pop(1) * 0})`}>{cifra}</text>
      <text x={cx} y={1100} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.mostaza}>{etq}</text>
    </g>
  );
  return lienzo(<g>{mk(272, 209, 128, 8, 'SENADO', '128 DE 209', 0)}{mk(700, 350, 132, 10, 'CONGRESO', '132 DE 350', 0.15)}</g>, s);
};

/** Senado 209 con 128 en mostaza y los chips UPN y VOX que aparecen en su momento. */
export const HemiSenS123: React.FC<{en?: number; hasta?: number; upn?: number; vox?: number}> = ({en = 0, hasta, upn = 2.0, vox = 4.8}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en + 0.2, en + 1.6);
  const chip = (x: number, txt: string, a: number) => {
    const p = eb(t, a, a + 0.4);
    return (
      <g transform={`translate(${x} 1040) scale(${Math.max(p, 0.001)})`} opacity={cl(p * 2)}>
        <rect x={-120} y={-52} width={240} height={90} rx={22} fill={C.tinta} />
        <text x={0} y={18} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.crema}>{txt}</text>
      </g>
    );
  };
  return lienzo(
    <g>
      <Dots cx={480} base={960} radio={400} filas={10} total={209} color={(i) => (i < 128 * k ? C.mostaza : TINTA_T)} esc={(i) => 1 + 0.25 * Math.sin(Math.PI * cl((t - en - 1.6) / 0.8)) * (i < 128 ? 1 : 0)} />
      {chip(290, 'UPN', en + upn)}
      {chip(670, 'VOX', en + vox)}
    </g>,
    s,
  );
};

/** Congreso 350: 132 en mostaza, hueco de 44 que pulsa y línea de 176. */
export const HemiCongS123: React.FC<{en?: number; hasta?: number}> = ({en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en + 0.2, en + 1.8);
  const pts = React.useMemo(() => puntosHemiciclo(350, 10, 380), []);
  const mid = pts[175];
  const lin = eo(t, en + 2.0, en + 2.5);
  const pulso = 0.5 + 0.5 * Math.sin((t - en - 2.4) * 7);
  const hueco = t > en + 2.4;
  const cx = 480, base = 1010;
  return lienzo(
    <g>
      <Dots
        cx={cx}
        base={base}
        radio={380}
        filas={10}
        total={350}
        color={(i) => (i < 132 * k ? C.mostaza : i < 176 && hueco ? `rgba(42,157,143,${0.35 + 0.65 * pulso})` : TINTA_T)}
        esc={(i) => (i >= 132 && i < 176 && hueco ? 1 + 0.35 * pulso : 1)}
      />
      <line x1={cx + mid.x} y1={base + mid.y - 20} x2={cx + mid.x} y2={base + mid.y - 20 - 70 * lin} stroke={C.tinta} strokeWidth={8} strokeDasharray="12 8" />
      <text x={cx + mid.x} y={base + mid.y - 100} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={72} fill={C.tinta} opacity={lin}>176</text>
      <text x={190} y={1100} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={72} fill={C.tinta} opacity={eo(t, en + 1.2, en + 1.6)}>132</text>
      <text x={700} y={1100} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={72} fill={C.turquesa} stroke={C.tinta} strokeWidth={1} opacity={eo(t, en + 2.4, en + 2.8)}>+ 44</text>
    </g>,
    s,
  );
};

/** Final del giro: hemiciclo 209 con 128 + bloque de 23 designados = 151, "MÁS DE LA MITAD". */
export const HemiFinS123: React.FC<{en?: number; hasta?: number; bloqueEn?: number}> = ({en = 0, hasta, bloqueEn = 1.8}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eo(t, en + 0.2, en + 1.4);
  const bloque: React.ReactNode[] = [];
  for (let i = 0; i < 23; i++) {
    const c = i % 5, r = Math.floor(i / 5);
    const p = eb(t, en + bloqueEn + i * 0.04, en + bloqueEn + 0.4 + i * 0.04);
    bloque.push(<circle key={i} cx={680 + c * 56} cy={715 + r * 56} r={20 * Math.max(p, 0.001)} fill={C.turquesa} stroke={C.tinta} strokeWidth={3} />);
  }
  const fin = eb(t, en + 3.0, en + 3.5);
  const mit = eo(t, en + 3.6, en + 4.0);
  return lienzo(
    <g>
      <Dots cx={310} base={930} radio={250} filas={8} total={209} color={(i) => (i < 128 * k ? C.mostaza : TINTA_T)} />
      <text x={625} y={850} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta} opacity={eo(t, en + bloqueEn - 0.2, en + bloqueEn + 0.2)}>+</text>
      {bloque}
      <text x={480} y={1040} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={104} fill={C.tinta} transform={`translate(480 1040) scale(${Math.max(fin, 0.001)}) translate(-480 -1040)`} opacity={cl(fin * 2)}>= 151</text>
      <text x={480} y={1118} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta} opacity={mit}>MÁS DE LA MITAD</text>
    </g>,
    s,
  );
};

/** Urna con papeleta que cae. `cifra` pone encima el texto (p. ej. 32,5 %) con `tam`; `etiqueta` debajo (64 px). */
export const UrnaS123: React.FC<{x?: number; y?: number; esc?: number; en?: number; hasta?: number; cifra?: string; tam?: number; etiqueta?: string; color?: string; sinPapeleta?: boolean}> = ({
  x = 540, y = 780, esc = 1, en = 0, hasta, cifra, tam = 130, etiqueta, color = C.tinta, sinPapeleta,
}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const caida = eo(t, en + 0.3, en + 1.1);
  const rebote = Math.sin(t * 2.2) * 4;
  return lienzo(
    <g transform={`translate(${x} ${y + rebote}) scale(${esc})`}>
      {cifra ? (
        <text x={0} y={-30} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={tam} fill={color} opacity={eo(t, en + 1.0, en + 1.4)}>{cifra}</text>
      ) : null}
      {sinPapeleta ? null : (
        <g transform={`translate(0 ${-200 + caida * 230})`} opacity={1 - eo(t, en + 1.0, en + 1.15)}>
          <rect x={-60} y={-20} width={120} height={150} rx={8} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
          <path d="M-32 30 l16 16 l30 -34" fill="none" stroke={C.tinta} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      <rect x={-150} y={44} width={300} height={220} rx={22} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
      <rect x={-86} y={44} width={172} height={22} rx={11} fill={C.tinta} />
      <rect x={-150} y={44} width={300} height={44} rx={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
      <rect x={-86} y={56} width={172} height={16} rx={8} fill={C.tinta} />
    </g>,
    s,
    etiqueta ? <text x={x} y={y + 344 * esc} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={color}>{etiqueta}</text> : null,
  );
};

/** Papeleta de EJEMPLO (sin siglas): cuatro nombres genéricos y tres cruces que se marcan una a una. */
export const PapeletaS123: React.FC<{x?: number; y?: number; en?: number; hasta?: number; cruces?: number[]}> = ({x = 470, y = 700, en = 0, hasta, cruces = [1.6, 2.0, 2.4]}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = eb(t, en, en + 0.5);
  const dy = Math.sin(t * 2.4) * 3;
  const filas = [0, 1, 2, 3].map((i) => {
    const yy = 100 + i * 78;
    const ok = i < 3 ? eo(t, en + cruces[i], en + cruces[i] + 0.25) : 0;
    return (
      <g key={i}>
        <rect x={34} y={yy} width={60} height={60} rx={8} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        {ok > 0 ? <path d={`M44 ${yy + 32} l14 14 l24 -30`} fill="none" stroke={C.tinta} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="90" strokeDashoffset={90 * (1 - ok)} /> : null}
        <rect x={120} y={yy + 14} width={250 - i * 30} height={30} rx={15} fill={C.piedra} opacity={0.7} />
      </g>
    );
  });
  return lienzo(
    <g transform={`translate(${x} ${y + dy}) scale(${Math.max(k, 0.001)})`} opacity={cl(k * 2)}>
      <rect x={0} y={0} width={420} height={440} rx={22} fill="#E8DFC9" stroke={C.tinta} strokeWidth={8} />
      <g transform="translate(0 0)">{filas}</g>
      <g transform="translate(0 -66)">
        <rect x={0} y={0} width={260} height={64} rx={14} fill={C.tinta} />
        <text x={130} y={46} textAnchor="middle" fontFamily={F.texto} fontWeight={700} fontSize={50} fill={C.crema}>EJEMPLO</text>
      </g>
    </g>,
    s,
  );
};

/** Pastel de reparto proporcional (sin cifras): los trozos crecen uno a uno y todo gira despacio. */
export const PastelS123: React.FC<{x?: number; y?: number; r?: number; en?: number; hasta?: number}> = ({x = 540, y = 880, r = 230, en = 0, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const partes = [{v: 0.34, c: C.mostaza}, {v: 0.27, c: C.turquesa}, {v: 0.2, c: C.piedra}, {v: 0.12, c: C.tinta}, {v: 0.07, c: '#C8B98F'}];
  let a0 = -Math.PI / 2;
  const trozos = partes.map((p, i) => {
    const k = eo(t, en + 0.3 + i * 0.55, en + 0.3 + i * 0.55 + 0.7);
    const a1 = a0 + p.v * 2 * Math.PI * k;
    const gr = a1 - a0 > Math.PI ? 1 : 0;
    const d = `M0 0 L${r * Math.cos(a0)} ${r * Math.sin(a0)} A${r} ${r} 0 ${gr} 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)} Z`;
    const ini = a0;
    a0 += p.v * 2 * Math.PI;
    return k > 0.01 ? <path key={i} d={d} fill={p.c} stroke={C.crema} strokeWidth={6} strokeLinejoin="round" data-a={ini} /> : null;
  });
  return lienzo(<g transform={`translate(${x} ${y}) rotate(${t * 9})`}>{trozos}</g>, s);
};

const M: any = MAPA_ES;
const CENT: Record<string, [number, number]> = {Madrid: [871, 696], Barcelona: [1772, 449], Sevilla: [598, 1296], 'València/Valencia': [1337, 911], 'A Coruña': [156, 175], Zaragoza: [1318, 432], Badajoz: [537, 1061], Murcia: [1226, 1188], 'Málaga': [737, 1441]};
/** Mapa peninsular por provincias que se enciende y muestra un "4" en varias. */
export const Mapa4S123: React.FC<{x?: number; y?: number; sc?: number; en?: number; hasta?: number; bEn?: number; bPaso?: number}> = ({x = 230, y = 630, sc = 0.32, en = 0, hasta, bEn = 1.0, bPaso = 0.18}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const nombres = Object.keys(M.prov);
  const dy = Math.sin(t * 2.4) * 3;
  return lienzo(
    <g transform={`translate(${x} ${y + dy})`}>
      <g transform={`scale(${sc}) translate(-30 -41)`}>
        {nombres.map((n, i) => {
          const on = t >= en + 0.2 + (i / nombres.length) * 0.9;
          return <path key={n} d={M.prov[n].d} fill={on ? C.mostaza : C.tinta} stroke={C.crema} strokeWidth={5} fillRule="evenodd" strokeLinejoin="round" />;
        })}
      </g>
      {Object.entries(CENT).map(([n, c], i) => {
        const p = eb(t, en + bEn + i * bPaso, en + bEn + 0.5 + i * bPaso);
        const cx = (c[0] - 30) * sc, cy = (c[1] - 41) * sc;
        return (
          <g key={n} transform={`translate(${cx} ${cy}) scale(${Math.max(p, 0.001)})`} opacity={cl(p * 2)}>
            <circle r={34} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
            <text y={21} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={60} fill={C.tinta}>4</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

/** Seis candidatos ordenados por votos: los cuatro primeros pasan; línea de corte tras el cuarto. */
export const CorteS123: React.FC<{y?: number; en?: number; hasta?: number; corteEn?: number}> = ({y = 680, en = 0, hasta, corteEn = 1.4}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const largos = [700, 610, 520, 430, 330, 250];
  const dy = Math.sin(t * 2.4) * 3;
  const cut = eo(t, en + corteEn, en + corteEn + 0.4);
  const gris = eo(t, en + corteEn + 0.2, en + corteEn + 0.7);
  return lienzo(
    <g transform={`translate(0 ${dy})`}>
      {largos.map((w, i) => {
        const k = eo(t, en + 0.1 + i * 0.16, en + 0.1 + i * 0.16 + 0.5);
        const pasa = i < 4;
        return (
          <g key={i}>
            <Persona x={120} y={y + i * 84 + 28} s={52} fill={pasa ? C.mostaza : C.piedra} k={k} />
            <rect x={170} y={y + i * 84} width={Math.max(0, w * k)} height={58} rx={12} fill={pasa ? C.mostaza : C.piedra} stroke={C.tinta} strokeWidth={5} opacity={pasa ? 1 : 1 - 0.45 * gris} />
          </g>
        );
      })}
      <line x1={70} y1={y + 4 * 84 - 13} x2={900} y2={y + 4 * 84 - 13} stroke={C.tinta} strokeWidth={8} strokeDasharray="16 10" strokeDashoffset={-t * 40} opacity={cut} />
    </g>,
    s,
  );
};

/** Ejemplo (3b): cuatro sillas y barras de votos A 40 · B 35 · C 25 a la misma escala. */
export const EjemploS123: React.FC<{en?: number; hasta?: number; barrasEn?: number; sillasEn?: number; cuartaEn?: number}> = ({en = 0, hasta, barrasEn = 2.4, sillasEn = 5.0, cuartaEn}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const dy = Math.sin(t * 2.4) * 3;
  const sill = [0, 1, 2, 3].map((i) => {
    const cx = 175 + i * 190;
    const ini = en + (i < 3 ? sillasEn + i * 0.35 : cuartaEn ?? sillasEn + 1.3);
    const k = t >= ini ? eb(t, ini, ini + 0.45) : 0;
    return (
      <g key={i}>
        <rect x={cx - 78} y={720} width={156} height={140} rx={20} fill="none" stroke={C.tinta} strokeWidth={6} strokeDasharray="12 8" opacity={0.55} />
        <Persona x={cx} y={800} s={96} fill={i < 3 ? C.turquesa : C.mostaza} k={k} badge={i < 3 ? 'A' : 'B'} sq={i === 3} />
      </g>
    );
  });
  const barras = [{l: 'A', v: 40, c: C.turquesa}, {l: 'B', v: 35, c: C.mostaza}, {l: 'C', v: 25, c: C.piedra}].map((b, i) => {
    const k = eo(t, en + barrasEn + i * 0.3, en + barrasEn + i * 0.3 + 0.7);
    const yy = 920 + i * 80;
    return (
      <g key={b.l}>
        <text x={80} y={yy + 52} fontFamily={F.cifra} fontWeight={700} fontSize={64} fill={C.tinta} opacity={cl(k * 3)}>{b.l}</text>
        <rect x={150} y={yy} width={b.v * 16 * k} height={66} fill={b.c} stroke={C.tinta} strokeWidth={5} />
        {k > 0.95 ? <text x={150 + b.v * 16 - 14} y={yy + 52} textAnchor="end" fontFamily={F.cifra} fontWeight={700} fontSize={56} fill={C.tinta}>{b.v}</text> : null}
      </g>
    );
  });
  return lienzo(
    <g transform={`translate(0 ${dy})`}>
      <g>
        <rect x={60} y={620} width={260} height={70} rx={14} fill={C.tinta} />
        <text x={190} y={672} textAnchor="middle" fontFamily={F.texto} fontWeight={700} fontSize={56} fill={C.crema}>EJEMPLO</text>
      </g>
      {sill}
      {barras}
    </g>,
    s,
  );
};

export const REGISTRO_S123: Record<string, React.FC<any>> = {
  ganchoS123: GanchoS123, hemisDosS123: HemisDosS123, hemiSenS123: HemiSenS123, hemiCongS123: HemiCongS123, hemiFinS123: HemiFinS123,
  urnaS123: UrnaS123, papeletaS123: PapeletaS123, pastelS123: PastelS123, mapa4S123: Mapa4S123, corteS123: CorteS123, ejemploS123: EjemploS123,
};
