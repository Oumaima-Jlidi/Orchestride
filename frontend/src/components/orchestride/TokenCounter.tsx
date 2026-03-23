import { cn } from '@/lib/utils';

export function TokenCounter({ used, limit, className }: { used: number; limit: number; className?: string }) {
  const pct = Math.min((used / limit) * 100, 100);
  const color = pct > 90 ? 'bg-destructive' : pct > 70 ? 'bg-warning' : 'bg-primary';

  return (
    <div className={cn('flex items-center gap-2 text-xs font-mono text-muted-foreground', className)}>
      <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all', color)} style={{ width: `${pct}%` }} />
      </div>
      <span>{used.toLocaleString()} / {limit.toLocaleString()}</span>
    </div>
  );
}
