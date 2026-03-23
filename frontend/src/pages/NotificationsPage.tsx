import { AppLayout } from '@/components/orchestride/AppLayout';
import { useNotificationStore } from '@/stores/notificationStore';
import { Bot, AlertTriangle, Rocket, XCircle, GitBranch, CheckCircle, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap: Record<string, { icon: React.ElementType; color: string }> = {
  agent: { icon: Bot, color: 'text-success' },
  quota: { icon: AlertTriangle, color: 'text-warning' },
  deploy: { icon: Rocket, color: 'text-success' },
  error: { icon: XCircle, color: 'text-destructive' },
  workflow: { icon: GitBranch, color: 'text-secondary' },
  message: { icon: Bell, color: 'text-info' },
};

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllRead } = useNotificationStore();

  return (
    <AppLayout>
      <div className="p-8 max-w-3xl mx-auto animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-display font-bold text-foreground">Notifications</h1>
          <button onClick={markAllRead} className="text-sm text-primary hover:text-primary/80">Tout marquer comme lu</button>
        </div>
        <div className="space-y-2">
          {notifications.map(n => {
            const cfg = iconMap[n.type] || iconMap.message;
            const Icon = cfg.icon;
            return (
              <div key={n.id} onClick={() => markAsRead(n.id)} className={cn('glass rounded-xl p-4 flex items-start gap-4 cursor-pointer transition-colors hover:border-primary/30', !n.read && 'border-primary/20')}>
                <Icon className={cn('w-5 h-5 mt-0.5', cfg.color)} />
                <div className="flex-1">
                  <p className={cn('text-sm', n.read ? 'text-muted-foreground' : 'text-foreground')}>{n.message}</p>
                  <span className="text-[10px] text-muted-foreground font-mono">{new Date(n.timestamp).toLocaleString('fr-FR')}</span>
                </div>
                {!n.read && <span className="w-2 h-2 rounded-full bg-primary mt-2" />}
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
