import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';

/** Pieza 135 (pensiones 2027). Tiempos de ESCENA (s). Contenido hasta y≈1160; pies en y≈1470. */
const useT = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const T: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; w?: number; f?: string; children: React.ReactNode}> = ({x, y, s = 64, c = C.tinta, a = 'middle', o = 1, w, f = F.titular, children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={f === F.texto ? 700 : undefined} fontSize={s} fill={c} opacity={o} textLength={w} lengthAdjust="spacingAndGlyphs">{children}</text>
);
const pop = (t: number, en: number) => 1 + 0.22 * (1 - eo(t, en, en + 0.3));

/** Foto a pantalla completa con zoom (rápido al principio) y velo inferior. */
export const Foto135: React.FC<{src: string; z0?: number; z1?: number; dur?: number; origen?: string; velo?: number; golpe?: boolean; dy?: number}> = ({src, z0 = 1, z1 = 1.14, dur = 4, origen = '50% 30%', velo = 800, golpe, dy = 0}) => {
  const t = useT();
  const z = interpolate(t, [0, dur], [z0, z1], {extrapolateRight: 'clamp'}) + (golpe ? 0.1 * eo(t, 0, 0.5) + 0.05 * eo(t, 2.9, 3.2) : 0);
  return (
    <>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: dy, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: origen}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: velo, bottom: 0, background: 'linear-gradient(rgba(20,33,61,0), rgba(20,33,61,0.86) 22%, rgba(20,33,61,0.96))'}} />
    </>
  );
};

/** Pie/crédito en UNA línea (36 px). `w` comprime si es largo. */
export const Pie135: React.FC<{texto: string; osc?: boolean; w?: number}> = ({texto, osc, w}) => (
  lienzo(
    <g>
      {osc ? <rect x={40} y={1425} width={920} height={66} rx={14} fill={C.tinta} opacity={0.85} /> : null}
      <T x={70} y={1470} s={36} c={osc ? C.crema : C.tinta} a="start" w={w} f={F.texto}>{texto}</T>
    </g>,
  )
);

const Badge: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y}) rotate(-5) scale(${k})`}>
    <rect x={-190} y={-78} width={380} height={156} rx={24} fill={C.mostaza} stroke={C.tinta} strokeWidth={9} />
    <T x={0} y={38} s={108} w={320}>+3,5 %</T>
  </g>
);

/** Gancho: dos frases que golpean + "+3,5 %". `portada` muestra todo a la vez. */
export const Gancho135: React.FC<{cambio?: number; portada?: boolean}> = ({cambio = 2.9, portada}) => {
  const t = useT();
  const linea = (y: number, txt: string, col: string, s: number) => (
    <text x={510} y={y} textAnchor="middle" fontFamily={F.titular} fontSize={s} fill={col} stroke={C.tinta} strokeWidth={16} paintOrder="stroke">{txt}</text>
  );
  const a = (yb: number) => <g>{linea(yb, 'PENSIÓN', C.crema, 124)}{linea(yb + 128, 'SUBE HOY', C.mostaza, 124)}</g>;
  const b = (yb: number) => <g>{linea(yb, 'VOX, NO AL', C.crema, 116)}{linea(yb + 128, 'DECRETO', C.mostaza, 116)}</g>;
  const g = (k: number, y: number, ch: React.ReactNode) => <g transform={`translate(510 ${y}) scale(${k}) translate(-510 ${-y})`}>{ch}</g>;
  if (portada) return lienzo(<g>{a(940)}{b(1215)}<Badge x={730} y={360} k={1} /></g>);
  const k = (t < cambio ? 1 + 0.14 * (1 - eo(t, 0, 0.3)) : pop(t, cambio)) * (1 + 0.012 * Math.sin(t * 6));
  return lienzo(
    <g>
      {g(k, 1070, t < cambio ? a(1020) : b(1020))}
      {t >= 0.7 ? <Badge x={730} y={360} k={pop(t, 0.7) * (1 + 0.04 * Math.sin(t * 5))} /> : null}
    </g>,
  );
};

/** Recibo de ejemplo: 1.000 → 1.035 (salto, sin cifras intermedias) y 14 fichas de +35 € hasta +490 €. */
export const Recibo135: React.FC<{sube: number; fichas: number; fin: number}> = ({sube, fichas, fin}) => {
  const t = useT();
  const on = t >= sube;
  const paso = Math.max(0.05, (fin - fichas) / 14);
  return lienzo(
    <g>
      <g transform={`translate(510 ${355 + 3 * Math.sin(t * 4)})`}>
        <rect x={-170} y={-44} width={340} height={88} rx={14} fill={C.tinta} />
        <T x={0} y={23} c={C.crema}>EJEMPLO</T>
      </g>
      <g transform={`translate(0 ${5 * Math.sin(t * 2.6)})`}>
        <rect x={110} y={425} width={800} height={260} rx={26} fill="#FFFFFF" stroke={C.tinta} strokeWidth={8} />
        <T x={510} y={492} s={44} c={C.piedra}>PENSIÓN AL MES</T>
        <g transform={`translate(510 605) scale(${on ? pop(t, sube) : 1}) translate(-510 -605)`}>
          {on ? <T x={510} y={630} s={100} w={720}>1.000 € → 1.035 €</T> : <T x={510} y={630} s={110}>1.000 €</T>}
        </g>
      </g>
      {Array.from({length: 14}, (_, i) => {
        const en = fichas + i * paso;
        const k = eo(t, en, en + 0.25);
        const x = 116 + (i % 7) * 114, y = 730 + Math.floor(i / 7) * 100;
        return (
          <g key={i}>
            <rect x={x} y={y} width={104} height={86} rx={14} fill="none" stroke={C.piedra} strokeWidth={4} strokeDasharray="10 8" />
            {t >= en ? (
              <g transform={`translate(0 ${-(1 - k) * 40})`} opacity={k}>
                <rect x={x} y={y} width={104} height={86} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
                <T x={x + 52} y={y + 55} s={34}>+35 €</T>
              </g>
            ) : null}
          </g>
        );
      })}
      {t >= fin ? (
        <g transform={`translate(510 1000) scale(${pop(t, fin) * (1 + 0.015 * Math.sin(t * 5))}) translate(-510 -1000)`}>
          <T x={510} y={1000} s={96} w={620}>+490 € al año</T>
          <T x={510} y={1082} s={64} f={F.texto}>(14 pagas)</T>
        </g>
      ) : null}
      <T x={510} y={1148} s={40} f={F.texto}>Cálculo propio</T>
    </g>,
  );
};

/** Barras a escala desde cero: general 3,5 % y mínimas 8,8 % (tramo claro hasta 14,2 %). */
export const Barras135: React.FC<{sube: number}> = ({sube}) => {
  const t = useT();
  const base = 1080, u = 28;
  const k1 = eo(t, 0, 0.5), k2 = eo(t, sube, sube + 0.8), k3 = eo(t, sube + 0.8, sube + 1.5);
  const br = 1 + 0.012 * Math.sin(t * 4);
  return lienzo(
    <g>
      <rect x={190} y={base - 3.5 * u * k1 * br} width={220} height={3.5 * u * k1 * br} fill={C.tinta} />
      <T x={300} y={base - 3.5 * u - 26} s={64} o={k1}>+3,5 %</T>
      <rect x={610} y={base - 8.8 * u * k2} width={220} height={8.8 * u * k2} fill={C.mostaza} />
      <rect x={610} y={base - 8.8 * u - 5.4 * u * k3} width={220} height={5.4 * u * k3} fill={C.mostaza} opacity={0.45 + 0.15 * Math.sin(t * 6)} />
      <line x1={90} y1={base} x2={930} y2={base} stroke={C.tinta} strokeWidth={8} />
      <T x={300} y={base + 56} s={40} f={F.texto}>General</T>
      <T x={720} y={base + 56} s={36} f={F.texto} w={440}>Mínimas y no contributivas</T>
    </g>,
  );
};

/** Calendario de enero de 2027 con marca al final. */
export const Calendario135: React.FC<{marca: number}> = ({marca}) => {
  const t = useT();
  const X = 160, Y = 700, cw = 100, ch = 74;
  const ent = eo(t, 0, 0.35);
  return lienzo(
    <g transform={`translate(0 ${(1 - ent) * 60 + 4 * Math.sin(t * 3)})`}>
      <rect x={X - 30} y={Y - 140} width={cw * 7 + 60} height={ch * 5 + 165} rx={24} fill="#FFFFFF" stroke={C.tinta} strokeWidth={7} />
      <T x={510} y={Y - 72} s={52}>ENERO 2027</T>
      {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, i) => <T key={d} x={X + cw * i + cw / 2} y={Y - 16} s={34} c={C.teja}>{d}</T>)}
      {Array.from({length: 31}, (_, i) => {
        const c = (i + 4) % 7, f = Math.floor((i + 4) / 7);
        const x = X + cw * c + cw / 2, y = Y + ch * f + ch / 2;
        const k = i === 30 ? eo(t, marca, marca + 0.35) : 0;
        return (
          <g key={i}>
            {k > 0 ? <circle cx={x} cy={y} r={46 * k * (1 + 0.1 * Math.sin(t * 7))} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} /> : null}
            <T x={x} y={y + 14} s={40}>{i + 1}</T>
          </g>
        );
      })}
    </g>,
  );
};

/** Panel con 69 puntos (63 tinta, 6 mostaza) que se colorean desde `en`; contador al completarse. */
export const Votos135: React.FC<{entra: number; en: number; cifra: number}> = ({entra, en, cifra}) => {
  const t = useT();
  if (t < entra) return null;
  const k = eo(t, entra, entra + 0.4);
  return lienzo(
    <g opacity={k} transform={`translate(0 ${(1 - k) * 60})`}>
      <rect x={70} y={640} width={880} height={500} rx={28} fill={C.crema} opacity={0.96} />
      {Array.from({length: 69}, (_, i) => {
        const col = i % 14, f = Math.floor(i / 14);
        const on = t >= en + i * 0.016;
        const x = 140 + col * 57, y = 700 + f * 62 + 3 * Math.sin(t * 5 - i * 0.4);
        return <circle key={i} cx={x} cy={y} r={23} fill={on ? (i < 63 ? C.tinta : C.mostaza) : C.piedra} />;
      })}
      {t >= cifra ? (
        <g transform={`translate(510 1070) scale(${pop(t, cifra) * (1 + 0.012 * Math.sin(t * 6))}) translate(-510 -1070)`}>
          <T x={510} y={1100} s={104} w={700}>63 SÍ · 6 NO</T>
        </g>
      ) : null}
    </g>,
  );
};

const Micro: React.FC<{x: number; y: number; t: number; activo: boolean}> = ({x, y, t, activo}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-32} y={-80} width={64} height={110} rx={32} fill={C.tinta} />
    <path d="M-52 -10 C-52 66 52 66 52 -10 M0 48 V90 M-36 90 H36" fill="none" stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
    {activo ? [0, 1].map((i) => <circle key={i} cy={-25} r={58 + i * 18 + 8 * Math.sin(t * 8 - i)} fill="none" stroke={C.mostaza} strokeWidth={6} opacity={0.8 - i * 0.35} />) : null}
  </g>
);

/** Tarjeta de postura (nombre + frase en líneas). */
export const Postura135: React.FC<{nombre: string; lineas: string[]; y: number; en: number; hasta?: number}> = ({nombre, lineas, y, en, hasta = 99}) => {
  const t = useT();
  if (t < en) return lienzo(
    <g>
      <rect x={60} y={y} width={890} height={340} rx={28} fill="none" stroke={C.piedra} strokeWidth={7} strokeDasharray="24 18" strokeDashoffset={t * 40} />
      <T x={505} y={y + 195} c={C.piedra}>{nombre}</T>
    </g>,
  );
  const k = eo(t, en, en + 0.4);
  const activo = t < hasta;
  return lienzo(
    <g opacity={k} transform={`translate(${-90 * (1 - k)} ${3 * Math.sin(t * 3 + y)})`}>
      <rect x={60} y={y} width={890} height={340} rx={28} fill="#FFFFFF" stroke={activo ? C.mostaza : C.piedra} strokeWidth={12} />
      <Micro x={175} y={y + 180} t={t} activo={activo} />
      <T x={285} y={y + 90} s={64} a="start">{nombre}</T>
      {lineas.map((l, i) => <T key={l} x={285} y={y + 180 + i * 80} s={64} a="start" f={F.texto}>{l}</T>)}
    </g>,
  );
};

/** Feijóo arriba; dos flechas que iban juntas se separan a SÍ (PP) y NO (VOX). */
export const Flechas135: React.FC<{separa: number}> = ({separa}) => {
  const t = useT();
  const k = eo(t, separa, separa + 0.7);
  const flecha = (lado: -1 | 1, col: string) => {
    const x0 = 510 + lado * 34, x1 = 510 + lado * (34 + 236 * k);
    const sube = eo(t, 0, 0.6);
    const y0 = 960, y1 = 960 - 370 * sube + 370 * 0.0;
    return (
      <g>
        <path d={`M${x0} ${y0} C ${x0} ${y0 - 200} ${x1} ${y1 + 200} ${x1} ${y1}`} fill="none" stroke={col} strokeWidth={30} strokeLinecap="round" strokeDasharray="60 14" strokeDashoffset={t * 120} />
        <path d={`M${x1 - 46} ${y1 + 30} L${x1} ${y1 - 30} L${x1 + 46} ${y1 + 30} Z`} fill={col} />
      </g>
    );
  };
  return lienzo(
    <g>
      <g transform={`translate(510 490) scale(${1 + 0.02 * Math.sin(t * 5)})`}>
        <rect x={-190} y={-55} width={380} height={110} rx={20} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
        <T x={0} y={24}>Feijóo</T>
      </g>
      {flecha(-1, C.tinta)}
      {flecha(1, C.teja)}
      {(['PP', 'VOX'] as const).map((n, i) => (
        <g key={n} transform={`translate(${i ? 780 : 240} 1060)`}>
          <rect x={-150} y={-70} width={300} height={140} rx={24} fill={i ? C.teja : C.tinta} opacity={k} />
          <T x={0} y={24} c={C.crema} o={k} w={250}>{n}: {i ? 'NO' : 'SÍ'}</T>
        </g>
      ))}
    </g>,
  );
};

/** Cinco decretos que reciben el NO uno a uno. */
export const Cinco135: React.FC = () => {
  const t = useT();
  return lienzo(
    <g>
      {[0, 1, 2, 3, 4].map((i) => {
        const x = [130, 410, 690, 270, 550][i], y = i < 3 ? 520 : 840;
        const en = 0.25 + i * 0.28;
        return (
          <g key={i} transform={`translate(0 ${5 * Math.sin(t * 3 + i)})`}>
            <rect x={x} y={y} width={200} height={260} rx={16} fill="#FFFFFF" stroke={C.tinta} strokeWidth={7} />
            {[0, 1, 2, 3].map((j) => <rect key={j} x={x + 30} y={y + 40 + j * 36} width={140} height={14} rx={7} fill={C.piedra} />)}
            {t >= en ? (
              <g transform={`translate(${x + 100} ${y + 195}) rotate(-10) scale(${pop(t, en)})`}>
                <rect x={-75} y={-45} width={150} height={90} rx={14} fill={C.teja} />
                <T x={0} y={23} c={C.crema}>NO</T>
              </g>
            ) : null}
          </g>
        );
      })}
    </g>,
  );
};

/** Decreto que se abre y saca la pestaña "Autónomos"; micrófono "Figaredo (Vox)". */
export const Documento135: React.FC<{abre: number; micro: number}> = ({abre, micro}) => {
  const t = useT();
  const k = eo(t, abre, abre + 0.8);
  const m = eo(t, micro, micro + 0.4);
  return lienzo(
    <g>
      <g transform={`translate(0 ${5 * Math.sin(t * 2.5)})`}>
        <g transform={`translate(${250 * k} 0)`}>
          <rect x={300} y={590} width={360} height={130} rx={18} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} opacity={k} />
          <T x={485} y={672} s={46} o={k} w={300}>Autónomos</T>
        </g>
        <rect x={130} y={510} width={430} height={420} rx={22} fill="#FFFFFF" stroke={C.tinta} strokeWidth={9} />
        <T x={345} y={600} s={52}>DECRETO</T>
        {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={180} y={650 + j * 52} width={330 - (j % 2) * 80} height={18} rx={9} fill={C.piedra} />)}
      </g>
      <g opacity={m} transform={`translate(0 ${(1 - m) * 60})`}>
        <rect x={130} y={970} width={760} height={170} rx={28} fill="#FFFFFF" stroke={C.tinta} strokeWidth={7} />
        <g transform="translate(240 1058) scale(0.7)"><Micro x={0} y={0} t={t} activo /></g>
        <T x={350} y={1078} a="start" w={490}>Figaredo (Vox)</T>
      </g>
    </g>,
  );
};

/** Dos botones A/B con "+3,5 %" arriba. */
export const Botones135: React.FC<{b: number}> = ({b}) => {
  const t = useT();
  const sel = t < b ? 0 : Math.floor((t - b) / 0.7 + 1) % 2;
  return lienzo(
    <g>
      <Badge x={730} y={360} k={pop(t, 0) * (1 + 0.04 * Math.sin(t * 5))} />
      {[['A: CADA MEDIDA', 'APARTE'], ['B: TODO JUNTO']].map((ls, i) => (
        <g key={i} transform={`translate(510 ${i ? 1075 : 865}) scale(${sel === i ? 1.04 : 0.96})`} opacity={i && t < b ? 0 : 1}>
          <rect x={-390} y={-95} width={780} height={190} rx={50} fill={sel === i ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={8} />
          {ls.map((l, j) => <T key={l} x={0} y={ls.length > 1 ? -8 + j * 74 : 24} s={68}>{l}</T>)}
        </g>
      ))}
    </g>,
  );
};

export const REGISTRO_135 = {foto135: Foto135, pie135: Pie135, gancho135: Gancho135, recibo135: Recibo135, barras135: Barras135, calendario135: Calendario135, votos135: Votos135, postura135: Postura135, flechas135: Flechas135, cinco135: Cinco135, documento135: Documento135, botones135: Botones135};
