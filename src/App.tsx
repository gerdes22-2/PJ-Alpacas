/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { AnimalsView } from './views/AnimalsView';
import { AdoptionView } from './views/AdoptionView';
import { ReviewsView } from './views/ReviewsView';
import { BlogView } from './views/BlogView';
import { ShopView } from './views/ShopView';
import { ContactView } from './views/ContactView';
import { ServicesView } from './views/ServicesView';
import { AdminView } from './views/AdminView';
import { AlpacaGenieAI } from './components/AlpacaGenieAI';
import { Animal, ShopItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [cart, setCart] = useState<{product: ShopItem, quantity: number}[]>([]);
  const [selectedAnimalForAdoption, setSelectedAnimalForAdoption] = useState<Animal | null>(null);

  // Simplified modals state
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (item: ShopItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.product.id === item.id);
      if (existing) {
        return prev.map(c => c.product.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { product: item, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleApplyForAnimal = (animal: Animal) => {
    setSelectedAnimalForAdoption(animal);
    setActiveTab('adoption');
    window.scrollTo(0, 0);
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView setActiveTab={setActiveTab} onOpenTourModal={() => setTourModalOpen(true)} onApplyForAnimal={handleApplyForAnimal} />;
      case 'about':
        return <AboutView />;
      case 'alpacas':
        return <AnimalsView type="alpaca" onApplyForAnimal={handleApplyForAnimal} />;
      case 'llamas':
        return <AnimalsView type="llama" onApplyForAnimal={handleApplyForAnimal} />;
      case 'services':
        return <ServicesView />;
      case 'adoption':
        return <AdoptionView preSelectedAnimal={selectedAnimalForAdoption} />;
      case 'reviews':
        return <ReviewsView />;
      case 'blog':
        return <BlogView />;
      case 'shop':
        return <ShopView onAddToCart={handleAddToCart} />;
      case 'contact':
        return <ContactView />;
      case 'admin':
        return <AdminView />;
      default:
        return <HomeView setActiveTab={setActiveTab} onOpenTourModal={() => setTourModalOpen(true)} onApplyForAnimal={handleApplyForAnimal} />;
    }
  };

  if (activeTab === 'admin') {
    return (
      <div className="min-h-screen bg-stone-950 font-sans selection:bg-amber-500 selection:text-stone-950">
        <AdminView />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 font-sans selection:bg-amber-500 selection:text-stone-950">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={cartItemCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenTourModal={() => setTourModalOpen(true)}
      />
      
      <main>
        {renderContent()}
      </main>

      <Footer setActiveTab={setActiveTab} />

      {/* Simple Cart Slide-over placeholder */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/60 backdrop-blur-sm">
          <div className="bg-stone-900 w-full max-w-md h-full border-l border-stone-800 p-6 flex flex-col shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between mb-8 border-b border-stone-800 pb-4">
              <h2 className="font-serif text-2xl font-bold text-amber-100">Farm Shop Cart</h2>
              <button onClick={() => setCartOpen(false)} className="text-stone-400 hover:text-white text-xl">✕</button>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <div className="text-center text-stone-500 mt-20">Your cart is empty.</div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="flex gap-4 bg-stone-950 p-3 rounded-xl border border-stone-800">
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-stone-200 line-clamp-1">{item.product.name}</h4>
                      <p className="text-xs text-amber-500">${item.product.price.toFixed(2)} x {item.quantity}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="pt-6 border-t border-stone-800 mt-auto">
                <div className="flex justify-between font-bold text-lg mb-4 text-amber-100">
                  <span>Total</span>
                  <span>${cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0).toFixed(2)}</span>
                </div>
                <button className="w-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-3.5 rounded-xl transition-colors">
                  Secure Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Simple Tour Modal placeholder */}
      {tourModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 backdrop-blur-sm p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 max-w-md w-full text-center relative shadow-2xl animate-fadeIn">
            <button onClick={() => setTourModalOpen(false)} className="absolute top-4 right-4 text-stone-400 hover:text-white text-xl">✕</button>
            <div className="w-16 h-16 bg-amber-900/30 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">📅</div>
            <h2 className="font-serif text-2xl font-bold text-amber-100 mb-2">Book a Tour</h2>
            <p className="text-sm text-stone-400 mb-6">You will be redirected to our Calendly booking page to select your preferred date and time.</p>
            <button onClick={() => setTourModalOpen(false)} className="w-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-3 rounded-xl transition-colors">
              Continue to Calendly
            </button>
          </div>
        </div>
      )}

      {/* Floating AI Alpaca Care Advisor */}
      <AlpacaGenieAI />
    </div>
  );
}

