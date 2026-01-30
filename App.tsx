
import React, { useState, useEffect } from 'react';
import { Vertical, AgentStep } from './types';
import { NAVIGATION, VERTICAL_CONFIG } from './constants';
import { Sparkles, LayoutDashboard, Database, Activity, Menu, X, Shield, Rocket } from 'lucide-react';
import AIConcierge from './components/AIConcierge';
import AgentAutomata from './components/AgentAutomata';
import AnalyticsDashboard from './components/AnalyticsDashboard';

const App: React.FC = () => {
  const [vertical, setVertical] = useState<Vertical>(Vertical.CANNABIS);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [agentSteps, setAgentSteps] = useState<AgentStep[]>([
    { id: '1', label: 'Idle State', status: 'completed' },
    { id: '2', label: 'Await User Trigger', status: 'idle' },
    { id: '3', label: 'Context Retrieval', status: 'idle' },
    { id: '4', label: 'Gemini 3 Synthesis', status: 'idle' },
    { id: '5', label: 'Compliance Verification', status: 'idle' },
  ]);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 0) setShowExitIntent(true);
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const handleConciergeAction = (status: string) => {
    // Mock simulation of state transitions
    if (status.includes('Analyzing')) {
      setAgentSteps(prev => prev.map((s, i) => {
        if (i < 3) return { ...s, status: 'completed' };
        if (i === 3) return { ...s, status: 'running' };
        return s;
      }));
    } else {
      setAgentSteps(prev => prev.map(s => ({ ...s, status: 'completed' })));
      setTimeout(() => {
        setAgentSteps(prev => prev.map((s, i) => i === 0 ? { ...s, status: 'completed' } : { ...s, status: 'idle' }));
      }, 3000);
    }
  };

  const currentVertical = VERTICAL_CONFIG[vertical];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transition-transform lg:static lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded bg-gradient-to-tr from-blue-600 to-emerald-500">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="font-bold text-xl tracking-tight">OmniAI</h1>
            </div>
            <button className="lg:hidden" onClick={() => setIsSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-1 overflow-y-auto flex-1">
            <p className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Vertical Selector</p>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-800/50 rounded-lg mb-6">
              <button 
                onClick={() => setVertical(Vertical.CANNABIS)}
                className={`p-2 rounded flex flex-col items-center gap-1 transition-all ${vertical === Vertical.CANNABIS ? 'bg-emerald-600 shadow-lg text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {VERTICAL_CONFIG[Vertical.CANNABIS].icon}
                <span className="text-[10px] font-bold">Cannabis</span>
              </button>
              <button 
                onClick={() => setVertical(Vertical.HOA)}
                className={`p-2 rounded flex flex-col items-center gap-1 transition-all ${vertical === Vertical.HOA ? 'bg-blue-600 shadow-lg text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {VERTICAL_CONFIG[Vertical.HOA].icon}
                <span className="text-[10px] font-bold">HOA</span>
              </button>
            </div>

            <p className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Main Menu</p>
            {NAVIGATION.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-slate-800 text-white shadow-inner border border-slate-700' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
              >
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? `text-${currentVertical.color}-400` : ''}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-slate-800">
             <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
               <div className="flex items-center gap-2 mb-2">
                 <Shield className="w-4 h-4 text-emerald-400" />
                 <span className="text-xs font-bold text-slate-300">Enterprise Security</span>
               </div>
               <p className="text-[10px] text-slate-500 leading-relaxed">AES-256 Encrypted data-at-rest. HIPAA & PCI compliant node architecture.</p>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-950">
        <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 text-slate-400" onClick={() => setIsSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-xl font-bold text-slate-100">{currentVertical.name} Portal</h2>
              <p className="text-sm text-slate-500">{currentVertical.mission}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="hidden md:flex flex-col items-end mr-4">
               <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                 <Activity className="w-3 h-3" /> System Live
               </span>
               <span className="text-[10px] text-slate-500 tracking-wider uppercase">Latency: 24ms</span>
             </div>
             <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
               <Rocket className="w-4 h-4" /> Go Live
             </button>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-8">
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <AnalyticsDashboard vertical={vertical} />
                </div>
                <div>
                  <AgentAutomata steps={agentSteps} />
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AIConcierge vertical={vertical} onAction={handleConciergeAction} />
                <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6 flex flex-col">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Database className="w-5 h-5 text-blue-400" />
                    Context-Rich Data Layer
                  </h3>
                  <div className="flex-1 space-y-4">
                    <p className="text-slate-400 text-sm">
                      Our proprietary RAG (Retrieval-Augmented Generation) system synchronizes across fragmented data silos.
                    </p>
                    <div className="space-y-2">
                      <div className="p-3 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-800">
                        <span className="text-sm font-mono text-slate-500">dutchie_inventory_sync</span>
                        <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded text-[10px] font-bold">SYNCED</span>
                      </div>
                      <div className="p-3 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-800">
                        <span className="text-sm font-mono text-slate-500">hoa_bylaws_xml_parser</span>
                        <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded text-[10px] font-bold">PARSED</span>
                      </div>
                      <div className="p-3 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-800">
                        <span className="text-sm font-mono text-slate-500">state_compliance_api</span>
                        <span className="px-2 py-0.5 bg-blue-500/10 text-blue-500 rounded text-[10px] font-bold">READY</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-blue-600/10 rounded-xl border border-blue-500/20">
                    <p className="text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">Technical Specification</p>
                    <p className="text-slate-400 text-sm">
                      Utilizes RDF & WSDL standards for net-centric data management, ensuring <span className="text-slate-200">15-minute integration</span> capabilities.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'concierge' && (
            <div className="max-w-4xl mx-auto">
              <AIConcierge vertical={vertical} onAction={handleConciergeAction} />
            </div>
          )}

          {activeTab === 'compliance' && (
            <div className="bg-slate-800 rounded-2xl p-12 text-center space-y-6">
              <Shield className="w-20 h-20 text-blue-500 mx-auto opacity-50" />
              <h2 className="text-3xl font-bold">Governance & Compliance</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Securely managing complex documents via XML-based content management. Our systems normalize reputation through education and rigorous compliance monitoring.
              </p>
              <div className="flex justify-center gap-4">
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 w-48 text-left">
                  <p className="text-xs text-slate-500 mb-1">Total Audit Log</p>
                  <p className="text-xl font-bold">42,801</p>
                </div>
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 w-48 text-left">
                  <p className="text-xs text-slate-500 mb-1">Violation Shield</p>
                  <p className="text-xl font-bold">99.9%</p>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'Dutchie', desc: 'Real-time cannabis inventory sync', connected: vertical === Vertical.CANNABIS },
                { name: 'Jane Technologies', desc: 'Menu optimization engine', connected: false },
                { name: 'AppFolio', desc: 'HOA Management ERP integration', connected: vertical === Vertical.HOA },
                { name: 'Stripe', desc: 'Global payment processing', connected: true },
                { name: 'Zapier', desc: 'Workflow automation bridge', connected: true },
              ].map(int => (
                <div key={int.name} className="bg-slate-800 border border-slate-700 p-6 rounded-2xl hover:border-blue-500/50 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-xl border border-slate-700 flex items-center justify-center font-bold text-blue-400">
                      {int.name[0]}
                    </div>
                    {int.connected ? (
                      <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">CONNECTED</span>
                    ) : (
                      <button className="text-[10px] font-bold text-blue-400 hover:text-blue-300">CONNECT</button>
                    )}
                  </div>
                  <h4 className="font-bold mb-1">{int.name}</h4>
                  <p className="text-xs text-slate-500">{int.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Exit Intent Modal */}
      {showExitIntent && (
        <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-slate-900 border-2 border-blue-600 rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4">
               <button onClick={() => setShowExitIntent(false)} className="text-slate-500 hover:text-white">
                 <X className="w-6 h-6" />
               </button>
             </div>
             <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl" />
             <div className="relative">
                <LayoutDashboard className="w-16 h-16 text-blue-500 mb-6" />
                <h3 className="text-2xl font-bold mb-2">Before you leave...</h3>
                <p className="text-slate-400 mb-8">
                  Get our whitepaper on <span className="text-blue-400">Agentic Community Engines</span> and see how to increase CLTV by up to 300%.
                </p>
                <div className="space-y-4">
                   <input type="email" placeholder="Enter your work email" className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl" />
                   <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-600/20">
                     Get the Roadmap
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
