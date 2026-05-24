import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Search, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  Check, 
  Download,
  BookOpen,
  Trophy,
  Coffee,
  BookmarkPlus
} from 'lucide-react';
import { calendarEvents } from '../data';
import { CalendarEvent, EventCategory } from '../types';

export default function InteractiveCalendar() {
  const [events, setEvents] = useState<CalendarEvent[]>(calendarEvents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('all');
  const [addedEvents, setAddedEvents] = useState<Record<string, boolean>>({});

  const handleAddCalendarSync = (id: string) => {
    setAddedEvents(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedEvents(prev => ({ ...prev, [id]: false }));
    }, 3000);
  };

  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'academic':
        return {
          bg: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300',
          icon: BookOpen
        };
      case 'exam':
        return {
          bg: 'bg-rose-500/10 border-rose-500/20 text-rose-300',
          icon: AlertTriangle
        };
      case 'holiday':
        return {
          bg: 'bg-amber-500/10 border-amber-500/20 text-amber-300',
          icon: Coffee
        };
      case 'community':
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300',
          icon: Trophy
        };
      default:
        return {
          bg: 'bg-gray-500/10 border-gray-500/20 text-gray-300',
          icon: Calendar
        };
    }
  };

  const filteredEvents = events.filter(ev => {
    const matchesSearch = ev.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ev.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (ev.location && ev.location.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || ev.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div id="calendar-explorer-section" className="bg-brand-rich py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-gold font-bold block mb-3">
            LPA Scheduling Hub
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            Academic Calendar & Events
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-gold to-amber-500 mx-auto mb-6" />
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Stay aligned with examinations cycles, thesis submissions, parent advisory forums, and athletic tournaments. Filter schedules below to parse essential dates.
          </p>
        </div>

        {/* Input & Filters Panel */}
        <div className="bg-brand-navy rounded-2xl p-6 border border-brand-royal/20 mb-8 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-6">
          
          {/* Keyword Search field */}
          <div id="calendar-search-slot" className="relative flex-grow max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              id="calendar-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords (e.g. Mid-term, exam, sports)..."
              className="w-full bg-brand-rich border border-brand-royal/30 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold/50 transition-colors"
            />
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap gap-2">
            {([
              { id: 'all', title: 'All Schedules' },
              { id: 'academic', title: 'Academic' },
              { id: 'exam', title: 'Examinations' },
              { id: 'holiday', title: 'Holidays' },
              { id: 'community', title: 'Community Events' }
            ] as const).map(cat => (
              <button
                id={`filter-calendar-btn-${cat.id}`}
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${
                  selectedCategory === cat.id
                    ? 'bg-brand-gold text-brand-rich border-brand-gold/20 shadow-md'
                    : 'bg-brand-rich hover:bg-brand-navy-light text-gray-300 border-white/5 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

        </div>

        {/* Calendar Events Listing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((ev) => {
                const isUrgent = ev.urgent;
                const { bg, icon: IconSymbol } = getCategoryTheme(ev.category);
                const hasBeenAdded = addedEvents[ev.id];

                // Parse human date
                const dateParts = ev.date.split('-');
                const jsDate = new Date(parseInt(dateParts[0]), parseInt(dateParts[1]) - 1, parseInt(dateParts[2]));
                const dayStr = jsDate.toLocaleDateString(undefined, { day: '2-digit' });
                const monthStr = jsDate.toLocaleDateString(undefined, { month: 'short' });

                return (
                  <motion.div
                    id={`calendar-event-card-${ev.id}`}
                    key={ev.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`rounded-2xl p-6 border-2 transition-all duration-300 ${
                      isUrgent 
                        ? 'bg-gradient-to-br from-brand-navy to-rose-950/20 border-rose-500/40 hover:border-rose-500/70 shadow-lg shadow-rose-950/10' 
                        : 'bg-brand-navy border-brand-royal/10 hover:border-brand-gold/20 hover:bg-brand-navy/85'
                    } flex gap-5`}
                  >
                    
                    {/* Visual Callout block for Date */}
                    <div className="flex-shrink-0 flex flex-col justify-center items-center w-16 h-20 bg-brand-rich rounded-xl border border-brand-royal/15 shadow text-center">
                      <span className="block font-serif text-3xl font-extrabold text-white leading-none mb-1">
                        {dayStr}
                      </span>
                      <span className="block font-mono text-[9px] uppercase tracking-wider text-brand-gold font-bold leading-none">
                        {monthStr}
                      </span>
                    </div>

                    {/* Metadata block right */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        
                        {/* Top line category details */}
                        <div className="flex items-center justify-between mb-2">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${bg}`}>
                            <IconSymbol className="w-3 h-3" />
                            <span>{ev.category}</span>
                          </span>

                          {isUrgent && (
                            <span className="text-[10px] uppercase font-mono font-bold text-rose-400 flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span>Urgent Task</span>
                            </span>
                          )}
                        </div>

                        <h3 className="font-serif text-lg font-bold text-white mb-2 leading-tight">
                          {ev.title}
                        </h3>

                        <p className="text-gray-400 text-xs leading-relaxed mb-4">
                          {ev.desc}
                        </p>

                      </div>

                      <div className="pt-3 border-t border-brand-royal/10 flex flex-wrap gap-x-4 gap-y-2 justify-between items-center text-xs text-gray-300">
                        <div className="flex flex-wrap gap-4 font-mono text-[11px] text-gray-400">
                          {ev.time && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-brand-gold" />
                              <span>{ev.time}</span>
                            </span>
                          )}
                          {ev.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                              <span>{ev.location}</span>
                            </span>
                          )}
                        </div>

                        {/* Interactive addition trigger */}
                        <button
                          id={`sync-device-btn-${ev.id}`}
                          onClick={() => handleAddCalendarSync(ev.id)}
                          className={`flex items-center justify-center p-1.5 rounded-lg border text-xs cursor-pointer ${
                            hasBeenAdded 
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                              : 'bg-brand-rich text-gray-400 border-brand-royal/15 hover:text-brand-gold hover:border-brand-gold'
                          }`}
                          title="Sync date alert to device calendars"
                        >
                          {hasBeenAdded ? (
                            <span className="flex items-center gap-1 text-[10px] font-bold">
                              <Check className="w-3.5 h-3.5" />
                              Synced
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-[10px] font-bold">
                              <BookmarkPlus className="w-3.5 h-3.5" />
                              Add
                            </span>
                          )}
                        </button>

                      </div>

                    </div>

                  </motion.div>
                );
              })
            ) : (
              <div className="col-span-1 md:col-span-2 text-center py-16 bg-brand-navy rounded-2xl border border-brand-royal/15">
                <span className="block text-2xl font-serif text-gray-300 mb-2">No Matching Schedules Found</span>
                <p className="text-gray-400 text-xs">Clear keyword inputs or select 'All Schedules' platform tabs to restore views.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
