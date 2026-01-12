
import React from 'react';
import { 
  LayoutDashboard, 
  Mic, 
  Settings, 
  Plus, 
  Activity, 
  Play, 
  MessageSquare, 
  Zap, 
  Shield, 
  Layers,
  ChevronRight,
  User,
  LogOut,
  MoreVertical,
  Volume2
} from 'lucide-react';

export const NAVIGATION = [
  { name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/' },
  { name: 'Agents', icon: <Mic className="w-5 h-5" />, path: '/agents' },
  { name: 'Analytics', icon: <Activity className="w-5 h-5" />, path: '/analytics' },
  { name: 'Playground', icon: <Play className="w-5 h-5" />, path: '/playground' },
  { name: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/settings' },
];

export const AVAILABLE_VOICES = [
  { id: 'Zephyr', label: 'Zephyr', trait: 'Helpful & Clear' },
  { id: 'Puck', label: 'Puck', trait: 'Energetic & Fast' },
  { id: 'Charon', label: 'Charon', trait: 'Deep & Professional' },
  { id: 'Kore', label: 'Kore', trait: 'Warm & Friendly' },
  { id: 'Fenrir', label: 'Fenrir', trait: 'Bold & Direct' },
];

export const MOCK_AGENTS: any[] = [
  {
    id: '1',
    name: 'Customer Support Pro',
    description: 'Handles basic billing and support queries.',
    status: 'active',
    voice: 'Kore',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
    tags: ['Support', 'Billing'],
  },
  {
    id: '2',
    name: 'Tech Interviewer',
    description: 'Specialized in screening React candidates.',
    status: 'active',
    voice: 'Charon',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
    tags: ['HR', 'Tech'],
  },
  {
    id: '3',
    name: 'Travel Concierge',
    description: 'Personalized travel planning agent.',
    status: 'draft',
    voice: 'Zephyr',
    createdAt: Date.now() - 1000 * 60 * 60,
    tags: ['Hospitality'],
  }
];
