export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'DEVELOPER' | 'VIEWER';
export type PlanType = 'FREE' | 'PRO' | 'ENTERPRISE';
export type AgentStatus = 'IDLE' | 'RUNNING' | 'DONE' | 'ERROR';
export type ProjectCategory = 'web-app' | 'api-backend' | 'agent-ia' | 'script-outil' | 'exercice-bootcamp' | 'sandbox-test';
export type TriggerType = 'MANUEL' | 'SAUVEGARDE' | 'COMMIT_GIT' | 'FIN_AGENT' | 'PLANIFIE';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  plan: PlanType;
  status: 'active' | 'blocked';
  createdAt: string;
  lastLogin: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  updatedAt: string;
  createdAt: string;
  favorite: boolean;
}

export interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  content?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  tokens?: number;
}

export interface AgentExecution {
  id: string;
  agent: string;
  icon: string;
  project: string;
  status: AgentStatus;
  duration: string;
  tokens: number;
  date: string;
  logs: string[];
}

export interface Notification {
  id: string;
  type: 'agent' | 'quota' | 'deploy' | 'error' | 'message' | 'workflow';
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Workflow {
  id: string;
  name: string;
  trigger: TriggerType;
  active: boolean;
  lastRun?: string;
  successRate: number;
}

export interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: 'paid' | 'pending';
}

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alice Martin', email: 'alice@orchestride.dev', role: 'SUPER_ADMIN', plan: 'ENTERPRISE', status: 'active', createdAt: '2024-01-15', lastLogin: '2025-03-22' },
  { id: '2', name: 'Bob Chen', email: 'bob@startup.io', role: 'ADMIN', plan: 'PRO', status: 'active', createdAt: '2024-03-20', lastLogin: '2025-03-21' },
  { id: '3', name: 'Charlie Dev', email: 'charlie@dev.com', role: 'DEVELOPER', plan: 'PRO', status: 'active', createdAt: '2024-06-10', lastLogin: '2025-03-20' },
  { id: '4', name: 'Diana Viewer', email: 'diana@company.com', role: 'VIEWER', plan: 'FREE', status: 'active', createdAt: '2024-09-05', lastLogin: '2025-03-18' },
  { id: '5', name: 'Eve Hacker', email: 'eve@test.dev', role: 'DEVELOPER', plan: 'FREE', status: 'blocked', createdAt: '2024-11-01', lastLogin: '2025-02-14' },
];

export const MOCK_PROJECTS: Project[] = [
  { id: 'p1', name: 'StartupForge Platform', description: 'Plateforme complète de gestion de startups avec analytics', category: 'web-app', tags: ['react', 'typescript', 'supabase'], updatedAt: '2025-03-22', createdAt: '2024-06-01', favorite: true },
  { id: 'p2', name: 'API Gateway Service', description: 'Microservice de routage API avec rate limiting et auth JWT', category: 'api-backend', tags: ['node', 'express', 'redis'], updatedAt: '2025-03-21', createdAt: '2024-08-15', favorite: false },
  { id: 'p3', name: 'CodeReview Agent', description: 'Agent IA de review de code automatique avec LangChain', category: 'agent-ia', tags: ['python', 'langchain', 'openai'], updatedAt: '2025-03-20', createdAt: '2024-10-01', favorite: true },
  { id: 'p4', name: 'Data Pipeline ETL', description: 'Script ETL pour transformation de données CSV/JSON', category: 'script-outil', tags: ['python', 'pandas'], updatedAt: '2025-03-19', createdAt: '2024-11-20', favorite: false },
  { id: 'p5', name: 'React Fundamentals', description: 'Exercices React du module 3 du bootcamp', category: 'exercice-bootcamp', tags: ['react', 'hooks'], updatedAt: '2025-03-18', createdAt: '2025-01-10', favorite: false },
  { id: 'p6', name: 'Sandbox Experiments', description: 'Tests et prototypage rapide', category: 'sandbox-test', tags: ['prototype'], updatedAt: '2025-03-17', createdAt: '2025-02-01', favorite: false },
  { id: 'p7', name: 'E-Commerce Dashboard', description: 'Dashboard admin pour plateforme e-commerce', category: 'web-app', tags: ['next.js', 'prisma', 'stripe'], updatedAt: '2025-03-16', createdAt: '2024-07-15', favorite: true },
  { id: 'p8', name: 'Auth Microservice', description: 'Service d\'authentification OAuth2 + RBAC', category: 'api-backend', tags: ['go', 'jwt', 'postgres'], updatedAt: '2025-03-15', createdAt: '2024-09-01', favorite: false },
];

export const MOCK_FILE_TREE: FileNode[] = [
  {
    name: 'src', path: 'src', type: 'folder', children: [
      {
        name: 'app', path: 'src/app', type: 'folder', children: [
          { name: 'page.tsx', path: 'src/app/page.tsx', type: 'file', content: `import { Hero } from '@/components/Hero';\nimport { Features } from '@/components/Features';\n\nexport default function Home() {\n  return (\n    <main className="min-h-screen">\n      <Hero />\n      <Features />\n    </main>\n  );\n}` },
          { name: 'layout.tsx', path: 'src/app/layout.tsx', type: 'file', content: `import type { Metadata } from 'next';\nimport './globals.css';\n\nexport const metadata: Metadata = {\n  title: 'StartupForge',\n  description: 'Platform for startups',\n};\n\nexport default function RootLayout({\n  children,\n}: {\n  children: React.ReactNode;\n}) {\n  return (\n    <html lang="en">\n      <body>{children}</body>\n    </html>\n  );\n}` },
          { name: 'globals.css', path: 'src/app/globals.css', type: 'file', content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n:root {\n  --foreground-rgb: 0, 0, 0;\n}` },
        ]
      },
      {
        name: 'components', path: 'src/components', type: 'folder', children: [
          {
            name: 'ui', path: 'src/components/ui', type: 'folder', children: [
              { name: 'Button.tsx', path: 'src/components/ui/Button.tsx', type: 'file', content: `import { cn } from '@/lib/utils';\nimport { ButtonHTMLAttributes, forwardRef } from 'react';\n\ninterface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {\n  variant?: 'primary' | 'secondary' | 'ghost';\n  size?: 'sm' | 'md' | 'lg';\n}\n\nexport const Button = forwardRef<HTMLButtonElement, ButtonProps>(\n  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {\n    return (\n      <button\n        ref={ref}\n        className={cn(\n          'rounded-lg font-medium transition-all',\n          variant === 'primary' && 'bg-indigo-600 text-white hover:bg-indigo-700',\n          variant === 'secondary' && 'bg-gray-200 text-gray-900 hover:bg-gray-300',\n          size === 'sm' && 'px-3 py-1.5 text-sm',\n          size === 'md' && 'px-4 py-2 text-base',\n          className\n        )}\n        {...props}\n      />\n    );\n  }\n);` },
              { name: 'Input.tsx', path: 'src/components/ui/Input.tsx', type: 'file', content: `import { InputHTMLAttributes, forwardRef } from 'react';\nimport { cn } from '@/lib/utils';\n\nexport const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(\n  ({ className, ...props }, ref) => (\n    <input\n      ref={ref}\n      className={cn(\n        'w-full rounded-lg border border-gray-300 px-3 py-2',\n        'focus:outline-none focus:ring-2 focus:ring-indigo-500',\n        className\n      )}\n      {...props}\n    />\n  )\n);` },
              { name: 'Modal.tsx', path: 'src/components/ui/Modal.tsx', type: 'file', content: `'use client';\nimport { ReactNode } from 'react';\n\ninterface ModalProps {\n  isOpen: boolean;\n  onClose: () => void;\n  children: ReactNode;\n}\n\nexport function Modal({ isOpen, onClose, children }: ModalProps) {\n  if (!isOpen) return null;\n  return (\n    <div className="fixed inset-0 z-50 flex items-center justify-center">\n      <div className="absolute inset-0 bg-black/50" onClick={onClose} />\n      <div className="relative bg-white rounded-xl p-6 max-w-md w-full mx-4">\n        {children}\n      </div>\n    </div>\n  );\n}` },
            ]
          },
          { name: 'Navbar.tsx', path: 'src/components/Navbar.tsx', type: 'file', content: `import Link from 'next/link';\n\nexport function Navbar() {\n  return (\n    <nav className="border-b px-6 py-4 flex items-center justify-between">\n      <Link href="/" className="text-xl font-bold">StartupForge</Link>\n      <div className="flex items-center gap-4">\n        <Link href="/dashboard">Dashboard</Link>\n        <Link href="/login">Login</Link>\n      </div>\n    </nav>\n  );\n}` },
          { name: 'Footer.tsx', path: 'src/components/Footer.tsx', type: 'file', content: `export function Footer() {\n  return (\n    <footer className="border-t px-6 py-8 text-center text-gray-500">\n      <p>© 2025 StartupForge. All rights reserved.</p>\n    </footer>\n  );\n}` },
        ]
      },
      {
        name: 'lib', path: 'src/lib', type: 'folder', children: [
          { name: 'utils.ts', path: 'src/lib/utils.ts', type: 'file', content: `import { clsx, type ClassValue } from 'clsx';\nimport { twMerge } from 'tailwind-merge';\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs));\n}` },
          { name: 'api.ts', path: 'src/lib/api.ts', type: 'file', content: `const API_BASE = process.env.NEXT_PUBLIC_API_URL || '/api';\n\nexport async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {\n  const res = await fetch(\`\${API_BASE}\${endpoint}\`, {\n    headers: { 'Content-Type': 'application/json' },\n    ...options,\n  });\n  if (!res.ok) throw new Error(\`API Error: \${res.status}\`);\n  return res.json();\n}` },
        ]
      },
      {
        name: 'hooks', path: 'src/hooks', type: 'folder', children: [
          { name: 'useAuth.ts', path: 'src/hooks/useAuth.ts', type: 'file', content: `import { useState, useEffect } from 'react';\n\nexport function useAuth() {\n  const [user, setUser] = useState(null);\n  const [loading, setLoading] = useState(true);\n\n  useEffect(() => {\n    // Check auth state\n    setLoading(false);\n  }, []);\n\n  return { user, loading, login: async () => {}, logout: () => {} };\n}` },
          { name: 'useProjects.ts', path: 'src/hooks/useProjects.ts', type: 'file', content: `import { useState } from 'react';\n\nexport function useProjects() {\n  const [projects, setProjects] = useState([]);\n  return { projects, isLoading: false };\n}` },
        ]
      },
    ]
  },
  {
    name: 'public', path: 'public', type: 'folder', children: [
      { name: 'favicon.ico', path: 'public/favicon.ico', type: 'file', content: '' },
    ]
  },
  { name: 'package.json', path: 'package.json', type: 'file', content: `{\n  "name": "startupforge",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "next dev",\n    "build": "next build",\n    "start": "next start"\n  },\n  "dependencies": {\n    "next": "^14.0.0",\n    "react": "^18.2.0",\n    "react-dom": "^18.2.0"\n  }\n}` },
  { name: 'tsconfig.json', path: 'tsconfig.json', type: 'file', content: `{\n  "compilerOptions": {\n    "target": "es5",\n    "lib": ["dom", "es2017"],\n    "jsx": "preserve",\n    "module": "esnext",\n    "moduleResolution": "bundler",\n    "paths": { "@/*": ["./src/*"] }\n  }\n}` },
  { name: 'tailwind.config.js', path: 'tailwind.config.js', type: 'file', content: `/** @type {import('tailwindcss').Config} */\nmodule.exports = {\n  content: ['./src/**/*.{ts,tsx}'],\n  theme: { extend: {} },\n  plugins: [],\n}` },
  { name: '.env.example', path: '.env.example', type: 'file', content: `DATABASE_URL=\nNEXT_PUBLIC_API_URL=` },
  { name: 'README.md', path: 'README.md', type: 'file', content: `# StartupForge\n\nA platform for managing startups.\n\n## Getting Started\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`` },
];

export const MOCK_AGENTS: { name: string; icon: string; color: string; status: AgentStatus; plan: PlanType[] }[] = [
  { name: 'President AI', icon: 'Crown', color: 'text-secondary', status: 'IDLE', plan: ['FREE', 'PRO', 'ENTERPRISE'] },
  { name: 'Generator Agent', icon: 'Wand2', color: 'text-primary', status: 'RUNNING', plan: ['PRO', 'ENTERPRISE'] },
  { name: 'Refactor Agent', icon: 'RefreshCw', color: 'text-info', status: 'IDLE', plan: ['PRO', 'ENTERPRISE'] },
  { name: 'Code Review Agent', icon: 'Search', color: 'text-info', status: 'DONE', plan: ['PRO', 'ENTERPRISE'] },
  { name: 'Test Suite Agent', icon: 'TestTube', color: 'text-success', status: 'IDLE', plan: ['PRO', 'ENTERPRISE'] },
  { name: 'Security Agent', icon: 'Shield', color: 'text-destructive', status: 'IDLE', plan: ['ENTERPRISE'] },
  { name: 'CI/CD Agent', icon: 'GitBranch', color: 'text-warning', status: 'DONE', plan: ['PRO', 'ENTERPRISE'] },
  { name: 'Deployment Agent', icon: 'Rocket', color: 'text-warning', status: 'IDLE', plan: ['PRO', 'ENTERPRISE'] },
  { name: 'Permission Policy Agent', icon: 'Lock', color: 'text-muted-foreground', status: 'IDLE', plan: ['FREE', 'PRO', 'ENTERPRISE'] },
  { name: 'Audit & Logging Agent', icon: 'FileText', color: 'text-foreground', status: 'IDLE', plan: ['FREE', 'PRO', 'ENTERPRISE'] },
];

export const MOCK_AGENT_HISTORY: AgentExecution[] = [
  { id: 'ae1', agent: 'Generator Agent', icon: 'Wand2', project: 'StartupForge Platform', status: 'DONE', duration: '2m 34s', tokens: 4520, date: '2025-03-22 14:32', logs: ['Starting generation...', 'Analyzing project structure...', 'Generated 3 components', 'Done.'] },
  { id: 'ae2', agent: 'Code Review Agent', icon: 'Search', project: 'API Gateway Service', status: 'DONE', duration: '1m 12s', tokens: 2100, date: '2025-03-22 13:15', logs: ['Reviewing src/...', 'Found 2 issues', 'Review complete.'] },
  { id: 'ae3', agent: 'Test Suite Agent', icon: 'TestTube', project: 'StartupForge Platform', status: 'ERROR', duration: '0m 45s', tokens: 890, date: '2025-03-22 12:00', logs: ['Running tests...', 'Error: Test config not found'] },
  { id: 'ae4', agent: 'CI/CD Agent', icon: 'GitBranch', project: 'E-Commerce Dashboard', status: 'DONE', duration: '3m 01s', tokens: 1560, date: '2025-03-21 18:45', logs: ['Building project...', 'Running lint...', 'All checks passed.'] },
  { id: 'ae5', agent: 'Security Agent', icon: 'Shield', project: 'Auth Microservice', status: 'DONE', duration: '1m 55s', tokens: 3200, date: '2025-03-21 16:20', logs: ['Scanning dependencies...', 'Checking for vulnerabilities...', 'No critical issues found.'] },
  { id: 'ae6', agent: 'Refactor Agent', icon: 'RefreshCw', project: 'Data Pipeline ETL', status: 'RUNNING', duration: '0m 32s', tokens: 750, date: '2025-03-22 15:00', logs: ['Analyzing code quality...', 'Refactoring in progress...'] },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'agent', message: 'Generator Agent terminé sur StartupForge Platform', timestamp: '2025-03-22T14:34:00', read: false },
  { id: 'n2', type: 'quota', message: 'Quota IA à 80% — 400/500 messages utilisés', timestamp: '2025-03-22T12:00:00', read: false },
  { id: 'n3', type: 'deploy', message: 'Déploiement réussi — E-Commerce Dashboard', timestamp: '2025-03-21T18:50:00', read: true },
  { id: 'n4', type: 'error', message: 'Erreur build sur API Gateway Service', timestamp: '2025-03-21T15:30:00', read: true },
  { id: 'n5', type: 'workflow', message: 'Workflow "Générer → Review → Test" exécuté', timestamp: '2025-03-21T10:00:00', read: true },
];

export const MOCK_WORKFLOWS: Workflow[] = [
  { id: 'w1', name: 'Générer → Review → Test', trigger: 'MANUEL', active: true, lastRun: '2025-03-22 14:30', successRate: 92 },
  { id: 'w2', name: 'Commit → CI → Notifier', trigger: 'COMMIT_GIT', active: true, lastRun: '2025-03-21 18:45', successRate: 98 },
  { id: 'w3', name: 'Erreur → Corriger → Retester', trigger: 'FIN_AGENT', active: false, lastRun: '2025-03-20 09:00', successRate: 75 },
  { id: 'w4', name: 'Daily Security Scan', trigger: 'PLANIFIE', active: true, lastRun: '2025-03-22 06:00', successRate: 100 },
];

export const MOCK_INVOICES: Invoice[] = [
  { id: 'inv1', date: '2025-03-01', amount: '29,00 €', status: 'paid' },
  { id: 'inv2', date: '2025-02-01', amount: '29,00 €', status: 'paid' },
  { id: 'inv3', date: '2025-01-01', amount: '29,00 €', status: 'paid' },
];

export const PLANS = [
  {
    name: 'FREE', price: '0€', period: '/mois', features: [
      { label: '2 projets max', included: true },
      { label: '50 messages IA/mois', included: true },
      { label: '512 MB RAM Sandbox', included: true },
      { label: '1 agent simultané', included: true },
      { label: '30 sec timeout', included: true },
      { label: 'Accès RAG', included: false },
      { label: 'Support communauté', included: true },
    ]
  },
  {
    name: 'PRO', price: '29€', period: '/mois', popular: true, features: [
      { label: 'Projets illimités', included: true },
      { label: '500 messages IA/mois', included: true },
      { label: '2 GB RAM Sandbox', included: true },
      { label: '5 agents simultanés', included: true },
      { label: '5 min timeout', included: true },
      { label: 'Accès RAG', included: true },
      { label: 'Support prioritaire', included: true },
    ]
  },
  {
    name: 'ENTERPRISE', price: 'Sur mesure', period: '', features: [
      { label: 'Projets illimités', included: true },
      { label: 'Messages IA illimités', included: true },
      { label: '8 GB RAM Sandbox', included: true },
      { label: 'Agents illimités', included: true },
      { label: '30 min timeout', included: true },
      { label: 'RAG custom', included: true },
      { label: 'SLA dédié', included: true },
    ]
  },
];

export const CATEGORY_CONFIG: Record<ProjectCategory, { label: string; icon: string; color: string }> = {
  'web-app': { label: 'Web App', icon: 'Globe', color: 'text-info' },
  'api-backend': { label: 'API/Backend', icon: 'Server', color: 'text-success' },
  'agent-ia': { label: 'Agent IA', icon: 'Bot', color: 'text-secondary' },
  'script-outil': { label: 'Script/Outil', icon: 'Terminal', color: 'text-warning' },
  'exercice-bootcamp': { label: 'Exercice Bootcamp', icon: 'BookOpen', color: 'text-pink-400' },
  'sandbox-test': { label: 'Sandbox/Test', icon: 'FlaskConical', color: 'text-yellow-400' },
};

export const RAG_SOURCES = [
  { id: 'r1', name: '100 Exercices Bootcamp', type: 'PDF', size: '12.4 MB', chunks: 2847, status: 'indexed' as const, date: '2025-02-15' },
  { id: 'r2', name: 'Business Plan StartupForge', type: 'PDF', size: '3.2 MB', chunks: 523, status: 'indexed' as const, date: '2025-01-20' },
  { id: 'r3', name: 'Cahier des Charges ORCHESTRIDE', type: 'PDF', size: '2.1 MB', chunks: 412, status: 'indexed' as const, date: '2025-03-01' },
  { id: 'r4', name: 'Patterns Claudable', type: 'MD', size: '890 KB', chunks: 189, status: 'indexed' as const, date: '2025-03-10' },
  { id: 'r5', name: 'Datasets StartupForge', type: 'JSON', size: '5.6 MB', chunks: 67, status: 'indexed' as const, date: '2025-03-05' },
];
