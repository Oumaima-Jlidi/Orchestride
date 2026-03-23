import { AppLayout } from '@/components/orchestride/AppLayout';
import { MOCK_AGENT_HISTORY } from '@/data/mock';
import { AgentStatusBadge } from '@/components/orchestride/AgentStatusBadge';
import { BarChart3 } from 'lucide-react';

export default function AgentsHistoryPage() {
  return (
    <AppLayout>
      <div className="p-8 max-w-6xl mx-auto animate-fade-in">
        <h1 className="text-2xl font-display font-bold text-foreground mb-6">Historique des Agents</h1>
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[{ label: 'Exécutions totales', value: '156' }, { label: 'Taux de succès', value: '94%' }, { label: 'Tokens consommés', value: '45,230' }, { label: 'Durée moyenne', value: '1m 42s' }].map(s => (
            <div key={s.label} className="glass rounded-xl p-4">
              <div className="text-xs text-muted-foreground mb-1">{s.label}</div>
              <div className="text-xl font-display font-bold text-foreground">{s.value}</div>
            </div>
          ))}
        </div>
        <div className="glass rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="text-muted-foreground text-xs border-b border-border">
              <th className="text-left p-3">Agent</th><th className="text-left p-3">Projet</th><th className="text-left p-3">Statut</th><th className="text-left p-3">Durée</th><th className="text-left p-3">Tokens</th><th className="text-left p-3">Date</th>
            </tr></thead>
            <tbody>
              {MOCK_AGENT_HISTORY.map(a => (
                <tr key={a.id} className="border-b border-border last:border-0 hover:bg-accent/30">
                  <td className="p-3 text-foreground font-medium">{a.agent}</td>
                  <td className="p-3 text-muted-foreground">{a.project}</td>
                  <td className="p-3"><AgentStatusBadge status={a.status} /></td>
                  <td className="p-3 font-mono text-muted-foreground">{a.duration}</td>
                  <td className="p-3 font-mono text-muted-foreground">{a.tokens.toLocaleString()}</td>
                  <td className="p-3 text-muted-foreground">{a.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
