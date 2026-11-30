import { Review } from '../types';

export const REVIEWS: Review[] = [
  {
    id: 'rev-01',
    authorName: 'Sarah & Marcus Miller',
    authorLocation: 'Bend, OR',
    rating: 5,
    date: 'July 14, 2026',
    adoptedAnimalName: 'Chester & Pip',
    comment: 'Adopting Chester and Pip from PJ Alpacas Farm was the best decision our family made this year! Paul and Jane walked us through every step of setting up our fencing and shelter. The animals came in perfect health, super friendly, and fully halter-trained. You can tell Paul and Jane truly love every single animal on their farm.',
    verifiedAdopter: true,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    animalPhotoUrl: 'https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-02',
    authorName: 'Dr. Robert Vance, DVM',
    authorLocation: 'Eugene, OR',
    rating: 5,
    date: 'June 28, 2026',
    comment: 'As a large animal veterinarian in Oregon for 22 years, I routinely visit PJ Alpacas Farm for health certificates. Their sanitation, bio-security, rotational grazing, and gentle handling practices are gold-standard. Highly recommend adopting from them!',
    verifiedAdopter: true,
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=120&q=80'
  },
  {
    id: 'rev-03',
    authorName: 'Elena Rostova',
    authorLocation: 'Vancouver, WA',
    rating: 5,
    date: 'May 02, 2026',
    adoptedAnimalName: 'Atlas the Guardian',
    comment: 'We needed a guardian llama for our free-range heritage sheep flock after coyote sightings. Atlas from PJ Farm stepped up on Day 1! He is vigilant, gentle with our lambs, and Paul gave us an incredible 2-hour onboarding session when delivering him.',
    verifiedAdopter: true,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
    animalPhotoUrl: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-04',
    authorName: 'The Henderson Family',
    authorLocation: 'Hood River, OR',
    rating: 5,
    date: 'April 19, 2026',
    comment: 'We booked the Private Pasture Tour for our kids’ birthday. Getting to cuddle baby alpacas and hand-feed raw carrots was magical! The farm is pristine and Paul & Jane answered 100 questions patiently. We are now preparing our farm for adoption next spring!',
    verifiedAdopter: false,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80'
  },
  {
    id: 'rev-05',
    authorName: 'Claire Thornton (Highland Fiber Guild)',
    authorLocation: 'Portland, OR',
    rating: 5,
    date: 'March 11, 2026',
    comment: 'The Suri alpaca fleece I bought from PJ Farm is the softest fiber I have spun in 15 years of hand-spinning. 18 microns with zero vegetable matter. A fiber artist’s dream!',
    verifiedAdopter: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
  }
];
