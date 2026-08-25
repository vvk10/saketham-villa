import { ATTRACTIONS, MORE_ATTRACTIONS } from '../data/content';
import { useSEO } from '../hooks/useSEO';

export const Nearby = () => {
  useSEO({
    title: 'Nearby Attractions | Saketham Villa Wayanad',
    description: 'Explore the natural beauty of Wayanad. Saketham Villa is centrally located near Banasura Sagar Dam, Kuruvadweep, and other popular tourist spots.'
  });

  return (
    <div className="w-full bg-[#FDFBF7] min-h-screen">
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="text-center mb-20 animate-[fade-up_0.8s_ease-out]">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Explore Wayanad</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A1A1A]">Nearby Attractions</h1>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Saketham Villa is centrally located, making it a perfect base to explore the natural beauty and heritage of Wayanad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto mb-24">
          {ATTRACTIONS.map((attraction, idx) => (
            <a 
              href={attraction.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              key={idx} 
              className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-xl transition-all duration-300 animate-[fade-up_1s_ease-out] group block"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl mb-6 bg-[#2A3B2C]/5">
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
              <h3 className="text-2xl font-serif text-[#1A1A1A] mb-3">{attraction.name}</h3>
              <div className="text-xs tracking-widest uppercase text-[#2A3B2C]/60 font-semibold mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {attraction.distance} from Saketham Villa
              </div>
              <p className="text-gray-600 font-light leading-relaxed flex-grow text-lg">{attraction.desc}</p>
            </a>
          ))}
        </div>

        <div className="text-center mb-16 animate-[fade-up_1s_ease-out]">
          <h2 className="text-3xl md:text-4xl font-serif text-[#1A1A1A]">More Places to Explore</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto font-light">
            If you have a few extra days, consider visiting these other iconic Wayanad destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto mb-24">
          {MORE_ATTRACTIONS.map((attraction, idx) => (
            <a 
              href={attraction.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              key={idx} 
              className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-xl transition-all duration-300 group block"
            >
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl mb-6 bg-[#2A3B2C]/5">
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
              <h3 className="text-2xl font-serif text-[#1A1A1A] mb-3">{attraction.name}</h3>
              <div className="text-xs tracking-widest uppercase text-[#2A3B2C]/60 font-semibold mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {attraction.distance} from Saketham Villa
              </div>
              <p className="text-gray-600 font-light leading-relaxed flex-grow text-lg">{attraction.desc}</p>
            </a>
          ))}
        </div>
        
        <div className="bg-[#1A251B] text-white p-12 rounded-3xl text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#2A3B2C] to-transparent opacity-50"></div>
          <div className="relative z-10">
            <h4 className="text-2xl md:text-3xl font-serif mb-4">Planning your itinerary?</h4>
            <p className="text-white/80 font-light text-lg mb-8 max-w-2xl mx-auto">Contact us via WhatsApp and we can help you plan the perfect sightseeing route based on the days you are staying.</p>
            <a 
              href="https://wa.me/918547953595" 
              target="_blank" rel="noopener noreferrer"
              className="inline-block bg-white text-[#1A251B] font-medium px-8 py-3.5 rounded-full hover:bg-[#FDFBF7] transition-colors shadow-lg"
            >
              Ask for Recommendations
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
