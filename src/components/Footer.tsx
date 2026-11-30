import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Award, 
  Send,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      try {
        await addDoc(collection(db, 'newsletter_subscribers'), {
          email,
          subscribedAt: serverTimestamp()
        });
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 5000);
      } catch (err) {
        console.error("Error subscribing:", err);
      }
    }
  };

  const navTo = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-amber-950">
      {/* Certifications Banner */}
      <div className="bg-stone-900/90 py-6 border-b border-stone-800">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center justify-center p-2">
            <ShieldCheck className="w-8 h-8 text-amber-500 mb-2" />
            <span className="text-xs font-bold text-stone-200">AOBA Certified</span>
            <span className="text-[11px] text-stone-400">Alpaca Owners Association Registered</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2">
            <Award className="w-8 h-8 text-amber-500 mb-2" />
            <span className="text-xs font-bold text-stone-200">Ethical Shearing Guarantee</span>
            <span className="text-[11px] text-stone-400">100% Gentle & Low-Stress Handling</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2">
            <Heart className="w-8 h-8 text-amber-500 mb-2" />
            <span className="text-xs font-bold text-stone-200">15+ Years Excellence</span>
            <span className="text-[11px] text-stone-400">Over 40+ Successful Adoptions</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2">
            <CheckCircle className="w-8 h-8 text-amber-500 mb-2" />
            <span className="text-xs font-bold text-stone-200">Vet Health Guarantee</span>
            <span className="text-[11px] text-stone-400">CVI Health Certificates Included</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS36Bidfc0kkYzEKTH6O0obJRrWFiwoPv1fPfKjdPWWGA&s=10" 
              alt="PJ Alpacas Farm Logo" 
              className="w-12 h-12 rounded-full border-2 border-amber-600/50 object-cover bg-stone-100"
            />
            <div>
              <h3 className="font-serif text-xl font-bold text-amber-100">PJ Alpacas Farm</h3>
              <p className="text-xs text-amber-400">Where Fleece Meets Family</p>
            </div>
          </div>
          <p className="text-xs text-stone-400 leading-relaxed">
            Family-owned camelid breeding & ethical adoption pasture nestled in Oregon's Hood River Valley. Dedicated to gentle care, sustainable fleece production, and lifelong adopter support.
          </p>
          <div className="pt-2 text-xs text-stone-400 space-y-1">
            <p className="text-amber-300 font-semibold">Owners: Paul & Jane Mitchell</p>
            <p>USDA & Oregon Dept of Ag Licensed Farm</p>
          </div>
          <div className="pt-4">
            <img 
              src="https://pnwalpacas.com/images/aoa-proud-member.webp" 
              alt="AOA Proud Member" 
              className="h-16 object-contain opacity-90 hover:opacity-100 transition-opacity drop-shadow-md"
            />
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div>
          <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-amber-200 mb-4 border-b border-stone-800 pb-2">
            Explore Farm
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button id="btn-footer-nav-home" onClick={() => navTo('home')} className="hover:text-amber-400 transition-colors">
                Home & Pasture Overview
              </button>
            </li>
            <li>
              <button id="btn-footer-nav-about" onClick={() => navTo('about')} className="hover:text-amber-400 transition-colors">
                About Paul & Jane's Story
              </button>
            </li>
            <li>
              <button id="btn-footer-nav-alpacas" onClick={() => navTo('alpacas')} className="hover:text-amber-400 transition-colors">
                Alpacas For Sale
              </button>
            </li>
            <li>
              <button id="btn-footer-nav-llamas" onClick={() => navTo('llamas')} className="hover:text-amber-400 transition-colors">
                Llamas For Sale
              </button>
            </li>
            <li>
              <button id="btn-footer-nav-services" onClick={() => navTo('services')} className="hover:text-amber-400 transition-colors">
                Farm Tours & Pricing Breakdown
              </button>
            </li>
            <li>
              <button id="btn-footer-nav-adoption" onClick={() => navTo('adoption')} className="hover:text-amber-400 transition-colors">
                Digital Adoption Application & Contract
              </button>
            </li>
            <li>
              <button id="btn-footer-nav-shop" onClick={() => navTo('shop')} className="hover:text-amber-400 transition-colors">
                100% Alpaca Wool Farm Shop
              </button>
            </li>
            <li>
              <button id="btn-footer-nav-admin" onClick={() => navTo('admin')} className="text-stone-700 hover:text-amber-400 transition-colors text-xs">
                Admin
              </button>
            </li>
          </ul>
        </div>

        {/* Contact & Hours */}
        <div className="space-y-3 text-xs">
          <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-amber-200 mb-4 border-b border-stone-800 pb-2">
            Farm Contact & Location
          </h4>
          <div className="flex items-start gap-2 text-stone-300">
            <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>1482 Pasture Lane, Hood River Valley, OR 97031</span>
          </div>
          <div className="flex items-center gap-2 text-stone-300">
            <Phone className="w-4 h-4 text-amber-500 shrink-0" />
            <a href="tel:5415550198" className="hover:underline text-amber-300 font-medium">
              (541) 555-0198
            </a>
          </div>
          <div className="flex items-center gap-2 text-stone-300">
            <Mail className="w-4 h-4 text-amber-500 shrink-0" />
            <a href="mailto:info@pjalpacasfarm.com" className="hover:underline">
              info@pjalpacasfarm.com
            </a>
          </div>
          <div className="pt-2 border-t border-stone-800/60">
            <div className="flex items-center gap-1.5 text-amber-400 font-semibold mb-1">
              <Clock className="w-3.5 h-3.5" />
              Visiting Hours:
            </div>
            <p className="text-stone-400">Wed - Sun: 9:00 AM - 5:00 PM</p>
            <p className="text-stone-400">Tours by Reservation Only</p>
          </div>
        </div>

        {/* Newsletter & Barn Updates */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-amber-200 mb-2 border-b border-stone-800 pb-2">
            The Barn Dispatch
          </h4>
          <p className="text-xs text-stone-400 leading-relaxed">
            Subscribe for monthly baby cria announcements, shearing day dates, and alpaca wool yarn releases.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="relative">
              <input
                type="email"
                required
                placeholder="Enter your email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-2 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500 pr-10"
              />
              <button
                type="submit"
                id="btn-footer-newsletter-submit"
                className="absolute right-1 top-1 bottom-1 px-2.5 bg-amber-600 hover:bg-amber-500 text-stone-950 rounded font-bold transition-colors flex items-center"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            {subscribed && (
              <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Welcome to the PJ Farm newsletter family!
              </p>
            )}
          </form>

          <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between text-[11px] text-stone-400">
            <span>SSL Secured Application</span>
            <span className="text-amber-500">🔒 256-Bit Encrypted</span>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-stone-900/60 py-4 border-t border-stone-900 text-xs text-stone-400">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© 2026 PJ Alpacas Farm. All Rights Reserved. "Where Fleece Meets Family"</p>
          <div className="flex space-x-4">
            <span className="hover:text-stone-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-stone-300 cursor-pointer">Adoption Terms</span>
            <span>•</span>
            <span className="hover:text-stone-300 cursor-pointer">AOBA Member #89412</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
