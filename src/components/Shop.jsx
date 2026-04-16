import { useState } from 'react'

const colorOptions = [
  { name: 'Black', bg: 'bg-neutral-900', selected: 'ring-neutral-900' },
  { name: 'Navy', bg: 'bg-brand-blue', selected: 'ring-brand-blue' },
  { name: 'Grey', bg: 'bg-neutral-400', selected: 'ring-neutral-400' },
]

const sizeOptions = ['S', 'M', 'L', 'XL']

const colorImages = {
  Black: '/assets/male_model_1.png',
  Navy: '/assets/male_model_3.png',
  Grey: '/assets/male_model_3.png',
}

export default function Shop() {
  const [selectedColor, setSelectedColor] = useState('Black')
  const [selectedSize, setSelectedSize] = useState('L')

  return (
    <section id="shop" className="py-24 lg:py-32 bg-brand-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <p className="text-brand-grey text-xs tracking-widest2 uppercase mb-4">The Shirt</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Product image */}
          <div className="relative aspect-[3/4] overflow-hidden bg-white">
            <img
              key={selectedColor}
              src={colorImages[selectedColor]}
              alt={`The Activated Shirt in ${selectedColor}`}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute top-4 left-4 bg-brand-black text-brand-white text-xs tracking-widest uppercase px-3 py-1.5 font-medium">
              New
            </div>
          </div>

          {/* Product details */}
          <div className="flex flex-col">
            <h2 className="font-display text-4xl lg:text-5xl font-semibold leading-tight mb-2">
              The Activated Shirt
            </h2>
            <p className="text-brand-grey text-sm tracking-wide mb-6">Men's / Women's Performance Button-Down</p>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="font-display text-3xl font-semibold">$139</span>
              <span className="text-brand-grey text-sm">Free shipping on orders over $150</span>
            </div>

            {/* Color selector */}
            <div className="mb-6">
              <p className="text-xs tracking-widest uppercase font-medium mb-3">
                Color — <span className="font-normal text-brand-grey">{selectedColor}</span>
              </p>
              <div className="flex gap-3">
                {colorOptions.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    className={`w-8 h-8 rounded-full ${c.bg} ring-offset-2 transition-all ${
                      selectedColor === c.name ? `ring-2 ${c.selected}` : 'ring-0'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-widest uppercase font-medium">Size</p>
                <button className="text-xs underline underline-offset-2 text-brand-grey hover:text-brand-black transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2">
                {sizeOptions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`w-12 h-12 text-sm font-medium border transition-all ${
                      selectedSize === s
                        ? 'bg-brand-black text-brand-white border-brand-black'
                        : 'bg-white text-brand-black border-brand-black/20 hover:border-brand-black'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a
                href="mailto:info@theactivatedshirt.com?subject=Order Inquiry"
                className="flex-1 inline-flex items-center justify-center py-4 bg-brand-black text-brand-white text-xs tracking-widest uppercase font-semibold hover:bg-brand-grey transition-colors"
              >
                Order Now — ${selectedSize === 'S' ? '129' : '139'}
              </a>
              <a
                href="mailto:info@theactivatedshirt.com?subject=Fitting Request"
                className="flex-1 inline-flex items-center justify-center py-4 border border-brand-black text-brand-black text-xs tracking-widest uppercase font-medium hover:bg-brand-light transition-colors"
              >
                Book a Fitting
              </a>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 pt-6 border-t border-brand-black/10">
              {['Four-way stretch', 'Gold snap buttons', 'Wrinkle-resistant', 'Machine washable'].map((f) => (
                <span key={f} className="text-xs tracking-wide text-brand-grey border border-brand-black/10 px-3 py-1">
                  {f}
                </span>
              ))}
            </div>

            {/* Contact */}
            <p className="mt-6 text-xs text-brand-grey">
              Questions?{' '}
              <a href="tel:9086368650" className="underline underline-offset-2 hover:text-brand-black transition-colors">
                908-636-8650
              </a>{' '}
              ·{' '}
              <a href="mailto:info@theactivatedshirt.com" className="underline underline-offset-2 hover:text-brand-black transition-colors">
                info@theactivatedshirt.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
