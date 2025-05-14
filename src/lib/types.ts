export interface Message {
  id: string; // Using string for IDs is generally more flexible
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}
