import Link from 'next/link'
import type { Product } from '@/lib/db'

const money = new Intl.NumberFormat('ru-RU')

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <article className={`product-card product-card-${(index % 4) + 1}`}>
      <Link href={`/product/${product.slug}`} className="product-image-link" aria-label={`Открыть ${product.name}`}>
        <img src={product.image || '/assets/extracted/1128754061.png'} alt={product.name} className="product-image" />
      </Link>
      <div className="product-card-meta">
        <Link href={`/product/${product.slug}`} className="product-name">{product.name}</Link>
        <p>{product.category}</p>
        <strong>{money.format(product.price)} ₽</strong>
      </div>
    </article>
  )
}
