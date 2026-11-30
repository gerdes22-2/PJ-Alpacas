import React, { useState } from 'react';
import { Sparkles, Check, ShoppingBag } from 'lucide-react';
import { ShopItem } from '../types';

const GARMENT_TYPES = [
  { id: 'scarf', name: 'Luxury Ribbed Scarf', basePrice: 65, icon: '🧣' },
  { id: 'beanie', name: 'Cabled Winter Beanie', basePrice: 45, icon: '🧶' },
  { id: 'throw', name: 'Heirloom Farm Throw Blanket', basePrice: 180, icon: '🛋️' }
];

const FLEECE_COLORS = [
  { name: 'Snow White', hex: '#F5F5F0', priceAdd: 0 },
  { name: 'Golden Fawn', hex: '#D4B28C', priceAdd: 5 },
  { name: 'Warm Chocolate', hex: '#5C4033', priceAdd: 5 },
  { name: 'Silver Grey', hex: '#A9A9A9', priceAdd: 10 },
  { name: 'Charcoal Black', hex: '#2F2F2F', priceAdd: 10 }
];

const YARN_WEIGHTS = [
  { name: 'DK Weight (Standard)', priceAdd: 0 },
  { name: 'Worsted Weight (Plush)', priceAdd: 8 },
  { name: 'Super Bulky (Extra Cozy)', priceAdd: 15 }
];

interface FiberStudioProps {
  onAddToCart: (item: ShopItem) => void;
}

export const FiberStudio: React.FC<FiberStudioProps> = ({ onAddToCart }) => {
  const [selectedGarment, setSelectedGarment] = useState(GARMENT_TYPES[0]);
  const [selectedColor, setSelectedColor] = useState(FLEECE_COLORS[0]);
  const [selectedWeight, setSelectedWeight] = useState(YARN_WEIGHTS[0]);
  const [customText, setCustomText] = useState('');
  const [added, setAdded] = useState(false);

  const totalPrice = selectedGarment.basePrice + selectedColor.priceAdd + selectedWeight.priceAdd;

  const handleAddCustomToCart = () => {
    const customItem: ShopItem = {
      id: `custom-${Date.now()}`,
      name: `Custom ${selectedColor.name} ${selectedGarment.name}`,
      category: 'Apparel',
      price: totalPrice,
      description: `Custom-crafted ${selectedGarment.name} using 100% pure PJ Alpacas fleece in ${selectedColor.name} (${selectedWeight.name})${customText ? ` with embroidery "${customText}"` : ''}.`,
      imageUrl: '/src/assets/images/fluffy_alpaca_meadow_1787697555432.jpg',
      inStock: true,
      rating: 5,
      badge: 'Custom Made'
    };

    onAddToCart(customItem);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 md:p-10 shadow-2xl my-12 max-w-4xl mx-auto">
      <div className="text-center max-w-xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-950 text-amber-400 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Bespoke Studio
        </div>
        <h3 className="font-serif text-3xl font-bold text-amber-100">Custom Alpaca Garment Designer</h3>
        <p className="text-stone-400 text-sm mt-1">Design your own luxury alpaca apparel crafted directly from our herd's annual fleece harvest.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Preview Box */}
        <div className="bg-stone-950 border border-stone-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div
            className="w-32 h-32 rounded-full shadow-2xl flex items-center justify-center text-6xl mb-6 transition-transform group-hover:scale-105 border-4 border-stone-800"
            style={{ backgroundColor: selectedColor.hex }}
          >
            {selectedGarment.icon}
          </div>
          <span className="text-xs uppercase tracking-wider text-amber-500 font-bold mb-1">{selectedColor.name}</span>
          <h4 className="font-serif text-2xl font-bold text-white mb-2">{selectedGarment.name}</h4>
          <p className="text-xs text-stone-400 mb-4">{selectedWeight.name}</p>
          {customText && (
            <div className="bg-stone-900 px-3 py-1.5 rounded-lg border border-stone-800 text-xs text-amber-300 font-serif italic mb-4">
              Embroidery: "{customText}"
            </div>
          )}
          <div className="text-3xl font-bold text-amber-400 font-serif">${totalPrice.toFixed(2)}</div>
        </div>

        {/* Options Form */}
        <div className="space-y-6">
          {/* Garment Type */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">1. Select Garment</label>
            <div className="grid grid-cols-3 gap-2">
              {GARMENT_TYPES.map(g => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGarment(g)}
                  className={`p-3 rounded-xl text-xs font-bold text-center transition-all ${
                    selectedGarment.id === g.id
                      ? 'bg-amber-600 text-stone-950 shadow-md'
                      : 'bg-stone-950 text-stone-300 border border-stone-800 hover:bg-stone-800'
                  }`}
                >
                  <div className="text-lg mb-1">{g.icon}</div>
                  {g.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Natural Fleece Color */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">2. Natural Fleece Color</label>
            <div className="flex gap-3">
              {FLEECE_COLORS.map(c => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c)}
                  className={`w-10 h-10 rounded-full border-2 transition-all relative ${
                    selectedColor.name === c.name ? 'border-amber-500 scale-110 shadow-lg' : 'border-stone-700 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                >
                  {selectedColor.name === c.name && (
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold drop-shadow">✓</span>
                  )}
                </button>
              ))}
            </div>
            <p className="text-xs text-stone-500 mt-1.5">Selected: <span className="text-stone-300 font-semibold">{selectedColor.name}</span></p>
          </div>

          {/* Yarn Weight */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">3. Yarn Weight & Thickness</label>
            <select
              value={selectedWeight.name}
              onChange={e => {
                const found = YARN_WEIGHTS.find(w => w.name === e.target.value);
                if (found) setSelectedWeight(found);
              }}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-200 text-sm focus:outline-none focus:border-amber-500"
            >
              {YARN_WEIGHTS.map(w => (
                <option key={w.name} value={w.name}>
                  {w.name} {w.priceAdd > 0 ? `(+$${w.priceAdd})` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Optional Embroidery */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">4. Custom Monogram / Farm Initials (Optional)</label>
            <input
              type="text"
              maxLength={20}
              value={customText}
              onChange={e => setCustomText(e.target.value)}
              placeholder="e.g. PJ Farm or Initials"
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-200 text-sm focus:outline-none focus:border-amber-500 placeholder-stone-600"
            />
          </div>

          <button
            onClick={handleAddCustomToCart}
            disabled={added}
            className="w-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-base"
          >
            {added ? (
              <>
                <Check className="w-5 h-5" /> Added Custom Garment to Cart!
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" /> Add Custom Garment (${totalPrice.toFixed(2)})
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
