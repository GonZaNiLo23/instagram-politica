import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * 099 (valle 24 h, 8-D). Tiempos en segundos desde el inicio de la ESCENA.
 * relojValle: reloj de 24 h (0 arriba, sentido horario) con cuñas por hora; patrón 'verde' (valle todo el día),
 *   'lab' (valle 0-8, punta 10-14 y 18-22, llano el resto), 'gris'. `cambia` pasa a otro patrón con barrido.
 * casillasValle: tres casillas con check que aparecen una a una.
 * facturaValle: factura en dos piezas (peaje con valle / energía con interrogación).
 */
const T = C.tinta;
const VERDE = C.turquesa;
const PUNTA = '#E07A6B';
const LLANO = C.mostaza;
const GRIS = '#D6D2C8';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps};
};
const lienzo = (children: React.ReactNode, s: number) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const colorHora = (h: number, patron: string) => {
  if (patron === 'verde') return VERDE;
  if (patron === 'gris') return GRIS;
  if (h < 8) return VERDE;
  if ((h >= 10 && h < 14) || (h >= 18 && h < 22)) return PUNTA;
  return LLANO;
};
const cuña = (cx: number, cy: number, r0: number, r1: number, h: number) => {
  const a0 = ((h / 24) * 360 - 90) * (Math.PI / 180);
  const a1 = (((h + 1) / 24) * 360 - 90) * (Math.PI / 180);
  const p = (r: number, a: number) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
  return `M ${p(r0, a0)} L ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
};

export const RelojValle: React.FC<{
  x?: number; y?: number; r?: number; en?: number; hasta?: number; patron?: string;
  cambia?: {en: number; patron: string}; barrido?: number; horas?: boolean; leyenda?: number; cruz?: number; pop?: boolean; etiqueta?: string; centro?: string;
}> = ({x = 540, y = 900, r = 200, en = 0, hasta, patron = 'verde', cambia, barrido = 0, horas = false, leyenda = -1, cruz = -1, pop = false, etiqueta, centro}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = pop ? interpolate(t, [Math.max(en, 0), Math.max(en, 0) + 0.45], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))}) : ease(t, en, en + 0.4);
  const op = pop ? 1 : k;
  const r0 = r * 0.58;
  const cu = [];
  for (let h = 0; h < 24; h++) {
    let col = colorHora(h, patron);
    let kk = 1;
    if (barrido > 0) {
      const ini = en + h * 0.05;
      kk = ease(t, ini, ini + 0.25);
      col = kk > 0.5 ? col : GRIS;
    }
    if (cambia) {
      const ini = cambia.en + h * 0.04;
      if (t >= ini) col = colorHora(h, cambia.patron);
    }
    cu.push(<path key={h} d={cuña(x, y, r0, r, h)} fill={col} stroke={T} strokeWidth={3} strokeLinejoin="round" />);
  }
  const marcas = [0, 6, 12, 18];
  const pulso = 1 + 0.015 * Math.sin(t * 3);
  const ecx = cruz >= 0 ? ease(t, cruz, cruz + 0.35) : 0;
  return lienzo(
    <g opacity={op} transform={`translate(${x} ${y}) scale(${k * pulso}) translate(${-x} ${-y})`}>
      {cu}
      <circle cx={x} cy={y} r={r0} fill="none" stroke={T} strokeWidth={5} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={T} strokeWidth={6} />
      {centro ? <text x={x} y={y + r * 0.13} textAnchor="middle" fontFamily={F.titular} fontSize={r * 0.4} fill={T}>{centro}</text> : null}
      {horas ? marcas.map((h) => {
        const a = ((h / 24) * 360 - 90) * (Math.PI / 180);
        const rr = r + 34;
        return <text key={h} x={x + rr * Math.cos(a)} y={y + rr * Math.sin(a) + 13} textAnchor="middle" fontFamily={F.cifra} fontWeight={700} fontSize={36} fill={T}>{h}</text>;
      }) : null}
      {etiqueta ? <text x={x} y={y + r + 90} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={T}>{etiqueta}</text> : null}
      {leyenda >= 0 ? (
        <g opacity={ease(t, leyenda, leyenda + 0.4)}>
          {[['VALLE', VERDE], ['LLANO', LLANO], ['PUNTA', PUNTA]].map(([n, c], i) => (
            <g key={n} transform={`translate(${x - 300 + i * 215} ${y + r + 80})`}>
              <rect x={0} y={0} width={36} height={36} rx={8} fill={c} stroke={T} strokeWidth={4} />
              <text x={48} y={30} fontFamily={F.texto} fontWeight={700} fontSize={36} fill={T}>{n}</text>
            </g>
          ))}
        </g>
      ) : null}
      {cruz >= 0 ? (
        <g opacity={ecx} stroke={C.teja} strokeWidth={26} strokeLinecap="round">
          <line x1={x - r * 0.62} y1={y - r * 0.62} x2={x - r * 0.62 + r * 1.24 * ecx} y2={y - r * 0.62 + r * 1.24 * ecx} />
          <line x1={x + r * 0.62} y1={y - r * 0.62} x2={x + r * 0.62 - r * 1.24 * ecx} y2={y - r * 0.62 + r * 1.24 * ecx} />
        </g>
      ) : null}
    </g>,
    s,
  );
};

export const CasillasValle: React.FC<{y?: number; en?: number; hasta?: number; tiempos?: number[]; pitch?: number}> = ({y = 1000, en = 0, hasta, tiempos = [0.3, 0.9, 1.5], pitch = 84}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const nombres = ['NACIONAL', 'FECHA FIJA', 'NO SUSTITUIBLE'];
  return lienzo(
    <g>
      {nombres.map((n, i) => {
        const e = ease(t, en + tiempos[i], en + tiempos[i] + 0.35);
        const ck = ease(t, en + tiempos[i] + 0.15, en + tiempos[i] + 0.5);
        const yy = y + i * pitch;
        return (
          <g key={n} opacity={e} transform={`translate(${(1 - e) * -40} 0)`}>
            <rect x={150} y={yy} width={62} height={62} rx={12} fill={C.crema} stroke={T} strokeWidth={6} />
            <path d={`M ${161} ${yy + 33} L ${176} ${yy + 49} L ${203} ${yy + 14}`} fill="none" stroke={VERDE} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={80} strokeDashoffset={80 * (1 - ck)} />
            <text x={236} y={yy + 50} fontFamily={F.titular} fontSize={64} fill={T}>{n}</text>
          </g>
        );
      })}
    </g>,
    s,
  );
};

export const FacturaValle: React.FC<{y?: number; en?: number; hasta?: number; valleEn?: number; energiaEn?: number; contratoEn?: number}> = ({y = 620, en = 0, hasta, valleEn = 0.8, energiaEn = 2.1, contratoEn = 3.2}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k1 = ease(t, en, en + 0.4);
  const k2 = ease(t, energiaEn, energiaEn + 0.4);
  const w = 410, h = 470;
  const pill = (x0: number, yy: number, texto: string, col: string, k: number) => (
    <g opacity={k} transform={`translate(0 ${(1 - k) * 20})`}>
      <rect x={x0 + 20} y={yy} width={w - 40} height={84} rx={20} fill={col} stroke={T} strokeWidth={5} />
      <text x={x0 + w / 2} y={yy + 60} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={T}>{texto}</text>
    </g>
  );
  const x1 = 70, x2 = 520;
  return lienzo(
    <g>
      <g opacity={k1} transform={`translate(0 ${(1 - k1) * 30 + Math.sin(t * 2.4) * 4})`}>
        <rect x={x1} y={y} width={w} height={h} rx={26} fill={C.crema} stroke={T} strokeWidth={6} />
        <rect x={x1} y={y} width={w} height={96} rx={26} fill={T} />
        <text x={x1 + w / 2} y={y + 68} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.crema}>PEAJE</text>
        <rect x={x1 + 60} y={y + 140} width={w - 120} height={26} rx={8} fill={GRIS} />
        <rect x={x1 + 60} y={y + 190} width={w - 220} height={26} rx={8} fill={GRIS} />
        {pill(x1, y + 290, 'VALLE', VERDE, ease(t, valleEn, valleEn + 0.35))}
      </g>
      <g opacity={k2} transform={`translate(0 ${(1 - k2) * 30 + Math.sin(t * 2.4 + 1) * 4})`}>
        <rect x={x2} y={y} width={w} height={h} rx={26} fill={C.crema} stroke={T} strokeWidth={6} />
        <rect x={x2} y={y} width={w} height={96} rx={26} fill={T} />
        <text x={x2 + w / 2} y={y + 68} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.crema}>ENERGÍA</text>
        <text x={x2 + w / 2} y={y + 240} textAnchor="middle" fontFamily={F.titular} fontSize={150} fill={C.mostaza} stroke={T} strokeWidth={5}>?</text>
        {pill(x2, y + 290, 'SEGÚN', C.mostaza, ease(t, contratoEn, contratoEn + 0.35))}
        <g opacity={ease(t, contratoEn + 0.15, contratoEn + 0.5)}>
          <text x={x2 + w / 2} y={y + 410} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={T}>CONTRATO</text>
        </g>
      </g>
    </g>,
    s,
  );
};

export const REGISTRO_VALLE: Record<string, React.FC<any>> = {
  relojValle: RelojValle, casillasValle: CasillasValle, facturaValle: FacturaValle,
};
