// Areas of care: soft "clay" spot illustrations, one per service. No text baked in.
// Shapes use layered gradients, a soft drop shadow and highlights instead of outlines.
// Gentle motion uses the .a-* classes in globals.css and stops under reduced motion.

type P = { className?: string };

const R = (id: string, a: string, b: string, c: string) => (
  <radialGradient id={id} cx="35%" cy="28%" r="80%"><stop offset="0" stopColor={a} /><stop offset=".55" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>
);

export function CareDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ca-rose-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF6F6" /><stop offset="1" stopColor="#FAD3D8" /></linearGradient>
        <linearGradient id="ca-teal-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F0FCFC" /><stop offset="1" stopColor="#BFEAE9" /></linearGradient>
        <linearGradient id="ca-sand-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFAF3" /><stop offset="1" stopColor="#F3E1CA" /></linearGradient>
        {R("ca-rose", "#FFE9EC", "#EBA3AD", "#B9606E")}
        {R("ca-rose-l", "#FFF6F7", "#F8C9CF", "#E29AA4")}
        {R("ca-teal", "#E3FAF9", "#6CCBCA", "#0B8A8A")}
        {R("ca-teal-d", "#7CD3D2", "#138E8E", "#045757")}
        {R("ca-sand", "#FFFBF4", "#F1D7B4", "#D4A975")}
        {R("ca-skin", "#FBE3D5", "#EDBFA4", "#C98C6E")}
        {R("ca-white", "#FFFFFF", "#F3F6F6", "#D5E0E0")}
        {R("ca-plum", "#9A5563", "#6E2F3C", "#4A1C26")}
        {R("ca-gold", "#FFF1CF", "#F2C66E", "#C98F2E")}
        <linearGradient id="ca-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E3C3C" /><stop offset="1" stopColor="#062626" /></linearGradient>
        <linearGradient id="ca-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3C4" stopOpacity=".9" /><stop offset="1" stopColor="#FFF3C4" stopOpacity="0" /></linearGradient>
        <filter id="ca-ds" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#023E3E" floodOpacity=".18" /></filter>
        <filter id="ca-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
    </svg>
  );
}

const Sparkle = ({ x, y, s = 1, d = 0, c = "#E0B06A" }: { x: number; y: number; s?: number; d?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path className="a-twinkle" style={{ animationDelay: `${d}s` }} d="M0 -10 C1.5 -2 2 -1.5 10 0 C2 1.5 1.5 2 0 10 C-1.5 2 -2 1.5 -10 0 C-2 -1.5 -1.5 -2 0 -10 Z" fill={c} /></g>
);
const Floor = ({ x = 200, y = 212, rx = 110 }: { x?: number; y?: number; rx?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.11} fill="#023E3E" opacity=".1" filter="url(#ca-blur)" />;
const Hi = ({ x, y, rx, ry, r = 0, o = 0.55 }: { x: number; y: number; rx: number; ry: number; r?: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" opacity={o} transform={`rotate(${r} ${x} ${y})`} />;

const Frame = ({ bg, children, className, blobs = "#fff" }: { bg: string; children: React.ReactNode; className?: string; blobs?: string }) => (
  <svg viewBox="0 0 400 240" className={className} fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="240" fill={`url(#${bg})`} />
    <path d="M-20 170 C60 140 120 200 210 178 S350 130 420 160 V260 H-20 Z" fill={blobs} opacity=".45" />
    <circle cx="340" cy="44" r="58" fill={blobs} opacity=".35" />
    <circle cx="40" cy="60" r="26" fill={blobs} opacity=".3" />
    {children}
  </svg>
);

export const careArt: Record<string, (p: P) => React.ReactElement> = {
  /* Fertility: an egg cell with its corona, two swimmers approaching */
  seed: ({ className }) => (
    <Frame bg="ca-rose-bg" className={className}>
      <Floor y={214} rx={90} />
      <g filter="url(#ca-ds)">
        {Array.from({ length: 22 }).map((_, i) => {
          const a = (i / 22) * Math.PI * 2;
          return <circle key={i} cx={200 + Math.cos(a) * 74} cy={124 + Math.sin(a) * 74} r={9 + (i % 3) * 2} fill="url(#ca-sand)" />;
        })}
        <circle cx="200" cy="124" r="64" fill="#FFF3F4" opacity=".9" />
        <circle cx="200" cy="124" r="54" fill="url(#ca-rose)" />
        <circle cx="214" cy="134" r="16" fill="#B9606E" opacity=".55" />
        <Hi x={180} y={100} rx={20} ry={11} r={-30} />
      </g>
      <g className="a-float">
        {[[60, 70, 18], [72, 176, -14]].map(([x, y, rot], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path d="M0 0 C-14 -4 -26 6 -42 0 S-62 -6 -70 0" stroke="#B9606E" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="6" cy="0" rx="9" ry="6.5" fill="url(#ca-white)" />
          </g>
        ))}
      </g>
      <Sparkle x={336} y={70} d={0.4} /><Sparkle x={312} y={186} s={0.6} d={1.2} />
    </Frame>
  ),

  /* Planning: a desk calendar with a marked day and a sprouting pot */
  calendar: ({ className }) => (
    <Frame bg="ca-teal-bg" className={className}>
      <Floor y={208} rx={120} />
      <g filter="url(#ca-ds)">
        <rect x="104" y="52" width="164" height="148" rx="22" fill="url(#ca-white)" />
        <path d="M104 74 a22 22 0 0 1 22 -22 h120 a22 22 0 0 1 22 22 v16 H104 Z" fill="url(#ca-teal)" />
        {[140, 232].map((x) => <rect key={x} x={x - 5} y="40" width="10" height="28" rx="5" fill="url(#ca-teal-d)" />)}
        {Array.from({ length: 15 }).map((_, i) => {
          const x = 128 + (i % 5) * 29, y = 112 + Math.floor(i / 5) * 28;
          return i === 7 ? (
            <g key={i}><circle cx={x} cy={y} r="13" fill="url(#ca-rose)" /><path d={`M${x} ${y + 5} c-7 -5 -8 -11 -3 -12 c2 0 3 1 3 3 c0 -2 1 -3 3 -3 c5 1 4 7 -3 12z`} fill="#fff" /></g>
          ) : <rect key={i} x={x - 8} y={y - 6} width="16" height="12" rx="4" fill={i < 7 ? "#CFEDEC" : "#E9F3F3"} />;
        })}
      </g>
      <g filter="url(#ca-ds)">
        <path d="M282 172 h52 l-6 38 h-40 z" fill="url(#ca-sand)" />
        <rect x="278" y="164" width="60" height="12" rx="6" fill="url(#ca-sand)" />
      </g>
      <g className="a-rock" style={{ transformOrigin: "308px 164px", transformBox: "view-box" }}>
        <path d="M308 164 V118" stroke="#2F8F5B" strokeWidth="4" strokeLinecap="round" />
        <path d="M308 138 C290 136 280 122 282 108 C298 108 308 122 308 138 Z" fill="#5DBB8A" />
        <path d="M308 126 C324 124 334 110 332 96 C316 96 306 110 308 126 Z" fill="#7FD3A6" />
      </g>
      <Sparkle x={72} y={96} d={0.2} /><Sparkle x={360} y={92} s={0.6} d={1} />
    </Frame>
  ),

  /* Pregnancy check-ups: a scan monitor showing a curled baby, with a stethoscope */
  bump: ({ className }) => (
    <Frame bg="ca-sand-bg" className={className}>
      <Floor y={212} rx={130} />
      <g filter="url(#ca-ds)">
        <rect x="186" y="176" width="28" height="26" rx="4" fill="url(#ca-white)" />
        <rect x="150" y="198" width="100" height="12" rx="6" fill="url(#ca-white)" />
        <rect x="92" y="38" width="216" height="146" rx="22" fill="url(#ca-white)" />
        <rect x="106" y="52" width="188" height="118" rx="14" fill="url(#ca-screen)" />
      </g>
      <path d="M200 58 L130 164 A84 84 0 0 0 270 164 Z" fill="#0F4A4A" />
      <g className="a-bob" style={{ animationDuration: "4.5s" }}>
        <circle cx="222" cy="104" r="18" fill="#BFE9E8" opacity=".95" />
        <path d="M206 116 C176 116 166 140 180 152 C194 164 230 158 236 138 C240 126 228 118 218 118" fill="#BFE9E8" opacity=".9" />
        <circle cx="200" cy="138" r="5" fill="#F4B6C6" className="a-pulse" />
      </g>
      <g filter="url(#ca-ds)">
        <path d="M330 70 C330 120 312 150 284 150" stroke="url(#ca-rose)" strokeWidth="7" strokeLinecap="round" />
        <path d="M352 70 C352 130 330 168 296 176" stroke="url(#ca-rose)" strokeWidth="7" strokeLinecap="round" />
        <circle cx="330" cy="64" r="7" fill="#B9606E" /><circle cx="352" cy="64" r="7" fill="#B9606E" />
        <circle cx="290" cy="176" r="18" fill="url(#ca-white)" /><circle cx="290" cy="176" r="10" fill="url(#ca-rose-l)" />
      </g>
      <Sparkle x={64} y={84} d={0.6} />
    </Frame>
  ),

  /* High-risk pregnancy: a protected heart with a steady trace */
  heartbeat: ({ className }) => (
    <Frame bg="ca-rose-bg" className={className}>
      <Floor y={214} rx={110} />
      <g filter="url(#ca-ds)">
        <rect x="60" y="120" width="280" height="70" rx="20" fill="url(#ca-white)" />
      </g>
      <path d="M78 156 H150 l10 -24 l14 44 l12 -36 l8 16 H322" stroke="#E5ECEC" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M78 156 H150 l10 -24 l14 44 l12 -36 l8 16 H322" stroke="#0B8A8A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="a-draw" />
      <g className="a-pulse" style={{ transformOrigin: "200px 92px", transformBox: "view-box" }}>
        <g filter="url(#ca-ds)">
          <path d="M200 132 C150 100 140 66 162 50 C180 38 196 48 200 62 C204 48 220 38 238 50 C260 66 250 100 200 132 Z" fill="url(#ca-rose)" />
          <Hi x={174} y={62} rx={11} ry={6} r={-35} />
        </g>
      </g>
      <g filter="url(#ca-ds)" transform="translate(300 52)">
        <path d="M0 -24 L22 -16 V4 C22 18 12 26 0 30 C-12 26 -22 18 -22 4 V-16 Z" fill="url(#ca-teal)" />
        <path d="M-8 2 L-2 8 L10 -6" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Sparkle x={96} y={72} s={0.8} d={0.3} />
    </Frame>
  ),

  /* Painless delivery: a swaddled newborn asleep on a cloud */
  cradle: ({ className }) => (
    <Frame bg="ca-teal-bg" className={className}>
      <Floor y={214} rx={120} />
      <g className="a-bob" style={{ animationDuration: "5s" }}>
        <g filter="url(#ca-ds)">
          <path d="M90 186 C70 186 64 160 84 152 C80 128 112 118 126 132 C136 106 176 104 186 128 C200 112 232 114 238 138 C256 126 286 134 284 156 C308 154 318 184 296 188 Z" fill="url(#ca-white)" />
        </g>
        <g filter="url(#ca-ds)">
          <path d="M136 150 C136 118 168 104 204 104 C248 104 272 122 272 146 C272 168 248 176 204 176 C164 176 136 170 136 150 Z" fill="url(#ca-sand)" />
          <path d="M150 146 C170 132 212 128 262 142" stroke="#D4A975" strokeWidth="3" strokeLinecap="round" opacity=".7" />
          <circle cx="160" cy="132" r="28" fill="url(#ca-skin)" />
          <path d="M136 126 C138 102 178 96 190 118 C176 108 152 110 136 126 Z" fill="url(#ca-teal)" />
          <path d="M148 136 q5 4 10 0 M164 136 q5 4 10 0" stroke="#7A4A3A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="150" cy="146" r="5" fill="#F4A9B4" opacity=".7" />
          <Hi x={232} y={118} rx={22} ry={7} r={-8} o={0.6} />
        </g>
      </g>
      <g className="a-float"><path d="M318 62 a22 22 0 1 0 22 30 a18 18 0 1 1 -22 -30 Z" fill="url(#ca-gold)" /></g>
      <Sparkle x={80} y={70} d={0.2} /><Sparkle x={270} y={60} s={0.6} d={1.1} /><Sparkle x={356} y={150} s={0.5} d={1.8} />
    </Frame>
  ),

  /* After the birth: mother holding her baby close */
  mother: ({ className }) => (
    <Frame bg="ca-sand-bg" className={className}>
      <Floor y={226} rx={110} />
      <g filter="url(#ca-ds)">
        <path d="M130 240 C130 176 160 150 200 150 C240 150 270 176 270 240 Z" fill="url(#ca-teal)" />
        <path d="M176 70 C150 70 142 98 146 122 C150 150 160 168 168 176 L232 176 C240 160 250 140 252 116 C254 88 236 64 200 62 C190 62 182 66 176 70 Z" fill="url(#ca-plum)" />
        <circle cx="200" cy="108" r="34" fill="url(#ca-skin)" />
        <path d="M168 96 C176 70 220 64 234 92 C214 82 190 84 168 96 Z" fill="url(#ca-plum)" />
        <path d="M184 112 q5 4 10 0 M206 112 q5 4 10 0" stroke="#7A4A3A" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M194 126 q6 5 12 0" stroke="#B9606E" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="190" y="138" width="20" height="16" rx="6" fill="url(#ca-skin)" />
      </g>
      <g filter="url(#ca-ds)">
        <ellipse cx="206" cy="194" rx="58" ry="28" fill="url(#ca-white)" />
        <circle cx="168" cy="186" r="20" fill="url(#ca-skin)" />
        <path d="M160 186 q4 3 8 0" stroke="#7A4A3A" strokeWidth="2" strokeLinecap="round" />
        <path d="M150 204 C180 222 236 222 268 196" stroke="url(#ca-skin)" strokeWidth="16" strokeLinecap="round" />
      </g>
      <g className="a-float"><path d="M300 74 c-10 -8 -12 -18 -4 -20 c4 -1 6 2 6 5 c0 -3 2 -6 6 -5 c8 2 6 12 -8 20z" fill="url(#ca-rose)" transform="translate(0 0)" /></g>
      <Sparkle x={96} y={80} d={0.4} /><Sparkle x={330} y={130} s={0.6} d={1.3} />
    </Frame>
  ),

  /* Care after a loss: cupped hands holding a new sprout */
  leaf: ({ className }) => (
    <Frame bg="ca-rose-bg" className={className}>
      <Floor y={214} rx={110} />
      <g className="a-grow" style={{ transformOrigin: "200px 150px", transformBox: "view-box", animationDuration: "7s" }}>
        <path d="M200 150 V92" stroke="#2F8F5B" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M200 118 C176 118 160 98 162 76 C186 76 200 96 200 118 Z" fill="#5DBB8A" />
        <path d="M200 104 C222 102 238 82 236 60 C212 60 198 82 200 104 Z" fill="#8ADBB0" />
        <path d="M200 104 L222 72" stroke="#fff" strokeWidth="1.5" opacity=".6" strokeLinecap="round" />
      </g>
      <g filter="url(#ca-ds)">
        <path d="M110 140 C110 186 150 204 196 204 C200 204 202 200 200 196 C170 186 150 166 148 140 C146 128 110 126 110 140 Z" fill="url(#ca-skin)" />
        <path d="M290 140 C290 186 250 204 204 204 C200 204 198 200 200 196 C230 186 250 166 252 140 C254 128 290 126 290 140 Z" fill="url(#ca-skin)" />
        <ellipse cx="200" cy="150" rx="54" ry="12" fill="#8A5A3C" opacity=".9" />
        <Hi x={126} y={150} rx={6} ry={16} r={-12} o={0.4} />
      </g>
      <g className="a-fall" style={{ animationDuration: "9s" }}><ellipse cx="300" cy="60" rx="8" ry="5" fill="url(#ca-rose)" /></g>
      <Sparkle x={86} y={78} d={0.5} /><Sparkle x={322} y={120} s={0.6} d={1.4} />
    </Frame>
  ),

  /* Fibroids: a soft clay womb with two smooth rounded growths and a hot-water bottle */
  fibroid: ({ className }) => (
    <Frame bg="ca-rose-bg" className={className}>
      <Floor y={214} rx={110} />
      <g filter="url(#ca-ds)">
        <path d="M112 78 C136 70 150 88 164 92 H236 C250 88 264 70 288 78 C300 82 298 96 284 98 C266 100 256 106 252 116 C252 170 232 196 200 196 C168 196 148 170 148 116 C144 106 134 100 116 98 C102 96 100 82 112 78 Z" fill="url(#ca-rose-l)" />
        <path d="M168 104 H232 C232 150 220 176 200 176 C180 176 168 150 168 104 Z" fill="#F3B6BF" opacity=".7" />
        <circle cx="240" cy="128" r="24" fill="url(#ca-rose)" />
        <circle cx="178" cy="158" r="15" fill="url(#ca-rose)" />
        <Hi x={232} y={118} rx={8} ry={5} r={-30} />
        <Hi x={174} y={152} rx={5} ry={3} r={-30} />
        <Hi x={130} y={84} rx={10} ry={4} r={-10} o={0.5} />
        <path d="M200 196 V214" stroke="#E29AA4" strokeWidth="14" strokeLinecap="round" />
      </g>
      <g filter="url(#ca-ds)" transform="translate(300 150) rotate(12)">
        <rect x="-26" y="-34" width="52" height="66" rx="20" fill="url(#ca-teal)" />
        <rect x="-8" y="-46" width="16" height="14" rx="4" fill="url(#ca-teal-d)" />
        <path d="M-14 -10 H14 M-14 2 H14 M-14 14 H14" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".55" />
      </g>
      <Sparkle x={74} y={150} s={0.7} d={0.6} /><Sparkle x={340} y={60} d={1.3} />
    </Frame>
  ),

  /* Endometriosis: a calm pelvis outline with small scattered patches and a guiding lens */
  bloom: ({ className }) => (
    <Frame bg="ca-teal-bg" className={className}>
      <Floor y={214} rx={120} />
      <g filter="url(#ca-ds)">
        <path d="M200 86 C240 86 262 100 290 94 C318 90 330 112 320 136 C310 160 290 172 262 176 C246 190 226 200 200 200 C174 200 154 190 138 176 C110 172 90 160 80 136 C70 112 82 90 110 94 C138 100 160 86 200 86 Z" fill="url(#ca-white)" />
        <path d="M150 120 C170 104 230 104 250 120 C258 150 236 176 200 176 C164 176 142 150 150 120 Z" fill="url(#ca-rose-l)" />
        <ellipse cx="200" cy="140" rx="22" ry="20" fill="url(#ca-rose)" />
        <Hi x={192} y={132} rx={7} ry={4} r={-25} />
      </g>
      {[[126, 132, 6], [272, 128, 7], [168, 178, 5], [236, 182, 5.5], [110, 112, 4], [292, 152, 4.5]].map(([x, y, r], i) => (
        <g key={i}><circle cx={x} cy={y} r={r + 4} fill="#B9606E" opacity=".14" /><circle cx={x} cy={y} r={r} fill="url(#ca-plum)" opacity=".85" /></g>
      ))}
      <g filter="url(#ca-ds)" transform="translate(320 66)">
        <circle r="24" fill="#fff" />
        <circle r="17" fill="#E3FAF9" stroke="url(#ca-teal-d)" strokeWidth="5" />
        <path d="M16 16 L34 34" stroke="url(#ca-teal-d)" strokeWidth="9" strokeLinecap="round" />
        <Hi x={-6} y={-7} rx={6} ry={3} r={-35} o={0.8} />
      </g>
      <Sparkle x={70} y={60} d={0.3} /><Sparkle x={86} y={190} s={0.6} d={1.1} />
    </Frame>
  ),

  /* PCOS and periods: a cycle ring with a travelling drop */
  cycle: ({ className }) => (
    <Frame bg="ca-teal-bg" className={className}>
      <Floor y={214} rx={100} />
      <g filter="url(#ca-ds)">
        <circle cx="200" cy="122" r="74" fill="url(#ca-white)" />
        <circle cx="200" cy="122" r="50" fill="#F2F8F8" />
      </g>
      {[["#EBA3AD", 0], ["#F1D7B4", 90], ["#6CCBCA", 180], ["#A9DCC6", 270]].map(([c, a]) => (
        <path key={a as number} d="M200 60 A62 62 0 0 1 262 122" stroke={c as string} strokeWidth="18" strokeLinecap="round" transform={`rotate(${a} 200 122)`} pathLength={1} strokeDasharray=".86 .14" />
      ))}
      <g filter="url(#ca-ds)">
        <path d="M200 96 C188 112 182 122 182 132 a18 18 0 0 0 36 0 C218 122 212 112 200 96 Z" fill="url(#ca-rose)" />
        <Hi x={193} y={126} rx={4} ry={8} r={-10} />
      </g>
      <g className="a-orbit" style={{ transformOrigin: "200px 122px" }}>
        <circle cx="200" cy="60" r="11" fill="#fff" />
        <circle cx="200" cy="60" r="6" fill="url(#ca-rose)" />
      </g>
      <Sparkle x={84} y={70} d={0.2} /><Sparkle x={322} y={170} s={0.6} d={1} />
    </Frame>
  ),

  /* Laparoscopic surgery: three small ports and slim instruments over the abdomen */
  scope: ({ className }) => (
    <Frame bg="ca-sand-bg" className={className}>
      <g filter="url(#ca-ds)">
        <path d="M30 240 C40 170 110 140 200 140 C290 140 360 170 370 240 Z" fill="url(#ca-skin)" />
        <Hi x={140} y={162} rx={40} ry={8} r={-12} o={0.35} />
      </g>
      {[[140, 168], [200, 156], [262, 168]].map(([x, y]) => (
        <g key={x}><ellipse cx={x} cy={y} rx="11" ry="5" fill="#fff" /><ellipse cx={x} cy={y} rx="6" ry="2.6" fill="#A86A55" /></g>
      ))}
      <g className="a-slide" style={{ animationDuration: "5s" }}>
        <g filter="url(#ca-ds)">
          <path d="M140 166 L92 46" stroke="url(#ca-white)" strokeWidth="9" strokeLinecap="round" />
          <rect x="74" y="26" width="30" height="20" rx="8" fill="url(#ca-teal)" transform="rotate(-22 89 36)" />
        </g>
      </g>
      <g filter="url(#ca-ds)">
        <path d="M200 154 L200 40" stroke="url(#ca-white)" strokeWidth="11" strokeLinecap="round" />
        <rect x="184" y="22" width="32" height="26" rx="9" fill="url(#ca-teal-d)" />
        <circle cx="200" cy="35" r="5" fill="#BFF3F2" />
      </g>
      <g filter="url(#ca-ds)">
        <path d="M262 166 L316 50" stroke="url(#ca-white)" strokeWidth="9" strokeLinecap="round" />
        <path d="M312 52 l18 -22 M320 58 l26 -14" stroke="url(#ca-rose)" strokeWidth="8" strokeLinecap="round" />
      </g>
      <Sparkle x={52} y={96} s={0.7} d={0.4} /><Sparkle x={356} y={110} s={0.6} d={1.2} />
    </Frame>
  ),

  /* Hysteroscopy: a thin camera lighting up the inside of the womb */
  lens: ({ className }) => (
    <Frame bg="ca-rose-bg" className={className}>
      <Floor y={220} rx={100} />
      <g filter="url(#ca-ds)">
        <path d="M200 196 C178 196 170 178 166 160 C150 150 128 132 128 96 C128 66 156 50 200 50 C244 50 272 66 272 96 C272 132 250 150 234 160 C230 178 222 196 200 196 Z" fill="url(#ca-rose)" />
        <path d="M200 176 C186 150 168 120 166 96 C180 82 220 82 234 96 C232 120 214 150 200 176 Z" fill="#7E2F3E" opacity=".9" />
        <path d="M128 96 C108 94 92 84 82 70" stroke="#EBA3AD" strokeWidth="8" strokeLinecap="round" />
        <path d="M272 96 C292 94 308 84 318 70" stroke="#EBA3AD" strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="72" cy="70" rx="16" ry="12" fill="url(#ca-sand)" /><ellipse cx="328" cy="70" rx="16" ry="12" fill="url(#ca-sand)" />
        <Hi x={156} y={70} rx={18} ry={7} r={-20} o={0.4} />
      </g>
      <path d="M200 98 L176 160 H224 Z" fill="url(#ca-beam)" transform="rotate(180 200 129)" className="a-blink" style={{ animationDuration: "3s" }} />
      <circle cx="212" cy="104" r="6" fill="#F8C9CF" />
      <g filter="url(#ca-ds)">
        <path d="M200 240 V158" stroke="url(#ca-white)" strokeWidth="9" strokeLinecap="round" />
        <circle cx="200" cy="156" r="6" fill="#FFF3C4" />
      </g>
      <Sparkle x={352} y={150} s={0.6} d={0.8} />
    </Frame>
  ),

  /* Robot-assisted surgery: a jointed arm with a fine instrument */
  robot: ({ className }) => (
    <Frame bg="ca-teal-bg" className={className}>
      <Floor y={214} rx={130} />
      <g filter="url(#ca-ds)">
        <rect x="60" y="176" width="110" height="34" rx="14" fill="url(#ca-white)" />
        <rect x="96" y="120" width="38" height="64" rx="12" fill="url(#ca-white)" />
      </g>
      <g className="a-rock" style={{ transformOrigin: "115px 120px", transformBox: "view-box", animationDuration: "7s" }}>
        <g filter="url(#ca-ds)">
          <path d="M115 120 L190 64" stroke="url(#ca-teal)" strokeWidth="26" strokeLinecap="round" />
          <circle cx="115" cy="120" r="20" fill="url(#ca-white)" /><circle cx="115" cy="120" r="8" fill="url(#ca-teal-d)" />
          <path d="M190 64 L268 112" stroke="url(#ca-teal)" strokeWidth="20" strokeLinecap="round" />
          <circle cx="190" cy="64" r="17" fill="url(#ca-white)" /><circle cx="190" cy="64" r="7" fill="url(#ca-teal-d)" />
          <path d="M268 112 L290 160" stroke="url(#ca-white)" strokeWidth="7" strokeLinecap="round" />
          <circle cx="268" cy="112" r="12" fill="url(#ca-white)" />
          <path d="M288 158 l-8 14 M292 158 l8 14" stroke="#B9606E" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
      <g filter="url(#ca-ds)"><rect x="236" y="184" width="120" height="22" rx="11" fill="url(#ca-rose-l)" /></g>
      <circle cx="296" cy="180" r="4" fill="#FFF3C4" className="a-blink" />
      <Sparkle x={330} y={64} d={0.3} /><Sparkle x={60} y={80} s={0.6} d={1.1} />
    </Frame>
  ),

  /* Family planning: a shield with a heart, pill pack and a small IUD */
  shield: ({ className }) => (
    <Frame bg="ca-sand-bg" className={className}>
      <Floor y={214} rx={130} />
      <g filter="url(#ca-ds)" transform="rotate(-10 110 150)">
        <rect x="60" y="104" width="100" height="84" rx="16" fill="url(#ca-white)" />
        {Array.from({ length: 8 }).map((_, i) => (
          <circle key={i} cx={82 + (i % 4) * 19} cy={130 + Math.floor(i / 4) * 30} r="8" fill={i < 3 ? "#E5ECEC" : "url(#ca-rose-l)"} />
        ))}
      </g>
      <g className="a-bob" style={{ animationDuration: "5s" }}>
        <g filter="url(#ca-ds)">
          <path d="M200 40 L256 60 V112 C256 152 230 178 200 190 C170 178 144 152 144 112 V60 Z" fill="url(#ca-teal)" />
          <Hi x={170} y={74} rx={12} ry={6} r={-25} o={0.45} />
          <path d="M200 144 C176 128 170 110 180 100 C188 92 198 96 200 104 C202 96 212 92 220 100 C230 110 224 128 200 144 Z" fill="#fff" />
        </g>
      </g>
      <g filter="url(#ca-ds)" transform="rotate(12 306 140)">
        <path d="M282 100 C292 108 320 108 330 100" stroke="url(#ca-gold)" strokeWidth="9" strokeLinecap="round" />
        <path d="M306 106 V168" stroke="url(#ca-gold)" strokeWidth="9" strokeLinecap="round" />
        <path d="M306 168 C306 180 296 186 290 190" stroke="#B9606E" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <Sparkle x={354} y={70} s={0.7} d={0.5} />
    </Frame>
  ),

  /* Menopause and midlife: a crescent moon, a soft cloud and a lotus */
  moon: ({ className }) => (
    <Frame bg="ca-rose-bg" className={className}>
      <Floor y={214} rx={110} />
      <g className="a-float">
        <g filter="url(#ca-ds)">
          <path d="M232 40 A64 64 0 1 0 288 132 A52 52 0 1 1 232 40 Z" fill="url(#ca-gold)" />
          <Hi x={196} y={74} rx={10} ry={18} r={20} o={0.4} />
        </g>
      </g>
      <g filter="url(#ca-ds)">
        <path d="M96 128 C80 128 76 108 92 104 C92 88 116 82 124 96 C132 82 156 86 156 104 C170 104 172 128 156 128 Z" fill="url(#ca-white)" />
      </g>
      <g filter="url(#ca-ds)" transform="translate(200 190)">
        <path d="M0 0 C-14 -18 -14 -40 0 -54 C14 -40 14 -18 0 0 Z" fill="url(#ca-rose)" />
        <path d="M0 0 C-22 -8 -38 -26 -38 -44 C-18 -40 -4 -24 0 0 Z" fill="url(#ca-rose-l)" />
        <path d="M0 0 C22 -8 38 -26 38 -44 C18 -40 4 -24 0 0 Z" fill="url(#ca-rose-l)" />
        <path d="M-50 4 C-30 -6 30 -6 50 4 C30 12 -30 12 -50 4 Z" fill="#5DBB8A" />
      </g>
      <Sparkle x={330} y={70} d={0.2} /><Sparkle x={300} y={170} s={0.6} d={0.9} /><Sparkle x={70} y={60} s={0.6} d={1.6} />
    </Frame>
  ),

  /* Screening and check-ups: a clipboard checklist, magnifier and awareness ribbon */
  steth: ({ className }) => (
    <Frame bg="ca-teal-bg" className={className}>
      <Floor y={214} rx={130} />
      <g filter="url(#ca-ds)" transform="rotate(-6 170 124)">
        <rect x="110" y="40" width="124" height="164" rx="16" fill="url(#ca-sand)" />
        <rect x="122" y="56" width="100" height="136" rx="8" fill="#fff" />
        <rect x="148" y="32" width="48" height="20" rx="8" fill="url(#ca-teal-d)" />
        {[84, 116, 148].map((y, i) => (
          <g key={y}>
            <circle cx="140" cy={y} r="9" fill={i < 2 ? "url(#ca-teal)" : "#E5ECEC"} />
            {i < 2 && <path d={`M135 ${y} l4 4 l7 -8`} stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
            <rect x="156" y={y - 4} width={i === 1 ? 40 : 52} height="8" rx="4" fill="#E5ECEC" />
          </g>
        ))}
      </g>
      <g className="a-slide" style={{ animationDuration: "6s" }}>
        <g filter="url(#ca-ds)">
          <path d="M270 140 L306 182" stroke="url(#ca-plum)" strokeWidth="14" strokeLinecap="round" />
          <circle cx="248" cy="112" r="38" fill="url(#ca-white)" />
          <circle cx="248" cy="112" r="28" fill="#DDF5F4" opacity=".9" />
          <Hi x={238} y={100} rx={10} ry={5} r={-35} o={0.9} />
        </g>
      </g>
      <g filter="url(#ca-ds)" transform="translate(330 70)">
        <path d="M0 -20 C-14 -20 -14 0 0 14 L-14 34 M0 14 L14 34 M0 14 C14 0 14 -20 0 -20" stroke="url(#ca-rose)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <Sparkle x={70} y={84} d={0.4} />
    </Frame>
  ),
};
