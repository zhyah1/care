
'use client';

import type { Message } from '@/lib/types';
import type { AiDoctorChatOutput, InputMessage } from '@/ai/flows/ai-doctor-chat';
import { useState, useRef, useEffect, type KeyboardEvent, Fragment } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, User, Bot, Download, CalendarDays, Link as LinkIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

interface ChatWindowProps {
  initialPatientContext?: string;
  patientName?: string; // Added patientName
}

export default function ChatWindow({ initialPatientContext, patientName = "Patient" }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [contextSent, setContextSent] = useState(false);
  const [isChatConcluded, setIsChatConcluded] = useState(false);
  const [currentRecommendedSpecialist, setCurrentRecommendedSpecialist] = useState<string | undefined>(undefined);

  const router = useRouter();
  const { toast } = useToast();

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
      }
    }
  };

  useEffect(scrollToBottom, [messages]);
  
  useEffect(() => {
    if (initialPatientContext && messages.length === 0) {
      console.log("Initial patient context for chat:", initialPatientContext);
       const systemMessage: Message = {
        id: Date.now().toString() + '-system-intro',
        text: `Starting preconsultation chat for ${patientName}. AI responses are for informational purposes only. Dialogue may take 8-10 turns.`,
        sender: 'ai', // Or a new 'system' sender type
        timestamp: new Date(),
        isSystem: true, // Custom flag
        disclaimer: "AI responses are for informational purposes only and not a substitute for professional medical advice. Dialogue may take 8-15 turns."
      };
      setMessages([systemMessage]);
    }
  }, [initialPatientContext, messages.length, patientName]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading || isChatConcluded) return;

    const newUserMessage: Message = {
      id: Date.now().toString() + '-user',
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    const currentContext = (initialPatientContext && !contextSent) ? initialPatientContext : undefined;
    if (currentContext) setContextSent(true);

    // Prepare conversation history for the API, excluding system messages and current user message
    const conversationHistoryForAPI: InputMessage[] = messages
      .filter(msg => !msg.isSystem) // Exclude system messages from history sent to AI
      .map(msg => ({
        sender: msg.sender,
        text: msg.text, // For AI, this is its textual response
      }));

    try {
      const payload: { message: string; patientName?: string; patientContext?: string; conversationHistory?: InputMessage[] } = {
        message: currentInput,
        patientName: patientName,
        patientContext: currentContext,
        conversationHistory: conversationHistoryForAPI,
      };
      
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), 
      });

      const data = await res.json();

      if (!res.ok || !data.response) {
        const errorText = data.error || data.response?.aiResponseText || "An API error occurred.";
        throw new Error(errorText);
      }
      
      const aiOutput = data.response as AiDoctorChatOutput;

      const newAiMessage: Message = {
        id: Date.now().toString() + '-ai',
        text: aiOutput.aiResponseText,
        sender: 'ai',
        timestamp: new Date(),
        isFinalDiagnosis: aiOutput.isFinalDiagnosis,
        diagnosticSummary: aiOutput.diagnosticSummary,
        possibleConditions: aiOutput.possibleConditions,
        recommendedSpecialist: aiOutput.recommendedSpecialist,
        disclaimer: aiOutput.disclaimer,
        // rawAiResponse: JSON.stringify(aiOutput) // Store the full structured response if needed for debugging or other features
      };
      setMessages((prevMessages) => [...prevMessages, newAiMessage]);

      if (aiOutput.isFinalDiagnosis) {
        setIsChatConcluded(true);
        setCurrentRecommendedSpecialist(aiOutput.recommendedSpecialist);
        toast({
          title: "Diagnostic Conversation Concluded",
          description: "The AI has provided a preliminary summary. You can now review it and choose to find a specialist.",
        });
      }

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessageText = error instanceof Error ? error.message : "Sorry, I couldn't process that request right now. Please try again later.";
      const errorMessage: Message = {
        id: Date.now().toString() + '-error',
        text: errorMessageText,
        sender: 'ai',
        timestamp: new Date(),
        disclaimer: "An error occurred. Please try again."
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading && !isChatConcluded) {
      handleSend();
    }
  };

  const handleFindSpecialist = () => {
    if (currentRecommendedSpecialist) {
      router.push(`/find-a-doctor?specialty=${encodeURIComponent(currentRecommendedSpecialist)}`);
    } else {
      router.push('/find-a-doctor');
    }
  };

  const handleDownloadReport = () => {
    let reportContent = `HealthWise AI - Preconsultation Report\n`;
    reportContent += `Patient Name: ${patientName}\n`;
    reportContent += `Date: ${new Date().toLocaleDateString()}\n\n`;
    
    if (initialPatientContext) {
      reportContent += `INITIAL PATIENT CONTEXT:\n${initialPatientContext}\n\n`;
    }

    reportContent += "CONVERSATION LOG:\n";
    messages.filter(msg => !msg.isSystem).forEach(msg => {
      reportContent += `${msg.sender === 'user' ? patientName : 'HealthWise AI'} (${msg.timestamp.toLocaleTimeString()}): ${msg.text}\n`;
      if (msg.sender === 'ai' && msg.disclaimer && msg.disclaimer !== "AI responses are for informational purposes only and not a substitute for professional medical advice. Dialogue may take 8-15 turns.") {
        // Add disclaimer only if it's not the generic turn disclaimer and it's an AI message.
        // For final diagnosis, the text itself should already incorporate summary details.
      }
    });

    const finalAiMessage = messages.find(msg => msg.isFinalDiagnosis);
    if (finalAiMessage) {
      reportContent += "\n\nAI PRELIMINARY ASSESSMENT SUMMARY:\n";
      if (finalAiMessage.diagnosticSummary) {
        reportContent += `Summary of Symptoms: ${finalAiMessage.diagnosticSummary}\n`;
      }
      if (finalAiMessage.possibleConditions && finalAiMessage.possibleConditions.length > 0) {
        reportContent += "Possible Conditions (Preliminary, Not a Diagnosis):\n";
        finalAiMessage.possibleConditions.forEach(pc => {
          reportContent += `- ${pc.condition} (${pc.probabilityText})\n`;
        });
      }
      if (finalAiMessage.recommendedSpecialist) {
        reportContent += `Recommended Specialist: ${finalAiMessage.recommendedSpecialist}\n`;
      }
      if (finalAiMessage.disclaimer) {
          reportContent += `\nIMPORTANT DISCLAIMER: ${finalAiMessage.disclaimer}\n`;
      }
    }
    
    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `HealthWiseAI_Report_${patientName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);

    toast({
      title: "Report Downloaded",
      description: "The consultation summary has been downloaded as a text file.",
    });
  };


  return (
    <div className="flex flex-col h-full bg-card border rounded-lg shadow-md">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex items-end gap-2",
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {msg.sender === 'ai' && (
                <Avatar className="h-8 w-8 self-start">
                  <AvatarFallback><Bot size={18} /></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "p-3 rounded-lg max-w-[75%] shadow-sm",
                  msg.sender === 'user'
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : msg.isSystem ? 'bg-blue-100 text-blue-700 border border-blue-300 rounded-bl-none text-xs italic' : 'bg-muted text-muted-foreground rounded-bl-none',
                  msg.isFinalDiagnosis && msg.sender === 'ai' ? 'border-2 border-green-500' : ''
                )}
              >
                {msg.isFinalDiagnosis && msg.sender ==='ai' && (
                  <div className="mb-2">
                    <h4 className="font-semibold text-base text-green-700">Preliminary Assessment Complete:</h4>
                     {msg.diagnosticSummary && <p className="text-sm mt-1"><strong className="font-medium">Summary:</strong> {msg.diagnosticSummary}</p>}
                    {msg.possibleConditions && msg.possibleConditions.length > 0 && (
                      <div className="mt-1">
                        <strong className="font-medium">Possible Conditions (Not a diagnosis):</strong>
                        <ul className="list-disc list-inside text-sm">
                          {msg.possibleConditions.map((pc, idx) => <li key={idx}>{pc.condition} ({pc.probabilityText})</li>)}
                        </ul>
                      </div>
                    )}
                    {msg.recommendedSpecialist && <p className="text-sm mt-1"><strong className="font-medium">Recommended Specialist:</strong> {msg.recommendedSpecialist}</p>}
                  </div>
                )}
                <p className={cn(
                  "text-sm whitespace-pre-wrap",
                  msg.isSystem ? "text-center" : "",
                  msg.sender === 'ai' && !msg.isFinalDiagnosis && !msg.isSystem ? "font-semibold" : "" // AI questions are bold
                )}>
                  {msg.text}
                </p>
                {!msg.isSystem && (
                   <p className={cn("text-xs mt-1 opacity-70", msg.sender === 'user' ? 'text-right' : 'text-left')}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                )}
                {msg.sender === 'ai' && msg.disclaimer && !msg.isSystem && (
                  <p className="text-xs italic mt-2 pt-2 border-t border-muted-foreground/20">{msg.disclaimer}</p>
                )}
              </div>
              {msg.sender === 'user' && (
                 <Avatar className="h-8 w-8 self-start">
                  <AvatarFallback><User size={18} /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-end gap-2 justify-start">
                <Avatar className="h-8 w-8 self-start">
                  <AvatarFallback><Bot size={18} /></AvatarFallback>
                </Avatar>
                <div className="bg-muted text-muted-foreground p-3 rounded-lg max-w-xs shadow rounded-bl-none">
                    <p className="text-sm italic">AI is thinking...</p>
                </div>
             </div>
          )}
          {isChatConcluded && (
            <div className="flex flex-col sm:flex-row justify-center items-center gap-2 mt-4 p-3 bg-muted rounded-md">
              <Button onClick={handleFindSpecialist} variant="default" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                <CalendarDays className="mr-2 h-4 w-4" /> Find a Specialist
                {currentRecommendedSpecialist && ` (${currentRecommendedSpecialist})`}
              </Button>
              <Button onClick={handleDownloadReport} variant="outline" className="w-full sm:w-auto">
                <Download className="mr-2 h-4 w-4" /> Download Report
              </Button>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t flex items-center gap-2 bg-background rounded-b-lg">
        <Input
          type="text"
          className="flex-1 focus:ring-accent focus:border-accent"
          placeholder={isChatConcluded ? "Consultation ended. Find a specialist or download report." : "Type your message..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading || isChatConcluded}
          aria-label="Chat input"
        />
        <Button
          onClick={handleSend}
          disabled={isLoading || input.trim() === '' || isChatConcluded}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          aria-label="Send message"
        >
          <Send className="h-5 w-5" />
        </Button>
      </div>
       {!isChatConcluded && (
         <p className="p-2 text-xs text-center text-muted-foreground">
            {messages.find(m => m.sender === 'ai' && m.disclaimer) ? 
             messages.find(m => m.sender === 'ai' && m.isFinalDiagnosis && m.disclaimer) || messages.find(m => m.sender === 'ai' && !m.isFinalDiagnosis && m.disclaimer)?.disclaimer
             : "AI responses are for informational purposes. Dialogue may take 8-10 turns."}
        </p>
       )}
    </div>
  );
}

