import { config } from 'dotenv';
config();

import '@/ai/flows/flaw-identifier.ts';
import '@/ai/flows/summary-generator.ts';
import '@/ai/flows/experience-rewriter.ts';
import '@/ai/flows/rewrite-assistant.ts';
import '@/ai/flows/format-rewriter.ts';
