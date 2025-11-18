# 🚀 快速入門指南

## 第一步：安裝依賴

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

## 第二步：啟動開發伺服器

```bash
npm run dev
```

在瀏覽器中打開 [http://localhost:3000](http://localhost:3000)

## 第三步：開始學習

### 建議的學習順序：

#### Week 1：基礎知識
1. 閱讀 [專案設置](./docs/01-setup.md)
2. 學習 [路由系統](./docs/02-routing.md)
3. 訪問 `/examples/routing` 查看路由範例
4. 完成 `exercises/` 中的基礎練習

#### Week 2：數據處理
1. 閱讀 [數據獲取](./docs/05-data-fetching.md)
2. 訪問 `/examples/data-fetching` 查看範例
3. 實作 SSG、SSR、ISR
4. 完成數據獲取相關練習

#### Week 3：組件開發
1. 理解 Server Components vs Client Components
2. 學習表單處理和 Server Actions
3. 訪問 `/examples/components` 查看範例
4. 完成組件相關練習

#### Week 4：進階功能
1. 圖片優化
2. SEO 和 Metadata
3. 中間件
4. 認證系統

## 📁 項目結構導覽

```
nextjs-learning-repo/
├── app/                    # 應用程式碼
│   ├── (examples)/        # 範例代碼
│   ├── api/               # API 路由
│   ├── layout.tsx         # 根佈局
│   └── page.tsx           # 首頁
├── docs/                  # 學習文檔
│   ├── 01-setup.md
│   ├── 02-routing.md
│   ├── 05-data-fetching.md
│   └── ...
├── exercises/             # 練習題
│   └── README.md
├── components/            # 可重用組件
├── lib/                   # 工具函數
└── public/               # 靜態資源
```

## 🎯 每日學習計劃

### 30 分鐘學習法

**方案 A：晨間學習**
- 08:00-08:15: 閱讀一個文檔章節
- 08:15-08:30: 運行對應範例代碼

**方案 B：晚間實作**
- 20:00-20:20: 完成一個練習
- 20:20-20:30: 回顧和總結

### 週末深度學習（2 小時）
- 1 小時：完成一個完整的功能模塊
- 30 分鐘：閱讀官方文檔深入理解
- 30 分鐘：寫學習筆記和總結

## 💡 學習技巧

### 1. 主動學習
- ✅ 親自動手寫代碼
- ✅ 修改範例代碼看效果
- ✅ 嘗試不同的實現方式
- ❌ 不要只是閱讀不實作

### 2. 問題解決
遇到錯誤時：
1. 仔細閱讀錯誤信息
2. 檢查拼寫和語法
3. 查閱官方文檔
4. 搜索 Stack Overflow
5. 查看 GitHub Issues

### 3. 記錄學習
建議建立學習日誌：
```markdown
# 學習日誌

## 2024-01-01
### 今天學習
- Next.js 路由系統
- 動態路由的實現

### 遇到的問題
- [問題描述]
- [解決方案]

### 心得
[你的心得...]
```

## 🔗 推薦資源

### 官方資源
- [Next.js 文檔](https://nextjs.org/docs)
- [Next.js 學習課程](https://nextjs.org/learn)
- [React 文檔](https://react.dev)

### 社群資源
- [Next.js GitHub](https://github.com/vercel/next.js)
- [Next.js Discord](https://discord.gg/nextjs)
- [Stack Overflow - Next.js Tag](https://stackoverflow.com/questions/tagged/next.js)

### 影片教學
- [Vercel YouTube 頻道](https://www.youtube.com/@VercelHQ)
- [Next.js Conf 演講](https://nextjs.org/conf)

## 🎓 認證目標

完成以下里程碑：
- [ ] 理解 App Router 基礎
- [ ] 掌握路由系統（靜態、動態、catch-all）
- [ ] 熟悉數據獲取策略（SSG、SSR、ISR）
- [ ] 理解 Server/Client Components
- [ ] 實作完整的 CRUD 功能
- [ ] 建立一個完整的專案
- [ ] 部署到 Vercel

## 🤝 獲取幫助

### 遇到問題？
1. 檢查 `docs/` 中的相關文檔
2. 查看 `exercises/` 中的提示
3. 參考 `app/(examples)/` 中的範例代碼
4. 訪問 Next.js 官方文檔

### 回饋與建議
如果你有任何建議或發現錯誤：
- 提交 GitHub Issue
- 提出 Pull Request
- 與社群分享

## 📊 學習進度追蹤

建議使用以下表格追蹤你的進度：

| 主題 | 文檔閱讀 | 範例運行 | 練習完成 | 日期 |
|-----|---------|---------|---------|------|
| 專案設置 | ⬜ | ⬜ | ⬜ | - |
| 路由系統 | ⬜ | ⬜ | ⬜ | - |
| 數據獲取 | ⬜ | ⬜ | ⬜ | - |
| 組件開發 | ⬜ | ⬜ | ⬜ | - |

## 🎉 開始你的學習之旅

準備好了嗎？讓我們開始吧！

```bash
npm run dev
```

訪問 http://localhost:3000 開始學習！

---

**記住：** 最重要的是持續學習和實踐。每天進步一點點，你會驚訝於自己的成長！💪

祝學習愉快！🚀
