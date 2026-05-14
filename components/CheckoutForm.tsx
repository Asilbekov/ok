'use client'

import { FormEvent, useEffect, useMemo, useState } from 'react'

type CartItem = {
  productId: number
  slug: string
  name: string
  price: number
  quantity: number
}

function readCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(window.localStorage.getItem('siluet-cart') || '[]')
  } catch {
    return []
  }
}

export function CheckoutForm() {
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    const update = () => setCart(readCart())
    update()
    window.addEventListener('storage', update)
    window.addEventListener('siluet-cart-updated', update)
    return () => {
      window.removeEventListener('storage', update)
      window.removeEventListener('siluet-cart-updated', update)
    }
  }, [])

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart])

  function clearCart() {
    window.localStorage.removeItem('siluet-cart')
    setCart([])
    window.dispatchEvent(new CustomEvent('siluet-cart-updated'))
  }

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setResult('')
    const form = new FormData(event.currentTarget)
    const activeCart = cart.length ? cart : [{ productId: 1, slug: 'linen-midi-dress', name: 'Льняное платье миди', price: 12900, quantity: 1 }]

    const payload = {
      name: String(form.get('name') || ''),
      phone: String(form.get('phone') || ''),
      email: String(form.get('email') || ''),
      address: String(form.get('address') || ''),
      comment: String(form.get('comment') || ''),
      items: activeCart.map((item) => ({ productId: item.productId, quantity: item.quantity }))
    }

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data?.error || 'Ошибка заказа')
      setResult(`Заказ №${data.order.id} сохранён в PostgreSQL Neon.`)
      event.currentTarget.reset()
      clearCart()
    } catch (error) {
      setResult(error instanceof Error ? error.message : 'Не удалось оформить заказ')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="checkout-form" onSubmit={submitOrder}>
      <input name="name" placeholder="Ваше имя" required />
      <input name="phone" placeholder="Телефон" required />
      <input name="email" type="email" placeholder="E-mail" />
      <input name="address" placeholder="Адрес доставки" />
      <textarea name="comment" placeholder="Комментарий к заказу" />
      <input type="hidden" name="cart" value={JSON.stringify(cart)} readOnly />
      <button type="submit" disabled={loading}>{loading ? 'Сохраняем...' : 'Оформить заказ'}</button>
      <button type="button" className="clear-cart-button" onClick={clearCart}>Очистить корзину</button>
      <output className="checkout-result">
        {cart.length ? `В корзине: ${cart.length} поз., сумма ${total.toLocaleString('ru-RU')} ₽. ` : 'Корзина пуста, будет оформлен демо-товар. '}
        {result}
      </output>
    </form>
  )
}
