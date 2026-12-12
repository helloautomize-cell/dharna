// Static clay illustrations for the First visit and Visit us pages. Gradients come from CareDefs.
type P = { className?: string };
const Shadow = ({ x, y, rx }: { x: number; y: number; rx: number }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.12} fill="#023E3E" opacity=".14" filter="url(#ca-blur)" />;
const Hi = ({ x, y, rx, ry, r = 0, o = 0.5 }: { x: number; y: number; rx: number; ry: number; r?: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" opacity={o} transform={`rotate(${r} ${x} ${y})`} />;

/* A tote bag packed for the visit: folder of reports, phone with a calendar, water bottle. */
export function BagArt({ className }: P) {
  return (
    <svg viewBox="0 0 400 360" fill="none" className={className} aria-hidden="true">
      <Shadow x={200} y={318} rx={150} />
      <g filter="url(#ca-ds)">
        <rect x="112" y="60" width="96" height="130" rx="10" fill="url(#ca-white)" transform="rotate(-10 160 125)" />
        <rect x="126" y="82" width="54" height="7" rx="3.5" fill="url(#ca-teal-d)" transform="rotate(-10 160 125)" />
        {[100, 114, 128].map((y) => <rect key={y} x="126" y={y} width="66" height="5" rx="2.5" fill="#DDE7E7" transform="rotate(-10 160 125)" />)}
        <rect x="186" y="52" width="74" height="130" rx="14" fill="url(#ca-plum)" transform="rotate(8 223 117)" />
        <rect x="193" y="62" width="60" height="104" rx="9" fill="url(#ca-white)" transform="rotate(8 223 117)" />
        <rect x="200" y="74" width="46" height="12" rx="4" fill="url(#ca-rose)" transform="rotate(8 223 117)" />
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={202 + c * 15} y={94 + r * 14} width="10" height="9" rx="2.5" fill={r === 1 && c === 1 ? "#00AAAA" : "#E5EEEE"} transform="rotate(8 223 117)" />))}
        <rect x="262" y="86" width="34" height="96" rx="14" fill="url(#ca-teal)" />
        <rect x="268" y="72" width="22" height="18" rx="6" fill="url(#ca-teal-d)" />
        <Hi x={272} y={118} rx={4} ry={22} o={0.55} />
      </g>
      <g filter="url(#ca-ds)">
        <path d="M150 160 C150 110 250 110 250 160" stroke="url(#ca-sand)" strokeWidth="14" strokeLinecap="round" fill="none" />
        <path d="M90 160 H310 L292 304 a14 14 0 0 1 -14 12 H122 a14 14 0 0 1 -14 -12 Z" fill="url(#ca-rose)" />
        <path d="M96 172 H304" stroke="#fff" strokeWidth="5" opacity=".35" strokeLinecap="round" />
        <circle cx="200" cy="238" r="26" fill="url(#ca-rose-l)" />
        <path d="M200 252 c-14 -9 -22 -16 -22 -24 a10 10 0 0 1 22 -4 a10 10 0 0 1 22 4 c0 8 -8 15 -22 24 Z" fill="#fff" opacity=".9" />
        <Hi x={128} y={200} rx={8} ry={40} r={-6} o={0.35} />
      </g>
    </svg>
  );
}

/* A clipboard with ticks, used beside the checklist progress. */
export function ClipArt({ className }: P) {
  return (
    <svg viewBox="0 0 200 220" fill="none" className={className} aria-hidden="true">
      <Shadow x={100} y={204} rx={70} />
      <g filter="url(#ca-ds)">
        <rect x="36" y="30" width="128" height="166" rx="16" fill="url(#ca-sand)" />
        <rect x="48" y="44" width="104" height="140" rx="10" fill="url(#ca-white)" />
        <rect x="74" y="20" width="52" height="22" rx="8" fill="url(#ca-teal-d)" />
        {[70, 102, 134].map((y, i) => (
          <g key={y}>
            <rect x="60" y={y} width="18" height="18" rx="5" fill={i < 2 ? "url(#ca-teal)" : "#E5EEEE"} />
            {i < 2 ? <path d={`M64 ${y + 9} l4 4 l7 -8`} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /> : null}
            <rect x="86" y={y + 4} width="52" height="6" rx="3" fill="#DDE7E7" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Schematic metro diagram (not to scale): Blue and Orange lines, walks to the clinic, the hospital. */
export function RouteDiagram({ active, className }: P & { active: string }) {
  const hl = (k: string) => (active === k ? 1 : 0.28);
  return (
    <svg viewBox="0 0 560 380" fill="none" className={className} role="img" aria-label="Schematic map, not to scale: Dwarka Sector 8 and Dwarka Sector 21 metro stations, each a short walk from Women Care Clinic in Sector 22">
      <rect width="560" height="380" rx="32" fill="#F5FBFB" />
      <g opacity=".55" stroke="#DCEAEA" strokeWidth="1.2">{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 46} 0 V380`} />)}{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${i * 46} H560`} />)}</g>
      {/* roads */}
      <g opacity={hl("car") === 1 ? 1 : 0.5} style={{ transition: "opacity .5s" }}>
        <path d="M0 300 C140 292 260 306 560 288" stroke="#fff" strokeWidth="20" strokeLinecap="round" />
        <path d="M300 380 C304 280 296 160 310 0" stroke="#fff" strokeWidth="20" strokeLinecap="round" />
        <path d="M0 300 C140 292 260 306 560 288 M300 380 C304 280 296 160 310 0" stroke={active === "car" ? "#E0B06A" : "#E8EEEE"} strokeWidth="4" strokeDasharray="10 10" />
      </g>
      {/* Blue line */}
      <g style={{ transition: "opacity .5s" }} opacity={active === "metro" ? 1 : 0.4}>
        <path d="M40 90 H360 C400 90 420 110 420 150 V210" stroke="#2B6CB0" strokeWidth="9" strokeLinecap="round" />
        <path d="M420 210 C420 250 460 268 520 268" stroke="#E07A2F" strokeWidth="9" strokeLinecap="round" />
        {[[120, 90, "Sector 9"], [270, 90, "Sector 8"], [420, 210, "Sector 21"]].map(([x, y, t]) => (
          <g key={t as string}><circle cx={x as number} cy={y as number} r="11" fill="#fff" stroke="#2B6CB0" strokeWidth="5" /><text x={x as number} y={(y as number) - 22} textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="12" fill="#414143">{t}</text></g>
        ))}
        <text x="500" y="292" textAnchor="end" fontFamily="var(--font-plex-mono)" fontSize="11" fill="#B4601F">to Airport</text>
        <path d="M270 102 C270 160 250 190 232 214" stroke="#00AAAA" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
        <path d="M408 214 C350 230 290 232 254 226" stroke="#00AAAA" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
      </g>
      {/* cab drop */}
      <g opacity={hl("cab")} style={{ transition: "opacity .5s" }}>
        <path d="M300 300 C280 270 250 250 240 236" stroke="#AA5C67" strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" />
        <rect x="286" y="296" width="40" height="22" rx="8" fill="#F4B9A7" /><circle cx="296" cy="320" r="5" fill="#414143" /><circle cx="316" cy="320" r="5" fill="#414143" />
      </g>
      {/* landmark */}
      <rect x="140" y="232" width="62" height="36" rx="8" fill="#fff" stroke="#E3ECEC" />
      <text x="171" y="254" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="9" fill="#6E6E70">SCHOOL</text>
      {/* clinic pin */}
      <g transform="translate(240 222)">
        <ellipse cx="0" cy="10" rx="18" ry="5" fill="#023E3E" opacity=".18" />
        <path d="M0 8 C-14 -8 -20 -18 -20 -28 a20 20 0 0 1 40 0 c0 10 -6 20 -20 36 Z" fill="#AA5C67" />
        <circle cx="0" cy="-28" r="8" fill="#fff" />
        <rect x="-74" y="-82" width="148" height="30" rx="15" fill="#023E3E" />
        <text x="0" y="-62" textAnchor="middle" fontFamily="var(--font-manrope)" fontWeight="700" fontSize="13" fill="#fff">Women Care Clinic</text>
      </g>
      <text x="24" y="360" fontFamily="var(--font-plex-mono)" fontSize="10" fill="#8C8C8E">SCHEMATIC · NOT TO SCALE</text>
    </svg>
  );
}

export function HospitalMini({ className }: P) {
  return (
    <svg viewBox="0 0 160 120" fill="none" className={className} aria-hidden="true">
      <Shadow x={80} y={108} rx={64} />
      <g filter="url(#ca-ds)">
        <rect x="52" y="14" width="56" height="92" rx="6" fill="url(#ca-white)" />
        <rect x="16" y="46" width="40" height="60" rx="6" fill="url(#ca-white)" /><rect x="104" y="46" width="40" height="60" rx="6" fill="url(#ca-white)" />
        <rect x="68" y="22" width="24" height="24" rx="6" fill="url(#ca-rose)" />
        <path d="M77 27 h6 v5 h5 v6 h-5 v5 h-6 v-5 h-5 v-6 h5 Z" fill="#fff" />
        {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={62 + c * 22} y={54 + r * 16} width="14" height="10" rx="3" fill="url(#ca-teal)" opacity=".75" />))}
        <rect x="70" y="90" width="20" height="16" rx="3" fill="url(#ca-teal-d)" />
      </g>
    </svg>
  );
}
