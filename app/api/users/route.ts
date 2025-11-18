import { NextResponse } from 'next/server'

// 模擬用戶數據
const users = [
  { id: 1, name: '張三', email: 'zhang@example.com' },
  { id: 2, name: '李四', email: 'li@example.com' },
  { id: 3, name: '王五', email: 'wang@example.com' },
]

export async function GET() {
  return NextResponse.json({ 
    users,
    total: users.length
  })
}
