export default function DocsPage({ 
  params 
}: { 
  params: { slug: string[] } 
}) {
  const path = params.slug.join(' / ')
  const depth = params.slug.length

  // 模擬文檔結構
  const docs: Record<string, string> = {
    'getting-started': '開始使用 Next.js 的完整指南',
    'api-routes-dynamic': 'Next.js API 路由和動態路由的深入教學',
    'routing': 'Next.js 路由系統詳解',
  }

  const key = params.slug.join('-')
  const content = docs[key] || '這個文檔還在編寫中...'

  return (
    <div>
      <div className="card">
        <h1>📚 文檔頁面</h1>
        <div className="code-block">
          <p>路由: /docs/[...slug]</p>
          <p>當前路徑: {params.slug.join('/')}</p>
          <p>路徑深度: {depth} 層</p>
        </div>
      </div>

      <div className="card">
        <nav style={{ 
          padding: '1rem', 
          background: '#f8f9fa', 
          borderRadius: '5px',
          marginBottom: '1rem'
        }}>
          <small style={{ color: '#666' }}>導航路徑：</small>
          <div style={{ marginTop: '0.5rem' }}>
            <a href="/docs" style={{ color: '#667eea' }}>文檔首頁</a>
            {params.slug.map((segment, index) => (
              <span key={index}>
                <span style={{ margin: '0 0.5rem', color: '#999' }}>›</span>
                <span style={{ color: '#667eea', fontWeight: 'bold' }}>
                  {segment}
                </span>
              </span>
            ))}
          </div>
        </nav>

        <h2>{path}</h2>
        <p>{content}</p>
      </div>

      <div className="card">
        <h3>🔍 Catch-all 路由說明</h3>
        <div className="code-block">
          app/docs/[...slug]/page.tsx
        </div>
        <ul>
          <li><strong>語法:</strong> 使用 <code>[...slug]</code> 捕獲所有路徑</li>
          <li><strong>參數類型:</strong> params.slug 是一個字串陣列</li>
          <li><strong>匹配範圍:</strong> 可以匹配任意深度的路徑</li>
          <li><strong>應用場景:</strong> 文檔網站、CMS、檔案瀏覽器等</li>
        </ul>
      </div>

      <div className="card">
        <h3>📊 路徑分析</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8f9fa' }}>
              <th style={{ padding: '0.5rem', textAlign: 'left' }}>索引</th>
              <th style={{ padding: '0.5rem', textAlign: 'left' }}>路徑段</th>
            </tr>
          </thead>
          <tbody>
            {params.slug.map((segment, index) => (
              <tr key={index} style={{ borderTop: '1px solid #e9ecef' }}>
                <td style={{ padding: '0.5rem' }}>{index}</td>
                <td style={{ padding: '0.5rem' }}><code>{segment}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>💡 試試這些路徑</h3>
        <ul>
          <li>/docs/getting-started</li>
          <li>/docs/api/routes/dynamic</li>
          <li>/docs/deployment/vercel/configuration</li>
          <li>/docs/advanced/performance/optimization/images</li>
        </ul>
      </div>

      <div className="card">
        <h3>🎯 實際應用範例</h3>
        <p><strong>1. 文檔網站</strong></p>
        <p>Next.js 官方文檔就使用了類似的路由結構</p>
        
        <p style={{ marginTop: '1rem' }}><strong>2. 檔案系統</strong></p>
        <p>雲端儲存服務的資料夾導航</p>
        
        <p style={{ marginTop: '1rem' }}><strong>3. 內容管理</strong></p>
        <p>WordPress、Ghost 等 CMS 的頁面結構</p>
      </div>
    </div>
  )
}
