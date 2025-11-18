import Link from 'next/link';

export default function InactiveUsers() {
  const inactiveUsers = [
    { id: 3, name: '王五', lastActive: '7 天前' },
  ];

  return (
    <div>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' }}>
        非活躍用戶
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
            backgroundColor: '#d1d5db',
            color: '#374151',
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
            backgroundColor: '#ef4444',
            color: 'white',
            borderRadius: '4px',
            textDecoration: 'none'
          }}
        >
          非活躍
        </Link>
      </div>

      {/* 非活躍用戶列表 */}
      <div style={{ marginBottom: '12px' }}>
        {inactiveUsers.map(user => (
          <div
            key={user.id}
            style={{
              padding: '8px',
              marginBottom: '6px',
              backgroundColor: 'white',
              borderRadius: '4px',
              border: '1px solid #ef4444',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span>
              <strong>{user.name}</strong>
              <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: '8px' }}>
                ⚫ 離線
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
        backgroundColor: '#fee2e2',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        📊 顯示：<strong>{inactiveUsers.length} 位非活躍用戶</strong>
        <br />
        <strong>✨ 獨立導航：</strong> 統計區塊和通知區塊保持不變！
      </div>
    </div>
  );
}
