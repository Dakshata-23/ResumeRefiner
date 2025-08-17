// This is a server-side code.
'use server';

/**
 * @fileOverview Identifies flaws in a resume based on user prompts.
 *
 * - identifyResumeFlaws - A function that handles the flaw identification process.
 * - IdentifyResumeFlawsInput - The input type for the identifyResumeFlaws function.
 * - IdentifyResumeFlawsOutput - The return type for the identifyResumeFlaws function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyResumeFlawsInputSchema = z.object({
  resumeText: z.string().describe('The text content of the resume to be analyzed.'),
  userPrompt: z.string().describe('Specific prompts for flaw identification, e.g., vague language, weak bullet points.'),
});
export type IdentifyResumeFlawsInput = z.infer<typeof IdentifyResumeFlawsInputSchema>;

const IdentifyResumeFlawsOutputSchema = z.object({
  flawIdentification: z.string().describe('Detailed analysis of the resume flaws based on the user prompt, with clear explanations.'),
});
export type IdentifyResumeFlawsOutput = z.infer<typeof IdentifyResumeFlawsOutputSchema>;

export async function identifyResumeFlaws(input: IdentifyResumeFlawsInput): Promise<IdentifyResumeFlawsOutput> {
  return identifyResumeFlawsFlow(input);
}

const identifyResumeFlawsPrompt = ai.definePrompt({
  name: 'identifyResumeFlawsPrompt',
  input: {schema: IdentifyResumeFlawsInputSchema},
  output: {schema: IdentifyResumeFlawsOutputSchema},
  prompt: `You are a hiring manager reviewing a resume. Identify flaws based on the user's prompt, providing clear explanations for each flaw.

Resume Text:
{{{resumeText}}}

User Prompt:
{{{userPrompt}}}

Flaw Identification:`,
});

const identifyResumeFlawsFlow = ai.defineFlow(
  {
    name: 'identifyResumeFlawsFlow',
    inputSchema: IdentifyResumeFlawsInputSchema,
    outputSchema: IdentifyResumeFlawsOutputSchema,
  },
  async input => {
    const {output} = await identifyResumeFlawsPrompt(input);
    return output!;
  }
);
