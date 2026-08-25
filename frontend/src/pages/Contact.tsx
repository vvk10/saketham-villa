import { useState } from 'react';
import { submitContact } from '../services/api';
import { CONTACT_DETAILS } from '../config/constants';
import { useSEO } from '../hooks/useSEO';

export const Contact = () => {
  useSEO({
    title: 'Contact Us | Saketham Villa Wayanad',
    description: 'Get in touch with us for any enquiries or assistance. Contact Saketham Villa in Pulinjal, Wayanad.'
  });

  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitContact(formData);
      setStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="w-full bg-[#FDFBF7] min-h-screen">
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="text-center mb-20 animate-[fade-up_0.8s_ease-out]">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Get In Touch</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A1A1A] mb-4">Contact Us</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg font-light">We are here to assist you. Reach out to us for any details.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto animate-[fade-up_1s_ease-out]">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
            <h2 className="text-3xl font-serif text-[#2A3B2C] mb-8">Saketham Villa</h2>
            
            <div className="space-y-6 text-gray-600 mb-12 flex-grow">
              <div className="flex items-start gap-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#2A3B2C]/50 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="leading-relaxed">
                  <p className="font-medium text-[#1A1A1A] mb-1">Address</p>
                  <p className="font-light"><a href="https://maps.app.goo.gl/RChP2P2D3dGgZm1eA" target="_blank" rel="noopener noreferrer" className="hover:text-[#2A3B2C] transition-colors">{CONTACT_DETAILS.ADDRESS}</a></p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#2A3B2C]/50 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div className="leading-relaxed">
                  <p className="font-medium text-[#1A1A1A] mb-1">Phone</p>
                  <p className="font-light"><a href={`tel:${CONTACT_DETAILS.PHONE.replace(/\s+/g, '')}`} className="hover:text-[#2A3B2C] transition-colors">{CONTACT_DETAILS.PHONE}</a></p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#2A3B2C]/50 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div className="leading-relaxed">
                  <p className="font-medium text-[#1A1A1A] mb-1">Email</p>
                  <p className="font-light"><a href={`mailto:${CONTACT_DETAILS.EMAIL}`} className="hover:text-[#2A3B2C] transition-colors">{CONTACT_DETAILS.EMAIL}</a></p>
                </div>
              </div>
            </div>

            <a 
              href={`https://wa.me/${CONTACT_DETAILS.WHATSAPP_NUMBER.replace(/\+/g, '')}?text=Hello Saketham Villa, I would like to enquire about staying at your property.`}
              target="_blank" rel="noopener noreferrer"
              className="w-full bg-[#1A251B] text-white px-6 py-4 rounded-full text-center font-medium hover:bg-[#2A3B2C] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Message on WhatsApp
            </a>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-serif text-[#1A1A1A] mb-8">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                <input required type="text" className="w-full px-4 py-3 bg-[#FDFBF7] border border-gray-200 rounded-xl focus:ring-1 focus:ring-[#2A3B2C] focus:border-[#2A3B2C] outline-none transition-colors" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                <input required type="tel" className="w-full px-4 py-3 bg-[#FDFBF7] border border-gray-200 rounded-xl focus:ring-1 focus:ring-[#2A3B2C] focus:border-[#2A3B2C] outline-none transition-colors" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email (optional)</label>
                <input type="email" className="w-full px-4 py-3 bg-[#FDFBF7] border border-gray-200 rounded-xl focus:ring-1 focus:ring-[#2A3B2C] focus:border-[#2A3B2C] outline-none transition-colors" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                <textarea required rows={4} className="w-full px-4 py-3 bg-[#FDFBF7] border border-gray-200 rounded-xl focus:ring-1 focus:ring-[#2A3B2C] focus:border-[#2A3B2C] outline-none transition-colors resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full bg-[#E5D3B3] text-[#1A251B] py-4 rounded-full font-medium hover:bg-[#d6c29d] transition-all shadow-md hover:shadow-lg disabled:opacity-50 mt-4"
              >
                {status === 'loading' ? 'Sending Message...' : 'Send Message'}
              </button>
              
              {status === 'success' && <p className="text-[#2A3B2C] text-center text-sm font-medium bg-[#E5D3B3]/20 p-3 rounded-lg">Thank you! Your message has been sent.</p>}
              {status === 'error' && <p className="text-red-600 text-center text-sm font-medium bg-red-50 p-3 rounded-lg">Something went wrong. Please try WhatsApp directly.</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
