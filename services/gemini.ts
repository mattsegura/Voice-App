
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";

// Standard decoding for base64 strings (manual implementation as required)
// Exporting for use in other components to process binary audio data
export function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Standard encoding for base64 strings
export function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

// PCM Audio decoding for Live API
export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

// Helper to create PCM blobs for Live API
export function createAudioBlob(data: Float32Array): { data: string; mimeType: string } {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

export class VoxGeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // FIX: Always use process.env.API_KEY directly for initialization
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  // Live session connect wrapper
  connectToVoice(
    systemInstruction: string, 
    voice: string,
    onMessage: (message: LiveServerMessage) => void,
    onOpen?: () => void,
    onClose?: () => void,
    onError?: (e: any) => void
  ) {
    return this.ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: onOpen || (() => console.log('Session Opened')),
        onmessage: onMessage,
        onclose: onClose || (() => console.log('Session Closed')),
        onerror: onError || ((e) => console.error('Session Error', e)),
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } },
        },
        systemInstruction,
        inputAudioTranscription: {},
        outputAudioTranscription: {},
      },
    });
  }

  // Quick summary/generation using Flash
  async generateAgentIdea(industry: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a brief profile for a voice AI agent in the ${industry} industry. Include a name, personality traits, and a short system instruction. Format as JSON with keys: name, personality, instruction.`,
      config: {
        responseMimeType: "application/json",
      }
    });
    // response.text is a property
    return JSON.parse(response.text);
  }
}

export const geminiService = new VoxGeminiService();
