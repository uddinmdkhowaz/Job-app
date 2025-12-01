import React from 'react';
import { JobCircular } from '../types';
import { MapPin, Calendar, Banknote, Building, Bookmark, Clock } from 'lucide-react';

interface JobCardProps {
  job: JobCircular;
  onClick: (job: JobCircular) => void;
  isSaved: boolean;
  onToggleSave: (e: React.MouseEvent, job: JobCircular) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onClick, isSaved, onToggleSave }) => {
  return (
    <div 
      onClick={() => onClick(job)}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow cursor-pointer group relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-teal-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
      
      <div className="flex flex-col h-full justify-between">
        <div>
            <div className="flex justify-between items-start mb-2">
                <div className="flex flex-wrap gap-1">
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-teal-50 text-teal-700 rounded-full">
                  {job.category}
                  </span>
                  {job.jobType && (
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                      {job.jobType}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  {/* Simulated 'New' badge */}
                  {Math.random() > 0.5 && (
                      <span className="inline-block px-2 py-1 text-[10px] font-bold bg-red-50 text-red-600 rounded-full border border-red-100">
                          নতুন
                      </span>
                  )}
                  
                  <button 
                    onClick={(e) => onToggleSave(e, job)}
                    className={`p-1.5 rounded-full transition-colors ${isSaved ? 'bg-teal-100 text-teal-600' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'}`}
                    title={isSaved ? "সেভ তালিকা থেকে সরান" : "চাকরি সেভ করুন"}
                  >
                    <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
                  </button>
                </div>
            </div>
          
          <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-teal-700 transition-colors line-clamp-2">
            {job.title}
          </h3>
          
          <div className="flex items-center gap-2 text-gray-600 mb-3 text-sm">
            <Building size={16} className="text-gray-400" />
            <span className="font-medium">{job.companyName}</span>
          </div>

          <p className="text-gray-500 text-sm mb-4 line-clamp-2">
            {job.shortDescription}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-y-2 text-xs md:text-sm text-gray-500 border-t border-gray-100 pt-3">
          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-teal-500" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Banknote size={14} className="text-teal-500" />
            <span>{job.salaryRange}</span>
          </div>
          <div className="flex items-center gap-1.5 col-span-2 text-red-500 font-medium">
            <Calendar size={14} />
            <span>ডেডলাইন: {job.deadline}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;