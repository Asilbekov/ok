import Link from 'next/link'
import { CartIndicator } from './CartIndicator'

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Siluet home">SILUET</Link>
      <nav className="main-nav" aria-label="Основная навигация">
        <Link href="/catalog">Каталог</Link>
        <Link href="/#new">Новинки</Link>
        <Link href="/#about">О бренде</Link>
        <Link href="/checkout">Корзина</Link>
      </nav>
      <Link href="/checkout" className="header-cart" aria-label="Перейти в корзину">
        <span>Cart</span>
        <CartIndicator />
      </Link>
    </header>
  )
}
