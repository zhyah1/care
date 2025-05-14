import { config } from 'dotenv';
config();

import '@/ai/flows/generate-insights.ts';
import '@/ai/flows/ai-doctor-chat.ts';
import '@/ai/flows/summarize-health-record.ts';