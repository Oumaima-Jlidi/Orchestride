import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/orchestride/AppLayout';
import { MOCK_PROJECTS, CATEGORY_CONFIG } from '@/data/mock';
import { Plus, Search, Star, Globe, Server, Bot, Terminal, BookOpen, FlaskConical, MoreVertical, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = { Globe, Server, Bot, Terminal, BookOpen, FlaskConical };

export default function DashboardPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');
  const navigate = useNavigate();

  const filtered = MOCK_PROJECTS.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter !== 'all' && p.category !== filter) return false;
    return true;
  });

  const favorites = MOCK_PROJECTS.filter(p => p.favorite);
  const recent = [...MOCK_PROJECTS].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Mes Projets</h1>
            <p className="text-muted-foreground text-sm mt-1">{MOCK_PROJECTS.length} projets</p>
          </div>
          <button onClick={() => navigate('/projects/new')} className="px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all inline-flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" /> Nouveau projet
          </button>
        </div>

        {/* Search & Filters */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher un projet..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setFilter('all')} className={cn('px-3 py-2 rounded-lg text-xs font-medium transition-colors', filter === 'all' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent')}>
              Tous
            </button>
            {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => (
              <button key={key} onClick={() => setFilter(key)} className={cn('px-3 py-2 rounded-lg text-xs font-medium transition-colors', filter === key ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent')}>
                {cfg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Favorites */}
        {favorites.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
              <Star className="w-3.5 h-3.5 text-warning" /> Favoris
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {favorites.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* Recent */}
        <div className="mb-8">
          <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" /> Récents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(filter === 'all' && !search ? recent : filtered).map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function ProjectCard({ project: p, index }: { project: typeof MOCK_PROJECTS[0]; index: number }) {
  const cat = CATEGORY_CONFIG[p.category];
  const Icon = iconMap[cat.icon] || Globe;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        to={`/projects/${p.id}`}
        className="block glass rounded-xl p-5 hover:border-primary/30 hover:glow-sm transition-all group"
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={cn('w-8 h-8 rounded-lg bg-muted flex items-center justify-center')}>
              <Icon className={cn('w-4 h-4', cat.color)} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground text-sm group-hover:text-primary transition-colors">{p.name}</h3>
              <span className={cn('text-[10px] font-mono', cat.color)}>{cat.label}</span>
            </div>
          </div>
          {p.favorite && <Star className="w-3.5 h-3.5 text-warning fill-warning" />}
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{p.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {p.tags.slice(0, 3).map(t => (
              <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-muted text-muted-foreground">{t}</span>
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground">{p.updatedAt}</span>
        </div>
      </Link>
    </motion.div>
  );
}
