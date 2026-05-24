import React from 'react';
import { School, MapPin, Phone, Mail, GraduationCap, ChevronRight } from 'lucide-react';
import { AcademicLevelCode } from '../types';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  onNavigateToLevel: (levelCode: AcademicLevelCode) => void;
  logoUrl: string;
}

export default function Footer({ setCurrentTab, onNavigateToLevel, logoUrl }: FooterProps) {
  const handleLevelClick = (code: AcademicLevelCode) => {
    setCurrentTab('home');
    setTimeout(() => {
      onNavigateToLevel(code);
    }, 100);
  };

  return (
    <footer id="school-footer" className="bg-brand-rich border-t border-brand-royal/20 pt-16 pb-12 text-left relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core directory sitemaps splitting into columns */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pb-12 border-b border-brand-royal/10">
          
          {/* Column A: Logo Brand parameters */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border border-brand-gold/30 bg-brand-navy flex items-center justify-center">
                <img 
                  src={logoUrl} 
                  alt="LPA seal crest" 
                  className="w-8 h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="block font-serif text-base font-bold tracking-tight text-white">LIGHTSOME</span>
                <span className="block font-mono text-[8px] tracking-widest text-brand-gold uppercase">Private Academy</span>
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
              Bridging classical academic authority with modern technological prowess, preparing tomorrow's leaders for Global Ivy destinations.
            </p>

            <div className="space-y-2 pt-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                <span>54 Academic Crescent, Boston MA 02108</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                <span>+1 (617) 555-0192</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                <span>admissions@lightsomeacademy.edu</span>
              </div>
            </div>
          </div>

          {/* Column B: ACADEMIC SITE MAP OUTLINE - Kindergarten */}
          <div className="col-span-1 md:col-span-2">
            <h5 className="font-serif text-[11px] uppercase font-bold tracking-widest text-brand-gold mb-4">
              Kindergarten
            </h5>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button onClick={() => handleLevelClick('kindergarten')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Early Horizons</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('kindergarten')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Sensory Play Lab</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('kindergarten')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Eco-Discovery</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('kindergarten')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Toddler Nap Suites</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column C: ACADEMIC SITE MAP OUTLINE - Primary */}
          <div className="col-span-1 md:col-span-2">
            <h5 className="font-serif text-[11px] uppercase font-bold tracking-widest text-brand-gold mb-4">
              Primary School
            </h5>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button onClick={() => handleLevelClick('primary')} className="hover:text-white flex items-center gap-1 cursor-pointer font-semibold">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Grade 1 – 6 Core</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('primary')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Singapore Math</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('primary')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Robotics Blocks</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('primary')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Olympic Gym</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column D: ACADEMIC SITE MAP OUTLINE - JSS */}
          <div className="col-span-1 md:col-span-2">
            <h5 className="font-serif text-[11px] uppercase font-bold tracking-widest text-brand-gold mb-4">
              JSS Division
            </h5>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button onClick={() => handleLevelClick('jss')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>JSS 1 – 3 Core</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('jss')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Makerspace Labs</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('jss')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Rhetoric & Ethics</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('jss')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Organic Bio-Tech</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column E: ACADEMIC SITE MAP OUTLINE - SS */}
          <div className="col-span-1 md:col-span-2">
            <h5 className="font-serif text-[11px] uppercase font-bold tracking-widest text-brand-gold mb-4">
              SS High School
            </h5>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button onClick={() => handleLevelClick('ss')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>SS 1 – 3 Flagship</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('ss')} className="hover:text-white flex items-center gap-1 cursor-pointer">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>AP Calculus BC</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('ss')} className="hover:text-white flex items-center gap-1 cursor-pointer font-semibold">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Capital Markets Lab</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleLevelClick('ss')} className="hover:text-white flex items-center gap-1 cursor-pointer font-semibold">
                  <ChevronRight className="w-2.5 h-2.5 text-brand-gold opacity-50" />
                  <span>Ivy Counseling Office</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom footer credit & details */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-[11px] text-gray-400">
          <p>© 2026 Lightsome Private Academy (LPA). Registered educational K-12 private institution. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <button onClick={() => setCurrentTab('home')} className="hover:text-white cursor-pointer">Overview Guidelines</button>
            <span>•</span>
            <button onClick={() => setCurrentTab('portal')} className="hover:text-white cursor-pointer">WCAG Portal Access</button>
            <span>•</span>
            <button onClick={() => setCurrentTab('admission')} className="hover:text-white cursor-pointer font-bold text-brand-gold">Online Enrollment</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
