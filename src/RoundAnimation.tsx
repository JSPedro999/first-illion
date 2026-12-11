import { memo, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'framer-motion'
import { ArenaAudience, ArenaCelebration, ArenaLighting } from './ArenaAtmosphere'
import {
  driveEnd, driveStart, driveTime, faultAt, floor, fuelAtTime, hubX, hubY, intakeX, makeFuelSequence, parkedX,
  shootingX, type FuelSequence,
} from './fuelSequence'
import { PixelIcon } from './PixelArt'
import { ROUND_COUNT, tierScores, type Points } from './game'

const launchX = shootingX + 147
const launchY = 305
const idleFuel = makeFuelSequence(null)
const hopperSlots = Array.from({ length: tierScores[tierScores.length - 1] }, (_, index) => {
  const row = Math.floor(index / 10)
  return { index, x: 94 - index % 10 * 6.6 + row % 2 * 2, y: -80 - row * 3.55 }
})

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t
}

const paths = {
  a: 'M7 3h26l5 5-5 5H7L2 8z', b: 'M34 14l5-5 5 5v20l-5 5-5-5z',
  c: 'M34 45l5-5 5 5v20l-5 5-5-5z', d: 'M7 66h26l5 5-5 5H7l-5-5z',
  e: 'M-3 45l5-5 5 5v20l-5 5-5-5z', f: 'M-3 14l5-5 5 5v20l-5 5-5-5z',
  g: 'M7 35h26l5 5-5 5H7l-5-5z',
}
const digitSegments = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg']

const ScoreDigits = memo(function ScoreDigits({ score }: { score: number }) {
  return (
    <output className="arena-score-digits" aria-live="off" aria-label="Total score">
      <span className="sr-only">{score}</span>
      <svg viewBox="-5 0 155 79" shapeRendering="crispEdges" aria-hidden="true">
        {[...String(score).padStart(3, '0')].map((digit, index) => (
          <g key={index} transform={`translate(${index * 52} 0)`}>
            {Object.entries(paths).map(([segment, path]) => <path key={segment} d={path} fill={digitSegments[Number(digit)].includes(segment) ? 'currentColor' : '#28334a'} />)}
          </g>
        ))}
      </svg>
    </output>
  )
})

const Fuel = memo(function Fuel({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${Math.round(x)} ${Math.round(y)}) scale(${scale})`}>
    <path fill="#6e4e29" d="M-4-7h8v2h3v3h2v7H6v3H3v2h-7V8h-3V5h-2v-7h2v-3h3z" />
    <path fill="#ffc944" d="M-4-7h8v2h3v3h2v5H7v3H4v2h-8V6h-3V3h-2v-5h2v-3h3z" />
    <path fill="#fff098" d="M-4-6h5v2h-3v2h-4v-2h2z" /><path fill="#e7792e" d="M5 2h3v2H6v3H2V5h3z" />
  </g>
})

function Trench({ x, y, blue = false }: { x: number; y: number; blue?: boolean }) {
  return <g transform={`translate(${x} ${y})`}>
    <path fill="#0b1e38" d="M0 0h100v15H0zM0 15h9v49H0zM91 15h9v49h-9z" />
    <path fill={blue ? '#4e93dc' : '#c95e76'} d="M0 0h100v6H0z" />
    <path fill="#7896a8" d="M4 7h92v4H4zM4 16h3v43H4zM94 16h3v43h-3z" />
    <path fill={blue ? '#3467a4' : '#b45064'} d="M98 63l18-15h41l23 15z" />
    <path fill={blue ? '#659cde' : '#ec7690'} d="M98 63l18-15h41l-5 3h-33l-16 12z" />
  </g>
}

function Tower({ x, y, blue = false }: { x: number; y: number; blue?: boolean }) {
  const color = blue ? '#458ada' : '#d25373'
  return <g transform={`translate(${x} ${y})`}>
    <path fill="#152d46" d="M0-126h100v126H0z M0 0h100l13 15H-13z" />
    <path fill="#6c879f" d="M3-126h94v6H3zM3-116h5v110H3zM92-116h5v110h-5z" />
    <path fill="#27425f" d="M9-112h81v105H9z" />
    <path fill={color} d="M22-118h8V-5h-8zM71-118h8V-5h-8zM16-98h69v6H16zM16-72h69v6H16zM16-46h69v6H16z" />
    <path fill="#b9d1db" opacity=".56" d="M16-98h69v2H16zM16-72h69v2H16zM16-46h69v2H16z" />
  </g>
}

function Hub({ x, top, blue = false }: { x: number; top: number; blue?: boolean }) {
  const netId = useId()
  const frame = blue ? '#30537d' : '#783e62'
  const cap = blue ? '#648ccb' : '#db6386'
  const bright = blue ? '#7aace9' : '#ff8aa4'
  return <g transform={`translate(${x} ${top})`}>
    <defs><pattern id={netId} width="9" height="9" patternUnits="userSpaceOnUse"><path fill="none" stroke="#a6bfd4" strokeOpacity=".37" d="M0 0l9 9m0-9L0 9" /></pattern></defs>
    <path fill={`url(#${netId})`} stroke="#63829c" strokeWidth="3" d="M-47-65h82l24 18v40h-109v-47z" />
    <path fill="#081830" d="M-56 22H55V159H-56z" />
    <path fill={frame} d="M-55 20H51v130H-55z M51 20l23-14v126l-23 18z" />
    <path fill="#132947" d="M-43 37h82v97h-82z" /><path fill="#2d4160" d="M-37 45h69v66h-69z" />
    <path fill={cap} d="M-56 22h107v8H-56zM-55 143H51v8H-55zM-56 31h6v105h-6zM45 31h6v105h-6z" />
    <path fill="#6e4d6f" d="M-56 135H50v7H-56z" /><path fill="#08182d" d="M-42 118h16v17h-16zM-19 118h16v17h-16zM4 118h16v17H4zM27 118h16v17H27z" />
    <path fill={cap} d="M-76-4l28-23h85L75-6l-20 32H-56z" />
    <path fill="#0a1a30" d="M-55-5l18-14h68L55-5 42 13h-83z" /><path fill="#283253" d="M-52-4l18-13h61L48-5l-13 6h-67z" />
    <path fill={bright} d="M-76-4l20 30h111l20-32-6 1-18 23H-53L-72-4z" />
    <path fill="#edc6d9" opacity=".65" d="M-48-27h85l38 21-8 1-32-18h-81z" />
    <path fill="#e5e5e9" d="M-17 66h34v32h-34z" /><path fill="#152442" d="M-13 70h26v24h-26zm4 4v16H9V74zm4 0h5v8h-5zm7 7h4v9H2z" fillRule="evenodd" />
    <text x="0" y="59" textAnchor="middle" className="rebuilt-field-label" fill={blue ? '#d5ecff' : '#ffdbe3'}>{blue ? 'BLUE HUB' : 'RED HUB'}</text>
  </g>
}

const Field = memo(function Field({ points }: { points: Points }) {
  const gridId = useId()
  const railId = useId()
  return <>
    <defs>
      <pattern id={gridId} width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 26V0h26" fill="none" stroke="#7dabda" strokeOpacity=".14" /></pattern>
      <pattern id={railId} width="51" height="18" patternUnits="userSpaceOnUse"><path d="M0 1l26 15L51 1" fill="none" stroke="#83aec8" strokeWidth="2" strokeOpacity=".55" /></pattern>
    </defs>
    <path fill="#142c4a" d="M0 0h1060v306H0z" /><path fill={`url(#${gridId})`} d="M0 0h1060v286H0z" />
    <path fill="#274568" d="M0 79h1060v3H0zM0 109h1060v5H0z" />
    <path fill="#0c213c" d="M47 83h96v120H47zM917 83h96v120h-96z" />
    <path fill="#285576" d="M51 88h88v5H51zM921 88h88v5h-88z" />
    <g stroke="#47799d" strokeWidth="2" fill="none" opacity=".77"><path d="M0 63h120l22-21h57m670 0h63l35 32h93M0 148h92l19-18h160m529 0h100l22 27h138" /><circle cx="204" cy="42" r="5" /><circle cx="863" cy="42" r="5" /><circle cx="276" cy="130" r="5" /></g>
    <g fill="#5e85aa"><path d="M44 103h6v137h-6zM148 103h6v137h-6zM908 103h6v137h-6zM1011 103h6v137h-6z" /><path d="M40 116h116v9H40zM904 116h116v9H904z" /></g>
    {[49, 73, 97, 121, 913, 937, 961, 985].map((x) => <path key={x} transform={`translate(${x} 118)`} fill="#ffedaa" d="M2 0h12v2h2v8h-2v2H2v-2H0V2h2z" />)}
    <path fill="#233e5f" d="M0 165h1060v132H0z" /><path fill="#345374" d="M0 185h1060v3H0zM0 214h1060v3H0zM0 245h1060v4H0z" />
    <ArenaAudience points={points} />
    <path fill="#467697" fillOpacity=".72" d="M0 257h1060v54H0z" /><path fill="#a5c3d5" d="M0 253h1060v5H0zM0 283h1060v4H0zM0 307h1060v4H0z" />
    <path fill={`url(#${railId})`} d="M0 261h1060v18H0z" />
    {Array.from({ length: 12 }, (_, index) => <path key={index} transform={`translate(${index * 99 - 12} 255)`} fill="#7fa5bb" d="M0 0h5v55H0z" />)}
    <path fill="#3c5168" d="M0 313h1060v147H0z" /><path fill="#4d647a" d="M0 314h1060v4H0zM0 347h1060v2H0z M0 396h1060v3H0zM0 442h1060v3H0z" />
    <path fill="#444457" opacity=".82" d="M0 318h649l-21 142H0z" /><path fill="#2d4a68" d="M836 318h224v142H915z" />
    <path fill="#bfc6cc" d="M771 319h6l44 141h-11z" opacity=".48" /><path fill="#dc7891" d="M287 315h9L155 460h-14z" /><path fill="#80b9ea" d="M821 315h9l181 145h-13z" />
    <path stroke="#73859a" strokeWidth="1.5" fill="none" opacity=".4" d="M80 318 0 405m200-87-109 142m304-142-72 142m396-142 44 142m234-142 63 54" />
    <Tower x={65} y={325} /><Tower x={933} y={325} blue />
    <Trench x={136} y={266} /><Trench x={776} y={276} blue />
    <path fill="#0f243d" opacity=".6" d="M781 345h145l28 20H758z" />
    <g transform="translate(861 240) scale(.67)"><Hub x={0} top={0} blue /></g>
    <path fill="#7e3d5a" d="M489 391l35-30h63l28 30zM719 378l29-25h55l26 25z" /><path fill="#c66a84" d="M489 391l35-30h63l-5 4h-55l-33 26zm230-13 29-25h55l-4 4h-48l-27 21z" />
  </>
})

function DriveWheel({ x, rolling }: { x: number; rolling: boolean }) {
  return <g transform={`translate(${x} -17)`}>
    <path fill="#0a172b" d="M-10-18h20v4h6v6h4V8h-4v6h-6v4h-20v-4h-6V8h-4V-8h4v-6h6z" />
    <path fill="#3a5d7d" d="M-8-13H8v4h5V9H8v4H-8V9h-5V-9h5z" />
    <path className={rolling ? 'rebuilt-wheel-rolling' : undefined} fill="#acd7eb" d="M-8-4h4v-4h8v4h4v8H4v4h-8V4h-4zM-3-3v6h6v-6z" fillRule="evenodd" />
  </g>
}

function Robot({ x, tilt, rolling, offline, firing, fuelLeft, intaking }: { x: number; tilt: number; rolling: boolean; offline: boolean; firing: boolean; fuelLeft: number; intaking: boolean }) {
  return <g className="rebuilt-robot" transform={`translate(${Math.round(x)} ${floor})`}>
    <path fill="#182639" opacity=".83" d="M-10-2h170l9 9H-17z" />
    <g transform={`rotate(${tilt} 30 -13)`}>
      <path fill="#152944" d="M4-60h113l28 19 9 19H2z" />
      <path fill="#79a6be" d="M9-52h111l18 13H9zM11-38h127v5H11z" />
      <path fill="#274969" d="M19-72h64l21 17H19z" /><path fill="#678eab" d="M30-67h12v12H30zM75-65h9v10h-9z" />
      <path fill="#4a738b" fillOpacity=".87" d="M8-123h90l25 22-12 35H21z" /><path fill="#19364e" d="M16-115h79l20 17-10 24H26z" />
      <g className="hopper-fuel">
        {hopperSlots.slice(0, fuelLeft).reverse().map(({ index, x: ballX, y }) => <Fuel key={index} x={ballX} y={y} scale={.64} />)}
      </g>
      <path fill="#719ab1" d="M8-123h90l25 22-8 3-21-19H15l13 46h80l-2 5H21z" /><path fill="#bce1ec" opacity=".66" d="M15-117h4l12 42h-4zM34-116h3l11 40h-4zM91-115h3l-7 38h-3z" />
      <path fill="#102741" d="M87-78l8-26 13-9h27l16 13v15l-31 14z" /><path fill="#76a7c1" d="M92-79l10-24 9-5h26l12 9-3 6h-32l-12 17z" />
      <path fill="#3f6e94" d="M104-90h24v8h-24z" /><path fill={firing ? '#ffe3a0' : '#9fcada'} d="M142-103h10v10h-10z" />
      <path fill="#20324a" d="M35-133h18v12H35z" /><path fill={offline ? '#655664' : '#ffce5c'} d="M37-137h14v11H37z" /><path fill={offline ? '#9b5e65' : '#fff2a2'} d="M40-136h8v4h-8z" />
      {[25, 68, 111].map((at) => <DriveWheel key={at} x={at} rolling={rolling} />)}
      <path fill="#451c44" d="M5-49h132v5h8v24h-7v5H5v-5h-9v-24h9z" /><path fill="#ed4a72" d="M7-45h126v5h8v17h-7v4H7v-4H0v-17h7z" />
      <path fill="#ff9cb0" d="M9-44h123v3H9z" /><path fill="#b12f61" d="M5-26h133v6H5z" />
      <text x="73" y="-25" className="rebuilt-bumper" textAnchor="middle">9016</text>
      <g className="rebuilt-intake" data-active={intaking} transform={intaking ? 'translate(0 5)' : undefined}>
        <path fill="#153852" d="M141-23h13v-4h11v14h-4v8h-14v-7h-6z" />
        <path fill={intaking ? '#ffb957' : '#5d92ae'} d="M153-22h9v9h-9z" />
        {intaking && <path fill="#ffe4a0" d="M153-20h9v2h-9zm0 4h9v2h-9z" />}
      </g>
    </g>
  </g>
}

function Breakdown({ time, x }: { time: number; x: number }) {
  const age = time - faultAt
  if (age < 0) return null
  const skid = Math.min(1, age / 470)
  return <g transform={`translate(${x} ${floor})`}>
    <path fill="#141d31" opacity=".7" d="M117 0h38v4h-38zM142 6h26v3h-26z" />
    <Fuel x={hopperSlots[0].x + skid * 70} y={hopperSlots[0].y * (1 - skid * skid) - 6} scale={.7} />
    {Array.from({ length: 9 }, (_, index) => {
      const travel = (age - index * 19) / 335
      if (travel < 0 || travel > 1) return null
      return <rect key={index} fill={index % 2 ? '#ffd573' : '#ff7c90'} x={Math.round(100 + (index % 3 - 1) * 48 * travel)} y={Math.round(-87 - (14 + index * 3) * travel + 45 * travel * travel)} width={index % 3 ? 4 : 6} height="4" opacity={1 - travel} />
    })}
    {Array.from({ length: 6 }, (_, index) => {
      const rise = Math.min(1, Math.max(0, (age - index * 125) / 1000))
      if (rise === 0 || rise === 1) return null
      return <path key={index} transform={`translate(${Math.round(99 + rise * 23 + index * 2)} ${Math.round(-92 - rise * 80)}) scale(${.6 + rise})`} fill="#b2c7d6" opacity={.57 * (1 - rise)} d="M-6-7h11v3h4v10H5v4H-6V7h-5V-3h5z" />
    })}
  </g>
}

export function RebuiltArena({ time = 0, sequence = idleFuel, fuel = fuelAtTime(idleFuel, 0) }: { time?: number; sequence?: FuelSequence; fuel?: ReturnType<typeof fuelAtTime> }) {
  const points = sequence.points ?? 10
  const { shots, pickups } = sequence
  const { scored, feeding, hopper } = fuel
  const broken = points === 0 && time >= faultAt
  const ready = Math.max(0, Math.min(1, (time - driveStart) / driveTime))
  const x = mix(parkedX, shootingX, 1 - (1 - ready) ** 2)
  const jolt = broken ? Math.max(0, 1 - (time - faultAt) / 480) : 0
  const tilt = broken ? 3 + jolt * Math.sin((time - faultAt) / 24) * 5 : 0
  const age = scored ? time - shots[scored - 1].arrival : Infinity
  const intaking = time >= driveStart && !broken && time < (pickups.at(-1)?.loadedAt ?? 0)

  return <div className="rebuilt-arena" aria-hidden="true">
    <svg viewBox="0 0 1060 460" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges">
      <Field points={points} />
      <ArenaLighting />
      <Hub x={hubX} top={hubY} />
      {age < 190 && <path fill="#ffd190" opacity={.85 * (1 - age / 190)} transform={`translate(${hubX} ${hubY})`} d="M-53 18h106v4H-53zM-40 44h78v4h-78z" />}
      <g className="ground-fuel" opacity={Math.min(1, time / 225)}>
        {pickups.map(({ id, x: ballX, y, pickupAt, scale }) => time < pickupAt && <Fuel key={id} x={ballX} y={y} scale={scale} />)}
      </g>
      <Robot x={x} tilt={tilt} rolling={ready > 0 && ready < 1 && !broken} offline={broken} firing={feeding.length > 0 || (shots.length > 0 && time >= shots[0].start && time < shots.at(-1)!.start + 150)} fuelLeft={hopper} intaking={intaking} />
      <g className="intake-fuel">
        {pickups.map(({ id, x: ballX, y, pickupAt, loadedAt, scale }, index) => {
          const travel = (time - pickupAt) / (loadedAt - pickupAt)
          if (travel < 0 || travel >= 1) return null
          const slot = hopperSlots[index]
          if (travel < .3) {
            const suction = travel / .3
            return <Fuel key={id} x={mix(ballX, x + intakeX, suction)} y={mix(y, floor - 12, suction)} scale={scale} />
          }
          const lift = (travel - .3) / .7
          const chuteX = mix(intakeX, slot.x, lift ** .73)
          const chuteY = mix(-12, slot.y, lift ** 1.5)
          return <Fuel key={id} x={x + chuteX} y={floor + chuteY} scale={mix(scale, .64, lift)} />
        })}
      </g>
      <g className="feeding-fuel">
        {feeding.map(({ ball, feedAt, start }) => {
          const travel = (time - feedAt) / (start - feedAt)
          return <Fuel key={ball.id} x={mix(shootingX + hopperSlots[0].x, launchX, travel)} y={mix(floor + hopperSlots[0].y, launchY, travel)} scale={mix(.64, .92, travel)} />
        })}
      </g>
      {shots.map(({ ball, start, arrival, targetX, targetY, apex }, index) => {
        if (time < start || time >= arrival) return null
        const t = (time - start) / (arrival - start)
        const flightX = launchX + (targetX - launchX) * t
        const flightY = (1 - t) ** 2 * launchY + 2 * (1 - t) * t * (apex - 81) + t ** 2 * targetY
        const lastShot = index === points - 1 && (points === 15 || points >= 60)
        return <g key={ball.id} className="airborne-fuel">
          {lastShot && <g fill="var(--arena-beam)" opacity={.68}>
            <rect x={Math.round(flightX - 14)} y={Math.round(flightY + (t > .58 ? -7 : 8))} width="5" height="3" />
            <rect x={Math.round(flightX - 23)} y={Math.round(flightY + (t > .58 ? -13 : 18))} width="3" height="3" />
          </g>}
          <Fuel x={flightX} y={flightY} scale={(lastShot ? 1.1 : .92) - t * .15} />
        </g>
      })}
      {points === 0 && <Breakdown time={time} x={x} />}
      <ArenaCelebration points={points} age={time - sequence.lastArrival} />
    </svg>
  </div>
}

export function RoundField({ points, startingScore, round, compact, stage, children, onFinish, navigation }: {
  points: Points | null; startingScore: number; round: number; compact: boolean; stage: { key: string; name: string };
  children?: ReactNode; onFinish: () => void; navigation: ReactNode
}) {
  const reduced = useReducedMotion()
  const present = useIsPresent()
  const playing = points !== null
  const [elapsed, setElapsed] = useState(0)
  const sequence = useMemo(() => points === null ? idleFuel : makeFuelSequence(points), [points])
  const { duration, firstArrival } = sequence
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!playing) return
    window.scrollTo(0, 0)
    title.current?.focus({ preventScroll: true })
  }, [playing])
  useEffect(() => {
    if (!playing || !present) return
    let request = 0
    const start = performance.now()
    function tick(now: number) {
      const time = Math.max(0, now - start)
      setElapsed(Math.min(time, duration))
      if (time >= (reduced ? 1150 : duration)) onFinish()
      else request = requestAnimationFrame(tick)
    }
    request = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(request)
  }, [duration, onFinish, playing, present, reduced])

  const time = !playing ? 0 : reduced ? (elapsed < 200 ? 0 : duration) : elapsed
  const fuel = fuelAtTime(sequence, time)
  const { scored } = fuel
  const offline = points === 0 && time >= faultAt
  const done = points !== null && points > 0 && scored === points
  const finalFuel = points !== null && points > 0 && scored === points - 1
  const reaction = offline ? 'quiet' : done ? 'cheer' : playing && points > 0 && time >= firstArrival ? 'rising' : 'waiting'
  const locked = done || offline

  return <main className={`field-screen ${playing ? 'result-animation' : 'question-field'} ${compact ? 'field-screen--compact' : ''}`} data-stage={stage.key}
    data-points={points ?? undefined} data-crowd={reaction} data-locked={locked} data-final-fuel={finalFuel} aria-labelledby={playing ? 'animation-title' : 'prompt'}>
    <RebuiltArena time={time} sequence={sequence} fuel={fuel} />
    <nav className="field-navigation" aria-label="Game navigation">{navigation}</nav>
    <AnimatePresence initial={false}>
      {!playing && <motion.div className="question-overlay" key="question" exit={{ opacity: 0, y: reduced ? 0 : -18 }} transition={{ duration: reduced ? 0 : .28 }}>
        <div className="field-sign"><span className="frame-sign micro"><span className="live-dot" /> {stage.name}</span></div>
        {children}
      </motion.div>}
    </AnimatePresence>
    {playing && <motion.div className="field-controls" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .32, delay: reduced ? 0 : .1 }}>
      <header className="arena-scoreboard" data-offline={offline}>
        <h1 id="animation-title" ref={title} tabIndex={-1} className="micro scoreboard-title">ROUND {round + 1} / {ROUND_COUNT}</h1>
        <div className="scoreboard-side scoreboard-red"><span>RED ALLIANCE</span><strong>9016</strong></div>
        <div className="scoreboard-readout"><ScoreDigits score={startingScore + scored} /><span className="micro">TOTAL POINTS</span></div>
        <div className="scoreboard-side scoreboard-blue"><span>2026 FRC</span><strong>REBUILT</strong></div>
      </header>
      <footer className="animation-controls">
        <div className="animation-telemetry">
          <p className="micro animation-status" data-offline={offline} data-done={done}><i />{offline ? '9016 OFFLINE' : done ? 'FUEL SCORED' : finalFuel ? 'FINAL FUEL IN FLIGHT' : time < driveStart ? 'FUEL STAGED' : time < driveEnd ? 'COLLECTING FUEL' : points ? 'RED HUB ACTIVE' : '9016 ENABLED'}</p>
          <p className="micro animation-round-points">+{scored} THIS ROUND</p>
          <p className="micro animation-fuel-count">{fuel.onboard} FUEL ONBOARD</p>
        </div>
        <button type="button" className="pixel-button secondary skip-animation" onClick={onFinish}>SKIP ANIMATION <PixelIcon name="play" /></button>
      </footer>
    </motion.div>}
  </main>
}
