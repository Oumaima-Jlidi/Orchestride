import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '@/components/orchestride/AuthLayout';
import { Check, Mail } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <AuthLayout title="Email envoyé" subtitle="Vérifiez votre boîte de réception">
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-success" />
          </div>
          <p className="text-muted-foreground text-sm">Si un compte existe avec cet email, vous recevrez un lien de réinitialisation.</p>
          <Link to="/auth/login" className="mt-4 inline-block text-primary text-sm font-medium">Retour à la connexion</Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Mot de passe oublié" subtitle="Entrez votre email pour réinitialiser">
      <form onSubmit={e => { e.preventDefault(); setSent(true); }} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="vous@email.com" className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary" required />
        </div>
        <button type="submit" className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all">
          Envoyer le lien
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        <Link to="/auth/login" className="text-primary font-medium">Retour à la connexion</Link>
      </p>
    </AuthLayout>
  );
}
