import React from 'react';
import { SHOP_ITEMS } from '../data/shop';
import { ShoppingBag, Star } from 'lucide-react';
import { ShopItem } from '../types';
import { FiberStudio } from '../components/FiberStudio';

interface ShopViewProps {
  onAddToCart: (item: ShopItem) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({ onAddToCart }) => {
  return (
    <div className="min-h-screen bg-stone-950 py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-amber-100 mb-6">Farm Shop & Fiber</h1>
          <p className="text-stone-300 text-lg">
            100% authentic, cruelty-free alpaca fiber products sourced directly from our annual shearing days. Ultra-soft, hypoallergenic, and ethically harvested.
          </p>
        </div>

        {/* Custom Garment Studio */}
        <div className="mb-20">
          <FiberStudio onAddToCart={onAddToCart} />
        </div>

        <div className="mb-10">
          <h2 className="font-serif text-3xl font-bold text-amber-100 mb-2">Ready-Made Collection</h2>
          <p className="text-stone-400 text-sm">Explore our handcrafted inventory ready for immediate shipment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SHOP_ITEMS.map(item => (
            <div key={item.id} className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden hover:border-amber-900/50 transition-all shadow-lg group flex flex-col">
              <div className="relative aspect-square overflow-hidden bg-stone-800">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {item.badge && (
                  <div className="absolute top-3 left-3 bg-amber-500 text-stone-950 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                    {item.badge}
                  </div>
                )}
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <div className="text-xs text-amber-500/80 font-semibold uppercase tracking-wider mb-1">{item.category}</div>
                <h3 className="font-bold text-stone-100 mb-2 leading-tight group-hover:text-amber-300 transition-colors">{item.name}</h3>
                
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-xs text-stone-400">{item.rating}</span>
                </div>
                
                <p className="text-xs text-stone-400 mb-6 line-clamp-3 leading-relaxed flex-1">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-stone-800 mt-auto">
                  <span className="text-xl font-bold text-amber-400 font-mono">${item.price.toFixed(2)}</span>
                  <button 
                    onClick={() => onAddToCart(item)}
                    disabled={!item.inStock}
                    className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
                      item.inStock 
                        ? 'bg-amber-600 hover:bg-amber-500 text-stone-950' 
                        : 'bg-stone-800 text-stone-600 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
