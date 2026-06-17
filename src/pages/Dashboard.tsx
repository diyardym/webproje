import React, { useState, useEffect } from 'react';
import type { ProjectIdea } from '../interfaces/types';
import { ProjectCard } from '../components/ProjectCard';
import { Stats } from '../components/Stats';
import { ProjectModal } from '../components/ProjectModal';
import { Search, SlidersHorizontal, Plus, Sparkles, FolderKanban } from 'lucide-react';

// Starter mock data to impress at first glance
const INITIAL_IDEAS: ProjectIdea[] = [
  {
    id: '1',
    title: 'SolarPath: Akıllı Solar Bisiklet Yolları',
    description: 'Şehir içindeki bisiklet yollarının üzerine yerleştirilen yarı şeffaf güneş panelleriyle geceleri aydınlatmayı kendi enerjisiyle sağlayan ve telefon şarj noktaları sunan yeşil altyapı projesi.',
    category: 'Sürdürülebilirlik',
    status: 'Planlama',
    targetDate: '2026-10-15',
    budget: 750000,
    tags: ['solar-energy', 'smart-city', 'green-tech', 'iot'],
  },
  {
    id: '2',
    title: 'NeuroArt: Zihin Gücüyle Sanat Tasarımı',
    description: 'EEG başlıklarından gelen beyin dalgalarını analiz ederek kullanıcının o anki duygu durumuna göre dinamik dijital tablolar üreten üretken yapay zeka ve sanat platformu.',
    category: 'AI & Teknoloji',
    status: 'Geliştirme',
    targetDate: '2026-12-01',
    budget: 240000,
    tags: ['ai', 'eeg-hardware', 'generative-art', 'brain-computer-interface'],
  },
  {
    id: '3',
    title: 'AgroBot: Akıllı Sulama & Gübreleme Robotu',
    description: 'Tarım arazilerinde toprak nemini ve pH dengesini sensörlerle analiz edip yalnızca ihtiyaç duyulan bölgelere nokta atışı su ve organik gübre püskürten güneş enerjili tarım robotu.',
    category: 'Sürdürülebilirlik',
    status: 'Fikir Aşamasında',
    targetDate: '2027-03-20',
    budget: 450000,
    tags: ['agriculture', 'robotics', 'smart-farming', 'sustainability'],
  },
  {
    id: '4',
    title: 'Engelsiz Ritim: Dokunsal Müzik Cihazı',
    description: 'İşitme engelli bireylerin müzik ritimlerini ve tınılarını titreşimli bileklikler ve göğüs yelekleri aracılığıyla dokunsal olarak hissetmesini sağlayan sosyal inovasyon projesi.',
    category: 'Sosyal Girişimcilik',
    status: 'Yayında',
    targetDate: '2026-05-10',
    budget: 120000,
    tags: ['accessibility', 'wearable-tech', 'music', 'social-impact'],
  }
];

interface DashboardProps {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  editingProject: ProjectIdea | null;
  setEditingProject: (project: ProjectIdea | null) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  isModalOpen,
  setIsModalOpen,
  editingProject,
  setEditingProject,
}) => {
  // Load from LocalStorage
  const [ideas, setIdeas] = useState<ProjectIdea[]>(() => {
    const stored = localStorage.getItem('dreamspace_ideas');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error loading ideas:', e);
        return INITIAL_IDEAS;
      }
    }
    return INITIAL_IDEAS;
  });

  useEffect(() => {
    const stored = localStorage.getItem('dreamspace_ideas');
    if (!stored) {
      localStorage.setItem('dreamspace_ideas', JSON.stringify(INITIAL_IDEAS));
    }
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Save to LocalStorage
  const saveToStorage = (updatedList: ProjectIdea[]) => {
    setIdeas(updatedList);
    localStorage.setItem('dreamspace_ideas', JSON.stringify(updatedList));
  };

  // CRUD Operations
  const handleSaveProject = (projectData: Omit<ProjectIdea, 'id'> & { id?: string }) => {
    if (projectData.id) {
      // Update
      const updated = ideas.map(idea =>
        idea.id === projectData.id ? (projectData as ProjectIdea) : idea
      );
      saveToStorage(updated);
    } else {
      // Create
      const newProject: ProjectIdea = {
        ...projectData,
        id: Date.now().toString(),
      };
      saveToStorage([newProject, ...ideas]);
    }
    setEditingProject(null);
  };

  const handleDeleteProject = (id: string) => {
    if (window.confirm('Bu harika fikri silmek istediğinize emin misiniz?')) {
      const updated = ideas.filter(idea => idea.id !== id);
      saveToStorage(updated);
    }
  };

  const handleEditClick = (project: ProjectIdea) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  // Filtered Ideas
  const filteredIdeas = ideas.filter(idea => {
    const matchesSearch =
      idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || idea.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || idea.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden glass-panel rounded-3xl p-6 sm:p-8 mb-8 border border-slate-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-indigo-500/10 to-purple-500/0 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="flex items-center gap-1.5 text-xs text-indigo-400 font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 animate-spin duration-3000" /> Hayallerini Kodla, Geleceği Tasarla
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Katılımcı Proje Arayüzü
            </h2>
            <p className="text-sm text-slate-400 mt-2 max-w-xl leading-relaxed">
              Eğitimde kazandığınız teknik becerileri kendi hayal gücünüzle birleştirin. Yeni fikirler oluşturun, düzenleyin ve proje ağaçlarınızı şekillendirin.
            </p>
          </div>
          <div>
            <button
              onClick={() => {
                setEditingProject(null);
                setIsModalOpen(true);
              }}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
            >
              <Plus className="w-5 h-5" /> Fikir Paylaşımı Başlat
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <Stats ideas={ideas} />

      {/* Filter and Search Controls */}
      <div className="glass-panel rounded-2xl p-4 mb-8 flex flex-col lg:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Fikirlerde veya etiketlerde ara..."
            className="w-full bg-slate-900/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:bg-slate-900 transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wider mr-2">
            <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
            <span>Filtreler</span>
          </div>

          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="all">Tüm Kategoriler</option>
            <option value="AI & Teknoloji">AI & Teknoloji</option>
            <option value="Sürdürülebilirlik">Sürdürülebilirlik</option>
            <option value="Sanat & Tasarım">Sanat & Tasarım</option>
            <option value="Sosyal Girişimcilik">Sosyal Girişimcilik</option>
            <option value="Diğer">Diğer</option>
          </select>

          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="all">Tüm Durumlar</option>
            <option value="Fikir Aşamasında">Fikir Aşamasında</option>
            <option value="Planlama">Planlama</option>
            <option value="Geliştirme">Geliştirme</option>
            <option value="Yayında">Yayında</option>
          </select>
        </div>
      </div>

      {/* Grid of Idea Cards */}
      {filteredIdeas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIdeas.map(idea => (
            <ProjectCard
              key={idea.id}
              project={idea}
              onEdit={handleEditClick}
              onDelete={handleDeleteProject}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
          <FolderKanban className="w-12 h-12 text-slate-600 mb-4 animate-bounce" />
          <h3 className="text-lg font-bold text-white mb-1">Eşleşen Fikir Bulunamadı</h3>
          <p className="text-sm text-slate-400 max-w-sm">
            Aradığınız kriterlere uygun proje kaydı yok. Arama kelimelerinizi değiştirmeyi veya yeni bir fikir eklemeyi deneyin.
          </p>
        </div>
      )}

      {/* Modal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSaveProject}
        editingProject={editingProject}
      />
    </main>
  );
};
