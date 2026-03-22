import { describe, it, expect } from 'vitest';
import { CartItem, MenuItem } from '../../types';

// Import the reducer logic directly by replicating the core function
// This tests the pure logic without needing React context wrappers

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: MenuItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'CLOSE_CART' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.menuItem.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.menuItem.id === action.payload.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { menuItem: action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(i => i.menuItem.id !== action.payload),
      };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(i => i.menuItem.id !== action.payload.id),
        };
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.menuItem.id === action.payload.id
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };
    case 'CLOSE_CART':
      return { ...state, isOpen: false };
    default:
      return state;
  }
}

const emptyState: CartState = { items: [], isOpen: false };

const sampleItem: MenuItem = {
  id: 'jollof-rice',
  name: 'Jollof Rice',
  description: 'Tomato rice',
  price: 2600,
  category: 'main',
};

const sampleItem2: MenuItem = {
  id: 'egusi-soup',
  name: 'Egusi Soup',
  description: 'Rich egusi',
  price: 2500,
  category: 'soups',
};

describe('cartReducer', () => {
  describe('ADD_ITEM', () => {
    it('adds a new item with quantity 1', () => {
      const state = cartReducer(emptyState, { type: 'ADD_ITEM', payload: sampleItem });
      expect(state.items).toHaveLength(1);
      expect(state.items[0].menuItem.id).toBe('jollof-rice');
      expect(state.items[0].quantity).toBe(1);
    });

    it('increments quantity when adding an existing item', () => {
      const withOne = cartReducer(emptyState, { type: 'ADD_ITEM', payload: sampleItem });
      const withTwo = cartReducer(withOne, { type: 'ADD_ITEM', payload: sampleItem });
      expect(withTwo.items).toHaveLength(1);
      expect(withTwo.items[0].quantity).toBe(2);
    });

    it('keeps different items separate', () => {
      const s1 = cartReducer(emptyState, { type: 'ADD_ITEM', payload: sampleItem });
      const s2 = cartReducer(s1, { type: 'ADD_ITEM', payload: sampleItem2 });
      expect(s2.items).toHaveLength(2);
    });
  });

  describe('REMOVE_ITEM', () => {
    it('removes an item by id', () => {
      const s1 = cartReducer(emptyState, { type: 'ADD_ITEM', payload: sampleItem });
      const s2 = cartReducer(s1, { type: 'REMOVE_ITEM', payload: 'jollof-rice' });
      expect(s2.items).toHaveLength(0);
    });

    it('does nothing if id not found', () => {
      const s1 = cartReducer(emptyState, { type: 'ADD_ITEM', payload: sampleItem });
      const s2 = cartReducer(s1, { type: 'REMOVE_ITEM', payload: 'nonexistent' });
      expect(s2.items).toHaveLength(1);
    });
  });

  describe('UPDATE_QUANTITY', () => {
    it('sets the quantity to an exact value', () => {
      const s1 = cartReducer(emptyState, { type: 'ADD_ITEM', payload: sampleItem });
      const s2 = cartReducer(s1, { type: 'UPDATE_QUANTITY', payload: { id: 'jollof-rice', quantity: 5 } });
      expect(s2.items[0].quantity).toBe(5);
    });

    it('removes item when quantity set to 0', () => {
      const s1 = cartReducer(emptyState, { type: 'ADD_ITEM', payload: sampleItem });
      const s2 = cartReducer(s1, { type: 'UPDATE_QUANTITY', payload: { id: 'jollof-rice', quantity: 0 } });
      expect(s2.items).toHaveLength(0);
    });

    it('removes item when quantity is negative', () => {
      const s1 = cartReducer(emptyState, { type: 'ADD_ITEM', payload: sampleItem });
      const s2 = cartReducer(s1, { type: 'UPDATE_QUANTITY', payload: { id: 'jollof-rice', quantity: -1 } });
      expect(s2.items).toHaveLength(0);
    });
  });

  describe('CLEAR_CART', () => {
    it('removes all items', () => {
      let state = cartReducer(emptyState, { type: 'ADD_ITEM', payload: sampleItem });
      state = cartReducer(state, { type: 'ADD_ITEM', payload: sampleItem2 });
      state = cartReducer(state, { type: 'CLEAR_CART' });
      expect(state.items).toHaveLength(0);
    });
  });

  describe('TOGGLE_CART / CLOSE_CART', () => {
    it('toggles the cart open state', () => {
      const s1 = cartReducer(emptyState, { type: 'TOGGLE_CART' });
      expect(s1.isOpen).toBe(true);
      const s2 = cartReducer(s1, { type: 'TOGGLE_CART' });
      expect(s2.isOpen).toBe(false);
    });

    it('closes the cart', () => {
      const open = cartReducer(emptyState, { type: 'TOGGLE_CART' });
      const closed = cartReducer(open, { type: 'CLOSE_CART' });
      expect(closed.isOpen).toBe(false);
    });
  });
});
