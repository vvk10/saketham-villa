import { Link } from 'react-router-dom';
import { VILLA_PHOTOS } from '../data/photos';
import { useIntersection } from '../hooks/useIntersection';

export const Introduction = () => {
  const { ref, isIntersecting } = useIntersection();
  
  const mainImg = VILLA_PHOTOS.find(p => p.id === 'hero-1') || VILLA_PHOTOS[0];
  const sideImg1 = VILLA_PHOTOS.find(p => p.id === 'ext-8') || VILLA_PHOTOS[1];
  const sideImg2 = VILLA_PHOTOS.find(p => p.id === 'ext-14') || VILLA_PHOTOS[2];

  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#FDFBF7]" ref={ref}>
      <div className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 fade-up ${isIntersecting ? 'visible' : ''}`}>
        <div className="flex-1 lg:pr-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Welcome to Saketham Villa</span>
          <h2 className="text-4xl lg:text-5xl font-serif text-[#1A1A1A] leading-tight mb-8">
            Your peaceful retreat <br className="hidden md:block"/> in Wayanad
          </h2>
          <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed mb-10">
            <p>
              Saketham Villa is a private traditional Kerala home surrounded by nature. Nestled within coffee plantations and lush greenery, the place offers complete privacy and a calm environment away from city life.
            </p>
            <p>
              Whether you're looking for a peaceful family retreat or a quiet escape into nature, our doors are open to offer you a memorable stay.
            </p>
          </div>
          <Link to="/stay" className="inline-block bg-transparent border border-[#2A3B2C] text-[#2A3B2C] hover:bg-[#2A3B2C] hover:text-white transition-all duration-300 px-8 py-3.5 rounded-full font-medium tracking-wide">
            Explore the Stay
          </Link>
        </div>
        
        {/* Photo Collage */}
        <div className="flex-1 w-full relative">
          <div className="grid grid-cols-2 gap-4 h-[500px] md:h-[600px]">
            <div className="col-span-1 h-full rounded-2xl overflow-hidden shadow-xl mt-12">
              <img 
                src={mainImg.src} 
                alt={mainImg.alt} 
                className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <div className="col-span-1 h-full grid grid-rows-2 gap-4">
              <div className="row-span-1 rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src={sideImg1.src} 
                  alt={sideImg1.alt} 
                  className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-105"
                />
              </div>
              <div className="row-span-1 rounded-2xl overflow-hidden shadow-lg mb-12">
                <img 
                  src={sideImg2.src} 
                  alt={sideImg2.alt} 
                  className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </div>
          </div>
          
          <div className="absolute -bottom-6 -left-6 md:bottom-8 md:-left-8 bg-white p-6 rounded-2xl shadow-xl max-w-[200px] z-10 border border-gray-50">
            <p className="font-serif text-[#2A3B2C] text-3xl font-bold mb-1">100%</p>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Private</p>
          </div>
        </div>
      </div>
    </section>
  );
};
