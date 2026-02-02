import type {Timestamp} from 'firebase/firestore';

export type Prompt = {
  id: string;
  userId: string;
  originalPrompt: string;
  optimizedPrompt: string;
  promptType: string;
  createdAt: Timestamp;
};
