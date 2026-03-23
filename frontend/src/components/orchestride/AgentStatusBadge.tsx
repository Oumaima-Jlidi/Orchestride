import { type AgentStatus } from '@/data/mock';
import { cn } from '@/lib/utils';

const statusConfig: Record<AgentStatus, { label: string; className: string }> = {
  IDLE: { label: 'Idle', className: 'bg-muted text-muted-foreground' },
  RUNNING: { label: 'Running', className: 'bg-primary/20 text-primary animate-pulse-glow' },
  DONE: { label: 'Done', className: 'bg-success/20 text-success' },
  ERROR: { label: 'Error', className: 'bg-destructive/20 text-destructive' },
};

export function AgentStatusBadge({ status, className }: { status: AgentStatus; className?: string }) {
  const config = statusConfig[status];
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium', config.className, className)}>
      {status === 'RUNNING' && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
      {status === 'DONE' && <span className="w-1.5 h-1.5 rounded-full bg-success" />}
      {status === 'ERROR' && <span className="w-1.5 h-1.5 rounded-full bg-destructive" />}
      {config.label}
    </span>
  );
}
