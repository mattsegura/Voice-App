
export type VoiceID = 'Zephyr' | 'Puck' | 'Charon' | 'Kore' | 'Fenrir';

export interface Agent {
  id: string;
  name: string;
  description: string;
  systemInstruction: string;
  voice: VoiceID;
  status: 'active' | 'draft' | 'archived';
  createdAt: number;
  tags: string[];
}

export interface MetricData {
  time: string;
  calls: number;
  latency: number;
  cost: number;
}

export interface Interaction {
  role: 'user' | 'agent';
  text: string;
  timestamp: number;
}
