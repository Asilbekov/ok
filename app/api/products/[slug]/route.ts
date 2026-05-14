import { NextResponse } from 'next/server'
import { getProductBySlug } from '@/lib/db'

export const dynamic = 'force-dynamic'

type Context = {
  params: Promise<{ slug: string }>
}

export async function GET(_request: Request, context: Context) {
  try {
    const { slug } = await context.params
    const product = await getProductBySlug(slug)
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    return NextResponse.json({ product })
  } catch {
    return NextResponse.json({ error: 'Database is unavailable' }, { status: 500 })
  }
}
