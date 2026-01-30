
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { Vertical, ChatMessage } from '../types';
import { VERTICAL_CONFIG } from '../constants';
import { sendMessageToGemini } from '../services/gemini';

interface Props {
  vertical: Vertical;
  onAction?: (action: string) => void;
}

const AIConcierge: React.FC<Props> = ({ vertical, onAction }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: `Hello! I am your ${VERTICAL_CONFIG[vertical].conciergeTitle}. How can I assist your community today?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);
    onAction?.('Analyzing request');

    const history = messages.slice(1).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user' as const,
      parts: [{ text: m.content }]
    }));

    const response = await sendMessageToGemini(
      userMsg,
      VERTICAL_CONFIG[vertical].systemInstruction,
      history
    );

    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setLoading(false);
    onAction?.('Completed response');
  };

  return (
    <div className="flex flex-col h-[600px] bg-slate-800/80 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
      <div className={`p-4 border-b border-slate-700 bg-${VERTICAL_CONFIG[vertical].color}-600/10 flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg bg-${VERTICAL_CONFIG[vertical].color}-500/20 text-${VERTICAL_CONFIG[vertical].color}-400`}>
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-slate-100">{VERTICAL_CONFIG[vertical].conciergeTitle}</h2>
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Powered by Agentic Intelligence
            </p>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl flex gap-3 ${
              msg.role === 'user' 
                ? `bg-${VERTICAL_CONFIG[vertical].color}-600 text-white rounded-tr-none` 
                : 'bg-slate-700/50 text-slate-200 border border-slate-600 rounded-tl-none'
            }`}>
              {msg.role === 'assistant' && <Bot className="w-5 h-5 mt-1 shrink-0 opacity-50" />}
              <div className="prose prose-invert prose-sm max-w-none">
                {msg.content.split('\n').map((line, i) => <p key={i}>{line}</p>)}
              </div>
              {msg.role === 'user' && <User className="w-5 h-5 mt-1 shrink-0 opacity-50" />}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-700/50 p-4 rounded-2xl rounded-tl-none border border-slate-600">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-800 border-t border-slate-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className={`p-3 rounded-xl bg-${VERTICAL_CONFIG[vertical].color}-600 hover:bg-${VERTICAL_CONFIG[vertical].color}-500 disabled:opacity-50 transition-colors shadow-lg shadow-emerald-900/20`}
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIConcierge;
