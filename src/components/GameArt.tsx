import { useId } from 'react'
import type { ReactNode } from 'react'

import type { ArtId } from './artIds.ts'

const OUTLINE = { stroke: 'rgb(20 8 40 / 0.55)', strokeWidth: 2, strokeLinejoin: 'round' } as const

function wedge(cx: number, cy: number, r: number, from: number, to: number): string {
  const p = (a: number) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`
  return `M${cx} ${cy} L${p(from)} A${r} ${r} 0 0 1 ${p(to)}Z`
}

/** Cartoon-style motifs, drawn in a 200 x 150 box. The bottom 40px stay free for the title. */
function motif(id: ArtId): ReactNode {
  switch (id) {
    case 'wolf':
      return (
        <g {...OUTLINE}>
          <circle cx="100" cy="58" r="44" fill="#f4efff" opacity="0.92" />
          <path
            d="M58 100 L60 46 L82 64 Q100 56 118 64 L140 46 L142 100 Q122 118 100 118 Q78 118 58 100Z"
            fill="#241a3d"
          />
          <path d="M82 98 Q100 86 118 98 Q112 116 100 116 Q88 116 82 98Z" fill="#9a90c4" />
          <path d="M72 74 L88 80 L80 86Z M128 74 L112 80 L120 86Z" fill="#ffd84a" stroke="none" />
          <ellipse cx="100" cy="96" rx="6" ry="4" fill="#120b22" stroke="none" />
        </g>
      )
    case 'pig':
      return (
        <g {...OUTLINE}>
          <path d="M66 52 L72 30 L86 44Z M134 52 L128 30 L114 44Z" fill="#ff7aa8" />
          <circle cx="100" cy="72" r="38" fill="#ff9ec1" />
          <ellipse cx="100" cy="82" rx="17" ry="12" fill="#ff6f9f" />
          <circle cx="94" cy="82" r="2.6" fill="#7a1b44" stroke="none" />
          <circle cx="106" cy="82" r="2.6" fill="#7a1b44" stroke="none" />
          <circle cx="84" cy="62" r="8" fill="#fff" />
          <circle cx="116" cy="62" r="8" fill="#fff" />
          <circle cx="86" cy="64" r="4" fill="#2a1233" stroke="none" />
          <circle cx="114" cy="64" r="4" fill="#2a1233" stroke="none" />
          <path d="M74 32 L82 12 L92 26 L100 8 L108 26 L118 12 L126 32Z" fill="#ffd23f" />
        </g>
      )
    case 'pyramid':
      return (
        <g {...OUTLINE}>
          <circle cx="132" cy="34" r="22" fill="#ffb347" stroke="none" />
          <path d="M40 100 L100 20 L160 100Z" fill="#f2c36b" />
          <path d="M100 20 L160 100 L112 100Z" fill="#c98f3d" />
          <path d="M84 100 L100 74 L116 100Z" fill="#3a2410" />
          <path d="M20 104 Q100 88 180 104 L180 112 L20 112Z" fill="#d9a24f" stroke="none" />
        </g>
      )
    case 'gems':
      return (
        <g {...OUTLINE}>
          <path d="M100 18 L136 46 L100 98 L64 46Z" fill="#4fd8ff" />
          <path d="M64 46 L136 46 L100 98Z" fill="#1ea7d8" />
          <path d="M100 18 L82 46 L118 46Z" fill="#c9f6ff" />
          <path d="M40 58 L62 70 L48 96 L28 74Z" fill="#ff5fb7" />
          <path d="M160 58 L172 74 L152 96 L138 70Z" fill="#ffd84a" />
        </g>
      )
    case 'dog':
      return (
        <g {...OUTLINE}>
          <ellipse cx="62" cy="62" rx="16" ry="30" fill="#5a3418" transform="rotate(12 62 62)" />
          <ellipse cx="138" cy="62" rx="16" ry="30" fill="#5a3418" transform="rotate(-12 138 62)" />
          <circle cx="100" cy="64" r="36" fill="#b8793a" />
          <ellipse cx="100" cy="80" rx="22" ry="16" fill="#f4d6a8" />
          <ellipse cx="100" cy="72" rx="8" ry="5.5" fill="#1b1b1b" stroke="none" />
          <circle cx="86" cy="56" r="6" fill="#fff" />
          <circle cx="114" cy="56" r="6" fill="#fff" />
          <circle cx="87" cy="57" r="3" fill="#1b1b1b" stroke="none" />
          <circle cx="113" cy="57" r="3" fill="#1b1b1b" stroke="none" />
          <path d="M92 88 Q100 96 108 88 L108 100 Q100 106 92 100Z" fill="#ff6d8a" />
        </g>
      )
    case 'helmet':
      return (
        <g {...OUTLINE}>
          <path d="M60 20 Q100 -6 140 20 L134 36 Q100 14 66 36Z" fill="#d63a2e" />
          <path
            d="M62 56 Q62 28 100 28 Q138 28 138 56 L138 98 L122 102 L118 80 L82 80 L78 102 L62 98Z"
            fill="#d49a3a"
          />
          <path d="M82 54 L118 54 L118 66 L106 66 L106 82 L94 82 L94 66 L82 66Z" fill="#2a1608" />
          <path
            d="M70 48 Q100 36 130 48"
            fill="none"
            stroke="#fff1b8"
            strokeWidth="3"
            strokeOpacity="0.7"
          />
        </g>
      )
    case 'snowflake':
      return (
        <g stroke="#e8fbff" strokeWidth="6" strokeLinecap="round" fill="none">
          <path
            d="M20 104 L62 52 L84 76 L108 38 L134 78 L150 62 L184 104Z"
            fill="#8fd0f0"
            stroke="rgb(20 8 40 / 0.5)"
            strokeWidth="2"
          />
          {[0, 60, 120].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 100 56)`}>
              <path d="M100 14 L100 98 M88 24 L100 36 L112 24 M88 88 L100 76 L112 88" />
            </g>
          ))}
        </g>
      )
    case 'fruit':
      return (
        <g {...OUTLINE}>
          <circle cx="100" cy="68" r="28" fill="#ff9a2e" />
          <path d="M100 40 Q108 28 120 30" fill="none" stroke="#3c8a2e" strokeWidth="4" />
          <ellipse cx="52" cy="76" rx="22" ry="15" fill="#ffe14a" transform="rotate(-28 52 76)" />
          <circle cx="152" cy="86" r="14" fill="#e0243c" />
          <circle cx="172" cy="74" r="14" fill="#e0243c" />
          <path
            d="M152 72 Q162 44 176 60 M172 60 Q170 50 160 46"
            fill="none"
            stroke="#3c8a2e"
            strokeWidth="3"
          />
        </g>
      )
    case 'stag':
      return (
        <g {...OUTLINE}>
          <path
            d="M80 70 L60 40 L48 18 M60 40 L40 36 M72 56 L58 62 M120 70 L140 40 L152 18 M140 40 L160 36 M128 56 L142 62"
            fill="none"
            stroke="#ffcf5a"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d="M72 62 L128 62 L112 112 L100 116 L88 112Z" fill="#8a4a1e" />
          <path d="M92 96 L108 96 L104 112 L96 112Z" fill="#e9c79b" />
          <circle cx="88" cy="76" r="4" fill="#fff" stroke="none" />
          <circle cx="112" cy="76" r="4" fill="#fff" stroke="none" />
        </g>
      )
    case 'eagle':
      return (
        <g {...OUTLINE}>
          <path d="M100 56 L16 30 Q34 70 60 76 Q36 84 28 100 Q70 94 100 80Z" fill="#7a4a22" />
          <path d="M100 56 L184 30 Q166 70 140 76 Q164 84 172 100 Q130 94 100 80Z" fill="#7a4a22" />
          <circle cx="100" cy="52" r="20" fill="#fff" />
          <path d="M96 54 L112 60 L98 70Z" fill="#ffc21f" />
          <circle cx="92" cy="48" r="3.4" fill="#1b1b1b" stroke="none" />
          <path d="M84 70 L116 70 L108 104 L92 104Z" fill="#a8672d" />
        </g>
      )
    case 'car':
      return (
        <g {...OUTLINE}>
          <path
            d="M16 92 L60 92 M10 78 L50 78"
            stroke="#fff"
            strokeWidth="3"
            strokeOpacity="0.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M44 88 L56 66 Q60 58 72 58 L128 58 Q140 58 148 72 L162 86 Q172 88 172 98 L172 102 L44 102Z"
            fill="#e8194f"
          />
          <path d="M70 64 L90 64 L90 80 L62 80Z M96 64 L126 64 L142 80 L96 80Z" fill="#9fe7ff" />
          <circle cx="76" cy="102" r="14" fill="#1a1a22" />
          <circle cx="142" cy="102" r="14" fill="#1a1a22" />
          <circle cx="76" cy="102" r="6" fill="#cfd4e6" stroke="none" />
          <circle cx="142" cy="102" r="6" fill="#cfd4e6" stroke="none" />
          <rect x="52" y="106" width="116" height="4" rx="2" fill="#3de6ff" stroke="none" />
        </g>
      )
    case 'apple':
      return (
        <g {...OUTLINE}>
          <path
            d="M100 44 Q70 30 56 58 Q46 92 74 108 Q88 114 100 106 Q112 114 126 108 Q154 92 144 58 Q130 30 100 44Z"
            fill="#e5252f"
          />
          <path
            d="M100 44 Q100 28 110 18"
            fill="none"
            stroke="#5b3a1a"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M104 30 Q124 14 140 26 Q122 40 104 30Z" fill="#4fbf3d" />
          <path
            d="M72 58 Q76 50 84 48"
            fill="none"
            stroke="#fff"
            strokeOpacity="0.6"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      )
    case 'skull':
      return (
        <g {...OUTLINE}>
          <path
            d="M30 34 L170 100 M170 34 L30 100"
            stroke="#e9d9b0"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M60 64 Q60 22 100 22 Q140 22 140 64 Q140 80 126 86 L126 100 L74 100 L74 86 Q60 80 60 64Z"
            fill="#f5eedb"
          />
          <ellipse cx="84" cy="64" rx="11" ry="13" fill="#1a0f2b" />
          <ellipse cx="116" cy="64" rx="11" ry="13" fill="#1a0f2b" />
          <path d="M96 80 L100 72 L104 80Z" fill="#1a0f2b" />
          <path
            d="M86 92 L86 100 M100 92 L100 100 M114 92 L114 100"
            stroke="#1a0f2b"
            strokeWidth="3"
          />
        </g>
      )
    case 'cards':
      return (
        <g {...OUTLINE}>
          <g transform="rotate(-16 70 90)">
            <rect x="40" y="24" width="64" height="88" rx="8" fill="#fff" />
            <path
              d="M72 46 Q56 62 62 72 Q70 76 72 70 Q74 76 82 72 Q88 62 72 46Z"
              fill="#161616"
              stroke="none"
            />
          </g>
          <g transform="rotate(14 130 90)">
            <rect x="96" y="22" width="64" height="88" rx="8" fill="#fff" />
            <path
              d="M128 70 Q112 56 112 46 Q112 38 120 38 Q126 38 128 44 Q130 38 136 38 Q144 38 144 46 Q144 56 128 70Z"
              fill="#e5252f"
              stroke="none"
            />
          </g>
        </g>
      )
    case 'roulette':
      return (
        <g {...OUTLINE}>
          <circle cx="100" cy="62" r="50" fill="#5b3414" />
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d={wedge(100, 62, 42, (i * Math.PI) / 6, ((i + 1) * Math.PI) / 6)}
              fill={i % 2 ? '#161616' : '#d92b3a'}
              strokeWidth="1"
            />
          ))}
          <circle cx="100" cy="62" r="18" fill="#e6b84a" />
          <circle cx="100" cy="62" r="6" fill="#fff4c4" stroke="none" />
          <circle cx="132" cy="38" r="5" fill="#fff" stroke="none" />
        </g>
      )
    case 'crown':
      return (
        <g {...OUTLINE}>
          <path d="M34 98 L26 38 L66 66 L100 22 L134 66 L174 38 L166 98Z" fill="#ffc933" />
          <rect x="34" y="92" width="132" height="14" rx="4" fill="#e39a10" />
          <circle cx="26" cy="36" r="7" fill="#ff5a7a" />
          <circle cx="100" cy="20" r="8" fill="#4fd8ff" />
          <circle cx="174" cy="36" r="7" fill="#ff5a7a" />
          <circle cx="70" cy="86" r="5" fill="#d92b3a" stroke="none" />
          <circle cx="100" cy="86" r="5" fill="#4fd8ff" stroke="none" />
          <circle cx="130" cy="86" r="5" fill="#d92b3a" stroke="none" />
        </g>
      )
    case 'chips':
      return (
        <g {...OUTLINE}>
          {[
            [100, 96, '#d92b3a'],
            [100, 84, '#2f6bff'],
            [100, 72, '#d92b3a'],
            [100, 60, '#1b1b22'],
          ].map(([cx, cy, fill]) => (
            <g key={`${cy}`}>
              <ellipse cx={cx as number} cy={cy as number} rx="40" ry="14" fill={fill as string} />
              <ellipse
                cx={cx as number}
                cy={cy as number}
                rx="26"
                ry="8"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
            </g>
          ))}
          <ellipse cx="150" cy="104" rx="26" ry="9" fill="#27b35a" />
          <ellipse cx="150" cy="96" rx="26" ry="9" fill="#27b35a" />
        </g>
      )
    case 'rocket':
      return (
        <g {...OUTLINE}>
          <path d="M100 100 Q84 130 100 142 Q116 130 100 100Z" fill="#ffb02e" />
          <path d="M70 100 Q64 40 100 14 Q136 40 130 100Z" fill="#f2f5ff" />
          <path d="M70 100 L50 112 L66 70Z M130 100 L150 112 L134 70Z" fill="#e8194f" />
          <circle cx="100" cy="58" r="14" fill="#4fd8ff" />
          <circle cx="95" cy="53" r="4" fill="#fff" stroke="none" />
          <rect x="84" y="86" width="32" height="8" fill="#e8194f" stroke="none" />
        </g>
      )
    case 'bomb':
      return (
        <g {...OUTLINE}>
          <circle cx="94" cy="76" r="38" fill="#26262e" />
          <circle cx="82" cy="62" r="9" fill="#fff" opacity="0.28" stroke="none" />
          <rect
            x="110"
            y="30"
            width="20"
            height="14"
            rx="3"
            fill="#8a8a96"
            transform="rotate(30 120 37)"
          />
          <path d="M132 34 Q146 22 150 38" fill="none" stroke="#e9d9b0" strokeWidth="4" />
          <path d="M150 38 L158 26 L148 30 L152 18 L142 28Z" fill="#ffd23f" stroke="none" />
          <path d="M150 106 L172 90 L168 112Z" fill="#4fe38a" />
        </g>
      )
    case 'plinko':
      return (
        <g {...OUTLINE}>
          {[0, 1, 2, 3].map((row) =>
            Array.from({ length: row + 2 }, (_, i) => (
              <circle
                key={`${row}-${i}`}
                cx={100 + (i - (row + 1) / 2) * 30}
                cy={30 + row * 22}
                r="5"
                fill="#f4efff"
                stroke="none"
              />
            )),
          )}
          <circle cx="112" cy="14" r="9" fill="#ff4d8d" />
          <path
            d="M40 112 L40 100 M80 112 L80 100 M120 112 L120 100 M160 112 L160 100"
            stroke="#f4efff"
            strokeWidth="3"
          />
        </g>
      )
    case 'star':
      return (
        <g {...OUTLINE}>
          <path
            d="M100 14 L118 52 L160 56 L128 84 L138 124 L100 102 L62 124 L72 84 L40 56 L82 52Z"
            fill="#ffd23f"
            transform="translate(0 -10) scale(1 0.95)"
          />
          <path
            d="M34 30 L38 40 L48 44 L38 48 L34 58 L30 48 L20 44 L30 40Z M168 20 L171 28 L179 31 L171 34 L168 42 L165 34 L157 31 L165 28Z"
            fill="#fff"
            stroke="none"
          />
        </g>
      )
    case 'dice':
      return (
        <g {...OUTLINE}>
          <g transform="rotate(-12 70 70)">
            <rect x="34" y="30" width="62" height="62" rx="12" fill="#fff" />
            <circle cx="52" cy="48" r="5.5" fill="#d92b3a" stroke="none" />
            <circle cx="78" cy="48" r="5.5" fill="#d92b3a" stroke="none" />
            <circle cx="65" cy="61" r="5.5" fill="#d92b3a" stroke="none" />
            <circle cx="52" cy="74" r="5.5" fill="#d92b3a" stroke="none" />
            <circle cx="78" cy="74" r="5.5" fill="#d92b3a" stroke="none" />
          </g>
          <g transform="rotate(14 132 78)">
            <rect x="100" y="42" width="58" height="58" rx="11" fill="#fff" />
            <circle cx="116" cy="58" r="5.5" fill="#161616" stroke="none" />
            <circle cx="142" cy="58" r="5.5" fill="#161616" stroke="none" />
            <circle cx="116" cy="84" r="5.5" fill="#161616" stroke="none" />
            <circle cx="142" cy="84" r="5.5" fill="#161616" stroke="none" />
          </g>
        </g>
      )
    case 'coin':
      return (
        <g {...OUTLINE}>
          <ellipse cx="100" cy="66" rx="44" ry="44" fill="#ffc933" />
          <circle cx="100" cy="66" r="32" fill="#f2a815" />
          <path
            d="M100 42 L108 60 L128 62 L113 75 L118 94 L100 84 L82 94 L87 75 L72 62 L92 60Z"
            fill="#ffe27a"
            stroke="none"
          />
        </g>
      )
  }
}

interface GameArtProps {
  art: ArtId
  hue: number
}

/** Illustrated cover: sky, light rays, a cartoon motif and foreground hills. Pure SVG, no image files. */
export function GameArt({ art, hue }: GameArtProps) {
  const uid = useId()
  const sky = `${uid}-sky`
  const glow = `${uid}-glow`
  return (
    <svg
      className="wl-game__svg"
      viewBox="0 0 200 150"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={`hsl(${hue + 20} 85% 58%)`} />
          <stop offset="1" stopColor={`hsl(${hue - 10} 80% 22%)`} />
        </linearGradient>
        <radialGradient id={glow} cx="0.5" cy="0.42" r="0.55">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="200" height="150" fill={`url(#${sky})`} />
      <g opacity="0.16" fill="#fff">
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            d={`M100 62 L${100 + 220 * Math.cos((i * Math.PI) / 5)} ${62 + 220 * Math.sin((i * Math.PI) / 5)} L${100 + 220 * Math.cos(((i + 0.5) * Math.PI) / 5)} ${62 + 220 * Math.sin(((i + 0.5) * Math.PI) / 5)}Z`}
          />
        ))}
      </g>
      <rect width="200" height="150" fill={`url(#${glow})`} />
      <g fill="#fff" opacity="0.8">
        <circle cx="22" cy="24" r="1.8" />
        <circle cx="176" cy="18" r="1.4" />
        <circle cx="166" cy="64" r="1.6" />
        <circle cx="30" cy="70" r="1.3" />
        <circle cx="150" cy="30" r="1.2" />
      </g>
      <path
        d="M0 112 Q40 96 80 108 T160 104 T200 110 L200 150 L0 150Z"
        fill={`hsl(${hue} 60% 14%)`}
        opacity="0.85"
      />
      <g transform="translate(0 -6)">{motif(art)}</g>
    </svg>
  )
}
