import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <div className="card">
        <h1>🎉 歡迎來到 Next.js 學習專案！</h1>
        <p>
          這是一個完整的 Next.js 學習資源，通過實際操作來掌握 Next.js 的各種特性。
          每個模塊都包含詳細的說明、可運行的範例和練習題。
        </p>
      </div>

      <div className="card">
        <h2>🚀 快速開始</h2>
        <ol>
          <li>閱讀 README.md 了解整體結構</li>
          <li>從基礎概念開始，循序漸進</li>
          <li>運行範例代碼，親手實踐</li>
          <li>完成練習題，鞏固知識</li>
        </ol>
      </div>

      <h2>📚 學習模塊</h2>
      <div className="grid">
        <div className="card">
          <h3>🛣️ 路由系統</h3>
          <p>學習 Next.js App Router 的強大路由功能</p>
          <span className="badge badge-green">基礎</span>
          <br /><br />
          <Link href="/examples/routing" className="btn">
            查看範例
          </Link>
        </div>

        <div className="card">
          <h3>📊 數據獲取</h3>
          <p>掌握 SSR、SSG、ISR 等數據獲取策略</p>
          <span className="badge badge-yellow">中級</span>
          <br /><br />
          <Link href="/examples/data-fetching" className="btn">
            查看範例
          </Link>
        </div>

        <div className="card">
          <h3>🧩 組件系統</h3>
          <p>理解 Server Components 和 Client Components</p>
          <span className="badge badge-yellow">中級</span>
          <br /><br />
          <Link href="/examples/components" className="btn">
            查看範例
          </Link>
        </div>

        <div className="card">
          <h3>🔌 API Routes</h3>
          <p>構建強大的後端 API 接口</p>
          <span className="badge badge-red">進階</span>
          <br /><br />
          <Link href="/examples/api-examples" className="btn">
            查看範例
          </Link>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2>💡 學習建議</h2>
        <ul>
          <li><strong>動手實踐</strong> - 親自寫代碼，不要只看不做</li>
          <li><strong>理解原理</strong> - 知道為什麼這樣做，而不只是記住怎麼做</li>
          <li><strong>查閱文檔</strong> - 養成查閱官方文檔的習慣</li>
          <li><strong>持續練習</strong> - 完成每個模塊的練習題</li>
          <li><strong>構建項目</strong> - 用學到的知識做真實的項目</li>
        </ul>
      </div>

      <div className="card">
        <h2>📖 重要資源</h2>
        <ul>
          <li>
            <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer">
              Next.js 官方文檔
            </a>
          </li>
          <li>
            <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
              React 官方文檔
            </a>
          </li>
          <li>
            <a href="https://github.com/vercel/next.js/tree/canary/examples" target="_blank" rel="noopener noreferrer">
              Next.js 官方範例
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}
