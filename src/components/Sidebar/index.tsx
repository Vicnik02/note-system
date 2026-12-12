import { useState, useCallback, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronDown, 
  Folder, 
  FolderOpen, 
  FileText, 
  Plus,
  Search,
  Download,
  Trash2,
  Edit3
} from 'lucide-react';
import { useNotesStore } from '../../stores/notesStore';
import type { Note } from '../../types';

interface NoteTreeNodeProps {
  note: Note;
  level: number;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

function NoteTreeNode({ note, level, onSelect, onDelete, onEdit }: NoteTreeNodeProps) {
  const { notes, expandedFolders, toggleFolder, currentNoteId } = useNotesStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  
  const children = notes.filter((n) => n.parentId === note.id);
  const isExpanded = expandedFolders.has(note.id);
  
  const handleClick = () => {
    if (note.isFolder) {
      toggleFolder(note.id);
    } else {
      onSelect(note.id);
    }
  };
  
  const handleDoubleClick = () => {
    if (!note.isFolder) {
      setIsEditing(true);
    }
  };
  
  const handleEditBlur = () => {
    if (editTitle.trim()) {
      onEdit(note.id, editTitle.trim());
    } else {
      setEditTitle(note.title);
    }
    setIsEditing(false);
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEditBlur();
    } else if (e.key === 'Escape') {
      setEditTitle(note.title);
      setIsEditing(false);
    }
  };
  
  const paddingLeft = `${level * 16 + 8}px`;
  
  return (
    <div>
      <div
        className={`flex items-center gap-1 py-1 px-2 cursor-pointer rounded hover:bg-blue-50 transition-colors ${
          currentNoteId === note.id ? 'bg-blue-100 font-medium' : ''
        }`}
        style={{ paddingLeft }}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
      >
        {note.isFolder ? (
          <>
            {children.length > 0 ? (
              isExpanded ? (
                <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
              )
            ) : (
              <span className="w-4" />
            )}
            {isExpanded ? (
              <FolderOpen className="w-4 h-4 text-yellow-500 flex-shrink-0" />
            ) : (
              <Folder className="w-4 h-4 text-yellow-500 flex-shrink-0" />
            )}
          </>
        ) : (
          <>
            <span className="w-4" />
            <FileText className="w-4 h-4 text-gray-500 flex-shrink-0" />
          </>
        )}
        
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleEditBlur}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-transparent border-b border-blue-400 outline-none text-sm px-1"
            autoFocus
          />
        ) : (
          <span className="flex-1 text-sm truncate text-gray-700">{note.title}</span>
        )}
        
        {!isEditing && currentNoteId === note.id && !note.isFolder && (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
              }}
              className="p-1 hover:bg-gray-200 rounded"
              title="编辑标题"
            >
              <Edit3 className="w-3 h-3 text-gray-400" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(note.id);
              }}
              className="p-1 hover:bg-red-100 rounded"
              title="删除"
            >
              <Trash2 className="w-3 h-3 text-gray-400 hover:text-red-500" />
            </button>
          </div>
        )}
      </div>
      
      {note.isFolder && isExpanded && children.length > 0 && (
        <div>
          {children.map((child) => (
            <NoteTreeNode
              key={child.id}
              note={child}
              level={level + 1}
              onSelect={onSelect}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  const { notes, addNote, addFolder, setCurrentNoteId, deleteNote, updateNote, exportNotes } = useNotesStore();
  const [searchQuery, setSearchQuery] = useState('');
  
  const rootNotes = notes.filter((note) => note.parentId === null);
  
  const handleAddNote = () => {
    addNote(null, '');
  };
  
  const handleAddFolder = () => {
    addFolder(null, '');
  };
  
  const handleExport = () => {
    const data = exportNotes();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'learning-notes-backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const handleDelete = useCallback((id: string) => {
    if (confirm('确定要删除这个笔记吗？')) {
      deleteNote(id);
    }
  }, [deleteNote]);
  
  const handleEdit = useCallback((id: string, title: string) => {
    updateNote(id, { title });
  }, [updateNote]);
  
  const filteredNotes = notes.filter(
    (note) =>
      !note.isFolder &&
      (note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  
  useEffect(() => {
    if (searchQuery && filteredNotes.length > 0) {
      setCurrentNoteId(filteredNotes[0].id);
    }
  }, [searchQuery, filteredNotes, setCurrentNoteId]);
  
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-3 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-lg font-bold text-gray-800">学习笔记</h1>
          <div className="flex items-center gap-1">
            <button
              onClick={handleAddFolder}
              className="p-1.5 hover:bg-gray-100 rounded transition-colors"
              title="新建文件夹"
            >
              <Folder className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={handleAddNote}
              className="p-1.5 hover:bg-gray-100 rounded transition-colors"
              title="新建笔记"
            >
              <Plus className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={handleExport}
              className="p-1.5 hover:bg-gray-100 rounded transition-colors"
              title="导出笔记"
            >
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
        
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="搜索笔记..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        {searchQuery ? (
          <div>
            <div className="text-xs text-gray-500 px-2 py-1">搜索结果</div>
            {filteredNotes.length > 0 ? (
              filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className={`flex items-center gap-2 py-1 px-2 rounded cursor-pointer hover:bg-blue-50 ${
                    notes.find((n) => n.id === note.parentId)?.title
                  }`}
                  onClick={() => setCurrentNoteId(note.id)}
                >
                  <FileText className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700 truncate">{note.title}</span>
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-400 px-2 py-2">未找到匹配的笔记</div>
            )}
          </div>
        ) : (
          rootNotes.map((note) => (
            <NoteTreeNode
              key={note.id}
              note={note}
              level={0}
              onSelect={setCurrentNoteId}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        )}
      </div>
    </div>
  );
}
