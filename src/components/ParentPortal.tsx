import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  BookOpen, 
  Calendar, 
  CreditCard, 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  ArrowRight,
  TrendingUp,
  FileCheck2,
  Clock
} from 'lucide-react';
import { portalStudents, studentGrades, studentAttendance, studentFees } from '../data';

export default function ParentPortal() {
  const [selectedStudent, setSelectedStudent] = useState(portalStudents[0]);
  const [activeSegment, setActiveSegment] = useState<'grades' | 'attendance' | 'fees' | 'advisories'>('grades');
  const [justifyOpen, setJustifyOpen] = useState(false);
  const [excuseText, setExcuseText] = useState('');
  const [excuseSuccess, setExcuseSuccess] = useState(false);
  const [paidStatus, setPaidStatus] = useState<Record<string, boolean>>({});

  const studentId = selectedStudent.admissionNo;
  const currentGrades = studentGrades[studentId] || [];
  const currentAttendance = studentAttendance[studentId] || [];
  const currentFees = studentFees[studentId] || [];

  const handlePayFee = (title: string, amount: number) => {
    setPaidStatus(prev => ({ ...prev, [title]: true }));
  };

  const handleExcuseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!excuseText.trim()) return;
    setExcuseSuccess(true);
    setTimeout(() => {
      setExcuseSuccess(false);
      setJustifyOpen(false);
      setExcuseText('');
    }, 2500);
  };

  return (
    <div id="parent-portal-dashboard" className="bg-brand-rich py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Banner with account greetings */}
        <div className="bg-brand-navy rounded-2xl p-6 sm:p-8 border border-brand-royal/20 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase font-bold block mb-1">
              Secure Parent Portal Gateway
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mb-2">
              Lovelace-Sterling Family Portal
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm">
              Welcome back, Dr. Julian Sterling. Monitor real-world evaluations, lesson plans, track attendance logs, and invoice modules.
            </p>
          </div>

          {/* Child Selector Toggles */}
          <div className="flex border border-brand-royal/30 p-1.5 rounded-xl bg-brand-rich">
            {portalStudents.map((stud) => (
              <button
                id={`child-toggle-${stud.admissionNo.replace(/\//g, '-')}`}
                key={stud.admissionNo}
                onClick={() => setSelectedStudent(stud)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  selectedStudent.admissionNo === stud.admissionNo
                    ? 'bg-brand-gold text-brand-rich shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {stud.name.split(' ')[0]} ({stud.gradeLevel.split(' (')[0]})
              </button>
            ))}
          </div>
        </div>

        {/* Layout Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Quick Profile Summary */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-brand-navy rounded-2xl p-6 border border-brand-royal/25 text-center relative overflow-hidden">
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-brand-gold/10 border border-brand-gold/20 text-[9px] font-mono font-bold text-brand-gold">
                ACTIVE
              </div>
              
              <div className="w-20 h-20 bg-brand-royal/30 rounded-full mx-auto mb-4 border-2 border-brand-gold flex items-center justify-center text-brand-gold text-2xl font-serif">
                {selectedStudent.name[0]}
              </div>

              <h3 className="font-serif text-lg font-bold text-white mb-1">
                {selectedStudent.name}
              </h3>
              <p className="font-mono text-xs text-brand-gold mb-4">
                ID: {selectedStudent.admissionNo}
              </p>

              <div className="w-full h-[1px] bg-brand-royal/20 my-4" />

              {/* Statistical Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-brand-rich/50 p-3 rounded-xl border border-brand-royal/15">
                  <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">
                    Current GPA
                  </span>
                  <div className="flex items-center justify-center space-x-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-sm font-serif font-extrabold text-white">
                      {selectedStudent.overallGpa.split(' /')[0]}
                    </span>
                    <span className="text-[10px] text-gray-400">/5.0</span>
                  </div>
                </div>

                <div className="bg-brand-rich/50 p-3 rounded-xl border border-brand-royal/15">
                  <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">
                    Attendance
                  </span>
                  <div className="flex items-center justify-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
                    <span className="text-sm font-serif font-extrabold text-white">
                      {selectedStudent.attendanceRate}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-brand-rich/40 p-4 rounded-xl border border-brand-royal/10 mt-4 text-left">
                <span className="block text-[10px] font-mono uppercase text-brand-gold font-bold mb-1">
                  Enrolled Section
                </span>
                <p className="text-xs text-gray-200 font-serif font-bold">
                  {selectedStudent.gradeLevel}
                </p>
                <p className="text-[10px] text-gray-400 mt-1">
                  Primary counseling assigned: LPA Academic Dean
                </p>
              </div>
            </div>

            {/* Quick action buttons */}
            <div className="bg-brand-navy rounded-2xl p-6 border border-brand-royal/25">
              <h4 className="font-serif text-sm font-bold text-white mb-4 flex items-center space-x-2">
                <Bell className="w-4 h-4 text-brand-gold" />
                <span>Urgent Advisories</span>
              </h4>
              
              <div className="space-y-3">
                <div className="bg-brand-rich/60 p-3 rounded-xl border-l-2 border-brand-gold text-left">
                  <span className="text-[9px] uppercase font-mono font-bold text-brand-gold block">
                    Financial Due
                  </span>
                  <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                    Term billing balances must be cleared prior to secondary exam launch.
                  </p>
                </div>

                <div className="bg-brand-rich/60 p-3 rounded-xl border border-brand-royal/15 text-left">
                  <span className="text-[9px] uppercase font-mono font-bold text-gray-400 block">
                    Campus Recess
                  </span>
                  <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                    Summer Recess starts June 26th. Student bus plans require update.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Portal Segments */}
          <div className="lg:col-span-8 bg-brand-navy rounded-2xl p-6 sm:p-8 border border-brand-royal/25">
            
            {/* Segment Controls */}
            <div className="flex border-b border-brand-royal/20 pb-4 mb-6 scrollbar-thin overflow-x-auto space-x-2">
              <button
                id="portal-tab-grades"
                onClick={() => setActiveSegment('grades')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  activeSegment === 'grades'
                    ? 'bg-brand-gold/10 text-brand-gold border-brand-gold/30'
                    : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                Academic Evaluations
              </button>

              <button
                id="portal-tab-attendance"
                onClick={() => setActiveSegment('attendance')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  activeSegment === 'attendance'
                    ? 'bg-brand-gold/10 text-brand-gold border-brand-gold/30'
                    : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                Attendance Reports
              </button>

              <button
                id="portal-tab-fees"
                onClick={() => setActiveSegment('fees')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  activeSegment === 'fees'
                    ? 'bg-brand-gold/10 text-brand-gold border-brand-gold/30'
                    : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                Invoices & Billings
              </button>
            </div>

            {/* Segment Contents */}
            <AnimatePresence mode="wait">
              {activeSegment === 'grades' && (
                <motion.div
                  id="portal-grades-scoller"
                  key="grades"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-serif text-lg font-bold text-white flex items-center space-x-2">
                      <BookOpen className="w-5 h-5 text-brand-gold" />
                      <span>Syllabus Evaluations</span>
                    </h4>
                    <span className="text-[10px] uppercase font-mono font-bold text-gray-400">
                      Term 3 Average
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-brand-royal/15">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-brand-rich text-gray-300 font-semibold tracking-wider font-mono">
                        <tr>
                          <th className="p-4">Subject Course</th>
                          <th className="p-4 text-center">Score</th>
                          <th className="p-4 text-center">GPA Grade</th>
                          <th className="p-4 hidden sm:table-cell">Academic Assessment Notes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-royal/10 text-gray-300">
                        {currentGrades.map((grade, idx) => (
                          <tr key={idx} className="hover:bg-brand-rich/35 transition-colors">
                            <td className="p-4 font-serif font-bold text-white">{grade.subject}</td>
                            <td className="p-4 text-center font-mono font-bold text-brand-gold">{grade.score}%</td>
                            <td className="p-4 text-center">
                              <span className="px-2.5 py-1 text-[10px] font-mono font-bold rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/15">
                                {grade.grade}
                              </span>
                            </td>
                            <td className="p-4 text-xs text-gray-400 hidden sm:table-cell leading-relaxed">{grade.remarks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 rounded-xl bg-brand-rich/40 border border-brand-royal/15 mt-6 flex items-start space-x-3">
                    <FileCheck2 className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-white">Dean Verification Stamp</p>
                      <p className="text-[11px] text-gray-400 leading-relaxed mt-1">
                        All evaluations are locked, cryptographically verified on our school security registries, and approved by LPA head directors as WCAG-compliant accessible evaluations.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSegment === 'attendance' && (
                <motion.div
                  id="portal-attendance-scroller"
                  key="attendance"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-serif text-lg font-bold text-white flex items-center space-x-2">
                      <Calendar className="w-5 h-5 text-brand-gold" />
                      <span>Presence & Punctuality Reports</span>
                    </h4>
                    
                    <button
                      id="parent-justify-btn"
                      onClick={() => setJustifyOpen(!justifyOpen)}
                      className="px-3.5 py-1.5 rounded-lg bg-brand-gold/10 text-brand-gold border border-brand-gold/25 text-xs font-semibold hover:bg-brand-gold hover:text-brand-rich transition-colors cursor-pointer"
                    >
                      File Excuse Note
                    </button>
                  </div>

                  {/* Submission slider drawer for Excuse Note */}
                  <AnimatePresence>
                    {justifyOpen && (
                      <motion.form
                        id="portal-excuse-form"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        onSubmit={handleExcuseSubmit}
                        className="p-4 bg-brand-rich rounded-xl border border-brand-gold/20 space-y-3 text-left overflow-hidden"
                      >
                        <h5 className="font-serif text-xs font-bold text-white uppercase tracking-wider">
                          Submit Authorized Medical/Travel Absence Note
                        </h5>
                        <div>
                          <label htmlFor="excuse-textarea" className="block text-[10px] text-gray-400 mb-1">Reason for Absence or Delay</label>
                          <textarea
                            id="excuse-textarea"
                            value={excuseText}
                            onChange={(e) => setExcuseText(e.target.value)}
                            placeholder="Please provide details regarding medical appointment or transport disruption..."
                            className="w-full bg-brand-navy border border-brand-royal/30 rounded-lg p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold/50"
                            rows={3}
                            required
                          />
                        </div>
                        <div className="flex justify-end space-x-2">
                          <button
                            id="excuse-cancel-btn"
                            type="button"
                            onClick={() => setJustifyOpen(false)}
                            className="px-3 py-1.5 text-xs text-gray-400 hover:text-white"
                          >
                            Cancel
                          </button>
                          <button
                            id="excuse-submit-btn"
                            type="submit"
                            className="px-4 py-1.5 bg-brand-gold text-brand-rich text-xs font-bold rounded-lg cursor-pointer hover:bg-gold-hover transition-colors"
                          >
                            Submit Note
                          </button>
                        </div>
                        {excuseSuccess && (
                          <div className="p-2 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-center text-xs">
                            Absence justification filed with Registrar office! Review completes within 24 Hrs.
                          </div>
                        )}
                      </motion.form>
                    )}
                  </AnimatePresence>

                  <div className="overflow-hidden rounded-xl border border-brand-royal/15">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-brand-rich text-gray-300 font-semibold tracking-wider font-mono">
                        <tr>
                          <th className="p-4">Report Date</th>
                          <th className="p-4">Attendance Status</th>
                          <th className="p-4">Registrar Logging Note</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-royal/10 text-gray-300">
                        {currentAttendance.map((rec, idx) => (
                          <tr key={idx} className="hover:bg-brand-rich/35 transition-colors">
                            <td className="p-4 font-mono font-bold text-white">{rec.date}</td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded border ${
                                rec.status === 'Present' 
                                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/15'
                                  : rec.status === 'Late'
                                  ? 'bg-amber-500/10 text-amber-300 border-amber-500/15'
                                  : 'bg-rose-500/10 text-rose-300 border-rose-500/15'
                              }`}>
                                {rec.status}
                              </span>
                            </td>
                            <td className="p-4 text-xs text-gray-400 leading-normal">{rec.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {activeSegment === 'fees' && (
                <motion.div
                  id="portal-fees-scroller"
                  key="fees"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="font-serif text-lg font-bold text-white flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-brand-gold" />
                    <span>LPA Centralized Billing Ledger</span>
                  </h4>

                  <div className="space-y-3">
                    {currentFees.map((fee, idx) => {
                      const isPaidLocal = paidStatus[fee.title] || fee.status === 'paid';
                      return (
                        <div 
                          key={idx}
                          className="bg-brand-rich/50 p-4 rounded-xl border border-brand-royal/15 flex items-center justify-between"
                        >
                          <div>
                            <span className="block text-xs font-serif font-bold text-white">{fee.title}</span>
                            <span className="block font-mono text-[10px] text-gray-400 mt-1">Due Date: {fee.dueDate}</span>
                          </div>

                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <span className="block text-sm font-mono font-bold text-white">${fee.amount}.00</span>
                              <span className={`inline-block font-mono text-[9px] font-bold uppercase ${
                                isPaidLocal ? 'text-emerald-400' : 'text-amber-400'
                              }`}>
                                {isPaidLocal ? 'Paid' : 'Pending'}
                              </span>
                            </div>

                            {!isPaidLocal ? (
                              <button
                                id={`pay-fee-btn-${idx}`}
                                onClick={() => handlePayFee(fee.title, fee.amount)}
                                className="px-3.5 py-1.5 bg-brand-gold text-brand-rich font-bold text-[10px] uppercase tracking-wider rounded border border-transparent hover:bg-gold-hover transition-colors cursor-pointer"
                              >
                                Pay Now
                              </button>
                            ) : (
                              <div className="p-1 text-emerald-400 bg-emerald-500/10 rounded-full border border-emerald-500/25">
                                <CheckCircle2 className="w-4 h-4" />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </div>
  );
}
