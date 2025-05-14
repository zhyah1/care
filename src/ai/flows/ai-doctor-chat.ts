'use server';
/**
 * @fileOverview An AI-powered doctor chat agent.
 *
 * - aiDoctorChat - A function that allows patients to ask questions and receive preliminary health information.
 * - AiDoctorChatInput - The input type for the aiDoctorChat function.
 * - AiDoctorChatOutput - The return type for the aiDoctorChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiDoctorChatInputSchema = z.object({
  question: z.string().describe('The question the patient asks the AI doctor.'),
  patientContext: z.string().optional().describe('The patient context including allergies, medication and conditions.'),
});
export type AiDoctorChatInput = z.infer<typeof AiDoctorChatInputSchema>;

const AiDoctorChatOutputSchema = z.object({
  answer: z.string().describe('The AI doctor\'s answer to the patient\'s question.'),
});
export type AiDoctorChatOutput = z.infer<typeof AiDoctorChatOutputSchema>;

export async function aiDoctorChat(input: AiDoctorChatInput): Promise<AiDoctorChatOutput> {
  return aiDoctorChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDoctorChatPrompt',
  input: {schema: AiDoctorChatInputSchema},
  output: {schema: AiDoctorChatOutputSchema},
  prompt: `You are an AI doctor providing preliminary health information to patients.

  Patient context: {{{patientContext}}}
  Please answer the following question:
  {{question}}

  Remember, you are not a substitute for a real doctor and should not provide diagnoses or treatment plans. Provide general information only.
  \n  Answer: `,
});

const aiDoctorChatFlow = ai.defineFlow(
  {
    name: 'aiDoctorChatFlow',
    inputSchema: AiDoctorChatInputSchema,
    outputSchema: AiDoctorChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
