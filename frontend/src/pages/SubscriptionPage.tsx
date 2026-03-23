import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PLANS } from '@/data/mock';
import { useAuthStore } from '@/stores/authStore';
import { AppLayout } from '@/components/orchestride/AppLayout';
import { Check, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SubscriptionPage() {
  const [annual, setAnnual] = useState(false);
  const { user } = useAuthStore();

  return (
    <AppLayout>
      <div className="p-8 max-w-5xl mx-auto animate-fade-in">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">Choisissez votre plan</h1>
          <p className="text-muted-foreground">Sélectionnez le plan qui correspond à vos besoins</p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className={cn('text-sm', !annual ? 'text-foreground font-medium' : 'text-muted-foreground')}>Mensuel</span>
            <button onClick={() => setAnnual(!annual)} className={cn('w-12 h-6 rounded-full transition-colors relative', annual ? 'bg-primary' : 'bg-muted')}>
              <div className={cn('w-5 h-5 rounded-full bg-foreground absolute top-0.5 transition-transform', annual ? 'translate-x-6' : 'translate-x-0.5')} />
            </button>
            <span className={cn('text-sm', annual ? 'text-foreground font-medium' : 'text-muted-foreground')}>Annuel</span>
            {annual && <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded-full font-mono">-20%</span>}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map(plan => {
            const isCurrent = user?.plan === plan.name;
            const price = annual && plan.price !== 'Sur mesure' && plan.price !== '0€'
              ? `${Math.round(parseInt(plan.price) * 0.8)}€`
              : plan.price;

            return (
              <div key={plan.name} className={cn('glass rounded-xl p-6 relative', plan.popular && 'border-primary glow-primary')}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Populaire
                  </div>
                )}
                <h3 className="font-display font-bold text-foreground text-lg">{plan.name}</h3>
                <div className="mt-2 mb-6">
                  <span className="text-3xl font-display font-bold text-foreground">{price}</span>
                  <span className="text-muted-foreground text-sm">{annual ? '/an' : plan.period}</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map(f => (
                    <li key={f.label} className="flex items-center gap-2 text-sm">
                      <Check className={cn('w-4 h-4', f.included ? 'text-success' : 'text-muted')} />
                      <span className={f.included ? 'text-foreground' : 'text-muted-foreground line-through'}>{f.label}</span>
                    </li>
                  ))}
                </ul>
                <button className={cn(
                  'w-full py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isCurrent ? 'border border-border text-muted-foreground cursor-default' : plan.popular ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border border-border text-foreground hover:bg-accent'
                )} disabled={isCurrent}>
                  {isCurrent ? 'Plan actuel' : plan.name === 'ENTERPRISE' ? 'Nous contacter' : 'Choisir ce plan'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
