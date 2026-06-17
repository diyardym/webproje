import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import type { ProjectIdea } from './interfaces/types';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectIdea | null>(null);

  const handleAddClick = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onAddClick={handleAddClick} />
      <div className="flex-1">
        <Dashboard
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          editingProject={editingProject}
          setEditingProject={setEditingProject}
        />
      </div>
      
      {/* Footer */}
      <footer className="w-full py-6 mt-12 border-t border-slate-900 bg-slate-950/80 backdrop-blur-sm text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} DreamSpace. Tüm hakları saklıdır.</p>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">Github</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Kullanım Koşulları</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Gizlilik Politikası</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

