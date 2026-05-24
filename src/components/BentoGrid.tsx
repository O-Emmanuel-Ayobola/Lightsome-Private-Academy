import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Baby,
  Laptop,
  Microscope,
  GraduationCap,
  Sparkles, 
  BookOpen, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  School, 
  BookMarked,
  Layers,
  ChevronDown
} from 'lucide-react';
import { AcademicLevel, AcademicLevelCode } from '../types';
import { academicLevels } from '../data';

interface BentoGridProps {
  onApplyForLevel: (levelCode: AcademicLevelCode) => void;
  selectedLevelRef?: React.RefObject<HTMLDivElement | null>;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 90, damping: 15 }
  }
};

export const BentoGrid = forwardRef<HTMLDivElement, BentoGridProps>(({ 
  onApplyForLevel 
  }, ref) => {
  const [activeLevel, setActiveLevel] = useState<AcademicLevelCode | null>(null);

  // Icon mapping strictly aligning with the Master Prompt config
  const getIcon = (code: AcademicLevelCode) => {
    switch (code) {
      case 'kindergarten':
        return <Baby className="w-6 h-6 text-amber-300" />;
      case 'primary':
        return <Laptop className="w-6 h-6 text-emerald-300" />;
      case 'jss':
        return <Microscope className="w-6 h-6 text-indigo-300" />;
      case 'ss':
        return <GraduationCap className="w-6 h-6 text-rose-300" />;
    }
  };

  const getColSpan = (code: AcademicLevelCode) => {
    switch (code) {
      case 'kindergarten':
        return 'lg:col-span-12 md:col-span-12 xl:col-span-5 col-span-12';
      case 'primary':
        return 'lg:col-span-12 md:col-span-12 xl:col-span-7 col-span-12';
      case 'jss':
        return 'lg:col-span-12 md:col-span-12 xl:col-span-7 col-span-12';
      case 'ss':
        return 'lg:col-span-12 md:col-span-12 xl:col-span-5 col-span-12';
    }
  };

  return (
    <section 
      ref={ref}
      id="academic-hierarchy" 
      className="py-24 bg-brand-rich relative overflow-hidden"
    >
      {/* Background visual graphics */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-brand-gold filter blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-brand-royal filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-gold font-bold block mb-3">
            Academic Pathways
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            Educational Architecture Designed for Excellence
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-gold to-amber-500 mx-auto mb-6" />
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Every academic tier is meticulously designed to match children's neurological developmental phases. Click on any division card below to expand curriculum highlights and specialized lab access.
          </p>
        </div>

        {/* Bento Grid Core */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12"
        >
          {academicLevels.map((level) => {
            const isSelected = activeLevel === level.code;
            
            return (
              <motion.div
                id={`bento-card-${level.code}`}
                key={level.code}
                layoutId={`card-layout-${level.code}`}
                variants={cardVariants}
                onClick={() => setActiveLevel(isSelected ? null : level.code)}
                className={`rounded-2xl bg-gradient-to-br ${level.color} p-6 sm:p-8 border border-white/5 cursor-pointer relative overflow-hidden flex flex-col justify-between group ${getColSpan(level.code)}`}
                whileHover={{ 
                  scale: 1.02, 
                  borderColor: 'rgba(212, 175, 55, 0.45)',
                  boxShadow: '0 15px 45px -12px rgba(212, 175, 55, 0.35)'
                }}
                transition={{ duration: 0.2 }}
              >
                {/* Visual Glow */}
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-brand-gold/5 blur-xl group-hover:bg-brand-gold/15 transition-colors" />

                <div>
                  {/* Top line detail */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-brand-navy/80 border border-brand-royal/20 flex items-center justify-center">
                      {getIcon(level.code)}
                    </div>
                    <span className={`px-3 py-1 text-[11px] font-mono font-extrabold uppercase rounded-full border ${level.badge}`}>
                      {level.ageGroup}
                    </span>
                  </div>

                  <span className="font-serif text-[10px] uppercase font-bold tracking-widest text-brand-gold opacity-80 block mb-1">
                    {level.subtitle}
                  </span>
                  
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                    {level.title}
                  </h3>
                  
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {level.shortDesc}
                  </p>

                  {/* Highlights/Features Revealed On Hover & Fully Rendered */}
                  <div className="mt-4 pt-4 border-t border-white/5 space-y-2 opacity-80 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-brand-gold/90 font-mono block">
                      Core Pillars Included:
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-0.5">
                      {level.curriculumHighlights.slice(0, 4).map((item, index) => (
                        <li key={index} className="flex items-center space-x-2 text-[11px] text-gray-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Micro layout change indicating interactiveness */}
                <div className="pt-4 mt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs font-mono tracking-wide text-brand-gold font-semibold flex items-center space-x-1">
                    <span>{isSelected ? 'Collapse details' : 'Expand full curriculum highlight'}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isSelected ? 'rotate-180 text-brand-gold' : ''}`} />
                  </span>
                  <div className="w-8 h-8 rounded-full bg-brand-navy/60 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-rich transition-all duration-300 select-none">
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

        {/* Detailed Expandable Section Wrapper */}
        <AnimatePresence mode="wait">
          {activeLevel && (
            <motion.div
              id="expanded-academic-details"
              initial={{ opacity: 0, height: 0, y: 30 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: 30 }}
              transition={{ duration: 0.4 }}
              className="bg-brand-navy/90 border border-brand-gold/20 rounded-3xl p-6 sm:p-10 relative overflow-hidden mb-12 shadow-inner"
            >
              {/* Dynamic visual identifier based on current active choice */}
              {academicLevels.filter(x => x.code === activeLevel).map((level) => (
                <div key={level.code} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  
                  {/* Left Column (Full Narrative block) */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/25 text-brand-gold text-xs font-mono font-bold mb-6">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Active Spec Section</span>
                      </div>
                      
                      <h4 className="font-serif text-3xl font-extrabold text-white mb-2">
                        {level.title}
                      </h4>
                      <p className="font-mono text-sm tracking-wide text-brand-gold mb-6">
                        {level.subtitle} • {level.ageGroup}
                      </p>
                      
                      <div className="h-0.5 w-16 bg-brand-gold mb-6" />
                      
                      <p className="text-gray-300 text-sm leading-relaxed mb-6">
                        {level.fullDesc}
                      </p>
                    </div>

                    {/* Quick navigation and apply link */}
                    <div className="flex flex-wrap gap-4 pt-6 mt-6 border-t border-white/5">
                      <button
                        id={`bento-expanded-apply-${level.code}`}
                        onClick={() => onApplyForLevel(level.code)}
                        className="bg-brand-gold hover:bg-gold-hover text-brand-rich px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
                      >
                        Enroll Student to {level.subtitle.split('(')[0]}
                      </button>
                      <button
                        id="bento-expanded-close"
                        onClick={() => setActiveLevel(null)}
                        className="border border-white/20 text-white hover:text-brand-gold hover:border-brand-gold/40 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Minimize Specification
                      </button>
                    </div>
                  </div>

                  {/* Right Column (High-Contrast Curriculum Checklist) */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-brand-rich/40 p-6 sm:p-8 rounded-2xl border border-brand-royal/10">
                    
                    {/* Sub-grid Block 1: Academic Highlights */}
                    <div>
                      <h5 className="font-serif text-lg font-bold text-white mb-4 flex items-center space-x-2">
                        <BookMarked className="w-5 h-5 text-brand-gold" />
                        <span>Curriculum Blueprint</span>
                      </h5>
                      <ul className="space-y-3.5">
                        {level.curriculumHighlights.map((highlight, index) => (
                          <li key={index} className="flex items-start space-x-2.5 text-xs text-gray-300 leading-normal">
                            <CheckCircle2 className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Sub-grid Block 2: Specialized Laboratories & Spaces */}
                    <div className="border-t sm:border-t-0 sm:border-l sm:pl-6 border-brand-royal/20 pt-6 sm:pt-0">
                      <h5 className="font-serif text-lg font-bold text-white mb-4 flex items-center space-x-2">
                        <School className="w-5 h-5 text-brand-gold" />
                        <span>Facility Exposure</span>
                      </h5>
                      <ul className="space-y-3.5">
                        {level.facilityFocus.map((facility, index) => (
                          <li key={index} className="flex items-start space-x-2.5 text-xs text-gray-300 leading-normal">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold flex-shrink-0 mt-2" />
                            <span>{facility}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="bg-brand-navy p-4 rounded-xl border border-brand-royal/20 mt-6 flex items-center space-x-3">
                        <div className="p-1.5 bg-brand-gold/10 text-brand-gold rounded font-mono text-[9px] font-bold">
                          WCAG
                        </div>
                        <p className="text-[10px] text-gray-400 leading-normal">
                          Accessible labs and Braille/keyboard-mapped visual terminal environments.
                        </p>
                      </div>
                    </div>

                  </div>

                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
});

BentoGrid.displayName = 'BentoGrid';
export default BentoGrid;
