import { useEffect, useRef } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import { scrollToSection } from '../../utils/scrollToSection';

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, totalItems } = useCart();
  const navigate = useNavigate();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCart();
        return;
      }

      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={closeCart} aria-hidden="true" />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="font-display text-2xl font-bold text-dark flex items-center gap-2">
            <ShoppingBag size={24} className="text-orange" />
            Your Cart
            {totalItems > 0 && (
              <span className="text-sm font-sans bg-orange text-white px-2.5 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </h2>
          <button ref={closeButtonRef} onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors border-none bg-transparent cursor-pointer" aria-label="Close cart">
            <X size={24} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <ShoppingBag size={64} className="mb-4 opacity-30" />
              <p className="text-lg font-semibold mb-2">Your cart is empty</p>
              <p className="text-sm">Browse our menu to add delicious items</p>
              <button
                onClick={() => { closeCart(); scrollToSection('menu'); }}
                className="mt-6 bg-orange text-white px-6 py-3 rounded-full font-semibold hover:bg-flame transition-colors border-none cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.menuItem.id} className="flex items-center gap-3 bg-warm-gray rounded-xl p-4">
                  {item.menuItem.image ? (
                    <img src={item.menuItem.image} alt={item.menuItem.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-gray-200 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-dark truncate">{item.menuItem.name}</h4>
                    <p className="text-orange font-display font-bold text-base">
                      {formatPrice(item.menuItem.price * item.quantity)}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center hover:bg-gray-400 transition-colors border-none cursor-pointer"
                        aria-label={`Decrease ${item.menuItem.name} quantity`}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-bold w-5 text-center" aria-label={`Quantity: ${item.quantity}`}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full bg-orange text-white flex items-center justify-center hover:bg-flame transition-colors border-none cursor-pointer"
                        aria-label={`Increase ${item.menuItem.name} quantity`}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.menuItem.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors border-none bg-transparent cursor-pointer"
                    aria-label={`Remove ${item.menuItem.name}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-gray-100 bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-500 font-semibold">Subtotal</span>
              <span className="font-display text-2xl font-bold text-orange">{formatPrice(subtotal)}</span>
            </div>
            <button
              onClick={() => { closeCart(); navigate('/checkout'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="w-full bg-orange text-white py-4 rounded-full font-semibold text-base hover:bg-flame transition-all border-none cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
