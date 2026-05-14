import { CartIndicator } from '@/components/CartIndicator'
import { DesignFrame } from '@/components/DesignFrame'
import { getProducts } from '@/lib/db'
import { fallbackProducts } from '@/lib/fallback'

export const dynamic = 'force-dynamic'

export default async function CatalogPage() {
  let products = fallbackProducts
  let dbStatus = 'Каталог открыт. Данные товаров загружаются из PostgreSQL Neon.'
  try {
    products = await getProducts()
    dbStatus = `Каталог открыт. PostgreSQL Neon активен: ${products.length} товаров в базе.`
  } catch (error) {
    dbStatus = 'Каталог открыт. Временно показан локальный fallback, проверьте DATABASE_URL/Neon.'
  }

  return (
    <DesignFrame
      src="/designs/catalog.svg"
      width={1920}
      height={2653}
      alt="Все товары Siluet"
      status={dbStatus}
      hotspots={[
        { href: '/', label: 'На главную', left: 7.2, top: 4.4, width: 9.2, height: 1.8 },
        { href: `/product/${products[0]?.slug ?? 'linen-midi-dress'}`, label: 'Открыть первый товар', left: 25.0, top: 17.2, width: 16.0, height: 14.4 },
        { href: `/product/${products[1]?.slug ?? 'silk-top-cream'}`, label: 'Открыть второй товар', left: 42.0, top: 17.2, width: 16.0, height: 14.4 },
        { href: `/product/${products[2]?.slug ?? 'wide-trousers-black'}`, label: 'Открыть третий товар', left: 59.1, top: 17.2, width: 16.0, height: 14.4 },
        { href: '/checkout', label: 'Оформить заказ', left: 76.0, top: 4.4, width: 10.0, height: 1.8 },
        { href: `/product/${products[3]?.slug ?? 'oversize-blazer-sand'}`, label: 'Открыть четвёртый товар', left: 25.0, top: 37.2, width: 16.0, height: 14.4 },
        { href: `/product/${products[4]?.slug ?? 'knit-cardigan-milk'}`, label: 'Открыть пятый товар', left: 42.0, top: 37.2, width: 16.0, height: 14.4 },
        { href: `/product/${products[5]?.slug ?? 'minimal-skirt-stone'}`, label: 'Открыть шестой товар', left: 59.1, top: 37.2, width: 16.0, height: 14.4 }
      ]}
    >
      <CartIndicator />
    </DesignFrame>
  )
}
