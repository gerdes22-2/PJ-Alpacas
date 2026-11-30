import React, { useState, useEffect } from 'react';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ANIMALS, INCLUDED_WITH_ADOPTION } from '../data/animals';
import { AnimalCard } from '../components/AnimalCard';
import { Filter, Search, Loader2 } from 'lucide-react';
import { Animal } from '../types';

interface AnimalsViewProps {
  type: 'alpaca' | 'llama';
  onApplyForAnimal: (animal: Animal) => void;
}

export const AnimalsView: React.FC<AnimalsViewProps> = ({ type, onApplyForAnimal }) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnimals = async () => {
      setLoading(true);
      try {
        const snapshot = await getDocs(query(collection(db, 'animals')));
        const data: Animal[] = [];
        snapshot.forEach(doc => {
          const a = { id: doc.id, ...doc.data() } as Animal;
          if (a.type === type) data.push(a);
        });
        if (data.length === 0) {
          setAnimals(ANIMALS.filter(a => a.type === type));
        } else {
          setAnimals(data);
        }
      } catch (err) {
        console.error("Error fetching animals:", err);
        setAnimals(ANIMALS.filter(a => a.type === type));
      } finally {
        setLoading(false);
      }
    };
    
    fetchAnimals();
  }, [type]);

  const filteredAnimals = animals.filter(animal => {
    const matchesStatus = filterStatus === 'all' || animal.status === filterStatus;
    const matchesSearch = animal.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          animal.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          animal.color.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const pageTitle = type === 'alpaca' ? 'Alpacas For Sale' : 'Llamas For Sale';
  const pageDesc = type === 'alpaca' 
    ? 'Browse our beautiful Huacaya and Suri alpacas available for adoption. Our herd features award-winning genetics, exceptionally soft fiber, and gentle temperaments.' 
    : 'Meet our majestic llamas, perfect as livestock guardians, packing companions, or pasture pets. Known for their intelligence and protective instincts.';

  return (
    <div className="min-h-screen bg-stone-950 py-12">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="max-w-3xl mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-amber-100 mb-4">{pageTitle}</h2>
          <p className="text-stone-300 text-lg leading-relaxed">{pageDesc}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-stone-900 p-4 rounded-xl border border-stone-800">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-500" />
            <input 
              type="text" 
              placeholder="Search by name, breed, or color..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-950 border border-stone-700 rounded-lg pl-10 pr-4 py-2.5 text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            <Filter className="w-5 h-5 text-stone-500 shrink-0" />
            <button 
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold shrink-0 transition-colors ${filterStatus === 'all' ? 'bg-amber-600 text-stone-950' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}
            >
              All
            </button>
            <button 
              onClick={() => setFilterStatus('available')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold shrink-0 transition-colors ${filterStatus === 'available' ? 'bg-emerald-600 text-stone-950' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}
            >
              Available
            </button>
            <button 
              onClick={() => setFilterStatus('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold shrink-0 transition-colors ${filterStatus === 'pending' ? 'bg-amber-400 text-stone-950' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}
            >
              Pending
            </button>
            <button 
              onClick={() => setFilterStatus('adopted')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold shrink-0 transition-colors ${filterStatus === 'adopted' ? 'bg-stone-700 text-stone-200' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}
            >
              Adopted
            </button>
          </div>
        </div>

        {/* Animal Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
          </div>
        ) : filteredAnimals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAnimals.map(animal => (
              <AnimalCard 
                key={animal.id}
                animal={animal}
                onSelect={(a) => setSelectedAnimal(a)}
                onApplyForAnimal={onApplyForAnimal}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-stone-900 rounded-2xl border border-stone-800">
            <p className="text-xl text-stone-400">No {type}s match your search criteria.</p>
            <button 
              onClick={() => { setFilterStatus('all'); setSearchQuery(''); }}
              className="mt-4 text-amber-500 hover:text-amber-400 font-semibold underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Modal Profile Viewer */}
      {selectedAnimal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-stone-900 rounded-2xl border border-stone-700 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fadeIn">
            <button 
              onClick={() => setSelectedAnimal(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-stone-800/80 hover:bg-stone-700 text-stone-200 rounded-full flex items-center justify-center transition-colors backdrop-blur"
            >
              ✕
            </button>
            
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 h-64 md:h-auto min-h-[300px]">
                <img src={selectedAnimal.imageUrl} alt={selectedAnimal.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 md:p-8 md:w-1/2 space-y-6">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-amber-100 mb-2">{selectedAnimal.name}</h2>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="px-2 py-1 bg-amber-900/40 text-amber-300 rounded border border-amber-800/50">{selectedAnimal.breed}</span>
                    <span className="px-2 py-1 bg-stone-800 text-stone-300 rounded border border-stone-700">{selectedAnimal.gender}</span>
                    <span className="px-2 py-1 bg-stone-800 text-stone-300 rounded border border-stone-700">{selectedAnimal.age}</span>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-stone-300">
                  <p className="leading-relaxed">{selectedAnimal.bio}</p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-800">
                    <div>
                      <span className="block text-stone-500 font-bold mb-1 uppercase text-[10px] tracking-wider">Color</span>
                      <span className="font-medium text-stone-200">{selectedAnimal.color}</span>
                    </div>
                    {selectedAnimal.fleeceGrade && (
                      <div>
                        <span className="block text-stone-500 font-bold mb-1 uppercase text-[10px] tracking-wider">Fleece Grade</span>
                        <span className="font-medium text-stone-200">{selectedAnimal.fleeceGrade}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="pt-4 border-t border-stone-800">
                    <span className="block text-stone-500 font-bold mb-2 uppercase text-[10px] tracking-wider">Health Status</span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-900/30 text-emerald-400 text-xs font-medium rounded-lg border border-emerald-800/30">
                      {selectedAnimal.healthStatus}
                    </span>
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-800 flex items-center justify-between">
                  <div>
                    <span className="block text-stone-400 text-xs font-medium">Adoption Fee</span>
                    <span className="text-2xl font-bold text-amber-400 font-mono">${selectedAnimal.price.toLocaleString()}</span>
                  </div>
                  {selectedAnimal.status === 'available' && (
                    <button 
                      onClick={() => {
                        onApplyForAnimal(selectedAnimal);
                        setSelectedAnimal(null);
                      }}
                      className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-xl transition-colors shadow-lg"
                    >
                      Apply to Adopt
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
