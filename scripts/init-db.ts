import 'dotenv/config'
import { config } from 'dotenv'

config({ path: '.env.local' })

import { pool } from '../lib/db'

const products = [
  ['linen-midi-dress', 'Льняное платье миди', 'Платья', 12900, 'Лаконичное платье силуэта midi из натурального льна.'],
  ['silk-top-cream', 'Шёлковый топ Cream', 'Топы', 6900, 'Минималистичный топ с мягкой линией плеча.'],
  ['wide-trousers-black', 'Широкие брюки Black', 'Брюки', 9800, 'Высокая посадка, струящаяся ткань, чистая архитектура образа.'],
  ['oversize-blazer-sand', 'Жакет Oversize Sand', 'Жакеты', 18900, 'Свободный жакет песочного оттенка для капсульного гардероба.'],
  ['knit-cardigan-milk', 'Кардиган Milk', 'Трикотаж', 11200, 'Мягкий фактурный кардиган с аккуратной фурнитурой.'],
  ['minimal-skirt-stone', 'Юбка Minimal Stone', 'Юбки', 7900, 'Прямая юбка спокойного оттенка с идеальной посадкой.'],
  ['cotton-shirt-white', 'Рубашка Cotton White', 'Рубашки', 8500, 'Белая хлопковая рубашка с чистой линией кроя.'],
  ['wool-coat-graphite', 'Пальто Wool Graphite', 'Верхняя одежда', 24900, 'Тёплое пальто графитового цвета с выразительным силуэтом.']
]

async function main() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price INTEGER NOT NULL,
      description TEXT NOT NULL,
      image TEXT,
      in_stock BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      address TEXT,
      comment TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id SERIAL PRIMARY KEY,
      order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id),
      quantity INTEGER NOT NULL DEFAULT 1
    );
  `)

  for (const [slug, name, category, price, description] of products) {
    await pool.query(
      `INSERT INTO products (slug, name, category, price, description)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (slug) DO UPDATE SET
        name = EXCLUDED.name,
        category = EXCLUDED.category,
        price = EXCLUDED.price,
        description = EXCLUDED.description`,
      [slug, name, category, price, description]
    )
  }

  const count = await pool.query('SELECT COUNT(*)::int AS count FROM products')
  console.log(`Database is ready. Products: ${count.rows[0].count}`)
  await pool.end()
}

main().catch(async (error) => {
  console.error(error)
  await pool.end()
  process.exit(1)
})
