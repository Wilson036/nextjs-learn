export default function ProductPage({ 
  params 
}: { 
  params: { category: string; product: string } 
}) {
  // 模擬產品數據
  const products: Record<string, Record<string, any>> = {
    electronics: {
      laptop: { name: '筆記型電腦', price: 30000, stock: 15 },
      phone: { name: '智慧型手機', price: 15000, stock: 25 },
    },
    clothing: {
      't-shirt': { name: 'T恤', price: 500, stock: 100 },
      jeans: { name: '牛仔褲', price: 1200, stock: 50 },
    },
  }

  const productData = products[params.category]?.[params.product] || {
    name: '未找到產品',
    price: 0,
    stock: 0
  }

  return (
    <div>
      <div className="card">
        <h1>🛍️ 產品詳情</h1>
        <div className="code-block">
          <p>路由: /shop/[category]/[product]</p>
          <p>分類: {params.category}</p>
          <p>產品: {params.product}</p>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <div style={{ 
            width: '150px', 
            height: '150px', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '3rem'
          }}>
            📦
          </div>
          <div style={{ flex: 1 }}>
            <h2>{productData.name}</h2>
            <p style={{ fontSize: '1.5rem', color: '#667eea', fontWeight: 'bold' }}>
              NT$ {productData.price.toLocaleString()}
            </p>
            <p>庫存: {productData.stock} 件</p>
            <button className="btn" style={{ marginTop: '1rem' }}>
              加入購物車
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>📂 路由結構</h3>
        <p>這是一個兩層的動態路由範例：</p>
        <div className="code-block">
          app/shop/[category]/[product]/page.tsx
        </div>
        <ul>
          <li><strong>第一層參數:</strong> category (分類)</li>
          <li><strong>第二層參數:</strong> product (產品)</li>
          <li><strong>URL 格式:</strong> /shop/:category/:product</li>
        </ul>
      </div>

      <div className="card">
        <h3>🎯 實際應用</h3>
        <p>這種路由結構適合：</p>
        <ul>
          <li>電商網站的產品分類</li>
          <li>內容管理系統的層級結構</li>
          <li>文檔網站的目錄組織</li>
        </ul>
      </div>

      <div className="card">
        <h3>💡 探索更多產品</h3>
        <p>試試這些 URL：</p>
        <ul>
          <li>/shop/electronics/laptop</li>
          <li>/shop/electronics/phone</li>
          <li>/shop/clothing/t-shirt</li>
          <li>/shop/clothing/jeans</li>
        </ul>
      </div>
    </div>
  )
}
