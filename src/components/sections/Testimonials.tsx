const reviews = [
  {
    id: 'review-muna',
    stars: 5,
    text: '"The customer service is top notch and the food here is superb. I highly recommend."',
    name: 'Muna Oyoh',
    color: '#2196F3',
    initial: 'M',
  },
  {
    id: 'review-oby',
    stars: 5,
    text: '"Beautiful and serene place, nice food and friendly staff, their Afang is super!"',
    name: 'Oby Efobi',
    color: '#9C27B0',
    initial: 'O',
  },
  {
    id: 'review-omonike',
    stars: 5,
    text: '"The kids can eat there, and the environment is friendly. Great spot for family dining."',
    name: 'Omonike Adetimehin',
    color: '#FF5722',
    initial: 'O',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-8 bg-cream" id="reviews">
      <div className="text-center mb-16">
        <span className="inline-block text-orange font-semibold text-xs uppercase tracking-[0.15em] mb-3">Google Reviews</span>
        <h2 className="font-display text-[2.8rem] font-bold text-dark mb-4">What Our Customers Say</h2>
        <p className="text-gray-500 max-w-[550px] mx-auto leading-relaxed">
          Real reviews from our valued customers on Google. Rated 4.4 out of 5 from 94 reviews.
        </p>
      </div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-8">
        {reviews.map((r) => (
          <div key={r.id} className="bg-white rounded-2xl p-8 shadow-[0_5px_20px_rgba(0,0,0,0.04)]">
            <div className="text-amber-400 text-lg mb-4">
              {'★'.repeat(r.stars)}
            </div>
            <p className="text-gray-500 leading-relaxed mb-6 italic">{r.text}</p>
            <div className="flex items-center gap-3">
              <div
                className="w-[45px] h-[45px] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                style={{ background: r.color }}
              >
                {r.initial}
              </div>
              <div>
                <div className="font-semibold text-[0.95rem]">{r.name}</div>
                <div className="text-xs text-gray-400">Google Review</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
