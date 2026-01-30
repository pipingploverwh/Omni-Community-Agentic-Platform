
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { TrendingUp, Users, DollarSign, MousePointer2 } from 'lucide-react';
import { Vertical } from '../types';

const data = [
  { name: 'Week 1', conv: 4, cltv: 2400 },
  { name: 'Week 2', conv: 7, cltv: 3100 },
  { name: 'Week 3', conv: 12, cltv: 4800 },
  { name: 'Week 4', conv: 15, cltv: 6200 },
  { name: 'Week 5', conv: 18, cltv: 8400 },
];

interface Props {
  vertical: Vertical;
}

const AnalyticsDashboard: React.FC<Props> = ({ vertical }) => {
  const isCannabis = vertical === Vertical.CANNABIS;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Conversion Uplift</p>
            <h4 className="text-2xl font-bold">+13.4%</h4>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
            <MousePointer2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-400">CTR Increase</p>
            <h4 className="text-2xl font-bold">+42.1%</h4>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Agent Interactions</p>
            <h4 className="text-2xl font-bold">1,284</h4>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-400">{isCannabis ? 'Avg Order Value' : 'Collection Efficiency'}</p>
            <h4 className="text-2xl font-bold">{isCannabis ? '$84.20' : '98.5%'}</h4>
          </div>
        </div>
      </div>

      <div className="md:col-span-2 bg-slate-800 border border-slate-700 p-6 rounded-2xl">
        <h3 className="text-lg font-semibold mb-6 flex items-center justify-between">
          Revenue Growth Trend
          <span className="text-xs font-normal text-slate-500">Post-AI Deployment</span>
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                itemStyle={{ color: '#f1f5f9' }}
              />
              <Area type="monotone" dataKey="cltv" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="md:col-span-2 bg-slate-800 border border-slate-700 p-6 rounded-2xl">
        <h3 className="text-lg font-semibold mb-6">User Conversion Stages</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { name: 'Initial Awareness', val: 1000 },
              { name: 'Agent Discovery', val: 750 },
              { name: 'Personalized Recs', val: 400 },
              { name: 'Successful Tx', val: 120 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                {[0, 1, 2, 3].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 3 ? '#10b981' : '#475569'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
