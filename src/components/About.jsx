export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-brand-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image stack */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="/assets/male_model_5.png"
                alt="The Activated Shirt worn casually"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Floating accent image */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 w-40 lg:w-52 aspect-[3/4] overflow-hidden border-4 border-brand-white shadow-xl">
              <img
                src="/assets/female_model_2.png"
                alt="Women's styling"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Copy */}
          <div className="pt-8 lg:pt-0">
            <p className="text-brand-grey text-xs tracking-widest2 uppercase mb-6">Our story</p>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold leading-tight mb-8">
              The shirt that refuses to choose
            </h2>
            <div className="space-y-5 text-brand-black/70 text-base leading-relaxed font-light">
              <p>
                The Activated Shirt was born out of a simple frustration: why should looking sharp mean sacrificing comfort and movement? Traditional button-downs restrict. Athletic wear doesn't dress up. Nothing bridged the gap.
              </p>
              <p>
                So we built it. A shirt that moves with your body, holds its shape, and looks like you just stepped out of a fitting room — whether you're in a meeting, at the gym, or out on the weekend.
              </p>
              <p>
                Every detail is intentional. The gold snap fasteners. The four-way stretch fabric. The tailored-yet-relaxed silhouette that works for every body. This is the last button-down you'll ever need.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-brand-black/10 grid grid-cols-3 gap-6">
              {[
                { stat: '4-Way', label: 'Stretch' },
                { stat: 'Unisex', label: 'Silhouette' },
                { stat: '$139', label: 'Starting at' },
              ].map(({ stat, label }) => (
                <div key={label}>
                  <p className="font-display text-2xl font-semibold mb-1">{stat}</p>
                  <p className="text-brand-grey text-xs tracking-widest uppercase">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
