import { useState, useRef, useEffect } from 'react';
import { useChatStore } from '@/stores/chatStore';
import { Send, Paperclip, Trash2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TokenCounter } from './TokenCounter';

const SUGGESTIONS = [
  { emoji: '📁', label: 'Générer structure' },
  { emoji: '🔍', label: 'Review code' },
  { emoji: '🧪', label: 'Écrire tests' },
  { emoji: '🔧', label: 'Corriger erreur' },
  { emoji: '📚', label: 'Expliquer ce code' },
];

export function ChatPanel() {
  const { messages, isLoading, selectedModel, tokenUsage, sendMessage, clearHistory, changeModel } = useChatStore();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    sendMessage(input.trim());
    setInput('');
  };

  return (
    <div className="flex flex-col h-full border-l border-border bg-sidebar">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="font-display font-semibold text-sm text-foreground">Chat IA</span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={selectedModel}
            onChange={e => changeModel(e.target.value)}
            className="text-xs bg-muted border border-border rounded px-2 py-1 text-foreground"
          >
            <option>Claude Sonnet</option>
            <option>Claude Opus</option>
            <option>GPT-4o</option>
          </select>
          <button onClick={clearHistory} className="text-muted-foreground hover:text-destructive transition-colors" title="Effacer l'historique">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
            <div className={cn(
              'max-w-[85%] rounded-xl px-4 py-2.5 text-sm',
              msg.role === 'user'
                ? 'bg-primary text-primary-foreground rounded-br-sm'
                : 'bg-card text-card-foreground rounded-bl-sm border border-border'
            )}>
              {msg.role === 'assistant' ? (
                <div className="prose prose-invert prose-sm max-w-none">
                  {msg.content.split('```').map((part, i) => {
                    if (i % 2 === 1) {
                      const [lang, ...code] = part.split('\n');
                      return (
                        <pre key={i} className="bg-background rounded-lg p-3 my-2 overflow-x-auto border border-border">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-mono text-muted-foreground uppercase">{lang}</span>
                            <button className="text-[10px] text-primary hover:text-primary/80 font-mono">Copier</button>
                          </div>
                          <code className="text-xs font-mono text-foreground">{code.join('\n')}</code>
                        </pre>
                      );
                    }
                    return <span key={i} className="whitespace-pre-wrap">{part}</span>;
                  })}
                  {msg.tokens && (
                    <div className="mt-2 text-[10px] text-muted-foreground font-mono">{msg.tokens} tokens</div>
                  )}
                </div>
              ) : (
                <span className="whitespace-pre-wrap">{msg.content}</span>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-card border border-border rounded-xl px-4 py-3 rounded-bl-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      <div className="px-4 py-2 flex gap-2 flex-wrap">
        {SUGGESTIONS.map(s => (
          <button
            key={s.label}
            onClick={() => sendMessage(s.label)}
            className="text-[11px] px-2.5 py-1 rounded-full border border-border bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            {s.emoji} {s.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-border">
        <div className="flex items-end gap-2">
          <button className="text-muted-foreground hover:text-foreground p-1.5 transition-colors">
            <Paperclip className="w-4 h-4" />
          </button>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && e.ctrlKey) { e.preventDefault(); handleSend(); } }}
            placeholder="Tapez votre message... (Ctrl+Enter)"
            rows={2}
            className="flex-1 resize-none bg-muted border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
          <button onClick={handleSend} disabled={!input.trim() || isLoading} className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-all">
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-2">
          <TokenCounter used={tokenUsage.used} limit={tokenUsage.limit} />
        </div>
      </div>
    </div>
  );
}
