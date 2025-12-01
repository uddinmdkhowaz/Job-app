import React, { useState } from 'react';
import { JobCircular } from '../types';
import { X, MapPin, Calendar, Banknote, GraduationCap, Briefcase, ExternalLink, Bookmark, Clock, AlignLeft, CheckCircle, Image as ImageIcon, ZoomIn, Loader2 } from 'lucide-react';

interface JobDetailsModalProps {
  job: JobCircular | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (job: JobCircular) => void;
}

const JobDetailsModal: React.FC<JobDetailsModalProps> = ({ job, onClose, isSaved, onToggleSave }) => {
  const [activeTab, setActiveTab] = useState<'description' | 'requirements'>('description');
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [isZoomImageLoading, setIsZoomImageLoading] = useState(true);

  if (!job) return null;

  return (
    <>
      {/* React 19 Native Metadata */}
      <title>{`${job.title} - ${job.companyName} | BD Job Circular`}</title>
      <meta name="description" content={`${job.companyName} is hiring for ${job.title}. Location: ${job.location}. Salary: ${job.salaryRange}. Apply now via BD Job Circular.`} />
      <meta property="og:title" content={`${job.title} at ${job.companyName}`} />
      <meta property="og:description" content={job.shortDescription} />
      {job.imageUrl && <meta property="og:image" content={job.imageUrl} />}

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm">
        <div 
          className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header - Fixed */}
          <div className="flex-none p-6 border-b border-gray-100 bg-white z-10">
             <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                   <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-700 text-xs font-semibold">
                     {job.category}
                   </span>
                   {job.jobType && (
                     <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                       {job.jobType}
                     </span>
                   )}
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onToggleSave(job)}
                    className={`p-2 rounded-full border transition-colors ${isSaved ? 'bg-teal-50 border-teal-200 text-teal-600' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                    title={isSaved ? "সেভ তালিকা থেকে সরান" : "চাকরি সেভ করুন"}
                  >
                      <Bookmark size={20} fill={isSaved ? "currentColor" : "none"} />
                  </button>
                  <button 
                      onClick={onClose}
                      className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  >
                      <X size={20} />
                  </button>
                </div>
             </div>
             
             <h2 className="text-xl md:text-2xl font-bold text-gray-800 leading-tight">{job.title}</h2>
             <p className="text-teal-600 font-medium mt-1 flex items-center gap-1">
               {job.companyName}
             </p>
          </div>

          {/* Body - Scrollable */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="p-6 space-y-6">
              
              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <Banknote size={14} /> বেতন
                  </div>
                  <span className="font-semibold text-sm text-gray-800">{job.salaryRange}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <MapPin size={14} /> অবস্থান
                  </div>
                  <span className="font-semibold text-sm text-gray-800">{job.location}</span>
                </div>
                 <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <Clock size={14} /> ধরণ
                  </div>
                  <span className="font-semibold text-sm text-gray-800">{job.jobType || 'N/A'}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <Calendar size={14} /> ডেডলাইন
                  </div>
                  <span className="font-semibold text-sm text-red-600">{job.deadline}</span>
                </div>
              </div>

              {/* Tabs Navigation */}
              <div className="border-b border-gray-200">
                <div className="flex gap-6">
                  <button
                    onClick={() => setActiveTab('description')}
                    className={`pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                      activeTab === 'description'
                        ? 'border-teal-600 text-teal-700'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <AlignLeft size={18} />
                    কাজের বিবরণ
                  </button>
                  <button
                    onClick={() => setActiveTab('requirements')}
                    className={`pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                      activeTab === 'requirements'
                        ? 'border-teal-600 text-teal-700'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <CheckCircle size={18} />
                    যোগ্যতা ও অভিজ্ঞতা
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="min-h-[200px]">
                {activeTab === 'description' ? (
                   <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-6">
                     <p className="text-gray-600 leading-relaxed whitespace-pre-line text-sm md:text-base">
                       {job.fullDescription}
                     </p>

                     {/* Job Image Section */}
                     {job.imageUrl && (
                        <div className="mt-6 border-t border-gray-100 pt-6">
                          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <ImageIcon size={18} className="text-teal-600" />
                            অফিসিয়াল সার্কুলার
                          </h3>
                          <div 
                            className="group relative rounded-xl overflow-hidden border border-gray-200 cursor-zoom-in bg-gray-50"
                            onClick={() => {
                                setIsZoomImageLoading(true);
                                setIsImageZoomed(true);
                            }}
                          >
                            <img 
                              src={job.imageUrl} 
                              alt="Job Circular Document" 
                              className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-500"
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                              <span className="bg-black/75 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all">
                                <ZoomIn size={16} /> জুম করুন
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-gray-400 mt-2 text-center italic">
                            বিস্তারিত দেখতে ছবিতে ক্লিক করুন
                          </p>
                        </div>
                     )}
                   </div>
                ) : (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div>
                      <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <GraduationCap size={18} className="text-teal-600" />
                        শিক্ষাগত যোগ্যতা
                      </h3>
                      <div className="p-4 bg-teal-50/50 rounded-lg border border-teal-100 text-gray-700 text-sm leading-relaxed">
                        {job.educationalReq}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Briefcase size={18} className="text-teal-600" />
                        অভিজ্ঞতা ও অন্যান্য
                      </h3>
                      <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-100 text-gray-700 text-sm leading-relaxed">
                        {job.experienceReq}
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Footer - Fixed */}
          <div className="flex-none p-4 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row gap-3 justify-end z-10">
             <button 
              onClick={onClose}
              className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-white transition-colors w-full sm:w-auto"
            >
              বন্ধ করুন
            </button>
            <a 
              href={job.sourceUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-lg bg-teal-600 text-white font-medium hover:bg-teal-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-teal-200 w-full sm:w-auto"
            >
              বিস্তারিত ও আবেদন <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Image Zoom Modal (Lightbox) */}
      {isImageZoomed && job.imageUrl && (
        <div 
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-200"
          onClick={() => setIsImageZoomed(false)}
        >
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <button 
              className="absolute top-4 right-4 p-3 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-all z-50"
              onClick={(e) => {
                e.stopPropagation();
                setIsImageZoomed(false);
              }}
            >
              <X size={32} />
            </button>
            
            {isZoomImageLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none">
                    <Loader2 className="w-12 h-12 text-teal-500 animate-spin" />
                </div>
            )}
            
            <img 
              src={job.imageUrl} 
              alt="Full Job Circular" 
              onLoad={() => setIsZoomImageLoading(false)}
              className={`max-w-full max-h-full object-contain shadow-2xl rounded-md transition-opacity duration-500 ${isZoomImageLoading ? 'opacity-0' : 'opacity-100'}`}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image itself
            />
            
            {!isZoomImageLoading && (
                <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none animate-in fade-in slide-in-from-bottom-2 duration-500">
                <span className="inline-block bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                    জুম আউট করতে যেকোনো জায়গায় ক্লিক করুন
                </span>
                </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default JobDetailsModal;