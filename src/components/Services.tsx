import { services } from '../site'

export default function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      aria-labelledby="titre-services"
      className="relative z-20 bg-black px-4 pt-28 pb-24 outline-none md:px-8 md:pt-36 md:pb-40"
    >
      <div className="mx-auto max-w-[1250px]">
        <h2 id="titre-services" className="font-serif text-balance text-4xl leading-[1.05] tracking-tight md:text-6xl">
          Un décor pour chaque occasion
        </h2>
        <ul className="mt-14 space-y-20 md:mt-24 md:space-y-32">
          {services.map((s) => (
            <li key={s.title} className="grid items-end gap-6 md:grid-cols-12 md:gap-10">
              <img
                src={s.image}
                alt={s.alt}
                width={s.width}
                height={s.height}
                loading="lazy"
                className="aspect-3/2 w-full rounded-3xl object-cover md:col-span-7"
              />
              <div className="md:col-span-5">
                <h3 className="font-serif text-5xl leading-none tracking-tight lg:text-7xl">{s.title}</h3>
                <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-white/80 md:mt-6">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
