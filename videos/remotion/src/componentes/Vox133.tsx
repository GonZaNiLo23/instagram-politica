import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';

/** Pieza 133 (apoyar sin ministros). Tiempos de ESCENA (s). Contenido hasta y≈1110. */
const useT = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const eo = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const lienzo = (children: React.ReactNode) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const T: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 40, c = C.tinta, a = 'middle', o = 1, children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={F.titular} fontSize={s} fill={c} opacity={o}>{children}</text>
);

/** F1 a pantalla completa con zoom y velo. */
export const Foto133: React.FC<{z0?: number; z1?: number; dur?: number; velo?: number}> = ({z0 = 1, z1 = 1.14, dur = 4, velo = 640}) => {
  const t = useT();
  const z = interpolate(t, [0, dur], [z0, z1], {extrapolateRight: 'clamp'});
  return (
    <>
      <Img src={staticFile('imagenes/F1.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: '50% 24%'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: velo, bottom: 0, background: 'linear-gradient(rgba(20,33,61,0), rgba(20,33,61,0.78) 24%, rgba(20,33,61,0.95))'}} />
    </>
  );
};

/** La foto se encoge hacia la silla del presidente y desaparece. */
export const Encoge133: React.FC = () => {
  const t = useT();
  const k = eo(t, 0, 0.55);
  if (k >= 1) return null;
  return (
    <Img src={staticFile('imagenes/F1.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: 1 - eo(t, 0.3, 0.55), borderRadius: 600 * k, transform: `translate(${-30 * k}px, ${-320 * k}px) scale(${1.14 - 0.96 * k})`}} />
  );
};

/** Pastilla con nombre. */
export const Nombre133: React.FC<{texto: string; y?: number; en?: number}> = ({texto, y = 770, en = 0}) => {
  const t = useT();
  const k = en < 0 ? 1 : eo(t, en, en + 0.3);
  return lienzo(
    <g opacity={k} transform={`translate(${-60 * (1 - k)} 0)`}>
      <rect x={60} y={y} width={440} height={82} rx={14} fill={C.mostaza} />
      <T x={280} y={y + 59} s={50}>{texto}</T>
    </g>,
  );
};

const CX = 510, CY = 1100;
const PUNTOS = (() => {
  const filas = 10;
  const radios = Array.from({length: filas}, (_, i) => 175 + i * (205 / (filas - 1)));
  const suma = radios.reduce((a, b) => a + b, 0);
  const n = radios.map((r) => Math.round((350 * r) / suma));
  n[filas - 1] += 350 - n.reduce((a, b) => a + b, 0);
  const p: {x: number; y: number; a: number}[] = [];
  radios.forEach((r, i) => {
    for (let j = 0; j < n[i]; j++) {
      const a = Math.PI - (j / (n[i] - 1)) * Math.PI;
      p.push({x: CX + r * Math.cos(a), y: CY - r * Math.sin(a), a});
    }
  });
  return p.sort((q, w) => w.a - q.a);
})();

type Modo = 'investidura' | 'cuenta' | 'dosmil16' | 'dosmil20' | 'vox' | 'giro' | 'fuera';

/** El mismo hemiciclo de 350 puntos en toda la pieza. `en`: instante del cambio propio del modo. */
export const Hemi133: React.FC<{modo: Modo; en?: number; etiqueta?: string}> = ({modo, en = 0, etiqueta}) => {
  const t = useT();
  const z = 1 + 0.018 * Math.sin(t * 2.3);
  const ang = (i: number) => (PUNTOS[i].a + PUNTOS[i - 1].a) / 2;
  const a176 = ang(176);
  const linea = modo === 'cuenta' ? eo(t, en, en + 0.5) : modo === 'fuera' ? 1 : 0;
  return lienzo(
    <g transform={`translate(${CX} ${CY}) scale(${z}) translate(${-CX} ${-CY})`}>
      {PUNTOS.map((p, i) => {
        let fill: string = C.piedra;
        let stroke: string = 'none';
        let r = 9;
        if (modo === 'investidura') {
          const ola = Math.max(0, Math.sin(t * 4 - (Math.PI - p.a) * 3));
          r = 7.5 + 2.8 * ola;
        } else if (modo === 'cuenta') {
          if (i < 132 && t > 0.1 + i * 0.009) fill = C.mostaza;
          if (i >= 132 && i < 184 && t > 1.5 + (i - 132) * 0.012) fill = C.turquesa;
        } else if (modo === 'dosmil16') {
          if (i < 170 && t > en + i * 0.009) fill = C.mostaza;
        } else if (modo === 'dosmil20') {
          if (i < 120 && t > 0.2 + i * 0.006) fill = C.mostaza;
          if (i >= 120 && i < 155 && t > en + (i - 120) * 0.02) fill = C.turquesa;
        } else if (modo === 'vox' || modo === 'giro') {
          if (i >= 132 && i < 184) { fill = C.turquesa; r = 9 + 2 * Math.max(0, Math.sin(t * 4 - i * 0.12)); }
        } else if (modo === 'fuera') {
          if (i < 132) fill = t > en ? C.mostaza : C.piedra;
          if (i >= 132 && i < 184) {
            fill = C.turquesa; r = 9 + 2 * Math.max(0, Math.sin(t * 5 - i * 0.12));
          }
        }
        return <circle key={i} cx={p.x} cy={p.y} r={r} fill={fill} stroke={stroke} strokeWidth={4} />;
      })}
      {linea > 0 ? (
        <g opacity={linea}>
          <line x1={CX + 150 * Math.cos(a176)} y1={CY - 150 * Math.sin(a176)} x2={CX + (150 + 235 * linea) * Math.cos(a176)} y2={CY - (150 + 235 * linea) * Math.sin(a176)} stroke={C.tinta} strokeWidth={9} strokeDasharray="20 10" />
          <rect x={CX - 52} y={CY - 150} width={104} height={58} rx={10} fill={C.tinta} />
          <T x={CX} y={CY - 107} s={42} c={C.crema}>176</T>
        </g>
      ) : null}
      {modo === 'dosmil20' ? (
        <g>
          <circle cx={222} cy={1140} r={16} fill={C.mostaza} />
          <T x={250} y={1155} a="start">PSOE</T>
          <g opacity={eo(t, en, en + 0.3)}>
            <circle cx={440} cy={1140} r={16} fill={C.turquesa} />
            <T x={468} y={1155} a="start">UNIDAS PODEMOS</T>
          </g>
        </g>
      ) : null}
      {etiqueta ? (
        <g transform={`translate(${CX} ${CY - 45}) scale(${0.7 + 0.3 * eo(t, 0, 0.35)})`}>
          <T x={0} y={25} s={76}>{etiqueta}</T>
        </g>
      ) : null}
      {modo === 'cuenta' || modo === 'fuera' ? (
        <g>
          {[['PP', C.mostaza, -92], ['VOX', C.turquesa, 88]].map(([n, c, dx]) => (
            <g key={n as string} opacity={modo === 'fuera' || t > (n === 'PP' ? 0.1 : 1.5) ? 1 : 0.15}>
              <circle cx={CX + (dx as number) - 45} cy={CY - 22} r={16} fill={c as string} />
              <T x={CX + (dx as number) - 18} y={CY - 7} a="start">{n}</T>
            </g>
          ))}
        </g>
      ) : null}
    </g>,
  );
};

const Silla: React.FC<{x: number; y: number; k?: number; fill?: string; o?: number; giro?: number}> = ({x, y, k = 1, fill, o = 1, giro = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${k})`} opacity={o} fill={fill ?? C.crema} stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" strokeDasharray={fill ? undefined : '14 9'}>
    <rect x={-32} y={-55} width={64} height={60} rx={14} />
    <rect x={-42} y={5} width={84} height={22} rx={7} />
    <line x1={-30} y1={28} x2={-34} y2={55} /><line x1={30} y1={28} x2={34} y2={55} />
  </g>
);
const Presidente: React.FC<{y?: number; pulso?: number}> = ({y = 590, pulso = 1}) => (
  <g transform={`translate(${CX} ${y}) scale(${pulso})`}>
    <circle cx={0} cy={-62} r={27} fill={C.tinta} />
    <Silla x={0} y={20} k={1.15} fill={C.mostaza} />
    <T x={0} y={122} s={36}>PRESIDENTE</T>
  </g>
);

/** Investidura: los puntos apuntan a una silla; `no` = carteras tachadas; `salen` = sillas vacías salen de ella. */
export const Silla133: React.FC<{no: number; salen: number}> = ({no, salen}) => {
  const t = useT();
  const ent = eo(t, 0.35, 0.8);
  const fuera = eo(t, salen, salen + 0.6);
  return lienzo(
    <g opacity={ent}>
      {t < no ? Array.from({length: 14}, (_, i) => {
        const p = PUNTOS[12 + i * 25];
        const k = (t * 0.9 + i * 0.137) % 1;
        return <circle key={i} cx={p.x + (CX - p.x) * k} cy={p.y + (640 - p.y) * k} r={9} fill={C.tinta} opacity={Math.sin(Math.PI * k)} />;
      }) : null}
      {t >= no && t < salen ? [-300, -185, 185, 300].map((dx, i) => {
        const c = eo(t, no + i * 0.14, no + i * 0.14 + 0.25);
        const x = eo(t, no + 0.55 + i * 0.12, no + 0.8 + i * 0.12);
        return (
          <g key={i} transform={`translate(${CX + dx} ${625 + 6 * Math.sin(t * 5 + i)}) scale(${c})`}>
            <rect x={-45} y={-28} width={90} height={66} rx={10} fill={C.piedra} stroke={C.tinta} strokeWidth={7} />
            <path d="M-18 -28 v-16 h36 v16" fill="none" stroke={C.tinta} strokeWidth={7} />
            <path d="M-42 -42 L42 52 M42 -42 L-42 52" stroke={C.teja} strokeWidth={13} strokeLinecap="round" opacity={x} />
          </g>
        );
      }) : null}
      {t >= salen ? [-320, -215, 215, 320].map((dx, i) => <Silla key={i} x={CX + dx * fuera} y={625 + 5 * Math.sin(t * 4 + i)} k={0.85 * fuera} />) : null}
      <Presidente pulso={1 + 0.06 * Math.sin(t * 5)} />
    </g>,
  );
};

/** Fila del Gobierno (7 sillas). `llenas`: instante en que se rellenan; `color4`: la 6.ª pasa a turquesa en `entra`. */
export const Gobierno133: React.FC<{llenas?: number; fueraCs?: number; entra?: number; vice?: number}> = ({llenas = 0, fueraCs, entra, vice}) => {
  const t = useT();
  return lienzo(
    <g>
      <T x={CX} y={560} s={40}>GOBIERNO</T>
      {Array.from({length: 7}, (_, i) => {
        const x = 150 + i * (fueraCs === undefined ? 120 : 100);
        const esT = entra !== undefined && i === 5;
        const lleno = esT ? t >= entra! : t >= llenas + i * 0.13;
        const cae = esT && lleno ? (1 - eo(t, entra!, entra! + 0.4)) * -70 : 0;
        const late = esT && vice !== undefined && t > vice ? 1 + 0.18 * Math.abs(Math.sin((t - vice) * 4)) : 1;
        return <Silla key={i} x={x} y={630 + cae + 5 * Math.sin(t * 3 + i * 0.8)} k={late} fill={lleno ? (esT ? C.turquesa : C.mostaza) : undefined} />;
      })}
      {fueraCs !== undefined && t >= fueraCs ? (
        <g opacity={eo(t, fueraCs, fueraCs + 0.3)}>
          <line x1={810} y1={560} x2={810} y2={700} stroke={C.tinta} strokeWidth={6} />
          <g transform={`translate(${10 * Math.sin(t * 6)} 0)`}><Silla x={885} y={630} /></g>
          <T x={885} y={560} s={34}>FUERA</T>
        </g>
      ) : null}
    </g>,
  );
};

/** 52 de Vox: flecha que duda entre DENTRO y FUERA. `duda`: cuando empieza a oscilar. */
export const Duda133: React.FC<{duda: number}> = ({duda}) => {
  const t = useT();
  const a = t < duda ? 8 * Math.sin(t * 3) : 62 * Math.sin((t - duda) * 3.6);
  const lado = (x: number, n: string, on: boolean) => (
    <g>
      <rect x={x - 140} y={565} width={280} height={96} rx={18} fill={on ? C.turquesa : C.crema} stroke={C.tinta} strokeWidth={7} strokeDasharray={on ? undefined : '16 10'} />
      <T x={x} y={630} s={50} c={on ? C.crema : C.tinta}>{n}</T>
    </g>
  );
  return lienzo(
    <g>
      {lado(230, 'DENTRO', t >= duda && a < -20)}
      {lado(790, 'FUERA', t >= duda && a > 20)}
      <g transform={`translate(${CX} 705) rotate(${a})`}>
        <path d="M-13 0 V-80 H-38 L0 -135 L38 -80 H13 V0 Z" fill={C.tinta} />
      </g>
      <circle cx={CX} cy={705} r={20} fill={C.mostaza} stroke={C.tinta} strokeWidth={7} />
    </g>,
  );
};

/** Coalición: el presidente no se mueve; en `sale` una silla turquesa abandona el Gobierno; en `sigue` marca ✓. */
export const Cese133: React.FC<{propone: number; sale: number; sigue: number}> = ({propone, sale, sigue}) => {
  const t = useT();
  const p = eo(t, propone, propone + 0.8);
  const s = eo(t, sale, sale + 0.9);
  const golpe = Math.exp(-t * 6) * Math.sin(t * 40) * 14;
  const ok = eo(t, sigue, sigue + 0.3);
  return lienzo(
    <g transform={`translate(${golpe} 0)`}>
      <Presidente />
      {[200, 320, 700].map((x, i) => <Silla key={i} x={x} y={630 + 4 * Math.sin(t * 3 + i)} k={0.9} fill={C.mostaza} />)}
      <Silla x={820 + 45 * s} y={630 + 90 * s} k={0.9 + 0.1 * Math.sin(t * 6)} giro={18 * s} fill={C.turquesa} />
      {p > 0 && t < sale ? <circle cx={CX + 310 * p} cy={520 + 60 * p * p} r={14} fill={C.tinta} /> : null}
      {ok > 0 ? (
        <g transform={`translate(${CX + 115} 550) scale(${ok * (1 + 0.1 * Math.sin(t * 5))})`}>
          <circle r={42} fill={C.turquesa} />
          <path d="M-20 0 L-5 16 L22 -16" fill="none" stroke={C.crema} strokeWidth={11} strokeLinecap="round" />
        </g>
      ) : null}
    </g>,
  );
};

/** Fuera del Gobierno: sillas fuera de la caja. */
export const Fuera133: React.FC<{en: number}> = ({en}) => {
  const t = useT();
  const k = eo(t, 0.2, 1.1);
  return lienzo(
    <g>
      <rect x={90} y={545} width={430} height={160} rx={18} fill="none" stroke={C.tinta} strokeWidth={6} />
      <T x={305} y={590} s={36}>GOBIERNO</T>
      {[180, 305, 430].map((x, i) => <Silla key={i} x={x} y={645} k={0.75} fill={C.mostaza} />)}
      {[640, 760, 880].map((x, i) => <Silla key={i} x={x - 330 * (1 - k)} y={640 + 6 * Math.sin(t * 4 + i)} k={0.8} fill={t < en ? C.turquesa : undefined} />)}
      <T x={760} y={590} s={36} o={k}>FUERA</T>
    </g>,
  );
};

/** Contrato que se firma dentro del hemiciclo. */
export const Pacto133: React.FC<{en: number}> = ({en}) => {
  const t = useT();
  if (t < en) return null;
  const k = eo(t, en, en + 0.35);
  return lienzo(
    <g transform={`translate(${CX} ${870 - (1 - k) * 60 + 5 * Math.sin(t * 4)}) rotate(-4) scale(${k})`}>
      <rect x={-95} y={-105} width={190} height={215} rx={14} fill="#FFFFFF" stroke={C.tinta} strokeWidth={8} />
      <T x={0} y={-35} s={66}>150</T>
      {[0, 1, 2].map((i) => <rect key={i} x={-65} y={0 + i * 33} width={130 * eo(t, en + 0.4 + i * 0.35, en + 0.75 + i * 0.35)} height={12} rx={6} fill={C.piedra} />)}
    </g>,
  );
};

/** Botones A/B que laten alternando. */
export const Botones133: React.FC<{y?: number}> = ({y = 1070}) => {
  const t = useT();
  const sel = Math.floor(t / 0.8) % 2;
  return lienzo(
    <g>
      {['Dentro', 'Desde fuera'].map((n, i) => (
        <g key={n} transform={`translate(${[260, 720][i]} ${y}) scale(${sel === i ? 1.05 : 0.96})`}>
          <rect x={-190} y={-55} width={380} height={110} rx={55} fill={sel === i ? C.mostaza : C.crema} />
          <T x={0} y={19} s={52}>{n}</T>
        </g>
      ))}
    </g>,
  );
};

export const REGISTRO_133 = {foto133: Foto133, encoge133: Encoge133, nombre133: Nombre133, hemi133: Hemi133, silla133: Silla133, gobierno133: Gobierno133, duda133: Duda133, cese133: Cese133, fuera133: Fuera133, pacto133: Pacto133, botones133: Botones133};
