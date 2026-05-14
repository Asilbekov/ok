import { CatalogClient } from '@/components/CatalogClient'
import { SiteHeader } from '@/components/SiteHeader'
import { getProducts } from '@/lib/db'
import { fallbackProducts } from '@/lib/fallback'

export const dynamic = 'force-dynamic'

export default async function CatalogPage() {
  let products = fallbackProducts
  try {
    products = await getProducts()
  } catch {
    products = fallbackProducts
  }

  return (
    <main className="page-shell catalog-page">
      <SiteHeader />
      <header className="catalog-hero">
        <p className="eyebrow">каталог</p>
        <h1>Все товары</h1>
        <p>Полноценная HTML-страница каталога: фильтрация, поиск, сортировка и переходы в карточки товаров. Визуальная сетка повторяет спокойный fashion-каталог из SVG.</p>
      </header>
      <CatalogClient products={products} />
    </main>
  )
}
