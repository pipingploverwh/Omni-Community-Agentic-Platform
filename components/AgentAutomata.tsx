
import React from 'react';
import { CheckCircle2, Circle, Loader2, AlertCircle } from 'lucide-react';
import { AgentStep } from '../types';

interface Props {
  steps: AgentStep[];
}

const AgentAutomata: React.FC<Props> = ({ steps }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl">
      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
        Agentic Finite State Automata
      </h3>
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className="relative flex items-start gap-4">
            {index !== steps.length - 1 && (
              <div className="absolute left-3 top-7 w-[2px] h-6 bg-slate-700" />
            )}
            <div className="mt-1">
              {step.status === 'completed' && <CheckCircle2 className="w-6 h-6 text-emerald-500" />}
              {step.status === 'running' && <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />}
              {step.status === 'idle' && <Circle className="w-6 h-6 text-slate-600" />}
              {step.status === 'error' && <AlertCircle className="w-6 h-6 text-red-500" />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <p className={`font-medium ${step.status === 'running' ? 'text-blue-400' : 'text-slate-300'}`}>
                  {step.label}
                </p>
                {step.timestamp && <span className="text-xs text-slate-500">{step.timestamp}</span>}
              </div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mt-0.5">
                {step.status}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentAutomata;
