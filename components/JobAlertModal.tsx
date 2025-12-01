import React, { useState } from 'react';
import { JobCategory, JobAlert } from '../types';
import { X, Bell, Trash2, Plus, AlertCircle } from 'lucide-react';

interface JobAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  alerts: JobAlert[];
  onAddAlert: (alert: JobAlert) => void;
  onRemoveAlert: (id: string) => void;
}

const JobAlertModal: React.FC<JobAlertModalProps> = ({ 
  isOpen, 
  onClose, 
  alerts, 
  onAddAlert, 
  onRemoveAlert 
}) => {
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [permissionStatus, setPermissionStatus] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );

  if (!isOpen) return null;

  const handleRequestPermission = async () => {
    if (!('Notification' in window)) {
      alert('আপনার ব্রাউজার নোটিফিকেশন সমর্থন করে না।');
      return;
    }
    const permission = await Notification.requestPermission();
    setPermissionStatus(permission);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (permissionStatus !== 'granted') {
      handleRequestPermission();
      return;
    }

    if (!keyword && !selectedCategory) return;

    const newAlert: JobAlert = {
      id: Date.now().toString(),
      keyword: keyword.trim(),
      category: selectedCategory,
      createdAt: Date.now()
    };

    onAddAlert(newAlert);
    setKeyword('');
    setSelectedCategory('');
  };

  // Filter out SAVED category for alert selection
  const availableCategories = Object.values(JobCategory).filter(c => c !== JobCategory.SAVED);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm">
      <div 
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-teal-50">
          <div className="flex items-center gap-2 text-teal-800">
            <Bell size={20} />
            <h2 className="text-lg font-bold">চাকরির অ্যালার্ট</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 bg-white rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          {/* Permission Warning */}
          {permissionStatus !== 'granted' && (
            <div className="mb-6 p-3 bg-yellow-50 border border-yellow-100 rounded-lg flex items-start gap-3 text-sm text-yellow-700">
              <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">নোটিফিকেশন অনুমতি প্রয়োজন</p>
                <p className="text-xs mt-1">নতুন চাকরির খবর পেতে দয়া করে ব্রাউজার নোটিফিকেশন চালু করুন।</p>
                <button 
                  onClick={handleRequestPermission}
                  className="mt-2 text-xs bg-yellow-200 hover:bg-yellow-300 px-3 py-1.5 rounded font-medium transition-colors"
                >
                  অনুমতি দিন
                </button>
              </div>
            </div>
          )}

          {/* Add Alert Form */}
          <form onSubmit={handleSubmit} className="mb-6 space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">কিউওয়ার্ড (ঐচ্ছিক)</label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="যেমন: ম্যানেজার, জাভা, একাউন্টস..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">ক্যাটাগরি (ঐচ্ছিক)</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none bg-white cursor-pointer"
              >
                <option value="">সকল ক্যাটাগরি</option>
                {availableCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={!keyword && !selectedCategory}
              className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus size={16} />
              অ্যালার্ট সেট করুন
            </button>
          </form>

          {/* Active Alerts List */}
          <div>
            <h3 className="text-sm font-bold text-gray-700 mb-3">আপনার সাবস্ক্রিপশন সমূহ</h3>
            {alerts.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-4 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                কোনো অ্যালার্ট সেট করা নেই
              </p>
            ) : (
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
                {alerts.map(alert => (
                  <div key={alert.id} className="flex justify-between items-center p-3 bg-white border border-gray-100 rounded-lg shadow-sm group">
                    <div className="flex flex-col">
                      {alert.keyword && <span className="text-sm font-medium text-gray-800">"{alert.keyword}"</span>}
                      {alert.category && (
                        <span className={`text-xs text-teal-600 ${!alert.keyword ? 'text-sm font-medium' : ''}`}>
                          {alert.category}
                        </span>
                      )}
                      {!alert.keyword && !alert.category && <span className="text-sm text-gray-500">সকল চাকরি</span>}
                    </div>
                    <button
                      onClick={() => onRemoveAlert(alert.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                      title="মুছে ফেলুন"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobAlertModal;