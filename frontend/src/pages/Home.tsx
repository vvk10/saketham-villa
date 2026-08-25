import { getHeroPhoto, VILLA_PHOTOS } from '../data/photos';
import { FeatureHighlights } from '../sections/FeatureHighlights';
import { Introduction } from '../sections/Introduction';
import { Link } from 'react-router-dom';
import { ATTRACTIONS, REVIEWS } from '../data/content';
import { CONTACT_DETAILS } from '../config/constants';
import { useIntersection } from '../hooks/useIntersection';
import { useSEO } from '../hooks/useSEO';

interface HomeProps {
  onOpenModal: () => void;
}

export const Home = ({ onOpenModal }: HomeProps) => {
  useSEO({
    title: 'Saketham Villa | Private Kerala Home in Wayanad',
    description: 'A traditional home surrounded by lush greenery in Wayanad, where comfort, privacy and nature come together for a truly relaxing stay.'
  });

  const heroPhoto = getHeroPhoto();
  const interiorPhotos = VILLA_PHOTOS.filter(p => ['Rooms / Bedrooms', 'Living Room', 'Kitchen', 'Dining'].includes(p.category)).slice(0, 5);
  const footerPhoto = VILLA_PHOTOS.find(p => p.id === 'surround-14') || heroPhoto;

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${CONTACT_DETAILS.WHATSAPP_NUMBER.replace(/\+/g, '')}?text=Hello Saketham Villa, I would like to enquire about staying at your property.`, '_blank');
  };

  const { ref: interiorRef, isIntersecting: interiorVisible } = useIntersection();
  const { ref: nearbyRef, isIntersecting: nearbyVisible } = useIntersection();
  const { ref: reviewsRef, isIntersecting: reviewsVisible } = useIntersection();

  return (
    <div className="w-full bg-[#FDFBF7]">
      {/* 1. HERO */}
      <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#1a251b]">
          <img 
            src={heroPhoto.src} 
            alt={heroPhoto.alt} 
            className="w-full h-full object-cover object-[center_80%]" 
          />
          {/* Removed left-side gradient since text is centered; top gradient remains for navbar */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-12 text-white w-full max-w-5xl mx-auto mb-16 md:mb-24 animate-[fade-up_1s_ease-out]">
          
          {/* Eyebrow Text */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-white/40"></div>
            <span className="tracking-[0.2em] text-xs md:text-sm font-medium uppercase text-white/90">A Private Kerala Home</span>
            <div className="h-[1px] w-12 bg-white/40"></div>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-6 leading-[1.15] drop-shadow-lg text-white">
            Your peaceful retreat <br /> in Wayanad
          </h1>
          
          <p className="max-w-2xl text-white/95 mb-10 text-lg md:text-xl font-sans font-light drop-shadow-md leading-relaxed">
            A traditional home surrounded by lush greenery, where comfort, privacy and <br className="hidden md:block" /> nature come together for a truly relaxing stay.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
            <button 
              onClick={onOpenModal}
              className="bg-white text-[#1A251B] px-8 py-3.5 rounded-full font-medium hover:bg-[#E5D3B3] transition-all shadow-xl tracking-wide text-center"
            >
              Check Availability
            </button>
            <button 
              onClick={handleWhatsApp}
              className="bg-transparent border border-white/60 text-white px-8 py-3.5 rounded-full font-medium hover:bg-white/10 transition-all shadow-xl tracking-wide text-center backdrop-blur-sm"
            >
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>

      {/* 2. FEATURE HIGHLIGHTS */}
      <FeatureHighlights />
      
      {/* 3. WELCOME SECTION */}
      <Introduction />

      {/* 4. INTERIOR PHOTO SECTION */}
      <section className="py-24 bg-white" ref={interiorRef}>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-up ${interiorVisible ? 'visible' : ''}`}>
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Comfortable & Spacious</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">Inside Your Home in Wayanad</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {interiorPhotos.map((photo, i) => (
              <div key={photo.id} className={`group aspect-[4/3] rounded-2xl overflow-hidden relative shadow-sm ${i === 0 || i === 3 ? 'md:col-span-2 lg:col-span-2 aspect-[16/9] md:aspect-auto' : ''}`}>
                <img 
                  src={photo.src} 
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A251B]/80 via-[#1A251B]/20 to-transparent opacity-90 transition-opacity"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="font-serif text-2xl tracking-wide">{photo.alt}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/photos" className="inline-block bg-transparent border border-[#2A3B2C] text-[#2A3B2C] hover:bg-[#2A3B2C] hover:text-white transition-all duration-300 px-8 py-3.5 rounded-full font-medium tracking-wide">
              View More Photos
            </Link>
          </div>
        </div>
      </section>

      {/* 5. NEARBY SECTION */}
      <section className="py-24 bg-[#FDFBF7]" ref={nearbyRef}>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-up ${nearbyVisible ? 'visible' : ''}`}>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Explore Wayanad</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">Things to Do Nearby</h2>
            </div>
            <Link to="/nearby" className="text-[#2A3B2C] font-medium hover:text-[#1A251B] flex items-center gap-2 tracking-wide uppercase text-sm border-b border-[#2A3B2C] pb-1">
              View More Places
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ATTRACTIONS.map((attraction, idx) => (
              <a 
                href={attraction.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                key={idx} 
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#2A3B2C]/5 relative">
                  <img 
                    src={attraction.image} 
                    alt={attraction.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (img.src !== attraction.fallbackImage) {
                        img.src = attraction.fallbackImage;
                      }
                    }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif text-[#1A1A1A] mb-2">{attraction.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-[#2A3B2C]/70 font-semibold uppercase tracking-wider mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {attraction.distance} from Saketham Villa
                  </div>
                  <p className="text-gray-600 line-clamp-2 text-sm leading-relaxed">{attraction.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. REVIEWS */}
      <section className="py-24 bg-white" ref={reviewsRef}>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-up ${reviewsVisible ? 'visible' : ''}`}>
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">What Our Guests Say</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">Loved by Our Guests</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.slice(0, 3).map((review, idx) => (
              <div key={idx} className="bg-[#FDFBF7] p-8 md:p-10 rounded-2xl shadow-sm border border-[#2A3B2C]/10 flex flex-col relative group hover:-translate-y-1 transition-transform duration-300">
                <div className="flex text-[#D4AF37] mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-8 flex-grow font-light">"{review.text}"</p>
                <div className="pt-4 border-t border-gray-200 mt-auto">
                  <h4 className="font-serif font-medium text-[#1A1A1A] text-lg">{review.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{review.source}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="relative py-32 md:py-40 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#1A251B]">
           <img 
             src={footerPhoto.src} 
             alt="Saketham Villa Night" 
             className="w-full h-full object-cover opacity-40 mix-blend-overlay" 
           />
           <div className="absolute inset-0 bg-gradient-to-t from-[#1A251B] to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">Ready for a peaceful escape?</h2>
          <p className="text-xl text-white/80 mb-12 font-light max-w-xl mx-auto">Book your stay now and enjoy the beauty of Wayanad in your own private home.</p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button 
              onClick={onOpenModal}
              className="bg-[#E5D3B3] text-[#1A251B] px-8 py-4 rounded-full font-medium hover:bg-white transition-all shadow-xl hover:-translate-y-0.5 tracking-wide"
            >
              Check Availability
            </button>
            <button 
              onClick={handleWhatsApp}
              className="bg-transparent border border-white/60 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all backdrop-blur-sm tracking-wide"
            >
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
