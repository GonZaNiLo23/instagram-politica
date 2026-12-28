import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';

/** Pieza 132 (cuentas de 2023). Tiempos de ESCENA (s). Contenido hasta y≈1150. */
const useT = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const lienzo = (children: React.ReactNode) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const T: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, s = 64, c = C.tinta, a = 'middle', children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={F.titular} fontSize={s} fill={c}>{children}</text>
);

/** Carpeta centrada en (0,0), 600x400 a escala 1. */
const Carpeta: React.FC<{rotulo?: string; s?: number; yTxt?: number}> = ({rotulo, s = 150, yTxt = 55}) => (
  <g>
    <path d="M-300 -200 H-80 L-40 -150 H300 V200 H-300 Z" fill="#D99A1E" stroke={C.tinta} strokeWidth={12} strokeLinejoin="round" />
    <rect x={-300} y={-120} width={600} height={320} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={12} />
    {rotulo ? <T x={0} y={yTxt} s={s}>{rotulo}</T> : null}
  </g>
);

/** Foto F1 o F2 a pantalla completa con zoom continuo y velo. */
export const Foto132: React.FC<{src?: string; z0?: number; z1?: number; dur?: number; velo?: number; oscuro?: number}> = ({src = 'F1.jpg', z0 = 1, z1 = 1.12, dur = 5, velo = 520, oscuro = 0}) => {
  const t = useT();
  const z = interpolate(t, [0, dur], [z0, z1], {extrapolateRight: 'clamp'});
  return (
    <>
      <Img src={staticFile(`imagenes/${src}`)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: '50% 22%'}} />
      <div style={{position: 'absolute', inset: 0, background: `rgba(20,33,61,${oscuro})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: velo, bottom: 0, background: 'linear-gradient(rgba(20,33,61,0), rgba(20,33,61,0.72) 24%, rgba(20,33,61,0.94))'}} />
    </>
  );
};

/** La carpeta cae con golpe y se queda balanceándose. */
export const Cae132: React.FC<{en?: number; y?: number; k?: number}> = ({en = 0.6, y = 660, k = 0.72}) => {
  const t = useT();
  if (t < en) return null;
  const c = eo(t, en, en + 0.35);
  const golpe = t > en + 0.35 ? Math.exp(-(t - en - 0.35) * 6) * Math.sin((t - en - 0.35) * 26) : 0;
  const giro = -6 + 2.5 * Math.sin(t * 2.2) + 6 * golpe;
  return lienzo(
    <g transform={`translate(510 ${y - (1 - c) * 560 + 8 * Math.sin(t * 2.6)}) rotate(${giro}) scale(${k * (1 + 0.35 * (1 - c))})`} opacity={eo(t, en, en + 0.12)}>
      <Carpeta rotulo="2023" />
    </g>,
  );
};

/** Carpeta 2023 que recibe cuatro sellos; contador de prórrogas. */
export const Sellos132: React.FC<{ens: number[]}> = ({ens}) => {
  const t = useT();
  const n = ens.filter((e) => t >= e).length;
  const golpe = ens.reduce((a, e) => (t >= e ? a + Math.exp(-(t - e) * 7) * Math.sin((t - e) * 30) : a), 0);
  const ent = eo(t, 0, 0.5);
  return lienzo(
    <g>
      <g transform={`translate(510 ${870 + 7 * Math.sin(t * 2.4) + 14 * golpe}) rotate(${1.6 * Math.sin(t * 1.7)}) scale(${(0.85 + 0.15 * ent) * 0.95})`}>
        <Carpeta rotulo="2023" s={116} yTxt={-18} />
        {ens.map((e, i) => {
          if (t < e) return null;
          const c = eo(t, e, e + 0.25);
          return (
            <g key={i} transform={`translate(${-192 + i * 128} 108) rotate(${[-9, 6, -5, 8][i]}) scale(${1.5 - 0.5 * c})`} opacity={c}>
              <rect x={-60} y={-42} width={120} height={84} rx={12} fill={C.crema} stroke={C.turquesa} strokeWidth={8} />
              <T x={0} y={16} s={44} c={C.turquesa}>{2024 + i}</T>
            </g>
          );
        })}
      </g>
      {n > 0 ? (
        <g transform={`translate(510 ${1120}) scale(${1 + 0.12 * Math.abs(golpe)})`}>
          <rect x={-250} y={-48} width={500} height={96} rx={48} fill={C.tinta} />
          <T x={0} y={22} s={60} c={C.crema}>PRÓRROGA {n}</T>
        </g>
      ) : null}
    </g>,
  );
};

/** Línea de meses con bandera en el 1-OCT; en `vacio` aparece el proyecto que no llegó. */
export const Plazo132: React.FC<{bandera: number; vacio: number}> = ({bandera, vacio}) => {
  const t = useT();
  const x0 = 72, w = 73, y = 800;
  const corre = 9 * eo(t, 0, bandera);
  const tres = 3 * eo(t, bandera + 0.4, bandera + 3.4);
  const lleno = corre + tres;
  const xf = x0 + 9 * w;
  const cae = eo(t, bandera, bandera + 0.3);
  return lienzo(
    <g>
      {['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((m, i) => (
        <g key={i}>
          <rect x={x0 + i * w + 3} y={y} width={w - 6} height={110} rx={10} fill={i < Math.floor(lleno) ? (i >= 9 ? C.turquesa : C.tinta) : C.crema} stroke={C.tinta} strokeWidth={6} />
          <T x={x0 + i * w + w / 2} y={y + 74} s={48} c={i < Math.floor(lleno) ? C.crema : C.tinta}>{m}</T>
        </g>
      ))}
      <path d={`M${x0 + Math.min(lleno, 11.6) * w} ${y + 132 + 6 * Math.sin(t * 6)} l-20 34 h40 Z`} fill={C.tinta} />
      {t >= bandera ? (
        <g transform={`translate(${xf} ${y - (1 - cae) * 260})`} opacity={cae}>
          <line x1={0} y1={0} x2={0} y2={-190} stroke={C.tinta} strokeWidth={12} strokeLinecap="round" />
          <path d={`M0 -190 Q-80 ${-178 + 10 * Math.sin(t * 5)} -170 -188 V-92 Q-80 ${-82 + 10 * Math.sin(t * 5)} 0 -94 Z`} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
          <T x={-85} y={-122} s={48}>1-OCT</T>
        </g>
      ) : null}
      {t >= bandera + 0.4 && t < vacio ? <T x={920} y={y + 232} s={48} a="end">31-DIC</T> : null}
      {t >= vacio ? (
        <g transform={`translate(510 ${1070 + 8 * Math.sin(t * 4)}) scale(${eo(t, vacio, vacio + 0.35)})`}>
          <rect x={-105} y={-95} width={210} height={190} rx={18} fill="none" stroke={C.tinta} strokeWidth={9} strokeDasharray="26 16" />
          <path d="M-52 -48 L52 56 M52 -48 L-52 56" stroke={C.teja} strokeWidth={24} strokeLinecap="round" />
        </g>
      ) : null}
    </g>,
  );
};

/** Dos tarjetas de postura, mismo tamaño y mismo icono. */
export const Posturas132: React.FC<{en2: number}> = ({en2}) => {
  const t = useT();
  const tarjeta = (y: number, en: number, lineas: string[], act: boolean) => {
    const k = eo(t, en, en + 0.4);
    if (t < en) return null;
    return (
      <g opacity={k} transform={`translate(${-(1 - k) * 120} ${act ? 6 * Math.sin(t * 3) : 0})`}>
        <rect x={70} y={y} width={880} height={370} rx={32} fill={C.crema} stroke={act ? C.mostaza : C.tinta} strokeWidth={14} />
        <g transform={`translate(155 ${y + 90 + (act ? 5 * Math.sin(t * 7) : 0)})`}>
          <path d="M-52 -40 H52 V26 H-6 L-37 54 L-31 26 H-52 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={9} strokeLinejoin="round" />
        </g>
        {lineas.map((l, i) => <T key={i} x={510} y={y + 115 + i * 105} s={64}>{l}</T>)}
      </g>
    );
  };
  return lienzo(
    <g>
      {tarjeta(345, 0, ['GOBIERNO:', 'SIN APOYOS,', 'PERDER EL TIEMPO'], t < en2)}
      {tarjeta(755, en2, ['PP:', 'ANOMALÍA', 'DEMOCRÁTICA'], t >= en2)}
    </g>,
  );
};

/** Del 31-DIC al 1-ENE: la carpeta cruza sola y el interruptor sigue encendido. */
export const Cruce132: React.FC<{salto: number}> = ({salto}) => {
  const t = useT();
  const k = eo(t, salto, salto + 1);
  const x = 270 + 480 * k;
  const hoja = (cx: number, txt: string, act: boolean) => (
    <g transform={`translate(${cx} 640) scale(${act ? 1 + 0.03 * Math.sin(t * 5) : 1})`}>
      <rect x={-190} y={-110} width={380} height={220} rx={24} fill={C.crema} stroke={C.tinta} strokeWidth={9} />
      <rect x={-190} y={-110} width={380} height={52} rx={20} fill={act ? C.mostaza : C.piedra} stroke={C.tinta} strokeWidth={9} />
      <T x={0} y={58} s={80}>{txt}</T>
    </g>
  );
  return lienzo(
    <g>
      {hoja(285, '31-DIC', k < 0.5)}
      {hoja(735, '1-ENE', k >= 0.5)}
      <line x1={510} y1={520} x2={510} y2={990} stroke={C.tinta} strokeWidth={8} strokeDasharray="22 16" />
      <g transform={`translate(${x} ${885 + 9 * Math.sin(t * 6)}) rotate(${4 * Math.sin(t * 4)}) scale(0.48)`}><Carpeta rotulo="2023" /></g>
      <g transform="translate(510 1085)">
        <rect x={-230} y={-55} width={460} height={110} rx={55} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
        <circle cx={175} cy={0} r={38 + 3 * Math.sin(t * 5)} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <T x={-42} y={17} s={46}>ENCENDIDO</T>
      </g>
    </g>,
  );
};

/** Carpeta abierta: la ficha del Plan sale volando y otras cambian de casilla. */
export const Ajustes132: React.FC<{sale: number; cambia: number}> = ({sale, cambia}) => {
  const t = useT();
  const abre = eo(t, 0.2, 0.9);
  const v = eo(t, sale, sale + 1.3);
  const m = eo(t, cambia, cambia + 0.7);
  const casillas = [200, 510, 820];
  const orden = [0, 1, 2].map((i) => casillas[i] + (casillas[(i + 1) % 3] - casillas[i]) * m);
  return lienzo(
    <g>
      <g transform={`translate(510 ${940 + 5 * Math.sin(t * 2)})`}>
        <path d="M-440 -190 H-190 L-140 -140 H440 V200 H-440 Z" fill="#D99A1E" stroke={C.tinta} strokeWidth={12} strokeLinejoin="round" />
      </g>
      {orden.map((x, i) => (
        <g key={i} transform={`translate(${x} ${895 - 40 * abre - (i === 1 ? 1 : -1) * 55 * Math.sin(Math.PI * m) + 8 * Math.sin(t * 3 + i * 2)})`}>
          <rect x={-125} y={-80} width={250} height={170} rx={16} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
          {[0, 1, 2].map((j) => <line key={j} x1={-85} y1={-35 + j * 40} x2={j === i ? 85 : 45} y2={-35 + j * 40} stroke={[C.turquesa, C.piedra, C.tinta][i]} strokeWidth={14} strokeLinecap="round" />)}
        </g>
      ))}
      <path d={`M${70} ${1140} L${70 - 20 * abre} ${1000 + 20 * abre} H${950 + 0} L950 1140 Z`} fill={C.mostaza} stroke={C.tinta} strokeWidth={12} strokeLinejoin="round" />
      <T x={510} y={1100} s={64}>2023</T>
      <g transform={`translate(${510 + 90 * v} ${760 - 110 * v + 7 * Math.sin(t * 4)}) rotate(${9 * v + 2 * Math.sin(t * 3)})`}>
        <rect x={-285} y={-85} width={570} height={170} rx={20} fill={v > 0.05 ? C.turquesa : C.crema} stroke={C.tinta} strokeWidth={9} />
        <T x={0} y={-10} s={52}>PLAN DE</T>
        <T x={0} y={55} s={52}>RECUPERACIÓN</T>
      </g>
    </g>,
  );
};

/** La carpeta avanza por un calendario sin final. */
export const SinFin132: React.FC = () => {
  const t = useT();
  const desp = 62 * t;
  return lienzo(
    <g>
      <clipPath id="c132"><rect x={65} y={600} width={885} height={560} /></clipPath>
      <g clipPath="url(#c132)">
      {Array.from({length: 7}, (_, i) => {
        const x = 510 + i * 330 - desp;
        const a = 2027 + i;
        if (x < -200 || x > 1250) return null;
        return (
          <g key={i} transform={`translate(${x} 975)`}>
            <rect x={-145} y={-120} width={290} height={260} rx={22} fill={C.crema} stroke={C.tinta} strokeWidth={8} strokeDasharray={i ? '24 14' : undefined} />
            <T x={0} y={-40} s={64}>{a}</T>
            {i ? <T x={0} y={95} s={110} c={C.piedra}>?</T> : null}
          </g>
        );
      })}
      </g>
      <g transform={`translate(${300 + 14 * Math.sin(t * 1.3)} ${740 + 14 * Math.sin(t * 5)}) rotate(${4 * Math.sin(t * 3)}) scale(0.46)`}><Carpeta rotulo="2023" /></g>
      <path d={`M${480 + 18 * Math.sin(t * 5)} 740 h110 m-40 -35 l40 35 l-40 35`} fill="none" stroke={C.tinta} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    </g>,
  );
};

/** Proyecto 2027 con sello NO PUEDE; pasa a la silla del próximo Gobierno. */
export const Relevo132: React.FC<{sello: number; pasa: number}> = ({sello, pasa}) => {
  const t = useT();
  const m = eo(t, pasa, pasa + 0.8);
  const s = eo(t, sello, sello + 0.25);
  const x = 510 + (340 - 510) * m;
  return lienzo(
    <g>
      {t >= pasa - 0.2 ? (
        <g transform="translate(340 840)" opacity={eo(t, pasa - 0.2, pasa + 0.2)}>
          <path d="M-90 -190 Q0 -225 90 -190 V20 H-90 Z M-130 20 H130 V75 H-130 Z M-105 75 V250 M105 75 V250" fill={C.piedra} stroke={C.tinta} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
          <T x={0} y={325} s={44}>PRÓXIMO GOBIERNO</T>
        </g>
      ) : null}
      <g transform={`translate(${x} ${800 - 60 * m + 8 * Math.sin(t * 3) * (1 - m)}) rotate(${3 * Math.sin(t * 2.2)}) scale(${1.05 - 0.45 * m})`}>
        <Carpeta />
        <T x={0} y={-10} s={84}>PROYECTO</T>
        <T x={0} y={110} s={104}>2027</T>
        {t >= sello && t < pasa ? (
          <g transform={`translate(20 240) rotate(-12) scale(${1.15 - 0.15 * s})`} opacity={s}>
            <rect x={-250} y={-70} width={500} height={140} rx={18} fill={C.crema} stroke={C.teja} strokeWidth={14} />
            <T x={0} y={30} s={84} c={C.teja}>NO PUEDE</T>
          </g>
        ) : null}
      </g>
    </g>,
  );
};

/** Botones A/B que laten alternando. */
export const Botones132: React.FC<{y?: number}> = ({y = 1040}) => {
  const t = useT();
  const sel = Math.floor(t / 0.9) % 2;
  return lienzo(
    <g>
      {['Consecuencias', 'Prorrogar'].map((txt, i) => (
        <g key={i} transform={`translate(${285 + i * 450} ${y + 55}) scale(${(sel === i ? 1.04 : 1) * eo(t, 0.2 + i * 0.2, 0.6 + i * 0.2)})`}>
          <rect x={-210} y={-58} width={420} height={116} rx={58} fill={sel === i ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={8} />
          <T x={0} y={17} s={44}>{txt}</T>
        </g>
      ))}
    </g>,
  );
};

export const REGISTRO_132 = {foto132: Foto132, cae132: Cae132, sellos132: Sellos132, plazo132: Plazo132, posturas132: Posturas132, cruce132: Cruce132, ajustes132: Ajustes132, sinfin132: SinFin132, relevo132: Relevo132, botones132: Botones132};
