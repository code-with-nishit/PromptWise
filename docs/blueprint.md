# **App Name**: PromptWise

## Core Features:

- User Authentication: Allow users to authenticate with Firebase Authentication using anonymous auth and Google Sign-In.
- Prompt Input UI: Provide a textarea for users to input prompts, a dropdown to select prompt type, and optional fields for output format and tone.
- Prompt Analysis & Refinement: Use a Firebase Cloud Function with an LLM to analyze the raw prompt, extract intent, identify missing constraints, and rewrite it into a clearer, more structured prompt.
- AI Prompt Engineering Tool: Apply a system instruction to rewrite user prompts. This tool identifies user intent, detects ambiguity, and refines the prompt for LLMs while preserving original intent.
- Side-by-Side Comparison: Display the original and optimized prompts side-by-side, highlighting differences. Include a button to copy the optimized prompt.
- Prompt history Storage: Store prompts, original prompts and optimized prompts to the Firestore database

## Style Guidelines:

- Primary color: A vibrant blue (#29ABE2) to signify clarity and intelligence.
- Background color: A light, desaturated blue (#E5F6FD), complementing the primary.
- Accent color: An analogous teal (#29E2C3), offering contrast and visual interest for CTAs.
- Body and headline font: 'Inter', a grotesque-style sans-serif, lending a modern, machined look.
- Use simple, clean icons to represent different prompt types (Q&A, Coding, Writing, etc.).
- Clean, single-page layout with clear sections for prompt input and side-by-side comparison.
- Subtle animations when the optimized prompt is generated, providing a smooth user experience.