interface PreviewProps {
  content: string;
  title: string;
}

export function Preview({ content, title }: PreviewProps) {
  return (
    <div className="flex-1 bg-white border-l border-gray-200 flex flex-col h-full">
      <div className="bg-white border-b border-gray-200 px-4 py-2">
        <h2 className="text-lg font-semibold text-gray-800">预览</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <article
          className="rich-text-preview prose prose-lg max-w-none"
        >
          {title && <h1 className="text-2xl font-bold text-gray-800 mb-4">{title}</h1>}
          <div
            dangerouslySetInnerHTML={{ __html: content || '<p class="text-gray-400 italic">暂无内容</p>' }}
          />
        </article>
      </div>
    </div>
  );
}
