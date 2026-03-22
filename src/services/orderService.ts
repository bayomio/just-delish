import { CartItem, CheckoutFormData, OrderPayload } from '../types';
import { formatPrice } from '../utils/formatPrice';
import { WHATSAPP_NUMBER } from '../utils/constants';

function generateOrderId(): string {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let rand = '';
  for (let i = 0; i < 4; i++) {
    rand += chars[Math.floor(Math.random() * chars.length)];
  }
  return `JD-${dateStr}-${rand}`;
}

export function formatOrderItems(items: CartItem[]): string {
  return items
    .map(i => `${i.quantity}x ${i.menuItem.name} - ${formatPrice(i.menuItem.price * i.quantity)}`)
    .join('\n');
}

export function createOrder(items: CartItem[], customerInfo: CheckoutFormData): OrderPayload {
  const subtotal = items.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0);
  return {
    orderId: generateOrderId(),
    items: [...items],
    subtotal,
    customerInfo,
    orderDate: new Date().toISOString(),
  };
}

export function buildWhatsAppUrl(order: OrderPayload): string {
  const lines = [
    `*New Order - ${order.orderId}*`,
    '',
    `*Customer:* ${order.customerInfo.fullName}`,
    `*Phone:* ${order.customerInfo.phoneNumber}`,
    `*Email:* ${order.customerInfo.email}`,
    `*Delivery Address:* ${order.customerInfo.deliveryAddress}`,
    ...(order.customerInfo.orderNotes ? [`*Notes:* ${order.customerInfo.orderNotes}`] : []),
    '',
    '*Order Items:*',
    formatOrderItems(order.items),
    '',
    `*Subtotal: ${formatPrice(order.subtotal)}*`,
  ];

  const message = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
