import { EXPERIENCES } from '../data/content';
import { VILLA_PHOTOS } from '../data/photos';
import { useSEO } from '../hooks/useSEO';

export const Experiences = () => {
  useSEO({
    title: 'Experiences | Saketham Villa Wayanad',
    description: 'Immerse yourself in the tranquility of Wayanad and create lasting memories with family and friends at Saketham Villa.'
  });

  const heroImage = VILLA_PHOTOS.find(p => p.id === 'outdoor-badminton');

  return (
    <div className="w-full bg-[#FDFBF7] min-h-screen">
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="text-center mb-16 animate-[fade-up_0.8s_ease-out]">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Activities</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A1A1A]">Villa Experiences</h1>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Immerse yourself in the tranquility of Wayanad and create lasting memories with your loved ones.
          </p>
        </div>

        {heroImage && (
          <div className="w-full max-w-6xl mx-auto mb-24 px-4 sm:px-0 flex justify-center">
            <div className="relative animate-[fade-up_1s_ease-out] rounded-2xl overflow-hidden shadow-xl w-fit">
              <img 
                src={heroImage.src} 
                alt={heroImage.alt} 
                className="w-auto h-auto max-h-[80vh] md:max-h-[85vh] max-w-full block object-contain" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute bottom-6 left-6 md:left-8 right-6 text-white pointer-events-none">
                <p className="font-serif text-xl md:text-2xl drop-shadow-md">Private Indoor Badminton Court</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {EXPERIENCES.map((exp, idx) => (
            <div 
              key={idx} 
              className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col justify-center"
            >
              <h3 className="text-2xl font-serif text-[#1A1A1A] mb-4">{exp.title}</h3>
              <p className="text-gray-600 font-light leading-relaxed">{exp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
