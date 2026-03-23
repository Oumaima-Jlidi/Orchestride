import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/orchestride/AuthLayout';

export default function TwoFactorPage() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => setTimer(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
    if (newCode.every(d => d !== '')) {
      setTimeout(() => navigate('/dashboard'), 500);
    }
  };

  return (
    <AuthLayout title="Vérification 2FA" subtitle="Entrez le code de votre application d'authentification">
      <div className="flex justify-center gap-3 mb-6">
        {code.map((digit, i) => (
          <input
            key={i}
            ref={el => { inputRefs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={e => handleChange(i, e.target.value)}
            className="w-12 h-14 text-center text-xl font-mono rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:border-primary transition-colors"
            autoFocus={i === 0}
          />
        ))}
      </div>
      <div className="text-center">
        <div className="text-sm text-muted-foreground mb-4">
          Code valide pendant <span className="font-mono text-foreground">{timer}s</span>
        </div>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          Utiliser un code de récupération
        </button>
      </div>
    </AuthLayout>
  );
}
