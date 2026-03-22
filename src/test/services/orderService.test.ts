import { describe, it, expect } from 'vitest';
import { createOrder, formatOrderItems, buildWhatsAppUrl } from '../../services/orderService';
import { CartItem, CheckoutFormData } from '../../types';

const sampleItems: CartItem[] = [
  {
    menuItem: { id: 'jollof', name: 'Jollof Rice', description: 'Tasty jollof', price: 2600, category: 'main' },
    quantity: 2,
  },
  {
    menuItem: { id: 'egusi', name: 'Egusi Soup', description: 'Rich egusi', price: 2500, category: 'soups' },
    quantity: 1,
  },
];

const sampleCustomer: CheckoutFormData = {
  fullName: 'Ada Obi',
  email: 'ada@example.com',
  phoneNumber: '08012345678',
  deliveryAddress: '50 Diya Street, Gbagada',
  orderNotes: 'Extra spicy please',
};

describe('formatOrderItems', () => {
  it('formats each item with quantity, name, and line total', () => {
    const result = formatOrderItems(sampleItems);
    expect(result).toContain('2x Jollof Rice');
    expect(result).toContain('1x Egusi Soup');
  });
});

describe('createOrder', () => {
  it('generates a valid order payload', () => {
    const order = createOrder(sampleItems, sampleCustomer);

    expect(order.orderId).toMatch(/^JD-\d{8}-[A-Z0-9]{4}$/);
    expect(order.items).toHaveLength(2);
    expect(order.subtotal).toBe(2600 * 2 + 2500);
    expect(order.customerInfo.fullName).toBe('Ada Obi');
    expect(order.orderDate).toBeTruthy();
  });

  it('does not mutate the original items array', () => {
    const original = [...sampleItems];
    createOrder(sampleItems, sampleCustomer);
    expect(sampleItems).toEqual(original);
  });
});

describe('buildWhatsAppUrl', () => {
  it('produces a valid WhatsApp URL', () => {
    const order = createOrder(sampleItems, sampleCustomer);
    const url = buildWhatsAppUrl(order);

    expect(url).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(url).toContain(encodeURIComponent(order.orderId));
    expect(url).toContain(encodeURIComponent('Ada Obi'));
    expect(url).toContain(encodeURIComponent('Extra spicy'));
  });
});
