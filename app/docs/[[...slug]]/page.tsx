import React from "react";

const DocsPage = ({ params }: { params: { slug?: string[] } }) => {
  // 当访问 /docs 时，slug 是 undefined
  // 当访问 /docs/xxx 时，slug 是 ['xxx']
  // 当访问 /docs/xxx/yyy 时，slug 是 ['xxx', 'yyy']

  if (!params.slug) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">📚 Docs 首页</h1>
        <p className="text-gray-600">
          这是 /docs 路径 - 只有 [[...slug]] 可以匹配这个路径！
        </p>
        <p className="mt-2 text-sm text-gray-500">
          如果使用 [...slug]，访问 /docs 会显示 404
        </p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">📄 Docs 页面</h1>
      <p className="text-gray-600">当前路径：</p>
      <code className="block mt-2 p-4 bg-gray-100 rounded">
        /docs/{params.slug.join("/")}
      </code>
      <div className="mt-4">
        <p className="text-sm text-gray-500">参数数量: {params.slug.length}</p>
        <p className="text-sm text-gray-500">
          参数内容: {JSON.stringify(params.slug)}
        </p>
      </div>
    </div>
  );
};

export default DocsPage;
