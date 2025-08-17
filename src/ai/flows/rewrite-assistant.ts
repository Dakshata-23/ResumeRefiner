// src/ai/flows/rewrite-assistant.ts
'use server';
/**
 * @fileOverview A resume rewrite assistant flow that rewrites the resume with better wording and highlights achievements to be ATS friendly.
 *
 * - rewriteAssistant - A function that handles the resume rewriting process.
 * - RewriteAssistantInput - The input type for the rewriteAssistant function.
 * - RewriteAssistantOutput - The return type for the rewriteAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RewriteAssistantInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume to be rewritten.'),
});
export type RewriteAssistantInput = z.infer<typeof RewriteAssistantInputSchema>;

const RewriteAssistantOutputSchema = z.object({
  rewrittenResume: z
    .string()
    .describe('The rewritten resume content that is ATS friendly.'),
});
export type RewriteAssistantOutput = z.infer<typeof RewriteAssistantOutputSchema>;

export async function rewriteAssistant(input: RewriteAssistantInput): Promise<RewriteAssistantOutput> {
  return rewriteAssistantFlow(input);
}

const rewriteAssistantPrompt = ai.definePrompt({
  name: 'rewriteAssistantPrompt',
  input: {schema: RewriteAssistantInputSchema},
  output: {schema: RewriteAssistantOutputSchema},
  prompt: `You are a professional resume writer specializing in optimizing resumes for Applicant Tracking Systems (ATS).

  Please rewrite the following resume to be more concise, results-driven, and ATS-friendly. Focus on using clear accomplishments and quantifiable results where possible.

  Original Resume:
  {{{resumeText}}}

  Rewritten Resume:`,
});

const rewriteAssistantFlow = ai.defineFlow(
  {
    name: 'rewriteAssistantFlow',
    inputSchema: RewriteAssistantInputSchema,
    outputSchema: RewriteAssistantOutputSchema,
  },
  async input => {
    const {output} = await rewriteAssistantPrompt(input);
    return output!;
  }
);
