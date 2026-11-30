import React, { useState } from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Menu, 
  X, 
  Sun, 
  MapPin, 
  Calendar,
  ChevronDown,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenTourModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  onOpenTourModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [animalsDropdownOpen, setAnimalsDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { 
      id: 'animals', 
      label: 'Our Animals', 
      hasDropdown: true,
      subItems: [
        { id: 'alpacas', label: '🦙 Alpacas For Sale' },
        { id: 'llamas', label: '🦙 Llamas For Sale' }
      ] 
    },
    { id: 'services', label: 'Services & Pricing' },
    { id: 'adoption', label: 'Adoption App & Contract', badge: 'Apply' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'blog', label: 'Blog & Events' },
    { id: 'shop', label: 'Farm Shop' },
    { id: 'contact', label: 'Contact & Visit' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    setAnimalsDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md text-stone-100 border-b border-amber-900/40 shadow-lg">
      {/* Top Banner */}
      <div className="bg-amber-950/80 text-amber-200 text-xs py-1.5 px-4 flex flex-wrap justify-between items-center border-b border-amber-900/30">
        <div className="container mx-auto flex justify-between items-center text-xs">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              Hood River Valley, Oregon
            </span>
            <span className="hidden sm:inline-block text-amber-500/60">•</span>
            <span className="hidden sm:flex items-center gap-1 text-amber-300">
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              Farm Pastures Open Today (9:00 AM - 5:00 PM)
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="hidden md:inline-block text-stone-300">
              AOBA Certified Sustainable Camelid Farm
            </span>
            <a 
              href="tel:5415550198" 
              className="text-amber-400 font-semibold hover:underline flex items-center gap-1"
            >
              📞 (541) 555-0198
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          id="btn-header-logo"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS36Bidfc0kkYzEKTH6O0obJRrWFiwoPv1fPfKjdPWWGA&s=10" 
            alt="PJ Alpacas Farm Logo" 
            className="w-12 h-12 rounded-full border-2 border-amber-400/50 shadow-inner group-hover:scale-105 transition-transform object-cover bg-stone-100"
          />
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-amber-100 group-hover:text-amber-300 transition-colors">
              PJ Alpacas Farm
            </h1>
            <p className="text-[11px] text-amber-400/80 font-sans tracking-wide uppercase">
              Where Fleece Meets Family
            </p>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center space-x-1 font-sans text-sm font-medium">
          {navItems.map((item) => {
            if (item.hasDropdown) {
              return (
                <div key={item.id} className="relative group">
                  <button
                    id={`btn-nav-dropdown-${item.id}`}
                    onClick={() => setAnimalsDropdownOpen(!animalsDropdownOpen)}
                    onMouseEnter={() => setAnimalsDropdownOpen(true)}
                    className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1 ${
                      activeTab === 'alpacas' || activeTab === 'llamas'
                        ? 'bg-amber-800/60 text-amber-200 border border-amber-700/50'
                        : 'text-stone-300 hover:text-white hover:bg-stone-800/80'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  {/* Dropdown Menu */}
                  <div 
                    onMouseLeave={() => setAnimalsDropdownOpen(false)}
                    className={`absolute left-0 mt-1 w-48 bg-stone-900 border border-amber-900/60 rounded-xl shadow-2xl py-2 z-50 transition-all ${
                      animalsDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                    }`}
                  >
                    {item.subItems?.map((sub) => (
                      <button
                        key={sub.id}
                        id={`btn-nav-sub-${sub.id}`}
                        onClick={() => handleNavClick(sub.id)}
                        className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between hover:bg-amber-900/40 ${
                          activeTab === sub.id ? 'text-amber-300 font-semibold bg-amber-950/40' : 'text-stone-300'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                id={`btn-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg transition-all relative ${
                  activeTab === item.id
                    ? 'bg-amber-800/70 text-amber-100 font-semibold border border-amber-600/50 shadow-sm'
                    : 'text-stone-300 hover:text-white hover:bg-stone-800/80'
                }`}
              >
                {item.label}
                {item.badge && (
                  <span className="ml-1.5 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-amber-500 text-stone-950">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center space-x-3">
          <button
            id="btn-header-book-tour"
            onClick={onOpenTourModal}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-semibold text-xs sm:text-sm rounded-lg shadow-md transition-all transform hover:scale-105"
          >
            <Calendar className="w-4 h-4" />
            Book Tour
          </button>

          {/* Cart Icon */}
          <button
            id="btn-header-cart"
            onClick={onOpenCart}
            className="relative p-2 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-amber-200 transition-colors border border-stone-700/60"
            title="Farm Shop Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-stone-900">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            id="btn-header-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-stone-800 text-amber-200 hover:bg-stone-700"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-950 border-b border-amber-900/60 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <button
            id="btn-mobile-book-tour"
            onClick={() => {
              onOpenTourModal();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-amber-600 text-stone-950 font-bold rounded-lg mb-3 shadow"
          >
            <Calendar className="w-4 h-4" />
            Book a Farm Tour
          </button>
          
          {navItems.map((item) => {
            if (item.hasDropdown) {
              return (
                <div key={item.id} className="space-y-1">
                  <div className="px-3 py-1 text-xs font-semibold uppercase text-amber-500/80">
                    Our Animals
                  </div>
                  {item.subItems?.map((sub) => (
                    <button
                      key={sub.id}
                      id={`btn-mobile-nav-${sub.id}`}
                      onClick={() => handleNavClick(sub.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-lg text-sm flex items-center justify-between ${
                        activeTab === sub.id ? 'bg-amber-900/50 text-amber-300 font-bold' : 'text-stone-300'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              );
            }
            return (
              <button
                key={item.id}
                id={`btn-mobile-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
                  activeTab === item.id
                    ? 'bg-amber-800/60 text-amber-200 font-bold border border-amber-700/50'
                    : 'text-stone-300 hover:bg-stone-900'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-amber-500 text-stone-950">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
