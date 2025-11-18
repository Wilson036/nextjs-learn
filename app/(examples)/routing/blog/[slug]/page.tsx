export default function BlogPost({ 
  params 
}: { 
  params: { slug: string } 
}) {
  return (
    <div>
      <div className="card">
        <h1>📝 部落格文章</h1>
        <div className="code-block">
          <p>路由: /blog/[slug]</p>
          <p>當前 slug: {params.slug}</p>
        </div>
      </div>

      <div className="card">
        <h2>文章：{params.slug.replace(/-/g, ' ')}</h2>
        <p>這是一個動態路由範例。URL 中的 slug 參數會自動傳遞給這個組件。</p>
        
        <h3>📖 內容預覽</h3>
        <p>
          在真實應用中，你會根據 <code>params.slug</code> 從資料庫或 API 
          獲取對應的文章內容。
        </p>

        <h3>🔍 技術細節</h3>
        <ul>
          <li><strong>檔案位置：</strong> app/blog/[slug]/page.tsx</li>
          <li><strong>路由模式：</strong> /blog/:slug</li>
          <li><strong>參數獲取：</strong> 通過 props.params</li>
        </ul>
      </div>

      <div className="card">
        <h3>💡 試試其他 slug</h3>
        <p>修改 URL 中的 slug 部分，看看頁面如何變化：</p>
        <ul>
          <li>/blog/hello-world</li>
          <li>/blog/nextjs-tutorial</li>
          <li>/blog/react-best-practices</li>
        </ul>
      </div>
    </div>
  )
}
