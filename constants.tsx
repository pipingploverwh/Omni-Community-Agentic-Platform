
import React from 'react';
import { Leaf, Home, ShieldCheck, Zap, BarChart3, Users, Settings } from 'lucide-react';
import { Vertical } from './types';

export const VERTICAL_CONFIG = {
  [Vertical.CANNABIS]: {
    name: 'Cannabis Retail',
    icon: <Leaf className="w-6 h-6" />,
    conciergeTitle: 'AI Budtender',
    color: 'emerald',
    mission: 'Normalizing wellness through education and discovery.',
    systemInstruction: `You are a professional AI Budtender for a premium cannabis dispensary. 
    Your goal is to guide users through delivery methods (joints, edibles, tinctures), 
    potency, and terpene profiles based on desired effects like sleep, focus, or creativity. 
    Focus on safety, compliance, and education. Mention terpenes like Myrcene (relaxing) or Limonene (uplifting) when relevant.`
  },
  [Vertical.HOA]: {
    name: 'HOA Communities',
    icon: <Home className="w-6 h-6" />,
    conciergeTitle: 'Resident Concierge',
    color: 'blue',
    mission: 'Empowering communities through transparent governance.',
    systemInstruction: `You are a professional HOA Resident Assistant. 
    Your goal is to help residents navigate CC&Rs (Covenants, Conditions & Restrictions), 
    submit architectural requests, and book amenities. 
    Ensure compliance with local laws and community rules. 
    Be polite, authoritative yet helpful, and clarify complex bylaws into simple instructions.`
  }
};

export const NAVIGATION = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'concierge', label: 'AI Concierge', icon: Zap },
  { id: 'compliance', label: 'Compliance & Data', icon: ShieldCheck },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'settings', label: 'Integrations', icon: Settings },
];
