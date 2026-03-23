import { useState, lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useEditorStore } from '../stores/editorStore';
import { FileTree } from '../components/orchestride/FileTree';
import { ChatPanel } from '../components/orchestride/ChatPanel';
import { TerminalPanel } from '../components/orchestride/TerminalPanel';
import { AgentsPanel } from '../components/orchestride/AgentsPanel';
import { AgentStatusBadge } from '../components/orchestride/AgentStatusBadge';
import { FileIcon } from '../components/orchestride/FileIcon';
import {
  Crown, Play, GitBranch, Rocket, Settings, Bell, ChevronDown,
  X, Terminal, FileText, AlertTriangle, Bot, Plus, Upload, Search, FilePlus, FolderPlus
} from 'lucide-react';
import { cn } from '../lib/utils';

const MonacoEditor = lazy(() => import('@monaco-editor/react').then(m => ({ default: m.default })));

const tabs = [
  { id: 'terminal', label: 'Terminal', icon: Terminal },
  { id: 'logs', label: 'Logs', icon: FileText },
  { id: 'agents', label: 'Agents', icon: Bot },
  { id: 'problems', label: 'Problèmes', icon: AlertTriangle },
];

const mockLogs = [
  { level: 'INFO', time: '14:32:01', msg: 'Server started on port 3000' },
  { level: 'INFO', time: '14:32:05', msg: 'Database connected' },
  { level: 'WARN', time: '14:32:12', msg: 'Deprecated API usage detected' },
  { level: 'ERROR', time: '14:33:01', msg: 'TypeError: Cannot read property "map" of undefined at src/app/page.tsx:15' },
  { level: 'DEBUG', time: '14:33:05', msg: 'Cache invalidated for /api/projects' },
  { level: 'INFO', time: '14:33:15', msg: 'Request GET /api/users 200 45ms' },
];

const mockProblems = [
  { file: 'src/components/Navbar.tsx', line: 12, severity: 'error', msg: "Cannot find module 'next/link'" },
  { file: 'src/app/page.tsx', line: 8, severity: 'warning', msg: "'Features' is defined but never used" },
];

export default function IDEPage() {
  const { id } = useParams();
  const { activeFile, fileContent, openFiles, cursorPosition, fileTree, openFile, closeFile, updateContent, setCursorPosition } = useEditorStore();
  const [bottomTab, setBottomTab] = useState('terminal');
  const [bottomHeight, setBottomHeight] = useState(250);
  const [sidebarSearch, setSidebarSearch] = useState('');

  const getLanguage = (path: string | null) => {
    if (!path) return 'typescript';
    const ext = path.split('.').pop();
    const map: Record<string, string> = { tsx: 'typescript', ts: 'typescript', jsx: 'javascript', js: 'javascript', py: 'python', json: 'json', css: 'css', md: 'markdown' };
    return map[ext || ''] || 'plaintext';
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top navbar */}
      <div className="h-12 border-b border-border bg-sidebar flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <Crown className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-sm text-foreground">ORCHESTRIDE</span>
          </Link>
          <span className="text-muted-foreground text-xs">/</span>
          <span className="text-sm text-foreground font-medium">StartupForge Platform</span>
          {activeFile && (
            <>
              <span className="text-muted-foreground text-xs">/</span>
              <span className="text-xs text-muted-foreground font-mono">{activeFile}</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-md bg-success/10 text-success text-xs font-medium hover:bg-success/20 transition-colors inline-flex items-center gap-1.5">
            <Play className="w-3 h-3" /> Run
          </button>
          <button className="p-1.5 rounded-md hover:bg-accent text-muted-foreground transition-colors"><GitBranch className="w-4 h-4" /></button>
          <button className="p-1.5 rounded-md hover:bg-accent text-muted-foreground transition-colors"><Rocket className="w-4 h-4" /></button>
          <div className="flex items-center gap-1 ml-2">
            <AgentStatusBadge status="RUNNING" />
          </div>
          <button className="p-1.5 rounded-md hover:bg-accent text-muted-foreground transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-destructive" />
          </button>
          <Link to="/dashboard/settings" className="p-1.5 rounded-md hover:bg-accent text-muted-foreground transition-colors"><Settings className="w-4 h-4" /></Link>
          <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold ml-1">A</div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex min-h-0">
        {/* File sidebar */}
        <div className="w-[250px] border-r border-border bg-sidebar flex flex-col shrink-0">
          <div className="p-2 border-b border-border flex items-center gap-1">
            <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Nouveau fichier"><FilePlus className="w-3.5 h-3.5" /></button>
            <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Nouveau dossier"><FolderPlus className="w-3.5 h-3.5" /></button>
            <button className="p-1.5 rounded hover:bg-accent text-muted-foreground transition-colors" title="Upload"><Upload className="w-3.5 h-3.5" /></button>
            <div className="flex-1" />
          </div>
          <div className="p-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
              <input
                type="text"
                value={sidebarSearch}
                onChange={e => setSidebarSearch(e.target.value)}
                placeholder="Rechercher..."
                className="w-full pl-7 pr-2 py-1 rounded bg-muted border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <FileTree nodes={fileTree} activeFile={activeFile} onFileSelect={openFile} />
          </div>
        </div>

        {/* Center + Right */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Editor area + Chat */}
          <div className="flex-1 flex min-h-0">
            {/* Editor */}
            <div className="flex-1 flex flex-col min-w-0">
              {/* Tabs */}
              <div className="h-9 border-b border-border bg-sidebar flex items-center overflow-x-auto">
                {openFiles.map(f => (
                  <div
                    key={f}
                    className={cn(
                      'flex items-center gap-2 px-3 h-full border-r border-border text-xs cursor-pointer shrink-0 transition-colors',
                      activeFile === f ? 'bg-background text-foreground' : 'text-muted-foreground hover:text-foreground'
                    )}
                    onClick={() => openFile(f)}
                  >
                    <FileIcon name={f.split('/').pop() || ''} />
                    <span className="font-mono">{f.split('/').pop()}</span>
                    <button onClick={e => { e.stopPropagation(); closeFile(f); }} className="ml-1 hover:text-destructive"><X className="w-3 h-3" /></button>
                  </div>
                ))}
              </div>

              {/* Monaco */}
              <div className="flex-1 min-h-0">
                <Suspense fallback={<div className="flex items-center justify-center h-full text-muted-foreground text-sm">Chargement de l'éditeur...</div>}>
                  <MonacoEditor
                    height="100%"
                    language={getLanguage(activeFile)}
                    value={fileContent}
                    theme="vs-dark"
                    onChange={val => updateContent(val || '')}
                    onMount={(editor) => {
                      editor.onDidChangeCursorPosition(e => {
                        setCursorPosition(e.position.lineNumber, e.position.column);
                      });
                    }}
                    options={{
                      fontSize: 14,
                      fontFamily: "'JetBrains Mono', monospace",
                      minimap: { enabled: true },
                      wordWrap: 'on',
                      padding: { top: 12 },
                      smoothScrolling: true,
                      cursorBlinking: 'smooth',
                      renderWhitespace: 'selection',
                    }}
                  />
                </Suspense>
              </div>

              {/* Status bar */}
              <div className="h-6 border-t border-border bg-sidebar flex items-center px-3 gap-6 text-[10px] text-muted-foreground font-mono shrink-0">
                <span>Ln {cursorPosition.line}, Col {cursorPosition.col}</span>
                <span>{getLanguage(activeFile).toUpperCase()}</span>
                <span>UTF-8</span>
                <span>Spaces: 2</span>
              </div>
            </div>

            {/* Chat Panel */}
            <div className="w-[380px] shrink-0">
              <ChatPanel />
            </div>
          </div>

          {/* Bottom panel */}
          <div className="border-t border-border bg-sidebar shrink-0" style={{ height: bottomHeight }}>
            <div className="h-8 border-b border-border flex items-center px-2 gap-1">
              {tabs.map(t => (
                <button
                  key={t.id}
                  onClick={() => setBottomTab(t.id)}
                  className={cn(
                    'flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-colors',
                    bottomTab === t.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <t.icon className="w-3 h-3" />
                  {t.label}
                  {t.id === 'problems' && mockProblems.length > 0 && (
                    <span className="w-4 h-4 rounded-full bg-destructive/20 text-destructive text-[10px] flex items-center justify-center">{mockProblems.length}</span>
                  )}
                </button>
              ))}
            </div>
            <div className="h-[calc(100%-2rem)] overflow-auto">
              {bottomTab === 'terminal' && <TerminalPanel />}
              {bottomTab === 'logs' && (
                <div className="p-3 space-y-1 font-mono text-xs">
                  {mockLogs.map((log, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-muted-foreground w-16 shrink-0">{log.time}</span>
                      <span className={cn('w-12 shrink-0 font-semibold',
                        log.level === 'ERROR' ? 'text-destructive' : log.level === 'WARN' ? 'text-warning' : log.level === 'DEBUG' ? 'text-muted-foreground' : 'text-foreground'
                      )}>{log.level}</span>
                      <span className="text-foreground">{log.msg}</span>
                    </div>
                  ))}
                </div>
              )}
              {bottomTab === 'agents' && <AgentsPanel />}
              {bottomTab === 'problems' && (
                <div className="p-3 space-y-2">
                  {mockProblems.map((p, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs">
                      <AlertTriangle className={cn('w-3.5 h-3.5', p.severity === 'error' ? 'text-destructive' : 'text-warning')} />
                      <span className="font-mono text-primary cursor-pointer hover:underline">{p.file}:{p.line}</span>
                      <span className="text-foreground">{p.msg}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
