
'use client';

import type { Message } from '@/lib/types';
import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send, User, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatWindowProps {
  initialPatientContext?: string;
}

export default function ChatWindow({ initialPatientContext }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [contextSent, setContextSent] = useState(false);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  };

  useEffect(scrollToBottom, [messages]);
  
  useEffect(() => {
    if (initialPatientContext && messages.length === 0) {
      // Optional: Display the collected vitals as an initial system message or AI message
      // For now, it's just passed to the first user message's API call
      console.log("Initial patient context for chat:", initialPatientContext);
    }
  }, [initialPatientContext, messages.length]);

  const handleSend = async () => {
    if (input.trim() === '') return;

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

    try {
      const payload: { message: string; patientContext?: string } = {
        message: currentInput,
      };

      if (initialPatientContext && !contextSent) {
        payload.patientContext = initialPatientContext;
        setContextSent(true); // Ensure context is sent only once
      }
      
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), 
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ response: "An API error occurred." }));
        throw new Error(errorData.response || `API error: ${res.status}`);
      }

      const data = await res.json();

      const newAiMessage: Message = {
        id: Date.now().toString() + '-ai',
        text: data.response,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, newAiMessage]);

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessageText = error instanceof Error ? error.message : "Sorry, I couldn't process that request right now. Please try again later.";
      const errorMessage: Message = {
        id: Date.now().toString() + '-error',
        text: errorMessageText,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSend();
    }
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
                <Avatar className="h-8 w-8">
                  <AvatarFallback><Bot size={18} /></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "p-3 rounded-lg max-w-[70%] shadow",
                  msg.sender === 'user'
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : 'bg-muted text-muted-foreground rounded-bl-none'
                )}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                <p className={cn("text-xs mt-1", msg.sender === 'user' ? 'text-primary-foreground/70 text-right' : 'text-muted-foreground/70 text-left')}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              {msg.sender === 'user' && (
                 <Avatar className="h-8 w-8">
                  <AvatarFallback><User size={18} /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-end gap-2 justify-start">
                <Avatar className="h-8 w-8">
                  <AvatarFallback><Bot size={18} /></AvatarFallback>
                </Avatar>
                <div className="bg-muted text-muted-foreground p-3 rounded-lg max-w-xs shadow rounded-bl-none">
                    <p className="text-sm italic">AI is thinking...</p>
                </div>
             </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t flex items-center gap-2 bg-background rounded-b-lg">
        <Input
          type="text"
          className="flex-1 focus:ring-accent focus:border-accent"
          placeholder="Ask about your health..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
          aria-label="Chat input"
        />
        <Button
          onClick={handleSend}
          disabled={isLoading || input.trim() === ''}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          aria-label="Send message"
        >
          <Send className="h-5 w-5" />
        </Button>
      </div>
      <p className="p-2 text-xs text-center text-muted-foreground">
        AI responses are for informational purposes only and not a substitute for professional medical advice.
      </p>
    </div>
  );
}
