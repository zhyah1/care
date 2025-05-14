'use server';
/**
 * @fileOverview Summarizes a patient's health record.
 *
 * - summarizeHealthRecord - A function that summarizes the health record.
 * - SummarizeHealthRecordInput - The input type for the summarizeHealthRecord function.
 * - SummarizeHealthRecordOutput - The return type for the summarizeHealthRecord function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeHealthRecordInputSchema = z.object({
  medicalHistory: z.string().describe('The patient medical history.'),
  allergies: z.string().describe('The patient allergies.'),
  medications: z.string().describe('The patient medications.'),
  conditions: z.string().describe('The patient conditions.'),
});
export type SummarizeHealthRecordInput = z.infer<typeof SummarizeHealthRecordInputSchema>;

const SummarizeHealthRecordOutputSchema = z.object({
  summary: z.string().describe('The summary of the patient health record.'),
});
export type SummarizeHealthRecordOutput = z.infer<typeof SummarizeHealthRecordOutputSchema>;

export async function summarizeHealthRecord(input: SummarizeHealthRecordInput): Promise<SummarizeHealthRecordOutput> {
  return summarizeHealthRecordFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeHealthRecordPrompt',
  input: {schema: SummarizeHealthRecordInputSchema},
  output: {schema: SummarizeHealthRecordOutputSchema},
  prompt: `You are an expert medical summarizer.

  Please summarize the following information about a patient:

  Medical History: {{{medicalHistory}}}
  Allergies: {{{allergies}}}
  Medications: {{{medications}}}
  Conditions: {{{conditions}}}
  `,
});

const summarizeHealthRecordFlow = ai.defineFlow(
  {
    name: 'summarizeHealthRecordFlow',
    inputSchema: SummarizeHealthRecordInputSchema,
    outputSchema: SummarizeHealthRecordOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
