import { BlogPost } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-01',
    title: 'Welcome Penelope! Spring 2026 Cria Birth Story at PJ Farm',
    excerpt: 'On a sunny April morning, Penelope arrived right on pasture! Read how mom Golden Harvest and the herd welcomed our newest baby alpaca.',
    content: `Spring at PJ Alpacas Farm is always full of joy, but April 14th brought something extra special. At 9:15 AM under clear Hood River skies, our beloved dam Golden Harvest gave birth to a healthy 17.5 lb female Huacaya cria we named Penelope!

Alpaca births (known as 'unpacking') almost always take place between 7:00 AM and 1:00 PM on warm sunny mornings—an evolutionary trait to ensure the baby dries off before cooler evening temperatures arrive.

Penelope was up on all four long legs within 35 minutes and nursing happily. Her first fleece coat is an ultra-fine 16.9 micron caramel fawn. She is already entertaining the entire pasture with her playful hops!`,
    category: 'Cria News',
    date: 'April 16, 2026',
    author: 'Jane Mitchell (Co-Owner)',
    imageUrl: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=800&q=80',
    readTime: '4 min read'
  },
  {
    id: 'post-02',
    title: 'The Annual Shearing Day Guide: Preparing Fleece for Artisans',
    excerpt: 'Shearing once a year keeps alpacas cool and healthy for summer. Learn how we harvest fiber ethically without causing any stress.',
    content: `Every May, PJ Alpacas Farm hosts our annual Shearing Day with certified camelid shearers. Shearing is not just about harvesting fiber—it is essential for alpaca health. Alpacas cannot naturally shed their fleece, so without annual shearing, they face severe heat stress during Pacific Northwest summers.

Our shearing protocol follows strict ethical standards:
1. Low-stress mats with padded hip restraints.
2. Fast 5-minute precision cuts by master shearers.
3. Sorting into Grade 1 (Prime Blanket), Grade 2 (Neck/Shoulders), and Grade 3 (Legs/Belly).
4. Immediate post-shear health inspection and nail trim.

This year we harvested over 240 lbs of high-grade raw fiber!`,
    category: 'Shearing & Fleece',
    date: 'May 22, 2026',
    author: 'Paul Mitchell (Co-Owner)',
    imageUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80',
    readTime: '6 min read'
  },
  {
    id: 'post-03',
    title: 'Guard Llamas vs. Dogs: Why Oregon Ranchers are Switching',
    excerpt: 'Discover why Classic Argentine Llamas like Atlas make exceptional, low-maintenance, 24/7 livestock guardians.',
    content: `Protecting sheep, goats, or poultry from coyotes and stray dogs can be challenging. While Guarding Dogs (LGDs) require extensive fencing, training, and heavy food bills, Guard Llamas present a unique advantage for homesteaders.

Llamas naturally bond with livestock, eat the exact same pasture grass as sheep, require minimal supplemental feed, live up to 20-25 years, and possess a fierce instinctive intolerance for coyotes. When a threat approaches, a guardian llama sounds an alarm call, charges, and stamps out predators before they reach the flock.`,
    category: 'Education',
    date: 'June 10, 2026',
    author: 'Paul Mitchell (Co-Owner)',
    imageUrl: 'https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=800&q=80',
    readTime: '5 min read'
  }
];

export const UPCOMING_EVENTS = [
  {
    id: 'evt-01',
    title: 'Summer Fleece & Fiber Workshop',
    date: 'Sat, Sep 12 • 10:00 AM - 2:00 PM',
    location: 'PJ Alpacas Main Barn & Craft Studio',
    desc: 'Hands-on workshop covering raw fleece skirting, washing, carding into roving, and beginner drop-spindle spinning. Includes lunch & fiber kit.',
    price: '$65 / person'
  },
  {
    id: 'evt-02',
    title: 'Golden Hour Alpaca Pasture Walk',
    date: 'Fri, Sep 25 • 5:30 PM - 7:00 PM',
    location: 'PJ Pastures',
    desc: 'Guided twilight stroll through the upper pastures with our herd. Feed carrots, photograph the sunset with Mount Hood views, and enjoy local cider.',
    price: '$35 / person'
  },
  {
    id: 'evt-03',
    title: 'National Alpaca Farm Days Open House',
    date: 'Sat & Sun, Oct 3-4 • 9:00 AM - 4:00 PM',
    location: 'PJ Alpacas Farm Ground',
    desc: 'Free family event! Meet all baby alpacas, view spinning demonstrations, shop alpaca goods, and enter our adoption raffle.',
    price: 'FREE Admission'
  }
];
