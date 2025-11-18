import Link from 'next/link';

export default function StatsOverview() {
  return (
    <div>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' }}>
        統計總覽
      </h2>

      <div style={{ marginBottom: '16px' }}>
        <div style={{ marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>今日訪客：</span>
          <strong> 1,234</strong>
        </div>
        <div style={{ marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>總銷售額：</span>
          <strong> $56,789</strong>
        </div>
        <div style={{ marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>轉換率：</span>
          <strong> 3.2%</strong>
        </div>
      </div>

      {/* 獨立導航 - 展示獨立 URL */}
      <Link
        href="/dashboard/details"
        style={{
          display: 'inline-block',
          padding: '8px 16px',
          backgroundColor: '#3b82f6',
          color: 'white',
          borderRadius: '6px',
          textDecoration: 'none',
          fontSize: '14px'
        }}
      >
        查看詳細統計 →
      </Link>

      <div style={{
        marginTop: '12px',
        padding: '8px',
        backgroundColor: '#dbeafe',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        📍 當前路由：<code>/dashboard</code>
      </div>
    </div>
  );
}
