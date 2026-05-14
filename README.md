# Siluet Catalog Next.js

## Project Overview
- **Name**: Siluet Catalog Next.js
- **Goal**: Полноценный Next.js fashion e-commerce сайт, визуально максимально близкий к предоставленным SVG-макетам Siluet, но реализованный настоящими HTML/CSS секциями, карточками, формами и API.
- **Main Features**:
  - Реальная HTML/CSS вёрстка вместо SVG overlay: header, hero, editorial block, catalog grid, product page, checkout.
  - Изображения извлечены из SVG-макетов и используются как настоящие product/editorial assets.
  - Каталог товаров связан с PostgreSQL Neon.
  - Поиск, фильтры по категориям и сортировка работают на клиенте.
  - Карточка товара поддерживает выбор размера, количество, добавление в корзину и быстрый checkout.
  - Корзина хранится в localStorage и синхронизируется со счётчиком.
  - Форма оформления заказа сохраняет заказ в PostgreSQL Neon через Next.js API route.

## Completed Features
- Главная страница: `/`
- Каталог: `/catalog`
- Страница товара: `/product` и `/product/[slug]`
- Оформление заказа: `/checkout`
- API товаров: `GET /api/products`
- API одного товара: `GET /api/products/[slug]`
- API заказов: `POST /api/orders`
- Интерактивная корзина: добавление товара, количество, счётчик, очистка корзины, заказ выбранных товаров
- Таблицы PostgreSQL: `products`, `orders`, `order_items`
- Seed-данные товаров в Neon PostgreSQL

## Functional Entry URIs
- `GET /` — полноценная HTML/CSS главная страница Siluet.
- `GET /catalog` — каталог с поиском, категориями, сортировкой и карточками товаров.
- `GET /product` — редирект на первый товар из БД.
- `GET /product/{slug}` — карточка товара с данными из PostgreSQL.
- `GET /checkout` — корзина и оформление заказа.
- `GET /api/products` — JSON список товаров.
- `GET /api/products/{slug}` — JSON одного товара.
- `POST /api/orders` — создание заказа.

Example order payload:
```json
{
  "name": "Client",
  "phone": "+79990000000",
  "email": "client@example.com",
  "address": "Delivery address",
  "comment": "Comment",
  "items": [{ "productId": 1, "quantity": 1 }]
}
```

## Data Architecture
- **Database**: Neon PostgreSQL
- **Connection**: `DATABASE_URL` from environment variables (`.env.local` for local development; not committed)
- **Tables**:
  - `products`: product catalog
  - `orders`: customer order header
  - `order_items`: products inside an order
- **Assets**:
  - Original SVG references: `public/designs/`
  - Extracted product/editorial images: `public/assets/extracted/`

## User Guide
1. Open `/` to see the main Siluet landing page.
2. Go to `/catalog` and use category filters, search, and sorting.
3. Open any product card.
4. Choose size/quantity and add product to cart or buy immediately.
5. Open `/checkout`, adjust quantity, fill the form, and submit order.
6. Order is saved in PostgreSQL Neon.

## Local Development
```bash
npm install
npm run db:init
npm run build
npm run start
```

PM2 sandbox run:
```bash
pm2 start ecosystem.config.cjs
```

## Deployment / Runtime Status
- **Runtime**: Next.js Node runtime
- **Database**: Neon PostgreSQL
- **Local sandbox URL**: available after PM2 start on port 3000
- **Status**: Build passed, PM2 run passed, API/products and API/orders tested
- **Last Updated**: 2026-05-14

## Recommended Next Steps
- Fine-tune exact typography/spacing after browser pixel QA against the SVG files.
- Add admin panel for editing products/orders.
- Add payment provider integration if needed.
- Add production hosting env variables before deployment.
