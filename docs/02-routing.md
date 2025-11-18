# 02 - 路由系統 (App Router)

## 🎯 學習目標

- 理解 Next.js App Router 的工作原理
- 掌握動態路由的創建方法
- 學會使用路由組和平行路由

## 🛣️ 基於文件系統的路由

Next.js 使用文件系統來定義路由，每個文件夾代表一個路由段。

### 基本路由結構

```
app/
├── page.tsx                  → /
├── about/
│   └── page.tsx             → /about
├── blog/
│   ├── page.tsx             → /blog
│   └── [slug]/
│       └── page.tsx         → /blog/:slug
└── dashboard/
    ├── page.tsx             → /dashboard
    └── settings/
        └── page.tsx         → /dashboard/settings
```

## 📄 Page.tsx - 定義頁面

`page.tsx` 文件使路由段成為可公開訪問的頁面。

### 靜態路由範例

```tsx
// app/about/page.tsx
export default function AboutPage() {
  return (
    <div>
      <h1>關於我們</h1>
      <p>這是關於頁面</p>
    </div>
  )
}
```

### 嵌套路由範例

```tsx
// app/blog/first-post/page.tsx
export default function FirstPost() {
  return (
    <article>
      <h1>我的第一篇文章</h1>
      <p>文章內容...</p>
    </article>
  )
}
```

訪問路徑：`/blog/first-post`

## 🎲 動態路由

使用方括號 `[param]` 創建動態路由段。

### 單個動態段

```tsx
// app/blog/[slug]/page.tsx
export default function BlogPost({ 
  params 
}: { 
  params: { slug: string } 
}) {
  return (
    <article>
      <h1>文章：{params.slug}</h1>
    </article>
  )
}
```

**URL 示例：**
- `/blog/hello-world` → `params.slug = "hello-world"`
- `/blog/nextjs-tutorial` → `params.slug = "nextjs-tutorial"`

### 多個動態段

```tsx
// app/shop/[category]/[product]/page.tsx
export default function Product({ 
  params 
}: { 
  params: { category: string; product: string } 
}) {
  return (
    <div>
      <h1>分類：{params.category}</h1>
      <h2>產品：{params.product}</h2>
    </div>
  )
}
```

**URL 示例：**
- `/shop/electronics/laptop` 
  - `params.category = "electronics"`
  - `params.product = "laptop"`

### Catch-all 路由

使用 `[...param]` 捕獲所有後續路由段。

```tsx
// app/docs/[...slug]/page.tsx
export default function Docs({ 
  params 
}: { 
  params: { slug: string[] } 
}) {
  return (
    <div>
      <h1>文檔路徑：{params.slug.join('/')}</h1>
    </div>
  )
}
```

**URL 示例：**
- `/docs/getting-started` → `params.slug = ["getting-started"]`
- `/docs/api/reference` → `params.slug = ["api", "reference"]`

### 可選 Catch-all 路由

使用 `[[...param]]` 使 catch-all 路由變為可選。

```tsx
// app/shop/[[...slug]]/page.tsx
export default function Shop({ 
  params 
}: { 
  params: { slug?: string[] } 
}) {
  const path = params.slug ? params.slug.join('/') : '首頁'
  return <h1>商店：{path}</h1>
}
```

**匹配的 URL：**
- `/shop` → `params.slug = undefined`
- `/shop/clothes` → `params.slug = ["clothes"]`
- `/shop/clothes/shirts` → `params.slug = ["clothes", "shirts"]`

## 🗂️ 路由組

使用 `(folder)` 創建路由組，不會影響 URL 路徑。

### 用途 1: 組織路由

```
app/
├── (marketing)/
│   ├── about/page.tsx       → /about
│   └── contact/page.tsx     → /contact
└── (shop)/
    ├── products/page.tsx    → /products
    └── cart/page.tsx        → /cart
```

### 用途 2: 不同的佈局

```tsx
// app/(marketing)/layout.tsx
export default function MarketingLayout({ children }) {
  return (
    <div>
      <nav>{/* 營銷導航 */}</nav>
      {children}
    </div>
  )
}

// app/(shop)/layout.tsx
export default function ShopLayout({ children }) {
  return (
    <div>
      <nav>{/* 商店導航 */}</nav>
      {children}
    </div>
  )
}
```

## 🔀 平行路由

使用 `@folder` 在同一佈局中同時渲染多個頁面。

```
app/
├── layout.tsx
├── page.tsx
├── @team/
│   └── page.tsx
└── @analytics/
    └── page.tsx
```

```tsx
// app/layout.tsx
export default function Layout({
  children,
  team,
  analytics,
}: {
  children: React.ReactNode
  team: React.ReactNode
  analytics: React.ReactNode
}) {
  return (
    <>
      {children}
      <div className="dashboard">
        {team}
        {analytics}
      </div>
    </>
  )
}
```

## 🚫 私有資料夾

使用 `_folder` 創建私有資料夾，不會被路由系統處理。

```
app/
├── _components/
│   └── Button.tsx         # 不會創建路由
├── _lib/
│   └── utils.ts           # 不會創建路由
└── about/
    └── page.tsx           → /about
```

## 🔍 路由優先級

當多個路由可以匹配同一個 URL 時，Next.js 按以下順序優先：

1. 靜態路由：`/blog/hello`
2. 動態路由：`/blog/[slug]`
3. Catch-all 路由：`/blog/[...slug]`

## 💡 實際應用場景

### 部落格路由

```
app/
├── blog/
│   ├── page.tsx              → /blog (列表頁)
│   └── [slug]/
│       ├── page.tsx          → /blog/[slug] (文章頁)
│       └── edit/
│           └── page.tsx      → /blog/[slug]/edit (編輯頁)
```

### 儀表板路由

```
app/
├── dashboard/
│   ├── (overview)/
│   │   └── page.tsx          → /dashboard
│   ├── users/
│   │   ├── page.tsx          → /dashboard/users
│   │   └── [id]/
│   │       └── page.tsx      → /dashboard/users/[id]
│   └── settings/
│       └── page.tsx          → /dashboard/settings
```

## ✅ 練習題

### 🟢 基礎練習
1. 創建 `/products` 和 `/products/electronics` 路由
2. 創建一個動態路由 `/users/[id]`
3. 訪問並測試你創建的路由

### 🟡 中級練習
1. 創建 `/blog/[category]/[slug]` 路由並顯示參數
2. 使用路由組組織 (admin) 和 (public) 路由
3. 創建 catch-all 路由 `/docs/[...slug]`

### 🔴 進階練習
1. 實現一個完整的部落格路由結構（列表、詳情、分類）
2. 使用平行路由創建一個 dashboard 頁面
3. 結合動態路由和佈局創建多層級的應用

## 🔗 相關資源

- [App Router 文檔](https://nextjs.org/docs/app/building-your-application/routing)
- [動態路由](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes)
- [路由組](https://nextjs.org/docs/app/building-your-application/routing/route-groups)

---

**上一步：** [01 - 專案設置](./01-setup.md) | **下一步：** [03 - 頁面與佈局](./03-pages-layouts.md)
