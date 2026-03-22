import { Facebook, Instagram, Twitter, ShoppingCart } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToSection } from '../../utils/scrollToSection';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleNav = (sectionId: string) => {
    scrollToSection(sectionId, navigate, isHome);
  };

  return (
    <footer className="bg-dark text-white pt-16 pb-8 px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12">
          <div>
            <img src="/images/logo.png" alt="Just Delish" className="h-[50px] mb-4 brightness-0 invert" />
            <p className="text-white/60 text-sm leading-relaxed max-w-[300px]">
              Sumptuous meals you can't resist. Authentic Nigerian cuisine crafted with passion and delivered with love in Lagos.
            </p>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-5 text-white/90">Quick Links</h4>
            <button onClick={() => handleNav('about')} className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors bg-transparent border-none cursor-pointer p-0">About Us</button>
            <button onClick={() => handleNav('menu')} className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors bg-transparent border-none cursor-pointer p-0">Our Menu</button>
            <button onClick={() => handleNav('reviews')} className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors bg-transparent border-none cursor-pointer p-0">Reviews</button>
            <button onClick={() => handleNav('contact')} className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors bg-transparent border-none cursor-pointer p-0">Contact</button>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-5 text-white/90">Popular</h4>
            <button onClick={() => handleNav('menu')} className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors bg-transparent border-none cursor-pointer p-0">Jollof Rice</button>
            <button onClick={() => handleNav('menu')} className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors bg-transparent border-none cursor-pointer p-0">Egusi Soup</button>
            <button onClick={() => handleNav('menu')} className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors bg-transparent border-none cursor-pointer p-0">Catfish Pepper Soup</button>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-5 text-white/90">Connect</h4>
            <a href="https://www.facebook.com/justdelishng/" target="_blank" rel="noopener noreferrer" className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors">Facebook</a>
            <a href="https://www.instagram.com/justdelishng/" target="_blank" rel="noopener noreferrer" className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors">Instagram</a>
            <a href="https://x.com/justdelishng" target="_blank" rel="noopener noreferrer" className="block text-white/50 no-underline mb-3 text-sm hover:text-orange transition-colors">X (Twitter)</a>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex justify-between items-center flex-wrap gap-4">
          <p className="text-white/40 text-sm">&copy; 2026 Just Delish. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/justdelishng/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-orange transition-colors" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="https://www.instagram.com/justdelishng/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-orange transition-colors" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://x.com/justdelishng" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-orange transition-colors" aria-label="X">
              <Twitter size={18} />
            </a>
            <a href="https://glovoapp.com/en/ng/lagos/stores/just-delish-restaurant-los" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-orange transition-colors" aria-label="Order Online">
              <ShoppingCart size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
