import React from 'react';
import type { ProjectIdea } from '../interfaces/types';
import { Calendar, Tag, Trash2, Edit2, Briefcase } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectIdea;
  onEdit: (project: ProjectIdea) => void;
  onDelete: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete }) => {
  // Category coloring
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'AI & Teknoloji':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Sürdürülebilirlik':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Sanat & Tasarım':
        return 'bg-pink-500/10 text-pink-400 border-pink-500/20';
      case 'Sosyal Girişimcilik':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  // Status coloring
  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'Fikir Aşamasında':
        return 'bg-indigo-500/15 text-indigo-300';
      case 'Planlama':
        return 'bg-amber-500/15 text-amber-300';
      case 'Geliştirme':
        return 'bg-sky-500/15 text-sky-300';
      case 'Yayında':
        return 'bg-emerald-500/15 text-emerald-300';
      default:
        return 'bg-slate-500/15 text-slate-300';
    }
  };

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between min-h-[280px]">
      <div>
        {/* Header: Category & Status */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <span className={`text-xs px-2.5 py-1 rounded-lg font-medium border ${getCategoryStyles(project.category)}`}>
            {project.category}
          </span>
          <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${getStatusStyles(project.status)}`}>
            {project.status}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-indigo-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-slate-400 mb-4 line-clamp-3 leading-relaxed">
          {project.description}
        </p>
      </div>

      <div>
        {/* Metadata: Target Date & Budget */}
        <div className="grid grid-cols-2 gap-2 border-t border-slate-800/80 pt-4 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>{project.targetDate ? new Date(project.targetDate).toLocaleDateString('tr-TR') : 'Belirtilmedi'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 justify-end">
            <Briefcase className="w-3.5 h-3.5 text-slate-500" />
            <span className="font-semibold text-slate-300">
              {project.budget > 0 ? `${project.budget.toLocaleString('tr-TR')} ₺` : 'Bütçe Yok'}
            </span>
          </div>
        </div>

        {/* Tags */}
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="flex items-center gap-1 text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md">
                <Tag className="w-2.5 h-2.5 opacity-60" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions (Update, Delete) */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-800/60 pt-3">
          <button
            onClick={() => onEdit(project)}
            className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 px-2.5 py-1.5 rounded-lg hover:bg-indigo-500/10 transition-all duration-200"
          >
            <Edit2 className="w-3.5 h-3.5" /> Düzenle
          </button>
          <button
            onClick={() => onDelete(project.id)}
            className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 px-2.5 py-1.5 rounded-lg hover:bg-rose-500/10 transition-all duration-200"
          >
            <Trash2 className="w-3.5 h-3.5" /> Sil
          </button>
        </div>
      </div>
    </div>
  );
};
