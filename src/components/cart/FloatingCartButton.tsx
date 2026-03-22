import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function FloatingCartButton() {
  const { toggleCart, totalItems } = useCart();

  return (
    <button
      onClick={toggleCart}
      aria-label={`Open cart${totalItems > 0 ? `, ${totalItems} items` : ''}`}
      className="fixed bottom-6 right-6 z-40 md:hidden w-14 h-14 bg-orange text-white rounded-full shadow-lg flex items-center justify-center border-none cursor-pointer hover:bg-flame hover:scale-105 active:scale-95 transition-all duration-200"
      style={{
        boxShadow: '0 4px 20px rgba(232, 97, 26, 0.4)',
      }}
    >
      <ShoppingBag size={24} />
      {totalItems > 0 && (
        <span
          className="absolute -top-1 -right-1 bg-dark text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
          style={{ fontSize: '11px' }}
        >
          {totalItems > 99 ? '99+' : totalItems}
        </span>
      )}
    </button>
  );
}
