export default function UserProfile({ 
  params 
}: { 
  params: { id: string } 
}) {
  // 模擬用戶數據
  const mockUsers: Record<string, { name: string; email: string; role: string }> = {
    '123': { name: '張三', email: 'zhang@example.com', role: '開發者' },
    '456': { name: '李四', email: 'li@example.com', role: '設計師' },
    '789': { name: '王五', email: 'wang@example.com', role: '產品經理' },
  }

  const user = mockUsers[params.id] || {
    name: '未知用戶',
    email: 'unknown@example.com',
    role: '訪客'
  }

  return (
    <div>
      <div className="card">
        <h1>👤 用戶資料</h1>
        <div className="code-block">
          <p>路由: /users/[id]</p>
          <p>當前 ID: {params.id}</p>
        </div>
      </div>

      <div className="card">
        <h2>用戶信息</h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div>
            <strong>ID:</strong> {params.id}
          </div>
          <div>
            <strong>姓名:</strong> {user.name}
          </div>
          <div>
            <strong>郵箱:</strong> {user.email}
          </div>
          <div>
            <strong>角色:</strong> {user.role}
          </div>
        </div>
      </div>

      <div className="card">
        <h3>🔍 技術說明</h3>
        <ul>
          <li>使用 <code>[id]</code> 創建動態路由</li>
          <li>通過 <code>params.id</code> 獲取 URL 參數</li>
          <li>可以根據 ID 從資料庫查詢用戶資料</li>
          <li>支持 SEO 友好的 URL 結構</li>
        </ul>
      </div>

      <div className="card">
        <h3>💡 試試其他用戶 ID</h3>
        <p>修改 URL 中的 ID 查看不同用戶：</p>
        <ul>
          <li>/users/123 - 張三</li>
          <li>/users/456 - 李四</li>
          <li>/users/789 - 王五</li>
          <li>/users/999 - 未知用戶</li>
        </ul>
      </div>
    </div>
  )
}
