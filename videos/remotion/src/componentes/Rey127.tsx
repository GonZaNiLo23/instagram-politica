import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../tema';
import {puntosHemiciclo} from './Hemiciclo';

/** Pieza 127 (mensaje del Rey). REGISTRO_R127: rey127, puerta127, congreso127, camino127, firma127, plazo127, botones127. Tiempos de ESCENA (s). */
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
  <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={f === F.titular ? 400 : 800} fontSize={s} fill={c}>{children}</text>
);
const GRIS = 'rgba(141,153,174,0.5)';

const Silla: React.FC<{x: number; y: number; k?: number}> = ({x, y, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round">
    <rect x={-70} y={-150} width={140} height={160} rx={30} fill={C.mostaza} />
    <rect x={-90} y={0} width={180} height={46} rx={16} fill={C.mostaza} />
    <path d="M-70 46 V130 M70 46 V130" />
  </g>
);

/** Cara real (recorte) desde el fotograma 0 con zoom; silla vacía con «?» a su lado. */
const Rey127: React.FC<{sillaEn?: number; golpeEn?: number; papelEn?: number; y?: number; ancho?: number; sy?: number}> = ({sillaEn = 1.2, golpeEn = 99, papelEn = 99, y = 665, ancho = 720, sy = 0}) => {
  const t = usa();
  const z = 1 + 0.11 * eo(t, 0, 5.5) + 0.04 * (1 - eo(t, 0, 0.35));
  const p = eo(t, sillaEn, 0.4);
  const q = 1 + 0.45 * Math.sin(Math.PI * cl((t - golpeEn) / 0.6)) + 0.45 * Math.sin(Math.PI * cl((t - papelEn) / 0.6));
  const bob = Math.sin(t * 3) * 6;
  return (
    <>
      <Img src={staticFile('imagenes/F1.png')} style={{position: 'absolute', left: -20, top: y, width: ancho, transform: `scale(${z})`, transformOrigin: '56% 30%'}} />
      <div style={{position: 'absolute', left: 0, top: 1080, width: 1080, height: 840, background: `linear-gradient(transparent, ${C.tinta} 22%)`}} />
      <Lienzo>
        <g opacity={p} transform={`translate(${-(1 - p) * 90} ${bob + sy})`}>
          <rect x={620} y={700} width={320} height={420} rx={30} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
          <Silla x={780} y={880} />
          <Tx x={780} y={1056} s={38}>PRÓXIMO</Tx>
          <Tx x={780} y={1106} s={38}>PRESIDENTE</Tx>
          <g transform={`translate(780 838) scale(${q})`}><Tx x={0} y={32} s={96} c={C.tinta}>?</Tx></g>
        </g>
      </Lienzo>
    </>
  );
};

/** La ficha «NOMBRAR» choca contra la puerta «CONGRESO». */
const Puerta127: React.FC<{choqueEn: number; msgEn: number}> = ({choqueEn, msgEn}) => {
  const t = usa();
  const ida = eo(t, 0.2, choqueEn - 0.2);
  const rebote = eo(t, choqueEn, 0.35);
  const x = 200 + 215 * ida - 130 * rebote + Math.sin(t * 5) * 7;
  const golpe = t > choqueEn ? Math.sin((t - choqueEn) * 30) * 12 * (1 - cl((t - choqueEn) / 0.7)) : 0;
  const aspa = eo(t, choqueEn, 0.25);
  const m = eo(t, msgEn, 0.5);
  return (
    <Lienzo>
      <g transform={`translate(0 ${60 * (1 - m) + Math.sin(t * 2.4) * 5})`}>
        <g transform={`translate(${golpe} 0)`}>
          <rect x={580} y={620} width={340} height={520} rx={18} fill={C.tinta} />
          <rect x={604} y={712} width={292} height={428} fill={C.turquesa} stroke={C.crema} strokeWidth={6} />
          <circle cx={640} cy={930} r={16} fill={C.crema} />
          <Tx x={750} y={690} s={48} c={C.crema}>CONGRESO</Tx>
        </g>
        <g transform={`translate(${x} 900) rotate(${-10 * rebote})`}>
          <rect x={-150} y={-70} width={300} height={140} rx={24} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
          <Tx x={0} y={18} s={46}>NOMBRAR</Tx>
          <path d="M-130 70 q-10 90 60 110 h90 q40 -10 30 -50 l-20 -60 z" fill={C.crema} stroke={C.tinta} strokeWidth={8} />
        </g>
        <path d="M500 720 l90 90 M590 720 l-90 90" stroke={C.teja} strokeWidth={24} strokeLinecap="round" opacity={aspa} />
      </g>
    </Lienzo>
  );
};

/** Sobre la foto del hemiciclo: Gobierno en funciones, libro Constitución y tres fichas. */
const Congreso127: React.FC<{gobEn: number; selloEn: number; libroEn: number; abreEn: number; fichasEn: number}> = ({gobEn, selloEn, libroEn, abreEn, fichasEn}) => {
  const t = usa();
  const g = eo(t, gobEn, 0.4) * (1 - eo(t, libroEn - 0.3, 0.3));
  const s = eo(t, selloEn, 0.25);
  const l = eo(t, libroEn, 0.4);
  const a = eo(t, abreEn, 0.7);
  const bob = Math.sin(t * 2.6) * 7;
  const luces = eo(t, 0.1, 1.6);
  return (
    <Lienzo>
      <g opacity={1 - eo(t, gobEn - 0.3, 0.3)} transform={`translate(0 ${bob})`}>
        <rect x={110} y={720} width={780} height={300} rx={30} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        {Array.from({length: 24}).map((_, i) => (
          <circle key={i} cx={185 + (i % 8) * 90} cy={785 + Math.floor(i / 8) * 85} r={28} fill={i < 24 * luces ? C.turquesa : GRIS} stroke={C.tinta} strokeWidth={5} />
        ))}
      </g>
      <g opacity={g} transform={`translate(0 ${bob + 40 * (1 - g)})`}>
        <rect x={200} y={640} width={600} height={470} rx={34} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <path d="M310 790 L500 680 L690 790 Z" fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={340 + i * 92} y={805} width={44} height={170} fill={C.turquesa} stroke={C.tinta} strokeWidth={6} />)}
        <rect x={300} y={980} width={400} height={38} fill={C.tinta} />
        <Tx x={500} y={1085} s={52}>GOBIERNO</Tx>
        <g opacity={s} transform={`translate(500 890) rotate(-9) scale(${1.25 - 0.25 * s})`}>
          <rect x={-255} y={-55} width={510} height={110} rx={18} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
          <Tx x={0} y={22} s={58}>EN FUNCIONES</Tx>
        </g>
      </g>
      <g opacity={l} transform={`translate(0 ${bob * 0.6 + 60 * (1 - l)})`}>
        <g transform={`translate(500 ${760 - 90 * a})`}>
          <rect x={-190 - 190 * a} y={-105} width={380} height={230} rx={16} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} opacity={a} />
          <rect x={-190 + 190 * a} y={-105} width={380} height={230} rx={16} fill={a > 0.5 ? C.crema : C.turquesa} stroke={C.tinta} strokeWidth={8} />
          <g opacity={1 - a}><Tx x={0} y={28} s={50}>CONSTITUCIÓN</Tx></g>
          <g opacity={a}>
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M-340 ${-55 + i * 42} h290 M50 ${-55 + i * 42} h${290 * eo(t, abreEn + 0.3 + i * 0.3, 0.5)}`} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" fill="none" />)}
          </g>
        </g>
        {['REY', 'CONGRESO', 'PRESIDENTE'].map((n, i) => {
          const k = eo(t, fichasEn + i * 0.5, 0.4);
          return (
            <g key={n} opacity={k} transform={`translate(0 ${50 * (1 - k)})`}>
              <rect x={220} y={835 + i * 102} width={560} height={88} rx={20} fill={i === 0 ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={6} />
              <Tx x={500} y={898 + i * 102} s={52}>{n}</Tx>
            </g>
          );
        })}
      </g>
    </Lienzo>
  );
};

/** Recorrido de cuatro paradas con la ficha «CANDIDATO». */
const Camino127: React.FC<{
  gruposEn: number; propEn: number; presEn: number; progEn: number; votaEn: number; absEn: number; cifraEn: number; segEn: number; masEn: number; nombraEn: number;
}> = ({gruposEn, propEn, presEn, progEn, votaEn, absEn, cifraEn, segEn, masEn, nombraEn}) => {
  const t = usa();
  const xs = [150, 380, 610, 840];
  const paso = t >= nombraEn ? 3 : t >= progEn ? 2 : t >= propEn ? 1 : 0;
  const x = xs[0] + 230 * (eo(t, propEn, 0.8) + eo(t, progEn, 0.8) + eo(t, nombraEn, 0.8));
  const nombres = ['1 CONSULTAS', '2 PROPUESTA', `3 VOTACIÓN (176)`, '4 NOMBRAMIENTO'];
  const desde = [0, propEn, progEn, nombraEn];
  const entra = eo(t, desde[paso], 0.3);
  const bob = Math.sin(t * 3) * 6;
  const pts = React.useMemo(() => puntosHemiciclo(350, 10, 340), []);
  const llena = Math.round(eo(t, votaEn, Math.max(0.6, cifraEn - votaEn)) * 176);
  const seg = eo(t, segEn, 0.4);
  const si = eo(t, segEn + 0.5, 1.0);
  const no = eo(t, masEn, 0.8);
  const pasa = eo(t, presEn, 0.5);
  return (
    <Lienzo>
      <line x1={150} y1={520} x2={840} y2={520} stroke={C.tinta} strokeWidth={12} strokeLinecap="round" />
      <line x1={150} y1={520} x2={x} y2={520} stroke={C.turquesa} strokeWidth={12} strokeLinecap="round" />
      {xs.map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy={520} r={i === paso ? 40 + Math.sin(t * 4) * 4 : 34} fill={i <= paso ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={8} />
          <Tx x={cx} y={540} s={52}>{i + 1}</Tx>
        </g>
      ))}
      <g transform={`translate(${Math.min(820, Math.max(170, x))} ${440 + bob})`}>
        <rect x={-130} y={-42} width={260} height={74} rx={18} fill={C.tinta} />
        <path d="M-18 30 L0 52 L18 30 Z" fill={C.tinta} />
        <Tx x={0} y={12} s={38} c={C.crema}>CANDIDATO</Tx>
      </g>
      <g opacity={entra} transform={`translate(0 ${30 * (1 - entra)})`}>
        <Tx x={500} y={655} s={paso === 3 ? 72 : 80}>{nombres[paso]}</Tx>
      </g>
      {paso === 0 ? (
        <g>
          <circle cx={500} cy={790} r={70 + Math.sin(t * 3) * 4} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
          <Tx x={500} y={810} s={52}>REY</Tx>
          {[0, 1, 2, 3, 4].map((i) => {
            const k = eo(t, gruposEn - 0.6 + i * 0.3, 0.4);
            const gx = 160 + i * 170, on = Math.floor(t * 1.6) % 5 === i;
            return (
              <g key={i} opacity={k} transform={`translate(${gx} ${1010 - (on ? 22 : 0)})`}>
                <circle cx={0} cy={-55} r={34} fill={on ? C.turquesa : C.crema} stroke={C.tinta} strokeWidth={8} />
                <path d="M-60 60 Q-60 -12 0 -12 Q60 -12 60 60 Z" fill={on ? C.turquesa : C.crema} stroke={C.tinta} strokeWidth={8} />
                <path d={`M${(500 - gx) * 0.2} -120 L${(500 - gx) * 0.55} -200`} stroke={C.tinta} strokeWidth={7} strokeDasharray="14 16" strokeDashoffset={-t * 50} />
              </g>
            );
          })}
          <Tx x={500} y={1120} s={40} f={F.texto}>Grupos con escaños</Tx>
        </g>
      ) : null}
      {paso === 1 ? (
        <g transform={`translate(0 ${bob})`}>
          {[{y: 700, a: 'REY', c: C.mostaza}, {y: 850, a: 'PRESIDENCIA DEL CONGRESO', c: C.crema}, {y: 1000, a: 'CANDIDATO', c: C.turquesa}].map((c, i) => {
            const k = i === 0 ? 1 : i === 1 ? pasa : eo(t, presEn + 1.0, 0.4);
            return (
              <g key={c.a} opacity={0.25 + 0.75 * k}>
                <rect x={130} y={c.y} width={740} height={100} rx={24} fill={c.c} stroke={C.tinta} strokeWidth={8} />
                <Tx x={500} y={c.y + 66} s={42}>{c.a}</Tx>
                {i < 2 ? <path d={`M500 ${c.y + 108} v32 m-18 -18 l18 20 l18 -20`} fill="none" stroke={C.tinta} strokeWidth={9} /> : null}
              </g>
            );
          })}
        </g>
      ) : null}
      {paso === 2 ? (
        <g>
          <g opacity={1 - seg}>
            {pts.map((p, i) => (
              <circle key={i} cx={500 + p.x} cy={1060 + p.y} r={i < llena ? 11 : 9} fill={i < llena ? C.turquesa : GRIS} />
            ))}
            <Tx x={500} y={1060} s={llena > 0 ? 110 : 60}>{llena > 0 ? llena : 'PROGRAMA'}</Tx>
            <g opacity={eo(t, absEn, 0.3)}><Tx x={500} y={1128} s={44} f={F.texto}>Mayoría absoluta</Tx></g>
          </g>
          <g opacity={seg}>
            <Tx x={500} y={735} s={44} f={F.texto}>2 días después</Tx>
            <rect x={230} y={1060 - 260 * si} width={200} height={260 * si} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
            <rect x={570} y={1060 - 180 * no} width={200} height={180 * no} fill={GRIS} stroke={C.tinta} strokeWidth={8} />
            <Tx x={330} y={1130} s={60}>SÍ</Tx>
            <Tx x={670} y={1130} s={60}>NO</Tx>
            <g opacity={no} transform={`translate(0 ${bob})`}><Tx x={500} y={960} s={110}>&gt;</Tx></g>
          </g>
        </g>
      ) : null}
      {paso === 3 ? (
        <g transform={`translate(0 ${bob})`}>
          <circle cx={500} cy={900} r={190 * eo(t, nombraEn, 0.5)} fill={C.mostaza} stroke={C.tinta} strokeWidth={10} />
          <path d="M405 905 l65 65 l130 -140" fill="none" stroke={C.tinta} strokeWidth={34} strokeLinecap="round" strokeDasharray={400} strokeDashoffset={400 * (1 - eo(t, nombraEn + 0.2, 0.6))} />
        </g>
      ) : null}
      <Tx x={950} y={350} s={36} f={F.texto} a="end">CE, art. 99</Tx>
    </Lienzo>
  );
};

/** Documento «PROPUESTA» con dos firmas; la responsabilidad (mochila) pasa a la segunda. */
const Firma127: React.FC<{reyEn: number; respEn: number; presEn: number}> = ({reyEn, respEn, presEn}) => {
  const t = usa();
  const f1 = eo(t, reyEn, 0.9);
  const f2 = eo(t, presEn, 0.9);
  const m = eo(t, respEn, 1.0);
  const bob = Math.sin(t * 3) * 6;
  const garabato = 'c30 -70 55 -60 50 -5 c-5 45 30 20 55 -20 c25 -40 40 -20 30 15 c-10 30 30 15 55 -10 c20 -20 45 -5 80 -15';
  return (
    <Lienzo>
      <g transform={`translate(0 ${Math.sin(t * 2) * 5})`}>
        <rect x={130} y={560} width={600} height={580} rx={22} fill={C.crema} stroke={C.tinta} strokeWidth={8} />
        <Tx x={430} y={650} s={66}>PROPUESTA</Tx>
        {[0, 1, 2].map((i) => <path key={i} d={`M200 ${700 + i * 40} h${460 * eo(t, 0.1 + i * 0.35, 0.6)}`} stroke={GRIS} strokeWidth={14} strokeLinecap="round" />)}
        <path d={`M250 885 ${garabato}`} fill="none" stroke={C.tinta} strokeWidth={8} strokeDasharray={700} strokeDashoffset={700 * (1 - f1)} />
        <path d="M200 910 H660" stroke={C.tinta} strokeWidth={5} />
        <Tx x={430} y={956} s={42}>REY</Tx>
        <path d={`M250 1045 ${garabato}`} fill="none" stroke={C.turquesa} strokeWidth={9} strokeDasharray={700} strokeDashoffset={700 * (1 - f2)} />
        <path d="M200 1070 H660" stroke={C.tinta} strokeWidth={5} />
        <Tx x={430} y={1116} s={34}>PRESIDENCIA DEL CONGRESO</Tx>
      </g>
      <g transform={`translate(830 ${850 + 170 * m + bob}) rotate(${Math.sin(t * 4) * 4})`}>
        <path d="M-35 -90 q0 -55 35 -55 q35 0 35 55" fill="none" stroke={C.tinta} strokeWidth={12} />
        <rect x={-95} y={-100} width={190} height={210} rx={60} fill={C.mostaza} stroke={C.tinta} strokeWidth={8} />
        <rect x={-60} y={10} width={120} height={75} rx={18} fill={C.crema} stroke={C.tinta} strokeWidth={6} />
        <Tx x={0} y={-30} s={28}>RESPONDE</Tx>
      </g>
    </Lienzo>
  );
};

/** Sin fecha para proponer; reloj de dos meses que arranca con la 1.ª votación. */
const Plazo127: React.FC<{votoEn: number; sinEn: number; agotaEn: number; elecEn: number}> = ({votoEn, sinEn, agotaEn, elecEn}) => {
  const t = usa();
  const g = eo(t, votoEn - 0.2, 0.4);
  // Avanza con el voto, vuelve a 0 y se para sin candidato; al agotarse el plazo da la vuelta entera
  const ang = 60 * interpolate(t, [votoEn + 0.2, sinEn], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * (1 - eo(t, sinEn, 0.4)) + 360 * interpolate(t, [agotaEn, elecEn], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const e = eo(t, elecEn, 0.35);
  const no = eo(t, sinEn, 0.3) * (1 - eo(t, agotaEn - 0.6, 0.3));
  const rad = (a: number) => ((a - 90) * Math.PI) / 180;
  const cx = 500, cy = 850, r = 215;
  const arco = Math.min(359.9, ang);
  return (
    <Lienzo>
      <g opacity={1 - g}>
        <line x1={140} y1={520} x2={860} y2={520} stroke={C.tinta} strokeWidth={10} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={150 + i * 233} cy={520} r={30} fill={i === 0 ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={8} />)}
        <g transform={`translate(${240 + Math.sin(t * 4) * 22} 520)`}>
          <rect x={-90} y={-36} width={180} height={72} rx={18} fill={C.tinta} />
          <Tx x={0} y={10} s={25} c={C.crema}>CANDIDATO</Tx>
        </g>
      </g>
      <circle cx={cx} cy={cy} r={r * (1 + 0.025 * Math.sin(t * 4) * (1 - g))} fill={C.crema} stroke={C.tinta} strokeWidth={14} />
      {ang > 0.5 ? <path d={`M${cx} ${cy} L${cx} ${cy - r + 14} A${r - 14} ${r - 14} 0 ${arco > 180 ? 1 : 0} 1 ${cx + (r - 14) * Math.cos(rad(arco))} ${cy + (r - 14) * Math.sin(rad(arco))} Z`} fill={C.mostaza} /> : null}
      {Array.from({length: 12}).map((_, i) => <line key={i} x1={cx + (r - 40) * Math.cos(rad(i * 30))} y1={cy + (r - 40) * Math.sin(rad(i * 30))} x2={cx + (r - 14) * Math.cos(rad(i * 30))} y2={cy + (r - 14) * Math.sin(rad(i * 30))} stroke={C.tinta} strokeWidth={8} />)}
      <line x1={cx} y1={cy} x2={cx + 160 * Math.cos(rad(ang))} y2={cy + 160 * Math.sin(rad(ang))} stroke={C.tinta} strokeWidth={16} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={20} fill={C.tinta} />
      <g opacity={Math.max(1 - g, no) * (0.7 + 0.3 * Math.sin(t * 5))}>
        <rect x={775} y={780} width={38} height={140} rx={8} fill={C.tinta} />
        <rect x={835} y={780} width={38} height={140} rx={8} fill={C.tinta} />
      </g>
      <g opacity={g} transform={`translate(820 ${interpolate(g, [0, 1], [560, 690]) + Math.sin(t * 3) * 7})`}>
        <rect x={-85} y={-70} width={170} height={150} rx={16} fill={C.turquesa} stroke={C.tinta} strokeWidth={8} />
        <Tx x={0} y={20} s={36}>VOTO 1</Tx>
        <path d="M-85 -60 l170 130 M85 -60 l-170 130" stroke={C.teja} strokeWidth={18} strokeLinecap="round" opacity={no} />
      </g>
      <g opacity={e} transform={`translate(500 ${1085}) scale(${0.85 + 0.15 * e})`}>
        <rect x={-380} y={-50} width={760} height={100} rx={20} fill={C.tinta} />
        <Tx x={0} y={18} s={50} c={C.crema}>NUEVAS ELECCIONES</Tx>
      </g>
      <Tx x={60} y={680} s={36} f={F.texto} a="start">CE, art. 99.5</Tx>
    </Lienzo>
  );
};

/** Dos botones: DIRECTO / MAÑANA, con foco que alterna. */
const Botones127: React.FC<{dirEn: number; manEn: number}> = ({dirEn, manEn}) => {
  const t = usa();
  return (
    <Lienzo>
      {[{x: 90, n: 'DIRECTO', a: dirEn}, {x: 520, n: 'MAÑANA', a: manEn}].map((b, i) => {
        const k = eo(t, b.a - 0.3, 0.4);
        const on = t >= manEn ? (t - manEn) % 1 < 0.5 === (i === 1) : i === 0;
        return (
          <g key={b.n} opacity={k} transform={`translate(0 ${40 * (1 - k) + (on ? -10 : 0)})`}>
            <rect x={b.x} y={1140 - 100} width={400} height={104} rx={52} fill={on ? C.mostaza : C.crema} stroke={C.tinta} strokeWidth={8} />
            <Tx x={b.x + 200} y={1112} s={58}>{b.n}</Tx>
          </g>
        );
      })}
    </Lienzo>
  );
};

export const REGISTRO_R127 = {rey127: Rey127, puerta127: Puerta127, congreso127: Congreso127, camino127: Camino127, firma127: Firma127, plazo127: Plazo127, botones127: Botones127};
