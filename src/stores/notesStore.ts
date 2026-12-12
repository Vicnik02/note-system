import { create } from 'zustand';
import type { Note } from '../types';
import { loadNotes, saveNotes, generateId } from '../utils/storage';

interface NotesStore {
  notes: Note[];
  currentNoteId: string | null;
  expandedFolders: Set<string>;
  isSaving: boolean;
  
  loadNotes: () => void;
  saveNotes: () => void;
  
  addNote: (parentId: string | null, title: string) => void;
  addFolder: (parentId: string | null, title: string) => void;
  updateNote: (id: string, updates: Partial<Pick<Note, 'title' | 'content'>>) => void;
  deleteNote: (id: string) => void;
  moveNote: (id: string, newParentId: string | null) => void;
  
  setCurrentNoteId: (id: string | null) => void;
  toggleFolder: (folderId: string) => void;
  searchNotes: (query: string) => Note[];
  exportNotes: () => string;
}

const initialExpandedFolders = new Set<string>(['folder-1', 'folder-2']);

export const useNotesStore = create<NotesStore>((set, get) => ({
  notes: [],
  currentNoteId: 'note-1',
  expandedFolders: initialExpandedFolders,
  isSaving: false,
  
  loadNotes: () => {
    const notes = loadNotes();
    set({ notes });
  },
  
  saveNotes: async () => {
    const { notes, isSaving } = get();
    if (isSaving) return;
    set({ isSaving: true });
    try {
      saveNotes(notes);
    } finally {
      set({ isSaving: false });
    }
  },
  
  addNote: (parentId, title) => {
    const newNote: Note = {
      id: generateId(),
      title: title || '新建笔记',
      content: '',
      parentId,
      isFolder: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    set((state) => ({ notes: [...state.notes, newNote] }));
    setTimeout(() => get().saveNotes(), 500);
  },
  
  addFolder: (parentId, title) => {
    const newFolder: Note = {
      id: generateId(),
      title: title || '新建文件夹',
      content: '',
      parentId,
      isFolder: true,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    set((state) => ({ notes: [...state.notes, newFolder] }));
    setTimeout(() => get().saveNotes(), 500);
  },
  
  updateNote: (id, updates) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id
          ? { ...note, ...updates, updatedAt: Date.now() }
          : note
      ),
    }));
    setTimeout(() => get().saveNotes(), 500);
  },
  
  deleteNote: (id) => {
    set((state) => ({
      notes: state.notes.filter((note) => note.id !== id && note.parentId !== id),
      currentNoteId: state.currentNoteId === id ? null : state.currentNoteId,
    }));
    setTimeout(() => get().saveNotes(), 500);
  },
  
  moveNote: (id, newParentId) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id ? { ...note, parentId: newParentId, updatedAt: Date.now() } : note
      ),
    }));
    setTimeout(() => get().saveNotes(), 500);
  },
  
  setCurrentNoteId: (id) => {
    set({ currentNoteId: id });
  },
  
  toggleFolder: (folderId) => {
    set((state) => {
      const newExpanded = new Set(state.expandedFolders);
      if (newExpanded.has(folderId)) {
        newExpanded.delete(folderId);
      } else {
        newExpanded.add(folderId);
      }
      return { expandedFolders: newExpanded };
    });
  },
  
  searchNotes: (query) => {
    const { notes } = get();
    const lowerQuery = query.toLowerCase();
    return notes.filter(
      (note) =>
        !note.isFolder &&
        (note.title.toLowerCase().includes(lowerQuery) ||
          note.content.toLowerCase().includes(lowerQuery))
    );
  },
  
  exportNotes: () => {
    const { notes } = get();
    return JSON.stringify(notes, null, 2);
  },
}));
