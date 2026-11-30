import { Animal } from '../types';

export const ANIMALS: Animal[] = [
  {
    id: 'alp-01',
    name: 'Barnaby',
    type: 'alpaca',
    breed: 'Huacaya Alpaca',
    birthDate: 'May 2024',
    age: '1 yr 3 mos',
    gender: 'Male',
    color: 'Snow White',
    colorCategory: 'White',
    status: 'available',
    price: 1850,
    fleeceGrade: 'Grade 1 Royal Alpaca (17.8 Micron)',
    fleeceMicron: 17.8,
    temperament: ['Gentle & Affectionate', 'Halter Trained', 'Loves Carrots', 'Herd Leader'],
    bio: 'Barnaby is a stunning white Huacaya fleece prodigy with an exceptionally dense, ultra-crimp coat. He loves greeting visitors with quiet humming and gently taking sliced carrots from your hand. Raised with constant human touch, Barnaby is ideal for both fiber lovers and loving farm families.',
    imageUrl: 'https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002894120',
    parentage: {
      sire: 'PJ Imperial Snowlord (Grand Champion 2021)',
      dam: 'PJ Silver Velvet Princess'
    },
    healthStatus: 'Full Vet Check Passed • Fully Vaccinated (CD-T) • Microchipped • Dental Checked',
    suitableFor: ['Fiber Production', 'Breeding Candidate', 'Family Companion', 'Halter Trained']
  },
  {
    id: 'alp-02',
    name: 'Clover & Mocha (Bonded Pair)',
    type: 'alpaca',
    breed: 'Huacaya Alpaca Pair',
    birthDate: 'August 2023',
    age: '2 yrs',
    gender: 'Female',
    color: 'Fawn & Milk Chocolate',
    colorCategory: 'Fawn/Beige',
    status: 'available',
    price: 3200,
    fleeceGrade: 'Superfine Grade 2 (19.2 Micron)',
    fleeceMicron: 19.2,
    temperament: ['Inseparable Best Friends', 'Very Calming', 'Therapy Qualified', 'Child Friendly'],
    bio: 'Clover (light fawn) and Mocha (dark cocoa) have been best friends since birth. Alpacas thrive in pairs or herds, and these two sweet girls snuggle together every night in the barn. They are halter-trained, exceptionally calm around children, and produce luscious soft fiber each spring shearing.',
    imageUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002894155',
    parentage: {
      sire: 'PJ Copper Baron',
      dam: 'PJ Sweet Honey'
    },
    healthStatus: 'Full Vet Check Passed • Vaccinated • Dewormed • Negative Bovine Tuberculosis/Brucellosis',
    suitableFor: ['Therapy & Visiting', 'Fiber Production', 'Farm Pets', 'Breeding']
  },
  {
    id: 'alp-03',
    name: 'Gideon',
    type: 'alpaca',
    breed: 'Suri Alpaca',
    birthDate: 'October 2023',
    age: '2 yrs 10 mos',
    gender: 'Male',
    color: 'Rose Grey & Charcoal',
    colorCategory: 'Grey',
    status: 'pending',
    price: 2400,
    fleeceGrade: 'Silky Suri Luster (18.1 Micron)',
    fleeceMicron: 18.1,
    temperament: ['Regal & Quiet', 'Show-Quality Lock Structure', 'Curious Explorer'],
    bio: 'Gideon represents the rare and luxurious Suri alpaca variety, featuring pencil locks that drape like liquid silk down his sides. His rare rose grey fleece commands top tier pricing in hand-spinning markets. Gideon is currently pending adoption approval for an organic fiber estate.',
    imageUrl: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002894982',
    parentage: {
      sire: 'Suri King Sterling',
      dam: 'PJ Misty Shadow'
    },
    healthStatus: 'Full Vet Check Passed • Annual Shearing Complete • Teeth Trimmed • Microchipped',
    suitableFor: ['High-End Fiber', 'Show Herd Candidate', 'Breeding']
  },
  {
    id: 'alp-04',
    name: 'Penelope (Cria)',
    type: 'alpaca',
    breed: 'Huacaya Alpaca',
    birthDate: 'April 2026',
    age: '4 mos (Baby)',
    gender: 'Female',
    color: 'Caramel Fawn',
    colorCategory: 'Fawn/Beige',
    status: 'available',
    price: 2100,
    fleeceGrade: 'Ultra-Fine First Fleece (16.9 Micron)',
    fleeceMicron: 16.9,
    temperament: ['Playful', 'Bouncy & Curious', 'Loves Grazing with Mom'],
    bio: 'Penelope is our newest star baby (cria) born right here at PJ Alpacas Farm this past spring! She is incredibly sweet, playful, and loves doing little joy-bounces across the morning meadow. She will be ready for her forever home after weaning in September.',
    imageUrl: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002895101',
    parentage: {
      sire: 'PJ Imperial Snowlord',
      dam: 'PJ Golden Harvest'
    },
    healthStatus: 'Weaning Phase Vet Inspection • All Starter Vaccines Up To Date • Microchipped',
    suitableFor: ['Family Companion', 'Fiber Prospect', 'Future Breeding']
  },
  {
    id: 'alp-05',
    name: 'Shadowfax',
    type: 'alpaca',
    breed: 'Huacaya Alpaca',
    birthDate: 'June 2022',
    age: '4 yrs',
    gender: 'Male',
    color: 'Charcoal Black',
    colorCategory: 'Black',
    status: 'adopted',
    price: 1950,
    fleeceGrade: 'True Jet Black Huacaya (20.1 Micron)',
    fleeceMicron: 20.1,
    temperament: ['Protective', 'Loyal', 'Great Guard Companion'],
    bio: 'Shadowfax has found his forever home on an 80-acre apple orchard in Hood River! He now guards a small flock of sheep and provides annual jet-black fleece for custom artisan blankets.',
    imageUrl: 'https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002893004',
    parentage: {
      sire: 'Midnight Obsidian',
      dam: 'PJ Velvet Shadow'
    },
    healthStatus: 'Adopted & Thriving • Happy Pasture Life',
    suitableFor: ['Pasture Companion', 'Fiber Production']
  },
  {
    id: 'alp-06',
    name: 'Honeybee',
    type: 'alpaca',
    breed: 'Huacaya Alpaca',
    birthDate: 'March 2024',
    age: '2 yrs 5 mos',
    gender: 'Female',
    color: 'Honey Apricot',
    colorCategory: 'Fawn/Beige',
    status: 'available',
    price: 1900,
    fleeceGrade: 'Fine Huacaya (18.9 Micron)',
    fleeceMicron: 18.9,
    temperament: ['Extremely Gentle', 'Patient with Children', 'Easy Halter Handler'],
    bio: 'Honeybee gets her name from her warm apricot-golden coat and exceptionally sweet personality. She is one of our top recommended alpacas for first-time owners because of her patient, easygoing demeanor.',
    imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002894770',
    parentage: {
      sire: 'PJ Copper Baron',
      dam: 'PJ Sunshine Queen'
    },
    healthStatus: 'Full Vet Check Passed • Vaccinated • Dewormed • Healthy Feet',
    suitableFor: ['First-Time Alpaca Owners', 'Fiber', 'Therapy']
  },

  // LLAMAS
  {
    id: 'lla-01',
    name: 'Atlas the Guardian',
    type: 'llama',
    breed: 'Classic Argentine Llama',
    birthDate: 'April 2022',
    age: '4 yrs 4 mos',
    gender: 'Male',
    color: 'Pinto Fawn & Cream',
    colorCategory: 'Pinto',
    status: 'available',
    price: 2600,
    temperament: ['Vigilant Guardian', 'Calm with Sheep & Goats', 'Alert & Brave', 'Halter Trained'],
    bio: 'Atlas is a magnificent 380lb Classic Argentine Llama with a natural protective instinct. He has been trained at PJ Alpacas Farm to guard livestock against coyotes, stray dogs, and birds of prey. Atlas is gentle with lambs and calves, yet stays watchful on the perimeter 24/7.',
    imageUrl: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002991001',
    healthStatus: 'Vet Certified Herd Guardian • Gelded Male • CD-T Vaccinated • Dewormed',
    guardRating: 5,
    trekkingRating: 4,
    suitableFor: ['Livestock Guardian (Sheep/Goats/Poultry)', 'Pasture Protector', 'Pack Llama']
  },
  {
    id: 'lla-02',
    name: 'Sierra & Summit',
    type: 'llama',
    breed: 'Woolly Trekking Llama Pair',
    birthDate: 'May 2023',
    age: '3 yrs 3 mos',
    gender: 'Male',
    color: 'Chestnut & White Speckled',
    colorCategory: 'Brown',
    status: 'available',
    price: 4200,
    temperament: ['Trail Ready', 'Endurance Packers', 'Calm under Pack Saddles', 'High Intelligence'],
    bio: 'Sierra and Summit are trained Wilderness Trekking Llamas. They love mountain trails, streams, and carrying up to 75lbs of backcountry camping gear effortlessly. Perfect for outdoor enthusiasts, trail guide businesses, or eco-tourism farms.',
    imageUrl: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002991044',
    healthStatus: 'Full Vet Check Passed • Pack Saddle Conditioned • Sound Joints',
    guardRating: 3,
    trekkingRating: 5,
    suitableFor: ['Backpacking & Trail Packing', 'Eco-Tours', 'Farm Companion']
  },
  {
    id: 'lla-03',
    name: 'Willow',
    type: 'llama',
    breed: 'Silky Woolly Llama',
    birthDate: 'January 2024',
    age: '2 yrs 7 mos',
    gender: 'Female',
    color: 'Rich Mocha Brown',
    colorCategory: 'Brown',
    status: 'pending',
    price: 2800,
    temperament: ['Sweet & Docile', 'Therapy Llama Prospect', 'Enjoys Grooming'],
    bio: 'Willow possesses a rare silky coat and an incredibly peaceful demeanor. She has been part of our educational farm visits for nursing homes and schools, showing extraordinary empathy and calm near wheelchairs and strollers.',
    imageUrl: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002991089',
    healthStatus: 'Full Vet Check Passed • Microchipped • Dental & Toe Trimmed',
    guardRating: 2,
    trekkingRating: 3,
    suitableFor: ['Therapy & Educational Visits', 'Fiber Production', 'Breeding']
  },
  {
    id: 'lla-04',
    name: 'Ranger',
    type: 'llama',
    breed: 'Ccara Guardian Llama',
    birthDate: 'September 2021',
    age: '5 yrs',
    gender: 'Male',
    color: 'Solid White',
    colorCategory: 'White',
    status: 'adopted',
    price: 2500,
    temperament: ['Fearless Guard', 'Strong & Statuesque', 'Pasture King'],
    bio: 'Ranger was adopted by a free-range poultry pasture in Willamette Valley where he successfully deters hawks and eagles daily!',
    imageUrl: 'https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=800&q=80'
    ],
    microchipId: '985141002990998',
    healthStatus: 'Adopted & Guarding Successfully',
    guardRating: 5,
    trekkingRating: 4,
    suitableFor: ['Livestock Guardian', 'Poultry Protector']
  }
];

export const INCLUDED_WITH_ADOPTION = [
  {
    title: 'Complete Vet Health Check',
    desc: 'CVI health certificate, baseline bloodwork, parasite test, and dental exam before transfer.'
  },
  {
    title: 'First Shearing Included',
    desc: 'Free professional shearing for your first year if brought back to PJ Farm or local assistance.'
  },
  {
    title: 'Starter Halter & Lead Line',
    desc: 'Custom-fitted soft leather camelid halter and heavy-duty cotton lead rope.'
  },
  {
    title: 'Transportation Assistance',
    desc: 'Free delivery within 100 miles of Hood River, OR, or vetted transport booking for nationwide delivery.'
  },
  {
    title: 'Lifetime 24/7 Farmer Support',
    desc: 'Direct mobile phone access to Paul & Jane for any husbandry, feeding, or vet questions.'
  },
  {
    title: 'Microchip & Registration',
    desc: 'Official AOBA registration transfer certificates and lifetime microchip registry update.'
  }
];
