import Link from 'next/link';

export default function ActiveUsers() {
  const activeUsers = [
    { id: 1, name: '張三', lastActive: '2 分鐘前' },
    { id: 2, name: '李四', lastActive: '15 分鐘前' },
    { id: 4, name: '趙六', lastActive: '1 小時前' },
  ];

  return (
    <div>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' }}>
        活躍用戶
      </h2>

      {/* 導航選單 */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '16px',
        fontSize: '14px'
      }}>
        <Link
          href="/dashboard"
          style={{
            padding: '6px 12px',
            backgroundColor: '#d1d5db',
            color: '#374151',
            borderRadius: '4px',
            textDecoration: 'none'
          }}
        >
          全部
        </Link>
        <Link
          href="/dashboard/active"
          style={{
            padding: '6px 12px',
            backgroundColor: '#10b981',
            color: 'white',
            borderRadius: '4px',
            textDecoration: 'none'
          }}
        >
          活躍
        </Link>
        <Link
          href="/dashboard/inactive"
          style={{
            padding: '6px 12px',
            backgroundColor: '#d1d5db',
            color: '#374151',
            borderRadius: '4px',
            textDecoration: 'none'
          }}
        >
          非活躍
        </Link>
      </div>

      {/* 活躍用戶列表 */}
      <div style={{ marginBottom: '12px' }}>
        {activeUsers.map(user => (
          <div
            key={user.id}
            style={{
              padding: '8px',
              marginBottom: '6px',
              backgroundColor: 'white',
              borderRadius: '4px',
              border: '1px solid #10b981',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span>
              <strong>{user.name}</strong>
              <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: '8px' }}>
                🟢 在線
              </span>
            </span>
            <span style={{ fontSize: '12px', color: '#6b7280' }}>
              {user.lastActive}
            </span>
          </div>
        ))}
      </div>

      <div style={{
        padding: '8px',
        backgroundColor: '#d1fae5',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        📊 顯示：<strong>{activeUsers.length} 位活躍用戶</strong>
        <br />
        <strong>✨ 獨立導航：</strong> 統計區塊和通知區塊保持不變！
      </div>
    </div>
  );
}
