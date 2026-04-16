export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-end overflow-hidden bg-brand-black">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/male_model_4.png"
          alt="The Activated Shirt"
          className="w-full h-full object-cover object-top opacity-80"
        />
        {/* Gradient overlay — darkens bottom for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pb-20 lg:pb-28">
        <p className="text-brand-white/60 text-xs tracking-widest2 uppercase mb-5 font-medium">
          Redefining the button-down
        </p>
        <h1 className="font-display text-white text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-semibold leading-none tracking-tight mb-8">
          Stretch.<br />Snap.<br />Go.
        </h1>
        <p className="text-white/70 text-lg max-w-md mb-10 font-light leading-relaxed">
          The button-down, completely reimagined. Performance stretch fabric
          meets sharp style — from the gym to the street.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#shop"
            className="inline-flex items-center px-8 py-4 bg-brand-white text-brand-black text-xs tracking-widest uppercase font-semibold hover:bg-brand-light transition-colors"
          >
            Shop the Collection
          </a>
          <a
            href="#lookbook"
            className="inline-flex items-center px-8 py-4 border border-white/50 text-white text-xs tracking-widest uppercase font-medium hover:border-white transition-colors"
          >
            View Lookbook
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 lg:right-12 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-widest uppercase" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
        <div className="w-px h-12 bg-white/30 relative overflow-hidden">
          <div className="absolute top-0 w-full bg-white animate-bounce" style={{ height: '40%' }} />
        </div>
      </div>
    </section>
  )
}
