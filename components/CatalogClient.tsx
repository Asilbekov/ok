'use client'

import { useMemo, useState } from 'react'
import type { Product } from '@/lib/db'
import { categories } from '@/lib/catalog'
import { ProductCard } from './ProductCard'

export function CatalogClient({ products }: { products: Product[] }) {
  const [category, setCategory] = useState('Все')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const next = products.filter((product) => {
      const byCategory = category === 'Все' || product.category === category
      const byQuery = !q || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(q)
      return byCategory && byQuery
    })
    if (sort === 'price-asc') next.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') next.sort((a, b) => b.price - a.price)
    if (sort === 'name') next.sort((a, b) => a.name.localeCompare(b.name, 'ru'))
    return next
  }, [products, category, query, sort])

  return (
    <>
      <section className="catalog-toolbar" aria-label="Фильтры каталога">
        <div className="category-pills">
          {categories.map((item) => (
            <button key={item} className={category === item ? 'active' : ''} type="button" onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="catalog-controls">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск" aria-label="Поиск по каталогу" />
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Сортировка">
            <option value="default">По умолчанию</option>
            <option value="price-asc">Цена ↑</option>
            <option value="price-desc">Цена ↓</option>
            <option value="name">Название</option>
          </select>
        </div>
      </section>

      <section className="product-grid" aria-label="Товары">
        {filtered.map((product, index) => <ProductCard product={product} index={index} key={product.slug} />)}
      </section>
      {!filtered.length ? <p className="empty-state">Ничего не найдено — попробуйте другой фильтр.</p> : null}
    </>
  )
}
