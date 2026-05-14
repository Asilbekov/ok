import { redirect } from 'next/navigation'
import { getProducts } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function ProductIndexPage() {
  try {
    const products = await getProducts()
    redirect(`/product/${products[0]?.slug ?? 'linen-midi-dress'}`)
  } catch {
    redirect('/product/linen-midi-dress')
  }
}
