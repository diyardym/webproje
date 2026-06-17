import React, { useState } from 'react';
import type { ProjectIdea } from '../interfaces/types';
import { X, Sparkles, Check } from 'lucide-react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: Omit<ProjectIdea, 'id'> & { id?: string }) => void;
  editingProject?: ProjectIdea | null;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingProject,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ProjectIdea['category']>('AI & Teknoloji');
  const [status, setStatus] = useState<ProjectIdea['status']>('Fikir Aşamasında');
  const [targetDate, setTargetDate] = useState('');
  const [budget, setBudget] = useState(0);
  const [tagInput, setTagInput] = useState('');

  const [prevEditingProject, setPrevEditingProject] = useState<ProjectIdea | null | undefined>(undefined);
  const [prevIsOpen, setPrevIsOpen] = useState(false);

  if (editingProject !== prevEditingProject || isOpen !== prevIsOpen) {
    setPrevEditingProject(editingProject);
    setPrevIsOpen(isOpen);
    
    if (editingProject) {
      setTitle(editingProject.title);
      setDescription(editingProject.description);
      setCategory(editingProject.category);
      setStatus(editingProject.status);
      setTargetDate(editingProject.targetDate);
      setBudget(editingProject.budget);
      setTagInput(editingProject.tags.join(', '));
    } else {
      setTitle('');
      setDescription('');
      setCategory('AI & Teknoloji');
      setStatus('Fikir Aşamasında');
      setTargetDate('');
      setBudget(0);
      setTagInput('');
    }
  }

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    onSave({
      id: editingProject?.id,
      title,
      description,
      category,
      status,
      targetDate,
      budget,
      tags,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>

      {/* Modal Content */}
      <div className="relative glass-panel rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-850">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white">
              {editingProject ? 'Fikri Güncelle' : 'Yeni Fikir Paylaş'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-semibold text-slate-350 uppercase tracking-wider mb-1.5">
              Proje Başlığı *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Örn: Yapay Zeka Tabanlı Atık Ayrıştırma Sistemi"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-350 uppercase tracking-wider mb-1.5">
              Açıklama / Detaylar
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Fikrinizin hedefini, çözdüğü problemi ve çalışma mantığını detaylandırın..."
              rows={4}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-350 uppercase tracking-wider mb-1.5">
                Kategori
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as ProjectIdea['category'])}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="AI & Teknoloji">AI & Teknoloji</option>
                <option value="Sürdürülebilirlik">Sürdürülebilirlik</option>
                <option value="Sanat & Tasarım">Sanat & Tasarım</option>
                <option value="Sosyal Girişimcilik">Sosyal Girişimcilik</option>
                <option value="Diğer">Diğer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-350 uppercase tracking-wider mb-1.5">
                Mevcut Durum
              </label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as ProjectIdea['status'])}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="Fikir Aşamasında">Fikir Aşamasında</option>
                <option value="Planlama">Planlama</option>
                <option value="Geliştirme">Geliştirme</option>
                <option value="Yayında">Yayında</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-350 uppercase tracking-wider mb-1.5">
                Hedeflenen Tarih
              </label>
              <input
                type="date"
                value={targetDate}
                onChange={e => setTargetDate(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-350 uppercase tracking-wider mb-1.5">
                Tahmini Bütçe (₺)
              </label>
              <input
                type="number"
                min="0"
                value={budget || ''}
                onChange={e => setBudget(Number(e.target.value))}
                placeholder="0"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-350 uppercase tracking-wider mb-1.5">
              Etiketler (Virgülle Ayırın)
            </label>
            <input
              type="text"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              placeholder="yapayzeka, mobil, startup, dogal"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-850">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Check className="w-4 h-4" />
              {editingProject ? 'Değişiklikleri Kaydet' : 'Paylaş'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
