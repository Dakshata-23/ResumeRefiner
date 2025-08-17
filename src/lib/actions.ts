'use server';

import type { IdentifyResumeFlawsInput, IdentifyResumeFlawsOutput } from '@/ai/flows/flaw-identifier';
import { identifyResumeFlaws } from '@/ai/flows/flaw-identifier';
import type { RewriteAssistantInput, RewriteAssistantOutput } from '@/ai/flows/rewrite-assistant';
import { rewriteAssistant } from '@/ai/flows/rewrite-assistant';
import type { GenerateProfessionalSummaryInput, GenerateProfessionalSummaryOutput } from '@/ai/flows/summary-generator';
import { generateProfessionalSummary } from '@/ai/flows/summary-generator';
import type { RewriteExperienceInput, RewriteExperienceOutput } from '@/ai/flows/experience-rewriter';
import { rewriteExperience } from '@/ai/flows/experience-rewriter';
import type { FormatResumeInput, FormatResumeOutput } from '@/ai/flows/format-rewriter';
import { formatResume } from '@/ai/flows/format-rewriter';

export const identifyFlawsAction = async (input: IdentifyResumeFlawsInput): Promise<IdentifyResumeFlawsOutput> => {
    return await identifyResumeFlaws(input);
};

export const rewriteResumeAction = async (input: RewriteAssistantInput): Promise<RewriteAssistantOutput> => {
    return await rewriteAssistant(input);
};

export const generateSummaryAction = async (input: GenerateProfessionalSummaryInput): Promise<GenerateProfessionalSummaryOutput> => {
    return await generateProfessionalSummary(input);
};

export const rewriteExperienceAction = async (input: RewriteExperienceInput): Promise<RewriteExperienceOutput> => {
    return await rewriteExperience(input);
};

export const formatResumeAction = async (input: FormatResumeInput): Promise<FormatResumeOutput> => {
    return await formatResume(input);
};
