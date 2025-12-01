import React, { useState } from 'react';
import { JobCircular, JobCategory } from '../types';
import { addJobToFirebase, updateJobInFirebase, deleteJobFromFirebase } from '../services/firebaseService';
import { Plus, Edit, Trash2, X, Save, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

interface AdminDashboardProps {
  jobs: JobCircular[];
  onExit: () => void;
}

const initialFormState: Omit<JobCircular, 'id'> = {
  title: '',
  companyName: '',
  location: '',
  salaryRange: '',
  jobType: 'ফুল-টাইম',
  deadline: '',
  shortDescription: '',
  fullDescription: '',
  category: JobCategory.GOVT,
  educationalReq: '',
  experienceReq: '',
  sourceUrl: '',
  imageUrl: ''
};

const AdminDashboard: React.FC<AdminDashboardProps> = ({ jobs, onExit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentJobId, setCurrentJobId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<JobCircular, 'id'>>(initialFormState);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && currentJobId) {
        await updateJobInFirebase({ ...formData, id: currentJobId });
        showNotification('success', 'পোস্ট আপডেট করা হয়েছে!');
      } else {
        await addJobToFirebase(formData);
        showNotification('success', 'নতুন পোস্ট যুক্ত করা হয়েছে!');
      }
      resetForm();
    } catch (error) {
      console.error(error);
      showNotification('error', 'কোথাও সমস্যা হয়েছে, আবার চেষ্টা করুন।');
    }
  };

  const handleEdit = (job: JobCircular) => {
    setFormData({
      title: job.title,
      companyName: job.companyName,
      location: job.location,
      salaryRange: job.salaryRange,
      jobType: job.jobType,
      deadline: job.deadline,
      shortDescription: job.shortDescription,
      fullDescription: job.fullDescription,
      category: job.category,
      educationalReq: job.educationalReq,
      experienceReq: job.experienceReq,
      sourceUrl: job.sourceUrl || '',
      imageUrl: job.imageUrl || ''
    });
    setCurrentJobId(job.id);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে এই পোস্টটি ডিলিট করতে চান?')) {
      try {
        await deleteJobFromFirebase(id);
        showNotification('success', 'পোস্ট ডিলিট করা হয়েছে।');
      } catch (error) {
        showNotification('error', 'ডিলিট করা সম্ভব হয়নি।');
      }
    }
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setIsEditing(false);
    setCurrentJobId(null);
  };

  return (
    <div className="bg-gray-50 min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm">
        <div className="flex items-center gap-3">
            <button onClick={onExit} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ArrowLeft size={24} className="text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">অ্যাডমিন ড্যাশবোর্ড</h1>
        </div>
        <div className="text-sm text-gray-500 font-medium">
            মোট চাকরি: {jobs.length}
        </div>
      </div>

      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 text-white animate-in slide-in-from-top-5 ${notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
            {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            {notification.message}
        </div>
      )}

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Form Section */}
        <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        {isEditing ? <Edit size={18} /> : <Plus size={18} />}
                        {isEditing ? 'পোস্ট এডিট করুন' : 'নতুন পোস্ট যুক্ত করুন'}
                    </h2>
                    {isEditing && (
                        <button onClick={resetForm} className="text-xs text-red-500 hover:text-red-700 underline">
                            বাতিল করুন
                        </button>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Basic Info */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">পদের নাম</label>
                        <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="যেমন: সিনিয়র অফিসার" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">কোম্পানি/প্রতিষ্ঠান</label>
                        <input required type="text" value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="প্রতিষ্ঠানের নাম" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">ক্যাটাগরি</label>
                            <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as JobCategory})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none bg-white">
                                {Object.values(JobCategory).filter(c => c !== JobCategory.SAVED).map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">চাকরির ধরণ</label>
                            <select required value={formData.jobType} onChange={e => setFormData({...formData, jobType: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none bg-white">
                                <option value="ফুল-টাইম">ফুল-টাইম</option>
                                <option value="পার্ট-টাইম">পার্ট-টাইম</option>
                                <option value="চুক্তিভিত্তিক">চুক্তিভিত্তিক</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                         <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">বেতন</label>
                            <input required type="text" value={formData.salaryRange} onChange={e => setFormData({...formData, salaryRange: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="যেমন: ২০,০০০ - ৩০,০০০" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">ডেডলাইন</label>
                            <input required type="text" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="যেমন: ৩০ অক্টোবর ২০২৪" />
                        </div>
                    </div>

                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">লোকেশন</label>
                        <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="যেমন: ঢাকা, বাংলাদেশ" />
                    </div>

                    {/* Descriptions */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">সংক্ষিপ্ত বিবরণ (কার্ডে দেখাবে)</label>
                        <textarea required rows={2} value={formData.shortDescription} onChange={e => setFormData({...formData, shortDescription: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="২ লাইনে সারসংক্ষেপ..." />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">বিস্তারিত বিবরণ</label>
                        <textarea required rows={4} value={formData.fullDescription} onChange={e => setFormData({...formData, fullDescription: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="কাজের দায়িত্ব ও বিস্তারিত..." />
                    </div>

                    {/* Requirements */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">শিক্ষাগত যোগ্যতা</label>
                        <textarea required rows={2} value={formData.educationalReq} onChange={e => setFormData({...formData, educationalReq: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">অভিজ্ঞতা ও অন্যান্য</label>
                        <textarea required rows={2} value={formData.experienceReq} onChange={e => setFormData({...formData, experienceReq: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" />
                    </div>

                     {/* Links */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">ছবির লিংক (Image URL)</label>
                        <input type="text" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="https://..." />
                        <p className="text-[10px] text-gray-400 mt-1">ইমেজ হোস্টিং সাইট থেকে লিংক দিন</p>
                    </div>

                     <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">আবেদন লিংক / বিস্তারিত লিংক</label>
                        <input type="text" value={formData.sourceUrl} onChange={e => setFormData({...formData, sourceUrl: e.target.value})} className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="https://..." />
                    </div>

                    <button type="submit" className={`w-full py-2.5 rounded-lg text-white font-semibold shadow-md transition-all flex justify-center items-center gap-2 ${isEditing ? 'bg-orange-500 hover:bg-orange-600' : 'bg-teal-600 hover:bg-teal-700'}`}>
                        {isEditing ? <Save size={18} /> : <Plus size={18} />}
                        {isEditing ? 'পরিবর্তন সেভ করুন' : 'পোস্ট করুন'}
                    </button>
                </form>
            </div>
        </div>

        {/* List Section */}
        <div className="lg:col-span-2 space-y-4">
             <h2 className="text-lg font-bold text-gray-800 mb-4">সকল পোস্টের তালিকা</h2>
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {jobs.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        এখনো কোনো ডাটাবেসে চাকরি নেই। বাম পাশের ফর্ম ব্যবহার করে যোগ করুন।
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold">
                                    <th className="p-4">পদ ও কোম্পানি</th>
                                    <th className="p-4">ক্যাটাগরি</th>
                                    <th className="p-4">ডেডলাইন</th>
                                    <th className="p-4 text-right">অ্যাকশন</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {jobs.map((job) => (
                                    <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4">
                                            <div className="font-bold text-gray-800 text-sm">{job.title}</div>
                                            <div className="text-xs text-gray-500">{job.companyName}</div>
                                        </td>
                                        <td className="p-4">
                                            <span className="px-2 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-medium">
                                                {job.category}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-gray-600">{job.deadline}</td>
                                        <td className="p-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={() => handleEdit(job)} className="p-2 text-blue-600 bg-blue-50 rounded hover:bg-blue-100 transition-colors" title="এডিট">
                                                    <Edit size={16} />
                                                </button>
                                                <button onClick={() => handleDelete(job.id)} className="p-2 text-red-600 bg-red-50 rounded hover:bg-red-100 transition-colors" title="ডিলিট">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
             </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
