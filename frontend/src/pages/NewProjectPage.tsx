import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/orchestride/AppLayout';
import { CATEGORY_CONFIG } from '@/data/mock';
import { Globe, Server, Bot, Terminal, BookOpen, FlaskConical, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap: Record<string, React.ElementType> = { Globe, Server, Bot, Terminal, BookOpen, FlaskConical };

const templates = [
  { name: 'Next.js Starter', category: 'web-app', desc: 'Application Next.js 14 avec App Router' },
  { name: 'Node API REST', category: 'api-backend', desc: 'API Express.js avec TypeScript' },
  { name: 'Python Script', category: 'script-outil', desc: 'Script Python avec virtual env' },
  { name: 'Agent LangChain', category: 'agent-ia', desc: 'Agent IA avec LangChain + OpenAI' },
  { name: 'Projet vide', category: 'sandbox-test', desc: 'Projet vierge à configurer' },
];

export default function NewProjectPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [template, setTemplate] = useState('');
  const navigate = useNavigate();

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto p-8 animate-fade-in">
        <h1 className="text-2xl font-display font-bold text-foreground mb-2">Nouveau projet</h1>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-sm font-mono font-bold transition-colors',
                step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              )}>
                {step > s ? <Check className="w-4 h-4" /> : s}
              </div>
              {s < 3 && <div className={cn('w-12 h-0.5', step > s ? 'bg-primary' : 'bg-muted')} />}
            </div>
          ))}
          <span className="text-xs text-muted-foreground ml-2">Étape {step}/3</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Nom du projet</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Mon super projet" className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Décrivez votre projet..." rows={4} className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary resize-none" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">Catégorie</label>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => {
                      const Icon = iconMap[cfg.icon] || Globe;
                      return (
                        <button key={key} onClick={() => setCategory(key)} className={cn(
                          'flex items-center gap-3 p-4 rounded-xl border transition-all text-left',
                          category === key ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/30'
                        )}>
                          <Icon className={cn('w-5 h-5', cfg.color)} />
                          <span className="text-sm font-medium text-foreground">{cfg.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Tags</label>
                  <div className="flex gap-2 flex-wrap mb-2">
                    {tags.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary flex items-center gap-1">
                        {t}
                        <button onClick={() => setTags(tags.filter(x => x !== t))} className="hover:text-destructive">×</button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input type="text" value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())} placeholder="Ajouter un tag..." className="flex-1 px-3 py-2 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                    <button onClick={addTag} className="px-3 py-2 rounded-lg bg-primary/10 text-primary text-sm hover:bg-primary/20">Ajouter</button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <label className="text-sm font-medium text-foreground mb-1.5 block">Template</label>
                {templates.map(t => (
                  <button key={t.name} onClick={() => setTemplate(t.name)} className={cn(
                    'w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left',
                    template === t.name ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/30'
                  )}>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-foreground">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.desc}</div>
                    </div>
                    {template === t.name && <Check className="w-4 h-4 text-primary" />}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button onClick={() => step > 1 ? setStep(step - 1) : navigate('/dashboard')} className="px-4 py-2 rounded-lg border border-border text-foreground text-sm hover:bg-accent transition-colors inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> {step > 1 ? 'Précédent' : 'Annuler'}
          </button>
          {step < 3 ? (
            <button onClick={() => setStep(step + 1)} disabled={step === 1 && !name} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-all inline-flex items-center gap-2">
              Suivant <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={() => navigate('/projects/p1')} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all inline-flex items-center gap-2">
              Créer le projet <Check className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
