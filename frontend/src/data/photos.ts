import bedroom1 from '../../../images/Bedroom-1.jpg';
import bedroom2 from '../../../images/Bedroom-2.jpg';
import bedroom3 from '../../../images/bedroom-3.jpg';
import diningHall from '../../../images/Dining-hall.jpg';
import hall1 from '../../../images/Hall-1.jpg';
import hall2 from '../../../images/hall-2.jpg';
import badminton from '../../../images/batminton.jpg';
import kitchen from '../../../images/kitchen.jpg';
import villa1 from '../../../images/villa-1.jpg';
import villa2 from '../../../images/villa-2.jpg';
import villa7 from '../../../images/villa-7.jpg';
import villa8 from '../../../images/villa-8.jpg';
import villa10 from '../../../images/villa-10.jpg';
import villa11 from '../../../images/villa-11.jpg';
import villa12 from '../../../images/villa-12.jpg';
import villa14 from '../../../images/villa-14.jpg';
import villa16 from '../../../images/villa-16.jpg';

export interface Photo {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export const VILLA_PHOTOS: Photo[] = [
  { id: 'hero-1', src: villa1, alt: 'Saketham Villa Exterior View 1', category: 'Hero / Exterior' },
  { id: 'ext-2', src: villa2, alt: 'Saketham Villa Exterior View 2', category: 'Hero / Exterior' },
  { id: 'ext-7', src: villa7, alt: 'Saketham Villa View 7', category: 'Villa / Exterior' },
  { id: 'ext-8', src: villa8, alt: 'Saketham Villa View 8', category: 'Villa / Exterior' },
  { id: 'ext-10', src: villa10, alt: 'Saketham Villa View 10', category: 'Villa / Exterior' },
  { id: 'ext-11', src: villa11, alt: 'Saketham Villa View 11', category: 'Villa / Exterior' },
  { id: 'ext-12', src: villa12, alt: 'Saketham Villa View 12', category: 'Villa / Exterior' },
  { id: 'ext-14', src: villa14, alt: 'Saketham Villa View 14', category: 'Outdoor / Nature' },
  { id: 'ext-16', src: villa16, alt: 'Saketham Villa View 16', category: 'Outdoor / Nature' },
  
  { id: 'bed-1', src: bedroom1, alt: 'Bedroom 1', category: 'Bedrooms' },
  { id: 'bed-2', src: bedroom2, alt: 'Bedroom 2', category: 'Bedrooms' },
  { id: 'bed-3', src: bedroom3, alt: 'Bedroom 3', category: 'Bedrooms' },
  
  { id: 'hall-1', src: hall1, alt: 'Living Hall 1', category: 'Hall / Living' },
  { id: 'hall-2', src: hall2, alt: 'Living Hall 2', category: 'Hall / Living' },
  
  { id: 'dining', src: diningHall, alt: 'Dining Hall', category: 'Dining' },
  { id: 'kitchen', src: kitchen, alt: 'Kitchen', category: 'Kitchen' },
  
  { id: 'badminton', src: badminton, alt: 'Indoor Badminton Court', category: 'Badminton' }
];

export const getPhotosByCategory = (category: string) => {
  if (category === 'All') return VILLA_PHOTOS;
  return VILLA_PHOTOS.filter(photo => photo.category === category);
};

export const getHeroPhoto = () => VILLA_PHOTOS.find(p => p.id === 'ext-12') || VILLA_PHOTOS[0];

export const PHOTO_CATEGORIES = Array.from(new Set(VILLA_PHOTOS.map(p => p.category)));
