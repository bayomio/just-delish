import { useState, FormEvent } from 'react';
import toast from 'react-hot-toast';
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../../utils/constants';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const lines = [
      `*New Message from Website*`,
      '',
      `*Name:* ${formData.name}`,
      `*Email:* ${formData.email}`,
      ...(formData.subject ? [`*Subject:* ${formData.subject}`] : []),
      '',
      `*Message:*`,
      formData.message,
    ];

    const message = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');

    toast.success("Redirecting you to WhatsApp!");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="py-24 px-8 bg-white" id="contact">
      <div className="text-center mb-16">
        <span className="inline-block text-orange font-semibold text-xs uppercase tracking-[0.15em] mb-3">Get in Touch</span>
        <h2 className="font-display text-[2.8rem] font-bold text-dark mb-4">Visit Us or Say Hello</h2>
        <p className="text-gray-500 max-w-[550px] mx-auto leading-relaxed">
          We'd love to hear from you. Reach out for reservations, catering, or just to say hi.
        </p>
      </div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <div className="flex gap-4 mb-8">
            <div className="w-[50px] h-[50px] bg-orange/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">&#x1F4CD;</div>
            <div>
              <h4 className="font-semibold mb-1">Location</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                <a href="https://www.google.com/maps/search/50+Diya+Street+Gbagada+Lagos" target="_blank" rel="noopener noreferrer" className="text-inherit no-underline border-b border-orange">
                  50, Diya Street, Gbagada, LAGOS
                </a>
              </p>
            </div>
          </div>
          <div className="flex gap-4 mb-8">
            <div className="w-[50px] h-[50px] bg-orange/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">&#x1F552;</div>
            <div>
              <h4 className="font-semibold mb-1">Opening Hours</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Monday - Saturday: 9:00 AM - 8:00 PM<br />
                Sunday: 9:00 AM - 4:00 PM
              </p>
            </div>
          </div>
          <div className="flex gap-4 mb-8">
            <div className="w-[50px] h-[50px] bg-orange/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">&#x1F4F1;</div>
            <div>
              <h4 className="font-semibold mb-1">Order Online</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Available for <a href="https://glovoapp.com/en/ng/lagos/stores/just-delish-restaurant-los" target="_blank" rel="noopener noreferrer" className="text-orange font-semibold no-underline">online delivery</a>
                <br />
                Via WhatsApp: <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=I%27d%20like%20to%20order%20please`} target="_blank" rel="noopener noreferrer" className="text-orange font-semibold no-underline">{WHATSAPP_DISPLAY}</a>
              </p>
            </div>
          </div>
          <div className="flex gap-4 mb-8">
            <div className="w-[50px] h-[50px] bg-orange/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">&#x1F4E7;</div>
            <div>
              <h4 className="font-semibold mb-1">Social Media</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                <a href="https://www.facebook.com/justdelishng/" target="_blank" rel="noopener noreferrer" className="text-orange font-semibold no-underline">Facebook</a> &middot;{' '}
                <a href="https://www.instagram.com/justdelishng/" target="_blank" rel="noopener noreferrer" className="text-orange font-semibold no-underline">Instagram</a> &middot;{' '}
                <a href="https://x.com/justdelishng" target="_blank" rel="noopener noreferrer" className="text-orange font-semibold no-underline">X</a>
                <br />@justdelishng
              </p>
            </div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold text-dark mb-2">Your Name *</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={e => setFormData(f => ({ ...f, name: e.target.value }))}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl font-sans text-[0.95rem] transition-all focus:border-orange focus:outline-none focus:ring-[3px] focus:ring-orange/20"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold text-dark mb-2">Your Email *</label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              required
              value={formData.email}
              onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl font-sans text-[0.95rem] transition-all focus:border-orange focus:outline-none focus:ring-[3px] focus:ring-orange/20"
            />
          </div>
          <div>
            <label htmlFor="contact-subject" className="block text-sm font-semibold text-dark mb-2">Subject</label>
            <input
              id="contact-subject"
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={e => setFormData(f => ({ ...f, subject: e.target.value }))}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl font-sans text-[0.95rem] transition-all focus:border-orange focus:outline-none focus:ring-[3px] focus:ring-orange/20"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-semibold text-dark mb-2">Your Message *</label>
            <textarea
              id="contact-message"
              placeholder="Your Message"
              required
              value={formData.message}
              onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl font-sans text-[0.95rem] transition-all focus:border-orange focus:outline-none focus:ring-[3px] focus:ring-orange/20 resize-y min-h-[130px]"
            />
          </div>
          <button type="submit" className="self-start bg-orange text-white px-9 py-4 rounded-full font-semibold text-base hover:bg-flame hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(232,97,26,0.3)] transition-all border-none cursor-pointer">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
