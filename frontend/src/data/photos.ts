import heroNight from '../assets/images/hero/c2771624-a920-4b7a-b300-7689eee0c57f.png';
import exteriorFront from '../assets/images/exterior/front exterior.jpeg';
import exteriorNight from '../assets/images/exterior/WhatsApp Image 2026-08-25 at 21.51.49.jpeg';
import bed1 from '../assets/images/rooms/Bedroom-1.jpg';
import bed2 from '../assets/images/rooms/bedroom-2.jpeg';
import bed3 from '../assets/images/rooms/bedroom.jpeg';
import hall from '../assets/images/living-room/Hall.jpeg';
import livingRoom from '../assets/images/living-room/file_0000000077608211996c862ca8121c57.png';
import kitchen from '../assets/images/kitchen/kitchen.jpg';
import dining from '../assets/images/dining/Dining-hall.jpg';
import outdoor from '../assets/images/outdoor/batminton.jpg';
import entrance from '../assets/images/entrance/WhatsApp Image 2026-08-25 at 21.51.48.jpeg';
import surroundings14 from '../assets/images/surroundings/villa-14.jpg';
import surroundings16 from '../assets/images/surroundings/villa-16.jpg';

export interface Photo {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export const VILLA_PHOTOS: Photo[] = [
  // 1. Hero
  { id: 'hero-1', src: heroNight, alt: 'Saketham Villa Night Exterior', category: 'Hero / Cover' },

  // 2. Exterior
  { id: 'ext-front', src: exteriorFront, alt: 'Villa Front Exterior', category: 'Exterior' },
  { id: 'ext-night', src: exteriorNight, alt: 'Villa Night View', category: 'Exterior' },

  // 3. Living areas
  { id: 'living-1', src: livingRoom, alt: 'Premium Living Room', category: 'Living Room' },
  { id: 'living-2', src: hall, alt: 'Hall', category: 'Living Room' },

  // 4. Bedrooms
  { id: 'bed-1', src: bed1, alt: 'Master Bedroom', category: 'Rooms / Bedrooms' },
  { id: 'bed-2', src: bed2, alt: 'Bedroom 2', category: 'Rooms / Bedrooms' },
  { id: 'bed-3', src: bed3, alt: 'Bedroom 3', category: 'Rooms / Bedrooms' },

  // 5. Kitchen/dining
  { id: 'kitchen', src: kitchen, alt: 'Kitchen', category: 'Kitchen' },
  { id: 'dining', src: dining, alt: 'Dining Hall', category: 'Dining' },

  // 7. Outdoor/garden
  { id: 'outdoor-badminton', src: outdoor, alt: 'Badminton Court', category: 'Outdoor / Garden' },

  // 8. Entrance
  { id: 'entrance-1', src: entrance, alt: 'Villa Entrance Hallway', category: 'Entrance' },

  // 9. Surroundings
  { id: 'surround-14', src: surroundings14, alt: 'Property View 14', category: 'Surroundings' },
  { id: 'surround-16', src: surroundings16, alt: 'Property View 16', category: 'Surroundings' },
];

export const getPhotosByCategory = (category: string) => {
  if (category === 'All') return VILLA_PHOTOS;
  return VILLA_PHOTOS.filter(photo => photo.category === category);
};

export const getHeroPhoto = () => VILLA_PHOTOS.find(p => p.id === 'hero-1') || VILLA_PHOTOS[0];

export const PHOTO_CATEGORIES = Array.from(new Set(VILLA_PHOTOS.map(p => p.category)));
