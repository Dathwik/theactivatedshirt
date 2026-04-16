const features = [
  {
    word: 'Stretch',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 20h24M26 14l6 6-6 6M14 14l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    description:
      'Four-way performance stretch fabric moves with you — whether you\'re at a desk, on a court, or out for the night.',
  },
  {
    word: 'Snap',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
        <circle cx="20" cy="20" r="6" />
        <circle cx="20" cy="20" r="10" strokeDasharray="2 4" />
        <path d="M20 6v4M20 30v4M6 20h4M30 20h4" strokeLinecap="round" />
      </svg>
    ),
    description:
      'Signature gold snap fasteners replace traditional buttons — clean, fast, and built to last through any movement.',
  },
  {
    word: 'Go',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M10 20l20 0M24 13l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 8a12 12 0 110 24" strokeLinecap="round" />
      </svg>
    ),
    description:
      'Designed for the life you live. From boardrooms to weekend adventures — one shirt, zero compromises.',
  },
]

export default function Features() {
  return (
    <section className="bg-brand-black text-brand-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="mb-16 lg:mb-20">
          <p className="text-brand-grey text-xs tracking-widest2 uppercase mb-4">The difference</p>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold leading-tight max-w-lg">
            Built for how you actually move
          </h2>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
          {features.map((f) => (
            <div key={f.word} className="bg-brand-black p-8 lg:p-12 group">
              <div className="text-brand-grey mb-6 group-hover:text-white transition-colors">
                {f.icon}
              </div>
              <h3 className="font-display text-3xl lg:text-4xl font-semibold mb-4 tracking-tight">
                {f.word}
              </h3>
              <p className="text-brand-grey text-sm leading-relaxed font-light">
                {f.description}
              </p>
            </div>
          ))}
        </div>

        {/* Fabric highlight */}
        <div className="mt-px bg-white/10">
          <div className="bg-brand-black p-8 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-16">
            <div className="flex-shrink-0">
              <img
                src="/assets/male_model_3.png"
                alt="Stretch fabric demonstration"
                className="w-32 h-32 lg:w-48 lg:h-48 object-cover object-center grayscale"
              />
            </div>
            <div>
              <p className="text-brand-grey text-xs tracking-widest2 uppercase mb-3">Fabric technology</p>
              <p className="font-display text-2xl lg:text-3xl font-medium leading-snug mb-4 max-w-xl">
                Premium stretch-knit construction that looks like a dress shirt, feels like an athletic tee.
              </p>
              <p className="text-brand-grey text-sm leading-relaxed max-w-lg">
                Wrinkle-resistant. Moisture-wicking. Machine washable. The shirt that keeps up without slowing you down.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
