import { Pool } from 'pg'
import { productImages } from './catalog'

export type Product = {
  id: number
  slug: string
  name: string
  category: string
  price: number
  description: string
  image?: string | null
  in_stock: boolean
  created_at?: string
}

export type OrderPayload = {
  name: string
  phone: string
  email?: string
  address?: string
  comment?: string
  items: Array<{ productId: number; quantity: number }>
}

declare global {
  // eslint-disable-next-line no-var
  var siluetPgPool: Pool | undefined
}

const connectionString = process.env.DATABASE_URL

export const pool =
  globalThis.siluetPgPool ??
  new Pool({
    connectionString,
    ssl: connectionString ? { rejectUnauthorized: false } : undefined,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000
  })

if (process.env.NODE_ENV !== 'production') {
  globalThis.siluetPgPool = pool
}

function withProductImage(product: Product, index: number): Product {
  return {
    ...product,
    image: product.image || productImages[index % productImages.length]
  }
}

export async function getProducts(): Promise<Product[]> {
  const { rows } = await pool.query<Product>(
    `SELECT id, slug, name, category, price, description, image, in_stock, created_at
     FROM products
     ORDER BY id ASC`
  )
  return rows.map(withProductImage)
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { rows } = await pool.query<Product>(
    `SELECT id, slug, name, category, price, description, image, in_stock, created_at
     FROM products
     WHERE slug = $1
     LIMIT 1`,
    [slug]
  )
  if (!rows[0]) return null
  const indexResult = await pool.query<{ rn: number }>(
    `SELECT rn::int FROM (
       SELECT slug, ROW_NUMBER() OVER (ORDER BY id ASC) - 1 AS rn
       FROM products
     ) ranked WHERE slug = $1`,
    [slug]
  )
  return withProductImage(rows[0], indexResult.rows[0]?.rn ?? 0)
}

export async function createOrder(payload: OrderPayload) {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const orderResult = await client.query(
      `INSERT INTO orders (customer_name, phone, email, address, comment, status)
       VALUES ($1, $2, $3, $4, $5, 'new')
       RETURNING id, created_at`,
      [payload.name, payload.phone, payload.email ?? '', payload.address ?? '', payload.comment ?? '']
    )

    for (const item of payload.items) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, quantity)
         VALUES ($1, $2, $3)`,
        [orderResult.rows[0].id, item.productId, item.quantity]
      )
    }

    await client.query('COMMIT')
    return orderResult.rows[0]
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}
