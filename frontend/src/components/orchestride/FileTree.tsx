import { useState } from 'react';
import type { FileNode } from '@/data/mock';
import { FileIcon } from './FileIcon';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileTreeProps {
  nodes: FileNode[];
  activeFile?: string | null;
  onFileSelect: (path: string) => void;
  depth?: number;
}

export function FileTree({ nodes, activeFile, onFileSelect, depth = 0 }: FileTreeProps) {
  return (
    <div>
      {nodes.map(node => (
        <FileTreeNode key={node.path} node={node} activeFile={activeFile} onFileSelect={onFileSelect} depth={depth} />
      ))}
    </div>
  );
}

function FileTreeNode({ node, activeFile, onFileSelect, depth }: { node: FileNode; activeFile?: string | null; onFileSelect: (path: string) => void; depth: number }) {
  const [expanded, setExpanded] = useState(depth < 2);
  const isActive = activeFile === node.path;

  if (node.type === 'folder') {
    return (
      <div>
        <button
          onClick={() => setExpanded(!expanded)}
          className={cn('w-full flex items-center gap-1 px-2 py-1 text-sm hover:bg-accent/50 rounded transition-colors text-foreground')}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
        >
          {expanded ? <ChevronDown className="w-3 h-3 text-muted-foreground" /> : <ChevronRight className="w-3 h-3 text-muted-foreground" />}
          <FileIcon name={node.name} isFolder />
          <span className="truncate">{node.name}</span>
        </button>
        {expanded && node.children && (
          <FileTree nodes={node.children} activeFile={activeFile} onFileSelect={onFileSelect} depth={depth + 1} />
        )}
      </div>
    );
  }

  return (
    <button
      onClick={() => onFileSelect(node.path)}
      className={cn(
        'w-full flex items-center gap-2 px-2 py-1 text-sm rounded transition-colors',
        isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
      )}
      style={{ paddingLeft: `${depth * 12 + 20}px` }}
    >
      <FileIcon name={node.name} />
      <span className="truncate">{node.name}</span>
    </button>
  );
}
