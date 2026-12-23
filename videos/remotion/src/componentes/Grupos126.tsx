import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {useSalida} from './util';
import {puntosHemiciclo} from './Hemiciclo';
import {MAPA_ES} from './datosMapaSenado';

/** Pieza 126 (grupos parlamentarios). REGISTRO_G126: barras126, puertas126, segunda126, giro126, mixto126, botones126. Tiempos de ESCENA (s). */
const usa = () => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  return fr / fps;
};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const eo = (t: number, a: number, d = 0.5) => interpolate(t, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const Lienzo: React.FC<{children: React.ReactNode; hasta?: number}> = ({children, hasta}) => (
  <div style={{opacity: useSalida(hasta)}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
  </div>
);
const Tx: React.FC<{x: number; y: number; s?: number; c?: string; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, s = 64, c = C.tinta, f = F.cifra, a = 'middle', children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={f === F.titular ? 400 : 800} fontSize={s} fill={c}>{children}</text>
);
const GRIS = 'rgba(141,153,174,0.5)';

/** Dos barras proporcionales (eje desde cero) y, en `fichasEn`, 5 y 4 fichas de escaño. */
const Barras126: React.FC<{en?: number; hasta?: number; fichasEn?: number; dy?: number}> = ({en = 1.2, hasta, fichasEn = 99, dy = 0}) => {
  const t = usa();
  const base = 960, max = 541427, h = 170;
  const datos = [
    {n: 'Junts', v: 428895, txt: '428.895', cx: 285, col: C.turquesa, f: 5},
    {n: 'Adelante', v: 541427, txt: '541.427', cx: 675, col: C.mostaza, f: 4},
  ];
  const panel = eo(t, en - 0.3, 0.4);
  return (
    <Lienzo hasta={hasta}>
      <g transform={`translate(0 ${dy + Math.sin(t * 2.6) * 5})`} opacity={panel}>
        <rect x={40} y={600} width={880} height={520} rx={30} fill={C.crema} opacity={0.95} />
        {datos.map((d, i) => {
          const k = eo(t, en + i * 0.15, 1.0);
          const alto = (d.v / max) * h * k;
          return (
            <g key={d.n}>
              <rect x={d.cx - 110} y={base - alto} width={220} height={alto} fill={d.col} stroke={C.tinta} strokeWidth={6} />
              <g opacity={cl(k * 3)}><Tx x={d.cx} y={base - alto - 18} s={72}>{d.txt}</Tx></g>
              <Tx x={d.cx} y={base + 68} s={64}>{d.n}</Tx>
              {Array.from({length: d.f}).map((_, j) => {
                const p = eo(t, fichasEn + i * 1.1 + j * 0.12, 0.35);
                return <rect key={j} x={d.cx - (d.f * 56 - 8) / 2 + j * 56} y={base + 92 + (1 - p) * 30} width={48} height={48} rx={10} fill={d.col} stroke={C.tinta} strokeWidth={5} opacity={p} />;
              })}
            </g>
          );
        })}
        <line x1={90} y1={base} x2={870} y2={base} stroke={C.tinta} strokeWidth={7} strokeLinecap="round" />
      </g>
    </Lienzo>
  );
};

const Puerta: React.FC<{x: number; y: number; w: number; h: number; n: string; abre: number}> = ({x, y, w, h, n, abre}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={14} fill={C.tinta} />
    <rect x={x + 16} y={y + 16} width={w - 32} height={h - 16} fill={C.mostaza} opacity={0.35} />
    <path d={`M${x + 16} ${y + 16} L${x + 16 + (w - 32) * (1 - abre * 0.82)} ${y + 16 + abre * 34} V${y + h - abre * 34} L${x + 16} ${y + h} Z`} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
    <circle cx={x + 16 + (w - 32) * (1 - abre * 0.82) - 24} cy={y + h / 2} r={11} fill={C.crema} />
    <g opacity={1 - abre}><Tx x={x + w / 2} y={y + h / 2 + 50} s={140} c={C.crema} f={F.titular}>{n}</Tx></g>
  </g>
);

/** Hemiciclo de 350, dos puertas; micrófono/mesa/monedas; bloques PP, PSOE y Vox por la puerta 1. */
const Puertas126: React.FC<{turnoEn: number; sitioEn: number; dineroEn: number; unoEn: number; ppEn: number; psoeEn: number; voxEn: number}> = ({turnoEn, sitioEn, dineroEn, unoEn, ppEn, psoeEn, voxEn}) => {
  const t = usa();
  const pts = React.useMemo(() => puntosHemiciclo(350, 10, 330), []);
  const fill = eo(t, 0, 2.2);
  const fuera = eo(t, turnoEn - 0.6, 0.4);
  const iconos = eo(t, turnoEn - 0.3, 0.3) * (1 - eo(t, unoEn - 0.3, 0.3));
  const uno = eo(t, unoEn, 0.5);
  const quince = Math.floor(eo(t, unoEn + 0.4, 0.8) * 15);
  const pop = (a: number) => eo(t, a, 0.4);
  const bob = Math.sin(t * 3) * 6;
  return (
    <Lienzo>
      {pts.map((p, i) => (
        <circle key={i} cx={480 + p.x} cy={790 + p.y} r={i < quince ? 11 : 8.4} fill={i < quince ? C.mostaza : i < 350 * fill ? C.tinta : GRIS} opacity={i < quince ? 1 : 0.8} />
      ))}
      <g opacity={1 - fuera} transform={`translate(0 ${bob + fuera * 60})`}>
        <Puerta x={150} y={830} w={260} h={300} n="1" abre={0} />
        <Puerta x={550} y={830} w={260} h={300} n="2" abre={0} />
      </g>
      <g opacity={iconos} transform={`translate(0 ${bob})`}>
        <g transform={`translate(200 960) scale(${pop(turnoEn)})`}>
          <rect x={-48} y={-120} width={96} height={150} rx={48} fill={C.turquesa} stroke={C.tinta} strokeWidth={9} />
          <path d="M-85 -25 Q-85 80 0 80 Q85 80 85 -25 M0 80 V125 M-60 130 H60" fill="none" stroke={C.tinta} strokeWidth={14} strokeLinecap="round" />
        </g>
        <g transform={`translate(480 960) scale(${pop(sitioEn)})`}>
          <rect x={-110} y={0} width={220} height={36} rx={10} fill={C.mostaza} stroke={C.tinta} strokeWidth={9} />
          <path d="M-85 36 V125 M85 36 V125" stroke={C.tinta} strokeWidth={16} strokeLinecap="round" />
          <circle cx={0} cy={-90} r={38} fill={C.turquesa} stroke={C.tinta} strokeWidth={9} />
          <path d="M-60 0 Q-60 -50 0 -50 Q60 -50 60 0 Z" fill={C.turquesa} stroke={C.tinta} strokeWidth={9} />
        </g>
        <g transform={`translate(760 960) scale(${pop(dineroEn)})`}>
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={0} cy={100 - i * 50} rx={90} ry={34} fill={C.mostaza} stroke={C.tinta} strokeWidth={9} />
          ))}
          <Tx x={0} y={-62} s={70}>€</Tx>
        </g>
      </g>
      <g opacity={uno}>
        <Puerta x={580} y={820} w={320} h={310} n="1" abre={eo(t, unoEn + 0.5, 0.8)} />
        {[['PP 132', ppEn], ['PSOE 117', psoeEn], ['Vox 52', voxEn]].map(([n, a], i) => {
          const k = eo(t, a as number, 0.6);
          return (
            <g key={n as string} opacity={cl(k * 3)} transform={`translate(${60 + 480 * k} ${835 + i * 100})`}>
              <rect x={0} y={0} width={340} height={86} rx={20} fill={C.crema} stroke={C.tinta} strokeWidth={7} />
              <Tx x={170} y={66}>{n}</Tx>
            </g>
          );
        })}
      </g>
    </Lienzo>
  );
};

const Candado: React.FC<{x: number; y: number; txt: string; abre?: number; esc?: number}> = ({x, y, txt, abre = 0, esc = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${esc})`}>
    <path d="M-55 0 V-60 A55 55 0 0 1 55 -60 V0" fill="none" stroke={C.tinta} strokeWidth={22} strokeLinecap="round" transform={`translate(0 ${-abre * 46}) rotate(${abre * 9} -55 0)`} />
    <rect x={-105} y={-10} width={210} height={150} rx={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={9} />
    <Tx x={0} y={92} s={72}>{txt}</Tx>
  </g>
);

/** Puerta 2: dos candados (3 % y 10 %), medidor en 1,5 y mapa de Cataluña con barra que pasa el 10 %. */
const Segunda126: React.FC<{tresEn: number; diezEn: number; medidorEn: number; mapaEn: number; bcnEn: number; giEn: number; lleEn: number; sumaEn: number}> = ({tresEn, diezEn, medidorEn, mapaEn, bcnEn, giEn, lleEn, sumaEn}) => {
  const t = usa();
  const bob = Math.sin(t * 3) * 6;
  const a = 1 - eo(t, medidorEn - 0.25, 0.3);
  const b = eo(t, medidorEn, 0.3) * (1 - eo(t, mapaEn - 0.25, 0.3));
  const m = eo(t, mapaEn, 0.4);
  const aguja = eo(t, medidorEn + 0.3, 1.4);
  const barra = eo(t, sumaEn, 1.5);
  const pulsa = (s: number) => 1 + 0.12 * Math.max(0, Math.sin((t - s) * 6)) * (t > s && t < s + 0.9 ? 1 : 0);
  const X = (v: number, max: number) => 90 + (v / max) * 780;
  return (
    <Lienzo>
      <g opacity={a} transform={`translate(0 ${bob})`}>
        {Array.from({length: 5}).map((_, i) => {
          const p = eo(t, 0.5 + i * 0.18, 0.35);
          return <rect key={i} x={276 + i * 85} y={550 - (1 - p) * 60} width={68} height={68} rx={14} fill={C.turquesa} stroke={C.tinta} strokeWidth={7} opacity={p} />;
        })}
        <Puerta x={180} y={660} w={600} h={460} n="" abre={0} />
        <g opacity={eo(t, tresEn, 0.3)}><Candado x={340} y={860} txt="3 %" esc={pulsa(tresEn)} /></g>
        <g opacity={eo(t, diezEn, 0.3)}><Candado x={620} y={860} txt="10 %" esc={pulsa(diezEn)} /></g>
      </g>
      <g opacity={b}>
        <g transform={`translate(0 ${bob})`}><Candado x={480} y={660} txt="3 %" esc={1.2} /></g>
        <rect x={90} y={930} width={780} height={90} rx={16} fill={GRIS} />
        <rect x={90} y={930} width={X(1.5, 4) * aguja + 90 * (1 - aguja) - 90} height={90} rx={16} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
        <path d={`M${X(3, 4)} 900 V1050`} stroke={C.tinta} strokeWidth={10} strokeDasharray="18 12" />
        <Tx x={X(3, 4)} y={880}>3 %</Tx>
        <g transform={`translate(${90 + (X(1.5, 4) - 90) * aguja + Math.sin(t * 7) * 6} 930)`}>
          <path d="M0 0 L-26 -46 H26 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={6} />
        </g>
        <g opacity={eo(t, medidorEn + 1.5, 0.3)}><Tx x={X(1.5, 4)} y={1100} s={76}>1,5 %</Tx></g>
        <Tx x={90} y={1100} s={64} a="start">0</Tx>
      </g>
      <g opacity={m}>
        <g transform={`translate(${400 + Math.sin(t * 2) * 8} 752) scale(${0.76 + 0.03 * eo(t, mapaEn, 6)}) translate(-1723 -462)`}>
          {[['Lleida', lleEn, C.turquesa], ['Girona', giEn, C.turquesa], ['Barcelona', bcnEn, C.turquesa], ['Tarragona', 999, C.turquesa]].map(([n, s, col]) => (
            <path key={n as string} d={(MAPA_ES.prov as any)[n as string].d} fill={t >= (s as number) ? (col as string) : GRIS} stroke={C.tinta} strokeWidth={2.5} />
          ))}
        </g>
        <rect x={90} y={960} width={780} height={90} rx={16} fill={GRIS} />
        <rect x={90} y={960} width={(X(10.1, 12) - 90) * barra} height={90} rx={barra > 0.05 ? 16 : 0} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
        <path d={`M${X(10, 12)} 935 V1070`} stroke={C.tinta} strokeWidth={10} strokeDasharray="18 12" />
        <Tx x={X(10, 12)} y={1128}>10 %</Tx>
        <Tx x={90} y={1128} a="start">0</Tx>
        <g opacity={eo(t, sumaEn + 1.0, 0.4)}><Tx x={420} y={1128} s={76}>10,1 %</Tx></g>
        <g transform={`translate(0 ${bob})`}><Candado x={810} y={800} txt="10 %" abre={0.55 * eo(t, sumaEn + 1.5, 0.6)} esc={0.8} /></g>
      </g>
    </Lienzo>
  );
};

/** Listón 5/15 → 3/10, cuatro fichas PSC que van y vuelven, voto y dos tarjetas iguales. */
const Giro126: React.FC<{pscEn: number; bajaEn: number; votoEn: number; contraEn: number; tarjEn: number; tarj2En: number}> = ({pscEn, bajaEn, votoEn, contraEn, tarjEn, tarj2En}) => {
  const t = usa();
  const bob = Math.sin(t * 3) * 6;
  const liston = (1 - eo(t, pscEn - 0.25, 0.3)) + eo(t, bajaEn, 0.3) * (1 - eo(t, votoEn - 0.25, 0.3));
  const prest = eo(t, pscEn, 0.3) * (1 - eo(t, bajaEn - 0.25, 0.3));
  const voto = eo(t, votoEn, 0.3) * (1 - eo(t, tarjEn - 0.25, 0.3));
  const baja = eo(t, bajaEn + 0.4, 1.0);
  const H = 440, base = 1100;
  const alto = (ant: number, ahora: number) => ((ant + (ahora - ant) * baja) / 15) * H * (t < bajaEn ? eo(t, 0.1, 0.9) : 1);
  const barras = [
    {cx: 280, ant: 5, ahora: 3},
    {cx: 680, ant: 15, ahora: 10},
  ];
  return (
    <Lienzo>
      <g opacity={cl(liston)}>
        {barras.map((b) => {
          const h = alto(b.ant, b.ahora);
          return (
            <g key={b.cx}>
              <rect x={b.cx - 110} y={base - (b.ant / 15) * H} width={220} height={(b.ant / 15) * H} fill="none" stroke={C.tinta} strokeWidth={5} strokeDasharray="16 12" />
              <rect x={b.cx - 110} y={base - h} width={220} height={h} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />
              <rect x={b.cx - 140} y={base - h - 14 + (baja >= 1 || baja <= 0 ? bob * 0.6 : 0)} width={280} height={24} rx={12} fill={C.mostaza} stroke={C.tinta} strokeWidth={5} />
              <Tx x={b.cx} y={base - (b.ant / 15) * H - 26} s={84}>{`${t >= bajaEn + 0.4 ? b.ahora : b.ant} %`}</Tx>
            </g>
          );
        })}
        <path d={`M90 ${base} H870`} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
      </g>
      <g opacity={prest}>
        <rect x={250} y={560} width={460} height={180} rx={26} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
        <Tx x={480} y={680} s={100} f={F.titular}>Junts</Tx>
        {[0, 1, 2, 3].map((i) => {
          const va = eo(t, pscEn + 0.4 + i * 0.15, 0.6);
          const vuelve = eo(t, pscEn + 2.2 + i * 0.12, 0.6);
          const k = va - vuelve;
          return (
            <g key={i} transform={`translate(${90 + i * 200} ${1000 - 230 * k + Math.sin(t * 4 + i) * 6})`}>
              <rect x={0} y={0} width={180} height={110} rx={20} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
              <Tx x={90} y={78}>PSC</Tx>
            </g>
          );
        })}
      </g>
      <g opacity={voto}>
        {[['PSOE', true, votoEn], ['Junts', true, votoEn + 0.3], ['PP', false, contraEn], ['Vox', false, contraEn + 0.3]].map(([n, si, s], i) => {
          const p = eo(t, s as number, 0.4);
          return (
            <g key={n as string} opacity={p} transform={`translate(${150 + (i % 2) * 360 + (1 - p) * -60} ${si ? 560 : 850})`}>
              <g transform={`translate(0 ${bob})`}>
                <rect x={0} y={0} width={300} height={240} rx={26} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
                <Tx x={150} y={82} s={72}>{n}</Tx>
                <circle cx={150} cy={160} r={58} fill={si ? C.turquesa : C.tinta} />
                <path d={si ? 'M122 162 L142 184 L180 138' : 'M128 138 L172 182 M172 138 L128 182'} fill="none" stroke={C.crema} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          );
        })}
      </g>
      {[['Impulsores:', 'pluralidad', tarjEn, 560], ['PP y Vox: favorece', 'a los socios', tarj2En, 850]].map(([a, b, s, y]) => {
        const p = eo(t, s as number, 0.5);
        return (
          <g key={a as string} opacity={p} transform={`translate(${60 - (1 - p) * 120} ${(y as number) + bob})`}>
            <rect x={0} y={0} width={840} height={240} rx={26} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
            <rect x={0} y={0} width={26} height={240} rx={12} fill={C.mostaza} />
            <Tx x={420} y={105} s={72}>{a}</Tx>
            <Tx x={420} y={196} s={72}>{b}</Tx>
          </g>
        );
      })}
    </Lienzo>
  );
};

/** Sala Mixto que se llena, reloj partido en tres, fichas Compromís 3; después, Adelante 4 + BNG 2 en grupo conjunto. */
const Mixto126: React.FC<{relojEn: number; compEn: number; adelEn: number}> = ({relojEn, compEn, adelEn}) => {
  const t = usa();
  const bob = Math.sin(t * 3) * 6;
  const sala = (1 - eo(t, relojEn - 0.25, 0.3) + eo(t, compEn - 0.2, 0.3)) * (1 - eo(t, adelEn - 0.3, 0.25));
  const reloj = eo(t, relojEn, 0.3) * (1 - eo(t, compEn - 0.25, 0.3));
  const R = 250, cx = 480, cy = 850;
  const P = (g: number) => [cx + R * Math.sin((g * Math.PI) / 180), cy - R * Math.cos((g * Math.PI) / 180)];
  const comp = eo(t, compEn + 0.4, 0.7);
  const adel = eo(t, adelEn, 0.6);
  const aguja = ((t - relojEn) * 90) % 360;
  return (
    <Lienzo>
      <g opacity={cl(sala) * (1 - eo(t, adelEn - 0.3, 0.25))}>
        <path d="M60 1120 V600 L480 500 L900 600 V1120 Z" fill={C.crema} stroke={C.tinta} strokeWidth={9} strokeLinejoin="round" />
        <Tx x={480} y={646} s={80} f={F.titular}>Mixto</Tx>
        {Array.from({length: 24}).map((_, i) => {
          const p = eo(t, 0.2 + i * 0.09, 0.3);
          return <circle key={i} cx={130 + (i % 8) * 100} cy={710 + Math.floor(i / 8) * 80 + Math.sin(t * 3 + i) * 5} r={28 * p} fill={i % 2 ? C.turquesa : GRIS} stroke={C.tinta} strokeWidth={5} />;
        })}
      </g>
      <g opacity={reloj} transform={`translate(0 ${bob})`}>
        {[0, 1, 2].map((i) => {
          const [x0, y0] = P(i * 120);
          const [x1, y1] = P(i * 120 + 120);
          const p = eo(t, relojEn + 0.3 + i * 0.35, 0.35);
          const [mx, my] = P(i * 120 + 60);
          const hx = cx + (mx - cx) * 0.55, hy = cy + (my - cy) * 0.55;
          return (
            <g key={i}>
              <path d={`M${cx} ${cy} L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} Z`} fill={[C.turquesa, C.mostaza, C.crema][i]} stroke={C.tinta} strokeWidth={8} opacity={0.35 + 0.65 * p} />
              <g transform={`translate(${hx} ${hy}) scale(${p})`}>
                <circle cx={0} cy={-26} r={26} fill={C.tinta} />
                <path d="M-44 48 Q-44 6 0 6 Q44 6 44 48 Z" fill={C.tinta} />
              </g>
            </g>
          );
        })}
        <path d={`M${cx} ${cy} L${P(aguja)[0]} ${P(aguja)[1]}`} stroke={C.tinta} strokeWidth={12} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.tinta} strokeWidth={10} />
      </g>
      <g opacity={cl(comp * 3) * (1 - eo(t, adelEn - 0.25, 0.25))} transform={`translate(${260} ${1330 - 440 * comp + bob})`}>
        <rect x={0} y={0} width={440} height={96} rx={22} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
        <Tx x={220} y={72}>Compromís 3</Tx>
      </g>
      <g opacity={cl(adel * 3)} transform={`translate(0 ${bob})`}>
        <rect x={90} y={640} width={780} height={420} rx={40} fill={C.turquesa} stroke={C.tinta} strokeWidth={9} opacity={eo(t, adelEn + 0.9, 0.4)} />
        <g transform={`translate(${130 - (1 - adel) * 100} 690)`}>
          <rect x={0} y={0} width={700} height={120} rx={26} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
          <Tx x={350} y={86}>Adelante 4</Tx>
        </g>
        <Tx x={480} y={886} s={96} f={F.titular}>+</Tx>
        <g transform={`translate(${130 + (1 - eo(t, adelEn + 0.4, 0.6)) * 100} 910)`} opacity={eo(t, adelEn + 0.4, 0.4)}>
          <rect x={0} y={0} width={700} height={120} rx={26} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
          <Tx x={350} y={86}>BNG 2</Tx>
        </g>
      </g>
    </Lienzo>
  );
};

/** Dos botones iguales «5» y «15». */
const Botones126: React.FC<{en?: number}> = ({en = 0}) => {
  const t = usa();
  return (
    <Lienzo>
      {['5', '15'].map((n, i) => {
        const p = eo(t, en + i * 0.5, 0.4);
        const late = 1 + 0.05 * Math.sin(t * 5 + i * Math.PI);
        return (
          <g key={n} opacity={p} transform={`translate(${285 + i * 390} 535) scale(${(0.7 + 0.3 * p) * late})`}>
            <rect x={-160} y={-90} width={320} height={180} rx={40} fill={i ? C.mostaza : C.turquesa} stroke={C.crema} strokeWidth={9} />
            <Tx x={0} y={45} s={130}>{n}</Tx>
          </g>
        );
      })}
    </Lienzo>
  );
};

export const REGISTRO_G126: Record<string, React.FC<any>> = {barras126: Barras126, puertas126: Puertas126, segunda126: Segunda126, giro126: Giro126, mixto126: Mixto126, botones126: Botones126};
