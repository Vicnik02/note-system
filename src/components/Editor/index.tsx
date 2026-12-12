import { useRef, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import FontFamily from '@tiptap/extension-font-family';
import Color from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import { TextStyle } from '@tiptap/extension-text-style';
import Placeholder from '@tiptap/extension-placeholder';
import {
  Save, Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  Heading1, Heading2, Heading3, List, ListOrdered,
  Quote, Code, Link as LinkIcon, Image as ImageIcon,
  AlignLeft, AlignCenter, AlignRight, Minus, Eraser
} from 'lucide-react';
import { useNotesStore } from '../../stores/notesStore';

interface EditorProps {
  content: string;
  onChange: (content: string) => void;
  title: string;
  onTitleChange: (title: string) => void;
}

const FONT_FAMILIES = [
  { label: '默认', value: 'Inter' },
  { label: '宋体', value: 'SimSun' },
  { label: '黑体', value: 'SimHei' },
  { label: '楷体', value: 'KaiTi' },
  { label: '微软雅黑', value: 'Microsoft YaHei' },
  { label: '等线', value: 'DengXian' },
];

const COLORS = [
  '#000000', '#e60000', '#ff9900', '#ffff00', '#008a00',
  '#0066cc', '#9933ff', '#ffffff', '#f5f5f5', '#cccccc',
  '#808080', '#333333',
];

export function Editor({ content, onChange, title, onTitleChange }: EditorProps) {
  const { isSaving } = useNotesStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const colorInputRef = useRef<HTMLInputElement>(null);
  const highlightInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Image,
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      FontFamily,
      Color,
      Highlight.configure({ multicolor: true }),
      TextStyle,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: '开始编写你的学习笔记...' }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[200px] px-4 py-3',
      },
    },
  });

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      editor.chain().focus().setImage({ src: base64 }).run();
    };
    reader.readAsDataURL(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [editor]);

  const triggerImageUpload = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const setLink = useCallback(() => {
    const url = window.prompt('请输入链接地址:');
    if (url && editor) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  }, [editor]);

  if (!editor) return null;

  const ToolBtn = ({ icon: Icon, action, isActive, title }: {
    icon: React.ElementType;
    action: () => void;
    isActive?: boolean;
    title: string;
  }) => (
    <button
      onClick={action}
      className={`p-1.5 rounded transition-colors ${isActive ? 'bg-blue-200 text-blue-700' : 'hover:bg-gray-100 text-gray-600'}`}
      title={title}
    >
      <Icon className="w-4 h-4" />
    </button>
  );

  const Divider = () => <div className="w-px h-6 bg-gray-200 mx-0.5" />;

  return (
    <div className="flex-1 bg-white flex flex-col h-full">
      {/* Toolbar */}
      <div className="border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className="text-lg font-semibold text-gray-800 bg-transparent outline-none flex-1 mr-4"
          placeholder="笔记标题..."
        />
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <Save className={`w-4 h-4 ${isSaving ? 'animate-pulse text-blue-500' : ''}`} />
          <span>{isSaving ? '保存中...' : '已保存'}</span>
        </div>
      </div>

      {/* Formatting Toolbar */}
      <div className="border-b border-gray-200 px-3 py-1.5 flex items-center gap-0.5 flex-wrap bg-gray-50">
        {/* Font Family */}
        <select
          onChange={(e) => {
            if (e.target.value) {
              editor.chain().focus().setFontFamily(e.target.value).run();
            } else {
              editor.chain().focus().unsetFontFamily().run();
            }
          }}
          className="text-xs border border-gray-300 rounded px-1 py-1 bg-white text-gray-700 min-w-[80px]"
          defaultValue=""
        >
          <option value="">字体</option>
          {FONT_FAMILIES.map((f) => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>

        <Divider />

        {/* Heading */}
        <select
          onChange={(e) => {
            const level = parseInt(e.target.value);
            if (level) {
              editor.chain().focus().toggleHeading({ level: level as 1 | 2 | 3 }).run();
            } else {
              editor.chain().focus().setParagraph().run();
            }
          }}
          className="text-xs border border-gray-300 rounded px-1 py-1 bg-white text-gray-700 w-[60px]"
          defaultValue=""
        >
          <option value="">正文</option>
          <option value="1">标题1</option>
          <option value="2">标题2</option>
          <option value="3">标题3</option>
        </select>

        <Divider />

        <ToolBtn icon={Bold} action={() => editor.chain().focus().toggleBold().run()} isActive={editor.isActive('bold')} title="加粗" />
        <ToolBtn icon={Italic} action={() => editor.chain().focus().toggleItalic().run()} isActive={editor.isActive('italic')} title="斜体" />
        <ToolBtn icon={UnderlineIcon} action={() => editor.chain().focus().toggleUnderline().run()} isActive={editor.isActive('underline')} title="下划线" />
        <ToolBtn icon={Strikethrough} action={() => editor.chain().focus().toggleStrike().run()} isActive={editor.isActive('strike')} title="删除线" />

        <Divider />

        {/* Text Color */}
        <div className="relative" title="文字颜色">
          <button
            onClick={() => colorInputRef.current?.click()}
            className="p-1.5 hover:bg-gray-100 rounded transition-colors text-gray-600"
          >
            <span className="flex items-center gap-0.5">
              <span className="text-xs font-bold">A</span>
              <span className="w-3 h-3 rounded-full border border-gray-300 inline-block" style={{ backgroundColor: editor.getAttributes('textStyle').color || '#000' }} />
            </span>
          </button>
          <input
            ref={colorInputRef}
            type="color"
            onChange={(e) => editor.chain().focus().setColor(e.target.value).run()}
            className="hidden"
          />
        </div>

        {/* Highlight */}
        <div className="relative" title="背景颜色">
          <button
            onClick={() => highlightInputRef.current?.click()}
            className="p-1.5 hover:bg-gray-100 rounded transition-colors text-gray-600"
          >
            <Eraser className="w-4 h-4" />
          </button>
          <input
            ref={highlightInputRef}
            type="color"
            onChange={(e) => editor.chain().focus().setHighlight({ color: e.target.value }).run()}
            className="hidden"
            defaultValue="#ffff00"
          />
        </div>

        <Divider />

        <ToolBtn icon={AlignLeft} action={() => editor.chain().focus().setTextAlign('left').run()} isActive={editor.isActive({ textAlign: 'left' })} title="左对齐" />
        <ToolBtn icon={AlignCenter} action={() => editor.chain().focus().setTextAlign('center').run()} isActive={editor.isActive({ textAlign: 'center' })} title="居中" />
        <ToolBtn icon={AlignRight} action={() => editor.chain().focus().setTextAlign('right').run()} isActive={editor.isActive({ textAlign: 'right' })} title="右对齐" />

        <Divider />

        <ToolBtn icon={List} action={() => editor.chain().focus().toggleBulletList().run()} isActive={editor.isActive('bulletList')} title="无序列表" />
        <ToolBtn icon={ListOrdered} action={() => editor.chain().focus().toggleOrderedList().run()} isActive={editor.isActive('orderedList')} title="有序列表" />
        <ToolBtn icon={Quote} action={() => editor.chain().focus().toggleBlockquote().run()} isActive={editor.isActive('blockquote')} title="引用" />
        <ToolBtn icon={Code} action={() => editor.chain().focus().toggleCodeBlock().run()} isActive={editor.isActive('codeBlock')} title="代码块" />

        <Divider />

        <ToolBtn icon={LinkIcon} action={setLink} isActive={editor.isActive('link')} title="插入链接" />
        <ToolBtn icon={ImageIcon} action={triggerImageUpload} title="插入图片" />
        <ToolBtn icon={Minus} action={() => editor.chain().focus().setHorizontalRule().run()} title="分割线" />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>

      {/* Editor Content */}
      <div className="flex-1 overflow-y-auto">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
