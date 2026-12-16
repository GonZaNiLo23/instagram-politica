import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/** Pieza 120 (investidura sin plazo). REGISTRO_PLAZO120: hojaP (hoja de calendario que pasa de mes, con "?" o día fijo, y opción de romperse),
 * filasP (línea de tiempo vertical con marcas, marcas dudosas "?" y tramos entre marcas), arenaP (reloj de arena vacío/corriendo/tachado),
 * bandasP (franjas de fechas sobre un eje de 23-DIC a 31-ENE). Tiempos de ESCENA (segundos). Todo dentro de x ≤ 950. */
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

type Paso = {mes: string; en: number};

/** Hoja de calendario centrada en (x, y). `pasos`: meses que se suceden (pasa de hoja). `interr`: "?" que pulsa. `dia`: número fijo. `rota`: segundos en que se rompe. */
export const HojaP: React.FC<{x?: number; y?: number; w?: number; h?: number; pasos: Paso[]; interr?: boolean; dia?: string; rota?: number; en?: number; hasta?: number; tick?: boolean}> = ({x = 540, y = 800, w = 560, h = 420, pasos, interr = false, dia, rota, en = 0, hasta, tick = false}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  let idx = 0;
  pasos.forEach((p, i) => { if (t >= p.en) idx = i; });
  const p0 = pasos[idx];
  const dt = t - p0.en;
  const flip = idx > 0 || p0.en > 0 ? Math.sin(Math.PI * cl(dt / 0.3)) : 0;
  const sy = 1 - 0.85 * flip;
  const ent = eb(t, en, en + 0.5);
  const pulso = 1 + 0.12 * Math.sin(t * 7);
  const bob = Math.sin(t * 3) * 8;
  const r = rota !== undefined ? eo(t, rota, rota + 0.7) : 0;
  const carta = (id: string) => (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
      <path d={`M${-w / 2} ${-h / 2 + 120} V${-h / 2 + 28} Q${-w / 2} ${-h / 2} ${-w / 2 + 28} ${-h / 2} H${w / 2 - 28} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 28} V${-h / 2 + 120} Z`} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
      <text x={0} y={-h / 2 + 90} textAnchor="middle" fontFamily={F.titular} fontSize={84} fill={C.tinta}>{p0.mes}</text>
      {dia ? <text x={0} y={h / 2 - h * 0.12} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={Math.min(210, h * 0.36)} fill={C.tinta}>{dia}</text> : null}
      {interr && !dia ? <text x={0} y={h / 2 - 50} textAnchor="middle" fontFamily={F.titular} fontSize={230 * pulso} fill={C.tinta}>?</text> : null}
      {tick ? <g transform={`translate(${w / 2 - 20} ${h / 2 - 20})`}><circle r={52} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} /><path d="M-24 2 L-8 20 L26 -18" fill="none" stroke={C.crema} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g> : null}
      <title>{id}</title>
    </g>
  );
  if (rota !== undefined && r > 0) {
    return lienzo(
      <g transform={`translate(${x} ${y + bob})`} opacity={cl(ent)}>
        <defs>
          <clipPath id="hojaIzq"><rect x={-w} y={-h} width={w} height={2 * h} /></clipPath>
          <clipPath id="hojaDer"><rect x={0} y={-h} width={w} height={2 * h} /></clipPath>
        </defs>
        <g clipPath="url(#hojaIzq)" transform={`translate(${-40 * r} ${25 * r}) rotate(${-14 * r})`}>{carta('i')}</g>
        <g clipPath="url(#hojaDer)" transform={`translate(${40 * r} ${25 * r}) rotate(${14 * r})`}>{carta('d')}</g>
      </g>,
      s,
    );
  }
  return lienzo(
    <g transform={`translate(${x} ${y + bob}) scale(${ent} ${ent * sy})`} opacity={cl(ent)}>{carta('c')}</g>,
    s,
  );
};

type Fila = {txt: string[]; en: number; duda?: boolean; gris?: boolean; ya?: boolean; con?: {color?: string; grosor?: number; punteada?: boolean; dur?: number; pre?: number}};

/** Línea de tiempo vertical: cada fila es una marca (punto o recuadro "?") con su texto de 64 px; `con` = tramo que une con la fila anterior. */
export const FilasP: React.FC<{y0?: number; paso?: number; filas: Fila[]; hasta?: number; x?: number}> = ({y0 = 660, paso = 130, filas, hasta, x = 110}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const pulso = 1 + 0.1 * Math.sin(t * 6);
  return lienzo(
    <g>
      {filas.map((f, i) => {
        const yy = y0 + i * paso;
        const e = f.ya ? 1 : eb(t, f.en, f.en + 0.45);
        const op = f.gris ? 0.55 : 1;
        const tr: React.ReactNode[] = [];
        if (i > 0 && f.con) {
          const k = f.ya ? 1 : eo(t, f.en - (f.con.pre ?? 0.1), f.en - (f.con.pre ?? 0.1) + (f.con.dur ?? 0.5));
          const col = f.con.color ?? C.turquesa;
          tr.push(<line key="c" x1={x} y1={yy - paso + 42} x2={x} y2={yy - paso + 42 + (paso - 84) * k} stroke={col} strokeWidth={f.con.grosor ?? 12} strokeLinecap="round" strokeDasharray={f.con.punteada ? '4 20' : undefined} strokeDashoffset={f.con.punteada ? -t * 30 : undefined} />);
        }
        return (
          <g key={i}>
            {tr}
            <g opacity={cl(e) * op}>
              {f.duda ? (
                <g transform={`translate(${x} ${yy}) scale(${e})`}>
                  <rect x={-38} y={-38} width={76} height={76} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={6} strokeDasharray="14 10" />
                  <text x={0} y={22} textAnchor="middle" fontFamily={F.titular} fontSize={58 * pulso} fill={C.tinta}>?</text>
                </g>
              ) : (
                <circle cx={x} cy={yy} r={32 * e} fill={f.gris ? C.crema : C.mostaza} stroke={f.gris ? C.piedra : C.tinta} strokeWidth={8} />
              )}
              {f.txt.map((l, j) => (
                <text key={j} x={x + 70} y={yy + 22 + (j - (f.txt.length - 1) / 2) * 68} fontFamily={F.titular} fontSize={64} fill={C.tinta} transform={`translate(${(1 - cl(e)) * -40} 0)`}>{l}</text>
              ))}
            </g>
          </g>
        );
      })}
    </g>,
    s,
  );
};

/** Reloj de arena centrado en (cx, cy). Vacío y parado hasta `corre`; entonces la arena de arriba cae durante `dur`. `tacha`: segundos en que se tacha con aspa. */
export const ArenaP: React.FC<{cx?: number; cy?: number; tam?: number; en?: number; corre?: number; dur?: number; tacha?: number; hasta?: number; gris?: boolean}> = ({cx = 780, cy = 800, tam = 150, en = 0, corre, dur = 2.5, tacha, hasta, gris = false}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const e = eb(t, en, en + 0.5);
  const a = tam / 2;
  const prog = corre !== undefined ? cl((t - corre) / dur) : 0;
  const lleno = corre !== undefined && t >= corre;
  const topH = lleno ? a * 0.9 * (1 - prog) : 0;
  const botH = lleno ? a * 0.9 * prog : 0;
  const bal = corre === undefined ? Math.sin(t * 6) * 18 : prog < 1 ? Math.sin(t * 9) * 7 : 0;
  const k = tacha !== undefined ? eo(t, tacha, tacha + 0.4) : 0;
  const col = gris ? C.piedra : C.tinta;
  return lienzo(
    <g transform={`translate(${cx} ${cy}) scale(${e}) rotate(${bal})`} opacity={cl(e)}>
      <rect x={-a * 0.85} y={-a - 12} width={a * 1.7} height={14} rx={7} fill={col} />
      <rect x={-a * 0.85} y={a - 2} width={a * 1.7} height={14} rx={7} fill={col} />
      {!lleno ? <circle r={a * (1 + 0.6 * ((t * 1.1) % 1))} fill="none" stroke={C.mostaza} strokeWidth={16} opacity={1 - ((t * 1.1) % 1)} /> : null}
      {lleno ? <clipPath id={`arT${cx}${cy}`}><rect x={-a} y={-a + a * 0.9 - topH + 8} width={2 * a} height={topH + 2} /></clipPath> : null}
      <path d={`M${-a * 0.7} ${-a} H${a * 0.7} L${a * 0.1} 0 L${a * 0.7} ${a} H${-a * 0.7} L${-a * 0.1} 0 Z`} fill={C.crema} stroke={col} strokeWidth={8} strokeLinejoin="round" />
      {lleno ? (
        <g>
          <path d={`M${-a * 0.58} ${-a + 8} H${a * 0.58} L0 ${-8} Z`} fill={C.mostaza} clipPath={`url(#arT${cx}${cy})`} />
          <path d={`M${-a * 0.55} ${a - 8} H${a * 0.55} L0 ${a - 8 - botH} Z`} fill={C.mostaza} />
          {prog < 1 ? <line x1={0} y1={-8} x2={0} y2={a - 8 - botH} stroke={C.mostaza} strokeWidth={6} /> : null}
        </g>
      ) : null}
      {tacha !== undefined ? (
        <path d={`M${-a * 0.9} ${-a * 0.9} L${a * 0.9} ${a * 0.9} M${a * 0.9} ${-a * 0.9} L${-a * 0.9} ${a * 0.9}`} fill="none" stroke={C.teja} strokeWidth={18} strokeLinecap="round" strokeDasharray={400} strokeDashoffset={400 * (1 - k)} />
      ) : null}
    </g>,
    s,
  );
};

type Banda = {d0: number; d1: number; etq: string; en: number; lado: 'der' | 'izq'; color?: string};

/** Franjas sobre un eje de 39 días (23-DIC = 0, 31-ENE = 39), x 100–940. */
export const BandasP: React.FC<{y?: number; paso?: number; bandas: Banda[]; hasta?: number}> = ({y = 700, paso = 150, bandas, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const X = (d: number) => 100 + (840 * d) / 39;
  const yEje = y + bandas.length * paso - 30;
  return lienzo(
    <g>
      <line x1={100} y1={yEje} x2={940} y2={yEje} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
      {[0, 14, 23, 28, 39].map((d) => <line key={d} x1={X(d)} y1={yEje - 14} x2={X(d)} y2={yEje + 14} stroke={C.tinta} strokeWidth={6} />)}
      {bandas.map((b, i) => {
        const yy = y + i * paso;
        const k = eo(t, b.en, b.en + 0.7);
        const x0 = X(b.d0);
        const w = (X(b.d1) - x0) * k;
        const lx = b.lado === 'der' ? X(b.d1) + 24 : x0 - 24;
        return (
          <g key={i} opacity={cl(k * 3)}>
            <rect x={x0} y={yy} width={Math.max(w, 1)} height={84} rx={14} fill={b.color ?? C.mostaza} stroke={C.tinta} strokeWidth={6} />
            <line x1={x0} y1={yy + 84} x2={x0} y2={yEje} stroke={C.piedra} strokeWidth={4} strokeDasharray="8 10" />
            <text x={lx} y={yy + 62} textAnchor={b.lado === 'der' ? 'start' : 'end'} fontFamily={F.titular} fontSize={64} fill={C.tinta} opacity={cl((k - 0.4) * 3)}>{b.etq}</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

/** Recuadro punteado "PLENO ?" a todo el ancho: no hay fecha. */
export const SinFechaP: React.FC<{y?: number; txt?: string; en?: number; hasta?: number}> = ({y = 1020, txt = 'PLENO ?', en = 0, hasta, cx = 510, w = 800}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const e = eb(t, en, en + 0.5);
  const pulso = 1 + 0.06 * Math.sin(t * 6);
  return lienzo(
    <g transform={`translate(${cx} ${y}) scale(${e * (1 + (pulso - 1) / 2)})`} opacity={cl(e)}>
      <rect x={-w / 2} y={-52} width={w} height={104} rx={20} fill={C.crema} stroke={C.tinta} strokeWidth={6} strokeDasharray="18 12" />
      <text x={0} y={22} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta}>{txt}</text>
    </g>,
    s,
  );
};

export const REGISTRO_PLAZO120: Record<string, React.FC<any>> = {hojaP: HojaP, filasP: FilasP, arenaP: ArenaP, bandasP: BandasP, sinFechaP: SinFechaP};
