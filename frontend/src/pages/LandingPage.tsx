import { Link } from 'react-router-dom';
import { Crown, Zap, Shield, Bot, GitBranch, Terminal, ArrowRight, Check } from 'lucide-react';
import { PLANS } from '../data/mock';
import { motion } from 'framer-motion';

const features = [
  { icon: Bot, title: 'Agents IA Orchestrés', desc: '10 agents spécialisés pilotés par un President AI qui coordonne tout.' },
  { icon: Terminal, title: 'Sandbox Isolé', desc: 'Environnement d\'exécution sécurisé avec Docker, RAM et CPU dédiés.' },
  { icon: GitBranch, title: 'Workflows Automatisés', desc: 'Chaînez vos agents avec des déclencheurs intelligents type n8n.' },
  { icon: Shield, title: 'Security First', desc: 'Audit, permissions RBAC, et agent de sécurité intégré.' },
  { icon: Zap, title: 'RAG Intégré', desc: 'Base de connaissances vectorielle pour contextualiser vos agents.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Crown className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-foreground tracking-tight">ORCHESTRIDE</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/auth/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Connexion</Link>
          <Link to="/auth/register" className="text-sm px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">
            Commencer gratuitement
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="px-6 py-24 text-center max-w-4xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm mb-6">
          <Zap className="w-3.5 h-3.5" />
          IDE Agentique Orchestré par IA
        </div>
        <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground leading-tight mb-6">
          Codez plus vite avec des
          <span className="text-gradient"> agents IA orchestrés</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
          ORCHESTRIDE est un IDE web où 10 agents IA spécialisés collaborent pour générer, reviewer, tester
          et déployer votre code — le tout piloté par un President AI.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/auth/register" className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all glow-primary inline-flex items-center gap-2">
            Commencer gratuitement <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/dashboard" className="px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-accent transition-colors">
            Voir la démo
          </Link>
        </div>
      </motion.section>

      {/* Features */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-display font-bold text-center text-foreground mb-12">
          Tout ce dont vous avez besoin
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-6 hover:border-primary/30 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-3xl font-display font-bold text-center text-foreground mb-12">Tarifs</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map(plan => (
            <div key={plan.name} className={`glass rounded-xl p-6 relative ${plan.popular ? 'border-primary glow-primary' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                  Populaire
                </div>
              )}
              <h3 className="font-display font-bold text-foreground text-lg">{plan.name}</h3>
              <div className="mt-2 mb-6">
                <span className="text-3xl font-display font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground text-sm">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map(f => (
                  <li key={f.label} className="flex items-center gap-2 text-sm">
                    <Check className={`w-4 h-4 ${f.included ? 'text-success' : 'text-muted'}`} />
                    <span className={f.included ? 'text-foreground' : 'text-muted-foreground line-through'}>{f.label}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/auth/register"
                className={`block text-center py-2.5 rounded-lg text-sm font-medium transition-colors ${plan.popular ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border border-border text-foreground hover:bg-accent'}`}
              >
                {plan.name === 'ENTERPRISE' ? 'Nous contacter' : 'Choisir ce plan'}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
        <p>© 2026 ORCHESTRIDE. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
