import { cn } from '@/lib/utils';

const extMap: Record<string, { color: string; label: string }> = {
  tsx: { color: 'text-cyan-400', label: 'TSX' },
  ts: { color: 'text-blue-400', label: 'TS' },
  jsx: { color: 'text-cyan-300', label: 'JSX' },
  js: { color: 'text-yellow-400', label: 'JS' },
  py: { color: 'text-yellow-300', label: 'PY' },
  json: { color: 'text-orange-400', label: 'JSON' },
  css: { color: 'text-pink-400', label: 'CSS' },
  md: { color: 'text-foreground', label: 'MD' },
  ico: { color: 'text-muted-foreground', label: 'ICO' },
};

export function FileIcon({ name, isFolder, className }: { name: string; isFolder?: boolean; className?: string }) {
  if (isFolder) {
    return <span className={cn('text-primary text-xs', className)}>📁</span>;
  }
  const ext = name.split('.').pop() || '';
  const config = extMap[ext] || { color: 'text-muted-foreground', label: '•' };
  return <span className={cn('text-xs font-mono', config.color, className)}>{config.label}</span>;
}
