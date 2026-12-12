import { useEffect, useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/Editor';
import { Preview } from './components/Preview';
import { useNotesStore } from './stores/notesStore';

function App() {
  const { notes, currentNoteId, updateNote, loadNotes } = useNotesStore();
  
  const [localContent, setLocalContent] = useState('');
  const [localTitle, setLocalTitle] = useState('');
  
  const currentNote = notes.find((note) => note.id === currentNoteId);
  
  useEffect(() => {
    loadNotes();
  }, [loadNotes]);
  
  useEffect(() => {
    if (currentNote) {
      setLocalContent(currentNote.content);
      setLocalTitle(currentNote.title);
    }
  }, [currentNote]);
  
  const handleContentChange = useCallback((content: string) => {
    setLocalContent(content);
    if (currentNoteId) {
      updateNote(currentNoteId, { content });
    }
  }, [currentNoteId, updateNote]);
  
  const handleTitleChange = useCallback((title: string) => {
    setLocalTitle(title);
    if (currentNoteId) {
      updateNote(currentNoteId, { title });
    }
  }, [currentNoteId, updateNote]);
  
  return (
    <div className="h-screen flex bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex">
        <Editor
          content={localContent}
          onChange={handleContentChange}
          title={localTitle}
          onTitleChange={handleTitleChange}
        />
        <Preview content={localContent} title={localTitle} />
      </div>
    </div>
  );
}

export default App;
