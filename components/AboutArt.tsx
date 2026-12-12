// About page illustrations. Static clay-style scenes (no glow, no idle motion); gradients come from CareDefs.
type P = { className?: string };
const Shadow = ({ x, y, rx }: { x: number; y: number; rx: number }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.12} fill="#023E3E" opacity=".14" filter="url(#ca-blur)" />;
const Hi = ({ x, y, rx, ry, r = 0, o = 0.5 }: { x: number; y: number; rx: number; ry: number; r?: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" opacity={o} transform={`rotate(${r} ${x} ${y})`} />;

/* ---------- Road stations: small vignettes drawn in a 100x100 box, centred at 50,50 ---------- */
export const stationArt: Record<string, React.ReactNode> = {
  meerut: (
    <g>
      <Shadow x={50} y={80} rx={30} />
      <g filter="url(#ca-ds)">
        <rect x="22" y="62" width="56" height="12" rx="3" fill="url(#ca-teal-d)" />
        <rect x="26" y="50" width="50" height="12" rx="3" fill="url(#ca-rose)" />
        <rect x="24" y="39" width="46" height="11" rx="3" fill="url(#ca-sand)" />
        <rect x="28" y="65" width="46" height="2.5" rx="1" fill="#fff" opacity=".3" />
      </g>
      <path d="M58 39 C56 22 70 16 76 26 C80 33 76 40 72 44" stroke="url(#ca-plum)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="72" cy="46" r="5" fill="url(#ca-white)" /><circle cx="72" cy="46" r="2.4" fill="url(#ca-teal)" />
    </g>
  ),
  gorakhpur: (
    <g>
      <Shadow x={50} y={78} rx={30} />
      <g filter="url(#ca-ds)">
        <rect x="18" y="40" width="64" height="22" rx="11" fill="url(#ca-white)" />
        <ellipse cx="20" cy="51" rx="6" ry="11" fill="url(#ca-sand)" />
        <ellipse cx="80" cy="51" rx="6" ry="11" fill="url(#ca-sand)" />
        <rect x="46" y="38" width="8" height="26" fill="url(#ca-rose)" />
        <path d="M46 64 l-5 14 l7-4 l2 6 l4-16 Z" fill="url(#ca-rose)" />
        <circle cx="50" cy="51" r="7" fill="url(#ca-gold)" />
      </g>
      <Hi x={34} y={45} rx={10} ry={2.5} o={0.7} />
    </g>
  ),
  puducherry: (
    <g>
      <path d="M8 74 C24 68 36 78 50 72 S76 66 92 72 V92 H8 Z" fill="url(#ca-teal)" opacity=".75" />
      <g filter="url(#ca-ds)">
        <path d="M42 72 L46 30 H54 L58 72 Z" fill="url(#ca-white)" />
        <path d="M43.5 58 H56.5 L57.2 64 H42.8 Z M44.8 44 H55.2 L55.8 50 H44.2 Z" fill="url(#ca-rose)" />
        <rect x="44" y="22" width="12" height="9" rx="2" fill="url(#ca-gold)" />
        <path d="M42 22 L50 14 L58 22 Z" fill="url(#ca-teal-d)" />
      </g>
      <path d="M14 82 q4 -3 8 0 M70 84 q4 -3 8 0" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
    </g>
  ),
  delhi: (
    <g>
      <Shadow x={50} y={80} rx={34} />
      <g filter="url(#ca-ds)">
        <rect x="20" y="36" width="60" height="42" rx="4" fill="url(#ca-white)" />
        <rect x="38" y="24" width="24" height="16" rx="3" fill="url(#ca-white)" />
        <path d="M47 27 h6 v4 h4 v6 h-4 v4 h-6 v-4 h-4 v-6 h4 Z" fill="url(#ca-rose)" />
        {[26, 40, 54, 68].map((x) => <rect key={x} x={x} y="46" width="7" height="7" rx="1.5" fill="url(#ca-teal)" />)}
        {[26, 68].map((x) => <rect key={x} x={x} y="60" width="7" height="7" rx="1.5" fill="url(#ca-teal)" />)}
        <rect x="42" y="60" width="16" height="18" rx="2" fill="url(#ca-teal-d)" />
      </g>
    </g>
  ),
  dwarka: (
    <g>
      <Shadow x={50} y={80} rx={32} />
      <g filter="url(#ca-ds)">
        <rect x="22" y="40" width="56" height="38" rx="4" fill="url(#ca-sand)" />
        <path d="M18 40 h64 l-4 10 h-56 Z" fill="url(#ca-teal)" />
        <path d="M26 40 v10 M36 40 v10 M46 40 v10 M56 40 v10 M66 40 v10 M76 40 v10" stroke="#fff" strokeWidth="3" opacity=".6" />
        <rect x="28" y="56" width="18" height="14" rx="2" fill="url(#ca-white)" />
        <rect x="54" y="56" width="16" height="22" rx="2" fill="url(#ca-teal-d)" />
        <rect x="32" y="26" width="36" height="10" rx="5" fill="url(#ca-white)" />
      </g>
      <circle cx="40" cy="31" r="2.2" fill="#00AAAA" /><rect x="45" y="29.8" width="18" height="2.4" rx="1.2" fill="#414143" opacity=".5" />
    </g>
  ),
  today: (
    <g>
      <Shadow x={50} y={82} rx={30} />
      <g filter="url(#ca-ds)">
        <rect x="30" y="66" width="40" height="12" rx="4" fill="url(#ca-teal-d)" />
        <path d="M44 66 V48 L62 34" stroke="url(#ca-white)" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="44" cy="48" r="6.5" fill="url(#ca-teal)" />
        <circle cx="62" cy="34" r="5.5" fill="url(#ca-teal)" />
        <path d="M62 34 L74 40" stroke="url(#ca-white)" strokeWidth="5" strokeLinecap="round" />
        <path d="M74 40 L80 52" stroke="#9AA9A9" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <g filter="url(#ca-ds)">
        <rect x="12" y="54" width="18" height="24" rx="2" fill="url(#ca-rose)" />
        <rect x="14" y="56" width="14" height="3" rx="1" fill="#fff" opacity=".5" />
      </g>
    </g>
  ),
};

/* ---------- Five beliefs: one scene each, 400x320 ---------- */
const Stage = ({ bg, children }: { bg: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 400 320" fill="none" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <rect width="400" height="320" rx="36" fill={`url(#${bg})`} />
    <path d="M0 250 C90 228 160 262 240 248 S350 226 400 238 V284 a36 36 0 0 1 -36 36 H36 a36 36 0 0 1 -36 -36 Z" fill="#fff" opacity=".45" />
    {children}
  </svg>
);

/* 1. A calendar with a drop: a symptom worth noticing, held under a magnifier */
function Belief1() {
  return (
    <Stage bg="ca-rose-bg">
      <Shadow x={200} y={262} rx={110} />
      <g filter="url(#ca-ds)">
        <rect x="104" y="78" width="170" height="168" rx="18" fill="url(#ca-white)" />
        <rect x="104" y="78" width="170" height="40" rx="18" fill="url(#ca-rose)" />
        <rect x="104" y="100" width="170" height="18" fill="url(#ca-rose)" />
        <rect x="132" y="66" width="10" height="26" rx="5" fill="url(#ca-plum)" /><rect x="236" y="66" width="10" height="26" rx="5" fill="url(#ca-plum)" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={124 + (i % 4) * 34} y={132 + Math.floor(i / 4) * 34} width="24" height="22" rx="6" fill={i === 5 || i === 6 ? "#F8C9CF" : "#EEF3F3"} />)}
        <path d="M170 158 c0 -6 7 -14 7 -14 s7 8 7 14 a7 7 0 0 1 -14 0 Z" fill="url(#ca-rose)" />
        <path d="M204 158 c0 -6 7 -14 7 -14 s7 8 7 14 a7 7 0 0 1 -14 0 Z" fill="url(#ca-rose)" />
      </g>
      <g filter="url(#ca-ds)">
        <circle cx="282" cy="196" r="38" fill="#fff" opacity=".55" stroke="url(#ca-teal-d)" strokeWidth="10" />
        <path d="M309 224 L344 260" stroke="url(#ca-plum)" strokeWidth="14" strokeLinecap="round" />
        <Hi x={268} y={182} rx={14} ry={6} r={-35} o={0.8} />
      </g>
    </Stage>
  );
}

/* 2. A report, and a path that pauses at a bench: a diagnosis is a start, not an order */
function Belief2() {
  return (
    <Stage bg="ca-teal-bg">
      <Shadow x={200} y={262} rx={120} />
      <g filter="url(#ca-ds)">
        <rect x="70" y="70" width="130" height="170" rx="14" fill="url(#ca-white)" />
        <rect x="88" y="92" width="70" height="8" rx="4" fill="url(#ca-teal-d)" />
        {[116, 134, 152].map((y) => <rect key={y} x="88" y={y} width="94" height="6" rx="3" fill="#DDE7E7" />)}
        <circle cx="135" cy="196" r="22" fill="#EEF7F7" /><circle cx="135" cy="196" r="10" fill="url(#ca-rose-l)" />
      </g>
      <path d="M220 236 C250 236 250 196 280 190 S330 170 344 120" stroke="#fff" strokeWidth="18" strokeLinecap="round" fill="none" opacity=".9" />
      <path d="M220 236 C250 236 250 196 280 190 S330 170 344 120" stroke="url(#ca-sand)" strokeWidth="10" strokeLinecap="round" strokeDasharray="2 18" fill="none" />
      <g filter="url(#ca-ds)">
        <rect x="262" y="160" width="62" height="10" rx="4" fill="url(#ca-sand)" />
        <rect x="262" y="174" width="62" height="8" rx="4" fill="url(#ca-sand)" />
        <rect x="268" y="182" width="6" height="18" rx="2" fill="url(#ca-plum)" /><rect x="312" y="182" width="6" height="18" rx="2" fill="url(#ca-plum)" />
      </g>
      <g filter="url(#ca-ds)"><circle cx="350" cy="104" r="16" fill="url(#ca-teal)" /><path d="M350 120 v18" stroke="url(#ca-teal-d)" strokeWidth="5" strokeLinecap="round" /></g>
    </Stage>
  );
}

/* 3. Instruments set aside, a leaf and a pill card in front: surgery is one option among several */
function Belief3() {
  return (
    <Stage bg="ca-sand-bg">
      <Shadow x={200} y={262} rx={130} />
      <g filter="url(#ca-ds)" opacity=".7">
        <rect x="60" y="210" width="110" height="34" rx="10" fill="url(#ca-white)" />
        <path d="M76 226 h60" stroke="#9AA9A9" strokeWidth="5" strokeLinecap="round" /><path d="M136 226 l20 -6 v12 Z" fill="#C9D3D3" />
      </g>
      <g filter="url(#ca-ds)">
        <rect x="190" y="132" width="118" height="112" rx="16" fill="url(#ca-white)" />
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <ellipse key={`${r}${c}`} cx={218 + c * 31} cy={160 + r * 30} rx="10" ry="8" fill={r === 0 && c === 0 ? "#EEF3F3" : "url(#ca-rose-l)"} />))}
      </g>
      <g filter="url(#ca-ds)">
        <path d="M118 182 C92 130 132 86 186 82 C190 136 160 178 118 182 Z" fill="url(#ca-teal)" />
        <path d="M118 182 C138 146 158 116 182 88" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
        <path d="M118 182 v34" stroke="url(#ca-teal-d)" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g filter="url(#ca-ds)"><circle cx="330" cy="96" r="22" fill="url(#ca-gold)" /><Hi x={323} y={89} rx={7} ry={4} o={0.8} /></g>
    </Stage>
  );
}

/* 4. One starting point, three different paths: same diagnosis, different plans */
function Belief4() {
  return (
    <Stage bg="ca-rose-bg">
      <Shadow x={200} y={262} rx={120} />
      {[["M200 240 C200 190 120 170 96 100", "url(#ca-teal)"], ["M200 240 C200 180 200 140 200 86", "url(#ca-rose)"], ["M200 240 C200 190 280 170 304 100", "url(#ca-sand)"]].map(([d, c], i) => (
        <g key={i}><path d={d} stroke="#fff" strokeWidth="20" strokeLinecap="round" fill="none" opacity=".9" /><path d={d} stroke={c} strokeWidth="10" strokeLinecap="round" fill="none" /></g>
      ))}
      <g filter="url(#ca-ds)">
        <circle cx="200" cy="244" r="20" fill="url(#ca-plum)" /><Hi x={194} y={238} rx={7} ry={4} o={0.5} />
        <circle cx="96" cy="94" r="18" fill="url(#ca-teal)" /><circle cx="200" cy="80" r="18" fill="url(#ca-rose)" /><circle cx="304" cy="94" r="18" fill="url(#ca-sand)" />
      </g>
      <path d="M89 94 l5 5 l9 -10 M193 80 l5 5 l9 -10 M297 94 l5 5 l9 -10" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Stage>
  );
}

/* 5. Two chairs and a drawing between them: explained, then decided together */
function Belief5() {
  return (
    <Stage bg="ca-teal-bg">
      <Shadow x={200} y={262} rx={140} />
      {[90, 310].map((x, i) => (
        <g key={x} filter="url(#ca-ds)">
          <rect x={x - 34} y="178" width="68" height="16" rx="8" fill={i ? "url(#ca-rose)" : "url(#ca-teal-d)"} />
          <rect x={i ? x + 18 : x - 34} y="120" width="16" height="74" rx="8" fill={i ? "url(#ca-rose)" : "url(#ca-teal-d)"} />
          <rect x={x - 28} y="194" width="7" height="52" rx="3" fill="url(#ca-plum)" /><rect x={x + 21} y="194" width="7" height="52" rx="3" fill="url(#ca-plum)" />
        </g>
      ))}
      <g filter="url(#ca-ds)">
        <rect x="146" y="150" width="108" height="8" rx="4" fill="url(#ca-sand)" />
        <rect x="196" y="158" width="8" height="88" rx="4" fill="url(#ca-sand)" />
        <rect x="150" y="96" width="100" height="70" rx="10" fill="url(#ca-white)" transform="rotate(-6 200 131)" />
      </g>
      <path d="M176 136 C176 112 190 106 200 120 C210 106 224 112 224 136 C224 150 210 154 200 148 C190 154 176 150 176 136 Z" stroke="url(#ca-rose)" strokeWidth="3.5" fill="none" transform="rotate(-6 200 131)" />
      <g filter="url(#ca-ds)">
        <path d="M60 64 h70 a12 12 0 0 1 12 12 v22 a12 12 0 0 1 -12 12 h-46 l-14 12 v-12 h-10 a12 12 0 0 1 -12 -12 v-22 a12 12 0 0 1 12 -12 Z" fill="url(#ca-white)" />
        <path d="M340 54 h-70 a12 12 0 0 0 -12 12 v22 a12 12 0 0 0 12 12 h46 l14 12 v-12 h10 a12 12 0 0 0 12 -12 v-22 a12 12 0 0 0 -12 -12 Z" fill="url(#ca-white)" />
      </g>
      <circle cx="86" cy="87" r="4" fill="#00AAAA" /><circle cx="100" cy="87" r="4" fill="#00AAAA" /><circle cx="114" cy="87" r="4" fill="#00AAAA" />
      <text x="299" y="86" textAnchor="middle" fontFamily="var(--font-display)" fontSize="26" fill="#AA5C67">?</text>
    </Stage>
  );
}
export const beliefArt = [Belief1, Belief2, Belief3, Belief4, Belief5];

/* ---------- Two places ---------- */
export function ClinicScene({ className }: P) {
  return (
    <svg viewBox="0 0 400 300" fill="none" className={className} aria-hidden="true">
      <rect width="400" height="300" rx="32" fill="url(#ca-sand-bg)" />
      <Shadow x={200} y={262} rx={150} />
      <g filter="url(#ca-ds)">
        <rect x="70" y="70" width="260" height="190" rx="14" fill="url(#ca-white)" />
        <rect x="70" y="70" width="260" height="40" rx="14" fill="url(#ca-teal-d)" />
        {[0, 1, 2, 3].map((c) => [0, 1].map((r) => <rect key={`${c}${r}`} x={90 + c * 60} y={124 + r * 44} width="40" height="30" rx="6" fill="url(#ca-teal)" opacity=".75" />))}
        <path d="M150 210 h100 l-8 14 h-84 Z" fill="url(#ca-rose)" />
        <rect x="162" y="224" width="76" height="36" rx="4" fill="url(#ca-sand)" />
        <rect x="196" y="224" width="2" height="36" fill="#fff" opacity=".6" />
      </g>
      <circle cx="140" cy="90" r="6" fill="#fff" /><rect x="152" y="86" width="96" height="8" rx="4" fill="#fff" opacity=".85" />
      <g filter="url(#ca-ds)"><circle cx="348" cy="70" r="22" fill="url(#ca-gold)" /></g>
      {[44, 356].map((x) => (
        <g key={x} filter="url(#ca-ds)">
          <path d={`M${x - 16} 236 h32 l-4 26 h-24 Z`} fill="url(#ca-sand)" />
          <ellipse cx={x - 8} cy={214} rx="10" ry="22" fill="url(#ca-teal)" transform={`rotate(-18 ${x - 8} 214)`} />
          <ellipse cx={x + 9} cy={212} rx="10" ry="24" fill="url(#ca-teal-d)" transform={`rotate(16 ${x + 9} 212)`} />
          <ellipse cx={x} cy={204} rx="9" ry="26" fill="url(#ca-teal)" />
        </g>
      ))}
    </svg>
  );
}
export function HospitalScene({ className }: P) {
  return (
    <svg viewBox="0 0 400 300" fill="none" className={className} aria-hidden="true">
      <rect width="400" height="300" rx="32" fill="url(#ca-teal-bg)" />
      <Shadow x={200} y={266} rx={160} />
      <g filter="url(#ca-ds)">
        <rect x="140" y="46" width="120" height="218" rx="10" fill="url(#ca-white)" />
        <rect x="58" y="120" width="90" height="144" rx="10" fill="url(#ca-white)" />
        <rect x="252" y="120" width="90" height="144" rx="10" fill="url(#ca-white)" />
        <rect x="178" y="60" width="44" height="44" rx="10" fill="url(#ca-rose)" />
        <path d="M194 70 h12 v8 h8 v12 h-8 v8 h-12 v-8 h-8 v-12 h8 Z" fill="#fff" />
        {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={156 + c * 32} y={118 + r * 30} width="22" height="18" rx="4" fill="url(#ca-teal)" opacity=".75" />))}
        {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`l${r}${c}`} x={74 + c * 34} y={138 + r * 32} width="22" height="18" rx="4" fill="url(#ca-teal)" opacity=".6" />))}
        {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`r${r}${c}`} x={268 + c * 34} y={138 + r * 32} width="22" height="18" rx="4" fill="url(#ca-teal)" opacity=".6" />))}
        <rect x="178" y="236" width="44" height="28" rx="4" fill="url(#ca-teal-d)" />
      </g>
    </svg>
  );
}
