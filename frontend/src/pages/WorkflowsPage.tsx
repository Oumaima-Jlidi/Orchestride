import { AppLayout } from '@/components/orchestride/AppLayout';
import { MOCK_WORKFLOWS } from '@/data/mock';
import { Plus, Play, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const triggerColors: Record<string, string> = {
  MANUEL: 'bg-muted text-muted-foreground',
  SAUVEGARDE: 'bg-info/20 text-info',
  COMMIT_GIT: 'bg-warning/20 text-warning',
  FIN_AGENT: 'bg-secondary/20 text-secondary',
  PLANIFIE: 'bg-success/20 text-success',
};

export default function WorkflowsPage() {
  return (
    <AppLayout>
      <div className="p-8 max-w-4xl mx-auto animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-display font-bold text-foreground">Workflows</h1>
          <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-2"><Plus className="w-4 h-4" /> Nouveau workflow</button>
        </div>
        <div className="space-y-3">
          {MOCK_WORKFLOWS.map(w => (
            <div key={w.id} className="glass rounded-xl p-5 flex items-center justify-between hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-4">
                <div>
                  <h3 className="text-sm font-medium text-foreground">{w.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn('text-[10px] px-2 py-0.5 rounded font-mono', triggerColors[w.trigger])}>{w.trigger}</span>
                    <span className="text-[10px] text-muted-foreground">Dernière exéc: {w.lastRun}</span>
                    <span className="text-[10px] text-muted-foreground">Succès: {w.successRate}%</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className={cn('w-8 h-4 rounded-full relative cursor-pointer', w.active ? 'bg-success' : 'bg-muted')}>
                  <div className={cn('w-3 h-3 rounded-full bg-foreground absolute top-0.5 transition-transform', w.active ? 'translate-x-4' : 'translate-x-0.5')} />
                </div>
                <button className="p-1.5 rounded hover:bg-success/20 text-success"><Play className="w-3.5 h-3.5" /></button>
                <button className="p-1.5 rounded hover:bg-accent text-muted-foreground"><Pencil className="w-3.5 h-3.5" /></button>
                <button className="p-1.5 rounded hover:bg-destructive/20 text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
