import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  User, 
  Award, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  School,
  Lock,
  Contact2
} from 'lucide-react';
import { AcademicLevelCode, EnrollmentState } from '../types';

interface AdmissionWorkflowProps {
  initialLevelCode?: AcademicLevelCode;
}

export default function AdmissionWorkflow({ initialLevelCode }: AdmissionWorkflowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<EnrollmentState>({
    studentFirstName: '',
    studentLastName: '',
    dateOfBirth: '',
    gender: 'male',
    levelApplied: initialLevelCode || 'ss',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    residentialAddress: '',
    agreedToTerms: false,
    medicalConditions: '',
    previousSchool: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [appId, setAppId] = useState('');

  const updateField = (key: keyof EnrollmentState, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBackStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const executeSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentFirstName || !formData.studentLastName || !formData.parentEmail || !formData.parentName) {
      alert('Kindly complete primary essential fields prior to submitting.');
      return;
    }
    
    setIsSubmitting(true);
    setTimeout(() => {
      // Create random LPA serial ID
      const serial = `LPA-APP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setAppId(serial);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const academicLevelsSelections = [
    { code: 'kindergarten', label: 'Kindergarten (Early Development Suite)' },
    { code: 'primary', label: 'Primary Core Academic Block (Grades 1-6)' },
    { code: 'jss', label: 'Junior Secondary Leadership Block (JSS 1-3)' },
    { code: 'ss', label: 'Senior College Ivy Pre-Academy Block (SS 1-3)' }
  ];

  return (
    <div id="admission-workspace" className="bg-brand-rich py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-brand-navy rounded-3xl border border-brand-royal/20 overflow-hidden shadow-2xl relative">
        
        {/* Upper visual headers */}
        <div className="bg-brand-rich/70 p-6 sm:p-8 border-b border-brand-royal/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold font-bold block mb-1">
              Admission Hub
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Enrollment Registration Portal
            </h2>
            <p className="text-gray-400 text-xs mt-1">
              Lightsome Private Academy – Standard academic cohort intake 2026.
            </p>
          </div>

          <div className="flex items-center space-x-2 text-gray-400 text-[11px] font-mono bg-brand-navy p-2 rounded-lg border border-brand-royal/15">
            <Lock className="w-3.5 h-3.5 text-brand-gold" />
            <span>256-Bit Cryptographic Security</span>
          </div>
        </div>

        {/* STEP PROGRESS INDICATORS */}
        {!isSubmitted && (
          <div className="px-6 sm:px-8 pt-8 pb-4">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-brand-royal/25 index-0" />
              
              {/* Progress Bar fills */}
              <div 
                className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-brand-gold transition-all duration-300 index-0" 
                style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
              />

              {[
                { step: 1, label: 'Scholar Details', icon: User },
                { step: 2, label: 'Parent Details', icon: Contact2 },
                { step: 3, label: 'Covenants & Submit', icon: Award }
              ].map((item) => {
                const stepIconClass = currentStep >= item.step 
                  ? 'bg-brand-gold text-brand-rich border-brand-gold' 
                  : 'bg-brand-navy text-gray-500 border-brand-royal/30';
                
                return (
                  <div key={item.step} className="relative z-10 flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${stepIconClass}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] sm:text-xs font-serif font-bold mt-2 ${currentStep >= item.step ? 'text-brand-gold font-semibold' : 'text-gray-400'}`}>
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* FORM WORKSPACE PANEL */}
        <div className="p-6 sm:p-10">
          <AnimatePresence mode="wait">
            
            {/* Steps & Success Screens */}
            {isSubmitted ? (
              <motion.div
                id="admission-success-page"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs uppercase font-mono tracking-widest text-brand-gold font-bold block">
                    Submission Confirmed
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white">
                    Application Filed Successfully
                  </h3>
                  <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed">
                    Student dossier registered for {formData.studentFirstName} {formData.studentLastName}. Standard review duration is 48-72 business hours.
                  </p>
                </div>

                <div className="bg-brand-rich p-6 rounded-2xl border border-brand-royal/20 inline-block text-left max-w-md w-full">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] text-gray-400 font-mono">Reference Serial ID:</span>
                    <span className="text-xs font-mono font-bold text-brand-gold tracking-wider">{appId}</span>
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] text-gray-400 font-mono">Academic Block:</span>
                    <span className="text-xs font-serif text-white capitalize font-bold">{formData.levelApplied}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-400 font-mono">Communication Address:</span>
                    <span className="text-xs font-mono text-gray-300">{formData.parentEmail}</span>
                  </div>
                </div>

                <div>
                  <button
                    id="admission-register-another"
                    onClick={() => {
                      setFormData({
                        studentFirstName: '',
                        studentLastName: '',
                        dateOfBirth: '',
                        gender: 'male',
                        levelApplied: 'ss',
                        parentName: '',
                        parentEmail: '',
                        parentPhone: '',
                        residentialAddress: '',
                        agreedToTerms: false,
                        medicalConditions: '',
                        previousSchool: ''
                      });
                      setCurrentStep(1);
                      setIsSubmitted(false);
                    }}
                    className="bg-brand-gold hover:bg-gold-hover text-brand-rich px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Register Another Scholar
                  </button>
                </div>
              </motion.div>
            ) : isSubmitting ? (
              <motion.div
                id="admission-loading-page"
                key="submitting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 space-y-6"
              >
                <div className="w-16 h-16 border-4 border-brand-royal border-t-brand-gold rounded-full animate-spin mx-auto" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Transmitting Encrypted Records</h3>
                  <p className="text-gray-400 text-xs mt-1">Populating databases and generating secure credential signatures...</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                {/* STEP 1 FIELDS: Scholar information */}
                {currentStep === 1 && (
                  <form id="step-1-form" onSubmit={handleNextStep} className="space-y-6 text-left">
                    <h3 className="font-serif text-lg font-bold text-white border-b border-brand-royal/10 pb-2 mb-6">
                      Step 1: Scholar Demographic Credentials
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="student-first-name" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">First Name *</label>
                        <input
                          id="student-first-name"
                          type="text"
                          required
                          value={formData.studentFirstName}
                          onChange={(e) => updateField('studentFirstName', e.target.value)}
                          placeholder="e.g. John"
                          className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold/50"
                        />
                      </div>

                      <div>
                        <label htmlFor="student-last-name" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Last/Sur Name *</label>
                        <input
                          id="student-last-name"
                          type="text"
                          required
                          value={formData.studentLastName}
                          onChange={(e) => updateField('studentLastName', e.target.value)}
                          placeholder="e.g. Lovelace"
                          className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="student-dob" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Date Limit of Birth *</label>
                        <input
                          id="student-dob"
                          type="date"
                          required
                          value={formData.dateOfBirth}
                          onChange={(e) => updateField('dateOfBirth', e.target.value)}
                          className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="student-gender" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Identified Gender *</label>
                        <select
                          id="student-gender"
                          value={formData.gender}
                          onChange={(e) => updateField('gender', e.target.value)}
                          className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white focus:outline-none"
                        >
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="nonbinary">Non-binary</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="student-level" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Target Cohort Level applied for *</label>
                      <select
                        id="student-level"
                        value={formData.levelApplied}
                        onChange={(e) => updateField('levelApplied', e.target.value)}
                        className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-brand-gold focus:outline-none font-bold"
                      >
                        {academicLevelsSelections.map((sel) => (
                          <option key={sel.code} value={sel.code}>{sel.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-brand-royal/10">
                      <button
                        id="step-1-btn-next"
                        type="submit"
                        className="bg-brand-gold hover:bg-gold-hover text-brand-rich px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 cursor-pointer"
                      >
                        <span>Continue Parents Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                  </form>
                )}

                {/* STEP 2 FIELDS: Parent Profiling */}
                {currentStep === 2 && (
                  <form id="step-2-form" onSubmit={handleNextStep} className="space-y-6 text-left">
                    <h3 className="font-serif text-lg font-bold text-white border-b border-brand-royal/10 pb-2 mb-6">
                      Step 2: Authorized Parent / Guardian Identity
                    </h3>

                    <div>
                      <label htmlFor="parent-full-name" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Parent / Guardian Full Name *</label>
                      <input
                        id="parent-full-name"
                        type="text"
                        required
                        value={formData.parentName}
                        onChange={(e) => updateField('parentName', e.target.value)}
                        placeholder="e.g. Dr. Julian Sterling"
                        className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold/50"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="parent-email-input" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Primary Notification Email *</label>
                        <input
                          id="parent-email-input"
                          type="email"
                          required
                          value={formData.parentEmail}
                          onChange={(e) => updateField('parentEmail', e.target.value)}
                          placeholder="e.g. emmayobola@gmail.com"
                          className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="parent-phone-input" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Emergency Telephone No *</label>
                        <input
                          id="parent-phone-input"
                          type="tel"
                          required
                          value={formData.parentPhone}
                          onChange={(e) => updateField('parentPhone', e.target.value)}
                          placeholder="e.g. +1 (310) 902-8821"
                          className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="parent-address" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Residential Home Location Address *</label>
                      <input
                        id="parent-address"
                        type="text"
                        required
                        value={formData.residentialAddress}
                        onChange={(e) => updateField('residentialAddress', e.target.value)}
                        placeholder="e.g. 54 Academic Crescent, Boston MA"
                        className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white"
                      />
                    </div>

                    <div className="flex justify-between pt-4 border-t border-brand-royal/10">
                      <button
                        id="step-2-btn-back"
                        type="button"
                        onClick={handleBackStep}
                        className="text-gray-400 hover:text-white px-4 py-2 text-xs font-bold uppercase transition-colors flex items-center space-x-2"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Go Back</span>
                      </button>

                      <button
                        id="step-2-btn-next"
                        type="submit"
                        className="bg-brand-gold hover:bg-gold-hover text-brand-rich px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 cursor-pointer"
                      >
                        <span>Continue Declarations</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                  </form>
                )}

                {/* STEP 3 FIELDS: Verification & Code agreement */}
                {currentStep === 3 && (
                  <form id="step-3-form" onSubmit={executeSubmission} className="space-y-6 text-left">
                    <h3 className="font-serif text-lg font-bold text-white border-b border-brand-royal/10 pb-2 mb-6">
                      Step 3: Verification Credentials & Authorized Declarations
                    </h3>

                    <div>
                      <label htmlFor="previous-school" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Prior Educational Academy Attended (If Any)</label>
                      <input
                        id="previous-school"
                        type="text"
                        value={formData.previousSchool}
                        onChange={(e) => updateField('previousSchool', e.target.value)}
                        placeholder="e.g. Boston Montessori Academy"
                        className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="medical-conditions" className="block text-[11px] font-mono text-gray-300 mb-1.5 uppercase font-bold">Critical Allergies / Food Concerns / Medical Directives</label>
                      <textarea
                        id="medical-conditions"
                        value={formData.medicalConditions}
                        onChange={(e) => updateField('medicalConditions', e.target.value)}
                        placeholder="e.g. Peanut allergies; requires epinephrine pen on field. (Leave empty if none)"
                        className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl p-3 text-xs text-white"
                        rows={3.5}
                      />
                    </div>

                    <div className="p-4 bg-brand-rich/70 rounded-xl border border-brand-royal/15 flex items-start space-x-3">
                      <div className="mt-1">
                        <input
                          id="terms-check"
                          type="checkbox"
                          required
                          checked={formData.agreedToTerms}
                          onChange={(e) => updateField('agreedToTerms', e.target.checked)}
                          className="rounded border-brand-royal/40 bg-brand-navy text-brand-gold focus:ring-brand-gold w-4 h-4 cursor-pointer"
                        />
                      </div>
                      <label htmlFor="terms-check" className="text-xs text-gray-300 leading-normal cursor-pointer select-none">
                        * I hereby authorize Lightsome Private Academy registrars to review prior academic metrics. I verify that information supplied herein is fully factual and correct.
                      </label>
                    </div>

                    <div className="flex justify-between pt-4 border-t border-brand-royal/10">
                      <button
                        id="step-3-btn-back"
                        type="button"
                        onClick={handleBackStep}
                        className="text-gray-400 hover:text-white px-4 py-2 text-xs font-bold uppercase transition-colors flex items-center space-x-2"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Go Back</span>
                      </button>

                      <button
                        id="form-submit-all"
                        type="submit"
                        className="bg-brand-gold hover:bg-gold-hover text-brand-rich px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer shadow-lg shadow-brand-gold/10"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>File Dossier Securely</span>
                      </button>
                    </div>

                  </form>
                )}

              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
