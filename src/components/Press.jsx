export default function Press() {
  return (
    <section className="py-16 lg:py-24 bg-brand-light border-y border-brand-black/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <p className="text-center text-brand-grey text-xs tracking-widest2 uppercase mb-10">As featured in</p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          {/* Press feature */}
          <a
            href="https://danielpluslauren.com/2024/07/08/the-activated-shirt-redefines-traditional-button-down-into-active-style/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center max-w-xs hover:opacity-70 transition-opacity"
          >
            <p className="font-display text-xl font-semibold tracking-tight mb-1">DANIEL+LAUREN</p>
            <p className="text-brand-grey text-xs tracking-wide">New York Fashion & Lifestyle</p>
          </a>

          {/* Divider */}
          <div className="hidden md:block w-px h-12 bg-brand-black/10" />

          {/* Pull quote */}
          <blockquote className="max-w-md text-center">
            <p className="font-display text-lg lg:text-xl font-medium leading-snug text-brand-black/80 italic mb-3">
              "The Activated Shirt redefines the traditional button-down into active style."
            </p>
            <cite className="text-brand-grey text-xs tracking-widest uppercase not-italic">
              — Daniel+Lauren, July 2024
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
