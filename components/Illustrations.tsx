type P = { className?: string };

function Defs() {
  return (
    <defs>
      <radialGradient id="g-rose" cx="45%" cy="35%" r="75%">
        <stop offset="0" stopColor="#FFE6E8" />
        <stop offset=".55" stopColor="#F0B1B7" />
        <stop offset="1" stopColor="#D37B86" />
      </radialGradient>
      <radialGradient id="g-rose-deep" cx="50%" cy="30%" r="80%">
        <stop offset="0" stopColor="#E2969E" />
        <stop offset="1" stopColor="#8E4751" />
      </radialGradient>
      <radialGradient id="g-teal" cx="40%" cy="35%" r="75%">
        <stop offset="0" stopColor="#D5F4F3" />
        <stop offset=".6" stopColor="#89D4D3" />
        <stop offset="1" stopColor="#00AAAA" />
      </radialGradient>
      <radialGradient id="g-sand" cx="40%" cy="35%" r="75%">
        <stop offset="0" stopColor="#FFF7EC" />
        <stop offset="1" stopColor="#F2D7B6" />
      </radialGradient>
      <radialGradient id="g-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#5CC1C0" stopOpacity=".55" />
        <stop offset="1" stopColor="#5CC1C0" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="g-glow-rose" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#F0B1B7" stopOpacity=".6" />
        <stop offset="1" stopColor="#F0B1B7" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="g-fluid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#E9FBFB" />
        <stop offset="1" stopColor="#B3E6E5" />
      </linearGradient>
    </defs>
  );
}

/* ---------- Shared anatomy: womb, tubes, ovaries ---------- */
function Womb({ stroke = "#414143", lining = true }: { stroke?: string; lining?: boolean }) {
  return (
    <g stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {/* tubes */}
      <path d="M150 128 C125 108 98 106 82 124 C70 138 72 156 62 168" fill="none" />
      <path d="M250 128 C275 108 302 106 318 124 C330 138 328 156 338 168" fill="none" />
      <path d="M62 168 l-8 6 M62 168 l-3 10 M62 168 l4 9" fill="none" />
      <path d="M338 168 l8 6 M338 168 l3 10 M338 168 l-4 9" fill="none" />
      {/* ovaries */}
      <ellipse cx="96" cy="184" rx="27" ry="18" fill="url(#g-sand)" />
      <ellipse cx="304" cy="184" rx="27" ry="18" fill="url(#g-sand)" />
      <circle cx="88" cy="182" r="5" fill="#FFF7EC" />
      <circle cx="104" cy="188" r="3.5" fill="#FFF7EC" />
      <circle cx="312" cy="180" r="4.5" fill="#FFF7EC" />
      <path d="M122 182 Q138 172 150 160 M278 182 Q262 172 250 160" fill="none" strokeDasharray="2 4" />
      {/* womb */}
      <path d="M142 132 C142 106 166 96 200 96 C234 96 258 106 258 132 C258 190 236 234 220 254 L220 288 C220 302 180 302 180 288 L180 254 C164 234 142 190 142 132 Z" fill="url(#g-rose)" />
      {lining && <path d="M168 134 Q200 126 232 134 Q216 190 205 236 L195 236 Q184 190 168 134 Z" fill="url(#g-rose-deep)" stroke="none" opacity=".85" />}
    </g>
  );
}

/* ---------- HERO: arch ornament around the portrait ---------- */
export function HeroOrnament({ className }: P) {
  return (
    <svg viewBox="0 0 520 640" className={className} fill="none" aria-hidden="true" data-draw>
      <Defs />
      <circle cx="260" cy="300" r="250" fill="url(#g-glow-rose)" className="breathe" />
      <path d="M40 620 V270 A220 220 0 0 1 480 270 V620" stroke="#086F6F" strokeWidth="1.2" style={{ ["--len" as string]: 1700 }} />
      <path d="M70 620 V280 A190 190 0 0 1 450 280 V620" stroke="#D37B86" strokeWidth="1" strokeDasharray="1 7" />
      {/* orbit of the cycle */}
      {Array.from({ length: 28 }).map((_, i) => {
        const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
        const r = 236;
        return <circle key={i} cx={260 + Math.cos(a) * r} cy={270 + Math.sin(a) * r * 0.98} r={i % 7 === 0 ? 4 : 1.8} fill={i % 7 === 0 ? "#00AAAA" : "#B3E6E5"} />;
      })}
    </svg>
  );
}

/* Abstract mother-and-child line, used in the hero placeholder and the CTA */
export function MotherChildLine({ className, stroke = "#086F6F" }: P & { stroke?: string }) {
  return (
    <svg viewBox="0 0 300 360" className={className} fill="none" aria-hidden="true" data-draw>
      <Defs />
      <circle cx="150" cy="190" r="120" fill="url(#g-glow)" />
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round" style={{ ["--len" as string]: 900 }}>
        <circle cx="132" cy="92" r="34" />
        <path d="M98 100 C70 150 70 230 96 300 M166 100 C200 140 222 200 214 260 C208 300 180 320 150 324" />
        <path d="M96 236 C130 214 178 214 204 236" />
        <circle cx="174" cy="206" r="20" />
        <path d="M120 260 C150 286 190 280 210 250" />
      </g>
    </svg>
  );
}

/* ---------- Consultation story frames (light) ---------- */
export function FrameListen({ className }: P) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <Defs />
      <circle cx="200" cy="200" r="170" fill="url(#g-glow-rose)" />
      <g stroke="#414143" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* two chairs, a desk: the conversation */}
        <circle cx="120" cy="150" r="26" fill="url(#g-sand)" />
        <path d="M86 260 C86 210 102 186 120 186 C138 186 156 210 156 260 Z" fill="url(#g-rose)" />
        <circle cx="282" cy="150" r="26" fill="url(#g-sand)" />
        <path d="M248 260 C248 210 264 186 282 186 C300 186 318 210 318 260 Z" fill="url(#g-teal)" />
        <path d="M268 200 C268 220 276 230 290 232" />
        <path d="M60 262 H340" />
        <path d="M180 262 v54 M222 262 v54" />
        {/* sound waves */}
        <path d="M168 150 q8 10 0 20 M180 142 q14 18 0 36" stroke="#D37B86" />
        <path d="M234 150 q-8 10 0 20 M222 142 q-14 18 0 36" stroke="#00AAAA" />
      </g>
    </svg>
  );
}

export function FrameLook({ className }: P) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <Defs />
      <circle cx="200" cy="200" r="175" fill="url(#g-glow)" />
      <g transform="translate(0 20)">
        <Womb />
      </g>
      {/* ultrasound fan */}
      <path d="M200 36 L120 150 A120 120 0 0 0 280 150 Z" fill="#00AAAA" opacity=".08" />
      <path d="M200 36 L120 150 M200 36 L280 150 M120 150 A120 120 0 0 0 280 150" stroke="#00AAAA" strokeWidth="1.2" strokeDasharray="3 5" />
      <rect x="186" y="16" width="28" height="22" rx="8" fill="#fff" stroke="#414143" strokeWidth="1.6" />
      {/* magnifier ring on ovary */}
      <circle cx="304" cy="204" r="40" stroke="#086F6F" strokeWidth="1.6" />
      <path d="M332 232 L356 256" stroke="#086F6F" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function FramePlan({ className }: P) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <Defs />
      <circle cx="200" cy="200" r="170" fill="url(#g-glow)" />
      <g stroke="#414143" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="70" cy="200" r="22" fill="url(#g-rose)" />
        <path d="M92 200 C150 200 150 100 210 100 H250" stroke="#086F6F" />
        <path d="M92 200 H250" stroke="#086F6F" />
        <path d="M92 200 C150 200 150 300 210 300 H250" stroke="#086F6F" />
        <circle cx="276" cy="100" r="26" fill="url(#g-teal)" />
        <circle cx="276" cy="200" r="26" fill="url(#g-sand)" />
        <circle cx="276" cy="300" r="26" fill="url(#g-rose)" />
        <path d="M302 100 h40 M302 200 h52 M302 300 h34" strokeDasharray="2 5" />
      </g>
    </svg>
  );
}

/* ---------- Chapter illustrations (on the dark panel) ---------- */
const PANEL_STROKE = "#F4FBFB";

export function ChapterCycles({ className }: P) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <Defs />
      <circle cx="200" cy="200" r="190" fill="url(#g-glow)" opacity=".5" />
      {Array.from({ length: 28 }).map((_, i) => {
        const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
        const lit = i < 5;
        return <circle key={i} cx={200 + Math.cos(a) * 178} cy={200 + Math.sin(a) * 178} r={lit ? 5 : 3} fill={lit ? "#E2969E" : i === 13 ? "#5CC1C0" : "rgba(244,251,251,.35)"} />;
      })}
      <path d="M200 22 A178 178 0 0 1 340 90" stroke="#E2969E" strokeWidth="2" strokeLinecap="round" />
      <g transform="translate(0 30)"><Womb stroke={PANEL_STROKE} /></g>
    </svg>
  );
}

export function ChapterConceiving({ className }: P) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <Defs />
      <circle cx="160" cy="200" r="170" fill="url(#g-glow)" opacity=".5" />
      <g stroke={PANEL_STROKE} strokeWidth="1.6" strokeLinecap="round">
        <ellipse cx="130" cy="210" rx="104" ry="74" fill="url(#g-sand)" />
        <circle cx="86" cy="190" r="14" fill="#FFF7EC" />
        <circle cx="120" cy="250" r="10" fill="#FFF7EC" />
        <circle cx="70" cy="236" r="7" fill="#FFF7EC" />
        <circle cx="168" cy="186" r="34" fill="#FFE6E8" />
        <circle cx="168" cy="186" r="14" fill="url(#g-rose)" />
        <path d="M206 168 C246 150 268 150 300 126 C330 104 356 110 372 86" strokeDasharray="3 6" />
        <path d="M300 300 C 320 260 340 250 372 240" />
      </g>
      {/* released egg */}
      <circle cx="302" cy="124" r="22" fill="#FFE6E8" opacity=".35" className="breathe" />
      <circle cx="302" cy="124" r="12" fill="url(#g-rose)" stroke={PANEL_STROKE} strokeWidth="1.6" />
    </svg>
  );
}

export function ChapterPregnancy({ className }: P) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <Defs />
      <circle cx="200" cy="200" r="190" fill="url(#g-glow-rose)" opacity=".5" />
      <g stroke={PANEL_STROKE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M200 40 C300 40 340 120 340 200 C340 290 280 344 214 346 L214 372 L186 372 L186 346 C120 344 60 290 60 200 C60 120 100 40 200 40 Z" fill="url(#g-rose)" />
        <path d="M200 66 C284 66 314 132 314 200 C314 276 262 322 200 322 C138 322 86 276 86 200 C86 132 116 66 200 66 Z" fill="url(#g-fluid)" />
        {/* placenta */}
        <path d="M232 74 C276 80 302 108 308 140 C290 130 262 120 236 120 C226 104 226 88 232 74 Z" fill="url(#g-rose-deep)" />
        {/* baby, curled */}
        <path d="M206 170 C258 168 290 214 280 262 C270 306 222 322 186 302 C160 288 158 256 178 240 C196 226 214 214 206 170 Z" fill="url(#g-sand)" />
        <circle cx="168" cy="164" r="40" fill="url(#g-sand)" />
        <path d="M196 196 C214 206 222 224 214 240" />
        <path d="M150 160 q6 -6 12 0" />
        {/* cord */}
        <path d="M244 128 C262 160 232 190 236 226" strokeDasharray="2 4" />
      </g>
    </svg>
  );
}

export function ChapterBirth({ className }: P) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <Defs />
      <circle cx="200" cy="170" r="150" fill="url(#g-glow)" opacity=".6" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = Math.PI + (i / 11) * Math.PI;
        return <path key={i} d={`M${200 + Math.cos(a) * 160} ${190 + Math.sin(a) * 160} L${200 + Math.cos(a) * 182} ${190 + Math.sin(a) * 182}`} stroke="#5CC1C0" strokeWidth="2" strokeLinecap="round" />;
      })}
      <g stroke={PANEL_STROKE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="172" cy="118" r="38" fill="url(#g-sand)" />
        <path d="M112 360 C104 270 120 196 172 186 C226 176 270 220 282 300 L288 360 Z" fill="url(#g-teal)" />
        <path d="M130 262 C170 236 240 236 274 262 C256 300 160 304 130 262 Z" fill="#FFE6E8" />
        <circle cx="236" cy="236" r="22" fill="url(#g-sand)" />
        <path d="M134 268 C170 290 236 292 272 262" />
      </g>
    </svg>
  );
}

export function ChapterAfter({ className }: P) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <Defs />
      <circle cx="200" cy="200" r="170" fill="url(#g-glow-rose)" opacity=".55" />
      <g stroke={PANEL_STROKE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M200 340 C120 296 70 236 70 170 C70 122 104 90 146 90 C172 90 190 104 200 122 C210 104 228 90 254 90 C296 90 330 122 330 170 C330 236 280 296 200 340 Z" fill="url(#g-rose)" />
        <circle cx="168" cy="168" r="30" fill="url(#g-sand)" />
        <path d="M122 290 C118 236 136 206 168 204 C196 202 214 222 222 250" fill="url(#g-teal)" />
        <circle cx="236" cy="230" r="20" fill="url(#g-sand)" />
        <path d="M206 262 C226 276 254 272 266 250" />
        {/* leaves of healing */}
        <path d="M300 70 C320 50 350 50 360 60 C350 84 320 92 300 70 Z" fill="url(#g-teal)" />
        <path d="M300 70 L280 96" />
      </g>
    </svg>
  );
}

export function ChapterMidlife({ className }: P) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <Defs />
      <circle cx="200" cy="220" r="170" fill="url(#g-glow)" opacity=".5" />
      {/* moon phases across the sky */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 60 + i * 70;
        const y = 80 - Math.sin((i / 4) * Math.PI) * 34;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="16" fill="rgba(244,251,251,.15)" stroke={PANEL_STROKE} strokeWidth="1.2" />
            <circle cx={x + (i - 2) * 7} cy={y} r="16" fill={i === 2 ? "#F4FBFB" : "#023E3E"} opacity={i === 2 ? 0.9 : 1} />
          </g>
        );
      })}
      <g stroke={PANEL_STROKE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* lotus */}
        <path d="M200 330 C170 300 160 250 200 196 C240 250 230 300 200 330 Z" fill="url(#g-rose)" />
        <path d="M200 330 C150 320 110 290 100 236 C150 236 186 270 200 330 Z" fill="url(#g-teal)" />
        <path d="M200 330 C250 320 290 290 300 236 C250 236 214 270 200 330 Z" fill="url(#g-teal)" />
        <path d="M200 330 C160 336 120 330 80 300 M200 330 C240 336 280 330 320 300" />
        <path d="M120 360 H280" strokeDasharray="2 6" />
      </g>
    </svg>
  );
}

export const chapterArt = {
  cycles: ChapterCycles,
  conceiving: ChapterConceiving,
  pregnancy: ChapterPregnancy,
  birth: ChapterBirth,
  after: ChapterAfter,
  midlife: ChapterMidlife,
} as const;

/* Small decorative uterus for the bento */
export function WombSpot({ className }: P) {
  return (
    <svg viewBox="40 80 320 240" className={className} fill="none" aria-hidden="true" data-draw>
      <Defs />
      <Womb />
    </svg>
  );
}
