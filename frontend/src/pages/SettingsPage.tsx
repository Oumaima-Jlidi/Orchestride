import { useState } from 'react';
import { AppLayout } from '../components/orchestride/AppLayout';
import { useAuthStore } from '../stores/authStore';
import { User, Shield, Key, Code, Bell, Link2, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';

const settingsTabs = [
  { id: 'profile', label: 'Profil', icon: User },
  { id: 'security', label: 'Sécurité', icon: Shield },
  { id: 'api', label: 'Clés API', icon: Key },
  { id: 'editor', label: 'Éditeur', icon: Code },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'linked', label: 'Comptes liés', icon: Link2 },
  { id: 'danger', label: 'Danger', icon: AlertTriangle },
];

export default function SettingsPage() {
  const [tab, setTab] = useState('profile');
  const { user } = useAuthStore();

  return (
    <AppLayout>
      <div className="p-8 max-w-4xl mx-auto animate-fade-in">
        <h1 className="text-2xl font-display font-bold text-foreground mb-6">Paramètres</h1>
        <div className="flex gap-6">
          <nav className="w-48 space-y-1 shrink-0">
            {settingsTabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} className={cn(
                'w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-left',
                tab === t.id ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:bg-accent'
              )}>
                <t.icon className="w-4 h-4" />{t.label}
              </button>
            ))}
          </nav>

          <div className="flex-1 glass rounded-xl p-6">
            {tab === 'profile' && (
              <div className="space-y-4">
                <h2 className="font-display font-semibold text-foreground mb-4">Profil</h2>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary text-2xl font-bold">{user?.name?.charAt(0)}</div>
                  <button className="text-sm text-primary hover:text-primary/80">Changer l'avatar</button>
                </div>
                {[{ label: 'Nom complet', value: user?.name }, { label: 'Email', value: user?.email }, { label: 'Bio', value: '' }].map(f => (
                  <div key={f.label}>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">{f.label}</label>
                    <input defaultValue={f.value} className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm focus:outline-none focus:border-primary" />
                  </div>
                ))}
                <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90">Sauvegarder</button>
              </div>
            )}
            {tab === 'security' && (
              <div className="space-y-6">
                <h2 className="font-display font-semibold text-foreground mb-4">Sécurité</h2>
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-foreground">Changer le mot de passe</h3>
                  {['Mot de passe actuel', 'Nouveau mot de passe', 'Confirmer'].map(l => (
                    <div key={l}><label className="text-xs text-muted-foreground mb-1 block">{l}</label><input type="password" className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-foreground text-sm focus:outline-none focus:border-primary" /></div>
                  ))}
                  <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">Mettre à jour</button>
                </div>
                <div className="border-t border-border pt-6">
                  <h3 className="text-sm font-medium text-foreground mb-2">Authentification 2FA</h3>
                  <p className="text-xs text-muted-foreground mb-3">Protégez votre compte avec un code TOTP</p>
                  <button className="px-4 py-2 rounded-lg border border-border text-foreground text-sm hover:bg-accent">Activer 2FA</button>
                </div>
              </div>
            )}
            {tab === 'api' && (
              <div>
                <h2 className="font-display font-semibold text-foreground mb-4">Clés API</h2>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <div><div className="text-sm text-foreground">Production Key</div><div className="text-xs text-muted-foreground font-mono">sk-...x4f2</div></div>
                    <button className="text-xs text-destructive hover:text-destructive/80">Supprimer</button>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">+ Créer une clé</button>
              </div>
            )}
            {tab === 'editor' && (
              <div className="space-y-4">
                <h2 className="font-display font-semibold text-foreground mb-4">Préférences éditeur</h2>
                {[{ label: 'Taille de police', type: 'range' }, { label: 'Tab size', type: 'select' }].map(p => (
                  <div key={p.label} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{p.label}</span>
                    {p.type === 'range' ? <input type="range" min={12} max={20} defaultValue={14} className="w-32" /> : <select className="bg-muted border border-border rounded px-2 py-1 text-sm text-foreground"><option>2</option><option>4</option></select>}
                  </div>
                ))}
                {['Word wrap', 'Minimap', 'Auto-format à la sauvegarde'].map(l => (
                  <div key={l} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{l}</span>
                    <div className="w-10 h-5 rounded-full bg-primary relative cursor-pointer"><div className="w-4 h-4 rounded-full bg-foreground absolute top-0.5 right-0.5" /></div>
                  </div>
                ))}
              </div>
            )}
            {tab === 'danger' && (
              <div className="space-y-6">
                <h2 className="font-display font-semibold text-destructive mb-4">Zone dangereuse</h2>
                <div className="p-4 rounded-lg border border-destructive/30 bg-destructive/5">
                  <h3 className="text-sm font-medium text-foreground mb-1">Supprimer mon compte</h3>
                  <p className="text-xs text-muted-foreground mb-3">Cette action est irréversible. Toutes vos données seront supprimées.</p>
                  <button className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground text-sm font-medium hover:bg-destructive/90">Supprimer mon compte</button>
                </div>
              </div>
            )}
            {!['profile', 'security', 'api', 'editor', 'danger'].includes(tab) && (
              <div className="text-center py-12 text-muted-foreground text-sm">Section {tab} — Configuration disponible</div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
