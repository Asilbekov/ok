import Link from 'next/link'
import { ProductCard } from '@/components/ProductCard'
import { SiteHeader } from '@/components/SiteHeader'
import { getProducts } from '@/lib/db'
import { fallbackProducts } from '@/lib/fallback'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  let products = fallbackProducts
  try {
    products = await getProducts()
  } catch {
    products = fallbackProducts
  }
  const hero = products[0]
  const featured = products.slice(1, 5)

  return (
    <main className="page-shell home-page">
      <SiteHeader />

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <p className="eyebrow">новая коллекция</p>
          <h1>Силуэты, которые говорят тихо</h1>
          <p className="hero-text">Лаконичная капсула в оттенках льна, молока и графита. Чистые линии, спокойные пропорции, ощущение дорогой простоты — как в исходных макетах Siluet.</p>
          <div className="hero-actions">
            <Link href="/catalog" className="primary-button">Смотреть каталог</Link>
            <Link href={`/product/${hero.slug}`} className="text-button">Выбрать образ</Link>
          </div>
        </div>
        <Link href={`/product/${hero.slug}`} className="hero-visual" aria-label={`Открыть ${hero.name}`}>
          <img src={hero.image || '/assets/extracted/1128754061.png'} alt={hero.name} />
        </Link>
      </section>

      <section className="marquee-line" aria-label="Brand statement">
        <span>SILUET</span><span>CAPSULE WARDROBE</span><span>2026</span><span>MINIMAL FORMS</span>
      </section>

      <section className="split-story" id="about">
        <figure>
          <img src="/assets/extracted/7df27eba0d.png" alt="Siluet editorial look" />
        </figure>
        <article>
          <p className="eyebrow">о бренде</p>
          <h2>Ничего лишнего — только форма, ткань и воздух</h2>
          <p>Мы повторили визуальный язык SVG-макетов: широкие поля, тёплый фон, крупные фотографии, тонкая типографика и спокойная сетка каталога.</p>
          <Link href="/catalog" className="outline-button">Все товары</Link>
        </article>
      </section>

      <section className="section-heading" id="new">
        <p className="eyebrow">избранное</p>
        <h2>Новые поступления</h2>
      </section>

      <section className="product-grid featured-grid" aria-label="Избранные товары">
        {featured.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
      </section>

      <section className="bottom-cta">
        <h2>Соберите капсулу без визуального шума</h2>
        <Link href="/catalog" className="primary-button">Перейти в каталог</Link>
      </section>
    </main>
  )
}
