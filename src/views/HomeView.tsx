import React, { useState, useEffect } from 'react';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ANIMALS } from '../data/animals';
import { AnimalCard } from '../components/AnimalCard';
import { AlpacaSpaGame } from '../components/AlpacaSpaGame';
import { ArrowRight, Star, ShieldCheck, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HERO_IMAGES = [
  "/src/assets/images/fluffy_alpaca_meadow_1787697555432.jpg", // Generated beautiful alpaca
  "https://images.unsplash.com/photo-1549474758-a53ec2d14cb1?auto=format&fit=crop&w=1920&q=80", // Alpaca
  "https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=1920&q=80", // Llama
  "/src/assets/images/pj_farm_hero_1787691091112.jpg", // Original Farm Hero
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80"  // Farm
];

const GALLERY_IMAGES = [
  "/src/assets/images/fluffy_alpaca_meadow_1787697555432.jpg",
  "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80",
  "/src/assets/images/pj_farm_hero_1787691091112.jpg",
  "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80"
];

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
  onOpenTourModal: () => void;
  onApplyForAnimal: (animal: any) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setActiveTab, onOpenTourModal, onApplyForAnimal }) => {
  const [animals, setAnimals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(heroTimer);
  }, []);

  const nextGalleryImage = () => {
    setCurrentGalleryIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  };

  const prevGalleryImage = () => {
    setCurrentGalleryIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  useEffect(() => {
    const fetchAnimals = async () => {
      try {
        const snapshot = await getDocs(query(collection(db, 'animals')));
        const data: any[] = [];
        snapshot.forEach(doc => data.push({ id: doc.id, ...doc.data() }));
        if (data.length === 0) {
          setAnimals(ANIMALS);
        } else {
          setAnimals(data);
        }
      } catch (err) {
        console.error("Error fetching animals:", err);
        setAnimals(ANIMALS);
      } finally {
        setLoading(false);
      }
    };
    fetchAnimals();
  }, []);

  const featuredAlpacas = animals.filter(a => a.type === 'alpaca' && a.status === 'available').slice(0, 3);
  const featuredLlamas = animals.filter(a => a.type === 'llama' && a.status === 'available').slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[650px] flex items-center justify-center overflow-hidden bg-stone-950">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={currentHeroIndex}
            src={HERO_IMAGES[currentHeroIndex]}
            alt="PJ Alpacas Farm"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
        </AnimatePresence>
        
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-stone-950/60 to-stone-950/90 z-0" />
        
        <div className="relative z-10 container mx-auto px-4 text-center mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-amber-50 drop-shadow-xl leading-[1.1]">
              Where Fleece <br className="hidden md:block"/> Meets Family.
            </h2>
            <p className="text-xl md:text-2xl text-stone-200 drop-shadow-md max-w-2xl mx-auto font-light">
              Ethical breeding, premium fleece, and loving adoptions in the heart of the Hood River Valley.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8">
              <button 
                onClick={() => setActiveTab('alpacas')}
                className="w-full sm:w-auto px-8 py-4 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-xl transition-all shadow-[0_0_40px_rgba(217,119,6,0.3)] hover:shadow-[0_0_60px_rgba(217,119,6,0.5)] hover:-translate-y-1 flex items-center justify-center gap-3 text-lg"
              >
                Find Your Alpaca
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={onOpenTourModal}
                className="w-full sm:w-auto px-8 py-4 bg-stone-900/60 hover:bg-stone-800 text-stone-100 font-bold rounded-xl transition-all border border-stone-500/30 hover:border-amber-500/50 backdrop-blur-md text-lg"
              >
                Book a Farm Tour
              </button>
            </div>
          </motion.div>
        </div>

        {/* Quick Stats Bar */}
        <div className="absolute bottom-0 inset-x-0 bg-stone-950/80 backdrop-blur-md border-t border-amber-900/50">
          <div className="container mx-auto px-4 py-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-x divide-stone-800">
              <div>
                <div className="text-2xl font-bold text-amber-500">15+</div>
                <div className="text-xs text-stone-400 uppercase tracking-wider font-semibold">Years Farming</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-500">40+</div>
                <div className="text-xs text-stone-400 uppercase tracking-wider font-semibold">Happy Adoptions</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-500">AOBA</div>
                <div className="text-xs text-stone-400 uppercase tracking-wider font-semibold">Certified Farm</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-500">100%</div>
                <div className="text-xs text-stone-400 uppercase tracking-wider font-semibold">Vet Checked</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-stone-900 text-stone-300">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-amber-100">Welcome to PJ Alpacas Farm</h3>
            <p className="text-lg leading-relaxed">
              We are Paul and Jane Mitchell, and we've dedicated our lives to raising healthy, happy, and ethically-handled Huacaya and Suri alpacas, along with guardian llamas. Whether you're looking for high-end fiber producers, loyal livestock guardians, or sweet pasture pets, our herd is raised with love and daily human interaction.
            </p>
            <button 
              onClick={() => setActiveTab('about')}
              className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 font-semibold uppercase tracking-wider text-sm transition-colors"
            >
              Read Our Story <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Alpacas */}
      <section className="py-20 bg-stone-950">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h3 className="font-serif text-3xl font-bold text-amber-100 mb-2">Featured Alpacas</h3>
              <p className="text-stone-400 text-sm">Meet some of our beautiful alpacas currently looking for a forever pasture.</p>
            </div>
            <button 
              onClick={() => setActiveTab('alpacas')}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg text-sm font-semibold transition-colors border border-stone-700"
            >
              View All Alpacas
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <div className="col-span-full flex justify-center py-10">
                <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
              </div>
            ) : featuredAlpacas.length > 0 ? featuredAlpacas.map(alpaca => (
              <AnimalCard 
                key={alpaca.id} 
                animal={alpaca} 
                onSelect={() => setActiveTab('alpacas')} 
                onApplyForAnimal={onApplyForAnimal} 
              />
            )) : (
              <div className="col-span-full text-center text-stone-500 py-10">No featured alpacas available right now.</div>
            )}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <button 
              onClick={() => setActiveTab('alpacas')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-sm font-semibold transition-colors border border-stone-700"
            >
              View All Alpacas
            </button>
          </div>
        </div>
      </section>
      
      {/* Featured Llamas */}
      <section className="py-20 bg-stone-900 border-t border-stone-800">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h3 className="font-serif text-3xl font-bold text-amber-100 mb-2">Guardian & Trekking Llamas</h3>
              <p className="text-stone-400 text-sm">Majestic, alert, and intelligent. Perfect for guarding flocks or backcountry packing.</p>
            </div>
            <button 
              onClick={() => setActiveTab('llamas')}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg text-sm font-semibold transition-colors border border-stone-700"
            >
              View All Llamas
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <div className="col-span-full flex justify-center py-10">
                <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
              </div>
            ) : featuredLlamas.length > 0 ? featuredLlamas.map(llama => (
              <AnimalCard 
                key={llama.id} 
                animal={llama} 
                onSelect={() => setActiveTab('llamas')} 
                onApplyForAnimal={onApplyForAnimal} 
              />
            )) : (
              <div className="col-span-full text-center text-stone-500 py-10">No featured llamas available right now.</div>
            )}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <button 
              onClick={() => setActiveTab('llamas')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-sm font-semibold transition-colors border border-stone-700"
            >
              View All Llamas
            </button>
          </div>
        </div>
      </section>

      {/* Alpaca Spa Interactive Mini-Game */}
      <section className="py-20 bg-stone-950 px-4">
        <div className="container mx-auto">
          <AlpacaSpaGame />
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-24 bg-stone-950">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="font-serif text-4xl font-bold text-amber-100 mb-4">Life at PJ Farm</h3>
            <p className="text-stone-400 text-lg">A glimpse into our daily routine and the beautiful animals we share it with.</p>
          </div>
          
          <div className="relative aspect-video rounded-3xl overflow-hidden bg-stone-900 border border-stone-800 shadow-2xl group">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentGalleryIndex}
                src={GALLERY_IMAGES[currentGalleryIndex]}
                alt={`Farm Life ${currentGalleryIndex + 1}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            
            {/* Gallery Navigation */}
            <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={prevGalleryImage}
                className="w-12 h-12 rounded-full bg-stone-950/60 text-white flex items-center justify-center hover:bg-amber-600 transition-colors backdrop-blur-md"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextGalleryImage}
                className="w-12 h-12 rounded-full bg-stone-950/60 text-white flex items-center justify-center hover:bg-amber-600 transition-colors backdrop-blur-md"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
            
            {/* Gallery Indicators */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
              {GALLERY_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentGalleryIndex(idx)}
                  className={`h-2 rounded-full transition-all ${idx === currentGalleryIndex ? 'bg-amber-500 w-8' : 'bg-stone-500/50 w-2 hover:bg-stone-400'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Adopt With Us */}
      <section className="py-20 bg-amber-950 text-stone-200 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-600 via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <ShieldCheck className="w-12 h-12 text-amber-500 mx-auto mb-4" />
            <h3 className="font-serif text-3xl font-bold text-amber-100 mb-4">The PJ Farm Guarantee</h3>
            <p className="text-amber-200/80">Every adoption comes with complete transparency, health assurances, and lifelong support from our family to yours.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-stone-900/50 p-8 rounded-2xl border border-amber-900/50 text-center backdrop-blur-sm">
              <div className="w-12 h-12 bg-amber-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-amber-400" />
              </div>
              <h4 className="font-bold text-lg text-amber-100 mb-2">Vet Certified Health</h4>
              <p className="text-sm text-stone-400">All animals pass a comprehensive veterinary exam, receive baseline bloodwork, and a CVI health certificate before leaving our farm.</p>
            </div>
            <div className="bg-stone-900/50 p-8 rounded-2xl border border-amber-900/50 text-center backdrop-blur-sm transform md:-translate-y-4 shadow-xl shadow-stone-950/50">
              <div className="w-12 h-12 bg-amber-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-amber-400" />
              </div>
              <h4 className="font-bold text-lg text-amber-100 mb-2">Lifetime Mentorship</h4>
              <p className="text-sm text-stone-400">We don't just hand over a halter. Adopters get 24/7 direct phone access to Paul and Jane for any husbandry, feeding, or behavioral questions.</p>
            </div>
            <div className="bg-stone-900/50 p-8 rounded-2xl border border-amber-900/50 text-center backdrop-blur-sm">
              <div className="w-12 h-12 bg-amber-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-amber-400" />
              </div>
              <h4 className="font-bold text-lg text-amber-100 mb-2">Ethical Standards</h4>
              <p className="text-sm text-stone-400">Our alpacas and llamas are handled daily with low-stress techniques. We ensure proper herd dynamics and strictly adhere to AOBA welfare guidelines.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
