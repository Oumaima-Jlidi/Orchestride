import { useState, useRef } from 'react';

const COMMANDS: Record<string, string> = {
  'npm install': '⏳ Installing dependencies...\n\nadded 847 packages in 12s\n\n✅ Done!',
  'npm run dev': '▶ next dev\n   - Local:        http://localhost:3000\n   - Network:      http://192.168.1.42:3000\n\n ✓ Ready in 2.3s',
  'npm test': 'PASS  src/__tests__/Button.test.tsx\n  ✓ renders correctly (12ms)\n  ✓ handles click events (8ms)\n\nPASS  src/__tests__/utils.test.ts\n  ✓ cn merges classes (2ms)\n\nTest Suites: 2 passed, 2 total\nTests:       3 passed, 3 total\nTime:        1.432s',
  'ls -la': 'total 48\ndrwxr-xr-x  8 root root  4096 Mar 22 14:30 .\ndrwxr-xr-x  3 root root  4096 Mar 22 14:30 ..\n-rw-r--r--  1 root root   285 Mar 22 14:30 .env.example\ndrwxr-xr-x  5 root root  4096 Mar 22 14:30 src\ndrwxr-xr-x  2 root root  4096 Mar 22 14:30 public\n-rw-r--r--  1 root root   523 Mar 22 14:30 package.json\n-rw-r--r--  1 root root   412 Mar 22 14:30 tsconfig.json\n-rw-r--r--  1 root root   189 Mar 22 14:30 tailwind.config.js\n-rw-r--r--  1 root root   312 Mar 22 14:30 README.md',
  'node index.js': 'Hello from StartupForge! 🚀\nServer running on port 3000',
  'help': 'Available commands: npm install, npm run dev, npm test, ls -la, node index.js, clear, help',
};

export function TerminalPanel() {
  const [lines, setLines] = useState<{ type: 'prompt' | 'output'; text: string }[]>([
    { type: 'output', text: 'ORCHESTRIDE Sandbox Terminal v1.0\nType "help" for available commands.\n' },
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const output = COMMANDS[trimmed] || `bash: ${trimmed}: command not found`;
    setLines(prev => [...prev, { type: 'prompt', text: `(sandbox) root@orchestride:/workspace$ ${trimmed}` }, { type: 'output', text: output }]);
    setInput('');
  };

  return (
    <div className="h-full bg-background font-mono text-xs overflow-auto p-3" onClick={() => inputRef.current?.focus()}>
      {lines.map((line, i) => (
        <div key={i} className={line.type === 'prompt' ? 'text-success mt-2' : 'text-foreground whitespace-pre-wrap'}>
          {line.text}
        </div>
      ))}
      <div className="flex items-center mt-2">
        <span className="text-success whitespace-nowrap">(sandbox) root@orchestride:/workspace$&nbsp;</span>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleCommand(input); }}
          className="flex-1 bg-transparent outline-none text-foreground caret-primary"
          autoFocus
        />
      </div>
      {/* Resource bar */}
      <div className="fixed bottom-0 right-0 left-60 h-6 bg-muted border-t border-border flex items-center px-4 gap-6 text-[10px] text-muted-foreground font-mono z-10">
        <span>CPU 12%</span>
        <span>RAM 128 / 512 MB</span>
        <span>Timeout: 4:32</span>
      </div>
    </div>
  );
}
