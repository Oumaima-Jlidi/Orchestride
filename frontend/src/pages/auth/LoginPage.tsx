import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/components/orchestride/AuthLayout';
import { useAuthStore } from '@/stores/authStore';
import { Github, Mail, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const { login, loginOAuth, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
    navigate('/dashboard');
  };

  return (
    <AuthLayout title="Connexion" subtitle="Accédez à votre workspace ORCHESTRIDE">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="vous@email.com"
            className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Mot de passe</label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors pr-10"
              required
            />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
            <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="rounded border-border" />
            Se souvenir de moi
          </label>
          <Link to="/auth/forgot-password" className="text-sm text-primary hover:text-primary/80 transition-colors">Mot de passe oublié ?</Link>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-50 transition-all"
        >
          {isLoading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
          <div className="relative flex justify-center"><span className="bg-card px-3 text-xs text-muted-foreground">ou continuer avec</span></div>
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
        Pas encore de compte ? <Link to="/auth/register" className="text-primary hover:text-primary/80 transition-colors font-medium">S'inscrire</Link>
      </p>
    </AuthLayout>
  );
}
