// Chapter scenes for "A life, in six chapters" (dark panel). Layered SVG with gentle motion.
// No words inside the art: labels are HTML pills with leader lines, drawn by Chapters.tsx.

const L = "#F4FBFB"; // line colour on the dark panel
const sw = { stroke: L, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function ChapterDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ch-rose" cx="42%" cy="32%" r="78%"><stop offset="0" stopColor="#FFE6E8" /><stop offset=".55" stopColor="#F0B1B7" /><stop offset="1" stopColor="#C2707C" /></radialGradient>
        <radialGradient id="ch-rose-deep" cx="50%" cy="30%" r="80%"><stop offset="0" stopColor="#E2969E" /><stop offset="1" stopColor="#73333D" /></radialGradient>
        <radialGradient id="ch-teal" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#B3E6E5" /><stop offset=".6" stopColor="#5CC1C0" /><stop offset="1" stopColor="#078989" /></radialGradient>
        <radialGradient id="ch-sand" cx="40%" cy="32%" r="75%"><stop offset="0" stopColor="#FFF7EC" /><stop offset="1" stopColor="#EBCBA4" /></radialGradient>
        <radialGradient id="ch-fluid" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#E9FBFB" /><stop offset="1" stopColor="#89D4D3" /></radialGradient>
        <radialGradient id="ch-stage" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#5CC1C0" stopOpacity=".38" /><stop offset=".7" stopColor="#5CC1C0" stopOpacity=".06" /><stop offset="1" stopColor="#5CC1C0" stopOpacity="0" /></radialGradient>
        <radialGradient id="ch-stage-rose" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#E2969E" stopOpacity=".4" /><stop offset=".7" stopColor="#E2969E" stopOpacity=".06" /><stop offset="1" stopColor="#E2969E" stopOpacity="0" /></radialGradient>
        <linearGradient id="ch-sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE6E8" /><stop offset="1" stopColor="#F0B1B7" stopOpacity="0" /></linearGradient>
      </defs>
    </svg>
  );
}

function Stage({ rose = false }: { rose?: boolean }) {
  return (
    <g aria-hidden="true">
      <circle cx="200" cy="200" r="190" fill={`url(#${rose ? "ch-stage-rose" : "ch-stage"})`} className="breathe" />
      <g className="a-spin" style={{ transformOrigin: "200px 200px", transformBox: "view-box", animationDuration: "60s" }}>
        <circle cx="200" cy="200" r="176" stroke="rgba(244,251,251,.18)" strokeWidth="1" strokeDasharray="2 9" />
        <circle cx="376" cy="200" r="3" fill="#89D4D3" />
      </g>
    </g>
  );
}

function Sparkle({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path className="a-twinkle" style={{ animationDelay: `${d}s` }} d="M0 -9 C1.4 -2 2 -1.4 9 0 C2 1.4 1.4 2 0 9 C-1.4 2 -2 1.4 -9 0 C-2 -1.4 -1.4 -2 0 -9 Z" fill="#FFE6E8" /></g>;
}

function Womb({ y = 0 }: { y?: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path d="M152 140 C126 118 98 116 84 134 C72 150 74 166 64 178" fill="none" {...sw} />
      <path d="M248 140 C274 118 302 116 316 134 C328 150 326 166 336 178" fill="none" {...sw} />
      <path d="M64 178 l-9 6 M64 178 l-3 11 M64 178 l5 9 M336 178 l9 6 M336 178 l3 11 M336 178 l-5 9" {...sw} />
      <ellipse cx="96" cy="196" rx="30" ry="20" fill="url(#ch-sand)" {...sw} />
      <ellipse cx="304" cy="196" rx="30" ry="20" fill="url(#ch-sand)" {...sw} />
      <circle cx="88" cy="194" r="6" fill="#FFF7EC" className="a-pulse" />
      <circle cx="106" cy="200" r="4" fill="#FFF7EC" />
      <circle cx="312" cy="192" r="5" fill="#FFF7EC" />
      <path d="M144 142 C144 112 168 102 200 102 C232 102 256 112 256 142 C256 202 236 246 220 266 L220 302 C220 316 180 316 180 302 L180 266 C164 246 144 202 144 142 Z" fill="url(#ch-rose)" {...sw} />
      <path className="a-pulse" style={{ animationDuration: "4s" }} d="M170 146 Q200 136 230 146 Q216 202 205 248 L195 248 Q184 202 170 146 Z" fill="url(#ch-rose-deep)" opacity=".9" />
    </g>
  );
}

function MotherBaby() {
  return (
    <g>
      <path d="M118 348 C116 262 128 196 176 182 C228 168 276 210 286 348 Z" fill="url(#ch-teal)" {...sw} />
      <circle cx="186" cy="132" r="36" fill="url(#ch-sand)" {...sw} />
      <path d="M152 124 C150 92 176 80 200 86 C226 92 232 118 222 132 C214 112 196 104 178 112 C168 116 160 124 152 124 Z" fill="#3F0C17" opacity=".85" />
      <circle cx="160" cy="104" r="16" fill="#3F0C17" opacity=".85" />
      <path d="M196 140 q6 4 12 0" {...sw} stroke="#414143" strokeWidth={1.6} />
      <path d="M190 156 q8 5 14 0" stroke="#AA5C67" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M134 262 C170 228 248 222 284 254 C266 296 162 304 134 262 Z" fill="#FFE6E8" {...sw} />
      <path d="M150 262 C186 248 236 246 270 258" stroke="#F0B1B7" strokeWidth="1.5" fill="none" />
      <circle cx="248" cy="238" r="24" fill="url(#ch-sand)" {...sw} />
      <path d="M240 238 q4 3 8 0" stroke="#414143" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M232 222 C238 212 254 210 262 220" stroke="#3F0C17" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7" />
    </g>
  );
}

export function SceneCycles() {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      <Stage rose />
      {Array.from({ length: 28 }).map((_, i) => {
        const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={200 + Math.cos(a) * 160} cy={200 + Math.sin(a) * 160} r={i < 5 ? 4.5 : i === 13 ? 4.5 : 2.4} fill={i < 5 ? "#E2969E" : i === 13 ? "#5CC1C0" : "rgba(244,251,251,.35)"} />;
      })}
      <g className="a-orbit" style={{ transformOrigin: "200px 200px", animationDuration: "14s" }}>
        <circle cx="200" cy="40" r="10" fill="url(#ch-rose)" stroke={L} strokeWidth="1.5" />
        <circle cx="200" cy="40" r="16" stroke="#F0B1B7" strokeWidth="1" opacity=".6" />
      </g>
      <Womb y={6} />
    </svg>
  );
}

export function SceneConceiving() {
  const tube = "M248 150 C280 120 310 112 334 132 C350 146 352 168 360 180";
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      <Stage />
      <ellipse cx="150" cy="220" rx="112" ry="80" fill="url(#ch-sand)" {...sw} />
      {[[96, 200, 14, 0], [132, 266, 10, 0.6], [84, 250, 8, 1.2], [196, 268, 7, 1.8], [118, 160, 9, 0.9]].map(([x, y, r, d], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#FFF7EC" stroke="#C9A27A" strokeWidth="1.2" className="a-pulse" style={{ animationDelay: `${d}s` }} />
      ))}
      <circle cx="190" cy="196" r="40" fill="#FFE6E8" {...sw} />
      <circle cx="190" cy="196" r="40" stroke="#F0B1B7" strokeWidth="2" className="a-ring" />
      <circle cx="190" cy="196" r="15" fill="url(#ch-rose)" />
      <path d={tube} {...sw} strokeWidth={10} stroke="rgba(244,251,251,.14)" />
      <path d={tube} {...sw} strokeDasharray="3 7" />
      <path d="M360 180 l10 4 M360 180 l4 11 M360 180 l-2 12" {...sw} />
      <g className="travel" style={{ offsetPath: `path('${tube}')` }}>
        <circle r="14" fill="#F0B1B7" opacity=".35" />
        <circle r="9" fill="url(#ch-rose)" stroke={L} strokeWidth="1.5" />
      </g>
      <Sparkle x={320} y={260} d={0.4} /><Sparkle x={60} y={110} s={0.7} d={1.3} /><Sparkle x={280} y={70} s={0.6} d={2} />
    </svg>
  );
}

export function ScenePregnancy() {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      <Stage rose />
      {/* trimester arc */}
      {[0, 1, 2].map((t) => {
        const a0 = -200 + t * 74, a1 = a0 + 68, r = 182;
        const p = (a: number) => `${200 + r * Math.cos((a * Math.PI) / 180)} ${200 + r * Math.sin((a * Math.PI) / 180)}`;
        return <path key={t} d={`M${p(a0)} A${r} ${r} 0 0 1 ${p(a1)}`} stroke={["#89D4D3", "#F0B1B7", "#FFE6E8"][t]} strokeWidth="5" strokeLinecap="round" pathLength={1} className="a-draw" style={{ animationDelay: `${t * 0.6}s`, animationDuration: "6s" }} />;
      })}
      <path d="M200 44 C304 44 344 126 344 206 C344 296 284 350 216 352 L216 378 L184 378 L184 352 C116 350 56 296 56 206 C56 126 96 44 200 44 Z" fill="url(#ch-rose)" {...sw} />
      <path d="M200 70 C286 70 318 136 318 206 C318 284 264 328 200 328 C136 328 82 284 82 206 C82 136 114 70 200 70 Z" fill="url(#ch-fluid)" {...sw} />
      <path d="M236 78 C282 86 308 114 314 148 C294 138 264 128 238 128 C228 112 228 94 236 78 Z" fill="url(#ch-rose-deep)" />
      <path d="M252 128 C268 168 236 196 228 222" stroke="#C2707C" strokeWidth="3" strokeLinecap="round" fill="none" strokeDasharray="1 5" />
      <g className="a-bob" style={{ animationDuration: "5.5s" }}>
        <path d="M212 186 C262 186 292 226 284 272 C276 312 228 330 188 312 C158 298 154 264 174 246 C192 230 212 222 212 186 Z" fill="url(#ch-sand)" stroke="#414143" strokeWidth="1.6" />
        <circle cx="170" cy="176" r="42" fill="url(#ch-sand)" stroke="#414143" strokeWidth="1.6" />
        <path d="M150 178 q6 4 12 0" stroke="#414143" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M198 226 C220 236 226 256 216 272" stroke="#414143" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M182 300 C200 290 222 292 232 304" stroke="#414143" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <circle cx="222" cy="250" r="6" fill="#E2969E" className="a-pulse" style={{ animationDuration: "1.1s" }} />
        <circle cx="222" cy="250" r="12" stroke="#E2969E" strokeWidth="1.5" className="a-ring" style={{ animationDuration: "1.1s" }} />
      </g>
    </svg>
  );
}

export function SceneBirth() {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      <Stage rose />
      <circle cx="200" cy="200" r="120" fill="url(#ch-sun)" opacity=".35" />
      <g className="a-spin" style={{ transformOrigin: "200px 200px", transformBox: "view-box", animationDuration: "40s" }}>
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <path key={i} d={`M${200 + Math.cos(a) * 140} ${200 + Math.sin(a) * 140} L${200 + Math.cos(a) * (i % 2 ? 156 : 166)} ${200 + Math.sin(a) * (i % 2 ? 156 : 166)}`} stroke="#89D4D3" strokeWidth="2.2" strokeLinecap="round" />;
        })}
      </g>
      <MotherBaby />
      <circle cx="248" cy="238" r="34" stroke="#FFE6E8" strokeWidth="1.5" className="a-ring" style={{ animationDuration: "3s" }} />
      <Sparkle x={300} y={110} d={0.2} /><Sparkle x={96} y={150} s={0.7} d={1} /><Sparkle x={320} y={300} s={0.6} d={1.7} />
    </svg>
  );
}

export function SceneAfter() {
  const badge = (d: string, fill: string) => (
    <g><circle r="20" fill="#023E3E" stroke={L} strokeWidth="1.5" /><path d={d} fill={fill} /></g>
  );
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      <Stage />
      <circle cx="200" cy="218" r="150" stroke="rgba(244,251,251,.2)" strokeDasharray="2 6" />
      <g className="a-bob" style={{ animationDuration: "6s" }}><MotherBaby /></g>
      <g>
        <g transform="translate(200 68)"><g className="a-bob">{badge("M0 9 C-11 1 -11 -8 -5 -10 C-2 -11 0 -9 0 -7 C0 -9 2 -11 5 -10 C11 -8 11 1 0 9 Z", "#F0B1B7")}</g></g>
        <g transform="translate(330 293)"><g className="a-bob" style={{ animationDelay: "-1s" }}>{badge("M4 -10 A10 10 0 1 0 10 4 A8 8 0 1 1 4 -10 Z", "#FFF7EC")}</g></g>
        <g transform="translate(70 293)"><g className="a-bob" style={{ animationDelay: "-2s" }}>{badge("M0 -11 C6 -3 8 1 8 4 A8 8 0 0 1 -8 4 C-8 1 -6 -3 0 -11 Z", "#89D4D3")}</g></g>
      </g>
    </svg>
  );
}

export function SceneMidlife() {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="h-full w-full">
      <Stage />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = Math.PI + (i / 6) * Math.PI;
        const x = 200 + Math.cos(a) * 160, y = 200 + Math.sin(a) * 150;
        return (
          <g key={i} className="a-blink" style={{ animationDelay: `${i * 0.45}s`, animationDuration: "3.2s" }}>
            <circle cx={x} cy={y} r="14" fill="#FFF7EC" stroke={L} strokeWidth="1.2" />
            <circle cx={x + (i - 3) * 7} cy={y} r="14" fill="#023E3E" opacity={i === 3 ? 0 : 1} />
          </g>
        );
      })}
      <g transform="translate(200 300)">
        <g className="a-pulse" style={{ transformOrigin: "0px 0px", transformBox: "view-box", animationDuration: "5s" }}>
          <path d="M0 0 C-34 -32 -40 -92 0 -142 C40 -92 34 -32 0 0 Z" fill="url(#ch-rose)" {...sw} />
        </g>
        <path d="M0 0 C-62 -8 -104 -44 -114 -100 C-56 -100 -14 -58 0 0 Z" fill="url(#ch-teal)" {...sw} />
        <path d="M0 0 C62 -8 104 -44 114 -100 C56 -100 14 -58 0 0 Z" fill="url(#ch-teal)" {...sw} />
        <path d="M0 0 C-30 -14 -58 -40 -62 -70 C-30 -64 -8 -36 0 0 Z" fill="url(#ch-rose)" opacity=".85" />
        <path d="M0 0 C30 -14 58 -40 62 -70 C30 -64 8 -36 0 0 Z" fill="url(#ch-rose)" opacity=".85" />
        <path d="M-120 10 C-60 26 60 26 120 10" stroke="rgba(244,251,251,.5)" strokeWidth="1.5" fill="none" strokeDasharray="2 6" />
        {/* cupped hands */}
        <path d="M-96 8 C-80 40 -30 56 0 54 C30 56 80 40 96 8" fill="url(#ch-sand)" {...sw} />
      </g>
      <Sparkle x={86} y={240} s={0.7} d={0.5} /><Sparkle x={316} y={230} s={0.8} d={1.4} />
    </svg>
  );
}

export const chapterScenes = {
  cycles: SceneCycles,
  conceiving: SceneConceiving,
  pregnancy: ScenePregnancy,
  birth: SceneBirth,
  after: SceneAfter,
  midlife: SceneMidlife,
} as const;
