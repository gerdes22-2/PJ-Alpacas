import React, { useState } from 'react';
import { Sparkles, Heart, Award, RefreshCw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

const SPA_ALPACAS = [
  {
    name: 'Snowball',
    breed: 'Huacaya Alpaca',
    color: 'Pure White',
    imageUrl: '/src/assets/images/fluffy_alpaca_meadow_1787697555432.jpg',
    favoriteTreat: 'Carrot Crunch'
  },
  {
    name: 'Caramel',
    breed: 'Suri Alpaca',
    color: 'Rich Fawn',
    imageUrl: 'https://images.unsplash.com/photo-1549474758-a53ec2d14cb1?auto=format&fit=crop&w=600&q=80',
    favoriteTreat: 'Alfalfa Pellet'
  },
  {
    name: 'Luna',
    breed: 'Woolly Llama',
    color: 'Silver Grey',
    imageUrl: 'https://images.unsplash.com/photo-1590483736622-39da86788730?auto=format&fit=crop&w=600&q=80',
    favoriteTreat: 'Apple Slice'
  }
];

export const AlpacaSpaGame: React.FC = () => {
  const [selectedAlpaca, setSelectedAlpaca] = useState(SPA_ALPACAS[0]);
  const [happiness, setHappiness] = useState(40);
  const [groomCount, setGroomCount] = useState(0);
  const [fedCount, setFedCount] = useState(0);
  const [rewardClaimed, setRewardClaimed] = useState(false);

  const handleBrush = () => {
    if (happiness < 100) {
      const nextH = Math.min(100, happiness + 15);
      setHappiness(nextH);
      setGroomCount(c => c + 1);
      if (nextH === 100 && !rewardClaimed) {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      }
    }
  };

  const handleFeed = () => {
    if (happiness < 100) {
      const nextH = Math.min(100, happiness + 25);
      setHappiness(nextH);
      setFedCount(c => c + 1);
      if (nextH === 100 && !rewardClaimed) {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      }
    }
  };

  const resetSpa = () => {
    setHappiness(40);
    setGroomCount(0);
    setFedCount(0);
    setRewardClaimed(false);
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 md:p-10 shadow-2xl my-12 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 border-b border-stone-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-950 text-amber-400 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Farm Experience
          </div>
          <h3 className="font-serif text-3xl font-bold text-amber-100">Alpaca Spa & Snack Lounge</h3>
          <p className="text-stone-400 text-sm mt-1">Brush fleece and feed treats to make your favorite pasture friend blissfully happy!</p>
        </div>

        {/* Alpaca Selector */}
        <div className="flex gap-2">
          {SPA_ALPACAS.map(a => (
            <button
              key={a.name}
              onClick={() => { setSelectedAlpaca(a); resetSpa(); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedAlpaca.name === a.name
                  ? 'bg-amber-600 text-stone-950 shadow-lg'
                  : 'bg-stone-950 text-stone-300 hover:bg-stone-800 border border-stone-800'
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Visual Card */}
        <div className="relative rounded-2xl overflow-hidden aspect-square border border-stone-800 group shadow-xl">
          <img
            src={selectedAlpaca.imageUrl}
            alt={selectedAlpaca.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">{selectedAlpaca.breed}</span>
            <h4 className="font-serif text-2xl font-bold text-white">{selectedAlpaca.name}</h4>
            <p className="text-xs text-stone-300 mt-0.5">Favorite Snack: {selectedAlpaca.favoriteTreat}</p>
          </div>
        </div>

        {/* Interaction Controls */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-stone-300 flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> Happiness Meter
              </span>
              <span className="text-amber-400 font-bold">{happiness}%</span>
            </div>
            <div className="w-full h-4 bg-stone-950 rounded-full overflow-hidden p-0.5 border border-stone-800">
              <div
                className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${happiness}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleBrush}
              disabled={happiness >= 100}
              className="p-4 bg-stone-950 hover:bg-stone-800 border border-stone-800 hover:border-amber-600/50 rounded-2xl text-center transition-all disabled:opacity-50 group"
            >
              <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">🪮</div>
              <div className="font-bold text-stone-200 text-sm">Brush Fleece</div>
              <div className="text-xs text-stone-500 mt-1">+{15}% happiness</div>
            </button>
            <button
              onClick={handleFeed}
              disabled={happiness >= 100}
              className="p-4 bg-stone-950 hover:bg-stone-800 border border-stone-800 hover:border-amber-600/50 rounded-2xl text-center transition-all disabled:opacity-50 group"
            >
              <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">🥕</div>
              <div className="font-bold text-stone-200 text-sm">Feed Treat</div>
              <div className="text-xs text-stone-500 mt-1">+{25}% happiness</div>
            </button>
          </div>

          {happiness >= 100 ? (
            <div className="p-4 bg-amber-950/40 border border-amber-600/50 rounded-2xl text-center space-y-3 animate-fadeIn">
              <div className="inline-flex items-center gap-2 text-amber-400 font-bold">
                <Award className="w-5 h-5" /> Max Happiness Reached!
              </div>
              <p className="text-xs text-stone-300">
                {selectedAlpaca.name} is humming happily and gave you a 10% Farm Shop coupon!
              </p>
              <div className="bg-stone-950 py-2 px-4 rounded-xl font-mono text-amber-400 font-bold tracking-widest text-sm inline-block border border-amber-900">
                CODE: FLEECE10
              </div>
            </div>
          ) : (
            <p className="text-xs text-stone-400 text-center italic">
              Keep brushing and feeding {selectedAlpaca.name} until their happiness reaches 100%!
            </p>
          )}

          <div className="flex justify-between items-center text-xs text-stone-500 pt-2 border-t border-stone-800">
            <span>Brushed: {groomCount} times</span>
            <span>Fed: {fedCount} treats</span>
            <button onClick={resetSpa} className="hover:text-amber-400 flex items-center gap-1">
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
