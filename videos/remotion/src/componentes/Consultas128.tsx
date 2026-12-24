import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {puntosHemiciclo} from './Hemiciclo';

/** Pieza 128 (consultas del Rey). REGISTRO_C128. Tiempos de ESCENA (s). */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const eo = (t: number, a: number, d = 0.45) => interpolate(t, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const Lienzo: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const Tx: React.FC<{x: number; y: number; s?: number; c?: string; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, s = 64, c = C.tinta, f = F.titular, a = 'middle', children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={f === F.titular ? 400 : 700} fontSize={s} fill={c}>{children}</text>
);
const GRIS = 'rgba(141,153,174,0.55)';

/** Silla centrada en (x,y): respaldo de y-150k a y, patas hasta y+130k. */
const Silla: React.FC<{x: number; y: number; k?: number; fill?: string; borde?: string}> = ({x, y, k = 1, fill = C.crema, borde = C.tinta}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} stroke={borde} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-70} y={-150} width={140} height={160} rx={30} fill={fill} />
    <rect x={-90} y={0} width={180} height={46} rx={16} fill={fill} />
    <path d="M-70 46 V130 M70 46 V130" fill="none" />
  </g>
);

/** Retrato real desde el fotograma 0 con zoom; columna de 5 sillas vacías y, opcional, dos botones. */
const Retrato128: React.FC<{sillasEn?: number; y?: number; ancho?: number; botonesEn?: number; col0?: number; paso?: number}> = ({sillasEn = 1.2, y = 620, ancho = 760, botonesEn, col0 = 690, paso = 105}) => {
  const t = usa();
  const z = 1 + 0.1 * eo(t, 0, 5) + 0.05 * (1 - eo(t, 0, 0.35));
  return (
    <>
      <Img src={staticFile('imagenes/F1.png')} style={{position: 'absolute', left: 40, top: y, width: ancho, transform: `scale(${z})`, transformOrigin: '56% 25%'}} />
      <div style={{position: 'absolute', left: 0, top: 1180, width: 1080, height: 740, background: `linear-gradient(transparent, ${C.tinta} 30%)`}} />
      <Lienzo>
        {[0, 1, 2, 3, 4].map((i) => {
          const k = eo(t, sillasEn + i * 0.25, 0.3);
          const bob = Math.sin(t * 3 + i) * 5;
          return (
            <g key={i} opacity={k} transform={`translate(${-90 * (1 - k)} ${bob})`}>
              <rect x={820} y={col0 + i * paso - 38} width={120} height={76} rx={18} fill={C.tinta} />
              <Silla x={880} y={col0 + i * paso} k={0.3} fill={C.mostaza} borde={C.crema} />
            </g>
          );
        })}
        {botonesEn === undefined ? null : ['Voy y lo digo', 'Silla vacía'].map((n, i) => {
          const k = eo(t, botonesEn + i * 0.3, 0.35);
          const on = Math.floor(t * 1.8) % 2 === i;
          const x = i === 0 ? 70 : 530;
          return (
            <g key={n} opacity={k} transform={`translate(0 ${40 * (1 - k) + (on ? -8 : 0)})`}>
              <rect x={x} y={1040} width={420} height={104} rx={52} fill={on ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={8} />
              <Tx x={x + 210} y={1110} s={48}>{n}</Tx>
            </g>
          );
        })}
      </Lienzo>
    </>
  );
};

const POS5 = [[205, 700], [502, 700], [798, 700], [350, 968], [655, 968]];
const NOMBRES = ['ERC', 'EH BILDU', 'JUNTS', 'BNG', 'ADELANTE'];

/** Cinco sillas vacías con nombre; se iluminan según la voz. enc[i] = segundo en que se enciende. */
const Sala128: React.FC<{enc: number[]; repasoEn?: number; noEn?: number}> = ({enc, repasoEn = 99, noEn}) => {
  const t = usa();
  const n = noEn === undefined ? 0 : eo(t, noEn, 0.25);
  return (
    <Lienzo>
      {noEn === undefined ? <Tx x={510} y={572} s={36} f={F.texto}>SALA DE CONSULTAS · esquema</Tx> : null}
      <g transform={noEn === undefined ? undefined : 'translate(510 440) scale(0.75) translate(-510 -440)'}>
      {POS5.map(([x, y], i) => {
        const on = t >= enc[i];
        const pop = 1 + 0.16 * Math.sin(Math.PI * cl((t - enc[i]) / 0.5)) + 0.1 * Math.sin(Math.PI * cl((t - repasoEn - i * 0.55) / 0.55));
        const bob = Math.sin(t * 2.6 + i * 1.3) * 7;
        return (
          <g key={i} transform={`translate(${x} ${y + bob}) scale(${pop})`}>
            <Silla x={0} y={0} k={0.65} fill={on ? C.mostaza : C.crema} />
            <rect x={-135} y={93} width={270} height={62} rx={14} fill={on ? C.tinta : GRIS} />
            <Tx x={0} y={139} s={40} c={C.crema}>{NOMBRES[i]}</Tx>
          </g>
        );
      })}
      </g>
      {noEn === undefined ? null : (
        <g opacity={n} transform={`translate(510 1058) rotate(-4) scale(${0.65 * (1.15 - 0.15 * n + 0.02 * Math.sin(t * 6))})`}>
          <rect x={-220} y={-130} width={440} height={260} rx={36} fill={C.mostaza} stroke={C.tinta} strokeWidth={14} />
          <Tx x={0} y={70} s={200}>NO</Tx>
        </g>
      )}
    </Lienzo>
  );
};

const Persona: React.FC<{fill: string}> = ({fill}) => (
  <g stroke={C.tinta} strokeWidth={8}>
    <circle cx={0} cy={-105} r={36} fill={fill} />
    <path d="M-62 10 Q-62 -62 0 -62 Q62 -62 62 10 Z" fill={fill} />
  </g>
);

/** Silla central con corona; las sillas ocupadas desfilan; flecha CONSULTAS → CANDIDATO y ficha ART. 99. */
const Desfile128: React.FC<{flechaEn: number; artEn: number}> = ({flechaEn, artEn}) => {
  const t = usa();
  const f = eo(t, flechaEn, 0.6);
  const a = eo(t, artEn, 0.4);
  return (
    <Lienzo>
      <g transform={`translate(500 ${720 + Math.sin(t * 2.4) * 5})`}>
        <Silla x={0} y={0} k={0.85} fill={C.mostaza} />
        <path d="M-60 -148 l-12 -70 l38 32 l34 -52 l34 52 l38 -32 l-12 70 z" fill={C.turquesa} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const k = eo(t, 0.2 + i * 0.7, 0.6);
        const x = 140 + i * 180;
        const activo = Math.floor(t / 0.7) % 5 === i;
        return (
          <g key={i} opacity={k} transform={`translate(${x - 90 * (1 - k)} ${900 - (activo ? 26 : 0)})`}>
            <Silla x={0} y={0} k={0.48} fill={activo ? C.turquesa : C.crema} />
            <g transform="scale(0.7)"><Persona fill={activo ? C.turquesa : C.crema} /></g>
          </g>
        );
      })}
      <g opacity={f} transform={`translate(0 ${30 * (1 - f)})`}>
        <rect x={60} y={1000} width={390} height={90} rx={22} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <Tx x={255} y={1058} s={40}>CONSULTAS</Tx>
        <path d={`M465 1045 h${60 * eo(t, flechaEn + 0.3, 0.4)} m-18 -20 l22 20 l-22 20`} fill="none" stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
        <rect x={550} y={1000} width={390} height={90} rx={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
        <Tx x={745} y={1058} s={40}>CANDIDATO</Tx>
      </g>
      <g opacity={a} transform={`translate(790 ${665 + Math.sin(t * 3) * 7}) rotate(6) scale(${1.2 - 0.2 * a})`}>
        <rect x={-135} y={-80} width={270} height={160} rx={18} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
        <Tx x={0} y={22} s={60}>ART. 99</Tx>
      </g>
    </Lienzo>
  );
};

/** Las 5 sillas vacías vuelan a un hemiciclo de puntos (sin colores de partido) y quedan 5 zonas encendidas. */
const Vuela128: React.FC<{vueloEn?: number; votoEn: number; noEn: number}> = ({vueloEn = 0.15, votoEn, noEn}) => {
  const t = usa();
  const pts = React.useMemo(() => puntosHemiciclo(350, 10, 400), []);
  const zonas = [0.1, 0.3, 0.5, 0.7, 0.9].map((q) => Math.PI * (1 - q));
  const cx = 510, cy = 1070;
  const zonaDe = (p: {x: number; y: number}) => zonas.findIndex((z) => Math.abs(Math.atan2(-p.y, p.x) - z) < 0.11 && Math.hypot(p.x, p.y) > 290);
  const v = eo(t, vueloEn, 1.1);
  const enc = eo(t, vueloEn + 1.0, 0.3);
  const voto = eo(t, votoEn, 0.4);
  const nx = eo(t, noEn, 0.35);
  return (
    <Lienzo>
      {pts.map((p, i) => {
        const z = zonaDe(p);
        const on = z >= 0 && enc > 0;
        const pulso = on ? 2.5 * Math.sin(t * 5 - z) : 0;
        return <circle key={i} cx={cx + p.x} cy={cy + p.y} r={on ? 12 + pulso : 9} fill={on ? C.mostaza : GRIS} stroke={on ? C.tinta : 'none'} strokeWidth={3} />;
      })}
      {zonas.map((z, i) => {
        const [x0, y0] = POS5[i];
        const x1 = cx + 345 * Math.cos(z), y1 = cy - 345 * Math.sin(z);
        return <g key={i} opacity={1 - eo(t, vueloEn + 1.0, 0.3)}><Silla x={x0 + (x1 - x0) * v} y={y0 + (y1 - y0) * v} k={0.65 - 0.45 * v} fill={C.mostaza} /></g>;
      })}
      <g opacity={voto * (1 - eo(t, noEn - 0.3, 0.25))} transform={`translate(510 ${970 + Math.sin(t * 3) * 8})`}>
        <rect x={-110} y={-20} width={220} height={120} rx={16} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
        <rect x={-50} y={-100 + 55 * eo(t, votoEn + 0.2, 0.8)} width={100} height={90} rx={8} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <rect x={-70} y={-8} width={140} height={14} rx={7} fill={C.tinta} />
      </g>
      <g opacity={nx} transform={`translate(510 ${985 + Math.sin(t * 3) * 6}) scale(${1.4 - 0.4 * nx})`} stroke={C.tinta} strokeWidth={30} strokeLinecap="round">
        <path d="M-85 -30 H85 M-85 35 H85 M45 -85 L-45 90" fill="none" />
      </g>
      <Tx x={510} y={1125} s={36} f={F.texto}>esquema, no a escala</Tx>
    </Lienzo>
  );
};

/** Barra hasta la línea de mayoría absoluta; reloj de 48 h; balanza SÍ > NO. */
const Votacion128: React.FC<{mayEn: number; dosEn: number; masEn: number}> = ({mayEn, dosEn, masEn}) => {
  const t = usa();
  const barra = eo(t, mayEn, 1.4);
  const fase2 = eo(t, dosEn, 0.4);
  const bal = eo(t, masEn, 0.8);
  const bob = Math.sin(t * 3) * 6;
  const ang = 360 * interpolate(t, [dosEn, masEn + 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rad = ((ang - 90) * Math.PI) / 180;
  const giro = -11 * bal;
  const dy = Math.sin((giro * Math.PI) / 180) * 280;
  return (
    <Lienzo>
      <g opacity={1 - fase2}>
        <g transform={`translate(0 ${bob})`}>
          <path d="M350 620 L510 525 L670 620 Z" fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={380 + i * 75} y={635} width={36} height={90} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />)}
        </g>
        <rect x={390} y={770} width={240} height={360} rx={18} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
        <rect x={400} y={1120 - 260 * barra - 4 * Math.sin(t * 5)} width={220} height={260 * barra + 4 * Math.sin(t * 5)} rx={10} fill={C.turquesa} />
        <line x1={250} y1={865} x2={770} y2={865} stroke={C.tinta} strokeWidth={10} strokeDasharray="26 18" strokeDashoffset={-t * 40} />
      </g>
      <g opacity={fase2}>
        <g transform={`translate(510 ${670 + bob})`}>
          <circle cx={0} cy={0} r={120} fill={C.crema} stroke={C.tinta} strokeWidth={12} />
          <path d={`M0 0 L0 -106 A106 106 0 ${ang > 180 ? 1 : 0} 1 ${106 * Math.cos(rad)} ${106 * Math.sin(rad)} Z`} fill={C.mostaza} />
          <Tx x={0} y={24} s={64}>48 h</Tx>
        </g>
        <path d="M510 920 V1110 M420 1115 H600" stroke={C.tinta} strokeWidth={18} strokeLinecap="round" fill="none" />
        <line x1={230} y1={920 - dy} x2={790} y2={920 + dy} stroke={C.tinta} strokeWidth={14} strokeLinecap="round" />
        {[{x: 230, y: 920 - dy, n: 'SÍ', k: 150, fill: C.turquesa}, {x: 790, y: 920 + dy, n: 'NO', k: 130, fill: C.crema}].map((p) => (
          <g key={p.n} transform={`translate(${p.x} ${p.y})`}>
            <rect x={-p.k / 2 - 20} y={30} width={p.k + 40} height={104} rx={22} fill={p.fill} stroke={C.tinta} strokeWidth={8} />
            <path d="M0 0 L-60 30 M0 0 L60 30" stroke={C.tinta} strokeWidth={7} />
            <Tx x={0} y={108} s={72}>{p.n}</Tx>
          </g>
        ))}
        <g opacity={bal} transform={`translate(510 ${862 + bob})`}><Tx x={0} y={20} s={80}>&gt;</Tx></g>
      </g>
    </Lienzo>
  );
};

/** 2023: cuatro sillas vacías (2–3 oct), propuesta (3-oct), hemiciclo que se llena y 16-NOV. */
const Linea128: React.FC<{sillasEn: number; propEn: number; siEn: number; novEn: number; ocultarDe: number; ocultarA: number}> = ({sillasEn, propEn, siEn, novEn, ocultarDe, ocultarA}) => {
  const t = usa();
  const pts = React.useMemo(() => puntosHemiciclo(150, 8, 240), []);
  if (t >= ocultarDe && t < ocultarA) return null;
  const p = eo(t, propEn, 0.4);
  const fin = t >= ocultarA;
  const llena = Math.round(eo(t, ocultarA, 0.9) * pts.length);
  const nov = eo(t, novEn, 0.35);
  const bob = Math.sin(t * 3) * 6;
  return (
    <Lienzo>
      <line x1={80} y1={580} x2={940} y2={580} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" />
      <line x1={80} y1={580} x2={80 + 860 * interpolate(t, [sillasEn, ocultarA + 1], [0.05, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} y2={580} stroke={C.turquesa} strokeWidth={14} strokeLinecap="round" />
      <Tx x={80} y={555} s={40} a="start">2–3 OCT</Tx>
      <g opacity={nov}><Tx x={940} y={555} s={40} a="end">16-NOV</Tx><circle cx={930} cy={580} r={24} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} /></g>
      {['ERC', 'JUNTS', 'BILDU', 'BNG'].map((n, i) => {
        const k = eo(t, sillasEn + i * 0.45, 0.35);
        const si = eo(t, siEn + i * 0.12, 0.25);
        return (
          <g key={n} opacity={k} transform={`translate(${165 + i * 218} ${730 + Math.sin(t * 2.8 + i) * 6})`}>
            <Silla x={0} y={0} k={0.55} fill={fin ? C.mostaza : C.crema} />
            <Tx x={0} y={122} s={44}>{n}</Tx>
            <g opacity={si} transform={`translate(55 -75) scale(${1.4 - 0.4 * si})`}>
              <circle r={42} fill={C.turquesa} stroke={C.tinta} strokeWidth={7} />
              <Tx x={0} y={14} s={38} c={C.crema}>SÍ</Tx>
            </g>
          </g>
        );
      })}
      {!fin ? (
        <g opacity={p} transform={`translate(510 ${990 + bob + 40 * (1 - p)})`}>
          <rect x={-310} y={-75} width={620} height={150} rx={26} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
          <Tx x={0} y={20} s={52}>PROPUESTA 3-OCT</Tx>
        </g>
      ) : (
        <g>
          {pts.map((q, i) => <circle key={i} cx={510 + q.x} cy={1135 + q.y} r={i < llena ? 10 + 1.5 * Math.sin(t * 6 - i / 9) : 8} fill={i < llena ? C.turquesa : GRIS} />)}
        </g>
      )}
    </Lienzo>
  );
};

export const REGISTRO_C128 = {retrato128: Retrato128, sala128: Sala128, desfile128: Desfile128, vuela128: Vuela128, votacion128: Votacion128, linea128: Linea128};
