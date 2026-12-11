import { memo, useId, type CSSProperties } from 'react'
import type { Points } from './game'

const participation: Record<Points, number> = { 0: 72, 10: 17, 15: 30, 30: 47, 60: 66, 85: 83, 100: 100 }
const audienceRows = [
  { seats: 42, y: 180, scale: .78, offset: 4 },
  { seats: 40, y: 208, scale: .96, offset: 13 },
  { seats: 39, y: 239, scale: 1.12, offset: 1 },
] as const

export const ArenaAudience = memo(function ArenaAudience({ points }: { points: Points }) {
  return <g className="arena-audience">
    {audienceRows.map(({ seats, y, scale, offset }, row) => (
      <g className={`audience-row audience-row-${row}`} key={y}>
        {Array.from({ length: seats }, (_, i) => {
          const reacts = (i * 37 + row * 23) % 101 < participation[points]
          const flags = points >= 30 && (i + row * 3) % (points === 100 ? 5 : 9) === 0
          const head = (i * 7 + row) % 5
          const style = { '--crowd-delay': `${(i * (points >= 30 ? 36 : 19) + row * 123) % 650}ms`, '--fan-coat': ['#6586a5', '#436684', '#567294', '#8a9aba'][i % 4] } as CSSProperties
          return <g key={i} transform={`translate(${offset + i * (1060 / seats)} ${y + (i * 7) % 6}) scale(${scale})`}>
            <g className="arena-spectator" data-reacts={reacts} style={style}>
              <path className="fan-body" d="M-6-11h12v3h4V8h-20V-8h4z" />
              <path fill={['#a18180', '#8d91a8', '#ad9999', '#7994aa', '#a188a3'][head]} d="M-4-23h8v3h3v7H4v3h-8v-3h-3v-7h3z" />
              {head % 2 === 0 && <path className="fan-body" d="M-6-23h12v4h-12zM4-21h6v2H4z" />}
              <path className="fan-arms-down" d="M-10-5h5v11h-5zm15 0h5v11H5z" />
              {reacts && <path className="fan-arms-up" d="M-10-8h5v-6h-4v-7h-4v9h3zm15 0h5v-4h3v-9H9v7H5z" />}
              {flags && <g className="fan-pennant">
                <path fill="#a0b9cb" d="M12-38h2v27h-2z" />
                <path className="fan-flag" d="M14-37h17v3h-4v3h4v3H14z" />
              </g>}
            </g>
          </g>
        })}
      </g>
    ))}
  </g>
})

export const ArenaLighting = memo(function ArenaLighting() {
  const wash = useId()
  const glow = useId()
  return <g className="arena-lighting">
    <defs>
      <radialGradient id={wash} cx="54%" cy="67%" r="65%">
        <stop offset="0" stopColor="var(--arena-wash)" stopOpacity=".56" />
        <stop offset="1" stopColor="var(--arena-dark)" stopOpacity=".86" />
      </radialGradient>
      <linearGradient id={glow} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
        <stop offset="0" stopColor="var(--arena-beam)" stopOpacity=".64" />
        <stop offset="1" stopColor="var(--arena-beam)" stopOpacity=".12" />
      </linearGradient>
    </defs>
    <path className="arena-wash" fill={`url(#${wash})`} d="M0 0h1060v460H0z" />
    <g className="arena-spotlights" fill={`url(#${glow})`}>
      <path className="arena-beam arena-beam-left" d="M334 88h21l326 322H545z" />
      <path className="arena-beam arena-beam-right" d="M721 88h20L475 414H345z" />
      <path className="arena-beam arena-beam-center" d="M512 79h28l65 333H455z" />
      <path className="arena-fault-light" d="M437 89h12l72 321H365z" />
    </g>
    <g className="arena-lamp-rig">
      <path fill="#263e60" d="M300 64h465v5H300zM320 69h4v18h-4zM749 69h4v18h-4zM510 69h4v11h-4zM541 69h4v11h-4z" />
      <path fill="#132b47" d="M323 78h33v16h-33zM716 78h34v16h-34zM509 71h37v13h-37z" />
      <path className="arena-lamps" fill="var(--arena-beam)" d="M328 83h9v6h-9zm15 0h9v6h-9zm379 0h9v6h-9zm14 0h9v6h-9zM514 76h9v5h-9zm16 0h9v5h-9z" />
    </g>
  </g>
})

const celebrationColors = ['#fff0a0', '#ffc565', '#f19df4', '#6ceced', '#ff7698']
const ribbons = Array.from({ length: 76 }, (_, index) => ({
  x: 245 + (index * 79) % 581,
  start: (index * 97) % 580,
  drift: -70 + (index * 43) % 141,
  width: index % 3 ? 5 : 8,
  color: celebrationColors[index % celebrationColors.length],
}))

export function ArenaCelebration({ points, age }: { points: Points; age: number }) {
  if (age < 0 || points < 30) return null
  if (points === 100) return <g>
    {ribbons.map(({ x, start, drift, width, color }, index) => {
      const t = (age - start) / 1270
      if (t < 0 || t > 1) return null
      return <rect key={index} fill={color} x={Math.round(x + drift * t)} y={Math.round(62 + t * (278 + start % 65))}
        width={width} height={Math.sin(t * 18 + index) > 0 ? 4 : 9} opacity={Math.min(1, (1 - t) * 3)} />
    })}
  </g>

  const count = points === 85 ? 22 : points === 60 ? 12 : 6
  return <g fill="var(--arena-beam)">
    {ribbons.slice(0, count).map(({ x, start }, index) => {
      const t = (age - start * .6) / 630
      if (t < 0 || t > 1) return null
      return <path key={index} transform={`translate(${x} ${155 + (index * 31) % 114}) scale(${points === 85 ? 1.25 : .8})`} opacity={Math.sin(t * Math.PI)}
        d="M-2-7h4v5h5v4H2v5h-4V2h-5v-4h5z" />
    })}
  </g>
}
