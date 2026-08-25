import { useState, useEffect } from 'react';
import { CONTACT_DETAILS } from '../config/constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckAvailability = ({ isOpen, onClose }: Props) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'urgent' | 'success'>('idle');

  useEffect(() => {
    if (isOpen) {
      setFormData({ name: '', phone: '', email: '', checkIn: '', checkOut: '', guests: '2', message: '' });
      setErrors({});
      setStatus('idle');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Guest Name is required.';
    
    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (!formData.checkIn) newErrors.checkIn = 'Check-in date is required.';
    if (!formData.checkOut) newErrors.checkOut = 'Check-out date is required.';

    if (formData.checkIn) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const [inYear, inMonth, inDay] = formData.checkIn.split('-');
      const checkInDate = new Date(Number(inYear), Number(inMonth) - 1, Number(inDay));
      if (checkInDate < today) {
        newErrors.checkIn = 'Please select a future check-in date.';
      }
    }

    if (formData.checkIn && formData.checkOut) {
      const [inYear, inMonth, inDay] = formData.checkIn.split('-');
      const checkInDate = new Date(Number(inYear), Number(inMonth) - 1, Number(inDay));
      const [outYear, outMonth, outDay] = formData.checkOut.split('-');
      const checkOutDate = new Date(Number(outYear), Number(outMonth) - 1, Number(outDay));
      
      if (checkOutDate <= checkInDate) {
        newErrors.checkOut = 'Check-out must be after check-in.';
      }
    }

    const guests = parseInt(formData.guests);
    if (isNaN(guests) || guests < 1 || guests > 10) {
      newErrors.guests = 'Guests must be between 1 and 10.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getHoursToCheckIn = () => {
    if (!formData.checkIn) return 999;
    const [year, month, day] = formData.checkIn.split('-');
    // Check-in is 4:00 PM local time
    const checkInTime = new Date(Number(year), Number(month) - 1, Number(day), 16, 0, 0).getTime();
    const now = new Date().getTime();
    return (checkInTime - now) / (1000 * 60 * 60);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    return new Date(Number(y), Number(m)-1, Number(d)).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const generateWhatsAppMessage = () => {
    let text = `🏡 NEW AVAILABILITY REQUEST — SAKETHAM VILLA\n\n`;
    text += `Guest Name: ${formData.name}\n`;
    text += `Phone: ${formData.phone}\n`;
    if (formData.email) text += `Email: ${formData.email}\n`;
    text += `Check-in: ${formatDate(formData.checkIn)}\n`;
    text += `Check-out: ${formatDate(formData.checkOut)}\n`;
    text += `Guests: ${formData.guests}\n`;
    text += `Check-in Time: 4:00 PM\n`;
    text += `Check-out Time: 12:00 PM\n`;
    if (formData.message) text += `Special Request: ${formData.message}\n`;
    text += `\nPlease check availability and confirm the booking.`;
    
    return `https://wa.me/${CONTACT_DETAILS.WHATSAPP_NUMBER.replace(/\+/g, '')}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (getHoursToCheckIn() < 12) {
      setStatus('urgent');
      return;
    }

    // Open WhatsApp in a new tab immediately upon successful validation
    window.open(generateWhatsAppMessage(), '_blank');
    setStatus('success');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#1A251B]/80 backdrop-blur-md animate-[fade-in_0.3s_ease-out]">
      <div className="bg-[#FDFBF7] rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[95vh] animate-[fade-up_0.4s_ease-out]">
        <div className="px-6 py-4 md:px-8 md:py-6 border-b border-gray-200 flex justify-between items-center bg-white sticky top-0 z-10 shrink-0">
          <h2 className="text-xl md:text-2xl font-serif text-[#1A1A1A]">Check Availability</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-[#1A1A1A] transition-colors rounded-full p-1 hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-6 md:p-8 overflow-y-auto">
          {status === 'urgent' ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif text-[#1A1A1A] mb-4">Short Notice Request</h3>
              <p className="text-gray-600 mb-8 font-light text-lg max-w-sm mx-auto">
                Online availability requests require at least 12 hours' notice. For a check-in within the next 12 hours, please contact us directly on WhatsApp.
              </p>
              <div className="space-y-4 max-w-sm mx-auto">
                <a 
                  href={`https://wa.me/${CONTACT_DETAILS.WHATSAPP_NUMBER.replace(/\+/g, '')}`}
                  target="_blank" rel="noopener noreferrer"
                  className="block w-full bg-[#25D366] text-white py-4 rounded-full font-medium hover:bg-[#128C7E] transition-all shadow-lg hover:-translate-y-0.5"
                >
                  Contact Us on WhatsApp
                </a>
                <button 
                  onClick={() => setStatus('idle')}
                  className="block w-full bg-transparent text-gray-500 py-4 font-medium hover:text-gray-700 transition-colors"
                >
                  Go Back
                </button>
              </div>
            </div>
          ) : status === 'success' ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 bg-[#E5D3B3]/30 text-[#2A3B2C] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-serif text-[#1A1A1A] mb-4">Request Sent</h3>
              <div className="bg-green-50 p-6 rounded-2xl mb-8 max-w-sm mx-auto border border-green-100">
                <p className="text-green-800 font-medium mb-3 text-lg">Your availability request is ready to send on WhatsApp.</p>
                <p className="text-green-700 text-sm">We'll check your requested dates and confirm availability with you.</p>
              </div>
              <p className="text-[#1A1A1A] mb-8 font-semibold max-w-sm mx-auto border-t border-gray-100 pt-6">
                Your stay is not confirmed until Saketham Villa approves the request.
              </p>
              <div className="space-y-4 max-w-sm mx-auto">
                <a 
                  href={generateWhatsAppMessage()}
                  target="_blank" rel="noopener noreferrer"
                  className="block w-full bg-[#25D366] text-white py-4 rounded-full font-medium hover:bg-[#128C7E] transition-all shadow-lg hover:-translate-y-0.5"
                >
                  Open WhatsApp
                </a>
                <button 
                  onClick={onClose}
                  className="block w-full bg-transparent border border-gray-300 text-gray-700 py-4 rounded-full font-medium hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="text-gray-600 mb-6 font-light text-md border-b border-gray-100 pb-4">
                Your dates are not reserved until we confirm availability with you.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-in *</label>
                  <input type="date" className={`w-full px-4 py-3 bg-white border ${errors.checkIn ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-1 focus:ring-[#2A3B2C] outline-none transition-colors text-gray-700`} value={formData.checkIn} onChange={e => {setFormData({...formData, checkIn: e.target.value}); setErrors({...errors, checkIn: ''})}} />
                  {errors.checkIn && <p className="text-red-500 text-xs mt-1">{errors.checkIn}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-out *</label>
                  <input type="date" className={`w-full px-4 py-3 bg-white border ${errors.checkOut ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-1 focus:ring-[#2A3B2C] outline-none transition-colors text-gray-700`} value={formData.checkOut} onChange={e => {setFormData({...formData, checkOut: e.target.value}); setErrors({...errors, checkOut: ''})}} />
                  {errors.checkOut && <p className="text-red-500 text-xs mt-1">{errors.checkOut}</p>}
                </div>
              </div>

              <div className="bg-[#E5D3B3]/10 border border-[#E5D3B3]/30 rounded-xl p-4 text-sm text-gray-600">
                <div className="flex flex-col md:flex-row md:justify-between gap-2 mb-3 font-medium text-[#1A1A1A]">
                  <span>Check-in: 4:00 PM</span>
                  <span>Check-out: 12:00 PM</span>
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs text-gray-500">Need an earlier check-in? Please contact us on WhatsApp. Early check-in is subject to availability.</p>
                  <p className="text-xs text-gray-500">Late check-out may be available on request, subject to availability.</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Guests &middot; Maximum 10 *</label>
                <select className={`w-full px-4 py-3 bg-white border ${errors.guests ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-1 focus:ring-[#2A3B2C] outline-none transition-colors text-gray-700`} value={formData.guests} onChange={e => {setFormData({...formData, guests: e.target.value}); setErrors({...errors, guests: ''})}}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                    <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
                {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Guest Name *</label>
                  <input type="text" className={`w-full px-4 py-3 bg-white border ${errors.name ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-1 focus:ring-[#2A3B2C] outline-none transition-colors`} value={formData.name} onChange={e => {setFormData({...formData, name: e.target.value}); setErrors({...errors, name: ''})}} />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input type="text" placeholder="10-digit number" className={`w-full px-4 py-3 bg-white border ${errors.phone ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-1 focus:ring-[#2A3B2C] outline-none transition-colors`} value={formData.phone} onChange={e => {setFormData({...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10)}); setErrors({...errors, phone: ''})}} />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                <input type="email" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-[#2A3B2C] focus:border-[#2A3B2C] outline-none transition-colors" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message / Special Requests (Optional)</label>
                <textarea rows={2} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-[#2A3B2C] focus:border-[#2A3B2C] outline-none transition-colors resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
              </div>

              <div className="bg-[#1A251B]/5 p-4 rounded-xl border border-[#1A251B]/10">
                <p className="text-xs text-gray-600 leading-relaxed font-medium">
                  <span className="font-bold text-[#1A1A1A]">Please note:</span> Submitting an availability request does not confirm your reservation. Your stay is confirmed only after we check availability and approve your request.
                </p>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#E5D3B3] text-[#1A251B] py-4 mt-2 rounded-full font-medium hover:bg-[#d6c29d] transition-all shadow-md hover:shadow-lg disabled:opacity-50 text-lg"
              >
                Request Availability
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
