'use client';
import {
  doc,
  setDoc,
  collection,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
  Firestore,
} from 'firebase/firestore';
import type { Prompt } from '@/types';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

type NewPromptData = Omit<Prompt, 'id' | 'createdAt' | 'userId'>;

export function addPromptToHistory(firestore: Firestore, userId: string, data: NewPromptData) {
    const newDocRef = doc(collection(firestore, 'users', userId, 'prompts'));

    const newPromptData = {
        ...data,
        id: newDocRef.id,
        userId: userId,
        createdAt: serverTimestamp(),
    };

    setDoc(newDocRef, newPromptData)
      .catch((serverError) => {
        const permissionError = new FirestorePermissionError({
          path: newDocRef.path,
          operation: 'create',
          requestResourceData: newPromptData,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
}


export const getPromptHistoryStream = (
  firestore: Firestore,
  userId: string,
  callback: (prompts: Prompt[]) => void
) => {
  const q = query(
    collection(firestore, 'users', userId, 'prompts'),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(q, (querySnapshot) => {
    const prompts: Prompt[] = [];
    querySnapshot.forEach((doc) => {
      prompts.push({id: doc.id, ...doc.data()} as Prompt);
    });
    callback(prompts);
  }, (error) => {
      const contextualError = new FirestorePermissionError({
          operation: 'list',
          path: `users/${userId}/prompts`,
      });
      errorEmitter.emit('permission-error', contextualError);
      console.error("Error getting prompt history:", error);
  });
};
