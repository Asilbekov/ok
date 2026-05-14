'use client'

import { useRouter } from 'next/navigation'
import type { Product } from '@/lib/db'

type Props = {
  product: Product
}

function readCart(): Array<{ productId: number; slug: string; name: string; price: number; quantity: number }> {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(window.localStorage.getItem('siluet-cart') || '[]')
  } catch {
    return []
  }
}

export function ProductActions({ product }: Props) {
  const router = useRouter()

  function addToCart() {
    const cart = readCart()
    const existing = cart.find((item) => item.productId === product.id)
    const nextCart = existing
      ? cart.map((item) => (item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      : [...cart, { productId: product.id, slug: product.slug, name: product.name, price: product.price, quantity: 1 }]

    window.localStorage.setItem('siluet-cart', JSON.stringify(nextCart))
    window.dispatchEvent(new CustomEvent('siluet-cart-updated'))
    router.push('/checkout')
  }

  return (
    <button
      type="button"
      className="hotspot action-hotspot add-to-cart-hotspot"
      aria-label={`Добавить в корзину: ${product.name}`}
      title={`Добавить в корзину: ${product.name}`}
      onClick={addToCart}
    >
      Добавить в корзину
    </button>
  )
}
