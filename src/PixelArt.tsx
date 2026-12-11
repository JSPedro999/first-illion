import { useId } from 'react'

const sprites = {
  gear: 'M6 0h4v2h2V1h2v3h2v2h-2v4h2v2h-2v3h-2v-1h-2v2H6v-2H4v1H2v-3H0v-2h2V6H0V4h2V1h2v1h2z M6 5v1H5v4h1v1h4v-1h1V6h-1V5z',
  bolt: 'M8 0h6l-4 6h5l-9 10H4l2-7H1z',
  play: 'M4 2h2v1h2v2h3v2h3v2h-3v2H8v2H6v1H4z',
  home: 'M7 1h2v2h2v2h2v2h2v2h-2v6H9v-4H7v4H3V9H1V7h2V5h2V3h2z',
  copy: 'M6 0h9v11h-2V2H6z M1 4h11v12H1z M3 6v8h7V6z',
  instagram: 'M3 0h10v1h2v2h1v10h-1v2h-2v1H3v-1H1v-2H0V3h1V1h2z M3 2v1H2v10h1v1h10v-1h1V3h-1V2z M6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z M6 6v4h4V6z M11 3h2v2h-2z',
  cross: 'M2 2h2v2h2v2h4V4h2V2h2v2h-2v2h-2v4h2v2h2v2h-2v-2h-2v-2H6v2H4v2H2v-2h2v-2h2V6H4V4H2z',
  flag: 'M2 1h2v15H2z M4 1h10v2h-2v2h2v2H4z',
  trophy: 'M3 0h10v2h3v5h-2v2h-3v2H9v3h4v2H3v-2h4v-3H5V9H2V7H0V2h3z M2 4v2h1V4z M13 4v2h1V4z',
  star: 'M7 0h2v4h2v2h5v2h-2v2h-3v2h1v4h-2v-2H6v2H4v-4h1v-2H2V8H0V6h5V4h2z',
  ring: 'M4 2h8v2h2v2h2v4h-2v2h-2v2H4v-2H2v-2H0V6h2V4h2z M5 5v1H4v4h1v1h6v-1h1V6h-1V5z',
  crate: 'M2 0h12v2h2v12h-2v2H2v-2H0V2h2z M3 3v2h10V3z M3 7v6h4V7z M9 7v6h4V7z',
  stop: 'M0 7h16v2H0z',
} as const

export function PixelIcon({ name, className }: { name: keyof typeof sprites; className?: string }) {
  return <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true"><path d={sprites[name]} fillRule="evenodd" /></svg>
}

const letters: Record<string, string[]> = {
  F: ['11111', '11000', '11000', '11110', '11000', '11000', '11000'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  R: ['11110', '11001', '11001', '11110', '11100', '11010', '11001'],
  S: ['01111', '11000', '11000', '01110', '00011', '00011', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  '-': ['000', '000', '000', '111', '000', '000', '000'],
  L: ['11000', '11000', '11000', '11000', '11000', '11000', '11111'],
  O: ['01110', '11011', '10001', '10001', '10001', '11011', '01110'],
  N: ['11001', '11001', '11101', '10101', '10111', '10011', '10011'],
}

function drawWordmark(text: string) {
  let letterOffset = 0
  return [...text].map((letter) => {
    const glyph = letters[letter]
    const path = glyph.map((row, y) => [...row].map((pixel, x) =>
      pixel === '1' ? `M${x + letterOffset} ${y}h1v1h-1z` : '',
    ).join('')).join('')
    letterOffset += glyph[0].length + 1
    return path
  }).join('')
}

const wordmarkPath = drawWordmark('FIRST-ILLION')

export function Wordmark() {
  return (
    <svg className="wordmark" viewBox="-1 -1 72 9" shapeRendering="crispEdges" aria-hidden="true">
      <path d={wordmarkPath} fill="#008ec9" transform="translate(.46 -.42)" />
      <path d={wordmarkPath} fill="#fb3878" transform="translate(-.46 .48)" />
      <path d={wordmarkPath} fill="#f8fdff" />
    </svg>
  )
}

const gear = 'M-6 -24h12v5l6 2 4-4 8 8-4 4 2 6h5v12h-6l-2 5 4 4-8 8-5-4-5 2v5H-7v-5l-5-2-4 4-8-8 4-4-2-5h-5V-3h5l2-6-4-4 8-8 4 4 6-2z M-5-11h10l6 6v10l-6 6h-10l-6-6V-5z'
const cloud = 'M0 34h9v-7h11v-8h11v-8h15V4h21v6h11v6h16v-5h10V3h13V0h23v7h12v9h14v8h13v10h10v8H0z'

export function BlueprintSky() {
  const gridId = useId()
  return (
    <svg className="blueprint-sky" viewBox="0 0 1120 400" preserveAspectRatio="xMidYMin slice" shapeRendering="crispEdges" aria-hidden="true">
      <defs>
        <pattern id={gridId} width="17" height="17" patternUnits="userSpaceOnUse"><path d="M0 17V0h17" fill="none" stroke="currentColor" strokeWidth="1" /></pattern>
      </defs>
      <g className="sky-grid" fill={`url(#${gridId})`}>
        <path d="M0 292h176v94H0z M965 261h155v125H965z M833 53h226v118H833z" />
      </g>
      <g className="sky-wires" stroke="currentColor" strokeWidth="2" fill="none">
        <path d="M0 177h66l24 24h59l27-27h46m-222 28h52l21 21h76m611-223-36 36v17l-22 22h-49m130-75-39 39v20l-33 34h-21m430 97h-58l-37 37h-36m131-19h-41l-31 31v20h-21" />
        <circle cx="226" cy="174" r="4" /><circle cx="153" cy="223" r="4" /><circle cx="649" cy="75" r="4" />
        <circle cx="687" cy="93" r="4" /><circle cx="985" cy="227" r="4" /><circle cx="1022" cy="259" r="4" />
        <path d="M0 342h101l20-21h54m945 1h-60l-22 22h-52" />
        <circle cx="179" cy="321" r="4" /><circle cx="981" cy="344" r="4" />
      </g>
      <g className="blueprint-gears" stroke="currentColor" strokeWidth="1.5" fill="none">
        <g transform="translate(361 99) scale(1.4)"><path className="sky-gear" d={gear} /></g>
        <g transform="translate(308 140) scale(.9)"><path className="sky-gear reverse" d={gear} /></g>
      </g>
      <g className="cad" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M833 66V53h13m200 0h13v13m0 92v13h-13m-200 0h-13v-13m21-5V71m-4 4 4-4 4 4m-8 74 4 4 4-4m12 12h110m-4-4 4 4-4 4m-102-8-4 4 4 4m121-85h46m-46 10h37m-37 10h46m-46 10h28m-28 10h37" />
        <path d="M873 142v-13l9-7h75l8 7v13h-12m-16 0h-36m-16 0h-12m9-12h72m-59-8 13-24h13l13 24m-18-20 34-30 8 4 5 7m-45 23 36-29 5 9 10 1 4-7m-1 0-4-6-7 1-3 4m-50 13 7-14h6v10m-27 50 4-4h8l4 4v8l-4 4h-8l-4-4zm51 0 4-4h8l4 4v8l-4 4h-8l-4-4z" />
        <path d="M889 142h3v3h-3z m51 0h3v3h-3z M1016 142h24m-24 6h24m-24 6h15" />
      </g>
      <g className="cloud-shape" transform="translate(36 67) scale(1.25)"><g className="cloud-drift"><path d={cloud} /><path className="cloud-shade" d="M0 36h40v-4h19v4h27v-5h28v5h45v-3h20v1h10v8H0z" /></g></g>
      <g className="cloud-shape far-cloud" transform="translate(512 126) scale(1.24)"><g className="cloud-drift"><path d={cloud} /><path className="cloud-shade" d="M0 36h53v-4h22v4h37v-6h20v4h30v2h27v6H0z" /></g></g>
      <g className="sky-stars" fill="currentColor">{Array.from({ length: 55 }, (_, i) => <rect key={i} x={12 + (i * 197) % 1096} y={39 + (i * 53) % 337} width={i % 8 === 0 ? 3 : 1} height={i % 8 === 0 ? 3 : 1} opacity={0.15 + (i % 5) * 0.16} />)}</g>
    </svg>
  )
}

export function HexDivider() {
  return (
    <svg className="hex-divider" viewBox="0 0 528 24" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M4 3h62l12 12h155m62 0h155l12-12h62" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M0 0h6v6H0zM231 12h6v6h-6zM291 12h6v6h-6zM522 0h6v6h-6z M256 1h16l7 11-7 11h-16l-7-11z M260 6l-4 6 4 6h8l4-6-4-6z" fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}
