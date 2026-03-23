import { MOCK_AGENTS } from '@/data/mock';
import { AgentStatusBadge } from './AgentStatusBadge';
import { Crown, Wand2, RefreshCw, Search, TestTube, Shield, GitBranch, Rocket, Lock, FileText, Play, Square, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  Crown, Wand2, RefreshCw, Search, TestTube, Shield, GitBranch, Rocket, Lock, FileText,
};

export function AgentsPanel() {
  return (
    <div className="h-full overflow-auto p-4 space-y-2">
      <div className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-3">Agents ({MOCK_AGENTS.length})</div>
      {MOCK_AGENTS.map(agent => {
        const Icon = iconMap[agent.icon] || Crown;
        return (
          <div key={agent.name} className="flex items-center justify-between p-2.5 rounded-lg bg-card/50 border border-border hover:border-border-active/30 transition-colors">
            <div className="flex items-center gap-3">
              <Icon className={cn('w-4 h-4', agent.color)} />
              <span className="text-sm text-foreground font-medium">{agent.name}</span>
              <AgentStatusBadge status={agent.status} />
            </div>
            <div className="flex items-center gap-1">
              {agent.status === 'RUNNING' ? (
                <button className="p-1 rounded hover:bg-destructive/20 text-destructive transition-colors">
                  <Square className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button className="p-1 rounded hover:bg-success/20 text-success transition-colors">
                  <Play className="w-3.5 h-3.5" />
                </button>
              )}
              <button className="p-1 rounded hover:bg-accent text-muted-foreground transition-colors">
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
