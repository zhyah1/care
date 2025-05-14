import { NextResponse, type NextRequest } from 'next/server';
import { aiDoctorChat, type AiDoctorChatInput } from '@/ai/flows/ai-doctor-chat';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = body.message;
    // patientContext could be passed from client if available, e.g., from user profile state
    const patientContext = body.patientContext || "No additional patient context provided."; 

    if (!message || typeof message !== 'string' || message.trim() === '') {
      return NextResponse.json({ error: 'Message is required and must be a non-empty string.' }, { status: 400 });
    }

    const input: AiDoctorChatInput = {
      question: message,
      patientContext: patientContext,
    };

    const aiResponse = await aiDoctorChat(input);

    if (!aiResponse || typeof aiResponse.answer !== 'string') {
        console.error('Invalid response structure from AI flow:', aiResponse);
        return NextResponse.json({ error: 'Received invalid response from AI service.' }, { status: 500 });
    }

    return NextResponse.json({ response: aiResponse.answer });

  } catch (error) {
    console.error('Error in AI chat API:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return NextResponse.json({ error: 'Failed to get response from AI.', details: errorMessage }, { status: 500 });
  }
}
