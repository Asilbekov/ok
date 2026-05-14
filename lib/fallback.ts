import type { Product } from './db'

export const fallbackProducts: Product[] = [
  { id: 1, slug: 'linen-midi-dress', name: 'Льняное платье миди', category: 'Платья', price: 12900, description: 'Лаконичное платье силуэта midi из натурального льна.', in_stock: true },
  { id: 2, slug: 'silk-top-cream', name: 'Шёлковый топ Cream', category: 'Топы', price: 6900, description: 'Минималистичный топ с мягкой линией плеча.', in_stock: true },
  { id: 3, slug: 'wide-trousers-black', name: 'Широкие брюки Black', category: 'Брюки', price: 9800, description: 'Высокая посадка, струящаяся ткань, чистая архитектура образа.', in_stock: true },
  { id: 4, slug: 'oversize-blazer-sand', name: 'Жакет Oversize Sand', category: 'Жакеты', price: 18900, description: 'Свободный жакет песочного оттенка для капсульного гардероба.', in_stock: true }
]
