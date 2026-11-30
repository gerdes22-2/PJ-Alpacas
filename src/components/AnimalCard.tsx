import React from 'react';
import { Animal } from '../types';
import { Heart, ShieldCheck, Award, ChevronRight, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

interface AnimalCardProps {
  animal: Animal;
  onSelect: (animal: Animal) => void;
  onApplyForAnimal: (animal: Animal) => void;
}

export const AnimalCard: React.FC<AnimalCardProps> = ({
  animal,
  onSelect,
  onApplyForAnimal,
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/90 text-stone-950 shadow-sm animate-pulse">
            <span className="w-2 h-2 rounded-full bg-stone-950"></span>
            Available for Adoption
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-stone-950 shadow-sm">
            <AlertCircle className="w-3.5 h-3.5" />
            Adoption Pending
          </span>
        );
      case 'adopted':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-stone-700 text-stone-300 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-stone-400" />
            Happily Adopted
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-stone-900 border border-stone-800 hover:border-amber-700/60 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group">
      {/* Image Banner & Badge */}
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-950">
        <img
          src={animal.imageUrl}
          alt={animal.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 z-10">
          {getStatusBadge(animal.status)}
        </div>
        <div className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur-md text-amber-300 px-2.5 py-1 rounded-lg text-xs font-semibold border border-amber-800/40">
          {animal.breed}
        </div>
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-serif text-xl font-bold text-amber-100 group-hover:text-amber-300 transition-colors">
              {animal.name}
            </h3>
            <span className="text-lg font-bold text-emerald-400 font-mono">
              ${animal.price.toLocaleString()}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-stone-400 mb-3">
            <span className="bg-stone-800 px-2.5 py-1 rounded-md text-stone-300 font-medium">
              {animal.gender} • {animal.age}
            </span>
            <span className="bg-stone-800 px-2.5 py-1 rounded-md text-stone-300 font-medium">
              🎨 {animal.color}
            </span>
          </div>

          {animal.fleeceGrade && (
            <div className="bg-amber-950/40 border border-amber-900/50 rounded-lg p-2.5 mb-3 text-xs">
              <span className="text-amber-300 font-semibold block mb-0.5">
                🧶 Fleece Quality:
              </span>
              <span className="text-stone-300">{animal.fleeceGrade}</span>
            </div>
          )}

          {/* Llama Guard/Trekking Stars */}
          {animal.type === 'llama' && (
            <div className="grid grid-cols-2 gap-2 mb-3 text-xs bg-stone-800/60 p-2 rounded-lg">
              <div>
                <span className="text-stone-400 block text-[10px] uppercase font-bold">Guard Instinct</span>
                <span className="text-amber-400 font-extrabold">{'★'.repeat(animal.guardRating || 3)}</span>
              </div>
              <div>
                <span className="text-stone-400 block text-[10px] uppercase font-bold">Trekking Ready</span>
                <span className="text-amber-400 font-extrabold">{'★'.repeat(animal.trekkingRating || 3)}</span>
              </div>
            </div>
          )}

          <p className="text-xs text-stone-300 line-clamp-3 leading-relaxed mb-3">
            {animal.bio}
          </p>

          {/* Temperament Pills */}
          <div className="flex flex-wrap gap-1.5">
            {animal.temperament.slice(0, 3).map((trait, idx) => (
              <span
                key={idx}
                className="text-[11px] bg-stone-800/90 text-amber-200/90 px-2 py-0.5 rounded-full border border-stone-700"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-2 border-t border-stone-800/80 flex items-center gap-2">
          <button
            id={`btn-animal-view-${animal.id}`}
            onClick={() => onSelect(animal)}
            className="flex-1 py-2 px-3 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold rounded-xl transition-colors border border-stone-700 text-center"
          >
            View Full Profile & Pedigree
          </button>

          {animal.status === 'available' ? (
            <button
              id={`btn-animal-apply-${animal.id}`}
              onClick={() => onApplyForAnimal(animal)}
              className="py-2 px-3 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs rounded-xl transition-all shadow hover:shadow-amber-600/30 shrink-0"
            >
              Apply Now
            </button>
          ) : (
            <button
              disabled
              className="py-2 px-3 bg-stone-800 text-stone-500 font-medium text-xs rounded-xl cursor-not-allowed shrink-0"
            >
              Unavailable
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
