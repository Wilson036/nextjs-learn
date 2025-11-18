/** @type {import('next').NextConfig} */
const nextConfig = {
  // 啟用嚴格模式
  reactStrictMode: true,
  
  // 圖片域名配置
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
  },
  
  // 實驗性功能
  experimental: {
    // serverActions: true, // Next.js 14+ 默認啟用
  },
}

module.exports = nextConfig
