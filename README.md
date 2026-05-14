# Siluet Catalog Next.js

## Project Overview
- **Name**: Siluet Catalog Next.js
- **Goal**: Перенести дизайн из предоставленного ZIP-файла максимально один-в-один в рабочий Next.js сайт.
- **Main Features**:
  - SVG-макеты из ZIP подключены напрямую как визуальная основа страниц, чтобы сохранить дизайн без перерисовки и искажений.
  - Кликабельная навигация поверх оригинальных SVG-макетов.
  - Каталог товаров и карточка товара связаны с PostgreSQL Neon.
  - Форма оформления заказа сохраняет заказ в PostgreSQL Neon через API route.
  - Клиентская корзина работает через localStorage и невидимые/минимальные overlay-controls поверх SVG.

## Completed Features
- Главная страница: `/`
- Каталог: `/catalog`
- Страница товара: `/product` и `/product/[slug]`
- Оформление заказа: `/checkout`
- API товаров: `GET /api/products`
- API заказов: `POST /api/orders`
- Интерактивная корзина: добавление товара с карточки, счётчик корзины, очистка корзины, заказ выбранных товаров
- Таблицы PostgreSQL: `products`, `orders`, `order_items`
- Seed-данные товаров в Neon PostgreSQL

## Functional Entry URIs
- `GET /` — главная SVG-страница с интерактивными областями.
- `GET /catalog` — SVG-страница всех товаров, клики ведут на товары из БД.
- `GET /product` — редирект на первый товар из БД.
- `GET /product/{slug}` — карточка товара с данными из PostgreSQL.
- `GET /checkout` — оформление заказа.
- `GET /api/products` — JSON список товаров.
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

## User Guide
1. Open `/` to see the main Siluet page.
2. Use clickable zones on the SVG layout to go to catalog/product/checkout.
3. Open `/catalog` to select products.
4. Open `/checkout`, fill the form, and submit order.
5. Order is saved in PostgreSQL Neon.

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

## Deployment Status
- **Platform for this implementation**: Next.js Node runtime
- **Database**: Neon PostgreSQL
- **Status**: Built for local PM2 run and GitHub push
- **Last Updated**: 2026-05-14

## Not Yet Implemented / Recommended Next Steps
- Exact hotspot coordinates can be fine-tuned after visual QA in browser.
- Add admin panel for editing products/orders.
- Extend product-card hotspots to all products if future SVG versions expose exact coordinates.
- Add production hosting env variables before deployment.
