import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { REVIEWS } from '../data/reviews';

export const ReviewsView: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-950 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex justify-center mb-4">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-8 h-8 text-amber-500 fill-amber-500" />)}
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-amber-100 mb-6">Hear from Our Farm Family</h1>
          <p className="text-stone-300 text-lg">
            At PJ Alpacas, adoption is just the beginning of a lifelong relationship. See what our adopters, visitors, and veterinary partners have to say about their experience with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS.map(review => (
            <div key={review.id} className="bg-stone-900 border border-stone-800 rounded-2xl p-6 md:p-8 flex flex-col hover:border-amber-900/50 transition-colors shadow-lg">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-amber-500 fill-amber-500' : 'text-stone-700'}`} />
                ))}
              </div>
              
              <blockquote className="text-stone-300 italic mb-6 flex-1 text-sm leading-relaxed">
                "{review.comment}"
              </blockquote>
              
              {review.animalPhotoUrl && (
                <div className="h-40 rounded-xl overflow-hidden mb-6 border border-stone-800">
                  <img src={review.animalPhotoUrl} alt="Adopted Animal" className="w-full h-full object-cover" />
                </div>
              )}
              
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-stone-800">
                <img src={review.avatarUrl} alt={review.authorName} className="w-12 h-12 rounded-full border-2 border-stone-800 object-cover" />
                <div>
                  <h4 className="font-bold text-amber-100 text-sm">{review.authorName}</h4>
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" /> {review.authorLocation}</span>
                    {review.verifiedAdopter && (
                      <span className="text-emerald-500 font-semibold">• Verified Adopter</span>
                    )}
                  </div>
                  {review.adoptedAnimalName && (
                    <span className="text-xs text-amber-500/80 font-medium block mt-1">Adopted: {review.adoptedAnimalName}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
