import Link from 'next/link'

export default function RoutingExamples() {
  return (
    <div>
      <div className="card">
        <h1>🛣️ 路由系統範例</h1>
        <p>探索 Next.js App Router 的各種路由功能</p>
      </div>

      <div className="card">
        <h2>📍 靜態路由</h2>
        <p>直接訪問固定的 URL 路徑</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/examples/routing/static/about" className="btn">
            /about
          </Link>
          <Link href="/examples/routing/static/contact" className="btn">
            /contact
          </Link>
        </div>
      </div>

      <div className="card">
        <h2>🎲 動態路由</h2>
        <p>使用動態參數的路由</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/examples/routing/blog/hello-world" className="btn">
            /blog/hello-world
          </Link>
          <Link href="/examples/routing/blog/nextjs-tutorial" className="btn">
            /blog/nextjs-tutorial
          </Link>
          <Link href="/examples/routing/users/123" className="btn">
            /users/123
          </Link>
        </div>
      </div>

      <div className="card">
        <h2>🔀 多層動態路由</h2>
        <p>包含多個動態參數的路由</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/examples/routing/shop/electronics/laptop" className="btn">
            /shop/electronics/laptop
          </Link>
          <Link href="/examples/routing/shop/clothing/t-shirt" className="btn">
            /shop/clothing/t-shirt
          </Link>
        </div>
      </div>

      <div className="card">
        <h2>📚 Catch-all 路由</h2>
        <p>捕獲多個路由段的路徑</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/examples/routing/docs/getting-started" className="btn">
            /docs/getting-started
          </Link>
          <Link href="/examples/routing/docs/api/routes/dynamic" className="btn">
            /docs/api/routes/dynamic
          </Link>
        </div>
      </div>

      <div className="card">
        <h2>💡 學習重點</h2>
        <ul>
          <li><strong>靜態路由：</strong>資料夾結構直接對應 URL 路徑</li>
          <li><strong>動態路由：</strong>使用 [param] 創建動態段</li>
          <li><strong>多層動態：</strong>可以有多個動態參數</li>
          <li><strong>Catch-all：</strong>使用 [...param] 捕獲多個段</li>
          <li><strong>路由組：</strong>使用 (folder) 組織路由但不影響 URL</li>
        </ul>
      </div>

      <div className="card">
        <h2>🎯 試試看</h2>
        <ol>
          <li>點擊上面的連結查看不同的路由類型</li>
          <li>查看 URL 的變化</li>
          <li>觀察頁面如何根據 URL 參數顯示內容</li>
          <li>打開開發者工具查看網路請求</li>
        </ol>
      </div>
    </div>
  )
}
