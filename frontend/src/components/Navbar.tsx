import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT_DETAILS } from '../config/constants';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${CONTACT_DETAILS.WHATSAPP_NUMBER.replace(/\+/g, '')}?text=Hello Saketham Villa, I would like to enquire about staying at your property.`, '_blank');
  };

  const isTransparent = isHome && !scrolled;
  
  return (
    <header className={`p-4 md:px-8 md:py-6 flex justify-between items-center w-full mx-auto fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isTransparent 
        ? 'bg-transparent text-white border-transparent' 
        : 'bg-[#1A251B]/95 backdrop-blur-md shadow-md border-b border-white/10 text-white'
    }`}>
      <div className="text-xl font-serif font-bold tracking-wide">
        <Link to="/" onClick={closeMobileMenu}>SAKETHAM VILLA</Link>
      </div>
      
      <nav className={`hidden lg:flex gap-8 items-center font-medium text-sm ${isTransparent ? 'text-white/90' : 'text-gray-200'}`}>
        <Link to="/" className="hover:text-white transition-colors uppercase tracking-wider text-xs">Home</Link>
        <Link to="/stay" className="hover:text-white transition-colors uppercase tracking-wider text-xs">Stay</Link>
        <Link to="/experiences" className="hover:text-white transition-colors uppercase tracking-wider text-xs">Experiences</Link>
        <Link to="/nearby" className="hover:text-white transition-colors uppercase tracking-wider text-xs">Nearby</Link>
        <Link to="/photos" className="hover:text-white transition-colors uppercase tracking-wider text-xs">Gallery</Link>
        <Link to="/about" className="hover:text-white transition-colors uppercase tracking-wider text-xs">About Us</Link>
        <Link to="/contact" className="hover:text-white transition-colors uppercase tracking-wider text-xs">Contact</Link>
      </nav>

      <div className="flex items-center gap-4">
        <button 
          onClick={handleWhatsApp}
          className={`px-5 py-2 md:px-6 md:py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shadow-sm hidden sm:block border ${
            isTransparent
              ? 'bg-transparent border-white/50 text-white hover:bg-white hover:text-[#1A251B]'
              : 'bg-[#E5D3B3] border-[#E5D3B3] text-[#1A251B] hover:bg-white hover:border-transparent'
          }`}
        >
          Book on WhatsApp
        </button>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 hover:opacity-70 transition-opacity"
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

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#1A251B] border-t border-white/10 shadow-xl flex flex-col p-6 gap-6 lg:hidden">
          <Link to="/" onClick={closeMobileMenu} className="text-white uppercase tracking-wider text-sm">Home</Link>
          <Link to="/stay" onClick={closeMobileMenu} className="text-white uppercase tracking-wider text-sm">Stay</Link>
          <Link to="/experiences" onClick={closeMobileMenu} className="text-white uppercase tracking-wider text-sm">Experiences</Link>
          <Link to="/nearby" onClick={closeMobileMenu} className="text-white uppercase tracking-wider text-sm">Nearby</Link>
          <Link to="/photos" onClick={closeMobileMenu} className="text-white uppercase tracking-wider text-sm">Gallery</Link>
          <Link to="/about" onClick={closeMobileMenu} className="text-white uppercase tracking-wider text-sm">About Us</Link>
          <Link to="/contact" onClick={closeMobileMenu} className="text-white uppercase tracking-wider text-sm">Contact</Link>
          <button 
            onClick={() => { handleWhatsApp(); closeMobileMenu(); }}
            className="bg-[#E5D3B3] text-[#1A251B] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider w-full mt-2"
          >
            Book on WhatsApp
          </button>
        </div>
      )}
    </header>
  );
};
