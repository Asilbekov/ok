import { NextResponse } from 'next/server'
import { createOrder, type OrderPayload } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as OrderPayload
    if (!payload.name || !payload.phone || !Array.isArray(payload.items) || payload.items.length === 0) {
      return NextResponse.json({ error: 'Заполните имя, телефон и товары заказа' }, { status: 400 })
    }
    const order = await createOrder(payload)
    return NextResponse.json({ ok: true, order })
  } catch (error) {
    return NextResponse.json({ error: 'Не удалось сохранить заказ в базе данных' }, { status: 500 })
  }
}
