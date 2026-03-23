import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/components/orchestride/AuthLayout';
import { useAuthStore } from '@/stores/authStore';
import { Github, Mail } from 'lucide-react';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [cgu, setCgu] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { login, loginOAuth, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) return;
    await login(email, password);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <AuthLayout title="Vérifiez votre email" subtitle="Un lien de confirmation a été envoyé">
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-success" />
          </div>
          <p className="text-muted-foreground text-sm">Consultez votre boîte mail pour activer votre compte.</p>
          <Link to="/auth/login" className="mt-4 inline-block text-primary text-sm font-medium hover:text-primary/80">
            Retour à la connexion
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Créer un compte" subtitle="Rejoignez ORCHESTRIDE gratuitement">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Nom complet</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Votre nom" className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" required />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="vous@email.com" className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" required />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Mot de passe</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" required />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Confirmer le mot de passe</label>
          <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="••••••••" className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" required />
        </div>
        <label className="flex items-start gap-2 text-sm text-muted-foreground cursor-pointer">
          <input type="checkbox" checked={cgu} onChange={e => setCgu(e.target.checked)} className="rounded border-border mt-0.5" required />
          J'accepte les conditions générales d'utilisation
        </label>
        <button type="submit" disabled={isLoading || !cgu} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-50 transition-all">
          {isLoading ? 'Création...' : 'Créer mon compte'}
        </button>
      </form>
      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
          <div className="relative flex justify-center"><span className="bg-card px-3 text-xs text-muted-foreground">ou</span></div>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <button onClick={() => { loginOAuth('github'); navigate('/dashboard'); }} className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border text-foreground text-sm hover:bg-accent transition-colors">
            <Github className="w-4 h-4" /> GitHub
          </button>
          <button onClick={() => { loginOAuth('google'); navigate('/dashboard'); }} className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border text-foreground text-sm hover:bg-accent transition-colors">
            <Mail className="w-4 h-4" /> Google
          </button>
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Déjà un compte ? <Link to="/auth/login" className="text-primary font-medium">Se connecter</Link>
      </p>
    </AuthLayout>
  );
}
