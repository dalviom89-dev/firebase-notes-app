import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBEYZCPiUHY8t32q0PbcD4KM_-l12VtLbs",
  authDomain: "fir-demo-da062.firebaseapp.com",
  projectId: "fir-demo-da062",
  storageBucket: "fir-demo-da062.firebasestorage.app",
  messagingSenderId: "75260444435",
  appId: "1:75260444435:web:4df20b38cd892224a864e6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);