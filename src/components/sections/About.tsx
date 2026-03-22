export default function About() {
  return (
    <section className="py-24 px-8 bg-cream" id="about">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="rounded-2xl overflow-hidden aspect-[4/3] relative">
          <img
            src="/images/about-restaurant.jpg"
            alt="Just Delish restaurant interior"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-orange/40 to-transparent" />
        </div>
        <div>
          <div className="mb-0">
            <span className="inline-block text-orange font-semibold text-xs uppercase tracking-[0.15em] mb-3">Our Story</span>
          </div>
          <h2 className="font-display text-[2.5rem] font-bold mb-6 text-dark">A Taste of Lagos in Every Bite</h2>
          <p className="text-gray-500 leading-relaxed mb-5">
            Just Delish was born from a passion for authentic Nigerian cuisine and a desire to share the incredible flavours of Lagos with the world. Every dish is prepared with carefully sourced ingredients and time-honoured recipes.
          </p>
          <p className="text-gray-500 leading-relaxed mb-5">
            Whether you crave the comforting warmth of a rich jollof rice, the hearty flavour of our egusi soup, or the bold spice of our pepper soup, we bring you the very best of Nigerian cooking.
          </p>
          <div className="grid grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className="font-display text-4xl font-bold text-orange">99+</div>
              <div className="text-sm text-gray-500 mt-1">Menu Items</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl font-bold text-orange">5K+</div>
              <div className="text-sm text-gray-500 mt-1">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl font-bold text-orange">4.4</div>
              <div className="text-sm text-gray-500 mt-1">Star Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
