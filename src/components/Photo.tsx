import type { Decor } from '../site'

type Props = { decor: Decor; sizes: string; className?: string; alt?: string }

export default function Photo({ decor, sizes, className, alt = decor.alt }: Props) {
  const src = `/images/decors/${decor.photo}`
  return (
    <img
      src={`${src}.webp`}
      srcSet={`${src}-720.webp 720w, ${src}.webp 1500w`}
      sizes={sizes}
      width={decor.width}
      height={decor.height}
      alt={alt}
      loading="lazy"
      className={className}
    />
  )
}
