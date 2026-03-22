import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { scrollToSection } from '../../utils/scrollToSection';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toggleCart, totalItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleNav = useCallback((sectionId: string) => {
    setMobileOpen(false);
    scrollToSection(sectionId, navigate, isHome);
  }, [navigate, isHome]);

  useEffect(() => {
    if (!mobileOpen) return;

    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm shadow-[0_1px_20px_rgba(0,0,0,0.06)] transition-all duration-300">
      <div className="max-w-[1200px] mx-auto px-8 py-3 flex items-center justify-between">
        <Link to="/">
          <img src="/images/logo.png" alt="Just Delish" className="h-[50px]" />
        </Link>

        <button
          className="md:hidden bg-transparent border-none cursor-pointer p-2"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={`block w-[25px] h-[2px] bg-dark transition-all duration-300 ${mobileOpen ? 'translate-y-[8px] rotate-45' : 'my-[6px]'}`} />
          <span className={`block w-[25px] h-[2px] bg-dark transition-all duration-300 ${mobileOpen ? 'opacity-0' : 'my-[6px]'}`} />
          <span className={`block w-[25px] h-[2px] bg-dark transition-all duration-300 ${mobileOpen ? '-translate-y-[8px] -rotate-45' : 'my-[6px]'}`} />
        </button>

        {/* Mobile overlay for click-outside-to-close */}
        {mobileOpen && (
          <div
            className="fixed inset-0 top-[66px] bg-black/30 z-40 md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}

        <ul className={`
          flex items-center gap-8 list-none
          md:flex
          ${mobileOpen
            ? 'flex flex-col absolute top-full left-0 right-0 bg-white p-6 shadow-lg gap-4 z-50'
            : 'hidden md:flex'
          }
        `}>
          <li><button onClick={() => handleNav('about')} className="bg-transparent border-none no-underline text-dark font-medium text-[0.95rem] tracking-wide hover:text-orange transition-colors cursor-pointer p-0">About</button></li>
          <li><button onClick={() => handleNav('menu')} className="bg-transparent border-none no-underline text-dark font-medium text-[0.95rem] tracking-wide hover:text-orange transition-colors cursor-pointer p-0">Menu</button></li>
          <li><button onClick={() => handleNav('reviews')} className="bg-transparent border-none no-underline text-dark font-medium text-[0.95rem] tracking-wide hover:text-orange transition-colors cursor-pointer p-0">Reviews</button></li>
          <li><button onClick={() => handleNav('contact')} className="bg-transparent border-none no-underline text-dark font-medium text-[0.95rem] tracking-wide hover:text-orange transition-colors cursor-pointer p-0">Contact</button></li>
          <li>
            <button
              onClick={() => { toggleCart(); setMobileOpen(false); }}
              className="relative bg-orange text-white px-6 py-3 rounded-full font-semibold hover:bg-flame hover:-translate-y-0.5 transition-all flex items-center gap-2 border-none cursor-pointer"
            >
              <ShoppingBag size={20} />
              Cart
              {totalItems > 0 && (
                <span className="bg-dark-red text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
