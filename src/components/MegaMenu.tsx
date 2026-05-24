import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  School, 
  GraduationCap, 
  ChevronDown, 
  Calendar, 
  Image, 
  User, 
  FileText, 
  ArrowRight,
  Menu,
  X,
  Sparkles,
  BookOpen,
  Award,
  Compass
} from 'lucide-react';
import { academicLevels } from '../data';
import { AcademicLevelCode } from '../types';

interface MegaMenuProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onNavigateToLevel: (levelCode: AcademicLevelCode) => void;
  logoUrl: string;
}

export default function MegaMenu({ 
  currentTab, 
  setCurrentTab, 
  onNavigateToLevel,
  logoUrl 
}: MegaMenuProps) {
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection to update look
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDivClick = (code: AcademicLevelCode) => {
    setIsMegaOpen(false);
    setMobileMenuOpen(false);
    setCurrentTab('home');
    // Allow state to switch before scrolling
    setTimeout(() => {
      onNavigateToLevel(code);
    }, 100);
  };

  const menuItems = [
    { title: 'Overview', id: 'home', icon: School },
    { title: 'Academic Calendar', id: 'calendar', icon: Calendar },
    { title: 'Campus Life', id: 'gallery', icon: Image },
    { title: 'Parent Portal', id: 'portal', icon: User },
  ];

  return (
    <header 
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-brand-rich/95 backdrop-blur-md border-b border-brand-royal/20 shadow-lg' 
          : 'bg-gradient-to-b from-brand-rich/90 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Crest */}
          <div 
            id="brand-logo-container"
            onClick={() => { setCurrentTab('home'); setMobileMenuOpen(false); }}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-brand-gold/30 bg-brand-navy flex items-center justify-center">
              <img 
                src={logoUrl} 
                alt="Lightsome Private Academy Seal Crest" 
                className="w-10 h-10 object-contain transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="block font-serif text-lg font-bold tracking-tight text-white group-hover:text-brand-gold transition-colors duration-300">
                LIGHTSOME
              </span>
              <span className="block font-mono text-[9px] tracking-widest text-brand-gold uppercase font-semibold">
                Private Academy – LPA
              </span>
            </div>
          </div>

          {/* Desktop Core Navigation */}
          <nav 
            id="desktop-nav-menu"
            className="hidden md:flex items-center space-x-1 lg:space-x-3"
            aria-label="Primary Navigation"
          >
            {/* Home/Overview Link */}
            <button
              id="nav-link-home"
              onClick={() => { setCurrentTab('home'); setIsMegaOpen(false); }}
              className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-colors relative ${
                currentTab === 'home' && !isMegaOpen ? 'text-brand-gold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Overview
              {currentTab === 'home' && !isMegaOpen && (
                <motion.div layoutId="navIndicator" className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-gold" />
              )}
            </button>

            {/* Academic Divisions Mega Menu Trigger */}
            <div className="relative">
              <button
                id="mega-menu-trigger-btn"
                onMouseEnter={() => setIsMegaOpen(true)}
                onClick={() => setIsMegaOpen(!isMegaOpen)}
                className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-colors flex items-center space-x-1 cursor-pointer ${
                  isMegaOpen ? 'text-brand-gold bg-brand-navy/50' : 'text-gray-300 hover:text-white'
                }`}
                aria-expanded={isMegaOpen}
                aria-haspopup="true"
              >
                <span>Academic Divisions</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMegaOpen ? 'rotate-180 text-brand-gold' : 'text-gray-400'}`} />
              </button>
            </div>

            {/* Calendar Link */}
            <button
              id="nav-link-calendar"
              onClick={() => { setCurrentTab('calendar'); setIsMegaOpen(false); }}
              className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-colors relative ${
                currentTab === 'calendar' ? 'text-brand-gold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Academic Calendar
              {currentTab === 'calendar' && (
                <motion.div layoutId="navIndicator" className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-gold" />
              )}
            </button>

            {/* Campus Life Link */}
            <button
              id="nav-link-gallery"
              onClick={() => { setCurrentTab('gallery'); setIsMegaOpen(false); }}
              className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-colors relative ${
                currentTab === 'gallery' ? 'text-brand-gold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Campus Life
              {currentTab === 'gallery' && (
                <motion.div layoutId="navIndicator" className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-gold" />
              )}
            </button>

            {/* Parent Portal Link */}
            <button
              id="nav-link-portal"
              onClick={() => { setCurrentTab('portal'); setIsMegaOpen(false); }}
              className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-colors relative flex items-center space-x-1.5 ${
                currentTab === 'portal' ? 'text-brand-gold' : 'text-gray-300 hover:text-white'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Parent Portal</span>
              {currentTab === 'portal' && (
                <motion.div layoutId="navIndicator" className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-gold" />
              )}
            </button>
          </nav>

          {/* Call to Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              id="header-apply-cta"
              onClick={() => { setCurrentTab('admission'); setIsMegaOpen(false); }}
              className="relative overflow-hidden group bg-gradient-to-r from-brand-gold to-amber-500 hover:from-amber-500 hover:to-brand-gold text-brand-rich px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md shadow-brand-gold/10 hover:shadow-brand-gold/20 flex items-center space-x-2 cursor-pointer"
            >
              <span>Apply Online</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-md"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Desktop Mega Dropdown Panel with AnimatePresence */}
      <AnimatePresence>
        {isMegaOpen && (
          <motion.div
            id="academic-mega-dropdown-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            onMouseLeave={() => setIsMegaOpen(false)}
            className="hidden md:block absolute left-0 right-0 bg-brand-navy border-b border-brand-royal/40 shadow-2xl z-40 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8">
              
              {/* Left Column: Academy Narrative */}
              <div className="col-span-3 border-r border-brand-royal/25 pr-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white mb-2 flex items-center space-x-2">
                    <GraduationCap className="w-5 h-5 text-brand-gold" />
                    <span>LPA Academics</span>
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Designed around intellectual curiosity, scientific reasoning, and civic leadership at every vital stage.
                  </p>
                </div>
                
                <div className="bg-brand-rich/50 p-4 rounded-lg border border-brand-royal/20 mt-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold block mb-1">
                    Elite Placement Rate
                  </span>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-2xl font-serif font-bold text-white">99.4%</span>
                    <span className="text-[10px] text-gray-400">Ivy Admission</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Key academic divisions */}
              <div className="col-span-9 grid grid-cols-4 gap-4">
                {academicLevels.map((level) => {
                  let IconComponent = BookOpen;
                  if (level.code === 'kindergarten') IconComponent = Compass;
                  if (level.code === 'primary') IconComponent = Sparkles;
                  if (level.code === 'jss') IconComponent = BookOpen;
                  if (level.code === 'ss') IconComponent = Award;

                  return (
                    <div
                      id={`mega-item-${level.code}`}
                      key={level.code}
                      onClick={() => handleDivClick(level.code)}
                      className="p-4 rounded-xl transition-all duration-300 hover:bg-brand-rich bg-brand-navy/40 border border-brand-royal/10 hover:border-brand-gold/30 cursor-pointer group flex flex-col justify-between h-full"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="p-2 rounded-md bg-brand-rich text-brand-gold group-hover:bg-brand-navy transition-colors">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <span className="font-mono text-[9px] font-bold text-brand-gold/80 uppercase tracking-wider">
                            {level.ageGroup}
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-sm text-white group-hover:text-brand-gold transition-colors mb-1">
                          {level.title}
                        </h4>
                        <span className="text-[10px] text-gray-400 uppercase font-mono tracking-wider block mb-2">
                          {level.subtitle.split('(')[0]}
                        </span>
                        <p className="text-[11px] text-gray-400 line-clamp-3 leading-relaxed">
                          {level.shortDesc}
                        </p>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-brand-royal/10 flex items-center justify-between">
                        <span className="text-[10px] text-brand-gold group-hover:underline">Explore Curriculum</span>
                        <ArrowRight className="w-3 h-3 text-brand-gold translate-x-0 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-brand-rich border-b border-brand-royal/40 shadow-2xl md:hidden overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              
              {/* Main Links */}
              <div className="grid grid-cols-2 gap-2 pb-3 border-b border-brand-royal/20">
                {menuItems.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <button
                      id={`mobile-nav-${item.id}`}
                      key={item.id}
                      onClick={() => {
                        setCurrentTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`p-3 rounded-lg flex items-center space-x-2 text-xs font-semibold ${
                        currentTab === item.id 
                          ? 'bg-brand-gold/10 text-brand-gold border border-brand-gold/20' 
                          : 'bg-brand-navy/40 text-gray-300 hover:text-white'
                      }`}
                    >
                      <ItemIcon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Divisions Sub-List */}
              <div>
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 mb-2">
                  Academic Divisions
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {academicLevels.map((level) => (
                    <button
                      id={`mobile-level-${level.code}`}
                      key={level.code}
                      onClick={() => handleDivClick(level.code)}
                      className="w-full text-left p-3 rounded-lg bg-brand-navy/20 hover:bg-brand-navy/60 border border-brand-royal/5 flex justify-between items-center group cursor-pointer"
                    >
                      <div>
                        <span className="block font-serif text-xs font-bold text-white group-hover:text-brand-gold">
                          {level.title}
                        </span>
                        <span className="block text-[9px] text-gray-400">
                          {level.subtitle} • {level.ageGroup}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Enrollment CTA */}
              <div className="pt-3">
                <button
                  id="mobile-btn-apply-cta"
                  onClick={() => {
                    setCurrentTab('admission');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-brand-gold to-amber-500 text-brand-rich font-bold py-3 px-4 rounded-xl text-center text-xs uppercase tracking-wider shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Start Online Enrollment</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
