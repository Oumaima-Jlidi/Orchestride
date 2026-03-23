import { Link, useLocation } from 'react-router-dom';
import { Crown, Users, CreditCard, BarChart3, Database, FileText, Shield, Settings, LayoutDashboard } from 'lucide-react';
import { MOCK_USERS } from '../data/mock';
import { PlanBadge } from '../components/orchestride/PlanBadge';
import { BarChart, Bar,  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';
import {  type ReactNode } from 'react';

const adminNav = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
  { label: 'Utilisateurs', icon: Users, path: '/admin/users' },
  { label: 'Plans', icon: CreditCard, path: '/admin/plans' },
  { label: 'Analytics', icon: BarChart3, path: '/admin/analytics' },
  { label: 'RAG', icon: Database, path: '/admin/rag' },
  { label: 'Logs', icon: FileText, path: '/admin/logs' },
  { label: 'Audit', icon: Shield, path: '/admin/audit' },
  { label: 'Paramètres', icon: Settings, path: '/admin/settings' },
];

function AdminLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  return (
    <div className="flex h-screen bg-background">
      <aside className="w-56 border-r border-border bg-sidebar flex flex-col">
        <div className="p-4 border-b border-border">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center"><Crown className="w-3.5 h-3.5 text-primary-foreground" /></div>
            <span className="font-display font-bold text-sm text-foreground">ORCHESTRIDE</span>
          </Link>
          <div className="mt-2"><span className="text-[10px] uppercase tracking-wider font-mono bg-warning/20 text-warning px-2 py-0.5 rounded">Super Admin</span></div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {adminNav.map(item => (
            <Link key={item.path} to={item.path} className={cn('flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors', location.pathname === item.path ? 'bg-primary/10 text-primary font-medium' : 'text-sidebar-foreground hover:bg-sidebar-accent')}>
              <item.icon className="w-4 h-4" />{item.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <Link to="/dashboard" className="text-xs text-muted-foreground hover:text-foreground">← Retour au dashboard</Link>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}

const revenueData = Array.from({ length: 12 }, (_, i) => ({ month: ['J','F','M','A','M','J','J','A','S','O','N','D'][i], free: Math.floor(Math.random()*20)+10, pro: Math.floor(Math.random()*40)+20, enterprise: Math.floor(Math.random()*15)+5 }));
const planDist = [{ name: 'FREE', value: 120, color: '#475569' }, { name: 'PRO', value: 85, color: '#6366F1' }, { name: 'ENTERPRISE', value: 12, color: '#F59E0B' }];

export function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="p-8 max-w-6xl mx-auto animate-fade-in">
        <h1 className="text-2xl font-display font-bold text-foreground mb-6">Admin Dashboard</h1>
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[{ l: 'Total utilisateurs', v: '217' }, { l: 'Actifs 30j', v: '184' }, { l: 'Nouveaux ce mois', v: '23' }, { l: 'Taux churn', v: '2.1%' }].map(k => (
            <div key={k.l} className="glass rounded-xl p-4">
              <div className="text-xs text-muted-foreground">{k.l}</div>
              <div className="text-2xl font-display font-bold text-foreground mt-1">{k.v}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="glass rounded-xl p-5">
            <h3 className="font-display font-semibold text-sm text-foreground mb-4">Revenus par plan</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={revenueData}><CartesianGrid strokeDasharray="3 3" stroke="hsl(215 25% 17%)" /><XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 10 }} /><YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} /><Tooltip /><Bar dataKey="pro" fill="#6366F1" stackId="a" /><Bar dataKey="enterprise" fill="#F59E0B" stackId="a" /></BarChart>
            </ResponsiveContainer>
          </div>
          <div className="glass rounded-xl p-5">
            <h3 className="font-display font-semibold text-sm text-foreground mb-4">Répartition par plan</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart><Pie data={planDist} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) =>
  `${name} ${(percent! * 100).toFixed(0)}%`
}>
                {planDist.map(p => <Cell key={p.name} fill={p.color} />)}
              </Pie><Tooltip /></PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminUsersPage() {
  return (
    <AdminLayout>
      <div className="p-8 max-w-6xl mx-auto animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-display font-bold text-foreground">Utilisateurs</h1>
          <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">+ Inviter</button>
        </div>
        <div className="glass rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="text-muted-foreground text-xs border-b border-border">
              <th className="text-left p-3">Nom</th><th className="text-left p-3">Email</th><th className="text-left p-3">Rôle</th><th className="text-left p-3">Plan</th><th className="text-left p-3">Statut</th><th className="text-left p-3">Inscrit le</th>
            </tr></thead>
            <tbody>
              {MOCK_USERS.map(u => (
                <tr key={u.id} className="border-b border-border last:border-0 hover:bg-accent/30">
                  <td className="p-3 flex items-center gap-2"><div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">{u.name.charAt(0)}</div><span className="text-foreground">{u.name}</span></td>
                  <td className="p-3 text-muted-foreground">{u.email}</td>
                  <td className="p-3"><span className="text-xs font-mono text-secondary">{u.role}</span></td>
                  <td className="p-3"><PlanBadge plan={u.plan} /></td>
                  <td className="p-3"><span className={cn('text-xs px-2 py-0.5 rounded', u.status === 'active' ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive')}>{u.status}</span></td>
                  <td className="p-3 text-muted-foreground">{u.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminLogsPage() {
  const logs = [
    { time: '14:33:05', level: 'INFO', agent: 'Generator', action: 'code_generated', user: 'Alice', ip: '192.168.1.1', detail: 'Generated 3 components' },
    { time: '14:32:12', level: 'WARN', agent: 'System', action: 'quota_warning', user: 'Bob', ip: '10.0.0.5', detail: 'Quota at 85%' },
    { time: '14:31:01', level: 'ERROR', agent: 'Test Suite', action: 'test_failed', user: 'Charlie', ip: '172.16.0.3', detail: 'TypeError in page.tsx:15' },
    { time: '14:30:00', level: 'AUDIT', agent: 'Auth', action: 'login', user: 'Alice', ip: '192.168.1.1', detail: 'Login successful' },
    { time: '14:29:30', level: 'DEBUG', agent: 'CI/CD', action: 'build_start', user: 'System', ip: '-', detail: 'Build started for project p1' },
  ];
  const levelColor: Record<string, string> = { INFO: 'text-foreground', WARN: 'text-warning', ERROR: 'text-destructive', AUDIT: 'text-secondary', DEBUG: 'text-muted-foreground' };

  return (
    <AdminLayout>
      <div className="p-8 max-w-6xl mx-auto animate-fade-in">
        <h1 className="text-2xl font-display font-bold text-foreground mb-6">Logs & Audit</h1>
        <div className="glass rounded-xl overflow-hidden">
          <table className="w-full text-xs font-mono">
            <thead><tr className="text-muted-foreground border-b border-border">
              <th className="text-left p-3">Time</th><th className="text-left p-3">Level</th><th className="text-left p-3">Agent</th><th className="text-left p-3">Action</th><th className="text-left p-3">User</th><th className="text-left p-3">Detail</th>
            </tr></thead>
            <tbody>
              {logs.map((l, i) => (
                <tr key={i} className="border-b border-border last:border-0 hover:bg-accent/30">
                  <td className="p-3 text-muted-foreground">{l.time}</td>
                  <td className={cn('p-3 font-semibold', levelColor[l.level])}>{l.level}</td>
                  <td className="p-3 text-foreground">{l.agent}</td>
                  <td className="p-3 text-muted-foreground">{l.action}</td>
                  <td className="p-3 text-foreground">{l.user}</td>
                  <td className="p-3 text-muted-foreground">{l.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminRAGPage() {
  const sources = [
    { name: '100 Exercices Bootcamp', type: 'PDF', chunks: 2847, status: '✓' },
    { name: 'Business Plan StartupForge', type: 'PDF', chunks: 523, status: '✓' },
    { name: 'Cahier des Charges ORCHESTRIDE', type: 'PDF', chunks: 412, status: '✓' },
    { name: 'Patterns Claudable', type: 'MD', chunks: 189, status: '✓' },
    { name: 'Datasets StartupForge', type: 'JSON', chunks: 67, status: '✓' },
  ];

  return (
    <AdminLayout>
      <div className="p-8 max-w-5xl mx-auto animate-fade-in">
        <h1 className="text-2xl font-display font-bold text-foreground mb-6">Base de connaissances RAG</h1>
        <div className="glass rounded-xl p-6 mb-6">
          <h2 className="font-display font-semibold text-foreground mb-4">Sources indexées</h2>
          <div className="space-y-3">
            {sources.map(s => (
              <div key={s.name} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono bg-primary/10 text-primary px-2 py-0.5 rounded">{s.type}</span>
                  <span className="text-sm text-foreground">{s.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-muted-foreground font-mono">{s.chunks} chunks</span>
                  <span className="text-success text-xs">{s.status} indexé</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass rounded-xl p-6">
          <h2 className="font-display font-semibold text-foreground mb-4">Upload nouvelle source</h2>
          <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/30 transition-colors cursor-pointer">
            <Database className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">Glissez-déposez vos fichiers ici (PDF, MD, TXT, JSON)</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
