'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Product } from '@/lib/db'

type CartLine = { productId: number; slug: string; name: string; price: number; image?: string | null; quantity: number }

function readCart(): CartLine[] {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(window.localStorage.getItem('siluet-cart') || '[]') } catch { return [] }
}

export function ProductActions({ product }: { product: Product }) {
  const router = useRouter()
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)

  function addToCart(goCheckout = false) {
    const cart = readCart()
    const existing = cart.find((item) => item.productId === product.id)
    const nextCart = existing
      ? cart.map((item) => item.productId === product.id ? { ...item, quantity: item.quantity + qty } : item)
      : [...cart, { productId: product.id, slug: product.slug, name: product.name, price: product.price, image: product.image, quantity: qty }]
    window.localStorage.setItem('siluet-cart', JSON.stringify(nextCart))
    window.localStorage.setItem('siluet-size-' + product.id, size)
    window.dispatchEvent(new CustomEvent('siluet-cart-updated'))
    if (goCheckout) router.push('/checkout')
  }

  return (
    <section className="product-actions" aria-label="Выбор параметров товара">
      <div className="option-group">
        <span>Размер</span>
        <div className="size-list">
          {['XS', 'S', 'M', 'L'].map((item) => (
            <button key={item} type="button" className={size === item ? 'active' : ''} onClick={() => setSize(item)}>{item}</button>
          ))}
        </div>
      </div>
      <div className="option-group qty-group">
        <span>Количество</span>
        <div className="qty-control">
          <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
          <output>{qty}</output>
          <button type="button" onClick={() => setQty(qty + 1)}>+</button>
        </div>
      </div>
      <button className="primary-button" type="button" onClick={() => addToCart(false)}>Добавить в корзину</button>
      <button className="secondary-button" type="button" onClick={() => addToCart(true)}>Купить сейчас</button>
    </section>
  )
}
