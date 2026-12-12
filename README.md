# note-system · 学习笔记

React 18 + TypeScript + Vite 写的本地笔记应用：左侧文件夹树，右侧富文本编辑与预览，数据存在浏览器 localStorage，没有后端。

## 功能

- 文件夹 / 笔记两级结构，支持新建、删除、移动（改 `parentId`）、搜索、导出 JSON。
- 富文本编辑基于 Tiptap 3：标题、列表、代码高亮（highlight.js）、文字颜色 / 字体 / 高亮、图片、链接、对齐、占位提示。
- 编辑与预览两个视图，主题可切换。
- 状态用 zustand 管理，持久化在 localStorage（key `learning-notes-data`），首次打开带一份示例笔记。

## 运行

```bash
pnpm install
pnpm dev            # 开发
pnpm build          # tsc -b && vite build
pnpm check          # 只做类型检查
pnpm preview        # 预览构建产物
```

## 结构

```
src/App.tsx                整体布局
src/components/Sidebar/    文件夹树
src/components/Editor/     Tiptap 编辑器
src/components/Preview/    渲染预览
src/components/Empty.tsx   空状态
src/pages/Home.tsx         路由页面
src/stores/notesStore.ts   zustand store：增删改查、移动、搜索、导出
src/utils/storage.ts       localStorage 读写与示例数据
src/hooks/useTheme.ts      主题
src/types/index.ts         Note 类型
```

## 说明

- 纯前端，数据只存在当前浏览器里，清缓存就没了——重要内容用导出功能备份。
- 依赖：Tiptap 3、zustand 5、react-router-dom 7、Tailwind CSS 3、lucide-react。
