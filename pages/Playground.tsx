
import React, { useState, useRef, useEffect, useCallback } from 'react';
// FIX: Added 'Settings' to the imports to resolve "Cannot find name 'Settings'"
import { Mic, MicOff, Volume2, Play, Square, MessageSquare, Waves, History, Settings } from 'lucide-react';
// FIX: Import the 'decode' utility from gemini service for reliable base64 decoding
import { geminiService, decodeAudioData, createAudioBlob, decode } from '../services/gemini';
import { LiveServerMessage, Modality } from '@google/genai';
import { Interaction } from '../types';

const Playground: React.FC = () => {
  const [isLive, setIsLive] = useState(false);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [currentTranscription, setCurrentTranscription] = useState('');
  const [agentTranscription, setAgentTranscription] = useState('');

  // Audio Contexts
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopSession = useCallback(() => {
    setIsLive(false);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  }, []);

  const startSession = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      const onMessage = async (message: LiveServerMessage) => {
        // Transcriptions
        if (message.serverContent?.inputTranscription) {
          const text = message.serverContent.inputTranscription.text;
          setCurrentTranscription(prev => prev + ' ' + text);
        }
        if (message.serverContent?.outputTranscription) {
          const text = message.serverContent.outputTranscription.text;
          setAgentTranscription(prev => prev + ' ' + text);
        }

        // Audio Data
        const audioData = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
        if (audioData && outputAudioContextRef.current) {
          setIsThinking(false);
          const nextStartTime = Math.max(nextStartTimeRef.current, outputAudioContextRef.current.currentTime);
          // FIX: Use the standardized decode helper instead of manual split/map for better performance and compliance
          const buffer = await decodeAudioData(
            decode(audioData),
            outputAudioContextRef.current,
            24000,
            1
          );
          const source = outputAudioContextRef.current.createBufferSource();
          source.buffer = buffer;
          source.connect(outputAudioContextRef.current.destination);
          source.addEventListener('ended', () => {
            sourcesRef.current.delete(source);
          });
          source.start(nextStartTime);
          nextStartTimeRef.current = nextStartTime + buffer.duration;
          sourcesRef.current.add(source);
        }

        if (message.serverContent?.interrupted) {
          sourcesRef.current.forEach(s => s.stop());
          sourcesRef.current.clear();
          nextStartTimeRef.current = 0;
        }

        if (message.serverContent?.turnComplete) {
          // Clear temp transcriptions on turn end
          setCurrentTranscription('');
          setAgentTranscription('');
        }
      };

      const sessionPromise = geminiService.connectToVoice(
        "You are a helpful and friendly AI agent called Vox. Keep your responses concise and natural.",
        "Zephyr",
        onMessage,
        () => {
          setIsLive(true);
          const source = inputAudioContextRef.current!.createMediaStreamSource(stream);
          const processor = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
          processor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const blob = createAudioBlob(inputData);
            // CRITICAL: Ensure inputs are sent only after session resolves
            sessionPromiseRef.current?.then((session) => {
              session.sendRealtimeInput({ media: blob });
            });
          };
          source.connect(processor);
          processor.connect(inputAudioContextRef.current!.destination);
        }
      );

      sessionPromiseRef.current = sessionPromise;

    } catch (err) {
      console.error("Microphone access failed", err);
      alert("Please allow microphone access to use the playground.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col space-y-6 animate-in zoom-in-95 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-white dark:text-white text-gray-900">Agent Playground</h1>
          <p className="text-gray-500 dark:text-gray-500 text-gray-600">Test your agent's voice and intelligence in real-time.</p>
        </div>
        <div className="flex gap-4">
           <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 dark:bg-gray-900 bg-white border border-gray-800 dark:border-gray-800 border-gray-200 text-sm font-medium hover:border-indigo-500/50 transition-all text-white dark:text-white text-gray-900">
             <History className="w-4 h-4" /> History
           </button>
           <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 dark:bg-gray-900 bg-white border border-gray-800 dark:border-gray-800 border-gray-200 text-sm font-medium hover:border-indigo-500/50 transition-all text-white dark:text-white text-gray-900">
             <Volume2 className="w-4 h-4" /> Voice Settings
           </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-0">
        {/* Visualizer Area */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex-1 glass rounded-[40px] border-gray-800 dark:border-gray-800 border-gray-200 flex flex-col items-center justify-center relative overflow-hidden bg-gray-900/40 dark:bg-gray-900/40 bg-white shadow-sm">
            {/* Visualizer Blobs */}
            <div className={`absolute w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] transition-all duration-1000 ${isLive ? 'scale-150 animate-pulse' : 'scale-50'}`}></div>
            <div className={`absolute w-48 h-48 bg-purple-500/10 rounded-full blur-[60px] transition-all duration-1000 [animation-delay:0.5s] ${isLive ? 'scale-125 animate-pulse' : 'scale-50'}`}></div>

            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center transition-all duration-500 ${isLive ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_50px_rgba(99,102,241,0.3)] scale-110' : 'border-gray-800 dark:border-gray-800 border-gray-300 bg-gray-900 dark:bg-gray-900 bg-gray-100'}`}>
                {isLive ? <Waves className="w-12 h-12 text-indigo-400 animate-pulse" /> : <Mic className="w-12 h-12 text-gray-700 dark:text-gray-700 text-gray-400" />}
              </div>
              <h3 className="mt-8 font-heading text-2xl font-bold text-white dark:text-white text-gray-900">{isLive ? 'Vox is Listening...' : 'Agent Offline'}</h3>
              <p className="text-gray-500 dark:text-gray-500 text-gray-600 text-sm mt-2">{isLive ? 'Speak now to interact' : 'Click the button below to start the session'}</p>
            </div>

            {/* Captions overlay */}
            {(currentTranscription || agentTranscription) && (
              <div className="absolute bottom-12 inset-x-12 p-6 glass rounded-2xl border-indigo-500/20 text-center animate-in slide-in-from-bottom-2">
                {currentTranscription && (
                  <p className="text-gray-400 dark:text-gray-400 text-gray-600 text-sm italic mb-2">You: {currentTranscription}</p>
                )}
                {agentTranscription && (
                  <p className="text-white dark:text-white text-gray-900 font-medium text-lg">Vox: {agentTranscription}</p>
                )}
              </div>
            )}
          </div>

          <div className="flex justify-center gap-6">
            {!isLive ? (
              <button 
                onClick={startSession}
                className="group flex items-center gap-3 px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2rem] font-bold text-lg shadow-2xl shadow-indigo-600/40 transition-all active:scale-95"
              >
                <Play className="w-6 h-6 fill-current" /> Start Session
              </button>
            ) : (
              <button 
                onClick={stopSession}
                className="flex items-center gap-3 px-10 py-5 bg-red-500/10 hover:bg-red-500/20 text-red-500 border-2 border-red-500/30 rounded-[2rem] font-bold text-lg transition-all active:scale-95"
              >
                <Square className="w-6 h-6 fill-current" /> Stop Session
              </button>
            )}
          </div>
        </div>

        {/* Info / Config Sidebar */}
        <div className="space-y-6">
          <div className="bg-gray-900/40 dark:bg-gray-900/40 bg-white border border-gray-800 dark:border-gray-800 border-gray-200 rounded-3xl p-6 shadow-sm">
            <h4 className="font-heading font-bold mb-4 flex items-center gap-2 text-white dark:text-white text-gray-900">
              <Settings className="w-4 h-4 text-indigo-400" /> Active Configuration
            </h4>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold block mb-1">Model</label>
                <p className="text-sm font-medium text-indigo-300 dark:text-indigo-300 text-indigo-600">gemini-2.5-flash-native</p>
              </div>
              <div>
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold block mb-1">Voice Profile</label>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-3 py-1 bg-gray-800 dark:bg-gray-800 bg-gray-100 text-white dark:text-white text-gray-900 rounded-lg text-xs font-semibold">Zephyr (Male)</span>
                  <span className="px-3 py-1 bg-gray-800 dark:bg-gray-800 bg-gray-100 text-white dark:text-white text-gray-900 rounded-lg text-xs font-semibold">16khz PCM</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold block mb-1">Personality</label>
                <p className="text-xs text-gray-400 dark:text-gray-400 text-gray-600 leading-relaxed italic">
                  "Friendly, concise, professional customer support agent for a SaaS platform."
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/40 dark:bg-gray-900/40 bg-white border border-gray-800 dark:border-gray-800 border-gray-200 rounded-3xl p-6 flex-1 flex flex-col shadow-sm">
            <h4 className="font-heading font-bold mb-4 flex items-center gap-2 text-white dark:text-white text-gray-900">
              <MessageSquare className="w-4 h-4 text-purple-400" /> Transcript
            </h4>
            <div className="flex-1 space-y-4 overflow-y-auto max-h-[300px] pr-2">
              {interactions.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-gray-600 text-center px-4">
                  <History className="w-8 h-8 mb-2 opacity-20" />
                  <p className="text-xs">No activity yet. Start a session and say hello!</p>
                </div>
              )}
              {interactions.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                   <span className="text-[10px] text-gray-500 mb-1">{msg.role === 'user' ? 'You' : 'Agent'}</span>
                   <div className={`px-4 py-2 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-gray-800 dark:bg-gray-800 bg-gray-200 text-gray-300 dark:text-gray-300 text-gray-900 rounded-tl-none'}`}>
                     {msg.text}
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Playground;
