'use client';

export default function NotificationsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div style={{
      padding: '20px',
      textAlign: 'center'
    }}>
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>
        ❌
      </div>
      <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', color: '#dc2626' }}>
        通知載入失敗
      </h3>
      <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
        {error.message || '發生未知錯誤'}
      </p>
      <button
        onClick={() => reset()}
        style={{
          padding: '8px 16px',
          backgroundColor: '#f59e0b',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        重試
      </button>
      <div style={{
        marginTop: '12px',
        padding: '8px',
        backgroundColor: '#fee2e2',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        <strong>✨ 注意：</strong> 此錯誤只影響通知區塊，其他區塊正常運作！
      </div>
    </div>
  );
}
