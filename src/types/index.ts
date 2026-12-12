export interface Note {
  id: string;
  title: string;
  content: string;
  parentId: string | null;
  isFolder: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface NotesState {
  notes: Note[];
  currentNoteId: string | null;
  expandedFolders: Set<string>;
}
