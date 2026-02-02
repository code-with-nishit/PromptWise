import {initializeApp, getApps, getApp} from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged as onFirebaseAuthStateChanged,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  orderBy,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';

import type {Prompt} from '@/types';

const firebaseConfig = {
  apiKey: 'AIzaSyB9peIS4MZ5aavKJrOPHIYJLPfrP1VwxmY',
  authDomain: 'studio-1062077664-1ab5f.firebaseapp.com',
  projectId: 'studio-1062077664-1ab5f',
  storageBucket: 'studio-1062077664-1ab5f.appspot.com',
  messagingSenderId: '63216285730',
  appId: '1:63216285730:web:8e074f9a85d79f1eccb27b',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);

// Authentication
const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    console.error("Error signing in with Google: ", error);
  }
};

export const signOutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out: ", error);
  }
};

export const onAuthStateChanged = (callback: (user: User | null) => void) => {
  return onFirebaseAuthStateChanged(auth, callback);
};

// Firestore
type NewPromptData = Omit<Prompt, 'id' | 'userId' | 'createdAt'>;

export const addPromptToHistory = async (userId: string, data: NewPromptData) => {
  try {
    await addDoc(collection(db, 'prompts'), {
      ...data,
      userId,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error adding document: ", error);
  }
};

export const getPromptHistoryStream = (
  userId: string,
  callback: (prompts: Prompt[]) => void
) => {
  const q = query(
    collection(db, 'prompts'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(q, (querySnapshot) => {
    const prompts: Prompt[] = [];
    querySnapshot.forEach((doc) => {
      prompts.push({id: doc.id, ...doc.data()} as Prompt);
    });
    callback(prompts);
  });
};
