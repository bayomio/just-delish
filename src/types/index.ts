export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  tag?: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  deliveryAddress: string;
  orderNotes: string;
}

export interface OrderPayload {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  customerInfo: CheckoutFormData;
  orderDate: string;
}

export interface Category {
  key: string;
  label: string;
}
