import { CheckoutForm } from '@/components/CheckoutForm'
import { SiteHeader } from '@/components/SiteHeader'

export default function CheckoutPage() {
  return (
    <main className="page-shell checkout-page">
      <SiteHeader />
      <header className="catalog-hero checkout-hero">
        <p className="eyebrow">checkout</p>
        <h1>Оформление заказа</h1>
        <p>Проверьте корзину, оставьте контакты — заказ сохранится в PostgreSQL Neon через Next.js API.</p>
      </header>
      <CheckoutForm />
    </main>
  )
}
