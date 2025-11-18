# 01 - 專案設置與結構

## 🎯 學習目標

- 理解 Next.js 專案結構
- 學會創建新的 Next.js 專案
- 了解核心配置文件的作用

## 📁 Next.js 專案結構

```
my-nextjs-app/
├── app/                    # App Router 目錄（Next.js 13+）
│   ├── layout.tsx         # 根佈局
│   ├── page.tsx           # 首頁
│   ├── globals.css        # 全局樣式
│   └── api/               # API 路由
├── components/            # 可重用組件
├── public/               # 靜態資源（圖片、字體等）
├── lib/                  # 工具函數和共享邏輯
├── next.config.js        # Next.js 配置
├── tsconfig.json         # TypeScript 配置
└── package.json          # 專案依賴
```

## 🚀 創建新專案

### 方法 1: 使用 create-next-app（推薦）

```bash
npx create-next-app@latest my-app
# 或使用 TypeScript
npx create-next-app@latest my-app --typescript
```

安裝過程中會詢問：
- ✅ TypeScript? 推薦選 Yes
- ✅ ESLint? 推薦選 Yes  
- ✅ Tailwind CSS? 根據需求選擇
- ✅ `src/` directory? 可選
- ✅ App Router? 推薦選 Yes（新版本）
- ✅ Import alias? 推薦選 Yes

### 方法 2: 手動設置

```bash
# 創建目錄
mkdir my-app && cd my-app

# 初始化 package.json
npm init -y

# 安裝依賴
npm install next@latest react@latest react-dom@latest

# 創建必要的文件夾
mkdir app public
```

## 📝 核心文件說明

### 1. `app/layout.tsx` - 根佈局

這是所有頁面共享的佈局：

```tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <body>{children}</body>
    </html>
  )
}
```

**關鍵點：**
- 必須包含 `<html>` 和 `<body>` 標籤
- `children` 會被替換為具體頁面內容
- 可以添加共享的導航欄、頁腳等

### 2. `app/page.tsx` - 首頁

```tsx
export default function Home() {
  return (
    <main>
      <h1>歡迎來到 Next.js！</h1>
    </main>
  )
}
```

### 3. `next.config.js` - Next.js 配置

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['example.com'],
  },
}

module.exports = nextConfig
```

**常用配置：**
- `reactStrictMode`: 啟用 React 嚴格模式
- `images.domains`: 允許外部圖片的域名
- `env`: 環境變數
- `redirects`: 重定向配置

### 4. `package.json` - 腳本命令

```json
{
  "scripts": {
    "dev": "next dev",           // 開發模式
    "build": "next build",       // 構建生產版本
    "start": "next start",       // 啟動生產服務器
    "lint": "next lint"          // 代碼檢查
  }
}
```

## 🔧 開發環境設置

### 啟動開發伺服器

```bash
npm run dev
```

訪問 `http://localhost:3000` 查看你的應用

### 開發模式特性

- 🔥 **熱重載** - 保存文件後自動刷新
- 🐛 **錯誤提示** - 詳細的錯誤信息和堆棧追蹤
- ⚡ **快速刷新** - 保留組件狀態

## 📂 目錄約定

Next.js 使用基於文件系統的路由：

| 文件/目錄 | 用途 |
|---------|------|
| `page.tsx` | 定義路由頁面 |
| `layout.tsx` | 定義共享佈局 |
| `loading.tsx` | 加載狀態 UI |
| `error.tsx` | 錯誤處理 UI |
| `not-found.tsx` | 404 頁面 |
| `route.ts` | API 端點 |

## 🎨 樣式選項

### 1. CSS Modules（推薦）

```css
/* styles.module.css */
.container {
  padding: 2rem;
}
```

```tsx
import styles from './styles.module.css'

export default function Page() {
  return <div className={styles.container}>內容</div>
}
```

### 2. 全局樣式

在 `app/globals.css` 中定義，然後在 `layout.tsx` 中導入：

```tsx
import './globals.css'
```

### 3. Tailwind CSS

如果在創建時選擇了 Tailwind，直接使用：

```tsx
<div className="p-4 bg-blue-500 text-white">內容</div>
```

## ✅ 練習題

### 🟢 基礎練習
1. 使用 `create-next-app` 創建一個新專案
2. 修改首頁內容，添加你的自我介紹
3. 在 `layout.tsx` 中添加一個導航欄

### 🟡 中級練習
1. 創建 `app/globals.css`，添加自定義樣式
2. 配置 `next.config.js`，添加環境變數
3. 創建 `app/about/page.tsx`，添加關於頁面

### 🔴 進階練習
1. 設置多個佈局（根佈局和子佈局）
2. 配置路徑別名（path alias）
3. 添加自定義的 404 頁面

## 🔗 相關資源

- [Next.js 專案結構文檔](https://nextjs.org/docs/getting-started/project-structure)
- [Next.js 配置選項](https://nextjs.org/docs/app/api-reference/next-config-js)
- [創建 Next.js 應用](https://nextjs.org/docs/getting-started/installation)

---

**下一步：** [02 - 路由系統](./02-routing.md)
