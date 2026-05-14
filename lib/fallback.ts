import type { Product } from './db'
import { productImages } from './catalog'

export const fallbackProducts: Product[] = [
  { id: 1, slug: 'linen-midi-dress', name: 'Льняное платье миди', category: 'Платья', price: 12900, description: 'Лаконичное платье силуэта midi из натурального льна. Мягкая посадка, чистая линия плеча и спокойный натуральный оттенок.', image: productImages[0], in_stock: true },
  { id: 2, slug: 'silk-top-cream', name: 'Шёлковый топ Cream', category: 'Топы', price: 6900, description: 'Минималистичный топ с мягкой линией плеча. Работает как самостоятельный акцент и как нижний слой под жакет.', image: productImages[1], in_stock: true },
  { id: 3, slug: 'wide-trousers-black', name: 'Широкие брюки Black', category: 'Брюки', price: 9800, description: 'Высокая посадка, струящаяся ткань, чистая архитектура образа и универсальная длина.', image: productImages[2], in_stock: true },
  { id: 4, slug: 'oversize-blazer-sand', name: 'Жакет Oversize Sand', category: 'Жакеты', price: 18900, description: 'Свободный жакет песочного оттенка для капсульного гардероба. Держит форму, но выглядит расслабленно.', image: productImages[3], in_stock: true },
  { id: 5, slug: 'knit-cardigan-milk', name: 'Кардиган Milk', category: 'Трикотаж', price: 11200, description: 'Мягкий фактурный кардиган молочного оттенка с аккуратной фурнитурой и тёплой посадкой.', image: productImages[4], in_stock: true },
  { id: 6, slug: 'minimal-skirt-stone', name: 'Юбка Minimal Stone', category: 'Юбки', price: 7900, description: 'Прямая юбка спокойного оттенка с выверенной посадкой и лаконичной длиной.', image: productImages[5], in_stock: true },
  { id: 7, slug: 'cotton-shirt-white', name: 'Рубашка Cotton White', category: 'Рубашки', price: 8500, description: 'Белая хлопковая рубашка с чистой линией кроя, плотным воротником и свободным силуэтом.', image: productImages[6], in_stock: true },
  { id: 8, slug: 'wool-coat-graphite', name: 'Пальто Wool Graphite', category: 'Верхняя одежда', price: 24900, description: 'Тёплое пальто графитового цвета с выразительным силуэтом и мягкой линией лацкана.', image: productImages[7], in_stock: true }
]
