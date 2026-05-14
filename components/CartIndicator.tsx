'use client'

import { useEffect, useState } from 'react'

function getCount() {
  if (typeof window === 'undefined') return 0
  try {
    const cart = JSON.parse(window.localStorage.getItem('siluet-cart') || '[]') as Array<{ quantity?: number }>
    return cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
  } catch {
    return 0
  }
}

export function CartIndicator() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const update = () => setCount(getCount())
    update()
    window.addEventListener('storage', update)
    window.addEventListener('siluet-cart-updated', update)
    return () => {
      window.removeEventListener('storage', update)
      window.removeEventListener('siluet-cart-updated', update)
    }
  }, [])

  return <span className="cart-counter" aria-label={`В корзине ${count} товаров`}>{count}</span>
}
