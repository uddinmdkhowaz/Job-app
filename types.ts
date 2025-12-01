export enum JobCategory {
  SAVED = 'সেভ করা চাকরি',
  GOVT = 'সরকারি চাকরি',
  BANK = 'ব্যাংক জব',
  NGO = 'এনজিও',
  IT = 'আইটি ও সফটওয়্যার',
  PRIVATE = 'প্রাইভেট কোম্পানি',
  TEACHING = 'শিক্ষকতা',
  DEFENSE = 'ডিফেন্স/বাহিনী',
  MARKETING = 'মার্কেটিং ও সেলস',
  FREELANCE = 'ফ্রিল্যান্সিং',
  INTERNSHIP = 'ইন্টার্নশিপ'
}

export interface JobCircular {
  id: string;
  title: string;
  companyName: string;
  location: string;
  salaryRange: string;
  jobType: string;
  deadline: string;
  shortDescription: string;
  fullDescription: string;
  category: JobCategory;
  educationalReq: string;
  experienceReq: string;
  sourceUrl?: string;
  imageUrl?: string;
}

export interface JobAlert {
  id: string;
  keyword: string;
  category: string;
  createdAt: number;
}

export interface GeminiResponseSchema {
  jobs: Array<{
    title: string;
    companyName: string;
    location: string;
    salaryRange: string;
    jobType: string;
    deadline: string;
    shortDescription: string;
    fullDescription: string;
    educationalReq: string;
    experienceReq: string;
  }>;
}