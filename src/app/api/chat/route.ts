
import { NextResponse, type NextRequest } from 'next/server';
import { aiDoctorChat, type AiDoctorChatInput, type AiDoctorChatOutput, type InputMessage } from '@/ai/flows/ai-doctor-chat';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const currentMessageText = body.message;
    const patientName = body.patientName || "there"; // Default if name not provided
    const patientContext = body.patientContext || "No additional patient context provided."; 
    const conversationHistory: InputMessage[] = body.conversationHistory || [];

    if (!currentMessageText || typeof currentMessageText !== 'string' || currentMessageText.trim() === '') {
      return NextResponse.json({ error: 'Message is required and must be a non-empty string.' }, { status: 400 });
    }

    const input: AiDoctorChatInput = {
      question: currentMessageText,
      patientName: patientName,
      patientContext: patientContext,
      conversationHistory: conversationHistory,
    };

    const aiResponseOutput: AiDoctorChatOutput = await aiDoctorChat(input);

    // The flow now handles internal errors and should always return a valid AiDoctorChatOutput structure.
    return NextResponse.json({ response: aiResponseOutput });

  } catch (error) {
    // This catch block is now more of a fallback for unexpected errors within the API route itself,
    // as the Genkit flow aims to handle its own errors gracefully.
    console.error('Critical Error in AI chat API route:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected server error occurred.';
    // Construct a valid AiDoctorChatOutput for error cases
    const errorResponse: AiDoctorChatOutput = {
      aiResponseText: `Sorry, the system encountered an unexpected error: ${errorMessage}. Please try again later.`,
      isFinalDiagnosis: false,
      disclaimer: "This is an AI-generated preliminary assessment for informational purposes only and NOT a medical diagnosis. Always consult with a qualified healthcare professional for any health concerns or before making any decisions related to your health.",
    };
    return NextResponse.json({ response: errorResponse }, { status: 500 });
  }
}

    