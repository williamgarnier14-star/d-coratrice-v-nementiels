import { swatches } from '../site'
import type { Swatch } from '../site'

/** Contour en dents de scie, comme un échantillon de tissu coupé aux ciseaux cranteurs. */
function pinkedEdge(teeth = 9, depth = 6) {
  const points: string[] = []
  const steps = teeth * 2
  const at = (i: number) => (i / steps) * 100
  const inset = (i: number) => (i % 2 ? depth : 0)
  for (let i = 0; i < steps; i++) points.push(`${at(i)}% ${inset(i)}%`)
  for (let i = 0; i < steps; i++) points.push(`${100 - inset(i)}% ${at(i)}%`)
  for (let i = steps; i > 0; i--) points.push(`${at(i)}% ${100 - inset(i)}%`)
  for (let i = steps; i > 0; i--) points.push(`${inset(i)}% ${at(i)}%`)
  return `polygon(${points.join(',')})`
}
const edge = pinkedEdge()

type Props = { value: Swatch; onChange: (s: Swatch) => void; label: string }

export default function Swatches({ value, onChange, label }: Props) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-semibold">{label}</legend>
      <div className="mt-3 grid grid-cols-6 gap-1.5 sm:flex sm:gap-3">
        {swatches.map((s) => {
          const selected = s.slug === value.slug
          return (
            <button
              key={s.slug}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(s)}
              className="group min-w-0 text-center text-xs sm:w-18 sm:text-sm"
            >
              <span
                className={`block bg-white p-1 transition-transform duration-300 sm:p-1.5 ${selected ? '-translate-y-1 -rotate-6' : 'group-hover:-translate-y-1'}`}
                style={{ clipPath: edge }}
              >
                <span
                  className="block aspect-square"
                  style={{
                    clipPath: edge,
                    backgroundColor: s.hex,
                    backgroundImage:
                      'repeating-linear-gradient(0deg, rgb(42 18 48 / 0.09) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgb(255 255 255 / 0.28) 0 1px, transparent 1px 3px)',
                  }}
                />
              </span>
              <span className={`mt-1.5 block ${selected ? 'font-bold underline decoration-2 underline-offset-4' : ''}`}>
                {s.name}
              </span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
