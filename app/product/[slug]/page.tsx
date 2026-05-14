import Link from 'next/link'
import { ProductActions } from '@/components/ProductActions'
import { ProductCard } from '@/components/ProductCard'
import { SiteHeader } from '@/components/SiteHeader'
import { getProductBySlug, getProducts } from '@/lib/db'
import { fallbackProducts } from '@/lib/fallback'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }
const money = new Intl.NumberFormat('ru-RU')

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  let products = fallbackProducts
  let product = fallbackProducts.find((item) => item.slug === slug) ?? fallbackProducts[0]
  try {
    products = await getProducts()
    product = (await getProductBySlug(slug)) ?? product
  } catch {
    products = fallbackProducts
  }
  const related = products.filter((item) => item.slug !== product.slug).slice(0, 4)

  return (
    <main className="page-shell product-page">
      <SiteHeader />
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link href="/">Главная</Link><span>/</span><Link href="/catalog">Каталог</Link><span>/</span><span>{product.name}</span>
      </nav>
      <section className="product-detail">
        <aside className="product-gallery">
          <img className="product-main-image" src={product.image || '/assets/extracted/1128754061.png'} alt={product.name} />
          <div className="thumb-row">
            {related.slice(0, 3).map((item) => <img key={item.slug} src={item.image || ''} alt="" />)}
          </div>
        </aside>
        <article className="product-info-panel">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-description">{product.description}</p>
          <strong className="product-price">{money.format(product.price)} ₽</strong>
          <ProductActions product={product} />
          <dl className="product-notes">
            <div><dt>Состав</dt><dd>натуральные ткани, мягкая фактура</dd></div>
            <div><dt>Доставка</dt><dd>курьером или самовывозом после подтверждения</dd></div>
            <div><dt>Посадка</dt><dd>свободная, как в editorial-съёмке Siluet</dd></div>
          </dl>
        </article>
      </section>
      <section className="section-heading">
        <p className="eyebrow">похожие товары</p>
        <h2>Соберите образ</h2>
      </section>
      <section className="product-grid related-grid">
        {related.map((item, index) => <ProductCard key={item.slug} product={item} index={index} />)}
      </section>
    </main>
  )
}
