import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Menu, Search, Briefcase, X, Bell, TrendingUp } from 'lucide-react';
import { JobCircular } from '../types';

interface HeaderProps {
  toggleSidebar: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenAlerts: () => void;
  alertCount: number;
  jobs: JobCircular[];
}

const Header: React.FC<HeaderProps> = ({ 
  toggleSidebar, 
  searchQuery, 
  setSearchQuery, 
  onOpenAlerts, 
  alertCount,
  jobs 
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestions, setActiveSuggestions] = useState<string[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Extract unique search terms from jobs
  const allSearchTerms = useMemo(() => {
    const terms = new Set<string>();
    jobs.forEach(job => {
      if (job.title) terms.add(job.title);
      if (job.companyName) terms.add(job.companyName);
      if (job.location) terms.add(job.location);
    });
    return Array.from(terms);
  }, [jobs]);

  // Filter suggestions based on input
  useEffect(() => {
    if (!searchQuery.trim()) {
      setActiveSuggestions([]);
      return;
    }

    const normalizedQuery = searchQuery.toLowerCase();
    const filtered = allSearchTerms
      .filter(term => term.toLowerCase().includes(normalizedQuery))
      .slice(0, 6); // Limit to 6 suggestions

    setActiveSuggestions(filtered);
  }, [searchQuery, allSearchTerms]);

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSuggestion = (suggestion: string) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
  };

  const renderSuggestions = () => {
    if (!showSuggestions || activeSuggestions.length === 0) return null;

    return (
      <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
        {activeSuggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => handleSelectSuggestion(suggestion)}
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700 flex items-center gap-2 transition-colors"
            onMouseDown={(e) => e.preventDefault()} // Prevent blur before click
          >
            <TrendingUp size={14} className="text-gray-400" />
            {suggestion}
          </button>
        ))}
      </div>
    );
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm transition-all" ref={wrapperRef}>
      <div className="container mx-auto flex flex-col px-4 py-3 md:h-16 md:py-0 md:justify-center">
        
        <div className="flex justify-between items-center gap-4">
          {/* Left: Menu and Logo */}
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleSidebar} 
              className="p-2 -ml-2 rounded-md hover:bg-gray-100 text-gray-600 lg:hidden"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-2">
               <div className="bg-teal-600 p-1.5 rounded-lg text-white">
                  <Briefcase size={20} />
               </div>
               <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-700 to-teal-500 whitespace-nowrap">
                বিডি জবস
               </h1>
            </div>
          </div>

          {/* Center: Search Bar (Desktop) */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-6 relative">
            <div className="relative w-full">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="চাকরি খুঁজুন (পদ, কোম্পানি, বা অবস্থান)..." 
                className="w-full pl-10 pr-10 py-2 bg-gray-100 border-transparent focus:bg-white border focus:border-teal-500 rounded-full text-sm focus:outline-none transition-all"
                autoComplete="off"
              />
              <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
              {searchQuery && (
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setShowSuggestions(false);
                  }}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
              )}
              
              {/* Suggestions Dropdown (Desktop) */}
              {renderSuggestions()}
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <button 
              onClick={onOpenAlerts}
              className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              title="জব অ্যালার্ট সেট করুন"
            >
              <Bell size={20} />
              {alertCount > 0 && (
                <span className="absolute top-1.5 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              )}
            </button>
            
            <button className="hidden sm:block bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-teal-700 transition-colors shadow-md shadow-teal-200/50 shrink-0">
              লগ ইন
            </button>
          </div>
        </div>

        {/* Mobile Search Bar (Row 2) */}
        <div className="md:hidden mt-3 pb-1 relative">
          <div className="relative w-full">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="চাকরি খুঁজুন..." 
              className="w-full pl-10 pr-10 py-2.5 bg-gray-100 border-transparent focus:bg-white border focus:border-teal-500 rounded-lg text-sm focus:outline-none transition-all"
              autoComplete="off"
            />
            <Search size={16} className="absolute left-3 top-3 text-gray-400" />
            {searchQuery && (
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setShowSuggestions(false);
                }}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
            
            {/* Suggestions Dropdown (Mobile) */}
            {renderSuggestions()}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;