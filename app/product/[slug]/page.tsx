import { CartIndicator } from '@/components/CartIndicator'
import { DesignFrame } from '@/components/DesignFrame'
import { ProductActions } from '@/components/ProductActions'
import { getProductBySlug } from '@/lib/db'
import { fallbackProducts } from '@/lib/fallback'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
}

const money = new Intl.NumberFormat('ru-RU')

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  let product = fallbackProducts.find((item) => item.slug === slug) ?? fallbackProducts[0]
  let dbStatus = 'Карточка товара открыта. Используется PostgreSQL Neon.'
  try {
    product = (await getProductBySlug(slug)) ?? product
    dbStatus = `Товар загружен из Neon PostgreSQL: ${product.name}.`
  } catch {
    dbStatus = 'Карточка открыта. Временно показан fallback, проверьте соединение с БД.'
  }

  return (
    <DesignFrame
      src="/designs/product.svg"
      width={1920}
      height={2680}
      alt={`Страница товара Siluet — ${product.name}`}
      status={dbStatus}
      hotspots={[
        { href: '/', label: 'На главную', left: 7.2, top: 4.4, width: 9.2, height: 1.7 },
        { href: '/catalog', label: 'Все товары', left: 16.9, top: 4.4, width: 9.2, height: 1.7 },
        { href: '/checkout', label: 'Оформить заказ', left: 52.0, top: 43.4, width: 23.4, height: 3.2 },
        { href: '/checkout', label: 'Корзина', left: 75.9, top: 4.4, width: 8.8, height: 1.7 }
      ]}
    >
      <article className="product-data-panel" aria-live="polite">
        <h1>{product.name}</h1>
        <p>{product.category}</p>
        <p>{product.description}</p>
        <strong>{money.format(product.price)} ₽</strong>
      </article>
      <ProductActions product={product} />
      <CartIndicator />
    </DesignFrame>
  )
}
