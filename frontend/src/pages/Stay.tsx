import { VILLA_PHOTOS, getHeroPhoto } from '../data/photos';
import { useSEO } from '../hooks/useSEO';

export const Stay = () => {
  useSEO({
    title: 'The Stay | Saketham Villa Wayanad',
    description: 'Explore the rooms, living spaces, and facilities of Saketham Villa. An entire private home surrounded by nature in Wayanad.'
  });

  const heroPhoto = getHeroPhoto();
  const bedroomPhoto = VILLA_PHOTOS.find(p => p.id === 'bed-1');
  const livingPhoto = VILLA_PHOTOS.find(p => p.id === 'living-1');
  const kitchenPhoto = VILLA_PHOTOS.find(p => p.id === 'kitchen');
  const outdoorPhoto = VILLA_PHOTOS.find(p => p.id === 'surround-14');
  const badmintonPhoto = VILLA_PHOTOS.find(p => p.id === 'outdoor-badminton');

  return (
    <div className="w-full bg-[#FDFBF7]">
      {/* Page Hero */}
      <section className="relative w-full h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#1a251b]">
          <img 
            src={heroPhoto.src} 
            alt="Saketham Villa" 
            className="w-full h-full object-cover opacity-50 mix-blend-overlay" 
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16 animate-[fade-up_1s_ease-out]">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase mb-4 text-white/90 font-medium block">Accommodation</span>
          <h1 className="text-4xl md:text-6xl font-serif text-white drop-shadow-md">The Villa Experience</h1>
        </div>
      </section>

      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24 max-w-3xl mx-auto fade-up visible">
          <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed">
            Saketham Villa offers complete privacy for your family and group. Experience the comfort of a traditional Kerala home built with modern amenities, designed to blend seamlessly with its natural surroundings.
          </p>
        </div>

        <div className="space-y-32">
          {/* Bedrooms */}
          <section className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 lg:pr-8">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Rest & Relax</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#1A1A1A] mb-6">Restful Bedrooms</h2>
              <p className="text-gray-600 mb-8 font-light text-lg leading-relaxed">
                Our bedrooms are designed to provide a peaceful night's sleep. With comfortable bedding, natural light, and serene views of the surrounding greenery, you'll wake up refreshed and ready to explore Wayanad.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Clean, comfortable beds with premium linens</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Ample wardrobe storage space</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Nature views right from your windows</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-[#2A3B2C]/5 rounded-2xl transform translate-x-4 translate-y-4"></div>
              {bedroomPhoto && (
                <img src={bedroomPhoto.src} alt={bedroomPhoto.alt} className="relative z-10 w-full aspect-[4/3] object-cover rounded-2xl shadow-xl" />
              )}
            </div>
          </section>

          {/* Living Area */}
          <section className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
            <div className="flex-1 lg:pl-8">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Gather & Share</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#1A1A1A] mb-6">Spacious Living Area</h2>
              <p className="text-gray-600 mb-8 font-light text-lg leading-relaxed">
                The heart of the villa is our spacious living hall. It's the perfect place to gather, share stories, or simply relax with a book. The traditional architecture ensures a cool and comfortable atmosphere throughout the day.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Traditional Kerala-style comfortable seating</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Ample natural ventilation and cooling</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Direct access to the outdoor spaces</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-[#2A3B2C]/5 rounded-2xl transform -translate-x-4 translate-y-4"></div>
              {livingPhoto && (
                <img src={livingPhoto.src} alt={livingPhoto.alt} className="relative z-10 w-full aspect-[4/3] object-cover rounded-2xl shadow-xl" />
              )}
            </div>
          </section>

          {/* Kitchen & Dining */}
          <section className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 lg:pr-8">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Cook & Dine</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#1A1A1A] mb-6">Kitchen & Dining</h2>
              <p className="text-gray-600 mb-8 font-light text-lg leading-relaxed">
                Enjoy the freedom of a fully equipped kitchen. Whether you want to brew a morning cup of locally sourced coffee or prepare a full family meal, our kitchen has everything you need.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Dedicated traditional dining hall</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Stove, refrigerator, and essential utensils provided</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-[#2A3B2C]/5 rounded-2xl transform translate-x-4 translate-y-4"></div>
              {kitchenPhoto && (
                <img src={kitchenPhoto.src} alt={kitchenPhoto.alt} className="relative z-10 w-full aspect-[4/3] object-cover rounded-2xl shadow-xl" />
              )}
            </div>
          </section>

          {/* Outdoors */}
          <section className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
            <div className="flex-1 lg:pl-8">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Nature & Privacy</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#1A1A1A] mb-6">Outdoors & Surroundings</h2>
              <p className="text-gray-600 mb-8 font-light text-lg leading-relaxed">
                Saketham Villa stands on its own private grounds surrounded by coffee plantations and trees. You have the entire property to yourself, ensuring complete privacy away from the noise of the city.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Private gated property</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Secure on-site parking</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Lush green surroundings for morning walks</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-[#2A3B2C]/5 rounded-2xl transform -translate-x-4 translate-y-4"></div>
              {outdoorPhoto && (
                <img src={outdoorPhoto.src} alt={outdoorPhoto.alt} className="relative z-10 w-full aspect-[4/3] object-cover rounded-2xl shadow-xl" />
              )}
            </div>
          </section>

          {/* Badminton */}
          <section className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 pb-16">
            <div className="flex-1 lg:pr-8">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#2A3B2C]/70 uppercase mb-4 block">Play & Unwind</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#1A1A1A] mb-6">Recreation & Activities</h2>
              <p className="text-gray-600 mb-8 font-light text-lg leading-relaxed">
                Stay active and have fun during your vacation. Guests can enjoy a friendly game of badminton right on the property, making it the perfect bonding activity for families and groups.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>On-site private badminton court</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Great for families and group bonding</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 bg-[#2A3B2C] rounded-full mt-2 shrink-0"></div>
                  <span>Enjoyable activity during your stay</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-[#2A3B2C]/5 rounded-2xl transform translate-x-4 translate-y-4"></div>
              {badmintonPhoto && (
                <img src={badmintonPhoto.src} alt={badmintonPhoto.alt} className="relative z-10 w-full aspect-[4/3] object-cover rounded-2xl shadow-xl" />
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
