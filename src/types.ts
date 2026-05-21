export type ActiveTab = 'ai-assistant' | 'sandbox' | 'encoder' | 'regex' | 'json-jwt' | 'creator-hub' | 'cpp-lens';

export type AiModel = 'gemini' | 'chatgpt' | 'deepseek' | 'devin';

export interface CodeTemplate {
  id: string;
  name: string;
  prompt: string;
  systemInstruction?: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
