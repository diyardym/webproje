import React from 'react';
import type { ProjectIdea } from '../interfaces/types';
import { Sparkles, Brain, Code, Rocket } from 'lucide-react';

interface StatsProps {
  ideas: ProjectIdea[];
}

export const Stats: React.FC<StatsProps> = ({ ideas }) => {
  const total = ideas.length;
  const planning = ideas.filter(i => i.status === 'Planlama').length;
  const developing = ideas.filter(i => i.status === 'Geliştirme').length;
  const launched = ideas.filter(i => i.status === 'Yayında').length;

  const statCards = [
    {
      title: 'Toplam Hayal/Fikir',
      value: total,
      icon: Brain,
      color: 'from-blue-500 to-indigo-500',
      textColor: 'text-blue-400',
    },
    {
      title: 'Planlama Aşaması',
      value: planning,
      icon: Sparkles,
      color: 'from-purple-500 to-pink-500',
      textColor: 'text-purple-400',
    },
    {
      title: 'Geliştirme Aşamasında',
      value: developing,
      icon: Code,
      color: 'from-amber-500 to-orange-500',
      textColor: 'text-amber-400',
    },
    {
      title: 'Hayata Geçenler',
      value: launched,
      icon: Rocket,
      color: 'from-emerald-500 to-teal-500',
      textColor: 'text-emerald-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div key={idx} className="glass-panel rounded-2xl p-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-indigo-500/10 to-purple-500/0 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">{card.title}</p>
                <h3 className="text-3xl font-bold mt-2 text-white tracking-tight">{card.value}</h3>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} bg-opacity-10 text-white shadow-lg`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
