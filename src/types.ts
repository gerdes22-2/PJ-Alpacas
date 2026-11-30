export type AnimalType = 'alpaca' | 'llama';

export type AvailabilityStatus = 'available' | 'pending' | 'adopted';

export interface Animal {
  id: string;
  name: string;
  type: AnimalType;
  breed: string; // e.g. Huacaya Alpaca, Suri Alpaca, Classic Llama, Woolly Llama
  birthDate: string; // e.g. "May 2023"
  age: string; // e.g. "2 yrs"
  gender: 'Male' | 'Female';
  color: string;
  colorCategory: 'White' | 'Fawn/Beige' | 'Brown' | 'Black' | 'Grey' | 'Pinto';
  status: AvailabilityStatus;
  price: number;
  fleeceGrade?: string; // e.g. "Superfine Huacaya (18.5 Micron)"
  fleeceMicron?: number;
  temperament: string[];
  bio: string;
  imageUrl: string;
  galleryImages: string[];
  microchipId: string;
  parentage?: {
    sire: string;
    dam: string;
  };
  healthStatus: string;
  guardRating?: number; // 1-5 for llamas
  trekkingRating?: number; // 1-5 for llamas
  suitableFor: string[]; // e.g. "Fiber Production", "Therapy", "Guarding", "Halter Trained", "Pets"
}

export interface AdoptionApplication {
  id: string;
  applicantName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  propertyAcreage: string;
  fencingType: string;
  fencingHeight: string;
  hasShelter: boolean;
  shelterType: string;
  existingAnimals: string;
  veterinarianName: string;
  veterinarianPhone: string;
  selectedAnimalId?: string;
  preferredAnimalType: AnimalType | 'either';
  experienceLevel: 'Beginner' | 'Intermediate' | 'Experienced';
  intendedUse: string[];
  signatureDataUrl?: string;
  signatureTyped?: string;
  submittedAt: string;
  status: 'Received' | 'Under Review' | 'Approved' | 'Contract Pending';
}

export interface TourBooking {
  id: string;
  tourName: string;
  date: string;
  timeSlot: string;
  adultsCount: number;
  childrenCount: number;
  totalPrice: number;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  specialNotes?: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorLocation: string;
  rating: number; // 1-5
  date: string;
  adoptedAnimalName?: string;
  comment: string;
  verifiedAdopter: boolean;
  avatarUrl: string;
  animalPhotoUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Cria News' | 'Shearing & Fleece' | 'Farm Life' | 'Education';
  date: string;
  author: string;
  imageUrl: string;
  readTime: string;
}

export interface ShopItem {
  id: string;
  name: string;
  category: 'Apparel' | 'Yarn & Fiber' | 'Souvenirs' | 'Care & Gifts';
  price: number;
  description: string;
  imageUrl: string;
  inStock: boolean;
  rating: number;
  badge?: string;
}

export interface CartItem {
  product: ShopItem;
  quantity: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Adoption' | 'Care & Housing' | 'Visiting & Tours' | 'Fleece & Fiber';
}
