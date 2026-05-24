import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  School, 
  ArrowRight, 
  GraduationCap, 
  Star, 
  Award, 
  ChevronRight, 
  Bookmark,
  Users,
  Compass,
  Building2,
  Globe2
} from 'lucide-react';

import MegaMenu from './components/MegaMenu';
import BentoGrid from './components/BentoGrid';
import ParentPortal from './components/ParentPortal';
import DynamicGallery from './components/DynamicGallery';
import InteractiveCalendar from './components/InteractiveCalendar';
import AdmissionWorkflow from './components/AdmissionWorkflow';
import Footer from './components/Footer';
import { AcademicLevelCode } from './types';

// Custom Asset Signatures from our background generation
const LOGO_SEAL = "/src/assets/images/lpa_logo_seal_1779616173531.png";
const CAMPUS_HERO = "/src/assets/images/lpa_campus_1779616191288.png";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [enrollLevelCode, setEnrollLevelCode] = useState<AcademicLevelCode>('ss');
  
  const bentoGridRef = useRef<HTMLDivElement>(null);

  // Smooth scroll and focus expansion on specific Level Code clicks
  const handleNavigateToLevel = (levelCode: AcademicLevelCode) => {
    setCurrentTab('home');
    setEnrollLevelCode(levelCode);
    
    // Slow down scroll actions of elements slightly to let DOM swap tabs
    setTimeout(() => {
      if (bentoGridRef.current) {
        bentoGridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Find bento button selector and invoke a focus highlight simulation
        const bentoBtn = document.getElementById(`bento-card-${levelCode}`);
        if (bentoBtn) {
          bentoBtn.click();
        }
      }
    }, 150);
  };

  const handleApplyForLevelInput = (levelCode: AcademicLevelCode) => {
    setEnrollLevelCode(levelCode);
    setCurrentTab('admission');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll back to top on simple tab alterations
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentTab]);

  return (
    <div className="min-h-screen bg-brand-rich text-gray-200 font-sans flex flex-col justify-between selection:bg-brand-gold/30 selection:text-white">
      
      {/* Dynamic Nav Mega-Menu */}
      <MegaMenu 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        onNavigateToLevel={handleNavigateToLevel}
        logoUrl={LOGO_SEAL}
      />

      {/* CORE WORKSPACE CONTENT PANEL */}
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: IMMERSIVE SCHOLASTIC HOMEPAGE */}
          {currentTab === 'home' && (
            <motion.div
              key="view-home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-0"
            >
              {/* HERO BLOCK PANEL */}
              <section id="hero-banner-section" className="relative h-[90vh] bg-brand-rich flex items-center justify-center overflow-hidden">
                
                {/* Generated architectural campus background - blurred to elevate high-contrast typography */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={CAMPUS_HERO} 
                    alt="Lightsome Private Academy campus render" 
                    className="w-full h-full object-cover opacity-35 scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-rich via-brand-rich/70 to-brand-rich/40" />
                </div>

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8 mt-12">
                  
                  {/* Elegant Golden Crest Seal Badge */}
                  <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-brand-navy/80 border border-brand-gold/35 backdrop-blur-md shadow-lg">
                    <img 
                      src={LOGO_SEAL} 
                      alt="Crest Seal Icon" 
                      className="w-5 h-5 object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-mono text-[10px] tracking-widest font-extrabold uppercase text-brand-gold">
                      Lightsome Private Academy 1989
                    </span>
                  </div>

                  {/* Prestige Academic Slogan */}
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-none max-w-4xl mx-auto">
                    Where Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-amber-400">Rigour</span> Meets Individual Radiance
                  </h1>

                  <p className="text-gray-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-sans">
                    An elite private academy designed to nurture early development, foster rigorous scientific inquiry, and launch scholars onto globally prestigious collegiate horizons.
                  </p>

                  {/* Primary CTA Toggles */}
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                    <button
                      id="hero-start-enrollment-cta"
                      onClick={() => setCurrentTab('admission')}
                      className="bg-gradient-to-r from-brand-gold to-amber-500 hover:from-amber-500 hover:to-brand-gold text-brand-rich hover:scale-105 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl shadow-brand-gold/15 cursor-pointer flex items-center space-x-2"
                    >
                      <span>Begin Digital Enrollment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      id="hero-inquire-pathways-cta"
                      onClick={() => {
                        if (bentoGridRef.current) {
                          bentoGridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="border border-white/20 text-white hover:text-brand-gold hover:border-brand-gold/50 hover:bg-brand-navy/40 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                    >
                      Inquire Academic Levels
                    </button>
                  </div>

                </div>

                {/* Bottom luxury highlight bar */}
                <div className="absolute bottom-6 left-0 right-0 z-10 flex justify-center text-xs font-mono text-gray-400 gap-6">
                  <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-brand-gold" /> Ivy-Placement Rated</span>
                  <span className="hidden sm:inline text-gray-600">|</span>
                  <span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5 text-brand-gold" /> Ph.D Mentorship Ratio</span>
                  <span className="hidden sm:inline text-gray-600">|</span>
                  <span className="flex items-center gap-1.5"><School className="w-3.5 h-3.5 text-brand-gold" /> SECURE CAMPUS PORTAL</span>
                </div>

              </section>

              {/* STAT CARDS ROW SECTION */}
              <section id="scholars-performance-indicators" className="bg-brand-navy border-y border-brand-royal/10 py-12 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  
                  <div className="space-y-1">
                    <div className="mx-auto w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-2">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="block text-2xl sm:text-3xl font-serif font-black text-white">4 : 1</span>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-gray-400">Scholar-to-Coach Ratio</span>
                  </div>

                  <div className="space-y-1 border-l border-brand-royal/10">
                    <div className="mx-auto w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-2">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="block text-2xl sm:text-3xl font-serif font-black text-white">99.4%</span>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-gray-400">Global Ivy Admission</span>
                  </div>

                  <div className="space-y-1 border-l border-brand-royal/10">
                    <div className="mx-auto w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-2">
                      <Compass className="w-5 h-5" />
                    </div>
                    <span className="block text-2xl sm:text-3xl font-serif font-black text-white">100%</span>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-gray-400">Science Labs Robotics Integration</span>
                  </div>

                  <div className="space-y-1 border-l border-brand-royal/10">
                    <div className="mx-auto w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-2">
                      <Globe2 className="w-5 h-5" />
                    </div>
                    <span className="block text-2xl sm:text-3xl font-serif font-black text-white">35+</span>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-gray-400">Global MUN Expeditions</span>
                  </div>

                </div>
              </section>

              {/* BENTO GRID HIERARCHY CHANGER (With automatic scrolling anchors) */}
              <BentoGrid 
                ref={bentoGridRef}
                onApplyForLevel={handleApplyForLevelInput}
              />

              {/* CAMPUS NEWS LIVE IG DYNAMIC PREVIEW */}
              <DynamicGallery />

            </motion.div>
          )}

          {/* TAB 2: INTERACTIVE CALENDAR EVENT MATRIX */}
          {currentTab === 'calendar' && (
            <motion.div
              key="view-calendar"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <InteractiveCalendar />
            </motion.div>
          )}

          {/* TAB 3: LIVE RE-FEED SOCIAL GALLERY */}
          {currentTab === 'gallery' && (
            <motion.div
              key="view-gallery"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <DynamicGallery />
            </motion.div>
          )}

          {/* TAB 4: DEMO SECURE ACADEMIC PARENT PORTAL */}
          {currentTab === 'portal' && (
            <motion.div
              key="view-portal"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ParentPortal />
            </motion.div>
          )}

          {/* TAB 5: MULTI-STEP ADMISSION ENROLLMENT FORM */}
          {currentTab === 'admission' && (
            <motion.div
              key="view-admission"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <AdmissionWorkflow 
                initialLevelCode={enrollLevelCode}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* SITEMAP DIVISIONAL FOOTER */}
      <Footer 
        setCurrentTab={setCurrentTab} 
        onNavigateToLevel={handleNavigateToLevel}
        logoUrl={LOGO_SEAL}
      />

    </div>
  );
}
