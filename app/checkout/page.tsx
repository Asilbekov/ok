import { CartIndicator } from '@/components/CartIndicator'
import { CheckoutForm } from '@/components/CheckoutForm'
import { DesignFrame } from '@/components/DesignFrame'

export default function CheckoutPage() {
  return (
    <DesignFrame
      src="/designs/checkout.svg"
      width={1920}
      height={1438}
      alt="Оформление заказа Siluet"
      status="Форма заказа работает через API /api/orders и сохраняет заказ в PostgreSQL Neon."
      hotspots={[
        { href: '/', label: 'На главную', left: 7.2, top: 8.1, width: 9.2, height: 3.0 },
        { href: '/catalog', label: 'Вернуться в каталог', left: 16.8, top: 8.1, width: 10.4, height: 3.0 }
      ]}
    >
      <section className="checkout-layer" aria-label="Форма оформления заказа">
        <CheckoutForm />
        <CartIndicator />
      </section>
    </DesignFrame>
  )
}
