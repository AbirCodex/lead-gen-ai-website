export interface Lead {
  name: string;
  email: string;
  phone?: string;
  message?: string;
}

export interface ChatbotResponse {
  response: string;
  intent: string;
  confidence: number;
}