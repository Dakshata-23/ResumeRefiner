'use server';

/**
 * @fileOverview Rewrites experience bullet points using action verbs and quantifying accomplishments.
 *
 * - rewriteExperience - A function that rewrites the experience section of a resume.
 * - RewriteExperienceInput - The input type for the rewriteExperience function.
 * - RewriteExperienceOutput - The return type for the rewriteExperience function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RewriteExperienceInputSchema = z.object({
  jobRole: z.string().describe('The job role the experience should be aligned with.'),
  experience: z.string().describe('The experience section of the resume to rewrite.'),
});
export type RewriteExperienceInput = z.infer<typeof RewriteExperienceInputSchema>;

const RewriteExperienceOutputSchema = z.object({
  rewrittenExperience: z.string().describe('The rewritten experience section with action verbs and quantified accomplishments.'),
});
export type RewriteExperienceOutput = z.infer<typeof RewriteExperienceOutputSchema>;

export async function rewriteExperience(input: RewriteExperienceInput): Promise<RewriteExperienceOutput> {
  return rewriteExperienceFlow(input);
}

const rewriteExperiencePrompt = ai.definePrompt({
  name: 'rewriteExperiencePrompt',
  input: {schema: RewriteExperienceInputSchema},
  output: {schema: RewriteExperienceOutputSchema},
  prompt: `Act as a recruiter and rewrite the following experience section with action verbs, measurable impact, and bullet points that align with the {{jobRole}} job role.\n\nExperience:\n{{{experience}}}`,
});

const rewriteExperienceFlow = ai.defineFlow(
  {
    name: 'rewriteExperienceFlow',
    inputSchema: RewriteExperienceInputSchema,
    outputSchema: RewriteExperienceOutputSchema,
  },
  async input => {
    const {output} = await rewriteExperiencePrompt(input);
    return output!;
  }
);
