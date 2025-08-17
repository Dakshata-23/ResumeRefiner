// src/ai/flows/summary-generator.ts
'use server';
/**
 * @fileOverview A professional summary generator for resumes.
 *
 * - generateProfessionalSummary - A function that generates a professional summary for a resume.
 * - GenerateProfessionalSummaryInput - The input type for the generateProfessionalSummary function.
 * - GenerateProfessionalSummaryOutput - The return type for the generateProfessionalSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProfessionalSummaryInputSchema = z.object({
  role: z.string().describe('The desired role for the resume.'),
  experience: z.string().describe('A description of the candidate\'s experience.'),
});
export type GenerateProfessionalSummaryInput = z.infer<
  typeof GenerateProfessionalSummaryInputSchema
>;

const GenerateProfessionalSummaryOutputSchema = z.object({
  summary: z.string().describe('A professional summary for the resume.'),
});
export type GenerateProfessionalSummaryOutput = z.infer<
  typeof GenerateProfessionalSummaryOutputSchema
>;

export async function generateProfessionalSummary(
  input: GenerateProfessionalSummaryInput
): Promise<GenerateProfessionalSummaryOutput> {
  return generateProfessionalSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProfessionalSummaryPrompt',
  input: {schema: GenerateProfessionalSummaryInputSchema},
  output: {schema: GenerateProfessionalSummaryOutputSchema},
  prompt: `You are a professional resume writer. Write a compelling, 3 line professional summary for a resume for the role of {{{role}}} that highlights the candidate's strengths and positions them strongly for recruiters, based on the following experience:\n\n{{{experience}}}`,
});

const generateProfessionalSummaryFlow = ai.defineFlow(
  {
    name: 'generateProfessionalSummaryFlow',
    inputSchema: GenerateProfessionalSummaryInputSchema,
    outputSchema: GenerateProfessionalSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
