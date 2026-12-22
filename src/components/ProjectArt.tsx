import { Braces, BriefcaseBusiness, UserRound } from "lucide-react";

function Voice() {
  return (
    <svg viewBox="0 0 400 240" fill="none">
      <defs>
        <linearGradient id="voice-line">
          <stop stopColor="#4753ff" />
          <stop offset=".3" stopColor="#899aff" />
          <stop offset=".5" stopColor="#fcfaff" />
          <stop offset=".7" stopColor="#e0a3ff" />
          <stop offset="1" stopColor="#804eff" />
        </linearGradient>
      </defs>
      {Array.from({ length: 42 }, (_, i) => {
        const a = i / 41;
        return (
          <path
            key={i}
            stroke="url(#voice-line)"
            strokeWidth="1.2"
            opacity=".78"
            d={`M -8 ${122 + 10 * a} C 65 ${60 + a * 150}, 69 ${233 - a * 180}, 139 ${110 + a * 36} S 190 ${-55 + a * 228}, 215 ${114 + a * 20} S 250 ${260 - a * 299}, 292 ${112 + a * 20} S 372 ${88 + a * 45}, 408 ${135 - a * 35}`}
          />
        );
      })}
    </svg>
  );
}

function Analytics() {
  return (
    <svg viewBox="0 0 400 240" fill="none">
      <g transform="translate(50,36) rotate(-7 150 84)">
        <rect y="8" width="300" height="180" rx="14" fill="#36795b" opacity=".25" />
        <rect width="300" height="180" rx="14" fill="#102f2b" />
        <path
          stroke="#37524d"
          strokeDasharray="4 4"
          d="M22 56H278 M22 94H278 M22 132H278"
        />
        {[33, 57, 44, 75, 63, 103, 94, 126, 116, 155, 136, 180].map((h, i) => (
          <rect
            key={i}
            x={24 + i * 21.8}
            width="12"
            y={158 - h * 0.64}
            height={h * 0.64}
            rx="3"
            fill="#2a655b"
          />
        ))}
        <path
          stroke="#baff96"
          strokeWidth="3"
          strokeLinejoin="round"
          d="M22 123L54 91L83 103L112 70L147 87L175 51L209 68L270 23"
        />
        <circle cx="270" cy="23" r="5" fill="#baff96" />
        <circle cx="24" cy="22" r="4" fill="#c6ffd0" />
        <path d="M36 22H96" stroke="#829b92" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Recruitment() {
  return (
    <svg viewBox="0 0 400 240" fill="none">
      <rect x="48" y="30" width="304" height="180" rx="16" fill="#172554" />
      <rect x="64" y="46" width="76" height="148" rx="10" fill="#1e3a8a" />
      <rect x="78" y="62" width="48" height="8" rx="4" fill="#93c5fd" />
      <rect x="78" y="84" width="40" height="7" rx="3.5" fill="#60a5fa" opacity=".7" />
      <rect x="78" y="102" width="44" height="7" rx="3.5" fill="#60a5fa" opacity=".7" />
      <rect x="78" y="120" width="34" height="7" rx="3.5" fill="#60a5fa" opacity=".7" />
      <BriefcaseBusiness x="83" y="146" width="28" height="28" color="#dbeafe" strokeWidth="1.8" />
      {[0, 1, 2].map((row) => (
        <g key={row} transform={`translate(156 ${50 + row * 48})`}>
          <rect width="180" height="38" rx="10" fill="#eff6ff" />
          <circle cx="22" cy="19" r="12" fill="#bfdbfe" />
          <UserRound x="13" y="10" width="18" height="18" color="#1d4ed8" strokeWidth="1.8" />
          <rect x="44" y="10" width={88 - row * 14} height="7" rx="3.5" fill="#1e40af" />
          <rect x="44" y="22" width={60 - row * 8} height="6" rx="3" fill="#93c5fd" />
          <rect x="146" y="12" width="24" height="14" rx="7" fill={row === 0 ? "#2563eb" : "#dbeafe"} />
        </g>
      ))}
    </svg>
  );
}

export function ProjectArt({ kind }: { kind: string }) {
  return (
    <div aria-hidden className={"art " + kind}>
      {kind === "voice" ? (
        <Voice />
      ) : kind === "ads" ? (
        <Analytics />
      ) : kind === "hiredesk" ? (
        <Recruitment />
      ) : (
        <Braces />
      )}
    </div>
  );
}
