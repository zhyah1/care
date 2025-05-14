import ChatWindow from '@/components/ChatWindow';
import { MessageSquare } from 'lucide-react';

export default function ChatPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.14)-theme(spacing.12)-theme(spacing.2))]"> {/* Adjust height considering header and page padding */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <MessageSquare className="h-8 w-8 text-primary" />
            AI Doctor Chat
        </h1>
        {/* Potential actions like clear chat, view history could go here */}
      </div>
      <div className="flex-1 min-h-0"> {/* This div ensures ChatWindow can take up remaining space */}
        <ChatWindow />
      </div>
    </div>
  );
}
