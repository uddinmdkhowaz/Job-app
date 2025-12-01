import { ref, push, set, remove, onValue, update } from "firebase/database";
import { db } from "../firebaseConfig";
import { JobCircular, JobCategory } from "../types";

const JOBS_REF = 'job_circulars';

// Create
export const addJobToFirebase = async (job: Omit<JobCircular, 'id'>) => {
  const jobsRef = ref(db, JOBS_REF);
  const newJobRef = push(jobsRef);
  await set(newJobRef, {
    ...job,
    id: newJobRef.key,
    createdAt: Date.now()
  });
  return newJobRef.key;
};

// Read (Realtime Listener)
export const subscribeToJobs = (callback: (jobs: JobCircular[]) => void) => {
  const jobsRef = ref(db, JOBS_REF);
  return onValue(jobsRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      const jobList: JobCircular[] = Object.values(data);
      // Sort by newest first (assuming we add a createdAt field, or just reverse)
      callback(jobList.reverse());
    } else {
      callback([]);
    }
  });
};

// Update
export const updateJobInFirebase = async (job: JobCircular) => {
  const jobRef = ref(db, `${JOBS_REF}/${job.id}`);
  await update(jobRef, job);
};

// Delete
export const deleteJobFromFirebase = async (jobId: string) => {
  const jobRef = ref(db, `${JOBS_REF}/${jobId}`);
  await remove(jobRef);
};
