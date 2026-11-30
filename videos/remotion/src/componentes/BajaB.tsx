import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 088 (baja médica: base de octubre). SVG a lienzo completo; tiempos en segundos de la ESCENA.
 * REGISTRO_088: calBaja (3 hojas OCT/NOV/DIC con flecha curva, marca 15, gris NOV), nominaBaja (nómina ÷ días cotizados),
 * lineaBaja (octubre / noviembre / baja + sello art. 171 + 30 casillas), tarjetaBaja (menopausia | violencia).
 */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps, fr, fps};
};
const ease = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const T = (p: {x: number; y: number; s: number; w?: number; a?: string; f?: string; o?: number; fill?: string; children: React.ReactNode}) => (
  <text x={p.x} y={p.y} textAnchor={(p.a as any) ?? 'middle'} fontFamily={p.f ?? F.titular} fontWeight={p.w ?? 800} fontSize={p.s} fill={p.fill ?? C.tinta} opacity={p.o ?? 1}>{p.children}</text>
);

const MESES = [
  {n: 'OCT', x: 60, dias: 31},
  {n: 'NOV', x: 345, dias: 30},
  {n: 'DIC', x: 630, dias: 31},
];

/** Tres hojas de calendario con golpe desde el fotograma 0; flecha curva DIC→OCT; marca 15 en DIC; NOV en gris. */
export const CalBaja: React.FC<{y?: number; hasta?: number; flecha?: number; marca?: number; gris?: number; oct?: number; golpe?: boolean}> = ({
  y = 620, hasta, flecha, marca, gris, oct, golpe = true,
}) => {
  const {t, fr, fps} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const kFlecha = flecha === undefined ? 0 : ease(t, flecha, flecha + 0.5);
  const kMarca = marca === undefined ? 0 : spring({frame: fr - marca * fps, fps, config: {damping: 9, stiffness: 160}});
  const kGris = gris === undefined ? 0 : ease(t, gris, gris + 0.4);
  const kOct = oct === undefined ? 0 : ease(t, oct, oct + 0.4);
  const W = 270, H = 300;
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      {MESES.map((m, i) => {
        const k = golpe ? spring({frame: fr - i * 4, fps, config: {damping: 10, stiffness: 150}, from: 0.2, to: 1}) : 1;
        const esOct = i === 0, esNov = i === 1, esDic = i === 2;
        const fill = esNov && kGris > 0 ? C.piedra : esOct && kOct > 0 ? C.mostaza : C.crema;
        const op = esNov ? 1 - 0.45 * kGris : 1;
        return (
          <g key={m.n} transform={`translate(${m.x + W / 2} ${y + H / 2}) scale(${k}) translate(${-W / 2} ${-H / 2})`} opacity={op}>
            <rect width={W} height={H} rx={20} fill={fill} stroke={C.tinta} strokeWidth={6} />
            <rect width={W} height={84} rx={20} fill={C.tinta} />
            <rect y={50} width={W} height={34} fill={C.tinta} />
            <T x={W / 2} y={158 + (esOct ? 8 : 0)} s={esOct ? 104 : 90} fill={C.tinta}>{m.n}</T>
            {Array.from({length: 14}).map((_, j) => (
              <circle key={j} cx={36 + (j % 7) * 33} cy={214 + Math.floor(j / 7) * 34} r={9} fill={C.tinta} opacity={0.35} />
            ))}
            {esDic && kMarca > 0 ? (
              <g transform={`translate(${W / 2} ${H - 8}) scale(${kMarca})`}>
                <circle r={46} fill={C.teja} stroke={C.tinta} strokeWidth={6} />
                <T x={0} y={18} s={52} fill={C.crema}>15</T>
              </g>
            ) : null}
          </g>
        );
      })}
      {kFlecha > 0 ? (
        <g opacity={kFlecha}>
          <path d={`M${630 + W / 2} ${y - 20} C ${630 + W / 2} ${y - 150}, ${60 + W / 2} ${y - 150}, ${60 + W / 2 + 6} ${y - 34}`} fill="none" stroke={C.teja} strokeWidth={14} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - kFlecha)} />
          <path d={`M${60 + W / 2 - 34} ${y - 70} L${60 + W / 2 + 6} ${y - 24} L${60 + W / 2 + 40} ${y - 74}`} fill="none" stroke={C.teja} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={kFlecha > 0.9 ? 1 : 0} />
        </g>
      ) : null}
    </g>,
    s,
  );
};

/** Nómina con "÷ días cotizados". */
export const NominaBaja: React.FC<{y?: number; en?: number; enTxt?: number; hasta?: number}> = ({y = 900, en = 0.3, enTxt, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const k = ease(t, en, en + 0.5);
  const k2 = ease(t, enTxt ?? en + 0.6, (enTxt ?? en + 0.6) + 0.5);
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      <g opacity={k} transform={`translate(${60 - (1 - k) * 80} ${y})`}>
        <rect width={250} height={330} rx={16} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        {[60, 110, 160, 210].map((yy, i) => (
          <rect key={i} x={30} y={yy} width={i === 0 ? 120 : 190} height={20} rx={8} fill={C.tinta} opacity={i === 0 ? 1 : 0.35} />
        ))}
        <rect x={30} y={262} width={190} height={34} rx={8} fill={C.mostaza} stroke={C.tinta} strokeWidth={4} />
      </g>
      <g opacity={k2} transform={`translate(${(1 - k2) * 40} 0)`}>
        <g stroke={C.tinta} strokeWidth={12} strokeLinecap="round"><path d={`M318 ${y + 168} H368`} /></g><circle cx={343} cy={y + 138} r={8} fill={C.tinta} /><circle cx={343} cy={y + 198} r={8} fill={C.tinta} /><T x={395} y={y + 190} s={64} a="start">días cotizados</T>
      </g>
    </g>,
    s,
  );
};

/** Línea [octubre] [noviembre = mes previo] [baja]; sello art. 171 LGSS; 30 casillas que se rellenan. */
export const LineaBaja: React.FC<{y?: number; hasta?: number; casillas?: number; sello?: number}> = ({y = 640, hasta, casillas, sello = 0.8}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4) * 6;
  const caja = (x: number, w: number, fill: string, txt: string[], en: number, fg = C.tinta) => {
    const k = ease(t, en, en + 0.4);
    return (
      <g opacity={k} transform={`translate(${x} ${y + (1 - k) * 30})`}>
        <rect width={w} height={150} rx={18} fill={fill} stroke={C.tinta} strokeWidth={6} />
        {txt.map((l, i) => <T key={i} x={w / 2} y={(txt.length === 1 ? 92 : 68) + i * 48} s={40} fill={fg}>{l}</T>)}
      </g>
    );
  };
  const llenas = casillas === undefined ? 0 : Math.min(30, Math.max(0, (t - casillas) / 0.07));
  const ks = ease(t, sello, sello + 0.4);
  return lienzo(
    <g transform={`translate(0 ${bal})`}>
      {caja(60, 260, C.mostaza, ['octubre'], 0.1)}
      {caja(335, 360, C.piedra, ['noviembre', '= mes previo'], 0.4)}
      {caja(710, 200, C.teja, ['baja'], 0.7, C.crema)}
      <g opacity={ks} transform={`translate(${60} ${y + 180}) rotate(-3)`}>
        <rect width={330} height={64} rx={12} fill={C.crema} stroke={C.tinta} strokeWidth={5} />
        <T x={165} y={44} s={38}>art. 171 LGSS</T>
      </g>
      {Array.from({length: 30}).map((_, i) => {
        const on = ease(llenas, i, i + 1);
        const cx = 60 + (i % 10) * 88;
        const cy = y + 330 + Math.floor(i / 10) * 88;
        return casillas === undefined ? null : (
          <rect key={i} x={cx} y={cy} width={76} height={76} rx={10} fill={on > 0.5 ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={5} />
        );
      })}
    </g>,
    s,
  );
};

const IconoMeno: React.FC = () => (
  <g>
    <rect x={0} y={0} width={190} height={190} rx={20} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
    <rect x={0} y={0} width={190} height={56} rx={20} fill={C.tinta} />
    <rect x={0} y={30} width={190} height={26} fill={C.tinta} />
    <path d="M95 84 V162 M56 123 H134" stroke={C.teja} strokeWidth={26} strokeLinecap="round" />
  </g>
);
const IconoDoc: React.FC = () => (
  <g>
    <rect x={14} y={0} width={150} height={190} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
    {[40, 78, 116].map((yy, i) => <rect key={i} x={36} y={yy} width={i === 2 ? 60 : 106} height={14} rx={6} fill={C.tinta} opacity={0.4} />)}
    <circle cx={140} cy={150} r={38} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
    <path d="M122 150 L136 164 L160 136" fill="none" stroke={C.tinta} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Tarjeta de caso nuevo: icono + "0 meses cotizados exigidos" desde el primer fotograma. */
export const TarjetaBaja: React.FC<{y?: number; en?: number; hasta?: number; caso?: 'meno' | 'viol'}> = ({y = 580, en = 0.1, hasta, caso = 'meno'}) => {
  const {t, fr, fps} = usa();
  const s = useSalida(hasta);
  const bal = Math.sin(t * 2.4 + (caso === 'viol' ? 1.5 : 0)) * 5;
  const k = en < 0 ? 1 : spring({frame: fr - en * fps, fps, config: {damping: 14, stiffness: 120}});
  const dx = (1 - Math.min(1, k)) * -220;
  return lienzo(
    <g transform={`translate(${dx} ${bal})`} opacity={Math.min(1, k * 1.5)}>
      <g transform={`translate(60 ${y})`}>
        <rect width={840} height={290} rx={24} fill={caso === 'meno' ? C.mostaza : C.turquesa} stroke={C.tinta} strokeWidth={6} />
        <g transform="translate(40 50) scale(1)">{caso === 'meno' ? <IconoMeno /> : <IconoDoc />}</g>
        <T x={290} y={96} s={64} a="start" fill={caso === 'meno' ? C.tinta : C.crema}>0 meses</T>
        <T x={290} y={172} s={64} a="start" fill={caso === 'meno' ? C.tinta : C.crema}>cotizados</T>
        <T x={290} y={248} s={64} a="start" fill={caso === 'meno' ? C.tinta : C.crema}>exigidos</T>
      </g>
    </g>,
    s,
  );
};

export const REGISTRO_088: Record<string, React.FC<any>> = {calBaja: CalBaja, nominaBaja: NominaBaja, lineaBaja: LineaBaja, tarjetaBaja: TarjetaBaja};
