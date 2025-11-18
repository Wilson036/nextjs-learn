import Link from 'next/link';

export default function StatsDetails() {
  return (
    <div>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' }}>
        詳細統計
      </h2>

      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>
          過去 30 天數據
        </h3>
        <div style={{ marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>平均訪客：</span>
          <strong> 1,156 / 天</strong>
        </div>
        <div style={{ marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>總收入：</span>
          <strong> $1,234,567</strong>
        </div>
        <div style={{ marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>成長率：</span>
          <strong style={{ color: '#10b981' }}> +15.3%</strong>
        </div>
        <div style={{ marginBottom: '8px' }}>
          <span style={{ color: '#6b7280' }}>客單價：</span>
          <strong> $89.50</strong>
        </div>
      </div>

      {/* 獨立導航 - 返回總覽 */}
      <Link
        href="/dashboard"
        style={{
          display: 'inline-block',
          padding: '8px 16px',
          backgroundColor: '#6b7280',
          color: 'white',
          borderRadius: '6px',
          textDecoration: 'none',
          fontSize: '14px'
        }}
      >
        ← 返回總覽
      </Link>

      <div style={{
        marginTop: '12px',
        padding: '8px',
        backgroundColor: '#dbeafe',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        📍 當前路由：<code>/dashboard/details</code>
        <br />
        <strong>✨ 注意：</strong> 只有統計區塊改變了，其他區塊保持不變！
      </div>
    </div>
  );
}
