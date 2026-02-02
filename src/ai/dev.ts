import { config } from 'dotenv';
config();

import '@/ai/flows/refine-user-prompt.ts';
import '@/ai/flows/show-output-quality-difference.ts';