import { NextResponse } from 'next/server'
import { getProducts } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const products = await getProducts()
    return NextResponse.json({ products })
  } catch (error) {
    return NextResponse.json({ error: 'Database is unavailable' }, { status: 500 })
  }
}
