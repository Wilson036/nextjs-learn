import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Next.js 學習專案',
  description: '邊做邊學習 Next.js 的各種特性',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <body>
        <nav className="navbar">
          <div className="container">
            <h1>📚 Next.js 學習專案</h1>
            <div className="nav-links">
              <a href="/">首頁</a>
              <a href="/examples/routing">路由範例</a>
              <a href="/examples/data-fetching">數據獲取</a>
              <a href="/examples/components">組件範例</a>
            </div>
          </div>
        </nav>
        <main className="main-content">
          {children}
        </main>
        <footer className="footer">
          <p>© 2024 Next.js 學習專案 | 持續學習，持續進步 🚀</p>
        </footer>
      </body>
    </html>
  )
}
