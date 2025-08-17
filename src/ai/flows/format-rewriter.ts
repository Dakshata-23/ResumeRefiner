'use server';

/**
 * @fileOverview Rewrites a resume into a specific format.
 *
 * - formatResume - A function that handles the resume formatting process.
 * - FormatResumeInput - The input type for the formatResume function.
 * - FormatResumeOutput - The return type for the formatResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FormatResumeInputSchema = z.object({
  resumeText: z.string().describe('The text content of the resume to be reformatted.'),
  formatName: z.string().describe('The name of the format to apply (e.g., "Modern Single-Column").'),
});
export type FormatResumeInput = z.infer<typeof FormatResumeInputSchema>;

const FormatResumeOutputSchema = z.object({
  formattedResume: z.string().describe('The resume content reformatted into the specified style.'),
});
export type FormatResumeOutput = z.infer<typeof FormatResumeOutputSchema>;

export async function formatResume(input: FormatResumeInput): Promise<FormatResumeOutput> {
  return formatResumeFlow(input);
}

const formatResumePrompt = ai.definePrompt({
  name: 'formatResumePrompt',
  input: {schema: FormatResumeInputSchema},
  output: {schema: FormatResumeOutputSchema},
  prompt: `You are a professional resume designer. Rewrite the following resume to fit the "{{formatName}}" format.
Ensure the output is clean, professional, and enhances readability. The result should be plain text, suitable for a resume editor.

Original Resume:
{{{resumeText}}}

Formatted Resume:`,
});

const formatResumeFlow = ai.defineFlow(
  {
    name: 'formatResumeFlow',
    inputSchema: FormatResumeInputSchema,
    outputSchema: FormatResumeOutputSchema,
  },
  async input => {
    const {output} = await formatResumePrompt(input);
    return output!;
  }
);
