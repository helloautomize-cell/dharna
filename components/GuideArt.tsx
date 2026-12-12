"use client";
import { useState } from "react";

/* ---------- hero diagram: where the small cuts go (tap a port) ---------- */
const ports = [
  { id: "cam", x: 200, y: 214, label: "Camera", text: "A thin telescope goes in at the belly button and shows the pelvis on a screen, magnified." },
  { id: "l", x: 120, y: 240, label: "Instrument", text: "Slim instruments, about 5 mm wide, go in low on each side to hold and treat tissue." },
  { id: "r", x: 280, y: 240, label: "Instrument", text: "A third or fourth small cut is added only if the operation needs it." },
];
export function PortsDiagram() {
  const [on, setOn] = useState("cam");
  const p = ports.find((x) => x.id === on)!;
  return (
    <div className="relative">
      <svg viewBox="0 0 400 320" className="w-full" aria-hidden="true">
        <rect width="400" height="320" rx="32" fill="url(#ca-sand-bg)" />
        <circle cx="330" cy="60" r="60" fill="#fff" opacity=".4" />
        <ellipse cx="200" cy="300" rx="150" ry="14" fill="#023E3E" opacity=".1" filter="url(#ca-blur)" />
        {/* screen showing the view inside */}
        <g filter="url(#ca-ds)">
          <rect x="112" y="22" width="176" height="112" rx="16" fill="url(#ca-white)" />
          <rect x="122" y="32" width="156" height="92" rx="10" fill="url(#ca-screen)" />
          <path d="M200 112 C190 112 186 104 184 96 C176 92 168 84 168 70 C168 58 182 52 200 52 C218 52 232 58 232 70 C232 84 224 92 216 96 C214 104 210 112 200 112 Z" fill="#E29AA4" />
          <path d="M168 70 C156 68 148 62 144 56 M232 70 C244 68 252 62 256 56" stroke="#E29AA4" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="140" cy="56" rx="8" ry="6" fill="#F1D7B4" /><ellipse cx="260" cy="56" rx="8" ry="6" fill="#F1D7B4" />
          <rect x="192" y="134" width="16" height="14" fill="url(#ca-white)" />
        </g>
        {/* the tummy, seen from the side */}
        <g filter="url(#ca-ds)">
          <path d="M0 320 C20 250 100 208 200 208 C300 208 380 250 400 320 Z" fill="url(#ca-skin)" />
          <ellipse cx="130" cy="236" rx="40" ry="8" fill="#fff" opacity=".3" transform="rotate(-14 130 236)" />
        </g>
        {/* instruments */}
        <g filter="url(#ca-ds)">
          <path d="M200 212 V160" stroke="url(#ca-white)" strokeWidth="10" strokeLinecap="round" />
          <rect x="186" y="150" width="28" height="18" rx="6" fill="url(#ca-teal-d)" />
          <path d="M120 238 L70 168" stroke="url(#ca-white)" strokeWidth="7" strokeLinecap="round" />
          <path d="M66 162 l-10 -14 M72 160 l-2 -18" stroke="url(#ca-rose)" strokeWidth="6" strokeLinecap="round" />
          <path d="M280 238 L330 168" stroke="url(#ca-white)" strokeWidth="7" strokeLinecap="round" />
          <path d="M334 162 l10 -14 M328 160 l2 -18" stroke="url(#ca-rose)" strokeWidth="6" strokeLinecap="round" />
        </g>
        {ports.map((q) => (
          <g key={q.id}>
            {on === q.id && <circle cx={q.x} cy={q.y} r="20" fill="#fff" opacity=".7" className="a-ring" style={{ transformOrigin: `${q.x}px ${q.y}px`, transformBox: "view-box" }} />}
            <ellipse cx={q.x} cy={q.y} rx="10" ry="5" fill="#fff" />
            <ellipse cx={q.x} cy={q.y} rx="5" ry="2.4" fill={on === q.id ? "#0B8A8A" : "#A86A55"} />
          </g>
        ))}
      </svg>
      {ports.map((q) => (
        <button key={q.id} onClick={() => setOn(q.id)} aria-pressed={on === q.id} aria-label={`${q.label} port`}
          className="absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-teal-600"
          style={{ left: `${(q.x / 400) * 100}%`, top: `${(q.y / 320) * 100}%` }} />
      ))}
      <div key={on} className="pop mt-4 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-line">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">{p.label} · tap a dot</p>
        <p className="mt-1 text-[0.95rem] leading-snug">{p.text}</p>
      </div>
    </div>
  );
}

/* ---------- conditions: one womb, a different area lit for each ---------- */
export function WombMap({ k }: { k: string }) {
  const hl = "#0B8A8A";
  return (
    <svg viewBox="0 0 400 300" className="w-full" aria-hidden="true">
      <rect width="400" height="300" rx="28" fill="url(#ca-rose-bg)" />
      <ellipse cx="200" cy="282" rx="120" ry="10" fill="#023E3E" opacity=".1" filter="url(#ca-blur)" />
      <g filter="url(#ca-ds)">
        <path d="M128 112 C100 108 82 96 70 80" stroke={k === "fert" ? "url(#ca-teal)" : "#EBA3AD"} strokeWidth="11" strokeLinecap="round" style={{ transition: "stroke .4s" }} />
        <path d="M272 112 C300 108 318 96 330 80" stroke={k === "fert" || k === "ectopic" ? "url(#ca-teal)" : "#EBA3AD"} strokeWidth="11" strokeLinecap="round" />
        <ellipse cx="62" cy="96" rx="24" ry="17" fill="url(#ca-sand)" />
        <ellipse cx="338" cy="96" rx="24" ry="17" fill="url(#ca-sand)" />
        <path d="M200 262 C178 262 170 242 166 222 C146 210 124 186 124 140 C124 104 156 84 200 84 C244 84 276 104 276 140 C276 186 254 210 234 222 C230 242 222 262 200 262 Z"
          fill="url(#ca-rose)" stroke={k === "hyst" ? hl : "transparent"} strokeWidth="5" strokeDasharray={k === "hyst" ? "10 8" : undefined} style={{ transition: "stroke .4s" }} />
        <path d="M200 232 C186 204 170 168 170 140 C184 124 216 124 230 140 C230 168 214 204 200 232 Z" fill="#8A3443" opacity=".85" />
        <ellipse cx="170" cy="110" rx="22" ry="8" fill="#fff" opacity=".35" transform="rotate(-20 170 110)" />
      </g>
      {/* cyst */}
      <g style={{ opacity: k === "cyst" ? 1 : 0, transition: "opacity .4s" }}>
        <circle cx="354" cy="118" r="22" fill="url(#ca-teal)" opacity=".9" /><circle cx="348" cy="112" r="6" fill="#fff" opacity=".6" />
      </g>
      {/* fibroids */}
      <g style={{ opacity: k === "fibroid" ? 1 : 0, transition: "opacity .4s" }}>
        <circle cx="262" cy="114" r="20" fill="url(#ca-teal)" /><circle cx="140" cy="170" r="14" fill="url(#ca-teal)" /><circle cx="214" cy="160" r="10" fill="url(#ca-teal-d)" />
      </g>
      {/* endometriosis patches */}
      <g style={{ opacity: k === "endo" ? 1 : 0, transition: "opacity .4s" }}>
        {[[110, 200], [292, 196], [200, 276], [96, 130], [312, 140], [160, 250], [244, 252]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={5 + (i % 3) * 2} fill={hl} opacity=".85" />
        ))}
      </g>
      {/* ectopic */}
      <g style={{ opacity: k === "ectopic" ? 1 : 0, transition: "opacity .4s" }}>
        <circle cx="306" cy="94" r="10" fill="#fff" /><circle cx="306" cy="94" r="6" fill="url(#ca-rose)" />
        <circle cx="306" cy="94" r="16" stroke={hl} strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
      </g>
      {/* fertility dye flowing */}
      {k === "fert" && (
        <g>
          <circle r="5" fill="#fff"><animateMotion dur="2.4s" repeatCount="indefinite" path="M200 140 C230 120 260 112 272 112 C300 108 318 96 330 80" /></circle>
          <circle r="5" fill="#fff"><animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path="M200 140 C170 120 140 112 128 112 C100 108 82 96 70 80" /></circle>
        </g>
      )}
    </svg>
  );
}

