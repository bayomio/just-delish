import { Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import FloatingCartButton from './components/cart/FloatingCartButton';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Menu from './components/sections/Menu';
import SpecialsBanner from './components/sections/SpecialsBanner';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import CheckoutPage from './components/checkout/CheckoutPage';

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Menu />
      <SpecialsBanner />
      <Testimonials />
      <Contact />
    </>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-8 pt-20">
      <div className="text-center">
        <h1 className="font-display text-7xl font-bold text-orange mb-4">404</h1>
        <h2 className="font-display text-3xl font-bold mb-4">Page Not Found</h2>
        <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="bg-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-flame transition-all no-underline">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{
        style: { fontFamily: "'Inter', sans-serif" },
        success: { style: { background: '#FFF8F0', color: '#1A1A1A', border: '1px solid #E8611A' } },
      }} />
      <Navbar />
      <CartDrawer />
      <FloatingCartButton />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
