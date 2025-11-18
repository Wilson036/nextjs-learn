import React from 'react';

export default function DashboardLayout({
  children,
  stats,
  users,
  notifications,
}: {
  children: React.ReactNode;
  stats: React.ReactNode;
  users: React.ReactNode;
  notifications: React.ReactNode;
}) {
  return (
    <div style={{ padding: '20px' }}>
      {/* 標題和說明 - 固定顯示，不會因路由改變而重新渲染 */}
      <div style={{ marginBottom: '20px' }}>
        <div
          style={{
            padding: "24px",
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            border: "2px dashed #d1d5db",
          }}
        >
          <h1
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              marginBottom: "8px",
            }}
          >
            Dashboard - 平行路由展示
          </h1>
          <p
            style={{
              color: "#6b7280",
              marginBottom: "16px",
            }}
          >
            歡迎來到使用平行路由構建的儀表板！下方的三個區塊分別是獨立的平行路由插槽。
          </p>

          <div
            style={{
              backgroundColor: "white",
              padding: "16px",
              borderRadius: "6px",
              marginBottom: "16px",
            }}
          >
            <h2
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "12px",
              }}
            >
              測試獨立 URL 和獨立導航：
            </h2>

            <div style={{ fontSize: "14px", lineHeight: "1.8" }}>
              <p style={{ marginBottom: "8px" }}>
                <strong>1. 獨立 URL 測試：</strong>
              </p>
              <ul style={{ paddingLeft: "20px", marginBottom: "12px" }}>
                <li>點擊統計區塊中的「查看詳細統計」</li>
                <li>URL 變成 /dashboard/details</li>
                <li>只有統計區塊改變，其他兩個區塊保持不變</li>
                <li>重新整理頁面後仍保持在詳細統計頁面</li>
              </ul>

              <p style={{ marginBottom: "8px" }}>
                <strong>2. 獨立導航測試：</strong>
              </p>
              <ul style={{ paddingLeft: "20px", marginBottom: "12px" }}>
                <li>點擊用戶區塊中的「活躍」或「非活躍」按鈕</li>
                <li>URL 變成 /dashboard/active 或 /dashboard/inactive</li>
                <li>只有用戶區塊的內容改變</li>
                <li>統計和通知區塊完全不受影響</li>
              </ul>

              <p style={{ marginBottom: "8px" }}>
                <strong>3. 組合導航測試：</strong>
              </p>
              <ul style={{ paddingLeft: "20px" }}>
                <li>先點擊統計的「查看詳細統計」</li>
                <li>再點擊用戶的「活躍」</li>
                <li>兩個區塊同時保持各自的狀態！</li>
              </ul>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#fef3c7",
              padding: "12px",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          >
            <strong>關鍵觀察點：</strong>
            <br />
            觀察 URL 的變化和各區塊的獨立性。這就是平行路由的強大之處 -
            每個區塊都像是獨立的「頁面」，但又能共存於同一個佈局中！
          </div>
        </div>
        {children}
      </div>

      {/* 平行路由區塊 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '20px',
        minHeight: '400px'
      }}>
        {/* 統計區塊 */}
        <div style={{
          border: '2px solid #3b82f6',
          borderRadius: '8px',
          padding: '16px',
          backgroundColor: '#eff6ff'
        }}>
          <div style={{
            fontSize: '12px',
            color: '#1e40af',
            marginBottom: '8px',
            fontWeight: 'bold'
          }}>
            📊 STATS SLOT (@stats)
          </div>
          {stats}
        </div>

        {/* 用戶區塊 */}
        <div style={{
          border: '2px solid #10b981',
          borderRadius: '8px',
          padding: '16px',
          backgroundColor: '#ecfdf5'
        }}>
          <div style={{
            fontSize: '12px',
            color: '#065f46',
            marginBottom: '8px',
            fontWeight: 'bold'
          }}>
            👥 USERS SLOT (@users)
          </div>
          {users}
        </div>

        {/* 通知區塊 */}
        <div style={{
          border: '2px solid #f59e0b',
          borderRadius: '8px',
          padding: '16px',
          backgroundColor: '#fffbeb'
        }}>
          <div style={{
            fontSize: '12px',
            color: '#92400e',
            marginBottom: '8px',
            fontWeight: 'bold'
          }}>
            🔔 NOTIFICATIONS SLOT (@notifications)
          </div>
          {notifications}
        </div>
      </div>

      {/* 說明 */}
      <div style={{
        marginTop: '20px',
        padding: '16px',
        backgroundColor: '#f3f4f6',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>💡 平行路由說明：</p>
        <ul style={{ paddingLeft: '20px', margin: 0 }}>
          <li>每個有顏色邊框的區塊都是<strong>獨立的平行路由插槽</strong></li>
          <li>試試點擊各區塊內的連結，觀察 URL 變化和其他區塊是否受影響</li>
          <li>每個區塊都有自己的 loading 和 error 處理</li>
        </ul>
      </div>
    </div>
  );
}
