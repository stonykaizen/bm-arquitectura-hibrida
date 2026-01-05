
import React from 'react';
import { KPICardProps } from '../types';

export const KPICard: React.FC<KPICardProps> = ({ label, value, subtext, icon }) => {
  return (
    <div className="bg-[#0a0a0a] border border-gray-800 p-6 rounded-lg cyber-glow transition-all duration-300 hover:border-cyan-900 group">
      <div className="flex justify-between items-start mb-4">
        <span className="text-gray-400 font-mono text-xs uppercase tracking-widest">{label}</span>
        <div className="text-cyan-500 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      </div>
      <div className="text-3xl font-bold text-white mb-2 font-mono">
        {value}
      </div>
      <div className="text-xs text-gray-500 leading-relaxed italic">
        {subtext}
      </div>
    </div>
  );
};
