import { AppLayout } from '@/components/orchestride/AppLayout';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Zap, FolderKanban, Bot } from 'lucide-react';

const monthly = Array.from({ length: 12 }, (_, i) => ({ month: ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'][i], projects: Math.floor(Math.random() * 5) + 1 }));
const daily = Array.from({ length: 30 }, (_, i) => ({ day: `${i + 1}`, tokens: Math.floor(Math.random() * 200) + 50 }));
const agents = [
  { name: 'Generator', value: 35, color: '#6366F1' }, { name: 'Review', value: 25, color: '#3B82F6' },
  { name: 'Test', value: 20, color: '#10B981' }, { name: 'CI/CD', value: 15, color: '#F59E0B' }, { name: 'Other', value: 5, color: '#475569' },
];

const kpis = [
  { label: 'Tokens IA ce mois', value: '4,520', sub: '90% du quota', icon: Zap, color: 'text-primary' },
  { label: 'Projets actifs', value: '8', sub: '+2 ce mois', icon: FolderKanban, color: 'text-info' },
  { label: 'Agents lancés', value: '42', sub: 'ce mois', icon: Bot, color: 'text-secondary' },
  { label: 'Temps moyen sandbox', value: '1m 42s', sub: '-12% vs dernier mois', icon: TrendingUp, color: 'text-success' },
];

export default function AnalyticsPage() {
  return (
    <AppLayout>
      <div className="p-8 max-w-6xl mx-auto animate-fade-in">
        <h1 className="text-2xl font-display font-bold text-foreground mb-6">Analytics</h1>
        <div className="grid grid-cols-4 gap-4 mb-8">
          {kpis.map(k => (
            <div key={k.label} className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2"><k.icon className={`w-4 h-4 ${k.color}`} /><span className="text-xs text-muted-foreground">{k.label}</span></div>
              <div className="text-2xl font-display font-bold text-foreground">{k.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{k.sub}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="glass rounded-xl p-5">
            <h3 className="font-display font-semibold text-foreground text-sm mb-4">Projets créés par mois</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthly}><CartesianGrid strokeDasharray="3 3" stroke="hsl(215 25% 17%)" /><XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 10 }} /><YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} /><Tooltip /><Bar dataKey="projects" fill="#6366F1" radius={[4,4,0,0]} /></BarChart>
            </ResponsiveContainer>
          </div>
          <div className="glass rounded-xl p-5">
            <h3 className="font-display font-semibold text-foreground text-sm mb-4">Tokens par jour</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={daily}><CartesianGrid strokeDasharray="3 3" stroke="hsl(215 25% 17%)" /><XAxis dataKey="day" tick={{ fill: '#94A3B8', fontSize: 10 }} /><YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} /><Tooltip /><Line type="monotone" dataKey="tokens" stroke="#8B5CF6" strokeWidth={2} dot={false} /></LineChart>
            </ResponsiveContainer>
          </div>
          <div className="glass rounded-xl p-5">
            <h3 className="font-display font-semibold text-foreground text-sm mb-4">Utilisation par agent</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart><Pie data={agents} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {agents.map(a => <Cell key={a.name} fill={a.color} />)}
              </Pie><Tooltip /></PieChart>
            </ResponsiveContainer>
          </div>
          <div className="glass rounded-xl p-5">
            <h3 className="font-display font-semibold text-foreground text-sm mb-4">Exécutions sandbox</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={daily}><CartesianGrid strokeDasharray="3 3" stroke="hsl(215 25% 17%)" /><XAxis dataKey="day" tick={{ fill: '#94A3B8', fontSize: 10 }} /><YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} /><Tooltip /><Area type="monotone" dataKey="tokens" stroke="#10B981" fill="#10B981" fillOpacity={0.1} /></AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
