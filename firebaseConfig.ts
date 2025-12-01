import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAZmfHRXW0mWxb5Y6CvJ6FLljtBlQRZ988",
  authDomain: "earn-tasker-5abba.firebaseapp.com",
  databaseURL: "https://earn-tasker-5abba-default-rtdb.firebaseio.com",
  projectId: "earn-tasker-5abba",
  storageBucket: "earn-tasker-5abba.firebasestorage.app",
  messagingSenderId: "1018740519731",
  appId: "1:1018740519731:web:7134a0758d75edc45e8446"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);