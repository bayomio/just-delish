import { ShoppingBag } from 'lucide-react';
import { scrollToSection } from '../../utils/scrollToSection';

export default function SpecialsBanner() {
  return (
    <section className="bg-gradient-to-br from-dark to-[#2a1a10] py-20 px-8 text-center text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(232,97,26,0.15),transparent_60%)]" />
      <h2 className="font-display text-5xl mb-4 relative">Craving Something Delish?</h2>
      <p className="text-lg text-white/70 mb-8 relative">
        Order now and get your favourite meals delivered hot to your door.
      </p>
      <button
        onClick={() => scrollToSection('menu')}
        className="relative inline-flex items-center gap-2 bg-orange text-white px-9 py-4 rounded-full font-semibold text-base hover:bg-flame hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(232,97,26,0.3)] transition-all border-none cursor-pointer"
      >
        <ShoppingBag size={20} />
        Order Now
      </button>
    </section>
  );
}
