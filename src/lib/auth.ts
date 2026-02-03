'use client';

import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  Auth,
} from 'firebase/auth';

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async (auth: Auth) => {
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    // Re-throw the error so the caller can handle it and show a toast.
    console.error("Error signing in with Google: ", error);
    throw error;
  }
};

export const signOutUser = (auth: Auth) => {
  signOut(auth).catch((error) => {
    console.error("Error signing out: ", error);
  });
};
