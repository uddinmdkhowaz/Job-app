import React from 'react';
import { JobCategory } from '../types';
import { 
  Briefcase, 
  Building2, 
  GraduationCap, 
  Landmark, 
  Monitor, 
  Shield, 
  Users,
  Menu,
  Bookmark,
  Settings,
  Laptop,
  BookOpen,
  Megaphone
} from 'lucide-react';
import AdBanner from './AdBanner';

interface SidebarProps {
  selectedCategory: JobCategory;
  onSelectCategory: (category: JobCategory) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
  onOpenAdmin: () => void;
}

const getIcon = (category: JobCategory) => {
  switch (category) {
    case JobCategory.SAVED: return <Bookmark size={20} />;
    case JobCategory.GOVT: return <Landmark size={20} />;
    case JobCategory.BANK: return <Briefcase size={20} />;
    case JobCategory.IT: return <Monitor size={20} />;
    case JobCategory.NGO: return <Users size={20} />;
    case JobCategory.TEACHING: return <GraduationCap size={20} />;
    case JobCategory.PRIVATE: return <Building2 size={20} />;
    case JobCategory.DEFENSE: return <Shield size={20} />;
    case JobCategory.MARKETING: return <Megaphone size={20} />;
    case JobCategory.FREELANCE: return <Laptop size={20} />;
    case JobCategory.INTERNSHIP: return <BookOpen size={20} />;
    default: return <Briefcase size={20} />;
  }
};

const Sidebar: React.FC<SidebarProps> = ({ selectedCategory, onSelectCategory, isOpen, toggleSidebar, onOpenAdmin }) => {
  
  // Separate regular categories from special ones
  const regularCategories = Object.values(JobCategory).filter(c => c !== JobCategory.SAVED);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 z-30 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:h-[calc(100vh-64px)] lg:overflow-y-auto
      `}>
        <div className="p-4 border-b border-gray-100 lg:hidden flex justify-between items-center flex-none">
          <span className="font-bold text-lg text-teal-700">মেনু</span>
          <button onClick={toggleSidebar} className="p-2 rounded-md hover:bg-gray-100">
            <Menu size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          {/* Saved Jobs Section */}
          <button
              onClick={() => {
                onSelectCategory(JobCategory.SAVED);
                if (window.innerWidth < 1024) toggleSidebar();
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 mb-4
                ${selectedCategory === JobCategory.SAVED 
                  ? 'bg-teal-50 text-teal-700 border-l-4 border-teal-600 font-semibold shadow-sm' 
                  : 'text-gray-700 hover:bg-gray-100 font-medium'}
              `}
            >
              {getIcon(JobCategory.SAVED)}
              <span className="text-sm md:text-base">{JobCategory.SAVED}</span>
          </button>

          <div className="px-4 pb-2">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">ক্যাটাগরি সমূহ</p>
          </div>

          {regularCategories.map((category) => (
            <button
              key={category}
              onClick={() => {
                onSelectCategory(category);
                if (window.innerWidth < 1024) toggleSidebar();
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors duration-200
                ${selectedCategory === category 
                  ? 'bg-teal-50 text-teal-700 border-l-4 border-teal-600 font-semibold shadow-sm' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-teal-600'}
              `}
            >
              {getIcon(category)}
              <span className="text-sm md:text-base">{category}</span>
            </button>
          ))}
        </nav>
        
        <div className="mt-auto p-4 border-t border-gray-100 flex-none space-y-4">
          
          {/* Admin Button */}
          <button 
            onClick={() => {
                onOpenAdmin();
                if (window.innerWidth < 1024) toggleSidebar();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-900 transition-colors shadow-md"
          >
            <Settings size={16} />
            অ্যাডমিন প্যানেল
          </button>

          {/* Ad Unit for Sidebar */}
          <AdBanner slotId="9876543210" className="!my-0" />

          <div className="bg-teal-50 p-3 rounded-lg text-center">
             <p className="text-xs text-teal-800 font-medium">কোনো নির্দিষ্ট চাকরির খোঁজ করছেন?</p>
             <p className="text-[10px] text-gray-500 mt-1">আমাদের এআই সিস্টেম আপনার জন্য সেরা চাকরির খবর খুঁজে আনবে।</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;