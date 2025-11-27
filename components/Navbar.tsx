import React, { useState } from 'react';
import { Menu, X, Anchor, Moon, Sun, GraduationCap } from 'lucide-react';
import { ViewType } from '../types';

interface NavbarProps {
  setView: (view: ViewType) => void;
  currentView: ViewType;
}

const Navbar: React.FC<NavbarProps> = ({ setView, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Showcase", href: "#showcase" },
    { label: "The Stack", href: "#stack" },
    { label: "Pricing", href: "#pricing" },
  ];

  const toggleTheme = () => {
    window.dispatchEvent(new CustomEvent('toggle-theme'));
  };

  const handleNavClick = (href: string) => {
    if (currentView !== 'home') {
      setView('home');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-orca-cream dark:bg-orca-navy border-b-4 border-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            onClick={() => setView('home')}
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer transform hover:-rotate-2 transition-transform"
          >
            <div className="bg-orca-navy dark:bg-orca-cream text-white dark:text-orca-navy p-2 border-2 border-black shadow-hard">
              <Anchor size={24} />
            </div>
            <span className="font-display text-3xl tracking-tighter text-orca-navy dark:text-orca-cream">ORCA</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {currentView === 'home' && navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="font-body font-bold text-orca-navy dark:text-orca-cream hover:text-orca-pink dark:hover:text-orca-cyan text-lg uppercase tracking-wide transition-colors"
              >
                {link.label}
              </button>
            ))}
            
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 border-2 border-black bg-white text-black shadow-hard hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
              aria-label="Toggle Dark Mode"
            >
              <Sun className="hidden dark:block" size={24} />
              <Moon className="dark:hidden" size={24} />
            </button>

            {currentView !== 'course' && (
              <>
                <button 
                  onClick={() => setView('freebie')}
                  className={`${currentView === 'freebie' ? 'bg-orca-pink' : 'bg-white'} text-black border-2 border-black shadow-hard hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-display uppercase px-4 py-2 text-lg`}
                >
                  Freebie
                </button>
                <button 
                  onClick={() => setView('course')}
                  className="bg-orca-lime text-black border-2 border-black shadow-hard hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-display uppercase px-6 py-2 text-lg flex items-center gap-2"
                >
                  <GraduationCap size={20} />
                  Login
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 border-2 border-black bg-white text-black shadow-hard"
            >
              <Sun className="hidden dark:block" size={20} />
              <Moon className="dark:hidden" size={20} />
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-orca-navy dark:text-orca-cream hover:text-orca-pink transition-colors p-2 border-2 border-black bg-white shadow-hard"
            >
              {isOpen ? <X size={28} className="text-black" /> : <Menu size={28} className="text-black" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-orca-cyan border-b-4 border-black absolute w-full left-0 top-20 shadow-hard-lg z-50">
          <div className="px-4 pt-2 pb-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  handleNavClick(link.href);
                  setIsOpen(false);
                }}
                className="block font-display text-2xl text-black hover:text-white uppercase border-b-2 border-black pb-2 w-full text-left"
              >
                {link.label}
              </button>
            ))}
            <div className="flex flex-col gap-3 mt-4">
              <button 
                onClick={() => {
                  setView('freebie');
                  setIsOpen(false);
                }}
                className="w-full bg-orca-pink text-black border-2 border-black shadow-hard font-display uppercase px-6 py-3 text-xl"
              >
                Get Freebie
              </button>
              <button 
                onClick={() => {
                  setView('course');
                  setIsOpen(false);
                }}
                className="w-full bg-orca-lime text-black border-2 border-black shadow-hard font-display uppercase px-6 py-3 text-xl flex items-center justify-center gap-2"
              >
                <GraduationCap size={24} />
                Student Login
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;