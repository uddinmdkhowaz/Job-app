import { GoogleGenAI, Type, Chat } from "@google/genai";
import { JobCategory, JobCircular } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Cache mechanism to prevent excessive API calls during a session
const jobCache: Record<string, JobCircular[]> = {};

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: "You are a helpful job assistant for 'BD Job Circular'. You help users find jobs, give career advice, and answer questions about the job market in Bangladesh. Answer in Bengali (Bangla). Keep answers concise, friendly, and helpful.",
    },
  });
};

export const fetchJobsByCategory = async (category: JobCategory): Promise<JobCircular[]> => {
  if (jobCache[category]) {
    return jobCache[category];
  }

  try {
    const model = 'gemini-2.5-flash';
    
    const prompt = `Generate a list of 6 realistic and currently relevant ${category} (Job Category) job circulars for Bangladesh context. 
    The content must be in Bengali (Bangla). 
    Ensure the companies are well-known or realistic entities in Bangladesh.
    Dates should be future dates from today (assuming today is current date).
    Include the job type (e.g., Full-time, Part-time, Contractual).`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            jobs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Job Position Title in Bangla" },
                  companyName: { type: Type.STRING, description: "Company Name in Bangla" },
                  location: { type: Type.STRING, description: "Location in Bangladesh" },
                  salaryRange: { type: Type.STRING, description: "Salary range in BDT or 'Negotiable'" },
                  jobType: { type: Type.STRING, description: "Job Type (e.g., 'ফুল-টাইম', 'পার্ট-টাইম', 'চুক্তিভিত্তিক')" },
                  deadline: { type: Type.STRING, description: "Application deadline (YYYY-MM-DD)" },
                  shortDescription: { type: Type.STRING, description: "A 1-sentence summary" },
                  fullDescription: { type: Type.STRING, description: "A detailed description (3-4 sentences) including responsibilities" },
                  educationalReq: { type: Type.STRING, description: "Educational Qualification requirements" },
                  experienceReq: { type: Type.STRING, description: "Experience requirements" }
                },
                required: ["title", "companyName", "location", "salaryRange", "jobType", "deadline", "shortDescription", "fullDescription", "educationalReq", "experienceReq"]
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No data received from Gemini");
    }

    const parsedData = JSON.parse(text);
    
    const jobs: JobCircular[] = parsedData.jobs.map((job: any, index: number) => ({
      id: `${category}-${index}-${Date.now()}`,
      category,
      ...job,
      // Generate a simulated Circular Image URL (Placeholder)
      imageUrl: `https://placehold.co/600x800/f0fdfa/0f766e/png?text=${encodeURIComponent(job.companyName.substring(0, 20))}\nCircular&font=roboto`,
      // Generate a simulated Google Search link for the job since we can't scrape real URLs reliably without a backend crawler
      sourceUrl: `https://www.google.com/search?q=${encodeURIComponent(`${job.companyName} ${job.title} circular Bangladesh`)}`
    }));

    jobCache[category] = jobs;
    return jobs;

  } catch (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }
};