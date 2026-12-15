import type { ReactNode } from 'react';
import type { ArtKind } from './data';

const NAVY = '#12194f';
const INDIGO = '#4f46e5';
const INDIGO_L = '#818cf8';
const CYAN = '#22d3ee';
const SOFT = '#e0e7ff';
const SLATE = '#64748b';
const SILVER = '#cbd5e1';
const WHITE = '#ffffff';

function gearPath(cx: number, cy: number, teeth: number, rOut: number, rIn: number): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const p = [
      [a, rIn],
      [a + step * 0.2, rOut],
      [a + step * 0.5, rOut],
      [a + step * 0.7, rIn],
    ];
    for (const [ang, r] of p) {
      pts.push((cx + Math.cos(ang) * r).toFixed(2) + ',' + (cy + Math.sin(ang) * r).toFixed(2));
    }
  }
  return 'M' + pts.join(' L') + ' Z';
}

function pins(x: number, y: number, n: number, gap: number, vertical = false): ReactNode {
  return Array.from({ length: n }, (_, i) => (
    <rect
      key={i}
      x={vertical ? x : x + i * gap}
      y={vertical ? y + i * gap : y}
      width="3"
      height="3"
      fill="#fbbf24"
    />
  ));
}

function draw(kind: ArtKind): ReactNode {
  switch (kind) {
    case 'board':
      return (
        <>
          <rect x="12" y="30" width="96" height="62" rx="6" fill={INDIGO} />
          <rect x="6" y="40" width="22" height="22" rx="2" fill={SILVER} />
          <rect x="6" y="70" width="16" height="14" rx="2" fill={NAVY} />
          <rect x="52" y="48" width="34" height="14" rx="2" fill={NAVY} />
          <circle cx="94" cy="76" r="4" fill={CYAN} />
          <rect x="34" y="22" width="60" height="6" fill={NAVY} />
          <rect x="34" y="94" width="60" height="6" fill={NAVY} />
          {pins(36, 23.5, 12, 5)}
          {pins(36, 95.5, 12, 5)}
          <circle cx="44" cy="76" r="8" fill="none" stroke={SOFT} strokeWidth="2" />
        </>
      );
    case 'esp32':
      return (
        <>
          <rect x="30" y="12" width="60" height="98" rx="5" fill={NAVY} />
          <rect x="34" y="12" width="52" height="22" fill={WHITE} opacity="0.9" />
          <path d="M38 30 V18 H46 V30 H54 V18 H62 V30 H70 V18 H78 V30" fill="none" stroke={NAVY} strokeWidth="2.5" />
          <rect x="40" y="44" width="40" height="34" rx="2" fill={SILVER} />
          <text x="60" y="65" textAnchor="middle" fontSize="9" fontWeight="700" fill={NAVY}>ESP32</text>
          <rect x="44" y="90" width="14" height="14" rx="2" fill={SILVER} />
          <circle cx="72" cy="96" r="3.5" fill={CYAN} />
          {pins(25, 40, 12, 5, true)}
          {pins(92, 40, 12, 5, true)}
        </>
      );
    case 'sbc':
      return (
        <>
          <rect x="8" y="26" width="104" height="70" rx="6" fill="#0f766e" />
          <rect x="44" y="44" width="28" height="28" rx="2" fill={SILVER} />
          <rect x="78" y="40" width="14" height="12" fill={NAVY} />
          <rect x="92" y="30" width="22" height="16" fill={SILVER} />
          <rect x="92" y="50" width="22" height="16" fill={SILVER} />
          <rect x="92" y="70" width="22" height="20" fill="#94a3b8" />
          <rect x="14" y="88" width="10" height="9" fill={NAVY} />
          <rect x="30" y="88" width="10" height="9" fill={NAVY} />
          <rect x="14" y="30" width="60" height="7" fill={NAVY} />
          {pins(16, 31.5, 18, 3.3)}
          <circle cx="20" cy="56" r="3" fill={CYAN} />
        </>
      );
    case 'resistors': {
      const colors = [
        ['#92400e', '#000', '#dc2626'],
        ['#dc2626', '#7c3aed', '#f59e0b'],
        ['#f59e0b', '#111827', '#16a34a'],
      ];
      return (
        <>
          {colors.map((c, i) => (
            <g key={i} transform={'translate(0 ' + (i * 28 + 22) + ')'}>
              <line x1="6" y1="8" x2="114" y2="8" stroke={SLATE} strokeWidth="3" />
              <rect x="30" y="0" width="60" height="16" rx="8" fill="#fcd9a8" />
              <rect x="40" y="0" width="5" height="16" fill={c[0]} />
              <rect x="52" y="0" width="5" height="16" fill={c[1]} />
              <rect x="64" y="0" width="5" height="16" fill={c[2]} />
              <rect x="78" y="0" width="4" height="16" fill="#d4a017" />
            </g>
          ))}
        </>
      );
    }
    case 'capacitors':
      return (
        <>
          {[[34, 38, 56], [76, 48, 46]].map(([x, y, h], i) => (
            <g key={i}>
              <rect x={x - 14} y={y} width="28" height={h} rx="4" fill={i ? INDIGO : NAVY} />
              <rect x={x - 14} y={y} width="8" height={h} rx="2" fill={SILVER} opacity="0.85" />
              <ellipse cx={x} cy={y} rx="14" ry="4" fill={SILVER} />
              <line x1={x - 5} y1={y + h} x2={x - 5} y2={y + h + 14} stroke={SLATE} strokeWidth="2.5" />
              <line x1={x + 5} y1={y + h} x2={x + 5} y2={y + h + 10} stroke={SLATE} strokeWidth="2.5" />
            </g>
          ))}
          <circle cx="98" cy="96" r="9" fill="#f59e0b" />
          <line x1="94" y1="104" x2="94" y2="112" stroke={SLATE} strokeWidth="2" />
          <line x1="102" y1="104" x2="102" y2="112" stroke={SLATE} strokeWidth="2" />
        </>
      );
    case 'breadboard':
      return (
        <>
          <rect x="8" y="22" width="104" height="76" rx="5" fill="#f1f5f9" stroke={SILVER} strokeWidth="2" />
          <line x1="14" y1="30" x2="106" y2="30" stroke="#ef4444" strokeWidth="1.5" />
          <line x1="14" y1="36" x2="106" y2="36" stroke={INDIGO} strokeWidth="1.5" />
          <line x1="14" y1="84" x2="106" y2="84" stroke="#ef4444" strokeWidth="1.5" />
          <line x1="14" y1="90" x2="106" y2="90" stroke={INDIGO} strokeWidth="1.5" />
          <rect x="10" y="57" width="100" height="6" fill={SILVER} />
          {[0, 1, 2, 3].flatMap((r) =>
            Array.from({ length: 20 }, (_, c) => (
              <circle key={r + '-' + c} cx={16 + c * 4.7} cy={(r < 2 ? 44 + r * 6 : 66 + (r - 2) * 6)} r="1.3" fill={SLATE} />
            )),
          )}
          <path d="M28 44 V28" stroke={CYAN} strokeWidth="3" />
          <circle cx="60" cy="72" r="4" fill="#ef4444" />
        </>
      );
    case 'jumpers': {
      const cols = ['#ef4444', '#f59e0b', '#22c55e', CYAN, INDIGO_L, '#a855f7'];
      return (
        <>
          {cols.map((c, i) => (
            <path key={i} d={'M' + (18 + i * 5) + ' 100 C ' + (10 + i * 14) + ' 50, ' + (50 + i * 10) + ' 90, ' + (66 + i * 8) + ' 24'} fill="none" stroke={c} strokeWidth="4.5" strokeLinecap="round" />
          ))}
          <rect x="12" y="98" width="38" height="8" rx="2" fill={NAVY} />
          <rect x="64" y="16" width="44" height="8" rx="2" fill={NAVY} />
        </>
      );
    }
    case 'driver':
      return (
        <>
          <rect x="14" y="20" width="92" height="82" rx="5" fill="#b91c1c" />
          <rect x="34" y="28" width="52" height="40" fill={NAVY} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={38 + i * 8} y="22" width="4" height="14" fill={SLATE} />
          ))}
          <rect x="18" y="76" width="20" height="20" fill="#2563eb" />
          <rect x="82" y="76" width="20" height="20" fill="#2563eb" />
          <rect x="46" y="82" width="28" height="8" fill={NAVY} />
          <circle cx="60" cy="48" r="4" fill={CYAN} />
        </>
      );
    case 'ultrasonic':
      return (
        <>
          <rect x="10" y="26" width="100" height="56" rx="5" fill="#2563eb" />
          <circle cx="36" cy="54" r="19" fill={SILVER} />
          <circle cx="36" cy="54" r="12" fill={NAVY} />
          <circle cx="84" cy="54" r="19" fill={SILVER} />
          <circle cx="84" cy="54" r="12" fill={NAVY} />
          <rect x="52" y="44" width="16" height="12" fill={NAVY} />
          {pins(42, 86, 4, 8)}
          <rect x="40" y="82" width="4" height="12" fill="#fbbf24" />
          <rect x="48" y="82" width="4" height="12" fill="#fbbf24" />
          <rect x="56" y="82" width="4" height="12" fill="#fbbf24" />
          <rect x="64" y="82" width="4" height="12" fill="#fbbf24" />
        </>
      );
    case 'imu':
      return (
        <>
          <rect x="28" y="30" width="64" height="60" rx="5" fill="#0ea5e9" />
          <rect x="46" y="48" width="28" height="24" rx="2" fill={NAVY} />
          <circle cx="36" cy="38" r="3" fill={WHITE} />
          <circle cx="84" cy="82" r="3" fill={WHITE} />
          <path d="M60 24 V8 M56 12 L60 6 L64 12" stroke={CYAN} strokeWidth="2.5" fill="none" />
          <path d="M96 60 H114 M110 56 L116 60 L110 64" stroke={INDIGO} strokeWidth="2.5" fill="none" />
          <path d="M26 100 L12 112 M12 106 V113 H19" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
          {pins(34, 93, 8, 6)}
        </>
      );
    case 'dht':
      return (
        <>
          <rect x="34" y="12" width="52" height="68" rx="6" fill="#3b82f6" />
          {Array.from({ length: 6 }, (_, r) =>
            Array.from({ length: 5 }, (_, c) => (
              <rect key={r + '-' + c} x={41 + c * 8} y={20 + r * 9} width="5" height="5" rx="1" fill={NAVY} opacity="0.55" />
            )),
          )}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={44 + i * 14} y="80" width="4" height="26" fill={SILVER} />
          ))}
        </>
      );
    case 'ir':
      return (
        <>
          <rect x="14" y="34" width="92" height="52" rx="5" fill="#0f766e" />
          <ellipse cx="38" cy="30" rx="10" ry="14" fill={WHITE} opacity="0.9" />
          <ellipse cx="38" cy="30" rx="6" ry="9" fill="#fca5a5" />
          <ellipse cx="60" cy="30" rx="10" ry="14" fill={NAVY} />
          <circle cx="84" cy="62" r="9" fill="#fbbf24" />
          <rect x="80" y="59" width="8" height="6" fill={NAVY} />
          <circle cx="30" cy="68" r="3" fill={CYAN} />
          <rect x="46" y="62" width="16" height="12" fill={NAVY} />
          <path d="M24 12 L18 4 M38 8 V0 M52 12 L58 4" stroke={CYAN} strokeWidth="2" />
          {pins(40, 90, 3, 6)}
        </>
      );
    case 'soil':
      return (
        <>
          <rect x="40" y="10" width="40" height="78" rx="4" fill="#0f172a" />
          <rect x="46" y="16" width="28" height="60" rx="2" fill="#16a34a" />
          <path d="M60 22 V70 M52 22 V70 M68 22 V70" stroke="#bbf7d0" strokeWidth="2" />
          <path d="M40 88 H80 L72 108 H48 Z" fill="#92400e" />
          <rect x="48" y="96" width="24" height="4" fill="#78350f" />
        </>
      );
    case 'pressure':
      return (
        <>
          <rect x="28" y="28" width="64" height="58" rx="5" fill="#7c3aed" />
          <rect x="44" y="40" width="32" height="26" rx="3" fill={SILVER} />
          <circle cx="60" cy="53" r="6" fill={NAVY} />
          <circle cx="36" cy="36" r="3" fill={WHITE} />
          <circle cx="84" cy="78" r="3" fill={WHITE} />
          {pins(36, 89, 6, 8)}
          <path d="M18 18 q10 -8 20 0 M82 14 q10 -8 20 0" stroke={CYAN} strokeWidth="2.5" fill="none" />
        </>
      );
    case 'dcmotor':
      return (
        <>
          <rect x="22" y="38" width="40" height="38" rx="3" fill="#fbbf24" />
          <rect x="62" y="34" width="26" height="46" rx="3" fill="#f59e0b" />
          <rect x="14" y="52" width="10" height="10" fill={SILVER} />
          <circle cx="45" cy="57" r="7" fill="#d97706" />
          <circle cx="102" cy="57" r="17" fill={NAVY} />
          <circle cx="102" cy="57" r="9" fill={SILVER} />
          <circle cx="102" cy="57" r="3" fill={NAVY} />
          <line x1="22" y1="82" x2="14" y2="104" stroke="#ef4444" strokeWidth="2.5" />
          <line x1="30" y1="82" x2="30" y2="106" stroke="#111827" strokeWidth="2.5" />
        </>
      );
    case 'servo':
      return (
        <>
          <rect x="22" y="40" width="68" height="44" rx="4" fill="#2563eb" />
          <rect x="12" y="55" width="12" height="14" fill="#2563eb" />
          <rect x="88" y="55" width="12" height="14" fill="#2563eb" />
          <circle cx="42" cy="40" r="11" fill={NAVY} />
          <circle cx="42" cy="40" r="5" fill={SILVER} />
          <rect x="36" y="14" width="12" height="32" rx="5" fill={WHITE} stroke={SILVER} />
          <circle cx="42" cy="20" r="2" fill={NAVY} />
          <path d="M90 74 C104 74 104 96 112 100" stroke="#f59e0b" strokeWidth="3" fill="none" />
          <path d="M90 70 C108 70 108 92 112 94" stroke="#ef4444" strokeWidth="3" fill="none" />
        </>
      );
    case 'stepper':
      return (
        <>
          <rect x="24" y="28" width="64" height="64" rx="4" fill="#334155" />
          <rect x="24" y="28" width="64" height="12" fill="#1e293b" />
          <circle cx="56" cy="60" r="18" fill={SLATE} />
          <circle cx="56" cy="60" r="8" fill={SILVER} />
          <rect x="88" y="55" width="26" height="10" fill={SILVER} />
          {[[30, 34], [82, 34], [30, 86], [82, 86]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill={SILVER} />
          ))}
          <rect x="30" y="94" width="4" height="14" fill="#ef4444" />
          <rect x="38" y="94" width="4" height="14" fill="#2563eb" />
          <rect x="46" y="94" width="4" height="14" fill="#16a34a" />
          <rect x="54" y="94" width="4" height="14" fill="#fbbf24" />
        </>
      );
    case 'bearing':
      return (
        <>
          <circle cx="60" cy="60" r="44" fill={SILVER} />
          <circle cx="60" cy="60" r="44" fill="none" stroke={SLATE} strokeWidth="2" />
          <circle cx="60" cy="60" r="32" fill="#94a3b8" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return <circle key={i} cx={60 + Math.cos(a) * 26} cy={60 + Math.sin(a) * 26} r="5" fill={WHITE} stroke={SLATE} />;
          })}
          <circle cx="60" cy="60" r="16" fill={SILVER} stroke={SLATE} strokeWidth="2" />
          <circle cx="60" cy="60" r="9" fill="#e2e8f0" />
          <circle cx="60" cy="60" r="6" fill={NAVY} opacity="0.12" />
        </>
      );
    case 'pump':
      return (
        <>
          <rect x="22" y="44" width="52" height="42" rx="8" fill="#0ea5e9" />
          <rect x="74" y="56" width="22" height="18" rx="3" fill={NAVY} />
          <circle cx="48" cy="65" r="12" fill="#bae6fd" />
          <circle cx="48" cy="65" r="5" fill="#0369a1" />
          <path d="M96 62 C108 62 106 40 112 30" stroke="#bae6fd" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M112 16 q-6 8 0 12 q6 -4 0 -12z" fill={CYAN} />
          <path d="M22 62 C10 62 10 90 6 104" stroke="#ef4444" strokeWidth="2.5" fill="none" />
          <path d="M22 70 C14 72 16 92 14 106" stroke="#111827" strokeWidth="2.5" fill="none" />
        </>
      );
    case 'extrusion':
      return (
        <>
          <rect x="18" y="18" width="84" height="84" rx="8" fill={SILVER} stroke={SLATE} strokeWidth="2" />
          <rect x="48" y="48" width="24" height="24" rx="3" fill="#94a3b8" />
          <circle cx="60" cy="60" r="7" fill="#e2e8f0" stroke={SLATE} />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={'rotate(' + deg + ' 60 60)'}>
              <path d="M50 18 H70 V30 H66 V36 H54 V30 H50 Z" fill="#475569" />
              <path d="M52 41 H68 V47 H52 Z" fill="#94a3b8" />
            </g>
          ))}
        </>
      );
    case 'screws':
      return (
        <>
          <g transform="translate(26 20)">
            <rect x="0" y="0" width="18" height="12" rx="3" fill="#475569" />
            <rect x="6" y="12" width="6" height="56" fill={SILVER} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={i} x1="5" y1={18 + i * 7} x2="13" y2={20 + i * 7} stroke={SLATE} strokeWidth="1.5" />
            ))}
          </g>
          <g transform="translate(58 24)">
            <rect x="0" y="0" width="18" height="12" rx="3" fill="#475569" />
            <rect x="6" y="12" width="6" height="40" fill={SILVER} />
          </g>
          <polygon points="82,80 94,73 106,80 106,94 94,101 82,94" fill="#94a3b8" />
          <circle cx="94" cy="87" r="5" fill="#f8fafc" />
          <polygon points="52,92 60,87 68,92 68,102 60,107 52,102" fill="#94a3b8" />
          <circle cx="60" cy="97" r="3.5" fill="#f8fafc" />
        </>
      );
    case 'gear':
      return (
        <>
          <path d={gearPath(44, 62, 14, 36, 29)} fill={INDIGO} />
          <circle cx="44" cy="62" r="20" fill={INDIGO_L} />
          <circle cx="44" cy="62" r="7" fill={SOFT} />
          <path d={gearPath(92, 34, 9, 20, 15)} fill="#f59e0b" />
          <circle cx="92" cy="34" r="6" fill="#fde68a" />
          <path d={gearPath(94, 90, 8, 15, 11)} fill={CYAN} />
          <circle cx="94" cy="90" r="4" fill={SOFT} />
        </>
      );
    case 'filament':
      return (
        <>
          <ellipse cx="60" cy="60" rx="46" ry="46" fill={NAVY} />
          <circle cx="60" cy="60" r="38" fill={INDIGO} />
          {[34, 28, 22].map((r) => (
            <circle key={r} cx="60" cy="60" r={r} fill="none" stroke={INDIGO_L} strokeWidth="3" />
          ))}
          <circle cx="60" cy="60" r="14" fill={SOFT} />
          <circle cx="60" cy="60" r="7" fill={NAVY} />
          <path d="M96 78 C110 82 112 100 100 108" stroke={INDIGO_L} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      );
    case 'multimeter':
      return (
        <>
          <rect x="30" y="8" width="60" height="104" rx="9" fill="#f59e0b" />
          <rect x="36" y="14" width="48" height="26" rx="3" fill="#bbf7d0" />
          <text x="78" y="34" textAnchor="end" fontSize="16" fontWeight="700" fill={NAVY} fontFamily="monospace">12.4</text>
          <circle cx="60" cy="68" r="16" fill={NAVY} />
          <circle cx="60" cy="68" r="4" fill={WHITE} />
          <path d="M60 68 L68 58" stroke={CYAN} strokeWidth="3" />
          {[44, 60, 76].map((x) => (
            <circle key={x} cx={x} cy="98" r="5" fill={NAVY} />
          ))}
          <path d="M44 103 C20 108 16 80 12 70" stroke="#ef4444" strokeWidth="2.5" fill="none" />
          <path d="M76 103 C100 108 104 80 108 70" stroke="#111827" strokeWidth="2.5" fill="none" />
        </>
      );
    case 'solder':
      return (
        <>
          <rect x="6" y="64" width="60" height="16" rx="8" fill="#334155" transform="rotate(-25 36 72)" />
          <rect x="52" y="48" width="36" height="12" fill={SILVER} transform="rotate(-25 70 54)" />
          <polygon points="86,40 106,30 88,50" fill="#94a3b8" />
          <circle cx="107" cy="29" r="3" fill="#f97316" />
          <ellipse cx="60" cy="102" rx="40" ry="8" fill="#e2e8f0" />
          <path d="M26 102 q8 -12 16 0 t16 0 t16 0 t16 0" fill="none" stroke={SLATE} strokeWidth="3" />
          <path d="M95 12 q-6 -6 0 -10" stroke={CYAN} strokeWidth="2" fill="none" />
        </>
      );
    case 'calipers':
      return (
        <>
          <rect x="8" y="46" width="104" height="14" fill={SILVER} stroke={SLATE} />
          {Array.from({ length: 22 }, (_, i) => (
            <line key={i} x1={14 + i * 4.5} y1="46" x2={14 + i * 4.5} y2={i % 5 === 0 ? 55 : 51} stroke={SLATE} strokeWidth="1" />
          ))}
          <rect x="8" y="24" width="10" height="64" fill="#94a3b8" />
          <rect x="44" y="40" width="40" height="26" rx="4" fill={NAVY} />
          <rect x="48" y="44" width="32" height="12" rx="2" fill="#bbf7d0" />
          <rect x="44" y="66" width="10" height="26" fill="#94a3b8" />
          <rect x="44" y="24" width="10" height="16" fill="#94a3b8" />
          <circle cx="72" cy="62" r="2.5" fill={CYAN} />
        </>
      );
    case 'robotcar':
      return (
        <>
          <rect x="22" y="38" width="76" height="46" rx="8" fill={INDIGO} />
          <rect x="34" y="46" width="30" height="22" rx="3" fill={NAVY} />
          <rect x="70" y="48" width="20" height="16" rx="2" fill="#0f766e" />
          <rect x="8" y="48" width="14" height="30" rx="4" fill={NAVY} />
          <rect x="98" y="48" width="14" height="30" rx="4" fill={NAVY} />
          <rect x="30" y="86" width="10" height="10" rx="2" fill="#fbbf24" />
          <rect x="55" y="86" width="10" height="10" rx="2" fill="#fbbf24" />
          <rect x="80" y="86" width="10" height="10" rx="2" fill="#fbbf24" />
          <path d="M35 98 V108 M60 98 V108 M85 98 V108" stroke={CYAN} strokeWidth="2" strokeDasharray="3 3" />
          <rect x="6" y="110" width="108" height="5" rx="2" fill={NAVY} />
          <circle cx="60" cy="30" r="5" fill={CYAN} />
        </>
      );
    case 'weather':
      return (
        <>
          <circle cx="40" cy="38" r="16" fill="#fbbf24" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
            <line key={d} x1="40" y1="14" x2="40" y2="8" stroke="#fbbf24" strokeWidth="3" transform={'rotate(' + d + ' 40 38)'} />
          ))}
          <path d="M34 82 a14 14 0 0 1 4 -27 a20 20 0 0 1 38 4 a14 14 0 0 1 2 23 Z" fill={SOFT} stroke={INDIGO_L} strokeWidth="2" />
          <rect x="92" y="18" width="12" height="60" rx="6" fill={WHITE} stroke={NAVY} strokeWidth="3" />
          <circle cx="98" cy="86" r="10" fill="#ef4444" />
          <rect x="95" y="42" width="6" height="40" fill="#ef4444" />
          <path d="M44 96 l-4 10 M58 96 l-4 10 M72 96 l-4 10" stroke={CYAN} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'plant':
      return (
        <>
          <path d="M36 74 H84 L78 108 H42 Z" fill="#b45309" />
          <rect x="32" y="68" width="56" height="9" rx="3" fill="#d97706" />
          <path d="M60 68 V40" stroke="#15803d" strokeWidth="4" />
          <path d="M60 52 C42 52 36 38 36 28 C52 28 60 38 60 52Z" fill="#22c55e" />
          <path d="M60 46 C78 46 84 32 84 22 C68 22 60 32 60 46Z" fill="#16a34a" />
          <path d="M100 30 q-8 12 0 18 q8 -6 0 -18z" fill={CYAN} />
          <path d="M18 40 q-6 9 0 13 q6 -4 0 -13z" fill={CYAN} />
          <rect x="94" y="64" width="18" height="30" rx="3" fill={NAVY} />
          <circle cx="103" cy="74" r="3" fill={CYAN} />
        </>
      );
    case 'arm':
      return (
        <>
          <rect x="18" y="96" width="60" height="12" rx="3" fill={NAVY} />
          <rect x="34" y="84" width="28" height="14" rx="3" fill={INDIGO} />
          <path d="M48 86 L30 52" stroke={INDIGO_L} strokeWidth="10" strokeLinecap="round" />
          <circle cx="30" cy="52" r="8" fill={CYAN} />
          <path d="M30 52 L74 26" stroke={INDIGO} strokeWidth="9" strokeLinecap="round" />
          <circle cx="74" cy="26" r="7" fill={CYAN} />
          <path d="M74 26 L96 42 M74 26 L104 20" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
          <circle cx="48" cy="90" r="5" fill={CYAN} />
        </>
      );
  }
}

export function ProductArt({ kind, size = 120 }: { kind: ArtKind; size?: number }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-hidden="true"
      className="art"
      xmlns="http://www.w3.org/2000/svg"
    >
      {draw(kind)}
    </svg>
  );
}
