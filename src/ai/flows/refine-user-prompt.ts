'use server';
/**
 * @fileOverview This file defines a Genkit flow for refining user prompts.
 *
 * refineUserPrompt - A function that refines a raw user prompt into a clearer, more structured prompt optimized for LLMs.
 * RefineUserPromptInput - The input type for the refineUserPrompt function.
 * RefineUserPromptOutput - The return type for the refineUserPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineUserPromptInputSchema = z.object({
  rawPrompt: z.string().describe('The raw, unclear, or vague prompt provided by the user.'),
  promptType: z
    .string() // Consider making this an enum if you have a fixed set of types
    .optional()
    .describe('The type of prompt (e.g., General Q&A, Coding, Writing, Data Analysis, Creative).'),
  desiredOutputFormat: z
    .string()
    .optional()
    .describe('The desired output format (e.g., bullet points, code, paragraph).'),
  tone: z.string().optional().describe('The desired tone (e.g., professional, casual, concise, detailed).'),
});
export type RefineUserPromptInput = z.infer<typeof RefineUserPromptInputSchema>;

const RefineUserPromptOutputSchema = z.object({
  refinedPrompt: z.string().describe('The refined prompt, optimized for large language models.'),
});
export type RefineUserPromptOutput = z.infer<typeof RefineUserPromptOutputSchema>;

export async function refineUserPrompt(input: RefineUserPromptInput): Promise<RefineUserPromptOutput> {
  return refineUserPromptFlow(input);
}

const refineUserPromptPrompt = ai.definePrompt({
  name: 'refineUserPromptPrompt',
  input: {schema: RefineUserPromptInputSchema},
  output: {schema: RefineUserPromptOutputSchema},
  prompt: `You are an expert prompt engineer.
Given a user’s raw prompt, your task is to:

Identify the user’s true intent
Detect ambiguity, vagueness, or missing constraints
Rewrite the prompt to be clear, specific, and optimized for large language models

Rules:
Do NOT add new goals the user did not imply
Do NOT answer the prompt
ONLY return the improved prompt text
Use structured formatting if helpful

Output ONLY the improved prompt.

Here is the user's raw prompt:

{{{rawPrompt}}}

{% if promptType %}Prompt Type: {{{promptType}}}.{% endif %}
{% if desiredOutputFormat %}Desired Output Format: {{{desiredOutputFormat}}}.{% endif %}
{% if tone %}Tone: {{{tone}}}.{% endif %}`,
});

const refineUserPromptFlow = ai.defineFlow(
  {
    name: 'refineUserPromptFlow',
    inputSchema: RefineUserPromptInputSchema,
    outputSchema: RefineUserPromptOutputSchema,
  },
  async input => {
    const {output} = await refineUserPromptPrompt(input);
    return output!;
  }
);
