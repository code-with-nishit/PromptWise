'use client';

import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  Auth,
} from 'firebase/auth';

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = (auth: Auth) => {
  signInWithPopup(auth, googleProvider).catch((error) => {
    console.error("Error signing in with Google: ", error);
  });
};

export const signOutUser = (auth: Auth) => {
  signOut(auth).catch((error) => {
    console.error("Error signing out: ", error);
  });
};
