import { AppLayout } from '@/components/orchestride/AppLayout';
import { PLANS, MOCK_INVOICES } from '@/data/mock';
import { useAuthStore } from '@/stores/authStore';
import { PlanBadge } from '@/components/orchestride/PlanBadge';
import { Check, Download, CreditCard, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

const usage = { messages: { used: 412, limit: 500 }, projects: { used: 5, limit: 999 }, agents: { used: 3, limit: 5 } };

export default function BillingPage() {
  const { user } = useAuthStore();

  return (
    <AppLayout>
      <div className="p-8 max-w-5xl mx-auto animate-fade-in">
        <h1 className="text-2xl font-display font-bold text-foreground mb-6">Abonnement & Facturation</h1>

        {/* Current plan */}
        <div className="glass rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Plan actuel</div>
              <PlanBadge plan={user?.plan || 'FREE'} className="text-base px-3 py-1" />
            </div>
            <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              Changer de plan
            </button>
          </div>

          {/* Quota bars */}
          <div className="space-y-4">
            {Object.entries(usage).map(([key, val]) => {
              const pct = (val.used / val.limit) * 100;
              return (
                <div key={key}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-foreground capitalize">{key === 'messages' ? 'Messages IA' : key === 'projects' ? 'Projets' : 'Agents simultanés'}</span>
                    <span className="font-mono text-muted-foreground">{val.used} / {val.limit}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={cn('h-full rounded-full transition-all', pct > 90 ? 'bg-destructive' : pct > 70 ? 'bg-warning' : 'bg-primary')} style={{ width: `${Math.min(pct, 100)}%` }} />
                  </div>
                  {pct >= 80 && (
                    <div className={cn('flex items-center gap-1 mt-1 text-xs', pct >= 100 ? 'text-destructive' : 'text-warning')}>
                      <AlertTriangle className="w-3 h-3" />
                      {pct >= 100 ? 'Quota atteint !' : 'Quota bientôt atteint'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment method */}
        <div className="glass rounded-xl p-6 mb-6">
          <h2 className="font-display font-semibold text-foreground mb-4">Méthode de paiement</h2>
          <div className="flex items-center gap-4 p-4 rounded-lg bg-muted">
            <CreditCard className="w-8 h-8 text-primary" />
            <div>
              <div className="text-sm text-foreground font-medium">Visa se terminant par 4242</div>
              <div className="text-xs text-muted-foreground">Expire 12/2026</div>
            </div>
          </div>
        </div>

        {/* Invoices */}
        <div className="glass rounded-xl p-6">
          <h2 className="font-display font-semibold text-foreground mb-4">Historique des factures</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted-foreground text-xs border-b border-border">
                <th className="text-left py-2">Date</th>
                <th className="text-left py-2">Montant</th>
                <th className="text-left py-2">Statut</th>
                <th className="text-right py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_INVOICES.map(inv => (
                <tr key={inv.id} className="border-b border-border last:border-0">
                  <td className="py-3 text-foreground">{inv.date}</td>
                  <td className="py-3 text-foreground font-mono">{inv.amount}</td>
                  <td className="py-3"><span className="px-2 py-0.5 rounded text-xs bg-success/20 text-success">{inv.status}</span></td>
                  <td className="py-3 text-right"><button className="text-primary hover:text-primary/80"><Download className="w-4 h-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
