import type { ReactNode } from 'react'
import './module-cover.css'

/*
 * Cover art for the curriculum cards.
 *
 * Every card shows a blue-tinted cover. If a real photo exists for a module, add its slug
 * to PHOTO_SLUGS and drop the file into /public/media/modules/<slug>.webp (720x320):
 * the photo is shown with the same blue duotone so all covers look like one set.
 * Until then the card shows a matching illustration, so nothing is ever blank or broken.
 */
const PHOTO_SLUGS: string[] = []

const C1 = '#29c0ee'
const C2 = '#4aa3e8'
const C3 = '#8fb4ff'
const W = '#e8f6ff'
const PANEL = 'rgba(255,255,255,0.07)'
const LINE = 'rgba(160,220,255,0.55)'

const shape = { fill: PANEL, stroke: LINE, strokeWidth: 1.5 } as const
const glow = { fill: C1, opacity: 0.9 } as const

function Bars({ x, y, values, w = 9, gap = 6, h = 46 }: { x: number; y: number; values: number[]; w?: number; gap?: number; h?: number }) {
  return (
    <g>
      {values.map((v, i) => (
        <rect key={i} x={x + i * (w + gap)} y={y + h - v * h} width={w} height={v * h} rx={2} fill={i === values.length - 1 ? C1 : C2} opacity={i === values.length - 1 ? 1 : 0.6} />
      ))}
    </g>
  )
}

function Phone({ x, y, children }: { x: number; y: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="62" height="112" rx="10" {...shape} />
      <rect x="22" y="6" width="18" height="3" rx="1.5" fill={LINE} />
      {children}
    </g>
  )
}

const SCENES: Record<number, ReactNode> = {
  // 1 Foundations of Digital Marketing & AI: laptop with analytics + AI chip
  1: (
    <g>
      <rect x="92" y="40" width="150" height="86" rx="8" {...shape} />
      <path d="M78 134h178l-10 8H88z" fill={PANEL} stroke={LINE} strokeWidth="1.5" />
      <Bars x={106} y={62} values={[0.35, 0.5, 0.42, 0.7, 0.9]} />
      <polyline points="106,96 130,86 152,92 178,70 222,56" fill="none" stroke={W} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="222" cy="56" r="4" {...glow} />
      <rect x="248" y="34" width="40" height="40" rx="8" fill="rgba(41,192,238,0.16)" stroke={C1} strokeWidth="1.8" />
      <text x="268" y="60" textAnchor="middle" fontSize="16" fontWeight="800" fill={W} fontFamily="Arial, sans-serif">AI</text>
      {[44, 54, 64].map((o) => <path key={o} d={`M248 ${o}h-8M288 ${o}h8`} stroke={C1} strokeWidth="1.8" strokeLinecap="round" />)}
      <path d="M242 70l6-6" stroke={C1} strokeWidth="1.5" strokeDasharray="3 3" />
    </g>
  ),
  // 2 Audience research & personas
  2: (
    <g>
      {[[110, 0.9], [180, 1], [250, 0.9]].map(([cx, s], i) => (
        <g key={i} transform={`translate(${cx} ${i === 1 ? 62 : 74}) scale(${s})`}>
          <circle r="22" {...shape} />
          <circle cy="-5" r="7.5" fill={i === 1 ? C1 : C2} />
          <path d="M-13 14c2-9 8-12 13-12s11 3 13 12" fill={i === 1 ? C1 : C2} opacity="0.85" />
        </g>
      ))}
      <path d="M130 70C150 90 160 90 160 82M230 70C210 90 200 90 200 82" fill="none" stroke={C3} strokeWidth="1.5" strokeDasharray="4 4" />
      {[[100, 112, 54], [153, 120, 54], [206, 112, 54]].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height="6" rx="3" fill={LINE} opacity="0.6" />
          <rect x={x} y={y + 12} width={w * 0.6} height="6" rx="3" fill={i === 1 ? C1 : C2} opacity="0.8" />
        </g>
      ))}
      <circle cx="180" cy="32" r="5" {...glow} />
      <path d="M180 37v6" stroke={C1} strokeWidth="2" />
    </g>
  ),
  // 3 Branding, content & copywriting
  3: (
    <g>
      <rect x="86" y="34" width="116" height="94" rx="8" {...shape} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={98 + i * 26} y="46" width="20" height="20" rx="5" fill={[C1, C2, C3, W][i]} opacity={[1, 0.85, 0.8, 0.9][i]} />)}
      <text x="98" y="96" fontSize="22" fontWeight="800" fill={W} fontFamily="Arial, sans-serif">Aa</text>
      {[0, 1].map((i) => <rect key={i} x="98" y={106 + i * 9} width={i ? 52 : 82} height="4.5" rx="2.2" fill={LINE} opacity="0.7" />)}
      <g transform="translate(218 40) rotate(28)">
        <rect width="14" height="78" rx="4" fill="rgba(41,192,238,0.2)" stroke={C1} strokeWidth="1.8" />
        <path d="M0 78l7 16 7-16z" fill={C1} />
        <rect y="6" width="14" height="9" fill={C1} opacity="0.5" />
      </g>
      <path d="M238 44c18 6 26 22 22 40" fill="none" stroke={C3} strokeWidth="1.5" strokeDasharray="3 4" />
    </g>
  ),
  // 4 Graphic design
  4: (
    <g>
      <rect x="92" y="34" width="150" height="96" rx="6" {...shape} />
      <circle cx="132" cy="80" r="26" fill="rgba(41,192,238,0.25)" stroke={C1} strokeWidth="1.8" />
      <rect x="150" y="60" width="52" height="52" rx="10" fill="rgba(143,180,255,0.22)" stroke={C3} strokeWidth="1.8" />
      <path d="M186 50l24 12-24 12z" fill={W} opacity="0.9" />
      {[[92, 34], [242, 34], [92, 130], [242, 130]].map(([x, y], i) => <rect key={i} x={x - 4} y={y - 4} width="8" height="8" fill="#071a2f" stroke={C1} strokeWidth="1.6" />)}
      <path d="M252 62c18-8 30 4 24 22s-22 18-22 18" fill="none" stroke={C1} strokeWidth="2" />
      <circle cx="254" cy="102" r="4" fill={W} />
      <path d="M254 102l-18 6" stroke={C1} strokeWidth="1.2" strokeDasharray="2 3" />
    </g>
  ),
  // 5 Website development & WordPress
  5: (
    <g>
      <rect x="82" y="32" width="170" height="100" rx="8" {...shape} />
      <path d="M82 50h170" stroke={LINE} strokeWidth="1.2" />
      {[0, 1, 2].map((i) => <circle key={i} cx={94 + i * 11} cy="41" r="3" fill={[C1, C2, C3][i]} />)}
      <rect x="94" y="60" width="146" height="26" rx="5" fill="rgba(41,192,238,0.2)" stroke={C1} strokeWidth="1.2" />
      {[0, 1, 2].map((i) => <rect key={i} x={94 + i * 50} y="94" width="44" height="30" rx="5" fill={PANEL} stroke={LINE} strokeWidth="1.2" />)}
      <text x="267" y="72" fontSize="22" fontWeight="800" fill={C1} fontFamily="monospace">{'</>'}</text>
      <circle cx="272" cy="108" r="17" fill="rgba(41,192,238,0.14)" stroke={C1} strokeWidth="1.8" />
      <text x="272" y="115" textAnchor="middle" fontSize="19" fontWeight="800" fill={W} fontFamily="Georgia, serif">W</text>
    </g>
  ),
  // 6 SEO
  6: (
    <g>
      <rect x="84" y="34" width="168" height="26" rx="13" {...shape} />
      <circle cx="102" cy="47" r="6" fill="none" stroke={C1} strokeWidth="2" />
      <path d="M107 52l5 5" stroke={C1} strokeWidth="2" strokeLinecap="round" />
      <rect x="120" y="44" width="70" height="6" rx="3" fill={LINE} opacity="0.7" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="84" y={72 + i * 20} width="22" height="14" rx="4" fill={i === 0 ? C1 : PANEL} stroke={i === 0 ? C1 : LINE} strokeWidth="1.2" />
          <text x="95" y={83 + i * 20} textAnchor="middle" fontSize="9" fontWeight="800" fill={i === 0 ? '#071a2f' : W} fontFamily="Arial, sans-serif">{i + 1}</text>
          <rect x="114" y={74 + i * 20} width={110 - i * 18} height="5" rx="2.5" fill={i === 0 ? W : LINE} opacity={i === 0 ? 0.9 : 0.55} />
          <rect x="114" y={82 + i * 20} width={74 - i * 10} height="4" rx="2" fill={LINE} opacity="0.4" />
        </g>
      ))}
      <Bars x={262} y={74} values={[0.3, 0.5, 0.75, 1]} w={8} gap={5} h={54} />
      <path d="M262 72l14-8 12-4 10-8" fill="none" stroke={W} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  ),
  // 7 Google Ads / SEM
  7: (
    <g>
      <rect x="86" y="32" width="158" height="102" rx="8" {...shape} />
      <rect x="98" y="44" width="134" height="18" rx="9" fill="rgba(255,255,255,0.08)" stroke={LINE} strokeWidth="1.2" />
      <circle cx="109" cy="53" r="4.5" fill="none" stroke={C1} strokeWidth="1.8" />
      <rect x="98" y="72" width="134" height="26" rx="6" fill="rgba(41,192,238,0.18)" stroke={C1} strokeWidth="1.4" />
      <rect x="104" y="77" width="22" height="9" rx="2.5" fill={C1} />
      <text x="115" y="85" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#071a2f" fontFamily="Arial, sans-serif">Ad</text>
      <rect x="132" y="78" width="80" height="5" rx="2.5" fill={W} opacity="0.85" />
      <rect x="132" y="87" width="56" height="4" rx="2" fill={LINE} opacity="0.5" />
      {[0, 1].map((i) => <rect key={i} x="98" y={106 + i * 10} width={110 - i * 30} height="4" rx="2" fill={LINE} opacity="0.4" />)}
      <circle cx="268" cy="74" r="26" fill="rgba(41,192,238,0.12)" stroke={C1} strokeWidth="1.8" />
      <path d="M268 74l-10-14M268 74h16M268 74l-8 16" stroke={C1} strokeWidth="1.2" />
      <text x="268" y="79" textAnchor="middle" fontSize="15" fontWeight="800" fill={W} fontFamily="Arial, sans-serif">₹</text>
      <path d="M258 112l8-8 8 4 10-12" fill="none" stroke={W} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  // 8 Social media marketing (organic)
  8: (
    <g>
      <Phone x={128} y={26}>
        <circle cx="14" cy="22" r="6" fill={C1} />
        <rect x="24" y="19" width="26" height="4" rx="2" fill={LINE} />
        <rect x="8" y="34" width="46" height="34" rx="6" fill="rgba(41,192,238,0.2)" stroke={C1} strokeWidth="1.2" />
        <path d="M12 62l12-12 8 8 8-12 10 14" fill="none" stroke={W} strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="8" y="76" width="30" height="4" rx="2" fill={LINE} />
        <rect x="8" y="85" width="44" height="4" rx="2" fill={LINE} opacity="0.5" />
      </Phone>
      {[[94, 52, '♥'], [226, 44, '↗'], [96, 104, '•••'], [232, 98, '★']].map(([x, y, g], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r="15" fill="rgba(41,192,238,0.14)" stroke={i % 2 ? C3 : C1} strokeWidth="1.6" />
          <text x={x as number} y={(y as number) + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill={W} fontFamily="Arial, sans-serif">{g}</text>
        </g>
      ))}
      <path d="M108 56l20 6M212 52l-22 14M110 100l18-8M218 98l-26-6" stroke={C3} strokeWidth="1.2" strokeDasharray="3 4" opacity="0.8" />
    </g>
  ),
  // 9 Meta ads
  9: (
    <g>
      <rect x="86" y="34" width="112" height="98" rx="10" {...shape} />
      <rect x="96" y="44" width="92" height="50" rx="6" fill="rgba(41,192,238,0.2)" stroke={C1} strokeWidth="1.2" />
      <path d="M118 74c0-9 5-14 11-14s11 14 17 14 8-5 8-10-4-9-8-9-11 14-17 14-11-5-11-9" fill="none" stroke={W} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="96" y="102" width="62" height="5" rx="2.5" fill={LINE} />
      <rect x="96" y="112" width="40" height="4" rx="2" fill={LINE} opacity="0.5" />
      <rect x="156" y="108" width="32" height="14" rx="7" fill={C1} />
      <rect x="214" y="44" width="78" height="88" rx="10" {...shape} />
      <Bars x={226} y={58} values={[0.4, 0.6, 0.5, 0.85]} w={11} gap={6} h={44} />
      <text x="226" y="120" fontSize="12" fontWeight="800" fill={C1} fontFamily="Arial, sans-serif">ROAS 5x</text>
      <path d="M198 84h16" stroke={C3} strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="214" cy="84" r="3.5" {...glow} />
    </g>
  ),
  // 10 Email marketing
  10: (
    <g>
      <rect x="96" y="52" width="142" height="86" rx="8" {...shape} />
      <path d="M96 58l71 48 71-48" fill="none" stroke={C1} strokeWidth="2" strokeLinejoin="round" />
      <rect x="116" y="26" width="102" height="62" rx="6" fill="rgba(41,192,238,0.16)" stroke={LINE} strokeWidth="1.4" />
      <text x="167" y="64" textAnchor="middle" fontSize="26" fontWeight="800" fill={W} fontFamily="Arial, sans-serif">@</text>
      <rect x="130" y="74" width="74" height="4" rx="2" fill={LINE} opacity="0.7" />
      <circle cx="252" cy="62" r="14" fill={C1} />
      <text x="252" y="67" textAnchor="middle" fontSize="14" fontWeight="800" fill="#071a2f" fontFamily="Arial, sans-serif">3</text>
      <path d="M256 100l22-10-8 22-6-8z" fill="rgba(143,180,255,0.3)" stroke={C3} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M262 110l-14 8" stroke={C3} strokeWidth="1.2" strokeDasharray="2 3" />
    </g>
  ),
  // 11 E-commerce, affiliate & performance
  11: (
    <g>
      <path d="M88 52h24l14 54h84l12-40H122" fill="rgba(41,192,238,0.14)" stroke={C1} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="140" cy="122" r="8" fill="#071a2f" stroke={C1} strokeWidth="2" />
      <circle cx="206" cy="122" r="8" fill="#071a2f" stroke={C1} strokeWidth="2" />
      <rect x="146" y="70" width="22" height="22" rx="3" fill={PANEL} stroke={LINE} strokeWidth="1.4" />
      <path d="M146 78h22M157 70v22" stroke={LINE} strokeWidth="1.2" />
      <rect x="176" y="74" width="22" height="18" rx="3" fill={PANEL} stroke={LINE} strokeWidth="1.4" />
      <g transform="translate(244 46)">
        <path d="M0 10l12-10h28v22l-12 10H0z" fill="rgba(41,192,238,0.2)" stroke={C1} strokeWidth="1.8" strokeLinejoin="round" />
        <text x="20" y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill={W} fontFamily="Arial, sans-serif">₹</text>
      </g>
      <path d="M244 112l14-12 10 6 18-18" fill="none" stroke={W} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M278 88h-9m9 0v9" stroke={W} strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  // 12 Analytics, reporting & automation
  12: (
    <g>
      <rect x="78" y="30" width="204" height="104" rx="8" {...shape} />
      <path d="M92 118h104" stroke={LINE} strokeWidth="1.2" />
      <polyline points="92,104 114,86 134,94 158,66 180,74 196,52" fill="none" stroke={C1} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M92 104L114 86 134 94 158 66 180 74 196 52V118H92z" fill="rgba(41,192,238,0.14)" />
      <circle cx="196" cy="52" r="4" fill={W} />
      <circle cx="244" cy="68" r="26" fill="none" stroke="rgba(160,220,255,0.25)" strokeWidth="10" />
      <circle cx="244" cy="68" r="26" fill="none" stroke={C1} strokeWidth="10" strokeDasharray="100 164" transform="rotate(-90 244 68)" />
      <text x="244" y="73" textAnchor="middle" fontSize="13" fontWeight="800" fill={W} fontFamily="Arial, sans-serif">61%</text>
      <rect x="216" y="104" width="52" height="5" rx="2.5" fill={LINE} opacity="0.7" />
      <rect x="216" y="114" width="34" height="4" rx="2" fill={LINE} opacity="0.45" />
      <g transform="translate(88 40)">
        <path d="M0 8h18M10 0l8 8-8 8" fill="none" stroke={C3} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  ),
  // 13 Generative AI
  13: (
    <g>
      {[[92, 46], [92, 80], [92, 114], [160, 36], [160, 66], [160, 96], [160, 126], [228, 56], [228, 106]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i < 3 ? 7 : i < 7 ? 8 : 9} fill={i >= 7 ? C1 : 'rgba(41,192,238,0.16)'} stroke={i >= 7 ? W : C2} strokeWidth="1.6" />
      ))}
      {[[92, 46], [92, 80], [92, 114]].flatMap(([x1, y1]) => [[160, 36], [160, 66], [160, 96], [160, 126]].map(([x2, y2]) => (
        <path key={`${x1}${y1}${x2}${y2}`} d={`M${x1 + 7} ${y1}L${x2 - 8} ${y2}`} stroke={C3} strokeWidth="0.9" opacity="0.55" />
      )))}
      {[[160, 36], [160, 66], [160, 96], [160, 126]].flatMap(([x1, y1]) => [[228, 56], [228, 106]].map(([x2, y2]) => (
        <path key={`${x1}${y1}${x2}${y2}`} d={`M${x1 + 8} ${y1}L${x2 - 9} ${y2}`} stroke={C1} strokeWidth="1" opacity="0.7" />
      )))}
      <path d="M284 60l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill={C1} />
      <path d="M262 112l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z" fill={W} opacity="0.9" />
      <path d="M300 98l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z" fill={C3} />
    </g>
  ),
  // 14 Career readiness
  14: (
    <g>
      <rect x="100" y="56" width="136" height="76" rx="9" {...shape} />
      <path d="M150 56v-8a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v8" fill="none" stroke={C1} strokeWidth="2" />
      <path d="M100 88h136" stroke={LINE} strokeWidth="1.4" />
      <rect x="158" y="82" width="20" height="14" rx="3" fill="#071a2f" stroke={C1} strokeWidth="1.8" />
      <circle cx="268" cy="62" r="22" fill="rgba(41,192,238,0.18)" stroke={C1} strokeWidth="2" />
      <path d="M257 62l8 8 14-16" fill="none" stroke={W} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(250 98)">
        <path d="M0 26l14-14 10 8 16-22" fill="none" stroke={C1} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 0h10v10" fill="none" stroke={C1} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x="114" y="104" width="64" height="5" rx="2.5" fill={LINE} opacity="0.7" />
      <rect x="114" y="114" width="42" height="4" rx="2" fill={LINE} opacity="0.4" />
    </g>
  ),
}

interface ModuleCoverProps {
  slug: string
  order: number
  label: string
}

export function ModuleCover({ slug, order, label }: ModuleCoverProps) {
  const hasPhoto = PHOTO_SLUGS.includes(slug)
  return (
    <div className={`mcover ${hasPhoto ? 'mcover--photo' : ''}`} aria-hidden="true">
      {hasPhoto ? (
        <img className="mcover__photo" src={`/media/modules/${slug}.webp`} width={720} height={320} loading="lazy" decoding="async" alt="" />
      ) : (
        <svg className="mcover__art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" focusable="false">
          {SCENES[order] ?? SCENES[1]}
        </svg>
      )}
      <span className="mcover__num">{String(order).padStart(2, '0')}</span>
      <span className="mcover__chip">{label}</span>
    </div>
  )
}
