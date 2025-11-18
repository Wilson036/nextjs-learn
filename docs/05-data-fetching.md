# 05 - 數據獲取策略

## 🎯 學習目標

- 理解 SSR、SSG、ISR 的區別和使用場景
- 掌握 Server Components 中的數據獲取
- 學會使用 fetch 和快取策略

## 🔄 數據獲取方法

Next.js 提供多種數據獲取策略，每種都有其最佳使用場景。

### 1. Server Components (預設)

在 Server Components 中，你可以直接使用 `async/await`：

```tsx
// app/posts/page.tsx
async function getPosts() {
  const res = await fetch('https://api.example.com/posts')
  return res.json()
}

export default async function PostsPage() {
  const posts = await getPosts()
  
  return (
    <div>
      {posts.map((post) => (
        <article key={post.id}>
          <h2>{post.title}</h2>
        </article>
      ))}
    </div>
  )
}
```

**特點：**
- ✅ 在服務器端執行
- ✅ 不會增加客戶端 bundle 大小
- ✅ 可以直接訪問資料庫
- ✅ 預設會快取結果

### 2. 靜態生成 (SSG)

在構建時獲取數據：

```tsx
// 預設行為 - 數據在構建時獲取並快取
async function getStaticData() {
  const res = await fetch('https://api.example.com/data')
  return res.json()
}

export default async function StaticPage() {
  const data = await getStaticData()
  return <div>{data.content}</div>
}
```

**使用場景：**
- 📄 部落格文章
- 📰 營銷頁面
- 📚 產品列表
- 🏠 首頁

### 3. 服務器端渲染 (SSR)

每次請求時獲取數據：

```tsx
// 使用 dynamic 強制動態渲染
import { headers } from 'next/headers'

export default async function DynamicPage() {
  // 使用 headers() 會強制動態渲染
  const headersList = headers()
  
  const res = await fetch('https://api.example.com/data', {
    cache: 'no-store' // 不快取
  })
  const data = await res.json()
  
  return <div>{data.content}</div>
}
```

**使用場景：**
- 👤 用戶儀表板
- 🛒 購物車
- 📊 即時數據
- 🔐 個人化內容

### 4. 增量靜態再生 (ISR)

在指定時間間隔後重新生成頁面：

```tsx
async function getProducts() {
  const res = await fetch('https://api.example.com/products', {
    next: { revalidate: 60 } // 60 秒後重新驗證
  })
  return res.json()
}

export default async function ProductsPage() {
  const products = await getProducts()
  
  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  )
}
```

**使用場景：**
- 🛍️ 電商產品
- 📰 新聞網站
- 📈 統計數據
- 🎬 內容目錄

## 📊 快取策略

### fetch() 選項

```tsx
// 1. 強制快取（預設）
fetch('https://api.example.com/data')

// 2. 不快取
fetch('https://api.example.com/data', {
  cache: 'no-store'
})

// 3. 時間基礎重新驗證
fetch('https://api.example.com/data', {
  next: { revalidate: 3600 } // 1 小時
})

// 4. 標籤基礎重新驗證
fetch('https://api.example.com/data', {
  next: { tags: ['posts'] }
})
```

### revalidatePath 和 revalidateTag

```tsx
// app/actions.ts
'use server'

import { revalidatePath, revalidateTag } from 'next/cache'

export async function createPost() {
  // 創建文章後重新驗證
  revalidatePath('/posts')
  // 或使用標籤
  revalidateTag('posts')
}
```

## 🔀 並行數據獲取

### 錯誤方式（串行）

```tsx
// ❌ 慢：依次等待
export default async function Page() {
  const user = await fetchUser()
  const posts = await fetchPosts()
  const comments = await fetchComments()
  
  return <div>...</div>
}
```

### 正確方式（並行）

```tsx
// ✅ 快：同時獲取
export default async function Page() {
  const [user, posts, comments] = await Promise.all([
    fetchUser(),
    fetchPosts(),
    fetchComments()
  ])
  
  return <div>...</div>
}
```

## 🎨 加載狀態

使用 `loading.tsx` 文件：

```tsx
// app/posts/loading.tsx
export default function Loading() {
  return (
    <div>
      <div className="skeleton">載入中...</div>
    </div>
  )
}
```

## ⚠️ 錯誤處理

使用 `error.tsx` 文件：

```tsx
// app/posts/error.tsx
'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div>
      <h2>出錯了！</h2>
      <p>{error.message}</p>
      <button onClick={reset}>重試</button>
    </div>
  )
}
```

## 💡 最佳實踐

### 1. 選擇正確的策略

```tsx
// 靜態內容 → SSG
export default async function BlogPost() {
  const post = await fetchPost()
  return <article>{post.content}</article>
}

// 動態內容 → SSR
export default async function Dashboard() {
  const userData = await fetchUserData()
  return <div>{userData.name}</div>
}

// 半靜態內容 → ISR
export default async function Products() {
  const products = await fetch('...', {
    next: { revalidate: 60 }
  })
  return <div>...</div>
}
```

### 2. 使用 Suspense

```tsx
import { Suspense } from 'react'

export default function Page() {
  return (
    <div>
      <Suspense fallback={<div>載入中...</div>}>
        <AsyncComponent />
      </Suspense>
    </div>
  )
}
```

### 3. 數據預加載

```tsx
// 使用 preload 模式
function preload(id: string) {
  void fetchUser(id) // 不等待，只觸發請求
}

export default function Page({ params }) {
  preload(params.id) // 提前開始獲取
  const user = await fetchUser(params.id)
  return <div>{user.name}</div>
}
```

## 📈 性能優化

### 1. 減少請求瀑布流

```tsx
// ❌ 避免
async function Parent() {
  const data = await fetchData()
  return <Child id={data.id} />
}

async function Child({ id }) {
  const details = await fetchDetails(id)
  return <div>{details}</div>
}

// ✅ 改進
async function Parent() {
  const dataPromise = fetchData()
  return (
    <Suspense fallback="...">
      <Child dataPromise={dataPromise} />
    </Suspense>
  )
}
```

### 2. 使用 generateStaticParams

```tsx
// 預生成動態路由
export async function generateStaticParams() {
  const posts = await fetchPosts()
  
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function Post({ params }) {
  const post = await fetchPost(params.slug)
  return <article>{post.content}</article>
}
```

## ✅ 練習題

### 🟢 基礎練習
1. 創建一個使用 SSG 的部落格列表頁面
2. 實現一個使用 SSR 的用戶儀表板
3. 添加 loading.tsx 顯示加載狀態

### 🟡 中級練習
1. 使用 ISR 創建產品目錄（60秒重新驗證）
2. 實現並行數據獲取
3. 添加錯誤處理（error.tsx）

### 🔴 進階練習
1. 使用 generateStaticParams 預生成動態頁面
2. 實現基於標籤的快取重新驗證
3. 優化數據獲取性能（減少瀑布流）

## 🔗 相關資源

- [數據獲取文檔](https://nextjs.org/docs/app/building-your-application/data-fetching)
- [快取策略](https://nextjs.org/docs/app/building-your-application/caching)
- [Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)

---

**上一步：** [04 - 導航](./04-navigation.md) | **下一步：** [06 - Server vs Client Components](./06-components.md)
