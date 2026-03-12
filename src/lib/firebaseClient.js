// ─── Firebase Client (Placeholder) ──────────────────────────────
// Firebase will be configured here later.
// For now, the app runs in mock mode using localStorage.

const firebaseApiKey = import.meta.env.VITE_FIREBASE_API_KEY || '';
const firebaseProjectId = import.meta.env.VITE_FIREBASE_PROJECT_ID || '';

export const isMockMode = !firebaseApiKey || !firebaseProjectId;

// TODO: Initialize Firebase when ready
// import { initializeApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';
// import { getFirestore } from 'firebase/firestore';
//
// const firebaseConfig = {
//   apiKey: firebaseApiKey,
//   authDomain: `${firebaseProjectId}.firebaseapp.com`,
//   projectId: firebaseProjectId,
//   storageBucket: `${firebaseProjectId}.appspot.com`,
//   messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
//   appId: import.meta.env.VITE_FIREBASE_APP_ID,
// };
//
// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const db = getFirestore(app);

export const firebase = null;
