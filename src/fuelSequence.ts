import type { Points } from './game'

export const floor = 405
export const parkedX = 258
export const shootingX = 423
export const intakeX = 159
export const driveStart = 360
export const driveTime = 1180
export const driveEnd = driveStart + driveTime
export const faultAt = 1850
export const hubX = 660
export const hubY = 242

export const fuelTiming = {
  0: { first: 0, last: faultAt, finalGap: 0, hold: 1550 },
  10: { first: 2040, last: 3430, finalGap: 290, hold: 1050 },
  15: { first: 2140, last: 3770, finalGap: 710, hold: 1060 },
  30: { first: 2170, last: 3990, finalGap: 360, hold: 1110 },
  60: { first: 2250, last: 4370, finalGap: 510, hold: 1160 },
  85: { first: 2330, last: 4690, finalGap: 640, hold: 1290 },
  100: { first: 2470, last: 5160, finalGap: 810, hold: 1500 },
} satisfies Record<Points, { first: number; last: number; finalGap: number; hold: number }>

const pickupDuration = 385
const pickupReach = 25

type FuelBall = { id: number; x: number; y: number; pickupAt: number; loadedAt: number; scale: number }

function stageFuel(count: number): FuelBall[] {
  const columns = Math.max(4, Math.min(15, Math.ceil(count / 7)))
  return Array.from({ length: count }, (_, id) => {
    const column = Math.floor(id * columns / count)
    const row = id - Math.ceil(column * count / columns)
    const x = 444 + column * (114 / (columns - 1)) + row * .75
    const y = floor - 6 - row * 5.5 + (column * 13 + row * 7) % 5
    const reach = (x - parkedX - intakeX - pickupReach) / (shootingX - parkedX)
    const pickupAt = driveStart + driveTime * (1 - Math.sqrt(1 - reach))
    return { id, x, y, pickupAt, loadedAt: pickupAt + pickupDuration, scale: .66 + (row % 4) * .05 }
  })
}

type FuelShot = {
  ball: FuelBall; feedAt: number; start: number; arrival: number; targetX: number; targetY: number; apex: number;
}

export type FuelSequence = {
  points: Points | null;
  pickups: FuelBall[];
  shots: FuelShot[];
  firstArrival: number;
  lastArrival: number;
  duration: number;
}

export function makeFuelSequence(points: Points | null): FuelSequence {
  const count = points ?? 0
  const pickups = stageFuel(points === 0 ? 6 : count)
  const { first, last, finalGap } = fuelTiming[points ?? 10]
  const standardFlight = 620 + count * .6
  const loadedAt = pickups.at(-1)?.loadedAt ?? 0
  const readyToFeedAt = Math.max(driveEnd, loadedAt) + 100
  const delay = readyToFeedAt + 175 + standardFlight - first
  const shots = pickups.slice(0, count).map((ball, index) => {
    const final = index === count - 1
    const progress = index / Math.max(1, count - 2)
    const arrival = delay + (final ? last : first + (last - first - finalGap) * Math.pow(progress, .62))
    const flightTime = final ? 760 + finalGap * .43 : standardFlight
    const start = arrival - flightTime

    return {
      ball, start, arrival,
      feedAt: Math.max(ball.loadedAt, start - 175),
      targetX: hubX - 9 + (index * 19) % 22,
      targetY: hubY + (index * 7) % 5,
      apex: final ? 145 - finalGap * .035 : 141 + (index * 19) % 35,
    }
  })

  const firstArrival = shots[0]?.arrival ?? faultAt
  const lastArrival = shots.at(-1)?.arrival ?? faultAt
  return { points, pickups, shots, firstArrival, lastArrival, duration: lastArrival + fuelTiming[points ?? 10].hold }
}

export function fuelAtTime(sequence: FuelSequence, time: number) {
  const loaded = sequence.pickups.filter(({ loadedAt }) => time >= loadedAt).length
  const launched = sequence.shots.filter(({ start }) => time >= start).length
  const scored = sequence.shots.filter(({ arrival }) => time >= arrival).length
  const feeding = sequence.shots.filter(({ feedAt, start }) => time >= feedAt && time < start)
  const dropped = sequence.points === 0 && time >= faultAt ? 1 : 0
  const onboard = loaded - launched - dropped

  return { scored, onboard, feeding, hopper: onboard - feeding.length }
}
