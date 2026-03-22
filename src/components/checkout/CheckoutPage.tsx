import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import { createOrder, buildWhatsAppUrl } from '../../services/orderService';
import { scrollToSection } from '../../utils/scrollToSection';
import { CheckoutFormData } from '../../types';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: '',
    email: '',
    phoneNumber: '',
    deliveryAddress: '',
    orderNotes: '',
  });

  const [errors, setErrors] = useState<Partial<CheckoutFormData>>({});

  const validate = (): boolean => {
    const errs: Partial<CheckoutFormData> = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.trim()) errs.email = 'Email address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.phoneNumber.trim()) errs.phoneNumber = 'Phone number is required';
    else if (!/^(\+234|0)[789]\d{9}$/.test(form.phoneNumber.replace(/\s/g, ''))) errs.phoneNumber = 'Enter a valid Nigerian phone number';
    if (!form.deliveryAddress.trim()) errs.deliveryAddress = 'Delivery address is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsSubmitting(true);
    try {
      const order = createOrder(items, form);
      setOrderId(order.orderId);

      const whatsappUrl = buildWhatsAppUrl(order);
      window.open(whatsappUrl, '_blank');

      clearCart();
      setOrderComplete(true);
      toast.success('Order placed successfully!');
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-8 pt-20">
        <div className="text-center">
          <ShoppingBag size={64} className="mx-auto mb-4 text-gray-300" />
          <h2 className="font-display text-3xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Add some delicious items before checking out</p>
          <button
            onClick={() => scrollToSection('menu', navigate, false)}
            className="bg-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-flame transition-all border-none cursor-pointer"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-8 pt-20">
        <div className="text-center max-w-lg">
          <CheckCircle size={80} className="mx-auto mb-6 text-green-500" />
          <h2 className="font-display text-4xl font-bold mb-4">Order Received!</h2>
          <p className="text-gray-500 mb-2 text-lg">Your order <span className="font-bold text-dark">{orderId}</span> has been placed.</p>
          <p className="text-gray-500 mb-8">Please send the WhatsApp message to confirm your order. Thank you for choosing Just Delish!</p>
          <button
            onClick={() => scrollToSection('menu', navigate, false)}
            className="bg-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-flame transition-all border-none cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16 px-8">
      <div className="max-w-[1200px] mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-dark transition-colors mb-8 bg-transparent border-none cursor-pointer font-medium"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <h1 className="font-display text-4xl font-bold text-dark mb-8">Guest Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="checkout-fullname" className="block text-sm font-semibold text-dark mb-2">Full Name *</label>
              <input
                id="checkout-fullname"
                type="text"
                value={form.fullName}
                onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
                placeholder="Enter your full name"
                className={`w-full px-5 py-4 border-2 rounded-xl font-sans text-[0.95rem] transition-all focus:outline-none focus:ring-[3px] focus:ring-orange/20 ${errors.fullName ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-orange'}`}
              />
              {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="checkout-email" className="block text-sm font-semibold text-dark mb-2">Email Address *</label>
              <input
                id="checkout-email"
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                className={`w-full px-5 py-4 border-2 rounded-xl font-sans text-[0.95rem] transition-all focus:outline-none focus:ring-[3px] focus:ring-orange/20 ${errors.email ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-orange'}`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="checkout-phone" className="block text-sm font-semibold text-dark mb-2">Phone Number *</label>
              <input
                id="checkout-phone"
                type="tel"
                value={form.phoneNumber}
                onChange={e => setForm(f => ({ ...f, phoneNumber: e.target.value }))}
                placeholder="08012345678"
                className={`w-full px-5 py-4 border-2 rounded-xl font-sans text-[0.95rem] transition-all focus:outline-none focus:ring-[3px] focus:ring-orange/20 ${errors.phoneNumber ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-orange'}`}
              />
              {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
            </div>

            <div>
              <label htmlFor="checkout-address" className="block text-sm font-semibold text-dark mb-2">Full Delivery Address *</label>
              <textarea
                id="checkout-address"
                value={form.deliveryAddress}
                onChange={e => setForm(f => ({ ...f, deliveryAddress: e.target.value }))}
                placeholder="Enter your full delivery address including street, area, and landmark"
                rows={3}
                className={`w-full px-5 py-4 border-2 rounded-xl font-sans text-[0.95rem] transition-all focus:outline-none focus:ring-[3px] focus:ring-orange/20 resize-y ${errors.deliveryAddress ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-orange'}`}
              />
              {errors.deliveryAddress && <p className="text-red-500 text-sm mt-1">{errors.deliveryAddress}</p>}
            </div>

            <div>
              <label htmlFor="checkout-notes" className="block text-sm font-semibold text-dark mb-2">Order Notes (optional)</label>
              <textarea
                id="checkout-notes"
                value={form.orderNotes}
                onChange={e => setForm(f => ({ ...f, orderNotes: e.target.value }))}
                placeholder="Any special instructions for your order?"
                rows={2}
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl font-sans text-[0.95rem] transition-all focus:border-orange focus:outline-none focus:ring-[3px] focus:ring-orange/20 resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-orange text-white py-4 rounded-full font-semibold text-lg hover:bg-flame transition-all border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-4"
            >
              {isSubmitting ? 'Placing Order...' : `Place Order \u2022 ${formatPrice(subtotal)}`}
            </button>

            <p className="text-center text-gray-400 text-sm">
              Payment will be collected upon delivery (Cash on Delivery)
            </p>
          </form>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-8 shadow-[0_5px_20px_rgba(0,0,0,0.04)] h-fit sticky top-24">
            <h3 className="font-display text-xl font-bold mb-6 text-dark">Order Summary</h3>
            <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto">
              {items.map(item => (
                <div key={item.menuItem.id} className="flex items-center gap-3">
                  {item.menuItem.image ? (
                    <img src={item.menuItem.image} alt={item.menuItem.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-gray-200 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{item.menuItem.name}</p>
                    <p className="text-gray-400 text-xs">x{item.quantity}</p>
                  </div>
                  <span className="text-orange font-display font-bold text-sm whitespace-nowrap">
                    {formatPrice(item.menuItem.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-500">Subtotal</span>
                <span className="font-display text-2xl font-bold text-orange">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-gray-400 text-xs mt-2">Delivery fee will be communicated upon confirmation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
