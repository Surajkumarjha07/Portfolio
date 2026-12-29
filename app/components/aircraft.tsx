// Original top-down silhouettes, drawn for this site. The F-47 and F/A-XX shapes are artistic guesses.

type Point = [number, number]

// each fighter is described by its right half, nose to tail, and mirrored for the left
function outline(half: Point[]) {
  const left = half.slice(1).reverse().map(([x, y]): Point => [200 - x, y])
  return `M${[...half, ...left].map((p) => p.join(' ')).join(' L')} Z`
}

const fighters = {
  'F-22': {
    half: [[100, 3], [108, 30], [112, 70], [123, 94], [123, 108], [193, 170], [193, 183], [150, 197], [130, 193], [133, 201], [166, 233], [165, 246], [138, 262], [124, 248], [116, 263], [107, 251], [100, 258]],
    lines: 'M100 30 L107 52 L100 76 L93 52 Z M118 186 L143 232 L134 244 L115 220 Z M82 186 L57 232 L66 244 L85 220 Z M123 108 L112 150 L130 193 M77 108 L88 150 L70 193',
  },
  'F-35': {
    half: [[100, 14], [111, 38], [117, 72], [131, 96], [133, 112], [188, 162], [188, 180], [139, 188], [137, 200], [168, 231], [166, 246], [133, 251], [126, 236], [116, 240], [110, 260], [100, 263]],
    lines: 'M100 36 L109 60 L100 88 L91 60 Z M120 184 L146 232 L135 242 L117 214 Z M80 184 L54 232 L65 242 L83 214 Z M133 112 L116 150 L137 200 M67 112 L84 150 L63 200 M91 250 L100 236 L109 250',
  },
  'F-47': {
    half: [[100, 2], [106, 26], [111, 66], [114, 78], [152, 100], [153, 111], [117, 112], [120, 130], [197, 187], [197, 197], [150, 204], [141, 226], [124, 221], [113, 252], [100, 243]],
    lines: 'M100 32 L106 56 L100 84 L94 56 Z M114 80 L117 112 M86 80 L83 112 M120 130 L112 180 L124 221 M80 130 L88 180 L76 221 M150 204 L134 172 M50 204 L66 172',
  },
  'F/A-XX': {
    half: [[100, 8], [116, 50], [125, 96], [197, 170], [195, 183], [152, 189], [168, 226], [149, 232], [126, 212], [115, 246], [100, 232]],
    lines: 'M100 40 L110 66 L100 94 L90 66 Z M125 96 L112 152 L126 212 M75 96 L88 152 L74 212 M152 189 L132 160 M48 189 L68 160 M108 150 L116 196 L100 214 L84 196 L92 150',
  },
  // a bomber: canard vanes by the nose, a wide wing glove, swing wings and paired engine pods
  'B-1': {
    half: [[100, 3], [105, 22], [107, 52], [119, 60], [119, 66], [107, 68], [109, 92], [133, 134], [197, 184], [196, 194], [134, 168], [127, 174], [129, 214], [111, 214], [108, 204], [108, 228], [142, 250], [140, 258], [106, 248], [103, 262], [100, 267]],
    lines: 'M100 22 L104 38 L100 50 L96 38 Z M109 92 L112 168 L108 204 M91 92 L88 168 L92 204 M133 134 L127 174 M67 134 L73 174 M115 170 L115 214 M122 170 L122 214 M85 170 L85 214 M78 170 L78 214 M100 60 L100 260',
  },
  // twin upright fins, boxy intakes and a broad cropped wing
  'F-15EX': {
    half: [[100, 3], [106, 24], [109, 62], [112, 80], [125, 90], [126, 114], [192, 164], [192, 180], [131, 186], [131, 204], [170, 232], [170, 250], [146, 250], [126, 234], [122, 254], [107, 254], [104, 238], [100, 242]],
    lines: 'M100 32 L108 52 L106 76 L94 76 L92 52 Z M112 80 L112 150 L107 254 M88 80 L88 150 L93 254 M125 90 L112 98 M75 90 L88 98 M119 188 L124 190 L126 246 L121 246 Z M81 188 L76 190 L74 246 L79 246 Z M131 186 L150 168 M69 186 L50 168',
  },
} satisfies Record<string, { half: Point[]; lines: string }>

export type FighterName = keyof typeof fighters
export const fighterNames = Object.keys(fighters) as FighterName[]

export function Fighter({ name, className }: { name: FighterName; className?: string }) {
  const { half, lines } = fighters[name]
  return (
    <svg viewBox="0 0 200 270" className={className} aria-hidden="true">
      <path d={outline(half as Point[])} fill="#161c22" stroke="currentColor" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      <path d={lines} fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
    </svg>
  )
}

export function Raider({ className, glass = '#3a454f', glassWidth = 1 }: { className?: string; glass?: string; glassWidth?: number }) {
  return (
    <svg viewBox="0 0 400 140" className={className} aria-hidden="true">
      <path d="M200 6 L397 108 L383 121 L268 93 L233 122 L200 105 L167 122 L132 93 L17 121 L3 108 Z" fill="currentColor" />
      <path d="M200 28 L226 66 L214 88 L186 88 L174 66 Z M176 60 L150 76 L166 88 M224 60 L250 76 L234 88" fill="none" stroke={glass} strokeWidth={glassWidth} />
    </svg>
  )
}
