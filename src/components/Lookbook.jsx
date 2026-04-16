const photos = [
  { src: '/assets/female_model_2.png', alt: 'Women\'s black snap-button shirt', span: 'row-span-2' },
  { src: '/assets/male_model_1.png', alt: 'Men\'s navy shirt, open collar', span: '' },
  { src: '/assets/female_model_3.png', alt: 'Women\'s athletic style', span: '' },
  { src: '/assets/male_model_5.png', alt: 'Men\'s shirt detail', span: '' },
  { src: '/assets/female_model_1.png', alt: 'Women\'s black shirt, B&W', span: 'row-span-2' },
  { src: '/assets/male_model_2.png', alt: 'Men\'s dark olive shirt', span: '' },
]

export default function Lookbook() {
  return (
    <section id="lookbook" className="py-24 lg:py-32 bg-brand-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 lg:mb-16 gap-4">
          <div>
            <p className="text-brand-grey text-xs tracking-widest2 uppercase mb-4">The Collection</p>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold leading-tight">
              Lookbook
            </h2>
          </div>
          <a
            href="#shop"
            className="self-start sm:self-auto text-sm tracking-widest uppercase font-medium underline underline-offset-4 hover:text-brand-grey transition-colors"
          >
            Shop All
          </a>
        </div>

        {/* Editorial grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[280px] lg:auto-rows-[360px]">
          {/* Large feature — female model 2 */}
          <div className="col-span-1 row-span-2 overflow-hidden group">
            <img
              src="/assets/female_model_2.png"
              alt="Women's black snap-button shirt"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Male model 1 */}
          <div className="overflow-hidden group">
            <img
              src="/assets/male_model_1.png"
              alt="Men's navy shirt, open collar"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Female model 3 */}
          <div className="overflow-hidden group">
            <img
              src="/assets/female_model_3.png"
              alt="Women's athletic style"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Male model 5 */}
          <div className="overflow-hidden group">
            <img
              src="/assets/male_model_5.png"
              alt="Men's shirt close-up"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Female model 1 — large */}
          <div className="row-span-2 overflow-hidden group">
            <img
              src="/assets/female_model_1.png"
              alt="Women's black shirt editorial"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Male model 2 */}
          <div className="overflow-hidden group">
            <img
              src="/assets/male_model_2.png"
              alt="Men's dark shirt"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Available in tagline */}
        <div className="mt-12 flex flex-wrap gap-6 items-center justify-center">
          <span className="text-brand-grey text-xs tracking-widest2 uppercase">Available in</span>
          {['Black', 'Navy', 'Grey'].map((color) => (
            <span
              key={color}
              className="text-xs tracking-widest uppercase font-medium border border-brand-black px-4 py-1.5"
            >
              {color}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
