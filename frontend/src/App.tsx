import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { CheckAvailability } from './components/CheckAvailability';
import { CONTACT_DETAILS } from './config/constants';

// Pages
import { Home } from './pages/Home';
import { Stay } from './pages/Stay';
import { Amenities } from './pages/Amenities';
import { Experiences } from './pages/Experiences';
import { Nearby } from './pages/Nearby';
import { Reviews } from './pages/Reviews';
import { Contact } from './pages/Contact';
import { Gallery } from './components/Gallery';
import { VILLA_PHOTOS } from './data/photos';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A1A] font-sans flex flex-col">
        {/* Header */}
        <header className="p-4 md:p-6 flex justify-between items-center w-full mx-auto fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
          <div className="text-xl font-serif font-bold text-[#2A3B2C] tracking-wide ml-2 md:ml-6">
            <Link to="/" onClick={closeMobileMenu}>SAKETHAM VILLA</Link>
          </div>
          
          <nav className="hidden lg:flex gap-8 items-center font-medium text-sm text-gray-700">
            <Link to="/" className="hover:text-[#2A3B2C] transition-colors">Home</Link>
            <Link to="/stay" className="hover:text-[#2A3B2C] transition-colors">Stay</Link>
            <Link to="/amenities" className="hover:text-[#2A3B2C] transition-colors">Amenities</Link>
            <Link to="/photos" className="hover:text-[#2A3B2C] transition-colors">Photos</Link>
            <Link to="/experiences" className="hover:text-[#2A3B2C] transition-colors">Experiences</Link>
            <Link to="/nearby" className="hover:text-[#2A3B2C] transition-colors">Nearby</Link>
            <Link to="/reviews" className="hover:text-[#2A3B2C] transition-colors">Reviews</Link>
            <Link to="/contact" className="hover:text-[#2A3B2C] transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-4 mr-2 md:mr-6">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#2A3B2C] text-white px-5 py-2 md:px-6 md:py-2.5 rounded-md text-sm font-medium hover:bg-[#1f2b20] transition-colors shadow-sm hidden sm:block"
            >
              Check Availability
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2 text-gray-600 hover:text-[#2A3B2C]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </header>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-white pt-[80px] flex flex-col px-6 pb-6 lg:hidden overflow-y-auto">
            <nav className="flex flex-col gap-6 text-xl font-serif text-[#2A3B2C] mb-10 mt-4">
              <Link to="/" onClick={closeMobileMenu}>Home</Link>
              <Link to="/stay" onClick={closeMobileMenu}>Stay</Link>
              <Link to="/amenities" onClick={closeMobileMenu}>Amenities</Link>
              <Link to="/photos" onClick={closeMobileMenu}>Photos</Link>
              <Link to="/experiences" onClick={closeMobileMenu}>Experiences</Link>
              <Link to="/nearby" onClick={closeMobileMenu}>Nearby</Link>
              <Link to="/reviews" onClick={closeMobileMenu}>Reviews</Link>
              <Link to="/contact" onClick={closeMobileMenu}>Contact</Link>
            </nav>
            <button 
              onClick={() => { setIsModalOpen(true); closeMobileMenu(); }}
              className="bg-[#2A3B2C] text-white px-6 py-4 rounded-md font-medium text-center w-full mt-auto mb-8"
            >
              Check Availability
            </button>
          </div>
        )}

        <main className="flex-grow pt-[72px] md:pt-[84px]">
          <Routes>
            <Route path="/" element={<Home onOpenModal={() => setIsModalOpen(true)} />} />
            <Route path="/photos" element={
              <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <span className="text-sm font-semibold tracking-widest text-[#2A3B2C]/70 uppercase mb-4 block">Gallery</span>
                  <h1 className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">Photo Gallery</h1>
                  <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">Explore the beauty of Saketham Villa.</p>
                </div>
                <Gallery photos={VILLA_PHOTOS} />
              </div>
            } />
            <Route path="/stay" element={<Stay />} />
            <Route path="/amenities" element={<Amenities />} />
            <Route path="/experiences" element={<Experiences />} />
            <Route path="/nearby" element={<Nearby />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="bg-[#1A251B] text-white py-16 px-6 border-t border-[#2A3B2C]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
            <div className="md:col-span-1 lg:col-span-2">
              <div className="text-2xl font-serif font-bold mb-6 tracking-wide">SAKETHAM VILLA</div>
              <p className="text-gray-400 max-w-sm mb-8 leading-relaxed text-sm">
                A charming traditional Kerala home located in Pulinjal, Wayanad. Complete privacy and a calm environment away from city life.
              </p>
              <div className="flex gap-4 flex-wrap">
                 <a href="https://www.instagram.com/saketham_resorts/" target="_blank" rel="noopener noreferrer" className="h-10 rounded-full border border-gray-600 flex items-center justify-center px-4 gap-2 hover:bg-white hover:text-[#1A251B] transition-colors">
                   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                   <span className="text-sm font-medium tracking-wide">@saketham_resorts</span>
                 </a>
                 <a href="#" className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-white hover:text-[#1A251B] transition-colors">
                   <span className="sr-only">Facebook</span>
                   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                 </a>
                 <a href={`https://wa.me/${CONTACT_DETAILS.WHATSAPP_NUMBER.replace(/\+/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-white hover:text-[#1A251B] transition-colors">
                   <span className="sr-only">WhatsApp</span>
                   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.898-4.45 9.898-9.896 0-5.446-4.45-9.896-9.898-9.896-5.448 0-9.898 4.45-9.898 9.896 0 1.968.618 3.791 1.748 5.236l-1.09 3.984 4.098-1.077zm8.397-5.597c-.443-.223-2.624-1.296-3.031-1.445-.407-.148-.704-.223-.999.223-.296.446-1.147 1.445-1.405 1.742-.259.297-.518.334-.962.111-2.128-1.066-3.811-2.73-4.787-4.693-.217-.435.215-.411.644-1.267.148-.297.074-.556-.037-.78-.111-.223-.999-2.411-1.371-3.299-.362-.871-.729-.753-.999-.766-.26-.012-.556-.013-.853-.013-.296 0-.777.111-1.185.556-.407.445-1.554 1.521-1.554 3.708 0 2.187 1.591 4.3 1.813 4.597.222.297 3.136 4.787 7.593 6.708 2.76 1.196 3.795 1.14 4.542 1.055 1.002-.114 2.624-1.071 2.993-2.107.37-1.036.37-1.923.259-2.107-.111-.184-.407-.297-.852-.52z"/></svg>
                 </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-serif mb-6 text-white">Quick Links</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link to="/stay" className="hover:text-white transition-colors">The Stay</Link></li>
                <li><Link to="/amenities" className="hover:text-white transition-colors">Amenities</Link></li>
                <li><Link to="/experiences" className="hover:text-white transition-colors">Experiences</Link></li>
                <li><Link to="/nearby" className="hover:text-white transition-colors">Nearby Places</Link></li>
                <li><Link to="/reviews" className="hover:text-white transition-colors">Guest Reviews</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-serif mb-6 text-white">Contact</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <a href="https://maps.app.goo.gl/RChP2P2D3dGgZm1eA" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{CONTACT_DETAILS.ADDRESS}</a>
                </li>
                <li className="flex gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <a href={`tel:${CONTACT_DETAILS.PHONE.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">{CONTACT_DETAILS.PHONE}</a>
                </li>
                <li className="flex gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <a href={`mailto:${CONTACT_DETAILS.EMAIL}`} className="hover:text-white transition-colors">{CONTACT_DETAILS.EMAIL}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Saketham Villa. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </footer>

        <CheckAvailability 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      </div>
    </Router>
  );
}

export default App;
