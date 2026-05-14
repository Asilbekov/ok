import { config } from 'dotenv'

config({ path: '.env.local' })

async function main() {
  const { pool } = await import('../lib/db')
  const { fallbackProducts } = await import('../lib/fallback')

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

  for (const product of fallbackProducts) {
    await pool.query(
      `INSERT INTO products (slug, name, category, price, description, image, in_stock)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (slug) DO UPDATE SET
        name = EXCLUDED.name,
        category = EXCLUDED.category,
        price = EXCLUDED.price,
        description = EXCLUDED.description,
        image = EXCLUDED.image,
        in_stock = EXCLUDED.in_stock`,
      [product.slug, product.name, product.category, product.price, product.description, product.image, product.in_stock]
    )
  }

  const count = await pool.query('SELECT COUNT(*)::int AS count FROM products')
  console.log(`Database is ready. Products: ${count.rows[0].count}`)
  await pool.end()
}

main().catch(async (error) => {
  console.error(error)
  process.exit(1)
})
