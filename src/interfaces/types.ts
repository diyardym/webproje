export interface ProjectIdea {
  id: string;
  title: string;
  description: string;
  category: 'AI & Teknoloji' | 'Sürdürülebilirlik' | 'Sanat & Tasarım' | 'Sosyal Girişimcilik' | 'Diğer';
  status: 'Fikir Aşamasında' | 'Planlama' | 'Geliştirme' | 'Yayında';
  targetDate: string;
  budget: number;
  tags: string[];
}
