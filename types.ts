
export enum Vertical {
  CANNABIS = 'CANNABIS',
  HOA = 'HOA'
}

export interface AgentStep {
  id: string;
  label: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  timestamp?: string;
}

export interface MetricData {
  name: string;
  value: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface Integration {
  id: string;
  name: string;
  category: 'POS' | 'Payment' | 'Compliance' | 'CRM';
  status: 'connected' | 'available';
  logo: string;
}
