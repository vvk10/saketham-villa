import { AMENITIES } from '../data/content';
import { useSEO } from '../hooks/useSEO';

export const Amenities = () => {
  useSEO({
    title: 'Amenities | Saketham Villa Wayanad',
    description: 'Discover the facilities and amenities available at Saketham Villa, including a fully equipped kitchen, private badminton court, and secure parking.'
  });

  return (
    <div className="w-full bg-[#FDFBF7] min-h-screen">
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="text-center mb-20 animate-[fade-up_0.8s_ease-out]">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Facilities</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A1A1A]">Villa Amenities</h1>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Everything you need for a comfortable and memorable stay at Saketham Villa. We've equipped the home to ensure you can relax completely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {AMENITIES.map((section, idx) => (
            <div 
              key={idx} 
              className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 h-full hover:shadow-xl transition-all duration-300 animate-[fade-up_1s_ease-out]"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <h3 className="text-2xl font-serif text-[#1A1A1A] mb-8 relative inline-block">
                {section.category}
                <span className="absolute -bottom-2 left-0 w-1/3 h-0.5 bg-[#2A3B2C]/30"></span>
              </h3>
              <ul className="space-y-5">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-gray-600 font-light">
                    <svg className="w-5 h-5 text-[#2A3B2C]/60 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
