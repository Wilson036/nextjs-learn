export default function Notifications() {
  const notifications = [
    { id: 1, message: '新訂單 #1234 已建立', time: '5 分鐘前', type: 'success' },
    { id: 2, message: '用戶 張三 已註冊', time: '10 分鐘前', type: 'info' },
    { id: 3, message: '系統更新完成', time: '1 小時前', type: 'success' },
    { id: 4, message: '庫存不足警告', time: '2 小時前', type: 'warning' },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return { bg: '#d1fae5', text: '#065f46', icon: '✅' };
      case 'warning':
        return { bg: '#fef3c7', text: '#92400e', icon: '⚠️' };
      case 'info':
        return { bg: '#dbeafe', text: '#1e40af', icon: 'ℹ️' };
      default:
        return { bg: '#f3f4f6', text: '#374151', icon: '📌' };
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' }}>
        通知中心
      </h2>

      <div style={{ marginBottom: '12px' }}>
        {notifications.map(notif => {
          const color = getTypeColor(notif.type);
          return (
            <div
              key={notif.id}
              style={{
                padding: '10px',
                marginBottom: '8px',
                backgroundColor: color.bg,
                borderRadius: '4px',
                fontSize: '14px'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '4px'
              }}>
                <span>{color.icon}</span>
                <span style={{ color: color.text, fontWeight: '500' }}>
                  {notif.message}
                </span>
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280', paddingLeft: '24px' }}>
                {notif.time}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        padding: '8px',
        backgroundColor: '#fef3c7',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        📊 共 <strong>{notifications.length}</strong> 則通知
        <br />
        <strong>💡 提示：</strong> 此區塊不受其他區塊導航影響，永遠顯示所有通知！
      </div>
    </div>
  );
}
