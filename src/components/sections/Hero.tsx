import { ShoppingBag } from 'lucide-react';
import { scrollToSection } from '../../utils/scrollToSection';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-cream via-white to-warm-gray relative overflow-hidden pt-20">
      <div className="absolute -top-1/2 -right-1/5 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(232,97,26,0.08)_0%,transparent_70%)] rounded-full" />
      <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="font-display text-5xl md:text-[4rem] font-black leading-[1.1] text-dark mb-6">
            Sumptuous Meals <span className="text-orange">You Can't Resist</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-[480px]">
            Experience authentic Nigerian flavours crafted with love and the freshest ingredients. From our kitchen in Lagos to your table.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button onClick={() => scrollToSection('menu')} className="inline-flex items-center gap-2 bg-orange text-white px-9 py-4 rounded-full font-semibold text-base hover:bg-flame hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(232,97,26,0.3)] transition-all border-none cursor-pointer">
              <ShoppingBag size={20} />
              Order Now
            </button>
          </div>
        </div>
        <div className="relative hidden md:flex justify-center items-center">
          <div className="w-[420px] h-[420px] bg-white rounded-full flex items-center justify-center shadow-[0_30px_80px_rgba(232,97,26,0.15)] animate-float overflow-hidden">
            <img src="/images/hero-food.jpg" alt="Just Delish restaurant food spread" className="w-full h-full object-cover" />
          </div>
          <div className="flex absolute top-[10%] right-[-10%] bg-white rounded-2xl px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.1)] items-center gap-3 animate-float-delayed">
            <img src="/images/menu/35a6fd8d-d103-421d-bbb0-2c0119ba5af7.jpg" alt="Jollof Spaghetti and Turkey" className="w-12 h-12 rounded-xl object-cover" />
            <div className="flex flex-col">
              <span className="text-base leading-none">&#x1F525;</span>
              <span className="text-xs font-semibold text-dark">Fresh Daily</span>
            </div>
          </div>
          <div className="flex absolute bottom-[10%] left-[-5%] bg-white rounded-2xl px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.1)] items-center gap-3 animate-float-delayed-2">
            <img src="/images/menu/39047544695_41bfbc0b-32ee-405c-856d-01f67ac4ff66.jpg" alt="Egusi Soup" className="w-12 h-12 rounded-xl object-cover" />
            <div className="flex flex-col">
              <span className="text-base leading-none">&#11088;</span>
              <span className="text-xs font-semibold text-dark">Top Rated</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
