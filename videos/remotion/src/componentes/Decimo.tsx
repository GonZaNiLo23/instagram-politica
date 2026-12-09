import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';

/**
 * Pieza 105 (décimo compartido por WhatsApp). SVG a lienzo completo; tiempos en segundos desde el inicio de la ESCENA.
 * REGISTRO_105: decimoD (décimo en 4 partes A-D: parte, gris, silueta), mesesD (barra de 3 meses que se llena y se tacha),
 * chatD (burbuja de chat con ticks y/o cifra), copiaD (fotocopia que sale del décimo), carpetaD, avisoD (sello de denuncia + sobre).
 */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {t: fr / fps};
};
const ease = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const lienzo = (children: React.ReactNode, s = 1) => (
  <div style={{opacity: s}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const LET = ['A', 'B', 'C', 'D'];

/** Décimo de 2×2 porciones. `cx`,`y` = centro-x y borde superior; `parte` (s) separa las porciones; `gris` (s) lo apaga; `señala` (s) rotula las siluetas. */
const Decimo: React.FC<{cx: number; y: number; w: number; h: number; sep: number; gris: number; fuera?: number}> = ({cx, y, w, h, sep, gris, fuera = 0}) => {
  const pw = (w - 12) / 2, ph = (h - 12) / 2;
  return (
    <g opacity={1 - 0.0 * fuera}>
      {LET.map((l, i) => {
        const c = i % 2, f = Math.floor(i / 2);
        const x = cx - w / 2 + c * (pw + 12) + (c ? 1 : -1) * sep;
        const yy = y + f * (ph + 12) + (f ? 1 : -1) * sep * 0.6;
        const col = gris > 0 ? C.piedra : C.mostaza;
        return (
          <g key={l}>
            <rect x={x} y={yy} width={pw} height={ph} rx={12} fill={col} stroke={C.tinta} strokeWidth={5} />
            <text x={x + pw / 2} y={yy + ph / 2 + 22} textAnchor="middle" fontFamily={F.titular} fontSize={64} fill={C.tinta}>{l}</text>
          </g>
        );
      })}
    </g>
  );
};

export const DecimoD: React.FC<{y: number; cx?: number; w?: number; h?: number; en?: number; parte?: number; gris?: number; hasta?: number; siluetas?: number}> = (
  {y, cx = 540, w = 560, h = 260, en = -1, parte = -1, gris = -1, hasta, siluetas = -1},
) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.35);
  const p = parte < 0 ? 0 : ease(t, parte, parte + 0.5);
  const g = gris < 0 ? 0 : ease(t, gris, gris + 0.5);
  const bal = Math.sin(t * 2.6) * 6;
  const sil = siluetas < 0 ? 0 : ease(t, siluetas, siluetas + 0.5);
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bal})`}>
      <Decimo cx={cx} y={y} w={w} h={h} sep={22 * p} gris={g} />
      {g > 0.01 ? (
        <g opacity={g}>
          <path d={`M${cx - w / 2 + 10} ${y + 10} L${cx + w / 2 - 10} ${y + h - 10} M${cx + w / 2 - 10} ${y + 10} L${cx - w / 2 + 10} ${y + h - 10}`} stroke={C.teja} strokeWidth={26} strokeLinecap="round" />
        </g>
      ) : null}
      {g > 0.01 ? <rect x={cx - w / 2 - 30} y={y - 30} width={w + 60} height={h + 60} rx={20} fill={C.crema} opacity={0.35 * g} /> : null}
      {sil > 0.01 ? LET.map((l, i) => {
        const x = cx - w / 2 + (i + 0.5) * (w / 4);
        const yy = y + h + 150;
        return (
          <g key={l} opacity={sil} transform={`translate(${x} ${yy - 20 * (1 - sil)})`}>
            <circle cx={0} cy={-52} r={22} fill={C.tinta} />
            <path d="M-38 10 Q-38 -26 0 -26 Q38 -26 38 10 Z" fill={C.tinta} />
            <text x={0} y={60} textAnchor="middle" fontFamily={F.titular} fontSize={44} fill={C.tinta}>{l}</text>
            <path d={`M0 -90 L0 ${-130}`} stroke={C.tinta} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      }) : null}
    </g>,
    s,
  );
};

/** Burbuja de chat con ticks; `cifra` (texto grande dentro, p. ej. '3 MESES') con golpe de entrada. */
export const ChatD: React.FC<{y: number; cx?: number; en?: number; cifra?: string; ticks?: number; si?: number; hasta?: number; ancho?: number}> = (
  {y, cx = 540, en = -1, cifra, ticks = 0.5, si = -1, hasta, ancho = 560},
) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = en < 0 ? 1 : ease(t, en, en + 0.3);
  const pop = 1 + 0.12 * Math.max(0, 1 - Math.abs((t - Math.max(en, 0) - 0.2) * 5));
  const bal = Math.sin(t * 2.2 + 1) * 5;
  const h = 130;
  const x0 = cx - ancho / 2;
  const tk = ease(t, ticks, ticks + 0.3);
  const sis = si < 0 ? [] : [0, 1, 2, 3].map((i) => ease(t, si + i * 0.35, si + i * 0.35 + 0.25));
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bal})`}>
      <g transform={`translate(${cx} ${y + h / 2}) scale(${cifra ? pop : 1}) translate(${-cx} ${-(y + h / 2)})`}>
        <rect x={x0} y={y} width={ancho} height={h} rx={34} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
        <path d={`M${x0 + 60} ${y + h - 4} L${x0 + 30} ${y + h + 36} L${x0 + 110} ${y + h - 4} Z`} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
        {cifra ? (
          <text x={cx} y={y + 88} textAnchor="middle" fontFamily={F.titular} fontSize={76} fill={C.crema}>{cifra}</text>
        ) : (
          sis.map((a, i) => (
            <g key={i} opacity={a} transform={`translate(${x0 + 100 + i * 110} ${y + 80})`}>
              <text x={0} y={0} textAnchor="middle" fontFamily={F.titular} fontSize={48} fill={C.crema}>{LET[i]}</text>
              <path d="M-22 26 L-10 40 L18 12" fill="none" stroke={C.crema} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))
        )}
        <g opacity={tk}>
          <path d={`M${x0 + ancho - 130} ${y + h - 26} l14 14 l30 -32 M${x0 + ancho - 100} ${y + h - 26} l14 14 l30 -32`} fill="none" stroke={C.mostaza} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>,
    s,
  );
};

/** Barra de 3 meses que se llena (`llena` s, dura 1,6 s) y se tacha (`tacha` s); el décimo gris va aparte. */
export const MesesD: React.FC<{y: number; en?: number; llena?: number; tacha?: number; hasta?: number}> = ({y, en = 0, llena = 0.3, tacha = 1.6, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.3);
  const x0 = 110, w = 270, gap = 10, H = 150;
  const ta = ease(t, tacha, tacha + 0.4);
  const bal = Math.sin(t * 2.4) * 4;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bal})`}>
      {[0, 1, 2].map((i) => {
        const f = ease(t, llena + i * 0.5, llena + i * 0.5 + 0.5);
        return (
          <g key={i}>
            <rect x={x0 + i * (w + gap)} y={y} width={w} height={H} rx={12} fill={C.crema} stroke={C.tinta} strokeWidth={5} />
            <rect x={x0 + i * (w + gap)} y={y} width={w * f} height={H} rx={12} fill={ta > 0.5 ? C.piedra : C.mostaza} stroke={C.tinta} strokeWidth={5} />
            <text x={x0 + i * (w + gap) + w / 2} y={y + H + 52} textAnchor="middle" fontFamily={F.texto} fontWeight={800} fontSize={44} fill={C.tinta}>{`MES ${i + 1}`}</text>
          </g>
        );
      })}
      <line x1={x0} y1={y + H / 2} x2={x0 + (w + gap) * 3 - gap - 30} y2={y + H / 2} stroke={C.teja} strokeWidth={26} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - ta)} opacity={ta > 0 ? 1 : 0} />
    </g>,
    s,
  );
};

/** Fotocopia que sale del décimo (4 porciones rotuladas) y, después, icono de carpeta "capturas" (sin texto añadido: solo iconos). */
export const CopiaD: React.FC<{y: number; esc?: number; en?: number; sale?: number; carpeta?: number; hasta?: number}> = ({y, esc = 1, en = 0, sale = 0.4, carpeta = 3, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.3);
  const q = ease(t, sale, sale + 0.7);
  const c = ease(t, carpeta, carpeta + 0.5);
  const bal = Math.sin(t * 2.4) * 5;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bal})`}>
    <g transform={`translate(500 ${y}) scale(${esc}) translate(-500 ${-y})`}>
      <rect x={140} y={y} width={300} height={220} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
      <g transform={`translate(${250 * q} 0)`} opacity={0.4 + 0.6 * q}>
        <rect x={190} y={y + 20} width={300} height={220} rx={14} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        {LET.map((l, i) => (
          <g key={l}>
            <rect x={206 + (i % 2) * 136} y={y + 36 + Math.floor(i / 2) * 94} width={128} height={86} rx={8} fill={C.piedra} stroke={C.tinta} strokeWidth={4} />
            <text x={270 + (i % 2) * 136} y={y + 96 + Math.floor(i / 2) * 94} textAnchor="middle" fontFamily={F.titular} fontSize={48} fill={C.tinta}>{l}</text>
          </g>
        ))}
      </g>
      <g opacity={c} transform={`translate(0 ${(1 - c) * 30})`}>
        <path d={`M600 ${y + 280} h80 l30 34 h170 v190 h-280 Z`} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M640 ${y + 395} l30 30 l60 -64`} fill="none" stroke={C.tinta} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
    </g>,
    s,
  );
};

/** Décimo que se desvanece y dos iconos que lo siguen: sello de denuncia y sobre de aviso. */
export const AvisoD: React.FC<{y: number; esc?: number; en?: number; desvanece?: number; sello?: number; sobre?: number; hasta?: number}> = ({y, esc = 1, en = 0, desvanece = 0.4, sello = 1.2, sobre = 2.4, hasta}) => {
  const {t} = usa();
  const s = useSalida(hasta);
  const k = ease(t, en, en + 0.3);
  const d = ease(t, desvanece, desvanece + 0.8);
  const a = ease(t, sello, sello + 0.4);
  const b = ease(t, sobre, sobre + 0.4);
  const bal = Math.sin(t * 2.4) * 5;
  return lienzo(
    <g opacity={k} transform={`translate(0 ${bal})`}>
    <g transform={`translate(480 ${y}) scale(${esc}) translate(-480 ${-y})`}>
      <g opacity={1 - 0.75 * d}>
        {LET.map((l, i) => (
          <g key={l} opacity={1 - 0.15 * i * d}>
            <rect x={90 + (i % 2) * 154} y={y + Math.floor(i / 2) * 98} width={146} height={92} rx={10} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
            <text x={163 + (i % 2) * 154} y={y + 64 + Math.floor(i / 2) * 98} textAnchor="middle" fontFamily={F.titular} fontSize={52} fill={C.tinta}>{l}</text>
          </g>
        ))}
      </g>
      <g opacity={a} transform={`translate(${440 - 40 * (1 - a)} ${y + 4})`}>
        <circle cx={100} cy={95} r={90} fill={C.crema} stroke={C.teja} strokeWidth={10} />
        <rect x={52} y={60} width={96} height={70} rx={6} fill="none" stroke={C.tinta} strokeWidth={6} />
        <path d="M66 82 h68 M66 100 h68 M66 118 h40" stroke={C.tinta} strokeWidth={5} />
      </g>
      <g opacity={b} transform={`translate(${690 - 40 * (1 - b)} ${y + 30})`}>
        <rect x={0} y={0} width={190} height={130} rx={10} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <path d="M0 0 L95 78 L190 0" fill="none" stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>
    </g>,
    s,
  );
};

export const REGISTRO_105: Record<string, React.FC<any>> = {decimoD: DecimoD, chatD: ChatD, mesesD: MesesD, copiaD: CopiaD, avisoD: AvisoD};
