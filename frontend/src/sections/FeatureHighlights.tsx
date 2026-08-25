import { Trees, Home, Dumbbell, UtensilsCrossed, Car, Moon } from 'lucide-react';

const features = [
  { icon: <Trees className="w-5 h-5" />, title: 'Surrounded by Nature', desc: 'Amidst lush greenery and fresh air' },
  { icon: <Home className="w-5 h-5" />, title: 'Entire Private Home', desc: 'Complete privacy for you and your family' },
  { icon: <Dumbbell className="w-5 h-5" />, title: 'Private Badminton Court', desc: 'Enjoy indoor badminton with your group' },
  { icon: <UtensilsCrossed className="w-5 h-5" />, title: 'Fully Equipped Kitchen', desc: 'Cook your favourite meals with ease' },
  { icon: <Car className="w-5 h-5" />, title: 'Private Parking', desc: 'Secure space for your vehicles' },
  { icon: <Moon className="w-5 h-5" />, title: 'Peaceful Evenings', desc: 'Perfect to unwind under the stars' }
];

export const FeatureHighlights = () => {
  return (
    <section className="w-full bg-[#1A251B] text-[#FDFBF7] py-12 border-b border-[#2A3B2C]/30 relative z-20 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4 divide-x-0 lg:divide-x divide-white/10">
          {features.map((f, i) => (
            <div key={i} className={`flex flex-col items-center text-center px-2 group ${i !== 0 ? 'lg:pl-4' : ''}`}>
              <div className="mb-4 p-3 rounded-full bg-white/5 text-[#E5D3B3] transition-transform duration-500 group-hover:-translate-y-1 group-hover:bg-white/10">
                {f.icon}
              </div>
              <h3 className="font-serif text-sm md:text-base font-medium mb-2 tracking-wide text-white/90">{f.title}</h3>
              <p className="text-white/50 text-xs md:text-sm leading-relaxed max-w-[160px] mx-auto font-light">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
