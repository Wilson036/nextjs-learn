import Link from 'next/link';

export default function AllUsers() {
  const users = [
    { id: 1, name: '張三', status: 'active' },
    { id: 2, name: '李四', status: 'active' },
    { id: 3, name: '王五', status: 'inactive' },
    { id: 4, name: '趙六', status: 'active' },
  ];

  return (
    <div>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' }}>
        所有用戶
      </h2>

      {/* 導航選單 - 展示獨立導航 */}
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
            backgroundColor: '#10b981',
            color: 'white',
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
            backgroundColor: '#d1d5db',
            color: '#374151',
            borderRadius: '4px',
            textDecoration: 'none'
          }}
        >
          非活躍
        </Link>
      </div>

      {/* 用戶列表 */}
      <div style={{ marginBottom: '12px' }}>
        {users.map(user => (
          <div
            key={user.id}
            style={{
              padding: '8px',
              marginBottom: '6px',
              backgroundColor: 'white',
              borderRadius: '4px',
              border: '1px solid #e5e7eb',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span>{user.name}</span>
            <span style={{
              fontSize: '12px',
              padding: '2px 8px',
              borderRadius: '12px',
              backgroundColor: user.status === 'active' ? '#d1fae5' : '#fee2e2',
              color: user.status === 'active' ? '#065f46' : '#991b1b'
            }}>
              {user.status === 'active' ? '活躍' : '非活躍'}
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
        📊 顯示：<strong>全部 {users.length} 位用戶</strong>
      </div>
    </div>
  );
}
