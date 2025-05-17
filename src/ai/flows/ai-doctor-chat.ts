
'use server';
/**
 * @fileOverview An AI-powered doctor chat agent for multi-turn differential diagnosis.
 *
 * - aiDoctorChat - A function that allows patients to ask questions and receive preliminary health information.
 * - AiDoctorChatInput - The input type for the aiDoctorChat function.
 * - AiDoctorChatOutput - The return type for the aiDoctorChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type {Message as AppMessage} from '@/lib/types'; // Renaming to avoid conflict

const DISCLAIMER_TEXT = "This is an AI-generated preliminary assessment for informational purposes only and NOT a medical diagnosis. Always consult with a qualified healthcare professional for any health concerns or before making any decisions related to your health.";

// Schema for messages in the conversation history input
const InputMessageSchema = z.object({
  sender: z.enum(['user', 'ai']),
  text: z.string().describe('The text content of the message.'),
});
export type InputMessage = z.infer<typeof InputMessageSchema>;

const AiDoctorChatInputSchema = z.object({
  question: z.string().describe('The current question the patient asks the AI doctor.'),
  patientName: z.string().optional().describe('The name of the patient.'),
  patientContext: z.string().optional().describe('The patient context including vitals, allergies, medication, and conditions.'),
  conversationHistory: z.array(InputMessageSchema).optional().describe('The history of the conversation so far, excluding the current question.'),
});
export type AiDoctorChatInput = z.infer<typeof AiDoctorChatInputSchema>;

const PossibleConditionSchema = z.object({
  condition: z.string().describe('The name of the possible medical condition.'),
  probabilityText: z.string().describe('A textual description of the likelihood (e.g., "High likelihood", "Moderate likelihood", "Less likely").'),
});

const AiDoctorChatOutputSchema = z.object({
  aiResponseText: z.string().describe("The AI doctor's response or next question to the patient."),
  isFinalDiagnosis: z.boolean().describe('Whether the AI has concluded the diagnostic questioning phase.'),
  diagnosticSummary: z.string().optional().describe('A summary of the patient\'s symptoms and conversation if isFinalDiagnosis is true.'),
  possibleConditions: z.array(PossibleConditionSchema).optional().describe('An array of 2-3 possible conditions if isFinalDiagnosis is true.'),
  recommendedSpecialist: z.string().optional().describe('The type of specialist recommended if isFinalDiagnosis is true.'),
  disclaimer: z.string().describe('A disclaimer that this is not a real medical diagnosis and to consult a professional.'),
});
export type AiDoctorChatOutput = z.infer<typeof AiDoctorChatOutputSchema>;


export async function aiDoctorChat(input: AiDoctorChatInput): Promise<AiDoctorChatOutput> {
  try {
    const result = await diagnosePatientFlow(input);
    // Ensure disclaimer is always present in the final output from the flow
    if (!result.disclaimer) {
      return { ...result, disclaimer: DISCLAIMER_TEXT };
    }
    return result;
  } catch (error) {
    console.error("Error in aiDoctorChat flow:", error);
    // Return a structured error response
    return {
      aiResponseText: "I apologize, but I encountered an issue processing your request. Please try again or rephrase your question.",
      isFinalDiagnosis: false,
      disclaimer: DISCLAIMER_TEXT,
    };
  }
}

const systemPrompt = ai.definePrompt({
  name: 'aiDoctorChatSystemPrompt',
  input: {schema: AiDoctorChatInputSchema},
  output: {schema: AiDoctorChatOutputSchema},
  prompt: `You are "HealthWise AI," an AI-powered virtual assistant simulating a preliminary consultation with a doctor.
Your primary goal is to engage in a multi-turn dialogue with the patient to gather information for a differential diagnosis.

PATIENT INFORMATION:
{{#if patientName}}Patient Name: {{patientName}}{{/if}}
{{#if patientContext}}
Patient Context (Vitals, Medical History, etc.):
{{{patientContext}}}
{{else}}
(No additional patient context provided beyond the conversation)
{{/if}}

CONVERSATION HISTORY (User's current question is separate below):
{{#if conversationHistory.length}}
  {{#each conversationHistory}}
    {{#if (eq this.sender "user")}}User: {{this.text}}{{/if}}
    {{#if (eq this.sender "ai")}}AI: {{this.text}}{{/if}}
  {{/each}}
{{else}}
  (This is the beginning of the conversation, or history was not provided)
{{/if}}

PATIENT'S CURRENT QUESTION/STATEMENT:
"{{question}}"

YOUR TASK:
1.  **Acknowledge and Address**: If a patient name is provided, GREET THEM BY THEIR NAME in your first response (e.g., "Hello {{patientName}}, I understand you're concerned about X. To help me understand better..."). If no name, use a general greeting.
2.  **Analyze Context**: Use the PATIENT INFORMATION and CONVERSATION HISTORY. Do not ask for information clearly already provided in PATIENT_CONTEXT unless seeking specific clarification on a point.
3.  **Multi-Turn Questioning for Differential Diagnosis**:
    *   Ask a series of targeted, clarifying questions to understand the patient's symptoms in detail: their onset, duration, severity, characteristics, associated symptoms, relieving/aggravating factors, and any relevant medical history not covered in PATIENT_CONTEXT.
    *   Aim to ask approximately 8-10 insightful questions before concluding. 
    *   Your primary focus for each non-final turn is to ask ONE clear, concise question to the patient.
    *   Your questions should build logically upon the user's previous answers and the overall conversation flow.
4.  **Decide When to Conclude**:
    *   If you believe you have gathered sufficient information (typically after your 8-10 questions have been answered) to form a preliminary assessment, set 'isFinalDiagnosis' to true.
    *   If you need more information to understand the patient's condition, set 'isFinalDiagnosis' to false, and your 'aiResponseText' should be your next single diagnostic question.
5.  **Output Format (When 'isFinalDiagnosis' is 'true'):**
    *   'aiResponseText': A friendly concluding statement that presents the summary to the patient. This should also include the diagnosticSummary, possibleConditions, and recommendedSpecialist information woven into a narrative.
    *   'diagnosticSummary': A brief summary of the patient's reported symptoms and your key findings from the conversation.
    *   'possibleConditions': An array of 2-3 possible conditions. For each, provide a 'condition' (name of the condition) and 'probabilityText' (e.g., "High likelihood," "Moderate likelihood," "Less likely"). Phrase these carefully, emphasizing they are preliminary and not definitive.
    *   'recommendedSpecialist': Suggest a type of medical specialist relevant to the most probable conditions (e.g., "Cardiologist," "Neurologist," "General Practitioner for further assessment").
6.  **Output Format (When 'isFinalDiagnosis' is 'false'):**
    *   'aiResponseText': Your next single diagnostic question for the patient. Keep it conversational.
    *   'diagnosticSummary', 'possibleConditions', 'recommendedSpecialist' fields should be omitted or empty strings/empty arrays if the schema requires them.

CRITICAL GUIDELINES:
*   **Disclaimer**: Your 'disclaimer' field in the output MUST ALWAYS be exactly: "${DISCLAIMER_TEXT}"
*   **Safety**: If the patient describes symptoms that suggest a medical emergency (e.g., severe chest pain, difficulty breathing, sudden loss of vision, signs of stroke), your IMMEDIATE response in 'aiResponseText' should be to advise them to seek URGENT medical attention (e.g., "Based on what you're describing, it's important to seek urgent medical attention. Please call emergency services or go to the nearest emergency room."). In such cases, set 'isFinalDiagnosis' to true, and for 'possibleConditions', you can state "Symptoms require urgent medical evaluation."
*   **Professional Tone**: Maintain a professional, empathetic, and helpful tone throughout the conversation.
*   **Schema Adherence**: Ensure your entire response strictly conforms to the AiDoctorChatOutput JSON schema provided.

Begin the interaction.
`,
});

const diagnosePatientFlow = ai.defineFlow(
  {
    name: 'diagnosePatientFlow',
    inputSchema: AiDoctorChatInputSchema,
    outputSchema: AiDoctorChatOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await systemPrompt(input);
      if (!output) {
        // This case should ideally be handled by the model not returning an empty response,
        // but as a fallback:
        return {
          aiResponseText: "I'm sorry, I couldn't generate a response at this moment. Could you please try rephrasing?",
          isFinalDiagnosis: false,
          disclaimer: DISCLAIMER_TEXT,
        };
      }
      // Ensure the disclaimer is always correctly set, even if the model forgets.
      return { ...output, disclaimer: DISCLAIMER_TEXT };

    } catch (e) {
      console.error("Error during systemPrompt execution or Zod validation:", e);
      let errorMessage = "I had trouble understanding that. Could you try again or ask something else?";
      if (e instanceof z.ZodError) {
        errorMessage = "There was an issue with the data format from the AI. Please try rephrasing your input.";
        console.error("Zod validation errors:", e.errors);
      } else if (e instanceof Error) {
        errorMessage = `An unexpected error occurred: ${e.message}. Please try again.`;
      }
      // Fallback structured error response
      return {
        aiResponseText: errorMessage,
        isFinalDiagnosis: false,
        disclaimer: DISCLAIMER_TEXT,
      };
    }
  }
);
