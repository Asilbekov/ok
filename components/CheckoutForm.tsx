'use client'

import Link from 'next/link'
import { FormEvent, useEffect, useMemo, useState } from 'react'

type CartItem = {
  productId: number
  slug: string
  name: string
  price: number
  image?: string | null
  quantity: number
}

function readCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(window.localStorage.getItem('siluet-cart') || '[]') } catch { return [] }
}

function writeCart(cart: CartItem[]) {
  window.localStorage.setItem('siluet-cart', JSON.stringify(cart))
  window.dispatchEvent(new CustomEvent('siluet-cart-updated'))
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

  function changeQty(productId: number, delta: number) {
    const next = cart
      .map((item) => item.productId === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)
      .filter((item) => item.quantity > 0)
    setCart(next)
    writeCart(next)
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
      setResult(`Заказ №${data.order.id} создан. Мы свяжемся с вами для подтверждения.`)
      event.currentTarget.reset()
      clearCart()
    } catch (error) {
      setResult(error instanceof Error ? error.message : 'Не удалось оформить заказ')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="checkout-content">
      <div className="checkout-list">
        <h2>Ваш заказ</h2>
        {cart.length ? cart.map((item) => (
          <article className="checkout-item" key={item.productId}>
            <img src={item.image || '/assets/extracted/1128754061.png'} alt="" />
            <div>
              <Link href={`/product/${item.slug}`}>{item.name}</Link>
              <span>{item.price.toLocaleString('ru-RU')} ₽</span>
            </div>
            <div className="mini-qty">
              <button type="button" onClick={() => changeQty(item.productId, -1)}>−</button>
              <output>{item.quantity}</output>
              <button type="button" onClick={() => changeQty(item.productId, 1)}>+</button>
            </div>
          </article>
        )) : <p className="checkout-empty">Корзина пуста. Если отправить форму, будет создан заказ с демо-товаром.</p>}
        <div className="checkout-total"><span>Итого</span><strong>{total.toLocaleString('ru-RU')} ₽</strong></div>
        <button type="button" className="clear-cart-button" onClick={clearCart}>Очистить корзину</button>
      </div>

      <form className="checkout-form" onSubmit={submitOrder}>
        <h2>Оформление</h2>
        <input name="name" placeholder="Ваше имя" required />
        <input name="phone" placeholder="Телефон" required />
        <input name="email" type="email" placeholder="E-mail" />
        <input name="address" placeholder="Адрес доставки" />
        <textarea name="comment" placeholder="Комментарий к заказу" />
        <button type="submit" disabled={loading}>{loading ? 'Сохраняем...' : 'Оформить заказ'}</button>
        <output className="checkout-result">{result}</output>
      </form>
    </section>
  )
}
