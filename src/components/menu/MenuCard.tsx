import { Plus, Minus } from 'lucide-react';
import { MenuItem } from '../../types';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

interface Props {
  item: MenuItem;
}

export default function MenuCard({ item }: Props) {
  const { items, addItem, updateQuantity } = useCart();
  const cartItem = items.find(i => i.menuItem.id === item.id);
  const qty = cartItem?.quantity || 0;

  return (
    <div className="bg-warm-gray rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] flex items-center gap-4">
      {item.image ? (
        <div className="w-[90px] h-[90px] rounded-xl overflow-hidden flex-shrink-0">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        </div>
      ) : (
        <div className="w-[90px] h-[90px] rounded-xl overflow-hidden flex-shrink-0 bg-gray-200 flex items-center justify-center text-gray-400 text-xs">
          No image
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h3 className="text-[1.1rem] font-semibold mb-1 text-dark">{item.name}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
        {item.tag && (
          <span className="inline-block mt-2 text-xs text-orange font-semibold bg-orange/10 px-3 py-1 rounded-full">
            {item.tag}
          </span>
        )}
      </div>
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <span className="font-display text-xl font-bold text-orange whitespace-nowrap">
          {formatPrice(item.price)}
        </span>
        {qty === 0 ? (
          <button
            onClick={() => addItem(item)}
            className="w-9 h-9 rounded-full bg-orange text-white flex items-center justify-center hover:bg-flame transition-colors border-none cursor-pointer"
            aria-label={`Add ${item.name} to cart`}
          >
            <Plus size={18} />
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, qty - 1)}
              className="w-7 h-7 rounded-full bg-gray-300 text-dark flex items-center justify-center hover:bg-gray-400 transition-colors border-none cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="text-sm font-bold w-5 text-center">{qty}</span>
            <button
              onClick={() => updateQuantity(item.id, qty + 1)}
              className="w-7 h-7 rounded-full bg-orange text-white flex items-center justify-center hover:bg-flame transition-colors border-none cursor-pointer"
              aria-label={`Increase ${item.name} quantity`}
            >
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
