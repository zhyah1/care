
export interface Message {
  id: string; 
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  rawAiResponse?: string; // Optional: Store full AI response for debugging or complex rendering
  isFinalDiagnosis?: boolean;
  diagnosticSummary?: string;
  possibleConditions?: Array<{ condition: string; probabilityText: string }>;
  recommendedSpecialist?: string;
  disclaimer?: string;
  isSystem?: boolean; // Flag for system-generated messages not part of AI dialogue
}

    