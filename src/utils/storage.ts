import type { Note } from '../types';

const STORAGE_KEY = 'learning-notes-data';

const defaultNotes: Note[] = [
  {
    id: 'folder-1',
    title: 'Java基础',
    content: '',
    parentId: null,
    isFolder: true,
    createdAt: Date.now() - 86400000 * 5,
    updatedAt: Date.now() - 86400000 * 5,
  },
  {
    id: 'folder-2',
    title: 'Java进阶',
    content: '',
    parentId: null,
    isFolder: true,
    createdAt: Date.now() - 86400000 * 4,
    updatedAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'note-1',
    title: 'Hello World',
    content: '<h1>Hello World</h1><p>这是你的第一个学习笔记！</p><h2>基本语法</h2><h3>打印输出</h3><pre><code class="language-java">public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello World!");\n    }\n}</code></pre><h3>变量声明</h3><pre><code class="language-java">int age = 18;\nString name = "张三";\ndouble score = 95.5;</code></pre><h2>学习建议</h2><ol><li>多练习</li><li>阅读源码</li><li>参与社区</li></ol>',
    parentId: 'folder-1',
    isFolder: false,
    createdAt: Date.now() - 86400000 * 3,
    updatedAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'note-2',
    title: '数据类型',
    content: '<h1>数据类型</h1><p>Java中的数据类型分为两大类：</p><h2>基本数据类型</h2><table><thead><tr><th>类型</th><th>大小</th><th>范围</th></tr></thead><tbody><tr><td>byte</td><td>1字节</td><td>-128 ~ 127</td></tr><tr><td>short</td><td>2字节</td><td>-32768 ~ 32767</td></tr><tr><td>int</td><td>4字节</td><td>-2^31 ~ 2^31-1</td></tr><tr><td>long</td><td>8字节</td><td>-2^63 ~ 2^63-1</td></tr><tr><td>float</td><td>4字节</td><td>单精度浮点</td></tr><tr><td>double</td><td>8字节</td><td>双精度浮点</td></tr><tr><td>char</td><td>2字节</td><td>Unicode字符</td></tr><tr><td>boolean</td><td>1位</td><td>true/false</td></tr></tbody></table><h2>引用数据类型</h2><ul><li>类 (Class)</li><li>接口 (Interface)</li><li>数组 (Array)</li></ul>',
    parentId: 'folder-1',
    isFolder: false,
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'note-3',
    title: '面向对象',
    content: '<h1>面向对象编程</h1><h2>三大特性</h2><h3>封装</h3><p>将数据和操作数据的方法绑定在一起，隐藏内部实现细节。</p><pre><code class="language-java">public class Person {\n    private String name;\n\n    public String getName() {\n        return name;\n    }\n\n    public void setName(String name) {\n        this.name = name;\n    }\n}</code></pre><h3>继承</h3><p>子类继承父类的属性和方法。</p><h3>多态</h3><p>同一接口有不同的实现方式。</p>',
    parentId: 'folder-2',
    isFolder: false,
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000,
  },
];

export const loadNotes = (): Note[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Failed to load notes:', error);
  }
  return defaultNotes;
};

export const saveNotes = (notes: Note[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Failed to save notes:', error);
  }
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
