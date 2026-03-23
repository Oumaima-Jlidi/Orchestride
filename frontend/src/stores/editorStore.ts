import { create } from 'zustand';
import { MOCK_FILE_TREE, type FileNode } from '@/data/mock';

interface EditorState {
  activeFile: string | null;
  fileContent: string;
  openFiles: string[];
  cursorPosition: { line: number; col: number };
  theme: string;
  fontSize: number;
  tabSize: number;
  wordWrap: boolean;
  minimap: boolean;
  fileTree: FileNode[];
  openFile: (path: string) => void;
  closeFile: (path: string) => void;
  updateContent: (content: string) => void;
  setTheme: (theme: string) => void;
  setFontSize: (size: number) => void;
  setCursorPosition: (line: number, col: number) => void;
}

function findFileContent(tree: FileNode[], path: string): string {
  for (const node of tree) {
    if (node.path === path && node.type === 'file') return node.content || '';
    if (node.children) {
      const found = findFileContent(node.children, path);
      if (found !== '') return found;
    }
  }
  return '';
}

export const useEditorStore = create<EditorState>((set, get) => ({
  activeFile: 'src/app/page.tsx',
  fileContent: findFileContent(MOCK_FILE_TREE, 'src/app/page.tsx'),
  openFiles: ['src/app/page.tsx'],
  cursorPosition: { line: 1, col: 1 },
  theme: 'vs-dark',
  fontSize: 14,
  tabSize: 2,
  wordWrap: true,
  minimap: true,
  fileTree: MOCK_FILE_TREE,
  openFile: (path) => {
    const content = findFileContent(get().fileTree, path);
    set(state => ({
      activeFile: path,
      fileContent: content,
      openFiles: state.openFiles.includes(path) ? state.openFiles : [...state.openFiles, path],
    }));
  },
  closeFile: (path) => {
    set(state => {
      const newOpen = state.openFiles.filter(f => f !== path);
      const newActive = state.activeFile === path ? (newOpen[newOpen.length - 1] || null) : state.activeFile;
      return {
        openFiles: newOpen,
        activeFile: newActive,
        fileContent: newActive ? findFileContent(state.fileTree, newActive) : '',
      };
    });
  },
  updateContent: (content) => set({ fileContent: content }),
  setTheme: (theme) => set({ theme }),
  setFontSize: (size) => set({ fontSize: size }),
  setCursorPosition: (line, col) => set({ cursorPosition: { line, col } }),
}));
