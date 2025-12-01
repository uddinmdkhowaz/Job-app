import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import JobCard from './components/JobCard';
import JobDetailsModal from './components/JobDetailsModal';
import JobAlertModal from './components/JobAlertModal';
import ChatBot from './components/ChatBot';
import AdBanner from './components/AdBanner';
import AdminDashboard from './components/AdminDashboard';
import { JobCategory, JobCircular, JobAlert } from './types';
import { subscribeToJobs } from './services/firebaseService';
import { Loader2, SearchX, MapPin, Filter, Bookmark, Briefcase } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<JobCategory>(JobCategory.GOVT);
  const [jobs, setJobs] = useState<JobCircular[]>([]);
  const [firebaseJobs, setFirebaseJobs] = useState<JobCircular[]>([]); // All jobs from Firebase
  const [loading, setLoading] = useState<boolean>(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [selectedJob, setSelectedJob] = useState<JobCircular | null>(null);
  const [locationFilter, setLocationFilter] = useState<string>('');
  const [jobTypeFilter, setJobTypeFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAlertModalOpen, setIsAlertModalOpen] = useState<boolean>(false);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  
  // Load saved jobs from localStorage
  const [savedJobs, setSavedJobs] = useState<JobCircular[]>(() => {
    try {
      const saved = localStorage.getItem('savedJobs');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Error parsing saved jobs", e);
      return [];
    }
  });

  // Load job alerts from localStorage
  const [jobAlerts, setJobAlerts] = useState<JobAlert[]>(() => {
    try {
      const alerts = localStorage.getItem('jobAlerts');
      return alerts ? JSON.parse(alerts) : [];
    } catch (e) {
      return [];
    }
  });

  // Keep track of notified job IDs to prevent duplicate notifications in the same session
  const notifiedJobIds = useRef<Set<string>>(new Set());

  // Save to localStorage whenever savedJobs changes
  useEffect(() => {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
  }, [savedJobs]);

  // Save alerts to localStorage
  useEffect(() => {
    localStorage.setItem('jobAlerts', JSON.stringify(jobAlerts));
  }, [jobAlerts]);

  // Subscribe to Firebase Data
  useEffect(() => {
    setLoading(true);
    const unsubscribe = subscribeToJobs((fetchedJobs) => {
        setFirebaseJobs(fetchedJobs);
        setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Filter jobs based on selected Category from Firebase Data
  useEffect(() => {
    setLocationFilter('');
    setJobTypeFilter('');
    setSearchQuery('');

    if (selectedCategory === JobCategory.SAVED) {
      setJobs(savedJobs);
    } else {
      // Filter the firebase jobs by category
      const categoryJobs = firebaseJobs.filter(job => job.category === selectedCategory);
      setJobs(categoryJobs);
    }
  }, [selectedCategory, firebaseJobs, savedJobs]);

  // Check for notifications when jobs update
  useEffect(() => {
    if (loading || firebaseJobs.length === 0 || jobAlerts.length === 0) return;
    
    if (!('Notification' in window) || Notification.permission !== 'granted') return;

    // Check against all firebase jobs
    firebaseJobs.forEach(job => {
      if (notifiedJobIds.current.has(job.id)) return;

      const isMatch = jobAlerts.some(alert => {
        const categoryMatch = !alert.category || alert.category === job.category;
        const keywordMatch = !alert.keyword || 
          job.title.toLowerCase().includes(alert.keyword.toLowerCase()) ||
          job.companyName.toLowerCase().includes(alert.keyword.toLowerCase());

        return categoryMatch && keywordMatch;
      });

      if (isMatch) {
        try {
          new Notification('নতুন চাকরির খবর!', {
            body: `${job.companyName} এ ${job.title} পদের জন্য নিয়োগ চলছে।`,
            icon: '/favicon.ico'
          });
          notifiedJobIds.current.add(job.id);
        } catch (e) {
          console.error("Notification failed", e);
        }
      }
    });
  }, [firebaseJobs, jobAlerts, loading]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleJobClick = (job: JobCircular) => {
    setSelectedJob(job);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
  };

  const toggleSaveJob = (e: React.MouseEvent | null, job: JobCircular) => {
    if (e) e.stopPropagation();
    
    const isAlreadySaved = savedJobs.some(saved => saved.id === job.id);
    
    if (isAlreadySaved) {
      setSavedJobs(prev => prev.filter(saved => saved.id !== job.id));
    } else {
      setSavedJobs(prev => [...prev, job]);
    }
  };

  const isJobSaved = (jobId: string) => {
    return savedJobs.some(job => job.id === jobId);
  };

  const handleAddAlert = (alert: JobAlert) => {
    setJobAlerts(prev => [...prev, alert]);
  };

  const handleRemoveAlert = (id: string) => {
    setJobAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  // Calculate unique filters based on CURRENT display jobs
  const uniqueLocations = Array.from(new Set(jobs.map(job => job.location))).filter(Boolean).sort();
  const uniqueJobTypes = Array.from(new Set(jobs.map(job => job.jobType))).filter(Boolean).sort();
  
  const filteredJobs = jobs.filter(job => {
    const matchesLocation = !locationFilter || job.location === locationFilter;
    const matchesJobType = !jobTypeFilter || job.jobType === jobTypeFilter;
    
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      job.title.toLowerCase().includes(query) ||
      job.companyName.toLowerCase().includes(query) ||
      job.location.toLowerCase().includes(query) ||
      job.shortDescription.toLowerCase().includes(query);

    return matchesLocation && matchesSearch && matchesJobType;
  });

  // Render Admin Dashboard if active
  if (isAdminMode) {
      return (
          <AdminDashboard 
            jobs={firebaseJobs} // Pass all jobs to admin
            onExit={() => setIsAdminMode(false)}
          />
      );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row font-sans">
      <title>{`${selectedCategory} | BD Job Circular 2024`}</title>
      <meta name="description" content={`বাংলাদেশে লেটেস্ট ${selectedCategory} এর চাকরির খবর দেখুন।`} />
      <link rel="canonical" href={window.location.href} />

      <Sidebar 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        onOpenAdmin={() => setIsAdminMode(true)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          toggleSidebar={toggleSidebar} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenAlerts={() => setIsAlertModalOpen(true)}
          alertCount={jobAlerts.length}
          jobs={firebaseJobs} // Pass all jobs to header for global search/autocomplete
        />

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto no-scrollbar relative">
          <div className="max-w-7xl mx-auto">
            
            {/* Main Content Header */}
            <div className="mb-6">
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    {selectedCategory === JobCategory.SAVED && <Bookmark className="text-teal-600" />}
                    {selectedCategory}
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    {loading 
                      ? 'ডাটাবেস চেক করা হচ্ছে...' 
                      : filteredJobs.length === jobs.length
                        ? `${filteredJobs.length} টি চাকরি পাওয়া গেছে`
                        : `ফিল্টার করা হয়েছে: ${filteredJobs.length} টি (মোট ${jobs.length})`
                    }
                  </p>
                </div>

                {/* Filters Row */}
                {!loading && jobs.length > 0 && (
                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* Location Filter */}
                    <div className="relative min-w-[180px]">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin size={16} className="text-gray-400" />
                      </div>
                      <select
                        value={locationFilter}
                        onChange={(e) => setLocationFilter(e.target.value)}
                        className="block w-full pl-9 pr-8 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent appearance-none cursor-pointer shadow-sm truncate"
                      >
                        <option value="">সকল অবস্থান</option>
                        {uniqueLocations.map(loc => (
                          <option key={loc} value={loc}>{loc}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
                         <Filter size={14} />
                      </div>
                    </div>

                    {/* Job Type Filter */}
                    <div className="relative min-w-[180px]">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Briefcase size={16} className="text-gray-400" />
                      </div>
                      <select
                        value={jobTypeFilter}
                        onChange={(e) => setJobTypeFilter(e.target.value)}
                        className="block w-full pl-9 pr-8 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent appearance-none cursor-pointer shadow-sm truncate"
                      >
                        <option value="">সকল চাকরির ধরণ</option>
                        {uniqueJobTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
                         <Filter size={14} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Ad Banner - Top of list */}
            <AdBanner slotId="5555555555" />

            {/* Content Area */}
            {loading ? (
              <div className="flex flex-col items-center justify-center h-96 space-y-4">
                <Loader2 size={48} className="animate-spin text-teal-600" />
                <p className="text-gray-500 animate-pulse">চাকরির তথ্য লোড হচ্ছে...</p>
              </div>
            ) : filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-20">
                {filteredJobs.map((job) => (
                  <JobCard 
                    key={job.id} 
                    job={job} 
                    onClick={handleJobClick}
                    isSaved={isJobSaved(job.id)}
                    onToggleSave={toggleSaveJob}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96 text-gray-400 space-y-4 bg-white rounded-xl border border-dashed border-gray-300 p-8">
                <div className="bg-gray-50 p-4 rounded-full">
                   <SearchX size={48} className="text-gray-400" />
                </div>
                <div className="text-center">
                    <h3 className="text-lg font-medium text-gray-600">কোনো চাকরি পাওয়া যায়নি</h3>
                    <p className="text-sm mt-1 max-w-md mx-auto">
                        {/* More specific messaging */}
                        {searchQuery
                            ? `"${searchQuery}" এর জন্য কোনো ফলাফল নেই।`
                            : (locationFilter || jobTypeFilter)
                              ? "নির্বাচিত ফিল্টারে চাকরি নেই।" 
                              : selectedCategory === JobCategory.SAVED 
                                ? "আপনি এখনো কোনো চাকরি সেভ করেননি।"
                                : "ডাটাবেসে এই ক্যাটাগরিতে এখনো কোনো পোস্ট নেই। অ্যাডমিন প্যানেল থেকে পোস্ট করুন।"}
                    </p>
                </div>
              </div>
            )}
          </div>
          
          <ChatBot />

        </main>
      </div>

      {/* Modals */}
      <JobDetailsModal 
        job={selectedJob} 
        onClose={handleCloseModal} 
        isSaved={selectedJob ? isJobSaved(selectedJob.id) : false}
        onToggleSave={(job) => toggleSaveJob(null, job)}
      />
      
      <JobAlertModal 
        isOpen={isAlertModalOpen}
        onClose={() => setIsAlertModalOpen(false)}
        alerts={jobAlerts}
        onAddAlert={handleAddAlert}
        onRemoveAlert={handleRemoveAlert}
      />
    </div>
  );
};

export default App;