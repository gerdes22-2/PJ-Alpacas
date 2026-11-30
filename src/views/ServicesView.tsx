import React from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';

export const ServicesView: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-950 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-amber-100 mb-6">Farm Services & Tours</h1>
          <p className="text-stone-300 text-lg">
            Experience the magic of camelids firsthand. We offer educational tours, professional shearing assistance, and premium pasture boarding.
          </p>
        </div>

        {/* Tour Pricing Table */}
        <div className="mb-20">
          <h2 className="font-serif text-2xl font-bold text-amber-200 mb-8 text-center">Farm Visits & Tours</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Standard Tour */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 flex flex-col hover:border-stone-700 transition-colors">
              <h3 className="font-bold text-xl text-stone-100 mb-2">Pasture Meet & Greet</h3>
              <p className="text-sm text-stone-400 mb-6">A fun, casual visit to meet the herd and learn alpaca basics. Perfect for families.</p>
              <div className="text-3xl font-bold text-amber-400 mb-6 border-b border-stone-800 pb-6">$15 <span className="text-sm text-stone-500 font-normal">/person</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> 45-minute guided group tour</li>
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> Feed carrots to the alpacas</li>
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> Photo opportunities</li>
              </ul>
            </div>

            {/* Premium Tour (Highlighted) */}
            <div className="bg-amber-950/20 border-2 border-amber-600/50 rounded-2xl p-8 flex flex-col relative transform md:-translate-y-4 shadow-xl shadow-amber-900/10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-600 text-stone-950 text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">Most Popular</div>
              <h3 className="font-bold text-xl text-stone-100 mb-2">Adopter Consultation</h3>
              <p className="text-sm text-stone-400 mb-6">A deep dive for serious prospective adopters wanting to learn husbandry.</p>
              <div className="text-3xl font-bold text-amber-400 mb-6 border-b border-amber-900/50 pb-6">$45 <span className="text-sm text-stone-500 font-normal">/session</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> 90-minute private 1-on-1 session</li>
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Halter and lead training basics</li>
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Farm layout & fencing discussion</li>
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Fee applied toward future adoption</li>
              </ul>
            </div>

            {/* Trekking */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 flex flex-col hover:border-stone-700 transition-colors">
              <h3 className="font-bold text-xl text-stone-100 mb-2">Llama Trail Trek</h3>
              <p className="text-sm text-stone-400 mb-6">Hike the scenic Hood River trails alongside our trained packing llamas.</p>
              <div className="text-3xl font-bold text-amber-400 mb-6 border-b border-stone-800 pb-6">$85 <span className="text-sm text-stone-500 font-normal">/person</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> 3-hour guided nature hike</li>
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> Llamas carry your daypacks</li>
                <li className="flex items-start gap-2 text-sm text-stone-300"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> Trail lunch included</li>
              </ul>
            </div>
          </div>
          
          <div className="text-center mt-10">
            <button className="px-8 py-3.5 bg-stone-800 hover:bg-stone-700 text-stone-100 font-bold rounded-xl transition-all border border-stone-600 flex items-center gap-2 mx-auto">
              <Calendar className="w-5 h-5" /> Open Booking Calendar via Calendly
            </button>
          </div>
        </div>

        {/* Other Services */}
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="font-serif text-2xl font-bold text-amber-200 mb-6 border-b border-stone-800 pb-2">Husbandry Services</h2>
          
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
            <div className="w-24 h-24 bg-stone-800 rounded-full flex items-center justify-center shrink-0 border-4 border-stone-950 shadow-inner">
              ✂️
            </div>
            <div>
              <h4 className="font-bold text-lg text-stone-200 mb-2">Annual Shearing Service</h4>
              <p className="text-sm text-stone-400 leading-relaxed mb-3">
                For our local adopters, we offer professional, low-stress shearing during our May shearing weekend. Bring your adopted alpacas back to the farm, and our master shearers will safely harvest their fleece, trim teeth, and clip toenails.
              </p>
              <span className="text-amber-500 text-sm font-semibold">Free first year for adopters • $40/animal thereafter</span>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
            <div className="w-24 h-24 bg-stone-800 rounded-full flex items-center justify-center shrink-0 border-4 border-stone-950 shadow-inner">
              🏡
            </div>
            <div>
              <h4 className="font-bold text-lg text-stone-200 mb-2">Pasture Boarding (Agistment)</h4>
              <p className="text-sm text-stone-400 leading-relaxed mb-3">
                Don't have your acreage ready yet? You can adopt your dream alpaca today and board them at our farm. We provide daily care, premium orchard grass, and vet checkups while you prepare your property.
              </p>
              <span className="text-amber-500 text-sm font-semibold">$120/month per animal</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
