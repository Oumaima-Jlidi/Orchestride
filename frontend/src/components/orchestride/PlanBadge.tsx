import { cn } from '@/lib/utils';
import type { PlanType } from '@/data/mock';

const planConfig: Record<PlanType, { className: string }> = {
  FREE: { className: 'bg-muted text-muted-foreground' },
  PRO: { className: 'bg-primary/20 text-primary border-primary/30' },
  ENTERPRISE: { className: 'bg-warning/20 text-warning border-warning/30' },
};

export function PlanBadge({ plan, className }: { plan: PlanType; className?: string }) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-semibold border', planConfig[plan].className, className)}>
      {plan}
    </span>
  );
}
