import { REVIEWS } from '../data/content';
import { useSEO } from '../hooks/useSEO';

export const Reviews = () => {
  useSEO({
    title: 'Guest Reviews | Saketham Villa Wayanad',
    description: 'Read reviews from our past guests. Discover why families and groups love their stay at Saketham Villa.'
  });

  const airbnbListingUrl = "https://www.airbnb.com/"; // Replace with actual listing URL when ready

  return (
    <div className="w-full bg-[#FDFBF7] min-h-screen pb-24">
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="text-center mb-20 animate-[fade-up_0.8s_ease-out]">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Testimonials</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A1A1A]">Guest Reviews</h1>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Read what our past guests have to say about their stay at Saketham Villa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {REVIEWS.map((review, idx) => (
            <div 
              key={idx} 
              className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full relative hover:shadow-xl transition-all duration-300 animate-[fade-up_1s_ease-out]"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="flex text-[#D4AF37] mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-700 font-light italic leading-relaxed mb-8 flex-grow text-lg">
                "{review.text}"
              </p>
              
              <div className="border-t border-gray-100 pt-6 mt-auto">
                <h4 className="font-serif font-medium text-[#1A1A1A] text-lg">{review.name}</h4>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-sm text-gray-500 font-light">{review.date}</p>
                  <span className="text-[10px] font-bold tracking-widest px-2 py-1 bg-[#FF5A5F]/10 rounded text-[#FF5A5F] uppercase border border-[#FF5A5F]/20">{review.source}</span>
                </div>
              </div>
              
              <div className="absolute top-6 right-6 text-gray-100 opacity-40">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center animate-[fade-up_1s_ease-out]" style={{ animationDelay: '0.3s' }}>
          <a 
            href={airbnbListingUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-transparent border border-[#2A3B2C] text-[#2A3B2C] hover:bg-[#2A3B2C] hover:text-white px-8 py-4 rounded-full transition-all duration-300 tracking-wide font-medium text-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.001 2c-3.181 0-5.765 2.584-5.765 5.765 0 2.215 1.251 4.148 3.084 5.127l-5.074 8.784c-.456.789-.257 1.836.52 2.263.3.164.636.244.97.244.57 0 1.13-.29 1.45-.845l5.094-8.818c.28.066.57.101.871.101 3.181 0 5.765-2.584 5.765-5.765 0-3.181-2.584-5.765-5.765-5.765zm0 9.529c-2.079 0-3.765-1.686-3.765-3.765 0-2.079 1.686-3.765 3.765-3.765 2.079 0 3.765 1.686 3.765 3.765 0 2.079-1.686 3.765-3.765 3.765z" />
            </svg>
            View all reviews on Airbnb
          </a>
        </div>
      </div>
    </div>
  );
};
